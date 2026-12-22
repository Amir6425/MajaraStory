import React from "react";
import { Brow, Eyes, Legs, Mouth, Rifle, torsoPath } from "./SyriaCast";
import { Box, Ears, Neck } from "./BagramCast";

// Cast for the Grand Mosque seizure (Mecca, 20 Nov – 4 Dec 1979). Same 400x800 box as the other rigs (feet at y≈766);
// all take blink/talk/look/wave/height.
//   Juhayman — Juhayman al-Otaybi (43): gaunt face, deep-set burning eyes, heavy brows, a long untrimmed black beard,
//              long hair. The Ikhwan dress: a red-and-white shemagh worn WITHOUT an agal, a short white thobe above
//              the ankles, a leather bandolier. variant "leader" (rifle), "preach" (holding the imam's microphone),
//              "captured" (4 Dec: bareheaded, wild matted hair, dirty torn thobe, a bloodied arm, hands tied).
//   Qahtani  — Muhammad Abdullah al-Qahtani (27), the "Mahdi": a young fair face, soft eyes, a thin light beard,
//              plain white ghutra without agal, white thobe; calm. rifle optional.
//   Rebel    — Juhayman's men (seed 0–3): short thobes, shemagh without agal (red-check or white), bandoliers, rifles.
//   Imam     — Sheikh Muhammad ibn Subayyil, the imam of the Grand Mosque that dawn: white beard, white ghutra
//              without agal, a light-brown bisht with gold edging.
//   IbnBaz   — Sheikh Abdulaziz ibn Baz, the senior scholar: blind (eyes closed), a henna-reddened beard,
//              red-check shemagh without agal, a brown bisht.
//   King     — King Khalid bin Abdulaziz: round full face, glasses, a short grey goatee and moustache, white
//              ghutra with black agal, black bisht with gold.
//   Soldier  — variant "army" (Saudi army 1979: khaki uniform, olive steel helmet, G3 rifle) and "guard" (National
//              Guard: khaki uniform, red-check shemagh and black agal, rifle).
//   Gign     — a French GIGN commando (Captain Paul Barril's team): dark curly hair, thick moustache, black
//              fatigues, a gas mask on the chest.
//   Pilgrim  — kind "man" (thobe + white taqiyah cap), "woman" (black abaya and headscarf), "african" (white
//              boubou and kufi), "asian" (South-Asian kurta and cap), "elder" (white beard, stick).

const INK = "#1d1512";
const LINE = 6;
type Base = { blink?: number; talk?: number; look?: number; wave?: number; height?: number };
type Mood = "neutral" | "smile" | "stern" | "scared";
const cl = (v: number) => Math.min(1, Math.max(0, v));

// ---------------------------------------------------------------------------------------------------- shared parts
const Face: React.FC<{ skin: string; w?: number; top?: number; chin?: number; gaunt?: boolean; shade?: string }> = ({ skin, w = 0, top = 128, chin = 410, gaunt, shade }) => (
  <g>
    <path d={`M 200 ${top} C ${258 + w} ${top} ${288 + w} ${top + 46} ${288 + w} ${top + 114} C ${288 + w} ${top + 178} ${280 + w} ${chin - 72} ${262 + w * 0.6} ${chin - 42} C 246 ${chin - 12} 224 ${chin} 200 ${chin} C 176 ${chin} 154 ${chin - 12} ${138 - w * 0.6} ${chin - 42} C ${120 - w} ${chin - 72} ${112 - w} ${top + 178} ${112 - w} ${top + 114} C ${112 - w} ${top + 46} ${142 - w} ${top} 200 ${top} Z`} fill={skin} stroke={INK} strokeWidth={LINE} />
    {gaunt && <path d="M 132 300 C 140 330 150 344 156 352 M 268 300 C 260 330 250 344 244 352" stroke={shade} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} />}
  </g>
);
const Nose: React.FC<{ skin: string; y?: number; len?: number; w?: number; hook?: number }> = ({ skin, y = 266, len = 60, w = 1, hook = 0 }) => (
  <g>
    <path d={`M 195 ${y} C 195 ${y + len * 0.4} ${196 - 10 * w - hook} ${y + len * 0.7} ${200 - 18 * w} ${y + len * 0.88} C ${200 - 22 * w} ${y + len + 4} ${200 - 8 * w} ${y + len + 10} 200 ${y + len + 6 + hook} C ${200 + 8 * w} ${y + len + 10} ${200 + 22 * w} ${y + len + 4} ${200 + 18 * w} ${y + len * 0.88} C ${204 + 10 * w} ${y + len * 0.7} 205 ${y + len * 0.4} 205 ${y}`} fill={skin} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
    <path d={`M ${200 - 12 * w} ${y + len + 2} q 5 -4 8 0 M ${200 + 4 * w} ${y + len + 2} q 4 -4 8 0`} stroke={INK} strokeWidth={2.5} fill="none" opacity={0.5} />
  </g>
);
const Moustache: React.FC<{ y: number; c: string; w?: number; thick?: number; droop?: number }> = ({ y, c, w = 34, thick = 13, droop = 6 }) => (
  <path d={`M ${200 - w} ${y + droop} C ${200 - w + 6} ${y - 6} ${200 - 12} ${y - 10} 200 ${y - 5} C 212 ${y - 10} ${200 + w - 6} ${y - 6} ${200 + w} ${y + droop} C ${200 + w - 8} ${y + thick - 2} 214 ${y + thick - 6} 200 ${y + thick - 8} C 186 ${y + thick - 6} ${200 - w + 8} ${y + thick - 2} ${200 - w} ${y + droop} Z`} fill={c} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
);
// a beard around the jaw; `long` lets it hang below the chin, `ragged` gives it a jagged, untrimmed edge
const Beard: React.FC<{ c: string; long?: number; w?: number; ragged?: boolean; thin?: boolean }> = ({ c, long = 0, w = 0, ragged, thin }) => {
  const bottom = ragged
    ? Array.from({ length: 13 }, (_, i) => { const x = 158 + i * 7; return `L ${x} ${414 + long + (i % 2 ? -14 : 6) + Math.sin(i * 1.7) * 6}`; }).join(" ")
    : `C 176 ${432 + long} 224 ${432 + long} 242 ${414 + long}`;
  return (
    <g opacity={thin ? 0.75 : 1}>
      <path d={`M ${112 - w} 270 C ${112 - w} 330 ${128 - w} ${384 + long * 0.5} ${158} ${414 + long} ${bottom} ${ragged ? `L 242 ${414 + long}` : ""} C ${272 + w} ${384 + long * 0.5} ${288 + w} 330 ${288 + w} 270 C ${282 + w} 314 ${266 + w} 336 246 344 C 232 336 214 334 200 336 C 186 334 168 336 154 344 C ${134 - w} 336 ${118 - w} 314 ${112 - w} 270 Z`} fill={c} stroke={INK} strokeWidth={thin ? 3 : 5} strokeLinejoin="round" />
      {!thin && [[150, 370], [180, 392], [220, 392], [250, 370], [200, 404 + long * 0.6], [166, 400 + long * 0.5], [234, 400 + long * 0.5]].map(([x, y], i) => (
        <path key={i} d={`M ${x} ${y - 12} q ${i % 2 ? 3 : -3} 10 0 20`} stroke="#000" strokeWidth={2} fill="none" opacity={0.25} />
      ))}
    </g>
  );
};

