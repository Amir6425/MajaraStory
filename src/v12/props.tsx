import React from "react";
import { INK } from "../v07/props";
import { VenFlag } from "../characters/MaduroCast";

// Props for V12 (Maduro). Every vehicle faces +x (nose / bow to the right); flip the group to go left.

// ── Caracas bus (1990s, Metro de Caracas "Metrobús" style): long white body, red and blue stripes, nose +x
export const Bus: React.FC<{ x: number; y: number; s?: number; t?: number; driver?: boolean; night?: boolean }> = ({ x, y, s = 1, t = 0, driver = true, night }) => {
  const wheel = (cx: number) => (
    <g transform={`translate(${cx} 0) rotate(${(t * 360) % 360})`}>
      <circle r={46} fill="#1a1a1c" stroke={INK} strokeWidth={5} />
      <circle r={22} fill="#a8acb4" stroke={INK} strokeWidth={3} />
      {[0, 72, 144, 216, 288].map((a) => <rect key={a} x={-3} y={-20} width={6} height={14} fill="#5a5e66" transform={`rotate(${a})`} />)}
    </g>
  );
  const body = night ? "#c8ccd4" : "#f4f2ec";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={12} rx={420} ry={16} fill="#000" opacity={0.25} />
      {/* body: flat back at -x, rounded nose with a raked windscreen at +x */}
      <path d="M -400 -20 L -400 -250 Q -400 -270 -380 -270 L 340 -270 Q 380 -270 392 -230 L 410 -120 L 414 -20 Q 414 0 394 0 L -380 0 Q -400 0 -400 -20 Z" fill={body} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <rect x={-400} y={-110} width={814} height={20} fill="#c8202c" />
      <rect x={-400} y={-90} width={814} height={12} fill="#1d3a8a" />
      <rect x={-400} y={-36} width={814} height={10} fill="#c8202c" opacity={0.8} />
      {/* passenger windows */}
      {Array.from({ length: 7 }, (_, i) => <rect key={i} x={-380 + i * 92} y={-240} width={80} height={96} rx={6} fill={night ? "#ffd98a" : "#9cc4dc"} stroke={INK} strokeWidth={4} />)}
      {/* door (front, just behind the cab) */}
      <rect x={270} y={-240} width={60} height={226} rx={4} fill={night ? "#ffd98a" : "#9cc4dc"} stroke={INK} strokeWidth={4} />
      <path d="M 300 -240 V -14" stroke={INK} strokeWidth={3} />
      {/* windscreen and the driver */}
      <path d="M 344 -256 L 382 -250 L 402 -130 L 344 -130 Z" fill={night ? "#ffe8b0" : "#b4d6ea"} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {driver && <g><circle cx={360} cy={-176} r={18} fill="#c99a74" stroke={INK} strokeWidth={3} /><path d="M 344 -182 C 346 -200 374 -200 376 -184" fill="#1f1a17" /><path d="M 352 -168 q 8 4 16 0" stroke="#1f1a17" strokeWidth={5} /></g>}
      {/* destination sign */}
      <rect x={-360} y={-266} width={300} height={0} />
      <rect x={160} y={-264} width={170} height={26} rx={3} fill="#111" />
      <text x={245} y={-244} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={900} fontSize={20} fill="#ffb020">CARACAS</text>
      {/* lights */}
      <ellipse cx={408} cy={-52} rx={8} ry={14} fill={night ? "#fff6c8" : "#f4e6a0"} stroke={INK} strokeWidth={2} />
      {night && <path d="M 414 -52 L 640 -110 L 640 10 Z" fill="#fff4c0" opacity={0.2} />}
      <rect x={-404} y={-60} width={10} height={24} fill="#c4161c" />
      {wheel(-250)}{wheel(250)}
    </g>
  );
};

