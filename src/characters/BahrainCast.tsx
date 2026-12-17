import React from "react";
import { Arms, Brow, Eyes, Legs, Mouth, Suit, torsoPath } from "./SyriaCast";
import { Box, Ears, M16, Neck } from "./BagramCast";

// Cast for the Bahrain video (V19). Same 400x800 box as the other rigs (feet at y≈766); all take
// blink/talk/look/wave/height. The Shah himself comes from SadatCast (Shah variant "suit" / "uniform").
//   ShahAbbas  — Shah Abbas I (1602), after the Safavid portraits: a long, thick moustache drooping far past the
//                chin, clean-shaven chin, large dark eyes, a tall white Safavid turban with the red baton (taj) and a
//                plume, a red robe with a gold sash.
//   Portuguese — a Portuguese captain of Hormuz/Bahrain (c. 1600): morion helmet, white ruff, pointed beard, breastplate.
//   Sheikh     — variant "fateh": Ahmad al-Fateh of Al Khalifa (1783): black beard, white ghutra, black agal, dark-brown
//                bisht with gold trim, a curved sword at the belt. variant "isa": Sheikh Isa bin Salman (ruler 1961–99):
//                full round face, short greying beard, a ready smile, white ghutra and agal, black bisht with gold.
//   Resident   — a British political resident / officer in the Gulf: white tropical uniform, white pith helmet,
//                ginger moustache.
//   Envoy      — the UN envoy (1349): an Italian diplomat — silver hair combed back, dark suit, round glasses.
//   Pezeshkpour— the Pan-Iranist leader in the Majlis: dark suit and tie, black hair combed back, glasses, moustache
//                (a generic likeness: no reference photo was reachable).
//   Hoveyda    — the prime minister: bald on top with a grey fringe, a pipe, an orchid in his lapel.
//   Deputy     — an Iranian MP of 1349 (seed 0–2): suits of the late 60s.
//   Bahraini   — kind "man" (thobe, ghutra), "woman" (black abaya), "diver" (pearl diver: bare-chested, loincloth,
//                nose clip on a cord).
//   Marine     — an Iranian marine of 1350: olive fatigues, steel helmet, rifle. No flag.

const INK = "#1d1512";
const LINE = 6;
type Base = { blink?: number; talk?: number; look?: number; wave?: number; height?: number };
type Mood = "neutral" | "smile" | "stern" | "scared";
const cl = (v: number) => Math.min(1, Math.max(0, v));

