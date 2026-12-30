import React from "react";
import { Almond, Arms, Blush, Legs, Mouth, Suit, torsoPath } from "./SyriaCast";

// Cast for the Putin video. Same 400x800 box as the other rigs (feet at y≈766); all take blink/talk/look/wave/height.
//   PutinV      — Vladimir Putin, drawn from his photos: pale skin, wide cheekbones tapering to a small pointed chin,
//                 small deep-set light-blue eyes with heavy lids, thin lips, ears set back.
//                 variant "kid" (Leningrad, 1960s: thick light-brown hair with a fringe, navy school jacket and the red
//                 Pioneer neckerchief), "kgb" (Dresden, 1980s: thin light-brown hair combed to the side, brown-grey suit),
//                 "today" (thin grey-blond hair, deep receded temples, lines, dark suit, burgundy tie),
//                 "judo" (white judogi with a black belt, bare feet).
//   Lenin       — bald dome with reddish-brown hair at the sides, pointed reddish goatee and moustache, narrow slanting
//                 eyes, high cheekbones, three-piece dark suit with a polka-dot tie; cap = the worker's cap.
//   Stalin      — thick dark-grey hair brushed straight back, heavy drooping moustache, low brows, a pocked face,
//                 the pale-grey marshal's tunic buttoned to the neck with the gold Hero star; pipe.
//   Chef        — Spiridon Putin, the grandfather who cooked for Lenin and Stalin: older, white moustache, chef's
//                 double-breasted whites and a tall toque.
//   Yeltsin     — Boris Yeltsin: a big shock of silver-white hair swept up and back, a wide heavy face, small eyes,
//                 a broad nose, heavy jowls; big frame, grey suit.
//   Kim         — Kim Jong-un: the sides shaved very short, a block of black hair swept back on top, a round full face
//                 with a double chin, small eyes, black Mao suit buttoned to the neck; stout.
//   Pope        — Pope Francis: white zucchetto on white hair, round kind face, white cassock with the white sash, the
//                 plain silver pectoral cross.
//   Queen       — Queen Elizabeth II: short curled white hair, a pastel coat with a matching hat, three strands of
//                 pearls, a brooch, the black handbag on her arm.
//   Pezeshkian  — Masoud Pezeshkian: bald crown with short grey hair at the sides, a short full grey beard, deep lines,
//                 white band-collar shirt (no tie) under a dark suit.

const INK = "#1d1512";
const LINE = 6;
type Base = { blink?: number; talk?: number; look?: number; wave?: number; height?: number };
type Mood = "neutral" | "smile" | "stern" | "scared";
const cl = (v: number) => Math.min(1, Math.max(0, v));

const Box: React.FC<{ height: number; children: React.ReactNode }> = ({ height, children }) => (
  <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>{children}</svg>
);
const Neck: React.FC<{ skin: string; y0?: number }> = ({ skin, y0 = 352 }) => (
  <path d={`M 170 ${y0} L 170 406 L 230 406 L 230 ${y0} Z`} fill={skin} stroke={INK} strokeWidth={4} />
);
const Ears: React.FC<{ skin: string; y?: number; x0?: number; x1?: number; big?: number }> = ({ skin, y = 236, x0 = 112, x1 = 288, big = 1 }) => (
  <g>
    {[x0, x1].map((x, i) => {
      const f = i ? 1 : -1;
      return (
        <g key={x}>
          <path d={`M ${x} ${y} C ${x + f * 22 * big} ${y - 18} ${x + f * 28 * big} ${y + 36} ${x + f * 8} ${y + 60} C ${x + f * 2} ${y + 62} ${x} ${y + 56} ${x} ${y + 50} Z`} fill={skin} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d={`M ${x + f * 7} ${y + 10} C ${x + f * 18 * big} ${y + 12} ${x + f * 17 * big} ${y + 38} ${x + f * 7} ${y + 48}`} fill="none" stroke={INK} strokeWidth={2.5} opacity={0.5} />
        </g>
      );
    })}
  </g>
);
const Grad: React.FC<{ id: string; skin: string; shade: string }> = ({ id, skin, shade }) => (
  <defs>
    <radialGradient id={id} cx="0.5" cy="0.45" r="0.62"><stop offset="0.5" stopColor={skin} /><stop offset="1" stopColor={shade} /></radialGradient>
  </defs>
);
const Nose: React.FC<{ skin: string; y0?: number; y1?: number; w?: number }> = ({ y0 = 250, y1 = 304, w = 16 }) => (
  <g fill="none" stroke={INK} strokeLinecap="round" strokeLinejoin="round">
    {/* one soft bridge line, the tip and the nostril wings, no hard V */}
    <path d={`M 192 ${y0 + 4} C 190 ${y0 + 22} 186 ${y1 - 16} ${200 - w * 0.55} ${y1 - 4}`} strokeWidth={3.2} opacity={0.55} />
    <path d={`M ${200 - w} ${y1 - 2} C ${200 - w - 4} ${y1 + 8} ${200 - w * 0.5} ${y1 + 12} ${200 - w * 0.3} ${y1 + 7} C ${200 - w * 0.1} ${y1 + 12} ${200 + w * 0.1} ${y1 + 12} ${200 + w * 0.3} ${y1 + 7} C ${200 + w * 0.5} ${y1 + 12} ${200 + w + 4} ${y1 + 8} ${200 + w} ${y1 - 2}`} strokeWidth={3.6} />
  </g>
);
const ROUND = "M 200 122 C 268 122 300 170 300 238 C 300 318 262 394 200 398 C 138 394 100 318 100 238 C 100 170 132 122 200 122 Z";

