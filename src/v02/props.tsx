import React from "react";
import { FONT_NUM } from "../fonts";
import { INK, W } from "../v01/props";

// Shared scene pieces for video 02 (al-Baghdadi). SVG, drawn in the 1080x1920 scene box.

// ── geography: a simplified map of Iraq / Syria / Turkey. lon/lat -> scene px (equirectangular, ~33°N correction)
export const geo = (lat: number, lon: number): [number, number] => [(lon - 34.6) * 74 + 10, (38.6 - lat) * 88 + 360];
const poly = (pts: [number, number][]) => pts.map(([la, lo], i) => { const [x, y] = geo(la, lo); return `${i ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`; }).join(" ") + " Z";
const line = (pts: [number, number][]) => pts.map(([la, lo], i) => { const [x, y] = geo(la, lo); return `${i ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`; }).join(" ");

const SY_TR: [number, number][] = [[35.9, 35.92], [36.2, 36.55], [36.65, 36.66], [36.8, 37.2], [36.65, 38.2], [36.84, 40.0], [37.07, 41.2], [37.1, 42.35]];
const SY_IQ: [number, number][] = [[37.1, 42.35], [36.4, 41.3], [34.4, 41.0], [33.4, 38.8]];
const IQ_IR: [number, number][] = [[37.38, 44.8], [36.6, 45.1], [35.6, 46.0], [34.6, 45.6], [33.9, 45.7], [32.7, 46.9], [31.0, 47.7], [29.95, 48.6]];
const IRAQ: [number, number][] = [...SY_IQ.slice().reverse(), [37.1, 42.35], [37.25, 43.4], [37.38, 44.8], ...IQ_IR.slice(1), [29.6, 48.0], [29.1, 46.5], [29.1, 44.7], [31.1, 42.1], [32.2, 39.2], [33.4, 38.8]];
const SYRIA: [number, number][] = [[34.6, 35.95], ...SY_TR, ...SY_IQ.slice(1), [32.3, 36.5], [32.7, 35.8], [33.3, 35.8], [34.4, 36.4], [34.6, 35.95]];
const TURKEY: [number, number][] = [[40, 30], [40, 44.8], [37.38, 44.8], [37.25, 43.4], ...SY_TR.slice().reverse(), [36.2, 35.9], [36.6, 35.6], [36.8, 34.8], [36.9, 30]];
const IRAN: [number, number][] = [[40, 44.8], ...IQ_IR, [29.95, 52], [40, 52]];
const MED: [number, number][] = [[36.9, 28], [36.8, 34.8], [36.6, 35.6], [36.2, 35.9], [35.6, 35.85], [34.6, 35.95], [33.9, 35.5], [33.0, 35.1], [31.5, 34.5], [31.5, 28]];
const GULF: [number, number][] = [[29.95, 48.6], [29.6, 48.0], [29.3, 48.1], [28.5, 48.4], [27.8, 49.4], [27.5, 52], [30.4, 52], [30.1, 49.6]];
const TIGRIS: [number, number][] = [[37.4, 42.0], [37.0, 42.6], [36.34, 43.13], [35.5, 43.3], [34.6, 43.7], [33.8, 44.2], [33.3, 44.4], [32.5, 45.8], [31.8, 46.9], [31.0, 47.42], [30.4, 48.1], [29.95, 48.55]];
const EUPHRATES: [number, number][] = [[37.8, 38.2], [36.7, 38.2], [35.95, 39.0], [35.33, 40.14], [34.4, 41.0], [34.0, 42.4], [33.4, 43.3], [32.6, 44.0], [32.0, 45.0], [31.3, 46.4], [31.0, 47.42]];

export const PLACES = {
  bucca: [30.1, 47.75] as [number, number],
  mosul: [36.34, 43.13] as [number, number],
  baghdad: [33.3, 44.4] as [number, number],
  barisha: [36.17, 36.63] as [number, number],
  erbil: [36.19, 44.01] as [number, number],
};

