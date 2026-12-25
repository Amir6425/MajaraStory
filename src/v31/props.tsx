import React from "react";

// Props for V31 (Hafez al-Assad and Hama, 1982).
//   Noria      — one of Hama's great wooden water wheels on the Orontes, turning (t), with its stone aqueduct.
//   HamaCity   — the old city of Hama seen from across the Orontes: flat-roofed stone houses climbing to the citadel
//                hill, domes and minarets, the river and two norias in front. dmg 0..1 knocks the houses down and blackens
//                them, lit 0..1 lights the windows at night.
//   MiG        — a silver MiG-21 in Syrian markings (side view), burner glow.
//   Howitzer   — a towed artillery gun; fire 0..1 = muzzle flash and recoil.
//   Shell      — a shell in flight with its trail between two points (k 0..1 along the arc).
//   Blast      — an explosion: fire, smoke and debris (k 0..1).
//   Speaker    — a loudspeaker horn with sound rings (on 0..1).
//   Pole       — a wooden utility pole with power and phone wires; cut 0..1 drops the wires.
//   Book       — a hardback book standing up, the title on the cover.
//   Plinth     — a stone statue plinth.

const INK = "#1d1512";
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

export const Noria: React.FC<{ x: number; y: number; r: number; t: number; aq?: boolean }> = ({ x, y, r, t, aq = true }) => {
  const a = t * 18;
  return (
    <g>
      {aq && (
        <g>
          <path d={`M ${x} ${y - r * 0.92} L ${x + r * 2.6} ${y - r * 0.92} L ${x + r * 2.6} ${y + r * 0.4} L ${x + r * 2.25} ${y + r * 0.4} C ${x + r * 2.25} ${y - r * 0.1} ${x + r * 1.65} ${y - r * 0.1} ${x + r * 1.65} ${y + r * 0.4} L ${x + r * 1.35} ${y + r * 0.4} C ${x + r * 1.35} ${y - r * 0.1} ${x + r * 0.75} ${y - r * 0.1} ${x + r * 0.75} ${y + r * 0.4} L ${x + r * 0.5} ${y + r * 0.4} L ${x + r * 0.5} ${y - r * 0.78} L ${x} ${y - r * 0.78} Z`} fill="#c8b48a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${x + r * 0.5 + i * r * 0.36} ${y - r * 0.92} v ${r * 0.14}`} stroke={INK} strokeWidth={2} opacity={0.4} />)}
        </g>
      )}
      <rect x={x - r * 0.12} y={y - r * 0.2} width={r * 0.24} height={r * 1.2} fill="#a89070" stroke={INK} strokeWidth={4} />
      <g transform={`rotate(${a} ${x} ${y})`}>
        <circle cx={x} cy={y} r={r} fill="none" stroke="#5a3a22" strokeWidth={r * 0.07} />
        <circle cx={x} cy={y} r={r} fill="none" stroke={INK} strokeWidth={3} />
        <circle cx={x} cy={y} r={r * 0.86} fill="none" stroke="#6a4a2a" strokeWidth={r * 0.03} />
        {Array.from({ length: 16 }, (_, i) => {
          const q = (i / 16) * Math.PI * 2;
          return <g key={i}>
            <path d={`M ${x} ${y} L ${x + Math.cos(q) * r} ${y + Math.sin(q) * r}`} stroke="#6a4a2a" strokeWidth={r * 0.025} />
            <rect x={x + Math.cos(q) * r - r * 0.06} y={y + Math.sin(q) * r - r * 0.05} width={r * 0.12} height={r * 0.1} fill="#4a2e1a" stroke={INK} strokeWidth={1.5} transform={`rotate(${(q * 180) / Math.PI} ${x + Math.cos(q) * r} ${y + Math.sin(q) * r})`} />
          </g>;
        })}
        <circle cx={x} cy={y} r={r * 0.1} fill="#4a2e1a" stroke={INK} strokeWidth={3} />
      </g>
      {/* water spilling from the top into the aqueduct */}
      {aq && <path d={`M ${x + r * 0.15} ${y - r * 0.95} q ${r * 0.1} ${r * 0.1} ${r * 0.3} ${r * 0.08}`} stroke="#9ad0e8" strokeWidth={r * 0.05} fill="none" opacity={0.8} />}
    </g>
  );
};

