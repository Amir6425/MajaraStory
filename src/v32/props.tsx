import React from "react";

// Props and sets for V32 (Saydnaya military prison, north of Damascus). Layout from the satellite photos and the
// Amnesty / Forensic Architecture reconstruction (2016): the Red Building is a three-winged star around a central
// hub tower (political detainees), the White Building an L-shaped block (soldiers), both inside a walled compound on
// a bare hilltop with watchtowers.
//   PrisonAerial — the compound from above at an angle: the red three-winged building, the white L block, the walls,
//                  towers and the access road winding up the hill. night 0..1 darkens it and lights the lamps.
//   PrisonHill   — the hill from the road at dusk / night: the compound's wall, towers and the red building's roofs.
//                  beam 0..1 sweeps a searchlight.
//   Corridor     — a red-building corridor: steel cell doors, each with a food slot at the bottom, a bare bulb;
//                  open (0..1) the near door's slot, food = a spilled tray in front of it.
//   CellInterior — inside a crowded collective cell: high barred window with a light shaft, rows of hunched
//                  silhouettes along the walls (n), a door with the slot.
//   CourtDesk    — the field court: a bare desk with a stack of files, a stamp, a lamp, the Baath flag behind.
//   NightTruck   — a closed military truck (side view), headlights on; t moves the wheels.
//   Report       — a printed report cover (the Amnesty report of Feb 2017), title text.
//   IronPress    — the large steel press found in Dec 2024 (contested what it was for).
//   SaltRoom     — a bare room with heaps of coarse salt on the floor.
//   FilePile     — mounds of paper files, folders and ID photos spilling across a floor.
//   PrisonGate   — the compound's steel double gate in its wall; open 0..1 swings the leaves in.
//   PhotoSmall   — a small framed portrait (child of the Mother's photo) drawn from a face colour.

const INK = "#1d1512";
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// three wings at 120° around a hub: one wing drawn as a long box, rotated
const Wing: React.FC<{ rot: number; len: number; w: number; fill: string; roof: string; night: number }> = ({ rot, len, w, fill, roof, night }) => (
  <g transform={`rotate(${rot})`}>
    <rect x={30} y={-w / 2} width={len} height={w} fill={fill} stroke={INK} strokeWidth={4} />
    <rect x={30} y={-w / 2 + 8} width={len - 8} height={w - 16} fill={roof} opacity={0.6} />
    {Array.from({ length: Math.floor(len / 34) }, (_, i) => <rect key={i} x={44 + i * 34} y={-w / 2 + 2} width={10} height={6} fill={night > 0.3 ? "#ffd27a" : "#3a2a20"} opacity={0.8} />)}
    <rect x={len + 16} y={-w / 2 - 8} width={30} height={w + 16} fill={fill} stroke={INK} strokeWidth={4} />
  </g>
);

export const PrisonAerial: React.FC<{ x: number; y: number; s?: number; night?: number }> = ({ x, y, s = 1, night = 0 }) => {
  const dim = night * 0.55;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* hill */}
      <ellipse cx={0} cy={40} rx={560} ry={300} fill="#b8a888" stroke="#8a7a5a" strokeWidth={4} />
      <ellipse cx={0} cy={20} rx={440} ry={220} fill="#c8b898" />
      {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={-520 + rnd(i) * 1040} cy={-240 + rnd(i + 50) * 540} r={4 + rnd(i + 3) * 6} fill="#7a7a4a" opacity={0.5} />)}
      {/* access road */}
      <path d="M -560 300 C -380 260 -300 200 -220 160 S -60 150 -20 120" stroke="#8a8478" strokeWidth={26} fill="none" />
      {/* compound wall (in perspective: a flattened polygon) */}
      <path d="M -360 -40 L 0 -190 L 380 -60 L 340 170 L -20 240 L -380 150 Z" fill="#a89c80" stroke="#6a5e48" strokeWidth={10} />
      {[[-360, -40], [0, -190], [380, -60], [340, 170], [-20, 240], [-380, 150]].map(([tx, ty], i) => <g key={i}><rect x={tx - 14} y={ty - 40} width={28} height={40} fill="#d8d0c0" stroke={INK} strokeWidth={3} /><rect x={tx - 20} y={ty - 50} width={40} height={12} fill="#6a5e48" stroke={INK} strokeWidth={3} /></g>)}
      {/* the white building: an L */}
      <path d="M 130 40 L 290 0 L 300 40 L 180 72 L 200 160 L 160 170 Z" fill="#ece8de" stroke={INK} strokeWidth={4} />
      {/* the red building: three wings around a hub */}
      <g transform="translate(-110 20) scale(1 0.62)">
        {[90, 210, 330].map((r) => <Wing key={r} rot={r} len={170} w={60} fill="#b8483a" roof="#8a2a22" night={night} />)}
        <circle r={52} fill="#c25a48" stroke={INK} strokeWidth={4} />
        <circle r={30} fill="#7a2a22" stroke={INK} strokeWidth={3} />
      </g>
      <g transform="translate(-110 20)"><rect x={-12} y={-70} width={24} height={70} fill="#c25a48" stroke={INK} strokeWidth={3} /><rect x={-20} y={-82} width={40} height={14} fill="#7a2a22" stroke={INK} strokeWidth={3} /></g>
      <rect x={-600} y={-320} width={1200} height={700} fill="#0a0e1c" opacity={dim} />
      {night > 0.3 && [[-360, -40], [0, -190], [380, -60], [340, 170], [-20, 240], [-380, 150]].map(([tx, ty], i) => <circle key={`l${i}`} cx={tx} cy={ty - 46} r={8} fill="#ffe8a0" opacity={night} />)}
    </g>
  );
};

