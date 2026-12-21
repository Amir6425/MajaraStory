import React from "react";
import { Almond, Arms, Blush, Legs, Mouth, Suit, torsoPath } from "./SyriaCast";

// Cast for the Eli Cohen video (rebuilt from uploads/references/eli-cohen-characters.webp).
// Same 400x800 box as the other rigs (feet at y≈766); all take blink/talk/look/wave/height.
//   Eli         — Eli Cohen: thick black hair swept up and back, heavy black moustache, strong straight brows.
//                 variant "suit" (dark grey suit, striped tie), "golan" (brown check jacket, navy tie),
//                 "damascus" (white short-sleeved shirt, wristwatch), "radio" (the same with headphones),
//                 "prison" (grey prison uniform with a number tag, stubble, sad brows).
//   Nadia       — Nadia Cohen: dark hair pinned up, small earrings, navy dress with a white collar.
//   AminHafiz   — Amin al-Hafiz: grey hair, an older lined face; variant "uniform" (red collar tabs) or "suit".
//   SyrOfficer  — a Syrian officer in the peaked cap with the red band; seed 0/1 = two faces,
//                 shades = the Suwaydani look (dark glasses).
//   SyrSoldier  — a Syrian soldier: steel helmet, small moustache, rifle across the chest.

const INK = "#1d1512";
const LINE = 6;
type Base = { blink?: number; talk?: number; look?: number; wave?: number; height?: number };
type Mood = "neutral" | "smile" | "stern" | "scared" | "sad";
const cl = (v: number) => Math.min(1, Math.max(0, v));
const m4 = (m: Mood): "neutral" | "smile" | "stern" | "scared" => (m === "sad" ? "neutral" : m);

const Box: React.FC<{ height: number; children: React.ReactNode }> = ({ height, children }) => (
  <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>{children}</svg>
);
export const Neck: React.FC<{ skin: string; y0?: number }> = ({ skin, y0 = 352 }) => (
  <path d={`M 172 ${y0} L 172 406 L 228 406 L 228 ${y0} Z`} fill={skin} stroke={INK} strokeWidth={4} />
);
export const Ears: React.FC<{ skin: string; y?: number; x0?: number; x1?: number }> = ({ skin, y = 228, x0 = 112, x1 = 288 }) => (
  <g>
    {[x0, x1].map((x, i) => {
      const f = i ? 1 : -1;
      return (
        <g key={x}>
          <path d={`M ${x} ${y} C ${x + f * 24} ${y - 16} ${x + f * 30} ${y + 38} ${x + f * 8} ${y + 60} C ${x + f * 2} ${y + 62} ${x} ${y + 56} ${x} ${y + 50} Z`} fill={skin} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d={`M ${x + f * 7} ${y + 10} C ${x + f * 19} ${y + 12} ${x + f * 18} ${y + 38} ${x + f * 7} ${y + 48}`} fill="none" stroke={INK} strokeWidth={2.5} opacity={0.5} />
        </g>
      );
    })}
  </g>
);
// the long narrow nose of the reference: two side lines and a rounded tip
export const Nose: React.FC<{ y0?: number; y1?: number; w?: number }> = ({ y0 = 240, y1 = 300, w = 15 }) => (
  <g fill="none" stroke={INK} strokeLinecap="round" strokeLinejoin="round">
    <path d={`M 194 ${y0} C 192 ${y0 + 24} ${200 - w} ${y1 - 18} ${200 - w - 2} ${y1 - 2} C ${200 - w - 4} ${y1 + 8} ${200 - w * 0.4} ${y1 + 10} 200 ${y1 + 6} C ${200 + w * 0.4} ${y1 + 10} ${200 + w + 4} ${y1 + 8} ${200 + w + 2} ${y1 - 2} C ${200 + w} ${y1 - 18} 208 ${y0 + 24} 206 ${y0}`} strokeWidth={3.8} />
  </g>
);
export const Moustache: React.FC<{ y: number; w?: number; color?: string; thin?: boolean }> = ({ y, w = 40, color = "#161210", thin }) => thin ? (
  <path d={`M ${200 - w * 0.6} ${y + 4} C ${200 - w * 0.4} ${y - 6} ${200 - 6} ${y - 6} 200 ${y - 2} C ${206} ${y - 6} ${200 + w * 0.4} ${y - 6} ${200 + w * 0.6} ${y + 4} C ${200 + w * 0.3} ${y + 2} 200 ${y + 2} 200 ${y + 2} C 200 ${y + 2} ${200 - w * 0.3} ${y + 2} ${200 - w * 0.6} ${y + 4} Z`} fill={color} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
) : (
  <path d={`M ${200 - w} ${y + 10} C ${200 - w + 4} ${y - 8} ${200 - 14} ${y - 12} 200 ${y - 6} C ${214} ${y - 12} ${200 + w - 4} ${y - 8} ${200 + w} ${y + 10} C ${200 + w * 0.5} ${y + 4} ${200 + 10} ${y + 6} 200 ${y + 8} C ${200 - 10} ${y + 6} ${200 - w * 0.5} ${y + 4} ${200 - w} ${y + 10} Z`} fill={color} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
);
export const Brows: React.FC<{ color: string; y: number; mood: Mood; w?: number; dx?: number }> = ({ color, y, mood, w = 9, dx = 40 }) => {
  const inner = mood === "stern" ? 6 : mood === "sad" || mood === "scared" ? -8 : 0; // inner end of the brow
  return (
    <g stroke={color} strokeWidth={w} strokeLinecap="round" fill="none">
      <path d={`M ${200 - dx - 26} ${y + 2} Q ${200 - dx} ${y - 6} ${200 - dx + 22} ${y + inner}`} />
      <path d={`M ${200 + dx + 26} ${y + 2} Q ${200 + dx} ${y - 6} ${200 + dx - 22} ${y + inner}`} />
    </g>
  );
};
export const ShirtCollar: React.FC = () => (
  <path d="M 164 392 L 200 414 L 236 392 L 238 406 L 200 424 L 162 406 Z" fill="#f4f4f0" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
);

