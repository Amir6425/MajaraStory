import React from "react";
import { FONT_NUM } from "../fonts";
import { CTX, GEO } from "./geo";

// Props for Video 24 — Che Guevara. Every vehicle is drawn nose / bow to +x, so it always drives forwards to the right.
export const INK = "#1d1512";
export const W = 1080, H = 1920;
export const fa = (n: number | string) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);
export const T: React.FC<{ x: number; y: number; s: number; children: React.ReactNode; fill?: string; o?: number; stroke?: string; sw?: number; anchor?: "middle" | "start" | "end"; rot?: number }> = ({ x, y, s, children, fill = INK, o = 1, stroke, sw = 0, anchor = "middle", rot = 0 }) => (
  <text x={x} y={y} textAnchor={anchor} direction="rtl" fontFamily={FONT_NUM} fontSize={s} fill={fill} opacity={o} stroke={stroke} strokeWidth={sw} paintOrder="stroke" transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>{children}</text>
);
export const L: React.FC<{ x: number; y: number; s: number; children: React.ReactNode; fill?: string; o?: number; anchor?: "middle" | "start" | "end"; serif?: boolean; ls?: number; italic?: boolean; weight?: number }> = ({ x, y, s, children, fill = INK, o = 1, anchor = "middle", serif, ls = 0, italic, weight = 900 }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={serif ? "Georgia, 'Times New Roman', serif" : "Arial, Helvetica, sans-serif"} fontWeight={weight} fontStyle={italic ? "italic" : undefined} fontSize={s} fill={fill} opacity={o} letterSpacing={ls}>{children}</text>
);
// a layer in a rig's own 400x800 box (use inside <At>): for things held in the hands or worn over the rig
export const Layer: React.FC<{ height?: number; children: React.ReactNode }> = ({ height = 800, children }) => (
  <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>{children}</svg>
);
// rig point (rx, ry) of a rig placed with <At x y h> -> screen point
export const rigP = (x: number, y: number, h: number, rx: number, ry: number): [number, number] => [x + ((rx - 200) * h) / 800, y + ((ry - 772) * h) / 800];

// ── wheels / spokes
const Wheel: React.FC<{ r: number; t: number; v?: number; spokes?: number; tyre?: string; rim?: string }> = ({ r, t, v = 1, spokes = 18, tyre = "#1e1a18", rim = "#bcbcb4" }) => (
  <g>
    <circle r={r} fill={tyre} stroke={INK} strokeWidth={4} />
    <circle r={r * 0.78} fill="none" stroke={rim} strokeWidth={5} />
    <g transform={`rotate(${(t * v * 360) % 360})`}>{Array.from({ length: spokes }, (_, i) => <path key={i} d={`M 0 0 L ${Math.cos((i / spokes) * Math.PI * 2) * r * 0.76} ${Math.sin((i / spokes) * Math.PI * 2) * r * 0.76}`} stroke="#d8d8d0" strokeWidth={1.6} />)}</g>
    <circle r={r * 0.14} fill="#8a8a84" stroke={INK} strokeWidth={3} />
    {Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2 + t * v * 6.28; return <path key={`tr${i}`} d={`M ${Math.cos(a) * r * 0.86} ${Math.sin(a) * r * 0.86} L ${Math.cos(a) * r} ${Math.sin(a) * r}`} stroke="#3a3430" strokeWidth={3} />; })}
  </g>
);

// ── 1939 Norton 500 «La Poderosa»: the old motorbike of the 1952 trip. Ground at y = 0, front wheel at +x.
export const Norton: React.FC<{ x: number; y: number; s?: number; t: number; v?: number; children?: React.ReactNode }> = ({ x, y, s = 1, t, v = 1.6, children }) => {
  const bob = Math.sin(t * 22) * 2.5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={280} ry={16} fill="#000" opacity={0.25} />
      <g transform="translate(-185 -74)"><Wheel r={74} t={t} v={v} /></g>
      <g transform="translate(195 -74)"><Wheel r={74} t={t} v={v} /></g>
      <g transform={`translate(0 ${bob})`}>
        {/* rear mudguard + luggage rack piled with bags */}
        <path d="M -270 -96 Q -260 -170 -185 -172 Q -112 -170 -100 -110" fill="none" stroke="#2a2a2a" strokeWidth={14} />
        <rect x={-300} y={-238} width={150} height={64} rx={10} fill="#8a6a3e" stroke={INK} strokeWidth={4} />
        <rect x={-292} y={-286} width={120} height={52} rx={10} fill="#5a6a4a" stroke={INK} strokeWidth={4} />
        <path d="M -300 -206 H -150 M -230 -238 V -174 M -250 -286 V -234" stroke="#4a3420" strokeWidth={5} />
        <ellipse cx={-310} cy={-200} rx={26} ry={34} fill="#3a3430" stroke={INK} strokeWidth={4} />
        <rect x={-180} y={-232} width={44} height={60} rx={6} fill="#b04a2a" stroke={INK} strokeWidth={4} />
        {/* frame */}
        <path d="M -185 -74 L -40 -84 L 60 -168 M -185 -74 L -70 -176 L 70 -176 M -40 -84 L -70 -176" stroke="#1e1e1e" strokeWidth={12} fill="none" strokeLinejoin="round" />
        {/* engine block + cylinder fins */}
        <rect x={-62} y={-140} width={96} height={70} rx={10} fill="#9a9a94" stroke={INK} strokeWidth={4} />
        {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-40 + i * 2} y={-196 + i * 9} width={64 - i * 2} height={6} rx={2} fill="#b8b8b0" stroke={INK} strokeWidth={2} />)}
        <circle cx={-14} cy={-100} r={24} fill="#7a7a74" stroke={INK} strokeWidth={3} />
        {/* exhaust */}
        <path d="M 0 -130 Q 30 -90 -40 -50 L -250 -50" stroke="#c8c8c0" strokeWidth={13} fill="none" strokeLinecap="round" />
        <path d="M -250 -50 L -300 -46" stroke="#8a8a84" strokeWidth={16} strokeLinecap="round" />
        {/* tank (black with Norton gold line) */}
        <path d="M -70 -222 Q -60 -252 10 -252 Q 76 -250 90 -214 L 70 -184 L -66 -184 Z" fill="#141414" stroke={INK} strokeWidth={5} />
        <path d="M -56 -220 Q 10 -238 76 -214" stroke="#d8b25a" strokeWidth={4} fill="none" />
        <text x={8} y={-204} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontWeight={900} fontSize={24} fill="#f4f1ea">Norton</text>
        {/* long two-up saddle */}
        <path d="M -200 -186 Q -200 -210 -150 -208 L -60 -206 Q -50 -186 -70 -178 L -190 -176 Z" fill="#3a2418" stroke={INK} strokeWidth={4} />
        {/* girder fork, headlamp, bars */}
        <path d="M 110 -270 L 195 -74 M 128 -276 L 210 -80" stroke="#1e1e1e" strokeWidth={11} />
        <path d="M 70 -176 L 120 -270" stroke="#1e1e1e" strokeWidth={12} />
        <path d="M 160 -96 Q 195 -176 240 -112" fill="none" stroke="#2a2a2a" strokeWidth={12} />
        <path d="M 88 -300 Q 120 -284 150 -296 L 172 -310" stroke="#1e1e1e" strokeWidth={9} fill="none" strokeLinecap="round" />
        <circle cx={168} cy={-252} r={30} fill="#c8c8c0" stroke={INK} strokeWidth={4} />
        <circle cx={176} cy={-252} r={20} fill="#fff6c8" stroke={INK} strokeWidth={3} />
        <path d="M 196 -262 L 330 -300 L 330 -200 L 196 -242 Z" fill="#fff6c8" opacity={0.12} />
        {children}
      </g>
      {/* dust puffs behind */}
      {Array.from({ length: 6 }, (_, i) => { const k = (t * 1.6 + i / 6) % 1; return <circle key={i} cx={-280 - k * 260} cy={-20 - k * 50} r={14 + k * 40} fill="#c8b48e" opacity={(1 - k) * 0.55} />; })}
    </g>
  );
};

