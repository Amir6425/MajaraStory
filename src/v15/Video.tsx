import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { Saddam } from "../characters/Saddam";
import { Gaddafi } from "../characters/Gaddafi";
import { Bashar } from "../characters/SyriaCast";
import { Babar, Girl, Najibullah, Omar, Shuravi, TalibStudent, Warlord } from "../characters/TalibanCast";
import { AfghanCivilian, Talib, TalibanFlag } from "../characters/BagramCast";
import { AK, BinLaden } from "../characters/BinLadenCast";
import { Bush } from "../characters/Bush";
import { Place } from "../v01/props";
import { INK, WCDefs, Smoke, Flames, Crowd } from "../v07/props";
import { AfgMap, C17, CITIES11, Cash, Kabul, Ranger, Runway, ControlTower, geo11 } from "../v11/props";
import { Tower } from "../v06/props";
import { PakFlag } from "./props";
import { USFlag } from "../v03/props";
import { AfgFlag } from "../v11/props";
import { B52, Cassette, Checkpoint, Grave, JingleTruck, Kite, Madrasa, Motorbike, MudTown, Palm, Rehal, SchoolDoor, Shrine, T55, TVSet, UNCompound, pakPath } from "./props";
import { AUDIO_LEN_YT, LINES, WORDS_YT } from "./words-yt";
import { AUDIO_LEN, WORDS as WORDS_IN } from "./words-insta";
import { MajaraLogo } from "../v02/Video";