// Vladimir Putin -----------------------------------------------------------------------------------------------
export const PutinV: React.FC<Base & { variant?: "kid" | "kgb" | "today" | "judo"; mood?: Mood; young?: boolean }> = ({ variant = "today", mood = "neutral", young, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const kid = variant === "kid" || !!young, kgb = variant === "kgb", judo = variant === "judo";
  const SKIN = "#f0caa9", SHADE = "#d6a886";
  const open = 1 - cl(blink);
  const smirk = mood === "smile" ? 1 : 0.35;
  const age = kid ? 0 : kgb ? 0.4 : 1; // lines and hair loss come with the years
  const id = `pv-${variant}${young ? "y" : ""}`;
  const face = kid
    ? "M 200 118 C 262 118 294 160 294 220 C 294 290 270 360 200 390 C 130 360 106 290 106 220 C 106 160 138 118 200 118 Z"
    : "M 200 112 C 258 112 290 152 292 210 C 294 250 292 282 284 306 C 272 344 244 388 200 396 C 156 388 128 344 116 306 C 108 282 106 250 108 210 C 110 152 142 112 200 112 Z";
  return (
    <Box height={height}>
      {judo ? (
        <g>
          {/* white judogi trousers, bare feet */}
          <path d="M 172 650 L 166 756 M 228 650 L 234 756" stroke="#f6f4ee" strokeWidth={30} strokeLinecap="round" />
          <path d="M 172 650 L 166 756 M 228 650 L 234 756" stroke={INK} strokeWidth={2} opacity={0.3} />
          <g fill={SKIN} stroke={INK} strokeWidth={2.5}><ellipse cx={158} cy={766} rx={22} ry={9} /><ellipse cx={242} cy={766} rx={22} ry={9} /></g>
          <path d={torsoPath(false, true)} fill="#f6f4ee" stroke={INK} strokeWidth={LINE} />
          {/* crossed lapels, the thick collar of the jacket */}
          <path d="M 164 404 L 232 600 M 236 404 L 186 520" stroke="#e2ddd0" strokeWidth={22} />
          <path d="M 164 404 L 232 600 M 236 404 L 186 520" stroke={INK} strokeWidth={3} opacity={0.5} />
          <path d="M 176 406 L 200 470 L 224 406 Z" fill={SKIN} stroke={INK} strokeWidth={3} />
          {/* the black belt with its knot */}
          <rect x={92} y={584} width={216} height={26} rx={6} fill="#151515" stroke={INK} strokeWidth={3} />
          <path d="M 192 596 L 172 650 M 208 596 L 226 648" stroke="#151515" strokeWidth={16} strokeLinecap="round" />
          <rect x={186} y={586} width={28} height={22} rx={4} fill="#262626" stroke={INK} strokeWidth={2} />
          <Arms color="#f6f4ee" skin={SKIN} wave={wave} />
        </g>
      ) : variant === "kid" ? (
        <g>
          <Legs color="#2a3a6a" />
          <Suit jacket="#2a3a6a" lapel="#24335e" tie="#d32f2f" tieless />
          {/* the red Pioneer neckerchief: knot at the throat, two tails */}
          <path d="M 170 402 Q 200 420 230 402 L 222 420 Q 200 432 178 420 Z" fill="#d32f2f" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <path d="M 194 424 L 180 480 L 194 476 L 200 430 Z M 206 424 L 222 478 L 208 476 L 200 430 Z" fill="#d32f2f" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <circle cx={200} cy={424} r={7} fill="#c22626" stroke={INK} strokeWidth={2.5} />
          <Arms color="#2a3a6a" skin={SKIN} wave={wave} cuff="#f4f4f0" />
        </g>
      ) : (
        <g>
          <Legs color={kgb ? "#4a463e" : "#1e2230"} />
          <Suit jacket={kgb ? "#5a5448" : "#22283a"} lapel={kgb ? "#4e483e" : "#1c2132"} tie={kgb ? "#33405e" : "#7a1f2e"} broad />
          <Arms color={kgb ? "#5a5448" : "#22283a"} skin={SKIN} wave={wave} cuff="#f4f4f0" />
        </g>
      )}
      <Neck skin={SHADE} />
      {!judo && !kid && <path d="M 164 392 L 200 414 L 236 392 L 238 406 L 200 424 L 162 406 Z" fill="#f4f4f0" stroke={INK} strokeWidth={3} strokeLinejoin="round" />}
      <Grad id={id} skin={SKIN} shade={SHADE} />
      <Ears skin={SKIN} />
      <path d={face} fill={`url(#${id})`} stroke={INK} strokeWidth={LINE} />
      {/* hair */}
      {kid ? (
        <g>
          <path d="M 106 222 C 96 150 136 104 200 104 C 268 104 306 150 294 222 C 290 196 282 178 270 166 C 240 176 200 180 150 172 C 132 180 116 196 106 222 Z" fill="#a8885e" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          {/* the straight fringe combed to one side */}
          <path d="M 128 186 C 150 150 210 140 280 172 C 240 168 200 176 160 196 C 150 196 138 194 128 186 Z" fill="#b89a6e" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <path d="M 150 150 Q 200 136 256 150 M 160 166 Q 210 152 266 168" stroke="#8a6c46" strokeWidth={2.5} fill="none" />
        </g>
      ) : kgb ? (
        <g>
          <path d="M 110 212 C 104 150 140 110 200 110 C 260 110 296 150 290 212 C 286 186 280 168 270 158 C 250 150 230 150 214 154 C 190 148 162 150 146 158 C 130 168 118 186 110 212 Z" fill="#b39a74" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
          {/* combed to the side from a low parting */}
          <path d="M 140 162 C 170 134 236 130 284 176 C 250 158 214 156 176 166 C 160 168 148 168 140 162 Z" fill="#c2a882" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
          <path d="M 152 140 Q 210 124 262 142 M 160 154 Q 214 140 270 158" stroke="#93795a" strokeWidth={2.4} fill="none" />
        </g>
      ) : (
        <g>
          <path d="M 111 214 C 106 152 142 114 200 114 C 258 114 294 152 289 214 C 287 188 283 170 275 160 C 267 148 256 144 246 146 C 232 140 214 140 200 146 C 184 140 166 142 152 150 C 138 158 120 180 111 214 Z" fill="#c4b496" opacity={0.78} />
          <path d="M 289 214 C 287 188 283 170 275 160 C 267 148 256 144 246 146 C 232 140 214 140 200 146 C 184 140 166 142 152 150 C 138 158 120 180 111 214" stroke="#a89878" strokeWidth={2.5} fill="none" />
          <path d="M 150 134 Q 196 118 262 132 M 146 148 Q 190 128 250 138 M 140 162 Q 170 146 214 144" stroke="#e2d6bc" strokeWidth={2.5} fill="none" />
          <path d="M 112 210 C 110 192 114 178 122 168 M 288 210 C 290 192 286 178 278 168" stroke="#b3aa98" strokeWidth={7} strokeLinecap="round" fill="none" />
        </g>
      )}
      {age > 0.5 && <path d="M 160 176 Q 200 170 240 176 M 168 192 Q 200 188 232 192" stroke={SHADE} strokeWidth={2.2} fill="none" opacity={0.7} />}
      {/* faint thin brows */}
      <g stroke={kid ? "#9a7a52" : "#a48e70"} strokeWidth={5} strokeLinecap="round" fill="none">
        <path d={`M 136 232 Q 158 222 184 ${226 + (mood === "stern" ? 4 : 0)}`} />
        <path d={`M 264 232 Q 242 222 216 ${226 + (mood === "stern" ? 4 : 0)}`} />
      </g>
      <Almond x={162} y={252} w={kid ? 34 : 31} h={kid ? 12 : 9.5} droop={kid ? 2 : 5} f={-1} iris="#7fa8c2" px={look * 3} lid={kid ? 0 : 0.4} id={`${id}-el`} open={open} />
      <Almond x={238} y={252} w={kid ? 34 : 31} h={kid ? 12 : 9.5} droop={kid ? 2 : 5} f={1} iris="#7fa8c2" px={look * 3} lid={kid ? 0 : 0.4} id={`${id}-er`} open={open} />
      {age > 0.2 && <path d="M 148 264 Q 162 272 178 264 M 252 264 Q 238 272 222 264" stroke={INK} strokeWidth={2.2} fill="none" opacity={0.25 + age * 0.2} />}
      <Nose skin={SKIN} y1={kid ? 296 : 304} w={kid ? 13 : 16} />
      {age > 0.2 && <path d="M 180 310 Q 164 326 170 352 M 220 310 Q 236 326 230 352" stroke={SHADE} strokeWidth={3.4} fill="none" strokeLinecap="round" opacity={age} />}
      <Blush y={298} dx={56} o={kid ? 0.4 : 0.28} />
      {cl(talk) > 0.05 ? <Mouth m={cl(talk)} y={kid ? 334 : 340} w={15} /> : (
        <g>
          <path d={`M 182 ${(kid ? 336 : 342) + 2 * (1 - smirk)} Q 198 ${kid ? 342 : 346} 218 ${(kid ? 332 : 338) - smirk * 4}`} stroke={INK} strokeWidth={3.8} fill="none" strokeLinecap="round" />
          <path d={`M 188 ${kid ? 345 : 351} Q 200 ${kid ? 348 : 354} 212 ${kid ? 344 : 350}`} stroke="#c4806e" strokeWidth={3} fill="none" opacity={0.6} strokeLinecap="round" />
        </g>
      )}
    </Box>
  );
};

// Lenin --------------------------------------------------------------------------------------------------------
export const Lenin: React.FC<Base & { mood?: Mood; cap?: boolean }> = ({ mood = "neutral", cap, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#eec3a0", SHADE = "#d1a07c", HAIR = "#8a4a2a";
  const open = 1 - cl(blink);
  return (
    <Box height={height}>
      <Legs color="#2a2a2e" />
      <path d={torsoPath()} fill="#2c2c32" stroke={INK} strokeWidth={LINE} />
      {/* waistcoat and the polka-dot tie */}
      <path d="M 170 402 L 200 520 L 230 402 Z" fill="#f2efe6" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 158 404 L 200 560 L 242 404 L 236 560 L 164 560 Z" fill="#3a3a42" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M 192 412 L 208 412 L 212 490 L 200 504 L 188 490 Z" fill="#1d2a4e" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      {[[196, 432], [204, 452], [196, 472], [204, 490]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3} fill="#f4f0e0" />)}
      <path d="M 164 402 L 146 470 L 178 460 L 200 528 Z" fill="#26262c" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 236 402 L 254 470 L 222 460 L 200 528 Z" fill="#26262c" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {[530, 554].map((y) => <circle key={y} cx={200} cy={y} r={4} fill="#111" />)}
      <Arms color="#2c2c32" skin={SKIN} wave={wave} cuff="#f2efe6" />
      <Neck skin={SHADE} />
      <path d="M 166 394 L 200 412 L 234 394 L 236 406 L 200 422 L 164 406 Z" fill="#f2efe6" stroke={INK} strokeWidth={3} />
      <Grad id="lenin-f" skin={SKIN} shade={SHADE} />
      <Ears skin={SKIN} y={238} />
      {/* high cheekbones, a big bald dome */}
      <path d="M 200 100 C 262 100 294 146 294 206 C 294 262 290 300 272 334 C 254 366 230 386 200 390 C 170 386 146 366 128 334 C 110 300 106 262 106 206 C 106 146 138 100 200 100 Z" fill="url(#lenin-f)" stroke={INK} strokeWidth={LINE} />
      <ellipse cx={176} cy={140} rx={40} ry={18} fill="#fff" opacity={0.25} />
      {cap ? (
        <g>
          <path d="M 98 196 C 96 130 150 100 210 100 C 270 100 312 136 306 190 Z" fill="#2a2a2e" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 96 194 C 150 212 250 212 306 190 L 300 206 C 250 226 150 226 102 210 Z" fill="#1a1a1e" stroke={INK} strokeWidth={4} />
          <path d="M 110 204 C 130 238 200 236 236 214" fill="#151518" stroke={INK} strokeWidth={4} />
          <circle cx={200} cy={118} r={6} fill="#1a1a1e" stroke={INK} strokeWidth={2} />
        </g>
      ) : (
        <g>
          {/* reddish hair only at the sides and the back */}
          <path d="M 106 214 C 104 190 110 172 120 162 L 128 200 C 122 210 116 220 112 236 Z M 294 214 C 296 190 290 172 280 162 L 272 200 C 278 210 284 220 288 236 Z" fill={HAIR} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        </g>
      )}
      {/* slanting brows and narrow eyes with a squint */}
      <g stroke={HAIR} strokeWidth={7} strokeLinecap="round" fill="none">
        <path d={`M 138 ${236} Q 160 ${224} 184 ${232 + (mood === "stern" ? 4 : 0)}`} />
        <path d={`M 262 ${236} Q 240 ${224} 216 ${232 + (mood === "stern" ? 4 : 0)}`} />
      </g>
      <Almond x={162} y={256} w={32} h={8} droop={-4} f={-1} iris="#6a4a32" px={look * 3} lid={0.3} id="lenin-el" open={open} />
      <Almond x={238} y={256} w={32} h={8} droop={-4} f={1} iris="#6a4a32" px={look * 3} lid={0.3} id="lenin-er" open={open} />
      <Nose skin={SKIN} y1={302} w={17} />
      <path d="M 140 286 Q 150 300 166 304 M 260 286 Q 250 300 234 304" stroke={SHADE} strokeWidth={3} fill="none" />
      {/* moustache and the pointed goatee */}
      <path d="M 158 330 C 176 312 224 312 242 330 C 230 334 214 330 200 326 C 186 330 170 334 158 330 Z" fill={HAIR} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <path d="M 166 342 C 170 372 186 400 200 418 C 214 400 230 372 234 342 C 222 352 212 356 200 356 C 188 356 178 352 166 342 Z" fill={HAIR} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M 186 360 L 200 408 L 214 360" stroke="#6a361e" strokeWidth={2} fill="none" />
      {cl(talk) > 0.05 ? <Mouth m={cl(talk) * 0.7} y={336} w={13} /> : <path d={`M 186 338 Q 200 ${mood === "smile" ? 346 : 340} 214 338`} stroke={INK} strokeWidth={3.5} fill="none" strokeLinecap="round" />}
    </Box>
  );
};

// Stalin -------------------------------------------------------------------------------------------------------
export const Stalin: React.FC<Base & { mood?: Mood; pipe?: boolean; glare?: boolean }> = ({ mood = "neutral", pipe = true, blink = 0, talk = 0, look = 0, wave = 0, height = 800, glare = false }) => {
  const SKIN = "#e4b994", SHADE = "#c49470", HAIR = "#4a4642", TUNIC = "#c8c2b0";
  const open = 1 - cl(blink);
  return (
    <Box height={height}>
      <Legs color="#3a3e48" />
      {/* the pale marshal's tunic, buttoned to the neck, breast pockets, the gold Hero star */}
      <path d={torsoPath(false, true)} fill={TUNIC} stroke={INK} strokeWidth={LINE} />
      <path d="M 200 410 V 670" stroke={INK} strokeWidth={3} opacity={0.6} />
      {[440, 490, 540, 590, 640].map((y) => <circle key={y} cx={200} cy={y} r={5} fill="#b8962a" stroke={INK} strokeWidth={2} />)}
      {[[130, 470], [226, 470]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width={44} height={46} rx={4} fill="none" stroke={INK} strokeWidth={3} opacity={0.6} /><path d={`M ${x} ${y} h 44 v 12 h -44 Z`} fill="#b8b2a0" stroke={INK} strokeWidth={2.5} /></g>)}
      <path d="M 152 446 l 6 14 l 15 0 l -12 9 l 5 15 l -14 -9 l -14 9 l 5 -15 l -12 -9 l 15 0 Z" fill="#e8c23a" stroke={INK} strokeWidth={2} />
      <rect x={146} y={436} width={22} height={8} fill="#c62828" stroke={INK} strokeWidth={1.5} />
      <Arms color={TUNIC} skin={SKIN} wave={wave} />
      {pipe && <g transform={`rotate(${wave * 150} 104 470)`}><path d="M 84 630 L 112 612" stroke="#3a2416" strokeWidth={6} strokeLinecap="round" /><path d="M 74 618 Q 72 646 88 646 Q 98 644 96 624 Z" fill="#5a3418" stroke={INK} strokeWidth={3} /></g>}
      <Neck skin={SHADE} />
      <path d="M 166 392 L 166 412 L 234 412 L 234 392 Q 200 404 166 392 Z" fill={TUNIC} stroke={INK} strokeWidth={4} />
      <Grad id="stalin-f" skin={SKIN} shade={SHADE} />
      <Ears skin={SKIN} y={236} />
      <path d="M 200 116 C 262 116 294 156 294 216 C 294 276 288 316 270 346 C 250 378 228 394 200 396 C 172 394 150 378 130 346 C 112 316 106 276 106 216 C 106 156 138 116 200 116 Z" fill="url(#stalin-f)" stroke={INK} strokeWidth={LINE} />
      {/* faint pock marks */}
      {[[150, 290], [244, 296], [160, 316], [236, 318], [174, 196], [226, 204], [138, 268]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2.6} fill={SHADE} opacity={0.7} />)}
      {/* thick hair brushed straight back */}
      <path d="M 104 220 C 92 150 132 96 204 96 C 272 96 312 146 298 220 C 292 186 282 166 268 156 C 240 146 220 150 200 152 C 176 150 156 148 136 158 C 120 170 110 190 104 220 Z" fill={HAIR} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 140 150 Q 170 116 210 110 M 168 150 Q 196 116 240 114 M 200 150 Q 226 120 268 128 M 230 152 Q 256 132 284 150" stroke="#76706a" strokeWidth={3} fill="none" />
      {/* low heavy brows */}
      {glare ? (
        <g>
          <Almond x={161} y={256} w={42} h={19} droop={5} f={-1} iris="#6a3a1c" px={look * 4} lid={0.22} id="stalin-gl" open={open} />
          <Almond x={239} y={256} w={42} h={19} droop={5} f={1} iris="#6a3a1c" px={look * 4} lid={0.22} id="stalin-gr" open={open} />
          <path d="M 128 224 Q 158 220 190 243 L 184 254 Q 156 236 130 238 Z M 272 224 Q 242 220 210 243 L 216 254 Q 244 236 270 238 Z" fill={HAIR} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <path d="M 195 232 L 193 214 M 205 232 L 207 214 M 142 276 Q 160 284 178 276 M 222 276 Q 240 284 258 276" stroke={SHADE} strokeWidth={4} fill="none" strokeLinecap="round" />
        </g>
      ) : (<><g stroke={HAIR} strokeWidth={9} strokeLinecap="round" fill="none">
        <path d={`M 134 ${238} Q 158 ${228} 184 ${236 + (mood === "stern" ? 4 : 0)}`} />
        <path d={`M 266 ${238} Q 242 ${228} 216 ${236 + (mood === "stern" ? 4 : 0)}`} />
      </g>
      <Almond x={162} y={258} w={30} h={8.5} droop={3} f={-1} iris="#6a4a2a" px={look * 3} lid={0.5} id="stalin-el" open={open} />
      <Almond x={238} y={258} w={30} h={8.5} droop={3} f={1} iris="#6a4a2a" px={look * 3} lid={0.5} id="stalin-er" open={open} /></>)}
      <Nose skin={SKIN} y0={252} y1={310} w={19} />
      {/* the heavy drooping moustache */}
      <path d="M 148 344 C 160 318 186 316 200 324 C 214 316 240 318 252 344 C 244 350 232 346 222 340 C 214 344 206 344 200 340 C 194 344 186 344 178 340 C 168 346 156 350 148 344 Z" fill={HAIR} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M 170 330 l 6 10 M 186 326 l 4 12 M 214 326 l -4 12 M 230 330 l -6 10" stroke="#6e6862" strokeWidth={2} />
      {cl(talk) > 0.05 ? <Mouth m={cl(talk) * 0.6} y={352} w={12} /> : <path d={`M 186 356 Q 200 ${mood === "smile" ? 362 : 358} 214 356`} stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />}
      <path d="M 186 380 Q 200 386 214 380" stroke={INK} strokeWidth={2} fill="none" opacity={0.35} />
    </Box>
  );
};

// Spiridon Putin, the cook -------------------------------------------------------------------------------------
export const Chef: React.FC<Base & { mood?: Mood }> = ({ mood = "smile", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#ecc29e", SHADE = "#cc9c78";
  const open = 1 - cl(blink);
  return (
    <Box height={height}>
      <Legs color="#3a3a3e" />
      <path d={torsoPath(false, true)} fill="#f8f6f0" stroke={INK} strokeWidth={LINE} />
      {/* double-breasted chef's jacket and a long apron */}
      <path d="M 150 410 L 250 410 L 250 470 Q 200 480 150 470 Z" fill="#efece4" stroke={INK} strokeWidth={3} opacity={0.8} />
      {[[176, 470], [224, 470], [176, 520], [224, 520], [176, 570], [224, 570]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={6} fill="#e8e2d2" stroke={INK} strokeWidth={2.5} />)}
      <path d="M 130 590 L 270 590 L 282 700 L 118 700 Z" fill="#f2f0ea" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 120 590 H 280" stroke={INK} strokeWidth={3} />
      <Arms color="#f8f6f0" skin={SKIN} wave={wave} />
      <Neck skin={SHADE} />
      <path d="M 164 396 L 164 414 L 236 414 L 236 396 Q 200 408 164 396 Z" fill="#f8f6f0" stroke={INK} strokeWidth={4} />
      <Grad id="chef-f" skin={SKIN} shade={SHADE} />
      <Ears skin={SKIN} />
      <path d="M 200 120 C 262 120 292 160 292 220 C 292 280 284 320 268 348 C 248 380 226 394 200 396 C 174 394 152 380 132 348 C 116 320 108 280 108 220 C 108 160 138 120 200 120 Z" fill="url(#chef-f)" stroke={INK} strokeWidth={LINE} />
      {/* tall pleated toque */}
      <path d="M 118 178 C 96 140 112 70 160 60 C 176 20 226 20 240 60 C 290 66 306 140 282 178 Z" fill="#fbfaf6" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 116 166 Q 200 186 284 166 L 284 196 Q 200 214 116 196 Z" fill="#f2f0ea" stroke={INK} strokeWidth={4} />
      <path d="M 160 66 L 162 166 M 200 50 L 200 170 M 240 66 L 238 166" stroke={INK} strokeWidth={2} opacity={0.3} />
      <path d="M 112 216 C 110 206 112 198 118 196 M 288 216 C 290 206 288 198 282 196" stroke="#d8d4cc" strokeWidth={10} strokeLinecap="round" />
      <g stroke="#d8d4cc" strokeWidth={8} strokeLinecap="round" fill="none"><path d="M 138 234 Q 160 226 182 232" /><path d="M 262 234 Q 240 226 218 232" /></g>
      <Almond x={162} y={254} w={30} h={8.5} droop={4} f={-1} iris="#5a7088" px={look * 3} lid={0.4} id="chef-el" open={open} />
      <Almond x={238} y={254} w={30} h={8.5} droop={4} f={1} iris="#5a7088" px={look * 3} lid={0.4} id="chef-er" open={open} />
      <path d="M 148 268 Q 162 276 178 268 M 252 268 Q 238 276 222 268 M 160 200 Q 200 194 240 200" stroke={SHADE} strokeWidth={2.4} fill="none" />
      <Nose skin={SKIN} y1={306} w={18} />
      <Blush y={300} dx={58} o={0.35} />
      {/* white walrus moustache */}
      <path d="M 150 336 C 164 312 190 314 200 322 C 210 314 236 312 250 336 C 236 346 218 340 200 334 C 182 340 164 346 150 336 Z" fill="#f2f0ea" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      {cl(talk) > 0.05 ? <Mouth m={cl(talk) * 0.6} y={348} w={12} /> : <path d={`M 184 352 Q 200 ${mood === "smile" ? 362 : 354} 216 352`} stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />}
    </Box>
  );
};

// Boris Yeltsin ------------------------------------------------------------------------------------------------
export const Yeltsin: React.FC<Base & { mood?: Mood }> = ({ mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#eebc9c", SHADE = "#cf987a";
  const open = 1 - cl(blink);
  return (
    <Box height={height}>
      <Legs color="#3e4048" />
      <Suit jacket="#585c66" lapel="#4c5058" tie="#2a3a6a" broad />
      <Arms color="#585c66" skin={SKIN} wave={wave} cuff="#f4f4f0" />
      <Neck skin={SHADE} y0={362} />
      <path d="M 164 392 L 200 414 L 236 392 L 238 406 L 200 424 L 162 406 Z" fill="#f4f4f0" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <Grad id="yel-f" skin={SKIN} shade={SHADE} />
      <Ears skin={SKIN} y={244} x0={104} x1={296} />
      {/* wide, heavy face with jowls */}
      <path d="M 200 124 C 266 124 298 166 300 226 C 302 282 302 326 284 358 C 264 392 232 402 200 402 C 168 402 136 392 116 358 C 98 326 98 282 100 226 C 102 166 134 124 200 124 Z" fill="url(#yel-f)" stroke={INK} strokeWidth={LINE} />
      <path d="M 124 330 Q 138 370 172 384 M 276 330 Q 262 370 228 384" stroke={SHADE} strokeWidth={3.5} fill="none" />
      {/* the big silver-white shock of hair swept up and back */}
      <path d="M 100 222 C 84 160 110 86 196 78 C 286 72 320 140 300 222 C 296 196 288 178 274 168 C 262 150 236 148 214 152 C 186 146 160 152 142 164 C 120 176 106 196 100 222 Z" fill="#eceae6" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
      <path d="M 130 160 Q 150 104 214 94 M 160 156 Q 188 108 252 108 M 200 150 Q 236 116 284 140 M 122 186 Q 128 150 160 124" stroke="#bcbab6" strokeWidth={3} fill="none" />
      <g stroke="#9a948c" strokeWidth={7} strokeLinecap="round" fill="none"><path d={`M 136 236 Q 160 228 184 ${236 + (mood === "stern" ? 4 : 0)}`} /><path d={`M 264 236 Q 240 228 216 ${236 + (mood === "stern" ? 4 : 0)}`} /></g>
      <Almond x={162} y={258} w={26} h={7.5} droop={4} f={-1} iris="#6a7c90" px={look * 3} lid={0.6} id="yel-el" open={open} />
      <Almond x={238} y={258} w={26} h={7.5} droop={4} f={1} iris="#6a7c90" px={look * 3} lid={0.6} id="yel-er" open={open} />
      <path d="M 146 272 Q 162 282 178 272 M 254 272 Q 238 282 222 272 M 158 196 Q 200 188 242 196" stroke={SHADE} strokeWidth={2.6} fill="none" />
      <Nose skin={SKIN} y0={254} y1={314} w={22} />
      <path d="M 176 318 Q 160 336 166 362 M 224 318 Q 240 336 234 362" stroke={SHADE} strokeWidth={3.4} fill="none" />
      <Blush y={310} dx={62} o={0.38} />
      {cl(talk) > 0.05 ? <Mouth m={cl(talk)} y={354} w={18} /> : mood === "smile"
        ? <Mouth m={0} y={354} w={20} mood="smile" />
        : <path d="M 178 356 Q 200 352 222 356" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />}
    </Box>
  );
};

// Kim Jong-un --------------------------------------------------------------------------------------------------
export const Kim: React.FC<Base & { mood?: Mood }> = ({ mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#f0c9a2", SHADE = "#d4a47e";
  const open = 1 - cl(blink);
  return (
    <Box height={height}>
      <Legs color="#18181c" />
      {/* black Mao suit, buttoned to the neck, no tie */}
      <path d="M 200 392 C 318 392 338 482 330 570 C 324 646 276 682 200 682 C 124 682 76 646 70 570 C 62 482 82 392 200 392 Z" fill="#1c1c22" stroke={INK} strokeWidth={LINE} />
      <path d="M 200 410 V 676" stroke="#3a3a44" strokeWidth={3} />
      {[440, 490, 540, 590, 640].map((y) => <circle key={y} cx={208} cy={y} r={5} fill="#3a3a44" stroke={INK} strokeWidth={1.5} />)}
      {[[118, 470], [238, 470]].map(([x, y], i) => <path key={i} d={`M ${x} ${y} h 44 v 10 h -44 Z`} fill="#26262e" stroke="#3a3a44" strokeWidth={2} />)}
      <Arms color="#1c1c22" skin={SKIN} wave={wave} />
      <path d="M 160 360 L 160 404 L 240 404 L 240 360 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      <path d="M 156 386 L 156 412 L 244 412 L 244 386 Q 200 400 156 386 Z" fill="#1c1c22" stroke={INK} strokeWidth={4} />
      <Grad id="kim-f" skin={SKIN} shade={SHADE} />
      <Ears skin={SKIN} y={250} x0={100} x1={300} />
      {/* round full face, double chin */}
      <path d="M 200 128 C 270 128 304 176 304 244 C 304 316 280 372 236 392 C 220 398 180 398 164 392 C 120 372 96 316 96 244 C 96 176 130 128 200 128 Z" fill="url(#kim-f)" stroke={INK} strokeWidth={LINE} />
      <path d="M 158 380 Q 200 404 242 380" stroke={SHADE} strokeWidth={3} fill="none" />
      {/* shaved sides; the block of black hair on top swept back */}
      <path d="M 98 238 C 94 204 100 180 112 166 L 132 170 C 120 190 116 212 118 238 Z M 302 238 C 306 204 300 180 288 166 L 268 170 C 280 190 284 212 282 238 Z" fill="#5a524a" opacity={0.45} />
      <path d="M 112 172 C 106 118 144 82 200 80 C 258 78 298 116 288 172 C 270 160 250 158 230 162 C 210 158 186 158 168 162 C 150 158 128 160 112 172 Z" fill="#111114" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 130 150 Q 170 104 240 100 M 150 162 Q 190 120 270 124 M 200 166 Q 240 140 288 150" stroke="#3a3a44" strokeWidth={3} fill="none" />
      <g stroke="#2a2420" strokeWidth={7} strokeLinecap="round" fill="none"><path d={`M 134 230 Q 158 224 184 ${230 + (mood === "stern" ? 5 : 0)}`} /><path d={`M 266 230 Q 242 224 216 ${230 + (mood === "stern" ? 5 : 0)}`} /></g>
      <Almond x={162} y={254} w={28} h={6.5} droop={-1} f={-1} iris="#3a2a20" px={look * 3} lid={0.2} id="kim-el" open={open} />
      <Almond x={238} y={254} w={28} h={6.5} droop={-1} f={1} iris="#3a2a20" px={look * 3} lid={0.2} id="kim-er" open={open} />
      <path d="M 148 268 Q 162 276 178 268 M 252 268 Q 238 276 222 268" stroke={SHADE} strokeWidth={2.4} fill="none" />
      <Nose skin={SKIN} y0={256} y1={302} w={18} />
      <Blush y={306} dx={66} o={0.35} />
      {cl(talk) > 0.05 ? <Mouth m={cl(talk)} y={340} w={16} /> : mood === "smile"
        ? <Mouth m={0} y={338} w={20} mood="smile" />
        : <path d="M 180 340 Q 200 344 220 340" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />}
    </Box>
  );
};

// Pope Francis -------------------------------------------------------------------------------------------------
export const Pope: React.FC<Base & { mood?: Mood }> = ({ mood = "smile", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#eec4a0", SHADE = "#cf9e7c";
  const open = 1 - cl(blink);
  return (
    <Box height={height}>
      {/* white cassock down to the shoes */}
      <path d="M 200 396 C 300 396 318 482 314 566 L 330 760 L 70 760 L 86 566 C 82 482 100 396 200 396 Z" fill="#fbfaf6" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <g fill="#2a1a14" stroke={INK} strokeWidth={2}><ellipse cx={160} cy={766} rx={22} ry={9} /><ellipse cx={240} cy={766} rx={22} ry={9} /></g>
      <path d="M 200 412 V 750" stroke={INK} strokeWidth={2.5} opacity={0.3} />
      {[440, 480, 520, 560, 600, 640, 680, 720].map((y) => <circle key={y} cx={200} cy={y} r={3.5} fill="#e8e4d8" stroke={INK} strokeWidth={1.5} />)}
      {/* the short shoulder cape and the white sash */}
      <path d="M 104 470 C 104 420 140 396 200 396 C 260 396 296 420 296 470 C 260 486 140 486 104 470 Z" fill="#fbfaf6" stroke={INK} strokeWidth={4} />
      <rect x={90} y={590} width={220} height={26} rx={6} fill="#f2efe4" stroke={INK} strokeWidth={3} />
      <path d="M 250 612 L 262 700 L 240 700 Z" fill="#f2efe4" stroke={INK} strokeWidth={3} />
      {/* the plain silver cross on its chain */}
      <path d="M 170 420 Q 200 470 230 420" stroke="#a8a8a8" strokeWidth={3} fill="none" />
      <path d="M 200 470 V 530 M 180 488 H 220" stroke="#b8b8bc" strokeWidth={9} strokeLinecap="round" />
      <path d="M 200 470 V 530 M 180 488 H 220" stroke={INK} strokeWidth={1.5} fill="none" opacity={0.6} />
      <Arms color="#fbfaf6" skin={SKIN} wave={wave} />
      <Neck skin={SHADE} y0={362} />
      <path d="M 166 392 L 166 410 L 234 410 L 234 392 Q 200 402 166 392 Z" fill="#fbfaf6" stroke={INK} strokeWidth={4} />
      <Grad id="pope-f" skin={SKIN} shade={SHADE} />
      <Ears skin={SKIN} y={244} x0={104} x1={296} />
      <path d={ROUND} fill="url(#pope-f)" stroke={INK} strokeWidth={LINE} />
      {/* white hair at the sides; the zucchetto */}
      <path d="M 102 236 C 100 200 108 178 120 166 L 130 220 Z M 298 236 C 300 200 292 178 280 166 L 270 220 Z" fill="#f2f0ec" stroke={INK} strokeWidth={3} />
      <path d="M 132 156 C 150 112 250 112 268 156 C 240 146 160 146 132 156 Z" fill="#fdfdfb" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 200 120 V 128" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <g stroke="#d8d4cc" strokeWidth={7} strokeLinecap="round" fill="none"><path d="M 138 232 Q 160 224 184 230" /><path d="M 262 232 Q 240 224 216 230" /></g>
      <Almond x={162} y={254} w={28} h={8} droop={6} f={-1} iris="#4a3a2a" px={look * 3} lid={0.3} id="pope-el" open={open} />
      <Almond x={238} y={254} w={28} h={8} droop={6} f={1} iris="#4a3a2a" px={look * 3} lid={0.3} id="pope-er" open={open} />
      <path d="M 146 268 Q 162 278 178 268 M 254 268 Q 238 278 222 268 M 164 190 Q 200 184 236 190" stroke={SHADE} strokeWidth={2.4} fill="none" />
      <Nose skin={SKIN} y1={306} w={18} />
      <path d="M 176 312 Q 160 330 168 352 M 224 312 Q 240 330 232 352" stroke={SHADE} strokeWidth={3} fill="none" />
      <Blush y={304} dx={60} o={0.35} />
      {cl(talk) > 0.05 ? <Mouth m={cl(talk)} y={344} w={16} /> : <Mouth m={0} y={344} w={18} mood={mood} />}
    </Box>
  );
};

// Queen Elizabeth II -------------------------------------------------------------------------------------------
export const Queen: React.FC<Base & { mood?: Mood; coat?: string }> = ({ mood = "smile", coat = "#8fb6d8", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#f2cfb4", SHADE = "#d8ac90";
  const open = 1 - cl(blink);
  const dark = "#6a92b8";
  return (
    <Box height={height}>
      <g stroke="#f0d8c8" strokeWidth={18} strokeLinecap="round"><path d="M 176 680 L 172 756 M 224 680 L 228 756" /></g>
      <g fill="#1a1a1e" stroke={INK} strokeWidth={2}><ellipse cx={168} cy={764} rx={20} ry={9} /><ellipse cx={232} cy={764} rx={20} ry={9} /></g>
      {/* the pastel coat to the knee */}
      <path d="M 200 398 C 286 398 304 480 300 566 L 308 690 L 92 690 L 100 566 C 96 480 114 398 200 398 Z" fill={coat} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 200 420 V 690" stroke={dark} strokeWidth={3} />
      {[470, 540, 610].map((y) => <circle key={y} cx={210} cy={y} r={7} fill={dark} stroke={INK} strokeWidth={2} />)}
      <path d="M 168 400 L 200 440 L 232 400" fill="none" stroke={dark} strokeWidth={5} />
      {/* three strands of pearls and a brooch */}
      {[0, 1, 2].map((k) => <path key={k} d={`M ${170 - k * 4} ${404 + k * 6} Q 200 ${428 + k * 10} ${230 + k * 4} ${404 + k * 6}`} stroke="#fbf8f0" strokeWidth={6} strokeDasharray="0.1 9" strokeLinecap="round" fill="none" />)}
      <circle cx={146} cy={474} r={12} fill="#e8e0f0" stroke={INK} strokeWidth={2.5} />
      <circle cx={146} cy={474} r={5} fill="#7a9ad8" />
      <Arms color={coat} skin={SKIN} wave={wave} />
      {/* the black handbag over the right arm */}
      <path d="M 300 600 Q 312 570 324 600" stroke="#111" strokeWidth={4} fill="none" />
      <rect x={292} y={600} width={44} height={34} rx={6} fill="#151518" stroke={INK} strokeWidth={3} />
      <Neck skin={SHADE} y0={362} />
      <Grad id="queen-f" skin={SKIN} shade={SHADE} />
      {/* short curled white hair, set close to the head */}
      <path d="M 106 282 C 92 240 96 196 118 170 L 282 170 C 304 196 308 240 294 282 Z" fill="#eeebe4" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 200 128 C 262 128 292 170 292 230 C 292 300 266 368 200 392 C 134 368 108 300 108 230 C 108 170 138 128 200 128 Z" fill="url(#queen-f)" stroke={INK} strokeWidth={LINE} />
      <path d="M 116 196 C 140 186 158 200 174 192 C 190 202 210 202 226 192 C 242 200 260 186 284 196 L 282 172 L 118 172 Z" fill="#eeebe4" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      {[[112, 200], [104, 224], [102, 250], [108, 276], [288, 200], [296, 224], [298, 250], [292, 276]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={14} fill="#f2efe8" stroke={INK} strokeWidth={3} /><path d={`M ${x - 6} ${y + 2} a 6 6 0 1 1 10 -4`} fill="none" stroke="#bdb6aa" strokeWidth={2.2} /></g>)}
      {/* the matching hat with flowers */}
      <path d="M 104 176 C 104 108 296 108 296 176 Z" fill={coat} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 86 180 Q 200 206 314 180 L 310 192 Q 200 218 90 192 Z" fill={dark} stroke={INK} strokeWidth={4} />
      {[[250, 150], [270, 162], [232, 160]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={11} fill="#f4d2e2" stroke={INK} strokeWidth={2} /><circle cx={x} cy={y} r={4} fill="#e8b84a" /></g>)}
      <g stroke="#b8a89a" strokeWidth={5} strokeLinecap="round" fill="none"><path d="M 140 232 Q 160 224 182 230" /><path d="M 260 232 Q 240 224 218 230" /></g>
      <Almond x={162} y={254} w={28} h={9} droop={4} f={-1} iris="#5a7aa8" px={look * 3} lid={0.25} id="queen-el" open={open} />
      <Almond x={238} y={254} w={28} h={9} droop={4} f={1} iris="#5a7aa8" px={look * 3} lid={0.25} id="queen-er" open={open} />
      <path d="M 148 268 Q 162 276 178 268 M 252 268 Q 238 276 222 268" stroke={SHADE} strokeWidth={2.4} fill="none" />
      <Nose skin={SKIN} y1={300} w={14} />
      <path d="M 178 308 Q 166 326 172 346 M 222 308 Q 234 326 228 346" stroke={SHADE} strokeWidth={2.6} fill="none" />
      <Blush y={300} dx={56} o={0.45} />
      {cl(talk) > 0.05 ? <Mouth m={cl(talk)} y={338} w={14} /> : <Mouth m={0} y={338} w={16} mood={mood} lip="#c4545a" />}
    </Box>
  );
};

// Masoud Pezeshkian --------------------------------------------------------------------------------------------
export const Pezeshkian: React.FC<Base & { mood?: Mood }> = ({ mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#e2b48e", SHADE = "#c2906c", GREY = "#b4b0aa";
  const open = 1 - cl(blink);
  return (
    <Box height={height}>
      <Legs color="#26282e" />
      <Suit jacket="#2e3038" lapel="#26282e" tie="#fff" tieless />
      {/* white band-collar shirt, no tie */}
      <path d="M 176 400 L 176 418 L 224 418 L 224 400 Z" fill="#f6f4ee" stroke={INK} strokeWidth={3} />
      <Arms color="#2e3038" skin={SKIN} wave={wave} cuff="#f4f4f0" />
      <Neck skin={SHADE} />
      <Grad id="pez-f" skin={SKIN} shade={SHADE} />
      <Ears skin={SKIN} y={240} />
      <path d="M 200 112 C 260 112 292 156 292 216 C 292 270 286 310 270 340 C 250 376 226 392 200 394 C 174 392 150 376 130 340 C 114 310 108 270 108 216 C 108 156 140 112 200 112 Z" fill="url(#pez-f)" stroke={INK} strokeWidth={LINE} />
      {/* short grey-white hair combed back over the whole crown; the hairline recedes only at the temples */}
      <path d="M 106 232 C 98 160 136 102 200 100 C 264 102 302 160 294 232 C 290 206 284 186 276 174 C 266 162 254 156 244 160 C 232 150 216 146 200 150 C 184 146 168 150 156 160 C 146 156 134 162 124 174 C 116 186 110 206 106 232 Z" fill="#c8c4bc" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 150 140 Q 176 116 214 112 M 172 150 Q 204 124 250 124 M 206 150 Q 240 132 276 150 M 132 170 Q 140 140 170 122" stroke="#ece9e2" strokeWidth={3} fill="none" strokeLinecap="round" />
      <path d="M 156 160 Q 176 150 200 150 Q 224 150 244 160" stroke="#9a968e" strokeWidth={2.5} fill="none" />
      <path d="M 166 182 Q 200 176 234 182" stroke={SHADE} strokeWidth={2.4} fill="none" />
      <g stroke="#8a8680" strokeWidth={7} strokeLinecap="round" fill="none"><path d={`M 136 234 Q 160 226 184 ${232 + (mood === "stern" ? 4 : 0)}`} /><path d={`M 264 234 Q 240 226 216 ${232 + (mood === "stern" ? 4 : 0)}`} /></g>
      <Almond x={162} y={256} w={28} h={8} droop={5} f={-1} iris="#4a3020" px={look * 3} lid={0.4} id="pez-el" open={open} />
      <Almond x={238} y={256} w={28} h={8} droop={5} f={1} iris="#4a3020" px={look * 3} lid={0.4} id="pez-er" open={open} />
      <path d="M 146 270 Q 162 280 178 270 M 254 270 Q 238 280 222 270" stroke={SHADE} strokeWidth={2.6} fill="none" />
      <Nose skin={SKIN} y0={254} y1={306} w={18} />
      {/* the short full grey beard and moustache */}
      <path d="M 114 288 C 116 340 150 392 200 398 C 250 392 284 340 286 288 C 276 318 262 334 244 340 C 230 326 214 322 200 324 C 186 322 170 326 156 340 C 138 334 124 318 114 288 Z" fill={GREY} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M 166 326 C 180 314 220 314 234 326 C 222 332 210 330 200 328 C 190 330 178 332 166 326 Z" fill="#a4a09a" stroke={INK} strokeWidth={3} />
      {[[140, 330], [160, 360], [200, 380], [240, 360], [260, 330], [180, 372], [220, 372]].map(([x, y], i) => <path key={i} d={`M ${x} ${y} l 4 8`} stroke="#8a8680" strokeWidth={2} />)}
      {cl(talk) > 0.05 ? <Mouth m={cl(talk) * 0.7} y={340} w={13} /> : <path d={`M 186 342 Q 200 ${mood === "smile" ? 350 : 344} 214 342`} stroke={INK} strokeWidth={3.5} fill="none" strokeLinecap="round" />}
    </Box>
  );
};

// Putin's mother, Maria — a Leningrad factory worker of the 1950s: headscarf, cardigan, long skirt ------------------
export const Mother: React.FC<Base & { mood?: Mood; baby?: boolean }> = ({ mood = "smile", baby, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#f0caa9", SHADE = "#d4a886";
  const open = 1 - cl(blink);
  return (
    <Box height={height}>
      <g stroke="#3a3430" strokeWidth={18} strokeLinecap="round"><path d="M 178 690 L 176 756 M 222 690 L 224 756" /></g>
      <g fill="#2a2420" stroke={INK} strokeWidth={2}><ellipse cx={170} cy={764} rx={22} ry={9} /><ellipse cx={230} cy={764} rx={22} ry={9} /></g>
      <path d="M 200 560 L 290 560 L 312 706 L 88 706 L 110 560 Z" fill="#4a3a5a" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 200 398 C 286 398 304 470 300 560 L 100 560 C 96 470 114 398 200 398 Z" fill="#8a6a4a" stroke={INK} strokeWidth={LINE} />
      <path d="M 200 410 V 560" stroke="#5a4430" strokeWidth={3} />
      {[440, 480, 520].map((y) => <circle key={y} cx={206} cy={y} r={5} fill="#d8c8a0" stroke={INK} strokeWidth={1.5} />)}
      <path d="M 120 560 H 280 L 276 680 Q 200 690 124 680 Z" fill="#e8e0cc" stroke={INK} strokeWidth={3} opacity={0.9} />
      <Arms color="#8a6a4a" skin={SKIN} wave={wave} />
      {baby && (
        <g transform="translate(196 500)">
          <ellipse cx={0} cy={0} rx={70} ry={36} fill="#f4efe2" stroke={INK} strokeWidth={4} />
          <path d="M -60 -6 Q 0 30 60 -6" stroke="#c8bca4" strokeWidth={3} fill="none" />
          <circle cx={-44} cy={-14} r={26} fill={SKIN} stroke={INK} strokeWidth={3.5} />
          <path d="M -70 -20 C -66 -48 -24 -50 -20 -22 Z" fill="#f4efe2" stroke={INK} strokeWidth={3} />
          <path d="M -52 -12 q 4 3 8 0 M -40 -12 q 4 3 8 0" stroke={INK} strokeWidth={2.5} fill="none" />
          <circle cx={-44} cy={-2} r={2.5} fill="#c06a6a" />
        </g>
      )}
      <path d="M 170 360 L 170 404 L 230 404 L 230 360 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      <Grad id="mom-f" skin={SKIN} shade={SHADE} />
      <path d="M 200 132 C 260 132 288 172 288 230 C 288 300 260 362 200 384 C 140 362 112 300 112 230 C 112 172 140 132 200 132 Z" fill="url(#mom-f)" stroke={INK} strokeWidth={LINE} />
      {/* the headscarf tied under the chin */}
      <path d="M 96 250 C 84 140 140 96 200 96 C 260 96 316 140 304 250 C 296 210 286 180 270 166 C 240 150 160 150 130 166 C 114 180 104 210 96 250 Z" fill="#b8323a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {[[150, 120], [200, 110], [250, 120], [128, 160], [272, 160], [176, 140], [226, 140]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5} fill="#f4e6c0" />)}
      <path d="M 96 250 C 100 300 130 360 170 390 M 304 250 C 300 300 270 360 230 390" stroke="#b8323a" strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d="M 186 392 L 200 404 L 214 392 L 206 430 L 194 430 Z" fill="#a82a32" stroke={INK} strokeWidth={3} />
      <path d="M 140 172 C 160 162 186 160 200 168 C 214 160 240 162 260 172" stroke="#8a6a46" strokeWidth={10} fill="none" strokeLinecap="round" />
      <g stroke="#8a6a46" strokeWidth={5} strokeLinecap="round" fill="none"><path d="M 140 232 Q 160 224 182 230" /><path d="M 260 232 Q 240 224 218 230" /></g>
      <Almond x={162} y={254} w={28} h={9} droop={3} f={-1} iris="#6a8aa8" px={look * 3} lid={0.2} id="mom-el" open={open} />
      <Almond x={238} y={254} w={28} h={9} droop={3} f={1} iris="#6a8aa8" px={look * 3} lid={0.2} id="mom-er" open={open} />
      <Nose skin={SKIN} y1={298} w={14} />
      <Blush y={300} dx={56} o={0.45} />
      {cl(talk) > 0.05 ? <Mouth m={cl(talk)} y={336} w={14} /> : <Mouth m={0} y={336} w={16} mood={mood} />}
    </Box>
  );
};

// a Leningrad courtyard boy of the 1960s: cap, short jacket, shorts and long socks ---------------------------------
export const Boy: React.FC<Base & { mood?: Mood; seed?: number; gi?: boolean }> = ({ mood = "neutral", seed = 0, gi, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = ["#f0caa9", "#e8bf9a", "#f2d0b2"][seed % 3], SHADE = "#d2a684";
  const HAIR = ["#5a3a22", "#2a2220", "#c49a5a"][seed % 3];
  const coat = ["#5a6a4a", "#7a4a3a", "#4a5a7a"][seed % 3];
  const open = 1 - cl(blink);
  return (
    <Box height={height}>
      {gi ? (
        <g>
          <path d="M 172 650 L 166 756 M 228 650 L 234 756" stroke="#f6f4ee" strokeWidth={30} strokeLinecap="round" />
          <g fill={SKIN} stroke={INK} strokeWidth={2.5}><ellipse cx={158} cy={766} rx={22} ry={9} /><ellipse cx={242} cy={766} rx={22} ry={9} /></g>
          <path d={torsoPath(false, true)} fill="#f6f4ee" stroke={INK} strokeWidth={LINE} />
          <path d="M 164 404 L 232 600 M 236 404 L 186 520" stroke="#e2ddd0" strokeWidth={22} />
          <path d="M 176 406 L 200 470 L 224 406 Z" fill={SKIN} stroke={INK} strokeWidth={3} />
          <rect x={92} y={584} width={216} height={26} rx={6} fill={["#e8c23a", "#e07a2a", "#f6f4ee"][seed % 3]} stroke={INK} strokeWidth={3} />
          <Arms color="#f6f4ee" skin={SKIN} wave={wave} />
        </g>
      ) : (
        <g>
          <path d="M 174 640 L 172 756 M 226 640 L 228 756" stroke="#c8bca4" strokeWidth={22} strokeLinecap="round" />
          <g fill="#2a2420" stroke={INK} strokeWidth={2}><ellipse cx={166} cy={764} rx={24} ry={10} /><ellipse cx={234} cy={764} rx={24} ry={10} /></g>
          <path d="M 120 600 L 280 600 L 270 670 L 210 670 L 200 640 L 190 670 L 130 670 Z" fill="#3a3a44" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d={torsoPath(true)} fill={coat} stroke={INK} strokeWidth={LINE} />
          <path d="M 200 410 V 600" stroke={INK} strokeWidth={3} opacity={0.5} />
          <Arms color={coat} skin={SKIN} wave={wave} slim />
        </g>
      )}
      <path d="M 172 360 L 172 404 L 228 404 L 228 360 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      <Ears skin={SKIN} y={236} x0={116} x1={284} />
      <path d="M 200 130 C 258 130 286 168 286 224 C 286 290 262 352 200 380 C 138 352 114 290 114 224 C 114 168 142 130 200 130 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 114 214 C 106 152 146 116 200 116 C 256 116 296 152 286 214 C 276 186 256 166 226 162 C 196 172 160 170 136 170 C 124 180 118 196 114 214 Z" fill={HAIR} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {!gi && seed % 2 === 0 && (
        <g>
          <path d="M 112 184 C 112 120 288 120 288 184 Z" fill="#4a4a52" stroke={INK} strokeWidth={5} />
          <path d="M 196 184 C 230 178 280 184 312 198 C 290 206 240 200 200 196 Z" fill="#3a3a42" stroke={INK} strokeWidth={4} />
        </g>
      )}
      <g stroke={HAIR} strokeWidth={6} strokeLinecap="round" fill="none"><path d={`M 140 ${228 + (mood === "stern" ? 6 : 0)} L 182 ${232 + (mood === "stern" ? 8 : 0)}`} /><path d={`M 260 ${228 + (mood === "stern" ? 6 : 0)} L 218 ${232 + (mood === "stern" ? 8 : 0)}`} /></g>
      <Almond x={162} y={254} w={32} h={12} droop={1} f={-1} iris="#5a6a7a" px={look * 3} id={`boy${seed}-el`} open={open} />
      <Almond x={238} y={254} w={32} h={12} droop={1} f={1} iris="#5a6a7a" px={look * 3} id={`boy${seed}-er`} open={open} />
      <Nose skin={SKIN} y1={292} w={13} />
      <Blush y={300} dx={56} o={0.5} />
      {cl(talk) > 0.05 ? <Mouth m={cl(talk)} y={330} w={14} /> : <Mouth m={0} y={330} w={15} mood={mood} />}
    </Box>
  );
};

// a Russian soldier today: green "Ratnik" camo, helmet with cover, vest, rifle; the Z on the sleeve ----------------
const CamoSpots: React.FC<{ seed: number; c: string[] }> = ({ seed, c }) => (
  <g opacity={0.9}>{Array.from({ length: 18 }, (_, i) => {
    const x = 96 + ((i * 53 + seed * 31) % 210), y = 410 + ((i * 71 + seed * 17) % 250);
    return <ellipse key={i} cx={x} cy={y} rx={16 + (i % 3) * 6} ry={9 + (i % 2) * 5} fill={c[i % c.length]} transform={`rotate(${(i * 37) % 180} ${x} ${y})`} />;
  })}</g>
);
const AKr: React.FC = () => (
  <g>
    <path d="M -110 0 L 70 0 L 70 16 L -110 16 Z" fill="#2a2a2a" stroke={INK} strokeWidth={3} />
    <path d="M -40 16 Q -34 54 -50 70 L -30 74 Q -14 52 -20 16 Z" fill="#3a3a3a" stroke={INK} strokeWidth={3} />
    <path d="M 10 16 L 14 52 L 34 50 L 28 16 Z" fill="#5a3a22" stroke={INK} strokeWidth={3} />
    <path d="M 70 4 L 140 0 L 140 22 L 70 16 Z" fill="#5a3a22" stroke={INK} strokeWidth={3} />
    <path d="M -110 4 L -170 6" stroke="#2a2a2a" strokeWidth={6} />
  </g>
);
export const RuSoldier: React.FC<Base & { seed?: number; mood?: Mood; rifle?: boolean; z?: boolean }> = ({ seed = 0, mood = "stern", rifle = true, z = true, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = ["#eec4a2", "#e4b892", "#f2ccae"][seed % 3];
  const G = "#6a7048";
  const open = 1 - cl(blink);
  return (
    <Box height={height}>
      <Legs color="#5e6440" shoe="#1a1a16" />
      <defs>
        <clipPath id={`rut${seed}`}><path d={torsoPath()} /></clipPath>
        <clipPath id={`ruh${seed}`}><path d="M 100 222 C 92 140 140 96 200 96 C 260 96 308 140 300 222 L 280 222 C 270 200 240 190 200 190 C 160 190 130 200 120 222 Z" /></clipPath>
      </defs>
      <path d={torsoPath()} fill={G} stroke={INK} strokeWidth={LINE} />
      <g clipPath={`url(#rut${seed})`}><CamoSpots seed={seed} c={["#4a5236", "#8a8a5a", "#3a3a2a"]} /></g>
      <path d={torsoPath()} fill="none" stroke={INK} strokeWidth={LINE} />
      {/* the plate carrier with pouches */}
      <path d="M 130 420 L 270 420 L 276 600 L 124 600 Z" fill="#4e5434" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {[140, 182, 224].map((x) => <rect key={x} x={x} y={520} width={36} height={52} rx={4} fill="#5e6440" stroke={INK} strokeWidth={3} />)}
      <Arms color={G} skin={SKIN} wave={wave} />
      {z && <g><rect x={72} y={450} width={40} height={40} rx={4} fill="#f4f4f0" stroke={INK} strokeWidth={2.5} /><path d="M 80 458 H 104 L 80 482 H 104" stroke={INK} strokeWidth={4.5} fill="none" /></g>}
      {rifle && <g transform="translate(200 560) rotate(-18)"><AKr /></g>}
      <path d="M 172 360 L 172 404 L 228 404 L 228 360 Z" fill="#c8a080" stroke={INK} strokeWidth={4} />
      <Ears skin={SKIN} y={244} x0={118} x1={282} />
      <path d="M 200 140 C 258 140 284 176 284 232 C 284 296 262 360 200 386 C 138 360 116 296 116 232 C 116 176 142 140 200 140 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* helmet with its cover and the chin strap */}
      <path d="M 100 222 C 92 140 140 96 200 96 C 260 96 308 140 300 222 L 280 222 C 270 200 240 190 200 190 C 160 190 130 200 120 222 Z" fill="#5a6040" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <g clipPath={`url(#ruh${seed})`}><g transform="translate(0 -300)"><CamoSpots seed={seed + 3} c={["#3e442c", "#7a7a4e"]} /></g></g>
      <path d="M 100 222 C 92 140 140 96 200 96 C 260 96 308 140 300 222" fill="none" stroke={INK} strokeWidth={5} />
      <path d="M 122 226 C 130 300 160 340 182 350 M 278 226 C 270 300 240 340 218 350" stroke="#2a2a20" strokeWidth={4} fill="none" />
      <g stroke="#6a5038" strokeWidth={6} strokeLinecap="round" fill="none"><path d={`M 142 ${238 + (mood === "stern" ? 4 : 0)} L 182 ${242 + (mood === "stern" ? 6 : 0)}`} /><path d={`M 258 ${238 + (mood === "stern" ? 4 : 0)} L 218 ${242 + (mood === "stern" ? 6 : 0)}`} /></g>
      <Almond x={162} y={262} w={28} h={9} droop={2} f={-1} iris="#5a6a7a" px={look * 3} lid={0.2} id={`rus${seed}-el`} open={open} />
      <Almond x={238} y={262} w={28} h={9} droop={2} f={1} iris="#5a6a7a" px={look * 3} lid={0.2} id={`rus${seed}-er`} open={open} />
      <Nose skin={SKIN} y1={304} w={15} />
      {cl(talk) > 0.05 ? <Mouth m={cl(talk)} y={340} w={14} /> : <path d="M 184 342 Q 200 340 216 342" stroke={INK} strokeWidth={3.5} fill="none" strokeLinecap="round" />}
    </Box>
  );
};

// a North Korean soldier: olive-brown uniform, the tall peaked cap with the red star, rifle ----------------------
export const NKSoldier: React.FC<Base & { seed?: number; mood?: Mood; rifle?: boolean }> = ({ seed = 0, mood = "stern", rifle = true, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = ["#eec7a0", "#e6bc94", "#f0cca8"][seed % 3];
  const U = "#6e6a44";
  const open = 1 - cl(blink);
  return (
    <Box height={height}>
      <Legs color="#5e5a3a" shoe="#1a1a16" />
      <path d={torsoPath(true)} fill={U} stroke={INK} strokeWidth={LINE} />
      <path d="M 200 404 V 660" stroke="#4a4630" strokeWidth={3} />
      {[450, 500, 550, 600].map((y) => <circle key={y} cx={200} cy={y} r={5} fill="#c8a83a" stroke={INK} strokeWidth={1.5} />)}
      {[[132, 460], [224, 460]].map(([x, y], i) => <rect key={i} x={x} y={y} width={44} height={38} rx={4} fill="#625e3c" stroke={INK} strokeWidth={3} />)}
      <path d="M 104 588 H 296" stroke="#3a3426" strokeWidth={12} />
      <Arms color={U} skin={SKIN} wave={wave} slim />
      {rifle && <g transform="translate(200 560) rotate(-18)"><AKr /></g>}
      <path d="M 172 360 L 172 404 L 228 404 L 228 360 Z" fill="#c8a080" stroke={INK} strokeWidth={4} />
      <path d="M 160 392 L 166 414 L 234 414 L 240 392 Q 200 404 160 392 Z" fill={U} stroke={INK} strokeWidth={4} />
      <path d="M 162 396 L 182 408 M 238 396 L 218 408" stroke="#c4161c" strokeWidth={6} />
      <Ears skin={SKIN} y={244} x0={116} x1={284} />
      <path d="M 200 140 C 260 140 286 180 286 236 C 286 300 262 360 200 384 C 138 360 114 300 114 236 C 114 180 140 140 200 140 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* the high-crowned peaked cap, the red band and the star */}
      <path d="M 104 196 C 90 110 150 74 210 76 C 280 78 324 120 296 196 Z" fill={U} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <rect x={112} y={170} width={176} height={26} fill="#c4161c" stroke={INK} strokeWidth={4} />
      <path d="M 106 196 C 140 232 260 232 294 196 C 260 212 140 212 106 196 Z" fill="#1a1a16" stroke={INK} strokeWidth={4} />
      <path d="M 200 120 l 8 18 l 19 1 l -15 12 l 5 19 l -17 -11 l -17 11 l 5 -19 l -15 -12 l 19 -1 Z" fill="#e8c23a" stroke={INK} strokeWidth={2} />
      <g stroke="#2a2220" strokeWidth={6} strokeLinecap="round" fill="none"><path d={`M 142 ${238 + (mood === "stern" ? 4 : 0)} L 182 ${242 + (mood === "stern" ? 6 : 0)}`} /><path d={`M 258 ${238 + (mood === "stern" ? 4 : 0)} L 218 ${242 + (mood === "stern" ? 6 : 0)}`} /></g>
      <Almond x={162} y={262} w={28} h={7} droop={-1} f={-1} iris="#3a2a20" px={look * 3} id={`nks${seed}-el`} open={open} />
      <Almond x={238} y={262} w={28} h={7} droop={-1} f={1} iris="#3a2a20" px={look * 3} id={`nks${seed}-er`} open={open} />
      <Nose skin={SKIN} y1={302} w={15} />
      {cl(talk) > 0.05 ? <Mouth m={cl(talk)} y={338} w={14} /> : <path d="M 184 340 Q 200 338 216 340" stroke={INK} strokeWidth={3.5} fill="none" strokeLinecap="round" />}
    </Box>
  );
};
