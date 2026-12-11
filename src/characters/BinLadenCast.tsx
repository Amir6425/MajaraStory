import React from "react";

// Cast for V06 (bin Laden). Same 400x800 box, feet at y≈772, line style as the other rigs.
//
// BinLaden — likeness cues from his well-known photos: very tall and thin, long narrow face, high cheekbones,
// long straight nose, soft heavy-lidded dark eyes, thin lips, long beard.
//   "young"  — Afghanistan, late 1980s (the Jaji / Lion's Den photos): black beard of medium length,
//              olive-green field jacket over a light shirt, a loose white-and-grey head-wrap, AK on a sling.
//   "leader" — the 1998–2001 videos: white turban, long black beard streaked with grey, US woodland-camo
//              field jacket over a white thobe, AKS-74U («krinkov») beside him.
//   "home"   — Abbottabad, 2011 (the home video): long grey-white beard, black knit cap, wrapped in a
//              brown wool blanket, watching TV.
// Obama — May 2011: close-cropped greying hair, big ears, long face, wide smile lines, dark brows.
//   "situation" — Situation Room photo: white open-collar shirt under a navy blazer, no tie.
//   "speech"    — East Room address that night: dark suit, white shirt, blue tie, flag pin.
// Fighter — al-Qaeda fighter: shalwar kameez, black or white turban (or a face cloth), chest rig, AK.
// Courier — the courier («Abu Ahmed al-Kuwaiti»): short beard, white prayer cap, grey shalwar kameez, waistcoat.
// (The SEALs reuse the Delta rig: same Ops-Core helmets, 4-tube NVGs, MultiCam and plate carriers.)

const INK = "#1d1512";
const LINE = 6;
const clamp = (v: number) => Math.min(1, Math.max(0, v));

type Common = { blink?: number; talk?: number; look?: number; wave?: number; height?: number };

