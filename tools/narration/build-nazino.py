# Nazino island (1933) narration: single take, house rhythm (atempo 1.12, short pauses); the sacrificial last line is cut after «بشار اسد؟».
# Inputs out/nazino/take.mp3, out/nazino/words-raw.json. Writes public/vo-nazino/narration.mp3 and src/v35/words.ts.
import json,re,subprocess,numpy as np
SR=44100;T=1.12
def load(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,dtype=np.float32).copy()
def rms(x): return 20*np.log10(np.sqrt(np.mean(x**2))+1e-9)
def mincut(x,t0,t1,w=0.005):
    ts=np.arange(t0,t1,w);return float(ts[np.argmin([rms(x[int(t*SR):int(t*SR)+int(w*SR)]) for t in ts])])
def enc(x,path,tempo=1.0):
    af=['-af','atempo=%g,aresample=44100'%tempo] if tempo!=1 else []
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-']+af+['-ac','2','-b:a','192k',path],input=x.astype(np.float32).tobytes(),check=True)
out=load('out/nazino/take.mp3');W=[tuple(w) for w in json.load(open('out/nazino/words-raw.json'))['raw']]
# ── two sentences replaced (user: «یه ذره آرد» and a clear «بود.»): out/nazino/fix1.mp3, joined in the silences around them ──
fx=load('out/nazino/fix1.mp3');FW=json.load(open('out/nazino/words-fix1.json'))
# «بود.» is almost whispered: lift it to the level of the other sentence ends (smooth 30 ms edges)
tt=np.arange(len(fx))/SR;fx*=(10**(np.interp(tt,[15.48,15.56,15.85,15.88,16.17,16.20],[0,5,5,14,14,0])/20)).astype(np.float32)
fx*=10**(-2/20)
# newer take of the flour sentence («یه ذره آردی رو که بهشون رسیده بود … و می‌خوردن»): out/nazino/fix3.mp3
f2=load('out/nazino/fix3.mp3');j1,j2=mincut(fx,11.4,11.64),mincut(f2,13.14,13.45);dj=j2-j1
lv=lambda x,a,b: rms(x[int(a*SR):int(b*SR)]);f2*=10**((lv(fx,4.24,11.3)-lv(f2,4.24,13.0))/20)
fx=np.concatenate([f2[:int(j2*SR)],fx[int(j1*SR):]])
FW=json.load(open('out/nazino/words-fix3.json'))+[(a+dj,b+dj,c) for a,b,c in FW if a>11.5]
oa,ob=mincut(out,50.45,50.85),mincut(out,62.16,62.38);na,nb=mincut(fx,3.95,4.22),mincut(fx,16.24+dj,16.48+dj)
print('joins',[round(v,2) for v in (oa,ob,na,nb)])
out=np.concatenate([out[:int(oa*SR)],fx[int(na*SR):int(nb*SR)],out[int(ob*SR):]]);sh=(nb-na)-(ob-oa)
W=[w for w in W if w[0]<oa-0.05 and not (w[2][0]=='[' and w[0]>50.6)]+[(s-na+oa,e-na+oa,t) for s,e,t in FW]+[(s+sh,e+sh,t) for s,e,t in W if s>ob]
# ── hook replaced (user approved hook 3, the Saydnaya tone): out/nazino/hook3.mp3, cut in the digital silence after it ──
hk=load('out/nazino/hook3.mp3');h1,h2=3.90,3.80
hk=hk[:int(h1*SR)]*10**((rms(out[int(.16*SR):int(3.5*SR)])-1-rms(hk[int(.2*SR):int(3.6*SR)]))/20)
out=np.concatenate([hk,out[int(h2*SR):]]);hs=h1-h2
W=[tuple(w) for w in json.load(open('out/nazino/words-hook3.json'))]+[(a+hs,b+hs,c) for a,b,c in W if a>h2]
# ── last question replaced (user: «زندانِ کی وحشتناک‌تر بود؟ استالین، یا بشار اسد؟»): out/nazino/end1.mp3, joined in the silence before it ──
en=load('out/nazino/end1.mp3');EW=[tuple(w) for w in json.load(open('out/nazino/words-end1.json'))]
q=max(i for i,w in enumerate(W) if w[2].startswith('نظر'))-1;pe=max(w[1] for w in W[q-2:q] if w[2][0]!='[')
e1=mincut(out,pe-0.05,W[q+1][0]-0.05);e2=4.35;ds=e1-e2
lo=[w for w in W[q-9:q] if w[2][0]!='['];en*=10**((rms(out[int(lo[0][0]*SR):int(lo[-1][1]*SR)])-rms(en[int(.16*SR):int(4.05*SR)]))/20)
print('end join',round(e1,2),'next',W[q:q+2])
out=np.concatenate([out[:int(e1*SR)],en[int(e2*SR):]])
W=[w for w in W[:q] if not(w[2][0]=='[' and w[0]>pe-0.1)]+[(a+ds,b+ds,c) for a,b,c in EW if a>4.4]
# ── rhythm (as build-mub.py) ──
WS=W
cut=int((10.24+ds)*SR)   # inside the silence before the sacrificial line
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
    if abs(s-(16.2+dj-na+oa+hs))<0.12: tg=0.24   # a clear pause after «با ارزش بود.»
    if tg>=dd: parts.append(raw[int(s*SR):int(e*SR)]);tg=dd
    else:
        hh=tg/2;parts.append(fo(raw[int(s*SR):int((s+hh)*SR)]));parts.append(fi(raw[int((e-hh)*SR):int(e*SR)]))
    op+=tg;mp.append((e,op));p=e
k=n-1
while d[k]<-50:k-=1
end=(k+1)/100+0.10
parts.append(raw[int(p*SR):int(end*SR)]);op+=end-p;mp.append((end,op))
main=np.concatenate(parts);mx=np.array(mp);m=lambda t: float(np.interp(t,mx[:,0],mx[:,1]))
import os;os.makedirs('public/vo-nazino',exist_ok=True);os.makedirs('src/v35',exist_ok=True)
enc(main,'public/vo-nazino/narration.mp3',T)
L=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','public/vo-nazino/narration.mp3'],capture_output=True,text=True).stdout)
WI=[(m(s)/T,min(m(e),m(s)+1.2)/T,t) for s,e,t in Wn]
WI=[(s,min(e,WI[i+1][0]-0.02) if i+1<len(WI) else e,t) for i,(s,e,t) in enumerate(WI)]
with open('src/v35/words.ts','w') as f_:
    f_.write('// word timings (seconds of public/vo-nazino/narration.mp3); built by tools/narration/build-nazino.py\n'+f'export const AUDIO_LEN = {L:.3f};\nexport const NAR_END = {len(WI)};\nexport const WORDS: [number, number, string][] = [\n')
    for i,(s,e,t) in enumerate(WI): f_.write(f'  [{s:.3f}, {e:.3f}, "{t}"], // {i}\n')
    f_.write('];\nexport const LINES = '+str(LINES)+';\n')
print('gaps',st,'final',round(L,2),'words',len(WI),'lines',len(LINES))
