import React from "react";
import { Arms, Brow, Eyes, Legs, Mouth, Suit, torsoPath } from "./SyriaCast";
import { AK } from "./BinLadenCast";
import { Box, Camo, Ears, Neck, Nose, Perahan } from "./BagramCast";

// Cast for the "who made the Taliban" video (V15). Same 400x800 box as the other rigs (feet at y≈766); all take
// blink/talk/look/wave/height.
//   Omar      — Mullah Mohammad Omar, founder of the Taliban (1994): tall, heavy-set, long thick black beard, black
//               turban with the tail over the shoulder; his right eye was lost to shrapnel in the war against the
//               Soviets, so it is a closed, scarred socket. variant "fighter" (1994: grey perahan, AK), "amir" (1996,
//               Kandahar: the Prophet's cloak, the khirqa, over his shoulders), "plain" (no weapon).
//   Warlord   — a mujahideen commander of the civil-war years (1992–94): pakol cap, olive field jacket over a
//               perahan, bandolier, short beard, cruel half-smile, AK.
//   TalibStudent — a madrasa student of 1994: young, thin first beard, white or black turban, plain perahan; holds a
//               book or an old rifle.
//   Najibullah — Mohammad Najibullah, last communist president (1987–92): big, broad-shouldered ("Najib the ox"),
//               full face, thick black moustache, short dark hair, dark suit and tie.
//   Babar     — Naseerullah Babar, Pakistan's interior minister (1993–96), a retired major general: white hair
//               combed back, thick white moustache, lean face, shalwar kameez under a black waistcoat.
//   Shuravi   — Soviet soldier leaving Afghanistan, 1989: khaki "afghanka" uniform, panama hat, AK-74, kitbag.
//   Girl      — Afghan village girl (the 1994 kidnapping story): headscarf, long dress.

const INK = "#1d1512";
const LINE = 6;
type Base = { blink?: number; talk?: number; look?: number; wave?: number; height?: number };
type Mood = "neutral" | "smile" | "stern" | "scared";
const cl = (v: number) => Math.min(1, Math.max(0, v));

