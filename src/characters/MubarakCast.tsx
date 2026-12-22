import React from "react";
import { Arms, Brow, Eyes, Legs, Mouth, Suit, torsoPath } from "./SyriaCast";
import { Box, Ears, Neck } from "./BagramCast";

// Cast for the Hosni Mubarak video (V26). Same 400x800 box as the other rigs (feet at y≈766); all take
// blink/talk/look/wave/height. Sadat (variant "parade") and Islambouli come from SadatCast.
//   Mubarak — the likeness: broad oval face with a heavy jaw that grew jowly with age, wide forehead, black hair
//             combed straight back with a side part (dyed jet-black to the end), heavy-lidded eyes under thick level
//             brows, a broad slightly hooked nose, thick lips, no moustache, olive-tan skin.
//             variant "pilot"   — 1950s–60s bomber pilot, Soviet-trained: lean young face, khaki flight suit, harness,
//                                 leather flying helmet with goggles pushed up.
//                     "commander" — 1973 air-force commander: light blue-grey uniform, peaked cap.
//                     "vp"      — 1975–81 vice-president: dark suit, still slim-faced.
//                     "parade"  — 6 Oct 1981 on the reviewing stand: air-force uniform, bandaged left hand (bandage).
//                     "president" — 1990s–2000s: dark suit, fuller face, dyed glossy-black hair.
//                     "old"     — 2011: heavy jowls, wrinkles, dyed hair, dark suit.
//                     "prison"  — 2011–17 detainee: white prison clothes, sunglasses (shades).
//   MubarakGurney — the 2011 trial: lying on a hospital gurney inside the courtroom cage, dark sunglasses, white
//                   clothes, raising one hand to wave.
//   Gamal / Alaa — the sons in white detainee clothes: Gamal tall, long face, high receding hairline; Alaa rounder,
//                  balding crown, greying.
//   Bouazizi — Mohamed Bouazizi, 26-year-old Tunisian fruit seller: short curly black hair, stubble, worn jacket.
//   Protester — Tahrir 2011: man with an Egyptian-flag headband or woman in a hijab, holding an «ارحل» sign.
//   Journalist — a 2000s Egyptian newspaper editor: glasses, open collar, notebook.
//   Sisi — Abdel Fattah el-Sisi in 2020: dark suit, short greying hair receding at the temples, trim moustache,
//          narrow eyes, calm half-smile.
//   EgyFlag, Cage, FlagCoffin — props.

const INK = "#1d1512";
const LINE = 6;
type Base = { blink?: number; talk?: number; look?: number; wave?: number; height?: number };
type Mood = "neutral" | "smile" | "stern" | "scared";
const cl = (v: number) => Math.min(1, Math.max(0, v));

// Egyptian flag (red / white with the gold eagle / black) ----------------------------------------------------------------
export const EgyFlag: React.FC<{ w: number; t?: number; pole?: boolean }> = ({ w, t = 0, pole = true }) => {
  const h = w * 0.66, sw = (x: number) => Math.sin(t * 5 + x * 0.04) * w * 0.03;
  const band = (y0: number, y1: number, c: string) => (
    <path d={`M 0 ${y0 + sw(0)} Q ${w / 2} ${y0 + sw(w / 2) * 2} ${w} ${y0 + sw(w)} L ${w} ${y1 + sw(w)} Q ${w / 2} ${y1 + sw(w / 2) * 2} 0 ${y1 + sw(0)} Z`} fill={c} />
  );
  return (
    <svg width={w + 20} height={h + (pole ? w * 0.9 : 10)} viewBox={`-10 -6 ${w + 20} ${h + (pole ? w * 0.9 : 10)}`} style={{ overflow: "visible" }}>
      {pole && <rect x={-8} y={-4} width={8} height={h + w * 0.85} fill="#6a5a48" stroke={INK} strokeWidth={2} />}
      {band(0, h / 3, "#ce1126")}
      {band(h / 3, (2 * h) / 3, "#ffffff")}
      {band((2 * h) / 3, h, "#111111")}
      <g transform={`translate(${w / 2} ${h / 2 + sw(w / 2) * 2})`}>
        <path d={`M ${-w * 0.07} ${-h * 0.1} L 0 ${-h * 0.14} L ${w * 0.07} ${-h * 0.1} L ${w * 0.05} ${h * 0.12} L 0 ${h * 0.15} L ${-w * 0.05} ${h * 0.12} Z`} fill="#c09300" stroke="#8a6a00" strokeWidth={1.5} />
      </g>
      <rect x={0} y={0} width={w} height={h} fill="none" stroke={INK} strokeWidth={2.5} opacity={0.6} />
    </svg>
  );
};

