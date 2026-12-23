import React from "react";
import { FONT_NUM } from "../fonts";

// Set pieces for V28 («زندگی توی کره شمالی»).
const INK = "#1d1512";
export const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// ── the North Korean flag (blue–red–blue, white stripes, the red star in a white disc) ───────────────────────────────
export const NKFlag: React.FC<{ w: number; t?: number }> = ({ w, t = 0 }) => {
  const h = w * 0.5;
  const band = (y0: number, y1: number) => {
    const top = Array.from({ length: 9 }, (_, i) => `${(i / 8) * w},${y0 + Math.sin(t * 5 + i * 0.8) * w * 0.025 * (i / 8)}`);
    const bot = Array.from({ length: 9 }, (_, i) => `${(i / 8) * w},${y1 + Math.sin(t * 5 + i * 0.8) * w * 0.025 * (i / 8)}`).reverse();
    return `M ${top.join(" L ")} L ${bot.join(" L ")} Z`;
  };
  const dy = Math.sin(t * 5 + 2) * w * 0.012;
  return (
    <g>
      <path d={band(0, h * 0.17)} fill="#024fa2" /><path d={band(h * 0.17, h * 0.2)} fill="#fff" /><path d={band(h * 0.2, h * 0.8)} fill="#ed1c27" />
      <path d={band(h * 0.8, h * 0.83)} fill="#fff" /><path d={band(h * 0.83, h)} fill="#024fa2" />
      <circle cx={w * 0.33} cy={h / 2 + dy} r={h * 0.2} fill="#fff" />
      <Star x={w * 0.33} y={h / 2 + dy} r={h * 0.19} c="#ed1c27" />
    </g>
  );
};
export const Star: React.FC<{ x: number; y: number; r: number; c: string; stroke?: string }> = ({ x, y, r, c, stroke }) => (
  <path d={Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.4 : r; return `${i ? "L" : "M"} ${x + Math.cos(a) * rr} ${y + Math.sin(a) * rr}`; }).join(" ") + " Z"} fill={c} stroke={stroke} strokeWidth={stroke ? 2 : 0} />
);

