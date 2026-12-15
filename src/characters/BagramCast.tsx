import React from "react";
import { Arms, Brow, Eyes, Legs, Mouth, Suit, torsoPath } from "./SyriaCast";
import { AK } from "./BinLadenCast";

// Cast for the Bagram / fall of Kabul video (V11). Same 400x800 box as the other rigs (feet at y≈766); all take
// blink/talk/look/wave/height.
//   Ghani      — Ashraf Ghani, president of Afghanistan 2014–21: long, lean face; bald crown with a fringe of short
//                white hair over the ears and the back; short, neatly trimmed white beard and moustache; deep-set eyes
//                with heavy lids and bags, a long prominent nose, deep lines from nose to mouth. Usually bare-headed
//                in a light perahan tunban under a dark waistcoat; `turban` gives the black lungee he wore at
//                ceremonies.
//   Baradar    — Mullah Abdul Ghani Baradar, the Taliban's chief negotiator, at the Doha signing (29 Feb 2020): big
//                white turban, long salt-and-pepper beard (dark, streaked with grey), rounded face, white
//                perahan tunban under a black waistcoat.
//   Khalilzad  — Zalmay Khalilzad, US envoy who signed the Doha agreement: almost bald with a short grey fringe,
//                round face with full cheeks, clean-shaven, dark heavy eyebrows, dark suit, blue tie.
//   Kohistani  — the Afghan commander of Bagram in July 2021 (Gen. Mir Asadullah Kohistani): Afghan army officer in
//                green-brown camouflage, peaked service cap with the gold badge, grey moustache.
//   AnaSoldier — Afghan National Army soldier: green woodland-type camouflage, helmet, M16 rifle.
//   Talib      — Taliban fighter, 2021: black (or white) turban with a loose tail, long black beard, perahan tunban
//                in grey / olive / white, waistcoat, AK; `flag` holds the white Taliban flag on a pole.
//   UsSoldier  — US soldier, 2021 (82nd Airborne at Kabul airport): OCP (MultiCam) uniform, helmet with night-vision
//                goggles, coyote plate carrier, M4. kind "general" = Maj. Gen. Chris Donahue, the last soldier to
//                board (helmet, NVG flipped down, rifle, two stars on the chest patch).
//   AfghanCivilian — kind "man" (perahan tunban, pakol cap, beard), "young" (shirt and jeans, clean-shaven),
//                "woman" (dark headscarf and long coat), "boy".

const INK = "#1d1512";
const LINE = 6;
type Base = { blink?: number; talk?: number; look?: number; wave?: number; height?: number };
type Mood = "neutral" | "smile" | "stern" | "scared";
const cl = (v: number) => Math.min(1, Math.max(0, v));
export const Box: React.FC<{ height: number; children: React.ReactNode }> = ({ height, children }) => (
  <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>{children}</svg>
);
export const Neck: React.FC<{ shade: string }> = ({ shade }) => <path d="M 172 356 L 172 404 L 228 404 L 228 356 Z" fill={shade} stroke={INK} strokeWidth={4} />;
export const Ears: React.FC<{ skin: string; y?: number; dx?: number }> = ({ skin, y = 272, dx = 96 }) => (
  <g>{[200 - dx, 200 + dx].map((x) => <g key={x}><ellipse cx={x} cy={y} rx={15} ry={26} fill={skin} stroke={INK} strokeWidth={LINE} /><path d={`M ${x + (x < 200 ? 4 : -4)} ${y - 12} q ${x < 200 ? -6 : 6} 12 0 24`} stroke={INK} strokeWidth={2.5} fill="none" opacity={0.5} /></g>)}</g>
);
export const Nose: React.FC<{ skin: string; y?: number; long?: number; w?: number }> = ({ skin, y = 266, long = 0, w = 1 }) => (
  <path d={`M 196 ${y} C 196 ${y + 24 + long} ${190 - 4 * w} ${y + 40 + long} ${182 - 6 * w} ${y + 54 + long} C ${190 - 2 * w} ${y + 70 + long} ${210 + 2 * w} ${y + 70 + long} ${218 + 6 * w} ${y + 54 + long} C ${210 + 4 * w} ${y + 40 + long} 204 ${y + 24 + long} 204 ${y}`} fill={skin} stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
);
// perahan tunban: the long tunic over loose trousers
export const Perahan: React.FC<{ color: string; vest?: string; skin: string; wave?: number }> = ({ color, vest, skin, wave = 0 }) => (
  <g>
    <path d="M 168 690 L 160 762 M 232 690 L 240 762" stroke={color} strokeWidth={30} strokeLinecap="round" />
    <g fill="#3a2e24" stroke={INK} strokeWidth={2}><ellipse cx={154} cy={766} rx={24} ry={9} /><ellipse cx={246} cy={766} rx={24} ry={9} /></g>
    <path d="M 200 398 C 290 398 310 480 306 566 L 316 712 C 280 724 120 724 84 712 L 94 566 C 90 480 110 398 200 398 Z" fill={color} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
    <path d="M 200 404 L 200 500" stroke="#000" strokeWidth={3} opacity={0.18} />
    <path d="M 120 712 C 140 640 150 600 140 560 M 280 712 C 260 640 250 600 260 560" stroke="#000" strokeWidth={3} opacity={0.08} fill="none" />
    {vest && (
      <g>
        <path d="M 164 404 C 120 412 104 470 104 560 L 110 650 L 186 650 L 186 470 Z" fill={vest} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M 236 404 C 280 412 296 470 296 560 L 290 650 L 214 650 L 214 470 Z" fill={vest} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M 130 540 H 168 M 232 540 H 270" stroke="#000" strokeWidth={3} opacity={0.35} />
        {[500, 560, 620].map((y) => <circle key={y} cx={180} cy={y} r={4} fill="#111" />)}
      </g>
    )}
    <Arms color={color} skin={skin} wave={wave} />
  </g>
);

