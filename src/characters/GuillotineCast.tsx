import React from "react";
import { Arms, Brow, Eyes, Legs, Mouth, torsoPath } from "./SyriaCast";

// Cast for the guillotine short (Paris, 1793). Same 400x800 box as the other rigs (feet at y≈766); all take
// blink/talk/look/wave/height.
//   Executioner — the state executioner: black frock coat with a long tail, white cravat, a black bicorne hat, stern
//                 heavy brows, sideburns, leather gloves.
//   Condemned   — a young man in a white shirt with the collar cut away, hair cropped short, hands tied behind his back
//                 (no arms in front), scared.
//   Citizen     — a sans-culotte helper / crowd: red Phrygian cap with a tricolour cockade, striped trousers, short
//                 brown jacket (carmagnole); seed varies skin and colours.

const INK = "#1d1512";
const LINE = 6;
type Base = { blink?: number; talk?: number; look?: number; wave?: number; height?: number };
type Mood = "neutral" | "smile" | "stern" | "scared";
const cl = (v: number) => Math.min(1, Math.max(0, v));
const Box: React.FC<{ height: number; children: React.ReactNode }> = ({ height, children }) => (
  <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>{children}</svg>
);
const Neck: React.FC<{ shade: string; w?: number }> = ({ shade, w = 26 }) => <path d={`M ${200 - w} 356 L ${200 - w} 404 L ${200 + w} 404 L ${200 + w} 356 Z`} fill={shade} stroke={INK} strokeWidth={4} />;
const Ears: React.FC<{ skin: string; y?: number; dx?: number }> = ({ skin, y = 272, dx = 92 }) => (
  <g>{[200 - dx, 200 + dx].map((x) => <g key={x}><ellipse cx={x} cy={y} rx={14} ry={25} fill={skin} stroke={INK} strokeWidth={LINE} /><path d={`M ${x + (x < 200 ? 4 : -4)} ${y - 12} q ${x < 200 ? -6 : 6} 12 0 24`} stroke={INK} strokeWidth={2.5} fill="none" opacity={0.5} /></g>)}</g>
);
const Nose: React.FC<{ skin: string; y?: number; long?: number; w?: number }> = ({ skin, y = 266, long = 0, w = 1 }) => (
  <path d={`M 196 ${y} C 196 ${y + 24 + long} ${190 - 4 * w} ${y + 40 + long} ${182 - 6 * w} ${y + 54 + long} C ${190 - 2 * w} ${y + 70 + long} ${210 + 2 * w} ${y + 70 + long} ${218 + 6 * w} ${y + 54 + long} C ${210 + 4 * w} ${y + 40 + long} 204 ${y + 24 + long} 204 ${y}`} fill={skin} stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
);
const FACE = "M 200 132 C 260 132 288 178 288 246 C 288 312 276 354 252 382 C 236 400 218 408 200 408 C 182 408 164 400 148 382 C 124 354 112 312 112 246 C 112 178 140 132 200 132 Z";
const Cockade: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 16 }) => (
  <g><circle cx={x} cy={y} r={r} fill="#c8302a" stroke={INK} strokeWidth={3} /><circle cx={x} cy={y} r={r * 0.66} fill="#f4f0e6" /><circle cx={x} cy={y} r={r * 0.33} fill="#2a4a9a" /></g>
);

