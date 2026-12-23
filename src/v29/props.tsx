import React from "react";
import { FONT_NUM } from "../fonts";

// Set pieces for V29 («فرار از آلکاتراز»), drawn from photographs of Alcatraz (1962) and the FBI escape file.
const INK = "#1d1512";
export const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const MONO = "'Courier New', monospace";

// ── the bay behind: San Francisco 1962 (low skyline, Coit Tower on Telegraph Hill) and the Golden Gate Bridge ──────
export const GoldenGate: React.FC<{ x: number; y: number; s?: number; fog?: number }> = ({ x, y, s = 1, fog = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* Marin headlands */}
    <path d="M -700 0 C -600 -120 -480 -160 -360 -110 L -300 0 Z" fill="#6a7a5a" />
    <path d="M 320 0 C 380 -60 480 -90 600 -70 L 700 0 Z" fill="#7a8a6a" />
    {[-300, 300].map((tx) => (
      <g key={tx} transform={`translate(${tx} 0)`}>
        <rect x={-14} y={-330} width={10} height={330} fill="#c0362c" /><rect x={4} y={-330} width={10} height={330} fill="#c0362c" />
        {[-300, -230, -160, -90].map((ty) => <rect key={ty} x={-16} y={ty} width={32} height={8} fill="#c0362c" />)}
      </g>
    ))}
    <path d="M -700 -40 Q -500 -40 -300 -320 Q 0 -60 300 -320 Q 500 -40 700 -40" stroke="#c0362c" strokeWidth={5} fill="none" />
    {Array.from({ length: 28 }, (_, i) => { const xx = -290 + i * 21; const yy = -60 - 260 * Math.pow((xx / 300), 2); return <path key={i} d={`M ${xx} ${yy} V -40`} stroke="#c0362c" strokeWidth={1.5} />; })}
    <rect x={-700} y={-44} width={1400} height={10} fill="#c0362c" />
    {fog > 0 && <rect x={-760} y={-260} width={1520} height={260} fill="#e8ecf0" opacity={0.6 * fog} />}
  </g>
);
export const SFSkyline: React.FC<{ x: number; y: number; s?: number; lit?: number }> = ({ x, y, s = 1, lit = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -400 0 C -300 -60 -200 -90 -120 -70 C -60 -110 20 -120 80 -80 C 160 -100 260 -60 400 0 Z" fill={lit ? "#20263a" : "#8a9aa0"} />
    {/* Coit Tower */}
    <rect x={-80} y={-170} width={20} height={100} fill={lit ? "#3a4058" : "#e8e4d8"} stroke={INK} strokeWidth={2} />
    {[[-10, 60, 90], [40, 30, 140], [80, 40, 110], [130, 26, 170], [170, 40, 120], [220, 30, 90], [260, 34, 70]].map(([bx, w, h], i) => (
      <g key={i}>
        <rect x={bx} y={-h} width={w} height={h} fill={lit ? "#2a3048" : ["#c8c4b8", "#d8d4c8", "#b8b4a8"][i % 3]} stroke={INK} strokeWidth={2} />
        {lit > 0 && Array.from({ length: Math.floor(h / 16) }, (_, r) => <rect key={r} x={bx + 4} y={-h + 6 + r * 16} width={w - 8} height={5} fill="#ffd890" opacity={rnd(i * 9 + r) < 0.5 ? 0.9 : 0.15} />)}
      </g>
    ))}
  </g>
);

// ── Alcatraz island from the water: the rock, the long cellhouse on top, the lighthouse beside it, the water tower,
// the guard tower, Building 64 at the dock with the warning sign. Native width ~1100, y = waterline ─────────────────
export const AlcatrazIsland: React.FC<{ x: number; y: number; s?: number; night?: number; beam?: number }> = ({ x, y, s = 1, night = 0, beam = 0 }) => {
  const rock = night ? "#2a2c30" : "#7a6e5e", rock2 = night ? "#1e2024" : "#5e5446", wall = night ? "#4a4c52" : "#e6e0d2", shade = night ? "#34363c" : "#c8c0ae";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* the rock */}
      <path d="M -560 0 C -540 -60 -500 -120 -420 -150 L -300 -190 C -200 -230 -60 -250 80 -250 C 220 -250 340 -220 420 -170 C 490 -130 540 -70 560 0 Z" fill={rock} stroke={INK} strokeWidth={5} />
      <path d="M -560 0 C -520 -40 -460 -60 -380 -64 C -260 -70 -120 -40 0 -50 C 160 -60 300 -40 420 -60 C 480 -70 530 -40 560 0 Z" fill={rock2} />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${-500 + i * 74} ${-30 - rnd(i) * 80} l 30 -14 l 24 18`} stroke={rock2} strokeWidth={4} fill="none" />)}
      {/* green patches (the gardens) */}
      {[[-380, -150, 90], [300, -190, 70], [-120, -232, 60]].map(([gx, gy, r], i) => <ellipse key={i} cx={gx} cy={gy} rx={r} ry={r * 0.3} fill={night ? "#1e2a22" : "#6a8a4a"} />)}
      {/* the cellhouse: a long three-storey concrete block with tall barred windows */}
      <g transform="translate(-260 -250)">
        <rect x={0} y={-170} width={560} height={170} fill={wall} stroke={INK} strokeWidth={5} />
        <rect x={0} y={-186} width={560} height={18} fill={shade} stroke={INK} strokeWidth={4} />
        {Array.from({ length: 14 }, (_, i) => (
          <g key={i}>
            <rect x={18 + i * 38} y={-150} width={22} height={120} fill={night ? (rnd(i) < 0.4 ? "#ffd890" : "#141820") : "#4a5260"} stroke={INK} strokeWidth={2} />
            {[0, 1, 2, 3].map((k) => <path key={k} d={`M ${18 + i * 38 + 5.5 * k + 2} -150 v 120`} stroke={INK} strokeWidth={1.5} />)}
          </g>
        ))}
        {/* the administration wing on the east end, with the clock */}
        <rect x={-110} y={-120} width={110} height={120} fill={wall} stroke={INK} strokeWidth={5} />
        <circle cx={-55} cy={-90} r={16} fill="#f4f0e4" stroke={INK} strokeWidth={3} /><path d="M -55 -90 v -10 M -55 -90 h 8" stroke={INK} strokeWidth={2} />
        {/* roof ventilators */}
        {[80, 220, 360, 500].map((vx) => <g key={vx}><rect x={vx} y={-212} width={30} height={26} fill={shade} stroke={INK} strokeWidth={3} /><path d={`M ${vx - 6} -212 h 42 l -6 -10 h -30 Z`} fill={wall} stroke={INK} strokeWidth={3} /></g>)}
      </g>
      {/* the lighthouse (white tower beside the warden's house) */}
      <g transform="translate(-380 -250)">
        <path d="M -24 0 L -16 -210 H 16 L 24 0 Z" fill={night ? "#c8c8c8" : "#f4f2ec"} stroke={INK} strokeWidth={4} />
        <rect x={-26} y={-240} width={52} height={30} fill="#2a2a2a" stroke={INK} strokeWidth={3} />
        <rect x={-18} y={-236} width={36} height={22} fill={night ? "#fff2a0" : "#dfe8ec"} />
        <path d="M -30 -240 H 30 L 0 -268 Z" fill="#2a2a2a" stroke={INK} strokeWidth={3} />
        <path d="M -32 -210 H 32" stroke={INK} strokeWidth={4} />
        {beam > 0 && <path d={`M 0 -225 L ${-1400 * Math.cos(beam)} ${-225 - 200 * Math.sin(beam) - 80} L ${-1400 * Math.cos(beam)} ${-225 - 200 * Math.sin(beam) + 80} Z`} fill="#fff6c0" opacity={0.25} />}
        {/* the warden's house */}
        <rect x={30} y={-90} width={110} height={90} fill={wall} stroke={INK} strokeWidth={4} /><path d="M 24 -90 L 85 -130 L 146 -90 Z" fill="#8a4a3a" stroke={INK} strokeWidth={4} />
      </g>
      {/* the water tower (north end) */}
      <g transform="translate(420 -170)">
        {[-40, 40].map((lx) => <path key={lx} d={`M ${lx} 0 L ${lx * 0.6} -240`} stroke={night ? "#5a5a5a" : "#8a8a8a"} strokeWidth={8} />)}
        <path d="M -40 0 L 24 -120 M 40 0 L -24 -120 M -32 -80 L 26 -200 M 32 -80 L -26 -200" stroke={night ? "#4a4a4a" : "#9a9a9a"} strokeWidth={4} />
        <rect x={-60} y={-330} width={120} height={90} rx={10} fill={night ? "#6a6a6a" : "#c8c8c4"} stroke={INK} strokeWidth={4} />
        <path d="M -66 -330 L 0 -370 L 66 -330 Z" fill={night ? "#5a5a5a" : "#a8a8a4"} stroke={INK} strokeWidth={4} />
      </g>
      {/* a guard tower on the dock */}
      <g transform="translate(-470 -40)">
        <path d="M -16 0 L -10 -150 H 10 L 16 0 Z" fill="#8a8478" stroke={INK} strokeWidth={3} />
        <rect x={-34} y={-200} width={68} height={50} fill={night ? "#ffd890" : "#7a96aa"} stroke={INK} strokeWidth={4} />
        <path d="M -40 -200 H 40 L 30 -222 H -30 Z" fill="#5a5048" stroke={INK} strokeWidth={3} />
      </g>
      {/* Building 64 at the dock, with the sign on its face */}
      <g transform="translate(-340 -10)">
        <rect x={0} y={-130} width={300} height={130} fill={night ? "#3a3c42" : "#d8d0bc"} stroke={INK} strokeWidth={5} />
        {Array.from({ length: 6 }, (_, i) => <rect key={i} x={14 + i * 48} y={-110} width={26} height={30} fill={night ? (i % 2 ? "#ffd890" : "#141820") : "#4a5260"} />)}
        <rect x={40} y={-70} width={220} height={52} fill="#f4f0e4" stroke={INK} strokeWidth={3} />
        <text x={150} y={-52} textAnchor="middle" fontFamily="Oswald, sans-serif" fontWeight={700} fontSize={13} fill="#1a1a1a">UNITED STATES PENITENTIARY</text>
        <text x={150} y={-36} textAnchor="middle" fontFamily="Oswald, sans-serif" fontWeight={700} fontSize={11} fill="#1a1a1a">ALCATRAZ ISLAND · AREA 12 ACRES</text>
        <text x={150} y={-23} textAnchor="middle" fontFamily="Oswald, sans-serif" fontSize={8} fill="#7a1a1a">ONLY GOVERNMENT BOATS PERMITTED</text>
      </g>
      <rect x={-600} y={-8} width={1200} height={12} fill={night ? "#2a2a2e" : "#6a5a4a"} />
    </g>
  );
};
export const Bay: React.FC<{ t: number; y: number; night?: number; h?: number }> = ({ t, y, night = 0, h = 1200 }) => (
  <g>
    <rect x={-300} y={y} width={1700} height={h} fill={night ? "#0c1424" : "#3e6a8a"} />
    {Array.from({ length: 34 }, (_, i) => { const yy = y + 20 + (i % 12) * (h / 12); const xx = (rnd(i) * 1500 + t * (20 + (i % 3) * 14)) % 1600 - 250; return <path key={i} d={`M ${xx} ${yy} q 20 -8 40 0 q 20 8 40 0`} stroke={night ? "#2a3a5a" : "#8ab4cc"} strokeWidth={3} fill="none" opacity={0.7} />; })}
  </g>
);

// ── the cellhouse inside: «Broadway», the main corridor between B and C blocks, three tiers of cells, catwalks, the
// skylights, the clock at the end. Native 1080 x 1920 ───────────────────────────────────────────────────────────────
export const Broadway: React.FC<{ night?: number }> = ({ night = 0 }) => {
  const wall = night ? "#2a2e34" : "#d8d4c8", bar = night ? "#1a1c20" : "#5a5e64";
  const tier = (side: -1 | 1) => (
    <g>
      {[0, 1, 2].map((r) => {
        const y0 = 560 + r * 330;
        const x0 = side < 0 ? -40 : 700, w = 420;
        return (
          <g key={r}>
            <rect x={x0} y={y0} width={w} height={300} fill={night ? "#1a1c22" : "#b8b4a8"} />
            {Array.from({ length: 5 }, (_, c) => (
              <g key={c}>
                <rect x={x0 + 10 + c * 82} y={y0 + 40} width={70} height={250} fill={night ? "#0e1014" : "#4a4844"} />
                {Array.from({ length: 7 }, (_, k) => <path key={k} d={`M ${x0 + 14 + c * 82 + k * 10} ${y0 + 40} v 250`} stroke={bar} strokeWidth={4} />)}
                <path d={`M ${x0 + 10 + c * 82} ${y0 + 100} h 70`} stroke={bar} strokeWidth={5} />
              </g>
            ))}
            {/* catwalk rail */}
            <path d={`M ${x0} ${y0 + 300} H ${x0 + w}`} stroke={bar} strokeWidth={10} />
            <path d={`M ${x0} ${y0 + 260} H ${x0 + w}`} stroke={bar} strokeWidth={4} />
            {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M ${x0 + k * 52} ${y0 + 260} v 40`} stroke={bar} strokeWidth={4} />)}
          </g>
        );
      })}
    </g>
  );
  return (
    <g>
      <rect x={-200} y={-200} width={1480} height={2400} fill={wall} />
      {/* skylights */}
      {Array.from({ length: 4 }, (_, i) => <g key={i}><rect x={250 + i * 150} y={80} width={110} height={300} fill={night ? "#0a1020" : "#dfeaf0"} stroke={INK} strokeWidth={4} /><path d={`M ${305 + i * 150} 80 v 300 M ${250 + i * 150} 230 h 110`} stroke={INK} strokeWidth={3} /></g>)}
      {!night && <path d="M 300 380 L 120 1600 L 960 1600 L 780 380 Z" fill="#fff8e0" opacity={0.12} />}
      {tier(-1)}{tier(1)}
      {/* the corridor floor (polished concrete) and the clock at the far end */}
      <path d="M 380 1550 L 0 2000 H 1080 L 700 1550 Z" fill={night ? "#1e2024" : "#a8a49a"} />
      <rect x={380} y={560} width={320} height={990} fill={night ? "#22262c" : "#c8c4b8"} />
      <circle cx={540} cy={760} r={46} fill="#f4f0e4" stroke={INK} strokeWidth={5} /><path d="M 540 760 V 728 M 540 760 H 566" stroke={INK} strokeWidth={4} />
      <rect x={470} y={1250} width={140} height={300} fill={night ? "#14161a" : "#6a665e"} stroke={INK} strokeWidth={4} />
      <path d="M 0 1980 L 380 1550 M 1080 1980 L 700 1550" stroke={night ? "#2a2c30" : "#8a867c"} strokeWidth={4} />
    </g>
  );
};

