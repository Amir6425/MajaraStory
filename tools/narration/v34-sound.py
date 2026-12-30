# Original score + sound effects for the V34 preview, synthesised from scratch with numpy (nothing sampled, so no
# rights to clear). Cue times follow CUT in src/v34/Video.tsx. Usage: python3 tools/narration/v34-sound.py out.wav
import sys, wave, numpy as np
SR, D = 48000, 30.0
N = int(SR * D); rng = np.random.default_rng(7)
mus, fx = np.zeros((N, 2)), np.zeros((N, 2))
def T(d): return np.arange(int(SR * d)) / SR
def add(bus, at, x, g=1.0, pan=0.0):
    i = int(at * SR)
    if i < 0: x = x[-i:]; i = 0
    n = min(len(x), N - i)
    if n <= 0: return
    a = (pan + 1) * np.pi / 4
    bus[i:i+n, 0] += x[:n] * g * np.cos(a) * 1.414; bus[i:i+n, 1] += x[:n] * g * np.sin(a) * 1.414
def band(x, lo, hi):
    F = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    m = 1 / (1 + (f / hi) ** 6) * (1 - 1 / (1 + (f / max(lo, 1)) ** 6)); return np.fft.irfft(F * m, len(x))
def noise(d, lo, hi):
    x = band(rng.standard_normal(int(SR * d)), lo, hi); return x / (np.abs(x).max() + 1e-9)
def fade(x, a, r):
    n = len(x); e = np.ones(n); A, R = int(a * SR), int(r * SR)
    if A: e[:A] = np.linspace(0, 1, A) ** 2
    if R: e[-R:] *= np.linspace(1, 0, R) ** 2
    return x * e
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def pad(m, d, bright=6):
    t = T(d); y = sum(np.sin(2*np.pi*hz(m)*k*(1+dt)*t + rng.random()*6) / k**1.7 for k in range(1, bright) for dt in (-.0025, 0, .003))
    return fade(y / 5 * (1 + .12*np.sin(2*np.pi*.3*t)), min(.9, d/3), min(1.2, d/2.5))
def bell(m, d=3.0):
    t = T(d); return sum(np.sin(2*np.pi*hz(m)*r*t) * a * np.exp(-t*q) for r, a, q in ((1, 1, 1.5), (2, .45, 2.4), (3.01, .2, 4), (4.03, .1, 6))) * np.minimum(1, t/.004)
def pluck(m, d=.42):
    t = T(d); return sum(np.sin(2*np.pi*hz(m)*k*t) / k**1.3 for k in range(1, 8)) * np.exp(-t*9) * np.minimum(1, t/.004)
def hit(d=2.2, f=46):
    t = T(d); return np.sin(2*np.pi*(f*t + 34*(1-np.exp(-t*14))/14)) * np.exp(-t*2.4) + .35*noise(d, 30, 400)*np.exp(-t*9)
def whoosh(d=.5):
    n = noise(d, 500, 5000); return n * np.sin(np.pi*np.linspace(0, 1, len(n)))**3
def riser(d):
    t = T(d); k = t/d; return (noise(d, 800, 7000)*.5 + np.sin(2*np.pi*(180*t + 260*t*t/d))*.35) * k**3
def thud():
    t = T(.5); return np.sin(2*np.pi*(80*t + 6*(1-np.exp(-t*30)))) * np.exp(-t*14) + .7*noise(.5, 200, 3500)*np.exp(-t*45)
def shutter():
    x = np.zeros(int(.16*SR)); a = noise(.03, 1800, 9000)*np.exp(-T(.03)*120); x[:len(a)] += a; i = int(.075*SR); x[i:i+len(a)] += a*.8; return x
def popn():
    t = T(.12); return np.sin(2*np.pi*(420*t + 1500*t*t)) * np.exp(-t*34)