// shared bits ----------------------------------------------------------------------------------------------------------------
const MSKIN = "#c8946e", MSHADE = "#a2704c";
const Shades: React.FC<{ y?: number; dx?: number }> = ({ y = 262, dx = 42 }) => (
  <g>
    <path d={`M ${200 - dx - 34} ${y - 14} H ${200 - 10} Q ${200 - 12} ${y + 22} ${200 - dx} ${y + 24} Q ${200 - dx - 34} ${y + 22} ${200 - dx - 34} ${y - 14} Z`} fill="#141414" stroke={INK} strokeWidth={3} />
    <path d={`M ${200 + dx + 34} ${y - 14} H ${200 + 10} Q ${200 + 12} ${y + 22} ${200 + dx} ${y + 24} Q ${200 + dx + 34} ${y + 22} ${200 + dx + 34} ${y - 14} Z`} fill="#141414" stroke={INK} strokeWidth={3} />
    <path d={`M ${200 - 10} ${y - 10} Q 200 ${y - 16} ${200 + 10} ${y - 10} M ${200 - dx - 34} ${y - 10} L ${200 - dx - 58} ${y - 4} M ${200 + dx + 34} ${y - 10} L ${200 + dx + 58} ${y - 4}`} stroke="#141414" strokeWidth={5} fill="none" />
    <path d={`M ${200 - dx - 22} ${y - 6} l 14 0 M ${200 + dx + 8} ${y - 6} l 14 0`} stroke="#fff" strokeWidth={4} opacity={0.35} strokeLinecap="round" />
  </g>
);
const MubNose: React.FC<{ y?: number; skin?: string }> = ({ y = 258, skin = MSKIN }) => (
  // broad, slightly hooked
  <g>
    <path d={`M 194 ${y} C 192 ${y + 26} 186 ${y + 46} 176 ${y + 62} C 170 ${y + 76} 186 ${y + 82} 200 ${y + 78} C 214 ${y + 82} 232 ${y + 76} 226 ${y + 62} C 216 ${y + 46} 208 ${y + 24} 206 ${y}`} fill={skin} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
    <path d={`M 199 ${y + 22} q 7 10 3 30`} stroke={INK} strokeWidth={2.5} fill="none" opacity={0.4} />
    <path d={`M 182 ${y + 70} q 8 -6 12 0 M 206 ${y + 70} q 4 -6 12 0`} stroke={INK} strokeWidth={2.5} fill="none" opacity={0.5} />
  </g>
);
// age: 0 young & lean, 1 middle (1975–81), 2 president (fuller), 3 old (2011, jowls)
const MubHead: React.FC<{ age: number; mood: Mood; blink: number; talk: number; look: number; shades?: boolean; cap?: boolean; helmet?: boolean; greyRoots?: boolean }> = ({ age, mood, blink, talk, look, shades, cap, helmet, greyRoots }) => {
  const open = 10 * (1 - cl(blink));
  const jw = [0, 6, 12, 18][age]; // jaw / jowl width
  const HAIR = age >= 2 ? "#0c0a0a" : "#161210";
  return (
    <g>
      <Neck shade={MSHADE} />
      {age >= 2 && <path d="M 164 352 L 158 404 L 242 404 L 236 352 Z" fill={MSHADE} stroke={INK} strokeWidth={4} />}
      <Ears skin={MSKIN} dx={100 + jw / 2} y={272} />
      {/* broad oval face, heavy jaw */}
      <path d={`M 200 120 C ${266 + jw / 2} 120 ${300 + jw / 2} 166 ${300 + jw / 2} 238 C ${300 + jw / 2} 312 ${292 + jw} 358 ${268 + jw} 392 C ${248 + jw / 2} 418 226 ${424 + jw / 3} 200 ${424 + jw / 3} C 174 ${424 + jw / 3} ${152 - jw / 2} 418 ${132 - jw} 392 C ${108 - jw} 358 ${100 - jw / 2} 312 ${100 - jw / 2} 238 C ${100 - jw / 2} 166 134 120 200 120 Z`} fill={MSKIN} stroke={INK} strokeWidth={LINE} />
      {age >= 2 && <path d={`M ${134 - jw} 366 Q ${150 - jw / 2} 398 176 408 M ${266 + jw} 366 Q ${250 + jw / 2} 398 224 408`} stroke={MSHADE} strokeWidth={3.5} fill="none" opacity={0.8} />}
      {age >= 3 && <path d="M 170 424 Q 200 440 230 424" stroke={MSHADE} strokeWidth={3} fill="none" opacity={0.7} />}
      {age >= 3 && <path d="M 150 190 Q 200 180 250 190 M 156 208 Q 200 200 244 208" stroke={MSHADE} strokeWidth={2.5} fill="none" opacity={0.6} />}
      {/* hair: black, combed straight back with a side part on the left */}
      {!helmet && (
        <g>
          <path d="M 102 228 C 92 146 134 96 200 94 C 266 96 308 146 298 228 C 294 200 286 180 274 166 C 240 150 172 148 150 156 C 140 160 132 150 128 160 C 114 176 106 200 102 228 Z" fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M 150 156 C 150 132 160 112 176 100" stroke="#3a3430" strokeWidth={3.5} fill="none" />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${176 + i * 26} 154 C ${178 + i * 25} 132 ${186 + i * 20} 114 ${200 + i * 13} 102`} stroke={age >= 2 ? "#3a3a46" : "#3a3430"} strokeWidth={3} fill="none" />)}
          {age >= 2 && <path d="M 214 112 Q 240 116 262 136" stroke="#fff" strokeWidth={5} opacity={0.22} fill="none" strokeLinecap="round" />}
          {greyRoots && <path d="M 104 224 C 106 200 112 182 124 168 L 128 232 Z M 296 224 C 294 200 288 182 276 168 L 272 232 Z" fill="#9a9690" />}
        </g>
      )}
      {cap && (
        <g transform="translate(0 6)">
          <path d="M 104 178 C 92 130 140 102 200 100 C 262 102 308 130 296 178 Z" fill="#6f8398" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <rect x={108} y={170} width={184} height={32} rx={6} fill="#2a3448" stroke={INK} strokeWidth={4} />
          <path d="M 112 200 C 138 236 262 236 288 200 C 262 216 138 216 112 200 Z" fill="#111" stroke={INK} strokeWidth={4} />
          <path d="M 128 212 C 160 224 240 224 272 212" stroke="#d4af37" strokeWidth={5} fill="none" />
          <g transform="translate(200 160)"><path d="M -26 0 Q -12 -14 0 -4 Q 12 -14 26 0 Q 12 -4 0 4 Q -12 -4 -26 0 Z" fill="#d4af37" stroke={INK} strokeWidth={2} /><circle r={7} fill="#d4af37" stroke={INK} strokeWidth={2} /></g>
        </g>
      )}
      {helmet && (
        // leather flying helmet, goggles pushed up, chin straps
        <g>
          <path d="M 96 270 C 82 150 130 92 200 90 C 270 92 318 150 304 270 C 302 300 290 318 278 322 L 276 250 C 270 200 250 176 200 172 C 150 176 130 200 124 250 L 122 322 C 110 318 98 300 96 270 Z" fill="#6a4a2e" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          {[150, 200, 250].map((x) => <path key={x} d={`M ${x} 96 Q ${x + (x - 200) * 0.3} 140 ${x + (x - 200) * 0.2} 174`} stroke="#4a321e" strokeWidth={3} fill="none" />)}
          <path d="M 118 318 Q 140 380 176 398 M 282 318 Q 260 380 224 398" stroke="#4a321e" strokeWidth={8} fill="none" strokeLinecap="round" />
          <rect x={112} y={140} width={176} height={22} rx={8} fill="#3a2a1a" stroke={INK} strokeWidth={3} />
          {[150, 250].map((x) => <g key={x}><ellipse cx={x} cy={136} rx={34} ry={24} fill="#8aa6b8" stroke="#2a2a2a" strokeWidth={7} /><path d={`M ${x - 16} 126 q 10 -8 22 -4`} stroke="#fff" strokeWidth={4} opacity={0.6} fill="none" /></g>)}
        </g>
      )}
      <Brow color="#120e0c" y={238} dx={42} w={age >= 3 ? 9 : 11} tilt={mood === "stern" ? 6 : 2} len={27} arch={3} />
      {shades ? <Shades y={262} /> : <Eyes open={open * 0.78} px={look * 4} iris="#2a1a10" y={262} dx={42} rx={14} lid={1.4} bags={age >= 1} mood={mood} />}
      {age >= 3 && !shades && <path d="M 128 276 l -10 6 M 130 288 l -10 4 M 272 276 l 10 6 M 270 288 l 10 4" stroke={MSHADE} strokeWidth={2.5} />}
      <MubNose y={258} />
      <path d={`M ${142 - jw / 2} 324 Q ${130 - jw / 2} 352 ${148 - jw / 3} 376 M ${258 + jw / 2} 324 Q ${270 + jw / 2} 352 ${252 + jw / 3} 376`} stroke={MSHADE} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      {talk > 0.05 ? <Mouth m={cl(talk)} y={368} w={20} mood={mood} lip="#9a5a48" /> : mood === "smile" ? (
        <path d="M 168 362 Q 200 386 232 362 Q 200 376 168 362 Z" fill="#9a5a48" stroke={INK} strokeWidth={3} />
      ) : (
        // thick lips, closed
        <g><path d="M 170 364 Q 200 354 230 364 Q 200 384 170 364 Z" fill="#9a5a48" stroke={INK} strokeWidth={3} /><path d="M 172 364 Q 200 368 228 364" stroke={INK} strokeWidth={2.5} fill="none" /></g>
      )}
    </g>
  );
};

