import React from "react";
import { Arms, Brow, Eyes, Legs, Mouth, Suit, torsoPath } from "./SyriaCast";
import { AK } from "./BinLadenCast";
import { Box, Ears, Neck } from "./BagramCast";

// Cast for the Anwar Sadat video (V16). Same 400x800 box as the other rigs (feet at y≈766); all take
// blink/talk/look/wave/height.
//   Shah     — Mohammad Reza Pahlavi. The likeness: long narrow face, strong chin, long high-bridged aquiline nose,
//              deep-set dark eyes under thick straight brows, thin tight lips, hair slicked straight back from a
//              receding M-shaped hairline, fairly large ears.
//              variant "flight" (16 Jan 1979, Mehrabad: dark overcoat over a dark suit, hair dark with grey temples,
//              wet eyes), "exile" (1980, Cairo: gaunt with cancer, hollow cheeks, hair gone silver, light-grey suit).
//   Farah    — Farah Pahlavi at the departure: dark bouffant hair, dark coat.
//   Sadat    — Anwar Sadat. The likeness: dark brown skin, long lean face with high cheekbones, broad nose, short neat
//              moustache, bald crown with short hair at the sides, the dark prayer mark (zebiba) on the forehead, pipe.
//              variant "young" (1942–52 officer: full black hair, khaki uniform, Sam Browne belt), "suit" (president,
//              1977), "parade" (6 Oct 1981: dark-blue field-marshal uniform, gold epaulettes, sash, medals, peaked cap).
//   Nasser   — Gamal Abdel Nasser: big, broad face, black hair greying at the temples combed back from a high forehead,
//              heavy black brows, large nose, thick moustache, wide smile, dark suit.
//   Mubarak  — Hosni Mubarak in 1981: full round face, heavy jaw, black hair combed back, heavy-lidded eyes, no
//              moustache, thick lips; light blue-grey air-force uniform.
//   Begin    — Menachem Begin: bald dome with a grey fringe, thick black round glasses, big ears, thin face, dark suit.
//   Islambouli — Lt Khalid al-Islambouli, the assassin (1981): young, thin moustache, Egyptian army olive uniform,
//              black beret, AK.

const INK = "#1d1512";
const LINE = 6;
type Base = { blink?: number; talk?: number; look?: number; wave?: number; height?: number };
type Mood = "neutral" | "smile" | "stern" | "scared";
const cl = (v: number) => Math.min(1, Math.max(0, v));

// a long high-bridged nose with a small hump (the Shah), or a broad short one (Sadat)
const LongNose: React.FC<{ skin: string; y?: number; len?: number; w?: number }> = ({ skin, y = 252, len = 84, w = 1 }) => (
  <g>
    <path d={`M 195 ${y} C 196 ${y + len * 0.35} ${200 - 9 * w} ${y + len * 0.65} ${200 - 15 * w} ${y + len * 0.86} C ${200 - 18 * w} ${y + len} ${200 - 8 * w} ${y + len + 8} 200 ${y + len + 5} C ${200 + 8 * w} ${y + len + 8} ${200 + 18 * w} ${y + len} ${200 + 15 * w} ${y + len * 0.86} C ${200 + 11 * w} ${y + len * 0.7} 206 ${y + len * 0.4} 205 ${y}`} fill={skin} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
    <path d={`M 197 ${y + len * 0.28} q 6 5 2 ${len * 0.22}`} stroke={INK} strokeWidth={2.5} fill="none" opacity={0.45} />
    <path d={`M ${200 - 12 * w} ${y + len + 1} q 5 -4 8 0 M ${200 + 4 * w} ${y + len + 1} q 4 -4 8 0`} stroke={INK} strokeWidth={2.5} fill="none" opacity={0.5} />
  </g>
);
const BroadNose: React.FC<{ skin: string; y?: number }> = ({ skin, y = 262 }) => (
  <g>
    <path d={`M 194 ${y} C 194 ${y + 30} 184 ${y + 44} 172 ${y + 58} C 170 ${y + 72} 186 ${y + 76} 200 ${y + 72} C 214 ${y + 76} 230 ${y + 72} 228 ${y + 58} C 216 ${y + 44} 206 ${y + 30} 206 ${y}`} fill={skin} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
    <path d={`M 182 ${y + 66} q 8 -6 12 0 M 206 ${y + 66} q 4 -6 12 0`} stroke={INK} strokeWidth={2.5} fill="none" opacity={0.5} />
  </g>
);
const Tears: React.FC<{ y: number; dx: number }> = ({ y, dx }) => (
  <g fill="#bfe0f4" stroke="#5a8ab0" strokeWidth={2}>
    <path d={`M ${200 - dx + 6} ${y + 12} q -6 12 0 18 q 6 -6 0 -18 Z`} />
    <path d={`M ${200 + dx - 6} ${y + 12} q -6 14 0 22 q 6 -8 0 -22 Z`} />
  </g>
);
const Overcoat: React.FC<{ c: string; lapel: string }> = ({ c, lapel }) => (
  <g>
    <path d="M 200 396 C 300 396 318 484 314 570 L 318 720 L 82 720 L 86 570 C 82 484 100 396 200 396 Z" fill={c} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
    <path d="M 170 402 L 200 492 L 230 402 Z" fill="#f4f4f0" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M 193 412 L 207 412 L 211 490 L 200 504 L 189 490 Z" fill="#1d2030" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    <path d="M 160 400 L 138 480 L 176 470 L 200 540 Z M 240 400 L 262 480 L 224 470 L 200 540 Z" fill={lapel} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M 200 540 L 204 720" stroke={INK} strokeWidth={3} opacity={0.5} />
    {[570, 620, 670].map((y) => <circle key={y} cx={186} cy={y} r={6} fill="#111" />)}
    <path d="M 116 600 L 160 600 M 240 600 L 284 600" stroke={INK} strokeWidth={3} opacity={0.4} />
  </g>
);
const PeakedCap: React.FC<{ c: string; band: string; gold?: boolean; y?: number }> = ({ c, band, gold, y = 0 }) => (
  <g transform={`translate(0 ${y})`}>
    <path d="M 108 176 C 96 132 140 106 200 104 C 262 106 306 132 294 176 Z" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <rect x={112} y={168} width={176} height={32} rx={6} fill={band} stroke={INK} strokeWidth={4} />
    <path d="M 116 198 C 140 232 260 232 284 198 C 260 214 140 214 116 198 Z" fill="#111" stroke={INK} strokeWidth={4} />
    {gold && <path d="M 130 210 C 160 222 240 222 270 210" stroke="#d4af37" strokeWidth={5} fill="none" />}
    <g transform="translate(200 160)"><path d="M -18 -6 Q 0 -30 18 -6 Q 0 4 -18 -6 Z" fill="#d4af37" stroke={INK} strokeWidth={2.5} /><circle r={7} fill="#d4af37" stroke={INK} strokeWidth={2} cy={8} /></g>
  </g>
);

