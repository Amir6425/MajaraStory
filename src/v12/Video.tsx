import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { Chavez, Cilia, Guard, Machado, Maduro, VenCivilian, VenFlag } from "../characters/MaduroCast";
import { Delta } from "../characters/Delta";
import { Saddam } from "../characters/Saddam";
import { Gaddafi } from "../characters/Gaddafi";
import { Bashar } from "../characters/SyriaCast";
import { Place } from "../v01/props";
import { Fireball, StealthHawk, Carrier } from "../v06/props";
import { INK, WCDefs } from "../v07/props";
import { USFlag } from "../v03/props";
import { Bars } from "../v05/props";
import { Diploma } from "../v09/props";
import { Airliner } from "../v10/props";
import { Clock } from "../v11/props";
import { Wheelbarrow, Bakery, Liberty, NYSkyline, Acta, Barrel, Bricks, Bus, Caracas, Courtroom, Destroyer, Miraflores, Pumpjack, Shelves, VenMap, geo12 } from "./props";
import { AUDIO_LEN_YT, LINES, WORDS_YT } from "./words-yt";
import { AUDIO_LEN, WORDS as WORDS_IN } from "./words-insta";
import { MajaraLogo } from "../v02/Video";

// Video 12 — Nicolás Maduro: from bus driver to a cell in Brooklyn. Persian narration, voice: Peyman.
// 1080x1920, 30 fps. Times are seconds of public/vo12/narration-yt.mp3; word i starts at WORDS_YT[i][0];
// LINES[k] = first word of line k.
// 1080x1920, 30 fps. Times are seconds of public/vo11/narration-yt.mp3; word i starts at WORDS_YT[i][0];
// LINES[k] = first word of line k.
const W = 1080, H = 1920;
const FPS = 30;
const TAIL = -0.12;
export const V12_FRAMES_YT = Math.round((AUDIO_LEN_YT + TAIL) * FPS);
export const V12_FRAMES = Math.round((AUDIO_LEN + TAIL) * FPS);
const WORDS = WORDS_YT;
const fr = (t: number) => Math.min(Math.max(V12_FRAMES, V12_FRAMES_YT), Math.round(t * FPS));
const ws = (i: number) => WORDS[i][0];
const cut = (i: number) => (i === 0 ? 0 : Math.max(WORDS[i - 1][1] + 0.05, WORDS[i][0] - 0.03));
const cl = (k: number) => cut(LINES[k]);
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
const Crop: React.FC<{ x: number; y: number; w: number; h: number; vy?: number; vh?: number; children: React.ReactElement<{ height?: number }> }> = ({ x, y, w, h, vy = 46, vh = 480, children }) => {
  const vw = (vh * w) / h;
  return <svg x={x} y={y} width={w} height={h} viewBox={`${200 - vw / 2} ${vy} ${vw} ${vh}`}>{React.cloneElement(children, { height: 800 })}</svg>;
};
// a framed photo (centre x,y, photo width w, 2:3) — sepia studio portrait
const Framed: React.FC<{ x: number; y: number; w: number; k?: number; rot?: number; bg?: string; frame?: string; label?: string; sepia?: boolean; full?: boolean; children: React.ReactElement<{ height?: number }> }> = ({ x, y, w, k = 1, rot = 0, bg = "#d8ccb4", frame = "#f4f1ea", label, sepia = true, full, children }) => {
  if (k <= 0) return null;
  const h = w * 1.4;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
      <rect x={-w / 2 - 16} y={-h / 2 - 16} width={w + 32} height={h + 32 + (label ? 70 : 0)} fill="#000" opacity={0.3} transform="translate(10 12)" />
      <rect x={-w / 2 - 16} y={-h / 2 - 16} width={w + 32} height={h + 32 + (label ? 70 : 0)} fill={frame} stroke={INK} strokeWidth={5} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={bg} />
      <Crop x={-w / 2} y={-h / 2} w={w} h={h} vy={full ? 56 : 46} vh={full ? 640 : 480}>{children}</Crop>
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
export const Minaret: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#3a3040" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={c}><rect x={-16} y={-300} width={32} height={300} /><rect x={-26} y={-220} width={52} height={14} /><path d="M -18 -300 Q 0 -360 18 -300 Z" /></g>
);
// a skyline silhouette: flat roofs, domes, minarets, an optional mountain (Qasioun) behind
export const Skyline: React.FC<{ y: number; c: string; hill?: string; lit?: number; t?: number }> = ({ y, c, hill, lit = 0 }) => (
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
// a speech bubble with Persian text; tail points down-left (dir=-1) or down-right (dir=1)
export const Bubble: React.FC<{ x: number; y: number; k: number; text: string; s?: number; dir?: 1 | -1; fill?: string; fg?: string }> = ({ x, y, k, text, s = 56, dir = -1, fill = "#fff", fg = INK }) => {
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
const Stamp: React.FC<{ x: number; y: number; k: number; text: string; color?: string; s?: number; rot?: number }> = ({ x, y, k, text, color = "#c4161c", s = 70, rot = -10 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${1 + (1 - k) * 1.6})`} opacity={k}>
    <rect x={-(text.length * s * 0.3 + 40)} y={-s * 0.9} width={text.length * s * 0.6 + 80} height={s * 1.6} rx={14} fill="none" stroke={color} strokeWidth={10} />
    <Txt x={0} y={s * 0.32} s={s} fill={color}>{text}</Txt>
  </g>
) : null;

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════
// ── V10 bits
// a hand-held shake (explosions)
const shake = (t: number, at: number, d = 0.6, a = 18) => (t > at && t < at + d ? Math.sin(t * 70) * a * (1 - (t - at) / d) : 0);
// jet direction: rigs face +x; to fly at angle phi (deg) to the left, flip and rotate by phi-180
export const dirRot = (dx: number, dy: number) => { const p = (Math.atan2(dy, dx) * 180) / Math.PI; return dx < 0 ? { flip: true, rot: p - 180 } : { flip: false, rot: p }; };
// a round icon chip with a glyph and a label underneath
const Chip: React.FC<{ x: number; y: number; k: number; label: string; bg?: string; children: React.ReactNode }> = ({ x, y, k, label, bg = "#f4efe2", children }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <circle r={100} fill="#000" opacity={0.3} transform="translate(8 10)" />
    <circle r={100} fill={bg} stroke={INK} strokeWidth={7} />
    {children}
    <rect x={-label.length * 17 - 30} y={112} width={label.length * 34 + 60} height={70} rx={20} fill="#1d1512" />
    <Txt x={0} y={162} s={46} fill="#fff">{label}</Txt>
  </g>
) : null;
// a year / title card (cream paper strip with a red rule)
const YearCard: React.FC<{ x: number; y: number; k: number; text: string; s?: number; dark?: boolean }> = ({ x, y, k, text, s = 1, dark }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k * s})`}>
    <rect x={-text.length * 26 - 70} y={-80} width={text.length * 52 + 140} height={140} rx={10} fill={dark ? "#111" : "#f4efe2"} stroke={INK} strokeWidth={6} />
    <rect x={-text.length * 26 - 70} y={44} width={text.length * 52 + 140} height={16} fill="#c4161c" />
    <Txt x={0} y={22} s={92} fill={dark ? "#ffcc33" : INK}>{text}</Txt>
  </g>
) : null;
// Zarqa / Amman style low concrete houses with flat roofs and water tanks
export const Houses: React.FC<{ y: number; c: string; lit?: number; seed?: number }> = ({ y, c, lit = 0, seed = 0 }) => (
  <g>
    {Array.from({ length: 8 }, (_, i) => {
      const w = 130 + ((i * 53 + seed * 31) % 70), h = 160 + ((i * 89 + seed * 17) % 170), x = -40 + i * 150;
      return (
        <g key={i}>
          <rect x={x} y={y - h} width={w} height={h} fill={c} stroke={INK} strokeWidth={4} />
          <rect x={x + 18} y={y - h - 30} width={34} height={30} fill={c} stroke={INK} strokeWidth={3} />
          {Array.from({ length: Math.floor(h / 70) }, (_, r) => <rect key={r} x={x + 20 + (r % 2) * 50} y={y - h + 30 + r * 70} width={34} height={36} fill="#ffd27a" opacity={lit * ((i + r) % 3 ? 0.9 : 0.25)} stroke={INK} strokeWidth={2} />)}
        </g>
      );
    })}
  </g>
);
export const Lamp: React.FC<{ x: number; y: number; on?: number }> = ({ x, y, on = 1 }) => (
  <g>
    <path d={`M ${x} ${y} V ${y - 520} Q ${x} ${y - 560} ${x + 60} ${y - 560}`} stroke="#3a3a40" strokeWidth={14} fill="none" />
    <path d={`M ${x + 40} ${y - 560} H ${x + 100} L ${x + 90} ${y - 540} H ${x + 50} Z`} fill="#2a2a30" />
    <path d={`M ${x + 70} ${y - 540} L ${x - 140} ${y} H ${x + 280} Z`} fill="#ffe7a0" opacity={0.18 * on} />
    <ellipse cx={x + 70} cy={y - 538} rx={22} ry={8} fill="#fff3c0" opacity={on} />
  </g>
);

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════
export const PhotoFrame: React.FC<{ x: number; y: number; w: number; h: number; k: number; rot?: number; label?: string; children: React.ReactNode }> = ({ x, y, w, h, k, rot = 0, label, children }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
    <rect x={-w / 2 - 18} y={-h / 2 - 18} width={w + 36} height={h + 36 + (label ? 80 : 0)} fill="#000" opacity={0.35} transform="translate(12 14)" />
    <rect x={-w / 2 - 18} y={-h / 2 - 18} width={w + 36} height={h + 36 + (label ? 80 : 0)} fill="#f4f1ea" stroke={INK} strokeWidth={6} />
    <svg x={-w / 2} y={-h / 2} width={w} height={h} viewBox={`0 0 ${w} ${h}`}>{children}</svg>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="none" stroke={INK} strokeWidth={4} />
    {label && <Txt x={0} y={h / 2 + 66} s={46}>{label}</Txt>}
  </g>
) : null;
const Candle: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-120} rx={40} ry={60} fill="#ffcc66" opacity={0.18} />
    <rect x={-14} y={-80} width={28} height={80} rx={4} fill="#f4efe2" stroke={INK} strokeWidth={3} />
    <path d={`M 0 -82 Q ${-10 + Math.sin(t * 9) * 3} -100 0 ${-122 + Math.sin(t * 7) * 4} Q ${10 + Math.sin(t * 9) * 3} -100 0 -82 Z`} fill="#ffb84a" />
    <path d="M 0 -84 Q -4 -94 0 -104 Q 4 -94 0 -84 Z" fill="#fff4c8" />
  </g>
);

