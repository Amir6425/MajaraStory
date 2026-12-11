import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { EvaBraun, GermanSoldier, Hitler, Professor, RedSoldier, Stauffenberg } from "../characters/HitlerCast";
import { Saddam } from "../characters/Saddam";
import { Bashar } from "../characters/SyriaCast";
import { Gaddafi } from "../characters/Gaddafi";
import { Place } from "../v01/props";
import { MajaraLogo } from "../v02/Video";
import { Boom } from "../v02/props";
import { Fireball } from "../v06/props";
import { CITY, EU } from "./europe";
import {
  Biplane, Book, Brandenburg, Briefcase, Candle, Cross, Crowd, Eiffel, Flames, INK, MapArrow, MapCard, MapPin, OakTable, Painting,
  Panzer, Paper, Rails, Reichstag, Ruins, Sandbags, Smoke, Snow, Stuka, T34, Train, Typewriter, WatchTower, WCDefs, Wire,
} from "./props";
import { AUDIO_LEN, WORDS } from "./words";
import { AUDIO_LEN_YT, WORDS_YT } from "./words-yt";

// Video 07 — Adolf Hitler (Persian narration, voice: Peyman, as in the Saddam video). Instagram version.
// 1080x1920, 30 fps. All times are seconds of public/vo7/narration-insta.mp3; word i starts at WORDS[i][0].
const W = 1080, H = 1920;
const FPS = 30;
const TAIL = -0.12; // end right where the voice ends: no silence before the sponsor
export const V07_FRAMES = Math.round((AUDIO_LEN + TAIL) * FPS);
export const V07_FRAMES_YT = Math.round((AUDIO_LEN_YT + TAIL) * FPS);
const fr = (t: number) => Math.min(V07_FRAMES_YT, Math.round(t * FPS));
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
const faGroup = (n: number) => fa(Math.round(n).toLocaleString("en-US")).replace(/,/g, "٬");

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
const Film: React.FC<{ t: number; o?: number }> = ({ t, o = 1 }) => {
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
    <Txt x={0} y={30} s={100} fill={fg}>{value}</Txt>
    {label && <Txt x={0} y={110} s={48} fill="#fff">{label}</Txt>}
  </g>
) : null;
// an old-style European street of gabled town houses (Braunau / Munich / Vienna)
const TownRow: React.FC<{ y: number; s?: number; palette?: string[]; dark?: boolean; snow?: boolean; lit?: number }> = ({ y, s = 1, palette = ["#e8c890", "#d89a78", "#efe0b0", "#b8c8a0", "#e2b4a0", "#f0d8a8"], dark, snow, lit = 0 }) => (
  <g>
    {Array.from({ length: 6 }, (_, i) => {
      const w = 200 * s, x = -40 + i * 200 * s, hh = (360 + ((i * 97) % 140)) * s, c = palette[i % palette.length];
      const gable = i % 2 === 0;
      return (
        <g key={i}>
          <rect x={x} y={y - hh} width={w} height={hh} fill={dark ? "#3a3a44" : c} stroke={INK} strokeWidth={5} />
          {gable
            ? <path d={`M ${x - 6} ${y - hh} L ${x + w / 2} ${y - hh - 110 * s} L ${x + w + 6} ${y - hh} Z`} fill={dark ? "#2a2a30" : "#9a4a36"} stroke={INK} strokeWidth={5} />
            : <path d={`M ${x - 6} ${y - hh} h ${w + 12} l -20 -50 h ${-w + 28} Z`} fill={dark ? "#2a2a30" : "#8a4a36"} stroke={INK} strokeWidth={5} />}
          {snow && <path d={gable ? `M ${x - 6} ${y - hh} L ${x + w / 2} ${y - hh - 110 * s} L ${x + w + 6} ${y - hh}` : `M ${x - 6} ${y - hh - 6} h ${w + 12}`} stroke="#f4f6fa" strokeWidth={14} fill="none" strokeLinecap="round" />}
          {Array.from({ length: 6 }, (_, k) => {
            const on = dark && ((i * 3 + k) % 4 === 0 || lit > (k + i) / 10);
            return <rect key={k} x={x + 34 * s + (k % 2) * 90 * s} y={y - hh + 50 * s + Math.floor(k / 2) * 100 * s} width={42 * s} height={62 * s} fill={on ? "#ffd27a" : dark ? "#1a1a22" : "#5a6a7a"} stroke={INK} strokeWidth={3} />;
          })}
          {i % 3 === 1 && <rect x={x + 70 * s} y={y - 110 * s} width={60 * s} height={110 * s} rx={26 * s} fill={dark ? "#1a1612" : "#6a4a2a"} stroke={INK} strokeWidth={4} />}
        </g>
      );
    })}
  </g>
);
// cobblestones
const Cobbles: React.FC<{ y: number; color?: string; dark?: boolean }> = ({ y, color = "#a89a86", dark }) => (
  <g>
    <rect x={-100} y={y} width={W + 200} height={H - y + 100} fill={dark ? "#2a2a2e" : color} />
    {Array.from({ length: 60 }, (_, i) => <ellipse key={i} cx={(i * 97) % W} cy={y + 30 + ((i * 53) % (H - y))} rx={26} ry={10} fill="none" stroke={dark ? "#1e1e22" : "#8a7c6a"} strokeWidth={3} />)}
  </g>
);
// horse carriage (fiaker), facing right
const Carriage: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* horse */}
    <g transform="translate(220 0)">
      {[[-60, 1], [-30, -1], [40, -1], [70, 1]].map(([lx, d], i) => <path key={i} d={`M ${lx} -100 L ${lx + Math.sin(t * 10 + d) * 18} 0`} stroke="#5a3a22" strokeWidth={14} strokeLinecap="round" />)}
      <ellipse cx={0} cy={-130} rx={100} ry={50} fill="#6a4426" stroke={INK} strokeWidth={5} />
      {/* neck + head (muzzle pointing forward-down), ears, eye, nostril, bridle, mane */}
      <g transform={`rotate(${Math.sin(t * 10) * 3} 80 -150)`}>
        <path d="M 55 -165 Q 80 -250 125 -285 L 160 -262 Q 135 -215 120 -150 Z" fill="#6a4426" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M 118 -292 Q 150 -312 180 -292 L 238 -236 Q 248 -220 236 -210 Q 222 -200 206 -210 L 150 -250 Q 118 -262 118 -292 Z" fill="#6a4426" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M 128 -296 L 122 -330 L 142 -304 Z M 148 -302 L 150 -336 L 162 -300 Z" fill="#6a4426" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <ellipse cx={168} cy={-280} rx={8} ry={6} fill="#111" /><circle cx={170} cy={-282} r={2} fill="#fff" />
        <ellipse cx={232} cy={-222} rx={5} ry={4} fill="#2a1a10" />
        <path d="M 210 -212 Q 222 -206 232 -212" stroke={INK} strokeWidth={3} fill="none" />
        <path d="M 150 -298 L 196 -228 M 140 -262 Q 180 -250 214 -244" stroke="#2a1a10" strokeWidth={5} fill="none" />
        <path d="M 196 -232 Q 120 -190 60 -140" stroke="#3a2a1a" strokeWidth={3} fill="none" />
        <path d="M 118 -290 Q 90 -260 72 -210 Q 62 -185 56 -165" stroke="#2a1a10" strokeWidth={14} fill="none" strokeLinecap="round" />
        <path d="M 122 -300 q -8 -14 4 -18" stroke="#2a1a10" strokeWidth={8} fill="none" strokeLinecap="round" />
      </g>
      <path d="M -100 -140 Q -140 -110 -126 -60" stroke="#2a1a10" strokeWidth={12} fill="none" />
    </g>
    {/* carriage */}
    <path d="M -180 -80 L 60 -80 L 80 -150 L 30 -230 L -120 -230 L -180 -150 Z" fill="#2a2222" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-120} y={-210} width={80} height={60} fill="#8aa0b0" stroke={INK} strokeWidth={3} />
    <path d="M 60 -120 L 160 -130" stroke={INK} strokeWidth={5} />
    {[-130, 30].map((cx) => <g key={cx} transform={`translate(${cx} -50)`}><circle r={50} fill="none" stroke="#3a2a1a" strokeWidth={8} />{Array.from({ length: 6 }, (_, k) => { const a = t * 6 + k * 1.05; return <path key={k} d={`M 0 0 L ${Math.cos(a) * 48} ${Math.sin(a) * 48}`} stroke="#3a2a1a" strokeWidth={4} />; })}</g>)}
    <circle cx={40} cy={-250} r={20} fill="#e2b894" stroke={INK} strokeWidth={3} /><rect x={20} y={-300} width={40} height={30} fill="#1a1a1a" />
  </g>
);

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════
// S1 «هیتلر؛ مردی که می‌خواست نقاش بشه، ولی دنیا رو به آتیش کشید.» — his own watercolour on the easel catches fire
const S1: React.FC = () => {
  const t = useT();
  const b = cut(12);
  const red = fade(t, ws(6) - 0.1, ws(7) + 0.2);
  const burn = lin(t, ws(10) - 0.15, b + 0.2, 0, 1);
  return (
    <Stage>
      <Sky top={red > 0.5 ? "#3a0e08" : "#2a2018"} bot={red > 0.5 ? "#a8301a" : "#6a4a2a"} id="s1sky" />
      <rect width={W} height={H} fill="#c43a1a" opacity={red * 0.35} />
      <Cam z={lerp(t, 0, b, 1.0, 1.12)} cy={900}>
        {/* studio: window light, wooden floor */}
        <rect x={0} y={1320} width={W} height={600} fill="#5a3a22" />
        {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${i * 150 - 60} 1320 L ${i * 190 - 300} 1920`} stroke="#4a2e1a" strokeWidth={4} />)}
        <path d="M 120 420 L 380 420 L 520 1320 L 20 1320 Z" fill="#fff4d0" opacity={0.08 * (1 - red)} />
        {/* easel */}
        <path d="M 470 1000 L 400 1460 M 750 1000 L 820 1460 M 610 980 L 610 1440" stroke="#7a5030" strokeWidth={18} strokeLinecap="round" />
        <rect x={340} y={1060} width={540} height={22} fill="#7a5030" stroke={INK} strokeWidth={4} />
        <Painting x={610} y={850} w={520} kind="opera" frame="card" burn={burn} t={t} />
        {/* palette and brushes on the stool */}
        <ellipse cx={880} cy={1400} rx={110} ry={36} fill="#d8b890" stroke={INK} strokeWidth={4} />
        {["#c4161c", "#3a7ab0", "#e8c23a", "#3a8a4a"].map((c, i) => <circle key={i} cx={830 + i * 34} cy={1394} r={12} fill={c} />)}
        {/* the young painter */}
        <At x={210} y={1560} h={880}><Hitler variant="young" mood={red > 0.5 ? "angry" : "neutral"} look={0.8} blink={blinkAt(t, 1)} wave={0.45 + Math.sin(t * 5) * 0.06} /></At>
        {burn > 0 && <Flames x={610} y={1080} w={560} h={300 * Math.min(1, burn * 2)} t={t} />}
        {burn > 0 && <Smoke x={600} y={700} t={t} s={0.8} />}
      </Cam>
      {/* embers */}
      {red > 0 && Array.from({ length: 30 }, (_, i) => {
        const k = (t * 0.6 + i / 30) % 1;
        return <circle key={i} cx={(i * 173) % W + Math.sin(t * 3 + i) * 30} cy={1600 - k * 1500} r={3 + (i % 3)} fill="#ffb03a" opacity={red * (1 - k)} />;
      })}
      <Framed x={880} y={390} w={220} k={pop(t, 0.1, 0.45)} rot={4} label="آدولف هیتلر"><Hitler variant="leader" mood="neutral" blink={blinkAt(t, 3)} /></Framed>
      <Flash t={t} at={ws(10) - 0.1} d={0.3} color="#ffb04a" />
      <Film t={t} o={0.6} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// S2 «سالِ ۱۸۸۹، توی شهرِ براوناو، توی اتریش به دنیا اومد.» — Braunau am Inn, a sepia spring day; map in the corner
const S2: React.FC = () => {
  const t = useT();
  const a = cut(12), b = cut(28);
  const [bx, by] = CITY.braunau;
  return (
    <Stage>
      <Sky top="#f2d6a4" bot="#f8ecd0" id="s2sky" />
      <Clouds t={t} y={260} color="#fff8e8" o={0.7} />
      <Cam z={lerp(t, a, b, 1.08, 1.0)} cy={1200}>
        {/* St. Stephan's tall spire behind the roofs */}
        <path d="M 860 1000 V 560 L 900 300 L 940 560 V 1000 Z" fill="#cdb48a" stroke={INK} strokeWidth={5} />
        <circle cx={900} cy={620} r={22} fill="#f4ead2" stroke={INK} strokeWidth={4} />
        <path d="M 900 300 V 250 M 888 266 H 912" stroke={INK} strokeWidth={5} />
        <TownRow y={1380} s={1.05} />
        {/* the birth house: the inn at Salzburger Vorstadt 15 — the lit window with the cradle */}
        <g transform="translate(540 1380)">
          <rect x={-170} y={-560} width={340} height={560} fill="#ecd29a" stroke={INK} strokeWidth={6} />
          <path d="M -186 -560 L 186 -560 L 150 -620 L -150 -620 Z" fill="#8a3a26" stroke={INK} strokeWidth={5} />
          {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={-130 + c * 100} y={-520 + r * 140} width={60} height={86} fill={r === 1 && c === 1 ? "#ffe2a0" : "#5a6a7a"} stroke={INK} strokeWidth={4} />))}
          <rect x={-40} y={-140} width={80} height={140} rx={36} fill="#6a4a2a" stroke={INK} strokeWidth={5} />
          <g transform="translate(0 -330)" opacity={fade(t, ws(25) - 0.2, ws(25) + 0.2)}>
            <path d="M -22 20 Q 0 36 22 20" stroke="#7a5030" strokeWidth={6} fill="none" />
            <rect x={-20} y={0} width={40} height={20} rx={8} fill="#fff" stroke={INK} strokeWidth={3} />
            <circle cx={-8} cy={-2} r={9} fill="#f2c8a8" stroke={INK} strokeWidth={2} />
          </g>
        </g>
        <Cobbles y={1380} />
        <Carriage x={lin(t, a, b + 1, -300, 760)} y={1640} s={0.8} t={t} />
      </Cam>
      <Badge x={780} y={1250} k={pop(t, ws(25))} text="۲۰ آوریل" bg="#f4f1ea" fg={INK} s={52} rot={-4} />
      <Badge x={300} y={340} k={pop(t, ws(13) - 0.1)} text="۱۸۸۹" s={80} rot={-5} />
      {/* the map in the corner: Braunau on the Inn, right on the German border */}
      <MapCard id="m2" x={560} y={200} w={460} view={[300, 260, 300, 230]} k={pop(t, ws(20) - 0.15, 0.45)} rot={3} title="اتریش"
        hi={{ austria: t > ws(24) - 0.1 ? "#e8a890" : "#e6d8b4", germany: "#d8ccb0" }}>
        <MapPin x={bx} y={by} k={pop(t, ws(22) - 0.1)} label="براوناو" s={0.85} />
        <MapPin x={CITY.vienna[0]} y={CITY.vienna[1]} k={pop(t, ws(24))} label="وین" s={0.6} color="#3a5a8a" />
      </MapCard>
      <Grade o={0.16} color="150,110,60" />
      <Film t={t} o={0.7} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// S3 «دو بار برای دانشکده‌ی هنرِ وین امتحان داد؛» — the Academy of Fine Arts, Vienna, autumn 1907
const S3: React.FC = () => {
  const t = useT();
  const a = cut(28), b = cut(35);
  return (
    <Stage>
      <Sky top="#c8b89a" bot="#ecdcc0" id="s3sky" />
      <Cam z={lerp(t, a, b, 1.0, 1.1)} cy={1100}>
        {/* the academy (Schillerplatz): long neo-renaissance front, tall arched windows, central risalit */}
        <g transform="translate(540 1300)">
          <rect x={-560} y={-640} width={1120} height={640} fill="#d8c8a2" stroke={INK} strokeWidth={6} />
          <rect x={-200} y={-720} width={400} height={720} fill="#e2d4b0" stroke={INK} strokeWidth={6} />
          <path d="M -220 -720 H 220 L 180 -770 H -180 Z" fill="#c8b48a" stroke={INK} strokeWidth={5} />
          {Array.from({ length: 2 }, (_, r) => Array.from({ length: 10 }, (_, c) => {
            const x = -520 + c * 110;
            if (x > -230 && x < 190) return null;
            return <rect key={`${r}${c}`} x={x} y={-580 + r * 280} width={60} height={160} rx={30} fill="#4a5462" stroke={INK} strokeWidth={4} />;
          }))}
          {[-150, -50, 50, 150].map((x) => <rect key={x} x={x - 16} y={-640} width={32} height={460} fill="#cbb994" stroke={INK} strokeWidth={4} />)}
          {[-100, 0, 100].map((x) => <rect key={`w${x}`} x={x - 34} y={-600} width={68} height={200} rx={34} fill="#4a5462" stroke={INK} strokeWidth={4} />)}
          <rect x={-70} y={-200} width={140} height={200} rx={60} fill="#3a2a1a" stroke={INK} strokeWidth={5} />
          <rect x={-200} y={-700} width={400} height={44} fill="#cbb994" stroke={INK} strokeWidth={4} />
          <text x={0} y={-667} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={22} fill={INK} letterSpacing={2}>AKADEMIE DER BILDENDEN KÜNSTE</text>
          {/* statues on the roofline */}
          {[-480, -320, 320, 480].map((x) => <g key={x} transform={`translate(${x} -640)`}><rect x={-14} y={-70} width={28} height={70} fill="#b8a888" stroke={INK} strokeWidth={3} /><circle cx={0} cy={-84} r={14} fill="#b8a888" stroke={INK} strokeWidth={3} /></g>)}
        </g>
        <Cobbles y={1300} color="#9a8e7a" />
        {/* autumn trees */}
        {[60, 1020].map((x) => <g key={x}><path d={`M ${x} 1400 V 1100`} stroke="#4a3020" strokeWidth={26} /><circle cx={x} cy={1040} r={150} fill="#c88a3a" stroke={INK} strokeWidth={5} /><circle cx={x - 60} cy={1000} r={90} fill="#d8a04a" /></g>)}
        <Walker t={t} t0={a} t1={b} x0={200} x1={520} y0={1720} y1={1560} h0={700} h1={600} seed={1}><Hitler variant="young" look={-0.4} blink={blinkAt(t, 2)} /></Walker>
        {/* the portfolio under his arm */}
        <rect x={lin(t, a, b, 230, 540)} y={lin(t, a, b, 1420, 1300)} width={110} height={80} fill="#3a2a1a" stroke={INK} strokeWidth={4} transform={`rotate(-8 ${lin(t, a, b, 280, 590)} ${lin(t, a, b, 1460, 1340)})`} />
      </Cam>
      {/* falling leaves */}
      {Array.from({ length: 16 }, (_, i) => {
        const k = (t * 0.25 + i / 16) % 1;
        return <ellipse key={i} cx={(i * 211) % W + Math.sin(t * 2 + i) * 60} cy={-40 + k * 1900} rx={12} ry={6} fill={i % 2 ? "#c86a2a" : "#e0a040"} transform={`rotate(${t * 120 + i * 40} ${(i * 211) % W} ${-40 + k * 1900})`} />;
      })}
      <Badge x={260} y={330} k={pop(t, ws(31))} text="وین ۱۹۰۷" bg="#f4f1ea" fg={INK} s={58} rot={-4} />
      <Badge x={820} y={420} k={pop(t, ws(28))} text="۲ بار" s={66} rot={5} />
      <Grade o={0.14} color="150,110,60" />
      <Film t={t} o={0.6} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// S4 «و هر دو بار ردش کردن.» — the examiner and two red stamps
const S4: React.FC = () => {
  const t = useT();
  const a = cut(35), b = cut(41);
  const st1 = lin(t, ws(37) - 0.05, ws(37) + 0.15, 0, 1), st2 = lin(t, ws(39), ws(39) + 0.2, 0, 1);
  return (
    <Stage>
      <rect width={W} height={H} fill="#4a3a2e" />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={i * 190} y={0} width={10} height={1300} fill="#3a2c22" />)}
      <rect x={0} y={1300} width={W} height={620} fill="#3a2616" />
      <Cam z={lerp(t, a, b, 1.05, 1.0) + Math.abs(shake(t, ws(37), 0.3, 0.02)) + Math.abs(shake(t, ws(39), 0.3, 0.02))} cy={900}>
        <At x={260} y={1500} h={820}><Professor stern blink={blinkAt(t, 1)} talk={t > ws(36) && t < ws(40) + 0.4 ? talkAt(t) * 0.7 : 0} wave={t > ws(38) ? 0.3 + Math.sin(t * 9) * 0.1 : 0} /></At>
        <rect x={40} y={1260} width={600} height={60} fill="#6a4426" stroke={INK} strokeWidth={5} />
        <rect x={80} y={1320} width={40} height={300} fill="#5a3a20" stroke={INK} strokeWidth={4} />
        <rect x={560} y={1320} width={40} height={300} fill="#5a3a20" stroke={INK} strokeWidth={4} />
        <Painting x={760} y={560} w={430} kind="street" frame="card" rot={-3} stamp={st1} />
        <Badge x={760} y={340} k={pop(t, a)} text="۱۹۰۷" bg="#f4f1ea" fg={INK} s={44} />
        <Painting x={760} y={1080} w={430} kind="cottage" frame="card" rot={3} k={pop(t, ws(37) + 0.25, 0.4)} stamp={st2} />
        <Badge x={760} y={880} k={pop(t, ws(37) + 0.3)} text="۱۹۰۸" bg="#f4f1ea" fg={INK} s={44} />
      </Cam>
      <Flash t={t} at={ws(37)} d={0.15} color="#ff6a5a" />
      <Flash t={t} at={ws(39)} d={0.15} color="#ff6a5a" />
      <Grade o={0.15} color="150,110,60" />
      <Film t={t} o={0.6} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// S5 «پول نداشت؛» — snowy Vienna night, empty pockets
const S5: React.FC = () => {
  const t = useT();
  const a = cut(41);
  return (
    <Stage>
      <Sky top="#141a2a" bot="#3a4458" id="s5sky" />
      <Cam z={lerp(t, a, a + 1, 1.1, 1.0)} cy={1200}>
        <TownRow y={1300} dark snow />
        <Cobbles y={1300} dark />
        <path d="M 820 1300 V 900" stroke="#1a1a1a" strokeWidth={14} /><circle cx={820} cy={890} r={26} fill="#ffd27a" /><circle cx={820} cy={890} r={120} fill="#ffd27a" opacity={0.12} />
        <At x={540} y={1700} h={900}><Hitler variant="young" mood="tired" look={0.2} blink={blinkAt(t, 4)} /></At>
        {/* turned-out pockets and two coins falling */}
        <path d="M 440 1340 q -20 40 10 60 q 30 -10 20 -60 Z M 640 1340 q 20 40 -10 60 q -30 -10 -20 -60 Z" fill="#d8d0c0" stroke={INK} strokeWidth={4} />
        {[0, 1].map((i) => <circle key={i} cx={460 + i * 160} cy={lin(t, a + 0.1 + i * 0.1, a + 0.6 + i * 0.1, 1400, 1690)} r={14} fill="#b88a3a" stroke={INK} strokeWidth={3} />)}
      </Cam>
      <Snow t={t} n={110} />
      <Grade o={0.2} color="60,80,120" />
      <Vignette o={0.6} />
    </Stage>
  );
};

// S6 «توی خوابگاهِ بی‌خانمان‌ها می‌خوابید و کارت‌پستال نقاشی می‌کرد و می‌فروخت.» — the Männerheim, his postcards
const S6: React.FC = () => {
  const t = useT();
  const a = cut(43);
  const cards = ws(48) - 0.15;
  const sell = ws(52) - 0.1;
  return (
    <Stage>
      <rect width={W} height={H} fill="#5a4c3c" />
      <Cam z={lerp(t, a, cards, 1.0, 1.08)} cy={1000}>
        {/* dormitory: iron bunks, men asleep */}
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${130 + i * 330} 820)`}>
            <path d="M -110 0 V -320 M 110 0 V -320" stroke="#2a2a2a" strokeWidth={10} />
            {[-260, -60].map((y) => <g key={y}><rect x={-110} y={y} width={220} height={26} fill="#6a6a6a" stroke={INK} strokeWidth={4} /><rect x={-104} y={y - 34} width={200} height={34} rx={14} fill="#8a7a6a" stroke={INK} strokeWidth={3} /><circle cx={-80} cy={y - 34} r={20} fill="#d8b090" stroke={INK} strokeWidth={3} /></g>)}
            <Txt x={30} y={-320 - (t * 30 % 60)} s={30} fill="#fff" o={0.5}>z</Txt>
          </g>
        ))}
        <rect x={0} y={880} width={W} height={1040} fill="#6a5440" />
        {/* the table and the lamp */}
        <circle cx={540} cy={1000} r={380} fill="#ffd27a" opacity={0.1} />
        <path d="M 540 0 V 880" stroke="#222" strokeWidth={4} /><path d="M 480 880 h 120 l -30 -50 h -60 z" fill="#2a3a2a" stroke={INK} strokeWidth={4} />
        <At x={540} y={1560} h={760}><Hitler variant="young" look={0.1} blink={blinkAt(t, 5)} wave={0.25 + Math.sin(t * 6) * 0.05} /></At>
        <rect x={140} y={1270} width={800} height={50} fill="#7a5a3a" stroke={INK} strokeWidth={5} />
      </Cam>
      {/* his postcards fan out: the Opera, the Karlskirche, an old Munich lane */}
      <Painting x={240} y={1390} w={300} kind="opera" frame="card" rot={-10} k={pop(t, cards, 0.45)} />
      <Painting x={540} y={1340} w={300} kind="karlskirche" frame="card" rot={2} k={pop(t, cards + 0.2, 0.45)} />
      <Painting x={840} y={1390} w={300} kind="street" frame="card" rot={10} k={pop(t, cards + 0.4, 0.45)} />
      <g opacity={fade(t, sell, sell + 0.2)}>
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(${380 + i * 160} ${lerp(t, sell, sell + 0.4, 560, 680 + i * 20)})`}><circle r={40} fill="#c8a040" stroke={INK} strokeWidth={5} /><Txt x={0} y={14} s={36}>K</Txt></g>)}
      </g>
      <Badge x={540} y={500} k={pop(t, ws(45) - 0.1)} text="خوابگاهِ مردان وین" bg="#f4f1ea" fg={INK} s={46} />
      <Grade o={0.15} color="150,110,60" />
      <Film t={t} o={0.6} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// S7 «بعد جنگِ جهانیِ اول شروع شد؛» — Odeonsplatz, Munich, August 1914: the crowd and the headline
const S7: React.FC = () => {
  const t = useT();
  const a = cut(53), b = cut(59);
  return (
    <Stage>
      <Sky top="#e8d2a0" bot="#f2e4c0" id="s7sky" />
      <Cam z={lerp(t, a, b, 1.0, 1.08)} cy={1200}>
        {/* the Feldherrnhalle loggia */}
        <g transform="translate(540 1100)">
          <rect x={-380} y={-400} width={760} height={400} fill="#d8c8a0" stroke={INK} strokeWidth={6} />
          {[-250, 0, 250].map((x) => <rect key={x} x={x - 90} y={-330} width={180} height={330} rx={90} fill="#5a5048" stroke={INK} strokeWidth={5} />)}
          <path d="M -400 -400 H 400 V -440 H -400 Z" fill="#c8b48a" stroke={INK} strokeWidth={5} />
        </g>
        <Cobbles y={1100} color="#b8a88a" />
        <Crowd y={1340} rows={4} n={8} t={t} cheer={fade(t, a + 0.2, a + 0.6)} />
      </Cam>
      <Paper x={540} y={lerp(t, a, a + 0.5, -600, 640)} s={0.75} rot={lerp(t, a, a + 0.5, -30, -4)} name="Münchner Zeitung" head="KRIEG!" sub="1. August 1914">
        <g transform="translate(-140 30)"><path d="M -80 60 L -20 -40 L 40 60 Z" fill="#6a6058" /><circle cx={0} cy={-60} r={20} fill="#6a6058" /></g>
      </Paper>
      <Badge x={540} y={1150} k={pop(t, ws(55))} text="۱۹۱۴" s={80} />
      <Grade o={0.18} color="150,110,60" />
      <Film t={t} o={0.8} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// S8 «داوطلب شد و یه سربازِ ساده توی ارتشِ آلمان شد.» — the Western Front trench, biplanes overhead
const S8: React.FC = () => {
  const t = useT();
  const a = cut(59), b = cut(69);
  const boomA = ws(63), boomB = ws(67);
  return (
    <Stage>
      <Sky top="#8a8e86" bot="#c8c0a8" id="s8sky" />
      <Clouds t={t} y={300} color="#a8a49a" o={0.7} />
      <Biplane x={lin(t, a, b, -200, 1300)} y={420} s={0.7} t={t} rot={-3} />
      <Biplane x={lin(t, a, b, -500, 1100)} y={560} s={0.5} t={t} rot={-2} />
      <Cam z={lerp(t, a, b, 1.05, 1.0)} cy={1200}>
        {/* no-man's land: craters, splintered trees, wire */}
        <rect x={-100} y={900} width={W + 200} height={1100} fill="#6a5a44" />
        {[[200, 990], [700, 960], [950, 1010]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={110} ry={26} fill="#4a3e30" />)}
        {[150, 820].map((x) => <path key={x} d={`M ${x} 980 L ${x + 6} 760 L ${x - 30} 700 M ${x + 4} 820 L ${x + 50} 780`} stroke="#3a2e22" strokeWidth={14} fill="none" strokeLinecap="round" />)}
        <Wire x0={-40} x1={1120} y={1060} />
        <Boom x={760} y={880} k={lin(t, boomA, boomA + 0.8, 0, 1)} s={0.5} />
        <Boom x={260} y={860} k={lin(t, boomB, boomB + 0.8, 0, 1)} s={0.45} />
        {/* trench wall + sandbags */}
        <Sandbags x={-60} y={1160} n={14} rows={3} color="#a89a72" />
        <rect x={-100} y={1200} width={W + 200} height={800} fill="#5a4a36" />
        {Array.from({ length: 10 }, (_, i) => <rect key={i} x={i * 120} y={1200} width={14} height={500} fill="#4a3a28" />)}
        <At x={190} y={1640} h={620}><GermanSoldier seed={1} blink={blinkAt(t, 3)} /></At>
        <At x={890} y={1640} h={620} flip><GermanSoldier seed={2} blink={blinkAt(t, 6)} /></At>
        <At x={540} y={1700} h={760}><Hitler variant="soldier" look={0.2} blink={blinkAt(t, 1)} /></At>
        {/* duckboards */}
        <rect x={-100} y={1700} width={W + 200} height={60} fill="#7a5a3a" stroke={INK} strokeWidth={4} />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${i * 100} 1700 V 1760`} stroke={INK} strokeWidth={3} />)}
      </Cam>
      <MapCard id="m8" x={40} y={170} w={380} view={[180, 230, 260, 180]} k={pop(t, ws(65) - 0.2, 0.45)} rot={-3} title="جبهه‌ی غرب" hi={{ germany: "#c8b8a0", france: "#b8c8d8", belgium: "#d8c8a8" }}>
        <path d="M 262 230 Q 250 300 262 340 Q 300 380 330 420" stroke="#c4161c" strokeWidth={6} strokeDasharray="12 8" fill="none" />
        <MapPin x={CITY.ypres[0]} y={CITY.ypres[1]} k={pop(t, ws(66))} label="ایپر" s={0.7} />
      </MapCard>
      <Badge x={760} y={300} k={pop(t, ws(60) - 0.1)} text="داوطلب" s={64} rot={4} />
      <Badge x={760} y={440} k={pop(t, ws(67) - 0.1)} text="ارتش آلمان" bg="#4a4e3a" s={52} rot={-3} />
      <Grade o={0.25} color="120,110,90" mode="multiply" />
      <Film t={t} o={0.9} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// S9 «آخرِ جنگ، توی یه حمله‌ی گازِ شیمیایی، چند هفته کور شد.» — yellow-green gas rolls in; then darkness, bandaged eyes