// Ashraf Ghani ---------------------------------------------------------------------------------------------------
export const Ghani: React.FC<Base & { mood?: Mood; turban?: boolean }> = ({ mood = "neutral", turban = false, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#cf9f7e", SHADE = "#ad7c5c", WHITE = "#e9e6df";
  const open = 9 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Perahan color="#e6e0d2" vest="#3a3c42" skin={SKIN} wave={wave} />
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={92} y={276} />
      {/* long lean face, narrow jaw */}
      <path d="M 200 116 C 262 116 290 164 290 236 C 290 312 280 362 258 392 C 242 414 222 422 200 422 C 178 422 158 414 142 392 C 120 362 110 312 110 236 C 110 164 138 116 200 116 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {!turban ? (
        <g>
          {/* bald crown with a shine, white fringe over the ears and round the back */}
          <path d="M 150 150 C 170 132 214 128 240 140" stroke="#fff" strokeWidth={8} opacity={0.25} fill="none" strokeLinecap="round" />
          <path d="M 110 250 C 104 214 108 192 118 176 C 124 190 126 214 128 244 Z" fill={WHITE} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
          <path d="M 290 250 C 296 214 292 192 282 176 C 276 190 274 214 272 244 Z" fill={WHITE} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
          <path d="M 152 140 C 160 132 172 128 182 128" stroke={SHADE} strokeWidth={2.5} fill="none" opacity={0.6} />
        </g>
      ) : (
        <g>
          {/* black lungee wound high, a white stripe, the tail over the shoulder */}
          <path d="M 98 214 C 80 140 128 82 200 80 C 272 82 320 140 302 214 C 274 196 238 190 200 190 C 162 190 126 196 98 214 Z" fill="#1c1c20" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 108 192 C 150 150 236 122 294 152 M 116 162 C 160 118 236 98 286 116" stroke="#e8e4da" strokeWidth={5} fill="none" opacity={0.8} />
          <path d="M 296 210 C 320 270 318 360 300 440 L 278 430 C 292 360 292 290 282 222 Z" fill="#1c1c20" stroke={INK} strokeWidth={4} />
        </g>
      )}
      {/* high forehead lines */}
      <path d="M 160 196 Q 200 186 240 196 M 166 214 Q 200 206 234 214" stroke={SHADE} strokeWidth={2.5} fill="none" opacity={0.7} />
      {/* white brows, deep-set heavy-lidded eyes with bags */}
      <Brow color="#d8d4cc" y={246} dx={40} w={7} tilt={mood === "stern" ? 4 : -2} len={26} arch={4} />
      <path d="M 140 258 Q 160 250 180 258 M 220 258 Q 240 250 260 258" stroke={SHADE} strokeWidth={4} fill="none" />
      <Eyes open={open} px={look * 4} iris="#3a2a1e" y={270} dx={40} rx={13} bags mood={mood} />
      <Nose skin={SKIN} y={266} long={10} w={1.3} />
      <path d="M 158 318 Q 150 350 160 370 M 242 318 Q 250 350 240 370" stroke={SHADE} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      {/* short trimmed white beard along the jaw and chin, moustache */}
      <path d="M 120 312 C 124 362 150 412 200 424 C 250 412 276 362 280 312 C 272 352 258 380 240 392 C 228 382 214 378 200 378 C 186 378 172 382 160 392 C 142 380 128 352 120 312 Z" fill={WHITE} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${140 + i * 13} ${360 + Math.abs(4.5 - i) * -6 + 30} l 2 8`} stroke="#b8b4ac" strokeWidth={2} />)}
      <path d="M 166 350 C 180 340 192 340 200 344 C 208 340 220 340 234 350 C 226 360 212 360 200 356 C 188 360 174 360 166 350 Z" fill={WHITE} stroke={INK} strokeWidth={3} />
      <Mouth m={cl(talk)} y={368} w={15} mood={mood} />
    </Box>
  );
};

// Mullah Baradar ---------------------------------------------------------------------------------------------------
export const Baradar: React.FC<Base & { mood?: Mood }> = ({ mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#c8956f", SHADE = "#a5734f";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Perahan color="#f1eee6" vest="#1f1f24" skin={SKIN} wave={wave} />
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={98} y={278} />
      {/* rounded, full face */}
      <path d="M 200 126 C 268 126 298 172 298 242 C 298 310 288 352 264 382 C 246 404 224 412 200 412 C 176 412 154 404 136 382 C 112 352 102 310 102 242 C 102 172 132 126 200 126 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* big white turban, wound in layers, with a loose tail */}
      <path d="M 86 222 C 60 136 118 66 200 64 C 282 66 340 136 314 222 C 284 200 244 192 200 192 C 156 192 116 200 86 222 Z" fill="#f7f5ef" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 96 200 C 140 148 232 116 304 150 M 104 168 C 150 118 236 92 296 116 M 130 120 C 170 92 230 84 274 100" stroke="#cfcac0" strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d="M 92 212 C 70 262 74 330 90 400 L 114 394 C 100 330 100 272 112 222 Z" fill="#f7f5ef" stroke={INK} strokeWidth={4} />
      <Brow color="#2a221c" y={244} dx={42} w={9} tilt={mood === "stern" ? 5 : 1} len={26} />
      <Eyes open={open} px={look * 4} iris="#2a1a10" y={268} dx={42} rx={13} mood={mood} />
      <Nose skin={SKIN} y={266} long={2} w={1.6} />
      {/* long salt-and-pepper beard */}
      <path d="M 110 262 C 110 330 124 400 156 450 C 172 476 228 476 244 450 C 276 400 290 330 290 262 C 284 312 268 336 248 346 C 232 338 216 336 200 338 C 184 336 168 338 152 346 C 132 336 116 312 110 262 Z" fill="#3a3632" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M ${136 + (i % 8) * 18} ${364 + Math.floor(i / 8) * 40} q 4 16 -2 30`} stroke="#bdb8b0" strokeWidth={3} fill="none" opacity={0.85} />)}
      <path d="M 162 348 C 178 336 192 338 200 342 C 208 338 222 336 238 348 C 228 358 212 356 200 354 C 188 356 172 358 162 348 Z" fill="#4a4540" stroke={INK} strokeWidth={3} />
      <path d="M 150 350 C 160 366 166 372 172 380 M 250 350 C 240 366 234 372 228 380" stroke="#8a847c" strokeWidth={3} fill="none" opacity={0.7} />
      <Mouth m={cl(talk)} y={370} w={15} mood={mood} />
    </Box>
  );
};

