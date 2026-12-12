import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { Julani } from "../characters/JulaniCast";
import { Bashar, Fighter } from "../characters/SyriaCast";
import { Baghdadi, IsFlag } from "../characters/Baghdadi";
import { ExOfficer, Kid } from "../characters/BuccaCast";
import { Soldier } from "../characters/Soldier";
import { Saddam } from "../characters/Saddam";
import { Gaddafi } from "../characters/Gaddafi";
import { Palm, Place } from "../v01/props";
import { MajaraLogo } from "../v02/Video";
import { Fence, GeoMap, Pin, PLACES, Tent, Tower, geo } from "../v02/props";
import { Jet, USFlag } from "../v03/props";
import { Fireball } from "../v06/props";
import { INK, MapArrow, Wire, WCDefs } from "../v07/props";
import { Abrams, Humvee, Technical, Tracers } from "../v08/props";
import { Ball, Diploma, EyeChart, Goal, Malwiya, Rahl, Sign, SmallMosque, Striker } from "./props";
import { AUDIO_LEN, WORDS } from "./words";
import { AUDIO_LEN_YT, WORDS_YT } from "./words-yt";

// Video 09 — Abu Bakr al-Baghdadi, "the mosque team's Maradona". Persian narration, voice: Peyman (as in the Saddam
// video). 1080x1920, 30 fps. Times are seconds of public/vo9/narration-insta.mp3 (the YouTube file is identical up
// to word 280, then has its own ending line); word i starts at WORDS[i][0].
const W = 1080, H = 1920;
const FPS = 30;
const TAIL = -0.12; // end right where the voice ends: no silence before the sponsor
export const V09_FRAMES = Math.round((AUDIO_LEN + TAIL) * FPS);
export const V09_FRAMES_YT = Math.round((AUDIO_LEN_YT + TAIL) * FPS);
const fr = (t: number) => Math.min(Math.max(V09_FRAMES, V09_FRAMES_YT), Math.round(t * FPS));
const ws = (i: number) => WORDS[i][0];
const cut = (i: number) => (i === 0 ? 0 : Math.max(WORDS[i - 1][1] + 0.05, WORDS[i][0] - 0.03));
const SceneStart = React.createContext(0);
const useT = () => React.useContext(SceneStart) + useCurrentFrame() / FPS;
const ease = Easing.bezier(0.45, 0, 0.25, 1);
const lerp = (t: number, a: number, b: number, v0: number, v1: number) =>
  interpolate(t, [a, b], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
const lin = (t: number, a: number, b: number, v0: number, v1: number) =>
  interpolate(t, [a, b], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
const pop = (t: number, a: number, d = 0.35) => interpolate(t, [a, a + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.back(1.8)) });
const fade = (t: number, a: number, b: number) => lin(t, a, b, 0, 1);
const blinkAt = (t: number, seed = 0) => { const k = (t * 30 + seed * 37) % 110; return k < 5 ? 1 - Math.abs(k - 2.5) / 2.5 : 0; };
const talkAt = (t: number) => (Math.sin(t * 19) + 1) / 2 * (0.6 + 0.4 * Math.sin(t * 7.3));
const fa = (n: number | string) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);
export const faGroup = (n: number) => fa(Math.round(n).toLocaleString("en-US")).replace(/,/g, "٬");

const Cam: React.FC<{ z: number; cx?: number; cy?: number; dx?: number; dy?: number; children: React.ReactNode }> = ({ z, cx = W / 2, cy = H / 2, dx = 0, dy = 0, children }) => (
  <g transform={`translate(${cx + dx} ${cy + dy}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>
);
const Stage: React.FC<{ children: React.ReactNode; filter?: string }> = ({ children, filter }) => (
  <AbsoluteFill style={filter ? { filter } : undefined}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}><WCDefs />{children}</svg></AbsoluteFill>
);
const Vignette: React.FC<{ o?: number; inner?: number }> = ({ o = 0.45, inner = 55 }) => {
  const id = `vg${Math.round(o * 100)}_${inner}`;
  return (
    <g pointerEvents="none">
      <defs><radialGradient id={id} cx="50%" cy="45%" r="75%"><stop offset={`${inner}%`} stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000" stopOpacity={o} /></radialGradient></defs>
      <rect x={0} y={0} width={W} height={H} fill={`url(#${id})`} />
    </g>
  );
};
// film grain + flicker for the old-film eras
export const Film: React.FC<{ t: number; o?: number }> = ({ t, o = 1 }) => {
  const f = Math.floor(t * 24);
  return (
    <g opacity={o} pointerEvents="none">
      {Array.from({ length: 3 }, (_, i) => <path key={i} d={`M ${((f * 137 + i * 389) % W)} 0 V ${H}`} stroke="#fff" strokeWidth={1.5} opacity={((f + i) % 5 === 0) ? 0.25 : 0} />)}
      {Array.from({ length: 14 }, (_, i) => <circle key={`d${i}`} cx={(f * 211 + i * 523) % W} cy={(f * 97 + i * 311) % H} r={1.5 + ((f + i) % 3)} fill="#000" opacity={0.25} />)}
      <rect width={W} height={H} fill="#000" opacity={0.03 + 0.03 * Math.abs(Math.sin(f * 1.7))} />
    </g>
  );
};
const Flash: React.FC<{ t: number; at: number; d?: number; color?: string }> = ({ t, at, d = 0.25, color = "#fff" }) => {
  const o = t >= at && t < at + d ? 1 - (t - at) / d : 0;
  return o > 0 ? <rect x={-200} y={-200} width={W + 400} height={H + 400} fill={color} opacity={o} /> : null;
};
const Txt: React.FC<{ x: number; y: number; s: number; children: React.ReactNode; fill?: string; o?: number; stroke?: string; sw?: number }> = ({ x, y, s, children, fill = INK, o = 1, stroke, sw = 0 }) => (
  <text x={x} y={y} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={s} fill={fill} opacity={o} stroke={stroke} strokeWidth={sw} paintOrder="stroke">{children}</text>
);
const Latin: React.FC<{ x: number; y: number; s: number; children: React.ReactNode; fill?: string; o?: number; anchor?: "middle" | "start" | "end"; serif?: boolean; ls?: number }> = ({ x, y, s, children, fill = INK, o = 1, anchor = "middle", serif, ls = 0 }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={serif ? "Georgia, 'Times New Roman', serif" : "Arial, Helvetica, sans-serif"} fontWeight={900} fontSize={s} fill={fill} opacity={o} letterSpacing={ls}>{children}</text>
);
const Badge: React.FC<{ x: number; y: number; k: number; text: string; bg?: string; fg?: string; s?: number; rot?: number }> = ({ x, y, k, text, bg = "#c4161c", fg = "#fff", s = 60, rot = 0 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
    <rect x={-(text.length * s * 0.3 + 40)} y={-s * 0.85} width={text.length * s * 0.6 + 80} height={s * 1.5} rx={s * 0.4} fill={bg} stroke={INK} strokeWidth={6} />
    <Txt x={0} y={s * 0.3} s={s} fill={fg}>{text}</Txt>
  </g>
) : null;
const At: React.FC<{ x: number; y: number; h: number; flip?: boolean; rot?: number; opacity?: number; children: React.ReactElement<{ height?: number }> }> = ({ x, y, h, flip, rot, opacity, children }) => (
  <Place x={x} y={y} h={h} flip={flip} rot={rot} opacity={opacity}>{React.cloneElement(children, { height: h })}</Place>
);
// a 400x800 rig cropped to the whole head and a little of the shoulders, fitted into a w x h box (top-left at x,y)
const Crop: React.FC<{ x: number; y: number; w: number; h: number; children: React.ReactElement<{ height?: number }> }> = ({ x, y, w, h, children }) => {
  const vw = (480 * w) / h;
  return <svg x={x} y={y} width={w} height={h} viewBox={`${200 - vw / 2} 46 ${vw} 480`}>{React.cloneElement(children, { height: 800 })}</svg>;
};
// a framed photo (centre x,y, photo width w, 2:3) — sepia studio portrait
const Framed: React.FC<{ x: number; y: number; w: number; k?: number; rot?: number; bg?: string; frame?: string; label?: string; sepia?: boolean; children: React.ReactElement<{ height?: number }> }> = ({ x, y, w, k = 1, rot = 0, bg = "#d8ccb4", frame = "#f4f1ea", label, sepia = true, children }) => {
  if (k <= 0) return null;
  const h = w * 1.4;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
      <rect x={-w / 2 - 16} y={-h / 2 - 16} width={w + 32} height={h + 32 + (label ? 70 : 0)} fill="#000" opacity={0.3} transform="translate(10 12)" />
      <rect x={-w / 2 - 16} y={-h / 2 - 16} width={w + 32} height={h + 32 + (label ? 70 : 0)} fill={frame} stroke={INK} strokeWidth={5} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={bg} />
      <Crop x={-w / 2} y={-h / 2} w={w} h={h}>{children}</Crop>
      {sepia && <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#a07840" opacity={0.18} />}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="none" stroke={INK} strokeWidth={4} />
      {label && <Txt x={0} y={h / 2 + 60} s={Math.min(46, w * 0.17)}>{label}</Txt>}
    </g>
  );
};
const Walker: React.FC<{ t: number; t0: number; t1: number; x0: number; x1?: number; y0: number; y1: number; h0: number; h1: number; seed?: number; flip?: boolean; children: React.ReactElement<{ height?: number }> }> = ({ t, t0, t1, x0, x1, y0, y1, h0, h1, seed = 0, flip, children }) => {
  const k = lin(t, t0, t1, 0, 1);
  const h = h0 + (h1 - h0) * k;
  const bob = Math.abs(Math.sin(t * 7 + seed)) * h * 0.02;
  return <At x={x0 + ((x1 ?? x0) - x0) * k} y={y0 + (y1 - y0) * k - bob} h={h} flip={flip} rot={Math.sin(t * 7 + seed) * 2.5}>{children}</At>;
};
const Sky: React.FC<{ top: string; bot: string; id: string; h?: number }> = ({ top, bot, id, h = H }) => (
  <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bot} /></linearGradient></defs><rect x={-300} y={-300} width={W + 600} height={h + 300} fill={`url(#${id})`} /></g>
);
const Clouds: React.FC<{ t: number; y: number; color?: string; o?: number; speed?: number }> = ({ t, y, color = "#fff", o = 0.8, speed = 20 }) => (
  <g fill={color} opacity={o}>{Array.from({ length: 4 }, (_, i) => {
    const x = ((i * 380 - t * speed) % 1500 + 1500) % 1500 - 260;
    return <g key={i} transform={`translate(${x} ${y + (i % 2) * 120})`}><ellipse rx={130} ry={44} /><ellipse cx={-70} cy={10} rx={80} ry={34} /><ellipse cx={80} cy={8} rx={90} ry={36} /></g>;
  })}</g>
);
// a period counter card (black, gold digits)
const Counter: React.FC<{ x: number; y: number; k: number; value: string; label?: string; s?: number; fg?: string }> = ({ x, y, k, value, label, s = 1, fg = "#ffcc33" }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k * s})`}>
    <rect x={-330} y={-90} width={660} height={label ? 230 : 160} rx={22} fill="#111" stroke={fg} strokeWidth={6} opacity={0.92} />
    <rect x={-330} y={-90} width={660} height={label ? 230 : 160} rx={22} fill="#111" stroke={fg} strokeWidth={6} opacity={0.92} />
    <Txt x={0} y={30} s={100} fill={fg}>{value}</Txt>
    {label && <Txt x={0} y={110} s={48} fill="#fff">{label}</Txt>}
  </g>
) : null;

// ── shared scenery ─────────────────────────────────────────────────────────────────────────────────────────────
const Ground: React.FC<{ y: number; c: string; c2?: string }> = ({ y, c, c2 }) => (
  <g><rect x={-200} y={y} width={W + 400} height={H - y + 300} fill={c} />{c2 && Array.from({ length: 30 }, (_, i) => <ellipse key={i} cx={(i * 137) % W} cy={y + 20 + ((i * 71) % (H - y))} rx={30 + (i % 4) * 14} ry={6} fill={c2} opacity={0.5} />)}</g>
);
const Stars: React.FC<{ n?: number; o?: number }> = ({ n = 60, o = 1 }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, i) => <circle key={i} cx={(i * 211) % W} cy={(i * 97) % 1000} r={1.5 + (i % 3)} fill="#fff" opacity={0.35 + (i % 5) * 0.12} />)}</g>
);
const Minaret: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#3a3040" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={c}><rect x={-16} y={-300} width={32} height={300} /><rect x={-26} y={-220} width={52} height={14} /><path d="M -18 -300 Q 0 -360 18 -300 Z" /></g>
);
// a skyline silhouette: flat roofs, domes, minarets, an optional mountain (Qasioun) behind
const Skyline: React.FC<{ y: number; c: string; hill?: string; lit?: number; t?: number }> = ({ y, c, hill, lit = 0 }) => (
  <g>
    {hill && <path d={`M -50 ${y - 160} Q 250 ${y - 420} 560 ${y - 300} Q 820 ${y - 210} 1130 ${y - 330} V ${y} H -50 Z`} fill={hill} />}
    <path d={`M -20 ${y} V ${y - 120} H 80 V ${y - 170} H 170 V ${y - 110} H 260 V ${y - 200} H 330 V ${y - 140} H 470 V ${y - 120} H 640 V ${y - 180} H 760 V ${y - 100} H 860 V ${y - 160} H 960 V ${y - 130} H 1100 V ${y} Z`} fill={c} />
    <path d={`M 470 ${y - 120} C 470 ${y - 260} 640 ${y - 260} 640 ${y - 120} Z`} fill={c} />
    <Minaret x={430} y={y - 100} c={c} /><Minaret x={690} y={y - 120} s={0.9} c={c} /><Minaret x={210} y={y - 100} s={0.7} c={c} />
    {lit > 0 && Array.from({ length: 26 }, (_, i) => <rect key={i} x={(i * 41) % 1080} y={y - 30 - ((i * 37) % 120)} width={12} height={16} fill="#ffd27a" opacity={lit * ((i % 3) ? 0.9 : 0.4)} />)}
  </g>
);
// a name plate (desk sign)
const NamePlate: React.FC<{ x: number; y: number; k: number; text: string; s?: number; bg?: string; fg?: string; strike?: number; rot?: number }> = ({ x, y, k, text, s = 1, bg = "#1d2b4a", fg = "#f4e6c0", strike = 0, rot = 0 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k * s})`}>
    <path d={`M ${-text.length * 22 - 50} 40 L ${-text.length * 22 - 30} -50 L ${text.length * 22 + 30} -50 L ${text.length * 22 + 50} 40 Z`} fill="#8a6234" stroke={INK} strokeWidth={5} />
    <rect x={-text.length * 22 - 26} y={-44} width={text.length * 44 + 52} height={74} rx={6} fill={bg} stroke="#d8b25a" strokeWidth={4} />
    <Txt x={0} y={8} s={50} fill={fg}>{text}</Txt>
    {strike > 0 && <path d={`M ${-text.length * 22 - 40} -20 L ${-text.length * 22 - 40 + (text.length * 44 + 80) * strike} ${-20 + 50 * strike}`} stroke="#e2372b" strokeWidth={14} strokeLinecap="round" />}
  </g>
) : null;

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════

