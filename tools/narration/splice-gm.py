# Grand Mosque: put the remade lines (hook, the non-Muslims line, the «Mahdi» line) into the original take, cut at the
# quietest point between sentences; writes out/gm/raw2.mp3 + out/gm/words2.json (tags kept to mark the lines).
import json,subprocess,numpy as np
SR=44100
def load(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,dtype=np.float32).copy()
SRC={'R':(load('out/gm/raw.mp3'),json.load(open('out/gm/words.json'))),'F':(load('out/gm/fix1.mp3'),json.load(open('out/gm/words-fix1.json'))),'H':(load('out/gm/hook3.mp3'),json.load(open('out/gm/words-hook3.json')))}
def quiet(x,t0,t1):
    a,b=int(t0*SR),int(t1*SR); w=221
    return min(range(a,b-w,w//2),key=lambda i:np.sqrt(np.mean(x[i:i+w]**2)))+w//2
PIECES=[('H',(4.68,4.8),(10.2,10.45)),  # hook option 2 ([intrigued])
        ('R',(5.2,5.55),(68.45,68.66)),  # 20 Nov ... the French commandos
        ('F',(5.85,6.12),(14.45,14.64)), # the non-Muslims line
        ('R',(73.7,73.86),(78.40,78.55)),# gas and explosions
        ('F',(14.45,14.64),(17.30,17.44)),# «Mahdi» was killed (calm)
        ('R',(81.15,81.36),(107.15,107.154))] # to the end (the build cuts the sacrificial line)
segs=[]
for k,pre,post in PIECES:
    x,ws=SRC[k];a=quiet(x,*pre) if pre[0]>0 else 0;b=quiet(x,*post) if post[1]<len(x)/SR-0.01 else len(x)
    y=x[a:b].copy();f=int(0.006*SR);y[:f]*=np.linspace(0,1,f);y[-f:]*=np.linspace(1,0,f)
    segs.append((k,y,a/SR,b/SR,ws))
rms=lambda y: np.sqrt(np.mean(y[np.abs(y)>0.01]**2))
ref=rms(np.concatenate([s[1] for s in segs if s[0]=='R']))
sil=np.zeros(int(0.5*SR),np.float32)
out=[];W=[];pos=0.0
for k,y,t0,t1,ws in segs:
    g=1.0 if k=='R' else ref/rms(y)
    first=True
    for w in ws:
        if w['start']<t0-0.02 or w['start']>=t1: continue
        if first and not w['text'].startswith('['): W.append({'text':'[cut]','start':pos,'end':pos})  # every piece begins a line
        first=False
        W.append({'text':w['text'],'start':w['start']-t0+pos,'end':w['end']-t0+pos})
    out+=[y*g,sil];pos+=(len(y)+len(sil))/SR
B=np.concatenate(out)
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-b:a','192k','out/gm/raw2.mp3'],input=B.tobytes(),check=True)
json.dump(W,open('out/gm/words2.json','w'),ensure_ascii=False)
print(len(B)/SR,len(W))
