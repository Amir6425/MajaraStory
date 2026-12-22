import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { Gign, IbnBaz, Imam, Juhayman, King, Mic, Pilgrim, Qahtani, Rebel, Soldier } from "../characters/MeccaCast";
import { MajaraLogo } from "../v02/Video";
import { At, Bubble, Cam, Counter, Flash, NameCard, Stage, Stamp, Txt, Vignette } from "../v17/Video";
import { CrowdRing, Glow, Hills, Kaaba, Maqam, Minaret, Riwaq, SaudiBlock } from "./Mecca";
import { GEO_ME } from "./geo";
import { AUDIO_LEN, LINES, NAR_END, WORDS } from "./words-insta";

// Video 25 — the Grand Mosque seizure, Mecca, 20 Nov – 4 Dec 1979. Persian narration (Peyman), Gregorian years (not an
// Iranian subject). Instagram version: the follow line + the MajaraStory end card, no sponsor. 1080x1920, 30 fps.
// Rhythm of the Saddam video (tools/narration/build-gm.py). One scene per narrated line, cut on the word;
// WORDS[i][0] = start of word i, LINES[k] = first word of line k. The hook line is written at the top, word by word.
// Vehicles always move nose first. Caption band y 1490–1670 stays clear of key text.

const W = 1080, H = 1920, FPS = 30;
const INK = "#1d1512";
export const V25_FRAMES = Math.round((AUDIO_LEN + 0.35) * FPS);
const fr = (t: number) => Math.min(V25_FRAMES, Math.round(t * FPS));
const wn = (i: number) => WORDS[i][0];
const we = (i: number) => WORDS[i][1];
const cutN = (n: number) => (n === 0 ? 0 : Math.max(WORDS[n - 1][1] + 0.05, WORDS[n][0] - 0.03));
const cl = (k: number) => cutN(LINES[k]);
const T0 = cutN(NAR_END);
const SceneStart = React.createContext(0);
const useT = () => React.useContext(SceneStart) + useCurrentFrame() / FPS;
const ease = Easing.bezier(0.45, 0, 0.25, 1);
const lin = (t: number, a: number, b: number, v0: number, v1: number) => interpolate(t, [a, Math.max(b, a + 0.01)], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
const lerp = (t: number, a: number, b: number, v0: number, v1: number) => interpolate(t, [a, Math.max(b, a + 0.01)], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
const pop = (t: number, a: number, d = 0.35) => interpolate(t, [a, a + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.back(1.8)) });
const fade = (t: number, a: number, b = a + 0.35) => lin(t, a, b, 0, 1);
const blinkAt = (t: number, seed = 0) => { const k = (t * 30 + seed * 37) % 110; return k < 5 ? 1 - Math.abs(k - 2.5) / 2.5 : 0; };
const talkAt = (t: number) => ((Math.sin(t * 19) + 1) / 2) * (0.6 + 0.4 * Math.sin(t * 7.3));
const shake = (t: number, at: number, d = 0.6, a = 18) => (t > at && t < at + d ? Math.sin(t * 70) * a * (1 - (t - at) / d) : 0);
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const fa = (n: number | string) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);
// a walking body under a long robe: the head bobs twice per stride and the body sways a little
const bob = (t: number, seed = 0, a = 9) => -Math.abs(Math.sin(t * 6.4 + seed)) * a;
const sway = (t: number, seed = 0, a = 1.6) => Math.sin(t * 6.4 + seed) * a;
// running (soldiers): faster, higher
const runB = (t: number, seed = 0, a = 16) => -Math.abs(Math.sin(t * 10.5 + seed)) * a;

