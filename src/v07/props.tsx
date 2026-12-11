import React from "react";
import { FONT_NUM } from "../fonts";
import { EU, EU_H, EU_W } from "./europe";

// Props for V07 (Hitler). Every vehicle is drawn facing +x (right); scenes only move a vehicle the way its nose points.
// Period details: Panzer III (dark grey 1939–41, whitewashed in winter), Ju 87 Stuka (splinter camo, fixed spatted gear),
// T-34/76 (4BO green, Christie wheels), WWI Fokker biplane, Reichsbahn steam engine with goods wagons.
export const INK = "#1d1512";
export const W = 1080, H = 1920;

export const PT: React.FC<{ x: number; y: number; s: number; fill?: string; children: React.ReactNode; anchor?: "middle" | "start" | "end"; latin?: boolean; o?: number; ls?: number; serif?: boolean; stroke?: string; sw?: number }> = ({ x, y, s, fill = INK, children, anchor = "middle", latin, o = 1, ls = 0, serif, stroke, sw = 0 }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={serif ? "Georgia, 'Times New Roman', serif" : latin ? "Arial, Helvetica, sans-serif" : FONT_NUM} fontWeight={latin || serif ? 900 : undefined} fontSize={s} fill={fill} opacity={o} letterSpacing={ls} direction={latin || serif ? "ltr" : "rtl"} stroke={stroke} strokeWidth={sw} paintOrder="stroke">{children}</text>
);

// ── small German cross (Balkenkreuz) used on 1939–45 vehicles
export const Balken: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -6 -22 H 6 V -6 H 22 V 6 H 6 V 22 H -6 V 6 H -22 V -6 H -6 Z" fill="#fff" />
    <path d="M -3 -19 H 3 V -3 H 19 V 3 H 3 V 19 H -3 V 3 H -19 V -3 H -3 Z" fill="#111" />
  </g>
);
// WWI cross pattée (Eisernes Kreuz) for the biplane
const Patee: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-26} y={-26} width={52} height={52} fill="#f4f1ea" />
    <path d="M -6 -22 L 6 -22 L 3 -3 L 22 -6 L 22 6 L 3 3 L 6 22 L -6 22 L -3 3 L -22 6 L -22 -6 L -3 -3 Z" fill="#111" />
  </g>
);

// ── tracks: rounded band with moving links and road wheels
const Track: React.FC<{ x0: number; x1: number; y: number; r: number; n: number; t: number; speed: number; wheel?: string; rubber?: boolean; big?: boolean }> = ({ x0, x1, y, r, n, t, speed, wheel = "#3a3e40", big }) => {
  const ph = -t * speed;
  const top = y - r - 14, bot = y + r + 8;
  return (
    <g>
      <rect x={x0 - r - 10} y={top} width={x1 - x0 + 2 * r + 20} height={bot - top} rx={(bot - top) / 2} fill="#262626" stroke={INK} strokeWidth={5} />
      <rect x={x0 - r - 10} y={top} width={x1 - x0 + 2 * r + 20} height={bot - top} rx={(bot - top) / 2} fill="none" stroke="#5a5a56" strokeWidth={7} strokeDasharray="10 9" strokeDashoffset={ph} />
      {Array.from({ length: n }, (_, i) => {
        const cx = x0 + ((x1 - x0) * i) / (n - 1);
        const a = (t * speed * 2) / r;
        return (
          <g key={i} transform={`translate(${cx} ${y})`}>
            <circle r={r} fill={wheel} stroke={INK} strokeWidth={4} />
            <circle r={r * (big ? 0.72 : 0.55)} fill="none" stroke="#1d1d1d" strokeWidth={3} />
            {Array.from({ length: big ? 6 : 4 }, (_, k) => <circle key={k} cx={Math.cos(a + (k * Math.PI * 2) / (big ? 6 : 4)) * r * 0.35} cy={Math.sin(a + (k * Math.PI * 2) / (big ? 6 : 4)) * r * 0.35} r={3.5} fill="#1d1d1d" />)}
            <circle r={r * 0.16} fill="#1d1d1d" />
          </g>
        );
      })}
    </g>
  );
};

const Exhaust: React.FC<{ x: number; y: number; t: number; dark?: boolean }> = ({ x, y, t, dark }) => (
  <g>{Array.from({ length: 5 }, (_, i) => {
    const k = ((t * 1.6 + i / 5) % 1);
    return <circle key={i} cx={x - k * 160} cy={y - k * 90} r={10 + k * 34} fill={dark ? "#2a2826" : "#6e6a64"} opacity={(1 - k) * 0.55} />;
  })}</g>
);
export const Dust: React.FC<{ x: number; y: number; t: number; color?: string; s?: number }> = ({ x, y, t, color = "#b8a888", s = 1 }) => (
  <g>{Array.from({ length: 6 }, (_, i) => {
    const k = ((t * 1.3 + i / 6) % 1);
    return <circle key={i} cx={x - k * 220 * s} cy={y - k * 50 * s} r={(16 + k * 50) * s} fill={color} opacity={(1 - k) * 0.5} />;
  })}</g>
);

// ── Panzer III Ausf. F/G (facing right). ground at y=0, ~600 long at s=1
export const Panzer: React.FC<{ x: number; y: number; s?: number; t?: number; winter?: boolean; num?: string; fire?: number; dust?: boolean; dustColor?: string }> = ({ x, y, s = 1, t = 0, winter, num = "421", fire = 0, dust = true, dustColor }) => {
  const body = winter ? "#d6dad4" : "#4f5558", dark = winter ? "#a8aea6" : "#3c4144", hi = winter ? "#eef0ea" : "#666d70";
  const bob = Math.sin(t * 22) * 1.5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {dust && <Dust x={-300} y={-20} t={t} color={dustColor ?? (winter ? "#eef2f6" : "#b8a888")} />}
      <Exhaust x={-290} y={-150} t={t} />
      <g transform={`translate(0 ${bob})`}>
        <Track x0={-210} x1={190} y={-42} r={27} n={6} t={t} speed={260} />
        {/* return rollers */}
        {[-150, -20, 110].map((cx) => <circle key={cx} cx={cx} cy={-84} r={9} fill="#2e2e2e" stroke={INK} strokeWidth={3} />)}
        <circle cx={232} cy={-62} r={24} fill="#2e2e2e" stroke={INK} strokeWidth={4} />
        {/* hull + fenders */}
        <path d="M -268 -92 L 250 -92 L 290 -118 L 268 -150 L -250 -150 L -268 -128 Z" fill={body} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d="M -280 -96 H 300" stroke={INK} strokeWidth={8} />
        <path d="M -240 -140 H 240" stroke={hi} strokeWidth={4} opacity={0.7} />
        {/* spare track links on the glacis, tools, jerrycan */}
        {[0, 1, 2].map((i) => <rect key={i} x={238 + i * 10} y={-142 + i * 6} width={12} height={26} fill="#2c2c2a" stroke={INK} strokeWidth={2} transform={`rotate(-34 ${244 + i * 10} ${-129 + i * 6})`} />)}
        <path d="M -200 -104 H -90" stroke="#7a5a3a" strokeWidth={7} strokeLinecap="round" />
        <path d="M -90 -104 h 16" stroke="#555" strokeWidth={10} />
        <rect x={-252} y={-142} width={34} height={42} rx={4} fill={dark} stroke={INK} strokeWidth={3} />
        {/* driver's visor */}
        <rect x={180} y={-146} width={46} height={18} rx={3} fill={dark} stroke={INK} strokeWidth={3} />
        <rect x={186} y={-140} width={34} height={5} fill="#111" />
        {/* turret */}
        <path d="M -130 -150 L -118 -228 L 120 -228 L 146 -190 L 140 -150 Z" fill={body} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <rect x={-150} y={-214} width={40} height={54} rx={4} fill={dark} stroke={INK} strokeWidth={4} />
        <path d="M -110 -222 H 116" stroke={hi} strokeWidth={4} opacity={0.7} />
        {/* side hatch */}
        <rect x={10} y={-214} width={56} height={52} rx={4} fill="none" stroke={INK} strokeWidth={3} />
        <circle cx={58} cy={-188} r={3} fill={INK} />
        {/* cupola + commander with headphones */}
        <rect x={-96} y={-256} width={72} height={30} rx={8} fill={dark} stroke={INK} strokeWidth={4} />
        {[-88, -70, -52, -34].map((cx) => <rect key={cx} x={cx} y={-248} width={8} height={10} fill="#111" />)}
        <g transform="translate(-60 -262)">
          <rect x={-24} y={-8} width={48} height={22} rx={6} fill="#1f1f22" stroke={INK} strokeWidth={3} />
          <circle cx={0} cy={-30} r={22} fill="#e6c0a0" stroke={INK} strokeWidth={4} />
          <path d="M -24 -34 Q -22 -60 0 -60 Q 24 -60 24 -36 Q 10 -46 -24 -34 Z" fill="#1f1f22" stroke={INK} strokeWidth={3} />
          <rect x={-28} y={-38} width={10} height={16} rx={4} fill="#333" stroke={INK} strokeWidth={2} />
          <circle cx={8} cy={-30} r={3} fill={INK} />
        </g>
        {/* mantlet + 5 cm gun */}
        <rect x={128} y={-212} width={40} height={44} rx={8} fill={dark} stroke={INK} strokeWidth={5} />
        <rect x={164} y={-198} width={210} height={14} fill={dark} stroke={INK} strokeWidth={4} />
        <rect x={360} y={-202} width={22} height={22} rx={3} fill={dark} stroke={INK} strokeWidth={4} />
        <rect x={140} y={-176} width={50} height={8} fill="#222" />
        {fire > 0 && fire < 1 && (
          <g opacity={1 - fire}>
            <circle cx={410} cy={-191} r={30 + fire * 70} fill="#ffd25a" />
            <circle cx={400} cy={-191} r={16 + fire * 30} fill="#fff4c8" />
            <circle cx={470} cy={-200} r={30 + fire * 90} fill="#8a847c" opacity={0.5} />
          </g>
        )}
        {/* antenna */}
        <path d={`M -240 -150 Q ${-250 + Math.sin(t * 6) * 10} -260 ${-262 + Math.sin(t * 6) * 20} -360`} stroke={INK} strokeWidth={3} fill="none" />
        <Balken x={-30} y={-188} s={0.8} />
        <PT x={-145} y={-178} s={22} latin fill={winter ? "#7a1a14" : "#f4f1ea"}>{num[0]}</PT>
        <PT x={95} y={-170} s={26} latin fill={winter ? "#7a1a14" : "#f4f1ea"}>{num}</PT>
      </g>
    </g>
  );
};