// ── a cell, seen through its front: 5 x 9 feet, bars and the door, a folding cot with a grey blanket, a toilet and a
// small sink on the back wall, the vent grille under the sink, a shelf with books and the accordion. Native 1080 x 1500.
// open: the grille removed (0..1); dummy: the dummy head on the pillow under the blanket ───────────────────────────
export const Cell: React.FC<{ bars?: number; open?: number; dummy?: boolean; night?: number; sleeper?: React.ReactNode; dig?: number }> = ({ bars = 1, open = 0, dummy, night = 0, sleeper, dig = 0 }) => {
  const wall = night ? "#3a4048" : "#c8ccc4", back = night ? "#2e343c" : "#b4bab2";
  return (
    <g>
      <rect x={-200} y={-200} width={1480} height={1900} fill={wall} />
      {/* the back wall in perspective */}
      <path d="M 200 200 H 880 V 1100 H 200 Z" fill={back} stroke={INK} strokeWidth={4} />
      <path d="M -200 -200 L 200 200 M 1280 -200 L 880 200 M -200 1500 L 200 1100 M 1280 1500 L 880 1100" stroke={INK} strokeWidth={4} />
      <path d="M -200 1500 L 200 1100 H 880 L 1280 1500 Z" fill={night ? "#2a2e34" : "#9a9e96"} />
      {/* shelf with books, the accordion, a mirror */}
      <rect x={260} y={330} width={330} height={14} fill="#6a5a44" stroke={INK} strokeWidth={3} />
      {Array.from({ length: 7 }, (_, i) => <rect key={i} x={270 + i * 26} y={250 + (i % 3) * 8} width={22} height={80 - (i % 3) * 8} fill={["#8a2a2a", "#2a4a6a", "#4a5a2a", "#6a4a2a"][i % 4]} stroke={INK} strokeWidth={2} />)}
      <g transform="translate(520 286)"><rect x={-40} y={-36} width={80} height={72} rx={6} fill="#7a1a2a" stroke={INK} strokeWidth={3} />{Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${-30 + i * 10} -30 v 60`} stroke="#e8d8c8" strokeWidth={2} />)}<rect x={-46} y={-30} width={10} height={60} fill="#e8e4dc" stroke={INK} strokeWidth={2} /><rect x={36} y={-30} width={10} height={60} fill="#e8e4dc" stroke={INK} strokeWidth={2} /></g>
      <rect x={640} y={250} width={70} height={90} fill="#bcd0d8" stroke={INK} strokeWidth={3} />
      {/* the sink, the toilet */}
      <g transform="translate(720 640)"><path d="M -80 0 H 80 L 64 70 H -64 Z" fill="#f4f4f0" stroke={INK} strokeWidth={4} /><path d="M -10 -30 v 30 M -26 -30 h 32" stroke="#8a8a8a" strokeWidth={6} /></g>
      <g transform="translate(720 1040)"><ellipse cx={0} cy={-60} rx={60} ry={22} fill="#f4f4f0" stroke={INK} strokeWidth={4} /><path d="M -50 -60 C -50 0 50 0 50 -60" fill="#f4f4f0" stroke={INK} strokeWidth={4} /><rect x={-30} y={-40} width={60} height={40} fill="#e8e8e4" stroke={INK} strokeWidth={3} /></g>
      {/* the vent grille (6 x 10 in) under the sink, and the hole behind it */}
      <g transform="translate(720 820)">
        <rect x={-60} y={-40} width={120} height={80} fill="#0a0a0c" stroke={INK} strokeWidth={3} />
        {dig > 0 && Array.from({ length: 8 }, (_, i) => <circle key={i} cx={-70 + rnd(i) * 140} cy={50 + rnd(i + 4) * 30} r={3 + rnd(i + 2) * 4} fill="#a8a8a0" opacity={dig} />)}
        <g transform={`translate(${open * -160} ${open * 120}) rotate(${open * -20})`}>
          <rect x={-60} y={-40} width={120} height={80} fill="#8a8e90" stroke={INK} strokeWidth={4} />
          {Array.from({ length: 4 }, (_, r) => Array.from({ length: 7 }, (_, c) => <circle key={`${r}${c}`} cx={-45 + c * 15} cy={-26 + r * 17} r={4} fill="#1a1a1a" />))}
        </g>
      </g>
      {/* the folding cot with blanket and pillow */}
      <g transform="translate(200 1000)">
        <rect x={0} y={0} width={360} height={24} fill="#5a5e64" stroke={INK} strokeWidth={4} />
        <path d="M 10 24 V 150 M 350 24 V 150" stroke="#5a5e64" strokeWidth={10} />
        <ellipse cx={60} cy={-16} rx={56} ry={22} fill="#f0eee8" stroke={INK} strokeWidth={4} />
        {sleeper}
        {dummy && <g><circle cx={62} cy={-40} r={34} fill="#e8c8a4" stroke={INK} strokeWidth={4} /><path d="M 30 -50 C 34 -80 92 -82 96 -50 C 84 -64 44 -64 30 -50 Z" fill="#6a4a2a" /><path d="M 50 -38 q 6 -3 10 0 M 68 -38 q 6 -3 10 0" stroke={INK} strokeWidth={2.5} fill="none" /></g>}
        <path d="M 70 -30 C 140 -60 300 -50 360 -20 L 360 18 L 70 18 Z" fill="#7a7e84" stroke={INK} strokeWidth={4} />
        <path d="M 100 -36 C 160 -20 240 -24 340 -24" stroke="#6a6e74" strokeWidth={3} fill="none" />
      </g>
      {/* the front bars and the door */}
      {bars > 0 && <g opacity={bars}>
        <rect x={-200} y={-200} width={1480} height={60} fill="#4a4e54" />
        {Array.from({ length: 16 }, (_, i) => <rect key={i} x={-100 + i * 84} y={-160} width={14} height={1700} fill="#3a3e44" stroke={INK} strokeWidth={2} />)}
        {[200, 900].map((by) => <rect key={by} x={-200} y={by} width={1480} height={22} fill="#3a3e44" stroke={INK} strokeWidth={2} />)}
        <rect x={820} y={860} width={60} height={90} fill="#2a2e34" stroke={INK} strokeWidth={3} />
      </g>}
    </g>
  );
};

// ── the props of the plan ────────────────────────────────────────────────────────────────────────────────────────
export const Spoon: React.FC<{ x: number; y: number; s?: number; rot?: number; sharp?: boolean }> = ({ x, y, s = 1, rot = 0, sharp = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={-90} rx={26} ry={40} fill="#c8ccd0" stroke={INK} strokeWidth={4} />
    {sharp && <path d="M -18 -124 L 0 -140 L 18 -124" fill="#e8ecf0" stroke={INK} strokeWidth={3} />}
    <path d="M -6 -52 L -8 90 Q 0 100 8 90 L 6 -52 Z" fill="#b8bcc0" stroke={INK} strokeWidth={4} />
  </g>
);
// the drill made from a vacuum-cleaner motor (a stolen motor, a bit tied on, an extension cord)
export const VacDrill: React.FC<{ x: number; y: number; s?: number; rot?: number; spin?: number }> = ({ x, y, s = 1, rot = 0, spin = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-90} y={-50} width={150} height={100} rx={30} fill="#5a6a5a" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-70 + i * 20} -40 v 80`} stroke="#3a4a3a" strokeWidth={3} />)}
    <rect x={60} y={-20} width={40} height={40} fill="#8a8a8a" stroke={INK} strokeWidth={4} />
    <g transform="translate(100 0)"><rect x={0} y={-8} width={120} height={16} fill="#b8bcc0" stroke={INK} strokeWidth={3} />{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${10 + i * 18 + (spin * 40) % 18} -8 l 8 16`} stroke={INK} strokeWidth={2} />)}</g>
    <path d="M -90 0 C -160 0 -180 60 -240 60" stroke="#1a1a1a" strokeWidth={8} fill="none" />
    <path d="M -60 -50 v -20 h 60 v 20" fill="none" stroke="#2a2a2a" strokeWidth={6} />
  </g>
);
// a papier-mâché dummy head (soap, toilet paper, concrete dust, paint, real hair from the barbershop)
export const DummyHead: React.FC<{ x: number; y: number; s?: number; hair?: string; rot?: number }> = ({ x, y, s = 1, hair = "#5a3a22", rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -90 10 C -100 -90 -60 -150 0 -150 C 60 -150 100 -90 90 10 C 80 80 40 110 0 110 C -40 110 -80 80 -90 10 Z" fill="#e2bc96" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={-70 + rnd(i) * 140} cy={-60 + rnd(i + 5) * 150} r={3} fill="#c89c76" opacity={0.6} />)}
    <path d="M -94 -20 C -100 -120 -50 -168 4 -166 C 66 -164 104 -110 92 -20 C 82 -70 54 -100 4 -104 C -46 -102 -82 -70 -94 -20 Z" fill={hair} stroke={INK} strokeWidth={4} />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${-70 + i * 16} -110 q 4 -26 12 -44`} stroke="#3a2416" strokeWidth={2} fill="none" />)}
    <path d="M -50 -10 q 18 -8 34 0 M 16 -10 q 18 -8 34 0" stroke={INK} strokeWidth={5} fill="none" />
    <path d="M -6 0 C -8 30 -16 40 -20 46 C -8 54 8 54 20 46" stroke={INK} strokeWidth={4} fill="none" />
    <path d="M -24 76 Q 0 82 24 76" stroke="#a8604a" strokeWidth={5} fill="none" />
    <circle cx={-48} cy={40} r={14} fill="#e89a8a" opacity={0.35} /><circle cx={48} cy={40} r={14} fill="#e89a8a" opacity={0.35} />
  </g>
);
// the raft: over 50 rubberised raincoats, glued and sewn, about 6 x 14 feet, with plywood paddles
export const RaincoatRaft: React.FC<{ x: number; y: number; s?: number; inflate?: number; rot?: number }> = ({ x, y, s = 1, inflate = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d={`M -300 0 C -320 ${-50 * inflate} -260 ${-90 * inflate} -200 ${-90 * inflate} H 200 C 260 ${-90 * inflate} 320 ${-50 * inflate} 300 0 C 320 ${50 * inflate} 260 ${90 * inflate} 200 ${90 * inflate} H -200 C -260 ${90 * inflate} -320 ${50 * inflate} -300 0 Z`} fill="#4a4a3a" stroke={INK} strokeWidth={6} />
    <path d={`M -230 0 C -240 ${-30 * inflate} -200 ${-50 * inflate} -160 ${-50 * inflate} H 160 C 200 ${-50 * inflate} 240 ${-30 * inflate} 230 0 C 240 ${30 * inflate} 200 ${50 * inflate} 160 ${50 * inflate} H -160 C -200 ${50 * inflate} -240 ${30 * inflate} -230 0 Z`} fill="#5a5a48" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-240 + i * 60} ${-80 * inflate} L ${-230 + i * 60} ${80 * inflate}`} stroke="#2a2a20" strokeWidth={3} strokeDasharray="8 6" />)}
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-200 + i * 80} ${-60 * inflate} h 30`} stroke="#6a6a54" strokeWidth={3} />)}
  </g>
);
export const Paddle: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-8} y={-160} width={16} height={240} fill="#b8925a" stroke={INK} strokeWidth={4} />
    <path d="M -36 80 H 36 L 30 200 Q 0 220 -30 200 Z" fill="#c8a26a" stroke={INK} strokeWidth={4} />
    {[-2, 2].map((k) => <circle key={k} cx={k * 6} cy={120} r={3} fill="#5a4a2a" />)}
  </g>
);

