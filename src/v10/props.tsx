import React from "react";
import { FONT_NUM } from "../fonts";

// Props for V10 (Zarqawi). All vehicles face +x (right) by default; `flip` mirrors them — move them the way they face.
export const INK = "#1d1512";
const T: React.FC<{ x: number; y: number; s: number; fill?: string; children: React.ReactNode; o?: number }> = ({ x, y, s, fill = INK, children, o = 1 }) => (
  <text x={x} y={y} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={s} fill={fill} opacity={o}>{children}</text>
);
const L: React.FC<{ x: number; y: number; s: number; fill?: string; children: React.ReactNode; ls?: number }> = ({ x, y, s, fill = INK, children, ls = 0 }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={900} fontSize={s} fill={fill} letterSpacing={ls}>{children}</text>
);

// flag of Jordan: black / white / green bands, red chevron at the hoist with a white seven-pointed star. Waves with t.
export const JordanFlag: React.FC<{ x: number; y: number; w: number; t?: number; pole?: boolean }> = ({ x, y, w, t = 0, pole = true }) => {
  const h = w / 2;
  const wv = (px: number) => Math.sin(t * 3 + px / 60) * (px / w) * 10;
  const band = (y0: number, y1: number) => `M 0 ${y0} C ${w * 0.33} ${y0 + wv(w * 0.33)} ${w * 0.66} ${y0 + wv(w * 0.66)} ${w} ${y0 + wv(w)} L ${w} ${y1 + wv(w)} C ${w * 0.66} ${y1 + wv(w * 0.66)} ${w * 0.33} ${y1 + wv(w * 0.33)} 0 ${y1} Z`;
  const star = Array.from({ length: 14 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 7, r = i % 2 ? h * 0.045 : h * 0.1; return `${i ? "L" : "M"} ${w * 0.17 + Math.cos(a) * r} ${h / 2 + Math.sin(a) * r}`; }).join(" ") + " Z";
  return (
    <g transform={`translate(${x} ${y})`}>
      {pole && <path d={`M -8 -20 V ${h * 3.2}`} stroke="#8a8a8a" strokeWidth={12} strokeLinecap="round" />}
      <path d={band(0, h / 3)} fill="#111" />
      <path d={band(h / 3, (2 * h) / 3)} fill="#f4f4f0" />
      <path d={band((2 * h) / 3, h)} fill="#127a3a" />
      <path d={`M 0 0 L ${w * 0.5} ${h / 2 + wv(w * 0.5) * 0.5} L 0 ${h} Z`} fill="#ce1126" />
      <path d={star} fill="#fff" />
      <path d={band(0, h)} fill="none" stroke={INK} strokeWidth={4} />
    </g>
  );
};

// prison bars across a rect; `drop` 0..1 slides them down from above
export const Bars: React.FC<{ x0: number; x1: number; y0: number; y1: number; drop?: number; n?: number }> = ({ x0, x1, y0, y1, drop = 1, n = 9 }) => {
  const dy = (1 - drop) * -(y1 - y0 + 200);
  return (
    <g transform={`translate(0 ${dy})`}>
      {Array.from({ length: n }, (_, i) => { const x = x0 + ((x1 - x0) * (i + 0.5)) / n; return <g key={i}><rect x={x - 11} y={y0} width={22} height={y1 - y0} fill="#4a4c50" stroke={INK} strokeWidth={4} /><rect x={x - 6} y={y0} width={5} height={y1 - y0} fill="#7a7c80" /></g>; })}
      <rect x={x0 - 20} y={y0 - 10} width={x1 - x0 + 40} height={34} fill="#3a3c40" stroke={INK} strokeWidth={5} />
      <rect x={x0 - 20} y={(y0 + y1) / 2} width={x1 - x0 + 40} height={26} fill="#3a3c40" stroke={INK} strokeWidth={5} />
    </g>
  );
};

