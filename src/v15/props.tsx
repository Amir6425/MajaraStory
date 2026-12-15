import React from "react";
import { INK } from "../v07/props";

// Props for V15 (who made the Taliban, 1989–2021). Vehicles face +x (drive / fly to the right, nose first).

// ── T-55: the Soviet tank both sides used in Afghanistan. Side view, faces +x. Low dome turret, long gun with the
// bore evacuator two-thirds along, five big road wheels, no return rollers, a fuel drum on the back.
export const T55: React.FC<{ x: number; y: number; s?: number; t?: number; color?: string; flip?: boolean; dust?: boolean; rope?: number; gun?: number }> = ({ x, y, s = 1, t = 0, color = "#5e6146", flip, dust, rope = 0, gun = 0 }) => {
  const dark = "#3e402e";
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={6} rx={300} ry={16} fill="#000" opacity={0.25} />
      {dust && Array.from({ length: 5 }, (_, i) => { const k = ((t * 1.6 + i / 5) % 1); return <circle key={i} cx={-280 - k * 220} cy={-30 - k * 60} r={30 + k * 70} fill="#c8b48a" opacity={0.45 * (1 - k)} />; })}
      {/* track run and road wheels */}
      <path d="M -270 -96 L 260 -96 Q 300 -96 290 -60 L 260 -8 H -250 L -290 -60 Q -300 -96 -270 -96 Z" fill="#2a2a26" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {Array.from({ length: 26 }, (_, i) => { const k = ((i / 26 + t * 0.6) % 1); return <rect key={i} x={-250 + k * 510} y={-14} width={10} height={8} fill="#4a4a42" />; })}
      {[-190, -100, -10, 80, 170].map((cx) => (
        <g key={cx} transform={`translate(${cx} -48)`}>
          <circle r={42} fill="#4a4c3a" stroke={INK} strokeWidth={4} />
          <circle r={30} fill="none" stroke={dark} strokeWidth={4} />
          <circle r={10} fill="#2a2a24" />
          {[0, 1, 2, 3, 4, 5].map((j) => <circle key={j} cx={Math.cos(j * 1.05 + t * 8) * 20} cy={Math.sin(j * 1.05 + t * 8) * 20} r={3} fill="#2a2a24" />)}
        </g>
      ))}
      <circle cx={250} cy={-64} r={22} fill="#3a3a32" stroke={INK} strokeWidth={3} />
      <circle cx={-262} cy={-64} r={20} fill="#3a3a32" stroke={INK} strokeWidth={3} />
      {/* hull, sloped glacis to the front (+x) */}
      <path d="M -290 -100 L -290 -150 L 200 -150 L 296 -104 L 290 -96 L -284 -96 Z" fill={color} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M -280 -150 L 200 -150" stroke={dark} strokeWidth={4} />
      {[-240, -120, 0, 120].map((bx) => <rect key={bx} x={bx} y={-148} width={90} height={22} fill="#565a40" stroke={INK} strokeWidth={2.5} />)}
      {/* fuel drums on the back */}
      <g transform="translate(-268 -172)"><rect x={-30} y={-28} width={60} height={56} rx={10} fill="#5a5c44" stroke={INK} strokeWidth={4} /><path d="M -30 -8 H 30 M -30 10 H 30" stroke={dark} strokeWidth={3} /></g>
      <rect x={210} y={-140} width={22} height={14} fill="#fff6c8" stroke={INK} strokeWidth={2} />
      {/* turret: low rounded dome */}
      <path d="M -150 -150 C -150 -230 -80 -262 10 -262 C 100 -262 150 -230 156 -150 Z" fill={color} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M -120 -190 C -60 -232 60 -238 130 -196" stroke="#000" strokeWidth={3} opacity={0.15} fill="none" />
      <path d="M -60 -262 L -60 -282 L 10 -282 L 10 -262" fill={color} stroke={INK} strokeWidth={4} />
      <ellipse cx={-25} cy={-284} rx={40} ry={8} fill="#4a4c38" stroke={INK} strokeWidth={3} />
      <rect x={40} y={-276} width={36} height={20} rx={4} fill="#3a3c2c" stroke={INK} strokeWidth={3} />
      {/* DShK on the loader's hatch */}
      <path d="M -40 -290 L 40 -306" stroke="#222" strokeWidth={7} strokeLinecap="round" />
      {/* gun with the bore evacuator */}
      <g transform={`rotate(${-gun} 140 -210)`}>
        <rect x={136} y={-222} width={46} height={26} rx={6} fill={color} stroke={INK} strokeWidth={4} />
        <rect x={180} y={-216} width={330} height={14} fill="#4e523a" stroke={INK} strokeWidth={4} />
        <rect x={380} y={-222} width={40} height={26} rx={10} fill="#4e523a" stroke={INK} strokeWidth={4} />
        {rope > 0 && (
          <g opacity={rope}>
            {/* a rope tied round the barrel, hanging down in a noose */}
            <path d="M 464 -210 C 470 -160 462 -110 466 -60" stroke="#b89a64" strokeWidth={7} fill="none" />
            <ellipse cx={466} cy={-40} rx={18} ry={24} fill="none" stroke="#b89a64" strokeWidth={7} />
            <path d="M 456 -214 h 20 M 456 -204 h 20" stroke="#8a7044" strokeWidth={4} />
          </g>
        )}
      </g>
    </g>
  );
};