const Nose: React.FC<{ skin: string; y?: number; len?: number; w?: number; hook?: number }> = ({ skin, y = 258, len = 64, w = 1, hook = 0 }) => (
  <g>
    <path d={`M 195 ${y} C 195 ${y + len * 0.4} ${196 - 10 * w - hook} ${y + len * 0.7} ${200 - 18 * w} ${y + len * 0.88} C ${200 - 22 * w} ${y + len + 4} ${200 - 8 * w} ${y + len + 10} 200 ${y + len + 6 + hook} C ${200 + 8 * w} ${y + len + 10} ${200 + 22 * w} ${y + len + 4} ${200 + 18 * w} ${y + len * 0.88} C ${204 + 10 * w} ${y + len * 0.7} 205 ${y + len * 0.4} 205 ${y}`} fill={skin} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
    <path d={`M ${200 - 12 * w} ${y + len + 2} q 5 -4 8 0 M ${200 + 4 * w} ${y + len + 2} q 4 -4 8 0`} stroke={INK} strokeWidth={2.5} fill="none" opacity={0.5} />
  </g>
);
const Face: React.FC<{ skin: string; w?: number; top?: number; chin?: number }> = ({ skin, w = 0, top = 124, chin = 414 }) => (
  <path d={`M 200 ${top} C ${258 + w} ${top} ${288 + w} ${top + 46} ${288 + w} ${top + 114} C ${288 + w} ${top + 178} ${280 + w} ${chin - 72} ${262 + w * 0.6} ${chin - 42} C 246 ${chin - 12} 224 ${chin} 200 ${chin} C 176 ${chin} 154 ${chin - 12} ${138 - w * 0.6} ${chin - 42} C ${120 - w} ${chin - 72} ${112 - w} ${top + 178} ${112 - w} ${top + 114} C ${112 - w} ${top + 46} ${142 - w} ${top} 200 ${top} Z`} fill={skin} stroke={INK} strokeWidth={LINE} />
);
const Moustache: React.FC<{ y: number; c: string; w?: number; thick?: number; droop?: number }> = ({ y, c, w = 36, thick = 14, droop = 6 }) => (
  <path d={`M ${200 - w} ${y + droop} C ${200 - w + 6} ${y - 6} ${200 - 12} ${y - 10} 200 ${y - 5} C 212 ${y - 10} ${200 + w - 6} ${y - 6} ${200 + w} ${y + droop} C ${200 + w - 8} ${y + thick - 2} 214 ${y + thick - 6} 200 ${y + thick - 8} C 186 ${y + thick - 6} ${200 - w + 8} ${y + thick - 2} ${200 - w} ${y + droop} Z`} fill={c} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
);
// a full beard around the jaw (leaves the cheeks above y≈320 clear)
const Beard: React.FC<{ c: string; long?: number; w?: number }> = ({ c, long = 0, w = 0 }) => (
  <path d={`M ${112 - w} 270 C ${112 - w} 330 ${128 - w} ${384 + long * 0.5} ${158} ${414 + long} C 176 ${432 + long} 224 ${432 + long} 242 ${414 + long} C ${272 + w} ${384 + long * 0.5} ${288 + w} 330 ${288 + w} 270 C ${282 + w} 314 ${266 + w} 336 246 344 C 232 336 214 334 200 336 C 186 334 168 336 154 344 C ${134 - w} 336 ${118 - w} 314 ${112 - w} 270 Z`} fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
);
// thobe body: a long white robe to the ankles
const Thobe: React.FC<{ color: string; skin: string; wave: number; cloak?: string; trim?: string }> = ({ color, skin, wave, cloak, trim = "#d8b24a" }) => (
  <g>
    <path d="M 200 396 C 300 396 318 500 314 760 H 86 C 82 500 100 396 200 396 Z" fill={color} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
    <path d="M 200 404 L 200 520" stroke="#000" strokeWidth={3} opacity={0.15} />
    {cloak && (
      <g>
        <path d="M 120 402 C 78 470 68 620 74 760 H 154 C 148 600 158 470 176 404 Z M 280 402 C 322 470 332 620 326 760 H 246 C 252 600 242 470 224 404 Z" fill={cloak} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M 176 404 C 158 470 148 600 154 760 M 224 404 C 242 470 252 600 246 760" stroke={trim} strokeWidth={7} fill="none" />
      </g>
    )}
    <g transform={`rotate(${wave * 140} 112 470)`}><path d="M 112 470 Q 86 545 96 616" stroke={cloak ?? color} strokeWidth={28} fill="none" strokeLinecap="round" /><path d="M 112 470 Q 86 545 96 616" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.4} /><circle cx={96} cy={622} r={13} fill={skin} stroke={INK} strokeWidth={4} /></g>
    <path d="M 288 470 Q 314 545 304 616" stroke={cloak ?? color} strokeWidth={28} fill="none" strokeLinecap="round" /><path d="M 288 470 Q 314 545 304 616" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.4} />
    <circle cx={304} cy={622} r={13} fill={skin} stroke={INK} strokeWidth={4} />
  </g>
);
// ghutra (white headscarf) behind the face, falling over the shoulders; the front edge and the black agal go on top
const GhutraBack: React.FC<{ cloth?: string }> = ({ cloth = "#f8f6f0" }) => (
  <path d="M 92 230 C 76 150 124 92 200 90 C 276 92 324 150 308 230 L 330 450 L 278 450 C 294 360 292 290 280 240 L 120 240 C 108 290 106 360 122 450 L 70 450 Z" fill={cloth} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
);
const GhutraFront: React.FC<{ cloth?: string }> = ({ cloth = "#f8f6f0" }) => (
  <g>
    <path d="M 100 250 C 86 160 132 104 200 102 C 268 104 314 160 300 250 C 290 214 276 196 258 188 C 234 180 166 180 142 188 C 124 196 110 214 100 250 Z" fill={cloth} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 108 168 C 152 144 248 144 292 168" stroke="#141214" strokeWidth={14} fill="none" strokeLinecap="round" />
    <path d="M 110 188 C 152 164 248 164 290 188" stroke="#141214" strokeWidth={12} fill="none" strokeLinecap="round" />
  </g>
);