// Zalmay Khalilzad -------------------------------------------------------------------------------------------------
export const Khalilzad: React.FC<Base & { mood?: Mood }> = ({ mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#d6a888", SHADE = "#b5866a";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#22242c" />
      <Suit jacket="#2a2d36" lapel="#23262e" tie="#2f5c9a" broad />
      <Arms color="#2a2d36" skin={SKIN} wave={wave} cuff="#f4f4f0" />
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={100} y={274} />
      {/* round face, full cheeks and a soft double chin */}
      <path d="M 200 118 C 270 118 302 168 302 240 C 302 312 290 356 264 386 C 246 406 224 414 200 414 C 176 414 154 406 136 386 C 110 356 98 312 98 240 C 98 168 130 118 200 118 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 166 402 Q 200 420 234 402" stroke={SHADE} strokeWidth={3} fill="none" />
      {/* almost bald: a shine on top, short grey fringe at the sides */}
      <path d="M 150 146 C 170 128 222 124 248 138" stroke="#fff" strokeWidth={8} opacity={0.25} fill="none" strokeLinecap="round" />
      <path d="M 100 244 C 96 206 104 186 116 172 C 120 190 122 214 122 242 Z" fill="#a9a6a2" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M 300 244 C 304 206 296 186 284 172 C 280 190 278 214 278 242 Z" fill="#a9a6a2" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      {/* heavy dark brows */}
      <Brow color="#2a2420" y={240} dx={42} w={11} tilt={mood === "stern" ? 5 : 0} len={28} arch={6} />
      <Eyes open={open} px={look * 4} iris="#3a2a1e" y={266} dx={42} rx={13} bags mood={mood} />
      <Nose skin={SKIN} y={264} long={4} w={1.8} />
      <path d="M 144 316 Q 136 344 150 362 M 256 316 Q 264 344 250 362" stroke={SHADE} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <Mouth m={cl(talk)} y={356} w={22} mood={mood === "neutral" ? "smile" : mood} />
    </Box>
  );
};

