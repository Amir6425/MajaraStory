import React from "react";
import { FONT_NASTA, FONT_NUM } from "../fonts";

// Set pieces for V27 (the Shah's carpet, White House, 24 Aban 1356 / 15 Nov 1977).
const INK = "#1d1512";
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// ── the White House, south facade: the curved South Portico with its six columns and the Truman balcony ───────────
export const WhiteHouse: React.FC<{ x: number; y: number; s?: number; dusk?: number }> = ({ x, y, s = 1, dusk = 0 }) => {
  const WALL = "#f2efe6", SH = "#d8d2c4", WIN = dusk > 0 ? "#ffd890" : "#4a5a6a";
  const win = (wx: number, wy: number, k: number) => (
    <g key={k}>
      <rect x={wx - 16} y={wy - 30} width={32} height={60} fill={WIN} stroke={INK} strokeWidth={2.5} />
      <path d={`M ${wx} ${wy - 30} V ${wy + 30} M ${wx - 16} ${wy} H ${wx + 16}`} stroke={WALL} strokeWidth={2} />
      <path d={`M ${wx - 22} ${wy - 34} H ${wx + 22} L ${wx} ${wy - 46} Z`} fill={WALL} stroke={INK} strokeWidth={2} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* wings */}
      <rect x={-560} y={-300} width={1120} height={300} fill={WALL} stroke={INK} strokeWidth={5} />
      <rect x={-560} y={-316} width={1120} height={22} fill={SH} stroke={INK} strokeWidth={4} />
      {Array.from({ length: 28 }, (_, i) => <rect key={i} x={-556 + i * 40} y={-336} width={22} height={20} fill={WALL} stroke={INK} strokeWidth={2} />)}
      <rect x={-560} y={-110} width={1120} height={8} fill={SH} />
      {[-500, -420, -340, -260, 260, 340, 420, 500].map((wx, i) => <g key={i}>{win(wx, -210, i)}{win(wx, -55, i + 20)}</g>)}
      {/* the portico: a half-round bay with six Ionic columns */}
      <path d="M -210 0 V -330 C -210 -380 210 -380 210 -330 V 0 Z" fill={SH} stroke={INK} strokeWidth={5} />
      {[-150, -60, 60, 150].map((wx, i) => <g key={i}>{win(wx, -210, 40 + i)}<rect x={wx - 18} y={-80} width={36} height={80} fill={WIN} stroke={INK} strokeWidth={2.5} /></g>)}
      <path d="M -250 -330 C -250 -410 250 -410 250 -330 L 250 -300 C 250 -380 -250 -380 -250 -300 Z" fill={WALL} stroke={INK} strokeWidth={5} />
      {Array.from({ length: 20 }, (_, i) => <rect key={i} x={-236 + i * 24} y={-428 + Math.abs(i - 9.5) * 2.4} width={14} height={20} fill={WALL} stroke={INK} strokeWidth={2} />)}
      {/* Truman balcony */}
      <path d="M -240 -190 H 240" stroke={INK} strokeWidth={5} /><path d="M -240 -170 H 240" stroke={INK} strokeWidth={3} />
      {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M ${-236 + i * 16.3} -190 V -170`} stroke={INK} strokeWidth={2} />)}
      {[-225, -135, -45, 45, 135, 225].map((cx) => (
        <g key={cx}>
          <rect x={cx - 15} y={-300} width={30} height={300} fill={WALL} stroke={INK} strokeWidth={4} />
          <path d={`M ${cx - 6} -296 V -4 M ${cx + 6} -296 V -4`} stroke={SH} strokeWidth={3} />
          <path d={`M ${cx - 24} -300 h 48 l -6 -10 h -36 Z`} fill={WALL} stroke={INK} strokeWidth={3} />
          <circle cx={cx - 16} cy={-306} r={6} fill={WALL} stroke={INK} strokeWidth={2} /><circle cx={cx + 16} cy={-306} r={6} fill={WALL} stroke={INK} strokeWidth={2} />
        </g>
      ))}
      {/* the flag on the roof */}
      <path d="M 0 -430 V -560" stroke="#8a8680" strokeWidth={5} />
      <g transform="translate(2 -558)"><UsFlag w={90} t={0} /></g>
      {/* the curved stairs down to the lawn */}
      <path d="M -300 0 C -280 -40 -250 -60 -210 -70 L -210 0 Z M 300 0 C 280 -40 250 -60 210 -70 L 210 0 Z" fill={SH} stroke={INK} strokeWidth={4} />
    </g>
  );
};

// ── flags ─────────────────────────────────────────────────────────────────────────────────────────────────────────
export const UsFlag: React.FC<{ w: number; t?: number }> = ({ w, t = 0 }) => {
  const h = w * 0.53;
  const wave = (yy: number) => Array.from({ length: 9 }, (_, i) => `${(i / 8) * w},${yy + Math.sin(t * 5 + i * 0.8) * w * 0.025 * (i / 8)}`).join(" L ");
  return (
    <g>
      {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M ${wave((i * h) / 13)} L ${wave(((i + 1) * h) / 13).split(" L ").reverse().join(" L ")} Z`} fill={i % 2 ? "#fff" : "#b22234"} />)}
      <rect x={0} y={0} width={w * 0.4} height={h * (7 / 13)} fill="#3c3b6e" transform={`translate(0 ${Math.sin(t * 5) * 0.5})`} />
      {Array.from({ length: 20 }, (_, i) => <circle key={i} cx={w * 0.03 + (i % 5) * w * 0.08} cy={h * 0.06 + Math.floor(i / 5) * h * 0.12} r={w * 0.012} fill="#fff" />)}
      <rect x={0} y={0} width={w} height={h} fill="none" stroke={INK} strokeWidth={2} />
    </g>
  );
};
// Iran's flag of 1977: green-white-red, the gold lion-and-sun with the crown in the middle
export const IranFlag77: React.FC<{ w: number; t?: number }> = ({ w, t = 0 }) => {
  const h = w * 0.57;
  const band = (y0: number, y1: number) => {
    const top = Array.from({ length: 9 }, (_, i) => `${(i / 8) * w},${y0 + Math.sin(t * 5 + i * 0.8) * w * 0.025 * (i / 8)}`);
    const bot = Array.from({ length: 9 }, (_, i) => `${(i / 8) * w},${y1 + Math.sin(t * 5 + i * 0.8) * w * 0.025 * (i / 8)}`).reverse();
    return `M ${top.join(" L ")} L ${bot.join(" L ")} Z`;
  };
  return (
    <g>
      <path d={band(0, h / 3)} fill="#239f40" /><path d={band(h / 3, (2 * h) / 3)} fill="#fff" /><path d={band((2 * h) / 3, h)} fill="#da0000" />
      <g transform={`translate(${w / 2} ${h / 2 + Math.sin(t * 5 + 3) * w * 0.012}) scale(${w / 300})`}>
        <circle cx={6} cy={-12} r={13} fill="#e8b020" />
        <path d="M -28 18 C -30 0 -16 -4 -4 -2 L 18 -4 C 26 -4 30 6 26 18 Z" fill="#c89020" />
        <path d="M 22 -6 L 36 -24 M 20 -14 l 8 -2" stroke="#c89020" strokeWidth={4} />
        <path d="M -2 -36 L 2 -44 L 6 -38 L 10 -44 L 14 -36 Z" fill="#c89020" />
      </g>
      <rect x={0} y={0} width={w} height={h} fill="none" stroke={INK} strokeWidth={2} opacity={0.5} />
    </g>
  );
};

