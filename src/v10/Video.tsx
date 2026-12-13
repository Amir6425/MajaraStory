import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { Zarqawi, Powell, KingAbdullah, Adviser, Elder, Guard, Hostage } from "../characters/ZarqawiCast";
import { BinLaden, Fighter, Family } from "../characters/BinLadenCast";
import { Baghdadi, IsFlag } from "../characters/Baghdadi";
import { ExOfficer } from "../characters/BuccaCast";
import { Soldier } from "../characters/Soldier";
import { Saddam } from "../characters/Saddam";
import { Gaddafi } from "../characters/Gaddafi";
import { Bashar } from "../characters/SyriaCast";
import { Palm, Place, Moon } from "../v01/props";
import { GeoMap, geo, Tower } from "../v02/props";
import { Fireball, Money } from "../v06/props";
import { INK, MapArrow, Wire, WCDefs, Smoke, Flames, Crowd } from "../v07/props";
import { Drone, Tracers } from "../v08/props";
import { SmallMosque } from "../v09/props";
import { Airliner, F16, Bars, Camcorder, CanalHotel, Council, Hotel, JordanFlag, Mountains, NewsPage, SafeHouse, Sedan, Shrine, Stretcher, Truck, WantedZ } from "./props";
import { AUDIO_LEN_YT, LINES, WORDS_YT } from "./words-yt";
import { AUDIO_LEN, WORDS as WORDS_IN } from "./words-insta";
import { MajaraLogo } from "../v02/Video";

