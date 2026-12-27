# usage: python3 tools/watermark.py in.mp4 out.mp4 brand(raze|majara|ztd)
# Run from the repo root. ztd = Zero To Done (top-left 44,84, 118 px, 5 s on / 5 s off). majara = Instagram (MajaraStory, bottom-left 70,250). raze = Persian YouTube (Raze.Dastan, 48,150, 5 s on / 5 s off, first 2 min).
import sys, subprocess
src, dst, brand = sys.argv[1:4]
def F(slots): return '+'.join(f"clip(min((T-{k})*2\\,({k}+5-T)*2)\\,0\\,1)" for k in slots)
B = {'raze': ('brand/raze-dastan-watermark/raze-wm-58.png', 48, 150), 'majara': ('public/watermark/MajaraStory-watermark.png', 70, 250), 'ztd': ('public/watermark/ZeroToDone-watermark.png', 44, 84)}[brand]
bs = list(range(1, 200, 15))  # majara: 5 s on, 10 s off (fades 0.5 s)
SC = {'ztd': 'scale=118:-1,'}.get(brand, '')  # ztd: small (118 px wide)
def g(i, slots): return f"[{i}:v]{SC}format=rgba,geq=r='r(X\\,Y)':g='g(X\\,Y)':b='b(X\\,Y)':a='alpha(X\\,Y)*({F(slots)})'[w{i}]"
if brand == 'ztd':  # Zero To Done: 5 s on, 5 s off, whole video (user, Dec 2026)
    bs = list(range(1, 400, 10))
if brand == 'raze':  # YouTube: Raze.Dastan 5 s, empty 5 s, repeat; no Hamdel
    bs = list(range(1, 121, 10))
    fc = ';'.join([g(1, bs), f"[0:v][w1]overlay={B[1]}:{B[2]}:shortest=1,format=yuv420p[v]"])
    ins = ['-loop', '1', '-framerate', '30', '-i', B[0]]
else:
    # no sponsor (Hamdel) watermark any more, per user
    fc = ';'.join([g(1, bs), f"[0:v][w1]overlay={B[1]}:{B[2]}:shortest=1,format=yuv420p[v]"])
    ins = ['-loop', '1', '-framerate', '30', '-i', B[0]]
cmd = ['ffmpeg', '-v', 'error', '-y', '-i', src, *ins,
       '-filter_complex', fc, '-map', '[v]', '-map', '0:a?', '-c:v', 'libx264', '-crf', '16', '-preset', 'slow', '-profile:v', 'high', '-pix_fmt', 'yuv420p',
       '-c:a', 'copy', '-movflags', '+faststart', dst]
subprocess.run(cmd, check=True)
