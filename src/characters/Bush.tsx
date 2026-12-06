import React from "react";

// George W. Bush (US president, 2003) — cartoon caricature, upper body. Same 400x800 box as the other rigs.
// Likeness cues: short grey-brown hair parted on his left, small close-set squinting eyes, big ears,
// arched brows, thin lips in a one-sided smirk; dark suit, white shirt, blue tie, flag pin.
export type BushProps = { blink?: number; talk?: number; smile?: number; look?: number; height?: number };

const INK = "#1d1512";
const LINE = 6;
const SKIN = "#f0c3a2";
const SHADE = "#d6a585";

export const Bush: React.FC<BushProps> = ({ blink = 0, talk = 0, smile = 0, look = 0, height = 800 }) => {
  const open = 13 * (1 - Math.min(1, Math.max(0, blink)));
  const m = Math.min(1, Math.max(0, talk));
  const px = look * 5;
  const Eye: React.FC<{ x: number }> = ({ x }) => (
    <g>
      {open > 2 ? (
        <>
          <ellipse cx={x} cy={262} rx={14} ry={open * 0.55} fill="#fbf6ee" stroke={INK} strokeWidth={3} />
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
      <path d="M 200 405 C 320 405 352 490 356 600 L 360 800 L 40 800 L 44 600 C 48 490 80 405 200 405 Z" fill="#1f2638" stroke={INK} strokeWidth={LINE} />
      {/* shirt + tie */}
      <path d="M 162 404 L 200 520 L 238 404 Z" fill="#f7f5f0" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 191 420 L 209 420 L 214 505 L 200 522 L 186 505 Z" fill="#2a5aa8" stroke={INK} strokeWidth={3} />
      <path d="M 189 412 L 211 412 L 207 426 L 193 426 Z" fill="#1f4688" stroke={INK} strokeWidth={3} />
      {[440, 470, 500].map((y) => <path key={y} d={`M 190 ${y} l 20 -10`} stroke="#9fc0ee" strokeWidth={3} />)}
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
      <ellipse cx={100} cy={272} rx={22} ry={36} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <ellipse cx={300} cy={272} rx={22} ry={36} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* head: long face, firm squared chin */}
      <path d="M 200 128 C 268 128 296 176 296 244 C 296 304 290 344 268 372 C 248 396 226 404 200 404 C 174 404 152 396 132 372 C 110 344 104 304 104 244 C 104 176 132 128 200 128 Z"
        fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 186 396 Q 200 402 214 396" stroke={SHADE} strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M 126 300 Q 134 336 156 352 M 274 300 Q 266 336 244 352" stroke={SHADE} strokeWidth={4} fill="none" strokeLinecap="round" />
      {/* hair: short, grey-brown, parted on his left (viewer's right), brushed across */}
      <path d="M 104 236 C 96 166 134 112 204 110 C 270 112 306 160 298 236 C 292 200 282 180 266 170 C 262 160 256 152 250 148 C 220 150 186 152 160 162 C 140 170 116 196 104 236 Z"
        fill="#6e6157" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 250 148 C 236 132 200 124 150 136" stroke="#b9ada0" strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M 244 160 C 210 150 170 156 130 180" stroke="#b9ada0" strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M 106 226 q 0 -20 6 -34 M 296 226 q 0 -20 -6 -34" stroke="#c9c2ba" strokeWidth={5} fill="none" strokeLinecap="round" />
      {/* brows: dark grey, straight */}
      <path d={`M 138 ${244} Q 160 ${232} 188 ${224 - smile * 2}`} stroke="#6e6258" strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d={`M 262 ${244} Q 240 ${232} 212 ${224 - smile * 2}`} stroke="#6e6258" strokeWidth={9} fill="none" strokeLinecap="round" />
      <Eye x={166} />
      <Eye x={234} />
      {/* nose: straight, long, narrow tip */}
      <path d="M 197 270 C 196 288 192 300 186 310 C 190 322 210 322 216 310" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 182 312 q 6 4 10 0 M 208 312 q 4 4 10 0" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
      {/* mouth: thin lips; a wide grin and open mouth when talking */}
      {m > 0.05 ? (
        <g>
          <path d={`M ${170 - smile * 8} 352 Q 200 ${360 + m * 26} ${230 + smile * 8} 352 Q 200 ${358 - smile * 6} ${170 - smile * 8} 352 Z`} fill="#5a1d17" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d={`M ${176 - smile * 6} 354 Q 200 ${357 - smile * 4} ${224 + smile * 6} 354 L ${222 + smile * 6} 360 Q 200 ${362} ${178 - smile * 6} 360 Z`} fill="#fff" />
        </g>
      ) : (
        <path d={`M 172 350 Q 196 ${356 + smile * 6} 222 ${348 - smile * 8} q 6 -2 10 -8`} fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      )}
      {smile > 0.3 && <path d="M 160 340 q -8 10 -4 22 M 240 340 q 8 10 4 22" stroke={SHADE} strokeWidth={3.5} fill="none" strokeLinecap="round" />}
    </svg>
  );
};