// ── Washington, D.C.: the Monument and the Capitol on the skyline ─────────────────────────────────────────────────
export const Monument: React.FC<{ x: number; y: number; s?: number; c?: string; lit?: number }> = ({ x, y, s = 1, c = "#e8e2d4", lit = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -34 0 L -24 -520 L 0 -560 L 24 -520 L 34 0 Z" fill={c} stroke={INK} strokeWidth={4} />
    <path d="M 0 -560 L 24 -520 L 34 0 L 6 0 Z" fill="#000" opacity={0.12} />
    {[-506, -500].map((yy, i) => <circle key={i} cx={-10 + i * 20} cy={yy} r={3} fill={lit ? "#ff3030" : "#5a5a5a"} />)}
  </g>
);
export const Capitol: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#e8e2d4" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-260} y={-80} width={520} height={80} fill={c} stroke={INK} strokeWidth={4} />
    <rect x={-90} y={-130} width={180} height={50} fill={c} stroke={INK} strokeWidth={4} />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-80 + i * 22} y={-128} width={8} height={46} fill="#cfc8b8" />)}
    <path d="M -70 -130 C -70 -230 70 -230 70 -130 Z" fill={c} stroke={INK} strokeWidth={4} />
    <rect x={-12} y={-250} width={24} height={30} fill={c} stroke={INK} strokeWidth={3} />
    <path d="M 0 -250 V -275" stroke={INK} strokeWidth={4} />
  </g>
);

// ── a vertical carpet-panel stand (easel) ───────────────────────────────────────────────────────────────────────────
export const Easel: React.FC<{ x: number; y: number; h: number; children?: React.ReactNode }> = ({ x, y, h, children }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M ${-h * 0.32} 0 L ${-h * 0.05} ${-h} M ${h * 0.32} 0 L ${h * 0.05} ${-h} M 0 ${-h} L 0 ${-h * 0.05}`} stroke="#6a4020" strokeWidth={14} strokeLinecap="round" />
    <path d={`M ${-h * 0.28} ${-h * 0.3} H ${h * 0.28}`} stroke="#5a3418" strokeWidth={16} strokeLinecap="round" />
    {children}
  </g>
);

// ── a 1970s honour cannon firing a salute (barrel to the right) ────────────────────────────────────────────────────
export const Cannon: React.FC<{ x: number; y: number; s?: number; t: number; fire: number }> = ({ x, y, s = 1, t, fire }) => {
  const k = t > fire ? (t - fire) % 1.6 : -1;
  const rec = k >= 0 && k < 0.25 ? Math.sin((k / 0.25) * Math.PI) * 16 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g transform={`translate(${-rec} 0)`}>
        <rect x={-60} y={-70} width={200} height={34} rx={14} fill="#3a4030" stroke={INK} strokeWidth={4} transform="rotate(-14 -60 -53)" />
      </g>
      <path d="M -90 -20 L 40 -40 L 60 -10 L -80 0 Z" fill="#4a5038" stroke={INK} strokeWidth={4} />
      {[-50, 30].map((wx) => <g key={wx}><circle cx={wx} cy={0} r={34} fill="#2a2e22" stroke={INK} strokeWidth={4} /><circle cx={wx} cy={0} r={10} fill="#6a6a58" /></g>)}
      {k >= 0 && k < 1.2 && (
        <g transform="translate(150 -100)">
          {k < 0.12 && <path d="M 0 0 L 70 -30 L 50 0 L 80 26 L 30 14 Z" fill="#ffd24a" stroke="#ff8a1a" strokeWidth={3} />}
          {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={30 + i * 26 * k * 2} cy={-k * 60 - i * 8} r={(20 + i * 6) * (0.4 + k)} fill="#e8e4dc" opacity={Math.max(0, 0.85 - k * 0.7)} />)}
        </g>
      )}
    </g>
  );
};

// ── a tear-gas canister, smoking (rolls / flies) ───────────────────────────────────────────────────────────────────
export const Canister: React.FC<{ x: number; y: number; rot?: number; s?: number }> = ({ x, y, rot = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-22} y={-9} width={44} height={18} rx={4} fill="#4a5a3a" stroke={INK} strokeWidth={3} />
    <rect x={-22} y={-9} width={10} height={18} fill="#c8c030" stroke={INK} strokeWidth={2} />
  </g>
);

// ── the plane's boarding stairs (a truck-mounted airstair; top platform at 0,0, going down to the right) ─────────────
export const AirStairs: React.FC<{ x: number; y: number; steps?: number; dx?: number; dy?: number }> = ({ x, y, steps = 10, dx = 34, dy = 34 }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M -40 0 H 20 L ${20 + steps * dx} ${steps * dy} V ${steps * dy + 70} H ${-40} Z`} fill="#d8d8d4" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d={`M -40 ${steps * dy + 20} H ${20 + steps * dx + 30}`} stroke="#5a5a58" strokeWidth={16} />
    {[0, steps * dx * 0.8].map((wx, i) => <circle key={i} cx={wx} cy={steps * dy + 76} r={22} fill="#1a1a1a" stroke={INK} strokeWidth={3} />)}
    {Array.from({ length: steps }, (_, i) => <path key={i} d={`M ${20 + i * dx} ${i * dy} H ${20 + (i + 1) * dx} V ${(i + 1) * dy}`} stroke={INK} strokeWidth={3} fill="none" />)}
    {/* red carpet down the steps */}
    <path d={`M 20 0 L ${20 + steps * dx} ${steps * dy} L ${20 + steps * dx - 6} ${steps * dy + 6} L 14 6 Z`} fill="#b01a2a" opacity={0.85} />
    {/* handrails */}
    <path d={`M -40 -70 H 20 L ${20 + steps * dx} ${steps * dy - 70}`} stroke="#9a9a96" strokeWidth={7} fill="none" />
    {Array.from({ length: steps + 1 }, (_, i) => <path key={i} d={`M ${20 + i * dx} ${i * dy} v -70`} stroke="#9a9a96" strokeWidth={3} />)}
  </g>
);

// ── the Imperial Iranian Boeing 707 (Iran Air livery of the 1970s: white top, blue cheatline, the Homa on the tail) ──
export const IranAir707: React.FC<{ x: number; y: number; s?: number; door?: number; gear?: boolean; t?: number }> = ({ x, y, s = 1, door = 0, gear = true, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 10 -6 L -90 -70 L -60 -70 L 70 -10 Z" fill="#c8ccd0" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -300 -20 C -300 -40 -280 -46 -250 -46 L 230 -46 C 290 -46 320 -30 330 -10 C 320 10 290 14 230 14 L -250 14 C -280 14 -300 4 -300 -20 Z" fill="#f6f6f2" stroke={INK} strokeWidth={5} />
    <path d="M -290 -2 H 322" stroke="#1a4aa0" strokeWidth={9} />
    <path d="M -230 -46 L -290 -160 L -250 -160 L -170 -46 Z" fill="#1a4aa0" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {/* the Homa bird on the tail */}
    <path d="M -262 -112 C -254 -132 -238 -128 -232 -118 L -222 -124 L -230 -108 C -240 -100 -256 -100 -262 -112 Z" fill="#f6f6f2" />
    <path d="M -230 -14 L -300 -40 L -280 -40 L -200 -16 Z" fill="#d8dce0" stroke={INK} strokeWidth={3} />
    {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={-200 + i * 20} cy={-26} r={4.5} fill="#2a3a4a" />)}
    <path d="M 290 -36 L 316 -24 L 300 -20 Z" fill="#2a3a4a" />
    <text x={40} y={-54} textAnchor="middle" fontFamily={FONT_NUM} fontSize={24} fill="#1a4aa0">ایران</text>
    <g transform="translate(-140 -60)"><IranFlag77 w={44} t={t} /></g>
    {/* the forward door (opens outward, swings to the left) */}
    <rect x={232} y={-44} width={30} height={52} rx={6} fill="#2a2a2a" stroke={INK} strokeWidth={3} />
    <rect x={232 - door * 34} y={-44} width={30} height={52} rx={6} fill="#e8e8e4" stroke={INK} strokeWidth={3} />
    <path d="M 60 -4 L -60 96 L -20 96 L 130 0 Z" fill="#dfe2e6" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    {[-20, 40].map((ex, i) => <g key={i}><rect x={ex - 6} y={58 - i * 32} width={60} height={20} rx={10} fill="#c8ccd0" stroke={INK} strokeWidth={3} /><path d={`M ${ex + 16} ${58 - i * 32} l 10 -12`} stroke={INK} strokeWidth={3} /></g>)}
    {gear && <g><path d="M 220 14 V 44 M -40 14 V 44" stroke="#3a3a3a" strokeWidth={6} /><circle cx={220} cy={50} r={10} fill="#1a1a1a" /><circle cx={-40} cy={50} r={12} fill="#1a1a1a" /><circle cx={-14} cy={50} r={12} fill="#1a1a1a" /></g>}
  </g>
);