// ── SHook «آمریکا چجوری یه‌شبه، بی‌سروصدا از افغانستان فرار کرد؟» — Bagram at night: floodlights blink out one by
// one, a dark C-17 rolls down the runway and lifts off to the right, nose first.

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════
// ── V12 bits
const GROUND = 1450; // feet line for characters (the caption band starts at 1490)
const NightSky: React.FC<{ id: string }> = ({ id }) => <g><Sky top="#04060e" bot="#18203a" id={id} /><Stars n={70} /></g>;
const DaySky: React.FC<{ id: string }> = ({ id }) => <Sky top="#7ab8e8" bot="#e8f0f0" id={id} />;
// title card with a name and a small line under it
const NameCard: React.FC<{ x: number; y: number; k: number; name: string; sub?: string }> = ({ x, y, k, name, sub }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-name.length * 24 - 60} y={-70} width={name.length * 48 + 120} height={sub ? 170 : 120} rx={18} fill="#111" stroke="#ffcc33" strokeWidth={6} opacity={0.94} />
    <Txt x={0} y={14} s={74} fill="#ffcc33">{name}</Txt>
    {sub && <Txt x={0} y={82} s={42} fill="#f4efe2">{sub}</Txt>}
  </g>
) : null;
// a big red X drawn over something
const XMark: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#d4161c" strokeWidth={30} strokeLinecap="round">
    <path d={`M -150 -150 L ${-150 + 300 * Math.min(1, k * 2)} ${-150 + 300 * Math.min(1, k * 2)}`} />
    {k > 0.5 && <path d={`M 150 -150 L ${150 - 300 * (k - 0.5) * 2} ${-150 + 300 * (k - 0.5) * 2}`} />}
  </g>
) : null;
// a phone showing a photo (for "the picture went around the world")
const Phone: React.FC<{ x: number; y: number; k: number; rot?: number; children: React.ReactNode }> = ({ x, y, k, rot = 0, children }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
    <rect x={-130} y={-250} width={260} height={500} rx={34} fill="#111" stroke={INK} strokeWidth={5} />
    <svg x={-114} y={-200} width={228} height={380} viewBox="0 0 228 380"><rect width={228} height={380} fill="#2a2e36" />{children}</svg>
    <rect x={-40} y={-232} width={80} height={14} rx={7} fill="#333" />
    <circle cx={0} cy={218} r={14} fill="none" stroke="#444" strokeWidth={4} />
  </g>
) : null;
// a mugshot-style crop of a rig inside a phone / TV
const Shot: React.FC<{ w: number; h: number; children: React.ReactElement<{ height?: number }> }> = ({ w, h, children }) => (
  <svg x={0} y={0} width={w} height={h} viewBox={`${200 - (620 * w) / h / 2} 56 ${(620 * w) / h} 620`}>{React.cloneElement(children, { height: 800 })}</svg>
);
// a simple bar for the election result
const VoteBar: React.FC<{ x: number; y: number; w: number; k: number; pct: number; color: string; label: string }> = ({ x, y, w, k, pct, color, label }) => (
  <g>
    <rect x={x} y={y} width={w} height={70} rx={12} fill="#f4efe2" opacity={0.25} stroke={INK} strokeWidth={4} />
    <rect x={x} y={y} width={w * (pct / 100) * k} height={70} rx={12} fill={color} stroke={INK} strokeWidth={4} />
    <Txt x={x + w + 110} y={y + 52} s={50} fill="#fff">{fa(Math.round(pct * k))}٪</Txt>
    <Txt x={x - 120} y={y + 52} s={46} fill="#fff">{label}</Txt>
  </g>
);
// a stack of bolívar notes
const Notes: React.FC<{ x: number; y: number; s?: number; n?: number }> = ({ x, y, s = 1, n = 8 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: n }, (_, i) => (
      <g key={i} transform={`translate(${((i * 37) % 30) - 15} ${-i * 16}) rotate(${((i * 53) % 14) - 7})`}>
        <rect x={-90} y={-24} width={180} height={48} rx={4} fill={i % 2 ? "#c89ad0" : "#9ac8a8"} stroke={INK} strokeWidth={3} />
        <circle cx={-50} cy={0} r={14} fill="#fff" opacity={0.5} /><rect x={0} y={-10} width={70} height={8} fill="#000" opacity={0.2} />
      </g>
    ))}
  </g>
);
const Bread: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -70 0 C -70 -50 70 -50 70 0 Z" fill="#d8a050" stroke={INK} strokeWidth={4} />
    <path d="M -30 -30 l 14 -10 M 0 -34 l 14 -10 M 30 -30 l 12 -10" stroke="#8a5a20" strokeWidth={4} />
  </g>
);
const Suitcase: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#8a4a2a" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-50} y={-70} width={100} height={70} rx={8} fill={c} stroke={INK} strokeWidth={4} />
    <path d="M -18 -70 V -86 H 18 V -70" stroke={INK} strokeWidth={5} fill="none" />
  </g>
);
// a tear-gas canister flying in an arc with a white trail
const Canister: React.FC<{ t: number; t0: number; x0: number; x1: number; y0: number; peak: number }> = ({ t, t0, x0, x1, y0, peak }) => {
  const k = lin(t, t0, t0 + 0.9, 0, 1);
  if (k <= 0) return null;
  const px = (q: number) => x0 + (x1 - x0) * q, py = (q: number) => y0 - peak * 4 * q * (1 - q);
  return (
    <g>
      <path d={Array.from({ length: 12 }, (_, i) => { const q = (i / 11) * k; return `${i ? "L" : "M"} ${px(q)} ${py(q)}`; }).join(" ")} stroke="#f2f2f2" strokeWidth={14} fill="none" opacity={0.6} strokeLinecap="round" />
      <rect x={px(k) - 12} y={py(k) - 20} width={24} height={40} rx={6} fill="#3a4a3a" stroke={INK} strokeWidth={3} transform={`rotate(${k * 400} ${px(k)} ${py(k)})`} />
    </g>
  );
};
// a gas cloud that grows from a point
const Gas: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${s * (0.3 + k * 0.9)})`} fill="#e8ece4" opacity={0.55 * Math.min(1, k * 2)}>
    <circle r={110} /><circle cx={-120} cy={30} r={90} /><circle cx={120} cy={20} r={100} /><circle cx={-40} cy={-90} r={80} /><circle cx={70} cy={-80} r={70} />
  </g>
) : null;
// the "rewards for justice" poster, Maduro edition
const WantedMaduro: React.FC<{ x: number; y: number; s?: number; rot?: number; amount: string }> = ({ x, y, s = 1, rot = 0, amount }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-330} y={-470} width={660} height={940} fill="#000" opacity={0.28} transform="translate(14 18)" />
    <rect x={-330} y={-470} width={660} height={940} fill="#f2ead6" stroke={INK} strokeWidth={6} />
    <rect x={-330} y={-470} width={660} height={120} fill="#1d2b4a" />
    <Latin x={0} y={-430} s={34} fill="#f2ead6" ls={4}>REWARDS FOR JUSTICE</Latin>
    <Latin x={0} y={-376} s={52} fill="#e8c23a" ls={3}>WANTED</Latin>
    <rect x={-210} y={-330} width={420} height={420} fill="#c9b48a" stroke={INK} strokeWidth={5} />
    <svg x={-210} y={-330} width={420} height={420} viewBox="-70 10 540 540" preserveAspectRatio="xMidYMin slice"><Maduro variant="power" sash={false} mood="stern" /></svg>
    <Latin x={0} y={150} s={42}>NICOLÁS MADURO MOROS</Latin>
    <Latin x={0} y={200} s={26} fill="#444">Narco-terrorism · Cocaine trafficking</Latin>
    <Latin x={0} y={250} s={30}>REWARD UP TO</Latin>
    <Latin x={0} y={350} s={98} fill="#b3261e">{amount}</Latin>
    <path d="M -300 400 H 300" stroke={INK} strokeWidth={3} />
    <Latin x={0} y={440} s={22} fill="#555">U.S. DEPARTMENT OF STATE</Latin>
  </g>
);
// the US indictment
const Indictment: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-300} y={-400} width={600} height={800} fill="#000" opacity={0.25} transform="translate(12 14)" />
    <rect x={-300} y={-400} width={600} height={800} fill="#fbfaf4" stroke={INK} strokeWidth={5} />
    <circle cx={0} cy={-300} r={60} fill="#e8d8a8" stroke="#8a6a2a" strokeWidth={6} />
    <circle cx={0} cy={-300} r={44} fill="none" stroke="#8a6a2a" strokeWidth={3} />
    <Latin x={0} y={-190} s={26}>UNITED STATES DISTRICT COURT</Latin>
    <Latin x={0} y={-155} s={22} fill="#444">SOUTHERN DISTRICT OF NEW YORK</Latin>
    <path d="M -240 -125 H 240" stroke={INK} strokeWidth={3} />
    <Latin x={0} y={-80} s={30}>UNITED STATES OF AMERICA</Latin>
    <Latin x={0} y={-40} s={24} fill="#444">v.</Latin>
    <Latin x={0} y={0} s={34} fill="#7a1a14">NICOLÁS MADURO MOROS</Latin>
    <path d="M -240 30 H 240" stroke={INK} strokeWidth={3} />
    <Latin x={0} y={80} s={40}>INDICTMENT</Latin>
    {Array.from({ length: 7 }, (_, i) => <rect key={i} x={-240} y={120 + i * 34} width={i % 3 === 2 ? 300 : 480} height={12} fill="#8a8a8a" opacity={0.5} />)}
  </g>
);

// ── S0 hook — Caracas at night, a helicopter sweeps in over the city towards one lit house (nose first, left to right);
// then dawn in Brooklyn: the prison, and the man in cuffs.
const SHook: React.FC = () => {
  const t = useT();
  const b = ws(9), st = ws(8);
  const pA = 1 - fade(t, b - 0.15, b + 0.15);
  // the portrait: a shiver, then it is yanked up and out of the room
  const yk = lin(t, st + 0.15, st + 0.6, 0, 1);
  const shiv = t > st - 0.1 && t < st + 0.15 ? Math.sin(t * 90) * 6 : 0;
  const hx = lerp(t, ws(4), ws(8), 600, 1180);
  const beam = fade(t, ws(6), ws(7)) * (1 - fade(t, st + 0.5, b));
  const alarm = t > st && t < b ? (Math.floor(t * 8) % 2 ? 1 : 0) : 0;
  // New York: the cuffed photo drops in
  const dk = lin(t, b + 0.05, b + 0.5, 0, 1);
  return (
    <Stage>
      {pA > 0 && (
        <g opacity={pA}>
          <Cam z={lerp(t, 0, b, 1.0, 1.08)} cy={900}>
            {/* the president's sitting room at night: dark wallpaper, wainscoting, a big window */}
            <rect width={W} height={H} fill="#2a1e2a" />
            {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${i * 96 + 20} 0 V 1200`} stroke="#3a2a3a" strokeWidth={14} />)}
            <rect x={0} y={1200} width={W} height={250} fill="#3a2418" stroke={INK} strokeWidth={5} />
            {[0, 1, 2, 3].map((i) => <rect key={i} x={30 + i * 265} y={1230} width={220} height={180} fill="none" stroke="#5a3a28" strokeWidth={6} />)}
            <rect x={0} y={GROUND} width={W} height={H} fill="#5a3020" />
            {/* chandelier glow */}
            <circle cx={400} cy={560} r={360} fill="#ffcf80" opacity={0.08} />
            {/* the window, with the night city and the helicopter passing, nose first */}
            <defs><clipPath id="hkWin"><rect x={720} y={620} width={330} height={460} /></clipPath></defs>
            <g clipPath="url(#hkWin)">
              <rect x={720} y={620} width={330} height={460} fill="#1e3256" /><circle cx={980} cy={690} r={34} fill="#f4efe0" opacity={0.9} />
              <Stars n={20} />
              {Array.from({ length: 6 }, (_, i) => <rect key={i} x={740 + i * 50} y={940 - ((i * 53) % 90)} width={40} height={200} fill="#1a2238" />)}
              {Array.from({ length: 14 }, (_, i) => <rect key={i} x={752 + (i % 6) * 50} y={960 - ((i * 53) % 90) + Math.floor(i / 6) * 40} width={8} height={12} fill="#ffd27a" opacity={0.7} />)}
              <StealthHawk x={hx} y={780} s={0.72} t={t} />
              <path d={`M ${hx} 840 L ${hx - 110} 1080 L ${hx + 110} 1080 Z`} fill="#e8f4ff" opacity={0.3 * fade(t, ws(5), ws(6))} />
            </g>
            <rect x={720} y={620} width={330} height={460} fill="none" stroke="#c8a878" strokeWidth={14} />
            <path d="M 885 620 V 1080 M 720 850 H 1050" stroke="#c8a878" strokeWidth={8} />
            {/* curtains */}
            <path d="M 650 580 H 735 C 725 760 740 960 720 1120 H 650 Z" fill="#7a1a24" stroke={INK} strokeWidth={4} />
            <path d="M 1110 580 H 1035 C 1045 760 1030 960 1050 1120 H 1110 Z" fill="#7a1a24" stroke={INK} strokeWidth={4} />
            <rect x={680} y={566} width={400} height={22} rx={8} fill="#c8a040" stroke={INK} strokeWidth={4} />
            {/* the searchlight sweeping into the room */}
            <path d={`M 880 700 L ${lerp(t, ws(6), b, 120, 300)} 700 L ${lerp(t, ws(6), b, 160, 360)} 1300 L 880 1000 Z`} fill="#e8f4ff" opacity={0.18 * beam} />
            {/* the portrait's ghost on the wallpaper, and its nail */}
            <rect x={210} y={640} width={380} height={520} fill="#3a2c3a" opacity={0.9 * fade(t, st + 0.15, st + 0.3)} />
            <circle cx={400} cy={620} r={7} fill="#9a9aa0" stroke={INK} strokeWidth={2} />
            <path d="M 400 620 L 320 656 M 400 620 L 480 656" stroke="#8a7a60" strokeWidth={3} opacity={1 - fade(t, st + 0.15, st + 0.2)} />
            {/* the presidential portrait, gold frame, then gone */}
            <g transform={`translate(${shiv} ${-1300 * yk * yk}) rotate(${10 * yk} 400 900)`}>
              <Framed x={400} y={900} w={340} sepia={false} bg="#2a4a7a" frame="#c8a040"><Maduro variant="power" mood="smile" /></Framed>
              {yk > 0 && <path d="M 400 640 V -800" stroke="#1d1d22" strokeWidth={5} />}
            </g>
            {/* a small Venezuelan flag on a desk stand */}
            <g transform="translate(120 1200)"><rect x={-6} y={-260} width={8} height={260} fill="#c8a040" /><g transform="translate(-2 -260)"><VenFlag w={130} t={t} pole={false} /></g></g>
          </Cam>
          <rect width={W} height={H} fill="#c4161c" opacity={0.12 * alarm} />
          <Vignette o={0.55} />
        </g>
      )}
      {pA < 1 && (
        <g opacity={1 - pA}>
          {/* New York at dawn: the skyline, Liberty, and the photo of him in handcuffs */}
          <Sky top="#e88a5a" bot="#f8d8a8" id="h0D" />
          <circle cx={820} cy={1040} r={110} fill="#fff0c0" opacity={0.9} />
          <Cam z={lerp(t, b, cl(1), 1.06, 1.0)} cy={1100}>
            <NYSkyline y={1300} c="#6a5068" lit={0.3} />
            <rect x={0} y={1300} width={W} height={H} fill="#4a6a8a" />
            {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${(i * 170 + t * 40) % 1200 - 100} ${1340 + (i % 3) * 36} h 80`} stroke="#fff" strokeWidth={4} opacity={0.35} />)}
            <Liberty x={140} y={1310} s={1.15} c="#4a8a7a" />
          </Cam>
          <g transform={`translate(0 ${-1200 * (1 - dk) * (1 - dk)})`}>
            <Framed x={590} y={860} w={420} rot={-3 + 3 * dk} sepia={false} bg="#d8dce4" full><Maduro variant="captured" /></Framed>
          </g>
          {[0, 1, 2].map((i) => <Flash key={i} t={t} at={b + 0.5 + i * 0.3} d={0.1} />)}
          <Badge x={590} y={1320} k={pop(t, ws(13))} text="زندانِ نیویورک" s={60} />
          <Vignette o={0.35} />
        </g>
      )}
      {/* the question, word by word, at the top centre */}
      <g>
        {[[0, 540, 360, 88, "چجوری"], [1, 725, 500, 76, "رئیس‌جمهورِ"], [2, 470, 500, 76, "یه"], [3, 335, 500, 76, "کشور"]].map(([i, x, y, sz, w]) => (
          <Txt key={i as number} x={x as number} y={y as number} s={sz as number} fill={i === 0 ? "#ffcc33" : "#fff"} stroke="#000" sw={14} o={fade(t, ws(i as number) - 0.05, ws(i as number) + 0.1) * (1 - fade(t, ws(9) - 0.3, ws(9)))}>{w as string}</Txt>
        ))}
      </g>
    </Stage>
  );
};

// ── S1 «اسمش نیکلاس مادوروئه؛ مردی که یه روزی راننده‌ی اتوبوس بود.» — a 1990s Caracas street; the bus pulls in from the
// left, nose first, and stops; young Maduro at the wheel, then standing by the door.
const S1: React.FC = () => {
  const t = useT();
  const a = cl(1);
  const bx = lerp(t, a, ws(23) + 0.2, -500, 560);
  const out = fade(t, ws(24), ws(24) + 0.35);
  return (
    <Stage>
      <DaySky id="s1S" />
      <Clouds t={t} y={300} />
      <Cam z={lerp(t, a, cl(2), 1.0, 1.06)} cy={1200}>
        <Caracas y={1260} />
        <Ground y={1260} c="#8a8478" />
        <rect x={-100} y={1270} width={1280} height={120} fill="#4a4a50" />
        {Array.from({ length: 8 }, (_, i) => <rect key={i} x={i * 160 - 40} y={1325} width={90} height={10} fill="#f4f2ec" />)}
        <Bus x={bx} y={1380} s={0.95} t={lin(t, a, ws(23) + 0.2, 0, 4)} driver={out < 0.5} />
        <g opacity={out}><At x={880} y={GROUND} h={620}><Maduro variant="driver" mood="smile" blink={blinkAt(t)} talk={0} look={-0.4} /></At></g>
      </Cam>
      <NameCard x={540} y={560} k={pop(t, ws(17))} name="نیکلاس مادورو" />
      <Badge x={540} y={760} k={pop(t, ws(23))} text="راننده‌ی اتوبوس" s={56} bg="#1d3a8a" />
      <Txt x={540} y={360} s={52} fill="#1d2b4a" o={fade(t, a + 0.1, a + 0.4)}>کاراکاس، دهه‌ی ۱۹۹۰</Txt>
      <Vignette o={0.3} />
    </Stage>
  );
};

// ── S2 «توی کاراکاس اتوبوس می‌روند، و رهبرِ سندیکای راننده‌ها شد.» — the bus drives across town; then Maduro with a
// megaphone in front of the drivers, the union banner behind.
const S2: React.FC = () => {
  const t = useT();
  const b = ws(30);
  const p2 = fade(t, b - 0.1, b + 0.25);
  return (
    <Stage>
      <DaySky id="s2S" />
      <Clouds t={t} y={320} />
      {p2 < 1 && (
        <g opacity={1 - p2}>
          <Caracas y={1250} />
          <Ground y={1250} c="#8a8478" />
          <rect x={-100} y={1260} width={1280} height={130} fill="#4a4a50" />
          {Array.from({ length: 9 }, (_, i) => <rect key={i} x={((i * 160 - t * 500) % 1440 + 1440) % 1440 - 200} y={1320} width={90} height={10} fill="#f4f2ec" />)}
          <Bus x={540 + Math.sin(t * 2) * 10} y={1380} s={0.95} t={t * 1.6} />
        </g>
      )}
      {p2 > 0 && (
        <g opacity={p2}>
          <Ground y={1250} c="#9a9488" />
          <rect x={120} y={600} width={840} height={140} rx={8} fill="#c8202c" stroke={INK} strokeWidth={6} />
          <Latin x={540} y={668} s={52} fill="#fff" ls={2}>SINDICATO</Latin>
          <Latin x={540} y={718} s={34} fill="#ffe0a0">METRO DE CARACAS</Latin>
          {[[120, 1], [300, 2], [780, 3], [960, 0]].map(([x, sd], i) => <At key={i} x={x} y={GROUND - 20} h={420}><VenCivilian kind={i === 3 ? "woman" : "man"} seed={sd} mood="smile" blink={blinkAt(t, i)} wave={(Math.sin(t * 5 + i) + 1) * 0.3} /></At>)}
          <At x={540} y={GROUND} h={640}><Maduro variant="driver" mood="smile" wave={0.9} talk={talkAt(t) * 0.7} blink={blinkAt(t, 4)} /></At>
        </g>
      )}
      <Badge x={540} y={440} k={pop(t, ws(31))} text="رهبرِ سندیکای راننده‌ها" s={54} bg="#c8202c" />
      <Vignette o={0.3} />
    </Stage>
  );
};

// ── S3 «همونجا با هوگو چاوز آشنا شد، و دیگه از کنارش جم نخورد.» — Chávez in the red beret; Maduro steps up beside him;
// then a stack of photos: always one step behind Chávez.
const S3: React.FC = () => {
  const t = useT();
  const a = cl(3);
  const mx = lerp(t, a + 0.2, ws(39), 1250, 740);
  return (
    <Stage>
      <Sky top="#c8202c" bot="#f0a060" id="s3S" />
      <g opacity={0.25}><g transform="translate(140 260)"><VenFlag w={800} t={t} pole={false} /></g></g>
      <Ground y={GROUND - 10} c="#5a3a2a" />
      <At x={360} y={GROUND} h={720}><Chavez variant="beret" mood="smile" wave={0.85 * fade(t, ws(36), ws(37))} talk={t > ws(37) && t < ws(40) ? talkAt(t) : 0} blink={blinkAt(t)} look={0.5} /></At>
      <At x={mx} y={GROUND} h={700}><Maduro variant="driver" mood="smile" blink={blinkAt(t, 2)} look={-0.6} /></At>
      <NameCard x={360} y={520} k={pop(t, ws(37))} name="هوگو چاوز" />
      {/* "never left his side": little photo strip */}
      {[0, 1, 2].map((i) => (
        <PhotoFrame key={i} x={250 + i * 290} y={760} w={220} h={170} k={pop(t, ws(42) + i * 0.25)} rot={(i - 1) * 6}>
          <rect width={220} height={170} fill={["#d8c8a8", "#c8b898", "#b8a888"][i]} />
          <svg x={-10} y={0} width={130} height={170} viewBox="80 60 240 320"><Chavez variant={i === 1 ? "red" : "beret"} mood="smile" /></svg>
          <svg x={95} y={0} width={130} height={170} viewBox="80 60 240 320"><Maduro variant={i === 2 ? "power" : "driver"} sash={false} mood="smile" /></svg>
        </PhotoFrame>
      ))}
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S4 «چاوز اونو وزیرِ خارجه کرد، بعد معاونِ خودش.» — Maduro in a suit behind a desk; the name plate reads "Foreign
// Minister", then it is crossed out and replaced by "Vice President".
const S4: React.FC = () => {
  const t = useT();
  return (
    <Stage>
      <Sky top="#1d2b4a" bot="#3a5a8a" id="s4S" />
      {/* a globe behind */}
      <g transform="translate(540 760)" opacity={0.35}>
        <circle r={340} fill="#2a4a7a" stroke="#8ab4d8" strokeWidth={6} />
        {[-200, -100, 0, 100, 200].map((yy) => <ellipse key={yy} rx={Math.sqrt(340 * 340 - yy * yy)} ry={14} cy={yy} fill="none" stroke="#8ab4d8" strokeWidth={3} />)}
        <ellipse rx={150} ry={340} fill="none" stroke="#8ab4d8" strokeWidth={3} /><ellipse rx={280} ry={340} fill="none" stroke="#8ab4d8" strokeWidth={3} />
      </g>
      <g transform="translate(150 380)"><VenFlag w={150} t={t} /></g>
      <At x={540} y={GROUND} h={760}><Maduro variant="power" sash={false} mood="smile" blink={blinkAt(t)} talk={0} /></At>
      <rect x={120} y={1180} width={840} height={60} fill="#6a4a30" stroke={INK} strokeWidth={6} />
      <rect x={160} y={1240} width={760} height={220} fill="#5a3a24" stroke={INK} strokeWidth={6} />
      <NamePlate x={540} y={1160} k={pop(t, ws(49)) * (1 - fade(t, ws(53) - 0.1, ws(53) + 0.1))} text="وزیرِ خارجه" strike={lin(t, ws(52), ws(53) - 0.15, 0, 1)} />
      <NamePlate x={540} y={1160} k={pop(t, ws(53))} text="معاونِ رئیس‌جمهور" bg="#7a1a14" />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S5 «سالِ ۲۰۱۳ چاوز مرد؛ و رانندۀ اتوبوسِ دیروز، رئیس‌جمهورِ ونزوئلا شد.» — Chávez's portrait with a black ribbon
// and candles; then the bus driver photo turns into the president with the sash.
const S5: React.FC = () => {
  const t = useT();
  const a = cl(5);
  const p2 = fade(t, ws(62), ws(62) + 0.4);
  return (
    <Stage>
      <rect width={W} height={H} fill="#141012" />
      <YearCard x={540} y={360} k={pop(t, ws(56))} text={fa(2013)} dark />
      <g opacity={1 - p2}>
        <Framed x={540} y={860} w={420} k={pop(t, a + 0.1)} sepia label="هوگو چاوز"><Chavez variant="beret" mood="neutral" /></Framed>
        <path d="M 300 560 L 380 560 L 300 640 Z" fill="#111" opacity={pop(t, ws(61))} />
        {[300, 780].map((cx, i) => <Candle key={cx} x={cx} y={1330} t={t + i} s={1.4} />)}
      </g>
      {p2 > 0 && (
        <g opacity={p2}>
          <g opacity={0.3}><g transform="translate(140 560)"><VenFlag w={800} t={t} pole={false} /></g></g>
          <Framed x={300} y={860} w={260} k={1 - fade(t, ws(66), ws(66) + 0.3) * 0.15} rot={-6} label="دیروز"><Maduro variant="driver" mood="smile" /></Framed>
          {pop(t, ws(66) - 0.1, 0.5) > 0.02 && <At x={720} y={GROUND} h={760 * pop(t, ws(66) - 0.1, 0.5)}><Maduro variant="power" mood="smile" blink={blinkAt(t)} wave={0.6 * fade(t, ws(67), ws(68))} /></At>}
          <Badge x={720} y={560} k={pop(t, ws(66))} text="رئیس‌جمهور" s={62} bg="#c8202c" />
        </g>
      )}
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S6 «بدونِ مدرکِ دانشگاهی؛ حتی بدونِ دیپلم و دانشِ خاصی.» — a university degree and a school diploma, each crossed
// out with a red X; Maduro shrugs below.
const S6: React.FC = () => {
  const t = useT();
  return (
    <Stage>
      <Sky top="#e8e0cc" bot="#d4c6a6" id="s6S" />
      {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M 0 ${200 + i * 100} H ${W}`} stroke="#b8a888" strokeWidth={2} opacity={0.4} />)}
      <Diploma x={540} y={540} s={0.95 * pop(t, ws(70) - 0.1)} rot={-4} title="مدرکِ دانشگاهی" sub="UNIVERSIDAD" />
      <XMark x={540} y={540} k={lin(t, ws(71), ws(71) + 0.35, 0, 1)} />
      <Diploma x={540} y={950} s={0.85 * pop(t, ws(73) - 0.1)} rot={3} title="دیپلم" sub="BACHILLERATO" />
      <XMark x={540} y={950} k={lin(t, ws(74), ws(74) + 0.35, 0, 1)} s={0.85} />
      <g opacity={fade(t, ws(76) - 0.2, ws(76))}><At x={540} y={GROUND} h={360}><Maduro variant="power" mood="smile" blink={blinkAt(t)} wave={0} /></At></g>
      <Vignette o={0.3} />
    </Stage>
  );
};

