import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { Anchor, Civil, Erdogan, Father, Judge, Simit } from "../characters/ErdoganCast";
import { TRFlag } from "../characters/AtaturkCast";
import { Crowd } from "../v07/props";
import { BallotBox } from "../v13/props";
import { CellBars, Door, Podium } from "../v16/props";
import { At, Badge, Bubble, Counter, Crop, Flash, NameCard, NamePlate, Rays, Stage, Stamp, Stars, Txt, Vignette, XMark, YearCard, shake } from "../v17/Video";
import { AUDIO_LEN, LINES, WORDS } from "./words";

// Video 20 — Erdoğan: from selling sesame bread in Kasımpaşa to twenty-plus years in power.
// Persian narration (Peyman). 1080x1920, 30 fps. Rendered without an ending; the ready-made endings in
// videos/endings/ are joined on afterwards (Instagram: follow; YouTube: subscribe). No sponsor.
// Word i starts at WORDS[i][0]; LINES[k] = first word of line k. Vehicles face +x.
const W = 1080, H = 1920, FPS = 30;
const INK = "#1d1512";
export const V20_FRAMES = Math.round((AUDIO_LEN + 0.35) * FPS);
const END = V20_FRAMES / FPS;
const fr = (t: number) => Math.round(t * FPS);
const wn = (i: number) => WORDS[i][0];
const cutN = (n: number) => (n === 0 ? 0 : Math.max(WORDS[n - 1][1] + 0.05, WORDS[n][0] - 0.03));
const cl = (k: number) => cutN(LINES[k]);
const SceneStart = React.createContext(0);
const useT = () => React.useContext(SceneStart) + useCurrentFrame() / FPS;
const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
const lin = (t: number, a: number, b: number, v0: number, v1: number) => interpolate(t, [a, Math.max(b, a + 0.05)], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
const lerp = (t: number, a: number, b: number, v0: number, v1: number) => v0 + (v1 - v0) * ease(lin(t, a, b, 0, 1));
const pop = (t: number, a: number, d = 0.35) => { const x = lin(t, a, a + d, 0, 1); const c = 1.8; return x <= 0 ? 0 : 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const fade = (t: number, a: number, b: number) => lin(t, a, b, 0, 1);
const blinkAt = (t: number, seed = 0) => { const k = (t * 30 + seed * 37) % 110; return k < 5 ? 1 - Math.abs(k - 2.5) / 2.5 : 0; };
const talkAt = (t: number) => ((Math.sin(t * 19) + 1) / 2) * (0.6 + 0.4 * Math.sin(t * 7.3));
const talking = (t: number, a: number, b: number) => (t > a && t < b ? talkAt(t) : 0);
const lineEnd = (k: number) => (k + 1 < LINES.length ? WORDS[LINES[k + 1] - 1][1] : WORDS[WORDS.length - 1][1]);

// ── scenery ─────────────────────────────────────────────────────────────────────────────────────────────────────
const Grad: React.FC<{ id: string; c: string[]; x2?: number; y2?: number }> = ({ id, c, x2 = 0, y2 = 1 }) => (
  <defs><linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>{c.map((col, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={col} />)}</linearGradient></defs>
);
const Bg: React.FC<{ id: string; c: string[] }> = ({ id, c }) => <g><Grad id={id} c={c} /><rect x={-200} y={-200} width={W + 400} height={H + 400} fill={`url(#${id})`} /></g>;
const TopScrim: React.FC<{ o?: number; h?: number }> = ({ o = 0.55, h = 620 }) => (
  <g><Grad id={`ts${h}`} c={["#000", "rgba(0,0,0,0)"]} /><rect x={0} y={0} width={W} height={h} fill={`url(#ts${h})`} opacity={o} /></g>
);
// a slim minaret with a pointed cap and a balcony
const Minaret: React.FC<{ x: number; y: number; h: number; c: string }> = ({ x, y, h, c }) => (
  <g>
    <rect x={x - 9} y={y - h} width={18} height={h} fill={c} />
    <rect x={x - 15} y={y - h * 0.72} width={30} height={9} fill={c} />
    <rect x={x - 13} y={y - h * 0.45} width={26} height={8} fill={c} />
    <path d={`M ${x - 10} ${y - h} L ${x} ${y - h - 70} L ${x + 10} ${y - h} Z`} fill={c} />
  </g>
);
// a big Ottoman mosque silhouette: a central dome stepping down into half domes, four minarets
const BigMosque: React.FC<{ x: number; y: number; s?: number; c: string }> = ({ x, y, s = 1, c }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-230} y={-120} width={460} height={120} fill={c} />
    {[-170, 170].map((dx) => <path key={dx} d={`M ${dx - 70} -120 A 70 60 0 0 1 ${dx + 70} -120 Z`} fill={c} />)}
    {[-95, 95].map((dx) => <path key={dx} d={`M ${dx - 80} -150 A 80 70 0 0 1 ${dx + 80} -150 Z`} fill={c} />)}
    <rect x={-170} y={-152} width={340} height={34} fill={c} />
    <path d="M -130 -180 A 130 120 0 0 1 130 -180 Z" fill={c} />
    <rect x={-130} y={-184} width={260} height={10} fill={c} />
    <path d="M 0 -300 V -350" stroke={c} strokeWidth={6} />
    {[-280, -250, 250, 280].map((dx, i) => <Minaret key={dx} x={dx} y={0} h={i === 1 || i === 2 ? 300 : 360} c={c} />)}
  </g>
);
// Istanbul skyline: mosques, a tower, roofs
const Istanbul: React.FC<{ y: number; c: string; lit?: number }> = ({ y, c, lit = 0 }) => (
  <g>
    <path d={`M -50 ${y - 40} Q 200 ${y - 110} 460 ${y - 70} T 1130 ${y - 80} V ${y + 10} H -50 Z`} fill={c} opacity={0.75} />
    <BigMosque x={300} y={y - 30} s={0.85} c={c} />
    <BigMosque x={850} y={y - 20} s={0.6} c={c} />
    {/* Galata-like round tower with a cone */}
    <rect x={580} y={y - 260} width={60} height={240} fill={c} /><path d={`M 570 ${y - 260} L 610 ${y - 350} L 650 ${y - 260} Z`} fill={c} />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-30 + i * 95} y={y - 60 - ((i * 37) % 50)} width={80} height={80 + ((i * 37) % 50)} fill={c} />)}
    {lit > 0 && Array.from({ length: 30 }, (_, i) => <rect key={i} x={(i * 37) % 1080} y={y - 10 - ((i * 23) % 80)} width={10} height={14} fill="#ffd27a" opacity={lit * ((i % 3) ? 0.9 : 0.4)} />)}
  </g>
);
const Sea: React.FC<{ y: number; t: number; c?: string; c2?: string; night?: boolean }> = ({ y, t, c = "#3f84ad", c2 = "#2a6a92", night }) => (
  <g>
    <Grad id={`sea${y}${night ? "n" : ""}`} c={[night ? "#16253a" : c, night ? "#0a1422" : c2]} />
    <rect x={-200} y={y} width={W + 400} height={H - y + 300} fill={`url(#sea${y}${night ? "n" : ""})`} />
    {Array.from({ length: 22 }, (_, i) => {
      const row = i % 5, x = ((i * 173 + t * (14 + row * 5)) % 1300) - 110, yy = y + 24 + row * row * 20 + (i % 3) * 8;
      return <path key={i} d={`M ${x} ${yy} q ${18 + row * 6} -${5 + row} ${36 + row * 12} 0`} stroke={night ? "#4a6a8a" : "#d8ecf6"} strokeWidth={3 + row * 0.6} fill="none" opacity={0.5} />;
    })}
  </g>
);
// a narrow old street: house fronts and cobbles
const OldStreet: React.FC<{ t: number }> = () => (
  <g>
    {Array.from({ length: 6 }, (_, i) => {
      const x = -60 + i * 200, h = 520 + ((i * 97) % 200), col = ["#d8b890", "#c89a78", "#e2c8a0", "#b89a80"][i % 4];
      return (
        <g key={i}>
          <rect x={x} y={1420 - h} width={200} height={h} fill={col} stroke={INK} strokeWidth={5} />
          <rect x={x - 10} y={1420 - h - 18} width={220} height={22} fill="#8a4a2a" stroke={INK} strokeWidth={4} />
          {[0, 1].map((r) => <g key={r}><rect x={x + 30} y={1420 - h + 60 + r * 170} width={56} height={90} fill="#4a3a2a" stroke={INK} strokeWidth={3} /><rect x={x + 114} y={1420 - h + 60 + r * 170} width={56} height={90} fill="#4a3a2a" stroke={INK} strokeWidth={3} /></g>)}
          {/* an overhanging wooden bay window */}
          {i % 2 === 0 && <rect x={x + 20} y={1420 - h + 30} width={160} height={120} fill="#9a6a3a" stroke={INK} strokeWidth={4} />}
        </g>
      );
    })}
    <rect x={-100} y={1410} width={W + 200} height={600} fill="#9a8e80" />
    {Array.from({ length: 40 }, (_, i) => <ellipse key={i} cx={(i * 113) % 1140} cy={1440 + ((i * 47) % 420)} rx={34} ry={12} fill="#8a7e70" stroke={INK} strokeWidth={2} opacity={0.7} />)}
  </g>
);
// a modern tank, barrel forward (+x)
const ModernTank: React.FC<{ x: number; y: number; s?: number; t?: number; c?: string }> = ({ x, y, s = 1, t = 0, c = "#5a6340" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -210 -10 Q -224 -60 -190 -70 L 190 -70 Q 226 -60 214 -10 Q 204 24 170 28 L -170 28 Q -200 24 -210 -10 Z" fill="#2e3222" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {Array.from({ length: 7 }, (_, i) => <g key={i} transform={`translate(${-156 + i * 52} -16) rotate(${t * 200})`}><circle r={22} fill="#3e4230" stroke={INK} strokeWidth={4} /><path d="M -14 0 H 14 M 0 -14 V 14" stroke={INK} strokeWidth={3} /></g>)}
    <path d="M -220 -70 L 224 -70 L 200 -110 L -200 -110 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -110 -110 L -90 -176 L 110 -176 L 140 -110 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <rect x={130} y={-158} width={270} height={18} rx={6} fill={c} stroke={INK} strokeWidth={5} />
    <rect x={380} y={-164} width={30} height={30} rx={6} fill="#4a5034" stroke={INK} strokeWidth={4} />
    <rect x={-60} y={-200} width={60} height={26} rx={6} fill="#4a5034" stroke={INK} strokeWidth={4} />
  </g>
);
// the suspension bridge over the Bosphorus (deck at y)
const Bridge: React.FC<{ y: number; night?: boolean; lit?: number }> = ({ y, night, lit = 0 }) => {
  const c = night ? "#2a3448" : "#8a9aa8";
  return (
    <g>
      {[160, 920].map((x) => <g key={x}><rect x={x - 22} y={y - 520} width={18} height={560} fill={c} stroke={INK} strokeWidth={4} /><rect x={x + 4} y={y - 520} width={18} height={560} fill={c} stroke={INK} strokeWidth={4} /><rect x={x - 26} y={y - 400} width={52} height={16} fill={c} stroke={INK} strokeWidth={3} /></g>)}
      <path d={`M -200 ${y - 300} Q 20 ${y - 60} 160 ${y - 520} Q 540 ${y - 10} 920 ${y - 520} Q 1060 ${y - 60} 1280 ${y - 300}`} fill="none" stroke={night ? "#e8e0c8" : "#c4161c"} strokeWidth={8} />
      {Array.from({ length: 26 }, (_, i) => { const x = 180 + i * 28.5, u = (x - 160) / 760, cy = y - 520 + 4 * 510 * u * (1 - u) * 1; return <path key={i} d={`M ${x} ${Math.min(y - 30, cy)} V ${y - 24}`} stroke={night ? "#8a96a8" : "#9a3a3a"} strokeWidth={2.5} />; })}
      <rect x={-200} y={y - 30} width={W + 400} height={44} fill={night ? "#3a4458" : "#9aa8b4"} stroke={INK} strokeWidth={5} />
      {lit > 0 && Array.from({ length: 22 }, (_, i) => <circle key={i} cx={-20 + i * 54} cy={y - 34} r={6} fill="#ffe08a" opacity={lit} />)}
      {night && [160, 920].map((x) => <circle key={x} cx={x} cy={y - 526} r={8} fill="#ff4a3a" opacity={0.9} />)}
    </g>
  );
};
// a lit bulb (the new party's emblem)
const Bulb: React.FC<{ x: number; y: number; s?: number; on: number; t?: number }> = ({ x, y, s = 1, on, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {on > 0 && <g opacity={on}>
      <circle r={240} fill="#ffe28a" opacity={0.18 + 0.04 * Math.sin(t * 6)} />
      {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return <path key={i} d={`M ${Math.cos(a) * 150} ${Math.sin(a) * 150 - 20} L ${Math.cos(a) * 210} ${Math.sin(a) * 210 - 20}`} stroke="#ffd23a" strokeWidth={12} strokeLinecap="round" />; })}
    </g>}
    <path d="M -90 -30 C -90 -110 90 -110 90 -30 C 90 20 50 40 46 90 H -46 C -50 40 -90 20 -90 -30 Z" fill={on > 0.5 ? "#ffe066" : "#e8e4d8"} stroke={INK} strokeWidth={7} />
    <path d="M -24 70 L -24 20 L 0 40 L 24 20 L 24 70" fill="none" stroke={on > 0.5 ? "#c88a1a" : "#8a8a8a"} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-50} y={90} width={100} height={22} rx={6} fill="#9a9aa0" stroke={INK} strokeWidth={5} />
    <rect x={-44} y={112} width={88} height={22} rx={6} fill="#7a7a80" stroke={INK} strokeWidth={5} />
    <path d="M -24 134 H 24 L 10 156 H -10 Z" fill="#4a4a50" stroke={INK} strokeWidth={4} />
  </g>
);
// a smartphone showing Erdoğan on a video call
const CallPhone: React.FC<{ x: number; y: number; s?: number; rot?: number; t?: number }> = ({ x, y, s = 1, rot = 0, t = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-120} y={-230} width={240} height={460} rx={34} fill="#141418" stroke={INK} strokeWidth={7} />
    <rect x={-104} y={-200} width={208} height={400} rx={14} fill="#2a3a4a" />
    <Crop x={-104} y={-200} w={208} h={400} vy={60} vh={620}><Erdogan variant="casual" mood="stern" talk={talkAt(t) * 0.8} blink={blinkAt(t, 4)} /></Crop>
    <rect x={-30} y={-220} width={60} height={10} rx={5} fill="#3a3a40" />
    <circle cx={0} cy={168} r={22} fill="#e2372b" stroke="#fff" strokeWidth={3} />
  </g>
);
// a TV studio screen frame
const TVFrame: React.FC<{ x: number; y: number; w: number; h: number; id: string; children: React.ReactNode }> = ({ x, y, w, h, id, children }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-26} y={-26} width={w + 52} height={h + 52} rx={22} fill="#1a1a1e" stroke={INK} strokeWidth={8} />
    <defs><clipPath id={id}><rect width={w} height={h} rx={8} /></clipPath></defs>
    <g clipPath={`url(#${id})`}>{children}</g>
    {Array.from({ length: Math.floor(h / 8) }, (_, i) => <path key={i} d={`M 0 ${i * 8} H ${w}`} stroke="#000" strokeWidth={1.5} opacity={0.08} />)}
    <rect width={w} height={h} rx={8} fill="none" stroke={INK} strokeWidth={5} />
    <path d={`M ${w / 2 - 60} ${h + 26} L ${w / 2 - 90} ${h + 110} M ${w / 2 + 60} ${h + 26} L ${w / 2 + 90} ${h + 110}`} stroke={INK} strokeWidth={12} strokeLinecap="round" />
  </g>
);
const LiveTag: React.FC<{ x: number; y: number; t: number; k?: number }> = ({ x, y, t, k = 1 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-90} y={-36} width={180} height={64} rx={10} fill="#c4161c" stroke={INK} strokeWidth={4} />
    <circle cx={-54} cy={-4} r={11} fill="#fff" opacity={0.5 + 0.5 * Math.sin(t * 8)} />
    <Txt x={16} y={12} s={40} fill="#fff">زنده</Txt>
  </g>
) : null;
const Candle: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={-110} r={50} fill="#ffcf6a" opacity={0.18} />
    <rect x={-18} y={-80} width={36} height={80} rx={6} fill="#f4ecd8" stroke={INK} strokeWidth={4} />
    <path d={`M 0 ${-128 + Math.sin(t * 9 + x) * 3} C 14 -108 12 -92 0 -86 C -12 -92 -14 -108 0 ${-128 + Math.sin(t * 9 + x) * 3} Z`} fill="#ffb02a" stroke="#c86a1a" strokeWidth={2} />
  </g>
);
const Carnation: React.FC<{ x: number; y: number; rot?: number }> = ({ x, y, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <path d="M 0 0 L 0 -120" stroke="#3a7a32" strokeWidth={6} />
    {Array.from({ length: 7 }, (_, i) => <circle key={i} cx={Math.cos(i) * 14} cy={-130 + Math.sin(i) * 12} r={14} fill="#d4161c" stroke={INK} strokeWidth={2} />)}
  </g>
);
const Gavel: React.FC<{ x: number; y: number; rot?: number; s?: number }> = ({ x, y, rot = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-8} y={-10} width={16} height={150} rx={6} fill="#8a5a30" stroke={INK} strokeWidth={4} />
    <rect x={-60} y={-50} width={120} height={50} rx={12} fill="#6a3e1e" stroke={INK} strokeWidth={5} />
  </g>
);
const Calendar: React.FC<{ x: number; y: number; k: number; text: string }> = ({ x, y, k, text }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-150} y={-160} width={300} height={320} rx={20} fill="#f4efe2" stroke={INK} strokeWidth={7} />
    <rect x={-150} y={-160} width={300} height={80} rx={20} fill="#c4161c" stroke={INK} strokeWidth={7} />
    {[-80, 0, 80].map((dx) => <circle key={dx} cx={dx} cy={-160} r={12} fill="#555" stroke={INK} strokeWidth={3} />)}
    <Txt x={0} y={70} s={120} fill={INK}>{text}</Txt>
  </g>
) : null;
// a ballot paper with a tick
const Ballot: React.FC<{ x: number; y: number; rot?: number; s?: number; text?: string }> = ({ x, y, rot = 0, s = 1, text = "بله" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-90} y={-120} width={180} height={240} rx={8} fill="#fbf8f0" stroke={INK} strokeWidth={5} />
    <Txt x={0} y={-40} s={56} fill={INK}>{text}</Txt>
    <rect x={-40} y={10} width={80} height={80} fill="none" stroke={INK} strokeWidth={5} />
    <path d="M -26 50 L -6 72 L 34 20" fill="none" stroke="#1f8a3a" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
const Flag: React.FC<{ x: number; y: number; w: number; t: number; pole?: boolean }> = ({ x, y, w, t, pole = true }) => <g transform={`translate(${x} ${y})`}><TRFlag w={w} t={t} pole={pole} /></g>;
const Quote: React.FC<{ x: number; y: number; k: number; lines: [string, number][] ; t: number }> = ({ x, y, k, lines, t }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-470} y={-110} width={940} height={lines.length * 110 + 100} rx={20} fill="#f4efe2" stroke={INK} strokeWidth={7} />
    <Txt x={-400} y={-10} s={120} fill="#c4161c">«</Txt>
    {lines.map(([s, a], i) => <Txt key={i} x={0} y={30 + i * 110} s={62} fill={INK} o={fade(t, a, a + 0.3)}>{s}</Txt>)}
  </g>
) : null;
// the split frame used in the hook and the last line: the boy with the bread tray / the president
const Split: React.FC<{ t: number; a: number; title?: boolean; dy?: number }> = ({ t, a, title, dy = 0 }) => {
  const sw = lerp(t, a, a + 0.6, 0, 1);
  return (
    <g>
      <Bg id="spl" c={["#2a1d16", "#140e0b"]} />
      <defs><clipPath id="splL"><path d="M -10 -10 L 600 -10 L 480 1940 L -10 1940 Z" /></clipPath><clipPath id="splR"><path d="M 600 -10 L 1090 -10 L 1090 1940 L 480 1940 Z" /></clipPath></defs>
      <g clipPath="url(#splL)">
        <rect width={W} height={H} fill="#c89a62" />
        <OldStreet t={t} />
        <rect width={W} height={H} fill="#5a3a1a" opacity={0.25} />
        <g transform={`translate(${lerp(t, a, a + 0.6, -260, 0)} 0)`}><At x={280} y={1440 + dy} h={980}><Erdogan variant="boy" tray mood="smile" blink={blinkAt(t, 1)} /></At></g>
      </g>
      <g clipPath="url(#splR)">
        <Bg id="splR2" c={["#7a1018", "#2a060a"]} />
        <Rays x={800} y={760} t={t} c="#ffd27a" o={0.16} />
        <Flag x={640} y={560 + dy} w={380} t={t} pole={false} />
        <g transform={`translate(${lerp(t, a, a + 0.6, 300, 0)} 0)`}><At x={810} y={1460 + dy} h={1020}><Erdogan variant="old" mood="stern" blink={blinkAt(t, 3)} /></At></g>
      </g>
      <path d="M 600 -10 L 480 1940" stroke="#ffcc33" strokeWidth={12} opacity={sw} />
      {title && <TopScrim o={0.75} h={640} />}
    </g>
  );
};

