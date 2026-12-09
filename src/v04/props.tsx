import React from "react";
import { FONT_NUM } from "../fonts";
import { INK, W } from "../v01/props";
import { geo } from "../v02/props";

// Scene pieces for video 04 (Bashar al-Assad). Side views of vehicles face LEFT unless flipped,
// so anything that moves goes in the direction its nose points.

export const CITY = {
  idlib: [35.93, 36.63] as [number, number],
  aleppo: [36.2, 37.16] as [number, number],
  hama: [35.13, 36.75] as [number, number],
  homs: [34.73, 36.72] as [number, number],
  damascus: [33.51, 36.29] as [number, number],
  hmeimim: [35.41, 35.95] as [number, number],
  daraa: [32.62, 36.1] as [number, number],
  moscow: [55.75, 37.62] as [number, number],
};
const poly = (pts: [number, number][]) => pts.map(([la, lo], i) => { const [x, y] = geo(la, lo); return `${i ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`; }).join(" ") + " Z";
// the far north for the flight to Moscow: the Black Sea, the Caspian and the Russian plain
const BLACK_SEA: [number, number][] = [[41.1, 28.9], [42.0, 28.0], [43.5, 28.6], [45.0, 29.7], [46.5, 30.8], [46.6, 32.5], [45.3, 33.6], [44.4, 33.5], [45.2, 36.5], [44.6, 38.2], [43.4, 40.0], [41.6, 41.6], [41.0, 39.5], [41.4, 36.0], [42.0, 34.0], [41.0, 30.5]];
const CASPIAN: [number, number][] = [[47.0, 51.5], [46.6, 49.2], [45.0, 47.5], [43.0, 47.6], [41.0, 49.0], [38.4, 48.9], [36.7, 51.0], [37.2, 53.9], [40.0, 53.0], [42.5, 52.7], [44.5, 51.0], [45.4, 53.0], [47.0, 52.2]];
export const NorthLayer: React.FC<{ o: number }> = ({ o }) => {
  const [mx, my] = geo(CITY.moscow[0], CITY.moscow[1]);
  return (
    <g opacity={o}>
      <rect x={-1200} y={-2600} width={4200} height={2600 + geo(40, 30)[1]} fill="#d6dcc4" />
      <path d={poly(BLACK_SEA)} fill="#7fb6e0" stroke="#5a8db8" strokeWidth={6} />
      <path d={poly(CASPIAN)} fill="#7fb6e0" stroke="#5a8db8" strokeWidth={6} />
      {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={-600 + ((i * 397) % 2600)} cy={-2300 + ((i * 263) % 1600)} r={14} fill="#c6cdb2" />)}
      <circle cx={mx} cy={my} r={22} fill="#6b5a3e" stroke="#fff" strokeWidth={6} />
      <text x={mx + 40} y={my + 22} fontFamily={FONT_NUM} fontSize={70} fill="#4a3e2a">مسکو</text>
    </g>
  );
};

