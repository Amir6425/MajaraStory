import React from "react";
import { FONT_NUM } from "../fonts";
import { INK } from "../v01/props";

// ── map of Libya and its neighbours (stylised). geo(lat, lon) → stage px.
export const geo = (lat: number, lon: number): [number, number] => [(lon - 7) * 38, (40 - lat) * 44 + 400];
const poly = (pts: [number, number][]) => pts.map(([la, lo], i) => `${i ? "L" : "M"} ${geo(la, lo).map((v) => v.toFixed(1)).join(" ")}`).join(" ") + " Z";

const COAST: [number, number][] = [
  [37.0, 7], [36.9, 8.6], [37.3, 9.9], [37.0, 11.1], [35.7, 10.8], [34.5, 10.1], [33.8, 11.0], [33.17, 11.56], [32.9, 13.2], [32.4, 15.1],
  [31.3, 15.9], [31.2, 16.6], [30.3, 18.9], [31.0, 20.0], [32.1, 20.1], [32.9, 21.7], [32.7, 23.1], [32.08, 24.0], [31.6, 25.15], [31.5, 27.2],
  [31.2, 29.9], [31.5, 32.3], [31.2, 34.2], [32.5, 34.9], [36.0, 35.9], [36.8, 36.2], [36.6, 34.6], [36.2, 33.5], [36.4, 32.0], [36.8, 30.6],
  [36.2, 29.6], [36.7, 28.0], [37.5, 27.2], [38.4, 26.8], [39.5, 26.2], [40.5, 26.0], [40.9, 26.0],
];
const SEA: [number, number][] = [...COAST, [42, 26], [42, 19.4], [40.5, 19.4], [39.6, 20.0], [38.3, 21.3], [37.0, 21.6], [36.4, 22.5], [37.0, 22.4], [38.0, 24.0], [39.5, 23.0], [40.5, 24.0], [42, 24.0], [42, 7]];
const GREECE: [number, number][] = [[42, 19.4], [40.5, 19.4], [39.6, 20.0], [38.3, 21.3], [37.0, 21.6], [36.4, 22.5], [37.0, 22.4], [38.0, 24.0], [39.5, 23.0], [40.5, 24.0], [42, 24.0]];
const SICILY: [number, number][] = [[38.3, 12.4], [38.2, 15.6], [37.0, 15.3], [36.7, 15.1], [37.1, 13.0], [37.6, 12.4]];
const ITALY: [number, number][] = [[42, 11.5], [41.2, 13.5], [40.0, 15.6], [38.9, 16.2], [38.0, 15.7], [38.9, 16.6], [40.1, 18.5], [41.0, 17.2], [42, 15.5]];
const CRETE: [number, number][] = [[35.6, 23.6], [35.5, 26.3], [35.0, 26.2], [35.2, 23.5]];
const LIBYA: [number, number][] = [
  [33.17, 11.56], [32.9, 13.2], [32.4, 15.1], [31.3, 15.9], [31.2, 16.6], [30.3, 18.9], [31.0, 20.0], [32.1, 20.1], [32.9, 21.7], [32.7, 23.1],
  [32.08, 24.0], [31.6, 25.15], [29.5, 25.0], [22.0, 25.0], [20.0, 24.0], [19.5, 24.0], [23.4, 15.0], [23.0, 14.2], [22.5, 14.2], [23.5, 11.5],
  [24.3, 10.2], [26.5, 9.4], [30.2, 9.5], [31.5, 10.1], [32.2, 11.5],
];
const TUNISIA: [number, number][] = [[37.3, 9.9], [37.0, 11.1], [35.7, 10.8], [34.5, 10.1], [33.8, 11.0], [33.17, 11.56], [32.2, 11.5], [31.5, 10.1], [30.2, 9.5], [32.0, 8.4], [34.5, 8.3], [36.9, 8.6]];
const EGYPT: [number, number][] = [[31.6, 25.15], [31.5, 27.2], [31.2, 29.9], [31.5, 32.3], [31.2, 34.2], [29.5, 34.9], [22.0, 36.9], [22.0, 25.0], [29.5, 25.0]];
export const CITIES = {
  tripoli: [32.9, 13.18] as [number, number],
  benghazi: [32.12, 20.07] as [number, number],
  sirte: [31.2, 16.59] as [number, number],
  misrata: [32.38, 15.09] as [number, number],
  turkey: [37.6, 31.5] as [number, number],
  tunis: [36.8, 10.18] as [number, number],
  cairo: [30.04, 31.24] as [number, number],
};