// ── V09 bits ─────────────────────────────────────────────────────────────────────────────────────────────────────
const KIT: [string, string] = ["#1f8a4c", "#f4f1ea"]; // the mosque team: green and white
const RIVAL: [string, string] = ["#c0392b", "#f4f1ea"];
// a footballer (Baghdadi's teammates / rivals): a Civilian-free simple rig built from the Baghdadi football variant
// would carry his face, so teammates are Fighter-free cartoon players drawn here
const Player: React.FC<{ kit: [string, string]; num: string; tone?: number; hair?: string; run?: number; height?: number; cheer?: number }> = ({ kit, num, tone = 0, hair = "#241a14", run = 0, height = 800, cheer = 0 }) => {
  const skin = ["#d9a888", "#c99274", "#b07a5c"][Math.round(tone * 2)];
  const a = Math.sin(run) * 24, arm = cheer * 150;
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <g transform={`rotate(${a} 180 640)`}><path d="M 176 640 L 170 756" stroke={skin} strokeWidth={24} strokeLinecap="round" /><path d="M 174 690 L 170 754" stroke={kit[0]} strokeWidth={27} strokeLinecap="round" /><ellipse cx={160} cy={764} rx={24} ry={10} fill={INK} /></g>
      <g transform={`rotate(${-a} 224 640)`}><path d="M 224 640 L 230 756" stroke={skin} strokeWidth={24} strokeLinecap="round" /><path d="M 226 690 L 230 754" stroke={kit[0]} strokeWidth={27} strokeLinecap="round" /><ellipse cx={240} cy={764} rx={24} ry={10} fill={INK} /></g>
      <g transform={`rotate(${-arm - a * 0.6} 296 470)`}><path d="M 296 470 Q 322 540 312 612" stroke={kit[0]} strokeWidth={26} fill="none" strokeLinecap="round" /><path d="M 313 534 Q 318 572 312 612" stroke={skin} strokeWidth={22} fill="none" strokeLinecap="round" /><circle cx={312} cy={618} r={13} fill={skin} stroke={INK} strokeWidth={4} /></g>
      <g transform={`rotate(${arm + a * 0.6} 104 470)`}><path d="M 104 470 Q 78 540 88 612" stroke={kit[0]} strokeWidth={26} fill="none" strokeLinecap="round" /><path d="M 87 534 Q 82 572 88 612" stroke={skin} strokeWidth={22} fill="none" strokeLinecap="round" /><circle cx={88} cy={618} r={13} fill={skin} stroke={INK} strokeWidth={4} /></g>
      <clipPath id={`pl${kit[0].slice(1)}${num}`}><path d="M 200 398 C 292 398 312 482 308 566 C 304 640 264 676 200 676 C 136 676 96 640 92 566 C 88 482 108 398 200 398 Z" /></clipPath>
      <path d="M 200 398 C 292 398 312 482 308 566 C 304 640 264 676 200 676 C 136 676 96 640 92 566 C 88 482 108 398 200 398 Z" fill={kit[0]} />
      <g clipPath={`url(#pl${kit[0].slice(1)}${num})`}>{[-1, 0, 1].map((k) => <rect key={k} x={182 + k * 72} y={390} width={36} height={300} fill={kit[1]} />)}<rect x={80} y={606} width={240} height={80} fill="#f4f1ea" /></g>
      <path d="M 200 398 C 292 398 312 482 308 566 C 304 640 264 676 200 676 C 136 676 96 640 92 566 C 88 482 108 398 200 398 Z" fill="none" stroke={INK} strokeWidth={6} />
      <path d="M 92 606 H 308" stroke={INK} strokeWidth={4} />
      <text x={200} y={548} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={900} fontSize={80} fill={kit[0]} stroke="#fff" strokeWidth={7} paintOrder="stroke">{num}</text>
      <path d="M 172 360 L 172 404 L 228 404 L 228 360 Z" fill={skin} stroke={INK} strokeWidth={4} />
      <ellipse cx={110} cy={262} rx={15} ry={25} fill={skin} stroke={INK} strokeWidth={5} />
      <ellipse cx={290} cy={262} rx={15} ry={25} fill={skin} stroke={INK} strokeWidth={5} />
      <path d="M 200 130 C 262 130 288 176 288 240 C 288 320 262 384 200 390 C 138 384 112 320 112 240 C 112 176 138 130 200 130 Z" fill={skin} stroke={INK} strokeWidth={6} />
      <path d="M 112 236 C 102 166 144 120 200 118 C 258 120 298 166 288 236 C 280 196 262 176 240 170 C 210 180 180 180 156 170 C 136 180 120 200 112 236 Z" fill={hair} stroke={INK} strokeWidth={5} />
      <g fill="#2a1a10"><ellipse cx={162} cy={262} rx={8} ry={10} /><ellipse cx={238} cy={262} rx={8} ry={10} /></g>
      <path d="M 146 236 q 16 -8 32 -2 M 222 234 q 16 -6 32 2" stroke={hair} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M 196 270 q -8 26 6 30" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
      {cheer > 0.3 ? <ellipse cx={200} cy={340} rx={20} ry={16} fill="#5a1f18" stroke={INK} strokeWidth={3} /> : <path d="M 176 334 Q 200 348 224 334" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />}
      <path d="M 140 300 C 150 360 250 360 260 300 C 250 336 150 336 140 300 Z" fill={hair} opacity={0.25} />
    </svg>
  );
};
// a speech bubble with Persian text; tail points down-left (dir=-1) or down-right (dir=1)
const Bubble: React.FC<{ x: number; y: number; k: number; text: string; s?: number; dir?: 1 | -1; fill?: string; fg?: string }> = ({ x, y, k, text, s = 56, dir = -1, fill = "#fff", fg = INK }) => {
  if (k <= 0) return null;
  const w = text.length * s * 0.55 + 80, h = s * 1.7;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <path d={`M ${dir * 30} ${h / 2 - 4} L ${dir * 70} ${h / 2 + 60} L ${dir * 90} ${h / 2 - 4} Z`} fill={fill} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={fill} stroke={INK} strokeWidth={5} />
      <path d={`M ${dir * 34} ${h / 2 - 6} L ${dir * 86} ${h / 2 - 6}`} stroke={fill} strokeWidth={8} />
      <Txt x={0} y={s * 0.34} s={s} fill={fg}>{text}</Txt>
    </g>
  );
};
// a dusty neighbourhood pitch next to the mosque: sky, back wall, mosque and palms behind, dirt ground with lines
const Pitch: React.FC<{ t: number; dusk?: number }> = ({ t, dusk = 0 }) => (
  <g>
    <Sky top={dusk ? "#f0a35a" : "#8fc4e4"} bot={dusk ? "#f6d7a0" : "#e8eef0"} id={`pSky${dusk}`} />
    <Clouds t={t} y={300} o={0.7} speed={12} />
    <SmallMosque x={300} y={1050} s={0.9} />
    <Palm x={820} y={1060} s={0.9} />
    <Palm x={980} y={1080} s={0.7} lean={-6} />
    <rect x={-40} y={980} width={W + 80} height={90} fill="#d9c49c" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${i * 100} 980 v 90`} stroke="#c2ad84" strokeWidth={3} />)}
    <Ground y={1066} c="#c9a86e" c2="#b8955a" />
    <path d="M -50 1250 Q 540 1210 1130 1250" stroke="#f4efe2" strokeWidth={8} fill="none" opacity={0.8} />
    <ellipse cx={540} cy={1420} rx={260} ry={60} stroke="#f4efe2" strokeWidth={8} fill="none" opacity={0.7} />
  </g>
);
const BagAt: React.FC<{ x: number; y: number; h: number; flip?: boolean; opacity?: number } & React.ComponentProps<typeof Baghdadi>> = ({ x, y, h, flip, opacity, ...p }) => (
  <Place x={x} y={y} h={h} flip={flip} opacity={opacity}><Baghdadi {...p} height={h} /></Place>
);
const Stamp: React.FC<{ x: number; y: number; k: number; text: string; color?: string; s?: number; rot?: number }> = ({ x, y, k, text, color = "#c4161c", s = 70, rot = -10 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${1 + (1 - k) * 1.6})`} opacity={k}>
    <rect x={-(text.length * s * 0.3 + 40)} y={-s * 0.9} width={text.length * s * 0.6 + 80} height={s * 1.6} rx={14} fill="none" stroke={color} strokeWidth={10} />
    <Txt x={0} y={s * 0.32} s={s} fill={color}>{text}</Txt>
  </g>
) : null;

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════
// S1 «هم‌تیمی‌هاش بهش می‌گفتن «مارادونای تیم»؛» — a dusty pitch by the mosque: the #10 in green and white dribbles past
// a defender, the ball sails in; teammates throw their arms up: «مارادونا!»
const S1: React.FC = () => {
  const t = useT();
  const a = cut(0), b = cut(5);
  const kick = ws(3);
  const bx = t < kick ? lerp(t, a, kick, 300, 600) : lerp(t, kick, kick + 0.6, 600, 820);
  const by = t < kick ? 1650 - Math.abs(Math.sin(t * 9)) * 30 : lerp(t, kick, kick + 0.6, 1640, 1150);
  return (
    <Stage>
      <Cam z={lerp(t, a, b, 1.0, 1.06)} cy={1300}>
        <Pitch t={t} />
        <Goal x={820} y={1200} s={0.75} shake={t > kick + 0.6 && t < kick + 1.1 ? Math.sin(t * 40) : 0} />
        <g opacity={0.95}><At x={140} y={1330} h={420}><Player kit={KIT} num="7" tone={0.5} cheer={lerp(t, kick + 0.6, kick + 0.9, 0, 1)} /></At></g>
        <At x={960} y={1360} h={440} flip><Player kit={KIT} num="4" tone={1} hair="#3a2a1e" cheer={lerp(t, kick + 0.65, kick + 0.95, 0, 1)} /></At>
        <At x={lerp(t, a, kick, 780, 720)} y={1560} h={600} flip><Player kit={RIVAL} num="5" tone={0.5} run={t * 8} /></At>
        <Walker t={t} t0={a} t1={kick} x0={260} x1={500} y0={1690} y1={1680} h0={860} h1={880} seed={1}><Baghdadi variant="football" kit={KIT} blink={blinkAt(t, 1)} /></Walker>
        <Ball x={bx} y={by} r={lerp(t, kick, kick + 0.6, 34, 18)} rot={t * 400} />
      </Cam>
      <Bubble x={300} y={560} k={pop(t, ws(3) + 0.3)} text="مارادونا!" s={80} dir={-1} />
      <Bubble x={800} y={430} k={pop(t, ws(4))} text="مارادونای تیم!" s={64} dir={1} fill="#ffcc33" />
      <Vignette o={0.3} />
    </Stage>
  );
};

