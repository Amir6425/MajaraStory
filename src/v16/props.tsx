import React from "react";
import { FONT_NUM } from "../fonts";

// Props for V16 (Anwar Sadat, 1942–1981). Every prop is drawn around (x, y) = the point where it stands on the ground,
// scaled by s. Vehicles and aircraft face +x (they drive / fly nose first to the right).
const INK = "#1d1512";
const T: React.FC<{ x: number; y: number; s: number; fill?: string; children: React.ReactNode; anchor?: "middle" | "start" | "end"; o?: number }> = ({ x, y, s, fill = INK, children, anchor = "middle", o = 1 }) => (
  <text x={x} y={y} fontFamily={FONT_NUM} fontSize={s} fill={fill} textAnchor={anchor} direction="rtl" opacity={o}>{children}</text>
);

// ── flags ────────────────────────────────────────────────────────────────────────────────────────────────────────
const wave = (w: number, t: number) => (x: number) => Math.sin(t * 3 + x / 60) * (x / w) * 10;
const cloth = (w: number, h: number, t: number) => {
  const wv = wave(w, t);
  return `M 0 0 C ${w * 0.33} ${wv(w * 0.33)} ${w * 0.66} ${wv(w * 0.66)} ${w} ${wv(w)} L ${w} ${h + wv(w)} C ${w * 0.66} ${h + wv(w * 0.66)} ${w * 0.33} ${h + wv(w * 0.33)} 0 ${h} Z`;
};
// Egypt 1972–84: red / white / black, the gold Hawk of Quraish in the middle
export const EgyptFlag: React.FC<{ x: number; y: number; w: number; t?: number; pole?: boolean; uar?: boolean }> = ({ x, y, w, t = 0, pole = true, uar }) => {
  const h = w * 0.66, wv = wave(w, t), id = `egf${Math.round(x)}_${Math.round(y)}`;
  return (
    <g transform={`translate(${x} ${y})`}>
      {pole && <path d={`M -10 -16 V ${h * 2.4}`} stroke="#4a3a2a" strokeWidth={12} strokeLinecap="round" />}
      {pole && <circle cx={-10} cy={-20} r={9} fill="#d4af37" stroke={INK} strokeWidth={2} />}
      <defs><clipPath id={id}><path d={cloth(w, h, t)} /></clipPath></defs>
      <g clipPath={`url(#${id})`}>
        <rect x={-10} y={-20} width={w + 20} height={h / 3 + 20} fill="#ce1126" />
        <rect x={-10} y={h / 3} width={w + 20} height={h / 3} fill="#fff" />
        <rect x={-10} y={(2 * h) / 3} width={w + 20} height={h / 3 + 30} fill="#111" />
        {uar ? [-1, 1].map((k) => <polygon key={k} transform={`translate(${w / 2 + k * w * 0.16} ${h / 2 + wv(w / 2) * 0.6}) scale(${w / 300})`} points="0,-20 5.9,-8.1 19,-6.2 9.5,3.1 11.8,16.2 0,10 -11.8,16.2 -9.5,3.1 -19,-6.2 -5.9,-8.1" fill="#2a8a3a" />) : <g transform={`translate(${w / 2} ${h / 2 + wv(w / 2) * 0.6}) scale(${w / 260})`}>
          <path d="M 0 -26 C 8 -26 12 -18 10 -12 L 30 -18 L 22 -6 L 34 -2 L 18 4 L 12 22 L 0 28 L -12 22 L -18 4 L -34 -2 L -22 -6 L -30 -18 L -10 -12 C -12 -18 -8 -26 0 -26 Z" fill="#c09a30" stroke="#7a5a10" strokeWidth={2} />
          <rect x={-8} y={0} width={16} height={14} fill="#fff" stroke="#7a5a10" strokeWidth={1.5} />
        </g>}
      </g>
      <path d={cloth(w, h, t)} fill="none" stroke={INK} strokeWidth={4} />
    </g>
  );
};
// Kingdom of Egypt (until 1953): green, white crescent and three stars
export const KingdomFlag: React.FC<{ x: number; y: number; w: number; t?: number; pole?: boolean }> = ({ x, y, w, t = 0, pole = true }) => {
  const h = w * 0.66, wv = wave(w, t);
  return (
    <g transform={`translate(${x} ${y})`}>
      {pole && <path d={`M -10 -16 V ${h * 2.4}`} stroke="#4a3a2a" strokeWidth={12} strokeLinecap="round" />}
      <path d={cloth(w, h, t)} fill="#2a8a3a" stroke={INK} strokeWidth={4} />
      <g transform={`translate(${w * 0.42} ${h / 2 + wv(w * 0.42) * 0.6})`}>
        <circle r={h * 0.28} fill="#fff" /><circle cx={h * 0.08} r={h * 0.24} fill="#2a8a3a" />
        {[-1, 0, 1].map((i) => <circle key={i} cx={h * 0.2} cy={i * h * 0.14} r={h * 0.04} fill="#fff" />)}
      </g>
    </g>
  );
};
// Israel: white, two blue stripes, the blue Star of David
export const IsraelFlag: React.FC<{ x: number; y: number; w: number; t?: number; pole?: boolean }> = ({ x, y, w, t = 0, pole = true }) => {
  const h = w * 0.72, wv = wave(w, t), id = `ilf${Math.round(x)}_${Math.round(y)}`;
  const r = h * 0.2;
  const tri = (a: number) => Array.from({ length: 3 }, (_, i) => { const q = a + (i * 2 * Math.PI) / 3; return `${Math.cos(q) * r},${Math.sin(q) * r}`; }).join(" ");
  return (
    <g transform={`translate(${x} ${y})`}>
      {pole && <path d={`M -10 -16 V ${h * 2.4}`} stroke="#5a5a5a" strokeWidth={12} strokeLinecap="round" />}
      <defs><clipPath id={id}><path d={cloth(w, h, t)} /></clipPath></defs>
      <g clipPath={`url(#${id})`}>
        <rect x={-10} y={-20} width={w + 20} height={h + 40} fill="#fff" />
        <rect x={-10} y={h * 0.1} width={w + 20} height={h * 0.15} fill="#0038b8" />
        <rect x={-10} y={h * 0.75} width={w + 20} height={h * 0.15} fill="#0038b8" />
        <g transform={`translate(${w / 2} ${h / 2 + wv(w / 2) * 0.6})`} fill="none" stroke="#0038b8" strokeWidth={w * 0.022}>
          <polygon points={tri(-Math.PI / 2)} /><polygon points={tri(Math.PI / 2)} />
        </g>
      </g>
      <path d={cloth(w, h, t)} fill="none" stroke={INK} strokeWidth={4} />
    </g>
  );
};

