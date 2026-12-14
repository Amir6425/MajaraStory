import React from "react";
import { Arms, Brow, Eyes, Legs, Mouth, Suit, torsoPath } from "./SyriaCast";

// Cast for the Maduro video (V12). Same 400x800 box as the other rigs (feet at y≈766); all take
// blink/talk/look/wave/height.
//   Maduro  — Nicolás Maduro: a very tall, heavy-set man; big round face with full cheeks and a double chin; thick,
//             bushy black moustache covering the upper lip; dark hair combed back in waves (greying at the temples in
//             later years); thick straight black brows; olive skin. variant:
//               "driver"   — the 1990s Caracas Metro bus driver / union man: younger, all-black hair, light-blue work
//                            shirt with the Metro patch;
//               "power"    — president: dark suit, red tie, the yellow-blue-red presidential sash;
//               "track"    — his rally look: tracksuit jacket in the flag's yellow, blue and red with the eight stars;
//               "captured" — 3 Jan 2026 photo: grey sweatsuit, black blackout goggles, ear defenders, hands cuffed.
//   Cilia   — Cilia Flores, his wife: light-blond chin-length bob with side-swept bangs, fair skin, thin brows,
//             red lipstick, small pearl earrings; red jacket (or "captured": dark sweatshirt, cuffs).
//   Chavez  — Hugo Chávez: brown skin, broad round face, high cheekbones, wide nose, full lips, thick black wavy
//             hair; "beret": the red paratrooper beret pulled down to one side with its badge and the olive
//             uniform; "red": the red chavista shirt.
//   Machado — María Corina Machado, opposition leader: slim, long straight brown hair parted at the side, white
//             shirt, rosary at the neck.
//   VenCivilian — protester: kind "man" (tricolor cap, holds the flag) / "woman" / "old".
//   Guard   — Venezuelan National Guard (GNB) riot trooper: green-grey camo, black helmet with visor, round shield.
//   VenFlag — the Venezuelan flag (yellow, blue with an arc of eight white stars, red).

const INK = "#1d1512";
const LINE = 6;
type Base = { blink?: number; talk?: number; look?: number; wave?: number; height?: number };
type Mood = "neutral" | "smile" | "stern" | "scared";
const cl = (v: number) => Math.min(1, Math.max(0, v));
const Box: React.FC<{ height: number; children: React.ReactNode }> = ({ height, children }) => (
  <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>{children}</svg>
);
const Neck: React.FC<{ shade: string; w?: number }> = ({ shade, w = 28 }) => <path d={`M ${200 - w} 356 L ${200 - w} 404 L ${200 + w} 404 L ${200 + w} 356 Z`} fill={shade} stroke={INK} strokeWidth={4} />;
const Ears: React.FC<{ skin: string; y?: number; dx?: number }> = ({ skin, y = 272, dx = 96 }) => (
  <g>{[200 - dx, 200 + dx].map((x) => <g key={x}><ellipse cx={x} cy={y} rx={15} ry={26} fill={skin} stroke={INK} strokeWidth={LINE} /><path d={`M ${x + (x < 200 ? 4 : -4)} ${y - 12} q ${x < 200 ? -6 : 6} 12 0 24`} stroke={INK} strokeWidth={2.5} fill="none" opacity={0.5} /></g>)}</g>
);
const Nose: React.FC<{ skin: string; y?: number; long?: number; w?: number }> = ({ skin, y = 266, long = 0, w = 1 }) => (
  <path d={`M 196 ${y} C 196 ${y + 24 + long} ${190 - 4 * w} ${y + 40 + long} ${182 - 6 * w} ${y + 54 + long} C ${190 - 2 * w} ${y + 70 + long} ${210 + 2 * w} ${y + 70 + long} ${218 + 6 * w} ${y + 54 + long} C ${210 + 4 * w} ${y + 40 + long} 204 ${y + 24 + long} 204 ${y}`} fill={skin} stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
);
const STARS8 = (cx: number, cy: number, r: number, s: number) => Array.from({ length: 8 }, (_, i) => {
  const a = Math.PI * (0.88 - (i * 0.76) / 7);
  return [cx + Math.cos(a) * r, cy - Math.sin(a) * r * 0.9 + s] as const;
});
const star5 = (x: number, y: number, r: number) => Array.from({ length: 10 }, (_, i) => {
  const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.45 : r;
  return `${(x + Math.cos(a) * rr).toFixed(1)},${(y + Math.sin(a) * rr).toFixed(1)}`;
}).join(" ");
const VY = "#f6c90e", VB = "#00247d", VR = "#cf142b";