// Video 10 — Abu Musab al-Zarqawi. Persian narration, voice: Peyman (as in the Saddam video). 1080x1920, 30 fps.
// Times are seconds of public/vo10/narration-yt.mp3; word i starts at WORDS_YT[i][0]; LINES[k] = first word of line k.
const W = 1080, H = 1920;
const FPS = 30;
const TAIL = -0.12;
export const V10_FRAMES_YT = Math.round((AUDIO_LEN_YT + TAIL) * FPS);
export const V10_FRAMES = Math.round((AUDIO_LEN + TAIL) * FPS);
const WORDS = WORDS_YT;
const fr = (t: number) => Math.min(Math.max(V10_FRAMES, V10_FRAMES_YT), Math.round(t * FPS));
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
const dirRot = (dx: number, dy: number) => { const p = (Math.atan2(dy, dx) * 180) / Math.PI; return dx < 0 ? { flip: true, rot: p - 180 } : { flip: false, rot: p }; };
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
const Houses: React.FC<{ y: number; c: string; lit?: number; seed?: number }> = ({ y, c, lit = 0, seed = 0 }) => (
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
const Lamp: React.FC<{ x: number; y: number; on?: number }> = ({ x, y, on = 1 }) => (
  <g>
    <path d={`M ${x} ${y} V ${y - 520} Q ${x} ${y - 560} ${x + 60} ${y - 560}`} stroke="#3a3a40" strokeWidth={14} fill="none" />
    <path d={`M ${x + 40} ${y - 560} H ${x + 100} L ${x + 90} ${y - 540} H ${x + 50} Z`} fill="#2a2a30" />
    <path d={`M ${x + 70} ${y - 540} L ${x - 140} ${y} H ${x + 280} Z`} fill="#ffe7a0" opacity={0.18 * on} />
    <ellipse cx={x + 70} cy={y - 538} rx={22} ry={8} fill="#fff3c0" opacity={on} />
  </g>
);

// ── SHook «خطرناک‌ترین مرد عراق؛ کسی که رئیس القاعده‌ی عراق شد.» — Baghdad burns at night; Zarqawi steps out of the
// smoke, rifle in hand.
const SHook: React.FC = () => {
  const t = useT();
  const a = cl(0), b = cl(2);
  return (
    <Stage>
      <Cam z={lerp(t, a, b, 1.16, 1.0)} cy={1150}>
        <Sky top="#140a12" bot="#7a2a14" id="hkSky" />
        <Stars n={30} o={0.4} />
        <Tracers t={t} x0={-50} y0={700} x1={1130} y1={300} n={6} o={0.8} />
        <Smoke x={200} y={1000} t={t} s={1.2} color="#2a1a18" o={0.7} />
        <Smoke x={820} y={980} t={t + 2} s={1.4} color="#2a1a18" o={0.7} />
        <Skyline y={1120} c="#1a1012" lit={0.7} />
        <Flames x={160} y={1110} w={260} h={140} t={t} />
        <Flames x={760} y={1110} w={220} h={120} t={t + 1} />
        <Ground y={1110} c="#2a1a14" c2="#3a241a" />
        <rect x={-100} y={1110} width={W + 200} height={60} fill="#ff6a1a" opacity={0.18} />
        <g opacity={fade(t, a, a + 0.5)}>
          <At x={540} y={1500} h={1060}><Zarqawi variant="leader" mood="stern" gun blink={blinkAt(t, 1)} look={Math.sin(t * 0.8) * 0.3} /></At>
        </g>
      </Cam>
      <Vignette o={0.6} />
      <Badge x={540} y={420} k={pop(t, a + 0.1)} text="خطرناک‌ترین مرد عراق" s={70} />
      <g opacity={fade(t, ws(5) - 0.1, ws(5) + 0.2)}><Badge x={540} y={560} k={pop(t, ws(5) - 0.05)} text="رئیسِ القاعده‌ی عراق" bg="#111" fg="#ffcc33" s={56} /></g>
      <Flash t={t} at={a} d={0.3} color="#000" />
    </Stage>
  );
};

// ── S2 «اسمش احمد الخلایله بود؛ ولی دنیا اون رو با اسمِ ابومصعب الزرقاوی می‌شناسه.» — a dossier: the young man's
// photo (right) becomes the nom de guerre (left).
const S2: React.FC = () => {
  const t = useT();
  const a = cl(2), b = cl(3);
  return (
    <Stage>
      <rect width={W} height={H} fill="#3a3530" />
      {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M 0 ${i * 90} H ${W}`} stroke="#433d37" strokeWidth={2} />)}
      <Cam z={lerp(t, a, b, 1.0, 1.07)} cy={950}>
        <g transform="rotate(-3 540 950)">
          <rect x={60} y={420} width={960} height={1060} rx={14} fill="#d9b978" stroke={INK} strokeWidth={6} />
          <path d="M 60 420 h 300 l 30 -50 h 240 l 30 50" fill="#d9b978" stroke={INK} strokeWidth={6} />
          <Latin x={540} y={540} s={44} fill="#8a2a1e" ls={8}>FILE · AL-KHALAYLEH, AHMAD</Latin>
          <path d="M 120 570 H 960" stroke="#a88a50" strokeWidth={4} />
          {Array.from({ length: 5 }, (_, i) => <rect key={i} x={140} y={1240 + i * 40} width={800 - (i % 2) * 220} height={12} fill="#b0925a" />)}
        </g>
        <Framed x={760} y={900} w={300} k={pop(t, ws(10) - 0.1)} rot={4} label="احمد الخلایله"><Zarqawi variant="thug" mood="neutral" blink={blinkAt(t, 2)} /></Framed>
        <MapArrow pts={[[590, 900], [470, 900]]} k={lin(t, ws(13), ws(13) + 0.4, 0, 1)} color="#ffcc33" w={14} />
        <Framed x={310} y={900} w={300} k={pop(t, ws(19) - 0.1)} rot={-4} sepia={false} label="ابومصعب الزرقاوی" bg="#c9c0ae"><Zarqawi variant="leader" mood="stern" blink={blinkAt(t, 4)} /></Framed>
      </Cam>
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S3 «جوونیش تو شهرِ زرقای اردن، خلافکارِ محله بود؛ دعوا، مشروب و زندان.» — a Zarqa street at night, a lamp, the
// Jordanian flag; the local thug in a leather jacket; three chips pop: fight, drink, jail (bars come down).
const S3: React.FC = () => {
  const t = useT();
  const a = cl(3), b = cl(4);
  const jail = ws(33);
  return (
    <Stage>
      <Cam z={lerp(t, a, b, 1.05, 1.12)} cy={1200} dx={lerp(t, a, b, 20, -20)}>
        <Sky top="#0d1428" bot="#3a3e62" id="s3Sky" />
        <Stars n={40} o={0.6} />
        <Moon x={860} y={260} />
        <Houses y={1180} c="#8a8270" lit={0.9} />
        <g transform="translate(860 860)"><JordanFlag x={0} y={0} w={170} t={t} /></g>
        <Ground y={1180} c="#3e3a40" />
        <rect x={-100} y={1180} width={W + 200} height={40} fill="#5a5560" />
        <Lamp x={180} y={1420} />
        <At x={560} y={1470} h={940}><Zarqawi variant="thug" mood="stern" blink={blinkAt(t, 3)} look={-0.2} /></At>
        {t > jail - 0.1 && <Bars x0={250} x1={870} y0={480} y1={1480} drop={lerp(t, jail - 0.1, jail + 0.15, 0, 1)} n={7} />}
      </Cam>
      <Vignette o={0.55} />
      <g transform="translate(540 300)" opacity={fade(t, ws(25) - 0.1, ws(25) + 0.2)}>
        <rect x={-210} y={-50} width={420} height={84} rx={12} fill="#127a3a" stroke="#fff" strokeWidth={5} />
        <Txt x={0} y={14} s={48} fill="#fff">زرقا، اردن</Txt>
      </g>
      <Chip x={830} y={520} k={pop(t, ws(30) - 0.05)} label="دعوا" bg="#ffcc33">
        <path d="M 0 -70 L 18 -26 L 66 -40 L 36 0 L 70 34 L 22 30 L 10 76 L -12 34 L -60 54 L -34 10 L -72 -24 L -24 -26 Z" fill="#e2372b" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      </Chip>
      <Chip x={540} y={520} k={pop(t, ws(31) - 0.05)} label="مشروب">
        <path d="M -16 -76 H 16 V -40 Q 40 -24 40 10 V 70 H -40 V 10 Q -40 -24 -16 -40 Z" fill="#3a7a3a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <rect x={-30} y={0} width={60} height={40} fill="#f4efe2" stroke={INK} strokeWidth={3} />
      </Chip>
      <Chip x={250} y={520} k={pop(t, jail - 0.05)} label="زندان" bg="#c9c4b6">
        {[-45, -15, 15, 45].map((x) => <rect key={x} x={x - 7} y={-66} width={14} height={132} fill="#3a3c40" />)}
        <rect x={-62} y={-10} width={124} height={16} fill="#3a3c40" />
      </Chip>
    </Stage>
  );
};

// ── S4 «بعد مذهبی شد و سر از افغانستان درآورد.» — dawn at a small mosque; then a map strip: Jordan → Afghanistan (the
// plane flies right, east) and Zarqawi in a pakol among the Hindu Kush.
const S4: React.FC = () => {
  const t = useT();
  const a = cl(4), b = cl(5);
  const sw = ws(38) - 0.05;
  if (t < sw) return (
    <Stage>
      <Cam z={lerp(t, a, sw, 1.0, 1.06)} cy={1200}>
        <Sky top="#f3b27a" bot="#fde6c0" id="s4Sky" />
        <Clouds t={t} y={320} o={0.6} />
        <SmallMosque x={540} y={1180} s={1.4} />
        <Palm x={120} y={1200} s={0.9} mood="day" />
        <Ground y={1180} c="#d8c094" c2="#c8ab78" />
        <At x={780} y={1480} h={880}><Zarqawi variant="afghan" mood="neutral" blink={blinkAt(t, 1)} look={-0.4} /></At>
      </Cam>
      <Badge x={540} y={420} k={pop(t, ws(35) - 0.05)} text="مذهبی شد" bg="#1f6a3a" s={64} />
      <Vignette o={0.35} />
    </Stage>
  );
  const k = lin(t, sw, sw + 1.4, 0, 1);
  const px = 230 + 620 * k, py = 470 - Math.sin(k * Math.PI) * 120;
  const r = dirRot(620, -Math.cos(k * Math.PI) * 120 * Math.PI);
  return (
    <Stage>
      <Cam z={lerp(t, sw, b, 1.06, 1.0)} cy={1200}>
        <Sky top="#7fb0d8" bot="#e6eef2" id="s4Sky2" />
        <Mountains y={1200} />
        <Ground y={1180} c="#a08a66" c2="#8e7856" />
        <At x={540} y={1480} h={900}><Zarqawi variant="afghan" mood="stern" gun blink={blinkAt(t, 2)} /></At>
      </Cam>
      <g transform={`translate(0 ${lerp(t, sw, sw + 0.3, -300, 0)})`}>
        <rect x={60} y={300} width={960} height={300} rx={20} fill="#f1e6c8" stroke={INK} strokeWidth={6} />
        <path d="M 120 520 Q 200 400 300 470 L 330 560 L 140 570 Z" fill="#d9c49c" stroke="#8a7d5c" strokeWidth={4} />
        <path d="M 760 450 Q 860 380 960 450 L 950 560 L 780 560 Z" fill="#d9c49c" stroke="#8a7d5c" strokeWidth={4} />
        <Txt x={230} y={545} s={40} fill="#5a4a30">اردن</Txt>
        <Txt x={860} y={545} s={40} fill="#5a4a30">افغانستان</Txt>
        <path d={`M 230 470 Q 540 230 850 470`} stroke="#c4161c" strokeWidth={6} strokeDasharray="16 14" fill="none" opacity={0.8} />
        <Airliner x={px} y={py} s={0.32} rot={r.rot} flip={r.flip} />
      </g>
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S5 «برگشت اردن و پنج سال زندانی شد.» — the plane flies back west (left); then a cell: bars slam, the striped
// prisoner, tally marks on the wall and «۵ سال».
const S5: React.FC = () => {
  const t = useT();
  const a = cl(5), b = cl(6);
  const sw = ws(44) - 0.08;
  if (t < sw) {
    const k = lin(t, a, sw, 0, 1);
    return (
      <Stage>
        <Sky top="#7fb0d8" bot="#f2e6cc" id="s5Sky" />
        <Clouds t={t} y={1100} o={0.8} speed={-60} />
        <g transform="translate(330 560)"><JordanFlag x={0} y={0} w={460} t={t} pole={false} /></g>
        <Airliner x={lerp(t, a, sw, 1100, 300)} y={1300 - k * 60} s={1.2} rot={4} flip />
        <Badge x={540} y={420} k={pop(t, ws(43) - 0.1)} text="بازگشت به اردن" bg="#127a3a" s={56} />
        <Vignette o={0.3} />
      </Stage>
    );
  }
  const marks = Math.floor(lin(t, ws(45), b, 0, 22));
  return (
    <Stage>
      <Cam z={lerp(t, sw, b, 1.08, 1.0)} cy={1100}>
        <rect width={W} height={H} fill="#7a7468" />
        {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M 0 ${i * 90 + 40} H ${W}`} stroke="#6e685c" strokeWidth={3} />)}
        <rect x={700} y={380} width={160} height={120} fill="#1d2230" stroke={INK} strokeWidth={6} />
        {[730, 780, 830].map((x) => <path key={x} d={`M ${x} 380 V 500`} stroke="#3a3c40" strokeWidth={10} />)}
        {Array.from({ length: marks }, (_, i) => { const g = Math.floor(i / 5), j = i % 5; const x = 130 + g * 90 + j * 14, y = 640; return j < 4 ? <path key={i} d={`M ${x} ${y} v 80`} stroke="#2a2420" strokeWidth={6} strokeLinecap="round" /> : <path key={i} d={`M ${x - 62} ${y + 66} L ${x + 4} ${y + 14}`} stroke="#2a2420" strokeWidth={6} strokeLinecap="round" />; })}
        <rect x={-100} y={1240} width={W + 200} height={800} fill="#5a554c" />
        <At x={540} y={1480} h={940}><Zarqawi variant="prison" mood="stern" blink={blinkAt(t, 2)} /></At>
        <Bars x0={-20} x1={1100} y0={280} y1={1560} drop={lerp(t, sw, sw + 0.18, 0, 1)} n={8} />
      </Cam>
      <g transform={`translate(${shake(t, sw + 0.18, 0.4, 10)} 0)`}><Counter x={540} y={420} k={pop(t, ws(45) - 0.05)} value="۵ سال" label="زندان" /></g>
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S6 «تو زندان، رئیسِ زندونی‌ها شد؛ حتی نگهبان‌ها ازش حساب می‌بردن.» — the yard: walls, wire, a tower; prisoners
// gather behind him; the guard on the right backs off.
const S6: React.FC = () => {
  const t = useT();
  const a = cl(6), b = cl(7);
  const g = ws(54);
  return (
    <Stage>
      <Cam z={lerp(t, a, b, 1.0, 1.08)} cy={1100} dx={lerp(t, g - 0.4, g + 0.6, 0, -60)}>
        <Sky top="#9ab8d0" bot="#e8e6dc" id="s6Sky" />
        <rect x={-100} y={640} width={W + 200} height={500} fill="#b8ae98" stroke={INK} strokeWidth={5} />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${i * 100} 640 V 1140`} stroke="#a89e88" strokeWidth={4} />)}
        <Wire x0={-100} x1={W + 100} y={630} />
        <Tower x={140} y={1140} s={0.9} />
        <Ground y={1130} c="#c4b494" c2="#b0a080" />
        <At x={250} y={1260} h={640}><ExOfficer who="p1" dress="prison" blink={blinkAt(t, 1)} /></At>
        <At x={420} y={1220} h={600}><ExOfficer who="p2" dress="prison" blink={blinkAt(t, 3)} /></At>
        <At x={680} y={1230} h={610}><ExOfficer who="p3" dress="prison" blink={blinkAt(t, 5)} /></At>
        <At x={470} y={1490} h={920}><Zarqawi variant="prison" mood="stern" blink={blinkAt(t, 2)} look={lerp(t, g, g + 0.4, 0, 0.6)} /></At>
        <At x={lerp(t, g, g + 0.8, 880, 960)} y={1440} h={820}><Guard mood={t > g ? "scared" : "neutral"} blink={blinkAt(t, 4)} /></At>
      </Cam>
      <Badge x={540} y={420} k={pop(t, ws(51) - 0.05)} text="رئیسِ زندونی‌ها" bg="#1d1512" fg="#ffcc33" s={62} />
      <Bubble x={820} y={640} k={pop(t, ws(55))} text="!" s={70} dir={1} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S7 «سال ۱۹۹۹، پادشاهِ جدیدِ اردن عفوِ عمومی داد؛ و خطرناک‌ترین زندانیِ اردن، آزاد شد.» — the year; King Abdullah
// signs the amnesty (stamp); the prison gate opens and Zarqawi walks out towards us.
const S7: React.FC = () => {
  const t = useT();
  const a = cl(7), b = cl(8);
  const k1 = ws(67) - 0.08, k2 = ws(73) - 0.05;
  if (t < k1) return (
    <Stage>
      <rect width={W} height={H} fill="#1a1d26" />
      <g transform="translate(540 900)"><JordanFlag x={-300} y={-330} w={600} t={t} pole={false} /></g>
      <rect width={W} height={H} fill="#000" opacity={0.35} />
      <YearCard x={540} y={1100} k={pop(t, a)} text="۱۹۹۹" s={1.5} />
      <Vignette o={0.5} />
    </Stage>
  );
  if (t < k2) return (
    <Stage>
      <Cam z={lerp(t, k1, k2, 1.0, 1.08)} cy={1000}>
        <rect width={W} height={H} fill="#5a3a2a" />
        <rect x={80} y={300} width={920} height={900} fill="#6e4a34" stroke={INK} strokeWidth={5} />
        <g transform="translate(760 430)"><JordanFlag x={0} y={0} w={200} t={t} /></g>
        <At x={540} y={1420} h={960}><KingAbdullah mood="neutral" blink={blinkAt(t, 1)} /></At>
        <rect x={-50} y={1180} width={W + 100} height={120} fill="#7a4a2a" stroke={INK} strokeWidth={6} />
        <rect x={-50} y={1300} width={W + 100} height={700} fill="#4a2e1c" />
        <g transform="translate(540 1220) rotate(-3)">
          <rect x={-200} y={-60} width={400} height={110} fill="#f4efe2" stroke={INK} strokeWidth={4} />
          <Txt x={0} y={-8} s={30}>عفو عمومی</Txt>
          <path d={`M -120 30 q 30 -20 60 0 t 60 0 t 60 0`} stroke="#1d2b5a" strokeWidth={4} fill="none" strokeDasharray={200} strokeDashoffset={200 * (1 - lin(t, ws(70), ws(71) + 0.3, 0, 1))} />
        </g>
      </Cam>
      <NamePlate x={540} y={330} k={pop(t, k1 + 0.05)} text="پادشاهِ جدیدِ اردن" s={0.9} />
      <Stamp x={540} y={640} k={lin(t, ws(70), ws(70) + 0.2, 0, 1)} text="عفو عمومی" s={80} />
      <Vignette o={0.4} />
    </Stage>
  );
  const open = lerp(t, k2, k2 + 0.8, 0, 1);
  return (
    <Stage>
      <Cam z={lerp(t, k2, b, 1.0, 1.1)} cy={1150}>
        <Sky top="#8fb4d4" bot="#f0e8d8" id="s7Sky" />
        <rect x={-100} y={560} width={W + 200} height={660} fill="#b8ae98" stroke={INK} strokeWidth={5} />
        <Wire x0={-100} x1={W + 100} y={552} />
        <rect x={290} y={640} width={500} height={580} fill="#2a2620" />
        <Ground y={1210} c="#cdb990" c2="#b8a37a" />
        <Walker t={t} t0={k2 + 0.3} t1={b} x0={540} y0={1230} y1={1500} h0={520} h1={960} seed={2}><Zarqawi variant="afghan" mood="neutral" blink={blinkAt(t, 3)} /></Walker>
        <rect x={290 - open * 250} y={640} width={250} height={580} fill="#5a6068" stroke={INK} strokeWidth={6} />
        <rect x={540 + open * 250} y={640} width={250} height={580} fill="#5a6068" stroke={INK} strokeWidth={6} />
        <rect x={270} y={600} width={540} height={50} fill="#4a4e54" stroke={INK} strokeWidth={5} />
      </Cam>
      <Badge x={540} y={400} k={pop(t, ws(74) - 0.05)} text="خطرناک‌ترین زندانیِ اردن" bg="#1d1512" fg="#fff" s={50} />
      <Badge x={540} y={540} k={pop(t, ws(77) - 0.05)} text="آزاد شد" bg="#1f8a4c" s={66} rot={-4} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S8 «سال ۲۰۰۳، وزیرِ خارجه‌ی آمریکا تو سازمانِ ملل اسمش رو آورد؛ و یک‌شبه معروف شد.» — the Security Council; Powell
// at the table holds up the vial; the screen shows Zarqawi's photo; then TVs and front pages everywhere.
const S8: React.FC = () => {
  const t = useT();
  const a = cl(8);
  const tv = ws(94) - 0.08;
  if (t < tv) return (
    <Stage>
      <Cam z={lerp(t, a, tv, 1.0, 1.08)} cy={1000}>
        <Council>
          <rect x={200} y={340} width={680} height={410} fill="#13233a" />
          {t < ws(90) - 0.05 ? (
            <g opacity={0.9}><circle cx={540} cy={530} r={130} fill="none" stroke="#4b92db" strokeWidth={10} /><path d="M 410 530 H 670 M 540 400 V 660" stroke="#4b92db" strokeWidth={6} /><Latin x={540} y={720} s={34} fill="#9ec4ea" ls={4}>UNITED NATIONS</Latin></g>
          ) : (
            <g opacity={fade(t, ws(90) - 0.05, ws(90) + 0.2)}>
              <rect x={390} y={360} width={300} height={300} fill="#c9b48a" />
              <Crop x={390} y={360} w={300} h={300}><Zarqawi variant="afghan" mood="stern" /></Crop>
              <Latin x={540} y={720} s={44} fill="#ffcc33" ls={3}>ABU MUSAB AL-ZARQAWI</Latin>
            </g>
          )}
        </Council>
        <At x={540} y={1500} h={900}><Powell vial={t > ws(84)} mood="stern" talk={talkAt(t) * 0.6} blink={blinkAt(t, 2)} /></At>
      </Cam>
      <YearCard x={540} y={260} k={pop(t, a)} text="۲۰۰۳" s={0.8} dark />
      <NamePlate x={540} y={1340} k={pop(t, ws(84) - 0.05)} text="وزیرِ خارجه‌ی آمریکا" s={0.8} />
      <Badge x={540} y={880} k={pop(t, ws(88) - 0.05) * (t < ws(90) - 0.1 ? 1 : 0)} text="سازمانِ ملل" bg="#2f6fb5" s={52} />
      <Vignette o={0.4} />
    </Stage>
  );
  const sp = [[260, 560, -6, 0], [800, 640, 5, 0.15], [540, 1050, -2, 0.3]] as const;
  return (
    <Stage>
      <rect width={W} height={H} fill="#22202a" />
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${540} 900 L ${540 + Math.cos(i * 0.63 + t * 0.3) * 1600} ${900 + Math.sin(i * 0.63 + t * 0.3) * 1600}`} stroke="#2e2a38" strokeWidth={90} />)}
      {sp.map(([x, y, r, d], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${pop(t, tv + d) * 0.9})`}>
          <rect x={-230} y={-170} width={460} height={340} rx={24} fill="#2a2a2e" stroke={INK} strokeWidth={6} />
          <rect x={-205} y={-145} width={410} height={290} fill="#c9b48a" />
          <Crop x={-205} y={-145} w={410} h={290}><Zarqawi variant="afghan" mood="stern" blink={blinkAt(t, i)} /></Crop>
          <rect x={-205} y={95} width={410} height={50} fill="#c4161c" />
          <Latin x={0} y={132} s={30} fill="#fff" ls={2}>{["BREAKING NEWS", "ZARQAWI", "AL-ZARQAWI"][i]}</Latin>
        </g>
      ))}
      <Badge x={540} y={1360} k={pop(t, ws(95) - 0.05)} text="یک‌شبه معروف شد" bg="#ffcc33" fg={INK} s={62} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S9 «آمریکا به عراق حمله کرد؛ و زرقاوی منتظرش بود.» — the map: arrows and jets go north from Kuwait to Baghdad; the
// map darkens and Zarqawi waits in the shadows.
const S9: React.FC = () => {
  const t = useT();
  const a = cl(9), b = cl(10);
  const [kx, ky] = geo(29.6, 47.6), [bx, by] = geo(33.3, 44.4), [kx2, ky2] = geo(29.3, 46.4);
  const k = lin(t, ws(100) - 0.2, ws(103), 0, 1);
  const z = ws(103) - 0.1;
  const jet = (k0: number, x0: number, y0: number, x1: number, y1: number) => {
    const kk = Math.min(1, Math.max(0, k0));
    const r = dirRot(x1 - x0, y1 - y0);
    return kk > 0 && kk < 1 ? <F16 x={x0 + (x1 - x0) * kk} y={y0 + (y1 - y0) * kk} s={0.5} rot={r.rot} flip={r.flip} t={t} /> : null;
  };
  return (
    <Stage>
      <Cam z={lerp(t, a, b, 1.05, 1.18)} cx={bx} cy={by + 120}>
        <GeoMap />
        <MapArrow pts={[[kx, ky], [kx - 120, ky - 200], [bx + 40, by + 40]]} k={k} w={14} />
        <MapArrow pts={[[kx2, ky2], [kx2 - 200, ky2 - 150], [bx - 30, by + 50]]} k={k * 0.95} w={14} />
        {jet(lin(t, a + 0.1, a + 1.8, 0, 1), kx + 40, ky + 40, bx, by)}
        {jet(lin(t, a + 0.5, a + 2.2, 0, 1), kx2 + 60, ky2 + 80, bx + 60, by - 40)}
        <circle cx={bx} cy={by} r={30 + 18 * Math.abs(Math.sin(t * 6))} fill="#e2372b" opacity={0.35 * k} />
      </Cam>
      <rect width={W} height={H} fill="#000" opacity={lerp(t, z, z + 0.5, 0, 0.72)} />
      <g opacity={lerp(t, z, z + 0.6, 0, 1)}>
        <At x={lerp(t, z, b, 620, 560)} y={1500} h={1000}><Zarqawi variant="leader" mood="stern" gun blink={blinkAt(t, 2)} look={-0.3} /></At>
      </g>
      <Badge x={540} y={420} k={pop(t, ws(97) - 0.05)} text="حمله‌ی آمریکا به عراق" bg="#1d2b4a" s={54} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S10 «دفترِ سازمانِ ملل تو بغداد رو با یه کامیونِ بمب‌گذاری‌شده منفجر کرد.» — the Canal Hotel with its UN sign; a
// cement truck drives in from the left (facing right) and explodes.
const S10: React.FC = () => {
  const t = useT();
  const a = cl(10), b = cl(11);
  const boom = ws(116) - 0.05;
  const tx = lerp(t, ws(113) - 0.2, boom, -320, 700);
  return (
    <Stage>
      <g transform={`translate(${shake(t, boom, 0.8, 22)} ${shake(t + 0.3, boom, 0.8, 14)})`}>
        <Cam z={lerp(t, a, b, 1.0, 1.08)} cy={1200}>
          <Sky top="#8fbbe0" bot="#f2e6cc" id="s10Sky" />
          <Palm x={60} y={1290} s={1} mood="day" />
          <Palm x={1020} y={1290} s={0.9} mood="day" lean={-5} />
          <CanalHotel x={560} y={1300} s={0.85} t={t} ruin={lerp(t, boom + 0.1, boom + 0.7, 0, 1)} />
          <Ground y={1290} c="#cdb990" c2="#b8a37a" />
          <rect x={-100} y={1350} width={W + 200} height={130} fill="#6a6660" />
          <path d="M -100 1415 H 1180" stroke="#e8e2d0" strokeWidth={6} strokeDasharray="40 40" />
          {t < boom + 0.1 && <Truck x={tx} y={1440} s={0.8} t={t} />}
          {t > boom && <Smoke x={760} y={1000} t={t} s={1.1} color="#3a3230" o={0.75} />}
          <Fireball x={720} y={1250} k={lin(t, boom, boom + 0.75, 0, 1)} s={1.7} />
        </Cam>
      </g>
      <Flash t={t} at={boom} d={0.35} />
      <Badge x={540} y={420} k={pop(t, ws(110) - 0.1)} text="دفتر سازمان ملل، بغداد" bg="#2f6fb5" s={54} />
      <Txt x={540} y={540} s={40} fill="#fff" stroke="#000" sw={8} o={fade(t, ws(110), ws(110) + 0.3)}>اوت ۲۰۰۳</Txt>
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S11 «ده روز بعد، جلوی حرمِ امام علی تو نجف، یه ماشینِ بمب‌گذاری‌شده منفجر کرد؛ بیش از هشتاد نفر کشته شدن.» —
// «۱۰ روز بعد»; the golden dome and minarets, worshippers outside; a car stops in the street in front and explodes
// outside the shrine (the shrine itself stands); «بیش از ۸۰ کشته».
const S11: React.FC = () => {
  const t = useT();
  const b = cl(12);
  const sw = cut(120);
  const boom = ws(130) - 0.05;
  const cx = lerp(t, ws(127) - 0.3, ws(129) + 0.2, -260, 330);
  return (
    <Stage>
      <g transform={`translate(${shake(t, boom, 0.8, 20)} ${shake(t + 0.4, boom, 0.8, 12)})`}>
        <Cam z={lerp(t, sw, b, 1.0, 1.1)} cy={1150}>
          <Sky top="#e9a35e" bot="#fbe2b8" id="s11Sky" />
          <Shrine x={600} y={1240} s={0.72} glow={1} />
          <Ground y={1230} c="#d8c8a4" c2="#c8b48c" />
          <Crowd y={1300} rows={2} n={11} s={0.55} t={t} x0={-30} x1={W + 30} />
          <rect x={-100} y={1360} width={W + 200} height={140} fill="#6a6660" />
          {t < boom + 0.1 && <Sedan x={cx} y={1460} s={0.75} t={cx < 330 ? t : 0} color="#d8d2c2" />}
          {t > boom && <Smoke x={330} y={1380} t={t} s={1.4} color="#3a3230" o={0.85} />}
          <Fireball x={330} y={1360} k={lin(t, boom, boom + 1.2, 0, 1)} s={2} />
        </Cam>
      </g>
      <Flash t={t} at={boom} d={0.35} />
      <g opacity={1 - fade(t, ws(122) - 0.1, ws(122) + 0.1)}><YearCard x={540} y={420} k={pop(t, sw)} text="۱۰ روز بعد" s={0.8} dark /></g>
      <Badge x={540} y={420} k={pop(t, ws(122) - 0.05)} text="حرم امام علی، نجف" bg="#1f6a3a" s={56} />
      <Counter x={540} y={700} k={pop(t, ws(134) - 0.05)} value="+۸۰" label="فوت" />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S12 «یه گروگانِ آمریکایی رو با لباسِ نارنجی جلوی دوربین سر برید؛ همون لباسی که بعدها داعش معروفش کرد.» — a dark
// room, a camcorder, masked men behind the kneeling hostage in orange; we push into the viewfinder and cut to black
// (nothing shown); then the orange jumpsuit alone under a lamp — «داعش».
const S12: React.FC = () => {
  const t = useT();
  const b = cl(13);
  const zoom = ws(146) - 0.1, blk = ws(147) - 0.05, suit = ws(149) - 0.08;
  if (t < blk) return (
    <Stage>
      <Cam z={lerp(t, zoom, blk, 1.0, 1.6)} cx={540} cy={1000}>
        <rect width={W} height={H} fill="#16141a" />
        <rect x={140} y={360} width={800} height={760} fill="#24222a" />
        <path d="M 540 300 L 300 1300 H 780 Z" fill="#fff4c8" opacity={0.06} />
        <At x={320} y={1280} h={820}><Fighter mask seed={1} rifle /></At>
        <At x={540} y={1260} h={800}><Fighter mask seed={2} rifle={false} /></At>
        <At x={760} y={1280} h={820}><Fighter mask seed={3} rifle /></At>
        <At x={540} y={1420} h={760}><Hostage kneel blink={blinkAt(t, 1)} /></At>
        <rect x={-100} y={1400} width={W + 200} height={700} fill="#1d1b20" />
        <Camcorder x={140} y={1520} s={1.3} t={t} />
      </Cam>
      <g opacity={fade(t, zoom, zoom + 0.2)}>
        {[[90, 300, 1, 1], [990, 300, -1, 1], [90, 1440, 1, -1], [990, 1440, -1, -1]].map(([x, y, sx, sy], i) => <path key={i} d={`M ${x} ${y + 80 * sy} V ${y} H ${x + 80 * sx}`} stroke="#fff" strokeWidth={8} fill="none" />)}
        <circle cx={150} cy={380} r={18} fill="#e2372b" opacity={Math.sin(t * 8) > 0 ? 1 : 0.2} />
        <Latin x={185} y={393} s={38} fill="#fff" anchor="start">REC</Latin>
      </g>
      <Badge x={540} y={420} k={pop(t, ws(139) - 0.05) * (1 - fade(t, zoom, zoom + 0.15))} text="گروگانِ آمریکایی" bg="#d9661c" s={56} />
      <Vignette o={0.6} />
    </Stage>
  );
  if (t < suit) return (
    <Stage>
      <rect width={W} height={H} fill="#000" />
      <circle cx={480} cy={880} r={16} fill="#e2372b" opacity={Math.sin(t * 8) > 0 ? 0.9 : 0.15} />
      <Latin x={510} y={893} s={36} fill="#777" anchor="start">REC</Latin>
    </Stage>
  );
  return (
    <Stage>
      <Cam z={lerp(t, suit, b, 1.0, 1.08)} cy={900}>
        <rect width={W} height={H} fill="#121014" />
        <path d="M 540 120 L 260 1400 H 820 Z" fill="#fff4c8" opacity={0.08} />
        <path d="M 540 200 V 380" stroke="#555" strokeWidth={6} />
        <path d="M 440 420 Q 540 370 640 420" stroke="#888" strokeWidth={10} fill="none" />
        <g transform="translate(540 420)">
          <path d="M -150 20 L -260 120 L -230 520 L -150 520 L -150 1000 L -20 1000 L 0 640 L 20 1000 L 150 1000 L 150 520 L 230 520 L 260 120 L 150 20 L 50 0 L 0 60 L -50 0 Z" fill="#ef7a1e" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          <path d="M -50 0 L 0 60 L 50 0 M 0 60 V 520 M -150 520 H 150" stroke="#b85a10" strokeWidth={5} fill="none" />
          <path d="M -120 160 C -100 300 -110 400 -120 500 M 120 160 C 100 300 110 400 120 500" stroke="#d8681a" strokeWidth={6} fill="none" />
        </g>
      </Cam>
      <Badge x={540} y={250} k={pop(t, suit + 0.05)} text="لباسِ نارنجی" bg="#ef7a1e" s={56} />
      <Stamp x={540} y={1050} k={lin(t, ws(153) - 0.05, ws(153) + 0.15, 0, 1)} text="داعش" s={110} color="#111" rot={-8} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S13 «بهش می‌گفتن «شیخِ سربرها».» — a dark red sunburst, a big stern portrait, the nickname stamped.
const S13: React.FC = () => {
  const t = useT();
  const a = cl(13), b = cl(14);
  return (
    <Stage>
      <rect width={W} height={H} fill="#3a0a0c" />
      <g transform={`rotate(${t * 6} 540 900)`}>{Array.from({ length: 16 }, (_, i) => <path key={i} d={`M 540 900 L ${540 + Math.cos(i * 0.3927) * 1800} ${900 + Math.sin(i * 0.3927) * 1800} L ${540 + Math.cos(i * 0.3927 + 0.18) * 1800} ${900 + Math.sin(i * 0.3927 + 0.18) * 1800} Z`} fill="#4e1012" />)}</g>
      <Cam z={lerp(t, a, b, 1.0, 1.1)} cy={900}>
        <At x={540} y={1900} h={1700}><Zarqawi variant="leader" mood="stern" blink={blinkAt(t, 2)} /></At>
      </Cam>
      <Stamp x={540} y={500} k={lin(t, ws(158) - 0.1, ws(158) + 0.12, 0, 1)} text="شیخِ سربُرها" s={96} color="#ffcc33" rot={-6} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S14 «با بن لادن بیعت کرد و رئیسِ القاعده‌ی عراق شد.» — two portraits: bin Laden (left) and Zarqawi (right); a letter
// flies from Zarqawi to bin Laden «بیعت»; then the badge.
const S14: React.FC = () => {
  const t = useT();
  const a = cl(14), b = cl(15);
  const lk = lin(t, ws(163) - 0.15, ws(164) + 0.2, 0, 1);
  return (
    <Stage>
      <rect width={W} height={H} fill="#2a2620" />
      {Array.from({ length: 9 }, (_, i) => <ellipse key={i} cx={(i * 260) % 1180} cy={300 + (i * 310) % 1300} rx={220} ry={130} fill="#332e26" />)}
      <Cam z={lerp(t, a, b, 1.0, 1.06)} cy={950}>
        <Framed x={290} y={900} w={330} k={pop(t, ws(161) - 0.1)} rot={-3} label="بن لادن" bg="#b8a888"><BinLaden variant="leader" mood="neutral" blink={blinkAt(t, 1)} /></Framed>
        <Framed x={790} y={900} w={330} k={pop(t, a)} rot={3} label="زرقاوی" sepia={false} bg="#c9c0ae"><Zarqawi variant="leader" mood="stern" blink={blinkAt(t, 3)} /></Framed>
        {lk > 0 && lk < 1 && (
          <g transform={`translate(${lerp(t, ws(163) - 0.15, ws(164) + 0.2, 720, 360)} ${700 - Math.sin(lk * Math.PI) * 220}) rotate(${-8 + lk * 16})`}>
            <rect x={-70} y={-48} width={140} height={96} fill="#f4efe2" stroke={INK} strokeWidth={4} />
            <path d="M -70 -48 L 0 10 L 70 -48" stroke={INK} strokeWidth={4} fill="none" />
          </g>
        )}
      </Cam>
      <Badge x={540} y={440} k={pop(t, ws(163) - 0.05)} text="بیعت" bg="#1d1512" fg="#ffcc33" s={70} />
      <Badge x={790} y={1380} k={pop(t, ws(166) - 0.05)} text="رئیس القاعده‌ی عراق" bg="#c4161c" s={44} rot={-3} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S15 «نوامبرِ ۲۰۰۵، تو امّان سه هتل رو منفجر کرد؛ بیشترِ کشته‌ها مهمونای یه عروسی بودن.» — Amman at night, three
// hotels light up one by one and explode; then the wedding hall: lights, garlands — the lights go out.
const S15: React.FC = () => {
  const t = useT();
  const a = cl(15), b = cl(16);
  const sw = ws(182) - 0.08;
  const HT = [[230, 540, "RADISSON SAS", "#4a5468"], [560, 700, "GRAND HYATT", "#54506a"], [880, 500, "DAYS INN", "#5a5a60"]] as const;
  if (t < sw) return (
    <Stage>
      <g transform={`translate(${shake(t, ws(180), 1.0, 16)} 0)`}>
        <Cam z={lerp(t, a, sw, 1.0, 1.08)} cy={1100}>
          <Sky top="#0b1024" bot="#2a3460" id="s15Sky" />
          <Stars n={50} o={0.7} />
          <path d="M -100 1150 Q 200 860 520 980 Q 800 880 1180 1000 V 1400 H -100 Z" fill="#1d2440" />
          <Houses y={1300} c="#2a3050" lit={0.5} seed={3} />
          {HT.map(([x, h, n, c], i) => <Hotel key={i} x={x} y={1320} w={260} h={h} c={c} name={n} hi={pop(t, ws(177) + i * 0.15) * (t < ws(180) ? 1 : 0)} lit={t > ws(180) + i * 0.2 + 0.2 ? 0.4 : 1} />)}
          <Ground y={1310} c="#1d1f2a" />
          {HT.map(([x], i) => <Fireball key={`f${i}`} x={x} y={1250} k={lin(t, ws(180) + i * 0.2, ws(180) + i * 0.2 + 1.1, 0, 1)} s={1.3} />)}
        </Cam>
      </g>
      <Flash t={t} at={ws(180)} d={0.3} />
      <Badge x={540} y={400} k={pop(t, a)} text="امّان، نوامبر ۲۰۰۵" bg="#127a3a" s={56} />
      <Vignette o={0.45} />
    </Stage>
  );
  const dark = lerp(t, ws(186), ws(186) + 0.5, 0, 0.85);
  return (
    <Stage>
      <Cam z={lerp(t, sw, b, 1.0, 1.08)} cy={1000}>
        <rect width={W} height={H} fill="#5a2a3a" />
        <rect x={0} y={1100} width={W} height={900} fill="#3a1c26" />
        {Array.from({ length: 5 }, (_, r) => <path key={r} d={`M -50 ${260 + r * 40} Q 540 ${420 + r * 40} 1130 ${260 + r * 40}`} stroke="#f4e3b0" strokeWidth={3} fill="none" opacity={0.6} />)}
        {Array.from({ length: 28 }, (_, i) => <circle key={i} cx={20 + i * 38} cy={300 + Math.sin((i / 27) * Math.PI) * 150 + (i % 3) * 6} r={9} fill="#ffe08a" opacity={0.9} />)}
        {[200, 540, 880].map((x) => <g key={x}><path d={`M ${x} 200 V 360`} stroke="#c9a85a" strokeWidth={4} /><circle cx={x} cy={400} r={46} fill="#fff1c0" stroke="#c9a85a" strokeWidth={6} /></g>)}
        <rect x={310} y={640} width={460} height={360} rx={30} fill="#f4e3d0" stroke="#c9a85a" strokeWidth={8} />
        <path d="M 470 820 C 470 760 540 760 540 800 C 540 760 610 760 610 820 C 610 870 540 900 540 930 C 540 900 470 870 470 820 Z" fill="#d84a5a" />
        {Array.from({ length: 7 }, (_, i) => (
          <g key={i} transform={`translate(${80 + i * 155} 1260)`}>
            <ellipse cx={0} cy={0} rx={70} ry={20} fill="#f4efe2" stroke={INK} strokeWidth={3} />
            <path d="M -40 0 V 120 M 40 0 V 120" stroke="#c9a85a" strokeWidth={6} />
            <path d="M -10 -20 V -70 M 10 -20 V -60" stroke="#f4efe2" strokeWidth={6} />
            <circle cx={0} cy={-80} r={12} fill="#ff8aa0" />
          </g>
        ))}
      </Cam>
      <rect width={W} height={H} fill="#000" opacity={dark} />
      <Badge x={540} y={420} k={pop(t, ws(184) - 0.05)} text="مراسمِ عروسی" bg="#d84a5a" s={60} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S16 «اون‌قدر وحشی بود که چند روز بعد، خانواده‌ی خودش تو روزنامه اعلام کردن که دیگه اون رو نمی‌شناسن.» — a
// living room in Zarqa: the elder of the family with the paper; the notice pops up; his photo is torn out.
const S16: React.FC = () => {
  const t = useT();
  const a = cl(16), b = cl(17);
  const sw = ws(195) - 0.08;
  if (t < sw) return (
    <Stage>
      <rect width={W} height={H} fill="#1a0c0c" />
      <Cam z={lerp(t, a, sw, 1.1, 1.0)} cy={900}>
        <At x={540} y={1500} h={1060}><Zarqawi variant="leader" mood="stern" gun blink={blinkAt(t, 1)} /></At>
      </Cam>
      <rect width={W} height={H} fill="#7a0a0a" opacity={0.25} />
      <Badge x={540} y={420} k={pop(t, ws(189) - 0.05)} text="وحشی" bg="#c4161c" s={80} />
      <Txt x={540} y={600} s={46} fill="#fff" stroke="#000" sw={8} o={fade(t, ws(192), ws(192) + 0.3)}>چند روز بعد</Txt>
      <Vignette o={0.6} />
    </Stage>
  );
  const pk = pop(t, ws(198) - 0.1, 0.4);
  return (
    <Stage>
      <Cam z={lerp(t, sw, b, 1.0, 1.06)} cy={1100}>
        <rect width={W} height={H} fill="#d8c8a8" />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${i * 100} 0 V 1200`} stroke="#ccbc98" strokeWidth={30} />)}
        <rect x={380} y={420} width={320} height={260} fill="#9cc4dc" stroke="#6e5434" strokeWidth={16} />
        <path d="M 540 420 V 680 M 380 550 H 700" stroke="#6e5434" strokeWidth={10} />
        <rect x={-100} y={1150} width={W + 200} height={900} fill="#9a6a44" />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M -100 ${1180 + i * 60} H 1180`} stroke="#8a5c38" strokeWidth={4} />)}
        <At x={230} y={1430} h={780}><Family kind="mother" seed={1} blink={blinkAt(t, 2)} /></At>
        <At x={860} y={1430} h={760}><Family kind="sib" seed={2} blink={blinkAt(t, 4)} /></At>
        <At x={540} y={1490} h={780}><Elder paper mood="stern" blink={blinkAt(t, 3)} /></At>
      </Cam>
      {pk > 0 && (
        <g transform={`translate(540 ${560 - (1 - pk) * 200}) scale(${0.5 * pk})`}>
          <NewsPage x={0} y={0} head="ما او را نمی‌شناسیم" sub="خانواده‌ی الخلایله">
            <rect x={-110} y={-20} width={220} height={260} fill="#c9b48a" stroke={INK} strokeWidth={4} />
            <Crop x={-110} y={-20} w={220} h={260}><Zarqawi variant="leader" mood="stern" /></Crop>
            <path d={`M -130 -40 L ${-130 + 260 * lin(t, ws(203), ws(205), 0, 1)} ${-40 + 300 * lin(t, ws(203), ws(205), 0, 1)}`} stroke="#c4161c" strokeWidth={18} strokeLinecap="round" />
            <path d={`M 130 -40 L ${130 - 260 * lin(t, ws(204), ws(205) + 0.3, 0, 1)} ${-40 + 300 * lin(t, ws(204), ws(205) + 0.3, 0, 1)}`} stroke="#c4161c" strokeWidth={18} strokeLinecap="round" />
          </NewsPage>
        </g>
      )}
      <Badge x={540} y={1380} k={pop(t, sw)} text="خانواده‌ی خودش" bg="#1d2b4a" s={54} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S17 «آمریکا بیست‌وپنج میلیون دلار جایزه برای سرش گذاشت؛» — the Rewards for Justice poster, $25,000,000; money stacks.
const S17: React.FC = () => {
  const t = useT();
  const a = cl(17), b = cl(18);
  return (
    <Stage>
      <rect width={W} height={H} fill="#2a2a30" />
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M 0 ${i * 200} H ${W}`} stroke="#323238" strokeWidth={80} />)}
      <Cam z={lerp(t, a, b, 1.0, 1.08)} cy={900}>
        <WantedZ x={540} y={880} s={pop(t, a) * 1.18} rot={-2} reward={pop(t, ws(207) - 0.05, 0.45)}><Zarqawi variant="leader" mood="stern" blink={blinkAt(t, 1)} /></WantedZ>
        {Array.from({ length: 6 }, (_, i) => { const s0 = ws(210) - 0.1 + i * 0.1; const k = pop(t, s0, 0.3); return k > 0 ? <g key={i} transform={`translate(${130 + i * 164} 1480) scale(${k}) translate(${-130 - i * 164} -1480)`}><Money x={130 + i * 164} y={1480} s={1.0} n={4 + (i % 3)} /></g> : null; })}
      </Cam>
      <Badge x={540} y={1370} k={pop(t, ws(210) - 0.05)} text="جایزه برای سرش" bg="#1f8a4c" s={58} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S18 «ژوئن ۲۰۰۶، مأمورها مشاورِ مذهبیش رو تعقیب کردن؛ تا یه خونه نزدیکِ بعقوبه.» — a night road through palm groves:
