import React from "react";
import { FONT_NUM, FONT_TEXT } from "../fonts";

// Props for video 05 (Ceaușescu). Every vehicle is drawn NOSE RIGHT and moves to the right; wheels turn forward
// (clockwise) with t. Ground contact at y=0 unless noted.
export const INK = "#1d1512";

export const Wheel: React.FC<{ x: number; r: number; t: number; rim?: string; y?: number }> = ({ x, r, t, rim = "#a8acb2", y = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${t * 720})`}>
    <circle r={r} fill="#16161a" stroke={INK} strokeWidth={4} />
    <circle r={r * 0.58} fill={rim} stroke={INK} strokeWidth={3} />
    {[0, 90, 180, 270].map((a) => <path key={a} d={`M 0 0 L ${Math.cos((a * Math.PI) / 180) * r * 0.55} ${Math.sin((a * Math.PI) / 180) * r * 0.55}`} stroke="#555" strokeWidth={4} />)}
    <circle r={r * 0.16} fill="#444" />
  </g>
);

// Dacia 1300 — the Romanian family saloon of the period (boxy, chrome bumpers). Nose right, ~460 long.
export const Dacia: React.FC<{ x: number; y: number; s?: number; t?: number; color?: string; lights?: boolean }> = ({ x, y, s = 1, t = 0, color = "#e8e2d0", lights }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {lights && <path d="M 236 -50 L 760 -140 L 760 30 Z" fill="#fff4c0" opacity={0.25} />}
    <ellipse cx={0} cy={4} rx={235} ry={14} fill="#000" opacity={0.3} />
    <path d="M -232 -24 L -230 -78 L -150 -84 L -96 -140 L 90 -140 L 148 -84 L 226 -78 L 232 -24 L 226 -12 L -226 -12 Z" fill={color} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -84 -88 L -50 -128 L 0 -128 L 0 -88 Z M 14 -88 L 14 -128 L 80 -128 L 128 -88 Z" fill="#6a8aa6" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -60 -94 L -38 -120 L -24 -120 L -46 -94 Z" fill="#fff" opacity={0.35} />
    <path d="M -228 -56 H 230" stroke="#000" strokeWidth={2} opacity={0.25} />
    <path d="M 4 -86 V -20 M -86 -80 V -20" stroke={INK} strokeWidth={2.5} opacity={0.4} />
    <rect x={-244} y={-34} width={30} height={12} rx={3} fill="#d8dce0" stroke={INK} strokeWidth={2.5} />
    <rect x={214} y={-34} width={30} height={12} rx={3} fill="#d8dce0" stroke={INK} strokeWidth={2.5} />
    <rect x={216} y={-66} width={18} height={16} rx={3} fill="#fff6c4" stroke={INK} strokeWidth={2.5} />
    <rect x={-234} y={-66} width={12} height={18} rx={2} fill="#c8321e" stroke={INK} strokeWidth={2.5} />
    <rect x={-40} y={-74} width={22} height={6} rx={3} fill="#888" />
    <g transform="translate(0 -12)"><Wheel x={-140} r={36} t={t} /><Wheel x={146} r={36} t={t} /></g>
  </g>
);

// the escape helicopter (a white Dauphin with red and blue stripes), side view, nose right. Rotor blur spins with t.
export const Heli: React.FC<{ x: number; y: number; s?: number; t?: number; tilt?: number }> = ({ x, y, s = 1, t = 0, tilt = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
    {/* tail boom + fenestron + fin */}
    <path d="M -110 -30 L -330 -46 L -330 -26 L -110 4 Z" fill="#f2f0ea" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -330 -46 L -360 -120 L -326 -120 L -300 -44 Z" fill="#f2f0ea" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <circle cx={-338} cy={-40} r={24} fill="#d8d4ca" stroke={INK} strokeWidth={5} />
    <path d="M -352 -40 H -324 M -338 -54 V -26" stroke="#555" strokeWidth={3} transform={`rotate(${t * 2000} -338 -40)`} />
    {/* body */}
    <path d="M -130 -60 Q -120 -112 -40 -118 L 70 -118 Q 150 -112 178 -50 Q 186 -14 150 0 L -110 6 Q -140 -10 -130 -60 Z" fill="#f4f2ec" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -124 -34 L 172 -40 L 176 -26 L -118 -18 Z" fill="#c4161c" />
    <path d="M -120 -16 L 168 -22 L 164 -12 L -114 -6 Z" fill="#0b3c9e" />
    <path d="M -110 -30 L -330 -42 L -330 -36 L -110 -22 Z" fill="#c4161c" />
    {/* cockpit glass + cabin windows + door */}
    <path d="M 84 -110 Q 146 -104 168 -56 L 104 -56 Z" fill="#5a7a96" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M 100 -100 Q 130 -96 146 -70 L 112 -70 Z" fill="#fff" opacity={0.35} />
    {[-80, -20, 36].map((wx) => <rect key={wx} x={wx} y={-102} width={44} height={36} rx={8} fill="#5a7a96" stroke={INK} strokeWidth={3.5} />)}
    <path d="M -96 -110 L -96 -6 M 72 -114 L 72 -2" stroke={INK} strokeWidth={2.5} opacity={0.4} />
    {/* engine hump, mast */}
    <path d="M -70 -118 Q -60 -146 0 -148 Q 60 -146 70 -118 Z" fill="#e6e2d8" stroke={INK} strokeWidth={5} />
    <rect x={-8} y={-168} width={16} height={22} fill="#666" stroke={INK} strokeWidth={3} />
    {/* skids */}
    <path d="M -90 6 L -100 34 M 110 2 L 120 34" stroke="#3a3a3a" strokeWidth={8} />
    <path d="M -150 36 H 170 Q 190 36 196 24" stroke="#3a3a3a" strokeWidth={9} fill="none" strokeLinecap="round" />
    {/* main rotor: a thin blur disc plus one blade at the current angle (seen edge-on) */}
    <ellipse cx={0} cy={-170} rx={330} ry={16} fill="#2a2a2a" opacity={0.18} />
    <path d={`M 0 -170 L ${Math.cos(t * 40) * 330} ${-170 + Math.sin(t * 40) * 12}`} stroke="#2a2a2a" strokeWidth={8} strokeLinecap="round" opacity={0.75} />
    <path d={`M 0 -170 L ${-Math.cos(t * 40) * 330} ${-170 - Math.sin(t * 40) * 12}`} stroke="#2a2a2a" strokeWidth={8} strokeLinecap="round" opacity={0.75} />
  </g>
);

// CFR freight train: red diesel locomotive (nose right) pulling wagons of exported food. Ground (rail) at y=0.
export const Train: React.FC<{ x: number; y: number; s?: number; t?: number; wagons?: number }> = ({ x, y, s = 1, t = 0, wagons = 4 }) => {
  const loads = [["CARNE", "#b84a3a"], ["OUĂ", "#e8d8b0"], ["GRÂU", "#d9b44a"], ["ZAHĂR", "#f0eee8"], ["CARNE", "#b84a3a"]];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {Array.from({ length: wagons }, (_, i) => {
        const wx = -620 - i * 560;
        const [lab, col] = loads[i % loads.length];
        return (
          <g key={i}>
            <rect x={wx - 250} y={-250} width={500} height={210} fill="#6a3a2a" stroke={INK} strokeWidth={6} />
            {[0, 1, 2, 3].map((k) => <path key={k} d={`M ${wx - 250 + k * 125 + 62} -250 V -40`} stroke="#4a2a1e" strokeWidth={5} />)}
            {/* crates piled above an open wagon edge */}
            {[0, 1, 2].map((k) => <g key={k}><rect x={wx - 210 + k * 140} y={-330} width={130} height={86} fill="#c8a066" stroke={INK} strokeWidth={4} /><path d={`M ${wx - 210 + k * 140} -330 L ${wx - 80 + k * 140} -244 M ${wx - 80 + k * 140} -330 L ${wx - 210 + k * 140} -244`} stroke="#8a6a3a" strokeWidth={3} /></g>)}
            <rect x={wx - 140} y={-200} width={280} height={64} fill={col} stroke={INK} strokeWidth={4} />
            <text x={wx} y={-154} textAnchor="middle" fontFamily={FONT_TEXT} fontWeight={900} fontSize={42} fill={INK}>{lab}</text>
            <text x={wx} y={-62} textAnchor="middle" fontFamily={FONT_TEXT} fontWeight={800} fontSize={28} fill="#e8d8b0">EXPORT</text>
            <rect x={wx - 260} y={-40} width={520} height={14} fill="#2a2a2a" />
            <Wheel x={wx - 170} r={36} t={t} y={-36} rim="#5a5a5a" /><Wheel x={wx - 90} r={36} t={t} y={-36} rim="#5a5a5a" />
            <Wheel x={wx + 90} r={36} t={t} y={-36} rim="#5a5a5a" /><Wheel x={wx + 170} r={36} t={t} y={-36} rim="#5a5a5a" />
            <rect x={wx + 250} y={-90} width={60} height={14} fill="#333" />
          </g>
        );
      })}
      {/* locomotive (LDE 2100 style): long red hood, cab, yellow stripe */}
      <path d="M -330 -40 L -330 -300 L 250 -300 Q 320 -296 330 -220 L 340 -40 Z" fill="#b8241e" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M -330 -120 H 336" stroke="#f2c22a" strokeWidth={18} />
      <path d="M 200 -290 L 300 -290 Q 322 -272 326 -210 L 200 -210 Z" fill="#5a7a96" stroke={INK} strokeWidth={4} />
      {[-280, -180, -80, 20].map((gx) => <rect key={gx} x={gx} y={-270} width={70} height={110} rx={6} fill="#8a1a16" stroke={INK} strokeWidth={3} />)}
      <circle cx={318} cy={-90} r={14} fill="#fff6c4" stroke={INK} strokeWidth={3} />
      <rect x={-340} y={-40} width={690} height={18} fill="#2a2a2a" />
      {[-240, -130, 130, 240].map((wx) => <Wheel key={wx} x={wx} r={40} t={t} y={-40} rim="#5a5a5a" />)}
      {/* exhaust puffs drift back (left), as they would from a train moving right */}
      {[0, 1, 2, 3].map((k) => { const p = (t * 1.4 + k / 4) % 1; return <circle key={k} cx={-120 - p * 380} cy={-330 - p * 160} r={30 + p * 60} fill="#6a6a6a" opacity={0.45 * (1 - p)} />; })}
    </g>
  );
};

// track bed for the train
export const Rails: React.FC<{ y: number; t: number; s?: number }> = ({ y, t, s = 1 }) => (
  <g transform={`translate(0 ${y}) scale(${s} ${s})`}>
    <rect x={-400} y={-12} width={4000} height={60} fill="#5a5046" />
    {Array.from({ length: 40 }, (_, i) => <rect key={i} x={i * 90 - 300} y={-6} width={50} height={24} fill="#4a3a2a" />)}
    <rect x={-400} y={-18} width={4000} height={10} fill="#8a8e94" />
  </g>
);

// bulldozer (nose/blade to the right, drives right), tracks turning
export const Bulldozer: React.FC<{ x: number; y: number; s?: number; t?: number; blade?: number }> = ({ x, y, s = 1, t = 0, blade = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={250} ry={14} fill="#000" opacity={0.3} />
    {/* tracks */}
    <rect x={-210} y={-90} width={360} height={90} rx={45} fill="#2a2a2a" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 9 }, (_, i) => { const k = ((i / 9 + t * 0.6) % 1) * 360 - 210; return <path key={i} d={`M ${k} -90 v 10 M ${k} 0 v -10`} stroke="#555" strokeWidth={6} />; })}
    {[-160, -80, 0, 80, 110].map((wx) => <Wheel key={wx} x={wx} r={28} t={t} y={-45} rim="#666" />)}
    {/* body + cab */}
    <path d="M -200 -90 L -200 -190 L 40 -190 L 120 -150 L 150 -90 Z" fill="#e8a821" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -180 -190 L -180 -330 L -30 -330 L -10 -190 Z" fill="#e8a821" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -160 -310 L -50 -310 L -36 -210 L -160 -210 Z" fill="#6a8aa6" stroke={INK} strokeWidth={4} />
    <rect x={10} y={-240} width={18} height={56} fill="#333" stroke={INK} strokeWidth={3} />
    {[0, 1, 2].map((k) => { const p = (t * 1.2 + k / 3) % 1; return <circle key={k} cx={19 - p * 120} cy={-250 - p * 140} r={14 + p * 40} fill="#333" opacity={0.5 * (1 - p)} />; })}
    {/* push arm + blade at the front */}
    <path d="M 60 -110 L 200 -80" stroke="#c88a18" strokeWidth={22} strokeLinecap="round" />
    <g transform={`translate(0 ${-blade * 30})`}>
      <path d="M 196 -170 Q 250 -110 214 0 L 236 0 Q 274 -110 220 -176 Z" fill="#d89a1c" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    </g>
  </g>
);

// old Bucharest: two-storey houses with tiled roofs and a small church with onion-less Byzantine domes
export const OldHouse: React.FC<{ x: number; y: number; s?: number; c?: string; roof?: string; crumble?: number }> = ({ x, y, s = 1, c = "#e2c9a0", roof = "#a84a2a", crumble = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${crumble * -18} 120 0) translate(0 ${crumble * 120})`} opacity={1 - crumble * 0.6}>
    <rect x={0} y={-260} width={240} height={260} fill={c} stroke={INK} strokeWidth={5} />
    <path d="M -20 -260 L 120 -360 L 260 -260 Z" fill={roof} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {[30, 140].map((wx) => [-230, -120].map((wy) => <g key={`${wx}${wy}`}><rect x={wx} y={wy} width={70} height={80} fill="#4a5a6a" stroke={INK} strokeWidth={3.5} /><path d={`M ${wx + 35} ${wy} v 80 M ${wx} ${wy + 34} h 70`} stroke="#c8c0b0" strokeWidth={3} /></g>))}
    <rect x={92} y={-70} width={56} height={70} fill="#6a4a2a" stroke={INK} strokeWidth={3.5} />
  </g>
);
export const Church: React.FC<{ x: number; y: number; s?: number; crumble?: number }> = ({ x, y, s = 1, crumble = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${crumble * 14} 0 0) translate(0 ${crumble * 140})`} opacity={1 - crumble * 0.6}>
    <rect x={-150} y={-300} width={300} height={300} fill="#efe6d4" stroke={INK} strokeWidth={5} />
    <rect x={-60} y={-470} width={120} height={170} fill="#efe6d4" stroke={INK} strokeWidth={5} />
    <path d="M -70 -470 Q 0 -560 70 -470 Z" fill="#5a6a72" stroke={INK} strokeWidth={5} />
    <path d="M 0 -560 V -620 M -18 -596 H 18" stroke="#c8a040" strokeWidth={7} />
    <path d="M -170 -300 L 0 -360 L 170 -300 Z" fill="#5a6a72" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {[-100, 60].map((wx) => <path key={wx} d={`M ${wx} -100 V -200 Q ${wx + 20} -230 ${wx + 40} -200 V -100 Z`} fill="#4a5a6a" stroke={INK} strokeWidth={3.5} />)}
    <path d="M -36 0 V -110 Q 0 -150 36 -110 V 0 Z" fill="#6a4a2a" stroke={INK} strokeWidth={4} />
  </g>
);

// the Palace of the People (Casa Poporului): a vast white stepped block, rows of arched windows, central tower
export const Palace: React.FC<{ x: number; y: number; s?: number; build?: number; lit?: number }> = ({ x, y, s = 1, build = 1, lit = 0 }) => {
  const tiers = [[1500, 210], [1200, 170], [900, 140], [600, 120], [320, 120]];
  let top = 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {tiers.map(([w, h], i) => {
        const y0 = top - h;
        top = y0;
        const vis = Math.min(1, Math.max(0, build * tiers.length - i));
        if (vis <= 0) return null;
        const cols = Math.floor(w / 46);
        return (
          <g key={i} opacity={vis}>
            <rect x={-w / 2} y={y0} width={w} height={h} fill={i % 2 ? "#ece6da" : "#f4efe4"} stroke={INK} strokeWidth={5} />
            <rect x={-w / 2 - 12} y={y0 - 12} width={w + 24} height={18} fill="#ddd5c4" stroke={INK} strokeWidth={4} />
            {Array.from({ length: cols }, (_, c) => {
              const wx = -w / 2 + 14 + c * 46;
              return <path key={c} d={`M ${wx} ${y0 + h - 18} V ${y0 + 40} Q ${wx + 13} ${y0 + 20} ${wx + 26} ${y0 + 40} V ${y0 + h - 18} Z`} fill={lit > 0 && (c + i) % 3 === 0 ? "#ffd98a" : "#7a8590"} stroke={INK} strokeWidth={2.5} />;
            })}
            {/* columns on the central bay */}
            {i < 3 && Array.from({ length: 9 }, (_, c) => <rect key={`c${c}`} x={-140 + c * 35 - 6} y={y0 + 10} width={12} height={h - 20} fill="#fffaf0" stroke={INK} strokeWidth={2} />)}
          </g>
        );
      })}
      {build >= 0.98 && <g><path d={`M -60 ${top - 10} L -60 ${top - 110} L 60 ${top - 110} L 60 ${top - 10} Z`} fill="#f4efe4" stroke={INK} strokeWidth={5} /><path d={`M 0 ${top - 110} V ${top - 210}`} stroke="#c8c0b0" strokeWidth={6} /><RedFlag x={0} y={top - 210} w={70} /></g>}
    </g>
  );
};
const RedFlag: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={0} y={0} width={w / 3} height={w * 0.66} fill="#0b3c9e" /><rect x={w / 3} y={0} width={w / 3} height={w * 0.66} fill="#f7d116" /><rect x={(2 * w) / 3} y={0} width={w / 3} height={w * 0.66} fill="#ce1126" />
    <rect x={0} y={0} width={w} height={w * 0.66} fill="none" stroke={INK} strokeWidth={3} />
  </g>
);

// Romanian village (Scornicești, 1920s): whitewashed house, tall shingled roof, wooden porch, fence, well sweep
export const VillageHouse: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-300} y={-300} width={600} height={300} fill="#f2ede0" stroke={INK} strokeWidth={6} />
    <path d="M -300 -40 H 300" stroke="#5a8aa8" strokeWidth={40} opacity={0.75} />
    <path d="M -380 -300 L 0 -560 L 380 -300 Z" fill="#6a5440" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${-340 + i * 12} ${-300 - i * 32} H ${340 - i * 12}`} stroke="#4a3a2a" strokeWidth={4} opacity={0.6} />)}
    {/* porch posts */}
    {[-260, -130, 130, 260].map((px) => <rect key={px} x={px - 10} y={-300} width={20} height={300} fill="#8a6440" stroke={INK} strokeWidth={4} />)}
    <rect x={-300} y={-120} width={600} height={14} fill="#8a6440" stroke={INK} strokeWidth={3} />
    {[-200, 160].map((wx) => <g key={wx}><rect x={wx} y={-240} width={70} height={80} fill="#3a4a5a" stroke={INK} strokeWidth={4} /><path d={`M ${wx + 35} -240 v 80 M ${wx} -200 h 70`} stroke="#d8d0c0" strokeWidth={4} /></g>)}
    <rect x={-40} y={-220} width={80} height={220} fill="#6a4a2a" stroke={INK} strokeWidth={4} />
  </g>
);
export const Fence: React.FC<{ y: number; x0: number; x1: number; h?: number }> = ({ y, x0, x1, h = 120 }) => (
  <g>
    {Array.from({ length: Math.ceil((x1 - x0) / 40) }, (_, i) => <path key={i} d={`M ${x0 + i * 40} ${y} V ${y - h} l 10 -16 l 10 16 V ${y}`} fill="#9a7a54" stroke={INK} strokeWidth={3} />)}
    <path d={`M ${x0} ${y - h * 0.3} H ${x1} M ${x0} ${y - h * 0.75} H ${x1}`} stroke="#7a5a3a" strokeWidth={8} />
  </g>
);
export const WellSweep: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-60} y={-90} width={120} height={90} fill="#9a7a54" stroke={INK} strokeWidth={4} />
    <path d="M 120 0 L 110 -360" stroke="#6a4a2a" strokeWidth={14} />
    <g transform={`rotate(${Math.sin(t * 0.8) * 6} 110 -340)`}>
      <path d="M -120 -260 L 330 -420" stroke="#7a5a3a" strokeWidth={10} strokeLinecap="round" />
      <path d="M -116 -260 V -110" stroke="#4a3a2a" strokeWidth={4} />
      <rect x={-134} y={-112} width={36} height={34} fill="#6a5a4a" stroke={INK} strokeWidth={3} />
    </g>
  </g>
);

