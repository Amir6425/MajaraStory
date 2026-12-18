import React from "react";
import { Arms, Brow, Eyes, Legs, Mouth, Suit, torsoPath } from "./SyriaCast";

// Cast for the Erdoğan video (V20). Same 400x800 box as the other rigs (feet at y≈766); all take
// blink/talk/look/wave/height.
//   Erdogan — Recep Tayyip Erdoğan. Likeness cues: a long face with a broad forehead and a strong, square jaw; hair
//             combed back and to the side, receding at the temples; a thick, neatly trimmed moustache; a long straight
//             nose; deep-set, slightly hooded eyes under heavy, straight brows; tall. variant:
//               "boy"     — Kasımpaşa, 1960s: a thin boy in a worn shirt and cap, no moustache (tray: sesame-bread tray);
//               "player"  — 1970s amateur footballer: striped jersey, shorts, dark hair, moustache;
//               "suit"    — mayor / prime minister, 1990s–2000s: dark hair, black moustache, dark suit, blue tie;
//               "old"     — president, 2010s–: grey-white hair and moustache, dark suit, red tie;
//               "casual"  — on holiday, July 2016: grey hair, open-neck light shirt.
//   Father  — Ahmet, a coast-guard sea captain: white peaked cap, thick moustache, navy jacket.
//   Anchor  — a TV news presenter: shoulder-length light hair, dark blazer.
//   Judge   — Turkish judge: black robe with a red collar.
//   Civil   — modern Turkish civilians; kind "man" | "woman" (headscarf or not); seed varies colours.
//   Trooper — a soldier in green camouflage with a helmet.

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
  <g>{[200 - dx, 200 + dx].map((x) => <g key={x}><ellipse cx={x} cy={y} rx={14} ry={26} fill={skin} stroke={INK} strokeWidth={LINE} /><path d={`M ${x + (x < 200 ? 4 : -4)} ${y - 12} q ${x < 200 ? -6 : 6} 12 0 24`} stroke={INK} strokeWidth={2.5} fill="none" opacity={0.5} /></g>)}</g>
);
const Nose: React.FC<{ skin: string; y?: number; long?: number; w?: number }> = ({ skin, y = 266, long = 0, w = 1 }) => (
  <path d={`M 196 ${y} C 196 ${y + 24 + long} ${190 - 4 * w} ${y + 40 + long} ${182 - 6 * w} ${y + 54 + long} C ${190 - 2 * w} ${y + 70 + long} ${210 + 2 * w} ${y + 70 + long} ${218 + 6 * w} ${y + 54 + long} C ${210 + 4 * w} ${y + 40 + long} 204 ${y + 24 + long} 204 ${y}`} fill={skin} stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
);