export const GeoMap: React.FC<{ labels?: boolean; dimIraq?: number; dimSyria?: number }> = ({ labels = true, dimIraq = 0, dimSyria = 0 }) => {
  const lab = (la: number, lo: number, t: string, s = 54, c = "#6b5a3e") => { const [x, y] = geo(la, lo); return <text x={x} y={y} textAnchor="middle" fontFamily={FONT_NUM} fontSize={s} fill={c} opacity={0.75}>{t}</text>; };
  return (
    <g>
      <rect x={-2000} y={-2000} width={6000} height={6000} fill="#e2d4b2" />
      {/* grid */}
      {Array.from({ length: 40 }, (_, i) => <path key={`g${i}`} d={`M ${-1000 + i * 120} -1000 V 4000 M -1000 ${-1000 + i * 120} H 4000`} stroke="#d4c49e" strokeWidth={2} />)}
      <path d={poly(TURKEY)} fill="#cfd3b0" stroke="#8a7d5c" strokeWidth={4} strokeLinejoin="round" />
      <path d={poly(IRAN)} fill="#dccbaa" stroke="#8a7d5c" strokeWidth={4} strokeLinejoin="round" />
      <path d={poly(SYRIA)} fill={dimSyria ? `rgba(240,196,120,${0.6 + dimSyria * 0.4})` : "#efdcb4"} stroke="#8a7d5c" strokeWidth={4} strokeLinejoin="round" />
      <path d={poly(IRAQ)} fill={dimIraq ? `rgba(240,196,120,${0.6 + dimIraq * 0.4})` : "#f1e2bf"} stroke="#8a7d5c" strokeWidth={4} strokeLinejoin="round" />
      <path d={poly(MED)} fill="#7fb6e0" stroke="#5a8db8" strokeWidth={4} />
      <path d={poly(GULF)} fill="#7fb6e0" stroke="#5a8db8" strokeWidth={4} />
      <path d={line(TIGRIS)} stroke="#4a8fd0" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={line(EUPHRATES)} stroke="#4a8fd0" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {labels && (
        <g>
          {lab(32.9, 43.0, "عراق", 70, "#7a6440")}
          {lab(35.2, 38.4, "سوریه", 62, "#7a6440")}
          {lab(38.1, 38.0, "ترکیه", 62, "#6b7050")}
          {lab(33.6, 47.6, "ایران", 54)}
          {lab(30.4, 41.5, "عربستان", 44)}
          {(() => { const [x, y] = geo(33.3, 44.4); return <g><circle cx={x} cy={y} r={8} fill="#6b5a3e" /><text x={x + 16} y={y + 10} fontFamily={FONT_NUM} fontSize={28} fill="#6b5a3e">بغداد</text></g>; })()}
        </g>
      )}
    </g>
  );
};

// a map pin with a label; k pops it in
export const Pin: React.FC<{ at: [number, number]; k: number; label?: string; color?: string; s?: number; side?: "up" | "left" | "right" }> = ({ at, k, label, color = "#e2372b", s = 1, side = "up" }) => {
  if (k <= 0) return null;
  const [x, y] = geo(at[0], at[1]);
  const lw = label ? label.length * 24 * s + 50 : 0;
  const lx = side === "left" ? -lw / 2 - 70 * s : side === "right" ? lw / 2 + 70 * s : 0;
  const ly = side === "up" ? -150 * s : -64 * s;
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
          <text x={0} y={12 * s} textAnchor="middle" fontFamily={FONT_NUM} fontSize={38 * s} fill={INK}>{label}</text>
        </g>
      )}
    </g>
  );
};

// big label card (years, dates, numbers)
export const Card: React.FC<{ x: number; y: number; text: string; k: number; size?: number; bg?: string; fg?: string; rot?: number }> = ({ x, y, text, k, size = 120, bg = "#fff", fg = INK, rot = 0 }) => {
  if (k <= 0) return null;
  const w = text.length * size * 0.62 + size * 0.9;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
      <rect x={-w / 2 + 10} y={-size * 0.75 + 12} width={w} height={size * 1.4} rx={size * 0.25} fill="#000" opacity={0.3} />
      <rect x={-w / 2} y={-size * 0.75} width={w} height={size * 1.4} rx={size * 0.25} fill={bg} stroke={INK} strokeWidth={8} />
      <text x={0} y={size * 0.33} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={size} fill={fg}>{text}</text>
    </g>
  );
};

