import React from "react";

// Cast for V07 (Hitler). Same 400x800 box, feet at y≈772, same line style as the other rigs.
//
// Hitler — likeness cues from his photos: oval face, dark-brown hair parted on his right and combed down across the
// forehead in a forelock, the short square «toothbrush» moustache, pale blue staring eyes, a fleshy straight nose.
//   "young"   — Vienna 1908–13: the poor would-be painter. Shabby long dark coat, soft black hat, the same short toothbrush moustache.
//   "soldier" — 1914–18: field-grey tunic, soft round field cap, the wide moustache of his war photos.
//   "speaker" — 1920s beer-hall speeches: brown shirt and tie, cross-strap, red armband (no emblem drawn).
//   "leader"  — 1939–44: field-grey tunic, Iron Cross on the breast pocket, peaked cap optional.
//   "bunker"  — April 1945: the same tunic, grey and sagging face, bags under the eyes, a little stooped.
// EvaBraun — blonde waves, light summer dress, big smile.
// Stauffenberg — Wehrmacht colonel, black patch over his left eye, the briefcase with the bomb.
// GermanSoldier — M35 steel helmet, field-grey tunic, rifle.  RedSoldier — Soviet soldier: pilotka with a red star,
// khaki gymnastyorka, PPSh.  Professor — the Vienna academy examiner: white beard, pince-nez, black coat.

const INK = "#1d1512";
const LINE = 6;
const clamp = (v: number) => Math.min(1, Math.max(0, v));
type Common = { blink?: number; talk?: number; look?: number; wave?: number; height?: number };