// S2 «چند سال بعد، شد خطرناک‌ترین مرد دنیا.» — the frame freezes and tears: behind it the black flag and the caliph;
// a $25,000,000 wanted poster slams in
const S2: React.FC = () => {
  const t = useT();
  const a = cut(5), b = cut(12);
  const turn = ws(8);
  return (
    <Stage>
      {t < turn ? (
        <g style={{ filter: "sepia(0.8)" }}>
          <Pitch t={a} />
          <BagAt x={540} y={1800} h={800} variant="football" kit={KIT} />
          <rect width={W} height={H} fill="#e8d8b0" opacity={lerp(t, a, turn, 0.1, 0.5)} />
        </g>
      ) : (
        <g>
          <rect width={W} height={H} fill="#141114" />
          <g opacity={0.9} transform="translate(170 560)"><IsFlag w={740} t={t} pole={false} /></g>
          <rect width={W} height={H} fill="#000" opacity={0.35} />
          <BagAt x={540} y={1860} h={lerp(t, turn, b, 1100, 1180)} variant="caliph" mood="stern" blink={blinkAt(t, 2)} />
          <Badge x={540} y={420} k={pop(t, ws(9), 0.4)} text="خطرناک‌ترین مرد دنیا" bg="#c4161c" s={66} />
          <g transform={`translate(860 1080) rotate(8) scale(${pop(t, ws(10), 0.4)})`}>
            <rect x={-150} y={-60} width={300} height={120} rx={12} fill="#ffcc33" stroke={INK} strokeWidth={6} />
            <Latin x={0} y={20} s={56}>$25M</Latin>
          </g>
        </g>
      )}
      <Flash t={t} at={turn} d={0.3} />
      <Vignette o={0.45} />
    </Stage>
  );
};


// HOOK (words 0–11) «هم‌تیمی‌هاش بهش می‌گفتن «مارادونای تیم»؛ چند سال بعد، شد خطرناک‌ترین مرد دنیا.» — split screen, as
// on the V08 cover: left, under stadium floodlights, the #10 in a garnet-and-blue striped kit with the ball; right,
// in the dark, the caliph in black before the black flag. The right side lights up on «چند سال بعد».
const BARCA: [string, string, string, string] = ["#fbfaf5", "#75aadb", "#1d1d24", "#1d2b5a"]; // Maradona's Argentina: sky-blue and white stripes, black shorts
const SHook: React.FC = () => {
  const t = useT();
  const later = ws(5), danger = ws(9);
  const inL = lerp(t, 0, 0.35, -600, 0), inR = lerp(t, 0, 0.35, 600, 0);
  const lit = lerp(t, later, later + 0.5, 0.22, 1);
  const bt = (t * 2.2) % 1, ballY = 1790 - Math.sin(bt * Math.PI) * 230;
  const L = "M -20 -20 L 660 -20 L 420 1940 L -20 1940 Z", R = "M 660 -20 L 1100 -20 L 1100 1940 L 420 1940 Z";
  return (
    <Stage>
      <defs>
        <clipPath id="hkL"><path d={L} /></clipPath><clipPath id="hkR"><path d={R} /></clipPath>
        <linearGradient id="hkSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#07122c" /><stop offset="1" stopColor="#1d3f74" /></linearGradient>
        <radialGradient id="hkLamp"><stop offset="0" stopColor="#fffbe0" stopOpacity="0.95" /><stop offset="1" stopColor="#fffbe0" stopOpacity="0" /></radialGradient>
        <linearGradient id="hkDark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b0809" /><stop offset="1" stopColor="#2a1012" /></linearGradient>
      </defs>
      {/* left: the stadium at night */}
      <g transform={`translate(${inL} 0)`}><g clipPath="url(#hkL)">
        <rect width={W} height={H} fill="url(#hkSky)" />
        {[[90, 300], [520, 260]].map(([x, y], i) => (
          <g key={i}><path d={`M ${x} ${y} L ${x - 160} 1100 L ${x + 160} 1100 Z`} fill="#fffbe0" opacity={0.07} />
            <circle cx={x} cy={y} r={160} fill="url(#hkLamp)" opacity={0.5 + 0.1 * Math.sin(t * 9 + i)} />
            <rect x={x - 46} y={y - 22} width={92} height={44} rx={6} fill="#e8eef4" stroke={INK} strokeWidth={4} />
            {[0, 1, 2].map((k) => <circle key={k} cx={x - 28 + k * 28} cy={y} r={9} fill="#fffde8" />)}</g>
        ))}
        {/* the stands: rows of fans in garnet and blue, flickering phone lights */}
        <path d="M -20 1080 L -20 880 Q 300 820 700 860 L 700 1080 Z" fill="#14213d" />
        {Array.from({ length: 70 }, (_, i) => {
          const x = (i * 53) % 700, y = 900 + ((i * 37) % 150);
          return <circle key={i} cx={x} cy={y + Math.abs(Math.sin(t * 6 + i)) * -6} r={11} fill={i % 3 === 0 ? "#75aadb" : i % 3 === 1 ? "#fbfaf5" : "#f5c518"} opacity={0.75} />;
        })}
        {Array.from({ length: 12 }, (_, i) => <circle key={`p${i}`} cx={(i * 97) % 680} cy={910 + ((i * 61) % 120)} r={4} fill="#fff" opacity={Math.sin(t * 5 + i) > 0.3 ? 0.9 : 0.2} />)}
        <rect x={-20} y={1070} width={720} height={900} fill="#2f7d3c" />
        {Array.from({ length: 7 }, (_, i) => <rect key={i} x={-20} y={1070 + i * 130} width={720} height={65} fill="#378a45" />)}
        <path d="M -20 1300 Q 340 1260 700 1300" stroke="#e8f2e8" strokeWidth={7} fill="none" opacity={0.7} />
        <Cam z={lerp(t, 0, 6, 1.0, 1.05)} cx={300} cy={1700}>
          <At x={250} y={1780} h={1120}><Baghdadi variant="football" kit={BARCA} blink={blinkAt(t, 1)} look={0.5} /></At>
          <ellipse cx={410} cy={1780} rx={34 * (0.6 + 0.4 * (1 - Math.sin(bt * Math.PI)))} ry={8} fill="#000" opacity={0.3} />
          <Ball x={410} y={ballY - 60} r={42} rot={t * 360} />
        </Cam>
      </g></g>
      {/* right: the caliph in the dark */}
      <g transform={`translate(${inR} 0)`}><g clipPath="url(#hkR)">
        <rect width={W} height={H} fill="url(#hkDark)" />
        <g style={{ filter: `brightness(${lit})` }}>
          <g transform={`translate(590 ${lerp(t, 0, 6, 560, 545)})`} opacity={0.95}><IsFlag w={470} t={t} pole={false} /></g>
          <rect x={420} width={700} height={H} fill="#000" opacity={0.25} />
          <Cam z={lerp(t, later, 6, 1.0, 1.06)} cx={820} cy={1700}>
            <At x={830} y={1900} h={1180}><Baghdadi variant="caliph" mood="stern" blink={blinkAt(t, 3)} look={-0.5} /></At>
          </Cam>
        </g>
        {t > later && Array.from({ length: 14 }, (_, i) => <circle key={i} cx={460 + ((i * 89) % 600)} cy={1900 - (((t - later) * 120 + i * 140) % 1500)} r={3 + (i % 3)} fill="#ff8a3a" opacity={0.6} />)}
        <rect x={420} width={700} height={H} fill="#c4161c" opacity={t > danger && t < danger + 0.25 ? 0.25 * (1 - (t - danger) / 0.25) : 0} />
      </g></g>
      <path d="M 660 -20 L 420 1940" stroke="#ffd36a" strokeWidth={10} transform={`translate(0 ${lerp(t, 0, 0.35, -1960, 0)})`} />
      {/* labels, top of frame */}
      <g transform={`translate(270 420) rotate(-3) scale(${pop(t, ws(3), 0.4)})`}>
        <rect x={-200} y={-62} width={400} height={110} rx={26} fill="#f5c518" stroke={INK} strokeWidth={6} />
        <Txt x={0} y={18} s={62}>مارادونای تیم</Txt>
      </g>
      <g transform={`translate(845 430) rotate(3) scale(${pop(t, danger, 0.4)})`}>
        <rect x={-190} y={-100} width={380} height={190} rx={24} fill="#c4161c" stroke={INK} strokeWidth={6} />
        <Txt x={0} y={-22} s={56} fill="#fff">خطرناک‌ترین</Txt>
        <Txt x={0} y={58} s={56} fill="#fff">مرد دنیا</Txt>
      </g>
      <g transform={`translate(975 1130) rotate(-6) scale(${pop(t, ws(10), 0.35)})`}>
        <rect x={-130} y={-50} width={260} height={100} rx={12} fill="#111" stroke="#ffcc33" strokeWidth={5} />
        <Latin x={0} y={20} s={52} fill="#ffcc33">$25M</Latin>
      </g>
      <Flash t={t} at={later} d={0.25} color="#fff" />
      <Vignette o={0.35} />
    </Stage>
  );
};
// the first hook (pitch by the mosque, then the black flag), kept for reference
export const V09_OLD_HOOK = [S1, S2];

