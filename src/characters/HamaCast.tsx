import React from "react";
import { Arms, Brow, Eyes, Legs, Mouth, Suit, torsoPath } from "./SyriaCast";

// Cast for the Hama video (V31). Same 400x800 box as the other rigs (feet at y≈766); all take blink/talk/look/wave/height.
//   HafezX  — Hafez al-Assad in four looks: "pilot" (1950s, young air-force pilot: full black hair, olive flight suit with a
//             zip and patches, the helmet under the arm when helmet is set), "general" (1970, the coup: olive uniform,
//             gold epaulettes and ribbons, peaked cap when cap is set), "suit" (1980s president: dark suit) and "old"
//             (1990s: grey thinning hair, deeper lines). The face is the one of SyriaCast's Hafez: domed forehead, hair
//             combed straight back, long heavy lower face, pencil moustache, heavy lids.
//   Rifaat  — Rifaat al-Assad, his younger brother, commander of the Defense Companies (1980–82): round fleshy face,
//             thick black moustache, black hair; olive uniform, red beret (beret), optional dark glasses (shades).
//   Ikhwan  — an armed Brotherhood militant of the late 1970s: civilian jacket over a shirt, full beard, a white skullcap
//             or a chequered keffiyeh (seed), a rifle across the chest when rifle is set.
//   Bodyguard — a presidential guard in a dark suit and dark glasses.
//   Grenade — a small hand grenade (feet-free prop, centred at x,y).

const INK = "#1d1512";
const LINE = 6;
type Base = { blink?: number; talk?: number; look?: number; wave?: number; height?: number };
type Mood = "neutral" | "smile" | "stern" | "scared";
const cl = (v: number) => Math.min(1, Math.max(0, v));
const Box: React.FC<{ height: number; children: React.ReactNode }> = ({ height, children }) => (
  <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>{children}</svg>
);

// Hafez's head, aged by age 0 (young, full black hair) .. 1 (old, grey and thin)
const HafezHead: React.FC<{ age: number; mood: Mood; open: number; look: number; talk: number }> = ({ age, mood, open, look, talk }) => {
  const SKIN = "#d8a982", SHADE = "#b5845e";
  const hair = age < 0.3 ? "#1e1a18" : age < 0.8 ? "#3a3632" : "#8a8680";
  const side = age < 0.3 ? "#2a2522" : age < 0.8 ? "#8e8a84" : "#c4c0ba";
  return (
    <g>
      <path d="M 170 356 L 170 404 L 230 404 L 230 356 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      {[100, 300].map((x, i) => <ellipse key={x} cx={x} cy={280} rx={20} ry={32} fill={SKIN} stroke={INK} strokeWidth={LINE} transform={`rotate(${i ? 8 : -8} ${x} 280)`} />)}
      <path d="M 200 92 C 274 92 304 152 302 232 C 300 300 290 350 268 384 C 248 414 226 428 200 428 C 174 428 152 414 132 384 C 110 350 100 300 98 232 C 96 152 126 92 200 92 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <ellipse cx={180} cy={140} rx={44} ry={16} fill="#fff" opacity={0.18} />
      {age < 0.3 ? (
        // young: a full head of black hair combed back, a high hairline
        <path d="M 100 240 C 92 140 136 76 200 74 C 264 76 308 140 300 240 L 290 240 C 288 190 282 160 262 140 C 236 130 164 130 138 140 C 118 160 112 190 110 240 Z" fill={hair} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      ) : (
        <path d="M 100 238 C 94 150 138 86 200 84 C 262 86 306 150 300 238 L 292 238 C 290 184 276 146 252 128 C 232 116 168 116 148 128 C 124 146 110 184 108 238 Z" fill={hair} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      )}
      <path d="M 104 236 C 102 210 106 190 114 176 M 296 236 C 298 210 294 190 286 176" stroke={side} strokeWidth={9} strokeLinecap="round" fill="none" />
      {age >= 0.3 && <path d="M 156 176 Q 200 168 244 176 M 164 196 Q 200 190 236 196" stroke={SHADE} strokeWidth={2.8} fill="none" />}
      {age >= 0.8 && <path d="M 150 156 Q 200 148 250 156" stroke={SHADE} strokeWidth={2.6} fill="none" />}
      <Brow color={age >= 0.8 ? "#6a625a" : "#2a2420"} y={240} dx={42} w={9} tilt={mood === "stern" ? 5 : 0} len={26} arch={4} />
      <Eyes open={open} px={look * 4} iris="#3a2a1e" y={266} dx={42} rx={14} lid={1} bags={age >= 0.3} mood={mood} />
      <path d="M 196 262 C 196 290 186 310 180 326 C 186 340 214 340 220 326 C 214 310 206 290 204 262" fill={SKIN} stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 184 330 q 6 5 11 0 M 205 330 q 6 5 11 0" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
      {age >= 0.3 && <path d="M 136 306 Q 144 350 164 368 M 264 306 Q 256 350 236 368 M 150 388 Q 160 402 176 410 M 250 388 Q 240 402 224 410" stroke={SHADE} strokeWidth={3.5} fill="none" strokeLinecap="round" />}
      <path d="M 160 352 C 170 340 188 338 200 342 C 212 338 230 340 240 352 C 232 356 222 352 214 350 C 208 349 204 350 200 351 C 196 350 192 349 186 350 C 178 352 168 356 160 352 Z" fill={age >= 0.8 ? "#6a625a" : "#2e2a26"} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
      <Mouth m={cl(talk)} y={366} w={20} mood={mood} />
    </g>
  );
};

