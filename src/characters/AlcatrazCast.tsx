import React from "react";
import { Blush, Brow, Eyes, Mouth, torsoPath } from "./SyriaCast";
import { Box, Ears, Neck } from "./BagramCast";

// Cast for «فرار از آلکاتراز» (V29), drawn from the 1962 FBI mugshots and Alcatraz photographs. 400x800 box, feet at
// y≈766; all take blink/talk/look/wave/height.
//   Inmate uniform (Alcatraz, early 1960s): light-blue chambray shirt with the inmate number stencilled over the left
//   pocket, dark-blue denim trousers, black work shoes.
//   Morris   — Frank Lee Morris, AZ-1441, 35: slim, a narrow long face, dark-brown hair combed straight back from a high
//              forehead, deep-set eyes, thin lips; the brains of the plan.
//   JohnA    — John William Anglin, AZ-1476, 32: an oval face, light-brown hair combed back with a side part, a calm look.
//   Clarence — Clarence Anglin, AZ-1485, 31: a fuller face, dark-blond hair in a high wavy pompadour, a slight grin.
//   Capone   — Al Capone (AZ-85 at Alcatraz 1934–39): heavy, a round fleshy face, the scars on his left cheek, dark hair
//              thinning at the temples; inmate uniform, or (suit) the double-breasted pinstripe suit and pale fedora.
//   Guard    — an Alcatraz correctional officer: a dark-navy uniform with brass buttons, a peaked cap with the badge,
//              a black tie, a key ring on the belt; optional club.
//   Agent    — an FBI agent, 1962: a grey suit, a narrow tie, a short-brim fedora.

const INK = "#1d1512";
const LINE = 6;
// pose: step = walk phase in radians (legs swing, arms counter-swing; leave out to stand still), aL / aR = raise the
// left / right arm outward (degrees), hold = both forearms bent in front of the chest (accordion, drill, paddle).
export type Pose = { step?: number; aL?: number; aR?: number; hold?: boolean; sit?: boolean };
type Base = { blink?: number; talk?: number; look?: number; wave?: number; height?: number } & Pose;
// walking legs: each leg swings from the hip, the knee bends on the back stroke
export const Legs: React.FC<{ color: string; shoe?: string; slim?: boolean; step?: number; sit?: boolean }> = ({ color, shoe = "#121212", slim, step, sit }) => {
  const hx = slim ? 178 : 172, hx2 = slim ? 222 : 228, w = slim ? 20 : 23;
  const leg = (x: number, side: -1 | 1, ph: number) => {
    const sw = step === undefined ? 0 : Math.sin(ph) * 24, bend = step === undefined ? 0 : Math.max(0, -Math.cos(ph)) * 26;
    if (sit) return (
      <g key={side}><path d={`M ${x} 650 L ${x + side * 6} 700 L ${x + side * 10} 762`} stroke={color} strokeWidth={w} strokeLinecap="round" fill="none" />
        <ellipse cx={x + side * 18} cy={766} rx={24} ry={10} fill={shoe} stroke={INK} strokeWidth={2} /></g>
    );
    return (
      <g key={side} transform={`rotate(${sw} ${x} 650)`}>
        <path d={`M ${x} 650 L ${x - side * 2} 705`} stroke={color} strokeWidth={w} strokeLinecap="round" />
        <g transform={`rotate(${-bend} ${x - side * 2} 705)`}>
          <path d={`M ${x - side * 2} 705 L ${x - side * 6} 760`} stroke={color} strokeWidth={w} strokeLinecap="round" />
          <ellipse cx={x - side * 6 + side * 10} cy={766} rx={24} ry={10} fill={shoe} stroke={INK} strokeWidth={2} />
        </g>
      </g>
    );
  };
  return <g>{leg(hx, -1, step ?? 0)}{leg(hx2, 1, (step ?? 0) + Math.PI)}</g>;
};
// arms: hang, swing with the walk, raise outward, or bend in front (hold)
export const Arms: React.FC<{ color: string; skin: string; wave?: number; slim?: boolean; cuff?: string } & Pose> = ({ color, skin, wave = 0, slim, cuff, step, aL = 0, aR = 0, hold }) => {
  const L = slim ? 112 : 104, R = slim ? 288 : 296, sw = slim ? 23 : 26;
  const swing = step === undefined ? 0 : Math.sin(step) * 16;
  if (hold) return (
    <g>
      {[[L, 1], [R, -1]].map(([x, d]) => (
        <g key={x}>
          <path d={`M ${x} 470 Q ${x - d * 18} 560 ${x + d * 10} 600 Q ${x + d * 50} 600 ${200 - d * 40} 578`} stroke={color} strokeWidth={sw} fill="none" strokeLinecap="round" />
          <path d={`M ${x} 470 Q ${x - d * 18} 560 ${x + d * 10} 600 Q ${x + d * 50} 600 ${200 - d * 40} 578`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.45} />
          <circle cx={200 - d * 40} cy={576} r={13} fill={skin} stroke={INK} strokeWidth={4} />
        </g>
      ))}
    </g>
  );
  const arm = (x: number, d: number, rot: number) => (
    <g transform={`rotate(${rot} ${x} 470)`}>
      <path d={`M ${x} 470 Q ${x - d * 26} 540 ${x - d * 16} 612`} stroke={color} strokeWidth={sw} fill="none" strokeLinecap="round" />
      <path d={`M ${x} 470 Q ${x - d * 26} 540 ${x - d * 16} 612`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.45} />
      {cuff && <path d={`M ${x - d * 24} 602 L ${x - d * 6} 600`} stroke={cuff} strokeWidth={6} />}
      <circle cx={x - d * 16} cy={618} r={13} fill={skin} stroke={INK} strokeWidth={4} />
    </g>
  );
  return <g>{arm(L, 1, wave * 150 + aL + swing)}{arm(R, -1, -aR + swing)}</g>;
};
export type AMood = "neutral" | "smile" | "stern" | "scared";
const cl = (v: number) => Math.min(1, Math.max(0, v));