// ── Camp Bucca: rows of tents, double fences with razor wire, watchtowers
export const Fence: React.FC<{ y: number; x0?: number; x1?: number; h?: number; o?: number }> = ({ y, x0 = -100, x1 = W + 100, h = 260, o = 1 }) => (
  <g opacity={o}>
    {Array.from({ length: Math.ceil((x1 - x0) / 120) + 1 }, (_, i) => <rect key={i} x={x0 + i * 120} y={y - h} width={12} height={h} fill="#5d5a55" stroke={INK} strokeWidth={3} />)}
    <g stroke="#7b7873" strokeWidth={3}>
      {Array.from({ length: Math.ceil((x1 - x0) / 30) }, (_, i) => <path key={i} d={`M ${x0 + i * 30} ${y - h + 20} l 60 ${h - 20} M ${x0 + i * 30 + 60} ${y - h + 20} l -60 ${h - 20}`} />)}
    </g>
    <path d={`M ${x0} ${y - h + 20} H ${x1} M ${x0} ${y} H ${x1}`} stroke="#5d5a55" strokeWidth={8} />
    {/* razor wire coils */}
    {Array.from({ length: Math.ceil((x1 - x0) / 40) }, (_, i) => <circle key={`c${i}`} cx={x0 + i * 40 + 20} cy={y - h - 6} r={22} fill="none" stroke="#9a9792" strokeWidth={4} />)}
  </g>
);
export const Tent: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -150 0 L -120 -110 L 120 -110 L 150 0 Z" fill="#d8c79c" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -120 -110 Q 0 -150 120 -110" fill="#cbb98c" stroke={INK} strokeWidth={6} />
    <path d="M -24 0 L -18 -70 L 18 -70 L 24 0 Z" fill="#6b5a3e" stroke={INK} strokeWidth={4} />
    <path d="M -80 -110 L -96 0 M 80 -110 L 96 0" stroke="#b9a777" strokeWidth={4} />
  </g>
);
export const Tower: React.FC<{ x: number; y: number; s?: number; light?: boolean }> = ({ x, y, s = 1, light }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -40 0 L -26 -300 M 40 0 L 26 -300 M -36 -60 L 34 -150 M 36 -60 L -34 -150 M -32 -160 L 30 -260 M 32 -160 L -30 -260" stroke="#5a4a36" strokeWidth={10} />
    <rect x={-60} y={-380} width={120} height={84} rx={6} fill="#a89070" stroke={INK} strokeWidth={6} />
    <rect x={-44} y={-366} width={88} height={40} fill="#2b2f3a" stroke={INK} strokeWidth={4} />
    <path d="M -76 -380 L 0 -430 L 76 -380 Z" fill="#7a6244" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {light && <path d="M 40 -350 L 420 -60 L 220 40 Z" fill="#fff6c8" opacity={0.18} />}
  </g>
);