// shared parts ────────────────────────────────────────────────────────────────────────────────────────────────
const Torso: React.FC<{ fill: string; long?: boolean; stoop?: boolean }> = ({ fill, long, stoop }) => (
  <path d={long
    ? "M 200 392 C 296 392 316 480 316 570 L 326 772 L 74 772 L 84 570 C 84 480 104 392 200 392 Z"
    : `M 200 ${stoop ? 404 : 396} C 292 ${stoop ? 404 : 396} 312 480 310 566 C 308 620 302 650 294 668 L 106 668 C 98 650 92 620 90 566 C 88 480 108 ${stoop ? 404 : 396} 200 ${stoop ? 404 : 396} Z`}
    fill={fill} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
);
const Legs: React.FC<{ color: string; boots?: boolean }> = ({ color, boots }) => (
  <g>
    <path d="M 168 650 L 162 760 M 232 650 L 238 760" stroke={color} strokeWidth={30} strokeLinecap="round" />
    {boots && <path d="M 162 700 L 162 760 M 238 700 L 238 760" stroke="#16130f" strokeWidth={34} strokeLinecap="round" />}
    <g fill="#16130f"><ellipse cx={156} cy={768} rx={26} ry={9} /><ellipse cx={244} cy={768} rx={26} ry={9} /></g>
  </g>
);
const Arm: React.FC<{ side: "l" | "r"; color: string; skin: string; wave?: number; salute?: boolean }> = ({ side, color, skin, wave = 0 }) => {
  const l = side === "l";
  const sx = l ? 104 : 296, hx = l ? 88 : 312;
  const d = `M ${sx} 470 Q ${l ? 78 : 322} 540 ${hx} 612`;
  return (
    <g transform={l ? `rotate(${wave * 150} ${sx} 470)` : undefined}>
      <path d={d} stroke={color} strokeWidth={28} fill="none" strokeLinecap="round" />
      <path d={d} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.4} />
      <circle cx={hx} cy={620} r={13} fill={skin} stroke={INK} strokeWidth={4} />
    </g>
  );
};
const IronCross: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -4 -16 L 4 -16 L 6 -6 L 16 -4 L 16 4 L 6 6 L 4 16 L -4 16 L -6 6 L -16 4 L -16 -4 L -6 -6 Z" fill="#1a1a1a" stroke="#d8d8d8" strokeWidth={2} />
  </g>
);
const Eyes: React.FC<{ open: number; px: number; iris: string; y?: number; bags?: boolean; stare?: boolean; patch?: "l" }> = ({ open, px, iris, y = 262, bags, stare, patch }) => (
  <g>
    {[160, 240].map((x) => {
      if (patch === "l" && x === 240) return null;
      return open > 2 ? (
        <g key={x}>
          <ellipse cx={x} cy={y} rx={15} ry={open * (stare ? 0.68 : 0.58)} fill="#f8f2e8" stroke={INK} strokeWidth={3} />
          <circle cx={x + px} cy={y + 1} r={Math.min(7, open * 0.55)} fill={iris} />
          <circle cx={x + px} cy={y + 1} r={Math.min(3.4, open * 0.3)} fill="#111" />
          <circle cx={x + px + 2.5} cy={y - 2} r={2} fill="#fff" />
          {bags && <path d={`M ${x - 14} ${y + 14} Q ${x} ${y + 22} ${x + 14} ${y + 14}`} stroke="#8a6a5a" strokeWidth={3} fill="none" />}
        </g>
      ) : <path key={x} d={`M ${x - 15} ${y + 1} Q ${x} ${y + 6} ${x + 15} ${y + 1}`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />;
    })}
    {patch === "l" && (
      <g>
        <path d="M 120 214 L 290 296" stroke="#111" strokeWidth={5} />
        <ellipse cx={240} cy={262} rx={24} ry={20} fill="#111" stroke={INK} strokeWidth={3} />
      </g>
    )}
  </g>
);
const Mouth: React.FC<{ m: number; y: number; smile?: boolean; frown?: boolean; lip?: string }> = ({ m, y, smile, frown, lip = INK }) => m > 0.05
  ? <ellipse cx={200} cy={y + m * 3} rx={13} ry={3 + m * 10} fill="#4a1914" stroke={INK} strokeWidth={3} />
  : smile ? <path d={`M 178 ${y - 4} Q 200 ${y + 14} 222 ${y - 4}`} stroke={lip} strokeWidth={4} fill="none" strokeLinecap="round" />
  : <path d={`M 184 ${y} Q 200 ${y + (frown ? -4 : 2)} 216 ${y}`} stroke={lip} strokeWidth={4} fill="none" strokeLinecap="round" />;

// ── Adolf Hitler ─────────────────────────────────────────────────────────────────────────────────────────────
export type HitlerVariant = "young" | "soldier" | "speaker" | "leader" | "bunker";
export const Hitler: React.FC<Common & { variant?: HitlerVariant; mood?: "neutral" | "angry" | "smug" | "tired"; cap?: boolean; fist?: number }> = ({
  variant = "leader", mood = "neutral", cap = false, fist = 0, blink = 0, talk = 0, look = 0, wave = 0, height = 800,
}) => {
  const bunker = variant === "bunker";
  const SKIN = bunker ? "#d8c0ac" : "#e6c0a0", SHADE = bunker ? "#b49c88" : "#c99a7a";
  const open = 12 * (1 - clamp(blink));
  const m = clamp(talk);
  const px = look * 4;
  const angry = mood === "angry";
  const coat = variant === "young" ? "#2a2a30" : variant === "speaker" ? "#8a6a3a" : "#6a6e58";
  const bigMoustache = false; // every variant wears the famous short toothbrush moustache
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <Legs color={variant === "young" ? "#2a2a30" : variant === "speaker" ? "#2a2a2a" : "#4e5242"} boots={variant !== "young"} />
      <Arm side="r" color={coat} skin={SKIN} />
      {variant === "young" ? <Torso fill={coat} long /> : <Torso fill={coat} stoop={bunker} />}
      {/* clothing details */}
      {variant === "young" && (
        <g>
          <path d="M 168 400 L 200 470 L 232 400 Z" fill="#e8e0d0" stroke={INK} strokeWidth={4} />
          <path d="M 150 400 L 196 520 L 160 772 M 250 400 L 204 520 L 240 772" stroke="#1a1a20" strokeWidth={5} fill="none" />
          <path d="M 120 600 l 30 -6 M 252 620 l 30 6" stroke="#4a4a52" strokeWidth={4} />
          {/* a rolled watercolour under the arm */}
          <rect x={286} y={540} width={26} height={110} rx={10} fill="#efe6cf" stroke={INK} strokeWidth={3} transform="rotate(-20 299 595)" />
        </g>
      )}
      {variant === "soldier" && (
        <g>
          <path d="M 200 404 V 668" stroke="#4e5242" strokeWidth={4} />
          {[450, 510, 570, 630].map((y) => <circle key={y} cx={200} cy={y} r={6} fill="#c8b880" stroke={INK} strokeWidth={2} />)}
          <path d="M 150 400 L 200 420 L 250 400 L 244 430 L 200 440 L 156 430 Z" fill="#5a5e4a" stroke={INK} strokeWidth={4} />
          <path d="M 104 600 H 296" stroke="#3a2a1a" strokeWidth={14} />
          <IronCross x={140} y={500} s={0.9} />
        </g>
      )}
      {variant === "speaker" && (
        <g>
          <path d="M 168 400 L 200 450 L 232 400 Z" fill="#9a7a4a" stroke={INK} strokeWidth={4} />
          <path d="M 194 420 L 206 420 L 210 520 L 200 534 L 190 520 Z" fill="#3a2a1a" stroke={INK} strokeWidth={3} />
          <path d="M 236 404 L 140 640" stroke="#3a2a1a" strokeWidth={10} />
          <path d="M 96 620 H 304" stroke="#3a2a1a" strokeWidth={16} />
          <rect x={186} y={610} width={28} height={22} fill="#b8a060" stroke={INK} strokeWidth={3} />
        </g>
      )}
      {(variant === "leader" || bunker) && (
        <g>
          <path d="M 160 400 L 200 470 L 240 400 Z" fill="#f2efe6" stroke={INK} strokeWidth={4} />
          <path d="M 194 414 L 206 414 L 208 470 L 200 478 L 192 470 Z" fill="#2a2a2a" />
          <path d="M 150 400 L 196 490 L 186 668 M 250 400 L 204 490 L 214 668" stroke="#4e5242" strokeWidth={5} fill="none" />
          {[500, 560, 620].map((y) => <circle key={y} cx={214} cy={y} r={6} fill="#b8b090" stroke={INK} strokeWidth={2} />)}
          <rect x={120} y={490} width={60} height={48} rx={6} fill="none" stroke={INK} strokeWidth={3} opacity={0.5} />
          <IronCross x={150} y={520} s={0.9} />
          <path d="M 100 612 H 300" stroke="#2a2018" strokeWidth={12} />
        </g>
      )}
      {/* armband on the raised arm (speaker): plain red band with a white disc, no emblem */}
      <g transform={`rotate(${wave * 150} 104 470)`}>
        <path d="M 104 470 Q 78 540 88 612" stroke={coat} strokeWidth={28} fill="none" strokeLinecap="round" />
        {variant === "speaker" && <g><path d="M 86 520 L 112 516" stroke="#c4161c" strokeWidth={30} /><circle cx={99} cy={518} r={9} fill="#fff" /></g>}
        <circle cx={88} cy={620} r={fist > 0.5 ? 16 : 13} fill={SKIN} stroke={INK} strokeWidth={4} />
      </g>

      {/* neck */}
      <path d="M 178 360 L 178 402 L 222 402 L 222 360 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      {/* ears */}
      <ellipse cx={108} cy={272} rx={16} ry={27} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <ellipse cx={292} cy={272} rx={16} ry={27} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* head: oval, full lower face */}
      <path d={`M 200 136 C 262 136 290 182 290 248 C 290 306 280 348 260 374 C 244 396 224 ${bunker ? 410 : 404} 200 ${bunker ? 410 : 404} C 176 ${bunker ? 410 : 404} 156 396 140 374 C 120 348 110 306 110 248 C 110 182 138 136 200 136 Z`}
        fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {bunker && <path d="M 140 330 Q 150 360 172 372 M 260 330 Q 250 360 228 372" stroke={SHADE} strokeWidth={4} fill="none" strokeLinecap="round" />}
      {/* hair: parted on his right (viewer's left), forelock combed down across the forehead to the viewer's right */}
      {variant !== "young" && variant !== "soldier" && !cap && (
        <g>
          <path d="M 112 230 C 104 162 142 122 200 120 C 262 122 298 162 290 232 C 284 214 278 200 270 190 C 240 206 200 222 150 228 C 136 214 128 206 124 196 C 118 208 114 218 112 230 Z"
            fill={bunker ? "#4a3e36" : "#2a1e16"} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M 150 228 C 200 222 250 210 272 188 C 276 214 268 236 256 248 C 230 240 196 236 150 228 Z" fill={bunker ? "#4a3e36" : "#2a1e16"} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 146 150 L 150 210" stroke="#f0d8c0" strokeWidth={3} opacity={0.5} />
        </g>
      )}
      {variant === "young" && (
        <g>
          <path d="M 112 232 C 106 166 144 128 200 126 C 258 128 294 166 288 232 C 270 210 240 204 200 206 C 160 204 130 212 112 232 Z" fill="#2a1e16" stroke={INK} strokeWidth={5} />
          {/* soft black hat */}
          <path d="M 60 196 C 120 176 280 176 340 196 C 310 210 90 210 60 196 Z" fill="#141416" stroke={INK} strokeWidth={5} />
          <path d="M 124 190 C 120 120 156 96 200 96 C 244 96 280 120 276 190 Z" fill="#1e1e22" stroke={INK} strokeWidth={5} />
          <path d="M 126 176 H 274" stroke="#3a3a44" strokeWidth={10} />
        </g>
      )}
      {variant === "soldier" && (
        <g>
          <path d="M 112 232 C 106 170 140 140 200 140 C 260 140 294 170 288 232 C 270 216 240 210 200 210 C 160 210 130 216 112 232 Z" fill="#2a1e16" stroke={INK} strokeWidth={5} />
          {/* round soft field cap with a red band and the cockade */}
          <path d="M 112 196 C 108 140 150 112 200 112 C 250 112 292 140 288 196 Z" fill="#6a6e58" stroke={INK} strokeWidth={5} />
          <rect x={112} y={176} width={176} height={22} fill="#b02a2a" stroke={INK} strokeWidth={4} />
          <circle cx={200} cy={187} r={8} fill="#f2efe6" stroke={INK} strokeWidth={2} /><circle cx={200} cy={187} r={3.5} fill="#1a1a1a" />
        </g>
      )}
      {cap && (variant === "leader" || bunker) && (
        <g>
          <path d="M 90 186 C 90 120 140 92 200 92 C 260 92 310 120 310 186 Z" fill="#6a6e58" stroke={INK} strokeWidth={5} />
          <rect x={112} y={176} width={176} height={30} fill="#2a2a2a" stroke={INK} strokeWidth={4} />
          <path d="M 120 206 Q 200 236 280 206 L 284 214 Q 200 248 116 214 Z" fill="#141414" stroke={INK} strokeWidth={4} />
          <path d="M 120 182 H 280" stroke="#c8b060" strokeWidth={4} />
          <circle cx={200} cy={150} r={10} fill="#c8c8c8" stroke={INK} strokeWidth={3} />
        </g>
      )}
      {/* brows */}
      <path d={`M 136 ${238 + (angry ? 2 : 0)} Q 160 ${228 + (angry ? 8 : 0)} 186 ${236 + (angry ? 10 : 0)}`} stroke={bunker ? "#5a4e46" : "#2a1e16"} strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d={`M 264 ${238 + (angry ? 2 : 0)} Q 240 ${228 + (angry ? 8 : 0)} 214 ${236 + (angry ? 10 : 0)}`} stroke={bunker ? "#5a4e46" : "#2a1e16"} strokeWidth={9} fill="none" strokeLinecap="round" />
      <Eyes open={mood === "tired" || bunker ? open * 0.75 : open} px={px} iris="#5a8ab8" bags={bunker || mood === "tired"} stare={angry} />
      {/* nose: straight, fleshy at the tip */}
      <path d="M 196 268 C 196 290 190 306 182 318 C 190 334 212 334 220 318 C 212 306 206 290 206 270" fill={SKIN} stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 184 320 q 7 5 12 0 M 206 320 q 5 5 12 0" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
      {/* moustache: the square toothbrush (wider and bushier in Vienna and the trenches) */}
      {bigMoustache
        ? <path d="M 150 344 C 170 330 190 332 200 338 C 210 332 230 330 250 344 C 236 356 214 354 200 350 C 186 354 164 356 150 344 Z" fill="#2a1e16" stroke={INK} strokeWidth={3} />
        : <rect x={180} y={331} width={40} height={20} rx={3} fill={bunker ? "#4a3e36" : "#1e1410"} stroke={INK} strokeWidth={3} />}
      <path d="M 158 334 Q 150 356 164 376 M 242 334 Q 250 356 236 376" stroke={SHADE} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={bunker ? 1 : 0.6} />
      <Mouth m={m} y={366} frown={angry || bunker} smile={mood === "smug" && m < 0.05} />
    </svg>
  );
};

