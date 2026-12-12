import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { Julani, TrumpFull } from "../characters/JulaniCast";
import { Bashar, Fighter, Hafez, SyriaFlag } from "../characters/SyriaCast";
import { Baghdadi, IsFlag } from "../characters/Baghdadi";
import { Soldier } from "../characters/Soldier";
import { Saddam } from "../characters/Saddam";
import { Gaddafi } from "../characters/Gaddafi";
import { Place } from "../v01/props";
import { MajaraLogo } from "../v02/Video";
import { Fence, GeoMap, Heli, Pin, Tent, Tower, geo } from "../v02/props";
import { CargoPlane, Jet, Tank } from "../v03/props";
import { CITY } from "../v04/props";
import { Fireball } from "../v06/props";
import { Crowd, Flames, INK, MapArrow, Sandbags, Smoke, Wire, WCDefs } from "../v07/props";
import { AleppoCitadel, Abrams, Drone, Humvee, SwordMonument, Technical, Tracers, UmayyadMosque, WantedPoster, WhiteHouse } from "./props";
import { AUDIO_LEN, WORDS } from "./words";
import { AUDIO_LEN_YT, WORDS_YT } from "./words-yt";

// Video 08 — Ahmed al-Sharaa (Abu Mohammad al-Julani). Persian narration, voice: Peyman (as in the Saddam video).
// 1080x1920, 30 fps. All times are seconds of public/vo8/narration-insta.mp3 (the YouTube file is identical up to
// word 273, then has its own ending line); word i starts at WORDS[i][0].
const W = 1080, H = 1920;
const FPS = 30;
const TAIL = -0.12; // end right where the voice ends: no silence before the sponsor
export const V08_FRAMES = Math.round((AUDIO_LEN + TAIL) * FPS);
export const V08_FRAMES_YT = Math.round((AUDIO_LEN_YT + TAIL) * FPS);
const fr = (t: number) => Math.min(Math.max(V08_FRAMES, V08_FRAMES_YT), Math.round(t * FPS));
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
const shake = (t: number, at: number, d = 0.5, a = 14) => (t >= at && t < at + d ? Math.sin(t * 90) * a * (1 - (t - at) / d) : 0);
const fa = (n: number | string) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);
export const faGroup = (n: number) => fa(Math.round(n).toLocaleString("en-US")).replace(/,/g, "٬");

