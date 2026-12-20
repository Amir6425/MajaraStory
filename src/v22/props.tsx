import React from "react";
import { INK } from "../v07/props";
import { Txt } from "../v17/Video";

// Props drawn for the Putin video (V22). All side-view vehicles face +x unless they take `flip`; they always move nose first.
const W = 1080;

// ── an onion dome (base at 0, height ≈ 2.3 r), with spiral or zigzag stripes and a gold cross
export const Onion: React.FC<{ x: number; y: number; r: number; c1: string; c2: string; kind?: "spiral" | "zig" | "plain" | "gold"; id: string }> = ({ x, y, r, c1, c2, kind = "spiral", id }) => {
  const d = `M ${-r} 0 C ${-r * 1.15} ${-r * 0.9} ${-r * 0.35} ${-r * 1.35} 0 ${-r * 2.2} C ${r * 0.35} ${-r * 1.35} ${r * 1.15} ${-r * 0.9} ${r} 0 Z`;
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs><clipPath id={id}><path d={d} /></clipPath></defs>
      <path d={d} fill={kind === "gold" ? "#e2b23a" : c1} />
      <g clipPath={`url(#${id})`}>
        {kind === "spiral" && Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-r * 1.6 + i * r * 0.5} 4 Q ${-r * 0.8 + i * r * 0.5} ${-r} ${-r * 0.2 + i * r * 0.35} ${-r * 2.3}`} stroke={c2} strokeWidth={r * 0.2} fill="none" />)}
        {kind === "zig" && Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-r * 1.2} ${-i * r * 0.38} ${Array.from({ length: 8 }, (_, j) => `L ${-r * 1.2 + (j + 1) * r * 0.3} ${-i * r * 0.38 - (j % 2 ? 0 : r * 0.18)}`).join(" ")}`} stroke={c2} strokeWidth={r * 0.1} fill="none" />)}
        {kind === "gold" && <path d={`M ${-r * 0.3} -10 Q ${-r * 0.2} ${-r} 0 ${-r * 2}`} stroke="#fff6c8" strokeWidth={r * 0.14} fill="none" opacity={0.7} />}
      </g>
      <path d={d} fill="none" stroke={INK} strokeWidth={4} />
      <path d={`M 0 ${-r * 2.2} V ${-r * 2.2 - 34} M -12 ${-r * 2.2 - 22} H 12`} stroke="#d4a62a" strokeWidth={5} strokeLinecap="round" />
    </g>
  );
};

// ── Saint Basil's Cathedral: the central tent tower and the coloured onion domes on their drums
export const StBasil: React.FC<{ x: number; y: number; s?: number; night?: boolean }> = ({ x, y, s = 1, night }) => {
  const wall = night ? "#7a2a24" : "#b8463a", trim = night ? "#c8b8a0" : "#f4ead8";
  const Drum = ({ cx, w, h }: { cx: number; w: number; h: number }) => (
    <g>
      <rect x={cx - w / 2} y={-h} width={w} height={h} fill={wall} stroke={INK} strokeWidth={4} />
      {[0.25, 0.5, 0.75].map((f) => <path key={f} d={`M ${cx - w / 2 + w * f - 6} ${-h + 16} v 26 a 6 6 0 0 0 12 0 v -26 Z`} fill={night ? "#ffcc66" : "#3a2a24"} opacity={night ? 0.8 : 0.7} />)}
      <path d={`M ${cx - w / 2} ${-h + 8} H ${cx + w / 2}`} stroke={trim} strokeWidth={4} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* the gallery base */}
      <rect x={-260} y={-120} width={520} height={120} fill={wall} stroke={INK} strokeWidth={5} />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-236 + i * 56} 0 v -60 a 18 18 0 0 1 36 0 v 60`} fill={night ? "#2a1612" : "#5a2a22"} stroke={trim} strokeWidth={3} />)}
      <path d="M -260 -110 H 260 M -260 -96 H 260" stroke={trim} strokeWidth={4} />
      {/* central tent tower */}
      <rect x={-50} y={-330} width={100} height={210} fill={wall} stroke={INK} strokeWidth={4} />
      <path d="M -50 -330 L 0 -560 L 50 -330 Z" fill="#d8a43a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-44 + i * 6} ${-340 - i * 34} H ${44 - i * 6}`} stroke="#a8742a" strokeWidth={3} />)}
      <Onion x={0} y={-556} r={18} c1="#e2b23a" c2="#fff" kind="gold" id="sbc" />
      <Drum cx={-190} w={66} h={210} /><Drum cx={190} w={66} h={210} /><Drum cx={-110} w={76} h={260} /><Drum cx={110} w={76} h={260} />
      <Onion x={-190} y={-210} r={40} c1="#2e8a4a" c2="#f4d23a" kind="spiral" id="sb1" />
      <Onion x={190} y={-210} r={40} c1="#3a5ab8" c2="#f4f4f0" kind="zig" id="sb2" />
      <Onion x={-110} y={-260} r={48} c1="#c4161c" c2="#2e8a4a" kind="spiral" id="sb3" />
      <Onion x={110} y={-260} r={48} c1="#e8a22a" c2="#2e7a4a" kind="zig" id="sb4" />
      <Drum cx={0} w={50} h={40} />
    </g>
  );
};

