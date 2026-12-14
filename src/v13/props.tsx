import React from "react";
import { INK } from "../v07/props";
import { TRFlag } from "../characters/AtaturkCast";

// Props for V13 (Atatürk, 1881–1938). Every vehicle faces +x (bow / nose / oxen to the right); flip the group to go left.

// ── map of Turkey (equirectangular, x = (lon-25.5)*50+40, y = (42.5-lat)*62+oy)
export const geo13 = (lon: number, lat: number, oy = 700): [number, number] => [(lon - 25.5) * 50 + 40, (42.5 - lat) * 62 + oy];
const TR: [number, number][] = [
  [26.0, 41.75], [26.6, 41.95], [27.6, 42.0], [28.1, 41.6], [29.1, 41.25], [30.4, 41.18], [31.4, 41.3], [32.4, 41.75], [33.4, 42.0], [34.9, 42.05],
  [35.3, 41.7], [36.1, 41.65], [36.7, 41.3], [37.6, 41.08], [38.5, 40.95], [39.7, 41.02], [40.6, 41.3], [41.5, 41.55], [42.8, 41.55], [43.5, 41.1],
  [43.7, 40.1], [44.8, 39.7], [44.4, 39.0], [44.2, 38.3], [44.8, 37.2], [44.2, 37.1], [42.8, 37.35], [41.2, 37.1], [40.0, 36.85], [38.2, 36.9],
  [36.7, 36.85], [36.4, 36.2], [36.1, 35.85], [35.9, 36.3], [35.6, 36.6], [34.6, 36.8], [34.0, 36.3], [33.0, 36.1], [32.0, 36.5], [31.0, 36.85],
  [30.5, 36.45], [30.0, 36.25], [29.2, 36.65], [28.2, 36.75], [27.4, 37.0], [27.2, 37.6], [26.4, 38.25], [26.8, 38.7], [26.7, 39.5], [26.15, 39.95],
  [26.2, 40.3], [26.2, 40.6], [26.05, 40.75], [26.35, 41.2], [26.1, 41.4],
];
const pathOf = (pts: [number, number][], oy: number) => "M " + pts.map(([lo, la]) => geo13(lo, la, oy).map((v) => v.toFixed(1)).join(" ")).join(" L ") + " Z";
const box = (lo0: number, la0: number, lo1: number, la1: number): [number, number][] => [[lo0, la0], [lo1, la0], [lo1, la1], [lo0, la1]];
export const CITIES13: Record<string, [number, number]> = {
  istanbul: [28.98, 41.01], ankara: [32.85, 39.93], izmir: [27.14, 38.42], samsun: [36.33, 41.29], gallipoli: [26.4, 40.25], selanik: [22.95, 40.64],
};
// Sèvres (1920) zones, simplified: [colour, label, polygon]
const SEVRES: [string, string, [number, number][]][] = [
  ["#3a6ab8", "یونان", [...box(25.5, 40.45, 28.6, 42.2)]],
  ["#3a6ab8", "", [[26.3, 37.9], [28.8, 37.8], [28.9, 39.2], [26.6, 39.3]]],
  ["#3a9a5a", "ایتالیا", [[28.0, 36.3], [33.2, 36.0], [33.4, 38.3], [28.6, 37.9]]],
  ["#8a4ab0", "فرانسه", [[33.6, 36.0], [39.6, 36.6], [39.4, 38.3], [33.6, 38.3]]],
  ["#e08a2a", "ارمنستان", [[39.6, 39.0], [44.9, 38.8], [44.9, 41.8], [39.4, 41.4]]],
  ["#d8b83a", "کردستان", [[39.6, 36.7], [44.9, 37.0], [44.9, 38.8], [39.6, 39.0]]],
  ["#8a8a8a", "تنگه‌ها", [[26.0, 39.9], [29.9, 40.2], [29.9, 41.4], [28.6, 41.4], [28.6, 40.45], [26.0, 40.45]]],
];
export const TurkeyMap: React.FC<{ oy?: number; zones?: number; land?: string; sea?: string; t?: number; id?: string }> = ({ oy = 700, zones = 0, land = "#e6d6a8", sea = "#7aa8c0", id = "tr" }) => {
  const d = pathOf(TR, oy);
  return (
    <g>
      <rect x={-50} y={oy - 220} width={1180} height={700} fill={sea} />
      {/* neighbours, muted */}
      <path d={pathOf([[22.0, 42.6], [28.2, 42.6], [27.6, 42.0], [26.6, 41.95], [26.0, 41.75], [26.1, 41.4], [26.35, 41.2], [26.05, 40.75], [24.0, 40.8], [22.0, 40.4]], oy)} fill="#c8c0a0" opacity={0.6} />
      <path d={pathOf([[36.7, 36.85], [38.2, 36.9], [40.0, 36.85], [41.2, 37.1], [42.8, 37.35], [44.2, 37.1], [44.8, 37.2], [46, 36.5], [46, 34.5], [35.6, 34.5], [35.9, 35.8], [36.1, 35.85], [36.4, 36.2]], oy)} fill="#c8c0a0" opacity={0.6} />
      <path d={pathOf([[41.5, 41.55], [42.8, 41.55], [43.5, 41.1], [43.7, 40.1], [44.8, 39.7], [46, 39.6], [46, 42.6], [41.5, 42.6]], oy)} fill="#c8c0a0" opacity={0.6} />
      <defs><clipPath id={`${id}Clip`}><path d={d} /></clipPath></defs>
      <path d={d} fill={land} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {zones > 0 && (
        <g clipPath={`url(#${id}Clip)`}>
          {SEVRES.map(([c, , pts], i) => {
            const k = Math.min(1, Math.max(0, zones * SEVRES.length - i));
            return <path key={i} d={pathOf(pts, oy)} fill={c} opacity={0.72 * k} stroke="#fff" strokeWidth={3} strokeDasharray="10 8" />;
          })}
        </g>
      )}
      {/* the Sea of Marmara and the straits */}
      <ellipse cx={geo13(28.2, 40.72, oy)[0]} cy={geo13(28.2, 40.72, oy)[1]} rx={62} ry={20} fill={sea} stroke={INK} strokeWidth={3} />
      <path d={`M ${geo13(26.35, 40.05, oy).join(" ")} L ${geo13(26.9, 40.45, oy).join(" ")} M ${geo13(29.0, 40.95, oy).join(" ")} L ${geo13(29.1, 41.25, oy).join(" ")}`} stroke={sea} strokeWidth={8} />
      {zones > 0.95 && SEVRES.filter(([, l]) => l).map(([c, l, pts], i) => {
        const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length, cy = pts.reduce((s, p) => s + p[1], 0) / pts.length;
        const [x, y] = geo13(cx, cy, oy);
        return <text key={i} x={x} y={y + 10} textAnchor="middle" fontFamily="IRANSansX, Vazirmatn, sans-serif" fontWeight={900} fontSize={28} fill="#fff" stroke="#000" strokeWidth={6} paintOrder="stroke" opacity={Math.min(1, (zones - 0.95) * 20)}>{l}</text>;
      })}
    </g>
  );
};