export const PrisonHill: React.FC<{ y: number; night?: number; beam?: number }> = ({ y, night = 0.6, beam = 0 }) => {
  const sky0 = night > 0.5 ? "#0a0e22" : "#3a2a4a", sky1 = night > 0.5 ? "#2a2a44" : "#d88a5a";
  return (
    <g>
      <defs><linearGradient id="phsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky0} /><stop offset="1" stopColor={sky1} /></linearGradient></defs>
      <rect width={1080} height={y + 40} fill="url(#phsky)" />
      {night > 0.4 && Array.from({ length: 50 }, (_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 9) * y * 0.6} r={1.5 + rnd(i + 2) * 1.5} fill="#fff" opacity={0.6} />)}
      {/* far hills */}
      <path d={`M 0 ${y - 120} C 200 ${y - 200} 360 ${y - 150} 520 ${y - 210} S 860 ${y - 170} 1080 ${y - 230} V ${y + 40} H 0 Z`} fill="#2a2a34" />
      {/* the prison hill */}
      <path d={`M -40 ${y + 40} C 180 ${y - 120} 360 ${y - 330} 560 ${y - 340} S 940 ${y - 160} 1120 ${y + 40} Z`} fill="#4a4436" stroke="#2a261e" strokeWidth={4} />
      {/* wall and towers along the crest */}
      <path d={`M 260 ${y - 250} L 860 ${y - 250}`} stroke="#8a8270" strokeWidth={40} />
      <path d={`M 260 ${y - 270} L 860 ${y - 270}`} stroke="#5a5446" strokeWidth={6} strokeDasharray="10 8" />
      {/* red building roofs and hub tower behind the wall */}
      {[[380, 120], [520, 160], [700, 130]].map(([bx, bw], i) => <rect key={i} x={bx} y={y - 330} width={bw} height={70} fill="#8a3a2e" stroke={INK} strokeWidth={4} />)}
      <rect x={555} y={y - 420} width={50} height={160} fill="#9a4a3a" stroke={INK} strokeWidth={4} />
      <rect x={545} y={y - 440} width={70} height={26} fill="#5a2a22" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 8 }, (_, i) => <rect key={`w${i}`} x={392 + i * 52} y={y - 310} width={12} height={10} fill={night > 0.3 ? "#ffd27a" : "#2a1a14"} />)}
      {[260, 560, 860].map((tx, i) => <g key={`t${i}`} transform={`translate(${tx} ${y - 250})`}><rect x={-16} y={-90} width={32} height={90} fill="#9a9280" stroke={INK} strokeWidth={4} /><rect x={-28} y={-112} width={56} height={26} fill="#5a5446" stroke={INK} strokeWidth={4} /><circle cx={0} cy={-99} r={6} fill="#ffe8a0" opacity={night} /></g>)}
      {/* searchlight beam from the middle tower */}
      {beam > 0 && <path d={`M 560 ${y - 350} L ${560 + Math.sin(beam * 6) * 500 - 120} ${y + 40} L ${560 + Math.sin(beam * 6) * 500 + 120} ${y + 40} Z`} fill="#fff6c8" opacity={0.16} />}
      {/* road */}
      <path d={`M 1080 ${y + 30} C 900 ${y - 20} 820 ${y - 90} 760 ${y - 160}`} stroke="#2a2620" strokeWidth={22} fill="none" />
    </g>
  );
};

export const Corridor: React.FC<{ open?: number; food?: boolean; t?: number }> = ({ open = 0, food, t = 0 }) => {
  const VX = 540, VY = 760; // vanishing point
  const doors = [0, 1, 2, 3];
  const P = (x: number, z: number): [number, number] => { const k = 1 / (1 + z); return [VX + (x - VX) * k, VY + (0 - VY) * 0]; };
  void P;
  return (
    <g>
      <rect width={1080} height={1920} fill="#2a241e" />
      {/* floor, ceiling, walls in one-point perspective */}
      <path d={`M 0 1920 L ${VX - 90} ${VY + 120} L ${VX + 90} ${VY + 120} L 1080 1920 Z`} fill="#4a4238" />
      <path d={`M 0 0 L ${VX - 90} ${VY - 160} L ${VX + 90} ${VY - 160} L 1080 0 Z`} fill="#1e1a16" />
      <path d={`M 0 0 L ${VX - 90} ${VY - 160} L ${VX - 90} ${VY + 120} L 0 1920 Z`} fill="#6a5e4e" />
      <path d={`M 1080 0 L ${VX + 90} ${VY - 160} L ${VX + 90} ${VY + 120} L 1080 1920 Z`} fill="#5e5444" />
      <rect x={VX - 90} y={VY - 160} width={180} height={280} fill="#14100c" />
      {/* floor tiles */}
      {Array.from({ length: 10 }, (_, i) => { const k = Math.pow(i / 10, 1.8); const yy = VY + 120 + (1920 - VY - 120) * k; const hw = 90 + (540 - 90) * k; return <path key={i} d={`M ${VX - hw} ${yy} L ${VX + hw} ${yy}`} stroke="#2a241e" strokeWidth={2 + 3 * k} />; })}
      {/* cell doors on both walls, far to near */}
      {doors.map((i) => [-1, 1].map((side) => {
        const k0 = Math.pow((i + 0.2) / 4.4, 1.7), k1 = Math.pow((i + 0.9) / 4.4, 1.7);
        const x0 = VX + side * (90 + 450 * k0), x1 = VX + side * (90 + 450 * k1);
        const top0 = VY - 160 - (VY - 160) * k0 * 0.55, top1 = VY - 160 - (VY - 160) * k1 * 0.55;
        const bot0 = VY + 120 + (1920 - VY - 120) * k0 * 0.62, bot1 = VY + 120 + (1920 - VY - 120) * k1 * 0.62;
        const near = i === 3 && side === -1;
        const slotH = (bot1 - top1) * 0.07;
        return (
          <g key={`${i}${side}`}>
            <path d={`M ${x0} ${top0} L ${x1} ${top1} L ${x1} ${bot1} L ${x0} ${bot0} Z`} fill="#4a5258" stroke={INK} strokeWidth={3 + 2 * k1} />
            {[0.25, 0.5, 0.75].map((f) => <path key={f} d={`M ${x0} ${top0 + (bot0 - top0) * f} L ${x1} ${top1 + (bot1 - top1) * f}`} stroke="#2a3034" strokeWidth={2 + 2 * k1} />)}
            {/* food slot at the bottom */}
            <path d={`M ${x0 + (x1 - x0) * 0.2} ${bot0 - slotH * 2} L ${x0 + (x1 - x0) * 0.8} ${bot1 - slotH * 2} L ${x0 + (x1 - x0) * 0.8} ${bot1 - slotH} L ${x0 + (x1 - x0) * 0.2} ${bot0 - slotH} Z`} fill={near && open > 0 ? "#0a0806" : "#2a3034"} stroke={INK} strokeWidth={2} />
            {/* peephole hatch */}
            <rect x={Math.min(x0, x1) + Math.abs(x1 - x0) * 0.35} y={top1 + (bot1 - top1) * 0.25} width={Math.abs(x1 - x0) * 0.3} height={(bot1 - top1) * 0.06} fill="#22282c" />
          </g>
        );
      }))}
      {food && <g transform="translate(250 1660)"><ellipse cx={0} cy={0} rx={110} ry={26} fill="#5a5040" opacity={0.6} /><path d="M -90 -6 L 80 -6 L 70 10 L -80 10 Z" fill="#8a8a8a" stroke={INK} strokeWidth={3} />{[[-50, -14], [-10, -18], [30, -12], [60, 4], [-70, 8]].map(([fx, fy], i) => <ellipse key={i} cx={fx} cy={fy} rx={14} ry={7} fill={i % 2 ? "#d8c890" : "#a88a50"} stroke={INK} strokeWidth={2} />)}</g>}
      {/* bare bulb */}
      <path d={`M ${VX} 0 V 300`} stroke="#111" strokeWidth={4} />
      <circle cx={VX} cy={320} r={22} fill="#fff2b0" opacity={0.85 + 0.15 * Math.sin(t * 23)} />
      <circle cx={VX} cy={320} r={160} fill="#fff2b0" opacity={0.08} />
    </g>
  );
};