// camouflage fill
export const Camo: React.FC<{ id: string; c: string[] }> = ({ id, c }) => (
  <pattern id={id} width={96} height={96} patternUnits="userSpaceOnUse">
    <rect width={96} height={96} fill={c[0]} />
    <path d="M 6 12 C 22 0 44 10 36 24 C 28 36 8 32 6 12 Z" fill={c[1]} />
    <path d="M 54 42 C 72 30 92 44 82 60 C 72 72 50 64 54 42 Z" fill={c[2]} />
    <path d="M 14 62 C 26 54 42 60 38 72 C 32 86 12 80 14 62 Z" fill={c[1]} />
    <path d="M 62 6 C 72 2 84 10 78 18 C 70 26 58 18 62 6 Z" fill={c[3] ?? c[2]} />
    <path d="M 40 32 C 46 28 54 32 50 38 C 46 42 38 38 40 32 Z" fill={c[3] ?? c[1]} />
  </pattern>
);
const ANA_CAMO = ["#6b7350", "#4a5236", "#8a7a56", "#2f3424"];
const OCP = ["#b4a684", "#8a7d5a", "#6b6648", "#d3c6a2"];

// Afghan general (commander of Bagram) --------------------------------------------------------------------------------
export const Kohistani: React.FC<Base & { mood?: Mood }> = ({ mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#c8956f", SHADE = "#a5734f";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <defs><Camo id="bgAna1" c={ANA_CAMO} /></defs>
      <Legs color="#5a6244" shoe="#1a1a1a" />
      <path d={torsoPath()} fill="url(#bgAna1)" stroke={INK} strokeWidth={LINE} />
      <path d="M 200 404 L 200 670" stroke="#2f3424" strokeWidth={4} />
      {[[124, 466], [234, 466]].map(([x, y], i) => <rect key={i} x={x} y={y} width={44} height={40} rx={4} fill="url(#bgAna1)" stroke={INK} strokeWidth={3} />)}
      {/* rank on the chest tab, name tape, Afghan flag patch */}
      <rect x={186} y={440} width={28} height={38} rx={3} fill="#3a3f2a" stroke={INK} strokeWidth={2} />
      {[450, 466].map((y) => <path key={y} d={`M 190 ${y} l 10 -6 l 10 6`} stroke="#d4af37" strokeWidth={3} fill="none" />)}
      <g transform="translate(94 470)"><rect width={36} height={24} fill="#111" /><rect x={12} width={12} height={24} fill="#c1272d" /><rect x={24} width={12} height={24} fill="#007a36" /><rect width={36} height={24} fill="none" stroke={INK} strokeWidth={2} /></g>
      <path d="M 92 606 H 308" stroke="#2a2a20" strokeWidth={14} />
      <Arms color="#5f6849" skin={SKIN} wave={wave} />
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={96} y={278} />
      <path d="M 200 124 C 264 124 294 170 294 240 C 294 308 284 352 260 382 C 242 404 222 412 200 412 C 178 412 158 404 140 382 C 116 352 106 308 106 240 C 106 170 136 124 200 124 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* peaked service cap, olive, gold badge and braid */}
      <path d="M 104 206 C 98 132 146 100 200 100 C 254 100 302 132 296 206 Z" fill="#4e5638" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 100 206 H 300 L 304 224 H 96 Z" fill="#2f3424" stroke={INK} strokeWidth={4} />
      <path d="M 116 210 H 284" stroke="#d4af37" strokeWidth={5} />
      <path d="M 126 224 C 156 252 244 252 274 224 Z" fill="#141414" stroke={INK} strokeWidth={4} />
      <circle cx={200} cy={162} r={18} fill="#d4af37" stroke={INK} strokeWidth={3} />
      <path d="M 190 162 h 20 M 200 152 v 20" stroke="#8a6a20" strokeWidth={3} />
      <path d="M 106 236 C 110 252 112 262 118 270 M 294 236 C 290 252 288 262 282 270" stroke="#8e8a84" strokeWidth={8} strokeLinecap="round" />
      <Brow color="#3a342e" y={254} dx={40} w={8} tilt={mood === "stern" ? 5 : 1} />
      <Eyes open={open} px={look * 4} iris="#2a1a10" y={276} dx={40} rx={13} bags mood={mood} />
      <Nose skin={SKIN} y={272} long={4} w={1.4} />
      {/* thick grey moustache */}
      <path d="M 156 350 C 172 334 192 336 200 342 C 208 336 228 334 244 350 C 236 364 214 360 200 356 C 186 360 164 364 156 350 Z" fill="#8e8a84" stroke={INK} strokeWidth={3} />
      <Mouth m={cl(talk)} y={374} w={16} mood={mood} />
    </Box>
  );
};

