import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { Saddam } from "../characters/Saddam";
import { Shah } from "../characters/SadatCast";
import { Banisadr, Comrade, Fighter, Founder, Maryam, Pilot, Rajavi, Savaki } from "../characters/MojahedinCast";
import { UsSoldier } from "../characters/BagramCast";
import { AK } from "../characters/BinLadenCast";
import { Place } from "../v01/props";
import { INK, WCDefs, Smoke, Crowd, Flames, Typewriter, Eiffel, Sandbags, Wire } from "../v07/props";
import { T55 } from "../v15/props";
import { Azadi, CellBars, GunTruck, ParadeJet, Podium } from "../v16/props";
import { AirForce707, AlbaniaHills, Bank, Banner, Barracks, Bulb, CampGate, Doc, Fence, Heart, IraqFlag, KhomeiniPortrait, Leaflets, MekEmblem, MekFlag, OldTehran, Phone, Pistol, Placard, Radio, SaddamStatue, Sedan } from "./props";
import { AUDIO_LEN_YT, LINES, WORDS_YT } from "./words-yt";
import { AUDIO_LEN, WORDS as WORDS_IN } from "./words-insta";
import { MajaraLogo } from "../v02/Video";

// Video 17 — the Mojahedin (MEK), 1965–today. Persian narration, voice: Peyman.
// 1080x1920, 30 fps. Times are seconds of public/vo17/narration-yt.mp3; word i starts at WORDS_YT[i][0];
// LINES[k] = first word of line k. Vehicles and aircraft move nose first (+x).
const W = 1080, H = 1920;
const FPS = 30;
const TAIL = -0.12;
export const V17_FRAMES_YT = Math.round((AUDIO_LEN_YT + TAIL) * FPS);
export const V17_FRAMES = Math.round((AUDIO_LEN + TAIL) * FPS);
const WORDS = WORDS_YT;
const fr = (t: number) => Math.min(Math.max(V17_FRAMES, V17_FRAMES_YT), Math.round(t * FPS));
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