// ── a black iron fence (the Ellipse / Lafayette side) ───────────────────────────────────────────────────────────────
export const IronFence: React.FC<{ y: number; h?: number; x0?: number; x1?: number; gap?: number }> = ({ y, h = 260, x0 = -100, x1 = 1180, gap = 34 }) => (
  <g>
    <rect x={x0} y={y - 22} width={x1 - x0} height={22} fill="#e8e2d0" stroke={INK} strokeWidth={4} />
    <path d={`M ${x0} ${y - h + 30} H ${x1} M ${x0} ${y - 60} H ${x1}`} stroke="#141414" strokeWidth={8} />
    {Array.from({ length: Math.ceil((x1 - x0) / gap) }, (_, i) => {
      const xx = x0 + i * gap;
      return <g key={i}><path d={`M ${xx} ${y - 22} V ${y - h}`} stroke="#141414" strokeWidth={6} /><path d={`M ${xx - 8} ${y - h + 4} L ${xx} ${y - h - 18} L ${xx + 8} ${y - h + 4} Z`} fill="#c9a040" stroke={INK} strokeWidth={2} /></g>;
    })}
  </g>
);

// ── a front page (centre 0,0) ────────────────────────────────────────────────────────────────────────────────────────
export const FrontPage: React.FC<{ x: number; y: number; s?: number; rot?: number; mast: string; head: string; sub?: string; photo?: React.ReactNode }> = ({ x, y, s = 1, rot = 0, mast, head, sub, photo }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-300} y={-400} width={600} height={800} fill="#000" opacity={0.3} transform="translate(14 16)" />
    <rect x={-300} y={-400} width={600} height={800} fill="#f2ecdc" stroke={INK} strokeWidth={5} />
    <text x={0} y={-322} textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" fontWeight={700} fontSize={62} fill={INK}>{mast}</text>
    <path d="M -270 -300 H 270 M -270 -290 H 270" stroke={INK} strokeWidth={3} />
    <text x={0} y={-228} textAnchor="middle" fontFamily="Oswald, sans-serif" fontWeight={700} fontSize={50} fill={INK}>{head}</text>
    {sub && <text x={0} y={-182} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={24} fill="#3a3a3a">{sub}</text>}
    <rect x={-270} y={-160} width={540} height={330} fill="#cfcac0" stroke={INK} strokeWidth={4} />
    <svg x={-270} y={-160} width={540} height={330} viewBox="0 0 540 330">{photo}</svg>
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${i % 2 ? 10 : -270} ${196 + i * 16} H ${i % 2 ? 270 : -10}`} stroke="#9a948a" strokeWidth={6} />)}
  </g>
);

// ── the Jimmy Carter Presidential Library and Museum, Atlanta (four linked round pavilions by a lake) ───────────────
export const CarterLibrary: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-300, -100, 100, 300].map((cx, i) => (
      <g key={i}>
        <path d={`M ${cx - 110} 0 V -180 C ${cx - 110} -230 ${cx + 110} -230 ${cx + 110} -180 V 0 Z`} fill={i % 2 ? "#cfc8bc" : "#ddd6ca"} stroke={INK} strokeWidth={4} />
        {Array.from({ length: 6 }, (_, k) => <rect key={k} x={cx - 96 + k * 33} y={-170} width={22} height={150} fill="#5a7a9a" opacity={0.8} />)}
        <path d={`M ${cx - 116} -190 C ${cx - 116} -246 ${cx + 116} -246 ${cx + 116} -190`} stroke="#8a8478" strokeWidth={8} fill="none" />
      </g>
    ))}
    <rect x={-440} y={0} width={880} height={14} fill="#b8b0a2" />
  </g>
);

// ── a glass museum case with spotlights; children drawn inside (box w x h, top-left at 0,0) ─────────────────────────
export const GlassCase: React.FC<{ x: number; y: number; w: number; h: number; t?: number; children?: React.ReactNode }> = ({ x, y, w, h, children }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-30} y={h} width={w + 60} height={140} fill="#2a2420" stroke={INK} strokeWidth={4} />
    <rect x={-20} y={-20} width={w + 40} height={h + 20} fill="#1a1620" />
    {children}
    <rect x={-20} y={-20} width={w + 40} height={h + 20} fill="#cfe8ff" opacity={0.1} stroke="#d8e8f0" strokeWidth={4} />
    <path d={`M ${w * 0.1} -10 L ${w * 0.3} ${h} M ${w * 0.16} -10 L ${w * 0.34} ${h}`} stroke="#fff" strokeWidth={6} opacity={0.18} />
  </g>
);

// ── living room pieces ──────────────────────────────────────────────────────────────────────────────────────────────
export const Sofa: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#3e6a6a" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-330} y={-250} width={660} height={170} rx={50} fill={c} stroke={INK} strokeWidth={5} />
    <rect x={-360} y={-150} width={720} height={130} rx={36} fill={c} stroke={INK} strokeWidth={5} />
    <path d="M -300 -150 H 300" stroke="#000" strokeWidth={3} opacity={0.2} />
    {[-160, 0, 160].map((cx) => <rect key={cx} x={cx - 76} y={-140} width={152} height={60} rx={20} fill="#4e7a7a" stroke={INK} strokeWidth={3} />)}
    <rect x={-400} y={-190} width={80} height={170} rx={30} fill={c} stroke={INK} strokeWidth={5} /><rect x={320} y={-190} width={80} height={170} rx={30} fill={c} stroke={INK} strokeWidth={5} />
    <path d="M -230 -200 l 60 -40 l 40 40 Z" fill="#e8b04a" stroke={INK} strokeWidth={3} /><path d="M 180 -205 l 70 -30 l 20 46 Z" fill="#c4486a" stroke={INK} strokeWidth={3} />
    {[-330, 330].map((lx) => <rect key={lx} x={lx - 10} y={-20} width={20} height={30} fill="#3a2a1a" />)}
  </g>
);
export const Plant: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 9 }, (_, i) => { const a = -Math.PI / 2 + (i - 4) * 0.32 + Math.sin(t * 1.2 + i) * 0.03; return <path key={i} d={`M 0 -110 Q ${Math.cos(a) * 80} ${-110 + Math.sin(a) * 120} ${Math.cos(a) * 150} ${-110 + Math.sin(a) * 210}`} stroke="#2e6a3a" strokeWidth={22} fill="none" strokeLinecap="round" />; })}
    <path d="M -60 -120 H 60 L 46 0 H -46 Z" fill="#d8cfc0" stroke={INK} strokeWidth={4} />
  </g>
);
export const FloorLamp: React.FC<{ x: number; y: number; s?: number; on?: number }> = ({ x, y, s = 1, on = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 0 V -560" stroke="#2a2420" strokeWidth={8} /><ellipse cx={0} cy={0} rx={50} ry={12} fill="#2a2420" />
    <path d="M -70 -540 L -50 -640 H 50 L 70 -540 Z" fill="#f4e6c4" stroke={INK} strokeWidth={4} />
    <circle cx={0} cy={-560} r={180} fill="#ffe0a0" opacity={0.18 * on} />
  </g>
);

// ── a tableau carpet of a poem: «خیام» — the classic Persian miniature composition woven in Tabriz workshops:
// the old poet in a white turban under a blossoming tree, a book open on his knee; the saqi pours from a long-necked
// ewer; a tar player beside; a cypress, a stream, a turquoise dome under a crescent moon; nastaliq verse in cartouches
// at the top and the bottom; a floral main border. Native 700 x 620, top-left 0,0.
export const PoemTableau: React.FC<{ w?: number; id?: string; t?: number; frame?: boolean }> = ({ w = 700, id = "pt", t = 0, frame = true }) => {
  const W = 700, H = 620;
  const C = { navy: "#1a2346", red: "#8a1c26", crimson: "#b02a32", gold: "#c9a040", ivory: "#f1e6cc", teal: "#2a7a7a", turq: "#3aa0a0", green: "#3a6a3a", leaf: "#5a8a3a", rose: "#e8a0a8", plum: "#6a2a52", skin: "#efcfae", brown: "#6a3e22" };
  return (
    <g transform={`scale(${w / W})`}>
      <defs>
        <linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c2a5a" /><stop offset="0.6" stopColor="#4a6a9a" /><stop offset="1" stopColor="#d8c49a" /></linearGradient>
        <linearGradient id={`${id}gold`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6dc86" /><stop offset="0.45" stopColor="#b8862a" /><stop offset="0.7" stopColor="#e8c060" /><stop offset="1" stopColor="#8a5a1a" /></linearGradient>
        <pattern id={`${id}knot`} width={4} height={4} patternUnits="userSpaceOnUse"><path d="M 0 4 H 4 M 4 0 V 4" stroke="#000" strokeWidth={0.6} /><path d="M 0.8 2 Q 2 0.7 3.2 2" stroke="#fff" strokeWidth={0.5} fill="none" /></pattern>
        <clipPath id={`${id}arch`}><path d="M 70 470 V 170 C 70 110 140 76 200 72 C 260 66 300 40 350 20 C 400 40 440 66 500 72 C 560 76 630 110 630 170 V 470 Z" /></clipPath>
      </defs>
      {frame && <g>
        <rect x={-34} y={-34} width={W + 68} height={H + 68} rx={6} fill={`url(#${id}gold)`} stroke={INK} strokeWidth={4} />
        {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={-20 + (i % 20) * 39} cy={i < 20 ? -20 : H + 20} r={5} fill="#f6dc86" stroke="#8a5a1a" strokeWidth={1.5} />)}
        <rect x={-14} y={-14} width={W + 28} height={H + 28} fill="none" stroke="#7a4a12" strokeWidth={5} />
      </g>}
      {/* main border: crimson with a gold vine and rosettes */}
      <rect width={W} height={H} fill={C.red} />
      <rect x={6} y={6} width={W - 12} height={H - 12} fill="none" stroke={C.gold} strokeWidth={3} />
      <path d={`M 20 26 ${Array.from({ length: 22 }, (_, i) => `Q ${20 + i * 30 + 15} ${i % 2 ? 12 : 40} ${20 + (i + 1) * 30} 26`).join(" ")}`} stroke={C.gold} strokeWidth={2.5} fill="none" />
      <path d={`M 20 ${H - 26} ${Array.from({ length: 22 }, (_, i) => `Q ${20 + i * 30 + 15} ${H - (i % 2 ? 12 : 40)} ${20 + (i + 1) * 30} ${H - 26}`).join(" ")}`} stroke={C.gold} strokeWidth={2.5} fill="none" />
      {Array.from({ length: 12 }, (_, i) => <g key={i}><circle cx={35 + i * 57} cy={26} r={8} fill={i % 2 ? C.rose : C.ivory} stroke={C.navy} strokeWidth={2} /><circle cx={35 + i * 57} cy={H - 26} r={8} fill={i % 2 ? C.ivory : C.rose} stroke={C.navy} strokeWidth={2} /></g>)}
      {Array.from({ length: 10 }, (_, i) => <g key={i}><circle cx={26} cy={62 + i * 55} r={8} fill={i % 2 ? C.rose : C.ivory} stroke={C.navy} strokeWidth={2} /><circle cx={W - 26} cy={62 + i * 55} r={8} fill={i % 2 ? C.ivory : C.rose} stroke={C.navy} strokeWidth={2} /></g>)}
      <rect x={46} y={46} width={W - 92} height={H - 92} fill={C.navy} stroke={C.gold} strokeWidth={3} />
      {/* the miniature, in an arched niche */}
      <g transform="translate(0 80)"><g clipPath={`url(#${id}arch)`}>
        <rect x={60} y={10} width={580} height={470} fill={`url(#${id}sky)`} />
        {/* crescent moon and stars */}
        <circle cx={520} cy={120} r={26} fill="#f6e6a0" /><circle cx={530} cy={112} r={24} fill="#22305e" />
        {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={120 + rnd(i) * 460} cy={90 + rnd(i + 4) * 80} r={1.6 + rnd(i + 9) * 1.6} fill="#fff6d0" opacity={0.6 + 0.4 * Math.sin(t * 2 + i)} />)}
        {/* distant city: a turquoise dome and minarets */}
        <g transform="translate(470 300)">
          <rect x={-60} y={-40} width={120} height={60} fill="#d8c4a0" stroke={INK} strokeWidth={1.5} />
          <path d="M -44 -40 C -44 -100 44 -100 44 -40 Z" fill={C.turq} stroke={INK} strokeWidth={1.5} />
          {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-36 + i * 14} -44 Q ${-30 + i * 12} -80 0 -92`} stroke="#1a6a6a" strokeWidth={1} fill="none" />)}
          <path d="M 0 -92 v -14" stroke={C.gold} strokeWidth={2} />
          {[-76, 76].map((mx) => <g key={mx}><rect x={mx - 7} y={-120} width={14} height={140} fill="#d8c4a0" stroke={INK} strokeWidth={1.5} /><path d={`M ${mx - 9} -120 L ${mx} -138 L ${mx + 9} -120 Z`} fill={C.turq} /></g>)}
        </g>
        {/* hills, garden, stream */}
        <path d="M 60 330 Q 200 270 340 320 T 640 300 V 480 H 60 Z" fill="#6a8a4a" />
        <path d="M 60 380 Q 300 350 640 390 V 480 H 60 Z" fill={C.green} />
        <path d="M 380 480 C 400 440 460 420 520 410 C 580 400 620 400 640 396 V 420 C 600 424 540 430 500 440 C 450 452 420 466 410 480 Z" fill="#5a9ac0" />
        {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${450 + i * 36} ${440 - i * 7} h 18`} stroke="#d8f0ff" strokeWidth={2} opacity={0.7 + 0.3 * Math.sin(t * 3 + i)} />)}
        {/* the cypress and the blossoming tree */}
        <path d="M 110 420 C 90 340 100 230 120 170 C 140 230 150 340 130 420 Z" fill="#1f4a2a" stroke={INK} strokeWidth={1.5} />
        <path d="M 120 180 C 124 260 126 340 124 420" stroke="#143a20" strokeWidth={2} fill="none" />
        <path d="M 240 410 C 236 360 230 320 220 290 M 228 330 C 260 310 280 290 290 270 M 226 320 C 200 300 180 280 172 262" stroke={C.brown} strokeWidth={9} fill="none" strokeLinecap="round" />
        {Array.from({ length: 46 }, (_, i) => { const a = rnd(i) * Math.PI * 2, r = 30 + rnd(i + 3) * 70; return <circle key={i} cx={232 + Math.cos(a) * r * 1.2} cy={250 + Math.sin(a) * r * 0.6} r={6 + rnd(i + 5) * 6} fill={i % 3 ? "#f6c8d0" : "#fff2f4"} stroke="#c0707a" strokeWidth={0.8} />; })}
        {Array.from({ length: 18 }, (_, i) => { const a = rnd(i + 50) * Math.PI * 2, r = 40 + rnd(i + 53) * 60; return <ellipse key={i} cx={232 + Math.cos(a) * r * 1.2} cy={250 + Math.sin(a) * r * 0.6} rx={7} ry={3.5} fill={C.leaf} transform={`rotate(${a * 57} ${232 + Math.cos(a) * r * 1.2} ${250 + Math.sin(a) * r * 0.6})`} />; })}
        {/* two birds */}
        {[[330, 170], [360, 150]].map(([bx, by], i) => <path key={i} d={`M ${bx - 10} ${by + Math.sin(t * 6 + i) * 2} q 10 -8 10 0 q 0 -8 10 0`} stroke="#f4e6c4" strokeWidth={2} fill="none" />)}
        {/* the rug they sit on */}
        <path d="M 150 440 L 470 440 L 440 400 L 180 400 Z" fill={C.crimson} stroke={C.gold} strokeWidth={2} />
        {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={200 + i * 32} cy={420} r={4} fill={C.gold} />)}
        {/* the tar player (left), seated */}
        <g transform="translate(205 405)">
          <path d="M -34 0 C -40 -40 -30 -76 0 -80 C 30 -76 40 -40 34 0 Z" fill="#2a6a6a" stroke={INK} strokeWidth={1.5} />
          <circle cx={0} cy={-96} r={17} fill={C.skin} stroke={INK} strokeWidth={1.5} />
          <path d="M -16 -104 C -14 -124 14 -124 16 -104 Z" fill="#e8c060" stroke={INK} strokeWidth={1.5} />
          <path d="M -6 -84 q 6 8 12 0" stroke="#3a2a1a" strokeWidth={4} fill="none" />
          <g transform="rotate(-38)"><ellipse cx={20} cy={-30} rx={14} ry={10} fill="#8a5a2a" stroke={INK} strokeWidth={1.2} /><path d="M 30 -32 L 76 -34" stroke="#6a3e22" strokeWidth={4} /></g>
        </g>
        {/* the poet: old, white beard, white turban, book open on his knee */}
        <g transform="translate(300 408)">
          <path d="M -44 0 C -52 -50 -36 -96 0 -100 C 36 -96 52 -50 44 0 Z" fill="#e8dcc0" stroke={INK} strokeWidth={1.5} />
          <path d="M -20 -94 L 0 -40 L 20 -94" stroke="#a08a5a" strokeWidth={2} fill="none" />
          <path d="M -40 -40 C -20 -30 20 -30 40 -40 L 44 0 H -44 Z" fill="#6a3a5a" stroke={INK} strokeWidth={1.5} />
          <circle cx={0} cy={-118} r={20} fill={C.skin} stroke={INK} strokeWidth={1.5} />
          <path d="M -16 -112 C -18 -84 -6 -72 0 -70 C 6 -72 18 -84 16 -112 C 10 -104 -10 -104 -16 -112 Z" fill="#f4f4f0" stroke={INK} strokeWidth={1.2} />
          <path d="M -24 -128 C -26 -154 26 -154 24 -128 C 14 -134 -14 -134 -24 -128 Z" fill="#fbfbf6" stroke={INK} strokeWidth={1.5} />
          <circle cx={-7} cy={-120} r={1.6} fill={INK} /><circle cx={7} cy={-120} r={1.6} fill={INK} />
          <g transform="translate(0 -46)"><path d="M -26 0 L 0 -6 L 26 0 L 26 14 L 0 8 L -26 14 Z" fill="#fbf6e8" stroke={INK} strokeWidth={1.2} />{[-18, -10, 10, 18].map((lx) => <path key={lx} d={`M ${lx} 2 v 6`} stroke="#8a7a5a" strokeWidth={1} />)}</g>
        </g>
        {/* the saqi: a young woman pouring from a long-necked ewer into a cup */}
        <g transform="translate(395 412)">
          <path d="M -28 0 C -30 -60 -22 -110 0 -116 C 22 -110 30 -60 28 0 Z" fill={C.crimson} stroke={INK} strokeWidth={1.5} />
          <path d="M -24 -60 C -10 -52 10 -52 24 -60" stroke={C.gold} strokeWidth={2} fill="none" />
          <circle cx={0} cy={-132} r={16} fill={C.skin} stroke={INK} strokeWidth={1.5} />
          <path d="M -18 -132 C -22 -156 22 -156 18 -132 C 20 -110 26 -96 30 -84 L 16 -96 C 12 -110 -12 -110 -16 -96 L -30 -84 C -26 -96 -20 -110 -18 -132 Z" fill={C.navy} stroke={INK} strokeWidth={1.2} />
          <path d="M -16 -150 l -6 -10 M 16 -150 l 6 -10" stroke={C.gold} strokeWidth={2} />
          <g transform="translate(-34 -78) rotate(-28)"><path d="M 0 0 C -10 -6 -10 -26 0 -30 L 2 -58 L 8 -58 L 8 -30 C 18 -26 18 -6 8 0 Z" fill="#d8a838" stroke={INK} strokeWidth={1.2} /><path d="M 4 -56 L -10 -66" stroke="#d8a838" strokeWidth={3} /></g>
          <path d="M -60 -70 q 0 -4 -2 -14" stroke="#b02a32" strokeWidth={2.5} opacity={0.8} />
        </g>
        <g transform="translate(332 370)"><path d="M -8 0 H 8 L 4 12 H -4 Z" fill="#d8a838" stroke={INK} strokeWidth={1} /></g>
        {/* the jug — «this jug» of the verse — by the poet's side */}
        <g transform="translate(262 430)"><path d="M -12 0 C -20 -10 -18 -30 -6 -34 L -6 -44 H 6 V -34 C 18 -30 20 -10 12 0 Z" fill="#b06a3a" stroke={INK} strokeWidth={1.2} /><path d="M 12 -30 q 10 2 6 14" stroke="#b06a3a" strokeWidth={3} fill="none" /></g>
        {/* flowers in the grass */}
        {Array.from({ length: 26 }, (_, i) => <circle key={i} cx={70 + rnd(i + 20) * 560} cy={452 + rnd(i + 30) * 26} r={3 + rnd(i + 40) * 2} fill={[C.rose, "#f6e08a", C.ivory, "#e06a5a"][i % 4]} />)}
      </g>
      <path d="M 70 470 V 170 C 70 110 140 76 200 72 C 260 66 300 40 350 20 C 400 40 440 66 500 72 C 560 76 630 110 630 170 V 470 Z" fill="none" stroke={C.gold} strokeWidth={4} /></g>
      {/* spandrels around the arch: arabesques on navy */}
      {[[100, 190], [600, 190]].map(([sx, sy], i) => <g key={i} transform={`translate(${sx} ${sy})`}><circle r={16} fill={C.plum} stroke={C.gold} strokeWidth={2} />{Array.from({ length: 8 }, (_, k) => <ellipse key={k} cx={Math.cos(k * 0.785) * 12} cy={Math.sin(k * 0.785) * 12} rx={5} ry={3} fill={C.rose} transform={`rotate(${k * 45} ${Math.cos(k * 0.785) * 12} ${Math.sin(k * 0.785) * 12})`} />)}</g>)}
      {/* the top and bottom verse cartouches */}
      {[[350, 58], [350, H - 60]].map(([cx, cy], i) => (
        <g key={i}>
          <path d={`M ${cx - 220} ${cy} C ${cx - 200} ${cy - 26} ${cx - 160} ${cy - 24} ${cx - 140} ${cy - 22} H ${cx + 140} C ${cx + 160} ${cy - 24} ${cx + 200} ${cy - 26} ${cx + 220} ${cy} C ${cx + 200} ${cy + 26} ${cx + 160} ${cy + 24} ${cx + 140} ${cy + 22} H ${cx - 140} C ${cx - 160} ${cy + 24} ${cx - 200} ${cy + 26} ${cx - 220} ${cy} Z`} fill={C.ivory} stroke={C.gold} strokeWidth={3} />
          <text x={cx} y={cy + 9} textAnchor="middle" direction="rtl" fontFamily={FONT_NASTA} fontSize={26} fill={C.navy}>{i === 0 ? "این کوزه چو من عاشقِ زاری بوده‌ست" : "در بندِ سرِ زلفِ نگاری بوده‌ست"}</text>
        </g>
      ))}
      <rect width={W} height={H} fill={`url(#${id}knot)`} opacity={0.16} />
      {/* a faint silk sheen */}
      <rect width={W} height={H} fill="#fff" opacity={0.05 + 0.03 * Math.sin(t * 1.5)} />
    </g>
  );
};