// ── T-34/76 model 1942 (facing right)
export const T34: React.FC<{ x: number; y: number; s?: number; t?: number; winter?: boolean; dust?: boolean; riders?: boolean; fire?: number }> = ({ x, y, s = 1, t = 0, winter, dust = true, riders, fire = 0 }) => {
  const body = winter ? "#e4e8e2" : "#4e5a2e", dark = winter ? "#b4bcb0" : "#3c4622", hi = winter ? "#f6f8f4" : "#66733e";
  const bob = Math.sin(t * 20) * 1.5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {dust && <Dust x={-300} y={-20} t={t} color={winter ? "#f2f4f8" : "#9a8e78"} />}
      <Exhaust x={-300} y={-120} t={t} dark />
      <g transform={`translate(0 ${bob})`}>
        <Track x0={-200} x1={200} y={-46} r={36} n={5} t={t} speed={240} wheel="#3a3e30" big />
        <path d="M -280 -96 L 220 -96 L 300 -100 L 222 -162 L -230 -162 L -290 -120 Z" fill={body} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d="M -240 -154 H 214" stroke={hi} strokeWidth={4} opacity={0.6} />
        {/* hull MG ball + driver hatch on the steep glacis */}
        <circle cx={252} cy={-126} r={10} fill={dark} stroke={INK} strokeWidth={3} />
        <rect x={214} y={-150} width={30} height={18} rx={3} fill={dark} stroke={INK} strokeWidth={3} transform="rotate(38 229 -141)" />
        {/* external fuel tanks */}
        <rect x={-180} y={-128} width={70} height={30} rx={14} fill={dark} stroke={INK} strokeWidth={3} />
        <rect x={-100} y={-128} width={70} height={30} rx={14} fill={dark} stroke={INK} strokeWidth={3} />
        {/* hexagonal turret */}
        <path d="M -110 -162 L -90 -236 L 80 -236 L 128 -196 L 110 -162 Z" fill={body} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d="M -84 -228 H 76" stroke={hi} strokeWidth={4} opacity={0.6} />
        <rect x={-70} y={-256} width={64} height={22} rx={8} fill={dark} stroke={INK} strokeWidth={4} />
        <rect x={20} y={-250} width={34} height={16} rx={5} fill={dark} stroke={INK} strokeWidth={3} />
        {/* 76 mm F-34 gun */}
        <rect x={112} y={-214} width={36} height={36} rx={6} fill={dark} stroke={INK} strokeWidth={5} />
        <rect x={146} y={-204} width={240} height={14} fill={dark} stroke={INK} strokeWidth={4} />
        {fire > 0 && fire < 1 && (
          <g opacity={1 - fire}>
            <circle cx={410} cy={-197} r={30 + fire * 70} fill="#ffd25a" />
            <circle cx={400} cy={-197} r={16 + fire * 30} fill="#fff4c8" />
          </g>
        )}
        {/* white tactical number */}
        <PT x={0} y={-188} s={36} latin fill={winter ? "#7a1a14" : "#f4f1ea"}>{"214"}</PT>
        <path d="M -60 -205 l 10 -26 l 10 26 l -26 -16 h 32 z" fill="#c4161c" stroke={INK} strokeWidth={2} transform="translate(-30 8) scale(0.7)" />
        {riders && [-200, -130].map((rx, i) => (
          <g key={i} transform={`translate(${rx} ${-166 + Math.sin(t * 9 + i) * 2})`}>
            <rect x={-20} y={-50} width={40} height={52} rx={10} fill={winter ? "#e8eae6" : "#8a8a5a"} stroke={INK} strokeWidth={3} />
            <circle cx={0} cy={-66} r={18} fill="#e6c0a0" stroke={INK} strokeWidth={3} />
            <path d="M -20 -70 Q 0 -92 20 -70 Z" fill={winter ? "#d8dcd6" : "#6a6a40"} stroke={INK} strokeWidth={3} />
            <path d="M 10 -30 L 50 -46" stroke="#2a2a2a" strokeWidth={8} strokeLinecap="round" />
          </g>
        ))}
      </g>
    </g>
  );
};

// ── Junkers Ju 87 «Stuka» (facing right). origin = fuselage centre, ~560 long at s=1
export const Stuka: React.FC<{ x: number; y: number; s?: number; t?: number; rot?: number; bombs?: boolean }> = ({ x, y, s = 1, t = 0, rot = 0, bombs = true }) => {
  const g1 = "#3e4a34", g2 = "#2c3626", under = "#a6bccb";
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {/* far wing (inverted gull) */}
      <path d="M 30 10 L -10 36 L -30 30 L 0 6 Z" fill={g2} stroke={INK} strokeWidth={4} />
      {/* fuselage */}
      <path d="M 250 -18 Q 270 0 250 22 L 150 34 L -170 18 L -270 2 L -268 -14 L -160 -26 L 120 -40 Z" fill={g1} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 250 14 L 150 30 L -170 16 L -266 0" stroke={under} strokeWidth={14} fill="none" />
      {/* splinter camo */}
      <path d="M 40 -38 L 110 -38 L 70 -10 L 0 -10 Z M -120 -22 L -40 -28 L -80 0 L -150 4 Z" fill={g2} />
      {/* long greenhouse canopy with two crew */}
      <path d="M 90 -40 Q 60 -78 -10 -76 L -90 -62 L -110 -32 Z" fill="#c8dce6" stroke={INK} strokeWidth={4} />
      {[70, 30, -10, -50].map((cx) => <path key={cx} d={`M ${cx} -74 L ${cx - 14} -38`} stroke={INK} strokeWidth={3} />)}
      <circle cx={40} cy={-52} r={12} fill="#4a3a2a" /><circle cx={-50} cy={-48} r={12} fill="#4a3a2a" />
      {/* tail */}
      <path d="M -200 -20 L -250 -96 L -282 -96 L -268 -10 Z" fill={g1} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M -240 4 L -300 14 L -296 -2 Z" fill={g2} stroke={INK} strokeWidth={4} />
      <Balken x={-90} y={0} s={0.6} />
      {/* near inverted-gull wing */}
      <path d="M 120 10 L 60 60 L 20 64 L -60 66 L -60 48 L 10 40 L 60 8 Z" fill={g1} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <Balken x={-20} y={56} s={0.45} />
      {/* fixed spatted gear + siren */}
      <path d="M 70 40 L 92 110" stroke={g2} strokeWidth={24} strokeLinecap="round" />
      <ellipse cx={96} cy={114} rx={34} ry={22} fill={g1} stroke={INK} strokeWidth={4} />
      <g transform={`translate(88 70) rotate(${t * 900})`}><path d="M -8 0 L 8 0 M 0 -8 L 0 8" stroke="#ddd" strokeWidth={4} /></g>
      {/* bomb under the belly */}
      {bombs && <g><ellipse cx={20} cy={52} rx={56} ry={15} fill="#4a4a44" stroke={INK} strokeWidth={4} /><path d="M -36 52 l -18 -12 v 24 z" fill="#4a4a44" stroke={INK} strokeWidth={3} /></g>}
      {/* engine cowl, yellow nose, spinning propeller */}
      <path d="M 250 -18 L 286 -12 L 286 14 L 250 22 Z" fill="#e8c23a" stroke={INK} strokeWidth={4} />
      <ellipse cx={298} cy={2} rx={10} ry={86 * Math.abs(Math.cos(t * 50))} fill="#3a3a3a" opacity={0.75} />
      <ellipse cx={298} cy={2} rx={8} ry={80} fill="#ccc" opacity={0.18} />
      <circle cx={294} cy={2} r={10} fill="#e8c23a" stroke={INK} strokeWidth={3} />
    </g>
  );
};