export const Cam: React.FC<{ z: number; cx?: number; cy?: number; dx?: number; dy?: number; children: React.ReactNode }> = ({ z, cx = W / 2, cy = H / 2, dx = 0, dy = 0, children }) => (
  <g transform={`translate(${cx + dx} ${cy + dy}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>
);
export const Stage: React.FC<{ children: React.ReactNode; filter?: string }> = ({ children, filter }) => (
  <AbsoluteFill style={filter ? { filter } : undefined}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}><WCDefs />{children}</svg></AbsoluteFill>
);
export const Vignette: React.FC<{ o?: number; inner?: number }> = ({ o = 0.45, inner = 55 }) => {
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
export const Flash: React.FC<{ t: number; at: number; d?: number; color?: string }> = ({ t, at, d = 0.25, color = "#fff" }) => {
  const o = t >= at && t < at + d ? 1 - (t - at) / d : 0;
  return o > 0 ? <rect x={-200} y={-200} width={W + 400} height={H + 400} fill={color} opacity={o} /> : null;
};
export const Txt: React.FC<{ x: number; y: number; s: number; children: React.ReactNode; fill?: string; o?: number; stroke?: string; sw?: number }> = ({ x, y, s, children, fill = INK, o = 1, stroke, sw = 0 }) => (
  <text x={x} y={y} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={s} fill={fill} opacity={o} stroke={stroke} strokeWidth={sw} paintOrder="stroke">{children}</text>
);
export const Latin: React.FC<{ x: number; y: number; s: number; children: React.ReactNode; fill?: string; o?: number; anchor?: "middle" | "start" | "end"; serif?: boolean; ls?: number }> = ({ x, y, s, children, fill = INK, o = 1, anchor = "middle", serif, ls = 0 }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={serif ? "Georgia, 'Times New Roman', serif" : "Arial, Helvetica, sans-serif"} fontWeight={900} fontSize={s} fill={fill} opacity={o} letterSpacing={ls}>{children}</text>
);
export const Badge: React.FC<{ x: number; y: number; k: number; text: string; bg?: string; fg?: string; s?: number; rot?: number }> = ({ x, y, k, text, bg = "#c4161c", fg = "#fff", s = 60, rot = 0 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
    <rect x={-(text.length * s * 0.3 + 40)} y={-s * 0.85} width={text.length * s * 0.6 + 80} height={s * 1.5} rx={s * 0.4} fill={bg} stroke={INK} strokeWidth={6} />
    <Txt x={0} y={s * 0.3} s={s} fill={fg}>{text}</Txt>
  </g>
) : null;
export const At: React.FC<{ x: number; y: number; h: number; flip?: boolean; rot?: number; opacity?: number; children: React.ReactElement<{ height?: number }> }> = ({ x, y, h, flip, rot, opacity, children }) => (
  <Place x={x} y={y} h={h} flip={flip} rot={rot} opacity={opacity}>{React.cloneElement(children, { height: h })}</Place>
);
// a 400x800 rig cropped to the whole head and a little of the shoulders, fitted into a w x h box (top-left at x,y)
export const Crop: React.FC<{ x: number; y: number; w: number; h: number; vy?: number; vh?: number; children: React.ReactElement<{ height?: number }> }> = ({ x, y, w, h, vy = 46, vh = 480, children }) => {
  const vw = (vh * w) / h;
  return <svg x={x} y={y} width={w} height={h} viewBox={`${200 - vw / 2} ${vy} ${vw} ${vh}`}>{React.cloneElement(children, { height: 800 })}</svg>;
};
// a framed photo (centre x,y, photo width w, 2:3) — sepia studio portrait
export const Framed: React.FC<{ x: number; y: number; w: number; k?: number; rot?: number; bg?: string; frame?: string; label?: string; sepia?: boolean; full?: boolean; children: React.ReactElement<{ height?: number }> }> = ({ x, y, w, k = 1, rot = 0, bg = "#d8ccb4", frame = "#f4f1ea", label, sepia = true, full, children }) => {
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
export const Sky: React.FC<{ top: string; bot: string; id: string; h?: number }> = ({ top, bot, id, h = H }) => (
  <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bot} /></linearGradient></defs><rect x={-300} y={-300} width={W + 600} height={h + 300} fill={`url(#${id})`} /></g>
);
export const Clouds: React.FC<{ t: number; y: number; color?: string; o?: number; speed?: number }> = ({ t, y, color = "#fff", o = 0.8, speed = 20 }) => (
  <g fill={color} opacity={o}>{Array.from({ length: 4 }, (_, i) => {
    const x = ((i * 380 - t * speed) % 1500 + 1500) % 1500 - 260;
    return <g key={i} transform={`translate(${x} ${y + (i % 2) * 120})`}><ellipse rx={130} ry={44} /><ellipse cx={-70} cy={10} rx={80} ry={34} /><ellipse cx={80} cy={8} rx={90} ry={36} /></g>;
  })}</g>
);
// a period counter card (black, gold digits)
export const Counter: React.FC<{ x: number; y: number; k: number; value: string; label?: string; s?: number; fg?: string }> = ({ x, y, k, value, label, s = 1, fg = "#ffcc33" }) => k > 0 ? (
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
export const Stars: React.FC<{ n?: number; o?: number }> = ({ n = 60, o = 1 }) => (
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
export const Stamp: React.FC<{ x: number; y: number; k: number; text: string; color?: string; s?: number; rot?: number }> = ({ x, y, k, text, color = "#c4161c", s = 70, rot = -10 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${1 + (1 - k) * 1.6})`} opacity={k}>
    <rect x={-(text.length * s * 0.3 + 40)} y={-s * 0.9} width={text.length * s * 0.6 + 80} height={s * 1.6} rx={14} fill="none" stroke={color} strokeWidth={10} />
    <Txt x={0} y={s * 0.32} s={s} fill={color}>{text}</Txt>
  </g>
) : null;

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════
// ── V10 bits
// a hand-held shake (explosions)
export const shake = (t: number, at: number, d = 0.6, a = 18) => (t > at && t < at + d ? Math.sin(t * 70) * a * (1 - (t - at) / d) : 0);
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
export const YearCard: React.FC<{ x: number; y: number; k: number; text: string; s?: number; dark?: boolean }> = ({ x, y, k, text, s = 1, dark }) => k > 0 ? (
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
export const Candle: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => (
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
export const NameCard: React.FC<{ x: number; y: number; k: number; name: string; sub?: string }> = ({ x, y, k, name, sub }) => k > 0 ? (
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
export const Sepia: React.FC<{ o?: number }> = ({ o = 0.16 }) => <rect x={-200} y={-200} width={W + 400} height={H + 400} fill="#a07840" opacity={o} pointerEvents="none" />;
// a dusty sun-burst behind a hero (republic scenes)
export const Rays: React.FC<{ x: number; y: number; t: number; c?: string; o?: number }> = ({ x, y, t, c = "#ffe2a0", o = 0.35 }) => (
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
export const MapPin2: React.FC<{ x: number; y: number; k: number; label: string; c?: string; s?: number; side?: 1 | -1 }> = ({ x, y, k, label, c = "#c4161c", s = 1, side = 1 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k * s})`}>
    <path d="M 0 0 C -10 -20 -26 -30 -26 -50 A 26 26 0 1 1 26 -50 C 26 -30 10 -20 0 0 Z" fill={c} stroke={INK} strokeWidth={4} />
    <circle cy={-50} r={10} fill="#fff" />
    <g transform={`translate(${side * 40} -40)`}><rect x={side > 0 ? 0 : -label.length * 26 - 30} y={-36} width={label.length * 26 + 30} height={56} rx={12} fill="#1d1512" opacity={0.85} /><Txt x={side > 0 ? label.length * 13 + 15 : -label.length * 13 - 15} y={6} s={40} fill="#fff">{label}</Txt></g>
  </g>
) : null;
// a curved arrow on a map
export const Arrow: React.FC<{ pts: [number, number][]; k: number; c?: string; w?: number }> = ({ pts, k, c = "#c4161c", w = 14 }) => {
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
export const NightSkyB: React.FC<{ id: string; top?: string; bot?: string }> = ({ id, top = "#05060f", bot = "#1c2238" }) => <g><Sky top={top} bot={bot} id={id} /><Stars n={80} /></g>;
// a dark silhouette of any rig (shadows, figures in the dark)
export const Shadow: React.FC<{ o?: number; children: React.ReactNode }> = ({ o = 1, children }) => <g style={{ filter: "brightness(0)" }} opacity={o}>{children}</g>;
// a red aiming ring that tightens on a target
export const Reticle: React.FC<{ x: number; y: number; k: number; r?: number }> = ({ x, y, k, r = 130 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${1 + (1 - k) * 1.4}) rotate(${(1 - k) * 90})`} opacity={Math.min(1, k * 1.6)} stroke="#e2231a" fill="none" strokeLinecap="round">
    <circle r={r} strokeWidth={10} /><circle r={r * 0.45} strokeWidth={6} />
    {[0, 90, 180, 270].map((a) => <path key={a} d={`M 0 ${-r - 40} V ${-r * 0.55}`} strokeWidth={10} transform={`rotate(${a})`} />)}
  </g>
) : null;
export const lightning = (t: number, at: number) => (t > at && t < at + 0.12) || (t > at + 0.2 && t < at + 0.28) ? 1 : 0;
export const Bolt: React.FC<{ x: number; o: number }> = ({ x, o }) => o > 0 ? <path d={`M ${x} 0 L ${x - 40} 180 L ${x + 20} 200 L ${x - 50} 420 L ${x + 10} 440 L ${x - 30} 640`} stroke="#eef2ff" strokeWidth={8} fill="none" opacity={o} /> : null;

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════
// ── V16 bits
export const Desert: React.FC<{ y: number; c?: string; c2?: string }> = ({ y, c = "#c8a878", c2 = "#b8966a" }) => (
  <g><rect x={-300} y={y} width={W + 600} height={H - y + 300} fill={c} />{Array.from({ length: 24 }, (_, i) => <ellipse key={i} cx={(i * 173) % W} cy={y + 30 + ((i * 67) % (H - y))} rx={40 + (i % 4) * 18} ry={7} fill={c2} opacity={0.6} />)}</g>
);
export const Hills: React.FC<{ y: number; c: string; seed?: number; amp?: number }> = ({ y, c, seed = 0, amp = 1 }) => {
  const pts = Array.from({ length: 9 }, (_, i) => `L ${-100 + i * 160} ${y - (120 + ((i * 97 + seed * 53) % 200)) * amp}`).join(" ");
  return <path d={`M -100 ${y} ${pts} L 1180 ${y} Z`} fill={c} />;
};
// a shadow hand at the top of the frame, its strings running down to the figures below (the puppet-master)
export const Puppeteer: React.FC<{ t: number; k: number; xs: number[]; y1: number; c?: string }> = ({ t, k, xs, y1, c = "#e8e0cc" }) => k > 0 ? (
  <g opacity={k}>
    <g transform={`translate(540 ${130 + (1 - k) * -360}) rotate(${Math.sin(t * 1.5) * 3})`}>
      <path d="M -260 120 C -240 40 -120 10 0 20 C 120 10 240 40 260 120 C 200 150 120 160 0 160 C -120 160 -200 150 -260 120 Z" fill="#0a0806" />
      {[-180, -90, 0, 90, 180].map((fx, i) => <path key={i} d={`M ${fx} 140 Q ${fx + 4} 200 ${fx + Math.sin(t * 2 + i) * 6} 250`} stroke="#0a0806" strokeWidth={46} strokeLinecap="round" fill="none" />)}
      <rect x={-320} y={230} width={640} height={20} rx={8} fill="#3a2a1a" stroke="#0a0806" strokeWidth={4} />
    </g>
    {xs.map((x, i) => <path key={i} d={`M ${540 + (x - 540) * 0.5} 190 L ${x + Math.sin(t * 2 + i) * 6} ${y1}`} stroke={c} strokeWidth={3} opacity={0.85} strokeDasharray="2000" strokeDashoffset={2000 * (1 - k)} />)}
  </g>
) : null;
export const Muzzle: React.FC<{ x: number; y: number; t: number; seed?: number; s?: number }> = ({ x, y, t, seed = 0, s = 1 }) => (Math.floor(t * 12 + seed) % 3 === 0 ? (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M 0 0 L 60 -16 L 40 0 L 70 12 L 30 8 L 40 30 Z" fill="#ffd24a" stroke="#ff8a1a" strokeWidth={3} /></g>
) : null);
// a person cut at the hips riding a motorbike (inside the bike's own coordinates)
export const Rider: React.FC<{ children: React.ReactElement<{ height?: number }>; id: string }> = ({ children, id }) => (
  <g>
    <defs><clipPath id={id}><rect x={-400} y={-800} width={800} height={690} /></clipPath></defs>
    <path d="M -60 -116 Q 10 -110 30 -60 L 20 -30" stroke="#6e7064" strokeWidth={30} fill="none" strokeLinecap="round" />
    <ellipse cx={26} cy={-28} rx={22} ry={9} fill="#2a2420" />
    <g clipPath={`url(#${id})`}><At x={-50} y={-70} h={330}>{children}</At></g>
  </g>
);
export const DateTag: React.FC<{ x: number; y: number; k: number; text: string }> = ({ x, y, k, text }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-text.length * 15 - 40} y={-46} width={text.length * 30 + 80} height={84} rx={14} fill="#c4161c" stroke={INK} strokeWidth={5} />
    <Txt x={0} y={14} s={52} fill="#fff">{text}</Txt>
  </g>
) : null;

// ── SHook «کی طالبان رو ساخت؟» — the question across the top; behind, the four flags of the story wave in a row

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════
// ── V16 bits
export const Sand: React.FC<{ y: number; c?: string; c2?: string }> = ({ y, c = "#d8b070", c2 = "#c49a5a" }) => <Desert y={y} c={c} c2={c2} />;
export const Moon: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 60 }) => <g><circle cx={x} cy={y} r={r * 2.2} fill="#fff6d8" opacity={0.08} /><circle cx={x} cy={y} r={r} fill="#f4ecd0" /></g>;
export const Sun: React.FC<{ x: number; y: number; r?: number; c?: string }> = ({ x, y, r = 110, c = "#fff0c0" }) => <g><circle cx={x} cy={y} r={r * 2} fill={c} opacity={0.18} /><circle cx={x} cy={y} r={r} fill={c} /></g>;
export const Water: React.FC<{ y0: number; y1: number; t: number; c?: string; night?: boolean }> = ({ y0, y1, t, c = "#3a7aa8", night }) => (
  <g>
    <rect x={-100} y={y0} width={1280} height={y1 - y0} fill={c} />
    {Array.from({ length: 18 }, (_, i) => { const yy = y0 + 14 + ((i * 37) % (y1 - y0 - 20)); const xx = ((i * 211 + t * 40 * (1 + (i % 3))) % 1300) - 110; return <path key={i} d={`M ${xx} ${yy} q 20 -8 40 0 t 40 0`} stroke={night ? "#8aa0c8" : "#d8ecf4"} strokeWidth={4} fill="none" opacity={0.5} />; })}
  </g>
);
// a framed rig standing behind a low wall (the reviewing stand): only the part above wallY shows
export const Behind: React.FC<{ wallY: number; id: string; children: React.ReactNode }> = ({ wallY, id, children }) => (
  <g><defs><clipPath id={id}><rect x={-200} y={-200} width={1480} height={wallY + 200} /></clipPath></defs><g clipPath={`url(#${id})`}>{children}</g></g>
);
export const Ribbon: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <path d={`M ${x + w / 2 - 110} ${y - w * 0.7 - 16} L ${x + w / 2 + 16} ${y - w * 0.7 - 16} L ${x + w / 2 + 16} ${y - w * 0.7 + 110} Z`} fill="#111" />
);
export const Ticket: React.FC<{ x: number; y: number; k: number; rot?: number }> = ({ x, y, k, rot = 8 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
    <path d="M -170 -80 H 170 V -24 A 24 24 0 0 0 170 24 V 80 H -170 V 24 A 24 24 0 0 0 -170 -24 Z" fill="#e8c890" stroke={INK} strokeWidth={5} />
    <path d="M 90 -80 V 80" stroke={INK} strokeWidth={3} strokeDasharray="10 8" />
    <Txt x={-36} y={-14} s={46} fill="#7a1a1a">بلیت سینما</Txt>
    <Txt x={-36} y={48} s={32} fill={INK}>۲۲ ژوئیه‌ی ۱۹۵۲</Txt>
    <Latin x={130} y={12} s={30} fill="#7a1a1a">№ 47</Latin>
  </g>
) : null;
// a German agent in a long coat and fedora, seen as a dark figure against the lamp light

// a Persian newspaper front page
const News: React.FC<{ x: number; y: number; k: number; name: string; head: string; sub?: string; rot?: number; s?: number }> = ({ x, y, k, name, head, sub, rot = -4, s = 1 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k * s})`}>
    <rect x={-330} y={-420} width={660} height={840} fill="#000" opacity={0.3} transform="translate(14 16)" />
    <rect x={-330} y={-420} width={660} height={840} fill="#efe6cc" stroke={INK} strokeWidth={5} />
    <Txt x={0} y={-330} s={70}>{name}</Txt>
    <path d="M -300 -300 H 300 M -300 -290 H 300" stroke={INK} strokeWidth={3} />
    <Txt x={0} y={-190} s={96} fill="#7a1a14">{head}</Txt>
    {sub && <Txt x={0} y={-110} s={40}>{sub}</Txt>}
    <rect x={10} y={-70} width={290} height={230} fill="#cfc6ae" stroke={INK} strokeWidth={3} />
    {Array.from({ length: 16 }, (_, i) => <rect key={i} x={i < 8 ? -300 : -300} y={-60 + (i % 8) * 28 + (i < 8 ? 0 : 250)} width={i < 8 ? 280 : 600} height={8} fill="#8a826e" />)}
  </g>
) : null;
// a road sign (white on green) with an arrow
const RoadSign: React.FC<{ x: number; y: number; k: number; text: string; s?: number; bg?: string }> = ({ x, y, k, text, s = 1, bg = "#1f6a3a" }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-8} y={-40} width={16} height={420} fill="#8a8a8a" stroke={INK} strokeWidth={4} />
    <g transform={`scale(${k})`}>
      <rect x={-text.length * 22 - 70} y={-150} width={text.length * 44 + 140} height={120} rx={10} fill={bg} stroke="#fff" strokeWidth={6} />
      <Txt x={20} y={-70} s={60} fill="#fff">{text}</Txt>
      <path d={`M ${-text.length * 22 - 46} -90 l 30 -24 v 14 h 20 v 20 h -20 v 14 Z`} fill="#fff" />
    </g>
  </g>
) : null;
// an explosion: fireball, sparks, smoke
const Boom: React.FC<{ x: number; y: number; t: number; at: number; s?: number }> = ({ x, y, t, at, s = 1 }) => {
  if (t < at) return null;
  const u = t - at;
  const f = Math.min(1, u / 0.25), out = Math.max(0, 1 - (u - 0.4) / 1.2);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Smoke x={0} y={-60} t={t + at * 3} s={1.4 + u * 0.4} color="#2a2420" o={Math.min(0.8, u * 1.5)} />
      {out > 0 && <g opacity={out}>
        <circle r={160 * f} fill="#ff8a1a" opacity={0.5} />
        <path d={Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2, r = (i % 2 ? 90 : 170) * f; return `${i ? "L" : "M"} ${Math.cos(a) * r} ${Math.sin(a) * r * 0.85 - 40 * f}`; }).join(" ") + " Z"} fill="#ffcc33" stroke="#ff6a10" strokeWidth={6} />
        <circle r={60 * f} cy={-30 * f} fill="#fff6c8" />
      </g>}
    </g>
  );
};
// a little Tehran-at-night skyline (pre-1990s: low blocks, domes, minarets, the Azadi tower)
const TehranNight: React.FC<{ y: number; lit?: number }> = ({ y, lit = 0.6 }) => (
  <g>
    <path d={`M -100 ${y - 380} L 160 ${y - 560} L 380 ${y - 470} L 620 ${y - 640} L 860 ${y - 500} L 1180 ${y - 600} L 1180 ${y} L -100 ${y} Z`} fill="#1a1e30" />
    <Skyline y={y} c="#141824" lit={lit} />
    <Minaret x={150} y={y} s={0.9} c="#141824" />
    <Azadi x={760} y={y + 6} s={0.8} dusk hole="#1c2238" />
  </g>
);

// ── SHook «مجاهدین چه کسانی بودن؟» — the question across the top; the MEK flag waves behind Massoud and Maryam Rajavi,
// a column of fighters in khaki in silhouette below them.
const SHook: React.FC = () => {
  const t = useT();
  const z = lin(t, 0, cl(1), 1.0, 1.08);
  return (
    <Stage>
      <defs><radialGradient id="hkBg" cx="0.5" cy="0.42" r="0.75"><stop offset="0" stopColor="#7a1a1a" /><stop offset="1" stopColor="#140606" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#hkBg)" />
      <Rays x={540} y={860} t={t} c="#ff9a5a" o={0.16} />
      <Cam z={z} cx={540} cy={1000}>
        <MekFlag x={200} y={600} w={680} t={t} pole={false} />
        <Shadow o={0.85}>
          {[0, 1, 2, 3, 4, 5].map((i) => <At key={i} x={60 + i * 192} y={1340} h={560} flip={i > 2}><Fighter kind={i % 2 ? "woman" : "man"} seed={i} /></At>)}
        </Shadow>
        <ellipse cx={540} cy={1456} rx={480} ry={24} fill="#000" opacity={0.4} />
        <At x={300} y={1462} h={900}><Rajavi variant="suit" mood="smile" blink={blinkAt(t, 1)} look={0.4} /></At>
        <At x={790} y={1462} h={860} flip><Maryam variant="today" mood="smile" blink={blinkAt(t, 3)} look={0.4} /></At>
      </Cam>
      <g transform={`translate(540 360) scale(${pop(t, 0.0, 0.3)})`}>
        <Txt x={0} y={0} s={130} fill="#ffcc33" stroke="#000" sw={14}>مجاهدین</Txt>
      </g>
      <g transform={`translate(540 500) scale(${pop(t, wn(1) - 0.1, 0.3)})`}>
        <Txt x={0} y={0} s={92} fill="#fff" stroke="#000" sw={12}>چه کسانی بودن؟</Txt>
      </g>
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S1 «سالِ ۱۹۶۵، سه جوونِ تهرانی یه سازمانِ مخفی ساختن؛ برای سرنگونیِ شاه، با اسلحه.» — a night street in old Tehran:
// three young men walk to a door; then the basement under one bare bulb: a table, leaflets, the Shah's portrait on the
// wall gets a red X, and the guns come out onto the table.
const S1: React.FC = () => {
  const t = useT();
  const a = cl(1), down = wn(12) - 0.05;
  if (t < down) {
    return (
      <Stage>
        <NightSkyB id="s1Sky" />
        <Moon x={860} y={300} r={46} />
        <Cam z={lin(t, a, down, 1.0, 1.06)} cx={540} cy={1100}>
          <OldTehran y={1300} night lit={0.5} />
          <rect x={-100} y={1300} width={1280} height={700} fill="#2a2624" />
          <path d="M -100 1330 H 1180" stroke="#3a3430" strokeWidth={8} />
          <Lamp x={880} y={900} on={0.9} />
          <ellipse cx={880} cy={1420} rx={200} ry={40} fill="#ffd890" opacity={0.15} />
          {[0, 1, 2].map((i) => (
            <Walker key={i} t={t} t0={a} t1={down + 0.4} x0={-140 - i * 170} x1={520 - i * 170} y0={1460} y1={1460} h0={760} h1={760} seed={i * 2}>
              <Founder seed={i} mood="stern" blink={blinkAt(t, i)} />
            </Walker>
          ))}
        </Cam>
        <YearCard x={540} y={420} k={pop(t, wn(5) - 0.1)} text="۱۹۶۵" />
        <Badge x={540} y={600} k={pop(t, wn(13))} text="تهران" bg="#1d2b4a" fg="#f4e6c0" s={50} />
        <Film t={t} o={0.7} />
        <Sepia o={0.12} />
        <Vignette o={0.6} />
      </Stage>
    );
  }
  const shahX = pop(t, wn(21) - 0.05), guns = wn(23) - 0.1;
  return (
    <Stage>
      <rect width={W} height={H} fill="#3a2a22" />
      {Array.from({ length: 30 }, (_, r) => <path key={r} d={`M -50 ${r * 60} H 1130`} stroke="#2a1c16" strokeWidth={4} />)}
      {Array.from({ length: 30 }, (_, r) => Array.from({ length: 10 }, (_, c) => <path key={`${r}-${c}`} d={`M ${c * 120 + (r % 2) * 60} ${r * 60} V ${r * 60 + 60}`} stroke="#2a1c16" strokeWidth={3} />))}
      <Cam z={lin(t, down, cl(2), 1.04, 1.12)} cx={540} cy={1000}>
        <Bulb x={540} y={560} t={t} />
        <ellipse cx={540} cy={1100} rx={620} ry={520} fill="#ffcc77" opacity={0.1} />
        {/* the Shah's portrait on the wall, crossed out */}
        <Framed x={540} y={780} w={200} k={pop(t, wn(19) - 0.2)} rot={-2}><Shah variant="uniform" /></Framed>
        <XMark x={540} y={790} k={shahX} s={0.75} />
        <At x={180} y={1470} h={800}><Founder seed={0} mood="stern" blink={blinkAt(t, 1)} look={0.6} talk={t > wn(19) && t < wn(23) ? talkAt(t) * 0.5 : 0} /></At>
        <At x={900} y={1470} h={780} flip><Founder seed={1} mood="stern" blink={blinkAt(t, 2)} look={0.5} /></At>
        <At x={540} y={1500} h={860}><Founder seed={2} mood="stern" blink={blinkAt(t, 3)} /></At>
        {/* the table */}
        <path d="M 120 1240 L 960 1240 L 1010 1300 L 70 1300 Z" fill="#6a4a2a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M 120 1300 V 1480 M 960 1300 V 1480" stroke="#4a3018" strokeWidth={18} />
        <Leaflets x={300} y={1236} s={0.7} n={4} />
        <g transform={`translate(0 ${lerp(t, guns, guns + 0.25, -500, 0)})`} opacity={t > guns ? 1 : 0}>
          <Pistol x={600} y={1226} s={1.1} />
          <g transform="translate(820 1232) rotate(-4)"><AK s={0.9} /></g>
        </g>
      </Cam>
      <Badge x={540} y={420} k={pop(t, wn(16) - 0.1)} text="سازمان مخفی" bg="#111" fg="#ffcc33" s={56} />
      <Badge x={540} y={420} k={pop(t, wn(22))} text="با اسلحه" s={64} />
      <Film t={t} o={0.7} />
      <Sepia o={0.14} />
      <Vignette o={0.65} />
    </Stage>
  );
};

// ── S2 «اسمش رو گذاشتن: سازمانِ مجاهدینِ خلق.» — under the bulb a typewriter types the name; the emblem is stamped onto
// the first leaflet and fills the frame.
const S2: React.FC = () => {
  const t = useT();
  const a = cl(2), nm = wn(27) - 0.05;
  const big = lerp(t, nm + 0.5, nm + 1.1, 0, 1);
  return (
    <Stage>
      <rect width={W} height={H} fill="#2a1e18" />
      <ellipse cx={540} cy={900} rx={700} ry={700} fill="#ffcc77" opacity={0.1} />
      <Cam z={lin(t, a, cl(3), 1.0, 1.1)} cx={540} cy={1000}>
        <rect x={-100} y={1150} width={1280} height={800} fill="#5a3e24" />
        <path d="M -100 1150 H 1180" stroke={INK} strokeWidth={6} />
        <Typewriter x={360} y={1180} s={1.1} t={t} page={lerp(t, a, nm, 0.2, 1)} />
        <g transform={`translate(780 ${1150 - 10}) rotate(4)`}>
          <rect x={-170} y={-230} width={340} height={260} fill="#f6f0e0" stroke={INK} strokeWidth={5} />
          <Txt x={0} y={-180} s={34}>اعلامیه</Txt>
          <MekEmblem x={0} y={-70} s={0.36 * pop(t, nm)} />
        </g>
      </Cam>
      <g opacity={big}>
        <rect width={W} height={H} fill="#f4efe2" opacity={0.92} />
        <MekEmblem x={540} y={860} s={1.55 * (0.8 + 0.2 * big)} />
      </g>
      <NameCard x={540} y={380} k={pop(t, nm)} name="سازمان مجاهدین خلق" />
      <Film t={t} o={0.6} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S3 «بانک می‌زدن، بمب می‌ذاشتن، و افسرهای آمریکایی رو توی تهران ترور کردن.» — three beats: masked men run out of a
// bank with sacks while the alarm flashes; a bomb by a wall goes off; an American officers' car is ambushed.
const S3: React.FC = () => {
  const t = useT();
  const a = cl(3), b1 = wn(32) - 0.05, b2 = wn(34) - 0.05;
  if (t < b1) {
    return (
      <Stage>
        <DaySky id="s3Sky" />
        <Cam z={lin(t, a, b1, 1.0, 1.05)} cx={540} cy={1100}>
          <OldTehran y={1300} />
          <Bank x={540} y={1300} s={1.05} alarm={t - a} />
          <rect x={-100} y={1300} width={1280} height={700} fill="#8a8a86" />
          <path d="M -100 1380 H 1180" stroke="#f4f4f0" strokeWidth={8} strokeDasharray="60 50" />
          <Shadow o={0.92}>
            {[0, 1].map((i) => (
              <Walker key={i} t={t * 1.6} t0={a * 1.6} t1={b1 * 1.6} x0={480 + i * 120} x1={1260 + i * 120} y0={1470} y1={1470} h0={760} h1={760} seed={i * 3}>
                <Founder seed={i} />
              </Walker>
            ))}
          </Shadow>
          {[0, 1].map((i) => <g key={i} transform={`translate(${lin(t, a, b1, 600 + i * 120, 1380 + i * 120)} 1200)`}><path d="M -40 0 Q -50 -80 0 -90 Q 50 -80 40 0 Z" fill="#c8b07a" stroke={INK} strokeWidth={4} /><path d="M -20 -86 L 20 -86" stroke="#6a4a2a" strokeWidth={8} /><Txt x={0} y={-30} s={40} fill="#3a5a2a">﷼</Txt></g>)}
        </Cam>
        <Badge x={540} y={420} k={pop(t, wn(30) - 0.05)} text="بانک" s={64} />
        <Film t={t} o={0.6} />
        <Sepia o={0.1} />
        <Vignette o={0.5} />
      </Stage>
    );
  }
  if (t < b2) {
    const go = wn(33) - 0.1;
    return (
      <Stage>
        <g transform={`translate(${shake(t, go, 0.6, 22)} ${shake(t, go + 0.05, 0.6, 16)})`}>
          <NightSkyB id="s3Sky2" />
          <OldTehran y={1300} night lit={0.4} />
          <rect x={-100} y={1300} width={1280} height={700} fill="#24221f" />
          {/* the bomb: a box with a ticking clock by the wall */}
          {t < go && <g transform="translate(540 1300)"><rect x={-90} y={-80} width={180} height={80} fill="#5a4a2a" stroke={INK} strokeWidth={5} /><circle cx={0} cy={-110} r={34} fill="#f4efe2" stroke={INK} strokeWidth={5} /><path d={`M 0 -110 L ${Math.sin(t * 12) * 24} ${-110 - Math.cos(t * 12) * 24}`} stroke="#c4161c" strokeWidth={4} /><path d="M -60 -80 Q -40 -130 -20 -140 M 60 -80 Q 40 -130 20 -140" stroke="#c4161c" strokeWidth={4} fill="none" /></g>}
          <Boom x={540} y={1260} t={t} at={go} s={2.2} />
        </g>
        <Flash t={t} at={go} d={0.3} color="#fff4d0" />
        <Badge x={540} y={420} k={pop(t, wn(32) - 0.05)} text="بمب" s={64} />
        <Vignette o={0.55} />
      </Stage>
    );
  }
  const hit = wn(40) - 0.1;
  const cx = t < hit ? lin(t, b2, hit, -400, 560) : 560 + lin(t, hit, hit + 0.4, 0, 30);
  return (
    <Stage>
      <g transform={`translate(${shake(t, hit, 0.5, 14)} 0)`}>
        <DaySky id="s3Sky3" />
        <Cam z={lin(t, b2, cl(4), 1.0, 1.08)} cx={540} cy={1150}>
          <OldTehran y={1240} />
          <rect x={-100} y={1240} width={1280} height={700} fill="#7a7a76" />
          <path d="M -100 1360 H 1180" stroke="#f4f4f0" strokeWidth={8} strokeDasharray="60 50" />
          <Sedan x={cx} y={1420} s={1.1} t={t < hit ? t : hit} c="#2a3a52" flag />
          {t > hit && <g><Smoke x={cx + 80} y={1260} t={t} s={1.2} color="#3a3634" o={0.7} />{[0, 1, 2].map((i) => <path key={i} d={`M ${cx - 60 + i * 70} 1270 l 20 30 l -26 10 l 22 24`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.8} />)}</g>}
        </Cam>
      </g>
      <Flash t={t} at={hit} d={0.22} />
      <Badge x={540} y={420} k={pop(t, wn(35) - 0.05)} text="افسران آمریکایی" bg="#1d2b4a" fg="#f4e6c0" s={56} />
      <Stamp x={540} y={640} k={pop(t, wn(40), 0.25)} text="ترور" />
      <Film t={t} o={0.5} />
      <Sepia o={0.1} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S4 «ساواک بنیان‌گذارهاشون رو گرفت، و اعدام کرد.» — night: SAVAK agents in dark glasses lead the three founders to a
// black car; then their three photos on a dark wall get black ribbons, and the stamp.
const S4: React.FC = () => {
  const t = useT();
  const a = cl(4), ex = wn(46) - 0.05;
  if (t < ex) {
    return (
      <Stage>
        <NightSkyB id="s4Sky" />
        <Cam z={lin(t, a, ex, 1.0, 1.06)} cx={540} cy={1100}>
          <OldTehran y={1280} night lit={0.2} />
          <rect x={-100} y={1280} width={1280} height={700} fill="#1e1c1a" />
          <Sedan x={900} y={1330} s={0.85} c="#111" dark />
          <path d="M 1150 1270 L 1500 1180 L 1500 1380 Z" fill="#fff6c0" opacity={0.15} />
          {[0, 1, 2].map((i) => <At key={i} x={140 + i * 250} y={1470} h={760}><Founder seed={i} mood="scared" blink={blinkAt(t, i)} look={-0.4} /></At>)}
          {[0, 1].map((i) => <At key={`s${i}`} x={260 + i * 260} y={1480} h={840}><Savaki hat={i === 0} /></At>)}
        </Cam>
        <NameCard x={540} y={400} k={pop(t, wn(42) - 0.05)} name="ساواک" sub="پلیس مخفی شاه" />
        <Film t={t} o={0.7} />
        <Sepia o={0.12} />
        <Vignette o={0.65} />
      </Stage>
    );
  }
  return (
    <Stage>
      <rect width={W} height={H} fill="#16120f" />
      <Cam z={lin(t, ex, cl(5), 1.0, 1.08)} cx={540} cy={960}>
        {[0, 1, 2].map((i) => (
          <g key={i} style={{ filter: `grayscale(${lerp(t, ex + 0.3, ex + 1.2, 0, 1)})` }}>
            <Framed x={200 + i * 340} y={900 + (i === 1 ? -40 : 0)} w={250} k={pop(t, ex + i * 0.12)} rot={[-3, 1, 4][i]}><Founder seed={i} mood="neutral" /></Framed>
            <Ribbon x={200 + i * 340} y={900 + (i === 1 ? -40 : 0)} w={250} />
          </g>
        ))}
        <Candle x={540} y={1360} t={t} s={1.3} />
      </Cam>
      <DateTag x={540} y={420} k={pop(t, ex + 0.2)} text="۱۳۵۱" />
      <Stamp x={540} y={1290} k={pop(t, wn(47) + 0.1, 0.3)} text="اعدام" s={90} />
      <Film t={t} o={0.6} />
      <Vignette o={0.65} />
    </Stage>
  );
};

// ── S5 «ولی مسعود رجوی اعدام نشد؛ حکمش شد حبسِ ابد.» — young Rajavi in a cell, a shaft of light from the high window;
// the bars, the name card, then the verdict stamp.
const S5: React.FC = () => {
  const t = useT();
  const a = cl(5);
  return (
    <Stage>
      <rect width={W} height={H} fill="#3a3a3e" />
      {Array.from({ length: 14 }, (_, r) => <path key={r} d={`M -50 ${r * 110 + 40} H 1130`} stroke="#2e2e32" strokeWidth={5} />)}
      <rect x={640} y={300} width={220} height={160} fill="#9ac0e0" stroke={INK} strokeWidth={8} />
      {[690, 750, 810].map((x) => <path key={x} d={`M ${x} 300 V 460`} stroke="#2a2a2e" strokeWidth={12} />)}
      <path d="M 640 460 L 860 460 L 560 1460 L 140 1460 Z" fill="#fff4d0" opacity={0.12} />
      <rect x={-100} y={1440} width={1280} height={500} fill="#2a2a2c" />
      <Cam z={lin(t, a, cl(6), 1.05, 1.0)} cx={540} cy={1100}>
        <At x={420} y={1470} h={900}><Rajavi variant="young" mood="stern" blink={blinkAt(t, 2)} look={0.3} /></At>
        <rect x={700} y={1320} width={300} height={40} fill="#5a4a3a" stroke={INK} strokeWidth={4} />
        <path d="M 720 1360 V 1450 M 980 1360 V 1450" stroke="#3a2a1a" strokeWidth={12} />
      </Cam>
      <CellBars x0={-40} x1={1120} y0={-40} y1={1480} drop={1} n={9} />
      <NameCard x={540} y={420} k={pop(t, wn(50) - 0.05)} name="مسعود رجوی" sub="اعدام نشد" />
      <Stamp x={540} y={700} k={pop(t, wn(56), 0.3)} text="حبس ابد" s={84} />
      <Film t={t} o={0.6} />
      <Sepia o={0.12} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S6 «سالِ ۱۹۷۹ انقلاب شد؛ رجوی از زندان بیرون اومد، و شد رهبرِ مجاهدین.» — the revolution: the street full of people,
// placards of 1357 and framed portraits of Khomeini (only as pictures) over their heads; the prison gate opens and
// Rajavi walks out into the crowd; then he speaks under the MEK flag as their leader.
const S6: React.FC = () => {
  const t = useT();
  const a = cl(6), out = wn(68) - 0.05, lead = wn(74) - 0.05;
  if (t < out) {
    return (
      <Stage>
        <Sky top="#8ab0d0" bot="#e8e4d8" id="s6Sky" />
        <Cam z={lin(t, a, out, 1.0, 1.06)} cx={540} cy={1000}>
          <OldTehran y={1140} />
          <Banner x={540} y={720} w={980} text="استقلال، آزادی، جمهوری اسلامی" t={t} s={50} />
          <path d="M 50 720 L -100 620 M 1030 720 L 1180 620" stroke="#5a4a3a" strokeWidth={6} />
          {[[120, 940, -6], [420, 900, 4], [700, 930, -3], [960, 910, 5]].map(([x, y, r], i) => (
            i % 2 === 0
              ? <KhomeiniPortrait key={i} x={x} y={y + Math.sin(t * 3 + i) * 10} w={190} rot={r + Math.sin(t * 2 + i) * 2} stick />
              : <Placard key={i} x={x} y={y + 40 + Math.sin(t * 3 + i) * 10} text={i === 1 ? "استقلال، آزادی" : "مرگ بر شاه"} rot={r} s={0.95} w={330} />
          ))}
          <Crowd y={1260} rows={4} n={8} s={1.25} t={t} cheer={1} />
        </Cam>
        <YearCard x={540} y={400} k={pop(t, wn(59) - 0.1)} text="۱۹۷۹" />
        <Badge x={540} y={570} k={pop(t, wn(66) - 0.05)} text="انقلاب" s={60} />
        <Film t={t} o={0.6} />
        <Sepia o={0.1} />
        <Vignette o={0.45} />
      </Stage>
    );
  }
  if (t < lead) {
    const op = lerp(t, out, out + 0.6, 0, 1);
    return (
      <Stage>
        <Sky top="#8ab0d0" bot="#f0e8d8" id="s6Sky2" />
        <rect x={-100} y={500} width={1280} height={960} fill="#8a7a64" />
        {Array.from({ length: 12 }, (_, r) => <path key={r} d={`M -100 ${520 + r * 80} H 1180`} stroke="#6a5a48" strokeWidth={4} />)}
        <rect x={-100} y={460} width={1280} height={50} fill="#6a5a48" stroke={INK} strokeWidth={5} />
        <Txt x={540} y={440} s={52} fill="#f4efe2" stroke="#000" sw={8}>زندان</Txt>
        <Cam z={lin(t, out, lead, 1.0, 1.08)} cx={540} cy={1150}>
          {/* the iron gate swings open; daylight beyond */}
          <rect x={300} y={820} width={480} height={640} fill="#fff8e0" />
          <Crowd y={1400} rows={2} n={6} s={0.8} t={t} cheer={1} x0={330} x1={750} />
          <g transform={`translate(300 820) scale(${1 - op * 0.85} 1)`}><rect width={240} height={640} fill="#3a3a3e" stroke={INK} strokeWidth={6} />{[40, 100, 160, 200].map((x) => <path key={x} d={`M ${x} 0 V 640`} stroke="#2a2a2e" strokeWidth={10} />)}</g>
          <g transform={`translate(780 820) scale(${-(1 - op * 0.85)} 1)`}><rect width={240} height={640} fill="#3a3a3e" stroke={INK} strokeWidth={6} />{[40, 100, 160, 200].map((x) => <path key={x} d={`M ${x} 0 V 640`} stroke="#2a2a2e" strokeWidth={10} />)}</g>
          <rect x={-100} y={1440} width={1280} height={500} fill="#6a6660" />
          <Walker t={t} t0={out + 0.3} t1={lead + 0.3} x0={400} x1={640} y0={1470} y1={1480} h0={760} h1={880} seed={1}>
            <Rajavi variant="young" mood="smile" blink={blinkAt(t, 1)} wave={lerp(t, out + 0.8, out + 1.2, 0, 0.8)} />
          </Walker>
        </Cam>
        <Badge x={540} y={600} k={pop(t, wn(71) - 0.1)} text="آزاد شد" bg="#1f7a4a" s={58} />
        <Film t={t} o={0.5} />
        <Vignette o={0.45} />
      </Stage>
    );
  }
  return (
    <Stage>
      <Sky top="#2a3a5a" bot="#c8a080" id="s6Sky3" />
      <Cam z={lin(t, lead, cl(7), 1.04, 1.0)} cx={540} cy={1100}>
        <MekFlag x={140} y={560} w={330} t={t} />
        <MekFlag x={640} y={540} w={330} t={t + 1} />
        <rect x={180} y={1180} width={720} height={60} fill="#5a3a22" stroke={INK} strokeWidth={5} />
        <At x={540} y={1200} h={820}><Rajavi variant="young" mood="stern" talk={talkAt(t) * 0.7} blink={blinkAt(t, 3)} wave={0.6 + Math.sin(t * 3) * 0.1} /></At>
        <Podium x={540} y={1250} s={1.0} />
        <Crowd y={1380} rows={3} n={8} s={1.15} t={t} cheer={0.9} />
      </Cam>
      <NameCard x={540} y={380} k={pop(t, wn(75) - 0.05)} name="رهبر مجاهدین" />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S7 «سی‌امِ خردادِ شصت، مجاهدین علیه جمهوری اسلامی اسلحه برداشتن.» — the street fight of June 1981: burning tyres,
// young men with rifles behind an overturned car, muzzle flashes, black smoke over the city.
const S7: React.FC = () => {
  const t = useT();
  const a = cl(7), arm = wn(84) - 0.1;
  return (
    <Stage>
      <g transform={`translate(${shake(t, arm, 0.5, 10)} 0)`}>
        <Sky top="#5a5048" bot="#c8a888" id="s7Sky" />
        <Smoke x={240} y={700} t={t} s={2.6} color="#1e1a18" o={0.75} />
        <Smoke x={860} y={640} t={t + 2} s={3} color="#1e1a18" o={0.75} />
        <Cam z={lin(t, a, cl(8), 1.0, 1.08)} cx={540} cy={1150}>
          <OldTehran y={1180} />
          <rect x={-100} y={1180} width={1280} height={700} fill="#6a6660" />
          <Flames x={150} y={1240} w={140} h={140} t={t} />
          <Flames x={940} y={1250} w={120} h={120} t={t + 1} />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <At x={200 + i * 260} y={1470} h={780}><Founder seed={i + 3} mood="stern" blink={blinkAt(t, i)} /></At>
              {t > arm && <g transform={`translate(${260 + i * 260} 1180) rotate(-6)`}><AK s={0.8} /></g>}
              {t > arm && <Muzzle x={260 + i * 260 + 190} y={1150} t={t} seed={i} />}
            </g>
          ))}
          {/* overturned car as a barricade */}
          <g transform="translate(560 1450) rotate(180) scale(0.9 0.9)"><Sedan x={0} y={0} c="#7a6a4a" /></g>
        </Cam>
      </g>
      <DateTag x={540} y={400} k={pop(t, wn(77) - 0.1)} text="۳۰ خرداد ۱۳۶۰" />
      <Badge x={540} y={570} k={pop(t, wn(81) - 0.05)} text="علیه جمهوری اسلامی" bg="#111" fg="#ffcc33" s={50} />
      <Film t={t} o={0.5} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S8 «یه ماه بعد، رجوی با یه بوئینگِ نیروی هوایی، همراهِ بنی‌صدر به پاریس فرار کرد.» — night: the grey air-force 707
// rolls and lifts off nose first, two lit windows show Rajavi and Banisadr; then dawn over Paris, the plane passes the
// Eiffel Tower.
const S8: React.FC = () => {
  const t = useT();
  const a = cl(8), par = wn(98) - 0.1;
  if (t < par) {
    const k = lin(t, a, par, 0, 1);
    const px = -380 + k * 1500, py = 1300 - Math.max(0, k - 0.35) * 900;
    return (
      <Stage>
        <NightSkyB id="s8Sky" top="#04060e" bot="#1a2a48" />
        <Moon x={860} y={330} r={44} />
        <path d="M -100 1200 L 200 1110 L 420 1160 L 700 1080 L 1180 1170 L 1180 1300 L -100 1300 Z" fill="#141c2e" />
        <rect x={-100} y={1300} width={1280} height={700} fill="#1a1e26" />
        <path d="M -100 1370 H 1180" stroke="#f4f4f0" strokeWidth={6} strokeDasharray="70 60" opacity={0.6} />
        {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={i * 100} cy={1330} r={6} fill="#ffcc66" opacity={0.8} />)}
        <AirForce707 x={px} y={py} s={1.35} rot={-Math.max(0, Math.min(1, (k - 0.3) * 4)) * 12} gear={k < 0.55} lit />
        <PhotoFrame x={300} y={820} w={230} h={230} k={pop(t, wn(89) - 0.1)} rot={-4} label="رجوی">
          <rect width={230} height={230} fill="#ffe8b0" /><Crop x={0} y={0} w={230} h={230} vy={60} vh={420}><Rajavi variant="young" mood="stern" /></Crop>
        </PhotoFrame>
        <PhotoFrame x={780} y={820} w={230} h={230} k={pop(t, wn(96) - 0.1)} rot={4} label="بنی‌صدر">
          <rect width={230} height={230} fill="#ffe8b0" /><Crop x={0} y={0} w={230} h={230} vy={60} vh={420}><Banisadr mood="neutral" /></Crop>
        </PhotoFrame>
        <DateTag x={540} y={400} k={pop(t, a + 0.1)} text="یک ماه بعد" />
        <Badge x={540} y={560} k={pop(t, wn(92) - 0.05)} text="بوئینگ نیروی هوایی" bg="#1d2b4a" fg="#f4e6c0" s={48} />
        <Vignette o={0.55} />
      </Stage>
    );
  }
  return (
    <Stage>
      <Sky top="#4a6a9a" bot="#f4c890" id="s8Sky2" />
      <Sun x={240} y={1100} r={90} c="#ffe0a0" />
      <Clouds t={t} y={500} o={0.5} />
      <Eiffel x={720} y={1460} s={1.05} color="#5a4a40" />
      <Skyline y={1460} c="#7a6a70" />
      <rect x={-100} y={1460} width={1280} height={500} fill="#5a5460" />
      <AirForce707 x={lin(t, par, cl(9) + 0.3, -300, 1300)} y={lin(t, par, cl(9), 560, 470)} s={0.9} rot={-3} />
      <Badge x={540} y={420} k={pop(t, wn(98) - 0.05)} text="پاریس" s={64} bg="#1d2b4a" fg="#f4e6c0" />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S9 «خلبانش همون کسی بود که دو سال قبل، شاه رو از ایران بیرون برده بود.» — the pilot by his plane; a photo of the
// Shah leaving in January 1979 pops beside him, an arrow joins the two.
const S9: React.FC = () => {
  const t = useT();
  const a = cl(9);
  return (
    <Stage>
      <NightSkyB id="s9Sky" top="#060a16" bot="#2a3450" />
      <Cam z={lin(t, a, cl(10), 1.0, 1.08)} cx={540} cy={1100}>
        <AirForce707 x={620} y={1080} s={1.7} gear lit />
        <rect x={-100} y={1300} width={1280} height={700} fill="#1e222a" />
        <At x={300} y={1470} h={900}><Pilot mood="stern" blink={blinkAt(t, 1)} look={0.5} /></At>
      </Cam>
      <NamePlate x={300} y={420} k={pop(t, wn(101) - 0.05)} text="خلبان" s={0.9} />
      <Framed x={790} y={700} w={260} k={pop(t, wn(109) - 0.15)} rot={4} label="شاه، ۱۳۵۷"><Shah variant="flight" /></Framed>
      <Arrow pts={[[420, 520], [560, 480], [640, 560]]} k={lerp(t, wn(109), wn(109) + 0.5, 0, 1)} c="#ffcc33" w={12} />
      <Badge x={540} y={1340} k={pop(t, wn(106) - 0.05)} text="دو سال قبل" bg="#111" fg="#ffcc33" s={52} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S10 «توی ایران، انفجار پشتِ انفجار؛ هر جا می‌تونستن حمله می‌کردن.» — Tehran at night: one blast, then another and
// another across the skyline, black smoke rolling up.
const S10: React.FC = () => {
  const t = useT();
  const a = cl(10);
  const booms = [wn(118) - 0.05, wn(120) - 0.05, wn(123) - 0.05, wn(124) + 0.1];
  return (
    <Stage>
      <g transform={`translate(${booms.reduce((s, b) => s + shake(t, b, 0.5, 14), 0)} 0)`}>
        <NightSkyB id="s10Sky" top="#0a0608" bot="#3a1e1a" />
        <Cam z={lin(t, a, cl(11), 1.0, 1.1)} cx={540} cy={1100}>
          <TehranNight y={1300} lit={0.6} />
          {booms.map((b, i) => <Boom key={i} x={[260, 760, 480, 940][i]} y={[1180, 1150, 1240, 1220][i]} t={t} at={b} s={[1.4, 1.6, 1.2, 1.0][i]} />)}
          <rect x={-100} y={1300} width={1280} height={700} fill="#14100e" />
        </Cam>
      </g>
      {booms.map((b, i) => <Flash key={i} t={t} at={b} d={0.2} color="#ffd8a0" />)}
      <Badge x={540} y={420} k={pop(t, wn(118) - 0.05)} text="انفجار پشت انفجار" s={58} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S11 «توی پاریس، رجوی عاشقِ مریم شد؛ زنِ یکی از نزدیک‌ترین هم‌رزم‌هاش.» — a Paris street at dusk, the Eiffel Tower;
// Rajavi on the left looks across at Maryam, standing with her husband; a heart pops over him.
const S11: React.FC = () => {
  const t = useT();
  const a = cl(11);
  return (
    <Stage>
      <Sky top="#3a3a6a" bot="#f0a888" id="s11Sky" />
      <Cam z={lin(t, a, cl(12), 1.0, 1.06)} cx={540} cy={1100}>
        <Eiffel x={560} y={1220} s={0.95} color="#4a3e40" />
        <Skyline y={1230} c="#5a4a5a" lit={0.4} />
        <rect x={-100} y={1230} width={1280} height={700} fill="#7a6a6a" />
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${-100 + i * 140} 1240 L ${-160 + i * 160} 1500`} stroke="#6a5a5a" strokeWidth={3} />)}
        <Lamp x={120} y={980} on={0.8} />
        <At x={210} y={1470} h={880}><Rajavi variant="suit" mood="smile" blink={blinkAt(t, 1)} look={1} /></At>
        <At x={660} y={1470} h={820} flip><Maryam variant="young" mood="neutral" blink={blinkAt(t, 2)} look={-0.6} /></At>
        <At x={900} y={1470} h={860} flip><Comrade mood="neutral" blink={blinkAt(t, 3)} look={-0.3} /></At>
      </Cam>
      <NamePlate x={660} y={420} k={pop(t, wn(130) - 0.1)} text="مریم" s={0.9} />
      <Heart x={240} y={640} k={pop(t, wn(129) - 0.05)} s={1.3 + Math.sin(t * 8) * 0.06} />
      <Badge x={780} y={600} k={pop(t, wn(135) - 0.1)} text="همسر هم‌رزمش" bg="#1d2b4a" fg="#f4e6c0" s={46} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S12 «به دستورِ مسعود، مریم از شوهرش طلاق گرفت، و زنِ اون شد.» — Massoud points; the marriage paper tears in two in