// ── the Kremlin wall: red brick with the swallow-tail merlons, from x0 to x1, top at y - h
export const KremlinWall: React.FC<{ y: number; h?: number; x0?: number; x1?: number; night?: boolean }> = ({ y, h = 170, x0 = -100, x1 = W + 100, night }) => {
  const c = night ? "#6a1e1a" : "#b0302a", m = night ? "#5a1814" : "#9a2622";
  const n = Math.ceil((x1 - x0) / 44);
  return (
    <g>
      <rect x={x0} y={y - h} width={x1 - x0} height={h} fill={c} stroke={INK} strokeWidth={5} />
      {Array.from({ length: 6 }, (_, r) => <path key={r} d={`M ${x0} ${y - h + 28 + r * 24} H ${x1}`} stroke={m} strokeWidth={2} />)}
      {Array.from({ length: n }, (_, i) => {
        const x = x0 + i * 44 + 6;
        return <path key={i} d={`M ${x} ${y - h} v -34 l 8 10 l 8 -10 l 8 10 l 8 -10 v 34 Z`} fill={c} stroke={INK} strokeWidth={3} strokeLinejoin="round" />;
      })}
    </g>
  );
};

// ── the Spasskaya tower: red brick tiers, white stone trim, the big clock, the green tent and the glowing red star
export const Spasskaya: React.FC<{ x: number; y: number; s?: number; night?: boolean; h?: number; m?: number }> = ({ x, y, s = 1, night, h = 10, m = 10 }) => {
  const c = night ? "#7a2420" : "#b8342c", w = night ? "#d8ccb4" : "#f4ecdc";
  const hand = (deg: number, len: number, sw: number) => <path d={`M 0 0 L ${Math.sin((deg * Math.PI) / 180) * len} ${-Math.cos((deg * Math.PI) / 180) * len}`} stroke="#e8c23a" strokeWidth={sw} strokeLinecap="round" />;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-96} y={-320} width={192} height={320} fill={c} stroke={INK} strokeWidth={5} />
      <path d="M -40 0 V -120 A 40 40 0 0 1 40 -120 V 0 Z" fill="#1a0e0c" stroke={w} strokeWidth={5} />
      {[-70, 70].map((dx) => <path key={dx} d={`M ${dx - 12} -180 v -50 a 12 12 0 0 1 24 0 v 50 Z`} fill={night ? "#ffcc66" : "#3a2420"} stroke={w} strokeWidth={3} />)}
      <path d="M -96 -300 H 96 M -96 -280 H 96" stroke={w} strokeWidth={5} />
      {/* second tier with corner pinnacles */}
      <rect x={-76} y={-450} width={152} height={130} fill={c} stroke={INK} strokeWidth={5} />
      {[-86, 86].map((dx) => <g key={dx}><rect x={dx - 10} y={-372} width={20} height={52} fill={w} stroke={INK} strokeWidth={3} /><path d={`M ${dx - 10} -372 L ${dx} -410 L ${dx + 10} -372 Z`} fill={w} stroke={INK} strokeWidth={3} /></g>)}
      <path d="M -76 -440 H 76" stroke={w} strokeWidth={5} />
      {/* the clock tier */}
      <rect x={-66} y={-590} width={132} height={140} fill={c} stroke={INK} strokeWidth={5} />
      <circle cx={0} cy={-520} r={54} fill="#14141c" stroke="#e8c23a" strokeWidth={6} />
      {Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return <circle key={i} cx={Math.sin(a) * 42} cy={-520 - Math.cos(a) * 42} r={4} fill="#e8c23a" />; })}
      <g transform="translate(0 -520)">{hand((h % 12) * 30 + m * 0.5, 26, 6)}{hand(m * 6, 40, 4)}</g>
      {/* the white arcaded tier and the green tent */}
      <rect x={-50} y={-680} width={100} height={90} fill={w} stroke={INK} strokeWidth={4} />
      {[-30, 0, 30].map((dx) => <path key={dx} d={`M ${dx - 10} -600 v -50 a 10 10 0 0 1 20 0 v 50 Z`} fill={c} />)}
      <path d="M -54 -680 L 0 -880 L 54 -680 Z" fill="#2e6a4a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-46 + i * 7} ${-700 - i * 30} H ${46 - i * 7}`} stroke="#1e4a34" strokeWidth={3} />)}
      {/* the ruby star */}
      <circle cx={0} cy={-914} r={night ? 60 : 36} fill="#ff3a3a" opacity={night ? 0.28 : 0.15} />
      <path d="M 0 -950 L 10 -924 L 36 -922 L 16 -906 L 24 -880 L 0 -896 L -24 -880 L -16 -906 L -36 -922 L -10 -924 Z" fill="#e8222a" stroke="#e8c23a" strokeWidth={3} />
    </g>
  );
};