// ── the yacht «Granma» (18 m, built for 12, carried 82): white wooden cabin cruiser, bow at +x
export const Granma: React.FC<{ x: number; y: number; s?: number; t: number; men?: number; night?: boolean }> = ({ x, y, s = 1, t, men = 1, night }) => {
  const pitch = Math.sin(t * 2.2) * 3.5, heave = Math.sin(t * 2.2 + 1) * 10;
  const hull = night ? "#d8dce4" : "#f4f1ea";
  return (
    <g transform={`translate(${x} ${y + heave}) rotate(${pitch}) scale(${s})`}>
      {/* crowd on deck: heads, caps and rifles */}
      {men > 0 && Array.from({ length: 22 }, (_, i) => {
        const hx = -330 + i * 30 + (i % 3) * 6, hy = -210 - (i % 2) * 18 - (i > 6 && i < 15 ? 70 : 0);
        return (
          <g key={i} opacity={men}>
            <rect x={hx - 15} y={hy + 16} width={30} height={46} rx={10} fill={["#5f6a3e", "#4a5330", "#6a5a3e", "#3a4430"][i % 4]} stroke={INK} strokeWidth={2.5} />
            <circle cx={hx} cy={hy} r={16} fill={["#e0b490", "#c89a74", "#d8a880"][i % 3]} stroke={INK} strokeWidth={2.5} />
            <path d={`M ${hx - 17} ${hy - 4} Q ${hx} ${hy - 26} ${hx + 17} ${hy - 4} Z`} fill={["#3a4430", "#2a2420", "#5f6a3e"][i % 3]} stroke={INK} strokeWidth={2} />
            {i % 4 === 1 && <path d={`M ${hx + 10} ${hy + 30} L ${hx + 26} ${hy - 50}`} stroke="#3a2a1a" strokeWidth={5} />}
          </g>
        );
      })}
      {/* cabin + flying bridge */}
      <path d="M -170 -180 L 210 -180 L 240 -110 L -170 -110 Z" fill={hull} stroke={INK} strokeWidth={5} />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-150 + i * 60} y={-166} width={42} height={34} rx={6} fill={night ? "#ffd27a" : "#7ab0d0"} stroke={INK} strokeWidth={3} />)}
      <path d="M -110 -180 L -100 -240 L 120 -240 L 140 -180" fill="#e8e4da" stroke={INK} strokeWidth={4} />
      <path d="M -100 -240 V -262 H 120 V -240" fill="none" stroke={INK} strokeWidth={4} />
      <path d="M 30 -262 V -360" stroke={INK} strokeWidth={6} />
      <path d="M 30 -356 L 100 -340 L 30 -322 Z" fill="#c4161c" stroke={INK} strokeWidth={3} />
      {/* hull with sheer line, the name on the bow */}
      <path d="M -380 -110 L 400 -110 Q 380 -40 320 10 L -340 10 Q -372 -40 -380 -110 Z" fill={hull} stroke={INK} strokeWidth={6} />
      <path d="M -372 -60 L 380 -60 Q 360 -20 320 10 L -340 10 Q -366 -20 -372 -60 Z" fill="#1d2b4a" stroke={INK} strokeWidth={4} />
      <path d="M -378 -96 H 396" stroke="#c4161c" strokeWidth={6} />
      <text x={250} y={-72} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={30} fill="#1d1512" letterSpacing={3}>GRANMA</text>
      {/* bow spray */}
      {Array.from({ length: 6 }, (_, i) => { const k = (t * 1.4 + i / 6) % 1; return <circle key={i} cx={390 + k * 40} cy={-20 - k * 60 + k * k * 80} r={8 + k * 12} fill="#e8f4fa" opacity={(1 - k) * 0.8} />; })}
    </g>
  );
};

