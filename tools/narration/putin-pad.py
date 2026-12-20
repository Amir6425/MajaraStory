# make sure every punctuated boundary has at least its target pause before build.py trims the long ones
import numpy as np,subprocess,json,re
SR=44100;CUT=float(open('out/putin/cut.txt').read())
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','out/putin/raw-boost.wav','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).copy()
hop=441;d=20*np.log10(np.sqrt(np.mean(x[:len(x)//hop*hop].reshape(-1,hop)**2,1))+1e-12)
ws=json.load(open('out/putin/words.json'))['words']
W=[w for w in ws if w['type']=='word' and not w['text'].startswith('[')]
ins=[]
for a,b in zip(W,W[1:]):
    t=a['text']
    if re.search(r'[.؛؟»!]$',t): tg=0.26
    elif re.search(r'[،:]$',t): tg=0.18
    else: continue
    if b['start']>CUT: continue
    lo=int((b['start']-0.4)*100);hi=int((b['start']+0.03)*100)
    if t=='بستن،': lo=int((a['end']-0.06)*100);hi=int((b['start']+0.03)*100)  # not inside the word (the t closure)
    k=lo+int(np.argmin(d[lo:hi]))
    i0=k
    while i0>0 and d[i0-1]<-40: i0-=1
    i1=k
    while i1<len(d)-1 and d[i1+1]<-40: i1+=1
    gap=(i1-i0+1)/100
    if gap<tg: ins.append((k/100,tg-gap,t))
y=[];p=0;F=int(0.005*SR);sh=[]
for t,dur,txt in ins:
    i=int(t*SR);seg=x[p:i].copy();seg[-F:]*=np.linspace(1,0,F)
    y.append(seg);y.append(np.zeros(int(dur*SR),np.float32))
    nx=x[i:i+F].copy();x[i:i+F]=nx*np.linspace(0,1,F);p=i;sh.append((t,dur))
    print(round(t,2),'+%.2f'%dur,txt)
y.append(x[p:]);y=np.concatenate(y)
def shift(v): return v+sum(du for tt,du in sh if tt<=v)
for w in ws: w['start']=round(shift(w['start']),3);w['end']=round(shift(w['end']),3)
json.dump({'words':ws},open('out/putin/words-pad.json','w'),ensure_ascii=False)
open('out/putin/cut-pad.txt','w').write(str(shift(CUT)))
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','pcm_s16le','out/putin/raw-pad.wav'],input=np.clip(y,-1,1).tobytes(),check=True)
print('new cut',shift(CUT))
