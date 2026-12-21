import React from "react";
import { Almond, Arms, Legs, Mouth, Rifle, Suit, torsoPath } from "./SyriaCast";
import { Brows, Ears, Moustache, Neck, Nose, ShirtCollar } from "./CohenCast";

// Cast for the Che Guevara video. Same 400x800 box as the other rigs (feet at y≈766); all take blink/talk/look/wave/height.
//   Che       — Ernesto "Che" Guevara: fair skin, oval face with high cheekbones, dark wavy hair, intense dark eyes.
//               variant "student" (1950, Buenos Aires: short combed-back hair, clean-shaven, white shirt),
//               "rider" (1952 motorcycle trip: brown leather jacket, goggles pushed up, stubble),
//               "guerrilla" (Sierra Maestra / the Korda photo: black beret with the brass star, long wavy hair,
//               sparse beard, olive fatigues; rifle), "minister" (1960s Havana: the same with a cigar, neat fatigues),
//               "bolivia" (1966 disguise "Adolfo Mena": shaved bald crown, grey side hair, thick black glasses,
//               grey suit, clean-shaven), "captured" (Oct 1967: no beret, long tangled hair, scruffy beard,
//               torn dirty fatigues, hands tied).
//   Fidel     — Fidel Castro: tall and big, long straight nose, full thick black beard, olive patrol cap, cigar.
//   Granado   — Alberto Granado, Che's travel companion: round face, receding hair, thick moustache, sweater.
//   Batista   — Fulgencio Batista: round dark face, black hair slicked back, khaki uniform with medals, smile.
//   Camilo    — Camilo Cienfuegos: wide-brimmed hat, long full beard, big smile, fatigues.
//   BolSoldier— a Bolivian soldier of 1967 (Mario Terán): steel helmet, olive uniform, darker skin, rifle.
//   Felix     — Félix Rodríguez, the CIA officer in a Bolivian uniform without rank: patrol cap, moustache.

const INK = "#1d1512";
const LINE = 6;
type Base = { blink?: number; talk?: number; look?: number; wave?: number; height?: number };
type Mood = "neutral" | "smile" | "stern" | "scared" | "sad";
const cl = (v: number) => Math.min(1, Math.max(0, v));

const Box: React.FC<{ height: number; children: React.ReactNode }> = ({ height, children }) => (
  <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>{children}</svg>
);
const starPath = (cx: number, cy: number, r: number) => Array.from({ length: 10 }, (_, i) => {
  const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.42 : r;
  return `${i ? "L" : "M"} ${cx + Math.cos(a) * rr} ${cy + Math.sin(a) * rr}`;
}).join(" ") + " Z";
const FACE = "M 200 116 C 262 116 292 162 292 226 C 292 298 266 368 200 394 C 134 368 108 298 108 226 C 108 162 138 116 200 116 Z";
const ROUND = "M 200 120 C 268 120 298 168 298 236 C 298 310 268 372 200 392 C 132 372 102 310 102 236 C 102 168 132 120 200 120 Z";

const FaceMouth: React.FC<{ talk: number; mood: Mood; y?: number; w?: number }> = ({ talk, mood, y = 342, w = 17 }) =>
  cl(talk) > 0.05 ? <Mouth m={cl(talk)} y={y} w={w * 0.9} /> :
    mood === "smile" ? <Mouth m={0} y={y} w={w} mood="smile" /> :
      <path d={`M ${200 - w} ${mood === "sad" ? y + 2 : y} Q 200 ${mood === "sad" ? y - 5 : y + 4} ${200 + w} ${mood === "sad" ? y + 2 : y}`} stroke="#9a5a4a" strokeWidth={3.5} fill="none" strokeLinecap="round" />;

