import React from "react";

const INK = "#1d1512";

// The White House, north facade (Pennsylvania Avenue side): a three-storey white sandstone block, central
// portico with four Ionic columns under a triangular pediment, ground-floor windows under alternating
// triangular and curved pediments, roof balustrade, US flag on the roof, lawn and fountain in front.
// viewBox 1000 x 600; t (seconds) waves the flag.
export const WhiteHouse: React.FC<{ w: number; t?: number; night?: boolean }> = ({ w, t = 0, night }) => {
  const WALL = night ? "#cfd6e4" : "#f6f4ee", SH = night ? "#a6afc2" : "#dedad0";
  const GLASS = night ? "#f3d27a" : "#3d4a5c";
  const win = (x: number, y: number, top: "tri" | "arc" | "flat", key: string) => (
    <g key={key}>
      <rect x={x} y={y} width={34} height={56} fill={GLASS} stroke={INK} strokeWidth={2.5} />
      <path d={`M ${x + 17} ${y} V ${y + 56} M ${x} ${y + 26} H ${x + 34}`} stroke={WALL} strokeWidth={2.5} />
      {top === "tri" && <path d={`M ${x - 6} ${y - 6} L ${x + 17} ${y - 22} L ${x + 40} ${y - 6} Z`} fill={WALL} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />}
      {top === "arc" && <path d={`M ${x - 6} ${y - 6} Q ${x + 17} ${y - 26} ${x + 40} ${y - 6} Z`} fill={WALL} stroke={INK} strokeWidth={2.5} />}
      {top === "flat" && <rect x={x - 5} y={y - 9} width={44} height={6} fill={SH} stroke={INK} strokeWidth={2} />}
      <rect x={x - 4} y={y + 56} width={42} height={5} fill={SH} stroke={INK} strokeWidth={2} />
    </g>
  );
  const wingXs = [70, 140, 210, 290, 650, 730, 800, 870];
  const wave = (k: number) => Math.sin(t * 4 + k) * 4;
  return (
    <svg viewBox="0 0 1000 600" width={w} height={(w * 600) / 1000} style={{ overflow: "visible" }}>
      {/* flag on the roof */}
      <path d="M 500 92 V 18" stroke="#888" strokeWidth={4} />
      <g>
        {Array.from({ length: 7 }, (_, i) => (
          <path key={i} d={`M 502 ${20 + i * 6} q 22 ${wave(i)} 44 0 q 22 ${-wave(i)} 44 0 v 6 q -22 ${wave(i)} -44 0 q -22 ${-wave(i)} -44 0 Z`} fill={i % 2 ? "#fff" : "#b3261e"} />
        ))}
        <rect x={502} y={20} width={38} height={24} fill="#2c4a8a" />
        <path d={`M 502 20 h 88 v 42 h -88 Z`} fill="none" stroke={INK} strokeWidth={2} />
      </g>
      {/* main block */}
      <rect x={40} y={150} width={920} height={330} fill={WALL} stroke={INK} strokeWidth={4} />
      {/* roof balustrade */}
      <rect x={30} y={128} width={940} height={24} fill={WALL} stroke={INK} strokeWidth={4} />
      {Array.from({ length: 46 }, (_, i) => <rect key={i} x={44 + i * 20} y={108} width={8} height={20} rx={3} fill={WALL} stroke={INK} strokeWidth={2} />)}
      <rect x={30} y={100} width={940} height={10} fill={WALL} stroke={INK} strokeWidth={3} />
      {/* string course between floors */}
      <rect x={40} y={300} width={920} height={10} fill={SH} stroke={INK} strokeWidth={2.5} />
      {/* upper-floor windows (flat heads), lower-floor windows (alternating pediments) */}
      {wingXs.map((x, i) => win(x, 200, "flat", `u${i}`))}
      {wingXs.map((x, i) => win(x, 360, i % 2 ? "arc" : "tri", `l${i}`))}
      {/* pilasters at the corners of the portico bay */}
      {[350, 632].map((x) => <rect key={x} x={x} y={150} width={18} height={330} fill={SH} stroke={INK} strokeWidth={2.5} />)}
      {/* portico: pediment, entablature, four columns */}
      <path d="M 360 150 L 500 60 L 640 150 Z" fill={WALL} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 384 142 L 500 76 L 616 142 Z" fill={SH} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
      <circle cx={500} cy={118} r={10} fill={night ? "#f3d27a" : "#e8e4da"} stroke={INK} strokeWidth={2} />
      <rect x={356} y={150} width={288} height={28} fill={WALL} stroke={INK} strokeWidth={3.5} />
      <rect x={380} y={178} width={240} height={302} fill={night ? "#5b6478" : "#c9c4b8"} stroke={INK} strokeWidth={3} />
      {/* door + lantern in the shade of the portico */}
      <path d="M 476 480 V 400 Q 500 380 524 400 V 480 Z" fill="#4c3a2a" stroke={INK} strokeWidth={3} />
      <path d="M 466 396 Q 500 362 534 396" fill="none" stroke={INK} strokeWidth={3} />
      <path d="M 500 178 V 250" stroke={INK} strokeWidth={2} />
      <rect x={490} y={250} width={20} height={30} rx={4} fill={night ? "#ffe39a" : "#e8d9a8"} stroke={INK} strokeWidth={2.5} />
      {win(408, 360, "arc", "pd1")}{win(558, 360, "arc", "pd2")}
      {win(408, 210, "flat", "pu1")}{win(558, 210, "flat", "pu2")}{win(483, 210, "flat", "pu3")}
      {[372, 452, 528, 608].map((x) => (
        <g key={x}>
          <rect x={x} y={186} width={20} height={286} fill={WALL} stroke={INK} strokeWidth={3} />
          <path d={`M ${x + 7} 192 V 466 M ${x + 13} 192 V 466`} stroke={SH} strokeWidth={2} />
          <path d={`M ${x - 8} 186 q 6 -12 12 0 h 20 q 6 -12 12 0`} fill={WALL} stroke={INK} strokeWidth={2.5} />
          <rect x={x - 6} y={470} width={32} height={10} fill={WALL} stroke={INK} strokeWidth={2.5} />
        </g>
      ))}
      {/* steps, lawn, fountain */}
      <rect x={340} y={480} width={320} height={14} fill={SH} stroke={INK} strokeWidth={3} />
      <path d="M 0 494 H 1000 V 600 H 0 Z" fill={night ? "#2f4a34" : "#6aa84f"} />
      <path d="M 300 494 L 700 494 L 760 600 L 240 600 Z" fill={night ? "#7c8494" : "#d8d2c2"} />
      {[90, 190, 810, 910].map((x) => <ellipse key={x} cx={x} cy={500} rx={46} ry={30} fill={night ? "#23382a" : "#3f7a32"} stroke={INK} strokeWidth={3} />)}
      <ellipse cx={500} cy={560} rx={80} ry={18} fill="#9cc3d8" stroke={INK} strokeWidth={3} />
      <path d={`M 500 556 q -6 ${-30 - Math.sin(t * 6) * 4} -24 -18 M 500 556 q 6 ${-30 - Math.cos(t * 6) * 4} 24 -18 M 500 556 V 520`} stroke="#d8eef8" strokeWidth={4} fill="none" strokeLinecap="round" />
    </svg>
  );
};