// ── US Navy destroyer (Arleigh Burke style), bow at +x, on the water line y=0
export const Destroyer: React.FC<{ x: number; y: number; s?: number; t?: number; night?: boolean }> = ({ x, y, s = 1, t = 0, night }) => {
  const g = night ? "#3a4250" : "#7a828c", d = night ? "#2a3038" : "#5e666f";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -500 -60 L 470 -60 L 560 -96 L 520 30 L -470 30 Z" fill={g} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M -470 30 L 520 30 L 536 -10 L -486 -10 Z" fill={d} opacity={0.6} />
      {/* superstructure: forward block with the flat radar panels, mast, funnels, hangar aft */}
      <path d="M 60 -60 L 80 -180 L 250 -180 L 280 -60 Z" fill={g} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 120 -170 L 200 -170 L 200 -110 L 120 -110 Z" fill={d} stroke={INK} strokeWidth={3} />
      <path d="M 150 -180 L 160 -300 M 140 -250 H 180 M 136 -220 H 184" stroke={INK} strokeWidth={5} />
      <path d="M -40 -60 L -30 -150 L 30 -150 L 40 -60 Z M -160 -60 L -150 -140 L -100 -140 L -90 -60 Z" fill={g} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M -360 -60 L -350 -120 L -230 -120 L -220 -60 Z" fill={g} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {/* the bow gun */}
      <path d="M 360 -60 L 370 -86 L 410 -86 L 420 -60 Z" fill={g} stroke={INK} strokeWidth={4} />
      <path d="M 410 -78 L 470 -84" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <text x={330} y={-10} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={900} fontSize={46} fill="#f2f4f6">{"71"}</text>
      {night && Array.from({ length: 6 }, (_, i) => <circle key={i} cx={-300 + i * 110} cy={-80} r={4} fill="#ffe8a0" />)}
      {/* bow wave and wake */}
      <path d="M 540 0 q 40 18 90 30" stroke="#f4f6f8" strokeWidth={8} fill="none" opacity={0.85} />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-500 - i * 60 - ((t * 90) % 60)} ${20 + i * 4} q 30 -10 60 0`} stroke="#f4f6f8" strokeWidth={6} fill="none" opacity={0.8 - i * 0.12} />)}
    </g>
  );
};

// ── oil pumpjack (animated), base centre at (x,y)
export const Pumpjack: React.FC<{ x: number; y: number; s?: number; t?: number; c?: string }> = ({ x, y, s = 1, t = 0, c = "#2a2a30" }) => {
  const a = Math.sin(t * 2.4) * 14;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-150} y={-12} width={300} height={12} fill={c} />
      <path d="M -20 0 L 0 -150 L 20 0 Z" fill="none" stroke={c} strokeWidth={10} strokeLinejoin="round" />
      <g transform={`rotate(${a} 0 -150)`}>
        <rect x={-160} y={-162} width={250} height={22} rx={4} fill={c} />
        <path d="M 90 -172 Q 132 -150 90 -128 Z" fill={c} />
        <path d="M 112 -150 V -20" stroke={c} strokeWidth={3} />
      </g>
      <path d="M 112 -20 V 0" stroke={c} strokeWidth={8} />
      <circle cx={-110} cy={-60} r={34} fill="none" stroke={c} strokeWidth={10} />
      <path d={`M -110 -60 L ${-110 + Math.cos(t * 2.4) * 30} ${-60 + Math.sin(t * 2.4) * 30} L -150 -150`} stroke={c} strokeWidth={8} fill="none" />
    </g>
  );
};
export const Barrel: React.FC<{ x: number; y: number; s?: number; c?: string; label?: boolean }> = ({ x, y, s = 1, c = "#1d1d22", label = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -70 -200 Q -84 -100 -70 0 L 70 0 Q 84 -100 70 -200 Z" fill={c} stroke={INK} strokeWidth={5} />
    <ellipse cx={0} cy={-200} rx={70} ry={16} fill="#3a3a42" stroke={INK} strokeWidth={4} />
    {[-150, -50].map((yy) => <path key={yy} d={`M -76 ${yy} Q 0 ${yy + 14} 76 ${yy}`} stroke="#4a4a52" strokeWidth={8} fill="none" />)}
    {label && <path d="M -20 -110 C -20 -130 0 -150 0 -150 C 0 -150 20 -130 20 -110 C 20 -96 10 -88 0 -88 C -10 -88 -20 -96 -20 -110 Z" fill="#f2c24a" />}
    <path d="M -50 -190 Q -58 -100 -50 -10" stroke="#fff" strokeWidth={6} opacity={0.15} fill="none" />
  </g>
);

// ── Venezuela + its neighbours (rough outlines; lon/lat → screen)
export const geo12 = (lon: number, lat: number): [number, number] => [(lon + 74) * 68 + 30, (13 - lat) * 68 + 520];
const VEN: [number, number][] = [[-72.2, 11.1], [-71.9, 11.6], [-71.3, 11.85], [-70.2, 11.4], [-70.0, 12.1], [-69.6, 11.5], [-68.4, 10.9], [-68.0, 10.5], [-66.2, 10.6], [-65.0, 10.1], [-64.3, 10.4], [-63.0, 10.7], [-61.9, 10.7], [-62.5, 10.2], [-61.6, 9.9], [-60.9, 9.1], [-60.0, 8.5], [-59.8, 8.3], [-60.6, 7.3], [-60.5, 6.9], [-61.2, 6.0], [-60.7, 5.2], [-61.4, 4.4], [-62.8, 4.0], [-64.0, 4.1], [-64.8, 4.3], [-64.2, 3.6], [-63.9, 2.5], [-64.5, 1.4], [-65.6, 0.8], [-66.3, 0.8], [-66.9, 1.2], [-67.4, 2.5], [-67.6, 3.6], [-67.8, 4.5], [-67.8, 6.2], [-69.4, 6.1], [-70.1, 7.0], [-71.1, 7.0], [-72.0, 7.4], [-72.4, 8.0], [-72.8, 9.1], [-73.0, 9.7], [-72.9, 10.5]];
const COL: [number, number][] = [[-72.2, 11.1], [-72.9, 10.5], [-73.0, 9.7], [-72.8, 9.1], [-72.4, 8.0], [-72.0, 7.4], [-71.1, 7.0], [-70.1, 7.0], [-69.4, 6.1], [-67.8, 6.2], [-67.8, 4.5], [-67.6, 3.6], [-67.4, 2.5], [-66.9, 1.2], [-67.1, -0.5], [-74.5, -0.5], [-74.5, 11.4], [-73.4, 11.3]];
const BRA: [number, number][] = [[-60.7, 5.2], [-61.4, 4.4], [-62.8, 4.0], [-64.0, 4.1], [-64.8, 4.3], [-64.2, 3.6], [-63.9, 2.5], [-64.5, 1.4], [-65.6, 0.8], [-66.3, 0.8], [-66.9, 1.2], [-67.1, -0.5], [-58.5, -0.5], [-58.5, 4.6], [-59.9, 5.1]];
const GUY: [number, number][] = [[-59.8, 8.3], [-60.6, 7.3], [-60.5, 6.9], [-61.2, 6.0], [-60.7, 5.2], [-59.9, 5.1], [-58.5, 4.6], [-58.5, 7.0]];
const polyV = (pts: [number, number][]) => "M " + pts.map(([lo, la]) => geo12(lo, la).map((v) => v.toFixed(1)).join(" ")).join(" L ") + " Z";
export const CARACAS = geo12(-66.9, 10.5);
export const VenMap: React.FC<{ t?: number; hi?: number; flag?: number; dark?: boolean; labels?: boolean }> = ({ t = 0, hi = 0, flag = 0, dark, labels = true }) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2720} fill={dark ? "#0c1a2c" : "#7ab4d8"} />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${((i * 211 + t * 12) % 1200) - 100} ${200 + i * 50} q 20 -8 40 0`} stroke="#fff" strokeWidth={3} opacity={dark ? 0.12 : 0.35} fill="none" />)}
    <path d={polyV(COL)} fill={dark ? "#1e2a24" : "#c8c49a"} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d={polyV(BRA)} fill={dark ? "#1e2a24" : "#b8c48a"} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d={polyV(GUY)} fill={dark ? "#1e2a24" : "#c4c8a0"} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <defs><clipPath id="venClip"><path d={polyV(VEN)} /></clipPath></defs>
    <path d={polyV(VEN)} fill={dark ? "#3a4a3a" : "#e8d8a0"} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {flag > 0 && (
      <g clipPath="url(#venClip)" opacity={flag}>
        <rect x={0} y={500} width={1100} height={305} fill="#f6c90e" />
        <rect x={0} y={805} width={1100} height={305} fill="#00247d" />
        <rect x={0} y={1110} width={1100} height={400} fill="#cf142b" />
      </g>
    )}
    {hi > 0 && <path d={polyV(VEN)} fill="none" stroke="#ffcc33" strokeWidth={14} opacity={hi} strokeLinejoin="round" />}
    {/* Trinidad, Aruba, Curaçao */}
    {[[-61.3, 10.4, 22], [-70.0, 12.5, 10], [-69.0, 12.2, 12]].map(([lo, la, r], i) => { const [cx, cy] = geo12(lo, la); return <ellipse key={i} cx={cx} cy={cy} rx={r} ry={r * 0.6} fill={dark ? "#1e2a24" : "#c8c49a"} stroke={INK} strokeWidth={3} />; })}
    <circle cx={CARACAS[0]} cy={CARACAS[1]} r={12} fill="#c4161c" stroke="#fff" strokeWidth={4} />
    {labels && <text x={CARACAS[0]} y={CARACAS[1] + 56} textAnchor="middle" fontFamily="Vazirmatn, sans-serif" fontWeight={800} fontSize={40} fill={dark ? "#f4efe2" : INK} stroke={dark ? "#000" : "#fff"} strokeWidth={6} paintOrder="stroke">کاراکاس</text>}
  </g>
);