// the whole Red Square view: the wall, the Spasskaya tower and Saint Basil's
export const RedSquare: React.FC<{ y: number; night?: boolean; h?: number; m?: number; snow?: boolean }> = ({ y, night, h, m, snow }) => (
  <g>
    <KremlinWall y={y} night={night} />
    <Spasskaya x={300} y={y} s={0.92} night={night} h={h} m={m} />
    <StBasil x={820} y={y} s={0.82} night={night} />
    <rect x={-100} y={y} width={W + 200} height={800} fill={night ? "#2a2830" : "#8a8278"} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M -100 ${y + 20 + i * i * 7} H ${W + 100}`} stroke={night ? "#1e1c24" : "#6e665c"} strokeWidth={3} />)}
    {Array.from({ length: 14 }, (_, i) => <path key={`v${i}`} d={`M ${540 + (i - 7) * 30} ${y} L ${540 + (i - 7) * 160} ${y + 900}`} stroke={night ? "#1e1c24" : "#6e665c"} strokeWidth={2} />)}
    {snow && <rect x={-100} y={y} width={W + 200} height={800} fill="#f4f6fa" opacity={0.55} />}
  </g>
);

// ── fireworks: bursts that open at their own times
export const Fireworks: React.FC<{ t: number; bursts: [number, number, number, string][] }> = ({ t, bursts }) => (
  <g>
    {bursts.map(([x, y, at, c], i) => {
      const k = (t - at) % 2.2;
      if (t < at || k > 1.6) return null;
      const r = Math.min(1, k / 0.6) * 150, o = 1 - Math.max(0, (k - 0.6) / 1);
      return (
        <g key={i} opacity={o}>
          {Array.from({ length: 18 }, (_, j) => { const a = (j / 18) * Math.PI * 2; return <g key={j}><path d={`M ${x + Math.cos(a) * r * 0.5} ${y + Math.sin(a) * r * 0.5 + k * 20} L ${x + Math.cos(a) * r} ${y + Math.sin(a) * r + k * 30}`} stroke={c} strokeWidth={5} strokeLinecap="round" /><circle cx={x + Math.cos(a) * r} cy={y + Math.sin(a) * r + k * 30} r={5} fill="#fff" /></g>; })}
          <circle cx={x} cy={y} r={r * 0.25} fill={c} opacity={0.25} />
        </g>
      );
    })}
  </g>
);

// ── a Leningrad street of the 1950s: five-storey ochre and grey facades with tall windows and cornices
export const Leningrad: React.FC<{ y: number; snow?: boolean; lit?: number }> = ({ y, snow, lit = 0 }) => {
  const cols = ["#d8b878", "#c8c0b0", "#d89a78", "#b8c4b0", "#e0c898"];
  return (
    <g>
      {cols.map((c, i) => {
        const x = -60 + i * 240, h = 560 + (i % 2) * 60;
        return (
          <g key={i}>
            <rect x={x} y={y - h} width={236} height={h} fill={c} stroke={INK} strokeWidth={5} />
            <rect x={x - 8} y={y - h - 20} width={252} height={24} fill="#f0e8d8" stroke={INK} strokeWidth={4} />
            {Array.from({ length: 5 }, (_, r) => Array.from({ length: 3 }, (_, k) => {
              const on = lit > 0 && ((i * 7 + r * 3 + k) % 4 === 0);
              return (
                <g key={`${r}-${k}`}>
                  <rect x={x + 26 + k * 70} y={y - h + 40 + r * 100} width={46} height={70} fill={on ? "#ffd27a" : "#3a4a5a"} stroke="#f4ecdc" strokeWidth={5} />
                  <path d={`M ${x + 49 + k * 70} ${y - h + 40 + r * 100} v 70 M ${x + 26 + k * 70} ${y - h + 66 + r * 100} h 46`} stroke="#f4ecdc" strokeWidth={3} />
                  {snow && <rect x={x + 22 + k * 70} y={y - h + 106 + r * 100} width={54} height={8} rx={4} fill="#fff" />}
                </g>
              );
            }))}
            {i === 2 && <path d={`M ${x + 78} ${y} v -110 a 40 40 0 0 1 80 0 v 110 Z`} fill="#2a2420" stroke={INK} strokeWidth={4} />}
          </g>
        );
      })}
      {snow && <path d={`M -100 ${y} Q 300 ${y - 26} 600 ${y - 10} T ${W + 100} ${y} V ${y + 20} H -100 Z`} fill="#fff" />}
    </g>
  );
};

// ── the KGB headquarters on Lubyanka square: the yellow-brick block, the central clock and the rows of windows
export const Lubyanka: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-470} y={-560} width={940} height={560} fill="#d8b46a" stroke={INK} strokeWidth={6} />
    <rect x={-470} y={-200} width={940} height={200} fill="#9a8a72" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-450 + i * 104} y={-160} width={60} height={110} fill="#3a3a3a" stroke="#f4ecdc" strokeWidth={4} />)}
    {Array.from({ length: 3 }, (_, r) => Array.from({ length: 13 }, (_, i) => <rect key={`${r}-${i}`} x={-450 + i * 70} y={-520 + r * 110} width={40} height={74} fill="#4a5462" stroke="#f4ecdc" strokeWidth={4} />))}
    <rect x={-480} y={-584} width={960} height={28} fill="#c8a45a" stroke={INK} strokeWidth={5} />
    <path d="M -90 -584 L -90 -660 L 90 -660 L 90 -584 Z" fill="#d8b46a" stroke={INK} strokeWidth={5} />
    <circle cx={0} cy={-620} r={32} fill="#f4ecdc" stroke={INK} strokeWidth={4} />
    <path d="M 0 -620 V -642 M 0 -620 L 14 -612" stroke={INK} strokeWidth={4} strokeLinecap="round" />
    <path d="M -60 0 V -100 A 60 50 0 0 1 60 -100 V 0 Z" fill="#2a1e18" stroke={INK} strokeWidth={5} />
  </g>
);

// ── the KGB emblem: the shield with the sword and the hammer and sickle
export const KgbShield: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -80 -100 H 80 V 10 C 80 70 40 100 0 120 C -40 100 -80 70 -80 10 Z" fill="#c4161c" stroke="#e8c23a" strokeWidth={8} />
    <path d="M 0 -130 V 130" stroke="#c8ccd4" strokeWidth={14} strokeLinecap="round" />
    <path d="M -30 -100 H 30" stroke="#8a6a2a" strokeWidth={10} strokeLinecap="round" />
    <path d="M -36 -10 A 40 40 0 1 0 30 30" stroke="#e8c23a" strokeWidth={10} fill="none" strokeLinecap="round" />
    <path d="M -30 30 L 24 -24 M 14 -34 L 34 -14" stroke="#e8c23a" strokeWidth={10} strokeLinecap="round" />
  </g>
);

// ── a stack of law books (the top one reads «حقوق»)
export const LawBooks: React.FC<{ x: number; y: number; k: number; n?: number }> = ({ x, y, k, n = 5 }) => (
  <g transform={`translate(${x} ${y})`}>
    {Array.from({ length: n }, (_, i) => {
      const kk = Math.min(1, Math.max(0, k * n - i));
      if (kk <= 0) return null;
      const c = ["#7a2a24", "#2a3a5a", "#3a5a3a", "#5a3a22", "#7a2a24"][i % 5];
      return (
        <g key={i} transform={`translate(${(i % 2 ? 8 : -6)} ${-i * 46 - (1 - kk) * 200})`} opacity={kk}>
          <rect x={-130} y={-44} width={260} height={44} rx={5} fill={c} stroke={INK} strokeWidth={4} />
          <rect x={-120} y={-40} width={8} height={36} fill="#e8c23a" />
          <rect x={112} y={-40} width={8} height={36} fill="#e8c23a" />
          <rect x={-130} y={-10} width={260} height={10} fill="#f4ecdc" stroke={INK} strokeWidth={2} />
        </g>
      );
    })}
    {k > 0.95 && <Txt x={0} y={-n * 46 + 34} s={30} fill="#e8c23a">حقوق</Txt>}
  </g>
);

// ── the Berlin wall: grey concrete slabs with the round pipe on top and graffiti; break = 0..1 opens a gap
export const BerlinWall: React.FC<{ y: number; break_?: number; t?: number }> = ({ y, break_ = 0, t = 0 }) => {
  const cols = ["#e84a6a", "#3a9ae8", "#f4c42a", "#4ac46a", "#b44ae8", "#f47a2a"];
  return (
    <g>
      {Array.from({ length: 12 }, (_, i) => {
        const x = -60 + i * 100;
        const gone = break_ > 0 && (i === 5 || i === 6) ? break_ : 0;
        return (
          <g key={i} transform={`translate(${gone * (i === 5 ? -30 : 30)} ${gone * 60}) rotate(${gone * (i === 5 ? -14 : 14)} ${x + 50} ${y})`} opacity={1 - gone * 0.9}>
            <rect x={x} y={y - 360} width={98} height={360} fill="#c8c4bc" stroke={INK} strokeWidth={4} />
            <path d={`M ${x + 20} ${y - 300} q 30 -40 60 0 M ${x + 14} ${y - 200} l 30 -50 l 30 50`} stroke={cols[i % 6]} strokeWidth={12} fill="none" strokeLinecap="round" />
            <circle cx={x + 50} cy={y - 110} r={26} fill="none" stroke={cols[(i + 2) % 6]} strokeWidth={10} />
            <path d={`M ${x + 10} ${y - 60} h 78`} stroke={cols[(i + 4) % 6]} strokeWidth={14} />
          </g>
        );
      })}
      <rect x={-80} y={y - 384} width={1240} height={30} rx={15} fill="#d8d4cc" stroke={INK} strokeWidth={4} />
      {break_ > 0 && Array.from({ length: 10 }, (_, i) => {
        const k = ((t * 0.9 + i / 10) % 1);
        return <rect key={i} x={540 + Math.sin(i * 3) * 60 + Math.cos(i) * k * 140} y={y - 200 + k * 180 - Math.sin(k * Math.PI) * 120} width={18} height={14} fill="#b8b4ac" stroke={INK} strokeWidth={2} transform={`rotate(${k * 300 + i * 40} ${540} ${y - 200})`} />;
      })}
    </g>
  );
};

// ── a tiled iron stove with its door open and the fire inside (for burning the files)
export const Stove: React.FC<{ x: number; y: number; s?: number; t: number; fire?: number }> = ({ x, y, s = 1, t, fire = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-130} y={-420} width={260} height={420} rx={10} fill="#e8dcc4" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 6 }, (_, r) => Array.from({ length: 4 }, (_, c) => <rect key={`${r}${c}`} x={-122 + c * 61} y={-412 + r * 68} width={57} height={64} fill="none" stroke="#b8a888" strokeWidth={3} />))}
    <rect x={-80} y={-200} width={160} height={130} rx={8} fill="#1a0e08" stroke={INK} strokeWidth={6} />
    {fire > 0 && Array.from({ length: 6 }, (_, i) => {
      const fl = Math.sin(t * 13 + i * 2) * 10;
      return <path key={i} d={`M ${-64 + i * 26} -76 Q ${-74 + i * 26} ${-130 - fl} ${-52 + i * 26} ${-170 - fl * 1.5} Q ${-40 + i * 26} ${-120} ${-40 + i * 26} -76 Z`} fill={i % 2 ? "#ffcc33" : "#ff6a1a"} opacity={fire} />;
    })}
    <path d="M 80 -200 L 150 -230 L 150 -90 L 80 -70 Z" fill="#3a3a3a" stroke={INK} strokeWidth={5} />
    <rect x={-60} y={-470} width={50} height={50} fill="#6a6a6a" stroke={INK} strokeWidth={4} />
  </g>
);

// ── a folder of secret papers
export const Folder: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-70} y={-50} width={140} height={100} rx={5} fill="#d8b878" stroke={INK} strokeWidth={4} />
    <rect x={-60} y={-40} width={120} height={80} fill="#f4ecdc" stroke={INK} strokeWidth={2} />
    {[-22, -8, 6, 20].map((yy) => <path key={yy} d={`M -48 ${yy} H 48`} stroke="#8a7a6a" strokeWidth={3} />)}
    <rect x={-44} y={-34} width={88} height={20} rx={3} fill="none" stroke="#c4161c" strokeWidth={3} />
    <Txt x={0} y={-17} s={16} fill="#c4161c">محرمانه</Txt>
  </g>
);

// ── a Sukhoi strike jet, side view, nose to +x (grey-blue camouflage, red star on the fin, afterburner glow)
export const SuJet: React.FC<{ x: number; y: number; s?: number; rot?: number; flip?: boolean; t?: number; bombs?: boolean }> = ({ x, y, s = 1, rot = 0, flip, t = 0, bombs = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`}>
    <path d={`M -200 -6 L ${-250 - Math.sin(t * 40) * 10} 0 L -200 8 Z`} fill="#ff9a2a" opacity={0.85} />
    <path d="M -200 -14 L 120 -18 C 170 -18 210 -10 240 0 C 210 8 170 14 120 14 L -200 14 Z" fill="#8a96a4" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M 60 -18 C 90 -44 130 -42 150 -18 Z" fill="#2a3a5a" stroke={INK} strokeWidth={3} />
    <path d="M 90 -34 C 110 -40 130 -36 140 -22" stroke="#9ac0e0" strokeWidth={3} fill="none" />
    <path d="M -170 -14 L -200 -90 L -160 -90 L -110 -14 Z" fill="#7a8694" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -176 -60 l 6 12 l 13 0 l -10 8 l 4 13 l -11 -8 l -11 8 l 4 -13 l -10 -8 l 13 0 Z" fill="#c4161c" stroke="#fff" strokeWidth={1.5} />
    <path d="M -80 4 L 30 4 L -40 50 L -110 50 Z" fill="#6e7a88" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -190 4 L -140 4 L -170 30 L -200 30 Z" fill="#6e7a88" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    {[[-40, -4], [10, 2], [-100, -6]].map(([cx, cy], i) => <ellipse key={i} cx={cx} cy={cy} rx={26} ry={6} fill="#6a7684" opacity={0.6} />)}
    {bombs && [-70, -30].map((bx) => <g key={bx}><path d={`M ${bx} 30 V 40`} stroke={INK} strokeWidth={3} /><rect x={bx - 26} y={40} width={52} height={14} rx={7} fill="#4a4a3a" stroke={INK} strokeWidth={3} /></g>)}
  </g>
);