// Shah Abbas I ----------------------------------------------------------------------------------------------------------
export const ShahAbbas: React.FC<Base & { mood?: Mood }> = ({ mood = "stern", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#e0b48e", SHADE = "#bc8e6a";
  const open = 11 * (1 - cl(blink));
  return (
    <Box height={height}>
      {/* long red robe, gold sash, a dagger in the sash */}
      <path d="M 200 396 C 300 396 318 500 316 760 H 84 C 82 500 100 396 200 396 Z" fill="#a8282a" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 200 400 C 190 480 196 600 214 760" stroke="#7e1a1c" strokeWidth={6} fill="none" />
      {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={140 + (i % 4) * 40 + (i > 3 ? 20 : 0)} cy={620 + (i > 3 ? 70 : 0)} r={7} fill="#d8a640" opacity={0.7} />)}
      <path d="M 92 560 C 150 576 250 576 308 560 L 308 594 C 250 610 150 610 92 594 Z" fill="#e0b84a" stroke={INK} strokeWidth={4} />
      <path d="M 232 552 L 262 520 L 270 528 L 244 562 Z" fill="#6a4a2a" stroke={INK} strokeWidth={3} />
      <Arms color="#a8282a" skin={SKIN} wave={wave} cuff="#e0b84a" />
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={88} y={276} />
      <Face skin={SKIN} w={2} top={150} chin={412} />
      {/* the turban: white cloth wound round, the red baton rising from the top, a plume with a jewel */}
      <path d="M 96 236 C 84 168 132 132 200 130 C 268 132 316 168 304 236 C 286 220 250 212 200 212 C 150 212 114 220 96 236 Z" fill="#f6f2e8" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {[160, 180, 200].map((y, i) => <path key={y} d={`M ${104 + i * 4} ${y + 30} C 150 ${y + 4} 250 ${y + 4} ${296 - i * 4} ${y + 30}`} stroke="#d6cfc0" strokeWidth={4} fill="none" />)}
      <path d="M 184 134 L 190 54 L 210 54 L 216 134 Z" fill="#c0282a" stroke={INK} strokeWidth={4} />
      <path d="M 222 150 C 240 110 262 70 250 40 C 242 74 228 100 214 140 Z" fill="#2a2a2a" stroke={INK} strokeWidth={3} />
      <circle cx={222} cy={156} r={10} fill="#3a8a4a" stroke="#d8a640" strokeWidth={4} />
      {/* thick dark brows, big eyes */}
      <Brow color="#1a1210" y={250} dx={42} w={9} tilt={mood === "stern" ? 6 : 0} len={26} arch={7} />
      <Eyes open={open} px={look * 4} iris="#2a1a10" y={274} dx={42} rx={15} mood={mood} />
      <Nose skin={SKIN} y={274} len={58} w={1.05} hook={3} />
      <Mouth m={cl(talk)} y={374} w={16} mood={mood} />
      {/* the famous moustache: long and heavy, drooping well below the chin */}
      <path d="M 200 344 C 180 336 150 340 132 360 C 112 384 104 420 96 450 C 118 430 132 404 150 384 C 168 368 186 364 200 366 C 214 364 232 368 250 384 C 268 404 282 430 304 450 C 296 420 288 384 268 360 C 250 340 220 336 200 344 Z" fill="#1a1210" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    </Box>
  );
};