// ── WWI biplane (Fokker D.VII-like, lozenge camo), facing right
export const Biplane: React.FC<{ x: number; y: number; s?: number; t?: number; rot?: number }> = ({ x, y, s = 1, t = 0, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M 150 -10 L 120 -28 L -140 -10 L -180 -6 L -176 8 L -140 10 L 120 20 L 150 12 Z" fill="#7a6a8a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 60 -24 L 0 -20 M 0 16 L 60 18" stroke="#5a4a6a" strokeWidth={6} />
    <path d="M -150 -8 L -186 -60 L -204 -60 L -190 -4 Z" fill="#f4f1ea" stroke={INK} strokeWidth={4} />
    <Patee x={-186} y={-34} s={0.5} />
    {/* wings */}
    <rect x={-40} y={-92} width={170} height={20} rx={6} fill="#6a7a5a" stroke={INK} strokeWidth={4} />
    <rect x={-30} y={22} width={150} height={18} rx={6} fill="#6a7a5a" stroke={INK} strokeWidth={4} />
    <path d="M 0 -72 L 10 22 M 100 -72 L 92 22 M 20 -72 L 80 22" stroke={INK} strokeWidth={4} />
    <Patee x={40} y={-82} s={0.36} />
    {/* pilot + gear */}
    <circle cx={20} cy={-34} r={14} fill="#4a3a2a" stroke={INK} strokeWidth={3} />
    <path d="M 60 20 L 40 60 M 80 20 L 50 60" stroke={INK} strokeWidth={4} />
    <circle cx={46} cy={64} r={16} fill="#2a2a2a" stroke={INK} strokeWidth={4} />
    <rect x={150} y={-16} width={16} height={30} fill="#555" stroke={INK} strokeWidth={3} />
    <ellipse cx={172} cy={0} rx={7} ry={60 * Math.abs(Math.cos(t * 50))} fill="#6a4a2a" opacity={0.8} />
  </g>
);

// ── Reichsbahn steam locomotive + goods wagons (facing right). origin = rail level, front of the engine
export const Train: React.FC<{ x: number; y: number; s?: number; t?: number; wagons?: number; dark?: boolean }> = ({ x, y, s = 1, t = 0, wagons = 4, dark }) => {
  const steel = dark ? "#1a1a1c" : "#222226";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* smoke streaming back from the chimney */}
      {Array.from({ length: 8 }, (_, i) => {
        const k = (t * 1.2 + i / 8) % 1;
        return <circle key={i} cx={-60 - k * 700} cy={-250 - k * 160 + Math.sin(i * 2) * 20} r={30 + k * 80} fill={dark ? "#3a3a40" : "#8a8a90"} opacity={(1 - k) * 0.7} />;
      })}
      {/* engine */}
      <g>
        <rect x={-380} y={-200} width={300} height={110} rx={40} fill={steel} stroke={INK} strokeWidth={5} />
        <rect x={-420} y={-270} width={140} height={180} fill={steel} stroke={INK} strokeWidth={5} />
        <rect x={-400} y={-250} width={44} height={50} fill={dark ? "#d8a040" : "#8aa0b0"} stroke={INK} strokeWidth={3} opacity={0.9} />
        <rect x={-440} y={-286} width={180} height={20} fill={steel} stroke={INK} strokeWidth={4} />
        <rect x={-150} y={-260} width={36} height={66} fill={steel} stroke={INK} strokeWidth={4} />
        <rect x={-230} y={-222} width={40} height={26} rx={12} fill={steel} stroke={INK} strokeWidth={4} />
        {/* smoke deflectors */}
        <rect x={-150} y={-200} width={70} height={90} fill="#2c2c30" stroke={INK} strokeWidth={4} />
        <circle cx={-70} cy={-146} r={40} fill="#2c2c30" stroke={INK} strokeWidth={4} />
        <path d="M -60 -100 L 0 -40 L -80 -40 Z" fill="#555" stroke={INK} strokeWidth={4} />
        {/* red drive wheels with coupling rod */}
        {[-350, -270, -190].map((cx) => (
          <g key={cx} transform={`translate(${cx} -44)`}>
            <circle r={40} fill="#9a1e1a" stroke={INK} strokeWidth={5} />
            {Array.from({ length: 8 }, (_, k) => { const a = t * 9 + (k * Math.PI) / 4; return <path key={k} d={`M 0 0 L ${Math.cos(a) * 36} ${Math.sin(a) * 36}`} stroke="#5a1210" strokeWidth={4} />; })}
            <circle r={8} fill={INK} />
          </g>
        ))}
        <path d={`M ${-350 + Math.cos(t * 9) * 22} ${-44 + Math.sin(t * 9) * 22} H ${-190 + Math.cos(t * 9) * 22}`} stroke="#c8c8c8" strokeWidth={9} strokeLinecap="round" />
        <circle cx={-110} cy={-30} r={26} fill="#9a1e1a" stroke={INK} strokeWidth={4} />
        <circle cx={-40} cy={-30} r={26} fill="#9a1e1a" stroke={INK} strokeWidth={4} />
        <path d="M -440 -86 H -20" stroke={INK} strokeWidth={8} />
        {dark && <circle cx={-34} cy={-150} r={14} fill="#ffe8a0" />}
      </g>
      {/* tender */}
      <rect x={-640} y={-210} width={210} height={130} rx={8} fill={steel} stroke={INK} strokeWidth={5} />
      {[-600, -520, -470].map((cx) => <circle key={cx} cx={cx} cy={-40} r={28} fill="#2a2a2a" stroke={INK} strokeWidth={4} />)}
      {/* goods wagons */}
      {Array.from({ length: wagons }, (_, i) => {
        const x0 = -680 - (i + 1) * 380;
        return (
          <g key={i}>
            <rect x={x0} y={-240} width={360} height={170} fill={dark ? "#3a2a22" : "#6a3e2a"} stroke={INK} strokeWidth={5} />
            <path d={`M ${x0 - 6} -244 Q ${x0 + 180} -276 ${x0 + 366} -244`} fill={dark ? "#2a2020" : "#4a3a32"} stroke={INK} strokeWidth={5} />
            {Array.from({ length: 7 }, (_, k) => <path key={k} d={`M ${x0 + 30 + k * 50} -234 V -76`} stroke={dark ? "#2a1e18" : "#5a3222"} strokeWidth={4} />)}
            <rect x={x0 + 130} y={-224} width={100} height={150} fill="none" stroke={INK} strokeWidth={4} />
            <rect x={x0 + 30} y={-224} width={46} height={26} fill="#111" />
            {[0, 1, 2].map((k) => <path key={k} d={`M ${x0 + 38 + k * 14} -224 V -198`} stroke="#777" strokeWidth={3} />)}
            <circle cx={x0 + 70} cy={-40} r={30} fill="#2a2a2a" stroke={INK} strokeWidth={4} />
            <circle cx={x0 + 290} cy={-40} r={30} fill="#2a2a2a" stroke={INK} strokeWidth={4} />
            <path d={`M ${x0 + 360} -110 h 20`} stroke={INK} strokeWidth={8} />
          </g>
        );
      })}
    </g>
  );
};

export const Rails: React.FC<{ y: number; t?: number; speed?: number; color?: string }> = ({ y, t = 0, speed = 0, color = "#5a4a3a" }) => (
  <g>
    {Array.from({ length: 30 }, (_, i) => {
      const x = ((i * 60 - t * speed) % 1800 + 1800) % 1800 - 300;
      return <rect key={i} x={x} y={y - 6} width={26} height={22} fill={color} />;
    })}
    <path d={`M -300 ${y} H ${W + 300}`} stroke="#9a9a9a" strokeWidth={8} />
  </g>
);