// ── Egypt: the pyramids of Giza with the Sphinx; Cairo skyline ────────────────────────────────────────────────────
export const Pyramids: React.FC<{ x: number; y: number; s?: number; dusk?: boolean; sphinx?: boolean }> = ({ x, y, s = 1, dusk, sphinx = true }) => {
  const lit = dusk ? "#d89a5a" : "#e2c48a", shade = dusk ? "#9a6440" : "#b8945a";
  const P = ({ cx, w, h }: { cx: number; w: number; h: number }) => (
    <g>
      <path d={`M ${cx - w / 2} 0 L ${cx} ${-h} L ${cx + w * 0.12} 0 Z`} fill={lit} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M ${cx} ${-h} L ${cx + w / 2} 0 L ${cx + w * 0.12} 0 Z`} fill={shade} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {Array.from({ length: Math.floor(h / 26) }, (_, i) => { const yy = -i * 26 - 13, f = 1 - (i * 26 + 13) / h; return <path key={i} d={`M ${cx - (w / 2) * f} ${yy} L ${cx + (w / 2) * f} ${yy}`} stroke={INK} strokeWidth={1.5} opacity={0.18} />; })}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <P cx={-250} w={360} h={230} />
      <P cx={180} w={440} h={290} />
      <P cx={-20} w={560} h={360} />
      {/* Khafre's limestone cap */}
      <path d="M 166 -290 L 180 -290 L 202 -262 L 150 -262 Z" fill="#f0e2c0" opacity={0.9} />
      {sphinx && (
        <g transform="translate(330 0)">
          <path d="M -20 0 L -20 -40 C -20 -60 0 -70 20 -64 L 30 -90 C 34 -110 60 -114 70 -96 L 76 -70 L 70 -50 L 150 -46 C 170 -46 180 -30 180 0 Z" fill={lit} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 26 -88 L 20 -60 M 76 -88 L 82 -62" stroke={INK} strokeWidth={3} />
          <path d="M -30 0 L 40 0 L 40 -12 L -30 -12 Z" fill={shade} stroke={INK} strokeWidth={3} />
        </g>
      )}
    </g>
  );
};
export const Palm: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 0 C 6 -80 -6 -160 10 -240" stroke="#7a5a3a" strokeWidth={18} fill="none" strokeLinecap="round" />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d="M 0 0 l 0 -12" transform={`translate(${(i % 2) * 4} ${-i * 26})`} stroke="#5a3e24" strokeWidth={18} opacity={0.35} />)}
    <g transform={`translate(10 -240) rotate(${Math.sin(t * 1.5) * 3})`}>
      {[-150, -110, -70, -30, 10, 50].map((a, i) => <path key={i} d="M 0 0 Q 50 -30 110 10" transform={`rotate(${a + 60})`} stroke="#3a7a3a" strokeWidth={16} fill="none" strokeLinecap="round" />)}
    </g>
  </g>
);
// Cairo: domes and minarets of the old city, the Cairo Tower (1961, a lattice tube)
export const Cairo: React.FC<{ y: number; c?: string; tower?: boolean; lit?: number }> = ({ y, c = "#6a5a68", tower = true, lit = 0 }) => (
  <g>
    <path d={`M -50 ${y} L -50 ${y - 120} L 60 ${y - 120} L 60 ${y - 170} L 150 ${y - 170} L 150 ${y - 110} L 260 ${y - 110} L 260 ${y - 190} L 360 ${y - 190} L 360 ${y - 130} L 480 ${y - 130} L 480 ${y - 160} L 600 ${y - 160} L 600 ${y - 120} L 720 ${y - 120} L 720 ${y - 200} L 820 ${y - 200} L 820 ${y - 140} L 940 ${y - 140} L 940 ${y - 170} L 1130 ${y - 170} L 1130 ${y} Z`} fill={c} />
    {[[200, 190, 70], [660, 170, 90]].map(([cx, hy, r], i) => <path key={i} d={`M ${cx - r} ${y - hy} C ${cx - r} ${y - hy - r * 1.3} ${cx + r} ${y - hy - r * 1.3} ${cx + r} ${y - hy} Z`} fill={c} />)}
    {[[120, 360], [290, 300], [560, 330], [760, 380], [1000, 320]].map(([mx, mh], i) => (
      <g key={i} fill={c}><rect x={mx - 9} y={y - mh} width={18} height={mh} /><rect x={mx - 15} y={y - mh * 0.7} width={30} height={10} /><path d={`M ${mx - 10} ${y - mh} L ${mx} ${y - mh - 40} L ${mx + 10} ${y - mh} Z`} /></g>
    ))}
    {tower && (
      <g fill={c}>
        <path d={`M 880 ${y - 140} L 892 ${y - 560} L 928 ${y - 560} L 940 ${y - 140} Z`} />
        <path d={`M 876 ${y - 560} L 944 ${y - 560} L 950 ${y - 600} L 870 ${y - 600} Z`} />
        <rect x={906} y={y - 660} width={8} height={60} />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${884 + i * 0.4} ${y - 170 - i * 32} L ${936 - i * 0.4} ${y - 190 - i * 32}`} stroke="#fff" strokeWidth={2} opacity={0.12} />)}
      </g>
    )}
    {lit > 0 && Array.from({ length: 30 }, (_, i) => <rect key={i} x={(i * 97) % 1080} y={y - 40 - ((i * 53) % 110)} width={10} height={14} fill="#ffd27a" opacity={lit * (0.5 + (i % 3) * 0.2)} />)}
  </g>
);
// a 1970s mosque (Al-Rifa'i, Cairo): stone facade, big dome, two minarets
export const RifaiMosque: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-300} y={-300} width={600} height={300} fill="#d8c6a0" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 4 }, (_, i) => <path key={i} d={`M ${-240 + i * 140} 0 V -180 Q ${-200 + i * 140} -250 ${-160 + i * 140} -180 V 0 Z`} fill="#8a6a46" stroke={INK} strokeWidth={4} />)}
    <path d="M -300 -300 H 300" stroke="#a88a5e" strokeWidth={12} />
    {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${-290 + i * 44} -312 l 12 -20 l 12 20 Z`} fill="#c8b48a" stroke={INK} strokeWidth={2} />)}
    <rect x={-130} y={-430} width={260} height={130} fill="#d8c6a0" stroke={INK} strokeWidth={5} />
    <path d="M -140 -430 C -140 -600 140 -600 140 -430 Z" fill="#c8b48a" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${-120 + i * 40} -434 Q ${-90 + i * 30} -520 0 -566`} stroke="#a88a5e" strokeWidth={3} fill="none" />)}
    <path d="M 0 -570 V -620 M -10 -606 Q 0 -630 10 -606" stroke="#c9a030" strokeWidth={5} fill="none" />
    {[-260, 260].map((mx) => (
      <g key={mx}>
        <rect x={mx - 20} y={-560} width={40} height={260} fill="#d8c6a0" stroke={INK} strokeWidth={4} />
        <rect x={mx - 30} y={-480} width={60} height={14} fill="#c8b48a" stroke={INK} strokeWidth={3} />
        <rect x={mx - 15} y={-660} width={30} height={100} fill="#d8c6a0" stroke={INK} strokeWidth={4} />
        <rect x={mx - 24} y={-600} width={48} height={12} fill="#c8b48a" stroke={INK} strokeWidth={3} />
        <path d={`M ${mx - 15} -660 Q ${mx} -710 ${mx + 15} -660 Z`} fill="#c8b48a" stroke={INK} strokeWidth={3} />
      </g>
    ))}
  </g>
);