// ── Pyongyang skyline: the Ryugyong Hotel (the 105-floor pyramid), the Juche Tower with its red flame, pastel high-rise
// blocks, the Taedong river. lit: windows at night (0..1); y = ground line ───────────────────────────────────────────
export const Pyongyang: React.FC<{ y: number; t?: number; lit?: number; s?: number; river?: boolean }> = ({ y, t = 0, lit = 0, s = 1, river = true }) => {
  const P = ["#e8d8c8", "#d8e4e0", "#f0d8d0", "#dce0ec", "#e8e4cc"];
  const block = (x: number, w: number, h: number, i: number) => (
    <g key={`b${i}`}>
      <rect x={x} y={-h} width={w} height={h} fill={lit ? "#2a2e40" : P[i % 5]} stroke={INK} strokeWidth={3} />
      {Array.from({ length: Math.floor(h / 34) }, (_, r) => Array.from({ length: Math.floor(w / 26) }, (_, c) => {
        const on = lit > 0 && rnd(i * 97 + r * 13 + c) < 0.35 * lit;
        return <rect key={`${r}-${c}`} x={x + 6 + c * 26} y={-h + 10 + r * 34} width={14} height={18} fill={on ? "#ffd890" : lit ? "#1a1e2a" : "#8aa0b4"} opacity={lit ? 1 : 0.8} />;
      }))}
      <rect x={x - 4} y={-h - 10} width={w + 8} height={12} fill={lit ? "#20242e" : "#c8b8a8"} stroke={INK} strokeWidth={2} />
    </g>
  );
  return (
    <g transform={`translate(0 ${y}) scale(${s})`}>
      {/* the Ryugyong Hotel */}
      <g transform="translate(250 0)">
        <path d="M -150 0 L -14 -760 L 14 -760 L 150 0 Z" fill={lit ? "#3a4a6a" : "#8ab0c8"} stroke={INK} strokeWidth={4} />
        <path d="M -14 -760 L 14 -760 L 60 0 L 0 0 Z" fill="#000" opacity={0.15} />
        {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M ${-150 + i * 6.2} ${-i * 34.5} H ${150 - i * 6.2}`} stroke={lit ? "#5a7aa8" : "#c8dce8"} strokeWidth={2} opacity={0.8} />)}
        {lit > 0 && Array.from({ length: 30 }, (_, i) => <path key={i} d={`M ${-120 + rnd(i) * 240 * (1 - (i % 22) / 25)} ${-(i % 22) * 34}`} />)}
        <path d="M -40 -720 H 40 L 30 -800 H -30 Z" fill={lit ? "#5a6a8a" : "#a8c4d4"} stroke={INK} strokeWidth={3} />
        {lit > 0 && <path d="M 0 -800 L -150 0 M 0 -800 L 150 0" stroke="#ffd890" strokeWidth={4} opacity={0.6 * lit} />}
      </g>
      {/* the Juche Tower */}
      <g transform="translate(800 0)">
        <path d="M -40 0 L -16 -560 H 16 L 40 0 Z" fill={lit ? "#5a5650" : "#ece4d4"} stroke={INK} strokeWidth={4} />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${-38 + i * 2} ${-i * 46} H ${38 - i * 2}`} stroke={lit ? "#3a3632" : "#c8bca8"} strokeWidth={2} />)}
        <path d={`M -22 -560 C -40 -600 -10 -630 -6 -660 C 0 -640 14 -630 10 -610 C 24 -620 22 -600 22 -580 C 22 -570 20 -564 22 -560 Z`} fill="#ff3a1a" stroke={INK} strokeWidth={3} />
        <path d="M -10 -568 C -16 -590 0 -604 0 -620 C 8 -604 12 -590 8 -568 Z" fill="#ffd24a" opacity={0.7 + 0.3 * Math.sin(t * 9)} />
        {lit > 0 && <circle cx={0} cy={-600} r={80} fill="#ff7a3a" opacity={0.25 * lit} />}
      </g>
      {[[-80, 110, 340], [40, 90, 260], [440, 120, 420], [580, 100, 300], [700, 70, 220], [900, 110, 380], [1010, 120, 280]].map(([x, w, h], i) => block(x, w, h, i))}
      <rect x={-200} y={0} width={1500} height={40} fill={lit ? "#1a1c24" : "#b8b0a0"} />
      {river && <g><rect x={-200} y={40} width={1500} height={140} fill={lit ? "#121a2a" : "#6a8aa8"} />{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${-100 + i * 140 + ((t * 30) % 140)} ${80 + (i % 3) * 30} h 60`} stroke={lit ? "#ffd89055" : "#cfe0ee"} strokeWidth={4} />)}</g>}
    </g>
  );
};

// ── a red propaganda billboard: a star, rays, a marching figure (no words) ──────────────────────────────────────────
export const Poster: React.FC<{ x: number; y: number; w: number; h: number; kind?: 0 | 1 | 2 }> = ({ x, y, w, h, kind = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={0} y={0} width={w} height={h} fill="#c4161c" stroke={INK} strokeWidth={5} />
    <path d={`M ${w * 0.2} ${h} V ${h + 120} M ${w * 0.8} ${h} V ${h + 120}`} stroke="#5a5a5a" strokeWidth={10} />
    <svg x={0} y={0} width={w} height={h} viewBox={`0 0 ${w} ${h}`} overflow="hidden">
    {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return <path key={i} d={`M ${w * 0.7} ${h * 0.3} L ${w * 0.7 + Math.cos(a) * w} ${h * 0.3 + Math.sin(a) * w}`} stroke="#e8402a" strokeWidth={w * 0.06} />; })}
    <rect x={0} y={0} width={w} height={h} fill="none" stroke="#f4d060" strokeWidth={8} />
    <Star x={w * 0.7} y={h * 0.3} r={w * 0.14} c="#f4d060" />
    {kind === 0 && <g transform={`translate(${w * 0.32} ${h * 0.9}) scale(${w / 300})`}><path d="M -30 0 L -10 -90 L 20 -90 L 40 0 M -10 -90 L -50 -150 M 20 -90 L 60 -150 L 80 -200" stroke="#fff4d0" strokeWidth={22} fill="none" strokeLinecap="round" /><circle cx={4} cy={-120} r={0} /><circle cx={6} cy={-180} r={28} fill="#fff4d0" /><path d="M 80 -200 L 90 -260" stroke="#7a4a2a" strokeWidth={6} /><path d="M 90 -260 L 150 -250 L 92 -224 Z" fill="#ffd24a" /></g>}
    {kind === 1 && <g transform={`translate(${w * 0.3} ${h * 0.86}) scale(${w / 300})`}><path d="M -60 0 C -60 -80 60 -80 60 0 Z" fill="#fff4d0" /><path d="M -10 -60 L 30 -200 M 10 -60 L 70 -170" stroke="#fff4d0" strokeWidth={12} /><path d="M 30 -200 l 40 20 M 70 -170 l 30 30" stroke="#fff4d0" strokeWidth={10} /></g>}
    {kind === 2 && <g transform={`translate(${w * 0.3} ${h * 0.86}) scale(${w / 300})`}>{[0, 1, 2].map((i) => <path key={i} d={`M ${-60 + i * 50} 0 V -120 M ${-60 + i * 50} -150 l 0 0`} stroke="#fff4d0" strokeWidth={26} strokeLinecap="round" />)}{[0, 1, 2].map((i) => <circle key={i} cx={-60 + i * 50} cy={-160} r={22} fill="#fff4d0" />)}</g>}
    {/* stand-in lettering: thick strokes (no readable text) */}
    {Array.from({ length: 5 }, (_, i) => <rect key={i} x={w * 0.08 + i * w * 0.17} y={h * 0.08} width={w * 0.12} height={h * 0.08} rx={3} fill="#fff4d0" opacity={0.9} />)}
    </svg>
  </g>
);

// ── a framed leader portrait for the wall (head and shoulders, the two-portrait pair is drawn by the scene) ─────────
export const GiltFrame: React.FC<{ w: number; h: number; children?: React.ReactNode; glow?: number }> = ({ w, h, children, glow = 0 }) => (
  <g>
    {glow > 0 && <rect x={-30} y={-30} width={w + 60} height={h + 60} rx={20} fill="#fff2b0" opacity={0.25 * glow} />}
    <rect x={-16} y={-16} width={w + 32} height={h + 32} fill="#c9a040" stroke={INK} strokeWidth={5} />
    <rect x={-8} y={-8} width={w + 16} height={h + 16} fill="none" stroke="#8a6a1a" strokeWidth={3} />
    <rect x={0} y={0} width={w} height={h} fill="#e8dcc0" />
    <svg x={0} y={0} width={w} height={h} viewBox={`0 0 ${w} ${h}`}>{children}</svg>
    <rect x={0} y={0} width={w} height={h} fill="none" stroke={INK} strokeWidth={3} />
  </g>
);

// ── a village house (single storey, grey tile roof) and a mine portal with rails ────────────────────────────────────
export const VillageHouse: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#d8d0c0" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-160} width={300} height={160} fill={c} stroke={INK} strokeWidth={4} />
    <path d="M -190 -150 Q -100 -170 0 -250 Q 100 -170 190 -150 Q 100 -180 0 -230 Q -100 -180 -190 -150 Z" fill="#5a5a5e" stroke={INK} strokeWidth={4} />
    <path d="M -190 -150 Q -100 -170 0 -250 Q 100 -170 190 -150 L 170 -140 Q 100 -160 0 -232 Q -100 -160 -170 -140 Z" fill="#4a4a50" />
    <rect x={-40} y={-110} width={60} height={110} fill="#6a4a2a" stroke={INK} strokeWidth={3} />
    <rect x={60} y={-120} width={60} height={50} fill="#3a4a5a" stroke={INK} strokeWidth={3} />
    <path d="M 120 -250 V -200" stroke="#5a5a5e" strokeWidth={18} />
  </g>
);
export const MinePortal: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -500 0 C -400 -300 -200 -420 0 -440 C 220 -420 420 -320 520 0 Z" fill="#5a5048" stroke={INK} strokeWidth={5} />
    <path d="M -130 0 V -220 C -130 -300 130 -300 130 -220 V 0 Z" fill="#0e0c0a" stroke={INK} strokeWidth={5} />
    <path d="M -150 0 V -230 M 150 0 V -230 M -170 -240 H 170" stroke="#6a4a2a" strokeWidth={22} strokeLinecap="round" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${-90 - i * 20} ${i * 30} H ${90 + i * 20}`} stroke="#4a3a2a" strokeWidth={10} />)}
    <path d="M -60 -10 L -400 400 M 60 -10 L 400 400" stroke="#8a8a8a" strokeWidth={8} />
    <circle cx={0} cy={-260} r={12} fill="#ffd24a" />
  </g>
);
// a coal cart on the rails (pushed by a worker)
export const CoalCart: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -110 -120 L 110 -120 L 90 -20 L -90 -20 Z" fill="#5a3a22" stroke={INK} strokeWidth={5} />
    <path d="M -100 -120 C -60 -170 60 -170 100 -120 Z" fill="#1a1a1c" />
    {[-60, 60].map((wx) => <g key={wx} transform={`translate(${wx} 0) rotate(${t * 200})`}><circle r={24} fill="#2a2a2a" stroke={INK} strokeWidth={4} /><path d="M -18 0 H 18 M 0 -18 V 18" stroke="#6a6a6a" strokeWidth={4} /></g>)}
  </g>
);
// a checkpoint: a striped barrier arm (angle 0 = down) and a hut
export const Checkpoint: React.FC<{ x: number; y: number; arm?: number }> = ({ x, y, arm = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-120} y={-260} width={180} height={260} fill="#d8d4c0" stroke={INK} strokeWidth={5} />
    <path d="M -140 -260 H 80 L 60 -300 H -120 Z" fill="#5a6a3a" stroke={INK} strokeWidth={4} />
    <rect x={-90} y={-200} width={120} height={80} fill="#7a96aa" stroke={INK} strokeWidth={4} />
    <rect x={70} y={-120} width={30} height={120} fill="#4a4a4a" stroke={INK} strokeWidth={4} />
    <g transform={`rotate(${-arm * 80} 86 -100)`}>
      <rect x={86} y={-112} width={560} height={24} rx={8} fill="#fff" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 7 }, (_, i) => <rect key={i} x={110 + i * 76} y={-112} width={38} height={24} fill="#d42a2a" />)}
    </g>
  </g>
);
// a travel permit card (stamped)
export const Permit: React.FC<{ x: number; y: number; s?: number; rot?: number; stamp?: number }> = ({ x, y, s = 1, rot = 0, stamp = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-170} y={-110} width={340} height={220} rx={10} fill="#f4ecd4" stroke={INK} strokeWidth={5} />
    <rect x={-170} y={-110} width={340} height={46} rx={10} fill="#c4161c" />
    <Star x={-140} y={-87} r={14} c="#f4d060" />
    <Txt0 x={20} y={-76} s={30} fill="#fff">مجوزِ سفر</Txt0>
    <rect x={-150} y={-46} width={90} height={110} fill="#c8c0b0" stroke={INK} strokeWidth={3} />
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M -40 ${-34 + i * 22} H 150`} stroke="#9a907a" strokeWidth={6} />)}
    {stamp > 0 && <g transform={`translate(70 40) rotate(-14) scale(${1 + (1 - stamp) * 0.6})`} opacity={stamp}><rect x={-80} y={-34} width={160} height={68} rx={8} fill="none" stroke="#c4161c" strokeWidth={6} /><Txt0 x={0} y={14} s={34} fill="#c4161c">تأیید</Txt0></g>}
  </g>
);
const Txt0: React.FC<{ x: number; y: number; s: number; fill: string; children: React.ReactNode }> = ({ x, y, s, fill, children }) => (
  <text x={x} y={y} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={s} fill={fill}>{children}</text>
);

// ── an apartment room (Pyongyang): pale green wall, wainscot, a window, the portrait pair at the top of the wall ─────
export const Room: React.FC<{ night?: number }> = ({ night = 0 }) => (
  <g>
    <rect x={-200} y={-200} width={1480} height={2400} fill={night ? "#2a3430" : "#cfdccc"} />
    {Array.from({ length: 20 }, (_, i) => <path key={i} d={`M ${-100 + i * 70} 0 V 1240`} stroke="#000" strokeWidth={2} opacity={0.04} />)}
    <rect x={-200} y={1240} width={1480} height={900} fill={night ? "#2a1e16" : "#8a6040"} />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M -200 ${1300 + i * 70} H 1280`} stroke="#000" strokeWidth={3} opacity={0.12} />)}
    <rect x={-200} y={1080} width={1480} height={160} fill={night ? "#3a4440" : "#a8bca4"} stroke={INK} strokeWidth={3} />
    <rect x={-200} y={1068} width={1480} height={14} fill={night ? "#4a3a2a" : "#7a5a3a"} />
  </g>
);
export const Window: React.FC<{ x: number; y: number; w: number; h: number; night?: number }> = ({ x, y, w, h, night = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={0} y={0} width={w} height={h} fill={night ? "#0a1020" : "#bcd8ec"} stroke="#f4f0e4" strokeWidth={14} />
    <path d={`M ${w / 2} 0 V ${h} M 0 ${h / 2} H ${w}`} stroke="#f4f0e4" strokeWidth={8} />
    <path d={`M -20 -20 C 0 ${h * 0.4} -10 ${h * 0.8} 10 ${h + 30} L -60 ${h + 30} L -60 -20 Z M ${w + 20} -20 C ${w} ${h * 0.4} ${w + 10} ${h * 0.8} ${w - 10} ${h + 30} L ${w + 60} ${h + 30} L ${w + 60} -20 Z`} fill="#c8b48a" stroke={INK} strokeWidth={3} />
  </g>
);
// an old CRT television on a cabinet (screen drawn by the caller, size 300 x 220 at 0,0) and a fixed-dial radio
export const TV: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode; glow?: number }> = ({ x, y, s = 1, children, glow = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-40} y={-40} width={460} height={310} rx={30} fill="#6a4a2e" stroke={INK} strokeWidth={6} />
    <rect x={-10} y={-10} width={320} height={240} rx={26} fill="#1a1a1a" stroke={INK} strokeWidth={4} />
    <svg x={0} y={0} width={300} height={220} viewBox="0 0 300 220">{children}</svg>
    <rect x={0} y={0} width={300} height={220} rx={20} fill="#fff" opacity={0.06} />
    {[0, 1].map((i) => <circle key={i} cx={360} cy={50 + i * 70} r={22} fill="#3a2a1a" stroke={INK} strokeWidth={3} />)}
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M 340 ${170 + i * 12} h 40`} stroke="#3a2a1a" strokeWidth={4} />)}
    <rect x={-60} y={270} width={500} height={40} fill="#5a3a22" stroke={INK} strokeWidth={5} />
    {glow > 0 && <rect x={-200} y={-200} width={700} height={600} fill="#9ac0ff" opacity={0.06 * glow} />}
  </g>
);
export const Radio: React.FC<{ x: number; y: number; s?: number; sealed?: number }> = ({ x, y, s = 1, sealed = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-100} width={300} height={200} rx={24} fill="#8a5a32" stroke={INK} strokeWidth={5} />
    <rect x={-130} y={-80} width={140} height={160} rx={12} fill="#d8c8a0" stroke={INK} strokeWidth={3} />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M -120 ${-64 + i * 18} H 0`} stroke="#8a7a5a" strokeWidth={4} />)}
    <rect x={30} y={-70} width={100} height={40} fill="#f4ecd4" stroke={INK} strokeWidth={3} />
    <path d="M 80 -70 V -30" stroke="#c4161c" strokeWidth={4} />
    <circle cx={80} cy={30} r={30} fill="#3a2a1a" stroke={INK} strokeWidth={3} />
    {sealed > 0 && <g opacity={sealed}><rect x={50} y={10} width={60} height={40} fill="#f4f0e4" stroke="#c4161c" strokeWidth={3} transform="rotate(-10 80 30)" /><circle cx={80} cy={30} r={10} fill="#c4161c" /></g>}
  </g>
);
// a phone (2010s slider) — screen content by the caller (160 x 280 at 0,0)
export const Phone: React.FC<{ x: number; y: number; s?: number; rot?: number; children?: React.ReactNode }> = ({ x, y, s = 1, rot = 0, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-20} y={-50} width={200} height={380} rx={30} fill="#2a2a2e" stroke={INK} strokeWidth={5} />
    <svg x={0} y={0} width={160} height={280} viewBox="0 0 160 280">{children}</svg>
    <circle cx={80} cy={305} r={14} fill="#3a3a40" stroke="#5a5a60" strokeWidth={3} />
    <rect x={55} y={-34} width={50} height={8} rx={4} fill="#4a4a50" />
  </g>
);
// a beige desktop computer (screen 360 x 260 at 0,0)
export const Computer: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode }> = ({ x, y, s = 1, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-30} y={-30} width={420} height={320} rx={18} fill="#e4dcc8" stroke={INK} strokeWidth={5} />
    <svg x={0} y={0} width={360} height={260} viewBox="0 0 360 260">{children}</svg>
    <rect x={130} y={290} width={100} height={50} fill="#d4ccb8" stroke={INK} strokeWidth={4} />
    <rect x={60} y={340} width={240} height={20} rx={6} fill="#d4ccb8" stroke={INK} strokeWidth={4} />
    <rect x={20} y={380} width={320} height={40} rx={8} fill="#e4dcc8" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 14 }, (_, i) => <rect key={i} x={30 + i * 22} y={390} width={16} height={8} fill="#b8b0a0" />)}
  </g>
);