// ── WWI battleship (dreadnought), bow +x. (x,y) = waterline centre. `flag` "uk" | "fr" | "none"; `fire` muzzle flash 0..1
export const Battleship: React.FC<{ x: number; y: number; s?: number; t?: number; fire?: number; smoke?: boolean; flag?: "uk" | "fr" | "none"; dark?: boolean }> = ({ x, y, s = 1, t = 0, fire = 0, smoke = true, flag = "uk", dark }) => {
  const hull = dark ? "#3a3e46" : "#6a7078", deck = dark ? "#4a4e56" : "#8a9098";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {smoke && Array.from({ length: 7 }, (_, i) => {
        const k = (t * 0.6 + i / 7) % 1;
        return <circle key={i} cx={-30 - k * 260} cy={-200 - k * 80} r={20 + k * 40} fill="#3a3634" opacity={0.45 * (1 - k)} />;
      })}
      {/* hull: long, low, a sharp straight bow at +x */}
      <path d="M -330 -40 L 320 -40 L 360 -46 L 330 20 L -300 20 L -330 -10 Z" fill={hull} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M -330 -14 L 340 -14" stroke="#000" strokeWidth={3} opacity={0.25} />
      {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={-280 + i * 42} cy={-26} r={4} fill="#1a1a1a" opacity={0.7} />)}
      {/* superstructure, two funnels, tripod mast */}
      <rect x={-110} y={-96} width={190} height={56} fill={deck} stroke={INK} strokeWidth={4} />
      <rect x={20} y={-130} width={60} height={34} fill={deck} stroke={INK} strokeWidth={4} />
      <path d="M 60 -130 L 50 -250 M 60 -130 L 74 -250 M 62 -250 V -290" stroke={INK} strokeWidth={5} />
      <rect x={44} y={-262} width={36} height={16} fill={deck} stroke={INK} strokeWidth={3} />
      <path d="M 62 -290 H 110" stroke={INK} strokeWidth={3} />
      {[-70, -10].map((fx) => <g key={fx}><path d={`M ${fx} -96 L ${fx + 4} -176 L ${fx + 40} -176 L ${fx + 44} -96 Z`} fill={dark ? "#2a2a2e" : "#4a4c52"} stroke={INK} strokeWidth={4} /><rect x={fx + 2} y={-178} width={40} height={10} fill="#1a1a1a" /></g>)}
      {/* turrets with long guns pointing forward / back */}
      {[[200, 1], [130, 1], [-200, -1], [-260, -1]].map(([tx, d]) => (
        <g key={tx}>
          <path d={`M ${tx - 36} -40 L ${tx - 30} -70 L ${tx + 30} -70 L ${tx + 36} -40 Z`} fill={deck} stroke={INK} strokeWidth={4} />
          <path d={`M ${tx + d * 20} -60 L ${tx + d * 120} -64 M ${tx + d * 20} -50 L ${tx + d * 120} -54`} stroke={INK} strokeWidth={7} strokeLinecap="round" />
          {fire > 0 && d > 0 && <circle cx={tx + 140} cy={-60} r={20 + 40 * fire} fill="#ffcc55" opacity={1 - fire} />}
        </g>
      ))}
      {flag !== "none" && (
        <g transform="translate(-320 -110)">
          <path d="M 0 0 V 70" stroke={INK} strokeWidth={4} />
          {flag === "uk" ? (
            <g><rect x={-60} y={0} width={60} height={36} fill="#012169" stroke={INK} strokeWidth={2} /><path d="M -60 0 L 0 36 M 0 0 L -60 36" stroke="#fff" strokeWidth={7} /><path d="M -60 0 L 0 36 M 0 0 L -60 36" stroke="#c8102e" strokeWidth={3} /><path d="M -30 0 V 36 M -60 18 H 0" stroke="#fff" strokeWidth={11} /><path d="M -30 0 V 36 M -60 18 H 0" stroke="#c8102e" strokeWidth={6} /></g>
          ) : (
            <g><rect x={-60} y={0} width={20} height={36} fill="#0055a4" /><rect x={-40} y={0} width={20} height={36} fill="#fff" /><rect x={-20} y={0} width={20} height={36} fill="#ef4135" /><rect x={-60} y={0} width={60} height={36} fill="none" stroke={INK} strokeWidth={2} /></g>
          )}
        </g>
      )}
      {/* bow wave */}
      <path d={`M 330 20 q 30 -10 50 8 q -30 4 -60 -2 Z`} fill="#fff" opacity={0.6} />
      <path d={`M -300 22 H 330`} stroke="#fff" strokeWidth={4} opacity={0.35} strokeDasharray={`${30 + 10 * Math.sin(t * 4)} 24`} />
    </g>
  );
};