// ── 1942: the German spies' radio, prison bars ────────────────────────────────────────────────────────────────────
export const SpyRadio: React.FC<{ x: number; y: number; s?: number; t?: number; on?: number }> = ({ x, y, s = 1, t = 0, on = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-150} width={300} height={150} rx={10} fill="#4a3a2a" stroke={INK} strokeWidth={5} />
    <rect x={-136} y={-136} width={272} height={70} rx={6} fill="#2a2420" stroke={INK} strokeWidth={3} />
    {[-90, -30, 30, 90].map((dx, i) => <g key={i}><circle cx={dx} cy={-36} r={18} fill="#1a1612" stroke="#8a7a5a" strokeWidth={3} /><path d={`M ${dx} -36 l ${Math.cos(i + t) * 12} ${Math.sin(i + t) * 12}`} stroke="#d8c8a0" strokeWidth={3} /></g>)}
    <rect x={-120} y={-120} width={150} height={36} fill="#c8b070" opacity={0.5 + 0.5 * on} stroke={INK} strokeWidth={2} />
    <path d={`M -116 -102 ${Array.from({ length: 14 }, (_, i) => `L ${-116 + i * 10} ${-102 + Math.sin(t * 20 + i) * 10 * on}`).join(" ")}`} stroke="#3a2a10" strokeWidth={2.5} fill="none" />
    <circle cx={80} cy={-102} r={10} fill={on > 0.5 && Math.floor(t * 4) % 2 ? "#ff3a2a" : "#5a1a14"} stroke={INK} strokeWidth={2} />
    {/* headphones and the Morse key */}
    <path d="M 160 -40 C 160 -110 240 -110 240 -40" stroke="#1a1a1a" strokeWidth={8} fill="none" />
    <rect x={150} y={-50} width={20} height={34} rx={6} fill="#2a2a2a" /><rect x={230} y={-50} width={20} height={34} rx={6} fill="#2a2a2a" />
    <rect x={-260} y={-22} width={90} height={22} rx={4} fill="#2a2420" stroke={INK} strokeWidth={3} />
    <path d="M -250 -22 L -190 -34" stroke="#b8a070" strokeWidth={6} strokeLinecap="round" />
    <path d={`M -150 -150 L -200 -${330 + Math.sin(t) * 4}`} stroke="#8a8a8a" strokeWidth={4} />
  </g>
);
export const CellBars: React.FC<{ x0: number; x1: number; y0: number; y1: number; drop?: number; n?: number }> = ({ x0, x1, y0, y1, drop = 1, n = 8 }) => {
  const dy = (1 - drop) * -(y1 - y0 + 60);
  return (
    <g transform={`translate(0 ${dy})`}>
      {Array.from({ length: n }, (_, i) => { const x = x0 + ((x1 - x0) * (i + 0.5)) / n; return <g key={i}><rect x={x - 11} y={y0} width={22} height={y1 - y0} fill="#3a3a3e" stroke={INK} strokeWidth={3} /><rect x={x - 6} y={y0} width={5} height={y1 - y0} fill="#7a7a80" opacity={0.6} /></g>; })}
      {[y0 + 30, (y0 + y1) / 2, y1 - 30].map((y, i) => <rect key={i} x={x0} y={y - 14} width={x1 - x0} height={28} fill="#2e2e32" stroke={INK} strokeWidth={3} />)}
    </g>
  );
};