// ── a close shot of the 707's forward fuselage at the airstair (people at true scale: ~190 px a metre).
// The fuselage runs across the frame (nose off to the right), the forward door at x 800–960, sill y 880;
// the airstair goes down-left from the door to the tarmac at y 1450. Draw <PlaneDoorSet layer="back"> behind the
// people and <PlaneDoorSet layer="front"> over them (the outer handrail).
export const STAIR = { topX: 760, topY: 880, steps: 8, dx: -76, dy: 71, doorX: 880 } as const;
export const PlaneDoorSet: React.FC<{ door: number; t: number; layer: "back" | "front"; snow?: boolean }> = ({ door, t, layer, snow }) => {
  const { topX, topY, steps, dx, dy } = STAIR;
  const botX = topX + steps * dx, botY = topY + steps * dy;
  if (layer === "front") {
    return (
      <g>
        <path d={`M ${topX + 40} ${topY - 92} H ${topX} L ${botX} ${botY - 92}`} stroke="#b8b8b4" strokeWidth={10} fill="none" strokeLinecap="round" />
        {Array.from({ length: steps + 1 }, (_, i) => <path key={i} d={`M ${topX + i * dx} ${topY + i * dy} v -92`} stroke="#a8a8a4" strokeWidth={5} />)}
        <path d={`M ${topX + 40} ${topY - 92} H ${topX} L ${botX} ${botY - 92}`} stroke="#fff" strokeWidth={3} fill="none" opacity={0.5} />
      </g>
    );
  }
  return (
    <g>
      <defs>
        <linearGradient id="pdsBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.55" stopColor="#eef0f0" /><stop offset="0.8" stopColor="#c8ccd0" /><stop offset="1" stopColor="#9aa0a6" /></linearGradient>
        <linearGradient id="pdsIn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe6b0" /><stop offset="1" stopColor="#c89a5a" /></linearGradient>
      </defs>
      {/* the wing behind, going back to the left, and an engine */}
      <path d="M -300 1010 L 420 990 L 470 1040 L -300 1160 Z" fill="#c4c8cc" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <g transform="translate(60 1150)"><rect x={-150} y={-50} width={300} height={100} rx={50} fill="#d8dce0" stroke={INK} strokeWidth={5} /><ellipse cx={150} cy={0} rx={18} ry={46} fill="#2a2e34" stroke={INK} strokeWidth={4} /><path d="M -40 -50 L 20 -120" stroke="#9aa0a6" strokeWidth={22} /></g>
      {/* main gear under the wing, nose gear to the right */}
      <path d="M -120 1150 V 1400" stroke="#4a4e54" strokeWidth={22} /><circle cx={-150} cy={1395} r={52} fill="#1a1a1a" stroke={INK} strokeWidth={4} /><circle cx={-150} cy={1395} r={20} fill="#6a6e74" />
      <path d="M 1150 1040 V 1400" stroke="#4a4e54" strokeWidth={16} /><circle cx={1150} cy={1405} r={42} fill="#1a1a1a" stroke={INK} strokeWidth={4} /><circle cx={1150} cy={1405} r={16} fill="#6a6e74" />
      {/* the fuselage */}
      <path d="M -400 350 H 1080 C 1240 350 1380 520 1400 700 C 1380 900 1240 1050 1080 1050 H -400 Z" fill="url(#pdsBody)" stroke={INK} strokeWidth={6} />
      <path d="M -400 742 H 1330" stroke="#1a4aa0" strokeWidth={34} />
      <path d="M -400 776 H 1300" stroke="#1a4aa0" strokeWidth={10} />
      <path d="M 1290 610 C 1320 640 1340 660 1350 690 L 1290 690 Z" fill="#2a3a4a" />
      {Array.from({ length: 11 }, (_, i) => { const wx = -330 + i * 100; return wx > 720 && wx < 1000 ? null : <rect key={i} x={wx} y={590} width={44} height={62} rx={20} fill="#2a3a4a" stroke="#8a929a" strokeWidth={4} />; })}
      {Array.from({ length: 3 }, (_, i) => <path key={i} d={`M ${-400 + i * 560} 360 V 1040`} stroke="#000" strokeWidth={1.5} opacity={0.15} />)}
      <text x={440} y={500} textAnchor="middle" fontFamily={FONT_NUM} fontSize={92} fill="#1a4aa0">ایران ایر</text>
      <text x={440} y={560} textAnchor="middle" fontFamily="Oswald, sans-serif" fontWeight={700} fontSize={44} letterSpacing={8} fill="#1a4aa0">IRAN AIR</text>
      <g transform="translate(-200 440)"><IranFlag77 w={110} t={t} /></g>
      {/* the doorway: warm cabin light, the door panel swinging out and forward */}
      <rect x={800} y={530} width={160} height={350} rx={36} fill="url(#pdsIn)" stroke={INK} strokeWidth={5} />
      <rect x={812} y={545} width={136} height={60} rx={20} fill="#fff4d8" opacity={0.6} />
      <g transform={`translate(${door * 175} ${-door * 6})`}>
        <rect x={800} y={530} width={160} height={350} rx={36} fill="#f2f4f4" stroke={INK} strokeWidth={5} />
        <rect x={858} y={600} width={44} height={62} rx={20} fill="#2a3a4a" stroke="#8a929a" strokeWidth={4} />
        <rect x={920} y={700} width={26} height={10} rx={4} fill="#6a6e74" />
      </g>
      {/* the airstair truck */}
      <path d={`M ${topX} ${topY} H ${topX + 210} V ${topY + 30} H ${topX} Z`} fill="#c8c8c4" stroke={INK} strokeWidth={4} />
      <path d={`M ${topX} ${topY} L ${botX} ${botY} L ${botX} ${botY + 20} L ${topX + 210} ${topY + 30} Z`} fill="#b0b0ac" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M ${botX + 60} ${botY - 10} H ${topX + 160} V ${botY + 30} H ${botX + 60} Z`} fill="#5a5a58" stroke={INK} strokeWidth={4} />
      <rect x={topX + 70} y={botY - 120} width={150} height={150} rx={10} fill="#e8e4d4" stroke={INK} strokeWidth={4} />
      <rect x={topX + 90} y={botY - 100} width={110} height={60} fill="#5a7a9a" />
      {[botX + 120, topX + 100].map((wx) => <circle key={wx} cx={wx} cy={botY + 40} r={34} fill="#1a1a1a" stroke={INK} strokeWidth={4} />)}
      {/* steps, each with a red-carpet tread */}
      {Array.from({ length: steps }, (_, i) => {
        const x0 = topX + i * dx, y0 = topY + i * dy;
        return <g key={i}><path d={`M ${x0} ${y0} V ${y0 + dy} H ${x0 + dx}`} stroke={INK} strokeWidth={4} fill="#d0d0cc" /><rect x={x0 + dx} y={y0 + dy - 8} width={-dx} height={12} fill="#b01a2a" /></g>;
      })}
      <rect x={topX} y={topY - 8} width={210} height={12} fill="#b01a2a" />
      {/* the inner handrail */}
      <path d={`M ${topX + 200} ${topY - 92} H ${topX + 60} L ${botX + 60} ${botY - 92}`} stroke="#9a9a96" strokeWidth={7} fill="none" />
      {snow && <path d={`M ${topX} ${topY - 2} H ${topX + 210}`} stroke="#fff" strokeWidth={6} />}
    </g>
  );
};

// ── the Carter Presidential Library, Atlanta, a richer view: four linked round pavilions in pale stone with dark
// glazed bands, flat overhanging roofs, the flag on a tall pole at the entrance plaza, hedges, flower beds and the lake.
export const CarterLibrary2: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => {
  const drum = (cx: number, r: number, h: number, k: number) => (
    <g key={k}>
      <defs><linearGradient id={`cl2d${k}`} x1="0" x2="1"><stop offset="0" stopColor="#bdb4a4" /><stop offset="0.45" stopColor="#efe8da" /><stop offset="1" stopColor="#a8a092" /></linearGradient></defs>
      <path d={`M ${cx - r} 0 V ${-h} A ${r} ${r * 0.22} 0 0 0 ${cx + r} ${-h} V 0 A ${r} ${r * 0.22} 0 0 1 ${cx - r} 0 Z`} fill={`url(#cl2d${k})`} stroke={INK} strokeWidth={4} />
      {/* glazed band */}
      <path d={`M ${cx - r} ${-h * 0.62} A ${r} ${r * 0.22} 0 0 0 ${cx + r} ${-h * 0.62} V ${-h * 0.3} A ${r} ${r * 0.22} 0 0 1 ${cx - r} ${-h * 0.3} Z`} fill="#3a5a72" stroke={INK} strokeWidth={3} />
      {Array.from({ length: 9 }, (_, i) => { const q = -Math.PI / 2 + ((i + 0.5) / 9 - 0.5) * Math.PI; const px = cx + Math.sin(q + Math.PI / 2) * 0 + Math.cos(q) * 0 + (i - 4) * (r / 4.6); return <path key={i} d={`M ${px} ${-h * 0.62 + r * 0.2 * Math.cos(((i - 4) / 4.6) * 1.2)} V ${-h * 0.3 + r * 0.2 * Math.cos(((i - 4) / 4.6) * 1.2)}`} stroke="#c8d8e4" strokeWidth={3} opacity={0.6} />; })}
      <path d={`M ${cx - r * 0.7} ${-h * 0.6} L ${cx - r * 0.45} ${-h * 0.34}`} stroke="#fff" strokeWidth={10} opacity={0.18} />
      {/* roof slab */}
      <ellipse cx={cx} cy={-h} rx={r + 18} ry={(r + 18) * 0.22} fill="#8a8478" stroke={INK} strokeWidth={4} />
      <ellipse cx={cx} cy={-h - 6} rx={r + 10} ry={(r + 10) * 0.2} fill="#d8d0c2" stroke={INK} strokeWidth={3} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={10} rx={520} ry={40} fill="#000" opacity={0.18} />
      {drum(-320, 120, 200, 0)}
      {drum(320, 120, 210, 3)}
      {drum(-110, 140, 250, 1)}
      {drum(130, 140, 240, 2)}
      {/* the entrance canopy and doors */}
      <rect x={-70} y={-110} width={140} height={110} fill="#2a3a4a" stroke={INK} strokeWidth={4} />
      {[-46, -16, 16, 46].map((dx) => <path key={dx} d={`M ${dx} -104 V 0`} stroke="#9ab0c0" strokeWidth={3} />)}
      <rect x={-110} y={-126} width={220} height={18} fill="#d8d0c2" stroke={INK} strokeWidth={3} />
      {/* the flag pole on the plaza */}
      <path d="M 260 30 V -420" stroke="#d8d8d8" strokeWidth={8} /><circle cx={260} cy={-424} r={8} fill="#d4af37" />
      <g transform={`translate(262 -416)`}><UsFlag w={150} t={t} /></g>
      {/* plaza, hedges and flower beds */}
      <path d="M -560 14 H 560 L 640 90 H -640 Z" fill="#d8d2c4" stroke={INK} strokeWidth={3} />
      {[-470, -300, 300, 470].map((hx, i) => <g key={i}><rect x={hx - 70} y={30} width={140} height={44} rx={20} fill="#3e6a34" stroke={INK} strokeWidth={3} />{Array.from({ length: 6 }, (_, k) => <circle key={k} cx={hx - 55 + k * 22} cy={28} r={8} fill={["#e85a6a", "#f4d04a", "#f0f0f0"][(k + i) % 3]} stroke={INK} strokeWidth={1.5} />)}</g>)}
      <path d="M -60 90 L -140 300 H 140 L 60 90 Z" fill="#cfc8b8" stroke={INK} strokeWidth={3} />
    </g>
  );
};

// ── the US Embassy compound in Tehran (Taleghani Ave), 1979 ─────────────────────────────────────────────────────────
// Back to front: the Alborz with snow, plane trees, the Chancery (a long two-storey red-brick block, rows of tall
// windows, flat roof), the flagpole, the tall brick perimeter wall with the round seal plaque, the main gate between
// two brick piers with lamps (gate = 0 closed … 1 wide open; the two iron leaves swing inward).
const brick = (x: number, y: number, w: number, h: number, c: string, key: string) => (
  <g key={key}>
    <rect x={x} y={y} width={w} height={h} fill={c} stroke={INK} strokeWidth={5} />
    {Array.from({ length: Math.floor(h / 22) }, (_, r) => <path key={r} d={`M ${x} ${y + 22 * (r + 1)} H ${x + w}`} stroke="#000" strokeWidth={1.5} opacity={0.18} />)}
    {Array.from({ length: Math.floor(h / 22) }, (_, r) => Array.from({ length: Math.floor(w / 50) }, (_, k) => <path key={`${r}-${k}`} d={`M ${x + k * 50 + (r % 2) * 25} ${y + 22 * r} v 22`} stroke="#000" strokeWidth={1.5} opacity={0.14} />))}
  </g>
);
export const Alborz: React.FC<{ y: number; c?: string }> = ({ y, c = "#7a8296" }) => (
  <g>
    <path d={`M -200 ${y} L 0 ${y - 200} L 160 ${y - 120} L 360 ${y - 320} L 560 ${y - 160} L 760 ${y - 300} L 1000 ${y - 140} L 1280 ${y - 240} V ${y + 120} H -200 Z`} fill={c} />
    <path d={`M 290 ${y - 250} L 360 ${y - 320} L 430 ${y - 252} L 400 ${y - 236} L 370 ${y - 262} L 340 ${y - 230} Z M 700 ${y - 242} L 760 ${y - 300} L 830 ${y - 248} L 790 ${y - 236} L 760 ${y - 258} L 730 ${y - 232} Z M 1210 ${y - 214} L 1280 ${y - 240} V ${y - 200} Z M -40 ${y - 160} L 0 ${y - 200} L 50 ${y - 172} L 20 ${y - 160} Z`} fill="#f4f6fa" />
  </g>
);
export const PlaneTree: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#c8a040" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -14 0 L -10 -220 L 10 -220 L 14 0 Z" fill="#8a7a64" stroke={INK} strokeWidth={4} />
    {[[-70, -260, 90], [60, -270, 100], [0, -340, 110], [-40, -400, 80], [50, -390, 80]].map(([dx, dy, r], i) => <circle key={i} cx={dx} cy={dy} r={r} fill={i % 2 ? c : "#b88a34"} stroke={INK} strokeWidth={4} />)}
  </g>
);
export const Chancery: React.FC<{ x: number; y: number; w: number; floors?: number; banner?: boolean }> = ({ x, y, w, floors = 2, banner }) => {
  const fh = 150, h = floors * fh + 40;
  return (
    <g>
      {brick(x, y - h, w, h, "#a8543a", "ch")}
      <rect x={x - 10} y={y - h - 22} width={w + 20} height={26} fill="#e8dcc4" stroke={INK} strokeWidth={4} />
      {Array.from({ length: floors }, (_, f) => Array.from({ length: Math.floor((w - 40) / 90) }, (_, k) => (
        <g key={`${f}-${k}`}>
          <rect x={x + 30 + k * 90} y={y - h + 40 + f * fh} width={56} height={100} fill="#3a4a5a" stroke="#e8dcc4" strokeWidth={7} />
          <path d={`M ${x + 58 + k * 90} ${y - h + 40 + f * fh} v 100`} stroke="#e8dcc4" strokeWidth={4} />
          <rect x={x + 26 + k * 90} y={y - h + 142 + f * fh} width={64} height={8} fill="#e8dcc4" stroke={INK} strokeWidth={2} />
        </g>
      )))}
      <rect x={x + w / 2 - 70} y={y - 150} width={140} height={150} fill="#2a2420" stroke="#e8dcc4" strokeWidth={9} />
      <rect x={x + w / 2 - 110} y={y - 176} width={220} height={26} fill="#e8dcc4" stroke={INK} strokeWidth={4} />
      {banner && <g><rect x={x + 40} y={y - h + 150} width={w - 80} height={70} fill="#f4f0e4" stroke={INK} strokeWidth={4} /><path d={`M ${x + 70} ${y - h + 185} H ${x + w - 70}`} stroke="#1f6a3a" strokeWidth={14} strokeDasharray="60 22" /></g>}
    </g>
  );
};
const Seal: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#1f3a6a" stroke="#d8b040" strokeWidth={r * 0.12} />
    <circle r={r * 0.62} fill="#f4ecd4" stroke={INK} strokeWidth={2} />
    <path d={`M ${-r * 0.42} ${-r * 0.05} Q 0 ${-r * 0.4} ${r * 0.42} ${-r * 0.05} Q 0 ${r * 0.08} ${-r * 0.42} ${-r * 0.05} Z`} fill="#6a4a2a" />
    <path d={`M ${-r * 0.14} ${-r * 0.1} h ${r * 0.28} v ${r * 0.34} l ${-r * 0.14} ${r * 0.12} l ${-r * 0.14} ${-r * 0.12} Z`} fill="#c4161c" stroke="#fff" strokeWidth={2} />
  </g>
);
export const EmbassyGate: React.FC<{ y: number; gate?: number; x0?: number; x1?: number; gx?: number; part?: "back" | "front" }> = ({ y, gate = 0, x0 = -200, x1 = 1280, gx = 540, part = "front" }) => {
  const wallH = 300, gw = 260, top = y - wallH;
  const leaf = (side: -1 | 1) => {
    const hinge = gx + side * gw / 2, sx = Math.cos(gate * Math.PI * 0.45);
    return (
      <g transform={`translate(${hinge} 0) scale(${sx} 1) translate(${-hinge} 0)`}>
        <rect x={side < 0 ? hinge : hinge - gw / 2} y={top + 6} width={gw / 2} height={wallH - 8} fill="none" stroke="#1a1a1a" strokeWidth={8} />
        {Array.from({ length: 7 }, (_, i) => { const xx = (side < 0 ? hinge : hinge - gw / 2) + 9 + i * 18.5; return <g key={i}><path d={`M ${xx} ${top - 20} V ${y}`} stroke="#1a1a1a" strokeWidth={6} /><path d={`M ${xx - 7} ${top - 14} L ${xx} ${top - 34} L ${xx + 7} ${top - 14} Z`} fill="#1a1a1a" /></g>; })}
        <path d={`M ${side < 0 ? hinge : hinge - gw / 2} ${top + 90} h ${gw / 2} M ${side < 0 ? hinge : hinge - gw / 2} ${y - 60} h ${gw / 2}`} stroke="#1a1a1a" strokeWidth={8} />
      </g>
    );
  };
  if (part === "back") return <g>{leaf(-1)}{leaf(1)}</g>;
  return (
    <g>
      {brick(x0, top, gx - gw / 2 - 50 - x0, wallH, "#9a4a32", "wl")}
      {brick(gx + gw / 2 + 50, top, x1 - gx - gw / 2 - 50, wallH, "#9a4a32", "wr")}
      <rect x={x0} y={top - 14} width={x1 - x0} height={16} fill="#d8ccb4" stroke={INK} strokeWidth={4} />
      {[gx - gw / 2 - 50, gx + gw / 2].map((px, i) => (
        <g key={i}>
          {brick(px, top - 60, 50, wallH + 60, "#8a4028", `p${i}`)}
          <rect x={px - 8} y={top - 76} width={66} height={18} fill="#d8ccb4" stroke={INK} strokeWidth={4} />
          <rect x={px + 10} y={top - 120} width={30} height={44} rx={6} fill="#f4e8b0" stroke={INK} strokeWidth={4} />
        </g>
      ))}
      <Seal x={gx - gw / 2 - 210} y={top + 120} r={62} />
      <rect x={gx + gw / 2 + 110} y={top + 90} width={250} height={70} fill="#f2ecdc" stroke={INK} strokeWidth={4} />
      <text x={gx + gw / 2 + 235} y={top + 122} textAnchor="middle" fontFamily="Oswald, sans-serif" fontWeight={700} fontSize={22} fill={INK}>EMBASSY OF THE</text>
      <text x={gx + gw / 2 + 235} y={top + 148} textAnchor="middle" fontFamily="Oswald, sans-serif" fontWeight={700} fontSize={22} fill={INK}>UNITED STATES</text>
    </g>
  );
};