// ── Eva Braun ────────────────────────────────────────────────────────────────────────────────────────────────
export const EvaBraun: React.FC<Common & { dark?: boolean; mood?: "smile" | "sad" }> = ({ dark, mood = "smile", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#f0ccb0", SHADE = "#d4a888";
  const open = 12 * (1 - clamp(blink));
  const dress = dark ? "#1e1e26" : "#5a7ab8";
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <g fill="#2a1a12"><ellipse cx={164} cy={768} rx={20} ry={8} /><ellipse cx={236} cy={768} rx={20} ry={8} /></g>
      <path d="M 172 700 L 168 762 M 228 700 L 232 762" stroke={SKIN} strokeWidth={18} strokeLinecap="round" />
      <path d="M 296 470 Q 318 540 306 610" stroke={dress} strokeWidth={24} fill="none" strokeLinecap="round" />
      <circle cx={306} cy={618} r={12} fill={SKIN} stroke={INK} strokeWidth={4} />
      <path d="M 200 392 C 280 392 300 470 296 540 L 330 712 L 70 712 L 104 540 C 100 470 120 392 200 392 Z" fill={dress} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      {!dark && Array.from({ length: 14 }, (_, i) => <circle key={i} cx={140 + (i * 53) % 130} cy={450 + (i * 71) % 230} r={7} fill="#f4f1ea" opacity={0.85} />)}
      <path d="M 160 396 L 200 440 L 240 396" fill="#f4f1ea" stroke={INK} strokeWidth={4} />
      <path d="M 104 540 H 296" stroke="#2a2a3a" strokeWidth={8} />
      <g transform={`rotate(${wave * 150} 104 470)`}>
        <path d="M 104 470 Q 82 540 94 610" stroke={dress} strokeWidth={24} fill="none" strokeLinecap="round" />
        <circle cx={94} cy={618} r={12} fill={SKIN} stroke={INK} strokeWidth={4} />
      </g>
      <path d="M 180 360 L 180 400 L 220 400 L 220 360 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      {/* blonde waves behind */}
      <path d="M 100 250 C 90 150 150 112 200 112 C 260 112 312 150 300 250 C 316 300 312 360 290 392 C 270 370 250 360 240 340 L 160 340 C 150 360 130 370 110 392 C 88 360 84 300 100 250 Z" fill="#e2c070" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 200 140 C 258 140 282 184 282 246 C 282 302 272 340 254 362 C 240 380 222 388 200 388 C 178 388 160 380 146 362 C 128 340 118 302 118 246 C 118 184 142 140 200 140 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* front waves, parted on the side */}
      <path d="M 116 236 C 110 170 150 128 200 128 C 252 128 290 170 284 236 C 276 200 256 176 226 166 C 230 186 210 196 190 192 C 170 200 150 196 146 180 C 130 194 120 212 116 236 Z" fill="#e8c878" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 150 170 q 20 -16 40 0 M 220 158 q 24 -8 44 14" stroke="#c8a050" strokeWidth={4} fill="none" />
      <path d="M 138 236 Q 160 226 184 234 M 262 236 Q 240 226 216 234" stroke="#a88a50" strokeWidth={6} fill="none" strokeLinecap="round" />
      <Eyes open={open} px={look * 4} iris="#4a7aa8" y={258} />
      {[160, 240].map((x) => <path key={x} d={`M ${x - 16} 252 l -6 -6 M ${x + 16} 252 l 6 -6`} stroke={INK} strokeWidth={3} />)}
      <path d="M 197 266 C 197 286 193 298 189 306 C 194 316 206 316 211 306 C 207 298 203 286 203 268" fill={SKIN} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <g fill="#e88a7a" opacity={0.3}><ellipse cx={146} cy={306} rx={18} ry={10} /><ellipse cx={254} cy={306} rx={18} ry={10} /></g>
      <Mouth m={clamp(talk)} y={338} smile={mood === "smile"} frown={mood === "sad"} lip="#b03a3a" />
    </svg>
  );
};