const face = (skin: string, wide = 0) => (
  <path d={`M 200 128 C ${262 + wide} 128 ${292 + wide} 174 ${292 + wide} 242 C ${292 + wide} 308 ${282 + wide} 352 ${260 + wide * 0.6} 382 C 244 404 222 412 200 412 C 178 412 156 404 ${140 - wide * 0.6} 382 C ${118 - wide} 352 ${108 - wide} 308 ${108 - wide} 242 C ${108 - wide} 174 ${138 - wide} 128 200 128 Z`} fill={skin} stroke={INK} strokeWidth={LINE} />
);
const Turban: React.FC<{ c: string; tail?: "L" | "R" }> = ({ c, tail = "R" }) => {
  const dark = c !== "#f2efe6";
  return (
    <g>
      <path d="M 90 228 C 66 144 120 70 200 68 C 280 70 334 144 310 228 C 280 206 240 196 200 196 C 160 196 120 206 90 228 Z" fill={c} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 100 204 C 150 154 234 122 300 156 M 108 172 C 160 124 234 98 292 118 M 132 124 C 172 96 232 86 276 102" stroke={dark ? "#3a3a44" : "#c8c2b6"} strokeWidth={6} fill="none" strokeLinecap="round" />
      {tail === "R"
        ? <path d="M 302 216 C 326 274 324 366 306 470 L 282 462 C 296 378 296 294 288 226 Z" fill={c} stroke={INK} strokeWidth={4} />
        : <path d="M 98 216 C 74 274 76 366 94 470 L 118 462 C 104 378 104 294 112 226 Z" fill={c} stroke={INK} strokeWidth={4} />}
    </g>
  );
};
const LongBeard: React.FC<{ c: string; len?: number; grey?: boolean }> = ({ c, len = 0, grey }) => (
  <g>
    <path d={`M 112 256 C 114 326 126 ${404 + len} 158 ${462 + len} C 176 ${490 + len} 224 ${490 + len} 242 ${462 + len} C 274 ${404 + len} 286 326 288 256 C 280 302 268 326 248 336 C 232 330 214 328 200 330 C 186 328 168 330 152 336 C 132 326 120 302 112 256 Z`} fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${140 + (i % 6) * 24} ${368 + Math.floor(i / 6) * 44} q 4 16 -2 30`} stroke={grey ? "#bdb8b0" : "#3a302a"} strokeWidth={3} fill="none" opacity={0.8} />)}
    <path d="M 162 342 C 178 330 194 332 200 336 C 206 332 222 330 238 342 C 228 350 212 350 200 348 C 188 350 172 350 162 342 Z" fill={c} stroke={INK} strokeWidth={2.5} />
  </g>
);

// Mullah Omar -------------------------------------------------------------------------------------------------------
export const Omar: React.FC<Base & { variant?: "fighter" | "amir" | "plain"; mood?: Mood }> = ({ variant = "fighter", mood = "stern", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#c08a66", SHADE = "#9a6a4a";
  const open = 10 * (1 - cl(blink));
  const amir = variant === "amir";
  return (
    <Box height={height}>
      <Perahan color="#6e7064" vest={amir ? undefined : "#2a2a2e"} skin={SKIN} wave={wave} />
      {variant === "fighter" && <g><path d="M 118 404 L 262 650" stroke="#4a3a2a" strokeWidth={8} /><g transform="translate(150 600) rotate(-24)"><AK s={0.85} /></g></g>}
      {amir && (
        <g>
          {/* the khirqa: an old, dark cloak with a woven border, held open on the shoulders */}
          <path d="M 200 392 C 120 392 80 440 70 520 L 56 760 L 156 760 L 170 520 C 176 470 186 430 200 410 C 214 430 224 470 230 520 L 244 760 L 344 760 L 330 520 C 320 440 280 392 200 392 Z" fill="#4a3a2c" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 156 760 L 170 520 C 176 470 186 430 200 410 C 214 430 224 470 230 520 L 244 760" fill="none" stroke="#b8924a" strokeWidth={9} />
          <path d="M 156 760 L 170 520 C 176 470 186 430 200 410 C 214 430 224 470 230 520 L 244 760" fill="none" stroke="#6a4a22" strokeWidth={2} strokeDasharray="6 8" />
          {[470, 560, 650].map((y) => <path key={y} d={`M ${84 - (y - 470) * 0.05} ${y} q 30 10 60 0 M ${256 + (y - 470) * 0.05} ${y} q 30 10 60 0`} stroke="#000" strokeWidth={3} opacity={0.25} fill="none" />)}
        </g>
      )}
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={98} y={278} />
      {face(SKIN, 6)}
      <Turban c="#141418" />
      {/* left (viewer's right) eye normal; right eye (viewer's left) lost: closed, sunken, scarred */}
      <Brow color="#120d0a" y={248} dx={42} w={10} tilt={mood === "stern" ? 6 : 1} len={26} />
      <Eyes open={open} px={look * 4} iris="#1e140c" y={270} dx={42} rx={13} mood={mood} />
      <g>
        <ellipse cx={158} cy={271} rx={18} ry={11} fill={SKIN} />
        <ellipse cx={158} cy={272} rx={14} ry={7} fill={SHADE} opacity={0.6} />
        <path d="M 142 270 Q 158 278 174 270" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d="M 150 252 L 166 292 M 146 282 l 8 -4" stroke="#7a4a36" strokeWidth={3} strokeLinecap="round" opacity={0.8} />
      </g>
      <Nose skin={SKIN} y={268} long={4} w={1.6} />
      <LongBeard c="#141010" len={14} />
      <Mouth m={cl(talk)} y={362} w={15} mood={mood} />
    </Box>
  );
};

// mujahideen commander -------------------------------------------------------------------------------------------------
const MUJ = ["#6a6a4a", "#4f5236", "#8a7d56", "#3a3c2a"];
export const Warlord: React.FC<Base & { seed?: number; mood?: Mood; rifle?: boolean }> = ({ seed = 0, mood = "smile", rifle = true, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = ["#c8956f", "#b8865f", "#d4a47e"][seed % 3], SHADE = "#9a6a4a";
  const beard = ["#1d1612", "#3a2e26", "#241c16"][seed % 3];
  const pakol = ["#8a7a64", "#5a4e44", "#c8bca2"][seed % 3];
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <defs><Camo id={`tlMuj${seed}`} c={MUJ} /></defs>
      <Perahan color="#c8bca2" skin={SKIN} wave={wave} />
      {/* open field jacket over the perahan */}
      <path d="M 200 398 C 292 398 312 482 308 566 L 304 650 L 214 650 L 214 420 L 186 420 L 186 650 L 96 650 L 92 566 C 88 482 108 398 200 398 Z" fill={`url(#tlMuj${seed})`} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      {[[120, 470], [236, 470]].map(([x, y], i) => <rect key={i} x={x} y={y} width={44} height={38} rx={4} fill="#4f5236" stroke={INK} strokeWidth={3} />)}
      {/* bandolier */}
      <path d="M 124 412 L 276 640" stroke="#5a3e22" strokeWidth={20} />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={130 + i * 16.5} y={418 + i * 24.5} width={8} height={16} fill="#c9a44a" stroke={INK} strokeWidth={1.5} transform={`rotate(-34 ${134 + i * 16.5} ${426 + i * 24.5})`} />)}
      <path d="M 104 470 Q 78 540 88 612" stroke={`url(#tlMuj${seed})`} strokeWidth={26} fill="none" strokeLinecap="round" />
      <path d="M 296 470 Q 322 540 312 612" stroke={`url(#tlMuj${seed})`} strokeWidth={26} fill="none" strokeLinecap="round" />
      <circle cx={88} cy={618} r={13} fill={SKIN} stroke={INK} strokeWidth={4} />
      <circle cx={312} cy={618} r={13} fill={SKIN} stroke={INK} strokeWidth={4} />
      {rifle && <g transform="translate(150 604) rotate(-24)"><AK s={0.85} /></g>}
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={94} y={278} />
      {face(SKIN)}
      {/* pakol */}
      <path d="M 110 198 C 106 146 146 118 200 118 C 254 118 294 146 290 198 Z" fill={pakol} stroke={INK} strokeWidth={5} />
      <path d="M 104 214 C 102 188 140 176 200 176 C 260 176 298 188 296 214 C 294 234 260 240 200 240 C 140 240 106 234 104 214 Z" fill={pakol} stroke={INK} strokeWidth={5} />
      <path d="M 116 206 C 150 194 250 194 284 206" stroke="#000" strokeWidth={3} opacity={0.2} fill="none" />
      <Brow color="#1d1612" y={256} dx={40} w={9} tilt={7} len={24} />
      <Eyes open={open * 0.85} px={look * 4} iris="#2a1a10" y={276} dx={40} rx={13} lid={1} mood={mood === "smile" ? "neutral" : mood} />
      <Nose skin={SKIN} y={274} long={4} w={1.5} />
      <path d="M 150 300 l 30 22" stroke="#8a5a40" strokeWidth={3} strokeLinecap="round" opacity={0.8} />
      {/* short beard, moustache */}
      <path d="M 120 290 C 122 344 146 400 200 414 C 254 400 278 344 280 290 C 272 330 258 352 240 360 C 226 354 214 352 200 352 C 186 352 174 354 160 360 C 142 352 128 330 120 290 Z" fill={beard} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 162 346 C 178 334 194 336 200 340 C 206 336 222 334 238 346 C 228 356 212 354 200 352 C 188 354 172 356 162 346 Z" fill={beard} stroke={INK} strokeWidth={3} />
      {talk > 0.05 ? <Mouth m={cl(talk)} y={366} w={15} /> : <path d="M 180 368 Q 204 372 222 360" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />}
    </Box>
  );
};

