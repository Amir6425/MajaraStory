import React from "react";

// Props, animals and sets for V30 (Nader Shah and the Koh-i-Noor, 1739). All drawn from period sources:
//   KohINoor     — the stone as Nader took it: the Mughal cut, about 186 carats, a low irregular oval covered with many
//                  small facets (before the 1852 recut in London); `recut` = the flatter oval brilliant of today.
//   PeacockThrone— Shah Jahan's Takht-e Tavus: a gold bed-throne on four legs, studded with rubies, emeralds and pearls,
//                  a canopy on twelve emerald pillars, two peacocks with spread tails on top.
//   Chest        — an open treasure chest of gold coins and jewels.
//   WarElephant  — a Mughal war elephant: a quilted caparison, a howdah, a mahout with the ankus, tusks capped in steel.
//   FireCamel    — a Bactrian/dromedary camel with a brazier of burning naphtha and straw on a platform on its back.
//   Horse        — a Persian horse with a saddle cloth and a tasselled bridle.
//   Sheep, Tent (Nader's red royal tent, outside and inside), Mountains (the Khyber in snow), Khorasan (the steppe and
//   hills), Court (the Diwan-i-Khas, Red Fort: white marble cusped arches, inlay, a gold ceiling), RedFort (the Lahori
//   Gate in red sandstone), JamaMasjid (the domes and minarets of Delhi), TajMahal, TowerLondon (the White Tower),
//   QueenCrown (the 1937 crown of Queen Elizabeth, the Queen Mother, with the Koh-i-Noor in the front cross).

const INK = "#1d1512";
const GOLD = "#d8b048";
const GOLD_D = "#a88028";
const RUBY = "#c81c34", EMER = "#2a8a4a", PEARL = "#f6f2e8";

// the diamond ----------------------------------------------------------------------------------------------------------
export const KohINoor: React.FC<{ x: number; y: number; s?: number; glow?: number; recut?: boolean; rot?: number }> = ({ x, y, s = 1, glow = 0, recut, rot = 0 }) => {
  const id = `kn${Math.round(x)}${Math.round(y)}`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <defs>
        <radialGradient id={id} cx="0.4" cy="0.35" r="0.7"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#dff0f8" /><stop offset="1" stopColor="#9cc4d8" /></radialGradient>
      </defs>
      {glow > 0 && <g opacity={glow}><circle r={150} fill="#fff" opacity={0.18} /><circle r={100} fill="#fff" opacity={0.25} />
        {Array.from({ length: 8 }, (_, i) => <path key={i} d="M 0 -6 L 170 0 L 0 6 Z" fill="#fff" opacity={0.5} transform={`rotate(${i * 45 + 22})`} />)}</g>}
      {recut ? (
        <g>
          <ellipse rx={80} ry={58} fill={`url(#${id})`} stroke={INK} strokeWidth={4} />
          <ellipse rx={44} ry={30} fill="none" stroke="#7aa8c0" strokeWidth={2.5} />
          {Array.from({ length: 16 }, (_, i) => { const a = i * Math.PI / 8; return <path key={i} d={`M ${Math.cos(a) * 44} ${Math.sin(a) * 30} L ${Math.cos(a + 0.2) * 80} ${Math.sin(a + 0.2) * 58}`} stroke="#7aa8c0" strokeWidth={2} />; })}
        </g>
      ) : (
        <g>
          {/* the old Mughal cut: a domed irregular oval of many small facets */}
          <path d="M -92 6 C -96 -40 -56 -70 -4 -72 C 54 -74 96 -42 94 2 C 92 44 52 70 0 70 C -52 70 -90 48 -92 6 Z" fill={`url(#${id})`} stroke={INK} strokeWidth={4} />
          <g stroke="#7aa8c0" strokeWidth={2} fill="none" strokeLinejoin="round">
            <path d="M -60 -30 L -20 -48 L 24 -46 L 62 -26 L 70 12 L 40 44 L -10 50 L -54 34 L -70 0 Z" />
            <path d="M -20 -48 L -14 -14 L 24 -46 M -14 -14 L 62 -26 M -14 -14 L 34 10 L 70 12 M 34 10 L 40 44 M 34 10 L -10 50 M -14 -14 L -24 18 L -10 50 M -24 18 L -54 34 M -24 18 L -70 0 M -14 -14 L -60 -30" />
            <path d="M -92 6 L -70 0 M -60 -30 L -66 -54 M -4 -72 L -20 -48 M 62 -26 L 74 -50 M 94 2 L 70 12 M 40 44 L 54 62 M -54 34 L -60 58" />
          </g>
          <path d="M -52 -40 C -36 -52 -16 -58 0 -58" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.9} />
          <circle cx={-30} cy={-26} r={6} fill="#fff" />
        </g>
      )}
    </g>
  );
};