// ── Claus von Stauffenberg ───────────────────────────────────────────────────────────────────────────────────
export const Stauffenberg: React.FC<Common & { briefcase?: boolean }> = ({ briefcase = true, blink = 0, talk = 0, look = 0, height = 800 }) => {
  const SKIN = "#ecc8a8", SHADE = "#cc9e7e";
  const open = 12 * (1 - clamp(blink));
  const coat = "#6a6e58";
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <Legs color="#4e5242" boots />
      {/* right sleeve ends empty — he lost his right hand in Tunisia (viewer's left here) */}
      <path d="M 104 470 Q 80 540 90 600" stroke={coat} strokeWidth={28} fill="none" strokeLinecap="round" />
      <Torso fill={coat} />
      <path d="M 160 400 L 200 470 L 240 400 Z" fill="#f2efe6" stroke={INK} strokeWidth={4} />
      <path d="M 194 414 L 206 414 L 208 470 L 200 478 L 192 470 Z" fill="#2a2a2a" />
      <path d="M 150 400 L 196 490 L 186 668 M 250 400 L 204 490 L 214 668" stroke="#4e5242" strokeWidth={5} fill="none" />
      <path d="M 150 404 L 172 420 M 250 404 L 228 420" stroke="#e8e0c8" strokeWidth={8} />
      <path d="M 100 612 H 300" stroke="#2a2018" strokeWidth={12} />
      <path d="M 296 470 Q 322 540 312 612" stroke={coat} strokeWidth={28} fill="none" strokeLinecap="round" />
      <circle cx={312} cy={620} r={13} fill={SKIN} stroke={INK} strokeWidth={4} />
      {briefcase && <g><rect x={268} y={630} width={110} height={80} rx={8} fill="#5a3a22" stroke={INK} strokeWidth={5} /><path d="M 300 630 q 12 -18 24 0" stroke={INK} strokeWidth={5} fill="none" /><rect x={316} y={660} width={14} height={10} fill="#c8b060" /></g>}
      <path d="M 178 360 L 178 402 L 222 402 L 222 360 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      <ellipse cx={108} cy={272} rx={15} ry={26} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <ellipse cx={292} cy={272} rx={15} ry={26} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 200 130 C 264 130 290 176 290 244 C 290 304 280 346 260 372 C 244 394 224 402 200 402 C 176 402 156 394 140 372 C 120 346 110 304 110 244 C 110 176 136 130 200 130 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* dark wavy hair swept back */}
      <path d="M 112 224 C 104 156 142 112 200 110 C 262 112 298 156 290 226 C 280 190 260 170 230 162 C 200 156 170 158 146 170 C 128 182 118 200 112 224 Z" fill="#2e2018" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 150 140 q 30 -14 60 -4 M 200 128 q 30 -4 60 14" stroke="#4a3426" strokeWidth={5} fill="none" />
      <path d="M 136 238 Q 160 228 186 236" stroke="#2e2018" strokeWidth={8} fill="none" strokeLinecap="round" />
      <Eyes open={open} px={look * 4} iris="#4a6a8a" patch="l" />
      <path d="M 196 266 C 196 290 190 306 184 316 C 190 330 210 330 216 316 C 210 306 206 290 206 268" fill={SKIN} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
      <Mouth m={clamp(talk)} y={354} />
      <path d="M 166 380 Q 200 398 234 380" stroke={SHADE} strokeWidth={3} fill="none" />
    </svg>
  );
};

