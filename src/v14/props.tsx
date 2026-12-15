import React from "react";
import { INK } from "../v07/props";

// Props for V14 (the Nizari Ismailis of Alamut, 1090–1256). Everything that moves faces +x (horse heads, trebuchet
// throws to the right); flip the group to go left.

const cl01 = (v: number) => Math.min(1, Math.max(0, v));

// ── the Alborz: layered ridges with snow on the high ones ──────────────────────────────────────────────────────────
export const Mountains: React.FC<{ y: number; far?: string; mid?: string; snow?: boolean; dusk?: number }> = ({ y, far = "#8c95a8", mid = "#6e6a62", snow = true, dusk = 0 }) => (
  <g>
    <path d={`M -100 ${y - 380} L 60 ${y - 620} L 180 ${y - 520} L 330 ${y - 760} L 470 ${y - 560} L 600 ${y - 700} L 760 ${y - 500} L 900 ${y - 820} L 1060 ${y - 560} L 1200 ${y - 640} V ${y} H -100 Z`} fill={far} />
    {snow && <g fill="#f4f6fa" opacity={0.92 - dusk * 0.4}>
      <path d={`M 330 ${y - 760} L 290 ${y - 700} L 312 ${y - 690} L 330 ${y - 712} L 350 ${y - 684} L 372 ${y - 696} Z`} />
      <path d={`M 900 ${y - 820} L 850 ${y - 744} L 878 ${y - 740} L 900 ${y - 770} L 926 ${y - 736} L 956 ${y - 748} Z`} />
      <path d={`M 60 ${y - 620} L 30 ${y - 576} L 52 ${y - 572} L 66 ${y - 590} L 86 ${y - 580} Z`} />
      <path d={`M 600 ${y - 700} L 566 ${y - 652} L 590 ${y - 650} L 604 ${y - 668} L 624 ${y - 654} L 640 ${y - 660} Z`} />
    </g>}
    <path d={`M -100 ${y - 200} L 120 ${y - 380} L 260 ${y - 300} L 420 ${y - 440} L 560 ${y - 330} L 720 ${y - 420} L 880 ${y - 300} L 1000 ${y - 380} L 1200 ${y - 260} V ${y} H -100 Z`} fill={mid} />
    {[[120, 380], [420, 440], [720, 420], [1000, 380]].map(([x, h]) => <path key={x} d={`M ${x} ${y - h} L ${x + 40} ${y - h + 120} L ${x + 20} ${y - h + 200}`} stroke="#000" strokeWidth={4} opacity={0.12} fill="none" />)}
  </g>
);