// Video 15 — who made the Taliban (1989–2021). Persian narration, voice: Peyman.
// 1080x1920, 30 fps. Times are seconds of public/vo15/narration-yt.mp3; word i starts at WORDS_YT[i][0];
// LINES[k] = first word of line k. Vehicles drive nose first (+x).
const W = 1080, H = 1920;
const FPS = 30;
const TAIL = -0.12;
export const V15_FRAMES_YT = Math.round((AUDIO_LEN_YT + TAIL) * FPS);
export const V15_FRAMES = Math.round((AUDIO_LEN + TAIL) * FPS);
const WORDS = WORDS_YT;
const fr = (t: number) => Math.min(Math.max(V15_FRAMES, V15_FRAMES_YT), Math.round(t * FPS));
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
export const Latin: React.FC<{ x: number; y: number; s: number; children: React.ReactNode; fill?: string; o?: number; anchor?: "middle" | "start" | "end"; serif?: boolean; ls?: number }> = ({ x, y, s, children, fill = INK, o = 1, anchor = "middle", serif, ls = 0 }) => (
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
export const Clouds: React.FC<{ t: number; y: number; color?: string; o?: number; speed?: number }> = ({ t, y, color = "#fff", o = 0.8, speed = 20 }) => (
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
export const MapPin2: React.FC<{ x: number; y: number; k: number; label: string; c?: string; s?: number; side?: 1 | -1 }> = ({ x, y, k, label, c = "#c4161c", s = 1, side = 1 }) => k > 0 ? (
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
export const Reticle: React.FC<{ x: number; y: number; k: number; r?: number }> = ({ x, y, k, r = 130 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${1 + (1 - k) * 1.4}) rotate(${(1 - k) * 90})`} opacity={Math.min(1, k * 1.6)} stroke="#e2231a" fill="none" strokeLinecap="round">
    <circle r={r} strokeWidth={10} /><circle r={r * 0.45} strokeWidth={6} />
    {[0, 90, 180, 270].map((a) => <path key={a} d={`M 0 ${-r - 40} V ${-r * 0.55}`} strokeWidth={10} transform={`rotate(${a})`} />)}
  </g>
) : null;
export const lightning = (t: number, at: number) => (t > at && t < at + 0.12) || (t > at + 0.2 && t < at + 0.28) ? 1 : 0;
export const Bolt: React.FC<{ x: number; o: number }> = ({ x, o }) => o > 0 ? <path d={`M ${x} 0 L ${x - 40} 180 L ${x + 20} 200 L ${x - 50} 420 L ${x + 10} 440 L ${x - 30} 640`} stroke="#eef2ff" strokeWidth={8} fill="none" opacity={o} /> : null;

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════
// ── V15 bits
const Desert: React.FC<{ y: number; c?: string; c2?: string }> = ({ y, c = "#c8a878", c2 = "#b8966a" }) => (
  <g><rect x={-300} y={y} width={W + 600} height={H - y + 300} fill={c} />{Array.from({ length: 24 }, (_, i) => <ellipse key={i} cx={(i * 173) % W} cy={y + 30 + ((i * 67) % (H - y))} rx={40 + (i % 4) * 18} ry={7} fill={c2} opacity={0.6} />)}</g>
);
const Hills: React.FC<{ y: number; c: string; seed?: number; amp?: number }> = ({ y, c, seed = 0, amp = 1 }) => {
  const pts = Array.from({ length: 9 }, (_, i) => `L ${-100 + i * 160} ${y - (120 + ((i * 97 + seed * 53) % 200)) * amp}`).join(" ");
  return <path d={`M -100 ${y} ${pts} L 1180 ${y} Z`} fill={c} />;
};
// a shadow hand at the top of the frame, its strings running down to the figures below (the puppet-master)
const Puppeteer: React.FC<{ t: number; k: number; xs: number[]; y1: number; c?: string }> = ({ t, k, xs, y1, c = "#e8e0cc" }) => k > 0 ? (
  <g opacity={k}>
    <g transform={`translate(540 ${130 + (1 - k) * -360}) rotate(${Math.sin(t * 1.5) * 3})`}>
      <path d="M -260 120 C -240 40 -120 10 0 20 C 120 10 240 40 260 120 C 200 150 120 160 0 160 C -120 160 -200 150 -260 120 Z" fill="#0a0806" />
      {[-180, -90, 0, 90, 180].map((fx, i) => <path key={i} d={`M ${fx} 140 Q ${fx + 4} 200 ${fx + Math.sin(t * 2 + i) * 6} 250`} stroke="#0a0806" strokeWidth={46} strokeLinecap="round" fill="none" />)}
      <rect x={-320} y={230} width={640} height={20} rx={8} fill="#3a2a1a" stroke="#0a0806" strokeWidth={4} />
    </g>
    {xs.map((x, i) => <path key={i} d={`M ${540 + (x - 540) * 0.5} 190 L ${x + Math.sin(t * 2 + i) * 6} ${y1}`} stroke={c} strokeWidth={3} opacity={0.85} strokeDasharray="2000" strokeDashoffset={2000 * (1 - k)} />)}
  </g>
) : null;
const Muzzle: React.FC<{ x: number; y: number; t: number; seed?: number; s?: number }> = ({ x, y, t, seed = 0, s = 1 }) => (Math.floor(t * 12 + seed) % 3 === 0 ? (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M 0 0 L 60 -16 L 40 0 L 70 12 L 30 8 L 40 30 Z" fill="#ffd24a" stroke="#ff8a1a" strokeWidth={3} /></g>
) : null);
// a person cut at the hips riding a motorbike (inside the bike's own coordinates)
const Rider: React.FC<{ children: React.ReactElement<{ height?: number }>; id: string }> = ({ children, id }) => (
  <g>
    <defs><clipPath id={id}><rect x={-400} y={-800} width={800} height={690} /></clipPath></defs>
    <path d="M -60 -116 Q 10 -110 30 -60 L 20 -30" stroke="#6e7064" strokeWidth={30} fill="none" strokeLinecap="round" />
    <ellipse cx={26} cy={-28} rx={22} ry={9} fill="#2a2420" />
    <g clipPath={`url(#${id})`}><At x={-50} y={-70} h={330}>{children}</At></g>
  </g>
);
const DateTag: React.FC<{ x: number; y: number; k: number; text: string }> = ({ x, y, k, text }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-text.length * 15 - 40} y={-46} width={text.length * 30 + 80} height={84} rx={14} fill="#c4161c" stroke={INK} strokeWidth={5} />
    <Txt x={0} y={14} s={52} fill="#fff">{text}</Txt>
  </g>
) : null;

// ── SHook «کی طالبان رو ساخت؟» — the question across the top; behind, the four flags of the story wave in a row
// (USA, Pakistan, Afghanistan, the Taliban); in front, Bush, Mullah Omar and Babar rise into the frame.
const SHook: React.FC = () => {
  const t = useT();
  const z = lin(t, 0, cl(1), 1.04, 1.0);
  const up = (d: number) => lerp(t, d, d + 0.45, 260, 0);
  const op = (d: number) => fade(t, d, d + 0.25);
  return (
    <Stage>
      <Sky top="#1a1020" bot="#7a3a2a" id="hkSky" />
      <Rays x={540} y={1000} t={t} c="#ffcc66" o={0.12} />
      <Hills y={1180} c="#2a1820" seed={1} amp={1.4} />
      <rect x={-100} y={1180} width={1280} height={800} fill="#1e1216" />
      <Cam z={z} cx={540} cy={1000}>
        <g opacity={op(0)}>
          <USFlag x={70} y={620} w={190} t={t} />
          <PakFlag x={320} y={600} w={190} t={t + 0.5} />
          <AfgFlag x={590} y={600} w={190} t={t + 1} />
          <g transform="translate(850 620)"><TalibanFlag w={190} t={t + 1.5} /></g>
        </g>
        <g opacity={op(0.1)} transform={`translate(0 ${up(0.1)})`}><At x={200} y={1480} h={780}><Bush blink={blinkAt(t, 1)} look={0.6} /></At></g>
        <g opacity={op(0.2)} transform={`translate(0 ${up(0.2)})`}><At x={880} y={1480} h={780} flip><Babar mood="neutral" blink={blinkAt(t, 3)} look={0.6} /></At></g>
        <g opacity={op(0.0)} transform={`translate(0 ${up(0)})`}><At x={540} y={1500} h={940}><Omar variant="plain" mood="stern" blink={blinkAt(t, 2)} /></At></g>
      </Cam>
      <rect x={0} y={1380} width={W} height={540} fill="url(#hkFade)" />
      <defs><linearGradient id="hkFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#120a0c" stopOpacity="0" /><stop offset="0.5" stopColor="#120a0c" stopOpacity="1" /></linearGradient></defs>
      <g transform={`translate(540 360) scale(${pop(t, 0, 0.4)})`}>
        <rect x={-470} y={-100} width={940} height={150} rx={26} fill="#111" stroke="#ffcc33" strokeWidth={6} opacity={0.92} />
        <Txt x={0} y={4} s={92} fill="#fff">کی <tspan fill="#ffcc33">طالبان</tspan> رو ساخت؟</Txt>
      </g>
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S1 «۱۹۸۹، شوروی از افغانستان بیرون رفت؛ و مجاهدین به جونِ هم افتادن.» — a T-55 column rolls out north over the
// Amu Darya bridge, a Soviet soldier waving goodbye; then the mujahideen commanders fire at each other over a ruined Kabul.
const S1: React.FC = () => {
  const t = useT();
  const a = cl(1), b = wn(17) - 0.05;
  const second = t >= b;
  if (!second) {
    const k = lin(t, a, b, 0, 1);
    return (
      <Stage>
        <Sky top="#8ab4d8" bot="#efe4cc" id="s1Sky" />
        <Hills y={1000} c="#c4ad86" seed={2} />
        <rect x={-100} y={1000} width={1280} height={260} fill="#7aa0a8" />
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${((i * 160 + t * 50) % 1300) - 100} ${1040 + (i % 4) * 50} q 30 -10 60 0`} stroke="#bcd8dc" strokeWidth={4} fill="none" />)}
        {/* the Friendship Bridge: concrete deck on piers, a railing */}
        {Array.from({ length: 7 }, (_, i) => <rect key={i} x={-20 + i * 180} y={1060} width={36} height={200} fill="#a8a294" stroke={INK} strokeWidth={4} />)}
        <rect x={-100} y={1030} width={1280} height={40} fill="#c8c2b4" stroke={INK} strokeWidth={5} />
        {Array.from({ length: 40 }, (_, i) => <path key={i} d={`M ${-100 + i * 34} 1030 V 990`} stroke="#6a665c" strokeWidth={4} />)}
        <path d="M -100 990 H 1180" stroke="#6a665c" strokeWidth={6} />
        <Desert y={1260} c="#c8a878" />
        <T55 x={-260 + k * 700} y={1032} s={0.62} t={t} dust />
        <T55 x={-760 + k * 700} y={1032} s={0.62} t={t + 0.3} dust />
        <At x={-300 + k * 700} y={872} h={300}><Shuravi wave={0.55 + Math.sin(t * 6) * 0.15} blink={blinkAt(t, 2)} bag={false} /></At>
        <At x={810} y={1460} h={520}><AfghanCivilian kind="man" seed={1} look={-1} blink={blinkAt(t, 4)} /></At>
        <At x={960} y={1470} h={400}><AfghanCivilian kind="boy" seed={2} look={-1} /></At>
        <YearCard x={540} y={420} k={pop(t, wn(5) - 0.05)} text="۱۹۸۹" />
        <Badge x={540} y={600} k={pop(t, wn(12))} text="خروجِ شوروی" s={50} bg="#3a4a5a" />
        <Sepia o={0.1} />
        <Vignette o={0.4} />
      </Stage>
    );
  }
  return (
    <Stage>
      <Sky top="#5a4a4a" bot="#c49a72" id="s1Sky2" />
      <Kabul y={1180} dusk />
      <Smoke x={300} y={900} t={t} s={1.4} />
      <Smoke x={820} y={860} t={t + 1} s={1.1} />
      <Flames x={280} y={1170} w={120} h={120} t={t} />
      <Desert y={1180} c="#a88e6a" c2="#94795a" />
      <At x={260} y={1460} h={760}><Warlord seed={0} mood="stern" blink={blinkAt(t, 1)} /></At>
      <At x={820} y={1460} h={760} flip><Warlord seed={1} mood="stern" blink={blinkAt(t, 5)} /></At>
      <Muzzle x={430} y={1170} t={t} s={1.2} />
      <g transform="translate(650 1170) scale(-1.2 1.2)"><Muzzle x={0} y={0} t={t} seed={1} /></g>
      <Badge x={540} y={420} k={pop(t, wn(18))} text="جنگِ داخلی" s={58} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S2 «هر جاده دستِ یه فرمانده بود؛ باج می‌گرفتن، غارت می‌کردن.» — a chain across the road, a jingle truck stopped,
// the commander takes the money; then his men load the cargo.
const S2: React.FC = () => {
  const t = useT();
  const a = cl(2);
  const tk = lerp(t, a, wn(26), 0, 1);
  return (
    <Stage>
      <Sky top="#9ac0e0" bot="#f0e2c4" id="s2Sky" />
      <Hills y={1000} c="#c8ab80" seed={5} amp={1.2} />
      <Desert y={1000} c="#d4b88a" />
      <path d="M -100 1200 H 1180" stroke="#8a7a62" strokeWidth={200} />
      <path d="M -100 1200 H 1180" stroke="#e8dcc0" strokeWidth={6} strokeDasharray="50 40" />
      <Checkpoint x={620} y={1300} s={0.95} />
      <JingleTruck x={-500 + tk * 760} y={1320} s={0.85} t={t * (1 - tk)} />
      <At x={880} y={1470} h={640} flip><Warlord seed={0} wave={lerp(t, wn(29) - 0.2, wn(29), 0, 0.55)} blink={blinkAt(t, 3)} talk={t > wn(29) && t < wn(31) ? talkAt(t) * 0.6 : 0} /></At>
      {t > wn(29) && <g transform={`translate(${lerp(t, wn(29), wn(30), 520, 760)} ${lerp(t, wn(29), wn(30), 1060, 960)})`}><Cash x={0} y={0} s={0.7} n={4} rot={-12} /></g>}
      <At x={120} y={1480} h={560}><Warlord seed={2} rifle mood="smile" blink={blinkAt(t, 6)} /></At>
      <Badge x={330} y={430} k={pop(t, wn(29))} text="باج" s={70} rot={-6} />
      <Badge x={760} y={560} k={pop(t, wn(31))} text="غارت" s={70} rot={5} bg="#1d1512" />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S3 «توی قندهار، یه ملای یک‌چشم بود به اسمِ محمد عمر.» — Kandahar at dusk: mud houses, palms, the Cloak shrine;
// the camera closes on Omar's face and the lost eye.
const S3: React.FC = () => {
  const t = useT();
  const a = cl(3);
  const z = lerp(t, wn(36), wn(37) + 0.4, 1, 1.75) * (1 - 0) ;
  const zb = lerp(t, wn(39), wn(41), 0, 1);
  const zz = z + (1 - z) * zb;
  return (
    <Stage>
      <Sky top="#e0986a" bot="#f8dcae" id="s3Sky" />
      <circle cx={260} cy={560} r={90} fill="#ffe2a0" opacity={0.9} />
      <Cam z={zz} cx={540} cy={760}>
        <Shrine x={760} y={1060} s={0.55} />
        <MudTown y={1180} dusk />
        <Palm x={90} y={1200} s={1.1} t={t} />
        <Palm x={1000} y={1210} s={0.95} t={t + 1} />
        <Desert y={1180} c="#c09a6e" c2="#a8845e" />
        <At x={540} y={1470} h={1020}><Omar variant="plain" mood="neutral" blink={blinkAt(t, 2)} look={lin(t, a, a + 1, -0.6, 0)} /></At>
        <circle cx={540 - 40 * 1.275} cy={1470 - (766 - 271) * 1.275} r={44} fill="none" stroke="#ffcc33" strokeWidth={6} opacity={fade(t, wn(37), wn(37) + 0.2) * (1 - zb)} />
      </Cam>
      <Txt x={540} y={420} s={64} fill="#1d1512" o={fade(t, wn(34), wn(34) + 0.3)}>قندهار</Txt>
      <NameCard x={540} y={420} k={pop(t, wn(41))} name="ملا محمد عمر" sub="بنیان‌گذارِ طالبان" />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S4 «۱۹۹۴، خبر رسید یه فرمانده دو دخترِ نوجوون رو دزدیده.» — a villager runs to Omar with the news; an inset shows the
// two girls and the commander in the dark.
const S4: React.FC = () => {
  const t = useT();
  const a = cl(4);
  return (
    <Stage>
      <Sky top="#7a6a7a" bot="#d8b090" id="s4Sky" />
      <MudTown y={1150} dusk />
      <Desert y={1150} c="#b0906a" c2="#9a7a5a" />
      <At x={lerp(t, a, wn(52), -100, 330)} y={1470} h={800}><AfghanCivilian kind="man" seed={0} mood="scared" talk={t > wn(51) && t < wn(55) ? talkAt(t) : 0} blink={blinkAt(t, 1)} /></At>
      <At x={790} y={1470} h={900} flip><Omar variant="plain" mood="stern" blink={blinkAt(t, 3)} /></At>
      <YearCard x={540} y={420} k={pop(t, wn(44) - 0.05) * (1 - fade(t, wn(54) - 0.3, wn(54)))} text="۱۹۹۴" />
      <PhotoFrame x={540} y={620} w={760} h={480} k={pop(t, wn(55) - 0.1, 0.4)} rot={-2}>
        <rect width={760} height={480} fill="#1a1620" />
        <rect y={330} width={760} height={150} fill="#2a2430" />
        <At x={200} y={470} h={360}><Girl seed={0} blink={blinkAt(t, 1)} /></At>
        <At x={320} y={470} h={330}><Girl seed={1} blink={blinkAt(t, 4)} /></At>
        <At x={600} y={480} h={460} flip><Warlord seed={0} mood="smile" /></At>
        <rect width={760} height={480} fill="#3a2a50" opacity={0.25} />
      </PhotoFrame>
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S5 «ملا عمر با حدودِ سی طلبه و شونزده تفنگ رفت، دخترها رو آزاد کرد؛» — dawn: Omar leads a line of students across
// the desert; counters ۳۰ / ۱۶; then the girls run home to their mother.
const S5: React.FC = () => {
  const t = useT();
  const a = cl(5), b = wn(70) - 0.1;
  if (t < b) {
    const people: [number, number, number][] = [[0, 0, 0], [1, -130, 1], [2, -200, 2], [3, -290, 0], [0, -360, 1], [1, -450, 2], [2, -520, 3]];
    return (
      <Stage>
        <Sky top="#e8a878" bot="#fbe6c0" id="s5Sky" />
        <circle cx={880} cy={900} r={110} fill="#fff0c0" opacity={0.9} />
        <Hills y={1080} c="#c49a72" seed={3} />
        <Hills y={1140} c="#b88e66" seed={7} amp={0.6} />
        <Desert y={1140} c="#d4b088" c2="#c09a70" />
        {people.slice(1).map(([s, dx, h], i) => (
          <Walker key={i} t={t} t0={a} t1={b} x0={200 + dx} x1={760 + dx} y0={1300 - (i % 2) * 40} y1={1300 - (i % 2) * 40} h0={560 - (i % 2) * 60} h1={560 - (i % 2) * 60} seed={i}>
            <TalibStudent seed={s + h} hold={i % 3 === 0 ? "rifle" : "none"} mood="stern" blink={blinkAt(t, i)} />
          </Walker>
        ))}
        <Walker t={t} t0={a} t1={b} x0={240} x1={800} y0={1460} y1={1460} h0={820} h1={820} seed={9}>
          <Omar variant="fighter" mood="stern" blink={blinkAt(t, 3)} />
        </Walker>
        <Counter x={540} y={400} k={pop(t, wn(64) - 0.05) * (1 - fade(t, wn(67) - 0.2, wn(67) - 0.05))} value="۳۰" label="طلبه" />
        <Counter x={540} y={400} k={pop(t, wn(67) - 0.05)} value="۱۶" label="تفنگ" />
        <Vignette o={0.4} />
      </Stage>
    );
  }
  return (
    <Stage>
      <Sky top="#9ac4e4" bot="#f4e6c8" id="s5Sky2" />
      <MudTown y={1150} />
      <Desert y={1150} c="#d0b088" />
      <At x={780} y={1470} h={820} flip><AfghanCivilian kind="woman" seed={0} mood="smile" wave={0.5} blink={blinkAt(t, 2)} /></At>
      <At x={lerp(t, b, b + 0.8, 200, 520)} y={1470} h={520}><Girl seed={0} mood="smile" blink={blinkAt(t, 1)} /></At>
      <At x={lerp(t, b, b + 0.9, 60, 400)} y={1470} h={480}><Girl seed={1} mood="smile" blink={blinkAt(t, 5)} /></At>
      <Badge x={540} y={430} k={pop(t, wn(72))} text="آزاد شدن" s={60} bg="#2f6a3a" />
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S6 «و فرمانده رو از لوله‌ی تانک دار زد.» — blood-red dusk; a T-55 stands still, its gun raised; a rope is tied to the
// barrel and falls in a noose. The village watches in silhouette. (No body is shown.)
const S6: React.FC = () => {
  const t = useT();
  const a = cl(6);
  const z = lin(t, a, cl(7), 1, 1.12);
  return (
    <Stage>
      <Sky top="#2a0c0c" bot="#c4502a" id="s6Sky" />
      <circle cx={540} cy={980} r={260} fill="#ff9a4a" opacity={0.5} />
      <Cam z={z} cx={540} cy={1100}>
        <Hills y={1180} c="#1a0a0a" seed={6} />
        <rect x={-100} y={1180} width={1280} height={800} fill="#140808" />
        <g style={{ filter: "brightness(0.15)" }}><T55 x={330} y={1240} s={1.25} gun={8} rope={fade(t, wn(79), wn(80) + 0.2)} /></g>
        <Crowd y={1520} rows={2} n={8} s={0.9} dark />
      </Cam>
      <Flash t={t} at={wn(80)} d={0.3} color="#ff4a2a" />
      <Vignette o={0.65} />
    </Stage>
  );
};

// ── S7 «اسمِ گروهش شد «طالبان»؛ یعنی طلبه‌ها.» — a madrasa: students at their book stands; the name, then what it means.
const S7: React.FC = () => {
  const t = useT();
  return (
    <Stage>
      <Madrasa />
      {[[200, 0], [540, 1], [880, 2]].map(([x, s], i) => (
        <g key={i}>
          <At x={x} y={1330} h={700}><TalibStudent seed={s} hold="none" blink={blinkAt(t, i * 2)} look={Math.sin(t + i) * 0.4} /></At>
          <Rehal x={x} y={1400} s={1.3} />
        </g>
      ))}
      <g transform={`translate(540 430) scale(${pop(t, wn(85) - 0.05, 0.45)})`}>
        <rect x={-300} y={-110} width={600} height={170} rx={22} fill="#f7f6f2" stroke={INK} strokeWidth={7} />
        <Txt x={0} y={20} s={120}>طالبان</Txt>
      </g>
      <g opacity={fade(t, wn(86), wn(86) + 0.2)}>
        <path d="M 540 540 V 600" stroke="#ffcc33" strokeWidth={12} strokeLinecap="round" />
        <path d="M 510 590 L 540 625 L 570 590" stroke="#ffcc33" strokeWidth={12} fill="none" strokeLinecap="round" />
      </g>
      <g transform={`translate(540 720) scale(${pop(t, wn(87) - 0.05, 0.45)})`}><Txt x={0} y={0} s={100} fill="#ffcc33" stroke="#000" sw={10}>طلبه‌ها</Txt></g>
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S8 «ولی این طلبه‌ها تنها نبودن.» — the same students; the room darkens and a hand comes down with the strings.
const S8: React.FC = () => {
  const t = useT();
  const a = cl(8);
  const d = lerp(t, a, wn(91), 0, 0.72);
  return (
    <Stage>
      <Madrasa dim={d} />
      {[[200, 0], [540, 1], [880, 2]].map(([x, s], i) => (
        <g key={i}>
          <At x={x} y={1330} h={700}><TalibStudent seed={s} hold="none" mood={t > wn(90) ? "scared" : "neutral"} blink={blinkAt(t, i * 2)} look={0} /></At>
          <Rehal x={x} y={1400} s={1.3} />
        </g>
      ))}
      <rect width={W} height={H} fill="#000" opacity={d * 0.3} />
      <Puppeteer t={t} k={lerp(t, wn(89), wn(91), 0, 1)} xs={[200, 540, 880]} y1={700} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S9 «پاکستان بهشون پول داد، اسلحه داد، مشاور داد.» — the map: Pakistan in green to the south-east; three arrows
// cross the border into Afghanistan, each with its chip: money, weapons, advisers.
const S9: React.FC = () => {
  const t = useT();
  const a = cl(9);
  const [qx, qy] = geo11(67.0, 30.2), [px, py] = geo11(71.6, 34.0), [kx, ky] = CITIES11.kandahar.at, [bx, by] = CITIES11.kabul.at;
  const z = lerp(t, a, cl(10), 1.0, 1.06);
  return (
    <Stage>
      <Cam z={z} cx={540} cy={860} dy={120}>
        <AfgMap />
        <path d={pakPath} fill="#9ab884" stroke={INK} strokeWidth={7} strokeLinejoin="round" opacity={fade(t, a, a + 0.3)} />
        <Txt x={720} y={1040} s={56} fill="#1f4a22" o={fade(t, a, a + 0.3)}>پاکستان</Txt>
        <Txt x={340} y={620} s={52} fill="#6a5032">افغانستان</Txt>
        <circle cx={kx} cy={ky} r={12} fill={INK} /><Txt x={kx - 10} y={ky - 26} s={36}>قندهار</Txt>
        <circle cx={bx} cy={by} r={12} fill={INK} /><Txt x={bx} y={by - 26} s={36}>کابل</Txt>
        <circle cx={qx} cy={qy} r={10} fill="#1f4a22" /><Txt x={qx + 70} y={qy + 50} s={32} fill="#1f4a22">کویته</Txt>
        <circle cx={px} cy={py} r={10} fill="#1f4a22" /><Txt x={px + 80} y={py + 40} s={32} fill="#1f4a22">پیشاور</Txt>
        <Arrow pts={[[qx, qy], [qx - 10, qy - 70], [kx + 16, ky + 14]]} k={lerp(t, wn(95) - 0.1, wn(95) + 0.4, 0, 1)} c="#1f6a2a" w={16} />
        <Arrow pts={[[qx + 30, qy + 20], [kx + 160, ky + 40], [kx + 40, ky - 10]]} k={lerp(t, wn(97) - 0.1, wn(97) + 0.4, 0, 1)} c="#1f6a2a" w={16} />
        <Arrow pts={[[px, py], [px - 60, py - 60], [bx + 18, by + 6]]} k={lerp(t, wn(99) - 0.1, wn(99) + 0.4, 0, 1)} c="#1f6a2a" w={16} />
      </Cam>
      <Chip x={200} y={340} k={pop(t, wn(95))} label="پول" bg="#e8f0dc"><Cash x={-60} y={-30} s={0.5} n={3} /></Chip>
      <Chip x={540} y={340} k={pop(t, wn(97))} label="اسلحه" bg="#e8f0dc"><g transform="rotate(-20) scale(0.5)"><AK /></g></Chip>
      <Chip x={880} y={340} k={pop(t, wn(99))} label="مشاور" bg="#e8f0dc">
        <circle cy={-30} r={32} fill="#d2a280" stroke={INK} strokeWidth={4} /><path d="M -56 70 Q -56 6 0 6 Q 56 6 56 70 Z" fill="#3a3a40" stroke={INK} strokeWidth={4} />
        <path d="M -30 -56 Q 0 -80 30 -56" stroke="#2a2a2a" strokeWidth={10} fill="none" /><rect x={-34} y={-38} width={68} height={14} rx={6} fill="#111" />
      </Chip>
      <Vignette o={0.3} />
    </Stage>
  );
};

// ── S10 «وزیرِ کشورِ پاکستان بعدها گفت: «ما طالبان رو ساختیم.»» — Naseerullah Babar in his office, the Pakistani flag
// behind him; the quote.
const S10: React.FC = () => {
  const t = useT();
  const wv = (x: number) => Math.sin(t * 3 + x / 50) * (x / 260) * 8;
  return (
    <Stage>
      <rect width={W} height={H} fill="#d8ccb0" />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 90} y={0} width={44} height={1250} fill="#cbbe9e" />)}
      <rect x={0} y={1250} width={W} height={700} fill="#6a4a2a" />
      {/* Pakistan flag on a stand */}
      <path d="M 150 1250 V 520" stroke="#8a7a5a" strokeWidth={12} />
      <g transform="translate(156 540)">
        <path d={`M 0 ${wv(0)} L 260 ${wv(260)} L 260 ${180 + wv(260)} L 0 ${180} Z`} fill="#01411c" stroke={INK} strokeWidth={4} />
        <path d={`M 0 0 L 66 ${wv(66)} L 66 ${180 + wv(66)} L 0 180 Z`} fill="#fff" />
        <circle cx={170} cy={90 + wv(170)} r={46} fill="#fff" /><circle cx={186} cy={80 + wv(186)} r={40} fill="#01411c" />
        <path d={`M 196 ${58 + wv(196)} l 8 14 l 14 -6 l -8 14 l 10 10 l -16 -2 l -4 14 l -4 -14 l -16 2 l 10 -10 l -8 -14 l 14 6 Z`} fill="#fff" />
      </g>
      <At x={600} y={1520} h={1080}><Babar mood={t > wn(106) ? "smile" : "neutral"} talk={t > wn(105) ? talkAt(t) : 0} blink={blinkAt(t, 2)} /></At>
      <rect x={-20} y={1400} width={W + 40} height={160} fill="#5a3a1e" stroke={INK} strokeWidth={6} />
      <NameCard x={540} y={420} k={pop(t, wn(101)) * (1 - fade(t, wn(105) - 0.2, wn(105)))} name="نصیرالله بابر" sub="وزیرِ کشورِ پاکستان" />
      <Bubble x={560} y={420} k={pop(t, wn(106) - 0.05, 0.4)} text="ما طالبان رو ساختیم!" s={62} dir={1} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S11 «چند ماه بعد، قندهار سقوط کرد.» — the map: the white circle spreads out from Kandahar; pickups race in.
const S11: React.FC = () => {
  const t = useT();
  const a = cl(11);
  const [kx, ky] = CITIES11.kandahar.at;
  return (
    <Stage>
      <Cam z={lerp(t, a, cl(12), 1.3, 1.5)} cx={kx} cy={ky} dx={540 - kx} dy={860 - ky}>
        <AfgMap taken={{ kandahar: lerp(t, wn(113), wn(114) + 0.4, 0, 0.55) }} />
        <circle cx={kx} cy={ky} r={12} fill={INK} />
        <Txt x={kx} y={ky - 30} s={44}>قندهار</Txt>
        <g transform={`translate(${kx} ${ky + 40}) scale(${pop(t, wn(114)) * 0.45})`}><TalibanFlag w={260} /></g>
      </Cam>
      <DateTag x={540} y={400} k={pop(t, a + 0.1)} text="نوامبرِ ۱۹۹۴" />
      <Ranger x={lin(t, a, cl(12), -300, 700)} y={1430} s={0.9} t={t} color="#e8e2d0" flag="taliban" riders={3} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S12 «۱۹۹۶، طالبان واردِ کابل شدن.» — Kabul under the Hindu Kush; a convoy of pickups with white flags rolls in.
const S12: React.FC = () => {
  const t = useT();
  const a = cl(12);
  return (
    <Stage>
      <Sky top="#7ab0dc" bot="#eae4d4" id="s12Sky" />
      <Kabul y={1220} />
      <Desert y={1220} c="#b8a07a" c2="#a88e68" />
      <path d="M -100 1360 H 1180" stroke="#6a6258" strokeWidth={150} />
      {[0, 1, 2].map((i) => <Ranger key={i} x={lin(t, a, cl(13), -300 - i * 460, 900 - i * 460)} y={1420 - (i % 2) * 6} s={0.95} t={t + i} color={["#e8e2d0", "#5f6a4a", "#d8d2c2"][i]} flag="taliban" riders={3 + (i % 2)} />)}
      <YearCard x={540} y={420} k={pop(t, wn(117) - 0.05)} text="۱۹۹۶" />
      <Badge x={540} y={600} k={pop(t, wn(126))} text="کابل" s={60} bg="#1d1512" />
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S13 «نجیب‌الله، رئیس‌جمهورِ سابق رو از دفترِ سازمانِ ملل بیرون کشیدن، و وسطِ شهر دار زدن.» — night, the UN compound
// where he had sheltered for four years; his portrait; the gate is forced; the portrait goes grey and is stamped.
const S13: React.FC = () => {
  const t = useT();
  const a = cl(13);
  const grey = fade(t, wn(141), wn(142));
  return (
    <Stage>
      <NightSkyB id="s13Sky" />
      <Kabul y={1060} night lit={0.5} />
      <rect x={-100} y={1060} width={1280} height={900} fill="#2a2a2e" />
      <UNCompound x={540} y={1330} s={0.95} night open={lerp(t, wn(136) - 0.2, wn(137), 0, 1)} />
      {t > wn(136) && [0, 1, 2].map((i) => <g key={i} opacity={0.9}><Shadow><At x={lin(t, wn(136), wn(138), 420 + i * 120, 470 + i * 110)} y={1340} h={300}><Talib seed={i} /></At></Shadow></g>)}
      <g style={{ filter: `grayscale(${grey})` }}>
        <Framed x={540} y={600} w={320} k={pop(t, a + 0.05, 0.45)} label="نجیب‌الله">
          <Najibullah mood={t > wn(136) ? "scared" : "neutral"} blink={blinkAt(t, 3)} />
        </Framed>
      </g>
      <Stamp x={540} y={640} k={fade(t, wn(141), wn(141) + 0.2)} text="اعدام" s={90} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S14 «ملا عمر خرقه‌ای که می‌گفتن مالِ پیامبره رو جلوی جمعیت پوشید؛ و شد «امیرالمؤمنین».» — April 1996,
// Kandahar: the whole mosque of the Cloak behind (blue dome, two minarets); Omar stands on the stone terrace in front of
// it, the old dark cloak settles on his shoulders, men gather on both sides and cheer.
const S14: React.FC = () => {
  const t = useT();
  const z = lin(t, cl(14), cl(15), 1, 1.05);
  const robe = fade(t, wn(152), wn(153) + 0.3);
  const cheer = fade(t, wn(154), wn(155));
  const side: [number, number, number, boolean, React.ReactElement][] = [
    [95, 1500, 470, false, <AfghanCivilian kind="man" seed={1} look={1} />],
    [255, 1440, 420, false, <TalibStudent seed={1} hold="rifle" look={1} />],
    [830, 1440, 420, true, <TalibStudent seed={2} hold="book" look={1} />],
    [990, 1500, 470, true, <AfghanCivilian kind="man" seed={3} look={1} />],
  ];
  return (
    <Stage>
      <Sky top="#6aa8dc" bot="#f4e8cc" id="s14Sky" />
      <Cam z={z} cx={540} cy={1000}>
        <Rays x={540} y={560} t={t} o={0.16} />
        <Shrine x={540} y={1060} s={1.05} />
        <rect x={-100} y={1060} width={1280} height={900} fill="#e8dcc2" />
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-120 + i * 165} 1060 L ${-420 + i * 240} 1920`} stroke="#d4c6a8" strokeWidth={3} />)}
        {/* stone terrace in front of the mosque door */}
        <path d="M 330 1236 H 750 L 780 1290 H 300 Z" fill="#cfc2a4" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <rect x={300} y={1290} width={480} height={44} fill="#b8aa8a" stroke={INK} strokeWidth={5} />
        {/* the cloak is draped from the shoulders down: the cloaked rig is revealed over the plain one by a wipe */}
        <defs><clipPath id="s14Robe"><rect x={200} y={0} width={680} height={900 + robe * 420} /></clipPath></defs>
        <At x={540} y={1262} h={640}><Omar variant="plain" mood="stern" blink={blinkAt(t, 2)} /></At>
        {robe > 0 && <g clipPath="url(#s14Robe)"><At x={540} y={1262} h={640}><Omar variant="amir" mood="stern" blink={blinkAt(t, 2)} /></At></g>}
        {side.map(([x, y, h, f, el], i) => (
          <g key={i} transform={`translate(0 ${Math.sin(t * 6 + i) * 5 * cheer})`}>
            <At x={x} y={y} h={h} flip={f}>{React.cloneElement(el as React.ReactElement<{ wave?: number; blink?: number; height?: number }>, { blink: blinkAt(t, 1 + i) })}</At>
          </g>
        ))}
        <Crowd y={1600} rows={2} n={8} s={0.95} t={t} cheer={cheer} />
      </Cam>
      <Txt x={540} y={330} s={58} fill="#1d1512" o={fade(t, wn(145), wn(145) + 0.3) * (1 - fade(t, wn(155), wn(156)))}>خرقه‌ی پیامبر</Txt>
      <g transform={`translate(540 340) scale(${pop(t, wn(156) - 0.05, 0.45)})`}>
        <rect x={-380} y={-90} width={760} height={150} rx={20} fill="#111" stroke="#ffcc33" strokeWidth={6} opacity={0.94} />
        <Txt x={0} y={24} s={92} fill="#ffcc33">امیرالمؤمنین</Txt>
      </g>
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S15 «تلویزیون ممنوع شد، موسیقی ممنوع شد، حتی بادبادک.» — three things, each struck out: a TV, a cassette, a kite.
const S15: React.FC = () => {
  const t = useT();
  return (
    <Stage>
      <Sky top="#6a8aa8" bot="#d8d0bc" id="s15Sky" />
      <Kabul y={1300} />
      <rect width={W} height={H} fill="#1d1512" opacity={0.35} />
      <g transform={`scale(1)`} opacity={pop(t, wn(157) - 0.1)}><TVSet x={290} y={640} s={1.25} on={t < wn(158) + 0.2 ? 1 : 0} /></g>
      <XMark x={290} y={640} k={lin(t, wn(158), wn(158) + 0.3, 0, 1)} s={0.9} />
      <g opacity={pop(t, wn(160) - 0.1)}><Cassette x={790} y={720} s={1.05} rot={8} tape={lin(t, wn(161), wn(162), 0, 1)} /></g>
      <XMark x={790} y={720} k={lin(t, wn(161), wn(161) + 0.3, 0, 1)} s={0.9} />
      <g opacity={pop(t, wn(163) - 0.1)}><Kite x={540} y={1090} s={1.3} t={t} /></g>
      <XMark x={540} y={1090} k={lin(t, wn(164) + 0.1, wn(164) + 0.4, 0, 1)} s={0.9} />
      <Stamp x={540} y={380} k={fade(t, wn(158), wn(158) + 0.2)} text="ممنوع" s={80} rot={-6} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S16 «مدرسه‌ی دخترها بسته شد.» — the blue door of a girls' school; two girls with their books; the chain goes on.
const S16: React.FC = () => {
  const t = useT();
  const a = cl(16);
  return (
    <Stage>
      <Sky top="#9ab8d0" bot="#ece2cc" id="s16Sky" />
      <Cam z={lerp(t, a, cl(17), 1, 1.08)} cx={540} cy={1000}>
        <SchoolDoor x={540} y={1300} s={1.15} locked={fade(t, wn(167), wn(167) + 0.3)} />
        <rect x={-100} y={1300} width={1280} height={700} fill="#b8a07a" />
        <At x={250} y={1480} h={560}><Girl seed={0} mood={t > wn(167) ? "scared" : "neutral"} blink={blinkAt(t, 1)} look={1} /></At>
        <At x={850} y={1480} h={520} flip><Girl seed={1} mood={t > wn(167) ? "scared" : "neutral"} blink={blinkAt(t, 4)} look={1} /></At>
      </Cam>
      <Stamp x={540} y={420} k={fade(t, wn(167), wn(167) + 0.25)} text="تعطیل" s={84} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S17 «بعد، یه مهمون اومد: اسامه بن لادن.» — night in Kandahar; Omar waits at his door; bin Laden walks in from the
// right with his men.
const S17: React.FC = () => {
  const t = useT();
  const a = cl(17);
  return (
    <Stage>
      <NightSkyB id="s17Sky" top="#060812" bot="#2a2a40" />
      <circle cx={860} cy={330} r={60} fill="#f4ecd0" />
      <MudTown y={1180} night lit={0.8} />
      <Desert y={1180} c="#3a3430" c2="#2e2a26" />
      <At x={290} y={1470} h={900}><Omar variant="plain" mood="neutral" wave={lerp(t, wn(172), wn(173), 0, 0.5)} blink={blinkAt(t, 2)} /></At>
      <Walker t={t} t0={a} t1={wn(173)} x0={1300} x1={760} y0={1470} y1={1470} h0={940} h1={940} seed={2} flip>
        <BinLaden variant="leader" mood="smile" blink={blinkAt(t, 5)} />
      </Walker>
      <g opacity={0.85}><Shadow><Walker t={t} t0={a} t1={wn(173)} x0={1560} x1={1000} y0={1420} y1={1420} h0={760} h1={760} seed={4} flip><Talib seed={3} /></Walker></Shadow></g>
      <Badge x={540} y={420} k={pop(t, wn(171))} text="مهمون" s={58} bg="#1d1512" />
      <NameCard x={540} y={420} k={pop(t, wn(173))} name="اسامه بن لادن" />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S18 «بعد از یازده سپتامبر، آمریکا گفت: «تحویلش بدین.»» — the towers burning; then Bush at the lectern.
const S18: React.FC = () => {
  const t = useT();
  const b = wn(180) - 0.05;
  if (t < b) {
    return (
      <Stage>
        <Sky top="#3d86d8" bot="#bfe1f6" id="s18Sky" />
        <Tower x={640} y={1360} w={140} h={960} hit={1} hitY={0.2} t={t} side="right" />
        <Tower x={470} y={1360} w={140} h={980} antenna hit={1} hitY={0.12} t={t} />
        <rect x={0} y={1360} width={W} height={600} fill="#2a5a7a" />
        <DateTag x={540} y={400} k={pop(t, wn(178) - 0.05)} text="۱۱ سپتامبرِ ۲۰۰۱" />
        <Vignette o={0.35} />
      </Stage>
    );
  }
  return (
    <Stage>
      <rect width={W} height={H} fill="#1e2c4a" />
      {Array.from({ length: 7 }, (_, i) => <rect key={i} x={0} y={i * 180} width={W} height={90} fill="#24345a" />)}
      <At x={540} y={1560} h={1120}><Bush talk={t > wn(181) ? talkAt(t) : 0} blink={blinkAt(t, 1)} /></At>
      <path d="M 300 1260 L 780 1260 L 740 1600 L 340 1600 Z" fill="#6a4a2a" stroke={INK} strokeWidth={6} />
      <circle cx={540} cy={1360} r={60} fill="#d4af37" stroke={INK} strokeWidth={4} />
      <path d="M 520 1270 L 500 1180 M 560 1270 L 580 1180" stroke="#222" strokeWidth={6} />
      <Bubble x={540} y={420} k={pop(t, wn(182) - 0.05)} text="تحویلش بدین!" s={70} dir={1} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S19 «ملا عمر گفت: «نه.»» — a close portrait of Omar on black; «نه!».
const S19: React.FC = () => {
  const t = useT();
  const a = cl(19);
  return (
    <Stage>
      <rect width={W} height={H} fill="#140e0c" />
      <Rays x={540} y={900} t={t} c="#ffcc33" o={0.1} />
      <g transform={`translate(0 ${lerp(t, a, cl(20), 20, -10)})`}><Crop x={90} y={560} w={900} h={960}><Omar variant="plain" mood="stern" blink={blinkAt(t, 1)} talk={t > wn(187) && t < wn(187) + 0.4 ? talkAt(t) : 0} /></Crop></g>
      <g transform={`translate(540 400) scale(${pop(t, wn(187) - 0.05, 0.4)})`}><Txt x={0} y={30} s={200} fill="#e2231a" stroke="#000" sw={14}>نه!</Txt></g>
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S20 «دو ماه بعد، حکومتِ طالبان سقوط کرد؛ و ملا عمر با موتور فرار کرد.» — B-52s over Kandahar at night, the flag
// falls; then Omar escapes on a motorbike into the dark, headlight off.
const S20: React.FC = () => {
  const t = useT();
  const a = cl(20), b = wn(195) - 0.05;
  if (t < b) {
    const sh = shake(t, wn(193), 0.6, 14);
    return (
      <Stage>
        <NightSkyB id="s20Sky" top="#04060c" bot="#28202a" />
        <B52 x={lin(t, a, b, -300, 1300)} y={330} s={0.9} bombs={1} t={t} />
        <g transform={`translate(${sh} ${sh * 0.5})`}>
          <MudTown y={1220} night />
          {[[260, wn(191)], [700, wn(192)], [480, wn(193)]].map(([x, at], i) => t > at && <g key={i}><circle cx={x} cy={1080} r={lin(t, at, at + 0.4, 10, 200)} fill="#ffb24a" opacity={1 - lin(t, at, at + 1, 0, 0.8)} /><Smoke x={x} y={1000} t={t - at} s={1.2} /></g>)}
          <Desert y={1220} c="#2e2a28" c2="#24201e" />
          <g transform={`translate(860 1380) rotate(${lerp(t, wn(193), wn(194) + 0.3, 0, 80)})`}><path d="M 0 0 V -300" stroke="#6a5a44" strokeWidth={10} /><g transform="translate(0 -300)"><TalibanFlag w={200} pole={false} t={t} /></g></g>
        </g>
        <DateTag x={540} y={560} k={pop(t, a + 0.1)} text="دسامبرِ ۲۰۰۱" />
        <Vignette o={0.55} />
      </Stage>
    );
  }
  return (
    <Stage>
      <NightSkyB id="s20Sky2" top="#04060c" bot="#1c2030" />
      <circle cx={180} cy={360} r={50} fill="#f4ecd0" opacity={0.85} />
      <Hills y={1180} c="#141420" seed={8} amp={1.4} />
      <Desert y={1180} c="#2a2628" c2="#221e20" />
      <path d="M -100 1360 H 1180" stroke="#3a3436" strokeWidth={130} />
      <Motorbike x={lin(t, b, cl(21), -200, 1250)} y={1420} s={1.3} t={t} color="#2a2a2e">
        <Rider id="s20rd"><Omar variant="plain" mood="stern" blink={blinkAt(t, 3)} /></Rider>
      </Motorbike>
      {Array.from({ length: 5 }, (_, i) => { const k = ((t * 1.4 + i / 5) % 1); return <circle key={i} cx={lin(t, b, cl(21), -200, 1250) - 260 - k * 300} cy={1380 - k * 60} r={20 + k * 60} fill="#5a5048" opacity={0.4 * (1 - k)} />; })}
      <Badge x={540} y={430} k={pop(t, wn(199))} text="فرار" s={64} bg="#1d1512" />
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S21 «وقتی مرد، طالبان دو سال مرگش رو مخفی کردن.» — an unmarked grave at dusk; «۲ سال» and «مخفی».
const S21: React.FC = () => {
  const t = useT();
  // (line 21)
  return (
    <Stage>
      <Sky top="#2a2a3a" bot="#a07a6a" id="s21Sky" />
      <Hills y={1150} c="#3a3038" seed={9} />
      <Desert y={1150} c="#7a6650" c2="#6a5644" />
      <Grave x={540} y={1360} s={1.6} t={t} unknown />
      <Counter x={540} y={430} k={pop(t, wn(205) - 0.05)} value="۲ سال" />
      <Stamp x={540} y={760} k={fade(t, wn(208), wn(208) + 0.25)} text="مخفی" s={90} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S22 «بیست سال بعد، آمریکا رفت؛» — Kabul airport, August 2021: the last C-17 takes off to the right.
const S22: React.FC = () => {
  const t = useT();
  // (line 22)
  const k = lin(t, wn(213) - 0.4, cl(23), 0, 1);
  return (
    <Stage>
      <Sky top="#e09a5a" bot="#f8dcb0" id="s22Sky" />
      <Kabul y={1120} dusk />
      <Runway y={1180} />
      <ControlTower x={160} y={1180} s={0.8} />
      <C17 x={260 + k * 1000} y={1240 - k * k * 600} s={0.85} rot={-12 * k} gear={k < 0.3} t={t} />
      <Counter x={540} y={430} k={pop(t, wn(210) - 0.05)} value="۲۰ سال" />
      <DateTag x={540} y={640} k={pop(t, wn(213))} text="اوتِ ۲۰۲۱" />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S23 «و طالبان دوباره برگشتن به کابل.» — Kabul again; the white flag rises in the foreground; the pickups are back.
const S23: React.FC = () => {
  const t = useT();
  const a = cl(23);
  return (
    <Stage>
      <Sky top="#7ab0dc" bot="#eae4d4" id="s23Sky" />
      <Kabul y={1220} />
      <Desert y={1220} c="#b8a07a" c2="#a88e68" />
      {[0, 1].map((i) => <Ranger key={i} x={lin(t, a, a + 4, -260 - i * 480, 1100 - i * 480)} y={1330} s={0.75} t={t + i} color={["#e8e2d0", "#5f6a4a"][i]} flag="taliban" riders={3} />)}
      <At x={540} y={1500} h={1000}><Talib seed={1} flag blink={blinkAt(t, 2)} /></At>
      <g transform={`translate(540 430) scale(${pop(t, wn(216) - 0.05, 0.45)})`}><Txt x={0} y={0} s={150} fill="#f7f6f2" stroke="#000" sw={12}>طالبان</Txt></g>
      <DateTag x={540} y={560} k={pop(t, wn(219))} text="۲۰۲۱" />
      <Vignette o={0.4} />
    </Stage>
  );
};
// ── outro: Raze.Dastan + subscribe (YouTube) / MajaraStory + follow (Instagram) — as in the earlier videos
const NAR_END = 221;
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
        <linearGradient id="o15Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b1524" /><stop offset="1" stopColor="#0f0c14" /></linearGradient>
        <linearGradient id="o15Btn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f58529" /><stop offset="0.5" stopColor="#dd2a7b" /><stop offset="1" stopColor="#8134af" /></linearGradient>
        <linearGradient id="o15Fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c0808" stopOpacity="0" /><stop offset="1" stopColor="#0c0808" stopOpacity="1" /></linearGradient>
        <clipPath id="o15Clip"><rect x={0} y={0} width={W} height={1320} /></clipPath>
        <clipPath id="o15Logo"><rect x={-180} y={-180} width={360} height={360} rx={44} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#o15Bg)" />
      <ellipse cx={540} cy={1000} rx={560} ry={380} fill="#2a2136" opacity={lerp(t, t0, t0 + 0.5, 0, 0.7)} />
      {yt ? (
        <g transform={`translate(540 320) scale(${pop(t, t0 + 0.05, 0.45)})`}>
          <rect x={-184} y={-184} width={368} height={368} rx={48} fill="#050505" stroke="#7a1a14" strokeWidth={6} />
          <g clipPath="url(#o15Logo)"><image href={staticFile("brand/raze-logo.png")} x={-180} y={-180} width={360} height={360} /></g>
        </g>
      ) : <g transform={`translate(540 360) scale(${pop(t, t0 + 0.05, 0.45)})`}><MajaraLogo s={0.36} /></g>}
      <text x={540} y={590} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={58} letterSpacing={1} fill="#F4EAD5" opacity={lerp(t, t0 + 0.2, t0 + 0.6, 0, 1)}>{yt ? "Raze.Dastan" : "MajaraStory"}</text>
      <g clipPath="url(#o15Clip)">
        <g opacity={op(0.45)} transform={`translate(0 ${rise(0.45)})`}><At x={225} y={1500} h={840}><Saddam variant="uniform" mood="neutral" blink={blinkAt(t, 1)} /></At></g>
        <g opacity={op(0.7)} transform={`translate(0 ${rise(0.7)})`}><At x={855} y={1500} h={840}><Bashar variant="power" mood="neutral" blink={blinkAt(t, 3)} /></At></g>
        <g opacity={op(0.6)} transform={`translate(0 ${rise(0.6)})`}><At x={540} y={1530} h={880}><Gaddafi variant="old" mood="neutral" blink={blinkAt(t, 2)} /></At></g>
        <rect x={0} y={1180} width={W} height={140} fill="url(#o15Fade)" />
      </g>
      <rect x={0} y={1320} width={W} height={600} fill="#0c0808" />
      <Txt x={540} y={1400} s={42} fill="#d8c8c0" o={lerp(t, t0 + 1.1, t0 + 1.5, 0, 1)}>داستان‌های واقعی تاریخ</Txt>
      <g transform={`translate(540 1500) scale(${pop(t, t0 + 1.4) * (press ? 0.92 : 1)})`}>
        <rect x={-200} y={-48} width={400} height={96} rx={yt ? 20 : 48} fill={done ? "#3a3445" : yt ? "#e01e1e" : "url(#o15Btn)"} />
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
  const b = nx === -2 ? (yt ? V15_FRAMES_YT : V15_FRAMES) / FPS + 1 : nx < 0 ? t0 : cl(nx);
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
const YEARS: [number, number, string][] = [[5, 11, "۱۹۸۹،"], [44, 50, "۱۹۹۴،"], [64, 64, "۳۰"], [67, 67, "۱۶"], [117, 123, "۱۹۹۶،"], [178, 178, "۱۱"], [210, 210, "۲۰"]];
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

export const V15: React.FC<{ withAudio: boolean; version?: "insta" | "youtube" }> = ({ withAudio, version = "youtube" }) => {
  const yt = version === "youtube";
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {(yt ? SCENES_YT : SCENES).map(([a, b, C], i) => <Sequence key={i} from={fr(a)} durationInFrames={Math.max(1, fr(b) - fr(a))}><SceneStart.Provider value={fr(a) / FPS}><C /></SceneStart.Provider></Sequence>)}
      <Captions yt={yt} />
      {withAudio && <Audio src={staticFile(yt ? "vo15/narration-yt.mp3" : "vo15/narration-insta.mp3")} />}
    </AbsoluteFill>
  );
};