// ── German soldier (Wehrmacht, 1939–45) ───────────────────────────────────────────────────────────────────────
export const GermanSoldier: React.FC<Common & { rifle?: boolean; seed?: number }> = ({ rifle = true, seed = 0, blink = 0, talk = 0, look = 0, height = 800 }) => {
  const SKIN = ["#ecc8a8", "#e0b894", "#f0d0b4"][seed % 3], SHADE = "#c49a7a";
  const open = 12 * (1 - clamp(blink));
  const coat = "#6a6e58";
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <Legs color="#4e5242" boots />
      <Arm side="r" color={coat} skin={SKIN} />
      <Torso fill={coat} />
      <path d="M 150 400 L 200 430 L 250 400 L 246 426 L 200 446 L 154 426 Z" fill="#4e5242" stroke={INK} strokeWidth={4} />
      {[470, 530, 590].map((y) => <circle key={y} cx={200} cy={y} r={6} fill="#9a9a8a" stroke={INK} strokeWidth={2} />)}
      <path d="M 100 612 H 300" stroke="#1e1a14" strokeWidth={14} />
      {[150, 250].map((x) => <rect key={x} x={x - 22} y={596} width={44} height={30} rx={4} fill="#2a2018" stroke={INK} strokeWidth={3} />)}
      <Arm side="l" color={coat} skin={SKIN} />
      {rifle && (
        <g transform="translate(120 640) rotate(-62)">
          <rect x={-120} y={-10} width={320} height={16} rx={4} fill="#6a4426" stroke={INK} strokeWidth={4} />
          <rect x={60} y={-12} width={170} height={8} fill="#2a2a2a" stroke={INK} strokeWidth={3} />
        </g>
      )}
      <path d="M 178 360 L 178 402 L 222 402 L 222 360 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      <path d="M 200 150 C 262 150 288 190 288 252 C 288 306 278 346 258 370 C 242 392 224 400 200 400 C 176 400 158 392 142 370 C 122 346 112 306 112 252 C 112 190 138 150 200 150 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* M35 steel helmet: flared skirt over the ears */}
      <path d="M 92 250 C 84 140 140 92 200 92 C 260 92 316 140 308 250 C 300 236 292 228 286 224 L 290 196 C 280 214 120 214 110 196 L 114 224 C 108 228 100 236 92 250 Z" fill="#5a5e52" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 120 200 C 170 214 230 214 280 200" stroke="#3e4238" strokeWidth={5} fill="none" />
      <path d="M 136 252 Q 160 244 184 252 M 264 252 Q 240 244 216 252" stroke="#5a4030" strokeWidth={7} fill="none" strokeLinecap="round" />
      <Eyes open={open} px={look * 4} iris="#5a7a9a" y={272} />
      <path d="M 197 278 C 197 296 192 306 188 314 C 194 324 206 324 212 314 C 208 306 203 296 203 280" fill={SKIN} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <Mouth m={clamp(talk)} y={350} frown />
      <path d="M 140 300 L 150 360 M 260 300 L 250 360" stroke="#2a2a2a" strokeWidth={4} />
    </svg>
  );
};