const Nose: React.FC<{ skin: string; w?: number; long?: number }> = ({ skin, w = 1, long = 0 }) => (
  <path d={`M 196 ${268 - long} C 196 292 ${188 - 6 * w} 306 ${182 - 6 * w} 316 C ${188 - 4 * w} 328 ${212 + 4 * w} 328 ${218 + 6 * w} 316 C ${212 + 6 * w} 306 204 292 204 ${268 - long}`} fill={skin} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
);
// face outlines: narrow (Morris), oval (John), full (Clarence), heavy (Capone)
const face = (k: "narrow" | "oval" | "full" | "heavy", skin: string) => {
  const d = {
    narrow: "M 200 120 C 254 120 278 166 278 232 C 278 304 268 352 250 386 C 236 410 220 420 200 420 C 180 420 164 410 150 386 C 132 352 122 304 122 232 C 122 166 146 120 200 120 Z",
    oval: "M 200 124 C 260 124 286 170 286 236 C 286 304 274 350 256 382 C 240 406 222 416 200 416 C 178 416 160 406 144 382 C 126 350 114 304 114 236 C 114 170 140 124 200 124 Z",
    full: "M 200 126 C 266 126 294 172 294 238 C 294 306 282 352 262 382 C 244 408 224 418 200 418 C 176 418 156 408 138 382 C 118 352 106 306 106 238 C 106 172 134 126 200 126 Z",
    heavy: "M 200 124 C 274 124 306 174 306 244 C 306 316 292 362 268 392 C 248 414 226 424 200 424 C 174 424 152 414 132 392 C 108 362 94 316 94 244 C 94 174 126 124 200 124 Z",
  }[k];
  return <path d={d} fill={skin} stroke={INK} strokeWidth={LINE} />;
};