// ── small coastal steamer (the «Bandırma», 1919), bow +x
export const Steamer: React.FC<{ x: number; y: number; s?: number; t?: number; name?: string }> = ({ x, y, s = 1, t = 0, name = "BANDIRMA" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 6 }, (_, i) => {
      const k = (t * 0.5 + i / 6) % 1;
      return <circle key={i} cx={-10 - k * 220} cy={-200 - k * 70} r={18 + k * 34} fill="#2a2624" opacity={0.5 * (1 - k)} />;
    })}
    <path d="M -230 -50 L 210 -50 L 250 -70 L 220 16 L -210 16 L -240 -20 Z" fill="#2a2a2e" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -236 -30 H 236" stroke="#c4161c" strokeWidth={6} />
    <text x={-20} y={-2} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={22} fill="#e8e0c8" letterSpacing={3}>{name}</text>
    <rect x={-120} y={-100} width={200} height={50} fill="#e8e0cc" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-106 + i * 30} y={-88} width={16} height={16} fill="#5a6a7a" />)}
    <rect x={-40} y={-200} width={40} height={100} fill="#1a1a1a" stroke={INK} strokeWidth={4} />
    <rect x={-40} y={-176} width={40} height={14} fill="#c4161c" />
    <path d="M 120 -50 V -220 M -180 -50 V -180 M -180 -180 L 120 -220" stroke={INK} strokeWidth={4} />
    <g transform="translate(-180 -180)"><TRFlag w={50} t={t} pole={false} /></g>
    <path d="M 210 16 q 30 -8 50 6 q -30 4 -50 -6 Z" fill="#fff" opacity={0.6} />
  </g>
);