// red-and-white checked shemagh (or a plain white ghutra); `agal` adds the black double cord.
// The Ikhwan wore it without the agal, the cloth falling loose over the shoulders.
const RED_CHECK = (id: string) => (
  <pattern id={id} width={18} height={18} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
    <rect width={18} height={18} fill="#f7f3ea" />
    <path d="M 0 4 H 18 M 0 8 H 18 M 4 0 V 18 M 8 0 V 18" stroke="#c4222a" strokeWidth={2.2} />
    <rect x={3} y={3} width={6} height={6} fill="#b81c24" />
  </pattern>
);
const HeadclothBack: React.FC<{ fill: string; loose?: boolean }> = ({ fill, loose }) => (
  <path d={loose
    ? "M 92 232 C 74 150 124 90 200 88 C 276 90 326 150 308 232 L 338 470 C 320 480 300 478 284 462 C 296 370 294 296 282 244 L 118 244 C 106 296 104 370 116 462 C 100 478 80 480 62 470 Z"
    : "M 92 230 C 76 150 124 92 200 90 C 276 92 324 150 308 230 L 330 450 L 278 450 C 294 360 292 290 280 240 L 120 240 C 108 290 106 360 122 450 L 70 450 Z"}
    fill={fill} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
);
const HeadclothFront: React.FC<{ fill: string; agal?: boolean; low?: number }> = ({ fill, agal, low = 0 }) => (
  <g>
    <path d={`M 100 ${250 + low} C 86 160 132 104 200 102 C 268 104 314 160 300 ${250 + low} C 290 ${214 + low} 276 ${196 + low} 258 ${188 + low} C 234 ${180 + low} 166 ${180 + low} 142 ${188 + low} C 124 ${196 + low} 110 ${214 + low} 100 ${250 + low} Z`} fill={fill} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {/* the fold over the forehead (the cloth is a folded triangle; its edge peaks a little over the brow) */}
    <path d={`M 140 ${190 + low} C 170 ${176 + low} 186 ${172 + low} 200 ${180 + low} C 214 ${172 + low} 230 ${176 + low} 260 ${190 + low}`} stroke={INK} strokeWidth={3} fill="none" opacity={0.5} />
    {agal && (
      <g>
        <path d="M 108 168 C 152 144 248 144 292 168" stroke="#141214" strokeWidth={14} fill="none" strokeLinecap="round" />
        <path d="M 110 188 C 152 164 248 164 290 188" stroke="#141214" strokeWidth={12} fill="none" strokeLinecap="round" />
        <path d="M 120 162 C 160 142 240 142 280 162" stroke="#3a3638" strokeWidth={3} fill="none" opacity={0.7} />
      </g>
    )}
  </g>
);