// one stone house: a block with a flat roof, a few arched windows
const House: React.FC<{ x: number; y: number; w: number; h: number; c: string; seed: number; dmg: number; lit: number }> = ({ x, y, w, h, c, seed, dmg, lit }) => {
  const d = Math.min(1, Math.max(0, dmg * 1.6 - rnd(seed) * 0.6));
  const hh = h * (1 - d * 0.65);
  const nw = Math.max(1, Math.floor(w / 46));
  return (
    <g>
      <path d={d > 0.2 ? `M ${x} ${y} L ${x} ${y - hh} L ${x + w * 0.3} ${y - hh * (0.8 + rnd(seed + 3) * 0.2)} L ${x + w * 0.55} ${y - hh * 0.7} L ${x + w * 0.8} ${y - hh * 0.92} L ${x + w} ${y - hh * 0.8} L ${x + w} ${y} Z` : `M ${x} ${y} L ${x} ${y - hh} L ${x + w} ${y - hh} L ${x + w} ${y} Z`} fill={c} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      {d < 0.2 && <rect x={x - 3} y={y - hh - 6} width={w + 6} height={8} fill={c} stroke={INK} strokeWidth={2.5} />}
      {Array.from({ length: nw }, (_, i) => {
        const wx = x + (w / nw) * (i + 0.5) - 9, wy = y - hh * 0.62;
        if (wy < y - hh + 16) return null;
        return <path key={i} d={`M ${wx} ${wy + 26} L ${wx} ${wy + 8} Q ${wx + 9} ${wy - 2} ${wx + 18} ${wy + 8} L ${wx + 18} ${wy + 26} Z`} fill={lit > 0 && rnd(seed * 7 + i) > 0.35 ? `rgba(255,${200 - rnd(i) * 40},110,${lit})` : "#3a3028"} stroke={INK} strokeWidth={2} />;
      })}
      {d > 0.3 && <path d={`M ${x + w * 0.2} ${y - hh * 0.4} l ${w * 0.15} ${hh * 0.2} l ${w * 0.1} ${-hh * 0.15}`} stroke={INK} strokeWidth={2.5} fill="none" />}
      {d > 0.1 && <rect x={x} y={y - hh} width={w} height={hh} fill="#1a1410" opacity={d * 0.45} />}
    </g>
  );
};
const Dome: React.FC<{ x: number; y: number; r: number; c: string; dmg: number }> = ({ x, y, r, c, dmg }) => dmg > 0.85 ? null : (
  <g>
    <rect x={x - r * 1.1} y={y - r * 0.6} width={r * 2.2} height={r * 0.6} fill="#d8c8a4" stroke={INK} strokeWidth={3} />
    <path d={`M ${x - r} ${y - r * 0.6} C ${x - r} ${y - r * 1.9} ${x + r} ${y - r * 1.9} ${x + r} ${y - r * 0.6} Z`} fill={c} stroke={INK} strokeWidth={3.5} />
    <path d={`M ${x} ${y - r * 1.58} v ${-r * 0.4}`} stroke="#c8a848" strokeWidth={4} />
    <circle cx={x} cy={y - r * 2.02} r={r * 0.08} fill="#c8a848" />
  </g>
);
export const MinaretH: React.FC<{ x: number; y: number; h: number; c?: string; dmg?: number }> = ({ x, y, h, c = "#d8c8a4", dmg = 0 }) => {
  const hh = h * (dmg > 0.6 ? 0.45 : 1);
  return (
    <g>
      <rect x={x - h * 0.05} y={y - hh} width={h * 0.1} height={hh} fill={c} stroke={INK} strokeWidth={3} />
      {dmg <= 0.6 && <g>
        <rect x={x - h * 0.08} y={y - h * 0.72} width={h * 0.16} height={h * 0.05} fill={c} stroke={INK} strokeWidth={3} />
        <path d={`M ${x - h * 0.05} ${y - h} L ${x} ${y - h * 1.12} L ${x + h * 0.05} ${y - h} Z`} fill="#6a8a6a" stroke={INK} strokeWidth={3} />
        <rect x={x - h * 0.02} y={y - h * 0.9} width={h * 0.04} height={h * 0.07} rx={h * 0.02} fill="#3a3028" />
      </g>}
    </g>
  );
};

