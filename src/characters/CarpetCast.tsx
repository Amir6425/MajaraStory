import React from "react";
import { Arms, Blush, Brow, Eyes, Legs, Mouth, Suit, torsoPath } from "./SyriaCast";
import { Box, Ears, Neck } from "./BagramCast";

// Cast for the carpet-gift video (V27: the Shah's Washington carpet, White House, 15 Nov 1977 = 24 Aban 1356).
// Same 400x800 box as the other rigs (feet at y≈766); all take blink/talk/look/wave/height. The Shah and Farah come
// from SadatCast (Shah variant "suit" with tears; Farah with coat=...).
//   Carter     — Jimmy Carter in 1977: thick sandy-brown hair with a side part, swept over the forehead and full over
//                the ears; the famous very wide toothy grin; blue eyes with crow's feet; long straight nose; ruddy cheeks;
//                navy suit, light-blue shirt, striped tie.
//   Rosalynn   — Rosalynn Carter: short dark-brown wavy bob, warm smile, coat.
//   Student    — Iranian student protester in the US, 1977: face hidden behind a plain white mask (they hid from SAVAK),
//                placard «DOWN WITH THE SHAH». seed changes jacket / mask (white mask, paper bag).
//   Supporter  — pro-Shah demonstrator with a framed portrait of the Shah on a stick and «WELCOME SHAH».
//   Police     — US Park Police: blue uniform, white riot helmet with a visor, optional gas mask, baton.
//   Weaver     — Isfahan carpet weaver: a woman in a floral headscarf on the loom bench; Master — the ostad with the
//                cartoon (naqsheh) on squared paper, calling the colours.

const INK = "#1d1512";
const LINE = 6;
type Base = { blink?: number; talk?: number; look?: number; wave?: number; height?: number };
type Mood = "neutral" | "smile" | "stern" | "scared";
const cl = (v: number) => Math.min(1, Math.max(0, v));

const Tears: React.FC<{ y: number; dx: number }> = ({ y, dx }) => (
  <g fill="#bfe0f4" stroke="#5a8ab0" strokeWidth={2}>
    <path d={`M ${200 - dx + 6} ${y + 12} q -6 12 0 18 q 6 -6 0 -18 Z`} />
    <path d={`M ${200 + dx - 6} ${y + 12} q -6 14 0 22 q 6 -8 0 -22 Z`} />
  </g>
);
const Hanky: React.FC = () => (
  // a white handkerchief held up to the face (tear gas)
  <path d="M 120 320 C 110 290 150 278 170 296 C 186 290 200 312 190 330 C 196 352 160 366 140 352 C 120 356 108 336 120 320 Z" fill="#fbfbf6" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
);

