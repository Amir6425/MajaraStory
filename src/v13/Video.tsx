import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { Askar, Greek, Hoca, Kemal, Sultan, TRFlag, Turk, Fez } from "../characters/AtaturkCast";
import { Saddam } from "../characters/Saddam";
import { Gaddafi } from "../characters/Gaddafi";
import { Bashar } from "../characters/SyriaCast";
import { Place } from "../v01/props";
import { Fireball } from "../v06/props";
import { INK, WCDefs, Sandbags, Wire, Train, Rails, Smoke } from "../v07/props";
import { Bars } from "../v05/props";
import { Assembly, Battleship, BallotBox, Blackboard, Crane, Dolmabahce, Istanbul, LandingBoat, Ledger, OxCart, PocketWatch, Salonika, Scaffold, Steamer, TurkeyMap, WallClock, geo13 } from "./props";
import { AUDIO_LEN_YT, LINES, WORDS_YT } from "./words-yt";
import { AUDIO_LEN, WORDS as WORDS_IN } from "./words-insta";
import { MajaraLogo } from "../v02/Video";

// Video 13 — Mustafa Kemal Atatürk: from Salonika to the clocks stopped at 9:05. Persian narration, voice: Peyman.
// 1080x1920, 30 fps. Times are seconds of public/vo13/narration-yt.mp3; word i starts at WORDS_YT[i][0];
// LINES[k] = first word of line k. Everything is drawn in the look of its own years (1881–1938).
const W = 1080, H = 1920;
const FPS = 30;
const TAIL = -0.12;
export const V13_FRAMES_YT = Math.round((AUDIO_LEN_YT + TAIL) * FPS);
export const V13_FRAMES = Math.round((AUDIO_LEN + TAIL) * FPS);
const WORDS = WORDS_YT;
const fr = (t: number) => Math.min(Math.max(V13_FRAMES, V13_FRAMES_YT), Math.round(t * FPS));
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
// eslint-disable-next-line
export const NamePlate: React.FC<{ x: number; y: number; k: number; text: string; s?: number; bg?: string; fg?: string; strike?: number; rot?: number }> = ({ x, y, k, text, s = 1, bg = "#1d2b4a", fg = "#f4e6c0", strike = 0, rot = 0 }) => k > 0 ? (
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


// ════════════════════════════════════════════════════════════════════════════════════════════════════════════
// ── V12 bits
const GROUND = 1450; // feet line for characters (the caption band starts at 1490)
// eslint-disable-next-line
export const NightSky: React.FC<{ id: string }> = ({ id }) => <g><Sky top="#04060e" bot="#18203a" id={id} /><Stars n={70} /></g>;
// eslint-disable-next-line
export const DaySky: React.FC<{ id: string }> = ({ id }) => <Sky top="#7ab8e8" bot="#e8f0f0" id={id} />;
// title card with a name and a small line under it
const NameCard: React.FC<{ x: number; y: number; k: number; name: string; sub?: string }> = ({ x, y, k, name, sub }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-name.length * 24 - 60} y={-70} width={name.length * 48 + 120} height={sub ? 170 : 120} rx={18} fill="#111" stroke="#ffcc33" strokeWidth={6} opacity={0.94} />
    <Txt x={0} y={14} s={74} fill="#ffcc33">{name}</Txt>
    {sub && <Txt x={0} y={82} s={42} fill="#f4efe2">{sub}</Txt>}
  </g>
) : null;
// a big red X drawn over something
// eslint-disable-next-line
export const XMark: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#d4161c" strokeWidth={30} strokeLinecap="round">
    <path d={`M -150 -150 L ${-150 + 300 * Math.min(1, k * 2)} ${-150 + 300 * Math.min(1, k * 2)}`} />
    {k > 0.5 && <path d={`M 150 -150 L ${150 - 300 * (k - 0.5) * 2} ${-150 + 300 * (k - 0.5) * 2}`} />}
  </g>
) : null;
// a phone showing a photo (for "the picture went around the world")

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════
// ── V13 bits
const Sepia: React.FC<{ o?: number }> = ({ o = 0.16 }) => <rect x={-200} y={-200} width={W + 400} height={H + 400} fill="#a07840" opacity={o} pointerEvents="none" />;
// a dusty sun-burst behind a hero (republic scenes)
const Rays: React.FC<{ x: number; y: number; t: number; c?: string; o?: number }> = ({ x, y, t, c = "#ffe2a0", o = 0.35 }) => (
  <g transform={`translate(${x} ${y}) rotate(${t * 6})`} opacity={o}>{Array.from({ length: 16 }, (_, i) => <path key={i} d="M 0 0 L -60 -1100 L 60 -1100 Z" fill={c} transform={`rotate(${i * 22.5})`} />)}</g>
);
// a crack line drawn on the screen (the empire breaking)
const Crack: React.FC<{ k: number }> = ({ k }) => k > 0 ? (
  <g stroke="#1a0c08" strokeWidth={10} fill="none" strokeLinejoin="round" strokeDasharray="2400" strokeDashoffset={2400 * (1 - k)}>
    <path d="M 540 560 L 500 700 L 590 820 L 520 960 L 610 1100 L 540 1240 L 600 1440" />
    <path d="M 590 820 L 760 880 L 900 840 M 520 960 L 360 1010 L 220 980" strokeWidth={6} />
  </g>
) : null;
const MapPin2: React.FC<{ x: number; y: number; k: number; label: string; c?: string; s?: number; side?: 1 | -1 }> = ({ x, y, k, label, c = "#c4161c", s = 1, side = 1 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k * s})`}>
    <path d="M 0 0 C -10 -20 -26 -30 -26 -50 A 26 26 0 1 1 26 -50 C 26 -30 10 -20 0 0 Z" fill={c} stroke={INK} strokeWidth={4} />
    <circle cy={-50} r={10} fill="#fff" />
    <g transform={`translate(${side * 40} -40)`}><rect x={side > 0 ? 0 : -label.length * 26 - 30} y={-36} width={label.length * 26 + 30} height={56} rx={12} fill="#1d1512" opacity={0.85} /><Txt x={side > 0 ? label.length * 13 + 15 : -label.length * 13 - 15} y={6} s={40} fill="#fff">{label}</Txt></g>
  </g>
) : null;
// a curved arrow on a map
const Arrow: React.FC<{ pts: [number, number][]; k: number; c?: string; w?: number }> = ({ pts, k, c = "#c4161c", w = 14 }) => {
  if (k <= 0) return null;
  const d = `M ${pts[0][0]} ${pts[0][1]} Q ${pts[1][0]} ${pts[1][1]} ${pts[2][0]} ${pts[2][1]}`;
  const [x1, y1] = pts[2], [x0, y0] = pts[1];
  const a = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI;
  return (
    <g>
      <path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - k} />
      {k > 0.95 && <path d="M 0 0 L -40 -24 L -40 24 Z" fill={c} transform={`translate(${x1} ${y1}) rotate(${a})`} />}
    </g>
  );
};
// a cobbled period street front (Ottoman wooden houses with bay windows)
const OttomanStreet: React.FC<{ y: number; c?: number }> = ({ y }) => (
  <g>
    {Array.from({ length: 6 }, (_, i) => {
      const x = -40 + i * 200, h = 380 + ((i * 53) % 90);
      const col = ["#e8d8b8", "#d89a6a", "#f0e4c8", "#c8a07a", "#e2c8a0", "#d0b088"][i];
      return (
        <g key={i}>
          <rect x={x} y={y - h} width={196} height={h} fill={col} stroke={INK} strokeWidth={4} />
          <rect x={x - 10} y={y - h + 90} width={216} height={150} fill={col} stroke={INK} strokeWidth={4} />
          {[0, 1, 2].map((w) => <rect key={w} x={x + 14 + w * 62} y={y - h + 114} width={44} height={100} fill="#5a4a3a" stroke={INK} strokeWidth={3} />)}
          {[0, 1, 2].map((w) => <path key={w} d={`M ${x + 14 + w * 62} ${y - h + 140} h 44`} stroke="#c8a878" strokeWidth={3} />)}
          <path d={`M ${x - 16} ${y - h} L ${x + 98} ${y - h - 60} L ${x + 212} ${y - h} Z`} fill="#a8492a" stroke={INK} strokeWidth={4} />
          <rect x={x + 70} y={y - 130} width={60} height={130} fill="#5a3a24" stroke={INK} strokeWidth={3} />
        </g>
      );
    })}
    <rect x={-40} y={y} width={1160} height={600} fill="#8a8070" />
    {Array.from({ length: 40 }, (_, i) => <ellipse key={i} cx={(i * 97) % 1100} cy={y + 20 + ((i * 53) % 80)} rx={30} ry={10} fill="#7a7062" stroke="#5a5248" strokeWidth={2} />)}
  </g>
);

// ── S0 hook «چجوری یه افسرِ عثمانی، امپراتوریِ ششصدساله رو تموم کرد، و یه کشورِ جدید ساخت؟» — the Ottoman throne room:
// the old Sultan on the golden throne under the imperial banners, «۶۰۰ سال»; on «تموم» the picture cracks and falls dark;
// then dawn over Anatolia: Mustafa Kemal in his kalpak and the new red flag rising — «جمهوری ترکیه».
const SHook: React.FC = () => {
  const t = useT();
  const b = ws(10) - 0.15;
  const pA = 1 - fade(t, b - 0.1, b + 0.25);
  const crk = lin(t, ws(7), ws(8) + 0.2, 0, 1);
  const shk = shake(t, ws(7), 0.6, 14);
  const fl = lin(t, ws(11), ws(13) + 0.3, 0, 1);
  return (
    <Stage>
      {pA > 0 && (
        <g opacity={pA} transform={`translate(${shk} 0)`}>
          <Cam z={lerp(t, 0, b, 1.0, 1.08)} cy={1100}>
            {/* the throne hall: deep red walls, gilded arches, tiles */}
            <rect width={W} height={H} fill="#4a1414" />
            {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${-40 + i * 260} 1450 V 760 Q ${90 + i * 260} 560 ${220 + i * 260} 760 V 1450`} fill="#5a1c1a" stroke="#c8a040" strokeWidth={8} />)}
            {Array.from({ length: 24 }, (_, i) => <rect key={i} x={(i % 12) * 90} y={1180 + Math.floor(i / 12) * 90} width={86} height={86} fill={i % 2 ? "#2a5a7a" : "#e8e0cc"} opacity={0.35} />)}
            {/* imperial banners */}
            {[200, 880].map((bx) => <g key={bx} transform={`translate(${bx} 620)`}><path d="M 0 -20 V 520" stroke="#c8a040" strokeWidth={8} /><circle cy={-26} r={12} fill="#d8b048" /><g transform="translate(4 0)"><TRFlag w={190} t={t} pole={false} /></g></g>)}
            {/* the golden throne */}
            <g transform="translate(540 1450)">
              <path d="M -200 0 V -300 Q -200 -520 0 -560 Q 200 -520 200 -300 V 0 Z" fill="#c8a040" stroke={INK} strokeWidth={6} />
              <path d="M -150 0 V -280 Q -150 -460 0 -490 Q 150 -460 150 -280 V 0 Z" fill="#8a1a20" stroke={INK} strokeWidth={4} />
              <circle cy={-520} r={26} fill="#fff" stroke={INK} strokeWidth={3} /><circle cx={8} cy={-520} r={21} fill="#c8a040" />
              <rect x={-230} y={-140} width={460} height={140} rx={12} fill="#b8902a" stroke={INK} strokeWidth={5} />
            </g>
            <At x={540} y={1420} h={600}><Sultan mood={t > ws(7) ? "scared" : "neutral"} blink={blinkAt(t)} /></At>
            <At x={190} y={1500} h={620}><Kemal variant="kalpak" mood="stern" look={0.6} blink={blinkAt(t, 3)} /></At>
          </Cam>
          <Badge x={540} y={640} k={pop(t, ws(5)) * (1 - fade(t, ws(7), ws(7) + 0.2))} text="۶۰۰ سال امپراتوری" s={54} bg="#111" fg="#ffcc33" />
          <Crack k={crk} />
          <rect width={W} height={H} fill="#000" opacity={0.55 * fade(t, ws(8), b)} />
          <Vignette o={0.6} />
          <Sepia o={0.1} />
        </g>
      )}
      {pA < 1 && (
        <g opacity={1 - pA}>
          {/* dawn over the Anatolian steppe; the new flag goes up */}
          <Sky top="#e8885a" bot="#f8d8a0" id="h13D" />
          <Rays x={540} y={1150} t={t} />
          <circle cx={540} cy={1150} r={130} fill="#fff0c0" />
          <path d="M -40 1250 Q 200 1120 420 1200 Q 700 1100 1120 1220 V 1500 H -40 Z" fill="#a8885a" />
          <path d="M -40 1330 Q 300 1250 600 1310 Q 860 1270 1120 1320 V 1600 H -40 Z" fill="#8a6a44" />
          <Ground y={1450} c="#6a5036" />
          <g transform={`translate(800 ${1450})`}><path d="M 0 0 V -760" stroke="#5a4a34" strokeWidth={10} /><g transform={`translate(0 ${-200 - 540 * fl})`}><TRFlag w={250} t={t} pole={false} /></g></g>
          <At x={400} y={GROUND + 10} h={760}><Kemal variant="kalpak" mood="stern" look={0.5} blink={blinkAt(t, 5)} /></At>
          <Badge x={540} y={1330} k={pop(t, ws(12))} text="جمهوریِ ترکیه" s={60} />
          <Vignette o={0.35} />
        </g>
      )}
      {/* the question, word by word, top centre */}
      <g>
        {[[0, 540, 360, 88, "چجوری"], [1, 742, 500, 76, "یه"], [2, 590, 500, 76, "افسرِ"], [3, 372, 500, 76, "عثمانی"]].map(([i, x, y, sz, w]) => (
          <Txt key={i as number} x={x as number} y={y as number} s={sz as number} fill={i === 0 ? "#ffcc33" : "#fff"} stroke="#000" sw={14} o={fade(t, ws(i as number) - 0.05, ws(i as number) + 0.1) * (1 - fade(t, ws(4) + 0.2, ws(5)))}>{w as string}</Txt>
        ))}
      </g>
    </Stage>
  );
};