// poplars and walnut trees of the Alamut valley
export const Poplar: React.FC<{ x: number; y: number; s?: number; c?: string; t?: number }> = ({ x, y, s = 1, c = "#5e7a3a", t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 0 V -60" stroke="#5a4028" strokeWidth={8} />
    <path d={`M 0 -40 C -26 -80 -26 -200 ${Math.sin(t * 2 + x) * 4} -260 C 26 -200 26 -80 0 -40 Z`} fill={c} stroke={INK} strokeWidth={3} />
    <path d="M -6 -80 C -12 -120 -10 -170 -2 -210" stroke="#000" strokeWidth={3} opacity={0.15} fill="none" />
  </g>
);
export const Village: React.FC<{ y: number; x0?: number; n?: number; s?: number; lit?: number; t?: number }> = ({ y, x0 = 0, n = 6, s = 1, lit = 0, t = 0 }) => (
  <g transform={`translate(${x0} ${y}) scale(${s})`}>
    {Array.from({ length: n }, (_, i) => {
      const x = i * 130 + ((i * 37) % 40), h = 60 + ((i * 29) % 40), w = 96 + ((i * 41) % 30);
      return (
        <g key={i}>
          <rect x={x} y={-h} width={w} height={h} fill={["#c8a47a", "#b8946a", "#d2b088"][i % 3]} stroke={INK} strokeWidth={3} />
          <path d={`M ${x - 6} ${-h} H ${x + w + 6}`} stroke="#7a5a3a" strokeWidth={8} />
          <rect x={x + w * 0.3} y={-h + 18} width={16} height={22} fill={lit ? "#ffd27a" : "#4a3424"} opacity={lit ? 0.4 + 0.6 * lit : 1} />
          <rect x={x + w * 0.64} y={-36} width={20} height={36} fill="#5a3a22" />
          {i % 2 === 0 && <Poplar x={x + w + 16} y={0} s={0.5} t={t} />}
        </g>
      );
    })}
  </g>
);

// ── the castle of Alamut on its rock: a long, narrow crag with sheer walls; mud-brick and stone walls run along the
// ridge, the citadel stands on the high eastern end, a stair path zigzags up the western side. ruin 0..1 levels it.
const RIDGE: [number, number][] = [[-330, -420], [-230, -470], [-110, -490], [20, -500], [140, -520], [250, -548], [330, -560]];
const ridgeY = (x: number) => {
  for (let i = 0; i < RIDGE.length - 1; i++) {
    const [x0, y0] = RIDGE[i], [x1, y1] = RIDGE[i + 1];
    if (x >= x0 && x <= x1) return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
  }
  return x < RIDGE[0][0] ? RIDGE[0][1] : RIDGE[RIDGE.length - 1][1];
};
export const Alamut: React.FC<{ x: number; y: number; s?: number; ruin?: number; lit?: number; night?: boolean; t?: number; banner?: boolean }> = ({ x, y, s = 1, ruin = 0, lit = 0, night, t = 0, banner = true }) => {
  const R = cl01(ruin);
  const rock = night ? "#5a4a46" : "#b8875a", rockD = night ? "#3a302e" : "#8a5e3c", rockL = night ? "#6e5c56" : "#d4a87a";
  const wall = night ? "#6a5a50" : "#d2ac7c", wallD = night ? "#4a3e36" : "#a2805a";
  const towers = [-300, -170, -40, 90, 200];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* the crag */}
      <path d="M -520 0 C -500 -80 -470 -150 -430 -230 C -400 -300 -370 -380 -330 -420 L -230 -470 L -110 -490 L 20 -500 L 140 -520 L 250 -548 L 330 -560 C 380 -520 410 -440 430 -360 C 450 -260 470 -170 500 -90 C 520 -40 540 -10 560 0 Z" fill={rock} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {/* vertical gullies and ledges of the conglomerate */}
      {Array.from({ length: 16 }, (_, i) => { const gx = -440 + i * 58; const top = ridgeY(Math.min(330, Math.max(-330, gx))) + 30; return <path key={i} d={`M ${gx} ${top + (i % 3) * 20} C ${gx + 12} ${top + 140} ${gx - 10} ${top + 260} ${gx + 6} ${-20}`} stroke={rockD} strokeWidth={i % 2 ? 4 : 7} fill="none" opacity={0.55} />; })}
      {Array.from({ length: 7 }, (_, i) => <path key={`l${i}`} d={`M ${-400 + i * 40} ${-80 - i * 46} L ${-200 + i * 60} ${-90 - i * 48}`} stroke={rockL} strokeWidth={5} opacity={0.5} />)}
      <path d="M 330 -560 C 380 -520 410 -440 430 -360 C 450 -260 470 -170 500 -90 C 520 -40 540 -10 560 0 L 380 0 C 380 -200 360 -400 330 -560 Z" fill="#000" opacity={0.18} />
      {/* the stair path up the western side */}
      <path d="M -470 -40 L -380 -90 L -450 -150 L -360 -210 L -420 -270 L -350 -330 L -390 -380 L -330 -420" fill="none" stroke={rockL} strokeWidth={9} strokeLinejoin="round" opacity={0.9} />
      <path d="M -470 -40 L -380 -90 L -450 -150 L -360 -210 L -420 -270 L -350 -330 L -390 -380 L -330 -420" fill="none" stroke={INK} strokeWidth={2} strokeDasharray="6 10" opacity={0.5} />
      {/* walls along the ridge */}
      <g transform={`translate(0 ${R * 30})`}>
        {RIDGE.slice(0, -1).map(([x0, y0], i) => {
          const [x1, y1] = RIDGE[i + 1];
          const h = 54 * (1 - R * 0.85) * (i % 3 === 1 && R > 0.3 ? 0.4 : 1);
          return (
            <g key={i}>
              <path d={`M ${x0} ${y0} L ${x1} ${y1} L ${x1} ${y1 - h} L ${x0} ${y0 - h} Z`} fill={wall} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
              {R < 0.6 && Array.from({ length: 5 }, (_, k) => { const cx = x0 + ((x1 - x0) * (k + 0.5)) / 5; const cy = y0 + ((y1 - y0) * (k + 0.5)) / 5 - h; return <rect key={k} x={cx - 7} y={cy - 14} width={14} height={14} fill={wall} stroke={INK} strokeWidth={2.5} />; })}
              <path d={`M ${x0} ${y0 - h * 0.45} L ${x1} ${y1 - h * 0.45}`} stroke={wallD} strokeWidth={3} opacity={0.6} />
            </g>
          );
        })}
        {towers.map((tx, i) => {
          const ty = ridgeY(tx), th = (100 + (i % 2) * 24) * (1 - R * (0.7 + 0.1 * (i % 3)));
          return (
            <g key={tx}>
              <path d={`M ${tx - 26} ${ty + 6} L ${tx - 24} ${ty - th} L ${tx + 24} ${ty - th} L ${tx + 26} ${ty + 6} Z`} fill={wall} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
              <path d={`M ${tx + 8} ${ty - th} L ${tx + 24} ${ty - th} L ${tx + 26} ${ty + 6} L ${tx + 10} ${ty + 6} Z`} fill={wallD} opacity={0.6} />
              {R < 0.5 && [-18, 0, 18].map((d) => <rect key={d} x={tx + d - 6} y={ty - th - 14} width={12} height={14} fill={wall} stroke={INK} strokeWidth={2.5} />)}
              {R < 0.7 && <rect x={tx - 5} y={ty - th + 26} width={10} height={18} rx={5} fill={lit > 0 ? "#ffcf6a" : "#2a1e16"} opacity={lit > 0 ? 0.5 + 0.5 * lit : 1} />}
            </g>
          );
        })}
        {/* the citadel on the eastern crown */}
        {(() => {
          const ky = ridgeY(290), kh = 170 * (1 - R * 0.85);
          return (
            <g>
              <path d={`M 240 ${ky + 10} L 244 ${ky - kh} L 340 ${ky - kh - 8} L 344 ${ky + 10} Z`} fill={wall} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
              <path d={`M 300 ${ky - kh - 4} L 340 ${ky - kh - 8} L 344 ${ky + 10} L 304 ${ky + 10} Z`} fill={wallD} opacity={0.6} />
              {R < 0.5 && [252, 272, 292, 312, 330].map((cx) => <rect key={cx} x={cx - 7} y={ky - kh - 22} width={14} height={16} fill={wall} stroke={INK} strokeWidth={2.5} />)}
              {R < 0.7 && [[262, 50], [300, 50], [280, 100]].map(([wx, wy]) => <path key={`${wx}${wy}`} d={`M ${wx - 6} ${ky - kh + wy + 22} V ${ky - kh + wy + 6} A 6 6 0 0 1 ${wx + 6} ${ky - kh + wy + 6} V ${ky - kh + wy + 22} Z`} fill={lit > 0 ? "#ffcf6a" : "#2a1e16"} opacity={lit > 0 ? 0.5 + 0.5 * lit : 1} />)}
              {banner && R < 0.3 && <g transform={`translate(292 ${ky - kh - 20})`}><path d="M 0 0 V -80" stroke="#4a3424" strokeWidth={5} /><path d={`M 0 -80 Q 30 ${-74 + Math.sin(t * 4) * 6} 60 -70 L 60 -44 Q 30 ${-48 + Math.sin(t * 4 + 1) * 6} 0 -54 Z`} fill="#f2eee4" stroke={INK} strokeWidth={3} /></g>}
            </g>
          );
        })()}
        {/* the gate at the head of the stair */}
        {R < 0.6 && <path d={`M -350 ${ridgeY(-340) + 4} V ${ridgeY(-340) - 34} A 16 16 0 0 1 -318 ${ridgeY(-340) - 34} V ${ridgeY(-340) + 4} Z`} fill="#2a1e16" stroke={INK} strokeWidth={3} />}
      </g>
      {/* rubble of a levelled castle */}
      {R > 0 && Array.from({ length: 30 }, (_, i) => { const rx = -330 + ((i * 97) % 660); return <path key={`r${i}`} d={`M ${rx} ${ridgeY(rx) + 6} l ${10 + (i % 4) * 5} ${-8 - (i % 3) * 6} l ${12 + (i % 3) * 4} ${8 + (i % 2) * 4} Z`} fill={wallD} stroke={INK} strokeWidth={2} opacity={R} />; })}
    </g>
  );
};