// ── US Army Humvee (M1114, desert tan), side view facing right; turret gunner optional. Wheels at y=0.
export const Humvee: React.FC<{ x: number; y: number; s?: number; t?: number; flip?: boolean; lights?: boolean; gun?: boolean }> = ({ x, y, s = 1, t = 0, flip, lights, gun = true }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {lights && <path d="M 210 -70 L 620 -150 L 620 20 Z" fill="#fff6c0" opacity={0.28} />}
    <ellipse cx={0} cy={4} rx={230} ry={14} fill="#000" opacity={0.25} />
    <path d="M -210 -40 L -210 -110 L -120 -118 L -80 -180 L 90 -180 L 120 -118 L 200 -110 L 216 -72 L 216 -40 Z" fill="#c8b07a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -70 -172 L -40 -122 L 40 -122 L 40 -172 Z M 52 -172 L 52 -122 L 108 -122 L 84 -172 Z" fill="#5a6a72" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -60 -118 V -50 M 46 -118 V -50" stroke={INK} strokeWidth={3} />
    <rect x={150} y={-106} width={60} height={34} fill="#b49a64" stroke={INK} strokeWidth={3} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${156 + i * 14} -102 V -76`} stroke={INK} strokeWidth={2.5} />)}
    <circle cx={206} cy={-92} r={6} fill={lights ? "#fff6c0" : "#ece6c8"} stroke={INK} strokeWidth={2} />
    <rect x={-200} y={-150} width={34} height={40} fill="#a8905c" stroke={INK} strokeWidth={3} />
    {gun && (
      <g>
        <path d="M -30 -180 L -24 -214 L 46 -214 L 52 -180 Z" fill="#b49a64" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <rect x={0} y={-232} width={150} height={10} fill="#2a2622" stroke={INK} strokeWidth={3} />
        <rect x={-10} y={-240} width={30} height={24} fill="#2a2622" stroke={INK} strokeWidth={3} />
      </g>
    )}
    <path d="M -180 -140 L -190 -230" stroke="#333" strokeWidth={4} />
    {[-140, 140].map((cx) => (
      <g key={cx} transform={`translate(${cx} -34)`}>
        <circle r={46} fill="#2a2622" stroke={INK} strokeWidth={5} />
        <circle r={22} fill="#7a6a4a" stroke={INK} strokeWidth={3} />
        <path d={`M ${Math.cos(t * 8) * 18} ${Math.sin(t * 8) * 18} L ${-Math.cos(t * 8) * 18} ${-Math.sin(t * 8) * 18}`} stroke={INK} strokeWidth={3} />
      </g>
    ))}
  </g>
);

// ── M1 Abrams tank (desert tan), side view facing right; turret rotates with `aim` (deg); `fire` 0..1 muzzle flash
export const Abrams: React.FC<{ x: number; y: number; s?: number; t?: number; flip?: boolean; aim?: number; fire?: number; color?: string }> = ({ x, y, s = 1, t = 0, flip, aim = 0, fire = 0, color = "#c2aa74" }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <ellipse cx={0} cy={6} rx={300} ry={16} fill="#000" opacity={0.25} />
    {/* tracks */}
    <path d="M -270 -20 Q -290 -60 -250 -74 L 250 -74 Q 290 -60 270 -20 Q 260 6 230 8 L -230 8 Q -260 6 -270 -20 Z" fill="#3a3630" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {Array.from({ length: 7 }, (_, i) => <g key={i} transform={`translate(${-200 + i * 66} -30)`}><circle r={26} fill="#5a544a" stroke={INK} strokeWidth={4} /><circle r={8} fill="#2a2622" /><path d={`M ${Math.cos(t * 6 + i) * 18} ${Math.sin(t * 6 + i) * 18} L ${-Math.cos(t * 6 + i) * 18} ${-Math.sin(t * 6 + i) * 18}`} stroke={INK} strokeWidth={3} /></g>)}
    {/* hull with side skirts */}
    <path d="M -290 -70 L -270 -120 L 230 -120 L 310 -96 L 290 -70 Z" fill={color} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${-250 + i * 64} -118 V -72`} stroke={INK} strokeWidth={2.5} opacity={0.5} />)}
    {/* turret: angular, long 120mm gun */}
    <g transform={`rotate(${-aim} 0 -140)`}>
      <path d="M -200 -120 L -180 -176 L 120 -184 L 190 -150 L 180 -120 Z" fill={color} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <rect x={180} y={-162} width={250} height={16} fill={color} stroke={INK} strokeWidth={5} />
      <rect x={300} y={-166} width={40} height={24} fill={color} stroke={INK} strokeWidth={4} />
      <rect x={-110} y={-204} width={70} height={26} rx={6} fill={color} stroke={INK} strokeWidth={4} />
      <rect x={-90} y={-230} width={16} height={30} fill="#2a2622" />
      <path d="M -150 -190 L -150 -260" stroke="#222" strokeWidth={3} />
      <rect x={-200} y={-170} width={60} height={40} fill="#a8905c" stroke={INK} strokeWidth={3} />
      {fire > 0 && (
        <g transform="translate(440 -154)" opacity={fire}>
          <path d="M 0 0 L 90 -50 L 70 -10 L 150 0 L 70 10 L 90 50 Z" fill="#ffd25a" stroke="#ff8a1a" strokeWidth={6} />
          <circle cx={30} cy={0} r={34} fill="#fff4b0" />
          <circle cx={-40} cy={-30} r={50 * (1.2 - fire)} fill="#cfc6b6" opacity={0.6} />
        </g>
      )}
    </g>
  </g>
);