// S3 «اسمش ابراهیم عواد بود؛ ولی دنیا اون رو با اسمِ ابوبکر البغدادی می‌شناسه.» — a young man's framed photo with a
// name plate; the plate flips to the name the world knows
const S3: React.FC = () => {
  const t = useT();
  const a = cut(12), b = cut(25);
  const flip = ws(21);
  const k = lin(t, flip, flip + 0.35, 0, 1);
  const sy = Math.abs(Math.cos(k * Math.PI));
  return (
    <Stage>
      <rect width={W} height={H} fill="#e8dcc4" />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${i * 80} 0 V ${H}`} stroke="#ddd0b4" strokeWidth={30} />)}
      <Cam z={lerp(t, a, b, 1.0, 1.08)} cy={1000}>
        <Framed x={540} y={940} w={480} k={pop(t, a, 0.45)} rot={-2}><Baghdadi variant="young" blink={blinkAt(t, 3)} /></Framed>
      </Cam>
      <g transform={`translate(540 400) scale(1 ${sy})`}>
        {k < 0.5 ? <NamePlate x={0} y={0} k={pop(t, ws(13), 0.35)} text="ابراهیم عَوّاد" s={1.1} /> : <NamePlate x={0} y={0} k={1} text="ابوبکر البغدادی" s={1.1} bg="#141114" fg="#ffcc33" />}
      </g>
      <Vignette o={0.35} />
    </Stage>
  );
};

// S4 «سال ۱۹۷۱، توی سامرا بدنیا اومد؛ یه پسر ساکت و خجالتی، با چشم‌هایی ضعیف.» — Samarra at dusk with the spiral
// Malwiya minaret; a shy boy in thick glasses, the world around him a blur
const S4: React.FC = () => {
  const t = useT();
  const a = cut(25), b = cut(45);
  const boy = ws(37), eyes = ws(42);
  const blur = lerp(t, eyes, eyes + 0.6, 0, 1);
  return (
    <Stage>
      <g style={{ filter: `blur(${blur * 6}px)` }}>
        <Sky top="#e9935a" bot="#f7dcae" id="s4sky" />
        <circle cx={760} cy={760} r={90} fill="#ffe2a0" opacity={0.9} />
        <Cam z={lerp(t, a, boy, 1.0, 1.12)} cy={1200} dx={lerp(t, a, boy, 0, -60)}>
          <Malwiya x={420} y={1280} s={lerp(t, a, b, 0.92, 0.96)} />
          <path d="M -60 1240 H 1140 V 1300 H -60 Z" fill="#b48a58" />
          <Skyline y={1260} c="#8a6a48" />
          <Ground y={1250} c="#d2b083" c2="#c09c6c" />
          <Palm x={920} y={1290} s={0.9} />
        </Cam>
      </g>
      {t > boy - 0.2 && (
        <g opacity={fade(t, boy - 0.2, boy + 0.2)}>
          <At x={lerp(t, boy, b, 640, 660)} y={1720} h={1100}><Kid sit={false} glasses blink={blinkAt(t, 2)} /></At>
        </g>
      )}
      <Badge x={540} y={400} k={pop(t, a + 0.05, 0.4)} text="۱۹۷۱" bg="#ffcc33" fg={INK} s={80} />
      <NamePlate x={540} y={560} k={pop(t, ws(34), 0.35)} text="سامرا، عراق" s={0.9} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// S5 «چشم‌هاش اون‌قدر ضعیف بود که از سربازی معافش کردن.» — an army medical: he squints at the eye chart (the rows
// blur), the doctor stamps the card «معاف»
const S5: React.FC = () => {
  const t = useT();
  const a = cut(45);
  const st = ws(52);
  return (
    <Stage>
      <rect width={W} height={H} fill="#cfd8d2" />
      <rect x={0} y={1180} width={W} height={740} fill="#9aa69e" />
      <path d="M 0 1180 H 1080" stroke={INK} strokeWidth={5} />
      <EyeChart x={790} y={560} s={1.05} blur={lerp(t, a + 0.3, a + 1.2, 0.2, 1)} />
      <BagAt x={300} y={1840} h={1000} variant="young" blink={0.6 + 0.4 * Math.sin(t * 2)} look={0.8} mood="sad" />
      <g transform={`translate(760 1290) rotate(-4) scale(${pop(t, ws(50), 0.35)})`}>
        <rect x={-230} y={-150} width={460} height={300} rx={10} fill="#f4efe2" stroke={INK} strokeWidth={6} />
        <Txt x={0} y={-80} s={44}>کارت خدمت</Txt>
        {[-20, 30, 80].map((yy) => <path key={yy} d={`M -170 ${yy} H 170`} stroke="#c8bfa8" strokeWidth={5} />)}
        <Stamp x={0} y={40} k={lin(t, st, st + 0.18, 0, 1)} text="معاف" s={90} rot={-12} />
      </g>
      <Badge x={330} y={400} k={pop(t, ws(51), 0.35)} text="سربازی؟" bg="#5b6138" s={60} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// S6 «اومد بغداد، دکترای علوم قرآنی گرفت و توی یه اتاق کوچیک کنار مسجد محله زندگی می‌کرد.» — the diploma; then a
// cut-away: a tiny room with a mattress, a kettle and stacks of books, right against the neighbourhood mosque
const S6: React.FC = () => {
  const t = useT();
  const a = cut(54);
  const room = ws(61);
  return (
    <Stage>
      {t < room ? (
        <g>
          <Sky top="#7fb3d8" bot="#eef0ea" id="s6sky" />
          <Skyline y={1300} c="#b9a684" lit={0} />
          <Ground y={1290} c="#cbb48c" />
          <Diploma x={540} y={880} s={lerp(t, ws(56), ws(56) + 0.4, 0.4, 1.2) * (t > ws(56) ? 1 : 0)} rot={-3} title="دکترای علوم قرآنی" sub="دانشگاه صدام، بغداد" />
          <Badge x={540} y={420} k={pop(t, a + 0.05, 0.35)} text="بغداد" bg="#2f7a6a" s={70} />
          <BagAt x={lerp(t, a, room, 220, 300)} y={1820} h={900} variant="young" blink={blinkAt(t, 1)} />
        </g>
      ) : (
        <g>
          <Sky top="#f0b86e" bot="#f8e2b8" id="s6sky2" />
          <Cam z={1.55} cx={340} cy={1030} dx={180} dy={40}>
          <SmallMosque x={820} y={1300} s={1.0} />
          <Ground y={1290} c="#cbb48c" />
          {/* the little room, cut away */}
          <rect x={60} y={760} width={560} height={540} fill="#e9dcc0" stroke={INK} strokeWidth={7} />
          <rect x={60} y={1230} width={560} height={70} fill="#8a5a34" />
          <rect x={130} y={840} width={140} height={120} fill="#9cc8e4" stroke={INK} strokeWidth={5} /><path d="M 200 840 V 960 M 130 900 H 270" stroke={INK} strokeWidth={4} />
          {/* shelf of books */}
          <path d="M 340 900 H 590" stroke="#6b4320" strokeWidth={10} />
          {Array.from({ length: 9 }, (_, i) => <rect key={i} x={346 + i * 26} y={836 - (i % 3) * 8} width={22} height={64 + (i % 3) * 8} fill={["#1f6a3e", "#7a2a22", "#2a4a7a", "#b8945a"][i % 4]} stroke={INK} strokeWidth={2} />)}
          {/* mattress, pillow, kettle */}
          <rect x={90} y={1196} width={300} height={40} rx={10} fill="#c4566a" stroke={INK} strokeWidth={4} />
          <rect x={100} y={1176} width={80} height={30} rx={10} fill="#f4efe2" stroke={INK} strokeWidth={3} />
          <path d="M 470 1236 q 0 -40 30 -40 q 30 0 30 40 Z" fill="#9aa0a4" stroke={INK} strokeWidth={3} />
          <BagAt x={500} y={1240} h={440} variant="teacher" blink={blinkAt(t, 4)} />
          </Cam>
          <Badge x={540} y={420} k={pop(t, ws(65), 0.35)} text="کنار مسجد محله" bg="#2f7a6a" s={60} />
        </g>
      )}
      <Vignette o={0.35} />
    </Stage>
  );
};

// S7 «به بچه‌ها قرآن یاد می‌داد؛ ولی یه عشق دیگه هم داشت: فوتبال.» — inside the mosque on the carpet: the teacher
// and a row of boys at their Quran stands; on «فوتبال» a ball rolls in and every head turns
const S7: React.FC = () => {
  const t = useT();
  const ball = ws(80);
  const look = lerp(t, ball, ball + 0.3, 0, -1);
  return (
    <Stage>
      <rect width={W} height={H} fill="#e4d2ac" />
      {Array.from({ length: 4 }, (_, i) => <path key={i} d={`M ${40 + i * 260} 1180 V 640 Q ${170 + i * 260} 470 ${300 + i * 260} 640 V 1180`} fill="#d4bd90" stroke="#9a8460" strokeWidth={7} />)}
      <rect x={0} y={1180} width={W} height={740} fill="#9a2f2a" />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={30 + i * 180} y={1200} width={160} height={700} fill="none" stroke="#c9a24a" strokeWidth={5} opacity={0.7} />)}
      <BagAt x={540} y={1250} h={720} variant="teacher" blink={blinkAt(t, 1)} talk={t < ball ? talkAt(t) * 0.8 : 0} look={look} />
      <Rahl x={540} y={1260} s={1.1} />
      {[[150, 1470, 0], [400, 1490, 1], [680, 1490, 0.5], [930, 1470, 1]].map(([x, y, tone], i) => (
        <g key={i}><At x={x} y={y} h={480} flip={x > 540}><Kid sit tone={tone} cap={i % 2 === 0} blink={blinkAt(t, i + 2)} talk={t < ball && (Math.floor(t * 2) + i) % 2 === 0 ? talkAt(t + i) * 0.6 : 0} /></At><Rahl x={x} y={y - 10} s={0.8} /></g>
      ))}
      {t > ball - 0.1 && <Ball x={lerp(t, ball - 0.1, ball + 0.8, 1180, 760)} y={1420 - Math.abs(Math.sin((t - ball) * 7)) * 120} r={44} rot={-t * 500} />}
      <Badge x={540} y={420} k={pop(t, ws(72), 0.35)} text="معلم قرآن" bg="#1f6a3e" s={64} />
      <Bubble x={540} y={600} k={pop(t, ws(81), 0.35)} text="⚽ فوتبال" s={70} fill="#ffcc33" dir={1} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// S8 «توی تیم مسجد بازی می‌کرد و از همه بهتر بود؛» — match day by the mosque: he slaloms past two red shirts and
// scores; the team mobs him
const S8: React.FC = () => {
  const t = useT();
  const a = cut(82), b = cut(92);
  const shot = ws(90);
  const px = lerp(t, a, shot, 120, 560);
  const bx = t < shot ? px + 70 : lerp(t, shot, shot + 0.5, px + 70, 820);
  const by = t < shot ? 1670 - Math.abs(Math.sin(t * 10)) * 26 : lerp(t, shot, shot + 0.5, 1660, 1160);
  return (
    <Stage>
      <Cam z={lerp(t, a, b, 1.0, 1.05)} cy={1300} dx={lerp(t, a, shot, 40, -40)}>
        <Pitch t={t} dusk={0} />
        <Goal x={820} y={1200} s={0.75} shake={t > shot + 0.5 && t < shot + 1.0 ? Math.sin(t * 40) : 0} />
        <At x={820} y={1220} h={300}><Player kit={["#f0c020", "#1d1d24"]} num="1" tone={1} cheer={t > shot + 0.3 ? 0.4 : 0} /></At>
        <At x={lerp(t, a, shot, 420, 360)} y={1600} h={600} flip><Player kit={RIVAL} num="3" tone={0.5} run={t * 9} /></At>
        <At x={lerp(t, a, shot, 760, 700)} y={1540} h={560} flip><Player kit={RIVAL} num="6" tone={1} run={t * 9 + 1} /></At>
        <Walker t={t} t0={a} t1={shot} x0={120} x1={560} y0={1720} y1={1700} h0={820} h1={820} seed={2}><Baghdadi variant="football" kit={KIT} blink={blinkAt(t, 1)} /></Walker>
        <Ball x={bx} y={by} r={lerp(t, shot, shot + 0.5, 34, 18)} rot={t * 500} />
      </Cam>
      <Badge x={540} y={400} k={pop(t, a + 0.1, 0.35)} text="تیم مسجد" bg={KIT[0]} s={64} />
      <Badge x={540} y={560} k={pop(t, shot + 0.5, 0.35)} text="گل!" bg="#ffcc33" fg={INK} s={90} rot={-4} />
      <Vignette o={0.3} />
    </Stage>
  );
};

// S9 «هم‌تیمی‌هاش بهش می‌گفتن «مارادونای ما».» — split screen: the famous #10 seen from behind in the sky-blue stripes,
// and the mosque team's #10 in green; «مارادونا» ↔ «مارادونای ما»
const S9: React.FC = () => {
  const t = useT();
  const a = cut(92);
  const k1 = pop(t, a + 0.05, 0.4), k2 = pop(t, ws(95), 0.4);
  return (
    <Stage>
      <rect width={W / 2} height={H} fill="#2b5f8c" />
      <rect x={W / 2} width={W / 2} height={H} fill="#1d5a36" />
      {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={(i * 113) % 540} cy={200 + ((i * 197) % 900)} r={60} fill="#fff" opacity={0.05} />)}
      <rect x={0} y={1300} width={W} height={620} fill="#3f8a4a" />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={0} y={1300 + i * 110} width={W} height={55} fill="#47964f" />)}
      <g transform={`translate(0 ${(1 - k1) * 200})`} opacity={k1}><At x={270} y={1560} h={980}><Striker t={t} /></At></g>
      <g transform={`translate(0 ${(1 - k2) * 200})`} opacity={k2}><At x={810} y={1560} h={980}><Baghdadi variant="football" kit={KIT} blink={blinkAt(t, 2)} /></At></g>
      <path d="M 540 0 V 1920" stroke="#fff" strokeWidth={10} />
      <g transform={`translate(540 760) scale(${pop(t, ws(95) + 0.2, 0.35)})`}><circle r={70} fill="#ffcc33" stroke={INK} strokeWidth={6} /><Txt x={0} y={22} s={64}>=</Txt></g>
      <Badge x={270} y={420} k={k1} text="مارادونا" bg="#7ec3ea" fg={INK} s={70} />
      <Badge x={810} y={420} k={k2} text="مارادونای ما" bg="#ffcc33" fg={INK} s={70} />
      <Vignette o={0.3} />
    </Stage>
  );
};

// S10 «ولی توی همون سال‌ها، کم‌کم جذب افکار تندرو شد.» — night in his room: dark pamphlets pile up, smoke-like
// shadows curl round him, the colour drains
const S10: React.FC = () => {
  const t = useT();
  const a = cut(97), b = cut(106);
  const d = lerp(t, ws(101), b, 0, 1);
  return (
    <Stage filter={`saturate(${1 - d * 0.7})`}>
      <rect width={W} height={H} fill="#2a2230" />
      <rect x={120} y={600} width={220} height={260} fill="#141a2a" stroke={INK} strokeWidth={6} />
      <circle cx={270} cy={660} r={30} fill="#e8e2c8" opacity={0.8} />
      <Stars n={12} o={0.6} />
      <rect x={0} y={1300} width={W} height={620} fill="#3a2c24" />
      {/* lamp */}
      <circle cx={780} cy={1180} r={lerp(t, a, b, 260, 160)} fill="#ffcf7a" opacity={0.18} />
      <path d="M 760 1300 V 1190 M 730 1190 h 60 l -16 -50 h -28 Z" stroke={INK} strokeWidth={5} fill="#d8b04a" />
      <BagAt x={540} y={1820} h={1000} variant="teacher" blink={blinkAt(t, 1)} mood={d > 0.4 ? "stern" : "neutral"} look={-0.4} />
      {/* black pamphlets piling up */}
      {Array.from({ length: 7 }, (_, i) => {
        const k = pop(t, ws(103) + i * 0.12, 0.25);
        return k > 0 ? <g key={i} transform={`translate(${200 + (i % 2) * 640 + (i * 23) % 60} ${1330 - Math.floor(i / 2) * 40}) rotate(${(i * 37) % 30 - 15}) scale(${k})`}><rect x={-90} y={-60} width={180} height={120} fill="#111" stroke="#555" strokeWidth={3} />{[-30, 0, 30].map((yy) => <path key={yy} d={`M -60 ${yy} H 60`} stroke="#777" strokeWidth={4} />)}</g> : null;
      })}
      {/* shadows curling in */}
      {Array.from({ length: 6 }, (_, i) => (
        <path key={i} d={`M ${i % 2 ? 1180 : -100} ${700 + i * 130} C ${540 + Math.sin(t + i) * 200} ${600 + i * 100} ${540} ${900 + i * 40} ${540 + (i % 2 ? 60 : -60)} ${1000 + i * 30}`} stroke="#000" strokeWidth={60 - i * 5} fill="none" opacity={d * 0.45} strokeLinecap="round" />
      ))}
      <Badge x={540} y={420} k={pop(t, ws(103), 0.35)} text="افکار تندرو" bg="#111" fg="#e2372b" s={66} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// S11 «سال ۲۰۰۳، آمریکا به عراق حمله کرد.» — Baghdad at night: tracers, blasts; Abrams tanks roll in (left to right,
// facing the way they go), jets overhead
const S11: React.FC = () => {
  const t = useT();
  const a = cut(106), b = cut(116);
  const hit = ws(114);
  return (
    <Stage>
      <Sky top="#0e1430" bot="#3a2a40" id="s11sky" />
      <Stars n={40} o={0.6} />
      <Tracers t={t} x0={200} y0={1300} x1={420} y1={500} n={6} color="#9dff7a" />
      <Tracers t={t + 0.4} x0={880} y0={1300} x1={700} y1={540} n={6} color="#ffd25a" />
      <Skyline y={1340} c="#191424" lit={0.8} />
      <Fireball x={330} y={1170} k={lin(t, hit, hit + 0.8, 0, 1)} s={1.3} />
      <Fireball x={760} y={1210} k={lin(t, hit + 0.4, hit + 1.2, 0, 1)} s={1.0} />
      <Ground y={1330} c="#2a2228" />
      <Jet x={lin(t, a, b, -200, 1300)} y={760} s={0.55} />
      <Jet x={lin(t, a, b, -500, 1000)} y={860} s={0.45} />
      <Abrams x={lin(t, a, b, -700, -60)} y={1380} s={0.65} t={t + 1} />
      <Abrams x={lin(t, a, b, -150, 460)} y={1470} s={0.9} t={t} fire={t > hit && t < hit + 0.25 ? 1 : 0} />
      <Flash t={t} at={hit} d={0.3} color="#ffd8a0" />
      <Badge x={540} y={400} k={pop(t, a + 0.05, 0.4)} text="۲۰۰۳" bg="#ffcc33" fg={INK} s={80} />
      <g transform={`translate(540 560) scale(${pop(t, ws(111), 0.35)})`}><USFlag x={-120} y={-60} w={240} t={t} pole={false} /></g>
      <Vignette o={0.5} />
    </Stage>
  );
};

// S12 «بغدادی با چند نفر از دوستاش یه گروه مسلح علیه آمریکایی‌ها راه انداخت و مسئولِ امورِ شرعیش شد.» — a back room:
// he (glasses, keffiyeh) with armed friends round a map; title card for his role
const S12: React.FC = () => {
  const t = useT();
  const role = ws(130);
  return (
    <Stage>
      <rect width={W} height={H} fill="#3a3028" />
      <rect x={0} y={1280} width={W} height={640} fill="#4a3a2c" />
      <circle cx={540} cy={820} r={420} fill="#ffcf7a" opacity={0.12} />
      <path d="M 540 0 V 640" stroke="#111" strokeWidth={4} /><path d="M 500 640 h 80 l -14 -40 h -52 Z" fill="#d8b04a" stroke={INK} strokeWidth={4} />
      <At x={210} y={1700} h={800} flip><Fighter gear="keffiyeh" tone={0.4} rifle beard plain seed={1} blink={blinkAt(t, 3)} /></At>
      <At x={870} y={1700} h={800}><Fighter gear="keffiyeh" tone={0.8} rifle beard plain seed={2} blink={blinkAt(t, 5)} /></At>
      <BagAt x={540} y={1760} h={960} variant="militant" blink={blinkAt(t, 1)} mood="stern" talk={t > ws(122) && t < role ? talkAt(t) * 0.7 : 0} />
      {/* table with a map */}
      <path d="M 120 1640 L 960 1640 L 1040 1800 L 40 1800 Z" fill="#6b4320" stroke={INK} strokeWidth={6} />
      <path d="M 300 1660 L 780 1660 L 820 1760 L 260 1760 Z" fill="#e8dcb8" stroke={INK} strokeWidth={4} />
      <path d="M 380 1690 q 80 30 160 0 t 160 20" stroke="#4a8fd0" strokeWidth={5} fill="none" />
      <circle cx={600} cy={1720} r={10} fill="#e2372b" />
      <Badge x={540} y={420} k={pop(t, ws(122), 0.35)} text="گروه مسلح" bg="#5d6140" s={64} />
      <Badge x={540} y={580} k={pop(t, role, 0.35)} text="مسئول امور شرعی" bg="#111" fg="#ffcc33" s={58} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// S13 «فوریه‌ی ۲۰۰۴، توی فلوجه، وقتی رفته بود خونه‌ی یکی از دوستاش، آمریکایی‌ها دستگیرش کردن.» — Fallujah at night:
// a house with a lit window; a Humvee pulls up (driving forward), soldiers with weapon lights; he comes out, hands up
const S13: React.FC = () => {
  const t = useT();
  const a = cut(134), b = cut(151);
  const raid = ws(148);
  const out = raid + 0.3;
  return (
    <Stage>
      <Sky top="#0b1228" bot="#24304a" id="s13sky" />
      <Stars n={50} o={0.7} />
      <circle cx={860} cy={420} r={50} fill="#eee6c8" opacity={0.9} />
      <Skyline y={1220} c="#141c30" />
      <g>
        <rect x={180} y={820} width={560} height={460} fill="#8a7a64" stroke={INK} strokeWidth={6} />
        <rect x={160} y={800} width={600} height={34} fill="#6f6250" stroke={INK} strokeWidth={5} />
        <rect x={250} y={900} width={120} height={110} fill="#ffd27a" stroke={INK} strokeWidth={5} opacity={0.9} />
        <path d="M 310 900 V 1010 M 250 955 H 370" stroke={INK} strokeWidth={4} />
        <rect x={500} y={1060} width={120} height={220} fill={t > out ? "#ffd27a" : "#3a2e24"} stroke={INK} strokeWidth={5} />
      </g>
      <Ground y={1270} c="#2a2a34" />
      <Humvee x={lin(t, ws(141), raid, -300, 860)} y={1500} s={0.85} t={t} lights />
      {t > raid - 0.4 && (
        <g>
          {[[830, 1720], [1010, 1700]].map(([x, y], i) => (
            <g key={i}>
              <path d={`M ${x - 80} ${y - 560} L ${x - 700} ${y - 900} L ${x - 700} ${y - 700} Z`} fill="#fff6c0" opacity={0.18} />
              <At x={x} y={y} h={700} flip><Soldier kind="rifleman" light blink={blinkAt(t, i)} /></At>
            </g>
          ))}
        </g>
      )}
      {t > out && <BagAt x={480} y={lerp(t, out, b, 1320, 1440)} h={lerp(t, out, b, 420, 620)} variant="militant" wave={0.95} mood="sad" />}
      <Badge x={540} y={400} k={pop(t, a + 0.05, 0.35)} text="فوریه ۲۰۰۴" bg="#ffcc33" fg={INK} s={66} />
      <NamePlate x={540} y={560} k={pop(t, ws(140), 0.35)} text="فلوجه" s={0.9} />
      <Flash t={t} at={raid} d={0.2} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// S14 «فرستادنش کمپ بوکا؛ زندانی وسط بیابون‌های جنوب عراق.» — map pin in the far south, then the camp: sand, wire,
// watchtowers, rows of tents; he walks in in the yellow jumpsuit
const S14: React.FC = () => {
  const t = useT();
  const a = cut(151), b = cut(159);
  const camp = ws(154);
  const [bx, by] = geo(...PLACES.bucca);
  return (
    <Stage>
      {t < camp ? (
        <g>
          <g transform={`translate(540 1000) scale(${lerp(t, a, camp, 0.9, 1.6)}) translate(${-lerp(t, a, camp, 620, bx)} ${-lerp(t, a, camp, 800, by)})`}>
            <GeoMap dimIraq={0.6} />
            <Pin at={PLACES.bucca} k={pop(t, ws(152), 0.35)} label="کمپ بوکا" />
          </g>
        </g>
      ) : (
        <g>
          <Sky top="#e9c890" bot="#f6e6c2" id="s14sky" />
          <circle cx={820} cy={520} r={80} fill="#fff2c8" />
          <Ground y={1100} c="#e0c58e" c2="#d2b47a" />
          {Array.from({ length: 6 }, (_, i) => <Tent key={i} x={100 + i * 180} y={1140} s={0.5} />)}
          <Tower x={120} y={1180} s={0.8} />
          <Tower x={960} y={1180} s={0.8} />
          <Fence y={1260} h={160} />
          <Wire x0={-20} x1={1100} y={1110} />
          <Sign x={830} y={1290} s={0.75} text="CAMP BUCCA" sub="U.S. DETENTION FACILITY" latin bg="#f4f1ea" />
          <Walker t={t} t0={camp} t1={b} x0={380} x1={420} y0={1440} y1={1700} h0={500} h1={940} seed={3}><Baghdadi variant="prison" blink={blinkAt(t, 2)} mood="sad" /></Walker>
          <Badge x={540} y={420} k={pop(t, camp, 0.35)} text="بیابان‌های جنوب عراق" bg="#b8894a" s={58} />
        </g>
      )}
      <Vignette o={0.35} />
    </Stage>
  );
};

// S15 «اونجا امام جماعت شد و دعواهای زندانی‌ها رو حل می‌کرد.» — he leads prayers before rows of prisoners; then two
// prisoners squaring up, and he steps between them; they shake hands
const S15: React.FC = () => {
  const t = useT();
  const fight = ws(163);
  return (
    <Stage>
      <Sky top="#e9c890" bot="#f6e6c2" id="s15sky" />
      <Ground y={1100} c="#e0c58e" c2="#d2b47a" />
      {Array.from({ length: 5 }, (_, i) => <Tent key={i} x={130 + i * 210} y={1110} s={0.45} />)}
      <Fence y={1180} h={120} />
      {t < fight ? (
        <g>
          <BagAt x={540} y={1330} h={800} variant="prison" blink={blinkAt(t, 1)} talk={talkAt(t) * 0.7} wave={0.25} />
          {[0, 1].map((r) => Array.from({ length: 5 }, (_, i) => (
            <g key={`${r}${i}`}><circle cx={140 + i * 200 + r * 100} cy={1440 + r * 330} r={64} fill={["#2a211c", "#3a2e27", "#1d1612"][i % 3]} stroke={INK} strokeWidth={4} /><path d={`M ${40 + i * 200 + r * 100} ${r ? 1920 : 1600} Q ${140 + i * 200 + r * 100} ${1460 + r * 330} ${240 + i * 200 + r * 100} 1920 Z`} fill="#e9c23a" stroke={INK} strokeWidth={4} /></g>
          )))}
          <Badge x={540} y={420} k={pop(t, ws(160), 0.35)} text="امام جماعت" bg="#1f6a3e" s={64} />
        </g>
      ) : (
        <g>
          <At x={lerp(t, fight, fight + 1.2, 190, 250)} y={1680} h={860}><ExOfficer who="p1" dress="prison" mood={t < fight + 1.5 ? "stern" : "neutral"} blink={blinkAt(t, 4)} /></At>
          <At x={lerp(t, fight, fight + 1.2, 890, 830)} y={1680} h={860} flip><ExOfficer who="p2" dress="prison" mood={t < fight + 1.5 ? "stern" : "neutral"} blink={blinkAt(t, 5)} /></At>
          <BagAt x={540} y={lerp(t, fight, fight + 0.6, 1800, 1730)} h={960} variant="prison" blink={blinkAt(t, 1)} talk={talkAt(t) * 0.6} wave={0.6} />
          <Bubble x={250} y={700} k={t < fight + 1.5 ? pop(t, fight + 0.1, 0.3) : 0} text="!!!" s={60} dir={-1} fill="#ff8a7a" />
          <Bubble x={830} y={620} k={t < fight + 1.5 ? pop(t, fight + 0.3, 0.3) : 0} text="!!!" s={60} dir={1} fill="#ff8a7a" />
          <Badge x={540} y={420} k={pop(t, fight + 1.5, 0.35)} text="آشتی ✓" bg="#1f8a4c" s={64} />
        </g>
      )}
      <Vignette o={0.35} />
    </Stage>
  );
};

// S16 «آمریکایی‌ها فکر می‌کردن یه زندانیِ بی‌خطره؛ و ده ماه بعد، آزادش کردن.» — a US officer's file: «LOW RISK»
// stamp; then the gate swings open and he walks out towards us
const S16: React.FC = () => {
  const t = useT();
  const a = cut(169), b = cut(181);
  const free = ws(175);
  return (
    <Stage>
      {t < free ? (
        <g>
          <rect width={W} height={H} fill="#6b7a72" />
          <rect x={0} y={1250} width={W} height={670} fill="#5a4a38" />
          <At x={820} y={1760} h={1000} flip><Soldier kind="officer" blink={blinkAt(t, 2)} talk={talkAt(t) * 0.5} /></At>
          <g transform={`translate(400 1080) rotate(-5) scale(${pop(t, a + 0.1, 0.35)})`}>
            <rect x={-280} y={-340} width={560} height={680} fill="#f4efe2" stroke={INK} strokeWidth={6} />
            <rect x={-240} y={-300} width={170} height={210} fill="#d8ccb4" stroke={INK} strokeWidth={4} />
            <Crop x={-240} y={-300} w={170} h={210}><Baghdadi variant="prison" /></Crop>
            <Latin x={-40} y={-250} s={30} anchor="start">DETAINEE</Latin>
            <Latin x={-40} y={-210} s={26} anchor="start">CAMP BUCCA</Latin>
            <Latin x={-40} y={-170} s={26} anchor="start">2004</Latin>
            {[-40, 10, 60, 110].map((yy) => <path key={yy} d={`M -230 ${yy} H 230`} stroke="#c8bfa8" strokeWidth={5} />)}
            <g transform={`translate(0 220) rotate(-12) scale(${1 + (1 - lin(t, ws(174), ws(174) + 0.18, 0, 1)) * 1.5})`} opacity={lin(t, ws(174), ws(174) + 0.18, 0, 1)}>
              <rect x={-220} y={-60} width={440} height={120} rx={12} fill="none" stroke="#1f8a4c" strokeWidth={10} />
              <Latin x={0} y={24} s={64} fill="#1f8a4c">LOW RISK</Latin>
            </g>
          </g>
          <Badge x={540} y={400} k={pop(t, ws(174), 0.35)} text="بی‌خطر!" bg="#1f8a4c" s={70} />
        </g>
      ) : (
        <g>
          <Sky top="#e9c890" bot="#f6e6c2" id="s16sky" />
          <Ground y={1150} c="#e0c58e" c2="#d2b47a" />
          <Tower x={110} y={1200} s={0.8} />
          <Tower x={970} y={1200} s={0.8} />
          <Wire x0={-20} x1={1100} y={1060} />
          {/* gate: two fence leaves swinging outward */}
          <g transform={`translate(240 1250) scale(${1 - lin(t, free, free + 0.8, 0, 0.75)} 1)`}><rect x={0} y={-300} width={300} height={300} fill="none" stroke="#6a6a6a" strokeWidth={8} /><path d="M 0 -300 L 300 0 M 300 -300 L 0 0" stroke="#8a8a8a" strokeWidth={4} /></g>
          <g transform={`translate(840 1250) scale(${-(1 - lin(t, free, free + 0.8, 0, 0.75))} 1)`}><rect x={0} y={-300} width={300} height={300} fill="none" stroke="#6a6a6a" strokeWidth={8} /><path d="M 0 -300 L 300 0 M 300 -300 L 0 0" stroke="#8a8a8a" strokeWidth={4} /></g>
          <Walker t={t} t0={free + 0.4} t1={b + 0.4} x0={540} x1={540} y0={1300} y1={1820} h0={320} h1={1000} seed={2}><Baghdadi variant="young" blink={blinkAt(t, 3)} /></Walker>
          <Counter x={540} y={480} k={pop(t, free, 0.35)} value="۱۰ ماه" label="بعد: آزاد شد" s={0.8} />
        </g>
      )}
      <Vignette o={0.35} />
    </Stage>
  );
};

// S17 «ولی بغدادی توی زندان، آدم‌هایی رو پیدا کرده بود که بعدها ارتشش رو ساختن.» — back in the camp, at night: a
// web of red threads runs from him to prisoner after prisoner; the yellow jumpsuits turn into black fatigues
const S17: React.FC = () => {
  const t = useT();
  const a = cut(181);
  const army = ws(191);
  const P: [number, number, number][] = [[150, 1150, 0.2], [340, 1050, 0.8], [740, 1050, 0.5], [930, 1150, 1], [200, 1500, 0.6], [880, 1500, 0.3]];
  const m = lin(t, army, army + 0.6, 0, 1);
  return (
    <Stage>
      <Sky top="#101630" bot="#2c3048" id="s17sky" />
      <Stars n={50} o={0.6} />
      <Ground y={1000} c="#3a3428" />
      <Fence y={980} h={120} o={0.7} />
      {P.map(([x, y], i) => {
        const k = lin(t, ws(185) + i * 0.18, ws(185) + i * 0.18 + 0.35, 0, 1);
        return <path key={i} d={`M 540 1000 Q ${(540 + x) / 2} ${Math.min(y, 1000) - 120} ${540 + (x - 540) * k} ${1000 + (y - 280 - 1000) * k}`} stroke="#e2372b" strokeWidth={6} fill="none" opacity={k ? 0.9 : 0} strokeDasharray="14 8" />;
      })}
      {P.map(([x, y, tone], i) => (
        <g key={i} opacity={lin(t, a + i * 0.1, a + i * 0.1 + 0.3, 0, 1)}>
          <At x={x} y={y} h={440 + (y > 1300 ? 120 : 0)}>{m > 0.5 ? <Fighter gear="mask" tone={tone} rifle plain seed={i} /> : <ExOfficer who={(["p1", "p2", "p3"] as const)[i % 3]} dress="prison" />}</At>
        </g>
      ))}
      <BagAt x={540} y={1760} h={980} variant="prison" blink={blinkAt(t, 1)} mood="stern" look={Math.sin(t * 1.3) * 0.6} />
      <Flash t={t} at={army} d={0.25} color="#ff6a4a" />
      <Badge x={540} y={420} k={pop(t, army, 0.35)} text="ارتشِ آینده" bg="#111" fg="#e2372b" s={66} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// S18 «مثل حاجی بکر و ابومسلم ترکمانی؛ دو تا افسر سابق ارتش صدام، که بعدها شدن مغز نظامی و نفر دوم داعش.» — two
// portraits in the jumpsuit; on «افسر سابق ارتش صدام» they flip to their old uniforms (Saddam's portrait behind);
// labels for their later roles
const S18: React.FC = () => {
  const t = useT();
  const army = ws(203);
  const dress = t > army ? "army" : "prison";
  return (
    <Stage>
      <rect width={W} height={H} fill={t > army ? "#3a3a2a" : "#d8c8a4"} />
      {t > army && <g opacity={lin(t, army, army + 0.4, 0, 0.35)}><At x={540} y={1500} h={1200}><Saddam variant="uniform" /></At></g>}
      {t > army && <rect width={W} height={H} fill="#1a1a14" opacity={0.45} />}
      <Framed x={290} y={1010} w={380} k={pop(t, ws(196), 0.4)} rot={-3} bg={t > army ? "#8a8a6a" : "#cfd6d0"} sepia={false}><ExOfficer who="bakr" dress={dress} blink={blinkAt(t, 1)} /></Framed>
      <Framed x={790} y={1010} w={380} k={pop(t, ws(199), 0.4)} rot={3} bg={t > army ? "#8a8a6a" : "#cfd6d0"} sepia={false}><ExOfficer who="turkmani" dress={dress} blink={blinkAt(t, 3)} /></Framed>
      <NamePlate x={290} y={620} k={pop(t, ws(196) + 0.1, 0.35)} text="حاجی بکر" s={0.85} />
      <NamePlate x={790} y={620} k={pop(t, ws(199) + 0.1, 0.35)} text="ابومسلم ترکمانی" s={0.75} />
      {t < ws(208) ? (
        <Badge x={540} y={400} k={pop(t, army, 0.35)} text="افسران ارتش صدام" bg="#5b6138" s={60} />
      ) : (
        <g>
          <Badge x={290} y={400} k={pop(t, ws(210), 0.35)} text="مغز نظامی" bg="#111" fg="#ffcc33" s={52} />
          <Badge x={790} y={400} k={pop(t, ws(213), 0.35)} text="نفر دوم داعش" bg="#111" fg="#ffcc33" s={52} />
        </g>
      )}
      <Flash t={t} at={army} d={0.25} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// S19 «سال ۲۰۱۰، رهبرِ دولت اسلامی عراق شد.» — in black, before the black flag; masked men behind
const S19: React.FC = () => {
  const t = useT();
  const a = cut(216), b = cut(226);
  return (
    <Stage>
      <rect width={W} height={H} fill="#1a1618" />
      <g transform="translate(190 680)" opacity={0.95}><IsFlag w={700} t={t} pole={false} /></g>
      <rect width={W} height={H} fill="#000" opacity={0.3} />
      {[150, 930].map((x, i) => <At key={i} x={x} y={1700} h={760} flip={i === 1}><Fighter gear="mask" tone={0.5} rifle plain seed={i + 3} /></At>)}
      <BagAt x={540} y={1860} h={lerp(t, a, b, 1080, 1140)} variant="caliph" mood="stern" blink={blinkAt(t, 1)} />
      <Badge x={540} y={400} k={pop(t, a + 0.05, 0.4)} text="۲۰۱۰" bg="#ffcc33" fg={INK} s={80} />
      <Badge x={540} y={560} k={pop(t, ws(221), 0.35)} text="رهبر دولت اسلامی عراق" bg="#111" fg="#fff" s={54} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// S20 «سال ۲۰۱۱، یکی دیگه از زندانی‌های سابق بوکا رو فرستاد سوریه: احمد شرع؛ کسی که امروز رئیس‌جمهور سوریه‌ست.» —
// map: an arrow from Iraq into Syria with a pickup driving west (facing west); then Julani's photo, which turns
// into the president in a suit
const S20: React.FC = () => {
  const t = useT();
  const a = cut(226);
  const who = ws(240), now = ws(244);
  const [ix, iy] = geo(34.4, 43.6), [sx, sy] = geo(35.0, 38.6);
  const k = lin(t, ws(238), ws(239) + 0.4, 0, 1);
  return (
    <Stage>
      {t < who ? (
        <g>
          <g transform={`translate(540 1000) scale(0.95) translate(${-lerp(t, a, who, 700, 560)} ${-650})`}>
            <GeoMap />
            <MapArrow pts={[[ix, iy], [(ix + sx) / 2, Math.min(iy, sy) - 80], [sx, sy]]} k={k} color="#111" w={16} />
            {k > 0 && k < 1 && (() => {
              const u = k, x = (1 - u) * (1 - u) * ix + 2 * u * (1 - u) * (ix + sx) / 2 + u * u * sx, y = (1 - u) * (1 - u) * iy + 2 * u * (1 - u) * (Math.min(iy, sy) - 80) + u * u * sy;
              return <Technical x={x} y={y + 20} s={0.32} t={t} flip flag="black" gunner={false} />;
            })()}
          </g>
          <Badge x={540} y={400} k={pop(t, a + 0.05, 0.4)} text="۲۰۱۱" bg="#ffcc33" fg={INK} s={80} />
          <Framed x={820} y={1250} w={220} k={pop(t, ws(234), 0.35)} rot={4} label="زندانی بوکا" bg="#cfd6d0" sepia={false}><Julani variant="prisoner" /></Framed>
        </g>
      ) : (
        <g>
          <rect width={W} height={H} fill={t > now ? "#1d2b4a" : "#d8c8a4"} />
          <Framed x={540} y={1000} w={520} k={pop(t, who, 0.4)} rot={-2} bg={t > now ? "#c8d4e4" : "#cfd6d0"} sepia={false}>{t > now ? <Julani variant="suit" blink={blinkAt(t, 2)} /> : <Julani variant="nusra" blink={blinkAt(t, 2)} />}</Framed>
          <NamePlate x={540} y={420} k={pop(t, who, 0.35)} text="احمد شرع" s={1.0} />
          <Badge x={540} y={590} k={pop(t, now, 0.35)} text="رئیس‌جمهور سوریه" bg="#c4161c" s={56} />
          <Flash t={t} at={now} d={0.25} />
        </g>
      )}
      <Vignette o={0.35} />
    </Stage>
  );
};

// S21 «سال ۲۰۱۴، از منبر مسجد موصل، خودش رو خلیفه اعلام کرد؛» — the pulpit of al-Nuri: he raises a finger; the
// congregation from behind
const S21: React.FC = () => {
  const t = useT();
  const a = cut(247), b = cut(261);
  const cal = ws(258);
  return (
    <Stage>
      <rect width={W} height={H} fill="#cbb48c" />
      {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${-60 + i * 260} 1500 V 800 Q ${70 + i * 260} 620 ${200 + i * 260} 800 V 1500`} fill="#b39a70" stroke="#7a6446" strokeWidth={8} />)}
      <Cam z={lerp(t, a, b, 1.0, 1.1)} cy={1100} dy={40}>
        <path d="M 300 1560 L 300 1150 L 780 1150 L 780 1560 Z" fill="#d9c7a2" stroke={INK} strokeWidth={8} />
        <path d="M 320 1190 H 760 M 320 1290 H 760" stroke="#a88f64" strokeWidth={6} />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${360 + i * 70} 1340 q 20 -40 40 0 v 180 h -40 Z`} fill="#bfa77c" stroke="#8a7350" strokeWidth={4} />)}
        <BagAt x={540} y={1200} h={720} variant="caliph" mood="stern" blink={blinkAt(t, 4)} talk={t > ws(256) ? talkAt(t) : 0} wave={lerp(t, cal - 0.2, cal + 0.2, 0, 0.95)} />
        <rect x={390} y={1110} width={300} height={60} rx={8} fill="#cdb98f" stroke={INK} strokeWidth={6} />
        <path d="M 470 1110 L 500 1010 M 610 1110 L 580 1010" stroke="#222" strokeWidth={6} /><circle cx={500} cy={1005} r={13} fill="#222" /><circle cx={580} cy={1005} r={13} fill="#222" />
      </Cam>
      {Array.from({ length: 8 }, (_, i) => <g key={i}><circle cx={70 + i * 135} cy={1780 + (i % 2) * 30} r={60} fill="#1c1c22" /><path d={`M ${-20 + i * 135} 1920 Q ${70 + i * 135} 1810 ${160 + i * 135} 1920 Z`} fill="#1c1c22" /></g>)}
      {t > cal && <circle cx={540} cy={760} r={lerp(t, cal, cal + 0.8, 0, 700)} fill="#ffe7a0" opacity={lerp(t, cal, cal + 1.0, 0.35, 0)} />}
      <Badge x={540} y={350} k={pop(t, a + 0.05, 0.4)} text="۲۰۱۴" bg="#ffcc33" fg={INK} s={80} />
      {t < cal ? <NamePlate x={540} y={490} k={pop(t, ws(254), 0.35)} text="مسجد نوری، موصل" s={0.8} /> : <Badge x={540} y={490} k={pop(t, cal, 0.35)} text="خلیفه" bg="#111" fg="#ffcc33" s={70} />}
      <Vignette o={0.4} />
    </Stage>
  );
};

// S22 «و داعش بخش بزرگی از عراق و سوریه رو گرفت.» — the map: a black stain spreads from Raqqa to Mosul and down the
// Euphrates and Tigris (the 2014–15 extent, simplified), black flags pop up on the cities
const S22: React.FC = () => {
  const t = useT();
  const a = cut(261), b = cut(271);
  const k = lerp(t, ws(263), b - 0.3, 0, 1);
  const P: [number, number][] = [[36.9, 38.4], [36.6, 40.7], [36.6, 42.4], [36.7, 43.4], [35.6, 43.9], [34.6, 44.1], [33.5, 43.6], [32.9, 42.3], [33.6, 40.5], [34.2, 39.0], [35.0, 38.0], [35.6, 37.6], [36.4, 37.6]];
  const [cx, cy] = geo(35.3, 40.8);
  const pts = P.map(([la, lo]) => { const [x, y] = geo(la, lo); return [cx + (x - cx) * k, cy + (y - cy) * k]; });
  return (
    <Stage>
      <g transform={`translate(540 1000) scale(${lerp(t, a, b, 1.0, 1.1)}) translate(${-cx} ${-cy})`}>
        <GeoMap />
        {k > 0 && <path d={`M ${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L ")} Z`} fill="#111" opacity={0.78} stroke="#000" strokeWidth={6} strokeLinejoin="round" />}
        {[[36.34, 43.13, "موصل"], [35.95, 39.0, "رقه"], [34.43, 40.9, "قائم"], [33.42, 43.3, "رمادی"]].map(([la, lo, n], i) => {
          const kk = pop(t, ws(263) + 0.3 + i * 0.35, 0.3);
          const [x, y] = geo(la as number, lo as number);
          return kk > 0 ? <g key={i} transform={`translate(${x} ${y}) scale(${kk})`}><path d="M 0 0 V -110" stroke="#3a2e22" strokeWidth={6} /><rect x={0} y={-110} width={80} height={52} fill="#0b0b0b" stroke="#fff" strokeWidth={3} /><circle cx={40} cy={-80} r={12} fill="#f4f1ea" /><text x={0} y={36} textAnchor="middle" fontFamily={FONT_NUM} fontSize={34} fill="#fff" stroke="#000" strokeWidth={7} paintOrder="stroke">{n}</text></g> : null;
        })}
      </g>
      <Badge x={540} y={400} k={pop(t, ws(262), 0.35)} text="قلمرو داعش" bg="#111" fg="#fff" s={70} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// S23 «مارادونای تیم مسجد، حالا رهبر وحشی‌ترین گروه دنیا بود.» — the two #10s face each other across a torn line: the boy
// in green on the sunny pitch, and the caliph in black
const S23: React.FC = () => {
  const t = useT();
  const a = cut(271);
  const turn = ws(274);
  const split = lerp(t, turn - 0.1, turn + 0.5, 1080, 540);
  return (
    <Stage>
      <defs><clipPath id="s23L"><rect x={0} y={0} width={split} height={H} /></clipPath><clipPath id="s23R"><rect x={split} y={0} width={W} height={H} /></clipPath></defs>
      <g clipPath="url(#s23L)">
        <Pitch t={t} />
        <BagAt x={split < 1000 ? 280 : 540} y={1820} h={1000} variant="football" kit={KIT} blink={blinkAt(t, 1)} />
        <Ball x={split < 1000 ? 470 : 740} y={1790} r={40} rot={t * 120} />
      </g>
      <g clipPath="url(#s23R)">
        <rect width={W} height={H} fill="#141114" />
        <g transform="translate(560 420)" opacity={0.9}><IsFlag w={500} t={t} pole={false} /></g>
        <rect width={W} height={H} fill="#000" opacity={0.3} />
        <BagAt x={810} y={1860} h={1080} variant="caliph" mood="stern" blink={blinkAt(t, 3)} />
      </g>
      {split < 1075 && <path d={`M ${split} 0 L ${split + 20} 300 L ${split - 16} 700 L ${split + 18} 1100 L ${split - 12} 1500 L ${split} 1920`} stroke="#fff" strokeWidth={10} fill="none" />}
      <Badge x={split < 1000 ? 270 : 540} y={400} k={pop(t, a + 0.05, 0.35)} text="مارادونای تیم مسجد" bg={KIT[0]} s={split < 1000 ? 50 : 64} />
      <Badge x={810} y={400} k={pop(t, ws(276), 0.35)} text="رهبر داعش" bg="#c4161c" s={50} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── outro: MajaraStory (Instagram) / Raze.Dastan (YouTube) and a follow / subscribe button — as in the earlier videos
const T0_YT = Math.max(WORDS_YT[279][1] + 0.05, WORDS_YT[280][0] - 0.03);
const SOut: React.FC<{ yt?: boolean }> = ({ yt }) => {
  const t = useT();
  const t0 = yt ? T0_YT : cut(280);
  const press = t > t0 + 2.5 && t < t0 + 2.8;
  const done = t > t0 + 2.65;
  const tapX = lerp(t, t0 + 2.0, t0 + 2.5, 820, 600), tapY = lerp(t, t0 + 2.0, t0 + 2.5, 1560, 1430);
  const rise = (d: number) => lerp(t, t0 + d, t0 + d + 0.45, 120, 0);
  const op = (d: number) => fade(t, t0 + d, t0 + d + 0.3);
  return (
    <Stage>
      <defs>
        <linearGradient id="o9Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b1524" /><stop offset="1" stopColor="#0f0c14" /></linearGradient>
        <linearGradient id="o9Btn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f58529" /><stop offset="0.5" stopColor="#dd2a7b" /><stop offset="1" stopColor="#8134af" /></linearGradient>
        <linearGradient id="o9Fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c0808" stopOpacity="0" /><stop offset="1" stopColor="#0c0808" stopOpacity="1" /></linearGradient>
        <clipPath id="o9Clip"><rect x={0} y={0} width={W} height={1320} /></clipPath>
        <clipPath id="o9Logo"><rect x={-180} y={-180} width={360} height={360} rx={44} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#o9Bg)" />
      <ellipse cx={540} cy={1000} rx={560} ry={380} fill="#2a2136" opacity={lerp(t, t0, t0 + 0.5, 0, 0.7)} />
      {yt ? (
        <g transform={`translate(540 320) scale(${pop(t, t0 + 0.05, 0.45)})`}>
          <rect x={-184} y={-184} width={368} height={368} rx={48} fill="#050505" stroke="#7a1a14" strokeWidth={6} />
          <g clipPath="url(#o9Logo)"><image href={staticFile("brand/raze-logo.png")} x={-180} y={-180} width={360} height={360} /></g>
        </g>
      ) : <g transform={`translate(540 360) scale(${pop(t, t0 + 0.05, 0.45)})`}><MajaraLogo s={0.36} /></g>}
      <text x={540} y={590} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={58} letterSpacing={1} fill="#F4EAD5" opacity={lerp(t, t0 + 0.2, t0 + 0.6, 0, 1)}>{yt ? "Raze.Dastan" : "MajaraStory"}</text>
      <g clipPath="url(#o9Clip)">
        <g opacity={op(0.45)} transform={`translate(0 ${rise(0.45)})`}><At x={225} y={1500} h={840}><Saddam variant="uniform" mood="neutral" blink={blinkAt(t, 1)} /></At></g>
        <g opacity={op(0.7)} transform={`translate(0 ${rise(0.7)})`}><At x={855} y={1500} h={840}><Bashar variant="power" mood="neutral" blink={blinkAt(t, 3)} /></At></g>
        <g opacity={op(0.6)} transform={`translate(0 ${rise(0.6)})`}><At x={540} y={1530} h={880}><Gaddafi variant="old" mood="neutral" blink={blinkAt(t, 2)} /></At></g>
        <rect x={0} y={1180} width={W} height={140} fill="url(#o9Fade)" />
      </g>
      <rect x={0} y={1320} width={W} height={600} fill="#0c0808" />
      <Txt x={540} y={1400} s={42} fill="#d8c8c0" o={lerp(t, t0 + 1.1, t0 + 1.5, 0, 1)}>داستان‌های واقعی تاریخ</Txt>
      <g transform={`translate(540 1500) scale(${pop(t, t0 + 1.4) * (press ? 0.92 : 1)})`}>
        <rect x={-200} y={-48} width={400} height={96} rx={yt ? 20 : 48} fill={done ? "#3a3445" : yt ? "#e01e1e" : "url(#o9Btn)"} />
        {yt && !done && <path d="M -150 -20 L -150 20 L -116 0 Z" fill="#fff" />}
        <Txt x={yt && !done ? 20 : 0} y={16} s={44} fill="#fff">{yt ? (done ? "سابسکرایب شد" : "سابسکرایب") : done ? "فالو شد" : "فالو کنید"}</Txt>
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

const SCENE_LIST: [number, React.FC][] = [
  [0, SHook], [12, S3], [25, S4], [45, S5], [54, S6], [70, S7], [82, S8], [92, S9], [97, S10], [106, S11],
  [116, S12], [134, S13], [151, S14], [159, S15], [169, S16], [181, S17], [195, S18], [216, S19], [226, S20],
  [247, S21], [261, S22], [271, S23], [280, SOut],
];
const SOutYT: React.FC = () => <SOut yt />;
const sceneTable = (yt: boolean): [number, number, React.FC][] => SCENE_LIST.map(([i, C], k) => {
  const a = yt && i === 280 ? T0_YT : cut(i);
  const nx = k + 1 < SCENE_LIST.length ? SCENE_LIST[k + 1][0] : -1;
  const b = nx < 0 ? (yt ? V09_FRAMES_YT : V09_FRAMES) / FPS + 1 : yt && nx === 280 ? T0_YT : cut(nx);
  return [a, b, yt && i === 280 ? SOutYT : C];
});
const SCENES = sceneTable(false), SCENES_YT = sceneTable(true);
const OUTRO = cut(280);

// ── captions (same look as the earlier videos; the first chunk sits at the top)
type Chunk = { a: number; b: number; words: string[]; key: number };
const mkChunks = (WORDS: [number, number, string][]): Chunk[] => {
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
  for (const w of WORDS) {
    cur.push(w);
    if (/[،.:»؟!؛…]$/.test(w[2]) || cur.length >= 3 || w[1] - cur[0][0] > 1.1) flush();
  }
  flush();
  return out.map((c, i) => ({ ...c, a: Math.max(0, c.a - 0.05), b: i + 1 < out.length ? Math.min(out[i + 1].a - 0.05, c.b + 1.2) : c.b + 0.6 }));
};
const CHUNKS = mkChunks(WORDS), CHUNKS_YT = mkChunks(WORDS_YT);
const show = (w: string) => w.replace(/[«»]/g, "").replace(/[ً-ْ]/g, "");
const Captions: React.FC<{ yt: boolean }> = ({ yt }) => {
  const t = useCurrentFrame() / FPS;
  if (t >= (yt ? T0_YT : OUTRO)) return null;
  const CH = yt ? CHUNKS_YT : CHUNKS;
  const c = CH.find((k) => t >= k.a && t < k.b);
  if (!c) return null;
  const pop2 = interpolate(t - c.a, [0, 0.12], [0.86, 1], { extrapolateRight: "clamp" });
  const top = false;
  return (
    <AbsoluteFill style={top ? { justifyContent: "flex-start", alignItems: "center", paddingTop: 225 } : { justifyContent: "flex-end", alignItems: "center", paddingBottom: 300 }}>
      <div style={{ direction: "rtl", fontFamily: FONT_NUM, fontSize: top ? 92 : 58, lineHeight: 1.25, textAlign: "center", padding: "0 120px", whiteSpace: "nowrap", transform: `scale(${pop2})`,
        WebkitTextStroke: "9px #000", paintOrder: "stroke fill", textShadow: "0 5px 0 rgba(0,0,0,0.4)" }}>
        {c.words.map((w, i) => <span key={i} style={{ color: i === c.key ? "#ffcc33" : "#ffffff" }}>{show(w)}{i < c.words.length - 1 ? " " : ""}</span>)}
      </div>
    </AbsoluteFill>
  );
};

export const V09: React.FC<{ withAudio: boolean; version?: "insta" | "youtube" }> = ({ withAudio, version = "insta" }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    {(version === "youtube" ? SCENES_YT : SCENES).map(([a, b, C], i) => <Sequence key={i} from={fr(a)} durationInFrames={fr(b) - fr(a)}><SceneStart.Provider value={fr(a) / FPS}><C /></SceneStart.Provider></Sequence>)}
    <Captions yt={version === "youtube"} />
    {withAudio && <Audio src={staticFile(version === "youtube" ? "vo9/narration-yt.mp3" : "vo9/narration-insta.mp3")} />}
  </AbsoluteFill>
);