// ── the Korean peninsula at night (as in the satellite photographs): the South a field of light, the North dark with a
// single dot at Pyongyang, China lit to the north-west. Native box 1080 x 1400 ──────────────────────────────────────
export const PeninsulaNight: React.FC<{ t: number; dim?: number; reveal?: number }> = ({ t, dim = 1, reveal = 1 }) => {
  const north = "M 380 200 C 460 160 560 120 640 150 C 700 120 760 140 800 200 C 760 260 700 300 690 360 C 660 400 640 440 640 500 L 420 560 C 400 520 360 500 340 470 C 380 430 360 380 330 360 C 360 300 350 250 380 200 Z";
  const south = "M 420 560 L 640 500 C 680 560 720 640 720 740 C 730 820 700 900 640 960 C 580 1000 480 1010 420 970 C 400 900 440 860 420 800 C 400 740 440 700 420 660 C 400 620 420 590 420 560 Z";
  return (
    <g>
      <rect x={-100} y={-100} width={1280} height={1600} fill="#05070e" />
      <path d="M -100 -100 H 1180 V 160 C 1000 120 900 160 800 200 C 760 140 700 120 640 150 C 560 120 460 160 380 200 C 300 260 200 340 -100 420 Z" fill="#0c101a" />
      {/* China lights */}
      {Array.from({ length: 160 }, (_, i) => <circle key={`c${i}`} cx={rnd(i) * 360 - 60} cy={rnd(i + 3) * 380 - 40} r={1.5 + rnd(i + 7) * 3} fill="#ffc870" opacity={0.5 * reveal} />)}
      {/* Japan */}
      <path d="M 900 700 C 1000 640 1080 600 1180 540 V 900 C 1080 960 980 1000 900 1060 C 940 960 920 820 900 700 Z" fill="#0c101a" />
      {Array.from({ length: 120 }, (_, i) => <circle key={`j${i}`} cx={920 + rnd(i + 40) * 260} cy={620 + rnd(i + 41) * 440} r={1.5 + rnd(i + 42) * 3} fill="#ffc870" opacity={0.55 * reveal} />)}
      <path d={north} fill="#0a0c12" stroke="#2a3040" strokeWidth={2} />
      <path d={south} fill="#0c101a" stroke="#2a3040" strokeWidth={2} />
      {/* South Korea: a carpet of light, Seoul brightest */}
      {Array.from({ length: 380 }, (_, i) => {
        const x = 430 + rnd(i + 100) * 280, y = 570 + rnd(i + 101) * 400;
        const d = Math.hypot(x - 470, y - 600);
        return <circle key={`s${i}`} cx={x} cy={y} r={1.6 + rnd(i + 102) * 3.4} fill="#ffd27a" opacity={(d < 90 ? 0.95 : 0.55) * reveal} />;
      })}
      <circle cx={470} cy={600} r={60} fill="#ffc870" opacity={0.35 * reveal} filter="url(#v28blur)" />
      {/* the North: dark, Pyongyang a small dot */}
      <circle cx={415} cy={450} r={8} fill="#ffd27a" opacity={(0.7 + 0.3 * Math.sin(t * 3)) * dim} />
      <circle cx={415} cy={450} r={30} fill="#ffc870" opacity={0.25 * dim} filter="url(#v28blur)" />
      {/* the border on the 38th parallel (the DMZ) */}
      <path d="M 410 556 L 640 500" stroke="#c4161c" strokeWidth={3} strokeDasharray="10 8" opacity={0.8} />
    </g>
  );
};

