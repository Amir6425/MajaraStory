// "Zero To Done" brand: what happens, second by second.
// Idea: every video runs from second ZERO to the end, so the mark is a stopwatch whose sweep starts at 0
// and closes into a check (DONE). Inside the dial, a cutaway of layers shows we look *inside* the event.
// Concepts: A = stopwatch + cutaway (main), B = 0→✓ timeline monogram, C = magnifier lens "0".
import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_BRAND, FONT_EN } from "../fonts";

export const ZTD = { bg: "#0d1420", bg2: "#18233a", ink: "#070b12", yellow: "#ffcc33", red: "#e8443a", white: "#ffffff", grey: "#7a88a0", skin: "#f2c8a8", fat: "#f6dc8a", muscle: "#c8505a", deep: "#8a2a3a" };

/** stopwatch dial with progress sweep ending in a check. Centered at 0,0, radius r. */
export const Dial: React.FC<{ r?: number; sweep?: number; cutaway?: boolean; check?: boolean }> = ({ r = 200, sweep = 0.86, cutaway = true, check = true }) => {
  const ring = r * 0.17, rr = r - ring / 2;
  const a = sweep * Math.PI * 2 - Math.PI / 2;
  const ex = rr * Math.cos(a), ey = rr * Math.sin(a);
  return (
    <g>
      {/* crown + side button */}
      <rect x={-r * 0.14} y={-r * 1.3} width={r * 0.28} height={r * 0.2} rx={r * 0.05} fill={ZTD.white} stroke={ZTD.ink} strokeWidth={r * 0.04} />
      <rect x={-r * 0.06} y={-r * 1.12} width={r * 0.12} height={r * 0.16} fill={ZTD.white} stroke={ZTD.ink} strokeWidth={r * 0.03} />
      <g transform="rotate(45)"><rect x={-r * 0.08} y={-r * 1.18} width={r * 0.16} height={r * 0.16} rx={r * 0.03} fill={ZTD.white} stroke={ZTD.ink} strokeWidth={r * 0.03} /></g>
      {/* body */}
      <circle r={r} fill={ZTD.ink} />
      <circle r={rr} fill="none" stroke={ZTD.bg2} strokeWidth={ring} />
      {/* face: cutaway layers (skin, fat, muscle) clipped to the dial */}
      <clipPath id={`face-${r}`}><circle r={r - ring} /></clipPath>
      <g clipPath={`url(#face-${r})`}>
        <rect x={-r} y={-r} width={2 * r} height={2 * r} fill={ZTD.bg} />
        {cutaway && <g>
          <rect x={-r} y={r * 0.05} width={2 * r} height={r * 0.16} fill={ZTD.skin} />
          <rect x={-r} y={r * 0.21} width={2 * r} height={r * 0.26} fill={ZTD.fat} />
          {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={-r + (i + 0.5) * (2 * r / 9)} cy={r * 0.34} r={r * 0.075} fill="#fbe8a8" stroke="#d8b860" strokeWidth={r * 0.012} />)}
          <rect x={-r} y={r * 0.47} width={2 * r} height={r * 0.6} fill={ZTD.muscle} />
          {[0.56, 0.66, 0.76, 0.86].map((y) => <path key={y} d={`M ${-r} ${r * y} C ${-r * 0.3} ${r * (y - 0.04)} ${r * 0.3} ${r * (y + 0.04)} ${r} ${r * y}`} stroke={ZTD.deep} strokeWidth={r * 0.018} fill="none" />)}
          {/* the path of the event: a channel from the surface down */}
          <path d={`M ${r * 0.02} ${r * 0.05} L ${r * 0.02} ${r * 0.72}`} stroke={ZTD.ink} strokeWidth={r * 0.06} strokeLinecap="round" />
        </g>}
        {/* minute ticks */}
        {Array.from({ length: 60 }, (_, i) => {
          const t = (i / 60) * Math.PI * 2, big = i % 5 === 0, r1 = r - ring - r * 0.04, r2 = r1 - (big ? r * 0.1 : r * 0.05);
          return <path key={i} d={`M ${r1 * Math.sin(t)} ${-r1 * Math.cos(t)} L ${r2 * Math.sin(t)} ${-r2 * Math.cos(t)}`} stroke={i % 5 === 0 ? ZTD.white : ZTD.grey} strokeWidth={big ? r * 0.025 : r * 0.012} />;
        })}
        {/* the 0 at the top */}
        <text x={0} y={-r * 0.42} textAnchor="middle" fontFamily={FONT_EN} fontSize={r * 0.36} fill={ZTD.yellow}>0</text>
      </g>
      {/* progress sweep from 0 */}
      <path d={`M 0 ${-rr} A ${rr} ${rr} 0 ${sweep > 0.5 ? 1 : 0} 1 ${ex} ${ey}`} stroke={ZTD.yellow} strokeWidth={ring * 0.72} strokeLinecap="round" fill="none" />
      <circle cx={0} cy={-rr} r={ring * 0.22} fill={ZTD.ink} />
      {/* hand pointing at 0 */}
      <g transform={`rotate(${sweep * 360})`}><path d={`M 0 ${r * 0.12} L 0 ${-r * 0.6}`} stroke={ZTD.red} strokeWidth={r * 0.045} strokeLinecap="round" /></g>
      <circle r={r * 0.07} fill={ZTD.red} stroke={ZTD.ink} strokeWidth={r * 0.025} />
      {/* DONE: check at the end of the sweep */}
      {check && <g transform={`translate(${ex} ${ey})`}>
        <circle r={ring * 0.95} fill={ZTD.yellow} stroke={ZTD.ink} strokeWidth={r * 0.035} />
        <path d={`M ${-ring * 0.42} ${ring * 0.02} L ${-ring * 0.1} ${ring * 0.34} L ${ring * 0.46} ${-ring * 0.32}`} stroke={ZTD.ink} strokeWidth={ring * 0.24} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>}
    </g>
  );
};