// the Peacock Throne ---------------------------------------------------------------------------------------------------
export const PeacockThrone: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* legs and the bed */}
    {[-220, -80, 80, 220].map((lx) => <path key={lx} d={`M ${lx - 16} 0 L ${lx - 22} 90 L ${lx + 22} 90 L ${lx + 16} 0 Z`} fill={GOLD} stroke={INK} strokeWidth={4} />)}
    <rect x={-260} y={-40} width={520} height={50} rx={8} fill={GOLD} stroke={INK} strokeWidth={5} />
    {Array.from({ length: 11 }, (_, i) => <circle key={i} cx={-230 + i * 46} cy={-15} r={8} fill={i % 2 ? RUBY : EMER} stroke={INK} strokeWidth={2} />)}
    {/* the back and the twelve-pillar canopy */}
    <path d="M -200 -40 L -200 -300 C -120 -340 120 -340 200 -300 L 200 -40 Z" fill={GOLD} stroke={INK} strokeWidth={4} />
    <path d="M -170 -60 L -170 -280 C -100 -310 100 -310 170 -280 L 170 -60 Z" fill="none" stroke={GOLD_D} strokeWidth={4} />
    {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={-140 + (i % 4) * 93} cy={-250 + Math.floor(i / 4) * 70} r={i % 3 ? 7 : 10} fill={i % 2 ? RUBY : EMER} stroke={INK} strokeWidth={2} />)}
    <path d="M 0 -270 c -40 30 -40 90 0 120 c 40 -30 40 -90 0 -120 Z" fill="#1e6a7a" stroke={INK} strokeWidth={3} />
    <path d="M -240 -40 C -240 -80 240 -80 240 -40 Z" fill="#b81c22" stroke={INK} strokeWidth={4} />
    <rect x={-200} y={-150} width={120} height={100} rx={40} fill="#b81c22" stroke={INK} strokeWidth={4} />
    {[-250, 250].map((px) => <g key={px}><rect x={px - 10} y={-360} width={20} height={320} fill={GOLD} stroke={INK} strokeWidth={3.5} />{[-320, -240, -160, -80].map((py) => <circle key={py} cx={px} cy={py} r={6} fill={EMER} stroke={INK} strokeWidth={1.5} />)}</g>)}
    <path d="M -280 -360 C -200 -440 200 -440 280 -360 Z" fill={GOLD} stroke={INK} strokeWidth={5} />
    {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M ${-270 + i * 45} -360 v 18`} stroke={PEARL} strokeWidth={6} strokeLinecap="round" />)}
    {Array.from({ length: 7 }, (_, i) => <circle key={i} cx={-180 + i * 60} cy={-385} r={7} fill={i % 2 ? RUBY : EMER} stroke={INK} strokeWidth={2} />)}
    {/* two peacocks with spread tails */}
    {[-1, 1].map((d) => (
      <g key={d} transform={`translate(${d * 120} -430) scale(${d} 1)`}>
        <path d="M 0 0 C -60 -20 -110 -80 -110 -150 C -80 -110 -40 -70 0 -40 Z" fill="#1e6a7a" stroke={INK} strokeWidth={3} />
        {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={-30 - i * 14} cy={-30 - i * 20} r={9} fill={EMER} stroke={GOLD} strokeWidth={3} />)}
        <path d="M 0 -6 C 12 -30 30 -40 30 -64 C 24 -76 12 -74 10 -60 C 8 -40 -6 -24 -10 -6 Z" fill="#1e4a9a" stroke={INK} strokeWidth={3} />
        <circle cx={22} cy={-68} r={3} fill="#fff" />
        <path d="M 22 -76 l 4 -14 M 18 -76 l -2 -14 M 26 -74 l 8 -10" stroke="#1e4a9a" strokeWidth={2.5} />
      </g>
    ))}
    {t > 0 && Array.from({ length: 6 }, (_, i) => <path key={i} d="M 0 -12 L 4 0 L 0 12 L -4 0 Z" fill="#fff" opacity={0.5 + 0.5 * Math.sin(t * 4 + i)} transform={`translate(${-200 + i * 80} ${-200 + (i % 3) * 70})`} />)}
  </g>
);

export const Chest: React.FC<{ x: number; y: number; s?: number; open?: number }> = ({ x, y, s = 1, open = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -110 0 L -110 -80 L 110 -80 L 110 0 Z" fill="#6a3a1a" stroke={INK} strokeWidth={4} />
    {[-70, 70].map((bx) => <rect key={bx} x={bx - 8} y={-80} width={16} height={80} fill={GOLD_D} stroke={INK} strokeWidth={2} />)}
    <path d={`M -112 -80 L -112 ${-80 - 70 * open} C -112 ${-110 - 70 * open} 112 ${-110 - 70 * open} 112 ${-80 - 70 * open} L 112 -80`} fill="#7a4a24" stroke={INK} strokeWidth={4} opacity={open > 0 ? 1 : 0} transform={open > 0 ? `translate(0 ${-10 * open})` : ""} />
    {open > 0 && <g>
      <path d={`M -100 -80 C -80 -${110 + 20 * open} 80 -${110 + 20 * open} 100 -80 Z`} fill={GOLD} stroke={INK} strokeWidth={3} />
      {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={-84 + (i * 37) % 168} cy={-90 - (i % 4) * 10 * open} r={10} fill={GOLD} stroke={GOLD_D} strokeWidth={2} />)}
      {[[-40, -110, RUBY], [20, -118, EMER], [60, -100, RUBY], [-70, -96, EMER]].map(([gx, gy, c], i) => <circle key={i} cx={gx as number} cy={(gy as number) * (0.7 + 0.3 * open)} r={8} fill={c as string} stroke={INK} strokeWidth={2} />)}
      <path d="M -10 -100 C 10 -130 50 -132 70 -110" stroke={PEARL} strokeWidth={6} strokeDasharray="1 9" strokeLinecap="round" fill="none" />
    </g>}
    {open === 0 && <path d="M -112 -80 C -112 -120 112 -120 112 -80 Z" fill="#7a4a24" stroke={INK} strokeWidth={4} />}
    <rect x={-14} y={-70} width={28} height={24} rx={4} fill={GOLD} stroke={INK} strokeWidth={2} />
  </g>
);

// animals --------------------------------------------------------------------------------------------------------------
export const WarElephant: React.FC<{ x: number; y: number; s?: number; step?: number; flee?: number; rider?: boolean; trunk?: number }> = ({ x, y, s = 1, step = 0, flee = 0, rider = true, trunk = 0 }) => {
  const G = "#9a9aa0", GD = "#7a7a82";
  const leg = (lx: number, ph: number, c: string) => { const a = Math.sin(step + ph) * 10; return <g key={lx} transform={`rotate(${a} ${lx} -130)`}><path d={`M ${lx - 28} -140 L ${lx - 26} -6 C ${lx - 26} 4 ${lx + 26} 4 ${lx + 26} -6 L ${lx + 28} -140 Z`} fill={c} stroke={INK} strokeWidth={4} />{[-13, 0, 13].map((tx) => <path key={tx} d={`M ${lx + tx - 5} -4 q 5 -8 10 0`} fill="#e8e4dc" stroke={INK} strokeWidth={1.5} />)}<path d={`M ${lx - 26} -40 h 52`} stroke={GOLD} strokeWidth={6} /></g>; };
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${flee * -8})`}>
      {leg(-120, Math.PI, GD)}{leg(80, 0, GD)}
      {/* the body, a rounded back sloping to the rump */}
      <path d="M -200 -170 C -210 -270 -130 -320 -20 -324 C 90 -326 160 -290 176 -220 C 184 -170 170 -126 130 -116 L -160 -116 C -190 -124 -200 -146 -200 -170 Z" fill={G} stroke={INK} strokeWidth={5} />
      <path d="M -196 -190 C -216 -170 -222 -130 -210 -100" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
      {/* the caparison over the back only */}
      <path d="M -170 -296 C -80 -318 60 -318 120 -300 L 130 -170 C 40 -150 -80 -150 -180 -168 Z" fill="#a8222a" stroke={INK} strokeWidth={4} />
      <path d="M -178 -180 C -80 -162 40 -162 128 -182" stroke={GOLD} strokeWidth={10} fill="none" />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-164 + i * 34} -168 l 0 22`} stroke={GOLD} strokeWidth={5} strokeLinecap="round" />)}
      {Array.from({ length: 7 }, (_, i) => <circle key={i} cx={-130 + i * 38} cy={-240} r={7} fill={GOLD} stroke={INK} strokeWidth={1.5} />)}
      <path d="M -150 -270 C -60 -286 40 -286 110 -272" stroke={GOLD} strokeWidth={4} fill="none" strokeDasharray="10 8" />
      {/* the head, forward and a little lower, with the domed brow */}
      <path d="M 120 -300 C 170 -340 250 -330 280 -270 C 296 -236 292 -196 274 -170 C 260 -150 236 -140 214 -146 L 150 -150 C 130 -190 116 -250 120 -300 Z" fill={G} stroke={INK} strokeWidth={5} />
      <g transform={`rotate(${trunk * -40 - flee * 30} 262 -170)`}>
        <path d="M 252 -186 C 286 -130 286 -50 266 6 C 262 16 246 16 246 4 C 262 -46 260 -120 232 -166 Z" fill={G} stroke={INK} strokeWidth={4} />
        {[-130, -100, -70, -40, -10].map((ty) => <path key={ty} d={`M 250 ${ty} q 10 4 20 0`} stroke={GD} strokeWidth={2} fill="none" />)}
      </g>
      {/* the ear flap over the neck, the eye, the steel-capped tusk */}
      <path d="M 170 -296 C 120 -300 104 -230 120 -170 C 150 -156 182 -178 190 -210 C 196 -240 192 -280 170 -296 Z" fill={GD} stroke={INK} strokeWidth={4} />
      <path d="M 150 -270 C 140 -240 138 -210 146 -184" stroke={INK} strokeWidth={2.5} fill="none" opacity={0.5} />
      <ellipse cx={236} cy={-246} rx={7} ry={5} fill={INK} /><path d="M 226 -256 q 10 -6 20 0" stroke={INK} strokeWidth={2.5} fill="none" />
      <path d="M 244 -168 C 274 -150 300 -152 322 -172 L 324 -160 C 302 -136 270 -132 238 -150 Z" fill="#f2ecdc" stroke={INK} strokeWidth={3} />
      <path d="M 308 -168 L 336 -180 L 326 -158 Z" fill="#a8acb2" stroke={INK} strokeWidth={2.5} />
      {/* the gold head plate on the brow */}
      <path d="M 200 -326 C 230 -332 262 -316 270 -290 L 246 -270 C 236 -290 216 -298 196 -296 Z" fill={GOLD} stroke={INK} strokeWidth={3} />
      <circle cx={236} cy={-300} r={7} fill={RUBY} stroke={INK} strokeWidth={2} />
      {leg(-70, 0, G)}{leg(120, Math.PI, G)}
      {/* the howdah */}
      <path d="M -120 -310 L -110 -410 L 70 -410 L 80 -310 Z" fill={GOLD} stroke={INK} strokeWidth={4} />
      {[-80, -30, 20].map((hx) => <path key={hx} d={`M ${hx} -320 L ${hx} -394`} stroke={GOLD_D} strokeWidth={5} />)}
      <path d="M -130 -410 C -70 -490 50 -490 90 -410 Z" fill="#b81c22" stroke={INK} strokeWidth={4} />
      <path d="M -20 -470 v -30" stroke={GOLD} strokeWidth={5} /><circle cx={-20} cy={-504} r={8} fill={GOLD} stroke={INK} strokeWidth={2} />
      {/* the mahout on the neck with the ankus */}
      {rider && <g transform="translate(160 -312)">
        <path d="M -24 0 C -24 -50 24 -50 24 0 Z" fill="#e8d8a8" stroke={INK} strokeWidth={3} />
        <circle cx={0} cy={-62} r={20} fill="#b88460" stroke={INK} strokeWidth={3} />
        <path d="M -22 -70 C -22 -96 22 -96 22 -70 Z" fill="#e8a040" stroke={INK} strokeWidth={3} />
        <path d="M 16 -30 L 56 -60 M 56 -60 l 8 -10 M 56 -60 l 10 2" stroke="#4a3a2a" strokeWidth={4} strokeLinecap="round" />
      </g>}
    </g>
  );
};

export const FireCamel: React.FC<{ x: number; y: number; s?: number; step?: number; t?: number; fire?: number }> = ({ x, y, s = 1, step = 0, t = 0, fire = 1 }) => {
  const leg = (lx: number, ph: number, back?: boolean) => { const a = Math.sin(step + ph) * 18; return (
    <g key={lx} transform={`rotate(${a} ${lx} -150)`}>
      <path d={`M ${lx} -160 L ${lx + (back ? -6 : 4)} -80`} stroke="#b88a5a" strokeWidth={22} strokeLinecap="round" />
      <path d={`M ${lx + (back ? -6 : 4)} -80 L ${lx} -6`} stroke="#b88a5a" strokeWidth={16} strokeLinecap="round" />
      <ellipse cx={lx + 6} cy={-2} rx={18} ry={8} fill="#8a6a44" stroke={INK} strokeWidth={2.5} />
    </g>); };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {leg(-80, Math.PI, true)}{leg(60, 0)}
      <path d="M -130 -170 C -140 -230 -100 -260 -60 -250 C -40 -300 20 -300 40 -250 C 80 -250 110 -220 110 -180 C 110 -150 80 -140 50 -140 L -100 -140 C -120 -140 -130 -150 -130 -170 Z" fill="#c89a6a" stroke={INK} strokeWidth={5} />
      {/* the neck and head reaching forward */}
      <path d="M 90 -200 C 130 -220 150 -280 170 -320 C 180 -340 210 -346 230 -334 C 244 -326 246 -312 236 -306 L 196 -300 C 180 -270 160 -210 110 -160 Z" fill="#c89a6a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <circle cx={212} cy={-326} r={4.5} fill={INK} />
      <path d="M 196 -342 l -6 -16 l 12 8" fill="#c89a6a" stroke={INK} strokeWidth={3} />
      <path d="M 232 -312 q 6 4 0 8" stroke={INK} strokeWidth={2.5} fill="none" />
      {/* tasselled halter and a rope */}
      <path d="M 186 -330 L 236 -316 M 200 -338 L 196 -300" stroke="#b81c22" strokeWidth={4} />
      {leg(-50, 0, true)}{leg(90, Math.PI)}
      {/* the wooden platform with the brazier of naphtha and straw */}
      <path d="M -110 -268 L 80 -268 L 90 -250 L -120 -250 Z" fill="#6a4a2a" stroke={INK} strokeWidth={4} />
      <path d="M -90 -268 L -70 -320 L 50 -320 L 70 -268 Z" fill="#3a2a1a" stroke={INK} strokeWidth={4} />
      {[-60, -20, 20].map((bx) => <path key={bx} d={`M ${bx} -318 L ${bx + 20} -270`} stroke="#5a5e64" strokeWidth={4} />)}
      {fire > 0 && <g opacity={fire}>
        {Array.from({ length: 7 }, (_, i) => { const fx = -70 + i * 20, h = 80 + 40 * Math.sin(t * 9 + i * 1.7) + (i % 3) * 16; return (
          <g key={i}>
            <path d={`M ${fx - 22} -318 C ${fx - 26} ${-318 - h * 0.5} ${fx + 4} ${-318 - h * 0.7} ${fx} ${-318 - h} C ${fx + 14} ${-318 - h * 0.6} ${fx + 30} ${-318 - h * 0.4} ${fx + 22} -318 Z`} fill="#e8541a" stroke="#a8240a" strokeWidth={2} />
            <path d={`M ${fx - 12} -318 C ${fx - 12} ${-318 - h * 0.35} ${fx + 2} ${-318 - h * 0.45} ${fx} ${-318 - h * 0.65} C ${fx + 10} ${-318 - h * 0.4} ${fx + 16} ${-318 - h * 0.3} ${fx + 12} -318 Z`} fill="#ffc83a" />
          </g>); })}
        {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={-60 + ((i * 47 + t * 60) % 140)} cy={-430 - ((t * 120 + i * 50) % 160)} r={4} fill="#ffb03a" opacity={0.8} />)}
        <path d={`M -40 -440 C -80 -520 -20 -580 -60 -660`} stroke="#4a4440" strokeWidth={40} opacity={0.25} fill="none" strokeLinecap="round" />
      </g>}
    </g>
  );
};

export const Horse: React.FC<{ x: number; y: number; s?: number; step?: number; color?: string }> = ({ x, y, s = 1, step = 0, color = "#5a3a22" }) => {
  const leg = (lx: number, ph: number, back?: boolean) => { const a = Math.sin(step + ph) * 22; return (
    <g key={lx} transform={`rotate(${a} ${lx} -150)`}>
      <path d={`M ${lx} -160 L ${lx + (back ? -8 : 6)} -80 L ${lx} -10`} stroke={color} strokeWidth={18} strokeLinecap="round" fill="none" strokeLinejoin="round" />
      <rect x={lx - 12} y={-14} width={22} height={14} rx={3} fill="#1a1410" />
    </g>); };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {leg(-90, Math.PI, true)}{leg(70, 0)}
      <path d="M 140 -230 C 120 -190 116 -160 120 -150" stroke="#1a1410" strokeWidth={18} fill="none" />
      <path d="M -150 -150 C -170 -220 -110 -250 -40 -250 L 60 -250 C 110 -250 150 -230 150 -180 C 150 -150 130 -140 100 -140 L -110 -140 C -140 -140 -150 -146 -150 -150 Z" fill={color} stroke={INK} strokeWidth={5} />
      <path d="M -150 -190 C -190 -180 -200 -130 -186 -90" stroke="#1a1410" strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d="M 100 -230 C 130 -280 150 -320 180 -340 C 210 -350 240 -330 250 -300 L 250 -280 C 236 -276 220 -282 210 -290 C 190 -250 170 -210 140 -170 Z" fill={color} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 110 -240 C 140 -290 160 -330 186 -344" stroke="#1a1410" strokeWidth={12} fill="none" />
      <circle cx={214} cy={-318} r={5} fill={INK} />
      <path d="M 192 -350 l 4 -18 l 10 14" fill={color} stroke={INK} strokeWidth={3} />
      <path d="M 210 -330 L 250 -292 M 196 -300 L 250 -290" stroke="#b81c22" strokeWidth={4} />
      <circle cx={218} cy={-300} r={5} fill={GOLD} />
      {/* the saddle cloth */}
      <path d="M -70 -256 L 50 -256 L 60 -150 L -80 -150 Z" fill="#b81c22" stroke={INK} strokeWidth={4} />
      <path d="M -78 -160 L 58 -160" stroke={GOLD} strokeWidth={8} />
      <path d="M -40 -262 C -40 -290 30 -290 30 -262" fill="#3a2a1a" stroke={INK} strokeWidth={4} />
      {leg(-60, 0, true)}{leg(100, Math.PI)}
    </g>
  );
};

export const Sheep: React.FC<{ x: number; y: number; s?: number; flip?: boolean; t?: number }> = ({ x, y, s = 1, flip, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {[-30, 30].map((lx) => <path key={lx} d={`M ${lx} -30 v 30`} stroke="#2a2420" strokeWidth={8} strokeLinecap="round" />)}
    <ellipse cx={0} cy={-54} rx={58} ry={36} fill="#efe8d8" stroke={INK} strokeWidth={3.5} />
    {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={-40 + i * 12} cy={-80 + (i % 2) * 8} r={12} fill="#efe8d8" stroke="#c8c0ae" strokeWidth={2} />)}
    <g transform={`rotate(${Math.sin(t * 2) * 8} 52 -60)`}><ellipse cx={66} cy={-58} rx={18} ry={14} fill="#2a2420" stroke={INK} strokeWidth={2.5} /><path d="M 58 -68 l -10 -6" stroke="#2a2420" strokeWidth={6} strokeLinecap="round" /></g>
  </g>
);

// sets (1080 x 1920 frames, drawn into the viewBox they are given) ---------------------------------------------------------
export const Khorasan: React.FC<{ t?: number }> = ({ t = 0 }) => (
  <g>
    <defs><linearGradient id="khsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8cb4d4" /><stop offset="1" stopColor="#f0e4c8" /></linearGradient></defs>
    <rect width={1080} height={1920} fill="url(#khsky)" />
    <circle cx={820} cy={420} r={70} fill="#fff4d0" opacity={0.9} />
    <path d="M 0 900 L 140 700 L 260 820 L 420 620 L 580 800 L 720 660 L 880 820 L 1080 700 L 1080 1100 L 0 1100 Z" fill="#a8a0b4" />
    <path d="M 420 620 L 470 680 L 440 690 L 400 650 Z M 720 660 L 760 700 L 730 706 Z" fill="#f4f0ec" />
    <path d="M 0 1000 C 200 920 400 960 560 930 C 760 890 900 960 1080 920 L 1080 1300 L 0 1300 Z" fill="#b8a878" />
    <path d="M 0 1120 C 260 1060 520 1100 760 1070 C 900 1050 1000 1070 1080 1060 L 1080 1920 L 0 1920 Z" fill="#c8b47a" />
    {Array.from({ length: 40 }, (_, i) => <path key={i} d={`M ${(i * 97) % 1080} ${1180 + (i * 53) % 700} q 6 -18 12 0 q 6 -14 12 0`} stroke="#8a7a44" strokeWidth={3} fill="none" />)}
    {/* a shepherd's black tent far off */}
    <path d="M 160 1030 L 200 990 L 290 990 L 330 1030 Z" fill="#2a2420" />
    <path d="M 0 0" />
  </g>
);

export const Mountains: React.FC<{ t?: number; snow?: number }> = ({ t = 0, snow = 1 }) => (
  <g>
    <defs><linearGradient id="mtsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6a7a90" /><stop offset="1" stopColor="#c8ccd4" /></linearGradient></defs>
    <rect width={1080} height={1920} fill="url(#mtsky)" />
    <path d="M -40 1100 L 160 520 L 300 760 L 420 440 L 600 820 L 760 480 L 900 700 L 1120 420 L 1120 1300 L -40 1300 Z" fill="#6a6470" />
    <path d="M 160 520 L 220 640 L 190 650 L 160 600 L 130 640 Z M 420 440 L 480 560 L 440 570 L 410 520 L 380 560 Z M 760 480 L 820 600 L 780 610 L 750 560 Z M 1120 420 L 1060 560 L 1100 560 Z" fill="#f4f6f8" opacity={snow} />
    {/* the pass: two dark walls of rock and a winding track */}
    <path d="M -40 1920 L -40 900 C 100 960 220 1080 300 1300 C 340 1420 360 1600 380 1920 Z" fill="#4a4450" />
    <path d="M 1120 1920 L 1120 860 C 980 940 860 1080 790 1300 C 750 1430 720 1600 700 1920 Z" fill="#4a4450" />
    <path d="M 380 1920 C 400 1700 520 1560 520 1400 C 520 1280 560 1200 560 1120 L 600 1120 C 600 1200 580 1300 600 1420 C 630 1580 690 1740 700 1920 Z" fill="#a89c88" />
    <path d="M 300 1300 C 340 1420 360 1600 380 1920 M 790 1300 C 750 1430 720 1600 700 1920" stroke="#f4f6f8" strokeWidth={14} opacity={snow * 0.8} fill="none" />
    {snow > 0 && Array.from({ length: 70 }, (_, i) => <circle key={i} cx={(i * 131 + t * 40 * (1 + (i % 3))) % 1080} cy={(i * 271 + t * 160 * (1 + (i % 2))) % 1920} r={2 + (i % 3)} fill="#fff" opacity={0.8 * snow} />)}
  </g>
);

export const Karnal: React.FC<{ t?: number; dust?: number }> = ({ t = 0, dust = 0 }) => (
  <g>
    <defs><linearGradient id="krsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d8b888" /><stop offset="1" stopColor="#f4e4c4" /></linearGradient></defs>
    <rect width={1080} height={1920} fill="url(#krsky)" />
    <circle cx={260} cy={360} r={90} fill="#fff0c8" opacity={0.8} />
    <path d="M 0 980 C 300 950 700 960 1080 940 L 1080 1920 L 0 1920 Z" fill="#c8a868" />
    <path d="M 0 1020 C 300 1000 700 1004 1080 990" stroke="#b09050" strokeWidth={6} fill="none" />
    {/* the distant Mughal host: banners and elephants on the horizon */}
    {Array.from({ length: 22 }, (_, i) => <g key={i} transform={`translate(${30 + i * 48} 980)`}><path d="M 0 0 v -60" stroke="#3a2a1a" strokeWidth={3} /><path d={`M 0 -60 l ${24 + Math.sin(t * 5 + i) * 6} 8 l -24 8 Z`} fill={i % 3 ? "#2a7a3a" : "#b81c22"} /></g>)}
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${80 + i * 150} 990 c 0 -40 60 -50 70 -10 v 10 Z`} fill="#6a6a70" />)}
    {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M ${(i * 89) % 1080} ${1100 + (i * 61) % 800} q 8 -16 16 0`} stroke="#9a7a40" strokeWidth={3} fill="none" />)}
    {dust > 0 && <g opacity={dust}>{Array.from({ length: 9 }, (_, i) => <circle key={i} cx={(i * 140 + t * 30) % 1200 - 60} cy={1000 + (i % 3) * 30} r={120 + (i % 3) * 40} fill="#e8d4a8" opacity={0.45} />)}</g>}
  </g>
);

// the royal tent: outside (red with a gold top and guy ropes) and inside (a carpet, cushions, hanging lamps)
export const Tent: React.FC<{ inside?: boolean; night?: number; t?: number }> = ({ inside, night = 0, t = 0 }) => inside ? (
  <g>
    <rect width={1080} height={1920} fill="#7a1a1e" />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${i * 135} 0 L ${540 + (i - 4) * 60} 600 L ${540 + (i - 4) * 160} 1300 L ${i * 135} 1300`} fill="none" stroke="#5a1014" strokeWidth={6} />)}
    <path d="M 0 0 L 540 560 L 1080 0" fill="#8a2024" opacity={0.6} />
    {/* the gold-embroidered panels */}
    {Array.from({ length: 5 }, (_, i) => <g key={i} transform={`translate(${108 + i * 216} 780)`}><path d="M -70 0 C -70 -120 70 -120 70 0 L 70 380 L -70 380 Z" fill="#9a2a2a" stroke={GOLD} strokeWidth={6} /><path d="M 0 60 c -30 30 -30 70 0 90 c 30 -20 30 -60 0 -90 Z" fill={GOLD} opacity={0.7} /></g>)}
    {/* the carpet */}
    <path d="M -100 1920 L 160 1250 L 920 1250 L 1180 1920 Z" fill="#8a1a1a" stroke={INK} strokeWidth={4} />
    <path d="M 20 1880 L 220 1300 L 860 1300 L 1060 1880 Z" fill="none" stroke="#2a3a6a" strokeWidth={30} />
    <path d="M 70 1840 L 250 1340 L 830 1340 L 1010 1840 Z" fill="none" stroke={GOLD} strokeWidth={6} />
    <ellipse cx={540} cy={1580} rx={180} ry={90} fill="#2a3a6a" stroke={GOLD} strokeWidth={6} />
    <ellipse cx={540} cy={1580} rx={80} ry={40} fill="#c84a3a" />
    {/* the hanging lamps */}
    {[260, 820].map((lx, i) => <g key={lx}><path d={`M ${lx} 300 V 520`} stroke={GOLD_D} strokeWidth={3} /><path d={`M ${lx - 30} 520 L ${lx + 30} 520 L ${lx + 16} 580 L ${lx - 16} 580 Z`} fill={GOLD} stroke={INK} strokeWidth={3} /><circle cx={lx} cy={560} r={60 + 6 * Math.sin(t * 6 + i)} fill="#ffd070" opacity={0.25} /></g>)}
    <rect width={1080} height={1920} fill="#0a0a20" opacity={night * 0.45} />
  </g>
) : (
  <g>
    <defs><linearGradient id="tnsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={night ? "#141a34" : "#a8c4dc"} /><stop offset="1" stopColor={night ? "#3a3048" : "#f0e4c8"} /></linearGradient></defs>
    <rect width={1080} height={1920} fill="url(#tnsky)" />
    {night > 0 && Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(i * 211) % 1080} cy={(i * 137) % 760} r={1.5 + (i % 3)} fill="#fff" opacity={0.7 * night} />)}
    <path d="M 0 1200 C 300 1180 700 1190 1080 1170 L 1080 1920 L 0 1920 Z" fill={night ? "#4a3e3a" : "#c8b07a"} />
    {/* smaller tents of the camp behind */}
    {[[120, 1150, 0.5], [900, 1140, 0.55], [700, 1160, 0.4], [320, 1170, 0.42]].map(([tx, ty, ts], i) => <g key={i} transform={`translate(${tx} ${ty}) scale(${ts})`}><path d="M -200 0 L -140 -200 L 140 -200 L 200 0 Z" fill={i % 2 ? "#e8dcc0" : "#c8a878"} stroke={INK} strokeWidth={6} /><path d="M -140 -200 L 0 -300 L 140 -200 Z" fill={i % 2 ? "#d8c8a8" : "#b8946a"} stroke={INK} strokeWidth={6} /></g>)}
    {/* Nader's tent */}
    <g transform="translate(540 1300)">
      {[-1, 1].map((d) => <path key={d} d={`M ${d * 300} -330 L ${d * 520} 40`} stroke="#6a5a40" strokeWidth={4} />)}
      <path d="M -330 0 L -300 -340 L 300 -340 L 330 0 Z" fill="#b01c22" stroke={INK} strokeWidth={6} />
      <path d="M -300 -340 L 0 -560 L 300 -340 Z" fill="#c82a2e" stroke={INK} strokeWidth={6} />
      <path d="M -300 -340 C -200 -300 -100 -300 0 -340 C 100 -300 200 -300 300 -340" stroke={GOLD} strokeWidth={14} fill="none" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${-280 + i * 51} -324 v 26`} stroke={GOLD} strokeWidth={6} strokeLinecap="round" />)}
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-250 + i * 100} -260 c -20 30 -20 70 0 90 c 20 -20 20 -60 0 -90 Z`} fill={GOLD} opacity={0.6} />)}
      <path d="M 0 -560 V -640" stroke={GOLD} strokeWidth={8} /><circle cx={0} cy={-650} r={16} fill={GOLD} stroke={INK} strokeWidth={3} />
      <path d="M 0 -640 l 60 14 l -60 14 Z" fill="#b01c22" stroke={INK} strokeWidth={2} />
      {/* the door flaps, open */}
      <path d="M -90 0 L -70 -240 L 70 -240 L 90 0 Z" fill={night ? "#ffcc70" : "#3a0e10"} stroke={INK} strokeWidth={5} />
      <path d="M -70 -240 C -110 -160 -130 -80 -150 0 L -90 0 Z M 70 -240 C 110 -160 130 -80 150 0 L 90 0 Z" fill="#9a1418" stroke={INK} strokeWidth={4} />
    </g>
    {night > 0 && <circle cx={540} cy={1180} r={200} fill="#ffcc70" opacity={0.12 + 0.03 * Math.sin(t * 6)} />}
  </g>
);