// Eli Cohen --------------------------------------------------------------------------------------------------
export const Eli: React.FC<Base & { variant?: "suit" | "golan" | "damascus" | "radio" | "prison"; mood?: Mood }> = ({ variant = "suit", mood, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#e0b084", SHADE = "#c08e64";
  const prison = variant === "prison", shirt = variant === "damascus" || variant === "radio";
  const md: Mood = mood ?? (prison ? "sad" : "neutral");
  const open = 1 - cl(blink);
  const id = `eli-${variant}`;
  return (
    <Box height={height}>
      {variant === "suit" && (
        <g>
          <Legs color="#34363c" />
          <Suit jacket="#4a4c52" lapel="#3c3e44" tie="#2a2c34" />
          <path d="M 196 432 L 206 428 M 194 456 L 208 450 M 192 480 L 210 474" stroke="#9a9ca4" strokeWidth={2.5} />
          <Arms color="#4a4c52" skin={SKIN} wave={wave} cuff="#f4f4f0" />
        </g>
      )}
      {variant === "golan" && (
        <g>
          <Legs color="#4a4640" />
          <defs><clipPath id={`${id}-t`}><path d={torsoPath()} /></clipPath></defs>
          <Suit jacket="#8e7a5c" lapel="#7e6a4e" tie="#22345e" />
          <g clipPath={`url(#${id}-t)`} stroke="#5e4c36" strokeWidth={2} opacity={0.55}>
            {Array.from({ length: 12 }, (_, i) => <path key={`v${i}`} d={`M ${92 + i * 20} 396 V 680`} />)}
            {Array.from({ length: 15 }, (_, i) => <path key={`h${i}`} d={`M 86 ${400 + i * 20} H 314`} />)}
          </g>
          {/* redraw shirt, tie and lapels over the check */}
          <path d="M 170 402 L 200 500 L 230 402 Z" fill="#f4f4f0" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 191 412 L 209 412 L 204 426 L 196 426 Z M 196 426 L 204 426 L 212 500 L 200 516 L 188 500 Z" fill="#22345e" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <path d="M 166 402 L 150 470 L 182 458 L 200 528 Z M 234 402 L 250 470 L 218 458 L 200 528 Z" fill="#7e6a4e" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 242 486 L 248 476 L 256 486" fill="#f4f4f0" stroke={INK} strokeWidth={2} />
          {[560, 610].map((y) => <circle key={y} cx={208} cy={y} r={5} fill="#111" />)}
          <path d={torsoPath()} fill="none" stroke={INK} strokeWidth={LINE} />
          <Arms color="#8e7a5c" skin={SKIN} wave={wave} cuff="#f4f4f0" />
        </g>
      )}
      {shirt && (
        <g>
          <Legs color="#8a8a88" shoe="#4a2e1e" />
          <path d={torsoPath()} fill="#f6f4ee" stroke={INK} strokeWidth={LINE} />
          <path d="M 200 420 V 670" stroke={INK} strokeWidth={2} opacity={0.35} />
          {[450, 500, 550, 600, 645].map((y) => <circle key={y} cx={200} cy={y} r={4} fill="#fff" stroke={INK} strokeWidth={1.5} />)}
          <rect x={222} y={450} width={36} height={32} rx={2} fill="none" stroke={INK} strokeWidth={2.5} opacity={0.6} />
          <path d="M 120 676 Q 200 664 280 676" stroke={INK} strokeWidth={2} fill="none" opacity={0.4} />
          {/* bare forearms, short sleeves */}
          <Arms color={SKIN} skin={SKIN} wave={wave} />
          <path d="M 296 462 Q 314 494 312 528" stroke="#f6f4ee" strokeWidth={42} fill="none" strokeLinecap="round" />
          <path d="M 296 462 Q 314 494 312 528" stroke={INK} strokeWidth={3} fill="none" opacity={0.3} />
          <g transform={`rotate(${wave * 150} 104 470)`}>
            <path d="M 104 462 Q 86 494 88 528" stroke="#f6f4ee" strokeWidth={42} fill="none" strokeLinecap="round" />
            <path d="M 104 462 Q 86 494 88 528" stroke={INK} strokeWidth={3} fill="none" opacity={0.3} />
            {/* the wristwatch */}
            <rect x={78} y={590} width={22} height={16} rx={4} fill="#d4af37" stroke={INK} strokeWidth={2.5} />
            <circle cx={89} cy={598} r={4} fill="#f4f4f0" />
          </g>
          <path d="M 166 398 L 200 430 L 234 398 L 240 414 L 200 440 L 160 414 Z" fill="#f6f4ee" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        </g>
      )}
      {prison && (
        <g>
          <Legs color="#7c7e7a" />
          <path d={torsoPath()} fill="#8a8c88" stroke={INK} strokeWidth={LINE} />
          <path d="M 200 412 V 672" stroke={INK} strokeWidth={2.5} opacity={0.4} />
          <rect x={224} y={448} width={52} height={32} rx={3} fill="#eeeee8" stroke={INK} strokeWidth={3} />
          <path d="M 232 460 H 268 M 232 470 H 256" stroke={INK} strokeWidth={2.5} />
          <Arms color="#8a8c88" skin={SKIN} wave={wave} />
          <path d="M 170 398 L 200 420 L 230 398" fill="none" stroke={INK} strokeWidth={3} />
        </g>
      )}
      <Neck skin={SHADE} />
      {(variant === "suit" || variant === "golan") && <ShirtCollar />}
      <Ears skin={SKIN} />
      <path d="M 200 116 C 262 116 292 162 292 226 C 292 298 266 368 200 394 C 134 368 108 298 108 226 C 108 162 138 116 200 116 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {prison && <path d="M 122 300 C 140 360 170 384 200 390 C 230 384 260 360 278 300 C 260 340 240 330 200 336 C 160 330 140 340 122 300 Z" fill="#6a5a4a" opacity={0.28} />}
      {/* thick black hair swept up and back */}
      <path d="M 106 230 C 94 146 132 80 204 78 C 276 78 312 136 294 230 C 290 196 284 172 274 158 C 244 150 170 150 128 162 C 118 178 110 202 106 230 Z" fill="#1c1816" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 140 112 Q 200 92 264 112 M 130 132 Q 200 110 276 134 M 126 150 Q 200 128 282 152" stroke="#5a524c" strokeWidth={2.5} fill="none" />
      {variant === "radio" && (
        <g>
          <path d="M 98 236 C 86 120 140 66 200 66 C 260 66 314 120 302 236" stroke="#2a2a2c" strokeWidth={9} fill="none" />
          <rect x={86} y={214} width={36} height={60} rx={12} fill="#2e2e32" stroke={INK} strokeWidth={4} />
          <rect x={278} y={214} width={36} height={60} rx={12} fill="#2e2e32" stroke={INK} strokeWidth={4} />
          <path d="M 104 274 C 108 320 130 340 166 340" stroke="#2a2a2c" strokeWidth={3.5} fill="none" />
        </g>
      )}
      <Brows color="#1a1614" y={216} mood={md} />
      <Almond x={160} y={244} w={30} h={10} droop={2} f={-1} iris="#3a2618" px={look * 3} lid={0.2} id={`${id}-el`} open={open} />
      <Almond x={240} y={244} w={30} h={10} droop={2} f={1} iris="#3a2618" px={look * 3} lid={0.2} id={`${id}-er`} open={open} />
      <path d="M 146 262 Q 160 268 176 262 M 254 262 Q 240 268 224 262" stroke={INK} strokeWidth={2} fill="none" opacity={0.3} />
      <Nose y0={240} y1={300} w={14} />
      <path d="M 176 310 Q 164 326 170 346 M 224 310 Q 236 326 230 346" stroke={SHADE} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.6} />
      <Moustache y={318} w={42} />
      {cl(talk) > 0.05 ? <Mouth m={cl(talk)} y={340} w={16} /> : (
        md === "smile" ? <Mouth m={0} y={340} w={18} mood="smile" /> :
          <path d={`M 184 ${md === "sad" ? 344 : 342} Q 200 ${md === "sad" ? 338 : 346} 216 ${md === "sad" ? 344 : 342}`} stroke="#9a5a4a" strokeWidth={3.5} fill="none" strokeLinecap="round" />
      )}
    </Box>
  );
};