// ── the utility corridor behind the cells: pipes, conduits, the steel ladder up to the roof vent ──────────────────
export const UtilityCorridor: React.FC<{ t?: number; torch?: number }> = ({ torch = 0 }) => (
  <g>
    <rect x={-200} y={-200} width={1480} height={2400} fill="#14161a" />
    <rect x={200} y={-200} width={680} height={2400} fill="#1e2126" />
    {/* pipes and conduits along the walls */}
    {[260, 300, 340, 740, 780, 820].map((px, i) => <g key={i}><rect x={px - 12} y={-200} width={24} height={2400} fill={["#5a4a3a", "#4a5058", "#6a5040"][i % 3]} stroke={INK} strokeWidth={3} />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={px - 16} y={k * 260} width={32} height={18} fill="#3a3a3a" />)}</g>)}
    {/* the cell walls' backs with the vent holes */}
    {Array.from({ length: 4 }, (_, k) => <rect key={k} x={180} y={300 + k * 420} width={60} height={40} fill="#0a0a0a" stroke="#3a3a3a" strokeWidth={3} />)}
    {/* the ladder to the roof */}
    <g transform="translate(540 0)">
      <path d="M -50 -200 V 2200 M 50 -200 V 2200" stroke="#6a6e74" strokeWidth={12} />
      {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M -50 ${-180 + i * 80} H 50`} stroke="#6a6e74" strokeWidth={9} />)}
    </g>
    <rect x={380} y={-200} width={320} height={140} fill="#2a3040" stroke={INK} strokeWidth={4} />
    {torch > 0 && <circle cx={540} cy={800} r={420} fill="#fff2c0" opacity={0.08 * torch} />}
  </g>
);

// ── the cellhouse roof at night: the vent hood the escapees forced, the lighthouse beam, the city across the bay ──
export const RoofVent: React.FC<{ x: number; y: number; s?: number; lid?: number }> = ({ x, y, s = 1, lid = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-90} y={-100} width={180} height={100} fill="#4a4c52" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M -90 ${-90 + i * 16} H 90`} stroke="#3a3c42" strokeWidth={4} />)}
    <g transform={`rotate(${-lid * 70} -100 -100)`}><path d="M -110 -100 H 110 L 90 -140 H -90 Z" fill="#5a5c62" stroke={INK} strokeWidth={5} /></g>
  </g>
);