const AFUniform: React.FC<{ wave: number; bandage?: boolean }> = ({ wave, bandage }) => {
  const AF = "#7f93a8";
  return (
    <g>
      <Legs color="#6a7d92" />
      <path d={torsoPath(false, true)} fill={AF} stroke={INK} strokeWidth={LINE} />
      <path d="M 170 402 L 200 470 L 230 402 Z" fill="#dfe6ee" stroke={INK} strokeWidth={4} />
      <path d="M 194 410 L 206 410 L 208 468 L 200 478 L 192 468 Z" fill="#2a3040" stroke={INK} strokeWidth={3} />
      <path d="M 160 400 L 148 470 L 182 460 L 200 500 Z M 240 400 L 252 470 L 218 460 L 200 500 Z" fill="#6f8398" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 236 486 q 20 -10 40 0 q -20 4 -40 0 Z" fill="#d4af37" stroke={INK} strokeWidth={2} />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={124 + (i % 3) * 15} y={482 + Math.floor(i / 3) * 12} width={13} height={9} fill={["#c4161c", "#1f7a4a", "#d4af37"][i % 3]} stroke={INK} strokeWidth={1.5} />)}
      {[[108, 410], [238, 410]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width={54} height={18} rx={5} fill="#6f8398" stroke={INK} strokeWidth={3} /><circle cx={x + 14} cy={y + 9} r={4} fill="#d4af37" /><circle cx={x + 27} cy={y + 9} r={4} fill="#d4af37" /><circle cx={x + 40} cy={y + 9} r={4} fill="#d4af37" /></g>)}
      {[540, 600].map((y) => <circle key={y} cx={208} cy={y} r={5} fill="#d4af37" stroke={INK} strokeWidth={1.5} />)}
      <Arms color={AF} skin={MSKIN} wave={wave} />
      {bandage && (
        // white bandage wrapped round the left hand (viewer's right)
        <g><ellipse cx={304} cy={628} rx={26} ry={22} fill="#f6f6f2" stroke={INK} strokeWidth={4} /><path d="M 282 618 L 326 630 M 282 632 L 326 642 M 286 646 L 322 652" stroke="#c8c8c0" strokeWidth={3} /><circle cx={312} cy={622} r={6} fill="#c42a2a" opacity={0.7} /></g>
      )}
    </g>
  );
};