// ── 1952: the cinema on the night of the coup; the police ledger ─────────────────────────────────────────────────
export const Cinema: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-360} y={-620} width={720} height={620} fill="#c8a878" stroke={INK} strokeWidth={6} />
    <path d="M -360 -620 L -300 -700 L 300 -700 L 360 -620 Z" fill="#a8885a" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-330 + i * 116} y={-590} width={60} height={110} fill="#3a2e40" stroke={INK} strokeWidth={4} />)}
    {/* the marquee with chasing bulbs */}
    <rect x={-330} y={-440} width={660} height={130} rx={10} fill="#7a1a1a" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 30 }, (_, i) => { const on = (Math.floor(t * 8) + i) % 3 !== 0; const px = i < 15 ? -315 + i * 45 : -315 + (i - 15) * 45; const py = i < 15 ? -428 : -322; return <circle key={i} cx={px} cy={py} r={6} fill={on ? "#ffe28a" : "#7a5a2a"} />; })}
    <T x={0} y={-356} s={70} fill="#ffe28a">سینما</T>
    {/* posters in frames */}
    {[-250, 250].map((px, i) => (
      <g key={i}>
        <rect x={px - 70} y={-280} width={140} height={200} fill="#f4e6c0" stroke={INK} strokeWidth={5} />
        <rect x={px - 58} y={-268} width={116} height={140} fill={i ? "#3a5a7a" : "#7a3a3a"} />
        <circle cx={px - 14} cy={-210} r={24} fill="#e8c8a0" /><circle cx={px + 20} cy={-200} r={22} fill="#d8b890" />
        <path d={`M ${px - 50} -110 h 100 M ${px - 40} -96 h 80`} stroke={INK} strokeWidth={5} />
      </g>
    ))}
    {/* doors */}
    <rect x={-150} y={-250} width={300} height={250} fill="#2a1a12" stroke={INK} strokeWidth={5} />
    <rect x={-140} y={-240} width={135} height={240} fill="#ffd27a" opacity={0.65} /><rect x={5} y={-240} width={135} height={240} fill="#ffd27a" opacity={0.65} />
    <path d="M 0 -250 V 0" stroke={INK} strokeWidth={5} />
    <rect x={-420} y={0} width={840} height={20} fill="#8a7a64" stroke={INK} strokeWidth={4} />
  </g>
);
export const Ledger: React.FC<{ x: number; y: number; s?: number; k?: number; t?: number; rot?: number }> = ({ x, y, s = 1, k = 1, rot = -3 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-330} y={-220} width={660} height={440} rx={8} fill="#5a3a24" stroke={INK} strokeWidth={6} />
    <rect x={-310} y={-205} width={300} height={410} fill="#f2e8cc" stroke={INK} strokeWidth={3} />
    <rect x={10} y={-205} width={300} height={410} fill="#f4ead0" stroke={INK} strokeWidth={3} />
    {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M -300 ${-160 + i * 34} H -20 M 20 ${-160 + i * 34} H 300`} stroke="#9ab0c8" strokeWidth={2} />)}
    <path d="M -250 -205 V 205 M 70 -205 V 205" stroke="#c87a7a" strokeWidth={2} />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M -240 ${-150 + i * 34} q 20 -8 40 0 t 40 0 t 40 0 t ${30 + (i % 3) * 20} 0`} stroke="#4a4a6a" strokeWidth={2.5} fill="none" opacity={0.7} />)}
    <T x={-160} y={-176} s={28} fill="#3a2a5a">دفترِ کلانتری</T>
    {/* the new entry, written as we watch */}
    <g opacity={k}>
      <T x={160} y={-120} s={30} fill="#1a2a6a">۲۲ ژوئیه‌ی ۱۹۵۲</T>
      <T x={160} y={-50} s={32} fill="#1a2a6a">نام: انور سادات</T>
      <T x={160} y={20} s={32} fill="#1a2a6a">شرح: دعوا در سینما</T>
    </g>
  </g>
);
// a 1950s ribbon microphone with the ON AIR lamp
export const RadioMic: React.FC<{ x: number; y: number; s?: number; on?: boolean }> = ({ x, y, s = 1, on = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 0 V -160" stroke="#6a6a70" strokeWidth={10} />
    <ellipse cx={0} cy={4} rx={60} ry={14} fill="#3a3a40" stroke={INK} strokeWidth={4} />
    <path d="M -30 -160 L 30 -160 L 26 -170 L -26 -170 Z" fill="#8a8a90" stroke={INK} strokeWidth={3} />
    <rect x={-44} y={-300} width={88} height={130} rx={36} fill="#c8c8ce" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M -30 ${-282 + i * 13} H 30`} stroke="#6a6a70" strokeWidth={3} />)}
    <rect x={-62} y={-250} width={18} height={40} rx={4} fill="#8a8a90" stroke={INK} strokeWidth={3} />
    <rect x={44} y={-250} width={18} height={40} rx={4} fill="#8a8a90" stroke={INK} strokeWidth={3} />
    <g transform="translate(0 -360)"><rect x={-80} y={-30} width={160} height={56} rx={10} fill={on ? "#e8281e" : "#5a1a14"} stroke={INK} strokeWidth={4} /><text x={0} y={10} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={30} fill={on ? "#fff" : "#a08080"}>ON AIR</text></g>
  </g>
);

// ── 1973: the Suez crossing ────────────────────────────────────────────────────────────────────────────────────────
export const RubberBoat: React.FC<{ x: number; y: number; s?: number; t?: number; n?: number }> = ({ x, y, s = 1, t = 0, n = 4 }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 3 + x) * 4}) scale(${s})`}>
    {Array.from({ length: n }, (_, i) => (
      <g key={i} transform={`translate(${-120 + i * 74} 0)`}>
        <path d="M -16 -30 C -16 -96 16 -96 16 -30 Z" fill="#7a7a4e" stroke={INK} strokeWidth={3} />
        <path d="M -24 -80 C -24 -120 24 -120 24 -80 Z" fill="#5a5a3a" stroke={INK} strokeWidth={3} />
        <circle cx={0} cy={-74} r={13} fill="#b88a62" stroke={INK} strokeWidth={2.5} />
        <path d={`M 14 -40 L ${44 + Math.sin(t * 5 + i) * 8} ${-4}`} stroke="#6a4a2a" strokeWidth={6} />
        <path d={`M ${40 + Math.sin(t * 5 + i) * 8} -8 l 14 12`} stroke="#6a4a2a" strokeWidth={10} strokeLinecap="round" />
      </g>
    ))}
    <path d="M -190 -40 L 180 -40 C 230 -40 240 0 200 10 L -170 10 C -210 10 -220 -40 -190 -40 Z" fill="#3a3a32" stroke={INK} strokeWidth={5} />
    <path d="M -180 -26 H 190" stroke="#5a5a4e" strokeWidth={4} />
    <path d={`M -200 12 q 20 8 40 0 t 40 0`} stroke="#e8f0f4" strokeWidth={4} fill="none" opacity={0.7} />
  </g>
);
// the Bar-Lev line: a steep sand rampart with an Israeli fort on top
export const SandWall: React.FC<{ y: number; breach?: number }> = ({ y, breach = 0 }) => (
  <g>
    <path d={`M -100 ${y} L 60 ${y - 330} L 1180 ${y - 360} L 1180 ${y} Z`} fill="#d8b878" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M ${40 + i * 70} ${y - 20 - (i % 3) * 40} q 30 -10 60 -4`} stroke="#b8985a" strokeWidth={4} fill="none" />)}
    {breach > 0 && <path d={`M 420 ${y} L ${470 - breach * 20} ${y - 340 * breach} L ${640 + breach * 20} ${y - 345 * breach} L 690 ${y} Z`} fill="#c8a868" stroke={INK} strokeWidth={4} />}
    <g transform={`translate(860 ${y - 356})`}><rect x={-80} y={-60} width={160} height={60} fill="#a89868" stroke={INK} strokeWidth={4} /><rect x={-50} y={-40} width={30} height={14} fill="#1a1a1a" /><rect x={20} y={-40} width={30} height={14} fill="#1a1a1a" /></g>
  </g>
);
export const WaterCannon: React.FC<{ x: number; y: number; t: number; k: number }> = ({ x, y, t, k }) => k > 0 ? (
  <g opacity={k}>
    <path d={`M ${x} ${y} Q ${x + 160} ${y - 200} ${x + 300} ${y - 230}`} stroke="#e8f4f8" strokeWidth={28} fill="none" strokeLinecap="round" opacity={0.85} />
    {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={x + 300 + ((t * 120 + i * 18) % 60)} cy={y - 230 + ((i * 13) % 40)} r={10 + (i % 3) * 4} fill="#e8f4f8" opacity={0.7} />)}
  </g>
) : null;
export const Pontoon: React.FC<{ y: number }> = ({ y }) => (
  <g>{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-60 + i * 100} y={y - 16} width={96} height={30} fill="#6a6a52" stroke={INK} strokeWidth={4} />)}<path d={`M -60 ${y - 16} H 1140`} stroke="#4a4a3a" strokeWidth={6} /></g>
);

// ── 1977: the EgyptAir Boeing 707, Jerusalem and the Knesset ───────────────────────────────────────────────────────
export const Boeing707: React.FC<{ x: number; y: number; s?: number; rot?: number; gear?: boolean; plain?: boolean }> = ({ x, y, s = 1, rot = 0, gear, plain }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {/* far wing and engines */}
    <path d="M 10 -6 L -90 -70 L -60 -70 L 70 -10 Z" fill="#c8ccd0" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    {[-40, 10].map((ex, i) => <rect key={i} x={ex - 4} y={-46 + i * 16} width={46} height={16} rx={8} fill="#b8bcc0" stroke={INK} strokeWidth={3} />)}
    {/* fuselage */}
    <path d="M -300 -20 C -300 -40 -280 -46 -250 -46 L 230 -46 C 290 -46 320 -30 330 -10 C 320 10 290 14 230 14 L -250 14 C -280 14 -300 4 -300 -20 Z" fill="#f4f4f0" stroke={INK} strokeWidth={5} />
    <path d="M -290 -8 H 320" stroke={plain ? "#2a6ab0" : "#c8102e"} strokeWidth={6} />
    <path d="M -290 0 H 318" stroke="#1a3a6a" strokeWidth={4} />
    {/* tail fin with the Horus falcon in a circle */}
    <path d="M -230 -46 L -290 -160 L -250 -160 L -170 -46 Z" fill={plain ? "#2a6ab0" : "#c8102e"} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {!plain && <circle cx={-252} cy={-110} r={20} fill="#fff" stroke={INK} strokeWidth={2} />}
    {!plain && <path d="M -262 -104 Q -252 -126 -240 -112 L -246 -100 Z" fill="#1a3a6a" />}
    <path d="M -230 -14 L -300 -40 L -280 -40 L -200 -16 Z" fill="#d8dce0" stroke={INK} strokeWidth={3} />
    {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={-200 + i * 20} cy={-26} r={4.5} fill="#2a3a4a" />)}
    <path d="M 290 -36 L 316 -24 L 300 -20 Z" fill="#2a3a4a" />
    {!plain && <text x={20} y={-54} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={26} fill="#1a3a6a">EGYPTAIR</text>}
    {/* near wing and engines */}
    <path d="M 60 -4 L -60 96 L -20 96 L 130 0 Z" fill="#dfe2e6" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    {[-20, 40].map((ex, i) => <g key={i}><rect x={ex - 6} y={58 - i * 32} width={60} height={20} rx={10} fill="#c8ccd0" stroke={INK} strokeWidth={3} /><path d={`M ${ex + 16} ${58 - i * 32} l 10 -12`} stroke={INK} strokeWidth={3} /></g>)}
    {gear && <g><path d="M 160 14 V 40 M -40 14 V 40" stroke="#3a3a3a" strokeWidth={6} /><circle cx={160} cy={46} r={10} fill="#1a1a1a" /><circle cx={-40} cy={46} r={12} fill="#1a1a1a" /><circle cx={-16} cy={46} r={12} fill="#1a1a1a" /></g>}
  </g>
);
// Jerusalem: the old-city wall and the golden Dome of the Rock
export const Jerusalem: React.FC<{ y: number; s?: number }> = ({ y, s = 1 }) => (
  <g transform={`translate(540 ${y}) scale(${s}) translate(-540 0)`}>
    <path d="M -60 0 L -60 -120 L 1140 -120 L 1140 0 Z" fill="#e2d2a8" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 30 }, (_, i) => <rect key={i} x={-60 + i * 42} y={-140} width={24} height={20} fill="#e2d2a8" stroke={INK} strokeWidth={3} />)}
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${40 + i * 190} -120 l 0 -80 l 60 0 l 0 80`} fill="#d6c494" stroke={INK} strokeWidth={4} />)}
    <g transform="translate(540 -120)">
      <path d="M -170 0 L -170 -120 L -120 -170 L 120 -170 L 170 -120 L 170 0 Z" fill="#3a7ac8" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-140 + i * 56} -20 V -100 Q ${-128 + i * 56} -120 ${-116 + i * 56} -100 V -20 Z`} fill="#f4f0e4" stroke={INK} strokeWidth={3} />)}
      <rect x={-100} y={-230} width={200} height={60} fill="#3a7ac8" stroke={INK} strokeWidth={4} />
      <path d="M -110 -230 C -110 -370 110 -370 110 -230 Z" fill="#e8b830" stroke={INK} strokeWidth={5} />
      <path d="M -70 -300 Q -40 -340 0 -344" stroke="#fff4b0" strokeWidth={8} fill="none" opacity={0.6} />
      <path d="M 0 -332 V -370 M -10 -362 Q 0 -380 10 -362" stroke="#c9a030" strokeWidth={5} fill="none" />
    </g>
    {[140, 940].map((cx) => <g key={cx}><path d={`M ${cx - 12} -120 V -260 Q ${cx} -296 ${cx + 12} -260 V -120 Z`} fill="#2a5a2a" /><path d={`M ${cx - 30} -160 Q ${cx} -260 ${cx + 30} -160 Z`} fill="#3a6a3a" /></g>)}
  </g>
);
// the Knesset plenum: wooden panels, the podium, the menorah relief on the wall
export const Knesset: React.FC<{ y: number }> = ({ y }) => (
  <g>
    <rect x={-100} y={0} width={1280} height={y} fill="#c8a878" />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-40 + i * 100} y={120} width={80} height={y - 180} fill="#b89464" stroke="#8a6a44" strokeWidth={3} />)}
    <g transform="translate(540 330)" stroke="#7a5a34" strokeWidth={10} fill="none" strokeLinecap="round">
      <path d="M 0 0 V 170" />
      {[60, 110, 160].map((r) => <path key={r} d={`M ${-r} 0 Q ${-r} ${r * 0.9} 0 ${r * 0.9} Q ${r} ${r * 0.9} ${r} 0`} />)}
      <path d="M -60 200 H 60" />
    </g>
    <rect x={-100} y={y} width={1280} height={40} fill="#8a6a44" />
  </g>
);
export const Podium: React.FC<{ x: number; y: number; s?: number; mics?: boolean }> = ({ x, y, s = 1, mics = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -150 0 L -130 -300 L 130 -300 L 150 0 Z" fill="#7a5a3a" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -170 -300 L 170 -300 L 160 -340 L -160 -340 Z" fill="#9a7a52" stroke={INK} strokeWidth={5} />
    <path d="M -110 -250 H 110 M -100 -60 H 100" stroke="#5a3e24" strokeWidth={4} />
    {mics && [-40, 40].map((mx) => <g key={mx}><path d={`M ${mx} -340 Q ${mx * 1.2} -400 ${mx * 0.6} -440`} stroke="#2a2a2a" strokeWidth={5} fill="none" /><rect x={mx * 0.6 - 8} y={-462} width={16} height={28} rx={8} fill="#2a2a2a" /></g>)}
  </g>
);
export const NobelMedal: React.FC<{ x: number; y: number; k: number; s?: number; t?: number }> = ({ x, y, k, s = 1, t = 0 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k * s}) rotate(${Math.sin(t * 2) * 4})`}>
    <path d="M -60 -260 L -20 -100 L 20 -100 L 60 -260" fill="none" stroke="#1a4a8a" strokeWidth={36} />
    <circle r={120} cy={20} fill="#e8c040" stroke="#8a6a10" strokeWidth={8} />
    <circle r={96} cy={20} fill="none" stroke="#b8901a" strokeWidth={4} />
    <circle cx={-6} cy={6} r={36} fill="#d8b030" stroke="#8a6a10" strokeWidth={3} />
    <path d="M -40 70 Q -6 40 30 70" stroke="#8a6a10" strokeWidth={4} fill="none" />
    <text x={0} y={104} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={22} fill="#7a5a10">NOBEL · 1978</text>
    <path d="M -70 -30 Q -40 -70 0 -80" stroke="#fff6c0" strokeWidth={8} fill="none" opacity={0.6} />
  </g>
) : null;