/** B: "0 → ✓" monogram on a timeline */
export const Monogram: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M -150 0 H 150" stroke={ZTD.white} strokeWidth={14} strokeDasharray="26 18" />
    <circle cx={-170} cy={0} r={130} fill={ZTD.ink} stroke={ZTD.white} strokeWidth={14} />
    <text x={-170} y={62} textAnchor="middle" fontFamily={FONT_EN} fontSize={190} fill={ZTD.yellow}>0</text>
    <circle cx={170} cy={0} r={130} fill={ZTD.yellow} stroke={ZTD.ink} strokeWidth={14} />
    <path d="M 112 4 L 155 50 L 232 -46" stroke={ZTD.ink} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d="M -20 -26 L 20 0 L -20 26" stroke={ZTD.yellow} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </g>
);

/** C: magnifier lens whose glass is the "0" of ZERO, with the cutaway inside */
export const LensZero: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M 150 150 L 300 300" stroke={ZTD.ink} strokeWidth={90} strokeLinecap="round" />
    <path d="M 150 150 L 290 290" stroke={ZTD.yellow} strokeWidth={60} strokeLinecap="round" />
    <clipPath id="lensC"><ellipse rx={150} ry={200} /></clipPath>
    <ellipse rx={200} ry={250} fill={ZTD.ink} />
    <g clipPath="url(#lensC)">
      <rect x={-200} y={-260} width={400} height={520} fill={ZTD.bg} />
      <rect x={-200} y={-10} width={400} height={40} fill={ZTD.skin} />
      <rect x={-200} y={30} width={400} height={70} fill={ZTD.fat} />
      <rect x={-200} y={100} width={400} height={200} fill={ZTD.muscle} />
      <path d="M 0 -10 V 170" stroke={ZTD.ink} strokeWidth={16} strokeLinecap="round" />
      <text x={0} y={-60} textAnchor="middle" fontFamily={FONT_EN} fontSize={120} fill={ZTD.yellow}>0</text>
    </g>
    <ellipse rx={175} ry={225} fill="none" stroke={ZTD.white} strokeWidth={50} />
    <path d="M -110 -150 A 160 200 0 0 1 0 -205" stroke="#fff" strokeWidth={16} fill="none" opacity={0.4} strokeLinecap="round" />
  </g>
);