// Hosni Mubarak -----------------------------------------------------------------------------------------------------------------
export type MubarakVariant = "pilot" | "commander" | "vp" | "parade" | "president" | "old" | "prison";
export const Mubarak: React.FC<Base & { variant?: MubarakVariant; mood?: Mood; shades?: boolean }> = ({ variant = "president", mood = "neutral", shades, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const age = { pilot: 0, commander: 1, vp: 1, parade: 1, president: 2, old: 3, prison: 3 }[variant];
  return (
    <Box height={height}>
      {variant === "pilot" && (
        <g>
          <Legs color="#a8966a" shoe="#2a1a10" slim />
          <path d={torsoPath(true)} fill="#b8a678" stroke={INK} strokeWidth={LINE} />
          <path d="M 200 400 L 200 670" stroke="#6a5a3a" strokeWidth={4} />
          <path d="M 196 400 L 196 420 L 204 420 L 204 400" fill="#c8c8c8" />
          {/* parachute harness straps */}
          <path d="M 140 410 L 160 640 M 260 410 L 240 640 M 152 520 H 248" stroke="#3a3a30" strokeWidth={12} fill="none" />
          <rect x={186} y={508} width={28} height={24} rx={4} fill="#a0a0a0" stroke={INK} strokeWidth={3} />
          <rect x={214} y={446} width={40} height={30} rx={4} fill="#a8966a" stroke={INK} strokeWidth={3} />
          {/* Egyptian air-force roundel patch */}
          <g transform="translate(140 470)"><circle r={15} fill="#ce1126" stroke={INK} strokeWidth={2} /><circle r={10} fill="#fff" /><circle r={5} fill="#111" /></g>
          <Arms color="#b8a678" skin={MSKIN} wave={wave} slim />
        </g>
      )}
      {(variant === "commander" || variant === "parade") && <AFUniform wave={wave} bandage={variant === "parade"} />}
      {(variant === "vp" || variant === "president" || variant === "old") && (
        <g>
          <Legs color="#22242c" />
          <Suit jacket={variant === "vp" ? "#3a3e4a" : "#25283a"} lapel={variant === "vp" ? "#30333e" : "#1e2130"} tie={variant === "old" ? "#6a2a30" : "#2a3a6a"} broad />
          {variant !== "vp" && <path d="M 116 470 l 26 -4" stroke="#f4f4f0" strokeWidth={6} strokeLinecap="round" />}
          <Arms color={variant === "vp" ? "#3a3e4a" : "#25283a"} skin={MSKIN} wave={wave} cuff="#f4f4f0" />
        </g>
      )}
      {variant === "prison" && (
        <g>
          <Legs color="#e6e6e0" shoe="#2a2a2a" />
          <path d={torsoPath(false, true)} fill="#f2f2ec" stroke={INK} strokeWidth={LINE} />
          <path d="M 168 400 L 200 452 L 232 400" fill="none" stroke={INK} strokeWidth={4} />
          <path d="M 200 452 L 200 676" stroke="#c8c8c0" strokeWidth={3} />
          <path d="M 120 520 Q 160 530 180 600 M 280 520 Q 240 530 220 600" stroke="#d4d4cc" strokeWidth={3} fill="none" />
          <Arms color="#f2f2ec" skin={MSKIN} wave={wave} />
        </g>
      )}
      <MubHead age={age} mood={mood} blink={blink} talk={talk} look={look} shades={shades ?? variant === "prison"} cap={variant === "commander"} helmet={variant === "pilot"} greyRoots={variant === "prison"} />
    </Box>
  );
};

// the 2011 trial: on a hospital gurney, sunglasses, waving ------------------------------------------------------------------------
// drawn in an 800x500 box (gurney wheels at y≈480); width = height * 1.6
export const MubarakGurney: React.FC<{ wave?: number; height?: number; blink?: number }> = ({ wave = 0, height = 500 }) => {
  const up = cl(wave);
  return (
    <svg viewBox="0 0 800 500" width={height * 1.6} height={height} style={{ overflow: "visible" }}>
      {/* frame + wheels */}
      <path d="M 120 330 L 700 330 M 160 330 L 160 450 M 660 330 L 660 450 M 160 420 L 660 420" stroke="#8a929c" strokeWidth={10} strokeLinecap="round" />
      {[160, 660].map((x) => <circle key={x} cx={x} cy={466} r={16} fill="#2a2a2a" stroke={INK} strokeWidth={4} />)}
      {/* mattress, raised back on the left */}
      <path d="M 120 300 L 700 300 L 700 336 L 120 336 Z" fill="#eef2f4" stroke={INK} strokeWidth={5} />
      <path d="M 120 300 L 250 300 L 200 170 L 110 190 Z" fill="#eef2f4" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {/* body under a white sheet */}
      <path d="M 250 300 C 260 250 330 240 420 246 C 520 252 620 256 690 280 L 700 302 Z" fill="#f8f8f4" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 640 262 q 30 -26 56 -4" fill="#f8f8f4" stroke={INK} strokeWidth={5} />
      {/* torso in white, leaning back */}
      <path d="M 170 300 C 160 240 180 200 230 196 C 280 196 300 240 290 300 Z" fill="#f2f2ec" stroke={INK} strokeWidth={5} />
      {/* waving arm */}
      <g transform={`rotate(${up * 8} 250 220)`}>
        <path d="M 250 230 L 360 200 L 420 110" stroke="#f2f2ec" strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M 250 230 L 360 200 L 420 110" stroke={INK} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.15} />
        <ellipse cx={424} cy={94} rx={18} ry={24} fill={MSKIN} stroke={INK} strokeWidth={4} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${412 + i * 8} 78 l ${-2 + i} -16`} stroke={INK} strokeWidth={8} strokeLinecap="round" />)}
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${412 + i * 8} 78 l ${-2 + i} -16`} stroke={MSKIN} strokeWidth={5} strokeLinecap="round" />)}
      </g>
      {/* head (scaled rig head) on the pillow */}
      <g transform="translate(118 18) scale(0.52)">
        <MubHead age={3} mood="neutral" blink={0} talk={0} look={0} shades />
      </g>
    </svg>
  );
};

