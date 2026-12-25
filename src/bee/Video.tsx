import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import { FONT_EN } from "../fonts";
import { INK, fade, k } from "../guillotine/Mechanism";
import { AUDIO_LEN, WORDS } from "./words";

// "What happens if a honeybee stings you?" — raw English version (no watermark, no ending).
// Macro garden → microscope view of the stinger (shaft + two barbed lancets) → the lancets saw into a skin
// cross-section → the venom sac with its muscles and ganglion → the bee pulls away and tears free → the sac keeps
// pumping → alarm scent → melittin punching holes in cells → histamine, redness and swelling → scrape it out fast →
// days later / allergy warning.

const FPS = 30;
const wn = (i: number) => WORDS[i][0];
const we = (i: number) => WORDS[i][1];
export const BEE_FRAMES = Math.round((AUDIO_LEN + 0.5) * FPS);
const lin = Easing.linear;
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

const S = {
  hook: 0, micro: wn(7), barbs: wn(24), saw: wn(31), sac: wn(43), fly: wn(58), tear: wn(69), pump: wn(91), alarm: wn(110),
  mel: wn(125), hist: wn(140), scrape: wn(152), end: wn(164),
};
const END = AUDIO_LEN + 0.5;

// ── shared UI
const Tag: React.FC<{ sx: number; sy: number; lx: number; ly: number; text: string; a: number; accent?: string }> = ({ sx, sy, lx, ly, text, a, accent = "#ffcc33" }) => {
  if (a <= 0) return null;
  const w = text.length * 25 + 60;
  const bx = Math.max(30, Math.min(1050 - w, lx - w / 2));
  const ex = Math.max(bx + 20, Math.min(bx + w - 20, sx));
  const s = 0.6 + 0.4 * Math.min(1, a * 1.5);
  return (
    <g opacity={Math.min(1, a * 1.4)}>
      <path d={`M ${sx} ${sy} L ${ex} ${ly}`} stroke="#fff" strokeWidth={6} strokeDasharray={`${a * 900} 900`} />
      <path d={`M ${sx} ${sy} L ${ex} ${ly}`} stroke={INK} strokeWidth={2} strokeDasharray={`${a * 900} 900`} />
      <circle cx={sx} cy={sy} r={11} fill={accent} stroke={INK} strokeWidth={4} />
      <g transform={`translate(${bx + w / 2} ${ly}) scale(${s}) translate(${-w / 2} 0)`}>
        <rect x={0} y={-44} width={w} height={84} rx={16} fill="#1a1208" stroke={accent} strokeWidth={4} />
        <text x={w / 2} y={16} textAnchor="middle" fontFamily={FONT_EN} fontSize={46} fill="#fff">{text}</text>
      </g>
    </g>
  );
};
const Badge: React.FC<{ x: number; y: number; text: string; a: number; bg?: string; size?: number; rot?: number }> = ({ x, y, text, a, bg = "#c8302a", size = 64, rot = -3 }) => {
  if (a <= 0) return null;
  const w = text.length * size * 0.5 + 70;
  const s = interpolate(a, [0, 0.6, 1], [0.4, 1.12, 1]);
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`} opacity={Math.min(1, a * 2)}>
      <rect x={-w / 2} y={-size * 0.85} width={w} height={size * 1.55} rx={18} fill={bg} stroke={INK} strokeWidth={6} />
      <text x={0} y={size * 0.3} textAnchor="middle" fontFamily={FONT_EN} fontSize={size} fill="#fff">{text}</text>
    </g>
  );
};
const Mark: React.FC<{ x: number; y: number; ok: boolean; a: number; r?: number }> = ({ x, y, ok, a, r = 46 }) => a <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${interpolate(a, [0, 0.6, 1], [0.3, 1.2, 1]) * (r / 46)})`}>
    <circle r={46} fill={ok ? "#2f9a4a" : "#c8302a"} stroke="#fff" strokeWidth={6} />
    <path d={ok ? "M -20 2 L -6 18 L 22 -16" : "M -16 -16 L 16 16 M 16 -16 L -16 16"} stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none" />
  </g>
);
const Burst: React.FC<{ x: number; y: number; t: number; t0: number; text: string; color?: string }> = ({ x, y, t, t0, text, color = "#ffcc33" }) => {
  const a = t - t0;
  if (a < 0 || a > 0.8) return null;
  const s = interpolate(a, [0, 0.12, 0.8], [0.3, 1.15, 1]), o = 1 - fade(t, t0 + 0.55, t0 + 0.8);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      {Array.from({ length: 12 }, (_, i) => { const r = (i / 12) * Math.PI * 2; return <path key={i} d={`M ${Math.cos(r) * 80} ${Math.sin(r) * 80} L ${Math.cos(r) * 135} ${Math.sin(r) * 135}`} stroke={color} strokeWidth={11} strokeLinecap="round" />; })}
      <text x={0} y={26} textAnchor="middle" fontFamily={FONT_EN} fontSize={78} fill="#fff" stroke={INK} strokeWidth={11} paintOrder="stroke">{text}</text>
    </g>
  );
};
const Title: React.FC<{ text: string; a: number }> = ({ text, a }) => a <= 0 ? null : (
  <g opacity={a}><rect x={540 - text.length * 15 - 40} y={96} width={text.length * 30 + 80} height={74} rx={37} fill="#1a1208" stroke="#ffcc33" strokeWidth={4} />
    <text x={540} y={148} textAnchor="middle" fontFamily={FONT_EN} fontSize={44} fill="#ffcc33">{text}</text></g>
);