// ── 1979–80: doors, the funeral ─────────────────────────────────────────────────────────────────────────────────
export const Door: React.FC<{ x: number; y: number; open: number; s?: number; c?: string; label?: string; glow?: boolean }> = ({ x, y, open, s = 1, c = "#6a4a2a", label, glow = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow && <rect x={-110} y={-420} width={220} height={420} fill="#1a1410" stroke={INK} strokeWidth={6} />}
    {glow && open > 0 && <rect x={-100} y={-410} width={200} height={410} fill="#ffe8a8" opacity={open} />}
    <g transform={`translate(-100 0) scale(${Math.max(0.08, 1 - open)} 1)`}>
      <rect x={0} y={-410} width={200} height={410} fill={c} stroke={INK} strokeWidth={5} />
      <rect x={24} y={-380} width={152} height={150} fill="none" stroke="#3a2a1a" strokeWidth={5} />
      <rect x={24} y={-200} width={152} height={170} fill="none" stroke="#3a2a1a" strokeWidth={5} />
      <circle cx={170} cy={-205} r={10} fill="#d4af37" stroke={INK} strokeWidth={2} />
    </g>
    <rect x={-130} y={-450} width={260} height={30} fill="#8a7a64" stroke={INK} strokeWidth={4} />
    {label && <T x={0} y={-462} s={40} fill="#f4efe2">{label}</T>}
  </g>
);
export const Coffin: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* the gun carriage */}
    <rect x={-240} y={-40} width={480} height={36} fill="#4a4a3a" stroke={INK} strokeWidth={5} />
    {[-170, 170].map((wx) => <g key={wx}><circle cx={wx} cy={10} r={52} fill="#3a3a2e" stroke={INK} strokeWidth={5} />{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${wx} 10 l ${Math.cos(i * 0.785) * 46} ${Math.sin(i * 0.785) * 46}`} stroke="#6a6a54" strokeWidth={4} />)}<circle cx={wx} cy={10} r={12} fill="#6a6a54" /></g>)}
    {/* the coffin under a dark cloth with a gold border and white flowers */}
    <path d="M -220 -40 L -200 -150 L 200 -150 L 220 -40 Z" fill="#2a2a34" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -214 -60 L 214 -60" stroke="#c9a030" strokeWidth={6} />
    {Array.from({ length: 9 }, (_, i) => <g key={i} transform={`translate(${-120 + i * 30} ${-160 - (i % 2) * 8})`}><circle r={12} fill="#f4f4f0" stroke={INK} strokeWidth={2} /><circle r={4} fill="#e8c040" /></g>)}
  </g>
);

// ── 6 Oct 1981: the reviewing stand, the gun truck, the jets ───────────────────────────────────────────────────────
export const Stand: React.FC<{ y: number; part?: "back" | "front" }> = ({ y, part = "back" }) => part === "back" ? (
  <g>
    <rect x={-100} y={y - 640} width={1280} height={640} fill="#c8c0b0" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 10 }, (_, i) => <rect key={i} x={-60 + i * 130} y={y - 620} width={18} height={620} fill="#b0a898" />)}
    {/* the slanted concrete canopy over the stand (Nasr City) */}
    <path d={`M -100 ${y - 640} L 1180 ${y - 720} L 1180 ${y - 680} L -100 ${y - 600} Z`} fill="#e0d8c8" stroke={INK} strokeWidth={5} />
    <rect x={-100} y={y - 40} width={1280} height={40} fill="#a89e8e" />
  </g>
) : (
  <g>
    <rect x={-100} y={y - 150} width={1280} height={150} fill="#d8d0c0" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${60 + i * 200} ${y - 150} V ${y}`} stroke="#b8b0a0" strokeWidth={3} />)}
    <path d={`M -100 ${y - 150} H 1180`} stroke="#9a9282" strokeWidth={10} />
    <rect x={340} y={y - 130} width={400} height={90} rx={8} fill="#1f4f2a" stroke="#c9a030" strokeWidth={4} />
  </g>
);
export const Chair: React.FC<{ x: number; y: number; s?: number; tipped?: number }> = ({ x, y, s = 1, tipped = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${tipped * -70}) scale(${s})`}>
    <rect x={-60} y={-300} width={120} height={180} rx={10} fill="#7a1a1a" stroke={INK} strokeWidth={5} />
    <rect x={-70} y={-130} width={140} height={34} rx={6} fill="#8a2a2a" stroke={INK} strokeWidth={5} />
    <path d="M -56 -96 V 0 M 56 -96 V 0" stroke="#c9a030" strokeWidth={8} />
  </g>
);
// ZIL-151 army truck towing a field gun; faces +x
export const GunTruck: React.FC<{ x: number; y: number; s?: number; t?: number; stopped?: boolean; gun?: boolean }> = ({ x, y, s = 1, t = 0, stopped, gun = true }) => {
  const spin = stopped ? 0 : t * 400;
  const Wheel = ({ cx }: { cx: number }) => (
    <g transform={`translate(${cx} -44)`}>
      <circle r={44} fill="#1a1a1a" stroke={INK} strokeWidth={4} /><circle r={22} fill="#5a5a48" stroke={INK} strokeWidth={3} />
      <g transform={`rotate(${spin})`}>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 13} cy={Math.sin((a * Math.PI) / 180) * 13} r={3.5} fill="#2a2a20" />)}</g>
    </g>
  );
  const OL = "#7a7450", DK = "#5a5638";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={420} ry={14} fill="#000" opacity={0.25} />
      {gun && (
        <g transform="translate(-470 0)">
          <path d="M 70 -50 L 160 -50" stroke={DK} strokeWidth={10} />
          <circle cx={0} cy={-40} r={40} fill="#1a1a1a" stroke={INK} strokeWidth={4} /><circle cx={0} cy={-40} r={16} fill={DK} />
          <path d="M -60 -70 L 80 -70 L 80 -90 L -60 -100 Z" fill={OL} stroke={INK} strokeWidth={4} />
          <path d="M -40 -86 L -210 -120" stroke={DK} strokeWidth={18} strokeLinecap="round" />
          <rect x={-30} y={-130} width={70} height={40} fill={OL} stroke={INK} strokeWidth={4} />
        </g>
      )}
      {/* chassis and cargo bed with canvas cover hoops */}
      <rect x={-300} y={-110} width={620} height={30} fill={DK} stroke={INK} strokeWidth={4} />
      <rect x={-300} y={-230} width={360} height={120} fill={OL} stroke={INK} strokeWidth={5} />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-290 + i * 68} -230 V -120`} stroke={DK} strokeWidth={4} />)}
      {/* cab and long bonnet, the nose to the right */}
      <path d="M 70 -110 L 70 -300 L 190 -300 L 214 -210 L 330 -200 C 350 -198 356 -180 356 -160 L 356 -110 Z" fill={OL} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 90 -280 L 180 -280 L 198 -214 L 90 -214 Z" fill="#9ab4c0" stroke={INK} strokeWidth={4} />
      <path d="M 214 -206 L 330 -196" stroke={DK} strokeWidth={4} />
      {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${336 + i * 3} -186 V -128`} stroke={DK} strokeWidth={3} />)}
      <circle cx={344} cy={-176} r={9} fill="#ffe8a0" stroke={INK} strokeWidth={2} />
      <path d="M 210 -110 C 210 -150 300 -150 300 -110" fill={DK} stroke={INK} strokeWidth={4} />
      <path d="M -60 -110 C -60 -150 30 -150 30 -110 M -260 -110 C -260 -150 -170 -150 -170 -110" fill={DK} stroke={INK} strokeWidth={4} />
      <Wheel cx={256} /><Wheel cx={-16} /><Wheel cx={-214} />
      <rect x={110} y={-250} width={60} height={10} fill="#c8c0a0" opacity={0.0} />
      {!stopped && Array.from({ length: 4 }, (_, i) => <circle key={i} cx={-330 - ((t * 200 + i * 40) % 160)} cy={-20 - i * 6} r={18 + i * 6} fill="#c8b890" opacity={0.35 - i * 0.07} />)}
    </g>
  );
};
// Egyptian Air Force Mirage / Phantom flying right with a coloured smoke trail
export const ParadeJet: React.FC<{ x: number; y: number; s?: number; smoke?: string; t?: number }> = ({ x, y, s = 1, smoke = "#ce1126" }) => (
  <g>
    <path d={`M ${x - 40 * s} ${y} L ${x - 900 * s} ${y + 8 * s}`} stroke={smoke} strokeWidth={34 * s} strokeLinecap="round" opacity={0.55} />
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -90 0 L 70 -8 L 120 0 L 70 8 Z" fill="#8a9098" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M -20 -2 L -70 -60 L -40 -60 L 30 -4 Z M -20 2 L -60 44 L -36 44 L 30 4 Z" fill="#7a8088" stroke={INK} strokeWidth={3} />
      <path d="M -90 -2 L -112 -40 L -96 -40 L -66 -4 Z" fill="#7a8088" stroke={INK} strokeWidth={3} />
      <path d="M 40 -8 Q 58 -18 74 -7" fill="#9ab4c8" stroke={INK} strokeWidth={2} />
    </g>
  </g>
);

// ── Tehran: the Azadi tower, the Milad tower, the blue street sign ─────────────────────────────────────────────────
export const Azadi: React.FC<{ x: number; y: number; s?: number; dusk?: boolean; hole?: string }> = ({ x, y, s = 1, dusk, hole = "#9ac0e0" }) => {
  const c = dusk ? "#ece0cc" : "#f4ecdc", sh = dusk ? "#c8b49a" : "#d8ccb4", tile = "#3a8ab0";
  const out = "M -280 0 C -170 -120 -120 -330 -104 -560 L -100 -600 L 100 -600 L 104 -560 C 120 -330 170 -120 280 0 Z";
  const arch = "M -140 0 C -138 -150 -70 -255 0 -330 C 70 -255 138 -150 140 0 Z";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs><clipPath id={`az${Math.round(x)}`}><path d={out} /></clipPath></defs>
      <path d={out} fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <g clipPath={`url(#az${Math.round(x)})`}>
        {/* the shaded right flank */}
        <path d="M 0 -600 L 120 -600 C 130 -330 180 -120 300 0 L 150 0 C 120 -200 60 -330 0 -380 Z" fill={sh} opacity={0.55} />
        {/* the diamond lattice of the upper body */}
        {Array.from({ length: 9 }, (_, i) => <path key={`l${i}`} d={`M ${-200 + i * 50} -330 L ${-80 + i * 50} -600`} stroke={sh} strokeWidth={4} />)}
        {Array.from({ length: 9 }, (_, i) => <path key={`r${i}`} d={`M ${200 - i * 50} -330 L ${80 - i * 50} -600`} stroke={sh} strokeWidth={4} />)}
        {/* the ribs that sweep down the legs */}
        {[-1, 1].map((k) => <path key={k} d={`M ${k * 60} -560 C ${k * 90} -360 ${k * 150} -150 ${k * 230} 0`} stroke={sh} strokeWidth={6} fill="none" />)}
      </g>
      {/* the great pointed arch, with the blue tile band under its crown */}
      <path d={arch} fill={hole} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M -100 -170 C -80 -230 -40 -280 0 -312 C 40 -280 80 -230 100 -170" stroke={tile} strokeWidth={14} fill="none" opacity={0.85} />
      {/* the small arched windows near the top */}
      <path d="M -46 -470 V -520 Q 0 -580 46 -520 V -470 Z" fill={tile} stroke={INK} strokeWidth={4} />
      {[-22, 0, 22].map((dx) => <path key={dx} d={`M ${dx - 7} -476 V -506 Q ${dx} -518 ${dx + 7} -506 V -476 Z`} fill="#d8ecf4" />)}
      {/* the flat crown */}
      <path d="M -118 -600 L 118 -600 L 110 -628 L -110 -628 Z" fill={sh} stroke={INK} strokeWidth={5} />
      <rect x={-340} y={0} width={680} height={22} fill="#b8b0a0" stroke={INK} strokeWidth={4} />
    </g>
  );
};
export const Milad: React.FC<{ x: number; y: number; s?: number; c?: string; lit?: boolean }> = ({ x, y, s = 1, c = "#8a9098", lit }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -40 0 L -16 -620 L 16 -620 L 40 0 Z" fill={c} stroke={INK} strokeWidth={5} />
    <path d="M -60 0 L -30 -60 L 30 -60 L 60 0 Z" fill={c} stroke={INK} strokeWidth={4} />
    {/* the pod: a squat sphere with stacked decks */}
    <path d="M -110 -640 C -110 -720 110 -720 110 -640 C 110 -590 60 -570 0 -570 C -60 -570 -110 -590 -110 -640 Z" fill={c} stroke={INK} strokeWidth={5} />
    {[-662, -638, -614].map((yy, i) => <path key={i} d={`M ${-106 + i * 4} ${yy} H ${106 - i * 4}`} stroke={lit ? "#ffd27a" : "#5a6068"} strokeWidth={6} />)}
    <path d="M -50 -716 L -30 -760 L 30 -760 L 50 -716 Z" fill={c} stroke={INK} strokeWidth={4} />
    <path d="M -10 -760 L -4 -900 L 4 -900 L 10 -760 Z" fill={c} stroke={INK} strokeWidth={4} />
    <circle cx={0} cy={-904} r={6} fill="#e8281e" />
  </g>
);
export const StreetSign: React.FC<{ x: number; y: number; k: number; s?: number; name: string; strike?: number }> = ({ x, y, k, s = 1, name, strike = 0 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k * s})`}>
    <path d="M -6 60 V 520" stroke="#6a6a6a" strokeWidth={16} /><path d="M -6 60 V 520" stroke="#9a9a9a" strokeWidth={5} />
    <rect x={-330} y={-70} width={660} height={150} rx={14} fill="#1f4f9a" stroke="#f4f4f0" strokeWidth={10} />
    <rect x={-330} y={-70} width={660} height={150} rx={14} fill="none" stroke={INK} strokeWidth={4} />
    <T x={0} y={4} s={30} fill="#f4f4f0">خیابان</T>
    <T x={0} y={56} s={52} fill="#fff">{name}</T>
    {strike > 0 && <path d={`M -300 64 L ${-300 + 600 * strike} 64`} stroke="#c4161c" strokeWidth={12} strokeLinecap="round" />}
  </g>
) : null;