// Mohammad Reza Shah ------------------------------------------------------------------------------------------------
export const Shah: React.FC<Base & { variant?: "flight" | "exile" | "uniform" | "suit"; mood?: Mood; tears?: boolean }> = ({ variant = "flight", mood = "neutral", tears = false, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const exile = variant === "exile";
  const SKIN = exile ? "#dcc0a4" : "#d6b08e", SHADE = exile ? "#b89a7e" : "#b08a6a";
  const HAIR = exile ? "#b8b6b0" : "#2e2a28", STRAND = exile ? "#8a8884" : "#56504a", TEMPLE = exile ? "#dcdad4" : "#8e8a84";
  const BROW = exile ? "#6a6660" : "#1e1a18";
  const open = 10 * (1 - cl(blink));
  const g = exile ? 6 : 0; // gaunt: narrower cheeks and jaw
  return (
    <Box height={height}>
      {variant === "flight" && <g><Legs color="#1e2028" slim /><Overcoat c="#22252e" lapel="#1a1c24" /><Arms color="#22252e" skin={SKIN} wave={wave} cuff="#f4f4f0" slim /></g>}
      {exile && <g><Legs color="#8a8c90" slim /><Suit jacket="#9a9ca0" lapel="#8a8c90" tie="#3a3a4a" slim /><Arms color="#9a9ca0" skin={SKIN} wave={wave} cuff="#f4f4f0" slim /></g>}
      {variant === "suit" && <g><Legs color="#1c1e26" slim /><Suit jacket="#22252e" lapel="#1c1f26" tie="#8a1e26" slim />{[124, 148, 252, 276].map((x) => <path key={x} d={`M ${x} 430 L ${x + (x < 200 ? -10 : 10)} 660`} stroke="#3a3e4a" strokeWidth={2} opacity={0.7} />)}<Arms color="#22252e" skin={SKIN} wave={wave} cuff="#f4f4f0" slim /></g>}
      {variant === "uniform" && (
        <g>
          <Legs color="#5e5a44" shoe="#0e0c0a" slim />
          <path d={torsoPath(true)} fill="#6e6a4e" stroke={INK} strokeWidth={LINE} />
          {/* high collar with gold oak-leaf embroidery */}
          <path d="M 166 398 L 168 426 L 200 438 L 232 426 L 234 398 Z" fill="#6e6a4e" stroke={INK} strokeWidth={4} />
          <path d="M 172 414 q 8 -8 14 0 q 8 -8 14 0 q 8 -8 14 0 q 8 -8 14 0" stroke="#d4af37" strokeWidth={3} fill="none" />
          <path d="M 200 438 L 200 672" stroke="#4e4a34" strokeWidth={3} />
          {[470, 520, 570, 620].map((y) => <circle key={y} cx={200} cy={y} r={6} fill="#d4af37" stroke={INK} strokeWidth={1.5} />)}
          {/* light-blue sash of the Order of Pahlavi, from the right shoulder */}
          <path d="M 270 412 L 128 640" stroke="#7ab0dc" strokeWidth={24} />
          <path d="M 270 412 L 128 640" stroke="#4a80b0" strokeWidth={3} strokeDasharray="1 0" opacity={0.5} />
          {/* gold aiguillette from the right shoulder */}
          <path d="M 262 410 C 250 460 236 480 222 488 M 270 414 C 262 470 248 494 230 500" stroke="#e0bc48" strokeWidth={5} fill="none" />
          <path d="M 224 488 l -4 18 M 232 500 l -4 18" stroke="#e0bc48" strokeWidth={5} strokeLinecap="round" />
          {/* medals hanging on ribbons over the left breast, an order star below */}
          {Array.from({ length: 6 }, (_, i) => {
            const x = 116 + i * 13, c = ["#c4161c", "#1f7a4a", "#2a4aa8", "#e8d24a", "#7a1a5a", "#e8e8e8"][i];
            return <g key={i}><rect x={x} y={448} width={11} height={22} fill={c} stroke={INK} strokeWidth={1.5} /><circle cx={x + 5.5} cy={478} r={6.5} fill={i % 2 ? "#c8c8c8" : "#d4af37"} stroke={INK} strokeWidth={1.5} /></g>;
          })}
          <g transform="translate(150 540)">{Array.from({ length: 8 }, (_, i) => <path key={i} d="M 0 0 L -5 -22 L 5 -22 Z" fill="#e8e0c8" stroke={INK} strokeWidth={1.5} transform={`rotate(${i * 45})`} />)}<circle r={9} fill="#2a4aa8" stroke="#d4af37" strokeWidth={3} /></g>
          <path d="M 104 600 H 296" stroke="#4a3a24" strokeWidth={14} />
          <rect x={186} y={591} width={28} height={18} rx={3} fill="#d4af37" stroke={INK} strokeWidth={2} />
          {/* gold epaulettes with fringe */}
          {[[96, 400], [238, 400]].map(([x, y], i) => <g key={i}><path d={`M ${x} ${y + 16} Q ${x + 33} ${y - 6} ${x + 66} ${y + 16} L ${x + 62} ${y + 24} L ${x + 4} ${y + 24} Z`} fill="#d4af37" stroke={INK} strokeWidth={3} />{Array.from({ length: 7 }, (_, k) => <path key={k} d={`M ${x + 8 + k * 8.5} ${y + 24} v 12`} stroke="#c9a030" strokeWidth={3.5} />)}</g>)}
          <Arms color="#6e6a4e" skin={SKIN} wave={wave} cuff="#d4af37" slim />
        </g>
      )}
      <path d="M 176 360 L 176 406 L 224 406 L 224 360 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      {/* large ears, set high */}
      {[200 - 86 + g, 200 + 86 - g].map((x) => <g key={x}><ellipse cx={x} cy={262} rx={17} ry={33} fill={SKIN} stroke={INK} strokeWidth={LINE} /><path d={`M ${x + (x < 200 ? 5 : -5)} 246 q ${x < 200 ? -8 : 8} 16 0 32`} stroke={INK} strokeWidth={2.5} fill="none" opacity={0.5} /></g>)}
      {/* oval face, wide at the cheekbones, tapering to a firm chin with a small cleft */}
      <path d={`M 200 122 C 254 122 ${282 - g} 160 ${284 - g} 222 C ${286 - g} 282 ${278 - g * 1.5} 330 ${262 - g * 1.5} 370 C 248 404 226 428 200 430 C 174 428 152 404 ${138 + g * 1.5} 370 C ${122 + g * 1.5} 330 ${114 + g} 282 ${116 + g} 222 C ${118 + g} 160 146 122 200 122 Z`} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 200 414 L 200 426" stroke={SHADE} strokeWidth={3} strokeLinecap="round" />
      <path d="M 134 300 Q 146 292 162 300 M 266 300 Q 254 292 238 300" stroke={SHADE} strokeWidth={3} fill="none" opacity={0.8} />
      {exile && <path d="M 146 312 Q 152 348 170 362 M 254 312 Q 248 348 230 362" stroke={SHADE} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.8} />}
      {/* hair combed straight back with a soft wave: full and raised over the forehead, receding at the temples,
          short and grey at the sides */}
      <path d="M 116 232 C 102 150 132 72 200 64 C 270 72 298 150 284 232 C 282 200 278 172 270 156 C 258 146 244 146 232 156 C 220 146 208 148 200 160 C 190 150 176 146 166 156 C 154 146 140 146 130 156 C 122 172 118 200 116 232 Z" fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 118 228 C 118 204 122 186 132 168 L 140 234 Z M 282 228 C 282 204 278 186 268 168 L 260 234 Z" fill={TEMPLE} />
      {/* the wave: back-swept locks */}
      {[[140, 150, 150, 100, 186, 74], [164, 152, 170, 104, 200, 70], [196, 156, 198, 106, 222, 72], [226, 150, 228, 104, 246, 82], [252, 148, 254, 112, 262, 94]].map(([x0, y0, x1, y1, x2, y2], i) => <path key={i} d={`M ${x0} ${y0} C ${x0 - 6} ${y0 - 26} ${x1} ${y1} ${x2} ${y2}`} stroke={STRAND} strokeWidth={3.2} fill="none" strokeLinecap="round" />)}
      <path d="M 150 118 C 172 96 214 88 246 104" stroke="#fff" strokeWidth={5} opacity={exile ? 0.25 : 0.16} fill="none" strokeLinecap="round" />
      <path d="M 160 196 Q 200 188 240 196" stroke={SHADE} strokeWidth={2.5} fill="none" opacity={0.6} />
      {/* thick, low, almost straight brows */}
      <path d={`M 128 ${mood === "stern" ? 234 : 238} C 142 228 166 226 184 ${mood === "stern" ? 236 : 232}`} stroke={BROW} strokeWidth={11} fill="none" strokeLinecap="round" />
      <path d={`M 272 ${mood === "stern" ? 234 : 238} C 258 228 234 226 216 ${mood === "stern" ? 236 : 232}`} stroke={BROW} strokeWidth={11} fill="none" strokeLinecap="round" />
      {/* deep-set, hooded eyes, a little close together */}
      <ellipse cx={162} cy={256} rx={21} ry={12} fill={SHADE} opacity={0.5} />
      <ellipse cx={238} cy={256} rx={21} ry={12} fill={SHADE} opacity={0.5} />
      <Eyes open={open * 0.95} px={look * 4} iris="#24180e" y={258} dx={37} rx={14} lid={1.2} bags={exile} mood={mood} />
      {tears && <Tears y={258} dx={37} />}
      {/* the big nose: long straight bridge, a hump, a heavy tip that droops over short nostrils */}
      <path d="M 193 250 C 193 276 189 296 186 312 C 180 324 176 334 180 344 C 186 352 194 356 200 360 C 206 356 214 352 220 344 C 224 334 220 324 214 312 C 211 296 207 276 207 250" fill={SKIN} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
      <path d="M 198 282 q 7 8 2 20" stroke={INK} strokeWidth={2.5} fill="none" opacity={0.45} />
      <path d="M 184 344 q 6 -5 10 2 M 206 346 q 4 -7 10 -2" stroke={INK} strokeWidth={2.5} fill="none" opacity={0.55} />
      <path d="M 158 334 Q 150 360 164 382 M 242 334 Q 250 360 236 382" stroke={SHADE} strokeWidth={3} fill="none" strokeLinecap="round" />
      {talk > 0.05 ? <Mouth m={cl(talk)} y={384} w={16} mood={mood} /> : (
        // thin straight lips, the corners slightly down
        <g><path d="M 174 386 Q 200 380 226 386" stroke="#7a4236" strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M 184 394 Q 200 398 216 394" stroke={SHADE} strokeWidth={3} fill="none" /></g>
      )}
    </Box>
  );
};