/** wordmark: ZERO [TO] DONE, the O of DONE is the check */
export const Wordmark: React.FC<{ s?: number; tagline?: boolean }> = ({ s = 1, tagline = true }) => (
  <g transform={`scale(${s})`}>
    <text x={-90} y={60} textAnchor="end" fontFamily={FONT_EN} fontSize={190} fill={ZTD.white} letterSpacing={4}>ZERO</text>
    <g transform="translate(0 -8)">
      <rect x={-66} y={-52} width={132} height={96} rx={22} fill={ZTD.yellow} />
      <text x={0} y={26} textAnchor="middle" fontFamily={FONT_EN} fontSize={74} fill={ZTD.ink}>TO</text>
    </g>
    <text x={90} y={60} fontFamily={FONT_EN} fontSize={190} fill={ZTD.white} letterSpacing={4}>D</text>
    <g transform="translate(275 -8)">
      <circle r={78} fill={ZTD.yellow} />
      <path d="M -36 2 L -8 30 L 40 -26" stroke={ZTD.ink} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
    <text x={368} y={60} fontFamily={FONT_EN} fontSize={190} fill={ZTD.white} letterSpacing={4}>NE</text>
    {tagline && <text x={130} y={150} textAnchor="middle" fontFamily={FONT_EN} fontSize={46} fill={ZTD.grey} letterSpacing={10}>WHAT HAPPENS, SECOND BY SECOND</text>}
  </g>
);

const Bg: React.FC = () => (
  <>
    <rect width="100%" height="100%" fill={ZTD.bg} />
    <defs><radialGradient id="ztdGlow"><stop offset="0" stopColor="#24365a" /><stop offset="1" stopColor={ZTD.bg} /></radialGradient></defs>
    <rect width="100%" height="100%" fill="url(#ztdGlow)" />
  </>
);

/** profile picture (works under a circle crop) — concept A */
export const ZTDLogo: React.FC = () => (
  <AbsoluteFill><svg width={1080} height={1080} viewBox="0 0 1080 1080"><Bg /><g transform="translate(540 590)"><Dial r={330} /></g></svg></AbsoluteFill>
);
/** concept sheet: A / B / C side by side + wordmark */
export const ZTDConcepts: React.FC = () => (
  <AbsoluteFill><svg width={1920} height={1080} viewBox="0 0 1920 1080"><Bg />
    <g transform="translate(330 360)"><Dial r={200} /></g>
    <g transform="translate(960 360)"><Monogram s={1.2} /></g>
    <g transform="translate(1560 340) rotate(-12)"><LensZero s={0.85} /></g>
    {["A", "B", "C"].map((l, i) => <text key={l} x={[330, 960, 1560][i]} y={680} textAnchor="middle" fontFamily={FONT_EN} fontSize={56} fill={ZTD.yellow}>{l}</text>)}
    <g transform="translate(790 880)"><Wordmark s={0.9} /></g>
  </svg></AbsoluteFill>
);
/** YouTube banner 2560×1440 (safe area 1546×423 in the middle) */
export const ZTDBanner: React.FC = () => (
  <AbsoluteFill><svg width={2560} height={1440} viewBox="0 0 2560 1440"><Bg />
    {Array.from({ length: 40 }, (_, i) => <path key={i} d={`M ${i * 70} 0 V 1440`} stroke="#ffffff" strokeOpacity={0.03} strokeWidth={2} />)}
    <g transform="translate(705 740)"><Dial r={180} /></g>
    <g transform="translate(1420 735)"><Wordmark s={0.95} /></g>
  </svg></AbsoluteFill>
);
/** 300×300 channel watermark, transparent */
export const ZTDWatermark: React.FC = () => (
  <AbsoluteFill><svg width={300} height={300} viewBox="0 0 300 300"><g transform="translate(150 162)"><Dial r={118} cutaway={false} /></g></svg></AbsoluteFill>
);