// ── 125cc motorbike (Honda CG type, the commonest bike in Afghanistan), faces +x; a rider sits on it when `rider`.
export const Motorbike: React.FC<{ x: number; y: number; s?: number; t?: number; flip?: boolean; color?: string; children?: React.ReactNode }> = ({ x, y, s = 1, t = 0, flip, color = "#a8222a", children }) => {
  const wheel = (cx: number) => (
    <g transform={`translate(${cx} -58)`}>
      <circle r={58} fill="#1c1c1c" stroke={INK} strokeWidth={5} />
      <circle r={40} fill="none" stroke="#5a5a5a" strokeWidth={3} />
      {Array.from({ length: 9 }, (_, i) => { const a = i * 0.7 + t * 14; return <path key={i} d={`M 0 0 L ${Math.cos(a) * 40} ${Math.sin(a) * 40}`} stroke="#9a9a9a" strokeWidth={2} />; })}
      <circle r={10} fill="#9a9a9a" stroke={INK} strokeWidth={2} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={4} rx={180} ry={10} fill="#000" opacity={0.25} />
      {wheel(-120)}{wheel(130)}
      {/* rear mudguard, frame, tank, seat, engine, exhaust */}
      <path d="M -190 -100 Q -120 -140 -60 -108" stroke="#2a2a2a" strokeWidth={10} fill="none" strokeLinecap="round" />
      <path d="M -120 -58 L -40 -120 L 60 -120 L 20 -58 Z" fill="none" stroke="#2a2a2a" strokeWidth={10} strokeLinejoin="round" />
      <rect x={-50} y={-90} width={80} height={52} rx={10} fill="#6a6a6a" stroke={INK} strokeWidth={4} />
      <path d="M -40 -50 L -190 -60" stroke="#b8b8b8" strokeWidth={14} strokeLinecap="round" />
      <path d="M -40 -50 L -190 -60" stroke={INK} strokeWidth={2} opacity={0.4} />
      <path d="M -150 -128 H -20 L -10 -112 H -150 Z" fill="#1a1a1a" stroke={INK} strokeWidth={4} />
      <path d="M -20 -126 C -10 -160 70 -164 90 -130 L 70 -112 H -10 Z" fill={color} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 0 -140 C 20 -150 50 -150 70 -138" stroke="#fff" strokeWidth={4} opacity={0.45} fill="none" />
      {/* forks to the front wheel, handlebar, headlight */}
      <path d="M 92 -168 L 130 -58" stroke="#b8b8b8" strokeWidth={10} strokeLinecap="round" />
      <path d="M 70 -186 L 116 -176" stroke="#2a2a2a" strokeWidth={8} strokeLinecap="round" />
      <circle cx={118} cy={-150} r={16} fill="#fff6c8" stroke={INK} strokeWidth={4} />
      <path d="M 96 -104 Q 130 -132 172 -98" stroke={color} strokeWidth={10} fill="none" strokeLinecap="round" />
      {children}
    </g>
  );
};

// ── a warlord's checkpoint: a chain across the road between two oil drums, a sandbag wall and a little shed
export const Checkpoint: React.FC<{ x: number; y: number; s?: number; chain?: number }> = ({ x, y, s = 1, chain = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-400} y={-230} width={170} height={230} fill="#b89a72" stroke={INK} strokeWidth={5} />
    <path d="M -420 -230 L -315 -290 L -210 -230 Z" fill="#7a6a54" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-360} y={-170} width={50} height={40} fill="#2a2420" stroke={INK} strokeWidth={3} />
    <rect x={-300} y={-120} width={50} height={120} fill="#4a3a2a" stroke={INK} strokeWidth={3} />
    {[0, 1, 2].map((r) => Array.from({ length: 5 - r }, (_, i) => <ellipse key={`${r}${i}`} cx={-200 + i * 50 + r * 25} cy={-20 - r * 34} rx={28} ry={18} fill="#a89a72" stroke={INK} strokeWidth={3} />))}
    {[-60, 380].map((dx) => <g key={dx} transform={`translate(${dx} 0)`}><rect x={-34} y={-110} width={68} height={110} rx={8} fill={dx < 0 ? "#2a4a6a" : "#8a2a22"} stroke={INK} strokeWidth={4} /><path d="M -34 -74 H 34 M -34 -36 H 34" stroke={INK} strokeWidth={3} opacity={0.5} /></g>)}
    {/* the chain, with a rag tied in the middle */}
    <path d={`M -40 -96 Q 160 ${-96 + 60 * chain} 360 -96`} stroke="#3a3a3a" strokeWidth={6} fill="none" strokeDasharray="14 6" />
    <path d={`M 156 ${-66 + 30 * chain} l -14 36 l 30 -6 Z`} fill="#c4161c" stroke={INK} strokeWidth={2} />
  </g>
);