// ── the honeybee, side view facing left. Body roughly x -150..190, y -110..70
const Bee: React.FC<{ t: number; curl?: number; flap?: number; torn?: number; dead?: boolean; s?: number }> = ({ t, curl = 0, flap = 1, torn = 0, dead = false, s = 1 }) => {
  const w = flap > 0 ? Math.sin(t * 90) * 26 * flap : 0;
  return (
    <g transform={`scale(${s})`}>
      {/* legs */}
      {[[-60, 40, -90, 96], [-30, 44, -36, 104], [0, 40, 30, 100]].map(([x1, y1, x2, y2], i) => <path key={i} d={`M ${x1} ${y1} Q ${(x1 + x2) / 2 - 10} ${y1 + 40} ${x2} ${y2}`} stroke="#2a1a0e" strokeWidth={7} fill="none" strokeLinecap="round" />)}
      <path d="M 0 40 Q 20 70 30 100" stroke="#c89a2a" strokeWidth={14} strokeLinecap="round" opacity={0.8} />
      {/* abdomen */}
      <g transform={`rotate(${curl * 32} 30 0)`}>
        <clipPath id="abd"><ellipse cx={100} cy={4} rx={96 - torn * 10} ry={64} /></clipPath>
        <ellipse cx={100} cy={4} rx={96 - torn * 10} ry={64} fill="#e8a828" stroke={INK} strokeWidth={6} />
        <g clipPath="url(#abd)">{[40, 82, 124, 166].map((x) => <rect key={x} x={x} y={-80} width={22} height={170} fill="#3a2410" />)}
          <ellipse cx={90} cy={-26} rx={70} ry={18} fill="#fff" opacity={0.25} /></g>
        {torn < 0.5
          ? <path d="M 190 14 L 222 24 L 190 26 Z" fill="#2a1a0e" stroke={INK} strokeWidth={3} />
          : <path d="M 182 0 l 8 8 l -6 6 l 8 8 l -8 6" stroke="#7a2a1a" strokeWidth={6} fill="none" />}
      </g>
      {/* thorax with fuzz */}
      <circle cx={-30} cy={-6} r={58} fill="#9a6a30" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 22 }, (_, i) => { const a = (i / 22) * Math.PI * 2; return <path key={i} d={`M ${-30 + Math.cos(a) * 54} ${-6 + Math.sin(a) * 54} l ${Math.cos(a) * 12} ${Math.sin(a) * 12}`} stroke="#c8963e" strokeWidth={4} strokeLinecap="round" />; })}
      <ellipse cx={-40} cy={-30} rx={30} ry={14} fill="#c8963e" opacity={0.6} />
      {/* head */}
      <ellipse cx={-110} cy={2} rx={42} ry={50} fill="#3a2a1a" stroke={INK} strokeWidth={6} />
      <ellipse cx={-114} cy={-8} rx={20} ry={30} fill="#141008" />
      {dead
        ? <path d="M -126 -20 l 22 22 M -104 -20 l -22 22" stroke="#fff" strokeWidth={6} />
        : <ellipse cx={-120} cy={-20} rx={6} ry={9} fill="#fff" opacity={0.8} />}
      <path d="M -120 -44 Q -132 -90 -150 -100 L -176 -84 M -104 -46 Q -110 -94 -126 -108 L -150 -96" stroke="#2a1a0e" strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M -146 30 q -10 14 -2 24" stroke="#2a1a0e" strokeWidth={6} fill="none" />
      {/* wings */}
      <g transform={`rotate(${-w} -20 -58)`}>
        <path d="M -20 -58 C 20 -150 160 -170 200 -120 C 170 -80 60 -60 -20 -58 Z" fill="#e8f4ff" opacity={0.55} stroke="#5a6a7a" strokeWidth={3} />
        <path d="M -10 -62 C 50 -100 120 -130 190 -122 M 40 -72 L 100 -140 M 90 -84 L 150 -146" stroke="#5a6a7a" strokeWidth={2} fill="none" opacity={0.7} />
      </g>
      <g transform={`rotate(${-w * 0.8} -10 -54)`}>
        <path d="M -10 -54 C 40 -110 140 -110 170 -80 C 140 -56 60 -50 -10 -54 Z" fill="#e8f4ff" opacity={0.45} stroke="#5a6a7a" strokeWidth={3} />
      </g>
    </g>
  );
};