// ── S7 «ونزوئلا روی بزرگ‌ترین ذخیره‌ی نفتِ دنیا نشسته بود.» — the map of Venezuela; pumpjacks rise all over it, and a
// counter: 303 billion barrels.
const S7: React.FC = () => {
  const t = useT();
  const a = cl(7);
  const jacks: [number, number][] = [[-71.5, 10.2], [-70.6, 9.0], [-64.5, 9.2], [-63.4, 8.6], [-65.8, 8.9], [-62.3, 8.4], [-68.9, 8.0]];
  return (
    <Stage>
      <Cam z={lerp(t, a, cl(8), 1.0, 1.08)} cx={geo12(-66, 8)[0]} cy={geo12(-66, 8)[1]}>
        <VenMap t={t} hi={fade(t, cl(7), cl(7) + 0.4)} labels={false} />
        {jacks.map(([lo, la], i) => { const [x, y] = geo12(lo, la); return <g key={i} opacity={pop(t, ws(80) + i * 0.12)}><Pumpjack x={x} y={y} s={0.5} t={t + i} /></g>; })}
      </Cam>
      <Counter x={540} y={1300} k={pop(t, ws(81))} value={`${fa(Math.round(lin(t, ws(81), ws(84), 0, 303)))}`} label="میلیارد بشکه نفت" />
      <Badge x={540} y={420} k={pop(t, ws(80))} text="بزرگ‌ترین ذخیره‌ی نفتِ دنیا" s={52} bg="#111" fg="#ffcc33" />
    </Stage>
  );
};