def applause(d, dens):
    x = np.zeros(int(d*SR))
    for _ in range(int(d*dens)):
        c = noise(.022, 700+rng.random()*900, 3500+rng.random()*2500) * np.exp(-T(.022)*170); i = int(rng.random()*(len(x)-len(c))); x[i:i+len(c)] += c*(.3+rng.random()*.7)
    return x / np.abs(x).max()
def crowd(d):
    t = T(d); x = sum(noise(d, lo, lo*1.6) * (.6+.4*np.sin(2*np.pi*(.7+i*.31)*t+i)) for i, lo in enumerate((260, 420, 700, 1100))); return x / np.abs(x).max()

# ── music: D minor, slow; the pulse enters with the army and stops when he vanishes
CH = [(0, 4.4, (38, 50, 57, 62, 65)), (4.2, 4, (34, 46, 58, 62, 65)), (8, 1.7, (38, 50, 57, 62)), (11, 4, (31, 43, 55, 58, 62)), (14.8, 4, (38, 50, 57, 62, 65)), (22, 5.1, (34, 46, 53, 62, 65)), (27, 3, (33, 45, 57, 61, 64))]
for a, d, ns in CH:
    for m in ns: add(mus, a, pad(m, d), .115 if m > 45 else .2, (m % 5 - 2) * .22)
for a, m in ((.4, 74), (1.5, 77), (2.6, 76), (3.4, 69), (4.9, 74), (6.1, 70), (6.9, 69), (11.1, 70), (12.2, 69), (13.2, 67), (22.1, 74), (22.9, 77), (23.7, 81), (24.6, 79), (25.4, 77), (26.2, 74)): add(mus, a, bell(m), .13, .25 * np.sin(m))
st = .2
for i in range(19):  # army ostinato
    add(mus, 14.8 + i*st, pluck([38, 38, 50, 38, 41, 38, 45, 38][i % 8]), .3)
    if i % 4 == 0: add(mus, 14.8 + i*st, hit(.7, 52), .42)
for i in range(17): add(mus, 23.6 + i*st, pluck([46, 53, 58, 53][i % 4]), .13, .3*(-1)**i)
for a in (18.8, 19.8, 20.8): add(mus, a, hit(.8, 44), .4); add(mus, a+.22, hit(.7, 42), .26)  # heartbeat
add(mus, 18.6, pad(26, 3.5, 9), .22); add(mus, 18.9, pad(75, 3, 3), .035); add(mus, 19, pad(76, 3, 3), .03)  # thin dissonance
add(mus, 9.9, hit(2.4), .55); add(mus, 9.9, pad(63, 1.4, 4), .05); add(mus, 9.9, pad(62, 1.4, 4), .05)

# ── effects
C = crowd(8.1); env = np.interp(np.arange(len(C))/SR, [0, .4, 4.2, 7.6, 8.1], [.2, 1, .75, .35, .0]); add(fx, 0, C*env, .24)
A = applause(5.4, 420); add(fx, .1, A*np.interp(np.arange(len(A))/SR, [0, .5, 3.6, 5.4], [.1, 1, .75, 0]), .3)
for q in (.5, 1.25, 1.7, 2.6, 3.2): add(fx, 4.2+q, shutter(), .42, rng.random()-.5)
for q in (.35, 1.5, 5.1, 5.5, 6.3, 15.2, 19.1, 22.25, 23.95, 24.3, 24.65, 28.65): add(fx, q, popn(), .2)
for q in (4.2, 11, 14.8, 22, 23.6): add(fx, q-.27, whoosh(), .3)
for i in range(4): add(fx, 4.35+i*.39, thud(), .14, -.3+i*.1)  # steps
F = noise(.5, 1500, 6000)*np.exp(-T(.5)*9); add(fx, 8.35, popn(), .3); add(fx, 8.35, F, .05)
add(fx, 11.75, thud(), .85, -.4); add(fx, 13.35, thud(), .9, .4); add(fx, 11.75, hit(1.2), .3); add(fx, 13.35, hit(1.2), .3)
R = noise(3.9, 28, 170); t = T(3.9); add(fx, 14.75, fade(R*(.75+.25*np.sin(2*np.pi*11*t)), .3, .25), .62)  # tanks
S = np.zeros(int(3.9*SR))
for i in range(58): c = noise(.03, 1500, 4500)*np.exp(-T(.03)*110); j = int((i*.066+rng.random()*.01)*SR); S[j:j+len(c)] += c[:len(S)-j]
add(fx, 14.75, fade(S, .3, .25), .1, .3)
add(fx, 19.2, riser(1.0), .16)
for i in range(16): add(fx, 19.5+i*.115, noise(.02, 2500, 8000)*np.exp(-T(.02)*200), .16)  # years tick
add(fx, 20.5, whoosh(.8), .25); add(fx, 20.55, hit(1.6), .5)
for i in range(6):  # crickets
    t = T(.22); add(fx, 22.1+i*.25, np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*34*t) > 0)*np.sin(np.pi*t/.22), .022, .5*(-1)**i)
