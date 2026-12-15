import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { Saddam } from "../characters/Saddam";
import { Gaddafi } from "../characters/Gaddafi";
import { Bashar } from "../characters/SyriaCast";
import { Hassan, Nizam, Sanjar, Fidai, Hulagu, Guard, Mongol } from "../characters/HashashinCast";
import { Place } from "../v01/props";
import { INK, WCDefs, Smoke, Flames } from "../v07/props";
import { Alamut, Bed, Bedroom, DictPage, Garden, Hall, Horse, IranMap, Khanjar, Litter, Mountains, Note, Pillow, PlacesIR, Poplar, Quilt, Throne, Trebuchet, Village, geo14 } from "./props";
import { AUDIO_LEN_YT, LINES, WORDS_YT } from "./words-yt";
import { AUDIO_LEN, WORDS as WORDS_IN } from "./words-insta";
import { MajaraLogo } from "../v02/Video";

// Video 14 — the Hashashin (Nizari Ismailis of Alamut, 1090–1256). Persian narration, voice: Peyman.
// 1080x1920, 30 fps. Times are seconds of public/vo14/narration-yt.mp3; word i starts at WORDS_YT[i][0];
// LINES[k] = first word of line k. Everything is drawn in the look of Seljuk-era Iran.
const W = 1080, H = 1920;
const FPS = 30;
const TAIL = -0.12;
export const V14_FRAMES_YT = Math.round((AUDIO_LEN_YT + TAIL) * FPS);
export const V14_FRAMES = Math.round((AUDIO_LEN + TAIL) * FPS);
const WORDS = WORDS_YT;
const fr = (t: number) => Math.min(Math.max(V14_FRAMES, V14_FRAMES_YT), Math.round(t * FPS));
const wn = (i: number) => WORDS[i][0];
// eslint-disable-next-line
export const we = (i: number) => WORDS[i][1];
const cutN = (n: number) => (n === 0 ? 0 : Math.max(WORDS[n - 1][1] + 0.05, WORDS[n][0] - 0.03));
const cl = (k: number) => cutN(LINES[k]);
const SceneStart = React.createContext(0);
const useT = () => React.useContext(SceneStart) + useCurrentFrame() / FPS;
const ease = Easing.bezier(0.45, 0, 0.25, 1);
const lerp = (t: number, a: number, b: number, v0: number, v1: number) =>
  interpolate(t, [a, Math.max(b, a + 0.05)], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
const lin = (t: number, a: number, b: number, v0: number, v1: number) =>
  interpolate(t, [a, Math.max(b, a + 0.05)], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
const pop = (t: number, a: number, d = 0.35) => interpolate(t, [a, a + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.back(1.8)) });
const fade = (t: number, a: number, b: number) => lin(t, a, b, 0, 1);
const blinkAt = (t: number, seed = 0) => { const k = (t * 30 + seed * 37) % 110; return k < 5 ? 1 - Math.abs(k - 2.5) / 2.5 : 0; };
// eslint-disable-next-line
export const talkAt = (t: number) => (Math.sin(t * 19) + 1) / 2 * (0.6 + 0.4 * Math.sin(t * 7.3));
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
// eslint-disable-next-line
export const Walker: React.FC<{ t: number; t0: number; t1: number; x0: number; x1?: number; y0: number; y1: number; h0: number; h1: number; seed?: number; flip?: boolean; children: React.ReactElement<{ height?: number }> }> = ({ t, t0, t1, x0, x1, y0, y1, h0, h1, seed = 0, flip, children }) => {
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
// eslint-disable-next-line
export const Ground: React.FC<{ y: number; c: string; c2?: string }> = ({ y, c, c2 }) => (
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
// eslint-disable-next-line
export const Chip: React.FC<{ x: number; y: number; k: number; label: string; bg?: string; children: React.ReactNode }> = ({ x, y, k, label, bg = "#f4efe2", children }) => k > 0 ? (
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
// eslint-disable-next-line
export const GROUND = 1450; // feet line for characters (the caption band starts at 1490)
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
// eslint-disable-next-line
export const Crack: React.FC<{ k: number }> = ({ k }) => k > 0 ? (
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

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════
// ── V14 bits
const NightSkyB: React.FC<{ id: string; top?: string; bot?: string }> = ({ id, top = "#05060f", bot = "#1c2238" }) => <g><Sky top={top} bot={bot} id={id} /><Stars n={80} /></g>;
// a dark silhouette of any rig (shadows, figures in the dark)
const Shadow: React.FC<{ o?: number; children: React.ReactNode }> = ({ o = 1, children }) => <g style={{ filter: "brightness(0)" }} opacity={o}>{children}</g>;
// a red aiming ring that tightens on a target
const Reticle: React.FC<{ x: number; y: number; k: number; r?: number }> = ({ x, y, k, r = 130 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${1 + (1 - k) * 1.4}) rotate(${(1 - k) * 90})`} opacity={Math.min(1, k * 1.6)} stroke="#e2231a" fill="none" strokeLinecap="round">
    <circle r={r} strokeWidth={10} /><circle r={r * 0.45} strokeWidth={6} />
    {[0, 90, 180, 270].map((a) => <path key={a} d={`M 0 ${-r - 40} V ${-r * 0.55}`} strokeWidth={10} transform={`rotate(${a})`} />)}
  </g>
) : null;
const lightning = (t: number, at: number) => (t > at && t < at + 0.12) || (t > at + 0.2 && t < at + 0.28) ? 1 : 0;
const Bolt: React.FC<{ x: number; o: number }> = ({ x, o }) => o > 0 ? <path d={`M ${x} 0 L ${x - 40} 180 L ${x + 20} 200 L ${x - 50} 420 L ${x + 10} 440 L ${x - 30} 640`} stroke="#eef2ff" strokeWidth={8} fill="none" opacity={o} /> : null;
const Torch: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-150} rx={110} ry={110} fill="#ff9a3a" opacity={0.14 + 0.04 * Math.sin(t * 9)} />
    <path d="M 0 0 V -120" stroke="#4a2e1a" strokeWidth={12} strokeLinecap="round" />
    <path d={`M -18 -120 Q ${-20 + Math.sin(t * 11) * 4} -170 ${Math.sin(t * 7) * 6} -200 Q ${20 + Math.sin(t * 9) * 4} -170 18 -120 Z`} fill="#ff8a2a" />
    <path d="M -8 -124 Q -6 -150 0 -166 Q 6 -150 8 -124 Z" fill="#ffe28a" />
  </g>
);
const Tent: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#e8dcc0" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -180 0 L 0 -220 L 180 0 Z" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -40 0 L 0 -150 L 40 0 Z" fill="#3a2a1e" />
    <path d="M -180 0 L 0 -220 L 180 0" fill="none" stroke="#a8222a" strokeWidth={10} opacity={0.6} transform="translate(0 30) scale(1 0.86)" />
    <path d="M 0 -220 V -260" stroke="#4a3424" strokeWidth={5} /><path d="M 0 -260 L 30 -250 L 0 -240 Z" fill="#a8222a" />
  </g>
);
const Shelf: React.FC<{ x: number; y: number; w: number; rows?: number }> = ({ x, y, w, rows = 4 }) => (
  <g>
    <rect x={x} y={y} width={w} height={rows * 120 + 20} fill="#4a2e1c" stroke={INK} strokeWidth={5} />
    {Array.from({ length: rows }, (_, r) => (
      <g key={r}>
        <rect x={x + 10} y={y + 10 + r * 120} width={w - 20} height={110} fill="#2a1a10" />
        {Array.from({ length: Math.floor((w - 30) / 26) }, (_, i) => <rect key={i} x={x + 16 + i * 26} y={y + 26 + r * 120 + ((i * 7 + r * 3) % 14)} width={22} height={94 - ((i * 7 + r * 3) % 14)} fill={["#8a2a1e", "#2a4a6a", "#6a5a2a", "#3a5a3a", "#7a4a2a"][(i + r) % 5]} stroke={INK} strokeWidth={1.5} />)}
        <rect x={x} y={y + 120 + r * 120} width={w} height={12} fill="#5a3a24" />
      </g>
    ))}
  </g>
);
const Goblet: React.FC<{ x: number; y: number; s?: number; rot?: number; spill?: number }> = ({ x, y, s = 1, rot = 0, spill = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -26 -60 H 26 C 26 -20 14 -8 0 -6 C -14 -8 -26 -20 -26 -60 Z" fill="#d8b048" stroke={INK} strokeWidth={4} />
    <path d="M -22 -54 H 22 C 20 -30 12 -20 0 -18 C -12 -20 -20 -30 -22 -54 Z" fill="#8a1424" opacity={1 - spill} />
    <path d="M 0 -6 V 16 M -16 18 H 16" stroke="#d8b048" strokeWidth={6} strokeLinecap="round" />
  </g>
);

// ── S0 hook «حشاشین چه کسانی بودن؟» — a stormy night over the Alborz: the castle of Alamut on its crag, its windows
// lit; lightning; in the foreground the dark figure of a fida'i, dagger in hand. The title writes itself.
const SHook: React.FC = () => {
  const t = useT();
  const L = lightning(t, 0.25) || lightning(t, wn(3) - 0.05);
  return (
    <Stage>
      <Cam z={lerp(t, 0, cl(1), 1.0, 1.12)} cy={1000}>
        <NightSkyB id="h14a" top="#04050c" bot="#1a1e34" />
        <rect width={W} height={H} fill="#c8d0ff" opacity={L * 0.25} />
        <Bolt x={220} o={L} />
        <Mountains y={1300} far="#22283c" mid="#171a28" />
        <Alamut x={600} y={1420} s={1.0} night lit={0.8 + 0.2 * Math.sin(t * 5)} t={t} />
        <rect x={-100} y={1400} width={W + 200} height={600} fill="#0d0c12" />
        {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M ${(i * 97 + t * 400) % 1200 - 60} ${(i * 173 + t * 900) % 1900} l -10 40`} stroke="#9aa4c8" strokeWidth={2} opacity={0.35} />)}
      </Cam>
      <g transform={`translate(${lerp(t, 0, 1.2, -120, 0)} 0)`}>
        <Shadow><At x={200} y={1960} h={1150}><Fidai mood="stern" wave={0.55} /></At></Shadow>
      </g>
      <Vignette o={0.7} />
      <Txt x={540} y={430} s={150} fill="#ffcc33" stroke="#000" sw={16} o={fade(t, wn(0) - 0.05, wn(0) + 0.15)}>حشاشین</Txt>
      <Txt x={540} y={600} s={82} fill="#fff" stroke="#000" sw={12} o={fade(t, wn(1) - 0.05, wn(1) + 0.15)}>چه کسانی بودن؟</Txt>
      <Flash t={t} at={0.25} d={0.2} color="#dfe6ff" />
    </Stage>
  );
};

// ── S1 «گروهی که بدونِ ارتش، پادشاه‌ها رو به وحشت انداختن.» — a Seljuk throne hall: the sultan on the takht between his
// guards; the long shadow of a hooded man with a dagger slides over the wall; the lamps go out and the sultan freezes.
const S1: React.FC = () => {
  const t = useT();
  const fear = wn(11);
  const sx = lerp(t, wn(8), fear, -700, 120);
  return (
    <Stage>
      <g transform={`translate(${shake(t, fear, 0.5, 10)} 0)`}>
        <Cam z={lerp(t, cl(1), cl(2), 1.0, 1.08)} cy={1000}>
          <Hall t={t} dark={fade(t, fear - 0.1, fear + 0.4) * 0.8} />
          <g opacity={0.55}><Shadow><At x={sx} y={1500} h={1300}><Fidai disguise wave={0.4} /></At></Shadow></g>
          <Throne x={540} y={1450} s={1.0} />
          <At x={540} y={1300} h={560}><Sanjar mood={t > fear ? "scared" : "stern"} blink={blinkAt(t)} look={t > wn(8) ? -0.8 : 0} /></At>
          <At x={170} y={1470} h={600}><Guard blink={blinkAt(t, 2)} /></At>
          <At x={910} y={1470} h={600} flip><Guard seed={1} blink={blinkAt(t, 3)} /></At>
        </Cam>
      </g>
      <Badge x={540} y={400} k={pop(t, wn(6))} text="بدونِ ارتش" s={64} bg="#111" fg="#ffcc33" />
      <Stamp x={540} y={600} k={lin(t, fear, fear + 0.25, 0, 1)} text="وحشت" s={80} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S2 «رهبرشون حسنِ صبّاح بود.» — the library of Alamut by candlelight: shelves of books, a narrow window onto the
// mountains; Hassan-i Sabbah stands and looks into the camera.
const S2: React.FC = () => {
  const t = useT();
  return (
    <Stage>
      <Cam z={lerp(t, cl(2), cl(3), 1.0, 1.1)} cy={700}>
        <rect width={W} height={H} fill="#3a2618" />
        <path d="M 430 260 V 760 H 650 V 260 Q 540 130 430 260 Z" fill="#9ab4d0" stroke="#2a1a10" strokeWidth={16} />
        <path d="M 430 640 L 480 560 L 530 610 L 590 520 L 650 600 V 760 H 430 Z" fill="#6a7088" /><path d="M 590 520 L 572 548 L 590 552 L 606 540 Z" fill="#f4f6fa" />
        <Shelf x={-20} y={300} w={380} rows={8} />
        <Shelf x={720} y={300} w={380} rows={8} />
        <rect x={0} y={1300} width={W} height={700} fill="#2a1a10" />
        <Candle x={150} y={1290} t={t} s={1.4} />
        <Candle x={930} y={1290} t={t + 1} s={1.4} />
        <At x={540} y={1490} h={900}><Hassan book mood="stern" blink={blinkAt(t)} look={lerp(t, wn(14), wn(15), 0.5, 0)} /></At>
      </Cam>
      <rect width={W} height={H} fill="#ff9a3a" opacity={0.06} />
      <NameCard x={540} y={380} k={pop(t, wn(14))} name="حسنِ صبّاح" sub="رهبرِ حشاشین" />
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S3 «سالِ ۱۰۹۰، قلعه‌ی الموت رو بدونِ جنگ گرفت.» — the valley of Alamut in the Alborz: poplars, a mud-brick village,
// and on top of the crag the castle; a small figure (Hassan) climbs the zigzag stair to the gate; «بدونِ جنگ».
const S3: React.FC = () => {
  const t = useT();
  const path: [number, number][] = [[-470, -40], [-380, -90], [-450, -150], [-360, -210], [-420, -270], [-350, -330], [-390, -380], [-330, -420]];
  const k = lin(t, wn(21), wn(26) + 0.3, 0, 1) * (path.length - 1);
  const i = Math.min(path.length - 2, Math.floor(k)), f = k - i;
  const px = path[i][0] + (path[i + 1][0] - path[i][0]) * f, py = path[i][1] + (path[i + 1][1] - path[i][1]) * f;
  return (
    <Stage>
      <Cam z={lerp(t, cl(3), cl(4), 1.0, 1.18)} cx={400} cy={950}>
        <Sky top="#7ab0dc" bot="#e8eef0" id="s14c" />
        <Clouds t={t} y={300} o={0.8} speed={14} />
        <Mountains y={1150} />
        <Alamut x={600} y={1400} s={1.0} t={t} />
        <At x={600 + px} y={1400 + py} h={70} rot={Math.sin(t * 8) * 3}><Hassan /></At>
        <rect x={-100} y={1380} width={W + 200} height={700} fill="#8a9a5a" />
        <Village y={1470} x0={-30} n={9} s={0.8} t={t} />
        {[60, 980, 860, 160].map((px2, j) => <Poplar key={px2} x={px2} y={1500 + (j % 2) * 30} s={1.1} t={t} />)}
      </Cam>
      <YearCard x={540} y={420} k={pop(t, wn(18))} text="۱۰۹۰" s={0.85} />
      <MapPin2 x={850} y={700} k={pop(t, wn(22))} label="الموت" side={-1} />
      <Badge x={540} y={600} k={pop(t, wn(24))} text="بدونِ جنگ" s={60} bg="#2a6a3a" />
      <Sepia o={0.08} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S4 «اون سرباز نداشت؛ فدایی داشت.» — left: a line of armoured soldiers, crossed out; right: the fida'is in white with
// red sashes step out of the dark.
const S4: React.FC = () => {
  const t = useT();
  const xk = lin(t, wn(29), wn(29) + 0.4, 0, 1);
  return (
    <Stage>
      <rect width={W / 2} height={H} fill="#b8a888" />
      <rect x={W / 2} width={W / 2} height={H} fill="#1a1418" />
      <rect x={W / 2} y={0} width={W / 2} height={H} fill="#e8dcc0" opacity={0.12 * fade(t, wn(30), wn(30) + 0.3)} />
      <rect y={1380} width={W / 2} height={600} fill="#8a7a5a" />
      <rect x={W / 2} y={1380} width={W / 2} height={600} fill="#0e0a0c" />
      {[60, 170, 280, 390].map((x, i) => <At key={x} x={x} y={1440 - (i % 2) * 20} h={480 - (i % 2) * 30}><Guard seed={i} blink={blinkAt(t, i)} /></At>)}
      <g opacity={1 - 0.35 * xk}><XMark x={270} y={1050} k={xk} s={1.2} /></g>
      {[640, 800, 960].map((x, i) => {
        const k = pop(t, wn(30) + i * 0.12, 0.4);
        return <g key={x} opacity={Math.min(1, k)}><At x={x} y={1450 - (i % 2) * 20} h={(540 - (i % 2) * 30) * (0.8 + 0.2 * Math.min(1, k))}><Fidai seed={i} mood="stern" blink={blinkAt(t, i + 2)} /></At></g>;
      })}
      <path d={`M ${W / 2} 0 V ${H}`} stroke="#000" strokeWidth={10} />
      <Badge x={270} y={420} k={pop(t, wn(28))} text="سرباز" s={62} bg="#5a5040" />
      <Badge x={810} y={420} k={pop(t, wn(30))} text="فدایی" s={62} bg="#a8222a" />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S5 «جوون‌هایی که با یه دستور، جونشونو می‌دادن.» — dusk on the battlements of Alamut: Hassan raises his hand and the
// row of young fida'is bows, hand on heart.
const S5: React.FC = () => {
  const t = useT();
  const ord = wn(36);
  const bow = lerp(t, ord + 0.2, ord + 0.7, 0, 1);
  return (
    <Stage>
      <Cam z={lerp(t, cl(5), cl(6), 1.06, 1.0)} cy={1100}>
        <Sky top="#3a2a4a" bot="#e89a5a" id="s14e" />
        <Mountains y={1050} far="#5a4a5a" mid="#3a3040" dusk={1} />
        <rect x={-100} y={1000} width={W + 200} height={1000} fill="#8a6a4a" />
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 96} y={960} width={60} height={50} fill="#9a7a56" stroke={INK} strokeWidth={4} />)}
        <rect x={-100} y={1000} width={W + 200} height={30} fill="#6a4a30" />
        <rect x={600} y={900} width={480} height={140} fill="#7a5a3c" stroke={INK} strokeWidth={5} />
        <At x={820} y={960} h={560}><Hassan mood="stern" wave={lerp(t, ord - 0.3, ord, 0, 0.75)} blink={blinkAt(t)} talk={t > wn(34) && t < ord + 0.2 ? talkAt(t) : 0} /></At>
        {[90, 260, 430, 600].map((x, i) => <At key={x} x={x} y={1470} h={500} rot={bow * -10}><Fidai seed={i} dagger={false} mood="neutral" wave={bow * 0.3} look={0.6} blink={blinkAt(t, i)} /></At>)}
        <Torch x={40} y={1000} t={t} /><Torch x={1040} y={1000} t={t + 2} />
      </Cam>
      <Bubble x={720} y={470} k={pop(t, ord - 0.15)} text="برو!" s={66} dir={1} />
      <Badge x={360} y={620} k={pop(t, wn(37))} text="جانشون رو می‌دادن" s={52} bg="#111" fg="#ffcc33" />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S6 «به جای جنگیدن با سپاه‌ها، فرمانده‌ها و مقامات رو ترور می‌کردن.» — a Seljuk army marches across the plain (to the
// right), its commander on horseback in the middle; the red ring finds him, «ترور».
const S6: React.FC = () => {
  const t = useT();
  const march = (t - cl(6)) * 50;
  const tr = wn(48);
  return (
    <Stage>
      <g transform={`translate(${shake(t, tr, 0.5, 12)} 0)`}>
        <Sky top="#c8b088" bot="#f0e0b8" id="s14f" />
        <Mountains y={980} far="#b0a088" mid="#9a8a6a" snow={false} />
        <rect x={-100} y={960} width={W + 200} height={1000} fill="#c8a66a" />
        {Array.from({ length: 3 }, (_, r) => Array.from({ length: 9 }, (_, c) => {
          const x = ((c * 150 + r * 70 + march) % 1350) - 150;
          return <At key={`${r}${c}`} x={x} y={1080 + r * 90} h={230 + r * 50} rot={Math.sin(t * 8 + c) * 2}><Guard seed={c + r} /></At>;
        }))}
        <Horse x={540 + Math.sin(t) * 10} y={1440} s={0.9} t={t} gait={0.45}>
          <At x={-20} y={-120} h={460}><Sanjar mood="stern" blink={blinkAt(t)} sword={false} /></At>
        </Horse>
        <Reticle x={530} y={980} k={lerp(t, wn(44), wn(46) + 0.2, 0, 1)} r={150} />
        <Flash t={t} at={tr + 0.1} d={0.3} color="#e2231a" />
      </g>
      <Badge x={540} y={400} k={pop(t, wn(44))} text="فرمانده‌ها" s={60} bg="#111" fg="#ffcc33" />
      <Stamp x={540} y={600} k={lin(t, tr, tr + 0.25, 0, 1)} text="ترور" s={96} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S7 «وزیر، امیر، قاضی؛ هیچ‌کس در امان نبود.» — three portraits on a dark red wall: a vizier, an amir in his helmet, a
// qadi in black; on «هیچ‌کس» a dagger drives into each frame.
const S7: React.FC = () => {
  const t = useT();
  const hit = wn(53);
  const people: [number, number, string, React.ReactElement<{ height?: number }>][] = [
    [200, wn(50), "وزیر", <Nizam />], [540, wn(51), "امیر", <Guard seed={2} />], [880, wn(52), "قاضی", <Nizam robe="#1c1a1e" />],
  ];
  return (
    <Stage>
      <g transform={`translate(${shake(t, hit, 0.4, 10)} 0)`}>
        <rect width={W} height={H} fill="#4a1a1a" />
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${i * 120} 0 V ${H}`} stroke="#000" strokeWidth={3} opacity={0.12} />)}
        {people.map(([x, at, label, el], i) => (
          <g key={x}>
            <Framed x={x} y={880} w={270} k={pop(t, at)} rot={(i - 1) * 3 + (t > hit + i * 0.12 ? (i - 1) * 4 : 0)} label={label}>{el}</Framed>
            <Khanjar x={x + 10} y={lerp(t, hit + i * 0.12, hit + i * 0.12 + 0.15, 200, 760)} rot={180} s={1.1} glint={fade(t, hit + i * 0.12 + 0.15, hit + i * 0.12 + 0.3) * (1 - fade(t, hit + 0.6, hit + 0.9))} />
          </g>
        ))}
        <Flash t={t} at={hit + 0.15} d={0.2} color="#e2231a" />
      </g>
      <Badge x={540} y={420} k={pop(t, hit + 0.3)} text="هیچ‌کس در امان نبود" s={58} bg="#111" fg="#ffcc33" />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S8 «اولین هدف: خواجه نظام‌الملک؛ قدرتمندترین وزیرِ سلجوقی.» — the great vizier in his hall with the Siyasatnama in
// his hand; the red ring settles on him; his name card.
const S8: React.FC = () => {
  const t = useT();
  return (
    <Stage>
      <Cam z={lerp(t, cl(8), cl(9), 1.0, 1.1)} cy={900}>
        <Hall t={t} />
        <At x={540} y={1480} h={880}><Nizam scroll mood="neutral" blink={blinkAt(t)} look={0.3} /></At>
        <At x={130} y={1470} h={560}><Guard blink={blinkAt(t, 2)} /></At>
        <At x={950} y={1470} h={560} flip><Guard seed={2} blink={blinkAt(t, 4)} /></At>
      </Cam>
      <Reticle x={540} y={820} k={lerp(t, wn(57), wn(58) + 0.4, 0, 1)} r={190} />
      <Badge x={540} y={380} k={pop(t, wn(57)) * (1 - fade(t, wn(59) - 0.1, wn(59)))} text="اولین هدف" s={66} />
      <NameCard x={540} y={400} k={pop(t, wn(59))} name="خواجه نظام‌الملک" sub="وزیرِ آلب‌ارسلان و ملکشاه" />
      <Badge x={540} y={620} k={pop(t, wn(61))} text="قدرتمندترین وزیر" s={54} bg="#2a5a6a" />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S9 «یه فدایی، در لباسِ درویش بهش نزدیک شد، و با خنجر کشتش.» — October 1092, the camp near Nahavand at dusk: the vizier
// in his litter on the way to his tent; a dervish in a patched cloak comes up with a petition, then the dagger.
const S9: React.FC = () => {
  const t = useT();
  const strike = wn(74);
  const dx = lerp(t, wn(65), wn(71), -160, 380) + (t > strike - 0.2 ? lerp(t, strike - 0.2, strike, 0, 70) : 0);
  const dark = fade(t, strike + 0.15, wn(75) + 0.3);
  return (
    <Stage>
      <g transform={`translate(${shake(t, strike, 0.5, 14)} 0)`}>
        <Sky top="#2a2040" bot="#d8885a" id="s14i" />
        <Mountains y={1000} far="#5a4a60" mid="#3e3446" dusk={1} />
        <rect x={-100} y={980} width={W + 200} height={1000} fill="#7a6248" />
        <Tent x={180} y={1080} s={0.9} /><Tent x={930} y={1060} s={1.1} c="#d8ccb0" /><Tent x={640} y={1030} s={0.6} />
        <Torch x={980} y={1300} t={t} />
        <Litter x={680} y={1380} s={1.1} open={0.8}>
          <At x={0} y={40} h={360}><Nizam mood={t > strike - 0.3 ? "scared" : "neutral"} blink={blinkAt(t)} look={-0.8} /></At>
        </Litter>
        <At x={940} y={1470} h={560} flip><Guard seed={1} blink={blinkAt(t, 1)} look={t > strike ? -1 : 0} /></At>
        <At x={dx} y={1480} h={620} rot={t > strike - 0.2 && t < strike + 0.4 ? 10 : Math.sin(t * 7) * 2}><Fidai disguise mood="stern" wave={t > strike - 0.25 ? lerp(t, strike - 0.25, strike, 0.2, 0.9) : 0} blink={blinkAt(t, 3)} /></At>
        {t < strike - 0.3 && t > wn(69) && <Note x={dx + 110} y={1140} w={90} h={70} k={1} rot={-10} />}
        <rect width={W} height={H} fill="#3a0000" opacity={dark * 0.55} />
        <Flash t={t} at={strike} d={0.35} color="#e2231a" />
      </g>
      <YearCard x={540} y={410} k={pop(t, cl(9) + 0.1) * (1 - fade(t, wn(70), wn(71)))} text="۱۰۹۲" s={0.7} />
      <Badge x={540} y={410} k={pop(t, wn(67))} text="در لباسِ درویش" s={56} bg="#6a5038" />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S10 «بعد از کشتن، فرار نمی‌کردن؛ می‌موندن تا خودشونم کشته بشن.» — night, torches: the fida'i stands still and calm;
// the guards close in on him from both sides with their spears.
const S10: React.FC = () => {
  const t = useT();
  const c = lerp(t, wn(81), wn(85), 0, 1);
  return (
    <Stage>
      <Cam z={lerp(t, cl(10), cl(11), 1.0, 1.15)} cy={1000}>
        <NightSkyB id="s14j" />
        <Mountains y={1000} far="#1e2232" mid="#141622" snow={false} />
        <rect x={-100} y={980} width={W + 200} height={1000} fill="#3a2e24" />
        <Tent x={160} y={1060} s={0.9} c="#8a7a64" /><Tent x={920} y={1050} s={1.0} c="#8a7a64" />
        <Torch x={300} y={1200} t={t} /><Torch x={780} y={1200} t={t + 1.3} />
        <At x={540} y={1470} h={760}><Fidai disguise dagger={false} mood="neutral" blink={blinkAt(t)} /></At>
        {[0, 1].map((k) => <At key={k} x={lerp(0, 0, 1, 0, 0) + (k ? 1200 - 380 * c : -120 + 380 * c)} y={1480} h={640} flip={!!k}><Guard seed={k} mood="stern" blink={blinkAt(t, k + 2)} /></At>)}
        {[0, 1].map((k) => <At key={`b${k}`} x={k ? 1300 - 300 * c : -220 + 300 * c} y={1500} h={680} flip={!!k}><Guard seed={k + 1} blink={blinkAt(t, k)} /></At>)}
      </Cam>
      <Badge x={540} y={400} k={pop(t, wn(79))} text="فرار نمی‌کردن" s={64} bg="#111" fg="#ffcc33" />
      <rect width={W} height={H} fill="#000" opacity={fade(t, wn(84), cl(11)) * 0.5} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S11 «از اون روز، هیچ حاکمی امنیت نداشت.» — a ruler in his darkened hall, guards all round him, eyes darting from side to
// side; in the arches, silhouettes.
const S11: React.FC = () => {
  const t = useT();
  return (
    <Stage>
      <Cam z={lerp(t, cl(11), cl(12), 1.04, 1.0)} cy={1000}>
        <Hall t={t} dark={0.7} />
        {[150, 690].map((x, i) => <g key={x} opacity={fade(t, wn(89) + i * 0.3, wn(90) + i * 0.3) * 0.8}><Shadow><At x={x} y={1200} h={420}><Fidai disguise dagger={i === 0} /></At></Shadow></g>)}
        <Throne x={540} y={1450} s={1.0} />
        <At x={540} y={1300} h={560}><Sanjar mood="scared" blink={blinkAt(t)} look={Math.sin(t * 2.6) > 0 ? 1 : -1} /></At>
        {[[110, 1480, 620], [970, 1480, 620], [300, 1520, 680], [780, 1520, 680]].map(([x, y, h], i) => <At key={i} x={x} y={y} h={h} flip={x > 540}><Guard seed={i} blink={blinkAt(t, i)} look={Math.sin(t * 2 + i) > 0 ? 1 : -1} /></At>)}
        <Candle x={540} y={950} t={t} s={1.2} />
      </Cam>
      <Badge x={540} y={420} k={pop(t, wn(91))} text="امنیت؟" s={70} bg="#a8222a" />
      <Vignette o={0.7} />
    </Stage>
  );
};

// ── S12 «میگن سلطان سنجر یه شب بیدار شد، و کنارِ سرش یه خنجر دید.» — Sanjar's bedchamber by moonlight: the sultan asleep
// under a quilt; he wakes, and beside his head a dagger stands driven into the floor.
const S12: React.FC = () => {
  const t = useT();
  const wake = wn(98), dag = wn(104);
  const asleep = t < wake;
  const z = lerp(t, dag - 0.2, dag + 0.6, 1.0, 1.5);
  return (
    <Stage>
      <Cam z={lerp(t, cl(12), wake, 1.0, 1.06) * z} cx={300} cy={1080}>
        <Bedroom t={t} />
        <Bed x={540} y={1300} s={1.0} />
        <Pillow x={250} y={1150} s={1.0} />
        <At x={840} y={1110} h={640} rot={-90 + lerp(t, wake, wake + 0.5, 0, 14)}><Sanjar bed mood={t > dag ? "scared" : "neutral"} blink={asleep ? 1 : blinkAt(t)} look={t > dag - 0.2 ? -1 : 0} /></At>
        <Quilt x={590} y={1150} s={1.0} />
        <Khanjar x={110} y={lerp(t, dag - 0.15, dag, 820, 1160)} rot={180} s={1.0} glint={fade(t, dag + 0.1, dag + 0.3)} />
        {asleep && <Txt x={420} y={900 - ((t * 30) % 60)} s={56} fill="#cfd8ff" o={0.7}>z z</Txt>}
      </Cam>
      <NameCard x={540} y={400} k={pop(t, wn(94))} name="سلطان سنجر" sub="سلطانِ سلجوقی" />
      <Flash t={t} at={dag} d={0.2} color="#fff" />
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S13 «با یه پیام: «اگه می‌خواستیم، این خنجر الان توی قلبِ تو بود.»» — close on the dagger: a note is pinned under it;
// the message writes itself, phrase by phrase; the sultan's frightened face in the corner.
const S13: React.FC = () => {
  const t = useT();
  const lines: [number, string][] = [[wn(109), "اگه می‌خواستیم،"], [wn(111), "این خنجر الان"], [wn(114), "توی قلبِ تو بود."]];
  return (
    <Stage>
      <rect width={W} height={H} fill="#141220" />
      <rect y={1100} width={W} height={900} fill="#2e2222" />
      <path d="M 0 1100 L 540 600 L 1080 1100" fill="#b8c4e8" opacity={0.06} />
      <Note x={540} y={830} w={880} h={520} k={lin(t, cl(13), wn(108), 0, 1)} rot={-2}>
        {lines.map(([at, s], i) => <Txt key={i} x={0} y={-90 + i * 120} s={78} fill="#3a1a10" o={fade(t, at - 0.05, at + 0.2)}>{s}</Txt>)}
      </Note>
      <Khanjar x={930} y={lerp(t, cl(13), cl(13) + 0.3, 200, 560)} rot={196} s={1.3} glint={0.5 + 0.5 * Math.sin(t * 3)} />
      <g transform={`scale(${pop(t, wn(115))})`} style={{ transformOrigin: "200px 1250px" }}>
        <rect x={50} y={1150} width={300} height={300} rx={20} fill="#2a2a3a" stroke="#ffcc33" strokeWidth={6} />
        <Crop x={60} y={1160} w={280} h={280}><Sanjar bed mood="scared" blink={blinkAt(t)} /></Crop>
      </g>
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S14 «سنجر دیگه هیچ‌وقت به الموت حمله نکرد.» — a parchment map of northern Iran: the arrow from Sanjar's Merv starts out
// for Alamut, then stops and is struck through.
const S14: React.FC = () => {
  const t = useT();
  const [mx, my] = geo14(...PlacesIR.merv), [ax, ay] = geo14(...PlacesIR.alamut);
  const stop = wn(123);
  const k = lin(t, wn(119), stop, 0, 0.62);
  return (
    <Stage>
      <Cam z={lerp(t, cl(14), cl(15), 1.0, 1.06)} cy={700}>
        <IranMap />
        <MapPin2 x={ax} y={ay} k={pop(t, cl(14) + 0.1)} label="الموت" c="#2a2a2a" side={1} />
        <MapPin2 x={mx} y={my} k={pop(t, cl(14))} label="مرو" side={-1} />
        <Arrow pts={[[mx - 20, my - 40], [(mx + ax) / 2, my - 260], [ax + 40, ay - 60]]} k={k} c="#a8222a" w={16} />
        <XMark x={(mx + ax) / 2 + 60} y={my - 160} k={lin(t, stop, stop + 0.4, 0, 1)} s={0.5} />
        {(() => { const [ix, iy] = geo14(...PlacesIR.isfahan); return <MapPin2 x={ix} y={iy} k={pop(t, cl(14) + 0.2)} label="اصفهان" c="#5a5a5a" s={0.8} />; })()}
        <Txt x={geo14(51, 39.2)[0]} y={geo14(51, 39.2)[1]} s={36} fill="#24485a">دریای خزر</Txt>
      </Cam>
      <g transform={`translate(830 1130) scale(${pop(t, cl(14))})`}>
        <circle r={150} fill="#1d1512" stroke="#ffcc33" strokeWidth={6} />
        <svg x={-140} y={-140} width={280} height={280} viewBox="0 0 280 280"><circle cx={140} cy={140} r={140} fill="#5a4a3a" /><Crop x={0} y={0} w={280} h={280}><Sanjar mood={t > stop ? "scared" : "stern"} blink={blinkAt(t)} /></Crop></svg>
      </g>
      <Badge x={540} y={420} k={pop(t, wn(120))} text="هیچ‌وقت" s={66} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S15 «دشمن‌هاشون می‌گفتن، حسن فدایی‌ها رو با حشیش و وعده‌ی بهشت فریب میده؛» — two Seljuk soldiers gossip in the corner;
// in their thought-bubble, the legend: a garden of paradise with pavilion and fountains, drifting smoke, Hassan and a fida'i.
const S15: React.FC = () => {
  const t = useT();
  const bk = pop(t, wn(127), 0.5);
  return (
    <Stage>
      <Sky top="#8a7a6a" bot="#d8c8a8" id="s14o" />
      <rect y={1200} width={W} height={800} fill="#9a7a56" />
      <defs><clipPath id="s14oc"><circle cx={600} cy={720} r={400} /></clipPath></defs>
      {bk > 0 && (
        <g transform={`translate(600 720) scale(${bk}) translate(-600 -720)`}>
          <circle cx={600} cy={720} r={412} fill="#fff" stroke={INK} strokeWidth={8} />
          <g clipPath="url(#s14oc)">
            <g transform="translate(140 260) scale(0.86)"><Garden t={t} haze={fade(t, wn(131), wn(132))} /></g>
            <At x={500} y={1080} h={360}><Hassan mood="smile" blink={blinkAt(t)} wave={0.4} /></At>
            <At x={720} y={1090} h={330}><Fidai mood="smile" dagger={false} blink={blinkAt(t, 3)} /></At>
            {t > wn(131) && Array.from({ length: 5 }, (_, i) => <Smoke key={i} x={400 + i * 90} y={900 - ((t * 60 + i * 40) % 300)} t={t + i} s={0.6} color="#d8d0e8" o={0.5} />)}
          </g>
          <circle cx={170} cy={1190} r={30} fill="#fff" stroke={INK} strokeWidth={6} />
          <circle cx={120} cy={1260} r={18} fill="#fff" stroke={INK} strokeWidth={5} />
        </g>
      )}
      <At x={110} y={1480} h={560}><Guard seed={1} talk={t < wn(127) ? talkAt(t) : 0} blink={blinkAt(t)} /></At>
      <At x={290} y={1490} h={540} flip><Guard seed={2} talk={t > wn(127) && t < wn(134) ? talkAt(t + 1) : 0} blink={blinkAt(t, 3)} /></At>
      <Badge x={540} y={300} k={pop(t, wn(125))} text="روایتِ دشمنان" s={54} bg="#111" fg="#ffcc33" />
      <Badge x={330} y={1150} k={pop(t, wn(131))} text="حشیش" s={52} bg="#3a6a3a" rot={-6} />
      <Badge x={860} y={1150} k={pop(t, wn(134))} text="بهشت" s={52} bg="#2a6a8a" rot={6} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S16 «برای همین اسمشونو گذاشتن «حشاشین».» — out of the drifting smoke the name forms in gold over a line of fida'is.
const S16: React.FC = () => {
  const t = useT();
  const nm = wn(141);
  return (
    <Stage>
      <rect width={W} height={H} fill="#120e14" />
      {Array.from({ length: 7 }, (_, i) => <Smoke key={i} x={100 + i * 150} y={900 - ((t * 40 + i * 70) % 400)} t={t + i} s={1.2} color="#6a5a6a" o={0.35} />)}
      <Rays x={540} y={780} t={t} c="#ffcc33" o={0.15 * fade(t, nm, nm + 0.4)} />
      {[140, 340, 540, 740, 940].map((x, i) => <g key={x} opacity={0.9}><Shadow><At x={x} y={1500} h={560 + (i % 2) * 40}><Fidai seed={i} wave={i === 2 ? 0.5 : 0} /></At></Shadow></g>)}
      <Txt x={540} y={560} s={62} fill="#d8c8c0" o={fade(t, wn(139), wn(139) + 0.2)}>اسمشونو گذاشتن</Txt>
      <g transform={`translate(540 800) scale(${0.6 + 0.4 * pop(t, nm, 0.5)})`} opacity={fade(t, nm - 0.1, nm + 0.2)}>
        <Txt x={0} y={0} s={190} fill="#ffcc33" stroke="#000" sw={14}>حشاشین</Txt>
      </g>
      <Latin x={540} y={940} s={54} fill="#c8b8a0" o={fade(t, nm + 0.3, nm + 0.6)} ls={10}>HASHASHIN</Latin>
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S17 «حسن سی‌وپنج سال از الموت بیرون نیومد؛» — Hassan at his desk in his cell at Alamut, writing; through the window
// days and nights race past; the counter runs to ۳۵ years.
const S17: React.FC = () => {
  const t = useT();
  const k = lin(t, wn(143), wn(148), 1, 35);
  const day = (Math.sin((t - cl(17)) * 6) + 1) / 2;
  const sky = `rgb(${Math.round(20 + day * 120)},${Math.round(24 + day * 160)},${Math.round(50 + day * 190)})`;
  return (
    <Stage>
      <Cam z={lerp(t, cl(17), cl(18), 1.0, 1.08)} cy={900}>
        <rect width={W} height={H} fill="#3a2818" />
        <path d="M 380 240 V 760 H 700 V 240 Q 540 100 380 240 Z" fill={sky} stroke="#2a1a10" strokeWidth={18} />
        <circle cx={540 + Math.cos((t - cl(17)) * 6) * 120} cy={420 - Math.sin((t - cl(17)) * 6) * 120} r={30} fill={day > 0.5 ? "#ffe07a" : "#f4f0d0"} />
        <path d="M 380 640 L 470 560 L 560 620 L 640 540 L 700 600 V 760 H 380 Z" fill="#5a5a6a" opacity={0.8} />
        <Shelf x={-20} y={300} w={330} rows={8} />
        <Shelf x={770} y={300} w={330} rows={8} />
        <rect x={0} y={1300} width={W} height={700} fill="#2a1a10" />
        <At x={540} y={1480} h={860}><Hassan book mood="neutral" blink={blinkAt(t)} look={-0.3} /></At>
        <rect x={250} y={1280} width={580} height={70} fill="#6a4228" stroke={INK} strokeWidth={5} />
        <Candle x={330} y={1280} t={t} />
        <rect x={560} y={1250} width={160} height={30} fill="#efe2c0" stroke={INK} strokeWidth={3} />
      </Cam>
      <Counter x={540} y={420} k={pop(t, wn(143))} value={`${fa(Math.round(k))} سال`} label="بیرون نیومد" />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S18 «و حتی پسرِ خودشو به خاطرِ شراب خوردن اعدام کرد.» — the courtyard: Hassan, stern, points at his son, who holds a
// wine cup; the cup falls and spills; «اعدام».
const S18: React.FC = () => {
  const t = useT();
  const drop = wn(156), ex = wn(157);
  const fall = lin(t, drop, drop + 0.4, 0, 1);
  return (
    <Stage>
      <Cam z={lerp(t, cl(18), cl(19), 1.0, 1.06)} cy={1100}>
        <Sky top="#8aa8c8" bot="#e8e0d0" id="s14r" />
        <Mountains y={1000} />
        <rect x={-100} y={960} width={W + 200} height={1000} fill="#a8865a" />
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 96} y={920} width={60} height={50} fill="#c8a47a" stroke={INK} strokeWidth={4} />)}
        <rect x={-100} y={960} width={W + 200} height={40} fill="#9a7650" />
        <At x={290} y={1470} h={800} flip><Hassan mood="stern" wave={lerp(t, wn(151), wn(152), 0, 0.6)} blink={blinkAt(t)} /></At>
        <At x={790} y={1470} h={720}><Fidai seed={1} dagger={false} mood={t > wn(154) ? "scared" : "neutral"} blink={blinkAt(t, 2)} look={-0.7} /></At>
        <Goblet x={790 + 110 * 0.9 + fall * 40} y={1470 - 152 * 0.9 + fall * 160} s={1.4} rot={fall * 110} spill={fall} />
        {fall > 0.7 && <ellipse cx={880} cy={1470} rx={70 * fall} ry={14} fill="#7a1020" opacity={0.85} />}
        <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#000" opacity={fade(t, ex, ex + 0.5) * 0.45} />
      </Cam>
      <NameCard x={790} y={600} k={pop(t, wn(151)) * (1 - fade(t, ex - 0.1, ex))} name="پسرِ حسن" />
      <Badge x={540} y={400} k={pop(t, wn(155))} text="شراب" s={60} bg="#7a1020" />
      <Stamp x={540} y={620} k={lin(t, ex, ex + 0.25, 0, 1)} text="اعدام" s={100} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S19 «بیش از صد و شصت سال، کسی نتونست الموت رو بگیره؛» — Alamut by day; wave after wave of besiegers marches up and falls
// back; the year counter runs from ۱۰۹۰ to ۱۲۵۶.
const S19: React.FC = () => {
  const t = useT();
  const yr = lin(t, wn(159), wn(169), 1090, 1256);
  return (
    <Stage>
      <Cam z={lerp(t, cl(19), cl(20), 1.0, 1.05)} cy={1100}>
        <Sky top="#7ab0dc" bot="#eef0e8" id="s14s" />
        <Clouds t={t} y={280} o={0.7} speed={30} />
        <Mountains y={1120} />
        <Alamut x={640} y={1400} s={0.95} t={t} />
        <rect x={-100} y={1380} width={W + 200} height={700} fill="#8a9a5a" />
        {Array.from({ length: 8 }, (_, i) => {
          const ph = (t * 0.9 + i * 0.13) % 1;
          const adv = ph < 0.6 ? ph / 0.6 : 1 - (ph - 0.6) / 0.4;
          const x = -80 + adv * 320 + (i % 4) * 40;
          return <At key={i} x={x} y={1440 + (i % 3) * 16} h={170} flip={ph > 0.6} rot={Math.sin(t * 9 + i) * 3}><Guard seed={i} /></At>;
        })}
        {Array.from({ length: 6 }, (_, i) => { const p = (t * 1.6 + i * 0.27) % 1; return <path key={`a${i}`} d={`M ${350 - p * 260} ${1000 + p * 380 - Math.sin(p * Math.PI) * 120} l -26 10`} stroke="#2a1a10" strokeWidth={4} />; })}
      </Cam>
      <Counter x={540} y={420} k={pop(t, wn(159))} value={fa(Math.round(yr))} label={`${fa(Math.round(yr) - 1090)} سال`} />
      <Badge x={540} y={680} k={pop(t, wn(166))} text="شکست‌ناپذیر" s={56} bg="#2a5a3a" />
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S20 «تا اینکه هولاکوخانِ مغول رسید، و قلعه رو با خاک یکسان کرد.» — 1256: Hulagu Khan gallops in at the head of his
// horsemen (all riding forward, to the right); the trebuchets loose; the castle crumbles into dust and fire.
const S20: React.FC = () => {
  const t = useT();
  const fire = wn(176), down = wn(179);
  const hx = lerp(t, cl(20), wn(174), -300, 330);
  const ruin = lin(t, down - 0.2, wn(181) + 0.4, 0, 1);
  return (
    <Stage>
      <g transform={`translate(${shake(t, down, 0.9, 14)} 0)`}>
        <Sky top="#4a3a3a" bot="#c88a5a" id="s14t" />
        <Mountains y={1000} far="#6a5a5a" mid="#4a3e3a" dusk={0.6} />
        <Alamut x={780} y={1200} s={0.75} ruin={ruin} t={t} />
        {ruin > 0 && <g><Flames x={760} y={830} w={420} h={160 * (1 - ruin * 0.5)} t={t} o={0.9} /><Smoke x={760} y={760} t={t} s={2.2} color="#4a3e3a" o={0.7} /></g>}
        {[0, 1].map((i) => {
          const f = lin(t, fire + i * 0.5, fire + i * 0.5 + 0.35, 0, 1);
          const p = lin(t, fire + i * 0.5 + 0.2, fire + i * 0.5 + 1.0, 0, 1);
          return (
            <g key={i}>
              <Trebuchet x={120 + i * 220} y={1250 + i * 30} s={0.55} fire={f} />
              {p > 0 && p < 1 && <circle cx={120 + i * 220 + p * (620 - i * 200)} cy={1100 - Math.sin(p * Math.PI) * 400 - p * 200} r={14} fill="#5a5048" stroke={INK} strokeWidth={3} />}
            </g>
          );
        })}
        <rect x={-100} y={1290} width={W + 200} height={800} fill="#7a6a4a" />
        {[0, 1, 2].map((i) => <Horse key={i} x={hx - 260 - i * 220} y={1360 + (i % 2) * 40} s={0.5} t={t + i * 0.3} c={["#5a4030", "#8a6a4a", "#3a2a20"][i]} saddle="#5a3a2a"><At x={-20} y={-120} h={460}><Mongol seed={i} bow={false} /></At></Horse>)}
        <Horse x={hx} y={1460} s={0.85} t={t} gait={t < wn(174) ? 1 : 0.2} c="#e8e0d0" mane="#8a8070" saddle="#a8222a">
          <At x={-20} y={-120} h={460}><Hulagu mood="stern" blink={blinkAt(t)} /></At>
        </Horse>
        <Smoke x={hx - 160} y={1440} t={t} s={0.6} color="#b8a888" o={0.3} />
      </g>
      <YearCard x={540} y={400} k={pop(t, cl(20)) * (1 - fade(t, wn(172) - 0.1, wn(172)))} text="۱۲۵۶" s={0.8} />
      <NameCard x={540} y={400} k={pop(t, wn(172))} name="هولاکوخان" sub="نوه‌ی چنگیز" />
      <Stamp x={540} y={640} k={lin(t, down, down + 0.25, 0, 1)} text="با خاک یکسان" s={70} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S21 «ولی اسمشون هنوز زنده‌ست؛» — today: the rock of Alamut with the scant ruins on its crown, at sunset; the name glows.
const S21: React.FC = () => {
  const t = useT();
  return (
    <Stage>
      <Cam z={lerp(t, cl(21), cl(22), 1.0, 1.08)} cy={1000}>
        <Sky top="#2a3a6a" bot="#f0a05a" id="s14u" />
        <circle cx={300} cy={980} r={90} fill="#ffd27a" opacity={0.9} />
        <Mountains y={1150} far="#6a5a70" mid="#4a3e50" dusk={0.8} />
        <Alamut x={600} y={1400} s={1.0} ruin={1} t={t} />
        <rect x={-100} y={1380} width={W + 200} height={700} fill="#5a5a3a" />
        <Village y={1470} x0={-30} n={9} s={0.8} t={t} lit={0.6} />
      </Cam>
      <Badge x={540} y={330} k={pop(t, cl(21))} text="امروز" s={54} bg="#111" fg="#ffcc33" />
      <g opacity={fade(t, wn(184), wn(185))}>
        <Txt x={540} y={580} s={150} fill="#ffcc33" stroke="#3a1a00" sw={10}>حشاشین</Txt>
      </g>
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S22 «توی انگلیسی به آدم‌کشِ سیاسی میگن «اسسین»؛» — an English dictionary: «assassin — a murderer of an important person
// for political reasons; from Arabic ḥashīshī».
const S22: React.FC = () => {
  const t = useT();
  return (
    <Stage>
      <rect width={W} height={H} fill="#3a2a22" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M 0 ${i * 170} H ${W}`} stroke="#000" strokeWidth={3} opacity={0.12} />)}
      <g transform={`rotate(${lerp(t, cl(22), cl(23), -3, -1)} 540 880)`}>
        <DictPage x={540} y={880} s={1.0} hi={lin(t, wn(189), wn(190) + 0.3, 0, 1)} />
      </g>
      <Badge x={540} y={330} k={pop(t, wn(187))} text="انگلیسی" s={54} bg="#2a4a7a" />
      <Badge x={540} y={1440} k={pop(t, wn(189))} text="آدم‌کشِ سیاسی" s={54} bg="#a8222a" />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S23 «یعنی همون «حشاشین».» — ASSASSIN above, حشاشین below, an arrow joins them; the fida'i in the doorway.
const S23: React.FC = () => {
  const t = useT();
  return (
    <Stage>
      <rect width={W} height={H} fill="#120e14" />
      <Rays x={540} y={820} t={t} c="#ffcc33" o={0.12} />
      <g opacity={0.6}><Shadow><At x={540} y={1520} h={700}><Fidai mood="stern" /></At></Shadow></g>
      <g transform={`translate(540 520) scale(${pop(t, cl(23))})`}><Latin x={0} y={0} s={130} fill="#fff" ls={6} serif>ASSASSIN</Latin></g>
      <path d="M 540 580 V 700" stroke="#ffcc33" strokeWidth={12} strokeLinecap="round" opacity={fade(t, wn(194), wn(194) + 0.2)} />
      <path d="M 510 680 L 540 720 L 570 680" stroke="#ffcc33" strokeWidth={12} strokeLinecap="round" fill="none" opacity={fade(t, wn(194), wn(194) + 0.2)} />
      <g transform={`translate(540 880) scale(${pop(t, wn(195), 0.5)})`}><Txt x={0} y={0} s={170} fill="#ffcc33" stroke="#000" sw={12}>حشاشین</Txt></g>
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── outro: Raze.Dastan + subscribe (YouTube) / MajaraStory + follow (Instagram) — as in the earlier videos
const NAR_END = 196;
const T0_YT = cutN(NAR_END);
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
        <linearGradient id="o14Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b1524" /><stop offset="1" stopColor="#0f0c14" /></linearGradient>
        <linearGradient id="o14Btn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f58529" /><stop offset="0.5" stopColor="#dd2a7b" /><stop offset="1" stopColor="#8134af" /></linearGradient>
        <linearGradient id="o14Fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c0808" stopOpacity="0" /><stop offset="1" stopColor="#0c0808" stopOpacity="1" /></linearGradient>
        <clipPath id="o14Clip"><rect x={0} y={0} width={W} height={1320} /></clipPath>
        <clipPath id="o14Logo"><rect x={-180} y={-180} width={360} height={360} rx={44} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#o14Bg)" />
      <ellipse cx={540} cy={1000} rx={560} ry={380} fill="#2a2136" opacity={lerp(t, t0, t0 + 0.5, 0, 0.7)} />
      {yt ? (
        <g transform={`translate(540 320) scale(${pop(t, t0 + 0.05, 0.45)})`}>
          <rect x={-184} y={-184} width={368} height={368} rx={48} fill="#050505" stroke="#7a1a14" strokeWidth={6} />
          <g clipPath="url(#o14Logo)"><image href={staticFile("brand/raze-logo.png")} x={-180} y={-180} width={360} height={360} /></g>
        </g>
      ) : <g transform={`translate(540 360) scale(${pop(t, t0 + 0.05, 0.45)})`}><MajaraLogo s={0.36} /></g>}
      <text x={540} y={590} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={58} letterSpacing={1} fill="#F4EAD5" opacity={lerp(t, t0 + 0.2, t0 + 0.6, 0, 1)}>{yt ? "Raze.Dastan" : "MajaraStory"}</text>
      <g clipPath="url(#o14Clip)">
        <g opacity={op(0.45)} transform={`translate(0 ${rise(0.45)})`}><At x={225} y={1500} h={840}><Saddam variant="uniform" mood="neutral" blink={blinkAt(t, 1)} /></At></g>
        <g opacity={op(0.7)} transform={`translate(0 ${rise(0.7)})`}><At x={855} y={1500} h={840}><Bashar variant="power" mood="neutral" blink={blinkAt(t, 3)} /></At></g>
        <g opacity={op(0.6)} transform={`translate(0 ${rise(0.6)})`}><At x={540} y={1530} h={880}><Gaddafi variant="old" mood="neutral" blink={blinkAt(t, 2)} /></At></g>
        <rect x={0} y={1180} width={W} height={140} fill="url(#o14Fade)" />
      </g>
      <rect x={0} y={1320} width={W} height={600} fill="#0c0808" />
      <Txt x={540} y={1400} s={42} fill="#d8c8c0" o={lerp(t, t0 + 1.1, t0 + 1.5, 0, 1)}>داستان‌های واقعی تاریخ</Txt>
      <g transform={`translate(540 1500) scale(${pop(t, t0 + 1.4) * (press ? 0.92 : 1)})`}>
        <rect x={-200} y={-48} width={400} height={96} rx={yt ? 20 : 48} fill={done ? "#3a3445" : yt ? "#e01e1e" : "url(#o14Btn)"} />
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
  [0, SHook], [1, S1], [2, S2], [3, S3], [4, S4], [5, S5], [6, S6], [7, S7], [8, S8], [9, S9], [10, S10], [11, S11],
  [12, S12], [13, S13], [14, S14], [15, S15], [16, S16], [17, S17], [18, S18], [19, S19], [20, S20], [21, S21], [22, S22], [23, S23], [-1, SOut],
];
const sceneTable = (yt: boolean): [number, number, React.FC][] => SCENE_LIST.map(([k, C], j) => {
  const t0 = yt ? T0_YT : T0_IN;
  const nx = j + 1 < SCENE_LIST.length ? SCENE_LIST[j + 1][0] : -2;
  const a = k < 0 ? t0 : cl(k);
  const b = nx === -2 ? (yt ? V14_FRAMES_YT : V14_FRAMES) / FPS + 1 : nx < 0 ? t0 : cl(nx);
  return [a, b, k < 0 && yt ? SOutYT : C];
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
const YEARS: [number, number, string][] = [[18, 20, "۱۰۹۰،"], [161, 163, "۱۶۰"]];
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

export const V14: React.FC<{ withAudio: boolean; version?: "insta" | "youtube" }> = ({ withAudio, version = "youtube" }) => {
  const yt = version === "youtube";
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {(yt ? SCENES_YT : SCENES).map(([a, b, C], i) => <Sequence key={i} from={fr(a)} durationInFrames={Math.max(1, fr(b) - fr(a))}><SceneStart.Provider value={fr(a) / FPS}><C /></SceneStart.Provider></Sequence>)}
      <Captions yt={yt} />
      {withAudio && <Audio src={staticFile(yt ? "vo14/narration-yt.mp3" : "vo14/narration-insta.mp3")} />}
    </AbsoluteFill>
  );
};

