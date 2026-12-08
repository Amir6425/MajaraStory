import React from "react";

// Supporting cast for the Gaddafi video. Same 400x800 box as the other rigs; all take blink/talk/look/height.
//   Idris     — King Idris I of Libya (deposed 1969): old and thin, short white beard, round dark-rimmed glasses,
//               a tall dark-red cap, white gown under a dark-brown cloak, walking cane.
//   Jibril    — Mahmoud Jibril, head of the rebels' government (NTC), who announced Gaddafi's death to the press on
//               20 October 2011: bald crown, short grey sides, rectangular glasses, grey moustache, dark suit. Bust.
//   Obama     — Barack Obama, US president, statement from the White House the same day. Bust.
//   Amazon    — one of Gaddafi's female bodyguards: olive uniform, red beret, sunglasses, hair in a bun, rifle.
//   Rebel     — a 2011 rebel fighter: tricolour headband, olive T-shirt, camo trousers, stubble; wave = V-sign/arm up.
//   Loyalist  — a Gaddafi soldier: green uniform and green beret, rifle.
//   LibyaFlag — "green" (Gaddafi's plain green flag, 1977–2011) or "kingdom" (red-black-green with a white crescent
//               and star: the old kingdom's flag, flown again by the rebels in 2011).

const INK = "#1d1512";
const LINE = 6;
type Base = { blink?: number; talk?: number; look?: number; wave?: number; height?: number };