// courtroom cage: black mesh bars; place it over whoever is inside ---------------------------------------------------------------
export const Cage: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible" }}>
    <defs>
      <pattern id="mesh" width={22} height={22} patternUnits="userSpaceOnUse">
        <path d="M 0 0 L 22 22 M 22 0 L 0 22" stroke="#1a1a1a" strokeWidth={2.5} />
      </pattern>
    </defs>
    <rect x={0} y={0} width={w} height={h} fill="url(#mesh)" opacity={0.75} />
    {Array.from({ length: Math.floor(w / 70) + 1 }, (_, i) => <rect key={i} x={i * 70} y={0} width={12} height={h} fill="#202020" />)}
    <rect x={0} y={0} width={w} height={20} fill="#202020" />
    <rect x={0} y={h - 24} width={w} height={24} fill="#202020" />
  </svg>
);

// flag-draped coffin (2020 military funeral) -----------------------------------------------------------------------------------
export const FlagCoffin: React.FC<{ w?: number }> = ({ w = 520 }) => (
  <svg width={w} height={w * 0.32} viewBox="0 0 520 166" style={{ overflow: "visible" }}>
    <path d="M 20 70 L 500 70 L 480 160 L 40 160 Z" fill="#5a3a22" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 10 40 L 510 40 L 510 70 L 10 70 Z" fill="#ce1126" stroke={INK} strokeWidth={4} />
    <path d="M 10 70 L 510 70 L 506 98 L 14 98 Z" fill="#fff" stroke={INK} strokeWidth={4} />
    <path d="M 14 98 L 506 98 L 500 122 L 20 122 Z" fill="#111" stroke={INK} strokeWidth={4} />
    <path d="M 10 40 Q 260 20 510 40" fill="#ce1126" stroke={INK} strokeWidth={4} />
    <path d="M 250 76 L 260 70 L 270 76 L 266 92 L 260 95 L 254 92 Z" fill="#c09300" />
  </svg>
);