// ── Miraflores palace (Caracas): low neoclassical front, cream walls, arched windows, a central pediment, the flag.
// Base centre at (x,y).
export const Miraflores: React.FC<{ x: number; y: number; s?: number; night?: boolean; lit?: number; t?: number }> = ({ x, y, s = 1, night, lit = 0, t = 0 }) => {
  const wall = night ? "#6a6470" : "#efe4c8", trim = night ? "#4a4652" : "#d4c49a", roof = night ? "#3a3440" : "#b8644a";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-460} y={-200} width={920} height={200} fill={wall} stroke={INK} strokeWidth={6} />
      <rect x={-470} y={-216} width={940} height={22} fill={trim} stroke={INK} strokeWidth={4} />
      <path d="M -470 -216 L -440 -250 L 440 -250 L 470 -216 Z" fill={roof} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {/* central portico */}
      <rect x={-120} y={-260} width={240} height={260} fill={wall} stroke={INK} strokeWidth={6} />
      <path d="M -140 -260 L 0 -340 L 140 -260 Z" fill={trim} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <circle cx={0} cy={-288} r={16} fill="#d4af37" stroke={INK} strokeWidth={3} />
      {[-90, -30, 30, 90].map((cx) => <rect key={cx} x={cx - 10} y={-240} width={20} height={240} fill="#f8f2e0" stroke={INK} strokeWidth={3} />)}
      <path d="M -40 0 V -110 Q 0 -150 40 -110 V 0 Z" fill="#3a2a20" stroke={INK} strokeWidth={4} />
      {/* arched windows */}
      {[-420, -350, -280, -210, 210, 280, 350, 420].map((cx) => (
        <g key={cx}>
          <path d={`M ${cx - 22} -40 V -130 Q ${cx} -158 ${cx + 22} -130 V -40 Z`} fill={night ? "#ffd98a" : "#5a7a8a"} opacity={night ? 0.3 + lit * 0.7 : 1} stroke={INK} strokeWidth={3} />
          <path d={`M ${cx - 28} -40 H ${cx + 28}`} stroke={INK} strokeWidth={4} />
        </g>
      ))}
      {/* flag on the roof */}
      <path d="M 0 -340 V -470" stroke="#5a4a3a" strokeWidth={6} />
      <g transform="translate(0 -470)"><VenFlag w={110} t={t} pole={false} /></g>
      {/* palms and a low fence */}
      {[-540, 540].map((px) => <g key={px} transform={`translate(${px} 0)`}><path d="M 0 0 Q -10 -120 6 -240" stroke="#6a4a2a" strokeWidth={14} fill="none" /><g fill={night ? "#1e3a28" : "#3a8a4a"} stroke={INK} strokeWidth={3}>{[-60, -20, 20, 60, 100, -100].map((a) => <path key={a} d={`M 6 -240 q ${a} ${-30 + Math.abs(a) * 0.3} ${a * 1.6} ${Math.abs(a) * 0.6}`} strokeWidth={14} stroke={night ? "#1e3a28" : "#3a8a4a"} fill="none" strokeLinecap="round" />)}</g></g>)}
      <path d="M -600 0 H 600" stroke={INK} strokeWidth={6} />
    </g>
  );
};

