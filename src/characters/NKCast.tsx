import React from "react";
import { Arms, Blush, Brow, Eyes, Legs, Mouth, torsoPath } from "./SyriaCast";
import { Box, Ears, Neck } from "./BagramCast";

// Cast for «زندگی توی کره شمالی» (V28). Same 400x800 box as the other rigs (feet at y≈766); all take
// blink/talk/look/wave/height.
//   KimIlSung   — the founder, as on the statues and portraits: a round full face, hair combed straight back
//                 (black when young, grey when old), a dark Mao (Juche) suit closed at the neck; old: the lump on the
//                 back of his neck is left out, a gentle smile.
//   KimJongIl   — the son: a high wavy bouffant, big square tinted glasses, the khaki zip-up jumpsuit.
//   KimJongUn   — the grandson: a chubby round face, a high-and-tight haircut (shaved sides, black top swept back),
//                 a black Mao suit.
//   Jang        — Jang Song-thaek, the uncle: grey hair combed back, a long square face, a dark Mao suit.
//   JongNam     — Kim Jong-nam, the half-brother: plump round face, small glasses, a light shirt.
//   Citizen     — a Pyongyang citizen with the red leader badge on the chest; seed → face/colour; woman: short permed
//                 hair, a chima-jeogori or a blouse; worker: blue overalls; farmer: straw hat and rolled sleeves.
//   KSoldier    — Korean People's Army: olive uniform, the huge round peaked cap with the red band and star; female:
//                 a smaller cap and a skirt; rifle optional (held across the chest).
//   Inspector   — a neighbourhood-unit / Party inspector: a dark jacket, a red armband, a notebook or a torch.
//   Pioneer     — a schoolchild with the red Korean Children's Union neckerchief.

const INK = "#1d1512";
const LINE = 6;
type Base = { blink?: number; talk?: number; look?: number; wave?: number; height?: number };
export type NKMood = "neutral" | "smile" | "stern" | "scared";
const cl = (v: number) => Math.min(1, Math.max(0, v));