// the Diwan-i-Khas of the Red Fort: white marble cusped arches, inlay, a gold ceiling
export const Court: React.FC<{ t?: number; lamps?: number }> = ({ t = 0, lamps = 0 }) => {
  const arch = (cx: number, w: number, top: number, bot: number) => {
    const r = w / 2, c = r / 3;
    return `M ${cx - r} ${bot} L ${cx - r} ${top + r * 0.9} C ${cx - r} ${top + r * 0.5} ${cx - r + c} ${top + r * 0.5} ${cx - r + c} ${top + r * 0.3} C ${cx - r + c} ${top + r * 0.1} ${cx - c} ${top + r * 0.1} ${cx - c} ${top - r * 0.05} C ${cx - c * 0.5} ${top - r * 0.4} ${cx} ${top - r * 0.5} ${cx} ${top - r * 0.7} C ${cx} ${top - r * 0.5} ${cx + c * 0.5} ${top - r * 0.4} ${cx + c} ${top - r * 0.05} C ${cx + c} ${top + r * 0.1} ${cx + r - c} ${top + r * 0.1} ${cx + r - c} ${top + r * 0.3} C ${cx + r - c} ${top + r * 0.5} ${cx + r} ${top + r * 0.5} ${cx + r} ${top + r * 0.9} L ${cx + r} ${bot} Z`;
  };
  return (
    <g>
      <rect width={1080} height={1920} fill="#f2ece0" />
      {/* the gilded ceiling */}
      <rect width={1080} height={420} fill="#c8a040" />
      {Array.from({ length: 6 }, (_, i) => <g key={i} transform={`translate(${90 + i * 180} 200)`}><circle r={70} fill="#e8c86a" stroke={GOLD_D} strokeWidth={5} /><path d="M 0 -60 L 18 -18 L 60 0 L 18 18 L 0 60 L -18 18 L -60 0 L -18 -18 Z" fill="#b03a2a" opacity={0.7} /></g>)}
      <rect y={400} width={1080} height={30} fill={GOLD_D} />
      {/* the far garden through the arches */}
      <rect y={430} width={1080} height={900} fill="#b8d0e0" />
      <path d="M 0 1000 C 300 980 700 990 1080 970 L 1080 1330 L 0 1330 Z" fill="#7a9a5a" />
      {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${80 + i * 160} 990 v -120 c -30 -60 30 -80 30 -10 v 130`} fill="#4a7a3a" opacity={0.7} />)}
      {/* three cusped arches on marble piers */}
      <path d={`M 0 430 H 1080 V 1330 H 0 Z ${arch(200, 300, 640, 1330)} ${arch(540, 320, 620, 1330)} ${arch(880, 300, 640, 1330)}`} fill="#f6f2ea" fillRule="evenodd" stroke={INK} strokeWidth={5} />
      {[200, 540, 880].map((cx, i) => <path key={cx} d={arch(cx, i === 1 ? 320 : 300, i === 1 ? 620 : 640, 1330)} fill="none" stroke={GOLD} strokeWidth={8} />)}
      {/* pietra dura flowers on the piers */}
      {[30, 370, 710, 1050].map((px) => [760, 960, 1160].map((py) => <g key={`${px}${py}`} transform={`translate(${px} ${py})`}><path d="M 0 -40 c -20 20 -20 50 0 60 c 20 -10 20 -40 0 -60 Z" fill="#c84a5a" /><path d="M 0 20 v 30 M 0 34 c -14 -6 -20 -16 -18 -24 M 0 34 c 14 -6 20 -16 18 -24" stroke="#2a7a3a" strokeWidth={4} fill="none" /></g>))}
      {/* the floor */}
      <path d="M 0 1330 H 1080 V 1920 H 0 Z" fill="#e8e0d0" />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${540 + (i - 4) * 120} 1330 L ${540 + (i - 4) * 420} 1920`} stroke="#c8bca8" strokeWidth={3} />)}
      {[1420, 1560, 1740].map((y) => <path key={y} d={`M 0 ${y} H 1080`} stroke="#c8bca8" strokeWidth={3} />)}
      {/* the famous couplet over the middle arch: «اگر فردوس بر روی زمین است…» */}
      <text x={540} y={560} textAnchor="middle" fontSize={30} fill={GOLD_D} direction="rtl" fontFamily="serif">اگر فردوس بر روی زمین است، همین است و همین است و همین است</text>
      {lamps > 0 && [200, 540, 880].map((lx, i) => <g key={lx}><path d={`M ${lx} 430 V 560`} stroke={GOLD_D} strokeWidth={3} /><circle cx={lx} cy={580} r={18} fill="#ffd070" stroke={GOLD_D} strokeWidth={3} /><circle cx={lx} cy={580} r={60 + 5 * Math.sin(t * 6 + i)} fill="#ffd070" opacity={0.2 * lamps} /></g>)}
    </g>
  );
};

