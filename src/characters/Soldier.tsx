import React from "react";

// US soldiers, Operation Red Dawn (ad-Dawr, 13 Dec 2003). Cartoon, same 400x800 box and line style as Saddam.tsx.
// Period kit: 3-colour Desert Camouflage Uniform (DCU), PASGT kevlar helmet with desert cover and band, Interceptor
// vest still in woodland pattern (desert IBA came in 2004), M4 carbine, 4th Infantry Division "Ivy" patch.
// kind: "rifleman" (4th ID infantry), "operator" (Task Force 121: beard, ball cap or bump helmet, plate carrier),
//       "officer" (radio handset, binoculars, no rifle).
export type SoldierKind = "rifleman" | "operator" | "officer";
export type SoldierMood = "neutral" | "stern" | "smile" | "surprised";
export type SoldierProps = {
  kind?: SoldierKind;
  mood?: SoldierMood;
  skin?: "light" | "tan" | "brown" | "dark";
  nvgDown?: boolean; // night-vision monocular over the eye
  light?: boolean; // weapon light on (red beam)
  blink?: number;
  talk?: number;
  wave?: number; // raises the right arm (thumbs up / signal)
  look?: number;
  height?: number;
  style?: React.CSSProperties;
};

const INK = "#1d1512";
const LINE = 6;
const SKIN = {
  light: ["#efc9a6", "#d6a682"],
  tan: ["#d9a679", "#b9845a"],
  brown: ["#a8714a", "#87583a"],
  dark: ["#6e4630", "#553423"],
} as const;

// DCU: tan base, light-brown and dark-brown blotches
const DCU = { base: "#d8c39a", mid: "#b39468", dark: "#7d6447" };
// woodland Interceptor vest
const WOOD = { base: "#5e6a45", a: "#3f4a2c", b: "#7a6a48", c: "#24261d" };

const Camo: React.FC<{ id: string; colors: string[]; scale?: number }> = ({ id, colors, scale = 1 }) => (
  <pattern id={id} width={90 * scale} height={90 * scale} patternUnits="userSpaceOnUse">
    <rect width={90 * scale} height={90 * scale} fill={colors[0]} />
    <g transform={`scale(${scale})`}>
      <path d="M 6 10 C 20 0 40 8 34 22 C 28 34 10 30 6 10 Z" fill={colors[1]} />
      <path d="M 50 40 C 66 30 86 42 78 58 C 70 70 48 62 50 40 Z" fill={colors[2]} />
      <path d="M 14 60 C 24 52 40 58 36 70 C 30 82 12 76 14 60 Z" fill={colors[1]} />
      <path d="M 60 6 C 70 2 80 10 74 18 C 68 24 56 16 60 6 Z" fill={colors[2]} />
      {colors[3] && <path d="M 40 30 C 46 26 54 30 50 36 C 46 40 38 36 40 30 Z" fill={colors[3]} />}
    </g>
  </pattern>
);