// ── Soviet soldier (1945) ────────────────────────────────────────────────────────────────────────────────────
export const RedSoldier: React.FC<Common & { gun?: boolean; seed?: number; cheer?: boolean }> = ({ gun = true, seed = 0, cheer, blink = 0, talk = 0, look = 0, height = 800 }) => {
  const SKIN = ["#e6bc98", "#d8aa84", "#ecc8a8"][seed % 3], SHADE = "#c49a7a";
  const open = 12 * (1 - clamp(blink));
  const coat = "#8a8456";
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <Legs color="#6a6440" boots />
      <Arm side="r" color={coat} skin={SKIN} />
      <Torso fill={coat} />
      <path d="M 180 400 L 180 520 M 200 400 V 520" stroke="#6a6440" strokeWidth={4} />
      {[430, 470, 510].map((y) => <circle key={y} cx={190} cy={y} r={5} fill="#c8b880" stroke={INK} strokeWidth={2} />)}
      <path d="M 100 612 H 300" stroke="#3a2a1a" strokeWidth={14} />
      <rect x={186} y={600} width={28} height={24} fill="#c8b060" stroke={INK} strokeWidth={3} />
      <Arm side="l" color={coat} skin={SKIN} wave={cheer ? 0.9 : 0} />
      {gun && (
        <g transform="translate(150 600) rotate(-30)">
          <rect x={-100} y={-14} width={110} height={26} rx={6} fill="#6a4426" stroke={INK} strokeWidth={4} />
          <rect x={10} y={-16} width={130} height={22} rx={4} fill="#2a2a2a" stroke={INK} strokeWidth={4} />
          <circle cx={40} cy={22} r={26} fill="#2a2a2a" stroke={INK} strokeWidth={4} />
          <rect x={140} y={-8} width={40} height={8} fill="#2a2a2a" />
        </g>
      )}
      <path d="M 178 360 L 178 402 L 222 402 L 222 360 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      <ellipse cx={108} cy={274} rx={15} ry={25} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <ellipse cx={292} cy={274} rx={15} ry={25} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 200 140 C 262 140 290 184 290 248 C 290 304 280 346 260 372 C 244 394 224 402 200 402 C 176 402 156 394 140 372 C 120 346 110 304 110 248 C 110 184 138 140 200 140 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 114 230 C 110 190 130 166 160 160 L 150 214 Z M 286 230 C 290 190 270 166 240 160 L 250 214 Z" fill="#8a6a3a" />
      {/* pilotka side cap with a red star */}
      <path d="M 116 186 C 130 140 170 126 210 128 C 250 130 284 150 288 186 C 250 176 160 176 116 186 Z" fill="#8a8456" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 118 186 C 160 172 250 172 288 186 L 288 198 C 250 186 160 186 118 198 Z" fill="#7a7448" stroke={INK} strokeWidth={4} />
      <path d="M 200 158 l 5 12 l 13 0 l -10 8 l 4 13 l -12 -8 l -12 8 l 4 -13 l -10 -8 l 13 0 Z" fill="#c4161c" stroke={INK} strokeWidth={2} />
      <path d="M 136 240 Q 160 230 186 238 M 264 240 Q 240 230 214 238" stroke="#6a4a2a" strokeWidth={7} fill="none" strokeLinecap="round" />
      <Eyes open={open} px={look * 4} iris="#6a8a6a" />
      <path d="M 196 268 C 196 290 190 304 184 314 C 190 328 210 328 216 314 C 210 304 206 290 206 270" fill={SKIN} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
      <Mouth m={clamp(talk)} y={354} smile={cheer} />
    </svg>
  );
};