// UN headquarters in Baghdad (the Canal Hotel): a long three-storey block, flat roof, rows of windows, the blue UN sign
// over the entrance and a UN flag on the roof. Base centre at (x,y).
export const CanalHotel: React.FC<{ x: number; y: number; s?: number; t?: number; ruin?: number }> = ({ x, y, s = 1, t = 0, ruin = 0 }) => {
  // ruin 0..1: the wing hit by the truck (x 40..330) caves in from the roof down to the ground, leaving a jagged hole,
  // broken floor slabs and a rubble heap in front
  const d = -410 + 420 * Math.min(1, ruin);
  const hole = `M 30 -420 L 340 -420 L 336 ${d * 0.7 - 60} L 300 ${d + 10} L 250 ${d - 30} L 200 ${d + 20} L 150 ${d - 20} L 100 ${d + 10} L 60 ${d - 40} L 34 ${d * 0.8 - 40} Z`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs><clipPath id="chCut"><path d={`M -480 -620 H 480 V 10 H -480 Z ${ruin > 0 ? hole : ""}`} clipRule="evenodd" /></clipPath></defs>
      {ruin > 0 && (
        <g>
          <rect x={30} y={-400} width={310} height={400} fill="#2a2420" />
          {[-290, -180, -70].map((fy) => fy < d && <path key={fy} d={`M 30 ${fy} L 120 ${fy + 30} L 190 ${fy + 70} M 340 ${fy} L 270 ${fy + 40}`} stroke="#8a8274" strokeWidth={14} strokeLinecap="round" />)}
          {[60, 110, 170, 230, 290].map((rx) => <path key={rx} d={`M ${rx} -20 l 6 -60 m 10 60 l -4 -44`} stroke="#5a4a3a" strokeWidth={4} />)}
        </g>
      )}
      <g clipPath="url(#chCut)">
        <rect x={-460} y={-380} width={920} height={380} fill="#e4dccb" stroke={INK} strokeWidth={6} />
        <rect x={-460} y={-400} width={920} height={24} fill="#cfc5b0" stroke={INK} strokeWidth={5} />
        {[0, 1, 2].map((r) => Array.from({ length: 12 }, (_, i) => (
          <rect key={`${r}-${i}`} x={-430 + i * 72} y={-350 + r * 110} width={46} height={66} fill={ruin > 0 && i >= 3 && i <= 10 ? "#2a2420" : "#7aa0bc"} stroke={INK} strokeWidth={3} />
        )))}
        <rect x={-70} y={-120} width={140} height={120} fill="#5a4a3a" stroke={INK} strokeWidth={5} />
        <rect x={-190} y={-176} width={380} height={52} rx={8} fill="#2f6fb5" stroke={INK} strokeWidth={4} />
        <L x={0} y={-138} s={34} fill="#fff" ls={3}>UNITED NATIONS</L>
        {ruin > 0 && <path d="M -200 -400 L -120 -250 M -60 -380 L 0 -200 M 380 -400 L 420 -220" stroke="#3a3430" strokeWidth={5} opacity={0.7} />}
      </g>
      {/* UN flag on the roof (left wing, still standing) */}
      <path d="M -300 -400 V -560" stroke="#888" strokeWidth={8} />
      <path d={`M -300 -560 C -260 ${-566 + Math.sin(t * 3) * 6} -220 ${-552 + Math.sin(t * 3 + 1) * 6} -180 ${-560 + Math.sin(t * 3 + 2) * 6} L -180 ${-490 + Math.sin(t * 3 + 2) * 6} C -220 ${-482 + Math.sin(t * 3 + 1) * 6} -260 ${-496 + Math.sin(t * 3) * 6} -300 -490 Z`} fill="#4b92db" stroke={INK} strokeWidth={4} />
      <circle cx={-240} cy={-525} r={18} fill="none" stroke="#fff" strokeWidth={4} />
      {ruin > 0 && (
        <g opacity={Math.min(1, ruin * 1.5)}>
          <path d={`M -10 4 Q 40 ${-60 - 110 * ruin} 120 ${-80 - 140 * ruin} Q 200 ${-110 - 150 * ruin} 260 ${-70 - 120 * ruin} Q 340 ${-40 - 80 * ruin} 400 4 Z`} fill="#9a9080" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          {Array.from({ length: 14 }, (_, i) => <rect key={i} x={10 + ((i * 53) % 370)} y={-20 - ((i * 37) % 90) * ruin} width={30 + (i % 3) * 14} height={18 + (i % 2) * 10} fill={i % 2 ? "#cfc5b0" : "#7a7266"} stroke={INK} strokeWidth={3} transform={`rotate(${(i * 29) % 50 - 25} ${25 + ((i * 53) % 370)} ${-10 - ((i * 37) % 90) * ruin})`} />)}
        </g>
      )}
    </g>
  );
};