// the inmate outfit (shirt + number)
export const InmateClothes: React.FC<{ num: string; skin: string; wave: number; broad?: boolean; pose?: Pose }> = ({ num, skin, wave, broad, pose = {} }) => (
  <g>
    <Legs color="#2a3a5a" shoe="#141414" step={pose.step} sit={pose.sit} />
    <path d={torsoPath(false, broad)} fill="#9fb8d4" stroke={INK} strokeWidth={LINE} />
    {/* chambray texture */}
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${120 + i * 20} 420 V 690`} stroke="#8aa4c0" strokeWidth={2} opacity={0.5} />)}
    <path d="M 168 398 L 200 446 L 232 398 L 244 406 L 214 452 L 200 446 L 186 452 L 156 406 Z" fill="#b4cae0" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M 200 446 V 690" stroke={INK} strokeWidth={3} />
    {[478, 532, 586, 640].map((y) => <circle key={y} cx={200} cy={y} r={5} fill="#e8e4dc" stroke={INK} strokeWidth={2} />)}
    {/* pocket with the number above it */}
    <rect x={226} y={496} width={52} height={56} rx={4} fill="none" stroke={INK} strokeWidth={3} />
    <path d="M 224 496 h 56 l -4 14 h -48 Z" fill="#b4cae0" stroke={INK} strokeWidth={2.5} />
    <text x={252} y={486} textAnchor="middle" fontFamily="'Courier New', monospace" fontWeight={700} fontSize={22} fill="#1a1a2a">{num}</text>
    <path d="M 116 690 H 284" stroke="#1a1a1a" strokeWidth={10} />
    <Arms color="#9fb8d4" skin={skin} wave={wave} cuff="#8aa4c0" {...pose} />
  </g>
);

const Lips: React.FC<{ talk: number; mood: AMood; y: number; w?: number; thin?: boolean }> = ({ talk, mood, y, w = 18, thin }) => (
  <g>
    <Mouth m={cl(talk)} y={y} w={w} mood={mood} />
    {talk <= 0.05 && <path d={mood === "smile" ? `M ${200 - w - 6} ${y - 4} Q 200 ${y + 14} ${200 + w + 6} ${y - 4}` : mood === "scared" ? `M ${200 - w + 2} ${y + 4} Q 200 ${y - 6} ${200 + w - 2} ${y + 4}` : `M ${200 - w} ${y} Q 200 ${y + (thin ? 1 : 3)} ${200 + w} ${y}`} stroke={INK} strokeWidth={thin ? 4 : 5} fill="none" strokeLinecap="round" />}
  </g>
);

// Frank Morris ------------------------------------------------------------------------------------------------------
export const Morris: React.FC<Base & { mood?: AMood }> = ({ mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800, step, aL, aR, hold, sit }) => {
  const SKIN = "#ecc8a2", SHADE = "#c89c76", HAIR = "#3a2a20";
  return (
    <Box height={height}>
      <InmateClothes num="1441" skin={SKIN} wave={wave} pose={{ step, aL, aR, hold, sit }} />
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={84} y={268} />
      {face("narrow", SKIN)}
      {/* hair combed straight back from a high forehead, slightly receding at the temples */}
      <path d="M 120 220 C 112 150 150 104 202 102 C 256 104 292 150 282 220 C 278 196 268 182 256 176 C 248 160 230 156 214 158 C 196 154 176 158 160 168 C 142 176 128 194 120 220 Z" fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {[160, 182, 204, 226, 246].map((x) => <path key={x} d={`M ${x} 164 Q ${x + (x - 200) * 0.08} 134 ${x + (x - 200) * 0.18} 110`} stroke="#5a4434" strokeWidth={3} fill="none" />)}
      <Brow color="#2a1e16" y={232} dx={38} w={7} tilt={mood === "stern" ? 7 : 3} len={24} arch={2} />
      <Eyes open={9 * (1 - cl(blink))} px={look * 4} iris="#3a2a1e" y={262} dx={38} rx={11} mood={mood} lid={0.25} />
      <path d="M 156 246 Q 162 240 170 244 M 230 244 Q 238 240 244 246" stroke={SHADE} strokeWidth={3} fill="none" />
      <Nose skin={SKIN} w={0.8} long={6} />
      <path d="M 166 340 Q 172 356 176 366 M 234 340 Q 228 356 224 366" stroke={SHADE} strokeWidth={3} fill="none" />
      <Lips talk={talk} mood={mood} y={362} w={16} thin />
    </Box>
  );
};

// John Anglin -------------------------------------------------------------------------------------------------------
export const JohnA: React.FC<Base & { mood?: AMood }> = ({ mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800, step, aL, aR, hold, sit }) => {
  const SKIN = "#f0cca8", SHADE = "#cca07a", HAIR = "#8a6a44";
  return (
    <Box height={height}>
      <InmateClothes num="1476" skin={SKIN} wave={wave} pose={{ step, aL, aR, hold, sit }} />
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={92} y={272} />
      {face("oval", SKIN)}
      {/* side part on his left, combed back */}
      <path d="M 112 230 C 102 156 146 106 204 104 C 262 106 302 154 290 230 C 284 198 270 180 252 172 C 230 160 196 160 168 170 L 158 150 C 140 166 122 194 112 230 Z" fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 158 150 C 190 128 240 124 280 150" stroke="#a88a62" strokeWidth={3} fill="none" />
      <path d="M 168 168 C 200 140 246 140 276 166" stroke="#6a5034" strokeWidth={3} fill="none" />
      <Brow color="#6a4e30" y={236} dx={40} w={7} tilt={mood === "stern" ? 6 : 0} len={23} arch={5} />
      <Eyes open={10 * (1 - cl(blink))} px={look * 4} iris="#4a6a8a" y={264} dx={40} rx={12} mood={mood} />
      <Nose skin={SKIN} />
      <Blush y={316} dx={58} o={0.18} />
      <Lips talk={talk} mood={mood} y={360} w={18} />
    </Box>
  );
};

// Clarence Anglin ---------------------------------------------------------------------------------------------------
export const Clarence: React.FC<Base & { mood?: AMood }> = ({ mood = "smile", blink = 0, talk = 0, look = 0, wave = 0, height = 800, step, aL, aR, hold, sit }) => {
  const SKIN = "#f0caa4", SHADE = "#cc9e78", HAIR = "#a8844e";
  return (
    <Box height={height}>
      <InmateClothes num="1485" skin={SKIN} wave={wave} pose={{ step, aL, aR, hold, sit }} />
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={98} y={274} />
      {face("full", SKIN)}
      {/* a high wavy pompadour */}
      <path d="M 108 236 C 96 160 126 90 196 80 C 262 74 306 126 296 236 C 290 200 276 180 256 172 C 226 160 180 162 150 174 C 128 186 114 206 108 236 Z" fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 130 150 C 150 110 190 96 220 100 C 200 112 196 130 214 138 C 236 120 266 120 280 140" stroke="#7a5a30" strokeWidth={4} fill="none" />
      <path d="M 140 172 C 170 150 220 146 262 160" stroke="#c4a06a" strokeWidth={3} fill="none" />
      <Brow color="#7a5a34" y={238} dx={42} w={7} tilt={-1} len={23} arch={5} />
      <Eyes open={9 * (1 - cl(blink)) * (mood === "smile" ? 0.8 : 1)} px={look * 4} iris="#4a6a7a" y={266} dx={42} rx={12} mood={mood} />
      <Nose skin={SKIN} w={1.2} />
      <Blush y={318} dx={62} o={0.24} />
      <Lips talk={talk} mood={mood} y={362} w={19} />
    </Box>
  );
};

// Al Capone ---------------------------------------------------------------------------------------------------------
export const Capone: React.FC<Base & { mood?: AMood; suit?: boolean }> = ({ mood = "stern", suit, blink = 0, talk = 0, look = 0, wave = 0, height = 800, step, aL, aR, hold, sit }) => {
  const SKIN = "#e8c09a", SHADE = "#c49470", HAIR = "#2a2220";
  return (
    <Box height={height}>
      {suit ? (
        <g>
          <Legs color="#3a3a44" shoe="#2a1a10" step={step} sit={sit} />
          <path d={torsoPath(false, true)} fill="#3e3e4a" stroke={INK} strokeWidth={LINE} />
          {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${108 + i * 20} 420 V 690`} stroke="#6a6a7a" strokeWidth={1.5} opacity={0.6} />)}
          <path d="M 166 398 L 200 470 L 234 398" fill="#f4f0e4" stroke={INK} strokeWidth={3} />
          <path d="M 194 420 L 206 420 L 212 520 L 200 540 L 188 520 Z" fill="#7a1a2a" stroke={INK} strokeWidth={2.5} />
          <path d="M 160 398 L 140 470 L 196 560 M 240 398 L 260 470 L 204 560" fill="none" stroke={INK} strokeWidth={4} />
          {[[176, 590], [224, 590], [176, 640], [224, 640]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={6} fill="#2a2a30" stroke={INK} strokeWidth={2} />)}
          <path d="M 250 450 l 22 -6 l 2 12 l -20 4 Z" fill="#f4f0e4" />
          <Arms color="#3e3e4a" skin={SKIN} wave={wave} cuff="#f4f0e4" step={step} aL={aL} aR={aR} hold={hold} />
        </g>
      ) : <InmateClothes num="85" skin={SKIN} wave={wave} broad pose={{ step, aL, aR, hold, sit }} />}
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={110} y={276} />
      {face("heavy", SKIN)}
      {!suit && <path d="M 110 230 C 104 158 146 112 202 110 C 258 112 300 158 292 230 C 280 200 262 186 244 182 C 236 164 216 160 200 162 C 184 160 164 164 156 182 C 136 188 120 204 110 230 Z" fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
      {suit && (
        <g>
          <path d="M 96 214 C 96 150 146 108 202 108 C 258 108 308 150 308 214 Z" fill="#d8ccb0" stroke={INK} strokeWidth={5} />
          <rect x={98} y={190} width={208} height={26} fill="#3a2a20" />
          <path d="M 60 222 Q 200 196 344 222 Q 350 236 330 238 Q 200 218 74 238 Q 54 236 60 222 Z" fill="#d8ccb0" stroke={INK} strokeWidth={5} />
          <path d="M 170 116 Q 200 136 232 116" stroke="#b8ac90" strokeWidth={4} fill="none" />
        </g>
      )}
      <Brow color="#2a2220" y={240} dx={46} w={9} tilt={mood === "stern" ? 6 : 1} len={26} arch={3} />
      <Eyes open={9 * (1 - cl(blink))} px={look * 4} iris="#2a1e16" y={268} dx={46} rx={12} mood={mood} bags />
      <Nose skin={SKIN} w={1.6} />
      {/* the scars on his left cheek (viewer's right) */}
      <path d="M 250 300 L 276 336 M 260 292 L 282 318 M 244 322 L 262 352" stroke="#b07a62" strokeWidth={4} strokeLinecap="round" />
      <Blush y={322} dx={68} o={0.25} />
      <Lips talk={talk} mood={mood} y={372} w={22} />
      <path d="M 150 402 Q 200 428 250 402" stroke={SHADE} strokeWidth={4} fill="none" opacity={0.7} />
    </Box>
  );
};