// ── S8 «ولی قیمتِ نفت ریخت، و اقتصاد با سر زمین خورد.» — the oil price chart: $100 in 2014 down to about $30; then the
// word "economy" falls off the chart and smashes into the ground.
const S8: React.FC = () => {
  const t = useT();
  const a = cl(8);
  const pts: [number, number][] = [[0, 105], [0.15, 100], [0.3, 95], [0.45, 60], [0.6, 48], [0.75, 38], [0.9, 30], [1, 33]];
  const k = lin(t, ws(87), ws(89) + 0.4, 0, 1);
  const X = (q: number) => 160 + q * 760, Y = (v: number) => 1180 - v * 6;
  const shown = pts.filter(([q]) => q <= k);
  const fall = lin(t, ws(93), ws(95), 0, 1);
  const shk = shake(t, ws(95), 0.6, 20);
  return (
    <Stage>
      <rect width={W} height={H} fill="#121a22" />
      <g transform={`translate(${shk} 0)`}>
        {[20, 40, 60, 80, 100].map((v) => <g key={v}><path d={`M 160 ${Y(v)} H 920`} stroke="#2e3a46" strokeWidth={3} /><Latin x={120} y={Y(v) + 12} s={30} fill="#6a7a8a">{`$${v}`}</Latin></g>)}
        <Latin x={X(0)} y={1240} s={32} fill="#8a9aaa">2014</Latin>
        <Latin x={X(1)} y={1240} s={32} fill="#8a9aaa">2016</Latin>
        {shown.length > 1 && <path d={"M " + shown.map(([q, v]) => `${X(q)} ${Y(v)}`).join(" L ")} stroke="#ff4a3a" strokeWidth={14} fill="none" strokeLinejoin="round" strokeLinecap="round" />}
        {shown.length > 0 && <circle cx={X(shown[shown.length - 1][0])} cy={Y(shown[shown.length - 1][1])} r={18} fill="#ff4a3a" />}
        <g transform="translate(900 450)"><Barrel x={0} y={lerp(t, ws(88), ws(89) + 0.3, 0, 700)} s={0.7} /></g>
        {/* "economy" block falling */}
        <g transform={`translate(380 ${lerp(t, ws(93), ws(95), 620, 1240)}) rotate(${fall * 24})`} opacity={fade(t, ws(91) - 0.2, ws(91))}>
          <rect x={-230} y={-80} width={460} height={140} rx={16} fill="#ffcc33" stroke={INK} strokeWidth={7} />
          <Txt x={0} y={22} s={78}>اقتصاد</Txt>
        </g>
        <Gas x={380} y={1280} k={lin(t, ws(95), ws(95) + 0.8, 0, 1)} s={0.9} />
        <rect x={0} y={1300} width={W} height={200} fill="#2a2420" />
      </g>
      <Txt x={540} y={420} s={60} fill="#fff" o={fade(t, a, a + 0.3)}>قیمتِ هر بشکه نفت</Txt>
      <Badge x={540} y={560} k={pop(t, ws(89)) * (1 - fade(t, ws(91) - 0.3, ws(91)))} text="سقوط!" s={64} />
    </Stage>
  );
};