export const LibyaMap: React.FC<{ labels?: boolean; hiLibya?: number; red?: { tunisia?: number; egypt?: number; libya?: number } }> = ({ labels = true, hiLibya = 0, red = {} }) => {
  const lab = (la: number, lo: number, t: string, s = 54, c = "#6b5a3e") => { const [x, y] = geo(la, lo); return <text x={x} y={y} textAnchor="middle" fontFamily={FONT_NUM} fontSize={s} fill={c} opacity={0.75}>{t}</text>; };
  const mix = (k = 0, base: string) => (k > 0 ? `rgba(226,55,43,${0.25 + k * 0.5})` : base);
  return (
    <g>
      <rect x={-3000} y={-3000} width={8000} height={8000} fill="#e2d4b2" />
      {Array.from({ length: 50 }, (_, i) => <path key={`g${i}`} d={`M ${-1500 + i * 120} -1500 V 5000 M -1500 ${-1500 + i * 120} H 5000`} stroke="#d4c49e" strokeWidth={2} />)}
      <path d={poly(TUNISIA)} fill={mix(red.tunisia, "#ead9b4")} stroke="#8a7d5c" strokeWidth={4} strokeLinejoin="round" />
      <path d={poly(EGYPT)} fill={mix(red.egypt, "#ead9b4")} stroke="#8a7d5c" strokeWidth={4} strokeLinejoin="round" />
      <path d={poly(LIBYA)} fill={red.libya ? mix(red.libya, "") : hiLibya ? `rgba(240,196,120,${0.6 + hiLibya * 0.4})` : "#f1e2bf"} stroke="#8a7d5c" strokeWidth={5} strokeLinejoin="round" />
      <path d={poly(SEA)} fill="#7fb6e0" stroke="#5a8db8" strokeWidth={4} strokeLinejoin="round" />
      <path d={poly(GREECE)} fill="#d6d9b4" stroke="#8a7d5c" strokeWidth={4} strokeLinejoin="round" />
      <path d={poly(ITALY)} fill="#d6d9b4" stroke="#8a7d5c" strokeWidth={4} strokeLinejoin="round" />
      <path d={poly(SICILY)} fill="#d6d9b4" stroke="#8a7d5c" strokeWidth={4} strokeLinejoin="round" />
      <path d={poly(CRETE)} fill="#d6d9b4" stroke="#8a7d5c" strokeWidth={4} strokeLinejoin="round" />
      {labels && (
        <g>
          {lab(27.0, 17.5, "لیبی", 90, "#7a6440")}
          {lab(34.0, 9.4, "تونس", 40)}
          {lab(27.0, 30.0, "مصر", 64)}
          {lab(38.6, 32.5, "ترکیه", 58, "#6b7050")}
          {lab(34.2, 18.0, "دریای مدیترانه", 40, "#3e6f9a")}
        </g>
      )}
    </g>
  );
};

export const Pin: React.FC<{ at: [number, number]; k: number; label?: string; color?: string; s?: number; side?: "up" | "left" | "right" | "down" }> = ({ at, k, label, color = "#e2372b", s = 1, side = "up" }) => {
  if (k <= 0) return null;
  const [x, y] = geo(at[0], at[1]);
  const lw = label ? label.length * 24 * s + 50 : 0;
  const lx = side === "left" ? -lw / 2 - 60 * s : side === "right" ? lw / 2 + 60 * s : 0;
  const ly = side === "up" ? -150 * s : side === "down" ? 60 * s : -64 * s;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <ellipse cx={0} cy={4} rx={18 * s} ry={7 * s} fill="#000" opacity={0.25} />
      <g transform={`scale(${s})`}>
        <path d="M 0 0 C -10 -24 -34 -40 -34 -64 A 34 34 0 1 1 34 -64 C 34 -40 10 -24 0 0 Z" fill={color} stroke={INK} strokeWidth={6} />
        <circle cx={0} cy={-64} r={13} fill="#fff" stroke={INK} strokeWidth={4} />
      </g>
      {label && (
        <g transform={`translate(${lx} ${ly})`}>
          <rect x={-lw / 2} y={-34 * s} width={lw} height={62 * s} rx={16 * s} fill="#fff" stroke={INK} strokeWidth={5} />
          <text x={0} y={12 * s} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={38 * s} fill={INK}>{label}</text>
        </g>
      )}
    </g>
  );
};