// an Alcatraz correctional officer ----------------------------------------------------------------------------------
export const Guard: React.FC<Base & { seed?: number; mood?: AMood; club?: boolean; torch?: boolean }> = ({ seed = 0, mood = "stern", club, torch, blink = 0, talk = 0, look = 0, wave = 0, height = 800, step, aL, aR, hold, sit }) => {
  const SKIN = ["#ecc8a2", "#f0d0ae", "#e2b892"][seed % 3], SHADE = "#c49a74", NAVY = "#1e2a44";
  return (
    <Box height={height}>
      <Legs color={NAVY} shoe="#0e0e0e" step={step} sit={sit} />
      <path d={torsoPath(false, seed % 2 === 1)} fill={NAVY} stroke={INK} strokeWidth={LINE} />
      <path d="M 168 398 L 200 440 L 232 398" fill="#e8ecf0" stroke={INK} strokeWidth={3} />
      <path d="M 194 414 L 206 414 L 210 500 L 200 516 L 190 500 Z" fill="#111" />
      <path d="M 160 398 L 146 456 L 200 520 L 254 456 L 240 398" fill="none" stroke={INK} strokeWidth={4} />
      {[548, 600, 652].map((y) => <circle key={y} cx={200} cy={y} r={6} fill="#c9a040" stroke={INK} strokeWidth={2} />)}
      {/* the badge and the name tag */}
      <path d="M 250 460 l 10 -10 l 10 10 l -2 18 l -8 6 l -8 -6 Z" fill="#c9a040" stroke={INK} strokeWidth={2} />
      <rect x={132} y={470} width={44} height={12} rx={2} fill="#e8e4dc" stroke={INK} strokeWidth={2} />
      <path d="M 116 690 H 284" stroke="#111" strokeWidth={14} /><rect x={188} y={682} width={24} height={18} fill="#c9a040" stroke={INK} strokeWidth={2} />
      {/* the key ring */}
      <g transform="translate(262 704)"><circle r={14} fill="none" stroke="#a8a8a8" strokeWidth={4} />{[-1, 0, 1].map((k) => <path key={k} d={`M ${k * 8} 12 v 26 h 6 M ${k * 8} 30 h 5`} stroke="#c9a040" strokeWidth={4} />)}</g>
      <Arms color={NAVY} skin={SKIN} wave={wave} step={step} aL={aL} aR={aR} hold={hold} />
      {club && <path d="M 92 618 L 70 720" stroke="#3a2a1a" strokeWidth={14} strokeLinecap="round" />}
      {torch && <g transform="translate(318 616) rotate(-30)"><rect x={-10} y={-56} width={22} height={66} rx={6} fill="#5a5a5a" stroke={INK} strokeWidth={3} /><path d="M -14 -56 h 30 l 6 -16 h -42 Z" fill="#a8a8a8" stroke={INK} strokeWidth={3} /></g>}
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={90} y={276} />
      {face("oval", SKIN)}
      {/* the peaked cap */}
      <path d="M 104 206 C 104 140 150 112 202 112 C 254 112 300 140 300 206 Z" fill={NAVY} stroke={INK} strokeWidth={5} />
      <rect x={106} y={190} width={190} height={22} fill="#0e1424" stroke={INK} strokeWidth={3} />
      <path d="M 108 212 Q 200 252 294 212 Q 200 232 108 212 Z" fill="#0a0a0a" stroke={INK} strokeWidth={3} />
      <path d="M 200 150 l 12 10 l -4 18 h -16 l -4 -18 Z" fill="#c9a040" stroke={INK} strokeWidth={2} />
      <Brow color="#3a2a20" y={244} dx={40} w={7} tilt={mood === "stern" ? 6 : mood === "scared" ? -6 : 0} len={22} arch={3} />
      <Eyes open={10 * (1 - cl(blink))} px={look * 4} iris="#3a2a1e" y={270} dx={40} rx={12} mood={mood} />
      <Nose skin={SKIN} />
      <Lips talk={talk} mood={mood} y={360} w={18} />
    </Box>
  );
};

