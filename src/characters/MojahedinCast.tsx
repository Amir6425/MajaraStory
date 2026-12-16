import React from "react";
import { Arms, Brow, Eyes, Legs, Mouth, Suit, torsoPath } from "./SyriaCast";
import { AK } from "./BinLadenCast";
import { Box, Ears, Neck } from "./BagramCast";

// Cast for the Mojahedin (MEK) video (V17). Same 400x800 box as the other rigs (feet at y≈766); all take
// blink/talk/look/wave/height.
//   Rajavi   — Massoud Rajavi. The likeness: oval face, a thick full black moustache that covers the upper lip and
//              droops at the corners, thick straight black brows, dark deep-set eyes, a medium nose with a small hook,
//              full black hair swept back and up from the forehead with a side part.
//              variant "young" (1979–81 Tehran: slim, white open-collar shirt, grey jacket), "suit" (Paris 1981–86:
//              dark suit, no tie), "uniform" (Iraq 1986–2003: olive fatigues, fuller face, grey creeping in).
//   Maryam   — Maryam Rajavi. Round full face, fair skin, dark arched brows, a small nose, a ready smile; always in a
//              headscarf. variant "young" (1985: dark-navy scarf drawn tight, long dark manteau), "today" (lilac scarf
//              draped loose over the shoulders, dark jacket).
//   Banisadr — Abolhassan Banisadr (from the 1980 portrait): big square brown-framed glasses, thick wavy hair dark
//              with grey at the temples, short moustache, wide smile, cream open-collar shirt, dark jacket.
//   Founder  — the three 1965 founders (seed 0–2): young men of the 60s, white shirts, short hair, moustaches.
//   Comrade  — Maryam's first husband (a close comrade of Rajavi): glasses, moustache, grey jacket.
//   Pilot    — the air-force pilot of 1981: blue-grey uniform, peaked cap, wings, moustache.
//   Savaki   — a SAVAK agent: dark suit, dark glasses, moustache, hat.
//   Fighter  — an MEK fighter in Iraq (kind "man" | "woman"): khaki fatigues; the women in a dark-red scarf. AK.

const INK = "#1d1512";
const LINE = 6;
type Base = { blink?: number; talk?: number; look?: number; wave?: number; height?: number };
type Mood = "neutral" | "smile" | "stern" | "scared";
const cl = (v: number) => Math.min(1, Math.max(0, v));

const Nose: React.FC<{ skin: string; y?: number; len?: number; w?: number; hook?: number }> = ({ skin, y = 258, len = 70, w = 1, hook = 0 }) => (
  <g>
    <path d={`M 195 ${y} C 195 ${y + len * 0.4} ${196 - 10 * w - hook} ${y + len * 0.7} ${200 - 18 * w} ${y + len * 0.88} C ${200 - 22 * w} ${y + len + 4} ${200 - 8 * w} ${y + len + 10} 200 ${y + len + 6 + hook} C ${200 + 8 * w} ${y + len + 10} ${200 + 22 * w} ${y + len + 4} ${200 + 18 * w} ${y + len * 0.88} C ${204 + 10 * w} ${y + len * 0.7} 205 ${y + len * 0.4} 205 ${y}`} fill={skin} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
    <path d={`M ${200 - 12 * w} ${y + len + 2} q 5 -4 8 0 M ${200 + 4 * w} ${y + len + 2} q 4 -4 8 0`} stroke={INK} strokeWidth={2.5} fill="none" opacity={0.5} />
  </g>
);
const Face: React.FC<{ skin: string; w?: number; top?: number; chin?: number }> = ({ skin, w = 0, top = 120, chin = 414 }) => (
  <path d={`M 200 ${top} C ${258 + w} ${top} ${288 + w} ${top + 46} ${288 + w} ${top + 114} C ${288 + w} ${top + 178} ${280 + w} ${chin - 72} ${262 + w * 0.6} ${chin - 42} C 246 ${chin - 12} 224 ${chin} 200 ${chin} C 176 ${chin} 154 ${chin - 12} ${138 - w * 0.6} ${chin - 42} C ${120 - w} ${chin - 72} ${112 - w} ${top + 178} ${112 - w} ${top + 114} C ${112 - w} ${top + 46} ${142 - w} ${top} 200 ${top} Z`} fill={skin} stroke={INK} strokeWidth={LINE} />
);
// a thick moustache over the upper lip; droop pulls the corners down
const Moustache: React.FC<{ y: number; c: string; w?: number; thick?: number; droop?: number }> = ({ y, c, w = 36, thick = 14, droop = 6 }) => (
  <path d={`M ${200 - w} ${y + droop} C ${200 - w + 6} ${y - 6} ${200 - 12} ${y - 10} 200 ${y - 5} C ${212} ${y - 10} ${200 + w - 6} ${y - 6} ${200 + w} ${y + droop} C ${200 + w - 8} ${y + thick - 2} ${214} ${y + thick - 6} 200 ${y + thick - 8} C ${186} ${y + thick - 6} ${200 - w + 8} ${y + thick - 2} ${200 - w} ${y + droop} Z`} fill={c} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
);
const Fatigues: React.FC<{ c: string; dark: string; skin: string; wave: number; slim?: boolean }> = ({ c, dark, skin, wave, slim = true }) => (
  <g>
    <Legs color={dark} shoe="#1a1410" slim={slim} />
    <path d={torsoPath(slim)} fill={c} stroke={INK} strokeWidth={LINE} />
    <path d="M 170 400 L 200 440 L 230 400" fill={c} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M 200 440 L 200 670" stroke={dark} strokeWidth={3} />
    {[[128, 462], [228, 462]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width={44} height={38} rx={4} fill={c} stroke={INK} strokeWidth={3} /><path d={`M ${x} ${y + 12} H ${x + 44}`} stroke={INK} strokeWidth={2.5} /></g>)}
    {[[120, 404], [244, 404]].map(([x, y], i) => <rect key={i} x={x} y={y} width={36} height={14} rx={4} fill={c} stroke={INK} strokeWidth={3} />)}
    <path d="M 108 604 H 292" stroke="#3a3420" strokeWidth={14} />
    <Arms color={c} skin={skin} wave={wave} slim={slim} />
  </g>
);