// ── S9 «تورم به میلیون درصد رسید؛ مردم با کیسه‌های پر از پول، فقط چندتا نون می‌تونستن بخرن.» — an inflation counter
// spinning up to 1,000,000%; then a man pours a sack of notes on the counter and gets a few loaves.
const S9: React.FC = () => {
  const t = useT();
  const a = cl(9), b = ws(101);
  const v = Math.round(Math.pow(10, lin(t, a + 0.1, ws(100), 1, 6)));
  const p2 = fade(t, b - 0.15, b + 0.2);
  const p3 = fade(t, ws(106) - 0.1, ws(106) + 0.15);
  const wx = lerp(t, b - 0.2, ws(106), -80, 820);
  return (
    <Stage>
      <rect width={W} height={H} fill="#1a1414" />
      <g opacity={1 - p2}>
        <Txt x={540} y={520} s={70} fill="#fff">تورم</Txt>
        <Counter x={540} y={800} k={pop(t, a)} value={`${faGroup(v)}٪`} s={1.25} fg="#ff5a3a" />
        <Notes x={260} y={1300} s={1.2} n={10} /><Notes x={820} y={1320} s={1.1} n={8} />
      </g>
      {p2 > 0 && p3 < 1 && (
        <g opacity={p2 * (1 - p3)}>
          {/* a Caracas street: the man pushes a wheelbarrow of cash, wheel first, towards the bakery door */}
          <Sky top="#9ac8e8" bot="#e8f0e0" id="s9S" />
          <path d="M -100 900 L 60 760 L 180 820 L 300 700 L 420 800 V 1000 H -100 Z" fill="#8aa07a" opacity={0.7} />
          {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-40 + i * 46} y={780 + ((i * 37) % 60)} width={40} height={36} fill={["#e8a87a", "#d8c07a", "#9ac0d8", "#e8d8c8"][i % 4]} stroke={INK} strokeWidth={2} opacity={0.8} />)}
          <rect x={0} y={GROUND - 4} width={W} height={H} fill="#8a8478" />
          <rect x={0} y={GROUND - 4} width={W} height={18} fill="#b8b0a0" stroke={INK} strokeWidth={4} />
          <Bakery x={300} y={GROUND} w={780} h={900} t={t} />
          <Wheelbarrow x={wx} y={GROUND + 4} s={1.1} t={t} />
          <At x={wx - 425} y={GROUND} h={560} rot={-4}><VenCivilian kind="man" seed={0} mood="stern" blink={blinkAt(t)} /></At>
        </g>
      )}
      {p3 > 0 && (
        <g opacity={p3}>
          {/* inside: the cash is tipped onto the counter; the baker hands over a few loaves */}
          <rect width={W} height={H} fill="#e8d4b0" />
          {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${i * 80} 0 V ${GROUND}`} stroke="#000" strokeWidth={2} opacity={0.04} />)}
          {/* back shelves, almost empty */}
          {[700, 860].map((y) => <rect key={y} x={560} y={y} width={480} height={16} fill="#8a5a34" stroke={INK} strokeWidth={3} />)}
          <Bread x={640} y={700} s={0.6} /><Bread x={960} y={860} s={0.6} />
          {/* the price board: crossed out again and again */}
          <g transform="translate(250 760)">
            <rect x={-170} y={-170} width={340} height={300} rx={10} fill="#2a3a30" stroke="#7a5230" strokeWidth={12} />
            <text x={0} y={-110} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={900} fontSize={42} fill="#f4efe2">PAN</text>
            {["Bs 1.000", "Bs 50.000", "Bs 2.000.000"].map((v, i) => {
              const o = fade(t, ws(106) + 0.1 + i * 0.35, ws(106) + 0.25 + i * 0.35);
              return (
                <g key={i} opacity={o}>
                  <text x={0} y={-40 + i * 66} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={700} fontSize={i === 2 ? 46 : 38} fill={i === 2 ? "#ffcc33" : "#e8e4d8"}>{v}</text>
                  {i < 2 && <path d={`M -110 ${-52 + i * 66} H 110`} stroke="#e85a4a" strokeWidth={6} opacity={fade(t, ws(106) + 0.3 + i * 0.35, ws(106) + 0.4 + i * 0.35)} />}
                </g>
              );
            })}
          </g>
          <At x={840} y={1150} h={560}><VenCivilian kind="old" seed={2} mood="stern" blink={blinkAt(t, 4)} /></At>
          <path d="M 790 760 H 890 V 700 C 890 660 790 660 790 700 Z" fill="#fff" stroke={INK} strokeWidth={4} />
          {/* the counter */}
          <rect x={520} y={1150} width={600} height={300} fill="#a8744a" stroke={INK} strokeWidth={6} />
          <rect x={500} y={1130} width={640} height={30} fill="#c8946a" stroke={INK} strokeWidth={5} />
          {/* cash piling on the counter as the barrow empties */}
          <Notes x={640} y={1110} s={0.75} n={Math.round(lin(t, ws(107), ws(108) + 0.2, 0, 9))} />
          <Notes x={760} y={1112} s={0.7} n={Math.round(lin(t, ws(107) + 0.15, ws(108) + 0.35, 0, 7))} />
          <rect x={0} y={GROUND - 4} width={W} height={H} fill="#7a6048" />
          <Wheelbarrow x={450} y={GROUND + 4} s={1.0} load={1 - lin(t, ws(107), ws(108) + 0.3, 0, 0.95)} />
          <At x={70} y={GROUND} h={560}><VenCivilian kind="man" seed={0} mood={t > ws(109) ? "scared" : "stern"} blink={blinkAt(t, 1)} /></At>
          {/* three loaves come over the counter */}
          {[0, 1, 2].map((i) => {
            const k = lin(t, ws(108) + i * 0.15, ws(108) + i * 0.15 + 0.4, 0, 1);
            return k > 0 ? <g key={i}><Bread x={860 - k * 480 + i * 60} y={1125 + k * 175 - Math.sin(k * Math.PI) * 160 - i * 8} s={0.75} /></g> : null;
          })}
          <Badge x={540} y={420} k={pop(t, ws(109))} text="فقط چندتا نون" s={58} bg="#111" fg="#ffcc33" />
        </g>
      )}
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S10 «قفسه‌ی مغازه‌ها خالی شد، و نزدیکِ هشت میلیون نفر از کشور فرار کردن.» — empty shelves; then a long line of people
// with suitcases walking out across the border bridge, and the counter.
const S10: React.FC = () => {
  const t = useT();
  const b = ws(116);
  const p2 = fade(t, b - 0.15, b + 0.25);
  return (
    <Stage>
      {p2 < 1 && (
        <g opacity={1 - p2}>
          <rect width={W} height={H} fill="#d8d4c8" />
          <Shelves x={60} y={360} w={460} h={1000} items={1} />
          <Shelves x={560} y={360} w={460} h={1000} items={0} />
          <rect x={0} y={1360} width={W} height={600} fill="#b8b4a8" />
          <Badge x={540} y={300} k={pop(t, ws(114))} text="خالی" s={64} />
        </g>
      )}
      {p2 > 0 && (
        <g opacity={p2}>
          <Sky top="#e8b888" bot="#f4e0c0" id="s10S" />
          <path d="M -100 1100 Q 300 900 600 1000 Q 900 1080 1180 940 V 1300 H -100 Z" fill="#8a9a6a" />
          <Ground y={1200} c="#a89a78" />
          {/* the bridge */}
          <rect x={-100} y={1280} width={1280} height={40} fill="#8a8a8a" stroke={INK} strokeWidth={5} />
          {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 100} y={1220} width={10} height={60} fill="#6a6a6a" />)}
          <path d="M -100 1220 H 1180" stroke="#6a6a6a" strokeWidth={8} />
          <g transform="translate(940 860)"><VenFlag w={120} t={t} /></g>
          {Array.from({ length: 9 }, (_, i) => {
            const x = 1100 - ((t - b) * 120 + i * 130) % 1300;
            return (
              <g key={i} transform={`translate(${x} 0)`}>
                <At x={0} y={1290 - Math.abs(Math.sin(t * 6 + i)) * 6} h={300 + (i % 3) * 30}><VenCivilian kind={i % 3 === 1 ? "woman" : i % 4 === 3 ? "old" : "man"} seed={i} blink={blinkAt(t, i)} /></At>
                <Suitcase x={-60} y={1290} s={0.8} c={["#8a4a2a", "#2a4a8a", "#4a6a3a"][i % 3]} />
              </g>
            );
          })}
          <Counter x={540} y={600} k={pop(t, ws(118))} value={`${fa(Math.round(lin(t, ws(118), ws(120), 0, 8)))} میلیون`} label="نفر رفتن" />
        </g>
      )}
      <Vignette o={0.3} />
    </Stage>
  );
};

// ── S11 «مردم ریختن تو خیابون؛ جوابشون گاز اشک‌آور و زندان و گلوله بود.» — a street full of flags; the National Guard line
// with shields; tear-gas canisters arc over and the clouds spread.
const S11: React.FC = () => {
  const t = useT();
  return (
    <Stage>
      <Sky top="#8a9aa8" bot="#d8d0c0" id="s11S" />
      <Caracas y={1100} />
      <Ground y={1100} c="#6a6460" />
      {/* protesters on the left */}
      {Array.from({ length: 6 }, (_, i) => (
        <At key={i} x={60 + (i % 3) * 150 + (i > 2 ? 60 : 0)} y={i > 2 ? GROUND : 1300} h={i > 2 ? 460 : 400}>
          <VenCivilian kind={i % 3 === 1 ? "woman" : "man"} seed={i} flag={i % 2 === 0} t={t + i} mood={t > ws(130) ? "scared" : "stern"} blink={blinkAt(t, i)} />
        </At>
      ))}
      {/* the Guard on the right */}
      {[0, 1, 2].map((i) => <g key={i} opacity={fade(t, ws(129) - 0.3, ws(129))}><At x={720 + i * 150} y={i === 1 ? GROUND : 1330} h={i === 1 ? 520 : 460}><Guard seed={i} blink={blinkAt(t, i + 3)} /></At></g>)}
      <Canister t={t} t0={ws(130)} x0={760} x1={300} y0={1100} peak={300} />
      <Canister t={t} t0={ws(131)} x0={900} x1={160} y0={1080} peak={360} />
      <Gas x={300} y={1150} k={lin(t, ws(130) + 0.9, ws(133), 0, 1)} />
      <Gas x={160} y={1220} k={lin(t, ws(131) + 0.9, ws(134), 0, 1)} />
      <Flash t={t} at={ws(135)} d={0.2} />
      <g transform="translate(540 440)">
        <Chip x={-300} y={0} k={pop(t, ws(130))} label="گاز اشک‌آور"><Gas x={0} y={0} k={0.4} s={0.5} /></Chip>
        <Chip x={0} y={0} k={pop(t, ws(133))} label="زندان"><Bars x={-60} y={-60} w={120} h={120} n={4} /></Chip>
        <Chip x={300} y={0} k={pop(t, ws(135))} label="گلوله"><path d="M -14 50 V -20 Q 0 -60 14 -20 V 50 Z" fill="#c8a040" stroke={INK} strokeWidth={4} /></Chip>
      </g>
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S12 «سالِ ۲۰۲۴ انتخابات شد؛ مخالفا برگه‌ها رو نشون دادن که باخته.» — the ballot box; Machado holds up the tally
// sheets with their QR codes; the bars from the opposition's count: González ~67%, Maduro ~30%.
const S12: React.FC = () => {
  const t = useT();
  return (
    <Stage>
      <Sky top="#1d2b4a" bot="#2a3a5a" id="s12S" />
      <YearCard x={540} y={360} k={pop(t, ws(141))} text={fa(2024)} dark />
      {/* ballot box */}
      <g transform="translate(260 900)" opacity={1 - fade(t, ws(144) - 0.35, ws(144) - 0.05)}>
        <rect x={-150} y={-130} width={300} height={260} fill="#f4f2ec" stroke={INK} strokeWidth={6} />
        <rect x={-80} y={-136} width={160} height={14} fill={INK} />
        <path d={`M -40 ${-136 - 80 * (1 - fade(t, ws(142), ws(142) + 0.6))} h 80 v 70 h -80 Z`} fill="#fff" stroke={INK} strokeWidth={4} />
        <Latin x={0} y={40} s={40} fill="#1d3a8a">CNE</Latin>
      </g>
      <g opacity={fade(t, ws(144) - 0.05, ws(144) + 0.25)}>
        <At x={300} y={GROUND} h={720}><Machado mood="smile" wave={0.9} blink={blinkAt(t)} /></At>
        {[0, 1, 2].map((i) => <Acta key={i} x={150 + i * 40} y={820 - i * 30} s={0.6 * pop(t, ws(145) + i * 0.12)} rot={-12 + i * 10} />)}
      </g>
      <g opacity={fade(t, ws(146), ws(147))}>
        <Txt x={760} y={760} s={40} fill="#c8d4e8">طبقِ برگه‌های مخالفان</Txt>
        <VoteBar x={600} y={820} w={300} k={lin(t, ws(147), ws(149), 0, 1)} pct={67} color="#2a8a4a" label="رقیب" />
        <VoteBar x={600} y={940} w={300} k={lin(t, ws(147), ws(149), 0, 1)} pct={30} color="#c8202c" label="مادورو" />
      </g>
      <Stamp x={740} y={1180} k={pop(t, ws(150))} text="باخت" s={90} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S13 «ولی مادورو خودشو برنده اعلام کرد، و موند.» — Maduro in his tricolour jacket on the stage before Miraflores,
// fist up, confetti; the word "winner?!".
const S13: React.FC = () => {
  const t = useT();
  return (
    <Stage>
      <NightSky id="s13S" />
      <Miraflores x={540} y={1100} s={0.95} night lit={1} t={t} />
      <Ground y={1100} c="#2a2830" />
      <rect x={140} y={1240} width={800} height={230} fill="#c8202c" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 40 }, (_, i) => {
        const k = t - ws(153) - (i % 8) * 0.05;
        return k > 0 ? <rect key={i} x={(i * 137) % W} y={((k * 380 + i * 41) % 1300) + 200} width={16} height={26} fill={["#f6c90e", "#00247d", "#cf142b", "#fff"][i % 4]} transform={`rotate(${i * 40 + t * 200} ${(i * 137) % W} ${((k * 380 + i * 41) % 1300) + 200})`} /> : null;
      })}
      <At x={540} y={1250} h={760}><Maduro variant="track" mood="smile" wave={0.95 * fade(t, ws(154), ws(154) + 0.2)} talk={t < ws(156) ? talkAt(t) * 0.6 : 0} blink={blinkAt(t)} /></At>
      <Badge x={540} y={440} k={pop(t, ws(154))} text="برنده؟!" s={70} bg="#ffcc33" fg={INK} />
      <Badge x={540} y={600} k={pop(t, ws(158))} text="و موند" s={52} bg="#111" fg="#fff" />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S14 «آمریکا اونو متهم کرد که رئیسِ یه کارتلِ قاچاقِ کوکائینه.» — the US indictment (Southern District of New York),
// wrapped cocaine bricks in front.
const S14: React.FC = () => {
  const t = useT();
  const a = cl(14);
  return (
    <Stage>
      <rect width={W} height={H} fill="#1a1c22" />
      <g transform="translate(780 1180)" opacity={0.7}><USFlag x={0} y={0} w={200} pole={false} t={t} /></g>
      <Indictment x={540} y={lerp(t, a, a + 0.5, 1100, 820)} s={0.95} rot={-3} />
      <Bricks x={540} y={1340} s={pop(t, ws(166)) * 1.1} />
      <Badge x={540} y={420} k={pop(t, ws(164))} text="رئیسِ کارتلِ کوکائین؟" s={54} bg="#7a1a14" />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S15 «و برای دستگیریش، پنجاه میلیون دلار جایزه گذاشت.» — the wanted poster; the reward spins up to $50,000,000.
const S15: React.FC = () => {
  const t = useT();
  const a = cl(15);
  const v = Math.round(lin(t, ws(172), ws(175), 15, 50));
  return (
    <Stage>
      <rect width={W} height={H} fill="#2a2420" />
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M 0 ${i * 200} H ${W}`} stroke="#3a322c" strokeWidth={3} />)}
      <WantedMaduro x={540} y={880} s={pop(t, a, 0.5) * 1.05} rot={2} amount={`$${v},000,000`} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S16 «اما مادورو خندید و گفت: بیا منو بگیر، ترسو! توی میرافلورس منتظرتم؛ دیر نکن.» — Maduro laughing at the podium