// M16 rifle
export const M16: React.FC<{ x?: number; y?: number; rot?: number; s?: number; color?: string }> = ({ x = 150, y = 600, rot = -24, s = 0.9, color = "#1f1f22" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -150 -16 L -70 -20 L -70 8 L -150 14 Z" fill={color} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <rect x={-72} y={-24} width={130} height={26} rx={3} fill={color} stroke={INK} strokeWidth={4} />
    <path d="M -40 -24 L -40 -40 L 10 -40 L 10 -24" fill="none" stroke={color} strokeWidth={8} />
    <rect x={56} y={-20} width={70} height={18} rx={6} fill="#2e2e32" stroke={INK} strokeWidth={3} />
    <rect x={124} y={-14} width={70} height={7} fill={color} stroke={INK} strokeWidth={2} />
    <path d="M 10 2 L 22 52 L 40 48 L 30 2 Z" fill={color} stroke={INK} strokeWidth={3} />
    <path d="M -30 2 L -38 40 L -22 42 L -16 2 Z" fill={color} stroke={INK} strokeWidth={3} />
  </g>
);

// Afghan army soldier -----------------------------------------------------------------------------------------------
export const AnaSoldier: React.FC<Base & { mood?: Mood; seed?: number; rifle?: boolean }> = ({ mood = "neutral", seed = 0, rifle = true, blink = 0, talk = 0, look = 0, height = 800 }) => {
  const SKIN = ["#c8956f", "#b8865f", "#d4a47e"][seed % 3], SHADE = "#a17150";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <defs><Camo id={`bgAna${seed}s`} c={ANA_CAMO} /></defs>
      <Legs color="#5a6244" shoe="#1a1a1a" />
      <path d={torsoPath()} fill={`url(#bgAna${seed}s)`} stroke={INK} strokeWidth={LINE} />
      <path d="M 122 430 L 278 430 L 286 600 L 114 600 Z" fill="#4a5236" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {[136, 176, 216, 252].map((x) => <rect key={x} x={x} y={520} width={30} height={50} rx={4} fill="#3e452c" stroke={INK} strokeWidth={3} />)}
      <g transform="translate(232 448)"><rect width={36} height={24} fill="#111" /><rect x={12} width={12} height={24} fill="#c1272d" /><rect x={24} width={12} height={24} fill="#007a36" /><rect width={36} height={24} fill="none" stroke={INK} strokeWidth={2} /></g>
      <path d="M 296 470 Q 322 540 312 612" stroke="#5f6849" strokeWidth={26} fill="none" strokeLinecap="round" />
      <circle cx={312} cy={620} r={13} fill={SKIN} stroke={INK} strokeWidth={4} />
      <path d="M 104 470 Q 78 540 88 612" stroke="#5f6849" strokeWidth={26} fill="none" strokeLinecap="round" />
      <circle cx={88} cy={620} r={13} fill={SKIN} stroke={INK} strokeWidth={4} />
      {rifle && <M16 />}
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={94} y={280} />
      <path d="M 200 130 C 262 130 290 174 290 242 C 290 306 280 350 258 378 C 242 400 222 408 200 408 C 178 408 158 400 142 378 C 120 350 110 306 110 242 C 110 174 138 130 200 130 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* helmet with a camo cover */}
      <path d="M 96 236 C 84 144 136 96 200 96 C 264 96 316 144 304 236 C 296 226 288 220 280 218 L 120 218 C 112 220 104 226 96 236 Z" fill={`url(#bgAna${seed}s)`} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 112 214 H 288" stroke="#2f3424" strokeWidth={7} />
      <path d="M 116 236 Q 130 330 170 380 M 284 236 Q 270 330 230 380" stroke="#2a2a20" strokeWidth={4} fill="none" />
      <Brow color="#1d1612" y={250} dx={40} w={8} tilt={mood === "stern" ? 5 : 0} />
      <Eyes open={open} px={look * 4} iris="#2a1a10" y={272} dx={40} rx={13} mood={mood} />
      <Nose skin={SKIN} y={270} long={0} w={1.2} />
      <path d="M 120 290 C 124 340 150 396 200 406 C 250 396 276 340 280 290" fill="none" stroke="#1d1612" strokeWidth={10} opacity={0.18} />
      <path d="M 164 344 C 178 334 194 336 200 340 C 206 336 222 334 236 344 C 228 352 212 352 200 350 C 188 352 172 352 164 344 Z" fill="#1d1612" stroke={INK} strokeWidth={3} />
      <Mouth m={cl(talk)} y={366} w={16} mood={mood} />
    </Box>
  );
};