// ── Reichstag (1894, Paul Wallot): four corner towers, the ribbed glass dome, 6-column portico, «DEM DEUTSCHEN VOLKE»
export const Reichstag: React.FC<{ x: number; y: number; s?: number; ruin?: number; night?: boolean }> = ({ x, y, s = 1, ruin = 0, night }) => {
  const stone = night ? "#6a6458" : "#cdbf9e", shade = night ? "#4a463e" : "#a8997a";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* dome */}
      {ruin < 0.5 ? (
        <g>
          <path d="M -110 -420 Q -110 -560 0 -580 Q 110 -560 110 -420 Z" fill={night ? "#5a6a70" : "#8aa4a8"} stroke={INK} strokeWidth={5} />
          {[-80, -40, 0, 40, 80].map((cx) => <path key={cx} d={`M ${cx} -420 Q ${cx * 0.6} -540 0 -580`} stroke={INK} strokeWidth={3} fill="none" />)}
          <rect x={-20} y={-620} width={40} height={42} fill={stone} stroke={INK} strokeWidth={4} />
        </g>
      ) : (
        <g>
          {[-80, -40, 0, 40, 80].map((cx) => <path key={cx} d={`M ${cx} -420 Q ${cx * 0.6} -540 0 -580`} stroke="#2a2a2a" strokeWidth={6} fill="none" />)}
          <path d="M -110 -420 Q -110 -560 0 -580 Q 110 -560 110 -420" stroke="#2a2a2a" strokeWidth={6} fill="none" />
        </g>
      )}
      <rect x={-130} y={-440} width={260} height={40} fill={stone} stroke={INK} strokeWidth={5} />
      {/* main block */}
      <rect x={-460} y={-400} width={920} height={400} fill={stone} stroke={INK} strokeWidth={6} />
      {/* corner towers */}
      {[-460, 330].map((tx) => (
        <g key={tx}>
          <rect x={tx} y={-480} width={130} height={480} fill={shade} stroke={INK} strokeWidth={6} />
          <path d={`M ${tx - 6} -480 h 142 l -20 -30 h -102 z`} fill={stone} stroke={INK} strokeWidth={4} />
          {[0, 1, 2].map((r) => <rect key={r} x={tx + 40} y={-440 + r * 130} width={50} height={84} rx={20} fill={night ? "#2a2a2a" : "#4a4a52"} stroke={INK} strokeWidth={3} />)}
        </g>
      ))}
      {/* windows */}
      {Array.from({ length: 2 }, (_, r) => Array.from({ length: 6 }, (_, c) => {
        const wx = -310 + c * 110 + (c >= 3 ? 70 : 0) - (c >= 3 ? 70 : 0);
        if (Math.abs(wx + 20) < 180) return null;
        return <rect key={`${r}${c}`} x={wx} y={-350 + r * 150} width={44} height={90} rx={18} fill={night ? (ruin > 0.5 ? "#ff8a2a" : "#2a2a2a") : "#4a4a52"} stroke={INK} strokeWidth={3} />;
      }))}
      {/* portico */}
      <path d="M -190 -400 L 0 -470 L 190 -400 Z" fill={stone} stroke={INK} strokeWidth={5} />
      <rect x={-190} y={-400} width={380} height={44} fill={shade} stroke={INK} strokeWidth={4} />
      <text x={0} y={-370} textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" fontWeight={900} fontSize={24} fill={INK} letterSpacing={3}>DEM DEUTSCHEN VOLKE</text>
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-176 + i * 66} y={-356} width={28} height={300} fill={stone} stroke={INK} strokeWidth={4} />)}
      <rect x={-210} y={-56} width={420} height={56} fill={shade} stroke={INK} strokeWidth={4} />
      {[0, 1, 2].map((k) => <rect key={k} x={-210 - k * 20} y={-56 + k * 18} width={420 + k * 40} height={18} fill={stone} stroke={INK} strokeWidth={2} />)}
      {ruin > 0 && (
        <g opacity={ruin}>
          <path d="M -460 -400 l 60 40 l 40 -30 l 50 50 M 200 -400 l 40 60 l 50 -40 l 40 50 M -330 -200 l 40 30 M 280 -150 l 30 40" stroke="#1a1a1a" strokeWidth={6} fill="none" />
          {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={-400 + i * 90} cy={-120 - (i % 3) * 80} r={20 + (i % 4) * 8} fill="#1a1a1a" opacity={0.5} />)}
        </g>
      )}
    </g>
  );
};

// ── Brandenburg Gate with the Quadriga
export const Brandenburg: React.FC<{ x: number; y: number; s?: number; night?: boolean }> = ({ x, y, s = 1, night }) => {
  const stone = night ? "#4a4640" : "#d8ccb0";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-330} y={-420} width={660} height={80} fill={stone} stroke={INK} strokeWidth={6} />
      <path d="M -200 -420 L 0 -470 L 200 -420 Z" fill={stone} stroke={INK} strokeWidth={5} />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-310 + i * 116} y={-340} width={40} height={340} fill={stone} stroke={INK} strokeWidth={5} />)}
      {Array.from({ length: 6 }, (_, i) => <rect key={`b${i}`} x={-322 + i * 116} y={-30} width={64} height={30} fill={stone} stroke={INK} strokeWidth={4} />)}
      {/* quadriga */}
      <g transform="translate(0 -470)" fill={night ? "#1e2a24" : "#3a5a4a"} stroke={INK} strokeWidth={3}>
        {[-60, -30, 30, 60].map((hx) => <path key={hx} d={`M ${hx - 16} 0 l 4 -34 l 20 -14 l 8 10 l -8 8 l 2 30 z`} />)}
        <rect x={-30} y={-30} width={60} height={30} />
        <path d="M -6 -30 l 0 -60 l 12 0 l 0 60 z M 0 -90 l 14 -14 l -4 20 z" />
      </g>
    </g>
  );
};