// ── a rowing boat full of soldiers (landing), bow +x
export const LandingBoat: React.FC<{ x: number; y: number; s?: number; t?: number; n?: number }> = ({ x, y, s = 1, t = 0, n = 5 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: n }, (_, i) => (
      <g key={i} transform={`translate(${-110 + i * 52} ${-50 + Math.sin(t * 6 + i) * 2})`}>
        <rect x={-14} y={0} width={28} height={40} rx={8} fill="#9a8a5e" stroke={INK} strokeWidth={3} />
        <circle cx={0} cy={-10} r={13} fill="#efc8a8" stroke={INK} strokeWidth={3} />
        <path d="M -16 -16 C -14 -34 14 -34 16 -16 Z" fill="#8a7a52" stroke={INK} strokeWidth={3} />
        <path d="M 12 10 L 30 -56" stroke="#6a4628" strokeWidth={4} />
      </g>
    ))}
    <path d="M -160 -10 L 150 -10 L 190 -30 L 160 26 L -140 26 Z" fill="#7a5a3a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -150 2 H 170" stroke="#5a3e24" strokeWidth={3} />
    {[-80, 0, 80].map((ox) => <path key={ox} d={`M ${ox} 0 L ${ox - 40 + Math.sin(t * 6) * 16} 46`} stroke="#8a6a44" strokeWidth={6} strokeLinecap="round" />)}
  </g>
);

// ── ox cart (kağnı) of the War of Independence: a woman leads two oxen pulling a solid-wheeled cart of shells, oxen +x
export const OxCart: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => {
  const step = Math.sin(t * 5);
  const ox = (dx: number, c: string) => (
    <g transform={`translate(${dx} 0)`}>
      <path d={`M -70 -20 L -64 ${-2 + step * 4} M -30 -20 L -26 ${-2 - step * 4} M 40 -20 L 44 ${-2 + step * 4} M 70 -20 L 76 ${-2 - step * 4}`} stroke={c} strokeWidth={14} strokeLinecap="round" />
      <path d="M -90 -110 C -96 -60 -80 -24 -40 -20 L 80 -20 C 100 -30 104 -70 96 -110 C 60 -126 -40 -126 -90 -110 Z" fill={c} stroke={INK} strokeWidth={4} />
      <path d="M 90 -112 C 110 -120 130 -110 138 -90 C 144 -70 134 -56 118 -58 C 104 -60 96 -80 90 -96 Z" fill={c} stroke={INK} strokeWidth={4} />
      <path d="M 104 -114 C 100 -134 112 -142 122 -138 M 118 -116 C 126 -134 140 -136 146 -126" stroke="#e8e0cc" strokeWidth={6} fill="none" strokeLinecap="round" />
      <circle cx={126} cy={-92} r={4} fill={INK} />
      <path d="M -92 -100 C -110 -90 -114 -70 -108 -56" stroke={c} strokeWidth={6} fill="none" />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* the cart */}
      <path d="M -470 -150 L -190 -150 L -200 -80 L -460 -80 Z" fill="#9a6a3a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-450 + i * 46} -150 V -80`} stroke="#6a4626" strokeWidth={4} />)}
      {/* shells and crates on it */}
      {Array.from({ length: 7 }, (_, i) => <g key={i} transform={`translate(${-440 + i * 36} -150)`}><rect x={-12} y={-70} width={24} height={70} rx={4} fill="#b8904a" stroke={INK} strokeWidth={3} /><path d="M -12 -70 Q 0 -100 12 -70 Z" fill="#8a8a8a" stroke={INK} strokeWidth={3} /></g>)}
      <rect x={-300} y={-196} width={90} height={46} fill="#7a5a34" stroke={INK} strokeWidth={4} />
      <path d="M -190 -110 L -100 -100" stroke="#6a4626" strokeWidth={10} />
      {/* two solid wooden wheels */}
      {[-410, -250].map((wx) => (
        <g key={wx} transform={`translate(${wx} -46)`}>
          <circle r={50} fill="#8a5a2e" stroke={INK} strokeWidth={6} />
          <g transform={`rotate(${t * 140})`}><path d="M -46 -10 H 46 M -46 10 H 46" stroke="#5a3a1e" strokeWidth={4} /><circle r={12} fill="#5a3a1e" /></g>
        </g>
      ))}
      {ox(0, "#8a6a4a")}
      {ox(60, "#6a5038")}
      <path d="M -100 -100 L 220 -100" stroke="#5a3a1e" strokeWidth={8} />
    </g>
  );
};