// a Portuguese captain, c. 1600 -----------------------------------------------------------------------------------------
export const Portuguese: React.FC<Base & { mood?: Mood }> = ({ mood = "stern", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#ecc8a8", SHADE = "#c8a080";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#3a2a22" shoe="#1a1410" slim />
      {/* puffed breeches */}
      <path d="M 120 600 C 100 650 130 690 170 680 L 200 640 L 230 680 C 270 690 300 650 280 600 Z" fill="#6a2a2a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d={torsoPath(true)} fill="#2a2e3a" stroke={INK} strokeWidth={LINE} />
      {/* steel breastplate */}
      <path d="M 200 410 C 258 412 274 470 270 540 C 266 590 240 616 200 618 C 160 616 134 590 130 540 C 126 470 142 412 200 410 Z" fill="#b8bcc4" stroke={INK} strokeWidth={5} />
      <path d="M 200 416 L 200 612" stroke="#8a8e96" strokeWidth={5} />
      <path d="M 156 450 Q 170 520 160 590" stroke="#fff" strokeWidth={5} opacity={0.4} fill="none" />
      <Arms color="#2a2e3a" skin={SKIN} wave={wave} slim cuff="#f4f0e6" />
      <Neck shade={SHADE} />
      {/* the white ruff */}
      <ellipse cx={200} cy={404} rx={86} ry={26} fill="#f6f2e8" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M ${124 + i * 15} 392 q 7 14 0 26`} stroke="#c8c0b0" strokeWidth={3} fill="none" />)}
      <Ears skin={SKIN} dx={88} y={276} />
      <Face skin={SKIN} w={-2} top={140} chin={408} />
      {/* the morion helmet: a crested steel cap with a brim curving up front and back */}
      <path d="M 70 222 C 110 236 290 236 330 222 C 316 246 286 252 200 252 C 114 252 84 246 70 222 Z" fill="#b8bcc4" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 116 228 C 108 160 146 120 200 118 C 254 120 292 160 284 228 Z" fill="#c8ccd4" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 150 120 C 170 76 230 76 250 120 C 230 112 170 112 150 120 Z" fill="#b0b4bc" stroke={INK} strokeWidth={4} />
      <path d="M 150 140 C 160 190 160 210 156 228" stroke="#fff" strokeWidth={5} opacity={0.35} fill="none" />
      <Brow color="#3a2418" y={262} dx={40} w={7} tilt={mood === "stern" ? 6 : 0} len={22} arch={5} />
      <Eyes open={open} px={look * 4} iris="#3a2a1a" y={282} dx={40} rx={12} mood={mood} />
      <Nose skin={SKIN} y={282} len={58} w={0.95} hook={2} />
      <Mouth m={cl(talk)} y={378} w={14} mood={mood} />
      {/* upturned moustache and a pointed beard */}
      <path d="M 150 360 C 170 346 190 352 200 358 C 210 352 230 346 250 360 C 236 356 220 362 200 366 C 180 362 164 356 150 360 Z" fill="#4a2c1a" stroke={INK} strokeWidth={2.5} />
      <path d="M 178 392 C 184 412 192 440 200 456 C 208 440 216 412 222 392 C 212 398 188 398 178 392 Z" fill="#4a2c1a" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    </Box>
  );
};

// Al Khalifa sheikhs ------------------------------------------------------------------------------------------------------
export const Sheikh: React.FC<Base & { variant?: "fateh" | "isa"; mood?: Mood; sword?: boolean }> = ({ variant = "fateh", mood = "neutral", sword, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const isa = variant === "isa";
  const SKIN = isa ? "#c89670" : "#b88660", SHADE = isa ? "#a47450" : "#946644";
  const open = (isa && mood === "smile" ? 8 : 10) * (1 - cl(blink));
  const BEARD = isa ? "#5a5450" : "#14100e";
  return (
    <Box height={height}>
      <Thobe color="#f4f2ec" skin={SKIN} wave={wave} cloak={isa ? "#1a1a1e" : "#5a3a22"} />
      {(sword ?? !isa) && (
        <g>
          <path d="M 252 560 C 280 600 300 660 296 720" stroke="#c8a040" strokeWidth={16} fill="none" strokeLinecap="round" />
          <path d="M 252 560 C 280 600 300 660 296 720" stroke={INK} strokeWidth={3} fill="none" opacity={0.5} />
          <path d="M 240 548 L 268 540 L 266 556 Z" fill="#c8a040" stroke={INK} strokeWidth={3} />
        </g>
      )}
      <GhutraBack />
      <Neck shade={SHADE} />
      <Face skin={SKIN} w={isa ? 10 : 0} top={130} chin={isa ? 418 : 410} />
      <GhutraFront />
      <Brow color={isa ? "#3a3430" : "#14100e"} y={244} dx={42} w={9} tilt={mood === "stern" ? 6 : 0} len={24} arch={isa ? 9 : 6} />
      <Eyes open={open} px={look * 4} iris="#2a1a10" y={268} dx={42} rx={13} mood={mood} />
      {isa && mood === "smile" && <path d="M 112 266 l -8 -4 M 288 266 l 8 -4" stroke={SHADE} strokeWidth={2.5} strokeLinecap="round" />}
      <Nose skin={SKIN} y={270} len={58} w={1.1} hook={isa ? 0 : 3} />
      <Beard c={BEARD} long={isa ? -10 : 14} w={isa ? 10 : 0} />
      <Moustache y={350} c={BEARD} w={32} thick={12} droop={6} />
      {talk > 0.05 ? <Mouth m={cl(talk)} y={374} w={14} mood={mood} /> : mood === "smile"
        ? <path d="M 176 368 Q 200 388 224 368 Q 200 376 176 368 Z" fill="#fff" stroke="#6a3a2e" strokeWidth={3.5} strokeLinejoin="round" />
        : <path d="M 184 374 Q 200 378 216 374" stroke="#6a3a2e" strokeWidth={4} fill="none" strokeLinecap="round" />}
    </Box>
  );
};

// a British political resident / officer in the Gulf -----------------------------------------------------------------------
export const Resident: React.FC<Base & { mood?: Mood }> = ({ mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#f0c8b0", SHADE = "#d0a088", W = "#f2f0e8";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#e8e6de" shoe="#2a2018" />
      <path d={torsoPath()} fill={W} stroke={INK} strokeWidth={LINE} />
      {/* stand collar, gold buttons, shoulder boards, a medal ribbon */}
      <rect x={170} y={392} width={60} height={26} rx={6} fill={W} stroke={INK} strokeWidth={4} />
      <path d="M 200 418 L 200 670" stroke="#d6d2c6" strokeWidth={3} />
      {[450, 500, 550, 600].map((y) => <circle key={y} cx={200} cy={y} r={6} fill="#d4af37" stroke={INK} strokeWidth={1.5} />)}
      {[[112, 406], [236, 406]].map(([x, y], i) => <rect key={i} x={x} y={y} width={52} height={16} rx={5} fill="#d4af37" stroke={INK} strokeWidth={3} />)}
      <rect x={128} y={456} width={40} height={14} fill="#2a5aa0" stroke={INK} strokeWidth={2} /><rect x={140} y={456} width={14} height={14} fill="#c8202a" />
      <path d="M 96 604 H 304" stroke="#8a6a3a" strokeWidth={14} />
      <Arms color={W} skin={SKIN} wave={wave} />
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={92} y={276} />
      <Face skin={SKIN} w={2} top={140} chin={414} />
      {/* white pith helmet */}
      <path d="M 66 226 C 100 212 300 212 334 226 C 320 248 80 248 66 226 Z" fill="#f4f2ea" stroke={INK} strokeWidth={4} />
      <path d="M 104 222 C 96 150 140 104 200 102 C 260 104 304 150 296 222 Z" fill="#f8f6f0" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 106 204 C 150 194 250 194 294 204" stroke="#c8a86a" strokeWidth={10} fill="none" />
      <circle cx={200} cy={100} r={10} fill="#d4af37" stroke={INK} strokeWidth={3} />
      <Brow color="#a0602a" y={256} dx={40} w={7} tilt={mood === "stern" ? 6 : 0} len={22} arch={6} />
      <Eyes open={open} px={look * 4} iris="#4a6a8a" y={278} dx={40} rx={12} mood={mood} />
      <Nose skin={SKIN} y={278} len={58} w={0.95} />
      <Mouth m={cl(talk)} y={378} w={15} mood={mood} />
      {/* ginger moustache, waxed ends */}
      <path d="M 200 354 C 186 346 160 346 140 352 C 126 356 118 348 114 340 C 116 360 132 366 150 364 C 170 362 190 362 200 360 C 210 362 230 362 250 364 C 268 366 284 360 286 340 C 282 348 274 356 260 352 C 240 346 214 346 200 354 Z" fill="#b8682a" stroke={INK} strokeWidth={2.5} />
    </Box>
  );
};

// the UN envoy, 1349 ------------------------------------------------------------------------------------------------------
export const Envoy: React.FC<Base & { mood?: Mood }> = ({ mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#ecc4a4", SHADE = "#c8a080";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#22242c" />
      <Suit jacket="#2a2e3a" lapel="#22252e" tie="#4a6aa0" slim />
      <Arms color="#2a2e3a" skin={SKIN} wave={wave} cuff="#f4f4f0" slim />
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={90} y={276} />
      <Face skin={SKIN} w={0} top={126} chin={412} />
      {/* silver hair combed straight back */}
      <path d="M 112 240 C 98 150 140 100 200 98 C 262 100 304 150 288 240 C 284 200 276 178 264 166 C 240 152 160 152 136 166 C 124 178 116 200 112 240 Z" fill="#c8c8cc" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {[140, 170, 200, 230, 258].map((x, i) => <path key={i} d={`M ${x} 158 Q ${x + 4} 124 ${x + 10} 106`} stroke="#9a9aa0" strokeWidth={3} fill="none" />)}
      <Brow color="#8a8a90" y={238} dx={40} w={7} tilt={mood === "stern" ? 5 : 0} len={22} arch={6} />
      <Eyes open={open} px={look * 4} iris="#3a3a2a" y={262} dx={40} rx={12} bags mood={mood} />
      <g fill="none" stroke="#2a2a2a" strokeWidth={4.5}><circle cx={160} cy={262} r={25} /><circle cx={240} cy={262} r={25} /><path d="M 185 258 Q 200 250 215 258" /></g>
      <Nose skin={SKIN} y={264} len={64} w={1} hook={2} />
      <path d="M 150 330 Q 140 354 156 372 M 250 330 Q 260 354 244 372" stroke={SHADE} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Mouth m={cl(talk)} y={366} w={16} mood={mood} />
    </Box>
  );
};

// the Pan-Iranist leader --------------------------------------------------------------------------------------------------
export const Pezeshkpour: React.FC<Base & { mood?: Mood }> = ({ mood = "stern", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#d8aa88", SHADE = "#b48664";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#1e2026" />
      <Suit jacket="#262830" lapel="#1e2026" tie="#3a2a2a" />
      <Arms color="#262830" skin={SKIN} wave={wave} cuff="#f4f4f0" />
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={92} y={276} />
      <Face skin={SKIN} w={4} top={124} chin={414} />
      <path d="M 110 236 C 98 148 142 100 200 98 C 258 100 302 148 290 236 C 286 196 276 176 262 166 C 238 156 214 158 200 160 C 182 158 160 156 138 166 C 124 176 114 196 110 236 Z" fill="#1a1614" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {[[150, 150], [190, 140], [230, 146]].map(([x, y], i) => <path key={i} d={`M ${x} ${y} Q ${x + 10} ${y - 24} ${x + 26} ${y - 34}`} stroke="#3a3430" strokeWidth={3} fill="none" />)}
      <Brow color="#141010" y={238} dx={42} w={10} tilt={mood === "stern" ? 8 : 0} len={26} arch={4} />
      <Eyes open={open} px={look * 4} iris="#1e140c" y={264} dx={42} rx={12} mood={mood} />
      <g fill="#ffffff18" stroke="#1a1a1a" strokeWidth={5}><rect x={122} y={242} width={68} height={44} rx={12} /><rect x={210} y={242} width={68} height={44} rx={12} /><path d="M 190 256 Q 200 250 210 256" fill="none" /></g>
      <Nose skin={SKIN} y={268} len={60} w={1.05} />
      <Mouth m={cl(talk)} y={370} w={16} mood={mood} />
      <Moustache y={348} c="#141010" w={30} thick={12} droop={4} />
    </Box>
  );
};

// Amir-Abbas Hoveyda -------------------------------------------------------------------------------------------------------
export const Hoveyda: React.FC<Base & { mood?: Mood; pipe?: boolean }> = ({ mood = "smile", pipe = true, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#e2b896", SHADE = "#c09676";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#2a2a30" />
      <Suit jacket="#34363e" lapel="#2a2c34" tie="#6a2a3a" broad />
      {/* the orchid in his lapel */}
      <g transform="translate(250 452)"><circle r={10} fill="#c87ad0" stroke={INK} strokeWidth={2} />{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={Math.cos((a * Math.PI) / 180) * 12} cy={Math.sin((a * Math.PI) / 180) * 12} rx={9} ry={6} fill="#e0a0e8" stroke={INK} strokeWidth={1.5} transform={`rotate(${a} ${Math.cos((a * Math.PI) / 180) * 12} ${Math.sin((a * Math.PI) / 180) * 12})`} />)}<circle r={5} fill="#f4e04a" /></g>
      <Arms color="#34363e" skin={SKIN} wave={wave} cuff="#f4f4f0" />
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={96} y={276} />
      <Face skin={SKIN} w={8} top={120} chin={418} />
      {/* bald crown with a grey fringe over the ears */}
      <path d="M 104 250 C 100 220 106 196 116 182 L 126 250 Z M 296 250 C 300 220 294 196 284 182 L 274 250 Z" fill="#8e8a86" stroke={INK} strokeWidth={3} />
      <path d="M 150 136 C 180 124 220 124 250 136" stroke="#fff" strokeWidth={6} opacity={0.25} fill="none" strokeLinecap="round" />
      <Brow color="#4a4440" y={238} dx={42} w={8} tilt={mood === "stern" ? 5 : -2} len={24} arch={8} />
      <Eyes open={open} px={look * 4} iris="#2a1a10" y={264} dx={42} rx={12} bags mood={mood} />
      <Nose skin={SKIN} y={266} len={66} w={1.2} hook={3} />
      <path d="M 146 336 Q 136 360 154 380 M 254 336 Q 264 360 246 380" stroke={SHADE} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <Mouth m={cl(talk)} y={372} w={18} mood={mood} />
      {pipe && (
        <g>
          <path d="M 214 378 L 262 402" stroke="#2a1a10" strokeWidth={9} strokeLinecap="round" />
          <path d="M 252 392 L 286 392 L 282 436 Q 268 446 256 436 Z" fill="#6a3a1e" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <ellipse cx={269} cy={392} rx={17} ry={5} fill="#2a1a10" />
        </g>
      )}
    </Box>
  );
};

// an Iranian MP, 1349 --------------------------------------------------------------------------------------------------------
export const Deputy: React.FC<Base & { seed?: number; mood?: Mood }> = ({ seed = 0, mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const s = seed % 3;
  const SKIN = ["#d4a888", "#c8986e", "#dcb496"][s], SHADE = ["#b08664", "#a4764e", "#b89474"][s];
  const open = 10 * (1 - cl(blink));
  const J = ["#3a3e48", "#4a4238", "#2a2c34"][s];
  return (
    <Box height={height}>
      <Legs color="#24262c" />
      <Suit jacket={J} lapel="#1e2026" tie={["#6a2a2a", "#2a3a6a", "#3a3a3a"][s]} />
      <Arms color={J} skin={SKIN} wave={wave} cuff="#f4f4f0" />
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={92} y={276} />
      <Face skin={SKIN} w={[2, 8, 0][s]} top={124} chin={414} />
      {s === 0 && <path d="M 110 236 C 98 148 142 100 200 98 C 258 100 302 148 290 236 C 284 196 272 176 256 166 C 230 156 170 156 144 166 C 128 176 116 196 110 236 Z" fill="#2a2420" stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
      {s === 1 && <path d="M 104 248 C 100 220 106 196 116 182 L 126 248 Z M 296 248 C 300 220 294 196 284 182 L 274 248 Z M 150 132 C 180 120 220 120 250 132 C 230 140 170 140 150 132 Z" fill="#4a4440" stroke={INK} strokeWidth={3} />}
      {s === 2 && <path d="M 112 232 C 100 150 142 104 200 102 C 258 104 300 150 288 232 C 280 196 270 180 256 170 C 236 176 212 166 200 156 C 186 166 164 176 144 170 C 130 180 120 196 112 232 Z" fill="#6a6660" stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
      <Brow color={["#1a1410", "#3a3430", "#5a5650"][s]} y={238} dx={40} w={8} tilt={mood === "stern" ? 6 : 0} len={24} arch={6} />
      <Eyes open={open} px={look * 4} iris="#1e140c" y={264} dx={40} rx={12} bags={s !== 0} mood={mood} />
      {s === 2 && <g fill="none" stroke="#2a2a2a" strokeWidth={4.5}><rect x={126} y={244} width={64} height={40} rx={8} /><rect x={210} y={244} width={64} height={40} rx={8} /><path d="M 190 256 Q 200 250 210 256" /></g>}
      <Nose skin={SKIN} y={266} len={60} w={1.05} />
      <Mouth m={cl(talk)} y={370} w={16} mood={mood} />
      {s !== 1 && <Moustache y={348} c={["#1a1410", "", "#4a4640"][s]} w={30} thick={12} droop={4} />}
    </Box>
  );
};

// Bahraini people --------------------------------------------------------------------------------------------------------------
export const Bahraini: React.FC<Base & { kind?: "man" | "woman" | "diver"; seed?: number; mood?: Mood }> = ({ kind = "man", seed = 0, mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const s = seed % 3;
  const SKIN = ["#b8845c", "#a47450", "#c8946c"][s], SHADE = ["#946640", "#845a38", "#a47450"][s];
  const open = (kind === "woman" ? 11 : 10) * (1 - cl(blink));
  if (kind === "woman") {
    return (
      <Box height={height}>
        <path d="M 200 120 C 300 120 318 260 316 420 C 330 560 340 700 330 764 H 70 C 60 700 70 560 84 420 C 82 260 100 120 200 120 Z" fill="#141416" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
        <path d="M 150 420 C 140 560 140 680 150 764 M 250 420 C 260 560 260 680 250 764" stroke="#2a2a2e" strokeWidth={4} fill="none" />
        <path d="M 200 168 C 252 168 272 206 272 256 C 272 312 262 346 246 368 C 234 384 218 392 200 392 C 182 392 166 384 154 368 C 138 346 128 312 128 256 C 128 206 148 168 200 168 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
        <path d="M 124 290 C 116 200 146 160 200 158 C 254 160 284 200 276 290 C 268 238 252 210 232 200 C 212 192 188 192 168 200 C 148 210 132 238 124 290 Z" fill="#141416" stroke={INK} strokeWidth={4} />
        <Brow color="#1a1210" y={246} dx={36} w={6} tilt={-2} len={20} arch={8} />
        <Eyes open={open} px={look * 4} iris="#2a1a10" y={268} dx={36} rx={13} mood={mood} />
        <path d="M 150 262 l -8 -6 M 250 262 l 8 -6" stroke={INK} strokeWidth={3} />
        <Nose skin={SKIN} y={272} len={46} w={0.7} />
        <Mouth m={cl(talk)} y={350} w={13} mood={mood} lip="#9a4a46" />
      </Box>
    );
  }
  if (kind === "diver") {
    return (
      <Box height={height}>
        <path d="M 176 640 L 170 760 M 224 640 L 230 760" stroke={SKIN} strokeWidth={22} strokeLinecap="round" />
        <path d="M 176 640 L 170 760 M 224 640 L 230 760" stroke={INK} strokeWidth={2} opacity={0.3} strokeLinecap="round" />
        <path d={torsoPath(true)} fill={SKIN} stroke={INK} strokeWidth={LINE} />
        <path d="M 160 470 Q 180 490 196 470 M 204 470 Q 220 490 240 470" stroke={SHADE} strokeWidth={4} fill="none" />
        <path d="M 116 600 C 150 620 250 620 284 600 L 270 690 C 240 700 160 700 130 690 Z" fill="#e8e2d0" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        {/* a basket for the oysters at the belt */}
        <path d="M 250 600 L 300 600 L 292 660 L 258 660 Z" fill="#b89058" stroke={INK} strokeWidth={4} />
        {[612, 628, 644].map((y) => <path key={y} d={`M 252 ${y} H 298`} stroke="#8a6a3a" strokeWidth={2.5} />)}
        <Arms color={SKIN} skin={SKIN} wave={wave} slim />
        <Neck shade={SHADE} />
        <Ears skin={SKIN} dx={88} y={272} />
        <Face skin={SKIN} top={124} chin={410} />
        <path d="M 114 228 C 104 150 144 104 200 102 C 256 104 296 150 286 228 C 280 196 270 180 256 170 C 226 160 174 160 144 170 C 130 180 120 196 114 228 Z" fill="#141010" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <Brow color="#141010" y={238} dx={40} w={8} len={22} arch={5} />
        <Eyes open={open} px={look * 4} iris="#1e140c" y={262} dx={40} rx={12} mood={mood} />
        <Nose skin={SKIN} y={264} len={58} w={1.05} />
        {/* nose clip (fitam) on a cord */}
        <path d="M 186 318 L 214 318" stroke="#6a5a3a" strokeWidth={7} strokeLinecap="round" />
        <path d="M 214 318 C 250 330 270 380 262 420" stroke="#6a5a3a" strokeWidth={3} fill="none" />
        <Mouth m={cl(talk)} y={366} w={15} mood={mood} />
        <Moustache y={346} c="#141010" w={28} thick={10} droop={4} />
      </Box>
    );
  }
  return (
    <Box height={height}>
      <Thobe color={["#f4f2ec", "#e8e2d2", "#f0ece0"][s]} skin={SKIN} wave={wave} />
      <GhutraBack cloth={s === 1 ? "#f2e8e8" : "#f8f6f0"} />
      <Neck shade={SHADE} />
      <Face skin={SKIN} w={[0, 4, -2][s]} top={130} chin={410} />
      <GhutraFront cloth={s === 1 ? "#f2e8e8" : "#f8f6f0"} />
      {s === 1 && <g clipPath="url(#bhChk)"><clipPath id="bhChk"><path d="M 100 250 C 86 160 132 104 200 102 C 268 104 314 160 300 250 C 290 214 276 196 258 188 C 234 180 166 180 142 188 C 124 196 110 214 100 250 Z" /></clipPath>{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${100 + i * 22} 100 L ${80 + i * 22} 260`} stroke="#c0282a" strokeWidth={3} strokeDasharray="6 6" opacity={0.7} />)}</g>}
      <Brow color="#141010" y={244} dx={40} w={8} tilt={mood === "stern" ? 6 : 0} len={22} arch={6} />
      <Eyes open={open} px={look * 4} iris="#1e140c" y={268} dx={40} rx={12} mood={mood} />
      <Nose skin={SKIN} y={270} len={56} w={1.05} hook={s === 0 ? 2 : 0} />
      {s !== 2 && <Beard c="#141010" long={s === 0 ? 0 : -8} />}
      <Moustache y={350} c="#141010" w={30} thick={11} droop={5} />
      <Mouth m={cl(talk)} y={374} w={14} mood={mood} />
    </Box>
  );
};