// ── the sting apparatus, local coords: tip at (0, L), shaft top at (0,0); sac etc. above (y<0)
const BarbLine: React.FC<{ x: number; y0: number; y1: number; side: number; n: number; big?: boolean }> = ({ x, y0, y1, side, n, big }) => (
  <g>{Array.from({ length: n }, (_, i) => {
    const y = y0 + ((y1 - y0) * (i + 0.5)) / n, s = big ? 22 : 8;
    return <path key={i} d={`M ${x} ${y} l ${side * s} ${-s * 1.4} l ${-side * s * 0.2} ${s * 1.6} Z`} fill="#3a2410" stroke={INK} strokeWidth={big ? 3 : 1.5} strokeLinejoin="round" />;
  })}</g>
);
const Stinger: React.FC<{ L: number; w: number; phase: number; spread?: number; hi?: string; t: number }> = ({ L, w, phase, spread = 0, hi = "", t }) => {
  const dl = Math.sin(phase) * L * 0.05, dr = -dl;
  const glow = (on: boolean) => on ? { filter: `drop-shadow(0 0 ${8 + 5 * Math.sin(t * 9)}px #ffdd44)` } : undefined;
  return (
    <g>
      {/* shaft (stylet) */}
      <g style={glow(hi === "shaft")}><path d={`M ${-w * 0.55} 0 L ${w * 0.55} 0 L ${w * 0.12} ${L * 0.97} L 0 ${L} L ${-w * 0.12} ${L * 0.97} Z`} fill="#6a4420" stroke={INK} strokeWidth={4} /></g>
      {/* lancets */}
      {[-1, 1].map((sd) => {
        const off = sd < 0 ? dl : dr, x = sd * (w * 0.55 + spread);
        return <g key={sd} transform={`translate(0 ${off})`} style={glow(hi === "lancet")}>
          <path d={`M ${x - sd * w * 0.06} 0 L ${x + sd * w * 0.32} 0 L ${sd * w * 0.1 + sd * spread} ${L * 1.02} Z`} fill="#4a2e14" stroke={INK} strokeWidth={3.5} />
          <BarbLine x={x + sd * w * 0.24 - sd * (x * 0.0)} y0={L * 0.55} y1={L * 0.98} side={sd} n={9} />
        </g>;
      })}
    </g>
  );
};
const Apparatus: React.FC<{ t: number; L: number; pump: number; hi: string; showGut?: boolean }> = ({ t, L, pump, hi, showGut }) => {
  const beat = pump > 0 ? 1 + 0.08 * Math.sin(t * 9) * pump : 1;
  const glow = (on: boolean) => on ? { filter: `drop-shadow(0 0 ${10 + 6 * Math.sin(t * 9)}px #ffdd44)` } : undefined;
  return (
    <g>
      {showGut && <path d="M -20 -330 C -80 -390 -40 -460 30 -470 C 90 -480 110 -420 70 -380" stroke="#d87a6a" strokeWidth={26} fill="none" strokeLinecap="round" />}
      {/* venom gland ducts */}
      <path d="M -10 -250 C -60 -320 -120 -330 -150 -380 M 10 -250 C 60 -320 120 -330 150 -380" stroke="#f0d070" strokeWidth={8} fill="none" />
      {/* muscles: striated plates either side of the shaft base */}
      <g style={glow(hi === "muscle")}>{[-1, 1].map((s) => <g key={s}>
        <path d={`M ${s * 30} -40 C ${s * 110} -60 ${s * 130} -140 ${s * 80} -170 L ${s * 30} -110 Z`} fill="#c8505a" stroke={INK} strokeWidth={4} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${s * (40 + i * 14)} ${-60 - i * 8} L ${s * (60 + i * 14)} ${-130 + i * 10}`} stroke="#8a2a32" strokeWidth={3} />)}
      </g>)}</g>
      {/* venom sac */}
      <g style={glow(hi === "sac")} transform={`translate(0 -210) scale(${beat}) translate(0 210)`}>
        <ellipse cx={0} cy={-210} rx={70} ry={88} fill="#f2e6a0" stroke={INK} strokeWidth={5} opacity={0.95} />
        <ellipse cx={0} cy={-200} rx={52} ry={66} fill="#c8d060" opacity={0.7} />
        <ellipse cx={-22} cy={-244} rx={16} ry={24} fill="#fff" opacity={0.6} />
      </g>
      {/* nerve ganglion */}
      <g style={glow(hi === "nerve")}>
        <circle cx={-56} cy={-40} r={18} fill="#ffe14a" stroke={INK} strokeWidth={4} />
        <path d="M -56 -40 L -20 -10 M -56 -40 L -90 -80 M -56 -40 L -30 -110" stroke="#ffe14a" strokeWidth={5} />
      </g>
      {/* bulb + shaft */}
      <path d="M -36 -40 Q 0 -70 36 -40 L 20 10 H -20 Z" fill="#8a5a2a" stroke={INK} strokeWidth={4} />
      <g transform="translate(0 6)"><Stinger L={L} w={40} phase={t * 8 * pump} t={t} /></g>
      {/* venom drops travelling down */}
      {pump > 0 && Array.from({ length: 6 }, (_, i) => { const ph = (t * 0.9 + i / 6) % 1; return <circle key={i} cx={0} cy={-150 + ph * (L + 150)} r={9} fill="#c8e040" stroke="#5a7a10" strokeWidth={2} opacity={pump * (1 - ph * 0.3)} />; })}
    </g>
  );
};

// ── skin cross-section (screen band from y0 down)
const SkinX: React.FC<{ y0: number; t: number; bulge?: number; red?: number; mast?: number }> = ({ y0, t, bulge = 0, red = 0, mast = 0 }) => {
  const top = (x: number) => y0 - bulge * 160 * Math.exp(-(((x - 540) / 260) ** 2));
  const path = Array.from({ length: 28 }, (_, i) => { const x = -20 + i * 42; return `${i ? "L" : "M"} ${x} ${top(x)}`; }).join(" ");
  const vw = 34 + 30 * mast;
  return (
    <g>
      <path d={`${path} L 1100 1920 L -20 1920 Z`} fill={red > 0 ? `rgb(${232},${150 - 50 * red},${130 - 50 * red})` : "#e8a088"} />
      <path d={`${path} L 1100 ${y0 + 1000} L -20 ${y0 + 1000} Z`} fill="none" />
      {/* epidermis */}
      <path d={`${path} L 1100 ${y0 + 70} L -20 ${y0 + 70} Z`} fill={red > 0 ? `rgb(245,${200 - 60 * red},${170 - 60 * red})` : "#f2c8a8"} stroke={INK} strokeWidth={5} />
      {Array.from({ length: 26 }, (_, i) => <path key={i} d={`M ${i * 44} ${top(i * 44) + 10} v ${50}`} stroke="#d8a080" strokeWidth={2} opacity={0.7} />)}
      {/* fat */}
      {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={30 + i * 68} cy={y0 + 560 + (i % 2) * 40} r={34} fill="#f6dc8a" stroke="#d8b860" strokeWidth={3} />)}
      {/* blood vessel */}
      <path d={`M -20 ${y0 + 330} C 300 ${y0 + 300} 700 ${y0 + 360} 1100 ${y0 + 320}`} stroke="#b8202a" strokeWidth={vw} fill="none" strokeLinecap="round" />
      <path d={`M -20 ${y0 + 330} C 300 ${y0 + 300} 700 ${y0 + 360} 1100 ${y0 + 320}`} stroke="#e8404a" strokeWidth={vw * 0.4} fill="none" strokeDasharray="20 30" strokeDashoffset={-t * 120} />
      {mast > 0 && Array.from({ length: 10 }, (_, i) => { const ph = (t * 0.6 + i / 10) % 1; return <circle key={i} cx={260 + i * 60} cy={y0 + 300 - ph * 160} r={8} fill="#f0b8a0" opacity={mast * (1 - ph)} />; })}
      {/* nerve endings */}
      {[220, 820].map((x) => <path key={x} d={`M ${x} ${y0 + 480} C ${x + 10} ${y0 + 380} ${x - 30} ${y0 + 200} ${x + 20} ${y0 + 90}`} stroke="#ffe14a" strokeWidth={6} fill="none" />)}
    </g>
  );
};

// ── outside view of the forearm
const Arm: React.FC<{ y: number; bump?: number; red?: number; t: number }> = ({ y, bump = 0, red = 0, t }) => (
  <g>
    <path d={`M -40 ${y} C 300 ${y - 30} 780 ${y - 20} 1120 ${y + 10} V 1920 H -40 Z`} fill="#e6b48e" />
    <path d={`M -40 ${y} C 300 ${y - 30} 780 ${y - 20} 1120 ${y + 10}`} stroke="#b8805a" strokeWidth={6} fill="none" />
    <ellipse cx={540} cy={y + 200} rx={520} ry={70} fill="#f2c8a4" opacity={0.6} />
    {Array.from({ length: 60 }, (_, i) => { const x = rnd(i) * 1080, yy = y + 40 + rnd(i + 9) * 600; return <path key={i} d={`M ${x} ${yy} q 10 -6 18 -2`} stroke="#9a6a4a" strokeWidth={2} fill="none" opacity={0.5} />; })}
    {(bump > 0 || red > 0) && <g>
      <ellipse cx={540} cy={y + 120} rx={60 + 170 * bump} ry={34 + 90 * bump} fill="#e84a3a" opacity={0.25 + 0.4 * red} />
      <ellipse cx={540} cy={y + 110} rx={30 + 100 * bump} ry={18 + 56 * bump} fill="#f06a5a" opacity={0.5 * red + 0.2 * bump} />
      <ellipse cx={520} cy={y + 90} rx={30 * bump} ry={12 * bump} fill="#fff" opacity={0.3} />
    </g>}
    {red > 0.5 && Array.from({ length: 4 }, (_, i) => { const ph = (t * 0.8 + i / 4) % 1; return <path key={i} d={`M ${470 + i * 45} ${y + 40 - ph * 160} q 12 -16 0 -32 q -12 -16 0 -32`} stroke="#ff8a5a" strokeWidth={6} fill="none" opacity={1 - ph} />; })}
  </g>
);
const Garden: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill="url(#sky)" />
    {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={rnd(i) * 1080} cy={200 + rnd(i + 3) * 700} r={30 + rnd(i + 6) * 70} fill={["#fff6c0", "#ffd0e0", "#d8ffd0"][i % 3]} opacity={0.18 + 0.08 * Math.sin(t + i)} />)}
    {Array.from({ length: 7 }, (_, i) => {
      const x = 80 + i * 160, y = 860 + (i % 2) * 60;
      return <g key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(t * 1.2 + i) * 4})`}>
        <path d="M 0 0 V 200" stroke="#4a8a3a" strokeWidth={10} />
        {Array.from({ length: 6 }, (_, j) => <ellipse key={j} cx={Math.cos((j / 6) * Math.PI * 2) * 34} cy={Math.sin((j / 6) * Math.PI * 2) * 34} rx={30} ry={18} transform={`rotate(${(j / 6) * 360} ${Math.cos((j / 6) * Math.PI * 2) * 34} ${Math.sin((j / 6) * Math.PI * 2) * 34})`} fill={["#f2a0c8", "#fff", "#ffd040", "#c8a0f2"][i % 4]} stroke={INK} strokeWidth={2} opacity={0.9} />)}
        <circle r={22} fill="#e8a828" stroke={INK} strokeWidth={3} />
      </g>;
    })}
  </g>
);
const MicroFrame: React.FC<{ a: number; label: string }> = ({ a, label }) => a <= 0 ? null : (
  <g opacity={a}>
    <path d="M 0 0 H 1080 V 1920 H 0 Z M 540 380 A 520 520 0 1 0 540.1 380 Z" fill="#05040a" fillRule="evenodd" />
    <circle cx={540} cy={900} r={520} fill="none" stroke="#3a3a44" strokeWidth={24} />
    <circle cx={540} cy={900} r={500} fill="none" stroke="#7a7a88" strokeWidth={4} />
    <text x={540} y={330} textAnchor="middle" fontFamily={FONT_EN} fontSize={40} fill="#9ad0ff">{label}</text>
  </g>
);