// the white Taliban flag (Islamic Emirate): white field, the shahada in black
export const TalibanFlag: React.FC<{ w: number; t?: number; pole?: boolean }> = ({ w, t = 0, pole = true }) => {
  const h = w * 0.62;
  const wv = (x: number) => Math.sin(t * 3 + x / 60) * (x / w) * 10;
  const edge = (y: number) => `M 0 ${y} C ${w * 0.33} ${y + wv(w * 0.33)} ${w * 0.66} ${y + wv(w * 0.66)} ${w} ${y + wv(w)}`;
  return (
    <g>
      {pole && <path d={`M -6 -14 V ${h * 3}`} stroke="#6a5a44" strokeWidth={10} strokeLinecap="round" />}
      <path d={`${edge(0)} L ${w} ${h + wv(w)} C ${w * 0.66} ${h + wv(w * 0.66)} ${w * 0.33} ${h + wv(w * 0.33)} 0 ${h} Z`} fill="#f7f6f2" stroke={INK} strokeWidth={4} />
      {["لا إله إلا الله", "محمد رسول الله"].map((l, i) => <text key={i} x={w / 2} y={h * (0.44 + i * 0.32) + wv(w / 2)} textAnchor="middle" fontFamily="'Noto Naskh Arabic', serif" fontWeight={700} fontSize={w * 0.13} fill="#111">{l}</text>)}
    </g>
  );
};

// Taliban fighter ----------------------------------------------------------------------------------------------------
export const Talib: React.FC<Base & { seed?: number; rifle?: boolean; flag?: boolean; mood?: Mood }> = ({ seed = 0, rifle = true, flag = false, mood = "stern", blink = 0, talk = 0, look = 0, wave = 0, height = 800, }) => {
  const SKIN = ["#c8977a", "#b8865f", "#d4a47e", "#a8754e"][seed % 4], SHADE = "#8e6446";
  const cloth = ["#7c8270", "#d8d2c2", "#5a5e52", "#8a7e66", "#4a4c52"][seed % 5];
  const vest = ["#2a2a2e", "#5a4a36", "#1f2620", "#3a3a40", "#6a6250"][seed % 5];
  const turban = ["#16161a", "#16161a", "#f2efe6", "#16161a", "#3a3a40"][seed % 5];
  const beard = ["#16110d", "#2a201a", "#16110d", "#3a2e26"][seed % 4];
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      {flag && <g><path d="M 44 70 V 720" stroke="#6a5a44" strokeWidth={10} strokeLinecap="round" /><g transform="translate(-150 76)"><TalibanFlag w={194} pole={false} /></g></g>}
      <Perahan color={cloth} vest={vest} skin={SKIN} wave={flag ? 1 : wave} />
      {rifle && !flag && <g transform="translate(150 600) rotate(-24)"><AK s={0.85} /></g>}
      {rifle && flag && <g transform="translate(300 520) rotate(80)"><AK s={0.7} /></g>}
      <path d="M 120 404 L 250 640" stroke="#4a3a2a" strokeWidth={8} opacity={0.8} />
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={92} y={276} />
      <path d="M 200 130 C 260 130 288 174 288 240 C 288 304 278 350 258 378 C 242 400 222 408 200 408 C 178 408 158 400 142 378 C 122 350 112 304 112 240 C 112 174 140 130 200 130 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* turban, wound high, with the tail hanging on one side */}
      <path d="M 92 226 C 68 144 120 72 200 70 C 280 72 332 144 308 226 C 278 204 240 196 200 196 C 160 196 122 204 92 226 Z" fill={turban} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 102 202 C 150 154 232 124 298 156 M 110 170 C 160 124 232 100 290 120" stroke={turban === "#f2efe6" ? "#c8c2b6" : "#3a3a42"} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M 300 214 C 324 270 322 360 304 460 L 280 452 C 294 370 294 290 286 224 Z" fill={turban} stroke={INK} strokeWidth={4} />
      <Brow color="#140f0b" y={246} dx={40} w={9} tilt={mood === "stern" ? 6 : 1} />
      <Eyes open={open} px={look * 4} iris="#1e140c" y={266} dx={40} rx={13} mood={mood} />
      <Nose skin={SKIN} y={266} long={2} w={1.2} />
      {/* long full beard */}
      <path d="M 114 254 C 116 320 128 396 160 452 C 176 478 224 478 240 452 C 272 396 284 320 286 254 C 278 300 266 324 246 334 C 230 328 214 326 200 328 C 186 326 170 328 154 334 C 134 324 122 300 114 254 Z" fill={beard} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 164 340 C 178 330 194 332 200 336 C 206 332 222 330 236 340 C 228 348 212 348 200 346 C 188 348 172 348 164 340 Z" fill={beard} stroke={INK} strokeWidth={2.5} />
      <Mouth m={cl(talk)} y={360} w={14} mood={mood} />
    </Box>
  );
};