// an Iranian marine, 1350 ------------------------------------------------------------------------------------------------------
export const Marine: React.FC<Base & { seed?: number; mood?: Mood; rifle?: boolean }> = ({ seed = 0, mood = "stern", rifle = true, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const s = seed % 3;
  const SKIN = ["#d0a07e", "#c4926c", "#dab090"][s], SHADE = ["#ac7e5c", "#a07048", "#b48c6c"][s];
  const open = 10 * (1 - cl(blink));
  const U = "#6a7048", D = "#525836";
  return (
    <Box height={height}>
      <Legs color={D} shoe="#1a1410" />
      <path d={torsoPath()} fill={U} stroke={INK} strokeWidth={LINE} />
      <path d="M 170 400 L 200 440 L 230 400" fill={U} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {[[128, 462], [228, 462]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width={44} height={38} rx={4} fill={U} stroke={INK} strokeWidth={3} /><path d={`M ${x} ${y + 12} H ${x + 44}`} stroke={INK} strokeWidth={2.5} /></g>)}
      <path d="M 96 600 H 304" stroke="#3a3420" strokeWidth={16} />
      {[130, 170, 230, 270].map((x) => <rect key={x} x={x - 14} y={588} width={28} height={30} rx={4} fill="#4a4a2a" stroke={INK} strokeWidth={2.5} />)}
      {rifle && <M16 x={150} y={610} rot={-26} s={0.9} />}
      <Arms color={U} skin={SKIN} wave={wave} />
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={90} y={278} />
      <Face skin={SKIN} top={132} chin={412} />
      {/* steel helmet with net */}
      <path d="M 92 236 C 82 150 132 108 200 106 C 268 108 318 150 308 236 C 280 226 120 226 92 236 Z" fill="#5a6040" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${110 + i * 34} 120 L ${96 + i * 38} 232`} stroke="#3e4228" strokeWidth={2.5} />)}
      <path d="M 92 236 C 120 226 280 226 308 236 L 304 250 C 280 240 120 240 96 250 Z" fill="#4a5034" stroke={INK} strokeWidth={4} />
      <Brow color="#141010" y={262} dx={40} w={9} tilt={mood === "stern" ? 6 : 0} len={22} arch={5} />
      <Eyes open={open} px={look * 4} iris="#1e140c" y={282} dx={40} rx={12} mood={mood} />
      <Nose skin={SKIN} y={282} len={56} w={1} />
      <Mouth m={cl(talk)} y={374} w={15} mood={mood} />
      {s !== 2 && <Moustache y={352} c="#141010" w={30} thick={11} droop={4} />}
    </Box>
  );
};