export const CellInterior: React.FC<{ n?: number; t?: number }> = ({ n = 14, t = 0 }) => (
  <g>
    <rect width={1080} height={1920} fill="#2e2822" />
    <path d="M 0 1300 L 1080 1300 L 1080 1920 L 0 1920 Z" fill="#3e362c" />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M 0 ${1300 + i * 110} H 1080`} stroke="#2a241e" strokeWidth={3} />)}
    {/* wall stains */}
    {Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={rnd(i) * 1080} cy={300 + rnd(i + 4) * 900} rx={40 + rnd(i + 8) * 60} ry={20 + rnd(i + 2) * 40} fill="#1a1612" opacity={0.25} />)}
    {/* high barred window and the light shaft */}
    <rect x={640} y={200} width={200} height={120} fill="#c8d4dc" stroke={INK} strokeWidth={6} />
    {[680, 720, 760, 800].map((x) => <path key={x} d={`M ${x} 200 V 320`} stroke="#2a2a2a" strokeWidth={10} />)}
    <path d="M 640 320 L 840 320 L 560 1500 L 220 1500 Z" fill="#fff6d8" opacity={0.1 + 0.02 * Math.sin(t)} />
    {/* rows of hunched figures along the back wall and the floor */}
    {Array.from({ length: n }, (_, i) => {
      const row = i < n / 2 ? 0 : 1, k = row ? i - Math.ceil(n / 2) : i;
      const x = 60 + k * (960 / Math.ceil(n / 2)) + row * 40, y = row ? 1560 : 1330, s = row ? 1.15 : 0.9;
      return (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`} opacity={row ? 1 : 0.85}>
          <path d="M -46 0 C -50 -70 -30 -110 0 -112 C 30 -110 50 -70 46 0 Z" fill={row ? "#5a5446" : "#4a4438"} stroke={INK} strokeWidth={3} />
          <ellipse cx={0} cy={-128} rx={24} ry={28} fill="#8a7458" stroke={INK} strokeWidth={3} />
          <path d="M -40 -40 Q 0 -10 40 -40" stroke={INK} strokeWidth={3} fill="none" opacity={0.6} />
        </g>
      );
    })}
    {/* the door on the left with its slot */}
    <rect x={40} y={760} width={230} height={540} fill="#4a5258" stroke={INK} strokeWidth={6} />
    <rect x={80} y={1240} width={150} height={30} fill="#14100c" stroke={INK} strokeWidth={3} />
    <rect x={110} y={860} width={90} height={24} fill="#22282c" />
  </g>
);

export const CourtDesk: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-300} y={-40} width={600} height={40} fill="#6a4a2a" stroke={INK} strokeWidth={5} />
    <rect x={-280} y={0} width={30} height={280} fill="#5a3e22" stroke={INK} strokeWidth={4} />
    <rect x={250} y={0} width={30} height={280} fill="#5a3e22" stroke={INK} strokeWidth={4} />
    <rect x={-250} y={0} width={500} height={160} fill="#5a3e22" stroke={INK} strokeWidth={4} />
    {/* stack of files */}
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-240 + (i % 2) * 6} y={-60 - i * 14} width={180} height={14} fill={["#d8c89a", "#c8b47a", "#e0d4aa"][i % 3]} stroke={INK} strokeWidth={2} />)}
    {/* open file and stamp */}
    <path d="M -20 -44 L 120 -44 L 130 -40 L -30 -40 Z" fill="#f0ead8" stroke={INK} strokeWidth={2} />
    <g transform="translate(190 -40)"><rect x={-18} y={-14} width={36} height={14} fill="#c22a2a" stroke={INK} strokeWidth={2} /><rect x={-6} y={-60} width={12} height={46} fill="#2a1a10" stroke={INK} strokeWidth={2} /><circle cx={0} cy={-64} r={14} fill="#2a1a10" stroke={INK} strokeWidth={2} /></g>
    {/* desk lamp */}
    <g transform="translate(250 -40)"><path d="M 0 0 L -20 -90 L 20 -130" stroke="#2a2a2a" strokeWidth={8} fill="none" /><path d="M 0 -150 L 50 -120 L 30 -100 Z" fill="#2a4a3a" stroke={INK} strokeWidth={3} /></g>
  </g>
);