// US soldier 2021 / Maj. Gen. Donahue --------------------------------------------------------------------------------
export const UsSoldier: React.FC<Base & { kind?: "soldier" | "general"; mood?: Mood; nvg?: boolean; seed?: number }> = ({ kind = "soldier", mood = "neutral", nvg, seed = 0, blink = 0, talk = 0, look = 0, height = 800 }) => {
  const SKIN = ["#e2b896", "#c99272", "#8e5e40", "#d8a684"][seed % 4], SHADE = "#a87a5a";
  const gen = kind === "general";
  const down = nvg ?? gen;
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <defs><Camo id={`bgOcp${seed}`} c={OCP} /></defs>
      <Legs color="#9a8c68" shoe="#7a6646" />
      <path d={torsoPath()} fill={`url(#bgOcp${seed})`} stroke={INK} strokeWidth={LINE} />
      {/* coyote plate carrier with pouches */}
      <path d="M 118 420 L 282 420 L 290 610 L 110 610 Z" fill="#8a7650" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {[130, 168, 206, 244].map((x) => <rect key={x} x={x} y={520} width={32} height={56} rx={4} fill="#7a6846" stroke={INK} strokeWidth={3} />)}
      <rect x={150} y={440} width={100} height={60} rx={6} fill="#7a6846" stroke={INK} strokeWidth={3} />
      {gen ? (
        <g><rect x={176} y={450} width={48} height={36} rx={4} fill="#5a5a3a" stroke={INK} strokeWidth={2} />{[188, 212].map((x) => <path key={x} d={`M ${x} 458 l 3 8 l 8 0 l -6 5 l 2 8 l -7 -5 l -7 5 l 2 -8 l -6 -5 l 8 0 Z`} fill="#1a1a1a" />)}</g>
      ) : (
        <g transform="translate(176 452)"><rect width={48} height={28} fill="#5a5a3a" /><path d="M 0 0 H 48 V 28 H 0 Z" fill="none" stroke={INK} strokeWidth={2} /><path d="M 4 6 H 22 V 16 H 4 Z" fill="#3a3a2a" /></g>
      )}
      <path d="M 296 470 Q 322 540 312 612" stroke="#a89a74" strokeWidth={26} fill="none" strokeLinecap="round" />
      <circle cx={312} cy={620} r={13} fill="#5a4a32" stroke={INK} strokeWidth={4} />
      <path d="M 104 470 Q 78 540 88 612" stroke="#a89a74" strokeWidth={26} fill="none" strokeLinecap="round" />
      <circle cx={88} cy={620} r={13} fill="#5a4a32" stroke={INK} strokeWidth={4} />
      <M16 color="#2a2a2c" s={0.82} />
      <g transform="translate(110 470)"><rect width={34} height={22} fill="#3a3a2a" stroke={INK} strokeWidth={2} />{[0, 1, 2].map((i) => <path key={i} d={`M 14 ${3 + i * 6} H 34`} stroke="#6a6a50" strokeWidth={2.5} />)}<rect width={14} height={11} fill="#4a4a36" /></g>
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={94} y={280} />
      <path d="M 200 130 C 262 130 290 174 290 242 C 290 306 280 350 258 378 C 242 400 222 408 200 408 C 178 408 158 400 142 378 C 120 350 110 306 110 242 C 110 174 138 130 200 130 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* high-cut helmet, coyote, NVG mount and rails */}
      <path d="M 98 236 C 86 140 138 92 200 92 C 262 92 314 140 302 236 L 286 232 L 284 206 L 116 206 L 114 232 Z" fill="#8f7d58" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 104 206 H 296" stroke="#6a5a3e" strokeWidth={6} />
      <rect x={108} y={168} width={16} height={46} rx={4} fill="#3a3a30" stroke={INK} strokeWidth={2.5} />
      <rect x={276} y={168} width={16} height={46} rx={4} fill="#3a3a30" stroke={INK} strokeWidth={2.5} />
      <rect x={180} y={108} width={40} height={30} rx={5} fill="#2a2a26" stroke={INK} strokeWidth={3} />
      {down ? (
        <g>
          <path d="M 200 138 V 210" stroke="#2a2a26" strokeWidth={10} />
          <rect x={132} y={232} width={136} height={56} rx={14} fill="#1f2420" stroke={INK} strokeWidth={4} />
          <circle cx={166} cy={260} r={20} fill="#5ad07a" stroke={INK} strokeWidth={3} opacity={0.9} />
          <circle cx={234} cy={260} r={20} fill="#5ad07a" stroke={INK} strokeWidth={3} opacity={0.9} />
        </g>
      ) : (
        <g>
          <rect x={150} y={136} width={100} height={36} rx={12} fill="#1f2420" stroke={INK} strokeWidth={3} />
          <Brow color="#4a3628" y={250} dx={40} w={8} tilt={mood === "stern" ? 5 : 0} />
          <Eyes open={open} px={look * 4} iris="#3a2a1e" y={272} dx={40} rx={13} mood={mood} />
        </g>
      )}
      <Nose skin={SKIN} y={282} long={-4} w={1.1} />
      <path d="M 116 236 Q 130 330 170 380 M 284 236 Q 270 330 230 380" stroke="#3a3428" strokeWidth={4} fill="none" />
      <Mouth m={cl(talk)} y={362} w={16} mood={mood} />
    </Box>
  );
};