// Jimmy Carter ------------------------------------------------------------------------------------------------------
export const Carter: React.FC<Base & { mood?: Mood; tears?: boolean; hanky?: boolean }> = ({ mood = "smile", tears, hanky, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#ecc4a0", SHADE = "#cc9c78", HAIR = "#a8865a", DARK = "#7a5e3a";
  const open = 11 * (1 - cl(blink)) * (mood === "smile" ? 0.8 : 1);
  return (
    <Box height={height}>
      <Legs color="#1e2a44" slim />
      <Suit jacket="#22304e" lapel="#1a2640" tie="#7a2a2e" shirt="#cfe0f0" slim />
      {[164, 172, 180].map((y) => <path key={y} d={`M 192 ${y + 260} l 16 10`} stroke="#c8a060" strokeWidth={3} />)}
      {hanky ? (
        <g>
          {/* right arm hanging; the left arm bent up, the hand holding the handkerchief to his face */}
          <path d="M 288 470 Q 312 540 302 612" stroke="#22304e" strokeWidth={23} fill="none" strokeLinecap="round" />
          <circle cx={302} cy={618} r={13} fill={SKIN} stroke={INK} strokeWidth={4} />
          <path d="M 112 470 Q 84 520 108 560 Q 132 520 146 380" stroke="#22304e" strokeWidth={23} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ) : <Arms color="#22304e" skin={SKIN} wave={wave} cuff="#cfe0f0" slim />}
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={90} y={270} />
      {/* long face, high cheekbones, a firm rounded chin */}
      <path d="M 200 126 C 258 126 286 168 286 232 C 286 296 278 340 260 372 C 244 400 224 414 200 414 C 176 414 156 400 140 372 C 122 340 114 296 114 232 C 114 168 142 126 200 126 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <Blush y={306} dx={60} o={0.3} />
      {/* thick sandy hair: a deep side part on his left, swept across the forehead, full over the ears */}
      <path d="M 112 250 C 96 170 128 96 204 92 C 276 94 310 160 290 250 C 286 222 280 200 268 186 C 238 170 204 168 176 176 C 150 184 132 196 124 214 C 118 226 114 238 112 250 Z" fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 124 214 C 150 168 214 150 262 172 C 276 178 286 190 290 204" fill="none" stroke={DARK} strokeWidth={4} />
      <path d="M 238 104 C 232 130 228 150 230 170" stroke={DARK} strokeWidth={4} fill="none" />
      {[[140, 192, 200, 146], [160, 184, 222, 144], [190, 176, 236, 148]].map(([a, b, c, d], i) => <path key={i} d={`M ${a} ${b} Q ${(a + c) / 2} ${b - 30} ${c} ${d}`} stroke={DARK} strokeWidth={3} fill="none" opacity={0.7} />)}
      <path d="M 112 250 C 110 280 116 296 124 300 L 128 240 Z M 288 250 C 290 280 284 296 276 300 L 272 240 Z" fill={HAIR} stroke={INK} strokeWidth={3} />
      <Brow color="#8a6a44" y={236} dx={40} w={8} tilt={mood === "stern" ? 5 : -1} len={24} arch={6} />
      <Eyes open={open} px={look * 4} iris="#3a70a8" y={262} dx={40} rx={14} mood={mood} />
      {mood === "smile" && <path d="M 136 262 l -12 -4 M 136 268 l -12 4 M 264 262 l 12 -4 M 264 268 l 12 4" stroke={INK} strokeWidth={2.5} opacity={0.5} />}
      {tears && <Tears y={262} dx={40} />}
      {/* long straight nose */}
      <path d="M 194 258 C 194 290 188 312 180 326 C 184 340 216 340 220 326 C 212 312 206 290 206 258" fill={SKIN} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
      <path d="M 186 334 q 6 -4 10 0 M 204 334 q 4 -4 10 0" stroke={INK} strokeWidth={2.5} fill="none" opacity={0.5} />
      {talk > 0.05 ? <Mouth m={cl(talk)} y={364} w={20} mood={mood} /> : mood === "smile" ? (
        // the big Carter grin: very wide, all the upper teeth
        <g>
          <path d="M 146 352 Q 200 404 254 352 Q 200 372 146 352 Z" fill="#fff" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          {[166, 182, 200, 218, 234].map((x) => <path key={x} d={`M ${x} ${358 + Math.abs(x - 200) * -0.12 + 6} v 10`} stroke={INK} strokeWidth={1.6} opacity={0.4} />)}
          <path d="M 140 344 q 4 8 8 10 M 260 344 q -4 8 -8 10" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
        </g>
      ) : <Mouth m={0} y={364} w={20} mood={mood} />}
      {hanky && <g transform="translate(14 14)"><Hanky /><circle cx={150} cy={368} r={14} fill={SKIN} stroke={INK} strokeWidth={4} /></g>}
    </Box>
  );
};

// Rosalynn Carter --------------------------------------------------------------------------------------------------
export const Rosalynn: React.FC<Base & { mood?: Mood; tears?: boolean; coat?: string }> = ({ mood = "smile", tears, coat = "#8a2a3a", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#eccaaa", SHADE = "#cca080", HAIR = "#4a3022";
  const open = 11 * (1 - cl(blink));
  return (
    <Box height={height}>
      <path d="M 176 690 L 172 760 M 224 690 L 228 760" stroke={SKIN} strokeWidth={18} strokeLinecap="round" />
      <g fill="#2a1a14" stroke={INK} strokeWidth={2}><ellipse cx={168} cy={764} rx={18} ry={8} /><ellipse cx={232} cy={764} rx={18} ry={8} /></g>
      <path d="M 200 398 C 284 398 300 480 296 560 L 312 700 L 88 700 L 104 560 C 100 480 116 398 200 398 Z" fill={coat} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 170 402 L 200 460 L 230 402" fill="#f4efe6" stroke={INK} strokeWidth={3} />
      {[480, 540, 600].map((y) => <circle key={y} cx={200} cy={y} r={7} fill="#d4af37" stroke={INK} strokeWidth={2} />)}
      <Arms color={coat} skin={SKIN} wave={wave} slim />
      <Neck shade={SHADE} />
      {/* short wavy bob, volume at the sides */}
      <path d="M 104 300 C 80 200 124 100 200 96 C 276 100 320 200 296 300 C 292 330 280 346 266 350 L 262 240 C 236 206 164 206 138 240 L 134 350 C 120 346 108 330 104 300 Z" fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 200 130 C 254 130 278 174 278 238 C 278 302 268 346 250 374 C 236 394 218 404 200 404 C 182 404 164 394 150 374 C 132 346 122 302 122 238 C 122 174 146 130 200 130 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 122 230 C 126 160 186 124 246 140 C 270 150 282 176 280 210 C 250 170 200 164 160 180 C 140 190 128 208 122 230 Z" fill={HAIR} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {[[110, 300], [290, 300], [116, 330], [284, 330]].map(([x, y], i) => <path key={i} d={`M ${x} ${y} q ${x < 200 ? 10 : -10} 8 0 18`} stroke="#6a4a36" strokeWidth={3} fill="none" />)}
      <Blush y={310} dx={54} o={0.28} />
      <Brow color="#3a2418" y={238} dx={38} w={6} tilt={-2} len={22} arch={9} />
      <Eyes open={open} px={look * 4} iris="#4a3020" y={262} dx={38} rx={13} mood={mood} />
      {tears && <Tears y={262} dx={38} />}
      <path d="M 196 262 C 196 290 190 306 184 318 C 190 328 210 328 216 318 C 210 306 204 290 204 262" fill={SKIN} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <Mouth m={cl(talk)} y={354} w={18} mood={mood} lip="#b0505a" />
      {talk <= 0.05 && mood !== "smile" && <path d="M 182 354 Q 200 360 218 354" stroke="#a04a50" strokeWidth={6} fill="none" strokeLinecap="round" />}
    </Box>
  );
};

// a placard on a stick, held up in the raised hand (hand at 51,333 when wave = 1)
const Placard: React.FC<{ lines: string[]; bg?: string; fg?: string; portrait?: boolean }> = ({ lines, bg = "#f8f4e8", fg = "#c4161c", portrait }) => (
  <g transform="rotate(-6 51 333)">
    <path d="M 51 340 L 51 190" stroke="#6a4a2a" strokeWidth={9} strokeLinecap="round" />
    <rect x={-44} y={portrait ? 0 : 70} width={190} height={portrait ? 200 : 130} fill={bg} stroke={INK} strokeWidth={4} />
    {portrait && (
      // the Shah's portrait in uniform, small
      <g>
        <rect x={-24} y={14} width={150} height={120} fill="#c8b890" stroke={INK} strokeWidth={3} />
        <path d="M 51 32 C 72 32 82 48 82 70 C 82 94 70 110 51 110 C 32 110 20 94 20 70 C 20 48 30 32 51 32 Z" fill="#d6b08e" stroke={INK} strokeWidth={2.5} />
        <path d="M 22 66 C 20 40 36 26 51 26 C 66 26 82 40 80 66 C 76 50 66 44 51 46 C 36 44 26 50 22 66 Z" fill="#2e2a28" />
        <path d="M 6 134 C 10 114 30 108 51 108 C 72 108 92 114 96 134 Z" fill="#6e6a4e" stroke={INK} strokeWidth={2} />
        <path d="M 44 72 L 46 90 M 56 72 L 54 90" stroke={INK} strokeWidth={2} opacity={0.4} />
      </g>
    )}
    {lines.map((l, i) => <text key={i} x={51} y={(portrait ? 166 : 124) + i * 38 - (lines.length - 1) * 16} textAnchor="middle" fontFamily="Oswald, sans-serif" fontWeight={700} fontSize={34} fill={fg}>{l}</text>)}
  </g>
);

// Iranian student protester, masked ------------------------------------------------------------------------------
export const Student: React.FC<Base & { seed?: number; sign?: boolean; mood?: Mood; mask?: "white" | "bag" }> = ({ seed = 0, sign = true, mask, blink = 0, look = 0, wave = 0, height = 800 }) => {
  const JK = ["#4a5a3a", "#3a3a4a", "#6a4a2a", "#2a3a5a"][seed % 4];
  const m = mask ?? (seed % 2 ? "bag" : "white");
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#3a4a6a" shoe="#5a3a22" slim />
      <path d={torsoPath(true)} fill={JK} stroke={INK} strokeWidth={LINE} />
      <path d="M 200 402 L 200 670" stroke={INK} strokeWidth={3} opacity={0.4} />
      {[118, 282].map((x) => <rect key={x} x={x - 16} y={520} width={32} height={30} rx={4} fill="none" stroke={INK} strokeWidth={2} opacity={0.4} />)}
      <Arms color={JK} skin="#c8946e" wave={sign ? 1 : wave} slim />
      {sign && <Placard lines={seed % 2 ? ["SHAH", "MUST GO"] : ["DOWN WITH", "THE SHAH"]} />}
      <Neck shade="#9a6a48" />
      {/* dark curly hair, late-70s length */}
      <path d="M 108 260 C 92 160 136 96 200 94 C 266 96 308 160 292 260 C 288 230 280 210 268 196 L 132 196 C 120 210 112 230 108 260 Z" fill="#1a1210" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={124 + i * 19} cy={124 + Math.abs(i - 4) * 9} r={14} fill="#1a1210" />)}
      {m === "white" ? (
        <g>
          {/* plain white mask with eye holes */}
          <path d="M 200 150 C 258 150 284 190 284 248 C 284 320 262 382 200 402 C 138 382 116 320 116 248 C 116 190 142 150 200 150 Z" fill="#f4f2ea" stroke={INK} strokeWidth={LINE} />
          <path d="M 116 236 L 96 228 M 284 236 L 304 228" stroke="#e8e4d8" strokeWidth={6} />
          <ellipse cx={162} cy={252} rx={24} ry={15} fill="#1a1210" /><ellipse cx={238} cy={252} rx={24} ry={15} fill="#1a1210" />
          {open > 2 && <g><circle cx={162 + look * 4} cy={252} r={6} fill="#f8f2e8" /><circle cx={238 + look * 4} cy={252} r={6} fill="#f8f2e8" /></g>}
          <path d="M 200 270 L 192 316 L 208 316" stroke="#c8c4b8" strokeWidth={3} fill="none" />
          <path d="M 186 352 Q 200 346 214 352" stroke="#b8b4a8" strokeWidth={4} fill="none" />
        </g>
      ) : (
        <g>
          {/* brown paper bag over the head, eye holes torn out */}
          <path d="M 104 150 L 296 150 L 306 420 L 94 420 Z" fill="#c8a06a" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 104 150 L 120 172 L 140 150 L 160 172 L 180 150 L 200 172 L 220 150 L 240 172 L 260 150 L 280 172 L 296 150" fill="none" stroke={INK} strokeWidth={3} />
          <path d="M 140 300 L 148 420 M 262 300 L 256 420" stroke="#a8804a" strokeWidth={3} />
          <path d="M 142 244 L 182 238 L 178 270 L 146 272 Z M 218 238 L 258 244 L 254 272 L 222 270 Z" fill="#1a1210" stroke={INK} strokeWidth={2} />
          {open > 2 && <g><circle cx={164 + look * 4} cy={256} r={6} fill="#f8f2e8" /><circle cx={238 + look * 4} cy={256} r={6} fill="#f8f2e8" /></g>}
          <path d="M 176 340 Q 200 330 224 340" stroke={INK} strokeWidth={3} fill="none" opacity={0.6} />
        </g>
      )}
    </Box>
  );
};

