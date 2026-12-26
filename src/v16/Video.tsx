import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { Saddam } from "../characters/Saddam";
import { Gaddafi } from "../characters/Gaddafi";
import { Bashar } from "../characters/SyriaCast";
import { Begin, Islambouli, Mubarak, Nasser, Sadat, Shah } from "../characters/SadatCast";
import { Turk } from "../characters/AtaturkCast";
import { Official } from "../characters/RomaniaCast";
import { Place } from "../v01/props";
import { INK, WCDefs, Smoke, Crowd } from "../v07/props";
import { T55 } from "../v15/props";
import { Azadi, Boeing707, Cairo, CellBars, Chair, Cinema, Coffin, Door, EgyptFlag, GunTruck, IsraelFlag, Jerusalem, KingdomFlag, Knesset, Ledger, Milad, NobelMedal, Palm, ParadeJet, Podium, Pyramids, RadioMic, RifaiMosque, RubberBoat, SandWall, SpyRadio, Stand, StreetSign, WaterCannon } from "./props";
import { AUDIO_LEN_YT, LINES, WORDS_YT } from "./words-yt";
import { AUDIO_LEN, WORDS as WORDS_IN } from "./words-insta";
import { MajaraLogo } from "../v02/Video";

// Video 16 — Anwar Sadat (1942–1981). Persian narration, voice: Peyman.
// 1080x1920, 30 fps. Times are seconds of public/vo16/narration-yt.mp3; word i starts at WORDS_YT[i][0];
// LINES[k] = first word of line k. Vehicles and aircraft move nose first (+x).
const W = 1080, H = 1920;
const FPS = 30;
const TAIL = -0.12;
export const V16_FRAMES_YT = Math.round((AUDIO_LEN_YT + TAIL) * FPS);
export const V16_FRAMES = Math.round((AUDIO_LEN + TAIL) * FPS);
const WORDS = WORDS_YT;
const fr = (t: number) => Math.min(Math.max(V16_FRAMES, V16_FRAMES_YT), Math.round(t * FPS));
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
export const PhotoFrame: React.FC<{ x: number; y: number; w: number; h: number; k: number; rot?: number; label?: string; labelSize?: number; children: React.ReactNode }> = ({ x, y, w, h, k, rot = 0, label, labelSize = 46, children }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
    <rect x={-w / 2 - 18} y={-h / 2 - 18} width={w + 36} height={h + 36 + (label ? 80 : 0)} fill="#000" opacity={0.35} transform="translate(12 14)" />
    <rect x={-w / 2 - 18} y={-h / 2 - 18} width={w + 36} height={h + 36 + (label ? 80 : 0)} fill="#f4f1ea" stroke={INK} strokeWidth={6} />
    <svg x={-w / 2} y={-h / 2} width={w} height={h} viewBox={`0 0 ${w} ${h}`}>{children}</svg>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="none" stroke={INK} strokeWidth={4} />
    {label && <Txt x={0} y={h / 2 + 66 - (46 - labelSize) * 0.35} s={labelSize}>{label}</Txt>}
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
// ── V16 bits
const Desert: React.FC<{ y: number; c?: string; c2?: string }> = ({ y, c = "#c8a878", c2 = "#b8966a" }) => (
  <g><rect x={-300} y={y} width={W + 600} height={H - y + 300} fill={c} />{Array.from({ length: 24 }, (_, i) => <ellipse key={i} cx={(i * 173) % W} cy={y + 30 + ((i * 67) % (H - y))} rx={40 + (i % 4) * 18} ry={7} fill={c2} opacity={0.6} />)}</g>
);
export const Hills: React.FC<{ y: number; c: string; seed?: number; amp?: number }> = ({ y, c, seed = 0, amp = 1 }) => {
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
export const Rider: React.FC<{ children: React.ReactElement<{ height?: number }>; id: string }> = ({ children, id }) => (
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

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════
// ── V16 bits
const Sand: React.FC<{ y: number; c?: string; c2?: string }> = ({ y, c = "#d8b070", c2 = "#c49a5a" }) => <Desert y={y} c={c} c2={c2} />;
const Moon: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 60 }) => <g><circle cx={x} cy={y} r={r * 2.2} fill="#fff6d8" opacity={0.08} /><circle cx={x} cy={y} r={r} fill="#f4ecd0" /></g>;
const Sun: React.FC<{ x: number; y: number; r?: number; c?: string }> = ({ x, y, r = 110, c = "#fff0c0" }) => <g><circle cx={x} cy={y} r={r * 2} fill={c} opacity={0.18} /><circle cx={x} cy={y} r={r} fill={c} /></g>;
const Water: React.FC<{ y0: number; y1: number; t: number; c?: string; night?: boolean }> = ({ y0, y1, t, c = "#3a7aa8", night }) => (
  <g>
    <rect x={-100} y={y0} width={1280} height={y1 - y0} fill={c} />
    {Array.from({ length: 18 }, (_, i) => { const yy = y0 + 14 + ((i * 37) % (y1 - y0 - 20)); const xx = ((i * 211 + t * 40 * (1 + (i % 3))) % 1300) - 110; return <path key={i} d={`M ${xx} ${yy} q 20 -8 40 0 t 40 0`} stroke={night ? "#8aa0c8" : "#d8ecf4"} strokeWidth={4} fill="none" opacity={0.5} />; })}
  </g>
);
// a framed rig standing behind a low wall (the reviewing stand): only the part above wallY shows
const Behind: React.FC<{ wallY: number; id: string; children: React.ReactNode }> = ({ wallY, id, children }) => (
  <g><defs><clipPath id={id}><rect x={-200} y={-200} width={1480} height={wallY + 200} /></clipPath></defs><g clipPath={`url(#${id})`}>{children}</g></g>
);
const Ribbon: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <path d={`M ${x + w / 2 - 110} ${y - w * 0.7 - 16} L ${x + w / 2 + 16} ${y - w * 0.7 - 16} L ${x + w / 2 + 16} ${y - w * 0.7 + 110} Z`} fill="#111" />
);
const Ticket: React.FC<{ x: number; y: number; k: number; rot?: number }> = ({ x, y, k, rot = 8 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
    <path d="M -170 -80 H 170 V -24 A 24 24 0 0 0 170 24 V 80 H -170 V 24 A 24 24 0 0 0 -170 -24 Z" fill="#e8c890" stroke={INK} strokeWidth={5} />
    <path d="M 90 -80 V 80" stroke={INK} strokeWidth={3} strokeDasharray="10 8" />
    <Txt x={-36} y={-14} s={46} fill="#7a1a1a">بلیت سینما</Txt>
    <Txt x={-36} y={48} s={32} fill={INK}>۲۲ ژوئیه‌ی ۱۹۵۲</Txt>
    <Latin x={130} y={12} s={30} fill="#7a1a1a">№ 47</Latin>
  </g>
) : null;
// a German agent in a long coat and fedora, seen as a dark figure against the lamp light
const Agent: React.FC<{ seed?: number; height?: number }> = ({ seed = 0, height = 800 }) => (
  <Turk kind="man" hat="fedora" modern seed={seed} mood="stern" height={height} />
);

// ── SHook «مردی که شاهِ ایران رو پناه داد؛ و ایران، به اسمِ قاتلش خیابون زد.» — dusk at Giza: the three pyramids and
// the Sphinx; Sadat greets the Shah (no tears). Then Tehran — the Azadi and Milad towers — and the blue street sign
// «خالد اسلامبولی» with the killer's photo.
const SHook: React.FC = () => {
  const t = useT();
  const b = wn(7) - 0.05;
  if (t < b) {
    const z = lin(t, 0, b, 1.0, 1.07);
    return (
      <Stage>
        <Sky top="#3a2a4a" bot="#f0a060" id="hkSky" />
        <Sun x={780} y={900} r={120} c="#ffd890" />
        <Cam z={z} cx={540} cy={1000}>
          <Pyramids x={500} y={1150} s={1.15} dusk />
          <Sand y={1150} c="#c89060" c2="#b07c50" />
          <Palm x={60} y={1290} s={1.15} t={t} />
          <Palm x={1030} y={1310} s={1.05} t={t + 1} />
          <ellipse cx={540} cy={1452} rx={460} ry={22} fill="#000" opacity={0.25} />
          <At x={330} y={1460} h={900}><Shah variant="flight" mood="neutral" blink={blinkAt(t, 1)} look={0.5} /></At>
          <At x={760} y={1460} h={900} flip><Sadat variant="suit" mood="smile" blink={blinkAt(t, 3)} look={0.4} wave={lerp(t, 0.3, 0.9, 0, 0.7)} /></At>
        </Cam>
        <NamePlate x={330} y={420} k={pop(t, 0.2)} text="شاه ایران" s={0.9} />
        <NamePlate x={760} y={420} k={pop(t, 0.5)} text="انور سادات" s={0.9} />
        <Badge x={540} y={600} k={pop(t, wn(5))} text="پناه" bg="#ffcc33" fg={INK} s={56} />
        <Vignette o={0.5} />
      </Stage>
    );
  }
  const z = lin(t, b, cl(1), 1.06, 1.0);
  return (
    <Stage>
      <Sky top="#6aa8d8" bot="#e8eef0" id="hkTeh" />
      <path d="M -100 1060 L 120 930 L 300 1000 L 520 880 L 760 990 L 960 900 L 1180 1000 L 1180 1200 L -100 1200 Z" fill="#a8b4c4" />
      <path d="M 460 900 L 520 880 L 580 902 L 540 910 Z" fill="#fff" />
      <Cam z={z} cx={540} cy={1100}>
        <Milad x={170} y={1300} s={1.0} />
        <Skyline y={1310} c="#8a8a96" />
        <Azadi x={590} y={1330} s={1.25} hole="#b8d0e4" />
        <rect x={-100} y={1330} width={1280} height={600} fill="#6a6a6e" />
        <path d="M -100 1400 H 1180" stroke="#f4f4f0" strokeWidth={8} strokeDasharray="60 50" />
      </Cam>
      <Framed x={880} y={800} w={230} k={pop(t, wn(11) - 0.1)} rot={4} label="قاتل"><Islambouli mood="stern" rifle={false} /></Framed>
      <StreetSign x={500} y={470} k={pop(t, wn(10) - 0.15)} s={0.95} name="خالد اسلامبولی" />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S1 «انور سادات، افسرِ جوونی بود که توی جنگِ جهانیِ دوم، برای همکاری با جاسوس‌های آلمانی افتاد زندان.» — night in a
// houseboat cabin on the Nile: young Sadat, two agents in fedoras, a spy radio ticking; then the cell bars drop.
const S1: React.FC = () => {
  const t = useT();
  const a = cl(1), jail = wn(29) - 0.05;
  const z = lin(t, a, cl(2), 1.0, 1.08);
  const bars = lerp(t, jail, jail + 0.4, 0, 1);
  return (
    <Stage>
      <rect width={W} height={H} fill="#3a2418" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M -50 ${120 + i * 110} H 1130`} stroke="#2a180e" strokeWidth={6} />)}
      <Cam z={z} cx={540} cy={1000}>
        {/* two portholes on the Nile at night */}
        {[270, 810].map((px, i) => (
          <g key={px}>
            <defs><clipPath id={`s1p${i}`}><circle cx={px} cy={620} r={120} /></clipPath></defs>
            <g clipPath={`url(#s1p${i})`}>
              <rect x={px - 130} y={490} width={260} height={260} fill="#14203a" />
              {i === 1 && <Moon x={px + 30} y={570} r={34} />}
              <Water y0={660} y1={760} t={t} c="#1a2a48" night />
              <path d={`M ${px - 130} 660 L ${px - 60} 640 L ${px + 20} 655 L ${px + 130} 645 V 662 H ${px - 130} Z`} fill="#0a1020" />
              {i === 0 && <g transform={`translate(${px - 20} 650)`}><path d="M 0 0 L 0 -90 L 50 -10 Z" fill="#d8d0b8" opacity={0.8} /><path d="M -40 0 H 50 L 40 12 H -30 Z" fill="#0a1020" /></g>}
            </g>
            <circle cx={px} cy={620} r={120} fill="none" stroke="#b08a4a" strokeWidth={22} />
            <circle cx={px} cy={620} r={132} fill="none" stroke={INK} strokeWidth={5} />
          </g>
        ))}
        <Lamp x={540} y={360} on={0.9 + 0.1 * Math.sin(t * 9)} />
        <ellipse cx={540} cy={1300} rx={520} ry={260} fill="#ffcc77" opacity={0.08} />
        <g opacity={1 - bars * 0.6}>
          <At x={830} y={1450} h={800} flip><Agent seed={2} /></At>
          <At x={990} y={1460} h={760} flip><Agent seed={5} /></At>
        </g>
        <At x={260} y={1450} h={820}><Sadat variant="young" mood={t > jail ? "scared" : "stern"} blink={blinkAt(t, 2)} look={0.5} /></At>
        {/* the table with the spy radio */}
        <rect x={360} y={1250} width={520} height={30} fill="#6a4a2a" stroke={INK} strokeWidth={5} />
        <path d="M 400 1280 V 1450 M 840 1280 V 1450" stroke="#4a3018" strokeWidth={16} />
        <SpyRadio x={640} y={1250} s={0.85} t={t} on={t < jail ? 1 : 0} />
      </Cam>
      <NameCard x={540} y={420} k={pop(t, wn(14)) * (1 - fade(t, wn(21), wn(21) + 0.2))} name="انور سادات" sub="افسر جوان ارتش مصر" />
      <DateTag x={540} y={420} k={pop(t, wn(21))} text="جنگ جهانی دوم" />
      {t > jail && <rect width={W} height={H} fill="#000" opacity={0.35 * bars} />}
      <CellBars x0={-40} x1={1120} y0={-40} y1={1480} drop={bars} n={9} />
      <Film t={t} o={0.8} />
      <Sepia o={0.14} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S2 «سالِ ۱۹۵۲، افسرهای آزاد کودتا کردن.» — night in Cairo: army trucks roll right through the empty boulevard,
// three officers in silhouette watch under a street lamp; the old royal flag on the palace.
const S2: React.FC = () => {
  const t = useT();
  const a = cl(2), b = cl(3);
  return (
    <Stage>
      <NightSkyB id="s2Sky" />
      <Moon x={860} y={360} r={50} />
      <Cairo y={1180} c="#1e2034" lit={0.8} />
      <KingdomFlag x={140} y={720} w={170} t={t} />
      <rect x={-100} y={1180} width={1280} height={800} fill="#2a2a30" />
      <path d="M -100 1330 H 1180" stroke="#c8c0a0" strokeWidth={6} strokeDasharray="50 40" opacity={0.6} />
      <GunTruck x={lin(t, a, b + 0.5, -400, 1500)} y={1290} s={0.7} t={t} gun={false} />
      <GunTruck x={lin(t, a, b + 0.5, -400, 1500) - 620} y={1290} s={0.7} t={t + 0.3} gun={false} />
      <Shadow o={0.95}>
        <At x={180} y={1470} h={760}><Sadat variant="young" /></At>
        <At x={360} y={1480} h={800}><Sadat variant="young" /></At>
        <At x={540} y={1470} h={740} flip><Sadat variant="young" /></At>
      </Shadow>
      <DateTag x={540} y={400} k={pop(t, wn(31))} text="۱۹۵۲" />
      <Badge x={360} y={570} k={pop(t, wn(39))} text="افسران آزاد" bg="#1d2b4a" fg="#f4e6c0" s={50} />
      <Film t={t} o={0.7} />
      <Sepia o={0.1} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S3 «شبِ کودتا، سادات رفت سینما؛ و عمداً با یکی دعوا کرد که توی کلانتری ثبت بشه؛» — the lit cinema; Sadat walks in,
// picks a fight with a man in a fez, a policeman blows his whistle.
const S3: React.FC = () => {
  const t = useT();
  const a = cl(3), f = wn(49) - 0.1, cop = wn(55);
  const sh = t > f && t < cop ? Math.sin(t * 40) * 5 : 0;
  return (
    <Stage>
      <NightSkyB id="s3Sky" />
      <rect x={-100} y={1380} width={1280} height={600} fill="#3a3436" />
      <Cam z={lin(t, a, cl(4), 1.0, 1.06)} cx={540} cy={1100} dx={sh}>
        <Cinema x={540} y={1380} s={1.15} t={t} />
        <Walker t={t} t0={a} t1={wn(47)} x0={-80} x1={330} y0={1460} y1={1460} h0={800} h1={800} seed={1}><Sadat variant="young" mood={t > f ? "stern" : "neutral"} blink={blinkAt(t, 1)} talk={t > f && t < cop ? talkAt(t) : 0} /></Walker>
        {t > wn(47) - 0.2 && <At x={740} y={1460} h={780} flip><Turk kind="man" hat="fez" modern seed={3} mood={t > f ? "stern" : "neutral"} blink={blinkAt(t, 4)} talk={t > f + 0.3 && t < cop ? talkAt(t + 1) : 0} /></At>}
        {t > cop - 0.1 && <Walker t={t} t0={cop - 0.1} t1={cl(4)} x0={1180} x1={960} y0={1470} y1={1470} h0={820} h1={820} seed={2} flip><Turk kind="man" hat="cap" modern seed={6} mood="stern" /></Walker>}
      </Cam>
      <Bubble x={300} y={620} k={pop(t, f) * (t < cop ? 1 : 0)} text="!" dir={1} />
      <Bubble x={780} y={640} k={pop(t, f + 0.35) * (t < cop ? 1 : 0)} text="؟!" />
      <Badge x={540} y={420} k={pop(t, wn(56))} text="کلانتری" bg="#1d2b4a" fg="#f4e6c0" s={52} />
      <Film t={t} o={0.7} />
      <Sepia o={0.1} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S4 «که اگه کودتا شکست خورد، مدرک داشته باشه اون شب سینما بوده.» — the police ledger is filled in under a desk lamp;
// a cinema ticket drops beside it, «مدرک» stamped.
const S4: React.FC = () => {
  const t = useT();
  const a = cl(4);
  return (
    <Stage>
      <rect width={W} height={H} fill="#4a3020" />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M -50 ${200 + i * 160} Q 540 ${180 + i * 160} 1130 ${210 + i * 160}`} stroke="#3a2416" strokeWidth={5} fill="none" />)}
      <ellipse cx={540} cy={960} rx={560} ry={460} fill="#ffcc77" opacity={0.12} />
      <Cam z={lin(t, a, cl(5), 1.0, 1.1)} cx={540} cy={950}>
        <Ledger x={540} y={950} s={1.45} k={fade(t, a + 0.1, a + 0.8)} />
        <Ticket x={760} y={1290} k={pop(t, wn(64) - 0.1)} />
      </Cam>
      <Stamp x={330} y={1290} k={pop(t, wn(64) + 0.15)} text="مدرک" />
      <Film t={t} o={0.6} />
      <Sepia o={0.12} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S5 «ولی کودتا موفق شد.» — morning: young Sadat at the radio microphone (he read the first statement), crowds cheer.
const S5: React.FC = () => {
  const t = useT();
  const a = cl(5);
  return (
    <Stage>
      <Sky top="#7ab8e8" bot="#f4ecd8" id="s5Sky" />
      <Sun x={820} y={420} r={80} />
      <Cairo y={1150} c="#b8a890" />
      <rect x={-100} y={1150} width={1280} height={800} fill="#c8b490" />
      <Crowd y={1300} rows={2} n={11} s={0.7} t={t} cheer={1} />
      <At x={400} y={1470} h={860}><Sadat variant="young" mood="smile" blink={blinkAt(t, 2)} talk={talkAt(t)} /></At>
      <RadioMic x={700} y={1470} s={1.35} />
      <Flash t={t} at={a} d={0.3} />
      <Film t={t} o={0.6} />
      <Sepia o={0.08} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S6 «سال‌ها سایه‌ی ناصر بود؛ ناصر که مُرد، رئیس‌جمهور شد.» — Nasser towers in front, Sadat small in his shadow; then
// Nasser's photo with the black ribbon, and Sadat steps forward under the UAR flag.
const S6: React.FC = () => {
  const t = useT();
  const d = wn(81) - 0.05;
  if (t < d) {
    return (
      <Stage>
        <Sky top="#2a3a5a" bot="#c8b8a0" id="s6Sky" />
        <EgyptFlag x={860} y={420} w={180} t={t} uar />
        <rect x={-100} y={1450} width={1280} height={500} fill="#3a3030" />
        <g style={{ filter: "brightness(0.5)" }}>
          <At x={720} y={1460} h={600} flip><Sadat variant="suit" mood="neutral" blink={blinkAt(t, 3)} look={-0.4} /></At>
        </g>
        <At x={420} y={1560} h={1180}><Nasser mood="smile" blink={blinkAt(t, 1)} talk={t > wn(76) && t < wn(78) ? 0 : 0} /></At>
        <NamePlate x={420} y={400} k={pop(t, wn(77))} text="جمال عبدالناصر" s={0.9} />
        <Vignette o={0.5} />
      </Stage>
    );
  }
  return (
    <Stage>
      <Sky top="#1a2238" bot="#6a5a5a" id="s6Sky2" />
      <EgyptFlag x={700} y={460} w={200} t={t} uar />
      <rect x={-100} y={1450} width={1280} height={500} fill="#2a2426" />
      <Framed x={280} y={780} w={300} k={pop(t, d)} rot={-4}><Nasser mood="neutral" /></Framed>
      <g transform="translate(280 780) rotate(-4) translate(-280 -780)"><Ribbon x={280} y={780} w={300} /></g>
      <Candle x={150} y={1180} t={t} />
      <Candle x={410} y={1190} t={t + 1} />
      <At x={lerp(t, wn(82), wn(83), 900, 760)} y={1470} h={lerp(t, wn(82), wn(83), 760, 900)}><Sadat variant="suit" mood="stern" blink={blinkAt(t, 2)} /></At>
      <NameCard x={600} y={400} k={pop(t, wn(82))} name="رئیس‌جمهور" sub="۱۹۷۰" />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S7 «رقیب‌ها فکر کردن عروسکِ خودشونه؛ چند ماه بعد، همه‌شون رو دستگیر کرد.» — a shadow hand works Sadat on strings while
// three officials grin; the strings snap; the rivals end up behind bars, stamped «دستگیر».
const S7: React.FC = () => {
  const t = useT();
  const a = cl(7), c = wn(92) - 0.05;
  if (t < c) {
    return (
      <Stage>
        <rect width={W} height={H} fill="#2a2024" />
        <ellipse cx={540} cy={1100} rx={520} ry={420} fill="#ffcc77" opacity={0.12} />
        <path d="M -100 1450 H 1180 V 1950 H -100 Z" fill="#3a2a24" />
        <At x={150} y={1300} h={620}><Official tone={0} glasses seed={1} hat={false} /></At>
        <At x={930} y={1300} h={620} flip><Official tone={1} seed={2} hat={false} /></At>
        <At x={540} y={1460} h={820}><Sadat variant="suit" mood="neutral" blink={blinkAt(t, 1)} wave={0.3 + 0.3 * Math.sin(t * 3)} /></At>
        <Puppeteer t={t} k={fade(t, a, a + 0.5)} xs={[410, 670]} y1={1000} />
        <Badge x={540} y={560} k={pop(t, wn(87))} text="عروسک؟" bg="#f4efe2" fg={INK} s={52} />
        <Vignette o={0.55} />
      </Stage>
    );
  }
  return (
    <Stage>
      <rect width={W} height={H} fill="#2a2a2e" />
      <rect x={-100} y={1450} width={1280} height={500} fill="#1e1e22" />
      <At x={230} y={1460} h={760}><Official tone={0} glasses seed={1} hat={false} /></At>
      <At x={540} y={1460} h={780}><Official tone={2} seed={3} hat={false} /></At>
      <At x={850} y={1460} h={760} flip><Official tone={1} seed={2} hat={false} /></At>
      <CellBars x0={-40} x1={1120} y0={-40} y1={1470} drop={lerp(t, c, c + 0.35, 0, 1)} n={9} />
      <Stamp x={540} y={500} k={pop(t, wn(94))} text="دستگیر" />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S8 «سالِ ۱۹۷۳، ارتشِ مصر یهو از کانالِ سوئز رد شد و به اسرائیل حمله کرد.» — the canal: rubber boats cross towards the
// sand rampart, water cannons cut a breach, T-55s roll right along the bank, the Egyptian flag goes up on the rampart.
const S8: React.FC = () => {
  const t = useT();
  const a = cl(8), b = cl(9);
  const breach = lerp(t, wn(108), wn(110), 0, 1);
  const flagUp = lerp(t, wn(112), wn(115), 0, 1);
  return (
    <Stage>
      <Sky top="#7ab0d8" bot="#f0e4c8" id="s8Sky" />
      <Sun x={180} y={360} r={70} />
      <Cam z={lin(t, a, b, 1.0, 1.06)} cx={540} cy={1100}>
        <SandWall y={1120} breach={breach} />
        {flagUp > 0 && <g transform={`translate(0 ${(1 - flagUp) * 260})`}><EgyptFlag x={560} y={540} w={170} t={t} /></g>}
        <Water y0={1120} y1={1310} t={t} c="#3a7aa8" />
        {[0, 1, 2].map((i) => {
          const k = lin(t, a + i * 0.5, wn(110), 0, 1);
          return <RubberBoat key={i} x={150 + i * 330 + k * 120} y={1300 - k * 150 + i * 6} s={0.8 + 0.1 * (1 - k)} t={t + i} n={4} />;
        })}
        <WaterCannon x={260} y={1300} t={t} k={fade(t, wn(104), wn(105)) * (1 - fade(t, wn(111), wn(112)))} />
        <rect x={-100} y={1310} width={1280} height={700} fill="#d8b878" />
        <T55 x={lin(t, a, b, -300, 1000)} y={1450} s={0.75} t={t} dust />
        <T55 x={lin(t, a, b, -300, 1000) - 560} y={1460} s={0.75} t={t + 0.4} dust />
        <Smoke x={860} y={830} t={t} s={0.5} color="#8a8478" o={0.4} />
      </Cam>
      <DateTag x={540} y={400} k={pop(t, wn(96))} text="۱۹۷۳" />
      <MapPin2 x={350} y={1110} k={pop(t, wn(108))} label="کانال سوئز" />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S9 «ولی چهار سال بعد، سوارِ هواپیما شد، رفت اورشلیم، و توی پارلمانِ اسرائیل سخنرانی کرد.» — the EgyptAir 707 flies right
// over the sea to Jerusalem; then the Knesset: Sadat at the podium, Begin listening.
const S9: React.FC = () => {
  const t = useT();
  const a = cl(9), k = wn(126) - 0.05;
  if (t < k) {
    const px = lin(t, a, k, -260, 1250);
    return (
      <Stage>
        <Sky top="#4a8ac8" bot="#f4e8d0" id="s9Sky" />
        <Clouds t={t} y={520} o={0.7} />
        <Water y0={1250} y1={1950} t={t} c="#2a6a9a" />
        <g opacity={fade(t, wn(124), wn(125))}><Jerusalem y={1260} s={0.9} /></g>
        <Boeing707 x={px} y={lin(t, a, k, 820, 900)} s={1.15} rot={lin(t, a, k, -3, 4)} />
        <DateTag x={540} y={400} k={pop(t, wn(118))} text="۱۹۷۷" />
        <MapPin2 x={540} y={1080} k={pop(t, wn(125))} label="اورشلیم" />
        <Vignette o={0.35} />
      </Stage>
    );
  }
  return (
    <Stage>
      <Knesset y={1450} />
      <IsraelFlag x={60} y={430} w={150} t={t} />
      <EgyptFlag x={870} y={430} w={150} t={t + 1} />
      <rect x={-100} y={1450} width={1280} height={500} fill="#5a3a22" />
      <At x={880} y={1470} h={700} flip><Begin mood="neutral" blink={blinkAt(t, 4)} look={-0.6} /></At>
      <At x={470} y={1440} h={940}><Sadat variant="suit" mood="neutral" blink={blinkAt(t, 1)} talk={talkAt(t)} /></At>
      <Podium x={470} y={1470} s={1.1} />
      <NamePlate x={880} y={760} k={pop(t, k + 0.3)} text="بگین" s={0.8} />
      <Badge x={540} y={420} k={pop(t, wn(128))} text="کنست" bg="#1f4f9a" fg="#fff" s={54} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S10 «صلح کرد، و جایزه‌ی صلحِ نوبل گرفت.» — Sadat and Begin shake hands between the two flags; the Nobel medal.
const S10: React.FC = () => {
  const t = useT();
  return (
    <Stage>
      <Sky top="#1a2a4a" bot="#6a7a9a" id="s10Sky" />
      <Rays x={540} y={700} t={t} c="#ffe2a0" o={0.18} />
      <EgyptFlag x={100} y={430} w={190} t={t} />
      <IsraelFlag x={790} y={430} w={190} t={t + 1} />
      <rect x={-100} y={1450} width={1280} height={500} fill="#2a2a3a" />
      <At x={330} y={1470} h={900}><Sadat variant="suit" mood="smile" blink={blinkAt(t, 1)} /></At>
      <At x={760} y={1470} h={860} flip><Begin mood="smile" blink={blinkAt(t, 3)} /></At>
      <NobelMedal x={540} y={650} k={pop(t, wn(136), 0.45)} s={0.95} t={t} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S11 «وقتی همه درها رو روی شاهِ ایران بستن، سادات بهش پناه داد.» — a dark hall of doors that shut one by one as the
// Shah walks past; then the middle door opens on the pyramids in sunlight, Sadat waiting in the doorway.
const S11: React.FC = () => {
  const t = useT();
  const a = cl(11), o = wn(147) - 0.1;
  const DX = [100, 320, 540, 760, 980];
  const shut = (i: number) => 1 - lerp(t, wn(140) + i * 0.32, wn(140) + i * 0.32 + 0.25, 0, 1);
  const midOpen = lerp(t, o, o + 0.5, 0, 1);
  return (
    <Stage>
      <rect width={W} height={H} fill="#141016" />
      <rect x={-100} y={1300} width={1280} height={700} fill="#241c20" />
      {DX.map((dx, i) => {
        if (i === 2) {
          const op = t < o ? shut(2) : midOpen;
          return (
            <g key={i}>
              <defs><clipPath id="s11d"><rect x={dx - 104 * 1.2} y={1300 - 410 * 1.2} width={208 * 1.2} height={410 * 1.2} /></clipPath></defs>
              <rect x={dx - 132} y={1300 - 504} width={264} height={504} fill="#1a1410" />
              {op > 0 && <g clipPath="url(#s11d)" opacity={op}>
                <rect x={dx - 140} y={700} width={280} height={600} fill="#f4c880" />
                <Pyramids x={dx - 20} y={1180} s={0.42} sphinx={false} />
                <rect x={dx - 140} y={1180} width={280} height={140} fill="#d8b070" />
                {t > o && <At x={dx} y={1300} h={430}><Sadat variant="suit" mood="smile" wave={lerp(t, o + 0.3, o + 0.8, 0, 0.8)} /></At>}
              </g>}
              <Door x={dx} y={1300} open={op} s={1.2} glow={false} />
            </g>
          );
        }
        return <Door key={i} x={dx} y={1300} open={shut(i)} s={0.95} />;
      })}
      {t > o && <path d={`M 400 1300 L 680 1300 L ${780 + midOpen * 120} 1950 L ${300 - midOpen * 120} 1950 Z`} fill="#ffd890" opacity={0.25 * midOpen} />}
      <Walker t={t} t0={a} t1={cl(12)} x0={-40} x1={250} y0={1470} y1={1470} h0={820} h1={820} seed={1}><Shah variant="flight" mood="neutral" blink={blinkAt(t, 2)} look={0.5} /></Walker>
      <Badge x={540} y={420} k={pop(t, o + 0.2)} text="مصر" bg="#ffcc33" fg={INK} s={56} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S12 «شاه توی قاهره درگذشت؛ و سادات براش مراسمِ ختمِ رسمی گرفت.» — the Shah, gaunt, at a Cairo window; his photo with
// a black ribbon; then the state funeral at the Al-Rifa'i mosque: the coffin on a gun carriage, Sadat walking behind.
const S12: React.FC = () => {
  const t = useT();
  const d = wn(154) - 0.05, f = wn(155) - 0.05;
  if (t < d) {
    return (
      <Stage>
        <rect width={W} height={H} fill="#3a3430" />
        <rect x={140} y={380} width={800} height={700} fill="#c8a878" stroke="#5a4a3a" strokeWidth={22} />
        <defs><clipPath id="s12w"><rect x={150} y={390} width={780} height={680} /></clipPath></defs>
        <g clipPath="url(#s12w)"><Sky top="#d89860" bot="#f0d8a8" id="s12Sky" /><Cairo y={1060} c="#8a6a58" /></g>
        <path d="M 540 380 V 1080 M 140 730 H 940" stroke="#5a4a3a" strokeWidth={14} />
        <At x={540} y={1470} h={940}><Shah variant="exile" mood="neutral" blink={blinkAt(t, 2)} /></At>
        <Badge x={540} y={330} k={pop(t, wn(153))} text="قاهره" bg="#1d2b4a" fg="#f4e6c0" s={50} />
        <Vignette o={0.6} />
      </Stage>
    );
  }
  if (t < f) {
    return (
      <Stage>
        <rect width={W} height={H} fill="#1a1618" />
        <Framed x={540} y={860} w={420} k={pop(t, d)}><Shah variant="uniform" mood="neutral" /></Framed>
        <Ribbon x={540} y={860} w={420} />
        <Candle x={260} y={1300} t={t} s={1.2} />
        <Candle x={820} y={1300} t={t + 1} s={1.2} />
        <DateTag x={540} y={330} k={pop(t, d + 0.1)} text="۱۹۸۰" />
        <Vignette o={0.6} />
      </Stage>
    );
  }
  return (
    <Stage>
      <Sky top="#a8b8c8" bot="#f0e8d8" id="s12Sky2" />
      <RifaiMosque x={540} y={1180} s={1.0} />
      <rect x={-100} y={1180} width={1280} height={800} fill="#b8a890" />
      <Crowd y={1250} rows={1} n={12} s={0.6} t={t} dark />
      <Coffin x={lin(t, f, cl(13), 380, 600)} y={1400} s={0.95} />
      <Walker t={t} t0={f} t1={cl(13)} x0={60} x1={220} y0={1470} y1={1470} h0={820} h1={820} seed={2}><Sadat variant="suit" mood="neutral" blink={blinkAt(t, 3)} /></Walker>
      <NamePlate x={540} y={420} k={pop(t, wn(158))} text="مسجد رفاعی، قاهره" s={0.85} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S13 «سالِ ۱۹۸۱، توی رژه‌ی سالگردِ جنگ، یه کامیونِ نظامی جلوی جایگاه ایستاد.» — the reviewing stand: Sadat in his
// field-marshal uniform with Mubarak beside him; jets trail coloured smoke; an army truck towing a gun pulls up and stops.
const S13: React.FC = () => {
  const t = useT();
  const a = cl(13), b = cl(14);
  const stop = wn(179) + 0.2;
  const tx = interpolate(t, [wn(174), stop], [-500, 620], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  return (
    <Stage>
      <Sky top="#6aa8d8" bot="#eef0e8" id="s13Sky" />
      {["#ce1126", "#f4f4f0", "#222"].map((c, i) => <ParadeJet key={i} x={lin(t, wn(170) + i * 0.1, wn(176), -200, 1400) - i * 120} y={360 + i * 70} s={0.75} smoke={c} />)}
      <Cam z={lin(t, a, b, 1.0, 1.05)} cx={540} cy={1200}>
        <Stand y={1450} />
        <Behind wallY={1300} id="s13w">
          <At x={170} y={1460} h={760}><Official tone={1} seed={4} hat={false} /></At>
          <At x={440} y={1460} h={860}><Sadat variant="parade" mood="smile" blink={blinkAt(t, 1)} /></At>
          <At x={720} y={1460} h={820}><Mubarak mood="neutral" blink={blinkAt(t, 3)} /></At>
          <At x={960} y={1460} h={760} flip><Official tone={2} glasses seed={5} hat={false} /></At>
        </Behind>
        <Stand y={1450} part="front" />
        <EgyptFlag x={40} y={560} w={120} t={t} />
        <GunTruck x={tx} y={1500} s={0.85} t={t} stopped={t > stop} />
      </Cam>
      <DateTag x={540} y={400} k={pop(t, wn(162))} text="۶ اکتبر ۱۹۸۱" />
      <NamePlate x={440} y={560} k={pop(t, wn(171)) * (1 - fade(t, wn(175), wn(175) + 0.2))} text="سادات" s={0.75} />
      <NamePlate x={720} y={560} k={pop(t, wn(172)) * (1 - fade(t, wn(175), wn(175) + 0.2))} text="مبارک" s={0.75} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S14 «سادات فکر کرد سربازها اومدن ادای احترام کنن؛ از جاش بلند شد.» — soldiers jump off the stopped truck and run at the
// stand; Sadat, thinking it is a salute, rises to his feet.
const S14: React.FC = () => {
  const t = useT();
  const a = cl(14), up = wn(190) - 0.1;
  const rise = lerp(t, up, up + 0.45, 0, 1);
  return (
    <Stage>
      <Sky top="#6aa8d8" bot="#eef0e8" id="s14Sky" />
      <Cam z={lin(t, a, cl(15), 1.12, 1.18)} cx={760} cy={1200}>
        <Stand y={1450} />
        <Behind wallY={1300} id="s14w">
          <At x={1010} y={1460} h={800}><Mubarak mood="neutral" blink={blinkAt(t, 3)} look={-0.5} /></At>
          <At x={760} y={1560 - rise * 110} h={880}><Sadat variant="parade" mood={t > up ? "smile" : "neutral"} blink={blinkAt(t, 1)} look={-0.5} wave={rise * 0.5} /></At>
        </Behind>
        <Stand y={1450} part="front" />
        <GunTruck x={-80} y={1500} s={0.85} t={t} stopped />
        {[0, 1, 2].map((i) => {
          const t0 = wn(183) + i * 0.25;
          return t > t0 ? <Walker key={i} t={t} t0={t0} t1={cl(15)} x0={120 + i * 70} x1={360 + i * 90} y0={1480} y1={1520} h0={720} h1={760} seed={i}><Islambouli mood="stern" /></Walker> : null;
        })}
      </Cam>
      <Bubble x={760} y={460} k={pop(t, wn(185)) * (1 - fade(t, up, up + 0.2))} text="ادای احترام؟" s={48} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S15 «ولی اونا شروع کردن به تیراندازی؛ قاتل، یک ستوان بود به اسمِ خالد اسلامبولی.» — Islambouli fires from the
// truck: muzzle flashes, smoke, the chairs knocked over; then his photo and name card.
const S15: React.FC = () => {
  const t = useT();
  const a = cl(15), k = wn(198) - 0.05;
  if (t < k) {
    const fire = t > wn(196);
    const sh = fire ? Math.sin(t * 50) * 8 : 0;
    return (
      <Stage>
        <Sky top="#6aa8d8" bot="#eef0e8" id="s15Sky" />
        <Cam z={lin(t, a, k, 1.0, 1.08)} cx={540} cy={1150} dx={sh} dy={sh * 0.5}>
          <Stand y={1450} />
          <Stand y={1450} part="front" />
          {fire && <Chair x={700} y={1300} s={0.8} tipped={lerp(t, wn(197), wn(197) + 0.4, 0, 1)} />}
          {fire && <Chair x={900} y={1300} s={0.8} tipped={lerp(t, wn(197) + 0.2, wn(197) + 0.6, 0, 0.8)} />}
          {fire && <Smoke x={760} y={1250} t={t} s={0.7} color="#9a948a" o={0.5} />}
          <At x={260} y={1490} h={940}><Islambouli mood="stern" aim blink={0} /></At>
          {fire && <Muzzle x={500} y={1085} t={t} s={1.6} />}
        </Cam>
        {fire && <Flash t={t} at={wn(196)} d={0.2} />}
        {fire && Math.floor(t * 12) % 4 === 0 && <rect width={W} height={H} fill="#fff" opacity={0.15} />}
        <Vignette o={0.5} />
      </Stage>
    );
  }
  return (
    <Stage>
      <rect width={W} height={H} fill="#1a1616" />
      <Rays x={540} y={820} t={t} c="#c4161c" o={0.14} />
      <Framed x={540} y={860} w={420} k={pop(t, k)}><Islambouli mood="stern" rifle={false} /></Framed>
      <NameCard x={540} y={400} k={pop(t, wn(204) - 0.1)} name="خالد اسلامبولی" sub="ستوان ارتش مصر" />
      <Badge x={540} y={1300} k={pop(t, wn(200))} text="ستوان" bg="#c4161c" fg="#fff" s={48} />
      <Film t={t} o={0.5} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S16 «بعدها توی تهران، یه خیابون به اسمِ اون نام‌گذاری شد.» — Tehran at dusk: the Milad tower lit, the Azadi tower,
// traffic; the blue street sign «خالد اسلامبولی» swings into view.
const S16: React.FC = () => {
  const t = useT();
  const a = cl(16);
  return (
    <Stage>
      <Sky top="#2a2a5a" bot="#e89a6a" id="s16Sky" />
      <path d="M -100 1060 L 120 940 L 300 1000 L 520 890 L 760 990 L 960 910 L 1180 1000 L 1180 1200 L -100 1200 Z" fill="#6a5a7a" />
      <Cam z={lin(t, a, cl(17), 1.08, 1.0)} cx={540} cy={1150}>
        <Milad x={860} y={1300} s={1.05} c="#5a5a70" lit />
        <Skyline y={1310} c="#4a4458" lit={0.6} />
        <Azadi x={400} y={1330} s={1.2} dusk hole="#b0707a" />
        <rect x={-100} y={1330} width={1280} height={600} fill="#3a3a40" />
        {Array.from({ length: 6 }, (_, i) => <rect key={i} x={((i * 260 + t * 300) % 1500) - 200} y={1380 + (i % 2) * 40} width={90} height={10} rx={5} fill={i % 2 ? "#ffe8a0" : "#ff5a4a"} opacity={0.8} />)}
      </Cam>
      <MapPin2 x={200} y={760} k={pop(t, wn(208))} label="تهران" />
      <StreetSign x={560} y={480} k={pop(t, wn(210) - 0.1)} s={0.95} name="خالد اسلامبولی" />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S17 «و مردی که کنارِ سادات نشسته بود و زنده موند، شد رئیس‌جمهورِ بعدی، و سی سال موند: حسنی مبارک.» — Mubarak by the
// toppled empty chair in the smoke; then president; the years run 1981 → 2011 as he ages; his name card.
const S17: React.FC = () => {
  const t = useT();
  const p = wn(226) - 0.05, y30 = wn(229);
  if (t < p) {
    return (
      <Stage>
        <Sky top="#8a9aa8" bot="#d8d4c8" id="s17Sky" />
        <Stand y={1450} />
        <Stand y={1450} part="front" />
        <Smoke x={300} y={1300} t={t} s={0.6} color="#8a8478" o={0.4} />
        <Chair x={380} y={1300} s={0.85} tipped={1} />
        <At x={680} y={1470} h={900}><Mubarak mood="scared" blink={blinkAt(t, 2)} look={-0.4} /></At>
        <Badge x={380} y={1060} k={pop(t, wn(219))} text="سادات" bg="#111" fg="#fff" s={40} />
        <Vignette o={0.5} />
      </Stage>
    );
  }
  const old = fade(t, y30, wn(232));
  const yr = Math.round(lin(t, y30, wn(232), 1981, 2011));
  return (
    <Stage>
      <Sky top="#1a2440" bot="#4a5a7a" id="s17Sky2" />
      <Rays x={540} y={900} t={t} c="#ffe2a0" o={0.12} />
      <EgyptFlag x={830} y={560} w={170} t={t} />
      <rect x={-100} y={1450} width={1280} height={500} fill="#20202a" />
      <g opacity={1 - old}><At x={480} y={1470} h={940}><Mubarak suit mood="neutral" blink={blinkAt(t, 1)} /></At></g>
      <g opacity={old}><At x={480} y={1470} h={940}><Mubarak suit old mood="neutral" blink={blinkAt(t, 1)} /></At></g>
      <NameCard x={540} y={400} k={pop(t, p + 0.1) * (1 - fade(t, y30 - 0.1, y30 + 0.1))} name="رئیس‌جمهور" />
      {t > y30 - 0.1 && t < wn(233) - 0.05 && <g transform={`translate(540 400) scale(${pop(t, y30 - 0.1)})`}><rect x={-230} y={-80} width={460} height={140} rx={20} fill="#111" stroke="#ffcc33" strokeWidth={6} /><Txt x={0} y={20} s={90} fill="#ffcc33">{fa(yr)}</Txt></g>}
      <NameCard x={540} y={400} k={pop(t, wn(233) - 0.05)} name="حسنی مبارک" sub="۱۹۸۱ تا ۲۰۱۱" />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── outro: Raze.Dastan + subscribe (YouTube) / MajaraStory + follow (Instagram) — as in the earlier videos
const NAR_END = 235;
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
        <linearGradient id="o16Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b1524" /><stop offset="1" stopColor="#0f0c14" /></linearGradient>
        <linearGradient id="o16Btn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f58529" /><stop offset="0.5" stopColor="#dd2a7b" /><stop offset="1" stopColor="#8134af" /></linearGradient>
        <linearGradient id="o16Fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c0808" stopOpacity="0" /><stop offset="1" stopColor="#0c0808" stopOpacity="1" /></linearGradient>
        <clipPath id="o16Clip"><rect x={0} y={0} width={W} height={1320} /></clipPath>
        <clipPath id="o16Logo"><rect x={-180} y={-180} width={360} height={360} rx={44} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#o16Bg)" />
      <ellipse cx={540} cy={1000} rx={560} ry={380} fill="#2a2136" opacity={lerp(t, t0, t0 + 0.5, 0, 0.7)} />
      {yt ? (
        <g transform={`translate(540 320) scale(${pop(t, t0 + 0.05, 0.45)})`}>
          <rect x={-184} y={-184} width={368} height={368} rx={48} fill="#050505" stroke="#7a1a14" strokeWidth={6} />
          <g clipPath="url(#o16Logo)"><image href={staticFile("brand/raze-logo.png")} x={-180} y={-180} width={360} height={360} /></g>
        </g>
      ) : <g transform={`translate(540 360) scale(${pop(t, t0 + 0.05, 0.45)})`}><MajaraLogo s={0.36} /></g>}
      <text x={540} y={590} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={58} letterSpacing={1} fill="#F4EAD5" opacity={lerp(t, t0 + 0.2, t0 + 0.6, 0, 1)}>{yt ? "Raze.Dastan" : "MajaraStory"}</text>
      <g clipPath="url(#o16Clip)">
        <g opacity={op(0.45)} transform={`translate(0 ${rise(0.45)})`}><At x={225} y={1500} h={840}><Saddam variant="uniform" mood="neutral" blink={blinkAt(t, 1)} /></At></g>
        <g opacity={op(0.7)} transform={`translate(0 ${rise(0.7)})`}><At x={855} y={1500} h={840}><Bashar variant="power" mood="neutral" blink={blinkAt(t, 3)} /></At></g>
        <g opacity={op(0.6)} transform={`translate(0 ${rise(0.6)})`}><At x={540} y={1530} h={880}><Gaddafi variant="old" mood="neutral" blink={blinkAt(t, 2)} /></At></g>
        <rect x={0} y={1180} width={W} height={140} fill="url(#o16Fade)" />
      </g>
      <rect x={0} y={1320} width={W} height={600} fill="#0c0808" />
      <Txt x={540} y={1400} s={42} fill="#d8c8c0" o={lerp(t, t0 + 1.1, t0 + 1.5, 0, 1)}>داستان‌های واقعی تاریخ</Txt>
      <g transform={`translate(540 1500) scale(${pop(t, t0 + 1.4) * (press ? 0.92 : 1)})`}>
        <rect x={-200} y={-48} width={400} height={96} rx={yt ? 20 : 48} fill={done ? "#3a3445" : yt ? "#e01e1e" : "url(#o16Btn)"} />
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
  [12, S12], [13, S13], [14, S14], [15, S15], [16, S16], [17, S17], [-1, SOut],
];
const sceneTable = (yt: boolean): [number, number, React.FC][] => SCENE_LIST.map(([k, C], j) => {
  const t0 = yt ? T0_YT : T0_IN;
  const nx = j + 1 < SCENE_LIST.length ? SCENE_LIST[j + 1][0] : -2;
  const a = k < 0 ? t0 : cl(k);
  const b = nx === -2 ? (yt ? V16_FRAMES_YT : V16_FRAMES) / FPS + 1 : nx < 0 ? t0 : cl(nx);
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
const YEARS: [number, number, string][] = [[31, 38, "۱۹۵۲،"], [96, 103, "۱۹۷۳،"], [162, 169, "۱۹۸۱،"], [230, 230, "۳۰"]];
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

export const V16: React.FC<{ withAudio: boolean; version?: "insta" | "youtube" }> = ({ withAudio, version = "youtube" }) => {
  const yt = version === "youtube";
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {(yt ? SCENES_YT : SCENES).map(([a, b, C], i) => <Sequence key={i} from={fr(a)} durationInFrames={Math.max(1, fr(b) - fr(a))}><SceneStart.Provider value={fr(a) / FPS}><C /></SceneStart.Provider></Sequence>)}
      <Captions yt={yt} />
      {withAudio && <Audio src={staticFile(yt ? "vo16/narration-yt.mp3" : "vo16/narration-insta.mp3")} />}
    </AbsoluteFill>
  );
};