// ── minimal concepts (user asked for simple, minimal creativity) ─────────────────
/** M1: one stroke — a "0" that runs clockwise from the top and closes as a check */
export const MinRing: React.FC<{ s?: number; c?: string }> = ({ s = 1, c = ZTD.yellow }) => (
  <g transform={`scale(${s})`} fill="none" stroke={c} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round">
    <path d="M 84 -96 A 110 150 0 1 1 -63 -123 L -12 -70 L 96 -196" />
  </g>
);
/** M2: stopwatch outline, a single check inside */
export const MinWatch: React.FC<{ s?: number; c?: string }> = ({ s = 1, c = ZTD.yellow }) => (
  <g transform={`scale(${s})`} fill="none" stroke={c} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round">
    <circle r={140} />
    <path d="M -26 -196 H 26 M 0 -196 V -142" />
    <path d="M -60 4 L -14 50 L 66 -40" />
  </g>
);
/** M3: "0" and "✓" sharing one line, like a timeline start and end */
export const MinLine: React.FC<{ s?: number; c?: string }> = ({ s = 1, c = ZTD.yellow }) => (
  <g transform={`scale(${s})`} fill="none" strokeWidth={30} strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx={-120} cy={0} rx={62} ry={90} stroke={ZTD.white} />
    <path d="M -58 0 H 40 L 80 44 L 170 -60" stroke={c} />
  </g>
);
/** M4: a "0" with one tick at the top: the starting second */
export const MinTick: React.FC<{ s?: number; c?: string }> = ({ s = 1, c = ZTD.yellow }) => (
  <g transform={`scale(${s})`} fill="none" strokeLinecap="round">
    <ellipse rx={105} ry={145} stroke={ZTD.white} strokeWidth={34} />
    <path d="M 0 -200 V -165" stroke={c} strokeWidth={30} />
    <path d="M 0 0 L 0 -80" stroke={c} strokeWidth={22} />
    <circle r={16} fill={c} />
  </g>
);
/** minimal wordmark: one weight, the O of DONE replaced by the check-ring */
export const MinWord: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <text x={0} y={0} textAnchor="middle" fontFamily={FONT_EN} fontSize={120} fill={ZTD.white} letterSpacing={18}>ZERO TO DONE</text>
  </g>
);
export const ZTDMinimal: React.FC = () => {
  const items: [React.ReactNode, string][] = [[<MinRing s={0.9} />, "1"], [<MinWatch s={0.85} />, "2"], [<MinLine s={1} />, "3"], [<MinTick s={0.9} />, "4"]];
  return (
    <AbsoluteFill><svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <rect width={1920} height={1080} fill={ZTD.bg} />
      {items.map(([el, n], i) => (
        <g key={n} transform={`translate(${240 + i * 480} 400)`}>
          <circle r={200} fill="#131c2c" />
          {el}
          <text y={300} textAnchor="middle" fontFamily={FONT_EN} fontSize={56} fill={ZTD.grey}>{n}</text>
        </g>
      ))}
      <g transform="translate(960 900)"><MinWord s={0.8} /></g>
    </svg></AbsoluteFill>
  );
};

