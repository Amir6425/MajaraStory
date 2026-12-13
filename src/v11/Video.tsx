import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { AfghanCivilian, AnaSoldier, Baradar, Ghani, Khalilzad, Kohistani, Talib, TalibanFlag, UsSoldier } from "../characters/BagramCast";
import { Saddam } from "../characters/Saddam";
import { Gaddafi } from "../characters/Gaddafi";
import { Bashar } from "../characters/SyriaCast";
import { Place } from "../v01/props";
import { Fireball, Skyline as NYSkyline, Tower as NYTower } from "../v06/props";
import { INK, WCDefs, Smoke, Crowd } from "../v07/props";
import { Humvee } from "../v08/props";
import { USFlag } from "../v03/props";
import { F16 } from "../v10/props";
import { AfgMap, AirportGate, Arg, C17, CITIES11, Calendar, Cash, Clock, ControlTower, Crate, Embassy, Flood, Hangar, Kabul, Mi17, MiniAfg, MoneyBag, Prison, AerialBase, BASE_SPOTS, QatarFlag, Ranger, Runway, Tents, TWalls, WaterPallet } from "./props";
import { AUDIO_LEN_YT, LINES, WORDS_YT } from "./words-yt";
import { AUDIO_LEN, WORDS as WORDS_IN } from "./words-insta";
import { MajaraLogo } from "../v02/Video";

