# Hosni Mubarak narration: one take, the Saddam (v19) rhythm, then the Instagram follow line.
import json,subprocess,numpy as np,re
SR=44100;T=1.12
def load(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,dtype=np.float32).copy()
def db(x):
    hop=441;n=len(x)//hop;return 20*np.log10(np.sqrt(np.mean(x[:n*hop].reshape(n,hop)**2,1))+1e-12)
A=load('out/mub/raw2.mp3'); WS=json.load(open('out/mub/words2.json'))
# user cut: drop «هیچ‌وقت ثابت نشد.» (line 12 now ends at «بود.»)
def _q(x,t0,t1):
    a,b=int(t0*SR),int(t1*SR); w=221
    return min(range(a,b-w,w//2),key=lambda i:np.sqrt(np.mean(x[i:i+w]**2)))+w//2
_i=[k for k,w in enumerate(WS) if w['text']=='هیچ‌وقت' and w['start']>60][0]
_c0=_q(A,WS[_i]['start']-0.36,WS[_i]['start']-0.14); _c1=_q(A,WS[_i+2]['end']+0.02,WS[_i+4]['start']+0.02)
_f=int(0.006*SR); A[_c0-_f:_c0]*=np.linspace(1,0,_f); A[_c1:_c1+_f]*=np.linspace(0,1,_f)
A=np.concatenate([A[:_c0],A[_c1:]]); _d=(_c1-_c0)/SR
WS[_i-1]['text']='بود.'
WS=WS[:_i]+[dict(w,start=w['start']-_d,end=w['end']-_d) for w in WS[_i+3:]]
print('cut',_c0/SR,_c1/SR,_d)
def quiet(x,t0,t1):
    a,b=int(t0*SR),int(t1*SR); w=221
    return min(range(a,b-w,w//2),key=lambda i:np.sqrt(np.mean(x[i:i+w]**2)))+w//2
# keep everything up to the closing question; the sacrificial last line («این تازه اول ماجرا بود.») is cut off
END_Q=[w for w in WS if w['text']=='گرفت.'][-1]
cut=quiet(A,END_Q['end']-0.02,END_Q['end']+0.08)
y=A[:cut].copy();f=int(0.012*SR);y[-f:]*=np.linspace(1,0,f)
W=[];LINES=[]
for w in WS:
    if w['start']>=cut/SR: break
    if w['text'].startswith('['):
        if not LINES or LINES[-1]!=len(W): LINES.append(len(W))
        continue
    W.append((w['start'],w['end'],w['text']))
parts=[y,np.zeros(int(0.3*SR),np.float32)]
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
enc(main,'out/mub/narration-main.mp3')
print('gaps',st,'main',len(main)/SR/T,'words',len(W),'lines',len(LINES))
mf=load('out/mub/narration-main.mp3');fl=load('public/vo-common/follow-insta.mp3')
o=len(mf)/SR+0.35
fi_=np.concatenate([mf,np.zeros(int(0.35*SR),np.float32),fl])
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-ac','2','-b:a','192k','public/vo-mub/narration-insta.mp3'],input=fi_.tobytes(),check=True)
LI=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','public/vo-mub/narration-insta.mp3'],capture_output=True,text=True).stdout)
FW=[(0.16,0.50,"برای"),(0.52,0.86,"دیدنِ"),(0.88,1.58,"ویدیوهای"),(1.60,2.30,"بعدی،"),(2.32,2.62,"پیجِ"),(2.64,2.78,"ما"),(2.80,2.94,"رو"),(2.96,3.22,"فالو"),(3.24,3.76,"کنید.")]
WI=[(s/T,min(e,s+1.2)/T,t) for s,e,t in W]+[(s+o,e+o,t) for s,e,t in FW]
with open('src/v26/words-insta.ts','w') as f_:
    f_.write('// word timings (seconds of public/vo-mub/narration-insta.mp3); built by tools/narration/build-mub.py\n'+f'export const AUDIO_LEN = {LI:.3f};\nexport const NAR_END = {len(W)};\nexport const WORDS: [number, number, string][] = [\n')
    for i,(s,e,t) in enumerate(WI): f_.write(f'  [{s:.3f}, {e:.3f}, "{t}"], // {i}\n')
    f_.write('];\nexport const LINES = '+str(LINES)+';\n')
print('insta',LI,len(WI))