// ── detail pieces ───────────────────────────────────────────────────────────────────────────────────────────────
const Gull: React.FC<{ x: number; y: number; t: number; s?: number; seed?: number; c?: string }> = ({ x, y, t, s = 1, seed = 0, c = "#f4f4f0" }) => {
  const f = Math.sin(t * 9 + seed) * 16;
  return <path transform={`translate(${x} ${y}) scale(${s})`} d={`M -40 ${-f} Q -20 ${-12 - f * 0.4} 0 0 Q 20 ${-12 - f * 0.4} 40 ${-f}`} stroke={c} strokeWidth={6} fill="none" strokeLinecap="round" />;
};
const Gulls: React.FC<{ t: number; y: number; n?: number; c?: string; speed?: number }> = ({ t, y, n = 5, c, speed = 40 }) => (
  <g>{Array.from({ length: n }, (_, i) => <Gull key={i} x={((i * 233 + t * (speed + i * 6)) % 1300) - 110} y={y + ((i * 67) % 140) + Math.sin(t * 1.3 + i) * 12} t={t} s={0.6 + (i % 3) * 0.2} seed={i * 1.7} c={c} />)}</g>
);
// a Bosphorus ferry, bow to the right (+x)
const Ferry: React.FC<{ x: number; y: number; s?: number; t?: number; night?: boolean }> = ({ x, y, s = 1, t = 0, night }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 1.6) * 4}) scale(${s})`}>
    <path d="M -200 -40 L 210 -40 L 180 20 L -180 20 Z" fill={night ? "#cfd4dc" : "#f4f4f0"} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-150} y={-90} width={290} height={50} fill={night ? "#d8dce4" : "#fbfbf8"} stroke={INK} strokeWidth={5} />
    {Array.from({ length: 7 }, (_, i) => <rect key={i} x={-136 + i * 40} y={-78} width={26} height={24} fill={night ? "#ffd27a" : "#3a5a7a"} stroke={INK} strokeWidth={2} />)}
    <rect x={-20} y={-150} width={40} height={60} fill="#1a1a1a" stroke={INK} strokeWidth={4} /><rect x={-20} y={-150} width={40} height={14} fill="#c4161c" />
    <path d="M -180 -2 H 190" stroke="#2a4a7a" strokeWidth={6} />
    <path d={`M -200 22 q 40 ${6 + Math.sin(t * 4) * 3} 80 0 t 80 0 t 80 0 t 80 0 t 80 0`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.7} />
  </g>
);
// chimney smoke curling up
const Puff: React.FC<{ x: number; y: number; t: number; c?: string; o?: number }> = ({ x, y, t, c = "#8a8a8a", o = 0.45 }) => (
  <g>{Array.from({ length: 5 }, (_, i) => { const k = ((t * 0.5 + i / 5) % 1); return <circle key={i} cx={x + Math.sin(k * 6 + i) * 14 + k * 30} cy={y - k * 180} r={12 + k * 34} fill={c} opacity={o * (1 - k)} />; })}</g>
);
// a helicopter, nose right (+x), rotor blur and a blinking light
const Heli: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 2) * 6}) scale(${s})`}>
    <path d="M -230 -10 L -90 -14 L -90 6 L -230 0 Z" fill="#1a1e24" stroke={INK} strokeWidth={4} />
    <path d="M -240 -40 L -222 -40 L -214 10 L -232 10 Z" fill="#1a1e24" />
    <path d="M -110 -50 Q -110 -80 -40 -80 L 60 -80 Q 130 -70 140 -10 Q 140 30 80 34 L -90 34 Q -116 30 -110 -50 Z" fill="#2a3038" stroke={INK} strokeWidth={5} />
    <path d="M 60 -66 Q 118 -58 126 -14 L 60 -14 Z" fill="#6a8aa8" opacity={0.8} />
    <path d="M -80 52 H 110 M -50 34 V 52 M 70 34 V 52" stroke="#1a1e24" strokeWidth={6} />
    <rect x={-10} y={-96} width={20} height={16} fill="#1a1e24" />
    <ellipse cx={0} cy={-100} rx={210} ry={10} fill="#9aa4b0" opacity={0.35 + 0.2 * Math.sin(t * 40)} />
    <circle cx={-230} cy={-44} r={7} fill="#ff3a2a" opacity={Math.sin(t * 6) > 0 ? 1 : 0.15} />
  </g>
);
const Searchlight: React.FC<{ x: number; y: number; t: number; seed?: number; o?: number }> = ({ x, y, t, seed = 0, o = 0.14 }) => {
  const a = Math.sin(t * 0.7 + seed) * 22 - 90;
  return <path d="M 0 0 L -60 -1400 L 60 -1400 Z" transform={`translate(${x} ${y}) rotate(${a + 90})`} fill="#e8f0ff" opacity={o} />;
};
const Confetti: React.FC<{ t: number; t0: number; n?: number }> = ({ t, t0, n = 40 }) => t > t0 ? (
  <g>{Array.from({ length: n }, (_, i) => { const k = t - t0, x = (i * 97) % 1080 + Math.sin(k * 2 + i) * 30, y = -40 + k * (260 + (i % 5) * 60) - ((i * 53) % 300); return y > -40 && y < 1500 ? <rect key={i} x={x} y={y} width={16} height={10} fill={["#e30a17", "#fff", "#ffcc33", "#1f6aa8"][i % 4]} transform={`rotate(${k * 200 + i * 30} ${x} ${y})`} /> : null; })}</g>
) : null;
const Motes: React.FC<{ t: number; x0: number; x1: number; y0: number; y1: number; n?: number; c?: string }> = ({ t, x0, x1, y0, y1, n = 24, c = "#fff8e0" }) => (
  <g>{Array.from({ length: n }, (_, i) => { const k = (t * 0.06 + i / n) % 1; return <circle key={i} cx={x0 + ((i * 131) % (x1 - x0)) + Math.sin(t + i) * 10} cy={y1 - k * (y1 - y0)} r={2 + (i % 3)} fill={c} opacity={0.5 * Math.sin(k * Math.PI)} />; })}</g>
);
// a mosque dome that turns into a soldier's helmet (0..1)
const DomeHelmet: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g opacity={1 - k}>
      <rect x={-90} y={-20} width={180} height={40} fill="#d8c8a8" stroke={INK} strokeWidth={5} />
      <path d="M -80 -20 A 80 80 0 0 1 80 -20 Z" fill="#5a8a9a" stroke={INK} strokeWidth={5} />
      <path d="M 0 -100 V -128" stroke="#d4af37" strokeWidth={6} /><path d="M -10 -136 a 10 10 0 1 0 20 0" fill="none" stroke="#d4af37" strokeWidth={5} />
    </g>
    <g opacity={k}>
      <path d="M -96 10 C -96 -100 96 -100 96 10 Z" fill="#4a5a32" stroke={INK} strokeWidth={6} />
      <rect x={-110} y={4} width={220} height={22} rx={8} fill="#3a4a22" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 5 }, (_, i) => <ellipse key={i} cx={-60 + i * 30} cy={-40 + (i % 2) * 24} rx={14} ry={8} fill="#2e3a1e" opacity={0.7} />)}
    </g>
  </g>
);
const Tally: React.FC<{ x: number; y: number; n: number }> = ({ x, y, n }) => (
  <g stroke="#cfc8b8" strokeWidth={5} strokeLinecap="round" opacity={0.6}>
    {Array.from({ length: n }, (_, i) => { const g = Math.floor(i / 5), r = i % 5, gx = x + g * 70; return r < 4 ? <path key={i} d={`M ${gx + r * 12} ${y} v 50`} /> : <path key={i} d={`M ${gx - 6} ${y + 40} L ${gx + 46} ${y + 8}`} />; })}
  </g>
);
const StudioCam: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -10 0 L -90 260 M 10 0 L 90 260 M 0 0 V 270" stroke="#2a2a2e" strokeWidth={10} />
    <rect x={-130} y={-120} width={220} height={120} rx={14} fill="#2a2c32" stroke={INK} strokeWidth={6} />
    <rect x={90} y={-100} width={70} height={80} rx={10} fill="#1a1a1e" stroke={INK} strokeWidth={5} />
    <circle cx={-100} cy={-100} r={9} fill="#ff2a2a" />
  </g>
);
const YesMeter: React.FC<{ x: number; y: number; k: number; v: number }> = ({ x, y, k, v }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-400} y={-50} width={800} height={100} rx={20} fill="#c4161c" stroke={INK} strokeWidth={6} />
    <rect x={-400} y={-50} width={800 * v} height={100} rx={20} fill="#1f8a3a" />
    <rect x={-400} y={-50} width={800} height={100} rx={20} fill="none" stroke={INK} strokeWidth={6} />
    <path d="M 0 -70 V 70" stroke="#fff" strokeWidth={4} strokeDasharray="10 8" />
    <Txt x={-220} y={18} s={50} fill="#fff">{`بله ${String(Math.round(v * 100)).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d])}٪`}</Txt>
    <Txt x={260} y={18} s={50} fill="#fff">نه</Txt>
  </g>
) : null;
const Palace: React.FC<{ y: number; c: string }> = ({ y, c }) => (
  <g>
    <rect x={120} y={y - 260} width={840} height={260} fill={c} />
    {Array.from({ length: 14 }, (_, i) => <rect key={i} x={150 + i * 58} y={y - 220} width={30} height={200} fill="#000" opacity={0.2} />)}
    <rect x={380} y={y - 340} width={320} height={80} fill={c} />
    <rect x={90} y={y - 280} width={900} height={24} fill={c} />
  </g>
);