// AK-47 / AKS-74U drawn along +x, pistol grip at the origin.
export const AK: React.FC<{ s?: number; short?: boolean }> = ({ s = 1, short }) => (
  <g transform={`scale(${s})`}>
    {!short && <path d="M -150 -14 L -70 -22 L -66 6 L -146 22 Z" fill="#7a4a26" stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
    {short && <path d="M -90 -16 L -60 -18 M -90 -16 L -96 10 L -60 4" stroke="#2a2a2a" strokeWidth={6} fill="none" />}
    <rect x={-70} y={-26} width={short ? 120 : 150} height={26} rx={4} fill="#2e2e30" stroke={INK} strokeWidth={4} />
    <path d="M 10 -26 L 80 -24 L 80 -14 L 10 -12 Z" fill="#7a4a26" stroke={INK} strokeWidth={3} />
    <rect x={short ? 50 : 80} y={-24} width={short ? 40 : 110} height={9} fill="#2a2a2a" stroke={INK} strokeWidth={3} />
    {short && <rect x={88} y={-28} width={22} height={16} rx={3} fill="#2a2a2a" stroke={INK} strokeWidth={3} />}
    <path d="M -10 0 Q 6 30 26 54 L 44 44 Q 26 20 18 0 Z" fill="#c8862e" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -40 0 L -46 40 L -28 42 L -22 0 Z" fill="#7a4a26" stroke={INK} strokeWidth={4} />
  </g>
);

// ── Osama bin Laden ─────────────────────────────────────────────────────────────────────────────────────────
export type BinLadenVariant = "young" | "leader" | "home" | "student";
export const BinLaden: React.FC<Common & { variant?: BinLadenVariant; mood?: "neutral" | "stern" | "smile"; rifle?: boolean }> = ({
  variant = "leader", mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, rifle, height = 800,
}) => {
  const young = variant === "young", leader = variant === "leader", home = variant === "home", student = variant === "student";
  const SKIN = "#d4a47e", SHADE = "#b3825e";
  const open = 12 * (1 - clamp(blink));
  const m = clamp(talk);
  const px = look * 4;
  const id = `ubl-${variant}`;
  const beardBottom = student ? 414 : young ? 470 : leader ? 545 : 560;
  const brow = mood === "stern" ? 6 : 0;
  const Eye: React.FC<{ x: number; f: 1 | -1 }> = ({ x, f }) => (
    <g>
      <ellipse cx={x} cy={258} rx={24} ry={11} fill={SHADE} opacity={0.5} />
      {open > 2 ? (
        <>
          <path d={`M ${x - 18 * f} 266 Q ${x} ${262 - open * 1.1} ${x + 17 * f} 264 Q ${x} ${269 + open * 0.4} ${x - 18 * f} 266 Z`} fill="#f4ece0" stroke={INK} strokeWidth={2.5} />
          <circle cx={x + px} cy={266} r={Math.min(8, open * 0.66)} fill="#2a1a10" />
          <circle cx={x + px + 2.5} cy={263} r={2} fill="#fff" />
          {/* heavy, soft upper lid: the half-closed look from his videos */}
          <path d={`M ${x - 18 * f} 266 Q ${x} ${262 - open * 0.7 + 4} ${x + 17 * f} 264`} fill="none" stroke={INK} strokeWidth={5.5} strokeLinecap="round" />
        </>
      ) : (
        <path d={`M ${x - 18 * f} 267 Q ${x} 271 ${x + 17 * f} 265`} fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      )}
      <path d={`M ${x - 13 * f} 281 Q ${x} 286 ${x + 12 * f} 279`} fill="none" stroke={SHADE} strokeWidth={3} strokeLinecap="round" />
    </g>
  );
  const jacket = student ? "#f4f2ec" : young ? "#5d6440" : leader ? `url(#${id}-wl)` : "#6a4a32";
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id={`${id}-beard`} x1="0" y1="0" x2="0" y2="1">
          {(young || student) && (<><stop offset="0" stopColor="#1c1410" /><stop offset="1" stopColor="#120d0a" /></>)}
          {leader && (<><stop offset="0" stopColor="#1e1814" /><stop offset="0.6" stopColor="#3a332e" /><stop offset="1" stopColor="#8a837c" /></>)}
          {home && (<><stop offset="0" stopColor="#8e8780" /><stop offset="0.5" stopColor="#c9c3bb" /><stop offset="1" stopColor="#ebe7e1" /></>)}
        </linearGradient>
        {/* US woodland camouflage */}
        <pattern id={`${id}-wl`} width={140} height={140} patternUnits="userSpaceOnUse">
          <rect width={140} height={140} fill="#8a8a5a" />
          <path d="M 0 30 q 30 -26 60 -6 q 20 22 -10 34 q -40 10 -50 -28 Z" fill="#4e5a32" />
          <path d="M 70 70 q 40 -10 64 16 q -6 30 -40 22 q -30 -10 -24 -38 Z" fill="#6a4e30" />
          <path d="M 20 100 q 20 -8 30 10 q -10 16 -30 8 Z M 100 10 q 16 0 22 14 q -12 10 -24 0 Z" fill="#1e1e18" />
        </pattern>
      </defs>

      {/* legs / long thobe */}
      {leader || student ? (
        <path d="M 120 640 L 108 768 L 292 768 L 280 640 Z" fill="#f2efe6" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      ) : (
        <path d="M 172 650 L 166 762 M 228 650 L 234 762" stroke={young ? "#3e4230" : "#d8d0c0"} strokeWidth={24} strokeLinecap="round" />
      )}
      <g fill={INK}><ellipse cx={158} cy={768} rx={24} ry={9} /><ellipse cx={244} cy={768} rx={24} ry={9} /></g>

      {/* resting arm (viewer's right) */}
      {!home && (
        <g>
          <path d="M 296 470 Q 322 540 312 612" stroke={jacket} strokeWidth={28} fill="none" strokeLinecap="round" />
          <path d="M 296 470 Q 322 540 312 612" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.45} />
          <circle cx={312} cy={620} r={13} fill={SKIN} stroke={INK} strokeWidth={4} />
        </g>
      )}

      {/* body: tall and thin */}
      {home ? (
        // wrapped in a brown wool blanket, a hand holding it closed
        <g>
          <path d="M 200 392 C 300 392 324 480 322 580 C 320 660 300 700 280 700 L 120 700 C 100 700 80 660 78 580 C 76 480 100 392 200 392 Z" fill="#6a4a32" stroke={INK} strokeWidth={LINE} />
          <path d="M 130 420 C 170 470 196 540 196 690 M 270 420 C 236 480 214 560 214 690" stroke="#55392420" strokeWidth={0} />
          <path d="M 122 430 C 168 480 192 560 194 696" stroke="#4e3422" strokeWidth={6} fill="none" />
          <path d="M 96 520 h 210 M 92 600 h 220" stroke="#7e5c40" strokeWidth={8} strokeDasharray="20 14" opacity={0.6} />
          <circle cx={204} cy={520} r={14} fill={SKIN} stroke={INK} strokeWidth={4} />
        </g>
      ) : (
        <g>
          {student && <path d="M 182 398 L 182 470 M 218 398 L 218 470" stroke="#d8d4ca" strokeWidth={4} />}
          {leader && <path d="M 150 400 L 200 470 L 250 400 Z" fill="#f2efe6" stroke={INK} strokeWidth={4} />}
          <path d="M 200 396 C 290 396 310 480 308 566 C 306 620 300 650 292 668 L 108 668 C 100 650 94 620 92 566 C 90 480 110 396 200 396 Z"
            fill={jacket} stroke={INK} strokeWidth={LINE} />
          {!student && <>
          {/* open jacket front over the white thobe / shirt */}
          <path d="M 176 404 L 186 668 L 214 668 L 224 404 Z" fill={young ? "#d8d2c2" : "#f2efe6"} stroke={INK} strokeWidth={4} />
          <path d="M 150 404 L 182 470 L 170 410 Z M 250 404 L 218 470 L 230 410 Z" fill={young ? "#4c5234" : "#5c5c3a"} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
          {[[118, 500], [234, 500]].map(([x, y], i) => <rect key={i} x={x} y={y} width={48} height={44} rx={5} fill="none" stroke={INK} strokeWidth={3} opacity={0.55} />)}
          {young && <path d="M 130 410 L 276 640" stroke="#3a2a1a" strokeWidth={9} />}
          </>}
        </g>
      )}

      {/* raising arm (viewer's left): wave lifts it, a finger raised in the leader videos */}
      {!home && (
        <g transform={`rotate(${wave * 150} 104 470)`}>
          <path d="M 104 470 Q 78 540 88 612" stroke={jacket} strokeWidth={28} fill="none" strokeLinecap="round" />
          <path d="M 104 470 Q 78 540 88 612" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.45} />
          <circle cx={88} cy={620} r={13} fill={SKIN} stroke={INK} strokeWidth={4} />
          {leader && wave > 0.5 && <path d="M 88 606 L 88 584" stroke={SKIN} strokeWidth={9} strokeLinecap="round" />}
        </g>
      )}
      {rifle && <g transform={young ? "translate(150 590) rotate(-28)" : "translate(310 640) rotate(-80)"}><AK s={0.9} short={leader} /></g>}

      {/* neck */}
      <path d="M 176 360 L 176 402 L 224 402 L 224 360 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      {/* ears */}
      <ellipse cx={110} cy={274} rx={15} ry={26} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <ellipse cx={290} cy={274} rx={15} ry={26} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* head: long and narrow, high cheekbones */}
      <path d="M 200 126 C 258 126 288 172 288 240 C 288 306 278 352 258 380 C 242 402 222 410 200 410 C 178 410 158 402 142 380 C 122 352 112 306 112 240 C 112 172 142 126 200 126 Z"
        fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 132 300 Q 146 312 160 306 M 268 300 Q 254 312 240 306" stroke={SHADE} strokeWidth={3.5} fill="none" strokeLinecap="round" />

      {/* headwear */}
      {young && (
        <g>
          <path d="M 98 226 C 80 150 126 86 200 84 C 274 86 320 150 302 226 C 274 206 240 198 200 198 C 160 198 126 206 98 226 Z" fill="#e9e6de" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 110 196 C 160 156 240 140 292 168 M 124 150 C 170 116 236 106 278 124" stroke="#8a8a90" strokeWidth={5} fill="none" strokeDasharray="10 8" />
          <path d="M 286 200 C 320 240 322 330 300 420 L 276 418 C 292 340 290 270 268 220 Z" fill="#e2dfd6" stroke={INK} strokeWidth={4} />
        </g>
      )}
      {student && (
        <g>
          <defs>
            <pattern id={`${id}-shm`} width={26} height={26} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width={26} height={26} fill="#f6f4ee" /><rect width={26} height={7} fill="#c8282e" /><rect width={7} height={26} fill="#c8282e" />
            </pattern>
          </defs>
          {/* cloth falls past the cheeks to the shoulders */}
          <path d="M 96 214 C 80 140 124 80 200 78 C 276 80 320 140 304 214 L 320 420 L 268 430 C 286 340 284 270 270 214 C 250 202 226 198 200 198 C 174 198 150 202 130 214 C 116 270 114 340 132 430 L 80 420 Z"
            fill={`url(#${id}-shm)`} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 102 178 C 150 150 250 150 298 178" stroke="#141214" strokeWidth={14} fill="none" strokeLinecap="round" />
          <path d="M 104 196 C 150 168 250 168 296 196" stroke="#141214" strokeWidth={12} fill="none" strokeLinecap="round" />
        </g>
      )}
      {leader && (
        <g>
          <path d="M 92 224 C 66 140 118 66 200 64 C 284 66 334 140 308 224 C 280 202 242 194 200 194 C 158 194 120 202 92 224 Z" fill="#f6f4ee" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 102 202 C 150 152 232 120 296 152 M 110 170 C 160 122 232 98 288 118 M 138 122 C 180 98 228 88 264 98 M 108 216 C 170 178 252 170 302 198" stroke="#cfcac0" strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
      )}
      {home && (
        <g>
          <path d="M 110 214 C 104 150 142 110 200 108 C 258 110 296 150 290 214 C 262 200 236 196 200 196 C 164 196 138 200 110 214 Z" fill="#18181c" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${124 + i * 19} ${204 - Math.abs(4 - i) * 2} L ${130 + i * 17} ${130 + Math.abs(4 - i) * 6}`} stroke="#2e2e34" strokeWidth={4} />)}
        </g>
      )}

      {/* brows: dark, gently arched (grey at home) */}
      <g fill={home ? "#6e6862" : "#1a1310"}>
        <path d={`M 132 ${240} C 146 ${226 + brow * 0.4} 168 ${226} 188 ${236 + brow} L 186 ${245 + brow} C 168 ${238} 146 ${240} 134 ${249} Z`} />
        <path d={`M 268 ${240} C 254 ${226 + brow * 0.4} 232 ${226} 212 ${236 + brow} L 214 ${245 + brow} C 232 ${238} 254 ${240} 266 ${249} Z`} />
      </g>
      <Eye x={160} f={1} />
      <Eye x={240} f={-1} />
      {/* nose: long, straight, narrow */}
      <path d="M 196 262 C 196 286 194 308 186 324 C 192 336 210 336 216 324 C 210 310 206 288 206 268" fill={SKIN} stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 189 326 q 5 4 10 0 M 203 326 q 5 4 10 0" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />

      {/* long beard from the sideburns, narrowing to a point */}
      <path d={`M 114 252 C 114 304 122 342 142 382 C 160 ${beardBottom - 50} 182 ${beardBottom} 200 ${beardBottom} C 218 ${beardBottom} 240 ${beardBottom - 50} 258 382 C 278 342 286 304 286 252
        C 280 302 268 328 248 340 C 232 332 214 330 200 332 C 186 330 168 332 152 340 C 132 328 120 302 114 252 Z`}
        fill={`url(#${id}-beard)`} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <g stroke={home ? "#9a948c" : leader ? "#8a8278" : "#3a2e27"} strokeWidth={2.5} fill="none" strokeLinecap="round" opacity={0.6}>
        {Array.from({ length: 24 }, (_, i) => {
          const x = 146 + ((i * 37) % 108), y = 368 + ((i * 53) % Math.max(40, beardBottom - 390));
          return <path key={i} d={`M ${x} ${y} q ${(i % 3) - 1} 9 ${i % 2 ? 3 : -3} 18`} />;
        })}
      </g>
      {/* mustache, trimmed */}
      <path d="M 168 346 C 182 337 194 339 200 344 C 206 339 218 337 232 346 C 226 353 214 353 200 351 C 186 353 174 353 168 346 Z" fill={home ? "#7a746e" : "#1e1814"} stroke={INK} strokeWidth={3} />
      {m > 0.05 ? (
        <ellipse cx={200} cy={363 + m * 4} rx={14} ry={3 + m * 10} fill="#4a1914" stroke={INK} strokeWidth={3.5} />
      ) : mood === "smile" ? (
        <path d="M 184 360 Q 200 370 216 360" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
      ) : (
        <path d="M 186 363 Q 200 365 214 363" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
      )}
    </svg>
  );
};

// ── Barack Obama (2011) ─────────────────────────────────────────────────────────────────────────────────────
export const Obama: React.FC<Common & { variant?: "situation" | "speech"; mood?: "neutral" | "tense" | "smile" }> = ({
  variant = "situation", mood = "neutral", blink = 0, talk = 0, look = 0, height = 800,
}) => {
  const SKIN = "#9a6a4a", SHADE = "#7a5034";
  const open = 12 * (1 - clamp(blink));
  const m = clamp(talk);
  const px = look * 5;
  const tense = mood === "tense", smile = mood === "smile";
  const Eye: React.FC<{ x: number }> = ({ x }) => (
    <g>
      {open > 2 ? (
        <>
          <ellipse cx={x} cy={264} rx={14} ry={open * 0.55} fill="#f8f2e8" stroke={INK} strokeWidth={3} />
          <circle cx={x + px} cy={265} r={Math.min(6.5, open * 0.5)} fill="#24160e" />
          <circle cx={x + px + 2.5} cy={262} r={2} fill="#fff" />
          <path d={`M ${x - 16} 263 Q ${x} ${263 - open * 0.9} ${x + 16} 263`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
        </>
      ) : (
        <path d={`M ${x - 16} 265 Q ${x} 270 ${x + 16} 265`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      )}
      <path d={`M ${x - 12} 280 Q ${x} 285 ${x + 12} 280`} fill="none" stroke={SHADE} strokeWidth={3} strokeLinecap="round" />
    </g>
  );
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      {/* suit / blazer */}
      <path d="M 200 405 C 318 405 350 490 354 600 L 358 800 L 42 800 L 46 600 C 50 490 82 405 200 405 Z" fill={variant === "speech" ? "#1c2232" : "#232c44"} stroke={INK} strokeWidth={LINE} />
      {variant === "speech" ? (
        <g>
          <path d="M 162 404 L 200 520 L 238 404 Z" fill="#f7f5f0" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 191 420 L 209 420 L 214 505 L 200 522 L 186 505 Z" fill="#2c4f96" stroke={INK} strokeWidth={3} />
          <path d="M 189 412 L 211 412 L 207 426 L 193 426 Z" fill="#203c78" stroke={INK} strokeWidth={3} />
          <rect x={262} y={478} width={20} height={13} fill="#fff" stroke={INK} strokeWidth={1.5} />
          <rect x={262} y={478} width={9} height={7} fill="#2c4a8a" />
          <path d="M 271 482 h 11 M 262 488 h 20" stroke="#b3261e" strokeWidth={2} />
        </g>
      ) : (
        // white open-collar shirt, no tie (the Situation Room photo)
        <g>
          <path d="M 156 404 L 200 540 L 244 404 Z" fill="#f7f5f0" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 170 404 L 186 446 L 200 420 L 214 446 L 230 404" fill="#f7f5f0" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
          <path d="M 200 420 L 200 460" stroke={SHADE} strokeWidth={6} />
        </g>
      )}
      <path d="M 158 404 L 196 540 L 150 470 L 122 430 Z" fill={variant === "speech" ? "#151a28" : "#1b2236"} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 242 404 L 204 540 L 250 470 L 278 430 Z" fill={variant === "speech" ? "#151a28" : "#1b2236"} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {/* neck */}
      <path d="M 172 360 L 172 408 L 228 408 L 228 360 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      {/* big ears */}
      <ellipse cx={100} cy={268} rx={26} ry={38} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <ellipse cx={300} cy={268} rx={26} ry={38} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 96 254 q 10 12 0 28 M 304 254 q -10 12 0 28" stroke={SHADE} strokeWidth={4} fill="none" />
      {/* head: long, narrow chin */}
      <path d="M 200 130 C 264 130 292 176 292 244 C 292 304 284 344 264 372 C 246 396 224 406 200 406 C 176 406 154 396 136 372 C 116 344 108 304 108 244 C 108 176 136 130 200 130 Z"
        fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* close-cropped hair, grey at the temples (he was going grey by 2011) */}
      <path d="M 110 226 C 104 160 140 118 200 116 C 260 118 296 160 290 226 C 282 190 270 168 250 158 C 220 150 180 150 150 158 C 130 168 118 190 110 226 Z" fill="#2a2420" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 112 222 q 2 -26 10 -40 M 288 222 q -2 -26 -10 -40" stroke="#a8a29a" strokeWidth={7} strokeLinecap="round" />
      {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={140 + (i * 29) % 124} cy={132 + (i * 13) % 26} r={2.2} fill="#9a948c" />)}
      {/* brows: dark, straight, slightly raised at the inner end */}
      <path d={`M 138 ${244 - (tense ? 0 : 2)} Q 162 ${232 + (tense ? 4 : 0)} 186 ${236 + (tense ? 6 : 0)}`} stroke="#1e1814" strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d={`M 262 ${244 - (tense ? 0 : 2)} Q 238 ${232 + (tense ? 4 : 0)} 214 ${236 + (tense ? 6 : 0)}`} stroke="#1e1814" strokeWidth={9} fill="none" strokeLinecap="round" />
      <Eye x={164} />
      <Eye x={236} />
      {/* nose: broad at the base */}
      <path d="M 196 270 C 196 290 190 304 182 314 C 188 328 212 328 218 314 C 210 304 204 290 204 270" fill={SKIN} stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 180 316 q 7 5 12 0 M 208 316 q 5 5 12 0" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
      {/* long smile lines */}
      <path d="M 166 322 Q 152 344 162 370 M 234 322 Q 248 344 238 370" stroke={SHADE} strokeWidth={4} fill="none" strokeLinecap="round" />
      {/* mouth: wide, a hand at his mouth in the famous photo is done with `tense` (lips pressed) */}
      {m > 0.05 ? (
        <g>
          <path d={`M 170 352 Q 200 ${358 + m * 26} 230 352 Q 200 356 170 352 Z`} fill="#3e1612" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 178 354 Q 200 357 222 354 L 220 360 Q 200 362 180 360 Z" fill="#fff" />
        </g>
      ) : smile ? (
        <g>
          <path d="M 168 348 Q 200 382 232 348 Q 200 358 168 348 Z" fill="#fff" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        </g>
      ) : (
        <path d={tense ? "M 176 354 Q 200 350 224 354" : "M 176 352 Q 200 360 224 352"} stroke={INK} strokeWidth={4.5} fill="none" strokeLinecap="round" />
      )}
    </svg>
  );
};

