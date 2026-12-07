import React from "react";

// Donald Trump (US president, 2019) — cartoon caricature, upper body. Same 400x800 box as the other rigs.
// Likeness cues: voluminous blond hair swept forward and across from his left, broad face with full jowls,
// tanned orange-ish skin with paler rings round small squinting eyes, light brows, pursed lips;
// navy suit, white shirt, long bright-red tie, flag pin.
export type TrumpProps = { blink?: number; talk?: number; smile?: number; look?: number; height?: number };

const INK = "#1d1512";
const LINE = 6;
const SKIN = "#eba571";
const SHADE = "#cf8650";

export const Trump: React.FC<TrumpProps> = ({ blink = 0, talk = 0, smile = 0, look = 0, height = 800 }) => {
  const open = 13 * (1 - Math.min(1, Math.max(0, blink)));
  const m = Math.min(1, Math.max(0, talk));
  const px = look * 5;
  const Eye: React.FC<{ x: number }> = ({ x }) => (
    <g>
      {open > 2 ? (
        <>
          <ellipse cx={x} cy={263} rx={12} ry={open * 0.42} fill="#fbf6ee" stroke={INK} strokeWidth={3} />
          <circle cx={x + px} cy={263} r={Math.min(6.5, open * 0.5)} fill="#4a6a8a" />
          <circle cx={x + px} cy={263} r={Math.min(4, open * 0.35)} fill="#141414" />
          <circle cx={x + px + 2.5} cy={260} r={2} fill="#fff" />
          <path d={`M ${x - 16} ${261} Q ${x} ${262 - open * 0.9} ${x + 16} ${261}`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
        </>
      ) : (
        <path d={`M ${x - 17} 263 Q ${x} 268 ${x + 17} 263`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      )}
      {/* smile crinkles + under-eye line (he's in his sixties) */}
      <path d={`M ${x - 13} 278 Q ${x} 284 ${x + 13} 278`} fill="none" stroke={SHADE} strokeWidth={3} strokeLinecap="round" />
      {smile > 0.3 && <path d={`M ${x + (x < 200 ? -26 : 26)} 258 l ${x < 200 ? -8 : 8} -4 M ${x + (x < 200 ? -26 : 26)} 266 l ${x < 200 ? -9 : 9} 2`} stroke={SHADE} strokeWidth={3} strokeLinecap="round" />}
    </g>
  );
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      {/* body: dark suit */}
      <path d="M 200 405 C 320 405 352 490 356 600 L 360 800 L 40 800 L 44 600 C 48 490 80 405 200 405 Z" fill="#1c2540" stroke={INK} strokeWidth={LINE} />
      {/* shirt + tie */}
      <path d="M 162 404 L 200 520 L 238 404 Z" fill="#f7f5f0" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 190 420 L 210 420 L 218 640 L 200 662 L 182 640 Z" fill="#d4232b" stroke={INK} strokeWidth={3} />
      <path d="M 189 412 L 211 412 L 207 426 L 193 426 Z" fill="#b31c23" stroke={INK} strokeWidth={3} />
      {[440, 470, 500].map((y) => <path key={y} d={`M 190 ${y} l 20 -10`} stroke="#d4232b" strokeWidth={3} />)}
      {/* lapels */}
      <path d="M 158 404 L 196 540 L 150 470 L 122 430 Z" fill="#171d2c" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 242 404 L 204 540 L 250 470 L 278 430 Z" fill="#171d2c" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {/* small flag pin */}
      <rect x={262} y={478} width={20} height={13} fill="#fff" stroke={INK} strokeWidth={1.5} />
      <rect x={262} y={478} width={9} height={7} fill="#2c4a8a" />
      <path d="M 271 482 h 11 M 262 488 h 20" stroke="#b3261e" strokeWidth={2} />

      {/* neck */}
      <path d="M 170 360 L 170 408 L 230 408 L 230 360 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      {/* ears */}
      <ellipse cx={92} cy={272} rx={18} ry={30} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <ellipse cx={308} cy={272} rx={18} ry={30} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* head: long face, firm squared chin */}
      <path d="M 200 130 C 276 130 306 180 306 246 C 306 300 304 340 290 368 C 272 400 238 410 200 410 C 162 410 128 400 110 368 C 96 340 94 300 94 246 C 94 180 124 130 200 130 Z"
        fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 186 396 Q 200 402 214 396" stroke={SHADE} strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M 126 300 Q 134 336 156 352 M 274 300 Q 266 336 244 352" stroke={SHADE} strokeWidth={4} fill="none" strokeLinecap="round" />
      {/* hair: big blond swoop — swept forward and across from his left (viewer's right), the front wave
          hanging over the forehead on his right (viewer's left); short paler sides */}
      <path d="M 94 250 C 86 200 96 150 130 124 C 170 92 250 88 292 118 C 320 140 324 196 308 248 C 302 222 294 206 282 198 C 284 188 280 180 272 176 C 230 170 180 178 140 196 C 120 206 104 226 94 250 Z"
        fill="#e3bb5c" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 304 170 C 290 128 230 112 176 122 C 132 130 104 160 100 200 C 108 214 118 226 124 238 C 128 214 140 198 160 190 C 200 172 252 170 296 184 Z"
        fill="#f2d283" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 288 150 C 240 128 180 132 136 164 M 296 168 C 250 150 190 152 146 180 M 270 128 C 230 112 186 116 152 136" stroke="#c99c3f" strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M 100 200 C 102 220 112 232 124 238" stroke="#c99c3f" strokeWidth={4} fill="none" strokeLinecap="round" />
      {/* brows: dark grey, straight */}
      <path d={`M 138 ${244} Q 160 ${232} 188 ${224 - smile * 2}`} stroke="#d9b56a" strokeWidth={10} fill="none" strokeLinecap="round" />
      <path d={`M 262 ${244} Q 240 ${232} 212 ${224 - smile * 2}`} stroke="#d9b56a" strokeWidth={10} fill="none" strokeLinecap="round" />
      <ellipse cx={164} cy={264} rx={30} ry={20} fill="#f6d2b0" opacity={0.85} />
      <ellipse cx={236} cy={264} rx={30} ry={20} fill="#f6d2b0" opacity={0.85} />
      <Eye x={166} />
      <Eye x={234} />
      {/* nose: straight, long, narrow tip */}
      <path d="M 197 270 C 196 288 192 300 186 310 C 190 322 210 322 216 310" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 182 312 q 6 4 10 0 M 208 312 q 4 4 10 0" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
      {/* mouth: pursed when closed, a pushed-out "O" when talking */}
      {m > 0.05 ? (
        <g>
          <ellipse cx={200} cy={356} rx={24 - m * 6} ry={6 + m * 12} fill="#e08c78" stroke={INK} strokeWidth={4} />
          <ellipse cx={200} cy={357} rx={14 - m * 3} ry={2 + m * 8} fill="#5a1d17" />
        </g>
      ) : (
        <g>
          <path d="M 176 354 Q 200 344 224 354 Q 200 364 176 354 Z" fill="#e08c78" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 180 354 Q 200 352 220 354" stroke={INK} strokeWidth={3} fill="none" />
        </g>
      )}
      {/* jowls */}
      <path d="M 128 352 Q 136 384 160 396 M 272 352 Q 264 384 240 396" stroke={SHADE} strokeWidth={4} fill="none" strokeLinecap="round" />
      {smile > 0.3 && <path d="M 160 340 q -8 10 -4 22 M 240 340 q 8 10 4 22" stroke={SHADE} strokeWidth={3.5} fill="none" strokeLinecap="round" />}
    </svg>
  );
};