// ── the Santa Clara armored train (Dec 1958): diesel locomotive in front (+x) and armored cars with gun slits.
// tilt (0..1) = it comes off the rails; each car turns a little more.
export const ArmoredTrain: React.FC<{ x: number; y: number; s?: number; t: number; tilt?: number; v?: number }> = ({ x, y, s = 1, t, tilt = 0, v = 1 }) => {
  const cars = [-760, -400];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {cars.map((cx, i) => (
        <g key={i} transform={`rotate(${tilt * (i === 0 ? 14 : 8)} ${cx + 160} 0) translate(${-tilt * (i === 0 ? 40 : 18)} 0)`}>
          <rect x={cx} y={-210} width={340} height={170} rx={6} fill="#5a5e52" stroke={INK} strokeWidth={6} />
          {Array.from({ length: 6 }, (_, j) => <circle key={j} cx={cx + 20 + j * 60} cy={-196} r={4} fill="#3a3c36" />)}
          {Array.from({ length: 6 }, (_, j) => <circle key={`b${j}`} cx={cx + 20 + j * 60} cy={-54} r={4} fill="#3a3c36" />)}
          {Array.from({ length: 4 }, (_, j) => <rect key={`s${j}`} x={cx + 40 + j * 74} y={-140} width={46} height={12} fill="#111" />)}
          <rect x={cx + 10} y={-230} width={320} height={22} fill="#4a4e44" stroke={INK} strokeWidth={4} />
          <rect x={cx + 120} y={-262} width={90} height={34} fill="#4a4e44" stroke={INK} strokeWidth={4} />
          <path d={`M ${cx + 210} -248 H ${cx + 270}`} stroke="#222" strokeWidth={8} />
          <text x={cx + 170} y={-82} textAnchor="middle" fontFamily="Arial" fontWeight={900} fontSize={22} fill="#d8d4c4">FERROCARRILES</text>
          {[cx + 60, cx + 120, cx + 220, cx + 280].map((wx, j) => <g key={j} transform={`translate(${wx} -22)`}><Wheel r={22} t={t} v={v * 2.2} spokes={6} tyre="#2a2a2a" rim="#5a5a5a" /></g>)}
          <rect x={cx - 24} y={-60} width={26} height={12} fill="#2a2a2a" />
        </g>
      ))}
      {/* locomotive */}
      <g transform={`rotate(${tilt * 22} 120 0) translate(${-tilt * 60} ${-tilt * 10})`}>
        <path d="M -40 -40 V -230 H 180 V -300 H 300 V -230 Q 360 -226 380 -170 L 390 -40 Z" fill="#7a3a2a" stroke={INK} strokeWidth={6} />
        <rect x={190} y={-288} width={100} height={52} rx={6} fill="#bcd8e8" stroke={INK} strokeWidth={4} />
        <path d="M -40 -120 H 390" stroke="#e8c45a" strokeWidth={10} />
        {Array.from({ length: 5 }, (_, j) => <rect key={j} x={-20 + j * 40} y={-210} width={24} height={60} rx={4} fill="#5a2a1e" stroke={INK} strokeWidth={2} />)}
        <circle cx={372} cy={-150} r={16} fill="#fff6c8" stroke={INK} strokeWidth={3} />
        <path d="M 390 -60 L 430 -40 L 390 -40 Z" fill="#2a2a2a" />
        <rect x={60} y={-252} width={40} height={22} fill="#4a2a1e" stroke={INK} strokeWidth={3} />
        {[10, 90, 250, 330].map((wx, j) => <g key={j} transform={`translate(${wx} -24)`}><Wheel r={26} t={t} v={v * 2} spokes={6} tyre="#2a2a2a" rim="#5a5a5a" /></g>)}
      </g>
    </g>
  );
};
// railway track (sleepers + 2 rails). broken = a section torn up (x0..x1 in screen units)
export const Track: React.FC<{ y: number; broken?: [number, number] }> = ({ y, broken }) => (
  <g>
    <rect x={-200} y={y - 8} width={W + 400} height={44} fill="#7a6a58" />
    {Array.from({ length: 40 }, (_, i) => { const sx = -200 + i * 42; const off = broken && sx > broken[0] && sx < broken[1]; return <rect key={i} x={sx} y={y - 4} width={26} height={30} fill="#5a3e2a" stroke={INK} strokeWidth={2} transform={off ? `rotate(${(i % 3) * 18 - 18} ${sx + 13} ${y + 10})` : undefined} />; })}
    {broken ? <>
      <path d={`M -200 ${y} H ${broken[0]} M ${broken[1]} ${y} H ${W + 200}`} stroke="#9a9a94" strokeWidth={8} />
      <path d={`M ${broken[0]} ${y} l 80 -40 M ${broken[1]} ${y} l -60 -60`} stroke="#9a9a94" strokeWidth={8} strokeLinecap="round" />
    </> : <path d={`M -200 ${y} H ${W + 200}`} stroke="#9a9a94" strokeWidth={8} />}
  </g>
);

// ── a 1950s four-engine propliner (DC-4 / Britannia type), nose at +x. livery colour c, tail flag drawn by tail()
export const Propliner: React.FC<{ x: number; y: number; s?: number; t: number; rot?: number; c?: string; label?: string; gear?: boolean }> = ({ x, y, s = 1, t, rot = 0, c = "#1d3a7a", label, gear }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {/* far wing + engines */}
    <path d="M -40 -10 L -150 -90 L -90 -90 L 60 -12 Z" fill="#a8aab0" stroke={INK} strokeWidth={4} />
    {[-110, -60].map((ex, i) => <g key={i}><rect x={ex - 10} y={-72 + i * 24} width={56} height={22} rx={10} fill="#8a8c92" stroke={INK} strokeWidth={3} /></g>)}
    {/* fuselage */}
    <path d="M -330 -20 Q -350 -60 -320 -66 L -300 -66 L 220 -60 Q 330 -54 350 -24 Q 330 6 220 10 L -280 6 Q -320 4 -330 -20 Z" fill="#f4f4f0" stroke={INK} strokeWidth={5} />
    <path d="M -316 -26 L 340 -26 Q 336 -14 320 -8 L -300 -10 Z" fill={c} />
    {Array.from({ length: 13 }, (_, i) => <rect key={i} x={-220 + i * 34} y={-50} width={18} height={16} rx={5} fill="#3a4a5a" />)}
    <path d="M 300 -50 Q 326 -48 338 -34 L 300 -36 Z" fill="#3a4a5a" />
    {/* tail */}
    <path d="M -250 -62 L -320 -180 L -280 -184 L -190 -64 Z" fill={c} stroke={INK} strokeWidth={4} />
    <path d="M -300 -30 L -360 -40 L -350 -10 L -290 -12 Z" fill="#d8d8d4" stroke={INK} strokeWidth={3} />
    {label && <text x={0} y={-74} textAnchor="middle" fontFamily="Arial" fontWeight={900} fontSize={24} fill={c} letterSpacing={2}>{label}</text>}
    {/* near wing + engines with spinning props */}
    <path d="M -40 -4 L -170 120 L -100 124 L 70 0 Z" fill="#c8cad0" stroke={INK} strokeWidth={5} />
    {[[-40, 40], [-100, 92]].map(([ex, ey], i) => (
      <g key={i} transform={`translate(${ex} ${ey})`}>
        <rect x={-20} y={-14} width={86} height={28} rx={13} fill="#9a9ca2" stroke={INK} strokeWidth={3} />
        <circle cx={72} cy={0} r={7} fill="#3a3a3a" />
        <ellipse cx={74} cy={0} rx={6} ry={44 * Math.abs(Math.cos(t * 50 + i))} fill="#2a2a2a" opacity={0.6} />
        <ellipse cx={74} cy={0} rx={4} ry={46} fill="#2a2a2a" opacity={0.12} />
      </g>
    ))}
    {gear && <g stroke={INK} strokeWidth={5}><path d="M 200 8 V 40 M -60 8 V 48" /><circle cx={200} cy={48} r={12} fill="#2a2a2a" /><circle cx={-60} cy={56} r={14} fill="#2a2a2a" /></g>}
  </g>
);