// ── Eiffel Tower
export const Eiffel: React.FC<{ x: number; y: number; s?: number; color?: string }> = ({ x, y, s = 1, color = "#6a5040" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <path d="M -260 0 Q -150 -200 -80 -420 L -36 -900 L -12 -1080 L 12 -1080 L 36 -900 L 80 -420 Q 150 -200 260 0 L 190 0 Q 90 -160 0 -170 Q -90 -160 -190 0 Z" fill={color} />
    <rect x={-120} y={-440} width={240} height={30} fill={color} />
    <rect x={-60} y={-860} width={120} height={24} fill={color} />
    <path d="M -2 -1080 V -1140" strokeWidth={6} />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${-70 + i * 4} ${-480 - i * 38} L ${70 - i * 4} ${-500 - i * 38}`} strokeWidth={2.5} fill="none" opacity={0.6} />)}
    {Array.from({ length: 6 }, (_, i) => <path key={`l${i}`} d={`M ${-220 + i * 26} ${-30 - i * 66} L ${-150 + i * 22} ${-90 - i * 66}`} strokeWidth={2.5} fill="none" opacity={0.6} />)}
    {Array.from({ length: 6 }, (_, i) => <path key={`r${i}`} d={`M ${220 - i * 26} ${-30 - i * 66} L ${150 - i * 22} ${-90 - i * 66}`} strokeWidth={2.5} fill="none" opacity={0.6} />)}
  </g>
);

// ── a typewriter (1920s portable) seen from the front-right
export const Typewriter: React.FC<{ x: number; y: number; s?: number; t?: number; page?: number }> = ({ x, y, s = 1, t = 0, page = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-260 - page * 120} width={300} height={200 + page * 120} fill="#f4efe2" stroke={INK} strokeWidth={4} />
    {Array.from({ length: Math.floor(3 + page * 10) }, (_, i) => <rect key={i} x={-120} y={-236 - page * 120 + i * 18} width={(i * 53) % 90 + 150} height={7} fill="#6a6a6a" opacity={0.7} />)}
    <rect x={-230} y={-90} width={460} height={40} rx={18} fill="#1d1d1d" stroke={INK} strokeWidth={4} />
    <circle cx={-240} cy={-70} r={22} fill="#333" stroke={INK} strokeWidth={4} />
    <path d="M -200 -50 L 200 -50 L 250 60 L -250 60 Z" fill="#2a2a2a" stroke={INK} strokeWidth={5} />
    <path d="M -120 -48 Q 0 -110 120 -48" fill="#111" />
    {Array.from({ length: 3 }, (_, r) => Array.from({ length: 10 - r }, (_, c) => {
      const press = Math.floor(t * 12) % 23 === r * 10 + c;
      return <circle key={`${r}${c}`} cx={-180 + c * 40 + r * 20} cy={-10 + r * 26 + (press ? 4 : 0)} r={13} fill={press ? "#bbb" : "#e8e4da"} stroke={INK} strokeWidth={3} />;
    }))}
    <rect x={-120} y={70} width={240} height={18} rx={9} fill="#e8e4da" stroke={INK} strokeWidth={3} transform="translate(0 -10)" />
  </g>
);

// ── the book (1925 first edition: plain jacket)
export const Book: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-160} y={-230} width={320} height={460} rx={8} fill="#000" opacity={0.3} transform="translate(12 14)" />
    <rect x={-170} y={-230} width={30} height={460} fill="#5a1a14" stroke={INK} strokeWidth={5} />
    <rect x={-150} y={-230} width={310} height={460} rx={6} fill="#c8b88a" stroke={INK} strokeWidth={6} />
    <rect x={-124} y={-200} width={258} height={400} fill="none" stroke="#5a1a14" strokeWidth={4} />
    <text x={5} y={-110} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={30} fill="#5a1a14">ADOLF HITLER</text>
    <text x={5} y={10} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={58} fill={INK}>MEIN</text>
    <text x={5} y={80} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={58} fill={INK}>KAMPF</text>
    <path d="M -80 120 H 90" stroke="#5a1a14" strokeWidth={4} />
    <text x={5} y={170} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={24} fill="#5a1a14">1925</text>
  </g>
);

// ── newspaper front page (German blackletter feel via serif)
export const Paper: React.FC<{ x: number; y: number; s?: number; rot?: number; name: string; head: string; sub?: string; children?: React.ReactNode }> = ({ x, y, s = 1, rot = 0, name, head, sub, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-300} y={-400} width={600} height={800} fill="#000" opacity={0.3} transform="translate(14 16)" />
    <rect x={-300} y={-400} width={600} height={800} fill="#efe6cc" stroke={INK} strokeWidth={5} />
    <text x={0} y={-320} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={58} fill={INK}>{name}</text>
    <path d="M -270 -296 H 270 M -270 -286 H 270" stroke={INK} strokeWidth={3} />
    <text x={0} y={-180} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={120} fill="#7a1a14">{head}</text>
    {sub && <text x={0} y={-110} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={34} fill={INK}>{sub}</text>}
    <rect x={-270} y={-80} width={260} height={220} fill="#cfc6ae" stroke={INK} strokeWidth={3} />
    {children}
    {Array.from({ length: 16 }, (_, i) => <rect key={i} x={i < 8 ? 10 : -270} y={-70 + (i % 8) * 28 + (i < 8 ? 0 : 230)} width={i < 8 ? 260 : 540} height={8} fill="#8a826e" />)}
  </g>
);

// ── watercolour paintings in the style of his Vienna/Munich postcards (soft washes, wobbly ink, his «A. Hitler» signature)
export const WCDefs: React.FC = () => (
  <defs>
    <filter id="wc" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={3} seed={7} result="n" />
      <feDisplacementMap in="SourceGraphic" in2="n" scale={7} />
    </filter>
    <filter id="wcBleed" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves={2} seed={3} result="n" />
      <feDisplacementMap in="SourceGraphic" in2="n" scale={12} result="d" />
      <feGaussianBlur in="d" stdDeviation={1.4} />
    </filter>
    <filter id="paperTex"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={2} /><feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.38  0 0 0 0 0.28  0 0 0 0.10 0" /></filter>
  </defs>
);
export type PaintKind = "opera" | "karlskirche" | "street" | "cottage";
// draws into a 600 x 420 box (top-left 0,0). Needs <WCDefs/> once in the scene.
const PaintingBody: React.FC<{ kind: PaintKind }> = ({ kind }) => {
  const wash = { opacity: 0.62 } as const;
  const ink = { stroke: "#4a3a2a", strokeWidth: 2.5, fill: "none" } as const;
  if (kind === "opera") return (
    <g>
      <rect x={0} y={0} width={600} height={240} fill="#9cc0d8" {...wash} filter="url(#wcBleed)" />
      <path d="M 40 60 q 60 -30 120 0 q 40 -20 90 10" stroke="#fff" strokeWidth={18} opacity={0.5} fill="none" filter="url(#wcBleed)" />
      <rect x={0} y={330} width={600} height={90} fill="#c8b898" {...wash} filter="url(#wcBleed)" />
      {/* the opera house: arcaded loggia, copper roofs */}
      <g filter="url(#wc)">
        <path d="M 80 330 V 190 H 520 V 330 Z" fill="#e2d2aa" opacity={0.85} />
        <path d="M 200 190 V 130 Q 300 60 400 130 V 190 Z" fill="#7aa890" opacity={0.85} />
        <path d="M 80 190 L 120 150 H 200 V 190 Z M 520 190 L 480 150 H 400 V 190 Z" fill="#7aa890" opacity={0.85} />
        {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${215 + i * 38} 330 V 262 Q ${234 + i * 38} 236 ${253 + i * 38} 262 V 330`} fill="#8a7a60" opacity={0.55} />)}
        {Array.from({ length: 8 }, (_, i) => <rect key={`w${i}`} x={100 + i * 54} y={204} width={22} height={34} fill="#8a7a60" opacity={0.5} />)}
        <path d="M 80 330 V 190 H 520 V 330 M 200 190 V 130 Q 300 60 400 130 V 190 M 80 250 H 520" {...ink} />
        {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${215 + i * 38} 330 V 262 Q ${234 + i * 38} 236 ${253 + i * 38} 262 V 330`} {...ink} />)}
      </g>
      {/* trees, lamp posts, carriage, tiny people */}
      <g filter="url(#wcBleed)">
        <circle cx={40} cy={270} r={60} fill="#6a9a5a" opacity={0.7} /><circle cx={570} cy={260} r={66} fill="#5a8a4a" opacity={0.7} />
        {[140, 300, 460].map((lx) => <path key={lx} d={`M ${lx} 400 V 300`} stroke="#3a3a3a" strokeWidth={3} />)}
        <circle cx={240} cy={372} r={8} fill="#7a3a2a" /><circle cx={262} cy={378} r={7} fill="#2a3a5a" /><circle cx={380} cy={370} r={8} fill="#5a2a3a" />
      </g>
    </g>
  );
  if (kind === "karlskirche") return (
    <g>
      <rect x={0} y={0} width={600} height={300} fill="#f0c890" opacity={0.5} filter="url(#wcBleed)" />
      <rect x={0} y={0} width={600} height={160} fill="#a8c4dc" opacity={0.55} filter="url(#wcBleed)" />
      <rect x={0} y={320} width={600} height={100} fill="#8aa0a8" opacity={0.6} filter="url(#wcBleed)" />
      <g filter="url(#wc)">
        <path d="M 210 250 V 170 Q 300 40 390 170 V 250 Z" fill="#78a88a" opacity={0.85} />
        <rect x={286} y={50} width={28} height={30} fill="#78a88a" opacity={0.85} />
        <path d="M 170 330 V 250 H 430 V 330 Z" fill="#ead8b0" opacity={0.9} />
        <path d="M 240 250 L 300 205 L 360 250 Z" fill="#ead8b0" opacity={0.9} />
        {[120, 480].map((cx) => <g key={cx}><rect x={cx - 22} y={130} width={44} height={200} fill="#e2d0a6" opacity={0.9} /><path d={`M ${cx - 22} 160 H ${cx + 22} M ${cx - 22} 200 H ${cx + 22} M ${cx - 22} 240 H ${cx + 22} M ${cx - 22} 280 H ${cx + 22}`} {...ink} /><rect x={cx - 14} y={110} width={28} height={20} fill="#78a88a" /></g>)}
        {[60, 540].map((cx) => <path key={cx} d={`M ${cx - 40} 330 V 230 L ${cx} 190 L ${cx + 40} 230 V 330 Z`} fill="#ddc8a0" opacity={0.85} />)}
        <path d="M 210 250 V 170 Q 300 40 390 170 V 250 M 170 330 V 250 H 430 V 330 M 240 250 L 300 205 L 360 250" {...ink} />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${250 + i * 20} 330 V 260`} {...ink} />)}
      </g>
      {/* the pond in front with the reflection */}
      <path d="M 0 360 Q 300 350 600 360" stroke="#fff" strokeWidth={6} opacity={0.5} filter="url(#wcBleed)" />
      <path d="M 250 360 V 400 M 300 360 V 410 M 350 360 V 400" stroke="#78a88a" strokeWidth={10} opacity={0.35} filter="url(#wcBleed)" />
    </g>
  );
  if (kind === "street") return (
    <g>
      <rect x={0} y={0} width={600} height={160} fill="#bcd4e2" opacity={0.6} filter="url(#wcBleed)" />
      <path d="M 0 420 L 230 250 L 370 250 L 600 420 Z" fill="#c8b490" opacity={0.6} filter="url(#wcBleed)" />
      <g filter="url(#wc)">
        {/* old gabled houses leaning into the lane */}
        {[[0, 70, 220, "#e8c8a0"], [100, 110, 160, "#d8a888"], [170, 140, 110, "#efe0b8"], [430, 140, 110, "#e2c4a2"], [500, 110, 160, "#efd8b0"], [580, 70, 220, "#d4b090"]].map(([hx, hy, hw, c], i) => (
          <g key={i}>
            <path d={`M ${+hx - +hw / 2} 420 V ${+hy + 60} L ${+hx} ${+hy} L ${+hx + +hw / 2} ${+hy + 60} V 420 Z`} fill={String(c)} opacity={0.9} />
            <path d={`M ${+hx - +hw / 2} ${+hy + 60} L ${+hx} ${+hy} L ${+hx + +hw / 2} ${+hy + 60}`} fill="#a85a3a" opacity={0.6} />
            {[0, 1, 2].map((r) => <rect key={r} x={+hx - 16} y={+hy + 90 + r * 70} width={32} height={40} fill="#6a5a48" opacity={0.5} />)}
            <path d={`M ${+hx - +hw / 2} 420 V ${+hy + 60} L ${+hx} ${+hy} L ${+hx + +hw / 2} ${+hy + 60} V 420`} {...ink} />
          </g>
        ))}
        {/* the gothic tower at the end of the lane */}
        <path d="M 280 250 V 120 L 300 60 L 320 120 V 250 Z" fill="#c8a080" opacity={0.9} />
        <path d="M 280 250 V 120 L 300 60 L 320 120 V 250" {...ink} />
        <circle cx={300} cy={150} r={10} fill="#f4e8c8" stroke="#4a3a2a" strokeWidth={2} />
      </g>
      <g filter="url(#wcBleed)"><circle cx={270} cy={330} r={9} fill="#3a3a5a" /><circle cx={330} cy={340} r={8} fill="#7a3a2a" /></g>
    </g>
  );
  return (
    <g>
      <rect x={0} y={0} width={600} height={240} fill="#f2d6a8" opacity={0.55} filter="url(#wcBleed)" />
      <rect x={0} y={0} width={600} height={120} fill="#a8c8e0" opacity={0.5} filter="url(#wcBleed)" />
      <path d="M 0 260 Q 150 200 300 250 Q 450 290 600 240 V 420 H 0 Z" fill="#8ab070" opacity={0.65} filter="url(#wcBleed)" />
      <g filter="url(#wc)">
        <path d="M 200 330 V 220 L 300 150 L 400 220 V 330 Z" fill="#f0e2c0" opacity={0.95} />
        <path d="M 180 225 L 300 135 L 420 225 L 400 230 L 300 160 L 200 230 Z" fill="#b8604a" opacity={0.85} />
        <rect x={280} y={270} width={40} height={60} fill="#7a5a3a" opacity={0.8} />
        <rect x={225} y={245} width={34} height={30} fill="#6a8aa0" opacity={0.7} /><rect x={340} y={245} width={34} height={30} fill="#6a8aa0" opacity={0.7} />
        <path d="M 200 330 V 220 L 300 150 L 400 220 V 330" {...ink} />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${60 + i * 20} 360 V 330`} stroke="#f4f4f0" strokeWidth={5} />)}
        <path d="M 50 345 H 290" stroke="#f4f4f0" strokeWidth={4} />
      </g>
      <g filter="url(#wcBleed)"><circle cx={90} cy={230} r={70} fill="#5a8a4a" opacity={0.7} /><circle cx={510} cy={220} r={80} fill="#4a7a40" opacity={0.7} /><path d="M 90 300 V 360 M 510 300 V 360" stroke="#6a4a2a" strokeWidth={10} /></g>
    </g>
  );
};
// a framed painting (centre x,y; width w). k pops it in. burn (0..1) eats it from the bottom with fire.
export const Painting: React.FC<{ x: number; y: number; w: number; kind: PaintKind; k?: number; rot?: number; frame?: "gold" | "card" | "none"; burn?: number; t?: number; stamp?: number }> = ({ x, y, w, kind, k = 1, rot = 0, frame = "gold", burn = 0, t = 0, stamp = 0 }) => {
  if (k <= 0) return null;
  const s = w / 600, id = `pc${kind}${Math.round(x)}${Math.round(y)}`;
  const by = 420 - burn * 460;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k * s}) translate(-300 -210)`}>
      {frame === "gold" && <><rect x={-46} y={-46} width={692} height={512} fill="#000" opacity={0.3} transform="translate(14 16)" /><rect x={-46} y={-46} width={692} height={512} fill="#b8862e" stroke={INK} strokeWidth={6} /><rect x={-30} y={-30} width={660} height={480} fill="none" stroke="#e8c060" strokeWidth={8} /><rect x={-12} y={-12} width={624} height={444} fill="#7a5a1a" /></>}
      {frame === "card" && <><rect x={-22} y={-22} width={644} height={464} fill="#000" opacity={0.25} transform="translate(10 12)" /><rect x={-22} y={-22} width={644} height={464} fill="#f6efdc" stroke={INK} strokeWidth={4} /></>}
      <defs><clipPath id={id}><rect x={0} y={0} width={600} height={burn > 0 ? Math.max(0, by) : 420} /></clipPath></defs>
      <g clipPath={`url(#${id})`}>
        <rect x={0} y={0} width={600} height={420} fill="#f6efdc" />
        <PaintingBody kind={kind} />
        <rect x={0} y={0} width={600} height={420} filter="url(#paperTex)" />
        <text x={585} y={405} textAnchor="end" fontFamily="'Brush Script MT', 'Segoe Script', cursive" fontStyle="italic" fontSize={26} fill="#5a3a2a">A. Hitler</text>
      </g>
      {burn > 0 && burn < 1.05 && (
        <g>
          <path d={`M 0 ${by} ${Array.from({ length: 13 }, (_, i) => `Q ${i * 50 + 25} ${by - 30 - 20 * Math.sin(t * 9 + i * 1.7)} ${(i + 1) * 50} ${by}`).join(" ")}`} stroke="#2a1a10" strokeWidth={16} fill="none" />
          {Array.from({ length: 12 }, (_, i) => {
            const fh = 60 + 50 * Math.abs(Math.sin(t * 7 + i * 2.1));
            return <g key={i}><path d={`M ${i * 52 - 10} ${by + 10} Q ${i * 52 + 26} ${by - fh * 1.4} ${i * 52 + 60} ${by + 10} Z`} fill="#ff7a1a" opacity={0.9} /><path d={`M ${i * 52 + 8} ${by + 10} Q ${i * 52 + 26} ${by - fh * 0.8} ${i * 52 + 44} ${by + 10} Z`} fill="#ffd25a" /></g>;
          })}
        </g>
      )}
      {stamp > 0 && (
        <g transform={`translate(300 210) rotate(-14) scale(${1 + (1 - stamp) * 1.5})`} opacity={stamp}>
          <rect x={-170} y={-80} width={340} height={150} rx={18} fill="none" stroke="#c4161c" strokeWidth={16} />
          <text x={0} y={42} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={120} fill="#c4161c">رد شد</text>
        </g>
      )}
    </g>
  );
};