// shared pieces ------------------------------------------------------------------------------------------------
const eyesAt = (open: number, px: number, iris = "#24160e", y = 264) => (
  <g>
    {[158, 242].map((x) => open > 2 ? (
      <g key={x}>
        <ellipse cx={x} cy={y} rx={15} ry={open * 0.55} fill="#f6efe4" stroke={INK} strokeWidth={3} />
        <circle cx={x + px} cy={y} r={Math.min(7, open * 0.55)} fill={iris} />
        <circle cx={x + px + 2.5} cy={y - 3} r={2} fill="#fff" />
        <path d={`M ${x - 17} ${y - 1} Q ${x} ${y - 2 - open * 0.8} ${x + 17} ${y - 1}`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      </g>
    ) : (
      <path key={x} d={`M ${x - 16} ${y} Q ${x} ${y + 5} ${x + 16} ${y}`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
    ))}
  </g>
);
const mouthAt = (m: number, y = 360, lip = "#8a4e3e", w = 22) => m > 0.05 ? (
  <ellipse cx={200} cy={y + m * 4} rx={w * 0.8} ry={3 + m * 11} fill="#4a1914" stroke={INK} strokeWidth={3.5} />
) : (
  <path d={`M ${200 - w} ${y} Q 200 ${y + 6} ${200 + w} ${y}`} stroke={lip === "none" ? INK : INK} strokeWidth={4} fill="none" strokeLinecap="round" />
);
const Arms: React.FC<{ color: string; skin: string; wave: number; vSign?: boolean }> = ({ color, skin, wave, vSign }) => (
  <g>
    <path d="M 296 470 Q 322 540 312 612" stroke={color} strokeWidth={26} fill="none" strokeLinecap="round" />
    <path d="M 296 470 Q 322 540 312 612" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.5} />
    <circle cx={312} cy={618} r={13} fill={skin} stroke={INK} strokeWidth={4} />
    <g transform={`rotate(${wave * 150} 104 470)`}>
      <path d="M 104 470 Q 78 540 88 612" stroke={color} strokeWidth={26} fill="none" strokeLinecap="round" />
      <path d="M 104 470 Q 78 540 88 612" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.5} />
      <circle cx={88} cy={618} r={13} fill={skin} stroke={INK} strokeWidth={4} />
      {vSign && wave > 0.5 && <path d="M 82 628 L 74 662 M 94 628 L 104 662" stroke={skin} strokeWidth={9} strokeLinecap="round" />}
    </g>
  </g>
);
const Rifle: React.FC<{ x?: number; y?: number; rot?: number }> = ({ x = 70, y = 560, rot = -28 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={0} y={-10} width={230} height={22} rx={5} fill="#2a2622" stroke={INK} strokeWidth={4} />
    <rect x={-60} y={-8} width={70} height={30} rx={6} fill="#6b4a2e" stroke={INK} strokeWidth={4} />
    <path d="M 110 12 L 100 60 L 124 60 L 132 12 Z" fill="#2a2622" stroke={INK} strokeWidth={4} />
    <rect x={230} y={-4} width={50} height={10} fill="#2a2622" stroke={INK} strokeWidth={3} />
  </g>
);
const Legs: React.FC<{ color: string; shoe?: string }> = ({ color, shoe = INK }) => (
  <g>
    <path d="M 172 650 L 166 760 M 228 650 L 234 760" stroke={color} strokeWidth={22} strokeLinecap="round" />
    <g fill={shoe}><ellipse cx={156} cy={766} rx={24} ry={10} /><ellipse cx={246} cy={766} rx={24} ry={10} /></g>
  </g>
);
const Torso: React.FC<{ fill: string }> = ({ fill }) => (
  <path d="M 200 398 C 292 398 312 482 308 566 C 304 640 264 676 200 676 C 136 676 96 640 92 566 C 88 482 108 398 200 398 Z" fill={fill} stroke={INK} strokeWidth={LINE} />
);
const Head: React.FC<{ skin: string; shade: string; narrow?: boolean; ears?: boolean }> = ({ skin, shade, narrow, ears = true }) => (
  <g>
    <path d="M 172 360 L 172 404 L 228 404 L 228 360 Z" fill={shade} stroke={INK} strokeWidth={4} />
    {ears && <><ellipse cx={narrow ? 114 : 104} cy={272} rx={16} ry={27} fill={skin} stroke={INK} strokeWidth={LINE} /><ellipse cx={narrow ? 286 : 296} cy={272} rx={16} ry={27} fill={skin} stroke={INK} strokeWidth={LINE} /></>}
    <path d={narrow
      ? "M 200 128 C 256 128 284 172 284 236 C 284 300 276 346 258 376 C 242 400 222 412 200 412 C 178 412 158 400 142 376 C 124 346 116 300 116 236 C 116 172 144 128 200 128 Z"
      : "M 200 124 C 266 124 296 172 296 240 C 296 304 288 346 268 374 C 248 400 226 410 200 410 C 174 410 152 400 132 374 C 112 346 104 304 104 240 C 104 172 134 124 200 124 Z"}
      fill={skin} stroke={INK} strokeWidth={LINE} />
  </g>
);
const Brows: React.FC<{ color: string; y?: number; tilt?: number; w?: number }> = ({ color, y = 236, tilt = 0, w = 9 }) => (
  <g stroke={color} strokeWidth={w} strokeLinecap="round" fill="none">
    <path d={`M 136 ${y + 6} Q 160 ${y - 6} 186 ${y + tilt}`} />
    <path d={`M 264 ${y + 6} Q 240 ${y - 6} 214 ${y + tilt}`} />
  </g>
);
const Nose: React.FC<{ skin: string; wide?: number }> = ({ skin, wide = 0 }) => (
  <g>
    <path d={`M 195 266 C 194 288 ${188 - wide * 4} 304 ${182 - wide * 4} 316 C ${184 - wide * 4} 330 ${216 + wide * 4} 330 ${218 + wide * 4} 316 C 212 304 206 288 205 266`} fill={skin} stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
    <path d={`M ${186 - wide * 4} 320 q 6 5 10 0 M ${204 + wide * 4} 320 q 6 5 10 0`} stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
  </g>
);

// King Idris I -------------------------------------------------------------------------------------------------
export const Idris: React.FC<Base> = ({ blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#c99a74", SHADE = "#a87a56";
  const open = 11 * (1 - Math.min(1, Math.max(0, blink)));
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      {/* cane */}
      <path d="M 330 612 L 340 768" stroke="#5a3a22" strokeWidth={10} strokeLinecap="round" />
      <path d="M 316 610 Q 330 590 344 608" stroke="#5a3a22" strokeWidth={10} fill="none" strokeLinecap="round" />
      {/* white gown to the feet */}
      <path d="M 200 398 C 280 398 300 480 300 560 L 310 760 L 90 760 L 100 560 C 100 480 120 398 200 398 Z" fill="#f4efe2" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <g fill={INK}><ellipse cx={160} cy={766} rx={22} ry={9} /><ellipse cx={240} cy={766} rx={22} ry={9} /></g>
      {/* dark-brown cloak, open at the front */}
      <path d="M 122 410 C 76 470 70 620 66 768 L 156 768 L 170 470 Z" fill="#3e2a1e" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 278 410 C 324 470 330 620 334 768 L 244 768 L 230 470 Z" fill="#3e2a1e" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <Arms color="#3e2a1e" skin={SKIN} wave={wave} />
      <Head skin={SKIN} shade={SHADE} narrow />
      {/* hollow cheeks, deep lines: he was 79 in 1969 */}
      <path d="M 134 300 Q 146 336 164 346 M 266 300 Q 254 336 236 346" stroke={SHADE} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <path d="M 162 196 Q 200 190 238 196 M 166 210 Q 200 205 234 210" stroke={SHADE} strokeWidth={2.5} fill="none" strokeLinecap="round" />
      {/* tall dark-red cap */}
      <path d="M 128 196 L 136 92 C 170 80 230 80 264 92 L 272 196 C 230 186 170 186 128 196 Z" fill="#6a1f22" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 136 104 C 170 94 230 94 264 104" stroke="#4e1416" strokeWidth={5} fill="none" />
      <Brows color="#e8e2d6" y={238} w={8} />
      {eyesAt(open, look * 4)}
      {/* round dark-rimmed glasses */}
      <g fill="none" stroke="#1a1410" strokeWidth={5}>
        <circle cx={158} cy={264} r={27} /><circle cx={242} cy={264} r={27} />
        <path d="M 185 262 Q 200 255 215 262 M 131 260 L 116 254 M 269 260 L 284 254" />
      </g>
      <Nose skin={SKIN} />
      {/* short white beard and moustache */}
      <path d="M 132 330 C 134 380 166 420 200 424 C 234 420 266 380 268 330 C 258 352 240 366 226 368 C 214 362 186 362 174 368 C 160 366 142 352 132 330 Z" fill="#efeae0" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 170 344 C 182 336 194 338 200 342 C 206 338 218 336 230 344 C 222 350 210 350 200 348 C 190 350 178 350 170 344 Z" fill="#f4f1ea" stroke={INK} strokeWidth={3} />
      {mouthAt(Math.min(1, talk), 360, "none", 14)}
      <g stroke="#cfc8bb" strokeWidth={2.5} strokeLinecap="round">{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${152 + i * 10} ${384 + (i % 3) * 8} q 1 6 -1 12`} />)}</g>
    </svg>
  );
};

// Mahmoud Jibril (bust) ----------------------------------------------------------------------------------------
export const Jibril: React.FC<Base> = ({ blink = 0, talk = 0, look = 0, height = 800 }) => {
  const SKIN = "#c7946c", SHADE = "#a5734f";
  const open = 12 * (1 - Math.min(1, Math.max(0, blink)));
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <path d="M 200 405 C 320 405 352 490 356 600 L 360 800 L 40 800 L 44 600 C 48 490 80 405 200 405 Z" fill="#2a2d33" stroke={INK} strokeWidth={LINE} />
      <path d="M 162 404 L 200 520 L 238 404 Z" fill="#f2f2ee" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 190 420 L 210 420 L 218 640 L 200 662 L 182 640 Z" fill="#6c7a8a" stroke={INK} strokeWidth={3} />
      <path d="M 158 404 L 196 540 L 150 470 L 122 430 Z" fill="#22252a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 242 404 L 204 540 L 250 470 L 278 430 Z" fill="#22252a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <Head skin={SKIN} shade={SHADE} />
      {/* bald crown with a shine; short grey hair at the sides and back */}
      <ellipse cx={176} cy={160} rx={34} ry={14} fill="#fff" opacity={0.2} />
      <path d="M 104 270 C 98 220 106 186 122 168 C 128 196 128 230 122 270 Z M 296 270 C 302 220 294 186 278 168 C 272 196 272 230 278 270 Z" fill="#9c9a96" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 150 200 Q 200 192 250 200" stroke={SHADE} strokeWidth={2.5} fill="none" />
      <Brows color="#6e6a64" y={238} w={9} />
      {eyesAt(open, look * 4)}
      {/* rectangular glasses */}
      <g fill="none" stroke="#2a2a2a" strokeWidth={4.5}>
        <rect x={128} y={246} width={60} height={38} rx={8} /><rect x={212} y={246} width={60} height={38} rx={8} />
        <path d="M 188 262 Q 200 256 212 262 M 128 258 L 108 252 M 272 258 L 292 252" />
      </g>
      <Nose skin={SKIN} wide={0.6} />
      <path d="M 134 304 Q 142 336 162 350 M 266 304 Q 258 336 238 350" stroke={SHADE} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      {/* grey moustache */}
      <path d="M 164 342 C 178 330 194 334 200 340 C 206 334 222 330 236 342 C 226 352 212 350 200 348 C 188 350 174 352 164 342 Z" fill="#8a8680" stroke={INK} strokeWidth={3} />
      {mouthAt(Math.min(1, talk), 364, "#8a4e3e", 18)}
    </svg>
  );
};

// Barack Obama (bust) ------------------------------------------------------------------------------------------
export const Obama: React.FC<Base & { smile?: number }> = ({ blink = 0, talk = 0, look = 0, smile = 0, height = 800 }) => {
  const SKIN = "#8a5a3c", SHADE = "#6e4429";
  const open = 12 * (1 - Math.min(1, Math.max(0, blink)));
  const m = Math.min(1, Math.max(0, talk));
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <path d="M 200 405 C 320 405 352 490 356 600 L 360 800 L 40 800 L 44 600 C 48 490 80 405 200 405 Z" fill="#1d2230" stroke={INK} strokeWidth={LINE} />
      <path d="M 162 404 L 200 520 L 238 404 Z" fill="#f4f6f8" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 190 420 L 210 420 L 218 640 L 200 662 L 182 640 Z" fill="#2f5fa8" stroke={INK} strokeWidth={3} />
      <path d="M 158 404 L 196 540 L 150 470 L 122 430 Z" fill="#171b26" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 242 404 L 204 540 L 250 470 L 278 430 Z" fill="#171b26" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <rect x={262} y={478} width={20} height={13} fill="#fff" stroke={INK} strokeWidth={1.5} /><rect x={262} y={478} width={9} height={7} fill="#2c4a8a" />
      <path d="M 172 360 L 172 404 L 228 404 L 228 360 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      {/* big ears */}
      <ellipse cx={100} cy={270} rx={24} ry={34} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <ellipse cx={300} cy={270} rx={24} ry={34} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 200 128 C 262 128 290 172 290 240 C 290 304 282 346 262 374 C 244 400 224 410 200 410 C 176 410 156 400 138 374 C 118 346 110 304 110 240 C 110 172 138 128 200 128 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* short hair greying at the temples */}
      <path d="M 112 228 C 106 168 146 124 200 122 C 254 124 294 168 288 228 C 280 196 262 176 240 170 C 214 164 186 164 160 170 C 138 176 120 196 112 228 Z" fill="#2b2522" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 114 214 C 116 196 124 184 136 176 M 286 214 C 284 196 276 184 264 176" stroke="#8d8782" strokeWidth={8} strokeLinecap="round" fill="none" />
      <Brows color="#241c18" y={234} w={9} tilt={-smile * 3} />
      {eyesAt(open, look * 4, "#2a1a10", 262)}
      <Nose skin={SKIN} wide={1} />
      <path d="M 140 300 Q 150 336 170 350 M 260 300 Q 250 336 230 350" stroke={SHADE} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      {m > 0.05 ? (
        <ellipse cx={200} cy={362 + m * 4} rx={20} ry={4 + m * 11} fill="#3a1410" stroke={INK} strokeWidth={3.5} />
      ) : smile > 0.3 ? (
        <g><path d="M 168 352 Q 200 382 232 352 Z" fill="#fff" stroke={INK} strokeWidth={4} strokeLinejoin="round" /></g>
      ) : (
        <path d="M 176 358 Q 200 366 224 358" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
      )}
    </svg>
  );
};

// a female bodyguard ("Amazonian guard") -------------------------------------------------------------------------
export const Amazon: React.FC<Base & { glasses?: boolean; rifle?: boolean }> = ({ blink = 0, talk = 0, look = 0, wave = 0, glasses = true, rifle = true, height = 800 }) => {
  const SKIN = "#b8845e", SHADE = "#966442";
  const open = 12 * (1 - Math.min(1, Math.max(0, blink)));
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <Legs color="#5c6440" />
      {/* hair in a bun behind */}
      <circle cx={200} cy={150} r={46} fill="#17110e" stroke={INK} strokeWidth={4} />
      <Torso fill="#6b7448" />
      {/* uniform: belt, chest pockets, epaulettes */}
      <path d="M 200 420 L 200 640" stroke="#4e5534" strokeWidth={4} />
      {[132, 222].map((x) => <g key={x}><rect x={x} y={470} width={46} height={42} rx={4} fill="none" stroke="#4e5534" strokeWidth={4} /><path d={`M ${x} 482 h 46`} stroke="#4e5534" strokeWidth={4} /></g>)}
      <rect x={96} y={590} width={208} height={18} fill="#2a2a22" stroke={INK} strokeWidth={3} />
      <rect x={188} y={588} width={24} height={22} fill="#c9a640" stroke={INK} strokeWidth={3} />
      <Arms color="#6b7448" skin={SKIN} wave={wave} />
      {rifle && <Rifle x={92} y={590} rot={-24} />}
      <Head skin={SKIN} shade={SHADE} narrow />
      {/* hair pulled back, under the beret */}
      <path d="M 118 250 C 110 190 140 150 200 148 C 260 150 290 190 282 250 C 270 214 250 196 200 194 C 150 196 130 214 118 250 Z" fill="#17110e" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {/* red beret, pulled to one side, with a gold badge */}
      <path d="M 104 186 C 100 140 160 112 222 116 C 290 120 318 154 304 178 C 270 168 200 166 140 186 C 126 190 112 192 104 186 Z" fill="#b3261e" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 120 186 C 170 170 240 166 300 176" stroke="#7a1913" strokeWidth={6} fill="none" />
      <circle cx={150} cy={168} r={11} fill="#d4af37" stroke={INK} strokeWidth={3} />
      <Brows color="#17110e" y={238} w={7} />
      {glasses ? (
        <g>
          <path d="M 126 252 C 126 242 190 240 190 252 C 190 276 180 288 158 288 C 136 288 126 276 126 252 Z" fill="#141414" stroke={INK} strokeWidth={4} />
          <path d="M 274 252 C 274 242 210 240 210 252 C 210 276 220 288 242 288 C 264 288 274 276 274 252 Z" fill="#141414" stroke={INK} strokeWidth={4} />
          <path d="M 190 252 Q 200 246 210 252" stroke="#888" strokeWidth={4} fill="none" />
        </g>
      ) : eyesAt(open, look * 4)}
      <Nose skin={SKIN} />
      {talk > 0.05 ? mouthAt(talk, 362) : <g><path d="M 178 360 C 188 350 196 352 200 355 C 204 352 212 350 222 360 C 210 362 190 362 178 360 Z" fill="#b3313a" stroke={INK} strokeWidth={3} /><path d="M 180 360 C 188 374 212 374 220 360 C 210 363 190 363 180 360 Z" fill="#c8434a" stroke={INK} strokeWidth={3} /></g>}
      <circle cx={114} cy={302} r={7} fill="#d4af37" stroke={INK} strokeWidth={2} /><circle cx={286} cy={302} r={7} fill="#d4af37" stroke={INK} strokeWidth={2} />
      {glasses && <path d="M 130 248 l -8 -6 M 140 244 l -5 -8 M 270 248 l 8 -6 M 260 244 l 5 -8" stroke={INK} strokeWidth={3} strokeLinecap="round" />}
    </svg>
  );
};

// a 2011 rebel fighter -----------------------------------------------------------------------------------------
export const Rebel: React.FC<Base & { tone?: number; rifle?: boolean; beard?: boolean }> = ({ blink = 0, talk = 0, look = 0, wave = 0, tone = 0, rifle = true, beard = true, height = 800 }) => {
  const SKIN = ["#c08a62", "#a87452", "#d2a07a"][Math.round(tone * 2)], SHADE = "#8e5e3e";
  const open = 12 * (1 - Math.min(1, Math.max(0, blink)));
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <Legs color="#6e6a4a" shoe="#3a2e22" />
      <Torso fill="#5d6a3e" />
      <path d="M 170 402 Q 200 430 230 402" fill="none" stroke="#4a5530" strokeWidth={5} />
      <Arms color="#5d6a3e" skin={SKIN} wave={wave} vSign />
      {rifle && <Rifle x={130} y={600} rot={-18} />}
      <Head skin={SKIN} shade={SHADE} />
      {/* short black hair */}
      <path d="M 106 230 C 100 168 142 124 200 122 C 258 124 300 168 294 230 C 282 196 254 178 200 176 C 146 178 118 196 106 230 Z" fill="#1a1411" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {/* the tricolour headband: red, black, green */}
      <g>
        <path d="M 102 206 C 150 186 250 186 298 206 L 298 216 C 250 196 150 196 102 216 Z" fill="#c8202f" />
        <path d="M 102 216 C 150 196 250 196 298 216 L 298 228 C 250 208 150 208 102 228 Z" fill="#111" />
        <path d="M 102 228 C 150 208 250 208 298 228 L 298 238 C 250 218 150 218 102 238 Z" fill="#1f8a3a" />
        <path d="M 102 206 C 150 186 250 186 298 206 L 298 238 C 250 218 150 218 102 238 Z" fill="none" stroke={INK} strokeWidth={3} />
        <path d="M 298 214 L 330 240 L 322 250 Z" fill="#111" stroke={INK} strokeWidth={3} />
      </g>
      <Brows color="#1a1411" y={244} w={9} />
      {eyesAt(open, look * 4, "#24160e", 270)}
      <Nose skin={SKIN} wide={0.4} />
      {beard && <path d="M 112 290 C 114 360 150 412 200 414 C 250 412 286 360 288 290 C 278 336 254 352 232 354 C 222 346 178 346 168 354 C 146 352 122 336 112 290 Z" fill="#241a14" opacity={0.85} stroke={INK} strokeWidth={3} />}
      {mouthAt(Math.min(1, talk), 362, "#8a4e3e", 18)}
    </svg>
  );
};

// a Gaddafi soldier --------------------------------------------------------------------------------------------
export const Loyalist: React.FC<Base> = ({ blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#b88660", SHADE = "#946240";
  const open = 12 * (1 - Math.min(1, Math.max(0, blink)));
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <Legs color="#3f5a34" />
      <Torso fill="#4a6a3c" />
      <path d="M 200 420 L 200 640" stroke="#344c2a" strokeWidth={4} />
      {[132, 222].map((x) => <rect key={x} x={x} y={470} width={46} height={42} rx={4} fill="none" stroke="#344c2a" strokeWidth={4} />)}
      <rect x={96} y={590} width={208} height={18} fill="#2a2a22" stroke={INK} strokeWidth={3} />
      <Arms color="#4a6a3c" skin={SKIN} wave={wave} />
      <Rifle x={92} y={590} rot={-24} />
      <Head skin={SKIN} shade={SHADE} />
      <path d="M 106 230 C 100 168 142 124 200 122 C 258 124 300 168 294 230 C 282 196 254 178 200 176 C 146 178 118 196 106 230 Z" fill="#1a1411" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {/* green beret */}
      <path d="M 98 194 C 92 146 156 116 222 120 C 292 124 318 158 304 184 C 268 172 196 172 132 192 C 118 196 104 198 98 194 Z" fill="#2f6a2a" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <circle cx={146} cy={172} r={11} fill="#d4af37" stroke={INK} strokeWidth={3} />
      <Brows color="#1a1411" y={240} w={9} tilt={6} />
      {eyesAt(open, look * 4)}
      <Nose skin={SKIN} wide={0.3} />
      <path d="M 164 340 C 178 330 194 334 200 340 C 206 334 222 330 236 340 C 226 350 212 348 200 346 C 188 348 174 350 164 340 Z" fill="#1a1411" stroke={INK} strokeWidth={3} />
      {mouthAt(Math.min(1, talk), 362, "#8a4e3e", 18)}
    </svg>
  );
};

// the two flags ------------------------------------------------------------------------------------------------
export const LibyaFlag: React.FC<{ w: number; t?: number; kind: "green" | "kingdom"; pole?: boolean }> = ({ w, t = 0, kind, pole = true }) => {
  const h = w * 0.5;
  const wv = (x: number) => Math.sin(t * 3 + x / 60) * (x / w) * 10;
  const band = (y0: number, y1: number) => `M 0 ${y0} C ${w * 0.33} ${y0 + wv(w * 0.33)} ${w * 0.66} ${y0 + wv(w * 0.66)} ${w} ${y0 + wv(w)} L ${w} ${y1 + wv(w)} C ${w * 0.66} ${y1 + wv(w * 0.66)} ${w * 0.33} ${y1 + wv(w * 0.33)} 0 ${y1} Z`;
  return (
    <svg width={w + (pole ? 30 : 0)} height={h + 40} viewBox={`${pole ? -30 : 0} -20 ${w + (pole ? 30 : 0)} ${h + 40}`} style={{ overflow: "visible" }}>
      {pole && <path d={`M -12 -20 V ${h * 2.2}`} stroke="#5a4a3a" strokeWidth={12} strokeLinecap="round" />}
      {kind === "green" ? (
        <path d={band(0, h)} fill="#1f9a3a" />
      ) : (
        <g>
          <path d={band(0, h * 0.25)} fill="#e2232e" />
          <path d={band(h * 0.25, h * 0.75)} fill="#111" />
          <path d={band(h * 0.75, h)} fill="#239e46" />
          <g transform={`translate(${w / 2} ${h / 2 + wv(w / 2)})`}>
            <circle cx={-h * 0.03} cy={0} r={h * 0.17} fill="#fff" />
            <circle cx={h * 0.015} cy={0} r={h * 0.14} fill="#111" />
            <path d={Array.from({ length: 5 }, (_, i) => { const a = -Math.PI / 2 + (i * 4 * Math.PI) / 5; return `${i ? "L" : "M"} ${h * 0.1 + Math.cos(a) * h * 0.075} ${Math.sin(a) * h * 0.075}`; }).join(" ") + " Z"} fill="#fff" />
          </g>
        </g>
      )}
      <path d={band(0, h)} fill="none" stroke={INK} strokeWidth={4} />
    </svg>
  );
};

// a US official in a dark suit (receives the weapons programme in 2003) ----------------------------------------
export const USOfficial: React.FC<Base & { tone?: number; hair?: "grey" | "brown" | "bald"; glasses?: boolean; tie?: string }> = ({ blink = 0, talk = 0, look = 0, wave = 0, tone = 0, hair = "brown", glasses = false, tie = "#b8282f", height = 800 }) => {
  const SKIN = ["#f0c8a4", "#e2b48e", "#b07a52"][Math.round(tone * 2)], SHADE = "#c99a74";
  const open = 12 * (1 - Math.min(1, Math.max(0, blink)));
  const HC = hair === "grey" ? "#b9b4ac" : "#5a3e2a";
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <Legs color="#22283a" shoe="#111" />
      <Torso fill="#2a3146" />
      {/* shirt + tie + lapels */}
      <path d="M 168 404 L 200 520 L 232 404 Z" fill="#f4f4f0" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 192 410 L 208 410 L 214 500 L 200 520 L 186 500 Z" fill={tie} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <path d="M 166 404 L 150 470 L 184 450 L 200 524 M 234 404 L 250 470 L 216 450 L 200 524" fill="none" stroke="#1a1f2e" strokeWidth={5} strokeLinejoin="round" />
      <path d="M 120 470 L 168 470" stroke="#f4f4f0" strokeWidth={6} />
      <circle cx={262} cy={460} r={9} fill="#2a4fa0" stroke="#d4af37" strokeWidth={3} />
      <Arms color="#2a3146" skin={SKIN} wave={wave} />
      <Head skin={SKIN} shade={SHADE} />
      {hair !== "bald" ? (
        <path d="M 108 236 C 98 166 146 124 204 124 C 262 126 300 166 292 232 C 286 204 270 186 246 182 C 214 178 190 196 150 190 C 128 196 114 212 108 236 Z" fill={HC} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      ) : (
        <path d="M 108 250 C 104 226 110 206 120 196 L 128 252 Z M 292 250 C 296 226 290 206 280 196 L 272 252 Z" fill="#9a948c" stroke={INK} strokeWidth={3} />
      )}
      <Brows color={hair === "grey" ? "#8a857e" : "#3a2a1e"} y={240} w={8} />
      {eyesAt(open, look * 4, "#3a5a7a", 268)}
      {glasses && <g fill="none" stroke={INK} strokeWidth={5}><rect x={136} y={244} width={54} height={42} rx={12} /><rect x={210} y={244} width={54} height={42} rx={12} /><path d="M 190 262 H 210" /></g>}
      <Nose skin={SKIN} wide={0} />
      {mouthAt(Math.min(1, talk), 362, "#a65a4e", 18)}
    </svg>
  );
};