// ── Kandahar: low mud-brick houses with domed roofs and qala walls, palms, the brown hills behind
export const MudTown: React.FC<{ y: number; dusk?: boolean; night?: boolean; lit?: number }> = ({ y, dusk, night, lit = 0 }) => {
  const hill = night ? "#2a2830" : dusk ? "#8a6a5a" : "#b89a72", c1 = night ? "#4a4038" : "#c8a87a", c2 = night ? "#3a322c" : "#b08f62";
  return (
    <g>
      <path d={`M -100 ${y - 260} L 120 ${y - 440} L 260 ${y - 330} L 470 ${y - 520} L 640 ${y - 360} L 820 ${y - 480} L 1180 ${y - 300} V ${y} H -100 Z`} fill={hill} />
      <path d={`M -100 ${y - 200} L 180 ${y - 320} L 380 ${y - 250} L 560 ${y - 360} L 760 ${y - 260} L 1180 ${y - 340} V ${y} H -100 Z`} fill={night ? "#34303a" : dusk ? "#9a7a62" : "#c4a67e"} />
      {Array.from({ length: 3 }, (_, r) => Array.from({ length: 9 - r }, (_, i) => {
        const hx = -40 + i * 130 + r * 60 + ((i * 29 + r * 7) % 30), hy = y - r * 70;
        const ww = 100 + ((i + r) % 3) * 20, hh = 70 + ((i * 3 + r) % 3) * 18;
        const dome = (i + r) % 2 === 0;
        return (
          <g key={`${r}-${i}`}>
            <rect x={hx} y={hy - hh} width={ww} height={hh} fill={r % 2 ? c2 : c1} stroke={INK} strokeWidth={3} />
            {dome && [0, 1].map((d) => <path key={d} d={`M ${hx + 6 + d * ww / 2} ${hy - hh} Q ${hx + ww / 4 + d * ww / 2} ${hy - hh - 44} ${hx + ww / 2 - 6 + d * ww / 2} ${hy - hh} Z`} fill={r % 2 ? c2 : c1} stroke={INK} strokeWidth={3} />)}
            <path d={`M ${hx + ww / 2 - 12} ${hy} V ${hy - 34} Q ${hx + ww / 2} ${hy - 46} ${hx + ww / 2 + 12} ${hy - 34} V ${hy} Z`} fill={lit > 0 && (i + r) % 3 ? "#ffd27a" : "#3a2a20"} opacity={lit > 0 && (i + r) % 3 ? lit : 0.85} />
          </g>
        );
      })).reverse()}
      <rect x={-100} y={y - 4} width={1280} height={30} fill={night ? "#3a3430" : "#a8905e"} />
    </g>
  );
};
export const Palm: React.FC<{ x: number; y: number; s?: number; t?: number; c?: string }> = ({ x, y, s = 1, t = 0, c = "#4a6a32" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 0 Q 10 -160 -6 -320" stroke="#7a5a3a" strokeWidth={22} fill="none" />
    {Array.from({ length: 7 }, (_, i) => { const a = -170 + i * 28 + Math.sin(t * 2 + i) * 3; const r = (a * Math.PI) / 180; return <path key={i} d={`M -6 -320 Q ${-6 + Math.cos(r) * 70} ${-340 + Math.sin(r) * 70} ${-6 + Math.cos(r) * 140} ${-300 + Math.sin(r) * 80}`} stroke={c} strokeWidth={14} fill="none" strokeLinecap="round" />; })}
  </g>
);

// ── the shrine of the Cloak (Kherqa Sharif) in Kandahar: white walls, a blue-tiled dome, a flat roof to stand on
export const Shrine: React.FC<{ x: number; y: number; s?: number; night?: boolean }> = ({ x, y, s = 1, night }) => {
  const wall = night ? "#7a746a" : "#efe8d8", tile = night ? "#2a4a6a" : "#2f6fa8";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-320} y={-260} width={640} height={260} fill={wall} stroke={INK} strokeWidth={5} />
      <rect x={-330} y={-280} width={660} height={24} fill={night ? "#5a564e" : "#d8cfb8"} stroke={INK} strokeWidth={4} />
      {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${-260 + i * 120} -20 V -170 Q ${-230 + i * 120} -220 ${-200 + i * 120} -170 V -20 Z`} fill={tile} stroke={INK} strokeWidth={4} />)}
      {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${-252 + i * 120} -168 Q ${-230 + i * 120} -206 ${-208 + i * 120} -168`} stroke="#e8c24a" strokeWidth={4} fill="none" />)}
      <rect x={-120} y={-420} width={240} height={140} fill={wall} stroke={INK} strokeWidth={5} />
      <path d="M -130 -420 C -130 -560 130 -560 130 -420 Z" fill={tile} stroke={INK} strokeWidth={5} />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-110 + i * 44} -424 Q ${-100 + i * 40} -500 0 -540`} stroke="#8ac0e8" strokeWidth={3} fill="none" opacity={0.6} />)}
      <path d="M 0 -546 V -600 M -10 -590 Q 0 -610 10 -590" stroke="#d4af37" strokeWidth={6} fill="none" />
      {[-300, 300].map((mx) => <g key={mx}><rect x={mx - 18} y={-520} width={36} height={260} fill={wall} stroke={INK} strokeWidth={4} /><path d={`M ${mx - 22} -520 Q ${mx} -570 ${mx + 22} -520 Z`} fill={tile} stroke={INK} strokeWidth={4} /></g>)}
    </g>
  );
};

// ── the UN compound in Kabul: a wall with a gate, the light-blue UN sign
export const UNCompound: React.FC<{ x: number; y: number; s?: number; open?: number; night?: boolean }> = ({ x, y, s = 1, open = 0, night }) => {
  const c = night ? "#5a5650" : "#d8ceb8";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-260} y={-380} width={520} height={220} fill={night ? "#4a4640" : "#ece4d0"} stroke={INK} strokeWidth={5} />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-230 + i * 80} y={-350} width={46} height={60} fill={night ? "#ffd27a" : "#5a6a7a"} opacity={night ? 0.7 : 1} stroke={INK} strokeWidth={3} />)}
      <rect x={-500} y={-200} width={1000} height={200} fill={c} stroke={INK} strokeWidth={5} />
      <path d="M -500 -200 H 500" stroke="#8a8274" strokeWidth={8} />
      {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M ${-490 + i * 34} -204 l 10 -16 l 10 16`} stroke="#5a5a5a" strokeWidth={2.5} fill="none" />)}
      {/* gate */}
      <rect x={-110} y={-170} width={220} height={170} fill="#2a2a2a" />
      <rect x={-110} y={-170} width={110 * (1 - open)} height={170} fill="#4a5a6a" stroke={INK} strokeWidth={4} />
      <rect x={110 - 110 * (1 - open)} y={-170} width={110 * (1 - open)} height={170} fill="#4a5a6a" stroke={INK} strokeWidth={4} />
      {/* UN sign */}
      <g transform="translate(-330 -120)">
        <rect x={-90} y={-50} width={180} height={100} rx={8} fill="#5b92e5" stroke={INK} strokeWidth={4} />
        <circle cx={0} cy={-2} r={30} fill="none" stroke="#fff" strokeWidth={4} />
        <path d="M -30 -2 H 30 M 0 -32 V 28 M -20 -24 Q 0 -2 -20 20 M 20 -24 Q 0 -2 20 20" stroke="#fff" strokeWidth={2.5} fill="none" />
        <path d="M -42 26 Q -46 -20 -20 -38 M 42 26 Q 46 -20 20 -38" stroke="#fff" strokeWidth={4} fill="none" />
      </g>
      <text x={330} y={-100} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={900} fontSize={70} fill="#5b92e5" stroke={INK} strokeWidth={2}>UN</text>
    </g>
  );
};