// ── 1980 election night: the lectern with the seal and microphones; the results board (bars grow with k) ────────────
export const Lectern: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -150 -300 L 150 -300 L 120 0 L -120 0 Z" fill="#6a4426" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-170} y={-330} width={340} height={34} rx={6} fill="#7a5030" stroke={INK} strokeWidth={6} />
    <Seal x={0} y={-160} r={70} />
    {[-50, 0, 50].map((dx, i) => <g key={i}><path d={`M ${dx * 0.4} -330 Q ${dx} -380 ${dx * 1.2} -420`} stroke="#222" strokeWidth={6} fill="none" /><rect x={dx * 1.2 - 12} y={-450} width={24} height={36} rx={10} fill="#333" stroke={INK} strokeWidth={3} /></g>)}
  </g>
);
export const ResultsBoard: React.FC<{ x: number; y: number; k: number; w?: number }> = ({ x, y, k, w = 860 }) => {
  const R = Math.round(489 * k), C = Math.round(49 * k), bw = w - 300;
  const row = (yy: number, name: string, v: number, max: number, c: string) => (
    <g>
      <text x={-w / 2 + 30} y={yy + 40} fontFamily="Oswald, sans-serif" fontWeight={700} fontSize={48} fill="#fff">{name}</text>
      <rect x={-w / 2 + 250} y={yy} width={bw} height={56} fill="#22263a" />
      <rect x={-w / 2 + 250} y={yy} width={bw * (v / 538) * (max ? 1 : 1)} height={56} fill={c} />
      <text x={-w / 2 + 260 + Math.max(bw * (v / 538), 0) + 10} y={yy + 44} fontFamily="Oswald, sans-serif" fontWeight={700} fontSize={44} fill="#fff">{v}</text>
    </g>
  );
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-w / 2} y={-150} width={w} height={340} rx={18} fill="#10121e" stroke="#c9a040" strokeWidth={6} />
      <text x={0} y={-92} textAnchor="middle" fontFamily="Oswald, sans-serif" fontWeight={700} fontSize={40} fill="#ffcc33">ELECTION 1980 · ELECTORAL VOTES</text>
      {row(-50, "REAGAN", R, 489, "#c4161c")}
      {row(60, "CARTER", C, 49, "#2a5aa8")}
      <path d={`M ${-w / 2 + 250 + bw * (270 / 538)} -66 V 132`} stroke="#ffcc33" strokeWidth={3} strokeDasharray="10 8" />
    </g>
  );
};