// ── a horse, galloping to +x; gait 0..1 (0 = standing). Optional rider drawn by the caller between `back` and body.
export const Horse: React.FC<{ x: number; y: number; s?: number; t?: number; gait?: number; c?: string; mane?: string; saddle?: string; children?: React.ReactNode }> = ({ x, y, s = 1, t = 0, gait = 1, c = "#7a4a2a", mane = "#2a1a10", saddle = "#a8222a", children }) => {
  const ph = t * 11;
  const leg = (bx: number, k: number, front: boolean) => {
    const a = Math.sin(ph + k) * 32 * gait, b = Math.max(0, Math.sin(ph + k + 1.2)) * 50 * gait;
    return (
      <g transform={`translate(${bx} -150) rotate(${a})`}>
        <path d="M 0 0 L 0 70" stroke={c} strokeWidth={22} strokeLinecap="round" />
        <g transform={`translate(0 70) rotate(${front ? -b : b})`}><path d="M 0 0 L 0 66" stroke={c} strokeWidth={14} strokeLinecap="round" /><rect x={-10} y={60} width={20} height={14} rx={3} fill="#2a1e16" /></g>
      </g>
    );
  };
  const bob = Math.sin(ph * 2) * 6 * gait;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s})`}>
      {leg(-90, 0.6, false)}{leg(80, 2.2, true)}
      <path d={`M -150 -200 C -200 ${-190 + Math.sin(ph) * 10} -220 ${-120 + Math.sin(ph) * 14} -210 -90 C -190 -130 -170 -170 -150 -180 Z`} fill={mane} stroke={INK} strokeWidth={3} />
      <ellipse cx={-10} cy={-180} rx={150} ry={62} fill={c} stroke={INK} strokeWidth={5} />
      <path d="M 90 -210 C 120 -270 150 -300 180 -310 L 214 -290 C 196 -250 170 -200 140 -160 Z" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 170 -320 C 200 -330 250 -300 262 -270 C 266 -256 252 -246 238 -250 L 196 -262 C 184 -276 172 -296 170 -320 Z" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 180 -322 L 186 -348 L 196 -326 Z" fill={c} stroke={INK} strokeWidth={3} />
      <circle cx={214} cy={-298} r={5} fill="#111" />
      <path d="M 96 -216 C 124 -268 150 -296 178 -316 C 160 -286 140 -250 120 -210 Z" fill={mane} stroke={INK} strokeWidth={3} />
      <path d="M 252 -262 L 200 -240 L 140 -200" stroke="#3a2418" strokeWidth={4} fill="none" />
      {leg(-60, 3.6, false)}{leg(110, 5.0, true)}
      {children}
      <path d="M -90 -236 C -60 -250 20 -250 50 -236 L 56 -160 C 10 -150 -60 -150 -96 -160 Z" fill={saddle} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M -90 -180 H 50" stroke="#d8b048" strokeWidth={5} strokeDasharray="8 8" />
    </g>
  );
};

// ── a traction trebuchet (the Mongols' Chinese engineers), throwing to +x; fire 0..1 swings the arm
export const Trebuchet: React.FC<{ x: number; y: number; s?: number; fire?: number }> = ({ x, y, s = 1, fire = 0 }) => {
  const a = -40 + 120 * cl01(fire);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -120 0 L 0 -220 L 120 0 M -80 -70 H 80" stroke="#6a4a2a" strokeWidth={18} strokeLinecap="round" fill="none" />
      <path d="M -120 0 L 0 -220 L 120 0" stroke={INK} strokeWidth={3} fill="none" opacity={0.4} />
      <rect x={-150} y={-10} width={300} height={22} rx={6} fill="#5a3e24" stroke={INK} strokeWidth={4} />
      <g transform={`translate(0 -220) rotate(${a})`}>
        <path d="M -260 0 L 120 0" stroke="#7a5432" strokeWidth={20} strokeLinecap="round" />
        <path d="M -260 0 L 120 0" stroke={INK} strokeWidth={3} opacity={0.4} />
        {fire < 0.7 && <g><path d="M -260 0 L -280 70" stroke="#3a2a1a" strokeWidth={3} /><circle cx={-282} cy={80} r={16} fill="#8a8070" stroke={INK} strokeWidth={3} /></g>}
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${110 - i * 6} 0 L ${100 + i * 30} 140`} stroke="#c8b088" strokeWidth={3} opacity={fire > 0.3 ? 0.4 : 1} />)}
      </g>
      <circle cy={-220} r={12} fill="#3a2a1a" />
    </g>
  );
};