// ── madrasa: a room with pointed arches, a rug and low reading stands (rehal)
export const Madrasa: React.FC<{ dim?: number }> = ({ dim = 0 }) => (
  <g>
    <rect x={0} y={0} width={1080} height={1920} fill="#d8c09a" />
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${180 + i * 360} 0)`}>
        <path d="M -130 1100 V 520 Q -130 360 0 300 Q 130 360 130 520 V 1100 Z" fill="#8ab0c8" stroke={INK} strokeWidth={6} />
        <path d="M -130 1100 V 520 Q -130 360 0 300 Q 130 360 130 520 V 1100" fill="none" stroke="#2f6fa8" strokeWidth={16} />
        <path d="M -100 1000 V 560 Q -100 420 0 370 Q 100 420 100 560 V 1000" fill="none" stroke="#e8c24a" strokeWidth={4} />
        {Array.from({ length: 4 }, (_, k) => <path key={k} d={`M -100 ${640 + k * 90} H 100`} stroke="#5a7a8a" strokeWidth={3} opacity={0.4} />)}
      </g>
    ))}
    <rect x={0} y={1100} width={1080} height={820} fill="#7a2a22" />
    <rect x={60} y={1140} width={960} height={500} fill="none" stroke="#e8c24a" strokeWidth={8} />
    <rect x={100} y={1180} width={880} height={420} fill="none" stroke="#1d3a5a" strokeWidth={14} />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${180 + i * 100} 1300 l 30 40 l -30 40 l -30 -40 Z`} fill="#e8c24a" opacity={0.6} />)}
    {dim > 0 && <rect x={0} y={0} width={1080} height={1920} fill="#000" opacity={dim} />}
  </g>
);
// a rehal (X-shaped wooden book stand) with an open book
export const Rehal: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -60 0 L 60 -80 M 60 0 L -60 -80" stroke="#7a4a26" strokeWidth={14} strokeLinecap="round" />
    <path d="M -70 -84 Q -35 -100 0 -84 Q 35 -100 70 -84 L 70 -64 Q 35 -80 0 -64 Q -35 -80 -70 -64 Z" fill="#f4efe2" stroke={INK} strokeWidth={4} />
    <path d="M -60 -80 h 50 M -60 -74 h 50 M 10 -80 h 50 M 10 -74 h 50" stroke="#5a4a3a" strokeWidth={2} />
  </g>
);

