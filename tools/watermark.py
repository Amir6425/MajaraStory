# usage: python3 tools/watermark.py in.mp4 out.mp4 brand(raze|majara|kourosh|kourosh-only)
# kourosh = sponsored Instagram cut: MajaraStory (stronger) and the Kourosh Rug logo take turns at the same spot, 5 s each.
# Run from the repo root. majara = Instagram (MajaraStory, bottom-left 70,250). raze = Persian YouTube (Raze.Dastan, 48,150, 5 s on / 5 s off, first 2 min).
import sys, subprocess
src, dst, brand = sys.argv[1:4]
def F(slots): return '+'.join(f"clip(min((T-{k})*2\\,({k}+5-T)*2)\\,0\\,1)" for k in slots)
B = {'kourosh': (None, 0, 0), 'kourosh-only': (None, 0, 0), 'raze': ('brand/raze-dastan-watermark/raze-wm-58.png', 48, 150), 'majara': ('public/watermark/MajaraStory-watermark.png', 70, 250)}[brand]
bs = list(range(1, 200, 15))  # majara: 5 s on, 10 s off (fades 0.5 s)
def g(i, slots): return f"[{i}:v]format=rgba,geq=r='r(X\\,Y)':g='g(X\\,Y)':b='b(X\\,Y)':a='alpha(X\\,Y)*({F(slots)})'[w{i}]"
if brand == 'kourosh-only':  # sponsored cut without any MajaraStory tag: the Kourosh logo 5 s on, 5 s off
    fc = ';'.join([g(1, list(range(1, 200, 10))), "[0:v][w1]overlay=64:165:shortest=1,format=yuv420p[v]"])
    ins = ['-loop', '1', '-framerate', '30', '-i', 'public/watermark/Kourosh-watermark-small.png']
elif brand == 'kourosh':
    m, k = list(range(1, 200, 20)), list(range(11, 200, 20))
    fc = ';'.join([g(1, m), g(2, k), "[0:v][w1]overlay=64:186:shortest=1[v1]", "[v1][w2]overlay=64:165:shortest=1,format=yuv420p[v]"])
    ins = ['-loop', '1', '-framerate', '30', '-i', 'public/watermark/MajaraStory-watermark-strong-small.png', '-loop', '1', '-framerate', '30', '-i', 'public/watermark/Kourosh-watermark-small.png']
elif brand == 'raze':  # YouTube: Raze.Dastan 5 s, empty 5 s, repeat; no Hamdel
    bs = list(range(1, 121, 10))
    fc = ';'.join([g(1, bs), f"[0:v][w1]overlay={B[1]}:{B[2]}:shortest=1,format=yuv420p[v]"])
    ins = ['-loop', '1', '-framerate', '30', '-i', B[0]]
else:
    # no sponsor (Hamdel) watermark any more, per user
    fc = ';'.join([g(1, bs), f"[0:v][w1]overlay={B[1]}:{B[2]}:shortest=1,format=yuv420p[v]"])
    ins = ['-loop', '1', '-framerate', '30', '-i', B[0]]
cmd = ['ffmpeg', '-v', 'error', '-y', '-i', src, *ins,
       '-filter_complex', fc, '-map', '[v]', '-map', '0:a?', '-c:v', 'libx264', '-crf', '16', '-preset', 'slow', '-profile:v', 'high', '-pix_fmt', 'yuv420p',
       '-c:a', 'copy', '-movflags', '+faststart', dst]
subprocess.run(cmd, check=True)
