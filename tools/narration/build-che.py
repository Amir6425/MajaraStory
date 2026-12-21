# Che Guevara narration: splice the fixed lines into the original take, then the Saddam (v19) rhythm, then the Instagram follow line.
import json,subprocess,numpy as np,re
SR=44100;T=1.12
def load(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,dtype=np.float32).copy()
def db(x):
    hop=441;n=len(x)//hop;return 20*np.log10(np.sqrt(np.mean(x[:n*hop].reshape(n,hop)**2,1))+1e-12)
SRC={k:(load(f'out/che/{a}.mp3'),json.load(open(f'out/che/{b}.json'))) for k,a,b in [('R','raw','words-raw'),('F','fix','words-fix'),('F2','fix2','words-fix2'),('F3','fix6','words-fix6')]}
def quiet(x,t0,t1):
    a,b=int(t0*SR),int(t1*SR); w=441
    return min(range(a,b-w,w//2),key=lambda i:np.sqrt(np.mean(x[i:i+w]**2)))+w//2
rms=lambda y: np.sqrt(np.mean(y[np.abs(y)>0.01]**2))
PIECES=[('F',(0.10,0.16),(3.40,3.80)),('R',(3.30,3.52),(8.60,8.93)),('F',(3.60,3.80),(5.69,5.82)),('F',(5.70,5.82),(11.85,11.915)),
        ('R',(16.62,16.75),(36.70,36.80)),('F2',(0.10,0.16),(6.28,6.60)),('R',(41.90,42.0),(107.84,107.905)),('F3',(0.02,0.08),(3.84,4.08))]
segs=[]
for k,pre,post in PIECES:
    x,ws=SRC[k];a=quiet(x,*pre);b=quiet(x,*post);y=x[a:b].copy();f=int(0.006*SR);y[:f]*=np.linspace(0,1,f);y[-f:]*=np.linspace(1,0,f)
    tags=[w for w in ws if w['text'].startswith('[')]
    inw=[w for w in ws if not w['text'].startswith('[') and w['start']>=a/SR-0.02 and w['end']<=b/SR+0.02]
    # a line starts at each tag inside the piece, and at the piece itself
    segs.append((k,y,a/SR,inw,[w['start'] for w in ws if w['text'].startswith('[') and a/SR-0.3<=w['start']<=b/SR]))
ref=rms(np.concatenate([s[1] for s in segs if s[0]=='R']))
sil=np.zeros(int(0.5*SR),np.float32)
parts=[];W=[];LINES=[];pos=0.0
for k,y,t0,inw,tagt in segs:
    g=1.0 if k=='R' else ref/rms(y);y=y*g
    for i,w in enumerate(inw):
        prev_tag=any(inw[i-1]['end']<=tt<=w['start'] for tt in tagt) if i>0 else True
        if prev_tag: LINES.append(len(W))
        W.append((w['start']-t0+pos,w['end']-t0+pos,w['text']))
    parts+= [y,sil];pos+=(len(y)+len(sil))/SR
raw=np.concatenate(parts)
d=db(raw);n=len(d);sl=d<-45
runs=[];i=0
while i<n:
    if sl[i]:
        k=i
        while k<n and sl[k]:k+=1
        if k-i>=10 and i>0 and k<n: runs.append((i/100,k/100))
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
runs=tighten(runs)
def kind(s,e):
    best=''
    for q in range(len(W)-1):
        if W[q+1][0]>=s-0.1 and W[q+1][0]<=e+0.25:
            t=W[q][2]
            if t.endswith(':'): return 'L'
            if t.endswith('!»') or t.endswith('!'): return 'X'
            if re.search(r'[.؛؟]»?$',t): return 'S'
            if t.endswith('،') or t.endswith('،»'): best='C'
    return best
PS,PC=0.13,0.08
out=[];mp=[(0.0,0.0)];p=0.0;op=0.0;F=int(0.008*SR)
def fo(x):
    x=x.copy();k=min(F,len(x));x[len(x)-k:]*=np.linspace(1,0,k);return x
def fi(x):
    x=x.copy();k=min(F,len(x));x[:k]*=np.linspace(0,1,k);return x
st={}
for s,e in runs:
    out.append(raw[int(p*SR):int(s*SR)]);op+=s-p;mp.append((s,op))
    kd=kind(s,e);dd=e-s;st[kd]=st.get(kd,0)+1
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
def enc(x,path):
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af','atempo=%g,aresample=44100'%T,'-ac','2','-b:a','192k',path],input=x.tobytes(),check=True)
enc(main,'out/che/narration-main.mp3')
print('gaps',st,'main',len(main)/SR/T,'words',len(W),'lines',len(LINES))
mf=load('out/che/narration-main.mp3');fl=load('public/vo-common/follow-insta.mp3')
o=len(mf)/SR+0.35
fi_=np.concatenate([mf,np.zeros(int(0.35*SR),np.float32),fl])
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-ac','2','-b:a','192k','public/vo-che/narration-insta.mp3'],input=fi_.tobytes(),check=True)
LI=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','public/vo-che/narration-insta.mp3'],capture_output=True,text=True).stdout)
FW=[(0.16,0.50,"برای"),(0.52,0.86,"دیدنِ"),(0.88,1.58,"ویدیوهای"),(1.60,2.30,"بعدی،"),(2.32,2.62,"پیجِ"),(2.64,2.78,"ما"),(2.80,2.94,"رو"),(2.96,3.22,"فالو"),(3.24,3.76,"کنید.")]
WI=[(s/T,min(e,s+1.2)/T,t) for s,e,t in W]+[(s+o,e+o,t) for s,e,t in FW]
with open('src/v24/words-insta.ts','w') as f_:
    f_.write('// word timings (seconds of public/vo-che/narration-insta.mp3); built by tools/narration/build-che.py\n'+f'export const AUDIO_LEN = {LI:.3f};\nexport const NAR_END = {len(W)};\nexport const WORDS: [number, number, string][] = [\n')
    for i,(s,e,t) in enumerate(WI): f_.write(f'  [{s:.3f}, {e:.3f}, "{t}"], // {i}\n')
    f_.write('];\nexport const LINES = '+str(LINES)+';\n')
print('insta',LI,len(WI))