// pro-Shah supporter -------------------------------------------------------------------------------------------------
export const Supporter: React.FC<Base & { seed?: number; mood?: Mood }> = ({ seed = 0, mood = "smile", blink = 0, talk = 0, look = 0, height = 800 }) => {
  const SKIN = ["#d6a882", "#c8946e"][seed % 2], SHADE = "#a87a58";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#2a2a30" slim />
      <Suit jacket={seed % 2 ? "#5a4a3a" : "#3a3a44"} lapel="#2a2a30" tie="#1f7a4a" slim />
      <Arms color={seed % 2 ? "#5a4a3a" : "#3a3a44"} skin={SKIN} wave={1} slim />
      <Placard lines={["WELCOME", "SHAH"]} portrait fg="#1f6a3a" />
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={90} y={272} />
      <path d="M 200 128 C 256 128 284 170 284 236 C 284 300 276 344 258 374 C 242 400 222 412 200 412 C 178 412 158 400 142 374 C 124 344 116 300 116 236 C 116 170 144 128 200 128 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 116 230 C 106 160 146 112 200 112 C 254 112 294 160 284 230 C 272 194 248 178 200 176 C 152 178 128 194 116 230 Z" fill="#2a2220" stroke={INK} strokeWidth={5} />
      <Brow color="#1a1210" y={240} dx={40} w={8} len={22} />
      <Eyes open={open} px={look * 4} iris="#2a1a10" y={264} dx={40} rx={13} mood={mood} />
      <path d="M 196 262 C 196 290 188 306 182 320 C 188 330 212 330 218 320 C 212 306 204 290 204 262" fill={SKIN} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 166 342 C 180 332 192 334 200 338 C 208 334 220 332 234 342 C 224 350 212 348 200 346 C 188 348 176 350 166 342 Z" fill="#1a1210" stroke={INK} strokeWidth={2.5} />
      <Mouth m={cl(talk)} y={366} w={16} mood={mood} />
    </Box>
  );
};