// before the palace; his words in speech bubbles.
const S16: React.FC = () => {
  const t = useT();
  return (
    <Stage>
      <DaySky id="s16S" />
      <Clouds t={t} y={300} />
      <Miraflores x={540} y={1150} s={1.0} t={t} />
      <Ground y={1150} c="#8a8478" />
      <At x={760} y={GROUND} h={760}><Maduro variant="track" mood="smile" talk={t > ws(181) ? talkAt(t) : 0} blink={blinkAt(t)} wave={t > ws(184) && t < ws(186) ? 0.85 : 0} /></At>
      {/* podium */}
      <path d="M 620 1240 L 900 1240 L 870 1470 L 650 1470 Z" fill="#5a3a24" stroke={INK} strokeWidth={6} />
      <g transform="translate(760 1330)"><circle r={50} fill="#f6c90e" stroke={INK} strokeWidth={4} /><circle r={30} fill="#00247d" /></g>
      {t > ws(179) && t < ws(181) && <Txt x={760} y={760} s={60} fill="#fff" stroke="#000" sw={10}>هاها!</Txt>}
      <Bubble x={540} y={430} k={pop(t, ws(182)) * (1 - fade(t, ws(186) - 0.1, ws(186)))} text="بیا منو بگیر، ترسو!" s={60} dir={1} />
      <Bubble x={540} y={430} k={pop(t, ws(186))} text="توی میرافلورس منتظرتم!" s={56} dir={1} />
      <Vignette o={0.3} />
    </Stage>
  );
};