export const HamaCity: React.FC<{ y: number; t: number; dmg?: number; lit?: number; river?: boolean; norias?: boolean; tone?: string }> = ({ y, t, dmg = 0, lit = 0, river = true, norias = true, tone = "#d8c49c" }) => {
  const back = Array.from({ length: 16 }, (_, i) => ({ x: -40 + i * 74 + rnd(i) * 20, w: 70 + rnd(i + 1) * 40, h: 70 + rnd(i + 2) * 70 }));
  const mid = Array.from({ length: 13 }, (_, i) => ({ x: -60 + i * 92 + rnd(i + 20) * 24, w: 86 + rnd(i + 21) * 50, h: 110 + rnd(i + 22) * 90 }));
  return (
    <g>
      {/* citadel hill behind */}
      <path d={`M -100 ${y - 140} C 200 ${y - 230} 420 ${y - 260} 560 ${y - 250} C 720 ${y - 240} 900 ${y - 180} 1180 ${y - 150} L 1180 ${y} L -100 ${y} Z`} fill="#b8a27a" stroke={INK} strokeWidth={3} opacity={0.9} />
      {back.map((b, i) => <House key={`b${i}`} x={b.x} y={y - 150 - rnd(i + 5) * 60} w={b.w} h={b.h} c="#cbb68e" seed={i + 100} dmg={dmg} lit={lit * 0.8} />)}
      <Dome x={300} y={y - 190} r={52} c="#9aa88a" dmg={dmg} />
      <MinaretH x={380} y={y - 170} h={260} dmg={dmg} />
      <Dome x={760} y={y - 170} r={44} c="#b0a080" dmg={dmg} />
      <MinaretH x={700} y={y - 150} h={210} dmg={dmg} />
      {mid.map((b, i) => <House key={`m${i}`} x={b.x} y={y - 40 - rnd(i + 9) * 30} w={b.w} h={b.h} c={tone} seed={i + 200} dmg={dmg} lit={lit} />)}
      <Dome x={520} y={y - 60} r={60} c="#7a9a8a" dmg={dmg} />
      <MinaretH x={600} y={y - 40} h={300} dmg={dmg} />
      {river && <g>
        <rect x={-100} y={y} width={1280} height={140} fill="#5a8a9a" />
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${((i * 140 + t * 30) % 1300) - 120} ${y + 30 + (i % 4) * 26} h 70`} stroke="#bfe0ea" strokeWidth={4} opacity={0.6} strokeLinecap="round" />)}
      </g>}
      {norias && river && <g>
        <Noria x={170} y={y + 10} r={130} t={t} />
        <Noria x={840} y={y + 30} r={100} t={-t * 1.1} aq={false} />
      </g>}
    </g>
  );
};

export const MiG: React.FC<{ x: number; y: number; s?: number; rot?: number; burner?: number }> = ({ x, y, s = 1, rot = 0, burner = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {burner > 0 && <ellipse cx={-250} cy={0} rx={60 * burner + 20} ry={16} fill="#ffb040" opacity={0.85} />}
    <path d="M -230 -22 L 150 -22 C 200 -22 250 -10 290 0 C 250 10 200 22 150 22 L -230 22 Z" fill="#c8ccd0" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <ellipse cx={-232} cy={0} rx={10} ry={20} fill="#3a3a3a" stroke={INK} strokeWidth={3} />
    <path d="M 290 0 L 270 -6 L 270 6 Z" fill="#3a3a3a" />
    <path d="M 120 -22 C 140 -50 180 -50 200 -18 Z" fill="#7ab0d0" stroke={INK} strokeWidth={4} />
    <path d="M -60 10 L 60 10 L -140 80 L -170 80 Z" fill="#b0b4b8" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -150 -22 L -200 -22 L -250 -110 L -220 -110 Z" fill="#b0b4b8" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -190 6 L -240 6 L -270 40 L -240 40 Z" fill="#b0b4b8" stroke={INK} strokeWidth={3} />
    {/* Syrian roundel: green, white, black with the red ring */}
    <circle cx={-20} cy={-2} r={16} fill="#c41e2a" stroke={INK} strokeWidth={2} />
    <circle cx={-20} cy={-2} r={11} fill="#fff" />
    <circle cx={-20} cy={-2} r={6} fill="#1a7a3a" />
    <path d="M -225 -100 L -232 -60" stroke="#1a7a3a" strokeWidth={8} />
    <path d="M 40 -10 h 50" stroke={INK} strokeWidth={2} opacity={0.4} />
  </g>
);

export const Howitzer: React.FC<{ x: number; y: number; s?: number; fire?: number; flip?: boolean }> = ({ x, y, s = 1, fire = 0, flip }) => {
  const rc = fire > 0 ? -18 * Math.sin(Math.min(1, fire) * Math.PI) : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M -160 0 L -20 -40 L 20 -40 L 40 0 Z" fill="#4e5034" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <g transform={`rotate(-28 0 -50) translate(${rc} 0)`}>
        <rect x={-30} y={-66} width={290} height={22} rx={6} fill="#5a5c3c" stroke={INK} strokeWidth={4} />
        <rect x={250} y={-70} width={30} height={30} rx={4} fill="#3e402a" stroke={INK} strokeWidth={3} />
        {fire > 0 && fire < 0.6 && <g>
          <path d={`M 280 -55 L ${340 + fire * 120} -95 L ${330 + fire * 100} -55 L ${340 + fire * 120} -15 Z`} fill="#ffcc44" stroke="#ff7a20" strokeWidth={6} />
          <circle cx={300} cy={-55} r={30} fill="#fff4c0" opacity={0.9} />
        </g>}
      </g>
      <path d="M -40 -40 C -40 -80 40 -80 40 -40 Z" fill="#5a5c3c" stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={0} r={34} fill="#2a2a22" stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={0} r={12} fill="#6a6a5a" />
      {fire > 0 && <circle cx={240 * Math.cos(-0.49) + 30} cy={-50 - 240 * Math.sin(0.49) - fire * 120} r={30 + fire * 80} fill="#8a8478" opacity={0.6 * (1 - fire)} />}
    </g>
  );
};

export const Shell: React.FC<{ x0: number; y0: number; x1: number; y1: number; k: number; h?: number }> = ({ x0, y0, x1, y1, k, h = 400 }) => {
  if (k <= 0 || k >= 1) return null;
  const p = (u: number) => [x0 + (x1 - x0) * u, y0 + (y1 - y0) * u - Math.sin(u * Math.PI) * h];
  const pts = Array.from({ length: 12 }, (_, i) => p(Math.max(0, k - 0.18 + (i / 11) * 0.18)));
  const [x, y] = p(k);
  return (
    <g>
      <path d={`M ${pts.map((q) => q.join(" ")).join(" L ")}`} stroke="#fff6d8" strokeWidth={6} fill="none" opacity={0.6} strokeLinecap="round" />
      <circle cx={x} cy={y} r={8} fill="#ffcc44" stroke="#ff7a20" strokeWidth={3} />
    </g>
  );
};

export const Blast: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => {
  if (k <= 0 || k >= 1) return null;
  const f = Math.min(1, k * 4), fade = 1 - k;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {Array.from({ length: 5 }, (_, i) => <circle key={`s${i}`} cx={(rnd(i) - 0.5) * 120} cy={-60 - k * 260 - i * 30} r={60 + k * 120} fill="#4a423c" opacity={0.55 * fade} />)}
      <circle cx={0} cy={-30} r={110 * f} fill="#ff7a20" opacity={0.9 * fade} />
      <circle cx={0} cy={-30} r={70 * f} fill="#ffcc44" opacity={fade} />
      <circle cx={0} cy={-30} r={30 * f} fill="#fff4c0" opacity={fade} />
      {Array.from({ length: 8 }, (_, i) => {
        const q = (i / 8) * Math.PI * 2 - 1.2;
        return <rect key={i} x={Math.cos(q) * 180 * k} y={-30 + Math.sin(q) * 160 * k + k * k * 120} width={14} height={10} fill="#3a3028" transform={`rotate(${i * 40 + k * 300} ${Math.cos(q) * 180 * k} ${-30 + Math.sin(q) * 160 * k})`} opacity={fade} />;
      })}
    </g>
  );
};

export const Speaker: React.FC<{ x: number; y: number; s?: number; rot?: number; on?: number; t?: number }> = ({ x, y, s = 1, rot = 0, on = 0, t = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {on > 0 && [0, 1, 2].map((i) => { const k = (t * 1.6 + i / 3) % 1; return <path key={i} d={`M ${70 + k * 160} ${-50 - k * 70} Q ${110 + k * 200} 0 ${70 + k * 160} ${50 + k * 70}`} stroke="#ffe680" strokeWidth={8} fill="none" opacity={on * (1 - k)} strokeLinecap="round" />; })}
    <path d="M -20 -14 L 20 -14 L 70 -46 L 70 46 L 20 14 L -20 14 Z" fill="#d8d8d0" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <rect x={-34} y={-18} width={20} height={36} rx={4} fill="#8a8a82" stroke={INK} strokeWidth={3} />
  </g>
);

export const Pole: React.FC<{ x: number; y: number; h: number; cut?: number; span?: number }> = ({ x, y, h, cut = 0, span = 600 }) => (
  <g>
    <rect x={x - 8} y={y - h} width={16} height={h} fill="#6a4a2a" stroke={INK} strokeWidth={3} />
    <rect x={x - 60} y={y - h + 20} width={120} height={12} fill="#6a4a2a" stroke={INK} strokeWidth={3} />
    {[-50, -16, 16, 50].map((dx, i) => (
      <path key={i} d={cut > 0 ? `M ${x + dx} ${y - h + 20} Q ${x + dx + 30} ${y - h + 120 + cut * 400} ${x + dx + 40 + i * 8} ${y - h + 60 + cut * (420 + i * 30)}` : `M ${x + dx} ${y - h + 20} Q ${x + dx + span / 2} ${y - h + 90} ${x + dx + span} ${y - h + 20}`} stroke="#1a1410" strokeWidth={3} fill="none" />
    ))}
    {cut > 0 && cut < 0.4 && <circle cx={x + 40} cy={y - h + 40} r={30 * (1 - cut / 0.4)} fill="#ffe680" opacity={0.9} />}
  </g>
);

export const Book: React.FC<{ x: number; y: number; s?: number; title: string; sub?: string; c?: string }> = ({ x, y, s = 1, title, sub, c = "#a8141c" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-210} width={300} height={420} rx={8} fill={c} stroke={INK} strokeWidth={6} />
    <rect x={-150} y={-210} width={26} height={420} fill="#000" opacity={0.25} />
    <rect x={-110} y={-150} width={240} height={6} fill="#e8c840" />
    <rect x={-110} y={120} width={240} height={6} fill="#e8c840" />
    <text x={10} y={-40} textAnchor="middle" fontFamily="IRANSansX, sans-serif" fontWeight={900} fontSize={56} fill="#fff" direction="rtl">{title}</text>
    {sub && <text x={10} y={40} textAnchor="middle" fontFamily="sans-serif" fontWeight={700} fontSize={26} fill="#f4e6c8">{sub}</text>}
  </g>
);

export const Plinth: React.FC<{ x: number; y: number; w?: number; h?: number }> = ({ x, y, w = 340, h = 300 }) => (
  <g>
    <rect x={x - w / 2} y={y} width={w} height={h} fill="#d8cfbd" stroke={INK} strokeWidth={6} />
    <rect x={x - w / 2 - 30} y={y + h - 20} width={w + 60} height={40} fill="#b9af9c" stroke={INK} strokeWidth={6} />
    <rect x={x - w / 2 - 14} y={y - 16} width={w + 28} height={22} fill="#c9bfab" stroke={INK} strokeWidth={5} />
  </g>
);
