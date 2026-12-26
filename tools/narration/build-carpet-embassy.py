# V27 embassy insert: puts public/vo-carpet/embassy.mp3 (Peyman; «چند ماه بعد، ۱۳ آبانِ ۱۳۵۸ … گروگان نگه داشتن.» take
# v3-B + «همون کارتری … انتخاباتِ بعدی رو باخت.» from the first take; house rhythm atempo 1.12 already applied) into
# public/vo-carpet/narration.mp3 right after «ایران رو ترک کرد.» (word 184). Writes public/vo-carpet/narration-emb.mp3
# and src/v27/words-emb.ts (the base WORDS with every word after the insert shifted, plus EMB = the inserted words).
import re,subprocess,numpy as np
SR=44100;T=1.12
def load(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,dtype=np.float32).copy()
base=load('public/vo-carpet/narration.mp3');emb=load('public/vo-carpet/embassy.mp3')
src=open('src/v27/words.ts').read()
W=[(float(a),float(b),c) for a,b,c in re.findall(r'\[([\d.]+), ([\d.]+), "([^"]+)"\]',src)]
LINES=re.search(r'LINES = (\[[^\]]*\])',src).group(1)
P=(W[184][1]+W[185][0])/2;i=int(P*SR)
GAP=0.06  # plus the half-gaps already around P → about 0.13 s after «کرد.» and before «رابطه»
z=np.zeros(int(GAP*SR),np.float32)
out=np.concatenate([base[:i],z,emb,z,base[i:]])
D=(len(emb)+2*len(z))/SR;E0=P+GAP
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-ac','2','-b:a','192k','public/vo-carpet/narration-emb.mp3'],input=out.tobytes(),check=True)
# inserted words (times in the take, before the 1.12 tempo). Part 1 = take v3-B 0–13.40 s, part 2 = first take from 13.60 s.
P1=[(0.16,0.40,'چند'),(0.44,0.64,'ماه'),(0.72,1.28,'بعد،'),(1.44,1.92,'۱۳'),(2.00,2.40,'آبانِ'),(2.48,4.28,'۱۳۵۸،'),(4.48,5.12,'دانشجوها'),
    (5.16,5.60,'ریختن'),(5.64,5.84,'توی'),(5.96,6.32,'سفارتِ'),(6.40,6.72,'آمریکا'),(6.80,6.96,'در'),(7.04,7.73,'تهران؛'),(7.79,7.84,'و'),
    (7.92,8.64,'۵۲'),(8.72,9.00,'نفر'),(9.04,9.52,'آمریکایی'),(9.72,9.96,'رو،'),(10.00,11.68,'۴۴۴'),(11.80,12.11,'روز،'),
    (12.13,12.56,'گروگان'),(12.64,12.92,'نگه'),(12.96,13.31,'داشتن.')]
P2=[(13.82,13.92,'همون'),(14.00,14.40,'کارتری'),(14.44,14.56,'که'),(14.60,14.96,'کنارِ'),(15.12,15.28,'شاه'),(15.36,15.68,'اشک'),(15.73,16.00,'ریخته'),
    (16.08,16.56,'بود،'),(16.64,16.80,'سرِ'),(16.96,17.28,'همین'),(17.32,18.08,'گروگان‌ها،'),(18.32,18.80,'انتخاباتِ'),(18.92,19.08,'بعدی'),(19.12,19.28,'رو'),(19.40,19.79,'باخت.')]
EMB=[(E0+s/T,E0+e/T,w) for s,e,w in P1]+[(E0+(s-0.20)/T,E0+(e-0.20)/T,w) for s,e,w in P2]
L=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','public/vo-carpet/narration-emb.mp3'],capture_output=True,text=True).stdout)
with open('src/v27/words-emb.ts','w') as f:
    f.write('// built by tools/narration/build-carpet-embassy.py: the base words with the embassy lines inserted after word 184\n')
    f.write(f'export const AUDIO_LEN = {L:.3f};\nexport const NAR_END = {len(W)};\nexport const EMB_A = {P:.3f}; // cut point (end of the «ترک کرد» scene)\nexport const EMB_D = {D:.3f};\nexport const EMB_SPLIT = {len(P1)}; // first word of the Carter line\n')
    f.write('export const WORDS: [number, number, string][] = [\n')
    for k,(s,e,w) in enumerate(W):
        sh=D if k>184 else 0
        f.write(f'  [{s+sh:.3f}, {e+sh:.3f}, "{w}"], // {k}\n')
    f.write('];\nexport const EMB: [number, number, string][] = [\n')
    for k,(s,e,w) in enumerate(EMB): f.write(f'  [{s:.3f}, {e:.3f}, "{w}"], // {k}\n')
    f.write('];\nexport const LINES = '+LINES+';\n')
print('insert at',round(P,3),'D',round(D,3),'len',round(L,3))