// ── sugar cane, jungle, Sierra Maestra mountains
export const Cane: React.FC<{ x: number; y: number; h?: number; t?: number; seed?: number; dark?: boolean; part?: number }> = ({ x, y, h = 420, t = 0, seed = 0, dark, part = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    {Array.from({ length: 7 }, (_, i) => {
      const dx = (i - 3) * 22 + ((seed * 13 + i * 7) % 11), hh = h * (0.75 + ((i * 37 + seed * 11) % 25) / 100), sw = Math.sin(t * 1.6 + i + seed) * 8 + (i < 3 ? -part : part) * 60;
      const c = dark ? ["#2a4a22", "#22401c", "#2e5226"][i % 3] : ["#6a9a3a", "#5a8a32", "#7aaa42"][i % 3];
      return (
        <g key={i}>
          <path d={`M ${dx} 0 Q ${dx + sw * 0.3} ${-hh * 0.5} ${dx + sw} ${-hh}`} stroke={dark ? "#3a5a2a" : "#8aa04a"} strokeWidth={9} fill="none" />
          {Array.from({ length: 4 }, (_, j) => <path key={j} d={`M ${dx + sw * (j / 4)} ${-hh * (0.25 + j * 0.2)} q ${(j % 2 ? 1 : -1) * 70} ${-20} ${(j % 2 ? 1 : -1) * 110} 30`} stroke={c} strokeWidth={8} fill="none" strokeLinecap="round" />)}
          <path d={`M ${dx + sw} ${-hh} q -50 -10 -80 30 M ${dx + sw} ${-hh} q 50 -14 90 26`} stroke={c} strokeWidth={8} fill="none" strokeLinecap="round" />
        </g>
      );
    })}
  </g>
);
export const Jungle: React.FC<{ y: number; t?: number; c?: string; c2?: string; n?: number; seed?: number }> = ({ y, t = 0, c = "#2e5a2a", c2 = "#24481f", n = 9, seed = 0 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const x = (i * 1200) / (n - 1) - 60 + ((seed * 31 + i * 17) % 40), r = 110 + ((i * 53 + seed * 7) % 60), sw = Math.sin(t * 0.9 + i) * 4;
      return (
        <g key={i} transform={`translate(${x + sw} ${y})`}>
          <path d={`M -8 0 L -14 ${-r * 1.6} L 14 ${-r * 1.6} L 8 0 Z`} fill="#4a3424" />
          <circle cx={0} cy={-r * 1.9} r={r} fill={i % 2 ? c : c2} stroke={INK} strokeWidth={4} />
          <circle cx={-r * 0.6} cy={-r * 1.5} r={r * 0.7} fill={i % 2 ? c2 : c} stroke={INK} strokeWidth={4} />
          <circle cx={r * 0.6} cy={-r * 1.55} r={r * 0.65} fill={i % 2 ? c : c2} stroke={INK} strokeWidth={4} />
        </g>
      );
    })}
  </g>
);
export const RoyalPalm: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -14 0 Q -20 -200 -8 -420 L 8 -420 Q 20 -200 14 0 Z" fill="#c8c0b0" stroke={INK} strokeWidth={4} />
    <path d="M -9 -420 L -6 -500 L 6 -500 L 9 -420 Z" fill="#6a9a3a" stroke={INK} strokeWidth={3} />
    {[-160, -120, -70, -25, 25, 70, 120, 160].map((a, i) => <path key={i} d="M 0 0 C 50 -30 120 -10 170 50 C 110 20 50 14 0 0 Z" fill={i % 2 ? "#3a7a32" : "#4a8a3a"} stroke={INK} strokeWidth={3} transform={`translate(0 -500) rotate(${a + Math.sin(t * 1.4 + i) * 4})`} />)}
  </g>
);
export const Sierra: React.FC<{ y: number; c?: string; c2?: string; mist?: boolean }> = ({ y, c = "#3e6a3a", c2 = "#2e5230", mist }) => (
  <g>
    <path d={`M -100 ${y} L 80 ${y - 420} L 240 ${y - 300} L 420 ${y - 560} L 620 ${y - 340} L 800 ${y - 500} L 1000 ${y - 280} L 1180 ${y - 380} V ${y + 400} H -100 Z`} fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d={`M -100 ${y + 120} L 140 ${y - 200} L 360 ${y - 40} L 560 ${y - 260} L 760 ${y - 60} L 960 ${y - 220} L 1180 ${y - 20} V ${y + 500} H -100 Z`} fill={c2} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {mist && <g opacity={0.5}>{[0, 1, 2].map((i) => <ellipse key={i} cx={200 + i * 340} cy={y - 220 + i * 40} rx={260} ry={40} fill="#e8eef0" />)}</g>}
  </g>
);
export const Andes: React.FC<{ y: number }> = ({ y }) => (
  <g>
    <path d={`M -100 ${y} L 120 ${y - 520} L 300 ${y - 330} L 520 ${y - 700} L 740 ${y - 380} L 900 ${y - 600} L 1180 ${y - 260} V ${y + 300} H -100 Z`} fill="#7a7c8e" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d={`M 120 ${y - 520} L 170 ${y - 450} L 140 ${y - 430} L 100 ${y - 470} Z M 520 ${y - 700} L 600 ${y - 580} L 560 ${y - 570} L 520 ${y - 610} L 470 ${y - 590} Z M 900 ${y - 600} L 960 ${y - 520} L 900 ${y - 530} L 860 ${y - 545} Z`} fill="#f4f6f8" stroke={INK} strokeWidth={3} />
    <path d={`M -100 ${y + 40} Q 300 ${y - 160} 600 ${y - 40} T 1180 ${y - 60} V ${y + 300} H -100 Z`} fill="#b89a6a" stroke={INK} strokeWidth={5} />
  </g>
);