// ── al-Qaeda fighter / supporter ────────────────────────────────────────────────────────────────────────────
export const Fighter: React.FC<Common & { seed?: number; mask?: boolean; rifle?: boolean; fist?: number }> = ({
  seed = 0, mask, rifle = true, fist = 0, blink = 0, talk = 0, look = 0, height = 800,
}) => {
  const SKIN = ["#c8977a", "#b8865f", "#d4a47e", "#a8754e"][seed % 4], SHADE = "#8e6446";
  const kameez = ["#8a7e66", "#5a5e52", "#d6cfbe", "#4a4a50", "#7a6450"][seed % 5];
  const turban = ["#16161a", "#ece8de", "#2e3a2e", "#16161a", "#c8b48a"][seed % 5];
  const beard = ["#16110d", "#2a201a", "#16110d", "#4a3e34"][seed % 4];
  const open = 11 * (1 - clamp(blink));
  const m = clamp(talk);
  const px = look * 4;
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <path d="M 120 640 L 110 768 L 290 768 L 280 640 Z" fill={kameez} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <g fill={INK}><ellipse cx={156} cy={770} rx={22} ry={8} /><ellipse cx={246} cy={770} rx={22} ry={8} /></g>
      <path d="M 296 470 Q 322 540 312 612" stroke={kameez} strokeWidth={28} fill="none" strokeLinecap="round" />
      <circle cx={312} cy={620} r={13} fill={SKIN} stroke={INK} strokeWidth={4} />
      <path d="M 200 396 C 290 396 310 480 308 566 C 306 620 300 650 292 668 L 108 668 C 100 650 94 620 92 566 C 90 480 110 396 200 396 Z" fill={kameez} stroke={INK} strokeWidth={LINE} />
      {/* chest rig: magazine pouches */}
      <path d="M 120 470 L 280 470 L 284 560 L 116 560 Z" fill="#4e4a36" stroke={INK} strokeWidth={4} />
      {[132, 172, 212, 252].map((x) => <rect key={x} x={x} y={482} width={34} height={64} rx={4} fill="#5e5a42" stroke={INK} strokeWidth={3} />)}
      <path d="M 136 404 L 132 470 M 264 404 L 268 470" stroke="#3e3a2a" strokeWidth={10} />
      {fist === 0 && <g><path d="M 104 470 Q 78 540 88 612" stroke={kameez} strokeWidth={28} fill="none" strokeLinecap="round" /><circle cx={88} cy={620} r={14} fill={SKIN} stroke={INK} strokeWidth={4} /></g>}
      {rifle && !fist && <g transform="translate(150 600) rotate(-24)"><AK s={0.85} /></g>}
      <path d="M 176 360 L 176 402 L 224 402 L 224 360 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      <ellipse cx={110} cy={274} rx={15} ry={25} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <ellipse cx={290} cy={274} rx={15} ry={25} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 200 130 C 260 130 288 174 288 240 C 288 304 278 350 258 378 C 242 400 222 408 200 408 C 178 408 158 400 142 378 C 122 350 112 304 112 240 C 112 174 140 130 200 130 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* turban with a loose tail */}
      <path d="M 94 226 C 70 146 120 74 200 72 C 282 74 330 146 306 226 C 278 204 240 196 200 196 C 160 196 122 204 94 226 Z" fill={turban} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 104 202 C 150 154 232 124 296 156 M 112 170 C 160 124 232 100 288 120" stroke={turban === "#ece8de" || turban === "#c8b48a" ? "#b8b2a6" : "#3a3a42"} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M 100 214 C 80 260 84 330 100 400 L 124 396 C 110 330 110 270 122 222 Z" fill={turban} stroke={INK} strokeWidth={4} />
      {/* eyes */}
      {[160, 240].map((x) => (
        <g key={x}>
          {open > 2 ? <><ellipse cx={x} cy={262} rx={14} ry={open * 0.55} fill="#f4ece0" stroke={INK} strokeWidth={3} /><circle cx={x + px} cy={263} r={Math.min(6.5, open * 0.55)} fill="#1e140c" /></>
            : <path d={`M ${x - 15} 263 Q ${x} 268 ${x + 15} 263`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />}
          <path d={`M ${x - 18} 244 L ${x + 16} ${x < 200 ? 250 : 244}`} stroke="#140f0b" strokeWidth={9} strokeLinecap="round" transform={x > 200 ? `scale(-1 1) translate(${-2 * x} 0)` : undefined} />
        </g>
      ))}
      {mask ? (
        // face cloth up to the nose
        <path d="M 112 280 C 140 290 260 290 288 280 C 290 340 270 400 200 412 C 130 400 110 340 112 280 Z" fill={turban} stroke={INK} strokeWidth={5} />
      ) : (
        <g>
          <path d="M 196 268 C 196 290 192 304 184 316 C 190 328 210 328 216 316 C 210 304 206 290 206 272" fill={SKIN} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 114 254 C 116 310 130 360 160 420 C 176 446 224 446 240 420 C 270 360 284 310 286 254 C 278 300 266 324 246 334 C 230 328 214 326 200 328 C 186 326 170 328 154 334 C 134 324 122 300 114 254 Z" fill={beard} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          {m > 0.05 ? <ellipse cx={200} cy={356 + m * 3} rx={13} ry={3 + m * 10} fill="#4a1914" stroke={INK} strokeWidth={3} /> : <path d="M 186 356 Q 200 358 214 356" stroke="#d8c0a8" strokeWidth={3} fill="none" />}
        </g>
      )}
      {fist > 0 && (
        <g transform={`rotate(${150 * fist} 104 470)`}>
          <path d="M 104 470 Q 78 540 88 612" stroke={kameez} strokeWidth={28} fill="none" strokeLinecap="round" />
          <path d="M 104 470 Q 78 540 88 612" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.45} />
          <circle cx={88} cy={620} r={fist ? 18 : 14} fill={SKIN} stroke={INK} strokeWidth={4} />
        </g>
      )}
    </svg>
  );
};