const Cam: React.FC<{ z: number; cx?: number; cy?: number; dx?: number; dy?: number; children: React.ReactNode }> = ({ z, cx = W / 2, cy = H / 2, dx = 0, dy = 0, children }) => (
  <g transform={`translate(${cx + dx} ${cy + dy}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>
);
const Stage: React.FC<{ children: React.ReactNode; filter?: string }> = ({ children, filter }) => (
  <AbsoluteFill style={filter ? { filter } : undefined}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}><WCDefs />{children}</svg></AbsoluteFill>
);
// colour grade over the whole frame (era mood) and the vignette — drawn in SVG (they live inside <Stage>)
const Grade: React.FC<{ o?: number; color?: string; mode?: "multiply" | "color" | "overlay" | "soft-light" | "saturation" }> = ({ o = 0.14, color = "40,60,90", mode = "multiply" }) => (
  <rect x={-50} y={-50} width={W + 100} height={H + 100} fill={`rgb(${color})`} opacity={o} style={{ mixBlendMode: mode }} pointerEvents="none" />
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
// a concrete apartment block (Damascus / Idlib), front view, with balconies, AC units, satellite dishes, laundry
const Block: React.FC<{ x: number; y: number; w: number; h: number; c?: string; floors?: number; ruined?: number; lit?: number }> = ({ x, y, w, h, c = "#d8cdb6", floors = 5, ruined = 0, lit = 0 }) => {
  const fh = h / floors, cols = Math.max(2, Math.round(w / 110));
  return (
    <g>
      <path d={ruined > 0 ? `M ${x} ${y} V ${y - h} H ${x + w * 0.3} L ${x + w * 0.45} ${y - h + fh * 1.2 * ruined} L ${x + w * 0.62} ${y - h + fh * 0.4} L ${x + w * 0.8} ${y - h + fh * 2 * ruined} L ${x + w} ${y - h + fh * 0.8 * ruined} V ${y} Z` : `M ${x} ${y} V ${y - h} H ${x + w} V ${y} Z`} fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {Array.from({ length: floors }, (_, r) => Array.from({ length: cols }, (_, k) => {
        const wx = x + 24 + k * ((w - 48) / cols), wy = y - h + 24 + r * fh;
        if (ruined > 0 && r < 2 && k % 2 === 0) return <rect key={`${r}${k}`} x={wx} y={wy} width={(w - 48) / cols - 24} height={fh - 50} fill="#2a2420" />;
        const on = lit > 0 && (r * 3 + k) % 4 === 1;
        return (
          <g key={`${r}${k}`}>
            <rect x={wx} y={wy} width={(w - 48) / cols - 24} height={fh - 50} fill={on ? "#ffd27a" : "#5a6a76"} stroke={INK} strokeWidth={3} opacity={on ? lit : 1} />
            {r > 0 && <rect x={wx - 8} y={wy + fh - 50} width={(w - 48) / cols - 8} height={10} fill="#b8ac94" stroke={INK} strokeWidth={2} />}
            {(r + k) % 3 === 0 && <rect x={wx + 6} y={wy + fh - 76} width={30} height={20} fill="#e8e6e0" stroke={INK} strokeWidth={2} />}
          </g>
        );
      }))}
      {Array.from({ length: Math.ceil(cols / 2) }, (_, k) => <g key={`d${k}`} transform={`translate(${x + 40 + k * 200} ${y - h - 4})`}><ellipse cx={0} cy={-18} rx={20} ry={14} fill="#eee" stroke={INK} strokeWidth={2.5} transform="rotate(-25 0 -18)" /><path d="M 0 -6 V 0" stroke={INK} strokeWidth={3} /></g>)}
    </g>
  );
};
const MapView: React.FC<{ c: [number, number]; z: number; children?: React.ReactNode; labels?: boolean; cy?: number }> = ({ c, z, children, labels = true, cy = 960 }) => {
  const [x, y] = geo(c[0], c[1]);
  return <g transform={`translate(540 ${cy}) scale(${z}) translate(${-x} ${-y})`}><rect x={-3000} y={-3000} width={8000} height={8000} fill="#efe2bf" /><GeoMap labels={labels} />{children}</g>;
};
const City: React.FC<{ at: [number, number]; label: string; s: number; k: number; color?: string; dx?: number }> = ({ at, label, s, k, color = "#6b5a3e", dx = 14 }) => {
  if (k <= 0) return null;
  const [x, y] = geo(at[0], at[1]);
  return (
    <g opacity={k}>
      <circle cx={x} cy={y} r={7 * s} fill={color} stroke="#fff" strokeWidth={2.5 * s} />
      <text x={x + dx * s} y={y + 9 * s} fontFamily={FONT_NUM} fontSize={26 * s} fill="#3a2e1e" stroke="#f1e2bf" strokeWidth={6 * s} paintOrder="stroke">{label}</text>
    </g>
  );
};
// a small framed map card in a corner; children drawn in GeoMap coordinates around c with zoom z
const MapInset: React.FC<{ x: number; y: number; w: number; h: number; k: number; c: [number, number]; z: number; rot?: number; title?: string; children?: React.ReactNode; id: string }> = ({ x, y, w, h, k, c, z, rot = 0, title, children, id }) => {
  if (k <= 0) return null;
  const [cx, cy] = geo(c[0], c[1]);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
      <defs><clipPath id={id}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} /></clipPath></defs>
      <rect x={-w / 2 - 12} y={-h / 2 - 12} width={w + 24} height={h + 24} rx={20} fill="#000" opacity={0.3} transform="translate(8 10)" />
      <rect x={-w / 2 - 12} y={-h / 2 - 12} width={w + 24} height={h + 24} rx={20} fill="#f4f1ea" stroke={INK} strokeWidth={5} />
      <g clipPath={`url(#${id})`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#efe2bf" />
        <g transform={`scale(${z}) translate(${-cx} ${-cy})`}><GeoMap labels={false} />{children}</g>
      </g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} fill="none" stroke={INK} strokeWidth={4} />
      {title && <g><rect x={-w / 2 + 14} y={-h / 2 + 14} width={title.length * 26 + 40} height={60} rx={12} fill="#fff" stroke={INK} strokeWidth={3} /><Txt x={-w / 2 + 34 + title.length * 13} y={-h / 2 + 58} s={40}>{title}</Txt></g>}
    </g>
  );
};
const SyFlag: React.FC<{ x: number; y: number; w: number; t: number; kind?: "baath" | "revolution"; pole?: boolean; rot?: number }> = ({ x, y, w, t, kind = "revolution", pole = true, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}><SyriaFlag w={w} t={t} kind={kind} pole={pole} /></g>
);
// muzzle flash at (x,y), visible when on
const Muzzle: React.FC<{ x: number; y: number; on: boolean; s?: number; rot?: number }> = ({ x, y, on, s = 1, rot = 0 }) => on ? (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><path d="M 0 0 L 50 -22 L 38 0 L 70 0 L 38 0 L 50 22 Z" fill="#ffd25a" stroke="#ff8a1a" strokeWidth={4} /><circle cx={14} r={14} fill="#fff4b0" /></g>
) : null;
const flick = (t: number, rate = 9, seed = 0) => Math.sin(t * rate * 6.283 + seed) > 0.55;
// a name plate (desk sign)
const NamePlate: React.FC<{ x: number; y: number; k: number; text: string; s?: number; bg?: string; fg?: string; strike?: number; rot?: number }> = ({ x, y, k, text, s = 1, bg = "#1d2b4a", fg = "#f4e6c0", strike = 0, rot = 0 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k * s})`}>
    <path d={`M ${-text.length * 22 - 50} 40 L ${-text.length * 22 - 30} -50 L ${text.length * 22 + 30} -50 L ${text.length * 22 + 50} 40 Z`} fill="#8a6234" stroke={INK} strokeWidth={5} />
    <rect x={-text.length * 22 - 26} y={-44} width={text.length * 44 + 52} height={74} rx={6} fill={bg} stroke="#d8b25a" strokeWidth={4} />
    <Txt x={0} y={8} s={50} fill={fg}>{text}</Txt>
    {strike > 0 && <path d={`M ${-text.length * 22 - 40} -20 L ${-text.length * 22 - 40 + (text.length * 44 + 80) * strike} ${-20 + 50 * strike}`} stroke="#e2372b" strokeWidth={14} strokeLinecap="round" />}
  </g>
) : null;
const Question: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k * s})`}><Txt x={0} y={90} s={300} fill="#ffcc33" stroke="#000" sw={14}>؟</Txt></g>
) : null;

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════
// S1 «ده میلیون دلار جایزه روی سرش بود؛ حالا رئیس‌جمهوره.» — the Rewards for Justice poster on a bullet-scarred
// wall in Idlib; on «حالا رئیس‌جمهوره» a flash and it's a gold-framed presidential portrait with the new flag
const S1: React.FC = () => {
  const t = useT();
  const b = cut(9), sw = ws(7) - 0.05;
  const after = t >= sw;
  return (
    <Stage>
      <rect width={W} height={H} fill={after ? "#2a2018" : "#5a5046"} />
      {/* wall: concrete blocks, bullet holes, an old torn poster */}
      {!after && <g>
        {Array.from({ length: 14 }, (_, r) => Array.from({ length: 6 }, (_, k) => <rect key={`${r}${k}`} x={(r % 2) * -90 + k * 180} y={r * 140} width={176} height={136} fill={(r + k) % 3 ? "#6a6056" : "#625850"} stroke="#4a4038" strokeWidth={3} />))}
        {Array.from({ length: 22 }, (_, i) => <g key={i}><circle cx={(i * 173) % W} cy={300 + (i * 311) % 1500} r={9} fill="#2a2420" /><circle cx={(i * 173) % W} cy={300 + (i * 311) % 1500} r={16} fill="none" stroke="#7a6e62" strokeWidth={3} /></g>)}
      </g>}
      {after && <g>
        {/* presidential hall: curtains, the new green-white-black flag */}
        <rect width={W} height={H} fill="#3a2a1e" />
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${i * 130} 0 Q ${i * 130 + 30} 900 ${i * 130 - 10} 1920`} stroke="#5a2a1e" strokeWidth={50} opacity={0.6} />)}
        <SyFlag x={110} y={700} w={300} t={t} />
        <SyFlag x={700} y={700} w={300} t={t + 1} />
        <rect x={0} y={1500} width={W} height={420} fill="#5a1a14" />
      </g>}
      <Cam z={after ? lerp(t, sw, b, 1.08, 1.0) : lerp(t, 0, sw, 0.92, 1.06)} cy={1000}>
        {!after ? (
          <WantedPoster x={540} y={1000} s={1.0} rot={-2}><Julani variant="nusra" mood="stern" blink={blinkAt(t, 1)} /></WantedPoster>
        ) : (
          <Framed x={540} y={940} w={500} k={pop(t, sw, 0.4)} frame="#d8b25a" bg="#d8ccb4" sepia={false} label="رئیس‌جمهورِ سوریه"><Julani variant="suit" mood="smile" blink={blinkAt(t, 2)} /></Framed>
        )}
      </Cam>
      {!after && <Badge x={540} y={400} k={pop(t, ws(0))} text="۱۰ میلیون دلار" s={78} rot={-3} />}
      <Flash t={t} at={sw} d={0.35} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// S2 «اسمش احمد شرعه؛ یا شاید بهتره بگیم، ابومحمد جولانی.» — the man in the suit at a podium with his name plate;
// a diagonal crack opens and the other half is the turbaned commander of al-Nusra, «ابومحمد جولانی»
const S2: React.FC = () => {
  const t = useT();
  const a = cut(9), b = cut(18);
  const split = lerp(t, ws(12) - 0.1, ws(12) + 0.45, 0, 1);
  return (
    <Stage>
      <defs><clipPath id="s2R"><path d={`M ${W + 10} -10 L ${W + 10 - 640 * split} -10 L ${W + 10 - 400 * split} ${H + 10} L ${W + 10} ${H + 10} Z`} /></clipPath></defs>
      {/* left: Damascus, the People's Palace podium */}
      <Sky top="#2a3a5a" bot="#8aa0c0" id="s2sky" />
      <Skyline y={1300} c="#3a4660" hill="#56607a" />
      <rect x={0} y={1300} width={W} height={620} fill="#3a2a22" />
      <Cam z={lerp(t, a, b, 1.0, 1.06)} cy={1100}>
        <SyFlag x={40} y={720} w={200} t={t} />
        <At x={430} y={1640} h={1050}><Julani variant="suit" talk={t < ws(12) ? talkAt(t) * 0.5 : 0} blink={blinkAt(t, 1)} wave={0.12} /></At>
        <path d="M 290 1360 L 570 1360 L 610 1780 L 250 1780 Z" fill="#5a3a22" stroke={INK} strokeWidth={6} />
        <path d="M 430 1360 V 1290 M 430 1290 L 470 1260" stroke="#222" strokeWidth={8} />
        <circle cx={430} cy={1540} r={60} fill="#d8b25a" stroke={INK} strokeWidth={5} />
        <circle cx={430} cy={1540} r={38} fill="#1f8a3a" />
      </Cam>
      <NamePlate x={360} y={520} k={pop(t, ws(10) - 0.1)} text="احمد شرع" s={0.95} />
      {/* right: Idlib at night, the turban and the camo */}
      <g clipPath="url(#s2R)">
        <rect width={W} height={H} fill="#141210" />
        <Stars n={40} o={0.7} />
        <Smoke x={800} y={900} t={t} s={1.2} color="#2a2624" />
        <At x={820} y={1700} h={1150}><Julani variant="nusra" mood="stern" blink={blinkAt(t, 3)} /></At>
        <rect width={W} height={H} fill="#5a1a10" opacity={0.25} />
      </g>
      {split > 0 && <path d={`M ${W + 10 - 640 * split} -10 L ${W + 10 - 400 * split} ${H + 10}`} stroke="#ffcc33" strokeWidth={10} />}
      <NamePlate x={790} y={640} k={pop(t, ws(16) - 0.1)} text="ابومحمد جولانی" s={0.8} bg="#1a1a1a" fg="#ffcc33" rot={-3} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// S3 «سالِ ۱۹۸۲، توی ریاض بدنیا اومد و توی دمشق بزرگ شد؛» — the map: a pin at Riyadh, the family moves north to Damascus
const S3: React.FC = () => {
  const t = useT();
  const a = cut(18);
  const riyadh: [number, number] = [24.71, 46.68];
  const z = lerp(t, a, ws(32), 0.62, 0.8);
  const c: [number, number] = [lerp(t, a, ws(32), 28.5, 31.5), lerp(t, a, ws(32), 42.0, 39.0)];
  const [rx, ry] = geo(...riyadh), [dx, dy] = geo(...CITY.damascus);
  return (
    <Stage>
      <MapView c={c} z={z} cy={1000} labels>
        <text x={geo(24, 44)[0]} y={geo(24, 44)[1]} textAnchor="middle" fontFamily={FONT_NUM} fontSize={80} fill="#6b5a3e" opacity={0.6}>عربستان</text>
        <Pin at={riyadh} k={pop(t, ws(27) - 0.15)} label="ریاض" s={1.4} />
        <MapArrow pts={[[rx, ry - 60], [rx - 300, ry - 500], [dx + 40, dy + 40]]} k={lin(t, ws(29), ws(32) + 0.3, 0, 1)} color="#1f6a3a" w={14} />
        <Pin at={CITY.damascus} k={pop(t, ws(32) - 0.1)} label="دمشق" s={1.4} color="#1f6a3a" />
      </MapView>
      <Badge x={260} y={480} k={pop(t, ws(19) - 0.1)} text="۱۹۸۲" s={88} rot={-5} />
      <Framed x={860} y={520} w={230} k={pop(t, ws(26), 0.45)} rot={5} label="احمد"><Julani variant="young" blink={blinkAt(t, 1)} /></Framed>
      <Vignette o={0.35} />
    </Stage>
  );
};

// S4 «یه پسرِ معمولی از یه خانواده‌ی معمولی.» — a Damascus street of the 1990s (Mezzeh): blocks with balconies and
// satellite dishes, a falafel cart, a yellow taxi; the teenage Ahmed walks home with his school bag
const S4: React.FC = () => {
  const t = useT();
  const a = cut(35), b = cut(42);
  return (
    <Stage>
      <Sky top="#f2c890" bot="#fbe8c6" id="s4sky" />
      <Clouds t={t} y={300} color="#fff6e6" o={0.7} />
      <Cam z={lerp(t, a, b, 1.06, 1.0)} cy={1200}>
        <path d="M -50 900 Q 250 560 560 700 Q 820 800 1130 640 V 1100 H -50 Z" fill="#c8a880" />
        <UmayyadMosque x={540} y={1040} s={0.5} c="#e8dcc0" />
        <Block x={-40} y={1420} w={360} h={560} c="#e4d8be" />
        <Block x={740} y={1420} w={380} h={620} c="#d8cab0" />
        {/* laundry line between the blocks */}
        <path d="M 320 980 Q 530 1040 740 980" stroke="#555" strokeWidth={3} fill="none" />
        {["#c4161c", "#3a7ab0", "#f4f1ea", "#e8c23a", "#3a8a4a"].map((c, i) => <rect key={i} x={360 + i * 76} y={1000 + Math.sin(i) * 8} width={44} height={56} fill={c} stroke={INK} strokeWidth={3} />)}
        <rect x={-100} y={1420} width={W + 200} height={600} fill="#9a8e7a" />
        <rect x={-100} y={1420} width={W + 200} height={30} fill="#c8bca6" stroke={INK} strokeWidth={3} />
        {/* falafel cart */}
        <g transform="translate(860 1560)">
          <rect x={-110} y={-120} width={220} height={110} fill="#c4161c" stroke={INK} strokeWidth={5} />
          <rect x={-120} y={-200} width={240} height={30} fill="#f4f1ea" stroke={INK} strokeWidth={4} />
          <path d="M -110 -170 V -120 M 110 -170 V -120" stroke={INK} strokeWidth={5} />
          <Txt x={0} y={-56} s={46} fill="#fff">فلافل</Txt>
          {[-70, 70].map((cx) => <circle key={cx} cx={cx} cy={0} r={22} fill="#2a2622" stroke={INK} strokeWidth={4} />)}
        </g>
        {/* yellow taxi passing */}
        <g transform={`translate(${lin(t, a, b, 1300, -300)} 1760)`}>
          <path d="M -170 -20 L -170 -70 L -110 -76 L -70 -130 L 80 -130 L 120 -76 L 170 -70 L 170 -20 Z" fill="#f2c230" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M -60 -122 L -86 -80 L -6 -80 L -6 -122 Z M 6 -122 L 6 -80 L 100 -80 L 72 -122 Z" fill="#5a6a78" stroke={INK} strokeWidth={3} />
          {[-110, 110].map((cx) => <circle key={cx} cx={cx} cy={-14} r={30} fill="#2a2622" stroke={INK} strokeWidth={4} />)}
        </g>
        <Walker t={t} t0={a} t1={b + 0.5} x0={300} x1={460} y0={1740} y1={1700} h0={840} h1={800} seed={2}><Julani variant="young" blink={blinkAt(t, 1)} look={0.3} /></Walker>
      </Cam>
      <Badge x={280} y={420} k={pop(t, ws(35))} text="دمشق، محله‌ی مزه" bg="#f4f1ea" fg={INK} s={52} rot={-3} />
      <Grade o={0.12} color="160,120,70" />
      <Vignette o={0.4} />
    </Stage>
  );
};

// S5 «بیست‌ویک ساله بود که آمریکا به عراق حمله کرد؛» — March 2003, Baghdad at night through night-vision green:
// cruise-missile blasts, anti-aircraft tracers, Abrams tanks rolling in, Black Hawks overhead
const S5: React.FC = () => {
  const t = useT();
  const a = cut(42), b = cut(51);
  const blasts = [ws(46) - 0.1, ws(48), ws(49) + 0.2, ws(50) + 0.1];
  return (
    <Stage>
      <rect width={W} height={H} fill="#0e1a12" />
      <Stars n={40} o={0.5} />
      <Tracers t={t} x0={120} y0={1300} x1={420} y1={200} n={6} />
      <Tracers t={t + 0.3} x0={900} y0={1300} x1={700} y1={150} n={5} />
      <Cam z={lerp(t, a, b, 1.0, 1.1)} dy={shake(t, blasts[0], 0.5, 10) + shake(t, blasts[2], 0.5, 12)}>
        <Skyline y={1260} c="#1a2a1e" lit={0.5} />
        {blasts.map((bt, i) => <Fireball key={i} x={[300, 760, 520, 180][i]} y={[1060, 1000, 1120, 1180][i]} k={lin(t, bt, bt + 0.9, 0, 1)} s={0.9} />)}
        <Heli x={lin(t, a, b, -200, 1300)} y={420} s={0.55} t={t} kind="hawk" />
        <Heli x={lin(t, a, b, -500, 1000)} y={560} s={0.42} t={t} kind="hawk" />
        <Jet x={lin(t, a, b, 1300, -300)} y={680} s={0.5} flip />
        <Ground y={1260} c="#2a3424" />
        <Abrams x={lin(t, a, b, -100, 380)} y={1560} s={0.95} t={t} fire={t > ws(49) && t < ws(49) + 0.25 ? 1 : 0} />
        <Abrams x={lin(t, a, b, -700, -150)} y={1720} s={0.85} t={t + 1} />
        <Humvee x={lin(t, a, b, 1250, 860)} y={1800} s={0.8} t={t} flip lights />
      </Cam>
      <rect width={W} height={H} fill="#3aff6a" opacity={0.08} style={{ mixBlendMode: "screen" }} />
      <Badge x={780} y={400} k={pop(t, ws(46) - 0.1)} text="عراق ۲۰۰۳" s={70} rot={4} />
      <Framed x={230} y={500} w={220} k={pop(t, ws(42) - 0.1, 0.45)} rot={-5} label="۲۱ ساله"><Julani variant="young" blink={blinkAt(t, 1)} /></Framed>
      {blasts.map((bt, i) => <Flash key={i} t={t} at={bt} d={0.2} color="#ffd8a0" />)}
      <Vignette o={0.6} />
    </Stage>
  );
};

// S6 «اونم کوله‌اش رو بست، رفت عراق و عضوِ القاعده شد.» — in combat gear with a rifle he takes the desert road east
// past the border sign; the map traces Damascus → Iraq; then a black banner and the al-Qaeda badge
const S6: React.FC = () => {
  const t = useT();
  const a = cut(51), b = cut(61);
  const dark = fade(t, ws(58) - 0.2, ws(59) + 0.1);
  return (
    <Stage>
      <Sky top="#e8a860" bot="#f8dca8" id="s6sky" />
      <circle cx={760} cy={760} r={120} fill="#fff0c0" opacity={0.8} />
      <Cam z={lerp(t, a, b, 1.0, 1.08)} cy={1300}>
        <path d="M -50 1100 Q 300 1060 600 1090 Q 900 1110 1130 1080 V 1300 H -50 Z" fill="#d4a870" />
        <Ground y={1180} c="#e0b880" c2="#c89a62" />
        {/* the road to the horizon */}
        <path d="M 470 1180 L 610 1180 L 1000 1920 L 80 1920 Z" fill="#5a5450" />
        <path d="M 540 1200 L 540 1920" stroke="#f4e6a0" strokeWidth={10} strokeDasharray="40 50" />
        {/* the border sign */}
        <g transform="translate(860 1340)">
          <path d="M -80 0 V -240 M 80 0 V -240" stroke="#666" strokeWidth={10} />
          <rect x={-160} y={-360} width={320} height={140} rx={10} fill="#1f6a3a" stroke="#fff" strokeWidth={6} />
          <text x={0} y={-300} textAnchor="middle" fontFamily={FONT_NUM} fontSize={50} fill="#fff">العراق ←</text>
          <text x={0} y={-248} textAnchor="middle" fontFamily="Arial" fontWeight={900} fontSize={34} fill="#fff">IRAQ</text>
        </g>
        {/* smoke of the war rising beyond the border */}
        <Smoke x={760} y={1040} t={t} s={0.9} color="#6a5a4a" />
        <Smoke x={180} y={1060} t={t + 2} s={0.7} color="#7a6a58" />
        {/* a pickup of fighters far back on the road, kicking up dust */}
        <Technical x={lin(t, a, b, 560, 600)} y={1230} s={0.32} t={t} flag="black" gunner dust />
        {/* his companions marching behind him, then he strides towards us: going to war */}
        {[0, 1].map((i) => <Walker key={i} t={t} t0={a} t1={b} x0={[380, 680][i]} x1={[250, 800][i]} y0={1240} y1={1500} h0={300} h1={560} seed={i + 3}><Fighter gear={(["keffiyeh", "band"] as const)[i]} seed={i + 6} tone={i * 0.5} blink={blinkAt(t, i + 4)} /></Walker>)}
        <Walker t={t} t0={a} t1={b} x0={530} x1={500} y0={1290} y1={1760} h0={380} h1={860} seed={1}><Julani variant="fighter" mood="stern" rifle blink={blinkAt(t, 1)} /></Walker>
      </Cam>
      <MapInset id="s6m" x={760} y={470} w={460} h={360} k={pop(t, ws(55) - 0.1, 0.45)} rot={3} c={[34.0, 40.0]} z={0.6} title="به عراق">
        <MapArrow pts={[geo(...CITY.damascus), geo(33.8, 40.5), geo(33.3, 44.4)]} k={lin(t, ws(55), ws(56) + 0.5, 0, 1)} w={18} />
        <circle cx={geo(...CITY.damascus)[0]} cy={geo(...CITY.damascus)[1]} r={18} fill="#1f6a3a" stroke="#fff" strokeWidth={5} />
      </MapInset>
      {dark > 0 && <g opacity={dark}>
        <rect width={W} height={H} fill="#0a0806" opacity={0.75} />
        <path d={`M 300 360 V 1000`} stroke="#777" strokeWidth={10} />
        <path d={`M 304 380 q 120 ${Math.sin(t * 5) * 14} 240 0 q 120 ${-Math.sin(t * 5) * 14} 240 0 v 300 q -120 ${Math.sin(t * 5) * 14} -240 0 q -120 ${-Math.sin(t * 5) * 14} -240 0 Z`} fill="#111" stroke="#444" strokeWidth={4} />
        <Badge x={540} y={860} k={pop(t, ws(59) - 0.1)} text="القاعده" bg="#111" fg="#fff" s={96} />
      </g>}
      <Vignette o={0.45} />
    </Stage>
  );
};

// S7 «خیلی زود آمریکایی‌ها گرفتنش؛» — 2006, a night raid: Humvee headlights, US soldiers with weapon lights and night
// vision, he raises his hands; zip-tie cuffs
const S7: React.FC = () => {
  const t = useT();
  const a = cut(61), b = cut(65);
  return (
    <Stage>
      <rect width={W} height={H} fill="#0c1018" />
      <Stars n={50} o={0.6} />
      <Cam z={lerp(t, a, b, 1.0, 1.12)} cy={1300}>
        <Block x={-60} y={1400} w={560} h={600} c="#3a3a40" lit={0.6} />
        <Block x={600} y={1400} w={540} h={520} c="#34343a" lit={0.4} />
        <Ground y={1400} c="#2a2824" />
        <Humvee x={900} y={1640} s={1.0} t={0} flip lights />
        <path d="M 680 1560 L 100 1300 L 100 1900 Z" fill="#fff6c0" opacity={0.18} />
        <At x={330} y={1740} h={800}><Julani variant="young" mood="scared" wave={1} blink={blinkAt(t, 1)} /></At>
        <At x={720} y={1800} h={820} flip><Soldier kind="rifleman" mood="stern" light nvgDown blink={blinkAt(t, 2)} /></At>
        <At x={980} y={1860} h={880} flip><Soldier kind="rifleman" mood="stern" light skin="brown" blink={blinkAt(t, 3)} /></At>
      </Cam>
      <rect width={W} height={H} fill="#c4161c" opacity={flick(t, 1.5) ? 0.08 : 0} />
      <Badge x={260} y={420} k={pop(t, ws(61))} text="۲۰۰۶" s={80} rot={-4} />
      <Badge x={760} y={560} k={pop(t, ws(63) - 0.1)} text="دستگیر شد" bg="#f4f1ea" fg="#c4161c" s={66} rot={4} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// S8 «پنج سال توی کمپ بوکا زندانی بود.» — Camp Bucca in the far south of Iraq: rows of tents behind double fences and
// razor wire, guard towers, detainees in yellow; he grips the wire. Counter «۵ سال»; the map inset
const S8: React.FC = () => {
  const t = useT();
  const a = cut(65), b = cut(72);
  return (
    <Stage>
      <Sky top="#e8c48a" bot="#f6e2b8" id="s8sky" />
      <circle cx={800} cy={420} r={90} fill="#fff4d0" opacity={0.9} />
      <Cam z={lerp(t, a, b, 1.12, 1.0)} cy={1200}>
        <Ground y={1000} c="#dcc290" c2="#c8aa74" />
        {Array.from({ length: 3 }, (_, r) => Array.from({ length: 6 }, (_, k) => <Tent key={`${r}${k}`} x={-60 + k * 220 + (r % 2) * 110} y={1080 + r * 90} s={0.5 + r * 0.12} />))}
        <Tower x={120} y={1100} s={0.9} />
        <Tower x={960} y={1120} s={1.0} light />
        {/* yellow-clad detainees in the yard */}
        {Array.from({ length: 7 }, (_, i) => <g key={i} transform={`translate(${120 + i * 140} ${1320 + (i % 2) * 20})`}><circle cx={0} cy={-80} r={14} fill="#c8977a" /><rect x={-16} y={-66} width={32} height={66} rx={10} fill="#e8b42c" stroke={INK} strokeWidth={2} /></g>)}
        <Fence y={1500} h={300} />
        <Wire x0={-60} x1={1140} y={1200} />
        <Wire x0={-60} x1={1140} y={1500 - 300} />
        <At x={540} y={1800} h={1050}><Julani variant="prisoner" mood="neutral" blink={blinkAt(t, 1)} look={-0.3} /></At>
        <Fence y={1960} h={380} o={0.9} />
        <Wire x0={-60} x1={1140} y={1280} color="#2a2420" />
      </Cam>
      <Counter x={540} y={400} k={pop(t, ws(65) - 0.1)} value="۵ سال" s={0.9} />
      <MapInset id="s8m" x={820} y={720} w={340} h={300} k={pop(t, ws(68) - 0.1, 0.45)} rot={4} c={[31.5, 45.5]} z={0.45} title="کمپ بوکا">
        <circle cx={geo(30.1, 47.75)[0]} cy={geo(30.1, 47.75)[1]} r={30} fill="#e2372b" stroke="#fff" strokeWidth={8} />
      </MapInset>
      <Grade o={0.14} color="170,130,60" />
      <Vignette o={0.45} />
    </Stage>
  );
};

// S9 «هم‌بندیش مردی بود به اسمِ ابوبکر البغدادی؛ همون آدمی که بعداً داعش رو ساخت.» — inside the wire, the two
// detainees side by side; then the screen goes black and the same man stands as the «caliph» before the black flag
const S9: React.FC = () => {
  const t = useT();
  const a = cut(72);
  const later = fade(t, ws(82) - 0.15, ws(82) + 0.25);
  return (
    <Stage>
      <Sky top="#d8b880" bot="#f0dcb0" id="s9sky" />
      <Cam z={lerp(t, a, ws(82), 1.0, 1.1)} cy={1200}>
        <Ground y={1100} c="#d4ba88" c2="#c0a070" />
        <Tent x={180} y={1160} s={0.9} />
        <Tent x={900} y={1150} s={0.8} />
        <Tower x={1000} y={1120} s={0.8} />
        <At x={330} y={1760} h={1050}><Julani variant="prisoner" blink={blinkAt(t, 1)} look={0.6} /></At>
        <At x={760} y={1760} h={1050}><Baghdadi variant="prison" mood="stern" blink={blinkAt(t, 2)} look={-0.5} /></At>
        <Fence y={1900} h={520} o={0.85} />
        <Wire x0={-60} x1={1140} y={1380} color="#2a2420" />
      </Cam>
      <Badge x={330} y={480} k={pop(t, ws(72))} text="هم‌بند" bg="#f4f1ea" fg={INK} s={64} rot={-4} />
      <Badge x={760} y={620} k={pop(t, ws(77) - 0.1)} text="ابوبکر البغدادی" s={58} rot={3} />
      {later > 0 && <g opacity={later}>
        <rect width={W} height={H} fill="#0c0a08" />
        <Smoke x={540} y={700} t={t} s={1.6} color="#2a2624" />
        <g transform="translate(110 560)"><IsFlag w={360} t={t} /></g>
        <At x={560} y={1800} h={1150}><Baghdadi variant="caliph" mood="stern" wave={0.5} blink={blinkAt(t, 3)} talk={talkAt(t) * 0.4} /></At>
        <Flames x={540} y={1900} w={1200} h={180} t={t} o={0.8} />
        <Badge x={540} y={400} k={pop(t, ws(83) - 0.1)} text="رهبر داعش" bg="#111" fg="#fff" s={80} />
      </g>}
      <Flash t={t} at={ws(82) - 0.15} d={0.25} color="#000" />
      <Vignette o={0.55} />
    </Stage>
  );
};

// S10 «بعد از آزادی، به گروهِ بغدادی پیوست.» — 2011: the camp gate opens, he walks out; a pickup with armed men waits
const S10: React.FC = () => {
  const t = useT();
  const a = cut(86), b = cut(93);
  const gate = lerp(t, a, ws(88), 0, 1);
  return (
    <Stage>
      <Sky top="#e8b070" bot="#f8e0b0" id="s10sky" />
      <circle cx={540} cy={900} r={160} fill="#fff2c8" opacity={0.9} />
      <Cam z={lerp(t, a, b, 1.0, 1.08)} cy={1300}>
        <Ground y={1100} c="#dcc08a" c2="#c4a470" />
        <Fence y={1300} x0={-100} x1={330} h={340} />
        <Fence y={1300} x0={750} x1={1200} h={340} />
        <Wire x0={-60} x1={330} y={960} /><Wire x0={750} x1={1140} y={960} />
        {/* the two gate leaves swing open */}
        <rect x={330 - gate * 180} y={960} width={210} height={340} fill="none" stroke="#5d5a55" strokeWidth={8} />
        <rect x={540 + gate * 180} y={960} width={210} height={340} fill="none" stroke="#5d5a55" strokeWidth={8} />
        <Tower x={140} y={1300} s={0.9} />
        <Walker t={t} t0={a} t1={b} x0={540} x1={500} y0={1300} y1={1800} h0={420} h1={900} seed={3}><Julani variant="young" blink={blinkAt(t, 1)} /></Walker>
        <Technical x={920} y={1720} s={1.0} t={0} flip flag="black" gunner />
      </Cam>
      <Badge x={280} y={420} k={pop(t, ws(86))} text="آزادی ۲۰۱۱" s={66} rot={-4} />
      <Badge x={760} y={560} k={pop(t, ws(89) - 0.1)} text="گروهِ بغدادی" bg="#111" fg="#fff" s={60} rot={3} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// S11 «سالِ ۲۰۱۱، توی سوریه جنگ شروع شد؛ و بغدادی، جولانی رو فرستاد اونجا.» — a Syrian street: the crowd with the
// green flags, then tanks shelling, smoke and fire; then the map: an arrow from Iraq into Syria with his photo
const S11: React.FC = () => {
  const t = useT();
  const a = cut(93);
  const m = fade(t, ws(103) - 0.2, ws(103) + 0.2);
  return (
    <Stage>
      <Sky top="#4a3a34" bot="#c88a5a" id="s11sky" />
      <Cam z={lerp(t, a, ws(103), 1.0, 1.1)} dy={shake(t, ws(100), 0.5, 12)} cy={1200}>
        <Block x={-60} y={1300} w={400} h={680} c="#c8bca2" ruined={fade(t, ws(100), ws(101))} />
        <Block x={360} y={1300} w={360} h={560} c="#d4c8ae" />
        <Block x={720} y={1300} w={420} h={720} c="#bfb298" ruined={fade(t, ws(101), ws(102))} />
        {t > ws(100) && <Smoke x={200} y={760} t={t} s={1.2} />}
        {t > ws(101) && <Smoke x={900} y={700} t={t} s={1.3} />}
        <Fireball x={200} y={800} k={lin(t, ws(100), ws(100) + 0.9, 0, 1)} s={0.9} />
        <Fireball x={900} y={760} k={lin(t, ws(101), ws(101) + 0.9, 0, 1)} s={0.9} />
        <Ground y={1300} c="#6a6058" />
        <Crowd y={1600} rows={2} n={9} s={1.1} t={t} cheer={0.6} />
        {[160, 480, 820].map((x, i) => <SyFlag key={x} x={x} y={1150} w={150} t={t + i} />)}
        <Tank x={lin(t, a, ws(103), 1300, 820)} y={1820} s={1.1} flip />
        <Muzzle x={lin(t, a, ws(103), 1300, 820) - 260} y={1730} on={t > ws(101) && t < ws(101) + 0.15} s={1.4} rot={180} />
      </Cam>
      <Badge x={540} y={430} k={pop(t, ws(93) - 0.1) * (1 - m)} text="سوریه ۲۰۱۱" s={78} />
      {m > 0 && <g opacity={m}>
        <rect width={W} height={H} fill="#1a1612" opacity={0.6} />
        <MapInset id="s11m" x={540} y={1000} w={900} h={900} k={1} c={[35.0, 40.0]} z={1.0}>
          <MapArrow pts={[geo(33.6, 43.6), geo(35.2, 41.2), geo(35.8, 37.6)]} k={lin(t, ws(104), ws(108), 0, 1)} w={20} color="#111" />
          <City at={[33.3, 44.4]} label="عراق" s={2.2} k={1} />
          <City at={CITY.damascus} label="سوریه" s={2.2} k={1} color="#1f6a3a" />
        </MapInset>
        <Framed x={800} y={560} w={200} k={pop(t, ws(105) - 0.1, 0.45)} rot={5} label="جولانی"><Julani variant="nusra" blink={blinkAt(t, 1)} /></Framed>
        <Framed x={280} y={560} w={200} k={pop(t, ws(104) - 0.1, 0.45)} rot={-5} label="بغدادی"><Baghdadi variant="caliph" blink={blinkAt(t, 2)} /></Framed>
      </g>}
      <Vignette o={0.5} />
    </Stage>
  );
};

// S12 «جولانی توی سوریه جبهه‌ی النصره رو تأسیس کرد.» — 2012, a night camp in the olive groves: technicals, ammo crates,
// fighters with rifles round a fire; he stands in the middle; the badge «جبهه النصره»
const S12: React.FC = () => {
  const t = useT();
  const a = cut(109), b = cut(117);
  return (
    <Stage>
      <rect width={W} height={H} fill="#100e14" />
      <Stars n={60} o={0.8} />
      <circle cx={860} cy={300} r={60} fill="#f4ecd0" opacity={0.9} />
      <Cam z={lerp(t, a, b, 1.08, 1.0)} cy={1300}>
        <path d="M -50 1150 Q 300 1050 600 1120 Q 900 1180 1130 1100 V 1300 H -50 Z" fill="#1e2420" />
        {Array.from({ length: 7 }, (_, i) => <g key={i} transform={`translate(${-40 + i * 190} ${1180 + (i % 2) * 30})`}><path d="M 0 0 V -80" stroke="#3a2a1a" strokeWidth={14} /><ellipse cx={0} cy={-110} rx={90} ry={60} fill="#2a3a28" /><ellipse cx={-40} cy={-130} rx={50} ry={34} fill="#34462e" /></g>)}
        <Ground y={1260} c="#2a2620" />
        <Technical x={200} y={1500} s={0.85} t={0} flag="black" gunner={false} />
        <Technical x={900} y={1480} s={0.8} t={0} flip flag="black" />
        {/* ammo crates */}
        {[[120, 1640], [190, 1620], [940, 1660]].map(([x, y], i) => <g key={i}><rect x={x - 50} y={y - 50} width={100} height={60} fill="#5a6a3a" stroke={INK} strokeWidth={4} /><path d={`M ${x - 50} ${y - 30} h 100`} stroke={INK} strokeWidth={3} /></g>)}
        <Flames x={540} y={1700} w={160} h={140} t={t} />
        <circle cx={540} cy={1640} r={420} fill="#ff8a3a" opacity={0.12} />
        <At x={280} y={1800} h={820} flip><Fighter gear="keffiyeh" tone={0.6} seed={2} blink={blinkAt(t, 4)} /></At>
        <At x={810} y={1800} h={820}><Fighter gear="mask" seed={4} blink={blinkAt(t, 5)} /></At>
        <At x={540} y={1760} h={1020}><Julani variant="nusra" mood="stern" blink={blinkAt(t, 1)} talk={talkAt(t) * 0.4} /></At>
      </Cam>
      <Badge x={540} y={460} k={pop(t, ws(112) - 0.1)} text="جبهه‌ی النصره" bg="#111" fg="#fff" s={84} />
      <Badge x={540} y={600} k={pop(t, ws(115) - 0.1)} text="۲۰۱۲" s={56} rot={-3} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// S13 «دو سال بعد، بغدادی گفت النصره باید زیرِ پرچمِ داعش باشه؛ ولی جولانی قبول نکرد و با القاعده بیعت کرد.» —
// a TV in a dark room: Baghdadi's 2013 audio statement; his speech bubble; then Julani shakes his head — «نه!»
const S13: React.FC = () => {
  const t = useT();
  const a = cut(117), b = cut(137);
  const no = t > ws(129) - 0.1;
  return (
    <Stage>
      <rect width={W} height={H} fill="#1a1612" />
      <Cam z={lerp(t, a, b, 1.0, 1.06)} cy={1000}>
        {/* the old TV */}
        <g transform="translate(540 690)">
          <rect x={-400} y={-300} width={800} height={560} rx={40} fill="#3a3430" stroke={INK} strokeWidth={8} />
          <rect x={-350} y={-260} width={620} height={470} rx={30} fill="#0c0a08" />
          <g clipPath="url(#s13tv)">
            <defs><clipPath id="s13tv"><rect x={-350} y={-260} width={620} height={470} rx={30} /></clipPath></defs>
            <g transform="translate(-270 -230)"><IsFlag w={260} t={t} pole={false} /></g>
            <svg x={-280} y={-255} width={470} height={465} viewBox="0 30 400 480"><Baghdadi variant="caliph" mood="stern" talk={t < ws(127) ? talkAt(t) : 0} blink={blinkAt(t, 2)} /></svg>
            {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M -350 ${-260 + i * 16} h 620`} stroke="#fff" strokeWidth={1.5} opacity={0.05} />)}
          </g>
          <circle cx={320} cy={-150} r={22} fill="#7a6a5a" stroke={INK} strokeWidth={4} /><circle cx={320} cy={-70} r={22} fill="#7a6a5a" stroke={INK} strokeWidth={4} />
          <path d="M -200 260 L -260 340 M 200 260 L 260 340" stroke={INK} strokeWidth={10} />
        </g>
        {/* the speech bubble */}
        {t > ws(120) && t < ws(128) && (
          <g transform={`translate(540 1100) scale(${pop(t, ws(120))})`}>
            <path d="M -440 -110 H -60 L 0 -190 L 40 -110 H 440 V 110 H -440 Z" fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            <Txt x={0} y={-20} s={52}>«النصره باید زیرِ</Txt>
            <Txt x={0} y={60} s={52}>پرچمِ داعش باشه!»</Txt>
          </g>
        )}
        {/* Julani in the foreground, his back half to us, then turning: no */}
        {no && <g transform={`translate(540 1840) scale(${0.85 + 0.15 * pop(t, ws(129) - 0.15, 0.35)}) translate(-540 -1840)`}><At x={540} y={1840} h={1000}><Julani variant="nusra" mood="stern" blink={blinkAt(t, 1)} look={Math.sin(t * 14) * (t < ws(131) ? 1 : 0)} /></At></g>}
      </Cam>
      {no && t < ws(133) - 0.1 && <g transform={`translate(540 700) rotate(-10) scale(${pop(t, ws(129) - 0.1, 0.3)})`}>
        <rect x={-230} y={-120} width={460} height={200} rx={20} fill="none" stroke="#e2372b" strokeWidth={16} />
        <Txt x={0} y={50} s={170} fill="#e2372b">نه!</Txt>
      </g>}
      <Badge x={540} y={335} k={pop(t, ws(117))} text="۲۰۱۳" s={60} />
      <Badge x={540} y={700} k={pop(t, ws(133) - 0.1)} text="بیعت با القاعده" bg="#111" fg="#fff" s={74} rot={-3} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// S14 «از اون روز، جولانی و داعش دشمنِ هم شدن.» — split screen down a lightning crack: Nusra fighters and technicals