// an FBI agent, 1962 ------------------------------------------------------------------------------------------------
export const Agent: React.FC<Base & { seed?: number; mood?: AMood }> = ({ seed = 0, mood = "stern", blink = 0, talk = 0, look = 0, wave = 0, height = 800, step, aL, aR, hold, sit }) => {
  const SKIN = ["#efcaa4", "#e6bf98"][seed % 2], SHADE = "#c49a74", SUIT = seed % 2 ? "#4a4e56" : "#5a5a5e";
  return (
    <Box height={height}>
      <Legs color={SUIT} shoe="#141414" slim step={step} sit={sit} />
      <path d={torsoPath(true)} fill={SUIT} stroke={INK} strokeWidth={LINE} />
      <path d="M 170 398 L 200 450 L 230 398" fill="#f4f4f0" stroke={INK} strokeWidth={3} />
      <path d="M 196 416 L 204 416 L 206 520 L 200 530 L 194 520 Z" fill="#1a1a2a" />
      <path d="M 164 398 L 150 460 L 196 540 M 236 398 L 250 460 L 204 540" fill="none" stroke={INK} strokeWidth={4} />
      <Arms color={SUIT} skin={SKIN} wave={wave} slim cuff="#f4f4f0" step={step} aL={aL} aR={aR} hold={hold} />
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={88} y={276} />
      {face("narrow", SKIN)}
      <path d="M 110 210 C 112 150 150 120 200 120 C 250 120 288 150 290 210 Z" fill="#3a3a3e" stroke={INK} strokeWidth={5} />
      <rect x={112} y={194} width={176} height={16} fill="#1a1a1a" />
      <path d="M 80 214 Q 200 196 320 214 Q 322 226 306 226 Q 200 212 94 226 Q 78 226 80 214 Z" fill="#3a3a3e" stroke={INK} strokeWidth={4} />
      <Brow color="#2a1e16" y={240} dx={38} w={7} tilt={6} len={22} arch={2} />
      <Eyes open={9 * (1 - cl(blink))} px={look * 4} iris="#2a1e16" y={266} dx={38} rx={11} mood={mood} />
      <Nose skin={SKIN} w={0.8} />
      <Lips talk={talk} mood={mood} y={358} w={16} thin />
    </Box>
  );
};