// Nadia Cohen ------------------------------------------------------------------------------------------------
export const Nadia: React.FC<Base & { mood?: Mood }> = ({ mood = "smile", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#f2d4b8", SHADE = "#d8b494";
  const open = 1 - cl(blink);
  const DRESS = "#24385e";
  return (
    <Box height={height}>
      <g stroke={SKIN} strokeWidth={15} strokeLinecap="round"><path d="M 182 690 L 180 756 M 218 690 L 220 756" /></g>
      <g stroke={INK} strokeWidth={2} opacity={0.3}><path d="M 182 690 L 180 756 M 218 690 L 220 756" /></g>
      <g fill="#1a1a1a" stroke={INK} strokeWidth={2}><ellipse cx={176} cy={764} rx={18} ry={8} /><ellipse cx={224} cy={764} rx={18} ry={8} /></g>
      {/* the flared skirt and the bodice */}
      <path d="M 120 580 L 280 580 L 318 704 Q 200 716 82 704 Z" fill={DRESS} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 200 400 C 280 400 300 480 292 590 L 108 590 C 100 480 120 400 200 400 Z" fill={DRESS} stroke={INK} strokeWidth={LINE} />
      <path d="M 112 578 H 288" stroke="#1a2a48" strokeWidth={10} />
      <path d="M 160 620 L 150 700 M 240 620 L 250 700" stroke="#1a2a48" strokeWidth={2.5} opacity={0.6} />
      <Arms color={DRESS} skin={SKIN} wave={wave} slim />
      <path d="M 176 360 L 176 404 L 224 404 L 224 360 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      {/* the round white collar */}
      <path d="M 166 400 Q 182 424 200 410 Q 218 424 234 400 Q 220 396 200 404 Q 180 396 166 400 Z" fill="#f8f6f0" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      {/* hair behind: falls to the jaw on both sides */}
      <path d="M 104 290 C 84 160 130 92 200 92 C 270 92 316 160 296 290 C 290 296 280 296 276 290 L 124 290 C 120 296 110 296 104 290 Z" fill="#1e1814" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 200 136 C 256 136 282 176 282 230 C 282 296 256 356 200 380 C 144 356 118 296 118 230 C 118 176 144 136 200 136 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* hair on top, parted, pinned up */}
      <path d="M 118 236 C 112 168 146 120 200 120 C 254 120 288 168 282 236 C 276 200 262 176 240 166 C 220 172 200 168 186 158 C 164 168 132 186 118 236 Z" fill="#1e1814" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 150 140 Q 176 130 196 140 M 212 140 Q 240 132 262 150" stroke="#4a3e36" strokeWidth={2.5} fill="none" />
      {/* earrings */}
      <circle cx={114} cy={290} r={6} fill="#f4f4f0" stroke={INK} strokeWidth={2} />
      <circle cx={286} cy={290} r={6} fill="#f4f4f0" stroke={INK} strokeWidth={2} />
      <g stroke="#3a2e26" strokeWidth={4} strokeLinecap="round" fill="none"><path d="M 142 222 Q 160 214 182 220" /><path d="M 258 222 Q 240 214 218 220" /></g>
      <Almond x={162} y={244} w={28} h={9} droop={2} f={-1} iris="#4a3020" px={look * 3} lid={0.1} id="nadia-el" open={open} />
      <Almond x={238} y={244} w={28} h={9} droop={2} f={1} iris="#4a3020" px={look * 3} lid={0.1} id="nadia-er" open={open} />
      <path d="M 146 236 l -6 -6 M 254 236 l 6 -6" stroke={INK} strokeWidth={2.5} strokeLinecap="round" />
      <Nose y0={242} y1={296} w={11} />
      <Blush y={300} dx={52} o={0.35} />
      {cl(talk) > 0.05 ? <Mouth m={cl(talk)} y={330} w={13} /> : (
        mood === "smile" ? (
          <g>
            <path d="M 186 328 Q 200 338 214 328" stroke="#b8404a" strokeWidth={5} fill="none" strokeLinecap="round" />
            <path d="M 184 326 l -3 -2 M 216 326 l 3 -2" stroke={INK} strokeWidth={2} strokeLinecap="round" />
          </g>
        ) : <Mouth m={0} y={330} w={13} mood={m4(mood)} lip="#b8404a" />
      )}
    </Box>
  );
};