// on the left, ISIS's masked men on the right, tracers across the gap; «VS»
const S14: React.FC = () => {
  const t = useT();
  // (one beat, no camera move)
  const crack = "M 560 -20 L 500 380 L 600 720 L 480 1080 L 590 1420 L 520 1940";
  return (
    <Stage>
      <defs>
        <clipPath id="s14L"><path d={`${crack} L -20 1940 L -20 -20 Z`} /></clipPath>
        <clipPath id="s14R"><path d={`${crack} L 1100 1940 L 1100 -20 Z`} /></clipPath>
      </defs>
      <g clipPath="url(#s14L)">
        <Sky top="#4a3a2a" bot="#c89a6a" id="s14a" />
        <Ground y={1400} c="#8a7050" />
        <Technical x={250} y={1560} s={0.8} t={t} flag="black" fire={flick(t, 6) ? 1 : 0} />
        <At x={250} y={1780} h={1000}><Julani variant="nusra" mood="stern" blink={blinkAt(t, 1)} /></At>
        <Badge x={260} y={480} k={pop(t, ws(139))} text="جولانی" bg="#f4f1ea" fg={INK} s={60} />
      </g>
      <g clipPath="url(#s14R)">
        <rect width={W} height={H} fill="#1a0e0c" />
        <Smoke x={800} y={700} t={t} s={1.3} color="#3a2a24" />
        <g transform="translate(700 520)"><IsFlag w={300} t={t} /></g>
        <Ground y={1400} c="#3a2a22" />
        {[720, 920].map((x, i) => <At key={x} x={x} y={1780 - i * 40} h={920 - i * 60} flip><Fighter gear="mask" tone={0.3} seed={9 + i} blink={blinkAt(t, 6 + i)} /></At>)}
        <Badge x={820} y={480} k={pop(t, ws(142) - 0.1)} text="داعش" bg="#111" fg="#fff" s={60} />
      </g>
      <Tracers t={t} x0={200} y0={1340} x1={900} y1={1300} n={4} />
      <Tracers t={t + 0.5} x0={950} y0={1380} x1={150} y1={1420} n={4} color="#ff6a3a" />
      <path d={crack} stroke="#ffcc33" strokeWidth={12} fill="none" />
      <g transform={`translate(545 800) scale(${pop(t, ws(143) - 0.1)})`}><circle r={110} fill="#e2372b" stroke="#fff" strokeWidth={10} /><Latin x={0} y={30} s={90} fill="#fff">VS</Latin></g>
      <Vignette o={0.5} />
    </Stage>
  );
};

