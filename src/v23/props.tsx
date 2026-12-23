import React from "react";
import { INK } from "../v07/props";
import { FONT_NUM } from "../fonts";

// Props for V23 — "who did the Hashashin assassinate?". Everything that moves faces +x; flip the group to go left.
const cl01 = (v: number) => Math.min(1, Math.max(0, v));
const fa = (n: number | string) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);
export const GOLD = "#d8b048";
const T: React.FC<{ x: number; y: number; s: number; fill?: string; o?: number; anchor?: "middle" | "start" | "end"; stroke?: string; sw?: number; children: React.ReactNode }> = ({ x, y, s, fill = INK, o = 1, anchor = "middle", stroke, sw = 0, children }) => (
  <text x={x} y={y} textAnchor={anchor} direction="rtl" fontFamily={FONT_NUM} fontSize={s} fill={fill} opacity={o} stroke={stroke} strokeWidth={sw} paintOrder="stroke">{children}</text>
);

// ── a 400x800 rig shown head-and-shoulders: the whole head (turbans and crowns included) and the shoulders, never cut
export const Bust: React.FC<{ x: number; y: number; w: number; h: number; vy?: number; vh?: number; children: React.ReactElement<{ height?: number }> }> = ({ x, y, w, h, vy = 8, vh = 560, children }) => {
  const vw = (vh * w) / h;
  return <svg x={x} y={y} width={w} height={h} viewBox={`${200 - vw / 2} ${vy} ${vw} ${vh}`}>{React.cloneElement(children, { height: 800 })}</svg>;
};
// ── a gilded portrait frame (centre x,y; photo w x 1.25w) with a painted backdrop and a name plate
export const Portrait: React.FC<{ x: number; y: number; w: number; k?: number; rot?: number; bg?: string; label?: string; sub?: string; mark?: "tick" | "cross"; markK?: number; children: React.ReactElement<{ height?: number }> }> = ({ x, y, w, k = 1, rot = 0, bg = "#c8b48c", label, sub, mark, markK = 0, children }) => {
  if (k <= 0) return null;
  const h = w * 1.25, b = w * 0.07;
  const id = `pg${Math.round(x)}_${Math.round(y)}_${Math.round(w)}`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
      <defs><radialGradient id={id} cx="50%" cy="38%" r="70%"><stop offset="0%" stopColor="#fff6dc" stopOpacity={0.55} /><stop offset="100%" stopColor="#000" stopOpacity={0.25} /></radialGradient></defs>
      <rect x={-w / 2 - b} y={-h / 2 - b} width={w + 2 * b} height={h + 2 * b} fill="#000" opacity={0.35} transform="translate(12 16)" />
      <rect x={-w / 2 - b} y={-h / 2 - b} width={w + 2 * b} height={h + 2 * b} rx={6} fill={GOLD} stroke={INK} strokeWidth={6} />
      <rect x={-w / 2 - b * 0.55} y={-h / 2 - b * 0.55} width={w + b * 1.1} height={h + b * 1.1} fill="none" stroke="#8a6420" strokeWidth={4} />
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy]) => <circle key={`${sx}${sy}`} cx={sx * (w / 2 + b / 2)} cy={sy * (h / 2 + b / 2)} r={b * 0.32} fill="#f4d878" stroke={INK} strokeWidth={2.5} />)}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={bg} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={`url(#${id})`} />
      <Bust x={-w / 2} y={-h / 2} w={w} h={h}>{children}</Bust>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#a07840" opacity={0.1} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="none" stroke={INK} strokeWidth={4} />
      {label && <g transform={`translate(0 ${h / 2 + b + w * 0.1})`}>
        <rect x={-w * 0.52} y={-w * 0.085} width={w * 1.04} height={w * (sub ? 0.3 : 0.18)} rx={8} fill="#1a1410" stroke={GOLD} strokeWidth={4} />
        <T x={0} y={w * 0.055} s={w * 0.11} fill="#ffcc33">{label}</T>
        {sub && <T x={0} y={w * 0.17} s={w * 0.07} fill="#f4efe2">{sub}</T>}
      </g>}
      {mark === "tick" && <Tick x={w * 0.28} y={-h * 0.28} k={markK} s={w / 300} />}
      {mark === "cross" && <Cross x={0} y={0} k={markK} s={w / 260} />}
    </g>
  );
};
// a red-ink tick drawn with a brush (k 0..1 draws it)
export const Tick: React.FC<{ x: number; y: number; k: number; s?: number; c?: string }> = ({ x, y, k, s = 1, c = "#c4161c" }) => k > 0.02 ? (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -70 0 L -20 50 L 80 -70" fill="none" stroke="#fff" strokeWidth={42} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={260} strokeDashoffset={260 * (1 - cl01(k))} opacity={0.9} />
    <path d="M -70 0 L -20 50 L 80 -70" fill="none" stroke={c} strokeWidth={28} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={260} strokeDashoffset={260 * (1 - cl01(k))} />
  </g>
) : null;
// a red X struck across (failed attempt)
export const Cross: React.FC<{ x: number; y: number; k: number; s?: number; c?: string }> = ({ x, y, k, s = 1, c = "#c4161c" }) => k > 0.02 ? (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinecap="round">
    <path d={`M -90 -90 L ${-90 + 180 * cl01(k * 2)} ${-90 + 180 * cl01(k * 2)}`} stroke="#fff" strokeWidth={40} opacity={0.85} />
    <path d={`M -90 -90 L ${-90 + 180 * cl01(k * 2)} ${-90 + 180 * cl01(k * 2)}`} stroke={c} strokeWidth={26} />
    {k > 0.5 && <><path d={`M 90 -90 L ${90 - 180 * cl01(k * 2 - 1)} ${-90 + 180 * cl01(k * 2 - 1)}`} stroke="#fff" strokeWidth={40} opacity={0.85} /><path d={`M 90 -90 L ${90 - 180 * cl01(k * 2 - 1)} ${-90 + 180 * cl01(k * 2 - 1)}`} stroke={c} strokeWidth={26} /></>}
  </g>
) : null;