// ── the FBI wanted poster (1962): three portraits, numbers, descriptions (as text strips) ──────────────────────────
export const WantedPoster: React.FC<{ w: number; children: [React.ReactNode, React.ReactNode, React.ReactNode] }> = ({ w, children }) => {
  const h = w * 1.3, pw = w * 0.28, ph = pw * 1.25;
  return (
    <g>
      <rect x={0} y={0} width={w} height={h} fill="#f2ead4" stroke={INK} strokeWidth={5} />
      <text x={w / 2} y={h * 0.08} textAnchor="middle" fontFamily="Oswald, sans-serif" fontWeight={700} fontSize={w * 0.09} fill="#1a1a1a">WANTED BY FBI</text>
      <text x={w / 2} y={h * 0.125} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={w * 0.032} fill="#5a1a1a">ESCAPED FEDERAL PRISONERS · JUNE 11, 1962</text>
      {children.map((c, i) => (
        <g key={i} transform={`translate(${w * 0.04 + i * (pw + w * 0.04)} ${h * 0.16})`}>
          <rect x={0} y={0} width={pw} height={ph} fill="#c8c4b8" stroke={INK} strokeWidth={3} />
          <svg x={0} y={0} width={pw} height={ph} viewBox={`0 0 ${pw} ${ph}`}>{c}</svg>
          <text x={pw / 2} y={ph + w * 0.045} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={w * 0.03} fill="#1a1a1a">{["F. L. MORRIS", "J. W. ANGLIN", "C. ANGLIN"][i]}</text>
          {Array.from({ length: 4 }, (_, k) => <rect key={k} x={pw * 0.08} y={ph + w * 0.07 + k * w * 0.03} width={pw * (0.84 - (k % 2) * 0.2)} height={w * 0.012} fill="#8a8270" />)}
        </g>
      ))}
      {Array.from({ length: 6 }, (_, k) => <rect key={k} x={w * 0.06} y={h * 0.76 + k * w * 0.04} width={w * (0.88 - (k % 3) * 0.12)} height={w * 0.014} fill="#9a927e" />)}
    </g>
  );
};