// the Lahori Gate of the Red Fort, Delhi
export const RedFort: React.FC<{ t?: number; smoke?: number; night?: number }> = ({ t = 0, smoke = 0, night = 0 }) => (
  <g>
    <defs><linearGradient id="rfsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={night ? "#1a1a34" : "#9ac0dc"} /><stop offset="1" stopColor={night ? "#4a3a48" : "#f4e8d0"} /></linearGradient></defs>
    <rect width={1080} height={1920} fill="url(#rfsky)" />
    {/* the long walls */}
    <path d="M 0 900 H 1080 V 1400 H 0 Z" fill="#b8503a" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 27 }, (_, i) => <path key={i} d={`M ${i * 40} 900 c 0 -26 30 -26 30 0`} fill="#b8503a" stroke={INK} strokeWidth={3} />)}
    {[0, 1, 2].map((r) => <path key={r} d={`M 0 ${1000 + r * 120} H 1080`} stroke="#9a3a28" strokeWidth={3} />)}
    {/* the gate: a tall block with a pointed arch, two octagonal towers with chhatris */}
    <path d="M 340 1400 V 760 H 740 V 1400 Z" fill="#c4583e" stroke={INK} strokeWidth={6} />
    <path d="M 440 1400 V 1060 C 440 960 540 920 540 900 C 540 920 640 960 640 1060 V 1400 Z" fill="#3a1a12" stroke={INK} strokeWidth={5} />
    <path d="M 420 1400 V 1050 C 420 940 540 890 540 868 C 540 890 660 940 660 1050 V 1400" fill="none" stroke="#f2ece0" strokeWidth={8} />
    {[380, 700].map((cx) => <g key={cx}><rect x={cx - 40} y={700} width={80} height={700} fill="#b8503a" stroke={INK} strokeWidth={5} /><path d={`M ${cx - 50} 700 H ${cx + 50} L ${cx + 40} 680 H ${cx - 40} Z`} fill="#f2ece0" stroke={INK} strokeWidth={3} />{[cx - 30, cx + 30].map((px) => <path key={px} d={`M ${px} 680 V 620`} stroke="#f2ece0" strokeWidth={6} />)}<path d={`M ${cx - 44} 624 C ${cx - 44} 560 ${cx + 44} 560 ${cx + 44} 624 Z`} fill="#f2ece0" stroke={INK} strokeWidth={4} /><path d={`M ${cx} 568 v -30`} stroke={GOLD} strokeWidth={5} /></g>)}
    {/* the row of small white chhatris over the gate */}
    {Array.from({ length: 7 }, (_, i) => <g key={i} transform={`translate(${420 + i * 40} 760)`}><path d="M -16 0 V -30 H 16 V 0" stroke="#f2ece0" strokeWidth={4} fill="none" /><path d="M -20 -30 C -20 -60 20 -60 20 -30 Z" fill="#f2ece0" stroke={INK} strokeWidth={2.5} /></g>)}
    <path d="M 0 1400 H 1080 V 1920 H 0 Z" fill={night ? "#4a3a32" : "#c8a878"} />
    {smoke > 0 && <g opacity={smoke}>{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${100 + i * 180} 900 C ${80 + i * 180} ${760 - t * 40} ${140 + i * 180} ${640 - t * 60} ${100 + i * 180} ${480 - t * 80}`} stroke="#3a3432" strokeWidth={60 + (i % 3) * 20} opacity={0.35} fill="none" strokeLinecap="round" />)}</g>}
    {night > 0 && <rect width={1080} height={1920} fill="#0a0a20" opacity={night * 0.3} />}
  </g>
);

export const TajMahal: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-320} y={-20} width={640} height={30} fill="#f2ece0" stroke={INK} strokeWidth={4} />
    {[-300, 300].map((mx) => <g key={mx}><path d={`M ${mx - 16} -20 L ${mx - 12} -380 H ${mx + 12} L ${mx + 16} -20 Z`} fill="#f6f2ea" stroke={INK} strokeWidth={4} />{[-120, -240, -340].map((by) => <rect key={by} x={mx - 20} y={by} width={40} height={10} fill="#f6f2ea" stroke={INK} strokeWidth={2.5} />)}<path d={`M ${mx - 18} -390 C ${mx - 18} -430 ${mx + 18} -430 ${mx + 18} -390 Z`} fill="#f6f2ea" stroke={INK} strokeWidth={3} /></g>)}
    <path d="M -200 -20 V -300 H 200 V -20 Z" fill="#f6f2ea" stroke={INK} strokeWidth={5} />
    <path d="M -60 -20 V -200 C -60 -250 0 -270 0 -280 C 0 -270 60 -250 60 -200 V -20 Z" fill="#d8d0c0" stroke={INK} strokeWidth={4} />
    {[-140, 140].map((ax) => <path key={ax} d={`M ${ax - 34} -60 V -170 C ${ax - 34} -200 ${ax} -210 ${ax} -216 C ${ax} -210 ${ax + 34} -200 ${ax + 34} -170 V -60 Z`} fill="#e0d8c8" stroke={INK} strokeWidth={3} />)}
    {/* the onion dome on its drum, the four chhatris */}
    <rect x={-110} y={-350} width={220} height={50} fill="#f6f2ea" stroke={INK} strokeWidth={4} />
    <path d="M -120 -350 C -170 -440 -100 -540 0 -580 C 100 -540 170 -440 120 -350 Z" fill="#f8f4ec" stroke={INK} strokeWidth={5} />
    <path d="M 0 -580 V -640" stroke={GOLD} strokeWidth={6} /><circle cx={0} cy={-614} r={8} fill={GOLD} />
    {[-160, 160].map((cx) => <g key={cx}><path d={`M ${cx - 30} -300 V -340 H ${cx + 30} V -300`} stroke="#f6f2ea" strokeWidth={6} fill="none" /><path d={`M ${cx - 36} -340 C ${cx - 36} -390 ${cx + 36} -390 ${cx + 36} -340 Z`} fill="#f8f4ec" stroke={INK} strokeWidth={3.5} /></g>)}
  </g>
);

export const JamaMasjid: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -300 0 V -220 H 300 V 0 Z" fill="#b8503a" stroke={INK} strokeWidth={5} />
    <path d="M -70 0 V -150 C -70 -200 0 -220 0 -230 C 0 -220 70 -200 70 -150 V 0 Z" fill="#f2ece0" stroke={INK} strokeWidth={4} />
    {[-170, 0, 170].map((dx, i) => <g key={dx}><rect x={dx - (i === 1 ? 90 : 60)} y={-260} width={i === 1 ? 180 : 120} height={40} fill="#b8503a" stroke={INK} strokeWidth={3} /><path d={`M ${dx - (i === 1 ? 100 : 66)} -260 C ${dx - (i === 1 ? 110 : 76)} -340 ${dx - 30} -${i === 1 ? 400 : 350} ${dx} -${i === 1 ? 410 : 360} C ${dx + 30} -${i === 1 ? 400 : 350} ${dx + (i === 1 ? 110 : 76)} -340 ${dx + (i === 1 ? 100 : 66)} -260 Z`} fill="#f6f2ea" stroke={INK} strokeWidth={4} />{[-1, 0, 1].map((k) => <path key={k} d={`M ${dx + k * (i === 1 ? 40 : 26)} -260 C ${dx + k * 30} -320 ${dx + k * 14} -360 ${dx} -${i === 1 ? 400 : 352}`} stroke="#2a2420" strokeWidth={4} fill="none" opacity={0.7} />)}<path d={`M ${dx} -${i === 1 ? 410 : 360} v -30`} stroke={GOLD} strokeWidth={5} /></g>)}
    {[-330, 330].map((mx) => <g key={mx}><path d={`M ${mx - 18} 0 L ${mx - 14} -480 H ${mx + 14} L ${mx + 18} 0 Z`} fill="#b8503a" stroke={INK} strokeWidth={4} />{[-120, -240, -360].map((by) => <path key={by} d={`M ${mx - 14} ${by} V ${by - 60} M ${mx + 14} ${by} V ${by - 60}`} stroke="#f2ece0" strokeWidth={4} />)}<path d={`M ${mx - 24} -480 C ${mx - 24} -530 ${mx + 24} -530 ${mx + 24} -480 Z`} fill="#f6f2ea" stroke={INK} strokeWidth={3} /></g>)}
  </g>
);

// the Tower of London (the White Tower) by the Thames
export const TowerLondon: React.FC<{ t?: number }> = ({ t = 0 }) => (
  <g>
    <defs><linearGradient id="tlsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a9aac" /><stop offset="1" stopColor="#dcdcd8" /></linearGradient></defs>
    <rect width={1080} height={1920} fill="url(#tlsky)" />
    {Array.from({ length: 4 }, (_, i) => <ellipse key={i} cx={(i * 300 + t * 20) % 1300 - 100} cy={300 + i * 90} rx={180} ry={40} fill="#f0f0ee" opacity={0.6} />)}
    {/* the outer curtain wall */}
    <path d="M 0 1120 H 1080 V 1400 H 0 Z" fill="#b8ae98" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 22 }, (_, i) => <rect key={i} x={i * 50} y={1094} width={30} height={30} fill="#b8ae98" stroke={INK} strokeWidth={3} />)}
    {/* the White Tower: square keep, four corner turrets with lead cupolas, round-headed windows */}
    <path d="M 290 1120 V 640 H 790 V 1120 Z" fill="#e8e2d4" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 10 }, (_, i) => <rect key={i} x={290 + i * 50} y={616} width={30} height={26} fill="#e8e2d4" stroke={INK} strokeWidth={3} />)}
    {[[290, 0], [790, 0], [290, 1], [790, 2]].map(([tx, k], i) => <g key={i}><rect x={tx - 40} y={k === 2 ? 560 : 580} width={80} height={k === 2 ? 560 : 540} fill="#e2dcce" stroke={INK} strokeWidth={5} />{k === 2 ? <path d={`M ${tx - 50} 560 C ${tx - 50} 480 ${tx + 50} 480 ${tx + 50} 560 Z`} fill="#6a7480" stroke={INK} strokeWidth={4} /> : <path d={`M ${tx - 48} 580 C ${tx - 60} 520 ${tx - 20} 480 ${tx} 470 C ${tx + 20} 480 ${tx + 60} 520 ${tx + 48} 580 Z`} fill="#6a7480" stroke={INK} strokeWidth={4} />}<path d={`M ${tx} ${k === 2 ? 480 : 470} v -40`} stroke="#3a3a3a" strokeWidth={4} /><path d={`M ${tx} ${k === 2 ? 446 : 436} l 20 -8 l -20 -8`} fill={GOLD} /></g>)}
    {[760, 900, 1020].map((wy) => [380, 460, 540, 620, 700].map((wx) => <path key={`${wx}${wy}`} d={`M ${wx - 14} ${wy + 40} V ${wy} C ${wx - 14} ${wy - 20} ${wx + 14} ${wy - 20} ${wx + 14} ${wy} V ${wy + 40} Z`} fill="#3a3430" />))}
    {/* the Union flag on the top */}
    <g transform="translate(540 560)"><path d="M 0 80 V -40" stroke="#3a3a3a" strokeWidth={5} /><rect x={0} y={-40} width={90} height={56} fill="#24408a" /><path d="M 0 -40 L 90 16 M 90 -40 L 0 16" stroke="#fff" strokeWidth={10} /><path d="M 0 -40 L 90 16 M 90 -40 L 0 16" stroke="#c81c34" strokeWidth={4} /><path d="M 45 -40 V 16 M 0 -12 H 90" stroke="#fff" strokeWidth={14} /><path d="M 45 -40 V 16 M 0 -12 H 90" stroke="#c81c34" strokeWidth={8} /></g>
    {/* the Thames */}
    <path d="M 0 1400 H 1080 V 1920 H 0 Z" fill="#6a7a84" />
    {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${((i * 140 + t * 30) % 1200) - 60} ${1460 + (i % 5) * 90} q 30 -10 60 0`} stroke="#9aaab4" strokeWidth={4} fill="none" />)}
  </g>
);