// the adviser's car drives right, a drone follows (also facing right); a surveillance card; the car reaches the house.
const S18: React.FC = () => {
  const t = useT();
  const a = cl(18), b = cl(19);
  const cx = lerp(t, a + 0.3, ws(227), -260, 560);
  const card = pop(t, ws(220) - 0.1) * (1 - fade(t, ws(224), ws(224) + 0.25));
  return (
    <Stage>
      <Cam z={lerp(t, a, b, 1.0, 1.1)} cx={lerp(t, a, b, 520, 640)} cy={1150}>
        <Sky top="#070b1a" bot="#1d2650" id="s18Sky" />
        <Stars n={60} o={0.8} />
        <Moon x={200} y={300} />
        {[60, 230, 380, 900, 1060].map((x, i) => <Palm key={x} x={x} y={1240 - (i % 2) * 20} s={0.9 + (i % 3) * 0.12} mood="night" lean={(i % 2 ? -4 : 4)} />)}
        <SafeHouse x={820} y={1270} s={0.8} lit={1} />
        <Ground y={1260} c="#232a3e" c2="#2c3450" />
        <rect x={-300} y={1360} width={W + 600} height={110} fill="#2e3038" />
        <Sedan x={cx} y={1450} s={0.7} t={t} lights color="#d8d4c8" />
        <Drone x={lerp(t, a, b, 80, 700)} y={460} s={0.7} t={t} />
        <path d={`M ${lerp(t, a, b, 80, 700)} 490 L ${cx - 80} 1360 L ${cx + 80} 1360 Z`} fill="#9ef0a0" opacity={0.07} />
      </Cam>
      <YearCard x={540} y={300} k={pop(t, a)} text="ژوئن ۲۰۰۶" s={0.7} dark />
      {card > 0 && (
        <g transform={`translate(540 760) scale(${card})`}>
          <rect x={-300} y={-220} width={600} height={400} rx={12} fill="#0a140c" stroke="#5ae07a" strokeWidth={5} />
          <rect x={-280} y={-200} width={240} height={300} fill="#1d2a20" />
          <Crop x={-280} y={-200} w={240} h={300}><Adviser mood="neutral" /></Crop>
          <rect x={-280} y={-200} width={240} height={300} fill="#5ae07a" opacity={0.15} />
          <circle cx={-160} cy={-60} r={70} fill="none" stroke="#e2372b" strokeWidth={4} />
          <Txt x={130} y={-110} s={40} fill="#9ef0a0">مشاورِ مذهبی</Txt>
          <Latin x={130} y={-40} s={28} fill="#5ae07a">TARGET: TRACKING</Latin>
          <Latin x={130} y={20} s={26} fill="#5ae07a" o={Math.sin(t * 8) > 0 ? 1 : 0.3}>● LIVE</Latin>
        </g>
      )}
      <g opacity={fade(t, ws(228) - 0.1, ws(228) + 0.2)} transform="translate(820 820)">
        <path d="M 0 0 C -50 -50 -50 -110 0 -120 C 50 -110 50 -50 0 0 Z" fill="#e2372b" stroke={INK} strokeWidth={4} />
        <circle cx={0} cy={-80} r={16} fill="#fff" />
        <rect x={-150} y={-210} width={300} height={70} rx={14} fill="#111" />
        <Txt x={0} y={-160} s={40} fill="#fff">نزدیکِ بعقوبه</Txt>
      </g>
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S19 «دو تا بمبِ سنگین روی خونه افتاد؛ زرقاوی کمی بعد، روی برانکارد مرد.» — an F-16 crosses left→right and releases
// two bombs which fall forward onto the house; then dawn: soldiers by the stretcher; the portrait crossed out.
const S19: React.FC = () => {
  const t = useT();
  const b = cl(20);
  const hx = 560, hy = 1300, jy = 360, sp = 700;
  const tr = ws(232) - 0.25, tl = ws(236) - 0.05;
  const dt = tl - tr, vx = sp * 0.8, g = (2 * (hy - 160 - jy)) / (dt * dt);
  const xr = hx - vx * dt;
  const jx = xr + sp * (t - tr);
  const bomb = (d: number) => {
    const t0 = tr + d; if (t < t0 || t > tl + d * 0.5) return null;
    const u = t - t0, x = xr + sp * d + vx * u, y = jy + 30 + 0.5 * g * u * u * (dt / (dt - d * 0.5)) ** 2;
    const ang = (Math.atan2(g * u, vx) * 180) / Math.PI;
    return <g transform={`translate(${x} ${y}) rotate(${ang})`}><path d="M -40 -10 H 30 Q 46 0 30 10 H -40 Z" fill="#4a4e44" stroke={INK} strokeWidth={4} /><path d="M -40 -10 L -54 -22 M -40 10 L -54 22" stroke={INK} strokeWidth={5} /></g>;
  };
  const sw = ws(237) - 0.08;
  if (t < sw) return (
    <Stage>
      <g transform={`translate(${shake(t, tl, 0.9, 24)} ${shake(t + 0.2, tl, 0.9, 16)})`}>
        <Sky top="#05070f" bot="#1a2240" id="s19Sky" />
        <Stars n={70} o={0.8} />
        {[150, 950, 1040].map((x, i) => <Palm key={x} x={x} y={1320} s={0.9} mood="night" lean={i ? -3 : 4} />)}
        <SafeHouse x={hx} y={hy} s={0.9} lit={1} ruin={t > tl + 0.1 ? 1 : 0} />
        <Ground y={1290} c="#1d2234" />
        <F16 x={jx} y={jy} s={0.9} t={t} />
        {bomb(0)}{bomb(0.18)}
        {t > tl && <Smoke x={hx} y={hy - 60} t={t} s={1.6} color="#2a2420" o={0.85} />}
        <Fireball x={hx} y={hy - 120} k={lin(t, tl, tl + 1.3, 0, 1)} s={2.6} />
      </g>
      <Flash t={t} at={tl} d={0.4} color="#fff3c0" />
      <Badge x={540} y={460} k={pop(t, ws(232) - 0.05) * (t < tl ? 1 : 0)} text="دو بمبِ سنگین" bg="#1d1512" fg="#ffcc33" s={56} />
      <Vignette o={0.45} />
    </Stage>
  );
  return (
    <Stage>
      <Cam z={lerp(t, sw, b, 1.0, 1.08)} cy={1150}>
        <Sky top="#5a4a6a" bot="#e8a87a" id="s19Sky2" />
        <SafeHouse x={560} y={1220} s={0.9} ruin={1} />
        <Smoke x={560} y={1180} t={t} s={1.0} color="#4a4040" o={0.5} />
        <Ground y={1210} c="#8a7a64" c2="#7a6a54" />
        <At x={200} y={1400} h={780}><Soldier kind="rifleman" blink={blinkAt(t, 1)} /></At>
        <At x={880} y={1400} h={780}><Soldier kind="officer" blink={blinkAt(t, 3)} /></At>
        <Stretcher x={540} y={1430} s={1.1} />
      </Cam>
      <Framed x={540} y={620} w={240} k={pop(t, ws(241) - 0.1)} label="زرقاوی" sepia={false} bg="#c9c0ae"><Zarqawi variant="leader" mood="neutral" /></Framed>
      <g opacity={lin(t, ws(242) - 0.05, ws(242) + 0.1, 0, 1)}>
        <path d="M 400 420 L 680 820 M 680 420 L 400 820" stroke="#c4161c" strokeWidth={26} strokeLinecap="round" />
      </g>
      <YearCard x={540} y={300} k={pop(t, sw)} text="۷ ژوئن ۲۰۰۶" s={0.6} dark />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S20 «ولی گروهش نمرد؛ چند سال بعد، یه مرد دیگه اون رو با اسمِ داعش زنده کرد: ابوبکر البغدادی.» — masked fighters
// remain in the smoke; then a shadow rises and becomes al-Baghdadi with the flag.
const S20: React.FC = () => {
  const t = useT();
  const a = cl(20), b = cut(261);
  const sw = ws(246) - 0.08;
  if (t < sw) return (
    <Stage>
      <Cam z={lerp(t, a, sw, 1.0, 1.06)} cy={1100}>
        <Sky top="#1a1418" bot="#4a3a34" id="s20Sky" />
        <Smoke x={300} y={1300} t={t} s={1.5} color="#2a2420" o={0.7} />
        <Smoke x={800} y={1300} t={t + 1.5} s={1.5} color="#2a2420" o={0.7} />
        <Ground y={1250} c="#2a2420" />
        {[[200, 1330, 640, 1], [400, 1300, 600, 2], [680, 1300, 600, 3], [880, 1330, 640, 0]].map(([x, y, h, s]) => <At key={x} x={x} y={y} h={h}><Fighter mask seed={s} rifle /></At>)}
        <At x={540} y={1480} h={880}><Fighter mask seed={5} rifle fist={lerp(t, ws(245) - 0.2, ws(245) + 0.2, 0, 1)} /></At>
      </Cam>
      <Badge x={540} y={420} k={pop(t, ws(244) - 0.05)} text="گروهش نمرد" bg="#1d1512" fg="#ffcc33" s={64} />
      <Vignette o={0.55} />
    </Stage>
  );
  const rise = ws(250) - 0.1;
  const rv = lerp(t, ws(256) - 0.3, ws(256) + 0.4, 0, 1);
  return (
    <Stage>
      <Cam z={lerp(t, sw, b, 1.0, 1.1)} cy={1000}>
        <Sky top="#0e0a0c" bot="#3a1c18" id="s20Sky2" />
        <g opacity={rv} transform="translate(540 380)"><g transform="translate(-330 0)"><IsFlag w={660} t={t} pole={false} /></g></g>
        <Ground y={1300} c="#1a1210" />
        <g opacity={lerp(t, rise, rise + 0.6, 0, 1)} transform={`translate(0 ${lerp(t, rise, rise + 0.8, 120, 0)})`}>
          <g style={{ filter: `brightness(${0.05 + rv * 0.95})` }}><At x={540} y={1500} h={1000}><Baghdadi variant="caliph" mood="neutral" blink={blinkAt(t, 2)} /></At></g>
        </g>
      </Cam>
      <YearCard x={540} y={300} k={pop(t, sw) * (1 - rv)} text="چند سال بعد" s={0.7} dark />
      <Badge x={540} y={260} k={pop(t, ws(256) - 0.05)} text="داعش" bg="#111" fg="#fff" s={72} />
      <NamePlate x={540} y={1400} k={pop(t, ws(259) - 0.05)} text="ابوبکر البغدادی" s={0.9} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── outro: Raze.Dastan + subscribe (YouTube) / MajaraStory + follow (Instagram) — as in the earlier videos
const T0_YT = cut(261);
const T0_IN = Math.max(WORDS_IN[260][1] + 0.05, WORDS_IN[261][0] - 0.03);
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
        <linearGradient id="o10Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b1524" /><stop offset="1" stopColor="#0f0c14" /></linearGradient>
        <linearGradient id="o10Btn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f58529" /><stop offset="0.5" stopColor="#dd2a7b" /><stop offset="1" stopColor="#8134af" /></linearGradient>
        <linearGradient id="o10Fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c0808" stopOpacity="0" /><stop offset="1" stopColor="#0c0808" stopOpacity="1" /></linearGradient>
        <clipPath id="o10Clip"><rect x={0} y={0} width={W} height={1320} /></clipPath>
        <clipPath id="o10Logo"><rect x={-180} y={-180} width={360} height={360} rx={44} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#o10Bg)" />
      <ellipse cx={540} cy={1000} rx={560} ry={380} fill="#2a2136" opacity={lerp(t, t0, t0 + 0.5, 0, 0.7)} />
      {yt ? (
        <g transform={`translate(540 320) scale(${pop(t, t0 + 0.05, 0.45)})`}>
          <rect x={-184} y={-184} width={368} height={368} rx={48} fill="#050505" stroke="#7a1a14" strokeWidth={6} />
          <g clipPath="url(#o10Logo)"><image href={staticFile("brand/raze-logo.png")} x={-180} y={-180} width={360} height={360} /></g>
        </g>
      ) : <g transform={`translate(540 360) scale(${pop(t, t0 + 0.05, 0.45)})`}><MajaraLogo s={0.36} /></g>}
      <text x={540} y={590} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={58} letterSpacing={1} fill="#F4EAD5" opacity={lerp(t, t0 + 0.2, t0 + 0.6, 0, 1)}>{yt ? "Raze.Dastan" : "MajaraStory"}</text>
      <g clipPath="url(#o10Clip)">
        <g opacity={op(0.45)} transform={`translate(0 ${rise(0.45)})`}><At x={225} y={1500} h={840}><Saddam variant="uniform" mood="neutral" blink={blinkAt(t, 1)} /></At></g>
        <g opacity={op(0.7)} transform={`translate(0 ${rise(0.7)})`}><At x={855} y={1500} h={840}><Bashar variant="power" mood="neutral" blink={blinkAt(t, 3)} /></At></g>
        <g opacity={op(0.6)} transform={`translate(0 ${rise(0.6)})`}><At x={540} y={1530} h={880}><Gaddafi variant="old" mood="neutral" blink={blinkAt(t, 2)} /></At></g>
        <rect x={0} y={1180} width={W} height={140} fill="url(#o10Fade)" />
      </g>
      <rect x={0} y={1320} width={W} height={600} fill="#0c0808" />
      <Txt x={540} y={1400} s={42} fill="#d8c8c0" o={lerp(t, t0 + 1.1, t0 + 1.5, 0, 1)}>داستان‌های واقعی تاریخ</Txt>
      <g transform={`translate(540 1500) scale(${pop(t, t0 + 1.4) * (press ? 0.92 : 1)})`}>
        <rect x={-200} y={-48} width={400} height={96} rx={yt ? 20 : 48} fill={done ? "#3a3445" : yt ? "#e01e1e" : "url(#o10Btn)"} />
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
  [0, SHook], [9, S2], [22, S3], [34, S4], [42, S5], [49, S6], [59, S7], [79, S8], [97, S9], [106, S10],
  [120, S11], [138, S12], [156, S13], [160, S14], [170, S15], [188, S16], [206, S17], [214, S18], [230, S19],
  [243, S20], [261, SOut],
];
const sceneTable = (yt: boolean): [number, number, React.FC][] => SCENE_LIST.map(([i, C], k) => {
  const t0 = yt ? T0_YT : T0_IN;
  const nx = k + 1 < SCENE_LIST.length ? SCENE_LIST[k + 1][0] : -1;
  const a = i === 261 ? t0 : cut(i);
  const b = nx < 0 ? (yt ? V10_FRAMES_YT : V10_FRAMES) / FPS + 1 : nx === 261 ? t0 : cut(nx);
  return [a, b, i === 261 && yt ? SOutYT : C];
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
const CHUNKS_YT = mkChunks(WORDS), CHUNKS_IN = mkChunks(WORDS_IN);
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

export const V10: React.FC<{ withAudio: boolean; version?: "insta" | "youtube" }> = ({ withAudio, version = "youtube" }) => {
  const yt = version === "youtube";
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {(yt ? SCENES_YT : SCENES).map(([a, b, C], i) => <Sequence key={i} from={fr(a)} durationInFrames={Math.max(1, fr(b) - fr(a))}><SceneStart.Provider value={fr(a) / FPS}><C /></SceneStart.Provider></Sequence>)}
      <Captions yt={yt} />
      {withAudio && <Audio src={staticFile(yt ? "vo10/narration-yt.mp3" : "vo10/narration-insta.mp3")} />}
    </AbsoluteFill>
  );
};
