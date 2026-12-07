import React from "react";

// Delta Force operator, Barisha raid (26 Oct 2019). Same 400x800 box and line style as the other rigs.
// Kit: MultiCam uniform, ranger-green plate carrier with magazine pouches, tan Ops-Core style bump helmet with
// side rails, 4-tube (panoramic) night-vision goggles, olive electronic ear cups, black gloves, short suppressed
// rifle, many operators bearded.
export type DeltaProps = {
  skin?: "light" | "tan" | "brown" | "dark";
  beard?: boolean;
  nvgDown?: boolean;
  laser?: boolean; // green aiming laser (visible for the cartoon; the real ones are infrared)
  mood?: "neutral" | "stern" | "smile";
  blink?: number;
  talk?: number;
  wave?: number; // raises the right arm (hand signal)
  look?: number;
  height?: number;
  id?: string;
};

const INK = "#1d1512";
const LINE = 6;
const SKIN = { light: ["#efc9a6", "#d6a682"], tan: ["#d9a679", "#b9845a"], brown: ["#a8714a", "#87583a"], dark: ["#6e4630", "#553423"] } as const;
const MC = { base: "#b8a983", brown: "#8a7550", green: "#6f7a50", light: "#d9cca7", dark: "#4b3b2a" };
const PC = "#4f5a3e"; // ranger green
const HELM = "#a8976d";

