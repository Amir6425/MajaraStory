import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, interpolateColors, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { Cam, Counter, Flash, Latin, Stage, Stamp, Txt, Vignette } from "../v17/Video";
import { Hand, Head, Human, HumanProps } from "../characters/Human";
import { AK, Clerk, Doctor, Engineer, Kid, KR, PolPot, Prisoner33, Reporter, SKINS, Teacher, Townsman, Townswoman, Viet, Worker } from "../characters/KhmerCast";
import { Bike, Birds, Fronds, Phone, Shaft, Stomp, Book, Bundle, Clouds, Hoe, Jungle, KH_PATH, Lorry, Note, Paddy, Palm, Palm5, Road, School, Specs, StiltHut, Street, Suitcase, Tank, Typewriter } from "./props";
import { AUDIO_LEN, LINES, NAR_END, WORDS } from "./words";

// V33 «کشوری که عینکی‌ها رو می‌کشت» — Cambodia under the Khmer Rouge, 1975–79, and the end of Pol Pot. The user's own script,
// one scene per narrated line, cut on the word. Violence is only ever implied. Caption band y 1490–1670 stays clear.
const W = 1080, H = 1920, FPS = 30;
const INK = "#1d1512";
const GOLD = "#d8b048";
const TAIL = 0.5;
export const V33_FRAMES = Math.round((AUDIO_LEN + TAIL) * FPS);
const fr = (t: number) => Math.min(V33_FRAMES, Math.round(t * FPS));
const wn = (i: number) => WORDS[i][0];
const cutN = (n: number) => (n === 0 ? 0 : Math.max(WORDS[n - 1][1] + 0.04, WORDS[n][0] - 0.03));
const T0 = V33_FRAMES / FPS;
const cl = (k: number) => (k < LINES.length ? cutN(LINES[k]) : T0);
const SceneStart = React.createContext(0);
const useT = () => React.useContext(SceneStart) + useCurrentFrame() / FPS;
const ease = Easing.bezier(0.45, 0, 0.25, 1);
const lin = (t: number, a: number, b: number, v0: number, v1: number) => interpolate(t, [a, Math.max(b, a + 0.01)], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
const lerp = (t: number, a: number, b: number, v0: number, v1: number) => interpolate(t, [a, Math.max(b, a + 0.01)], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
const pop = (t: number, a: number, d = 0.35) => interpolate(t, [a, a + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.back(1.8)) });
const fade = (t: number, a: number, d = 0.3) => lin(t, a, a + d, 0, 1);
const blinkAt = (t: number, seed = 0) => { const k = (t * 30 + seed * 37) % 110; return k < 5 ? 1 - Math.abs(k - 2.5) / 2.5 : 0; };
const talkAt = (t: number) => ((Math.sin(t * 19) + 1) / 2) * (0.6 + 0.4 * Math.sin(t * 7.3));
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const fa = (n: number) => n.toLocaleString("fa-IR").replace(/٬/g, "");
const shake = (t: number, a: number, d = 0.35, amp = 14) => (t > a && t < a + d ? Math.sin(t * 95) * amp * (1 - (t - a) / d) : 0);

const BG: React.FC<{ id: string; stops: [number, string][] }> = ({ id, stops }) => (
  <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{stops.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}</linearGradient></defs><rect x={-600} y={-600} width={W + 1200} height={H + 1200} fill={`url(#${id})`} /></g>
);
const Label: React.FC<{ x: number; y: number; k: number; text: string; bg?: string; fg?: string; s?: number; rot?: number }> = ({ x, y, k, text, bg = "#111", fg = "#ffcc33", s = 50, rot = 0 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
    <rect x={-(text.length * s * 0.29 + 36)} y={-s * 0.88} width={text.length * s * 0.58 + 72} height={s * 1.5} rx={s * 0.36} fill={bg} stroke={fg} strokeWidth={5} opacity={0.95} />
    <Txt x={0} y={s * 0.28} s={s} fill={fg}>{text}</Txt>
  </g>
) : null;
const DateTag: React.FC<{ x: number; y: number; k: number; text: string }> = ({ x, y, k, text }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-text.length * 15 - 40} y={-52} width={text.length * 30 + 80} height={88} rx={12} fill="#111" stroke="#ffcc33" strokeWidth={5} opacity={0.94} />
    <rect x={-text.length * 15 - 40} y={28} width={text.length * 30 + 80} height={10} fill="#b01c22" />
    <Txt x={0} y={10} s={50} fill="#ffcc33">{text}</Txt>
  </g>
) : null;
const Info: React.FC<{ x: number; y: number; k: number; head: string; body: string; w?: number }> = ({ x, y, k, head, body, w = 880 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k})`} opacity={Math.min(1, k * 1.5)}>
    <rect x={-w / 2} y={-70} width={w} height={150} rx={22} fill="#111" opacity={0.9} stroke={GOLD} strokeWidth={5} />
    <rect x={w / 2 - 22} y={-70} width={22} height={150} rx={6} fill="#b01c22" />
    <Txt x={0} y={-14} s={40} fill="#ffcc33">{head}</Txt>
    <Txt x={0} y={46} s={31} fill="#fff">{body}</Txt>
  </g>
) : null;
const Defs: React.FC = () => (
  <defs>
    <filter id="v33soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8" /></filter>
    <filter id="v33glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40" /></filter>
    <filter id="v33grey"><feColorMatrix type="saturate" values="0.1" /></filter>
    <radialGradient id="v33torch" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#fff6d0" stopOpacity={0.55} /><stop offset="1" stopColor="#fff6d0" stopOpacity={0} /></radialGradient>
  </defs>
);
const Glow: React.FC<{ x: number; y: number; r: number; c: string; o?: number }> = ({ x, y, r, c, o = 0.5 }) => <circle cx={x} cy={y} r={r} fill={c} opacity={o} filter="url(#v33glow)" />;
const Stars: React.FC<{ n?: number; h?: number; t?: number; o?: number }> = ({ n = 80, h = 900, t = 0, o = 1 }) => <g opacity={o}>{Array.from({ length: n }, (_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 50) * h} r={1.2 + rnd(i + 9) * 2.4} fill="#fff" opacity={0.35 + 0.5 * Math.abs(Math.sin(t * 1.5 + i))} />)}</g>;
const Dust: React.FC<{ t: number; x: number; y: number; w: number; h: number; o?: number; c?: string }> = ({ t, x, y, w, h, o = 0.6, c = "#fff6d8" }) => (
  <g>{Array.from({ length: 36 }, (_, i) => <circle key={i} cx={x + rnd(i) * w + Math.sin(t * 0.8 + i) * 12} cy={y + ((rnd(i + 3) * h + t * 14) % h)} r={1.5 + rnd(i + 6) * 2.5} fill={c} opacity={o * (0.4 + 0.6 * Math.abs(Math.sin(t + i)))} />)}</g>
);
const Moon: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 50 }) => <g><circle cx={x} cy={y} r={r * 3} fill="#dfe8ff" opacity={0.07} /><circle cx={x} cy={y} r={r * 1.6} fill="#dfe8ff" opacity={0.1} /><circle cx={x} cy={y} r={r} fill="#f2f0e4" /></g>;
// the bare bulb on its cord, swinging a little
const Bulb: React.FC<{ x: number; y: number; t: number; len?: number; o?: number }> = ({ x, y, t, len = 260, o = 1 }) => {
  const a = Math.sin(t * 1.3) * 4;
  return (
    <g transform={`rotate(${a} ${x} ${y})`}>
      <path d={`M ${x} ${y} V ${y + len}`} stroke="#111" strokeWidth={4} />
      <circle cx={x} cy={y + len + 18} r={170} fill="#fff2b0" opacity={0.08 * o} />
      <circle cx={x} cy={y + len + 18} r={20} fill="#fff2b0" opacity={(0.85 + 0.15 * Math.sin(t * 23)) * o} />
    </g>
  );
};

// distance walked since t0 at v px/s (feed the same number to x and to the rig's walk so feet never slide)
const go = (t: number, t0: number, v: number, t1 = 1e9) => Math.max(0, Math.min(t, t1) - t0) * v;
const Desk: React.FC<{ x: number; y: number; w: number; h?: number }> = ({ x, y, w, h = 210 }) => <g transform={`translate(${x} ${y})`}><rect x={-w / 2} y={-h} width={w} height={24} fill="#7a5632" stroke={INK} strokeWidth={5} /><rect x={-w / 2 + 20} y={-h + 24} width={26} height={h - 24} fill="#5e4024" stroke={INK} strokeWidth={4} /><rect x={w / 2 - 46} y={-h + 24} width={26} height={h - 24} fill="#5e4024" stroke={INK} strokeWidth={4} /></g>;
const Chair: React.FC<{ x: number; y: number; s?: number; flip?: boolean }> = ({ x, y, s = 1, flip }) => <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={INK} strokeWidth={4} fill="#6a4a2a"><rect x={-66} y={-180} width={120} height={18} /><rect x={-68} y={-380} width={16} height={380} /><rect x={36} y={-164} width={14} height={164} /><rect x={-70} y={-372} width={14} height={110} /></g>;
const SIT = { view: "side" as const, hip: [-6, -200] as [number, number], fl: [138, 0] as [number, number], fr: [160, 0] as [number, number] };
const Tiles: React.FC<{ y: number; c1?: string; c2?: string }> = ({ y, c1 = "#c8a878", c2 = "#a87a54" }) => <g><rect x={-200} y={y} width={1500} height={900} fill={c1} />{Array.from({ length: 6 }, (_, r) => Array.from({ length: 15 }, (_, i) => { const d = (q: number) => 0.6 + q * 0.28, x = (k: number, q: number) => 540 + (k - 7) * 170 * d(q), yy = (q: number) => y + q * q * 16 + q * 34; return (i + r) % 2 ? <path key={`${r}${i}`} d={`M ${x(i, r)} ${yy(r)} H ${x(i + 1, r)} L ${x(i + 1, r + 1)} ${yy(r + 1)} H ${x(i, r + 1)} Z`} fill={c2} opacity={0.75} /> : null; }))}</g>;

// S0 hook: a row of Khmer Rouge under a red dawn; in front, a pair of spectacles in the dust — the lenses crack on «می‌کشت»
const S0: React.FC = () => {
  const t = useT(), k = wn(4), cr = lin(t, k, k + 0.16, 0, 1);
  return <Stage><Defs />
    <Cam z={lerp(t, 0, cl(1), 1, 1.05)} cy={1200} dx={shake(t, k)}>
      <BG id="s0" stops={[[0, "#2a0e12"], [0.45, "#a03424"], [0.62, "#e88a4a"], [1, "#5a2a1e"]]} /><circle cx={540} cy={860} r={210} fill="#ffc878" opacity={0.85} />
      <Palm x={90} y={1130} h={560} t={t} tone="#2a1a1a" trunk="#2a1a1a" /><Palm x={1010} y={1130} h={470} t={t} tone="#2a1a1a" trunk="#2a1a1a" />
      <Birds t={t} y={760} c="#2a1416" /><Road y={1110} c="#8a5a3e" dust="#6a402a" /><Dust t={t * 2} x={0} y={760} w={1080} h={640} c="#ffb060" />
      {[[210, 1], [870, 2]].map(([x, s]) => <KR key={x} seed={s} x={x} y={1170} h={680} blink={blinkAt(t, s)} />)}<KR seed={0} x={540} y={1200} h={740} blink={blinkAt(t, 5)} />
      <ellipse cx={540} cy={1425} rx={390} ry={30} fill="#000" opacity={0.3} /><Specs x={540} y={1330} s={1.6} rot={-5 + cr * 3} crack={cr} />
      {t > k - 0.3 && <Stomp x={735} y={1405 - (1 - lin(t, k - 0.2, k, 0, 1)) * 1150} />}{cr > 0 && Array.from({ length: 16 }, (_, i) => { const a = rnd(i) * 6.28, d = lin(t, k, k + 0.7, 0, 130 + rnd(i + 5) * 170); return <path key={i} transform={`translate(${(i % 2 ? 370 : 710) + Math.cos(a) * d} ${1330 + Math.sin(a) * d * 0.7 + d * d * 0.001}) rotate(${d * 2 + i * 40})`} d="M -12 8 L 2 -14 L 12 9 Z" fill="#e8f6fc" stroke={INK} strokeWidth={2} opacity={1 - lin(t, k + 0.4, k + 0.8, 0, 1)} />; })}
    </Cam><Flash t={t} at={k} d={0.16} /><Vignette o={0.5} /></Stage>;
};
// S1 the map
const S1: React.FC = () => {
  const t = useT(), a = cl(1);
  return <Stage><Defs />
    <Cam z={lerp(t, a, cl(2), 1.02, 1.12)} cy={900}><rect x={-200} y={-200} width={1500} height={2400} fill="#cdb98e" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${-60 + i * 110} -200 V 2200 M -200 ${i * 180} H 1300`} stroke="#a08a5c" strokeWidth={2} opacity={0.5} />)}
      <path d="M -200 -200 H 1300 V 1200 Q 1060 1290 960 1400 Q 860 1530 620 1500 Q 520 1360 380 1300 Q 290 1240 250 1100 Q 120 1140 40 1330 Q -60 1300 -200 1360 Z" fill="#dcc896" stroke="#7a6640" strokeWidth={4} /><path d="M -200 1360 Q -60 1300 40 1330 Q 120 1140 250 1100 Q 290 1240 380 1300 Q 520 1360 620 1500 Q 860 1530 960 1400 Q 1060 1290 1300 1200 V 2300 H -200 Z" fill="#8ab0b4" />
      <g transform={`translate(540 860) scale(${1.12 * lerp(t, a, a + 0.5, 0.94, 1)})`}><path d={KH_PATH} fill="#000" opacity={0.25} transform="translate(12 16)" /><path d={KH_PATH} fill="#b8402e" stroke={INK} strokeWidth={8} strokeLinejoin="round" /><path d="M 60 -262 Q 30 -160 70 -60 Q 90 40 60 130 L 84 200 M 60 130 Q -30 60 -90 10 Q -140 -30 -170 -60" stroke="#7ab4c4" strokeWidth={13} fill="none" /><ellipse cx={-120} cy={-18} rx={58} ry={24} fill="#7ab4c4" transform="rotate(38 -120 -18)" />
        <circle cx={60} cy={130} r={17 + 8 * Math.abs(Math.sin(t * 4))} fill="#ffcc33" opacity={0.5} /><circle cx={60} cy={130} r={14} fill="#ffcc33" stroke={INK} strokeWidth={5} /><Txt x={-60} y={180} s={44} fill="#fff" stroke={INK} sw={9}>پنوم‌پن</Txt><Txt x={-20} y={-120} s={76} fill="#fff" stroke={INK} sw={12}>کامبوج</Txt></g>
      <Txt x={190} y={560} s={50} fill="#5a4a2c">تایلند</Txt><Txt x={760} y={430} s={50} fill="#5a4a2c">لائوس</Txt><Txt x={900} y={1270} s={50} fill="#5a4a2c">ویتنام</Txt>
    </Cam><DateTag x={540} y={300} k={pop(t, wn(6))} text="سال ۱۹۷۵" /><Vignette o={0.4} /></Stage>;
};
// S2 the victors drive in along the boulevard
const S2: React.FC = () => {
  const t = useT(), a = cl(2), d = lerp(t, a - 0.6, cl(3) + 1.2, 0, 900), w = go(t, a - 1, 175);
  return <Stage><Defs /><Cam z={lerp(t, a, cl(3), 1.03, 1.1)} cy={1100}>
    <BG id="s2" stops={[[0, "#6aa4c8"], [0.5, "#dce4d0"], [1, "#d8c8a0"]]} /><Clouds t={t} y={420} /><Birds t={t} y={560} /><Street y={1080} /><Palm x={60} y={1120} h={480} t={t} /><Palm x={1010} y={1120} h={520} t={t} />
    <Road y={1090} />{[[90, 1], [240, 0], [960, 5]].map(([x, s]) => s === 0 ? <Townswoman key={x} seed={3} x={x} y={1165} h={370} blink={blinkAt(t, 3)} /> : <Townsman key={x} seed={s} x={x} y={1165} h={400} blink={blinkAt(t, s)} />)}
    <Lorry x={-60 + d} y={1300} s={1.12} t={t} flag travel={d}>{[-140, -10, 120].map((x, i) => { const f = (t * 4.2) % 1, fire = i === 0 && t > wn(18) - 0.2 && t < wn(23); return i > 0 ? <KR key={x} seed={i} woman={i === 1} x={x} y={-6} h={330} view="side" />
      : <KR key={x} seed={4} x={x} y={-6} h={330} view="side" headRot={-10} hr={[62, -572 + (fire && f < 0.2 ? 9 : 0)]} hl={[84, -664 + (fire && f < 0.2 ? 9 : 0)]} propR={<g><AK rot={-80} s={0.95} />{fire && f < 0.22 && <g transform="rotate(-80) translate(164 -10) scale(1.7)"><path d="M 0 -9 L 34 -22 L 26 -7 L 66 0 L 26 7 L 34 22 L 0 9 Z" fill="#ffd84a" stroke="#ff8a2a" strokeWidth={5} /></g>}</g>} />; })}</Lorry>
    {[0, 1, 2].map((i) => <KR key={i} seed={i + 4} woman={i === 1} view="side" x={-60 + i * 300 + w} y={1450} h={560} walk={w + i * 130} />)}<Dust t={t} x={0} y={1000} w={1080} h={460} c="#e8d4a8" />
  </Cam><Info x={540} y={330} k={pop(t, wn(18))} head="خمرهای سرخ" body="۱۷ آوریل ۱۹۷۵؛ ورود به پنوم‌پن" w={760} /><Vignette o={0.4} /></Stage>;
};
// S3 the mild teacher, then Paris
const S3: React.FC = () => {
  const t = useT(), a = cl(3), p = wn(35) - 0.05;
  if (t >= p) return <Stage><Defs /><Cam z={lerp(t, p, cl(4), 1.02, 1.1)} cy={1000}>
    <BG id="s3b" stops={[[0, "#8a9cb8"], [0.5, "#e4c8b0"], [1, "#b8a890"]]} /><Clouds t={t} y={460} />
    <g transform="translate(720 1120)" stroke="#4a4038" fill="none" strokeLinejoin="round"><path d="M -190 0 Q -80 -230 -26 -720 L 0 -860 L 26 -720 Q 80 -230 190 0 H 122 Q 90 -140 0 -140 Q -90 -140 -122 0 Z" fill="#8a7460" strokeWidth={6} /><path d="M -96 -250 H 96 M -56 -430 H 56" strokeWidth={26} />{Array.from({ length: 13 }, (_, i) => { const y = -200 - i * 42, w = 100 * Math.exp(i * -0.13); return <path key={i} d={`M ${-w} ${y} L ${w * 0.88} ${y - 42} M ${w} ${y} L ${-w * 0.88} ${y - 42}`} strokeWidth={4} />; })}</g>
    {Array.from({ length: 8 }, (_, i) => <g key={i} transform={`translate(${-60 + i * 160} 1130)`}><rect x={0} y={-170 - (i % 3) * 26} width={156} height={180 + (i % 3) * 26} fill={["#d8ccb8", "#c8bca4", "#e0d4c0"][i % 3]} stroke={INK} strokeWidth={4} /><path d={`M -4 ${-170 - (i % 3) * 26} L 16 ${-214 - (i % 3) * 26} H 140 L 160 ${-170 - (i % 3) * 26} Z`} fill="#5a6470" stroke={INK} strokeWidth={4} />{[0, 1, 2].map((q) => <rect key={q} x={20 + q * 44} y={-130} width={24} height={50} fill="#4a5058" stroke={INK} strokeWidth={2.5} />)}</g>)}
    <rect x={-200} y={1126} width={1500} height={900} fill="#a89c8c" /><path d="M -200 1150 H 1300" stroke="#6a6052" strokeWidth={14} /><Birds t={t} y={520} /><g transform="translate(900 1440)"><path d="M 0 0 V -560" stroke="#22302a" strokeWidth={16} /><path d="M -30 -560 H 30 L 42 -640 H -42 Z" fill="#ffe8a0" stroke="#22302a" strokeWidth={9} /><path d="M -48 -640 L 0 -684 L 48 -640 Z" fill="#22302a" /><rect x={-30} y={-24} width={60} height={24} fill="#22302a" /></g>{Array.from({ length: 9 }, (_, i) => <path key={i} transform={`translate(${rnd(i) * 1080 + Math.sin(t + i) * 50} ${((rnd(i + 4) * 1200 + t * 90) % 1200) + 260}) rotate(${t * 70 + i * 50})`} d="M 0 -14 Q 16 0 0 14 Q -16 0 0 -14 Z" fill="#c8782a" />)}
    <PolPot variant="student" shirt="#3a3a48" collar="shirt" x={330} y={1450} h={860} hl={[-40, -440]} hr={[40, -430]} blink={blinkAt(t, 1)} propR={<Book x={-44} y={-28} s={0.95} rot={-6} open />} />
  </Cam><Label x={540} y={300} k={pop(t, wn(36))} text="پاریس، ۱۹۴۹ تا ۱۹۵۳" /><Vignette o={0.4} /></Stage>;
  return <Stage><Defs /><Cam z={lerp(t, a, p, 1, 1.05)} cy={1000}>
    <rect x={-200} y={-200} width={1500} height={1500} fill="#b8b890" /><rect x={-200} y={1010} width={1500} height={300} fill="#8a9474" /><rect x={90} y={520} width={900} height={470} fill="#2c4238" stroke="#7a5632" strokeWidth={24} />
    <Latin x={330} y={640} s={56} fill="#e8ecd8" serif>Le français</Latin><Latin x={330} y={730} s={42} fill="#c8d0b8" serif>la leçon</Latin><path d="M 160 780 H 480 M 160 830 H 420 M 160 880 H 460" stroke="#c8d0b8" strokeWidth={4} opacity={0.6} />
    <g transform="translate(930 380)"><circle r={52} fill="#f4efe0" stroke={INK} strokeWidth={8} /><path d={`M 0 0 L 0 -30 M 0 0 L ${26 * Math.cos(t * 0.3)} ${26 * Math.sin(t * 0.3)}`} stroke={INK} strokeWidth={6} /></g><rect x={870} y={1030} width={150} height={190} fill="#e0d2a0" stroke={INK} strokeWidth={5} /><path d={KH_PATH} fill="#c86a4a" stroke={INK} strokeWidth={14} transform="translate(945 1120) scale(0.17)" /><Shaft d="M -100 300 L 60 300 L 640 1500 H 240 Z" /><rect x={-200} y={1300} width={1500} height={800} fill="#a88a60" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M -200 ${1340 + i * i * 26 + i * 40} H 1300`} stroke="#8a6c46" strokeWidth={4} />)}
    <PolPot variant="student" x={700} y={1400} h={860} blink={blinkAt(t, 1)} talk={t < wn(33) ? talkAt(t) * 0.5 : 0} hl={[-126, -512 + Math.sin(t * 2.6) * 9]} hr={[42, -424]} propR={<Book x={-26} y={-18} s={0.8} rot={6} c="#3a5a7a" />} propL={<g transform={`rotate(${-52 + Math.sin(t * 2.6) * 7})`}><path d="M 0 40 V -290" stroke={INK} strokeWidth={13} strokeLinecap="round" /><path d="M 0 40 V -290" stroke="#c89a5a" strokeWidth={7} strokeLinecap="round" /></g>} />
    {[130, 390].map((x, i) => <g key={x}><Human view="back" x={x} y={1700} h={640} hair={i ? "bob" : "short"} shirt="#f0ece0" skin={SKINS[i]} pants="#3a4a6a" /><rect x={x - 150} y={1430} width={300} height={500} fill="#7a5632" stroke={INK} strokeWidth={5} /></g>)}
  </Cam><Info x={540} y={330} k={pop(t, wn(29))} head="پل پت" body="نامِ واقعی: سالوت سار" w={620} /><Vignette o={0.4} /></Stage>;
};
// S4 the loudspeaker lie
const S4: React.FC = () => {
  const t = useT(), a = cl(4), wv = (t * 1.6) % 1, g = wn(54), lv = t > g, w4 = go(t, g, 150);
  return <Stage><Defs /><Cam z={lerp(t, a, cl(5), 1.02, 1.09)} cy={1050}>
    <BG id="s4" stops={[[0, "#6aa4c8"], [0.5, "#e4e0c4"], [1, "#d8c8a0"]]} /><Clouds t={t} y={560} /><Street y={1080} /><Road y={1090} />
    <Lorry x={330} y={1250} s={1.1} t={0}><KR seed={0} gun={false} view="side" x={130} y={-6} h={420} hr={[92, -592]} hl={[40, -400]} talk={talkAt(t)} propR={<g transform="translate(10 -14)"><path d="M -20 -14 L 84 -46 V 46 L -20 14 Z" fill="#c8c4b8" stroke={INK} strokeWidth={5} /><path d="M 84 -46 Q 96 0 84 46" stroke={INK} strokeWidth={9} fill="none" /></g>} /><KR seed={2} view="side" x={-110} y={-6} h={390} /></Lorry>
    {[0, 1, 2].map((i) => { const k = (wv + i / 3) % 1; return <path key={i} d={`M ${470 + k * 150} ${842 - k * 90} q ${36 + k * 30} ${k * 90} 0 ${k * 180}`} stroke="#fff" strokeWidth={9} fill="none" opacity={(1 - k) * 0.9} strokeLinecap="round" />; })}
    {([[760, 1440, 580, 0], [910, 1450, 620, 1], [1040, 1440, 610, 2]] as const).map(([x, y, h, k]) => { const c = { view: "side" as const, x: x + w4, y, h, flip: !lv, walk: lv ? w4 + k * 80 : undefined }; return k === 0 ? <Townswoman key={k} seed={0} {...c} {...(lv ? {} : { hl: [66, -430] as [number, number], hr: [58, -452] as [number, number] })} /> : <Townsman key={k} seed={k} {...c} />; })}<Kid seed={1} view="side" x={650 + w4} y={1452} h={340} flip={!lv} walk={lv ? w4 : undefined} />
  </Cam>
  <g transform={`translate(540 380) scale(${pop(t, wn(46) - 0.05)})`}><path d="M -440 -110 H 440 Q 470 -110 470 -80 V 70 Q 470 100 440 100 H -60 L -130 190 L -140 100 H -440 Q -470 100 -470 70 V -80 Q -470 -110 -440 -110 Z" fill="#fff" stroke={INK} strokeWidth={7} strokeLinejoin="round" /><Txt x={0} y={t < wn(52) ? 18 : 24} s={t < wn(52) ? 56 : 78} fill={t < wn(52) ? INK : "#b01c22"}>{t < wn(52) ? "آمریکا می‌خواد بمبارون کنه!" : "فقط سه روز!"}</Txt></g><Vignette o={0.4} /></Stage>;
};
// S5 the exodus, then the empty boulevard
const S5: React.FC = () => {
  const t = useT(), a = cl(5), e = wn(64) - 0.04, d = go(t, a - 2, 105);
  if (t >= e) return <Stage><Defs /><Cam z={lerp(t, e, cl(6), 1.08, 1)} cy={1100}><BG id="s5b" stops={[[0, "#8a8a94"], [0.55, "#d8b088"], [1, "#a08a6a"]]} /><Street y={1080} shut /><Road y={1090} c="#94805f" />
    <g transform="translate(300 1300) rotate(-8) scale(1.7)"><Suitcase /></g><Bike x={860} y={1190} s={0.9} /><Specs x={760} y={1390} s={0.36} rot={12} crack={1} /><g transform={`translate(${lin(t, e, cl(6), 520, 760)} ${1240 - Math.abs(Math.sin(t * 5)) * 26}) rotate(${t * 130})`}><path d="M -34 -22 L 30 -28 L 36 20 L -28 28 Z" fill="#efe8d4" stroke={INK} strokeWidth={4} /></g>
    <Dust t={t * 2} x={0} y={900} w={1080} h={560} c="#e8d4a8" /></Cam><Label x={540} y={330} k={pop(t, wn(66))} text="شهرِ خالی" /><Vignette o={0.6} /></Stage>;
  const who = (i: number, y: number, h: number, sp: number, n: number) => { const x = ((i * sp + d + 200) % (sp * n)) - 260 - 60, pr = i % 3 === 0 ? <Bundle c={["#c87a4a", "#7a8a5a", "#8a5a7a"][i % 3]} /> : i % 3 === 1 ? <Suitcase /> : undefined, c = { view: "side" as const, x, y, h, walk: d + i * 90 + 1000, propR: pr, blink: blinkAt(t, i) }; return i % 2 ? <Townswoman key={i + y} seed={i} {...c} h={h * 0.94} /> : <Townsman key={i + y} seed={i + 2} {...c} />; };
  return <Stage><Defs /><Cam z={lerp(t, a, e, 1, 1.05)} cy={1100}><BG id="s5" stops={[[0, "#7aa0b8"], [0.5, "#e8d8b8"], [1, "#d0b88c"]]} /><Clouds t={t} y={500} /><Street y={1060} h={380} /><Road y={1070} />
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => who(i, 1150, 330, 210, 8))}{[0, 1, 2, 3, 4, 5, 6].map((i) => who(i + 1, 1280, 440, 250, 7))}<Bike x={((d + 60) % 1900) - 200} y={1375} s={1.15} travel={d} load /><Townsman seed={3} view="side" x={((d + 60) % 1900) - 320} y={1372} h={520} walk={d + 300} lean={9} hr={[176, -420]} hl={[170, -414]} handL="grip" handR="grip" />{[0, 1, 2, 3, 4, 5].map((i) => who(i + 3, 1468, 590, 300, 6))}
    <Kid seed={1} view="side" x={((d + 640) % 1800) - 260} y={1470} h={330} walk={d + 1000} /><Dust t={t} x={0} y={1000} w={1080} h={480} c="#e8d4a8" />
  </Cam><Counter x={540} y={330} k={pop(t, wn(57))} value="۲ میلیون نفر" label="بیرون رانده از پایتخت" s={0.9} /><Vignette o={0.4} /></Stage>;
};
// S6 year zero
const S6: React.FC = () => {
  const t = useT(), a = cl(6), f = lerp(t, wn(73), wn(75) + 0.2, 0, 1), z = pop(t, wn(78) - 0.05, 0.3);
  return <Stage><Defs /><Cam z={lerp(t, a, cl(7), 1, 1.06)} cy={1000}>
    <BG id="s6" stops={[[0, "#5a1a18"], [0.6, "#8a2a20"], [1, "#4a1614"]]} />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-40 + i * 140} -100 Q ${-10 + i * 140} 600 ${-40 + i * 140} 1330`} stroke="#000" strokeWidth={26} opacity={0.13} fill="none" />)}<rect x={-200} y={1320} width={1500} height={800} fill="#3a2a20" />
    <g transform="translate(730 720)"><rect x={-210} y={-250} width={420} height={520} rx={10} fill="#000" opacity={0.3} transform="translate(14 16)" /><rect x={-210} y={-250} width={420} height={520} rx={10} fill="#f4eedc" stroke={INK} strokeWidth={7} /><rect x={-210} y={-250} width={420} height={96} fill="#b01c22" stroke={INK} strokeWidth={7} /><Txt x={0} y={-184} s={54} fill="#fff">سال</Txt>
      {z > 0 && <ellipse cx={0} cy={58} rx={78 * z} ry={122 * z} fill="none" stroke="#b01c22" strokeWidth={46} />}{f < 1 && <g transform={`translate(${f * -330} ${f * f * 900}) rotate(${f * -46})`}><rect x={-207} y={-150} width={414} height={416} fill="#fbf6e6" stroke={INK} strokeWidth={5} /><Txt x={0} y={100} s={150}>۱۹۷۵</Txt></g>}{[-120, 0, 120].map((x) => <path key={x} d={`M ${x} -272 V -232`} stroke="#333" strokeWidth={14} strokeLinecap="round" />)}</g>
    <PolPot x={290} y={1450} h={900} blink={blinkAt(t, 2)} talk={t < wn(71) || t > wn(76) ? talkAt(t) * 0.6 : 0} hr={[170 - 20 * Math.min(1, f * 3), -520 + Math.min(1, f * 2.4) * 150 - lerp(t, wn(76), wn(77), 0, 1) * 140]} handR={f > 0.02 && f < 0.6 ? "grip" : "open"} />
  </Cam><Vignette o={0.5} /></Stage>;
};
// S7 money thrown away; school, market, hospital, pagoda struck out one by one
const S7: React.FC = () => {
  const t = useT(), a = cl(7), m = wn(83) - 0.05;
  if (t < m) return <Stage><Defs /><Cam z={lerp(t, a, m, 1, 1.05)} cy={1000}><BG id="s7" stops={[[0, "#7a98a8"], [0.55, "#dcd0b0"], [1, "#b8a078"]]} />
    <g transform="translate(540 1110)"><rect x={-430} y={-420} width={860} height={430} fill="#e0d4b4" stroke={INK} strokeWidth={6} /><path d="M -470 -420 H 470 L 0 -580 Z" fill="#d0c29c" stroke={INK} strokeWidth={6} />{[-360, -216, -72, 72, 216, 360].map((x) => <g key={x}><rect x={x - 24} y={-390} width={48} height={400} fill="#f0e6ca" stroke={INK} strokeWidth={5} /></g>)}<rect x={-46} y={-250} width={92} height={260} fill="#2a2420" /><Txt x={0} y={-460} s={54}>بانکِ ملی</Txt></g><Road y={1110} />
    {Array.from({ length: 22 }, (_, i) => <Note key={`g${i}`} x={rnd(i) * 1080} y={1180 + rnd(i + 8) * 280} rot={rnd(i + 3) * 180} s={0.8 + rnd(i) * 0.5} sq={0.55} />)}
    {Array.from({ length: 24 }, (_, i) => <Note key={i} x={rnd(i + 60) * 1200 - 60 + Math.sin(t * 2 + i) * 60 + (t - a) * 60} y={((rnd(i + 70) * 1100 + (t - a) * 260) % 1100) + 240} rot={rnd(i) * 360 + t * 90 * (i % 2 ? 1 : -1)} sq={0.35 + 0.65 * Math.abs(Math.sin(t * 3 + i))} s={1 + rnd(i) * 0.5} />)}
  </Cam><Label x={540} y={320} k={pop(t, wn(81))} text="پول: ممنوع" /><Vignette o={0.4} /></Stage>;
  const P: [number, string, string, React.ReactNode][] = [[83, "مدرسه", "#a8c0b0", <g key="s"><rect x={-150} y={-150} width={300} height={150} fill="#e4d4a8" stroke={INK} strokeWidth={5} /><path d="M -172 -150 H 172 L 140 -206 H -140 Z" fill="#a04a34" stroke={INK} strokeWidth={5} />{[-104, -48, 48, 104].map((x) => <rect key={x} x={x - 18} y={-112} width={36} height={54} fill="#4a5a5e" stroke={INK} strokeWidth={4} />)}<rect x={-22} y={-90} width={44} height={90} fill="#5a3a24" stroke={INK} strokeWidth={4} /><path d="M 0 -206 V -262 h 44 v 26 h -44" fill="#3a5a9a" stroke={INK} strokeWidth={4} /></g>],
    [84, "بازار", "#d8c09a", <g key="b">{[-82, 82].map((x, k) => <g key={x} transform={`translate(${x} 0)`}><path d="M -66 0 V -170 M 66 0 V -170" stroke="#5a3a24" strokeWidth={9} /><rect x={-70} y={-76} width={140} height={76} fill="#8a5a34" stroke={INK} strokeWidth={4} />{[-46, -16, 14, 44].map((q, i) => <circle key={q} cx={q} cy={-88} r={18} fill={["#e08a2a", "#6a9a3a", "#c83a2a", "#e8c040"][(i + k) % 4]} stroke={INK} strokeWidth={3} />)}<path d="M -80 -160 L -62 -216 H 62 L 80 -160 Z" fill={k ? "#3a7a8a" : "#c84a3a"} stroke={INK} strokeWidth={5} /></g>)}</g>],
    [85, "بیمارستان", "#b8c8d0", <g key="h"><rect x={-130} y={-220} width={260} height={220} fill="#f0ece0" stroke={INK} strokeWidth={5} />{[-88, 88].map((x) => [-170, -100].map((y) => <rect key={`${x}${y}`} x={x - 20} y={y} width={40} height={44} fill="#4a6a7a" stroke={INK} strokeWidth={4} />))}<path d="M -14 -190 h 28 v 28 h 28 v 28 h -28 v 28 h -28 v -28 h -28 v -28 h 28 Z" fill="#c8261e" stroke={INK} strokeWidth={4} /><rect x={-28} y={-72} width={56} height={72} fill="#5a7a8a" stroke={INK} strokeWidth={4} /></g>],
    [87, "معبد", "#e0c8a0", <g key="p"><path d="M -150 0 V -20 H 150 V 0 Z" fill="#c8b890" stroke={INK} strokeWidth={4} /><rect x={-104} y={-110} width={208} height={90} fill="#f0e2bc" stroke={INK} strokeWidth={4} />{[-88, -44, 44, 88].map((x) => <rect key={x} x={x - 8} y={-110} width={16} height={90} fill="#c89030" stroke={INK} strokeWidth={3} />)}<path d="M -156 -96 Q -110 -118 -84 -176 H 84 Q 110 -118 156 -96 Z" fill="#c86a28" stroke={INK} strokeWidth={5} /><path d="M -100 -160 Q -40 -190 0 -282 Q 40 -190 100 -160 Z" fill="#e0a030" stroke={INK} strokeWidth={5} /><path d="M 0 -282 V -312" stroke={INK} strokeWidth={6} /></g>]];
  return <Stage><Defs /><rect width={W} height={H} fill="#3a2e24" />{P.map(([w, n, c, el], i) => { const k = pop(t, m - 0.28 + i * 0.03, 0.3), x = i % 2 ? 295 : 785, y = i < 2 ? 640 : 1160; return k > 0 && <g key={n} transform={`translate(${x} ${y}) scale(${k})`}><rect x={-228} y={-240} width={456} height={470} rx={18} fill={c} stroke={INK} strokeWidth={7} /><g transform="translate(0 110)"><rect x={-224} y={-2} width={448} height={30} fill="#8a7450" />{el}</g><Txt x={0} y={204} s={56}>{n}</Txt><g opacity={fade(t, wn(w) + 0.22, 0.1)} stroke="#c4161c" strokeWidth={26} strokeLinecap="round"><path d={`M -150 -170 L ${-150 + 300 * lin(t, wn(w) + 0.22, wn(w) + 0.36, 0, 1)} ${-170 + 260 * lin(t, wn(w) + 0.22, wn(w) + 0.36, 0, 1)}`} /><path d={`M 150 -170 L ${150 - 300 * lin(t, wn(w) + 0.32, wn(w) + 0.46, 0, 1)} ${-170 + 260 * lin(t, wn(w) + 0.32, wn(w) + 0.46, 0, 1)}`} /></g></g>; })}
    <Stamp x={540} y={320} k={pop(t, wn(89), 0.2)} text="ممنوع!" s={84} rot={-4} color="#ff5a4a" /><Vignette o={0.4} /></Stage>;
};
// S8 rice, dawn to dark
const S8: React.FC = () => {
  const t = useT(), a = cl(8), d = lin(t, wn(96), wn(99) + 0.4, 0, 1);
  const W1 = (x: number, y: number, h: number, i: number) => { const b = Math.sin(t * 2.6 + i * 1.3), g = (b + 1) / 2; return <Worker key={i} seed={i} view="side" flip={i % 2 === 1} x={x} y={y} h={h} hip={[-34, -326]} lean={64 + g * 14} hr={[150, -96 + (1 - g) * 80]} hl={[118, -120]} handR="grip" handL="grip" fl={[-52, 0]} fr={[14, 0]} blink={blinkAt(t, i)} propL={<path d="M -10 20 L -26 -34 M 0 20 L -2 -42 M 8 20 L 22 -34" stroke="#6a9a3a" strokeWidth={7} strokeLinecap="round" />} />; };
  return <Stage><Defs /><Cam z={lerp(t, a, cl(9), 1, 1.06)} cy={1150}>
    <BG id="s8" stops={[[0, "#5a8ab0"], [0.5, "#f0d0a0"], [1, "#d8b080"]]} /><g opacity={d}><BG id="s8n" stops={[[0, "#1e2444"], [0.42, "#a84a3a"], [0.56, "#f0944a"], [1, "#7a4a3a"]]} /></g>
    <circle cx={lin(t, a, cl(9), 220, 860)} cy={620 + Math.pow(lin(t, a, cl(9), -1, 1), 2) * 270} r={64} fill={d > 0.5 ? "#ff9a4a" : "#fff0c0"} />
    <path d="M -200 970 Q 200 930 540 960 T 1300 940 V 1100 H -200 Z" fill="#5a7a4a" />{[80, 230, 860, 1000].map((x, i) => <Palm key={x} x={x} y={975} h={300 + (i % 2) * 90} s={0.8} t={t} />)}<StiltHut x={560} y={985} s={0.42} />
    <Paddy y={975} t={t} />{W1(230, 1110, 330, 2)}{W1(560, 1100, 320, 1)}{W1(860, 1115, 330, 4)}{W1(300, 1300, 470, 0)}{W1(800, 1420, 560, 5)}
    <KR seed={1} x={960} y={1040} h={330} /><rect x={-300} y={-300} width={1700} height={2500} fill="#1a1838" opacity={d * 0.3} />
    <Fronds t={t} />
  </Cam><Label x={540} y={320} k={pop(t, wn(96))} text="هر روز، از صبح تا شب" s={48} /><Vignette o={0.4} /></Stage>;
};
// S9 the dangerous ones: among the crowd in black, the ones who read
const S9: React.FC = () => {
  const t = useT(), a = cl(9), k = lerp(t, wn(109) - 0.1, wn(109) + 0.4, 0, 1);
  return <Stage><Defs /><Cam z={lerp(t, a, cl(10), 1, 1.07)} cy={1000}><BG id="s9" stops={[[0, "#8a9aa0"], [0.55, "#d8c8a8"], [1, "#a08a64"]]} /><Palm x={70} y={1090} h={500} t={t} /><Palm x={1020} y={1090} h={560} t={t} /><Road y={1080} c="#9a8460" />
    {[110, 290, 470, 650, 830, 1000].map((x, i) => <Worker key={x} seed={i} x={x} y={1160} h={480} blink={blinkAt(t, i)} />)}
    <rect x={-300} y={-300} width={1700} height={2500} fill="#0a0a10" opacity={k * 0.55} /><path d="M 330 -200 H 750 L 860 1440 Q 540 1510 220 1440 Z" fill="#fff4c8" opacity={k * 0.24} />
    <Worker seed={0} x={180} y={1420} h={680} /><Worker seed={1} x={900} y={1420} h={680} />
    <Teacher x={540} y={1450} h={820} mood="scared" blink={blinkAt(t, 3)} look={Math.sin(t * 2) * 0.8} hl={[-34, -440]} hr={[40, -430]} handL="grip" tie={undefined} propR={<Book x={-38} y={-24} s={1.05} rot={5} />} />
    <Fronds t={t} />
  </Cam><Label x={540} y={330} k={pop(t, wn(107))} text="خطرناک!" bg="#7a1216" fg="#fff" s={64} /><Vignette o={0.5} /></Stage>;
};
// S10 teacher, doctor, engineer, linguist
const S10: React.FC = () => {
  const t = useT(), L = wn(114) - 0.05, C: [number, number, string, React.ReactElement<HumanProps>][] = [[111, 860, "معلم", <Teacher key="t" hr={[34, -430]} hl={[-34, -440]} handL="grip" propR={<Book x={-36} y={-20} s={1} open />} />], [112, 540, "دکتر", <Doctor key="d" />], [113, 220, "مهندس", <Engineer key="e" hl={[-40, -420]} propL={<g transform="rotate(-24)"><rect x={-26} y={-170} width={48} height={230} rx={20} fill="#dce8f0" stroke={INK} strokeWidth={5} /><path d="M -14 -150 V 40 M 6 -150 V 40" stroke="#4a7aa8" strokeWidth={4} /></g>} />]];
  return <Stage><Defs /><Cam z={lerp(t, cl(10), cl(11), 1, 1.05)} cy={1000}><BG id="s10" stops={[[0, "#d8ccb0"], [0.7, "#c8b48c"], [1, "#a88c60"]]} />
    <g transform="translate(0 -20)"><rect x={60} y={560} width={960} height={500} fill="#8a6440" stroke={INK} strokeWidth={6} />{[0, 1, 2].map((r) => <g key={r}><rect x={76} y={576 + r * 160} width={928} height={144} fill="#4a3220" />{Array.from({ length: 30 }, (_, i) => { const h = 90 + rnd(i + r * 30) * 46; return <rect key={i} x={82 + i * 30.6} y={720 + r * 160 - h} width={27} height={h} fill={["#8a3a30", "#3a5a6a", "#c8a050", "#4a6a4a", "#6a4a6a", "#c8bca0"][Math.floor(rnd(i * 3 + r) * 6)]} stroke={INK} strokeWidth={3} />; })}</g>)}</g><Tiles y={1180} />
    {C.map(([w, x, n, el], i) => { const k = lerp(t, wn(w) - 0.1, wn(w) + 0.14, 0, 1); return <g key={n} style={{ filter: k < 1 ? `brightness(${0.22 + 0.78 * k})` : undefined }}>{React.cloneElement(el, { x, y: 1450, h: i === 1 ? 730 : 760, blink: blinkAt(t, i), mood: t > L ? "smile" : "neutral", talk: t > L ? talkAt(t + i) : 0 })}</g>; })}
  </Cam>{C.map(([w, x, n]) => <Label key={n} x={x} y={t > L ? 520 : 560} k={t > L ? 0 : pop(t, wn(w) - 0.05)} text={n} s={52} />)}
  {([[860, "Bonjour!", 114], [540, "Hello!", 116], [220, "Merci!", 117]] as const).map(([x, s, w]) => <g key={s} transform={`translate(${x} 500) scale(${pop(t, wn(w) - 0.05)})`}><path d="M -140 -66 H 140 Q 158 -66 158 -48 V 44 Q 158 62 140 62 H 26 L 0 106 L -22 62 H -140 Q -158 62 -158 44 V -48 Q -158 -66 -140 -66 Z" fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><Latin x={0} y={18} s={52}>{s}</Latin></g>)}<Vignette o={0.35} /></Stage>;
};
// S11 the checkpoint
const S11: React.FC = () => {
  const t = useT(), a = cl(11), k = pop(t, wn(128) - 0.08, 0.3), w = go(t, a - 1, 110, wn(125));
  return <Stage><Defs /><Cam z={lerp(t, a, cl(12), 1, 1.07)} cy={950}><BG id="s11" stops={[[0, "#8aa8b4"], [0.55, "#e4d4b0"], [1, "#b89c70"]]} /><Clouds t={t} y={620} /><path d="M -200 1050 Q 300 1000 1300 1040 V 1200 H -200 Z" fill="#6a8450" /><Palm x={950} y={1080} h={520} t={t} /><StiltHut x={180} y={1090} s={0.8} /><Road y={1080} />
    <Townswoman seed={1} view="side" flip x={1010} y={1360} h={600} shirt="#26242a" /><Worker seed={0} view="side" flip x={880} y={1390} h={640} />
    <Teacher view="side" flip x={880 - w} y={1440} h={720} walk={w} mood="scared" shirt="#d8d0bc" blink={blinkAt(t, 1)} />
    <KR seed={0} view="side" x={290} y={1440} h={720} gun={false} lean={t > wn(126) ? 5 : 0} hr={t > wn(126) - 0.2 ? [60 + lerp(t, wn(126) - 0.2, wn(127), 0, 150), -470 - lerp(t, wn(126) - 0.2, wn(127), 0, 130)] : undefined} handR="point" /><KR seed={6} x={90} y={1400} h={680} />
    <Fronds t={t} />
  </Cam>{k > 0 && <g transform={`translate(540 440) scale(${k})`}><circle r={205} fill="#f4ead0" stroke="#c4161c" strokeWidth={16} /><Specs x={0} y={0} s={0.78} rot={-4} /></g>}<Vignette o={0.4} /></Stage>;
};
// S12 the soft hand / the glasses
const S12: React.FC = () => {
  const t = useT(), a = cl(12), q = wn(135) - 0.05;
  if (t < q) return <Stage><Defs /><Cam z={lerp(t, a, q, 1, 1.05)} cy={1000}><rect x={-100} y={-100} width={640} height={2200} fill="#d8c8a0" /><rect x={540} y={-100} width={640} height={2200} fill="#7a6040" /><path d="M 540 -100 V 2100" stroke={INK} strokeWidth={12} />
    <g transform={`translate(0 ${lerp(t, a, a + 0.4, 240, 0)})`}><Palm5 x={270} y={960} s={1.35} skin="#dcb088" sleeve="#eee9dc" /></g><g opacity={fade(t, wn(131), 0.25)}><Palm5 x={810} y={960} s={1.35} flip skin="#a8744c" sleeve="#26242a" worked /></g>
  </Cam><Label x={270} y={480} k={pop(t, wn(130))} text="دستِ نرم" /><Label x={810} y={480} k={pop(t, wn(132))} text="دستِ کارگر" /><Stamp x={270} y={1420} k={pop(t, wn(134), 0.2)} text="گناهکار" s={64} /><Vignette o={0.4} /></Stage>;
  return <Stage><Defs /><Cam z={lerp(t, q, cl(13), 1, 1.06)} cy={950}><rect x={-100} y={-100} width={1300} height={2200} fill="#8a6440" />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M -100 ${i * 230} H 1300`} stroke="#5a3e24" strokeWidth={7} />)}<ellipse cx={540} cy={1230} rx={440} ry={50} fill="#000" opacity={0.25} /><Book x={540} y={1030} s={3.2} open c="#6a2a2a" /><g transform={`translate(0 ${lerp(t, q, q + 0.35, -260, 0)})`}><Specs x={540} y={1010} s={1.5} rot={-6} /></g></Cam><Label x={540} y={430} k={pop(t, wn(137))} text="کتاب خوندی!" bg="#7a1216" fg="#fff" s={64} /><Vignette o={0.5} /></Stage>;
};
// S13 he snaps his own glasses, then plays the illiterate farmer
const S13: React.FC = () => {
  const t = useT(), a = cl(13), s = wn(144), b = wn(145) - 0.04, on = t < wn(142) - 0.1, d = Math.max(0, t - s);
  if (t < b) { const up = lerp(t, wn(142) - 0.15, wn(143), 0, 1); return <Stage><Defs /><Cam z={lerp(t, a, b, 1, 1.05)} cy={950}><rect x={-100} y={-100} width={1300} height={1500} fill="#4a3826" />{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${-40 + i * 90} -100 V 1400`} stroke="#2e2216" strokeWidth={6} />)}<rect x={720} y={500} width={230} height={280} fill="#1a2444" stroke="#2e2216" strokeWidth={14} /><Moon x={850} y={590} r={34} /><rect x={-100} y={1380} width={1300} height={800} fill="#3a2a1c" /><Glow x={180} y={1100} r={260} c="#ffb050" o={0.4} />
    <g transform="translate(150 1390)"><rect x={-46} y={-150} width={92} height={150} fill="#6a4a2a" stroke={INK} strokeWidth={5} /><path d="M -16 -150 V -196 H 16 V -150 Z" fill="#e8d8a0" stroke={INK} strokeWidth={4} /><path d="M 0 -200 Q -18 -226 0 -256 Q 18 -226 0 -200 Z" fill="#ffc040" /></g>
    <Teacher x={540} y={1450} h={920} glasses={on} mood="sad" shirt="#26242a" pants="#201e20" tie={undefined} collar="round" shoes="bare" blink={blinkAt(t, 1)} headRot={up * 4} handL="grip" handR="grip" hl={on ? undefined : [-30 - (t > s ? 26 : 0), -440]} hr={on ? undefined : [30 + (t > s ? 26 : 0), -440]} />
    {!on && (t < s ? <Specs x={540} y={945 - (1 - up) * 160} s={0.42} /> : <g>{[-1, 1].map((q) => <g key={q} transform={`translate(${540 + q * (60 + d * 60)} ${945 + d * d * 700}) rotate(${q * d * 160})`}><circle r={34} fill="#e4f2f8" fillOpacity={0.4} stroke="#17120e" strokeWidth={9} /><path d={`M ${q * 34} -6 L ${q * 66} -14 M -20 -14 L 4 4 L -8 22 M 4 4 L 26 -6`} stroke={INK} strokeWidth={5} fill="none" /></g>)}</g>)}
  </Cam><Flash t={t} at={s} d={0.1} /><Vignette o={0.6} /></Stage>; }
  const sh = Math.sin((t - b) * 6) * lin(t, wn(148) - 0.1, wn(148) + 0.2, 0, 7);
  return <Stage><Defs /><Cam z={lerp(t, b, cl(14), 1, 1.05)} cy={1000}><BG id="s13" stops={[[0, "#8aa8b4"], [0.55, "#e4d4b0"], [1, "#a88c60"]]} /><Palm x={1000} y={1080} h={520} t={t} /><StiltHut x={860} y={1090} s={0.7} /><Road y={1080} />
    <KR seed={0} view="side" gun={false} x={270} y={1450} h={780} hr={[210, -470]} propR={<g transform="translate(26 -40) rotate(8)"><rect x={-20} y={-70} width={110} height={140} fill="#f4efe0" stroke={INK} strokeWidth={4} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M -6 ${-46 + i * 22} h ${74 - (i % 2) * 20}`} stroke="#4a443a" strokeWidth={5} />)}</g>} />
    <Teacher x={740} y={1450} h={780} glasses={false} hat="palm" krama mood="scared" shirt="#26242a" pants="#201e20" tie={undefined} collar="round" shoes="bare" headRot={sh} look={-0.6} hl={[-142 - sh, -506]} hr={[142 + sh, -506]} handL="open" handR="open" />
  </Cam><g transform={`translate(760 430) scale(${pop(t, wn(148) - 0.05)})`}><rect x={-230} y={-70} width={460} height={130} rx={24} fill="#fff" stroke={INK} strokeWidth={6} /><path d="M -20 56 L 6 110 L 36 56" fill="#fff" stroke={INK} strokeWidth={6} /><Txt x={0} y={16} s={52}>سواد ندارم!</Txt></g><Vignette o={0.4} /></Stage>;
};
// S14 the school becomes S-21
const S14: React.FC = () => {
  const t = useT(), a = cl(14), k = lerp(t, wn(154), wn(156) + 0.1, 0, 1);
  return <Stage><Defs /><Cam z={lerp(t, a, cl(15), 1, 1.07)} cy={950}><BG id="s14" stops={[[0, "#7aa8c0"], [0.55, "#d8dcc8"], [1, "#a8a078"]]} /><g opacity={k}><BG id="s14b" stops={[[0, "#2a2c3a"], [0.5, "#7a6a64"], [1, "#4a4438"]]} /></g>
    <Palm x={50} y={1160} h={640} t={t} /><Palm x={1040} y={1160} h={600} t={t} /><School y={1150} wire={k} /><rect x={-200} y={1150} width={1500} height={900} fill="#8a8a5a" /><path d="M 440 1150 L 640 1150 L 900 2000 H 180 Z" fill="#b8a47c" /><rect x={-300} y={-300} width={1700} height={2500} fill="#1a1424" opacity={k * 0.32} />
    {t < wn(155) && [250, 420, 760].map((x, i) => <Kid key={x} seed={i} view="side" flip={i === 2} x={x + go(t, a, 60) * (i === 2 ? -1 : 1)} y={1400} h={330} walk={go(t, a, 60)} mood="smile" shirt="#f4f0e4" pants="#2a3a6a" opacity={1 - k} />)}
    <g opacity={k}><KR seed={0} x={260} y={1430} h={560} /><KR seed={1} x={830} y={1430} h={560} /></g>
  </Cam><Label x={540} y={380} k={1 - k > 0.5 ? pop(t, wn(152)) : 0} text="دبیرستان" /><Label x={540} y={380} k={pop(t, wn(156) - 0.05)} text="زندانِ S-21" bg="#7a1216" fg="#fff" s={64} /><Vignette o={0.5} /></Stage>;
};
// S15 the wall of numbered photographs
const Mug: React.FC<{ x: number; y: number; i: number; o: number; w: number }> = ({ x, y, i, o, w }) => { const f = (["oval", "gaunt", "round"] as const)[i % 3]; return <g transform={`translate(${x} ${y}) scale(${w / 150})`}><rect x={-75} y={-95} width={150} height={190} fill={["#b8b4ac", "#a8a49c", "#c4c0b6"][i % 3]} stroke="#f0ece0" strokeWidth={7} /><svg x={-72} y={-92} width={144} height={184} viewBox="-72 -92 144 184"><path d="M -70 100 Q -66 48 -20 42 H 20 Q 66 48 70 100 Z" fill={["#2a2826", "#4a4844", "#383634"][i % 3]} stroke={INK} strokeWidth={4} /><path d="M -14 26 H 14 V 50 Q 0 60 -14 50 Z" fill="#a88468" stroke={INK} strokeWidth={3} /><g transform="translate(0 36) scale(0.86)"><Head skin={SKINS[i % 4]} hair={(["short", "bob", "shaved", "grey", "long", "swept"] as const)[(i * 5) % 6]} face={f} old={i % 6 === 3} mood={i % 2 ? "sad" : "scared"} /></g></svg><rect x={-26} y={62} width={52} height={24} fill="#f4efe2" stroke={INK} strokeWidth={2.5} /><text x={0} y={81} textAnchor="middle" fontSize={20} fontWeight={900} fontFamily="Arial">{(i * 37 + 12) % 500}</text><rect x={-75} y={-95} width={150} height={190} fill="#0a0808" opacity={(1 - o) * 0.82} /></g>; };
const S15: React.FC = () => {
  const t = useT(), a = cl(15), b = wn(161) - 0.05, w = go(t, a - 1, 120);
  if (t < wn(160)) return <Stage><Defs /><Cam z={lerp(t, a, wn(160), 1, 1.05)} cy={1050}><rect x={-200} y={-200} width={1500} height={1500} fill="#7a7466" /><rect x={-200} y={1240} width={1500} height={900} fill="#8a7a5c" />{Array.from({ length: 9 }, (_, r) => Array.from({ length: 10 }, (_, i) => <rect key={`${r}${i}`} x={-120 + i * 140 + (r % 2) * 70} y={r * 140 - 20} width={138} height={138} fill="none" stroke="#5e584c" strokeWidth={4} />))}<g><rect x={680} y={560} width={330} height={700} fill="#14100e" stroke="#4a4438" strokeWidth={22} /></g>
    {[0, 1, 2, 3, 4].map((i) => { const x = 620 - i * 210 + w - 120; return <Prisoner33 key={i} seed={i} blindfold view="side" x={x} y={1440} h={640} walk={w + i * 70} hl={[-34, -400]} hr={[-26, -396]} opacity={1 - lin(x, 790, 880, 0, 1)} />; })}<KR seed={0} x={960} y={1460} h={680} />
  </Cam><Counter x={540} y={330} k={pop(t, wn(157))} value="هزاران نفر" label="بینِ ۱۹۷۵ تا ۱۹۷۹" s={0.85} /><Vignette o={0.55} /></Stage>;
  const dk = lerp(t, b, wn(164), 1, 0);
  return <Stage><Defs /><rect width={W} height={H} fill="#1e1a18" /><Cam z={lerp(t, wn(160), cl(16), 1, 0.97)} cy={900}>{Array.from({ length: 48 }, (_, i) => <Mug key={i} i={i} x={100 + (i % 6) * 176} y={150 + Math.floor(i / 6) * 220} w={160} o={i === 14 || i === 27 ? 1 : dk} />)}</Cam><g transform="translate(540 1060)"><Counter x={0} y={0} k={pop(t, wn(163) - 0.05)} value="کمتر از ۲۰ نفر" label="زنده بیرون اومدن" s={1} /></g><Vignette o={0.5} /></Stage>;
};
// S16 bullets were dear: silhouettes with farm tools at dusk
const S16: React.FC = () => {
  const t = useT(), a = cl(16), b = wn(171) - 0.04, w = go(t, a - 1, 90);
  if (t < b) return <Stage><Defs /><Cam z={lerp(t, a, b, 1, 1.07)} cy={950}><rect x={-100} y={-100} width={1300} height={2200} fill="#6a4e32" />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M -100 ${40 + i * 230} H 1300`} stroke="#4a341e" strokeWidth={7} />)}<ellipse cx={540} cy={1240} rx={380} ry={46} fill="#000" opacity={0.3} />
    {[300, 460, 620, 780].map((x, i) => <g key={x} transform={`translate(${x} 1230)`}><path d="M -40 0 V -270 H 40 V 0 Z" fill="#c89a3a" stroke={INK} strokeWidth={7} /><path d="M -46 0 H 46 V -24 H -46 Z" fill="#a87a24" stroke={INK} strokeWidth={6} /><path d="M -34 -270 Q -36 -390 0 -450 Q 36 -390 34 -270 Z" fill="#a85a34" stroke={INK} strokeWidth={7} /><path d="M -22 -20 V -260" stroke="#fff0b0" strokeWidth={10} opacity={0.5} />{i === 3 && <g transform={`translate(20 -210) rotate(${8 + Math.sin(t * 3) * 3}) scale(${pop(t, wn(169))})`}><path d="M -10 -50 L 40 -86 L 170 -86 V 40 H 40 Z" fill="#f4ead0" stroke={INK} strokeWidth={6} transform="translate(-20 60)" /><Txt x={76} y={58} s={54} fill="#b01c22">گرون</Txt></g>}</g>)}
  </Cam><Vignette o={0.5} /></Stage>;
  return <Stage><Defs /><Cam z={lerp(t, b, cl(17), 1, 1.05)} cy={1000}><BG id="s16" stops={[[0, "#241428"], [0.42, "#8a2e2a"], [0.6, "#e8783a"], [1, "#2a1614"]]} /><circle cx={540} cy={1010} r={150} fill="#ffb060" /><Palm x={120} y={1150} h={560} t={t} tone="#1a0e10" trunk="#1a0e10" /><Palm x={990} y={1150} h={440} t={t} tone="#1a0e10" trunk="#1a0e10" />
    <path d="M -200 1130 Q 300 1080 700 1120 T 1300 1100 V 2100 H -200 Z" fill="#140a0c" /><g style={{ filter: "brightness(0.12)" }}>{[0, 1, 2, 3].map((i) => <KR key={i} seed={i} gun={false} view="side" x={20 + i * 230 + w} y={1140 - (i % 2) * 6} h={400} walk={w + i * 60} hr={[50, -470]} propR={i % 2 ? <Hoe rot={-58} l={360} /> : <path d="M -60 90 L 40 -230" stroke="#3a2214" strokeWidth={24} strokeLinecap="round" />} />)}</g>
    <g opacity={fade(t, wn(176), 0.4)}><Specs x={540} y={1370} s={0.9} rot={8} crack={1} /></g>
  </Cam><Vignette o={0.6} /></Stage>;
};
const Room: React.FC<{ t: number; children: React.ReactNode; id: string }> = ({ t, children, id }) => <g><BG id={id} stops={[[0, "#5a5a4e"], [0.7, "#8a8670"], [1, "#6a6654"]]} /><rect x={90} y={520} width={300} height={340} fill="#2a3a44" stroke={INK} strokeWidth={8} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${140 + i * 50} 520 V 860`} stroke="#8a8a84" strokeWidth={10} />)}<rect x={-200} y={1090} width={1500} height={24} fill="#4a4638" /><Tiles y={1200} c1="#b8a080" c2="#8a5a44" /><g>{[0, 1, 2].map((i) => <g key={i} transform={`translate(560 ${690 + i * 90})`}><rect x={0} y={0} width={260} height={12} fill="#5e4024" stroke={INK} strokeWidth={3} />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={8 + k * 30} y={-54 - rnd(k + i * 8) * 14} width={26} height={54 + rnd(k + i * 8) * 14} fill={["#c8b48a", "#a8906a", "#8a7a5a"][(k + i) % 3]} stroke={INK} strokeWidth={2.5} />)}</g>)}</g><Shaft d="M 110 520 H 390 L 760 1500 H 300 Z" o={0.1} /><Bulb x={620} y={-60} t={t} len={440} />{children}</g>;
// S17 the interrogation desk
const S17: React.FC = () => {
  const t = useT(), a = cl(17), n = Math.floor(lin(t, a, wn(185), 3, 26));
  return <Stage><Defs /><Cam z={lerp(t, a, cl(18), 1, 1.06)} cy={1050}><Room t={t} id="s17"><KR seed={0} x={950} y={1330} h={640} blink={blinkAt(t, 3)} />
    <Chair x={840} y={1450} s={1.05} flip /><Clerk {...SIT} flip x={840} y={1450} h={740} lean={10} hr={[176, -330 + Math.abs(Math.sin(t * 11)) * 8]} hl={[186, -334 + Math.abs(Math.cos(t * 11)) * 8]} handL="open" handR="open" blink={blinkAt(t, 1)} />
    <Desk x={560} y={1450} w={360} h={280} /><Typewriter x={610} y={1170} s={0.95} sheet={lin(t, a, cl(18), 0.3, 1)} t={t} />
    <g transform="translate(440 1170)">{Array.from({ length: n }, (_, i) => <rect key={i} x={-60 + rnd(i) * 8} y={-8 - i * 7} width={112} height={7} fill="#f4efe0" stroke={INK} strokeWidth={1.8} />)}</g>
    <Chair x={200} y={1450} s={1.02} /><Prisoner33 {...SIT} seed={3} x={200} y={1450} h={710} lean={12} headRot={12} hl={[96, -240]} hr={[104, -236]} blink={blinkAt(t, 2)} talk={talkAt(t) * 0.5} />
  </Room></Cam><Info x={540} y={330} k={pop(t, wn(183))} head="اعتراف‌نامه" body="بعضی‌ها ده‌ها، حتی صدها صفحه" w={700} /><Vignette o={0.6} /></Stage>;
};
// S18 the confession itself
const S18: React.FC = () => {
  const t = useT(), a = cl(18), k1 = lerp(t, wn(189), wn(191) + 0.3, 0, 1), k2 = lerp(t, wn(192), wn(196), 0, 1), off = lerp(t, wn(196), wn(196) + 0.35, 0, 1), px = k2 > 0 ? 860 - k2 * 610 + off * 130 : 860 - k1 * 610, py = (k2 > 0 ? 1066 : 896) + off * 130;
  return <Stage><Defs /><Cam z={lerp(t, a, cl(19), 1, 1.06)} cy={950}><rect x={-100} y={-100} width={1300} height={2200} fill="#4a3826" />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M -100 ${60 + i * 230} H 1300`} stroke="#2e2216" strokeWidth={7} />)}
    <g transform="rotate(-2 540 900)"><rect x={130} y={430} width={820} height={980} fill="#000" opacity={0.3} transform="translate(14 18)" /><rect x={130} y={430} width={820} height={980} fill="#efe6ca" stroke={INK} strokeWidth={6} /><Txt x={540} y={550} s={62}>اعتراف‌نامه</Txt><path d="M 220 590 H 860" stroke={INK} strokeWidth={4} />{[670, 740, 1180, 1250, 1320].map((y) => <path key={y} d={`M 210 ${y} H 870`} stroke="#8a7a5c" strokeWidth={5} opacity={0.6} strokeDasharray="70 14 110 18 40 12" />)}
      <defs><clipPath id="v33l1"><rect x={870 - 640 * k1} y={780} width={660} height={150} /></clipPath><clipPath id="v33l2"><rect x={870 - 640 * k2} y={940} width={660} height={170} /></clipPath></defs><g clipPath="url(#v33l1)"><Txt x={540} y={880} s={66} fill="#1a2a5a">من جاسوسِ سیا بودم</Txt></g><g clipPath="url(#v33l2)"><Txt x={540} y={1050} s={66} fill="#1a2a5a">من جاسوسِ کا‌گ‌ب بودم</Txt></g></g>
    <g transform={`translate(${px} ${py + Math.sin(t * 24) * 7})`}><path d="M 0 0 L 16 -34 L 96 -190 L 126 -174 L 38 -22 Z" fill="#2a4a7a" stroke={INK} strokeWidth={5} /><g transform="translate(92 -34) rotate(146) scale(3.6)"><Hand18 /></g></g>
  </Cam><Stamp x={330} y={1300} k={pop(t, wn(191), 0.2)} text="CIA" s={86} rot={-12} /><Stamp x={740} y={1290} k={pop(t, wn(193), 0.2)} text="KGB" s={86} rot={9} /><Vignette o={0.5} /></Stage>;
};
const Hand18: React.FC = () => <g><path d="M -13 -60 L -9 0 H 9 L 13 -60 Z" fill="#26242a" stroke={INK} strokeWidth={2} /><Hand kind="grip" skin="#b88458" /></g>;
// S19 the farmer who never left his village
const S19: React.FC = () => {
  const t = useT(), a = cl(19);
  return <Stage><Defs /><Cam z={lerp(t, a, cl(20), 1, 1.06)} cy={1050}><BG id="s19" stops={[[0, "#6aa4c8"], [0.5, "#e8e4c8"], [1, "#a8b078"]]} /><Clouds t={t} y={560} /><path d="M -200 1010 Q 200 960 600 1000 T 1300 980 V 1200 H -200 Z" fill="#6a8a4a" /><Palm x={90} y={1060} h={470} t={t} /><Palm x={1000} y={1050} h={420} t={t} /><StiltHut x={300} y={1100} s={1.05} /><Paddy y={1090} rows={3} t={t} /><path d="M -200 1330 Q 400 1290 1300 1330 V 2200 H -200 Z" fill="#8a7044" />
    <Worker seed={2} x={680} y={1450} h={800} face="oval" shoes="bare" blink={blinkAt(t, 1)} mood="scared" look={Math.sin(t * 1.6)} hl={[-138, -508 + Math.sin(t * 3) * 6]} handL="open" propR={<Hoe rot={0} l={620} />} hr={[110, -400]} />
    <Fronds t={t} right />
  </Cam><g transform={`translate(330 470) scale(${pop(t, wn(200) - 0.05)})`}><path d="M -230 -80 Q -240 -150 -140 -150 Q -90 -200 0 -170 Q 90 -210 150 -150 Q 250 -140 230 -60 Q 270 20 170 50 Q 110 110 20 76 Q -90 116 -150 56 Q -260 40 -230 -80 Z" fill="#fff" stroke={INK} strokeWidth={6} /><Latin x={-10} y={-30} s={70}>CIA?</Latin><Txt x={0} y={40} s={48}>یعنی چی؟!</Txt><circle cx={170} cy={120} r={22} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={220} cy={170} r={12} fill="#fff" stroke={INK} strokeWidth={5} /></g><Vignette o={0.35} /></Stage>;
};
// S20 one in four
const S20: React.FC = () => {
  const t = useT(), a = cl(20), k = lerp(t, wn(210), wn(213) + 0.1, 0, 1);
  return <Stage><Defs /><Cam z={lerp(t, a, cl(21), 1.05, 1)} cy={1000}><BG id="s20" stops={[[0, "#3a3a4a"], [0.55, "#8a7a74"], [1, "#4a4038"]]} /><rect x={-200} y={820} width={1500} height={1400} fill="#5a4e40" />
    {[[900, 330], [1060, 380], [1240, 430], [1450, 490]].map(([y, h], r) => [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const n = (i + r * 3) % 4 === 1, x = 540 + (i - 3.5) * (118 + r * 12), c = { x, y, h, blink: blinkAt(t, i + r * 8), mood: "sad" as const, opacity: n ? 1 - k * 0.88 : 1 }, q = (i * 3 + r) % 4; return q === 0 ? <Townswoman key={`${r}${i}`} seed={i} {...c} h={h * 0.94} shirt="#3a3438" skirt="#2a2628" pants="#2a2628" /> : q === 2 ? <Kid key={`${r}${i}`} seed={i} {...c} h={h * 0.66} shirt="#4a4440" /> : <Worker key={`${r}${i}`} seed={i} {...c} />; }))}
  </Cam><Counter x={540} y={330} k={pop(t, wn(209))} value="۱ نفر از هر ۴ نفر" label="حدودِ ۱٫۵ تا ۲ میلیون نفر" s={1} /><Vignette o={0.55} /></Stage>;
};
// S21 Vietnamese armour rolls in; the Khmer Rouge run for the jungle
const S21: React.FC = () => {
  const t = useT(), a = cl(21), b = wn(227) - 0.04, d = go(t, a - 1, 120), w = go(t, a - 1, 150), r = go(t, b - 2, 620);
  if (t < b) return <Stage><Defs /><Cam z={lerp(t, a, b, 1, 1.07)} cy={1100}><BG id="s21" stops={[[0, "#7a9cb0"], [0.5, "#e4d8b8"], [1, "#c8b080"]]} /><Clouds t={t} y={560} /><Street y={1080} shut /><Road y={1090} />
    <Tank x={-420 + d} y={1200} s={0.75} t={t} travel={d} /><Tank x={80 + d} y={1330} s={1.05} t={t} travel={d} />{[0, 1, 2, 3].map((i) => <Viet key={i} seed={i} view="side" x={-380 + i * 270 + w} y={1465} h={540} walk={w + i * 110} />)}<Dust t={t} x={0} y={1000} w={1080} h={460} c="#e8d4a8" /></Cam><DateTag x={540} y={320} k={pop(t, wn(215))} text="ژانویه‌ی ۱۹۷۹" /><Vignette o={0.4} /></Stage>;
  return <Stage><Defs /><Cam z={lerp(t, b, cl(22), 1, 1.05)} cy={1100}><BG id="s21b" stops={[[0, "#8ab0a0"], [0.5, "#c8d0a0"], [1, "#3a5a34"]]} /><Jungle y={1230} t={t} c1="#5a8060" c2="#3e6648" c3="#2a4c34" /><rect x={-200} y={1290} width={1500} height={900} fill="#4a5a34" />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <KR key={i} seed={i} woman={i % 3 === 1} gun={i % 3 === 0} view="side" run x={900 - i * 330 - (i % 2) * 40 + r - 1240} y={1450 - (i % 2) * 60} h={560 - (i % 2) * 40} lean={13} walk={r + i * 170} mood="scared" />)}
    <g transform={`translate(0 ${Math.sin(t * 2) * 3})`}>{Array.from({ length: 9 }, (_, i) => <path key={i} transform={`translate(${780 + (i % 5) * 90} ${1700}) rotate(${-30 + i * 9})`} d="M 0 0 Q -50 -200 0 -440 Q 50 -200 0 0 Z" fill={i % 2 ? "#1e3e26" : "#28502e"} stroke="#0e2014" strokeWidth={4} />)}</g></Cam><Vignette o={0.45} /></Stage>;
};
const Camp: React.FC<{ t: number; night?: number; lamp?: number; id: string; hut?: boolean }> = ({ t, night = 0, lamp = 0, id, hut = true }) => <g><BG id={id} stops={[[0, "#9ab8a8"], [0.5, "#d0d4ac"], [1, "#4a5a34"]]} /><Jungle y={1150} t={t} c1="#5a8060" c2="#3e6648" c3="#2e5238" /><rect x={-200} y={1200} width={1500} height={900} fill="#6a5e3e" />{hut && <StiltHut x={680} y={1290} s={1.45} lamp={lamp} />}{night > 0 && <rect x={-300} y={-300} width={1700} height={2500} fill="#070c22" opacity={night} />}</g>;
// S22 nineteen more years
const S22: React.FC = () => {
  const t = useT(), a = cl(22), yk = lin(t, wn(236) - 0.1, wn(240), 0, 1), nt = t > wn(236) - 0.1 && t < wn(240) ? Math.pow(Math.sin(yk * Math.PI * 4), 2) : 0, y = Math.round(lin(t, wn(236) - 0.1, wn(240), 1979, 1998));
  return <Stage><Defs /><Cam z={lerp(t, a, cl(23), 1, 1.06)} cy={1100}><Camp t={t} id="s22" night={nt * 0.62} /><Chair x={300} y={1460} s={1.05} /><PolPot variant="old" {...SIT} x={300} y={1460} h={760} old={yk > 0.55} hairColor={interpolateColors(yk, [0, 1], ["#15110e", "#dad6ce"])} mood="smile" blink={blinkAt(t, 1)} hl={[110, -250]} hr={[122, -246]} /><KR seed={0} x={930} y={1430} h={640} /></Cam>
    <Counter x={540} y={330} k={pop(t, wn(236) - 0.1)} value={fa(y)} label="۱۹ سالِ دیگه" s={0.95} /><Stamp x={620} y={620} k={pop(t, wn(243) - 0.05, 0.2)} text="بدونِ محاکمه" s={66} rot={-5} color="#ff5a4a" /><Vignette o={0.45} /></Stage>;
};
// S23 the last interview
const S23: React.FC = () => {
  const t = useT(), a = cl(23), q = wn(250) - 0.05;
  return <Stage><Defs /><Cam z={lerp(t, a, cl(24), 1, 1.07)} cy={1050}><rect x={-200} y={-200} width={1500} height={1500} fill="#9a7a4c" />{Array.from({ length: 24 }, (_, i) => <path key={i} d={`M ${-80 + i * 54} -200 V 1290`} stroke="#6a4e2c" strokeWidth={5} />)}<rect x={400} y={560} width={280} height={300} fill="#5a8060" stroke="#4a3420" strokeWidth={18} /><circle cx={470} cy={700} r={70} fill="#3e6648" /><circle cx={600} cy={740} r={90} fill="#2e5238" /><rect x={409} y={840} width={262} height={12} fill="#4a3420" /><rect x={-200} y={1280} width={1500} height={900} fill="#5e4428" />
    <Chair x={250} y={1450} s={1.05} /><PolPot variant="old" {...SIT} x={250} y={1450} h={780} mood="neutral" blink={blinkAt(t, 1)} talk={t > q ? talkAt(t) * 0.8 : 0} hl={[108, -250]} hr={t > q ? [150, -330 + Math.sin(t * 4) * 12] : [120, -246]} handR={t > q ? "open" : "relax"} />
    <Desk x={540} y={1450} w={210} h={190} /><g transform="translate(540 1260)"><rect x={-54} y={-46} width={108} height={46} rx={5} fill="#2a2a2e" stroke={INK} strokeWidth={4} />{[-24, 24].map((x) => <g key={x} transform={`translate(${x} -24) rotate(${t * 160})`}><circle r={13} fill="#c8c4b8" /><path d="M -13 0 H 13 M 0 -13 V 13" stroke={INK} strokeWidth={3} /></g>)}<circle cx={46} cy={-38} r={4} fill="#ff3030" opacity={Math.sin(t * 7) > 0 ? 1 : 0.2} /></g>
    <Chair x={840} y={1450} s={1.05} flip /><Reporter {...SIT} flip x={840} y={1450} h={790} lean={8} hr={[210, -470]} hl={[110, -260]} blink={blinkAt(t, 4)} propR={<g transform="rotate(66)"><rect x={-9} y={-70} width={18} height={90} fill="#222" stroke={INK} strokeWidth={3} /><circle cy={-82} r={19} fill="#555" stroke={INK} strokeWidth={4} /></g>} />
  </Cam><Label x={540} y={320} k={t < q ? pop(t, wn(246)) : 0} text="آخرین مصاحبه، ۱۹۹۷" /><g transform={`translate(400 410) scale(${pop(t, q)})`}><rect x={-320} y={-90} width={640} height={170} rx={28} fill="#fff" stroke={INK} strokeWidth={7} /><path d="M -120 77 L -130 170 L -60 77" fill="#fff" stroke={INK} strokeWidth={7} strokeLinejoin="round" /><Txt x={0} y={22} s={76}>وجدانم راحته.</Txt></g><Vignette o={0.45} /></Stage>;
};
// S24 the lamp goes out
const S24: React.FC = () => {
  const t = useT(), a = cl(24), l = 1 - lerp(t, wn(263) - 0.05, wn(263) + 0.45, 0, 1);
  return <Stage><Defs /><Cam z={lerp(t, a, cl(25), 1, 1.1)} cx={620} cy={1050}><Camp t={t} id="s24" hut={false} /><rect x={-300} y={-300} width={1700} height={2500} fill="#070c22" opacity={0.66} /><Stars t={t} h={620} o={0.8} /><Moon x={210} y={480} r={46} /><g style={{ filter: `brightness(${0.34 + l * 0.22})` }}><StiltHut x={640} y={1290} s={1.6} /></g>
    {l > 0 && <g opacity={l * (0.9 + 0.1 * Math.sin(t * 13))}><Glow x={640} y={1010} r={190} c="#ffb040" o={0.35} /><rect x={576} y={912} width={112} height={182} fill="#ffc860" stroke={INK} strokeWidth={6} /><rect x={768} y={935} width={90} height={77} fill="#ffc860" stroke={INK} strokeWidth={6} /></g>}
    {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={rnd(i) * 1080 + Math.sin(t + i) * 40} cy={900 + rnd(i + 4) * 480 + Math.cos(t * 0.8 + i) * 30} r={5} fill="#e8ff90" opacity={0.4 + 0.5 * Math.sin(t * 3 + i * 2)} />)}
  </Cam><DateTag x={540} y={320} k={pop(t, wn(253))} text="آوریلِ ۱۹۹۸" /><Vignette o={0.6} /></Stage>;
};
// S25 us, with glasses on
const S25: React.FC = () => {
  const t = useT(), a = cl(25), out = lerp(t, wn(270), wn(272) + 0.1, 0, 1), tp = (q: number) => Math.sin(t * 13 + q) * 3;
  const ph = (q: number): HumanProps => { const u = lerp(t, a + 0.1 + q * 0.06, a + 0.55 + q * 0.06, 0, 1); return { hl: [-62 + 44 * u, -362 - 92 * u], hr: [64 - 40 * u, -362 - 96 * u + tp(q) * u], handL: "grip", propL: u > 0.05 ? <g transform="translate(14 0)"><Phone on={u} /></g> : undefined, headRot: 3 * u, look: 0 }; };
  const one = (q: number): HumanProps => { const u = lerp(t, a + 0.1 + q * 0.06, a + 0.55 + q * 0.06, 0, 1); return { hr: [68 - 34 * u, -362 - 100 * u + tp(q) * u], propR: u > 0.05 ? <Phone on={u} /> : undefined }; };
  const P: [number, number, number, React.ReactElement<HumanProps>][] = [[180, 1330, 640, <Human key="a" skin="#d8a880" hair="long" hairColor="#3a2418" shirt="#c85a6a" pants="#3a4a6a" slim={0.88} {...one(1)} />], [905, 1330, 660, <Human key="b" skin="#c89468" hair="short" shirt="#3a7a8a" pants="#2a2a34" collar="shirt" {...ph(2)} />], [540, 1300, 700, <Human key="c" skin="#e0b490" hair="grey" old shirt="#8a8a9a" pants="#4a4238" collar="shirt" {...one(3)} />], [350, 1460, 740, <Human key="d" skin="#d0a078" hair="swept" shirt="#e0a030" pants="#2a3a5a" {...ph(0)} />], [730, 1460, 710, <Human key="e" skin="#dcb090" hair="bob" hairColor="#5a3420" shirt="#5a8a5a" pants="#3a3440" slim={0.88} {...one(4)} />]];
  return <Stage><Defs /><Cam z={lerp(t, a, T0, 1, 1.05)} cy={1000}><BG id="s25" stops={[[0, "#f0d8a0"], [0.6, "#e8b878"], [1, "#b8804a"]]} /><rect x={-200} y={1250} width={1500} height={1000} fill="#a87444" /><rect x={-200} y={1244} width={1500} height={12} fill="#7a4e2a" /><rect x={90} y={540} width={260} height={300} fill="#a8d0e0" stroke="#7a4e2a" strokeWidth={16} /><path d="M 220 540 V 840 M 90 690 H 350" stroke="#7a4e2a" strokeWidth={9} /><g>{[0, 1].map((i) => <g key={i} transform={`translate(730 ${650 + i * 130})`}><rect width={280} height={13} fill="#7a4e2a" stroke={INK} strokeWidth={3} />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={10 + k * 32} y={-70 - rnd(k + i * 9) * 18} width={27} height={70 + rnd(k + i * 9) * 18} fill={["#8a3a30", "#3a5a6a", "#c8a050", "#4a6a4a"][(k * 3 + i) % 4]} stroke={INK} strokeWidth={2.5} />)}</g>)}</g>
    {P.map(([x, y, h, el], i) => <g key={i} opacity={i === 0 || i === 2 || i === 4 ? 1 - out * 0.72 : 1}>{React.cloneElement(el, { x, y, h, glasses: true, shoes: "shoe", mood: t > wn(270) ? "scared" : "smile", blink: blinkAt(t, i) })}</g>)}
    {Array.from({ length: 9 }, (_, i) => { const b = wn(265) + i * 0.27, u = lin(t, b, b + 1.5, 0, 1); return u > 0 && u < 1 ? <g key={`c${i}`} transform={`translate(${[180, 905, 540, 350, 730][i % 5] + Math.sin(u * 5 + i) * 26} ${[655, 640, 565, 690, 725][i % 5] - u * 90}) scale(${0.45 + u * 0.2})`} opacity={1 - u * u}><path d="M -70 -44 H 70 Q 86 -44 86 -28 V 24 Q 86 40 70 40 H 10 L -10 66 L -22 40 H -70 Q -86 40 -86 24 V -28 Q -86 -44 -70 -44 Z" fill="#fff" stroke={INK} strokeWidth={6} /><Specs x={0} y={-2} s={0.3} /></g> : null; })}
  </Cam>
  <g transform={`translate(540 380) scale(${pop(t, wn(265) - 0.1)})`}><rect x={-430} y={-100} width={860} height={190} rx={95} fill="#fff" stroke={INK} strokeWidth={7} /><circle cx={330} cy={-5} r={62} fill="#d8b048" stroke={INK} strokeWidth={5} /><Specs x={330} y={-5} s={0.25} /><Txt x={-60} y={20} s={64}>{t < wn(267) ? "منم عینکی‌ام!" : "چند نفریم؟"}</Txt></g><Vignette o={0.35} /></Stage>;
};
const SCENES: [number, number, React.FC][] = [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25].map((C, k): [number, number, React.FC] => [cl(k), cl(k + 1), C]);