// madrasa student, 1994 ------------------------------------------------------------------------------------------------------
const OldRifle: React.FC = () => (
  <g>
    <path d="M -160 -12 L -80 -16 L -80 8 L -160 16 Z" fill="#6a4426" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -82 -12 L 60 -12 L 60 4 L -82 6 Z" fill="#7a5030" stroke={INK} strokeWidth={4} />
    <rect x={-60} y={-20} width={70} height={10} fill="#3a3a3e" stroke={INK} strokeWidth={3} />
    <path d="M 60 -8 H 190" stroke="#2a2a2e" strokeWidth={8} />
    <path d="M -30 -20 l 14 -10" stroke="#3a3a3e" strokeWidth={5} />
  </g>
);
export const TalibStudent: React.FC<Base & { seed?: number; hold?: "book" | "rifle" | "none"; mood?: Mood }> = ({ seed = 0, hold = "book", mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = ["#c8977a", "#b8865f", "#d4a47e", "#a8754e"][seed % 4], SHADE = "#8e6446";
  const cloth = ["#e2ddd0", "#9aa69a", "#c8bca2", "#8a8e86"][seed % 4];
  const turban = ["#f2efe6", "#16161a", "#16161a", "#f2efe6"][seed % 4];
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Perahan color={cloth} skin={SKIN} wave={wave} />
      {hold === "book" && (
        <g transform="translate(150 560) rotate(-8)">
          <rect x={-46} y={-34} width={92} height={68} rx={4} fill="#1f5a3a" stroke={INK} strokeWidth={4} />
          <rect x={-36} y={-24} width={72} height={48} rx={3} fill="none" stroke="#c9a44a" strokeWidth={3} />
          <path d="M 0 -14 l 10 14 l -10 14 l -10 -14 Z" fill="#c9a44a" />
        </g>
      )}
      {hold === "rifle" && <g transform="translate(160 600) rotate(-30) scale(0.8)"><OldRifle /></g>}
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={90} y={276} />
      <path d="M 200 132 C 258 132 286 176 286 240 C 286 302 276 346 256 374 C 240 396 222 404 200 404 C 178 404 160 396 144 374 C 124 346 114 302 114 240 C 114 176 142 132 200 132 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <Turban c={turban} tail={seed % 2 ? "L" : "R"} />
      <Brow color="#140f0b" y={248} dx={40} w={7} tilt={mood === "stern" ? 5 : 0} len={22} />
      <Eyes open={open} px={look * 4} iris="#1e140c" y={268} dx={40} rx={13} mood={mood} />
      <Nose skin={SKIN} y={268} long={-2} w={1.1} />
      {/* thin first beard */}
      <path d="M 124 300 C 130 350 156 398 200 406 C 244 398 270 350 276 300 C 268 340 254 362 236 370 C 222 364 210 362 200 362 C 190 362 178 364 164 370 C 146 362 132 340 124 300 Z" fill="#241c16" stroke={INK} strokeWidth={3} strokeLinejoin="round" opacity={0.75} />
      <Mouth m={cl(talk)} y={356} w={13} mood={mood} />
    </Box>
  );
};