// ── v2: the user's own sketch (stopwatch + italic "Zero To Done" + play-O), simplified ──
const Y = "#ffc400";
/** text block, centred on 0,0. `ink` draws the shapes; used both for display and as the ring's knockout mask */
const ZtdType: React.FC<{ ink?: string; accent?: string; knock?: boolean }> = ({ ink = "#fff", accent = Y, knock }) => {
  const sw = knock ? 44 : 0, st = knock ? "#000" : undefined;
  return (
    <g>
      <text x={88} y={-20} textAnchor="end" fontFamily={FONT_BRAND} fontSize={200} fill={knock ? "#000" : ink} stroke={st} strokeWidth={sw} strokeLinejoin="round">Zer</text>
      <g transform="translate(182 -88)">
        <circle r={70} fill={knock ? "#000" : "none"} stroke={knock ? "#000" : ink} strokeWidth={knock ? 34 + sw : 34} />
        {!knock && <path d="M -18 -32 L 34 0 L -18 32 Z" fill={accent} stroke={accent} strokeWidth={10} strokeLinejoin="round" />}
      </g>
      <text x={0} y={58} textAnchor="middle" fontFamily={FONT_BRAND} fontSize={96} fill={knock ? "#000" : accent} stroke={st} strokeWidth={sw * 0.6} strokeLinejoin="round">to</text>
      <text x={0} y={232} textAnchor="middle" fontFamily={FONT_BRAND} fontSize={200} fill={knock ? "#000" : ink} stroke={st} strokeWidth={sw} strokeLinejoin="round">Done</text>
    </g>
  );
};
/** full mark: stopwatch ring broken where the words cross it, two speed lines */
export const ZtdMark: React.FC<{ ink?: string; accent?: string; id?: string }> = ({ ink = "#fff", accent = Y, id = "z" }) => (
  <g>
    <mask id={`ring-${id}`} maskUnits="userSpaceOnUse" x={-600} y={-600} width={1200} height={1200}>
      <rect x={-600} y={-600} width={1200} height={1200} fill="#fff" />
      <g transform="translate(0 -28)"><ZtdType knock /></g>
    </mask>
    <g mask={`url(#ring-${id})`} fill="none" stroke={ink} strokeLinecap="round">
      <circle r={330} strokeWidth={24} />
      <path d="M 0 -330 V -380 M -56 -392 H 56" strokeWidth={30} />
      <path d="M 0 -290 V -258" strokeWidth={20} />
    </g>
    <g stroke={accent} strokeWidth={22} strokeLinecap="round">
      <path d="M -400 -150 H -290" />
      <path d="M -440 -100 H -300" />
    </g>
    <g transform="translate(0 -28)"><ZtdType ink={ink} accent={accent} /></g>
  </g>
);
export const ZTDv2Sheet: React.FC = () => (
  <AbsoluteFill><svg width={2160} height={1080} viewBox="0 0 2160 1080">
    <rect width={1080} height={1080} fill={ZTD.bg} />
    <rect x={1080} width={1080} height={1080} fill="#ffffff" />
    <g transform="translate(540 560) scale(1.05)"><ZtdMark id="a" /></g>
    <g transform="translate(1620 560) scale(1.05)"><ZtdMark ink="#111827" id="b" /></g>
  </svg></AbsoluteFill>
);
/** transparent PNG, white + yellow (as the user's original) */
export const ZTDv2Transparent: React.FC = () => (
  <AbsoluteFill><svg width={1080} height={1080} viewBox="0 0 1080 1080"><g transform="translate(540 560) scale(1.05)"><ZtdMark id="t" /></g></svg></AbsoluteFill>
);
/** profile picture: mark on navy, sized for a circle crop */
export const ZTDv2Profile: React.FC = () => (
  <AbsoluteFill><svg width={1080} height={1080} viewBox="0 0 1080 1080"><rect width={1080} height={1080} fill={ZTD.bg} /><g transform="translate(560 575) scale(1.08)"><ZtdMark id="p" /></g></svg></AbsoluteFill>
);