// ── Europe map (Natural Earth). paints a 1080 x 759 box. hi: country -> fill
export const EuropeMap: React.FC<{ hi?: Record<string, string>; land?: string; sea?: string; dim?: number; cold?: number }> = ({ hi = {}, land = "#e6d8b4", sea = "#9cc0c8", cold = 0 }) => (
  <g>
    <rect x={-400} y={-400} width={EU_W + 800} height={EU_H + 800} fill={sea} />
    {/* graticule */}
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${i * 174.2 - 0} -400 V ${EU_H + 400}`} stroke="#fff" strokeWidth={1.2} opacity={0.35} />)}
    {Array.from({ length: 6 }, (_, i) => <path key={`h${i}`} d={`M -400 ${i * 135.5} H ${EU_W + 400}`} stroke="#fff" strokeWidth={1.2} opacity={0.35} />)}
    {Object.entries(EU).map(([k, d]) => <path key={k} d={d} fill={hi[k] ?? land} stroke="#5a4a38" strokeWidth={1.6} strokeLinejoin="round" />)}
    {cold > 0 && <rect x={-400} y={-400} width={EU_W + 800} height={EU_H + 800} fill="#dceaf6" opacity={cold * 0.35} />}
  </g>
);
// an arrow drawn along a polyline; k = 0..1 progress
export const MapArrow: React.FC<{ pts: [number, number][]; k: number; color?: string; w?: number }> = ({ pts, k, color = "#c4161c", w = 10 }) => {
  if (k <= 0) return null;
  const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const total = seg.reduce((a, b) => a + b, 0);
  let left = total * Math.min(1, k);
  const out: [number, number][] = [pts[0]];
  let ang = 0;
  for (let i = 0; i < seg.length; i++) {
    const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
    ang = Math.atan2(by - ay, bx - ax);
    if (left >= seg[i]) { out.push([bx, by]); left -= seg[i]; continue; }
    const f = left / seg[i];
    out.push([ax + (bx - ax) * f, ay + (by - ay) * f]);
    break;
  }
  const [hx, hy] = out[out.length - 1];
  const hs = w * 2.4;
  return (
    <g>
      <polyline points={out.map((p) => p.join(",")).join(" ")} fill="none" stroke={INK} strokeWidth={w + 6} strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={out.map((p) => p.join(",")).join(" ")} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M ${hx + Math.cos(ang) * hs} ${hy + Math.sin(ang) * hs} L ${hx + Math.cos(ang + 2.4) * hs} ${hy + Math.sin(ang + 2.4) * hs} L ${hx + Math.cos(ang - 2.4) * hs} ${hy + Math.sin(ang - 2.4) * hs} Z`} fill={color} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    </g>
  );
};
export const MapPin: React.FC<{ x: number; y: number; k: number; label?: string; s?: number; color?: string; side?: "up" | "down" | "left" | "right" }> = ({ x, y, k, label, s = 1, color = "#c4161c", side = "up" }) => {
  if (k <= 0) return null;
  const lx = side === "left" ? -30 : side === "right" ? 30 : 0, ly = side === "down" ? 54 : side === "up" ? -62 : -16;
  const anchor = side === "left" ? "end" : side === "right" ? "start" : "middle";
  return (
    <g transform={`translate(${x} ${y}) scale(${k * s})`}>
      <circle r={18} fill={color} opacity={0.3} />
      <path d="M 0 0 C -14 -16 -18 -24 -18 -32 A 18 18 0 1 1 18 -32 C 18 -24 14 -16 0 0 Z" fill={color} stroke={INK} strokeWidth={3} />
      <circle cy={-32} r={7} fill="#fff" />
      {label && <text x={lx} y={ly} textAnchor={anchor} direction="rtl" fontFamily={FONT_NUM} fontSize={30} fill={INK} stroke="#fff" strokeWidth={7} paintOrder="stroke">{label}</text>}
    </g>
  );
};
// a map card: a framed window onto the map, viewBox = the map region shown (vx,vy,vw,vh), placed at x,y with width w
export const MapCard: React.FC<{ x: number; y: number; w: number; view: [number, number, number, number]; k?: number; rot?: number; title?: string; children?: React.ReactNode; hi?: Record<string, string>; cold?: number; id: string }> = ({ x, y, w, view, k = 1, rot = 0, title, children, hi, cold, id }) => {
  if (k <= 0) return null;
  const h = (w * view[3]) / view[2];
  return (
    <g transform={`translate(${x + w / 2} ${y + h / 2}) rotate(${rot}) scale(${k}) translate(${-w / 2} ${-h / 2})`}>
      <rect x={-14} y={-14} width={w + 28} height={h + 28 + (title ? 70 : 0)} rx={10} fill="#000" opacity={0.35} transform="translate(12 14)" />
      <rect x={-14} y={-14} width={w + 28} height={h + 28 + (title ? 70 : 0)} rx={10} fill="#efe4c6" stroke={INK} strokeWidth={5} />
      <svg x={0} y={0} width={w} height={h} viewBox={view.join(" ")} id={id}>
        <EuropeMap hi={hi} cold={cold} />
        {children}
      </svg>
      <rect x={0} y={0} width={w} height={h} fill="none" stroke={INK} strokeWidth={4} />
      {title && <text x={w / 2} y={h + 58} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={40} fill={INK}>{title}</text>}
    </g>
  );
};