// ── Thessaloniki's White Tower and the harbour front, 1880s
export const Salonika: React.FC<{ y: number; t?: number }> = ({ y, t = 0 }) => (
  <g>
    {/* hills of the upper town with houses and minarets */}
    <path d={`M -40 ${y - 300} Q 200 ${y - 420} 520 ${y - 380} Q 820 ${y - 440} 1120 ${y - 330} V ${y} H -40 Z`} fill="#c8b48a" />
    {Array.from({ length: 22 }, (_, i) => {
      const hx = -20 + i * 52, hy = y - 300 + ((i * 37) % 80) - (i > 5 && i < 16 ? 50 : 0);
      return <g key={i}><rect x={hx} y={hy} width={46} height={40} fill={["#e8dcc4", "#d8a878", "#f0e6d0", "#c89a6a"][i % 4]} stroke={INK} strokeWidth={2} /><path d={`M ${hx - 4} ${hy} L ${hx + 23} ${hy - 16} L ${hx + 50} ${hy} Z`} fill="#b04a2a" stroke={INK} strokeWidth={2} /></g>;
    })}
    {[180, 640, 900].map((mx) => <g key={mx}><rect x={mx - 8} y={y - 470} width={16} height={130} fill="#f0e8d8" stroke={INK} strokeWidth={3} /><path d={`M ${mx - 10} ${y - 470} L ${mx} ${y - 510} L ${mx + 10} ${y - 470} Z`} fill="#7a8a9a" stroke={INK} strokeWidth={3} /><rect x={mx - 13} y={y - 430} width={26} height={8} fill="#d8d0c0" stroke={INK} strokeWidth={2} /></g>)}
    <path d={`M 560 ${y - 350} q 60 -70 120 0 Z`} fill="#8a9aaa" stroke={INK} strokeWidth={3} />
    {/* the White Tower */}
    <g transform={`translate(330 ${y - 60})`}>
      <rect x={-80} y={-300} width={160} height={300} fill="#ece6d8" stroke={INK} strokeWidth={5} />
      <path d="M -80 -300 Q 0 -310 80 -300" fill="none" stroke={INK} strokeWidth={3} />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-80 + i * 20} y={-322} width={12} height={22} fill="#ece6d8" stroke={INK} strokeWidth={3} />)}
      <rect x={-40} y={-380} width={80} height={60} fill="#e2dccc" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 4 }, (_, i) => <rect key={i} x={-40 + i * 22} y={-396} width={12} height={16} fill="#e2dccc" stroke={INK} strokeWidth={3} />)}
      {[-240, -170, -100].map((wy) => <rect key={wy} x={-8} y={wy} width={16} height={26} rx={8} fill="#3a3430" />)}
      <path d="M -80 -150 H 80" stroke="#000" strokeWidth={2} opacity={0.12} />
    </g>
    {/* quay */}
    <rect x={-40} y={y - 60} width={1160} height={60} fill="#b8a888" stroke={INK} strokeWidth={4} />
    {/* sea with a sailing caique, bow +x */}
    <rect x={-40} y={y} width={1160} height={500} fill="#5a8ab0" />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${(i * 130 + t * 20) % 1160 - 40} ${y + 30 + (i % 4) * 40} h 60`} stroke="#fff" strokeWidth={4} opacity={0.4} />)}
    <g transform={`translate(${760 + Math.sin(t) * 6} ${y + 120})`}>
      <path d="M -110 -20 L 100 -20 L 130 -44 L 110 20 L -90 20 Z" fill="#8a5a34" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 0 -20 V -230" stroke={INK} strokeWidth={5} />
      <path d="M 4 -224 L 100 -40 L 4 -40 Z" fill="#f4ecd8" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M -4 -200 L -90 -44 L -4 -44 Z" fill="#e8dcc0" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    </g>
  </g>
);

// ── Istanbul skyline from the water: Hagia Sophia, the Blue Mosque, Galata Tower; `occupied` darkens it
export const Istanbul: React.FC<{ y: number; c?: string; dusk?: boolean }> = ({ y, c = "#8a7e94", dusk }) => {
  const mos = (cx: number, s: number, mins: number, col: string) => (
    <g transform={`translate(${cx} ${y}) scale(${s})`}>
      <rect x={-200} y={-150} width={400} height={150} fill={col} stroke={INK} strokeWidth={4} />
      <path d="M -150 -150 Q 0 -340 150 -150 Z" fill={col} stroke={INK} strokeWidth={4} />
      <path d="M -220 -110 Q -160 -210 -100 -110 Z M 100 -110 Q 160 -210 220 -110 Z" fill={col} stroke={INK} strokeWidth={4} />
      <path d="M -6 -250 V -290 M -14 -276 H 14" stroke={INK} strokeWidth={4} />
      {Array.from({ length: mins }, (_, i) => {
        const mx = mins === 4 ? [-250, -210, 210, 250][i] : [-300, -250, -200, 200, 250, 300][i];
        return <g key={i}><rect x={mx - 9} y={-360} width={18} height={360} fill={col} stroke={INK} strokeWidth={3} /><path d={`M ${mx - 11} -360 L ${mx} -420 L ${mx + 11} -360 Z`} fill={col} stroke={INK} strokeWidth={3} /><rect x={mx - 14} y={-280} width={28} height={8} fill={col} stroke={INK} strokeWidth={2} /></g>;
      })}
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-170 + i * 62} y={-110} width={16} height={36} rx={8} fill={dusk ? "#ffd27a" : "#3a3440"} opacity={dusk ? 0.8 : 0.6} />)}
    </g>
  );
  return (
    <g>
      <path d={`M -40 ${y} V ${y - 140} Q 300 ${y - 200} 600 ${y - 160} Q 900 ${y - 210} 1120 ${y - 150} V ${y} Z`} fill={c} opacity={0.6} />
      {mos(250, 0.62, 4, c)}
      {mos(720, 0.55, 6, c)}
      {/* Galata Tower */}
      <g transform={`translate(1000 ${y})`}><rect x={-34} y={-300} width={68} height={300} fill={c} stroke={INK} strokeWidth={4} /><path d="M -44 -300 L 0 -380 L 44 -300 Z" fill={c} stroke={INK} strokeWidth={4} /></g>
    </g>
  );
};

// ── Dolmabahçe Palace on the Bosphorus: a long white façade, the central gate, rows of tall windows
export const Dolmabahce: React.FC<{ x: number; y: number; s?: number; dim?: number; flag?: number; t?: number }> = ({ x, y, s = 1, dim = 0, flag = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-560} y={-260} width={1120} height={260} fill="#f2ede2" stroke={INK} strokeWidth={5} />
    <rect x={-560} y={-284} width={1120} height={24} fill="#e2dccc" stroke={INK} strokeWidth={4} />
    <rect x={-140} y={-360} width={280} height={100} fill="#f2ede2" stroke={INK} strokeWidth={5} />
    <path d="M -150 -360 L 0 -420 L 150 -360 Z" fill="#e2dccc" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 2 }, (_, r) => Array.from({ length: 18 }, (_, i) => <rect key={`${r}-${i}`} x={-530 + i * 60} y={-240 + r * 118} width={28} height={74} rx={12} fill="#5a6a7a" stroke={INK} strokeWidth={2} />))}
    {Array.from({ length: 18 }, (_, i) => <rect key={i} x={-540 + i * 60} y={-260} width={8} height={260} fill="#e2dccc" />)}
    <rect x={-50} y={-110} width={100} height={110} rx={40} fill="#3a3440" stroke={INK} strokeWidth={4} />
    <rect x={-560} y={0} width={1120} height={24} fill="#c8c0b0" stroke={INK} strokeWidth={4} />
    {flag > 0 && <g transform={`translate(0 ${-420 + 0})`}><path d="M 0 0 V -160" stroke={INK} strokeWidth={5} /><g transform={`translate(0 ${-160 + (1 - flag) * 70})`}><TRFlag w={120} t={t} pole={false} /></g></g>}
    {dim > 0 && <rect x={-560} y={-440} width={1120} height={464} fill="#1a1a2a" opacity={dim} />}
  </g>
);

// ── the first Grand National Assembly building, Ankara (1920): two storeys of dressed stone, arched windows, a flag
export const Assembly: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-380} y={-340} width={760} height={340} fill="#d8b890" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M -380 ${-320 + i * 28} H 380`} stroke="#000" strokeWidth={1.5} opacity={0.1} />)}
    <rect x={-380} y={-180} width={760} height={16} fill="#c8a478" stroke={INK} strokeWidth={3} />
    <path d="M -400 -340 L 0 -420 L 400 -340 Z" fill="#b8503a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {[-1, 0].map((r) => Array.from({ length: 9 }, (_, i) => <path key={`${r}${i}`} d={`M ${-340 + i * 80} ${r ? -200 : -40} v -80 a 22 22 0 0 1 44 0 v 80 Z`} fill="#4a5a6a" stroke={INK} strokeWidth={3} />))}
    <rect x={-70} y={-150} width={140} height={150} fill="#c8a478" stroke={INK} strokeWidth={4} />
    <path d="M -50 0 V -100 a 50 50 0 0 1 100 0 V 0 Z" fill="#5a3a24" stroke={INK} strokeWidth={4} />
    <g transform="translate(0 -420)"><path d="M 0 0 V -140" stroke={INK} strokeWidth={5} /><g transform="translate(0 -140)"><TRFlag w={130} t={t} pole={false} /></g></g>
  </g>
);