// S15 «سالِ ۲۰۱۶، از القاعده هم جدا شد و بعدها هیئت تحریر الشام رو تشکیل داد.» — the July 2016 video: for the first time
// he shows his face, at a table with a microphone; a chain labelled «القاعده» snaps; then the HTS badge
const S15: React.FC = () => {
  const t = useT();
  const a = cut(146), b = cut(163);
  const snap = lin(t, ws(154) - 0.05, ws(154) + 0.3, 0, 1);
  return (
    <Stage>
      <rect width={W} height={H} fill="#e8e0cc" />
      <rect x={0} y={0} width={W} height={1200} fill="#d8ceb4" />
      <Cam z={lerp(t, a, b, 1.1, 1.0)} cy={1100}>
        {/* plain backdrop with two neutral banners, the camera's red REC light */}
        {[150, 930].map((x) => <rect key={x} x={x - 80} y={300} width={160} height={700} fill="#f4f1ea" stroke={INK} strokeWidth={4} />)}
        <At x={540} y={1720} h={1100}><Julani variant="nusra" talk={talkAt(t) * (t < ws(162) ? 1 : 0)} blink={blinkAt(t, 1)} /></At>
        <rect x={-50} y={1340} width={W + 100} height={600} fill="#6a4a2a" stroke={INK} strokeWidth={6} />
        <path d="M 540 1340 V 1250 M 540 1250 L 580 1220" stroke="#222" strokeWidth={10} />
        <rect x={520} y={1200} width={60} height={40} rx={10} fill="#222" />
        <circle cx={980} cy={260} r={18} fill="#e2372b" opacity={flick(t, 1) ? 1 : 0.3} />
        <Latin x={930} y={272} s={34} fill="#e2372b" anchor="end">REC</Latin>
      </Cam>
      {/* the chain: «القاعده» — snaps */}
      {t > ws(151) - 0.2 && t < ws(157) && (
        <g transform="translate(540 640)">
          {Array.from({ length: 6 }, (_, i) => {
            const side = i < 3 ? -1 : 1;
            return <ellipse key={i} cx={-300 + i * 120 + side * snap * 120} cy={snap * (40 + (i % 3) * 20)} rx={60} ry={32} fill="none" stroke="#8a8a8a" strokeWidth={16} transform={`rotate(${side * snap * 20} ${-300 + i * 120} 0)`} />;
          })}
          <rect x={-120} y={-150} width={240} height={80} rx={14} fill="#111" />
          <Txt x={0} y={-94} s={50} fill="#fff">القاعده</Txt>
          {snap > 0 && snap < 1 && <circle cx={0} cy={0} r={snap * 120} fill="#fff4b0" opacity={1 - snap} />}
        </g>
      )}
      <Badge x={210} y={350} k={pop(t, ws(146))} text="۲۰۱۶" s={64} rot={-4} />
      <Badge x={540} y={600} k={pop(t, ws(158) - 0.1)} text="هیئت تحریر الشام" bg="#1f3a2a" fg="#fff" s={74} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// S16 «آمریکا برای سرش جایزه‌ی ده میلیون دلاری گذاشت؛ ولی اون سال‌ها توی ادلب حکومت کرد.» — the poster slaps onto a
// wall; then Idlib by day: market stalls, a checkpoint with HTS fighters, drones overhead, and him walking the street
const S16: React.FC = () => {
  const t = useT();
  const a = cut(163), b = cut(178);
  const idlib = t > ws(171) - 0.1;
  return (
    <Stage>
      {!idlib ? (
        <g>
          <rect width={W} height={H} fill="#5a5046" />
          {Array.from({ length: 14 }, (_, r) => Array.from({ length: 6 }, (_, k) => <rect key={`${r}${k}`} x={(r % 2) * -90 + k * 180} y={r * 140} width={176} height={136} fill={(r + k) % 3 ? "#6a6056" : "#625850"} stroke="#4a4038" strokeWidth={3} />))}
          <g transform={`translate(0 ${lerp(t, a, a + 0.35, -1400, 0)})`}>
            <WantedPoster x={540} y={1010} s={1.0} rot={3}><Julani variant="fighter" mood="stern" blink={blinkAt(t, 1)} /></WantedPoster>
          </g>
          <Badge x={540} y={390} k={pop(t, ws(167) - 0.1)} text="۲۰۱۷" s={70} rot={-3} />
        </g>
      ) : (
        <g>
          <Sky top="#8ab8e0" bot="#e8f0f4" id="s16sky" />
          <Cam z={lerp(t, ws(171), b, 1.08, 1.0)} cy={1200}>
            <Skyline y={1100} c="#c8bca6" />
            <Block x={-60} y={1350} w={400} h={600} c="#e2d6bc" />
            <Block x={700} y={1350} w={440} h={640} c="#d6c8ac" />
            <Ground y={1350} c="#a89a84" />
            {/* market stalls */}
            {[180, 540, 900].map((x, i) => <g key={x} transform={`translate(${x} 1520)`}>
              <path d="M -150 -150 L 150 -150 L 170 -110 L -170 -110 Z" fill={["#c4161c", "#3a7ab0", "#e8a23a"][i]} stroke={INK} strokeWidth={4} />
              <rect x={-140} y={-110} width={280} height={90} fill="#8a6234" stroke={INK} strokeWidth={4} />
              {Array.from({ length: 6 }, (_, k) => <circle key={k} cx={-110 + k * 44} cy={-122} r={14} fill={["#e8c23a", "#c4161c", "#3a8a4a"][k % 3]} stroke={INK} strokeWidth={2} />)}
            </g>)}
            <Drone x={lin(t, ws(171), b, -100, 1200)} y={640} s={1.1} t={t} />
            <Drone x={lin(t, ws(171), b, 1300, 100)} y={800} s={0.8} t={t} flip />
            <Sandbags x={900} y={1760} n={4} />
            <At x={980} y={1820} h={720} flip><Fighter gear="cap" seed={5} blink={blinkAt(t, 3)} /></At>
            <Walker t={t} t0={ws(171)} t1={b + 0.5} x0={420} x1={540} y0={1800} y1={1760} h0={1000} h1={960} seed={1}><Julani variant="fighter" blink={blinkAt(t, 1)} wave={0.85} /></Walker>
          </Cam>
          <Badge x={300} y={420} k={pop(t, ws(175) - 0.1)} text="ادلب" bg="#1f3a2a" fg="#fff" s={80} rot={-4} />
        </g>
      )}
      <Vignette o={0.45} />
    </Stage>
  );
};

// S17 «بیست‌وهفتِ نوامبرِ ۲۰۲۴، حمله رو شروع کرد.» — dawn: a column of technicals with the green flags, captured T-72s,
// drones overhead, fighters running alongside through the dust
const S17: React.FC = () => {
  const t = useT();
  const a = cut(178), b = cut(188);
  return (
    <Stage>
      <Sky top="#e07a3a" bot="#f8d0a0" id="s17sky" />
      <circle cx={260} cy={1000} r={150} fill="#fff0c0" opacity={0.85} />
      <Cam z={lerp(t, a, b, 1.0, 1.1)} cy={1300} dy={shake(t, ws(184), 0.4, 6)}>
        <path d="M -50 1100 Q 300 1040 600 1080 Q 900 1120 1130 1060 V 1300 H -50 Z" fill="#b88a5a" />
        <Ground y={1150} c="#c8a070" c2="#b08a5a" />
        {Array.from({ length: 4 }, (_, i) => <Technical key={i} x={lin(t, a, b, -300 - i * 380, 900 - i * 380)} y={1260 + i * 30} s={0.5 + i * 0.03} t={t} dust fire={i === 1 && flick(t, 5) ? 1 : 0} />)}
        <Tank x={lin(t, a, b, -400, 700)} y={1470} s={0.9} />
        <Drone x={lin(t, a, b, -200, 1300)} y={760} s={1.0} t={t} />
        <Drone x={lin(t, a, b, -600, 900)} y={900} s={0.7} t={t} />
        <Technical x={lin(t, a, b, -200, 760)} y={1700} s={1.1} t={t} dust />
        {[0, 1, 2].map((i) => <Walker key={i} t={t} t0={a} t1={b} x0={-100 - i * 180} x1={700 - i * 180} y0={1840} y1={1840} h0={720} h1={720} seed={i}><Fighter gear={(["band", "keffiyeh", "cap"] as const)[i]} seed={i + 1} tone={i * 0.4} wave={i === 0 ? 0.85 : 0} blink={blinkAt(t, i)} /></Walker>)}
      </Cam>
      <Badge x={540} y={420} k={pop(t, ws(178))} text="۲۷ نوامبرِ ۲۰۲۴" s={74} />
      <Badge x={540} y={560} k={pop(t, ws(184) - 0.1)} text="آغازِ حمله" bg="#1f8a3a" fg="#fff" s={62} rot={-3} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// S18 «حلب توی سه روز افتاد؛ بعد حما؛ بعد حمص.» — the Citadel of Aleppo with the new flag rising; then the map: the green
// arrow runs south Aleppo → Hama → Homs, each pin flips from the Assad flag to the green one
const S18: React.FC = () => {
  const t = useT();
  const a = cut(188), b = cut(197);
  const mapOn = t > ws(193) - 0.2;
  const P = [CITY.idlib, CITY.aleppo, CITY.hama, CITY.homs].map((c) => geo(c[0], c[1]));
  const fall = [ws(188), ws(194), ws(196)];
  return (
    <Stage>
      {!mapOn ? (
        <g>
          <Sky top="#7aa8d0" bot="#e8e0cc" id="s18sky" />
          <Cam z={lerp(t, a, ws(193), 1.05, 1.15)} cy={1100}>
            <AleppoCitadel x={500} y={1300} s={1.0} />
            <Ground y={1300} c="#b8a888" />
            <SyFlag x={420} y={lerp(t, a + 0.2, ws(191), 1080, 720)} w={200} t={t} />
            <Technical x={760} y={1700} s={1.0} t={t} flip />
            <Crowd y={1880} rows={1} n={8} s={1.0} t={t} cheer={1} />
          </Cam>
          <Counter x={540} y={420} k={pop(t, ws(189) - 0.1)} value="۳ روز" label="حلب" s={0.85} />
        </g>
      ) : (
        <MapView c={[lerp(t, ws(193), b, 35.6, 35.0), 36.9]} z={3.0} cy={1000} labels={false}>
          <path d={`M ${P[0][0]} ${P[0][1]} L ${P[1][0]} ${P[1][1]} L ${P[2][0]} ${P[2][1]}${t > fall[2] - 0.3 ? ` L ${P[3][0]} ${P[3][1]}` : ""}`} stroke="#1f8a3a" strokeWidth={6} fill="none" strokeLinecap="round" />
          {[CITY.aleppo, CITY.hama, CITY.homs].map((c, i) => <Pin key={i} at={c} k={pop(t, fall[i])} s={0.4} label={["حلب", "حما", "حمص"][i]} color="#1f8a3a" side="right" />)}
          {[CITY.hama, CITY.homs].map((c, i) => { const [x, y] = geo(c[0], c[1]); return t < fall[i + 1] ? <g key={`b${i}`} transform={`translate(${x - 14} ${y - 34})`}><SyriaFlag w={28} t={t} kind="baath" pole={false} /></g> : null; })}
          <City at={CITY.damascus} label="دمشق" s={0.8} k={1} color="#c0392b" />
        </MapView>
      )}
      <Vignette o={0.4} />
    </Stage>
  );
};

// S19 «روزِ یازدهم، نیروهاش وارد دمشق شدن؛ و بشار اسد نیمه‌شب به مسکو فرار کرد.» — Umayyad Square at dawn: the sword
// monument, fighters with the green flags on technicals, the crowd cheering; then night at Hmeimim: Bashar hurries up
// the ramp of a Russian transport; it takes off; the map inset shows the line to Moscow
const S19: React.FC = () => {
  const t = useT();
  const a = cut(197), b = cut(211);
  const flee = t > ws(203) - 0.15;
  const [dx, dy] = geo(...CITY.damascus), [mx, my] = geo(...CITY.moscow);
  return (
    <Stage>
      {!flee ? (
        <g>
          <Sky top="#f0a060" bot="#fde0b0" id="s19sky" />
          <Cam z={lerp(t, a, ws(203), 1.0, 1.08)} cy={1200}>
            <Skyline y={1200} c="#c8a888" hill="#b89070" />
            <SwordMonument x={540} y={1300} s={0.85} />
            <Ground y={1300} c="#8a8478" />
            <Technical x={lin(t, a, ws(203), -200, 300)} y={1560} s={0.9} t={t} />
            <Technical x={lin(t, a, ws(203), 1300, 820)} y={1600} s={0.85} t={t + 1} flip />
            <Crowd y={1900} rows={2} n={9} s={1.1} t={t} cheer={1} />
            {[180, 540, 900].map((x, i) => <SyFlag key={x} x={x} y={1420} w={170} t={t + i} />)}
          </Cam>
          <Badge x={540} y={420} k={pop(t, ws(197) - 0.1)} text="روزِ یازدهم" s={76} />
          <Badge x={540} y={560} k={pop(t, ws(200) - 0.1)} text="دمشق" bg="#1f8a3a" fg="#fff" s={64} rot={-3} />
        </g>
      ) : (
        <g>
          <rect width={W} height={H} fill="#0a0e18" />
          <Stars n={70} />
          <circle cx={860} cy={300} r={50} fill="#f4ecd0" />
          <Cam z={lerp(t, ws(203), b, 1.0, 1.06)} cy={1300}>
            <Ground y={1300} c="#2a2c30" />
            <path d="M -100 1500 H 1200" stroke="#f4e6a0" strokeWidth={8} strokeDasharray="60 50" />
            <g transform={`translate(${lerp(t, ws(207), b, 560, 1500)} ${lerp(t, ws(207), b, 1360, 900)}) rotate(${lerp(t, ws(207), b, 0, -14)})`}>
              <g transform="scale(-1 1)"><CargoPlane x={0} y={0} s={0.9} ramp={t < ws(207) ? 1 : 0} t={t} unmarked /></g>
            </g>
            {t < ws(207) && <Walker t={t} t0={ws(203)} t1={ws(207)} x0={-60} x1={190} y0={1640} y1={1480} h0={720} h1={540} seed={1}><Bashar variant="power" mood="scared" blink={blinkAt(t, 2)} /></Walker>}
          </Cam>
          <MapInset id="s19m" x={780} y={520} w={420} h={460} k={pop(t, ws(207), 0.45)} rot={4} c={[45, 37]} z={0.16} title="مسکو">
            <MapArrow pts={[[dx, dy], [dx + 60, (dy + my) / 2], [mx, my]]} k={lin(t, ws(207), b, 0, 1)} w={60} />
            <circle cx={mx} cy={my} r={60} fill="#e2372b" stroke="#fff" strokeWidth={14} />
          </MapInset>
          <Badge x={260} y={420} k={pop(t, ws(205) - 0.1)} text="نیمه‌شب" bg="#f4f1ea" fg={INK} s={60} rot={-4} />
        </g>
      )}
      <Flash t={t} at={ws(203) - 0.15} d={0.25} color="#000" />
      <Vignette o={0.5} />
    </Stage>
  );
};

// S20 «پنجاه‌وچهار سال حکومتِ خانواده‌ی اسد، توی یازده روز تموم شد.» — the bronze Hafez is pulled off its plinth with
// ropes by the crowd; the counter: «۵۴ سال» → «۱۱ روز»
const S20: React.FC = () => {
  const t = useT();
  const a = cut(211), b = cut(221);
  const fall = lin(t, ws(216), ws(219), 0, 1);
  const ang = fall * fall * 80;
  return (
    <Stage>
      <Sky top="#7a8aa8" bot="#e8d8c0" id="s20sky" />
      <Cam z={lerp(t, a, b, 1.0, 1.08)} cy={1200} dy={shake(t, ws(219), 0.5, 16)}>
        <defs><filter id="s20bronze"><feColorMatrix type="matrix" values="0.165 0.3245 0.0605 0 0.12  0.126 0.2478 0.0462 0 0.08  0.066 0.1298 0.0242 0 0.03  0 0 0 1 0" /></filter></defs>
        <Skyline y={1450} c="#a89a8a" />
        <Ground y={1450} c="#9a9080" />
        <rect x={400} y={1240} width={280} height={230} fill="#c8bca6" stroke={INK} strokeWidth={6} />
        <rect x={440} y={1310} width={200} height={70} fill="#b8962e" stroke={INK} strokeWidth={4} />
        <Txt x={540} y={1360} s={40} fill="#3a2a10">حافظ اسد</Txt>
        <g transform={`rotate(${ang} 660 1240)`}>
          {/* the bronze statue of Hafez al-Assad, arm raised */}
          <g filter="url(#s20bronze)"><At x={540} y={1260} h={600}><Hafez wave={1} /></At></g>
          {/* ropes */}
          <path d={`M 540 760 Q 240 ${1000 + fall * 100} 0 ${1400}`} stroke="#c8a870" strokeWidth={8} fill="none" />
          <path d={`M 560 940 Q 260 ${1120 + fall * 80} 20 ${1500}`} stroke="#c8a870" strokeWidth={8} fill="none" />
        </g>
        <Crowd y={1900} rows={3} n={9} s={1.05} t={t} cheer={fall > 0.9 ? 1 : 0.5} />
        {fall >= 1 && <Smoke x={800} y={1400} t={t} s={1.0} color="#b8a890" />}
      </Cam>
      <Counter x={540} y={390} k={pop(t, ws(211) - 0.1)} value={t < ws(217) - 0.1 ? "۵۴ سال" : "۱۱ روز"} label={t < ws(217) - 0.1 ? "حکومت خاندان اسد" : "پایان"} s={0.9} fg={t < ws(217) - 0.1 ? "#ffcc33" : "#3ad06a"} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// S21 «جولانی لباسِ جنگی رو درآورد و کت‌وشلوار پوشید.» — a mirror in a palace room: the fatigues, a flash and spin, the suit
const S21: React.FC = () => {
  const t = useT();
  const a = cut(221), b = cut(229);
  const sw = ws(227) - 0.1;
  const spin = Math.abs(Math.cos(lin(t, sw - 0.25, sw + 0.25, 0, Math.PI)));
  const suit = t >= sw;
  return (
    <Stage>
      <rect width={W} height={H} fill="#3a2a22" />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={i * 140} y={0} width={70} height={H} fill="#46322a" />)}
      <rect x={0} y={1500} width={W} height={420} fill="#6a4a30" />
      <Cam z={lerp(t, a, b, 1.0, 1.06)} cy={1100}>
        {/* the mirror */}
        <rect x={640} y={420} width={380} height={1100} rx={180} fill="#d8b25a" stroke={INK} strokeWidth={8} />
        <rect x={668} y={448} width={324} height={1044} rx={160} fill="#a8c0cc" />
        <path d="M 720 560 L 800 480 M 720 640 L 860 500" stroke="#fff" strokeWidth={10} opacity={0.5} />
        <svg x={668} y={448} width={324} height={1044} viewBox="0 0 400 1290" opacity={0.75}><Julani variant={suit ? "suit" : "fighter"} blink={blinkAt(t, 1)} height={1290} /></svg>
        {/* the military jacket on the chair */}
        {suit && <path d="M 80 1500 L 120 1300 L 300 1300 L 340 1500 Z" fill="#5f6646" stroke={INK} strokeWidth={5} />}
        <g transform={`translate(380 0) scale(${spin} 1) translate(-380 0)`}><At x={380} y={1700} h={1150}><Julani variant={suit ? "suit" : "fighter"} mood={suit ? "smile" : "neutral"} blink={blinkAt(t, 2)} /></At></g>
      </Cam>
      {Math.abs(t - sw) < 0.35 && Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${380 + Math.cos(i) * 300} ${1000 + Math.sin(i * 1.7) * 500} l 20 -40 l 20 40 l -20 40 Z`} fill="#ffe680" opacity={1 - Math.abs(t - sw) / 0.35} />)}
      <Badge x={540} y={420} k={pop(t, ws(222) - 0.1)} text={suit ? "کت‌وشلوار" : "لباسِ جنگی"} bg={suit ? "#1d2b4a" : "#5f6646"} fg="#fff" s={70} />
      <Flash t={t} at={sw} d={0.3} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// S22 «اسمِ مستعارش رو کنار گذاشت؛ و با اسمِ احمد شرع، رئیس‌جمهورِ سوریه شد.» — the desk sign «ابومحمد جولانی» is struck
// out and swapped for «احمد شرع»; then the swearing-in in the People's Palace under the new flag
const S22: React.FC = () => {
  const t = useT();
  const a = cut(229), b = cut(242);
  const hall = t > ws(239) - 0.15;
  return (
    <Stage>
      {!hall ? (
        <g>
          <rect width={W} height={H} fill="#2a2420" />
          <rect x={0} y={1200} width={W} height={720} fill="#5a3a22" />
          <path d="M 0 1200 H 1080" stroke="#3a2412" strokeWidth={10} />
          <Cam z={lerp(t, a, ws(239), 1.1, 1.0)} cy={1200}>
            {t < ws(235) ? (
              <NamePlate x={540} y={1150} k={1} text="ابومحمد جولانی" s={1.5} bg="#1a1a1a" fg="#ffcc33" strike={lin(t, ws(231), ws(233), 0, 1)} />
            ) : (
              <NamePlate x={540} y={1150} k={pop(t, ws(235))} text="احمد شرع" s={1.7} />
            )}
          </Cam>
          <Framed x={540} y={560} w={300} k={pop(t, ws(229), 0.4)} rot={-3} label={t < ws(235) ? "جولانی" : "شرع"}><Julani variant={t < ws(235) ? "nusra" : "suit"} blink={blinkAt(t, 1)} /></Framed>
        </g>
      ) : (
        <g>
          <rect width={W} height={H} fill="#e8dcc4" />
          {Array.from({ length: 6 }, (_, i) => <rect key={i} x={40 + i * 180} y={200} width={60} height={1300} fill="#d8c8a8" stroke={INK} strokeWidth={4} />)}
          <rect x={0} y={1500} width={W} height={420} fill="#7a1a1a" />
          <Cam z={lerp(t, ws(239), b, 1.1, 1.0)} cy={1100}>
            <SyFlag x={120} y={520} w={330} t={t} />
            <SyFlag x={630} y={520} w={330} t={t + 1} />
            <At x={540} y={1760} h={1200}><Julani variant="suit" mood="smile" wave={0.75} blink={blinkAt(t, 1)} /></At>
            <path d="M 300 1500 L 780 1500 L 820 1920 L 260 1920 Z" fill="#5a3a22" stroke={INK} strokeWidth={6} />
            <circle cx={540} cy={1680} r={70} fill="#d8b25a" stroke={INK} strokeWidth={5} /><circle cx={540} cy={1680} r={44} fill="#1f8a3a" />
          </Cam>
          <Badge x={540} y={420} k={pop(t, ws(239) - 0.1)} text="رئیس‌جمهورِ سوریه" bg="#1f8a3a" fg="#fff" s={72} />
          <Flash t={t} at={ws(239) - 0.15} d={0.3} />
        </g>
      )}
      <Vignette o={0.45} />
    </Stage>
  );
};

// S23 «آمریکا جایزه‌ی سرش رو برداشت؛ و مردی که روزی زندانیِ آمریکا بود، مهمونِ کاخ سفید شد.» — the poster: stamped
// «REMOVED» and torn; the Camp Bucca mugshot; then the White House, and he shakes hands with Trump on the lawn
const S23: React.FC = () => {
  const t = useT();
  const b = cut(258);
  const wh = t > ws(254) - 0.2;
  return (
    <Stage>
      {!wh ? (
        <g>
          <rect width={W} height={H} fill="#5a5046" />
          {Array.from({ length: 14 }, (_, r) => Array.from({ length: 6 }, (_, k) => <rect key={`${r}${k}`} x={(r % 2) * -90 + k * 180} y={r * 140} width={176} height={136} fill={(r + k) % 3 ? "#6a6056" : "#625850"} stroke="#4a4038" strokeWidth={3} />))}
          {t < ws(247) ? (
            <WantedPoster x={540} y={1010} s={1.0} rot={-2} stamp={pop(t, ws(246) - 0.15, 0.3)} stampText="REMOVED"><Julani variant="fighter" blink={blinkAt(t, 1)} /></WantedPoster>
          ) : (
            <g>
              <Framed x={540} y={960} w={480} k={pop(t, ws(247), 0.4)} rot={-3} label="زندانیِ آمریکا، ۲۰۰۶" bg="#9aa0a8"><Julani variant="prisoner" blink={blinkAt(t, 2)} /></Framed>
              {/* height chart behind like a mugshot */}
            </g>
          )}
          <Badge x={540} y={390} k={pop(t, ws(243) - 0.1) * (t < ws(247) ? 1 : 0)} text="جایزه برداشته شد" bg="#1f8a3a" fg="#fff" s={62} />
        </g>
      ) : (
        <g>
          <Sky top="#7ab0e0" bot="#e0eef8" id="s23sky" />
          <Clouds t={t} y={280} />
          <Cam z={lerp(t, ws(254), b, 1.0, 1.08)} cy={1200}>
            <g transform="translate(40 560)"><WhiteHouse w={1000} t={t} /></g>
            <rect x={0} y={1160} width={W} height={760} fill="#6aa84f" />
            <path d="M 300 1160 L 780 1160 L 900 1920 L 180 1920 Z" fill="#d8d2c2" />
            <At x={370} y={1820} h={900} flip><Julani variant="suit" mood="smile" wave={0.5} blink={blinkAt(t, 1)} /></At>
            <At x={720} y={1830} h={920}><TrumpFull smile={1} wave={0.5} blink={blinkAt(t, 3)} /></At>
            {/* clasped hands */}
            <circle cx={545} cy={1460} r={20} fill="#e0a878" stroke={INK} strokeWidth={4} />
            {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={120 + i * 170} cy={1180} r={10} fill="#fff" opacity={flick(t, 2, i) ? 1 : 0} />)}
          </Cam>
          <Badge x={540} y={420} k={pop(t, ws(255) - 0.1)} text="کاخ سفید، ۲۰۲۵" bg="#1d2b4a" fg="#fff" s={70} />
          <Flash t={t} at={ws(254) - 0.2} d={0.3} />
        </g>
      )}
      <Vignette o={0.45} />
    </Stage>
  );
};

// S24 «حالا سؤالِ همه اینه: احمد شرع واقعاً عوض شده؛ یا فقط لباسش رو عوض کرده؟» — one face split down the middle:
// the turbaned commander on one side, the president in the suit on the other; a big question mark
const S24: React.FC = () => {
  const t = useT();
  const a = cut(258), b = cut(273);
  const open = lerp(t, ws(262) - 0.2, ws(262) + 0.4, 0, 1);
  return (
    <Stage>
      <defs>
        <clipPath id="s24L"><rect x={0} y={0} width={540} height={H} /></clipPath>
        <clipPath id="s24R"><rect x={540} y={0} width={540} height={H} /></clipPath>
      </defs>
      <rect width={540} height={H} fill="#1a1210" />
      <rect x={540} width={540} height={H} fill="#1d2b4a" />
      <Cam z={lerp(t, a, b, 1.0, 1.12)} cy={900}>
        <g clipPath="url(#s24L)" transform={`translate(${-open * 40} 0)`}>
          <Smoke x={260} y={800} t={t} s={1.2} color="#3a2a24" />
          <At x={540} y={2000} h={1600}><Julani variant="nusra" mood="stern" blink={blinkAt(t, 1)} /></At>
        </g>
        <g clipPath="url(#s24R)" transform={`translate(${open * 40} 0)`}>
          <SyFlag x={850} y={500} w={170} t={t} />
          <At x={540} y={2000} h={1600}><Julani variant="suit" mood="neutral" blink={blinkAt(t, 1)} /></At>
        </g>
      </Cam>
      <path d={`M 540 0 V ${H}`} stroke="#ffcc33" strokeWidth={8 + open * 6} />
      <Question x={540} y={1060} k={pop(t, ws(267) - 0.1, 0.5)} s={1.0} />
      <Badge x={270} y={390} k={pop(t, ws(264) - 0.1)} text="عوض شده؟" bg="#f4f1ea" fg={INK} s={56} rot={-4} />
      <Badge x={810} y={390} k={pop(t, ws(269) - 0.1)} text="فقط لباس؟" bg="#ffcc33" fg={INK} s={56} rot={4} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── outro: MajaraStory (Instagram) / Raze.Dastan (YouTube) and a follow / subscribe button — as in the earlier videos
const T0_YT = Math.max(WORDS_YT[272][1] + 0.05, WORDS_YT[273][0] - 0.03);
const SOut: React.FC<{ yt?: boolean }> = ({ yt }) => {
  const t = useT();
  const t0 = yt ? T0_YT : cut(273);
  const press = t > t0 + 2.5 && t < t0 + 2.8;
  const done = t > t0 + 2.65;
  const tapX = lerp(t, t0 + 2.0, t0 + 2.5, 820, 600), tapY = lerp(t, t0 + 2.0, t0 + 2.5, 1560, 1430);
  const rise = (d: number) => lerp(t, t0 + d, t0 + d + 0.45, 120, 0);
  const op = (d: number) => fade(t, t0 + d, t0 + d + 0.3);
  return (
    <Stage>
      <defs>
        <linearGradient id="o8Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b1524" /><stop offset="1" stopColor="#0f0c14" /></linearGradient>
        <linearGradient id="o8Btn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f58529" /><stop offset="0.5" stopColor="#dd2a7b" /><stop offset="1" stopColor="#8134af" /></linearGradient>
        <linearGradient id="o8Fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c0808" stopOpacity="0" /><stop offset="1" stopColor="#0c0808" stopOpacity="1" /></linearGradient>
        <clipPath id="o8Clip"><rect x={0} y={0} width={W} height={1320} /></clipPath>
        <clipPath id="o8Logo"><rect x={-180} y={-180} width={360} height={360} rx={44} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#o8Bg)" />
      <ellipse cx={540} cy={1000} rx={560} ry={380} fill="#2a2136" opacity={lerp(t, t0, t0 + 0.5, 0, 0.7)} />
      {yt ? (
        <g transform={`translate(540 320) scale(${pop(t, t0 + 0.05, 0.45)})`}>
          <rect x={-184} y={-184} width={368} height={368} rx={48} fill="#050505" stroke="#7a1a14" strokeWidth={6} />
          <g clipPath="url(#o8Logo)"><image href={staticFile("brand/raze-logo.png")} x={-180} y={-180} width={360} height={360} /></g>
        </g>
      ) : <g transform={`translate(540 360) scale(${pop(t, t0 + 0.05, 0.45)})`}><MajaraLogo s={0.36} /></g>}
      <text x={540} y={590} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={58} letterSpacing={1} fill="#F4EAD5" opacity={lerp(t, t0 + 0.2, t0 + 0.6, 0, 1)}>{yt ? "Raze.Dastan" : "MajaraStory"}</text>
      <g clipPath="url(#o8Clip)">
        <g opacity={op(0.45)} transform={`translate(0 ${rise(0.45)})`}><At x={225} y={1500} h={840}><Saddam variant="uniform" mood="neutral" blink={blinkAt(t, 1)} /></At></g>
        <g opacity={op(0.7)} transform={`translate(0 ${rise(0.7)})`}><At x={855} y={1500} h={840}><Bashar variant="power" mood="neutral" blink={blinkAt(t, 3)} /></At></g>
        <g opacity={op(0.6)} transform={`translate(0 ${rise(0.6)})`}><At x={540} y={1530} h={880}><Gaddafi variant="old" mood="neutral" blink={blinkAt(t, 2)} /></At></g>
        <rect x={0} y={1180} width={W} height={140} fill="url(#o8Fade)" />
      </g>
      <rect x={0} y={1320} width={W} height={600} fill="#0c0808" />
      <Txt x={540} y={1400} s={42} fill="#d8c8c0" o={lerp(t, t0 + 1.1, t0 + 1.5, 0, 1)}>داستان‌های واقعی تاریخ</Txt>
      <g transform={`translate(540 1500) scale(${pop(t, t0 + 1.4) * (press ? 0.92 : 1)})`}>
        <rect x={-200} y={-48} width={400} height={96} rx={yt ? 20 : 48} fill={done ? "#3a3445" : yt ? "#e01e1e" : "url(#o8Btn)"} />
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
  [0, S1], [9, S2], [18, S3], [35, S4], [42, S5], [51, S6], [61, S7], [65, S8], [72, S9], [86, S10], [93, S11],
  [109, S12], [117, S13], [137, S14], [146, S15], [163, S16], [178, S17], [188, S18], [197, S19], [211, S20],
  [221, S21], [229, S22], [242, S23], [258, S24], [273, SOut],
];
const SOutYT: React.FC = () => <SOut yt />;
const sceneTable = (yt: boolean): [number, number, React.FC][] => SCENE_LIST.map(([i, C], k) => {
  const a = yt && i === 273 ? T0_YT : cut(i);
  const nx = k + 1 < SCENE_LIST.length ? SCENE_LIST[k + 1][0] : -1;
  const b = nx < 0 ? (yt ? V08_FRAMES_YT : V08_FRAMES) / FPS + 1 : yt && nx === 273 ? T0_YT : cut(nx);
  return [a, b, yt && i === 273 ? SOutYT : C];
});
const SCENES = sceneTable(false), SCENES_YT = sceneTable(true);
const OUTRO = cut(273);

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

export const V08: React.FC<{ withAudio: boolean; version?: "insta" | "youtube" }> = ({ withAudio, version = "insta" }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    {(version === "youtube" ? SCENES_YT : SCENES).map(([a, b, C], i) => <Sequence key={i} from={fr(a)} durationInFrames={fr(b) - fr(a)}><SceneStart.Provider value={fr(a) / FPS}><C /></SceneStart.Provider></Sequence>)}
    <Captions yt={version === "youtube"} />
    {withAudio && <Audio src={staticFile(version === "youtube" ? "vo8/narration-yt.mp3" : "vo8/narration-insta.mp3")} />}
  </AbsoluteFill>
);