// olive uniform jacket with pockets and a belt (shared by the general and Rifaat)
const Uniform: React.FC<{ c: string; dark: string; epaulette?: string; ribbons?: boolean }> = ({ c, dark, epaulette, ribbons }) => (
  <g>
    <path d={torsoPath()} fill={c} stroke={INK} strokeWidth={LINE} />
    <path d="M 170 402 L 200 470 L 230 402 Z" fill="#e8e2c8" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M 192 410 L 208 410 L 204 470 L 196 470 Z" fill={dark} stroke={INK} strokeWidth={3} />
    <path d="M 166 402 L 150 470 L 184 460 L 200 520 Z M 234 402 L 250 470 L 216 460 L 200 520 Z" fill={c} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M 200 520 L 200 670" stroke={INK} strokeWidth={3} opacity={0.5} />
    {[540, 590, 640].map((y) => <circle key={y} cx={208} cy={y} r={5} fill="#c8a848" stroke={INK} strokeWidth={1.5} />)}
    <rect x={122} y={498} width={56} height={44} rx={5} fill={c} stroke={INK} strokeWidth={3} />
    <rect x={222} y={498} width={56} height={44} rx={5} fill={c} stroke={INK} strokeWidth={3} />
    <rect x={96} y={600} width={208} height={18} fill={dark} stroke={INK} strokeWidth={3} />
    <rect x={190} y={598} width={20} height={22} fill="#c8a848" stroke={INK} strokeWidth={2} />
    {epaulette && [130, 270].map((x) => <rect key={x} x={x - 28} y={410} width={56} height={16} rx={6} fill={epaulette} stroke={INK} strokeWidth={2.5} transform={`rotate(${x < 200 ? -14 : 14} ${x} 418)`} />)}
    {ribbons && <g>{["#c41e2a", "#1a6a3a", "#e8c840", "#1a3a8a"].map((f, i) => <rect key={i} x={226 + (i % 2) * 24} y={474 + Math.floor(i / 2) * 12} width={22} height={10} fill={f} stroke={INK} strokeWidth={1.5} />)}</g>}
  </g>
);