// US Park Police officer ---------------------------------------------------------------------------------------------
export const Police: React.FC<Base & { gasmask?: boolean; mood?: Mood }> = ({ gasmask, mood = "stern", blink = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#e4b896", SHADE = "#c49474";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#1a2440" shoe="#0e0e0e" slim />
      <path d={torsoPath(true)} fill="#2a3a64" stroke={INK} strokeWidth={LINE} />
      <path d="M 104 600 H 296" stroke="#111" strokeWidth={16} /><rect x={186} y={590} width={28} height={20} rx={3} fill="#c8c8c8" stroke={INK} strokeWidth={2} />
      <path d="M 120 470 L 150 470 L 150 500 L 120 500 Z" fill="#d4af37" stroke={INK} strokeWidth={2} />
      <path d="M 260 452 l 10 -14 l 10 14 l -4 18 h -12 Z" fill="#d4af37" stroke={INK} strokeWidth={2} />
      <Arms color="#2a3a64" skin={SKIN} wave={wave} slim />
      {/* baton */}
      <path d="M 304 618 L 330 720" stroke="#111" strokeWidth={10} strokeLinecap="round" />
      <Neck shade={SHADE} />
      <path d="M 200 128 C 256 128 284 170 284 236 C 284 300 276 344 258 374 C 242 400 222 412 200 412 C 178 412 158 400 142 374 C 124 344 116 300 116 236 C 116 170 144 128 200 128 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {gasmask ? (
        <g>
          <path d="M 120 220 C 120 330 160 396 200 404 C 240 396 280 330 280 220 Z" fill="#3a3e3a" stroke={INK} strokeWidth={5} />
          <circle cx={164} cy={258} r={26} fill="#9ac0c8" stroke={INK} strokeWidth={5} /><circle cx={236} cy={258} r={26} fill="#9ac0c8" stroke={INK} strokeWidth={5} />
          <path d="M 150 248 l 10 -8 M 222 248 l 10 -8" stroke="#fff" strokeWidth={4} opacity={0.7} />
          <circle cx={200} cy={350} r={34} fill="#5a5e5a" stroke={INK} strokeWidth={5} />
          {[-16, 0, 16].map((d) => <path key={d} d={`M ${200 + d} 330 v 40`} stroke="#2a2e2a" strokeWidth={4} />)}
        </g>
      ) : (
        <g>
          <Brow color="#3a2a1a" y={242} dx={40} w={9} tilt={mood === "stern" ? 6 : 0} len={22} />
          <Eyes open={open} px={look * 4} iris="#3a5a7a" y={266} dx={40} rx={13} mood={mood} />
          <path d="M 196 264 C 196 292 188 308 182 322 C 188 332 212 332 218 322 C 212 308 204 292 204 264" fill={SKIN} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <Mouth m={0} y={362} w={16} mood={mood} />
        </g>
      )}
      {/* white riot helmet with a raised clear visor */}
      <path d="M 104 236 C 96 140 144 84 200 82 C 256 84 304 140 296 236 L 270 236 C 266 196 250 176 200 174 C 150 176 134 196 130 236 Z" fill="#f4f4f0" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 120 176 C 150 150 250 150 280 176 L 276 196 C 240 176 160 176 124 196 Z" fill="#bfe0f0" stroke={INK} strokeWidth={3} opacity={0.75} />
      <rect x={176} y={100} width={48} height={20} rx={4} fill="#2a3a64" stroke={INK} strokeWidth={2} />
    </Box>
  );
};