// ── shared pieces ──────────────────────────────────────────────────────────────────────────────────────────────
const BG: React.FC<{ id: string; stops: [number, string][] }> = ({ id, stops }) => (
  <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{stops.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}</linearGradient></defs><rect x={-400} y={-400} width={W + 800} height={H + 800} fill={`url(#${id})`} /></g>
);
const StarsBG: React.FC<{ o?: number }> = ({ o = 1 }) => (
  <g opacity={o}>{Array.from({ length: 60 }, (_, i) => <circle key={i} cx={rnd(i) * W} cy={rnd(i + 50) * 800} r={1.4 + rnd(i + 9) * 1.6} fill="#fff" opacity={0.3 + rnd(i + 3) * 0.6} />)}</g>
);
const Label: React.FC<{ x: number; y: number; k: number; text: string; bg?: string; fg?: string; s?: number; rot?: number }> = ({ x, y, k, text, bg = "#111", fg = "#ffcc33", s = 50, rot = 0 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
    <rect x={-(text.length * s * 0.29 + 36)} y={-s * 0.88} width={text.length * s * 0.58 + 72} height={s * 1.5} rx={s * 0.36} fill={bg} stroke={fg} strokeWidth={5} opacity={0.95} />
    <Txt x={0} y={s * 0.28} s={s} fill={fg}>{text}</Txt>
  </g>
) : null;
const QMark: React.FC<{ x: number; y: number; k: number; t: number; s?: number }> = ({ x, y, k, t, s = 1 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k * s}) rotate(${Math.sin(t * 5) * 6})`}><Txt x={0} y={80} s={260} fill="#ffcc33" stroke="#000" sw={16}>؟</Txt></g>
) : null;
const SmokeF: React.FC = () => <defs><filter id="v25smk" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="26" /></filter><filter id="v25soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10" /></filter></defs>;
// a rising column of soft smoke
const Smoke: React.FC<{ x: number; y: number; t: number; s?: number; c?: string; o?: number }> = ({ x, y, t, s = 1, c = "#3a3634", o = 0.55 }) => (
  <g filter="url(#v25smk)">{Array.from({ length: 8 }, (_, i) => {
    const k = (t * 0.22 + i / 8) % 1;
    return <circle key={i} cx={x + Math.sin(i * 2.3 + t * 0.6) * 40 * s + k * 120 * s} cy={y - k * 900 * s} r={(60 + k * 170) * s} fill={c} opacity={(1 - k) * o} />;
  })}</g>
);
// muzzle flash (flickers)
const Muzzle: React.FC<{ x: number; y: number; t: number; seed?: number; s?: number; dir?: 1 | -1; rot?: number }> = ({ x, y, t, seed = 0, s = 1, dir = 1, rot = 0 }) => (Math.floor(t * 15 + seed) % 3 === 0 ? (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * dir} ${s})`}>
    <circle r={30} fill="#ffe9a0" opacity={0.5} />
    <path d="M 0 0 L 64 -18 L 42 0 L 72 14 L 30 9 L 40 32 Z" fill="#ffd24a" stroke="#ff8a1a" strokeWidth={3} />
  </g>
) : null);
const Tracers: React.FC<{ t: number; x0: number; y0: number; x1: number; y1: number; n?: number; c?: string; on?: number; spread?: number }> = ({ t, x0, y0, x1, y1, n = 6, c = "#ffd24a", on = 1, spread = 80 }) => on > 0 ? (
  <g opacity={on}>{Array.from({ length: n }, (_, i) => {
    const k = (t * 2.6 + i / n) % 1, j = ((i * 97) % 100) / 100 - 0.5, x = x0 + (x1 - x0) * k + j * spread * 0.3, y = y0 + j * spread + (y1 - y0) * k;
    return <path key={i} d={`M ${x} ${y} L ${x + (x1 - x0) * 0.07} ${y + (y1 - y0) * 0.07}`} stroke={c} strokeWidth={6} strokeLinecap="round" />;
  })}</g>
) : null;
// a calendar page that flips to a new date
const CalPage: React.FC<{ x: number; y: number; k: number; day: string; month: string; year?: string; s?: number; flip?: number }> = ({ x, y, k, day, month, year, s = 1, flip = 0 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k * s})`}>
    <rect x={-150} y={-150} width={300} height={320} rx={18} fill="#f4efe2" stroke={INK} strokeWidth={7} />
    <rect x={-150} y={-150} width={300} height={78} rx={18} fill="#c4161c" stroke={INK} strokeWidth={7} />
    {[-90, 90].map((xx) => <rect key={xx} x={xx - 9} y={-176} width={18} height={52} rx={9} fill="#5a5450" stroke={INK} strokeWidth={4} />)}
    <Txt x={0} y={-92} s={44} fill="#fff">{month}</Txt>
    <Txt x={0} y={74} s={140} fill={INK}>{day}</Txt>
    {year && <Txt x={0} y={142} s={40} fill="#6a5a4a">{year}</Txt>}
    {flip > 0 && flip < 1 && <path d={`M -150 -72 H 150 V ${-72 + 240 * (1 - flip)} H -150 Z`} fill="#e8e0cc" stroke={INK} strokeWidth={5} opacity={0.95} />}
  </g>
) : null;
// a loudspeaker horn (the mosque's PA)
const Horn: React.FC<{ x: number; y: number; s?: number; dir?: 1 | -1 }> = ({ x, y, s = 1, dir = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}>
    <path d="M 0 -10 L 40 -28 L 40 28 L 0 10 Z" fill="#d8d4c8" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    <rect x={-14} y={-12} width={16} height={24} rx={4} fill="#8a8680" stroke={INK} strokeWidth={3} />
  </g>
);
const Waves: React.FC<{ x: number; y: number; t: number; t0: number; s?: number; dir?: 1 | -1; c?: string }> = ({ x, y, t, t0, s = 1, dir = 1, c = "#fff" }) => t > t0 ? (
  <g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}>{Array.from({ length: 4 }, (_, i) => {
    const k = ((t - t0) * 1.4 + i / 4) % 1;
    return <path key={i} d={`M ${20 + k * 140} ${-40 - k * 60} Q ${50 + k * 170} 0 ${20 + k * 140} ${40 + k * 60}`} stroke={c} strokeWidth={8} fill="none" strokeLinecap="round" opacity={1 - k} />;
  })}</g>
) : null;
// Saudi flag (green, the white script stylised, the sword) and French tricolour
const SaudiFlag: React.FC<{ x: number; y: number; w: number; t?: number }> = ({ x, y, w, t = 0 }) => {
  const h = w * 0.66, f = Math.sin(t * 4) * 6;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M 0 0 Q ${w / 2} ${f} ${w} 0 V ${h} Q ${w / 2} ${h + f} 0 ${h} Z`} fill="#0f6a3a" stroke={INK} strokeWidth={4} />
      <path d={`M ${w * 0.18} ${h * 0.42} q ${w * 0.08} ${-h * 0.18} ${w * 0.16} 0 M ${w * 0.38} ${h * 0.46} V ${h * 0.22} M ${w * 0.46} ${h * 0.44} q ${w * 0.1} ${-h * 0.2} ${w * 0.2} 0 q ${-w * 0.1} ${h * 0.08} ${-w * 0.2} 0 M ${w * 0.72} ${h * 0.46} V ${h * 0.2} M ${w * 0.78} ${h * 0.42} q ${w * 0.04} ${-h * 0.12} ${w * 0.08} 0`} stroke="#fff" strokeWidth={w * 0.022} fill="none" strokeLinecap="round" />
      <path d={`M ${w * 0.2} ${h * 0.68} H ${w * 0.76} M ${w * 0.76} ${h * 0.62} V ${h * 0.74}`} stroke="#fff" strokeWidth={w * 0.03} strokeLinecap="round" />
    </g>
  );
};
const FrFlag: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <g transform={`translate(${x} ${y})`}><rect width={w / 3} height={w * 0.66} fill="#1f3f9a" /><rect x={w / 3} width={w / 3} height={w * 0.66} fill="#fff" /><rect x={(2 * w) / 3} width={w / 3} height={w * 0.66} fill="#d8202a" /><rect width={w} height={w * 0.66} fill="none" stroke={INK} strokeWidth={4} /></g>
);
// a rifle held at the ready / aimed (side view, muzzle to +x)
const Gun: React.FC<{ x: number; y: number; rot?: number; s?: number }> = ({ x, y, rot = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={0} y={-8} width={190} height={16} rx={4} fill="#2a2622" stroke={INK} strokeWidth={3} />
    <rect x={-56} y={-6} width={62} height={24} rx={5} fill="#6b4a2e" stroke={INK} strokeWidth={3} />
    <path d="M 92 8 Q 82 32 88 50 L 104 48 Q 102 30 110 8 Z" fill="#2a2622" stroke={INK} strokeWidth={3} />
    <rect x={190} y={-3} width={44} height={7} fill="#2a2622" />
  </g>
);

// ── the Masjid al-Haram seen wide (sky, hills, minarets, the Saudi building, the riwaq, the mataf, the crowd, the Kaaba)
// minaret feet/heights, so galleries can be found for flashes and speakers: gallery 2 (the upper one) is at y − 0.6 h
const BACK_MIN: [number, number, number][] = [[150, 1170, 520], [360, 1150, 560], [720, 1150, 560], [930, 1170, 520], [540, 1140, 600]];
const galY = (m: [number, number, number], g = 0.6) => m[1] - m[2] * g;
const HaramWide: React.FC<{ t: number; crowd?: number; sky?: "dawn" | "night" | "day" | "dusk"; red?: number; lit?: number; kneel?: number; nearMin?: boolean }> = ({ t, crowd = 1, sky = "dawn", red = 0, lit = 1, kneel = 0, nearMin = true }) => {
  const SK: Record<string, [number, string][]> = {
    dawn: [[0, "#0b1230"], [0.32, "#27305a"], [0.5, "#7a5a7a"], [0.58, "#e09a6a"], [0.63, "#f6cf96"]],
    night: [[0, "#05081a"], [0.4, "#141a3a"], [0.6, "#2a2a4a"]],
    day: [[0, "#7ea6c8"], [0.5, "#c8d8e0"], [0.62, "#efe4cc"]],
    dusk: [[0, "#1a1028"], [0.4, "#5a2a3a"], [0.58, "#c8603a"], [0.63, "#e8a060"]],
  };
  const rows = Math.max(0, Math.round(13 * crowd));
  return (
    <g>
      <BG id={`hw-${sky}`} stops={SK[sky]} />
      {(sky === "dawn" || sky === "night") && <StarsBG o={sky === "night" ? 1 : 0.6} />}
      {sky === "dawn" && <Glow x={760} y={1120} r={420} id="hwSun" c="#ffd8a0" o={0.55} />}
      <Hills y={1150} lit={sky !== "day"} />
      {BACK_MIN.map(([x, y, h], i) => <Minaret key={i} x={x} y={y} h={h} lit={sky === "day" ? 0 : lit} />)}
      <SaudiBlock x0={20} x1={1060} y={1210} h={90} bays={26} />
      <Riwaq x0={150} x1={930} y={1260} h={38} bays={22} />
      <ellipse cx={540} cy={1420} rx={500} ry={175} fill="#d8d2c4" />
      <ellipse cx={540} cy={1420} rx={330} ry={116} fill="#f2eee6" stroke="#c8c0ae" strokeWidth={2} />
      <Glow x={540} y={1380} r={360} id="hwMataf" c="#fff6dc" o={0.45 * lit} />
      {rows > 0 && <g transform={`translate(0 ${kneel * 4}) scale(1 ${1 - kneel * 0.06})`} style={{ transformOrigin: "540px 1420px" }}>
        <CrowdRing cx={540} cy={1420} rx0={150} rx1={150 + (320 * (rows - 1)) / 12} ratio={0.35} rows={rows} size={13} skip={(x, y) => x > 420 && x < 700 && y < 1430 && y > 1180} />
      </g>}
      <Kaaba x={520} y={1430} s={0.95} detail={0.6} id="kbW" />
      <Maqam x={560} y={1486} s={0.95} />
      {[[300, 1440], [800, 1440], [400, 1520], [700, 1520]].map(([x, y], i) => <g key={i}><path d={`M ${x} ${y} V ${y - 90}`} stroke="#3a3430" strokeWidth={4} /><circle cx={x} cy={y - 94} r={7} fill="#fff2c4" /><Glow x={x} y={y - 94} r={40} id={`hwl${i}`} o={0.6 * lit} /></g>)}
      <Riwaq x0={-40} x1={1120} y={1700} h={110} bays={14} shade={0.25} />
      <SaudiBlock x0={-40} x1={1120} y={1920} h={200} bays={8} shade={0.45} />
      {nearMin && <><Minaret x={40} y={1960} h={1300} lit={lit} /><Minaret x={1040} y={1960} h={1240} lit={lit} /></>}
      {red > 0 && <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#8a0a0a" opacity={red * 0.35} style={{ mixBlendMode: "multiply" }} />}
    </g>
  );
};

// the prayer hall of the Saudi building: arches receding to a vanishing point, chandeliers, red carpet
const Hall: React.FC<{ vx?: number; vy?: number; warm?: number }> = ({ vx = 540, vy = 820, warm = 1 }) => (
  <g>
    <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#2a2018" />
    {Array.from({ length: 7 }, (_, i) => {
      const t = Math.pow(0.72, i), w = 1080 * t, h = 1500 * t, x = vx - w / 2, y = vy + 600 * t - h;
      const d = `M ${x} ${vy + 600 * t} V ${y + h * 0.4} Q ${x} ${y} ${vx} ${y - h * 0.08} Q ${x + w} ${y} ${x + w} ${y + h * 0.4} V ${vy + 600 * t}`;
      return <g key={i}>
        <path d={d} fill="none" stroke="#e8dcc4" strokeWidth={60 * t} />
        <path d={`M ${x} ${y + h * 0.4} Q ${x} ${y} ${vx} ${y - h * 0.08} Q ${x + w} ${y} ${x + w} ${y + h * 0.4}`} fill="none" stroke="#b08a5a" strokeWidth={60 * t} strokeDasharray={`${18 * t} ${18 * t}`} opacity={0.5} />
        <path d={d} fill="none" stroke={INK} strokeWidth={3 * t + 1} />
        <g transform={`translate(${vx} ${y + h * 0.12}) scale(${t})`}><path d="M 0 -80 V 0" stroke="#8a6a2a" strokeWidth={3} /><ellipse cx={0} cy={10} rx={60} ry={14} fill="#c8a040" stroke={INK} strokeWidth={2} />{[-50, -25, 0, 25, 50].map((xx) => <circle key={xx} cx={xx} cy={0} r={6} fill="#fff2c4" />)}</g>
      </g>;
    })}
    <Glow x={vx} y={vy - 120} r={520} id="hallG" c="#ffe0a0" o={0.35 * warm} />
    <path d={`M -200 1920 L ${vx - 20} ${vy + 10} L ${vx + 20} ${vy + 10} L 1280 1920 Z`} fill="#8a1e22" />
    {Array.from({ length: 14 }, (_, i) => { const t = Math.pow(0.82, i); const y = vy + 1100 * t; return <path key={i} d={`M ${vx - 660 * t} ${y} H ${vx + 660 * t}`} stroke="#c8a040" strokeWidth={3 * t + 0.5} opacity={0.6} />; })}
  </g>
);
// worshippers sitting in rows, seen from behind (small)
const SeatedRows: React.FC<{ vx?: number; y0: number; rows: number; n: number; s: number; t?: number; turn?: number }> = ({ vx = 540, y0, rows, n, s, t = 0, turn = 0 }) => (
  <g>{Array.from({ length: rows }, (_, r) => Array.from({ length: n }, (_, i) => {
    const sc = s * (1 - r * 0.12), y = y0 - r * 46 * s, x = vx + (i - (n - 1) / 2) * 70 * sc;
    const c = rnd(i + r * 17) < 0.72 ? "#f2eee4" : "#2a2626";
    const head = rnd(i * 3 + r) < 0.6 ? "#fbfaf6" : "#2a1e16";
    const tw = turn * Math.sin(i * 1.7 + r) * 8;
    return <g key={`${r}-${i}`} transform={`translate(${x} ${y + Math.sin(t * 2 + i) * 0.6}) scale(${sc})`}>
      <path d="M -30 0 C -32 -40 -20 -56 0 -56 C 20 -56 32 -40 30 0 Z" fill={c} stroke={INK} strokeWidth={2} />
      <circle cx={tw} cy={-68} r={15} fill={head} stroke={INK} strokeWidth={2} />
    </g>;
  })).flat().reverse()}</g>
);
// the qabu (basement corridors): square pillars to a vanishing point
const Basement: React.FC<{ vx?: number; vy?: number; light?: number }> = ({ vx = 540, vy = 900, light = 0.5 }) => (
  <g>
    <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#14100c" />
    <path d={`M -300 -300 L ${vx} ${vy} L 1380 -300 Z`} fill="#2a241c" />
    <path d={`M -300 2220 L ${vx} ${vy} L 1380 2220 Z`} fill="#3a3024" />
    {Array.from({ length: 10 }, (_, i) => { const t = Math.pow(0.7, i); return <g key={i}><path d={`M ${vx - 864 * t} ${vy - 900 * t} H ${vx + 864 * t}`} stroke="#4a3e2e" strokeWidth={6 * t + 1} /><path d={`M ${vx - 864 * t} ${vy + 1020 * t} H ${vx + 864 * t}`} stroke="#2a2218" strokeWidth={4 * t + 1} /></g>; })}
    {Array.from({ length: 8 }, (_, i) => { const t = Math.pow(0.68, 7 - i + 0.5); return [-1, 1].map((sd) => {
      const cx = vx + sd * 380 * t, w = 150 * t;
      return <g key={`${i}${sd}`}>
        <rect x={cx - w / 2} y={vy - 900 * t} width={w} height={1920 * t} fill="#8a7a62" stroke={INK} strokeWidth={3 * t + 0.5} />
        <rect x={sd > 0 ? cx - w / 2 : cx + w * 0.15} y={vy - 900 * t} width={w * 0.35} height={1920 * t} fill="#5a4c3a" />
      </g>;
    }); }).flat()}
    <path d={`M ${vx + 30} ${vy - 380} V ${vy - 300}`} stroke="#222" strokeWidth={3} />
    <circle cx={vx + 30} cy={vy - 292} r={9} fill="#fff2b0" />
    <Glow x={vx + 30} y={vy - 292} r={300} id="bmL" c="#ffd88a" o={light} />
  </g>
);
// the outside of the Saudi building at a gate, with its two minarets
const GateView: React.FC<{ t: number; doors?: number; sky?: [number, string][] }> = ({ doors = 0, sky = [[0, "#9ab4c8"], [0.55, "#e2dccc"], [1, "#e8d8b8"]] }) => (
  <g>
    <BG id="gvSky" stops={sky} />
    <Minaret x={330} y={1360} h={1100} />
    <Minaret x={750} y={1360} h={1100} />
    <SaudiBlock x0={-120} x1={1200} y={1380} h={300} bays={8} />
    <path d="M 420 1380 V 1170 Q 420 1080 540 1050 Q 660 1080 660 1170 V 1380 Z" fill="#14100c" stroke={INK} strokeWidth={5} />
    {/* two leaves of the gate swing shut: doors 0 = open, 1 = shut */}
    {[-1, 1].map((sd) => (
      <g key={sd} transform={`translate(${540 + sd * 120} 0) scale(${0.12 + 0.88 * doors} 1) translate(${-(540 + sd * 120)} 0)`}>
        <path d={sd < 0 ? "M 420 1380 V 1170 Q 420 1080 540 1050 V 1380 Z" : "M 660 1380 V 1170 Q 660 1080 540 1050 V 1380 Z"} fill="#6a4426" stroke={INK} strokeWidth={4} />
        {[1200, 1260, 1320].map((y) => <path key={y} d={`M ${sd < 0 ? 430 : 540} ${y} H ${sd < 0 ? 540 : 650}`} stroke="#c8a040" strokeWidth={3} opacity={0.8} />)}
        {Array.from({ length: 3 }, (_, i) => <circle key={i} cx={sd < 0 ? 450 + i * 34 : 560 + i * 34} cy={1290} r={5} fill="#c8a040" />)}
      </g>
    ))}
    <path d="M 420 1380 V 1170 Q 420 1080 540 1050 Q 660 1080 660 1170 V 1380" fill="none" stroke="#c8a040" strokeWidth={5} />
    <rect x={-300} y={1380} width={W + 600} height={900} fill="#c8b48e" />
    {Array.from({ length: 16 }, (_, i) => <ellipse key={i} cx={(i * 151) % 1180 - 40} cy={1440 + ((i * 67) % 440)} rx={22 + (i % 4) * 9} ry={5} fill="#b09a72" opacity={0.7} />)}
  </g>
);

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════
// ── S0 hook «کسی که ادعا می‌کرد امام مهدیه، چجوری دو هفته خونه‌ی خدا رو گروگان گرفت؟» — the Haram at night; the camera
// pushes in; Juhayman rises in the foreground with his rifle; at «گروگان» the light goes red and the minarets open fire.
const HOOK_LINES = [[0, 1, 2, 3], [4, 5, 6], [7, 8, 9, 10, 11], [12, 13]];
const HOOK_GOLD = new Set([5, 8, 10, 12]);
const HookTitle: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{ alignItems: "flex-end", paddingTop: 245, paddingRight: 70 }}>
      <div style={{ direction: "rtl", fontFamily: FONT_NUM, fontSize: 70, lineHeight: 1.2, textAlign: "right", WebkitTextStroke: "10px #000", paintOrder: "stroke fill", textShadow: "0 5px 0 rgba(0,0,0,0.35)" }}>
        {HOOK_LINES.map((ln, li) => (
          <div key={li} style={{ textAlign: "right" }}>
            {ln.map((i) => {
              const a = wn(i) - 0.06, k = Math.min(1, Math.max(0, (t - a) / 0.14));
              return <span key={i} style={{ color: HOOK_GOLD.has(i) ? "#ffcc33" : "#fff", opacity: k, display: "inline-block", transform: `scale(${0.85 + 0.15 * k})` }}>{WORDS[i][2]}{"\u00a0"}</span>;
            })}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
const S0: React.FC = () => {
  const t = useT();
  const host = wn(12) - 0.05, e = cl(1);
  const red = fade(t, host, host + 0.3);
  return (
    <AbsoluteFill>
      <Stage>
        <SmokeF />
        <Cam z={lin(t, 0, e, 1.0, 1.14)} cx={540} cy={1380} dy={shake(t, host, 0.5, 10)}>
          <HaramWide t={t} sky="night" red={red} />
          {t > host && BACK_MIN.map((m, i) => <Muzzle key={i} x={m[0] - 20} y={galY(m) - 8} t={t} seed={i * 2} s={0.5} dir={i < 2 ? 1 : -1} />)}
          {t > host && <Smoke x={860} y={1250} t={t} s={0.8} c="#2a2020" o={0.5} />}
        </Cam>
        {/* Juhayman rises into the foreground, rifle across his chest; two of his men behind */}
        <g transform={`translate(0 ${lerp(t, 0.2, 1.6, 700, 0)})`}>
          <At x={840} y={2160} h={1050}><Rebel seed={1} mood="stern" blink={blinkAt(t, 3)} /></At>
          <At x={1000} y={2240} h={1100}><Rebel seed={3} mood="stern" blink={blinkAt(t, 5)} /></At>
        </g>
        <g transform={`translate(0 ${lerp(t, 0.0, 1.3, 900, 0)})`}>
          <ellipse cx={330} cy={1900} rx={420} ry={120} fill="#000" opacity={0.4} />
          <At x={330} y={2320} h={1480}><Juhayman variant="leader" mood="stern" look={-0.4} blink={blinkAt(t, 1)} /></At>
        </g>
        <Flash t={t} at={host} d={0.25} color="#ff3a2a" />
        <Vignette o={0.55} />
      </Stage>
      <HookTitle />
    </AbsoluteFill>
  );
};

// ── S1 «صبحِ ۲۰ نوامبرِ ۱۹۷۹، اولین روزِ قرنِ جدیدِ هجری بود.» — dawn breaks over Mecca; the camera tilts down from the
// last stars to the minarets; the date card, then the Hijri year rolls over from ۱۳۹۹ to ۱۴۰۰.
const S1: React.FC = () => {
  const t = useT();
  const a = cl(1), b = cl(2);
  const roll = lin(t, wn(26) - 0.1, wn(28), 0, 1);
  return (
    <Stage>
      <Cam z={lerp(t, a, b, 1.25, 1.05)} cx={540} cy={lerp(t, a, b, 900, 1250)}>
        <HaramWide t={t} sky="dawn" crowd={0.35} />
        {/* the sun's rim over the hills, rising */}
        <g transform={`translate(0 ${lerp(t, a, b, 90, 0)})`}><circle cx={780} cy={1000} r={56} fill="#ffe6b0" /><Glow x={780} y={1000} r={260} id="s1sun" c="#ffdca0" o={0.6} /></g>
        {/* the call to prayer from the speakers */}
        <Horn x={360 - 28} y={galY(BACK_MIN[1]) - 70} s={0.7} dir={-1} /><Waves x={360 - 50} y={galY(BACK_MIN[1]) - 70} t={t} t0={a} s={0.45} dir={-1} c="#ffe6b0" />
        <Horn x={720 + 28} y={galY(BACK_MIN[2]) - 70} s={0.7} /><Waves x={720 + 50} y={galY(BACK_MIN[2]) - 70} t={t} t0={a + 0.3} s={0.45} c="#ffe6b0" />
      </Cam>
      <CalPage x={540} y={470} k={pop(t, wn(14) - 0.1)} day={fa(20)} month="نوامبر" year={fa(1979)} s={0.95} />
      {/* the Hijri year rolls over */}
      <g transform={`translate(540 900) scale(${pop(t, wn(24) - 0.1)})`}>
        <rect x={-300} y={-110} width={600} height={210} rx={26} fill="#111" stroke="#ffcc33" strokeWidth={6} opacity={0.93} />
        <defs><clipPath id="s1roll"><rect x={-280} y={-100} width={560} height={150} /></clipPath></defs>
        <g clipPath="url(#s1roll)">
          <g transform={`translate(0 ${-roll * 150})`}>
            <Txt x={0} y={30} s={120} fill="#f4efe2">{fa(1399)}</Txt>
            <Txt x={0} y={180} s={120} fill="#ffcc33">{fa(1400)}</Txt>
          </g>
        </g>
        <Txt x={0} y={86} s={40} fill="#d8c8a8">سالِ هجریِ قمری</Txt>
        {roll >= 1 && <g transform={`translate(230 -60) scale(${pop(t, wn(28))})`}><path d="M -14 -26 a 26 26 0 1 0 30 34 a 20 20 0 1 1 -30 -34 Z" fill="#ffcc33" /></g>}
      </g>
      <Label x={540} y={1130} k={pop(t, wn(27) - 0.05)} text="قرنِ پانزدهم" s={44} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S2 «نزدیکِ صد هزار نفر، برای نمازِ صبح توی مسجدُالحرام بودن.» — the courtyard fills ring by ring; a counter climbs to
// ۱۰۰٬۰۰۰; at «نماز» the rows bow.
const S2: React.FC = () => {
  const t = useT();
  const a = cl(2), b = cl(3);
  const fill = lerp(t, a, wn(33), 0.25, 1);
  const n = Math.round(lerp(t, a, wn(33) + 0.2, 0, 100000) / 1000) * 1000;
  const kneel = t > wn(35) ? (Math.sin((t - wn(35)) * 2.4 - Math.PI / 2) + 1) / 2 : 0;
  return (
    <Stage>
      <Cam z={lerp(t, a, b, 1.05, 1.3)} cx={540} cy={1400}>
        <HaramWide t={t} sky="dawn" crowd={fill} kneel={kneel} />
      </Cam>
      <Counter x={540} y={470} k={pop(t, a + 0.05)} value={n.toLocaleString("en-US").replace(/,/g, "٬").replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d])} label="نمازگزار" />
      <Label x={540} y={1180} k={pop(t, wn(38) - 0.1)} text="مسجدُالحرام، مکه" s={46} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S3 «چند نفر چند تا تابوت آوردن، که براشون نمازِ میت بخونن.» — inside the prayer hall; two coffins carried on shoulders
// walk in from the left between the seated rows and are set down at the front.
const Carriers: React.FC<{ t: number; x: number; y: number; h: number; walking: boolean; seed: number; set?: number }> = ({ t, x, y, h, walking, seed, set = 0 }) => {
  const dy = walking ? bob(t, seed, 7) : 0;
  const sh = y - h * 0.74; // shoulder height
  return (
    <g>
      <At x={x - h * 0.42} y={y + (walking ? bob(t, seed + 1.6, 7) : 0)} h={h} rot={walking ? sway(t, seed) : 0}><Rebel seed={seed % 4} rifle={false} mood="neutral" blink={blinkAt(t, seed)} /></At>
      {/* the coffin rides on their shoulders, lowered when set down */}
      <g transform={`translate(${x} ${sh + dy + set * h * 0.38})`}>
        <path d={`M ${-h * 0.62} 0 H ${h * 0.62} V ${-h * 0.11} H ${-h * 0.62} Z`} fill="#8a5e36" stroke={INK} strokeWidth={4} />
        <path d={`M ${-h * 0.62} ${-h * 0.11} L ${-h * 0.56} ${-h * 0.16} H ${h * 0.66} L ${h * 0.62} ${-h * 0.11} Z`} fill="#6a4426" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d={`M ${-h * 0.5} ${-h * 0.14} C ${-h * 0.2} ${-h * 0.19} ${h * 0.2} ${-h * 0.19} ${h * 0.6} ${-h * 0.14} L ${h * 0.56} ${-h * 0.02} C ${h * 0.2} ${-h * 0.06} ${-h * 0.2} ${-h * 0.06} ${-h * 0.56} ${-h * 0.02} Z`} fill="#1e3a2a" opacity={0.92} stroke={INK} strokeWidth={2} />
      </g>
      <At x={x + h * 0.42} y={y + (walking ? bob(t, seed + 0.4, 7) : 0)} h={h} rot={walking ? sway(t, seed + 1) : 0}><Rebel seed={(seed + 1) % 4} rifle={false} mood="neutral" blink={blinkAt(t, seed + 2)} /></At>
    </g>
  );
};
const S3: React.FC = () => {
  const t = useT();
  const a = cl(3), stop = wn(46);
  const x1 = lerp(t, a, stop, -560, 560), x2 = lerp(t, a + 0.5, stop + 0.4, -1300, -120);
  const set = lin(t, wn(48), wn(50), 0, 1);
  return (
    <Stage>
      <Cam z={lerp(t, a, cl(4), 1.0, 1.08)} cx={540} cy={1200}>
        <Hall />
        <SeatedRows y0={1250} rows={4} n={11} s={1.1} t={t} />
        <g transform={`translate(${x2} 0)`}><Carriers t={t} x={0} y={1500} h={600} walking={t < stop + 0.4} seed={2} set={set} /></g>
        <g transform={`translate(${x1} 0)`}><Carriers t={t} x={0} y={1640} h={720} walking={t < stop} seed={0} set={set} /></g>
      </Cam>
      <Label x={540} y={420} k={pop(t, wn(44) - 0.1)} text="تابوت" s={64} />
      <Label x={540} y={600} k={pop(t, wn(48) - 0.1)} text="نمازِ میت" bg="#f4efe2" fg={INK} s={46} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S4 «ولی توی تابوت‌ها جنازه نبود؛ پُر از اسلحه بود.» — close on a coffin; the lid slides off: rifles and ammunition.
const BigCoffin: React.FC<{ x: number; y: number; s: number; open: number; t: number }> = ({ x, y, s, open }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -230 0 L 230 0 L 230 80 L -230 80 Z" fill="#8a5e36" stroke={INK} strokeWidth={5} />
    <path d="M 230 0 L 280 -70 L 280 10 L 230 80 Z" fill="#5a3a20" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -230 0 L -180 -70 L 280 -70 L 230 0 Z" fill="#2a1e14" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {/* the cargo */}
    {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${-150 + i * 14} ${-46 + i * 9}) rotate(-5)`}><rect x={0} y={-6} width={300} height={12} rx={3} fill="#2a2622" stroke="#000" strokeWidth={1.5} /><rect x={-50} y={-6} width={56} height={20} rx={4} fill="#7a5434" stroke="#000" strokeWidth={1.5} /><rect x={140} y={6} width={16} height={22} fill="#2a2622" /></g>)}
    <rect x={160} y={-56} width={56} height={34} fill="#5a6a3a" stroke="#000" strokeWidth={2} /><Txt x={188} y={-32} s={16} fill="#e8e0c8">7.62</Txt>
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-206 + i * 8} y={-28} width={5} height={16} rx={2} fill="#d4a63a" stroke="#000" strokeWidth={1} />)}
    {/* the lid with the green cloth slides away to the left */}
    <g transform={`translate(${-open * 520} ${-open * 40}) rotate(${-open * 6})`}>
      <path d="M -236 4 L -184 -76 L 286 -76 L 236 4 Z" fill="#7a5030" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M -170 -20 C -40 -48 100 -48 250 -26 L 238 -6 C 100 -22 -40 -22 -186 -2 Z" fill="#1e3a2a" stroke={INK} strokeWidth={3} />
    </g>
  </g>
);
const S4: React.FC = () => {
  const t = useT();
  const a = cl(4), open = lerp(t, wn(54) - 0.1, wn(55) + 0.15, 0, 1), gun = wn(58) - 0.05;
  return (
    <Stage>
      <Cam z={lerp(t, a, cl(5), 1.15, 1.32)} cx={540} cy={1180} dx={shake(t, gun, 0.4, 8)}>
        <Hall warm={0.7} />
        <SeatedRows y0={1060} rows={3} n={9} s={0.9} t={t} turn={fade(t, gun)} />
        {t > gun - 0.2 && <At x={820} y={lerp(t, gun - 0.2, gun + 0.5, 1900, 1360)} h={760}><Rebel seed={1} mood="stern" blink={blinkAt(t, 2)} /></At>}
        <ellipse cx={560} cy={1380} rx={520} ry={60} fill="#000" opacity={0.35} />
        <BigCoffin x={540} y={1300} s={1.6} open={open} t={t} />
        {/* a hand comes up and takes a rifle at «اسلحه» */}
      </Cam>
      <Stamp x={540} y={520} k={pop(t, wn(54) - 0.05)} text="جنازه نبود" s={70} />
      <Label x={540} y={760} k={pop(t, gun)} text="تفنگ، فشنگ، آذوقه" s={52} />
      <Flash t={t} at={gun} d={0.2} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S5 «بعد از نماز، یه مردِ ریشو میکروفونِ امام رو گرفت.» — the imam at the Kaaba with his microphone; Juhayman walks in from
// the right, takes it from his hand; the imam steps back, frightened.
const S5: React.FC = () => {
  const t = useT();
  const a = cl(5), arrive = wn(65), grab = wn(66);
  const jx = lerp(t, a + 0.1, arrive, 1300, 700);
  const walking = t < arrive;
  const ix = lerp(t, grab + 0.1, grab + 0.6, 360, 260);
  return (
    <Stage>
      <Cam z={lerp(t, a, cl(6), 1.0, 1.1)} cx={540} cy={1250}>
        <BG id="s5s" stops={[[0, "#3a4a7a"], [0.5, "#c89a8a"], [0.62, "#f2d4a6"]]} />
        <Riwaq x0={-200} x1={1280} y={1130} h={150} bays={9} />
        <rect x={-300} y={1130} width={W + 600} height={900} fill="#ece8de" />
        <Kaaba x={300} y={1300} s={2.8} id="kbS5" />
        <ellipse cx={540} cy={1560} rx={520} ry={40} fill="#000" opacity={0.2} />
        {t > wn(63) && <g opacity={fade(t, wn(63))}><At x={1000} y={1420} h={620}><Rebel seed={2} mood="stern" /></At><At x={130} y={1430} h={620}><Rebel seed={0} mood="stern" /></At></g>}
        <At x={ix} y={1560 + 0} h={900}><Imam mic={t < grab} mood={t > grab ? "scared" : "neutral"} talk={t < a + 0.6 ? talkAt(t) : 0} blink={blinkAt(t, 2)} look={t > arrive - 0.6 ? 0.6 : 0} /></At>
        <g transform={`translate(0 ${walking ? bob(t, 0, 10) : 0})`}>
          <At x={jx} y={1580} h={960} rot={walking ? sway(t) : 0}><Juhayman variant={t > grab ? "preach" : "leader"} rifle={false} mood="stern" wave={t > arrive - 0.3 && t < grab ? lin(t, arrive - 0.3, grab, 0, 0.45) : 0} look={-0.6} blink={blinkAt(t, 1)} /></At>
        </g>
      </Cam>
      <Label x={540} y={440} k={pop(t, wn(66) - 0.05)} text="میکروفونِ امام" s={52} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S6 «اسمش جُهَیمان بود؛ یه سربازِ سابقِ گاردِ ملیِ عربستان.» — a slow push on Juhayman; the name card; an old photograph
// of him in the National Guard drops in, «۱۸ سال خدمت».
const S6: React.FC = () => {
  const t = useT();
  const a = cl(6), photo = wn(74) - 0.1;
  return (
    <Stage>
      <SmokeF />
      <BG id="s6b" stops={[[0, "#2a1414"], [0.6, "#5a2a1e"], [1, "#1a0e0a"]]} />
      <Smoke x={220} y={1700} t={t} s={1.1} c="#1a0e0a" o={0.6} />
      <Cam z={lerp(t, a, cl(7), 1.0, 1.1)} cx={620} cy={1000}>
        <At x={640} y={2280} h={1750}><Juhayman variant="leader" rifle={false} mood="stern" look={-0.3} blink={blinkAt(t, 3)} /></At>
      </Cam>
      <NameCard x={540} y={330} k={pop(t, wn(71) - 0.1)} name="جُهَیمان العُتَیبی" sub={`${fa(43)} ساله`} />
      {t > photo && (
        <g transform={`translate(250 ${lerp(t, photo, photo + 0.45, 1500, 880)}) rotate(${lerp(t, photo, photo + 0.45, 14, -6)})`}>
          <rect x={-190} y={-290} width={380} height={520} fill="#f2ead8" stroke={INK} strokeWidth={6} />
          <rect x={-164} y={-264} width={328} height={400} fill="#c8b48e" />
          <g style={{ filter: "sepia(0.85)" }}><svg x={-164} y={-264} width={328} height={400} viewBox="0 0 328 400"><g transform="translate(14 -10)"><Soldier variant="guard" seed={1} rifle={false} height={760} /></g></svg></g>
          <Txt x={0} y={196} s={40} fill={INK}>گاردِ ملیِ عربستان</Txt>
        </g>
      )}
      <Label x={250} y={1200} k={pop(t, wn(77))} text={`${fa(18)} سال خدمت`} s={44} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S7 «اعلام کرد: مهدیِ موعود ظهور کرده!» — Juhayman on the microphone; the speakers on every minaret carry it over the
// courtyard; the crowd turns.
const S7: React.FC = () => {
  const t = useT();
  const a = cl(7), boom = wn(81) - 0.05;
  return (
    <Stage>
      <Cam z={lerp(t, a, cl(8), 1.0, 1.08)} cx={540} cy={1200} dx={shake(t, boom, 0.4, 6)}>
        <HaramWide t={t} sky="dawn" crowd={0.9} nearMin={false} />
        {[1, 2].map((i) => { const m = BACK_MIN[i]; const d = i === 1 ? -1 : 1; return <g key={i}><Horn x={m[0] + d * 28} y={galY(m) - 70} s={0.7} dir={d as 1 | -1} /><Waves x={m[0] + d * 50} y={galY(m) - 70} t={t} t0={boom} s={0.5} dir={d as 1 | -1} c="#ffe6b0" /></g>; })}
        <rect x={-300} y={1420} width={W + 600} height={700} fill="#000" opacity={0.25} />
        <At x={560} y={2050} h={1350}><Juhayman variant="preach" mood="stern" talk={t > a && t < cl(8) - 0.2 ? talkAt(t) : 0} blink={blinkAt(t, 2)} look={-0.2} /></At>
        <Waves x={760} y={1280} t={t} t0={a} s={0.9} c="#fff" />
      </Cam>
      <Bubble x={540} y={520} k={pop(t, boom)} text="مهدیِ موعود ظهور کرده!" s={58} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S8 «و برادرزنِ جوونش، محمد قحطانی، رو به مردم نشون داد.» — a beam of light; Qahtani steps out of the crowd; Juhayman
// points at him; «برادرزن» linked between them; his name card.
const S8: React.FC = () => {
  const t = useT();
  const a = cl(8), step = wn(88) - 0.2;
  const qx = lerp(t, step, step + 0.8, 120, 380);
  const walking = t > step && t < step + 0.8;
  return (
    <Stage>
      <Cam z={lerp(t, a, cl(9), 1.0, 1.06)} cx={540} cy={1250}>
        <BG id="s8s" stops={[[0, "#3a4a7a"], [0.5, "#c89a8a"], [0.62, "#f2d4a6"]]} />
        <Riwaq x0={-200} x1={1280} y={1130} h={150} bays={9} />
        <rect x={-300} y={1130} width={W + 600} height={900} fill="#ece8de" />
        <Kaaba x={700} y={1260} s={2.1} id="kbS8" />
        <path d={`M ${qx - 40} 0 L ${qx + 40} 0 L ${qx + 260} 1600 L ${qx - 260} 1600 Z`} fill="#fff6d8" opacity={0.18 * fade(t, step)} />
        <At x={qx} y={1600 + (walking ? bob(t, 0, 8) : 0)} h={930} rot={walking ? sway(t) : 0}><Qahtani mood="neutral" blink={blinkAt(t, 4)} look={0.3} /></At>
        <At x={820} y={1620} h={980}><Juhayman variant="leader" rifle={false} mood="stern" wave={lin(t, wn(92) - 0.3, wn(92) + 0.1, 0, 0.55)} look={-0.7} blink={blinkAt(t, 1)} /></At>
        <SeatedRows y0={1900} rows={2} n={9} s={1.6} t={t} turn={fade(t, wn(92))} />
      </Cam>
      {/* the family link */}
      {t > wn(86) - 0.1 && <g opacity={fade(t, wn(86) - 0.1)}><path d={`M 300 700 Q 540 ${640 - 40 * fade(t, wn(86))} 780 700`} stroke="#ffcc33" strokeWidth={7} fill="none" strokeDasharray="14 10" /><Label x={540} y={640} k={pop(t, wn(86))} text="برادرزن" s={44} /></g>}
      <NameCard x={540} y={360} k={pop(t, wn(88) - 0.1)} name="محمد القَحطانی" sub={`${fa(27)} ساله`} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S9 «درهای مسجد رو بستن، و تک‌تیراندازها رفتن بالای مناره‌ها.» — the great gate swings shut and is chained; whip up to a
// minaret's gallery where a sniper settles in and fires.
const S9: React.FC = () => {
  const t = useT();
  const a = cl(9), sw = wn(99) - 0.15;
  const doors = lerp(t, a + 0.1, wn(98), 0, 1);
  const up = lerp(t, sw, sw + 0.5, 0, 1);
  return (
    <Stage>
      <SmokeF />
      <g transform={`translate(0 ${up * 1900})`}>
        <Cam z={lerp(t, a, sw, 1.0, 1.08)} cx={540} cy={1250}>
          <GateView t={t} doors={doors} />
          {t > wn(98) - 0.1 && <g transform={`translate(540 1250) scale(${pop(t, wn(98) - 0.1)})`}><path d="M -110 -10 Q 0 30 110 -10" stroke="#8a8a86" strokeWidth={14} fill="none" strokeDasharray="20 6" /><rect x={-26} y={-6} width={52} height={46} rx={8} fill="#c8a040" stroke={INK} strokeWidth={4} /><path d="M -16 -6 V -24 Q 0 -44 16 -24 V -6" stroke="#8a8a86" strokeWidth={8} fill="none" /></g>}
          <At x={250} y={1620} h={700}><Rebel seed={0} mood="stern" /></At>
          <At x={840} y={1640} h={720}><Rebel seed={2} mood="stern" /></At>
        </Cam>
      </g>
      {/* the minaret: we arrive from below and settle on the upper gallery */}
      <g transform={`translate(0 ${(up - 1) * 1900})`}>
        <BG id="s9sky" stops={[[0, "#8eb4d0"], [0.7, "#e2dccc"]]} />
        <Smoke x={160} y={1500} t={t} s={1} c="#4a4644" o={0.4} />
        <Hills y={1700} lit={false} seed={5} />
        <g transform={`translate(0 ${lerp(t, sw, cl(10), 0, -60)})`}>
          <Minaret x={620} y={3200} h={3000}>
            <g transform="translate(-26 -686) scale(0.105)"><Rebel seed={2} height={800} rifle={false} blink={blinkAt(t, 3)} /></g>
            <rect x={-52} y={-634} width={104} height={28} fill="#e4d8be" stroke={INK} strokeWidth={1.2} />
            {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M ${-52 + i * 10.4} -634 V -606`} stroke="#8a7a5c" strokeWidth={1.3} />)}
            <g transform="translate(-36 -640) rotate(24)">
              <rect x={-60} y={-2} width={70} height={4} rx={1} fill="#2a2622" /><rect x={6} y={-3} width={14} height={7} rx={2} fill="#6b4a2e" />
              {t > wn(102) && Math.floor(t * 12) % 4 === 0 && <path d="M -60 0 l -12 -6 l 3 6 l -12 2 l 12 2 l -3 6 Z" fill="#ffd25a" stroke="#ff8a2a" strokeWidth={1} />}
            </g>
          </Minaret>
        </g>
        <Label x={540} y={1300} k={pop(t, wn(100))} text="تک‌تیرانداز" s={52} />
      </g>
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S10 «حکومتِ عربستان نمی‌دونست چیکار کنه؛ توی حرم، جنگیدن حرامه.» — King Khalid at his desk, the phone shaking; question
// marks; then the rule: a rifle crossed out over the Kaaba.
const Phone: React.FC<{ x: number; y: number; t: number; ring: boolean }> = ({ x, y, t, ring }) => (
  <g transform={`translate(${x + (ring ? Math.sin(t * 60) * 4 : 0)} ${y})`}>
    <path d="M -70 0 L -54 -60 H 54 L 70 0 Z" fill="#1a1a1a" stroke={INK} strokeWidth={4} />
    <circle cx={0} cy={-30} r={22} fill="#e8e4da" stroke={INK} strokeWidth={3} />
    <g transform={`translate(0 ${ring ? -12 + Math.sin(t * 50) * 6 : 0})`}><path d="M -80 -74 Q 0 -96 80 -74 L 70 -58 Q 0 -74 -70 -58 Z" fill="#1a1a1a" stroke={INK} strokeWidth={4} /></g>
    {ring && <g stroke="#ffcc33" strokeWidth={5} strokeLinecap="round"><path d="M -100 -100 l -20 -20 M 100 -100 l 20 -20 M 0 -120 v -26" /></g>}
  </g>
);
const S10: React.FC = () => {
  const t = useT();
  const a = cl(10), rule = wn(109) - 0.1;
  return (
    <Stage>
      <Cam z={lerp(t, a, cl(11), 1.0, 1.08)} cx={540} cy={1200}>
        <BG id="s10w" stops={[[0, "#e8dcc4"], [1, "#c8b48e"]]} />
        {/* a palace room: a tall arched window, a portrait frame, a carpet */}
        <path d="M 640 1100 V 560 Q 640 420 780 400 Q 920 420 920 560 V 1100 Z" fill="#a8c8dc" stroke={INK} strokeWidth={8} />
        <path d="M 780 400 V 1100 M 640 760 H 920" stroke="#f4ecdc" strokeWidth={10} />
        <rect x={140} y={480} width={300} height={360} fill="#8a6a3a" stroke={INK} strokeWidth={6} /><rect x={160} y={500} width={260} height={320} fill="#0f6a3a" /><SaudiFlag x={180} y={560} w={220} />
        <rect x={-300} y={1100} width={W + 600} height={900} fill="#7a2a22" />
        <At x={300} y={1520} h={880}><King mood={t > wn(106) ? "stern" : "neutral"} blink={blinkAt(t, 1)} look={t > wn(104) + 0.3 ? 0.6 : 0} /></At>
        <At x={820} y={1520} h={860}><Soldier variant="guard" seed={0} rifle={false} mood="scared" blink={blinkAt(t, 2)} look={-0.6} /></At>
        {/* desk in front */}
        <rect x={60} y={1300} width={720} height={30} rx={4} fill="#7a4a2a" stroke={INK} strokeWidth={5} />
        <path d="M 74 1330 H 766 L 750 1640 H 90 Z" fill="#6a3e22" stroke={INK} strokeWidth={5} />
        <Phone x={600} y={1300} t={t} ring={t > a && t < wn(106)} />
        <rect x={180} y={1270} width={200} height={26} fill="#f4efe2" stroke={INK} strokeWidth={3} />
      </Cam>
      <QMark x={200} y={360} k={pop(t, wn(106))} t={t} s={0.7} />
      <QMark x={880} y={330} k={pop(t, wn(107))} t={t + 1} s={0.55} />
      <QMark x={540} y={300} k={pop(t, wn(108) - 0.1)} t={t + 2} s={0.65} />
      {t > rule && (
        <g transform={`translate(540 600) scale(${0.7 * pop(t, rule)})`}>
          <circle r={230} fill="#f4efe2" stroke={INK} strokeWidth={8} />
          <Kaaba x={-30} y={110} s={0.9} detail={0.2} id="kbS10" />
          <Gun x={-140} y={-20} rot={-12} s={1.1} />
          <circle r={210} fill="none" stroke="#c4161c" strokeWidth={30} /><path d="M -148 -148 L 148 148" stroke="#c4161c" strokeWidth={30} />
        </g>
      )}
      <Label x={540} y={900} k={pop(t, wn(112) - 0.1)} text="جنگ در حرم = حرام" s={52} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S11 «علما فتوا دادن که میشه با زور، حرم رو پس گرفت.» — the senior scholars; the fatwa unrolls and is sealed.
const S11: React.FC = () => {
  const t = useT();
  const a = cl(11), un = lerp(t, wn(114) - 0.1, wn(116), 0, 1);
  return (
    <Stage>
      <Cam z={lerp(t, a, cl(12), 1.0, 1.08)} cx={540} cy={1150}>
        <BG id="s11b" stops={[[0, "#e8dcc4"], [1, "#b8a07a"]]} />
        {/* majlis: carpets and cushions along the walls */}
        <path d="M -300 1080 H 1380 V 2200 H -300 Z" fill="#8a2a22" />
        {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-60 + i * 160} y={1040} width={140} height={60} rx={14} fill="#c8a040" stroke={INK} strokeWidth={4} />)}
        <path d="M -300 1000 H 1380" stroke="#6a4a2a" strokeWidth={12} />
        <At x={200} y={1640} h={800}><Imam blink={blinkAt(t, 1)} /></At>
        <At x={880} y={1640} h={800}><Imam blink={blinkAt(t, 3)} look={-0.5} /></At>
        <At x={540} y={1680} h={840}><IbnBaz talk={t > wn(113) && t < wn(117) ? talkAt(t) : 0} /></At>
      </Cam>
      {/* the fatwa scroll */}
      <g transform={`translate(540 560) scale(${fade(t, wn(114) - 0.15, wn(114) + 0.1)})`}>
        <rect x={-300} y={-60 - 260 * un} width={600} height={120 + 520 * un} fill="#f4ead2" stroke={INK} strokeWidth={6} />
        <rect x={-330} y={-80 - 260 * un} width={660} height={34} rx={17} fill="#8a5a2a" stroke={INK} strokeWidth={5} />
        <rect x={-330} y={46 + 260 * un} width={660} height={34} rx={17} fill="#8a5a2a" stroke={INK} strokeWidth={5} />
        {un > 0.4 && <g opacity={fade(t, wn(115))}><Txt x={0} y={-180} s={74} fill={INK}>فتوا</Txt>{Array.from({ length: 5 }, (_, i) => <path key={i} d={`M -230 ${-110 + i * 50} H ${230 - (i % 2) * 70}`} stroke="#8a7a5a" strokeWidth={8} strokeLinecap="round" />)}</g>}
      </g>
      <Stamp x={720} y={760} k={pop(t, wn(119) - 0.05)} text="مُجاز" s={70} rot={-12} />
      <Label x={540} y={1400} k={pop(t, wn(120))} text="پس گرفتنِ حرم با زور" s={46} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S12 «ولی هر حمله‌ای که شد، سربازها زیرِ رگبار افتادن.» — soldiers charge the gate behind an armoured car; fire pours down
// from the minarets; the front rank drops.
const APC: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -170 -40 L -130 -150 L 120 -150 L 170 -80 L 170 -40 Z" fill="#a89468" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 120 -150 L 170 -80" stroke={INK} strokeWidth={3} />
    <rect x={-40} y={-184} width={66} height={34} fill="#8a7650" stroke={INK} strokeWidth={4} /><path d="M 26 -170 H 110" stroke="#2a2622" strokeWidth={10} />
    <rect x={-180} y={-44} width={360} height={52} rx={26} fill="#3a3630" stroke={INK} strokeWidth={4} />
    {[-150, -90, -30, 30, 90, 150].map((xx) => <g key={xx} transform={`translate(${xx} -18) rotate(${t * 220})`}><circle r={18} fill="#5a5650" stroke={INK} strokeWidth={3} /><path d="M -14 0 H 14 M 0 -14 V 14" stroke="#2a2622" strokeWidth={3} /></g>)}
    {Array.from({ length: 18 }, (_, i) => <rect key={i} x={-176 + ((i * 20 + t * 160) % 352)} y={-48} width={8} height={8} fill="#2a2622" />)}
  </g>
);
const S12: React.FC = () => {
  const t = useT();
  const a = cl(12), hit = wn(131) - 0.05;
  const adv = lerp(t, a, cl(13), 0, 1);
  return (
    <Stage>
      <SmokeF />
      <Cam z={lerp(t, a, cl(13), 1.0, 1.12)} cx={540} cy={1250} dx={shake(t, hit, 0.5, 8)}>
        <GateView t={t} doors={1} />
        <Smoke x={760} y={1300} t={t} s={1} c="#3a3634" o={0.5} />
        {[330, 750].map((x, i) => <Muzzle key={i} x={x - 30 * (i ? -1 : 1)} y={1360 - 1100 * 0.6 - 10} t={t} seed={i * 3} s={0.6} dir={i ? 1 : -1} rot={i ? 40 : -40} />)}
        <Tracers t={t} x0={330} y0={700} x1={300} y1={1580} n={5} c="#ffd24a" on={fade(t, a + 0.2)} />
        <Tracers t={t + 0.3} x0={750} y0={700} x1={560} y1={1600} n={5} c="#ffd24a" on={fade(t, a + 0.4)} />
        <APC x={lerp(t, a, cl(13), -260, 240)} y={1660} t={t} s={1.05} />
        {[[0, 1720, 640, 0], [1, 1760, 680, 1], [2, 1800, 720, 2]].map(([i, y, h, s]) => {
          const x = lerp(t, a + i * 0.12, hit, -120 - i * 160, 480 + i * 140 - adv * 0);
          const fall = i < 2 ? lerp(t, hit + i * 0.18, hit + i * 0.18 + 0.4, 0, 1) : 0;
          return <g key={i} transform={`translate(0 ${fall > 0 ? 0 : runB(t, i * 1.3, 18)})`}><At x={x} y={y} h={h} rot={fall * (i ? -84 : 84)} opacity={1 - fall * 0.35}><Soldier variant={i === 1 ? "guard" : "army"} seed={s} mood={fall > 0 ? "scared" : "stern"} blink={blinkAt(t, i)} /></At></g>;
        })}
      </Cam>
      <Label x={540} y={430} k={pop(t, wn(131) - 0.1)} text="زیرِ رگبار" bg="#7a0e0e" fg="#fff" s={58} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S13 «مهاجم‌ها رفتن توی زیرزمین‌ها و راهروهای تاریکِ زیرِ مسجد.» — a cutaway: the courtyard above, the qabu below — a maze
// of rooms and corridors; red dots stream down the stairs and spread through it.
const MAZE: [number, number, number, number][] = [
  [120, 1280, 840, 1280], [120, 1440, 840, 1440], [120, 1600, 840, 1600], [180, 1280, 180, 1600], [360, 1280, 360, 1600], [540, 1280, 540, 1600], [720, 1280, 720, 1600], [900, 1280, 900, 1600],
];
const S13: React.FC = () => {
  const t = useT();
  const a = cl(13), down = wn(134) - 0.1;
  return (
    <Stage>
      <Cam z={lerp(t, a, cl(14), 1.0, 1.12)} cx={540} cy={lerp(t, a, cl(14), 1000, 1300)}>
        <BG id="s13b" stops={[[0, "#20283e"], [1, "#2a3448"]]} />
        {/* above ground: the courtyard and the Kaaba in section */}
        <rect x={-300} y={1000} width={W + 600} height={60} fill="#ece8de" stroke={INK} strokeWidth={5} />
        <Riwaq x0={-60} x1={300} y={1000} h={120} bays={3} />
        <Riwaq x0={780} x1={1140} y={1000} h={120} bays={3} />
        <Kaaba x={520} y={1000} s={0.9} detail={0.3} id="kbS13" />
        {/* below ground: earth and the basement rooms */}
        <rect x={-300} y={1060} width={W + 600} height={1200} fill="#4a3a2a" />
        <rect x={60} y={1200} width={960} height={480} fill="#2a2018" stroke="#8a7a62" strokeWidth={6} />
        {MAZE.map(([x0, y0, x1, y1], i) => <path key={i} d={`M ${x0} ${y0} L ${x1} ${y1}`} stroke="#8a7a62" strokeWidth={14} strokeDasharray={i < 3 ? "120 50" : "90 60"} />)}
        {Array.from({ length: 18 }, (_, i) => <rect key={i} x={110 + (i % 6) * 160} y={1230 + Math.floor(i / 6) * 160} width={26} height={26} fill="#6a5a44" />)}
        {/* stairs from the courtyard */}
        {Array.from({ length: 8 }, (_, i) => <rect key={i} x={860 - i * 14} y={1060 + i * 18} width={80} height={18} fill="#8a7a62" stroke={INK} strokeWidth={2} />)}
        {/* the rebels flow down and spread */}
        {Array.from({ length: 26 }, (_, i) => {
          const s0 = down + i * 0.07, k = lin(t, s0, s0 + 1.6, 0, 1);
          if (t < s0) return null;
          const tx = 120 + rnd(i) * 820, ty = 1240 + rnd(i + 9) * 400;
          const x = k < 0.3 ? 900 - k * 200 : interpolate(k, [0.3, 1], [840, tx]), y = k < 0.3 ? 1040 + k * 500 : interpolate(k, [0.3, 1], [1190, ty]);
          return <g key={i}><circle cx={x} cy={y} r={13} fill="#d8282a" stroke="#fff" strokeWidth={3} /></g>;
        })}
      </Cam>
      <Label x={540} y={430} k={pop(t, wn(136) - 0.1)} text="قَبو: زیرزمینِ مسجد" s={52} />
      <Label x={540} y={560} k={pop(t, wn(138) - 0.1)} text="صدها اتاق و راهرو" bg="#f4efe2" fg={INK} s={42} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S14 «عربستان از فرانسه کمک خواست؛ سه تا کماندوی فرانسوی اومدن.» — the map from Paris to Taif; a jet flies the route;
// three GIGN commandos.
type V = { lon0: number; lat0: number; k: number; cx: number; cy: number };
const ME: V = { lon0: 22, lat0: 35, k: 23, cx: 540, cy: 960 };
const pr = (v: V, lon: number, lat: number): [number, number] => [v.cx + (lon - v.lon0) * v.k, v.cy - (lat - v.lat0) * v.k];
const MeMap: React.FC<{ v: V; fill?: Record<string, string> }> = ({ v, fill = {} }) => (
  <g>
    <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#8fb4c4" />
    <g stroke="#fff" strokeWidth={1.5} opacity={0.15}>{Array.from({ length: 12 }, (_, i) => { const [x] = pr(v, -20 + i * 10, 0); return <path key={i} d={`M ${x} -400 V ${H + 400}`} />; })}{Array.from({ length: 10 }, (_, i) => { const [, y] = pr(v, 0, i * 10); return <path key={i} d={`M -400 ${y} H ${W + 400}`} />; })}</g>
    <g transform={`translate(${v.cx - v.lon0 * v.k} ${v.cy + v.lat0 * v.k}) scale(${v.k})`} strokeLinejoin="round">
      <g transform={`translate(${6 / v.k} ${8 / v.k})`} opacity={0.22}>{Object.values(GEO_ME).map((d, i) => <path key={i} d={d} fill="#2a3a44" />)}</g>
      {Object.entries(GEO_ME).map(([c, d]) => <path key={c} d={d} fill={fill[c] ?? "#e8dcbc"} stroke={INK} strokeWidth={2} vectorEffect="non-scaling-stroke" />)}
    </g>
  </g>
);
const Jet: React.FC<{ x: number; y: number; rot: number; s?: number }> = ({ x, y, rot, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -90 -4 C -60 -14 60 -14 96 -4 C 104 0 104 4 96 8 C 60 14 -60 14 -90 8 Z" fill="#f4f4f0" stroke={INK} strokeWidth={4} />
    <path d="M -10 0 L -40 -70 L -20 -70 L 30 0 Z M -10 6 L -40 76 L -20 76 L 30 6 Z" fill="#d8dce0" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
    <path d="M -84 -2 L -100 -40 L -86 -40 L -64 -2 Z" fill="#1f3f9a" stroke={INK} strokeWidth={3} />
    <path d="M 60 -6 H 86" stroke="#4a6a8a" strokeWidth={4} />
  </g>
);
const S14: React.FC = () => {
  const t = useT();
  const a = cl(14), fly = lin(t, wn(144) - 0.1, wn(147) - 0.1, 0, 1);
  const P = pr(ME, 2.35, 48.86), Tf = pr(ME, 40.41, 21.27), M = pr(ME, 39.83, 21.42);
  const cx = (P[0] + Tf[0]) / 2 + 160, cy = (P[1] + Tf[1]) / 2 - 120;
  const q = (k: number): [number, number] => [(1 - k) * (1 - k) * P[0] + 2 * (1 - k) * k * cx + k * k * Tf[0], (1 - k) * (1 - k) * P[1] + 2 * (1 - k) * k * cy + k * k * Tf[1]];
  const [jx, jy] = q(fly), [nx, ny] = q(Math.min(1, fly + 0.01));
  const ang = (Math.atan2(ny - jy, nx - jx) * 180) / Math.PI;
  const path = Array.from({ length: 41 }, (_, i) => q((i / 40) * fly)).map(([x, y], i) => `${i ? "L" : "M"} ${x} ${y}`).join(" ");
  return (
    <Stage>
      <Cam z={lerp(t, a, cl(15), 0.95, 1.05)} cx={540} cy={960}>
        <MeMap v={ME} fill={{ SA: "#9fd0a8", FR: "#a8c0e8" }} />
        <path d={path} stroke="#c4161c" strokeWidth={8} fill="none" strokeDasharray="22 14" />
        <circle cx={P[0]} cy={P[1]} r={12} fill="#1f3f9a" stroke="#fff" strokeWidth={4} /><Txt x={P[0] + 40} y={P[1] - 26} s={40} fill={INK} stroke="#fff" sw={8}>پاریس</Txt>
        <circle cx={M[0]} cy={M[1]} r={12} fill="#0f6a3a" stroke="#fff" strokeWidth={4} /><Txt x={M[0] - 70} y={M[1] + 14} s={40} fill={INK} stroke="#fff" sw={8}>مکه</Txt>
        <Txt x={pr(ME, 1, 44.6)[0]} y={pr(ME, 1, 44.6)[1]} s={44} fill="#1f3f9a" stroke="#fff" sw={8}>فرانسه</Txt>
        <Txt x={pr(ME, 45, 24.5)[0]} y={pr(ME, 45, 24.5)[1]} s={44} fill="#0f6a3a" stroke="#fff" sw={8}>عربستان</Txt>
        {fly > 0 && fly < 1 && <Jet x={jx} y={jy} rot={ang} s={0.9} />}
        <FrFlag x={P[0] - 60} y={P[1] - 150} w={110} />
        <g transform={`translate(${Tf[0] + 40} ${Tf[1] - 170})`}><SaudiFlag x={0} y={0} w={120} t={t} /></g>
      </Cam>
      <g transform={`translate(0 ${lerp(t, wn(147) - 0.1, wn(147) + 0.4, 700, 0)})`}>
        <rect x={-40} y={1180} width={W + 80} height={800} fill="#14161a" opacity={0.85} />
        {[[250, 0], [540, 1], [830, 2]].map(([x, i]) => <At key={i} x={x} y={1960} h={820} opacity={fade(t, wn(147) + i * 0.12)}><Gign mood="stern" blink={blinkAt(t, i)} /></At>)}
      </g>
      <Label x={540} y={430} k={pop(t, wn(149) - 0.1)} text="GIGN — یگانِ ویژه‌ی فرانسه" s={46} />
      <Txt x={540} y={1300} s={110} fill="#ffcc33" stroke="#000" sw={12} o={fade(t, wn(147))}>{fa(3)}</Txt>
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S15 «اما هنوز یه مشکلی بود؛ غیرِ مُسَلمون‌ها اجازه نداشتن واردِ خانه‌ی خدا بشن؛ پس برای چند روز، مسلمون شدن.» —
// the road into Mecca forks at the famous sign: Muslims straight on, non-Muslims turn off; a guard stops the three;
// then, for a few days, a sheikh, a certificate: «مسلمون شدن».
const S15: React.FC = () => {
  const t = useT();
  const a = cl(15), stopAt = wn(159) - 0.1, conv = wn(165) - 0.15;
  const gx = lerp(t, a, stopAt, -300, 300);
  const wipe = lerp(t, conv, conv + 0.45, 0, 1);
  return (
    <Stage>
      {/* A — the checkpoint */}
      <g transform={`translate(${-wipe * W} 0)`}>
        <Cam z={lerp(t, a, conv, 1.0, 1.1)} cx={540} cy={1200}>
          <BG id="s15d" stops={[[0, "#c8a882"], [0.55, "#e8d0a8"], [1, "#e8d0a8"]]} />
          <path d="M -300 1060 C 100 980 300 1040 540 1000 C 760 960 980 1020 1380 980 V 1100 H -300 Z" fill="#a88a64" />
          <path d="M -300 1100 H 1380 V 2200 H -300 Z" fill="#cfb48a" />
          <path d="M 380 2200 L 520 1100 H 560 L 700 2200 Z" fill="#5a5450" /><path d="M 540 1120 V 2200" stroke="#f4efe2" strokeWidth={8} strokeDasharray="40 40" />
          {/* the sign */}
          <g transform="translate(700 1180)">
            <path d="M -110 0 V 280 M 110 0 V 280" stroke="#5a5a5a" strokeWidth={14} />
            <rect x={-200} y={-250} width={400} height={250} rx={12} fill="#1a5a8a" stroke="#fff" strokeWidth={8} />
            <path d="M -120 -190 H 80 L 80 -210 L 130 -170 L 80 -130 L 80 -150 H -120 Z" fill="#fff" />
            <Txt x={-20} y={-90} s={40} fill="#fff">فقط مسلمانان</Txt>
            <path d="M 120 -54 H -80 L -80 -40 L -130 -64 L -80 -88 L -80 -74 H 120 Z" fill="#ffcc33" />
            <Txt x={40} y={-18} s={28} fill="#ffcc33">غیرِ مسلمانان</Txt>
          </g>
          <At x={480} y={1600} h={760}><Soldier variant="guard" seed={2} rifle={false} mood="stern" wave={lin(t, stopAt - 0.2, stopAt + 0.1, 0, 0.7)} blink={blinkAt(t, 2)} look={-0.6} /></At>
          {[0, 1, 2].map((i) => { const walking = t < stopAt; return <g key={i} transform={`translate(0 ${walking ? bob(t, i * 1.1, 9) : 0})`}><At x={gx - i * 170} y={1660 + i * 10} h={720 - i * 20} rot={walking ? sway(t, i) : 0}><Gign mood={t > stopAt ? "scared" : "stern"} blink={blinkAt(t, i)} /></At></g>; })}
        </Cam>
        <Stamp x={540} y={520} k={pop(t, wn(160) - 0.1)} text="ورود ممنوع" s={66} />
      </g>
      {/* B — the conversion */}
      <g transform={`translate(${(1 - wipe) * W} 0)`}>
        <BG id="s15r" stops={[[0, "#e8dcc4"], [1, "#b8a07a"]]} />
        <path d="M -300 1120 H 1380 V 2200 H -300 Z" fill="#7a2a22" />
        <At x={200} y={1560} h={860}><Imam talk={t > conv + 0.3 && t < wn(169) ? talkAt(t) : 0} blink={blinkAt(t, 1)} look={0.6} /></At>
        {[[560, 0], [760, 1], [960, 2]].map(([x, i]) => <At key={i} x={x} y={1580} h={800}><Gign mood="neutral" blink={blinkAt(t, i + 3)} look={-0.5} /></At>)}
        <g transform={`translate(540 640) scale(${pop(t, wn(169) - 0.1)}) rotate(-4)`}>
          <rect x={-250} y={-150} width={500} height={300} rx={14} fill="#f4ead2" stroke="#c8a040" strokeWidth={10} />
          <Txt x={0} y={-50} s={56} fill={INK}>گواهیِ مسلمانی</Txt>
          {Array.from({ length: 3 }, (_, i) => <path key={i} d={`M -190 ${10 + i * 40} H ${190 - i * 50}`} stroke="#8a7a5a" strokeWidth={7} strokeLinecap="round" />)}
          <circle cx={170} cy={100} r={36} fill="#c4161c" stroke={INK} strokeWidth={4} />
        </g>
        <CalPage x={860} y={380} k={pop(t, wn(167) - 0.1)} day="۳" month="روز" s={0.6} />
      </g>
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S16 «با گاز و انفجار توی زیرزمین‌ها، کم‌کم راه رو باز کردن.» — the corridor: gas canisters bounce in, a grey-green cloud
// rolls, blasts; masked commandos advance and the light opens up.
const S16: React.FC = () => {
  const t = useT();
  const a = cl(16), gas = wn(172) - 0.1, boom = wn(174) - 0.05;
  const adv = lerp(t, wn(177), cl(17), 0, 1);
  return (
    <Stage>
      <SmokeF />
      <Cam z={lerp(t, a, cl(17), 1.0, 1.18)} cx={540} cy={1000} dx={shake(t, boom, 0.5, 14)}>
        <Basement light={0.4 + adv * 0.5} />
        {/* canisters thrown in (arcs), hissing */}
        {[0, 1, 2].map((i) => { const s0 = gas + i * 0.22, k = lin(t, s0, s0 + 0.6, 0, 1); if (t < s0) return null; const x = 1000 - k * (340 + i * 120), y = 1500 - Math.sin(k * Math.PI) * 300 - k * 120 + i * 30; return <g key={i} transform={`translate(${x} ${y}) rotate(${k * 540})`}><rect x={-16} y={-30} width={32} height={60} rx={8} fill="#5a6a3a" stroke={INK} strokeWidth={4} /><rect x={-16} y={-30} width={32} height={12} fill="#c8a040" /></g>; })}
        {/* the gas cloud */}
        <g filter="url(#v25smk)" opacity={fade(t, gas + 0.4, gas + 1.2) * 0.75}>
          {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={300 + rnd(i) * 520 + Math.sin(t + i) * 30} cy={1100 + rnd(i + 3) * 500 - (t - gas) * 30} r={140 + rnd(i + 6) * 120 + (t - gas) * 30} fill="#8a9a7a" />)}
        </g>
        {/* blasts */}
        {[0, 1].map((i) => { const s0 = boom + i * 0.5, k = lin(t, s0, s0 + 0.5, 0, 1); return k > 0 && k < 1 ? <g key={i} transform={`translate(${i ? 640 : 420} ${i ? 980 : 1080})`} opacity={1 - k}><circle r={60 + 260 * k} fill="#ffb04a" opacity={0.6} /><circle r={30 + 140 * k} fill="#fff2c0" /></g> : null; })}
        {/* masked commandos advancing out of the light */}
        {[[360, 0], [700, 1]].map(([x, i]) => { const y = 2000 - adv * 120 - i * 30; return <g key={i} transform={`translate(0 ${t > wn(177) ? runB(t, i, 8) : 0})`}><At x={x + (i ? -1 : 1) * adv * 60} y={y} h={1000 - adv * 160}><Gign mask mood="stern" /></At></g>; })}
      </Cam>
      <Flash t={t} at={boom} d={0.2} color="#ffe2b0" />
      <Label x={540} y={430} k={pop(t, wn(172) - 0.05)} text="گاز" bg="#3a4a2a" fg="#e8f0c8" s={58} rot={-4} />
      <Label x={540} y={570} k={pop(t, wn(174) - 0.05)} text="انفجار" bg="#7a1e0e" fg="#ffe2b0" s={58} rot={3} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S17 «"مهدی" توی درگیری کشته شد.» — Qahtani in the smoke, firing; struck, he falls back; the colour drains away.
const S17: React.FC = () => {
  const t = useT();
  const a = cl(17), hit = wn(185) - 0.1;
  const fall = lerp(t, hit, hit + 0.55, 0, 1);
  const grey = fade(t, hit + 0.2, hit + 0.8);
  return (
    <Stage filter={grey > 0 ? `grayscale(${grey * 0.85})` : undefined}>
      <SmokeF />
      <Cam z={lerp(t, a, cl(18), 1.08, 1.2)} cx={540} cy={1150} dx={shake(t, hit, 0.35, 10)}>
        <BG id="s17b" stops={[[0, "#3a2a22"], [1, "#1a120c"]]} />
        <Riwaq x0={-200} x1={1280} y={1250} h={260} bays={6} />
        <rect x={-300} y={1250} width={W + 600} height={900} fill="#8a8274" />
        <Smoke x={200} y={1350} t={t} s={1.2} c="#2a2420" o={0.55} />
        <Smoke x={860} y={1300} t={t + 1.5} s={1.1} c="#2a2420" o={0.55} />
        <Tracers t={t} x0={1200} y0={1000} x1={620} y1={1150} n={5} on={1 - fall} />
        <At x={360} y={1640} h={860} rot={fall * 80} opacity={1 - fall * 0.2}><Qahtani rifle mood={t > hit ? "scared" : "stern"} blink={blinkAt(t, 2)} /></At>
        {t < hit && <Muzzle x={620} y={1300} t={t} s={0.8} />}
      </Cam>
      <g transform={`translate(540 460) scale(${pop(t, a + 0.05)})`}>
        <rect x={-200} y={-80} width={400} height={130} rx={20} fill="#111" stroke="#ffcc33" strokeWidth={6} />
        <Txt x={0} y={22} s={80} fill="#ffcc33">«مهدی»</Txt>
        <path d={`M -170 -10 L ${-170 + 340 * lin(t, hit + 0.1, hit + 0.45, 0, 1)} -10`} stroke="#c4161c" strokeWidth={14} strokeLinecap="round" />
      </g>
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S18 «بعد از دو هفته، جُهَیمان رو خسته و زخمی، از زیرزمین بیرون کشیدن.» — the calendar runs through fourteen days to
// 4 December; soldiers haul the captured Juhayman up the stairs into the light; press flashes.
const S18: React.FC = () => {
  const t = useT();
  const a = cl(18), days = Math.round(lin(t, a + 0.1, wn(190) + 0.1, 20, 34)), up = lerp(t, wn(196), wn(199) + 0.2, 0, 1);
  const d = days <= 30 ? days : days - 30;
  return (
    <Stage>
      <Cam z={lerp(t, a, cl(19), 1.0, 1.08)} cx={540} cy={1250}>
        <BG id="s18b" stops={[[0, "#c8d8e0"], [0.6, "#e8e0d0"]]} />
        <SaudiBlock x0={-200} x1={1280} y={1180} h={300} bays={6} />
        <rect x={-300} y={1180} width={W + 600} height={1000} fill="#d8d0c0" />
        {/* the stairwell opening in the courtyard floor */}
        <path d="M 260 1500 L 820 1500 L 880 1640 L 200 1640 Z" fill="#14100c" stroke={INK} strokeWidth={6} />
        <g clipPath="url(#s18clip)">
          <defs><clipPath id="s18clip"><rect x={-300} y={0} width={W + 600} height={1600} /></clipPath></defs>
          <g transform={`translate(0 ${(1 - up) * 520})`}>
            <At x={330} y={1630} h={860}><Soldier variant="army" seed={0} rifle={false} mood="stern" wave={0.25} blink={blinkAt(t, 1)} /></At>
            <At x={540} y={1660} h={900}><Juhayman variant="captured" mood="scared" blink={blinkAt(t, 2)} look={0.3} /></At>
            <At x={760} y={1630} h={860}><Soldier variant="guard" seed={1} rifle={false} mood="stern" blink={blinkAt(t, 3)} /></At>
          </g>
        </g>
        <rect x={-300} y={1600} width={W + 600} height={600} fill="#d8d0c0" />
        <path d="M 200 1600 H 880" stroke={INK} strokeWidth={6} />
      </Cam>
      {/* camera flashes */}
      {t > wn(198) && [0, 1, 2].map((i) => (Math.floor(t * 6 + i * 2) % 5 === 0 ? <circle key={i} cx={[120, 960, 220][i]} cy={[1750, 1700, 1820][i]} r={90} fill="#fff" opacity={0.85} /> : null))}
      <CalPage x={540} y={470} k={pop(t, a + 0.05)} day={fa(d)} month={days <= 30 ? "نوامبر" : "دسامبر"} year={fa(1979)} s={0.9} />
      <Label x={540} y={760} k={pop(t, wn(190))} text={`${fa(14)} روز`} s={50} />
      <Label x={540} y={1340} k={pop(t, wn(193) - 0.05)} text="خسته و زخمی" bg="#f4efe2" fg={INK} s={44} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S19 «صدها نفر کشته شده بودن.» — the empty courtyard at dusk; smoke; sandals left behind; the official count.
const S19: React.FC = () => {
  const t = useT();
  const a = cl(19);
  return (
    <Stage filter="saturate(0.6)">
      <SmokeF />
      <Cam z={lerp(t, a, cl(20), 1.12, 1.0)} cx={540} cy={1350}>
        <HaramWide t={t} sky="dusk" crowd={0} lit={0.3} />
        <Smoke x={300} y={1300} t={t} s={1} c="#2a2420" o={0.45} />
        <Smoke x={800} y={1260} t={t + 2} s={0.9} c="#2a2420" o={0.45} />
        {Array.from({ length: 14 }, (_, i) => <g key={i} transform={`translate(${200 + rnd(i) * 680} ${1450 + rnd(i + 5) * 120}) rotate(${rnd(i + 2) * 180})`}><ellipse rx={12} ry={6} fill={i % 3 ? "#5a4030" : "#2a2a2a"} /></g>)}
      </Cam>
      <Counter x={540} y={500} k={pop(t, wn(200) - 0.1)} value="صدها کشته" />
      <Label x={540} y={760} k={pop(t, wn(202))} text={`آمارِ رسمی: ${fa(270)} نفر`} bg="#f4efe2" fg={INK} s={46} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S20 «یه ماه بعد، جُهَیمان و شصت و دو نفر از یاراش، گردن زده شدن.» — 9 January 1980; the map of Saudi Arabia; eight
// cities light up one by one; the count: 63.
const SA_V: V = { lon0: 44, lat0: 24, k: 46, cx: 540, cy: 1020 };
const CITIES: [string, number, number, 1 | -1][] = [["مکه", 39.83, 21.42, -1], ["ریاض", 46.72, 24.71, 1], ["مدینه", 39.61, 24.47, -1], ["دمام", 50.1, 26.43, 1], ["بُرَیده", 43.97, 26.33, 1], ["حائل", 41.69, 27.52, -1], ["ابها", 42.5, 18.22, 1], ["تبوک", 36.57, 28.38, 1]];
const S20: React.FC = () => {
  const t = useT();
  const a = cl(20);
  return (
    <Stage>
      <Cam z={lerp(t, a, cl(21), 1.0, 1.06)} cx={540} cy={1020}>
        <MeMap v={SA_V} fill={{ SA: "#e8d2a0" }} />
        {CITIES.map(([n, lo, la, sd], i) => {
          const [x, y] = pr(SA_V, lo, la), k = pop(t, wn(208) + i * 0.22);
          return k > 0 ? <g key={n} transform={`translate(${x} ${y}) scale(${k})`}><circle r={30} fill="#c4161c" opacity={0.3} /><circle r={13} fill="#c4161c" stroke="#fff" strokeWidth={4} /><Txt x={sd * 70} y={14} s={36} fill={INK} stroke="#fff" sw={8}>{n}</Txt></g> : null;
        })}
      </Cam>
      <CalPage x={540} y={460} k={pop(t, a + 0.05)} day={fa(9)} month="ژانویه" year={fa(1980)} s={0.85} />
      <Counter x={540} y={1300} k={pop(t, wn(210) - 0.1)} value={`${fa(63)} نفر`} label={`در ${fa(8)} شهر`} s={0.8} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S21 «ولی ماجرا تموم نشد.» — the Kaaba at night; storm clouds roll over; lightning.
const S21: React.FC = () => {
  const t = useT();
  const a = cl(21), bolt = wn(221) - 0.05;
  return (
    <Stage>
      <SmokeF />
      <Cam z={lerp(t, a, cl(22), 1.0, 1.15)} cx={540} cy={1400}>
        <HaramWide t={t} sky="night" crowd={0.5} lit={0.6} />
        <g filter="url(#v25smk)">{Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx={rnd(i) * 1300 - 100 + (t - a) * 60} cy={250 + rnd(i + 4) * 500} rx={280} ry={110} fill="#0a0c18" opacity={0.85} />)}</g>
        {t > bolt && t < bolt + 0.25 && <path d="M 820 100 L 760 380 L 820 380 L 740 700" stroke="#e8f0ff" strokeWidth={10} fill="none" strokeLinejoin="round" />}
      </Cam>
      <Flash t={t} at={bolt} d={0.25} color="#dfe8ff" />
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S22 «سینماها بسته شد، و قدرتِ روحانی‌ها چند برابر شد.» — a 1970s cinema: its lights die and the shutter rolls down;
// then a bar of the clerics' power shoots up beside Ibn Baz.
const S22: React.FC = () => {
  const t = useT();
  const a = cl(22), shut = lerp(t, wn(223), wn(225), 0, 1), sw = wn(226) - 0.1;
  const bar = lerp(t, wn(229) - 0.2, wn(231), 0.2, 1);
  const wipe = lerp(t, sw, sw + 0.4, 0, 1);
  return (
    <Stage>
      <g transform={`translate(${-wipe * W} 0)`}>
        <Cam z={lerp(t, a, sw, 1.0, 1.08)} cx={540} cy={1100}>
          <BG id="s22n" stops={[[0, "#14182a"], [1, "#2a2a3a"]]} />
          <rect x={140} y={500} width={800} height={1000} fill="#6a5a7a" stroke={INK} strokeWidth={8} />
          <rect x={100} y={600} width={880} height={170} fill="#1a1a1a" stroke={INK} strokeWidth={6} />
          {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={130 + i * 39} cy={620} r={8} fill={shut < 0.3 ? "#ffd86a" : "#4a4a3a"} />)}
          <Txt x={540} y={725} s={92} fill={shut < 0.3 ? "#ffd86a" : "#5a5a4a"}>سینما</Txt>
          <rect x={220} y={840} width={260} height={360} fill="#c84a3a" stroke={INK} strokeWidth={5} /><rect x={600} y={840} width={260} height={360} fill="#3a6a9a" stroke={INK} strokeWidth={5} />
          <rect x={300} y={1240} width={480} height={260} fill="#ffd88a" opacity={1 - shut * 0.6} />
          {/* the shutter */}
          <rect x={300} y={1240} width={480} height={260 * shut} fill="#8a8a86" stroke={INK} strokeWidth={5} />
          {Array.from({ length: Math.floor(shut * 12) }, (_, i) => <path key={i} d={`M 300 ${1260 + i * 21} H 780`} stroke="#5a5a56" strokeWidth={4} />)}
          <rect x={-300} y={1500} width={W + 600} height={700} fill="#3a3a42" />
        </Cam>
        <Stamp x={540} y={1060} k={pop(t, wn(224))} text="بسته شد" s={84} />
      </g>
      <g transform={`translate(${(1 - wipe) * W} 0)`}>
        <BG id="s22p" stops={[[0, "#e8dcc4"], [1, "#c8b48e"]]} />
        <At x={330} y={1580} h={900 + bar * 120}><IbnBaz talk={0} /></At>
        <g transform="translate(760 1560)">
          <rect x={-90} y={-800 * bar} width={180} height={800 * bar} fill="#0f6a3a" stroke={INK} strokeWidth={6} />
          <rect x={-90} y={-200} width={180} height={200} fill="#5a8a6a" opacity={0.5} />
          <Txt x={0} y={-800 * bar - 30} s={70} fill="#0f6a3a" stroke="#fff" sw={10}>{`×${fa(Math.max(1, Math.round(bar * 4)))}`}</Txt>
        </g>
        <Label x={540} y={460} k={pop(t, wn(227) - 0.05)} text="قدرتِ روحانیون" s={56} />
      </g>
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S23 «به نظرِ شما، کلِ این کار یه بازی نبود، که قدرتِ خودشون رو بیشتر کنن؟» — a chessboard: a king marked «حکومت», a
// bishop marked «روحانیون»; the pawn «جهیمان» is knocked over; a hand slides the bishop forward; the question mark.
const Piece: React.FC<{ x: number; y: number; kind: "king" | "bishop" | "pawn"; c: string; s?: number; rot?: number }> = ({ x, y, kind, c, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={80} ry={22} fill={c} stroke={INK} strokeWidth={5} />
    <path d="M -64 -6 L -50 -40 H 50 L 64 -6 Z" fill={c} stroke={INK} strokeWidth={5} />
    {kind === "pawn" && <><path d="M -26 -40 L -18 -120 H 18 L 26 -40 Z" fill={c} stroke={INK} strokeWidth={5} /><circle cx={0} cy={-150} r={40} fill={c} stroke={INK} strokeWidth={5} /></>}
    {kind === "bishop" && <><path d="M -32 -40 L -22 -170 H 22 L 32 -40 Z" fill={c} stroke={INK} strokeWidth={5} /><path d="M 0 -300 C -50 -260 -50 -200 0 -170 C 50 -200 50 -260 0 -300 Z" fill={c} stroke={INK} strokeWidth={5} /><path d="M -12 -250 L 12 -226" stroke={INK} strokeWidth={5} /><circle cx={0} cy={-312} r={12} fill={c} stroke={INK} strokeWidth={4} /></>}
    {kind === "king" && <><path d="M -36 -40 L -26 -220 H 26 L 36 -40 Z" fill={c} stroke={INK} strokeWidth={5} /><path d="M -50 -220 H 50 L 40 -270 H -40 Z" fill={c} stroke={INK} strokeWidth={5} /><path d="M 0 -270 V -340 M -24 -310 H 24" stroke={INK} strokeWidth={14} strokeLinecap="round" /><path d="M 0 -270 V -340 M -24 -310 H 24" stroke={c} strokeWidth={7} strokeLinecap="round" /></>}
  </g>
);
const S23: React.FC = () => {
  const t = useT();
  const a = cl(23), knock = lerp(t, wn(238) - 0.1, wn(239) + 0.1, 0, 1), slide = lerp(t, wn(242) - 0.1, wn(245), 0, 1);
  return (
    <Stage>
      <Cam z={lerp(t, a, T0, 1.0, 1.1)} cx={540} cy={1250}>
        <BG id="s23b" stops={[[0, "#1a1410"], [1, "#2a1e14"]]} />
        <Glow x={540} y={1200} r={700} id="s23g" c="#ffd8a0" o={0.3} />
        {/* the board in perspective */}
        {Array.from({ length: 6 }, (_, r) => Array.from({ length: 6 }, (_, c) => {
          const y0 = 980 + r * 110 + r * r * 8, y1 = 980 + (r + 1) * 110 + (r + 1) * (r + 1) * 8;
          const w0 = 640 + r * 120, w1 = 640 + (r + 1) * 120;
          const xa = 540 - w0 / 2 + (c * w0) / 6, xb = 540 - w0 / 2 + ((c + 1) * w0) / 6, xc = 540 - w1 / 2 + ((c + 1) * w1) / 6, xd = 540 - w1 / 2 + (c * w1) / 6;
          return <path key={`${r}-${c}`} d={`M ${xa} ${y0} L ${xb} ${y0} L ${xc} ${y1} L ${xd} ${y1} Z`} fill={(r + c) % 2 ? "#3a2a1a" : "#e8d8b8"} stroke="#1a120a" strokeWidth={2} />;
        }))}
        <Piece x={300} y={1260} kind="king" c="#f2eee4" s={1.0} />
        <Piece x={lerp(t, wn(242) - 0.1, wn(245), 760, 600)} y={lerp(t, wn(242) - 0.1, wn(245), 1250, 1480)} kind="bishop" c="#1e1a16" s={1.05 + slide * 0.1} />
        <Piece x={560} y={1360 + knock * 40} kind="pawn" c="#c84a3a" s={0.9} rot={knock * 88} />
        <Txt x={300} y={1340} s={46} fill="#f4efe2" stroke="#000" sw={8} o={fade(t, a + 0.3)}>حکومت</Txt>
        <Txt x={lerp(t, wn(242) - 0.1, wn(245), 760, 600)} y={lerp(t, wn(242) - 0.1, wn(245), 870, 1100)} s={46} fill="#ffcc33" stroke="#000" sw={8} o={fade(t, a + 0.5)}>روحانیون</Txt>
        <Txt x={560 + knock * 120} y={1180 + knock * 220} s={40} fill="#ffb0a0" stroke="#000" sw={8} o={fade(t, a + 0.7)}>جُهَیمان</Txt>
      </Cam>
      <QMark x={540} y={420} k={pop(t, wn(239) - 0.05)} t={t} s={1.1} />
      <Label x={540} y={680} k={pop(t, wn(240))} text="نظرت رو کامنت کن 👇" s={46} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── outro: MajaraStory + follow (Instagram), the same end card as the earlier videos; the Kaaba at dawn on the card
const SOut: React.FC = () => {
  const t = useT();
  const t0 = T0;
  const press = t > t0 + 2.5 && t < t0 + 2.8;
  const done = t > t0 + 2.65;
  const tapX = lerp(t, t0 + 2.0, t0 + 2.5, 820, 600), tapY = lerp(t, t0 + 2.0, t0 + 2.5, 1560, 1430);
  const rise = (d: number) => lerp(t, t0 + d, t0 + d + 0.45, 120, 0);
  const op = (d: number) => fade(t, t0 + d, t0 + d + 0.3);
  return (
    <Stage>
      <defs>
        <linearGradient id="o25Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b1524" /><stop offset="1" stopColor="#0f0c14" /></linearGradient>
        <linearGradient id="o25Btn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f58529" /><stop offset="0.5" stopColor="#dd2a7b" /><stop offset="1" stopColor="#8134af" /></linearGradient>
        <linearGradient id="o25Fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c0808" stopOpacity="0" /><stop offset="1" stopColor="#0c0808" stopOpacity="1" /></linearGradient>
        <clipPath id="o25Clip"><rect x={0} y={0} width={W} height={1320} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#o25Bg)" />
      <ellipse cx={540} cy={1000} rx={560} ry={380} fill="#2a2136" opacity={lerp(t, t0, t0 + 0.5, 0, 0.7)} />
      <g transform={`translate(540 360) scale(${pop(t, t0 + 0.05, 0.45)})`}><MajaraLogo s={0.36} /></g>
      <text x={540} y={590} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={58} letterSpacing={1} fill="#F4EAD5" opacity={lerp(t, t0 + 0.2, t0 + 0.6, 0, 1)}>MajaraStory</text>
      <g clipPath="url(#o25Clip)">
        <g opacity={op(0.45)} transform={`translate(0 ${rise(0.45)})`}>
          <Minaret x={190} y={1330} h={620} lit={1} /><Minaret x={890} y={1330} h={620} lit={1} />
          <Glow x={540} y={1100} r={360} id="o25g" c="#ffe2b0" o={0.35} />
          <Kaaba x={520} y={1250} s={1.7} detail={1} id="kbOut" />
        </g>
        <rect x={0} y={1180} width={W} height={140} fill="url(#o25Fade)" />
      </g>
      <rect x={0} y={1320} width={W} height={600} fill="#0c0808" />
      <Txt x={540} y={1400} s={42} fill="#d8c8c0" o={lerp(t, t0 + 1.1, t0 + 1.5, 0, 1)}>داستان‌های واقعی تاریخ</Txt>
      <g transform={`translate(540 1500) scale(${pop(t, t0 + 1.4) * (press ? 0.92 : 1)})`}>
        <rect x={-200} y={-48} width={400} height={96} rx={48} fill={done ? "#3a3445" : "url(#o25Btn)"} />
        <Txt x={0} y={16} s={44} fill="#fff">{done ? "فالو شد" : "فالو کنید"}</Txt>
      </g>
      {t > t0 + 2.0 && t < t0 + 4.5 && (
        <g transform={`translate(${tapX} ${tapY})`}>
          {press && <circle r={38} fill="#fff" opacity={0.35} />}
          <path d="M 0 0 L 34 70 L 12 62 L 2 88 L -10 83 L 0 57 L -22 62 Z" fill="#fff" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        </g>
      )}
    </Stage>
  );
};

const SCENE_LIST: React.FC[] = [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23];
const SCENES: [number, number, React.FC][] = [
  ...SCENE_LIST.map((C, k): [number, number, React.FC] => [cl(k), k + 1 < SCENE_LIST.length ? cl(k + 1) : T0, C]),
  [T0, V25_FRAMES / FPS, SOut],
];

// ── captions (same look as the earlier videos): 1–3 words, the longest word in gold; spoken numbers shown as digits
type Chunk = { a: number; b: number; words: string[]; key: number };
const MERGE: [number, number, string][] = [[15, 15, "۲۰"], [17, 23, "۱۹۷۹،"], [31, 32, "۱۰۰ هزار"], [210, 212, "۶۲"]];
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
    if (/[،.:»؟!؛…]$/.test(w[2]) || cur.length >= 3 || w[1] - cur[0][0] > 1.1) flush();
  }
  flush();
  return out.map((c, i) => ({ ...c, a: Math.max(0, c.a - 0.05), b: i + 1 < out.length ? Math.min(out[i + 1].a - 0.05, c.b + 1.2) : c.b + 0.6 }));
};
// the hook line is written at the top, so the captions start with line 2
const CHUNKS = mkChunks(merge(WORDS.slice(0, NAR_END)).filter((w) => w[0] >= WORDS[LINES[1]][0] - 0.01));
const show = (w: string) => w.replace(/[«»]/g, "").replace(/[ً-ْ]/g, "");
const Captions: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  if (t >= T0) return null;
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

export const V25: React.FC<{ withAudio: boolean }> = ({ withAudio }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => <Sequence key={i} from={fr(a)} durationInFrames={Math.max(1, fr(b) - fr(a))}><SceneStart.Provider value={fr(a) / FPS}><C /></SceneStart.Provider></Sequence>)}
    <Captions />
    {withAudio && <Audio src={staticFile("vo-gm/narration-insta.mp3")} />}
  </AbsoluteFill>
);
export const _v25 = { we, Mic, Pilgrim };
