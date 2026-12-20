import json,subprocess,numpy as np,re
SR=44100;T=1.12;CUT=float(open('out/putin/cut-pad.txt').read())
def load(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,dtype=np.float32).copy()
def db(x):
    hop=441;n=len(x)//hop;return 20*np.log10(np.sqrt(np.mean(x[:n*hop].reshape(n,hop)**2,1))+1e-12)
A=load('out/putin/raw-pad.wav')[:int(CUT*SR)]
_all=[w for w in json.load(open('out/putin/words-pad.json'))['words'] if w['type']=='word' and w['start']<CUT]
LINES=[];W=[]
for w in _all:
    if w['text'].startswith('['): LINES.append(len(W)); continue
    W.append((w['start'],w['end'],w['text']))
raw=A
d=db(raw);n=len(d);sil=d<-40
runs=[];i=0
while i<n:
    if sil[i]:
        k=i
        while k<n and sil[k]:k+=1
        if k-i>=12 and i>0 and k<n: runs.append((i/100,k/100))
        i=k
    else:i+=1
def tighten(r):
    out=[]
    for s_,e_ in r:
        i0=int(round(s_*100));i1=int(round(e_*100))
        while i0<i1 and d[i0]>-58: i0+=1
        while i1>i0 and d[i1-1]>-58: i1-=1
        if i1-i0>=10: out.append((i0/100,i1/100))
    return out
def ltight(r):
    out=[]
    for s_,e_ in r:
        i0=int(round(s_*100));i1=int(round(e_*100));j=i0
        while j<i1 and d[j]>-55: j+=1
        if j>=i1-4: j=min(i0+6,i1-4)
        out.append((j/100,e_))
    return out
runs=ltight(runs)
_q=[i for i in range(1,len(W)) if W[i][2]=='شد.' and W[i-1][2]=='شروع'][0]
runs=[r for r in runs if not (W[_q-1][0]-0.1<r[0]<W[_q][1]+0.05)]  # the soft sh of 'shod' is speech, not silence
def kind(s,e):
    # the boundary whose next word starts nearest to the end of this pause (alignment can be off by ~0.35 s)
    best=None
    for q in range(len(W)-1):
        dist=abs(W[q+1][0]-e)
        if dist<0.45 and (best is None or dist<best[0]): best=(dist,q)
    if best is None: return ''
    t=W[best[1]][2]
    if t.endswith(':'): return 'L'
    if t.endswith('!»') or t.endswith('!'): return 'X'
    if re.search(r'[.؛؟»]$',t): return 'S'
    if t.endswith('،'): return 'C'
    return ''
PS,PC=0.13,0.08
out=[];mp=[(0.0,0.0)];p=0.0;op=0.0;F=int(0.008*SR)
def fo(x):
    x=x.copy();k=min(F,len(x));x[len(x)-k:]*=np.linspace(1,0,k);return x
def fi(x):
    x=x.copy();k=min(F,len(x));x[:k]*=np.linspace(0,1,k);return x
for s,e in runs:
    out.append(raw[int(p*SR):int(s*SR)]);op+=s-p;mp.append((s,op))
    kd=kind(s,e);dd=e-s
    tg=0.246 if kd in ('S','X') else (0.168 if kd in ('C','L') else 0.06)
    if tg>=dd: out.append(raw[int(s*SR):int(e*SR)]);tg=dd
    else:
        hh=tg/2;out.append(fo(raw[int(s*SR):int((s+hh)*SR)]));out.append(fi(raw[int((e-hh)*SR):int(e*SR)]))
    op+=tg;mp.append((e,op));p=e
k=n-1
while d[k]<-50:k-=1
end=(k+1)/100+0.10
out.append(raw[int(p*SR):int(end*SR)]);op+=end-p;mp.append((end,op))
main=np.concatenate(out);mx=np.array(mp);m=lambda t: float(np.interp(t,mx[:,0],mx[:,1]))
W=[(m(s),m(e),t) for s,e,t in W]
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af','atempo=%g,aresample=44100'%T,'-ac','2','-b:a','192k','public/vo22/narration.mp3'],input=main.tobytes(),check=True)
L=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','public/vo22/narration.mp3'],capture_output=True,text=True).stdout)
WS=[(s/T,e/T,t) for s,e,t in W]
g=[(WS[i+1][0]-WS[i][1]) for i in range(len(WS)-1)]
print('len',L,'words',len(WS),'lines',len(LINES),LINES,'max gap',max(g))
with open('src/v22/words.ts','w') as f_:
    f_.write('// word timings (seconds of public/vo22/narration.mp3)\n'+f'export const AUDIO_LEN = {L:.3f};\nexport const WORDS: [number, number, string][] = [\n')
    for i,(s,e,t) in enumerate(WS): f_.write(f'  [{s:.3f}, {e:.3f}, "{t}"], // {i}\n')
    f_.write('];\nexport const LINES = '+str(LINES)+';\n')