// ── Caracas: the green wall of El Ávila behind, towers in the valley, barrios on the hills. Ground at y.
export const Caracas: React.FC<{ y: number; night?: boolean; lit?: number; t?: number }> = ({ y, night, lit = 0 }) => {
  const av = night ? "#1a2a24" : "#4a8a5a", av2 = night ? "#22332c" : "#5c9c68";
  const bc = night ? ["#3a3a48", "#44404e", "#38404a"] : ["#d8885a", "#e8c46a", "#c86a5a", "#8ab4c8", "#e0d0b0", "#b88aa8"];
  return (
    <g>
      <path d={`M -100 ${y - 420} Q 120 ${y - 640} 360 ${y - 560} Q 560 ${y - 720} 780 ${y - 600} Q 960 ${y - 680} 1180 ${y - 520} V ${y} H -100 Z`} fill={av} />
      <path d={`M -100 ${y - 330} Q 200 ${y - 470} 480 ${y - 400} Q 760 ${y - 480} 1180 ${y - 360} V ${y} H -100 Z`} fill={av2} />
      {/* barrios: small boxes stacked up the hillsides */}
      {Array.from({ length: 60 }, (_, i) => {
        const side = i % 2, k = Math.floor(i / 2);
        const bx = side ? 1080 - (k % 10) * 34 - (Math.floor(k / 10)) * 20 : (k % 10) * 34 + Math.floor(k / 10) * 20 - 20;
        const by = y - 120 - Math.floor(k / 10) * 40 - (side ? (k % 10) * 6 : (9 - (k % 10)) * 6);
        return <g key={i}><rect x={bx} y={by} width={32} height={30} fill={bc[i % bc.length]} stroke={INK} strokeWidth={2} />{lit > 0 && i % 3 === 0 && <rect x={bx + 10} y={by + 9} width={10} height={10} fill="#ffd27a" opacity={lit} />}</g>;
      })}
      {/* towers in the valley: the twin towers of Parque Central and others */}
      {[[380, 300, 70], [470, 300, 70], [250, 200, 80], [600, 220, 90], [720, 160, 80], [160, 140, 70], [840, 180, 70]].map(([bx, h, w], i) => (
        <g key={i}>
          <rect x={bx} y={y - h - 100} width={w} height={h + 100} fill={night ? "#2a2e3a" : "#c8ccd4"} stroke={INK} strokeWidth={4} />
          {Array.from({ length: Math.floor((h + 80) / 34) }, (_, r) => Array.from({ length: 3 }, (_, c) => <rect key={`${r}-${c}`} x={bx + 10 + c * (w - 20) / 3} y={y - h - 86 + r * 34} width={(w - 20) / 3 - 8} height={16} fill={night ? "#ffd27a" : "#7a9ab0"} opacity={night ? ((r + c + i) % 3 ? lit * 0.9 : 0.1) : 0.8} />))}
        </g>
      ))}
    </g>
  );
};

