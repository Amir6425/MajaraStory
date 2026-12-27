# Saydnaya narration v2 (user edits): lines 3 and 6 re-voiced (out/say2/fix.mp3: «سفید» and «نگهبان» said cleanly),
# line 22 (hidden underground cells) dropped, and lines 14–15 («هیچ خبری … حافظ اسد رئیس‌جمهوره») moved after line 17
# (the gates opened). Reads public/vo-say/narration.mp3 + src/v32/words.ts (v1, house rhythm already applied).
# Writes public/vo-say/narration-v2.mp3 and src/v32/words-v2.ts: WORDS keep their v1 indices (new times; the words of
# dropped lines get -1), LINES as v1, LS/LE = start/end cut of each line in the new file, ORDER = the spoken order.
import re,subprocess,numpy as np
SR=44100;T=1.12
def load(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,dtype=np.float32).copy()
def rms(x): return 20*np.log10(np.sqrt(np.mean(x**2))+1e-9)
def mincut(x,t0,t1,w=0.005):
    ts=np.arange(t0,max(t1,t0+w),w);return float(ts[np.argmin([rms(x[int(t*SR):int(t*SR)+int(w*SR)]) for t in ts])])
base=load('public/vo-say/narration.mp3')
src=open('src/v32/words.ts').read()
W=[(float(a),float(b),c) for a,b,c in re.findall(r'\[([\d.]+), ([\d.]+), "([^"]+)"\]',src)]
L=eval(re.search(r'LINES = (\[[^\]]*\])',src).group(1));N=len(L)
cuts=[0.0]+[mincut(base,W[L[k]-1][1]-0.01,W[L[k]][0]+0.01) for k in range(1,N)]+[len(base)/SR]
seg={k:(base[int(cuts[k]*SR):int(cuts[k+1]*SR)].copy(),[(i,W[i][0]-cuts[k],W[i][1]-cuts[k]) for i in range(L[k],(L[k+1] if k+1<N else len(W)))]) for k in range(N)}
# re-voiced lines: fix.mp3 at natural pace → tempo 1.12, a short lead/tail like the cut segments
fix=load('out/say2/fix.mp3')
def tempo(x):
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af','atempo=%g'%T,'-f','f32le','-'],input=x.astype(np.float32).tobytes(),capture_output=True).stdout,dtype=np.float32).copy()
FW3=[(1.72-0.0,2.16),]
def revoice(a,b,words,k):
    x=tempo(fix[int(a*SR):int(b*SR)]);lead=np.zeros(int(0.04*SR),np.float32);tail=np.zeros(int(0.05*SR),np.float32)
    ws=[(L[k]+j,0.04+(s-a)/T,0.04+(e-a)/T) for j,(s,e) in enumerate(words)]
    return np.concatenate([lead,x,tail]),ws
w3=[(0.16,0.24),(0.32,0.40),(0.48,0.96),(1.04,1.48),(1.72,2.16),(2.24,2.48),(2.56,3.40),(3.52,3.60),(3.76,4.32),(4.40,4.64),(4.72,5.33)]
w6=[(5.84,6.00),(6.08,6.16),(6.24,6.72),(6.76,7.36),(7.41,7.68),(7.72,7.76),(7.84,7.92),(7.96,8.32),(8.36,9.20),(9.24,9.28),(9.44,10.00),(10.04,10.57)]
assert len(w3)==L[4]-L[3] and len(w6)==L[7]-L[6]
seg[3]=revoice(0.10,5.40,w3,3);seg[6]=revoice(5.76,10.64,w6,6)
ORDER=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,16,17,14,15,18,19,20,21,23]
F=int(0.008*SR);out=np.zeros(0,np.float32);NW={};LS={};LE={}
for k in ORDER:
    x,ws=seg[k];x=x.copy();x[:F]*=np.linspace(0,1,F);x[-F:]*=np.linspace(1,0,F)
    t0=len(out)/SR;LS[k]=t0
    for i,s,e in ws: NW[i]=(t0+s,t0+e)
    out=np.concatenate([out,x]);LE[k]=len(out)/SR
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-ac','2','-b:a','192k','public/vo-say/narration-v2.mp3'],input=out.tobytes(),check=True)
A=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','public/vo-say/narration-v2.mp3'],capture_output=True,text=True).stdout)
with open('src/v32/words-v2.ts','w') as f:
    f.write('// built by tools/narration/build-say-v2.py (v1 word indices, v2 times; -1 = line dropped)\n')
    f.write(f'export const AUDIO_LEN = {A:.3f};\nexport const NAR_END = {len(W)};\nexport const WORDS: [number, number, string][] = [\n')
    for i,(s,e,w) in enumerate(W):
        a,b=NW.get(i,(-1,-1));f.write(f'  [{a:.3f}, {b:.3f}, "{w}"], // {i}\n')
    f.write('];\nexport const LINES = '+str(L)+';\n')
    f.write('export const ORDER = '+str(ORDER)+';\n')
    f.write('export const LS: number[] = ['+', '.join(f'{LS.get(k,-1):.3f}' for k in range(N))+'];\n')
    f.write('export const LE: number[] = ['+', '.join(f'{LE.get(k,-1):.3f}' for k in range(N))+'];\n')
print('len',round(A,3))
