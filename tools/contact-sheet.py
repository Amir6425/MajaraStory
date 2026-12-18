import sys,glob
from PIL import Image,ImageDraw
fs=sorted(glob.glob(sys.argv[1]+'/*.png'),key=lambda p:float(p.split('/')[-1][:-4]))
out=sys.argv[2];per=8
for g in range(0,len(fs),16):
    ims=[]
    for f in fs[g:g+16]:
        im=Image.open(f).convert('RGB');w,h=im.size;s=h/1920;d=ImageDraw.Draw(im)
        for y in (285,1635): d.line([(0,y*s),(w,y*s)],fill=(0,255,255),width=2)
        d.rectangle([0,1490*s,w,1670*s],outline=(255,0,255),width=2)
        d.text((4,4),f.split('/')[-1][:-4],fill=(255,255,0))
        ims.append(im)
    w,h=ims[0].size;rows=(len(ims)+per-1)//per
    S=Image.new('RGB',(w*per,h*rows))
    for i,im in enumerate(ims): S.paste(im,((i%per)*w,(i//per)*h))
    S.save(f'{out}{g//16}.png')