// Najibullah ----------------------------------------------------------------------------------------------------------
export const Najibullah: React.FC<Base & { mood?: Mood }> = ({ mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#c8956f", SHADE = "#a5734f";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#24262c" />
      <Suit jacket="#2c2f36" lapel="#24272e" tie="#7a2a2a" broad />
      <Arms color="#2c2f36" skin={SKIN} wave={wave} cuff="#f4f4f0" />
      <path d="M 160 396 L 160 414 L 240 414 L 240 396" fill="none" />
      <path d="M 166 356 L 162 404 L 238 404 L 234 356 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      <Ears skin={SKIN} dx={104} y={272} />
      {/* big, broad, full face, heavy jaw */}
      <path d="M 200 120 C 274 120 306 168 306 240 C 306 312 296 356 270 388 C 250 412 226 420 200 420 C 174 420 150 412 130 388 C 104 356 94 312 94 240 C 94 168 126 120 200 120 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* short dark hair, receding a little at the temples */}
      <path d="M 98 222 C 88 146 132 104 200 102 C 268 104 312 146 302 222 C 296 196 286 178 270 168 C 262 182 252 186 236 176 C 212 170 188 170 164 176 C 148 186 138 182 130 168 C 114 178 104 196 98 222 Z" fill="#1f1a16" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 98 222 L 104 262 M 302 222 L 296 262" stroke="#1f1a16" strokeWidth={10} strokeLinecap="round" />
      <Brow color="#14100c" y={238} dx={44} w={12} tilt={mood === "stern" ? 6 : 1} len={28} arch={5} />
      <Eyes open={open} px={look * 4} iris="#2a1a10" y={262} dx={44} rx={14} bags mood={mood} />
      <Nose skin={SKIN} y={262} long={4} w={2} />
      <path d="M 140 318 Q 130 348 146 370 M 260 318 Q 270 348 254 370" stroke={SHADE} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      {/* thick black moustache */}
      <path d="M 148 346 C 166 326 190 328 200 336 C 210 328 234 326 252 346 C 246 362 222 358 200 352 C 178 358 154 362 148 346 Z" fill="#14100c" stroke={INK} strokeWidth={3} />
      <Mouth m={cl(talk)} y={374} w={18} mood={mood} />
      <path d="M 170 404 Q 200 418 230 404" stroke={SHADE} strokeWidth={3} fill="none" />
    </Box>
  );
};