// Venezuelan flag --------------------------------------------------------------------------------------------------
export const VenFlag: React.FC<{ w: number; t?: number; pole?: boolean }> = ({ w, t = 0, pole = true }) => {
  const h = w * (2 / 3), k = (x: number) => Math.sin(t * 3 + x / 50) * (x / w) * 8;
  const band = (y0: number, y1: number) => {
    const xs = Array.from({ length: 13 }, (_, i) => (i * w) / 12);
    return `M ${xs.map((x) => `${x} ${y0 + k(x)}`).join(" L ")} L ${xs.slice().reverse().map((x) => `${x} ${y1 + k(x)}`).join(" L ")} Z`;
  };
  return (
    <g>
      {pole && <path d={`M 0 -10 V ${h * 3}`} stroke="#6a5a44" strokeWidth={Math.max(4, w / 30)} strokeLinecap="round" />}
      <path d={band(0, h / 3)} fill={VY} />
      <path d={band(h / 3, (2 * h) / 3)} fill={VB} />
      <path d={band((2 * h) / 3, h)} fill={VR} />
      {STARS8(w / 2, h / 2 + 6, w * 0.17, 0).map(([x, y], i) => <polygon key={i} points={star5(x, y + k(x), w * 0.022)} fill="#fff" />)}
      <path d={band(0, h)} fill="none" stroke={INK} strokeWidth={Math.max(2, w / 70)} strokeLinejoin="round" />
    </g>
  );
};