// ── crowd of 1920s/30s heads and shoulders (flat caps, fedoras, bare heads); arms raised by cheer (0..1)
export const Crowd: React.FC<{ y: number; rows?: number; n?: number; s?: number; t?: number; cheer?: number; dark?: boolean; x0?: number; x1?: number }> = ({ y, rows = 3, n = 9, s = 1, t = 0, cheer = 0, dark, x0 = -40, x1 = W + 40 }) => (
  <g>
    {Array.from({ length: rows }, (_, r) => {
      const rr = rows - 1 - r;
      const sc = s * (0.7 + rr * 0.18);
      return (
        <g key={r}>
          {Array.from({ length: n + r }, (_, i) => {
            const cx = x0 + ((x1 - x0) * (i + (r % 2) * 0.5)) / (n + r - 1);
            const cy = y + rr * 90 * s + Math.sin(t * 6 + i * 1.3 + r) * 4 * cheer;
            const coat = dark ? ["#1e1e22", "#2a2620", "#24282c"][(i + r) % 3] : ["#4a4a52", "#5a4a3a", "#3a4048", "#6a5a48"][(i + r) % 4];
            const hat = (i * 7 + r * 3) % 4;
            const arm = cheer > 0 && (i + r) % 3 !== 0;
            return (
              <g key={i} transform={`translate(${cx} ${cy}) scale(${sc})`}>
                {arm && <path d={`M ${(i % 2 ? 26 : -26)} -30 L ${(i % 2 ? 50 : -50)} ${-110 - 20 * Math.sin(t * 8 + i)}`} stroke={coat} strokeWidth={20} strokeLinecap="round" opacity={cheer} />}
                <path d="M -56 60 Q -56 -24 0 -28 Q 56 -24 56 60 Z" fill={coat} stroke={INK} strokeWidth={4} />
                <circle cx={0} cy={-62} r={30} fill={dark ? "#4a3a30" : "#e2b894"} stroke={INK} strokeWidth={4} />
                {hat === 0 && <path d="M -32 -70 Q -30 -100 0 -100 Q 30 -100 34 -72 L 44 -66 L -34 -66 Z" fill="#3a3a3a" stroke={INK} strokeWidth={3} />}
                {hat === 1 && <g><rect x={-38} y={-80} width={76} height={10} rx={4} fill="#2a2a2a" stroke={INK} strokeWidth={3} /><path d="M -24 -80 Q -24 -108 0 -108 Q 24 -108 24 -80 Z" fill="#2a2a2a" stroke={INK} strokeWidth={3} /></g>}
                {hat === 2 && <path d="M -30 -74 Q -28 -96 4 -96 Q 30 -94 30 -76 Z" fill="#5a3a2a" stroke={INK} strokeWidth={3} />}
              </g>
            );
          })}
        </g>
      );
    })}
  </g>
);

// ── trench line (sandbags, duckboards, barbed wire posts)
export const Sandbags: React.FC<{ x: number; y: number; n: number; rows?: number; color?: string }> = ({ x, y, n, rows = 3, color = "#a89a72" }) => (
  <g>{Array.from({ length: rows }, (_, r) => Array.from({ length: n - (r % 2) }, (_, i) => (
    <rect key={`${r}${i}`} x={x + i * 90 + (r % 2) * 45} y={y - r * 40} width={88} height={42} rx={18} fill={color} stroke={INK} strokeWidth={4} />
  )))}</g>
);
export const Wire: React.FC<{ x0: number; x1: number; y: number; color?: string }> = ({ x0, x1, y, color = "#3a3430" }) => (
  <g>
    {Array.from({ length: Math.floor((x1 - x0) / 160) + 1 }, (_, i) => <path key={i} d={`M ${x0 + i * 160} ${y} l -10 -110 M ${x0 + i * 160} ${y} l 14 -100`} stroke="#4a3a2a" strokeWidth={8} />)}
    {[0, 1, 2].map((k) => <path key={k} d={`M ${x0} ${y - 30 - k * 30} ${Array.from({ length: Math.floor((x1 - x0) / 40) }, (_, i) => `q 10 -24 20 0 q 10 24 20 0`).join(" ")}`} stroke={color} strokeWidth={3} fill="none" />)}
  </g>
);