// ── S17 «ناوهای جنگیِ آمریکا کم‌کم دورِ ونزوئلا جمع شدن.» — the map; one by one US warships sail into the Caribbean,
// bow first, and take up station off the coast.
const S17: React.FC = () => {
  const t = useT();
  const a = cl(17);
  const ships: [number, number, number][] = [[-71, 12.6, 0], [-66.6, 12.2, 1], [-62.8, 11.9, 2], [-69.2, 14.8, 3], [-64.8, 14.6, 4]];
  return (
    <Stage>
      <Cam z={1.0} cx={540} cy={800}>
        <VenMap t={t} dark labels />
      </Cam>
      {ships.map(([lo, la, i]) => {
        const [x, y] = geo12(lo, la);
        const k = lin(t, a + i * 0.45, a + i * 0.45 + 1.4, 0, 1);
        return k > 0 ? <g key={i} opacity={Math.min(1, k * 3)}><Destroyer x={x - 300 * (1 - k)} y={y} s={0.26} t={t} /></g> : null;
      })}
      <g opacity={pop(t, ws(196))}><g transform={`translate(${geo12(-61.2, 16.2)[0]} ${geo12(-61.2, 16.2)[1]})`}><Carrier x={0} y={0} s={0.2} t={t} /></g></g>
      <Txt x={540} y={1340} s={58} fill="#fff" stroke="#000" sw={10} o={fade(t, ws(193), ws(194))}>ناوهای جنگیِ آمریکا</Txt>
    </Stage>
  );
};

