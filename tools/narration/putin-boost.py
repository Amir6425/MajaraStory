import numpy as np,subprocess,json,sys
SR=44100;END=float(sys.argv[1])
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','out/putin/raw.wav','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,dtype=np.float32).copy()
hop=441;n=len(x)//hop;d=20*np.log10(np.sqrt(np.mean(x[:n*hop].reshape(n,hop)**2,1))+1e-12)
tags=[w['start'] for w in json.load(open('out/putin/words.json'))['words'] if w['text'].startswith('[')][1:]
tags.append(END)
y=x.copy();R=int(0.03*SR)
for T in tags:
    k=int(T*100)
    while k>0 and d[k]>-50: k-=1
    while k>0 and d[k]<-50: k-=1
    rs=k+1; a=rs-30
    lv=10*np.log10(np.mean(10**(d[a:rs]/10)))
    gdb=float(np.clip(-29-lv,0,6)); g=10**(gdb/20)
    env=np.ones(len(x));A=a*hop;B=rs*hop+int(0.05*SR)
    env[A:B]=g; env[A-R:A]=np.linspace(1,g,R); env[B:B+R]=np.linspace(g,1,R)
    y[A-R:B+R]=x[A-R:B+R]*env[A-R:B+R]
    print(round(T,2),'tail',round(lv,1),'boost',round(gdb,1))
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','pcm_s16le','out/putin/raw-boost.wav'],input=np.clip(y,-1,1).tobytes(),check=True)
