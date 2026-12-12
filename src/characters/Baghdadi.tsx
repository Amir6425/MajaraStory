import React from "react";

// Abu Bakr al-Baghdadi — cartoon caricature (SVG), same 400x800 box and props as the other rigs.
// variant:
//   "prison"  — Camp Bucca, 2004 (his detainee photo): receding/balding hair cut short, round wire glasses,
//               full dark beard of medium length, yellow detainee jumpsuit.
//   "caliph"  — Mosul, al-Nuri mosque pulpit, July 2014: black turban with a tail, black robe (bisht) over black
//               thobe, long dark beard going grey, wristwatch on his right wrist.
//   "hideout" — 2019 video: black head-wrap/hood round the face, long grey beard dyed orange-red at the ends,
//               khaki multi-pocket vest over dark clothes.
// Animate: blink, talk, wave (raises his right arm; the caliph raises a pointing finger), look, mood.
//   "young"   — Samarra/Baghdad, early 1990s: short full dark hair, thick round glasses, light stubble, plain shirt.
//   "teacher" — Baghdad, late 1990s: white thobe and white skullcap (taqiyah), glasses, short dark beard.
//   "football"— the mosque team: striped kit (kit colours + number on the chest), shorts, socks, boots, glasses.
//   "militant"— 2003–04: olive field jacket, red-checked keffiyeh round the neck, glasses, short beard.
export type BaghdadiVariant = "prison" | "caliph" | "hideout" | "young" | "teacher" | "football" | "militant";
export type BaghdadiProps = {
  variant?: BaghdadiVariant;
  mood?: "neutral" | "stern" | "sad";
  blink?: number;
  talk?: number;
  wave?: number;
  look?: number;
  height?: number;
  kit?: [string, string] | [string, string, string, string]; // football: main / stripe [/ shorts+socks / number] colour
  num?: string; // football: shirt number
};

const INK = "#1d1512";
const LINE = 6;
const SKIN = "#c8977a";
const SHADE = "#a87659";