// ── captions
type Chunk = { a: number; b: number; words: string[]; key: number };
const CHUNKS: Chunk[] = (() => {
  const out: Chunk[] = [];
  let cur: [number, number, string][] = [];
  const clean = (w: string) => w.replace(/[.,?!:]/g, "");
  const flush = () => {
    if (!cur.length) return;
    const words = cur.map((w) => w[2]);
    const key = words.reduce((q, w, i) => (clean(w).length > clean(words[q]).length ? i : q), 0);
    out.push({ a: cur[0][0], b: cur[cur.length - 1][1], words, key });
    cur = [];
  };
  for (const w of WORDS) {
    cur.push(w);
    if (/[.,?!:]$/.test(w[2]) || cur.length >= 3 || w[1] - cur[0][0] > 1.1) flush();
  }
  flush();
  return out.map((c, i) => ({ ...c, a: Math.max(0, c.a - 0.05), b: i + 1 < out.length ? Math.min(out[i + 1].a - 0.05, c.b + 1.2) : c.b + 0.6 }));
})();
const Captions: React.FC<{ t: number }> = ({ t }) => {
  const c = CHUNKS.find((q) => t >= q.a && t < q.b);
  if (!c) return null;
  const pop = interpolate(t - c.a, [0, 0.12], [0.86, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 300 }}>
      <div style={{ fontFamily: FONT_EN, fontSize: 76, lineHeight: 1.2, textAlign: "center", padding: "0 80px", whiteSpace: "nowrap", transform: `scale(${pop})`, textTransform: "uppercase",
        WebkitTextStroke: "11px #000", paintOrder: "stroke fill", textShadow: "0 5px 0 rgba(0,0,0,0.4)" }}>
        {c.words.map((w, i) => <span key={i} style={{ color: i === c.key ? "#ffcc33" : "#ffffff" }}>{w}{i < c.words.length - 1 ? " " : ""}</span>)}
      </div>
    </AbsoluteFill>
  );
};