// ── a bundle of won notes, a ballistic missile on a launcher, the test mountain ────────────────────────────────────
export const WonNotes: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-70} y={-34} width={140} height={68} rx={6} fill="#c8b48a" stroke={INK} strokeWidth={3} />
    <rect x={-60} y={-24} width={120} height={48} rx={4} fill="none" stroke="#7a5a3a" strokeWidth={2} />
    <circle cx={-30} cy={0} r={16} fill="#a08a5a" />
    <text x={30} y={10} textAnchor="middle" fontFamily={FONT_NUM} fontSize={28} fill="#5a3a22">₩</text>
  </g>
);
export const Missile: React.FC<{ x: number; y: number; s?: number; up?: number }> = ({ x, y, s = 1, up = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* the transporter-erector-launcher truck */}
    <rect x={-320} y={-60} width={640} height={60} fill="#4a5a3a" stroke={INK} strokeWidth={5} />
    <path d="M 320 -60 L 400 -60 L 420 -130 L 340 -130 Z M 320 -60 V 0 H 420 V -60" fill="#55663e" stroke={INK} strokeWidth={5} />
    <rect x={345} y={-120} width={60} height={40} fill="#7a96aa" stroke={INK} strokeWidth={3} />
    {[-270, -170, -70, 30, 130, 230, 370].map((wx) => <circle key={wx} cx={wx} cy={10} r={30} fill="#1a1a1a" stroke={INK} strokeWidth={4} />)}
    <g transform={`rotate(${-up * 84} -260 -70)`}>
      <rect x={-280} y={-110} width={560} height={50} rx={10} fill="#e8e8e0" stroke={INK} strokeWidth={5} />
      <path d="M 280 -110 C 340 -106 370 -92 380 -85 C 370 -78 340 -64 280 -60 Z" fill="#e8e8e0" stroke={INK} strokeWidth={5} />
      <path d="M -280 -110 L -320 -134 L -300 -110 M -280 -60 L -320 -36 L -300 -60" fill="#c4161c" stroke={INK} strokeWidth={4} />
      <rect x={-100} y={-110} width={20} height={50} fill="#c4161c" />
      <rect x={60} y={-110} width={60} height={50} fill="#2a2a2a" opacity={0.15} />
    </g>
  </g>
);
export const TestMountain: React.FC<{ x: number; y: number; s?: number; shake?: number }> = ({ x, y, s = 1, shake = 0 }) => (
  <g transform={`translate(${x + shake * Math.sin(shake * 97) * 8} ${y}) scale(${s})`}>
    <path d="M -620 0 L -300 -360 L -160 -280 L 0 -520 L 180 -320 L 320 -400 L 640 0 Z" fill="#6a6a5a" stroke={INK} strokeWidth={5} />
    <path d="M 0 -520 L 50 -450 L 20 -440 L 0 -470 L -30 -430 L -60 -450 Z" fill="#f4f4f0" />
    <path d="M -300 -360 L -270 -320 L -310 -320 Z M 320 -400 L 350 -360 L 310 -360 Z" fill="#f4f4f0" />
    <path d="M -620 0 C -400 -60 -200 -40 0 -80 C 200 -40 400 -60 640 0 Z" fill="#4a5a3a" />
    {/* the tunnel portal */}
    <path d="M -60 -40 C -60 -110 60 -110 60 -40 V 0 H -60 Z" fill="#1a1a1a" stroke={INK} strokeWidth={4} />
  </g>
);