export const HafezX: React.FC<Base & { variant?: "pilot" | "general" | "suit" | "old"; mood?: Mood; helmet?: boolean; cap?: boolean }> = ({ variant = "suit", mood = "stern", helmet, cap, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#d8a982";
  const open = 10 * (1 - cl(blink));
  const age = variant === "pilot" ? 0 : variant === "old" ? 1 : 0.5;
  const OLIVE = "#6a6a48", FLIGHT = "#7a7a5a";
  return (
    <Box height={height}>
      {variant === "pilot" ? (
        <g>
          <Legs color={FLIGHT} shoe="#1a1410" />
          <path d={torsoPath()} fill={FLIGHT} stroke={INK} strokeWidth={LINE} />
          <path d="M 200 404 L 200 670" stroke="#3a3a2a" strokeWidth={5} />
          <path d="M 168 400 L 200 440 L 232 400" fill="none" stroke={INK} strokeWidth={4} />
          <rect x={120} y={480} width={58} height={40} rx={5} fill="#6a6a4a" stroke={INK} strokeWidth={3} />
          <rect x={226} y={480} width={54} height={36} rx={18} fill="#1a3a8a" stroke={INK} strokeWidth={3} />
          <path d="M 236 498 h 34" stroke="#e8c840" strokeWidth={5} />
          <rect x={96} y={600} width={208} height={14} fill="#4a4a32" stroke={INK} strokeWidth={2.5} />
          <Arms color={FLIGHT} skin={SKIN} wave={wave} />
          {helmet && (
            <g transform="translate(318 560)">
              <path d="M -46 10 C -50 -40 -20 -62 6 -62 C 36 -62 54 -36 50 10 Z" fill="#e8e6de" stroke={INK} strokeWidth={4} />
              <path d="M -40 -6 C -20 -18 30 -18 46 -6 L 44 10 L -42 10 Z" fill="#3a4a5a" stroke={INK} strokeWidth={3} />
              <path d="M -4 -60 v 40" stroke="#c41e2a" strokeWidth={6} />
            </g>
          )}
        </g>
      ) : variant === "general" ? (
        <g>
          <Legs color={OLIVE} shoe="#141010" />
          <Uniform c={OLIVE} dark="#3e3e2a" epaulette="#d4af37" ribbons />
          <Arms color={OLIVE} skin={SKIN} wave={wave} />
        </g>
      ) : (
        <g>
          <Legs color="#25272c" />
          <Suit jacket={variant === "old" ? "#2e3036" : "#2a2b30"} lapel="#222328" tie={variant === "old" ? "#4a3a30" : "#2e3440"} />
          <Arms color="#2a2b30" skin={SKIN} wave={wave} cuff="#f4f4f0" />
        </g>
      )}
      <HafezHead age={age} mood={mood} open={open} look={look} talk={talk} />
      {variant === "general" && cap && (
        <g>
          <path d="M 96 176 C 100 108 150 74 200 74 C 250 74 300 108 304 176 Z" fill="#5a5a3c" stroke={INK} strokeWidth={5} />
          <path d="M 92 176 L 308 176 L 300 196 L 100 196 Z" fill="#c41e2a" stroke={INK} strokeWidth={4} />
          <path d="M 110 192 C 150 226 250 226 290 192 Z" fill="#1a1410" stroke={INK} strokeWidth={3} />
          <circle cx={200} cy={150} r={18} fill="#d4af37" stroke={INK} strokeWidth={3} />
        </g>
      )}
    </Box>
  );
};

export const Rifaat: React.FC<Base & { mood?: Mood; beret?: boolean; shades?: boolean }> = ({ mood = "stern", beret = true, shades, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#d6a47c", SHADE = "#b2805a";
  const open = 11 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#5e5e40" shoe="#141010" />
      <Uniform c="#62623f" dark="#3a3a26" epaulette="#d4af37" />
      <Arms color="#62623f" skin={SKIN} wave={wave} />
      <path d="M 168 352 L 168 404 L 232 404 L 232 352 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      {[102, 298].map((x) => <ellipse key={x} cx={x} cy={270} rx={18} ry={28} fill={SKIN} stroke={INK} strokeWidth={LINE} />)}
      {/* round, fleshy face */}
      <path d="M 200 110 C 276 110 302 170 300 240 C 298 320 270 390 200 402 C 130 390 102 320 100 240 C 98 170 124 110 200 110 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 104 230 C 96 150 140 100 200 98 C 260 100 304 150 296 230 C 286 186 270 160 240 150 C 214 160 186 160 160 150 C 130 160 114 186 104 230 Z" fill="#161210" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 140 330 Q 150 370 176 384 M 260 330 Q 250 370 224 384" stroke={SHADE} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <Brow color="#141010" y={232} dx={42} w={11} tilt={mood === "stern" ? 6 : 0} len={26} arch={3} />
      {shades ? (
        <g><path d="M 136 248 L 192 248 L 186 280 L 144 280 Z M 208 248 L 264 248 L 256 280 L 214 280 Z" fill="#141414" stroke={INK} strokeWidth={3} /><path d="M 192 254 L 208 254" stroke={INK} strokeWidth={4} /></g>
      ) : <Eyes open={open} px={look * 4} iris="#2a1a10" y={262} dx={42} rx={14} bags mood={mood} />}
      <path d="M 196 266 C 194 290 184 304 182 318 C 190 330 210 330 218 318 C 216 304 206 290 204 266" fill={SKIN} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
      {/* thick black moustache */}
      <path d="M 150 344 C 162 326 186 324 200 330 C 214 324 238 326 250 344 C 240 352 222 348 210 344 L 200 346 L 190 344 C 178 348 160 352 150 344 Z" fill="#141010" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <Mouth m={cl(talk)} y={362} w={20} mood={mood} />
      {beret && (
        <g>
          <path d="M 92 200 C 80 130 150 92 214 96 C 280 100 318 140 300 186 C 260 170 150 170 92 200 Z" fill="#a8141c" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M 98 196 C 160 172 250 168 302 184" stroke="#5a0a10" strokeWidth={9} fill="none" />
          <circle cx={130} cy={170} r={14} fill="#d4af37" stroke={INK} strokeWidth={3} />
        </g>
      )}
    </Box>
  );
};

export const Ikhwan: React.FC<Base & { seed?: number; rifle?: boolean; mood?: Mood }> = ({ seed = 0, rifle = true, mood = "stern", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = ["#d8aa82", "#c49068", "#b08060"][seed % 3], SHADE = "#946240";
  const JACKET = ["#4a4038", "#3a4048", "#5a4a3a"][seed % 3];
  const open = 11 * (1 - cl(blink));
  const kef = seed % 2 === 1;
  return (
    <Box height={height}>
      <Legs color="#3a3632" shoe="#1a1410" />
      <path d={torsoPath()} fill={JACKET} stroke={INK} strokeWidth={LINE} />
      <path d="M 170 402 L 200 486 L 230 402 Z" fill="#e8e4d8" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 166 402 L 152 470 L 184 460 L 200 530 Z M 234 402 L 248 470 L 216 460 L 200 530 Z" fill={JACKET} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <Arms color={JACKET} skin={SKIN} wave={wave} />
      {rifle && (
        <g transform="rotate(-32 200 560)">
          <rect x={70} y={548} width={270} height={16} rx={4} fill="#2a2420" stroke={INK} strokeWidth={3} />
          <path d="M 120 560 L 108 620 L 130 622 L 140 562 Z" fill="#6a4228" stroke={INK} strokeWidth={3} />
          <path d="M 196 562 C 200 590 214 604 224 606 L 232 590 C 222 584 214 574 214 562 Z" fill="#2a2420" stroke={INK} strokeWidth={3} />
          <rect x={250} y={544} width={70} height={14} rx={3} fill="#6a4228" stroke={INK} strokeWidth={3} />
        </g>
      )}
      <path d="M 170 356 L 170 404 L 230 404 L 230 356 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      {[104, 296].map((x) => <ellipse key={x} cx={x} cy={262} rx={17} ry={26} fill={SKIN} stroke={INK} strokeWidth={LINE} />)}
      <path d="M 200 120 C 270 120 296 176 294 240 C 292 310 266 370 200 380 C 134 370 108 310 106 240 C 104 176 130 120 200 120 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* full beard */}
      <path d="M 110 262 C 112 340 150 404 200 410 C 250 404 288 340 290 262 C 280 300 262 320 240 330 C 220 316 180 316 160 330 C 138 320 120 300 110 262 Z" fill="#1e1a16" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <Brow color="#1a1410" y={234} dx={40} w={10} tilt={mood === "stern" ? 6 : 0} len={24} arch={4} />
      <Eyes open={open} px={look * 4} iris="#2a1a10" y={258} dx={40} rx={13} mood={mood} />
      <path d="M 196 262 C 194 284 186 298 184 310 C 192 320 208 320 216 310 C 214 298 206 284 204 262" fill={SKIN} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 176 340 Q 200 348 224 340" stroke="#4a1914" strokeWidth={talk > 0.1 ? 10 : 4} fill="none" strokeLinecap="round" />
      {kef ? (
        <g>
          <path d="M 92 250 C 80 150 140 100 200 100 C 260 100 320 150 308 250 L 296 260 C 290 190 260 160 200 160 C 140 160 110 190 104 260 Z" fill="#f2efe6" stroke={INK} strokeWidth={4} />
          {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${110 + i * 22} 130 L ${100 + i * 24} 250`} stroke="#b01c22" strokeWidth={3} opacity={0.7} />)}
          <path d="M 104 186 C 160 162 240 162 296 186" stroke="#141010" strokeWidth={10} fill="none" />
        </g>
      ) : (
        <path d="M 120 182 C 124 130 160 110 200 110 C 240 110 276 130 280 182 C 240 170 160 170 120 182 Z" fill="#f2efe6" stroke={INK} strokeWidth={4} />
      )}
    </Box>
  );
};

export const Bodyguard: React.FC<Base & { seed?: number }> = ({ seed = 0, talk = 0, wave = 0, height = 800 }) => {
  const SKIN = ["#d2a47a", "#c69468"][seed % 2], SHADE = "#a87a52";
  return (
    <Box height={height}>
      <Legs color="#18191c" />
      <Suit jacket="#1c1d22" lapel="#141518" tie="#141518" broad />
      <Arms color="#1c1d22" skin={SKIN} wave={wave} cuff="#f4f4f0" />
      <path d="M 170 356 L 170 404 L 230 404 L 230 356 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      {[102, 298].map((x) => <ellipse key={x} cx={x} cy={262} rx={17} ry={26} fill={SKIN} stroke={INK} strokeWidth={LINE} />)}
      <path d="M 200 118 C 272 118 298 176 296 240 C 294 316 266 372 200 380 C 134 372 106 316 104 240 C 102 176 128 118 200 118 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 106 214 C 104 150 146 112 200 112 C 254 112 296 150 294 214 C 280 180 250 168 200 168 C 150 168 120 180 106 214 Z" fill="#161210" stroke={INK} strokeWidth={4} />
      <path d="M 134 244 L 192 244 L 186 278 L 142 278 Z M 208 244 L 266 244 L 258 278 L 214 278 Z" fill="#101010" stroke={INK} strokeWidth={3} />
      <path d="M 192 250 L 208 250" stroke={INK} strokeWidth={4} />
      <path d="M 196 270 C 194 292 186 304 184 314 C 192 324 208 324 216 314 C 214 304 206 292 204 270" fill={SKIN} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 166 330 C 176 320 192 320 200 324 C 208 320 224 320 234 330 C 222 336 210 332 200 334 C 190 332 178 336 166 330 Z" fill="#1a1410" />
      <Mouth m={cl(talk)} y={350} w={18} mood="stern" />
      <path d="M 296 250 C 312 262 312 290 300 306" stroke="#2a2a2a" strokeWidth={3} fill="none" />
    </Box>
  );
};

export const Grenade: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={22} ry={28} fill="#4a5a32" stroke={INK} strokeWidth={4} />
    {[-10, 4, 18].map((yy) => <path key={yy} d={`M -20 ${yy} Q 0 ${yy + 5} 20 ${yy}`} stroke={INK} strokeWidth={2} opacity={0.5} fill="none" />)}
    <rect x={-9} y={-30} width={18} height={12} fill="#7a7a7a" stroke={INK} strokeWidth={3} />
    <path d="M 8 -26 C 28 -26 32 -6 26 10" stroke="#9a9a9a" strokeWidth={5} fill="none" />
    <circle cx={-12} cy={-32} r={7} fill="none" stroke="#c8c8c8" strokeWidth={3} />
  </g>
);