// ── opposition "technical": white pickup with a heavy machine gun (DShK) in the bed, the revolution flag on a pole.
// Faces right, wheels at y=0. gunner: show a fighter's head and shoulders at the gun; fire 0..1 muzzle flash
export const Technical: React.FC<{ x: number; y: number; s?: number; t?: number; flip?: boolean; color?: string; flag?: "revolution" | "black" | "white" | "none"; gunner?: boolean; fire?: number; dust?: boolean }> = ({ x, y, s = 1, t = 0, flip, color = "#ece8dc", flag = "revolution", gunner = true, fire = 0, dust }) => {
  const wv = (k: number) => Math.sin(t * 6 + k) * 5;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {dust && Array.from({ length: 6 }, (_, i) => <circle key={i} cx={-220 - i * 50 - ((t * 200) % 50)} cy={-20 - i * 8} r={30 + i * 10} fill="#d8c8a0" opacity={0.35 - i * 0.05} />)}
      <ellipse cx={0} cy={4} rx={210} ry={12} fill="#000" opacity={0.25} />
      <path d="M -200 -30 L -200 -86 L -20 -86 L -20 -100 L 30 -100 L 60 -150 L 150 -150 L 180 -96 L 210 -90 L 214 -30 Z" fill={color} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 66 -142 L 46 -104 L 104 -104 L 104 -142 Z M 114 -142 L 114 -104 L 168 -104 L 150 -142 Z" fill="#5a6a78" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M -200 -86 H -24" stroke={INK} strokeWidth={4} />
      <rect x={196} y={-80} width={18} height={14} fill="#ffd27a" stroke={INK} strokeWidth={2} />
      <path d="M -40 -60 H 200" stroke="#000" strokeWidth={2} opacity={0.2} />
      {/* mud splash */}
      <path d="M -200 -40 Q -150 -60 -100 -40 M 120 -40 Q 160 -56 200 -40" stroke="#a08a60" strokeWidth={8} opacity={0.6} fill="none" />
      {/* DShK on a pedestal */}
      <path d="M -110 -86 L -110 -150" stroke="#2a2622" strokeWidth={10} />
      <g transform={`rotate(${-6 + Math.sin(t * 2) * 3} -110 -156)`}>
        <rect x={-150} y={-168} width={70} height={26} rx={4} fill="#2a2622" stroke={INK} strokeWidth={3} />
        <rect x={-80} y={-162} width={150} height={10} fill="#2a2622" stroke={INK} strokeWidth={2.5} />
        <rect x={40} y={-166} width={22} height={18} fill="#2a2622" />
        <path d="M -150 -168 L -170 -190 M -140 -168 L -150 -196" stroke="#2a2622" strokeWidth={6} />
        {fire > 0 && <g transform="translate(72 -157)" opacity={fire}><path d="M 0 0 L 40 -18 L 30 0 L 60 0 L 30 0 L 40 18 Z" fill="#ffd25a" stroke="#ff8a1a" strokeWidth={4} /><circle cx={12} r={12} fill="#fff4b0" /></g>}
      </g>
      {gunner && (
        <g>
          <path d="M -190 -86 C -190 -130 -130 -136 -126 -86 Z" fill="#6e6c50" stroke={INK} strokeWidth={4} />
          <circle cx={-160} cy={-152} r={22} fill="#c89870" stroke={INK} strokeWidth={4} />
          <path d="M -182 -158 C -182 -186 -138 -186 -138 -158 Z" fill="#111" stroke={INK} strokeWidth={3} />
          <path d="M -178 -146 Q -160 -126 -142 -146 L -142 -140 Q -160 -118 -178 -140 Z" fill="#1a1411" />
        </g>
      )}
      {flag !== "none" && (
        <g>
          <path d="M -196 -86 V -300" stroke="#555" strokeWidth={5} />
          {flag === "revolution" ? (
            <g>
              {["#1f8a3a", "#ffffff", "#111111"].map((c, i) => <path key={i} d={`M -194 ${-300 + i * 20} q 30 ${wv(i)} 60 0 q 30 ${-wv(i)} 60 0 v 20 q -30 ${wv(i)} -60 0 q -30 ${-wv(i)} -60 0 Z`} fill={c} />)}
              {[-164, -134, -104].map((cx) => <circle key={cx} cx={cx} cy={-270 + wv(1) * 0.3} r={5} fill="#d62b2b" />)}
              <path d="M -194 -300 h 120 v 60 h -120 Z" fill="none" stroke={INK} strokeWidth={2} />
            </g>
          ) : (
            <path d={`M -194 -300 q 30 ${wv(0)} 60 0 q 30 ${-wv(0)} 60 0 v 60 q -30 ${wv(0)} -60 0 q -30 ${-wv(0)} -60 0 Z`} fill={flag === "black" ? "#111" : "#f4f1ea"} stroke={INK} strokeWidth={2} />
          )}
        </g>
      )}
      {[-130, 140].map((cx) => (
        <g key={cx} transform={`translate(${cx} -28)`}>
          <circle r={38} fill="#2a2622" stroke={INK} strokeWidth={5} />
          <circle r={16} fill="#bbb" stroke={INK} strokeWidth={3} />
          <path d={`M ${Math.cos(t * 9) * 14} ${Math.sin(t * 9) * 14} L ${-Math.cos(t * 9) * 14} ${-Math.sin(t * 9) * 14}`} stroke={INK} strokeWidth={3} />
        </g>
      ))}
    </g>
  );
};