// ── S0 «اردوغان چجوری از نون‌فروشی رسید به ریاست‌جمهوری؟» — split frame, title.
const S0: React.FC = () => {
  const t = useT();
  return (
    <Stage>
      <Split t={t} a={0} title />
      <g transform={`translate(540 300) scale(${pop(t, 0.0, 0.35)})`}><Txt x={0} y={0} s={150} fill="#ffcc33" stroke="#000" sw={14}>اردوغان</Txt></g>
      <g transform={`translate(540 450) scale(${pop(t, wn(2) - 0.1, 0.3)})`}><Txt x={0} y={0} s={70} fill="#fff" stroke="#000" sw={10}>از نون‌فروشی تا ریاست‌جمهوری؟</Txt></g>
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S1 «رجب طیب اردوغان، سال ۱۹۵۴، توی یکی از محله‌های فقیر استانبول به دنیا اومد.» — dusk over Istanbul, the
// poor quarter in front; name card, then the year.
const S1: React.FC = () => {
  const t = useT();
  const a = cl(1);
  const z = lerp(t, a, lineEnd(1), 1, 1.06);
  return (
    <Stage>
      <Bg id="s1sky" c={["#f0a060", "#f6d4a0", "#d8b088"]} />
      <circle cx={760} cy={720} r={120} fill="#fff0c0" opacity={0.9} />
      <g transform={`translate(540 960) scale(${z}) translate(-540 -960)`}>
        <Istanbul y={880} c="#6a4a5a" lit={lin(t, a + 1, a + 3, 0, 0.7)} />
        <Sea y={880} t={t} c="#c88a6a" c2="#8a5a5a" />
        <Ferry x={lerp(t, a, lineEnd(1) + 1, 80, 520)} y={960} s={0.55} t={t} />
        <Gulls t={t} y={430} n={6} c="#3a2a2a" speed={30} />
        {/* the poor quarter: crooked little houses on the slope */}
        {Array.from({ length: 7 }, (_, i) => {
          const x = -40 + i * 165, h = 220 + ((i * 61) % 120), y = 1460;
          return <g key={i}>
            <rect x={x} y={y - h} width={170} height={h} fill={["#c8a882", "#b8987a", "#d4b48c"][i % 3]} stroke={INK} strokeWidth={5} />
            <path d={`M ${x - 14} ${y - h} L ${x + 85} ${y - h - 70} L ${x + 184} ${y - h} Z`} fill="#9a4a2a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <rect x={x + 26} y={y - h + 50} width={44} height={54} fill="#ffd27a" opacity={lin(t, a + 1, a + 3, 0.2, 0.9)} stroke={INK} strokeWidth={3} />
            <rect x={x + 100} y={y - 120} width={46} height={120} fill="#5a3a22" stroke={INK} strokeWidth={4} />
            {i % 3 === 1 && <g><rect x={x + 120} y={y - h - 60} width={26} height={50} fill="#7a4a2a" stroke={INK} strokeWidth={3} /><Puff x={x + 133} y={y - h - 66} t={t + i} c="#9a8a8a" o={0.35} /></g>}
            {i % 2 === 0 && <path d={`M ${x + 170} ${y - h + 40} Q ${x + 250} ${y - h + 70} ${x + 330} ${y - h + 40}`} stroke="#5a4a3a" strokeWidth={3} fill="none" />}
            {i % 2 === 0 && [0, 1, 2].map((q) => <rect key={q} x={x + 190 + q * 40} y={y - h + 48 + Math.abs(q - 1) * -6} width={26} height={36} fill={["#f4f0e4", "#7aa0c8", "#e28a6a"][q]} stroke={INK} strokeWidth={2} />)}
          </g>;
        })}
        <rect x={-100} y={1450} width={W + 200} height={500} fill="#8a7a6a" />
      </g>
      <TopScrim o={0.5} h={640} />
      <NameCard x={540} y={330} k={pop(t, a + 0.05)} name="رجب طیب اردوغان" />
      <YearCard x={540} y={560} k={pop(t, wn(10) - 0.1)} text="۱۹۵۴" s={0.9} />
      <Badge x={540} y={1290} k={pop(t, wn(21) - 0.1)} text="محله‌ی قاسم‌پاشا" bg="#1d1512" fg="#ffcc33" s={52} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S2 «بچه که بود، توی خیابون نون کنجدی و لیموناد می‌فروخت، تا خرج مدرسه‌ش دربیاد.» — the boy walks the street
// with the tray on his head and a lemonade jug; a sesame ring close-up; a school bag.
const S2: React.FC = () => {
  const t = useT();
  const a = cl(2), b = lineEnd(2);
  const x = lerp(t, a, b, 240, 560);
  const bob = Math.abs(Math.sin(t * 7)) * 14;
  return (
    <Stage>
      <Bg id="s2sky" c={["#9cc8e8", "#e8f0f0"]} />
      <OldStreet t={t} />
      <Gulls t={t} y={160} n={4} c="#5a5a6a" />
      <path d="M -20 300 Q 540 380 1100 290" stroke="#4a3a2a" strokeWidth={4} fill="none" />
      {[[80, "#e2372b"], [200, "#f4f0e4"], [330, "#3a7ac8"], [460, "#f2c84a"], [640, "#f4f0e4"], [790, "#7aa04a"], [940, "#e28a6a"]].map(([lx, c], i) => { const ly = 300 + 80 * (1 - Math.pow(((lx as number) - 540) / 560, 2)) - 6; return <path key={i} d={`M ${(lx as number) - 34} ${ly} h 68 l ${-4 + Math.sin(t * 2 + i) * 4} 86 h -60 Z`} fill={c as string} stroke={INK} strokeWidth={3} strokeLinejoin="round" />; })}
      <g transform="translate(930 1412)"><ellipse cx={0} cy={0} rx={46} ry={26} fill="#3a3a3a" /><circle cx={-40} cy={-30} r={24} fill="#3a3a3a" /><path d="M -58 -50 l 6 -22 l 10 18 M -30 -52 l 4 -22 l 10 18" fill="#3a3a3a" /><path d={`M 44 0 q 40 ${-30 + Math.sin(t * 3) * 14} 20 -60`} stroke="#3a3a3a" strokeWidth={10} fill="none" strokeLinecap="round" /><circle cx={-48} cy={-32} r={4} fill="#ffd23a" /><circle cx={-32} cy={-32} r={4} fill="#ffd23a" /></g>
      <Puff x={x - 30} y={1450 - bob - 1000} t={t} c="#fff8e8" o={0.35} />
      <At x={x} y={1450 - bob} h={980} rot={Math.sin(t * 7) * 2}><Erdogan variant="boy" tray jug mood="smile" talk={talking(t, wn(32), wn(36) + 0.6) * 0.8} blink={blinkAt(t, 1)} /></At>
      <TopScrim o={0.35} h={560} />
      <Bubble x={x + 200} y={330} k={pop(t, wn(32) - 0.15)} text="نونِ کنجدی!" s={56} dir={-1} />
      <g transform={`translate(840 640) rotate(${t * 20}) scale(${pop(t, wn(33) - 0.1, 0.4) * 1.1})`}><Simit x={0} y={0} /></g>
      <Badge x={540} y={520} k={pop(t, wn(38) - 0.1)} text="خرجِ مدرسه" bg="#1f6aa8" s={56} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S3 «فوتبالیست هم بود؛ ولی پدرش نذاشت حرفه‌ای بشه.» — the young man on a dirt pitch with a ball; his father,
// the sea captain, steps in; a red X over the ball.
const S3: React.FC = () => {
  const t = useT();
  const a = cl(3);
  const kick = lin(t, a + 0.2, a + 0.5, 0, 1);
  const bx = lerp(t, a + 0.3, a + 1.2, 470, 640), by = 1400 - Math.sin(lin(t, a + 0.3, a + 1.2, 0, 1) * Math.PI) * 400;
  const dad = lerp(t, wn(44) - 0.2, wn(45) + 0.2, 1400, 820);
  return (
    <Stage>
      <Bg id="s3sky" c={["#8ac0e8", "#dcecf0"]} />
      <rect x={-100} y={1060} width={W + 200} height={900} fill="#8aa84a" />
      <path d="M -100 1060 H 1180" stroke="#f4f4ec" strokeWidth={8} />
      <circle cx={880} cy={260} r={80} fill="#fff4c8" opacity={0.9} />
      <rect x={-50} y={990} width={W + 100} height={70} fill="#6a5a4a" />
      {Array.from({ length: 14 }, (_, i) => <g key={i} transform={`translate(${560 + i * 40} ${1000 + Math.abs(Math.sin(t * 6 + i)) * -6})`}><circle cx={0} cy={-34} r={14} fill={["#c89a78", "#e2b896", "#a87a58"][i % 3]} stroke={INK} strokeWidth={2} /><rect x={-14} y={-20} width={28} height={30} rx={8} fill={["#c4161c", "#f4f4f0", "#2a4a8a", "#3a3a3a"][i % 4]} stroke={INK} strokeWidth={2} /></g>)}
      <path d="M 120 1060 V 760 H 520 V 1060" fill="none" stroke="#f4f4ec" strokeWidth={14} />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${120 + i * 50} 760 V 1060`} stroke="#fff" strokeWidth={2} opacity={0.4} />)}
      {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M ${(i * 71) % 1080} ${1100 + ((i * 53) % 380)} l 6 -16 l 6 16`} stroke="#5a7a2a" strokeWidth={3} fill="none" />)}
      {kick > 0 && <g opacity={1 - lin(t, a + 0.5, a + 1.3, 0, 1)}>{[0, 1, 2].map((i) => <circle key={i} cx={470 + i * 30 + lin(t, a + 0.4, a + 1.3, 0, 40)} cy={1420 - i * 12} r={20 + lin(t, a + 0.4, a + 1.3, 0, 30)} fill="#c8b48a" opacity={0.6} />)}</g>}
      <At x={360} y={1450} h={960} rot={kick > 0 && kick < 1 ? -4 : 0}><Erdogan variant="player" mood="smile" wave={kick > 0 && kick < 1 ? 0.3 : 0} blink={blinkAt(t, 2)} /></At>
      <g transform={`translate(${bx} ${by}) rotate(${t * 400})`}>
        <circle r={46} fill="#fff" stroke={INK} strokeWidth={6} />
        <path d="M 0 -16 L 15 -5 L 9 13 L -9 13 L -15 -5 Z" fill={INK} />
        {[0, 72, 144, 216, 288].map((r) => <path key={r} d="M 0 -16 L 0 -44" stroke={INK} strokeWidth={4} transform={`rotate(${r})`} />)}
      </g>
      <At x={dad} y={1450} h={1000} flip><Father mood="stern" talk={talking(t, wn(45), wn(48) + 0.3) * 0.7} blink={blinkAt(t, 5)} /></At>
      <XMark x={bx} y={by} k={lin(t, wn(46) - 0.05, wn(46) + 0.35, 0, 1)} s={0.55} />
      <TopScrim o={0.35} h={520} />
      <Badge x={540} y={380} k={pop(t, a + 0.05)} text="فوتبالیست" bg="#c4161c" s={60} />
      <Badge x={540} y={560} k={pop(t, wn(45) - 0.1)} text="پدرش نذاشت" bg="#1d1512" fg="#ffcc33" s={56} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S4 «سال ۱۹۹۴، شهردار استانبول شد.» — daylight Istanbul; Erdoğan in a dark suit waves to a crowd.
const S4: React.FC = () => {
  const t = useT();
  const a = cl(4);
  return (
    <Stage>
      <Bg id="s4sky" c={["#6ab0e8", "#e4f0f4"]} />
      <Istanbul y={1000} c="#7a8aa0" />
      <Sea y={1000} t={t} />
      <Ferry x={lerp(t, a - 1, lineEnd(4) + 1, -200, 1300)} y={1090} s={0.6} t={t} />
      <Gulls t={t} y={620} n={6} />
      <Rays x={540} y={900} t={t} c="#fff4c8" o={0.12} />
      <At x={540} y={1430} h={1000}><Erdogan variant="suit" mood="smile" wave={lerp(t, wn(57), wn(57) + 0.4, 0, 0.85) + Math.sin(t * 6) * 0.05 * (t > wn(57) ? 1 : 0)} blink={blinkAt(t, 2)} /></At>
      <Crowd y={1500} rows={2} n={9} s={0.9} t={t} cheer={fade(t, wn(57), wn(57) + 0.3)} />
      <Confetti t={t} t0={wn(57)} n={50} />
      <TopScrim o={0.45} h={600} />
      <YearCard x={540} y={360} k={pop(t, a + 0.02)} text="۱۹۹۴" s={0.9} />
      <Badge x={540} y={560} k={pop(t, wn(57) - 0.1)} text="شهردارِ استانبول" bg="#1f6aa8" s={58} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S5 «ولی سال ۱۹۹۷، یه شعر رو جلوی جمعیت خوند: «مسجدها پادگان ما هستن، و گنبدها کلاه‌خود ما.»» — a rally at
// dusk: Erdoğan at the podium; the two lines of the poem on a card.
const S5: React.FC = () => {
  const t = useT();
  const a = cl(5);
  return (
    <Stage>
      <Bg id="s5sky" c={["#2a2040", "#6a3a4a", "#c06a4a"]} />
      <Searchlight x={200} y={1300} t={t} o={0.1} /><Searchlight x={880} y={1300} t={t} seed={2} o={0.1} />
      <Istanbul y={1100} c="#2a1e2c" lit={0.6} />
      {[150, 930].map((fx, i) => <Flag key={fx} x={fx - 90} y={720} w={180} t={t + i} />)}
      <At x={540} y={1380} h={900}><Erdogan variant="suit" mood="stern" talk={talking(t, wn(75), wn(82) + 0.5)} wave={t > wn(79) ? 0.35 : 0} blink={blinkAt(t, 3)} /></At>
      <Podium x={540} y={1470} s={1.25} />
      <Crowd y={1560} rows={2} n={10} s={0.95} t={t} dark />
      <TopScrim o={0.5} h={760} />
      <YearCard x={540} y={290} k={pop(t, a + 0.02) * (1 - fade(t, wn(75) - 0.25, wn(75) - 0.05))} text="۱۹۹۷" s={0.85} />
      <g opacity={fade(t, wn(80) - 0.2, wn(80) + 0.1)}><circle cx={870} cy={1060} r={120} fill="#f4efe2" stroke={INK} strokeWidth={6} opacity={0.95} /><DomeHelmet x={870} y={1100} k={lin(t, wn(81) - 0.1, wn(81) + 0.5, 0, 1)} s={0.85} /></g>
      <Quote x={540} y={330} k={pop(t, wn(75) - 0.2, 0.3)} t={t} lines={[["مسجدها پادگانِ ما", wn(75) - 0.15], ["گنبدها کلاه‌خودِ ما", wn(80) - 0.1]]} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S6 «دادگاه به جرم تحریک محکومش کرد؛ چهار ماه رفت زندان، و از سیاست محروم شد.» — the judge brings the gavel down;
// stamp «محکوم»; the bars drop; «۴ ماه زندان», «ممنوع از سیاست».
const S6: React.FC = () => {
  const t = useT();
  const a = cl(6);
  const hit = wn(87);
  const gRot = t < hit ? lerp(t, a, hit, 0, -50) : lerp(t, hit, hit + 0.12, -50, 10);
  const jail = wn(89) - 0.1;
  const sx = shake(t, hit + 0.1, 0.4, 14);
  return (
    <Stage>
      <g transform={`translate(${sx} 0)`}>
        <Bg id="s6bg" c={["#5a3a24", "#2a1a10"]} />
        {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-20 + i * 130} y={0} width={90} height={1100} fill="#6a4a30" opacity={0.6} />)}
        <Flag x={40} y={380} w={260} t={0} pole={false} />
        <g transform="translate(860 520)" stroke="#d8b048" strokeWidth={8} fill="none"><path d="M 0 -120 V 100 M -110 -80 H 110 M -60 120 H 60" /><path d="M -110 -80 L -150 10 H -70 Z M 110 -80 L 70 10 H 150 Z" fill="#d8b048" opacity={0.85} /><circle cx={0} cy={-130} r={14} fill="#d8b048" /></g>
        <At x={540} y={1240} h={860}><Judge mood="stern" talk={talking(t, a, wn(88)) * 0.5} blink={blinkAt(t, 1)} /></At>
        <rect x={-50} y={1000} width={W + 100} height={500} fill="#7a4a28" stroke={INK} strokeWidth={8} />
        <path d="M -50 1060 H 1130" stroke="#5a3418" strokeWidth={6} />
        <g transform={`rotate(${gRot} 860 1000)`}><Gavel x={860} y={900} rot={-90} s={1.3} /></g>
        <rect x={-50} y={1480} width={W + 100} height={500} fill="#2a1a10" />
      </g>
      {t > jail && <g>
        <rect width={W} height={H} fill="#0a0a0e" opacity={lin(t, jail, jail + 0.4, 0, 0.6)} />
        <CellBars x0={-20} x1={1100} y0={-40} y1={1480} drop={lin(t, jail, jail + 0.4, 0, 1)} n={8} />
      </g>}
      <TopScrim o={0.4} h={560} />
      <Stamp x={540} y={420} k={lin(t, hit, hit + 0.15, 0, 1) * (1 - fade(t, jail - 0.1, jail + 0.1))} text="محکوم" s={90} />
      <Counter x={540} y={380} k={pop(t, jail + 0.1)} value="۴ ماه" label="زندان" s={0.9} />
      <Badge x={540} y={700} k={pop(t, wn(95) - 0.1)} text="ممنوع از سیاست" bg="#c4161c" s={56} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S7 «همه فکر کردن کارش تمومه.» — a dim cell, Erdoğan sits by a high window; «تموم شد؟».
const S7: React.FC = () => {
  const t = useT();
  const a = cl(7);
  return (
    <Stage>
      <Bg id="s7bg" c={["#2a2c34", "#121318"]} />
      <rect x={430} y={360} width={220} height={180} fill="#8ab0d0" opacity={0.75} stroke={INK} strokeWidth={6} />
      {[470, 520, 570, 620].map((x) => <rect key={x} x={x - 6} y={360} width={12} height={180} fill="#2a2a2e" />)}
      <path d="M 430 540 L 250 1450 L 950 1450 L 650 540 Z" fill="#cfe0f0" opacity={0.12} />
      <Motes t={t} x0={330} x1={820} y0={560} y1={1400} n={28} />
      <Tally x={90} y={700} n={Math.round(lin(t, a, lineEnd(7), 12, 24))} />
      <Tally x={760} y={820} n={15} />
      <rect x={-50} y={1450} width={W + 100} height={600} fill="#1a1a1e" />
      <rect x={280} y={1240} width={520} height={60} fill="#3a3a40" stroke={INK} strokeWidth={5} />
      <At x={540} y={1450 + lerp(t, a, a + 1.4, 0, 30)} h={lerp(t, a, a + 1.4, 920, 900)}><Erdogan variant="suit" mood="scared" look={-0.5} blink={blinkAt(t, 4)} /></At>
      <TopScrim o={0.4} h={360} />
      <Badge x={540} y={250} k={pop(t, wn(99) - 0.1)} text="کارش تمومه؟" bg="#1d1512" fg="#ffcc33" s={60} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S8 «ولی از زندان که اومد بیرون، یه حزب جدید ساخت.» — the prison door opens onto light; he walks out; a big bulb
// lights up (the party's emblem); «حزبِ جدید».
const S8: React.FC = () => {
  const t = useT();
  const a = cl(8);
  const open = lin(t, a, a + 0.6, 0, 1);
  const out = lin(t, a + 0.4, wn(109), 0, 1);
  const on = lin(t, wn(110) - 0.1, wn(110) + 0.2, 0, 1);
  return (
    <Stage>
      <Bg id="s8bg" c={["#4a4a52", "#2a2a30"]} />
      {Array.from({ length: 10 }, (_, r) => Array.from({ length: 7 }, (_, c) => <rect key={`${r}${c}`} x={-60 + c * 180 + (r % 2) * 90} y={r * 150} width={176} height={146} fill="#56565e" stroke="#3a3a40" strokeWidth={4} />))}
      <Door x={260} y={1450} open={open} s={1.5} c="#5a5a64" />
      {on > 0 && <rect width={W} height={H} fill="#fff4c8" opacity={on * 0.25} />}
      <Bulb x={720} y={640} s={1.15} on={on} t={t} />
      <At x={lerp(t, a + 0.4, wn(109), 260, 560)} y={1450} h={lerp(t, a + 0.4, wn(109), 820, 960)} opacity={fade(t, a + 0.35, a + 0.6)}><Erdogan variant="suit" mood={on > 0.5 ? "smile" : "neutral"} look={on > 0.5 ? 0.6 : 0} blink={blinkAt(t, 2)} /></At>
      <rect x={-50} y={1450} width={W + 100} height={600} fill="#2a2a30" />
      <g opacity={on}><Crowd y={1560} rows={2} n={10} s={0.85} t={t} cheer={on} /></g>
      <Confetti t={t} t0={wn(111)} n={30} />
      <TopScrim o={0.3} h={360} />
      <Badge x={540} y={250} k={pop(t, wn(110) - 0.05) * (out > 0 ? 1 : 1)} text="حزبِ جدید" bg="#f2a516" fg={INK} s={64} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S9 «سال ۲۰۰۲، حزبش انتخابات رو برد؛ ولی خودش هنوز حق نداشت نخست‌وزیر بشه.» — ballots fall into a box with the
// bulb; «برنده!»; then the empty prime minister's chair, crossed out.
const S9: React.FC = () => {
  const t = useT();
  const a = cl(9);
  const sw = lin(t, wn(122) - 0.2, wn(122) + 0.3, 0, 1);
  return (
    <Stage>
      <Bg id="s9bg" c={["#f4e8cc", "#e0cca0"]} />
      <g opacity={1 - sw} transform={`translate(${-sw * 300} 0)`}>
        <Rays x={540} y={1000} t={t} c="#ffe28a" o={0.3} />
        {[0, 1, 2, 3, 4].map((i) => { const t0 = a + 0.2 + i * 0.35, y = lin(t, t0, t0 + 0.6, 500, 1040); const vis = t > t0 && y < 1040; return vis ? <Ballot key={i} x={500 + (i % 2) * 60} y={y} rot={(i % 3 - 1) * 12} s={0.7} text="رأی" /> : null; })}
        <BallotBox x={520} y={1400} s={2.2} />
        <Badge x={540} y={700} k={pop(t, wn(121) - 0.1)} text="برنده!" bg="#1f8a3a" s={74} />
        <Confetti t={t} t0={wn(121)} n={40} />
      </g>
      {sw > 0 && <g opacity={sw} transform={`translate(${(1 - sw) * 300} 0)`}>
        <rect x={-50} y={1060} width={W + 100} height={900} fill="#8a6a4a" />
        <g transform="translate(560 1420)">
          <path d="M -150 0 V -560 Q -150 -640 0 -640 Q 150 -640 150 -560 V 0" fill="#7a1a20" stroke={INK} strokeWidth={8} />
          <rect x={-190} y={-320} width={380} height={80} rx={20} fill="#9a2a30" stroke={INK} strokeWidth={7} />
          <path d="M -160 -240 V 0 M 160 -240 V 0" stroke="#5a3a1a" strokeWidth={22} />
        </g>
        <NamePlate x={560} y={1330} k={1} text="نخست‌وزیر" />
        <At x={160} y={1450} h={900}><Erdogan variant="suit" mood="stern" look={0.8} blink={blinkAt(t, 5)} /></At>
        <XMark x={560} y={1100} k={lin(t, wn(125) - 0.05, wn(125) + 0.35, 0, 1)} s={1.1} />
      </g>}
      <TopScrim o={0.35} h={540} />
      <YearCard x={540} y={380} k={pop(t, a + 0.02)} text="۲۰۰۲" s={0.9} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S10 «پس قانون رو عوض کردن؛ و سال ۲۰۰۳، شد نخست‌وزیر.» — the law book: a line struck out, a new one written;
// then Erdoğan behind the prime minister's name plate.
const S10: React.FC = () => {
  const t = useT();
  const a = cl(10);
  const sw = lin(t, wn(135) - 0.2, wn(135) + 0.3, 0, 1);
  return (
    <Stage>
      <Bg id="s10bg" c={["#3a2c22", "#1a120c"]} />
      <g opacity={1 - sw}>
        <g transform="translate(540 980)">
          <rect x={-400} y={-330} width={800} height={600} rx={20} fill="#6a1a1a" stroke={INK} strokeWidth={8} />
          <rect x={-380} y={-310} width={370} height={560} fill="#f4efe2" stroke={INK} strokeWidth={5} />
          <rect x={10} y={-310} width={370} height={560} fill="#f4efe2" stroke={INK} strokeWidth={5} />
          <Txt x={-195} y={-220} s={56} fill={INK}>قانون</Txt>
          {Array.from({ length: 7 }, (_, i) => <rect key={i} x={-350} y={-160 + i * 52} width={310} height={12} fill="#c8bca4" />)}
          {Array.from({ length: 8 }, (_, i) => <rect key={i} x={40} y={-260 + i * 52} width={i === 3 ? 0 : 310} height={12} fill="#c8bca4" />)}
          <path d={`M 40 -98 L ${40 + 310 * lin(t, a + 0.2, a + 0.7, 0, 1)} -98`} stroke="#c4161c" strokeWidth={16} strokeLinecap="round" />
          <path d={`M 40 -50 L ${40 + 310 * lin(t, wn(132) - 0.1, wn(133) + 0.3, 0, 1)} -50`} stroke="#1f6aa8" strokeWidth={14} strokeLinecap="round" />
          <g transform={`translate(${40 + 310 * lin(t, wn(132) - 0.1, wn(133) + 0.3, 0, 1)} -70) rotate(30)`}><rect x={-10} y={-160} width={20} height={160} fill="#2a2a2a" stroke={INK} strokeWidth={3} /><path d="M -10 0 L 0 26 L 10 0 Z" fill="#d8b048" stroke={INK} strokeWidth={3} /></g>
        </g>
        <Badge x={540} y={460} k={pop(t, wn(132) - 0.1)} text="قانون عوض شد" bg="#1f6aa8" s={58} />
      </g>
      {sw > 0 && <g opacity={sw}>
        <Bg id="s10b" c={["#2a3a5a", "#101828"]} />
        <Flag x={620} y={560} w={360} t={t} pole={false} />
        <At x={540} y={1450} h={1000}><Erdogan variant="suit" mood="smile" blink={blinkAt(t, 3)} /></At>
        <rect x={60} y={1230} width={960} height={240} fill="#6a4a2a" stroke={INK} strokeWidth={8} />
        <NamePlate x={540} y={1300} k={pop(t, wn(140) - 0.1)} text="نخست‌وزیر" s={1.3} />
        <YearCard x={540} y={380} k={pop(t, wn(135) - 0.05)} text="۲۰۰۳" s={0.9} />
      </g>}
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S11 «یازده سال نخست‌وزیر موند، و بعد شد رئیس‌جمهور.» — a calendar «۱۱ سال»; then the president with a red sash.
const S11: React.FC = () => {
  const t = useT();
  const a = cl(11);
  const sw = lin(t, wn(147) - 0.2, wn(147) + 0.2, 0, 1);
  const n = Math.min(11, Math.max(1, Math.round(lin(t, a, wn(143) + 0.2, 1, 11))));
  const fa = (v: number) => String(v).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);
  return (
    <Stage>
      <Bg id="s11bg" c={["#2a3a5a", "#101828"]} />
      <g opacity={1 - sw}>
        <At x={300} y={1450} h={lerp(t, a, wn(146), 940, 960)}><Erdogan variant="suit" mood="neutral" blink={blinkAt(t, 3)} /></At>
        {Array.from({ length: n - 1 }, (_, i) => { const t0 = a + (i / 10) * (wn(143) + 0.2 - a), k = lin(t, t0, t0 + 0.8, 0, 1); return k > 0 && k < 1 ? <g key={i} opacity={1 - k} transform={`translate(${760 + k * 300} ${900 - k * 500}) rotate(${k * 120})`}><rect x={-140} y={-80} width={280} height={240} fill="#f4efe2" stroke={INK} strokeWidth={5} /></g> : null; })}
        <Calendar x={760} y={900} k={pop(t, a)} text={fa(n)} />
        <Badge x={760} y={1150} k={pop(t, wn(143) - 0.05)} text="سال" bg="#1d1512" fg="#ffcc33" s={56} />
      </g>
      {sw > 0 && <g opacity={sw}>
        <Bg id="s11b" c={["#8a1a20", "#2a060a"]} />
        <Rays x={540} y={900} t={t} c="#ffd27a" o={0.2} />
        <Palace y={1300} c="#5a0e14" />
        <Flag x={340} y={420} w={400} t={t} pole={false} />
        <At x={540} y={1450} h={1020}><Erdogan variant="old" mood="stern" sash blink={blinkAt(t, 1)} /></At>
        <Badge x={540} y={330} k={pop(t, wn(148) - 0.05)} text="رئیس‌جمهور" bg="#ffcc33" fg={INK} s={70} />
      </g>}
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S12 «پونزده ژوئیه‌ی ۲۰۱۶، نصفه‌شب، تانک‌ها اومدن روی پل‌های استانبول؛ کودتا شده بود.» — night over the
// Bosphorus; tanks roll onto the bridge; «کودتا!».
const S12: React.FC = () => {
  const t = useT();
  const a = cl(12);
  const coup = wn(162);
  return (
    <Stage>
      <Bg id="s12sky" c={["#05070f", "#141c34"]} />
      <Stars n={60} o={0.8} />
      <circle cx={860} cy={300} r={60} fill="#f4ecd0" />
      <Istanbul y={1120} c="#0e1220" lit={0.8} />
      <Sea y={1120} t={t} night />
      <Searchlight x={160} y={1040} t={t} o={0.12} /><Searchlight x={920} y={1040} t={t} seed={3} o={0.12} />
      <Bridge y={1040} night lit={1} />
      <Heli x={lerp(t, cl(12), lineEnd(12) + 0.5, -300, 1250)} y={560} s={0.55} t={t} />
      {[0, 1].map((i) => { const x = lerp(t, wn(157) - 0.3 + i * 0.3, lineEnd(12), -400 - i * 420, 700 - i * 460); return <g key={i}><path d={`M ${x + 200} ${1000 - 70} L ${x + 520} ${1000 - 110} L ${x + 520} ${1000 - 20} Z`} fill="#fff6c8" opacity={0.18} /><ModernTank x={x} y={1000} s={0.5} t={t} c="#4a5236" /></g>; })}
      {t > coup && <rect width={W} height={H} fill="#c4161c" opacity={0.08 + 0.06 * Math.sin(t * 10)} />}
      <Flash t={t} at={coup} d={0.2} color="#fff" />
      <TopScrim o={0.35} h={600} />
      <YearCard x={540} y={360} k={pop(t, a + 0.02) * (1 - fade(t, coup - 0.2, coup))} text="۱۵ ژوئیه‌ی ۲۰۱۶" s={0.72} dark />
      <Badge x={540} y={540} k={pop(t, wn(156) - 0.1) * (1 - fade(t, coup - 0.2, coup))} text="نصفه‌شب" bg="#1d1512" fg="#ffcc33" s={52} />
      <Stamp x={540} y={440} k={lin(t, coup, coup + 0.15, 0, 1)} text="کودتا!" s={110} rot={-6} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S13 «اردوغان توی تعطیلات بود.» — a seaside hotel at night; Erdoğan in a light shirt, the sea behind him.
const S13: React.FC = () => {
  const t = useT();

  return (
    <Stage>
      <Bg id="s13sky" c={["#0a1022", "#20304e"]} />
      <Stars n={50} o={0.6} />
      <circle cx={820} cy={300} r={60} fill="#f4ecd0" />
      <Sea y={900} t={t} night />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={790 + Math.sin(t * 2 + i) * 10} y={920 + i * 16} width={60 - i * 4} height={5} fill="#f4ecd0" opacity={0.5} />)}
      <g><rect x={20} y={560} width={300} height={360} fill="#e8e0d0" stroke={INK} strokeWidth={5} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={44 + (i % 4) * 68} y={590 + Math.floor(i / 4) * 100} width={44} height={56} fill={i % 3 ? "#ffd27a" : "#3a4a6a"} stroke={INK} strokeWidth={2} />)}</g>
      <path d="M -50 1050 Q 300 990 600 1030 T 1130 1010 V 1960 H -50 Z" fill="#c8b490" />
      {[140, 940].map((x, i) => <g key={x} transform={`translate(${x} 1100) scale(${i ? -1 : 1} 1)`}>
        <path d="M 0 0 C -10 -160 10 -320 -10 -440" stroke="#5a4a2a" strokeWidth={24} fill="none" />
        {[-150, -110, -60, -20, 20, 60, 110, 150].map((r, j) => <path key={j} d="M 0 0 C 40 -40 110 -30 170 30 C 110 0 50 -6 0 0 Z" fill="#2a5a32" stroke={INK} strokeWidth={3} transform={`translate(-10 -440) rotate(${r + Math.sin(t * 1.5 + j) * 3})`} />)}
      </g>)}
      <At x={540} y={1450} h={980}><Erdogan variant="casual" mood="neutral" look={-0.4} blink={blinkAt(t, 2)} /></At>
      <TopScrim o={0.3} h={500} />
      <Badge x={540} y={360} k={pop(t, wn(167) - 0.1)} text="تعطیلات" bg="#1f6aa8" s={64} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S14 «با یه گوشی موبایل، از طریق تماس تصویری، اومد روی آنتن زنده‌ی تلویزیون.» — the phone with his face, then
// a studio TV with «زنده».
const S14: React.FC = () => {
  const t = useT();
  const a = cl(14);
  const tv = lin(t, wn(177) - 0.2, wn(177) + 0.3, 0, 1);
  return (
    <Stage>
      <Bg id="s14bg" c={["#141a2a", "#06080e"]} />
      <g opacity={1 - tv}>
        {[0, 1, 2].map((i) => { const k = ((t * 1.2 + i / 3) % 1); return <rect key={i} x={540 - 220 - k * 120} y={900 - 400 - k * 120} width={440 + k * 240} height={800 + k * 240} rx={60} fill="none" stroke="#7ad0ff" strokeWidth={6} opacity={0.5 * (1 - k)} />; })}
        <CallPhone x={540} y={900} s={pop(t, a, 0.4) * 1.7} t={t} rot={Math.sin(t * 2) * 2} />
        <Badge x={540} y={330} k={pop(t, wn(175) - 0.1)} text="تماسِ تصویری" bg="#1f8a3a" s={58} />
      </g>
      {tv > 0 && <g opacity={tv}>
        <TVFrame x={110} y={560} w={860} h={640} id="s14tv">
          <rect width={860} height={640} fill="#1a2a4a" />
          {Array.from({ length: 8 }, (_, i) => <rect key={i} x={i * 110} y={0} width={60} height={640} fill="#24365a" />)}
          <CallPhone x={430} y={330} s={1.15} t={t} />
          <rect x={0} y={560} width={860} height={80} fill="#c4161c" />
          <Txt x={430} y={614} s={44} fill="#fff">خبرِ فوری</Txt>
        </TVFrame>
        <LiveTag x={220} y={620} t={t} k={pop(t, wn(179) - 0.1)} />
      </g>}
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S15 «مجری گوشی رو جلوی دوربین گرفته بود؛ و اردوغان گفت: «بریزید توی خیابونا!»» — the presenter holds the phone up
// to the camera; his words in a bubble.
const S15: React.FC = () => {
  const t = useT();
  const a = cl(15);
  return (
    <Stage>
      <Bg id="s15bg" c={["#1a2a4a", "#0a1020"]} />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={i * 140} y={0} width={80} height={H} fill="#22345a" />)}
      {[160, 540, 920].map((lx) => <g key={lx}><path d={`M ${lx} 0 L ${lx - 140} 700 L ${lx + 140} 700 Z`} fill="#dfe8ff" opacity={0.06} /><rect x={lx - 40} y={-10} width={80} height={50} rx={10} fill="#2a2a30" stroke={INK} strokeWidth={4} /></g>)}
      <rect x={-50} y={1180} width={W + 100} height={800} fill="#0e1626" />
      <At x={380} y={1460} h={1040} flip><Anchor mood="neutral" wave={0.62} talk={talking(t, a, wn(188)) * 0.5} blink={blinkAt(t, 1)} /></At>
      <CallPhone x={640} y={780} s={1.1} rot={-6} t={t} />
      <StudioCam x={960} y={1180} s={0.75} />
      <LiveTag x={180} y={300} t={t} />
      <rect x={0} y={1290} width={W} height={90} fill="#c4161c" />
      <Txt x={540} y={1350} s={50} fill="#fff">کودتا در ترکیه</Txt>
      <Bubble x={640} y={380} k={pop(t, wn(192) - 0.1)} text="بریزید توی خیابونا!" s={58} dir={1} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S16 «مردم ریختن؛ جلوی تانک‌ها دراز کشیدن، و تا صبح کودتا شکست خورد.» — crowds with flags pour out; people lie down
// in front of a tank; the sky turns to dawn; «شکست خورد».
const S16: React.FC = () => {
  const t = useT();
  const a = cl(16);
  const dawn = lin(t, wn(202) - 0.2, wn(204), 0, 1);
  return (
    <Stage>
      <Bg id="s16n" c={["#05070f", "#1a2440"]} />
      <g opacity={dawn}><Bg id="s16d" c={["#f0a060", "#f8d8a8"]} /><circle cx={540} cy={lerp(t, wn(202), lineEnd(16) + 0.5, 1050, 820)} r={110} fill="#fff0c0" /></g>
      <Istanbul y={1000} c={dawn > 0.5 ? "#6a4a5a" : "#0e1220"} lit={1 - dawn} />
      <rect x={-50} y={1000} width={W + 100} height={1000} fill={dawn > 0.5 ? "#8a7a6a" : "#2a2a30"} />
      {[[600, 1120, 0, "man"], [720, 1110, 1, "woman"], [840, 1125, 2, "man"], [960, 1110, 3, "woman"], [1060, 1120, 4, "man"]].map(([x, y, s, k], i) => {
        const yy = (y as number) + lerp(t, a + i * 0.12, a + i * 0.12 + 0.6, 300, 0);
        return <At key={i} x={x as number} y={yy} h={460}><Civil seed={s as number} kind={k as "man" | "woman"} scarf={k === "woman" && i % 2 === 1} flag={i % 2 === 0} wave={0.85 + Math.sin(t * 4 + i) * 0.06} mood={dawn > 0.5 ? "smile" : "stern"} /></At>;
      })}
      <Puff x={250} y={1080} t={t} c="#5a5a5a" o={0.4} />
      <ModernTank x={260} y={1240} s={0.8} c="#4a5236" />
      {/* people lying down in front of the tank */}
      {[0, 1, 2].map((i) => <g key={i} opacity={fade(t, wn(197) + i * 0.15, wn(197) + i * 0.15 + 0.3)}><At x={1030 - i * 20} y={1250 + i * 85} h={380} rot={-90}><Civil seed={i + 1} kind={i === 1 ? "woman" : "man"} scarf={i === 1} mood="stern" /></At></g>)}
      <TopScrim o={0.35} h={500} />
      <Badge x={540} y={330} k={pop(t, a + 0.1) * (1 - fade(t, wn(204) - 0.2, wn(204)))} text="مردم ریختن" bg="#c4161c" s={60} />
      <Badge x={540} y={330} k={pop(t, wn(204) - 0.05)} text="کودتا شکست خورد" bg="#1f8a3a" s={60} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S17 «بیش از دویست و پنجاه نفر کشته شدن.» — candles and red carnations; «+۲۵۰ کشته».
const S17: React.FC = () => {
  const t = useT();

  return (
    <Stage>
      <Bg id="s17bg" c={["#14100e", "#050404"]} />
      <path d="M 540 120 V 1300" stroke="#6a5a44" strokeWidth={10} />
      <Flag x={540} y={470} w={300} t={t} pole={false} />
      {Array.from({ length: 9 }, (_, i) => <Candle key={i} x={110 + i * 108} y={1350 + (i % 2) * 40} t={t} s={1.1 + (i % 3) * 0.15} />)}
      {Array.from({ length: 7 }, (_, i) => <Carnation key={i} x={160 + i * 130} y={1460} rot={(i % 3 - 1) * 14} />)}
      <Counter x={540} y={930} k={pop(t, wn(209) - 0.1)} value="+۲۵۰" label="کشته" s={1.0} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S18 «بعد نوبت اردوغان بود: بیش از صد هزار نفر دستگیر یا اخراج شدن؛ از ارتش و دادگاه، تا مدرسه.» — the president
// stern; «+۱۰۰ هزار»; three chips: army, court, school.
const S18: React.FC = () => {
  const t = useT();
  const a = cl(18);
  const chip = (x: number, at: number, label: string, icon: React.ReactNode) => {
    const k = pop(t, at - 0.1);
    return k > 0 ? <g transform={`translate(${x} 1120) scale(${k})`}>
      <circle r={110} fill="#f4efe2" stroke={INK} strokeWidth={7} />
      {icon}
      <rect x={-label.length * 18 - 30} y={124} width={label.length * 36 + 60} height={70} rx={20} fill="#1d1512" />
      <Txt x={0} y={174} s={46} fill="#fff">{label}</Txt>
    </g> : null;
  };
  const sw = lin(t, wn(228) - 0.3, wn(228), 0, 1);
  return (
    <Stage>
      <Bg id="s18bg" c={["#3a0a10", "#120406"]} />
      <g opacity={1 - sw * 0.75}>
        <At x={540} y={1450} h={lerp(t, a, wn(219), 1000, 1080)}><Erdogan variant="old" mood="stern" talk={0} blink={blinkAt(t, 2)} /></At>
      </g>
      {Array.from({ length: 14 }, (_, i) => { const t0 = wn(224) + i * 0.12, k = lin(t, t0, t0 + 2.2, 0, 1); return k > 0 && k < 1 ? <g key={i} transform={`translate(${(i * 157) % 1000 + 40 + Math.sin(k * 6 + i) * 40} ${-60 + k * 1500}) rotate(${k * 300 + i * 40})`}><rect x={-50} y={-34} width={100} height={68} fill="#f4efe2" stroke={INK} strokeWidth={3} /><rect x={-34} y={-14} width={68} height={28} fill="none" stroke="#c4161c" strokeWidth={4} /></g> : null; })}
      <TopScrim o={0.4} h={600} />
      <Counter x={540} y={420} k={pop(t, wn(221) - 0.1)} value="+۱۰۰ هزار" label="دستگیر یا اخراج" s={0.95} />
      {chip(830, wn(229), "ارتش", <g><path d="M -70 20 C -70 -60 70 -60 70 20 Z" fill="#4a5a32" stroke={INK} strokeWidth={6} /><rect x={-80} y={14} width={160} height={16} rx={6} fill="#3a4a22" stroke={INK} strokeWidth={4} /></g>)}
      {chip(540, wn(231), "دادگاه", <Gavel x={10} y={-10} rot={-40} s={0.85} />)}
      {chip(250, wn(233), "مدرسه", <g><path d="M -70 -10 L 0 -60 L 70 -10 Z" fill="#c4161c" stroke={INK} strokeWidth={5} /><rect x={-60} y={-10} width={120} height={70} fill="#e8d4a8" stroke={INK} strokeWidth={5} /><rect x={-14} y={20} width={28} height={40} fill="#6a4a2a" /></g>)}
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S19 «یه سال بعد، با یه رفراندوم، قدرت نخست‌وزیر رو هم گرفت؛ و نخست‌وزیری برای همیشه حذف شد.» — a ballot «بله»
// into the box; the prime minister's name plate struck out and falling.
const S19: React.FC = () => {
  const t = useT();

  const by = lin(t, wn(239) - 0.3, wn(239) + 0.5, 520, 1030);
  const strike = lin(t, wn(249) - 0.2, wn(249) + 0.2, 0, 1);
  const fall = lin(t, wn(250), wn(250) + 0.6, 0, 1);
  return (
    <Stage>
      <Bg id="s19bg" c={["#f4e8cc", "#d8c49c"]} />
      <Rays x={300} y={1000} t={t} c="#fff0c0" o={0.25} />
      {(by < 1030) && <Ballot x={320} y={by} rot={-8} s={0.95} />}
      <BallotBox x={320} y={1400} s={1.7} />
      <g transform={`translate(0 ${fall * 500}) rotate(${fall * 25} 700 760)`} opacity={1 - fall}>
        <NamePlate x={700} y={760} k={pop(t, wn(240) - 0.1)} text="نخست‌وزیر" s={1.0} strike={strike} />
      </g>
      <At x={860} y={1450} h={720} opacity={fade(t, wn(240) - 0.2, wn(240) + 0.2)}><Erdogan variant="old" mood="smile" blink={blinkAt(t, 3)} /></At>
      <TopScrim o={0.35} h={560} />
      <Badge x={540} y={330} k={pop(t, wn(239) - 0.1)} text="رفراندوم" bg="#1f6aa8" s={62} />
      <YesMeter x={540} y={530} k={pop(t, wn(239) + 0.2) * (1 - fade(t, wn(247), wn(248) - 0.05))} v={lin(t, wn(239) + 0.3, wn(239) + 1.4, 0.5, 0.514)} />
      <Badge x={540} y={520} k={pop(t, wn(248) - 0.05)} text="برای همیشه حذف شد" bg="#c4161c" s={54} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S20 «اون پسربچه‌ای که توی خیابون نون کنجدی می‌فروخت، الان بیشتر از بیست ساله ترکیه رو اداره می‌کنه.» — the split
// frame again; «+۲۰ سال».
const S20: React.FC = () => {
  const t = useT();
  const a = cl(20);
  return (
    <Stage>
      <Split t={t} a={a} />
      <TopScrim o={0.6} h={560} />
      <Counter x={540} y={360} k={pop(t, wn(260) - 0.1)} value="+۲۰ سال" label="در قدرت" s={0.9} />
      <Vignette o={0.4} />
    </Stage>
  );
};

const SCENE_LIST: React.FC[] = [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20];
const SCENES: [number, number, React.FC][] = SCENE_LIST.map((C, k) => [cl(k), k + 1 < SCENE_LIST.length ? cl(k + 1) : END, C]);

// ── captions (same look as the earlier videos); spoken years shown as digits
type Chunk = { a: number; b: number; words: string[]; key: number };
const YEARS: [number, number, string][] = [[10, 17, "۱۹۵۴،"], [49, 56, "۱۹۹۴،"], [61, 68, "۱۹۹۷،"], [113, 117, "۲۰۰۲،"], [135, 139, "۲۰۰۳،"], [150, 155, "۱۵ ژوئیه‌ی ۲۰۱۶،"], [209, 211, "۲۵۰"], [221, 222, "۱۰۰ هزار"]];
const mergeYears = (WS: [number, number, string][]) => {
  const out: [number, number, string][] = [];
  for (let i = 0; i < WS.length; i++) {
    const y = YEARS.find((g) => g[0] === i);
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
    if (w[2].includes(" ") && cur.length) flush();
    cur.push(w);
    if (/[،.:»؟!؛…]$/.test(w[2]) || cur.length >= 3 || w[1] - cur[0][0] > 1.1 || w[2].includes(" ")) flush();
  }
  flush();
  return out.map((c, i) => ({ ...c, a: Math.max(0, c.a - 0.05), b: i + 1 < out.length ? Math.min(out[i + 1].a - 0.05, c.b + 1.2) : c.b + 0.4 }));
};
const CHUNKS = mkChunks(mergeYears(WORDS));
const show = (w: string) => w.replace(/[«»]/g, "").replace(/[ً-ْ]/g, "");
const Captions: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const c = CHUNKS.find((k) => t >= k.a && t < k.b);
  if (!c) return null;
  const pop2 = interpolate(t - c.a, [0, 0.12], [0.86, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 300 }}>
      <div style={{ direction: "rtl", fontFamily: FONT_NUM, fontSize: 58, lineHeight: 1.25, textAlign: "center", padding: "0 120px", whiteSpace: "nowrap", transform: `scale(${pop2})`,
        WebkitTextStroke: "9px #000", paintOrder: "stroke fill", textShadow: "0 5px 0 rgba(0,0,0,0.4)" }}>
        {c.words.map((w, i) => <span key={i} style={{ color: i === c.key ? "#ffcc33" : "#ffffff" }}>{show(w)}{i < c.words.length - 1 ? " " : ""}</span>)}
      </div>
    </AbsoluteFill>
  );
};

export const V20: React.FC<{ withAudio: boolean }> = ({ withAudio }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => <Sequence key={i} from={fr(a)} durationInFrames={Math.max(1, fr(b) - fr(a))}><SceneStart.Provider value={fr(a) / FPS}><C /></SceneStart.Provider></Sequence>)}
    <Captions />
    {withAudio && <Audio src={staticFile("vo20/narration.mp3")} />}
  </AbsoluteFill>
);

// cover: the split frame with the two-line title and a red label
export const V20Cover: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <SceneStart.Provider value={2}><CoverInner /></SceneStart.Provider>
  </AbsoluteFill>
);
const CoverInner: React.FC = () => {
  const t = 2;
  return (
    <Stage>
      <Split t={t} a={0} title dy={130} />
      <Txt x={540} y={470} s={190} fill="#ffcc33" stroke="#000" sw={16}>اردوغان</Txt>
      <Txt x={540} y={600} s={74} fill="#fff" stroke="#000" sw={11}>از نون‌فروشی تا ریاست‌جمهوری؟</Txt>
      <g transform="translate(540 1600)">
        <rect x={-260} y={-58} width={520} height={100} rx={18} fill="#c4161c" stroke={INK} strokeWidth={6} />
        <Txt x={0} y={14} s={56} fill="#fff">ترکیه، ۱۹۵۴ تا امروز</Txt>
      </g>
      <Vignette o={0.4} />
    </Stage>
  );
};