// ── vehicles ────────────────────────────────────────────────────────────────────────────────────────────────────
const Wheel: React.FC<{ x: number; r: number; t: number; rim?: string }> = ({ x, r, t, rim = "#9aa0a8" }) => (
  <g transform={`translate(${x} 0) rotate(${-t * 900})`}>
    <circle r={r} fill="#16161a" stroke={INK} strokeWidth={5} />
    <circle r={r * 0.55} fill={rim} stroke={INK} strokeWidth={3} />
    {[0, 72, 144, 216, 288].map((a) => <path key={a} d={`M 0 0 L ${Math.cos((a * Math.PI) / 180) * r * 0.5} ${Math.sin((a * Math.PI) / 180) * r * 0.5}`} stroke="#555" strokeWidth={4} />)}
  </g>
);
// a black 1990s Mercedes saloon, nose LEFT, ground at y=0; lights = headlight beam ahead
export const Sedan: React.FC<{ x: number; y: number; s?: number; t?: number; color?: string; lights?: boolean; rot?: number }> = ({ x, y, s = 1, t = 0, color = "#1c1f26", lights, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {lights && <path d="M -230 -50 L -760 -130 L -760 40 Z" fill="#fff4c0" opacity={0.28} />}
    <ellipse cx={0} cy={4} rx={230} ry={14} fill="#000" opacity={0.3} />
    <path d="M -235 -30 Q -238 -70 -200 -76 L -120 -82 L -60 -138 Q -48 -146 -30 -146 L 110 -146 Q 128 -146 140 -136 L 196 -84 L 228 -78 Q 240 -70 238 -30 L 232 -12 L -230 -12 Z" fill={color} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -100 -86 L -50 -132 L 30 -132 L 30 -86 Z M 44 -86 L 44 -132 L 104 -132 L 150 -86 Z" fill="#5f84a6" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -70 -92 L -40 -124 L -20 -124 L -50 -92 Z" fill="#fff" opacity={0.3} />
    <path d="M -226 -46 H 230" stroke="#9aa0a8" strokeWidth={3} opacity={0.7} />
    <rect x={-238} y={-58} width={22} height={16} rx={4} fill="#fff6c4" stroke={INK} strokeWidth={3} />
    <rect x={222} y={-60} width={16} height={18} rx={3} fill="#d63a2a" stroke={INK} strokeWidth={3} />
    <circle cx={-232} cy={-78} r={6} fill="#c8ccd2" stroke={INK} strokeWidth={2} />
    <g transform="translate(0 -12)"><Wheel x={-150} r={38} t={t} /><Wheel x={150} r={38} t={t} /></g>
  </g>
);
// police pick-up, nose LEFT, flashing red/blue bar
export const PoliceCar: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => {
  const blink = Math.floor(t * 6) % 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={230} ry={14} fill="#000" opacity={0.3} />
      <path d="M -230 -24 Q -232 -70 -196 -76 L -110 -80 L -70 -140 Q -60 -150 -44 -150 L 70 -150 Q 84 -150 92 -140 L 120 -80 L 226 -80 L 230 -24 L 224 -12 L -226 -12 Z" fill="#f2f2ee" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M -96 -84 L -62 -136 L 10 -136 L 10 -84 Z M 24 -84 L 24 -136 L 76 -136 L 102 -84 Z" fill="#5f84a6" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M -226 -52 H 226" stroke="#2b5fb0" strokeWidth={16} />
      <rect x={-40} y={-168} width={110} height={20} rx={6} fill={blink ? "#e23a2a" : "#2b6fe0"} stroke={INK} strokeWidth={4} />
      <circle cx={blink ? -10 : 40} cy={-160} r={70} fill={blink ? "#ff4a3a" : "#4a8aff"} opacity={0.3} />
      <g transform="translate(0 -12)"><Wheel x={-150} r={38} t={t} /><Wheel x={150} r={38} t={t} /></g>
    </g>
  );
};
// luxury cars, side view, nose LEFT; label pops under the car
export const LuxCar: React.FC<{ x: number; y: number; s?: number; kind: "ferrari" | "lambo" | "rolls" | "merc" | "bmw"; shine?: number }> = ({ x, y, s = 1, kind, shine = 0 }) => {
  const body = { ferrari: "#d4161c", lambo: "#f2c014", rolls: "#1d2340", merc: "#c9ccd2", bmw: "#2a5fb0" }[kind];
  const d = {
    ferrari: "M -250 -22 Q -256 -50 -220 -58 L -120 -70 Q -70 -120 -10 -124 L 60 -122 Q 120 -112 160 -76 L 236 -66 Q 252 -56 250 -22 L 244 -10 L -246 -10 Z",
    lambo: "M -256 -20 L -250 -46 L -120 -74 L -40 -122 L 70 -120 L 150 -84 L 244 -72 L 254 -20 L 246 -10 L -250 -10 Z",
    rolls: "M -246 -16 L -246 -96 L -150 -104 L -96 -166 L 140 -166 L 190 -104 L 240 -100 L 246 -16 L 240 -8 L -240 -8 Z",
    merc: "M -244 -18 Q -246 -64 -206 -72 L -120 -80 L -64 -140 L 120 -140 L 176 -84 L 236 -78 Q 248 -60 246 -18 L 240 -8 L -240 -8 Z",
    bmw: "M -246 -18 Q -248 -62 -208 -70 L -124 -78 L -70 -134 L 116 -134 L 170 -82 L 238 -76 Q 250 -58 248 -18 L 242 -8 L -242 -8 Z",
  }[kind];
  const win = {
    ferrari: "M -100 -74 Q -60 -112 -6 -114 L 50 -112 Q 96 -104 120 -80 Z",
    lambo: "M -96 -78 L -34 -112 L 60 -110 L 120 -84 Z",
    rolls: "M -132 -106 L -88 -156 L 20 -156 L 20 -106 Z M 34 -106 L 34 -156 L 132 -156 L 174 -106 Z",
    merc: "M -106 -84 L -58 -130 L 26 -130 L 26 -84 Z M 40 -84 L 40 -130 L 112 -130 L 158 -84 Z",
    bmw: "M -110 -82 L -62 -124 L 24 -124 L 24 -82 Z M 38 -82 L 38 -124 L 108 -124 L 152 -82 Z",
  }[kind];
  const r = kind === "rolls" ? 44 : 38;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={6} rx={250} ry={14} fill="#000" opacity={0.35} />
      <path d={d} fill={body} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d={win} fill="#3a4a5e" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d={d} fill="#fff" opacity={0.08 + 0.12 * shine} transform="translate(0 -6) scale(1 0.6)" />
      {kind === "rolls" && <><rect x={-262} y={-96} width={22} height={70} rx={4} fill="#e8e8ea" stroke={INK} strokeWidth={4} /><path d="M -254 -100 l -6 -18 l 10 4 Z" fill="#e8e8ea" stroke={INK} strokeWidth={2} /></>}
      {kind === "ferrari" && <path d="M 40 -56 h 70" stroke="#000" strokeWidth={14} strokeLinecap="round" opacity={0.6} />}
      {kind === "lambo" && <path d="M 30 -60 L 110 -70 L 110 -44 Z" fill="#111" opacity={0.7} />}
      <rect x={-252} y={-48} width={22} height={12} rx={3} fill="#fff6c4" stroke={INK} strokeWidth={3} />
      <rect x={232} y={-50} width={16} height={14} rx={3} fill="#d63a2a" stroke={INK} strokeWidth={3} />
      <g transform="translate(0 -8)"><Wheel x={-158} r={r} t={0} rim={kind === "lambo" ? "#2a2a2a" : "#c9ccd2"} /><Wheel x={158} r={r} t={0} rim={kind === "lambo" ? "#2a2a2a" : "#c9ccd2"} /></g>
    </g>
  );
};