// the Imam Ali shrine in Najaf: golden dome on a tiled drum, two golden minarets, blue-tiled facade with arches and the
// clock-tower gate in front. Base centre at (x,y).
export const Shrine: React.FC<{ x: number; y: number; s?: number; glow?: number }> = ({ x, y, s = 1, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow > 0 && <ellipse cx={0} cy={-560} rx={420} ry={300} fill="#ffd56a" opacity={0.25 * glow} />}
    {/* minarets */}
    {[-300, 300].map((mx) => (
      <g key={mx}>
        <rect x={mx - 30} y={-860} width={60} height={600} fill="#e2b13a" stroke={INK} strokeWidth={5} />
        <rect x={mx - 46} y={-700} width={92} height={28} fill="#d19a22" stroke={INK} strokeWidth={4} />
        <path d={`M ${mx - 32} -860 Q ${mx} -960 ${mx + 32} -860 Z`} fill="#f0c650" stroke={INK} strokeWidth={4} />
        {[-820, -780, -620, -560, -500].map((yy) => <path key={yy} d={`M ${mx - 26} ${yy} H ${mx + 26}`} stroke="#b8821a" strokeWidth={3} />)}
      </g>
    ))}
    {/* drum and golden dome */}
    <rect x={-170} y={-560} width={340} height={120} fill="#2a6fa8" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${-140 + i * 46} -440 V -520 Q ${-123 + i * 46} -545 ${-106 + i * 46} -520 V -440`} fill="#1d4f7a" stroke="#e6d8a8" strokeWidth={3} />)}
    <path d="M -190 -560 C -200 -720 -90 -820 0 -830 C 90 -820 200 -720 190 -560 Z" fill="#f2c443" stroke={INK} strokeWidth={6} />
    <path d="M -110 -600 C -110 -700 -50 -770 0 -780" stroke="#fff3c4" strokeWidth={10} fill="none" opacity={0.6} strokeLinecap="round" />
    <path d="M 0 -830 V -900" stroke="#c9961e" strokeWidth={8} /><circle cx={0} cy={-912} r={12} fill="#f2c443" stroke={INK} strokeWidth={3} />
    {/* tiled facade */}
    <rect x={-420} y={-440} width={840} height={440} fill="#2f7ab8" stroke={INK} strokeWidth={6} />
    <rect x={-420} y={-440} width={840} height={30} fill="#e2b13a" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-380 + i * 136} 0 V -230 Q ${-330 + i * 136} -320 ${-280 + i * 136} -230 V 0`} fill="#173f63" stroke="#e8dcb0" strokeWidth={4} />)}
    {Array.from({ length: 40 }, (_, i) => <circle key={`t${i}`} cx={-400 + (i % 20) * 42} cy={-380 + Math.floor(i / 20) * 40} r={7} fill="#e8dcb0" opacity={0.6} />)}
    {/* clock-tower gate */}
    <rect x={-80} y={-640} width={160} height={640} fill="#2a6fa8" stroke={INK} strokeWidth={6} />
    <path d="M -80 -640 L 0 -720 L 80 -640 Z" fill="#f2c443" stroke={INK} strokeWidth={5} />
    <circle cx={0} cy={-560} r={48} fill="#f4f1e6" stroke={INK} strokeWidth={5} />
    <path d="M 0 -560 V -590 M 0 -560 L 22 -548" stroke={INK} strokeWidth={5} strokeLinecap="round" />
    <path d="M -54 0 V -200 Q 0 -280 54 -200 V 0 Z" fill="#e2b13a" stroke={INK} strokeWidth={5} />
  </g>
);