// the red leader badge (two small faces on a red flag), worn on the left breast
export const Badge: React.FC<{ x?: number; y?: number; s?: number }> = ({ x = 236, y = 454, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -15 -10 H 15 L 13 10 H -13 Z" fill="#d42a2a" stroke={INK} strokeWidth={2.5} />
    <circle cx={-6} cy={0} r={4.5} fill="#f0d0a8" /><circle cx={6} cy={0} r={4.5} fill="#f0d0a8" />
    <path d="M -15 -10 H 15" stroke="#f4d060" strokeWidth={2} />
  </g>
);

// a Mao (Juche) jacket: closed stand collar, five buttons, four pockets
const MaoSuit: React.FC<{ c: string; shade?: string; slim?: boolean; broad?: boolean; badge?: boolean; zip?: boolean }> = ({ c, shade = "#00000033", slim, broad, badge = true, zip }) => (
  <g>
    <path d={torsoPath(slim, broad)} fill={c} stroke={INK} strokeWidth={LINE} />
    <path d="M 166 396 C 180 412 220 412 234 396 L 236 418 C 220 428 180 428 164 418 Z" fill={c} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    {zip ? <path d="M 200 422 V 690" stroke={INK} strokeWidth={4} /> : <path d="M 200 422 V 690" stroke={shade} strokeWidth={4} />}
    {!zip && [450, 500, 550, 600, 650].map((y) => <circle key={y} cx={200} cy={y} r={5.5} fill={shade} stroke={INK} strokeWidth={2} />)}
    {[[150, 456], [250, 456], [148, 580], [252, 580]].map(([x, y], i) => <g key={i}><rect x={x - 28} y={y} width={56} height={i < 2 ? 44 : 60} rx={4} fill="none" stroke={shade} strokeWidth={3} /><path d={`M ${x - 30} ${y} h 60 l -4 14 h -52 Z`} fill={c} stroke={INK} strokeWidth={2.5} /></g>)}
    {badge && <Badge />}
  </g>
);

const Glasses: React.FC<{ y: number; dx: number; w?: number; h?: number; tint?: string; frame?: string }> = ({ y, dx, w = 46, h = 36, tint = "#6a6a5a", frame = "#2a2a26" }) => (
  <g>
    {[-1, 1].map((sd) => <rect key={sd} x={200 + sd * dx - w / 2} y={y - h / 2} width={w} height={h} rx={8} fill={tint} opacity={0.35} stroke={frame} strokeWidth={5} />)}
    <path d={`M ${200 - dx + w / 2} ${y - 4} Q 200 ${y - 10} ${200 + dx - w / 2} ${y - 4}`} stroke={frame} strokeWidth={4} fill="none" />
  </g>
);

const RoundFace: React.FC<{ skin: string; chub?: number }> = ({ skin, chub = 0 }) => (
  <path d={`M 200 128 C ${262 + chub} 128 ${292 + chub} 176 ${292 + chub} 240 C ${292 + chub} 310 ${280 + chub} 356 ${256 + chub * 0.6} 386 C 240 406 222 416 200 416 C 178 416 160 406 ${144 - chub * 0.6} 386 C ${120 - chub} 356 ${108 - chub} 310 ${108 - chub} 240 C ${108 - chub} 176 ${138 - chub} 128 200 128 Z`} fill={skin} stroke={INK} strokeWidth={LINE} />
);
const Nose: React.FC<{ skin: string; w?: number }> = ({ skin, w = 1 }) => (
  <path d={`M 196 270 C 196 292 ${188 - 6 * w} 306 ${182 - 6 * w} 316 C ${188 - 4 * w} 328 ${212 + 4 * w} 328 ${218 + 6 * w} 316 C ${212 + 6 * w} 306 204 292 204 270`} fill={skin} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
);

// Kim Il-sung -------------------------------------------------------------------------------------------------------
export const KimIlSung: React.FC<Base & { mood?: NKMood; old?: boolean; statue?: boolean }> = ({ mood = "smile", old = true, statue, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const BR = "#c8a040";
  const SKIN = statue ? BR : "#efc9a2", SHADE = statue ? "#a88030" : "#cc9e78", HAIR = statue ? "#b8902e" : old ? "#9a9a94" : "#1c1a1a";
  const SUIT = statue ? "#c09838" : "#2a2c30";
  const open = 10 * (1 - cl(blink)) * (mood === "smile" ? 0.75 : 1);
  return (
    <Box height={height}>
      <Legs color={statue ? "#b08a30" : "#24262a"} shoe={statue ? "#a08028" : "#121212"} />
      {statue ? (
        // the long open greatcoat of the Mansudae statue
        <path d="M 200 396 C 300 396 316 470 314 560 L 332 740 L 68 740 L 86 560 C 84 470 100 396 200 396 Z" fill={SUIT} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      ) : <MaoSuit c={SUIT} broad badge={false} />}
      <Arms color={SUIT} skin={SKIN} wave={wave} />
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={98} y={272} />
      <RoundFace skin={SKIN} chub={10} />
      {!statue && <Blush y={316} dx={62} o={0.28} />}
      {/* hair combed straight back from a high forehead */}
      <path d="M 104 236 C 96 160 140 112 200 110 C 262 112 306 160 296 236 C 288 200 276 180 262 170 C 232 156 168 156 138 170 C 124 180 112 200 104 236 Z" fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {[150, 176, 200, 224, 250].map((x) => <path key={x} d={`M ${x} 164 Q ${x + (x - 200) * 0.1} 136 ${x + (x - 200) * 0.2} 118`} stroke={statue ? "#8a6a20" : old ? "#7a7a74" : "#3a3636"} strokeWidth={3} fill="none" />)}
      <Brow color={statue ? "#8a6a20" : old ? "#6a6a66" : "#1a1818"} y={234} dx={44} w={8} tilt={mood === "stern" ? 5 : -2} len={26} arch={5} />
      <Eyes open={open} px={look * 4} iris={statue ? "#8a6a20" : "#2a1e16"} y={262} dx={44} rx={14} mood={mood} bags={old} />
      <Nose skin={SKIN} w={1.4} />
      {talk > 0.05 ? <Mouth m={cl(talk)} y={364} w={22} mood={mood} /> : (
        <path d={mood === "smile" ? "M 168 360 Q 200 382 232 360" : "M 174 364 Q 200 368 226 364"} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
      )}
      {old && !statue && <path d="M 150 384 Q 200 408 250 384" stroke={SHADE} strokeWidth={4} fill="none" opacity={0.7} />}
    </Box>
  );
};

// Kim Jong-il -------------------------------------------------------------------------------------------------------
export const KimJongIl: React.FC<Base & { mood?: NKMood }> = ({ mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#eccaa4", SHADE = "#c89e78", HAIR = "#2a2624", SUIT = "#8a8468";
  const open = 9 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#7a7458" shoe="#1a1a1a" />
      <MaoSuit c={SUIT} shade="#5a5640" zip />
      <path d="M 166 396 L 150 440 L 200 424 L 250 440 L 234 396" fill={SUIT} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <Arms color={SUIT} skin={SKIN} wave={wave} />
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={94} y={278} />
      <RoundFace skin={SKIN} chub={4} />
      <Blush y={318} dx={60} o={0.22} />
      {/* the high wavy bouffant */}
      <path d="M 108 250 C 92 180 104 96 150 70 C 180 50 230 48 262 68 C 304 96 312 180 292 250 C 286 214 270 196 250 188 C 220 178 176 180 150 190 C 128 200 114 222 108 250 Z" fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${130 + i * 32} ${180 - i * 2} C ${120 + i * 32} ${140 - i * 4} ${150 + i * 32} ${110} ${140 + i * 30} 80`} stroke="#4a4440" strokeWidth={3.5} fill="none" />)}
      <Brow color="#2a2624" y={232} dx={44} w={8} tilt={mood === "stern" ? 6 : 1} len={24} arch={4} />
      <Eyes open={open} px={look * 4} iris="#2a1e16" y={264} dx={44} rx={13} mood={mood} />
      <Glasses y={264} dx={44} w={60} h={46} tint="#7a6a4a" frame="#3a342a" />
      <Nose skin={SKIN} w={1.2} />
      {talk > 0.05 ? <Mouth m={cl(talk)} y={366} w={20} mood={mood} /> : <path d={mood === "smile" ? "M 172 362 Q 200 378 228 362" : "M 176 366 Q 200 362 224 366"} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />}
    </Box>
  );
};

// Kim Jong-un -------------------------------------------------------------------------------------------------------
export const KimJongUn: React.FC<Base & { mood?: NKMood; clap?: number }> = ({ mood = "neutral", clap = 0, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#f2d0ae", SHADE = "#d0a682", HAIR = "#121010", SUIT = "#1c1c20";
  const open = 9 * (1 - cl(blink)) * (mood === "smile" ? 0.7 : 1);
  return (
    <Box height={height}>
      <Legs color="#1a1a1e" />
      <MaoSuit c={SUIT} shade="#3a3a40" broad badge={false} />
      {clap > 0 ? (
        <g>
          <path d={`M 104 470 Q 120 560 ${186 - clap * 6} 540`} stroke={SUIT} strokeWidth={26} fill="none" strokeLinecap="round" />
          <path d={`M 296 470 Q 280 560 ${214 + clap * 6} 540`} stroke={SUIT} strokeWidth={26} fill="none" strokeLinecap="round" />
          <circle cx={190 - clap * 6} cy={534} r={14} fill={SKIN} stroke={INK} strokeWidth={4} /><circle cx={210 + clap * 6} cy={534} r={14} fill={SKIN} stroke={INK} strokeWidth={4} />
        </g>
      ) : <Arms color={SUIT} skin={SKIN} wave={wave} />}
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={104} y={280} />
      <RoundFace skin={SKIN} chub={18} />
      <Blush y={322} dx={68} o={0.3} />
      {/* high-and-tight: shaved sides, a black top swept back */}
      <path d="M 96 250 C 92 200 104 160 120 146 L 128 236 Z M 304 250 C 308 200 296 160 280 146 L 272 236 Z" fill="#6a625c" opacity={0.55} />
      <path d="M 118 200 C 112 130 150 96 202 94 C 254 96 292 130 284 200 C 270 176 246 162 216 160 C 182 160 150 168 132 184 Z" fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 140 172 C 170 140 230 136 270 160" stroke="#3a3434" strokeWidth={3} fill="none" />
      <Brow color="#1a1616" y={236} dx={46} w={7} tilt={mood === "stern" ? 6 : 0} len={22} arch={3} />
      <Eyes open={open} px={look * 4} iris="#1a1210" y={266} dx={46} rx={12} mood={mood} />
      <Nose skin={SKIN} w={1.6} />
      {talk > 0.05 ? <Mouth m={cl(talk)} y={370} w={20} mood={mood} /> : <path d={mood === "smile" ? "M 174 366 Q 200 382 226 366" : "M 178 370 Q 200 366 222 370"} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />}
      <path d="M 156 394 Q 200 414 244 394" stroke={SHADE} strokeWidth={4} fill="none" opacity={0.7} />
    </Box>
  );
};

// Jang Song-thaek ---------------------------------------------------------------------------------------------------
export const Jang: React.FC<Base & { mood?: NKMood }> = ({ mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#e8c4a0", SHADE = "#c49a76";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#2a2c30" />
      <MaoSuit c="#2e3034" />
      <Arms color="#2e3034" skin={SKIN} wave={wave} />
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={90} y={272} />
      <path d="M 200 124 C 262 124 286 170 286 236 C 286 306 276 352 258 384 C 240 408 222 418 200 418 C 178 418 160 408 142 384 C 124 352 114 306 114 236 C 114 170 138 124 200 124 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 112 228 C 104 156 146 110 200 108 C 256 110 298 156 288 228 C 278 196 262 178 240 172 C 210 164 180 166 158 172 C 136 180 120 200 112 228 Z" fill="#b8b8b2" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <Brow color="#5a5a56" y={236} dx={40} w={7} tilt={mood === "stern" ? 6 : 2} len={24} arch={4} />
      <Eyes open={open} px={look * 4} iris="#2a1e16" y={264} dx={40} rx={13} mood={mood} bags />
      <Nose skin={SKIN} />
      <path d="M 150 318 Q 160 340 168 350 M 250 318 Q 240 340 232 350" stroke={SHADE} strokeWidth={3} fill="none" />
      {talk > 0.05 ? <Mouth m={cl(talk)} y={366} w={18} mood={mood} /> : <path d="M 178 366 Q 200 362 222 366" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />}
    </Box>
  );
};

// Kim Jong-nam ------------------------------------------------------------------------------------------------------
export const JongNam: React.FC<Base & { mood?: NKMood }> = ({ mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#eccaa6", SHADE = "#c8a07a";
  const open = 9 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#4a4a52" shoe="#3a2a1a" />
      <path d={torsoPath(false, true)} fill="#9ab4cc" stroke={INK} strokeWidth={LINE} />
      <path d="M 170 402 L 200 440 L 230 402" fill="#9ab4cc" stroke={INK} strokeWidth={4} />
      <Arms color="#9ab4cc" skin={SKIN} wave={wave} />
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={102} y={276} />
      <RoundFace skin={SKIN} chub={16} />
      <Blush y={318} dx={64} o={0.25} />
      <path d="M 108 230 C 100 156 146 112 202 110 C 258 112 302 156 292 230 C 280 196 258 178 230 172 C 196 166 160 172 140 184 C 124 194 114 208 108 230 Z" fill="#1e1a18" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <Brow color="#1e1a18" y={238} dx={44} w={7} tilt={1} len={22} arch={4} />
      <Eyes open={open} px={look * 4} iris="#2a1e16" y={266} dx={44} rx={12} mood={mood} />
      <Glasses y={266} dx={44} w={52} h={34} tint="#d8e0e8" frame="#5a5a5a" />
      <Nose skin={SKIN} w={1.4} />
      {talk > 0.05 ? <Mouth m={cl(talk)} y={368} w={18} mood={mood} /> : <path d="M 178 368 Q 200 372 222 368" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />}
      <path d="M 154 392 Q 200 412 246 392" stroke={SHADE} strokeWidth={4} fill="none" opacity={0.7} />
    </Box>
  );
};

// a Pyongyang citizen -----------------------------------------------------------------------------------------------
export const Citizen: React.FC<Base & { seed?: number; woman?: boolean; worker?: boolean; farmer?: boolean; mood?: NKMood; bow?: number; badge?: boolean }> = ({ seed = 0, woman, worker, farmer, mood = "neutral", bow = 0, badge = true, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKINS = ["#efcaa4", "#e6bf98", "#f2d2b0", "#dcb48c"];
  const SKIN = SKINS[seed % 4], SHADE = "#c49a74";
  const MEN = ["#3a4a5a", "#4a4a44", "#2e3a4e", "#5a5448"], WOM = ["#c84a5a", "#3a6a9a", "#e8e0d0", "#7a4a8a"];
  const coat = worker ? "#3a5a8a" : farmer ? "#8a7a5a" : woman ? WOM[seed % 4] : MEN[seed % 4];
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <g transform={`rotate(${bow * 28} 200 700)`}>
        {woman ? (
          <g>
            <path d="M 176 700 L 172 760 M 224 700 L 228 760" stroke={SKIN} strokeWidth={18} strokeLinecap="round" />
            <g fill="#2a1a14" stroke={INK} strokeWidth={2}><ellipse cx={168} cy={764} rx={18} ry={8} /><ellipse cx={232} cy={764} rx={18} ry={8} /></g>
            {/* chima-jeogori: a short jacket with a long bow, a full skirt from under the arms */}
            <path d="M 136 470 C 120 560 96 650 84 716 L 316 716 C 304 650 280 560 264 470 Z" fill={seed % 2 ? "#2a3a6a" : coat} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
            <path d="M 200 398 C 272 398 290 430 290 478 L 110 478 C 110 430 128 398 200 398 Z" fill={seed % 2 ? coat : "#f4f0e4"} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
            <path d="M 170 402 L 200 450 L 230 402" fill="none" stroke={INK} strokeWidth={3} />
            <path d="M 200 450 C 190 470 186 520 192 560 M 200 450 C 214 474 218 520 210 556" stroke="#c42a3a" strokeWidth={9} fill="none" strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <Legs color={worker ? "#34507a" : farmer ? "#6a5a3a" : "#2a2c30"} shoe={farmer ? "#5a4a2a" : "#121212"} slim />
            <MaoSuit c={coat} slim badge={false} zip={worker} />
            {farmer && <path d="M 112 470 L 120 520 M 288 470 L 280 520" stroke={SKIN} strokeWidth={8} />}
          </g>
        )}
        {badge && <Badge x={woman ? 240 : 236} y={woman ? 438 : 454} />}
        <Arms color={woman ? (seed % 2 ? coat : "#f4f0e4") : coat} skin={SKIN} wave={wave} slim />
        <Neck shade={SHADE} />
        <Ears skin={SKIN} dx={92} y={274} />
        <path d="M 200 128 C 258 128 284 172 284 236 C 284 304 274 350 256 380 C 240 404 222 414 200 414 C 178 414 160 404 144 380 C 126 350 116 304 116 236 C 116 172 142 128 200 128 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
        <Blush y={312} dx={58} o={0.26} />
        {woman ? (
          <path d="M 104 290 C 80 190 126 100 200 98 C 274 100 320 190 296 290 C 300 250 290 214 268 198 C 230 184 170 184 132 198 C 110 214 100 250 104 290 Z" fill="#1e1a18" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        ) : farmer ? (
          <g><path d="M 120 210 C 120 140 160 110 200 110 C 240 110 280 140 280 210 Z" fill="#e0c47a" stroke={INK} strokeWidth={4} /><ellipse cx={200} cy={212} rx={140} ry={26} fill="#e8cc84" stroke={INK} strokeWidth={4} /></g>
        ) : (
          <path d="M 112 230 C 104 156 146 112 200 110 C 254 112 296 156 288 230 C 276 200 256 184 230 178 C 196 172 162 176 142 186 C 126 196 116 210 112 230 Z" fill="#1a1716" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        )}
        {woman && [[118, 270], [282, 270], [126, 236], [274, 236]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={12} fill="#2a2420" />)}
        <Brow color="#1a1716" y={238} dx={40} w={6} tilt={mood === "scared" ? -6 : mood === "stern" ? 5 : 0} len={22} arch={woman ? 8 : 4} />
        <Eyes open={open} px={look * 4} iris="#2a1e16" y={264} dx={40} rx={12} mood={mood} />
        <Nose skin={SKIN} w={0.8} />
        <Mouth m={cl(talk)} y={358} w={18} mood={mood} lip={woman ? "#b04a50" : "#b46a5a"} />
        {talk <= 0.05 && <path d={mood === "smile" ? "M 178 354 Q 200 368 222 354" : mood === "scared" ? "M 184 362 Q 200 352 216 362" : "M 182 358 Q 200 360 218 358"} stroke={INK} strokeWidth={4.5} fill="none" strokeLinecap="round" />}
      </g>
    </Box>
  );
};

// Korean People's Army soldier --------------------------------------------------------------------------------------
export const KSoldier: React.FC<Base & { seed?: number; female?: boolean; rifle?: boolean; mood?: NKMood; salute?: number }> = ({ seed = 0, female, rifle, mood = "stern", salute = 0, blink = 0, talk = 0, look = 0, height = 800 }) => {
  const SKIN = ["#efcaa4", "#e6bf98", "#f2d2b0"][seed % 3], SHADE = "#c49a74", OL = "#55603a", OD = "#3e4628";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      {female ? (
        <g>
          <path d="M 178 690 L 176 740 M 222 690 L 224 740" stroke={SKIN} strokeWidth={18} strokeLinecap="round" />
          <g fill="#1a1a1a" stroke={INK} strokeWidth={2}><rect x={160} y={730} width={34} height={36} rx={6} /><rect x={206} y={730} width={34} height={36} rx={6} /></g>
          <path d="M 132 600 L 120 700 L 280 700 L 268 600 Z" fill={OL} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
        </g>
      ) : <g><Legs color={OL} shoe="#1a1a1a" slim /><path d="M 152 690 L 150 740 L 186 740 L 186 690 M 214 690 L 214 740 L 250 740 L 248 690" fill="#1a1a1a" /></g>}
      <path d={torsoPath(true)} fill={OL} stroke={INK} strokeWidth={LINE} />
      <path d="M 166 396 L 152 448 L 200 430 L 248 448 L 234 396" fill={OL} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 116 690 H 284" stroke="#3a2a1a" strokeWidth={14} /><rect x={188} y={680} width={24} height={20} fill="#c9a040" stroke={INK} strokeWidth={2} />
      {[[110, 410], [290, 410]].map(([x, y], i) => <rect key={i} x={x - 22} y={y - 8} width={44} height={16} rx={4} fill="#c42a2a" stroke={INK} strokeWidth={2} transform={`rotate(${i ? 12 : -12} ${x} ${y})`} />)}
      <Badge x={236} y={470} />
      {rifle ? (
        <g>
          {/* a Type 58 rifle held diagonally across the chest */}
          <g transform="rotate(-38 200 540)"><rect x={60} y={530} width={300} height={18} rx={5} fill="#2a2a2a" stroke={INK} strokeWidth={3} /><path d="M 60 530 L 20 524 L 20 560 L 60 548 Z" fill="#6a4020" stroke={INK} strokeWidth={3} /><path d="M 170 548 q 6 40 26 44 l 6 -40 Z" fill="#2a2a2a" /><path d="M 230 530 l 60 0 l -10 -10 h -40 Z" fill="#6a4020" /></g>
          <path d="M 112 470 Q 120 560 150 600" stroke={OL} strokeWidth={23} fill="none" strokeLinecap="round" /><circle cx={154} cy={604} r={13} fill={SKIN} stroke={INK} strokeWidth={4} />
          <path d="M 288 470 Q 290 470 268 466" stroke={OL} strokeWidth={23} fill="none" strokeLinecap="round" /><circle cx={262} cy={470} r={13} fill={SKIN} stroke={INK} strokeWidth={4} />
        </g>
      ) : salute > 0 ? (
        <g>
          <path d="M 112 470 Q 88 540 96 612" stroke={OL} strokeWidth={23} fill="none" strokeLinecap="round" /><circle cx={96} cy={618} r={13} fill={SKIN} stroke={INK} strokeWidth={4} />
          <path d={`M 288 470 Q ${300 - salute * 10} ${470 - salute * 80} ${270 - salute * 20} ${600 - salute * 380}`} stroke={OL} strokeWidth={23} fill="none" strokeLinecap="round" />
          <circle cx={270 - salute * 20} cy={604 - salute * 380} r={13} fill={SKIN} stroke={INK} strokeWidth={4} />
        </g>
      ) : <Arms color={OL} skin={SKIN} wave={0} slim />}
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={92} y={276} />
      <path d="M 200 128 C 258 128 284 172 284 236 C 284 304 274 350 256 380 C 240 404 222 414 200 414 C 178 414 160 404 144 380 C 126 350 116 304 116 236 C 116 172 142 128 200 128 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {female && <path d="M 116 240 C 108 290 118 330 130 340 L 132 240 Z M 284 240 C 292 290 282 330 270 340 L 268 240 Z" fill="#1a1716" />}
      {/* the cap: huge round crown for men, smaller for women; red band, red star badge */}
      {female ? (
        <g><path d="M 128 210 C 128 150 168 132 200 132 C 232 132 272 150 272 210 Z" fill={OL} stroke={INK} strokeWidth={5} /><rect x={126} y={196} width={148} height={20} fill="#c42a2a" stroke={INK} strokeWidth={3} /><path d="M 130 216 Q 200 246 270 216 Z" fill="#1a1a1a" stroke={INK} strokeWidth={3} /></g>
      ) : (
        <g>
          <path d="M 70 176 C 70 110 140 86 200 86 C 260 86 330 110 330 176 C 330 196 290 208 200 208 C 110 208 70 196 70 176 Z" fill={OL} stroke={INK} strokeWidth={5} />
          <path d="M 116 196 Q 200 214 284 196 L 284 222 Q 200 238 116 222 Z" fill="#c42a2a" stroke={INK} strokeWidth={3} />
          <path d="M 112 222 Q 200 268 288 222 Q 200 244 112 222 Z" fill="#141414" stroke={INK} strokeWidth={3} />
          <path d="M 120 196 Q 200 176 280 196" stroke={OD} strokeWidth={3} fill="none" />
        </g>
      )}
      <path d="M 200 184 l 5 12 h 13 l -10 8 l 4 13 l -12 -8 l -12 8 l 4 -13 l -10 -8 h 13 Z" fill="#e83a2a" stroke="#c9a040" strokeWidth={2} transform={female ? "translate(0 8) scale(1)" : ""} />
      <Brow color="#1a1716" y={252} dx={40} w={7} tilt={mood === "stern" ? 6 : 0} len={22} arch={3} />
      <Eyes open={open} px={look * 4} iris="#2a1e16" y={276} dx={40} rx={12} mood={mood} />
      <Nose skin={SKIN} w={0.8} />
      <Mouth m={cl(talk)} y={362} w={18} mood={mood} />
      {talk <= 0.05 && <path d="M 182 362 Q 200 358 218 362" stroke={INK} strokeWidth={4.5} fill="none" strokeLinecap="round" />}
    </Box>
  );
};

// a neighbourhood / Party inspector ---------------------------------------------------------------------------------
export const Inspector: React.FC<Base & { seed?: number; torch?: boolean; mood?: NKMood }> = ({ seed = 0, torch, mood = "stern", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = ["#e6bf98", "#efcaa4"][seed % 2], SHADE = "#c49a74", JK = seed % 2 ? "#2a2a30" : "#3a3a2e";
  const open = 9 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#22242a" slim />
      <MaoSuit c={JK} slim />
      <path d="M 92 500 L 132 500 L 132 540 L 92 540 Z" fill="#c42a2a" stroke={INK} strokeWidth={3} transform="rotate(8 112 520)" />
      <Arms color={JK} skin={SKIN} wave={wave} slim />
      {torch && <g transform="translate(316 618) rotate(-30)"><rect x={-10} y={-50} width={22} height={60} rx={6} fill="#4a4a4a" stroke={INK} strokeWidth={3} /><path d="M -14 -50 h 30 l 6 -16 h -42 Z" fill="#8a8a8a" stroke={INK} strokeWidth={3} /></g>}
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={88} y={274} />
      <path d="M 200 130 C 254 130 280 174 280 238 C 280 306 270 352 252 382 C 236 404 220 414 200 414 C 180 414 164 404 148 382 C 130 352 120 306 120 238 C 120 174 146 130 200 130 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* a flat cap */}
      <path d="M 110 206 C 110 140 160 116 206 116 C 256 116 296 146 292 206 Z" fill="#3a3a3e" stroke={INK} strokeWidth={5} />
      <path d="M 108 204 Q 200 226 300 200 Q 330 210 320 222 Q 200 238 108 220 Z" fill="#2a2a2e" stroke={INK} strokeWidth={4} />
      <Brow color="#1a1716" y={240} dx={38} w={7} tilt={6} len={22} arch={2} />
      <Eyes open={open} px={look * 4} iris="#2a1e16" y={266} dx={38} rx={11} mood={mood} />
      <Nose skin={SKIN} w={0.8} />
      <Mouth m={cl(talk)} y={360} w={16} mood={mood} />
      {talk <= 0.05 && <path d="M 184 362 Q 200 356 216 362" stroke={INK} strokeWidth={4.5} fill="none" strokeLinecap="round" />}
    </Box>
  );
};

// a schoolchild in the red neckerchief ------------------------------------------------------------------------------
export const Pioneer: React.FC<Base & { seed?: number; girl?: boolean; mood?: NKMood }> = ({ seed = 0, girl, mood = "smile", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = ["#f2d2b0", "#efcaa4"][seed % 2], SHADE = "#d0a682";
  const open = 11 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color={girl ? SKIN : "#2a3a5a"} shoe="#1a1a1a" slim />
      {girl && <path d="M 130 600 L 116 690 L 284 690 L 270 600 Z" fill="#2a3a6a" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />}
      <path d={torsoPath(true)} fill="#f4f4f0" stroke={INK} strokeWidth={LINE} />
      <path d="M 160 400 L 200 470 L 240 400 L 226 396 L 200 440 L 174 396 Z" fill="#d42a2a" stroke={INK} strokeWidth={3} />
      <path d="M 200 440 L 186 520 L 200 500 L 214 520 Z" fill="#d42a2a" stroke={INK} strokeWidth={3} />
      <Badge x={240} y={470} s={0.8} />
      <Arms color="#f4f4f0" skin={SKIN} wave={wave} slim />
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={94} y={280} />
      <path d="M 200 140 C 262 140 290 186 290 250 C 290 318 278 360 258 388 C 240 410 222 418 200 418 C 178 418 160 410 142 388 C 122 360 110 318 110 250 C 110 186 138 140 200 140 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <Blush y={322} dx={58} o={0.35} />
      {girl ? <path d="M 100 300 C 80 190 126 112 200 110 C 274 112 320 190 300 300 C 296 250 282 216 262 202 C 228 196 172 196 138 202 C 118 216 104 250 100 300 Z" fill="#1e1a18" stroke={INK} strokeWidth={5} />
        : <path d="M 108 236 C 100 160 146 122 200 120 C 254 122 300 160 292 236 C 280 206 258 190 230 186 C 196 180 162 184 142 194 C 124 204 114 218 108 236 Z" fill="#1a1716" stroke={INK} strokeWidth={5} />}
      <Brow color="#1a1716" y={250} dx={40} w={6} tilt={0} len={20} arch={6} />
      <Eyes open={open} px={look * 4} iris="#2a1e16" y={280} dx={40} rx={13} mood={mood} />
      <Nose skin={SKIN} w={0.6} />
      <Mouth m={cl(talk)} y={362} w={16} mood={mood} />
      {talk <= 0.05 && <path d={mood === "smile" ? "M 180 358 Q 200 372 220 358" : "M 184 362 Q 200 364 216 362"} stroke={INK} strokeWidth={4.5} fill="none" strokeLinecap="round" />}
    </Box>
  );
};