// Isfahan weaver (woman, floral scarf) and the master with the cartoon -------------------------------------------
export const Weaver: React.FC<Base & { seed?: number; mood?: Mood; master?: boolean }> = ({ seed = 0, mood = "neutral", master, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = ["#d8aa84", "#c89a74", "#e0b48e"][seed % 3], SHADE = "#a87a58";
  const open = 10 * (1 - cl(blink));
  if (master) {
    return (
      <Box height={height}>
        <Legs color="#4a4038" slim />
        <path d={torsoPath(true)} fill="#6a5a44" stroke={INK} strokeWidth={LINE} />
        <path d="M 150 404 L 200 470 L 250 404" fill="#e8e0cc" stroke={INK} strokeWidth={3} />
        <Arms color="#6a5a44" skin={SKIN} wave={wave} slim />
        <Neck shade={SHADE} />
        <Ears skin={SKIN} dx={90} y={272} />
        <path d="M 200 128 C 256 128 284 170 284 236 C 284 300 276 344 258 374 C 242 400 222 412 200 412 C 178 412 158 400 142 374 C 124 344 116 300 116 236 C 116 170 144 128 200 128 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
        {/* grey hair, felt cap */}
        <path d="M 116 236 C 112 200 118 176 132 160 L 268 160 C 282 176 288 200 284 236 C 276 206 262 196 240 194 L 160 194 C 138 196 124 206 116 236 Z" fill="#b8b4ac" stroke={INK} strokeWidth={4} />
        <path d="M 128 168 C 126 120 160 104 200 104 C 240 104 274 120 272 168 Z" fill="#5a3a2a" stroke={INK} strokeWidth={5} />
        <Brow color="#8a8680" y={242} dx={40} w={8} len={22} />
        <Eyes open={open} px={look * 4} iris="#2a1a10" y={266} dx={40} rx={13} mood={mood} bags />
        {/* round reading glasses */}
        <g fill="none" stroke="#3a2a1a" strokeWidth={4}><circle cx={160} cy={266} r={24} /><circle cx={240} cy={266} r={24} /><path d="M 184 264 Q 200 256 216 264" /></g>
        <path d="M 196 266 C 196 292 188 308 182 322 C 188 332 212 332 218 322 C 212 308 204 292 204 266" fill={SKIN} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d="M 150 350 C 170 334 230 334 250 350 C 250 400 226 420 200 420 C 174 420 150 400 150 350 Z" fill="#d8d4cc" stroke={INK} strokeWidth={4} />
        <Mouth m={cl(talk)} y={356} w={14} mood={mood} />
      </Box>
    );
  }
  const SCARF = ["#7a2a3a", "#2a4a6a", "#4a6a3a"][seed % 3];
  return (
    <Box height={height}>
      <Legs color="#3a3040" slim />
      <path d={torsoPath(true)} fill="#5a4a6a" stroke={INK} strokeWidth={LINE} />
      <Arms color="#5a4a6a" skin={SKIN} wave={wave} slim />
      <Neck shade={SHADE} />
      <path d="M 200 128 C 254 128 284 170 284 236 C 284 300 276 344 258 374 C 242 400 222 410 200 410 C 178 410 158 400 142 374 C 124 344 116 300 116 236 C 116 170 146 128 200 128 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* floral headscarf tied under the chin */}
      <path d="M 200 98 C 280 98 316 160 312 250 C 310 330 296 392 276 424 L 300 452 L 100 452 L 124 424 C 104 392 90 330 88 250 C 84 160 120 98 200 98 Z M 200 154 C 150 154 130 192 130 240 C 130 312 160 382 200 386 C 240 382 270 312 270 240 C 270 192 250 154 200 154 Z" fill={SCARF} fillRule="evenodd" stroke={INK} strokeWidth={5} />
      {[[120, 200], [280, 210], [110, 300], [292, 300], [140, 420], [260, 420], [200, 124], [156, 130], [246, 132]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 7} cy={Math.sin((a * Math.PI) / 180) * 7} r={5} fill="#f0d8a0" />)}<circle r={4} fill="#c4161c" /></g>)}
      <Brow color="#1a1210" y={236} dx={38} w={6} len={20} arch={8} />
      <Eyes open={open} px={look * 4} iris="#2a1a10" y={260} dx={38} rx={13} mood={mood} />
      <path d="M 196 262 C 196 288 190 304 184 316 C 190 326 210 326 216 316 C 210 304 204 288 204 262" fill={SKIN} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <Mouth m={cl(talk)} y={352} w={15} mood={mood} lip="#b0545a" />
    </Box>
  );
};