// ── a curtained travelling litter on two poles (Nizam al-Mulk was carried in one); the passenger goes inside via children
export const Litter: React.FC<{ x: number; y: number; s?: number; open?: number; children?: React.ReactNode }> = ({ x, y, s = 1, open = 1, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -300 -40 H 300" stroke="#6a4626" strokeWidth={16} strokeLinecap="round" />
    <rect x={-150} y={-280} width={300} height={250} fill="#3a1e18" stroke={INK} strokeWidth={5} />
    <g>{children}</g>
    <path d={`M -150 -280 C ${-150 + 40 * (1 - open)} -200 ${-150 + 80 * (1 - open)} -120 -150 -30 Z`} fill="#a8222a" opacity={0.9} />
    <path d={`M 150 -280 C ${150 - 60 - 80 * (1 - open)} -200 ${150 - 40 - 100 * (1 - open)} -120 150 -30 Z`} fill="#a8222a" stroke={INK} strokeWidth={3} />
    <path d="M -170 -280 L 0 -360 L 170 -280 Z" fill="#c8a040" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <circle cy={-366} r={10} fill="#e8c860" stroke={INK} strokeWidth={3} />
    <rect x={-160} y={-40} width={320} height={22} fill="#c8a040" stroke={INK} strokeWidth={4} />
    <path d="M -150 -280 V -30 M 150 -280 V -30" stroke="#c8a040" strokeWidth={8} />
  </g>
);

// ── a Seljuk hall: pointed arches, turquoise tile bands, a carpet, hanging lamps
export const Hall: React.FC<{ t?: number; dark?: number; floor?: number }> = ({ t = 0, dark = 0, floor = 1450 }) => (
  <g>
    <rect x={-100} y={-100} width={1300} height={floor + 100} fill="#c8a884" />
    {Array.from({ length: 4 }, (_, i) => {
      const x = 40 + i * 270;
      return (
        <g key={i}>
          <path d={`M ${x} ${floor} V 700 Q ${x} 520 ${x + 100} 470 Q ${x + 200} 520 ${x + 200} 700 V ${floor} Z`} fill="#6a4630" stroke={INK} strokeWidth={6} />
          <path d={`M ${x + 20} ${floor} V 710 Q ${x + 20} 560 ${x + 100} 512 Q ${x + 180} 560 ${x + 180} 710 V ${floor} Z`} fill="#2a1c18" />
          {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M ${x + 30 + k * 28} 700 l 14 -24 l 14 24 l -14 24 Z`} fill="#3a8a9a" opacity={0.65} />)}
        </g>
      );
    })}
    <rect x={-100} y={380} width={1300} height={70} fill="#2a7a8a" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M ${i * 54} 415 l 27 -27 l 27 27 l -27 27 Z`} fill="#e8d8a8" stroke={INK} strokeWidth={2} opacity={0.85} />)}
    <rect x={-100} y={floor} width={1300} height={600} fill="#8a5a3a" />
    <path d={`M 120 ${floor + 10} H 960 L 1040 ${floor + 180} H 40 Z`} fill="#8a1a20" stroke={INK} strokeWidth={5} />
    <path d={`M 160 ${floor + 30} H 920 L 980 ${floor + 160} H 100 Z`} fill="none" stroke="#d8b048" strokeWidth={6} />
    {[200, 540, 880].map((lx, i) => (
      <g key={lx} transform={`translate(${lx} 0) rotate(${Math.sin(t * 1.5 + i) * 2} 0 0)`}>
        <path d="M 0 0 V 560" stroke="#3a2a1a" strokeWidth={3} />
        <path d="M -30 560 H 30 L 18 610 H -18 Z" fill="#c8a040" stroke={INK} strokeWidth={3} />
        <ellipse cx={0} cy={630} rx={60} ry={40} fill="#ffd27a" opacity={0.25 * (1 - dark)} />
        <circle cy={620} r={10} fill="#ffe08a" opacity={1 - dark * 0.8} />
      </g>
    ))}
    {dark > 0 && <rect x={-100} y={-100} width={1300} height={2100} fill="#0a0610" opacity={dark * 0.7} />}
  </g>
);

// a carved throne platform (takht)
export const Throne: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -200 0 V -320 Q -200 -480 0 -520 Q 200 -480 200 -320 V 0 Z" fill="#c8a040" stroke={INK} strokeWidth={6} />
    <path d="M -160 0 V -300 Q -160 -440 0 -470 Q 160 -440 160 -300 V 0 Z" fill="#2a5a6a" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${-120 + i * 60} -380 l 20 -30 l 20 30 l -20 30 Z`} fill="#e8d8a8" opacity={0.6} />)}
    <rect x={-240} y={-140} width={480} height={140} rx={10} fill="#a8822a" stroke={INK} strokeWidth={5} />
    <rect x={-200} y={-170} width={400} height={40} rx={18} fill="#a8222a" stroke={INK} strokeWidth={4} />
  </g>
);

// ── a dagger (the fidai's khanjar); blade points up (rot 0)
export const Khanjar: React.FC<{ x: number; y: number; s?: number; rot?: number; glint?: number }> = ({ x, y, s = 1, rot = 0, glint = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -10 -10 C -28 -90 -20 -170 14 -230 C 8 -170 20 -90 12 -10 Z" fill="#e4e8ee" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -2 -24 C -10 -90 -4 -150 8 -196" stroke="#fff" strokeWidth={4} fill="none" opacity={0.9} />
    <path d="M -2 -24 C -10 -90 -4 -150 8 -196" stroke="#9aa2ac" strokeWidth={2} fill="none" opacity={0.8} transform="translate(6 0)" />
    <path d="M -40 -16 C -20 -4 20 -4 40 -16 L 40 0 C 20 10 -20 10 -40 0 Z" fill="#d8b048" stroke={INK} strokeWidth={4} />
    <rect x={-12} y={4} width={24} height={64} rx={8} fill="#5a3a22" stroke={INK} strokeWidth={4} />
    {[18, 34, 50].map((yy) => <path key={yy} d={`M -12 ${yy} H 12`} stroke="#d8b048" strokeWidth={3} />)}
    <circle cy={74} r={12} fill="#d8b048" stroke={INK} strokeWidth={3} />
    {glint > 0 && <g transform="translate(6 -170)" opacity={glint}><path d="M 0 -40 L 6 -6 L 40 0 L 6 6 L 0 40 L -6 6 L -40 0 L -6 -6 Z" fill="#fff" /></g>}
  </g>
);

// ── the night bedroom: a low Persian bed with bolsters, an arched window with the moon, a brass lamp
export const Bedroom: React.FC<{ t: number; moon?: number }> = ({ t, moon = 1 }) => (
  <g>
    <rect x={-100} y={-100} width={1300} height={2200} fill="#1c1a2c" />
    <path d="M 700 380 V 820 H 960 V 380 Q 830 240 700 380 Z" fill="#0c1430" stroke="#5a4a3a" strokeWidth={14} />
    <circle cx={850} cy={480} r={60} fill="#f4eecc" opacity={moon} />
    <circle cx={872} cy={466} r={52} fill="#0c1430" opacity={moon * 0.15} />
    {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={720 + ((i * 53) % 220)} cy={400 + ((i * 71) % 380)} r={2} fill="#fff" opacity={0.6} />)}
    <path d="M 700 600 H 960 M 830 380 V 820" stroke="#5a4a3a" strokeWidth={6} />
    <path d="M 700 820 L 380 1450 H 1180 L 960 820 Z" fill="#b8c4e8" opacity={0.08 * moon} />
    <rect x={-100} y={1250} width={1300} height={900} fill="#3a2a2a" />
    <path d="M 0 1300 H 1080" stroke="#2a1e1e" strokeWidth={6} />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${i * 120} 1250 V 0`} stroke="#000" strokeWidth={2} opacity={0.08} />)}
    <g transform="translate(150 700)">
      <path d="M 0 0 V 380" stroke="#8a6a3a" strokeWidth={6} />
      <path d="M -26 380 H 26 L 16 420 H -16 Z" fill="#c8a040" stroke={INK} strokeWidth={3} />
      <ellipse cx={0} cy={430} rx={70} ry={50} fill="#ffcc66" opacity={0.12 + 0.03 * Math.sin(t * 6)} />
      <circle cy={426} r={8} fill="#ffcf6a" />
    </g>
  </g>
);
export const Bed: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-420} y={-90} width={840} height={90} rx={8} fill="#6a3e24" stroke={INK} strokeWidth={6} />
    {[-400, 380].map((lx) => <rect key={lx} x={lx} y={-10} width={20} height={50} fill="#4a2a18" stroke={INK} strokeWidth={4} />)}
    <rect x={-400} y={-150} width={800} height={70} rx={20} fill="#8a1a20" stroke={INK} strokeWidth={5} />
    <path d="M -400 -130 H 400" stroke="#d8b048" strokeWidth={5} strokeDasharray="14 10" />
  </g>
);
export const Pillow: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-110} y={-60} width={220} height={70} rx={34} fill="#e8dcc0" stroke={INK} strokeWidth={5} />
    <path d="M -80 -40 C -40 -50 40 -50 80 -40" stroke="#c8b898" strokeWidth={4} fill="none" />
  </g>
);
// a quilt laid over a sleeper (draw over the rig)
export const Quilt: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -300 -40 C -200 -80 200 -80 320 -40 L 330 40 H -310 Z" fill="#2a4a7a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-260 + i * 100} -50 l 30 40 l -30 40 l -30 -40 Z`} fill="#d8b048" opacity={0.5} />)}
  </g>
);