export const NightTruck: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* headlight beam (nose to +x) */}
    <path d="M 390 -90 L 900 -170 L 900 20 Z" fill="#fff6c8" opacity={0.18} />
    <rect x={-380} y={-300} width={480} height={230} rx={10} fill="#4a4c38" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-340 + i * 80} -300 V -70`} stroke="#3a3c2a" strokeWidth={4} />)}
    <path d="M 110 -240 L 300 -240 L 390 -150 L 390 -70 L 110 -70 Z" fill="#55583e" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 150 -224 L 290 -224 L 360 -154 L 150 -154 Z" fill="#1a2028" stroke={INK} strokeWidth={4} />
    <rect x={-400} y={-80} width={810} height={30} fill="#2a2a20" stroke={INK} strokeWidth={4} />
    <circle cx={384} cy={-100} r={14} fill="#fff6c8" stroke={INK} strokeWidth={3} />
    {[-280, -140, 280].map((wx) => <g key={wx} transform={`translate(${wx} -40) rotate(${t * 360})`}><circle r={52} fill="#141414" stroke={INK} strokeWidth={4} /><circle r={22} fill="#5a5a4a" /><path d="M -22 0 H 22 M 0 -22 V 22" stroke="#2a2a2a" strokeWidth={5} /></g>)}
  </g>
);

export const Report: React.FC<{ w: number }> = ({ w }) => {
  const h = w * 1.41;
  return (
    <g>
      <rect x={6} y={8} width={w} height={h} fill="#000" opacity={0.3} />
      <rect x={0} y={0} width={w} height={h} fill="#ffe600" stroke={INK} strokeWidth={4} />
      <rect x={0} y={h * 0.42} width={w} height={h * 0.58} fill="#1a1a1a" />
      <text x={w * 0.08} y={h * 0.16} fontFamily="Oswald, 'Arial Narrow', sans-serif" fontWeight={700} fontSize={w * 0.105} fill="#111">HUMAN</text>
      <text x={w * 0.08} y={h * 0.27} fontFamily="Oswald, 'Arial Narrow', sans-serif" fontWeight={700} fontSize={w * 0.105} fill="#111">SLAUGHTERHOUSE</text>
      <text x={w * 0.08} y={h * 0.35} fontFamily="Arial, sans-serif" fontSize={w * 0.032} fill="#222">MASS HANGINGS AND EXTERMINATION AT SAYDNAYA</text>
      {/* rope silhouette over the dark half */}
      <path d={`M ${w * 0.5} ${h * 0.42} V ${h * 0.7}`} stroke="#ffe600" strokeWidth={w * 0.012} />
      <ellipse cx={w * 0.5} cy={h * 0.75} rx={w * 0.06} ry={w * 0.08} fill="none" stroke="#ffe600" strokeWidth={w * 0.012} />
      <text x={w * 0.08} y={h * 0.95} fontFamily="Arial, sans-serif" fontWeight={700} fontSize={w * 0.045} fill="#ffe600">FEBRUARY 2017</text>
    </g>
  );
};

export const IronPress: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-260} y={-40} width={520} height={60} fill="#3a3e42" stroke={INK} strokeWidth={5} />
    {[-220, 190].map((px) => <rect key={px} x={px} y={-640} width={30} height={600} fill="#5a6066" stroke={INK} strokeWidth={4} />)}
    <rect x={-260} y={-680} width={520} height={60} fill="#3a3e42" stroke={INK} strokeWidth={5} />
    <rect x={-40} y={-620} width={80} height={120 + k * 200} fill="#7a8086" stroke={INK} strokeWidth={4} />
    <rect x={-190} y={-500 + k * 200} width={380} height={50} fill="#4a5056" stroke={INK} strokeWidth={5} />
    <rect x={-190} y={-100} width={380} height={60} fill="#2a2e32" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={-180 + i * 72} cy={-650} r={8} fill="#8a9096" />)}
    <path d="M 200 -400 C 260 -400 280 -300 240 -200" stroke="#1a1a1a" strokeWidth={10} fill="none" />
  </g>
);

export const SaltRoom: React.FC = () => (
  <g>
    <rect width={1080} height={1920} fill="#3a342e" />
    <path d="M 0 1200 L 1080 1200 L 1080 1920 L 0 1920 Z" fill="#4a443c" />
    <path d="M 0 0 L 160 260 L 160 1200 L 0 1500 Z" fill="#2e2a24" />
    <path d="M 1080 0 L 920 260 L 920 1200 L 1080 1500 Z" fill="#2e2a24" />
    <rect x={160} y={260} width={760} height={940} fill="#4e463c" />
    {[[300, 1480, 300, 260], [700, 1420, 380, 300], [520, 1700, 460, 260]].map(([hx, hy, hw, hh], i) => (
      <g key={i}>
        <path d={`M ${hx - hw} ${hy} Q ${hx - hw * 0.5} ${hy - hh * 1.1} ${hx} ${hy - hh} Q ${hx + hw * 0.5} ${hy - hh * 1.1} ${hx + hw} ${hy} Z`} fill="#e8e4dc" stroke="#aaa49a" strokeWidth={4} />
        {Array.from({ length: 40 }, (_, k) => <circle key={k} cx={hx - hw * 0.8 + rnd(i * 50 + k) * hw * 1.6} cy={hy - rnd(i * 50 + k + 7) * hh * 0.8} r={2 + rnd(k) * 3} fill="#fff" opacity={0.7} />)}
      </g>
    ))}
    <path d="M 540 0 V 200" stroke="#111" strokeWidth={4} /><circle cx={540} cy={214} r={16} fill="#fff2b0" />
  </g>
);

export const FilePile: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 46 }, (_, i) => {
      const fx = -440 + rnd(i) * 880, fy = -rnd(i + 30) * 200 * (1 - Math.abs(fx) / 500), r = -40 + rnd(i + 3) * 80;
      return (
        <g key={i} transform={`translate(${fx} ${fy}) rotate(${r})`}>
          <rect x={-60} y={-40} width={120} height={80} fill={["#d8c48a", "#e8dcb4", "#c8b07a", "#f0ead8"][i % 4]} stroke={INK} strokeWidth={2} />
          {i % 3 === 0 && <g><rect x={-50} y={-30} width={30} height={38} fill="#8a7a66" stroke={INK} strokeWidth={1.5} /><circle cx={-35} cy={-18} r={8} fill="#c8a080" /></g>}
          {[0, 1, 2].map((l) => <path key={l} d={`M -10 ${-22 + l * 14} H 48`} stroke="#5a5040" strokeWidth={2} opacity={0.5} />)}
        </g>
      );
    })}
  </g>
);

export const PrisonGate: React.FC<{ open?: number; t?: number }> = ({ open = 0 }) => (
  <g>
    <rect x={0} y={400} width={1080} height={900} fill="#9a9280" />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M 0 ${460 + i * 100} H 1080`} stroke="#8a8270" strokeWidth={3} />)}
    <path d="M 0 380 H 1080" stroke="#5a5446" strokeWidth={30} />
    {/* coil of wire on top */}
    {Array.from({ length: 24 }, (_, i) => <circle key={i} cx={20 + i * 46} cy={350} r={26} fill="none" stroke="#6a6a6a" strokeWidth={4} />)}
    <rect x={240} y={560} width={600} height={740} fill="#14100c" />
    {/* the two leaves, swinging inward (narrowing in perspective) */}
    {[-1, 1].map((d) => {
      const w = 300 * (1 - open * 0.75), x0 = d < 0 ? 240 : 840;
      const x1 = x0 - d * w;
      return (
        <g key={d}>
          <path d={`M ${x0} 560 L ${x1} ${560 + open * 40} L ${x1} ${1300 - open * 40} L ${x0} 1300 Z`} fill="#3a5a4a" stroke={INK} strokeWidth={6} />
          {[0.25, 0.5, 0.75].map((f) => <path key={f} d={`M ${x0} ${560 + 740 * f} L ${x1} ${560 + open * 40 + (740 - open * 80) * f}`} stroke="#2a4a3a" strokeWidth={6} />)}
        </g>
      );
    })}
    <rect x={0} y={1300} width={1080} height={620} fill="#6a6252" />
  </g>
);