// Farah Pahlavi, 1979 ---------------------------------------------------------------------------------------------------
export const Farah: React.FC<Base & { mood?: Mood; coat?: string; tears?: boolean }> = ({ mood = "neutral", coat = "#2a2630", tears = false, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#e4c4a8", SHADE = "#c4a084";
  const open = 11 * (1 - cl(blink));
  return (
    <Box height={height}>
      <path d="M 176 690 L 172 760 M 224 690 L 228 760" stroke="#e4c4a8" strokeWidth={18} strokeLinecap="round" />
      <g fill="#111" stroke={INK} strokeWidth={2}><ellipse cx={168} cy={764} rx={18} ry={8} /><ellipse cx={232} cy={764} rx={18} ry={8} /></g>
      {/* dark belted coat, knee length */}
      <path d="M 200 398 C 284 398 300 480 296 560 L 312 700 L 88 700 L 104 560 C 100 480 116 398 200 398 Z" fill={coat} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 104 580 H 296" stroke="#000" strokeOpacity={0.35} strokeWidth={14} />
      <path d="M 170 402 L 200 450 L 230 402" fill="#e4c4a8" stroke={INK} strokeWidth={3} />
      <Arms color={coat} skin={SKIN} wave={wave} slim />
      <path d="M 180 356 L 180 404 L 220 404 L 220 356 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      {/* the bouffant: full and dark, volume on top, framing the face */}
      <path d="M 100 300 C 76 190 118 92 200 88 C 282 92 324 190 300 300 C 296 330 286 352 270 360 L 262 250 C 240 214 160 214 138 250 L 130 360 C 114 352 104 330 100 300 Z" fill="#1e1612" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 200 128 C 256 128 278 172 278 236 C 278 300 268 346 250 374 C 236 394 218 402 200 402 C 182 402 164 394 150 374 C 132 346 122 300 122 236 C 122 172 144 128 200 128 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 122 226 C 124 158 176 124 236 132 C 268 140 282 168 280 204 C 258 168 214 154 172 166 C 146 176 130 196 122 226 Z" fill="#1e1612" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 150 170 C 180 150 230 146 262 162" stroke="#3a2e28" strokeWidth={3} fill="none" />
      <Brow color="#2a1c14" y={236} dx={38} w={6} tilt={-3} len={22} arch={8} />
      <Eyes open={open} px={look * 4} iris="#3a2414" y={260} dx={38} rx={14} mood={mood} />
      <path d="M 150 252 l -8 -6 M 250 252 l 8 -6" stroke={INK} strokeWidth={3} />
      <LongNose skin={SKIN} y={258} len={58} w={0.7} />
      {tears && <Tears y={260} dx={38} />}
      <Mouth m={cl(talk)} y={354} w={15} mood={mood} lip="#b0545a" />
      {talk <= 0.05 && <path d="M 182 354 Q 200 360 218 354" stroke="#a04a50" strokeWidth={6} fill="none" strokeLinecap="round" />}
      {/* pearl earrings */}
      <circle cx={122} cy={296} r={6} fill="#f4efe6" stroke={INK} strokeWidth={2} /><circle cx={278} cy={296} r={6} fill="#f4efe6" stroke={INK} strokeWidth={2} />
    </Box>
  );
};

// Anwar Sadat -----------------------------------------------------------------------------------------------------------
const Pipe = () => (
  <g>
    <path d="M 224 374 L 276 400" stroke="#2a1a10" strokeWidth={7} strokeLinecap="round" />
    <path d="M 268 392 L 268 432 Q 284 444 300 432 L 300 392 Z" fill="#6a3e22" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <ellipse cx={284} cy={392} rx={16} ry={5} fill="#2a1a10" stroke={INK} strokeWidth={3} />
  </g>
);
export const Sadat: React.FC<Base & { variant?: "young" | "suit" | "parade"; mood?: Mood; pipe?: boolean }> = ({ variant = "suit", mood = "neutral", pipe = false, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#9a6a4a", SHADE = "#7a5034";
  const young = variant === "young", parade = variant === "parade";
  const open = 10 * (1 - cl(blink));
  const HAIR = young ? "#141010" : "#3a3634";
  return (
    <Box height={height}>
      {young && (
        <g>
          <Legs color="#b09a6a" shoe="#3a2418" slim />
          <path d={torsoPath(true)} fill="#c2ab7a" stroke={INK} strokeWidth={LINE} />
          <path d="M 200 404 L 200 670" stroke="#7a6a44" strokeWidth={3} />
          {[[126, 456], [230, 456]].map(([x, y], i) => <rect key={i} x={x} y={y} width={44} height={36} rx={4} fill="#b09a6a" stroke={INK} strokeWidth={3} />)}
          <path d="M 120 410 L 270 600" stroke="#5a3418" strokeWidth={12} />
          <path d="M 108 600 H 292" stroke="#5a3418" strokeWidth={16} />
          <rect x={186} y={590} width={28} height={20} rx={3} fill="#c9a44a" stroke={INK} strokeWidth={2} />
          {[[120, 404], [244, 404]].map(([x, y], i) => <rect key={i} x={x} y={y} width={36} height={14} rx={4} fill="#b09a6a" stroke={INK} strokeWidth={3} />)}
          <Arms color="#c2ab7a" skin={SKIN} wave={wave} slim />
        </g>
      )}
      {variant === "suit" && (
        <g>
          <Legs color="#24262e" slim />
          <Suit jacket="#2c2f3a" lapel="#24272e" tie="#5a2a2e" slim />
          <Arms color="#2c2f3a" skin={SKIN} wave={wave} cuff="#f4f4f0" slim />
        </g>
      )}
      {parade && (
        <g>
          <Legs color="#141a2e" slim />
          <path d={torsoPath(true)} fill="#1a2140" stroke={INK} strokeWidth={LINE} />
          <path d="M 172 400 L 200 440 L 228 400" fill="#1a2140" stroke={INK} strokeWidth={4} />
          {/* gold collar braid, sash from the right shoulder, medals, buttons, belt */}
          <path d="M 172 400 L 200 440 L 228 400" fill="none" stroke="#d4af37" strokeWidth={5} />
          <path d="M 268 414 L 136 640" stroke="#1f7a4a" strokeWidth={22} />
          <path d="M 268 414 L 136 640" stroke="#e8d8a0" strokeWidth={3} strokeDasharray="10 8" />
          {Array.from({ length: 6 }, (_, i) => <rect key={i} x={130 + (i % 3) * 16} y={470 + Math.floor(i / 3) * 14} width={14} height={10} fill={["#c4161c", "#1f7a4a", "#d4af37"][i % 3]} stroke={INK} strokeWidth={1.5} />)}
          <circle cx={150} cy={522} r={11} fill="#d4af37" stroke={INK} strokeWidth={2.5} />
          {[470, 520, 570].map((y) => <circle key={y} cx={216} cy={y} r={5} fill="#d4af37" stroke={INK} strokeWidth={1.5} />)}
          <path d="M 108 606 H 292" stroke="#d4af37" strokeWidth={10} />
          {[[96, 404], [236, 404]].map(([x, y], i) => <path key={i} d={`M ${x} ${y + 14} Q ${x + 34} ${y - 4} ${x + 68} ${y + 14} L ${x + 64} ${y + 22} L ${x + 4} ${y + 22} Z`} fill="#d4af37" stroke={INK} strokeWidth={3} />)}
          <Arms color="#1a2140" skin={SKIN} wave={wave} cuff="#d4af37" slim />
        </g>
      )}
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={90} y={272} />
      {/* long lean face, high cheekbones, slightly narrow chin */}
      <path d="M 200 118 C 258 118 288 164 288 232 C 288 296 280 340 262 372 C 246 402 224 414 200 414 C 176 414 154 402 138 372 C 120 340 112 296 112 232 C 112 164 142 118 200 118 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 134 290 Q 146 282 160 290 M 266 290 Q 254 282 240 290" stroke={SHADE} strokeWidth={3} fill="none" opacity={0.8} />
      {young ? (
        // full black hair, short, parted on the left
        <path d="M 110 230 C 100 146 140 100 200 98 C 262 100 302 146 290 230 C 284 196 276 178 262 168 C 232 152 186 150 150 160 C 168 150 176 140 180 132 C 156 146 128 168 110 230 Z" fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      ) : !parade && (
        <g>
          {/* bald crown, short dark-grey hair kept at the sides and back */}
          <path d="M 110 250 C 104 206 110 178 124 160 C 132 176 136 200 136 250 Z M 290 250 C 296 206 290 178 276 160 C 268 176 264 200 264 250 Z" fill={HAIR} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 150 140 Q 172 128 190 130" stroke="#fff" strokeWidth={6} opacity={0.25} fill="none" strokeLinecap="round" />
          <path d="M 150 188 Q 200 178 250 188 M 158 206 Q 200 198 242 206" stroke={SHADE} strokeWidth={2.5} fill="none" opacity={0.7} />
        </g>
      )}
      {parade && (
        <g>
          <path d="M 112 250 C 108 220 112 200 120 186 L 136 250 Z M 288 250 C 292 220 288 200 280 186 L 264 250 Z" fill={HAIR} stroke={INK} strokeWidth={4} />
          <PeakedCap c="#1a2140" band="#1a2140" gold y={14} />
        </g>
      )}
      {/* the zebiba: the dark prayer mark on the forehead */}
      {!young && <ellipse cx={200} cy={parade ? 236 : 214} rx={13} ry={parade ? 6 : 9} fill="#5a3422" opacity={0.85} />}
      <Brow color="#1a120e" y={240} dx={40} w={8} tilt={mood === "stern" ? 6 : 0} len={24} arch={6} />
      <Eyes open={open} px={look * 4} iris="#1e140c" y={262} dx={40} rx={13} lid={young ? 0 : 1} bags={!young} mood={mood} />
      <BroadNose skin={SKIN} y={262} />
      <path d="M 156 320 Q 150 346 162 362 M 244 320 Q 250 346 238 362" stroke={SHADE} strokeWidth={3} fill="none" strokeLinecap="round" />
      {/* short neat moustache */}
      <path d="M 166 344 C 178 336 192 336 200 340 C 208 336 222 336 234 344 C 226 352 212 350 200 348 C 188 350 174 352 166 344 Z" fill={young ? "#141010" : "#2a2422"} stroke={INK} strokeWidth={2.5} />
      <Mouth m={cl(talk)} y={366} w={16} mood={mood} lip="#6a3a2e" />
      {pipe && talk <= 0.05 && <Pipe />}
    </Box>
  );
};

// Gamal Abdel Nasser ------------------------------------------------------------------------------------------------------
export const Nasser: React.FC<Base & { mood?: Mood }> = ({ mood = "smile", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#c8966e", SHADE = "#a4724e";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#22242c" />
      <Suit jacket="#2a2d36" lapel="#22252c" tie="#3a3a5a" broad />
      <Arms color="#2a2d36" skin={SKIN} wave={wave} cuff="#f4f4f0" />
      <path d="M 166 356 L 162 404 L 238 404 L 234 356 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      <Ears skin={SKIN} dx={104} y={270} />
      {/* big broad face, heavy jaw */}
      <path d="M 200 118 C 272 118 304 166 304 238 C 304 310 294 354 270 386 C 250 410 226 418 200 418 C 174 418 150 410 130 386 C 106 354 96 310 96 238 C 96 166 128 118 200 118 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* black hair combed straight back from a high forehead, grey at the temples */}
      <path d="M 100 224 C 90 140 134 92 200 90 C 266 92 310 140 300 224 C 296 196 288 176 276 160 C 240 146 160 146 124 160 C 112 176 104 196 100 224 Z" fill="#1c1816" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 102 222 C 104 196 112 176 124 162 L 128 230 Z M 298 222 C 296 196 288 176 276 162 L 272 230 Z" fill="#a8a49e" />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${146 + i * 27} 154 C ${148 + i * 26} 130 ${156 + i * 22} 110 ${172 + i * 14} 96`} stroke="#4a4440" strokeWidth={3} fill="none" />)}
      <path d="M 150 184 Q 200 174 250 184" stroke={SHADE} strokeWidth={2.5} fill="none" opacity={0.6} />
      <Brow color="#120e0c" y={232} dx={44} w={13} tilt={mood === "stern" ? 6 : 0} len={30} arch={6} />
      <Eyes open={open} px={look * 4} iris="#2a1a10" y={258} dx={44} rx={14} mood={mood} />
      <BroadNose skin={SKIN} y={256} />
      <path d="M 142 320 Q 132 350 148 372 M 258 320 Q 268 350 252 372" stroke={SHADE} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <path d="M 152 346 C 168 330 190 330 200 338 C 210 330 232 330 248 346 C 242 360 220 358 200 352 C 180 358 158 360 152 346 Z" fill="#1c1816" stroke={INK} strokeWidth={3} />
      <Mouth m={cl(talk)} y={374} w={22} mood={mood} />
    </Box>
  );
};

// Hosni Mubarak, 1981 -------------------------------------------------------------------------------------------------------
export const Mubarak: React.FC<Base & { mood?: Mood; old?: boolean; suit?: boolean }> = ({ mood = "neutral", old, suit, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#c89470", SHADE = "#a4704e";
  const open = 10 * (1 - cl(blink));
  const AF = "#7f93a8";
  return (
    <Box height={height}>
      {suit ? (
        <g><Legs color="#24262e" /><Suit jacket="#2c2f3a" lapel="#24272e" tie="#2a3a6a" broad /><Arms color="#2c2f3a" skin={SKIN} wave={wave} cuff="#f4f4f0" /></g>
      ) : (
        <g>
          <Legs color="#6a7d92" />
          <path d={torsoPath(false, true)} fill={AF} stroke={INK} strokeWidth={LINE} />
          <path d="M 170 402 L 200 470 L 230 402 Z" fill="#dfe6ee" stroke={INK} strokeWidth={4} />
          <path d="M 194 410 L 206 410 L 208 468 L 200 478 L 192 468 Z" fill="#2a3040" stroke={INK} strokeWidth={3} />
          <path d="M 160 400 L 148 470 L 182 460 L 200 500 Z M 240 400 L 252 470 L 218 460 L 200 500 Z" fill="#6f8398" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          {/* pilot wings, ribbons, rank on the shoulders */}
          <path d="M 236 486 q 20 -10 40 0 q -20 4 -40 0 Z" fill="#d4af37" stroke={INK} strokeWidth={2} />
          {Array.from({ length: 6 }, (_, i) => <rect key={i} x={128 + (i % 3) * 15} y={484 + Math.floor(i / 3) * 12} width={13} height={9} fill={["#c4161c", "#1f7a4a", "#d4af37"][i % 3]} stroke={INK} strokeWidth={1.5} />)}
          {[[112, 410], [234, 410]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width={54} height={18} rx={5} fill="#6f8398" stroke={INK} strokeWidth={3} /><circle cx={x + 18} cy={y + 9} r={4} fill="#d4af37" /><circle cx={x + 36} cy={y + 9} r={4} fill="#d4af37" /></g>)}
          {[540, 600].map((y) => <circle key={y} cx={208} cy={y} r={5} fill="#d4af37" stroke={INK} strokeWidth={1.5} />)}
          <Arms color={AF} skin={SKIN} wave={wave} />
        </g>
      )}
      <path d="M 166 356 L 162 404 L 238 404 L 234 356 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      <Ears skin={SKIN} dx={104} y={272} />
      {/* full round face, heavy jaw and jowls */}
      <path d="M 200 120 C 270 120 304 166 304 240 C 304 314 296 360 272 392 C 252 416 228 424 200 424 C 172 424 148 416 128 392 C 104 360 96 314 96 240 C 96 166 130 120 200 120 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 134 370 Q 150 396 172 404 M 266 370 Q 250 396 228 404" stroke={SHADE} strokeWidth={3} fill="none" opacity={0.7} />
      {/* black (later dyed) hair combed straight back, receding a little */}
      <path d="M 100 226 C 92 144 134 98 200 96 C 266 98 308 144 300 226 C 296 198 288 180 276 166 C 242 152 158 152 124 166 C 112 180 104 198 100 226 Z" fill={old ? "#24201e" : "#161210"} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${144 + i * 28} 160 C ${146 + i * 27} 136 ${154 + i * 23} 116 ${170 + i * 15} 102`} stroke="#3a3430" strokeWidth={3} fill="none" />)}
      <Brow color="#14100c" y={238} dx={42} w={10} tilt={mood === "stern" ? 6 : 2} len={26} arch={4} />
      {/* heavy-lidded eyes */}
      <Eyes open={open * 0.8} px={look * 4} iris="#2a1a10" y={262} dx={42} rx={14} lid={1.4} bags mood={mood} />
      <BroadNose skin={SKIN} y={262} />
      <path d="M 140 322 Q 128 352 146 374 M 260 322 Q 272 352 254 374" stroke={SHADE} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      {talk > 0.05 ? <Mouth m={cl(talk)} y={366} w={20} mood={mood} /> : (
        // thick lips, closed
        <g><path d="M 172 362 Q 200 354 228 362 Q 200 380 172 362 Z" fill="#9a5a48" stroke={INK} strokeWidth={3} /><path d="M 174 362 Q 200 366 226 362" stroke={INK} strokeWidth={2.5} fill="none" /></g>
      )}
    </Box>
  );
};

// Menachem Begin --------------------------------------------------------------------------------------------------------------
export const Begin: React.FC<Base & { mood?: Mood }> = ({ mood = "smile", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#e8c4a6", SHADE = "#c49e80";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#24262e" slim />
      <Suit jacket="#33363e" lapel="#2a2d34" tie="#2a2a3a" slim />
      <Arms color="#33363e" skin={SKIN} wave={wave} cuff="#f4f4f0" slim />
      <Neck shade={SHADE} />
      {/* big ears */}
      {[92, 308].map((x) => <g key={x}><ellipse cx={x} cy={276} rx={22} ry={36} fill={SKIN} stroke={INK} strokeWidth={LINE} /><path d={`M ${x + (x < 200 ? 6 : -6)} 258 q ${x < 200 ? -8 : 8} 18 0 36`} stroke={INK} strokeWidth={2.5} fill="none" opacity={0.5} /></g>)}
      {/* bald dome, thin face, narrow chin */}
      <path d="M 200 104 C 262 104 290 150 290 226 C 290 296 280 344 260 376 C 244 402 222 412 200 412 C 178 412 156 402 140 376 C 120 344 110 296 110 226 C 110 150 138 104 200 104 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 156 130 Q 180 116 204 118" stroke="#fff" strokeWidth={7} opacity={0.35} fill="none" strokeLinecap="round" />
      <path d="M 112 252 C 108 214 112 192 124 176 C 130 196 132 220 132 252 Z M 288 252 C 292 214 288 192 276 176 C 270 196 268 220 268 252 Z" fill="#a8a4a0" stroke={INK} strokeWidth={4} />
      <path d="M 150 176 Q 200 166 250 176 M 158 196 Q 200 188 242 196" stroke={SHADE} strokeWidth={2.5} fill="none" opacity={0.7} />
      <Brow color="#5a5450" y={236} dx={40} w={6} tilt={-2} len={22} />
      <Eyes open={open * 0.8} px={look * 4} iris="#3a2a1e" y={262} dx={40} rx={11} mood={mood} />
      {/* thick black round glasses */}
      <g fill="none" stroke="#111" strokeWidth={9}><circle cx={160} cy={262} r={30} /><circle cx={240} cy={262} r={30} /><path d="M 190 258 Q 200 250 210 258 M 130 256 L 110 250 M 270 256 L 290 250" /></g>
      <LongNose skin={SKIN} y={266} len={60} w={0.9} />
      <path d="M 150 326 Q 144 350 158 366 M 250 326 Q 256 350 242 366" stroke={SHADE} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Mouth m={cl(talk)} y={362} w={22} mood={mood} />
    </Box>
  );
};

// Khalid al-Islambouli -----------------------------------------------------------------------------------------------------------
export const Islambouli: React.FC<Base & { mood?: Mood; rifle?: boolean; aim?: boolean }> = ({ mood = "stern", rifle = true, aim, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#c08e68", SHADE = "#9a6a4a", OL = "#7a7a4e";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#6a6a42" shoe="#1a1410" slim />
      <path d={torsoPath(true)} fill={OL} stroke={INK} strokeWidth={LINE} />
      <path d="M 200 404 L 200 670" stroke="#4a4a2e" strokeWidth={3} />
      {[[128, 460], [228, 460]].map(([x, y], i) => <rect key={i} x={x} y={y} width={44} height={36} rx={4} fill="#6a6a42" stroke={INK} strokeWidth={3} />)}
      <path d="M 108 600 H 292" stroke="#3a3420" strokeWidth={14} />
      {[[120, 404], [244, 404]].map(([x, y], i) => <rect key={i} x={x} y={y} width={36} height={14} rx={4} fill="#6a6a42" stroke={INK} strokeWidth={3} />)}
      <Arms color={OL} skin={SKIN} wave={wave} slim />
      {rifle && (aim
        ? <g transform="translate(240 470) rotate(-4)"><AK s={0.9} /></g>
        : <g transform="translate(150 600) rotate(-24)"><AK s={0.85} /></g>)}
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={88} y={274} />
      <path d="M 200 126 C 256 126 284 170 284 236 C 284 300 276 344 258 374 C 242 400 222 410 200 410 C 178 410 158 400 142 374 C 124 344 116 300 116 236 C 116 170 144 126 200 126 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 118 226 C 112 160 148 120 200 118 C 252 120 288 160 282 226 C 276 200 266 184 252 176 C 220 166 180 166 148 176 C 134 184 124 200 118 226 Z" fill="#141010" stroke={INK} strokeWidth={5} />
      {/* black beret pulled to the right */}
      <path d="M 112 196 C 96 132 160 96 230 104 C 300 112 318 160 290 196 C 240 180 160 180 112 196 Z" fill="#161616" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 114 194 C 160 178 240 178 290 194" stroke="#2a2a2a" strokeWidth={8} fill="none" />
      <circle cx={150} cy={170} r={10} fill="#c9a44a" stroke={INK} strokeWidth={2} />
      <Brow color="#120c0a" y={244} dx={40} w={9} tilt={mood === "stern" ? 7 : 0} len={24} />
      <Eyes open={open} px={look * 4} iris="#1e140c" y={266} dx={40} rx={13} mood={mood} />
      <BroadNose skin={SKIN} y={264} />
      <path d="M 168 344 C 180 336 192 336 200 340 C 208 336 220 336 232 344 C 224 352 212 350 200 348 C 188 350 176 352 168 344 Z" fill="#141010" stroke={INK} strokeWidth={2.5} />
      <Mouth m={cl(talk)} y={366} w={15} mood={mood} />
    </Box>
  );
};