// olive fatigue shirt: chest pockets with flaps, a zip/button line, open collar
const Fatigues: React.FC<{ c?: string; dark?: string; skin: string; wave: number; dirty?: boolean; torn?: boolean; noArms?: boolean; id: string }> = ({ c = "#5f6a3e", dark = "#4a5330", skin, wave, dirty, torn, noArms, id }) => (
  <g>
    <Legs color={dark} shoe="#2a1e16" />
    <defs><clipPath id={`${id}-f`}><path d={torsoPath()} /></clipPath></defs>
    <path d={torsoPath()} fill={c} stroke={INK} strokeWidth={LINE} />
    <path d="M 200 412 V 672" stroke={INK} strokeWidth={2.5} opacity={0.5} />
    {[450, 500, 550, 600].map((y) => <circle key={y} cx={206} cy={y} r={4} fill={dark} stroke={INK} strokeWidth={1.5} />)}
    {[138, 222].map((x) => (
      <g key={x}>
        <rect x={x} y={448} width={42} height={46} rx={3} fill={c} stroke={INK} strokeWidth={2.5} />
        <path d={`M ${x - 2} 446 H ${x + 44} L ${x + 40} 462 H ${x + 2} Z`} fill={dark} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
      </g>
    ))}
    {dirty && <g clipPath={`url(#${id}-f)`} fill="#3a2e1e" opacity={0.3}>{[[140, 560, 30], [250, 620, 24], [180, 640, 18], [270, 520, 14]].map(([x, y, r]) => <ellipse key={x} cx={x} cy={y} rx={r} ry={r * 0.6} />)}</g>}
    {torn && <path d="M 240 600 l 10 22 l 8 -14 l 10 24 M 128 520 l 12 16 l 6 -10" stroke={INK} strokeWidth={3} fill="none" />}
    <path d={torsoPath()} fill="none" stroke={INK} strokeWidth={LINE} />
    {!noArms && <Arms color={c} skin={skin} wave={wave} />}
    {/* open collar */}
    <path d="M 160 396 L 200 440 L 240 396 L 252 420 L 222 432 L 200 452 L 178 432 L 148 420 Z" fill={c} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
    <path d="M 176 400 L 200 438 L 224 400 Z" fill={skin} opacity={0.9} />
  </g>
);
const Cigar: React.FC<{ x?: number; y?: number; rot?: number }> = ({ x = 214, y = 344, rot = 12 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={0} y={-5} width={66} height={11} rx={5} fill="#6a4426" stroke={INK} strokeWidth={2.5} />
    <rect x={12} y={-6} width={10} height={13} fill="#c8372a" stroke={INK} strokeWidth={1.5} />
    <rect x={60} y={-5} width={8} height={11} fill="#9a9a96" />
    <circle cx={69} cy={0} r={3} fill="#ff7a2a" />
  </g>
);
// sparse, wispy beard along the jaw and a thicker chin tuft, with a thin moustache (the Korda look)
const SparseBeard: React.FC<{ color?: string; full?: number }> = ({ color = "#2a1c14", full = 0.5 }) => {
  // jagged lower edge: short hairs hanging from the jaw line
  const pts = Array.from({ length: 25 }, (_, i) => {
    const a = Math.PI * (0.04 + (i / 24) * 0.92), r = i % 2 ? 98 + full * 10 : 108 + full * 22;
    return `${200 - Math.cos(a) * 94} ${296 + Math.sin(a) * r}`;
  }).join(" L ");
  return (
    <g>
      <path d={`M 108 262 C 110 300 126 330 150 346 C 170 336 186 340 200 346 C 214 340 230 336 250 346 C 274 330 290 300 292 262 L ${pts.split(" L ").reverse().join(" L ")} Z`} fill={color} opacity={0.55 + full * 0.35} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      {Array.from({ length: 16 }, (_, i) => {
        const a = Math.PI * (0.12 + (i / 15) * 0.76), x = 200 - Math.cos(a) * 80, y = 316 + Math.sin(a) * 70;
        return <path key={i} d={`M ${x} ${y} q ${(i % 3) - 1} 10 ${(i % 2 ? 3 : -3)} 18`} stroke="#000" strokeWidth={2} fill="none" strokeLinecap="round" opacity={0.35} />;
      })}
    </g>
  );
};

// Che Guevara -------------------------------------------------------------------------------------------------
export type CheVariant = "student" | "rider" | "guerrilla" | "minister" | "bolivia" | "captured";
export const Che: React.FC<Base & { variant?: CheVariant; mood?: Mood; rifle?: boolean; cigar?: boolean }> = ({ variant = "guerrilla", mood, rifle, cigar, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#e8c09c", SHADE = "#c89a74", HAIR = "#2a1e16";
  const open = 1 - cl(blink);
  const id = `che-${variant}`;
  const beret = variant === "guerrilla" || variant === "minister";
  const longHair = beret || variant === "captured";
  const md: Mood = mood ?? (variant === "captured" ? "sad" : variant === "student" || variant === "rider" ? "smile" : "neutral");
  const hasCigar = cigar ?? variant === "minister";
  return (
    <Box height={height}>
      {/* long wavy hair falls behind the head to the collar */}
      {longHair && <path d="M 98 200 C 80 260 84 330 104 376 Q 116 372 118 388 Q 132 380 140 396 Q 150 386 162 392 L 238 392 Q 250 386 260 396 Q 268 380 282 388 Q 284 372 296 376 C 316 330 320 260 302 200 Z" fill={HAIR} stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
      {variant === "student" && (
        <g>
          <Legs color="#b8ac94" shoe="#3a2618" />
          <path d={torsoPath()} fill="#f6f4ee" stroke={INK} strokeWidth={LINE} />
          <path d="M 200 420 V 670" stroke={INK} strokeWidth={2} opacity={0.35} />
          {[450, 500, 550, 600].map((y) => <circle key={y} cx={200} cy={y} r={4} fill="#fff" stroke={INK} strokeWidth={1.5} />)}
          <path d="M 120 676 Q 200 664 280 676" stroke={INK} strokeWidth={2} fill="none" opacity={0.4} />
          <Arms color="#f6f4ee" skin={SKIN} wave={wave} />
          <path d="M 166 398 L 200 430 L 234 398 L 240 414 L 200 440 L 160 414 Z" fill="#f6f4ee" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        </g>
      )}
      {variant === "rider" && (
        <g>
          <Legs color="#5a5a62" shoe="#3a2618" />
          <path d={torsoPath()} fill="#7a4a2a" stroke={INK} strokeWidth={LINE} />
          <path d="M 200 418 V 668" stroke="#4a2a16" strokeWidth={4} />
          <path d="M 96 650 Q 200 672 304 650 L 306 676 Q 200 694 94 676 Z" fill="#5a341c" stroke={INK} strokeWidth={3} />
          <path d="M 132 480 L 170 520 M 268 480 L 230 520" stroke="#4a2a16" strokeWidth={4} />
          <Arms color="#7a4a2a" skin={SKIN} wave={wave} />
          <path d="M 152 392 L 200 444 L 248 392 L 266 426 L 200 462 L 134 426 Z" fill="#6a3c20" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 178 404 L 200 440 L 222 404 Z" fill="#e8e2d4" />
        </g>
      )}
      {(variant === "guerrilla" || variant === "minister") && <Fatigues skin={SKIN} wave={wave} id={id} c={variant === "minister" ? "#66703f" : "#5f6a3e"} />}
      {variant === "captured" && (
        <g>
          <Fatigues skin={SKIN} wave={0} dirty torn noArms id={id} c="#58603c" />
          {/* hands tied in front */}
          <path d="M 296 470 Q 290 560 224 610 M 104 470 Q 110 560 176 610" stroke="#58603c" strokeWidth={26} fill="none" strokeLinecap="round" />
          <circle cx={214} cy={614} r={13} fill={SKIN} stroke={INK} strokeWidth={4} />
          <circle cx={186} cy={614} r={13} fill={SKIN} stroke={INK} strokeWidth={4} />
          <path d="M 176 606 L 224 622 M 176 620 L 224 606" stroke="#a88a5a" strokeWidth={5} />
        </g>
      )}
      {variant === "bolivia" && (
        <g>
          <Legs color="#5a5c60" />
          <Suit jacket="#6e7074" lapel="#5e6064" tie="#3a2a24" />
          <Arms color="#6e7074" skin={SKIN} wave={wave} cuff="#f4f4f0" />
        </g>
      )}
      {(variant === "guerrilla" && rifle !== false) && <Rifle x={120} y={620} rot={-18} />}
      <Neck skin={SHADE} />
      {variant === "bolivia" && <ShirtCollar />}
      <Ears skin={SKIN} />
      <path d={ROUND} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* high cheekbones */}
      <path d="M 134 280 Q 150 300 170 302 M 266 280 Q 250 300 230 302" stroke={SHADE} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.7} />
      {variant === "rider" && <path d="M 126 300 C 140 360 170 384 200 390 C 230 384 260 360 274 300 C 256 336 236 336 200 340 C 164 336 144 336 126 300 Z" fill="#5a4636" opacity={0.25} />}
      {(beret || variant === "captured") && <SparseBeard full={variant === "captured" ? 0.9 : 0.5} />}
      {/* hair */}
      {variant === "student" && <path d="M 108 224 C 98 144 140 88 204 86 C 270 88 306 144 292 224 C 286 190 278 168 266 156 C 230 142 166 142 132 158 C 120 172 112 196 108 224 Z" fill={HAIR} stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
      {variant === "rider" && (
        <g>
          <path d="M 108 220 C 96 140 140 90 204 88 C 270 90 306 140 292 220 C 288 188 280 168 268 158 C 236 136 170 140 130 160 C 118 176 112 198 108 220 Z" fill={HAIR} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          {/* goggles pushed up on the forehead */}
          <path d="M 110 160 Q 200 136 290 160" stroke="#5a3a22" strokeWidth={10} fill="none" />
          {[160, 240].map((x) => <g key={x}><circle cx={x} cy={150} r={24} fill="#8aa8b8" stroke="#5a3a22" strokeWidth={8} /><path d={`M ${x - 10} 140 l 10 -6`} stroke="#fff" strokeWidth={4} /></g>)}
        </g>
      )}
      {(beret || variant === "captured") && (
        <g fill={HAIR} stroke={INK} strokeWidth={3.5} strokeLinejoin="round">
          {/* wavy locks framing the face */}
          <path d="M 106 200 C 96 240 104 280 112 300 C 116 270 124 250 132 236 C 128 260 132 280 138 290 C 140 250 146 214 160 190 Z" />
          <path d="M 294 200 C 304 240 296 280 288 300 C 284 270 276 250 268 236 C 272 260 268 280 262 290 C 260 250 254 214 240 190 Z" />
        </g>
      )}
      {variant === "captured" && <path d="M 104 220 C 92 140 140 92 204 90 C 270 92 312 140 296 220 C 284 196 270 186 256 178 C 262 200 250 206 240 190 C 220 176 196 180 180 196 C 172 180 150 176 140 186 C 128 196 114 206 104 220 Z" fill={HAIR} stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
      {beret && (
        <g>
          {/* black beret worn to the side, brass star at the front */}
          <path d="M 100 206 C 74 168 112 98 210 94 C 292 92 324 138 304 196 C 266 178 150 176 100 206 Z" fill="#1a1a1c" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 104 200 C 160 176 258 174 302 192" stroke="#2e2e32" strokeWidth={9} fill="none" />
          <path d="M 120 130 Q 170 112 214 114" stroke="#3a3a40" strokeWidth={4} fill="none" opacity={0.7} />
          <path d={starPath(236, 158, 17)} fill="#e2b84a" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
        </g>
      )}
      {variant === "bolivia" && (
        <g>
          {/* shaved bald crown, grey hair only at the sides */}
          <path d="M 108 236 C 104 200 110 180 118 170 C 124 196 126 214 130 236 Z M 292 236 C 296 200 290 180 282 170 C 276 196 274 214 270 236 Z" fill="#9a9690" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <path d="M 150 140 Q 200 128 250 140" stroke={SHADE} strokeWidth={3} fill="none" opacity={0.6} />
        </g>
      )}
      <Brows color={variant === "bolivia" ? "#5a524a" : "#221812"} y={216} mood={md} w={8} />
      <Almond x={160} y={246} w={30} h={10} droop={1} f={-1} iris="#2a1a10" px={look * 3} lid={0.15} id={`${id}-el`} open={open} />
      <Almond x={240} y={246} w={30} h={10} droop={1} f={1} iris="#2a1a10" px={look * 3} lid={0.15} id={`${id}-er`} open={open} />
      {variant === "bolivia" && (
        <g fill="none" stroke="#111" strokeWidth={8}>
          <rect x={126} y={222} width={64} height={46} rx={10} /><rect x={210} y={222} width={64} height={46} rx={10} />
          <path d="M 190 238 Q 200 232 210 238 M 126 236 L 110 230 M 274 236 L 290 230" strokeWidth={6} />
        </g>
      )}
      <Nose y0={242} y1={300} w={13} />
      {(beret || variant === "captured") && <Moustache y={320} w={40} color="#2a1c14" />}
      {variant === "rider" && <Moustache y={318} w={30} color="#4a3a2e" thin />}
      <FaceMouth talk={talk} mood={md} y={338} w={16} />
      {hasCigar && <Cigar x={212} y={340} />}
    </Box>
  );
};

// Fidel Castro ------------------------------------------------------------------------------------------------
export const Fidel: React.FC<Base & { mood?: Mood; cigar?: boolean; rifle?: boolean }> = ({ mood = "neutral", cigar = true, rifle = false, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#e4b890", SHADE = "#c4946c";
  const open = 1 - cl(blink);
  return (
    <Box height={height}>
      <Fatigues skin={SKIN} wave={wave} id="fidel" c="#5c673a" />
      {rifle && <Rifle x={120} y={620} rot={-18} />}
      <Neck skin={SHADE} />
      <Ears skin={SKIN} y={226} />
      <path d="M 200 110 C 266 110 296 160 296 228 C 296 304 268 372 200 400 C 132 372 104 304 104 228 C 104 160 134 110 200 110 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* full thick black beard */}
      <path d="M 104 250 C 100 340 140 430 200 446 C 260 430 300 340 296 250 C 286 300 262 318 240 320 C 226 306 174 306 160 320 C 138 318 114 300 104 250 Z" fill="#1a1512" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 150 360 q 6 20 0 40 M 200 380 q 6 24 0 46 M 250 360 q -6 20 0 40" stroke="#3a322c" strokeWidth={3} fill="none" />
      {/* olive patrol cap with a flat top */}
      <path d="M 110 196 L 118 112 Q 200 96 282 112 L 290 196 Z" fill="#5c673a" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 118 140 Q 200 128 282 140" stroke="#4a5330" strokeWidth={3} fill="none" />
      <path d="M 106 192 Q 200 210 294 192 Q 312 212 296 226 Q 200 244 104 226 Q 90 212 106 192 Z" fill="#4a5330" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <Brows color="#1a1512" y={244} mood={mood} w={10} />
      <Almond x={160} y={268} w={28} h={9} droop={2} f={-1} iris="#2a1a10" px={look * 3} lid={0.25} id="fidel-el" open={open} />
      <Almond x={240} y={268} w={28} h={9} droop={2} f={1} iris="#2a1a10" px={look * 3} lid={0.25} id="fidel-er" open={open} />
      {/* the long straight Castro nose */}
      <Nose y0={262} y1={322} w={16} />
      <Moustache y={336} w={44} color="#1a1512" />
      {cl(talk) > 0.05 ? <Mouth m={cl(talk)} y={356} w={15} /> : mood === "smile" ? <Mouth m={0} y={356} w={16} mood="smile" /> : <path d="M 186 356 Q 200 360 214 356" stroke="#7a3a2a" strokeWidth={3.5} fill="none" strokeLinecap="round" />}
      {cigar && <Cigar x={212} y={356} rot={16} />}
    </Box>
  );
};

// Alberto Granado ---------------------------------------------------------------------------------------------
export const Granado: React.FC<Base & { mood?: Mood }> = ({ mood = "smile", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#e8bc94", SHADE = "#c89a72";
  const open = 1 - cl(blink);
  return (
    <Box height={height}>
      <Legs color="#5a5040" shoe="#3a2618" />
      <path d={torsoPath(false, true)} fill="#8a6a4a" stroke={INK} strokeWidth={LINE} />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${110 + i * 23} 420 V 660`} stroke="#6e5236" strokeWidth={3} opacity={0.5} />)}
      <path d="M 92 640 Q 200 664 308 640" stroke="#6e5236" strokeWidth={14} fill="none" />
      <Arms color="#8a6a4a" skin={SKIN} wave={wave} />
      <Neck skin={SHADE} />
      <path d="M 162 396 Q 200 420 238 396 L 236 410 Q 200 432 164 410 Z" fill="#6e5236" stroke={INK} strokeWidth={3} />
      <Ears skin={SKIN} y={232} x0={106} x1={294} />
      <path d={ROUND} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* receding hair, combed back */}
      <path d="M 104 236 C 98 170 120 128 150 116 C 160 150 154 190 140 216 C 126 222 112 230 104 236 Z M 296 236 C 302 170 280 128 250 116 C 240 150 246 190 260 216 C 274 222 288 230 296 236 Z" fill="#2a2018" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M 150 116 Q 200 100 250 116 Q 230 112 200 114 Q 170 112 150 116 Z" fill="#2a2018" />
      <Brows color="#2a2018" y={222} mood={mood} w={8} />
      <Almond x={160} y={250} w={26} h={9} droop={1} f={-1} iris="#3a2618" px={look * 3} id="gr-el" open={open} />
      <Almond x={240} y={250} w={26} h={9} droop={1} f={1} iris="#3a2618" px={look * 3} id="gr-er" open={open} />
      <Nose y0={246} y1={302} w={17} />
      <Moustache y={322} w={46} color="#2a2018" />
      <FaceMouth talk={talk} mood={mood} y={346} w={18} />
    </Box>
  );
};

// Fulgencio Batista -------------------------------------------------------------------------------------------
export const Batista: React.FC<Base & { mood?: Mood }> = ({ mood = "smile", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#b88060", SHADE = "#9a6446";
  const open = 1 - cl(blink);
  return (
    <Box height={height}>
      <Legs color="#a8946a" shoe="#2a1e16" />
      <path d={torsoPath(false, true)} fill="#bca878" stroke={INK} strokeWidth={LINE} />
      <path d="M 200 412 V 672" stroke={INK} strokeWidth={2.5} opacity={0.4} />
      {[450, 510, 570, 630].map((y) => <circle key={y} cx={200} cy={y} r={6} fill="#d4af37" stroke={INK} strokeWidth={2} />)}
      {/* medals and ribbons */}
      {[0, 1, 2].map((i) => <rect key={i} x={124 + i * 20} y={456} width={18} height={10} fill={["#c8372a", "#2a4a9a", "#e8c040"][i]} stroke={INK} strokeWidth={1.5} />)}
      {[0, 1].map((i) => <g key={i}><path d={`M ${134 + i * 26} 468 v 14`} stroke="#c8372a" strokeWidth={6} /><circle cx={134 + i * 26} cy={490} r={8} fill="#d4af37" stroke={INK} strokeWidth={2} /></g>)}
      {/* shoulder boards */}
      <path d="M 112 430 L 160 412 L 164 428 L 118 446 Z M 288 430 L 240 412 L 236 428 L 282 446 Z" fill="#d4af37" stroke={INK} strokeWidth={3} />
      <Arms color="#bca878" skin={SKIN} wave={wave} />
      <Neck skin={SHADE} />
      <path d="M 162 396 L 200 430 L 238 396 L 244 414 L 200 444 L 156 414 Z" fill="#bca878" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <Ears skin={SKIN} y={232} x0={106} x1={294} />
      <path d={ROUND} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* black hair, slicked back and shiny */}
      <path d="M 102 230 C 94 156 136 102 204 100 C 272 102 308 156 298 230 C 292 196 282 176 268 164 C 230 150 170 150 132 164 C 118 178 108 204 102 230 Z" fill="#141210" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 140 126 Q 200 110 262 128" stroke="#6a6a70" strokeWidth={4} fill="none" />
      <Brows color="#141210" y={222} mood={mood === "smile" ? "neutral" : mood} w={9} />
      <Almond x={160} y={250} w={26} h={9} droop={1} f={-1} iris="#2a1a10" px={look * 3} lid={0.2} id="ba-el" open={open} />
      <Almond x={240} y={250} w={26} h={9} droop={1} f={1} iris="#2a1a10" px={look * 3} lid={0.2} id="ba-er" open={open} />
      <Nose y0={246} y1={304} w={20} />
      <path d="M 150 316 Q 200 300 250 316" stroke={SHADE} strokeWidth={3} fill="none" opacity={0.6} />
      <FaceMouth talk={talk} mood={mood} y={344} w={22} />
    </Box>
  );
};

// Camilo Cienfuegos -------------------------------------------------------------------------------------------
export const Camilo: React.FC<Base & { mood?: Mood }> = ({ mood = "smile", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#e0b088", SHADE = "#c0906a";
  const open = 1 - cl(blink);
  return (
    <Box height={height}>
      <Fatigues skin={SKIN} wave={wave} id="camilo" c="#5a6638" />
      <Neck skin={SHADE} />
      <Ears skin={SKIN} />
      <path d={FACE} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* long full beard */}
      <path d="M 108 250 C 100 350 140 460 200 470 C 260 460 300 350 292 250 C 282 300 260 320 238 322 C 224 306 176 306 162 322 C 140 320 118 300 108 250 Z" fill="#2a1e16" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 160 370 q 8 30 0 60 M 200 390 q 8 30 0 60 M 240 370 q -8 30 0 60" stroke="#4a3a2e" strokeWidth={3} fill="none" />
      {/* wide-brimmed hat */}
      <path d="M 40 196 Q 200 168 360 196 Q 352 214 330 212 Q 200 196 70 212 Q 46 214 40 196 Z" fill="#c8b07a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 120 196 C 116 140 140 100 200 98 C 260 100 284 140 280 196 Q 200 184 120 196 Z" fill="#d4bc84" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 124 176 Q 200 164 276 176" stroke="#5a3a22" strokeWidth={10} fill="none" />
      <path d="M 170 104 Q 200 130 230 104" stroke="#a88e5a" strokeWidth={4} fill="none" />
      <Brows color="#2a1e16" y={234} mood={mood === "smile" ? "neutral" : mood} w={8} />
      <Almond x={160} y={260} w={28} h={9} droop={1} f={-1} iris="#3a2618" px={look * 3} id="ca-el" open={open} />
      <Almond x={240} y={260} w={28} h={9} droop={1} f={1} iris="#3a2618" px={look * 3} id="ca-er" open={open} />
      <Nose y0={256} y1={312} w={14} />
      <Moustache y={328} w={44} color="#2a1e16" />
      {cl(talk) > 0.05 ? <Mouth m={cl(talk)} y={350} w={15} /> : mood === "smile" ? <path d="M 176 344 Q 200 368 224 344 Z" fill="#fff" stroke={INK} strokeWidth={3} strokeLinejoin="round" /> : <path d="M 186 350 Q 200 354 214 350" stroke="#7a3a2a" strokeWidth={3.5} fill="none" strokeLinecap="round" />}
    </Box>
  );
};

// a Bolivian soldier, 1967 ------------------------------------------------------------------------------------
export const BolSoldier: React.FC<Base & { mood?: Mood; rifle?: boolean; seed?: number }> = ({ mood = "stern", rifle = true, seed = 0, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = ["#a8744e", "#b8845c"][seed % 2], SHADE = "#8a5a3a";
  const open = 1 - cl(blink);
  return (
    <Box height={height}>
      <Fatigues skin={SKIN} wave={wave} id={`bol-${seed}`} c="#6a6e48" dark="#52563a" />
      {rifle && <Rifle x={120} y={620} rot={-18} />}
      <Neck skin={SHADE} />
      <Ears skin={SKIN} y={236} x0={106} x1={294} />
      <path d={ROUND} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* steel helmet with a chin strap */}
      <path d="M 92 222 C 88 130 140 86 200 86 C 260 86 312 130 308 222 Z" fill="#5a6040" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 86 222 Q 200 236 314 222" stroke={INK} strokeWidth={5} fill="none" />
      <path d="M 130 130 Q 170 108 210 108" stroke="#7a8058" strokeWidth={6} fill="none" opacity={0.8} />
      <Brows color="#141210" y={244} mood={mood} w={9} />
      <Almond x={160} y={268} w={26} h={8} droop={0} f={-1} iris="#1a1210" px={look * 3} lid={0.3} id={`bol-${seed}-el`} open={open} />
      <Almond x={240} y={268} w={26} h={8} droop={0} f={1} iris="#1a1210" px={look * 3} lid={0.3} id={`bol-${seed}-er`} open={open} />
      <Nose y0={264} y1={318} w={19} />
      {seed % 2 === 1 && <Moustache y={330} w={30} color="#141210" thin />}
      <FaceMouth talk={talk} mood={mood} y={348} w={16} />
    </Box>
  );
};

// Félix Rodríguez (CIA) ---------------------------------------------------------------------------------------
export const Felix: React.FC<Base & { mood?: Mood }> = ({ mood = "stern", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#dcae86", SHADE = "#bc8e66";
  const open = 1 - cl(blink);
  return (
    <Box height={height}>
      <Fatigues skin={SKIN} wave={wave} id="felix" c="#6a6e48" dark="#52563a" />
      <Neck skin={SHADE} />
      <Ears skin={SKIN} />
      <path d={FACE} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* patrol cap, no badge: no rank, no name */}
      <path d="M 112 200 L 120 120 Q 200 104 280 120 L 288 200 Z" fill="#6a6e48" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 108 196 Q 200 214 292 196 Q 306 214 292 226 Q 200 242 108 226 Q 94 214 108 196 Z" fill="#52563a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <Brows color="#221812" y={242} mood={mood} w={9} />
      <Almond x={160} y={266} w={28} h={9} droop={1} f={-1} iris="#3a2618" px={look * 3} lid={0.25} id="fx-el" open={open} />
      <Almond x={240} y={266} w={28} h={9} droop={1} f={1} iris="#3a2618" px={look * 3} lid={0.25} id="fx-er" open={open} />
      <Nose y0={262} y1={314} w={14} />
      <Moustache y={328} w={40} color="#221812" />
      <FaceMouth talk={talk} mood={mood} y={350} w={15} />
    </Box>
  );
};