// ── YouTube banner options (2560×1440; everything that matters sits inside the 1546×423 safe area, centre 1280,720) ──
const Ticks: React.FC<{ cx: number; cy: number; r: number; o?: number }> = ({ cx, cy, r, o = 0.08 }) => (
  <g opacity={o} stroke="#fff" strokeLinecap="round">
    {Array.from({ length: 60 }, (_, i) => { const a = (i / 60) * Math.PI * 2, l = i % 5 ? 26 : 60; return <path key={i} d={`M ${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r} L ${cx + Math.cos(a) * (r - l)} ${cy + Math.sin(a) * (r - l)}`} strokeWidth={i % 5 ? 6 : 12} />; })}
  </g>
);
const Speed: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g stroke={Y} strokeLinecap="round" opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 0 H 520" strokeWidth={26} /><path d="M 120 70 H 560" strokeWidth={26} /><path d="M 60 140 H 420" strokeWidth={26} />
  </g>
);
const Slogan: React.FC<{ x: number; y: number; a: string; b: string; sub?: string; anchor?: "start" | "middle"; size?: number }> = ({ x, y, a, b, sub, anchor = "start", size = 104 }) => (
  <g>
    <text x={x} y={y} textAnchor={anchor} fontFamily={FONT_BRAND} fontSize={size} fill="#fff">{a}</text>
    <text x={x} y={y + size * 1.08} textAnchor={anchor} fontFamily={FONT_BRAND} fontSize={size} fill={Y}>{b}</text>
    {sub && <text x={x} y={y + size * 1.08 + 86} textAnchor={anchor} fontFamily={FONT_EN} fontSize={46} fill="#9aa8c0" letterSpacing={6}>{sub}</text>}
  </g>
);
const BannerBase: React.FC<{ children: React.ReactNode; bg?: string }> = ({ children, bg = ZTD.bg }) => (
  <AbsoluteFill><svg width={2560} height={1440} viewBox="0 0 2560 1440">
    <defs><radialGradient id="bgl" cx="50%" cy="50%" r="60%"><stop offset="0" stopColor="#1c2a44" /><stop offset="1" stopColor={bg} /></radialGradient></defs>
    <rect width={2560} height={1440} fill="url(#bgl)" />
    {children}
  </svg></AbsoluteFill>
);
/** A: mark left, slogan right, faint stopwatch ticks behind */
export const ZTDBannerA: React.FC = () => (
  <BannerBase>
    <Ticks cx={1280} cy={720} r={900} o={0.06} />
    <g transform="translate(840 742) scale(0.5)"><ZtdMark id="ba" /></g>
    <path d={`M 1130 600 V 860`} stroke="#ffffff22" strokeWidth={4} />
    <Slogan x={1200} y={680} a="Every second." b="Every step." sub="HOW THINGS REALLY HAPPEN" />
  </BannerBase>
);
/** B: centred slogan, mark small at the left, a 0 → ✓ timeline across the safe area */
export const ZTDBannerB: React.FC = () => (
  <BannerBase>
    <g transform="translate(690 735) scale(0.42)"><ZtdMark id="bb" /></g>
    <text x={1480} y={690} textAnchor="middle" fontFamily={FONT_BRAND} fontSize={100} fill="#fff">What happens,</text>
    <text x={1480} y={800} textAnchor="middle" fontFamily={FONT_BRAND} fontSize={100} fill={Y}>second by second.</text>
    <g transform="translate(1080 875)">
      <path d="M 0 0 H 840" stroke="#ffffff33" strokeWidth={8} strokeLinecap="round" />
      <path d="M 0 0 H 640" stroke={Y} strokeWidth={8} strokeLinecap="round" />
      <text x={-20} y={14} textAnchor="end" fontFamily={FONT_BRAND} fontSize={40} fill={Y}>0</text>
      <circle cx={860} cy={0} r={26} fill="none" stroke="#fff" strokeWidth={6} /><path d="M 848 0 l 9 10 l 16 -18" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" />
    </g>
  </BannerBase>
);
/** C: bold yellow speed lines rushing into the mark, slogan right */
export const ZTDBannerC: React.FC = () => (
  <BannerBase>
    <Speed x={-120} y={560} s={1.6} o={0.12} /><Speed x={1700} y={1080} s={1.4} o={0.08} />
    <g transform="translate(870 742) scale(0.5)"><ZtdMark id="bc" /></g>
    <Slogan x={1210} y={680} a="See how it" b="really happens." sub="SCIENCE · HISTORY · ENGINEERING" size={100} />
  </BannerBase>
);
/** D: yellow field with the mark in navy, slogan in navy */
export const ZTDBannerD: React.FC = () => (
  <AbsoluteFill><svg width={2560} height={1440} viewBox="0 0 2560 1440">
    <rect width={2560} height={1440} fill={Y} />
    <path d="M 1440 0 L 2560 0 L 2560 1440 L 1060 1440 Z" fill={ZTD.bg} />
    <g transform="translate(860 742) scale(0.5)"><ZtdMark id="bd" ink={ZTD.bg} accent="#fff" /></g>
    <text x={1330} y={690} fontFamily={FONT_BRAND} fontSize={104} fill="#fff">From zero</text>
    <text x={1330} y={802} fontFamily={FONT_BRAND} fontSize={104} fill={Y}>to done.</text>
    <text x={1334} y={880} fontFamily={FONT_EN} fontSize={46} fill="#c8d2e4" letterSpacing={6}>EVERY STEP, IN ORDER</text>
  </svg></AbsoluteFill>
);
