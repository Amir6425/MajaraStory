import React from "react";

// Props for V26 (Hosni Mubarak). Everything faces +x (nose / bonnet to the right) unless flipped by the caller.
const INK = "#1d1512";

// Tupolev Tu-16 "Badger" medium bomber (Egyptian AF; Mubarak flew and commanded Tu-16s). Side view, nose right.
export const Bomber: React.FC<{ x: number; y: number; s?: number; rot?: number; red?: boolean; gear?: number; t?: number }> = ({ x, y, s = 1, rot = 0, red, gear = 0, t = 0 }) => {
  const C = "#c8ccd0", D = "#9aa0a8";
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {/* far wing + engine */}
      <path d="M -40 -6 L -170 -60 L -130 -64 L 40 -14 Z" fill={D} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {/* fuselage: long, glazed nose, tail gunner */}
      <path d="M -330 -10 C -330 -30 -300 -38 -260 -38 L 250 -38 C 300 -38 330 -24 352 -6 C 330 8 300 16 250 16 L -260 16 C -300 16 -330 10 -330 -10 Z" fill={C} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 300 -34 C 330 -26 346 -16 352 -6 C 346 2 330 10 300 14 Z" fill="#9ac0d8" stroke={INK} strokeWidth={4} />
      {[310, 324, 338].map((xx) => <path key={xx} d={`M ${xx} -30 L ${xx} 10`} stroke={INK} strokeWidth={2} opacity={0.6} />)}
      <path d="M 220 -38 Q 240 -58 270 -40 Z" fill="#9ac0d8" stroke={INK} strokeWidth={4} />
      <path d="M -330 -10 L -350 -14 L -350 -4 Z" fill="#9ac0d8" stroke={INK} strokeWidth={3} />
      {/* swept fin + tailplane */}
      <path d="M -210 -38 L -300 -150 L -260 -150 L -150 -38 Z" fill={C} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M -250 -20 L -330 -50 L -300 -52 L -200 -24 Z" fill={D} stroke={INK} strokeWidth={3} />
      {/* near wing, swept, with the engine nacelle at the root */}
      <path d="M 40 0 L -160 90 L -110 94 L 120 6 Z" fill={C} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M -20 -16 L 150 -16 C 170 -16 180 -4 180 4 C 180 14 168 20 150 20 L -20 20 Z" fill={D} stroke={INK} strokeWidth={4} />
      <ellipse cx={180} cy={2} rx={8} ry={16} fill="#2a2a2a" />
      {/* windows line, roundel */}
      <g transform="translate(-200 -10)">{red ? <g><path d="M 0 -20 L 6 -6 L 21 -6 L 9 3 L 13 18 L 0 9 L -13 18 L -9 3 L -21 -6 L -6 -6 Z" fill="#c4161c" stroke="#fff" strokeWidth={2} /></g> : <g><circle r={20} fill="#ce1126" stroke={INK} strokeWidth={2} /><circle r={13} fill="#fff" /><circle r={6} fill="#111" /></g>}</g>
      {gear > 0 && (
        <g opacity={gear}>
          <path d="M 220 16 L 220 60 M 40 20 L 40 66 M -20 20 L -20 66" stroke="#3a3a3a" strokeWidth={8} />
          {[220, 40, -20].map((xx) => <circle key={xx} cx={xx} cy={70} r={16} fill="#1a1a1a" stroke={INK} strokeWidth={3} />)}
        </g>
      )}
      {/* exhaust shimmer */}
      <g opacity={0.5}>{[0, 1, 2].map((i) => <ellipse key={i} cx={-60 - i * 50 - ((t * 400) % 50)} cy={2} rx={30} ry={8} fill="#d8d8d8" opacity={0.4 - i * 0.12} />)}</g>
    </g>
  );
};