export const Soldier: React.FC<SoldierProps> = ({
  kind = "rifleman",
  mood = "neutral",
  skin = "light",
  nvgDown = false,
  light = false,
  blink = 0,
  talk = 0,
  wave = 0,
  look = 0,
  height = 800,
  style,
}) => {
  const [sk, skShade] = SKIN[skin];
  const uid = `${kind}-${skin}`;
  const op = kind === "operator";
  const officer = kind === "officer";
  const eyeOpen = 11 * (1 - Math.min(1, Math.max(0, blink)));
  const px = look * 4;
  const m = Math.min(1, Math.max(0, talk));
  const brow = mood === "stern" ? 8 : mood === "surprised" ? -10 : mood === "smile" ? -3 : 0;
  const armAngle = wave * 150;

  const Eye: React.FC<{ x: number }> = ({ x }) =>
    eyeOpen > 2 ? (
      <g>
        <ellipse cx={x} cy={262} rx={13} ry={mood === "surprised" ? eyeOpen + 3 : eyeOpen} fill="#fbf6ee" stroke={INK} strokeWidth={4} />
        <circle cx={x + px} cy={263} r={6.5} fill="#2a1d15" />
        <circle cx={x + px + 2} cy={260} r={2} fill="#fff" />
      </g>
    ) : (
      <path d={`M ${x - 13} 263 Q ${x} 267 ${x + 13} 263`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
    );

  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible", ...style }}>
      <defs>
        <Camo id={`dcu-${uid}`} colors={[DCU.base, DCU.mid, DCU.dark]} scale={1.5} />
        <Camo id={`wood-${uid}`} colors={[WOOD.base, WOOD.a, WOOD.b, WOOD.c]} scale={0.8} />
        <Camo id={`hcov-${uid}`} colors={[DCU.base, DCU.mid, DCU.dark]} scale={1.0} />
        <linearGradient id={`beam-${uid}`} x1="0" x2="1">
          <stop offset="0" stopColor="#ff5a4e" stopOpacity={0.85} />
          <stop offset="1" stopColor="#ff5a4e" stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* ── legs: DCU trousers + tan desert boots */}
      <g>
        <path d="M 160 640 L 150 742 L 180 742 L 186 640 Z" fill={`url(#dcu-${uid})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M 214 640 L 220 742 L 250 742 L 240 640 Z" fill={`url(#dcu-${uid})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M 142 740 h 42 l 4 26 h -54 q 0 -18 8 -26 Z" fill="#a8875a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M 216 740 h 42 q 8 8 8 26 h -54 Z" fill="#a8875a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      </g>

      {/* ── left arm (viewer's right) */}
      <path d="M 298 450 Q 336 520 322 600" stroke={INK} strokeWidth={40} fill="none" strokeLinecap="round" />
      <path d="M 298 450 Q 336 520 322 600" stroke={`url(#dcu-${uid})`} strokeWidth={30} fill="none" strokeLinecap="round" />
      <circle cx={322} cy={608} r={14} fill={op ? "#3a3a32" : sk} stroke={INK} strokeWidth={4} />

      {/* ── body: DCU blouse */}
      <path d="M 200 392 C 296 392 318 480 314 566 C 310 640 268 668 200 668 C 132 668 90 640 86 566 C 82 480 104 392 200 392 Z"
        fill={`url(#dcu-${uid})`} stroke={INK} strokeWidth={LINE} />

      {/* ── vest */}
      {op ? (
        // Task Force 121: slick plate carrier, coyote, magazine pouches, no unit insignia
        <g>
          <path d="M 120 430 C 150 412 250 412 280 430 L 286 600 C 240 616 160 616 114 600 Z" fill="#7d6a4c" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          {[150, 186, 222].map((x) => (
            <rect key={x} x={x} y={500} width={30} height={46} rx={4} fill="#6b5a40" stroke={INK} strokeWidth={3.5} />
          ))}
          <rect x={258} y={452} width={18} height={40} rx={4} fill="#2b2b2b" stroke={INK} strokeWidth={3} />
          <path d="M 262 452 l 4 -16" stroke={INK} strokeWidth={4} strokeLinecap="round" />
        </g>
      ) : (
        // Interceptor OTV in woodland, with collar, front flap and pouches
        <g>
          <path d="M 116 428 C 150 404 250 404 284 428 L 292 604 C 244 622 156 622 108 604 Z" fill={`url(#wood-${uid})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M 150 412 Q 200 440 250 412 L 244 430 Q 200 456 156 430 Z" fill={WOOD.a} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 140 470 h 120 v 66 h -120 Z" fill="none" stroke={INK} strokeWidth={3} strokeDasharray="10 6" />
          {!officer && [146, 180].map((x) => <rect key={x} x={x} y={552} width={28} height={36} rx={4} fill={WOOD.a} stroke={INK} strokeWidth={3} />)}
          {officer && <rect x={226} y={468} width={34} height={58} rx={5} fill="#2d3026" stroke={INK} strokeWidth={3.5} />}
          {officer && <path d="M 243 468 v -24" stroke={INK} strokeWidth={4} />}
          {/* first-aid pouch + name tape */}
          <rect x={230} y={552} width={30} height={30} rx={4} fill={WOOD.a} stroke={INK} strokeWidth={3} />
          <path d="M 236 567 h 18 M 245 558 v 18" stroke="#c9b28a" strokeWidth={3} />
        </g>
      )}

      {/* ── shoulder patches: 4th ID ivy (left) */}
      {!op && (
        <g transform="translate(108 470)">
          <path d="M -14 -18 L 14 -18 L 14 14 L 0 22 L -14 14 Z" fill="#c9b28a" stroke={INK} strokeWidth={3} />
          {[[-5, -6], [5, -6], [0, 4]].map(([x, y], i) => (
            <path key={i} d={`M ${x} ${y - 6} C ${x + 6} ${y - 2} ${x + 4} ${y + 6} ${x} ${y + 6} C ${x - 4} ${y + 6} ${x - 6} ${y - 2} ${x} ${y - 6} Z`} fill="#3b4a2a" />
          ))}
        </g>
      )}

      {/* ── right arm (viewer's left) with the M4 */}
      <g transform={`rotate(${armAngle} 104 450)`}>
        <path d="M 104 450 Q 66 520 84 596" stroke={INK} strokeWidth={40} fill="none" strokeLinecap="round" />
        <path d="M 104 450 Q 66 520 84 596" stroke={`url(#dcu-${uid})`} strokeWidth={30} fill="none" strokeLinecap="round" />
        <circle cx={84} cy={604} r={14} fill={op ? "#3a3a32" : sk} stroke={INK} strokeWidth={4} />
        {officer && wave > 0.5 && <path d="M 84 590 v -22" stroke={INK} strokeWidth={6} strokeLinecap="round" />}
      </g>
      {!officer && wave < 0.2 && (
        <g>
          {/* M4 carbine held low across the body */}
          {light && <path d="M 344 548 L 640 470 L 660 600 Z" fill={`url(#beam-${uid})`} />}
          <g transform="rotate(-14 200 570)">
            <rect x={70} y={560} width={70} height={22} rx={6} fill="#262626" stroke={INK} strokeWidth={4} />
            <rect x={136} y={556} width={150} height={20} rx={3} fill="#2e2e2e" stroke={INK} strokeWidth={4} />
            <rect x={172} y={574} width={16} height={38} rx={3} fill="#2a2a2a" stroke={INK} strokeWidth={3.5} transform="rotate(8 180 590)" />
            <rect x={140} y={574} width={14} height={22} rx={3} fill="#2a2a2a" stroke={INK} strokeWidth={3} />
            <rect x={286} y={561} width={70} height={9} fill="#222" stroke={INK} strokeWidth={3} />
            <rect x={196} y={538} width={44} height={16} rx={3} fill="#1e1e1e" stroke={INK} strokeWidth={3} />
            <rect x={250} y={572} width={22} height={12} rx={3} fill="#1e1e1e" stroke={INK} strokeWidth={2.5} />
            {light && <circle cx={272} cy={578} r={4} fill="#ff6b5e" />}
          </g>
        </g>
      )}
      {officer && (
        // binoculars on the chest
        <g>
          <path d="M 170 420 Q 200 470 230 420" stroke={INK} strokeWidth={3} fill="none" />
          <rect x={172} y={470} width={22} height={34} rx={6} fill="#2a2a2a" stroke={INK} strokeWidth={3.5} />
          <rect x={198} y={470} width={22} height={34} rx={6} fill="#2a2a2a" stroke={INK} strokeWidth={3.5} />
        </g>
      )}

      {/* ── neck */}
      <path d="M 172 358 L 172 402 L 228 402 L 228 358 Z" fill={skShade} stroke={INK} strokeWidth={4} />

      {/* ── ears */}
      <ellipse cx={108} cy={272} rx={15} ry={24} fill={sk} stroke={INK} strokeWidth={5} />
      <ellipse cx={292} cy={272} rx={15} ry={24} fill={sk} stroke={INK} strokeWidth={5} />

      {/* ── head */}
      <path d="M 200 140 C 266 140 294 186 294 252 C 294 320 260 372 200 374 C 140 372 106 320 106 252 C 106 186 134 140 200 140 Z"
        fill={sk} stroke={INK} strokeWidth={LINE} />

      {/* operator: full beard, the Task Force look */}
      {op && (
        <path d="M 110 262 C 110 330 146 380 200 384 C 254 380 290 330 290 262 C 280 300 262 318 246 322 C 232 308 168 308 154 322 C 138 318 120 300 110 262 Z"
          fill="#4a3526" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      )}

      {/* ── brows */}
      <g stroke={op ? "#3a2a1e" : "#5a3d28"} strokeWidth={7} strokeLinecap="round">
        <path d={`M 146 ${238 - brow * 0.3} L 180 ${238 + brow}`} />
        <path d={`M 254 ${238 - brow * 0.3} L 220 ${238 + brow}`} />
      </g>

      <Eye x={164} />
      <Eye x={236} />

      {/* ── nose */}
      <path d="M 200 264 C 196 284 190 296 194 302 C 198 306 206 306 210 302" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />

      {/* ── mouth */}
      {m > 0.05 || mood === "surprised" ? (
        <ellipse cx={200} cy={334} rx={14} ry={mood === "surprised" ? 10 : 3 + m * 11} fill="#5a1d17" stroke={INK} strokeWidth={4} />
      ) : (
        <path d={mood === "smile" ? "M 176 326 Q 200 350 224 326" : mood === "stern" ? "M 182 336 Q 200 330 218 336" : "M 182 332 Q 200 338 218 332"}
          fill="none" stroke={op ? "#e8d8c8" : INK} strokeWidth={4.5} strokeLinecap="round" />
      )}
      {mood === "smile" && <path d="M 150 300 q 6 8 14 8 M 250 300 q -6 8 -14 8" stroke={skShade} strokeWidth={3} fill="none" />}

      {/* ── headgear */}
      {op ? (
        // bump helmet with NVG shroud
        <g>
          <path d="M 98 236 C 92 160 140 118 200 118 C 260 118 308 160 302 236 C 290 222 250 212 200 212 C 150 212 110 222 98 236 Z"
            fill="#6f6250" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 120 196 h 30 M 250 196 h 30" stroke="#4d4336" strokeWidth={8} strokeLinecap="round" />
          <rect x={186} y={186} width={28} height={20} rx={4} fill="#2a2a2a" stroke={INK} strokeWidth={3} />
          <rect x={268} y={150} width={18} height={30} rx={4} fill="#3a3a32" stroke={INK} strokeWidth={3} />
        </g>
      ) : (
        // PASGT "K-pot": deep skirt over the ears, desert cover, elastic band
        <g>
          <path d="M 86 262 C 80 168 130 112 200 112 C 270 112 320 168 314 262 C 314 270 304 270 300 260 C 292 238 280 226 270 224 L 130 224 C 120 226 108 238 100 260 C 96 270 86 270 86 262 Z"
            fill={`url(#hcov-${uid})`} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 96 214 Q 200 188 304 214" stroke="#5b4a33" strokeWidth={11} fill="none" />
          {/* cat-eye band reflectors */}
          <rect x={150} y={200} width={14} height={6} rx={2} fill="#f2e6a0" transform="rotate(-6 157 203)" />
          <rect x={236} y={200} width={14} height={6} rx={2} fill="#f2e6a0" transform="rotate(6 243 203)" />
          {/* NVG mount */}
          <rect x={184} y={192} width={32} height={22} rx={4} fill="#2a2a2a" stroke={INK} strokeWidth={3.5} />
          {officer && <path d="M 300 240 q 30 -40 10 -110" stroke={INK} strokeWidth={4} fill="none" />}
        </g>
      )}

      {/* ── night-vision monocular (PVS-14), up on the mount or down over the right eye */}
      {nvgDown ? (
        <g>
          <path d="M 200 208 L 180 236" stroke="#2a2a2a" strokeWidth={10} strokeLinecap="round" />
          <rect x={140} y={236} width={50} height={40} rx={10} fill="#2b2b2b" stroke={INK} strokeWidth={4} />
          <circle cx={165} cy={256} r={13} fill="#3fdc6a" stroke={INK} strokeWidth={3} />
          <circle cx={161} cy={252} r={4} fill="#c8ffd6" />
        </g>
      ) : (
        <g>
          <rect x={182} y={164} width={36} height={30} rx={8} fill="#2b2b2b" stroke={INK} strokeWidth={4} />
          <circle cx={200} cy={170} r={9} fill="#3a3a3a" stroke={INK} strokeWidth={3} />
        </g>
      )}

      {/* officer: radio handset to the ear */}
      {officer && (
        <g>
          <rect x={286} y={250} width={22} height={52} rx={8} fill="#2a2a2a" stroke={INK} strokeWidth={4} />
          <path d="M 296 302 q 10 60 -40 160" stroke={INK} strokeWidth={3} fill="none" strokeDasharray="6 4" />
        </g>
      )}
    </svg>
  );
};