// ── animated flames
export const Flames: React.FC<{ x: number; y: number; w: number; h: number; t: number; o?: number }> = ({ x, y, w, h, t, o = 1 }) => (
  <g opacity={o}>
    {Array.from({ length: Math.max(3, Math.floor(w / 50)) }, (_, i) => {
      const nf = Math.max(3, Math.floor(w / 50));
      const fx = x - w / 2 + (w * (i + 0.5)) / nf;
      const fh = h * (0.6 + 0.4 * Math.abs(Math.sin(t * 8 + i * 1.9)));
      const sw = Math.sin(t * 6 + i) * 14;
      return (
        <g key={i}>
          <path d={`M ${fx - 40} ${y} Q ${fx - 30 + sw} ${y - fh * 0.6} ${fx + sw} ${y - fh} Q ${fx + 30 + sw} ${y - fh * 0.6} ${fx + 40} ${y} Z`} fill="#ff6a1a" opacity={0.9} />
          <path d={`M ${fx - 22} ${y} Q ${fx - 14 + sw * 0.6} ${y - fh * 0.4} ${fx + sw * 0.6} ${y - fh * 0.65} Q ${fx + 14 + sw * 0.6} ${y - fh * 0.4} ${fx + 22} ${y} Z`} fill="#ffd25a" />
        </g>
      );
    })}
  </g>
);
export const Smoke: React.FC<{ x: number; y: number; t: number; s?: number; color?: string; o?: number }> = ({ x, y, t, s = 1, color = "#3a3634", o = 0.7 }) => (
  <g>{Array.from({ length: 7 }, (_, i) => {
    const k = (t * 0.35 + i / 7) % 1;
    return <circle key={i} cx={x + Math.sin(i * 2.3 + t) * 40 * s + k * 90 * s} cy={y - k * 700 * s} r={(50 + k * 150) * s} fill={color} opacity={(1 - k) * o} />;
  })}</g>
);
// falling snow (wind blows to the left)
export const Snow: React.FC<{ t: number; n?: number; wind?: number; o?: number; size?: number }> = ({ t, n = 120, wind = 1, o = 0.9, size = 1 }) => (
  <g fill="#fff" opacity={o}>
    {Array.from({ length: n }, (_, i) => {
      const sp = 120 + (i % 7) * 40;
      const y = ((i * 337 + t * sp) % (H + 100)) - 50;
      const x = (((i * 211 - t * sp * 0.6 * wind + Math.sin(t * 2 + i) * 20) % (W + 200)) + W + 200) % (W + 200) - 100;
      return <circle key={i} cx={x} cy={y} r={(2 + (i % 4) * 1.6) * size} />;
    })}
  </g>
);
// a ruined city skyline (Stalingrad / Berlin 1945)
export const Ruins: React.FC<{ y: number; color?: string; seed?: number; snow?: boolean; glow?: boolean }> = ({ y, color = "#4a4440", seed = 0, snow, glow }) => (
  <g>
    {Array.from({ length: 9 }, (_, i) => {
      const bx = -60 + i * 140, bw = 110 + ((i * 37 + seed) % 50), bh = 260 + ((i * 97 + seed * 13) % 320);
      const jag = `M ${bx} ${y} V ${y - bh} l 20 30 l 18 -40 l 24 50 l 16 -26 l ${bw - 78} 60 V ${y} Z`;
      return (
        <g key={i}>
          <path d={jag} fill={color} stroke={INK} strokeWidth={4} />
          {Array.from({ length: 6 }, (_, k) => <rect key={k} x={bx + 16 + (k % 2) * 46} y={y - bh + 70 + Math.floor(k / 2) * 70} width={28} height={40} fill={glow && (k + i) % 3 === 0 ? "#ff8a2a" : "#1a1816"} />)}
          {snow && <path d={`M ${bx} ${y - bh} l 20 30 l 18 -40 l 24 50 l 16 -26 l ${bw - 78} 60`} stroke="#f4f6f8" strokeWidth={8} fill="none" />}
        </g>
      );
    })}
  </g>
);
// the heavy oak map table of the Wolf's Lair conference barrack (thick plinth supports)
export const OakTable: React.FC<{ x: number; y: number; s?: number; blast?: number }> = ({ x, y, s = 1, blast = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-440} y={-300} width={880} height={50} fill="#6a4426" stroke={INK} strokeWidth={6} />
    <rect x={-440} y={-300} width={880} height={12} fill="#8a5c34" />
    {[-360, 280].map((lx) => (
      <g key={lx}>
        <rect x={lx} y={-250} width={80} height={250} fill="#5a3a20" stroke={INK} strokeWidth={6} />
        <path d={`M ${lx + 14} -240 V -10 M ${lx + 40} -240 V -10 M ${lx + 66} -240 V -10`} stroke="#4a2e18" strokeWidth={3} />
        <rect x={lx - 20} y={-20} width={120} height={20} fill="#4a2e18" stroke={INK} strokeWidth={4} />
      </g>
    ))}
    {/* the maps on top */}
    <rect x={-380} y={-318} width={300} height={20} fill="#e8dcb8" stroke={INK} strokeWidth={3} transform="rotate(-2 -230 -308)" />
    <rect x={-40} y={-316} width={260} height={18} fill="#d8e0c8" stroke={INK} strokeWidth={3} transform="rotate(2 90 -307)" />
    {blast > 0 && <path d="M -440 -300 l 30 -20 l 20 30 l 26 -26" stroke={INK} strokeWidth={6} fill="none" opacity={blast} />}
  </g>
);
export const Briefcase: React.FC<{ x: number; y: number; s?: number; tick?: number }> = ({ x, y, s = 1, tick = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-80} y={-110} width={160} height={110} rx={10} fill="#5a3a22" stroke={INK} strokeWidth={5} />
    <path d="M -30 -110 V -134 H 30 V -110" stroke={INK} strokeWidth={8} fill="none" />
    <rect x={-80} y={-80} width={160} height={8} fill="#3a2414" />
    <rect x={-50} y={-86} width={16} height={16} fill="#c8a040" stroke={INK} strokeWidth={2} /><rect x={34} y={-86} width={16} height={16} fill="#c8a040" stroke={INK} strokeWidth={2} />
    {tick > 0 && <circle cx={0} cy={-50} r={10 + 6 * tick} fill="#ff3a2a" opacity={0.6 + 0.4 * tick} />}
  </g>
);
// a camp watchtower with a searchlight (Holocaust scene; symbolic, no figures)
export const WatchTower: React.FC<{ x: number; y: number; s?: number; beam?: number }> = ({ x, y, s = 1, beam = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M -10 -330 L ${-260 + beam * 40} 260 L ${-60 + beam * 160} 260 Z`} fill="#fff6d0" opacity={0.12} />
    <path d="M -70 0 L -50 -300 M 70 0 L 50 -300 M -64 -100 L 60 -200 M 64 -100 L -60 -200" stroke="#2a2420" strokeWidth={12} />
    <rect x={-80} y={-380} width={160} height={90} fill="#3a302a" stroke={INK} strokeWidth={5} />
    <path d="M -100 -380 L 0 -440 L 100 -380 Z" fill="#2a2420" stroke={INK} strokeWidth={5} />
    <rect x={-60} y={-366} width={120} height={36} fill="#ffe8a0" opacity={0.85} />
    <circle cx={-10} cy={-330} r={14} fill="#fff8d8" />
  </g>
);
export const Candle: React.FC<{ x: number; y: number; s?: number; t: number; out?: number }> = ({ x, y, s = 1, t, out = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-14} y={-90} width={28} height={90} fill="#f4ecd8" stroke={INK} strokeWidth={4} />
    <path d="M 0 -90 V -100" stroke={INK} strokeWidth={3} />
    {out < 1 && <g opacity={1 - out}>
      <circle cx={0} cy={-120} r={60} fill="#ffcf6a" opacity={0.15} />
      <path d={`M 0 -100 Q ${-12 + Math.sin(t * 9) * 3} -118 ${Math.sin(t * 7) * 4} -140 Q 12 -118 0 -100 Z`} fill="#ffcf4a" stroke="#e8902a" strokeWidth={2} />
    </g>}
    {out > 0 && <path d={`M 0 -100 q 10 -30 -4 -60 q -10 -30 8 -70`} stroke="#bbb" strokeWidth={4} fill="none" opacity={Math.min(1, out * 2) * (1 - Math.max(0, out - 0.5) * 2)} />}
  </g>
);
// grave crosses for the 60 million card
export const Cross: React.FC<{ x: number; y: number; s?: number; color?: string }> = ({ x, y, s = 1, color = "#e8e4da" }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M -8 0 V -70 H -30 V -86 H -8 V -110 H 8 V -86 H 30 V -70 H 8 V 0 Z" fill={color} stroke={INK} strokeWidth={4} />
);