// ── an airport hall (Kuala Lumpur, klia2): glass roof, a departures board, check-in counters ─────────────────────────
export const AirportHall: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect x={-200} y={-200} width={1480} height={2400} fill="#dfe6ea" />
    {/* the long glass roof with steel ribs */}
    <path d="M -200 0 L 1280 0 L 1280 420 L -200 520 Z" fill="#b8d0e0" />
    {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M ${-200 + i * 100} 0 L ${-200 + i * 100} ${520 - i * 6.6}`} stroke="#8a96a0" strokeWidth={6} />)}
    <path d="M -200 260 L 1280 210" stroke="#8a96a0" strokeWidth={6} />
    <rect x={-200} y={480} width={1480} height={60} fill="#f4f4f0" />
    {/* the departures board */}
    <g transform="translate(120 600)">
      <rect x={0} y={0} width={840} height={360} rx={10} fill="#141820" stroke={INK} strokeWidth={6} />
      <rect x={0} y={0} width={840} height={60} rx={10} fill="#1a2a5a" />
      <text x={30} y={42} fontFamily="Oswald, sans-serif" fontWeight={700} fontSize={36} fill="#ffd24a">DEPARTURES</text>
      {[["08:50", "MACAU", "AK 8326", "BOARDING"], ["09:05", "SINGAPORE", "AK 703", "ON TIME"], ["09:20", "BANGKOK", "FD 316", "ON TIME"], ["09:35", "JAKARTA", "AK 380", "DELAYED"], ["09:55", "MANILA", "Z2 503", "ON TIME"]].map((r, i) => (
        <g key={i} transform={`translate(0 ${100 + i * 52})`}>
          {r.map((c, k) => <text key={k} x={[30, 180, 480, 650][k]} y={0} fontFamily="'Courier New', monospace" fontWeight={700} fontSize={32} fill={k === 3 && c === "BOARDING" ? (Math.sin(t * 6) > 0 ? "#3aff7a" : "#1a5a2a") : "#ffd24a"}>{c}</text>)}
        </g>
      ))}
    </g>
    <rect x={-200} y={1240} width={1480} height={900} fill="#c8c4bc" />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-200 + i * 180} 1240 L ${-400 + i * 220} 1920`} stroke="#b0aca4" strokeWidth={3} />)}
    {/* check-in counters */}
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${60 + i * 360} 1040)`}><rect x={0} y={0} width={260} height={200} fill="#e8e4dc" stroke={INK} strokeWidth={4} /><rect x={0} y={0} width={260} height={40} fill="#c4161c" /><text x={130} y={30} textAnchor="middle" fontFamily="Oswald, sans-serif" fontWeight={700} fontSize={26} fill="#fff">CHECK-IN {i + 1}</text></g>)}
  </g>
);

// ── a snowy mourning scene: a black-ribboned portrait (the caller draws the face) ───────────────────────────────────
export const Mourning: React.FC<{ w: number; h: number; children?: React.ReactNode }> = ({ w, h, children }) => (
  <g>
    <rect x={-24} y={-24} width={w + 48} height={h + 48} fill="#1a1a1a" stroke={INK} strokeWidth={4} />
    <rect x={0} y={0} width={w} height={h} fill="#d8d4cc" />
    <svg x={0} y={0} width={w} height={h} viewBox={`0 0 ${w} ${h}`}>{children}</svg>
    <path d={`M -24 -24 L ${w * 0.25} -24 L -24 ${h * 0.25} Z M ${w + 24} -24 L ${w * 0.75} -24 L ${w + 24} ${h * 0.25} Z`} fill="#000" />
    <path d={`M ${w * 0.5 - 60} ${h + 24} C ${w * 0.5 - 30} ${h + 60} ${w * 0.5 + 30} ${h + 60} ${w * 0.5 + 60} ${h + 24}`} stroke="#000" strokeWidth={14} fill="none" />
    {/* white chrysanthemums */}
    {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={-40 + i * ((w + 80) / 13)} cy={h + 70 + (i % 2) * 20} r={24} fill="#f8f8f4" stroke="#c8c8c0" strokeWidth={3} />)}
  </g>
);