// The sons ------------------------------------------------------------------------------------------------------------------------
const WhiteClothes: React.FC<{ skin: string; wave: number; slim?: boolean }> = ({ skin, wave, slim }) => (
  <g>
    <Legs color="#e6e6e0" shoe="#2a2a2a" slim={slim} />
    <path d={torsoPath(slim)} fill="#f2f2ec" stroke={INK} strokeWidth={LINE} />
    <path d="M 168 400 L 200 452 L 232 400" fill="none" stroke={INK} strokeWidth={4} />
    <path d="M 200 452 L 200 674" stroke="#c8c8c0" strokeWidth={3} />
    <Arms color="#f2f2ec" skin={skin} wave={wave} slim={slim} />
  </g>
);
export const Gamal: React.FC<Base & { mood?: Mood; suit?: boolean }> = ({ mood = "neutral", suit, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#d0a07a", SHADE = "#aa7a56";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      {suit ? <g><Legs color="#22242c" slim /><Suit jacket="#2a2d38" lapel="#22252e" tie="#3a4a7a" slim /><Arms color="#2a2d38" skin={SKIN} wave={wave} cuff="#f4f4f0" slim /></g> : <WhiteClothes skin={SKIN} wave={wave} slim />}
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={88} y={276} />
      {/* long face, high receding hairline */}
      <path d="M 200 110 C 256 110 286 156 286 230 C 286 300 278 348 260 380 C 244 408 224 420 200 420 C 176 420 156 408 140 380 C 122 348 114 300 114 230 C 114 156 144 110 200 110 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 116 236 C 110 184 120 150 140 132 C 146 150 150 176 150 200 C 140 206 128 220 116 236 Z M 284 236 C 290 184 280 150 260 132 C 254 150 250 176 250 200 C 260 206 272 220 284 236 Z" fill="#2a2420" stroke={INK} strokeWidth={4} />
      <path d="M 150 132 Q 200 104 250 132 Q 200 122 150 132 Z" fill="#2a2420" opacity={0.6} />
      <path d="M 160 180 Q 200 172 240 180" stroke={SHADE} strokeWidth={2.5} fill="none" opacity={0.6} />
      <Brow color="#1a1410" y={240} dx={38} w={8} tilt={mood === "stern" ? 6 : 0} len={22} arch={6} />
      <Eyes open={open} px={look * 4} iris="#2a1a10" y={264} dx={38} rx={12} mood={mood} />
      <MubNose y={262} skin={SKIN} />
      <path d="M 150 326 Q 144 352 158 370" stroke={SHADE} strokeWidth={3} fill="none" />
      <path d="M 250 326 Q 256 352 242 370" stroke={SHADE} strokeWidth={3} fill="none" />
      <Mouth m={cl(talk)} y={370} w={16} mood={mood} />
    </Box>
  );
};
export const Alaa: React.FC<Base & { mood?: Mood }> = ({ mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#c8946e", SHADE = "#a2704c";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <WhiteClothes skin={SKIN} wave={wave} />
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={102} y={274} />
      {/* rounder face, balding crown, greying sides */}
      <path d="M 200 116 C 268 116 302 164 302 238 C 302 312 292 356 268 388 C 248 414 226 422 200 422 C 174 422 152 414 132 388 C 108 356 98 312 98 238 C 98 164 132 116 200 116 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 100 252 C 94 208 102 180 118 162 C 126 182 130 210 128 252 Z M 300 252 C 306 208 298 180 282 162 C 274 182 270 210 272 252 Z" fill="#6a6460" stroke={INK} strokeWidth={4} />
      <path d="M 156 136 Q 182 122 206 124" stroke="#fff" strokeWidth={6} opacity={0.25} fill="none" strokeLinecap="round" />
      <Brow color="#2a2420" y={238} dx={42} w={9} tilt={mood === "stern" ? 6 : 1} len={25} arch={4} />
      <Eyes open={open * 0.85} px={look * 4} iris="#2a1a10" y={262} dx={42} rx={13} lid={1} bags mood={mood} />
      <MubNose y={258} skin={SKIN} />
      <path d="M 142 324 Q 130 352 148 376 M 258 324 Q 270 352 252 376" stroke={SHADE} strokeWidth={3.5} fill="none" />
      {/* short greying stubble beard */}
      <path d="M 140 340 C 150 400 180 420 200 420 C 220 420 250 400 260 340 C 244 380 220 392 200 392 C 180 392 156 380 140 340 Z" fill="#7a7470" opacity={0.45} />
      <Mouth m={cl(talk)} y={366} w={18} mood={mood} />
    </Box>
  );
};

// Mohamed Bouazizi -------------------------------------------------------------------------------------------------------------
export const Bouazizi: React.FC<Base & { mood?: Mood }> = ({ mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#c89a72", SHADE = "#a2764e";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#3a4458" shoe="#3a2a1e" slim />
      <path d={torsoPath(true)} fill="#5a5048" stroke={INK} strokeWidth={LINE} />
      <path d="M 170 402 L 200 470 L 230 402 Z" fill="#8a2a2a" stroke={INK} strokeWidth={4} />
      <path d="M 200 470 L 200 672" stroke="#3a322c" strokeWidth={4} />
      <path d="M 160 400 L 150 460 L 186 450 Z M 240 400 L 250 460 L 214 450 Z" fill="#4a423a" stroke={INK} strokeWidth={4} />
      <Arms color="#5a5048" skin={SKIN} wave={wave} slim />
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={88} y={276} />
      <path d="M 200 128 C 254 128 284 170 284 236 C 284 300 276 344 258 374 C 242 400 222 410 200 410 C 178 410 158 400 142 374 C 124 344 116 300 116 236 C 116 170 146 128 200 128 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* short curly black hair */}
      <path d="M 116 226 C 108 160 146 116 200 114 C 254 116 292 160 284 226 C 276 196 262 180 240 172 C 210 164 186 164 160 172 C 138 180 124 196 116 226 Z" fill="#141010" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={132 + i * 17} cy={150 - Math.sin((i / 8) * Math.PI) * 30} r={13} fill="#141010" stroke={INK} strokeWidth={3} />)}
      <Brow color="#120c0a" y={242} dx={38} w={9} tilt={mood === "stern" ? 6 : 0} len={22} />
      <Eyes open={open} px={look * 4} iris="#1e140c" y={266} dx={38} rx={13} mood={mood} />
      <MubNose y={262} skin={SKIN} />
      {/* stubble */}
      <path d="M 134 330 C 146 392 180 410 200 410 C 220 410 254 392 266 330 C 250 372 224 386 200 386 C 176 386 150 372 134 330 Z" fill="#2a2420" opacity={0.35} />
      <path d="M 172 346 C 184 340 194 340 200 343 C 206 340 216 340 228 346" stroke="#2a2420" strokeWidth={5} fill="none" opacity={0.6} />
      <Mouth m={cl(talk)} y={366} w={15} mood={mood} />
    </Box>
  );
};