// A weaver of the 1970s seen from behind, facing the loom: long loose hair (no scarf) over a blouse, both arms up at
// the newest row. work (seconds) drives the hands: the right hand loops and pulls a knot, the left holds the warps.
export const WeaverBack: React.FC<{ hair?: "brown" | "black"; blouse?: string; work?: number; height?: number }> = ({ hair = "brown", blouse = "#7a5a8a", work = 0, height = 800 }) => {
  const H = hair === "brown" ? "#6b3f22" : "#17110e", HL = hair === "brown" ? "#9a6236" : "#3a302a", SKIN = "#d8aa84";
  const c = (work * 1.3) % 1, pull = Math.sin(c * Math.PI);
  const rh = { x: 262 + pull * 22, y: 250 - pull * 26 }, lh = { x: 142 + Math.sin(work * 5) * 4, y: 262 + Math.cos(work * 5) * 4 };
  const arm = (sx: number, sy: number, ex: number, ey: number, hx: number, hy: number) => (
    <g>
      <path d={`M ${sx} ${sy} Q ${ex} ${ey} ${hx} ${hy}`} stroke={INK} strokeWidth={38} fill="none" strokeLinecap="round" />
      <path d={`M ${sx} ${sy} Q ${ex} ${ey} ${hx} ${hy}`} stroke={blouse} strokeWidth={31} fill="none" strokeLinecap="round" />
      <circle cx={hx} cy={hy} r={17} fill={SKIN} stroke={INK} strokeWidth={4} />
    </g>
  );
  return (
    <Box height={height}>
      <Legs color="#3a3040" slim />
      {/* the arms reach forward and up to the loom: drawn first, the back covers their roots */}
      {arm(132, 440, 80, 360, lh.x, lh.y)}
      {arm(268, 440, 322, 360, rh.x, rh.y)}
      <path d={torsoPath(true)} fill={blouse} stroke={INK} strokeWidth={LINE} />
      <path d="M 200 420 V 670" stroke="#000" strokeWidth={3} opacity={0.15} />
      {/* ears just showing at the sides of the head */}
      <ellipse cx={114} cy={272} rx={12} ry={22} fill={SKIN} stroke={INK} strokeWidth={4} />
      <ellipse cx={286} cy={272} rx={12} ry={22} fill={SKIN} stroke={INK} strokeWidth={4} />
      {/* the back of the head and the long hair falling down the back */}
      <path d="M 200 120 C 262 120 296 170 294 240 C 292 300 300 360 306 430 C 312 500 300 560 286 600 C 262 616 232 612 200 616 C 168 612 138 616 114 600 C 100 560 88 500 94 430 C 100 360 108 300 106 240 C 104 170 138 120 200 120 Z" fill={H} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {[150, 176, 200, 224, 250].map((x, i) => <path key={i} d={`M ${x} ${150 + Math.abs(i - 2) * 10} C ${x + (i - 2) * 6} 300 ${x + (i - 2) * 12} 440 ${x + (i - 2) * 16} ${590 - Math.abs(i - 2) * 8}`} stroke={HL} strokeWidth={4} fill="none" opacity={0.7} />)}
      <path d="M 160 150 C 190 132 222 134 246 148" stroke={HL} strokeWidth={7} fill="none" opacity={0.6} strokeLinecap="round" />
      <path d="M 110 596 C 140 606 170 600 200 610 C 230 600 262 606 290 596" stroke={INK} strokeWidth={3} fill="none" opacity={0.5} />
    </Box>
  );
};