// Video 11 — how the US left Afghanistan overnight (Bagram, July–August 2021). Persian narration, voice: Peyman.
// 1080x1920, 30 fps. Times are seconds of public/vo11/narration-yt.mp3; word i starts at WORDS_YT[i][0];
// LINES[k] = first word of line k.
const W = 1080, H = 1920;
const FPS = 30;
const TAIL = -0.12;
export const V11_FRAMES_YT = Math.round((AUDIO_LEN_YT + TAIL) * FPS);
export const V11_FRAMES = Math.round((AUDIO_LEN + TAIL) * FPS);
const WORDS = WORDS_YT;
const fr = (t: number) => Math.min(Math.max(V11_FRAMES, V11_FRAMES_YT), Math.round(t * FPS));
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
// ── V11 bits
const rotTo = (dx: number, dy: number) => (Math.atan2(dy, dx) * 180) / Math.PI;
const MountainsBg: React.FC<{ y: number; night?: boolean; dusk?: boolean; snow?: boolean }> = ({ y, night, dusk, snow = true }) => {
  const a = night ? "#262c3a" : dusk ? "#7a6a80" : "#a2a8b4", b = night ? "#30364a" : dusk ? "#9a8088" : "#bfb196";
  return (
    <g>
      <path d={`M -100 ${y - 260} L 80 ${y - 520} L 240 ${y - 340} L 420 ${y - 600} L 600 ${y - 380} L 780 ${y - 560} L 980 ${y - 330} L 1180 ${y - 480} V ${y} H -100 Z`} fill={a} />
      {snow && <path d={`M 30 ${y - 450} L 80 ${y - 520} L 130 ${y - 450} L 105 ${y - 462} L 80 ${y - 440} L 55 ${y - 464} Z M 360 ${y - 520} L 420 ${y - 600} L 480 ${y - 520} L 450 ${y - 534} L 420 ${y - 510} L 390 ${y - 534} Z M 730 ${y - 490} L 780 ${y - 560} L 830 ${y - 490} L 805 ${y - 502} L 780 ${y - 480} L 755 ${y - 504} Z`} fill={night ? "#8a90a0" : "#f4f6f8"} />}
      <path d={`M -100 ${y - 140} Q 250 ${y - 300} 500 ${y - 180} Q 760 ${y - 80} 1180 ${y - 240} V ${y} H -100 Z`} fill={b} />
    </g>
  );
};
// the Bagram airfield, wide: hangars, the tower, T-walls, tents, floodlights, runway in front
const BagramWide: React.FC<{ t: number; night?: boolean; lights?: number; y?: number; parked?: boolean }> = ({ t, night, lights = 0, y = 1180, parked = true }) => (
  <g>
    <MountainsBg y={y - 160} night={night} />
    <Ground y={y - 170} c={night ? "#2c2a26" : "#c8b48a"} />
    <Tents x={60} y={y - 160} n={6} s={0.55} night={night} lit={lights} />
    <Hangar x={240} y={y - 60} w={360} s={0.9} night={night} lit={lights * 0.8} />
    <Hangar x={640} y={y - 70} w={300} s={0.8} night={night} lit={lights * 0.6} />
    <ControlTower x={940} y={y - 40} s={0.75} night={night} lit={lights} />
    <TWalls x0={-20} x1={1100} y={y} h={110} night={night} />
    <Flood x={120} y={y} h={330} on={lights} /><Flood x={540} y={y} h={330} on={lights} /><Flood x={1020} y={y} h={330} on={lights} />
    <Runway y={y} lit={lights} night={night} t={t} />
    {parked && <C17 x={420} y={y + 90} s={0.62} night={night} lights={0} />}
  </g>
);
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
const SHook: React.FC = () => {
  const t = useT();
  const off = (i: number) => 1 - fade(t, ws(3) + i * 0.25, ws(3) + i * 0.25 + 0.08);
  const roll = lin(t, ws(4), cl(1), 0, 1);
  const px = 360 + roll * 1000, lift = Math.max(0, roll - 0.45) / 0.55;
  return (
    <Stage>
      <Sky top="#05070e" bot="#1a2236" id="hkS" />
      <Stars n={70} />
      <circle cx={180} cy={620} r={40} fill="#f4efe0" opacity={0.85} />
      <Cam z={lerp(t, 0, cl(1), 1.0, 1.08)} cy={1100}>
        <MountainsBg y={1020} night />
        <Ground y={1010} c="#1c1b19" />
        <Tents x={60} y={1020} n={6} s={0.55} night lit={off(0)} />
        <Hangar x={240} y={1120} w={360} s={0.9} night lit={off(1) * 0.8} />
        <Hangar x={640} y={1110} w={300} s={0.8} night lit={off(2) * 0.6} />
        <ControlTower x={940} y={1140} s={0.75} night lit={off(3)} />
        <TWalls x0={-20} x1={1100} y={1180} h={110} night />
        <Flood x={120} y={1180} h={330} on={off(0)} /><Flood x={540} y={1180} h={330} on={off(1)} /><Flood x={1020} y={1180} h={330} on={off(3)} />
        <Runway y={1180} lit={off(2)} night t={t} />
        <USFlag x={470} y={780} w={140} t={t} />
        <C17 x={px} y={1270 - lift * 420} s={0.62} rot={-lift * 10} night gear={lift < 0.5} lights={0} t={t} />
      </Cam>
      <g>{[0, 1, 2].map((i) => { const k = pop(t, ws(i) - 0.05, 0.3); const xs = [880, 580, 260][i]; return k > 0 ? <g key={i} transform={`translate(${xs} 400) scale(${k})`}><Txt x={0} y={0} s={88} fill={i === 2 ? "#ffcc33" : "#fff"} stroke="#000" sw={12}>{["آمریکا", "چجوری", "یه‌شبه"][i]}</Txt></g> : null; })}</g>
      <g opacity={fade(t, ws(3) - 0.2, ws(3) + 0.1)}><MiniAfg x={830} y={660} s={0.46} us={1 - fade(t, ws(6), ws(7) + 0.35)} t={t} /></g>
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S1 «بعد از یازده سپتامبر،» — the twin towers smoking, a date card
const S1: React.FC = () => {
  const t = useT();
  const k = lin(t, cl(1), cl(1) + 2, 0.2, 1);
  return (
    <Stage>
      <Sky top="#6fa6d6" bot="#d8e6ee" id="s1S" />
      <Cam z={lerp(t, cl(1), cut(12), 1.05, 1.0)} cy={1000}>
        <NYSkyline y={1320} />
        <NYTower x={430} y={1320} w={150} h={860} antenna hit={k} t={t} />
        <NYTower x={640} y={1320} w={150} h={840} hit={k} hitY={0.2} t={t} side="right" />
        <rect x={-100} y={1320} width={1300} height={700} fill="#5a7a90" />
        {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${-60 + i * 160} ${1380 + (i % 3) * 30} h 90`} stroke="#9ab8c8" strokeWidth={6} opacity={0.6} />)}
      </Cam>
      <YearCard x={540} y={420} k={pop(t, cl(1) + 0.1)} text="۱۱ سپتامبر ۲۰۰۱" s={0.8} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S2 «آمریکا به افغانستان حمله کرد» — US jets over the Hindu Kush (flying right, nose first); bombs on the ridges
const S2: React.FC = () => {
  const t = useT();
  const a = cut(12);
  const jet = (d: number, y0: number) => { const k = lin(t, a + d, a + d + 2.2, 0, 1); return { x: -300 + k * 1700, y: y0 - k * 160 }; };
  const j1 = jet(0, 640), j2 = jet(0.35, 760);
  const r = rotTo(1700, -160);
  return (
    <Stage>
      <Sky top="#7aa8cc" bot="#e8dcc0" id="s2S" />
      <Clouds t={t} y={300} o={0.7} />
      <Cam z={1.02} dx={shake(t, a + 1.4, 0.5, 10)}>
        <MountainsBg y={1500} />
        <Ground y={1460} c="#c2ab7c" c2="#a8916a" />
        {[0, 1, 2].map((i) => <Fireball key={i} x={300 + i * 260} y={1200 + (i % 2) * 80} k={lin(t, a + 1.2 + i * 0.35, a + 2.2 + i * 0.35, 0, 1)} s={0.9} />)}
        {[0, 1, 2].map((i) => t > a + 1.8 + i * 0.35 && <Smoke key={`s${i}`} x={300 + i * 260} y={1220} t={t} s={0.5} />)}
        <F16 x={j1.x} y={j1.y} s={1.1} rot={r} t={t} />
        <F16 x={j2.x} y={j2.y} s={0.9} rot={r} t={t} />
      </Cam>
      <g transform="translate(540 420)"><Chip x={0} y={0} k={pop(t, a + 0.2)} label="اکتبر ۲۰۰۱"><g transform="translate(-60 -40)"><USFlag x={0} y={0} w={120} pole={false} t={t} /></g></Chip></g>
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S3 «و طالبان رو از قدرت انداخت.» — Kabul 2001: the white flag comes down, Taliban fighters leave the city (walk left)
const S3: React.FC = () => {
  const t = useT();
  const a = cut(17);
  const drop = lerp(t, a + 0.3, a + 2.2, 0, 1);
  return (
    <Stage>
      <Sky top="#c8a678" bot="#efe0c0" id="s3S" />
      <Cam z={lerp(t, a, cl(2), 1.0, 1.06)} cy={1200}>
        <Kabul y={1300} dusk />
        <Ground y={1290} c="#bba478" />
        <path d="M 820 1290 V 560" stroke="#6a5a44" strokeWidth={12} strokeLinecap="round" />
        <g transform={`translate(826 ${580 + drop * 560}) rotate(${drop * 8})`} opacity={1 - drop * 0.4}><TalibanFlag w={220} pole={false} t={t} /></g>
        <Walker t={t} t0={a} t1={a + 4} x0={620} x1={-120} y0={1560} y1={1560} h0={560} h1={560} flip><Talib seed={0} mood="scared" blink={blinkAt(t)} /></Walker>
        <Walker t={t} t0={a + 0.4} t1={a + 4.4} x0={820} x1={80} y0={1600} y1={1600} h0={600} h1={600} seed={2} flip><Talib seed={2} mood="scared" blink={blinkAt(t, 2)} /></Walker>
      </Cam>
      <Stamp x={540} y={420} k={fade(t, ws(21), ws(21) + 0.3)} text="سقوط طالبان" />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── SBase «بگرام شد بزرگ‌ترین پایگاهش؛ یه شهرِ کامل، با فست‌فود، فروشگاه و زندان.» — Bagram from above: the runway with
// parked C-17s, hangars, roads with convoys and tanks driving nose-first; at each word the camera moves to the fast-food
// place, the PX and the prison, and a red frame is drawn round it.
const SBase: React.FC = () => {
  const t = useT();
  const a = cl(2);
  const ff = BASE_SPOTS.fastfood, st = BASE_SPOTS.store, pr = BASE_SPOTS.prison;
  const kf = [a, ws(27), ws(31) - 0.15, ws(32) - 0.4, ws(32) - 0.05, ws(34) - 0.35, ws(34) - 0.05, cl(3)].reduce<number[]>((o, v) => [...o, Math.max(v, (o[o.length - 1] ?? -1) + 0.02)], []);
  const opt = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const, easing: ease };
  const z = interpolate(t, kf, [0.62, 0.78, 1.25, 1.27, 1.2, 1.22, 1.12, 1.1], opt);
  const cx = interpolate(t, kf, [540, 540, ff[0], ff[0], st[0], st[0], pr[0], pr[0]], opt);
  const cy = interpolate(t, kf, [900, 1050, ff[1], ff[1], st[1], st[1], pr[1], pr[1]], opt);
  const hi = { fastfood: lin(t, ws(31) - 0.1, ws(31) + 0.4, 0, 1), store: lin(t, ws(32), ws(32) + 0.4, 0, 1), prison: lin(t, ws(34), ws(34) + 0.4, 0, 1) };
  return (
    <Stage>
      <g transform={`translate(540 960) scale(${z}) translate(${-cx} ${-cy})`}>
        <AerialBase t={t} hi={hi} />
      </g>
      <Clouds t={t} y={300} o={0.25} speed={30} />
      <g transform={`translate(540 430) scale(${pop(t, a + 0.15) * (1 - fade(t, ws(30) - 0.3, ws(30)))})`}>
        <rect x={-330} y={-80} width={660} height={140} rx={16} fill="#2a3a2a" stroke="#d8c890" strokeWidth={6} />
        <Txt x={0} y={20} s={68} fill="#f4efe2">پایگاه هوایی بگرام</Txt>
      </g>
      <Badge x={540} y={620} k={pop(t, ws(25)) * (1 - fade(t, ws(30) - 0.3, ws(30)))} text="بزرگ‌ترین پایگاه آمریکا" s={46} bg="#1c2f6b" />
      <Badge x={540} y={430} k={pop(t, ws(31))} text={t < ws(32) - 0.2 ? "فست‌فود" : t < ws(34) - 0.2 ? "فروشگاه" : "زندان"} s={64} bg="#e2231a" />
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S6 «بیست سال گذشت؛ بیش از دو تریلیون دلار خرج شد.» — the calendar runs 2001 → 2021, then the money piles up
const S6: React.FC = () => {
  const t = useT();
  const a = cl(3);
  const yr = Math.round(lin(t, a + 0.2, ws(37) + 0.3, 2001, 2021));
  const flip = (t * 6) % 1;
  const mo = lin(t, ws(38), ws(43), 0, 2);
  const stacks = Math.floor(lin(t, ws(38), ws(44), 0, 9));
  return (
    <Stage>
      <Sky top="#2a2420" bot="#4a3a2c" id="s6S" />
      <ellipse cx={540} cy={900} rx={560} ry={420} fill="#6a5440" opacity={0.5} />
      <g opacity={1 - fade(t, ws(38) - 0.2, ws(38) + 0.2) * 0.85} transform={`translate(0 ${-fade(t, ws(38) - 0.2, ws(38) + 0.2) * 260})`}>
        <Calendar x={540} y={820} s={1.4} year={fa(yr)} flip={yr < 2021 ? flip : 0} />
      </g>
      {Array.from({ length: stacks }, (_, i) => <Cash key={i} x={180 + (i % 5) * 180} y={1360 - Math.floor(i / 5) * 40} s={0.9} n={4 + (i % 3)} />)}
      <Counter x={540} y={850} k={pop(t, ws(38))} value={`${fa(mo.toFixed(mo < 2 ? 1 : 0)).replace('.', '٫')} تریلیون $`} label="هزینه‌ی جنگ" />
      <Txt x={540} y={430} s={64} fill="#f4efe2" o={fade(t, a, a + 0.3)}>۲۰ سال جنگ</Txt>
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S7 «سالِ ۲۰۲۰، آمریکا تو قطر با طالبان توافق کرد؛ بدونِ دولتِ افغانستان.» — Doha, 29 Feb 2020: Khalilzad and
// Baradar sign; then Ghani's empty chair is crossed out.
const S7: React.FC = () => {
  const t = useT();
  const a = cl(4);
  const sign = fade(t, ws(55), ws(56) + 0.3);
  const ex = ws(57);
  return (
    <Stage>
      <rect width={W} height={H} fill="#e8dcc4" />
      <rect x={0} y={0} width={W} height={1000} fill="#d8c8a8" />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={i * 190 + 20} y={140} width={140} height={700} fill="#cdb894" opacity={0.6} />)}
      <QatarFlag x={130} y={360} w={200} /><g transform="translate(470 360)"><USFlag x={0} y={0} w={200} t={t} /></g><g transform="translate(800 360)"><TalibanFlag w={200} t={t} /></g>
      <Cam z={lerp(t, a, cl(5), 1.0, 1.05)} cy={1300}>
        <At x={280} y={1460} h={720}><Khalilzad talk={t > ws(50) && t < ws(56) ? 0 : 0} blink={blinkAt(t, 1)} /></At>
        <At x={800} y={1460} h={720} flip><Baradar blink={blinkAt(t, 3)} /></At>
        {/* the table with the two copies */}
        <rect x={60} y={1180} width={960} height={40} fill="#6a4a2a" stroke={INK} strokeWidth={5} />
        <rect x={80} y={1220} width={920} height={260} fill="#7a5632" stroke={INK} strokeWidth={5} />
        <rect x={200} y={1150} width={160} height={36} fill="#f4f1ea" stroke={INK} strokeWidth={3} transform="rotate(-4 280 1168)" />
        <rect x={720} y={1150} width={160} height={36} fill="#f4f1ea" stroke={INK} strokeWidth={3} transform="rotate(4 800 1168)" />
        <path d={`M 230 1166 q 20 ${-10 * sign} ${90 * sign} 0`} stroke="#1c2f6b" strokeWidth={4} fill="none" />
        <path d={`M 750 1166 q 20 ${-10 * sign} ${90 * sign} 0`} stroke="#1c2f6b" strokeWidth={4} fill="none" />
        <NamePlate x={280} y={1300} k={pop(t, ws(50))} text="زلمای خلیلزاد" s={0.6} />
        <NamePlate x={800} y={1300} k={pop(t, ws(54))} text="ملا برادر" s={0.6} />
      </Cam>
      <YearCard x={540} y={200} k={pop(t, a + 0.1)} text="دوحه، قطر ۲۰۲۰" s={0.7} />
      {/* without the Afghan government: Ghani's photo crossed out */}
      <g opacity={fade(t, ex - 0.1, ex + 0.2)}>
        <rect width={W} height={H} fill="#000" opacity={0.45} />
        <Framed x={540} y={760} w={360} k={pop(t, ex)} label="دولت افغانستان" sepia={false} bg="#c8d4dc"><Ghani mood="stern" blink={blinkAt(t, 2)} /></Framed>
        <g opacity={fade(t, ex + 0.5, ex + 0.8)}><path d="M 330 470 L 750 1060 M 750 470 L 330 1060" stroke="#e2372b" strokeWidth={26} strokeLinecap="round" /></g>
        <Badge x={540} y={1320} k={pop(t, ws(58))} text="حذف شد!" s={56} />
      </g>
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S8 «قرار شد همه‌ی سربازهاش برگردن خونه.» — a line of soldiers walks up into the C-17's open ramp
const S8: React.FC = () => {
  const t = useT();
  const a = cl(5);
  return (
    <Stage>
      <Sky top="#e8a86a" bot="#f4dcb0" id="s8S" />
      <circle cx={800} cy={760} r={110} fill="#ffe2a0" opacity={0.9} />
      <MountainsBg y={1200} dusk />
      <Ground y={1180} c="#9a8460" />
      <Runway y={1180} />
      <C17 x={760} y={1300} s={0.95} ramp={1} />
      {[0, 1, 2, 3].map((i) => {
        const k = lin(t, a + i * 0.35, a + 3.2 + i * 0.35, 0, 1);
        return <At key={i} x={-120 + k * 400 - i * 120} y={1300 - Math.max(0, k - 0.8) * 200} h={360} opacity={1 - Math.max(0, k - 0.92) * 12}><UsSoldier seed={i} blink={blinkAt(t, i)} /></At>;
      })}
      <g transform={`translate(540 420) scale(${pop(t, ws(64))})`}>
        <rect x={-320} y={-90} width={640} height={160} rx={30} fill="#f4efe2" stroke={INK} strokeWidth={6} />
        <path d="M -290 10 L -240 -40 L -190 10 V 46 H -290 Z" fill="#c4161c" stroke={INK} strokeWidth={4} />
        <Txt x={50} y={22} s={60}>برگشت به خونه</Txt>
      </g>
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S9 «یه شب، اوایلِ ژوئیه‌ی ۲۰۲۱، برقِ بگرام رو قطع کردن و بی‌خبر رفتن.» — night, the main switch is pulled,
// the base goes black and the last planes leave in the dark (nose first, to the right)
const S9: React.FC = () => {
  const t = useT();
  const a = cl(6);
  const offT = ws(77);
  const lights = 1 - fade(t, offT, offT + 0.15);
  const k = lin(t, ws(78) - 0.4, cl(7) + 0.2, 0, 1);
  const lift = Math.max(0, k - 0.4) / 0.6;
  return (
    <Stage>
      <Sky top="#04060c" bot="#141c2e" id="s9S" />
      <Stars n={80} />
      <Cam z={lerp(t, a, cl(7), 1.0, 1.06)} cy={1100}>
        <BagramWide t={t} night lights={lights} parked={false} />
        <C17 x={360 + k * 1100} y={1270 - lift * 480} s={0.62} rot={-lift * 11} night gear={lift < 0.4} t={t} />
      </Cam>
      {/* the big switch */}
      <g transform={`translate(540 520) scale(${pop(t, ws(74)) * (1 - fade(t, offT + 0.6, offT + 0.9))})`}>
        <rect x={-120} y={-150} width={240} height={300} rx={20} fill="#3a3e44" stroke={INK} strokeWidth={6} />
        <rect x={-30} y={-110} width={60} height={220} rx={8} fill="#1a1c20" />
        <g transform={`rotate(${lin(t, offT - 0.2, offT, -40, 40)} 0 0)`}><rect x={-14} y={-130} width={28} height={130} rx={8} fill="#c4161c" stroke={INK} strokeWidth={4} /></g>
        <Latin x={0} y={-118} s={30} fill="#5dff7a" o={lights}>ON</Latin>
        <Latin x={0} y={140} s={30} fill="#ff5a4a" o={1 - lights}>OFF</Latin>
      </g>
      <YearCard x={540} y={260} k={pop(t, a + 0.1)} text="ژوئیه‌ی ۲۰۲۱" s={0.7} dark />
      <rect width={W} height={H} fill="#000" opacity={0.35 * (1 - lights)} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S10 «حتی به فرمانده‌ی افغانِ پایگاه هم نگفتن؛ چند ساعت بعد فهمید.» — the Afghan commander at his desk; the clock
// runs on for hours; at «فهمید» he jumps up — the runway outside his window is empty.
const S10: React.FC = () => {
  const t = useT();
  const hrs = lin(t, ws(89), ws(92), 0, 7);
  const knew = t > ws(92);
  return (
    <Stage>
      <rect width={W} height={H} fill="#cdbf9e" />
      <rect x={0} y={1180} width={W} height={740} fill="#8a6e4a" />
      {/* the window: the empty runway at dawn */}
      <g>
        <rect x={80} y={240} width={560} height={420} fill="#f2c890" stroke={INK} strokeWidth={8} />
        <svg x={80} y={240} width={560} height={420} viewBox="0 0 560 420">
          <rect width={560} height={420} fill="#f2c890" />
          <path d="M 0 250 L 120 170 L 240 230 L 380 150 L 560 230 V 420 H 0 Z" fill="#b8a080" />
          <rect x={0} y={320} width={560} height={50} fill="#55585c" />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={20 + i * 150} y={342} width={70} height={6} fill="#e8e4d8" />)}
          <ControlTower x={470} y={330} s={0.3} />
        </svg>
        <path d="M 360 240 V 660 M 80 450 H 640" stroke={INK} strokeWidth={8} />
      </g>
      <Clock x={850} y={430} r={130} h={2 + hrs} m={(hrs * 60) % 60} />
      <Badge x={850} y={680} k={pop(t, ws(89))} text={`+${fa(Math.round(hrs))} ساعت`} s={48} bg="#111" fg="#ffcc33" />
      <At x={540} y={knew ? 1500 : 1540} h={knew ? 900 : 860}><Kohistani mood={knew ? "scared" : "neutral"} blink={blinkAt(t, 1)} /></At>
      <rect x={100} y={1360} width={880} height={50} fill="#5a3e22" stroke={INK} strokeWidth={6} />
      <rect x={130} y={1410} width={820} height={300} fill="#6a4a2a" stroke={INK} strokeWidth={6} />
      <NamePlate x={540} y={1330} k={pop(t, ws(84))} text="فرمانده‌ی بگرام" s={0.7} />
      {knew && <Txt x={760} y={900} s={160} fill="#c4161c" stroke="#fff" sw={10}>!؟</Txt>}
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S11 «اولین کسایی که رسیدن، دزدها بودن.» — before dawn, men climb over the blast walls with torches and carry
// out whatever they can
const S11: React.FC = () => {
  const t = useT();
  const a = cl(8);
  return (
    <Stage>
      <Sky top="#0e1220" bot="#2a2c3e" id="s11S" />
      <Stars n={40} o={0.6} />
      <MountainsBg y={1000} night />
      <Ground y={990} c="#24221e" />
      <Hangar x={760} y={1080} w={420} night />
      <TWalls x0={-40} x1={1120} y={1200} h={170} night />
      {[0, 1, 2].map((i) => {
        const k = lin(t, a + i * 0.3, a + 1.6 + i * 0.3, 0, 1);
        return <g key={i}><At x={140 + i * 300} y={1200 - Math.sin(k * Math.PI) * 220 + (1 - k) * 0} h={360} opacity={k > 0 ? 1 : 0}><AfghanCivilian kind={i === 1 ? "young" : "man"} seed={i} mood="neutral" blink={blinkAt(t, i)} /></At>
          {k > 0 && <path d={`M ${180 + i * 300} ${1050 - Math.sin(k * Math.PI) * 220} L ${420 + i * 300} ${1100 + Math.sin(t * 3 + i) * 60} L ${430 + i * 300} ${980 + Math.sin(t * 3 + i) * 60} Z`} fill="#fff3c0" opacity={0.18} />}</g>;
      })}
      {[0, 1, 2].map((i) => <Walker key={`w${i}`} t={t} t0={ws(97) + i * 0.2} t1={ws(97) + 3 + i * 0.2} x0={1200} x1={300 + i * 180} y0={1620} y1={1620} h0={480} h1={480} flip seed={i}><AfghanCivilian kind={i === 2 ? "young" : "man"} seed={i + 2} blink={blinkAt(t, i)} /></Walker>)}
      {[0, 1, 2].map((i) => { const k = lin(t, ws(97) + i * 0.2, ws(97) + 3 + i * 0.2, 0, 1); return k > 0 ? <Crate key={`c${i}`} x={1200 - (900 - i * 180) * k - 70} y={1460} s={0.7} label="US ARMY" /> : null; })}
      <Badge x={540} y={420} k={pop(t, ws(97))} text="دزدها!" s={70} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S12 «آمریکایی‌ها میلیون‌ها وسیله جا گذاشتن؛ از ماشین تا بطریِ آب.» — the yard of things left behind
const S12: React.FC = () => {
  const t = useT();
  const a = cl(9);
  return (
    <Stage>
      <Sky top="#9ec4e0" bot="#efe6d0" id="s12S" />
      <MountainsBg y={900} />
      <Ground y={880} c="#cbb68a" c2="#b49e72" />
      <Cam z={lerp(t, a, cl(10), 1.0, 1.06)} cy={1000}>
        {[0, 1, 2].map((i) => <Humvee key={i} x={220 + i * 330} y={1000 - (i % 2) * 20} s={0.62} gun={i !== 1} />)}
        <g opacity={pop(t, ws(105))}>{[0, 1].map((i) => <Ranger key={i} x={260 + i * 520} y={1180} s={0.85} color={i ? "#7a7a6a" : "#5f6a4a"} />)}</g>
        {Array.from({ length: 7 }, (_, i) => <Crate key={i} x={120 + i * 140} y={1300 - (i % 2) * 10} s={0.85} label={i % 2 ? "MRE" : "US ARMY"} />)}
        {Array.from({ length: 5 }, (_, i) => <g key={`wp${i}`} opacity={pop(t, ws(107) + i * 0.08)}><WaterPallet x={140 + i * 200} y={1470} s={0.8} /></g>)}
      </Cam>
      <Counter x={540} y={420} k={pop(t, ws(100))} value="میلیون‌ها" label="وسیله جا موند" />
      <Vignette o={0.3} />
    </Stage>
  );
};

// ── S13 «طالبان شهر به شهر جلو اومدن؛» — the map turns white city by city
const S13: React.FC = () => {
  const t = useT();
  const a = cl(10);
  const seq: [string, number][] = [["lashkargah", 0], ["kandahar", 0.4], ["herat", 0.8], ["kunduz", 1.2], ["mazar", 1.6], ["ghazni", 2.0], ["jalalabad", 2.3]];
  const taken: Record<string, number> = {};
  seq.forEach(([c, d]) => { taken[c] = lerp(t, a + 0.2 + d, a + 1.1 + d, 0, 0.55); });
  return (
    <Stage>
      <Cam z={lerp(t, a, cut(115), 1.45, 1.55)} cy={720} dy={-40}>
        <AfgMap taken={taken} />
        {seq.map(([c, d]) => { const [x, y] = CITIES11[c].at; const k = pop(t, a + 0.2 + d); return k > 0 ? <g key={c} transform={`translate(${x} ${y}) scale(${k})`}><path d="M 0 0 V -80" stroke="#4a4038" strokeWidth={5} /><rect x={0} y={-80} width={56} height={36} fill="#f7f6f2" stroke={INK} strokeWidth={3} /><path d="M 8 -66 h 40 M 10 -56 h 36" stroke="#111" strokeWidth={3} /><Txt x={c === "lashkargah" ? -40 : c === "kandahar" ? 40 : 0} y={c === "lashkargah" ? 70 : 40} s={30} fill={INK} stroke="#fff" sw={6}>{CITIES11[c].fa}</Txt></g> : null; })}
        <g><circle cx={CITIES11.kabul.at[0]} cy={CITIES11.kabul.at[1]} r={14} fill="#c4161c" stroke={INK} strokeWidth={4} /><Txt x={CITIES11.kabul.at[0]} y={CITIES11.kabul.at[1] - 30} s={44} stroke="#fff" sw={6}>کابل</Txt></g>
      </Cam>
      <YearCard x={540} y={1330} k={pop(t, a + 0.1)} text="تابستانِ ۲۰۲۱" s={0.75} />
      <Vignette o={0.3} />
    </Stage>
  );
};

// ── S14 «ارتشی که روی کاغذ سیصد هزار نفر بود، خیلی جاها بدونِ جنگ تسلیم شد.» — the paper army; then soldiers lay
// down their rifles and raise a white cloth
const S14: React.FC = () => {
  const t = useT();
  const a = cut(115);
  const give = fade(t, ws(125), ws(127) + 0.3);
  return (
    <Stage>
      <Sky top="#d8c4a0" bot="#efe4cc" id="s14S" />
      <MountainsBg y={1100} snow={false} />
      <Ground y={1090} c="#c4ae82" />
      {/* the report: 300,000 on paper */}
      <g transform={`translate(540 520) rotate(-3) scale(${pop(t, a + 0.1) * (1 - give * 0.25)})`} opacity={1 - give * 0.4}>
        <rect x={-300} y={-220} width={600} height={420} fill="#000" opacity={0.25} transform="translate(12 14)" />
        <rect x={-300} y={-220} width={600} height={420} fill="#f4f1ea" stroke={INK} strokeWidth={6} />
        <Txt x={0} y={-140} s={44}>ارتش افغانستان</Txt>
        <Txt x={0} y={-30} s={110} fill="#1c2f6b">{fa("300") + "٬" + fa("000")}</Txt>
        <Txt x={0} y={60} s={44}>نفر</Txt>
        {[110, 140].map((ly) => <path key={ly} d={`M -230 ${ly} H 230`} stroke="#bbb" strokeWidth={4} />)}
        <g opacity={fade(t, ws(117), ws(118))} transform="rotate(-12)"><rect x={-170} y={120} width={340} height={70} rx={10} fill="none" stroke="#c4161c" strokeWidth={6} /><Txt x={0} y={170} s={44} fill="#c4161c">روی کاغذ</Txt></g>
      </g>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <At x={240 + i * 300} y={1560} h={560}><AnaSoldier seed={i} rifle={give < 0.5} mood={give > 0.5 ? "scared" : "neutral"} blink={blinkAt(t, i)} /></At>
          {give > 0.5 && <g transform={`translate(${170 + i * 300} ${1500}) rotate(-70)`}><rect x={-60} y={-8} width={150} height={16} rx={4} fill="#1f1f22" /></g>}
        </g>
      ))}
      {give > 0.3 && <g transform={`translate(840 ${1080 - give * 40})`}><path d="M 0 0 V 260" stroke="#6a5a44" strokeWidth={8} /><path d={`M 0 0 q 40 ${Math.sin(t * 5) * 8} 90 0 v 60 q -50 ${-Math.sin(t * 5) * 8} -90 0 Z`} fill="#f7f6f2" stroke={INK} strokeWidth={3} /></g>}
      <Stamp x={540} y={860} k={fade(t, ws(127), ws(127) + 0.3)} text="تسلیم" />
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S15 «پونزدهمِ اوت، طالبان بگرام رو گرفتن و درِ زندانش رو باز کردن.» — a Taliban pickup rolls in; the prison
// gate opens and the prisoners run out
const S15: React.FC = () => {
  const t = useT();
  const a = cl(11);
  const open = fade(t, ws(138), ws(139) + 0.2);
  const car = lin(t, a, ws(134) + 0.5, 0, 1);
  return (
    <Stage>
      <Sky top="#8ab8dc" bot="#ece2c8" id="s15S" />
      <MountainsBg y={1000} />
      <Ground y={990} c="#c8b48a" c2="#b49e72" />
      <Prison x={540} y={1260} s={1.05} open={open} />
      {Array.from({ length: 6 }, (_, i) => { const k = lin(t, ws(139) + i * 0.15, ws(139) + 2 + i * 0.15, 0, 1); return k > 0 ? <At key={i} x={540 + (i % 2 ? 1 : -1) * k * (220 + i * 50)} y={1280 + k * 160} h={300 + k * 100} flip={i % 2 === 0}><AfghanCivilian kind="man" seed={i} mood="smile" blink={blinkAt(t, i)} /></At> : null; })}
      <Ranger x={-260 + car * 560} y={1450} s={0.95} flag="taliban" riders={3} t={t} />
      <YearCard x={540} y={360} k={pop(t, a + 0.1)} text="۱۵ اوت ۲۰۲۱" s={0.75} />
      <Badge x={540} y={560} k={pop(t, ws(132))} text="بگرام سقوط کرد" s={50} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S16 «همون روز رسیدن کابل؛ رئیس‌جمهور اشرف غنی، با هلیکوپتر از کشور رفت.» — Kabul; Ghani in front of the palace;
// then the Mi-17s lift off from the palace and fly away (nose first, to the right)
const S16: React.FC = () => {
  const t = useT();
  const a = cl(12);
  const hk = lin(t, ws(149) - 0.3, cl(13) + 0.3, 0, 1);
  const gk = fade(t, ws(145) - 0.1, ws(145) + 0.2) * (1 - fade(t, ws(149) - 0.2, ws(149)));
  return (
    <Stage>
      <Sky top="#7aa8cc" bot="#e8dcc0" id="s16S" />
      <Cam z={lerp(t, a, cl(13), 1.0, 1.05)} cy={1100}>
        <Kabul y={1240} />
        <Arg x={540} y={1240} s={1.0} />
        <Ground y={1240} c="#b8a07a" />
        <Ranger x={lin(t, a, ws(145), -300, 300)} y={1420} s={0.8} flag="taliban" riders={3} t={t} />
        {[0, 1].map((i) => <Mi17 key={i} x={260 + hk * 1200 - i * 260} y={1050 - hk * 560 - i * 90} s={0.62 - i * 0.1} rot={-hk * 9} t={t} />)}
      </Cam>
      <g opacity={gk}>
        <Framed x={540} y={760} w={380} k={pop(t, ws(145) - 0.1)} label="اشرف غنی" sepia={false} bg="#c8d4dc"><Ghani mood="scared" blink={blinkAt(t, 2)} /></Framed>
      </g>
      <Badge x={540} y={440} k={pop(t, ws(149))} text="فرار رئیس‌جمهور" s={54} />
      <Vignette o={0.3} />
    </Stage>
  );
};

// ── S17 «فرداش، سفارتِ روسیه ادعا کرد یه هلیکوپترِ پر از پول همراهش بوده؛ ولی غنی تکذیب کرد.» — the embassy, a claim
// bubble with a helicopter full of cash; then Ghani says no
const S17: React.FC = () => {
  const t = useT();
  const a = cl(13);
  const deny = ws(165);
  return (
    <Stage>
      <Sky top="#9ab4c8" bot="#e6e0d0" id="s17S" />
      <Ground y={1300} c="#b8ac94" />
      <g opacity={1 - fade(t, deny - 0.2, deny + 0.1)}>
        <Embassy x={540} y={1300} s={1.2} sign="سفارت روسیه" />
        <g transform={`translate(540 640) scale(${pop(t, ws(158))})`}>
          <ellipse rx={420} ry={250} fill="#fff" stroke={INK} strokeWidth={6} />
          {[[-260, 280, 30], [-200, 340, 18]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#fff" stroke={INK} strokeWidth={5} />)}
          <Mi17 x={-30} y={20} s={0.62} t={t} door={1} money={1} />
          {Array.from({ length: 6 }, (_, i) => { const k = ((t - ws(160)) * 0.8 + i / 6) % 1; return t > ws(160) ? <g key={i} transform={`translate(${70 + i * 30} ${40 + k * 180}) rotate(${k * 300 + i * 40})`} opacity={1 - k}><rect x={-20} y={-10} width={40} height={20} rx={3} fill="#9cc08a" stroke={INK} strokeWidth={2} /></g> : null; })}
          <MoneyBag x={260} y={200} s={0.6} />
        </g>
        <Badge x={540} y={300} k={pop(t, ws(156))} text="ادعا" s={64} bg="#e2a33a" fg="#111" />
        <YearCard x={540} y={1400} k={pop(t, a + 0.1)} text="۱۶ اوت" s={0.55} />
      </g>
      <g opacity={fade(t, deny - 0.2, deny + 0.1)}>
        <rect width={W} height={H} fill="#2a2a30" />
        <At x={540} y={1470} h={900}><Ghani mood="stern" talk={t > deny && t < ws(168) + 0.3 ? talkAt(t) : 0} look={Math.sin(t * 9) * (t < ws(168) + 0.4 ? 1 : 0)} blink={blinkAt(t, 2)} /></At>
        <Stamp x={540} y={500} k={fade(t, ws(167), ws(167) + 0.3)} text="تکذیب" />
      </g>
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S18 «فرودگاهِ کابل پر از جمعیت شد؛ مردم به بدنه‌ی هواپیمای آمریکایی آویزون شدن.» — the crowd on the runway; a C-17
// rolls forward (to the right) with people holding on to its side
const S18: React.FC = () => {
  const t = useT();
  const a = cl(14);
  const roll = lin(t, ws(175), cl(15) + 0.3, 0, 1);
  return (
    <Stage>
      <Sky top="#a8c4d8" bot="#efe6d2" id="s18S" />
      <MountainsBg y={960} />
      <Ground y={950} c="#b8a888" />
      <Runway y={960} />
      <C17 x={420 + roll * 500} y={1150} s={1.0} people={fade(t, ws(177), ws(180))} t={t} />
      <Crowd y={1270} rows={3} n={10} s={0.65} t={t} cheer={0.8} />
      <YearCard x={540} y={360} k={pop(t, a + 0.1)} text="فرودگاه کابل" s={0.75} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S19 «بیست‌وششمِ اوت، یه بمب‌گذارِ انتحاریِ داعش جلوی فرودگاه خودش رو منفجر کرد؛ سیزده سربازِ آمریکایی و حدودِ
// صدوهفتاد افغان جونشون رو از دست دادن.» — Abbey Gate; the blast; then a memorial with two numbers and candles
const S19: React.FC = () => {
  const t = useT();
  const a = cl(15);
  const boom = ws(192);
  const mem = ws(194) - 0.1;
  return (
    <Stage>
      <g opacity={1 - fade(t, mem - 0.2, mem)}>
        <Sky top="#d8b88a" bot="#efe0c4" id="s19S" />
        <Cam z={lerp(t, a, boom, 1.0, 1.08)} dx={shake(t, boom, 0.8, 22)} cy={1100}>
          <AirportGate x={540} y={1160} s={0.8} />
          <Ground y={1160} c="#a8987a" />
          <At x={420} y={1180} h={300}><UsSoldier seed={0} blink={blinkAt(t)} /></At>
          <At x={660} y={1180} h={300} flip><UsSoldier seed={2} blink={blinkAt(t, 2)} /></At>
          <Crowd y={1260} rows={2} n={9} s={0.7} t={t} cheer={0.3} />
          <Fireball x={540} y={1300} k={lin(t, boom, boom + 1.0, 0, 1)} s={2} />
          {t > boom + 0.3 && <Smoke x={540} y={1300} t={t} s={1.2} />}
        </Cam>
        <Flash t={t} at={boom} d={0.35} />
        <YearCard x={540} y={330} k={pop(t, a + 0.1)} text="۲۶ اوت" s={0.75} />
        <Badge x={540} y={530} k={pop(t, ws(187))} text="داعش" bg="#111" s={56} />
      </g>
      <g opacity={fade(t, mem - 0.2, mem)}>
        <rect width={W} height={H} fill="#141216" />
        {Array.from({ length: 13 }, (_, i) => <Candle key={i} x={110 + i * 72} y={1400 + (i % 2) * 30} t={t + i} s={0.9} />)}
        <Counter x={540} y={520} k={pop(t, ws(194))} value={fa(13)} label="سرباز آمریکایی" />
        <Counter x={540} y={900} k={pop(t, ws(198))} value={"~" + fa(170)} label="افغان" />
      </g>
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S20 «سی‌امِ اوت، نصفه‌شب، آخرین هواپیمای آمریکایی از کابل بلند شد.» — midnight: the clock at 11:59 and the last
// C-17 climbs away to the right, lights blinking
const S20: React.FC = () => {
  const t = useT();
  const a = cl(16);
  const k = lin(t, ws(212), cl(17) + 0.4, 0, 1);
  const lift = Math.max(0, k - 0.35) / 0.65;
  return (
    <Stage>
      <Sky top="#03050a" bot="#121a2a" id="s20S" />
      <Stars n={90} />
      <Kabul y={1180} night lit={0.7} />
      <Ground y={1180} c="#1a1a1c" />
      <Runway y={1200} night lit={1} t={t} />
      <C17 x={80 + k * 1300} y={1300 - lift * 600} s={0.66} rot={-lift * 12} night gear={lift < 0.3} lights={1} t={t} />
      <Clock x={540} y={520} r={150} h={11} m={lerp(t, a, ws(209), 55, 59)} dark />
      <YearCard x={540} y={820} k={pop(t, a + 0.1)} text="۳۰ اوت ۲۰۲۱" s={0.65} dark />
      <Badge x={540} y={1420} k={pop(t, ws(209))} text="آخرین پرواز" s={54} bg="#1c2f6b" />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S21 «آخرین سربازی که سوار شد، یه ژنرال بود؛ عکسش رو با دوربینِ دیدِ در شب گرفتن.» — the general walks to the ramp;
// the picture is taken: everything turns night-vision green and freezes into a framed photo
const S21: React.FC = () => {
  const t = useT();
  const a = cl(17);
  const snap = ws(227);
  const nvg = fade(t, snap - 0.15, snap);
  const walk = lin(t, a, snap, 0, 1);
  const g = <At x={760 - walk * 260} y={1500} h={760} flip><UsSoldier kind="general" blink={blinkAt(t, 1)} /></At>;
  return (
    <Stage filter={nvg > 0 ? `sepia(1) hue-rotate(60deg) saturate(${2 + nvg * 2}) brightness(${0.8 + nvg * 0.3})` : undefined}>
      <Sky top="#05070c" bot="#18202c" id="s21S" />
      <Stars n={60} />
      <Ground y={1180} c="#1a1a1c" />
      <C17 x={1180} y={1360} s={1.1} ramp={1} night t={t} />
      {g}
      <NamePlate x={540} y={420} k={pop(t, ws(222))} text="ژنرال کریس داناهو" s={0.8} />
      {nvg > 0 && <g>{Array.from({ length: 120 }, (_, i) => <circle key={i} cx={(i * 211 + Math.floor(t * 24) * 37) % W} cy={(i * 97 + Math.floor(t * 24) * 53) % H} r={2} fill="#fff" opacity={0.3} />)}<rect width={W} height={H} fill="none" stroke="#000" strokeWidth={140} opacity={0.5} /></g>}
      <Flash t={t} at={snap} d={0.3} />
      {nvg > 0.9 && <g><rect x={60} y={260} width={960} height={10} fill="#fff" opacity={0.5} /><Latin x={540} y={330} s={40} fill="#fff" serif>30 AUG 2021 · 23:59</Latin></g>}
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S22 «بیست سال جنگ تموم شد؛ و طالبان برگشتن سرِ جای اولشون.» — two photos side by side, 2001 and 2021: the same
// fighter under the same white flag; at «سر جای اولشون» an equals sign drops between them
const S22: React.FC = () => {
  const t = useT();
  const a = cl(18);
  const eq = pop(t, ws(240));
  const photo = (yr: string, seed: number, sepia: boolean) => (
    <svg viewBox="0 0 400 560" width={400} height={560}>
      <rect width={400} height={560} fill={sepia ? "#d8c49c" : "#9cc4e0"} />
      <path d="M 0 330 L 90 220 L 170 290 L 260 190 L 400 300 V 560 H 0 Z" fill={sepia ? "#b8a07a" : "#a8a6b4"} />
      <rect y={380} width={400} height={180} fill={sepia ? "#c4ac80" : "#c8b48a"} />
      <path d="M 300 380 V 90" stroke="#6a5a44" strokeWidth={8} />
      <g transform="translate(304 96)"><TalibanFlag w={110} pole={false} t={t} /></g>
      <g transform="translate(40 60)"><Talib seed={seed} mood="stern" height={500} blink={blinkAt(t, seed)} /></g>
      {sepia && <rect width={400} height={560} fill="#8a6a3a" opacity={0.28} />}
      <rect x={14} y={14} width={110} height={50} rx={8} fill="#111" opacity={0.75} />
      <text x={69} y={50} textAnchor="middle" fontFamily={FONT_NUM} fontSize={34} fill="#ffcc33">{yr}</text>
    </svg>
  );
  return (
    <Stage>
      <rect width={W} height={H} fill="#2a221c" />
      <ellipse cx={540} cy={900} rx={620} ry={520} fill="#4a3a2c" opacity={0.6} />
      <g transform={`translate(285 900) rotate(-4) scale(${pop(t, a + 0.1)})`}>
        <rect x={-218} y={-298} width={436} height={680} fill="#000" opacity={0.35} transform="translate(12 14)" />
        <rect x={-218} y={-298} width={436} height={680} fill="#f4f1ea" stroke={INK} strokeWidth={6} />
        <g transform="translate(-200 -280)">{photo(fa(2001), 0, true)}</g>
        <Txt x={0} y={340} s={54}>{fa(2001)}</Txt>
      </g>
      <g transform={`translate(795 900) rotate(4) scale(${pop(t, ws(235))})`}>
        <rect x={-218} y={-298} width={436} height={680} fill="#000" opacity={0.35} transform="translate(12 14)" />
        <rect x={-218} y={-298} width={436} height={680} fill="#f4f1ea" stroke={INK} strokeWidth={6} />
        <g transform="translate(-200 -280)">{photo(fa(2021), 2, false)}</g>
        <Txt x={0} y={340} s={54}>{fa(2021)}</Txt>
      </g>
      <g transform={`translate(540 880) scale(${eq})`}>
        <circle r={78} fill="#ffcc33" stroke={INK} strokeWidth={7} />
        <rect x={-40} y={-26} width={80} height={16} rx={6} fill={INK} /><rect x={-40} y={10} width={80} height={16} rx={6} fill={INK} />
      </g>
      <Txt x={540} y={430} s={64} fill="#f4efe2" o={fade(t, a, a + 0.3)}>بیست سال جنگ</Txt>
      <Badge x={540} y={1390} k={pop(t, ws(240))} text="سر جای اول" s={56} bg="#111" fg="#ffcc33" />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── outro: Raze.Dastan + subscribe (YouTube) / MajaraStory + follow (Instagram) — as in the earlier videos
const NAR_END = 243;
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
        <linearGradient id="o11Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b1524" /><stop offset="1" stopColor="#0f0c14" /></linearGradient>
        <linearGradient id="o11Btn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f58529" /><stop offset="0.5" stopColor="#dd2a7b" /><stop offset="1" stopColor="#8134af" /></linearGradient>
        <linearGradient id="o11Fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c0808" stopOpacity="0" /><stop offset="1" stopColor="#0c0808" stopOpacity="1" /></linearGradient>
        <clipPath id="o11Clip"><rect x={0} y={0} width={W} height={1320} /></clipPath>
        <clipPath id="o11Logo"><rect x={-180} y={-180} width={360} height={360} rx={44} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#o11Bg)" />
      <ellipse cx={540} cy={1000} rx={560} ry={380} fill="#2a2136" opacity={lerp(t, t0, t0 + 0.5, 0, 0.7)} />
      {yt ? (
        <g transform={`translate(540 320) scale(${pop(t, t0 + 0.05, 0.45)})`}>
          <rect x={-184} y={-184} width={368} height={368} rx={48} fill="#050505" stroke="#7a1a14" strokeWidth={6} />
          <g clipPath="url(#o11Logo)"><image href={staticFile("brand/raze-logo.png")} x={-180} y={-180} width={360} height={360} /></g>
        </g>
      ) : <g transform={`translate(540 360) scale(${pop(t, t0 + 0.05, 0.45)})`}><MajaraLogo s={0.36} /></g>}
      <text x={540} y={590} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={58} letterSpacing={1} fill="#F4EAD5" opacity={lerp(t, t0 + 0.2, t0 + 0.6, 0, 1)}>{yt ? "Raze.Dastan" : "MajaraStory"}</text>
      <g clipPath="url(#o11Clip)">
        <g opacity={op(0.45)} transform={`translate(0 ${rise(0.45)})`}><At x={225} y={1500} h={840}><Saddam variant="uniform" mood="neutral" blink={blinkAt(t, 1)} /></At></g>
        <g opacity={op(0.7)} transform={`translate(0 ${rise(0.7)})`}><At x={855} y={1500} h={840}><Bashar variant="power" mood="neutral" blink={blinkAt(t, 3)} /></At></g>
        <g opacity={op(0.6)} transform={`translate(0 ${rise(0.6)})`}><At x={540} y={1530} h={880}><Gaddafi variant="old" mood="neutral" blink={blinkAt(t, 2)} /></At></g>
        <rect x={0} y={1180} width={W} height={140} fill="url(#o11Fade)" />
      </g>
      <rect x={0} y={1320} width={W} height={600} fill="#0c0808" />
      <Txt x={540} y={1400} s={42} fill="#d8c8c0" o={lerp(t, t0 + 1.1, t0 + 1.5, 0, 1)}>داستان‌های واقعی تاریخ</Txt>
      <g transform={`translate(540 1500) scale(${pop(t, t0 + 1.4) * (press ? 0.92 : 1)})`}>
        <rect x={-200} y={-48} width={400} height={96} rx={yt ? 20 : 48} fill={done ? "#3a3445" : yt ? "#e01e1e" : "url(#o11Btn)"} />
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
  [0, SHook], [8, S1], [12, S2], [17, S3], [23, SBase], [35, S6], [45, S7], [60, S8], [66, S9], [82, S10],
  [93, S11], [99, S12], [109, S13], [115, S14], [129, S15], [141, S16], [153, S17], [169, S18], [182, S19],
  [206, S20], [216, S21], [232, S22], [NAR_END, SOut],
];
const sceneTable = (yt: boolean): [number, number, React.FC][] => SCENE_LIST.map(([i, C], k) => {
  const t0 = yt ? T0_YT : T0_IN;
  const nx = k + 1 < SCENE_LIST.length ? SCENE_LIST[k + 1][0] : -1;
  const a = i === NAR_END ? t0 : cut(i);
  const b = nx < 0 ? (yt ? V11_FRAMES_YT : V11_FRAMES) / FPS + 1 : nx === NAR_END ? t0 : cut(nx);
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
const CHUNKS_YT = mkChunks(WORDS.slice(3)), CHUNKS_IN = mkChunks(WORDS_IN.slice(3));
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

export const V11: React.FC<{ withAudio: boolean; version?: "insta" | "youtube" }> = ({ withAudio, version = "youtube" }) => {
  const yt = version === "youtube";
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {(yt ? SCENES_YT : SCENES).map(([a, b, C], i) => <Sequence key={i} from={fr(a)} durationInFrames={Math.max(1, fr(b) - fr(a))}><SceneStart.Provider value={fr(a) / FPS}><C /></SceneStart.Provider></Sequence>)}
      <Captions yt={yt} />
      {withAudio && <Audio src={staticFile(yt ? "vo11/narration-yt.mp3" : "vo11/narration-insta.mp3")} />}
    </AbsoluteFill>
  );
};