// ── a T-72 tank with the white Z, side view facing +x
export const T72: React.FC<{ x: number; y: number; s?: number; t?: number; flip?: boolean; fire?: number }> = ({ x, y, s = 1, t = 0, flip, fire = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <ellipse cx={0} cy={4} rx={230} ry={14} fill="#000" opacity={0.25} />
    <path d="M -220 -20 L 220 -20 L 200 0 L -200 0 Z" fill="#2a2a24" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 6 }, (_, i) => <g key={i} transform={`translate(${-160 + i * 64} -28)`}><circle r={26} fill="#4a4e3a" stroke={INK} strokeWidth={4} /><circle r={8} fill="#2a2a24" /><path d={`M ${Math.cos(t * 9) * 18} ${Math.sin(t * 9) * 18} L ${-Math.cos(t * 9) * 18} ${-Math.sin(t * 9) * 18}`} stroke="#2a2a24" strokeWidth={4} /></g>)}
    <path d="M -230 -40 L 230 -40 L 250 -70 L -240 -76 Z" fill="#5a6040" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-210 + i * 54} y={-70} width={46} height={26} fill="#666c48" stroke={INK} strokeWidth={2} />)}
    <path d="M -110 -76 C -100 -130 60 -136 90 -76 Z" fill="#5e6444" stroke={INK} strokeWidth={5} />
    <path d="M 70 -104 L 330 -104 L 330 -92 L 70 -92 Z" fill="#4a4e36" stroke={INK} strokeWidth={4} />
    <rect x={300} y={-108} width={34} height={20} fill="#3a3e2a" stroke={INK} strokeWidth={3} />
    {fire > 0 && <g opacity={fire}><circle cx={360} cy={-98} r={40} fill="#ffcc33" /><circle cx={380} cy={-98} r={24} fill="#fff6c8" /></g>}
    <path d="M -50 -126 C -40 -146 0 -146 10 -126 Z" fill="#4a4e36" stroke={INK} strokeWidth={3} />
    <path d="M -62 -118 H -22 L -62 -86 H -22" stroke="#fff" strokeWidth={8} fill="none" strokeLinejoin="round" />
    <path d="M -150 -54 H -110 L -150 -24 H -110" stroke="#fff" strokeWidth={7} fill="none" strokeLinejoin="round" />
  </g>
);