// hook title, word by word
const HOOK: [string, number, string][][] = [[["کشوری", 0, "#fff"], ["که", 1, "#fff"]], [["عینکی‌ها", 2, "#ffcc33"], ["رو", 3, "#fff"], ["می‌کُشت!", 4, "#ff4a3a"]]];
const HookTitle: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return <AbsoluteFill style={{ alignItems: "center", paddingTop: 190 }}><div style={{ direction: "rtl", fontFamily: FONT_NUM, fontSize: 96, lineHeight: 1.2, textAlign: "center", WebkitTextStroke: "12px #000", paintOrder: "stroke fill" }}>{HOOK.map((l, i) => <div key={i}>{l.map(([w, n, c]) => { const k = Math.min(1, Math.max(0, (t - wn(n) + 0.06) / 0.14)); return <span key={n} style={{ color: c, opacity: k, display: "inline-block", transform: `scale(${0.85 + 0.15 * k})` }}>{w}{"\u00a0"}</span>; })}</div>)}</div></AbsoluteFill>;
};

// ── captions (house look)
type Chunk = { a: number; b: number; words: string[]; key: number };
const MERGE: [number, number, string][] = [[7, 13, "۱۹۷۵."], [193, 195, "کا‌گ‌ب"], [216, 222, "۱۹۷۹،"], [254, 260, "۱۹۹۸،"]];
const merge = (WS: [number, number, string][]) => {
  const out: [number, number, string][] = [];
  for (let i = 0; i < WS.length; i++) {
    const y = MERGE.find((g) => g[0] === i);
    if (y) { out.push([WS[y[0]][0], WS[y[1]][1], y[2]]); i = y[1]; } else out.push(WS[i]);
  }
  return out;
};
const mkChunks = (WS: [number, number, string][]): Chunk[] => {
  const out: Chunk[] = [];
  let cur: [number, number, string][] = [];
  const clean = (w: string) => w.replace(/[«»،.:؟!؛…]/g, "").replace(/[ً-ْ]/g, "");
  const flush = () => {
    if (!cur.length) return;
    const words = cur.map((w) => w[2]);
    const key = words.reduce((k, w, i) => (clean(w).length > clean(words[k]).length ? i : k), 0);
    out.push({ a: cur[0][0], b: cur[cur.length - 1][1], words, key });
    cur = [];
  };
  for (const w of WS) {
    cur.push(w);
    const nx = WS[WS.indexOf(w) + 1], tail = nx && /[،.:»؟!؛…]$/.test(nx[2]) && cur.length <= 3 && nx[0] - w[1] < 0.3 && [...cur, nx].map((q) => clean(q[2])).join(" ").length <= 26;
    if (/[،.:»؟!؛…]$/.test(w[2]) || (!tail && (cur.length >= 3 || w[1] - cur[0][0] > 1.1))) flush();
  }
  flush();
  return out.map((c, i) => ({ ...c, a: Math.max(0, c.a - 0.03), b: i + 1 < out.length ? Math.min(out[i + 1].a - 0.03, c.b + 1.2) : c.b + 0.6 }));
};
const CHUNKS = mkChunks(merge(WORDS.slice(0, NAR_END)).filter((w) => w[0] >= WORDS[LINES[1]][0] - 0.01).sort((p, q) => p[0] - q[0]));
const show = (w: string) => w.replace(/[«»]/g, "").replace(/[ً-ْ]/g, "").replace(/[؛:]$/, "");
const Captions: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const c = CHUNKS.find((k) => t >= k.a && t < k.b);
  if (!c) return null;
  const p = interpolate(t - c.a, [0, 0.12], [0.86, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 300 }}>
      <div style={{ direction: "rtl", fontFamily: FONT_NUM, fontSize: 58, lineHeight: 1.25, textAlign: "center", padding: "0 120px", whiteSpace: "nowrap", transform: `scale(${p})`,
        WebkitTextStroke: "9px #000", paintOrder: "stroke fill", textShadow: "0 5px 0 rgba(0,0,0,0.4)" }}>
        {c.words.map((w, i) => <span key={i} style={{ color: i === c.key ? "#ffcc33" : "#ffffff" }}>{show(w)}{i < c.words.length - 1 ? " " : ""}</span>)}
      </div>
    </AbsoluteFill>
  );
};

export const V33: React.FC<{ withAudio: boolean }> = ({ withAudio }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => <Sequence key={i} from={fr(a)} durationInFrames={Math.max(1, fr(b) - fr(a))}><SceneStart.Provider value={fr(a) / FPS}><C /></SceneStart.Provider></Sequence>)}
    <Sequence from={0} durationInFrames={fr(cl(1))}><HookTitle /></Sequence>
    <Captions />
    {withAudio && <Audio src={staticFile("vo-kr/narration.mp3")} />}
  </AbsoluteFill>
);