// ── a small fixed-wing attack drone (the "Shaheen" HTS used in 2024): white, twin tail, pusher propeller. Faces right.
export const Drone: React.FC<{ x: number; y: number; s?: number; t?: number; rot?: number; flip?: boolean }> = ({ x, y, s = 1, t = 0, rot = 0, flip }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`}>
    <path d="M -90 0 Q -80 -14 -40 -14 L 70 -10 Q 96 -6 100 0 Q 96 6 70 10 L -40 14 Q -80 14 -90 0 Z" fill="#e8e6e0" stroke={INK} strokeWidth={4} />
    <path d="M -10 -10 L -40 -80 L -20 -80 L 30 -10 Z" fill="#d8d6d0" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -70 -10 L -90 -46 L -76 -46 L -56 -10 Z" fill="#d8d6d0" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    <ellipse cx={-96} cy={0} rx={4} ry={22 * Math.abs(Math.sin(t * 40))} fill="#555" />
    <circle cx={88} cy={0} r={4} fill="#c22" />
  </g>
);

// ── US "Rewards for Justice" wanted poster for al-Julani (2017). children: the portrait rig. stamp: diagonal stamp text
export const WantedPoster: React.FC<{ x: number; y: number; s?: number; rot?: number; stamp?: number; stampText?: string; stampColor?: string; tear?: number; children: React.ReactNode }> = ({ x, y, s = 1, rot = 0, stamp = 0, stampText = "", stampColor = "#c4161c", tear = 0, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-330} y={-470} width={660} height={940} fill="#000" opacity={0.28} transform="translate(14 18)" />
    <rect x={-330} y={-470} width={660} height={940} fill="#f2ead6" stroke={INK} strokeWidth={6} />
    <rect x={-330} y={-470} width={660} height={120} fill="#1d2b4a" />
    <text x={0} y={-430} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={900} fontSize={34} fill="#f2ead6" letterSpacing={4}>REWARDS FOR JUSTICE</text>
    <text x={0} y={-376} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={900} fontSize={52} fill="#e8c23a" letterSpacing={3}>WANTED</text>
    <rect x={-210} y={-330} width={420} height={420} fill="#c9b48a" stroke={INK} strokeWidth={5} />
    <svg x={-210} y={-330} width={420} height={420} viewBox="-70 10 540 540" preserveAspectRatio="xMidYMin slice">{children}</svg>
    <text x={0} y={150} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={900} fontSize={40} fill={INK}>ABU MUHAMMAD AL-JAWLANI</text>
    <text x={0} y={200} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={700} fontSize={26} fill="#444">Leader, Hay'at Tahrir al-Sham</text>
    <text x={0} y={250} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={700} fontSize={30} fill={INK}>REWARD UP TO</text>
    <text x={0} y={350} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={900} fontSize={104} fill="#b3261e">$10,000,000</text>
    <path d="M -300 400 H 300" stroke={INK} strokeWidth={3} />
    <text x={0} y={440} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={700} fontSize={22} fill="#555">U.S. DEPARTMENT OF STATE</text>
    {stamp > 0 && (
      <g transform={`rotate(-18) scale(${1.6 - stamp * 0.6})`} opacity={stamp}>
        <rect x={-300} y={-80} width={600} height={140} rx={16} fill="none" stroke={stampColor} strokeWidth={12} />
        <text x={0} y={30} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={900} fontSize={96} fill={stampColor} letterSpacing={6}>{stampText}</text>
      </g>
    )}
    {tear > 0 && <path d={`M -330 ${-40 + tear * 30} L -200 ${-10} L -80 ${-60} L 40 ${0} L 160 ${-50} L 330 ${-20}`} stroke="#3a2a1a" strokeWidth={6} fill="none" opacity={tear} />}
  </g>
);

// ── the Citadel of Aleppo: a walled oval mound with the stone gate tower and the bridge. Base centre at (x,y).
export const AleppoCitadel: React.FC<{ x: number; y: number; s?: number; dusk?: boolean }> = ({ x, y, s = 1, dusk }) => {
  const st = dusk ? "#b89a76" : "#d8c09a", sh = dusk ? "#8a7258" : "#b8a07a";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -520 0 L -380 -260 L 380 -260 L 520 0 Z" fill={sh} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${-470 + i * 80} -10 L ${-360 + i * 62} -250`} stroke={INK} strokeWidth={2} opacity={0.35} />)}
      <rect x={-380} y={-360} width={760} height={100} fill={st} stroke={INK} strokeWidth={6} />
      {Array.from({ length: 19 }, (_, i) => <rect key={i} x={-380 + i * 40} y={-384} width={24} height={26} fill={st} stroke={INK} strokeWidth={3} />)}
      {[-300, -100, 100, 300].map((tx) => <rect key={tx} x={tx - 40} y={-420} width={80} height={160} fill={st} stroke={INK} strokeWidth={5} />)}
      {/* gate tower and the arched bridge going down to the right */}
      <rect x={300} y={-300} width={150} height={260} fill={st} stroke={INK} strokeWidth={6} />
      <path d="M 350 -40 V -120 Q 375 -150 400 -120 V -40 Z" fill="#3a2a1a" stroke={INK} strokeWidth={4} />
      {[330, 360, 390, 420].map((wx) => <rect key={wx} x={wx} y={-280} width={14} height={40} fill="#3a2a1a" />)}
      <path d="M 450 -120 L 760 40 L 760 70 L 450 -90 Z" fill={st} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {[520, 600, 680].map((bx) => <path key={bx} d={`M ${bx} ${-60 + (bx - 450) * 0.5} q 30 -40 60 0`} fill="none" stroke={INK} strokeWidth={4} />)}
      <path d="M -60 -420 V -460 M -60 -460 Q -50 -500 -40 -460" stroke={INK} strokeWidth={4} fill={st} />
    </g>
  );
};