// ── the hit list: a long parchment scroll with wooden rollers; rows of (portrait, name, year, mark)
export type Row = { name: string; year: string; rig: React.ReactElement<{ height?: number }>; bg?: string; mark?: "tick" | "cross" };
export const ROW_H = 190;
export const HitList: React.FC<{ x: number; y: number; rows: Row[]; shown: number; marks: number[]; hi?: number; hiK?: number; unroll?: number; title?: boolean; blankRow?: number; quill?: number; t?: number }> = ({ x, y, rows, shown, marks, hi = -1, hiK = 0, unroll = 1, title = true, blankRow = 0, quill = 0, t = 0 }) => {
  const n = rows.length + (blankRow > 0 ? 1 : 0);
  const fullH = 250 + n * ROW_H + 60;
  const h = fullH * cl01(unroll);
  const w = 900;
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs><clipPath id="hlclip"><rect x={-w / 2 - 10} y={0} width={w + 20} height={h} /></clipPath>
        <linearGradient id="hlpaper" x1="0" x2="1"><stop offset="0" stopColor="#d8c08a" /><stop offset="0.12" stopColor="#efe0b8" /><stop offset="0.88" stopColor="#efe0b8" /><stop offset="1" stopColor="#d4b880" /></linearGradient></defs>
      <rect x={-w / 2 + 14} y={10} width={w} height={h} fill="#000" opacity={0.35} />
      <g clipPath="url(#hlclip)">
        <rect x={-w / 2} y={0} width={w} height={fullH} fill="url(#hlpaper)" stroke={INK} strokeWidth={5} />
        {Array.from({ length: 18 }, (_, i) => <circle key={i} cx={-w / 2 + ((i * 197) % w)} cy={(i * 331) % fullH} r={22 + (i % 4) * 10} fill="#b89058" opacity={0.08} />)}
        <path d={`M ${-w / 2 + 30} 30 H ${w / 2 - 30} M ${-w / 2 + 30} ${fullH - 30} H ${w / 2 - 30}`} stroke="#8a2a1a" strokeWidth={4} />
        {title && <g>
          <T x={0} y={120} s={78} fill="#5a1a10">فهرستِ الموت</T>
          <path d="M -230 160 C -120 146 120 146 230 160" stroke="#8a2a1a" strokeWidth={4} fill="none" />
          {/* a wax seal */}
          <g transform="translate(330 100)"><circle r={40} fill="#8a1418" stroke={INK} strokeWidth={4} /><circle r={28} fill="none" stroke="#c8343a" strokeWidth={4} /><path d="M -10 -14 L 0 14 L 10 -14" stroke="#e8a0a0" strokeWidth={5} fill="none" /></g>
        </g>}
        {rows.map((r, i) => {
          const ry = 230 + i * ROW_H;
          const k = cl01(shown - i);
          if (k <= 0) return null;
          const isHi = i === hi;
          return (
            <g key={i} opacity={k}>
              {isHi && hiK > 0 && <rect x={-w / 2 + 20} y={ry - 10} width={w - 40} height={ROW_H - 10} rx={14} fill="#ffcc33" opacity={0.35 * hiK} />}
              <rect x={w / 2 - 190} y={ry} width={150} height={ROW_H - 30} fill={r.bg ?? "#c8b48c"} stroke={INK} strokeWidth={4} />
              <Bust x={w / 2 - 190} y={ry} w={150} h={ROW_H - 30}>{r.rig}</Bust>
              <rect x={w / 2 - 190} y={ry} width={150} height={ROW_H - 30} fill="none" stroke="#6a4a20" strokeWidth={5} />
              <T x={w / 2 - 220} y={ry + 78} s={60} anchor="start" fill={INK}>{r.name}</T>
              <T x={w / 2 - 220} y={ry + 138} s={40} anchor="start" fill="#7a3a1a">{`سالِ ${r.year}`}</T>
              <path d={`M ${-w / 2 + 40} ${ry + ROW_H - 18} H ${w / 2 - 40}`} stroke="#b8946a" strokeWidth={2} strokeDasharray="10 8" />
              {/* the mark box */}
              <rect x={-w / 2 + 50} y={ry + 20} width={120} height={120} rx={10} fill="none" stroke="#7a5a3a" strokeWidth={4} />
              {r.mark === "tick" && <Tick x={-w / 2 + 110} y={ry + 84} k={marks[i] ?? 0} s={0.62} />}
              {r.mark === "cross" && <Cross x={-w / 2 + 110} y={ry + 80} k={marks[i] ?? 0} s={0.5} />}
            </g>
          );
        })}
        {blankRow > 0 && (() => {
          const ry = 230 + rows.length * ROW_H;
          return (
            <g opacity={cl01(blankRow)}>
              <rect x={w / 2 - 190} y={ry} width={150} height={ROW_H - 30} fill="#2a1e16" stroke={INK} strokeWidth={4} />
              <T x={w / 2 - 115} y={ry + 115} s={100} fill="#ffcc33">؟</T>
              <path d={`M ${w / 2 - 230} ${ry + 90} H ${w / 2 - 230 - 380 * cl01(quill)}`} stroke="#3a2418" strokeWidth={5} strokeDasharray="14 10" />
              <rect x={-w / 2 + 50} y={ry + 20} width={120} height={120} rx={10} fill="none" stroke="#7a5a3a" strokeWidth={4} />
              {quill > 0 && <Quill x={w / 2 - 230 - 380 * cl01(quill)} y={ry + 90} t={t} />}
            </g>
          );
        })()}
      </g>
      {/* rollers */}
      {[0, h].map((yy, i) => (
        <g key={i} transform={`translate(0 ${yy})`}>
          <rect x={-w / 2 - 40} y={-22} width={w + 80} height={44} rx={22} fill="#6a3e1e" stroke={INK} strokeWidth={5} />
          <path d={`M ${-w / 2 - 30} -8 H ${w / 2 + 30}`} stroke="#9a6a3a" strokeWidth={6} opacity={0.7} />
          {[-1, 1].map((sx) => <circle key={sx} cx={sx * (w / 2 + 46)} cy={0} r={26} fill={GOLD} stroke={INK} strokeWidth={4} />)}
        </g>
      ))}
    </g>
  );
};
// a feather quill writing (nib at x,y)
export const Quill: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 22) * 3}) rotate(${-35 + Math.sin(t * 11) * 4}) scale(${s})`}>
    <path d="M 0 0 L 8 -30" stroke="#2a1a10" strokeWidth={5} />
    <path d="M 6 -26 C 30 -120 90 -220 160 -280 C 120 -200 70 -100 18 -22 Z" fill="#f4f0e6" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M 12 -30 C 50 -120 100 -200 156 -272" stroke="#b8b0a0" strokeWidth={3} fill="none" />
  </g>
);

// ── a parchment map of the Islamic world, Cairo to Nishapur (lon 28–60, lat 27–41)
export const gx = (lon: number, lat: number): [number, number] => [(lon - 28) * 30 + 60, (41 - lat) * 36 + 700];
const pth = (pts: [number, number][]) => "M " + pts.map(([a, b]) => gx(a, b).map((v) => v.toFixed(1)).join(" ")).join(" L ") + " Z";
const MED: [number, number][] = [[18, 30.5], [27, 30.9], [29.0, 30.9], [29.9, 31.2], [30.4, 31.5], [31.0, 31.6], [31.8, 31.5], [32.3, 31.3], [33.5, 31.1], [34.4, 31.5], [34.75, 32.05], [34.95, 32.8], [35.07, 32.92], [35.2, 33.27], [35.5, 33.9], [35.8, 34.4], [35.9, 35.1], [35.78, 35.6], [36.1, 36.6], [35.6, 36.7], [34.6, 36.8], [33.5, 36.2], [32.5, 36.1], [31.5, 36.8], [30.7, 36.9], [29.6, 36.3], [28.3, 36.8], [27, 37.0], [24, 38], [18, 38]];
const CYPRUS: [number, number][] = [[32.3, 35.1], [33.0, 35.4], [34.6, 35.7], [33.9, 35.0], [33.0, 34.6], [32.4, 34.7]];
const RED: [number, number][] = [[32.55, 29.95], [33.3, 28.2], [33.9, 26.5], [36.5, 26.5], [35.0, 28.0], [34.95, 29.5], [34.4, 28.1], [33.6, 28.4], [32.9, 29.5]];
const GULF: [number, number][] = [[47.9, 29.9], [48.6, 30.4], [49.5, 30.0], [50.3, 29.2], [50.8, 28.6], [51.6, 27.8], [52.6, 27.3], [54, 26.6], [56, 26.9], [56.5, 26.0], [48.5, 26.0], [48.8, 27.6], [48.3, 28.5]];
const CASP: [number, number][] = [[49.0, 37.6], [50.3, 37.1], [51.6, 36.7], [53.0, 36.8], [54.0, 37.2], [53.9, 38.0], [53.2, 39.3], [53.0, 40.0], [52.8, 40.9], [52.6, 41.6], [50.5, 41.6], [49.6, 40.5], [49.0, 39.5], [48.9, 38.5]];
const BLACK: [number, number][] = [[24, 41.2], [27, 41.2], [29.2, 41.2], [31.3, 41.1], [33, 41.6], [36, 41.7], [38, 41.1], [40, 41.0], [41.6, 41.6], [42, 44], [24, 44]];
export const CITIES: Record<string, { ll: [number, number]; fa: string }> = {
  alamut: { ll: [50.58, 36.44], fa: "الموت" }, nahavand: { ll: [48.37, 34.19], fa: "نهاوند" }, nishapur: { ll: [58.8, 36.2], fa: "نیشابور" },
  cairo: { ll: [31.24, 30.04], fa: "قاهره" }, maragheh: { ll: [46.24, 37.39], fa: "مراغه" }, azaz: { ll: [37.05, 36.59], fa: "اعزاز" },
  tyre: { ll: [35.2, 33.27], fa: "صور" }, acre: { ll: [35.07, 32.92], fa: "عکا" }, baghdad: { ll: [44.36, 33.31], fa: "بغداد" }, isfahan: { ll: [51.67, 32.65], fa: "اصفهان" },
};
export const WorldMap: React.FC<{ t?: number }> = () => (
  <g>
    <rect x={-3000} y={-3000} width={8000} height={8000} fill="#e8d4a8" />
    {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={-200 + ((i * 211) % 1500)} cy={300 + ((i * 137) % 1300)} r={30 + (i % 5) * 12} fill="#c8a878" opacity={0.12} />)}
    {[MED, RED, GULF, CASP, BLACK].map((p, i) => <path key={i} d={pth(p)} fill="#9cbcc0" stroke={INK} strokeWidth={4} strokeLinejoin="round" />)}
    <path d={pth(CYPRUS)} fill="#e8d4a8" stroke={INK} strokeWidth={3} />
    <path d={"M " + [gx(31.4, 24), gx(31.1, 28.2), gx(31.25, 29.6), gx(31.24, 30.1)].map((p) => p.join(" ")).join(" L ")} stroke="#5a8ab0" strokeWidth={7} fill="none" strokeLinecap="round" />
    <path d={"M " + [gx(31.24, 30.1), gx(30.5, 31.4)].map((p) => p.join(" ")).join(" L ") + " M " + [gx(31.24, 30.1), gx(31.8, 31.45)].map((p) => p.join(" ")).join(" L ")} stroke="#5a8ab0" strokeWidth={5} fill="none" strokeLinecap="round" />
    <path d={"M " + [gx(38.5, 38.8), gx(39.5, 37.0), gx(40.5, 35.4), gx(43.3, 33.4), gx(46.5, 31.0), gx(47.9, 30.0)].map((p) => p.join(" ")).join(" L ")} stroke="#5a8ab0" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d={"M " + [gx(42.7, 37.7), gx(43.1, 36.3), gx(44.3, 33.4), gx(46.0, 31.4)].map((p) => p.join(" ")).join(" L ")} stroke="#5a8ab0" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    {Array.from({ length: 13 }, (_, i) => { const [mx, my] = gx(49 + i * 0.75, 36.2 - (i > 7 ? (i - 7) * 0.05 : 0)); return <path key={`a${i}`} d={`M ${mx - 14} ${my + 9} L ${mx} ${my - 12} L ${mx + 14} ${my + 9}`} stroke="#7a5a3a" strokeWidth={3.5} fill="none" />; })}
    {Array.from({ length: 12 }, (_, i) => { const [mx, my] = gx(45.5 + i * 0.75, 35.4 - i * 0.6); return <path key={`z${i}`} d={`M ${mx - 14} ${my + 9} L ${mx} ${my - 12} L ${mx + 14} ${my + 9}`} stroke="#7a5a3a" strokeWidth={3.5} fill="none" />; })}
    {Array.from({ length: 10 }, (_, i) => { const [mx, my] = gx(33 + i * 1.2, 37.4 + (i % 2) * 0.3); return <path key={`t${i}`} d={`M ${mx - 14} ${my + 9} L ${mx} ${my - 12} L ${mx + 14} ${my + 9}`} stroke="#7a5a3a" strokeWidth={3.5} fill="none" />; })}
    <T x={gx(30.5, 33.6)[0]} y={gx(30.5, 33.6)[1]} s={22} fill="#3a6a7a">دریای مدیترانه</T>
    <T x={gx(51.0, 39.2)[0]} y={gx(51.0, 39.2)[1]} s={20} fill="#3a6a7a">خزر</T>
    <T x={gx(51.0, 27.2)[0]} y={gx(51.0, 27.2)[1]} s={20} fill="#3a6a7a">خلیج فارس</T>
    <T x={gx(33.0, 27.0)[0]} y={gx(33.0, 27.0)[1]} s={18} fill="#3a6a7a">نیل</T>
  </g>
);
export const City: React.FC<{ id: keyof typeof CITIES | string; k: number; c?: string; s?: number; dy?: number; dx?: number }> = ({ id, k, c = "#c4161c", s = 1, dx = 0, dy = -24 }) => {
  if (k <= 0) return null;
  const [x, y] = gx(...CITIES[id].ll);
  return (
    <g transform={`translate(${x} ${y}) scale(${k * s})`}>
      <circle r={12} fill={c} stroke={INK} strokeWidth={3} />
      <circle r={4} fill="#fff" />
      <T x={dx} y={dy} s={26} fill={INK} stroke="#efe0b8" sw={6}>{CITIES[id].fa}</T>
    </g>
  );
};

// ── scenery ────────────────────────────────────────────────────────────────────────────────────────────────────
export const Crescent: React.FC<{ x: number; y: number; r?: number; bg?: string }> = ({ x, y, r = 50, bg = "#101634" }) => (
  <g><circle cx={x} cy={y} r={r * 2.4} fill="#fff6d8" opacity={0.07} /><circle cx={x} cy={y} r={r} fill="#f6efcc" /><circle cx={x + r * 0.42} cy={y - r * 0.18} r={r * 0.92} fill={bg} /></g>
);
export const Lantern: React.FC<{ x: number; y: number; t: number; s?: number; c?: string }> = ({ x, y, t, s = 1, c = "#ffcf6a" }) => (
  <g transform={`translate(${x} ${y}) rotate(${Math.sin(t * 2 + x) * 3}) scale(${s})`}>
    <path d="M 0 -80 V -40" stroke="#3a2a1a" strokeWidth={3} />
    <ellipse cx={0} cy={0} rx={70} ry={70} fill={c} opacity={0.16 + 0.04 * Math.sin(t * 8 + x)} />
    <path d="M -22 -40 H 22 L 26 30 H -26 Z" fill="#c8a040" stroke={INK} strokeWidth={3} />
    <path d="M -16 -30 H 16 L 18 22 H -18 Z" fill={c} opacity={0.9} />
    {[-8, 8].map((d) => <path key={d} d={`M ${d} -30 V 22`} stroke="#8a6420" strokeWidth={2} />)}
    <path d="M -26 30 H 26 L 0 46 Z" fill="#c8a040" stroke={INK} strokeWidth={3} />
  </g>
);
export const Palm: React.FC<{ x: number; y: number; s?: number; t?: number; c?: string }> = ({ x, y, s = 1, t = 0, c = "#4a7a3a" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -10 0 C -14 -120 -2 -260 18 -380 L 34 -380 C 18 -260 14 -120 14 0 Z" fill="#8a6440" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-8 + (i % 2) * 6} ${-30 - i * 40} l 22 -6`} stroke="#5a3e24" strokeWidth={3} />)}
    <g transform={`translate(26 -380) rotate(${Math.sin(t * 1.6 + x) * 4})`}>
      {[-160, -120, -70, -20, 20, 70, 120, 160].map((a, i) => (
        <path key={a} d={`M 0 0 C ${Math.cos(((a - 90) * Math.PI) / 180) * 80} ${Math.sin(((a - 90) * Math.PI) / 180) * 80 - 30} ${Math.cos(((a - 90) * Math.PI) / 180) * 170} ${Math.sin(((a - 90) * Math.PI) / 180) * 170 + 20} ${Math.cos(((a - 90) * Math.PI) / 180) * 200} ${Math.sin(((a - 90) * Math.PI) / 180) * 200 + 70}`} stroke={i % 2 ? c : "#3a6a2e"} strokeWidth={22} fill="none" strokeLinecap="round" />
      ))}
      <circle r={18} fill="#6a4a2a" stroke={INK} strokeWidth={3} />
      {[[-14, 16], [10, 20], [0, 30]].map(([dx, dy]) => <circle key={`${dx}${dy}`} cx={dx} cy={dy} r={9} fill="#a8521a" stroke={INK} strokeWidth={2} />)}
    </g>
  </g>
);
// a Nile felucca with its lateen sail, sailing to +x; bob is independent of x
export const Felucca: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 2.2) * 6}) rotate(${Math.sin(t * 1.7) * 2}) scale(${s})`}>
    <path d="M -150 0 C -120 40 120 40 170 -10 L 150 0 Z" fill="#7a4a24" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -150 0 H 160" stroke="#5a3418" strokeWidth={4} />
    <path d="M 0 0 V -260" stroke="#4a2e18" strokeWidth={7} />
    <path d="M -120 -20 L 60 -330 C 80 -220 70 -100 30 -10 Z" fill="#f4ecd8" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -120 -20 L 60 -330" stroke="#4a2e18" strokeWidth={6} />
  </g>
);
// a skyline: domes and minarets (Cairo, Nishapur...) — tile = turquoise domes
export const DomeCity: React.FC<{ y: number; c: string; dome?: string; lit?: number; s?: number; x0?: number }> = ({ y, c, dome, lit = 0, s = 1, x0 = 0 }) => (
  <g transform={`translate(${x0} ${y}) scale(${s})`}>
    {[[-40, 160, 140], [100, 220, 110], [240, 140, 160], [420, 260, 130], [600, 170, 150], [760, 230, 120], [920, 150, 170], [1080, 200, 140]].map(([x, w, h], i) => (
      <g key={i}>
        <rect x={x} y={-h} width={w} height={h} fill={c} stroke={INK} strokeWidth={3} />
        {i % 2 === 1 && <path d={`M ${x + w * 0.2} ${-h} C ${x + w * 0.2} ${-h - w * 0.5} ${x + w * 0.8} ${-h - w * 0.5} ${x + w * 0.8} ${-h} Z`} fill={dome ?? c} stroke={INK} strokeWidth={3} />}
        {i % 3 === 0 && <g><rect x={x + w - 30} y={-h - 160} width={24} height={160} fill={c} stroke={INK} strokeWidth={3} /><path d={`M ${x + w - 34} ${-h - 160} L ${x + w - 18} ${-h - 200} L ${x + w - 2} ${-h - 160} Z`} fill={dome ?? c} stroke={INK} strokeWidth={3} /><rect x={x + w - 36} y={-h - 110} width={36} height={10} fill={c} stroke={INK} strokeWidth={2} /></g>}
        {Array.from({ length: Math.floor(w / 50) }, (_, k) => <rect key={k} x={x + 18 + k * 50} y={-h + 30} width={16} height={26} rx={8} fill={lit > 0 ? "#ffcf6a" : "#2a1e16"} opacity={lit > 0 ? 0.3 + 0.6 * lit * ((k + i) % 3 ? 1 : 0.3) : 0.55} />)}
      </g>
    ))}
    <rect x={-100} y={0} width={1400} height={400} fill={c} />
  </g>
);
// crusader stone walls and arches with the sea behind (Tyre, Acre)
export const CrusaderStreet: React.FC<{ t: number; dusk?: number; floor?: number }> = ({ t, dusk = 0, floor = 1450 }) => (
  <g>
    <rect x={-100} y={-100} width={1300} height={900} fill={dusk ? "#e8a070" : "#9ccce8"} />
    <rect x={-100} y={500} width={1300} height={300} fill={dusk ? "#6a6a8a" : "#3a8ab0"} />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${((i * 137 + t * 30) % 1300) - 100} ${540 + (i % 4) * 50} q 20 -8 40 0 t 40 0`} stroke="#e8f4ff" strokeWidth={3} fill="none" opacity={0.6} />)}
    {[180, 900].map((x, i) => (
      <g key={x}>
        <rect x={x - 130} y={420} width={260} height={floor - 420} fill="#d8c4a0" stroke={INK} strokeWidth={6} />
        {Array.from({ length: 12 }, (_, r) => <path key={r} d={`M ${x - 130} ${470 + r * 80} H ${x + 130}`} stroke="#a89070" strokeWidth={3} />)}
        {Array.from({ length: 12 }, (_, r) => <path key={`v${r}`} d={`M ${x - 130 + ((r % 2) * 60 + 60)} ${430 + r * 80} v 40 M ${x + ((r % 2) * 60 - 20)} ${430 + r * 80} v 40`} stroke="#a89070" strokeWidth={3} />)}
        {[-110, -55, 0, 55, 110].map((d) => <rect key={d} x={x + d - 18} y={380} width={36} height={44} fill="#d8c4a0" stroke={INK} strokeWidth={4} />)}
        <path d={`M ${x - 40} ${700 + i * 40} V ${620 + i * 40} A 40 40 0 0 1 ${x + 40} ${620 + i * 40} V ${700 + i * 40} Z`} fill="#2a1e16" stroke={INK} strokeWidth={4} />
      </g>
    ))}
    {/* the great arch in the middle */}
    <path d={`M 310 ${floor} V 760 C 310 560 770 560 770 760 V ${floor} H 700 V 780 C 700 640 380 640 380 780 V ${floor} Z`} fill="#c8b490" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 9 }, (_, i) => { const a = Math.PI - (i * Math.PI) / 8; return <path key={i} d={`M ${540 + Math.cos(a) * 160} ${770 - Math.sin(a) * 150} L ${540 + Math.cos(a) * 230} ${770 - Math.sin(a) * 210}`} stroke={INK} strokeWidth={4} />; })}
    <rect x={-100} y={floor} width={1300} height={600} fill="#a89070" />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-60 + i * 140} ${floor} L ${-160 + i * 170} ${floor + 470}`} stroke="#8a7458" strokeWidth={4} />)}
    {[floor + 60, floor + 160, floor + 300].map((yy) => <path key={yy} d={`M -100 ${yy} H 1200`} stroke="#8a7458" strokeWidth={4} />)}
    {dusk > 0 && <rect x={-100} y={-100} width={1300} height={2200} fill="#4a2030" opacity={0.25 * dusk} />}
  </g>
);
// a pennant / banner on a pole (heraldic colours)
export const Banner: React.FC<{ x: number; y: number; t: number; c: string; c2?: string; h?: number; cross?: boolean }> = ({ x, y, t, c, c2, h = 360, cross }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M 0 0 V ${-h}`} stroke="#4a3424" strokeWidth={8} strokeLinecap="round" />
    <circle cy={-h - 8} r={10} fill={GOLD} stroke={INK} strokeWidth={3} />
    <path d={`M 4 ${-h + 6} Q 60 ${-h + Math.sin(t * 4) * 10} 120 ${-h + 14} L 116 ${-h + 120} Q 60 ${-h + 112 + Math.sin(t * 4 + 1) * 10} 4 ${-h + 120} Z`} fill={c} stroke={INK} strokeWidth={4} />
    {c2 && <path d={`M 4 ${-h + 6} Q 60 ${-h + Math.sin(t * 4) * 10} 120 ${-h + 14} L 118 ${-h + 46} Q 60 ${-h + 38 + Math.sin(t * 4 + 1) * 10} 4 ${-h + 44} Z`} fill={c2} />}
    {cross && <path d={`M 60 ${-h + 30} V ${-h + 100} M 34 ${-h + 58} H 86`} stroke="#c4161c" strokeWidth={12} />}
  </g>
);
// a church interior: stone columns, round arches, a stained window, the baptismal font
export const Church: React.FC<{ t: number; floor?: number }> = ({ t, floor = 1450 }) => (
  <g>
    <rect x={-100} y={-100} width={1300} height={floor + 100} fill="#b8a888" />
    {[0, 1, 2].map((i) => {
      const x = 60 + i * 340;
      return (
        <g key={i}>
          <path d={`M ${x} ${floor} V 560 A 140 140 0 0 1 ${x + 280} 560 V ${floor}`} fill="#8a7a62" stroke={INK} strokeWidth={6} />
          <path d={`M ${x + 30} ${floor} V 570 A 110 110 0 0 1 ${x + 250} 570 V ${floor}`} fill="#4a3e30" />
          {Array.from({ length: 9 }, (_, k) => { const a = Math.PI - (k * Math.PI) / 8; return <path key={k} d={`M ${x + 140 + Math.cos(a) * 110} ${560 - Math.sin(a) * 110} L ${x + 140 + Math.cos(a) * 140} ${560 - Math.sin(a) * 140}`} stroke={INK} strokeWidth={3} />; })}
        </g>
      );
    })}
    {/* the rose window with coloured glass, light falling */}
    <g transform="translate(540 330)">
      <circle r={120} fill="#2a2440" stroke={INK} strokeWidth={8} />
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M 0 0 L ${Math.cos((i * Math.PI) / 4) * 110} ${Math.sin((i * Math.PI) / 4) * 110} A 110 110 0 0 1 ${Math.cos(((i + 1) * Math.PI) / 4) * 110} ${Math.sin(((i + 1) * Math.PI) / 4) * 110} Z`} fill={["#c4343a", "#2a5aa8", "#e8b040", "#3a8a5a"][i % 4]} stroke={INK} strokeWidth={4} opacity={0.9} />)}
      <circle r={30} fill="#f4e0a0" stroke={INK} strokeWidth={4} />
    </g>
    <path d={`M 430 420 L 160 ${floor} H 920 L 650 420 Z`} fill="#fff2c8" opacity={0.1 + 0.03 * Math.sin(t * 2)} />
    {[150, 930].map((x) => <g key={x}><rect x={x - 6} y={floor - 240} width={12} height={240} fill="#c8a040" stroke={INK} strokeWidth={3} /><path d={`M ${x} ${floor - 250} q -8 -20 0 -36 q 8 16 0 36`} fill="#ffcf6a" /><ellipse cx={x} cy={floor - 270} rx={46} ry={46} fill="#ffcf6a" opacity={0.15} /></g>)}
    <rect x={-100} y={floor} width={1300} height={600} fill="#8a7a62" />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${-100 + i * 180} ${floor} V ${floor + 600}`} stroke="#6a5a44" strokeWidth={3} />)}
    <path d={`M -100 ${floor + 120} H 1200 M -100 ${floor + 300} H 1200`} stroke="#6a5a44" strokeWidth={3} />
  </g>
);
export const Font: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -50 0 L -36 -160 H 36 L 50 0 Z" fill="#a89a80" stroke={INK} strokeWidth={5} />
    <path d="M -130 -160 C -130 -230 130 -230 130 -160 C 130 -130 -130 -130 -130 -160 Z" fill="#c8baa0" stroke={INK} strokeWidth={5} />
    <ellipse cx={0} cy={-186} rx={110} ry={22} fill="#6aa8c8" stroke={INK} strokeWidth={3} />
    {[-80, -30, 20, 70].map((d) => <path key={d} d={`M ${d} -150 v 20`} stroke="#8a7a62" strokeWidth={4} />)}
  </g>
);
// a jug pouring water (the priest's hand holds it); pour 0..1
export const Jug: React.FC<{ x: number; y: number; pour: number; t: number }> = ({ x, y, pour, t }) => (
  <g transform={`translate(${x} ${y}) rotate(${-pour * 60})`}>
    <path d="M -30 -60 C -50 -20 -40 30 -20 40 H 20 C 40 30 50 -20 30 -60 Z" fill="#c8a040" stroke={INK} strokeWidth={4} />
    <path d="M -30 -60 L -50 -74 L -24 -70" fill="#c8a040" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M 30 -40 C 60 -40 60 10 30 10" stroke="#c8a040" strokeWidth={8} fill="none" />
    {pour > 0.5 && <path d={`M -50 -74 C -60 -20 ${-56 + Math.sin(t * 20) * 3} 40 -50 120`} stroke="#8ac8e8" strokeWidth={8} fill="none" opacity={0.85} strokeLinecap="round" transform={`rotate(${pour * 60} -50 -74)`} />}
  </g>
);
// the inside of a big tent at night (lamp light), seen from outside as a lit wall with shadows
export const BigTent: React.FC<{ x: number; y: number; s?: number; glow?: number; red?: number; children?: React.ReactNode }> = ({ x, y, s = 1, glow = 1, red = 0, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs><clipPath id="btclip"><path d="M -420 0 L -380 -420 L 0 -620 L 380 -420 L 420 0 Z" /></clipPath></defs>
    <path d="M -420 0 L -380 -420 L 0 -620 L 380 -420 L 420 0 Z" fill={red > 0 ? `rgb(${232 - red * 60}, ${192 - red * 150}, ${120 - red * 100})` : "#e8c078"} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M -420 0 L -380 -420 L 0 -620 L 380 -420 L 420 0 Z" fill="#ffdc8a" opacity={0.3 * glow} />
    <g clipPath="url(#btclip)" style={{ filter: "brightness(0)" }} opacity={0.72}>{children}</g>
    {[-260, -130, 0, 130, 260].map((d) => <path key={d} d={`M ${d * 1.45} 0 L ${d} -${560 - Math.abs(d) * 0.5}`} stroke="#8a5a2a" strokeWidth={4} opacity={0.6} />)}
    <path d="M -380 -420 C -200 -400 200 -400 380 -420" stroke="#8a1a20" strokeWidth={22} fill="none" />
    <path d="M -380 -420 C -200 -400 200 -400 380 -420" stroke={GOLD} strokeWidth={4} fill="none" strokeDasharray="14 10" />
    <path d="M 0 -620 V -700" stroke="#4a3424" strokeWidth={8} /><path d="M 0 -700 L 60 -684 L 0 -668 Z" fill="#1e1c22" />
    {[-420, 420].map((d) => <path key={d} d={`M ${d} 0 L ${d * 1.3} 40`} stroke="#6a4a2a" strokeWidth={3} />)}
  </g>
);
// a pointed Seljuk iwan with tile bands (court / city gate backdrop)
export const Iwan: React.FC<{ x: number; y: number; s?: number; c?: string; tile?: string }> = ({ x, y, s = 1, c = "#c8a07a", tile = "#2a8a9a" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-420} y={-900} width={840} height={900} fill={c} stroke={INK} strokeWidth={7} />
    <rect x={-400} y={-880} width={800} height={60} fill={tile} stroke={INK} strokeWidth={4} />
    {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${-390 + i * 57} -850 l 28 -24 l 28 24 l -28 24 Z`} fill="#f2e6c0" stroke={INK} strokeWidth={2} />)}
    <path d="M -280 0 V -540 Q -280 -760 0 -800 Q 280 -760 280 -540 V 0 Z" fill={tile} stroke={INK} strokeWidth={6} />
    <path d="M -240 0 V -530 Q -240 -720 0 -756 Q 240 -720 240 -530 V 0 Z" fill="#3a2a22" />
    {Array.from({ length: 6 }, (_, r) => Array.from({ length: 5 }, (_, k) => <path key={`${r}${k}`} d={`M ${-200 + k * 100} ${-680 + r * 50} l 20 -20 l 20 20 l -20 20 Z`} fill={tile} opacity={0.35} />))}
    {[-360, 360].map((d) => <g key={d}><rect x={d - 30} y={-820} width={60} height={820} fill="#b8946a" stroke={INK} strokeWidth={4} />{Array.from({ length: 10 }, (_, k) => <path key={k} d={`M ${d - 30} ${-780 + k * 80} H ${d + 30}`} stroke={tile} strokeWidth={8} />)}</g>)}
  </g>
);
// green poison dripping from a blade (the Acre attack)
export const Poison: React.FC<{ x: number; y: number; t: number; k?: number }> = ({ x, y, t, k = 1 }) => k > 0 ? (
  <g transform={`translate(${x} ${y})`} opacity={k}>
    <ellipse cx={0} cy={0} rx={40} ry={40} fill="#7aff6a" opacity={0.18 + 0.08 * Math.sin(t * 9)} />
    {[0, 1, 2].map((i) => { const p = ((t * 1.4 + i / 3) % 1); return <path key={i} d={`M ${-10 + i * 10} ${p * 120} q 6 10 0 16 q -6 -6 0 -16`} fill="#5ae04a" stroke="#1e6a14" strokeWidth={2} opacity={1 - p} />; })}
  </g>
) : null;
// a sword-strike spark burst (metal on metal)
export const Sparks: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => k > 0 && k < 1 ? (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - k}>
    <circle r={30 + 60 * k} fill="#fff6c0" opacity={0.6} />
    {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2 + 0.3; const r0 = 20 + 60 * k, r1 = 60 + 150 * k; return <path key={i} d={`M ${Math.cos(a) * r0} ${Math.sin(a) * r0} L ${Math.cos(a) * r1} ${Math.sin(a) * r1}`} stroke={i % 2 ? "#ffd84a" : "#fff"} strokeWidth={7 - 4 * k} strokeLinecap="round" />; })}
  </g>
) : null;
// a «clang!» word burst
export const Clang: React.FC<{ x: number; y: number; k: number; text: string; rot?: number }> = ({ x, y, k, text, rot = -8 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${0.6 + 0.4 * Math.min(1, k * 1.5)})`} opacity={Math.min(1, (1.6 - k) * 2)}>
    <path d="M -170 0 L -120 -60 L -100 -110 L -40 -80 L 0 -140 L 40 -80 L 110 -110 L 120 -50 L 180 -10 L 120 30 L 140 90 L 60 70 L 10 130 L -30 70 L -110 100 L -110 40 Z" fill="#ffcc33" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <T x={0} y={20} s={64} fill={INK}>{text}</T>
  </g>
) : null;
export const fmtYear = (y: number) => fa(y);