// Erdoğan's head: age 0 (boy) .. 1 (young man) .. 2 (grey) ----------------------------------------------------------
const ErdoganHead: React.FC<{ boy?: boolean; grey?: number; mood: Mood; open: number; look: number; talk: number; cap?: boolean }> = ({ boy, grey = 0, mood, open, look, talk, cap }) => {
  const SKIN = "#e2b48e", SHADE = "#c08e6a";
  const mix = (a: string, b: string, k: number) => {
    const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
    const A = p(a), B = p(b);
    return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, "0")).join("");
  };
  const HAIR = mix("#241c18", "#d8d4cc", grey), TASH = mix("#1e1814", "#cfcac2", grey), BROW = mix("#1e1814", "#8a847c", grey);
  return (
    <g>
      <Neck shade={SHADE} w={boy ? 20 : 28} />
      <Ears skin={SKIN} dx={boy ? 84 : 94} y={278} />
      {boy ? (
        <path d="M 200 136 C 258 136 286 182 284 246 C 282 306 270 346 248 372 C 232 390 216 398 200 398 C 184 398 168 390 152 372 C 130 346 118 306 116 246 C 114 182 142 136 200 136 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      ) : (
        // long face, broad forehead, strong square jaw
        <path d="M 200 116 C 264 116 296 164 294 236 C 293 286 290 322 280 350 C 270 380 250 404 222 414 C 214 417 206 418 200 418 C 194 418 186 417 178 414 C 150 404 130 380 120 350 C 110 322 107 286 106 236 C 104 164 136 116 200 116 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      )}
      {!boy && <path d="M 134 330 C 144 360 156 380 172 392 M 266 330 C 256 360 244 380 228 392" stroke={SHADE} strokeWidth={3.5} fill="none" strokeLinecap="round" />}
      {grey > 0.5 && <path d="M 150 196 C 182 188 218 188 250 196 M 162 180 C 188 175 212 175 238 180" stroke={SHADE} strokeWidth={2.5} fill="none" opacity={0.8} />}
      {/* hair: combed back and to the side, receding at the temples */}
      {!cap && (boy ? (
        <path d="M 116 240 C 104 160 146 116 204 116 C 262 118 298 160 284 240 C 280 210 270 186 250 172 C 224 186 172 186 150 172 C 130 186 120 210 116 240 Z" fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      ) : (
        <g>
          <path d="M 108 232 C 98 150 140 96 206 94 C 270 94 306 146 292 232 C 288 200 282 176 272 160 C 262 150 252 148 244 152 C 220 142 186 140 160 150 C 148 146 138 150 128 162 C 118 178 112 200 108 232 Z" fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M 150 124 C 186 108 232 108 262 124 M 134 142 C 176 124 236 122 276 142" stroke={grey > 0.5 ? "#f2f0ea" : "#4a3e36"} strokeWidth={3.5} fill="none" opacity={0.7} strokeLinecap="round" />
          <path d="M 150 150 C 170 136 196 132 220 136" stroke={INK} strokeWidth={3} fill="none" opacity={0.5} />
        </g>
      ))}
      {/* heavy, straight brows */}
      <Brow color={BROW} y={boy ? 250 : 244} dx={42} w={boy ? 7 : 10} tilt={mood === "stern" ? 6 : 1} len={boy ? 22 : 27} arch={boy ? 6 : 3} />
      <Eyes open={open} px={look * 4} iris="#4a3020" y={boy ? 272 : 266} dx={42} rx={boy ? 13 : 12} mood={mood} lid={boy ? 0 : 0.8} bags={grey > 0.5} />
      <Nose skin={SKIN} y={boy ? 272 : 266} long={boy ? -6 : 8} w={boy ? 0.8 : 1.1} />
      {!boy && <path d="M 154 352 C 168 334 190 334 200 340 C 210 334 232 334 246 352 C 236 360 222 360 212 356 C 206 354 194 354 188 356 C 178 360 164 360 154 352 Z" fill={TASH} stroke={INK} strokeWidth={3} strokeLinejoin="round" />}
      <Mouth m={cl(talk)} y={boy ? 352 : 372} w={boy ? 15 : 18} mood={mood} />
      {cap && <g>
        <path d="M 112 214 C 106 148 142 112 200 112 C 258 112 294 148 288 214 Z" fill="#5a5048" stroke={INK} strokeWidth={5} />
        <path d="M 200 214 C 252 212 290 218 300 232 C 256 238 172 232 116 220 Z" fill="#4a4038" stroke={INK} strokeWidth={4} />
      </g>}
    </g>
  );
};

// a round tray of sesame bread rings (simit), carried on the head
export const SimitTray: React.FC<{ x?: number; y?: number; s?: number }> = ({ x = 200, y = 100, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={10} rx={150} ry={26} fill="#8a6a3e" stroke={INK} strokeWidth={5} />
    {[[-90, -4], [-30, -10], [30, -10], [90, -4], [-60, -40], [0, -46], [60, -40], [-28, -74], [28, -74]].map(([dx, dy], i) => (
      <g key={i} transform={`translate(${dx} ${dy})`}>
        <ellipse cx={0} cy={0} rx={38} ry={20} fill="#c8782e" stroke={INK} strokeWidth={4} />
        <ellipse cx={0} cy={-2} rx={15} ry={7} fill="#8a6a3e" stroke={INK} strokeWidth={3} />
        {[-24, -12, 12, 24].map((sx) => <circle key={sx} cx={sx} cy={-6 + Math.abs(sx) / 8} r={2} fill="#f6e2b0" />)}
      </g>
    ))}
  </g>
);
export const Simit: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={60} fill="#c8782e" stroke={INK} strokeWidth={6} />
    <circle r={26} fill="none" stroke={INK} strokeWidth={6} />
    <circle r={43} fill="none" stroke="#a85e1e" strokeWidth={10} opacity={0.5} />
    {Array.from({ length: 18 }, (_, i) => { const a = (i / 18) * Math.PI * 2, r = 36 + (i % 3) * 8; return <ellipse key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r} rx={3.5} ry={2} fill="#f8e8bc" transform={`rotate(${(a * 180) / Math.PI} ${Math.cos(a) * r} ${Math.sin(a) * r})`} />; })}
  </g>
);