// cobbler's bench: a shoe on the last, hammer, nails; finished boots hang on the wall
export const Boot: React.FC<{ x: number; y: number; s?: number; c?: string; rot?: number }> = ({ x, y, s = 1, c = "#4a2e1e", rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -30 -120 L 30 -120 L 34 -30 Q 90 -24 100 0 L -36 0 Z" fill={c} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -36 0 H 100" stroke="#1a120c" strokeWidth={8} />
    <path d="M -24 -90 H 24 M -22 -64 H 26" stroke="#000" strokeWidth={2} opacity={0.3} />
  </g>
);

// prison window/cell bars
export const Bars: React.FC<{ x: number; y: number; w: number; h: number; n?: number; c?: string }> = ({ x, y, w, h, n = 7, c = "#3a3a3e" }) => (
  <g>
    <rect x={x} y={y} width={w} height={20} fill={c} stroke={INK} strokeWidth={4} />
    <rect x={x} y={y + h - 20} width={w} height={20} fill={c} stroke={INK} strokeWidth={4} />
    {Array.from({ length: n }, (_, i) => <rect key={i} x={x + (i + 0.5) * (w / n) - 9} y={y} width={18} height={h} fill={c} stroke={INK} strokeWidth={3.5} />)}
  </g>
);

// a 1980s typewriter with the registration tag the Securitate demanded
export const Typewriter: React.FC<{ x: number; y: number; s?: number; tag?: number; t?: number }> = ({ x, y, s = 1, tag = 0, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={10} rx={300} ry={24} fill="#000" opacity={0.3} />
    <rect x={-160} y={-330} width={320} height={210} fill="#fbfaf4" stroke={INK} strokeWidth={4} />
    {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M -130 ${-300 + k * 30} H ${-130 + (k === 4 ? (t * 260) % 260 : 240)}`} stroke="#555" strokeWidth={5} />)}
    <rect x={-250} y={-150} width={500} height={50} rx={20} fill="#2a2a2a" stroke={INK} strokeWidth={5} />
    <path d="M -270 -50 L -230 -110 L 230 -110 L 270 -50 L 270 0 L -270 0 Z" fill="#4a5a4a" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {Array.from({ length: 3 }, (_, r) => Array.from({ length: 11 - r }, (_, c) => <circle key={`${r}${c}`} cx={-200 + r * 18 + c * 40} cy={-84 + r * 26} r={13} fill="#1a1a1a" stroke="#888" strokeWidth={2} />))}
    {tag > 0 && (
      <g transform={`translate(190 -30) rotate(${10 - tag * 4}) scale(${tag})`}>
        <path d="M -40 -60 L 0 -10" stroke="#8a7a5a" strokeWidth={3} />
        <rect x={-110} y={-130} width={220} height={120} rx={8} fill="#efe2b8" stroke={INK} strokeWidth={4} />
        <circle cx={-90} cy={-110} r={7} fill="none" stroke={INK} strokeWidth={3} />
        <text x={0} y={-90} textAnchor="middle" fontFamily={FONT_TEXT} fontWeight={900} fontSize={22} fill="#7a1a14">MILIȚIA</text>
        <text x={0} y={-58} textAnchor="middle" fontFamily={FONT_TEXT} fontWeight={700} fontSize={20} fill={INK}>Înregistrat</text>
        <text x={0} y={-28} textAnchor="middle" fontFamily={FONT_TEXT} fontWeight={900} fontSize={24} fill={INK}>Nr. 08417</text>
      </g>
    )}
  </g>
);

// reel-to-reel tape recorder of the listening post; reels turn with t
export const Recorder: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-260} y={-280} width={520} height={280} rx={16} fill="#7a7468" stroke={INK} strokeWidth={6} />
    {[-130, 130].map((rx, i) => (
      <g key={rx} transform={`translate(${rx} -170) rotate(${t * 300 + i * 40})`}>
        <circle r={86} fill="#2a2a2a" stroke={INK} strokeWidth={4} />
        <circle r={i ? 70 : 52} fill="#5a3a2a" />
        <circle r={22} fill="#c8c8c8" stroke={INK} strokeWidth={3} />
        {[0, 120, 240].map((a) => <path key={a} d={`M 0 0 L ${Math.cos((a * Math.PI) / 180) * 20} ${Math.sin((a * Math.PI) / 180) * 20}`} stroke="#444" strokeWidth={6} />)}
      </g>
    ))}
    <path d="M -130 -84 L 0 -60 L 130 -84" stroke="#3a2a20" strokeWidth={4} fill="none" />
    {[-180, -120, -60, 0, 60].map((bx) => <rect key={bx} x={bx} y={-44} width={44} height={26} rx={4} fill="#d8d0c0" stroke={INK} strokeWidth={3} />)}
    <rect x={120} y={-48} width={110} height={34} fill="#1a1a14" stroke={INK} strokeWidth={3} />
    <path d={`M 130 -20 L ${150 + Math.abs(Math.sin(t * 9)) * 70} -40`} stroke="#e83a2a" strokeWidth={4} />
  </g>
);

// ration card for bread (cartelă), with tear-off coupons
export const Coupon: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-210} y={-140} width={420} height={280} fill="#e9dfbf" stroke={INK} strokeWidth={5} />
    <text x={0} y={-92} textAnchor="middle" fontFamily={FONT_TEXT} fontWeight={900} fontSize={30} fill="#7a1a14">CARTELĂ</text>
    <text x={0} y={-56} textAnchor="middle" fontFamily={FONT_TEXT} fontWeight={700} fontSize={24} fill={INK}>PÂINE · CARNE</text>
    {Array.from({ length: 2 }, (_, r) => Array.from({ length: 5 }, (_, c) => (
      <g key={`${r}${c}`}><rect x={-190 + c * 76} y={-30 + r * 80} width={70} height={70} fill="#f4ecd0" stroke="#7a6a4a" strokeWidth={2.5} strokeDasharray="6 4" /><text x={-155 + c * 76} y={14 + r * 80} textAnchor="middle" fontFamily={FONT_TEXT} fontWeight={800} fontSize={22} fill="#5a4a2a">{(r * 5 + c + 1)}</text></g>
    )))}
  </g>
);

// an empty state shop: bare shelves, a few identical cans, a "PÂINE" sign and a bored clerk's counter
export const EmptyShop: React.FC<{ t?: number }> = () => (
  <g>
    <rect width={1080} height={1920} fill="#b8b2a2" />
    <rect x={60} y={260} width={960} height={110} fill="#e8e2d2" stroke={INK} strokeWidth={6} />
    <text x={540} y={340} textAnchor="middle" fontFamily={FONT_TEXT} fontWeight={900} fontSize={72} fill="#7a1a14">ALIMENTARA</text>
    {[520, 760, 1000].map((sy) => <g key={sy}><rect x={80} y={sy} width={920} height={26} fill="#8a6a44" stroke={INK} strokeWidth={5} /><rect x={80} y={sy - 210} width={920} height={210} fill="#a29a88" opacity={0.5} /></g>)}
    {/* the few things left: rows of the same can and two jars */}
    {[140, 200, 260].map((cx) => <g key={cx}><rect x={cx} y={450} width={46} height={70} rx={6} fill="#8a9aa0" stroke={INK} strokeWidth={3} /><rect x={cx} y={470} width={46} height={24} fill="#c8321e" /></g>)}
    <g><rect x={780} y={698} width={60} height={62} rx={10} fill="#c8b880" stroke={INK} strokeWidth={3} opacity={0.9} /></g>
    <rect x={0} y={1080} width={1080} height={840} fill="#8a8272" />
    <rect x={40} y={1080} width={1000} height={200} fill="#6a5a44" stroke={INK} strokeWidth={6} />
  </g>
);

// wooden-cabinet TV of the 80s; children drawn into the screen (w x h)
export const OldTV: React.FC<{ x: number; y: number; w: number; h: number; id: string; children?: React.ReactNode; off?: number }> = ({ x, y, w, h, id, children, off = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-50} y={-50} width={w + 230} height={h + 100} rx={30} fill="#6a4a2e" stroke={INK} strokeWidth={8} />
    <rect x={-50} y={-50} width={w + 230} height={h + 100} rx={30} fill="url(#woodGr)" opacity={0.25} />
    <defs>
      <clipPath id={id}><rect width={w} height={h} rx={40} /></clipPath>
      <linearGradient id="woodGr" x1="0" x2="1"><stop offset="0" stopColor="#000" /><stop offset="0.5" stopColor="#fff" /><stop offset="1" stopColor="#000" /></linearGradient>
      <radialGradient id={`${id}-gl`} cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff" stopOpacity={0.18} /><stop offset="1" stopColor="#fff" stopOpacity={0} /></radialGradient>
    </defs>
    <g clipPath={`url(#${id})`}>
      <rect width={w} height={h} fill="#1a1c1a" />
      {children}
      {Array.from({ length: Math.floor(h / 6) }, (_, i) => <path key={i} d={`M 0 ${i * 6} H ${w}`} stroke="#000" strokeWidth={1.5} opacity={0.18} />)}
      {off > 0 && <rect width={w} height={h} fill="#000" opacity={off} />}
      <rect width={w} height={h} fill={`url(#${id}-gl)`} />
    </g>
    <rect width={w} height={h} rx={40} fill="none" stroke="#2a1a10" strokeWidth={10} />
    <rect x={w + 30} y={0} width={130} height={h} rx={12} fill="#4a3220" stroke={INK} strokeWidth={4} />
    {[60, 160].map((ky) => <circle key={ky} cx={w + 95} cy={ky} r={30} fill="#c8c0b0" stroke={INK} strokeWidth={4} />)}
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${w + 50} ${h - 180 + i * 20} H ${w + 140}`} stroke="#2a1a10" strokeWidth={6} />)}
    <path d={`M 40 ${h + 50} L 10 ${h + 170} M ${w + 140} ${h + 50} L ${w + 170} ${h + 170}`} stroke={INK} strokeWidth={14} strokeLinecap="round" />
  </g>
);

// TV static (snow) and the colour test card
export const Static: React.FC<{ w: number; h: number; t: number }> = ({ w, h, t }) => {
  const f = Math.floor(t * 30);
  return (
    <g>
      <rect width={w} height={h} fill="#777" />
      {Array.from({ length: 260 }, (_, i) => {
        const r = Math.sin((i + 1) * 12.9898 + f * 78.233) * 43758.5453;
        const v = r - Math.floor(r);
        const r2 = Math.sin((i + 7) * 39.3468 + f * 11.135) * 24634.6345;
        const v2 = r2 - Math.floor(r2);
        return <rect key={i} x={v * w} y={v2 * h} width={20 + v * 50} height={6} fill={v > 0.5 ? "#eee" : "#222"} />;
      })}
    </g>
  );
};

// tear-off calendar page
export const CalPage: React.FC<{ x: number; y: number; s?: number; day: string; month: string; rot?: number; red?: boolean }> = ({ x, y, s = 1, day, month, rot = 0, red }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-150} y={-180} width={300} height={360} rx={14} fill="#000" opacity={0.3} transform="translate(12 14)" />
    <rect x={-150} y={-180} width={300} height={360} rx={14} fill="#fbf8f0" stroke={INK} strokeWidth={6} />
    <rect x={-150} y={-180} width={300} height={90} rx={14} fill={red ? "#c4161c" : "#2a3a5a"} stroke={INK} strokeWidth={6} />
    <text x={0} y={-118} textAnchor="middle" fontFamily={FONT_NUM} fontSize={50} fill="#fff" direction="rtl">{month}</text>
    <text x={0} y={100} textAnchor="middle" fontFamily={FONT_NUM} fontSize={190} fill={INK}>{day}</text>
  </g>
);

// wall clock; m = minutes past (hand angle)
export const Clock: React.FC<{ x: number; y: number; r: number; m: number; h?: number }> = ({ x, y, r, m, h = 2 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r + 14} fill="#3a2a1e" stroke={INK} strokeWidth={6} />
    <circle r={r} fill="#f4efe2" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M 0 ${-r + 8} V ${-r + (i % 3 ? 22 : 34)}`} stroke={INK} strokeWidth={i % 3 ? 4 : 7} transform={`rotate(${i * 30})`} />)}
    <path d={`M 0 0 L 0 ${-r * 0.5}`} stroke={INK} strokeWidth={10} strokeLinecap="round" transform={`rotate(${(h + m / 60) * 30})`} />
    <path d={`M 0 0 L 0 ${-r * 0.8}`} stroke={INK} strokeWidth={6} strokeLinecap="round" transform={`rotate(${m * 6})`} />
    <circle r={8} fill={INK} />
  </g>
);

// diploma of "Dr. Elena Ceaușescu" in chemistry
export const Diploma: React.FC<{ x: number; y: number; s?: number; rot?: number; q?: number }> = ({ x, y, s = 1, rot = 0, q = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-250} y={-180} width={500} height={360} fill="#000" opacity={0.3} transform="translate(12 14)" />
    <rect x={-250} y={-180} width={500} height={360} fill="#f6efd8" stroke="#8a6a2a" strokeWidth={8} />
    <rect x={-230} y={-160} width={460} height={320} fill="none" stroke="#c8a040" strokeWidth={3} />
    <text x={0} y={-100} textAnchor="middle" fontFamily={FONT_TEXT} fontWeight={900} fontSize={40} fill="#5a3a14">DIPLOMĂ</text>
    <text x={0} y={-50} textAnchor="middle" fontFamily={FONT_TEXT} fontWeight={700} fontSize={26} fill={INK}>DOCTOR ÎN CHIMIE</text>
    <text x={0} y={0} textAnchor="middle" fontFamily={FONT_TEXT} fontWeight={800} fontSize={30} fill={INK}>Elena Ceaușescu</text>
    <path d="M -160 60 H 0 M 60 60 H 180" stroke="#5a4a2a" strokeWidth={3} />
    <circle cx={150} cy={110} r={42} fill="#c4161c" stroke="#7a1a14" strokeWidth={4} />
    <path d="M -150 50 q 30 -30 60 0 t 60 0" stroke="#2a3a7a" strokeWidth={3} fill="none" />
    {q > 0 && <text x={-120} y={140} textAnchor="middle" fontFamily={FONT_TEXT} fontWeight={900} fontSize={170} fill="#c4161c" opacity={q} transform={`rotate(-12 -120 100) scale(${0.6 + q * 0.4})`}>?</text>}
  </g>
);

// Carpathian ridgelines with snow caps
export const Carpathians: React.FC<{ y: number; c1?: string; c2?: string; snow?: string }> = ({ y, c1 = "#5a6a7a", c2 = "#3e4c5a", snow = "#f2f2f0" }) => (
  <g>
    <path d={`M -60 ${y} L 120 ${y - 380} L 250 ${y - 260} L 420 ${y - 520} L 600 ${y - 300} L 760 ${y - 460} L 920 ${y - 280} L 1140 ${y - 420} V ${y + 200} H -60 Z`} fill={c1} />
    <path d={`M 380 ${y - 460} L 420 ${y - 520} L 470 ${y - 450} L 440 ${y - 460} L 420 ${y - 430} Z M 720 ${y - 410} L 760 ${y - 460} L 800 ${y - 400} L 770 ${y - 410} Z M 90 ${y - 340} L 120 ${y - 380} L 160 ${y - 330} Z`} fill={snow} />
    <path d={`M -60 ${y + 60} L 200 ${y - 180} L 380 ${y - 60} L 560 ${y - 220} L 760 ${y - 40} L 960 ${y - 200} L 1140 ${y - 60} V ${y + 300} H -60 Z`} fill={c2} />
    {Array.from({ length: 26 }, (_, i) => <path key={i} d={`M ${i * 44 - 30} ${y + 40 + (i % 3) * 18} l 20 -70 l 20 70 Z`} fill="#24342c" />)}
  </g>
);

// grey socialist apartment blocks (bloc), with a few lit windows
export const Blocks: React.FC<{ y: number; lit?: number; c?: string }> = ({ y, lit = 0.2, c = "#8a8a86" }) => (
  <g>
    {[[-40, 520, 300], [240, 640, 260], [480, 560, 320], [790, 700, 330]].map(([bx, bh, bw], i) => (
      <g key={i}>
        <rect x={bx} y={y - bh} width={bw} height={bh} fill={c} stroke={INK} strokeWidth={5} />
        {Array.from({ length: Math.floor(bh / 70) }, (_, r) => Array.from({ length: Math.floor(bw / 60) }, (_, k) => {
          const on = ((r * 7 + k * 13 + i * 5) % 10) / 10 < lit;
          return <rect key={`${r}-${k}`} x={bx + 16 + k * 60} y={y - bh + 26 + r * 70} width={34} height={40} fill={on ? "#ffcf7a" : "#4a5058"} stroke={INK} strokeWidth={2} />;
        }))}
      </g>
    ))}
  </g>
);