// Syrian uniform pieces -------------------------------------------------------------------------------------------
const OLIVE = "#7d7448", OLIVE_D = "#665e38";
const Uniform: React.FC<{ skin: string; wave: number; tabs?: boolean; boards?: boolean }> = ({ skin, wave, tabs, boards = true }) => (
  <g>
    <Legs color={OLIVE_D} />
    <path d={torsoPath()} fill={OLIVE} stroke={INK} strokeWidth={LINE} />
    <path d="M 200 418 V 672" stroke={OLIVE_D} strokeWidth={3} />
    {[450, 500, 560, 620].map((y) => <circle key={y} cx={200} cy={y} r={4.5} fill="#c8a83a" stroke={INK} strokeWidth={1.5} />)}
    {[[134, 452], [222, 452]].map(([x, y], i) => (
      <g key={i}>
        <rect x={x} y={y} width={44} height={36} rx={3} fill="none" stroke={OLIVE_D} strokeWidth={3} />
        <path d={`M ${x} ${y + 12} H ${x + 44}`} stroke={OLIVE_D} strokeWidth={3} />
      </g>
    ))}
    {/* belt with a brass buckle */}
    <path d="M 92 604 Q 200 616 308 604" stroke="#5a4426" strokeWidth={16} fill="none" />
    <rect x={188} y={598} width={24} height={20} fill="#d4af37" stroke={INK} strokeWidth={2.5} />
    <Arms color={OLIVE} skin={skin} wave={wave} />
    {/* shoulder boards: little pips; tabs = the red general's collar patches */}
    {boards && !tabs && [[118, 420], [282, 420]].map(([x, y], i) => (
      <g key={i} transform={`rotate(${i ? 18 : -18} ${x} ${y})`}>
        <rect x={x - 26} y={y - 9} width={52} height={18} rx={6} fill={OLIVE_D} stroke={INK} strokeWidth={3} />
        {[-12, 0, 12].map((d) => <circle key={d} cx={x + d} cy={y} r={3.5} fill="#e8c23a" />)}
      </g>
    ))}
    {tabs && [[132, 418], [268, 418]].map(([x, y], i) => (
      <g key={i} transform={`rotate(${i ? 22 : -22} ${x} ${y})`}>
        <rect x={x - 30} y={y - 12} width={60} height={24} rx={4} fill="#c4161c" stroke={INK} strokeWidth={3} />
        <path d={`M ${x - 20} ${y} H ${x + 20}`} stroke="#e8c23a" strokeWidth={4} />
      </g>
    ))}
    <path d="M 160 392 L 168 414 L 232 414 L 240 392 Q 200 406 160 392 Z" fill={OLIVE} stroke={INK} strokeWidth={4} />
    <path d="M 178 410 L 200 430 L 222 410" fill="none" stroke={INK} strokeWidth={3} />
  </g>
);
const PeakedCap: React.FC = () => (
  <g>
    <path d="M 104 192 C 90 108 150 76 206 76 C 270 76 316 112 296 192 Z" fill={OLIVE} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <rect x={110} y={164} width={180} height={28} fill="#c4161c" stroke={INK} strokeWidth={4} />
    <path d="M 108 192 C 140 226 260 226 292 192 C 260 208 140 208 108 192 Z" fill="#1a1a16" stroke={INK} strokeWidth={4} />
    {/* the gold cap badge */}
    <path d="M 200 122 L 214 134 L 212 156 L 188 156 L 186 134 Z" fill="#e8c23a" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
  </g>
);