// ── banned things: a 1990s TV set, a cassette tape, a kite
export const TVSet: React.FC<{ x: number; y: number; s?: number; on?: number; broken?: number }> = ({ x, y, s = 1, on = 1, broken = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-120} y={-100} width={240} height={190} rx={18} fill="#4a3a2a" stroke={INK} strokeWidth={6} />
    <rect x={-100} y={-80} width={160} height={130} rx={14} fill={on ? "#8ab8c8" : "#2a3438"} stroke={INK} strokeWidth={4} />
    {on > 0 && Array.from({ length: 6 }, (_, i) => <path key={i} d={`M -96 ${-70 + i * 22} H 56`} stroke="#fff" strokeWidth={3} opacity={0.3} />)}
    {broken > 0 && <path d="M -60 -70 L -20 -20 L -50 10 L 0 40 M -20 -20 L 30 -40" stroke="#fff" strokeWidth={4} opacity={broken} fill="none" />}
    {[-60, -20].map((cy) => <circle key={cy} cx={90} cy={cy} r={10} fill="#d4af37" stroke={INK} strokeWidth={2} />)}
    <path d="M -30 -100 L -70 -170 M 30 -100 L 70 -170" stroke="#3a3a3a" strokeWidth={5} />
    <path d="M -90 90 L -100 120 M 90 90 L 100 120" stroke={INK} strokeWidth={8} />
  </g>
);
export const Cassette: React.FC<{ x: number; y: number; s?: number; rot?: number; tape?: number }> = ({ x, y, s = 1, rot = 0, tape = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {tape > 0 && <path d={`M -40 30 C -80 ${80 + tape * 60} 60 ${40 + tape * 90} ${100 + tape * 40} ${120 + tape * 30} C 140 ${160 + tape * 20} 0 ${180 + tape * 40} -60 ${150 + tape * 60}`} stroke="#3a2a1a" strokeWidth={5} fill="none" />}
    <rect x={-130} y={-80} width={260} height={160} rx={12} fill="#2a2a2e" stroke={INK} strokeWidth={6} />
    <rect x={-100} y={-60} width={200} height={70} rx={6} fill="#f4efe2" stroke={INK} strokeWidth={3} />
    <path d="M -86 -40 H 86" stroke="#c4161c" strokeWidth={6} />
    {[-50, 50].map((cx) => <g key={cx}><circle cx={cx} cy={-22} r={20} fill="#fff" stroke={INK} strokeWidth={3} /><circle cx={cx} cy={-22} r={8} fill="#2a2a2e" /></g>)}
    <path d="M -70 80 L -50 40 H 50 L 70 80" fill="#3a3a40" stroke={INK} strokeWidth={4} />
  </g>
);
export const Kite: React.FC<{ x: number; y: number; s?: number; t?: number; c?: string; string?: boolean }> = ({ x, y, s = 1, t = 0, c = "#e8c24a", string = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${Math.sin(t * 3) * 8}) scale(${s})`}>
    {string && <path d={`M 0 110 Q ${-60 + Math.sin(t * 2) * 20} 300 -200 600`} stroke="#fff" strokeWidth={2.5} fill="none" opacity={0.8} />}
    <path d="M 0 -110 L 90 0 L 0 110 L -90 0 Z" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 0 -110 L 0 110 M -90 0 H 90" stroke={INK} strokeWidth={3} opacity={0.5} />
    <path d="M 0 -110 L 90 0 L 0 0 Z" fill="#c4161c" opacity={0.85} />
    <path d={`M 0 110 q ${10 + Math.sin(t * 6) * 8} 30 0 60 q -10 30 0 60`} stroke={c} strokeWidth={8} fill="none" />
  </g>
);

// ── a girls' school door: a blue door, a sign, a chain and padlock across it when `locked`
export const SchoolDoor: React.FC<{ x: number; y: number; s?: number; locked?: number }> = ({ x, y, s = 1, locked = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-360} y={-700} width={720} height={700} fill="#d8c8a6" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 6 }, (_, r) => Array.from({ length: 6 }, (_, c) => <rect key={`${r}${c}`} x={-360 + c * 120 + (r % 2) * 60} y={-700 + r * 116} width={120} height={116} fill="none" stroke="#b8a682" strokeWidth={2} />))}
    <rect x={-200} y={-540} width={400} height={540} fill="#2f6fa8" stroke={INK} strokeWidth={6} />
    <path d="M 0 -540 V 0" stroke={INK} strokeWidth={5} />
    {[-100, 100].map((cx) => [0, 1].map((r) => <rect key={`${cx}${r}`} x={cx - 70} y={-500 + r * 250} width={140} height={200} rx={6} fill="none" stroke="#1d4a7a" strokeWidth={6} />))}
    <rect x={-260} y={-660} width={520} height={90} rx={8} fill="#f4efe2" stroke={INK} strokeWidth={5} />
    <text x={0} y={-600} textAnchor="middle" direction="rtl" fontFamily="IRANSansX, sans-serif" fontWeight={900} fontSize={52} fill="#1d3a5a">مدرسه‌ی دخترانه</text>
    {locked > 0 && (
      <g opacity={locked}>
        <path d="M -220 -330 Q 0 -230 220 -330" stroke="#5a5a5a" strokeWidth={14} fill="none" strokeDasharray="22 8" />
        <path d="M -220 -250 Q 0 -350 220 -250" stroke="#5a5a5a" strokeWidth={14} fill="none" strokeDasharray="22 8" />
        <rect x={-40} y={-300} width={80} height={70} rx={10} fill="#c9a44a" stroke={INK} strokeWidth={5} />
        <path d="M -24 -300 V -330 Q 0 -360 24 -330 V -300" stroke="#8a8a8a" strokeWidth={10} fill="none" />
      </g>
    )}
  </g>
);

// ── B-52 bomber, side view, faces +x
export const B52: React.FC<{ x: number; y: number; s?: number; bombs?: number; t?: number }> = ({ x, y, s = 1, bombs = 0, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -300 -6 C -200 -26 160 -26 260 -14 C 300 -8 310 6 290 14 C 160 22 -200 22 -300 10 Z" fill="#8a9098" stroke={INK} strokeWidth={5} />
    <path d="M -290 -6 L -330 -120 L -290 -120 L -230 -10 Z" fill="#7a8088" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -280 4 L -340 30 L -250 14 Z" fill="#7a8088" stroke={INK} strokeWidth={4} />
    <path d="M -80 -4 L -200 70 L -130 70 L 40 4 Z" fill="#6e747c" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    {[-150, -110].map((ex) => <g key={ex}><rect x={ex - 30} y={40} width={50} height={16} rx={7} fill="#5a6068" stroke={INK} strokeWidth={3} /></g>)}
    <path d="M 240 -18 L 276 -8 L 240 -6 Z" fill="#2a3440" />
    {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={-160 + i * 50} cy={-4} r={4} fill="#3a4048" />)}
    {bombs > 0 && Array.from({ length: 6 }, (_, i) => { const k = ((t * 1.2 + i / 6) % 1); return <g key={i} transform={`translate(${-60 + i * 22 - k * 80} ${30 + k * 500})`} opacity={bombs}><ellipse rx={7} ry={16} fill="#3a3a3a" /></g>; })}
  </g>
);

// ── a grave mound with a green flag on a stick (the way graves are marked in southern Afghanistan)
export const Grave: React.FC<{ x: number; y: number; s?: number; t?: number; unknown?: boolean }> = ({ x, y, s = 1, t = 0, unknown }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -220 0 Q -200 -90 0 -96 Q 200 -90 220 0 Z" fill="#8a7458" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 10 }, (_, i) => <ellipse key={i} cx={-160 + i * 36} cy={-30 - Math.sin(i / 3) * 30} rx={16} ry={10} fill="#a89070" stroke={INK} strokeWidth={2} />)}
    <rect x={-160} y={-150} width={22} height={150} fill="#cfc6b0" stroke={INK} strokeWidth={3} />
    <path d="M 160 -96 V -330" stroke="#6a5a44" strokeWidth={6} />
    <path d={`M 160 -330 q 50 ${Math.sin(t * 4) * 8} 100 0 v 50 q -50 ${-Math.sin(t * 4) * 8} -100 0 Z`} fill="#2a8a3a" stroke={INK} strokeWidth={3} />
    {unknown && <text x={-149} y={-170} textAnchor="middle" fontFamily="Arial" fontWeight={900} fontSize={80} fill="#fff" stroke={INK} strokeWidth={3}>?</text>}
  </g>
);

// ── a Bedford "jingle truck": the painted Afghan/Pakistani lorry with chains and a high wooden crown over the cab.
// Faces +x.
export const JingleTruck: React.FC<{ x: number; y: number; s?: number; t?: number; flip?: boolean }> = ({ x, y, s = 1, t = 0, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <ellipse cx={0} cy={4} rx={290} ry={14} fill="#000" opacity={0.25} />
    {/* cargo body, painted panels */}
    <rect x={-290} y={-330} width={360} height={260} fill="#2f8a5a" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 4 }, (_, i) => <rect key={i} x={-276 + i * 86} y={-316} width={74} height={110} rx={8} fill={["#e8c24a", "#c4161c", "#2f6fa8", "#e86a2a"][i]} stroke={INK} strokeWidth={3} />)}
    {Array.from({ length: 4 }, (_, i) => <circle key={i} cx={-239 + i * 86} cy={-261} r={22} fill="#fff" stroke={INK} strokeWidth={3} opacity={0.85} />)}
    <rect x={-290} y={-190} width={360} height={40} fill="#e8c24a" stroke={INK} strokeWidth={3} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${-280 + i * 30} -170 l 10 -12 l 10 12 l -10 12 Z`} fill="#c4161c" />)}
    <path d="M -300 -150 H 80" stroke={INK} strokeWidth={4} />
    {/* chains hanging under the body */}
    {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M ${-280 + i * 22} -66 v ${18 + Math.sin(t * 9 + i) * 3}`} stroke="#c9a44a" strokeWidth={3} strokeDasharray="4 2" />)}
    {/* cab with the crown */}
    <path d="M 70 -70 V -250 L 200 -250 L 250 -160 L 262 -70 Z" fill="#e8dcc0" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 60 -250 Q 140 -360 214 -250 Z" fill="#c4161c" stroke={INK} strokeWidth={5} />
    <path d="M 80 -270 Q 140 -330 200 -270" stroke="#e8c24a" strokeWidth={6} fill="none" />
    <path d="M 120 -236 L 196 -236 L 236 -164 L 120 -164 Z" fill="#5a6a78" stroke={INK} strokeWidth={4} />
    <rect x={240} y={-120} width={26} height={22} fill="#fff6c8" stroke={INK} strokeWidth={2} />
    <path d="M 70 -110 H 262" stroke="#2f6fa8" strokeWidth={8} />
    {[-200, -40, 170].map((cx) => (
      <g key={cx} transform={`translate(${cx} -40)`}>
        <circle r={44} fill="#1f1d1a" stroke={INK} strokeWidth={5} /><circle r={18} fill="#c9a44a" stroke={INK} strokeWidth={3} />
        <path d={`M ${Math.cos(t * 10) * 16} ${Math.sin(t * 10) * 16} L ${-Math.cos(t * 10) * 16} ${-Math.sin(t * 10) * 16}`} stroke={INK} strokeWidth={3} />
      </g>
    ))}
  </g>
);

// ── Pakistan, in the v11 Afghanistan map projection (geo11), simplified
const PAK: [number, number][] = [[71.6, 36.7], [73.0, 36.9], [74.9, 37.1], [77.8, 35.5], [74.0, 34.0], [75.3, 32.3], [74.0, 30.5], [71.1, 27.9], [70.8, 24.2], [68.2, 23.7], [66.5, 25.4], [61.6, 25.2], [61.7, 26.6], [62.8, 28.3], [60.9, 29.8], [62.5, 29.3], [64.4, 29.6], [66.4, 30.0], [66.9, 31.3], [67.8, 31.6], [69.0, 31.6], [69.3, 32.0], [70.3, 33.4], [69.9, 34.0], [71.0, 34.4], [71.6, 35.2], [71.2, 36.0]];
const g11 = (lon: number, lat: number): [number, number] => [(lon - 58) * 54, (40 - lat) * 62 + 300];
export const pakPath = "M " + PAK.map(([lo, la]) => g11(lo, la).map((v) => v.toFixed(1)).join(" ")).join(" L ") + " Z";

// ── Pakistan flag (waving), hoist at x,y
export const PakFlag: React.FC<{ x: number; y: number; w: number; t?: number; pole?: boolean }> = ({ x, y, w, t = 0, pole = true }) => {
  const h = w * 0.66, wv = (px: number) => Math.sin(t * 3 + px / 60) * (px / w) * 10;
  const band = (x0: number, x1: number) => `M ${x0} ${wv(x0)} C ${(x0 * 2 + x1) / 3} ${wv((x0 * 2 + x1) / 3)} ${(x0 + x1 * 2) / 3} ${wv((x0 + x1 * 2) / 3)} ${x1} ${wv(x1)} L ${x1} ${h + wv(x1)} L ${x0} ${h + wv(x0)} Z`;
  const cx = w * 0.62, cy = h / 2 + wv(w * 0.62);
  return (
    <g transform={`translate(${x} ${y})`}>
      {pole && <path d={`M -8 -20 V ${h * 3}`} stroke="#8a7a5a" strokeWidth={10} strokeLinecap="round" />}
      <path d={band(0, w * 0.25)} fill="#fff" /><path d={band(w * 0.25, w)} fill="#01411c" />
      <circle cx={cx} cy={cy} r={h * 0.28} fill="#fff" /><circle cx={cx + h * 0.08} cy={cy - h * 0.06} r={h * 0.25} fill="#01411c" />
      <path d={`M ${cx + h * 0.16} ${cy - h * 0.22} l ${h * 0.03} ${h * 0.07} l ${h * 0.07} 0 l ${-h * 0.055} ${h * 0.045} l ${h * 0.02} ${h * 0.07} l ${-h * 0.06} ${-h * 0.04} l ${-h * 0.06} ${h * 0.04} l ${h * 0.02} ${-h * 0.07} l ${-h * 0.055} ${-h * 0.045} l ${h * 0.07} 0 Z`} fill="#fff" />
      <path d={band(0, w)} fill="none" stroke={INK} strokeWidth={4} />
    </g>
  );
};

// ── a minbar seen from the side: a carved wooden stair up to a platform under a small domed canopy.
// x = centre of the top platform, y = floor. `front` draws only the two front canopy posts (put it over the
// person standing on the platform, at y - 300).
export const Minbar: React.FC<{ x: number; y: number; s?: number; front?: boolean }> = ({ x, y, s = 1, front }) => {
  const wood = "#7a4a26", dark = "#5a3418", gold = "#d4af37";
  if (front) return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-80, 80].map((px) => <g key={px}><rect x={px - 10} y={-660} width={20} height={360} fill={wood} stroke={INK} strokeWidth={4} /><rect x={px - 14} y={-330} width={28} height={20} fill={gold} stroke={INK} strokeWidth={3} /></g>)}
      <path d="M -96 -650 Q 0 -760 96 -650 Z" fill={wood} stroke={INK} strokeWidth={5} />
      <path d="M -60 -700 Q 0 -820 60 -700 Z" fill="#2f6f5a" stroke={INK} strokeWidth={5} />
      <path d="M 0 -800 V -840" stroke={gold} strokeWidth={6} /><circle cx={0} cy={-846} r={8} fill={gold} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={-120} cy={6} rx={260} ry={16} fill="#000" opacity={0.25} />
      <path d="M -380 0 L -380 -40 L -100 -300 L 100 -300 L 100 0 Z" fill={wood} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {/* carved lattice panel on the side of the stair */}
      <path d="M -330 -40 L -110 -244 L 60 -244 L 60 -30 Z" fill={dark} stroke={INK} strokeWidth={3} />
      {Array.from({ length: 6 }, (_, i) => Array.from({ length: 3 }, (_, j) => { const px = -270 + i * 56 + j * 10, py = -50 - j * 60 - i * 20; return py > -240 + (px + 110) * 0 && px > -320 + j * 60 ? <path key={`${i}${j}`} d={`M ${px} ${py} l 16 -16 l 16 16 l -16 16 Z`} fill="none" stroke={gold} strokeWidth={3} /> : null; }))}
      {/* the steps on top of the stair, the rail */}
      {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${-380 + i * 40} ${-40 - i * 37} h 40`} stroke={INK} strokeWidth={4} />)}
      <path d="M -390 -110 L -110 -370" stroke={wood} strokeWidth={14} strokeLinecap="round" />
      <path d="M -390 -110 L -110 -370" stroke={INK} strokeWidth={2} opacity={0.5} />
      {[-360, -280, -200].map((px, i) => <path key={px} d={`M ${px} ${-128 - i * 74} V ${-60 - i * 74}`} stroke={wood} strokeWidth={8} />)}
      {/* arched door at the foot */}
      <path d="M -400 0 V -120 Q -360 -170 -320 -120 V 0" fill="none" stroke={wood} strokeWidth={16} />
      <path d="M -400 -120 Q -360 -170 -320 -120" fill="none" stroke={gold} strokeWidth={4} />
      {/* back posts of the canopy */}
      {[-80, 80].map((px) => <rect key={px} x={px - 8} y={-650} width={16} height={350} fill={dark} stroke={INK} strokeWidth={3} />)}
      <rect x={-100} y={-310} width={200} height={14} fill={gold} stroke={INK} strokeWidth={3} />
    </g>
  );
};