// Imperial Iranian Army aide-de-camp (1977): olive service dress, peaked cap with the gold crown badge, gold aiguillette
// on the right shoulder, white gloves. noArms: the arms are left to the caller (holding the gift in front of him).
export const Aide: React.FC<Base & { mood?: Mood; noArms?: boolean }> = ({ mood = "stern", noArms, blink = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#d2a886", SHADE = "#b08664", OLIVE = "#5a6040", OD = "#454a30";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color={OD} shoe="#101010" slim />
      <path d={torsoPath(true)} fill={OLIVE} stroke={INK} strokeWidth={LINE} />
      <path d="M 200 420 L 170 470 L 200 600 L 230 470 Z" fill="#e8e2cc" stroke={INK} strokeWidth={3} />
      <path d="M 200 430 L 192 452 L 200 560 L 208 452 Z" fill="#3a3e2a" />
      <path d="M 200 420 L 150 430 L 196 600 Z M 200 420 L 250 430 L 204 600 Z" fill={OD} stroke={INK} strokeWidth={3} />
      {[500, 540, 580].map((y) => <circle key={y} cx={200} cy={y} r={5} fill="#d4af37" stroke={INK} strokeWidth={1.5} />)}
      <path d="M 254 430 C 270 470 262 500 236 512 M 258 436 C 280 486 266 520 240 530" stroke="#e0b830" strokeWidth={5} fill="none" />
      <rect x={128} y={478} width={44} height={12} fill="#c4161c" /><rect x={128} y={490} width={44} height={10} fill="#1f7a4a" />
      {!noArms && <Arms color={OLIVE} skin="#f4f4f0" wave={wave} slim />}
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={92} y={272} />
      <path d="M 200 130 C 256 130 284 172 284 236 C 284 300 276 344 258 374 C 242 400 222 412 200 412 C 178 412 158 400 142 374 C 124 344 116 300 116 236 C 116 172 144 130 200 130 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 132 330 C 150 380 180 404 200 406 C 220 404 250 380 268 330" stroke="#2a2420" strokeWidth={2} fill="none" opacity={0.25} />
      <Brow color="#1e1a18" y={242} dx={40} w={10} tilt={mood === "stern" ? 5 : 0} len={24} />
      <Eyes open={open} px={look * 4} iris="#3a2a1a" y={266} dx={40} rx={13} mood={mood} />
      <path d="M 196 264 C 196 294 186 310 180 324 C 186 336 214 336 220 324 C 214 310 204 294 204 264" fill={SKIN} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 166 344 C 180 336 220 336 234 344 C 222 350 178 350 166 344 Z" fill="#2a2420" />
      <Mouth m={0} y={364} w={16} mood={mood} />
      {/* peaked cap */}
      <path d="M 112 200 C 110 130 150 96 200 94 C 250 96 290 130 288 200 Z" fill={OLIVE} stroke={INK} strokeWidth={5} />
      <rect x={112} y={190} width={176} height={24} fill="#2a2e1e" stroke={INK} strokeWidth={4} />
      <path d="M 116 212 C 150 236 250 236 284 212 L 288 226 C 250 252 150 252 112 226 Z" fill="#141410" stroke={INK} strokeWidth={4} />
      <path d="M 186 146 L 192 132 L 200 140 L 208 132 L 214 146 Z" fill="#e0b830" stroke={INK} strokeWidth={2} />
      <circle cx={200} cy={164} r={12} fill="#e0b830" stroke={INK} strokeWidth={2} />
    </Box>
  );
};

