# Khmer Rouge narration (V33): the only take, house rhythm (atempo 1.12, short pauses), the sacrificial last line cut after «بمیریم.».
# Inputs out/kr/take.mp3, out/kr/words-raw.json (ElevenLabs scribe timings). Writes public/vo-kr/narration.mp3 and src/v33/words.ts.
# Writes public/vo-kr/narration.mp3 and src/v33/words.ts.
import json,re,subprocess,numpy as np
SR=44100;T=1.12
def load(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,dtype=np.float32).copy()
def rms(x): return 20*np.log10(np.sqrt(np.mean(x**2))+1e-9)
def mincut(x,t0,t1,w=0.005):
    ts=np.arange(t0,t1,w);return float(ts[np.argmin([rms(x[int(t*SR):int(t*SR)+int(w*SR)]) for t in ts])])
def enc(x,path,tempo=1.0):
    af=['-af','atempo=%g,aresample=44100'%tempo] if tempo!=1 else []
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-']+af+['-ac','2','-b:a','192k',path],input=x.astype(np.float32).tobytes(),check=True)
out=load('out/kr/take.mp3');W=[tuple(w) for w in json.load(open('out/kr/words-raw.json'))['raw']]
# ── rhythm (as build-mub.py) ──
WS=W
END=[w for w in WS if w[2]=='بمیریم.'][-1]
cut=int(mincut(out,END[1]-0.02,END[1]+0.25)*SR)
y=out[:cut].copy();fz=int(0.012*SR);y[-fz:]*=np.linspace(1,0,fz)
Wn=[];LINES=[]
for s,e,t in WS:
    if s>=cut/SR: break
    if t.startswith('['):
        if not LINES or LINES[-1]!=len(Wn): LINES.append(len(Wn))
        continue
    Wn.append((s,e,t))
raw=np.concatenate([y,np.zeros(int(0.3*SR),np.float32)])
hop=441;n=len(raw)//hop;d=20*np.log10(np.sqrt(np.mean(raw[:n*hop].reshape(n,hop)**2,1))+1e-12);sl=d<-45
runs=[];i=0
while i<n:
    if sl[i]:
        k=i
        while k<n and sl[k]:k+=1
        if k-i>=10 and i>0 and k<n: runs.append((i/100,k/100))
        i=k
    else:i+=1
tr=[]
for s_,e_ in runs:
    i0=int(round(s_*100));i1=int(round(e_*100))
    while i0<i1 and d[i0]>-58: i0+=1
    while i1>i0 and d[i1-1]>-58: i1-=1
    if i1-i0>=10: tr.append((i0/100,i1/100))
def kind(s,e):
    best=''
    for q in range(len(Wn)-1):
        if Wn[q+1][0]>=s-0.1 and Wn[q+1][0]<=e+0.25:
            t=Wn[q][2]
            if t.endswith(':'): return 'L'
            if t.endswith('!'): return 'X'
            if re.search(r'[.؛؟]»?$',t): return 'S'
            if t.endswith('،'): best='C'
    return best
PS,PC=0.13,0.08
parts=[];mp=[(0.0,0.0)];p=0.0;op=0.0;F=int(0.008*SR)
def fo(x):
    x=x.copy();k=min(F,len(x));x[len(x)-k:]*=np.linspace(1,0,k);return x
def fi(x):
    x=x.copy();k=min(F,len(x));x[:k]*=np.linspace(0,1,k);return x
st={}
for s,e in tr:
    parts.append(raw[int(p*SR):int(s*SR)]);op+=s-p;mp.append((s,op))
    kd=kind(s,e);dd=e-s;st[kd]=st.get(kd,0)+1
    tg=0.22 if kd=='X' else 0.18 if kd=='L' else PS if kd=='S' else PC if kd=='C' else min(dd,0.08)
    if tg>=dd: parts.append(raw[int(s*SR):int(e*SR)]);tg=dd
    else:
        hh=tg/2;parts.append(fo(raw[int(s*SR):int((s+hh)*SR)]));parts.append(fi(raw[int((e-hh)*SR):int(e*SR)]))
    op+=tg;mp.append((e,op));p=e
k=n-1
while d[k]<-50:k-=1
end=(k+1)/100+0.10
parts.append(raw[int(p*SR):int(end*SR)]);op+=end-p;mp.append((end,op))
main=np.concatenate(parts);mx=np.array(mp);m=lambda t: float(np.interp(t,mx[:,0],mx[:,1]))
import os;os.makedirs('public/vo-kr',exist_ok=True);os.makedirs('src/v33',exist_ok=True)
enc(main,'public/vo-kr/narration.mp3',T)
L=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','public/vo-kr/narration.mp3'],capture_output=True,text=True).stdout)
WI=[(m(s)/T,min(m(e),m(s)+1.2)/T,t) for s,e,t in Wn]
WI=[(s,min(e,WI[i+1][0]-0.02) if i+1<len(WI) else e,t) for i,(s,e,t) in enumerate(WI)]
with open('src/v33/words.ts','w') as f_:
    f_.write('// word timings (seconds of public/vo-kr/narration.mp3); built by tools/narration/build-kr.py\n'+f'export const AUDIO_LEN = {L:.3f};\nexport const NAR_END = {len(WI)};\nexport const WORDS: [number, number, string][] = [\n')
    for i,(s,e,t) in enumerate(WI): f_.write(f'  [{s:.3f}, {e:.3f}, "{t}"], // {i}\n')
    f_.write('];\nexport const LINES = '+str(LINES)+';\n')
print('gaps',st,'final',round(L,2),'words',len(WI),'lines',len(LINES))