export const Erdogan: React.FC<Base & { variant?: "boy" | "player" | "suit" | "old" | "casual"; mood?: Mood; tray?: boolean; jug?: boolean; sash?: boolean }> = ({ variant = "old", mood = "stern", tray, jug, sash, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#e2b48e";
  const open = 10 * (1 - cl(blink));
  const v = variant;
  return (
    <Box height={height}>
      {v === "boy" && <g>
        <Legs color="#4a4a52" shoe="#3a2a1a" slim />
        <path d={torsoPath(true)} fill="#c8b89a" stroke={INK} strokeWidth={LINE} />
        <path d="M 174 402 L 200 436 L 226 402" fill="none" stroke={INK} strokeWidth={4} />
        <path d="M 150 520 h 40 v 30 h -40 Z" fill="#b0a080" stroke={INK} strokeWidth={2.5} />
        <path d="M 240 600 l 20 8 l -6 18 l -18 -6 Z" fill="#a89878" stroke={INK} strokeWidth={2} />
        <Arms color="#c8b89a" skin={SKIN} wave={wave} slim />
        {jug && <g transform="translate(310 600)"><path d="M -22 -40 h 44 l 6 60 q 0 16 -16 16 h -24 q -16 0 -16 -16 Z" fill="#f4e65a" stroke={INK} strokeWidth={4} opacity={0.92} /><path d="M -16 -6 h 32" stroke="#fff" strokeWidth={4} opacity={0.6} /><path d="M 22 -30 q 22 0 20 22 q -2 16 -18 14" fill="none" stroke={INK} strokeWidth={5} /></g>}
      </g>}
      {v === "player" && <g>
        <path d="M 172 650 L 166 760 M 228 650 L 234 760" stroke={SKIN} strokeWidth={22} strokeLinecap="round" />
        <path d="M 160 712 L 172 712 L 168 760 L 156 760 Z M 228 712 L 240 712 L 244 760 L 232 760 Z" fill="#fff" stroke={INK} strokeWidth={2} />
        <path d="M 110 600 L 290 600 L 300 680 L 210 690 L 200 660 L 190 690 L 100 680 Z" fill="#f2f2f2" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <g fill="#111" stroke={INK} strokeWidth={2}><ellipse cx={156} cy={766} rx={24} ry={10} /><ellipse cx={246} cy={766} rx={24} ry={10} /></g>
        <path d={torsoPath()} fill="#c4161c" stroke={INK} strokeWidth={LINE} />
        {[150, 200, 250].map((x) => <path key={x} d={`M ${x} 402 V 676`} stroke="#fff" strokeWidth={18} opacity={0.9} />)}
        <path d={torsoPath()} fill="none" stroke={INK} strokeWidth={LINE} />
        <path d="M 172 400 L 200 430 L 228 400" fill="#fff" stroke={INK} strokeWidth={4} />
        <Arms color="#c4161c" skin={SKIN} wave={wave} />
      </g>}
      {(v === "suit" || v === "old") && <g>
        <Legs color="#1e2028" />
        <Suit jacket={v === "old" ? "#24262e" : "#2c3038"} lapel={v === "old" ? "#2e3038" : "#363a44"} tie={v === "old" ? "#a8161c" : "#2a4a8a"} pin={v === "old"} />
        <Arms color={v === "old" ? "#24262e" : "#2c3038"} skin={SKIN} wave={wave} cuff="#f4f4f0" />
        {sash && <path d="M 130 420 L 290 640 L 266 660 L 108 444 Z" fill="#c4161c" stroke={INK} strokeWidth={3} opacity={0.95} />}
      </g>}
      {v === "casual" && <g>
        <Legs color="#5a5a62" />
        <path d={torsoPath()} fill="#dfe6ee" stroke={INK} strokeWidth={LINE} />
        <path d="M 168 400 L 200 452 L 232 400 L 224 396 L 200 430 L 176 396 Z" fill="#c8d2dc" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        {[476, 520, 564, 608].map((y) => <circle key={y} cx={200} cy={y} r={3.5} fill="#9aa4ae" />)}
        <Arms color="#dfe6ee" skin={SKIN} wave={wave} />
      </g>}
      <ErdoganHead boy={v === "boy"} grey={v === "old" || v === "casual" ? 1 : 0} mood={mood} open={open} look={look} talk={talk} cap={v === "boy" && !tray} />
      {v === "boy" && tray && <SimitTray y={128} s={0.9} />}
    </Box>
  );
};

// Ahmet Erdoğan, the father: coast-guard sea captain ---------------------------------------------------------------
export const Father: React.FC<Base & { mood?: Mood }> = ({ mood = "stern", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#d8a882";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#1e2438" />
      <path d={torsoPath(false, true)} fill="#1e2a48" stroke={INK} strokeWidth={LINE} />
      <path d="M 168 400 L 200 470 L 232 400 Z" fill="#f2eee4" stroke={INK} strokeWidth={4} />
      {[500, 560, 620].map((y) => [176, 224].map((x) => <circle key={`${x}${y}`} cx={x} cy={y} r={5.5} fill="#d8b048" stroke={INK} strokeWidth={1.5} />))}
      <Arms color="#1e2a48" skin={SKIN} wave={wave} cuff="#d8b048" />
      <Neck shade="#b8886a" w={28} />
      <Ears skin={SKIN} dx={96} y={280} />
      <path d="M 200 130 C 264 130 294 178 292 246 C 290 312 278 356 254 384 C 236 404 218 412 200 412 C 182 412 164 404 146 384 C 122 356 110 312 108 246 C 106 178 136 130 200 130 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <Brow color="#2a221c" y={248} dx={42} w={10} tilt={mood === "stern" ? 7 : 0} len={26} arch={4} />
      <Eyes open={open} px={look * 4} iris="#3a2618" y={270} dx={42} rx={12} mood={mood} bags />
      <Nose skin={SKIN} y={270} long={4} w={1.4} />
      <path d="M 150 350 C 166 330 190 332 200 340 C 210 332 234 330 250 350 C 236 362 220 360 200 352 C 180 360 164 362 150 350 Z" fill="#3a3028" stroke={INK} strokeWidth={3} />
      <Mouth m={cl(talk)} y={370} w={16} mood={mood} />
      {/* white peaked cap with a gold badge */}
      <path d="M 104 214 C 96 150 140 112 200 110 C 260 112 304 150 296 214 Z" fill="#f4f2ea" stroke={INK} strokeWidth={5} />
      <rect x={106} y={196} width={188} height={26} fill="#1e2a48" stroke={INK} strokeWidth={4} />
      <path d="M 116 222 C 150 246 250 246 284 222 L 280 214 L 120 214 Z" fill="#141414" stroke={INK} strokeWidth={3} />
      <circle cx={200} cy={180} r={14} fill="#d8b048" stroke={INK} strokeWidth={3} />
    </Box>
  );
};

// TV presenter ----------------------------------------------------------------------------------------------------
export const Anchor: React.FC<Base & { mood?: Mood }> = ({ mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#ecc6a4";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <path d="M 120 250 C 100 330 104 420 126 470 L 274 470 C 296 420 300 330 280 250 Z" fill="#c89a5a" stroke={INK} strokeWidth={5} />
      <Legs color="#22222a" slim />
      <path d={torsoPath(true)} fill="#22242e" stroke={INK} strokeWidth={LINE} />
      <path d="M 176 402 L 200 450 L 224 402 Z" fill="#e8e2d8" stroke={INK} strokeWidth={4} />
      <path d="M 170 402 L 156 470 L 184 460 L 200 520 Z M 230 402 L 244 470 L 216 460 L 200 520 Z" fill="#2e3040" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <Arms color="#22242e" skin={SKIN} wave={wave} slim />
      <Neck shade="#c89e7c" w={20} />
      <path d="M 200 138 C 256 138 284 182 282 246 C 280 306 268 346 246 372 C 232 388 216 396 200 396 C 184 396 168 388 154 372 C 132 346 120 306 118 246 C 116 182 144 138 200 138 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 112 300 C 92 200 132 120 204 118 C 272 118 308 190 290 300 C 284 250 270 214 250 196 C 220 210 170 206 150 186 C 132 214 118 250 112 300 Z" fill="#c89a5a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <Brow color="#7a5a36" y={248} dx={40} w={5} len={22} arch={6} />
      <Eyes open={open} px={look * 4} iris="#4a6a3a" y={272} dx={40} rx={13} mood={mood} />
      <path d="M 170 262 l -8 -6 M 230 262 l 8 -6" stroke={INK} strokeWidth={2.5} />
      <Nose skin={SKIN} y={272} long={-6} w={0.6} />
      <Mouth m={cl(talk)} y={350} w={14} mood={mood} lip="#c0505a" />
    </Box>
  );
};

// Turkish judge ---------------------------------------------------------------------------------------------------
export const Judge: React.FC<Base & { mood?: Mood }> = ({ mood = "stern", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#e2b896";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <path d="M 200 396 C 290 396 306 480 302 566 L 318 762 H 82 L 98 566 C 94 480 110 396 200 396 Z" fill="#141418" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 150 400 L 200 520 L 250 400 L 270 410 L 200 560 L 130 410 Z" fill="#b8161c" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 186 404 L 200 440 L 214 404" fill="#f4f4f0" stroke={INK} strokeWidth={3} />
      <Arms color="#141418" skin={SKIN} wave={wave} />
      <Neck shade="#c0906c" w={26} />
      <Ears skin={SKIN} dx={92} y={280} />
      <path d="M 200 134 C 262 134 290 180 290 248 C 290 312 276 354 252 382 C 236 400 218 408 200 408 C 182 408 164 400 148 382 C 124 354 110 312 110 248 C 110 180 138 134 200 134 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 112 240 C 106 180 130 150 150 150 C 140 190 136 210 132 240 Z M 288 240 C 294 180 270 150 250 150 C 260 190 264 210 268 240 Z" fill="#8a8a8a" stroke={INK} strokeWidth={4} />
      <Brow color="#5a5a5a" y={248} dx={40} w={8} tilt={mood === "stern" ? 6 : 0} len={24} arch={4} />
      <Eyes open={open} px={look * 4} iris="#3a2a1a" y={272} dx={40} rx={12} mood={mood} bags />
      <g fill="none" stroke={INK} strokeWidth={3.5}><circle cx={160} cy={272} r={22} /><circle cx={240} cy={272} r={22} /><path d="M 182 270 h 36" /></g>
      <Nose skin={SKIN} y={272} long={2} w={1.2} />
      <Mouth m={cl(talk)} y={362} w={16} mood={mood} />
    </Box>
  );
};

// modern Turkish civilians ------------------------------------------------------------------------------------------
export const Civil: React.FC<Base & { kind?: "man" | "woman"; seed?: number; mood?: Mood; scarf?: boolean; flag?: boolean }> = ({ kind = "man", seed = 0, mood = "neutral", scarf, flag, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = ["#d8a882", "#e2b896", "#c48e66", "#ecc9a6"][seed % 4];
  const open = 10 * (1 - cl(blink));
  const coat = ["#3a4a5a", "#5a3a3a", "#4a5a3a", "#3a3a3a", "#6a5a3a"][seed % 5];
  const woman = kind === "woman";
  const hair = ["#2a201a", "#4a3020", "#1a1410", "#6a4a2a"][seed % 4];
  return (
    <Box height={height}>
      {woman ? (
        <g>
          <path d="M 200 398 C 280 398 298 480 294 566 L 306 760 H 94 L 106 566 C 102 480 120 398 200 398 Z" fill={coat} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <g fill="#1a1410" stroke={INK} strokeWidth={2}><ellipse cx={170} cy={766} rx={20} ry={8} /><ellipse cx={230} cy={766} rx={20} ry={8} /></g>
        </g>
      ) : (
        <g>
          <Legs color="#2e3440" />
          <path d={torsoPath()} fill={coat} stroke={INK} strokeWidth={LINE} />
          <path d="M 170 400 L 200 440 L 230 400" fill="none" stroke={INK} strokeWidth={4} />
        </g>
      )}
      <Arms color={coat} skin={SKIN} wave={wave} slim={woman} />
      {flag && (() => { const L = woman ? 112 : 104, hx = L - 16, hy = 618; return <g transform={`rotate(${wave * 150} ${L} 470)`}><g transform={`rotate(${-wave * 150} ${hx} ${hy})`}><path d={`M ${hx} ${hy + 20} V ${hy - 230}`} stroke="#5a4a3a" strokeWidth={7} strokeLinecap="round" /><g transform={`translate(${hx} ${hy - 230})`}><rect x={0} y={0} width={130} height={86} fill="#e30a17" stroke={INK} strokeWidth={3} /><circle cx={50} cy={43} r={22} fill="#fff" /><circle cx={56} cy={43} r={17.5} fill="#e30a17" /><path d="M 86 43 l -16 -6 l 10 14 v -16 l -10 14 Z" fill="#fff" /></g><circle cx={hx} cy={hy} r={13} fill={SKIN} stroke={INK} strokeWidth={4} /></g></g>; })()}
      <Neck shade="#b8886a" w={woman ? 20 : 26} />
      {!(woman && scarf) && <Ears skin={SKIN} dx={woman ? 86 : 94} y={278} />}
      <path d="M 200 132 C 260 132 288 178 288 246 C 288 312 276 354 252 382 C 236 400 218 408 200 408 C 182 408 164 400 148 382 C 124 354 112 312 112 246 C 112 178 140 132 200 132 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {woman && scarf && <path d="M 200 104 C 288 104 318 190 306 300 C 300 370 280 420 300 440 H 100 C 120 420 100 370 94 300 C 82 190 112 104 200 104 Z M 200 150 C 150 150 126 190 124 240 C 122 300 140 360 200 392 C 260 360 278 300 276 240 C 274 190 250 150 200 150 Z" fill={["#7a2a2a", "#2a4a6a", "#5a5a3a"][seed % 3]} fillRule="evenodd" stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
      {woman && !scarf && <path d="M 112 320 C 92 210 130 120 204 118 C 272 118 310 200 290 320 C 284 260 272 210 250 190 C 220 206 170 200 150 182 C 130 210 118 260 112 320 Z" fill={hair} stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
      {!woman && <path d="M 112 236 C 104 160 146 120 200 120 C 254 120 296 160 288 236 C 280 200 260 180 200 176 C 140 180 120 200 112 236 Z" fill={hair} stroke={INK} strokeWidth={4} />}
      <Brow color={woman ? "#3a2a1e" : "#1a1512"} y={248} dx={40} w={woman ? 5 : 8} tilt={mood === "stern" ? 5 : 0} len={23} arch={5} />
      <Eyes open={open} px={look * 4} iris="#3a2618" y={272} dx={40} rx={12} mood={mood} />
      <Nose skin={SKIN} y={272} w={woman ? 0.6 : 1.3} />
      {!woman && seed % 2 === 0 && <path d="M 160 344 C 176 332 194 334 200 340 C 206 334 224 332 240 344 C 226 350 212 348 200 346 C 188 348 174 350 160 344 Z" fill={hair} stroke={INK} strokeWidth={2.5} />}
      <Mouth m={cl(talk)} y={woman ? 356 : 362} w={woman ? 13 : 16} mood={mood} />
    </Box>
  );
};

// a soldier in green camouflage -------------------------------------------------------------------------------------
export const Trooper: React.FC<Base & { mood?: Mood; seed?: number }> = ({ mood = "stern", seed = 0, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = ["#d8a882", "#e2b896", "#c48e66"][seed % 3];
  const open = 10 * (1 - cl(blink));
  const C = "#5a6a3e";
  return (
    <Box height={height}>
      <Legs color={C} shoe="#1a1a14" />
      <path d={torsoPath()} fill={C} stroke={INK} strokeWidth={LINE} />
      {Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={110 + ((i * 53 + seed * 17) % 180)} cy={420 + ((i * 71) % 240)} rx={18} ry={10} fill={i % 2 ? "#3e4a2a" : "#7a7a52"} opacity={0.8} />)}
      <path d={torsoPath()} fill="none" stroke={INK} strokeWidth={LINE} />
      <Arms color={C} skin={SKIN} wave={wave} />
      <path d="M 300 470 L 330 700" stroke="#1a1a1a" strokeWidth={14} strokeLinecap="round" />
      <Neck shade="#b8886a" w={26} />
      <Ears skin={SKIN} dx={94} y={280} />
      <path d="M 200 132 C 260 132 288 178 288 246 C 288 312 276 354 252 382 C 236 400 218 408 200 408 C 182 408 164 400 148 382 C 124 354 112 312 112 246 C 112 178 140 132 200 132 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <Brow color="#1a1512" y={248} dx={40} w={8} tilt={mood === "stern" ? 6 : 0} len={23} arch={4} />
      <Eyes open={open} px={look * 4} iris="#3a2618" y={272} dx={40} rx={12} mood={mood} />
      <Nose skin={SKIN} y={272} w={1.2} />
      <Mouth m={cl(talk)} y={360} w={15} mood={mood} />
      <path d="M 98 230 C 90 140 140 96 200 96 C 260 96 310 140 302 230 C 270 222 130 222 98 230 Z" fill="#4a5a32" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={130 + i * 28} cy={150 + (i % 2) * 30} rx={14} ry={8} fill="#2e3a1e" opacity={0.7} />)}
    </Box>
  );
};