// fruit cart (Sidi Bouzid) -----------------------------------------------------------------------------------------------------
export const FruitCart: React.FC<{ w?: number }> = ({ w = 420 }) => (
  <svg width={w} height={w * 0.7} viewBox="0 0 420 294" style={{ overflow: "visible" }}>
    <path d="M 20 120 L 380 120 L 360 200 L 40 200 Z" fill="#9a6a3a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 40 160 H 360" stroke="#6a4422" strokeWidth={4} />
    <path d="M 380 140 L 420 110" stroke="#6a4422" strokeWidth={10} strokeLinecap="round" />
    {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <circle key={i} cx={60 + i * 36} cy={104 - (i % 2) * 6} r={20} fill={["#f08a24", "#d4282a", "#f0c020"][i % 3]} stroke={INK} strokeWidth={3} />)}
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <circle key={i} cx={78 + i * 40} cy={78} r={18} fill={["#d4282a", "#f08a24", "#7ab030"][i % 3]} stroke={INK} strokeWidth={3} />)}
    <g><circle cx={200} cy={240} r={44} fill="none" stroke="#3a2a1a" strokeWidth={10} />{[0, 60, 120].map((a) => <path key={a} d={`M ${200 + 40 * Math.cos((a * Math.PI) / 180)} ${240 + 40 * Math.sin((a * Math.PI) / 180)} L ${200 - 40 * Math.cos((a * Math.PI) / 180)} ${240 - 40 * Math.sin((a * Math.PI) / 180)}`} stroke="#3a2a1a" strokeWidth={5} />)}</g>
  </svg>
);

// Tahrir protester ---------------------------------------------------------------------------------------------------------------
export const Protester: React.FC<Base & { kind?: "man" | "woman"; seed?: number; sign?: boolean; mood?: Mood }> = ({ kind = "man", seed = 0, sign = true, mood = "stern", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKINS = ["#c8946e", "#b8845e", "#d2a27c"], SKIN = SKINS[seed % 3], SHADE = "#9a6a48";
  const SHIRTS = ["#3a5a8a", "#6a3a3a", "#3a6a4a", "#5a5a5a"], C = SHIRTS[seed % 4];
  const open = 10 * (1 - cl(blink));
  const woman = kind === "woman";
  return (
    <Box height={height}>
      <Legs color={woman ? "#2a2a34" : "#3a4458"} slim />
      <path d={torsoPath(true)} fill={woman ? "#4a3a5a" : C} stroke={INK} strokeWidth={LINE} />
      <Arms color={woman ? "#4a3a5a" : C} skin={SKIN} wave={sign ? 1 : wave} slim />
      {sign && (
        // «ارحل» (leave!) sign held up in the raised hand
        <g transform="rotate(-6 51 333)">
          <path d="M 51 340 L 51 200" stroke="#6a4a2a" strokeWidth={9} strokeLinecap="round" />
          <rect x={-34} y={96} width={170} height={110} fill="#f8f4e8" stroke={INK} strokeWidth={4} />
          <text x={51} y={172} textAnchor="middle" fontFamily="IRANSansX, sans-serif" fontWeight={900} fontSize={60} fill="#c4161c">ارحل</text>
        </g>
      )}
      <Neck shade={SHADE} />
      {!woman && <Ears skin={SKIN} dx={88} y={276} />}
      <path d="M 200 128 C 254 128 284 170 284 236 C 284 300 276 344 258 374 C 242 400 222 410 200 410 C 178 410 158 400 142 374 C 124 344 116 300 116 236 C 116 170 146 128 200 128 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {woman ? (
        // hijab
        <path d="M 200 104 C 276 104 312 160 308 250 C 306 330 290 390 270 420 L 290 440 L 110 440 L 130 420 C 110 390 94 330 92 250 C 88 160 124 104 200 104 Z M 200 150 C 150 150 130 190 130 240 C 130 310 160 380 200 384 C 240 380 270 310 270 240 C 270 190 250 150 200 150 Z" fill="#7a2a3a" fillRule="evenodd" stroke={INK} strokeWidth={5} />
      ) : (
        <g>
          <path d="M 116 226 C 108 160 146 116 200 114 C 254 116 292 160 284 226 C 276 196 262 180 240 172 C 210 164 186 164 160 172 C 138 180 124 196 116 226 Z" fill="#161210" stroke={INK} strokeWidth={5} />
          {/* flag headband */}
          <path d="M 114 190 Q 200 170 286 190 L 286 202 Q 200 182 114 202 Z" fill="#ce1126" stroke={INK} strokeWidth={2} />
          <path d="M 114 202 Q 200 182 286 202 L 286 214 Q 200 194 114 214 Z" fill="#fff" stroke={INK} strokeWidth={2} />
          <path d="M 114 214 Q 200 194 286 214 L 286 226 Q 200 206 114 226 Z" fill="#111" stroke={INK} strokeWidth={2} />
        </g>
      )}
      <Brow color="#120c0a" y={woman ? 234 : 244} dx={38} w={woman ? 6 : 9} tilt={mood === "stern" ? 6 : 0} len={22} />
      <Eyes open={open} px={look * 4} iris="#1e140c" y={woman ? 258 : 266} dx={38} rx={13} mood={mood} />
      <MubNose y={woman ? 262 : 264} skin={SKIN} />
      {!woman && seed % 2 === 0 && <path d="M 168 344 C 180 336 192 336 200 340 C 208 336 220 336 232 344 C 224 352 212 350 200 348 C 188 350 176 352 168 344 Z" fill="#161210" stroke={INK} strokeWidth={2.5} />}
      <Mouth m={cl(Math.max(talk, 0))} y={366} w={16} mood={mood} />
    </Box>
  );
};