// Tehran, 13 Aban 1358 — a student of the embassy takeover (no mask): dark hair, beard or moustache, army jacket or
// sweater. wave raises the right fist; talk opens the mouth (chanting). climb = both arms up, gripping bars.
export const Revo: React.FC<Base & { seed?: number; mood?: Mood; climb?: boolean }> = ({ seed = 0, mood = "stern", climb, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const JK = ["#5a5e3a", "#3a3a44", "#6a5038", "#4a4a3a", "#2e3a4a"][seed % 5];
  const SKIN = ["#c8946e", "#d2a07a", "#b8845e"][seed % 3], SHADE = "#9a6a48";
  const beard = seed % 3 !== 1;
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color={seed % 2 ? "#2a2a30" : "#4a4238"} shoe="#2a1a12" slim />
      <path d={torsoPath(true)} fill={JK} stroke={INK} strokeWidth={LINE} />
      <path d="M 200 402 L 200 670" stroke={INK} strokeWidth={3} opacity={0.4} />
      {seed % 5 === 0 || seed % 5 === 3 ? [118, 282].map((x) => <rect key={x} x={x - 18} y={470} width={36} height={34} rx={4} fill="none" stroke={INK} strokeWidth={2.5} opacity={0.45} />) : <path d="M 150 410 L 200 450 L 250 410" fill="none" stroke="#e8e4d8" strokeWidth={6} />}
      {climb ? (
        <g>
          {[112, 288].map((x, i) => <g key={x}><path d={`M ${x} 470 Q ${x + (i ? 30 : -30)} 380 ${x + (i ? 10 : -10)} 250`} stroke={JK} strokeWidth={23} fill="none" strokeLinecap="round" /><circle cx={x + (i ? 10 : -10)} cy={240} r={14} fill={SKIN} stroke={INK} strokeWidth={4} /></g>)}
        </g>
      ) : <Arms color={JK} skin={SKIN} wave={wave} slim />}
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={90} y={270} />
      <path d="M 200 128 C 256 128 284 170 284 234 C 284 298 276 342 258 372 C 242 398 222 410 200 410 C 178 410 158 398 142 372 C 124 342 116 298 116 234 C 116 170 144 128 200 128 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* thick dark hair */}
      <path d="M 112 244 C 96 160 134 96 202 94 C 270 96 306 160 288 244 C 284 214 276 196 262 184 C 230 172 170 172 138 184 C 124 196 116 214 112 244 Z" fill="#161010" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {beard ? <path d="M 118 290 C 122 360 160 412 200 414 C 240 412 278 360 282 290 C 270 330 254 352 236 358 C 220 346 180 346 164 358 C 146 352 130 330 118 290 Z" fill="#1e1612" stroke={INK} strokeWidth={4} /> : null}
      <path d="M 164 344 C 178 334 222 334 236 344 C 224 352 176 352 164 344 Z" fill="#1e1612" />
      <Brow color="#141010" y={236} dx={40} w={10} tilt={mood === "stern" ? 6 : 0} len={24} />
      <Eyes open={open} px={look * 4} iris="#2a1a10" y={262} dx={40} rx={13} mood={mood} />
      <path d="M 196 260 C 196 290 186 308 180 322 C 186 334 214 334 220 322 C 214 308 204 290 204 260" fill={SKIN} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <Mouth m={cl(talk)} y={366} w={18} mood={mood} />
    </Box>
  );
};

// an American hostage (embassy staff, 1979): suit, blindfold, the hands tied in front. seed changes suit / hair.
export const Hostage: React.FC<Base & { seed?: number }> = ({ seed = 0, height = 800 }) => {
  const JK = ["#5a5a5e", "#3a4a6a", "#6a5a44", "#2a2e3a"][seed % 4];
  const HAIR = ["#8a6a44", "#c8a86a", "#5a4430", "#a8a8a4"][seed % 4];
  const SKIN = "#ecc4a0", SHADE = "#cc9c78";
  return (
    <Box height={height}>
      <Legs color={seed % 2 ? "#2a2a30" : "#3a3a3e"} slim />
      <Suit jacket={JK} lapel={JK} tie={["#7a2a2e", "#2a4a7a", "#4a3a2a", "#6a6a2a"][seed % 4]} slim tieless={seed % 3 === 2} />
      {/* arms forward, wrists tied together */}
      <path d="M 112 470 Q 104 560 184 604" stroke={JK} strokeWidth={23} fill="none" strokeLinecap="round" />
      <path d="M 288 470 Q 296 560 216 604" stroke={JK} strokeWidth={23} fill="none" strokeLinecap="round" />
      <circle cx={186} cy={612} r={13} fill={SKIN} stroke={INK} strokeWidth={4} /><circle cx={214} cy={612} r={13} fill={SKIN} stroke={INK} strokeWidth={4} />
      <path d="M 172 604 C 186 596 214 596 228 604 M 172 616 C 186 608 214 608 228 616 M 214 620 Q 230 650 220 680" stroke="#d8c8a0" strokeWidth={5} fill="none" strokeLinecap="round" />
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={90} y={270} />
      <path d="M 200 128 C 256 128 284 170 284 234 C 284 298 276 342 258 372 C 242 398 222 410 200 410 C 178 410 158 398 142 372 C 124 342 116 298 116 234 C 116 170 144 128 200 128 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 112 248 C 98 166 134 98 202 96 C 268 98 304 166 288 248 C 282 216 272 196 256 184 C 226 176 176 176 146 184 C 128 196 118 216 112 248 Z" fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {/* the blindfold, knotted at the side */}
      <path d="M 110 234 C 160 222 240 222 290 234 L 290 286 C 240 276 160 276 110 286 Z" fill="#f2efe6" stroke={INK} strokeWidth={4} />
      <path d="M 120 252 C 170 244 230 244 280 252" stroke="#cfc8b8" strokeWidth={3} fill="none" />
      <path d="M 290 250 L 318 238 L 312 262 Z M 290 266 L 314 290 L 296 294 Z" fill="#f2efe6" stroke={INK} strokeWidth={3} />
      <path d="M 196 284 C 196 300 188 312 182 324 C 186 336 214 336 218 324 C 212 312 204 300 204 284" fill={SKIN} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 176 364 Q 200 356 224 364" stroke={INK} strokeWidth={4} fill="none" />
    </Box>
  );
};