// a flatbed cement truck seen from the side, facing +x. Ground at y.
export const Truck: React.FC<{ x: number; y: number; s?: number; t?: number; flip?: boolean; color?: string }> = ({ x, y, s = 1, t = 0, flip, color = "#c94a2e" }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <ellipse cx={0} cy={4} rx={260} ry={14} fill="#000" opacity={0.25} />
    <rect x={-250} y={-150} width={330} height={100} rx={6} fill="#8a8478" stroke={INK} strokeWidth={6} />
    <path d="M -240 -150 V -50 M -160 -150 V -50 M -80 -150 V -50 M 0 -150 V -50" stroke="#6e695e" strokeWidth={4} />
    <path d="M 90 -50 V -190 H 190 L 240 -120 V -50 Z" fill={color} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M 120 -176 H 182 L 220 -124 H 120 Z" fill="#9cc4dc" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <rect x={-260} y={-56} width={510} height={22} fill="#3a3632" stroke={INK} strokeWidth={4} />
    {[-190, -110, 170].map((wx) => (
      <g key={wx} transform={`translate(${wx} -20)`}><circle r={34} fill="#2a2622" stroke={INK} strokeWidth={5} /><circle r={13} fill="#8a8478" /><path d={`M ${Math.cos(t * 9) * 24} ${Math.sin(t * 9) * 24} L ${-Math.cos(t * 9) * 24} ${-Math.sin(t * 9) * 24}`} stroke={INK} strokeWidth={4} /></g>
    ))}
    <rect x={232} y={-100} width={16} height={16} fill="#ffe08a" stroke={INK} strokeWidth={2} />
  </g>
);

// a white saloon car, side view, facing +x; `lights` turns the headlights on
export const Sedan: React.FC<{ x: number; y: number; s?: number; t?: number; flip?: boolean; color?: string; lights?: boolean }> = ({ x, y, s = 1, t = 0, flip, color = "#e8e4da", lights }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {lights && <path d="M 180 -60 L 560 -130 L 560 10 Z" fill="#fff6c0" opacity={0.3} />}
    <ellipse cx={0} cy={4} rx={200} ry={12} fill="#000" opacity={0.25} />
    <path d="M -190 -30 Q -194 -80 -150 -86 L -90 -90 L -40 -140 L 80 -140 L 130 -90 L 180 -82 Q 196 -60 190 -30 Z" fill={color} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -76 -94 L -34 -130 L 20 -130 L 20 -94 Z M 34 -94 L 34 -130 L 74 -130 L 112 -94 Z" fill="#9cc4dc" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -190 -44 H 190" stroke={INK} strokeWidth={3} opacity={0.4} />
    {[-110, 110].map((wx) => <g key={wx} transform={`translate(${wx} -24)`}><circle r={30} fill="#2a2622" stroke={INK} strokeWidth={5} /><circle r={12} fill="#aaa" /><path d={`M ${Math.cos(t * 10) * 20} ${Math.sin(t * 10) * 20} L ${-Math.cos(t * 10) * 20} ${-Math.sin(t * 10) * 20}`} stroke={INK} strokeWidth={3} /></g>)}
    <rect x={176} y={-76} width={14} height={14} fill={lights ? "#fff6c0" : "#ffe08a"} stroke={INK} strokeWidth={2} />
    <rect x={-192} y={-76} width={10} height={14} fill="#c4161c" stroke={INK} strokeWidth={2} />
  </g>
);