// ── vehicles and aircraft (side views face LEFT unless flipped)
export const Plane: React.FC<{ x: number; y: number; s?: number; rot?: number; color?: string; flip?: boolean }> = ({ x, y, s = 1, rot = 0, color = "#f4f1ea", flip }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`}>
    <path d="M -150 0 Q -150 -22 -120 -24 L 120 -20 L 160 -60 L 180 -60 L 160 -16 Q 176 -4 160 8 L -120 20 Q -150 18 -150 0 Z" fill={color} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -20 0 L 40 70 L 70 70 L 40 0 Z M -10 -10 L 30 -50 L 50 -50 L 34 -10 Z" fill="#c9c4b6" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    {Array.from({ length: 7 }, (_, i) => <circle key={i} cx={-100 + i * 30} cy={-6} r={5} fill="#5a7a9a" />)}
  </g>
);
export const Jet: React.FC<{ x: number; y: number; s?: number; rot?: number; flip?: boolean }> = ({ x, y, s = 1, rot = 0, flip }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`}>
    <path d="M -170 0 L -110 -16 L 110 -16 L 150 -70 L 172 -70 L 160 -14 L 176 0 L 160 14 L 110 16 L -110 16 Z" fill="#6f7a86" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -30 0 L 60 80 L 90 80 L 50 0 Z" fill="#5c6670" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -130 -8 Q -110 -26 -80 -16 Z" fill="#2c3a4a" stroke={INK} strokeWidth={3} />
    <path d="M 176 -6 L 230 -2 L 230 4 L 176 8 Z" fill="#ffb84a" opacity={0.85} />
  </g>
);
// top-down drone (Predator-like) with a red tail light
export const Drone: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M 0 -90 Q 14 -80 14 -40 L 14 60 L 34 90 L -34 90 L -14 60 L -14 -40 Q -14 -80 0 -90 Z" fill="#8a929c" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -170 -10 L 170 -10 L 170 6 L -170 6 Z" fill="#9aa2ac" stroke={INK} strokeWidth={5} />
    <circle cx={0} cy={-62} r={10} fill="#2c3a4a" />
    <circle cx={0} cy={92} r={7} fill="#ff3b30" />
  </g>
);
export const Pickup: React.FC<{ x: number; y: number; s?: number; color?: string; flip?: boolean; t?: number }> = ({ x, y, s = 1, color = "#e8e4da", flip, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M -150 -10 L -150 -60 L -40 -60 L -10 -110 L 80 -110 L 110 -60 L 150 -56 L 150 -10 Z" fill={color} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 0 -100 L 70 -100 L 92 -62 L -16 -62 Z" fill="#7aa3c4" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    {/* heavy gun on the back */}
    <path d="M -110 -60 L -110 -96 M -130 -100 L -30 -112" stroke="#2a2a2a" strokeWidth={9} strokeLinecap="round" />
    {[-95, 95].map((wx) => <g key={wx} transform={`translate(${wx} -6) rotate(${t * 720})`}><circle r={34} fill="#1b1b1f" stroke={INK} strokeWidth={5} /><circle r={13} fill="#777" /><path d="M -12 0 H 12" stroke="#444" strokeWidth={4} /></g>)}
  </g>
);
export const Tank: React.FC<{ x: number; y: number; s?: number; flowers?: boolean; flip?: boolean }> = ({ x, y, s = 1, flowers, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M -190 -10 Q -200 -50 -170 -60 L 170 -60 Q 200 -50 190 -10 Q 180 20 150 24 L -150 24 Q -180 20 -190 -10 Z" fill="#5a5f3a" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={-135 + i * 54} cy={-4} r={20} fill="#3a3d26" stroke={INK} strokeWidth={4} />)}
    <path d="M -110 -60 L -90 -120 L 80 -120 L 110 -60 Z" fill="#6b7046" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-330} y={-102} width={240} height={20} rx={6} fill="#5a5f3a" stroke={INK} strokeWidth={5} />
    {flowers && [[-334, -98, "#e2372b"], [-322, -110, "#ffcc33"], [-320, -86, "#ff7ab0"]].map(([fx, fy, c], i) => (
      <g key={i} transform={`translate(${fx} ${fy})`}>{Array.from({ length: 5 }, (_, k) => <circle key={k} cx={Math.cos(k * 1.26) * 9} cy={Math.sin(k * 1.26) * 9} r={7} fill={c as string} stroke={INK} strokeWidth={2} />)}<circle r={5} fill="#fff6c8" /></g>
    ))}
  </g>
);

// ── objects
export const Crate: React.FC<{ x: number; y: number; s?: number; label?: string }> = ({ x, y, s = 1, label = "سلاح" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-80} y={-60} width={160} height={120} rx={6} fill="#8a6a44" stroke={INK} strokeWidth={6} />
    <path d="M -80 -60 L 80 60 M 80 -60 L -80 60" stroke="#6b5132" strokeWidth={8} />
    <rect x={-62} y={-22} width={124} height={44} rx={6} fill="#ffcc33" stroke={INK} strokeWidth={4} />
    <text x={0} y={12} textAnchor="middle" fontFamily={FONT_NUM} fontSize={30} fill={INK}>{label}</text>
  </g>
);
export const GreenBook: React.FC<{ x: number; y: number; s?: number; open?: number; rot?: number }> = ({ x, y, s = 1, open = 0, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {open > 0 && <path d={`M 0 -120 L ${-170 * open} -110 L ${-170 * open} 120 L 0 130 Z`} fill="#f4efe0" stroke={INK} strokeWidth={5} />}
    {open > 0 && Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-150 * open} ${-80 + i * 30} L ${-20 * open} ${-84 + i * 30}`} stroke="#b9b09a" strokeWidth={4} />)}
    <path d="M 0 -120 L 170 -110 L 170 120 L 0 130 Z" fill="#1f8a3a" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M 0 -120 L -10 -114 L -10 134 L 0 130 Z" fill="#17692c" stroke={INK} strokeWidth={4} />
    <text x={86} y={-20} textAnchor="middle" fontFamily={FONT_NUM} fontSize={40} fill="#f4f1ea">الكتاب</text>
    <text x={86} y={34} textAnchor="middle" fontFamily={FONT_NUM} fontSize={52} fill="#ffcc33">الأخضر</text>
  </g>
);
export const BedouinTent: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -300 0 L -240 -150 L -80 -190 L 0 -230 L 80 -190 L 240 -150 L 300 0 Z" fill="#efe4cc" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${-270 + i * 77} -20 L ${-262 + i * 77} -60`} stroke="#c9302c" strokeWidth={10} />)}
    <path d="M -300 0 L 300 0" stroke="#1f8a3a" strokeWidth={14} />
    <path d="M -60 0 L -40 -120 L 40 -120 L 60 0 Z" fill="#3a2a1e" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -300 0 L -360 40 M 300 0 L 360 40 M 0 -230 V -260" stroke="#5a4a3a" strokeWidth={5} />
  </g>
);
export const Pipe: React.FC<{ x: number; y: number; s?: number; dark?: number }> = ({ x, y, s = 1, dark = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={130} ry={130} fill="#a39d92" stroke={INK} strokeWidth={8} />
    <ellipse cx={0} cy={0} rx={100} ry={100} fill={`rgba(20,16,14,${dark})`} stroke="#7d776c" strokeWidth={6} />
  </g>
);
export const GoldPistol: React.FC<{ x: number; y: number; s?: number; rot?: number; shine?: number }> = ({ x, y, s = 1, rot = 0, shine = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -120 -40 L 120 -40 L 130 -20 L 120 0 L -40 0 L -60 90 L -110 90 L -100 0 L -120 -10 Z" fill="#e0b43a" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -100 -30 L 110 -30" stroke="#f6d77a" strokeWidth={5} />
    <path d="M -40 0 Q -30 30 -60 30" stroke={INK} strokeWidth={5} fill="none" />
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${-98 + i * 8} 20 l -6 50`} stroke="#b8902a" strokeWidth={3} />)}
    {shine > 0 && <g opacity={shine}><path d="M 60 -70 L 66 -50 L 86 -44 L 66 -38 L 60 -18 L 54 -38 L 34 -44 L 54 -50 Z" fill="#fff" /><circle cx={60} cy={-44} r={34} fill="#fff6c8" opacity={0.35} /></g>}
  </g>
);
export const Rat: React.FC<{ x: number; y: number; s?: number; flip?: boolean }> = ({ x, y, s = 1, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M 60 10 Q 120 20 140 -20" stroke="#c48a8a" strokeWidth={8} fill="none" strokeLinecap="round" />
    <ellipse cx={0} cy={0} rx={70} ry={40} fill="#8a8580" stroke={INK} strokeWidth={5} />
    <path d="M -60 -10 L -110 6 L -60 26 Z" fill="#8a8580" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <circle cx={-112} cy={6} r={7} fill="#e08c9a" />
    <circle cx={-40} cy={-36} r={20} fill="#c48a8a" stroke={INK} strokeWidth={4} />
    <circle cx={-72} cy={-2} r={5} fill={INK} />
  </g>
);
export const TV: React.FC<{ x: number; y: number; w: number; h: number; children?: React.ReactNode; id: string }> = ({ x, y, w, h, children, id }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-30} y={-30} width={w + 60} height={h + 90} rx={36} fill="#3a3530" stroke={INK} strokeWidth={8} />
    <defs><clipPath id={id}><rect width={w} height={h} rx={14} /></clipPath></defs>
    <g clipPath={`url(#${id})`}>{children}</g>
    <rect width={w} height={h} rx={14} fill="none" stroke={INK} strokeWidth={6} />
    {Array.from({ length: Math.floor(h / 8) }, (_, i) => <path key={i} d={`M 0 ${i * 8} H ${w}`} stroke="#000" strokeWidth={1.5} opacity={0.12} />)}
    <circle cx={w - 40} cy={h + 30} r={14} fill="#777" stroke={INK} strokeWidth={4} />
    <path d={`M ${w * 0.3} ${h + 60} L ${w * 0.2} ${h + 130} M ${w * 0.7} ${h + 60} L ${w * 0.8} ${h + 130}`} stroke={INK} strokeWidth={10} strokeLinecap="round" />
  </g>
);

// ── convoy / strike set (V03 S15–S16)
// a Land Cruiser / technical seen from the front, driving at the camera. Ground contact at y=0, ~280 wide.
export const FrontCar: React.FC<{ x: number; y: number; s: number; color?: string; gun?: boolean; flag?: boolean; t?: number; lights?: boolean }> = ({ x, y, s, color = "#e9e4d8", gun, flag, t = 0, lights }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={170} ry={22} fill="#000" opacity={0.22} />
    {/* dust kicked up behind */}
    {[-1, 1].map((k) => <circle key={k} cx={k * 150} cy={-40} r={70 + 10 * Math.sin(t * 9 + k)} fill="#e6cf9e" opacity={0.55} />)}
    {[-105, 105].map((wx) => <rect key={wx} x={wx - 26} y={-58} width={52} height={60} rx={12} fill="#1b1b1f" stroke={INK} strokeWidth={5} />)}
    <path d="M -132 -48 L -132 -118 Q -130 -128 -118 -130 L 118 -130 Q 130 -128 132 -118 L 132 -48 Z" fill={color} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -100 -130 L -86 -212 Q -84 -220 -74 -220 L 74 -220 Q 84 -220 86 -212 L 100 -130 Z" fill={color} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -86 -136 L -74 -206 L 74 -206 L 86 -136 Z" fill="#6d97ba" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -60 -140 L -30 -202 L -6 -202 L -36 -140 Z" fill="#fff" opacity={0.35} />
    {/* driver + passenger heads */}
    <circle cx={-38} cy={-160} r={18} fill="#3a2e28" opacity={0.75} /><circle cx={40} cy={-160} r={18} fill="#3a2e28" opacity={0.75} />
    <rect x={-60} y={-112} width={120} height={36} rx={6} fill="#2a2a2e" stroke={INK} strokeWidth={4} />
    {[-96, -84, -72].map((gy, i) => <path key={i} d={`M -54 ${gy + 2} H 54`} stroke="#555" strokeWidth={4} />)}
    {[-1, 1].map((k) => (
      <g key={k}>
        <rect x={k > 0 ? 70 : -120} y={-112} width={50} height={30} rx={8} fill={lights ? "#fff6c4" : "#f0e6b8"} stroke={INK} strokeWidth={4} />
        {lights && <circle cx={k * 95} cy={-97} r={60} fill="#fff6c4" opacity={0.25} />}
      </g>
    ))}
    <rect x={-140} y={-62} width={280} height={22} rx={8} fill="#8a8a86" stroke={INK} strokeWidth={5} />
    <rect x={-30} y={-58} width={60} height={14} fill="#f4f1e6" stroke={INK} strokeWidth={3} />
    {/* side mirrors */}
    {[-1, 1].map((k) => <rect key={`m${k}`} x={k > 0 ? 100 : -126} y={-150} width={26} height={22} rx={5} fill={color} stroke={INK} strokeWidth={4} />)}
    {/* roof rack / heavy gun on the back */}
    <rect x={-80} y={-232} width={160} height={12} rx={4} fill="#4a4a4a" stroke={INK} strokeWidth={4} />
    {gun && (
      <g>
        <path d="M 30 -232 L 30 -270" stroke="#2a2a2a" strokeWidth={12} strokeLinecap="round" />
        <path d="M 30 -272 L -10 -296" stroke="#2a2a2a" strokeWidth={14} strokeLinecap="round" />
        <path d="M -20 -300 L -70 -326" stroke="#2a2a2a" strokeWidth={8} strokeLinecap="round" />
        <rect x={6} y={-292} width={36} height={22} rx={4} fill="#3a3a3a" stroke={INK} strokeWidth={3} />
      </g>
    )}
    {flag && (
      <g>
        <path d="M -110 -130 L -110 -330" stroke="#5a4a3a" strokeWidth={6} strokeLinecap="round" />
        <path d={`M -110 -330 Q -60 ${-342 + 8 * Math.sin(t * 8)} -10 -330 L -10 ${-275 + 6 * Math.sin(t * 8 + 1)} Q -60 ${-286 + 8 * Math.sin(t * 8 + 1)} -110 -276 Z`} fill="#1f9d43" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      </g>
    )}
  </g>
);

// Dassault Rafale side view, nose to the right; French roundel and tricolour fin flash; afterburner
export const Rafale: React.FC<{ x: number; y: number; s?: number; rot?: number; t?: number }> = ({ x, y, s = 1, rot = 0, t = 0 }) => {
  const fl = 0.85 + 0.15 * Math.sin(t * 60);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d={`M -206 -10 L ${-206 - 150 * fl} 0 L -206 12 Z`} fill="#ff9d2e" opacity={0.85} />
      <path d={`M -206 -5 L ${-206 - 80 * fl} 1 L -206 7 Z`} fill="#fff3b0" />
      <path d="M -150 16 L -175 46 L 30 26 L 70 12 Z" fill="#6c7682" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M -206 -8 L -176 -22 L 100 -26 Q 180 -22 250 0 Q 180 14 100 18 L -176 18 L -206 10 Z" fill="#9aa3ad" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 250 0 L 290 1 L 250 3 Z" fill={INK} />
      <path d="M -130 -22 L -184 -110 L -208 -110 L -196 -22 Z" fill="#8f99a3" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M -186 -74 L -199 -74 L -203 -96 L -191 -96 Z" fill="#2a4fa0" /><path d="M -180 -62 L -196 -62 L -199 -74 L -186 -74 Z" fill="#fff" /><path d="M -174 -50 L -193 -50 L -196 -62 L -180 -62 Z" fill="#e2372b" />
      <path d="M 70 -22 Q 120 -54 190 -16 Z" fill="#35577a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 100 -26 Q 125 -44 150 -36" stroke="#fff" strokeWidth={4} opacity={0.5} fill="none" />
      <path d="M 120 -6 L 70 -4 L 60 -18 Z" fill="#7c8690" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 70 4 L 20 6 L 20 20 L 64 16 Z" fill="#2c3440" />
      <circle cx={-60} cy={-2} r={15} fill="#2a4fa0" /><circle cx={-60} cy={-2} r={10} fill="#fff" /><circle cx={-60} cy={-2} r={5} fill="#e2372b" />
      <path d="M -120 30 L 40 22" stroke="#4a5058" strokeWidth={8} strokeLinecap="round" />
      <path d="M -60 34 L -60 42 M -10 30 L -10 38" stroke="#3a3f46" strokeWidth={5} />
    </g>
  );
};

// MQ-1 Predator side view, nose to the right: bulbous nose, long thin wing, inverted-V tail, pusher prop, Hellfire
export const PredatorSide: React.FC<{ x: number; y: number; s?: number; rot?: number; t?: number }> = ({ x, y, s = 1, rot = 0, t = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -40 2 L 60 2 L 50 10 L -50 10 Z" fill="#7d858e" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -200 0 Q -205 -10 -180 -14 L 120 -16 Q 200 -24 220 6 Q 200 26 120 20 L -180 12 Q -205 10 -200 0 Z" fill="#c9ced4" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 130 -16 Q 200 -22 214 0 L 130 -2 Z" fill="#aeb4bb" />
    <path d="M -170 -8 L -215 -62 L -228 -60 L -195 -6 Z M -170 10 L -215 56 L -228 52 L -195 10 Z" fill="#b5bbc2" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <ellipse cx={-212} cy={2} rx={6} ry={40 + 6 * Math.sin(t * 70)} fill="#555" opacity={0.45} />
    <path d="M 160 22 Q 172 40 186 22" fill="#2c3a4a" stroke={INK} strokeWidth={3} />
    <circle cx={172} cy={30} r={6} fill="#ff3b30" opacity={0.6 + 0.4 * Math.sin(t * 6)} />
    <path d="M -10 16 L 70 16" stroke="#4a4f55" strokeWidth={10} strokeLinecap="round" />
    <path d="M 70 16 L 80 16" stroke="#e2372b" strokeWidth={10} strokeLinecap="round" />
    <text x={-40} y={6} fontFamily="Arial" fontWeight={700} fontSize={16} fill="#3a4048">U.S. AIR FORCE</text>
  </g>
);

// car seen from straight above (drone feed), heading to +x
export const TopCar: React.FC<{ x: number; y: number; s?: number; rot?: number; color?: string }> = ({ x, y, s = 1, rot = 0, color = "#d8d8d0" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-48} y={-24} width={96} height={48} rx={10} fill={color} stroke="#1a1a1a" strokeWidth={4} />
    <rect x={8} y={-19} width={20} height={38} rx={4} fill="#3a3f3a" />
    <rect x={-40} y={-17} width={34} height={34} rx={3} fill="none" stroke="#1a1a1a" strokeWidth={3} />
  </g>
);

// C-17-style cargo plane, side view, nose to the left; rear ramp lowered (0..1) at the right end. Ground at y=0.
export const CargoPlane: React.FC<{ x: number; y: number; s?: number; ramp?: number; t?: number; unmarked?: boolean }> = ({ x, y, s = 1, ramp = 1, t = 0, unmarked = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={460} ry={22} fill="#000" opacity={0.18} />
    {/* landing gear */}
    {[-300, 40, 110].map((gx) => <g key={gx}><path d={`M ${gx} -70 V -26`} stroke="#3a3a3a" strokeWidth={10} /><circle cx={gx - 14} cy={-16} r={16} fill="#1b1b1f" stroke={INK} strokeWidth={4} /><circle cx={gx + 14} cy={-16} r={16} fill="#1b1b1f" stroke={INK} strokeWidth={4} /></g>)}
    <path d="M 0 -150 Q 30 -60 0 -40 L 160 -40 Q 150 -90 120 -150 Z" fill="#7c858c" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {/* fuselage */}
    <path d="M -440 -110 Q -470 -150 -420 -200 Q -380 -232 -300 -236 L 300 -236 Q 360 -236 400 -270 L 470 -270 L 460 -170 L 300 -110 Z" fill="#8f989f" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -440 -110 L 300 -110 L 300 -70 L -400 -70 Q -440 -80 -440 -110 Z" fill="#7a838a" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {/* T-tail */}
    <path d="M 330 -250 L 380 -430 L 440 -430 L 460 -270 Z" fill="#87909a" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M 340 -436 L 500 -436 L 500 -416 L 340 -420 Z" fill="#7a838a" stroke={INK} strokeWidth={5} />
    {/* cockpit windows, door, windows row */}
    <path d="M -420 -190 L -380 -214 L -340 -214 L -350 -186 Z" fill="#2e4a66" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -334 -214 L -296 -214 L -300 -186 L -344 -186 Z" fill="#2e4a66" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <rect x={-270} y={-196} width={44} height={90} rx={8} fill="#7a838a" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={-180 + i * 50} cy={-172} r={9} fill="#2e4a66" stroke={INK} strokeWidth={3} />)}
    {/* high wing + 2 visible engines */}
    <path d="M -160 -236 L 160 -236 L 230 -250 L -120 -250 Z" fill="#6f777e" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {[-90, 90].map((ex) => (
      <g key={ex} transform={`translate(${ex} -206)`}>
        <path d="M 0 -30 L 0 -8" stroke="#555" strokeWidth={10} />
        <rect x={-62} y={-8} width={124} height={44} rx={20} fill="#9aa2a9" stroke={INK} strokeWidth={5} />
        <ellipse cx={-62} cy={14} rx={10} ry={20} fill="#2a2a2e" stroke={INK} strokeWidth={4} />
        <ellipse cx={-62} cy={14} rx={4} ry={16 * Math.abs(Math.cos(t * 30))} fill="#777" />
      </g>
    ))}
    {!unmarked && <>
    {/* US roundel + text */}
    <g transform="translate(120 -170)">
      <circle r={30} fill="#1c2f6b" stroke={INK} strokeWidth={3} />
      <rect x={-56} y={-9} width={112} height={18} fill="#fff" stroke={INK} strokeWidth={2} /><rect x={-56} y={-3} width={112} height={6} fill="#c8202f" />
      <circle r={26} fill="#1c2f6b" />
      <path d={Array.from({ length: 5 }, (_, i) => { const a = -Math.PI / 2 + (i * 4 * Math.PI) / 5; return `${i ? "L" : "M"} ${Math.cos(a) * 22} ${Math.sin(a) * 22}`; }).join(" ") + " Z"} fill="#fff" />
    </g>
    <text x={-140} y={-122} fontFamily="Arial" fontWeight={800} fontSize={30} fill="#2a3038" letterSpacing={2}>U.S. AIR FORCE</text>
    </>}
    {unmarked && <text x={50} y={-122} transform="scale(-1 1)" fontFamily="Arial" fontWeight={800} fontSize={30} fill="#2a3038" letterSpacing={2}>78854</text>}
    {/* rear ramp, hinged at (300,-110), lowered onto the ground */}
    <g transform={`rotate(${-62 * (1 - ramp) + 18 * ramp} 300 -110)`}>
      <path d="M 300 -110 L 470 -110 L 470 -94 L 300 -86 Z" fill="#6f777e" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    </g>
    <path d="M 300 -110 L 300 -230 L 420 -250 L 460 -170 Z" fill="#2a2e33" opacity={ramp * 0.85} />
  </g>
);

// the US flag (13 stripes, canton with stars), waving; top-left at (0,0), optional pole on the left
export const USFlag: React.FC<{ x: number; y: number; w: number; t?: number; pole?: boolean }> = ({ x, y, w, t = 0, pole = true }) => {
  const h = w * 0.53;
  const wv = (px: number) => Math.sin(t * 3 + px / 60) * (px / w) * 10;
  const band = (y0: number, y1: number, x0 = 0, x1 = w) => `M ${x0} ${y0 + wv(x0)} C ${x0 + (x1 - x0) * 0.33} ${y0 + wv(x0 + (x1 - x0) * 0.33)} ${x0 + (x1 - x0) * 0.66} ${y0 + wv(x0 + (x1 - x0) * 0.66)} ${x1} ${y0 + wv(x1)} L ${x1} ${y1 + wv(x1)} C ${x0 + (x1 - x0) * 0.66} ${y1 + wv(x0 + (x1 - x0) * 0.66)} ${x0 + (x1 - x0) * 0.33} ${y1 + wv(x0 + (x1 - x0) * 0.33)} ${x0} ${y1 + wv(x0)} Z`;
  const sh = h / 13;
  return (
    <g transform={`translate(${x} ${y})`}>
      {pole && <path d={`M -10 -20 V ${h * 2.6}`} stroke="#8a7a5a" strokeWidth={10} strokeLinecap="round" />}
      {pole && <circle cx={-10} cy={-24} r={9} fill="#d4af37" stroke={INK} strokeWidth={3} />}
      <path d={band(0, h)} fill="#fff" />
      {Array.from({ length: 7 }, (_, i) => <path key={i} d={band(i * 2 * sh, i * 2 * sh + sh)} fill="#c8202f" />)}
      <path d={band(0, sh * 7, 0, w * 0.4)} fill="#1c2f6b" />
      {Array.from({ length: 20 }, (_, i) => { const cx = w * 0.04 + (i % 5) * w * 0.075 + (Math.floor(i / 5) % 2) * w * 0.035, cy = sh * 0.9 + Math.floor(i / 5) * sh * 1.6; return <circle key={`s${i}`} cx={cx} cy={cy + wv(cx)} r={w * 0.012} fill="#fff" />; })}
      <path d={band(0, h)} fill="none" stroke={INK} strokeWidth={4} />
    </g>
  );
};