// ── the courier ─────────────────────────────────────────────────────────────────────────────────────────────
export const Courier: React.FC<Common> = ({ blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#c08a64", SHADE = "#9c6c4a";
  const open = 11 * (1 - clamp(blink));
  const m = clamp(talk);
  const px = look * 4;
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <path d="M 124 640 L 116 768 L 284 768 L 276 640 Z" fill="#a8a69e" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <g fill="#6a4a2e"><ellipse cx={156} cy={770} rx={22} ry={8} /><ellipse cx={244} cy={770} rx={22} ry={8} /></g>
      <path d="M 296 470 Q 322 540 312 612" stroke="#a8a69e" strokeWidth={26} fill="none" strokeLinecap="round" />
      <circle cx={312} cy={620} r={13} fill={SKIN} stroke={INK} strokeWidth={4} />
      <path d="M 200 396 C 288 396 308 480 306 566 C 304 620 298 650 290 668 L 110 668 C 102 650 96 620 94 566 C 92 480 112 396 200 396 Z" fill="#a8a69e" stroke={INK} strokeWidth={LINE} />
      {/* dark waistcoat */}
      <path d="M 124 420 C 108 480 108 600 116 660 L 184 664 L 188 440 Z M 276 420 C 292 480 292 600 284 660 L 216 664 L 212 440 Z" fill="#2e3440" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {[480, 530, 580].map((y) => <circle key={y} cx={190} cy={y} r={4} fill="#c8c0a8" />)}
      <g transform={`rotate(${wave * 150} 104 470)`}>
        <path d="M 104 470 Q 78 540 88 612" stroke="#a8a69e" strokeWidth={26} fill="none" strokeLinecap="round" />
        <circle cx={88} cy={620} r={13} fill={SKIN} stroke={INK} strokeWidth={4} />
      </g>
      <path d="M 176 360 L 176 402 L 224 402 L 224 360 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      <ellipse cx={108} cy={272} rx={16} ry={26} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <ellipse cx={292} cy={272} rx={16} ry={26} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 200 128 C 262 128 292 172 292 240 C 292 302 282 344 262 372 C 244 396 222 404 200 404 C 178 404 156 396 138 372 C 118 344 108 302 108 240 C 108 172 138 128 200 128 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 110 230 C 108 180 130 150 150 142 L 150 200 Z M 290 230 C 292 180 270 150 250 142 L 250 200 Z" fill="#1e1814" />
      {/* white crocheted prayer cap */}
      <path d="M 124 176 C 124 120 160 100 200 100 C 240 100 276 120 276 176 C 250 168 226 166 200 166 C 174 166 150 168 124 176 Z" fill="#f4f1ea" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {Array.from({ length: 7 }, (_, i) => <circle key={i} cx={142 + i * 19} cy={150 - Math.abs(3 - i) * 4} r={3.5} fill="none" stroke="#c8c2b6" strokeWidth={2} />)}
      <path d="M 136 240 L 182 236 M 264 240 L 218 236" stroke="#16110d" strokeWidth={9} strokeLinecap="round" />
      {[160, 240].map((x) => open > 2
        ? <g key={x}><ellipse cx={x} cy={260} rx={14} ry={open * 0.55} fill="#f6efe4" stroke={INK} strokeWidth={3} /><circle cx={x + px} cy={261} r={Math.min(6.5, open * 0.55)} fill="#1e140c" /><circle cx={x + px + 2} cy={258} r={1.8} fill="#fff" /></g>
        : <path key={x} d={`M ${x - 15} 261 Q ${x} 266 ${x + 15} 261`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />)}
      <path d="M 196 266 C 196 288 192 302 184 314 C 190 326 210 326 216 314 C 210 302 206 288 206 270" fill={SKIN} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {/* short, neat beard */}
      <path d="M 112 252 C 114 300 126 344 150 376 C 170 404 230 404 250 376 C 274 344 286 300 288 252 C 280 296 266 320 246 330 C 230 324 214 322 200 324 C 186 322 170 324 154 330 C 134 320 120 296 112 252 Z" fill="#1e1814" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {m > 0.05 ? <ellipse cx={200} cy={350 + m * 3} rx={13} ry={3 + m * 9} fill="#4a1914" stroke={INK} strokeWidth={3} /> : <path d="M 186 350 Q 200 353 214 350" stroke="#c8a888" strokeWidth={3} fill="none" />}
    </svg>
  );
};

// ── the family in Saudi Arabia, 1960s ───────────────────────────────────────────────────────────────────────
// "father" — Mohammed bin Awad bin Laden: the builder. Heavy-set, round face, short grey beard and moustache,
//            white ghutra and black agal, a brown bisht with gold trim over the white thobe.
// "mother" — Alia Ghanem, from Latakia in Syria: a young woman in a light headscarf and a long dark dress.
// "kid"    — little Osama (about 6): white thobe and a white kufi cap, big dark eyes, already long-faced.
// "sib"    — one of his many half-brothers and half-sisters (seed picks the look).
export const Family: React.FC<Common & { kind: "father" | "mother" | "kid" | "sib"; seed?: number; smile?: boolean }> = ({
  kind, seed = 0, smile = false, blink = 0, talk = 0, look = 0, wave = 0, height = 800,
}) => {
  const father = kind === "father", mother = kind === "mother", child = kind === "kid" || kind === "sib";
  const girl = kind === "sib" && seed % 2 === 1;
  const SKIN = ["#d4a47e", "#c99468", "#deb08a", "#b98257"][(father ? 1 : mother ? 2 : seed) % 4];
  const open = 12 * (1 - clamp(blink));
  const m = clamp(talk);
  const px = look * 4;
  const robe = father ? "#f4f2ec" : mother ? ["#2e2a3a", "#3a2a2a"][seed % 2] : girl ? ["#c25b7a", "#7a5bc2", "#d08a3a"][seed % 3] : "#f4f2ec";
  // children: big head on a small body (drawn in the same 400x800 box, feet at 772)
  const hs = child ? 1.1 : 1;
  const hy = child ? 110 : 0;
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      {/* body */}
      {child ? (
        <g>
          <path d="M 200 540 C 262 540 278 600 282 768 H 118 C 122 600 138 540 200 540 Z" fill={robe} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <g transform={`rotate(${wave * 140} 146 570)`}><path d="M 146 570 Q 124 620 132 668" stroke={robe} strokeWidth={22} fill="none" strokeLinecap="round" /><circle cx={132} cy={674} r={11} fill={SKIN} stroke={INK} strokeWidth={4} /></g>
          <path d="M 254 570 Q 276 620 268 668" stroke={robe} strokeWidth={22} fill="none" strokeLinecap="round" /><circle cx={268} cy={674} r={11} fill={SKIN} stroke={INK} strokeWidth={4} />
        </g>
      ) : (
        <g>
          <path d={mother ? "M 200 380 C 284 380 300 520 318 768 H 82 C 100 520 116 380 200 380 Z" : "M 200 388 C 300 388 322 500 318 768 H 82 C 78 500 100 388 200 388 Z"} fill={robe} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          {father && (
            <g>
              {/* bisht: open brown cloak with gold edging */}
              <path d="M 120 400 C 80 470 70 620 76 768 H 156 C 150 600 160 470 176 404 Z M 280 400 C 320 470 330 620 324 768 H 244 C 250 600 240 470 224 404 Z" fill="#6b4a2a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
              <path d="M 176 404 C 160 470 150 600 156 768 M 224 404 C 240 470 250 600 244 768" stroke="#d8b24a" strokeWidth={7} fill="none" />
            </g>
          )}
          <g transform={`rotate(${wave * 140} 112 470)`}><path d="M 112 470 Q 86 545 96 616" stroke={father ? "#6b4a2a" : robe} strokeWidth={28} fill="none" strokeLinecap="round" /><circle cx={96} cy={622} r={13} fill={SKIN} stroke={INK} strokeWidth={4} /></g>
          <path d="M 288 470 Q 314 545 304 616" stroke={father ? "#6b4a2a" : robe} strokeWidth={28} fill="none" strokeLinecap="round" /><circle cx={304} cy={622} r={13} fill={SKIN} stroke={INK} strokeWidth={4} />
        </g>
      )}
      <g transform={`translate(200 ${hy}) scale(${hs}) translate(-200 0)`}>
        {/* neck */}
        {!mother && <path d="M 178 360 L 178 400 L 222 400 L 222 360 Z" fill={SKIN} stroke={INK} strokeWidth={4}/>}
        {/* head */}
        <path d={father
          ? "M 200 140 C 270 140 300 190 300 256 C 300 320 286 362 262 386 C 244 404 222 410 200 410 C 178 410 156 404 138 386 C 114 362 100 320 100 256 C 100 190 130 140 200 140 Z"
          : "M 200 140 C 260 140 288 186 288 250 C 288 312 276 350 254 374 C 238 392 220 398 200 398 C 180 398 162 392 146 374 C 124 350 112 312 112 250 C 112 186 140 140 200 140 Z"}
          fill={SKIN} stroke={INK} strokeWidth={LINE} />
        {/* headwear */}
        {father && (
          <g>
            <path d="M 92 230 C 76 150 124 92 200 90 C 276 92 324 150 308 230 L 326 440 L 280 446 C 296 350 292 280 278 226 C 254 212 228 208 200 208 C 172 208 146 212 122 226 C 108 280 104 350 120 446 L 74 440 Z"
              fill="#f8f6f0" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
            <path d="M 104 186 C 150 160 250 160 296 186" stroke="#141214" strokeWidth={14} fill="none" strokeLinecap="round" />
            <path d="M 106 204 C 150 178 250 178 294 204" stroke="#141214" strokeWidth={12} fill="none" strokeLinecap="round" />
          </g>
        )}
        {mother && (
          <path d="M 88 260 C 72 150 126 96 200 94 C 274 96 328 150 312 260 C 318 330 310 400 290 440 C 260 420 236 412 200 412 C 164 412 140 420 110 440 C 90 400 82 330 88 260 Z M 132 250 C 132 200 160 172 200 172 C 240 172 268 200 268 250 L 268 300 C 262 360 236 392 200 392 C 164 392 138 360 132 300 Z"
            fillRule="evenodd" fill={["#e8e2d6", "#d6c8b4"][seed % 2]} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
        )}
        {child && !girl && (
          <path d="M 126 196 C 126 140 160 118 200 118 C 240 118 274 140 274 196 C 250 186 226 184 200 184 C 174 184 150 186 126 196 Z" fill="#f8f6f0" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        )}
        {child && girl && (
          <path d="M 112 260 C 100 150 140 118 200 118 C 260 118 300 150 288 260 C 280 210 250 180 200 180 C 150 180 120 210 112 260 Z" fill="#1c1410" stroke={INK} strokeWidth={5} />
        )}
        {/* ears (men and boys) */}
        {child && !girl && <g><ellipse cx={112} cy={262} rx={14} ry={22} fill={SKIN} stroke={INK} strokeWidth={5} /><ellipse cx={288} cy={262} rx={14} ry={22} fill={SKIN} stroke={INK} strokeWidth={5} /></g>}
        {/* brows */}
        <g fill={father ? "#6e6862" : "#1a1310"}>
          <path d="M 136 236 C 150 224 170 224 186 232 L 184 240 C 168 234 150 236 138 244 Z" />
          <path d="M 264 236 C 250 224 230 224 214 232 L 216 240 C 232 234 250 236 262 244 Z" />
        </g>
        {/* eyes */}
        {[160, 240].map((x) => open > 2 ? (
          <g key={x}>
            <ellipse cx={x} cy={262} rx={child ? 17 : 15} ry={open * (child ? 0.72 : 0.6)} fill="#f6efe4" stroke={INK} strokeWidth={3} />
            <circle cx={x + px} cy={263} r={Math.min(child ? 8 : 6.5, open * 0.6)} fill="#22160e" />
            <circle cx={x + px + 2.5} cy={260} r={2} fill="#fff" />
            {mother && <path d={`M ${x - 16} 256 Q ${x} 248 ${x + 16} 256`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />}
          </g>
        ) : <path key={x} d={`M ${x - 15} 263 Q ${x} 268 ${x + 15} 263`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />)}
        {/* nose */}
        <path d={father ? "M 194 268 C 192 292 186 306 180 318 C 188 332 212 332 220 318 C 214 306 208 292 206 270" : "M 197 270 C 197 290 192 302 188 312 C 194 322 206 322 212 312 C 208 302 204 290 204 272"} fill={SKIN} stroke={INK} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" />
        {/* father: short grey beard and moustache */}
        {father && (
          <g>
            <path d="M 108 262 C 110 318 124 370 154 398 C 176 418 224 418 246 398 C 276 370 290 318 292 262 C 284 312 268 336 248 344 C 232 338 214 336 200 338 C 186 336 168 338 152 344 C 132 336 116 312 108 262 Z" fill="#8e8780" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <path d="M 164 340 C 180 330 194 332 200 338 C 206 332 220 330 236 340 C 228 350 214 350 200 347 C 186 350 172 350 164 340 Z" fill="#6e6862" stroke={INK} strokeWidth={3} />
          </g>
        )}
        {/* mouth */}
        {m > 0.05 ? <ellipse cx={200} cy={father ? 362 : 346} rx={12} ry={3 + m * 9} fill="#4a1914" stroke={INK} strokeWidth={3} />
          : (smile || child) ? <path d={`M 182 ${father ? 360 : 342} Q 200 ${father ? 372 : 356} 218 ${father ? 360 : 342}`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
          : <path d={`M 186 ${father ? 362 : 346} Q 200 ${father ? 365 : 349} 214 ${father ? 362 : 346}`} stroke={mother ? "#a8584c" : INK} strokeWidth={4} fill="none" strokeLinecap="round" />}
        {(child || mother) && <g fill="#e88a7a" opacity={0.25}><ellipse cx={142} cy={312} rx={18} ry={10} /><ellipse cx={258} cy={312} rx={18} ry={10} /></g>}
      </g>
    </svg>
  );
};