// newspaper editor -----------------------------------------------------------------------------------------------------------------
export const Journalist: React.FC<Base & { mood?: Mood }> = ({ mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#c8946e", SHADE = "#a2704c";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#4a4a52" slim />
      <path d={torsoPath(true)} fill="#6a6258" stroke={INK} strokeWidth={LINE} />
      <path d="M 170 402 L 200 476 L 230 402 Z" fill="#dce4ee" stroke={INK} strokeWidth={4} />
      <path d="M 160 400 L 146 470 L 184 462 L 200 520 Z M 240 400 L 254 470 L 216 462 L 200 520 Z" fill="#5a5248" stroke={INK} strokeWidth={4} />
      <Arms color="#6a6258" skin={SKIN} wave={wave} slim />
      {/* notebook + pen */}
      <g transform="translate(80 560) rotate(-12)"><rect width={60} height={80} fill="#f8f4e8" stroke={INK} strokeWidth={3} />{[16, 30, 44, 58].map((y) => <path key={y} d={`M 8 ${y} h 44`} stroke="#9aa" strokeWidth={2} />)}</g>
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={92} y={276} />
      <path d="M 200 122 C 258 122 290 166 290 234 C 290 300 282 346 262 378 C 246 404 224 414 200 414 C 176 414 154 404 138 378 C 118 346 110 300 110 234 C 110 166 142 122 200 122 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* thick wavy hair, grey streaks */}
      <path d="M 108 230 C 96 150 140 100 200 98 C 262 100 306 150 292 230 C 290 196 278 172 256 160 C 224 148 176 148 144 160 C 122 172 110 196 108 230 Z" fill="#2a2622" stroke={INK} strokeWidth={5} />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${150 + i * 40} 112 q 14 20 4 44`} stroke="#8a8680" strokeWidth={4} fill="none" />)}
      <Brow color="#1a1410" y={240} dx={40} w={8} tilt={mood === "stern" ? 6 : 0} len={22} />
      <Eyes open={open} px={look * 4} iris="#2a1a10" y={264} dx={40} rx={12} mood={mood} />
      <g fill="none" stroke="#3a2a1a" strokeWidth={6}><rect x={128} y={244} width={58} height={42} rx={10} /><rect x={214} y={244} width={58} height={42} rx={10} /><path d="M 186 260 Q 200 252 214 260" /></g>
      <MubNose y={264} skin={SKIN} />
      <Mouth m={cl(talk)} y={366} w={16} mood={mood} />
    </Box>
  );
};

// Abdel Fattah el-Sisi, 2020 -----------------------------------------------------------------------------------------------------------
export const Sisi: React.FC<Base & { mood?: Mood; salute?: boolean }> = ({ mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#c8946e", SHADE = "#a2704c";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#1e2028" />
      <Suit jacket="#22252e" lapel="#1a1d24" tie="#3a3a46" />
      <Arms color="#22252e" skin={SKIN} wave={wave} cuff="#f4f4f0" />
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={96} y={274} />
      {/* oval face, rounded chin */}
      <path d="M 200 118 C 262 118 294 164 294 234 C 294 304 286 350 264 382 C 248 406 226 416 200 416 C 174 416 152 406 136 382 C 114 350 106 304 106 234 C 106 164 138 118 200 118 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* short greying hair, receding at the temples */}
      <path d="M 108 232 C 98 152 138 104 200 102 C 262 104 302 152 292 232 C 288 200 282 182 272 170 C 262 158 250 152 236 150 C 214 146 186 146 164 150 C 150 152 138 158 128 170 C 118 182 112 200 108 232 Z" fill="#3a3632" stroke={INK} strokeWidth={5} />
      <path d="M 112 228 C 112 200 118 184 128 172 L 132 234 Z M 288 228 C 288 200 282 184 272 172 L 268 234 Z" fill="#8a8680" />
      <path d="M 156 186 Q 200 176 244 186" stroke={SHADE} strokeWidth={2.5} fill="none" opacity={0.6} />
      <Brow color="#1e1a16" y={240} dx={40} w={9} tilt={mood === "stern" ? 6 : 2} len={24} arch={4} />
      {/* narrow eyes */}
      <Eyes open={open * 0.7} px={look * 4} iris="#2a1a10" y={264} dx={40} rx={13} lid={1.2} mood={mood} />
      <MubNose y={262} skin={SKIN} />
      <path d="M 148 326 Q 140 352 154 372 M 252 326 Q 260 352 246 372" stroke={SHADE} strokeWidth={3} fill="none" />
      {/* trim moustache, greying */}
      <path d="M 164 344 C 178 334 192 334 200 339 C 208 334 222 334 236 344 C 226 354 212 352 200 349 C 188 352 174 354 164 344 Z" fill="#3a3632" stroke={INK} strokeWidth={2.5} />
      <Mouth m={cl(talk)} y={368} w={18} mood={mood === "neutral" ? "smile" : mood} />
    </Box>
  );
};