// Massoud Rajavi ----------------------------------------------------------------------------------------------------
// From the portrait (Wikimedia "MRAJAVI.jpg"): broad, full face with fair skin, thick wavy dark hair parted on his right
// and falling across the forehead, medium brows, eyes that crinkle when he smiles, a thick drooping moustache, a wide
// smile, light open-collar shirt, dark navy suit.
export const Rajavi: React.FC<Base & { variant?: "young" | "suit" | "uniform"; mood?: Mood }> = ({ variant = "young", mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#e2b898", SHADE = "#c0967a";
  const uni = variant === "uniform", young = variant === "young";
  const HAIR = young ? "#221c18" : "#3a322e", STRAND = young ? "#4a403a" : "#5e5650", TEMPLE = "#7a746e";
  const open = (mood === "smile" ? 7 : 10) * (1 - cl(blink));
  const fw = young ? 4 : uni ? 12 : 9;
  return (
    <Box height={height}>
      {young && (
        <g>
          <Legs color="#3a3a40" slim />
          <path d={torsoPath(true)} fill="#6e7078" stroke={INK} strokeWidth={LINE} />
          <path d="M 166 400 L 200 468 L 234 400 Z" fill="#f2f0ea" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 166 400 L 184 440 L 200 418 M 234 400 L 216 440 L 200 418" fill="#f2f0ea" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
          <path d="M 158 400 L 140 482 L 178 470 L 200 540 Z M 242 400 L 260 482 L 222 470 L 200 540 Z" fill="#5e6068" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          {[560, 610].map((y) => <circle key={y} cx={208} cy={y} r={5} fill="#2a2a2e" />)}
          <Arms color="#6e7078" skin={SKIN} wave={wave} slim cuff="#f2f0ea" />
        </g>
      )}
      {variant === "suit" && (
        <g>
          <Legs color="#1a1e2c" />
          <Suit jacket="#1e2436" lapel="#181d2c" tie="#e8eef4" shirt="#e8eef4" tieless />
          <path d="M 170 402 L 184 446 L 200 420 M 230 402 L 216 446 L 200 420" fill="#e8eef4" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
          {[120, 146, 254, 280].map((x) => <path key={x} d={`M ${x} 432 L ${x + (x < 200 ? -8 : 8)} 660`} stroke="#2e3448" strokeWidth={2} opacity={0.8} />)}
          <Arms color="#1e2436" skin={SKIN} wave={wave} cuff="#e8eef4" />
        </g>
      )}
      {uni && <Fatigues c="#8a8458" dark="#6a6442" skin={SKIN} wave={wave} slim={false} />}
      <path d={`M ${174 - fw / 2} 356 L ${170 - fw / 2} 406 L ${230 + fw / 2} 406 L ${226 + fw / 2} 356 Z`} fill={SHADE} stroke={INK} strokeWidth={4} />
      <Ears skin={SKIN} dx={92 + fw} y={272} />
      <Face skin={SKIN} w={fw} top={124} chin={uni ? 420 : 416} />
      {/* full cheeks */}
      <path d={`M ${134 - fw} 296 Q 148 288 162 296 M ${266 + fw} 296 Q 252 288 238 296`} stroke={SHADE} strokeWidth={3} fill="none" opacity={0.8} />
      <ellipse cx={150 - fw / 2} cy={318} rx={18} ry={10} fill="#e89a86" opacity={0.25} />
      <ellipse cx={250 + fw / 2} cy={318} rx={18} ry={10} fill="#e89a86" opacity={0.25} />
      {/* thick wavy hair: full over the ears, parted on his right (viewer's left), a wave falling across the forehead */}
      <path d={`M ${106 - fw} 250 C ${88 - fw} 150 128 76 200 72 C ${274 + fw} 76 ${314 + fw} 150 ${294 + fw} 250 C ${290 + fw} 226 ${286 + fw} 206 ${278 + fw} 192 C 268 178 256 166 240 160 C 218 150 190 146 168 148 C 156 150 148 150 142 146 L 146 140 C 130 160 ${118 - fw} 192 ${114 - fw} 214 C ${110 - fw} 226 ${108 - fw} 238 ${106 - fw} 250 Z`} fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {/* the fringe wave sweeping right across the forehead */}
      <path d={`M 146 140 C 176 120 226 122 256 140 C 270 150 278 170 ${278 + fw} 192 C 268 178 256 166 240 160 C 218 150 190 146 168 148 C 156 150 148 150 142 146 Z`} fill={HAIR} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 152 96 L 146 140" stroke={INK} strokeWidth={3} opacity={0.6} />
      {[[156, 132, 200, 104, 250, 98], [176, 136, 230, 116, 276, 128], [200, 142, 248, 136, 280, 166], [136, 140, 130, 110, 154, 88]].map(([x0, y0, x1, y1, x2, y2], i) => <path key={i} d={`M ${x0} ${y0} Q ${x1} ${y1} ${x2} ${y2}`} stroke={STRAND} strokeWidth={3.4} fill="none" strokeLinecap="round" />)}
      <path d="M 170 100 C 200 88 236 90 260 104" stroke="#fff" strokeWidth={5} opacity={0.14} fill="none" strokeLinecap="round" />
      {!young && <path d={`M ${108 - fw} 246 C ${108 - fw} 226 ${112 - fw} 210 ${118 - fw} 200 L ${124 - fw} 248 Z M ${292 + fw} 246 C ${292 + fw} 226 ${288 + fw} 210 ${282 + fw} 200 L ${276 + fw} 248 Z`} fill={TEMPLE} />}
      {/* medium dark brows, a little arched */}
      <Brow color="#2a201c" y={mood === "stern" ? 232 : 228} dx={42} w={9} tilt={mood === "stern" ? 6 : 0} len={26} arch={mood === "smile" ? 9 : 6} />
      <Eyes open={open} px={look * 4} iris="#2a1a10" y={258} dx={42} rx={13} lid={0.6} bags={!young} mood={mood} />
      {mood === "smile" && <path d="M 116 262 l -10 -4 M 116 270 l -10 4 M 284 262 l 10 -4 M 284 270 l 10 4" stroke={SHADE} strokeWidth={2.5} strokeLinecap="round" />}
      <Nose skin={SKIN} y={258} len={64} w={1.15} />
      <path d={`M ${148 - fw / 2} 326 Q ${138 - fw / 2} 352 ${154 - fw / 2} 374 M ${252 + fw / 2} 326 Q ${262 + fw / 2} 352 ${246 + fw / 2} 374`} stroke={SHADE} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      {talk > 0.05 ? <Mouth m={cl(talk)} y={374} w={18} mood={mood} lip="#8a4a3e" /> : mood === "smile"
        ? <path d="M 162 362 Q 200 398 238 362 Q 200 374 162 362 Z" fill="#fff" stroke="#8a4a3e" strokeWidth={4} strokeLinejoin="round" />
        : <Mouth m={0} y={374} w={18} mood={mood} lip="#8a4a3e" />}
      {/* the moustache: thick, covering the upper lip, corners drooping */}
      <Moustache y={348} c={young ? "#1a1412" : "#2a2420"} w={42} thick={20} droop={12} />
    </Box>
  );
};

// Maryam Rajavi -------------------------------------------------------------------------------------------------------
export const Maryam: React.FC<Base & { variant?: "young" | "today"; mood?: Mood }> = ({ variant = "today", mood = "smile", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#ecccb0", SHADE = "#cca88a";
  const young = variant === "young";
  const SC = young ? "#1e2438" : "#9c86b8", SCD = young ? "#141a2a" : "#7a6698";
  const open = 11 * (1 - cl(blink));
  return (
    <Box height={height}>
      {young ? (
        // long dark manteau
        <g>
          <path d="M 176 700 L 172 760 M 224 700 L 228 760" stroke="#1a1a22" strokeWidth={18} strokeLinecap="round" />
          <g fill="#111" stroke={INK} strokeWidth={2}><ellipse cx={168} cy={764} rx={18} ry={8} /><ellipse cx={232} cy={764} rx={18} ry={8} /></g>
          <path d="M 200 398 C 284 398 300 480 296 560 L 308 712 L 92 712 L 104 560 C 100 480 116 398 200 398 Z" fill="#2a2e3a" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 200 470 L 200 712" stroke="#1a1e28" strokeWidth={3} />
          {[500, 560, 620].map((y) => <circle key={y} cx={208} cy={y} r={5} fill="#111" />)}
          <Arms color="#2a2e3a" skin={SKIN} wave={wave} slim />
        </g>
      ) : (
        <g>
          <path d="M 176 690 L 172 760 M 224 690 L 228 760" stroke="#1e1e26" strokeWidth={18} strokeLinecap="round" />
          <g fill="#111" stroke={INK} strokeWidth={2}><ellipse cx={168} cy={764} rx={18} ry={8} /><ellipse cx={232} cy={764} rx={18} ry={8} /></g>
          <path d="M 200 398 C 284 398 300 480 296 560 L 306 700 L 94 700 L 104 560 C 100 480 116 398 200 398 Z" fill="#23252e" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 160 404 L 146 480 L 180 470 L 200 560 Z M 240 404 L 254 480 L 220 470 L 200 560 Z" fill="#1c1e26" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <Arms color="#23252e" skin={SKIN} wave={wave} slim />
        </g>
      )}
      {/* the scarf: behind the head and falling over the shoulders */}
      <path d={young
        ? "M 200 92 C 300 92 316 190 306 300 C 300 360 290 400 276 430 L 124 430 C 110 400 100 360 94 300 C 84 190 100 92 200 92 Z"
        : "M 200 90 C 304 90 322 196 312 306 C 308 360 318 420 330 470 C 290 470 250 440 232 420 L 168 420 C 150 440 110 470 70 470 C 82 420 92 360 88 306 C 78 196 96 90 200 90 Z"} fill={SC} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {!young && <path d="M 102 330 C 100 380 92 420 80 456 M 298 330 C 300 380 308 420 320 456 M 120 300 C 120 360 116 400 110 440" stroke={SCD} strokeWidth={3.5} fill="none" opacity={0.7} />}
      {/* round full face */}
      <path d="M 200 138 C 256 138 280 182 280 240 C 280 304 270 344 252 370 C 238 392 220 402 200 402 C 180 402 162 392 148 370 C 130 344 120 304 120 240 C 120 182 144 138 200 138 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* the scarf's front edge: low over the forehead, close around the cheeks, pinned under the chin */}
      <path d={young
        ? "M 116 300 C 108 200 140 140 200 138 C 260 140 292 200 284 300 C 276 240 262 204 240 190 C 214 178 186 178 160 190 C 138 204 124 240 116 300 Z"
        : "M 114 296 C 104 196 140 132 200 130 C 260 132 296 196 286 296 C 280 236 266 196 244 180 C 216 166 184 166 156 180 C 134 196 120 236 114 296 Z"} fill={SC} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {young && <path d="M 130 330 C 140 380 170 408 200 412 C 230 408 260 380 270 330 C 266 392 236 426 200 428 C 164 426 134 392 130 330 Z" fill={SC} stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
      {!young && <path d="M 150 182 C 176 168 222 166 250 180" stroke="#c8b8dc" strokeWidth={4} fill="none" opacity={0.8} />}
      <path d="M 138 300 Q 150 294 162 300 M 262 300 Q 250 294 238 300" stroke="#e0a090" strokeWidth={8} fill="none" opacity={0.35} strokeLinecap="round" />
      <Brow color="#2a1c14" y={232} dx={38} w={6} tilt={-3} len={22} arch={10} />
      <Eyes open={open} px={look * 4} iris="#3a2414" y={256} dx={38} rx={14} mood={mood} />
      <path d="M 150 248 l -8 -6 M 250 248 l 8 -6" stroke={INK} strokeWidth={3} />
      <Nose skin={SKIN} y={262} len={50} w={0.7} />
      <path d="M 158 324 Q 152 342 164 356 M 242 324 Q 248 342 236 356" stroke={SHADE} strokeWidth={3} fill="none" strokeLinecap="round" opacity={mood === "smile" ? 1 : 0} />
      {talk > 0.05 ? <Mouth m={cl(talk)} y={350} w={15} mood={mood} lip="#b0545a" /> : mood === "smile"
        ? <g><path d="M 176 344 Q 200 366 224 344 Q 200 352 176 344 Z" fill="#fff" stroke="#a04a50" strokeWidth={4} strokeLinejoin="round" /></g>
        : <path d="M 182 350 Q 200 356 218 350" stroke="#a04a50" strokeWidth={6} fill="none" strokeLinecap="round" />}
    </Box>
  );
};

// Abolhassan Banisadr ---------------------------------------------------------------------------------------------------
export const Banisadr: React.FC<Base & { mood?: Mood }> = ({ mood = "smile", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#deae90", SHADE = "#bc8c70";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#20222a" />
      <Suit jacket="#22242c" lapel="#1a1c22" tie="#efe4cc" shirt="#efe4cc" tieless />
      <path d="M 170 402 L 184 446 L 200 420 M 230 402 L 216 446 L 200 420" fill="#efe4cc" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <Arms color="#22242c" skin={SKIN} wave={wave} cuff="#efe4cc" />
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={96} y={276} />
      <Face skin={SKIN} w={6} top={124} chin={420} />
      {/* thick wavy hair, dark on top, grey over the ears */}
      <path d="M 104 252 C 84 150 132 82 206 80 C 280 82 320 150 296 252 C 292 214 286 192 274 178 C 262 168 252 170 244 176 C 234 162 214 160 200 170 C 188 160 168 162 158 176 C 148 168 134 168 126 178 C 114 192 108 214 104 252 Z" fill="#2a2420" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 106 248 C 106 220 112 200 122 186 L 128 252 Z M 294 248 C 294 220 288 200 278 186 L 272 252 Z" fill="#8a8480" />
      {[[134, 132], [170, 110], [212, 104], [252, 118]].map(([x, y], i) => <path key={i} d={`M ${x - 14} ${y + 20} q 12 -18 26 -6 q 10 -16 24 -4`} stroke="#4e4640" strokeWidth={3.5} fill="none" strokeLinecap="round" />)}
      <Brow color="#2a2420" y={230} dx={42} w={8} tilt={-2} len={26} arch={8} />
      <Eyes open={open * 0.85} px={look * 4} iris="#2a1a10" y={262} dx={42} rx={12} mood={mood} />
      {/* big square brown-framed glasses */}
      <g fill="#ffffff22" stroke="#6a4424" strokeWidth={6} strokeLinejoin="round">
        <rect x={118} y={238} width={72} height={54} rx={12} />
        <rect x={210} y={238} width={72} height={54} rx={12} />
        <path d="M 190 252 Q 200 244 210 252 M 116 248 L 100 244 M 284 248 L 300 244" fill="none" />
      </g>
      <Nose skin={SKIN} y={270} len={58} w={1.1} />
      <path d="M 148 330 Q 138 356 156 376 M 252 330 Q 262 356 244 376" stroke={SHADE} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      {talk > 0.05 ? <Mouth m={cl(talk)} y={372} w={20} mood={mood} /> : mood === "smile"
        ? <path d="M 168 362 Q 200 396 232 362 Q 200 372 168 362 Z" fill="#fff" stroke="#8a4a3e" strokeWidth={4} strokeLinejoin="round" />
        : <Mouth m={0} y={372} w={20} mood={mood} />}
      {/* short moustache, grey-flecked */}
      <Moustache y={346} c="#3a3230" w={30} thick={12} droop={4} />
    </Box>
  );
};

// the three founders, 1965 ----------------------------------------------------------------------------------------------
export const Founder: React.FC<Base & { seed?: number; mood?: Mood }> = ({ seed = 0, mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const s = seed % 3;
  const SKIN = ["#d0a07e", "#c8966e", "#dab090"][s], SHADE = ["#ac7e5c", "#a4724e", "#b48c6c"][s];
  const open = 10 * (1 - cl(blink));
  const jacket = ["#5a5048", "#3a3e48", "#6a6a6e"][s];
  return (
    <Box height={height}>
      <Legs color={["#2e2a28", "#24262c", "#3a3a3e"][s]} slim />
      <path d={torsoPath(true)} fill={jacket} stroke={INK} strokeWidth={LINE} />
      <path d="M 166 400 L 200 470 L 234 400 Z" fill="#f2f0ea" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 166 400 L 184 440 L 200 418 M 234 400 L 216 440 L 200 418" fill="#f2f0ea" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M 158 400 L 140 482 L 178 470 L 200 540 Z M 242 400 L 260 482 L 222 470 L 200 540 Z" fill={jacket} stroke={INK} strokeWidth={4} strokeLinejoin="round" opacity={0.95} />
      <Arms color={jacket} skin={SKIN} wave={wave} slim cuff="#f2f0ea" />
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={88} y={272} />
      <Face skin={SKIN} w={[-2, 2, 0][s]} top={124} chin={[412, 416, 408][s]} />
      {s === 0 && <path d="M 112 232 C 98 148 140 94 204 92 C 266 94 304 146 288 232 C 284 200 274 180 260 168 C 232 156 194 156 168 160 C 148 162 132 168 124 178 C 116 192 114 210 112 232 Z" fill="#141010" stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
      {s === 0 && <path d="M 124 178 C 130 150 156 126 196 118 M 190 156 C 200 130 220 114 246 108" stroke="#3a3230" strokeWidth={3.5} fill="none" strokeLinecap="round" />}
      {s === 1 && <path d="M 116 224 C 106 150 144 104 200 102 C 256 104 294 150 284 224 C 278 194 268 178 254 170 C 224 160 176 160 146 170 C 132 178 122 194 116 224 Z" fill="#181412" stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
      {s === 2 && <path d="M 114 228 C 104 150 142 100 200 98 C 258 100 296 150 286 228 C 280 196 272 178 258 168 C 236 172 214 160 200 150 C 186 160 164 172 142 168 C 128 178 120 196 114 228 Z" fill="#221c18" stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
      <Brow color="#141010" y={238} dx={40} w={9} tilt={mood === "stern" ? 6 : 0} len={24} arch={6} />
      <Eyes open={open} px={look * 4} iris="#1e140c" y={262} dx={40} rx={13} mood={mood} />
      {s === 2 && <g fill="none" stroke="#1a1a1a" strokeWidth={5}><rect x={128} y={240} width={62} height={44} rx={10} /><rect x={210} y={240} width={62} height={44} rx={10} /><path d="M 190 256 Q 200 250 210 256" /></g>}
      <Nose skin={SKIN} y={262} len={[64, 60, 58][s]} w={1} hook={s === 0 ? 2 : 0} />
      <Mouth m={cl(talk)} y={368} w={15} mood={mood} />
      {s !== 1 ? <Moustache y={346} c="#141010" w={30} thick={12} droop={4} /> : (
        // short dark beard
        <path d="M 136 330 C 140 380 168 412 200 414 C 232 412 260 380 264 330 C 258 366 236 392 200 394 C 164 392 142 366 136 330 Z" fill="#1e1814" stroke={INK} strokeWidth={3} opacity={0.92} />
      )}
      {s === 1 && <Moustache y={346} c="#1e1814" w={30} thick={10} droop={3} />}
    </Box>
  );
};

// Maryam's first husband -----------------------------------------------------------------------------------------------
export const Comrade: React.FC<Base & { mood?: Mood }> = ({ mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#d4a888", SHADE = "#b08664";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#2a2c32" slim />
      <Suit jacket="#5a5e66" lapel="#4c5058" tie="#f2f0ea" tieless slim />
      <Arms color="#5a5e66" skin={SKIN} wave={wave} cuff="#f2f0ea" slim />
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={88} y={272} />
      <Face skin={SKIN} top={124} chin={410} />
      <path d="M 114 226 C 104 148 144 100 200 98 C 256 100 296 148 286 226 C 280 196 270 178 256 168 C 226 158 176 158 146 168 C 130 178 120 196 114 226 Z" fill="#241e1a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <Brow color="#1a1410" y={238} dx={40} w={8} tilt={mood === "stern" ? 6 : 0} len={24} arch={6} />
      <Eyes open={open} px={look * 4} iris="#1e140c" y={262} dx={40} rx={12} mood={mood} />
      <g fill="none" stroke="#2a2a2a" strokeWidth={5}><circle cx={160} cy={262} r={26} /><circle cx={240} cy={262} r={26} /><path d="M 186 258 Q 200 250 214 258" /></g>
      <Nose skin={SKIN} y={264} len={60} w={0.95} />
      <Mouth m={cl(talk)} y={366} w={15} mood={mood} />
      <Moustache y={344} c="#241e1a" w={32} thick={13} droop={5} />
    </Box>
  );
};

// the air-force pilot, 1981 ----------------------------------------------------------------------------------------------
export const Pilot: React.FC<Base & { mood?: Mood }> = ({ mood = "stern", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#d0a07e", SHADE = "#ac7e5c", U = "#5a6e8a";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#4a5c76" />
      <path d={torsoPath()} fill={U} stroke={INK} strokeWidth={LINE} />
      <path d="M 170 402 L 200 470 L 230 402 Z" fill="#dfe6ee" stroke={INK} strokeWidth={4} />
      <path d="M 194 410 L 206 410 L 208 468 L 200 478 L 192 468 Z" fill="#1e2838" stroke={INK} strokeWidth={3} />
      <path d="M 160 400 L 148 470 L 182 460 L 200 500 Z M 240 400 L 252 470 L 218 460 L 200 500 Z" fill="#4e6280" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 232 488 q 22 -12 44 0 q -22 5 -44 0 Z" fill="#d4af37" stroke={INK} strokeWidth={2} />
      {[[112, 410], [234, 410]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width={54} height={18} rx={5} fill="#4e6280" stroke={INK} strokeWidth={3} />{[12, 24, 36].map((d) => <path key={d} d={`M ${x + d} ${y + 4} v 10`} stroke="#d4af37" strokeWidth={3} />)}</g>)}
      {[540, 600].map((y) => <circle key={y} cx={208} cy={y} r={5} fill="#d4af37" stroke={INK} strokeWidth={1.5} />)}
      <Arms color={U} skin={SKIN} wave={wave} />
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={92} y={276} />
      <Face skin={SKIN} top={130} chin={414} />
      <path d="M 116 236 C 112 210 116 196 124 186 L 132 236 Z M 284 236 C 288 210 284 196 276 186 L 268 236 Z" fill="#2a2420" />
      <g transform="translate(0 18)">
        <path d="M 108 176 C 96 132 140 106 200 104 C 262 106 306 132 294 176 Z" fill={U} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <rect x={112} y={168} width={176} height={30} rx={6} fill="#2a3446" stroke={INK} strokeWidth={4} />
        <path d="M 116 196 C 140 230 260 230 284 196 C 260 212 140 212 116 196 Z" fill="#111" stroke={INK} strokeWidth={4} />
        <g transform="translate(200 150)"><path d="M -30 0 q 30 -16 60 0 q -30 8 -60 0 Z" fill="#d4af37" stroke={INK} strokeWidth={2} /><circle r={7} fill="#d4af37" stroke={INK} strokeWidth={2} /></g>
      </g>
      <Brow color="#1a1410" y={246} dx={40} w={9} tilt={mood === "stern" ? 6 : 0} len={24} arch={5} />
      <Eyes open={open} px={look * 4} iris="#1e140c" y={268} dx={40} rx={13} mood={mood} />
      <Nose skin={SKIN} y={268} len={58} w={1} />
      <Mouth m={cl(talk)} y={370} w={15} mood={mood} />
      <Moustache y={348} c="#1a1410" w={32} thick={12} droop={4} />
    </Box>
  );
};

// a SAVAK agent -------------------------------------------------------------------------------------------------------
export const Savaki: React.FC<Base & { mood?: Mood; hat?: boolean }> = ({ mood = "stern", hat = true, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#cc9c7a", SHADE = "#a87a58";
  void blink;
  return (
    <Box height={height}>
      <Legs color="#18191e" />
      <Suit jacket="#1e2026" lapel="#16181c" tie="#2a2a30" />
      <Arms color="#1e2026" skin={SKIN} wave={wave} cuff="#f4f4f0" />
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={92} y={274} />
      <Face skin={SKIN} w={4} top={126} chin={416} />
      <path d="M 112 236 C 108 206 114 190 124 180 L 132 236 Z M 288 236 C 292 206 286 190 276 180 L 268 236 Z" fill="#1a1614" />
      {hat && (
        <g>
          <path d="M 70 204 C 110 186 290 186 330 204 C 300 218 100 218 70 204 Z" fill="#26282e" stroke={INK} strokeWidth={4} />
          <path d="M 124 198 C 120 140 140 112 200 110 C 260 112 280 140 276 198 Z" fill="#2c2e34" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M 126 184 H 274" stroke="#121214" strokeWidth={12} />
          <path d="M 170 118 Q 200 134 230 118" stroke={INK} strokeWidth={3} fill="none" />
        </g>
      )}
      <Brow color="#141010" y={238} dx={42} w={10} tilt={6} len={26} arch={4} />
      {/* dark glasses */}
      <g fill="#14161a" stroke="#0a0a0a" strokeWidth={4}><path d="M 120 246 H 190 Q 192 288 156 288 Q 122 286 120 246 Z" /><path d="M 210 246 H 280 Q 278 286 244 288 Q 208 288 210 246 Z" /><path d="M 190 252 H 210 M 120 250 L 104 246 M 280 250 L 296 246" fill="none" /></g>
      <path d="M 134 256 L 150 252" stroke="#fff" strokeWidth={3} opacity={0.4} />
      <Nose skin={SKIN} y={276} len={56} w={1.05} />
      <Mouth m={cl(talk)} y={372} w={16} mood={mood} />
      <Moustache y={350} c="#141010" w={34} thick={13} droop={5} />
      <path d="M 150 328 Q 142 352 158 370 M 250 328 Q 258 352 242 370" stroke={SHADE} strokeWidth={3} fill="none" strokeLinecap="round" opacity={look * 0 + 1} />
    </Box>
  );
};

// an MEK fighter in Iraq ------------------------------------------------------------------------------------------------
export const Fighter: React.FC<Base & { kind?: "man" | "woman"; seed?: number; mood?: Mood; rifle?: boolean }> = ({ kind = "man", seed = 0, mood = "stern", rifle = true, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const s = seed % 3;
  const woman = kind === "woman";
  const SKIN = ["#d4a886", "#c89a74", "#e0b898"][s], SHADE = ["#b08462", "#a47652", "#bc9474"][s];
  const open = (woman ? 11 : 10) * (1 - cl(blink));
  const SC = "#7a1e26";
  return (
    <Box height={height}>
      <Fatigues c="#a8986a" dark="#7e7050" skin={SKIN} wave={wave} />
      {rifle && <g transform="translate(150 600) rotate(-24)"><AK s={0.85} /></g>}
      {woman && <path d="M 200 92 C 300 92 316 190 306 300 C 300 360 292 410 280 440 L 120 440 C 108 410 100 360 94 300 C 84 190 100 92 200 92 Z" fill={SC} stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
      {!woman && <Neck shade={SHADE} />}
      {!woman && <Ears skin={SKIN} dx={88} y={272} />}
      {woman
        ? <path d="M 200 138 C 254 138 278 182 278 240 C 278 302 268 342 250 368 C 236 390 220 400 200 400 C 180 400 164 390 150 368 C 132 342 122 302 122 240 C 122 182 146 138 200 138 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
        : <Face skin={SKIN} top={124} chin={410} />}
      {woman ? (
        <g>
          <path d="M 116 300 C 108 200 140 140 200 138 C 260 140 292 200 284 300 C 276 240 262 204 240 190 C 214 178 186 178 160 190 C 138 204 124 240 116 300 Z" fill={SC} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 130 330 C 140 380 170 406 200 410 C 230 406 260 380 270 330 C 266 392 236 426 200 428 C 164 426 134 392 130 330 Z" fill={SC} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <Brow color="#2a1c14" y={234} dx={38} w={6} tilt={mood === "stern" ? 4 : -2} len={22} arch={8} />
        </g>
      ) : (
        <g>
          <path d="M 114 226 C 104 148 144 100 200 98 C 256 100 296 148 286 226 C 280 196 270 178 256 168 C 226 158 176 158 146 168 C 130 178 120 196 114 226 Z" fill={["#141010", "#1e1814", "#2a2420"][s]} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <Brow color="#141010" y={238} dx={40} w={9} tilt={mood === "stern" ? 6 : 0} len={24} arch={5} />
        </g>
      )}
      <Eyes open={open} px={look * 4} iris="#1e140c" y={woman ? 258 : 262} dx={woman ? 38 : 40} rx={13} mood={mood} />
      <Nose skin={SKIN} y={woman ? 264 : 262} len={woman ? 50 : 60} w={woman ? 0.75 : 1} />
      <Mouth m={cl(talk)} y={woman ? 350 : 366} w={woman ? 14 : 15} mood={mood} lip={woman ? "#a04a50" : undefined} />
      {!woman && <Moustache y={344} c="#141010" w={32} thick={13} droop={5} />}
    </Box>
  );
};