// Naseerullah Babar ----------------------------------------------------------------------------------------------------
export const Babar: React.FC<Base & { mood?: Mood }> = ({ mood = "smile", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#d2a280", SHADE = "#ae7e5e", WHITE = "#d9d7d2";
  const open = 9 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Perahan color="#d9d4c6" vest="#1d1d22" skin={SKIN} wave={wave} />
      {/* Pakistan flag pin on the waistcoat */}
      <g transform="translate(230 450)"><rect width={30} height={20} fill="#01411c" /><rect width={8} height={20} fill="#fff" /><circle cx={19} cy={10} r={5} fill="#fff" /><circle cx={21} cy={9} r={4.4} fill="#01411c" /><rect width={30} height={20} fill="none" stroke={INK} strokeWidth={1.5} /></g>
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={94} y={274} />
      <path d="M 200 120 C 262 120 290 166 290 236 C 290 306 280 352 258 382 C 242 404 222 412 200 412 C 178 412 158 404 142 382 C 120 352 110 306 110 236 C 110 166 138 120 200 120 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* white hair, combed straight back, full at the sides */}
      <path d="M 106 236 C 92 148 136 100 200 98 C 264 100 308 148 294 236 C 290 200 282 176 268 162 C 240 150 160 150 132 162 C 118 176 110 200 106 236 Z" fill={WHITE} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M ${124 + i * 25} ${166 - Math.abs(3 - i) * 2} C ${126 + i * 25} 140 ${140 + i * 20} 116 ${160 + i * 13} 104`} stroke="#9a968e" strokeWidth={3} fill="none" />)}
      <path d="M 158 186 Q 200 178 242 186" stroke={SHADE} strokeWidth={2.5} fill="none" opacity={0.7} />
      <Brow color="#dcd8d0" y={236} dx={40} w={8} tilt={mood === "stern" ? 5 : -1} len={24} />
      <Eyes open={open} px={look * 4} iris="#3a2a1e" y={262} dx={40} rx={12} bags mood={mood} />
      <Nose skin={SKIN} y={260} long={10} w={1.4} />
      <path d="M 150 316 Q 140 344 154 366 M 250 316 Q 260 344 246 366" stroke={SHADE} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      {/* thick white military moustache */}
      <path d="M 146 344 C 164 322 190 326 200 334 C 210 326 236 322 254 344 C 248 360 222 356 200 350 C 178 356 152 360 146 344 Z" fill={WHITE} stroke={INK} strokeWidth={3} />
      <Mouth m={cl(talk)} y={370} w={17} mood={mood} />
    </Box>
  );
};

// Soviet soldier, 1989 -------------------------------------------------------------------------------------------------------
export const Shuravi: React.FC<Base & { seed?: number; mood?: Mood; bag?: boolean }> = ({ seed = 0, mood = "neutral", bag = true, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = ["#e6c0a0", "#dcb090", "#eac8aa"][seed % 3], SHADE = "#c09474";
  const KH = "#a8a070";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#9a9264" shoe="#2a2420" />
      <path d={torsoPath()} fill={KH} stroke={INK} strokeWidth={LINE} />
      <path d="M 200 404 L 200 660" stroke="#6a6440" strokeWidth={3} />
      {[[124, 462], [232, 462]].map(([x, y], i) => <rect key={i} x={x} y={y} width={44} height={36} rx={4} fill="#9a9264" stroke={INK} strokeWidth={3} />)}
      <path d="M 92 600 H 308" stroke="#5a3e22" strokeWidth={12} />
      <rect x={186} y={592} width={28} height={18} rx={2} fill="#c9a44a" stroke={INK} strokeWidth={2} />
      {bag && <path d="M 280 420 C 330 440 340 560 300 600 C 280 560 276 480 280 420 Z" fill="#7a7450" stroke={INK} strokeWidth={4} />}
      <Arms color={KH} skin={SKIN} wave={wave} />
      <g transform="translate(150 600) rotate(-24)"><AK s={0.82} /></g>
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={92} y={278} />
      <path d="M 200 130 C 260 130 288 174 288 240 C 288 304 278 350 258 378 C 242 400 222 408 200 408 C 178 408 158 400 142 378 C 122 350 112 304 112 240 C 112 174 140 130 200 130 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* panama: the soft wide-brim field hat */}
      <path d="M 124 196 C 124 150 156 134 200 134 C 244 134 276 150 276 196 Z" fill={KH} stroke={INK} strokeWidth={5} />
      <path d="M 82 212 C 92 190 140 184 200 184 C 260 184 308 190 318 212 C 304 226 260 224 200 222 C 140 224 96 226 82 212 Z" fill={KH} stroke={INK} strokeWidth={5} />
      <path d="M 122 196 H 278" stroke="#6a6440" strokeWidth={4} />
      <path d="M 150 140 l 4 4 M 170 132 l 4 4 M 226 132 l -4 4 M 248 140 l -4 4" stroke={INK} strokeWidth={2.5} opacity={0.5} />
      <path d="M 116 220 C 118 236 120 244 124 250 M 284 220 C 282 236 280 244 276 250" stroke="#8a6a4a" strokeWidth={8} strokeLinecap="round" />
      <Brow color="#8a6a4a" y={250} dx={40} w={7} tilt={mood === "stern" ? 5 : -1} />
      <Eyes open={open} px={look * 4} iris="#4a6a8a" y={272} dx={40} rx={13} mood={mood} />
      <Nose skin={SKIN} y={270} long={-2} w={1.1} />
      <Mouth m={cl(talk)} y={356} w={15} mood={mood} />
    </Box>
  );
};

// Afghan village girl ----------------------------------------------------------------------------------------------------------
export const Girl: React.FC<Base & { seed?: number; mood?: Mood }> = ({ seed = 0, mood = "scared", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = ["#d8a882", "#cc9a74"][seed % 2];
  const dress = ["#a8323a", "#2a6a5a"][seed % 2], scarf = ["#e8e0cc", "#3a2a4a"][seed % 2];
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <path d="M 170 690 L 166 760 M 230 690 L 234 760" stroke="#2a2a2a" strokeWidth={22} strokeLinecap="round" />
      <g fill="#3a2e24" stroke={INK} strokeWidth={2}><ellipse cx={160} cy={766} rx={22} ry={9} /><ellipse cx={240} cy={766} rx={22} ry={9} /></g>
      <path d="M 200 398 C 280 398 300 480 296 566 L 318 720 C 270 734 130 734 82 720 L 104 566 C 100 480 120 398 200 398 Z" fill={dress} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      {[600, 640, 680].map((y) => <path key={y} d={`M ${96 - (y - 600) * 0.1} ${y} H ${304 + (y - 600) * 0.1}`} stroke="#e8c24a" strokeWidth={4} opacity={0.8} />)}
      {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={176 + i * 10} cy={430 + (i % 2) * 8} r={3} fill="#e8c24a" />)}
      <Arms color={dress} skin={SKIN} wave={wave} slim />
      <path d="M 104 250 C 92 150 136 100 200 98 C 264 100 308 150 296 250 C 306 330 316 400 306 470 L 94 470 C 84 400 94 330 104 250 Z" fill={scarf} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 132 250 C 132 176 162 148 200 148 C 238 148 268 176 268 250 C 268 320 248 378 200 390 C 152 378 132 320 132 250 Z" fill={SKIN} stroke={INK} strokeWidth={5} />
      <path d="M 140 210 C 160 168 240 168 260 210 C 240 194 160 194 140 210 Z" fill="#1d1612" />
      <Brow color="#1d1612" y={248} dx={32} w={5} tilt={mood === "scared" ? -6 : 0} len={18} />
      <Eyes open={open} px={look * 4} iris="#2a1a10" y={270} dx={32} rx={12} mood={mood} />
      <path d="M 198 272 C 197 292 194 302 190 312 C 196 320 206 320 210 312" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
      <Mouth m={cl(talk)} y={344} w={12} mood={mood} />
    </Box>
  );
};