export const PhotoSmall: React.FC<{ skin?: string; hair?: string; shirt?: string }> = ({ skin = "#d8b08a", hair = "#1a1411", shirt = "#3a5a7a" }) => (
  <g>
    <rect width={144} height={176} fill="#b8c4c8" />
    <path d="M 20 176 C 20 130 44 118 72 118 C 100 118 124 130 124 176 Z" fill={shirt} />
    <ellipse cx={72} cy={78} rx={34} ry={40} fill={skin} />
    <path d="M 38 74 C 36 46 52 34 72 34 C 92 34 108 46 106 74 C 98 58 88 54 72 54 C 56 54 46 58 38 74 Z" fill={hair} />
    <circle cx={60} cy={80} r={3.5} fill="#1a1a1a" /><circle cx={84} cy={80} r={3.5} fill="#1a1a1a" />
    <path d="M 62 100 Q 72 106 82 100" stroke="#6a3a2a" strokeWidth={3} fill="none" />
    <rect width={144} height={176} fill="#d8c0a0" opacity={0.18} />
  </g>
);

// ── the compound in an oblique 3D view (used for the establishing shots) ────────────────────────────────────────────
// Plan coordinates in metres-ish units (x east, y south), z up; projected as (x, y*K - z). The Red Building: a hub
// with three wings at 120° (each wing three storeys); the White Building: an L; a double perimeter wall with a patrol
// strip between, watchtowers at the corners and midpoints, the gate on the south side and the road coming up from it.
const K = 0.56;
const pj = (x: number, y: number, z = 0): [number, number] => [x, y * K - z];
const poly = (pts: [number, number][]) => pts.map((p, i) => `${i ? "L" : "M"} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ") + " Z";
type V2 = [number, number];
// a vertical prism over a plan polygon (CCW in screen coords): draws the faces that look south, then the roof
export const Prism: React.FC<{ pts: V2[]; h: number; z0?: number; top: string; side: string; side2?: string; win?: string; floors?: number; stroke?: number }> = ({ pts, h, z0 = 0, top, side, side2, win, floors = 0, stroke = 3 }) => {
  const n = pts.length;
  const faces: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const a = pts[i], b = pts[(i + 1) % n];
    const ny = b[0] - a[0]; // outward normal y for a clockwise-in-plan polygon: (dy, -dx) -> we use dx sign
    if (ny <= 0) continue;
    const shade = Math.abs(b[1] - a[1]) > Math.abs(b[0] - a[0]) ? side2 ?? side : side;
    faces.push(<path key={`f${i}`} d={poly([pj(a[0], a[1], z0), pj(b[0], b[1], z0), pj(b[0], b[1], z0 + h), pj(a[0], a[1], z0 + h)])} fill={shade} stroke="#1d1512" strokeWidth={stroke} strokeLinejoin="round" />);
    if (win && floors > 0) {
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      for (let f = 0; f < floors; f++) {
        const zz = z0 + (h / floors) * (f + 0.45);
        const [x1, y1] = pj(a[0], a[1], zz), [x2, y2] = pj(b[0], b[1], zz);
        faces.push(<path key={`w${i}${f}`} d={`M ${x1} ${y1} L ${x2} ${y2}`} stroke={win} strokeWidth={Math.max(2, h / floors * 0.22)} strokeDasharray={`${Math.max(3, len / 40)} ${Math.max(4, len / 28)}`} />);
      }
    }
  }
  return <g>{faces}<path d={poly(pts.map((p) => pj(p[0], p[1], z0 + h)))} fill={top} stroke="#1d1512" strokeWidth={stroke} strokeLinejoin="round" /></g>;
};
const rot = (p: V2, a: number, c: V2 = [0, 0]): V2 => { const r = (a * Math.PI) / 180; return [c[0] + p[0] * Math.cos(r) - p[1] * Math.sin(r), c[1] + p[0] * Math.sin(r) + p[1] * Math.cos(r)]; };
const box = (x0: number, y0: number, x1: number, y1: number): V2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
// clockwise in plan (x right, y down) so that south faces have b.x > a.x
const cw = (p: V2[]) => { let s = 0; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; s += (b[0] - a[0]) * (b[1] + a[1]); } return s > 0 ? p : [...p].reverse(); };

export const Tower3D: React.FC<{ x: number; y: number; h?: number; lit?: number; beam?: number; guard?: boolean }> = ({ x, y, h = 70, lit = 0, beam, guard }) => {
  const [bx, by] = pj(x, y, h + 18);
  return (
    <g>
      <Prism pts={cw(box(x - 7, y - 7, x + 7, y + 7))} h={h} top="#8a8274" side="#b8ae9a" side2="#a29884" />
      <Prism pts={cw(box(x - 13, y - 13, x + 13, y + 13))} z0={h} h={16} top="#4a4436" side="#6a6252" side2="#5a5446" win={lit > 0.3 ? "#ffd27a" : "#2a2620"} floors={1} />
      <Prism pts={cw(box(x - 15, y - 15, x + 15, y + 15))} z0={h + 16} h={4} top="#3a342a" side="#4a4436" />
      {guard && <g transform={`translate(${bx} ${by + 8})`}><circle r={4} fill="#c89a72" /><path d="M -5 -2 C -5 -9 5 -9 5 -2 Z" fill="#b8222a" /></g>}
      {beam !== undefined && <path d={`M ${bx} ${by} L ${bx + Math.cos(beam) * 520 - 70} ${by + 300 + Math.sin(beam) * 90} L ${bx + Math.cos(beam) * 520 + 70} ${by + 300 + Math.sin(beam) * 90 + 40} Z`} fill="#fff6c8" opacity={0.14} />}
      {lit > 0 && <circle cx={bx} cy={by} r={5} fill="#fff4c0" opacity={lit} />}
    </g>
  );
};

export const WALL_OUT: V2[] = [[-430, -250], [330, -300], [470, 150], [60, 330], [-470, 200]];
export const WALL_IN: V2[] = WALL_OUT.map(([x, y]) => [x * 0.88, y * 0.86]);
export const TOWERS: V2[] = [...WALL_OUT, ...WALL_OUT.map((p, i) => { const q = WALL_OUT[(i + 1) % WALL_OUT.length]; return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2] as V2; })];
export const RED_HUB: V2 = [-90, 10];
const wing = (a: number, len = 230, w = 44): V2[] => cw([[30, -w / 2], [len, -w / 2], [len, w / 2], [30, w / 2]].map((p) => rot(p as V2, a, RED_HUB)));
// highlight: "white" | "red" | undefined; build 0..1 raises the buildings out of the ground (construction)
export const PrisonIso: React.FC<{ x: number; y: number; s?: number; t?: number; night?: number; highlight?: "white" | "red"; build?: number; beams?: boolean; gate?: number; flag?: "baath" | "revolution" }> = ({ x, y, s = 1, t = 0, night = 0, highlight, build = 1, beams, gate = 0, flag = "baath" }) => {
  const lit = night;
  const hz = (h: number) => Math.max(0.5, h * build);
  const redTop = highlight === "white" ? "#7a4a40" : "#c45a46", redSide = highlight === "white" ? "#5a342c" : "#9a3a2c";
  const whTop = highlight === "red" ? "#9a968c" : "#f2eee4", whSide = highlight === "red" ? "#7a766c" : "#d2ccbe";
  const wings = [90, 210, 330].map((a) => ({ a, pts: wing(a) })).sort((p, q) => Math.max(...p.pts.map((v) => v[1])) - Math.max(...q.pts.map((v) => v[1])));
  const win = lit > 0.3 ? "#ffd27a" : "#3a2018";
  const glow = (k: number) => 0.5 + 0.5 * Math.sin(t * 5 + k);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* the hilltop and its slopes */}
      <ellipse cx={0} cy={pj(0, 60)[1] + 60} rx={760} ry={330} fill="#8a7a5c" />
      <ellipse cx={0} cy={pj(0, 30)[1]} rx={640} ry={250} fill="#a8966e" />
      {Array.from({ length: 70 }, (_, i) => { const a = rnd(i) * Math.PI * 2, r = 0.55 + rnd(i + 7) * 0.45; return <circle key={i} cx={Math.cos(a) * 640 * r} cy={pj(0, 30)[1] + Math.sin(a) * 250 * r} r={3 + rnd(i + 2) * 5} fill="#6a6a40" opacity={0.55} />; })}
      {/* the road from the gate down the hill */}
      <path d={`M ${pj(60, 330)[0]} ${pj(60, 330)[1]} C ${pj(120, 470)[0]} ${pj(120, 470)[1]} ${pj(-200, 520)[0]} ${pj(-200, 520)[1]} ${pj(-520, 620)[0]} ${pj(-520, 620)[1]}`} stroke="#5a5448" strokeWidth={30} fill="none" />
      <path d={`M ${pj(60, 330)[0]} ${pj(60, 330)[1]} C ${pj(120, 470)[0]} ${pj(120, 470)[1]} ${pj(-200, 520)[0]} ${pj(-200, 520)[1]} ${pj(-520, 620)[0]} ${pj(-520, 620)[1]}`} stroke="#c8c0a8" strokeWidth={2} strokeDasharray="12 14" fill="none" />
      {/* the yard between the walls: patrol strip of raked sand */}
      <path d={poly(WALL_OUT.map((p) => pj(p[0], p[1])))} fill="#c8b890" stroke="#6a5e48" strokeWidth={3} />
      <path d={poly(WALL_IN.map((p) => pj(p[0], p[1])))} fill="#b8ac8c" stroke="#6a5e48" strokeWidth={3} />
      {/* inner courtyard paving and paths */}
      <path d={poly(WALL_IN.map((p) => pj(p[0] * 0.92, p[1] * 0.9)))} fill="#a89e84" />
      <path d={`M ${pj(60, 290)[0]} ${pj(60, 290)[1]} L ${pj(-40, 120)[0]} ${pj(-40, 120)[1]} M ${pj(60, 290)[0]} ${pj(60, 290)[1]} L ${pj(230, 120)[0]} ${pj(230, 120)[1]}`} stroke="#d8d0b8" strokeWidth={14} />
      {/* back walls (north edges) first */}
      {[WALL_IN, WALL_OUT].map((W, wi) => W.map((a, i) => { const b = W[(i + 1) % W.length]; if (b[0] - a[0] > 0) return null; const th = wi ? 6 : 5; return <Prism key={`bw${wi}${i}`} pts={cw([[a[0], a[1]], [b[0], b[1]], [b[0], b[1] + th], [a[0], a[1] + th]])} h={wi ? 26 : 20} top="#d8d0bc" side="#a89e88" side2="#988e78" stroke={2} />; }))}
      {/* the white building: an L, four storeys */}
      <Prism pts={cw([[150, -40], [330, -80], [345, -20], [215, 10], [240, 140], [180, 152]])} h={hz(46)} top={whTop} side={whSide} side2="#c0baac" win={win} floors={4} />
      {/* the red building: three wings round the hub */}
      {wings.map(({ a, pts }) => <Prism key={a} pts={pts} h={hz(40)} top={redTop} side={redSide} side2="#8a3226" win={win} floors={3} />)}
      <Prism pts={cw(Array.from({ length: 8 }, (_, i) => rot([52, 0], i * 45 + 22.5, RED_HUB)))} h={hz(48)} top="#b04a38" side="#8a3226" side2="#7a2a20" win={win} floors={3} />
      <Prism pts={cw(Array.from({ length: 8 }, (_, i) => rot([20, 0], i * 45 + 22.5, RED_HUB)))} z0={hz(48)} h={hz(42)} top="#7a2a20" side="#a8402e" side2="#8a3226" win={win} floors={2} />
      {highlight && (() => {
        const c = highlight === "red" ? pj(RED_HUB[0], RED_HUB[1], 60) : pj(240, 30, 60);
        return <circle cx={c[0]} cy={c[1]} r={highlight === "red" ? 200 : 140} fill="none" stroke="#ffcc33" strokeWidth={6} strokeDasharray="20 14" strokeDashoffset={-t * 60} opacity={0.9} />;
      })()}
      {/* the flag on the hub */}
      {build > 0.95 && (() => { const [fx, fy] = pj(RED_HUB[0], RED_HUB[1], 90 + 40); return <g><path d={`M ${fx} ${fy + 40} V ${fy - 20}`} stroke="#2a2420" strokeWidth={3} /><g transform={`translate(${fx} ${fy - 20})`}>{flag === "baath" ? <g><rect width={44} height={10} fill="#ce1126" /><rect y={10} width={44} height={10} fill="#fff" /><rect y={20} width={44} height={10} fill="#111" /></g> : <g><rect width={44} height={10} fill="#007a3d" /><rect y={10} width={44} height={10} fill="#fff" /><rect y={20} width={44} height={10} fill="#111" /></g>}</g></g>; })()}
      {/* front walls (south edges) */}
      {[WALL_IN, WALL_OUT].map((W, wi) => W.map((a, i) => { const b = W[(i + 1) % W.length]; if (b[0] - a[0] <= 0) return null; const th = wi ? 6 : 5; return <Prism key={`fw${wi}${i}`} pts={cw([[a[0], a[1] - th], [b[0], b[1] - th], [b[0], b[1]], [a[0], a[1]]])} h={wi ? 26 : 20} top="#d8d0bc" side="#b8ae98" side2="#a89e88" stroke={2} />; }))}
      {/* coiled wire on the outer wall */}
      {WALL_OUT.map((a, i) => { const b = WALL_OUT[(i + 1) % WALL_OUT.length]; return Array.from({ length: 14 }, (_, k) => { const f = (k + 0.5) / 14; const [cx, cy] = pj(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, 30); return <circle key={`c${i}${k}`} cx={cx} cy={cy} r={5} fill="none" stroke="#5a5a5a" strokeWidth={1.5} />; }); })}
      {/* the gate */}
      {(() => { const [gx, gy] = pj(60, 330, 0); return <g><rect x={gx - 26} y={gy - 36} width={52} height={36} fill="#14100c" /><rect x={gx - 26} y={gy - 36} width={26 * (1 - gate)} height={36} fill="#3a5a4a" stroke="#1d1512" strokeWidth={2} /><rect x={gx + 26 * gate} y={gy - 36} width={26 * (1 - gate)} height={36} fill="#3a5a4a" stroke="#1d1512" strokeWidth={2} /><rect x={gx - 34} y={gy - 46} width={68} height={10} fill="#5a5446" stroke="#1d1512" strokeWidth={2} /></g>; })()}
      {/* watchtowers, back to front */}
      {[...TOWERS].sort((p, q) => p[1] - q[1]).map(([tx, ty], i) => <Tower3D key={i} x={tx} y={ty} lit={lit} beam={beams ? t * 0.8 + i * 1.7 : undefined} guard={!beams && night < 0.3} />)}
      {/* lamps along the walls at night */}
      {lit > 0.3 && WALL_IN.map(([lx, ly], i) => { const [px, py] = pj(lx, ly, 34); return <circle key={`l${i}`} cx={px} cy={py} r={14} fill="#ffe8a0" opacity={0.25 * glow(i)} />; })}
      {night > 0 && <rect x={-900} y={-600} width={1800} height={1400} fill="#0a0e22" opacity={night * 0.45} style={{ mixBlendMode: "multiply" } as React.CSSProperties} />}
    </g>
  );
};

// Damascus at dusk: Mount Qasioun behind, domes, minarets, blocks with lit windows
export const Damascus: React.FC<{ y: number; w?: number; x0?: number; lit?: number; s?: number }> = ({ y, w = 1080, x0 = 0, lit = 0.6, s = 1 }) => (
  <g transform={`translate(${x0} ${y}) scale(${s})`}>
    <path d={`M -60 0 C 120 -200 300 -260 520 -240 C 720 -230 900 -170 ${w + 60} -60 V 0 Z`} fill="#5a4a5a" />
    {Array.from({ length: 22 }, (_, i) => { const bx = i * (w / 22), bh = 60 + rnd(i) * 120, bw = w / 22 + 6; return <g key={i}><rect x={bx} y={-bh} width={bw} height={bh} fill={["#c8b8a0", "#b8a890", "#d4c4aa"][i % 3]} stroke="#3a2e28" strokeWidth={2} />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={bx + 6 + (k % 2) * (bw / 2 - 4)} y={-bh + 14 + Math.floor(k / 2) * 28} width={8} height={10} fill={rnd(i * 7 + k) < lit ? "#ffd27a" : "#4a3e36"} />)}</g>; })}
    {/* the Umayyad mosque: dome and three minarets */}
    <g transform={`translate(${w * 0.46} 0)`}>
      <rect x={-120} y={-110} width={240} height={110} fill="#d8ccb0" stroke="#3a2e28" strokeWidth={3} />
      <path d="M -50 -110 C -50 -190 50 -190 50 -110 Z" fill="#6a8a7a" stroke="#3a2e28" strokeWidth={3} />
      {[-110, 0, 110].map((mx, i) => <g key={i} transform={`translate(${mx} 0)`}><rect x={-9} y={-230 + (i === 1 ? 0 : 30)} width={18} height={230 - (i === 1 ? 0 : 30)} fill="#e2d6bc" stroke="#3a2e28" strokeWidth={2} /><path d={`M -12 ${-230 + (i === 1 ? 0 : 30)} L 0 ${-262 + (i === 1 ? 0 : 30)} L 12 ${-230 + (i === 1 ? 0 : 30)} Z`} fill="#6a8a7a" stroke="#3a2e28" strokeWidth={2} /></g>)}
    </g>
  </g>
);

// a newspaper (front page) with a headline and a photo box; w is its width
export const Paper: React.FC<{ w: number; head: string; year: string; photo?: React.ReactNode }> = ({ w, head, year, photo }) => {
  const h = w * 1.3;
  return (
    <g>
      <rect x={-w / 2 + 6} y={-h / 2 + 8} width={w} height={h} fill="#000" opacity={0.3} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#efe9d8" stroke="#1d1512" strokeWidth={3} />
      <text x={0} y={-h / 2 + w * 0.12} textAnchor="middle" fontFamily="'IRANSansX', sans-serif" fontWeight={900} fontSize={w * 0.09} fill="#1a1410">{year}</text>
      <path d={`M ${-w / 2 + 10} ${-h / 2 + w * 0.16} H ${w / 2 - 10}`} stroke="#1a1410" strokeWidth={3} />
      <text x={0} y={-h / 2 + w * 0.3} textAnchor="middle" direction="rtl" fontFamily="'IRANSansX', sans-serif" fontWeight={900} fontSize={w * 0.1} fill="#b01c22">{head}</text>
      <rect x={-w / 2 + 12} y={-h / 2 + w * 0.38} width={w * 0.5} height={w * 0.5} fill="#8a8a86" />
      {photo && <svg x={-w / 2 + 12} y={-h / 2 + w * 0.38} width={w * 0.5} height={w * 0.5} viewBox="0 0 144 176" preserveAspectRatio="xMidYMid slice">{photo}</svg>}
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${w * 0.06} ${-h / 2 + w * 0.42 + i * w * 0.055} H ${w / 2 - 12}`} stroke="#7a7266" strokeWidth={2} />)}
      {Array.from({ length: 5 }, (_, i) => <path key={`b${i}`} d={`M ${-w / 2 + 12} ${-h / 2 + w * 0.96 + i * w * 0.055} H ${w / 2 - 12}`} stroke="#7a7266" strokeWidth={2} />)}
    </g>
  );
};