// ── the Vienna academy professor ─────────────────────────────────────────────────────────────────────────────
export const Professor: React.FC<Common & { stern?: boolean }> = ({ stern = true, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#ecc8a8", SHADE = "#cc9e7e";
  const open = 12 * (1 - clamp(blink));
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <Legs color="#1e1e22" />
      <Arm side="r" color="#1a1a1e" skin={SKIN} />
      <Torso fill="#1a1a1e" long />
      <path d="M 168 400 L 200 480 L 232 400 Z" fill="#f2efe6" stroke={INK} strokeWidth={4} />
      <path d="M 180 404 L 200 420 L 220 404 L 220 430 L 200 420 L 180 430 Z" fill="#1a1a1a" stroke={INK} strokeWidth={2} />
      <path d="M 150 400 L 196 540 L 170 772 M 250 400 L 204 540 L 230 772" stroke="#0e0e10" strokeWidth={5} fill="none" />
      <path d="M 236 560 q 30 10 40 -10" stroke="#c8b060" strokeWidth={4} fill="none" />
      <Arm side="l" color="#1a1a1e" skin={SKIN} wave={wave} />
      <path d="M 178 360 L 178 402 L 222 402 L 222 360 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      <ellipse cx={108} cy={272} rx={15} ry={26} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <ellipse cx={292} cy={272} rx={15} ry={26} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 200 130 C 264 130 290 176 290 244 C 290 304 280 346 260 372 C 244 394 224 402 200 402 C 176 402 156 394 140 372 C 120 346 110 304 110 244 C 110 176 136 130 200 130 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* bald top, white hair at the sides */}
      <path d="M 112 250 C 104 200 116 176 136 168 L 140 240 Z M 288 250 C 296 200 284 176 264 168 L 260 240 Z" fill="#e8e6e0" stroke={INK} strokeWidth={4} />
      <path d={`M 136 ${stern ? 236 : 230} Q 160 224 186 ${stern ? 240 : 232} M 264 ${stern ? 236 : 230} Q 240 224 214 ${stern ? 240 : 232}`} stroke="#d8d6d0" strokeWidth={9} fill="none" strokeLinecap="round" />
      <Eyes open={open * 0.8} px={look * 4} iris="#5a5a6a" />
      {/* pince-nez */}
      <g fill="none" stroke="#2a2a2a" strokeWidth={3}><circle cx={160} cy={262} r={22} /><circle cx={240} cy={262} r={22} /><path d="M 182 260 Q 200 250 218 260" /></g>
      <path d="M 196 268 C 196 290 190 304 184 314 C 190 328 210 328 216 314 C 210 304 206 290 206 270" fill={SKIN} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
      {/* white pointed beard and moustache */}
      <path d="M 120 290 C 124 340 150 400 200 450 C 250 400 276 340 280 290 C 270 320 250 336 230 340 C 216 334 184 334 170 340 C 150 336 130 320 120 290 Z" fill="#f2f0ea" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 160 340 C 180 330 194 332 200 336 C 206 332 220 330 240 340 C 228 350 214 348 200 346 C 186 348 172 350 160 340 Z" fill="#e2e0da" stroke={INK} strokeWidth={3} />
      <Mouth m={clamp(talk)} y={362} />
    </svg>
  );
};