// Su-7 / MiG-21 style delta fighter, Egyptian roundel, small; nose right
export const Fighter: React.FC<{ x: number; y: number; s?: number; rot?: number; burner?: number; t?: number }> = ({ x, y, s = 1, rot = 0, burner = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {burner > 0 && <path d={`M -130 -2 L ${-200 - Math.sin(t * 60) * 12} 0 L -130 6 Z`} fill="#ffb040" opacity={0.9 * burner} />}
    <path d="M -20 0 L -90 50 L -60 52 L 30 6 Z" fill="#8a9080" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -130 -12 L 120 -12 L 170 0 L 120 10 L -130 10 Z" fill="#a8ac98" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M 60 -12 Q 80 -30 110 -12 Z" fill="#9ac0d8" stroke={INK} strokeWidth={3} />
    <path d="M -100 -12 L -140 -62 L -114 -62 L -60 -12 Z" fill="#a8ac98" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -10 0 L -60 40 L -40 42 L 20 4 Z" fill="#a8ac98" stroke={INK} strokeWidth={3} />
    <g transform="translate(-50 -2)"><circle r={9} fill="#ce1126" /><circle r={6} fill="#fff" /><circle r={3} fill="#111" /></g>
    <path d="M 0 10 L 10 26 L 30 26 L 24 10" fill="#5a5a4a" stroke={INK} strokeWidth={2} />
  </g>
);
// a falling bomb (rotates nose-down as it falls)
export const Bomb: React.FC<{ x: number; y: number; rot?: number; s?: number }> = ({ x, y, rot = 60, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -24 -8 L 18 -8 Q 32 0 18 8 L -24 8 Z" fill="#3a3a32" stroke={INK} strokeWidth={3} />
    <path d="M -24 -8 L -36 -16 L -36 16 L -24 8 Z" fill="#5a5a4a" stroke={INK} strokeWidth={2} />
  </g>
);

// armoured Mercedes S-class limousine (black), side view, nose right; holes: bullet hits [x,y] in car coords
export const Limo: React.FC<{ x: number; y: number; s?: number; t?: number; spin?: number; holes?: [number, number][]; crack?: number; pass?: React.ReactNode; brake?: number; flagL?: boolean }> = ({ x, y, s = 1, t = 0, spin, holes = [], crack = 0, pass, brake = 0, flagL = true }) => {
  const sp = spin ?? t * 600;
  const Wheel = ({ cx }: { cx: number }) => (
    <g transform={`translate(${cx} -44)`}>
      <circle r={46} fill="#141414" stroke={INK} strokeWidth={4} />
      <circle r={28} fill="#b8bcc4" stroke={INK} strokeWidth={3} />
      <g transform={`rotate(${sp})`}>{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M 0 0 L ${Math.cos(i * 1.047) * 24} ${Math.sin(i * 1.047) * 24}`} stroke="#7a7e86" strokeWidth={5} />)}</g>
      <circle r={8} fill="#5a5e66" />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={380} ry={16} fill="#000" opacity={0.3} />
      {/* body */}
      <path d="M -370 -60 C -372 -110 -350 -126 -300 -132 L -190 -140 L -120 -224 C -110 -236 -96 -240 -80 -240 L 130 -240 C 150 -240 162 -234 172 -222 L 240 -142 L 330 -132 C 366 -126 380 -110 378 -70 L 374 -40 L -366 -40 Z" fill="#14161c" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M -360 -120 C -200 -134 200 -134 370 -118" stroke="#5a6070" strokeWidth={4} fill="none" opacity={0.7} />
      <path d="M -300 -128 L 330 -126" stroke="#9aa0ac" strokeWidth={3} opacity={0.35} />
      {/* windows (green-tinted armoured glass) */}
      <path d="M -176 -144 L -112 -220 L -10 -220 L -10 -144 Z" fill="#3a5054" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 6 -144 L 6 -220 L 124 -220 C 136 -220 144 -214 152 -204 L 212 -144 Z" fill="#3a5054" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {/* passenger silhouette (in the back seat, the left window) */}
      {pass && <g clipPath="url(#limoWin)">{pass}</g>}
      <defs><clipPath id="limoWin"><path d="M -176 -144 L -112 -220 L -10 -220 L -10 -144 Z" /></clipPath></defs>
      <path d="M -150 -200 L -120 -214 M 40 -210 L 90 -214" stroke="#fff" strokeWidth={6} opacity={0.18} strokeLinecap="round" />
      {/* door seams, handles, chrome strip */}
      <path d="M -190 -140 L -190 -46 M -2 -224 L -2 -46 M 230 -140 L 230 -46" stroke="#05060a" strokeWidth={4} />
      {[-120, 90].map((hx) => <rect key={hx} x={hx} y={-124} width={34} height={8} rx={4} fill="#9aa0ac" />)}
      <path d="M -340 -76 L 360 -76" stroke="#8a909c" strokeWidth={5} />
      {/* lights, grille, star */}
      <path d="M 352 -110 L 378 -108 L 376 -88 L 350 -90 Z" fill="#fff6d0" stroke={INK} strokeWidth={3} />
      <rect x={370} y={-86} width={10} height={30} fill="#9aa0ac" stroke={INK} strokeWidth={2} />
      <path d="M -368 -104 L -352 -106 L -352 -86 L -370 -86 Z" fill={brake > 0 ? "#ff2a2a" : "#7a1a1a"} stroke={INK} strokeWidth={3} />
      {brake > 0 && <ellipse cx={-370} cy={-96} rx={30} ry={18} fill="#ff4a3a" opacity={0.35 * brake} />}
      {/* fender flags */}
      {flagL && (
        <g transform="translate(330 -132)">
          <path d="M 0 0 V -56" stroke="#c8c8c8" strokeWidth={4} />
          <path d={`M 0 -56 L ${-44 + Math.sin(t * 20) * 4} -52 L ${-44 + Math.sin(t * 20 + 1) * 4} -24 L 0 -28 Z`} fill="#fff" stroke={INK} strokeWidth={2} />
          <path d={`M 0 -56 L ${-44 + Math.sin(t * 20) * 4} -52 L ${-44 + Math.sin(t * 20) * 4} -43 L 0 -47 Z`} fill="#ce1126" />
          <path d={`M 0 -37 L ${-44 + Math.sin(t * 20 + 1) * 4} -33 L ${-44 + Math.sin(t * 20 + 1) * 4} -24 L 0 -28 Z`} fill="#111" />
        </g>
      )}
      <Wheel cx={240} /><Wheel cx={-230} />
      {/* bullet hits: dark pit + spider-web crack on the glass, scuffs on the body */}
      {holes.map(([hx, hy], i) => {
        const glass = hy < -144;
        return (
          <g key={i} transform={`translate(${hx} ${hy})`}>
            {glass ? (
              <g stroke="#e8f4f4" strokeWidth={2} opacity={0.9}>
                {Array.from({ length: 7 }, (_, k) => <path key={k} d={`M 0 0 L ${Math.cos(k * 0.9 + i) * (18 + crack * 22)} ${Math.sin(k * 0.9 + i) * (18 + crack * 22)}`} />)}
                <circle r={10 + crack * 6} fill="none" />
                <circle r={4} fill="#0a0a0a" />
              </g>
            ) : (
              <g><circle r={7} fill="#5a5e66" /><circle r={4} fill="#000" /></g>
            )}
          </g>
        );
      })}
    </g>
  );
};

// Egyptian Air Force Mi-8 style helicopter (Feb 2011: Mubarak flew to Sharm el-Sheikh). Nose right.
export const Heli: React.FC<{ x: number; y: number; s?: number; t?: number; rot?: number }> = ({ x, y, s = 1, t = 0, rot = 0 }) => {
  const r = Math.abs(Math.cos(t * 40));
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M -260 -40 L -420 -60 L -420 -40 L -260 -10 Z" fill="#6a7458" stroke={INK} strokeWidth={4} />
      <path d="M -420 -100 L -400 -40 L -380 -40 L -400 -100 Z" fill="#6a7458" stroke={INK} strokeWidth={3} />
      <g transform="translate(-410 -70)"><ellipse rx={10} ry={40 * r + 4} fill="#2a2a2a" opacity={0.6} /></g>
      <path d="M -260 -100 C -260 -150 -200 -160 -120 -160 L 150 -160 C 220 -160 270 -120 280 -60 C 284 -20 260 0 220 0 L -220 0 C -250 0 -260 -20 -260 -60 Z" fill="#7a8466" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 170 -150 C 230 -140 262 -110 272 -70 L 190 -70 Z" fill="#9ac0d8" stroke={INK} strokeWidth={4} />
      {[-120, -40, 40, 120].map((xx) => <circle key={xx} cx={xx} cy={-90} r={18} fill="#9ac0d8" stroke={INK} strokeWidth={3} />)}
      <path d="M -60 -160 L -40 -200 L 80 -200 L 100 -160 Z" fill="#6a7458" stroke={INK} strokeWidth={4} />
      <rect x={14} y={-220} width={12} height={22} fill="#3a3a3a" />
      <g transform="translate(20 -222)"><ellipse rx={380 * (0.35 + 0.65 * r)} ry={10} fill="#1a1a1a" opacity={0.75} /></g>
      <path d="M -180 0 L -190 30 M 160 0 L 170 30 M -220 30 H 200" stroke="#3a3a3a" strokeWidth={8} />
      <g transform="translate(-180 -60)"><circle r={18} fill="#ce1126" /><circle r={12} fill="#fff" /><circle r={6} fill="#111" /></g>
    </g>
  );
};

// pile of gold bars + dollar bundles
export const Gold: React.FC<{ x: number; y: number; s?: number; n?: number }> = ({ x, y, s = 1, n = 1 }) => {
  const bars: [number, number][] = [];
  const rows = Math.max(1, Math.round(5 * n));
  for (let r = 0; r < rows; r++) for (let i = 0; i < rows - r; i++) bars.push([(i - (rows - r - 1) / 2) * 120, -r * 44]);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {bars.map(([bx, by], i) => (
        <g key={i} transform={`translate(${bx} ${by})`}>
          <path d="M -56 0 L -44 -40 L 44 -40 L 56 0 Z" fill="#e8b830" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M -44 -40 L 44 -40 L 38 -30 L -38 -30 Z" fill="#fff2a8" opacity={0.7} />
        </g>
      ))}
    </g>
  );
};
export const Bill: React.FC<{ x: number; y: number; rot?: number; s?: number }> = ({ x, y, rot = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-70} y={-32} width={140} height={64} rx={4} fill="#8ab87a" stroke="#2a4a22" strokeWidth={3} />
    <rect x={-60} y={-24} width={120} height={48} rx={2} fill="none" stroke="#4a7a3a" strokeWidth={2} />
    <circle r={16} fill="#c8e0b8" stroke="#4a7a3a" strokeWidth={2} />
    <text x={0} y={7} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={20} fill="#2a4a22">$</text>
  </g>
);

// smartphone with a signal / Wi-Fi state
export const Phone: React.FC<{ x: number; y: number; s?: number; off?: number; rot?: number }> = ({ x, y, s = 1, off = 0, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-60} y={-110} width={120} height={220} rx={18} fill="#1a1a1e" stroke={INK} strokeWidth={4} />
    <rect x={-50} y={-94} width={100} height={180} rx={6} fill={off > 0.5 ? "#2a2a30" : "#3a78c8"} />
    {off <= 0.5 ? (
      <g fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round">
        <path d="M -30 -10 Q 0 -36 30 -10" /><path d="M -18 4 Q 0 -12 18 4" /><circle cx={0} cy={18} r={4} fill="#fff" />
      </g>
    ) : (
      <g>
        <g fill="none" stroke="#7a7a80" strokeWidth={6} strokeLinecap="round"><path d="M -30 -10 Q 0 -36 30 -10" /><path d="M -18 4 Q 0 -12 18 4" /></g>
        <path d="M -34 -30 L 34 30 M 34 -30 L -34 30" stroke="#e82a2a" strokeWidth={9} strokeLinecap="round" />
      </g>
    )}
  </g>
);

// a newspaper front page (Arabic-style masthead block, a headline and photo)
export const Paper: React.FC<{ x: number; y: number; s?: number; rot?: number; head: string; photo?: React.ReactNode }> = ({ x, y, s = 1, rot = 0, head, photo }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-250} y={-330} width={500} height={660} fill="#000" opacity={0.25} transform="translate(12 14)" />
    <rect x={-250} y={-330} width={500} height={660} fill="#f2eee2" stroke={INK} strokeWidth={5} />
    <rect x={-220} y={-300} width={440} height={70} fill="#1a1a1a" />
    <text x={0} y={-250} textAnchor="middle" fontFamily="IRANSansX, sans-serif" fontWeight={900} fontSize={44} fill="#f2eee2">الدستور</text>
    <text x={0} y={-160} textAnchor="middle" direction="rtl" fontFamily="IRANSansX, sans-serif" fontWeight={900} fontSize={40} fill="#c4161c">{head}</text>
    <rect x={-220} y={-120} width={240} height={200} fill="#c8c0b0" stroke={INK} strokeWidth={3} />
    {photo && <g transform="translate(-220 -120)">{photo}</g>}
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={40} y={-110 + i * 24} width={180} height={10} fill="#8a8478" />)}
    {Array.from({ length: 7 }, (_, i) => <rect key={i} x={-220} y={110 + i * 26} width={440} height={10} fill="#8a8478" />)}
  </g>
);

// gavel striking a block
export const Gavel: React.FC<{ x: number; y: number; s?: number; hit?: number }> = ({ x, y, s = 1, hit = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={30} rx={110} ry={26} fill="#5a3418" stroke={INK} strokeWidth={4} />
    <rect x={-100} y={4} width={200} height={26} fill="#7a4a24" stroke={INK} strokeWidth={4} />
    <g transform={`rotate(${-40 + hit * 40} 160 -20)`}>
      <rect x={-40} y={-80} width={180} height={22} rx={8} fill="#8a5a2a" stroke={INK} strokeWidth={4} transform="rotate(0)" />
      <rect x={-90} y={-120} width={70} height={110} rx={12} fill="#6a3a18" stroke={INK} strokeWidth={5} />
      <rect x={-96} y={-110} width={82} height={16} fill="#c9a030" />
      <rect x={-96} y={-40} width={82} height={16} fill="#c9a030" />
    </g>
  </g>
);

// cannon salute / honour guard rifle
export const Rifle: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -100 0 L 120 0 L 120 10 L -70 14 L -110 30 L -120 16 Z" fill="#5a3a1e" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    <path d="M 0 -4 L 170 -4" stroke="#2a2a2a" strokeWidth={7} />
  </g>
);