export const Executioner: React.FC<Base & { mood?: Mood; hat?: boolean }> = ({ mood = "stern", hat = true, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#dcae8c";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      {/* coat tails behind the legs */}
      <path d="M 104 560 L 84 720 L 150 700 Z M 296 560 L 316 720 L 250 700 Z" fill="#14161c" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <Legs color="#2a2622" shoe="#0e0c0a" />
      {/* breeches and white stockings */}
      <path d="M 150 640 H 250 L 246 700 H 154 Z" fill="#3a3430" stroke={INK} strokeWidth={4} />
      <path d={torsoPath(false, true)} fill="#1c1f27" stroke={INK} strokeWidth={LINE} />
      {/* waistcoat and cravat */}
      <path d="M 168 404 L 200 470 L 232 404 L 240 620 H 160 Z" fill="#5a1e22" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {[470, 510, 550, 590].map((y) => <circle key={y} cx={200} cy={y} r={4} fill="#d8b048" stroke={INK} strokeWidth={1.5} />)}
      <path d="M 170 400 C 180 430 220 430 230 400 C 226 440 214 460 200 468 C 186 460 174 440 170 400 Z" fill="#f4f1ea" stroke={INK} strokeWidth={4} />
      <path d="M 160 404 L 196 520 M 240 404 L 204 520" stroke="#0e1014" strokeWidth={8} />
      <Arms color="#1c1f27" skin="#3a2a1e" wave={wave} cuff="#f4f1ea" />
      <Neck shade="#b8886a" />
      <Ears skin={SKIN} dx={94} y={278} />
      <path d={FACE} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* sideburns and hair */}
      <path d="M 114 250 C 112 300 118 330 126 344 L 140 340 C 134 310 132 280 134 250 Z M 286 250 C 288 300 282 330 274 344 L 260 340 C 266 310 268 280 266 250 Z" fill="#3a2a1e" />
      <path d="M 112 240 C 104 160 146 120 200 120 C 254 120 296 160 288 240 C 278 200 254 184 200 182 C 146 184 122 200 112 240 Z" fill="#3a2a1e" stroke={INK} strokeWidth={4} />
      <Brow color="#24180f" y={246} dx={40} w={11} tilt={mood === "stern" ? 9 : 0} len={26} arch={2} />
      <Eyes open={open} px={look * 4} iris="#2a1e14" y={274} dx={40} rx={12} mood={mood} />
      <Nose skin={SKIN} y={274} w={1.6} long={4} />
      <path d="M 176 352 C 190 346 210 346 224 352" stroke="#7a3a2a" strokeWidth={4} fill="none" opacity={0.6} />
      <Mouth m={cl(talk)} y={364} w={16} mood={mood} />
      {hat && <g>
        <path d="M 60 200 C 120 120 280 120 340 200 C 300 186 250 180 200 180 C 150 180 100 186 60 200 Z" fill="#0e1014" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M 118 188 C 124 120 160 96 200 96 C 240 96 276 120 282 188 Z" fill="#14161c" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M 120 176 C 170 166 230 166 280 176" stroke="#2a2d34" strokeWidth={6} fill="none" />
        <Cockade x={250} y={150} r={18} />
      </g>}
    </Box>
  );
};