const S9: React.FC = () => {
  const t = useT();
  const a = cut(69);
  const gas = lin(t, ws(73) - 0.3, ws(76), 0, 1);
  const blind = ws(76) - 0.1;
  if (t >= blind) {
    const dark = lin(t, blind, ws(78), 0, 1);
    return (
      <Stage>
        <rect width={W} height={H} fill="#d8d2c4" />
        {/* field hospital: white sheets, iron bed */}
        <rect x={0} y={1180} width={W} height={740} fill="#b8b0a0" />
        <rect x={140} y={1160} width={800} height={80} fill="#f4f1ea" stroke={INK} strokeWidth={5} />
        <path d="M 140 1240 V 1460 M 940 1240 V 1460" stroke="#4a4a4a" strokeWidth={12} />
        <Framed x={540} y={760} w={420} k={pop(t, blind, 0.4)} bg="#c8c0b0" label="پازوالک ۱۹۱۸">
          <Hitler variant="soldier" mood="tired" blink={1} />
        </Framed>
        {/* bandage across the eyes, over the framed face */}
        <g opacity={fade(t, blind + 0.15, blind + 0.35)}>
          <path d="M 340 700 Q 540 660 740 700 L 740 760 Q 540 720 340 760 Z" fill="#f8f6ee" stroke={INK} strokeWidth={4} />
          <path d="M 400 712 L 680 702 M 420 740 L 660 728" stroke="#d8d0c0" strokeWidth={4} />
        </g>
        <Badge x={540} y={1380} k={pop(t, ws(77))} text="چند هفته کور" s={60} />
        {/* the world going dark at the edges */}
        <Vignette o={0.5 + dark * 0.48} inner={Math.round(50 - dark * 40)} />
        <Film t={t} o={0.8} />
      </Stage>
    );
  }
  return (
    <Stage>
      <Sky top="#7a7e70" bot="#b8b49a" id="s9sky" />
      <Cam z={lerp(t, a, blind, 1.0, 1.12)} cy={1300}>
        <rect x={-100} y={900} width={W + 200} height={1100} fill="#5a4a36" />
        <Wire x0={-40} x1={1120} y={1060} />
        <Sandbags x={-60} y={1160} n={14} rows={3} color="#9a8e6a" />
        <rect x={-100} y={1200} width={W + 200} height={800} fill="#4a3c2c" />
        <At x={540} y={1700} h={760}><Hitler variant="soldier" mood={gas > 0.5 ? "tired" : "neutral"} look={-0.6} blink={blinkAt(t, 1)} /></At>
        <At x={210} y={1660} h={620}><GermanSoldier seed={3} look={-0.6} blink={blinkAt(t, 2)} /></At>
        {/* gas shells bursting */}
        {[ws(72), ws(74)].map((at, i) => <circle key={i} cx={240 + i * 500} cy={940} r={lin(t, at, at + 0.4, 0, 110)} fill="#c8d06a" opacity={1 - lin(t, at, at + 0.9, 0, 1)} />)}
      </Cam>
      {/* the gas cloud rolling in from the left, with the wind */}
      {Array.from({ length: 14 }, (_, i) => {
        const x = -500 + gas * 1300 + (i % 7) * 120 - 200 + Math.sin(t * 1.5 + i) * 30;
        return <circle key={i} cx={x} cy={1000 + Math.floor(i / 7) * 420 + Math.sin(i * 2) * 80} r={260} fill={i % 2 ? "#c8cc5a" : "#a8b84a"} opacity={0.45 * gas} />;
      })}
      <Badge x={540} y={330} k={pop(t, ws(74) - 0.1)} text="گاز خردل" bg="#8a8a1a" s={60} />
      <Badge x={820} y={470} k={pop(t, ws(69) - 0.05)} text="۱۹۱۸" bg="#f4f1ea" fg={INK} s={48} />
      <Grade o={0.25 + 0.2 * gas} color="140,150,60" />
      <Film t={t} o={0.9} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// S10 «وقتی آلمان شکست خورد، هیتلر یه حزبِ کوچیک پیدا کرد و فهمید یه استعدادِ عجیب داره:» — 1918 defeat, the Munich beer cellar
const S10: React.FC = () => {
  const t = useT();
  const a = cut(80), b = cut(96);
  const cellar = ws(84) - 0.15;
  if (t < cellar) {
    return (
      <Stage>
        <Sky top="#4a4a50" bot="#8a8478" id="s10sky" />
        <rect x={0} y={1200} width={W} height={720} fill="#4a4038" />
        <Paper x={540} y={lerp(t, a, a + 0.4, -500, 880)} s={0.9} rot={lerp(t, a, a + 0.4, 20, 3)} name="Berliner Tageblatt" head="WAFFEN-" sub="STILLSTAND · 11. Nov. 1918" />
        <Badge x={540} y={1450} k={pop(t, ws(82))} text="آلمان شکست خورد" bg="#1a1a1a" s={58} />
        <Rain t={t} />
        <Grade o={0.3} color="80,80,90" />
        <Film t={t} o={0.9} />
        <Vignette o={0.6} />
      </Stage>
    );
  }
  const up = ws(91) - 0.1;
  return (
    <Stage>
      <rect width={W} height={H} fill="#3a2a1e" />
      {/* vaulted cellar */}
      {[0, 1, 2].map((i) => <path key={i} d={`M ${-100 + i * 430} 1100 V 500 Q ${115 + i * 430} 250 ${330 + i * 430} 500 V 1100`} fill="#5a4230" stroke={INK} strokeWidth={6} />)}
      <rect x={0} y={1100} width={W} height={820} fill="#2e2016" />
      <circle cx={540} cy={800} r={500} fill="#ffcf7a" opacity={0.08 + 0.12 * fade(t, up, up + 0.5)} />
      <Cam z={lerp(t, cellar, b, 1.0, 1.1)} cy={1100}>
        {/* the banner of the little party (DAP), plain lettering */}
        <rect x={340} y={560} width={400} height={110} fill="#7a1a14" stroke={INK} strokeWidth={5} />
        <Latin x={540} y={636} s={64} fill="#f4f1ea" serif ls={6}>D.A.P.</Latin>
        <Crowd y={1300} rows={2} n={6} s={0.95} t={t} dark />
        {/* the tables and steins */}
        <rect x={60} y={1400} width={960} height={40} fill="#6a4426" stroke={INK} strokeWidth={5} />
        {[160, 330, 760, 920].map((x) => <g key={x} transform={`translate(${x} 1400)`}><rect x={-24} y={-70} width={48} height={70} rx={6} fill="#d8c8a0" stroke={INK} strokeWidth={4} /><path d="M 24 -56 q 22 0 22 20 q 0 20 -22 20" stroke={INK} strokeWidth={5} fill="none" /><ellipse cx={0} cy={-72} rx={26} ry={8} fill="#fff8e8" /></g>)}
        <At x={540} y={lerp(t, up, up + 0.4, 1560, 1440)} h={lerp(t, up, up + 0.4, 640, 760)}><Hitler variant="speaker" mood={t > up ? "angry" : "neutral"} talk={t > up ? talkAt(t) : 0} wave={t > up ? 0.55 + Math.sin(t * 6) * 0.15 : 0} fist={1} blink={blinkAt(t, 2)} /></At>
      </Cam>
      <Badge x={260} y={330} k={pop(t, ws(86) - 0.1)} text="مونیخ ۱۹۱۹" bg="#f4f1ea" fg={INK} s={50} rot={-4} />
      <Badge x={780} y={460} k={pop(t, ws(87))} text="۵۵ عضو" s={56} rot={4} />
      <Grade o={0.18} color="150,100,50" />
      <Film t={t} o={0.7} />
      <Vignette o={0.6} />
    </Stage>
  );
};
const Rain: React.FC<{ t: number }> = ({ t }) => (
  <g stroke="#c8d0d8" strokeWidth={3} opacity={0.5}>{Array.from({ length: 60 }, (_, i) => {
    const y = ((i * 337 + t * 1400) % (H + 200)) - 100;
    const x = (i * 211) % W;
    return <path key={i} d={`M ${x} ${y} l -12 50`} />;
  })}</g>
);

// S11 «سخنرانی.» — the orator: fist up, sound rings, the hall roars
const S11: React.FC = () => {
  const t = useT();
  const a = cut(96);
  return (
    <Stage>
      <Sky top="#1a0e0a" bot="#5a2a1a" id="s11sky" />
      {[0, 1, 2, 3].map((i) => {
        const k = ((t - a) * 1.6 + i / 4) % 1;
        return <circle key={i} cx={540} cy={640} r={120 + k * 700} fill="none" stroke="#ffcf7a" strokeWidth={8} opacity={(1 - k) * 0.6} />;
      })}
      <circle cx={540} cy={700} r={460} fill="#ffcf7a" opacity={0.12} />
      <Cam z={lerp(t, a, a + 0.9, 1.25, 1.0)} cy={700}>
        <At x={540} y={1460} h={1300}><Hitler variant="speaker" mood="angry" talk={talkAt(t)} wave={0.72 + Math.sin(t * 9) * 0.1} fist={1} blink={0} /></At>
        {/* lectern */}
        <path d="M 340 1180 H 740 L 700 1520 H 380 Z" fill="#5a3a20" stroke={INK} strokeWidth={6} />
        <rect x={320} y={1160} width={440} height={40} fill="#6a4426" stroke={INK} strokeWidth={5} />
      </Cam>
      <Crowd y={1600} rows={2} n={7} s={1.1} t={t} cheer={1} dark />
      <Flash t={t} at={a} d={0.2} color="#ffcf7a" />
      <Film t={t} o={0.7} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// S12 «سالِ ۱۹۲۳، خواست با زور قدرت رو بگیره؛» — the Beer Hall Putsch: a shot at the ceiling, the march
const S12: React.FC = () => {
  const t = useT();
  const a = cut(97), b = cut(111);
  const shot = ws(98);
  const march = ws(105) - 0.1;
  if (t < march) {
    return (
      <Stage>
        <rect width={W} height={H} fill="#3a2618" />
        {Array.from({ length: 5 }, (_, i) => <g key={i}><path d={`M ${i * 260 - 20} 0 V 900`} stroke="#2a1a10" strokeWidth={30} /><circle cx={i * 260 + 110} cy={260} r={40} fill="#ffd27a" opacity={0.8} /><circle cx={i * 260 + 110} cy={260} r={130} fill="#ffd27a" opacity={0.1} /></g>)}
        <Cam z={lerp(t, a, march, 1.0, 1.12) + Math.abs(shake(t, shot, 0.4, 0.03))} cy={900}>
          <Crowd y={1500} rows={3} n={8} t={t} cheer={0} />
          <At x={540} y={1300} h={980}><Hitler variant="speaker" mood="angry" wave={0.95} fist={1} talk={t > shot + 0.3 ? talkAt(t) : 0} blink={blinkAt(t, 4)} /></At>
          {/* pistol pointed at the ceiling */}
          <g transform="translate(400 420) rotate(-70)"><rect x={0} y={-10} width={70} height={22} fill="#222" stroke={INK} strokeWidth={3} /><rect x={0} y={8} width={22} height={40} fill="#222" stroke={INK} strokeWidth={3} /></g>
          {t > shot && t < shot + 0.25 && <circle cx={420} cy={330} r={50 + (t - shot) * 200} fill="#ffe08a" opacity={1 - (t - shot) * 4} />}
        </Cam>
        <Flash t={t} at={shot} d={0.18} />
        <Badge x={540} y={330} k={pop(t, ws(98) - 0.15)} text="مونیخ ۱۹۲۳" s={66} />
        <Grade o={0.2} color="150,100,50" />
        <Film t={t} o={0.8} />
        <Vignette o={0.6} />
      </Stage>
    );
  }
  return (
    <Stage>
      <Sky top="#b8b4aa" bot="#dcd6c8" id="s12sky" />
      <Cam z={lerp(t, march, b, 1.0, 1.06)} cy={1200}>
        <g transform="translate(540 1050)">
          <rect x={-380} y={-400} width={760} height={400} fill="#cfc0a0" stroke={INK} strokeWidth={6} />
          {[-250, 0, 250].map((x) => <rect key={x} x={x - 90} y={-330} width={180} height={330} rx={90} fill="#5a5048" stroke={INK} strokeWidth={5} />)}
        </g>
        <Cobbles y={1050} color="#a89a86" />
        {/* the column marching right, flags furled (no emblems) */}
        {Array.from({ length: 9 }, (_, i) => {
          const x = lin(t, march, b, -300, 400) + i * 150 - (i % 3) * 30;
          return (
            <g key={i}>
              {i % 4 === 0 && <g><path d={`M ${x + 30} ${1500 - 160 * 0.95} V ${1500 - 760}`} stroke="#4a3020" strokeWidth={8} /><path d={`M ${x + 30} ${1500 - 760} h 120 v 80 h -120`} fill="#9a1a14" stroke={INK} strokeWidth={4} /></g>}
              <Walker t={t} t0={march} t1={b} x0={x} x1={x} y0={1520 + (i % 3) * 60} y1={1520 + (i % 3) * 60} h0={520} h1={520} seed={i}>{i === 4 ? <Hitler variant="speaker" look={0.6} blink={blinkAt(t, 1)} /> : <GermanSoldier seed={i} rifle={i % 2 === 0} />}</Walker>
            </g>
          );
        })}
      </Cam>
      <Badge x={540} y={330} k={pop(t, ws(107) - 0.1)} text="کودتای آبجوفروشی" s={58} />
      <Grade o={0.22} color="120,110,100" />
      <Film t={t} o={0.9} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// S13 «شکست خورد و رفت زندان.» — police volley, then the cell bars slam down (Landsberg)
const S13: React.FC = () => {
  const t = useT();
  const a = cut(111), b = cut(116);
  const bars = ws(114) - 0.1;
  return (
    <Stage>
      <rect width={W} height={H} fill="#6a6258" />
      <rect x={0} y={1300} width={W} height={620} fill="#4a443c" />
      <Cam z={lerp(t, a, b, 1.1, 1.0)} cy={1000}>
        <rect x={340} y={400} width={400} height={300} fill="#8a9aa8" stroke={INK} strokeWidth={6} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${400 + i * 90} 400 V 700`} stroke="#2a2a2a" strokeWidth={12} />)}
        <path d="M 360 700 L 160 1500 L 920 1500 L 720 700 Z" fill="#fff4d0" opacity={0.1} />
        <At x={540} y={1560} h={900}><Hitler variant="speaker" mood="tired" look={-0.3} blink={blinkAt(t, 2)} /></At>
      </Cam>
      {/* police volley flashes at the start */}
      {t < bars && [0, 1, 2].map((i) => { const at = a + i * 0.14; return t > at && t < at + 0.1 ? <circle key={i} cx={100 + i * 440} cy={300 + i * 80} r={80} fill="#ffe08a" opacity={0.8} /> : null; })}
      {/* the bars */}
      <g transform={`translate(0 ${lerp(t, bars, bars + 0.25, -1950, 0)})`}>
        {Array.from({ length: 8 }, (_, i) => <rect key={i} x={40 + i * 140} y={-40} width={34} height={2000} fill="#2a2a2e" stroke={INK} strokeWidth={4} />)}
        <rect x={0} y={760} width={W} height={40} fill="#2a2a2e" stroke={INK} strokeWidth={4} />
      </g>
      <Flash t={t} at={bars + 0.25} d={0.15} />
      <MapCard id="m13" x={620} y={150} w={400} view={[330, 300, 170, 130]} k={pop(t, ws(115) - 0.2, 0.4)} rot={3} title="زندان لندسبرگ" hi={{ germany: "#e2d0b0" }}>
        <MapPin x={CITY.landsberg[0]} y={CITY.landsberg[1]} k={pop(t, ws(115))} label="لندسبرگ" s={0.5} />
        <MapPin x={CITY.munich[0]} y={CITY.munich[1]} k={1} label="مونیخ" s={0.4} color="#3a5a8a" side="right" />
      </MapCard>
      <Grade o={0.25} color="100,100,110" />
      <Film t={t} o={0.9} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// S14 «توی زندان، کتابِ «نبردِ من» رو نوشت.» — the cell, the typewriter, the book
const S14: React.FC = () => {
  const t = useT();
  const a = cut(116), b = cut(123);
  const bk = ws(119) - 0.1;
  return (
    <Stage>
      <rect width={W} height={H} fill="#8a8070" />
      <rect x={0} y={1350} width={W} height={570} fill="#5a5248" />
      {/* the barred window and its light */}
      <rect x={640} y={260} width={260} height={220} fill="#d8e4ee" stroke={INK} strokeWidth={6} />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${700 + i * 70} 260 V 480`} stroke="#2a2a2a" strokeWidth={10} />)}
      <path d="M 640 480 L 200 1350 L 700 1350 L 900 480 Z" fill="#fff4d0" opacity={0.12} />
      <Cam z={lerp(t, a, b, 1.0, 1.08)} cy={1200}>
        <At x={360} y={1560} h={860}><Hitler variant="speaker" look={0.6} blink={blinkAt(t, 3)} talk={talkAt(t) * 0.5} /></At>
        <rect x={160} y={1320} width={760} height={46} fill="#6a4426" stroke={INK} strokeWidth={5} />
        <path d="M 200 1366 V 1700 M 880 1366 V 1700" stroke="#4a2e18" strokeWidth={22} />
        <Typewriter x={640} y={1300} s={0.7} t={t} page={lin(t, a, b, 0.1, 1)} />
        {/* the stack of typed pages */}
        {Array.from({ length: Math.floor(lin(t, a, b, 1, 8)) }, (_, i) => <rect key={i} x={260} y={1300 - i * 8} width={160} height={10} fill="#f4efe2" stroke={INK} strokeWidth={2} />)}
      </Cam>
      <Book x={760} y={lerp(t, bk, bk + 0.45, 2300, 780)} s={0.95} rot={lerp(t, bk, bk + 0.45, 20, 5)} />
      <Badge x={760} y={lerp(t, bk, bk + 0.45, 2700, 1180)} k={1} text="«نبرد من»" bg="#5a1a14" s={60} />
      <Badge x={260} y={340} k={pop(t, a + 0.1)} text="۱۹۲۴" bg="#f4f1ea" fg={INK} s={52} />
      <Grade o={0.2} color="150,110,60" />
      <Film t={t} o={0.8} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// S15 «ده سال بعد، بدونِ کودتا، صدراعظمِ آلمان شد.» — 30 January 1933: the torchlight parade at the Brandenburg Gate
const S15: React.FC = () => {
  const t = useT();
  const a = cut(123), b = cut(131);
  return (
    <Stage>
      <Sky top="#080a18" bot="#2a2030" id="s15sky" />
      <Cam z={lerp(t, a, b, 1.15, 1.0)} cy={1100}>
        <Brandenburg x={540} y={1250} s={1.25} night />
        <rect x={-100} y={1250} width={W + 200} height={700} fill="#1a1618" />
        {/* the torch column marching right */}
        {Array.from({ length: 3 }, (_, r) => Array.from({ length: 12 }, (_, i) => {
          const x = ((i * 110 + (t - a) * 160 + r * 40) % 1400) - 160;
          const y = 1330 + r * 120;
          const s = 0.7 + r * 0.18;
          return (
            <g key={`${r}${i}`} transform={`translate(${x} ${y + Math.abs(Math.sin(t * 7 + i)) * -6}) scale(${s})`}>
              <circle cx={30} cy={-150} r={44} fill="#ff9a3a" opacity={0.25} />
              <path d={`M 30 -130 q ${-10 + Math.sin(t * 9 + i) * 4} -20 0 -44 q 10 24 0 44`} fill="#ffcf4a" />
              <path d="M 30 -120 L 20 -40" stroke="#5a3a20" strokeWidth={6} />
              <path d="M -30 60 Q -30 -40 0 -44 Q 30 -40 30 60 Z" fill="#14120e" />
              <circle cx={0} cy={-70} r={24} fill="#14120e" />
            </g>
          );
        }))}
      </Cam>
      <Framed x={790} y={560} w={270} k={pop(t, ws(128) - 0.15, 0.45)} rot={4} label="صدراعظم"><Hitler variant="leader" mood="smug" blink={blinkAt(t, 1)} /></Framed>
      <Badge x={270} y={360} k={pop(t, ws(123))} text="۱۹۳۳" s={80} rot={-4} />
      <Badge x={270} y={520} k={pop(t, ws(126))} text="بدون کودتا" bg="#f4f1ea" fg={INK} s={46} rot={-4} />
      <Grade o={0.12} color="200,120,60" mode="soft-light" />
      <Film t={t} o={0.6} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// S16 «فقط چند ماه بعد، همه‌ی حزب‌ها رو ممنوع کرد و شد دیکتاتورِ مطلق.» — party posters stamped VERBOTEN; the rally
const S16: React.FC = () => {
  const t = useT();
  const a = cut(131), b = cut(144);
  const ban = ws(138) - 0.1;
  const rally = ws(140) - 0.1;
  if (t < rally) {
    const parties: [string, string][] = [["SPD", "#c4161c"], ["KPD", "#8a1010"], ["ZENTRUM", "#2a2a2a"], ["DNVP", "#3a5a8a"], ["DDP", "#c89a2a"], ["BVP", "#4a7ab0"]];
    return (
      <Stage>
        <rect width={W} height={H} fill="#8a7a62" />
        {Array.from({ length: 20 }, (_, i) => <rect key={i} x={(i % 5) * 220} y={Math.floor(i / 5) * 500} width={216} height={30} fill="#7a6a54" />)}
        <Cam z={lerp(t, a, rally, 1.0, 1.08)} cy={1000}>
          {parties.map(([n, c], i) => {
            const x = 220 + (i % 3) * 320, y = 560 + Math.floor(i / 3) * 620;
            const st = lin(t, ban + i * 0.08, ban + i * 0.08 + 0.15, 0, 1);
            return (
              <g key={n} transform={`translate(${x} ${y}) rotate(${(i % 2 ? 3 : -3)})`}>
                <rect x={-140} y={-220} width={280} height={420} fill="#efe6cc" stroke={INK} strokeWidth={5} />
                <rect x={-120} y={-200} width={240} height={180} fill={c} />
                <Latin x={0} y={-90} s={n.length > 4 ? 46 : 70} fill="#fff" serif>{n}</Latin>
                {Array.from({ length: 5 }, (_, k) => <rect key={k} x={-110} y={10 + k * 30} width={220 - (k % 2) * 40} height={10} fill="#8a826e" />)}
                {st > 0 && (
                  <g transform={`rotate(-18) scale(${1 + (1 - st) * 1.5})`} opacity={st}>
                    <rect x={-150} y={-50} width={300} height={96} rx={10} fill="none" stroke="#c4161c" strokeWidth={10} />
                    <Latin x={0} y={20} s={52} fill="#c4161c">VERBOTEN</Latin>
                  </g>
                )}
              </g>
            );
          })}
        </Cam>
        <Badge x={540} y={330} k={pop(t, ws(135) - 0.1)} text="همه‌ی حزب‌ها" s={60} bg="#1a1a1a" />
        <Badge x={540} y={1560} k={pop(t, ws(138))} text="ممنوع" s={90} rot={-4} />
        <Grade o={0.15} color="150,110,60" />
        <Film t={t} o={0.6} />
        <Vignette o={0.5} />
      </Stage>
    );
  }
  return (
    <Stage>
      <Sky top="#6a7a92" bot="#c8c0b0" id="s16sky" />
      <Cam z={lerp(t, rally, b, 1.2, 1.0)} cy={800}>
        {/* tall plain red banners on the tribune (no emblems) */}
        {[100, 300, 780, 980].map((x) => (
          <g key={x}>
            <rect x={x - 60} y={140} width={120} height={900} fill="#a8161a" stroke={INK} strokeWidth={5} />
            <path d={`M ${x - 60} ${1040} l 30 40 l 30 -40 l 30 40 l 30 -40`} fill="#a8161a" stroke={INK} strokeWidth={4} />
            <rect x={x - 50} y={150} width={14} height={880} fill="#f4f1ea" opacity={0.85} />
            <rect x={x + 36} y={150} width={14} height={880} fill="#1a1a1a" opacity={0.85} />
          </g>
        ))}
        <rect x={180} y={960} width={720} height={340} fill="#d8ccb0" stroke={INK} strokeWidth={6} />
        {Array.from({ length: 5 }, (_, i) => <rect key={i} x={220 + i * 140} y={1000} width={60} height={300} fill="#c8bca0" stroke={INK} strokeWidth={3} />)}
        <At x={540} y={1040} h={640}><Hitler variant="leader" mood="angry" talk={talkAt(t)} wave={0.6 + Math.sin(t * 7) * 0.15} fist={1} cap blink={blinkAt(t, 2)} /></At>
        <rect x={400} y={900} width={280} height={120} fill="#8a1a14" stroke={INK} strokeWidth={5} />
      </Cam>
      <Crowd y={1440} rows={5} n={10} s={0.8} t={t} cheer={1} />
      <Badge x={540} y={330} k={pop(t, ws(142) - 0.1)} text="دیکتاتور مطلق" s={66} />
      <Grade o={0.12} color="150,110,60" />
      <Film t={t} o={0.5} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// S17 «سالِ ۱۹۳۹، به لهستان حمله کرد؛» — map of the invasion in the top half, Panzers and Stukas below
const S17: React.FC = () => {
  const t = useT();
  const a = cut(144), b = cut(156);
  const go = ws(152) - 0.1;
  const [wx, wy] = CITY.warsaw;
  return (
    <Stage>
      <Sky top="#7aa0c4" bot="#e8dcc0" id="s17sky" />
      <Stuka x={lin(t, a, b, -400, 1400)} y={lin(t, a, b, 820, 1100)} rot={18} s={0.55} t={t} />
      <Stuka x={lin(t, a, b, -800, 1100)} y={lin(t, a, b, 760, 1000)} rot={16} s={0.42} t={t} />
      {/* Polish autumn fields */}
      <rect x={0} y={1300} width={W} height={620} fill="#c8a85a" />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M -100 ${1330 + i * 70} H ${W + 100}`} stroke="#b8984a" strokeWidth={8} />)}
      <Panzer x={lin(t, a, b, -350, 900)} y={1500} s={0.62} t={t} num="611" />
      <Panzer x={lin(t, a, b, -950, 300)} y={1680} s={0.78} t={t} num="612" fire={lin(t, ws(154), ws(154) + 0.35, 0, 1)} />
      <Boom x={980} y={1360} k={lin(t, ws(154) + 0.25, ws(154) + 1.1, 0, 1)} s={0.4} />
      <MapCard id="m17" x={70} y={170} w={940} view={[330, 170, 370, 230]} k={pop(t, a + 0.05, 0.45)} title="۱ سپتامبر ۱۹۳۹"
        hi={{ germany: "#9a9488", poland: t > go ? "#e8a890" : "#e6d8b4", czech: "#b8b0a0", austria: "#9a9488" }}>
        <MapArrow pts={[[470, 250], [530, 255], [562, 262]]} k={lin(t, go, go + 0.8, 0, 1)} w={7} />
        <MapArrow pts={[[580, 205], [580, 240], [573, 258]]} k={lin(t, go + 0.1, go + 0.9, 0, 1)} w={7} />
        <MapArrow pts={[[520, 330], [550, 295], [568, 270]]} k={lin(t, go + 0.2, go + 1.0, 0, 1)} w={7} />
        <MapPin x={wx} y={wy} k={pop(t, ws(153))} label="ورشو" s={0.55} side="right" />
        <MapPin x={CITY.berlin[0]} y={CITY.berlin[1]} k={1} label="برلین" s={0.5} color="#2a2a2a" side="left" />
      </MapCard>
      <Grade o={0.12} color="150,110,60" />
      <Film t={t} o={0.5} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// S18 «و جنگِ جهانیِ دوم شروع شد.» — the whole of Europe catches fire
const S18: React.FC = () => {
  const t = useT();
  const a = cut(156), b = cut(162);
  const r = lin(t, a, b, 0, 1);
  const hot = (k: number) => (r > k ? "#c4362a" : undefined);
  return (
    <Stage>
      <rect width={W} height={H} fill="#1a0e0a" />
      <Cam z={lerp(t, a, b, 1.0, 1.15) + Math.abs(shake(t, ws(159), 0.4, 0.02))} cy={960}>
        <svg x={-120} y={560} width={1320} height={927} viewBox="0 0 1080 759">
          <EuropeMapDark hi={{ germany: "#7a1a14", poland: hot(0.05) ?? "#5a4a3a", france: hot(0.4) ?? "#5a4a3a", uk: hot(0.5) ?? "#5a4a3a", norway: hot(0.6) ?? "#5a4a3a", russia: hot(0.75) ?? "#5a4a3a", belgium: hot(0.35) ?? "#5a4a3a", netherlands: hot(0.35) ?? "#5a4a3a", ukraine: hot(0.75) ?? "#5a4a3a", belarus: hot(0.7) ?? "#5a4a3a", greece: hot(0.65) ?? "#5a4a3a", serbia: hot(0.6) ?? "#5a4a3a", italy: "#6a2a1a", libya: hot(0.8) ?? "#5a4a3a" }} />
          {[[575, 265, 0.05], [250, 356, 0.4], [180, 300, 0.5], [450, 100, 0.6], [860, 170, 0.75], [600, 530, 0.65], [984, 360, 0.8]].map(([x, y, k], i) => <Boom key={i} x={x} y={y} k={lin(r, k, k + 0.3, 0, 1)} s={0.25} />)}
        </svg>
      </Cam>
      <g transform={`translate(540 420) scale(${pop(t, ws(157) - 0.1, 0.45)})`}>
        <rect x={-420} y={-110} width={840} height={180} rx={20} fill="#c4161c" stroke={INK} strokeWidth={8} />
        <Txt x={0} y={30} s={100} fill="#fff">جنگ جهانی دوم</Txt>
      </g>
      <Flash t={t} at={ws(159)} d={0.25} color="#ff8a3a" />
      <Film t={t} o={0.6} />
      <Vignette o={0.6} />
    </Stage>
  );
};
const EuropeMapDark: React.FC<{ hi: Record<string, string> }> = ({ hi }) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={1560} fill="#141820" />
    {Object.entries(EU).map(([k, d]) => <path key={k} d={d} fill={hi[k] ?? "#4a3e34"} stroke="#1a1410" strokeWidth={1.6} />)}
  </g>
);

// S19 «فرانسه رو توی شش هفته گرفت.» — Paris 1940: Panzers roll past the Eiffel Tower; the six-week counter
const S19: React.FC = () => {
  const t = useT();
  const a = cut(162), b = cut(168);
  const wk = Math.min(6, Math.max(1, Math.floor(lin(t, ws(165) - 0.1, ws(167), 1, 6.99))));
  return (
    <Stage>
      <Sky top="#8ab0d0" bot="#efe2c8" id="s19sky" />
      <Clouds t={t} y={420} o={0.7} />
      <Cam z={lerp(t, a, b, 1.08, 1.0)} cy={1200}>
        <Eiffel x={780} y={1300} s={0.95} />
        {/* Haussmann blocks */}
        {[0, 1, 2].map((i) => <g key={i}><rect x={-40 + i * 260} y={1000} width={240} height={300} fill="#e6dcc4" stroke={INK} strokeWidth={5} /><path d={`M ${-40 + i * 260} 1000 l 20 -60 h 200 l 20 60 Z`} fill="#6a7a88" stroke={INK} strokeWidth={5} />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={-20 + i * 260 + (k % 4) * 56} y={1030 + Math.floor(k / 4) * 120} width={30} height={70} fill="#5a6a7a" />)}</g>)}
        <Cobbles y={1300} color="#b0a89a" />
      </Cam>
      <Stuka x={lin(t, a, b, -300, 1300)} y={620} rot={4} s={0.45} t={t} bombs={false} />
      <Panzer x={lin(t, a, b, -400, 1000)} y={1560} s={0.7} t={t} num="134" dustColor="#c8c0b0" />
      <Panzer x={lin(t, a, b, -1050, 350)} y={1760} s={0.85} t={t} num="135" dustColor="#c8c0b0" />
      <MapCard id="m19" x={40} y={170} w={360} view={[160, 220, 320, 260]} k={pop(t, a + 0.05, 0.4)} rot={-3} title="فرانسه" hi={{ germany: "#9a9488", france: t > ws(166) ? "#9a9488" : "#b8c8d8", belgium: "#9a9488", netherlands: "#9a9488" }}>
        <MapArrow pts={[[380, 300], [310, 320], [258, 350]]} k={lin(t, a + 0.2, ws(167), 0, 1)} w={8} />
        <MapPin x={CITY.paris[0]} y={CITY.paris[1]} k={pop(t, ws(162))} label="پاریس" s={0.55} side="left" />
      </MapCard>
      <g transform={`translate(780 330) scale(${pop(t, ws(165) - 0.15)})`}>
        <rect x={-150} y={-120} width={300} height={240} rx={18} fill="#f4f1ea" stroke={INK} strokeWidth={6} />
        <rect x={-150} y={-120} width={300} height={66} rx={18} fill="#c4161c" stroke={INK} strokeWidth={6} />
        <Txt x={0} y={-72} s={38} fill="#fff">هفته</Txt>
        <Txt x={0} y={90} s={140}>{fa(wk)}</Txt>
      </g>
      <Grade o={0.12} color="150,110,60" />
      <Film t={t} o={0.5} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// S20 «همزمان، شش میلیون یهودی رو توی اردوگاه‌های مرگ کشتن.» — night, the train to the camp; restrained and grey
const S20: React.FC = () => {
  const t = useT();
  const a = cut(168), b = cut(177);
  const n = lin(t, ws(169) - 0.1, ws(171) + 0.3, 0, 6000000);
  return (
    <Stage filter="grayscale(0.8)">
      <Sky top="#0a0c10" bot="#2a2e34" id="s20sky" />
      <Cam z={lerp(t, a, b, 1.0, 1.1)} cy={1100}>
        {/* the camp: fence, watchtowers, barracks, chimney smoke */}
        {Array.from({ length: 8 }, (_, i) => <rect key={i} x={80 + i * 130} y={1060} width={110} height={90} fill="#2a2a2e" stroke="#111" strokeWidth={3} />)}
        <rect x={880} y={720} width={60} height={340} fill="#1e1e22" stroke="#111" strokeWidth={4} />
        <Smoke x={910} y={700} t={t} s={0.8} color="#4a4a50" o={0.6} />
        <WatchTower x={160} y={1220} s={0.9} beam={Math.sin(t * 0.8)} />
        <WatchTower x={760} y={1220} s={0.8} beam={Math.sin(t * 0.8 + 2)} />
        {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${-40 + i * 90} 1240 V 1110 q 10 -10 20 -14`} stroke="#3a3a3e" strokeWidth={8} fill="none" />)}
        {[0, 1, 2, 3].map((k) => <path key={k} d={`M -40 ${1130 + k * 28} H ${W + 40}`} stroke="#4a4a50" strokeWidth={3} />)}
        <rect x={-100} y={1240} width={W + 200} height={700} fill="#1a1a1e" />
        <Rails y={1500} />
        <Train x={lin(t, a, b, 900, 1700)} y={1500} s={0.85} t={t} dark wagons={4} />
      </Cam>
      <Counter x={540} y={400} k={pop(t, ws(169) - 0.15)} value={faGroup(n)} label="یهودی" />
      {/* memorial candles along the bottom */}
      {Array.from({ length: 7 }, (_, i) => <Candle key={i} x={120 + i * 140} y={1880} s={0.7} t={t + i} />)}
      <Grade o={0.25} color="60,70,90" />
      <Film t={t} o={0.9} />
      <Vignette o={0.7} />
    </Stage>
  );
};

// S21 «ولی بزرگ‌ترین اشتباهش این بود که به شوروی حمله کرد.» — Barbarossa: the map with the three thrusts, Hitler pointing
const S21: React.FC = () => {
  const t = useT();
  const a = cut(177), b = cut(187);
  const go = ws(184) - 0.15;
  const [mx, my] = CITY.moscow, [lx, ly] = CITY.leningrad, [sx, sy] = CITY.stalingrad;
  return (
    <Stage>
      <rect width={W} height={H} fill="#3a3a32" />
      <rect x={0} y={1300} width={W} height={620} fill="#5a4a36" />
      {/* the war-room table */}
      <MapCard id="m21" x={50} y={200} w={980} view={[400, 20, 640, 440]} k={pop(t, a + 0.05, 0.45)} title="عملیات بارباروسا ۱۹۴۱"
        hi={{ germany: "#8a8478", poland: "#8a8478", russia: t > go ? "#e0b0a0" : "#e6d8b4", ukraine: t > go ? "#e0b0a0" : "#e6d8b4", belarus: t > go ? "#e0b0a0" : "#e6d8b4", latvia: t > go ? "#e0b0a0" : "#e6d8b4", lithuania: t > go ? "#e0b0a0" : "#e6d8b4", estonia: t > go ? "#e0b0a0" : "#e6d8b4", romania: "#b8b0a0", finland: "#b8b0a0" }}>
        <MapArrow pts={[[590, 210], [660, 150], [720, 75]]} k={lin(t, go, go + 1.0, 0, 1)} w={9} />
        <MapArrow pts={[[580, 260], [700, 230], [840, 180]]} k={lin(t, go + 0.15, go + 1.2, 0, 1)} w={9} />
        <MapArrow pts={[[560, 330], [720, 360], [880, 380], [960, 365]]} k={lin(t, go + 0.3, go + 1.4, 0, 1)} w={9} />
        <MapPin x={mx} y={my} k={pop(t, go + 0.5)} label="مسکو" s={0.7} side="right" />
        <MapPin x={lx} y={ly} k={pop(t, go + 0.6)} label="لنینگراد" s={0.6} side="right" />
        <MapPin x={sx} y={sy} k={pop(t, go + 0.7)} label="استالینگراد" s={0.6} side="down" />
      </MapCard>
      <At x={250} y={1900} h={900}><Hitler variant="leader" mood="smug" look={0.7} wave={0.62} fist={0} blink={blinkAt(t, 1)} /></At>
      <Panzer x={lin(t, a, b, -100, 1200)} y={1760} s={0.55} t={t} num="215" />
      <Badge x={820} y={1200} k={pop(t, ws(178) - 0.1)} text="بزرگ‌ترین اشتباه" s={50} rot={4} />
      <Badge x={820} y={1340} k={pop(t, ws(184))} text="۳ میلیون سرباز" bg="#4a4e3a" s={44} rot={-3} />
      <Grade o={0.12} color="150,110,60" />
      <Film t={t} o={0.5} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// S22 «توی زمستونِ استالینگراد، ارتشش برای اولین بار زانو زد.» — blizzard, ruins, T-34s roll in, a German soldier kneels
const S22: React.FC = () => {
  const t = useT();
  const a = cut(187), b = cut(196);
  const kneel = ws(194) - 0.1;
  return (
    <Stage>
      <Sky top="#5a6a80" bot="#c8d4e0" id="s22sky" />
      <Cam z={lerp(t, a, b, 1.0, 1.1)} cy={1300}>
        <Ruins y={1250} color="#6a6a72" snow seed={3} />
        <rect x={-100} y={1250} width={W + 200} height={700} fill="#e8eef4" />
        {Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx={(i * 173) % W} cy={1300 + (i * 61) % 400} rx={120} ry={20} fill="#d0dae4" />)}
        {/* abandoned whitewashed Panzer, stuck */}
        <Panzer x={260} y={1430} s={0.55} t={0} winter dust={false} num="732" />
        <T34 x={lin(t, a, b, -200, 760)} y={1560} s={0.7} t={t} winter riders />
        {Array.from({ length: 4 }, (_, i) => (
          <Walker key={i} t={t} t0={a} t1={b} x0={-200 - i * 150} x1={300 - i * 150 + 200} y0={1800 + (i % 2) * 40} y1={1800 + (i % 2) * 40} h0={440} h1={440} seed={i}><RedSoldier seed={i} cheer={t > kneel} /></Walker>
        ))}
        {/* the German soldier on his knees, hands up */}
        <g transform={`translate(860 ${lerp(t, kneel, kneel + 0.3, 1800, 1860)})`}>
          <At x={0} y={0} h={lerp(t, kneel, kneel + 0.3, 520, 420)}><GermanSoldier seed={5} rifle={t < kneel} blink={1} /></At>
          {t > kneel && <g><path d="M -50 -330 L -80 -440 M 50 -330 L 80 -440" stroke="#6a6e58" strokeWidth={26} strokeLinecap="round" /><circle cx={-80} cy={-446} r={14} fill="#e6c0a0" stroke={INK} strokeWidth={3} /><circle cx={80} cy={-446} r={14} fill="#e6c0a0" stroke={INK} strokeWidth={3} /></g>}
        </g>
      </Cam>
      <Snow t={t} n={180} wind={2} size={1.3} />
      <MapCard id="m22" x={640} y={170} w={380} view={[820, 280, 220, 160]} k={pop(t, ws(189) - 0.2, 0.4)} rot={3} cold={1} title="استالینگراد" hi={{ russia: "#e8eef2", ukraine: "#e8eef2", kazakhstan: "#e8eef2" }}>
        <MapPin x={CITY.stalingrad[0]} y={CITY.stalingrad[1]} k={pop(t, ws(189))} s={0.5} />
      </MapCard>
      <Badge x={260} y={330} k={pop(t, ws(188))} text="-۳۰ درجه" bg="#2a4a7a" s={56} rot={-4} />
      <Badge x={260} y={480} k={pop(t, ws(190))} text="۱۹۴۳" bg="#f4f1ea" fg={INK} s={48} rot={-4} />
      <Grade o={0.3} color="80,110,160" />
      <Film t={t} o={0.6} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// S23 «سالِ ۱۹۴۴، افسرهای خودش یه بمب گذاشتن زیرِ میزش.» — the Wolf's Lair; Stauffenberg slides the briefcase under the table
const S23: React.FC = () => {
  const t = useT();
  const a = cut(196), b = cut(211);
  const place = ws(207) - 0.2;
  const bx = lerp(t, place - 0.5, place + 0.4, 160, 300);
  return (
    <Stage>
      <rect width={W} height={H} fill="#6a6250" />
      {/* the wooden conference barrack: windows open on the forest */}
      {[0, 1, 2].map((i) => <g key={i}><rect x={80 + i * 340} y={300} width={240} height={300} fill="#5a7a4a" stroke={INK} strokeWidth={6} /><path d={`M ${200 + i * 340} 300 V 600 M ${80 + i * 340} 450 H ${320 + i * 340}`} stroke={INK} strokeWidth={6} />{[0, 1, 2].map((k) => <path key={k} d={`M ${100 + i * 340 + k * 80} 600 l 30 -200 l 30 200`} fill="#2e4a26" />)}</g>)}
      <rect x={0} y={1320} width={W} height={600} fill="#4a3a28" />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M 0 ${1340 + i * 64} H ${W}`} stroke="#3a2c1c" strokeWidth={4} />)}
      <Cam z={lerp(t, a, b, 1.0, 1.12)} cx={300} cy={1400}>
        <At x={800} y={1500} h={760}><Hitler variant="leader" look={-0.8} blink={blinkAt(t, 3)} talk={t < place ? talkAt(t) * 0.6 : 0} /></At>
        <At x={560} y={1480} h={680}><GermanSoldier seed={7} rifle={false} blink={blinkAt(t, 2)} /></At>
        <OakTable x={540} y={1640} s={1} />
        <Briefcase x={bx} y={1640} s={0.75} tick={t > place + 0.4 ? (Math.sin(t * 12) + 1) / 2 : 0} />
        <At x={lerp(t, place + 0.4, b, 150, -260)} y={1640} h={720}><Stauffenberg briefcase={t < place} blink={blinkAt(t, 5)} /></At>
      </Cam>
      <MapCard id="m23" x={40} y={170} w={360} view={[500, 150, 180, 130]} k={pop(t, a + 0.05, 0.4)} rot={-3} title="لانه‌ی گرگ" hi={{ poland: "#d8ccb0", russia: "#c8c0a8", lithuania: "#d8ccb0" }}>
        <MapPin x={CITY.rastenburg[0]} y={CITY.rastenburg[1]} k={pop(t, a + 0.3)} s={0.45} />
      </MapCard>
      <Badge x={760} y={300} k={pop(t, ws(197) - 0.1)} text="۲۰ ژوئیه ۱۹۴۴" s={52} rot={4} />
      <Badge x={760} y={440} k={pop(t, ws(204))} text="سرهنگ اشتاوفنبرگ" bg="#4a4e3a" s={40} rot={-3} />
      {/* the ticking clock */}
      {t > place + 0.4 && <g transform="translate(540 1820)"><rect x={-130} y={-50} width={260} height={90} rx={16} fill="#111" stroke="#ff3a2a" strokeWidth={5} /><Txt x={0} y={22} s={56} fill="#ff3a2a">{`۰۰:${fa(Math.max(0, 9 - Math.floor((t - place - 0.4) * 3)))}`}</Txt></g>}
      <Grade o={0.15} color="150,120,60" />
      <Film t={t} o={0.4} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// S24 «بمب منفجر شد؛» — the barrack blows apart
const S24: React.FC = () => {
  const t = useT();
  // (scene 212..215)
  const at = ws(212) - 0.15;
  const k = lin(t, at, at + 0.9, 0, 1);
  return (
    <Stage>
      <Sky top="#8aa0b0" bot="#d0d8c8" id="s24sky" />
      {/* forest */}
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-40 + i * 140} 1200 l 70 -380 l 70 380 Z`} fill={i % 2 ? "#2e4a26" : "#3a5a30"} stroke={INK} strokeWidth={4} />)}
      <rect x={0} y={1200} width={W} height={720} fill="#5a6a3a" />
      <g transform={`translate(${shake(t, at, 0.8, 24)} ${shake(t + 0.1, at, 0.8, 18)})`}>
        {/* the barrack, roof lifting */}
        <rect x={160} y={1000} width={760} height={260} fill="#8a7a5a" stroke={INK} strokeWidth={6} />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={210 + i * 180} y={1060} width={110} height={110} fill={t > at ? "#ffcf4a" : "#3a4a3a"} stroke={INK} strokeWidth={4} />)}
        <path d={`M 140 ${1000 - k * 300} L 540 ${880 - k * 380} L 940 ${1000 - k * 260} Z`} fill="#4a3a2a" stroke={INK} strokeWidth={6} transform={`rotate(${k * 18} 540 ${900 - k * 300})`} />
        <Fireball x={540} y={1100} k={k} s={2.2} />
        <Boom x={540} y={1100} k={k} s={1.2} />
        {/* debris: planks and papers */}
        {Array.from({ length: 16 }, (_, i) => {
          const ang = (i / 16) * Math.PI * 2;
          const d = k * (500 + (i % 4) * 160);
          return <rect key={i} x={540 + Math.cos(ang) * d} y={1100 + Math.sin(ang) * d * 0.7 + k * k * 400} width={i % 3 ? 60 : 30} height={i % 3 ? 14 : 40} fill={i % 3 ? "#6a4426" : "#f4efe2"} stroke={INK} strokeWidth={3} transform={`rotate(${k * 500 + i * 40} ${540 + Math.cos(ang) * d} ${1100 + Math.sin(ang) * d * 0.7})`} opacity={k > 0 ? 1 : 0} />;
        })}
      </g>
      <Badge x={540} y={360} k={pop(t, at + 0.1)} text="۱۲:۴۲" bg="#111" s={80} />
      <Flash t={t} at={at} d={0.35} />
      <Film t={t} o={0.4} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// S25 «ولی یه پایه‌ی چوبیِ میز، جونش رو نجات داد.» — blueprint replay: the heavy oak support shields him
const S25: React.FC = () => {
  const t = useT();
  const a = cut(214), b = cut(223);
  const leg = ws(216) - 0.1;
  const safe = ws(219) - 0.1;
  const blast = lin(t, a + 0.2, leg + 0.4, 0, 1);
  return (
    <Stage>
      <rect width={W} height={H} fill="#1a3a5a" />
      {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M ${i * 40} 0 V ${H}`} stroke="#2a4a6a" strokeWidth={1.5} />)}
      {Array.from({ length: 50 }, (_, i) => <path key={`h${i}`} d={`M 0 ${i * 40} H ${W}`} stroke="#2a4a6a" strokeWidth={1.5} />)}
      <Cam z={lerp(t, a, b, 1.0, 1.1)} cx={540} cy={1300}>
        <OakTable x={540} y={1500} s={1} blast={blast} />
        <rect x={180} y={1250} width={80} height={250} fill="none" stroke="#ffcc33" strokeWidth={t > leg ? 10 : 0} />
        <Briefcase x={120} y={1500} s={0.75} />
        {/* blast rays: stopped by the leg */}
        {Array.from({ length: 7 }, (_, i) => {
          const ang = -1.2 + i * 0.4;
          const len = 120 + blast * (i >= 2 && i <= 4 ? 80 : 360);
          return <path key={i} d={`M 120 1440 L ${120 + Math.cos(ang) * len} ${1440 + Math.sin(ang) * len}`} stroke="#ff6a3a" strokeWidth={10} strokeLinecap="round" opacity={blast > 0 ? 0.9 : 0} />;
        })}
        <circle cx={120} cy={1440} r={40 + blast * 30} fill="#ff8a3a" opacity={0.6 * (blast > 0 ? 1 : 0)} />
        <At x={820} y={1500} h={760}><Hitler variant="leader" mood="tired" blink={blinkAt(t, 2)} look={-0.5} /></At>
        {t > safe && <circle cx={820} cy={1040} r={260} fill="none" stroke="#4ad46a" strokeWidth={10} strokeDasharray="30 16" />}
      </Cam>
      <g transform={`translate(330 1100) scale(${pop(t, leg)})`}>
        <path d="M 0 0 L -60 120" stroke="#ffcc33" strokeWidth={6} />
        <rect x={-150} y={-70} width={300} height={90} rx={14} fill="#111" stroke="#ffcc33" strokeWidth={5} />
        <Txt x={0} y={-8} s={42} fill="#ffcc33">پایه‌ی بلوطی</Txt>
      </g>
      <Badge x={540} y={360} k={pop(t, safe)} text="زنده موند" bg="#2a8a4a" s={70} />
      <Badge x={540} y={520} k={pop(t, safe + 0.3)} text="۴ نفر کشته شدند" bg="#f4f1ea" fg={INK} s={44} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// S26 «آوریلِ ۱۹۴۵، ارتشِ شوروی رسید به برلین.» — burning Berlin, the Reichstag, T-34s and Katyusha rockets
const S26: React.FC = () => {
  const t = useT();
  const a = cut(223), b = cut(236);
  return (
    <Stage>
      <Sky top="#2a1010" bot="#a84a1a" id="s26sky" />
      {/* katyusha rocket streaks flying right */}
      {Array.from({ length: 8 }, (_, i) => {
        const k = ((t - a) * 0.7 + i / 8) % 1;
        const x = -200 + k * 1600, y = 700 - Math.sin(k * Math.PI) * 360 + i * 20;
        return <g key={i}><path d={`M ${x} ${y} l -160 ${20 - Math.cos(k * Math.PI) * 60}`} stroke="#ffcf7a" strokeWidth={5} opacity={0.6} /><circle cx={x} cy={y} r={7} fill="#fff4c8" /></g>;
      })}
      <Cam z={lerp(t, a, b, 1.08, 1.0)} cy={1300}>
        <Reichstag x={540} y={1180} s={0.95} ruin={1} night />
        <Smoke x={460} y={600} t={t} s={1.2} color="#1a1210" />
        <Flames x={260} y={850} w={200} h={160} t={t} />
        <Flames x={820} y={820} w={220} h={180} t={t + 1} />
        <Ruins y={1300} color="#2a2220" glow seed={7} />
        <rect x={-100} y={1300} width={W + 200} height={700} fill="#3a2e28" />
        <T34 x={lin(t, a, b, -300, 760)} y={1560} s={0.62} t={t} riders />
        <T34 x={lin(t, a, b, -900, 200)} y={1730} s={0.78} t={t} fire={lin(t, ws(233), ws(233) + 0.35, 0, 1)} />
        {Array.from({ length: 3 }, (_, i) => (
          <Walker key={i} t={t} t0={a} t1={b} x0={-100 - i * 180} x1={700 - i * 180} y0={1880} y1={1880} h0={400} h1={400} seed={i}><RedSoldier seed={i + 2} /></Walker>
        ))}
      </Cam>
      <MapCard id="m26" x={620} y={170} w={400} view={[380, 180, 280, 200]} k={pop(t, ws(231) - 0.1, 0.4)} rot={3} title="برلین" hi={{ germany: "#d8c8b0", poland: "#e0b0a0" }}>
        <MapArrow pts={[[640, 230], [540, 250], [460, 258]]} k={lin(t, ws(231), ws(235), 0, 1)} w={8} />
        <MapArrow pts={[[620, 330], [520, 300], [458, 266]]} k={lin(t, ws(231) + 0.2, ws(235) + 0.2, 0, 1)} w={8} />
        <MapPin x={CITY.berlin[0]} y={CITY.berlin[1]} k={pop(t, ws(235))} s={0.55} />
      </MapCard>
      <Badge x={260} y={330} k={pop(t, ws(224) - 0.1)} text="آوریل ۱۹۴۵" s={58} rot={-4} />
      <Badge x={260} y={480} k={pop(t, ws(232))} text="۲٫۵ میلیون سرباز شوروی" bg="#4a1a14" s={36} rot={-4} />
      <Grade o={0.15} color="200,90,40" mode="soft-light" />
      <Film t={t} o={0.5} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// S27 «توی پناهگاهِ زیرزمینیش، با معشوقه‌اش اوا براون ازدواج کرد.» — cutaway down into the Führerbunker; the wedding
const S27: React.FC = () => {
  const t = useT();
  const a = cut(236);
  const down = lerp(t, a, ws(238) + 0.3, 0, 1);
  return (
    <Stage>
      <g transform={`translate(0 ${-down * 900})`}>
        {/* surface: the ruined Chancellery garden under shellfire */}
        <Sky top="#2a1410" bot="#7a3a1a" id="s27sky" h={700} />
        <Ruins y={700} color="#2a2220" glow seed={11} />
        {[0.3, 1.1, 1.9].map((d, i) => <Boom key={i} x={200 + i * 340} y={600} k={lin(t, a + d, a + d + 0.8, 0, 1)} s={0.35} />)}
        {/* earth and concrete layers */}
        <rect x={0} y={700} width={W} height={500} fill="#5a4a38" />
        {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(i * 131) % W} cy={720 + (i * 71) % 460} r={8 + (i % 4) * 4} fill="#4a3a2a" />)}
        <rect x={0} y={1200} width={W} height={1700} fill="#8a8a84" />
        <rect x={0} y={1200} width={W} height={60} fill="#6a6a64" />
        <Latin x={60} y={1250} s={30} fill="#3a3a36" anchor="start">4 m BETON</Latin>
        {/* the bunker room */}
        <rect x={60} y={1300} width={960} height={1500} fill="#b8b4a8" stroke={INK} strokeWidth={8} />
        <path d="M 540 1300 V 1360" stroke={INK} strokeWidth={4} /><circle cx={540} cy={1380} r={20} fill="#fff4c8" /><circle cx={540} cy={1380} r={200} fill="#fff4c8" opacity={0.12} />
        <rect x={60} y={2500} width={960} height={300} fill="#7a6a5a" />
        <At x={400} y={2560} h={900}><Hitler variant="bunker" mood="tired" look={0.6} blink={blinkAt(t, 1)} /></At>
        <At x={680} y={2560} h={820}><EvaBraun dark mood="smile" look={-0.6} blink={blinkAt(t, 4)} /></At>
        <rect x={420} y={2380} width={240} height={30} fill="#5a3a20" stroke={INK} strokeWidth={4} />
        <path d="M 460 2410 V 2560 M 620 2410 V 2560" stroke="#4a2e18" strokeWidth={14} />
        <Candle x={480} y={2380} s={0.7} t={t} />
        <rect x={520} y={2360} width={110} height={20} fill="#f4efe2" stroke={INK} strokeWidth={3} />
      </g>
      <Framed x={270} y={560} w={230} k={pop(t, ws(241) - 0.15, 0.45)} rot={-5} label="اوا براون"><EvaBraun mood="smile" blink={blinkAt(t, 2)} /></Framed>
      <Badge x={800} y={420} k={pop(t, ws(243) - 0.1)} text="۲۹ آوریل ۱۹۴۵" bg="#f4f1ea" fg={INK} s={46} rot={4} />
      <Badge x={800} y={560} k={pop(t, ws(237))} text="۸ متر زیر زمین" bg="#2a2a2a" s={44} rot={-3} />
      <Film t={t} o={0.5} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// S28 «فرداش، هر دوشون خودکشی کردن؛» — the corridor, the closed door, the candle goes out
const S28: React.FC = () => {
  const t = useT();
  const a = cut(245);
  const out = lin(t, ws(248), ws(249) + 0.3, 0, 1);
  return (
    <Stage>
      <rect width={W} height={H} fill="#5a5850" />
      {/* corridor in perspective */}
      <path d="M 0 0 L 360 640 L 720 640 L 1080 0 Z" fill="#6a6860" />
      <path d="M 0 1920 L 360 1240 L 720 1240 L 1080 1920 Z" fill="#3a3832" />
      <path d="M 0 0 L 360 640 L 360 1240 L 0 1920 Z" fill="#7a786e" />
      <path d="M 1080 0 L 720 640 L 720 1240 L 1080 1920 Z" fill="#6a685e" />
      <rect x={360} y={640} width={360} height={600} fill="#2a2a28" />
      {/* the steel door, shut */}
      <rect x={420} y={700} width={240} height={540} fill="#4a4e4a" stroke={INK} strokeWidth={6} />
      <circle cx={630} cy={980} r={12} fill="#aaa" />
      {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={440 + (i % 2) * 200} cy={720 + Math.floor(i / 2) * 240} r={6} fill="#2a2a2a" />)}
      {/* wall clock */}
      <g transform="translate(860 520)">
        <circle r={90} fill="#f4efe2" stroke={INK} strokeWidth={8} />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${Math.cos(i * 0.5236) * 70} ${Math.sin(i * 0.5236) * 70} L ${Math.cos(i * 0.5236) * 80} ${Math.sin(i * 0.5236) * 80}`} stroke={INK} strokeWidth={4} />)}
        <path d="M 0 0 L 0 60" stroke={INK} strokeWidth={8} strokeLinecap="round" />
        <path d={`M 0 0 L ${Math.cos(-0.15 + (t - a) * 0.3) * -30} ${-48}`} stroke={INK} strokeWidth={10} strokeLinecap="round" transform="rotate(195)" />
      </g>
      <Candle x={240} y={1500} s={1.4} t={t} out={out} />
      <rect width={W} height={H} fill="#000" opacity={out * 0.55} />
      <Badge x={540} y={360} k={pop(t, a + 0.05)} text="۳۰ آوریل ۱۹۴۵" s={58} bg="#1a1a1a" />
      <Badge x={540} y={500} k={pop(t, a + 0.3)} text="ساعت ۱۵:۳۰" bg="#f4f1ea" fg={INK} s={44} />
      <Film t={t} o={0.6} />
      <Vignette o={0.7} />
    </Stage>
  );
};

// S29 «و جسدهاشون رو توی حیاط آتیش زدن.» — the Chancellery garden at dusk: the fire by the bunker exit
const S29: React.FC = () => {
  const t = useT();
  const a = cut(250), b = cut(257);
  const fire = fade(t, ws(255) - 0.3, ws(255) + 0.2);
  return (
    <Stage>
      <Sky top="#1a0c0a" bot="#6a2a14" id="s29sky" />
      <Cam z={lerp(t, a, b, 1.0, 1.1)} cy={1300}>
        <Ruins y={1100} color="#1e1816" glow seed={5} />
        <rect x={-100} y={1100} width={W + 200} height={900} fill="#2e2620" />
        {[[200, 1300], [880, 1250], [700, 1600]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={120} ry={30} fill="#1a1410" />)}
        {/* the bunker's emergency exit (the concrete block with the cone tower) */}
        <g transform="translate(300 1250)">
          <rect x={-160} y={-260} width={320} height={260} fill="#7a7870" stroke={INK} strokeWidth={6} />
          <rect x={-60} y={-180} width={120} height={180} fill="#1a1a1a" stroke={INK} strokeWidth={5} />
          <path d="M 180 0 L 200 -360 L 240 -380 L 280 -360 L 300 0 Z" fill="#6a6860" stroke={INK} strokeWidth={6} />
        </g>
        <Flames x={680} y={1460} w={300} h={260 * fire} t={t} o={fire} />
        <Smoke x={680} y={1300} t={t} s={1.1} color="#1a1210" o={0.8 * fire} />
        <circle cx={680} cy={1400} r={420} fill="#ff8a3a" opacity={0.12 * fire} />
        {/* two officers standing in silhouette */}
        {[960, 1040].map((x, i) => <g key={x} opacity={0.95}><At x={x - 60} y={1560 + i * 20} h={460}><GermanSoldier seed={8 + i} rifle={false} blink={1} /></At></g>)}
      </Cam>
      {Array.from({ length: 24 }, (_, i) => {
        const k = (t * 0.5 + i / 24) % 1;
        return <circle key={i} cx={620 + Math.sin(i * 2 + t) * 120} cy={1400 - k * 1000} r={3 + (i % 3)} fill="#ffb03a" opacity={fire * (1 - k)} />;
      })}
      <Film t={t} o={0.7} />
      <Vignette o={0.65} />
    </Stage>
  );
};

// S30 «جنگی که اون شروع کرد، بیشتر از شصت میلیون نفر رو کشت.» — the war graves to the horizon; the counter
const S30: React.FC = () => {
  const t = useT();
  const a = cut(257), b = cut(269);
  const n = lin(t, ws(262) - 0.2, ws(266) + 0.2, 0, 60000000);
  return (
    <Stage>
      <Sky top="#3a3a4a" bot="#c88a6a" id="s30sky" />
      <circle cx={540} cy={1080} r={160} fill="#f4c08a" opacity={0.6} />
      <rect x={0} y={1080} width={W} height={840} fill="#4a5a3a" />
      <Cam z={lerp(t, a, b, 1.15, 1.0)} cy={1200}>
        {Array.from({ length: 9 }, (_, r) => {
          const y = 1100 + r * r * 11 + r * 30;
          const s = 0.25 + r * 0.14;
          const n2 = 22 - r;
          return <g key={r}>{Array.from({ length: n2 }, (_, i) => <Cross key={i} x={540 + (i - (n2 - 1) / 2) * (W / (n2 - 2)) * (0.6 + r * 0.1)} y={y} s={s} />)}</g>;
        })}
      </Cam>
      <Counter x={540} y={420} k={pop(t, ws(262) - 0.3)} value={`${faGroup(n)}+`} label="کشته" s={1.05} />
      <Grade o={0.2} color="100,80,90" />
      <Film t={t} o={0.6} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// S31 «مردی که دانشکده‌ی هنر ردش کرد، تاریخ رو برای همیشه عوض کرد.» — the rejected painting, then the burned map behind it
const S31: React.FC = () => {
  const t = useT();
  const a = cut(269), b = cut(281);
  const st = lin(t, ws(273) - 0.05, ws(273) + 0.15, 0, 1);
  const pull = lerp(t, ws(275) - 0.2, b, 0, 1);
  return (
    <Stage>
      <rect width={W} height={H} fill="#2a2420" />
      {/* the burned Europe behind, revealed as we pull back */}
      <g opacity={pull}>
        <svg x={-260} y={420} width={1600} height={1124} viewBox="0 0 1080 759">
          <EuropeMapDark hi={{ germany: "#7a1a14", poland: "#8a2a1a", russia: "#6a1a10", ukraine: "#7a2014", belarus: "#7a2014", france: "#6a2a1a", uk: "#5a2a1a" }} />
        </svg>
        <Flames x={540} y={1700} w={1100} h={200} t={t} o={0.7} />
      </g>
      <Cam z={lerp(t, a, b, 1.25, 0.75)} cy={900}>
        <rect x={200} y={500} width={680} height={20} fill="#3a2e24" />
        <circle cx={540} cy={600} r={360} fill="#fff4d0" opacity={0.1 * (1 - pull)} />
        <Painting x={540} y={880} w={620} kind="karlskirche" stamp={st} />
        <rect x={380} y={1240} width={320} height={60} fill="#b8862e" stroke={INK} strokeWidth={4} />
        <Latin x={540} y={1280} s={26} fill={INK} serif>A. HITLER · WIEN 1912</Latin>
      </Cam>
      <Framed x={190} y={440} w={200} k={pop(t, ws(269), 0.45)} rot={-6} label="۱۹۰۷"><Hitler variant="young" blink={blinkAt(t, 1)} /></Framed>
      <Framed x={890} y={440} w={200} k={pop(t, ws(275) - 0.1, 0.45)} rot={6} label="۱۹۴۵"><Hitler variant="bunker" mood="tired" blink={blinkAt(t, 3)} /></Framed>
      <path d="M 320 440 Q 540 360 760 440" stroke="#ffcc33" strokeWidth={8} fill="none" strokeDasharray="20 14" opacity={fade(t, ws(275), ws(276))} />
      <Film t={t} o={0.6} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── outro (Instagram): MajaraStory and a follow button — same as the earlier videos
const T0_YT = Math.max(WORDS_YT[280][1] + 0.05, WORDS_YT[281][0] - 0.03);
const SOut: React.FC<{ yt?: boolean }> = ({ yt }) => {
  const t = useT();
  const t0 = yt ? T0_YT : cut(281);
  const press = t > t0 + 2.5 && t < t0 + 2.8;
  const done = t > t0 + 2.65;
  const tapX = lerp(t, t0 + 2.0, t0 + 2.5, 820, 600), tapY = lerp(t, t0 + 2.0, t0 + 2.5, 1560, 1430);
  const rise = (d: number) => lerp(t, t0 + d, t0 + d + 0.45, 120, 0);
  const op = (d: number) => fade(t, t0 + d, t0 + d + 0.3);
  return (
    <Stage>
      <defs>
        <linearGradient id="o7Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b1524" /><stop offset="1" stopColor="#0f0c14" /></linearGradient>
        <linearGradient id="o7Btn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f58529" /><stop offset="0.5" stopColor="#dd2a7b" /><stop offset="1" stopColor="#8134af" /></linearGradient>
        <linearGradient id="o7Fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c0808" stopOpacity="0" /><stop offset="1" stopColor="#0c0808" stopOpacity="1" /></linearGradient>
        <clipPath id="o7Clip"><rect x={0} y={0} width={W} height={1320} /></clipPath>
        <clipPath id="o7Logo"><rect x={-180} y={-180} width={360} height={360} rx={44} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#o7Bg)" />
      <ellipse cx={540} cy={1000} rx={560} ry={380} fill="#2a2136" opacity={lerp(t, t0, t0 + 0.5, 0, 0.7)} />
      {yt ? (
        <g transform={`translate(540 320) scale(${pop(t, t0 + 0.05, 0.45)})`}>
          <rect x={-184} y={-184} width={368} height={368} rx={48} fill="#050505" stroke="#7a1a14" strokeWidth={6} />
          <g clipPath="url(#o7Logo)"><image href={staticFile("brand/raze-logo.png")} x={-180} y={-180} width={360} height={360} /></g>
        </g>
      ) : <g transform={`translate(540 360) scale(${pop(t, t0 + 0.05, 0.45)})`}><MajaraLogo s={0.36} /></g>}
      <text x={540} y={590} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={58} letterSpacing={1} fill="#F4EAD5" opacity={lerp(t, t0 + 0.2, t0 + 0.6, 0, 1)}>{yt ? "Raze.Dastan" : "MajaraStory"}</text>
      <g clipPath="url(#o7Clip)">
        <g opacity={op(0.45)} transform={`translate(0 ${rise(0.45)})`}><At x={225} y={1500} h={840}><Saddam variant="uniform" mood="neutral" blink={blinkAt(t, 1)} /></At></g>
        <g opacity={op(0.7)} transform={`translate(0 ${rise(0.7)})`}><At x={855} y={1500} h={840}><Bashar variant="power" mood="neutral" blink={blinkAt(t, 3)} /></At></g>
        <g opacity={op(0.6)} transform={`translate(0 ${rise(0.6)})`}><At x={540} y={1530} h={880}><Gaddafi variant="old" mood="neutral" blink={blinkAt(t, 2)} /></At></g>
        <rect x={0} y={1180} width={W} height={140} fill="url(#o7Fade)" />
      </g>
      <rect x={0} y={1320} width={W} height={600} fill="#0c0808" />
      <Txt x={540} y={1400} s={42} fill="#d8c8c0" o={lerp(t, t0 + 1.1, t0 + 1.5, 0, 1)}>داستان‌های واقعی تاریخ</Txt>
      <g transform={`translate(540 1500) scale(${pop(t, t0 + 1.4) * (press ? 0.92 : 1)})`}>
        <rect x={-200} y={-48} width={400} height={96} rx={yt ? 20 : 48} fill={done ? "#3a3445" : yt ? "#e01e1e" : "url(#o7Btn)"} />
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
  [0, S1], [12, S2], [28, S3], [35, S4], [41, S5], [43, S6], [53, S7], [59, S8], [69, S9], [80, S10], [96, S11],
  [97, S12], [111, S13], [116, S14], [123, S15], [131, S16], [144, S17], [156, S18], [162, S19], [168, S20],
  [177, S21], [187, S22], [196, S23], [211, S24], [214, S25], [223, S26], [236, S27], [245, S28], [250, S29],
  [257, S30], [269, S31], [281, SOut],
];
const SOutYT: React.FC = () => <SOut yt />;
const sceneTable = (yt: boolean): [number, number, React.FC][] => SCENE_LIST.map(([i, C], k) => {
  const a = yt && i === 281 ? T0_YT : cut(i);
  const nx = k + 1 < SCENE_LIST.length ? SCENE_LIST[k + 1][0] : -1;
  const b = nx < 0 ? (yt ? V07_FRAMES_YT : V07_FRAMES) / FPS + 1 : yt && nx === 281 ? T0_YT : cut(nx);
  return [a, b, yt && i === 281 ? SOutYT : C];
});
const SCENES = sceneTable(false), SCENES_YT = sceneTable(true);
const OUTRO = cut(281);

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
  const top = c === CH[0];
  return (
    <AbsoluteFill style={top ? { justifyContent: "flex-start", alignItems: "center", paddingTop: 225 } : { justifyContent: "flex-end", alignItems: "center", paddingBottom: 300 }}>
      <div style={{ direction: "rtl", fontFamily: FONT_NUM, fontSize: top ? 92 : 58, lineHeight: 1.25, textAlign: "center", padding: "0 120px", whiteSpace: "nowrap", transform: `scale(${pop2})`,
        WebkitTextStroke: "9px #000", paintOrder: "stroke fill", textShadow: "0 5px 0 rgba(0,0,0,0.4)" }}>
        {c.words.map((w, i) => <span key={i} style={{ color: i === c.key ? "#ffcc33" : "#ffffff" }}>{show(w)}{i < c.words.length - 1 ? " " : ""}</span>)}
      </div>
    </AbsoluteFill>
  );
};

export const V07: React.FC<{ withAudio: boolean; version?: "insta" | "youtube" }> = ({ withAudio, version = "insta" }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    {(version === "youtube" ? SCENES_YT : SCENES).map(([a, b, C], i) => <Sequence key={i} from={fr(a)} durationInFrames={fr(b) - fr(a)}><SceneStart.Provider value={fr(a) / FPS}><C /></SceneStart.Provider></Sequence>)}
    <Captions yt={version === "youtube"} />
    {withAudio && <Audio src={staticFile(version === "youtube" ? "vo7/narration-yt.mp3" : "vo7/narration-insta.mp3")} />}
  </AbsoluteFill>
);