// ── doctor's bag and the ammunition box
export const MedBag: React.FC<{ x: number; y: number; s?: number; glow?: number }> = ({ x, y, s = 1, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow > 0 && <circle r={150} fill="#fff4c0" opacity={glow * 0.5} />}
    <path d="M -50 -70 Q -50 -110 0 -110 Q 50 -110 50 -70" stroke="#2a1a10" strokeWidth={12} fill="none" />
    <path d="M -110 -70 L 110 -70 L 124 70 L -124 70 Z" fill="#5a2e1a" stroke={INK} strokeWidth={6} />
    <path d="M -116 -30 H 116" stroke="#3a1e10" strokeWidth={6} />
    <rect x={-14} y={-6} width={28} height={64} fill="#fff" /><rect x={-32} y={12} width={64} height={28} fill="#fff" />
    <rect x={-12} y={-4} width={24} height={60} fill="#d8202a" /><rect x={-30} y={14} width={60} height={24} fill="#d8202a" />
    <circle cx={-90} cy={-50} r={7} fill="#d8b25a" /><circle cx={90} cy={-50} r={7} fill="#d8b25a" />
  </g>
);
export const AmmoBox: React.FC<{ x: number; y: number; s?: number; glow?: number; rot?: number }> = ({ x, y, s = 1, glow = 0, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {glow > 0 && <circle r={150} fill="#ffd07a" opacity={glow * 0.5} />}
    <rect x={-120} y={-80} width={240} height={150} rx={8} fill="#5a6238" stroke={INK} strokeWidth={6} />
    <rect x={-130} y={-96} width={260} height={30} rx={6} fill="#4a5230" stroke={INK} strokeWidth={5} />
    <path d="M -40 -96 Q 0 -130 40 -96" stroke="#2a2a20" strokeWidth={10} fill="none" />
    <text x={0} y={-4} textAnchor="middle" fontFamily="Arial" fontWeight={900} fontSize={30} fill="#e8e0b8" letterSpacing={2}>CAL .30</text>
    <text x={0} y={36} textAnchor="middle" fontFamily="Arial" fontWeight={900} fontSize={20} fill="#e8e0b8" letterSpacing={2}>AMMUNITION</text>
    {Array.from({ length: 6 }, (_, i) => <g key={i} transform={`translate(${-70 + i * 28} -104)`}><rect x={-6} y={-30} width={12} height={30} fill="#d8a84a" stroke={INK} strokeWidth={2} /><path d="M -6 -30 Q 0 -44 6 -30 Z" fill="#b8742a" stroke={INK} strokeWidth={2} /></g>)}
  </g>
);
// a stethoscope worn round the neck (rig layer)
export const Stetho: React.FC = () => (
  <g fill="none" strokeLinecap="round">
    <path d="M 150 420 Q 140 520 190 540 Q 240 520 250 420" stroke="#2a2a2a" strokeWidth={9} />
    <path d="M 190 540 Q 196 590 232 600" stroke="#2a2a2a" strokeWidth={9} />
    <circle cx={240} cy={604} r={16} fill="#c8c8c0" stroke={INK} strokeWidth={4} />
  </g>
);
// the old rubber-bulb asthma inhaler (1930s)
export const Inhaler: React.FC<{ x: number; y: number; s?: number; squeeze?: number }> = ({ x, y, s = 1, squeeze = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={-60} cy={0} rx={46 * (1 - squeeze * 0.3)} ry={36 * (1 + squeeze * 0.15)} fill="#a83a2a" stroke={INK} strokeWidth={5} />
    <path d="M -16 -8 H 40 V 8 H -16 Z" fill="#a83a2a" stroke={INK} strokeWidth={4} />
    <path d="M 40 -22 Q 90 -30 110 -6 L 110 6 Q 90 30 40 22 Z" fill="#e8f0f4" stroke={INK} strokeWidth={4} opacity={0.9} />
    {squeeze > 0.2 && Array.from({ length: 5 }, (_, i) => <circle key={i} cx={120 + i * 16} cy={(i % 2 ? -1 : 1) * i * 4} r={6 + i * 2} fill="#fff" opacity={0.6 - i * 0.1} />)}
  </g>
);

// ── banknote of the Banco Nacional de Cuba (1960 issue), signed only «Che»; sign = 0..1 how much of the name is written
export const Peso: React.FC<{ x: number; y: number; s?: number; rot?: number; sign?: number; val?: string; c?: string }> = ({ x, y, s = 1, rot = 0, sign = 1, val = "10", c = "#7a5a2a" }) => {
  const len = 420;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <rect x={-330} y={-150} width={660} height={300} rx={10} fill="#f0e2bc" stroke={INK} strokeWidth={5} />
      <rect x={-310} y={-130} width={620} height={260} rx={6} fill="none" stroke={c} strokeWidth={8} />
      {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M ${-310 + i * 29} -130 q 14 20 0 40 q -14 20 0 40`} stroke={c} strokeWidth={2} fill="none" opacity={0.35} />)}
      <text x={0} y={-82} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={30} fill={c} letterSpacing={2}>BANCO NACIONAL DE CUBA</text>
      <ellipse cx={-180} cy={10} rx={70} ry={86} fill="#e4d2a4" stroke={c} strokeWidth={5} />
      <path d="M -230 80 Q -228 10 -180 0 Q -132 10 -130 80 Z" fill={c} opacity={0.55} />
      <circle cx={-180} cy={-24} r={34} fill={c} opacity={0.55} />
      {[[-280, -100], [280, -100], [-280, 104], [280, 104]].map(([cx, cy], i) => <text key={i} x={cx} y={cy + 14} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={40} fill={c}>{val}</text>)}
      <text x={110} y={-10} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={54} fill={c}>{val} PESOS</text>
      <text x={110} y={30} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={20} fill={c}>PRESIDENTE DEL BANCO</text>
      <path d="M 10 96 H 220" stroke={c} strokeWidth={2} />
      {/* «Che» handwritten above the line */}
      <path d="M 52 60 C 30 40 40 84 64 76 M 74 46 C 70 70 72 82 74 90 C 80 70 96 66 98 88 M 116 74 C 136 72 136 56 120 60 C 106 66 110 92 136 86 C 150 82 160 70 178 66"
        fill="none" stroke="#1a2a6a" strokeWidth={5} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - sign)} />
    </g>
  );
};
// a fountain pen; tip at (0,0)
export const Pen: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 30 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M 0 0 L -8 -30 L 8 -30 Z" fill="#d8b25a" stroke={INK} strokeWidth={2} />
    <rect x={-12} y={-190} width={24} height={162} rx={10} fill="#1a1a1a" stroke={INK} strokeWidth={3} />
    <rect x={-13} y={-120} width={26} height={8} fill="#d8b25a" />
  </g>
);
// a hand (fingers to +x) holding a lit cigar, with curling smoke
export const CigarHand: React.FC<{ x: number; y: number; s?: number; t: number; rot?: number }> = ({ x, y, s = 1, t, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -260 30 L -80 -10 L -70 50 L -250 90 Z" fill="#5f6a3e" stroke={INK} strokeWidth={5} />
    <path d="M -80 -16 Q -20 -40 30 -20 Q 50 0 30 30 Q -20 60 -76 52 Z" fill="#e8bc94" stroke={INK} strokeWidth={5} />
    <rect x={-6} y={-30} width={160} height={22} rx={10} fill="#6a3e1e" stroke={INK} strokeWidth={4} transform="rotate(-8)" />
    <rect x={30} y={-31} width={14} height={24} fill="#c4161c" transform="rotate(-8)" />
    <circle cx={152} cy={-41} r={10} fill="#ff7a2a" />
    <circle cx={152} cy={-41} r={6} fill="#ffd24a" />
    <path d="M 0 -14 Q 10 -44 40 -30 M 0 6 Q 16 -20 44 -10" stroke={INK} strokeWidth={3} fill="none" />
    {Array.from({ length: 7 }, (_, i) => { const k = (t * 0.45 + i / 7) % 1; return <circle key={i} cx={152 + Math.sin(k * 9 + i) * 26 * k} cy={-52 - k * 300} r={8 + k * 30} fill="#e8e4dc" opacity={(1 - k) * 0.45} />; })}
  </g>
);

// ── La Cabaña fortress wall (Havana), night; and the adobe schoolhouse of La Higuera (Bolivia)
export const Fortress: React.FC<{ y: number; lit?: number }> = ({ y, lit = 1 }) => (
  <g>
    <path d={`M -100 ${y} L -100 ${y - 620} L 1180 ${y - 620} L 1180 ${y} Z`} fill="#8a7a62" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-100 + i * 110} y={y - 680} width={70} height={64} fill="#8a7a62" stroke={INK} strokeWidth={5} />)}
    {Array.from({ length: 14 }, (_, r) => Array.from({ length: 12 }, (_, c) => <rect key={`${r}-${c}`} x={-100 + c * 110 + (r % 2) * 55} y={y - 610 + r * 44} width={104} height={40} fill="none" stroke="#6a5a46" strokeWidth={2} opacity={0.6} />))}
    <path d={`M 400 ${y} V ${y - 260} Q 540 ${y - 400} 680 ${y - 260} V ${y} Z`} fill="#2a2018" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${430 + i * 45} ${y} V ${y - 270 - Math.sin((i / 5) * Math.PI) * 90}`} stroke="#1a1410" strokeWidth={10} />)}
    <circle cx={330} cy={y - 330} r={20} fill="#ffd27a" opacity={lit} />
    <circle cx={750} cy={y - 330} r={20} fill="#ffd27a" opacity={lit} />
    <rect x={-100} y={y} width={W + 200} height={500} fill="#5a4a3a" />
  </g>
);
export const Schoolhouse: React.FC<{ x: number; y: number; s?: number; flash?: number }> = ({ x, y, s = 1, flash = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -380 0 V -300 H 380 V 0 Z" fill="#b8966a" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M -380 ${-40 - i * 34} H 380`} stroke="#9a7a52" strokeWidth={2} opacity={0.6} />)}
    <path d="M -420 -290 L 0 -440 L 420 -290 Z" fill="#a8482a" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${-400 + i * 70} -298 L ${-20 + i * 2} -436`} stroke="#7a3018" strokeWidth={3} opacity={0.5} />)}
    <rect x={-90} y={-220} width={130} height={220} fill="#3a2a1e" stroke={INK} strokeWidth={5} />
    <rect x={150} y={-220} width={130} height={110} fill={flash > 0 ? "#ffe9a0" : "#1a1410"} stroke={INK} strokeWidth={5} />
    {flash > 0 && <path d="M 150 -220 L 60 120 L 420 120 L 280 -110 Z" fill="#ffe9a0" opacity={flash * 0.35} />}
    <path d="M 215 -220 V -110 M 150 -165 H 280" stroke="#5a4030" strokeWidth={5} />
    <rect x={-300} y={-220} width={130} height={110} fill="#1a1410" stroke={INK} strokeWidth={5} />
  </g>
);

// ── documents
export const Passport: React.FC<{ x: number; y: number; k: number; open: number; stamp: number; children?: React.ReactNode }> = ({ x, y, k, open, stamp, children }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-10} y={-230} width={340} height={460} rx={14} fill="#f4efe2" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M 170 ${-120 + i * 34} H 300`} stroke="#b8ac98" strokeWidth={5} strokeLinecap="round" />)}
    <rect x={20} y={-180} width={130} height={170} fill="#ddd2bc" stroke={INK} strokeWidth={4} />
    <g transform="translate(20 -180)">{children}</g>
    <text x={160} y={-140} fontFamily="Arial" fontWeight={900} fontSize={22} fill={INK}>ADOLFO</text>
    <text x={160} y={-112} fontFamily="Arial" fontWeight={900} fontSize={22} fill={INK}>MENA GONZÁLEZ</text>
    <text x={30} y={40} fontFamily="Arial" fontWeight={700} fontSize={18} fill="#6a5a4a">ORIENTAL REPUBLIC OF URUGUAY</text>
    {stamp > 0 && <g transform={`translate(220 140) rotate(-14) scale(${1 + (1 - stamp) * 1.4})`} opacity={stamp}><circle r={74} fill="none" stroke="#2a4a9a" strokeWidth={7} /><circle r={58} fill="none" stroke="#2a4a9a" strokeWidth={3} /><text y={-12} textAnchor="middle" fontFamily="Arial" fontWeight={900} fontSize={22} fill="#2a4a9a">LA PAZ</text><text y={20} textAnchor="middle" fontFamily="Arial" fontWeight={900} fontSize={22} fill="#2a4a9a">1966</text></g>}
    {/* the cover swings open around the spine (x = -10) */}
    <g transform={`translate(-10 0) scale(${Math.cos(open * Math.PI)} 1)`}>
      <rect x={0} y={-230} width={340} height={460} rx={14} fill={open < 0.5 ? "#2a3a6a" : "#f4efe2"} stroke={INK} strokeWidth={6} />
      {open < 0.5 && <g><circle cx={170} cy={-40} r={60} fill="none" stroke="#d8b25a" strokeWidth={5} /><path d="M 170 -80 l 12 30 h 30 l -24 20 l 10 30 l -28 -18 l -28 18 l 10 -30 l -24 -20 h 30 Z" fill="#d8b25a" /><text x={170} y={100} textAnchor="middle" fontFamily="Georgia" fontWeight={900} fontSize={34} fill="#d8b25a">PASAPORTE</text><text x={170} y={140} textAnchor="middle" fontFamily="Georgia" fontWeight={700} fontSize={22} fill="#d8b25a">URUGUAY</text></g>}
    </g>
  </g>
) : null;
export const FingerCard: React.FC<{ x: number; y: number; k: number; prints: number; t: number }> = ({ x, y, k, prints, t }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k}) rotate(-3)`}>
    <rect x={-400} y={-260} width={800} height={520} rx={8} fill="#f4efe2" stroke={INK} strokeWidth={6} />
    <text x={0} y={-200} textAnchor="middle" fontFamily="Arial" fontWeight={900} fontSize={30} fill={INK} letterSpacing={2}>REPÚBLICA DE BOLIVIA · IDENTIFICACIÓN</text>
    <path d="M -380 -176 H 380" stroke={INK} strokeWidth={3} />
    {Array.from({ length: 5 }, (_, i) => {
      const cx = -300 + i * 150, on = Math.min(1, Math.max(0, prints * 5 - i));
      return (
        <g key={i}>
          <rect x={cx - 66} y={-150} width={132} height={190} fill="none" stroke="#8a7a62" strokeWidth={3} />
          <text x={cx} y={70} textAnchor="middle" fontFamily="Arial" fontWeight={700} fontSize={18} fill="#6a5a4a">{["PULGAR", "ÍNDICE", "MEDIO", "ANULAR", "MEÑIQUE"][i]}</text>
          <g opacity={on} transform={`translate(${cx} -56)`}>
            {Array.from({ length: 9 }, (_, j) => <ellipse key={j} cx={0} cy={0} rx={10 + j * 6} ry={14 + j * 8} fill="none" stroke="#1d1512" strokeWidth={3} opacity={0.75} strokeDasharray={j % 2 ? "14 6" : "30 5"} transform={`rotate(${i * 9 - 18})`} />)}
          </g>
        </g>
      );
    })}
    <path d="M -380 110 H 380 M -380 170 H 100 M -380 220 H 200" stroke="#b8ac98" strokeWidth={4} />
    <text x={-370} y={100} fontFamily="Arial" fontWeight={700} fontSize={20} fill="#6a5a4a">NOMBRE: ERNESTO GUEVARA</text>
    <text x={-370} y={160} fontFamily="Arial" fontWeight={700} fontSize={20} fill="#6a5a4a">FECHA: 10 · X · 1967</text>
    {/* magnifying glass sliding over the prints */}
    <g transform={`translate(${-300 + ((t * 160) % 600)} -40)`}><circle r={84} fill="#cfe4f0" opacity={0.35} stroke="#3a3a3a" strokeWidth={12} /><path d="M 60 60 L 150 150" stroke="#5a3a1e" strokeWidth={24} strokeLinecap="round" /></g>
  </g>
) : null;

// ── «Guerrillero Heroico»: the famous high-contrast portrait (black on red). Drawn freely as a stencil, not traced.
export const Guerrillero: React.FC<{ x: number; y: number; s?: number; bg?: string; fg?: string }> = ({ x, y, s = 1, bg = "#d8202a", fg = "#111" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-200} y={-240} width={400} height={480} fill={bg} />
    {/* hair falling to the shoulders */}
    <path d="M -130 -40 C -170 60 -150 160 -100 220 L 120 220 C 160 150 170 60 140 -50 Z" fill={fg} />
    {/* face (light area cut out of the black) */}
    <path d="M -86 -60 C -90 20 -60 110 0 130 C 60 110 92 30 90 -60 C 70 -90 -66 -92 -86 -60 Z" fill={bg} />
    {/* beard + moustache + shadow side */}
    <path d="M -70 60 C -50 140 50 140 72 60 C 50 90 40 70 0 74 C -40 70 -50 90 -70 60 Z" fill={fg} />
    <path d="M -40 46 Q 0 30 40 46 Q 0 56 -40 46 Z" fill={fg} />
    <path d="M 40 -60 C 90 -40 92 40 70 70 C 74 20 60 -20 40 -60 Z" fill={fg} />
    <path d="M -56 -14 Q -36 -24 -16 -14 M 18 -14 Q 38 -24 58 -14" stroke={fg} strokeWidth={10} strokeLinecap="round" fill="none" />
    <path d="M -50 0 Q -36 6 -22 0 M 24 0 Q 38 6 52 0" stroke={fg} strokeWidth={7} fill="none" />
    <path d="M -2 0 Q -10 30 4 34" stroke={fg} strokeWidth={6} fill="none" />
    {/* beret with the star, tilted */}
    <path d="M -150 -70 C -170 -150 -60 -200 40 -190 C 140 -182 180 -120 140 -60 C 60 -96 -60 -100 -150 -70 Z" fill={fg} />
    <path d="M 0 -150 l 10 22 h 24 l -19 14 l 8 23 l -23 -14 l -23 14 l 8 -23 l -19 -14 h 24 Z" fill={bg} />
    {/* collar of the zipped jacket */}
    <path d="M -100 220 L -60 150 L 0 200 L 60 150 L 110 220 Z" fill={fg} />
    <path d="M -60 150 L 0 200 L 60 150" stroke={bg} strokeWidth={6} fill="none" />
  </g>
);
export const TShirt: React.FC<{ x: number; y: number; s?: number; c?: string; rot?: number }> = ({ x, y, s = 1, c = "#f4f1ea", rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -90 -150 L -200 -100 L -160 -10 L -120 -30 L -120 170 L 120 170 L 120 -30 L 160 -10 L 200 -100 L 90 -150 Q 0 -100 -90 -150 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -90 -150 Q 0 -100 90 -150" stroke={INK} strokeWidth={5} fill="none" />
    <g transform="translate(0 30) scale(0.42)"><Guerrillero x={0} y={0} /></g>
  </g>
);

// ── flags
export const CubaFlag: React.FC<{ x: number; y: number; w: number; t?: number }> = ({ x, y, w, t = 0 }) => {
  const h = w * 0.5, wav = (i: number) => Math.sin(t * 4 + i) * w * 0.02;
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M 0 ${(i * h) / 5} Q ${w / 2} ${(i * h) / 5 + wav(1)} ${w} ${(i * h) / 5} V ${((i + 1) * h) / 5} Q ${w / 2} ${((i + 1) * h) / 5 + wav(1)} 0 ${((i + 1) * h) / 5} Z`} fill={i % 2 ? "#fff" : "#1d3a8a"} />)}
      <path d={`M 0 0 L ${h * 0.86} ${h / 2} L 0 ${h} Z`} fill="#d8202a" />
      <path d={`M ${h * 0.29} ${h / 2 - h * 0.13} l ${h * 0.03} ${h * 0.09} h ${h * 0.1} l -${h * 0.08} ${h * 0.06} l ${h * 0.03} ${h * 0.1} l -${h * 0.08} -${h * 0.06} l -${h * 0.08} ${h * 0.06} l ${h * 0.03} -${h * 0.1} l -${h * 0.08} -${h * 0.06} h ${h * 0.1} Z`} fill="#fff" />
      <rect x={0} y={0} width={w} height={h} fill="none" stroke={INK} strokeWidth={4} />
    </g>
  );
};
export const ArgFlag: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width={w} height={w * 0.21} fill="#74acdf" /><rect y={w * 0.21} width={w} height={w * 0.21} fill="#fff" /><rect y={w * 0.42} width={w} height={w * 0.21} fill="#74acdf" />
    <circle cx={w / 2} cy={w * 0.315} r={w * 0.06} fill="#f6b40e" stroke="#85340a" strokeWidth={2} />
    <rect width={w} height={w * 0.63} fill="none" stroke={INK} strokeWidth={4} />
  </g>
);
export const BolFlag: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <g transform={`translate(${x} ${y})`}><rect width={w} height={w * 0.22} fill="#d52b1e" /><rect y={w * 0.22} width={w} height={w * 0.22} fill="#f9e300" /><rect y={w * 0.44} width={w} height={w * 0.22} fill="#007934" /><rect width={w} height={w * 0.66} fill="none" stroke={INK} strokeWidth={4} /></g>
);
export const MexFlag: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <g transform={`translate(${x} ${y})`}><rect width={w / 3} height={w * 0.57} fill="#006847" /><rect x={w / 3} width={w / 3} height={w * 0.57} fill="#fff" /><rect x={(2 * w) / 3} width={w / 3} height={w * 0.57} fill="#ce1126" /><circle cx={w / 2} cy={w * 0.285} r={w * 0.06} fill="#8a6a3a" /><rect width={w} height={w * 0.57} fill="none" stroke={INK} strokeWidth={4} /></g>
);

