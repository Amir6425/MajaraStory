import React from "react";

// L. Paul Bremer (US administrator in Iraq, 2003) — cartoon caricature, upper body for a podium shot.
// Draws in the same 400x800 box as the other rigs (feet line at the bottom); size it with `height`.
// Likeness cues: full head of silver-white hair with a side part swept to his left, long face with a firm chin,
// straight longish nose, dark-grey brows, thin lips that open in a wide grin; dark suit, white shirt, red tie.
export type BremerProps = { blink?: number; talk?: number; smile?: number; look?: number; height?: number };

const INK = "#1d1512";
const LINE = 6;
const SKIN = "#efc7a8";
const SHADE = "#d6a585";

export const Bremer: React.FC<BremerProps> = ({ blink = 0, talk = 0, smile = 0, look = 0, height = 800 }) => {
  const open = 13 * (1 - Math.min(1, Math.max(0, blink)));
  const m = Math.min(1, Math.max(0, talk));
  const px = look * 5;
  const Eye: React.FC<{ x: number }> = ({ x }) => (
    <g>
      {open > 2 ? (
        <>
          <ellipse cx={x} cy={262} rx={17} ry={open * 0.8} fill="#fbf6ee" stroke={INK} strokeWidth={3} />
          <circle cx={x + px} cy={263} r={Math.min(8, open * 0.7)} fill="#3b5a7a" />
          <circle cx={x + px} cy={263} r={Math.min(4, open * 0.35)} fill="#141414" />
          <circle cx={x + px + 2.5} cy={260} r={2} fill="#fff" />
          <path d={`M ${x - 18} ${262} Q ${x} ${262 - open * 1.1} ${x + 18} ${262}`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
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
      <path d="M 200 405 C 320 405 352 490 356 600 L 360 800 L 40 800 L 44 600 C 48 490 80 405 200 405 Z" fill="#1f2638" stroke={INK} strokeWidth={LINE} />
      {/* shirt + tie */}
      <path d="M 162 404 L 200 520 L 238 404 Z" fill="#f7f5f0" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 191 420 L 209 420 L 214 505 L 200 522 L 186 505 Z" fill="#a3242a" stroke={INK} strokeWidth={3} />
      <path d="M 189 412 L 211 412 L 207 426 L 193 426 Z" fill="#8a1d22" stroke={INK} strokeWidth={3} />
      {[440, 470, 500].map((y) => <path key={y} d={`M 190 ${y} l 20 -10`} stroke="#d4a14a" strokeWidth={3} />)}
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
      <ellipse cx={104} cy={268} rx={16} ry={28} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <ellipse cx={296} cy={268} rx={16} ry={28} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* head: long face, firm squared chin */}
      <path d="M 200 128 C 268 128 296 176 296 244 C 296 304 290 344 268 372 C 248 396 226 404 200 404 C 174 404 152 396 132 372 C 110 344 104 304 104 244 C 104 176 132 128 200 128 Z"
        fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 186 396 Q 200 402 214 396" stroke={SHADE} strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M 126 300 Q 134 336 156 352 M 274 300 Q 266 336 244 352" stroke={SHADE} strokeWidth={4} fill="none" strokeLinecap="round" />
      {/* hair: thick silver-white, side part on his right (viewer's left), swept across */}
      <path d="M 100 248 C 86 168 126 96 206 94 C 284 96 318 160 300 246 C 296 210 290 188 276 174 C 250 160 214 156 180 160 C 150 160 140 150 136 136 C 122 160 108 196 100 248 Z"
        fill="#e6e6e3" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 136 136 C 150 118 190 106 240 112" stroke="#b9bab8" strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M 150 152 C 190 132 240 128 284 150" stroke="#b9bab8" strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M 136 136 C 128 150 116 176 108 214" stroke="#9fa09e" strokeWidth={3.5} fill="none" strokeLinecap="round" />
      {/* brows: dark grey, straight */}
      <path d={`M 130 ${236 - smile * 4} Q 156 ${224 - smile * 4} 184 ${232 - smile * 2}`} stroke="#5a5652" strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d={`M 270 ${236 - smile * 4} Q 244 ${224 - smile * 4} 216 ${232 - smile * 2}`} stroke="#5a5652" strokeWidth={9} fill="none" strokeLinecap="round" />
      <Eye x={157} />
      <Eye x={243} />
      {/* nose: straight, long, narrow tip */}
      <path d="M 196 262 C 194 288 190 306 186 318 C 192 326 208 326 214 318" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 182 320 q 6 4 10 0 M 208 320 q 4 4 10 0" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
      {/* mouth: thin lips; a wide grin and open mouth when talking */}
      {m > 0.05 ? (
        <g>
          <path d={`M ${170 - smile * 8} 352 Q 200 ${360 + m * 26} ${230 + smile * 8} 352 Q 200 ${358 - smile * 6} ${170 - smile * 8} 352 Z`} fill="#5a1d17" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d={`M ${176 - smile * 6} 354 Q 200 ${357 - smile * 4} ${224 + smile * 6} 354 L ${222 + smile * 6} 360 Q 200 ${362} ${178 - smile * 6} 360 Z`} fill="#fff" />
        </g>
      ) : (
        <path d={`M ${174 - smile * 8} 352 Q 200 ${354 + smile * 16} ${226 + smile * 8} 352`} fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      )}
      {smile > 0.3 && <path d="M 160 340 q -8 10 -4 22 M 240 340 q 8 10 4 22" stroke={SHADE} strokeWidth={3.5} fill="none" strokeLinecap="round" />}
    </svg>
  );
};
