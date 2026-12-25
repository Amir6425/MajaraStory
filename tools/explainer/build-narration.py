# Narration rhythm for "what if" explainers.
# usage: python3 tools/explainer/build-narration.py <workdir> <public-vo-folder> [--tempo 1.12] [--sent 0.13] [--comma 0.08]
# <workdir> holds raw.mp3 + words_raw.txt ("start end word" per line, no [tags], no padding sentence).
# Writes <workdir>/narration.mp3 and <workdir>/words.ts (WORDS, AUDIO_LEN, LINES).
import subprocess, numpy as np, re, argparse, os
ap = argparse.ArgumentParser(); ap.add_argument('dir'); ap.add_argument('vo')
ap.add_argument('--tempo', type=float, default=1.12); ap.add_argument('--sent', type=float, default=0.13); ap.add_argument('--comma', type=float, default=0.08)
A = ap.parse_args(); os.chdir(A.dir)
SR = 44100; T = A.tempo
W = []
for ln in open('words_raw.txt', encoding='utf-8'):
    ln = ln.strip()
    if not ln or ln == '#': continue
    s, e, w = ln.split(' ', 2); W.append((re.sub('[\u064B-\u0652\u0670]', '', w), float(s), float(e)))
R = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'raw.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, dtype=np.float32).copy()
hop = 441; n = len(R) // hop
db = 20 * np.log10(np.sqrt(np.mean(R[:n * hop].reshape(n, hop) ** 2, 1)) + 1e-12)
sil = db < -45; runs = []; i = 0
while i < n:
    if sil[i]:
        k = i
        while k < n and sil[k]: k += 1
        if k - i >= 8 and i > 0 and k < n: runs.append((i, k))
        i = k
    else: i += 1
START = max(0, int((W[0][1] - 0.06) * SR))
END = int((W[-1][2] + 0.12) * SR)
runs = [r for r in runs if r[1] * hop <= END and r[0] * hop >= START]
SENT = A.sent * T; COMMA = A.comma * T
kept = []; p = START
for s, e in runs:
    L = (e - s) / 100
    want = SENT if L >= 0.35 else COMMA
    if L <= want: continue
    h = int(want * 0.5 * SR)
    kept.append((p, s * hop + h)); p = e * hop - h
kept.append((p, END))
out = np.concatenate([R[a:b] for a, b in kept])
fd = int(0.03 * SR); out[-fd:] *= np.linspace(1, 0, fd)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', f'atempo={T}', '-ar', '44100', '-b:a', '192k', 'narration.mp3'], input=out.tobytes())
starts = []; acc = 0
for a, b in kept: starts.append(acc); acc += b - a
def m(t):
    x = int(t * SR)
    for (a, b), s0 in zip(kept, starts):
        if x < a: return s0 / SR / T
        if x <= b: return (s0 + x - a) / SR / T
    return acc / SR / T
fw = [(w, m(s), m(e)) for w, s, e in W]
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', 'narration.mp3'], capture_output=True, text=True).stdout)
heads = [0] + [i for i in range(1, len(fw)) if fw[i - 1][0][-1] in '.?']
with open('words.ts', 'w') as F:
    F.write(f'// word timings (seconds of public/{A.vo}/narration.mp3)\n')
    F.write(f'export const AUDIO_LEN = {dur:.3f};\n')
    F.write('export const WORDS: [number, number, string][] = [\n')
    for i, (w, s, e) in enumerate(fw): F.write(f'  [{s:.3f}, {e:.3f}, "{w}"], // {i}\n')
    F.write('];\n')
    F.write(f'export const LINES = {heads};\n')
print('dur', dur, 'words', len(fw), 'lines', len(heads), heads)
for h in heads: print(h, fw[h][0], round(fw[h][1], 2))