export const Condemned: React.FC<Base & { mood?: Mood }> = ({ mood = "scared", blink = 0, talk = 0, look = 0, height = 800 }) => {
  const SKIN = "#e6c09c";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      {/* arms pulled behind the back */}
      <path d="M 104 470 Q 110 560 150 610 M 296 470 Q 290 560 250 610" stroke="#e8e2d6" strokeWidth={26} fill="none" strokeLinecap="round" />
      <path d="M 104 470 Q 110 560 150 610 M 296 470 Q 290 560 250 610" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.45} />
      <Legs color="#5a4a3a" shoe="#2a1e14" />
      <path d="M 150 640 H 250 L 246 700 H 154 Z" fill="#6a5644" stroke={INK} strokeWidth={4} />
      <path d={torsoPath()} fill="#ece6da" stroke={INK} strokeWidth={LINE} />
      {/* shirt folds and the cut-away collar: an open V down the chest */}
      <path d="M 156 400 L 200 476 L 244 400" fill={SKIN} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 140 480 C 150 540 148 600 140 650 M 260 480 C 250 540 252 600 260 650 M 200 480 V 660" stroke="#b8b0a2" strokeWidth={3} fill="none" />
      <path d="M 120 620 H 280" stroke="#7a5a3a" strokeWidth={12} />
      <Neck shade="#c89a78" w={24} />
      <Ears skin={SKIN} dx={92} y={278} />
      <path d={FACE} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* cropped hair */}
      <path d="M 114 236 C 106 160 148 124 200 124 C 252 124 294 160 286 236 C 276 206 252 190 200 188 C 148 190 124 206 114 236 Z" fill="#6a4a2a" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${130 + i * 17} ${170 - Math.sin((i / 8) * Math.PI) * 30} l 4 14`} stroke="#4a3018" strokeWidth={3} />)}
      <Brow color="#4a3018" y={240} dx={40} w={7} tilt={mood === "scared" ? -6 : 0} len={22} arch={9} />
      <Eyes open={open} px={look * 4} iris="#4a6a8a" y={272} dx={40} rx={13} mood={mood} />
      <Nose skin={SKIN} y={272} w={0.9} />
      {mood === "scared" && <path d="M 290 220 q 8 16 0 24 q -8 -8 0 -24 Z" fill="#9ad0ff" stroke={INK} strokeWidth={2} />}
      <Mouth m={cl(talk)} y={360} w={14} mood={mood} />
    </Box>
  );
};

export const Citizen: React.FC<Base & { seed?: number; mood?: Mood }> = ({ seed = 0, mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = ["#d8a882", "#e6c09c", "#c48e66"][seed % 3];
  const jacket = ["#6a4a2a", "#3a4a6a", "#5a3a2a"][seed % 3];
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      {/* striped trousers */}
      <path d="M 166 650 L 160 760 M 234 650 L 240 760" stroke="#f0ebe0" strokeWidth={26} strokeLinecap="round" />
      {[670, 700, 730].map((y) => <path key={y} d={`M 150 ${y} H 176 M 224 ${y} H 252`} stroke="#2a4a9a" strokeWidth={6} />)}
      <g fill="#2a1e14" stroke={INK} strokeWidth={2}><ellipse cx={154} cy={766} rx={24} ry={10} /><ellipse cx={246} cy={766} rx={24} ry={10} /></g>
      <path d={torsoPath()} fill={jacket} stroke={INK} strokeWidth={LINE} />
      <path d="M 164 402 L 200 460 L 236 402 Z" fill="#ece6da" stroke={INK} strokeWidth={4} />
      <path d="M 100 600 H 300" stroke="#c8302a" strokeWidth={14} />
      <Arms color={jacket} skin={SKIN} wave={wave} />
      <Neck shade="#b8886a" />
      <Ears skin={SKIN} dx={94} y={278} />
      <path d={FACE} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <Brow color="#2a1e14" y={246} dx={40} w={8} tilt={mood === "stern" ? 6 : 0} len={23} arch={5} />
      <Eyes open={open} px={look * 4} iris="#3a2618" y={272} dx={40} rx={12} mood={mood} />
      <Nose skin={SKIN} y={272} w={1.3} />
      {seed % 2 === 0 && <path d="M 160 344 C 176 332 194 334 200 340 C 206 334 224 332 240 344 C 226 350 212 348 200 346 C 188 348 174 350 160 344 Z" fill="#3a2a1e" stroke={INK} strokeWidth={2.5} />}
      <Mouth m={cl(talk)} y={362} w={16} mood={mood} />
      {/* Phrygian cap: the floppy red bonnet folding forward */}
      <path d="M 106 230 C 92 150 140 96 214 100 C 270 104 300 140 286 230 C 250 214 160 214 106 230 Z" fill="#b0262a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 214 100 C 250 80 290 96 300 140 C 280 128 256 126 240 134 Z" fill="#8e1c20" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 106 222 C 160 206 240 206 286 222" stroke="#7a1418" strokeWidth={8} fill="none" />
      <Cockade x={130} y={196} r={15} />
    </Box>
  );
};