// a generic Alcatraz inmate (crowds, the earlier escape attempts)
export const Inmate: React.FC<Base & { seed?: number; mood?: AMood; num?: string }> = ({ seed = 0, mood = "neutral", num, blink = 0, talk = 0, look = 0, wave = 0, height = 800, step, aL, aR, hold, sit }) => {
  const SKIN = ["#ecc8a2", "#e2b892", "#f0d0ae", "#c8946a", "#8a5a3a"][seed % 5], SHADE = "#b88a64";
  const HAIR = ["#2a1e16", "#5a3a22", "#8a6a44", "#1a1a1a", "#3a2a20"][(seed * 3) % 5];
  const k = (["oval", "full", "narrow", "heavy"] as const)[seed % 4];
  return (
    <Box height={height}>
      <InmateClothes num={num ?? String(1100 + ((seed * 137) % 800))} skin={SKIN} wave={wave} broad={k === "heavy"} pose={{ step, aL, aR, hold, sit }} />
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={k === "heavy" ? 108 : 92} y={274} />
      {face(k, SKIN)}
      {seed % 3 === 2
        ? <path d="M 118 206 C 120 148 156 116 202 116 C 248 116 284 148 286 206 C 270 180 240 170 202 170 C 164 170 134 180 118 206 Z" fill={HAIR} stroke={INK} strokeWidth={5} />
        : <path d="M 112 228 C 104 156 148 108 204 106 C 260 108 302 156 292 228 C 282 196 264 180 244 174 C 222 162 184 162 160 172 C 136 182 120 202 112 228 Z" fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
      <Brow color={HAIR} y={238} dx={40} w={7} tilt={mood === "stern" ? 6 : mood === "scared" ? -6 : 1} len={23} arch={4} />
      <Eyes open={9 * (1 - cl(blink))} px={look * 4} iris="#3a2a1e" y={266} dx={40} rx={12} mood={mood} />
      <Nose skin={SKIN} w={1 + (seed % 3) * 0.2} />
      <Lips talk={talk} mood={mood} y={362} w={18} />
    </Box>
  );
};
// rig point → scene point for a rig placed with At (feet at x,y, height h)
export const rp = (x: number, y: number, h: number, px: number, py: number, flip?: boolean): [number, number] => [x + (flip ? -1 : 1) * (px - 200) * h / 800, y + (py - 772) * h / 800];
// where a hand is (rig units) for an outward raise a (degrees): left or right arm
export const handRig = (side: "L" | "R", a: number): [number, number] => {
  const [sx, hx] = side === "L" ? [104, 88] : [296, 280];
  const r = ((side === "L" ? a : -a) * Math.PI) / 180, dx = hx - sx, dy = 148;
  return [sx + dx * Math.cos(r) - dy * Math.sin(r), 470 + dx * Math.sin(r) + dy * Math.cos(r)];
};