export const Baghdadi: React.FC<BaghdadiProps> = ({ variant = "prison", mood = "neutral", blink = 0, talk = 0, wave = 0, look = 0, height = 800, kit = ["#1f8a4c", "#f4f1ea"], num = "10" }) => {
  const prison = variant === "prison", caliph = variant === "caliph", hideout = variant === "hideout";
  const young = variant === "young", teacher = variant === "teacher", football = variant === "football", militant = variant === "militant";
  const glasses = prison || young || teacher || football || militant;
  const fullHair = young || football || militant;
  const robe = caliph || teacher;
  const open = 12 * (1 - Math.min(1, Math.max(0, blink)));
  const m = Math.min(1, Math.max(0, talk));
  const px = look * 4;
  const browTilt = mood === "stern" ? 8 : mood === "sad" ? -8 : 0;
  const armAngle = wave * 150;
  // beard length/colour per period
  const beardBottom = young ? 412 : football ? 424 : teacher ? 440 : militant ? 446 : prison ? 448 : caliph ? 520 : 545;
  const round = prison || young || football || teacher || militant ? 1 : caliph ? 0.45 : 0; // prison beard is full and rounded; later ones longer and more pointed
  const beardId = `bdBeard-${variant}`;

  const Eye: React.FC<{ x: number; f: 1 | -1 }> = ({ x, f }) => (
    <g>
      {/* deep-set: a shadow socket above the eye */}
      <ellipse cx={x} cy={256} rx={26} ry={13} fill={SHADE} opacity={0.6} />
      {open > 2 ? (
        <>
          <path d={`M ${x - 19 * f} 264 Q ${x} ${262 - open * 1.3} ${x + 18 * f} 262 Q ${x} ${266 + open * 0.6} ${x - 19 * f} 264 Z`} fill="#f4ece0" stroke={INK} strokeWidth={2.5} />
          <circle cx={x + px} cy={264} r={Math.min(8.5, open * 0.7)} fill="#2a1a10" />
          <circle cx={x + px + 2.5} cy={261} r={2} fill="#fff" />
          {/* heavy upper lid */}
          <path d={`M ${x - 19 * f} 264 Q ${x} ${262 - open * 1.0 + 3} ${x + 18 * f} 262`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
        </>
      ) : (
        <path d={`M ${x - 18 * f} 265 Q ${x} 269 ${x + 17 * f} 263`} fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      )}
      <path d={`M ${x - 14 * f} 279 Q ${x} 285 ${x + 13 * f} 277`} fill="none" stroke={SHADE} strokeWidth={3} strokeLinecap="round" />
    </g>
  );

  const bodyFill = prison ? "#e9c23a" : caliph ? "#16161a" : young ? "#8fb0c8" : teacher ? "#f2efe6" : football ? kit[0] : militant ? "#5d6140" : "#24262e";
  const armFill = caliph ? "#16161a" : bodyFill;

  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id={beardId} x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
          {(prison || young || teacher || football || militant) && (<><stop offset="0" stopColor="#1f1712" /><stop offset="1" stopColor="#140f0c" /></>)}
          {caliph && (<><stop offset="0" stopColor="#2a221d" /><stop offset="0.65" stopColor="#3b332d" /><stop offset="1" stopColor="#6d655d" /></>)}
          {hideout && (<><stop offset="0" stopColor="#5d554e" /><stop offset="0.45" stopColor="#8f8478" /><stop offset="0.7" stopColor="#b8642e" /><stop offset="1" stopColor="#d9792f" /></>)}
        </linearGradient>
      </defs>

      {/* legs (the robe covers them for the caliph) */}
      {football && (
        <g strokeLinecap="round">
          <path d="M 172 650 L 166 760 M 228 650 L 234 760" stroke={SKIN} strokeWidth={24} />
          <path d="M 170 690 L 166 756 M 230 690 L 234 756" stroke={kit[2] ?? kit[0]} strokeWidth={27} />
          <path d="M 170 700 L 169 712 M 230 700 L 231 712" stroke={kit[1]} strokeWidth={27} strokeLinecap="butt" />
        </g>
      )}
      {!robe && !football && (
        <g>
          <path d="M 172 650 L 166 760 M 228 650 L 234 760" stroke={prison ? "#d4ad2c" : militant ? "#4a4d33" : young ? "#3a3a44" : "#1b1c22"} strokeWidth={22} strokeLinecap="round" />
          <path d="M 172 650 L 166 760 M 228 650 L 234 760" stroke={INK} strokeWidth={LINE} strokeLinecap="round" fill="none" opacity={0} />
        </g>
      )}
      <g fill={INK}>
        <ellipse cx={156} cy={766} rx={24} ry={10} />
        <ellipse cx={246} cy={766} rx={24} ry={10} />
      </g>
      {football && <path d="M 140 762 h 30 M 230 762 h 30" stroke="#f4f1ea" strokeWidth={3} />}

      {/* left arm (viewer's right), resting */}
      <path d="M 296 470 Q 322 540 312 612" stroke={armFill} strokeWidth={26} fill="none" strokeLinecap="round" />
      {football && <path d="M 312 532 Q 318 570 312 612" stroke={SKIN} strokeWidth={22} fill="none" strokeLinecap="round" />}
      <path d="M 296 470 Q 322 540 312 612" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.5} />
      <circle cx={312} cy={618} r={13} fill={SKIN} stroke={INK} strokeWidth={4} />

      {/* body */}
      {teacher ? (
        <g>
          {/* white thobe, long to the feet, a placket with buttons */}
          <path d="M 200 398 C 286 398 304 480 304 560 L 316 760 L 84 760 L 96 560 C 96 480 114 398 200 398 Z" fill="#f2efe6" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 200 404 L 200 520" stroke="#cfc8b8" strokeWidth={4} />
          {[430, 462, 494].map((y) => <circle key={y} cx={200} cy={y} r={4} fill="#cfc8b8" />)}
          <path d="M 130 560 L 120 750 M 270 560 L 280 750" stroke="#dcd6c8" strokeWidth={4} />
        </g>
      ) : caliph ? (
        <g>
          {/* black thobe, long to the feet */}
          <path d="M 200 398 C 286 398 304 480 304 560 L 316 760 L 84 760 L 96 560 C 96 480 114 398 200 398 Z" fill="#1c1c22" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          {/* bisht (open cloak) with a thin gold edge */}
          <path d="M 120 410 C 70 470 60 620 56 770 L 150 770 L 168 470 Z" fill="#0f0f12" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M 280 410 C 330 470 340 620 344 770 L 250 770 L 232 470 Z" fill="#0f0f12" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M 168 470 L 150 770 M 232 470 L 250 770" stroke="#a8862a" strokeWidth={3} />
        </g>
      ) : (
        <path d="M 200 398 C 292 398 312 482 308 566 C 304 640 264 676 200 676 C 136 676 96 640 92 566 C 88 482 108 398 200 398 Z"
          fill={bodyFill} stroke={INK} strokeWidth={LINE} />
      )}
      {prison && (
        <g>
          {/* jumpsuit: V-neck collar, zip line, chest pocket */}
          <path d="M 164 402 L 200 462 L 236 402" fill="#d9b030" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 200 462 L 200 660" stroke="#b8941f" strokeWidth={4} />
          <rect x={222} y={492} width={46} height={40} rx={4} fill="none" stroke="#b8941f" strokeWidth={4} />
        </g>
      )}
      {young && (
        <g>
          {/* collared shirt, buttons, a pen in the pocket */}
          <path d="M 162 400 L 186 446 L 200 420 L 214 446 L 238 400 Z" fill="#a9c4d8" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 200 430 L 200 664" stroke="#6f90a8" strokeWidth={3} />
          {[470, 520, 570, 620].map((y) => <circle key={y} cx={200} cy={y} r={4} fill="#f4f1ea" stroke={INK} strokeWidth={1.5} />)}
          <rect x={226} y={480} width={40} height={36} rx={3} fill="none" stroke="#6f90a8" strokeWidth={3} />
          <path d="M 236 470 V 492" stroke="#1d3a8a" strokeWidth={5} strokeLinecap="round" />
        </g>
      )}
      {football && (
        <g>
          {/* striped jersey, white collar, number on the chest; shorts below */}
          <clipPath id={`bdKit-${variant}`}><path d="M 200 398 C 292 398 312 482 308 566 C 304 640 264 676 200 676 C 136 676 96 640 92 566 C 88 482 108 398 200 398 Z" /></clipPath>
          <g clipPath={`url(#bdKit-${variant})`}>
            {(kit.length > 2 ? [-2, -1, 0, 1, 2] : [-1, 0, 1]).map((k) => <rect key={k} x={kit.length > 2 ? 172 + k * 56 : 182 + k * 72} y={390} width={kit.length > 2 ? 28 : 36} height={300} fill={kit[1]} />)}
            <rect x={80} y={606} width={240} height={80} fill={kit[2] ?? "#f4f1ea"} />
            <path d="M 200 640 V 690" stroke="#cfc8b8" strokeWidth={4} />
          </g>
          <path d="M 92 606 H 308" stroke={INK} strokeWidth={4} />
          <path d="M 170 402 Q 200 432 230 402" fill="none" stroke={kit[1]} strokeWidth={10} />
          <path d="M 170 402 Q 200 432 230 402" fill="none" stroke={INK} strokeWidth={3} />
          <text x={200} y={548} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={900} fontSize={84} fill={kit[3] ?? kit[0]} stroke={kit[3] ? INK : "#fff"} strokeWidth={kit[3] ? 5 : 7} paintOrder="stroke">{num}</text>
          <path d="M 200 398 C 292 398 312 482 308 566 C 304 640 264 676 200 676 C 136 676 96 640 92 566 C 88 482 108 398 200 398 Z" fill="none" stroke={INK} strokeWidth={LINE} />
        </g>
      )}
      {militant && (
        <g>
          {/* field jacket: collar, two chest pockets, zip */}
          <path d="M 200 430 L 200 664" stroke="#3f4228" strokeWidth={4} />
          {[[126, 470], [230, 470]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width={44} height={50} rx={4} fill="#666a48" stroke={INK} strokeWidth={3} /><path d={`M ${x} ${y + 14} h 44`} stroke={INK} strokeWidth={3} /></g>)}
        </g>
      )}
      {hideout && (
        <g>
          {/* khaki vest: open front, many pockets */}
          <path d="M 116 420 C 96 480 96 600 104 650 L 178 662 L 182 470 Z" fill="#b9ab8c" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M 284 420 C 304 480 304 600 296 650 L 222 662 L 218 470 Z" fill="#b9ab8c" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          {[[124, 520], [124, 590], [236, 520], [236, 590]].map(([x, y], i) => (
            <g key={i}><rect x={x} y={y} width={42} height={46} rx={4} fill="#a99a7a" stroke={INK} strokeWidth={3} /><path d={`M ${x} ${y + 12} h 42`} stroke={INK} strokeWidth={3} /></g>
          ))}
          <path d="M 182 470 L 178 662 M 218 470 L 222 662" stroke="#8a7d62" strokeWidth={3} />
        </g>
      )}

      {/* right arm (viewer's left): waves / raises a finger */}
      <g transform={`rotate(${armAngle} 104 470)`}>
        <path d="M 104 470 Q 78 540 88 612" stroke={caliph ? "#0f0f12" : prison || young || teacher || football || militant ? bodyFill : "#24262e"} strokeWidth={26} fill="none" strokeLinecap="round" />
        {football && <path d="M 88 532 Q 82 570 88 612" stroke={SKIN} strokeWidth={22} fill="none" strokeLinecap="round" />}
        <path d="M 104 470 Q 78 540 88 612" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.5} />
        {caliph && <rect x={74} y={590} width={28} height={14} rx={4} fill="#c9c9c9" stroke={INK} strokeWidth={3} transform="rotate(8 88 597)" />}
        <circle cx={88} cy={618} r={13} fill={SKIN} stroke={INK} strokeWidth={4} />
      </g>

      {/* neck */}
      <path d="M 172 360 L 172 404 L 228 404 L 228 360 Z" fill={SHADE} stroke={INK} strokeWidth={4} />

      {militant && (
        <g>
          <path d="M 148 384 C 160 430 240 430 252 384 L 268 410 C 250 456 150 456 132 410 Z" fill="#f2eee6" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 146 396 C 170 436 230 436 254 396 M 140 408 C 168 448 232 448 260 408" stroke="#c0282d" strokeWidth={4} fill="none" strokeDasharray="8 6" />
          <path d="M 236 432 L 262 520 L 236 516 Z" fill="#f2eee6" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 242 450 L 254 508" stroke="#c0282d" strokeWidth={4} strokeDasharray="8 6" />
        </g>
      )}
      {/* hideout: black head-wrap falls behind the shoulders */}
      {hideout && <path d="M 80 250 C 70 160 120 92 200 90 C 280 92 330 160 320 250 C 330 330 320 400 300 440 L 100 440 C 80 400 70 330 80 250 Z" fill="#141519" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />}

      {/* caliph: the turban tail, behind the head and over his left shoulder */}
      {caliph && <path d="M 250 190 C 318 220 330 330 314 430 L 280 432 C 292 340 290 260 240 210 Z" fill="#121216" stroke={INK} strokeWidth={5} strokeLinejoin="round" />}

      {/* ears (hidden under the hood) */}
      {!hideout && (
        <g>
          <ellipse cx={106} cy={272} rx={16} ry={27} fill={SKIN} stroke={INK} strokeWidth={LINE} />
          <ellipse cx={294} cy={272} rx={16} ry={27} fill={SKIN} stroke={INK} strokeWidth={LINE} />
        </g>
      )}

      {/* head: long narrow face */}
      <path d="M 200 120 C 262 120 292 168 292 238 C 292 306 282 352 260 380 C 242 402 222 410 200 410 C 178 410 158 402 140 380 C 118 352 108 306 108 238 C 108 168 138 120 200 120 Z"
        fill={SKIN} stroke={INK} strokeWidth={LINE} />

      {/* prison: receding, balding, short dark hair at the sides */}
      {prison && (
        <g>
          <path d="M 108 250 C 104 200 112 168 128 150 C 134 176 136 206 132 250 Z" fill="#1d1612" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 292 250 C 296 200 288 168 272 150 C 266 176 264 206 268 250 Z" fill="#1d1612" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 150 132 C 170 124 230 124 250 132 C 232 138 168 138 150 132 Z" fill="#3a2e27" opacity={0.6} />
          <ellipse cx={176} cy={156} rx={30} ry={12} fill="#fff" opacity={0.15} />
        </g>
      )}

      {/* young / football / militant: full short dark hair, a side parting */}
      {fullHair && (
        <g>
          <path d="M 106 250 C 96 170 136 112 200 110 C 266 112 306 170 294 250 C 290 214 280 190 268 176 C 236 190 200 184 172 168 C 150 182 128 204 106 250 Z" fill="#1d1612" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M 168 168 C 190 150 230 146 262 160" stroke="#3a2e27" strokeWidth={4} fill="none" strokeLinecap="round" />
        </g>
      )}
      {/* teacher: short hair at the sides under a white crocheted skullcap */}
      {teacher && (
        <g>
          <path d="M 108 250 C 104 200 112 172 126 156 C 132 180 134 210 130 250 Z M 292 250 C 296 200 288 172 274 156 C 268 180 266 210 270 250 Z" fill="#1d1612" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 116 178 C 120 118 160 100 200 100 C 240 100 280 118 284 178 C 250 164 150 164 116 178 Z" fill="#f7f4ec" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M 130 160 C 170 150 230 150 270 160 M 146 130 C 180 122 220 122 254 130" stroke="#d8d2c4" strokeWidth={3} fill="none" strokeDasharray="5 5" />
        </g>
      )}
      {/* caliph: black turban (imama) — a full rounded wrap with diagonal folds; the tail hangs behind his left shoulder */}
      {caliph && (
        <g>
          <path d="M 94 222 C 70 140 120 70 200 68 C 284 70 332 140 306 222 C 278 200 240 192 200 192 C 160 192 122 200 94 222 Z" fill="#1a1a1f" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 104 200 C 150 150 230 118 292 150 M 112 168 C 160 120 230 96 284 116 M 140 120 C 180 96 226 86 262 96 M 110 214 C 170 176 250 168 300 196" stroke="#34343c" strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
      )}

      {/* hideout: the wrap frames the face */}
      {hideout && <path d="M 112 236 C 110 176 146 138 200 136 C 254 138 290 176 288 236 C 270 200 240 184 200 184 C 160 184 130 200 112 236 Z" fill="#1d1e24" stroke={INK} strokeWidth={4} strokeLinejoin="round" />}

      {/* brows: thick, dark, low over the eyes */}
      <g fill="#17110d">
        <path d={`M 128 ${238 + browTilt * 0.2} C 140 ${224} 166 ${222 - browTilt * 0.3} 188 ${232 + browTilt} L 186 ${244 + browTilt} C 166 ${236 - browTilt * 0.3} 144 ${238} 130 ${248 + browTilt * 0.2} Z`} />
        <path d={`M 272 ${238 + browTilt * 0.2} C 260 ${224} 234 ${222 - browTilt * 0.3} 212 ${232 + browTilt} L 214 ${244 + browTilt} C 234 ${236 - browTilt * 0.3} 256 ${238} 270 ${248 + browTilt * 0.2} Z`} />
      </g>
      <Eye x={158} f={1} />
      <Eye x={242} f={-1} />

      {/* prison: round wire-rim glasses */}
      {glasses && (
        <g fill="none" stroke={prison ? "#5a5048" : "#2a2420"} strokeWidth={prison ? 4 : 7}>
          <circle cx={158} cy={264} r={30} />
          <circle cx={242} cy={264} r={30} />
          <path d="M 188 260 Q 200 252 212 260 M 128 258 L 108 252 M 272 258 L 292 252" />
          <path d="M 140 248 q 8 -6 16 -4" stroke="#fff" strokeOpacity={0.5} strokeWidth={3} />
        </g>
      )}

      {/* nose: long, prominent, a slight hook */}
      <path d="M 194 262 C 194 284 190 306 182 322 C 188 334 212 334 220 322 C 214 310 210 290 208 270" fill={SKIN} stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 186 324 q 6 5 12 0 M 204 324 q 6 5 12 0" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />

      {/* beard: from the sideburns round the jaw, full and dense */}
      <path d={`M 110 250 C 110 300 118 340 140 380 C ${156 - round * 18} ${beardBottom - 40 + round * 30} ${176 - round * 30} ${beardBottom} 200 ${beardBottom} C ${224 + round * 30} ${beardBottom} ${244 + round * 18} ${beardBottom - 40 + round * 30} 260 380 C 282 340 290 300 290 250
        C 284 300 270 326 248 338 C 232 330 214 328 200 330 C 186 328 168 330 152 338 C 130 326 116 300 110 250 Z`}
        fill={`url(#${beardId})`} opacity={young ? 0.5 : 1} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {/* beard texture */}
      <g stroke={hideout ? "#cfc6ba" : caliph ? "#7a7068" : "#3a2e27"} strokeWidth={2.5} fill="none" strokeLinecap="round" opacity={young ? 0.2 : 0.6}>
        {Array.from({ length: 22 }, (_, i) => {
          const x = 140 + ((i * 37) % 120), y = 360 + ((i * 53) % Math.max(40, beardBottom - 380));
          return <path key={i} d={`M ${x} ${y} q ${(i % 3) - 1} 8 ${(i % 2 ? 3 : -3)} 16`} />;
        })}
      </g>
      {/* mustache */}
      <path d="M 166 344 C 180 334 194 336 200 342 C 206 336 220 334 234 344 C 228 352 214 352 200 350 C 186 352 172 352 166 344 Z" fill={prison || young || teacher || football || militant ? "#140f0c" : caliph ? "#231c18" : "#4d4640"} stroke={INK} strokeWidth={3} />
      {/* mouth */}
      {m > 0.05 ? (
        <ellipse cx={200} cy={362 + m * 4} rx={15} ry={3 + m * 11} fill="#4a1914" stroke={INK} strokeWidth={3.5} />
      ) : (
        <path d={mood === "stern" ? "M 186 364 Q 200 360 214 364" : mood === "sad" ? "M 186 366 Q 200 360 214 366" : "M 186 362 Q 200 366 214 362"} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
      )}
    </svg>
  );
};