// ── Kim Jong-un's armoured train: dark-green carriages with the yellow stripe; the engine is at +x (nose first)
export const KimTrain: React.FC<{ x: number; y: number; s?: number; t?: number; cars?: number; flip?: boolean }> = ({ x, y, s = 1, t = 0, cars = 3, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {Array.from({ length: cars }, (_, i) => {
      const cx = -i * 440 - 440;
      return (
        <g key={i}>
          <rect x={cx + 10} y={-250} width={420} height={210} rx={12} fill="#1e4a32" stroke={INK} strokeWidth={5} />
          <rect x={cx + 10} y={-120} width={420} height={18} fill="#e8c23a" />
          {Array.from({ length: 5 }, (_, k) => <rect key={k} x={cx + 30 + k * 80} y={-220} width={56} height={60} rx={6} fill="#2a2e2a" stroke="#c8b070" strokeWidth={3} />)}
          <path d={`M ${cx + 4} -256 H ${cx + 436}`} stroke="#13301f" strokeWidth={10} strokeLinecap="round" />
          {[cx + 90, cx + 350].map((wx) => [-30, 30].map((d) => <g key={wx + d} transform={`translate(${wx + d} -22)`}><circle r={22} fill="#2a2a2a" stroke={INK} strokeWidth={4} /><path d={`M ${Math.cos(t * 10) * 14} ${Math.sin(t * 10) * 14} L ${-Math.cos(t * 10) * 14} ${-Math.sin(t * 10) * 14}`} stroke="#6a6a6a" strokeWidth={4} /></g>))}
        </g>
      );
    })}
    {/* the diesel engine */}
    <path d="M 0 -40 L 0 -250 L 330 -250 C 380 -250 410 -200 420 -150 L 430 -40 Z" fill="#1e4a32" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <rect x={0} y={-120} width={428} height={18} fill="#e8c23a" />
    <path d="M 300 -236 L 370 -236 C 392 -226 404 -200 408 -176 L 300 -176 Z" fill="#9ac0d8" stroke={INK} strokeWidth={4} />
    <circle cx={414} cy={-80} r={14} fill="#fff6c8" stroke={INK} strokeWidth={3} />
    {[60, 160].map((xx) => <rect key={xx} x={xx} y={-220} width={60} height={60} rx={6} fill="#2a2e2a" stroke="#c8b070" strokeWidth={3} />)}
    {[90, 330].map((wx) => [-30, 30].map((d) => <g key={wx + d} transform={`translate(${wx + d} -22)`}><circle r={22} fill="#2a2a2a" stroke={INK} strokeWidth={4} /><path d={`M ${Math.cos(t * 10) * 14} ${Math.sin(t * 10) * 14} L ${-Math.cos(t * 10) * 14} ${-Math.sin(t * 10) * 14}`} stroke="#6a6a6a" strokeWidth={4} /></g>))}
    <rect x={-1500} y={-4} width={2000} height={8} fill="#3a3a3a" />
  </g>
);

// ── Kremlin hall: the gilded white room with columns, the chandelier and the famously long white table
export const LongTable: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect x={-100} y={-100} width={W + 200} height={2200} fill="#f4ecdc" />
    {Array.from({ length: 6 }, (_, i) => <g key={i}><rect x={20 + i * 210} y={120} width={60} height={980} fill="#fbf6ea" stroke="#c8a85a" strokeWidth={5} /><rect x={10 + i * 210} y={100} width={80} height={30} fill="#d8b45a" stroke={INK} strokeWidth={3} /></g>)}
    <rect x={-100} y={60} width={W + 200} height={60} fill="#d8b45a" stroke={INK} strokeWidth={4} />
    {/* chandelier */}
    <g transform={`translate(540 260) rotate(${Math.sin(t) * 1.5})`}>
      <path d="M 0 -200 V -40" stroke="#b8902a" strokeWidth={6} />
      <path d="M -150 0 Q 0 60 150 0" stroke="#d8b45a" strokeWidth={10} fill="none" />
      {Array.from({ length: 7 }, (_, i) => <g key={i}><path d={`M ${-150 + i * 50} ${Math.sin((i / 6) * Math.PI) * 30} v -30`} stroke="#d8b45a" strokeWidth={6} /><circle cx={-150 + i * 50} cy={Math.sin((i / 6) * Math.PI) * 30 - 40} r={10} fill="#fff6c8" /><circle cx={-150 + i * 50} cy={Math.sin((i / 6) * Math.PI) * 30 - 40} r={24} fill="#fff6c8" opacity={0.3} /></g>)}
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-120 + i * 30} 20 l 0 ${30 + (i % 3) * 12}`} stroke="#e8f4ff" strokeWidth={4} />)}
    </g>
    {/* floor */}
    <path d="M -100 1100 H 1180 V 2000 H -100 Z" fill="#c8a478" />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${540 + (i - 4) * 40} 1100 L ${540 + (i - 4) * 300} 2000`} stroke="#a8845a" strokeWidth={3} />)}
    {/* the table in perspective: narrow far end, wide near end */}
    <path d="M 470 1000 L 610 1000 L 900 1520 L 180 1520 Z" fill="#fbfaf4" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M 470 1000 L 610 1000" stroke="#d8b45a" strokeWidth={5} />
    <path d="M 180 1520 L 900 1520 L 900 1560 L 180 1560 Z" fill="#e8e2d2" stroke={INK} strokeWidth={5} />
    <path d="M 506 1010 L 330 1510 M 574 1010 L 750 1510" stroke="#d8b45a" strokeWidth={4} opacity={0.6} />
  </g>
);