// the crown of Queen Elizabeth the Queen Mother (1937), with the Koh-i-Noor in the front cross
export const QueenCrown: React.FC<{ x: number; y: number; s?: number; glow?: number }> = ({ x, y, s = 1, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow > 0 && <circle cy={-160} r={260} fill="#fff" opacity={0.18 * glow} />}
    {/* the purple velvet cap and the ermine band */}
    <path d="M -170 -40 C -180 -220 180 -220 170 -40 Z" fill="#5a2a7a" stroke={INK} strokeWidth={5} />
    <path d="M -190 -40 C -190 -10 190 -10 190 -40 L 190 10 C 190 40 -190 40 -190 10 Z" fill="#f6f2ea" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${-170 + i * 31} -10 l 4 12 l 4 -12`} fill="#141414" />)}
    {/* the silver-gilt frame set with diamonds: arches, crosses pattée and fleurs-de-lis */}
    <path d="M -180 -40 C -180 -60 180 -60 180 -40 L 180 -80 C 180 -100 -180 -100 -180 -80 Z" fill="#e8ecf0" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 17 }, (_, i) => <circle key={i} cx={-160 + i * 20} cy={-66} r={6} fill="#fff" stroke="#9aa8b4" strokeWidth={1.5} />)}
    {[-120, 120].map((fx) => <path key={fx} d={`M ${fx} -96 C ${fx - 30} -130 ${fx - 10} -170 ${fx} -180 C ${fx + 10} -170 ${fx + 30} -130 ${fx} -96 Z`} fill="#e8ecf0" stroke={INK} strokeWidth={3} />)}
    {[-170, 170].map((ax) => <path key={ax} d={`M ${ax} -90 C ${ax * 0.9} -220 ${ax * 0.3} -300 0 -310`} stroke="#e8ecf0" strokeWidth={16} fill="none" />)}
    {[-170, 170].map((ax) => <path key={ax} d={`M ${ax} -90 C ${ax * 0.9} -220 ${ax * 0.3} -300 0 -310`} stroke={INK} strokeWidth={2} fill="none" strokeDasharray="2 14" />)}
    {/* the front cross pattée with the Koh-i-Noor */}
    <path d="M -50 -96 L -30 -200 L -70 -230 L -70 -280 L -30 -250 L -20 -300 L 20 -300 L 30 -250 L 70 -280 L 70 -230 L 30 -200 L 50 -96 Z" fill="#e8ecf0" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <KohINoor x={0} y={-200} s={0.44} recut glow={glow} />
    {/* the orb and the top cross */}
    <circle cy={-330} r={24} fill="#e8ecf0" stroke={INK} strokeWidth={4} />
    <path d="M -6 -354 V -400 M -22 -384 H 10" stroke="#e8ecf0" strokeWidth={12} strokeLinecap="round" /><path d="M -6 -354 V -400 M -22 -384 H 10" stroke={INK} strokeWidth={2} />
  </g>
);
