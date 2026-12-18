import json,subprocess,numpy as np,re
SR=44100;T=1.12
def load(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,dtype=np.float32).copy()
def db(x):
    hop=441;n=len(x)//hop;return 20*np.log10(np.sqrt(np.mean(x[:n*hop].reshape(n,hop)**2,1))+1e-12)
A=load('out/v19/raw5.mp3')
_all=[w for w in json.load(open('out/v19/words5.json'))['words'] if w['type']=='word']
LINES=[];W=[]
for w in _all:
    if w['text'].startswith('['): LINES.append(len(W)); continue
    FIX={'«ناصِر»':'ناصر','«ناصِر»':'ناصر'}
    W.append((w['start'],w['end'],FIX.get(w['text'],w['text'])))
parts=[A]
raw=np.concatenate(parts)
d=db(raw);n=len(d);sil=d<-45
runs=[];i=0
while i<n:
    if sil[i]:
        k=i
        while k<n and sil[k]:k+=1
        if k-i>=10 and i>0 and k<n: runs.append((i/100,k/100))
        i=k
    else:i+=1
# keep soft word endings/onsets (whispered «کرد», «داد»): a silence run only starts once the level is really low
def tighten(r):
    out=[]
    for s_,e_ in r:
        i0=int(round(s_*100));i1=int(round(e_*100))
        while i0<i1 and d[i0]>-58: i0+=1
        while i1>i0 and d[i1-1]>-58: i1-=1
        if i1-i0>=10: out.append((i0/100,i1/100))
    return out
runs=tighten(runs)
def kind(s,e):
    best=''
    for q in range(len(W)-1):
        if W[q+1][0]>=s-0.1 and W[q+1][0]<=e+0.25:
            t=W[q][2]
            if t.endswith(':'): return 'L'
            if t.endswith('!»') or t.endswith('!'): return 'X'
            if re.search(r'[.؛؟]$',t): return 'S'
            if t.endswith('،'): best='C'
    return best
PS,PC=0.13,0.08
out=[];mp=[(0.0,0.0)];p=0.0;op=0.0;F=int(0.008*SR)
def fo(x):
    x=x.copy();k=min(F,len(x));x[len(x)-k:]*=np.linspace(1,0,k);return x
def fi(x):
    x=x.copy();k=min(F,len(x));x[:k]*=np.linspace(0,1,k);return x
for s,e in runs:
    out.append(raw[int(p*SR):int(s*SR)]);op+=s-p;mp.append((s,op))
    kd=kind(s,e);dd=e-s
    tg=0.22 if kd=="X" else 0.18 if kd=="L" else PS if kd=='S' else PC if kd=='C' else min(dd,0.08)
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

import json as J
def enc(x,path):
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af','atempo=%g,aresample=44100'%T,'-ac','2','-b:a','192k',path],input=x.tobytes(),check=True)
enc(main,'out/v19/narration-main.mp3')
J.dump({'lines':LINES,'words':[(s/T,e/T,t) for s,e,t in W]},open('out/v19/main-words.json','w'),ensure_ascii=False)
print('main',len(main)/SR/T,'words',len(W),'lines',len(LINES))
import numpy as np
g=[(W[i+1][0]-W[i][1])/T for i in range(len(W)-1)]
print('max gap',max(g))
# instagram: main (sped up) + 0.35 s + the common follow line (already final)
mf=load('out/v19/narration-main.mp3');fl=load('public/vo-common/follow-insta.mp3')
o=len(mf)/SR+0.35
fi_=np.concatenate([mf,np.zeros(int(0.35*SR),np.float32),fl])
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-ac','2','-b:a','192k','public/vo19/narration-insta.mp3'],input=fi_.tobytes(),check=True)
LI=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','public/vo19/narration-insta.mp3'],capture_output=True,text=True).stdout)
FW=[(0.16,0.50,"برای"),(0.52,0.86,"دیدنِ"),(0.88,1.58,"ویدیوهای"),(1.60,2.30,"بعدی،"),(2.32,2.62,"پیجِ"),(2.64,2.78,"ما"),(2.80,2.94,"رو"),(2.96,3.22,"فالو"),(3.24,3.76,"کنید.")]
WI=[(s/T,min(e,s+1.2)/T,t) for s,e,t in W]+[(s+o,e+o,t) for s,e,t in FW]
with open('src/v19/words-insta.ts','w') as f_:
    f_.write('// word timings (seconds of public/vo19/narration-insta.mp3)\n'+f'export const AUDIO_LEN = {LI:.3f};\nexport const WORDS: [number, number, string][] = [\n')
    for s,e,t in WI: f_.write(f'  [{s:.3f}, {e:.3f}, "{t}"],\n')
    f_.write('];\nexport const LINES = '+str(LINES)+';\n')
print('insta',LI,len(WI))