// the UN Security Council chamber: the horseshoe table, blue chairs, the big mural wall behind; screen above (children)
export const Council: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <g>
    <rect x={-100} y={-100} width={1280} height={2200} fill="#1f3550" />
    <rect x={-100} y={300} width={1280} height={900} fill="#2a4870" />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${i * 135} 300 V 1200`} stroke="#355a86" strokeWidth={4} />)}
    <rect x={190} y={330} width={700} height={430} rx={10} fill="#0e1622" stroke="#c9a85a" strokeWidth={8} />
    <g>{children}</g>
    <rect x={-100} y={1150} width={1280} height={1000} fill="#3a5a80" />
    <path d="M 60 1700 C 60 1260 1020 1260 1020 1700" fill="none" stroke="#e8e2d0" strokeWidth={90} />
    <path d="M 60 1700 C 60 1260 1020 1260 1020 1700" fill="none" stroke={INK} strokeWidth={6} opacity={0.4} />
    {Array.from({ length: 11 }, (_, i) => { const a = Math.PI * (0.08 + (i / 10) * 0.84); return <rect key={i} x={540 - Math.cos(a) * 440 - 22} y={1700 - Math.sin(a) * 400 - 90} width={44} height={50} rx={8} fill="#2f6fb5" stroke={INK} strokeWidth={3} />; })}
  </g>
);

// a news camera on a tripod, side view, lens to the left; red REC light
export const Camcorder: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 -120 L -80 160 M 0 -120 L 80 160 M 0 -120 V 160" stroke="#2a2a2e" strokeWidth={10} strokeLinecap="round" />
    <rect x={-90} y={-220} width={170} height={100} rx={12} fill="#2a2a2e" stroke={INK} strokeWidth={5} />
    <rect x={-150} y={-200} width={64} height={60} rx={8} fill="#1a1a1e" stroke={INK} strokeWidth={4} />
    <circle cx={-150} cy={-170} r={24} fill="#3a4a5a" stroke={INK} strokeWidth={4} />
    <circle cx={50} cy={-200} r={8} fill="#e2372b" opacity={Math.sin(t * 6) > 0 ? 1 : 0.3} />
  </g>
);

// a tall hotel tower with lit windows; `boom` 0..1 blows out the ground floor
export const Hotel: React.FC<{ x: number; y: number; w: number; h: number; c?: string; lit?: number; name?: string; hi?: number }> = ({ x, y, w, h, c = "#4a5468", lit = 1, name, hi = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    {hi > 0 && <rect x={-w / 2 - 14} y={-h - 14} width={w + 28} height={h + 14} fill="none" stroke="#ffcc33" strokeWidth={8} opacity={hi} rx={6} />}
    <rect x={-w / 2} y={-h} width={w} height={h} fill={c} stroke={INK} strokeWidth={5} />
    {Array.from({ length: Math.floor(h / 50) - 1 }, (_, r) => Array.from({ length: Math.floor(w / 46) }, (_, i) => (
      <rect key={`${r}-${i}`} x={-w / 2 + 14 + i * 46} y={-h + 24 + r * 50} width={24} height={26} fill="#ffd27a" opacity={lit * (((r * 7 + i * 3) % 5) ? 0.85 : 0.25)} />
    )))}
    {name && <g><rect x={-w / 2 + 10} y={-h - 50} width={w - 20} height={40} fill="#1a1d26" stroke={INK} strokeWidth={3} /><L x={0} y={-h - 19} s={26} fill="#ffd27a" ls={3}>{name}</L></g>}
  </g>
);

// a field stretcher carried by two soldiers is built in the scene; this is the stretcher itself with a covered body
export const Stretcher: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -260 0 H 260" stroke="#4a4a3a" strokeWidth={12} strokeLinecap="round" />
    <path d="M -200 -6 C -200 -50 -140 -60 -100 -56 C -40 -70 80 -64 200 -50 C 214 -40 214 -10 200 -6 Z" fill="#b8b4a4" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -60 -60 C -40 -48 40 -52 80 -60" stroke="#8e8a7c" strokeWidth={4} fill="none" />
  </g>
);

// a mud-brick house with a flat roof among palms (the safe house near Baqubah), night colours. Base centre at (x,y).
export const SafeHouse: React.FC<{ x: number; y: number; s?: number; lit?: number; ruin?: number }> = ({ x, y, s = 1, lit = 1, ruin = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {ruin < 1 && (
      <g opacity={1 - ruin}>
        <rect x={-220} y={-260} width={440} height={260} fill="#6e6452" stroke={INK} strokeWidth={6} />
        <rect x={-240} y={-276} width={480} height={22} fill="#5e5444" stroke={INK} strokeWidth={5} />
        <rect x={-140} y={-200} width={70} height={70} fill="#ffd27a" opacity={lit} stroke={INK} strokeWidth={4} />
        <rect x={70} y={-200} width={70} height={70} fill="#ffd27a" opacity={lit * 0.5} stroke={INK} strokeWidth={4} />
        <rect x={-40} y={-140} width={80} height={140} fill="#3a3024" stroke={INK} strokeWidth={4} />
      </g>
    )}
    {ruin > 0 && <path d="M -260 0 L -230 -90 L -170 -60 L -120 -130 L -40 -80 L 20 -140 L 90 -70 L 150 -110 L 230 -40 L 260 0 Z" fill="#3a342c" stroke={INK} strokeWidth={5} opacity={ruin} />}
  </g>
);

// US "Rewards for Justice" style wanted poster for al-Zarqawi ($25 million). children = the portrait rig.
export const WantedZ: React.FC<{ x: number; y: number; s?: number; rot?: number; reward?: number; stamp?: number; children: React.ReactNode }> = ({ x, y, s = 1, rot = 0, reward = 1, stamp = 0, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-330} y={-470} width={660} height={940} fill="#000" opacity={0.28} transform="translate(14 18)" />
    <rect x={-330} y={-470} width={660} height={940} fill="#f2ead6" stroke={INK} strokeWidth={6} />
    <rect x={-330} y={-470} width={660} height={120} fill="#1d2b4a" />
    <L x={0} y={-430} s={34} fill="#f2ead6" ls={4}>REWARDS FOR JUSTICE</L>
    <L x={0} y={-376} s={52} fill="#e8c23a" ls={3}>WANTED</L>
    <rect x={-210} y={-330} width={420} height={420} fill="#c9b48a" stroke={INK} strokeWidth={5} />
    <svg x={-210} y={-330} width={420} height={420} viewBox="-70 10 540 540" preserveAspectRatio="xMidYMin slice">{children}</svg>
    <L x={0} y={150} s={42} fill={INK}>ABU MUSAB AL-ZARQAWI</L>
    <L x={0} y={200} s={26} fill="#444">Leader, al-Qaida in Iraq</L>
    <L x={0} y={250} s={30} fill={INK}>REWARD UP TO</L>
    <g transform={`translate(0 350) scale(${reward})`}><L x={0} y={0} s={104} fill="#b3261e">$25,000,000</L></g>
    <path d="M -300 400 H 300" stroke={INK} strokeWidth={3} />
    <L x={0} y={440} s={22} fill="#555">U.S. DEPARTMENT OF STATE</L>
    {stamp > 0 && (
      <g transform={`rotate(-18) scale(${1.6 - stamp * 0.6})`} opacity={stamp}>
        <rect x={-300} y={-80} width={600} height={140} rx={16} fill="none" stroke="#c4161c" strokeWidth={12} />
        <L x={0} y={30} s={96} fill="#c4161c" ls={6}>KILLED</L>
      </g>
    )}
  </g>
);

// a newspaper page with a Persian headline (for the family's notice)
export const NewsPage: React.FC<{ x: number; y: number; s?: number; rot?: number; head: string; sub?: string; children?: React.ReactNode }> = ({ x, y, s = 1, rot = 0, head, sub, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-320} y={-420} width={640} height={840} fill="#000" opacity={0.3} transform="translate(14 16)" />
    <rect x={-320} y={-420} width={640} height={840} fill="#efe6cc" stroke={INK} strokeWidth={5} />
    <T x={0} y={-330} s={60}>الرأي</T>
    <path d="M -290 -300 H 290 M -290 -290 H 290" stroke={INK} strokeWidth={3} />
    <rect x={-290} y={-270} width={580} height={150} fill="#1d1512" />
    <T x={0} y={-185} s={62} fill="#fff">{head}</T>
    {sub && <T x={0} y={-60} s={36}>{sub}</T>}
    <g>{children}</g>
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i < 6 ? -290 : 10} y={40 + (i % 6) * 56} width={280} height={12} fill="#8a826e" />)}
  </g>
);

// Afghan mountains backdrop (layers), horizon at y
export const Mountains: React.FC<{ y: number; dusk?: boolean }> = ({ y, dusk }) => (
  <g>
    <path d={`M -100 ${y} L 120 ${y - 520} L 260 ${y - 380} L 430 ${y - 640} L 620 ${y - 400} L 800 ${y - 580} L 1180 ${y - 260} V ${y + 100} H -100 Z`} fill={dusk ? "#8a6a6a" : "#a89a8a"} />
    <path d={`M 360 ${y - 590} L 430 ${y - 640} L 490 ${y - 580} L 460 ${y - 560} L 430 ${y - 580} L 400 ${y - 556} Z M 760 ${y - 550} L 800 ${y - 580} L 846 ${y - 548} L 800 ${y - 534} Z`} fill="#f4f1ea" />
    <path d={`M -100 ${y} L 200 ${y - 300} L 420 ${y - 160} L 640 ${y - 330} L 900 ${y - 140} L 1180 ${y - 280} V ${y + 100} H -100 Z`} fill={dusk ? "#6a5050" : "#8a7a64"} />
  </g>
);

// ── aircraft drawn for this video, NOSE AT +x (pointing right). To fly left use flip; rotate to the travel direction.
// F-16 side view: pointed nose and bubble canopy at the front (right), intake under the cockpit, delta wing, a single
// tall fin and the afterburner flame at the back (left).
export const F16: React.FC<{ x: number; y: number; s?: number; rot?: number; flip?: boolean; t?: number }> = ({ x, y, s = 1, rot = 0, flip, t = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`}>
    <path d={`M -200 -6 L ${-270 - Math.sin(t * 40) * 14} 0 L -200 8 Z`} fill="#ffb84a" opacity={0.9} />
    <path d="M -186 -4 L -232 0 L -186 6 Z" fill="#fff3c0" />
    <path d="M -190 -12 L -140 -20 L 90 -20 Q 150 -18 200 -4 L 230 2 L 200 8 Q 150 18 90 18 L -140 16 L -190 10 Z" fill="#8a96a2" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 60 -20 Q 100 -50 150 -18 Z" fill="#c9a24a" stroke={INK} strokeWidth={4} />
    <path d="M 80 -22 Q 104 -42 132 -20" stroke="#fff" strokeWidth={3} fill="none" opacity={0.6} />
    <path d="M 40 18 L 110 18 L 100 34 L 50 34 Z" fill="#6e7a86" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -150 -20 L -190 -96 L -158 -96 L -96 -20 Z" fill="#7a8692" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -60 4 L -150 54 L -110 56 L 30 8 Z" fill="#6e7a86" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -180 6 L -214 30 L -190 30 L -150 8 Z" fill="#6e7a86" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    <circle cx={-60} cy={-2} r={7} fill="#3a4450" />
  </g>
);
// a white airliner side view, nose at +x: rounded nose and cockpit windows on the right, window row, swept wing,
// tail fin at the back (left).
export const Airliner: React.FC<{ x: number; y: number; s?: number; rot?: number; flip?: boolean; color?: string }> = ({ x, y, s = 1, rot = 0, flip, color = "#f4f1ea" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`}>
    <path d="M -180 -20 L -210 -86 L -180 -86 L -120 -22 Z" fill="#2f6fb5" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -200 -4 Q -200 -24 -170 -24 L 150 -24 Q 200 -22 214 0 Q 200 22 150 22 L -170 22 Q -196 18 -200 -4 Z" fill={color} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 168 -12 L 196 -12 Q 204 -6 206 0 L 172 0 Z" fill="#2c3a4a" />
    {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={-130 + i * 28} cy={-6} r={5} fill="#5a7a9a" />)}
    <path d="M -10 6 L -90 70 L -60 70 L 50 8 Z" fill="#d8d4c8" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <ellipse cx={-40} cy={36} rx={26} ry={11} fill="#b8b4a8" stroke={INK} strokeWidth={3} />
    <path d="M -170 0 L -206 22 L -186 22 L -150 4 Z" fill="#d8d4c8" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
  </g>
);