// ── al-Nuri mosque: prayer hall with green dome and the leaning al-Hadba minaret
export const Mosque: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-300} y={-260} width={420} height={260} fill="#d9c4a0" stroke={INK} strokeWidth={7} />
    {[-250, -160, -70, 20].map((dx) => <path key={dx} d={`M ${dx} 0 V -120 Q ${dx + 30} -170 ${dx + 60} -120 V 0`} fill="#6b5034" stroke={INK} strokeWidth={5} />)}
    <path d="M -210 -260 Q -90 -480 30 -260 Z" fill="#3f8a5a" stroke={INK} strokeWidth={7} />
    <path d="M -90 -440 V -500 M -90 -500 a 14 14 0 1 0 0.1 0" stroke="#d4af37" strokeWidth={6} fill="none" />
    {/* al-Hadba: brick minaret leaning east */}
    <g transform="translate(240 0) rotate(5)">
      <rect x={-46} y={-640} width={92} height={640} fill="#c99b6a" stroke={INK} strokeWidth={7} />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M -46 ${-40 - i * 42} H 46`} stroke="#a77b4e" strokeWidth={5} />)}
      {Array.from({ length: 6 }, (_, i) => <path key={`d${i}`} d={`M -40 ${-90 - i * 90} l 40 -24 l 40 24`} stroke="#8a5f38" strokeWidth={5} fill="none" />)}
      <rect x={-60} y={-700} width={120} height={60} rx={8} fill="#b8895a" stroke={INK} strokeWidth={7} />
      <path d="M -40 -700 Q 0 -790 40 -700 Z" fill="#3f8a5a" stroke={INK} strokeWidth={6} />
    </g>
  </g>
);

// ── helicopters (side view, MH-47 Chinook-like twin rotor or MH-60 like single rotor)
export const Heli: React.FC<{ x: number; y: number; s?: number; t: number; lights?: number; kind?: "chinook" | "hawk"; flip?: boolean }> = ({ x, y, s = 1, t, lights = 0, kind = "hawk", flip }) => {
  const blur = (Math.sin(t * 60) + 1) / 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {kind === "chinook" ? (
        <g>
          <path d="M -220 -20 Q -230 -70 -170 -76 L 170 -76 Q 230 -70 220 -20 L 200 30 L -190 30 Z" fill="#1d2230" stroke="#0a0c12" strokeWidth={5} />
          <path d="M -180 -76 L -150 -120 L -120 -76 M 150 -76 L 170 -130 L 200 -76" fill="#1d2230" stroke="#0a0c12" strokeWidth={5} />
          <ellipse cx={-150} cy={-124} rx={220} ry={10 + blur * 4} fill="#3a4258" opacity={0.55} />
          <ellipse cx={175} cy={-134} rx={220} ry={10 + (1 - blur) * 4} fill="#3a4258" opacity={0.55} />
          {[-120, -60, 0, 60, 120].map((dx) => <rect key={dx} x={dx - 14} y={-50} width={28} height={22} rx={6} fill="#2f3a52" />)}
          <path d="M -170 30 v 18 M 160 30 v 18" stroke="#0a0c12" strokeWidth={8} />
        </g>
      ) : (
        <g>
          <path d="M -150 -10 Q -160 -60 -90 -66 L 60 -66 Q 110 -60 120 -20 L 330 -36 L 338 -14 L 120 10 L 100 30 L -120 30 Z" fill="#1d2230" stroke="#0a0c12" strokeWidth={5} />
          <path d="M 318 -36 L 340 -90 L 356 -86 L 338 -14" fill="#1d2230" stroke="#0a0c12" strokeWidth={4} />
          <path d="M -120 -40 Q -110 -60 -70 -60 L -60 -20 L -126 -16 Z" fill="#33405e" />
          <rect x={-20} y={-96} width={40} height={30} fill="#1d2230" />
          <ellipse cx={0} cy={-100} rx={260} ry={9 + blur * 5} fill="#3a4258" opacity={0.6} />
          <ellipse cx={346} cy={-62} rx={10} ry={46} fill="#3a4258" opacity={0.5} />
          <path d="M -110 30 v 20 H 80 M -60 30 v 20" stroke="#0a0c12" strokeWidth={7} fill="none" />
        </g>
      )}
      {lights > 0 && (
        <g opacity={lights}>
          <circle cx={-140} cy={0} r={10} fill="#ff4d4d" />
          <circle cx={100} cy={20} r={9} fill="#5dff7a" />
          <circle cx={0} cy={-70} r={9} fill="#fff" />
          <circle cx={-140} cy={0} r={30} fill="#ff4d4d" opacity={0.3} />
        </g>
      )}
    </g>
  );
};

// ── olive tree (round, silvery green)
export const Olive: React.FC<{ x: number; y: number; s?: number; night?: boolean }> = ({ x, y, s = 1, night }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -10 0 Q -16 -40 -4 -70 Q 4 -40 10 0 Z" fill={night ? "#2c2620" : "#6b5236"} stroke={INK} strokeWidth={4} />
    <g fill={night ? "#2f4034" : "#7d9a6a"} stroke={INK} strokeWidth={4}>
      <circle cx={-34} cy={-86} r={36} /><circle cx={30} cy={-90} r={38} /><circle cx={0} cy={-120} r={42} />
    </g>
    <g fill={night ? "#3d5244" : "#a3b98e"} opacity={0.7}><circle cx={-12} cy={-130} r={12} /><circle cx={30} cy={-104} r={10} /></g>
  </g>
);

// ── the Barisha compound: two-storey house inside a walled yard (front view). breach 0..1 blows a hole in the wall.
export const Compound: React.FC<{ x: number; y: number; s?: number; night?: boolean; breach?: number; window?: number }> = ({ x, y, s = 1, night = true, breach = 0, window = 0 }) => {
  const wall = night ? "#6e6a7e" : "#cdbb98";
  const house = night ? "#5a5670" : "#d9c8a4";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* house */}
      <rect x={-200} y={-420} width={400} height={420} fill={house} stroke={INK} strokeWidth={7} />
      <path d="M -220 -420 H 220 V -400 H -220 Z" fill={night ? "#45425a" : "#b8a682"} stroke={INK} strokeWidth={5} />
      <path d="M -200 -210 H 200" stroke={INK} strokeWidth={5} />
      {[[-130, -350], [60, -350], [-130, -150], [60, -150]].map(([wx, wy], i) => (
        <g key={i}>
          <rect x={wx} y={wy} width={70} height={80} fill={i === 3 && window ? `rgba(255,214,120,${window})` : night ? "#1d1b28" : "#3a3a48"} stroke={INK} strokeWidth={5} />
          <path d={`M ${wx + 35} ${wy} V ${wy + 80} M ${wx} ${wy + 40} H ${wx + 70}`} stroke={INK} strokeWidth={3} />
        </g>
      ))}
      <rect x={-30} y={-110} width={60} height={110} fill={night ? "#2a2636" : "#6b5034"} stroke={INK} strokeWidth={5} />
      {/* yard wall */}
      <path d={`M -440 0 V -150 H 440 V 0 Z`} fill={wall} stroke={INK} strokeWidth={7} />
      {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M ${-440 + i * 80} -150 V 0`} stroke={night ? "#5e5a6e" : "#b9a682"} strokeWidth={4} />)}
      {breach > 0 && (
        <g>
          <path d={`M ${-300 - breach * 60} 0 L ${-310 - breach * 40} ${-60 - breach * 50} L ${-260} ${-110 * breach - 10} L ${-200 + breach * 30} ${-70 - breach * 40} L ${-190 + breach * 50} 0 Z`} fill="#0d0c14" stroke={INK} strokeWidth={5} />
          {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-250 + (i - 4) * 30 * (1 + breach)} y={-60 + (i % 3) * 20 - breach * 30} width={18} height={14} fill={wall} stroke={INK} strokeWidth={2} transform={`rotate(${i * 40} -250 -60)`} opacity={Math.max(0, 1 - breach * 0.6)} />)}
        </g>
      )}
    </g>
  );
};