// ── a round wall clock whose hands spin (spin = minutes elapsed)
export const SpinClock: React.FC<{ x: number; y: number; r?: number; min: number }> = ({ x, y, r = 90, min }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r + 14} fill="#d8b45a" stroke={INK} strokeWidth={6} />
    <circle r={r} fill="#fbfaf4" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return <path key={i} d={`M ${Math.sin(a) * r * 0.8} ${-Math.cos(a) * r * 0.8} L ${Math.sin(a) * r * 0.92} ${-Math.cos(a) * r * 0.92}`} stroke={INK} strokeWidth={i % 3 ? 3 : 6} />; })}
    <path d={`M 0 0 L ${Math.sin((min / 60) * Math.PI * 2) * r * 0.78} ${-Math.cos((min / 60) * Math.PI * 2) * r * 0.78}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
    <path d={`M 0 0 L ${Math.sin(((min / 720) + 10 / 12) * Math.PI * 2) * r * 0.5} ${-Math.cos(((min / 720) + 10 / 12) * Math.PI * 2) * r * 0.5}`} stroke={INK} strokeWidth={9} strokeLinecap="round" />
    <circle r={8} fill="#c4161c" />
  </g>
);

// ── small flags for the chart and the scenes (w = width, 3:2)
export const MiniFlag: React.FC<{ code: string; x?: number; y?: number; w: number }> = ({ code, x = 0, y = 0, w }) => {
  const h = w * (2 / 3);
  const id = `mf-${code}-${Math.round(x)}-${Math.round(y)}`;
  const star = (cx: number, cy: number, r: number, c: string) => <path d={Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5 - Math.PI / 2, rr = i % 2 ? r * 0.42 : r; return `${i ? "L" : "M"} ${cx + Math.cos(a) * rr} ${cy + Math.sin(a) * rr}`; }).join(" ") + " Z"} fill={c} />;
  let body: React.ReactNode = null;
  if (code === "ru") body = <g><rect width={w} height={h / 3} fill="#fff" /><rect y={h / 3} width={w} height={h / 3} fill="#1c3f9a" /><rect y={(2 * h) / 3} width={w} height={h / 3} fill="#d52b1e" /></g>;
  if (code === "us") body = <g>{Array.from({ length: 13 }, (_, i) => <rect key={i} y={(i * h) / 13} width={w} height={h / 13} fill={i % 2 ? "#fff" : "#b22234"} />)}<rect width={w * 0.42} height={(h * 7) / 13} fill="#3c3b6e" />{Array.from({ length: 12 }, (_, i) => <circle key={i} cx={w * 0.05 + (i % 4) * w * 0.1} cy={h * 0.07 + Math.floor(i / 4) * h * 0.15} r={w * 0.018} fill="#fff" />)}</g>;
  if (code === "cn") body = <g><rect width={w} height={h} fill="#de2910" />{star(w * 0.17, h * 0.27, h * 0.16, "#ffde00")}{[[0.33, 0.1], [0.4, 0.2], [0.4, 0.35], [0.33, 0.45]].map(([a, b], i) => <g key={i}>{star(w * a, h * b, h * 0.05, "#ffde00")}</g>)}</g>;
  if (code === "fr") body = <g><rect width={w / 3} height={h} fill="#0055a4" /><rect x={w / 3} width={w / 3} height={h} fill="#fff" /><rect x={(2 * w) / 3} width={w / 3} height={h} fill="#ef4135" /></g>;
  if (code === "uk") body = <g><rect width={w} height={h} fill="#012169" /><path d={`M 0 0 L ${w} ${h} M ${w} 0 L 0 ${h}`} stroke="#fff" strokeWidth={h * 0.2} /><path d={`M 0 0 L ${w} ${h} M ${w} 0 L 0 ${h}`} stroke="#c8102e" strokeWidth={h * 0.07} /><path d={`M ${w / 2} 0 V ${h} M 0 ${h / 2} H ${w}`} stroke="#fff" strokeWidth={h * 0.32} /><path d={`M ${w / 2} 0 V ${h} M 0 ${h / 2} H ${w}`} stroke="#c8102e" strokeWidth={h * 0.18} /></g>;
  if (code === "in") body = <g><rect width={w} height={h / 3} fill="#ff9933" /><rect y={h / 3} width={w} height={h / 3} fill="#fff" /><rect y={(2 * h) / 3} width={w} height={h / 3} fill="#138808" /><circle cx={w / 2} cy={h / 2} r={h * 0.13} fill="none" stroke="#000080" strokeWidth={h * 0.03} /></g>;
  if (code === "pk") body = <g><rect width={w} height={h} fill="#01411c" /><rect width={w * 0.25} height={h} fill="#fff" /><circle cx={w * 0.62} cy={h * 0.5} r={h * 0.27} fill="#fff" /><circle cx={w * 0.67} cy={h * 0.44} r={h * 0.24} fill="#01411c" />{star(w * 0.73, h * 0.35, h * 0.09, "#fff")}</g>;
  if (code === "il") body = <g><rect width={w} height={h} fill="#fff" /><rect y={h * 0.1} width={w} height={h * 0.13} fill="#0038b8" /><rect y={h * 0.77} width={w} height={h * 0.13} fill="#0038b8" /><path d={`M ${w / 2} ${h * 0.3} L ${w / 2 + h * 0.17} ${h * 0.6} L ${w / 2 - h * 0.17} ${h * 0.6} Z M ${w / 2} ${h * 0.7} L ${w / 2 + h * 0.17} ${h * 0.4} L ${w / 2 - h * 0.17} ${h * 0.4} Z`} fill="none" stroke="#0038b8" strokeWidth={h * 0.04} /></g>;
  if (code === "kp") body = <g><rect width={w} height={h} fill="#024fa2" /><rect y={h * 0.17} width={w} height={h * 0.66} fill="#fff" /><rect y={h * 0.2} width={w} height={h * 0.6} fill="#ed1c27" /><circle cx={w * 0.36} cy={h / 2} r={h * 0.2} fill="#fff" />{star(w * 0.36, h / 2, h * 0.19, "#ed1c27")}</g>;
  if (code === "eu") body = <g><rect width={w} height={h} fill="#003399" />{Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return <g key={i}>{star(w / 2 + Math.cos(a) * h * 0.33, h / 2 + Math.sin(a) * h * 0.33, h * 0.06, "#ffcc00")}</g>; })}</g>;
  if (code === "sy") body = <g><rect width={w} height={h / 3} fill="#ce1126" /><rect y={h / 3} width={w} height={h / 3} fill="#fff" /><rect y={(2 * h) / 3} width={w} height={h / 3} fill="#000" />{star(w * 0.36, h / 2, h * 0.12, "#007a3d")}{star(w * 0.64, h / 2, h * 0.12, "#007a3d")}</g>;
  if (code === "ua") body = <g><rect width={w} height={h / 2} fill="#0057b7" /><rect y={h / 2} width={w} height={h / 2} fill="#ffd700" /></g>;
  if (code === "ir") body = <g><rect width={w} height={h / 3} fill="#239f40" /><rect y={h / 3} width={w} height={h / 3} fill="#fff" /><rect y={(2 * h) / 3} width={w} height={h / 3} fill="#da0000" /><circle cx={w / 2} cy={h / 2} r={h * 0.11} fill="none" stroke="#da0000" strokeWidth={h * 0.04} /></g>;
  if (code === "va") body = <g><rect width={w / 2} height={h} fill="#ffe000" /><rect x={w / 2} width={w / 2} height={h} fill="#fff" /><circle cx={w * 0.75} cy={h / 2} r={h * 0.16} fill="none" stroke="#c8a030" strokeWidth={h * 0.05} /></g>;
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs><clipPath id={id}><rect width={w} height={h} rx={w * 0.06} /></clipPath></defs>
      <g clipPath={`url(#${id})`}>{body}</g>
      <rect width={w} height={h} rx={w * 0.06} fill="none" stroke={INK} strokeWidth={Math.max(2, w * 0.03)} />
    </g>
  );
};

// a flag on a pole that waves (code as in MiniFlag); x,y = foot of the pole
export const PoleFlag: React.FC<{ code: string; x: number; y: number; h?: number; w?: number; t: number }> = ({ code, x, y, h = 520, w = 220, t }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M 0 0 V ${-h}`} stroke="#8a8a8a" strokeWidth={10} strokeLinecap="round" />
    <circle cx={0} cy={-h - 8} r={11} fill="#d8b45a" stroke={INK} strokeWidth={3} />
    <g transform={`translate(6 ${-h}) skewY(${Math.sin(t * 2.2) * 4})`}><MiniFlag code={code} w={w} /></g>
  </g>
);
