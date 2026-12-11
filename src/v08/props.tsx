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