// Amin al-Hafiz --------------------------------------------------------------------------------------------------
export const AminHafiz: React.FC<Base & { variant?: "uniform" | "suit"; mood?: Mood }> = ({ variant = "uniform", mood, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#e6b892", SHADE = "#c8966e";
  const md: Mood = mood ?? (variant === "uniform" ? "smile" : "neutral");
  const open = 1 - cl(blink);
  const id = `amin-${variant}`;
  return (
    <Box height={height}>
      {variant === "uniform" ? <Uniform skin={SKIN} wave={wave} tabs /> : (
        <g>
          <Legs color="#1a1e2a" />
          <Suit jacket="#22283a" lapel="#1a2030" tie="#121418" />
          <Arms color="#22283a" skin={SKIN} wave={wave} cuff="#f4f4f0" />
        </g>
      )}
      <Neck skin={SHADE} y0={360} />
      {variant === "suit" && <ShirtCollar />}
      <Ears skin={SKIN} y={236} x0={106} x1={294} />
      <path d="M 200 120 C 266 120 296 168 296 234 C 296 304 268 372 200 396 C 132 372 104 304 104 234 C 104 168 134 120 200 120 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* grey hair combed back, darker streaks */}
      <path d="M 104 234 C 92 150 132 90 200 90 C 268 90 308 150 296 234 C 292 200 286 178 276 166 C 240 154 160 154 124 166 C 114 178 108 200 104 234 Z" fill="#a8a8a6" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 140 118 Q 200 100 262 118 M 130 138 Q 200 118 274 140 M 126 156 Q 200 136 280 158" stroke="#7a7a78" strokeWidth={2.5} fill="none" />
      <path d="M 156 182 Q 200 176 244 182 M 164 198 Q 200 194 236 198" stroke={SHADE} strokeWidth={2.4} fill="none" />
      <Brows color="#6a625a" y={224} mood={md} w={7} />
      <Almond x={160} y={250} w={30} h={md === "smile" ? 7 : 9} droop={3} f={-1} iris="#4a3a2a" px={look * 3} lid={0.4} id={`${id}-el`} open={open} />
      <Almond x={240} y={250} w={30} h={md === "smile" ? 7 : 9} droop={3} f={1} iris="#4a3a2a" px={look * 3} lid={0.4} id={`${id}-er`} open={open} />
      <path d="M 144 268 Q 160 276 178 268 M 256 268 Q 240 276 222 268 M 124 252 l -8 -4 M 124 262 l -9 0 M 276 252 l 8 -4 M 276 262 l 9 0" stroke={INK} strokeWidth={2} fill="none" opacity={0.35} />
      <Nose y0={248} y1={306} w={16} />
      <path d="M 174 312 Q 158 332 164 360 M 226 312 Q 242 332 236 360" stroke={SHADE} strokeWidth={3.4} fill="none" strokeLinecap="round" />
      {cl(talk) > 0.05 ? <Mouth m={cl(talk)} y={346} w={18} /> : md === "smile"
        ? <path d="M 178 340 Q 200 356 222 340 Q 200 348 178 340 Z" fill="#fff" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
        : <path d="M 180 346 Q 200 344 220 346" stroke="#9a5a4a" strokeWidth={3.5} fill="none" strokeLinecap="round" />}
    </Box>
  );
};

// a Syrian officer (peaked cap); shades = Suwaydani ----------------------------------------------------------------
export const SyrOfficer: React.FC<Base & { seed?: number; shades?: boolean; mood?: Mood }> = ({ seed = 0, shades, mood = "stern", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = shades ? "#d4a27a" : ["#e2b48a", "#c08a62"][seed % 2], SHADE = shades ? "#b4825c" : ["#c4946a", "#a06e48"][seed % 2];
  const open = 1 - cl(blink);
  const id = `syo${seed}${shades ? "s" : ""}`;
  return (
    <Box height={height}>
      <Uniform skin={SKIN} wave={wave} />
      <path d="M 172 356 L 172 400 L 228 400 L 228 356 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      <Ears skin={SKIN} y={238} x0={114} x1={286} />
      <path d="M 200 150 C 262 150 288 188 288 244 C 288 306 264 362 200 386 C 136 362 112 306 112 244 C 112 188 138 150 200 150 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <PeakedCap />
      {shades ? (
        <g>
          <path d="M 120 240 H 280" stroke={INK} strokeWidth={4} />
          <path d="M 128 236 H 190 Q 188 274 158 274 Q 128 274 128 236 Z M 210 236 H 272 Q 272 274 242 274 Q 212 274 210 236 Z" fill="#141414" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <path d="M 140 246 l 14 -6 M 222 246 l 14 -6" stroke="#5a5a5a" strokeWidth={3} strokeLinecap="round" />
        </g>
      ) : (
        <g>
          <Brows color="#1e1814" y={232} mood={mood} w={8} />
          <Almond x={162} y={254} w={28} h={9} droop={1} f={-1} iris="#3a2618" px={look * 3} lid={0.2} id={`${id}-el`} open={open} />
          <Almond x={238} y={254} w={28} h={9} droop={1} f={1} iris="#3a2618" px={look * 3} lid={0.2} id={`${id}-er`} open={open} />
        </g>
      )}
      <Nose y0={250} y1={302} w={14} />
      <Moustache y={322} w={shades ? 22 : 30} thin={shades} />
      {cl(talk) > 0.05 ? <Mouth m={cl(talk)} y={344} w={14} /> : <path d="M 186 344 Q 200 342 214 344" stroke="#8a4a3a" strokeWidth={3.5} fill="none" strokeLinecap="round" />}
    </Box>
  );
};

// a Syrian soldier: steel helmet, rifle across the chest ----------------------------------------------------------
export const SyrSoldier: React.FC<Base & { seed?: number; mood?: Mood; rifle?: boolean }> = ({ seed = 0, mood = "stern", rifle = true, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = ["#e0b48c", "#d2a47a", "#c69468"][seed % 3], SHADE = "#b4865e";
  const open = 1 - cl(blink);
  return (
    <Box height={height}>
      <Uniform skin={SKIN} wave={wave} boards={false} />
      {rifle && (
        <g transform="translate(196 520) rotate(-36)">
          <rect x={-170} y={-8} width={120} height={22} rx={5} fill="#6b4a2e" stroke={INK} strokeWidth={4} />
          <rect x={-56} y={-6} width={200} height={16} rx={3} fill="#2a2622" stroke={INK} strokeWidth={3.5} />
          <path d="M 10 10 Q 18 40 6 60 L 24 64 Q 36 40 28 10 Z" fill="#2a2622" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <rect x={60} y={-12} width={50} height={10} rx={3} fill="#6b4a2e" stroke={INK} strokeWidth={3} />
        </g>
      )}
      <path d="M 172 356 L 172 400 L 228 400 L 228 356 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      <Ears skin={SKIN} y={240} x0={114} x1={286} />
      <path d="M 200 150 C 262 150 288 188 288 244 C 288 306 264 362 200 386 C 136 362 112 306 112 244 C 112 188 138 150 200 150 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* the steel helmet with a lip */}
      <path d="M 108 206 C 100 118 150 82 200 82 C 250 82 300 118 292 206 Z" fill="#5e6a3e" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 92 210 Q 200 192 308 210 L 304 222 Q 200 206 96 222 Z" fill="#525e36" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 150 106 Q 186 92 222 96" stroke="#8a9662" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />
      <Brows color="#2a2018" y={238} mood={mood} w={7} />
      <Almond x={162} y={258} w={28} h={9} droop={1} f={-1} iris="#3a2618" px={look * 3} lid={0.2} id={`sys${seed}-el`} open={open} />
      <Almond x={238} y={258} w={28} h={9} droop={1} f={1} iris="#3a2618" px={look * 3} lid={0.2} id={`sys${seed}-er`} open={open} />
      <path d="M 150 300 Q 160 330 180 344 M 250 300 Q 240 330 220 344" stroke={SHADE} strokeWidth={2.5} fill="none" opacity={0.6} />
      <Nose y0={254} y1={304} w={13} />
      <Moustache y={322} w={20} thin />
      {cl(talk) > 0.05 ? <Mouth m={cl(talk)} y={344} w={14} /> : <path d="M 188 344 Q 200 342 212 344" stroke="#8a4a3a" strokeWidth={3.5} fill="none" strokeLinecap="round" />}
    </Box>
  );
};

// a guest in a suit (Buenos Aires friends, party guests): look 0 = bald, 1 = glasses and grey hair, 2 = dark hair
export const Guest: React.FC<Base & { seed?: number; mood?: Mood }> = ({ seed = 0, mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const k = seed % 3;
  const SKIN = ["#d6a27a", "#ecc4a0", "#e2b48c"][k], SHADE = ["#b8845e", "#cfa080", "#c4946a"][k];
  const jacket = ["#5a4a3a", "#4a5058", "#2e3446"][k];
  const open = 1 - cl(blink);
  return (
    <Box height={height}>
      <Legs color={["#4a3e32", "#3e444c", "#24283a"][k]} />
      <Suit jacket={jacket} lapel={jacket} tie={["#2a3a6a", "#6a2a2a", "#1a1a1a"][k]} />
      <Arms color={jacket} skin={SKIN} wave={wave} cuff="#f4f4f0" />
      <Neck skin={SHADE} />
      <ShirtCollar />
      <Ears skin={SKIN} y={236} />
      <path d="M 200 128 C 262 128 290 170 290 232 C 290 300 264 366 200 390 C 136 366 110 300 110 232 C 110 170 138 128 200 128 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {k === 0 && <path d="M 112 232 C 110 200 116 184 124 174 M 288 232 C 290 200 284 184 276 174" stroke="#3a2a20" strokeWidth={12} strokeLinecap="round" fill="none" />}
      {k === 1 && <path d="M 112 220 C 104 150 146 112 200 112 C 254 112 296 150 288 220 C 280 190 266 170 246 162 C 214 156 186 156 154 162 C 134 170 120 190 112 220 Z" fill="#a8a8a4" stroke={INK} strokeWidth={4} />}
      {k === 2 && <path d="M 110 224 C 100 146 140 106 200 106 C 260 106 300 146 290 224 C 284 190 272 170 256 160 C 220 152 180 152 144 160 C 128 170 116 190 110 224 Z" fill="#2a2018" stroke={INK} strokeWidth={4} />}
      <Brows color={k === 1 ? "#7a7672" : "#2a2018"} y={228} mood={mood} w={7} />
      <Almond x={162} y={252} w={28} h={9} droop={2} f={-1} iris="#3a2618" px={look * 3} lid={0.2} id={`gst${seed}-el`} open={open} />
      <Almond x={238} y={252} w={28} h={9} droop={2} f={1} iris="#3a2618" px={look * 3} lid={0.2} id={`gst${seed}-er`} open={open} />
      {k === 1 && <g fill="none" stroke="#2a2a2a" strokeWidth={4}><circle cx={162} cy={252} r={24} /><circle cx={238} cy={252} r={24} /><path d="M 186 250 H 214" /></g>}
      <Nose y0={250} y1={304} w={14} />
      {k === 2 && <Moustache y={322} w={26} />}
      {cl(talk) > 0.05 ? <Mouth m={cl(talk)} y={340} w={15} /> : mood === "smile" ? <Mouth m={0} y={340} w={16} mood="smile" /> : <path d="M 186 342 Q 200 346 214 342" stroke="#8a4a3a" strokeWidth={3.5} fill="none" strokeLinecap="round" />}
    </Box>
  );
};

// a small child in a white shirt
export const Kid: React.FC<Base & { seed?: number }> = ({ seed = 0, blink = 0, look = 0, height = 800 }) => {
  const SKIN = ["#f0caa8", "#e6bc96", "#f2d0b0"][seed % 3];
  const open = 1 - cl(blink);
  return (
    <Box height={height}>
      <g stroke="#7a7a78" strokeWidth={26} strokeLinecap="round"><path d="M 176 640 L 174 756 M 224 640 L 226 756" /></g>
      <g fill="#2a2420" stroke={INK} strokeWidth={2}><ellipse cx={168} cy={764} rx={24} ry={10} /><ellipse cx={232} cy={764} rx={24} ry={10} /></g>
      <path d="M 200 380 C 280 380 300 470 296 560 C 292 630 260 660 200 660 C 140 660 108 630 104 560 C 100 470 120 380 200 380 Z" fill="#f6f4ee" stroke={INK} strokeWidth={LINE} />
      <path d="M 200 400 V 650" stroke={INK} strokeWidth={2} opacity={0.3} />
      <Arms color="#f6f4ee" skin={SKIN} wave={0} slim />
      <circle cx={200} cy={250} r={120} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 82 240 C 80 160 130 120 200 120 C 270 120 320 160 318 240 C 300 200 260 180 200 184 C 150 180 110 200 82 240 Z" fill={["#3a2a1e", "#2a1e16", "#5a3a22"][seed % 3]} stroke={INK} strokeWidth={4} />
      <Almond x={160} y={262} w={22} h={10} droop={0} f={-1} iris="#3a2618" px={look * 3} id={`kid${seed}-el`} open={open} />
      <Almond x={240} y={262} w={22} h={10} droop={0} f={1} iris="#3a2618" px={look * 3} id={`kid${seed}-er`} open={open} />
      <Blush y={300} dx={66} o={0.4} />
      <path d="M 184 318 Q 200 330 216 318" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
    </Box>
  );
};