export const BeeVideo: React.FC<{ withAudio: boolean }> = ({ withAudio }) => {
  const t = useCurrentFrame() / FPS;
  const scene = t < S.micro ? "hook" : t < S.barbs ? "micro" : t < S.saw ? "barbs" : t < S.sac ? "saw" : t < S.fly ? "sac" : t < S.tear ? "fly" : t < S.pump ? "tear"
    : t < S.alarm ? "pump" : t < S.mel ? "alarm" : t < S.hist ? "mel" : t < S.scrape ? "hist" : t < S.end ? "scrape" : "end";

  return (
    <AbsoluteFill style={{ background: "#1a1208" }}>
      {withAudio && <Audio src={staticFile("vo-bee/narration.mp3")} />}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7ac0e8" /><stop offset="0.6" stopColor="#bfe4c8" /><stop offset="1" stopColor="#6aa84a" /></linearGradient>
          <radialGradient id="microbg"><stop offset="0" stopColor="#f6efe0" /><stop offset="1" stopColor="#d8ccb0" /></radialGradient>
          <radialGradient id="vig"><stop offset="0.7" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#5a0000" stopOpacity={0.45} /></radialGradient>
        </defs>

        {/* 1. hook: macro garden, the bee lands on the forearm and stings */}
        {scene === "hook" && (() => {
          const p = k(t, 0, wn(4), 0, 1, Easing.out(Easing.cubic));
          const bx = 1300 - 700 * p + Math.sin(t * 6) * 20 * (1 - p), by = 600 + 380 * p + Math.cos(t * 5) * 30 * (1 - p);
          const curl = k(t, wn(5), wn(5) + 0.2, 0, 1);
          const z = k(t, 0, S.micro, 1, 1.25);
          return <g transform={`translate(540 1000) scale(${z}) translate(-540 -1000)`}>
            <Garden t={t} />
            <Arm y={1060} t={t} />
            <g transform={`translate(${bx} ${by}) rotate(${-8 + 8 * p})`}><Bee t={t} curl={curl} flap={p < 1 ? 1 : 0.15} s={0.9} /></g>
            <Burst x={760} y={820} t={t} t0={wn(5)} text="STING!" />
          </g>;
        })()}
        {scene === "hook" && <rect width={1080} height={1920} fill="url(#vig)" />}

        {/* 2. microscope: the stinger is two lancets on a shaft */}
        {scene === "micro" && (() => {
          const spread = k(t, wn(13), wn(16), 0, 46);
          const hi = t >= wn(17) && t < wn(19) ? "lancet" : t >= wn(21) ? "shaft" : "";
          return <g>
            <circle cx={540} cy={900} r={520} fill="url(#microbg)" />
            <g transform={`translate(540 470) scale(1.1)`}><Stinger L={700} w={70} phase={t * 3} spread={spread} hi={hi} t={t} /></g>
            {t < wn(12) + 0.3 && <g opacity={fade(t, wn(9), wn(9) + 0.3) * (1 - fade(t, wn(12), wn(12) + 0.3))}>
              <g transform="translate(220 640) rotate(-30)"><rect x={-14} y={-150} width={28} height={220} rx={8} fill="#c8d0d8" stroke={INK} strokeWidth={4} /><path d="M -4 70 L 0 160 L 4 70 Z" fill="#9aa0a8" stroke={INK} strokeWidth={3} /><rect x={-30} y={-170} width={60} height={24} rx={6} fill="#5ab0ff" stroke={INK} strokeWidth={3} /></g>
              <Mark x={300} y={520} ok={false} a={fade(t, wn(11), wn(11) + 0.3)} />
            </g>}
            <MicroFrame a={1} label="UNDER THE MICROSCOPE" />
            <Tag sx={540 - 70} sy={1100} lx={230} ly={1290} text="LANCET" a={fade(t, wn(18), wn(18) + 0.3)} />
            <Tag sx={540 + 70} sy={1100} lx={850} ly={1290} text="LANCET" a={fade(t, wn(18) + 0.15, wn(18) + 0.45)} />
            <Tag sx={540} sy={760} lx={540} ly={1420} text="CENTRAL SHAFT" a={fade(t, wn(22), wn(22) + 0.3)} accent="#ff9a3a" />
            <Badge x={540} y={460} text="2 SAW BLADES" a={fade(t, wn(15), wn(15) + 0.3)} bg="#c8302a" size={50} rot={0} />
          </g>;
        })()}

        {/* 3. barbs, close up */}
        {scene === "barbs" && <g>
          <circle cx={540} cy={900} r={520} fill="url(#microbg)" />
          <g transform="translate(540 900) rotate(12)">
            <path d="M -60 -560 L 60 -560 L 0 520 Z" fill="#4a2e14" stroke={INK} strokeWidth={6} />
            <BarbLine x={36} y0={-420} y1={460} side={1} n={8} big />
            <BarbLine x={-36} y0={-420} y1={460} side={-1} n={8} big />
          </g>
          {t >= wn(29) && Array.from({ length: 4 }, (_, i) => <path key={i} d={`M ${760} ${560 + i * 160} l 0 -70 l -24 26 m 24 -26 l 24 26`} stroke="#ffcc33" strokeWidth={10} fill="none" strokeLinecap="round" opacity={fade(t, wn(29) + i * 0.08, wn(29) + i * 0.08 + 0.2)} />)}
          <MicroFrame a={1} label="×400" />
          <Badge x={540} y={1420} text="BACKWARD-FACING BARBS" a={fade(t, wn(29), wn(29) + 0.3)} bg="#c8302a" size={54} rot={0} />
        </g>}

        {/* 4. the lancets saw into the skin */}
        {scene === "saw" && (() => {
          const depth = k(t, wn(33), we(42), 0, 1);
          return <g>
            <rect width={1080} height={1920} fill="#cfe8f0" />
            <SkinX y0={760} t={t} />
            <g transform={`translate(540 ${560 + depth * 420})`}><Stinger L={420} w={56} phase={t * 10} t={t} /></g>
            <rect x={460} y={0} width={160} height={570 + depth * 420 - 420} fill="#2a1a0e" opacity={0} />
            <Title text="CROSS-SECTION OF YOUR SKIN" a={fade(t, S.saw, S.saw + 0.3)} />
            {[-1, 1].map((s, i) => <path key={s} d={`M ${540 + s * 120} ${900} l 0 ${Math.sin(t * 10 + i * Math.PI) > 0 ? 60 : -60}`} stroke="#ffcc33" strokeWidth={12} strokeLinecap="round" opacity={fade(t, wn(31), wn(31) + 0.3)} />)}
            <Tag sx={540} sy={980 + depth * 300} lx={820} ly={1330} text="SAWING DEEPER" a={fade(t, wn(36), wn(36) + 0.3)} />
            <Tag sx={240} sy={1120} lx={230} ly={1430} text="NERVES" a={fade(t, wn(41), wn(41) + 0.3)} accent="#ffe14a" />
          </g>;
        })()}

        {/* 5. the venom sac, muscles and nerve centre */}
        {scene === "sac" && (() => {
          const hi = t >= wn(47) && t < wn(52) ? "sac" : t >= wn(52) && t < wn(56) ? "muscle" : t >= wn(56) ? "nerve" : "";
          return <g>
            <rect width={1080} height={1920} fill="#cfe8f0" />
            <SkinX y0={1080} t={t} />
            <g transform="translate(540 900) scale(1.15)"><Apparatus t={t} L={300} pump={0} hi={hi} /></g>
            <Tag sx={540 + 70} sy={660} lx={830} ly={460} text="VENOM SAC" a={fade(t, wn(47), wn(47) + 0.3)} accent="#c8e040" />
            <Tag sx={540 - 120} sy={780} lx={220} ly={560} text="MUSCLES" a={fade(t, wn(52), wn(52) + 0.3)} accent="#ff6a6a" />
            <Tag sx={540 - 64} sy={854} lx={230} ly={1010} text="NERVE CENTER" a={fade(t, wn(56), wn(56) + 0.3)} accent="#ffe14a" />
          </g>;
        })()}

        {/* 6. the bee tries to fly, the barbs hold */}
        {scene === "fly" && (() => {
          const tug = Math.max(0, Math.sin((t - S.fly) * 9)) * 30 * fade(t, wn(61), wn(61) + 0.3);
          return <g>
            <rect width={1080} height={1920} fill="#cfe8f0" />
            <SkinX y0={1060} t={t} />
            <path d={`M ${860} ${1060 - tug} L 860 1180`} stroke="#4a2e14" strokeWidth={14} />
            <g transform={`translate(608 ${840 - tug}) rotate(35)`}><Bee t={t} flap={1} s={1.5} /></g>
            <g transform="translate(860 1180) scale(0.4)"><BarbLine x={0} y0={-200} y1={160} side={1} n={4} big /></g>
            <Burst x={760} y={1350} t={t} t0={wn(66)} text="STUCK!" color="#ff6a4a" />
            <Badge x={300} y={420} text="BARBS HOOK IN" a={fade(t, wn(66), wn(66) + 0.3)} rot={0} size={56} />
          </g>;
        })()}

        {/* 7. torn out; the bee flies off and dies */}
        {scene === "tear" && (() => {
          const up = k(t, wn(70), wn(76), 0, 1, Easing.in(Easing.quad));
          const snap = t >= wn(72);
          const fall = k(t, wn(88), wn(90) + 0.5, 0, 1, Easing.in(Easing.quad));
          const bx = 608 - 300 * up, by = 840 - 420 * up + fall * 1000;
          return <g>
            <rect width={1080} height={1920} fill="#cfe8f0" />
            <SkinX y0={1060} t={t} />
            {snap ? <g transform="translate(860 1110) scale(0.55)"><Apparatus t={t} L={180} pump={0.3} hi="" showGut /></g>
              : <path d={`M ${bx + 252} ${by + 220} L 860 1060 L 860 1180`} stroke="#4a2e14" strokeWidth={14} fill="none" />}
            {!snap && <path d={`M ${bx + 252} ${by + 220} L 860 1060`} stroke="#d87a6a" strokeWidth={10 + up * 14} strokeLinecap="round" />}
            <g transform={`translate(${bx} ${by}) rotate(${35 - 40 * up + fall * 160})`}><Bee t={t} torn={snap ? 1 : 0} flap={fall > 0 ? 0 : 1} dead={fall > 0.05} s={1.5} /></g>
            <Burst x={840} y={880} t={t} t0={wn(72)} text="RIP!" color="#ff6a4a" />
            <Tag sx={860} sy={980} lx={800} ly={500} text="VENOM SAC" a={fade(t, wn(79), wn(79) + 0.3)} accent="#c8e040" />
            <Tag sx={880} sy={870} lx={820} ly={640} text="PART OF ITS GUT" a={fade(t, wn(82), wn(82) + 0.3)} accent="#ff8a7a" />
            <Badge x={300} y={1420} text="THE BEE DIES" a={fade(t, wn(89), wn(89) + 0.3)} bg="#3a3a44" rot={0} size={60} />
          </g>;
        })()}

        {/* 8. the sac keeps pumping */}
        {scene === "pump" && (() => {
          const sec = k(t, wn(98), we(102), 0, 60, lin);
          return <g>
            <rect width={1080} height={1920} fill="#cfe8f0" />
            <SkinX y0={1040} t={t} />
            <g transform="translate(540 820) scale(1.1)"><Apparatus t={t} L={300} pump={1} hi="sac" showGut /></g>
            <g transform="translate(860 420)" opacity={fade(t, wn(98), wn(98) + 0.3)}>
              <circle r={110} fill="#1a1208" stroke="#fff" strokeWidth={5} />
              <path d={`M 0 -92 A 92 92 0 ${sec > 30 ? 1 : 0} 1 ${92 * Math.sin((sec / 60) * Math.PI * 2)} ${-92 * Math.cos((sec / 60) * Math.PI * 2)}`} stroke="#c8e040" strokeWidth={18} fill="none" />
              <text x={0} y={22} textAnchor="middle" fontFamily={FONT_EN} fontSize={64} fill="#fff">{Math.round(sec)}s</text>
            </g>
            <Badge x={300} y={420} text="NO BEE. STILL PUMPING." a={fade(t, wn(94), wn(94) + 0.3)} bg="#5a7a10" rot={0} size={46} />
            <Tag sx={540} sy={1220} lx={540} ly={1420} text="VENOM INTO YOU" a={fade(t, wn(106), wn(106) + 0.3)} accent="#c8e040" />
          </g>;
        })()}

        {/* 9. alarm scent */}
        {scene === "alarm" && (() => {
          const incoming = k(t, wn(120), END, 0, 1, lin);
          return <g>
            <Garden t={t} />
            <Arm y={1100} t={t} />
            <path d="M 540 1150 L 548 1060" stroke="#2a1a0e" strokeWidth={10} strokeLinecap="round" />
            <ellipse cx={550} cy={1046} rx={18} ry={22} fill="#f2e6a0" stroke={INK} strokeWidth={4} />
            {Array.from({ length: 6 }, (_, i) => { const ph = (t * 0.5 + i / 6) % 1; return <path key={i} d={`M ${540 + Math.sin(i) * 30} ${1030 - ph * 600} q 30 -30 0 -60 q -30 -30 0 -60`} stroke="#ff9a3a" strokeWidth={10} fill="none" opacity={fade(t, wn(114), wn(114) + 0.3) * (1 - ph)} strokeLinecap="round" />; })}
            {t >= wn(119) && <g transform={`translate(800 560) rotate(-20) scale(${fade(t, wn(119), wn(119) + 0.3)})`}>
              <path d="M -110 0 C -60 70 70 70 120 -10 C 80 30 -60 40 -110 0 Z" fill="#f6d84a" stroke={INK} strokeWidth={5} />
              <path d="M 120 -10 l 14 -10" stroke="#5a3a1a" strokeWidth={8} strokeLinecap="round" />
            </g>}
            <Tag sx={548} sy={1040} lx={300} ly={560} text="ALARM SCENT" a={fade(t, wn(114), wn(114) + 0.3)} accent="#ff9a3a" />
            {[0, 1, 2, 3].map((i) => { const sx = i % 2 ? 1300 : -220, sy = 200 + i * 120; return <g key={i} transform={`translate(${sx + (540 - sx) * incoming * 0.7} ${sy + (900 - sy) * incoming * 0.7}) scale(${i % 2 ? -1 : 1} 1)`}><Bee t={t + i} s={0.35} /></g>; })}
          </g>;
        })()}

        {/* 10. melittin punches holes in cells */}
        {scene === "mel" && <g>
          <circle cx={540} cy={900} r={520} fill="#f6d8d0" />
          {Array.from({ length: 9 }, (_, i) => {
            const cx = 340 + (i % 3) * 200, cy = 700 + Math.floor(i / 3) * 200, hit = fade(t, wn(130) + i * 0.08, wn(131) + i * 0.08);
            return <g key={i}>
              <circle cx={cx} cy={cy} r={86 - 10 * hit} fill="#f2a8a0" stroke="#c86a60" strokeWidth={5} />
              <circle cx={cx + 10} cy={cy - 6} r={26} fill="#a85a8a" />
              {hit > 0 && [0, 1, 2].map((j) => { const a = j * 2.1 + i; return <g key={j}><circle cx={cx + Math.cos(a) * 80} cy={cy + Math.sin(a) * 80} r={12 * hit} fill="#f6d8d0" stroke="#7a2a2a" strokeWidth={3} />
                {Array.from({ length: 3 }, (_, q) => <circle key={q} cx={cx + Math.cos(a) * (90 + q * 14 * hit)} cy={cy + Math.sin(a) * (90 + q * 14 * hit)} r={5} fill="#c86a60" opacity={hit} />)}</g>; })}
            </g>;
          })}
          {Array.from({ length: 14 }, (_, i) => { const p = fade(t, S.mel + i * 0.08, wn(130) + i * 0.05); const x = 260 + rnd(i) * 560, y = 560 + rnd(i + 4) * 680; return <g key={i} transform={`translate(${x + (1 - p) * 200} ${y - (1 - p) * 200}) rotate(${i * 40})`} opacity={fade(t, S.mel, S.mel + 0.3)}><rect x={-18} y={-5} width={36} height={10} rx={5} fill="#c8e040" stroke="#5a7a10" strokeWidth={2} /></g>; })}
          <MicroFrame a={1} label="YOUR CELLS" />
          <Badge x={540} y={460} text="MELITTIN" a={fade(t, wn(129), wn(129) + 0.3)} bg="#5a7a10" rot={0} />
          {t >= wn(137) && <g opacity={fade(t, wn(137), wn(137) + 0.2)}>
            <path d="M 900 1500 L 820 1300 L 900 1300 L 780 1060" stroke="#ffe14a" strokeWidth={22} fill="none" strokeLinejoin="round" strokeLinecap="round" />
            <Badge x={760} y={1440} text="PAIN!" a={fade(t, wn(138), wn(138) + 0.3)} bg="#e0602a" size={70} />
          </g>}
        </g>}

        {/* 11. histamine: red, hot, swollen */}
        {scene === "hist" && (() => {
          const sw = k(t, wn(147), we(151), 0, 1), red = k(t, wn(147), we(148), 0, 1);
          const mast = fade(t, wn(143), wn(144) + 0.3);
          return <g>
            <rect width={1080} height={1920} fill="#cfe8f0" />
            <SkinX y0={980} t={t} bulge={sw} red={red} mast={mast} />
            <g transform="translate(300 1400)">
              <circle r={84} fill="#c8a0d8" stroke="#7a4a8a" strokeWidth={5} />
              <circle cx={10} cy={-4} r={26} fill="#7a4a8a" />
              {Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2, d = 60 + mast * 120 * (0.5 + rnd(i)); return <circle key={i} cx={Math.cos(a) * d} cy={Math.sin(a) * d} r={10} fill="#8a3aa8" stroke="#fff" strokeWidth={2} />; })}
            </g>
            <Tag sx={300} sy={1316} lx={260} ly={1180} text="HISTAMINE" a={fade(t, wn(144), wn(144) + 0.3)} accent="#c88aff" />
            <Badge x={200} y={430} text="RED" a={fade(t, wn(148), wn(148) + 0.3)} bg="#c8302a" />
            <Badge x={540} y={430} text="HOT" a={fade(t, wn(149), wn(149) + 0.3)} bg="#e0602a" />
            <Badge x={870} y={430} text="SWOLLEN" a={fade(t, wn(151), wn(151) + 0.3)} bg="#a83a6a" size={56} />
          </g>;
        })()}

        {/* 12. scrape it out fast */}
        {scene === "scrape" && (() => {
          const sc = k(t, wn(153), we(157), 0, 1);
          const venom = sc < 1 ? k(t, S.scrape, we(157), 0.3, 0.75, lin) : 0.75;
          return <g>
            <Garden t={t} />
            <Arm y={1000} bump={0.5} red={0.6} t={t} />
            <g transform={`translate(${540 - sc * 300} ${sc * -40}) rotate(${-sc * 60} 540 1100)`}>
              <path d="M 540 1110 L 548 1020" stroke="#2a1a0e" strokeWidth={10} strokeLinecap="round" />
              <ellipse cx={550} cy={1006} rx={18} ry={22} fill="#f2e6a0" stroke={INK} strokeWidth={4} />
            </g>
            <g transform={`translate(${1000 - sc * 520} 1060) rotate(-8)`}>
              <rect x={0} y={-80} width={420} height={250} rx={22} fill="#3a6ac8" stroke={INK} strokeWidth={6} />
              <rect x={40} y={-30} width={120} height={80} rx={10} fill="#e8c860" />
              <text x={210} y={130} textAnchor="middle" fontFamily={FONT_EN} fontSize={36} fill="#fff">ANY FLAT EDGE</text>
            </g>
            <g transform="translate(130 480)">
              <rect x={-40} y={-200} width={80} height={400} rx={20} fill="#1a1208" stroke="#fff" strokeWidth={4} />
              <rect x={-28} y={188 - 376 * venom} width={56} height={376 * venom} rx={12} fill="#c8e040" />
              <text x={0} y={250} textAnchor="middle" fontFamily={FONT_EN} fontSize={34} fill="#fff" stroke={INK} strokeWidth={7} paintOrder="stroke">VENOM</text>
            </g>
            <Badge x={620} y={440} text="FAST!" a={fade(t, wn(157), wn(157) + 0.3)} bg="#c8302a" size={90} />
            <Badge x={620} y={620} text="EVERY SECOND COUNTS" a={fade(t, wn(158), wn(158) + 0.3)} bg="#1a1208" size={44} rot={0} />
          </g>;
        })()}

        {/* 13. most people / allergy */}
        {scene === "end" && (() => {
          const day = Math.min(3, 1 + Math.floor(k(t, wn(167), we(172), 0, 2.99, lin)));
          const bump = k(t, wn(167), we(172), 0.6, 0.12);
          const al = fade(t, wn(173), wn(173) + 0.4);
          return <g>
            <rect width={1080} height={1920} fill="#1a1208" />
            <g transform="translate(0 -80)">
              <rect x={60} y={200} width={960} height={580} rx={30} fill="#f2e8d8" stroke="#2f9a4a" strokeWidth={8} />
              <clipPath id="armclip"><rect x={68} y={208} width={944} height={564} rx={24} /></clipPath>
              <g clipPath="url(#armclip)"><g transform="translate(0 -420) scale(1 1)"><Arm y={900} bump={bump} red={bump} t={t} /></g></g>
              <text x={110} y={290} fontFamily={FONT_EN} fontSize={58} fill="#1a1208">MOST PEOPLE</text>
              <rect x={760} y={232} width={220} height={90} rx={14} fill="#1a1208" />
              <text x={870} y={295} textAnchor="middle" fontFamily={FONT_EN} fontSize={54} fill="#fff">DAY {day}</text>
              <Mark x={920} y={700} ok a={fade(t, wn(168), wn(168) + 0.3)} />
            </g>
            <g opacity={al} transform={`translate(0 ${(1 - al) * 40})`}>
              <rect x={60} y={780} width={960} height={600} rx={30} fill="#3a0e0e" stroke="#ff4a4a" strokeWidth={8} />
              <text x={110} y={880} fontFamily={FONT_EN} fontSize={58} fill="#fff">FOR A FEW: ALLERGY</text>
              <text x={110} y={960} fontFamily={FONT_EN} fontSize={42} fill="#ffb0a0">SWELLING  ·  HIVES  ·  CAN'T BREATHE</text>
              <g transform="translate(300 1160) rotate(-20)">
                <rect x={-150} y={-40} width={300} height={80} rx={40} fill="#ffcc33" stroke={INK} strokeWidth={5} />
                <rect x={110} y={-30} width={60} height={60} rx={14} fill="#ff6a2a" stroke={INK} strokeWidth={5} />
                <text x={-10} y={14} textAnchor="middle" fontFamily={FONT_EN} fontSize={34} fill="#1a1208">AUTO-INJECTOR</text>
              </g>
              <Badge x={780} y={1180} text="CALL EMERGENCY" a={fade(t, wn(181), wn(181) + 0.3)} bg="#c8302a" size={48} rot={0} />
              <Badge x={780} y={1300} text="MINUTES MATTER" a={fade(t, wn(183), wn(183) + 0.3)} bg="#1a1208" size={40} rot={0} />
            </g>
          </g>;
        })()}
      </svg>
      <Captions t={t} />
    </AbsoluteFill>
  );
};