// ── Umayyad Square, Damascus: the Damascene sword monument on its column. Base at (x,y).
export const SwordMonument: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#d8d2c4" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={240} ry={40} fill="#6aa84f" stroke={INK} strokeWidth={4} />
    <path d="M -90 -10 L -70 -120 L 70 -120 L 90 -10 Z" fill={c} stroke={INK} strokeWidth={5} />
    <rect x={-30} y={-560} width={60} height={440} fill={c} stroke={INK} strokeWidth={5} />
    <path d="M -50 -560 H 50 L 30 -600 H -30 Z" fill={c} stroke={INK} strokeWidth={4} />
    <path d="M -8 -600 L -8 -900 L 0 -940 L 8 -900 L 8 -600 Z" fill="#cfd8e0" stroke={INK} strokeWidth={4} />
    <path d="M -50 -620 H 50" stroke="#b8962e" strokeWidth={14} strokeLinecap="round" />
  </g>
);

// ── the Umayyad Mosque, Damascus: long prayer hall, the central dome, three minarets
export const UmayyadMosque: React.FC<{ x: number; y: number; s?: number; c?: string; dome?: string }> = ({ x, y, s = 1, c = "#e2d6bc", dome = "#7a8a7a" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-460} y={-200} width={920} height={200} fill={c} stroke={INK} strokeWidth={6} />
    {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M ${-420 + i * 80} 0 V -110 Q ${-400 + i * 80} -150 ${-380 + i * 80} -110 V 0`} fill="#6a5a44" stroke={INK} strokeWidth={4} />)}
    <rect x={-90} y={-300} width={180} height={100} fill={c} stroke={INK} strokeWidth={5} />
    <path d="M -100 -300 Q 0 -460 100 -300 Z" fill={dome} stroke={INK} strokeWidth={6} />
    <path d="M 0 -420 V -470" stroke={INK} strokeWidth={4} />
    {[[-420, 1], [420, 1.1], [180, 0.8]].map(([mx, ms], i) => (
      <g key={i} transform={`translate(${mx} -200) scale(${ms})`}>
        <rect x={-26} y={-340} width={52} height={340} fill={c} stroke={INK} strokeWidth={5} />
        <rect x={-38} y={-250} width={76} height={18} fill={c} stroke={INK} strokeWidth={4} />
        <rect x={-34} y={-360} width={68} height={22} fill={c} stroke={INK} strokeWidth={4} />
        <path d="M -24 -360 Q 0 -430 24 -360 Z" fill={dome} stroke={INK} strokeWidth={4} />
      </g>
    ))}
  </g>
);

// ── tracers / gunfire streaks across the frame (x0,y0)->(x1,y1)
export const Tracers: React.FC<{ t: number; x0: number; y0: number; x1: number; y1: number; n?: number; color?: string; o?: number }> = ({ t, x0, y0, x1, y1, n = 5, color = "#ffd25a", o = 1 }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, i) => {
    const k = (t * 2.2 + i / n) % 1;
    const xa = x0 + (x1 - x0) * k, ya = y0 + (y1 - y0) * k;
    const xb = x0 + (x1 - x0) * Math.min(1, k + 0.06), yb = y0 + (y1 - y0) * Math.min(1, k + 0.06);
    return <path key={i} d={`M ${xa} ${ya} L ${xb} ${yb}`} stroke={color} strokeWidth={6} strokeLinecap="round" />;
  })}</g>
);