// a wall calendar with a big month/year (page tears off when tear 0..1)
export const Calendar: React.FC<{ x: number; y: number; s?: number; top: string; big: string; tear?: number; nextTop?: string; nextBig?: string }> = ({ x, y, s = 1, top, big, tear = 0, nextTop, nextBig }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-180} width={300} height={360} rx={8} fill="#1a1a1a" />
    {nextBig && <g><rect x={-140} y={-140} width={280} height={310} fill="#f4f0e4" stroke="#1d1512" strokeWidth={3} /><rect x={-140} y={-140} width={280} height={70} fill="#b01c22" /><text x={0} y={-92} textAnchor="middle" direction="rtl" fontFamily="'IRANSansX', sans-serif" fontWeight={900} fontSize={40} fill="#fff">{nextTop}</text><text x={0} y={70} textAnchor="middle" fontFamily="'IRANSansX', sans-serif" fontWeight={900} fontSize={110} fill="#1a1410">{nextBig}</text></g>}
    {tear < 1 && <g transform={`translate(${tear * 260} ${tear * tear * 600}) rotate(${tear * 50} -140 -140)`} opacity={1 - tear * 0.6}>
      <rect x={-140} y={-140} width={280} height={310} fill="#f4f0e4" stroke="#1d1512" strokeWidth={3} /><rect x={-140} y={-140} width={280} height={70} fill="#3a3a3a" />
      <text x={0} y={-92} textAnchor="middle" direction="rtl" fontFamily="'IRANSansX', sans-serif" fontWeight={900} fontSize={40} fill="#fff">{top}</text>
      <text x={0} y={70} textAnchor="middle" fontFamily="'IRANSansX', sans-serif" fontWeight={900} fontSize={110} fill="#1a1410">{big}</text>
    </g>}
    {[-90, 0, 90].map((rx) => <circle key={rx} cx={rx} cy={-160} r={10} fill="#888" stroke="#1d1512" strokeWidth={3} />)}
  </g>
);
