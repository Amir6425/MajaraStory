# Builds out/carpet-gift-narration.mp3 from the raw ElevenLabs take (out/carpet/raw.mp3) + approved re-takes.
# Times are the raw take's word timings (ElevenLabs transcript). Cuts land on the quietest 5 ms inside a window.
import numpy as np,subprocess
SR=44100
def load(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,dtype=np.float32).copy()
def db(x): return 20*np.log10(np.sqrt(np.mean(x**2))+1e-9)
def mincut(x,t0,t1,w=0.005):
    ts=np.arange(t0,t1,w);return ts[np.argmin([db(x[int(t*SR):int(t*SR)+int(w*SR)]) for t in ts])]
def trim(x,th=-58):
    w=int(0.01*SR);e=[db(x[i:i+w]) for i in range(0,len(x)-w,w)]
    on=[i for i,v in enumerate(e) if v>th];return x[max(0,on[0]*w-int(0.02*SR)):(on[-1]+1)*w+int(0.03*SR)].copy()
A=load('out/carpet/raw.mp3')
T2=load('out/carpet/line4-final.mp3')          # «یه تابلو فرش از جرج واشینگتن…» (approved take)
S89=load('out/carpet/s8-9.mp3')                # sentences 8-9 re-take (روی چمن کاخ… / عَلیه شاه)
ts,te=mincut(T2,0.26,0.38),mincut(T2,0.93,1.0); TF=T2[int(ts*SR):int(te*SR)].copy()   # approved «تابلو فرش»
# edits: (start,end,replacement or None to delete, match loudness)
E=[]
E.append((15.02,19.45,trim(T2)*10**(-2.6/20),False))
a,b=mincut(A,36.20,36.40),mincut(A,48.30,48.40)
s=trim(S89);s*=10**((db(A[int(a*SR):int(b*SR)])-db(s))/20);E.append((a,b,s,False))
E.append((mincut(A,79.90,80.00),mincut(A,86.14,86.25),None,False))      # drop «و کمتر از یه سال بعد، دانشجوها…»
for x,y in [(90.64,91.68),(95.64,96.40),(99.68,100.48)]:
    E.append((mincut(A,x-0.10,x+0.02),mincut(A,y-0.06,y+0.06),TF,True))
f=int(0.01*SR);r=np.linspace(0,1,f)
def join(a,b): return np.concatenate([a[:-f],a[-f:]*(1-r)+b[:f]*r,b[f:]])
out=A[:int(E[0][0]*SR)].copy();pos=E[0][0]
for a,b,seg,match in E:
    if a>pos: out=join(out,A[int(pos*SR):int(a*SR)].copy())
    if seg is not None:
        if match: seg=seg*10**((db(A[int(a*SR):int(b*SR)])-db(seg))/20)
        out=join(out,seg.copy())
    pos=b
out=join(out,A[int(pos*SR):].copy())
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-ac','2','-b:a','192k','out/carpet-gift-narration.mp3'],input=out.astype(np.float32).tobytes(),check=True)
print('cuts',[(round(a,3),round(b,3)) for a,b,_,_ in E],'len',round(len(out)/SR,2))