// ── MDC Brooklyn: a big brown brick block with slit windows, the sign, a fence with razor wire. Base centre (x,y).
export const MDC: React.FC<{ x: number; y: number; s?: number; dawn?: boolean }> = ({ x, y, s = 1, dawn }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-420} y={-640} width={840} height={640} fill={dawn ? "#8a6a5a" : "#9a7462"} stroke={INK} strokeWidth={6} />
    <rect x={-420} y={-660} width={840} height={26} fill="#6a4e42" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 9 }, (_, r) => Array.from({ length: 14 }, (_, c) => <rect key={`${r}-${c}`} x={-390 + c * 57} y={-610 + r * 62} width={12} height={40} fill="#2a2a30" />))}
    {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M -420 ${-640 + i * 21} H 420`} stroke="#000" strokeWidth={1} opacity={0.08} />)}
    <rect x={-260} y={-150} width={520} height={70} fill="#2a2a30" stroke={INK} strokeWidth={4} />
    <text x={0} y={-104} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={900} fontSize={30} fill="#e8e4d8" letterSpacing={2}>MDC BROOKLYN</text>
    <rect x={-60} y={-70} width={120} height={70} fill="#3a3a40" stroke={INK} strokeWidth={4} />
    {/* fence with razor wire */}
    <path d="M -560 0 V -110 M 560 0 V -110" stroke="#5a5e66" strokeWidth={8} />
    {Array.from({ length: 23 }, (_, i) => <path key={i} d={`M ${-560 + i * 50} 0 V -100`} stroke="#5a5e66" strokeWidth={4} />)}
    <path d="M -560 -60 H 560" stroke="#5a5e66" strokeWidth={4} />
    {Array.from({ length: 28 }, (_, i) => <circle key={i} cx={-560 + i * 41.5} cy={-118} r={18} fill="none" stroke="#8a8e96" strokeWidth={3} />)}
  </g>
);

// ── an empty supermarket shelf (gondola), front view, top-left at (x,y)
export const Shelves: React.FC<{ x: number; y: number; w: number; h: number; items?: number }> = ({ x, y, w, h, items = 0 }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill="#e8e4da" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 4 }, (_, r) => (
      <g key={r}>
        <rect x={x} y={y + (r + 1) * (h / 4) - 18} width={w} height={18} fill="#b8bcc4" stroke={INK} strokeWidth={3} />
        <rect x={x + 6} y={y + (r + 1) * (h / 4) - 18} width={w - 12} height={6} fill="#f4f2ec" opacity={0.6} />
        {Array.from({ length: items }, (_, k) => <rect key={k} x={x + 30 + ((k * 137 + r * 61) % (w - 80))} y={y + (r + 1) * (h / 4) - 64} width={32} height={46} rx={4} fill={["#c84a3a", "#3a7ac8", "#e8b83a"][(k + r) % 3]} stroke={INK} strokeWidth={2} />)}
        {Array.from({ length: 5 }, (_, k) => <rect key={`p${k}`} x={x + 40 + k * (w - 80) / 5} y={y + (r + 1) * (h / 4) - 14} width={50} height={12} fill="#f4f2ec" stroke={INK} strokeWidth={1.5} />)}
      </g>
    ))}
  </g>
);

// ── the US courtroom: wooden bench, the seal, two flags, the judge's chair. Floor at y.
export const Courtroom: React.FC<{ y: number }> = ({ y }) => (
  <g>
    <rect x={-100} y={-100} width={1280} height={y + 100} fill="#c8b490" />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-40 + i * 100} y={0} width={60} height={y} fill="#bca684" />)}
    <rect x={-100} y={y} width={1280} height={1000} fill="#6a4a30" />
    {/* the seal */}
    <circle cx={540} cy={y - 760} r={120} fill="#e8d8a8" stroke="#8a6a2a" strokeWidth={10} />
    <circle cx={540} cy={y - 760} r={92} fill="none" stroke="#8a6a2a" strokeWidth={4} />
    <path d={`M 490 ${y - 760} q 50 -60 100 0 q -50 40 -100 0 Z`} fill="#8a6a2a" opacity={0.7} />
    {/* flags */}
    {[230, 850].map((fx, i) => (
      <g key={fx}>
        <path d={`M ${fx} ${y - 380} V ${y - 900}`} stroke="#d4af37" strokeWidth={10} />
        <path d={`M ${fx} ${y - 900} q ${i ? -60 : 60} 20 ${i ? -40 : 40} 180 q ${i ? 30 : -30} 80 0 160 Z`} fill={i ? "#1d3a8a" : "#c8202c"} stroke={INK} strokeWidth={3} />
        <path d={`M ${fx} ${y - 860} q ${i ? -40 : 40} 40 ${i ? -20 : 20} 120`} stroke="#fff" strokeWidth={10} fill="none" />
      </g>
    ))}
    {/* the bench */}
    <path d={`M 140 ${y - 380} H 940 V ${y} H 140 Z`} fill="#7a5232" stroke={INK} strokeWidth={6} />
    <rect x={120} y={y - 400} width={840} height={34} fill="#8a6038" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 5 }, (_, i) => <rect key={i} x={180 + i * 150} y={y - 330} width={110} height={290} fill="none" stroke="#5a3a20" strokeWidth={5} />)}
  </g>
);

// ── wrapped cocaine bricks, a little stack. Centre (x,y).
export const Bricks: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[[-130, 0], [0, 0], [130, 0], [-65, -70], [65, -70], [0, -140]].map(([bx, by], i) => (
      <g key={i} transform={`translate(${bx} ${by})`}>
        <rect x={-62} y={-34} width={124} height={68} rx={10} fill="#e8e0c8" stroke={INK} strokeWidth={4} />
        <path d="M -62 -10 H 62 M -20 -34 V 34" stroke="#b8a878" strokeWidth={6} />
        <rect x={-30} y={-24} width={30} height={20} fill="#c4161c" opacity={0.7} />
      </g>
    ))}
  </g>
);

// ── an election tally sheet (acta) with the QR code. Centre (x,y).
export const Acta: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-160} y={-220} width={320} height={440} fill="#000" opacity={0.25} transform="translate(8 10)" />
    <rect x={-160} y={-220} width={320} height={440} fill="#fbfaf4" stroke={INK} strokeWidth={4} />
    <rect x={-160} y={-220} width={320} height={44} fill="#1d3a8a" />
    {Array.from({ length: 9 }, (_, i) => <g key={i}><rect x={-140} y={-160 + i * 30} width={150} height={10} fill="#8a8a8a" opacity={0.6} /><rect x={30} y={-160 + i * 30} width={50 + ((i * 37) % 50)} height={10} fill={i === 1 ? "#2a8a3a" : "#5a5a5a"} opacity={0.8} /></g>)}
    <g transform="translate(40 130)">
      <rect x={-60} y={-60} width={120} height={120} fill="#fff" stroke={INK} strokeWidth={3} />
      {Array.from({ length: 64 }, (_, i) => ((i * 7919) % 3 === 0 ? <rect key={i} x={-54 + (i % 8) * 13.5} y={-54 + Math.floor(i / 8) * 13.5} width={13} height={13} fill="#111" /> : null))}
      {[[-54, -54], [20, -54], [-54, 20]].map(([qx, qy], i) => <g key={i}><rect x={qx} y={qy} width={34} height={34} fill="#111" /><rect x={qx + 7} y={qy + 7} width={20} height={20} fill="#fff" /><rect x={qx + 12} y={qy + 12} width={10} height={10} fill="#111" /></g>)}
    </g>
  </g>
);

// ── a wheelbarrow, wheel at the front (+x), handles at the back (-x); (x,y) = ground under the wheel axle's x-centre
// `load` 0..1 heaps bolívar bundles in the tray; `t` spins the wheel.
export const Wheelbarrow: React.FC<{ x: number; y: number; s?: number; t?: number; load?: number }> = ({ x, y, s = 1, t = 0, load = 1 }) => {
  const rot = t * 260;
  const cols = ["#9ac8a8", "#c89ad0", "#e8c87a", "#8ab4d8"];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* legs / stand at the back */}
      <path d="M -150 -70 L -170 0 M -60 -70 L -80 0" stroke="#3a3a40" strokeWidth={10} strokeLinecap="round" />
      {/* handles going back to the left */}
      <path d="M 60 -66 L -300 -130" stroke="#7a5230" strokeWidth={14} strokeLinecap="round" />
      <path d="M -300 -130 L -336 -136" stroke="#2a2a2a" strokeWidth={18} strokeLinecap="round" />
      {/* the money heap */}
      {load > 0 && (
        <g>
          {Array.from({ length: 22 }, (_, i) => {
            const r = Math.floor(i / 6), c = i % 6;
            if (i / 22 > load) return null;
            const bx = -190 + c * 52 + (r % 2) * 22 + r * 8, by = -150 - r * 26 - (r === 3 ? 6 : 0);
            if (r === 3 && (c < 1 || c > 3)) return null;
            return (
              <g key={i} transform={`translate(${bx} ${by}) rotate(${((i * 47) % 24) - 12})`}>
                <rect x={-38} y={-15} width={76} height={30} rx={3} fill={cols[i % 4]} stroke="#1d1d22" strokeWidth={3} />
                <rect x={-8} y={-15} width={16} height={30} fill="#f4efe2" opacity={0.85} />
                <circle cx={-22} cy={0} r={7} fill="#fff" opacity={0.45} />
              </g>
            );
          })}
        </g>
      )}
      {/* the tray (front edge slopes down to the wheel) */}
      <path d="M -240 -150 L 110 -150 L 40 -62 L -190 -62 Z" fill="#3e7a5a" stroke="#1d1d22" strokeWidth={6} strokeLinejoin="round" />
      <path d="M -226 -136 L 90 -136" stroke="#fff" strokeWidth={4} opacity={0.25} />
      <path d="M -190 -62 L 40 -62" stroke="#000" strokeWidth={6} opacity={0.25} />
      {/* the front wheel */}
      <g transform="translate(90 -46)">
        <circle r={46} fill="#2a2a2e" stroke="#1d1d22" strokeWidth={5} />
        <circle r={22} fill="#9a9aa0" stroke="#1d1d22" strokeWidth={4} />
        <g transform={`rotate(${rot})`}>{[0, 60, 120].map((a) => <path key={a} d="M -22 0 H 22" transform={`rotate(${a})`} stroke="#1d1d22" strokeWidth={4} />)}</g>
        <circle r={5} fill="#1d1d22" />
      </g>
      <path d="M 40 -62 L 90 -46" stroke="#3a3a40" strokeWidth={8} />
    </g>
  );
};

// ── a Caracas corner bakery (panadería), front view; (x,y) = bottom-left of the façade, width w
export const Bakery: React.FC<{ x: number; y: number; w: number; h: number; t?: number; breads?: number }> = ({ x, y, w, h, t = 0, breads = 1 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={0} y={-h} width={w} height={h} fill="#e8dcc0" stroke={INK} strokeWidth={6} />
    {Array.from({ length: Math.floor(h / 40) }, (_, i) => <path key={i} d={`M 0 ${-h + 40 + i * 40} H ${w}`} stroke="#000" strokeWidth={1.5} opacity={0.06} />)}
    {/* sign */}
    <rect x={30} y={-h + 30} width={w - 60} height={110} rx={10} fill="#7a3a1e" stroke={INK} strokeWidth={5} />
    <text x={w / 2} y={-h + 104} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={58} fill="#f8e0a0" letterSpacing={4}>PANADERÍA</text>
    {/* striped awning */}
    <path d={`M 10 ${-h + 160} H ${w - 10} L ${w + 10} ${-h + 250} H -10 Z`} fill="#c4161c" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 8 }, (_, i) => (
      <path key={i} d={`M ${10 + (i * (w - 20)) / 8 + (w - 20) / 32} ${-h + 160} H ${10 + (i * (w - 20)) / 8 + ((w - 20) * 3) / 32} L ${-10 + (i * (w + 20)) / 8 + ((w + 20) * 3) / 32} ${-h + 250} H ${-10 + (i * (w + 20)) / 8 + (w + 20) / 32} Z`} fill="#f4efe2" />
    ))}
    <path d={Array.from({ length: 9 }, (_, i) => `M ${-10 + (i * (w + 20)) / 9} ${-h + 250} q ${(w + 20) / 18} 34 ${(w + 20) / 9} 0`).join(" ")} fill="#c4161c" stroke={INK} strokeWidth={4} />
    {/* the shop window with a bread counter */}
    <rect x={40} y={-h + 300} width={w - 330} height={h - 420} fill="#f6e6c0" stroke={INK} strokeWidth={6} />
    <rect x={40} y={-h + 300} width={w - 330} height={h - 420} fill="#fff" opacity={0.18} />
    {[0, 1].map((r) => <path key={r} d={`M 40 ${-h + 300 + (h - 420) * (0.42 + r * 0.38)} H ${w - 290}`} stroke="#a07040" strokeWidth={10} />)}
    {breads > 0 && Array.from({ length: Math.round(8 * breads) }, (_, i) => {
      const r = i % 2, c = Math.floor(i / 2);
      return <ellipse key={i} cx={90 + c * 80} cy={-h + 300 + (h - 420) * (0.42 + r * 0.38) - 22} rx={34} ry={18} fill="#d89a4a" stroke={INK} strokeWidth={3} />;
    })}
    <path d={`M 60 ${-h + 320} L 140 ${-h + 420}`} stroke="#fff" strokeWidth={10} opacity={0.4} />
    {/* the door (right), open, warm light */}
    <rect x={w - 250} y={-h + 290} width={200} height={h - 290} fill="#ffd890" stroke={INK} strokeWidth={6} />
    <path d={`M ${w - 250} ${-h + 290} L ${w - 300} ${-h + 270} V 10 L ${w - 250} 0 Z`} fill="#7a4a2a" stroke={INK} strokeWidth={5} />
    <rect x={w - 236} y={-h + 330} width={172} height={36} fill="#7a3a1e" opacity={0.9} />
    <text x={w - 150} y={-h + 358} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={900} fontSize={24} fill="#f8e0a0">ABIERTO</text>
    <ellipse cx={w - 150} cy={-6} rx={90} ry={10} fill="#000" opacity={0.15} />
  </g>
);

// ── the Statue of Liberty, silhouette-ish with copper-green fill; (x,y) = base of the pedestal, total height ≈ 520·s
export const Liberty: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#5a9a8a" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <path d="M -70 0 L -60 -90 H 60 L 70 0 Z" fill="#b8a888" />
    <path d="M -50 -90 L -44 -170 H 44 L 50 -90 Z" fill="#c8b898" />
    <path d="M -36 -170 C -40 -250 -30 -330 -20 -360 L 24 -360 C 34 -320 40 -250 36 -170 Z" fill={c} />
    <path d="M -20 -340 C -8 -300 8 -260 6 -180" stroke="#3a7a6a" fill="none" />
    {/* raised right arm and torch */}
    <path d="M 14 -350 L 40 -440 L 56 -436 L 34 -346 Z" fill={c} />
    <path d="M 38 -440 L 60 -436 L 62 -460 L 36 -464 Z" fill="#c8a040" />
    <path d="M 49 -462 C 36 -480 52 -496 49 -510 C 62 -494 66 -478 49 -462 Z" fill="#ffcc33" />
    {/* tablet */}
    <path d="M -36 -300 L -18 -306 L -14 -250 L -32 -246 Z" fill="#4a8a7a" />
    {/* head and crown */}
    <circle cx={2} cy={-374} r={18} fill={c} />
    {[-60, -30, 0, 30, 60].map((a) => <path key={a} d="M 0 -18 L 0 -40" transform={`translate(2 -374) rotate(${a})`} strokeWidth={5} stroke={c} />)}
  </g>
);

// ── Manhattan skyline (silhouette band), from y up; `lit` lights windows
export const NYSkyline: React.FC<{ y: number; c?: string; lit?: number }> = ({ y, c = "#4a4a5e", lit = 0 }) => {
  const b: [number, number, number][] = [[-20, 120, 300], [90, 90, 420], [170, 110, 360], [270, 70, 520], [330, 120, 380], [440, 80, 640], [510, 100, 460], [600, 130, 340], [720, 80, 560], [790, 110, 420], [890, 90, 500], [970, 130, 360]];
  return (
    <g>
      {b.map(([x, w, h], i) => (
        <g key={i}>
          <rect x={x} y={y - h} width={w} height={h} fill={c} />
          {i === 5 && <path d={`M ${x + 10} ${y - h} L ${x + 40} ${y - h - 90} L ${x + 70} ${y - h} Z M ${x + 38} ${y - h - 90} V ${y - h - 160}`} fill={c} stroke={c} strokeWidth={6} />}
          {i === 3 && <path d={`M ${x + 15} ${y - h} V ${y - h - 40} H ${x + 55} V ${y - h} Z`} fill={c} />}
          {lit > 0 && Array.from({ length: Math.floor(h / 40) }, (_, r) => Array.from({ length: Math.floor(w / 30) }, (_, q) => ((r * 7 + q * 3 + i) % 4 === 0 ? <rect key={`${r}-${q}`} x={x + 8 + q * 30} y={y - h + 16 + r * 40} width={12} height={18} fill="#ffd27a" opacity={0.8 * lit} /> : null)))}
        </g>
      ))}
    </g>
  );
};