// ── the 2013 letter (typed, signed «John Anglin») ──────────────────────────────────────────────────────────────────
export const Letter2013: React.FC<{ w: number }> = ({ w }) => (
  <g>
    <rect x={0} y={0} width={w} height={w * 1.3} fill="#fbf8ee" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 12 }, (_, k) => <rect key={k} x={w * 0.08} y={w * 0.12 + k * w * 0.075} width={w * (0.84 - (k % 4) * 0.1)} height={w * 0.02} fill="#5a5a5a" opacity={0.7} />)}
    <path d={`M ${w * 0.5} ${w * 1.15} c 20 -30 40 10 60 -10 s 30 20 60 -6 s 40 8 60 -4`} stroke="#1a2a6a" strokeWidth={4} fill="none" />
    <text x={w * 0.66} y={w * 1.24} textAnchor="middle" fontFamily={MONO} fontSize={w * 0.05} fill="#1a1a1a">John Anglin</text>
  </g>
);

// a small date / place card used in the sheet
export const Caption: React.FC<{ x: number; y: number; text: string; s?: number }> = ({ x, y, text, s = 30 }) => (
  <text x={x} y={y} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={s} fill="#2a1f18">{text}</text>
);

// ── more set pieces ─────────────────────────────────────────────────────────────────────────────────────────────
// the prison launch (the «Warden Johnston»): a white cabin boat with a dark hull
export const Launch: React.FC<{ x: number; y: number; s?: number; t?: number; flip?: boolean }> = ({ x, y, s = 1, t = 0, flip }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 2.2) * 4}) scale(${flip ? -s : s} ${s}) rotate(${Math.sin(t * 1.7) * 1.2})`}>
    <path d="M -260 -30 H 250 L 220 40 H -230 Z" fill="#1e2a3a" stroke={INK} strokeWidth={5} />
    <path d="M -262 -30 H 252" stroke="#e8e4dc" strokeWidth={8} />
    <rect x={-150} y={-120} width={220} height={90} fill="#f4f2ec" stroke={INK} strokeWidth={5} />
    {[-130, -80, -30, 20].map((wx) => <rect key={wx} x={wx} y={-104} width={36} height={30} fill="#7a96aa" stroke={INK} strokeWidth={2} />)}
    <rect x={-120} y={-150} width={130} height={30} fill="#e8e4dc" stroke={INK} strokeWidth={4} />
    <path d="M -40 -150 V -210" stroke={INK} strokeWidth={4} /><path d="M -40 -210 l 40 10 l -40 10 Z" fill="#c0362c" />
    <text x={150} y={10} textAnchor="middle" fontFamily="Oswald, sans-serif" fontWeight={700} fontSize={22} fill="#e8e4dc">WARDEN JOHNSTON</text>
  </g>
);
export const Gull: React.FC<{ x: number; y: number; t: number; s?: number; seed?: number }> = ({ x, y, t, s = 1, seed = 0 }) => {
  const f = Math.sin(t * 9 + seed * 2) * 14;
  return <path transform={`translate(${x} ${y}) scale(${s})`} d={`M -30 ${-f} Q -14 ${-6 - f * 0.4} 0 0 Q 14 ${-6 - f * 0.4} 30 ${-f}`} stroke="#2a2a2a" strokeWidth={4} fill="none" strokeLinecap="round" />;
};
// the accordion, the bellows breathing in and out (open 0..1)
export const Accordion: React.FC<{ x: number; y: number; s?: number; open?: number }> = ({ x, y, s = 1, open = 0.5 }) => {
  const w = 60 + open * 70;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-w / 2 - 40} y={-60} width={40} height={120} rx={6} fill="#7a1a2a" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${-w / 2 - 34 + (i % 2) * 14} ${-48 + Math.floor(i / 2) * 15} h 6`} stroke="#f4f0e4" strokeWidth={6} strokeLinecap="round" />)}
      <rect x={w / 2} y={-60} width={40} height={120} rx={6} fill="#7a1a2a" stroke={INK} strokeWidth={4} />
      <path d={`M ${-w / 2} -56 ${Array.from({ length: 9 }, (_, i) => `L ${-w / 2 + (w * (i + 0.5)) / 9} ${i % 2 ? -56 : -48} L ${-w / 2 + (w * (i + 1)) / 9} -56`).join(" ")} V 56 ${Array.from({ length: 9 }, (_, i) => `L ${w / 2 - (w * (i + 0.5)) / 9} ${i % 2 ? 56 : 48} L ${w / 2 - (w * (i + 1)) / 9} 56`).join(" ")} Z`} fill="#e8d8c0" stroke={INK} strokeWidth={3} />
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${-w / 2 + (w * (i + 1)) / 9} -56 V 56`} stroke="#a89070" strokeWidth={3} />)}
    </g>
  );
};
// a water thermometer (value in °C)
export const Thermo: React.FC<{ x: number; y: number; v: number; s?: number }> = ({ x, y, v, s = 1 }) => {
  const h = 300 * Math.max(0, Math.min(1, v / 30));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-34} y={-360} width={68} height={380} rx={34} fill="#f4f6f8" stroke={INK} strokeWidth={5} />
      <rect x={-14} y={-330 + (300 - h)} width={28} height={h + 20} fill="#2a7ac8" />
      <circle cx={0} cy={30} r={46} fill="#2a7ac8" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M 18 ${-330 + i * 50} h 14`} stroke={INK} strokeWidth={3} />)}
    </g>
  );
};
// a coast-guard search boat with a searchlight
export const SearchBoat: React.FC<{ x: number; y: number; s?: number; t: number; beam?: number; flip?: boolean }> = ({ x, y, s = 1, t, beam = 0, flip }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 3) * 5}) scale(${flip ? -s : s} ${s})`}>
    {beam > 0 && <path d={`M 40 -110 L 600 ${-40 + Math.sin(t * 1.3) * 60} L 600 ${80 + Math.sin(t * 1.3) * 60} Z`} fill="#fff6c0" opacity={0.18 * beam} />}
    <path d="M -180 -20 H 190 L 160 36 H -160 Z" fill="#f4f2ec" stroke={INK} strokeWidth={5} />
    <path d="M -30 -20 L 30 36" stroke="#c0362c" strokeWidth={16} /><path d="M -2 -20 L 46 36" stroke="#2a4a8a" strokeWidth={6} />
    <rect x={-100} y={-90} width={120} height={70} fill="#f4f2ec" stroke={INK} strokeWidth={4} />
    {[-90, -50, -10].map((wx) => <rect key={wx} x={wx} y={-78} width={26} height={22} fill="#4a6a7a" />)}
    <circle cx={34} cy={-104} r={12} fill="#fff2a0" stroke={INK} strokeWidth={3} />
  </g>
);
// a small plane (search aircraft) seen from below/side
export const Plane: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -120 0 Q -100 -16 60 -12 Q 110 -8 120 0 Q 110 8 60 12 Q -100 16 -120 0 Z" fill="#c8ccd0" stroke={INK} strokeWidth={4} />
    <path d="M -10 -10 L -50 -90 H -20 L 30 -10 Z M -10 10 L -40 60 H -16 L 30 10 Z" fill="#b8bcc0" stroke={INK} strokeWidth={4} />
    <path d="M -110 -4 L -130 -40 H -112 L -96 -6 Z" fill="#b8bcc0" stroke={INK} strokeWidth={3} />
    <g transform="translate(122 0)"><ellipse rx={4} ry={30 * Math.abs(Math.sin(t * 40))} fill="#5a5a5a" opacity={0.6} /></g>
  </g>
);
// an envelope (closed or opening)
export const Envelope: React.FC<{ x: number; y: number; w: number; open?: number; rot?: number }> = ({ x, y, w, open = 0, rot = 0 }) => {
  const h = w * 0.62;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#e8dcc0" stroke={INK} strokeWidth={5} />
      <path d={`M ${-w / 2} ${-h / 2} L 0 ${-h / 2 + h * 0.55 * (1 - 2 * open)} L ${w / 2} ${-h / 2}`} fill="#d8ccb0" stroke={INK} strokeWidth={5} />
      <path d={`M ${-w / 2} ${h / 2} L 0 ${h * 0.05} L ${w / 2} ${h / 2}`} fill="none" stroke={INK} strokeWidth={3} opacity={0.5} />
      <rect x={w * 0.28} y={-h * 0.4} width={w * 0.14} height={w * 0.16} fill="#c4161c" stroke={INK} strokeWidth={2} />
      {Array.from({ length: 3 }, (_, k) => <rect key={k} x={-w * 0.3} y={h * 0.05 + k * h * 0.12} width={w * (0.4 - k * 0.06)} height={h * 0.05} fill="#5a5a5a" opacity={0.6} />)}
    </g>
  );
};
// a heap of raincoats (n visible)
export const Raincoat: React.FC<{ x: number; y: number; s?: number; rot?: number; c?: string }> = ({ x, y, s = 1, rot = 0, c = "#4a4a3a" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -60 -80 L -20 -96 L 0 -80 L 20 -96 L 60 -80 L 96 20 L 70 30 L 56 -10 L 60 90 H -60 L -56 -10 L -70 30 L -96 20 Z" fill={c} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M 0 -80 V 90" stroke={INK} strokeWidth={3} />{[-40, -6, 28, 62].map((by) => <circle key={by} cx={8} cy={by} r={4} fill="#1a1a1a" />)}
  </g>
);
// a rotating red alarm light (on 0..1)
export const Siren: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M 0 0 L ${Math.cos(t * 8) * 900} ${-120} L ${Math.cos(t * 8) * 900} 120 Z`} fill="#ff2a1a" opacity={0.18 * Math.abs(Math.sin(t * 8))} />
    <rect x={-30} y={-10} width={60} height={24} fill="#3a3a3a" stroke={INK} strokeWidth={3} />
    <path d="M -24 -10 Q -24 -56 0 -56 Q 24 -56 24 -10 Z" fill="#e8201a" stroke={INK} strokeWidth={3} />
    <ellipse cx={-6 + Math.sin(t * 8) * 10} cy={-32} rx={6} ry={14} fill="#ffd0c0" opacity={0.8} />
  </g>
);