// ── places ──────────────────────────────────────────────────────────────────────────────────────────────────────
// bombed-out apartment blocks: a row of broken silhouettes with holes and rebar
export const Ruins: React.FC<{ y: number; color?: string; seed?: number; s?: number; x0?: number }> = ({ y, color = "#7a6a5a", seed = 0, s = 1, x0 = -60 }) => (
  <g transform={`translate(${x0} ${y}) scale(${s})`}>
    {Array.from({ length: 7 }, (_, i) => {
      const w = 150 + ((i * 53 + seed * 31) % 70), h = 300 + ((i * 97 + seed * 41) % 320), x = i * 175;
      const bite = 40 + ((i * 29 + seed) % 90);
      return (
        <g key={i}>
          <path d={`M ${x} 0 V ${-h} L ${x + w * 0.3} ${-h + bite * 0.5} L ${x + w * 0.5} ${-h - 20} L ${x + w * 0.7} ${-h + bite} L ${x + w} ${-h + bite * 0.6} V 0 Z`} fill={color} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          {Array.from({ length: Math.floor(h / 80) }, (_, r) => [0.22, 0.62].map((c, k) => (
            <rect key={`${r}-${k}`} x={x + w * c} y={-h + bite + 30 + r * 80} width={w * 0.2} height={40} fill={(r + k + i) % 3 === 0 ? "#1d1512" : "#4a3e34"} opacity={-h + bite + 30 + r * 80 < -40 ? 1 : 0} />
          )))}
          <path d={`M ${x + w * 0.5} ${-h - 20} l 6 -30 M ${x + w * 0.62} ${-h + bite * 0.8} l 10 -26`} stroke="#3a3a3a" strokeWidth={4} />
        </g>
      );
    })}
  </g>
);
// rising smoke column
export const Smoke: React.FC<{ x: number; y: number; t: number; s?: number; dark?: boolean }> = ({ x, y, t, s = 1, dark = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 7 }, (_, i) => {
      const k = ((t * 0.35 + i / 7) % 1);
      return <circle key={i} cx={Math.sin(i * 2 + t) * 30 + k * 60} cy={-k * 520} r={50 + k * 110} fill={dark ? "#3c3632" : "#9a928a"} opacity={0.55 * (1 - k)} />;
    })}
  </g>
);
// the People's Palace on Mount Mezzeh: a long flat stone block with a colonnade, on a hill
export const HillPalace: React.FC<{ x: number; y: number; s?: number; night?: boolean; lit?: number }> = ({ x, y, s = 1, night, lit = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -700 120 Q -350 -40 0 -40 Q 350 -40 700 120 Z" fill={night ? "#22283a" : "#b8a37a"} stroke={INK} strokeWidth={6} />
    <rect x={-380} y={-250} width={760} height={210} fill={night ? "#5a5e70" : "#e9dcc0"} stroke={INK} strokeWidth={7} />
    <rect x={-410} y={-280} width={820} height={34} fill={night ? "#4a4e60" : "#d6c6a2"} stroke={INK} strokeWidth={6} />
    {Array.from({ length: 13 }, (_, i) => <rect key={i} x={-350 + i * 56} y={-240} width={22} height={196} fill={night ? "#6a6e80" : "#f6eedc"} stroke={INK} strokeWidth={3} />)}
    {Array.from({ length: 12 }, (_, i) => <rect key={`w${i}`} x={-322 + i * 56} y={-200} width={28} height={110} fill={night ? (i % 4 === 1 ? `rgba(255,220,140,${lit})` : "#2a2e3e") : "#7a8aa0"} />)}
    <rect x={-60} y={-110} width={120} height={70} fill={night ? "#2a2e3e" : "#6a5a44"} stroke={INK} strokeWidth={4} />
  </g>
);
// a heavy iron prison door pair; open 0..1 swings both leaves outward (light pours in from behind)
export const PrisonDoors: React.FC<{ x: number; y: number; w: number; h: number; open: number }> = ({ x, y, w, h, open }) => {
  const leaf = (k: number) => {
    const sx = Math.cos(open * 1.35);
    return (
      <g transform={`translate(${x + k * w / 2} ${y}) scale(${k * sx} 1)`}>
        <rect x={-w / 2} y={-h} width={w / 2} height={h} fill="#4a4f55" stroke={INK} strokeWidth={6} />
        {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={-w / 2 + 22} cy={-h + 40 + i * (h - 80) / 5} r={7} fill="#2e3236" />)}
        {Array.from({ length: 6 }, (_, i) => <circle key={`r${i}`} cx={-28} cy={-h + 40 + i * (h - 80) / 5} r={7} fill="#2e3236" />)}
        <rect x={-w / 2 + 50} y={-h * 0.72} width={w / 2 - 100} height={h * 0.18} fill="#1d1f22" stroke={INK} strokeWidth={4} />
        {Array.from({ length: 4 }, (_, i) => <path key={`b${i}`} d={`M ${-w / 2 + 70 + i * (w / 2 - 140) / 3} ${-h * 0.72} V ${-h * 0.54}`} stroke="#6a7076" strokeWidth={6} />)}
        <path d={`M ${-w / 2} ${-h * 0.4} H 0`} stroke="#3a3e43" strokeWidth={10} />
      </g>
    );
  };
  return <g>{leaf(-1)}{leaf(1)}</g>;
};
// onion domes of Moscow (generic cathedral silhouette), snow on every ledge
export const Domes: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const dome = (dx: number, base: number, r: number, c: string, stripe: string) => (
    <g key={dx}>
      <rect x={dx - r * 0.55} y={base - r * 2.2} width={r * 1.1} height={r * 2.2} fill="#e8ddc8" stroke={INK} strokeWidth={4} />
      <path d={`M ${dx - r * 0.75} ${base - r * 2.2} C ${dx - r * 1.1} ${base - r * 3.1} ${dx - r * 0.2} ${base - r * 3.4} ${dx} ${base - r * 3.9} C ${dx + r * 0.2} ${base - r * 3.4} ${dx + r * 1.1} ${base - r * 3.1} ${dx + r * 0.75} ${base - r * 2.2} Z`} fill={c} stroke={INK} strokeWidth={4} />
      <path d={`M ${dx - r * 0.5} ${base - r * 2.5} Q ${dx} ${base - r * 3.2} ${dx + r * 0.2} ${base - r * 3.7} M ${dx + r * 0.5} ${base - r * 2.5} Q ${dx} ${base - r * 3.2} ${dx - r * 0.2} ${base - r * 3.7}`} stroke={stripe} strokeWidth={r * 0.18} fill="none" />
      <path d={`M ${dx} ${base - r * 3.9} V ${base - r * 4.5} M ${dx - r * 0.2} ${base - r * 4.3} H ${dx + r * 0.2}`} stroke="#d8b84a" strokeWidth={4} />
      <path d={`M ${dx - r * 0.75} ${base - r * 2.2} Q ${dx} ${base - r * 2.35} ${dx + r * 0.75} ${base - r * 2.2}`} stroke="#fff" strokeWidth={6} fill="none" />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-300} y={-120} width={600} height={120} fill="#c9a98a" stroke={INK} strokeWidth={5} />
      <path d="M -300 -120 H 300" stroke="#fff" strokeWidth={8} />
      {dome(-220, -120, 46, "#3a8a5a", "#f2e6c4")}
      {dome(-110, -120, 56, "#d8423a", "#f6e9c8")}
      {dome(0, -120, 74, "#e2a83a", "#7a3a2a")}
      {dome(110, -120, 56, "#2a6ab0", "#f6e9c8")}
      {dome(220, -120, 46, "#8a3a8a", "#f2e6c4")}
    </g>
  );
};
export const Snow: React.FC<{ t: number; n?: number; o?: number }> = ({ t, n = 70, o = 0.9 }) => (
  <g opacity={o}>
    {Array.from({ length: n }, (_, i) => {
      const x = (i * 137.5 + Math.sin(t * 0.8 + i) * 30) % W;
      const y = ((i * 211) % 1920 + t * (60 + (i % 5) * 20)) % 1920;
      return <circle key={i} cx={x} cy={y} r={3 + (i % 4)} fill="#fff" />;
    })}
  </g>
);
// helmet and a dropped uniform jacket on the ground (the army walking away)
export const Helmet: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -50 0 Q -50 -50 0 -52 Q 50 -50 50 0 Z" fill="#5a6236" stroke={INK} strokeWidth={5} />
    <path d="M -60 0 H 60" stroke={INK} strokeWidth={8} strokeLinecap="round" />
  </g>
);
export const Jacket: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -70 0 L -90 -30 L -40 -46 L 0 -36 L 40 -46 L 92 -26 L 70 0 L 40 -6 L -40 -6 Z" fill="#6a6f3c" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {[-30, 10, 40].map((cx) => <circle key={cx} cx={cx} cy={-26} r={9} fill="#4c5128" />)}
  </g>
);
// a spray can
export const Spray: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-14} y={-50} width={28} height={60} rx={6} fill="#e23a2a" stroke={INK} strokeWidth={4} />
    <rect x={-6} y={-62} width={12} height={12} fill="#ddd" stroke={INK} strokeWidth={3} />
  </g>
);
// an office desk with a phone and papers
export const Desk: React.FC<{ x: number; y: number; s?: number; ring?: number }> = ({ x, y, s = 1, ring = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-260} y={-20} width={520} height={30} fill="#7a4e2c" stroke={INK} strokeWidth={6} />
    <rect x={-240} y={10} width={480} height={170} fill="#5e3a20" stroke={INK} strokeWidth={6} />
    <rect x={-200} y={-40} width={110} height={20} fill="#f4efe4" stroke={INK} strokeWidth={3} transform="rotate(-4 -145 -30)" />
    <rect x={-190} y={-52} width={110} height={14} fill="#f4efe4" stroke={INK} strokeWidth={3} transform="rotate(3 -135 -45)" />
    <g transform={`translate(140 -30) rotate(${ring ? Math.sin(ring * 60) * 6 : 0})`}>
      <path d="M -50 10 L -40 -20 H 40 L 50 10 Z" fill="#2a2a2e" stroke={INK} strokeWidth={4} />
      <path d="M -54 -26 Q 0 -50 54 -26 L 46 -16 Q 0 -34 -46 -16 Z" fill="#1d1d20" stroke={INK} strokeWidth={4} />
    </g>
    {ring > 0 && [0, 1].map((k) => <path key={k} d={`M ${200 + k * 22} -70 q 12 -14 0 -28`} stroke="#ffcc33" strokeWidth={6} fill="none" strokeLinecap="round" />)}
  </g>
);
// asylum certificate (a document with a stamp)
export const Document: React.FC<{ x: number; y: number; s?: number; rot?: number; stamp?: number; title?: string }> = ({ x, y, s = 1, rot = 0, stamp = 0, title = "پناهندگی" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-120} y={-160} width={240} height={320} rx={10} fill="#fbf7ee" stroke={INK} strokeWidth={6} />
    <text x={0} y={-104} textAnchor="middle" fontFamily={FONT_NUM} fontSize={42} fill={INK}>{title}</text>
    {[-50, -14, 22, 58].map((ly) => <path key={ly} d={`M -84 ${ly} H 84`} stroke="#b8ae9c" strokeWidth={8} strokeLinecap="round" />)}
    {stamp > 0 && (
      <g transform={`translate(40 110) rotate(-14) scale(${1 + (1 - stamp) * 0.8})`} opacity={stamp}>
        <circle r={46} fill="none" stroke="#c0392b" strokeWidth={7} />
        <text x={0} y={12} textAnchor="middle" fontFamily={FONT_NUM} fontSize={30} fill="#c0392b">تأیید</text>
      </g>
    )}
  </g>
);