// thobe: ankle-length (or the Ikhwan's short one, ending mid-shin), a placket with buttons, a stand collar;
// optional bisht (cloak) with gold zari edging over it.
const Thobe: React.FC<{ color: string; skin: string; wave: number; short?: boolean; bisht?: string; trim?: string; dirty?: boolean; torn?: boolean; tied?: boolean; hold?: React.ReactNode; id: string }> = ({ color, skin, wave, short, bisht, trim = "#d8b24a", dirty, torn, tied, hold, id }) => {
  const hem = short ? 690 : 758;
  return (
    <g>
      {short && (
        <g>
          <path d="M 172 680 L 168 756 M 228 680 L 232 756" stroke={skin} strokeWidth={18} strokeLinecap="round" />
          <path d="M 172 680 L 168 756 M 228 680 L 232 756" stroke={INK} strokeWidth={2} strokeLinecap="round" opacity={0.3} />
          {/* leather sandals */}
          <g fill="#6a4426" stroke={INK} strokeWidth={2.5}><ellipse cx={160} cy={766} rx={24} ry={8} /><ellipse cx={240} cy={766} rx={24} ry={8} /></g>
          <path d="M 150 758 L 168 750 L 176 762 M 250 758 L 232 750 L 224 762" stroke="#4a2e18" strokeWidth={4} fill="none" />
        </g>
      )}
      {!short && <g fill="#3a2a1e" stroke={INK} strokeWidth={2}><ellipse cx={162} cy={766} rx={22} ry={8} /><ellipse cx={238} cy={766} rx={22} ry={8} /></g>}
      <defs><clipPath id={`${id}-t`}><path d={`M 200 396 C 300 396 318 500 314 ${hem} H 86 C 82 500 100 396 200 396 Z`} /></clipPath></defs>
      <path d={`M 200 396 C 300 396 318 500 314 ${hem} H 86 C 82 500 100 396 200 396 Z`} fill={color} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      {/* soft vertical folds */}
      <g clipPath={`url(#${id}-t)`} stroke="#000" strokeWidth={3} opacity={0.08} fill="none">
        <path d={`M 130 520 C 124 600 122 680 120 ${hem}`} /><path d={`M 270 520 C 276 600 278 680 280 ${hem}`} /><path d={`M 236 600 L 240 ${hem}`} />
      </g>
      {dirty && <g clipPath={`url(#${id}-t)`} fill="#6a5434" opacity={0.32}>{[[140, 560, 34], [250, 640, 30], [180, 690, 22], [276, 500, 16], [120, 650, 20]].map(([x, y, r]) => <ellipse key={`${x}${y}`} cx={x} cy={y} rx={r} ry={r * 0.6} />)}</g>}
      {torn && <path d={`M 250 ${hem} l 8 -30 l 8 22 l 10 -34 l 6 42 M 110 ${hem} l 10 -24 l 8 18`} stroke={INK} strokeWidth={3} fill={color} strokeLinejoin="round" />}
      {/* placket and the small buttons, stand collar */}
      <path d="M 200 404 L 200 520" stroke="#000" strokeWidth={3} opacity={0.18} />
      {[430, 456, 482].map((y) => <circle key={y} cx={204} cy={y} r={3} fill="#cfc6b4" stroke={INK} strokeWidth={1.2} />)}
      <path d="M 170 398 C 182 410 218 410 230 398 L 230 388 C 218 398 182 398 170 388 Z" fill={color} stroke={INK} strokeWidth={3} />
      {bisht && (
        <g>
          <path d="M 120 402 C 78 470 66 620 72 758 H 156 C 150 600 158 470 178 404 Z M 280 402 C 322 470 334 620 328 758 H 244 C 250 600 242 470 222 404 Z" fill={bisht} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          {/* gold zari edging down the opening, and the embroidered band at the shoulder */}
          <path d="M 178 404 C 158 470 150 600 156 758 M 222 404 C 242 470 250 600 244 758" stroke={trim} strokeWidth={8} fill="none" />
          <path d="M 178 404 C 158 470 150 600 156 758 M 222 404 C 242 470 250 600 244 758" stroke="#8a6a1a" strokeWidth={2} strokeDasharray="3 5" fill="none" />
          <path d="M 170 420 C 160 450 156 470 154 500 M 230 420 C 240 450 244 470 246 500" stroke={trim} strokeWidth={4} fill="none" opacity={0.8} />
        </g>
      )}
      {tied ? (
        <g>
          <path d="M 112 470 Q 120 560 180 600 M 288 470 Q 280 560 220 600" stroke={color} strokeWidth={28} fill="none" strokeLinecap="round" />
          <path d="M 112 470 Q 120 560 180 600 M 288 470 Q 280 560 220 600" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.4} />
          <circle cx={190} cy={604} r={13} fill={skin} stroke={INK} strokeWidth={4} /><circle cx={210} cy={604} r={13} fill={skin} stroke={INK} strokeWidth={4} />
          <path d="M 176 598 L 224 608 M 176 610 L 224 598" stroke="#a08a60" strokeWidth={5} />
        </g>
      ) : (
        <g>
          <g transform={`rotate(${wave * 140} 112 470)`}><path d="M 112 470 Q 86 545 96 616" stroke={bisht ?? color} strokeWidth={28} fill="none" strokeLinecap="round" /><path d="M 112 470 Q 86 545 96 616" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.4} /><circle cx={96} cy={622} r={13} fill={skin} stroke={INK} strokeWidth={4} /></g>
          <path d="M 288 470 Q 314 545 304 616" stroke={bisht ?? color} strokeWidth={28} fill="none" strokeLinecap="round" /><path d="M 288 470 Q 314 545 304 616" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.4} />
          {hold}
          <circle cx={304} cy={622} r={13} fill={skin} stroke={INK} strokeWidth={4} />
        </g>
      )}
    </g>
  );
};
// a leather bandolier across the chest with brass cartridges
const Bandolier: React.FC = () => (
  <g>
    <path d="M 126 420 L 292 640" stroke="#6a4426" strokeWidth={24} strokeLinecap="round" />
    <path d="M 126 420 L 292 640" stroke={INK} strokeWidth={2.5} fill="none" opacity={0.4} />
    {Array.from({ length: 9 }, (_, i) => { const t = 0.08 + i * 0.1, x = 126 + 166 * t, y = 420 + 220 * t; return <rect key={i} x={x - 3} y={y - 14} width={6} height={16} rx={2} fill="#d4a63a" stroke={INK} strokeWidth={1.2} transform={`rotate(37 ${x} ${y})`} />; })}
  </g>
);
// the imam's microphone of 1979: a chrome head on a short handle with a cable
export const Mic: React.FC<{ x?: number; y?: number; rot?: number }> = ({ x = 0, y = 0, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <path d="M 0 40 C 10 90 40 120 30 180" stroke="#1a1a1a" strokeWidth={4} fill="none" />
    <rect x={-7} y={-4} width={14} height={48} rx={5} fill="#2a2a2e" stroke={INK} strokeWidth={2.5} />
    <ellipse cx={0} cy={-14} rx={13} ry={16} fill="#c8ccd0" stroke={INK} strokeWidth={3} />
    {[-22, -14, -6].map((yy) => <path key={yy} d={`M -11 ${yy} H 11`} stroke="#7a8086" strokeWidth={1.5} />)}
  </g>
);

// ---------------------------------------------------------------------------------------------------- Juhayman
export const Juhayman: React.FC<Base & { variant?: "leader" | "preach" | "captured"; mood?: Mood; rifle?: boolean }> = ({ variant = "leader", mood = "stern", rifle, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const cap = variant === "captured";
  const SKIN = "#a87850", SHADE = "#80583a", HAIR = "#141010";
  const open = (cap ? 8 : 11) * (1 - cl(blink));
  const id = `juh-${variant}`;
  return (
    <Box height={height}>
      <defs>{RED_CHECK(`${id}-chk`)}</defs>
      <Thobe id={id} color={cap ? "#d8ceb8" : "#f2eee4"} skin={SKIN} wave={cap ? 0 : wave} short dirty={cap} torn={cap} tied={cap}
        hold={variant === "preach" ? <Mic x={296} y={588} rot={-8} /> : undefined} />
      {!cap && <Bandolier />}
      {(rifle ?? variant === "leader") && <Rifle x={86} y={600} rot={-32} />}
      {/* long hair falling to the shoulders */}
      {cap ? (
        <path d="M 96 300 C 70 210 110 104 200 98 C 296 104 334 210 306 300 C 322 350 316 400 296 430 C 290 380 290 320 286 280 L 114 280 C 110 320 110 380 104 430 C 84 400 78 350 96 300 Z" fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      ) : <HeadclothBack fill={`url(#${id}-chk)`} loose />}
      <Neck shade={SHADE} />
      {cap && <Ears skin={SKIN} dx={88} y={276} />}
      <Face skin={SKIN} w={-8} top={130} chin={414} gaunt shade={SHADE} />
      {cap ? (
        // matted, wild hair over the forehead
        <path d="M 108 250 C 96 160 140 108 200 106 C 262 108 306 160 292 250 C 284 214 272 200 262 196 L 250 222 L 238 190 L 222 214 L 208 186 L 192 214 L 176 188 L 164 220 L 150 196 C 130 206 116 224 108 250 Z" fill={HAIR} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
      ) : <HeadclothFront fill={`url(#${id}-chk)`} />}
      <Brow color={HAIR} y={246} dx={40} w={11} tilt={mood === "stern" ? 9 : mood === "scared" ? -6 : 2} len={25} arch={4} />
      {/* deep-set eyes: dark sockets */}
      <g fill={SHADE} opacity={0.5}><ellipse cx={160} cy={268} rx={20} ry={12} /><ellipse cx={240} cy={268} rx={20} ry={12} /></g>
      <Eyes open={open} px={look * 4} iris="#1a100a" y={270} dx={40} rx={12} mood={mood} bags={cap} />
      <Nose skin={SKIN} y={272} len={60} w={1.05} hook={4} />
      <Beard c={HAIR} long={cap ? 56 : 46} w={-6} ragged />
      <Moustache y={352} c={HAIR} w={30} thick={12} droop={7} />
      <Mouth m={cl(talk)} y={376} w={14} mood={mood} />
      {cap && <g><path d="M 268 300 l 10 8 M 272 296 l 4 14" stroke="#9a2a20" strokeWidth={3} /><path d="M 300 560 C 306 580 300 600 296 610" stroke="#8a1c18" strokeWidth={7} fill="none" opacity={0.8} /></g>}
    </Box>
  );
};

// ---------------------------------------------------------------------------------------------------- the "Mahdi"
export const Qahtani: React.FC<Base & { mood?: Mood; rifle?: boolean }> = ({ mood = "neutral", rifle, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#d8a882", SHADE = "#b88660", HAIR = "#3a2a1e";
  const open = 11 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Thobe id="qah" color="#f8f6f0" skin={SKIN} wave={wave} short />
      {rifle && <Rifle x={86} y={600} rot={-32} />}
      <HeadclothBack fill="#fbfaf6" loose />
      <Neck shade={SHADE} />
      <Face skin={SKIN} w={-4} top={132} chin={406} />
      <HeadclothFront fill="#fbfaf6" />
      <Brow color={HAIR} y={248} dx={40} w={7} tilt={mood === "stern" ? 5 : -1} len={22} arch={7} />
      <Eyes open={open} px={look * 4} iris="#3a2414" y={272} dx={40} rx={14} mood={mood} />
      <Nose skin={SKIN} y={274} len={54} w={0.95} />
      {/* a thin young beard along the jaw */}
      <path d="M 112 286 C 116 350 150 398 200 404 C 250 398 284 350 288 286 C 276 340 250 372 226 380 C 214 372 186 372 174 380 C 150 372 124 340 112 286 Z" fill={HAIR} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
      <Moustache y={350} c={HAIR} w={24} thick={8} droop={3} />
      {talk > 0.05 ? <Mouth m={cl(talk)} y={372} w={14} mood={mood} /> : <path d="M 186 372 Q 200 378 214 372" stroke="#8a4a3e" strokeWidth={4} fill="none" strokeLinecap="round" />}
    </Box>
  );
};

// ---------------------------------------------------------------------------------------------------- the rebels
export const Rebel: React.FC<Base & { seed?: number; mood?: Mood; rifle?: boolean; aim?: boolean }> = ({ seed = 0, mood = "stern", rifle = true, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const s = seed % 4;
  const SKIN = ["#b07c54", "#9a6a44", "#c08c64", "#8a5c3a"][s], SHADE = ["#8a5c3a", "#784e30", "#9a6c48", "#6a4428"][s];
  const HAIR = "#141010";
  const red = s !== 1;
  const open = 10 * (1 - cl(blink));
  const id = `reb-${s}`;
  return (
    <Box height={height}>
      <defs>{RED_CHECK(`${id}-chk`)}</defs>
      <Thobe id={id} color={["#f0ece2", "#e8e0cc", "#f4f0e6", "#e2dac6"][s]} skin={SKIN} wave={wave} short />
      <Bandolier />
      {rifle && <Rifle x={86} y={600} rot={-32} />}
      <HeadclothBack fill={red ? `url(#${id}-chk)` : "#f6f4ee"} loose />
      <Neck shade={SHADE} />
      <Face skin={SKIN} w={[0, -6, 4, -2][s]} top={130} chin={410} />
      <HeadclothFront fill={red ? `url(#${id}-chk)` : "#f6f4ee"} />
      <Brow color={HAIR} y={246} dx={40} w={9} tilt={mood === "stern" ? 7 : 0} len={23} arch={5} />
      <Eyes open={open} px={look * 4} iris="#1e140c" y={270} dx={40} rx={12} mood={mood} />
      <Nose skin={SKIN} y={272} len={[58, 62, 54, 60][s]} w={1.05} hook={s === 1 ? 3 : 0} />
      <Beard c={HAIR} long={[30, 18, 40, 10][s]} ragged={s !== 3} />
      <Moustache y={352} c={HAIR} w={30} thick={11} droop={6} />
      <Mouth m={cl(talk)} y={376} w={14} mood={mood} />
    </Box>
  );
};

// ---------------------------------------------------------------------------------------------------- scholars & king
export const Imam: React.FC<Base & { mood?: Mood; mic?: boolean }> = ({ mood = "neutral", mic, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#c8966c", SHADE = "#a47450";
  const open = 9 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Thobe id="imam" color="#f8f6f0" skin={SKIN} wave={wave} bisht="#a8845a" hold={mic ? <Mic x={296} y={588} rot={-8} /> : undefined} />
      <HeadclothBack fill="#fbfaf6" />
      <Neck shade={SHADE} />
      <Face skin={SKIN} top={132} chin={408} />
      <HeadclothFront fill="#fbfaf6" />
      <Brow color="#e8e4dc" y={248} dx={40} w={8} tilt={mood === "scared" ? -5 : 0} len={22} arch={6} />
      <path d="M 140 282 q 6 4 12 0 M 248 282 q 6 4 12 0" stroke={SHADE} strokeWidth={2.5} fill="none" />
      <Eyes open={open} px={look * 4} iris="#2a1a10" y={270} dx={40} rx={12} mood={mood} bags />
      <Nose skin={SKIN} y={272} len={56} w={1.05} />
      <Beard c="#f2f0ea" long={24} />
      <Moustache y={350} c="#f2f0ea" w={30} thick={11} droop={6} />
      <Mouth m={cl(talk)} y={374} w={13} mood={mood} />
    </Box>
  );
};
export const IbnBaz: React.FC<Base & { mood?: Mood }> = ({ mood = "neutral", talk = 0, wave = 0, height = 800 }) => {
  const SKIN = "#c08c64", SHADE = "#9a6c48";
  return (
    <Box height={height}>
      <defs>{RED_CHECK("baz-chk")}</defs>
      <Thobe id="baz" color="#f8f6f0" skin={SKIN} wave={wave} bisht="#6a4a2e" />
      <HeadclothBack fill="url(#baz-chk)" />
      <Neck shade={SHADE} />
      <Face skin={SKIN} top={132} chin={408} />
      <HeadclothFront fill="url(#baz-chk)" />
      <Brow color="#d8d0c4" y={250} dx={40} w={7} len={22} arch={5} />
      {/* blind since youth: eyes closed */}
      <path d="M 146 272 Q 160 280 174 272 M 226 272 Q 240 280 254 272" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
      <Nose skin={SKIN} y={272} len={58} w={1.1} />
      {/* henna-reddened beard, white at the roots near the cheeks */}
      <Beard c="#b8542a" long={30} />
      <Moustache y={350} c="#c8683a" w={30} thick={10} droop={6} />
      <Mouth m={cl(talk)} y={374} w={13} mood={mood} />
    </Box>
  );
};
export const King: React.FC<Base & { mood?: Mood }> = ({ mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#b88660", SHADE = "#946644";
  const open = 9 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Thobe id="king" color="#f8f6f0" skin={SKIN} wave={wave} bisht="#16161a" />
      <HeadclothBack fill="#fbfaf6" />
      <Neck shade={SHADE} />
      <Face skin={SKIN} w={14} top={128} chin={414} />
      <HeadclothFront fill="#fbfaf6" agal />
      <Brow color="#3a3430" y={246} dx={44} w={8} tilt={mood === "stern" ? 6 : 0} len={22} arch={6} />
      <Eyes open={open} px={look * 4} iris="#2a1a10" y={270} dx={44} rx={12} mood={mood} bags />
      {/* glasses */}
      <g fill="none" stroke="#3a2a1a" strokeWidth={4}><rect x={128} y={252} width={56} height={38} rx={10} /><rect x={216} y={252} width={56} height={38} rx={10} /><path d="M 184 266 Q 200 258 216 266" /></g>
      <Nose skin={SKIN} y={276} len={58} w={1.2} />
      <Moustache y={352} c="#7a7470" w={30} thick={10} droop={5} />
      <path d="M 178 388 C 184 412 216 412 222 388 L 214 396 C 206 400 194 400 186 396 Z" fill="#8a8480" stroke={INK} strokeWidth={3} />
      <Mouth m={cl(talk)} y={374} w={13} mood={mood} />
    </Box>
  );
};

// ---------------------------------------------------------------------------------------------------- forces
export const Soldier: React.FC<Base & { variant?: "army" | "guard"; seed?: number; mood?: Mood; rifle?: boolean }> = ({ variant = "army", seed = 0, mood = "stern", rifle = true, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const s = seed % 3;
  const SKIN = ["#b07c54", "#9a6a44", "#c08c64"][s], SHADE = ["#8a5c3a", "#784e30", "#9a6c48"][s];
  const KHAKI = "#b09a6a", KD = "#8a7650";
  const open = 10 * (1 - cl(blink));
  const guard = variant === "guard";
  return (
    <Box height={height}>
      <defs>{RED_CHECK(`sol-${s}`)}</defs>
      <Legs color={KD} shoe="#2a1e16" />
      {guard && <HeadclothBack fill={`url(#sol-${s})`} />}
      <path d={torsoPath()} fill={KHAKI} stroke={INK} strokeWidth={LINE} />
      {[138, 222].map((x) => <g key={x}><rect x={x} y={448} width={42} height={44} rx={3} fill={KHAKI} stroke={INK} strokeWidth={2.5} /><path d={`M ${x - 2} 446 H ${x + 44} L ${x + 40} 460 H ${x + 2} Z`} fill={KD} stroke={INK} strokeWidth={2.5} /></g>)}
      <path d="M 110 600 H 290" stroke="#5a4a2e" strokeWidth={14} /><rect x={188} y={592} width={24} height={16} fill="#c8a040" stroke={INK} strokeWidth={2} />
      {/* Saudi palm-and-swords shoulder patch */}
      <g transform="translate(112 470)"><rect x={-14} y={-16} width={28} height={30} rx={5} fill="#1f6a3a" stroke={INK} strokeWidth={2} /><path d="M 0 -10 V 6 M -6 -6 Q 0 -12 6 -6 M -8 8 L 8 2 M 8 8 L -8 2" stroke="#d8c070" strokeWidth={2} fill="none" /></g>
      <Arms_ color={KHAKI} skin={SKIN} wave={wave} />
      {rifle && <Rifle x={86} y={600} rot={-32} />}
      <path d="M 160 396 L 200 436 L 240 396 L 252 418 L 222 430 L 200 448 L 178 430 L 148 418 Z" fill={KHAKI} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <Neck shade={SHADE} />
      {!guard && <Ears skin={SKIN} dx={88} y={276} />}
      <Face skin={SKIN} top={guard ? 130 : 140} chin={410} />
      {guard ? <HeadclothFront fill={`url(#sol-${s})`} agal /> : (
        // olive steel helmet (M1 pattern) with a chin strap
        <g>
          <path d="M 96 236 C 92 140 140 96 200 96 C 260 96 308 140 304 236 C 290 240 110 240 96 236 Z" fill="#5a6040" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 86 236 C 130 250 270 250 314 236" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
          <path d="M 120 240 C 122 300 150 360 170 392 M 280 240 C 278 300 250 360 230 392" stroke="#3a3a28" strokeWidth={4} fill="none" />
        </g>
      )}
      <Brow color="#141010" y={252} dx={40} w={8} tilt={mood === "stern" ? 7 : mood === "scared" ? -6 : 0} len={22} arch={5} />
      <Eyes open={open} px={look * 4} iris="#1e140c" y={274} dx={40} rx={12} mood={mood} />
      <Nose skin={SKIN} y={276} len={54} w={1.05} />
      <Moustache y={350} c="#141010" w={30} thick={11} droop={5} />
      {s === 1 && <Beard c="#141010" long={-14} thin />}
      <Mouth m={cl(talk)} y={374} w={14} mood={mood} />
    </Box>
  );
};
// local arms (the SyriaCast Arms but kept here to keep the soldier self-contained)
const Arms_: React.FC<{ color: string; skin: string; wave: number }> = ({ color, skin, wave }) => (
  <g>
    <path d="M 296 470 Q 320 540 310 612" stroke={color} strokeWidth={26} fill="none" strokeLinecap="round" />
    <path d="M 296 470 Q 320 540 310 612" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.45} />
    <circle cx={310} cy={618} r={13} fill={skin} stroke={INK} strokeWidth={4} />
    <g transform={`rotate(${wave * 150} 104 470)`}>
      <path d="M 104 470 Q 78 540 88 612" stroke={color} strokeWidth={26} fill="none" strokeLinecap="round" />
      <path d="M 104 470 Q 78 540 88 612" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.45} />
      <circle cx={88} cy={618} r={13} fill={skin} stroke={INK} strokeWidth={4} />
    </g>
  </g>
);
export const Gign: React.FC<Base & { mood?: Mood; mask?: boolean }> = ({ mood = "stern", mask, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#e0b08a", SHADE = "#c08c64", BLK = "#24262a";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color={BLK} shoe="#121212" />
      <path d={torsoPath()} fill={BLK} stroke={INK} strokeWidth={LINE} />
      {/* tactical vest with magazine pouches */}
      <path d="M 128 430 H 272 L 280 600 H 120 Z" fill="#33363c" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {[140, 176, 212, 248].map((x) => <rect key={x} x={x} y={520} width={30} height={48} rx={4} fill="#2a2c30" stroke={INK} strokeWidth={2.5} />)}
      {/* gas mask hanging on the chest */}
      {!mask && <g transform="translate(200 470)"><ellipse cx={0} cy={0} rx={34} ry={26} fill="#3e4238" stroke={INK} strokeWidth={3} /><circle cx={-14} cy={-6} r={9} fill="#8aa0a8" stroke={INK} strokeWidth={2} /><circle cx={14} cy={-6} r={9} fill="#8aa0a8" stroke={INK} strokeWidth={2} /><circle cx={0} cy={18} r={11} fill="#2a2c28" stroke={INK} strokeWidth={2} /></g>}
      <Arms_ color={BLK} skin={SKIN} wave={wave} />
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={88} y={274} />
      <Face skin={SKIN} top={130} chin={408} />
      {/* dark curly hair */}
      <path d="M 108 240 C 96 150 140 104 200 102 C 262 104 306 150 292 240 C 286 200 270 180 250 172 C 220 164 180 164 150 172 C 130 180 114 200 108 240 Z" fill="#2a1a14" stroke={INK} strokeWidth={4.5} />
      {[120, 150, 180, 210, 240, 270].map((x) => <circle key={x} cx={x} cy={150 + Math.abs(x - 195) * 0.3} r={16} fill="#2a1a14" />)}
      <Brow color="#2a1a14" y={246} dx={40} w={9} tilt={mood === "stern" ? 6 : 0} len={22} arch={5} />
      <Eyes open={open} px={look * 4} iris="#3a5a6a" y={270} dx={40} rx={12} mood={mood} />
      <Nose skin={SKIN} y={272} len={56} w={1.1} />
      <Moustache y={348} c="#2a1a14" w={40} thick={18} droop={14} />
      <Mouth m={cl(talk)} y={378} w={13} mood={mood} />
      {mask && <g><ellipse cx={200} cy={300} rx={96} ry={110} fill="#3e4238" stroke={INK} strokeWidth={5} /><circle cx={160} cy={272} r={24} fill="#8aa0a8" stroke={INK} strokeWidth={4} /><circle cx={240} cy={272} r={24} fill="#8aa0a8" stroke={INK} strokeWidth={4} /><circle cx={200} cy={360} r={28} fill="#2a2c28" stroke={INK} strokeWidth={4} /></g>}
    </Box>
  );
};

// ---------------------------------------------------------------------------------------------------- worshippers
export const Pilgrim: React.FC<Base & { kind?: "man" | "woman" | "african" | "asian" | "elder"; mood?: Mood }> = ({ kind = "man", mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const open = 10 * (1 - cl(blink));
  if (kind === "woman") {
    const SKIN = "#c8946c";
    return (
      <Box height={height}>
        <path d="M 200 120 C 300 120 318 260 316 420 C 330 560 340 700 330 764 H 70 C 60 700 70 560 84 420 C 82 260 100 120 200 120 Z" fill="#141416" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
        <path d="M 150 420 C 140 560 140 680 150 764 M 250 420 C 260 560 260 680 250 764" stroke="#2a2a2e" strokeWidth={4} fill="none" />
        <path d="M 200 168 C 252 168 272 206 272 256 C 272 312 262 346 246 368 C 234 384 218 392 200 392 C 182 392 166 384 154 368 C 138 346 128 312 128 256 C 128 206 148 168 200 168 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
        <path d="M 124 290 C 116 200 146 160 200 158 C 254 160 284 200 276 290 C 268 238 252 210 232 200 C 212 192 188 192 168 200 C 148 210 132 238 124 290 Z" fill="#141416" stroke={INK} strokeWidth={4} />
        <Brow color="#1a1210" y={246} dx={36} w={6} tilt={-2} len={20} arch={8} />
        <Eyes open={open + 1} px={look * 4} iris="#2a1a10" y={268} dx={36} rx={13} mood={mood} />
        <Nose skin={SKIN} y={272} len={44} w={0.7} />
        <Mouth m={cl(talk)} y={350} w={13} mood={mood} lip="#9a4a46" />
      </Box>
    );
  }
  const SKIN = kind === "african" ? "#5a3a26" : kind === "asian" ? "#a8764e" : kind === "elder" ? "#c08c64" : "#b88660";
  const SHADE = kind === "african" ? "#402818" : "#946644";
  const robe = kind === "african" ? "#f4f4f0" : kind === "asian" ? "#eef0ea" : "#f6f4ee";
  const BEARD = kind === "elder" ? "#eeeae2" : "#141010";
  return (
    <Box height={height}>
      {kind === "asian" ? (
        <g>
          <Legs color="#e8e6de" shoe="#5a4030" slim />
          <path d="M 200 398 C 292 398 312 482 308 566 C 306 620 304 660 300 700 H 100 C 96 660 94 620 92 566 C 88 482 108 398 200 398 Z" fill={robe} stroke={INK} strokeWidth={LINE} />
          <path d="M 200 404 L 200 480" stroke={INK} strokeWidth={2.5} opacity={0.4} />
          <Arms_ color={robe} skin={SKIN} wave={wave} />
        </g>
      ) : <Thobe id={`pil-${kind}`} color={robe} skin={SKIN} wave={wave} />}
      {kind === "african" && <path d="M 92 470 C 120 520 280 520 308 470" stroke="#d8b24a" strokeWidth={5} fill="none" opacity={0.7} />}
      {kind === "elder" && <path d="M 322 600 L 336 766" stroke="#7a5430" strokeWidth={9} strokeLinecap="round" />}
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={88} y={276} />
      <Face skin={SKIN} w={kind === "african" ? 6 : 0} top={136} chin={408} />
      {/* white taqiyah / kufi cap (the African one embroidered) */}
      <path d="M 120 196 C 126 132 160 112 200 112 C 240 112 274 132 280 196 C 240 182 160 182 120 196 Z" fill={kind === "african" ? "#f2ead0" : "#fbfaf6"} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
      {kind === "african" ? <path d="M 132 180 C 170 168 230 168 268 180" stroke="#2a7a4a" strokeWidth={4} strokeDasharray="6 4" fill="none" /> :
        Array.from({ length: 6 }, (_, i) => <circle key={i} cx={140 + i * 24} cy={164 - Math.sin((i / 5) * Math.PI) * 10} r={3} fill="#d8d4c8" />)}
      <Brow color={kind === "elder" ? "#d8d2c8" : "#141010"} y={248} dx={40} w={8} len={22} arch={6} />
      <Eyes open={open} px={look * 4} iris="#1e140c" y={272} dx={40} rx={12} mood={mood} bags={kind === "elder"} />
      <Nose skin={SKIN} y={274} len={52} w={kind === "african" ? 1.35 : 1.05} />
      {kind !== "asian" && <Beard c={BEARD} long={kind === "elder" ? 30 : 0} thin={kind === "man"} />}
      {kind === "asian" && <Beard c="#141010" long={20} />}
      <Moustache y={350} c={BEARD} w={28} thick={10} droop={5} />
      <Mouth m={cl(talk)} y={374} w={14} mood={mood} lip={kind === "african" ? "#6a3a2e" : undefined} />
    </Box>
  );
};