// Maduro's head (shared by every variant) ----------------------------------------------------------------------------
const MaduroHead: React.FC<{ grey: number; young?: boolean; mood: Mood; open: number; look: number; talk: number; goggles?: boolean }> = ({ grey, young, mood, open, look, talk, goggles }) => {
  const SKIN = "#c99a74", SHADE = "#a87a56", HAIR = "#1f1a17", GREY = "#8d8a86";
  return (
    <g>
      <Neck shade={SHADE} w={36} />
      <Ears skin={SKIN} dx={104} y={276} />
      {/* big round face, full cheeks, heavy jaw */}
      <path d={young
        ? "M 200 122 C 270 122 302 170 302 240 C 302 312 290 356 264 386 C 246 406 224 414 200 414 C 176 414 154 406 136 386 C 110 356 98 312 98 240 C 98 170 130 122 200 122 Z"
        : "M 200 122 C 274 122 308 170 308 242 C 308 318 300 362 274 392 C 254 414 228 422 200 422 C 172 422 146 414 126 392 C 100 362 92 318 92 242 C 92 170 126 122 200 122 Z"}
        fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {!young && <path d="M 150 404 C 170 424 230 424 250 404" stroke={SHADE} strokeWidth={4} fill="none" strokeLinecap="round" />}
      {/* thick hair combed back in waves, volume on top, short at the sides */}
      <path d="M 94 238 C 84 150 132 92 206 92 C 276 92 318 148 306 238 C 300 212 292 192 280 178 C 250 160 220 156 200 158 C 170 160 140 166 120 180 C 108 194 100 214 94 238 Z" fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 136 132 C 166 112 214 106 252 118 M 124 154 C 160 132 222 126 274 140 M 140 170 C 176 150 226 146 270 158" stroke="#4a403a" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.8} />
      {grey > 0 && (
        <g fill={GREY} opacity={grey}>
          <path d="M 96 238 C 94 210 100 192 112 180 C 116 198 118 220 116 246 Z" />
          <path d="M 304 238 C 306 210 300 192 288 180 C 284 198 282 220 284 246 Z" />
        </g>
      )}
      {/* thick straight black brows */}
      <Brow color={HAIR} y={238} dx={44} w={12} tilt={mood === "stern" ? 6 : 1} len={30} arch={3} />
      {goggles ? (
        <g>
          {/* blackout goggles over the eyes, strap round the head */}
          <path d="M 94 262 C 120 254 280 254 306 262" stroke="#1a1a1a" strokeWidth={10} fill="none" />
          <path d="M 120 248 C 150 240 186 244 196 256 C 204 244 250 240 280 248 C 290 268 284 292 262 296 C 238 300 214 292 200 280 C 186 292 162 300 138 296 C 116 292 110 268 120 248 Z" fill="#0e0e10" stroke={INK} strokeWidth={4} />
          <path d="M 134 258 C 150 252 168 252 178 258" stroke="#fff" strokeWidth={3} opacity={0.25} fill="none" />
        </g>
      ) : (
        <Eyes open={open} px={look * 4} iris="#3a2618" y={268} dx={44} rx={13} bags={!young} mood={mood} />
      )}
      <Nose skin={SKIN} y={268} long={2} w={2.4} />
      <path d="M 140 320 Q 132 352 146 374 M 260 320 Q 268 352 254 374" stroke={SHADE} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={young ? 0.5 : 1} />
      <Mouth m={cl(talk)} y={366} w={22} mood={mood} />
      {/* the moustache: thick, bushy and black, over the whole upper lip, a little down at the corners */}
      <path d="M 146 358 C 150 334 176 326 200 334 C 224 326 250 334 254 358 C 248 366 238 364 230 356 C 218 350 208 352 200 356 C 192 352 182 350 170 356 C 162 364 152 366 146 358 Z" fill={HAIR} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${158 + i * 10.5} ${340 + Math.abs(4 - i) * 1.5} l ${i < 4 ? -2 : i > 4 ? 2 : 0} 12`} stroke="#4a403a" strokeWidth={2} />)}
    </g>
  );
};

// cuffed hands held in front (for the arrest)
const CuffedArms: React.FC<{ color: string; skin: string }> = ({ color, skin }) => (
  <g>
    {[[104, 1], [296, -1]].map(([x, f]) => (
      <g key={x}>
        <path d={`M ${x} 470 Q ${x - f * 10} 560 ${200 - f * 16} 600`} stroke={color} strokeWidth={28} fill="none" strokeLinecap="round" />
        <path d={`M ${x} 470 Q ${x - f * 10} 560 ${200 - f * 16} 600`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.45} />
      </g>
    ))}
    <circle cx={186} cy={606} r={14} fill={skin} stroke={INK} strokeWidth={4} />
    <circle cx={214} cy={606} r={14} fill={skin} stroke={INK} strokeWidth={4} />
    <g fill="none" stroke="#b8bcc4" strokeWidth={5}><circle cx={184} cy={594} r={11} /><circle cx={216} cy={594} r={11} /><path d="M 195 594 H 205" /></g>
  </g>
);

// Nicolás Maduro ---------------------------------------------------------------------------------------------------
export const Maduro: React.FC<Base & { variant?: "driver" | "power" | "track" | "captured" | "jail"; sash?: boolean; mood?: Mood }> = ({ variant = "power", sash = true, mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#c99a74";
  const open = 10 * (1 - cl(blink));
  const v = variant;
  return (
    <Box height={height}>
      {v === "driver" && (
        <g>
          <Legs color="#2c3442" shoe="#1a1a1a" />
          <path d={torsoPath(false, true)} fill="#9cc2e0" stroke={INK} strokeWidth={LINE} />
          <path d="M 170 400 L 200 438 L 230 400" fill="none" stroke={INK} strokeWidth={4} />
          <path d="M 200 438 L 200 676" stroke={INK} strokeWidth={3} opacity={0.4} />
          {[470, 520, 570, 620].map((y) => <circle key={y} cx={200} cy={y} r={4} fill="#f4f4f0" stroke={INK} strokeWidth={1.5} />)}
          {/* chest pocket with the Metro patch */}
          <rect x={222} y={460} width={56} height={46} rx={4} fill="#8fb6d6" stroke={INK} strokeWidth={3} />
          <g transform="translate(124 462)"><rect width={50} height={34} rx={6} fill="#e8592a" stroke={INK} strokeWidth={2.5} /><path d="M 10 26 L 16 8 L 25 20 L 34 8 L 40 26" stroke="#fff" strokeWidth={4} fill="none" strokeLinejoin="round" /></g>
          <Arms color="#9cc2e0" skin={SKIN} wave={wave} />
        </g>
      )}
      {v === "power" && (
        <g>
          <Legs color="#20232c" />
          <Suit jacket="#23262f" lapel="#2c3039" tie="#b3202a" broad />
          {/* presidential sash: yellow, blue, red, over his right shoulder to the left hip */}
          {sash && <g>
            <path d="M 112 430 L 148 404 L 300 640 L 262 664 Z" fill={VY} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M 124 421 L 136 412 L 288 648 L 275 656 Z" fill={VB} />
            <path d="M 136 412 L 148 404 L 300 640 L 288 648 Z" fill={VR} />
            <path d="M 112 430 L 148 404 L 300 640 L 262 664 Z" fill="none" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          </g>}
          <Arms color="#23262f" skin={SKIN} wave={wave} cuff="#f4f4f0" />
        </g>
      )}
      {v === "track" && (
        <g>
          <Legs color="#1d2a5a" shoe="#f0f0f0" />
          <path d={torsoPath(false, true)} fill={VB} stroke={INK} strokeWidth={LINE} />
          <clipPath id="mdTrack"><path d={torsoPath(false, true)} /></clipPath>
          <g clipPath="url(#mdTrack)">
            <rect x={60} y={380} width={280} height={100} fill={VY} />
            <rect x={60} y={590} width={280} height={100} fill={VR} />
            {STARS8(200, 566, 52, 0).map(([x, y], i) => <polygon key={i} points={star5(x, y, 8)} fill="#fff" />)}
          </g>
          <path d={torsoPath(false, true)} fill="none" stroke={INK} strokeWidth={LINE} />
          <path d="M 200 400 L 200 676" stroke="#f4f4f0" strokeWidth={5} />
          <path d="M 200 400 L 200 676" stroke={INK} strokeWidth={1.5} />
          <path d="M 168 398 C 180 414 220 414 232 398" fill="none" stroke={INK} strokeWidth={4} />
          <Arms color={VB} skin={SKIN} wave={wave} cuff={VR} />
          {/* tricolor stripes down the sleeves */}
          <path d="M 304 476 Q 326 540 316 600" stroke={VY} strokeWidth={6} fill="none" />
          <g transform={`rotate(${wave * 150} 104 470)`}><path d="M 96 476 Q 74 540 84 600" stroke={VY} strokeWidth={6} fill="none" /></g>
        </g>
      )}
      {v === "captured" && (
        <g>
          <Legs color="#8e9198" shoe="#e8e8e8" />
          <path d={torsoPath(false, true)} fill="#9a9da4" stroke={INK} strokeWidth={LINE} />
          <path d="M 200 404 L 200 676" stroke="#6a6d74" strokeWidth={4} />
          <path d="M 160 398 C 170 430 230 430 240 398" fill="#8a8d94" stroke={INK} strokeWidth={4} />
          <path d="M 120 640 H 280" stroke="#6a6d74" strokeWidth={10} opacity={0.6} />
          <CuffedArms color="#9a9da4" skin={SKIN} />
        </g>
      )}
      {v === "jail" && (
        <g>
          {/* khaki prison scrubs, V-neck, a chest pocket */}
          <Legs color="#b8a878" shoe="#e8e4da" />
          <path d={torsoPath(false, true)} fill="#c8b888" stroke={INK} strokeWidth={LINE} />
          <path d="M 166 398 L 200 452 L 234 398" fill="#c99a74" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <rect x={226} y={470} width={50} height={40} rx={3} fill="#bcab7a" stroke={INK} strokeWidth={3} />
          <CuffedArms color="#c8b888" skin={SKIN} />
        </g>
      )}
      <MaduroHead grey={v === "driver" ? 0 : v === "captured" || v === "jail" ? 0.9 : 0.7} young={v === "driver"} mood={mood} open={open} look={look} talk={talk} goggles={v === "captured"} />
      {v === "captured" && (
        <g>
          {/* ear defenders over the head */}
          <path d="M 86 262 C 80 150 140 92 200 92 C 260 92 320 150 314 262" stroke="#20242a" strokeWidth={14} fill="none" strokeLinecap="round" />
          <rect x={64} y={240} width={42} height={72} rx={16} fill="#3a4048" stroke={INK} strokeWidth={4} />
          <rect x={294} y={240} width={42} height={72} rx={16} fill="#3a4048" stroke={INK} strokeWidth={4} />
        </g>
      )}
    </Box>
  );
};

// Cilia Flores -----------------------------------------------------------------------------------------------------
export const Cilia: React.FC<Base & { variant?: "red" | "captured"; mood?: Mood }> = ({ variant = "red", mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#ecc6a6", SHADE = "#cda080", HAIR = "#d6b47a", HAIR2 = "#b8965c";
  const open = 10 * (1 - cl(blink));
  const cap = variant === "captured";
  const top = cap ? "#3a3d44" : "#c8202c";
  return (
    <Box height={height}>
      <Legs color={cap ? "#2c2e34" : "#1e1e24"} slim shoe="#1a1a1a" />
      <path d={torsoPath(true)} fill={top} stroke={INK} strokeWidth={LINE} />
      {!cap && (
        <g>
          <path d="M 172 400 L 200 470 L 228 400 Z" fill="#f4efe6" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
          <path d="M 168 400 L 154 466 L 184 456 L 200 520 Z M 232 400 L 246 466 L 216 456 L 200 520 Z" fill="#a81822" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
          {[560, 606].map((y) => <circle key={y} cx={206} cy={y} r={5} fill="#111" />)}
        </g>
      )}
      {cap ? <CuffedArms color={top} skin={SKIN} /> : <Arms color={top} skin={SKIN} wave={wave} slim />}
      <Neck shade={SHADE} w={24} />
      <Ears skin={SKIN} dx={88} y={276} />
      {/* soft oval face */}
      <path d="M 200 130 C 262 130 288 176 288 244 C 288 312 276 352 254 380 C 238 400 220 408 200 408 C 180 408 162 400 146 380 C 124 352 112 312 112 244 C 112 176 138 130 200 130 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* light-blond bob to the chin, bangs swept to one side */}
      <path d="M 100 330 C 84 250 92 170 140 128 C 172 102 236 100 270 124 C 314 158 318 250 300 330 C 292 344 280 346 272 336 C 280 290 282 246 276 214 C 240 214 200 196 180 168 C 168 196 140 214 124 222 C 118 260 120 300 128 336 C 120 346 108 344 100 330 Z" fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 180 168 C 210 190 250 206 280 206 M 140 140 C 170 120 220 116 256 132 M 112 250 C 108 290 112 316 118 332 M 288 250 C 292 290 288 316 282 332" stroke={HAIR2} strokeWidth={4} fill="none" strokeLinecap="round" />
      {/* pearl earrings */}
      <circle cx={112} cy={306} r={6} fill="#f7f3ea" stroke={INK} strokeWidth={2} />
      <circle cx={288} cy={306} r={6} fill="#f7f3ea" stroke={INK} strokeWidth={2} />
      <Brow color="#8a6a44" y={244} dx={40} w={5} tilt={mood === "stern" ? 4 : -2} len={24} arch={6} />
      <Eyes open={open} px={look * 4} iris="#4a3424" y={268} dx={40} rx={12} bags mood={mood} />
      <Nose skin={SKIN} y={270} w={0.6} />
      <path d="M 156 322 Q 150 344 158 360 M 244 322 Q 250 344 242 360" stroke={SHADE} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.7} />
      <Mouth m={cl(talk)} y={356} w={17} mood={mood} lip="#c0303a" />
      {cl(talk) <= 0.05 && mood !== "smile" && <path d="M 186 360 Q 200 366 214 360" stroke="#c0303a" strokeWidth={4} fill="none" strokeLinecap="round" />}
    </Box>
  );
};

// Hugo Chávez -----------------------------------------------------------------------------------------------------
export const Chavez: React.FC<Base & { variant?: "beret" | "red"; mood?: Mood }> = ({ variant = "beret", mood = "smile", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#a8714c", SHADE = "#87583a", HAIR = "#141110";
  const open = 10 * (1 - cl(blink));
  const red = variant === "red";
  const cloth = red ? "#d01e2a" : "#5c6640";
  return (
    <Box height={height}>
      <Legs color={red ? "#2a2c34" : "#535c3a"} shoe="#151515" />
      <path d={torsoPath(false, true)} fill={cloth} stroke={INK} strokeWidth={LINE} />
      {red ? (
        <g>
          <path d="M 166 398 L 200 446 L 234 398" fill="none" stroke={INK} strokeWidth={4} />
          <path d="M 166 398 L 148 430 L 186 424 Z M 234 398 L 252 430 L 214 424 Z" fill="#b01822" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        </g>
      ) : (
        <g>
          <path d="M 166 398 L 148 432 L 186 426 L 200 470 L 214 426 L 252 432 L 234 398" fill="#4e5734" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          {[[120, 470], [236, 470]].map(([x, y], i) => <rect key={i} x={x} y={y} width={44} height={40} rx={4} fill="#535c3a" stroke={INK} strokeWidth={3} />)}
          <path d="M 200 470 L 200 676" stroke={INK} strokeWidth={3} opacity={0.5} />
          <path d="M 92 612 H 308" stroke="#1d1d18" strokeWidth={14} />
          <rect x={190} y={604} width={20} height={16} fill="#d4af37" stroke={INK} strokeWidth={2} />
          {/* shoulder boards */}
          <path d="M 112 410 L 156 400 M 288 410 L 244 400" stroke="#2f3424" strokeWidth={12} strokeLinecap="round" />
        </g>
      )}
      <Arms color={cloth} skin={SKIN} wave={wave} />
      <Neck shade={SHADE} w={32} />
      <Ears skin={SKIN} dx={102} y={278} />
      {/* broad round face, high cheekbones, wide jaw */}
      <path d="M 200 126 C 272 126 304 172 304 244 C 304 316 292 358 266 388 C 246 410 224 418 200 418 C 176 418 154 410 134 388 C 108 358 96 316 96 244 C 96 172 128 126 200 126 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {red ? (
        <g>
          {/* thick black wavy hair */}
          <path d="M 96 236 C 84 150 134 100 204 100 C 272 100 318 150 304 236 C 298 206 288 186 272 174 C 244 186 206 184 180 172 C 158 184 128 190 112 186 C 104 200 98 218 96 236 Z" fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M 130 140 q 14 -10 28 0 q 14 10 28 0 q 14 -10 28 0 q 14 10 28 0" stroke="#3a3330" strokeWidth={4} fill="none" />
        </g>
      ) : (
        <g>
          <path d="M 96 236 C 92 210 96 196 104 186 L 120 210 C 112 220 104 230 96 236 Z M 304 236 C 308 210 304 196 296 186 L 280 210 C 288 220 296 230 304 236 Z" fill={HAIR} stroke={INK} strokeWidth={3} />
          {/* red paratrooper beret, pulled down to his left (viewer's right), badge over his right eye */}
          <path d="M 92 214 C 80 150 150 100 230 104 C 310 108 348 160 330 222 C 320 232 300 232 290 222 C 240 200 160 196 108 214 Z" fill="#c4161f" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 92 214 C 150 194 250 196 300 216" stroke="#1a1a1a" strokeWidth={10} fill="none" strokeLinecap="round" />
          <path d="M 150 140 C 200 118 268 122 310 150" stroke="#e44a50" strokeWidth={5} fill="none" opacity={0.6} strokeLinecap="round" />
          <g transform="translate(150 172)"><path d="M 0 -18 L 14 -4 L 8 16 L -8 16 L -14 -4 Z" fill="#d4af37" stroke={INK} strokeWidth={2.5} /><circle r={5} fill="#c4161f" /></g>
        </g>
      )}
      <Brow color={HAIR} y={240} dx={44} w={11} tilt={mood === "stern" ? 6 : -1} len={28} arch={6} />
      <Eyes open={open} px={look * 4} iris="#2a1a10" y={268} dx={44} rx={13} mood={mood} />
      {/* high cheekbones */}
      <path d="M 120 300 Q 136 290 150 300 M 250 300 Q 264 290 280 300" stroke={SHADE} strokeWidth={3} fill="none" opacity={0.6} />
      <Nose skin={SKIN} y={268} long={4} w={3} />
      <path d="M 144 326 Q 132 356 148 380 M 256 326 Q 268 356 252 380" stroke={SHADE} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <Mouth m={cl(talk)} y={364} w={26} mood={mood} lip="#7a4030" />
    </Box>
  );
};

// María Corina Machado --------------------------------------------------------------------------------------------
export const Machado: React.FC<Base & { mood?: Mood }> = ({ mood = "smile", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#efcaa8", SHADE = "#cfa480", HAIR = "#5a3a22", HAIR2 = "#7a5234";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      {/* long hair behind the shoulders */}
      <path d="M 104 240 C 90 330 92 430 112 520 L 288 520 C 308 430 310 330 296 240 Z" fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <Legs color="#3a5a8a" slim shoe="#e8e2d6" />
      <path d={torsoPath(true)} fill="#f6f4ee" stroke={INK} strokeWidth={LINE} />
      <path d="M 172 400 L 200 446 L 228 400" fill="none" stroke={INK} strokeWidth={4} />
      <path d="M 200 446 L 200 676" stroke={INK} strokeWidth={2.5} opacity={0.35} />
      {/* rosary */}
      <path d="M 176 402 Q 200 470 224 402" fill="none" stroke="#7a5a3a" strokeWidth={3} strokeDasharray="2 6" strokeLinecap="round" />
      <path d="M 200 460 V 486 M 192 468 H 208" stroke="#7a5a3a" strokeWidth={4} strokeLinecap="round" />
      <Arms color="#f6f4ee" skin={SKIN} wave={wave} slim />
      <Neck shade={SHADE} w={22} />
      <Ears skin={SKIN} dx={86} y={278} />
      <path d="M 200 132 C 258 132 284 178 284 246 C 284 312 272 352 250 380 C 236 398 218 406 200 406 C 182 406 164 398 150 380 C 128 352 116 312 116 246 C 116 178 142 132 200 132 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* straight hair, side parting, falling past the shoulders */}
      <path d="M 106 300 C 92 220 112 150 160 126 C 196 108 250 112 278 140 C 304 168 306 230 296 300 C 290 314 284 330 286 360 L 300 420 L 276 424 C 272 360 278 300 280 220 C 260 196 220 170 168 156 C 150 196 132 236 124 300 L 120 420 L 98 418 L 112 360 C 110 336 108 318 106 300 Z" fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 168 156 C 210 166 256 190 280 220 M 150 136 C 190 122 236 122 266 138" stroke={HAIR2} strokeWidth={4} fill="none" strokeLinecap="round" />
      <Brow color="#4a3020" y={244} dx={40} w={5.5} tilt={mood === "stern" ? 4 : -2} len={24} arch={7} />
      <Eyes open={open} px={look * 4} iris="#4a3020" y={268} dx={40} rx={12} mood={mood} />
      <Nose skin={SKIN} y={270} w={0.5} long={2} />
      <Mouth m={cl(talk)} y={354} w={18} mood={mood} lip="#c05a5a" />
    </Box>
  );
};

// protester / ordinary Venezuelans -----------------------------------------------------------------------------------
export const VenCivilian: React.FC<Base & { kind?: "man" | "woman" | "old"; seed?: number; mood?: Mood; flag?: boolean; t?: number }> = ({ kind = "man", seed = 0, mood = "neutral", flag = false, t = 0, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = ["#c99a74", "#a8714c", "#e2b896", "#8e5e40"][seed % 4], SHADE = "#8e6446";
  const shirt = ["#f2f0ea", "#2f5d8a", "#d8d2c2", "#5a3a5a", "#e2c04a"][seed % 5];
  const hair = kind === "old" ? "#d8d4cc" : ["#1a1512", "#2a201a", "#3a2a20"][seed % 3];
  const open = 10 * (1 - cl(blink));
  const woman = kind === "woman";
  return (
    <Box height={height}>
      {woman && <path d="M 108 240 C 96 320 100 400 118 460 L 282 460 C 300 400 304 320 292 240 Z" fill={hair} stroke={INK} strokeWidth={5} />}
      <Legs color={["#2c3442", "#3a5a8a", "#4a4436"][seed % 3]} slim={woman} />
      <path d={torsoPath(woman)} fill={shirt} stroke={INK} strokeWidth={LINE} />
      <path d="M 172 400 C 180 420 220 420 228 400" fill="none" stroke={INK} strokeWidth={4} />
      {flag && <g transform="translate(11 0)"><path d="M 0 -6 V 360" stroke="#6a5a44" strokeWidth={7} strokeLinecap="round" /><VenFlag w={150} t={t} pole={false} /></g>}
      <Arms color={shirt} skin={SKIN} wave={flag ? 0.9 : wave} slim={woman} />
      <Neck shade={SHADE} w={woman ? 22 : 28} />
      <Ears skin={SKIN} dx={woman ? 86 : 94} y={278} />
      <path d="M 200 132 C 260 132 288 178 288 246 C 288 312 276 354 252 382 C 236 400 218 408 200 408 C 182 408 164 400 148 382 C 124 354 112 312 112 246 C 112 178 140 132 200 132 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {woman ? (
        <path d="M 108 290 C 96 200 136 124 200 122 C 264 124 304 200 292 290 C 282 240 262 200 224 182 C 196 200 150 210 118 214 C 112 236 110 262 108 290 Z" fill={hair} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      ) : kind === "man" ? (
        <g>
          {/* tricolor cap with the stars */}
          <path d="M 104 210 C 98 140 146 108 200 108 C 254 108 302 140 296 210 Z" fill={VY} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M 108 178 C 160 164 240 164 292 178 L 296 200 C 240 188 160 188 104 200 Z" fill={VB} />
          <path d="M 104 200 C 160 188 240 188 296 200 L 296 210 H 104 Z" fill={VR} />
          <path d="M 104 210 C 98 140 146 108 200 108 C 254 108 302 140 296 210 Z" fill="none" stroke={INK} strokeWidth={5} />
          <path d="M 96 210 H 304 C 300 226 270 230 200 228 C 130 230 100 226 96 210 Z" fill={VB} stroke={INK} strokeWidth={4} />
        </g>
      ) : (
        <path d="M 112 240 C 108 210 116 190 130 178 C 136 200 136 220 134 244 Z M 288 240 C 292 210 284 190 270 178 C 264 200 264 220 266 244 Z" fill={hair} stroke={INK} strokeWidth={3} />
      )}
      <Brow color={kind === "old" ? "#c8c4bc" : "#2a201a"} y={246} dx={40} w={woman ? 5 : 8} tilt={mood === "stern" ? 5 : 0} len={24} arch={5} />
      <Eyes open={open} px={look * 4} iris="#3a2618" y={270} dx={40} rx={12} bags={kind === "old"} mood={mood} />
      <Nose skin={SKIN} y={270} w={woman ? 0.6 : 1.4} />
      {kind === "old" && <path d="M 166 344 C 182 334 218 334 234 344 C 222 352 178 352 166 344 Z" fill="#d8d4cc" stroke={INK} strokeWidth={3} />}
      <Mouth m={cl(talk)} y={358} w={18} mood={mood} />
    </Box>
  );
};

// National Guard (GNB) riot trooper ----------------------------------------------------------------------------------
export const Guard: React.FC<Base & { shield?: boolean; seed?: number }> = ({ shield = true, seed = 0, blink = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = ["#c99a74", "#a8714c", "#8e5e40"][seed % 3];
  const open = 10 * (1 - cl(blink));
  const camo = "#5a6650";
  return (
    <Box height={height}>
      <defs>
        <pattern id={`gnbCamo${seed}`} width={40} height={40} patternUnits="userSpaceOnUse">
          <rect width={40} height={40} fill={camo} />
          {[[4, 6, "#3e4838"], [20, 2, "#7a8468"], [26, 22, "#3e4838"], [8, 26, "#8a9078"], [30, 10, "#4a5444"]].map(([x, y, c], i) => <rect key={i} x={x as number} y={y as number} width={10} height={8} fill={c as string} />)}
        </pattern>
      </defs>
      <Legs color={camo} shoe="#141414" />
      <path d={torsoPath(false, true)} fill={`url(#gnbCamo${seed})`} stroke={INK} strokeWidth={LINE} />
      <path d="M 118 420 L 282 420 L 290 620 L 110 620 Z" fill="#202224" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {!shield && <text x={200} y={530} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={900} fontSize={34} fill="#e8e0c0">GNB</text>}
      <Arms color={camo} skin="#1a1a1a" wave={wave} />
      <Neck shade="#202224" w={30} />
      <path d="M 200 130 C 262 130 290 176 290 244 C 290 312 278 354 254 382 C 238 400 220 408 200 408 C 180 408 162 400 146 382 C 122 354 110 312 110 244 C 110 176 138 130 200 130 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <Brow color="#1a1512" y={250} dx={40} w={9} tilt={6} len={24} arch={3} />
      <Eyes open={open} px={look * 4} iris="#2a1a10" y={272} dx={40} rx={12} mood="stern" />
      <Nose skin={SKIN} y={272} w={1.4} />
      <Mouth m={0} y={358} w={18} mood="stern" />
      {/* black riot helmet with the clear visor up */}
      <path d="M 92 270 C 80 160 134 98 200 98 C 266 98 320 160 308 270 L 290 270 C 290 220 280 200 270 196 L 130 196 C 120 200 110 220 110 270 Z" fill="#16181c" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 104 196 C 140 160 260 160 296 196 L 300 214 C 260 186 140 186 100 214 Z" fill="#a8c4d8" opacity={0.55} stroke={INK} strokeWidth={3} />
      <path d="M 140 130 C 170 116 220 112 254 124" stroke="#fff" strokeWidth={6} opacity={0.2} fill="none" strokeLinecap="round" />
      {shield && (
        <g transform="translate(250 560)">
          <circle r={110} fill="#c8d8e4" opacity={0.45} stroke={INK} strokeWidth={5} />
          <circle r={96} fill="none" stroke="#fff" strokeWidth={3} opacity={0.5} />
          <text y={14} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={900} fontSize={40} fill="#16181c" opacity={0.8}>GNB</text>
        </g>
      )}
    </Box>
  );
};