// ── the legendary garden of paradise (chahar-bagh): cypresses, a pavilion, water channels, pomegranate trees
export const Garden: React.FC<{ t: number; haze?: number }> = ({ t, haze = 0 }) => (
  <g>
    <rect x={-100} y={-100} width={1300} height={1100} fill="#b8d8c8" />
    <rect x={-100} y={760} width={1300} height={1300} fill="#6a9a4a" />
    {/* the pavilion (kushk) */}
    <g transform="translate(540 760)">
      <rect x={-200} y={-300} width={400} height={300} fill="#f2e6cc" stroke={INK} strokeWidth={6} />
      <path d="M -220 -300 L 0 -400 L 220 -300 Z" fill="#2a7a8a" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M -60 0 V -160 Q 0 -230 60 -160 V 0 Z" fill="#3a2a1e" stroke={INK} strokeWidth={4} />
      {[-140, 140].map((wx) => <path key={wx} d={`M ${wx - 30} -80 V -180 Q ${wx} -220 ${wx + 30} -180 V -80 Z`} fill="#2a7a8a" stroke={INK} strokeWidth={4} />)}
      <path d="M -200 -260 H 200" stroke="#2a7a8a" strokeWidth={10} />
    </g>
    {/* the water channel and fountains */}
    <path d="M 480 760 L 600 760 L 760 1460 H 320 Z" fill="#7ac0d8" stroke="#e8e0c8" strokeWidth={14} />
    {[900, 1100, 1300].map((fy, i) => <g key={fy} transform={`translate(${540 + (fy - 760) * 0.0} ${fy})`}><ellipse rx={36 + i * 10} ry={12} fill="#e8f4f8" /><path d={`M 0 0 C -6 -40 ${-20 + Math.sin(t * 5 + i) * 4} -70 -30 -40 M 0 0 C 6 -40 ${20 + Math.sin(t * 5 + i) * 4} -70 30 -40`} stroke="#e8f4f8" strokeWidth={4} fill="none" /></g>)}
    {[[90, 1000, 1.2], [990, 1000, 1.2], [230, 880, 0.9], [850, 880, 0.9], [40, 1300, 1.5], [1040, 1300, 1.5]].map(([cx, cy, sc], i) => (
      <g key={i} transform={`translate(${cx} ${cy}) scale(${sc})`}>
        <path d="M 0 0 V -40" stroke="#4a3020" strokeWidth={8} />
        <path d={`M 0 -30 C -40 -80 -30 -260 ${Math.sin(t * 2 + i) * 4} -340 C 30 -260 40 -80 0 -30 Z`} fill="#2a5a2a" stroke={INK} strokeWidth={3} />
      </g>
    ))}
    {[[330, 1160], [750, 1160], [180, 1420], [900, 1420]].map(([px, py], i) => (
      <g key={i} transform={`translate(${px} ${py})`}>
        <path d="M 0 0 V -80" stroke="#5a3a22" strokeWidth={10} />
        <circle cy={-130} r={70} fill="#4a8a3a" stroke={INK} strokeWidth={3} />
        {[[-30, -140], [20, -110], [30, -160], [-10, -100]].map(([ax, ay], k) => <circle key={k} cx={ax} cy={ay} r={10} fill="#c8222a" stroke={INK} strokeWidth={2} />)}
      </g>
    ))}
    {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(i * 131) % 1080} cy={800 + ((i * 89) % 650)} r={6} fill={["#f4e04a", "#f4a0c0", "#fff"][i % 3]} />)}
    {haze > 0 && Array.from({ length: 8 }, (_, i) => <ellipse key={`h${i}`} cx={(i * 170 + t * 20) % 1300 - 100} cy={600 + (i % 4) * 220} rx={260} ry={70} fill="#e8e0f0" opacity={haze * 0.35} />)}
  </g>
);