// front of the husband; then Massoud and Maryam stand together, two rings.
const S12: React.FC = () => {
  const t = useT();
  const a = cl(12), wed = wn(145) - 0.05;
  if (t < wed) {
    return (
      <Stage>
        <rect width={W} height={H} fill="#3a3040" />
        <rect x={-100} y={1300} width={1280} height={700} fill="#2a2430" />
        <Cam z={lin(t, a, wed, 1.0, 1.06)} cx={540} cy={1100}>
          <At x={200} y={1470} h={860}><Rajavi variant="suit" mood="stern" blink={blinkAt(t, 1)} look={1} wave={lerp(t, wn(138) - 0.2, wn(138) + 0.2, 0, 1)} talk={t > wn(137) && t < wn(140) ? talkAt(t) * 0.6 : 0} /></At>
          <At x={620} y={1470} h={800} flip><Maryam variant="young" mood="neutral" blink={blinkAt(t, 2)} look={-0.8} /></At>
          <At x={890} y={1470} h={860} flip><Comrade mood="scared" blink={blinkAt(t, 3)} look={-0.5} /></At>
        </Cam>
        <Doc x={760} y={720} k={pop(t, wn(140) - 0.2)} s={0.8} title="عقدنامه" tear={lerp(t, wn(143), wn(143) + 0.4, 0, 1)} />
        <Badge x={540} y={420} k={pop(t, wn(138) - 0.1)} text="به دستور مسعود" bg="#111" fg="#ffcc33" s={54} />
        <Stamp x={760} y={1080} k={pop(t, wn(143) + 0.1, 0.3)} text="طلاق" />
        <Vignette o={0.55} />
      </Stage>
    );
  }
  return (
    <Stage>
      <Sky top="#4a3a5a" bot="#e8b898" id="s12Sky" />
      <Rays x={540} y={900} t={t} o={0.18} />
      <rect x={-100} y={1300} width={1280} height={700} fill="#5a4a50" />
      <Cam z={lin(t, wed, cl(13), 1.0, 1.06)} cx={540} cy={1100}>
        <At x={380} y={1470} h={900}><Rajavi variant="suit" mood="smile" blink={blinkAt(t, 1)} look={0.6} /></At>
        <At x={700} y={1470} h={820} flip><Maryam variant="young" mood="smile" blink={blinkAt(t, 2)} look={0.4} /></At>
        <g opacity={0.9}><At x={1000} y={1500} h={700} flip><Comrade mood="scared" blink={blinkAt(t, 3)} /></At></g>
      </Cam>
      {[0, 1].map((i) => <g key={i} transform={`translate(${510 + i * 60} 560) scale(${pop(t, wed + 0.2 + i * 0.1)})`}><circle r={46} fill="none" stroke="#d4af37" strokeWidth={14} /><circle r={46} fill="none" stroke={INK} strokeWidth={3} /></g>)}
      <Heart x={1000} y={780} k={pop(t, wed + 0.4)} s={0.8} broken={lerp(t, wed + 0.6, wed + 1.1, 0, 1)} />
      <Badge x={540} y={400} k={pop(t, wn(146) - 0.05)} text="زن مسعود شد" s={58} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S13 «رجوی اسمش رو گذاشت: «انقلابِ ایدئولوژیک».» — a hall: the banner unrolls over the stage, Massoud and Maryam
// side by side under it, the members below applaud with flags.
const S13: React.FC = () => {
  const t = useT();
  const a = cl(13), ban = wn(153) - 0.1;
  return (
    <Stage>
      <rect width={W} height={H} fill="#2a1a1e" />
      <ellipse cx={540} cy={800} rx={620} ry={500} fill="#ffcc77" opacity={0.1} />
      <Cam z={lin(t, a, cl(14), 1.0, 1.06)} cx={540} cy={1000}>
        {[0, 1].map((i) => <MekFlag key={i} x={i ? 840 : 50} y={560} w={190} t={t + i} />)}
        <rect x={60} y={1060} width={960} height={40} fill="#6a2a2a" stroke={INK} strokeWidth={5} />
        <At x={400} y={1100} h={640}><Rajavi variant="suit" mood="smile" blink={blinkAt(t, 1)} wave={0.5 + Math.sin(t * 3) * 0.15} talk={t < ban + 0.3 ? talkAt(t) * 0.6 : 0} /></At>
        <At x={680} y={1100} h={590} flip><Maryam variant="young" mood="smile" blink={blinkAt(t, 2)} /></At>
        <Crowd y={1360} rows={3} n={8} s={1.1} t={t} cheer={lerp(t, ban, ban + 0.4, 0, 1)} />
      </Cam>
      <g transform={`translate(540 360) scale(${lerp(t, ban, ban + 0.35, 0, 1)} 1)`}>
        <Banner x={0} y={0} w={940} text="انقلاب ایدئولوژیک" bg="#b8141c" fg="#fff" t={t} s={64} />
      </g>
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S14 «سالِ ۱۹۸۶، وسطِ جنگ، به ایران خیانت کردن، و رفتن عراق؛ پیشِ صدام حسین.» — the war front in smoke; Rajavi walks
// past the border post toward the Iraqi flag; then in Baghdad he stands face to face with Saddam.
const S14: React.FC = () => {
  const t = useT();
  const a = cl(14), cross = wn(165) - 0.05, meet = wn(172) - 0.05;
  if (t < cross) {
    return (
      <Stage>
        <Sky top="#6a5a4a" bot="#d8b890" id="s14Sky" />
        <Smoke x={300} y={900} t={t} s={2.4} color="#3a3430" o={0.7} />
        <Smoke x={820} y={860} t={t + 3} s={2.8} color="#3a3430" o={0.7} />
        <Cam z={lin(t, a, cross, 1.0, 1.06)} cx={540} cy={1150}>
          <Hills y={1200} c="#a88a64" seed={2} />
          <Desert y={1200} c="#c8a878" c2="#b8966a" />
          <Sandbags x={80} y={1340} n={9} rows={3} />
          <Boom x={760} y={1180} t={t} at={a + 0.6} s={1.1} />
          <Boom x={300} y={1150} t={t} at={wn(163)} s={0.9} />
          <Wire x0={-60} x1={1140} y={1440} />
        </Cam>
        <YearCard x={540} y={400} k={pop(t, wn(156) - 0.1)} text="۱۹۸۶" />
        <Badge x={540} y={570} k={pop(t, wn(163) - 0.05)} text="وسط جنگ" s={58} />
        <Film t={t} o={0.5} />
        <Vignette o={0.55} />
      </Stage>
    );
  }
  if (t < meet) {
    return (
      <Stage>
        <Sky top="#7a9ab8" bot="#e8d8b8" id="s14Sky2" />
        <Hills y={1250} c="#b89a74" seed={4} />
        <Desert y={1250} />
        <IraqFlag x={860} y={640} w={240} t={t} />
        <g transform="translate(540 1460)">
          <rect x={-16} y={-820} width={32} height={820} fill="#e8e4dc" stroke={INK} strokeWidth={4} />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={-16} y={-820 + i * 104} width={32} height={52} fill="#c4161c" />)}
          <rect x={-150} y={-900} width={300} height={90} rx={10} fill="#f4efe2" stroke={INK} strokeWidth={5} />
          <Txt x={0} y={-840} s={52}>مرز</Txt>
        </g>
        <Walker t={t} t0={cross} t1={meet + 0.3} x0={120} x1={760} y0={1470} y1={1470} h0={820} h1={820} seed={2}>
          <Rajavi variant="suit" mood="stern" blink={blinkAt(t, 1)} look={1} />
        </Walker>
        <Stamp x={300} y={440} k={pop(t, wn(167) - 0.05, 0.3)} text="خیانت" s={84} />
        <Badge x={760} y={440} k={pop(t, wn(171) - 0.1)} text="عراق" bg="#111" fg="#fff" s={58} />
        <Vignette o={0.45} />
      </Stage>
    );
  }
  return (
    <Stage>
      <rect width={W} height={H} fill="#e8dcc0" />
      {Array.from({ length: 6 }, (_, i) => <g key={i}><rect x={i * 200 - 40} y={300} width={60} height={1160} fill="#d8c8a0" stroke={INK} strokeWidth={4} /><path d={`M ${i * 200 - 40} 330 H ${i * 200 + 20}`} stroke={INK} strokeWidth={3} /></g>)}
      <rect x={-100} y={1440} width={1280} height={500} fill="#8a2a2a" />
      <Cam z={lin(t, meet, cl(15), 1.0, 1.06)} cx={540} cy={1100}>
        <IraqFlag x={460} y={480} w={180} t={t} />
        <MekFlag x={620} y={480} w={180} t={t + 1} />
        <At x={300} y={1470} h={880}><Rajavi variant="suit" mood="smile" blink={blinkAt(t, 1)} look={1} /></At>
        <At x={790} y={1470} h={920} flip><Saddam variant="uniform" mood="smug" blink={blinkAt(t, 2)} look={-1} /></At>
      </Cam>
      <NamePlate x={790} y={400} k={pop(t, wn(173) - 0.05)} text="صدام حسین" s={0.85} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S15 «صدام بهشون پادگان داد، تانک داد، اسلحه داد.» — three quick gifts: the camp gate under the MEK flag, a column of
// tanks rolling in nose first, crates of rifles prised open.
const S15: React.FC = () => {
  const t = useT();
  const a = cl(15), g1 = wn(177) - 0.1, g2 = wn(179) - 0.1, g3 = wn(181) - 0.1;
  return (
    <Stage>
      <Sky top="#7ab0d8" bot="#f0e0c0" id="s15Sky" />
      <Sun x={880} y={360} r={70} />
      <Cam z={lin(t, a, cl(16), 1.0, 1.06)} cx={540} cy={1150}>
        <Hills y={1180} c="#c8a878" seed={6} amp={0.6} />
        <Desert y={1180} c="#d8b880" c2="#c8a46a" />
        <g transform={`translate(0 ${(1 - pop(t, g1)) * 80})`} opacity={fade(t, g1, g1 + 0.2)}>
          <Barracks x={170} y={1180} s={0.7} />
          <CampGate x={560} y={1200} s={0.85} label="پادگان" t={t} />
          <Barracks x={950} y={1180} s={0.7} />
        </g>
        {t > g2 && [0, 1].map((i) => <T55 key={i} x={lin(t, g2, g2 + 2.2, -300 - i * 420, 1300 - i * 420)} y={1380 + i * 10} s={0.7} t={t} dust />)}
        {t > g3 && [0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${250 + i * 290} ${1460}) scale(${pop(t, g3 + i * 0.08)})`}>
            <rect x={-120} y={-110} width={240} height={110} fill="#6a6a3e" stroke={INK} strokeWidth={5} />
            <path d="M -120 -110 L -100 -160 L 140 -150 L 120 -110 Z" fill="#7a7a4a" stroke={INK} strokeWidth={4} />
            {[0, 1, 2].map((k) => <g key={k} transform={`translate(${-80 + k * 50} -100) rotate(-70)`}><AK s={0.4} /></g>)}
          </g>
        ))}
      </Cam>
      <Chip x={180} y={480} k={pop(t, g1)} label="پادگان"><path d="M -60 30 L 0 -40 L 60 30 Z M -40 30 V 60 H 40 V 30" fill="#c8b890" stroke={INK} strokeWidth={6} /></Chip>
      <Chip x={540} y={480} k={pop(t, g2)} label="تانک"><g transform="translate(0 20) scale(0.3)"><T55 x={0} y={60} /></g></Chip>
      <Chip x={900} y={480} k={pop(t, g3)} label="اسلحه"><g transform="translate(-40 10) scale(0.55)"><AK /></g></Chip>
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S16 «سالِ ۱۹۸۸، ایران آتش‌بس رو قبول کرد؛ و مسعود با غرور گفت: «تا چند روزِ دیگه، می‌رسیم تهران!»» — the newspaper
// headline of the ceasefire; then Massoud in uniform before rows of fighters, proud, pointing east: the speech bubble and
// a road sign to Tehran.
const S16: React.FC = () => {
  const t = useT();
  const a = cl(16), sp = wn(196) - 0.05;
  if (t < sp) {
    return (
      <Stage>
        <rect width={W} height={H} fill="#3a2e24" />
        <Cam z={lin(t, a, sp, 1.0, 1.08)} cx={540} cy={1000}>
          <News x={540} y={1000} k={pop(t, a + 0.2)} name="روزنامه" head="آتش‌بس" sub="ایران قطعنامه‌ی ۵۹۸ را پذیرفت" s={1.15} />
        </Cam>
        <YearCard x={540} y={380} k={pop(t, wn(184) - 0.1)} text="۱۹۸۸" />
        <Film t={t} o={0.5} />
        <Vignette o={0.55} />
      </Stage>
    );
  }
  const q = wn(201) - 0.1;
  return (
    <Stage>
      <Sky top="#6a8ab0" bot="#f0d8b0" id="s16Sky" />
      <Cam z={lin(t, sp, cl(17), 1.0, 1.08)} cx={540} cy={1150}>
        <Hills y={1200} c="#b89a70" seed={1} amp={0.7} />
        <Desert y={1200} />
        <MekFlag x={80} y={560} w={240} t={t} />
        <RoadSign x={900} y={1080} k={pop(t, q + 0.6)} text="تهران" s={0.9} />
        <rect x={150} y={1220} width={420} height={50} fill="#8a6a44" stroke={INK} strokeWidth={5} />
        <At x={360} y={1240} h={680}><Rajavi variant="uniform" mood={t > q ? "smile" : "stern"} blink={blinkAt(t, 1)} look={1} wave={lerp(t, q - 0.2, q + 0.3, 0, 1)} talk={t > q ? talkAt(t) * 0.8 : 0} /></At>
        {[0, 1, 2, 3, 4, 5].map((i) => <At key={i} x={60 + i * 190} y={1480 + (i % 2) * 20} h={560} flip={i < 3 ? false : true}><Fighter kind={i % 3 === 1 ? "woman" : "man"} seed={i} rifle={i % 2 === 0} mood="neutral" blink={blinkAt(t, i)} /></At>)}
      </Cam>
      <Bubble x={560} y={400} k={pop(t, q)} text="تا چند روز دیگه، می‌رسیم تهران!" s={48} dir={-1} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S17 «هزاران نفر از مرز رد شدن؛ و توی چند روز شکست خوردن.» — a column of tanks and trucks under MEK flags drives
// east past the border sign; then the air strikes: blasts along the road, the column burns and stops.
const S17: React.FC = () => {
  const t = useT();
  const a = cl(17), lost = wn(213) - 0.05;
  const k = lin(t, a, lost, 0, 1);
  if (t < lost) {
    return (
      <Stage>
        <Sky top="#7aa8d0" bot="#f0e0c8" id="s17Sky" />
        <Hills y={1150} c="#8a9a70" seed={3} />
        <Hills y={1220} c="#a8a878" seed={7} amp={0.6} />
        <rect x={-100} y={1220} width={1280} height={800} fill="#b8a880" />
        <path d="M -100 1340 H 1180 V 1440 H -100 Z" fill="#5a5a58" />
        <RoadSign x={980} y={1200} k={pop(t, wn(210) - 0.1)} text="ایران" s={0.75} />
        {[0, 1, 2].map((i) => <T55 key={i} x={-200 + k * 900 - i * 420} y={1420} s={0.62} t={t} dust />)}
        {[0, 1].map((i) => <g key={`g${i}`}><GunTruck x={-500 + k * 900 - i * 420} y={1340} s={0.5} t={t} /><MekFlag x={-560 + k * 900 - i * 420} y={1050} w={90} t={t + i} /></g>)}
        <Badge x={540} y={420} k={pop(t, wn(207) - 0.05)} text="هزاران نفر" s={64} />
        <Vignette o={0.4} />
      </Stage>
    );
  }
  const bs = [lost + 0.1, lost + 0.6, wn(216) - 0.1, wn(217)];
  return (
    <Stage>
      <g transform={`translate(${bs.reduce((s, b) => s + shake(t, b, 0.5, 14), 0)} 0)`}>
        <Sky top="#3a3030" bot="#a88868" id="s17Sky2" />
        <Hills y={1150} c="#5a5a48" seed={3} />
        <rect x={-100} y={1220} width={1280} height={800} fill="#7a6a54" />
        <path d="M -100 1340 H 1180 V 1440 H -100 Z" fill="#3a3a38" />
        {[0, 1, 2].map((i) => <g key={i} style={{ filter: "brightness(0.45)" }}><T55 x={700 - i * 360} y={1420} s={0.62} /></g>)}
        {[0, 1, 2].map((i) => <Flames key={`f${i}`} x={700 - i * 360} y={1330} w={120} h={110} t={t + i} />)}
        {bs.map((b, i) => <Boom key={`b${i}`} x={[300, 820, 520, 120][i]} y={[1330, 1300, 1380, 1340][i]} t={t} at={b} s={1.1} />)}
        <ParadeJet x={lin(t, lost, lost + 1.4, -300, 1400)} y={500} s={0.8} smoke="#888" />
      </g>
      {bs.map((b, i) => <Flash key={i} t={t} at={b} d={0.18} color="#ffd8a0" />)}
      <Stamp x={540} y={460} k={pop(t, wn(217) - 0.05, 0.3)} text="شکست" s={90} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S18 «توی اردوگاهِ اشرف، اعضا باید از همسرشون جدا می‌شدن؛ تلفن و رادیو ممنوع بود؛ و هر روز، جلوی جمع، حتی
// فکرهاشون رو اعتراف می‌کردن.» — the camp gate; a husband and wife in khaki pulled apart as a fence rises between them;
// phone and radio crossed out; a member stands in a circle of seated comrades confessing, Massoud's portrait on the wall.
const S18: React.FC = () => {
  const t = useT();
  const a = cl(18), b1 = wn(228) - 0.05, b2 = wn(233) - 0.05;
  if (t < b1) {
    const sep = lerp(t, wn(225) - 0.2, wn(226) + 0.2, 0, 1);
    return (
      <Stage>
        <Sky top="#8ab8e0" bot="#f4e4c8" id="s18Sky" />
        <Cam z={lin(t, a, b1, 1.0, 1.05)} cx={540} cy={1150}>
          <Desert y={1180} c="#d8bc88" c2="#c8a670" />
          <Barracks x={180} y={1180} s={0.6} />
          <Barracks x={900} y={1180} s={0.6} />
          <CampGate x={540} y={1180} s={0.7} label="اردوگاه اشرف" t={t} />
          <At x={540 - 120 - sep * 200} y={1470} h={820}><Fighter kind="man" seed={0} rifle={false} mood={sep > 0.5 ? "scared" : "neutral"} blink={blinkAt(t, 1)} look={1} /></At>
          <At x={540 + 120 + sep * 200} y={1470} h={780} flip><Fighter kind="woman" seed={2} rifle={false} mood={sep > 0.5 ? "scared" : "neutral"} blink={blinkAt(t, 2)} look={1} /></At>
          <g transform={`translate(0 ${(1 - sep) * 500})`}><Fence x0={480} x1={600} y={1480} h={520} /></g>
        </Cam>
        <Badge x={540} y={420} k={pop(t, wn(225) - 0.05)} text="جدایی از همسر" s={56} />
        <Vignette o={0.45} />
      </Stage>
    );
  }
  if (t < b2) {
    return (
      <Stage>
        <rect width={W} height={H} fill="#e8dcc0" />
        <rect x={-100} y={1250} width={1280} height={700} fill="#8a6a44" />
        <path d="M -100 1250 H 1180" stroke={INK} strokeWidth={6} />
        <Phone x={300} y={1240} s={1.5} />
        <Radio x={780} y={1240} s={1.4} />
        <XMark x={300} y={1080} k={lerp(t, wn(228) - 0.05, wn(228) + 0.35, 0, 1)} s={0.9} />
        <XMark x={780} y={1080} k={lerp(t, wn(230) - 0.05, wn(230) + 0.35, 0, 1)} s={0.9} />
        <Stamp x={540} y={520} k={pop(t, wn(231) - 0.05, 0.3)} text="ممنوع" s={90} />
        <Vignette o={0.4} />
      </Stage>
    );
  }
  const conf = wn(238) - 0.1;
  return (
    <Stage>
      <rect width={W} height={H} fill="#4a4034" />
      <ellipse cx={540} cy={1000} rx={600} ry={500} fill="#ffe8b0" opacity={0.1} />
      <Cam z={lin(t, b2, cl(19), 1.0, 1.1)} cx={540} cy={1100}>
        <Framed x={190} y={700} w={190} k={1} sepia={false} bg="#c8b890"><Rajavi variant="uniform" mood="stern" /></Framed>
        <rect x={-100} y={1300} width={1280} height={700} fill="#6a5a44" />
        <At x={540} y={1400} h={700}><Fighter kind="man" seed={1} rifle={false} mood="scared" blink={blinkAt(t, 1)} talk={t > conf ? talkAt(t) * 0.7 : 0} /></At>
        {/* the seated circle, seen from behind */}
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} transform={`translate(${120 + i * 210} ${1500 + (i % 2) * 30})`}>
            <path d="M -80 60 Q -80 -60 0 -70 Q 80 -60 80 60 Z" fill="#a8986a" stroke={INK} strokeWidth={5} />
            {i % 2 ? <path d="M -56 -80 C -60 -150 60 -150 56 -80 C 50 -40 -50 -40 -56 -80 Z" fill="#7a1e26" stroke={INK} strokeWidth={4} /> : <circle cx={0} cy={-100} r={50} fill="#2a2420" stroke={INK} strokeWidth={4} />}
          </g>
        ))}
      </Cam>
      <Bubble x={720} y={600} k={pop(t, conf)} text="من فکرِ بدی کردم!" s={50} dir={-1} />
      <Badge x={540} y={400} k={pop(t, wn(234) - 0.05)} text="هر روز، جلوی جمع" bg="#111" fg="#ffcc33" s={52} />
      <Stamp x={540} y={1060} k={pop(t, wn(241) - 0.05, 0.3)} text="اعتراف" s={80} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S19 «سالِ ۲۰۰۳، آمریکا صدام رو سرنگون کرد، و مجاهدین رو خلعِ سلاح کرد.» — Baghdad 2003: Saddam's statue is pulled
// down; then American soldiers collect the MEK's rifles into a pile, their tanks parked behind.
const S19: React.FC = () => {
  const t = useT();
  const a = cl(19), dis = wn(253) - 0.05;
  if (t < dis) {
    const fall = lerp(t, wn(251) - 0.3, wn(252), 0, 1);
    return (
      <Stage>
        <Sky top="#8ab0d0" bot="#f0e8d8" id="s19Sky" />
        <Cam z={lin(t, a, dis, 1.0, 1.06)} cx={540} cy={1100}>
          <Skyline y={1260} c="#a89a8a" />
          <rect x={-100} y={1260} width={1280} height={700} fill="#b8b0a0" />
          <SaddamStatue x={540} y={1320} s={1.15} tilt={fall} />
          <At x={150} y={1470} h={760}><UsSoldier seed={1} /></At>
          <At x={930} y={1470} h={760} flip><UsSoldier seed={3} /></At>
        </Cam>
        <YearCard x={540} y={400} k={pop(t, wn(244) - 0.1)} text="۲۰۰۳" />
        <Badge x={540} y={1330} k={pop(t, wn(248) - 0.05)} text="آمریکا" bg="#1d2b4a" fg="#fff" s={56} />
        <Vignette o={0.45} />
      </Stage>
    );
  }
  return (
    <Stage>
      <Sky top="#9ab8d0" bot="#f4e4c8" id="s19Sky2" />
      <Cam z={lin(t, dis, cl(20), 1.0, 1.06)} cx={540} cy={1150}>
        <Desert y={1180} c="#d8bc88" c2="#c8a670" />
        <T55 x={880} y={1250} s={0.55} color="#7a7450" />
        {/* the pile of rifles */}
        {Array.from({ length: 9 }, (_, i) => <g key={i} transform={`translate(${420 + (i % 3) * 70} ${1400 - Math.floor(i / 3) * 34}) rotate(${(i * 37) % 60 - 30})`} opacity={t > dis + i * 0.12 ? 1 : 0}><AK s={0.5} /></g>)}
        <At x={170} y={1470} h={820}><Fighter kind="man" seed={2} rifle={false} mood="scared" blink={blinkAt(t, 1)} look={1} /></At>
        <At x={800} y={1470} h={860} flip><UsSoldier seed={2} /></At>
      </Cam>
      <Stamp x={540} y={460} k={pop(t, wn(256) - 0.05, 0.3)} text="خلع سلاح" s={84} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S20 «مسعود رجوی همون روزا ناپدید شد؛ و دیگه هیچ‌کس اون رو ندید.» — Massoud in uniform in the desert dusk, the fog
// rolls in and he fades away; his photo is left with a question mark.
const S20: React.FC = () => {
  const t = useT();
  const a = cl(20), gone = wn(263) - 0.1;
  const fadeOut = 1 - lerp(t, gone, gone + 0.9, 0, 1);
  return (
    <Stage>
      <Sky top="#2a2a3a" bot="#b88a6a" id="s20Sky" />
      <Hills y={1250} c="#4a3a3a" seed={5} />
      <rect x={-100} y={1250} width={1280} height={700} fill="#5a4a40" />
      <Cam z={lin(t, a, cl(21), 1.0, 1.08)} cx={540} cy={1100}>
        <g opacity={fadeOut}><At x={540} y={1470} h={900}><Rajavi variant="uniform" mood="neutral" blink={blinkAt(t, 1)} /></At></g>
      </Cam>
      {Array.from({ length: 5 }, (_, i) => <ellipse key={i} cx={((i * 260 + t * 60) % 1500) - 200} cy={1200 + i * 60} rx={420} ry={90} fill="#d8d0c8" opacity={0.25 * lerp(t, gone - 0.5, gone + 0.6, 0.2, 1)} />)}
      <g opacity={lerp(t, wn(266) - 0.2, wn(266) + 0.2, 0, 1)}>
        <Framed x={540} y={760} w={250} k={1} rot={-3}><Rajavi variant="uniform" mood="stern" /></Framed>
        <Txt x={720} y={640} s={200} fill="#ffcc33" stroke="#000" sw={14}>؟</Txt>
      </g>
      <Badge x={540} y={400} k={pop(t, wn(263) - 0.05)} text="ناپدید شد" s={60} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S21 «امروز، باقی‌مونده‌هاشون توی یه اردوگاه در آلبانی زندگی می‌کنن؛ و رهبرشون، همسرِ رجویه: مریم.» — green Albanian
// mountains over the walled camp; then Maryam Rajavi today, in her lilac scarf, with her name card; the follow line.
const S21: React.FC = () => {
  const t = useT();
  const a = cl(21), mar = wn(280) - 0.05;
  if (t < mar) {
    return (
      <Stage>
        <Sky top="#7ab0e0" bot="#e8f0f0" id="s21Sky" />
        <Clouds t={t} y={460} o={0.7} />
        <Cam z={lin(t, a, mar, 1.0, 1.06)} cx={540} cy={1150}>
          <AlbaniaHills y={1250} />
          <rect x={-100} y={1250} width={1280} height={700} fill="#8a9a78" />
          <path d="M -100 1250 H 1180" stroke="#5a6a50" strokeWidth={6} />
          <Barracks x={180} y={1260} s={0.55} c="#e8e0d0" />
          <Barracks x={900} y={1260} s={0.55} c="#e8e0d0" />
          <CampGate x={540} y={1290} s={0.7} label="اشرف ۳" t={t} />
          <Fence x0={-100} x1={300} y={1300} h={200} />
          <Fence x0={780} x1={1180} y={1300} h={200} />
        </Cam>
        <DateTag x={540} y={400} k={pop(t, a + 0.05)} text="امروز" />
        <Badge x={540} y={570} k={pop(t, wn(277) - 0.05)} text="آلبانی" bg="#c4161c" s={58} />
        <Vignette o={0.4} />
      </Stage>
    );
  }
  return (
    <Stage>
      <defs><radialGradient id="s21Bg" cx="0.5" cy="0.45" r="0.7"><stop offset="0" stopColor="#6a5a7a" /><stop offset="1" stopColor="#1e1828" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#s21Bg)" />
      <MekFlag x={300} y={500} w={480} t={t} pole={false} />
      <Cam z={lin(t, mar, cl(21) + 6, 1.0, 1.08)} cx={540} cy={1100}>
        <At x={540} y={1480} h={1000}><Maryam variant="today" mood="smile" blink={blinkAt(t, 2)} talk={0} /></At>
      </Cam>
      <NameCard x={540} y={1300} k={pop(t, wn(284) - 0.05)} name="مریم رجوی" sub="رهبر امروز مجاهدین" />
      <Vignette o={0.45} />
    </Stage>
  );
};


// ── outro: Raze.Dastan + subscribe (YouTube) / MajaraStory + follow (Instagram) — as in the earlier videos
const NAR_END = 285;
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
        <linearGradient id="o17Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b1524" /><stop offset="1" stopColor="#0f0c14" /></linearGradient>
        <linearGradient id="o17Btn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f58529" /><stop offset="0.5" stopColor="#dd2a7b" /><stop offset="1" stopColor="#8134af" /></linearGradient>
        <linearGradient id="o17Fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c0808" stopOpacity="0" /><stop offset="1" stopColor="#0c0808" stopOpacity="1" /></linearGradient>
        <clipPath id="o17Clip"><rect x={0} y={0} width={W} height={1320} /></clipPath>
        <clipPath id="o17Logo"><rect x={-180} y={-180} width={360} height={360} rx={44} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#o17Bg)" />
      <ellipse cx={540} cy={1000} rx={560} ry={380} fill="#2a2136" opacity={lerp(t, t0, t0 + 0.5, 0, 0.7)} />
      {yt ? (
        <g transform={`translate(540 320) scale(${pop(t, t0 + 0.05, 0.45)})`}>
          <rect x={-184} y={-184} width={368} height={368} rx={48} fill="#050505" stroke="#7a1a14" strokeWidth={6} />
          <g clipPath="url(#o17Logo)"><image href={staticFile("brand/raze-logo.png")} x={-180} y={-180} width={360} height={360} /></g>
        </g>
      ) : <g transform={`translate(540 360) scale(${pop(t, t0 + 0.05, 0.45)})`}><MajaraLogo s={0.36} /></g>}
      <text x={540} y={590} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={58} letterSpacing={1} fill="#F4EAD5" opacity={lerp(t, t0 + 0.2, t0 + 0.6, 0, 1)}>{yt ? "Raze.Dastan" : "MajaraStory"}</text>
      <g clipPath="url(#o17Clip)">
        <g opacity={op(0.45)} transform={`translate(0 ${rise(0.45)})`}><At x={225} y={1500} h={840}><Rajavi variant="suit" mood="smile" blink={blinkAt(t, 1)} /></At></g>
        <g opacity={op(0.7)} transform={`translate(0 ${rise(0.7)})`}><At x={855} y={1500} h={840}><Maryam variant="today" mood="smile" blink={blinkAt(t, 3)} /></At></g>
        <g opacity={op(0.6)} transform={`translate(0 ${rise(0.6)})`}><At x={540} y={1530} h={880}><Saddam variant="uniform" mood="neutral" blink={blinkAt(t, 2)} /></At></g>
        <rect x={0} y={1180} width={W} height={140} fill="url(#o17Fade)" />
      </g>
      <rect x={0} y={1320} width={W} height={600} fill="#0c0808" />
      <Txt x={540} y={1400} s={42} fill="#d8c8c0" o={lerp(t, t0 + 1.1, t0 + 1.5, 0, 1)}>داستان‌های واقعی تاریخ</Txt>
      <g transform={`translate(540 1500) scale(${pop(t, t0 + 1.4) * (press ? 0.92 : 1)})`}>
        <rect x={-200} y={-48} width={400} height={96} rx={yt ? 20 : 48} fill={done ? "#3a3445" : yt ? "#e01e1e" : "url(#o17Btn)"} />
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
  [12, S12], [13, S13], [14, S14], [15, S15], [16, S16], [17, S17], [18, S18], [19, S19], [20, S20], [21, S21], [-1, SOut],
];
const sceneTable = (yt: boolean): [number, number, React.FC][] => SCENE_LIST.map(([k, C], j) => {
  const t0 = yt ? T0_YT : T0_IN;
  const nx = j + 1 < SCENE_LIST.length ? SCENE_LIST[j + 1][0] : -2;
  const a = k < 0 ? t0 : cl(k);
  const b = nx === -2 ? (yt ? V17_FRAMES_YT : V17_FRAMES) / FPS + 1 : nx < 0 ? t0 : cl(nx);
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
const YEARS: [number, number, string][] = [[5, 11, "۱۹۶۵،"], [59, 65, "۱۹۷۹"], [156, 162, "۱۹۸۶،"], [184, 190, "۱۹۸۸،"], [244, 247, "۲۰۰۳،"]];
const mergeYears = (WS: [number, number, string][]) => {
  const out: [number, number, string][] = [];
  for (let i = 0; i < WS.length; i++) {
    const y = YEARS.find((g) => g[0] === i);
    if (y) { out.push([WS[y[0]][0], WS[y[1]][1], y[2]]); i = y[1]; } else out.push(WS[i]);
  }
  return out;
};
const CHUNKS_YT = mkChunks(mergeYears(WORDS)), CHUNKS_IN = mkChunks(mergeYears(WORDS_IN));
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

export const V17: React.FC<{ withAudio: boolean; version?: "insta" | "youtube" }> = ({ withAudio, version = "youtube" }) => {
  const yt = version === "youtube";
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {(yt ? SCENES_YT : SCENES).map(([a, b, C], i) => <Sequence key={i} from={fr(a)} durationInFrames={Math.max(1, fr(b) - fr(a))}><SceneStart.Provider value={fr(a) / FPS}><C /></SceneStart.Provider></Sequence>)}
      <Captions yt={yt} />
      {withAudio && <Audio src={staticFile(yt ? "vo17/narration-yt.mp3" : "vo17/narration-insta.mp3")} />}
    </AbsoluteFill>
  );
};