export const Delta: React.FC<DeltaProps> = ({ skin = "light", beard = true, nvgDown = false, laser = false, mood = "stern", blink = 0, talk = 0, wave = 0, look = 0, height = 800, id = "d" }) => {
  const [sk, sh] = SKIN[skin];
  const open = 12 * (1 - Math.min(1, Math.max(0, blink)));
  const m = Math.min(1, Math.max(0, talk));
  const camo = `mc-${id}`;
  const brow = mood === "stern" ? 8 : mood === "smile" ? -4 : 0;
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <defs>
        <pattern id={camo} width={120} height={120} patternUnits="userSpaceOnUse">
          <rect width={120} height={120} fill={MC.base} />
          <path d="M 10 20 q 20 -14 40 0 q 10 18 -14 24 q -30 4 -26 -24 Z" fill={MC.brown} />
          <path d="M 70 10 q 26 2 30 22 q -10 16 -30 8 q -14 -14 0 -30 Z" fill={MC.green} />
          <path d="M 40 70 q 24 -6 36 10 q -6 22 -30 18 q -18 -10 -6 -28 Z" fill={MC.green} />
          <path d="M 86 76 q 20 0 24 18 q -14 14 -28 0 Z" fill={MC.light} />
          <path d="M 6 84 q 14 -4 20 8 q -8 14 -20 4 Z" fill={MC.brown} />
          <circle cx={60} cy={44} r={5} fill={MC.dark} /><circle cx={24} cy={56} r={4} fill={MC.dark} /><circle cx={104} cy={50} r={4} fill={MC.dark} />
        </pattern>
      </defs>

      {/* legs + boots */}
      <path d="M 170 640 L 162 752 M 230 640 L 238 752" stroke={`url(#${camo})`} strokeWidth={34} strokeLinecap="round" />
      <path d="M 170 640 L 162 752 M 230 640 L 238 752" stroke={INK} strokeWidth={3} fill="none" opacity={0.35} />
      <path d="M 136 752 h 46 q 6 18 -6 22 h -44 q -10 -10 4 -22 Z M 218 752 h 46 q 14 12 4 22 h -44 q -12 -4 -6 -22 Z" fill="#8a7550" stroke={INK} strokeWidth={4} />

      {/* left arm (viewer's right) holding the rifle's foregrip */}
      <path d="M 296 468 Q 318 530 270 586" stroke={`url(#${camo})`} strokeWidth={34} fill="none" strokeLinecap="round" />
      <path d="M 296 468 Q 318 530 270 586" stroke={INK} strokeWidth={3} fill="none" opacity={0.35} />

      {/* torso */}
      <path d="M 200 396 C 296 396 316 480 312 566 C 308 640 268 672 200 672 C 132 672 92 640 88 566 C 84 480 104 396 200 396 Z" fill={`url(#${camo})`} stroke={INK} strokeWidth={LINE} />
      {/* plate carrier */}
      <path d="M 128 430 L 272 430 L 280 610 L 120 610 Z" fill={PC} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 140 408 L 156 432 M 260 408 L 244 432" stroke={PC} strokeWidth={18} strokeLinecap="round" />
      {[0, 1, 2].map((i) => <rect key={i} x={136 + i * 44} y={540} width={38} height={60} rx={5} fill="#5b6748" stroke={INK} strokeWidth={4} />)}
      <rect x={150} y={470} width={100} height={46} rx={6} fill="#5b6748" stroke={INK} strokeWidth={4} />
      <rect x={232} y={446} width={30} height={18} rx={3} fill="#2b2f25" stroke={INK} strokeWidth={2} />
      <rect x={140} y={446} width={34} height={20} fill="#3a4030" stroke={INK} strokeWidth={2} />
      {/* rifle: short, black, long suppressor */}
      <g transform="rotate(-24 200 590)">
        <rect x={110} y={576} width={230} height={26} rx={5} fill="#1b1c1e" stroke={INK} strokeWidth={4} />
        <rect x={334} y={578} width={78} height={22} rx={6} fill="#26282b" stroke={INK} strokeWidth={4} />
        <rect x={70} y={570} width={56} height={38} rx={8} fill="#1b1c1e" stroke={INK} strokeWidth={4} />
        <rect x={176} y={600} width={24} height={46} rx={4} fill="#1b1c1e" stroke={INK} strokeWidth={4} transform="rotate(10 188 600)" />
        <rect x={200} y={556} width={60} height={18} rx={4} fill="#2e3033" stroke={INK} strokeWidth={3} />
        {laser && <path d="M 412 586 L 900 586" stroke="#59ff6a" strokeWidth={4} opacity={0.8} />}
      </g>
      <circle cx={268} cy={588} r={14} fill="#1f1f22" stroke={INK} strokeWidth={4} />

      {/* right arm (viewer's left): on the grip, or raised for a hand signal */}
      <g transform={`rotate(${wave * 150} 104 470)`}>
        <path d="M 104 470 Q 84 540 150 600" stroke={`url(#${camo})`} strokeWidth={34} fill="none" strokeLinecap="round" />
        <path d="M 104 470 Q 84 540 150 600" stroke={INK} strokeWidth={3} fill="none" opacity={0.35} />
        <circle cx={152} cy={602} r={15} fill="#1f1f22" stroke={INK} strokeWidth={4} />
      </g>

      {/* neck + head */}
      <path d="M 172 362 L 172 404 L 228 404 L 228 362 Z" fill={sh} stroke={INK} strokeWidth={4} />
      <path d="M 200 140 C 266 140 296 186 296 250 C 296 320 270 384 200 388 C 130 384 104 320 104 250 C 104 186 134 140 200 140 Z" fill={sk} stroke={INK} strokeWidth={LINE} />
      {/* beard */}
      {beard && (
        <path d="M 108 270 C 112 330 140 392 200 396 C 260 392 288 330 292 270 C 282 316 262 338 240 344 C 226 336 212 334 200 336 C 188 334 174 336 160 344 C 138 338 118 316 108 270 Z" fill="#4a3424" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      )}
      {beard && <path d="M 172 346 C 186 338 214 338 228 346 C 216 352 184 352 172 346 Z" fill="#3a281c" stroke={INK} strokeWidth={3} />}
      {/* brows + eyes */}
      <path d={`M 136 ${250 - brow * 0.3} Q 158 ${238} 184 ${246 + brow}`} stroke="#3a281c" strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d={`M 264 ${250 - brow * 0.3} Q 242 ${238} 216 ${246 + brow}`} stroke="#3a281c" strokeWidth={9} fill="none" strokeLinecap="round" />
      {!nvgDown && [160, 240].map((x) => open > 2 ? (
        <g key={x}><ellipse cx={x} cy={270} rx={15} ry={open * 0.7} fill="#fbf6ee" stroke={INK} strokeWidth={3} /><circle cx={x + look * 4} cy={271} r={Math.min(6.5, open * 0.55)} fill="#2a1d14" /></g>
      ) : <path key={x} d={`M ${x - 14} 271 Q ${x} 275 ${x + 14} 271`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />)}
      {/* nose */}
      <path d="M 198 274 C 196 292 192 304 188 312 C 194 320 206 320 212 312" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      {/* mouth */}
      {m > 0.05 ? <ellipse cx={200} cy={360 + m * 3} rx={14} ry={3 + m * 10} fill="#4a1914" stroke={INK} strokeWidth={3.5} />
        : <path d={mood === "smile" ? "M 182 356 Q 200 368 218 356" : "M 184 360 Q 200 358 216 360"} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />}

      {/* helmet: tan bump helmet, side rails, ear cups */}
      <path d="M 96 250 C 84 150 136 104 200 102 C 264 104 316 150 304 250 C 300 222 290 206 276 200 L 124 200 C 110 206 100 222 96 250 Z" fill={HELM} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 110 214 L 150 196 M 290 214 L 250 196" stroke="#8a7a54" strokeWidth={8} strokeLinecap="round" />
      <rect x={168} y={176} width={64} height={22} rx={5} fill="#2b2b2b" stroke={INK} strokeWidth={3} />
      <rect x={78} y={248} width={40} height={62} rx={14} fill="#55603f" stroke={INK} strokeWidth={4} />
      <rect x={282} y={248} width={40} height={62} rx={14} fill="#55603f" stroke={INK} strokeWidth={4} />
      <path d="M 98 250 Q 200 196 302 250" stroke="#3e4630" strokeWidth={6} fill="none" opacity={0.6} />
      {/* 4-tube night vision: flipped up on the mount, or down over the eyes */}
      {nvgDown ? (
        <g>
          <rect x={132} y={246} width={136} height={34} rx={8} fill="#1b1c1e" stroke={INK} strokeWidth={4} />
          {[146, 178, 222, 254].map((x, i) => (
            <g key={i}><rect x={x - 14} y={252 - (i === 0 || i === 3 ? 0 : 4)} width={28} height={40} rx={9} fill="#26282b" stroke={INK} strokeWidth={3} />
              <circle cx={x} cy={290} r={10} fill="#3a7a3a" stroke={INK} strokeWidth={3} /><circle cx={x - 3} cy={287} r={3} fill="#bfffbf" /></g>
          ))}
        </g>
      ) : (
        <g>
          <rect x={140} y={118} width={120} height={34} rx={8} fill="#1b1c1e" stroke={INK} strokeWidth={4} />
          {[154, 184, 216, 246].map((x, i) => <rect key={i} x={x - 13} y={96} width={26} height={30} rx={8} fill="#26282b" stroke={INK} strokeWidth={3} />)}
          <rect x={184} y={150} width={32} height={30} fill="#2b2b2b" stroke={INK} strokeWidth={3} />
        </g>
      )}
    </svg>
  );
};