// ── maps. A map view puts longitude lon0 / latitude lat0 at screen (cx, cy) with k pixels per degree.
export type View = { lon0: number; lat0: number; k: number; cx?: number; cy?: number };
export const proj = (v: View, lon: number, lat: number): [number, number] => [(v.cx ?? 540) + (lon - v.lon0) * v.k, (v.cy ?? 900) - (lat - v.lat0) * v.k];
export const GeoMap: React.FC<{ v: View; fill?: Record<string, string>; land?: string; sea?: string; sea2?: string; grid?: boolean; only?: string[]; id: string }> = ({ v, fill = {}, land = "#e8dcbc", sea = "#8fb4c4", sea2 = "#6f98ac", grid = true, only, id }) => (
  <g>
    <defs><radialGradient id={id} cx="0.5" cy="0.45" r="0.8"><stop offset="0" stopColor={sea} /><stop offset="1" stopColor={sea2} /></radialGradient></defs>
    <rect x={-200} y={-200} width={W + 400} height={H + 400} fill={`url(#${id})`} />
    {grid && <g stroke="#fff" strokeWidth={1.5} opacity={0.18}>{Array.from({ length: 37 }, (_, i) => { const lon = -180 + i * 10; const [x] = proj(v, lon, 0); return <path key={`a${i}`} d={`M ${x} -200 V ${H + 200}`} />; })}{Array.from({ length: 19 }, (_, i) => { const lat = -90 + i * 10; const [, y] = proj(v, 0, lat); return <path key={`b${i}`} d={`M -200 ${y} H ${W + 200}`} />; })}</g>}
    <g transform={`translate(${(v.cx ?? 540) - v.lon0 * v.k} ${(v.cy ?? 900) + v.lat0 * v.k}) scale(${v.k})`} strokeLinejoin="round">
      {/* soft drop shadow of the land */}
      <g transform={`translate(${6 / v.k} ${8 / v.k})`} opacity={0.25}>{!only && <path d={CTX} fill="#2a3a44" />}{Object.entries(GEO).filter(([c]) => !only || only.includes(c)).map(([c, d]) => <path key={c} d={d} fill="#2a3a44" />)}</g>
      {!only && <path d={CTX} fill={land} opacity={0.75} stroke={INK} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />}
      {Object.entries(GEO).filter(([c]) => !only || only.includes(c)).map(([c, d]) => <path key={c} d={d} fill={fill[c] ?? land} stroke={INK} strokeWidth={2.4} vectorEffect="non-scaling-stroke" />)}
    </g>
  </g>
);
export const Pin: React.FC<{ x: number; y: number; k: number; label?: string; c?: string; side?: 1 | -1; s?: number }> = ({ x, y, k, label, c = "#c4161c", side = 1, s = 1 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k * s})`}>
    <path d="M 0 0 C -10 -24 -34 -40 -34 -64 A 34 34 0 1 1 34 -64 C 34 -40 10 -24 0 0 Z" fill={c} stroke={INK} strokeWidth={5} />
    <circle cx={0} cy={-64} r={13} fill="#fff" />
    {label && <g><rect x={side > 0 ? 44 : -44 - label.length * 25 - 40} y={-100} width={label.length * 25 + 40} height={64} rx={14} fill="#fff" stroke={INK} strokeWidth={4} /><text x={side > 0 ? 64 + (label.length * 25) / 2 : -64 - (label.length * 25) / 2} y={-56} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={38} fill={INK}>{label}</text></g>}
  </g>
) : null;
// a dashed route drawn along points up to k (0..1); returns the tip position + heading via onTip
export const routeAt = (pts: [number, number][], k: number) => {
  const segs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const tot = segs.reduce((a, b) => a + b, 0);
  let d = tot * Math.max(0, Math.min(1, k));
  for (let i = 0; i < segs.length; i++) {
    if (d <= segs[i] || i === segs.length - 1) {
      const f = segs[i] ? Math.min(1, d / segs[i]) : 0, a = pts[i], b = pts[i + 1];
      return { x: a[0] + (b[0] - a[0]) * f, y: a[1] + (b[1] - a[1]) * f, ang: (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI, i, f };
    }
    d -= segs[i];
  }
  return { x: pts[0][0], y: pts[0][1], ang: 0, i: 0, f: 0 };
};
export const Route: React.FC<{ pts: [number, number][]; k: number; c?: string; w?: number; dash?: boolean }> = ({ pts, k, c = "#c4161c", w = 10, dash = true }) => {
  if (k <= 0) return null;
  const tip = routeAt(pts, k);
  const done = pts.slice(0, tip.i + 1).concat([[tip.x, tip.y]]);
  const d = "M " + done.map((p) => `${p[0]} ${p[1]}`).join(" L ");
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke="#fff" strokeWidth={w + 8} opacity={0.85} />
      <path d={d} stroke={c} strokeWidth={w} strokeDasharray={dash ? `${w * 2.2} ${w * 1.4}` : undefined} />
    </g>
  );
};