// cartoon explosion: flash, fireball, smoke puffs (no gore)
export const Boom: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => {
  if (k <= 0 || k >= 1) return null;
  const r = 60 + k * 340;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - Math.max(0, k - 0.6) / 0.4}>
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <path key={i} d={`M 0 0 L ${Math.cos(a - 0.12) * r * 1.2} ${Math.sin(a - 0.12) * r * 1.2} L ${Math.cos(a) * r * 1.6} ${Math.sin(a) * r * 1.6} L ${Math.cos(a + 0.12) * r * 1.2} ${Math.sin(a + 0.12) * r * 1.2} Z`} fill="#ffd34a" opacity={0.85} />;
      })}
      <circle r={r} fill="#ff8a2a" />
      <circle r={r * 0.7} fill="#ffcf4a" />
      <circle r={r * 0.4} fill="#fff6d6" />
      {Array.from({ length: 9 }, (_, i) => <circle key={`s${i}`} cx={Math.cos(i * 0.7) * r * 1.1} cy={Math.sin(i * 0.7) * r * 0.9 - k * 60} r={r * 0.35} fill="#5a5560" opacity={k * 0.8} />)}
    </g>
  );
};

// DNA double helix
export const Helix: React.FC<{ x: number; y: number; h: number; t: number; color?: string; color2?: string; o?: number }> = ({ x, y, h, t, color = "#3a86ff", color2 = "#ff5c8a", o = 1 }) => {
  const n = 18;
  return (
    <g transform={`translate(${x} ${y})`} opacity={o}>
      {Array.from({ length: n }, (_, i) => {
        const yy = (i / (n - 1)) * h - h / 2;
        const ph = i * 0.55 + t * 3;
        const a = Math.sin(ph) * 70, b = -a;
        const front = Math.cos(ph) > 0;
        return (
          <g key={i}>
            <path d={`M ${a} ${yy} L ${b} ${yy}`} stroke="#cfd6e6" strokeWidth={6} />
            <circle cx={a} cy={yy} r={front ? 14 : 10} fill={color} stroke={INK} strokeWidth={3} />
            <circle cx={b} cy={yy} r={front ? 10 : 14} fill={color2} stroke={INK} strokeWidth={3} />
          </g>
        );
      })}
    </g>
  );
};