// ── S18 «سوم ژانویه‌ی ۲۰۲۶، ساعت دو بامداد، آسمونِ کاراکاس منفجر شد.» — the date card; the clock at 2:00; then the night
// skyline lights up with explosions, helicopters cross from left to right.
const S18: React.FC = () => {
  const t = useT();
  const boom = ws(210);
  return (
    <Stage>
      <NightSky id="s18S" />
      <g transform={`translate(${shake(t, boom, 0.8, 22)} 0)`}>
        <Caracas y={1350} night lit={1 - fade(t, boom, boom + 0.3) * 0.7} />
        <Ground y={1350} c="#101014" />
        <Fireball x={300} y={1080} k={lin(t, boom, boom + 1.2, 0, 1)} s={1.2} />
        <Fireball x={780} y={1020} k={lin(t, boom + 0.25, boom + 1.4, 0, 1)} s={1.0} />
        {[0, 1].map((i) => <StealthHawk key={i} x={lerp(t, ws(208) - 0.3 + i * 0.3, cl(19), -300, 1400)} y={720 + i * 120} s={0.5} t={t} />)}
      </g>
      <Flash t={t} at={boom} d={0.3} color="#ffe0a0" />
      <YearCard x={540} y={380} k={pop(t, ws(199)) * (1 - fade(t, ws(205) - 0.1, ws(205)))} text="۳ ژانویه‌ی ۲۰۲۶" s={0.8} dark />
      <g opacity={pop(t, ws(205)) * (1 - fade(t, boom - 0.2, boom))}><Clock x={540} y={460} r={130} h={2} m={0} dark /></g>
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S19 «کماندوهای آمریکایی ریختن تو خونه‌ی مادورو، و اونو با همسرش گرفتن.» — night-vision green: the operators move in
// from the left; then Maduro and Cilia, cuffed.
const S19: React.FC = () => {
  const t = useT();
  const a = cl(19), b = ws(218);
  const p2 = fade(t, b - 0.1, b + 0.25);
  return (
    <Stage filter="saturate(0.35) sepia(0.4) hue-rotate(50deg) brightness(0.95)">
      <rect width={W} height={H} fill="#1a2a1a" />
      {/* the room */}
      <rect x={0} y={300} width={W} height={1150} fill="#2a3a2a" />
      <rect x={760} y={520} width={220} height={930} fill="#1a241a" stroke={INK} strokeWidth={6} />
      <path d={`M 760 520 L ${760 + 200 * (1 - fade(t, a, a + 0.25))} 560 V 1410 L 760 1450 Z`} fill="#3a4a3a" stroke={INK} strokeWidth={5} />
      <Ground y={1450} c="#162016" />
      {p2 < 1 && (
        <g opacity={1 - p2}>
          {[0, 1, 2].map((i) => <Walker key={i} t={t} t0={a + i * 0.2} t1={a + 1.4 + i * 0.2} x0={-200 - i * 200} x1={300 + i * 220} y0={GROUND} y1={GROUND} h0={680} h1={680} seed={i}><Delta nvgDown laser id={`s19${i}`} skin={(["light", "tan", "brown"] as const)[i]} /></Walker>)}
        </g>
      )}
      {p2 > 0 && (
        <g opacity={p2}>
          <At x={180} y={GROUND} h={680}><Delta nvgDown id="s19a" /></At>
          <At x={430} y={GROUND} h={680}><Maduro variant="captured" mood="stern" /></At>
          <At x={680} y={GROUND} h={600}><Cilia variant="captured" mood="scared" blink={blinkAt(t)} /></At>
          <At x={920} y={GROUND} h={680}><Delta nvgDown skin="tan" id="s19b" /></At>
          <Badge x={680} y={720} k={pop(t, ws(221))} text="و همسرش" s={52} bg="#111" fg="#9aff9a" />
        </g>
      )}
      <Badge x={540} y={420} k={pop(t, ws(212))} text="کماندوهای آمریکایی" s={56} bg="#111" fg="#9aff9a" />
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S20 «با هلیکوپتر بردنشون روی یه کشتیِ جنگی، و از اونجا به نیویورک.» — the helicopter flies right over the dark sea and
// settles on the ship; then a plane climbs to the right, the route line to New York.
const S20: React.FC = () => {
  const t = useT();
  const a = cl(20), b = ws(230);
  const p2 = fade(t, b - 0.15, b + 0.25);
  const hx = lerp(t, a, ws(228), -300, 600), hy = lerp(t, ws(226), ws(229), 700, 980);
  return (
    <Stage>
      {p2 < 1 && (
        <g opacity={1 - p2}>
          <NightSky id="s20S" />
          <rect x={0} y={1150} width={W} height={800} fill="#0c1a2c" />
          {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${((i * 173 - t * 60) % 1200 + 1200) % 1200 - 60} ${1180 + (i % 5) * 50} q 20 -8 40 0`} stroke="#4a6a8a" strokeWidth={3} fill="none" />)}
          <Destroyer x={640} y={1170} s={0.75} t={t} night />
          <StealthHawk x={hx} y={hy} s={0.7} t={t} />
          <Badge x={540} y={420} k={pop(t, ws(228))} text="کشتیِ جنگیِ آمریکا" s={54} bg="#1d2b4a" />
        </g>
      )}
      {p2 > 0 && (
        <g opacity={p2}>
          <Sky top="#2a3a6a" bot="#f0a870" id="s20D" />
          <Clouds t={t} y={1100} o={0.6} />
          <Airliner x={lerp(t, b, cl(21), 120, 900)} y={lerp(t, b, cl(21), 1050, 700)} s={0.55} rot={-14} color="#e8eaee" />
          <path d={`M 120 1300 Q 540 900 ${lerp(t, b, cl(21), 120, 960)} ${lerp(t, b, cl(21), 1300, 780)}`} stroke="#ffcc33" strokeWidth={8} strokeDasharray="20 16" fill="none" />
          <Badge x={540} y={420} k={pop(t, ws(234))} text="نیویورک" s={64} />
        </g>
      )}
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S21 «چند ساعت بعد، تصویرش با دستبند دنیا رو گرفت.» — the photo (grey sweatsuit, blackout goggles, ear defenders,
// cuffs) in a frame; camera flashes; it multiplies across phones.
const S21: React.FC = () => {
  const t = useT();
  return (
    <Stage>
      <rect width={W} height={H} fill="#16141a" />
      <g opacity={1 - fade(t, ws(238) - 0.2, ws(238))}><Clock x={540} y={820} r={200} h={Math.floor(2 + (t - cl(21)) * 6) % 12} m={((t - cl(21)) * 360) % 60} dark /></g>
      <Framed x={540} y={820} w={480} k={pop(t, ws(238), 0.45)} sepia={false} bg="#d8dce4" full><Maduro variant="captured" /></Framed>
      {[0, 1, 2, 3].map((i) => <Flash key={i} t={t} at={ws(238) + 0.3 + i * 0.35} d={0.12} />)}
      {[[170, 600, -10], [910, 640, 8], [190, 1150, 6], [890, 1180, -6]].map(([x, y, r], i) => (
        <Phone key={i} x={x} y={y} k={0.62 * pop(t, ws(241) + i * 0.12)} rot={r}>
          <Shot w={228} h={380}><Maduro variant="captured" /></Shot>
        </Phone>
      ))}
      <Badge x={540} y={380} k={pop(t, ws(241))} text="دنیا رو گرفت" s={56} bg="#111" fg="#ffcc33" />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S22 «توی دادگاه گفت: من هنوز رئیس‌جمهورم؛ منو دزدیدن.» — the Manhattan courtroom; Maduro in prison khaki at the table,
// his words in bubbles.
const S22: React.FC = () => {
  const t = useT();
  return (
    <Stage>
      <Courtroom y={1150} />
      <At x={540} y={GROUND} h={720}><Maduro variant="jail" mood="stern" talk={t > ws(247) ? talkAt(t) : 0} blink={blinkAt(t)} look={0.2} /></At>
      <rect x={160} y={1280} width={760} height={50} fill="#8a6038" stroke={INK} strokeWidth={5} />
      <rect x={200} y={1330} width={680} height={140} fill="#6a4a30" stroke={INK} strokeWidth={5} />
      <Bubble x={540} y={560} k={pop(t, ws(247)) * (1 - fade(t, ws(250) - 0.1, ws(250)))} text="من هنوز رئیس‌جمهورم!" s={58} dir={1} />
      <Bubble x={540} y={560} k={pop(t, ws(250))} text="منو دزدیدن!" s={64} dir={1} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S23 «حالا مردی که دوازده سال یه کشور رو گرفته بود، توی یه سلولِ بروکلین منتظرِ دادگاهه.» — the presidential portrait
// (12 years) fades; then the cell in Brooklyn, behind bars.
const S23: React.FC = () => {
  const t = useT();
  const a = cl(23), b = ws(262);
  const p2 = fade(t, b - 0.2, b + 0.3);
  const close = lin(t, ws(264), ws(266), 1, 0);
  return (
    <Stage>
      <rect width={W} height={H} fill="#18161a" />
      {p2 < 1 && (
        <g opacity={1 - p2}>
          <g opacity={0.3}><g transform="translate(140 300)"><VenFlag w={800} t={t} pole={false} /></g></g>
          <Framed x={540} y={880} w={460} k={pop(t, a)} sepia={false} bg="#d8c8a8" label="۲۰۱۳ — ۲۰۲۶"><Maduro variant="power" mood="smile" /></Framed>
          <Counter x={540} y={380} k={pop(t, ws(255))} value="۱۲ سال" />
        </g>
      )}
      {p2 > 0 && (
        <g opacity={p2}>
          <rect x={0} y={300} width={W} height={1200} fill="#8a8478" />
          {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M 0 ${300 + i * 86} H ${W}`} stroke="#7a746a" strokeWidth={3} />)}
          <rect x={700} y={520} width={200} height={140} fill="#5a6470" stroke={INK} strokeWidth={5} />
          <Bars x={700} y={520} w={200} h={140} n={4} />
          <rect x={80} y={1180} width={420} height={60} fill="#6a6a70" stroke={INK} strokeWidth={4} />
          <Ground y={1450} c="#5a5650" />
          <At x={540} y={GROUND} h={700}><Maduro variant="jail" mood="neutral" blink={blinkAt(t)} look={-0.3} /></At>
          <Bars x={-40 + close * -1100} y={300} w={1160} h={1180} n={9} c="#2a2a2e" />
          <Badge x={540} y={420} k={pop(t, ws(266))} text="منتظرِ دادگاه" s={60} bg="#111" fg="#ffcc33" />
        </g>
      )}
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── outro: Raze.Dastan + subscribe (YouTube) / MajaraStory + follow (Instagram) — as in the earlier videos
const NAR_END = 268;
const T0_YT = cut(NAR_END);
const T0_IN = Math.max(WORDS_IN[NAR_END - 1][1] + 0.05, WORDS_IN[NAR_END][0] - 0.03);
const SOut: React.FC<{ yt?: boolean }> = ({ yt }) => {
  const t = useT();
  const t0 = yt ? T0_YT : T0_IN;
  const press = t > t0 + 2.5 && t < t0 + 2.8;
  const done = t > t0 + 2.65;
  const tapX = lerp(t, t0 + 2.0, t0 + 2.5, 820, 600), tapY = lerp(t, t0 + 2.0, t0 + 2.5, 1560, 1430);
  const rise = (d: number) => lerp(t, t0 + d, t0 + d + 0.45, 120, 0);
  const op = (d: number) => fade(t, t0 + d, t0 + d + 0.3);
  return (
    <Stage>
      <defs>
        <linearGradient id="o12Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b1524" /><stop offset="1" stopColor="#0f0c14" /></linearGradient>
        <linearGradient id="o12Btn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f58529" /><stop offset="0.5" stopColor="#dd2a7b" /><stop offset="1" stopColor="#8134af" /></linearGradient>
        <linearGradient id="o12Fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c0808" stopOpacity="0" /><stop offset="1" stopColor="#0c0808" stopOpacity="1" /></linearGradient>
        <clipPath id="o12Clip"><rect x={0} y={0} width={W} height={1320} /></clipPath>
        <clipPath id="o12Logo"><rect x={-180} y={-180} width={360} height={360} rx={44} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#o12Bg)" />
      <ellipse cx={540} cy={1000} rx={560} ry={380} fill="#2a2136" opacity={lerp(t, t0, t0 + 0.5, 0, 0.7)} />
      {yt ? (
        <g transform={`translate(540 320) scale(${pop(t, t0 + 0.05, 0.45)})`}>
          <rect x={-184} y={-184} width={368} height={368} rx={48} fill="#050505" stroke="#7a1a14" strokeWidth={6} />
          <g clipPath="url(#o12Logo)"><image href={staticFile("brand/raze-logo.png")} x={-180} y={-180} width={360} height={360} /></g>
        </g>
      ) : <g transform={`translate(540 360) scale(${pop(t, t0 + 0.05, 0.45)})`}><MajaraLogo s={0.36} /></g>}
      <text x={540} y={590} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={58} letterSpacing={1} fill="#F4EAD5" opacity={lerp(t, t0 + 0.2, t0 + 0.6, 0, 1)}>{yt ? "Raze.Dastan" : "MajaraStory"}</text>
      <g clipPath="url(#o12Clip)">
        <g opacity={op(0.45)} transform={`translate(0 ${rise(0.45)})`}><At x={225} y={1500} h={840}><Saddam variant="uniform" mood="neutral" blink={blinkAt(t, 1)} /></At></g>
        <g opacity={op(0.7)} transform={`translate(0 ${rise(0.7)})`}><At x={855} y={1500} h={840}><Bashar variant="power" mood="neutral" blink={blinkAt(t, 3)} /></At></g>
        <g opacity={op(0.6)} transform={`translate(0 ${rise(0.6)})`}><At x={540} y={1530} h={880}><Gaddafi variant="old" mood="neutral" blink={blinkAt(t, 2)} /></At></g>
        <rect x={0} y={1180} width={W} height={140} fill="url(#o12Fade)" />
      </g>
      <rect x={0} y={1320} width={W} height={600} fill="#0c0808" />
      <Txt x={540} y={1400} s={42} fill="#d8c8c0" o={lerp(t, t0 + 1.1, t0 + 1.5, 0, 1)}>داستان‌های واقعی تاریخ</Txt>
      <g transform={`translate(540 1500) scale(${pop(t, t0 + 1.4) * (press ? 0.92 : 1)})`}>
        <rect x={-200} y={-48} width={400} height={96} rx={yt ? 20 : 48} fill={done ? "#3a3445" : yt ? "#e01e1e" : "url(#o12Btn)"} />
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
const SOutYT: React.FC = () => <SOut yt />;

const SCENE_LIST: [number, React.FC][] = [
  [0, SHook], [16, S1], [26, S2], [35, S3], [47, S4], [55, S5], [69, S6], [78, S7], [86, S8], [96, S9], [112, S10],
  [125, S11], [137, S12], [151, S13], [159, S14], [169, S15], [177, S16], [191, S17], [199, S18], [212, S19],
  [223, S20], [235, S21], [244, S22], [252, S23], [NAR_END, SOut],
];
const sceneTable = (yt: boolean): [number, number, React.FC][] => SCENE_LIST.map(([i, C], k) => {
  const t0 = yt ? T0_YT : T0_IN;
  const nx = k + 1 < SCENE_LIST.length ? SCENE_LIST[k + 1][0] : -1;
  const a = i === NAR_END ? t0 : cut(i);
  const b = nx < 0 ? (yt ? V12_FRAMES_YT : V12_FRAMES) / FPS + 1 : nx === NAR_END ? t0 : cut(nx);
  return [a, b, i === NAR_END && yt ? SOutYT : C];
});
const SCENES = sceneTable(false), SCENES_YT = sceneTable(true);

// ── captions (same look as the earlier videos)
type Chunk = { a: number; b: number; words: string[]; key: number };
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
const CHUNKS_YT = mkChunks(WORDS.slice(4)), CHUNKS_IN = mkChunks(WORDS_IN.slice(4));
const show = (w: string) => w.replace(/[«»]/g, "").replace(/[ً-ْ]/g, "");
const Captions: React.FC<{ yt: boolean }> = ({ yt }) => {
  const t = useCurrentFrame() / FPS;
  if (t >= (yt ? T0_YT : T0_IN)) return null;
  const c = (yt ? CHUNKS_YT : CHUNKS_IN).find((k) => t >= k.a && t < k.b);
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

export const V12: React.FC<{ withAudio: boolean; version?: "insta" | "youtube" }> = ({ withAudio, version = "youtube" }) => {
  const yt = version === "youtube";
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {(yt ? SCENES_YT : SCENES).map(([a, b, C], i) => <Sequence key={i} from={fr(a)} durationInFrames={Math.max(1, fr(b) - fr(a))}><SceneStart.Provider value={fr(a) / FPS}><C /></SceneStart.Provider></Sequence>)}
      <Captions yt={yt} />
      {withAudio && <Audio src={staticFile(yt ? "vo12/narration-yt.mp3" : "vo12/narration-insta.mp3")} />}
    </AbsoluteFill>
  );
};