// ── a 1930s pocket watch with its chain; `dent` shows the shrapnel hit (cracked glass, a fragment stuck in the case)
export const PocketWatch: React.FC<{ x: number; y: number; s?: number; dent?: number; h?: number; m?: number; rot?: number }> = ({ x, y, s = 1, dent = 0, h = 10, m = 10, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M 0 -160 C 60 -240 140 -230 200 -300" stroke="#c8a040" strokeWidth={8} fill="none" strokeDasharray="14 6" />
    <rect x={-18} y={-176} width={36} height={30} rx={6} fill="#d8b048" stroke={INK} strokeWidth={4} />
    <circle cx={0} cy={-186} r={14} fill="none" stroke="#d8b048" strokeWidth={7} />
    <circle r={150} fill="#d8b048" stroke={INK} strokeWidth={6} />
    <circle r={128} fill="#f6f0e0" stroke="#a88030" strokeWidth={6} />
    {Array.from({ length: 12 }, (_, i) => <text key={i} x={Math.sin((i + 1) * Math.PI / 6) * 100} y={-Math.cos((i + 1) * Math.PI / 6) * 100 + 9} textAnchor="middle" fontFamily="Georgia, serif" fontSize={24} fill={INK}>{["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"][i]}</text>)}
    <path d={`M 0 0 V -56`} stroke={INK} strokeWidth={8} strokeLinecap="round" transform={`rotate(${(h % 12) * 30 + m * 0.5})`} />
    <path d={`M 0 0 V -86`} stroke={INK} strokeWidth={5} strokeLinecap="round" transform={`rotate(${m * 6})`} />
    <circle r={8} fill={INK} />
    {dent > 0 && (
      <g opacity={dent}>
        <path d="M 40 40 L 120 10 M 40 40 L 100 100 M 40 40 L 10 120 M 40 40 L -40 80 M 40 40 L 30 -40 M 80 24 L 96 60" stroke="#3a3430" strokeWidth={3} fill="none" />
        <circle cx={40} cy={40} r={22} fill="#8a8a8e" stroke={INK} strokeWidth={3} />
        <path d="M 28 30 L 52 34 L 46 54 L 30 50 Z" fill="#4a4a4e" />
        <circle cx={40} cy={40} r={40} fill="none" stroke="#a88030" strokeWidth={4} opacity={0.6} />
      </g>
    )}
    <path d="M -90 -80 A 120 120 0 0 1 -20 -118" stroke="#fff" strokeWidth={8} opacity={0.5} fill="none" strokeLinecap="round" />
  </g>
);

// ── a wall clock in a carved case (Dolmabahçe), hands at h:m; `pend` swing 0..1
export const WallClock: React.FC<{ x: number; y: number; s?: number; h: number; m: number; pend?: number; t?: number }> = ({ x, y, s = 1, h, m, pend = 0, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -140 -200 C -140 -300 140 -300 140 -200 L 140 360 L -140 360 Z" fill="#6a3e22" stroke={INK} strokeWidth={6} />
    <path d="M -120 -190 C -120 -270 120 -270 120 -190" fill="none" stroke="#c8a040" strokeWidth={5} />
    <circle cx={0} cy={-120} r={110} fill="#c8a040" stroke={INK} strokeWidth={5} />
    <circle cx={0} cy={-120} r={94} fill="#f6f0e0" stroke={INK} strokeWidth={3} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M 0 ${-120 - 86} V ${-120 - (i % 3 ? 74 : 66)}`} stroke={INK} strokeWidth={i % 3 ? 3 : 6} transform={`rotate(${i * 30} 0 -120)`} />)}
    <path d="M 0 -120 V -168" stroke={INK} strokeWidth={8} strokeLinecap="round" transform={`rotate(${(h % 12) * 30 + m * 0.5} 0 -120)`} />
    <path d="M 0 -120 V -194" stroke={INK} strokeWidth={5} strokeLinecap="round" transform={`rotate(${m * 6} 0 -120)`} />
    <circle cx={0} cy={-120} r={8} fill="#c4161c" stroke={INK} strokeWidth={2} />
    <rect x={-90} y={20} width={180} height={300} rx={10} fill="#2a1a10" stroke={INK} strokeWidth={4} />
    <g transform={`rotate(${Math.sin(t * 4) * 14 * pend} 0 30)`}><path d="M 0 30 V 250" stroke="#c8a040" strokeWidth={5} /><circle cx={0} cy={260} r={34} fill="#d8b048" stroke={INK} strokeWidth={4} /></g>
    <rect x={-90} y={20} width={180} height={300} rx={10} fill="#fff" opacity={0.06} />
  </g>
);

// ── a portable school blackboard on an easel; children render on it (local coords: top-left 0,0, w x h)
export const Blackboard: React.FC<{ x: number; y: number; w: number; h: number; easel?: boolean; children?: React.ReactNode }> = ({ x, y, w, h, easel = true, children }) => (
  <g transform={`translate(${x} ${y})`}>
    {easel && <path d={`M ${w * 0.2} ${h} L ${w * 0.1} ${h + 260} M ${w * 0.8} ${h} L ${w * 0.9} ${h + 260} M ${w * 0.5} ${h - 40} L ${w * 0.5} ${h + 240}`} stroke="#6a4626" strokeWidth={14} strokeLinecap="round" />}
    <rect x={-16} y={-16} width={w + 32} height={h + 32} rx={6} fill="#8a5a30" stroke={INK} strokeWidth={5} />
    <rect x={0} y={0} width={w} height={h} fill="#26382e" stroke={INK} strokeWidth={3} />
    <rect x={0} y={0} width={w} height={h} fill="#fff" opacity={0.04} />
    {children}
    <rect x={w * 0.1} y={h + 16} width={w * 0.8} height={12} fill="#6a4626" />
  </g>
);

// ── a 1930s wooden ballot box with the slot
export const BallotBox: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -130 -200 L 130 -200 L 150 -180 L 150 0 L -110 0 L -130 -20 Z" fill="#8a5a30" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -130 -200 L -110 -180 L 150 -180 M -110 -180 V 0" fill="none" stroke={INK} strokeWidth={4} />
    <rect x={-40} y={-196} width={100} height={10} rx={4} fill="#1a1a1a" />
    <g transform="translate(20 -100)"><circle r={36} fill="#e30a17" stroke={INK} strokeWidth={3} /><circle cx={-6} r={16} fill="#fff" /><circle cx={-2} r={13} fill="#e30a17" /><circle cx={14} r={5} fill="#fff" /></g>
  </g>
);

// ── the civil-registry ledger (Soyadı Kanunu, 1934), open
export const Ledger: React.FC<{ x: number; y: number; s?: number; names?: string[]; k?: number }> = ({ x, y, s = 1, names = [], k = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -380 -240 L 0 -220 L 380 -240 L 380 240 L 0 260 L -380 240 Z" fill="#5a2a1a" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -360 -224 L -4 -206 L -4 246 L -360 228 Z M 4 -206 L 360 -224 L 360 228 L 4 246 Z" fill="#f2ead2" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M -340 ${-170 + i * 40} L -24 ${-160 + i * 40} M 24 ${-160 + i * 40} L 340 ${-170 + i * 40}`} stroke="#a89878" strokeWidth={2} />)}
    <path d="M -200 -210 V 236 M 160 -210 V 236" stroke="#c49a8a" strokeWidth={2} />
    {names.map((n, i) => {
      const o = Math.min(1, Math.max(0, k * names.length - i));
      return <text key={i} x={i % 2 ? 190 : -170} y={-130 + Math.floor(i / 2) * 80} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontWeight={700} fontSize={34} fill="#1a2a5a" opacity={o}>{n}</text>;
    })}
  </g>
);