// Afghan civilians -------------------------------------------------------------------------------------------------------
export const AfghanCivilian: React.FC<Base & { kind?: "man" | "young" | "woman" | "boy"; seed?: number; mood?: Mood }> = ({ kind = "man", seed = 0, mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = ["#d4a47e", "#c8956f", "#b8865f", "#e0b494"][seed % 4], SHADE = "#a6764f";
  const open = 10 * (1 - cl(blink));
  const cloth = ["#9aa6a8", "#c8bca2", "#6a7a8a", "#e2ddd0", "#8a7a64"][seed % 5];
  const face = <path d="M 200 130 C 260 130 288 174 288 240 C 288 304 278 350 258 378 C 242 400 222 408 200 408 C 178 408 158 400 142 378 C 122 350 112 304 112 240 C 112 174 140 130 200 130 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />;
  if (kind === "woman") return (
    <Box height={height}>
      <path d="M 200 396 C 290 396 312 480 308 566 L 320 764 L 80 764 L 92 566 C 88 480 110 396 200 396 Z" fill="#2a2a34" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <Arms color="#2a2a34" skin={SKIN} wave={wave} />
      <path d="M 96 250 C 84 150 130 98 200 96 C 270 98 316 150 304 250 C 312 330 322 400 316 460 L 84 460 C 78 400 88 330 96 250 Z" fill={["#3a2a4a", "#1d2a3a", "#4a2a2a"][seed % 3]} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 128 246 C 128 170 160 140 200 140 C 240 140 272 170 272 246 C 272 320 250 380 200 392 C 150 380 128 320 128 246 Z" fill={SKIN} stroke={INK} strokeWidth={5} />
      <Brow color="#1d1612" y={250} dx={34} w={6} tilt={mood === "stern" ? 4 : -2} len={20} />
      <Eyes open={open} px={look * 4} iris="#2a1a10" y={272} dx={34} rx={12} mood={mood} />
      <path d="M 197 272 C 196 296 192 310 188 320 C 194 330 206 330 212 320" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <Mouth m={cl(talk)} y={350} w={14} mood={mood} />
    </Box>
  );
  const young = kind === "young", boy = kind === "boy";
  return (
    <Box height={height * (boy ? 0.72 : 1)}>
      <g transform={boy ? "translate(0 0)" : undefined}>
        {young ? (
          <g>
            <Legs color="#2f4a6a" shoe="#e8e4da" />
            <path d={torsoPath(true)} fill={cloth} stroke={INK} strokeWidth={LINE} />
            <path d="M 170 402 L 200 440 L 230 402" fill="none" stroke={INK} strokeWidth={3} />
            <Arms color={cloth} skin={SKIN} wave={wave} slim />
          </g>
        ) : <Perahan color={cloth} vest={seed % 2 ? "#3a3a40" : undefined} skin={SKIN} wave={wave} />}
        <Neck shade={SHADE} />
        <Ears skin={SKIN} dx={92} y={276} />
        {face}
        {kind === "man" ? (
          <g>
            {/* pakol: the rolled wool cap */}
            <path d="M 112 200 C 108 150 146 124 200 124 C 254 124 292 150 288 200 Z" fill={["#8a7a64", "#5a4e44", "#c8bca2"][seed % 3]} stroke={INK} strokeWidth={5} />
            <path d="M 106 214 C 104 190 140 180 200 180 C 260 180 296 190 294 214 C 292 232 260 236 200 236 C 140 236 108 232 106 214 Z" fill={["#7a6a54", "#4a4038", "#b8ac92"][seed % 3]} stroke={INK} strokeWidth={5} />
          </g>
        ) : (
          <path d="M 114 236 C 104 164 146 120 200 118 C 256 120 298 164 286 236 C 280 206 268 188 250 180 C 224 190 178 190 150 180 C 132 188 120 206 114 236 Z" fill="#1f1812" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        )}
        <Brow color="#1d1612" y={252} dx={40} w={8} tilt={mood === "stern" ? 5 : mood === "scared" ? -6 : 0} />
        <Eyes open={open} px={look * 4} iris="#2a1a10" y={274} dx={40} rx={13} mood={mood} />
        <Nose skin={SKIN} y={272} long={young || boy ? -6 : 2} w={1.1} />
        {kind === "man" && <path d="M 116 262 C 118 322 132 380 160 420 C 176 444 224 444 240 420 C 268 380 282 322 284 262 C 276 304 264 326 246 336 C 230 330 214 328 200 330 C 186 328 170 330 154 336 C 136 326 124 304 116 262 Z" fill="#241c16" stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
        {young && <path d="M 166 340 C 180 332 194 334 200 338 C 206 334 220 332 234 340 C 226 346 212 346 200 344 C 188 346 174 346 166 340 Z" fill="#241c16" stroke={INK} strokeWidth={2} opacity={0.8} />}
        <Mouth m={cl(talk)} y={362} w={14} mood={mood} />
      </g>
    </Box>
  );
};