for i in range(5): add(fx, 23.9+i*.5, noise(.02, 1800, 5000)*np.exp(-T(.02)*170), .1, .5)  # wall clock
for q in (26.05, 26.25): add(fx, q, noise(.2, 900, 4200)*np.sin(np.pi*np.linspace(0, 1, int(.2*SR))), .22, -.6)  # the red cross
for i in range(4): t = T(.05); add(fx, 27.02+i*.1, np.sin(2*np.pi*1900*t)*np.exp(-t*30), .22)
t = T(1.9); B = np.tanh(3.2*(np.sin(2*np.pi*(38*t+70*(1-np.exp(-t*9))/9))*np.exp(-t*2) + noise(1.9, 25, 900)*np.exp(-t*2.6) + .5*noise(1.9, 900, 6000)*np.exp(-t*7)))
add(fx, 27.42, fade(B, 0, .4), .72)
for i in range(22): add(fx, 27.6+rng.random()*.75, noise(.05, 600, 4000)*np.exp(-T(.05)*80), .1+rng.random()*.12, rng.random()*1.6-.8)
add(fx, 28.72, thud(), .4); add(fx, 29.45, shutter(), .5); add(fx, 29.45, hit(.55, 40), .95)

def verb(b, d=1.9, g=.22):  # short hall
    n = int(d*SR); L = 1 << int(np.ceil(np.log2(N+n))); out = np.zeros_like(b)
    for c in (0, 1):
        ir = band(rng.standard_normal(n), 120, 5000)*np.exp(-np.arange(n)/SR*3.6); ir /= np.sqrt((ir**2).sum())
        out[:, c] = np.fft.irfft(np.fft.rfft(b[:, c], L)*np.fft.rfft(ir, L), L)[:N]
    return b + g*out
m = verb(mus)*.9; duck = np.interp(np.arange(N)/SR, [9.84, 9.89, 10, 27.38, 27.42, 27.9, 28.3], [1, .2, 1, 1, .15, .4, 1]); m *= duck[:, None]
y = np.tanh((m + verb(fx, 1.3, .13)) * 1.15); e = np.ones(N); e[:2400] = np.linspace(0, 1, 2400); k = int(.12*SR); e[-k:] = np.linspace(1, 0, k)
y *= e[:, None]; y *= .89/np.abs(y).max()
with wave.open(sys.argv[1], "wb") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y*32767).astype("<i2").tobytes())
r = lambda a, b: round(20*np.log10(np.sqrt((y[int(a*SR):int(b*SR)]**2).mean())+1e-9), 1)
C = [0, 4.2, 8, 9.5, 11, 14.8, 18.6, 22, 23.6, 27, 28.4, 30]; print("rms dB per scene", [r(a, b) for a, b in zip(C, C[1:])])