// ── scaffolding + a crane (building the new capital)
export const Crane: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -20 0 L -20 -560 M 20 0 L 20 -560" stroke="#c89a2a" strokeWidth={8} />
    {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M -20 ${-i * 40} L 20 ${-i * 40 - 40}`} stroke="#c89a2a" strokeWidth={5} />)}
    <path d="M -160 -560 H 360" stroke="#c89a2a" strokeWidth={12} />
    <path d="M 0 -640 L -160 -560 M 0 -640 L 360 -560 M 0 -640 V -560" stroke={INK} strokeWidth={3} />
    <rect x={-200} y={-590} width={60} height={50} fill="#5a5a5a" stroke={INK} strokeWidth={3} />
    <g transform={`translate(${200 + Math.sin(t) * 60} 0)`}><path d={`M 0 -560 V ${-300 + Math.sin(t * 1.3) * 40}`} stroke={INK} strokeWidth={3} /><rect x={-50} y={-300 + Math.sin(t * 1.3) * 40} width={100} height={40} fill="#b8503a" stroke={INK} strokeWidth={3} /></g>
  </g>
);
export const Scaffold: React.FC<{ x: number; y: number; w: number; h: number; k?: number }> = ({ x, y, w, h, k = 1 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={0} y={-h * k} width={w} height={h * k} fill="#d8c0a0" stroke={INK} strokeWidth={4} />
    {Array.from({ length: Math.floor((h * k) / 70) }, (_, r) => Array.from({ length: Math.floor(w / 70) }, (_, c) => <rect key={`${r}${c}`} x={20 + c * 70} y={-h * k + 20 + r * 70} width={30} height={40} fill="#5a6a7a" />))}
    {Array.from({ length: Math.floor(w / 80) + 1 }, (_, i) => <path key={i} d={`M ${i * 80} 0 V ${-h - 30}`} stroke="#8a6a44" strokeWidth={5} />)}
    {Array.from({ length: Math.floor(h / 80) + 1 }, (_, i) => <path key={i} d={`M -10 ${-i * 80} H ${w + 10}`} stroke="#8a6a44" strokeWidth={5} />)}
  </g>
);