// The black flag the group used (2014–2019): white hand-lettered shahada line on top, and below it a white
// circle (the "seal") with «الله / رسول / محمد» in black, read bottom to top. Cloth waves gently with `t`.
export const IsFlag: React.FC<{ w: number; t?: number; pole?: boolean }> = ({ w, t = 0, pole = true }) => {
  const h = w * 0.66;
  const wv = (x: number) => Math.sin(t * 3 + x / 60) * (x / w) * 10;
  const path = `M 0 0 C ${w * 0.33} ${wv(w * 0.33)} ${w * 0.66} ${wv(w * 0.66)} ${w} ${wv(w)} L ${w} ${h + wv(w)} C ${w * 0.66} ${h + wv(w * 0.66)} ${w * 0.33} ${h + wv(w * 0.33)} 0 ${h} Z`;
  return (
    <svg width={w + (pole ? 30 : 0)} height={h + 40} viewBox={`${pole ? -30 : 0} -20 ${w + (pole ? 30 : 0)} ${h + 40}`} style={{ overflow: "visible" }}>
      {pole && <path d={`M -12 -20 V ${h * 1.9}`} stroke="#3a2e22" strokeWidth={14} strokeLinecap="round" />}
      <path d={path} fill="#0b0b0b" stroke={INK} strokeWidth={4} />
      <g transform={`translate(0 ${wv(w / 2) * 0.6})`}>
        <text x={w / 2} y={h * 0.27} textAnchor="middle" fontFamily="IRANSansX Black" fontSize={w * 0.105} fill="#f4f1ea" direction="rtl">لا إله إلا الله</text>
        <circle cx={w / 2} cy={h * 0.64} r={h * 0.27} fill="#f4f1ea" />
        <text x={w / 2} y={h * 0.56} textAnchor="middle" fontFamily="IRANSansX Black" fontSize={w * 0.075} fill="#0b0b0b">الله</text>
        <text x={w / 2} y={h * 0.67} textAnchor="middle" fontFamily="IRANSansX Black" fontSize={w * 0.075} fill="#0b0b0b">رسول</text>
        <text x={w / 2} y={h * 0.79} textAnchor="middle" fontFamily="IRANSansX Black" fontSize={w * 0.075} fill="#0b0b0b">محمد</text>
      </g>
    </svg>
  );
};