// ── a parchment note pinned by the dagger
export const Note: React.FC<{ x: number; y: number; w: number; h: number; k?: number; rot?: number; children?: React.ReactNode }> = ({ x, y, w, h, k = 1, rot = 0, children }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(1 ${k})`}>
    <path d={`M ${-w / 2} ${-h / 2} Q 0 ${-h / 2 - 16} ${w / 2} ${-h / 2} L ${w / 2 + 6} ${h / 2} Q 0 ${h / 2 + 14} ${-w / 2 - 6} ${h / 2} Z`} fill="#efe0b8" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d={`M ${-w / 2 + 20} ${-h / 2 + 20} H ${w / 2 - 20}`} stroke="#c8a878" strokeWidth={3} opacity={0.6} />
    {children}
  </g>
) : null;

// ── a parchment map of northern Iran (approximate outlines, drawn by hand)
export const geo14 = (lon: number, lat: number): [number, number] => [(lon - 44) * 52 + 60, (40 - lat) * 90 + 420];
const CASPIAN: [number, number][] = [[49.0, 37.6], [50.3, 37.1], [51.6, 36.7], [53.0, 36.8], [54.0, 37.2], [53.9, 38.0], [53.2, 39.3], [53.0, 40.0], [52.8, 40.9], [52.0, 41.6], [50.5, 41.2], [49.6, 40.5], [49.0, 39.5], [48.9, 38.5]];
export const PlacesIR: Record<string, [number, number]> = { alamut: [50.58, 36.44], merv: [61.83, 37.66], isfahan: [51.67, 32.65], rey: [51.43, 35.6], nahavand: [48.37, 34.19], baghdad: [44.36, 33.31] };
export const IranMap: React.FC<{ land?: string; sea?: string }> = ({ land = "#e8d4a8", sea = "#8ab4c0" }) => (
  <g>
    <rect x={-100} y={-100} width={1300} height={2100} fill={land} />
    {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(i * 211) % 1080} cy={(i * 137) % 1900} r={30 + (i % 5) * 12} fill="#c8a878" opacity={0.08} />)}
    <path d={"M " + CASPIAN.map(([a, b]) => geo14(a, b).map((v) => v.toFixed(1)).join(" ")).join(" L ") + " Z"} fill={sea} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {/* the Alborz arc and the Zagros, as hatched ranges */}
    {Array.from({ length: 14 }, (_, i) => { const [mx, my] = geo14(49.5 + i * 0.5, 36.5 - Math.abs(i - 6) * 0.04 - (i > 8 ? (i - 8) * 0.12 : 0)); return <path key={i} d={`M ${mx - 22} ${my + 14} L ${mx} ${my - 18} L ${mx + 22} ${my + 14}`} stroke="#7a5a3a" strokeWidth={4} fill="none" />; })}
    {Array.from({ length: 10 }, (_, i) => { const [mx, my] = geo14(46 + i * 0.7, 35.6 - i * 0.55); return <path key={`z${i}`} d={`M ${mx - 22} ${my + 14} L ${mx} ${my - 18} L ${mx + 22} ${my + 14}`} stroke="#7a5a3a" strokeWidth={4} fill="none" />; })}
    <rect x={20} y={20} width={1040} height={1880} fill="none" stroke="#7a5a3a" strokeWidth={10} />
    <rect x={40} y={40} width={1000} height={1840} fill="none" stroke="#7a5a3a" strokeWidth={3} />
  </g>
);

// ── an English dictionary page
export const DictPage: React.FC<{ x: number; y: number; s?: number; hi?: number }> = ({ x, y, s = 1, hi = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-420} y={-520} width={840} height={1040} fill="#000" opacity={0.3} transform="translate(14 16)" />
    <rect x={-420} y={-520} width={840} height={1040} fill="#f6f1e4" stroke={INK} strokeWidth={6} />
    <text x={-370} y={-450} fontFamily="Georgia, serif" fontSize={30} fill="#7a6a5a" fontStyle="italic">assagai — assault</text>
    <path d="M -370 -430 H 370" stroke="#7a6a5a" strokeWidth={2} />
    {[-380, -330, -280].map((ly, i) => <rect key={ly} x={-370} y={ly} width={[680, 600, 640][i]} height={14} rx={7} fill="#c8c0b0" />)}
    <rect x={-390} y={-230} width={780 * hi} height={250} fill="#ffe46a" opacity={0.55} />
    <text x={-370} y={-160} fontFamily="Georgia, serif" fontWeight={900} fontSize={84} fill={INK}>assassin</text>
    <text x={20} y={-160} fontFamily="Georgia, serif" fontSize={40} fill="#5a4a3a" fontStyle="italic">/əˈsæsɪn/ n.</text>
    <text x={-370} y={-90} fontFamily="Georgia, serif" fontSize={38} fill={INK}>a murderer of an important</text>
    <text x={-370} y={-40} fontFamily="Georgia, serif" fontSize={38} fill={INK}>person for political reasons.</text>
    <text x={-370} y={40} fontFamily="Georgia, serif" fontSize={32} fill="#5a4a3a" fontStyle="italic">from Arabic ḥashīshī, pl. ḥashīshīyīn</text>
    {[110, 160, 210, 260, 310, 360, 410].map((ly, i) => <rect key={ly} x={-370} y={ly} width={[700, 620, 680, 560, 690, 610, 640][i]} height={14} rx={7} fill="#c8c0b0" />)}
  </g>
);