// ── S1 «اسمش مصطفی بود؛ سالِ ۱۸۸۱ توی سالونیک به دنیا اومد.» — the harbour of Salonika in the 1880s, the White Tower,
// a sailing caique; little Mustafa in his red fez holds his mother's hand on the quay.
const S1: React.FC = () => {
  const t = useT();
  const a = cl(1);
  return (
    <Stage>
      <Sky top="#8ab8d8" bot="#f0e8d0" id="s13a" />
      <Clouds t={t} y={420} o={0.7} speed={12} />
      <Cam z={lerp(t, a, cl(2), 1.0, 1.06)} cy={1300}>
        <Salonika y={1340} t={t} />
        <At x={700} y={1290} h={420}><Turk kind="mother" blink={blinkAt(t)} /></At>
        <At x={850} y={1290} h={270}><Kemal variant="boy" mood="smile" look={-0.5} blink={blinkAt(t, 2)} /></At>
      </Cam>
      <NameCard x={540} y={700} k={pop(t, ws(15))} name="مصطفی" />
      <YearCard x={540} y={900} k={pop(t, ws(18))} text="۱۸۸۱" s={0.8} />
      <MapPin2 x={330} y={1080} k={pop(t, ws(26))} label="سالونیک" side={1} />
      <Txt x={540} y={1440} s={40} fill="#fff" stroke="#000" sw={8} o={fade(t, ws(27), ws(28))}>(امروز: تسالونیکیِ یونان)</Txt>
      <Sepia o={0.14} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S2 «توی مدرسه‌ی نظامی، معلمش انقدر از ریاضیش خوشش اومد، که اسمشو گذاشت «کمال»؛ یعنی بی‌نقص.» — a classroom of the
// military school: the moustached teacher in his fez, the young cadet solving geometry at the blackboard; the teacher
// beams; the name card grows «کمال».
const S2: React.FC = () => {
  const t = useT();
  const solve = lin(t, ws(34), ws(37), 0, 1);
  return (
    <Stage>
      <rect width={W} height={H} fill="#d8c8a4" />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${i * 80} 0 V 1450`} stroke="#000" strokeWidth={2} opacity={0.05} />)}
      <rect x={0} y={1150} width={W} height={300} fill="#a88a5e" />
      <rect x={0} y={GROUND} width={W} height={H} fill="#6a4a2e" />
      {/* a window with arched top and a map of the Empire on the wall */}
      <path d="M 840 600 V 980 H 1040 V 600 Q 940 480 840 600 Z" fill="#c8e0f0" stroke="#6a4626" strokeWidth={12} />
      <path d="M 940 520 V 980 M 840 760 H 1040" stroke="#6a4626" strokeWidth={8} />
      <Blackboard x={120} y={640} w={640} h={400} easel={false}>
        <g stroke="#f4f1e8" strokeWidth={5} fill="none" opacity={0.9}>
          <path d={`M 60 330 L 220 90 L 330 330 Z`} strokeDasharray="900" strokeDashoffset={900 * (1 - Math.min(1, solve * 1.5))} />
          <path d="M 220 90 V 330" strokeDasharray="8 10" opacity={solve > 0.5 ? 1 : 0} />
        </g>
        <text x={500} y={120} textAnchor="middle" fontFamily="Georgia, serif" fontSize={56} fill="#f4f1e8" opacity={fade(t, ws(33), ws(34))}>٣ + ٤ = ٧</text>
        <text x={500} y={210} textAnchor="middle" fontFamily="Georgia, serif" fontSize={56} fill="#f4f1e8" opacity={fade(t, ws(35), ws(36))}>٥ × ٥ = ٢٥</text>
        <text x={500} y={300} textAnchor="middle" fontFamily="Georgia, serif" fontSize={56} fill="#ffe07a" opacity={fade(t, ws(36), ws(37))}>✓</text>
      </Blackboard>
      <At x={280} y={GROUND} h={600}><Kemal variant="cadet" mood="neutral" look={-0.6} blink={blinkAt(t)} talk={t > ws(33) && t < ws(36) ? 0 : 0} wave={lin(t, ws(33), ws(34), 0, 0.85) * (1 - fade(t, ws(37), ws(38)))} /></At>
      <At x={800} y={GROUND} h={660} flip><Hoca mood={t > ws(36) ? "smile" : "neutral"} blink={blinkAt(t, 2)} wave={0.35} /></At>
      <NameCard x={540} y={420} k={pop(t, ws(39))} name={t > ws(42) ? "مصطفی کمال" : "مصطفی"} />
      <Badge x={540} y={560} k={pop(t, ws(43))} text="کمال = بی‌نقص" s={56} bg="#111" fg="#ffcc33" />
      <Sepia o={0.12} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S3 «جنگِ جهانیِ اول، انگلیس و فرانسه به گالیپولی حمله کردن.» — 1915: British and French battleships steam in, bows
// first, and open fire at the cliffs of Gallipoli; the landing boats row for the beach.
const S3: React.FC = () => {
  const t = useT();
  const a = cl(3);
  const p2 = fade(t, ws(53) - 0.1, ws(53) + 0.2);
  return (
    <Stage>
      <Sky top="#9ab0c0" bot="#e8e0cc" id="s13c" />
      <Clouds t={t} y={460} o={0.5} />
      <g opacity={1 - p2}>
        {/* the cliffs of the peninsula on the right */}
        <path d="M 700 1260 L 760 980 L 860 940 L 940 860 L 1120 840 V 1260 Z" fill="#b89a6a" stroke={INK} strokeWidth={5} />
        <path d="M 760 980 L 860 940 L 940 860" stroke="#8a7a4a" strokeWidth={14} fill="none" />
        <rect x={-40} y={1180} width={1160} height={500} fill="#5a7a9a" />
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${(i * 130 - t * 30) % 1200 + 60} ${1220 + (i % 4) * 40} h 70`} stroke="#fff" strokeWidth={4} opacity={0.35} />)}
        <Battleship x={lerp(t, ws(48) - 0.6, ws(51), -500, 380)} y={1250} s={0.9} t={t} flag="uk" fire={(t - ws(52)) > 0 && (t - ws(52)) < 0.4 ? (t - ws(52)) / 0.4 : 0} />
        <Battleship x={lerp(t, ws(50) - 0.6, ws(53), -700, 120)} y={1360} s={0.75} t={t + 1} flag="fr" fire={(t - ws(52) - 0.2) > 0 && (t - ws(52) - 0.2) < 0.4 ? (t - ws(52) - 0.2) / 0.4 : 0} />
        <Fireball x={880} y={930} k={lin(t, ws(52) + 0.2, ws(52) + 0.9, 0, 1)} s={0.8} />
        <YearCard x={540} y={640} k={pop(t, a + 0.05) * (1 - fade(t, ws(48) - 0.2, ws(48)))} text="جنگ جهانی اول" s={0.7} />
        <Chip x={260} y={680} k={pop(t, ws(48))} label="انگلیس"><g transform="translate(-60 -36)"><rect width={120} height={72} fill="#012169" /><path d="M 0 0 L 120 72 M 120 0 L 0 72" stroke="#fff" strokeWidth={14} /><path d="M 0 0 L 120 72 M 120 0 L 0 72" stroke="#c8102e" strokeWidth={6} /><path d="M 60 0 V 72 M 0 36 H 120" stroke="#fff" strokeWidth={22} /><path d="M 60 0 V 72 M 0 36 H 120" stroke="#c8102e" strokeWidth={12} /></g></Chip>
        <Chip x={820} y={680} k={pop(t, ws(50))} label="فرانسه"><g transform="translate(-60 -36)"><rect width={40} height={72} fill="#0055a4" /><rect x={40} width={40} height={72} fill="#fff" /><rect x={80} width={40} height={72} fill="#ef4135" /></g></Chip>
      </g>
      {p2 > 0 && (
        <g opacity={p2}>
          {/* the beach at dawn: boats row in, bows first */}
          <Sky top="#d8b08a" bot="#f0e0c0" id="s13c2" />
          <path d="M 560 1200 L 640 900 L 760 860 L 840 760 L 1120 740 V 1200 Z" fill="#c8aa7a" stroke={INK} strokeWidth={5} />
          <path d="M 520 1200 Q 760 1150 1120 1160 V 1260 H 520 Z" fill="#e0cc9a" />
          <rect x={-40} y={1200} width={1160} height={500} fill="#5a7a9a" />
          <LandingBoat x={lerp(t, ws(53), ws(54) + 1, 60, 360)} y={1290} s={0.9} t={t} />
          <LandingBoat x={lerp(t, ws(53), ws(54) + 1, -200, 120)} y={1380} s={0.8} t={t + 1} n={4} />
          <Badge x={540} y={660} k={pop(t, ws(53) + 0.1)} text="گالیپولی ۱۹۱۵" s={60} />
        </g>
      )}
      <Sepia o={0.14} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S4 «توی جنگ یه ترکش خورد به سینه‌ش، ولی ساعتِ جیبیش جونشو نجات داد.» — in the trench, Kemal with his binoculars; a
// shell bursts, he staggers; close-up: the pocket watch with a shrapnel fragment buried in it.
const S4: React.FC = () => {
  const t = useT();
  const hit = ws(58);
  const p2 = fade(t, ws(63) - 0.15, ws(63) + 0.15);
  const shk = shake(t, hit, 0.7, 22);
  return (
    <Stage>
      {p2 < 1 && (
        <g opacity={1 - p2} transform={`translate(${shk} 0)`}>
          <Sky top="#8a8a80" bot="#c8b898" id="s13d" />
          <Smoke x={300} y={900} t={t} s={1.4} o={0.4} />
          <Smoke x={800} y={850} t={t + 2} s={1.2} o={0.35} />
          <Ground y={1150} c="#8a7450" />
          <Wire x0={-40} x1={1120} y={1150} />
          <g transform={`rotate(${t > hit && t < hit + 0.8 ? -5 : 0} 620 1420)`}><At x={620} y={1420} h={640}><Kemal variant="officer" binoculars mood={t > hit ? "scared" : "stern"} blink={blinkAt(t)} /></At></g>
          <At x={260} y={1420} h={600}><Askar seed={1} rifle mood="stern" blink={blinkAt(t, 3)} /></At>
          <At x={900} y={1420} h={580} flip><Askar seed={2} mood={t > hit ? "scared" : "stern"} blink={blinkAt(t, 5)} /></At>
          <Sandbags x={-20} y={1410} n={13} rows={2} />
          <Fireball x={760} y={1000} k={lin(t, hit - 0.15, hit + 0.6, 0, 1)} s={1.2} />
          <Flash t={t} at={hit} d={0.2} color="#fff4d0" />
          {/* the fragment flying at his chest */}
          {t > hit - 0.1 && t < hit + 0.15 && <circle cx={lerp(t, hit - 0.1, hit + 0.15, 760, 640)} cy={lerp(t, hit - 0.1, hit + 0.15, 1000, 1190)} r={10} fill="#2a2a2a" />}
          <Badge x={540} y={620} k={pop(t, ws(59))} text="ترکش به سینه!" s={58} />
          <Badge x={620} y={720} k={pop(t, cl(4) + 0.1) * (1 - fade(t, ws(59) - 0.2, ws(59)))} text="مصطفی کمال" s={46} bg="#111" fg="#ffcc33" />
        </g>
      )}
      {p2 > 0 && (
        <g opacity={p2}>
          <rect width={W} height={H} fill="#3a2a1e" />
          <circle cx={540} cy={1000} r={480} fill="#5a4030" opacity={0.6} />
          <PocketWatch x={540} y={1040} s={1.9} dent={fade(t, ws(64), ws(65))} h={5} m={42} rot={-8} />
          <Badge x={540} y={560} k={pop(t, ws(66))} text="ساعت جونشو نجات داد" s={54} bg="#111" fg="#ffcc33" />
        </g>
      )}
      <Sepia o={0.16} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S5 «ولی آخرِ جنگ عثمانی شکست خورد؛ استانبول اشغال شد، و کشور رو بینِ خودشون تقسیم کردن.» — 1918: Istanbul at dusk,
// the Allied fleet sails into the Bosphorus; then the map of Anatolia is carved into zones, one by one.
const S5: React.FC = () => {
  const t = useT();
  const a = cl(5);
  const p2 = fade(t, ws(78) - 0.15, ws(78) + 0.15);
  return (
    <Stage>
      {p2 < 1 && (
        <g opacity={1 - p2}>
          <Sky top="#3a3048" bot="#c88a6a" id="s13e" />
          <circle cx={860} cy={900} r={90} fill="#f0b07a" opacity={0.8} />
          <Istanbul y={1200} c="#4a3e54" dusk />
          <rect x={-40} y={1200} width={1160} height={500} fill="#2a3a4e" />
          {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${(i * 130 - t * 30) % 1200 + 60} ${1240 + (i % 4) * 44} h 70`} stroke="#fff" strokeWidth={3} opacity={0.25} />)}
          <Battleship x={lerp(t, ws(74) - 0.6, ws(78), -500, 420)} y={1300} s={0.8} t={t} flag="uk" dark />
          <Battleship x={lerp(t, ws(75) - 0.6, ws(78), -800, 60)} y={1410} s={0.7} t={t + 1} flag="fr" dark />
          <YearCard x={540} y={620} k={pop(t, a + 0.1) * (1 - fade(t, ws(74) - 0.2, ws(74)))} text="۱۹۱۸" s={0.8} dark />
          <Badge x={540} y={780} k={pop(t, ws(72)) * (1 - fade(t, ws(74) - 0.25, ws(74)))} text="شکست خورد" s={56} />
          <Badge x={540} y={620} k={pop(t, ws(75))} text="استانبول اشغال شد" s={56} />
        </g>
      )}
      {p2 > 0 && (
        <g opacity={p2}>
          <rect width={W} height={H} fill="#7aa8c0" />
          <TurkeyMap oy={860} zones={lin(t, ws(80), ws(83) + 0.3, 0, 1)} id="s13e" />
          <Txt x={540} y={620} s={58} fill="#fff" stroke="#000" sw={10}>تقسیمِ عثمانی</Txt>
          <Txt x={540} y={700} s={40} fill="#fff" stroke="#000" sw={8} o={fade(t, ws(82), ws(83))}>(پیمانِ سِور، ۱۹۲۰)</Txt>
          {/* a knife's cut across the map */}
          <path d="M 60 760 L 1040 1260" stroke="#fff" strokeWidth={6} strokeDasharray="20 14" opacity={fade(t, ws(79), ws(80)) * (1 - fade(t, ws(82), ws(83)))} />
        </g>
      )}
      <Sepia o={0.12} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S6 «سلطان تسلیم شد؛ ولی مصطفی کمال نه.» — split frame: the Sultan bows his head over a white flag; Mustafa Kemal
// in his kalpak stands straight and shakes his head; the stamp «نه!».
const S6: React.FC = () => {
  const t = useT();
  const k2 = fade(t, ws(87) - 0.2, ws(87) + 0.15);
  return (
    <Stage>
      <rect width={W} height={H} fill="#2a2024" />
      <path d={`M 0 0 H ${lerp(t, ws(87) - 0.2, ws(87) + 0.3, 1080, 560)} L ${lerp(t, ws(87) - 0.2, ws(87) + 0.3, 1080, 480)} 1920 H 0 Z`} fill="#4a3a3e" />
      <g opacity={1 - 0.45 * k2}>
        {/* the white flag */}
        <g transform={`translate(${lerp(t, ws(87) - 0.2, ws(87) + 0.3, 700, 420)} 720)`}><path d="M 0 0 V 640" stroke="#6a5a44" strokeWidth={8} /><path d={`M 0 0 Q 80 ${20 + Math.sin(t * 4) * 10} 160 0 V 110 Q 80 ${130 + Math.sin(t * 4) * 10} 0 110 Z`} fill="#f4f1ea" stroke={INK} strokeWidth={4} /></g>
        <At x={lerp(t, ws(87) - 0.2, ws(87) + 0.3, 540, 260)} y={GROUND} h={720}><Sultan bow={lin(t, ws(85), ws(86) + 0.2, 0, 1)} mood="scared" blink={blinkAt(t)} /></At>
      </g>
      <Badge x={lerp(t, ws(87) - 0.2, ws(87) + 0.3, 540, 260)} y={580} k={pop(t, ws(85)) * (1 - 0.3 * k2)} text="تسلیم" s={56} bg="#f4f1ea" fg={INK} />
      {k2 > 0 && (
        <g opacity={k2}>
          <Rays x={800} y={1100} t={t} o={0.18} />
          <At x={800} y={GROUND} h={760}><Kemal variant="kalpak" mood="stern" look={-0.4 + Math.sin(t * 14) * 0.6 * (t > ws(90) - 0.1 && t < ws(90) + 0.5 ? 1 : 0)} blink={blinkAt(t, 3)} /></At>
          <Stamp x={800} y={600} k={lin(t, ws(90), ws(90) + 0.25, 0, 1)} text="نه!" s={110} rot={-8} />
        </g>
      )}
      <Sepia o={0.14} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S7 «رفت آناتولی، ارتشِ تازه ساخت، و سه سال جنگید.» — May 1919: the little steamer «Bandırma» crosses the Black Sea to
// Samsun, bow first; then the steppe: soldiers in kabalaks march, women lead the ox carts loaded with shells; «۳ سال».
const S7: React.FC = () => {
  const t = useT();
  const a = cl(7);
  const p2 = fade(t, ws(93) - 0.15, ws(93) + 0.2);
  return (
    <Stage>
      {p2 < 1 && (
        <g opacity={1 - p2}>
          <Sky top="#7a9ab8" bot="#e0dccc" id="s13g" />
          <Clouds t={t} y={520} o={0.6} />
          <path d="M 760 1160 Q 900 1080 1120 1100 V 1200 H 760 Z" fill="#7a8a5a" />
          <rect x={-40} y={1180} width={1160} height={500} fill="#3a5a7a" />
          {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${(i * 130 - t * 40) % 1200 + 60} ${1220 + (i % 4) * 44} h 70`} stroke="#fff" strokeWidth={4} opacity={0.35} />)}
          <Steamer x={lerp(t, a, ws(93), 80, 560)} y={1270} s={0.9} t={t} />
          <YearCard x={540} y={660} k={pop(t, a + 0.05)} text="۱۹ مه ۱۹۱۹" s={0.7} />
          <MapPin2 x={960} y={1120} k={pop(t, ws(92))} label="سامسون" side={-1} s={0.9} />
        </g>
      )}
      {p2 > 0 && (
        <g opacity={p2}>
          <Sky top="#d8b88a" bot="#f0e4c8" id="s13g2" />
          <path d="M -40 1100 Q 240 980 520 1060 Q 800 960 1120 1080 V 1300 H -40 Z" fill="#b8a070" />
          <Ground y={1300} c="#a88a5a" c2="#8a7048" />
          {[0, 1, 2, 3].map((i) => <Walker key={i} t={t} t0={ws(93) - 0.2} t1={ws(99) + 0.6} x0={-80 + i * 150} x1={360 + i * 150} y0={1300} y1={1300} h0={380} h1={380} seed={i}><Askar seed={i} /></Walker>)}
          <OxCart x={lerp(t, ws(94), ws(99) + 0.6, 380, 760)} y={1450} s={0.9} t={t} />
          <Walker t={t} t0={ws(94)} t1={ws(99) + 0.6} x0={500} x1={880} y0={GROUND} y1={GROUND} h0={480} h1={480} seed={3}><Turk kind="woman" seed={0} /></Walker>
          <Counter x={540} y={640} k={pop(t, ws(97))} value="۳ سال" label="جنگِ استقلال" s={0.8} />
        </g>
      )}
      <Sepia o={0.14} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S8 «سالِ ۱۹۲۲، ارتشِ یونان رو تا دریا عقب روند، و کشورو پس گرفت.» — the map: the red arrow sweeps west to Izmir;
// then the quay of Izmir: Greek soldiers fall back to the ships, the Turkish troops arrive, the flag goes up.
const S8: React.FC = () => {
  const t = useT();
  const a = cl(8);
  const p2 = fade(t, ws(110) - 0.15, ws(110) + 0.2);
  const [ax, ay] = geo13(32.9, 39.9, 860), [ix, iy] = geo13(27.14, 38.42, 860);
  return (
    <Stage>
      {p2 < 1 && (
        <g opacity={1 - p2}>
          <rect width={W} height={H} fill="#7aa8c0" />
          <TurkeyMap oy={860} id="s13h" />
          {/* the Greek-held west shrinking */}
          <path d={`M ${geo13(26.3, 37.6, 860).join(" ")} L ${geo13(lerp(t, ws(106), ws(110), 31.5, 27.6), 38.0, 860).join(" ")} L ${geo13(lerp(t, ws(106), ws(110), 31.0, 27.4), 40.4, 860).join(" ")} L ${geo13(26.6, 40.2, 860).join(" ")} Z`} fill="#3a6ab8" opacity={0.6} />
          <Arrow pts={[[ax, ay], [(ax + ix) / 2, ay - 120], [ix + 30, iy]]} k={lin(t, ws(106), ws(110), 0, 1)} />
          <MapPin2 x={ax} y={ay} k={pop(t, a + 0.2)} label="آنکارا" side={1} s={0.8} />
          <MapPin2 x={ix} y={iy} k={pop(t, ws(110) - 0.3)} label="ازمیر" side={1} s={0.8} c="#3a6ab8" />
          <YearCard x={540} y={640} k={pop(t, a + 0.05)} text="۱۹۲۲" s={0.8} />
          <Badge x={540} y={1480 - 140} k={pop(t, ws(107))} text="ارتشِ یونان" s={52} bg="#3a6ab8" />
        </g>
      )}
      {p2 > 0 && (
        <g opacity={p2}>
          <Sky top="#e8a870" bot="#f8e0b0" id="s13h2" />
          <rect x={-40} y={1060} width={1160} height={200} fill="#4a7a9a" />
          <Battleship x={lerp(t, ws(110), ws(116) + 0.5, 300, 700)} y={1110} s={0.32} t={t} flag="none" />
          {/* the quay with its old buildings */}
          <OttomanStreet y={1270} />
          {[0, 1, 2].map((i) => <Walker key={i} t={t} t0={ws(110)} t1={ws(116) + 0.5} x0={500 + i * 120} x1={-200 + i * 120} y0={GROUND} y1={GROUND} h0={460} h1={420} seed={i} flip><Greek seed={i} /></Walker>)}
          {[0, 1, 2].map((i) => <Walker key={`a${i}`} t={t} t0={ws(112)} t1={ws(116) + 0.5} x0={1200 + i * 130} x1={640 + i * 130} y0={GROUND} y1={GROUND} h0={480} h1={500} seed={i + 3} flip><Askar seed={i} /></Walker>)}
          <g transform={`translate(540 1270)`}><path d="M 0 0 V -560" stroke="#5a4a34" strokeWidth={9} /><g transform={`translate(0 ${-150 - 400 * lin(t, ws(114), ws(116), 0, 1)})`}><TRFlag w={180} t={t} pole={false} /></g></g>
          <Badge x={540} y={560} k={pop(t, ws(115))} text="کشور پس گرفته شد" s={54} />
        </g>
      )}
      <Sepia o={0.12} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S9 «بعد سراغِ سلطان رفت؛ سلطنت رو منحل کرد، و آخرین سلطانِ عثمانی با یه کشتیِ جنگیِ انگلیسی فرار کرد.» — the empty
// throne gets the stamp «منحل»; then dawn on the Bosphorus: HMS Malaya steams away past Dolmabahçe with the last Sultan.
const S9: React.FC = () => {
  const t = useT();
  const p2 = fade(t, ws(125) - 0.15, ws(125) + 0.2);
  return (
    <Stage>
      {p2 < 1 && (
        <g opacity={1 - p2}>
          <rect width={W} height={H} fill="#3a1414" />
          {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${-40 + i * 260} 1450 V 760 Q ${90 + i * 260} 560 ${220 + i * 260} 760 V 1450`} fill="#4a1a18" stroke="#a88030" strokeWidth={6} />)}
          <g transform="translate(540 1450)">
            <path d="M -200 0 V -300 Q -200 -520 0 -560 Q 200 -520 200 -300 V 0 Z" fill="#a88030" stroke={INK} strokeWidth={6} />
            <path d="M -150 0 V -280 Q -150 -460 0 -490 Q 150 -460 150 -280 V 0 Z" fill="#6a1418" stroke={INK} strokeWidth={4} />
            <rect x={-230} y={-140} width={460} height={140} rx={12} fill="#98782a" stroke={INK} strokeWidth={5} />
          </g>
          <At x={lerp(t, ws(118), ws(121), 540, 1300)} y={1420} h={600} flip><Sultan mood="scared" blink={blinkAt(t)} /></At>
          <Stamp x={540} y={1050} k={lin(t, ws(123), ws(123) + 0.25, 0, 1)} text="سلطنت منحل شد" s={70} rot={-10} />
          <YearCard x={540} y={640} k={pop(t, ws(121))} text="نوامبر ۱۹۲۲" s={0.7} dark />
        </g>
      )}
      {p2 > 0 && (
        <g opacity={p2}>
          <Sky top="#8a9ab8" bot="#f0d8b8" id="s13i" />
          <Dolmabahce x={540} y={1150} s={0.9} t={t} />
          <rect x={-40} y={1150} width={1160} height={500} fill="#3a5a7a" />
          {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${(i * 130 - t * 40) % 1200 + 60} ${1190 + (i % 4) * 44} h 70`} stroke="#fff" strokeWidth={4} opacity={0.35} />)}
          <Battleship x={lerp(t, ws(125), ws(135) + 0.6, 200, 720)} y={1330} s={0.85} t={t} flag="uk" />
          <Latin x={lerp(t, ws(125), ws(135) + 0.6, 260, 760)} y={1420} s={36} fill="#fff" serif ls={3} o={fade(t, ws(131), ws(132))}>HMS MALAYA</Latin>
          <Badge x={540} y={480} k={pop(t, ws(126))} text="آخرین سلطانِ عثمانی" s={54} bg="#111" fg="#ffcc33" />
          <Badge x={760} y={1190} k={pop(t, ws(134))} text="فرار!" s={60} />
        </g>
      )}
      <Sepia o={0.14} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S10 «سالِ ۱۹۲۳، جمهوریِ ترکیه رو اعلام کرد، و خودش شد اولین رئیس‌جمهورش.» — Ankara, 29 October 1923: the stone
// Assembly building with the flag, the crowd cheering with hats in the air; Kemal steps forward in a dark suit.
const S10: React.FC = () => {
  const t = useT();
  const a = cl(10);
  return (
    <Stage>
      <Sky top="#7ab0d8" bot="#f0e8d0" id="s13j" />
      <Clouds t={t} y={460} o={0.6} />
      <Cam z={lerp(t, a, cl(11), 1.0, 1.05)} cy={1200}>
        <Assembly x={540} y={1200} s={1.05} t={t} />
        <Ground y={1200} c="#b8a888" />
        {Array.from({ length: 7 }, (_, i) => (
          <At key={i} x={60 + i * 160} y={1460 + (i % 2) * 20} h={420} rot={Math.sin(t * 6 + i) * 3}>
            <Turk kind={i % 3 === 1 ? "woman" : "man"} seed={i} hat={i % 2 ? "fez" : "cap"} wave={t > ws(142) ? 0.7 + 0.2 * Math.sin(t * 8 + i) : 0} mood="smile" blink={blinkAt(t, i)} />
          </At>
        ))}
        {t > ws(148) - 0.2 && <At x={540} y={lerp(t, ws(148) - 0.2, ws(149), 1700, 1440)} h={660}><Kemal variant="suit" mood="smile" blink={blinkAt(t, 4)} wave={lin(t, ws(150), ws(151), 0, 0.8)} /></At>}
      </Cam>
      <YearCard x={540} y={620} k={pop(t, a + 0.05)} text="۲۹ اکتبر ۱۹۲۳" s={0.7} />
      <Badge x={540} y={780} k={pop(t, ws(142))} text="جمهوریِ ترکیه" s={60} />
      <Badge x={540} y={780} k={pop(t, ws(150))} text="اولین رئیس‌جمهور" s={58} bg="#111" fg="#ffcc33" />
      <Sepia o={0.1} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S11 «پایتخت رو از استانبول برد آنکارا، و خلافت رو هم برای همیشه برچید.» — the map: the capital's star leaves Istanbul
// and lands on Ankara in the middle of Anatolia; then the Caliph's banner is folded away — «برچیده شد ۱۹۲۴».
const S11: React.FC = () => {
  const t = useT();
  const [sx, sy] = geo13(28.98, 41.01, 860), [ax, ay] = geo13(32.85, 39.93, 860);
  const k = lerp(t, ws(156), ws(157) + 0.2, 0, 1);
  const p2 = fade(t, ws(159) - 0.15, ws(159) + 0.2);
  const star = (x: number, y: number, s: number) => <polygon points={Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? 18 * s : 44 * s, an = -Math.PI / 2 + i * Math.PI / 5; return `${x + Math.cos(an) * r},${y + Math.sin(an) * r}`; }).join(" ")} fill="#ffcc33" stroke={INK} strokeWidth={4} />;
  return (
    <Stage>
      {p2 < 1 && (
        <g opacity={1 - p2}>
          <rect width={W} height={H} fill="#7aa8c0" />
          <TurkeyMap oy={860} id="s13k" />
          <MapPin2 x={sx} y={sy} k={pop(t, ws(155))} label="استانبول" side={1} s={0.8} c="#8a8a8a" />
          <MapPin2 x={ax} y={ay} k={pop(t, ws(157))} label="آنکارا" side={1} s={0.8} />
          <path d={`M ${sx} ${sy - 40} Q ${(sx + ax) / 2} ${sy - 260} ${ax} ${ay - 70}`} stroke="#ffcc33" strokeWidth={6} fill="none" strokeDasharray="14 12" opacity={fade(t, ws(155), ws(156))} />
          {star(sx + (ax - sx) * k, sy - 70 + (ay - sy) * k - Math.sin(k * Math.PI) * 220, 1.2)}
          <Txt x={540} y={640} s={60} fill="#fff" stroke="#000" sw={10}>پایتختِ جدید</Txt>
        </g>
      )}
      {p2 > 0 && (
        <g opacity={p2}>
          <rect width={W} height={H} fill="#1a2a22" />
          {/* the green caliphal banner on its staff, rolled up and taken away */}
          <g transform={`translate(540 ${1300}) translate(0 ${lin(t, ws(163), ws(164) + 0.6, 0, -1400)})`}>
            <path d="M -200 0 V -760" stroke="#a88030" strokeWidth={12} />
            <circle cx={-200} cy={-770} r={18} fill="#d8b048" />
            <path d={`M -194 -740 H ${-194 + 420 * (1 - lin(t, ws(162), ws(163) + 0.2, 0, 0.85))} V -420 H -194 Z`} fill="#1e6a3a" stroke={INK} strokeWidth={5} />
            <g opacity={1 - fade(t, ws(162), ws(162) + 0.2)}><circle cx={20} cy={-580} r={70} fill="#f4f1ea" /><circle cx={40} cy={-580} r={58} fill="#1e6a3a" /></g>
          </g>
          <Badge x={540} y={620} k={pop(t, ws(159))} text="خلافت" s={64} bg="#1e6a3a" />
          <Stamp x={540} y={1100} k={lin(t, ws(164), ws(164) + 0.25, 0, 1)} text="برچیده شد — ۱۹۲۴" s={58} rot={-8} />
        </g>
      )}
      <Sepia o={0.1} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S12 «بعد کشور رو از نو ساخت.» — the new Ankara rising: cranes swing, scaffolds climb, a steam train rolls in,
// chimney first.
const S12: React.FC = () => {
  const t = useT();
  const a = cl(12);
  return (
    <Stage>
      <Sky top="#8ab8e0" bot="#f4ecd8" id="s13l" />
      <Clouds t={t} y={500} o={0.6} />
      <path d="M -40 1000 Q 300 880 600 960 Q 860 900 1120 980 V 1250 H -40 Z" fill="#c8b088" />
      <Scaffold x={80} y={1250} w={300} h={520} k={lerp(t, a, cl(13), 0.3, 1)} />
      <Scaffold x={640} y={1250} w={360} h={440} k={lerp(t, a + 0.2, cl(13), 0.2, 1)} />
      <Crane x={470} y={1250} s={0.9} t={t} />
      <Ground y={1250} c="#a89070" />
      <Rails y={1440} t={t} />
      <Train x={lerp(t, a, cl(13) + 0.4, -200, 820)} y={1440} s={0.55} t={t} wagons={3} />
      <Badge x={540} y={640} k={pop(t, ws(168))} text="ساختنِ یه کشورِ نو" s={56} bg="#111" fg="#ffcc33" />
      <Sepia o={0.1} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S13 «فینه رو ممنوع کرد، و کلاهِ اروپایی سرِ مردم گذاشت.» — 1925: a row of men in red fezzes; «ممنوع»; the fezzes fly
// off and brimmed hats drop onto every head; Kemal in his white Panama hat in the middle.
const S13: React.FC = () => {
  const t = useT();
  const sw = ws(176);
  return (
    <Stage>
      <Sky top="#9ac0d8" bot="#f0e8d8" id="s13m" />
      <OttomanStreet y={1250} />
      {[0, 1, 3, 4].map((i, n) => {
        const x = 110 + i * 215;
        const off = lin(t, sw - 0.1 + n * 0.08, sw + 0.35 + n * 0.08, 0, 1);
        const on = lin(t, sw + 0.3 + n * 0.08, sw + 0.65 + n * 0.08, 0, 1);
        return (
          <g key={i}>
            <At x={x} y={GROUND} h={520}><Turk seed={i} hat={on > 0.99 ? "fedora" : "none"} mood={on > 0.99 ? "smile" : "neutral"} blink={blinkAt(t, i)} /></At>
            {off < 1 && <g transform={`translate(${x + (off * (i < 2 ? -260 : 260))} ${GROUND - 520 * 0.78 - off * 500}) rotate(${off * 300 * (i < 2 ? -1 : 1)})`}><svg x={-70} y={-60} width={140} height={120} viewBox="110 70 180 120" overflow="visible"><Fez y={168} /></svg></g>}
            {on > 0 && on < 1 && <g transform={`translate(${x} ${GROUND - 520 * 0.78 - (1 - on) * 600})`}><ellipse rx={78} ry={14} fill="#3a3632" stroke={INK} strokeWidth={3} /><path d="M -46 0 C -46 -50 46 -50 46 0 Z" fill="#3a3632" stroke={INK} strokeWidth={3} /></g>}
          </g>
        );
      })}
      <At x={540} y={GROUND + 10} h={640}><Kemal variant="suit" hat="panama" mood="smile" wave={lin(t, sw, sw + 0.3, 0, 0.8)} blink={blinkAt(t, 9)} /></At>
      <g transform="translate(540 640)">
        {pop(t, ws(171)) > 0 && <g transform={`scale(${pop(t, ws(171))})`}><circle r={110} fill="#f4efe2" stroke={INK} strokeWidth={7} /><svg x={-80} y={-80} width={160} height={150} viewBox="110 70 180 120"><Fez y={168} /></svg><path d="M -78 -78 L 78 78" stroke="#c4161c" strokeWidth={18} strokeLinecap="round" /><circle r={110} fill="none" stroke="#c4161c" strokeWidth={14} /></g>}
      </g>
      <Badge x={540} y={820} k={pop(t, ws(173))} text="فینه ممنوع!" s={56} />
      <YearCard x={540} y={460} k={pop(t, ws(178))} text="۱۹۲۵" s={0.6} />
      <Sepia o={0.1} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S14 «الفبای عربی رو برداشت، الفبای لاتین آورد، و خودش با تخته‌سیاه توی شهرها به مردم درس داد.» — the blackboard:
// «ترکیه» in the old Arabic script is wiped out, «TÜRKİYE» and «A B C Ç D» are written in its place; then the park in
// 1928: Kemal at a portable blackboard, chalk in hand, people gathered round.
const S14: React.FC = () => {
  const t = useT();
  const wipe = lin(t, ws(184), ws(185), 0, 1);
  const write = lin(t, ws(186), ws(188), 0, 1);
  const p2 = fade(t, ws(189) - 0.15, ws(189) + 0.2);
  return (
    <Stage>
      {p2 < 1 && (
        <g opacity={1 - p2}>
          <rect width={W} height={H} fill="#d8c8a4" />
          <Blackboard x={110} y={700} w={860} h={560} easel={false}>
            <text x={430} y={240} textAnchor="middle" fontFamily="'Noto Naskh Arabic', serif" fontSize={150} fill="#f4f1e8" opacity={1 - wipe}>تورکیه</text>
            {wipe > 0 && wipe < 1 && <rect x={860 * (1 - wipe) - 100} y={80} width={160} height={220} rx={20} fill="#3a4a40" />}
            <text x={430} y={250} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={140} fill="#ffe07a" clipPath="none" opacity={write > 0 ? 1 : 0} strokeDasharray="1200" style={{ clipPath: `inset(0 ${100 - write * 100}% 0 0)` }}>TÜRKİYE</text>
            <text x={430} y={450} textAnchor="middle" fontFamily="Georgia, serif" fontSize={96} fill="#f4f1e8" style={{ clipPath: `inset(0 ${100 - lin(t, ws(187), ws(188) + 0.2, 0, 100)}% 0 0)` }}>A B C Ç D E</text>
          </Blackboard>
          <Badge x={300} y={560} k={pop(t, ws(182)) * (1 - fade(t, ws(185), ws(186)))} text="الفبای عربی" s={50} bg="#6a4a2a" />
          <Badge x={780} y={560} k={pop(t, ws(186))} text="الفبای لاتین" s={50} />
        </g>
      )}
      {p2 > 0 && (
        <g opacity={p2}>
          <Sky top="#8ab8d8" bot="#eef0e0" id="s13n" />
          {/* Gülhane park: trees */}
          {[120, 380, 760, 1000].map((x, i) => <g key={i}><rect x={x - 14} y={900} width={28} height={340} fill="#6a4a2a" /><circle cx={x} cy={860} r={140} fill={["#5a8a4a", "#4a7a3e", "#6a9a5a", "#5a8a4a"][i]} /></g>)}
          <Ground y={1240} c="#8aa86a" />
          <Blackboard x={560} y={760} w={420} h={300}>
            <text x={210} y={130} textAnchor="middle" fontFamily="Georgia, serif" fontSize={84} fill="#f4f1e8">A B C</text>
            <text x={210} y={240} textAnchor="middle" fontFamily="Georgia, serif" fontSize={70} fill="#ffe07a" style={{ clipPath: `inset(0 ${100 - lin(t, ws(191), ws(195), 0, 100)}% 0 0)` }}>Ç Ğ İ Ö</text>
          </Blackboard>
          <At x={480} y={GROUND - 40} h={640}><Kemal variant="suit" chalk mood="neutral" look={0.6} wave={0.55 + 0.1 * Math.sin(t * 5)} blink={blinkAt(t, 2)} talk={talkAt(t) * 0.6} /></At>
          {[[110, 0, "man", "fedora"], [250, 1, "woman", "none"], [880, 2, "man", "fez"], [1010, 3, "woman", "none"]].map(([x, s, k, h], i) => (
            <At key={i} x={x as number} y={GROUND + 30} h={440} flip={(x as number) > 540}><Turk kind={k as "man" | "woman"} seed={s as number} hat={h as "fez"} modern={i === 3} look={(x as number) > 540 ? 0.6 : 0.6} blink={blinkAt(t, i)} /></At>
          ))}
          <YearCard x={540} y={620} k={pop(t, ws(190))} text="۱۹۲۸" s={0.6} />
        </g>
      )}
      <Sepia o={0.1} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S15 «به زنا حقِ رأی داد؛ زودتر از خیلی از کشورای اروپایی.» — 1934: women in coats and cloche hats queue at the
// ballot box and drop their votes; then a row of dates: Turkey 1934 vs France 1944, Italy 1946, Switzerland 1971.
const S15: React.FC = () => {
  const t = useT();
  const p2 = fade(t, ws(203) - 0.15, ws(203) + 0.2);
  return (
    <Stage>
      {p2 < 1 && (
        <g opacity={1 - p2}>
          <rect width={W} height={H} fill="#d8ccb4" />
          {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${i * 80} 0 V 1450`} stroke="#000" strokeWidth={2} opacity={0.05} />)}
          <g transform="translate(540 600)"><path d="M 0 0 V -60" stroke={INK} strokeWidth={4} /><TRFlag w={180} t={t} pole={false} /></g>
          <rect x={0} y={GROUND} width={W} height={H} fill="#8a6a44" />
          <rect x={620} y={1280} width={360} height={170} fill="#6a4a2a" stroke={INK} strokeWidth={5} />
          <BallotBox x={800} y={1280} s={0.9} />
          {[0, 1, 2].map((i) => <Walker key={i} t={t} t0={ws(198) - 0.3} t1={ws(202) + 0.3} x0={-150 + i * 170} x1={170 + i * 170} y0={GROUND} y1={GROUND} h0={540} h1={540} seed={i}><Turk kind="woman" modern={i !== 1} seed={i} mood="smile" wave={i === 2 ? lin(t, ws(201), ws(202), 0, 0.5) : 0} /></Walker>)}
          {/* the ballot slipping into the box */}
          {t > ws(201) && t < ws(202) + 0.4 && <rect x={826} y={lerp(t, ws(201), ws(202) + 0.4, 1000, 1080)} width={50} height={70} fill="#f4f1ea" stroke={INK} strokeWidth={3} />}
          <YearCard x={540} y={820} k={pop(t, ws(199))} text="۱۹۳۴" s={0.7} />
          <Badge x={540} y={980} k={pop(t, ws(201))} text="حقِ رأیِ زنان" s={56} />
        </g>
      )}
      {p2 > 0 && (
        <g opacity={p2}>
          <rect width={W} height={H} fill="#1e1a22" />
          {[["ترکیه", "۱۹۳۴", "#e30a17"], ["فرانسه", "۱۹۴۴", "#3a5aa8"], ["ایتالیا", "۱۹۴۶", "#3a9a5a"], ["سوئیس", "۱۹۷۱", "#c4161c"]].map(([n, y, c], i) => {
            const k = pop(t, ws(203) + 0.1 + i * 0.3);
            return k > 0 ? (
              <g key={i} transform={`translate(540 ${640 + i * 190}) scale(${k})`}>
                <rect x={-400} y={-70} width={800} height={140} rx={24} fill={i === 0 ? "#ffcc33" : "#f4efe2"} stroke={INK} strokeWidth={6} />
                <rect x={-400} y={-70} width={28} height={140} rx={10} fill={c} />
                <Txt x={150} y={22} s={64} fill={INK}>{n}</Txt>
                <Txt x={-200} y={24} s={72} fill={i === 0 ? "#c4161c" : INK}>{y}</Txt>
              </g>
            ) : null;
          })}
          <Txt x={540} y={480} s={50} fill="#fff" o={fade(t, ws(204), ws(205))}>سالِ حقِ رأیِ زنان</Txt>
        </g>
      )}
      <Sepia o={0.1} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S16 «ولی هر کی جلوش وایستاد، سخت سرکوب شد.» — darkness: the silhouette of a protester faces a line of gendarmes with
// rifles; the bars slam down; «سرکوب».
const S16: React.FC = () => {
  const t = useT();
  const a = cl(16);
  const bars = lin(t, ws(214), ws(215) + 0.15, 0, 1);
  return (
    <Stage filter="saturate(0.35) contrast(1.1)">
      <Sky top="#14121a" bot="#3a3038" id="s13p" />
      <Ground y={1300} c="#2a2428" />
      {[0, 1, 2].map((i) => <At key={i} x={620 + i * 170} y={GROUND} h={560} flip><Askar seed={i} mood="stern" blink={blinkAt(t, i)} /></At>)}
      <At x={lerp(t, a, ws(213), 160, 300)} y={GROUND} h={540}><Turk seed={2} hat="cap" mood={t > ws(214) ? "scared" : "stern"} blink={blinkAt(t, 5)} /></At>
      <path d={`M 900 300 L 200 1500 L 600 1500 Z`} fill="#fff8d8" opacity={0.08} />
      <g transform={`translate(0 ${(1 - bars) * -1700})`}><Bars x={0} y={260} w={W} h={1240} n={9} /></g>
      <Stamp x={540} y={700} k={lin(t, ws(215), ws(215) + 0.25, 0, 1)} text="سرکوب" s={90} rot={-8} />
      <Vignette o={0.7} />
    </Stage>
  );
};

// ── S17 «سالِ ۱۹۳۴، همه‌ی ترکا باید فامیلی می‌گرفتن.» — the registry office: a queue at the clerk's table; the big
// ledger fills with new family names in the new Latin letters.
const S17: React.FC = () => {
  const t = useT();
  const a = cl(17);
  return (
    <Stage>
      <rect width={W} height={H} fill="#cdbf9e" />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${i * 80} 0 V 1450`} stroke="#000" strokeWidth={2} opacity={0.05} />)}
      <rect x={0} y={GROUND} width={W} height={H} fill="#7a5a3a" />
      <Ledger x={540} y={1040} s={1.0} names={["YILMAZ", "KAYA", "DEMİR", "ŞAHİN", "ÇELİK", "ARSLAN", "AYDIN", "ÖZTÜRK"]} k={lin(t, ws(223), ws(227) + 0.4, 0, 1)} />
      {[0, 1, 2, 3].map((i) => <At key={i} x={140 + i * 270} y={GROUND + 40} h={380}><Turk kind={i % 2 ? "woman" : "man"} modern seed={i} hat={i % 2 ? "none" : "fedora"} mood="smile" blink={blinkAt(t, i)} /></At>)}
      <YearCard x={540} y={620} k={pop(t, a + 0.05) * (1 - fade(t, ws(226) - 0.2, ws(226)))} text="۱۹۳۴" s={0.8} />
      <Badge x={540} y={620} k={pop(t, ws(226))} text="قانونِ نامِ خانوادگی" s={54} bg="#111" fg="#ffcc33" />
      <Sepia o={0.12} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S18 «مجلس برای اون یه فامیلیِ خاص انتخاب کرد: «آتاتورک»؛ یعنی پدرِ ترک‌ها.» — the Assembly hall, deputies on their
// benches; Kemal stands; the golden plate «ATATÜRK» lands; ATA = پدر, TÜRK = ترک.
const S18: React.FC = () => {
  const t = useT();
  const k = pop(t, ws(236), 0.5);
  return (
    <Stage>
      <rect width={W} height={H} fill="#5a3a2a" />
      {Array.from({ length: 4 }, (_, r) => <rect key={r} x={-40} y={1060 + r * 110} width={1160} height={40} fill="#3a2418" />)}
      {Array.from({ length: 12 }, (_, i) => <g key={i} transform={`translate(${40 + (i % 6) * 200} ${1040 + Math.floor(i / 6) * 120})`}><circle cy={-40} r={26} fill="#d8a882" stroke={INK} strokeWidth={3} /><path d="M -34 0 Q 0 -30 34 0 Z" fill="#2a2830" /><path d="M -26 -52 C -26 -80 26 -80 26 -52 Z" fill={i % 3 ? "#2a2830" : "#3a3632"} /></g>)}
      <At x={540} y={GROUND} h={640}><Kemal variant="suit" mood={t > ws(236) ? "smile" : "neutral"} blink={blinkAt(t)} /></At>
      <rect x={0} y={GROUND} width={W} height={H} fill="#2a1a12" />
      {k > 0 && (
        <g transform={`translate(540 640) scale(${k})`}>
          <rect x={-420} y={-100} width={840} height={200} rx={16} fill="#c8a040" stroke={INK} strokeWidth={8} />
          <rect x={-400} y={-80} width={800} height={160} rx={10} fill="none" stroke="#f4e0a0" strokeWidth={4} />
          <Latin x={0} y={42} s={120} fill="#3a2410" serif ls={10}>ATATÜRK</Latin>
        </g>
      )}
      <g opacity={fade(t, ws(237), ws(238))}>
        <path d="M 260 760 L 260 820 M 700 760 L 700 820" stroke="#fff" strokeWidth={5} />
        <Badge x={300} y={880} k={pop(t, ws(238))} text="ATA = پدر" s={48} bg="#111" fg="#ffcc33" />
        <Badge x={760} y={880} k={pop(t, ws(239))} text="TÜRK = ترک" s={48} bg="#111" fg="#ffcc33" />
      </g>
      <Badge x={540} y={1000} k={pop(t, ws(239) + 0.3)} text="پدرِ ترک‌ها" s={60} />
      <Sepia o={0.12} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S19 «و هیچکسِ دیگه حق نداشت این فامیلی رو داشته باشه.» — the ledger again: someone writes «ATATÜRK» — a red stamp
// «ممنوع» comes down on it; the name sits alone under a padlock.
const S19: React.FC = () => {
  const t = useT();
  return (
    <Stage>
      <rect width={W} height={H} fill="#2a2420" />
      <Ledger x={540} y={1060} s={1.05} names={["YILMAZ", "ATATÜRK"]} k={lin(t, ws(241), ws(243), 0.5, 1)} />
      <Stamp x={740} y={980} k={lin(t, ws(244), ws(244) + 0.25, 0, 1)} text="ممنوع" s={70} rot={-12} />
      <g transform={`translate(540 640) scale(${pop(t, ws(246))})`}>
        <rect x={-60} y={-20} width={120} height={100} rx={14} fill="#c8a040" stroke={INK} strokeWidth={6} />
        <path d="M -36 -20 V -60 A 36 36 0 0 1 36 -60 V -20" fill="none" stroke="#8a8a8e" strokeWidth={14} />
        <circle cy={26} r={12} fill={INK} />
      </g>
      <Badge x={540} y={820} k={pop(t, ws(246) + 0.2)} text="فقط برای یه نفر" s={54} bg="#111" fg="#ffcc33" />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S20 «دهم نوامبرِ ۱۹۳۸، ساعتِ نُه و پنج دقیقه‌ی صبح، آتاتورک توی کاخِ دلمه‌باغچه مُرد.» — a grey November morning on the
// Bosphorus; Dolmabahçe; the clock card 9:05; on «مُرد» the flag slides to half-mast and the light goes out of the scene.
const S20: React.FC = () => {
  const t = useT();
  const a = cl(20);
  const die = fade(t, ws(267), ws(267) + 0.6);
  return (
    <Stage>
      <Sky top="#8a929e" bot="#d8d4cc" id="s13t" />
      <Clouds t={t} y={480} color="#c8ccd4" o={0.8} speed={8} />
      <Dolmabahce x={540} y={1180} s={0.95} t={t} flag={1 - 0.45 * die} dim={0.35 * die} />
      <rect x={-40} y={1180} width={1160} height={500} fill="#4a5a6a" />
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${(i * 130 - t * 20) % 1200 + 60} ${1220 + (i % 4) * 44} h 70`} stroke="#fff" strokeWidth={3} opacity={0.3} />)}
      <YearCard x={540} y={520} k={pop(t, a + 0.05) * (1 - fade(t, ws(257) - 0.2, ws(257)))} text="۱۰ نوامبر ۱۹۳۸" s={0.7} dark />
      <g transform={`translate(540 540) scale(${pop(t, ws(257))})`}>
        <rect x={-200} y={-90} width={400} height={180} rx={20} fill="#111" stroke="#ffcc33" strokeWidth={6} />
        <Latin x={0} y={44} s={120} fill="#ffcc33" ls={4}>09:05</Latin>
      </g>
      <Txt x={540} y={1420} s={46} fill="#fff" stroke="#000" sw={8} o={fade(t, ws(265), ws(266))}>کاخِ دلمه‌باغچه</Txt>
      <rect width={W} height={H} fill="#000" opacity={0.3 * die} />
      <Sepia o={0.12} />
      <Vignette o={0.45 + 0.2 * die} />
    </Stage>
  );
};

// ── S21 «ساعتای کاخ رو روی نُه و پنج دقیقه نگه داشتن.» — inside the palace: the carved wall clock beside his portrait;
// the pendulum swings, slows, and stops; the hands stay at 9:05.
const S21: React.FC = () => {
  const t = useT();
  const a = cl(21);
  const stop = 1 - lin(t, a, ws(272), 0, 1);
  return (
    <Stage>
      <rect width={W} height={H} fill="#3a2a22" />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={i * 140} y={0} width={70} height={1450} fill="#4a3428" opacity={0.5} />)}
      <rect x={0} y={GROUND} width={W} height={H} fill="#2a1a12" />
      <WallClock x={330} y={960} s={1.1} h={9} m={5} pend={stop} t={t} />
      <Framed x={790} y={860} w={300} sepia bg="#c8bca0" frame="#c8a040"><Kemal variant="suit" mood="neutral" /></Framed>
      <g transform="translate(790 1160)"><path d="M -150 20 Q 0 -10 150 20" stroke="#1a1a1a" strokeWidth={14} fill="none" /></g>
      <Badge x={540} y={620} k={pop(t, ws(272))} text="۹:۰۵" s={72} bg="#111" fg="#ffcc33" />
      <Candle x={760} y={1400} t={t} s={1.1} />
      <Sepia o={0.14} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── outro: Raze.Dastan + subscribe (YouTube) / MajaraStory + follow (Instagram) — as in the earlier videos
const NAR_END = 278;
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
        <linearGradient id="o13Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b1524" /><stop offset="1" stopColor="#0f0c14" /></linearGradient>
        <linearGradient id="o13Btn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f58529" /><stop offset="0.5" stopColor="#dd2a7b" /><stop offset="1" stopColor="#8134af" /></linearGradient>
        <linearGradient id="o13Fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c0808" stopOpacity="0" /><stop offset="1" stopColor="#0c0808" stopOpacity="1" /></linearGradient>
        <clipPath id="o13Clip"><rect x={0} y={0} width={W} height={1320} /></clipPath>
        <clipPath id="o13Logo"><rect x={-180} y={-180} width={360} height={360} rx={44} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#o13Bg)" />
      <ellipse cx={540} cy={1000} rx={560} ry={380} fill="#2a2136" opacity={lerp(t, t0, t0 + 0.5, 0, 0.7)} />
      {yt ? (
        <g transform={`translate(540 320) scale(${pop(t, t0 + 0.05, 0.45)})`}>
          <rect x={-184} y={-184} width={368} height={368} rx={48} fill="#050505" stroke="#7a1a14" strokeWidth={6} />
          <g clipPath="url(#o13Logo)"><image href={staticFile("brand/raze-logo.png")} x={-180} y={-180} width={360} height={360} /></g>
        </g>
      ) : <g transform={`translate(540 360) scale(${pop(t, t0 + 0.05, 0.45)})`}><MajaraLogo s={0.36} /></g>}
      <text x={540} y={590} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={58} letterSpacing={1} fill="#F4EAD5" opacity={lerp(t, t0 + 0.2, t0 + 0.6, 0, 1)}>{yt ? "Raze.Dastan" : "MajaraStory"}</text>
      <g clipPath="url(#o13Clip)">
        <g opacity={op(0.45)} transform={`translate(0 ${rise(0.45)})`}><At x={225} y={1500} h={840}><Saddam variant="uniform" mood="neutral" blink={blinkAt(t, 1)} /></At></g>
        <g opacity={op(0.7)} transform={`translate(0 ${rise(0.7)})`}><At x={855} y={1500} h={840}><Bashar variant="power" mood="neutral" blink={blinkAt(t, 3)} /></At></g>
        <g opacity={op(0.6)} transform={`translate(0 ${rise(0.6)})`}><At x={540} y={1530} h={880}><Gaddafi variant="old" mood="neutral" blink={blinkAt(t, 2)} /></At></g>
        <rect x={0} y={1180} width={W} height={140} fill="url(#o13Fade)" />
      </g>
      <rect x={0} y={1320} width={W} height={600} fill="#0c0808" />
      <Txt x={540} y={1400} s={42} fill="#d8c8c0" o={lerp(t, t0 + 1.1, t0 + 1.5, 0, 1)}>داستان‌های واقعی تاریخ</Txt>
      <g transform={`translate(540 1500) scale(${pop(t, t0 + 1.4) * (press ? 0.92 : 1)})`}>
        <rect x={-200} y={-48} width={400} height={96} rx={yt ? 20 : 48} fill={done ? "#3a3445" : yt ? "#e01e1e" : "url(#o13Btn)"} />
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
  [0, SHook], [14, S1], [30, S2], [45, S3], [55, S4], [68, S5], [84, S6], [91, S7], [100, S8], [117, S9], [136, S10],
  [152, S11], [165, S12], [171, S13], [181, S14], [198, S15], [209, S16], [217, S17], [228, S18], [240, S19],
  [250, S20], [268, S21], [NAR_END, SOut],
];
const sceneTable = (yt: boolean): [number, number, React.FC][] => SCENE_LIST.map(([i, C], k) => {
  const t0 = yt ? T0_YT : T0_IN;
  const nx = k + 1 < SCENE_LIST.length ? SCENE_LIST[k + 1][0] : -1;
  const a = i === NAR_END ? t0 : cut(i);
  const b = nx < 0 ? (yt ? V13_FRAMES_YT : V13_FRAMES) / FPS + 1 : nx === NAR_END ? t0 : cut(nx);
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
// spoken years («هزار و نهصد و بیست‌و‌دو») are shown as digits in the captions
const YEARS: [number, number, string][] = [[18, 24, "۱۸۸۱،"], [101, 105, "۱۹۲۲،"], [137, 141, "۱۹۲۳،"], [218, 222, "۱۹۳۴،"], [252, 256, "۱۹۳۸،"]];
const mergeYears = (WS: [number, number, string][]) => {
  const out: [number, number, string][] = [];
  for (let i = 0; i < WS.length; i++) {
    const y = YEARS.find((g) => g[0] === i);
    if (y) { out.push([WS[y[0]][0], WS[y[1]][1], y[2]]); i = y[1]; } else out.push(WS[i]);
  }
  return out;
};
const CHUNKS_YT = mkChunks(mergeYears(WORDS).slice(4)), CHUNKS_IN = mkChunks(mergeYears(WORDS_IN).slice(4));
const show = (w: string) => { const x = w.replace(/[«»]/g, "").replace(/[ً-ْ]/g, ""); return x === "ب" ? "به" : x; };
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

export const V13: React.FC<{ withAudio: boolean; version?: "insta" | "youtube" }> = ({ withAudio, version = "youtube" }) => {
  const yt = version === "youtube";
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {(yt ? SCENES_YT : SCENES).map(([a, b, C], i) => <Sequence key={i} from={fr(a)} durationInFrames={Math.max(1, fr(b) - fr(a))}><SceneStart.Provider value={fr(a) / FPS}><C /></SceneStart.Provider></Sequence>)}
      <Captions yt={yt} />
      {withAudio && <Audio src={staticFile(yt ? "vo13/narration-yt.mp3" : "vo13/narration-insta.mp3")} />}
    </AbsoluteFill>
  );
};

