import React from "react";
import { Arms as Arms0, Brow, Eyes, Legs as Legs0, Mouth, Suit, torsoPath } from "./SyriaCast";
import { Box, Neck } from "./BagramCast";
import { FONT_NUM } from "../fonts";

// Cast for the Shah 1327 video (V34: the attempt of 15 Bahman 1327 at Tehran University). House style: big caricature
// head on a small round body, 400x800 box, feet at y≈766; all take blink/talk/look/wave/height.
//   YoungShah  — Mohammad Reza Pahlavi at 29: long oval face, thick jet-black hair combed back from a side parting,
//                heavy straight brows, deep-set eyes, long humped nose, thin lips; olive army tunic, peaked cap
//                (cap, holes = bullet holes 0..3), hurt (grazed cheek, torn shoulder), bandage (after the hospital).
//   Fakhrarai  — Nasser Fakhrarai, 28: thin, hollow cheeks, stubble, thin moustache (as on his press card), tall black hair, worn overcoat, press card;
//                act "camera" | "aim" (0..1 raise of the pistol) | "stand".
//   Press      — press photographers with plate cameras (seed 0..3), flash 0..1.
//   Officer    — army/police officer of the 1320s: khaki, Sam Browne belt, moustache; aim 0..1. Soldier — guard, long rifle.
//   Kashani    — Ayatollah Kashani: black turban, broad face, full grey-white beard, heavy dark brows.
//   Saed       — PM Mohammad Saed: bald dome, white fringe and moustache, round glasses.
//   Alam       — Asadollah Alam in the 1350s, writing his diary: lean face, silver hair combed back, dark brows.
//   Briton     — a British embassy diplomat: bowler, ginger moustache, pinstripes, umbrella.
//   Tudeh      — a Tudeh party worker: flat cap, open collar, party newspaper.
const INK = "#1d1512";
const LINE = 6;
type Base = { blink?: number; talk?: number; look?: number; wave?: number; height?: number };
type Mood = "neutral" | "smile" | "stern" | "scared";
const cl = (v: number) => Math.min(1, Math.max(0, v));
const mix = (a: number, b: number, k: number) => a + (b - a) * cl(k);

// a sleeve from the shoulder over the elbow to the hand
export const Sleeve: React.FC<{ s: [number, number]; e: [number, number]; h: [number, number]; color: string; skin: string; cuff?: string; w?: number }> = ({ s, e, h, color, skin, cuff, w = 25 }) => {
  const d = `M ${s[0]} ${s[1]} Q ${e[0]} ${e[1]} ${h[0]} ${h[1]}`;
  const dx = h[0] - e[0], dy = h[1] - e[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={INK} strokeWidth={w + 7} /><path d={d} stroke={color} strokeWidth={w} />
      {cuff && <path d={`M ${h[0] - uy * 10} ${h[1] + ux * 10} L ${h[0] + uy * 10} ${h[1] - ux * 10}`} stroke={cuff} strokeWidth={7} strokeLinecap="butt" />}
      <circle cx={h[0] + ux * 11} cy={h[1] + uy * 11} r={14} fill={skin} stroke={INK} strokeWidth={4} />
    </g>
  );
};
// Movement comes from a context, so every character of the cast can walk, run or reach without extra props.
// walk = phase in steps; side = a stride along +x in which the standing foot keeps its place (2 * STRIDE rig units a step).
type P2 = [number, number];
export const STRIDE = 44, STRIDE_RUN = 68;
export const Rig = React.createContext<{ walk?: number; side?: boolean; run?: boolean; lh?: P2; rh?: P2 }>({});
export const Legs: React.FC<{ color: string; shoe?: string; slim?: boolean }> = (p) => {
  const { walk, side, run } = React.useContext(Rig); if (walk === undefined) return <Legs0 {...p} />;
  const { color, shoe = "#121212" } = p;
  if (side) { const A = run ? STRIDE_RUN : STRIDE; return <g>{[1, 0].map((k) => { const ph = (walk + k) * Math.PI, fx = 200 + A * Math.cos(ph), u = Math.max(0, -Math.sin(ph)) * (run ? 58 : 24), hx = 200 + (k ? 11 : -11), kx = (hx + fx) / 2 + 12 + u * 0.5, d = `M ${hx} 646 Q ${kx} ${706 - u * 0.4} ${fx} ${756 - u}`; return <g key={k} style={k ? { filter: "brightness(0.78)" } : undefined}><path d={d} stroke={INK} strokeWidth={29} strokeLinecap="round" fill="none" /><path d={d} stroke={color} strokeWidth={21} strokeLinecap="round" fill="none" /><g transform={`translate(${fx + 8} ${766 - u}) rotate(${u > 0 ? -u * 0.4 + (Math.cos(ph) < 0 ? 24 : -8) : 0})`}><ellipse rx={26} ry={10.5} fill={shoe} stroke={INK} strokeWidth={3} /></g></g>; })}</g>; }
  const l = Math.max(0, Math.sin(walk * Math.PI)) * 28, r = Math.max(0, -Math.sin(walk * Math.PI)) * 28;
  return <g>{[[178, 168, 158, l], [222, 232, 242, r]].map(([a, b, f, u]) => <g key={a}><path d={`M ${a} 646 L ${b} ${758 - u}`} stroke={INK} strokeWidth={28} strokeLinecap="round" /><path d={`M ${a} 646 L ${b} ${758 - u}`} stroke={color} strokeWidth={20} strokeLinecap="round" /><ellipse cx={f} cy={766 - u} rx={24} ry={10} fill={shoe} stroke={INK} strokeWidth={3} /></g>)}</g>;
};
export const Arms: React.FC<{ color: string; skin: string; wave: number; slim?: boolean; cuff?: string }> = (p) => {
  const { walk, side, run, lh, rh } = React.useContext(Rig); if (walk === undefined && !lh && !rh) return <Arms0 {...p} />;
  const w = walk ?? 0, c = Math.cos(w * Math.PI), sn = Math.sin(w * Math.PI);
  const sw = (f: 1 | -1): P2 => walk === undefined ? [200 + f * 106, 606] : side ? (run ? [200 + f * 84 - f * c * 62, 548 - Math.abs(c) * 40] : [200 + f * 98 - f * c * 32, 604 - Math.abs(c) * 10]) : [200 + f * (106 - Math.max(0, -f * sn) * 14), 604 - Math.max(0, -f * sn) * 34];
  const arm = (f: 1 | -1, to?: P2) => { const h = to ?? sw(f), s: P2 = [200 + f * 88, 468], dx = h[0] - s[0], dy = h[1] - s[1], L = Math.hypot(dx, dy) || 1, b = Math.max(12, 56 - L * 0.2); let nx = -dy / L, ny = dx / L; if (nx * f + ny * 0.6 < 0) { nx = -nx; ny = -ny; } return <Sleeve s={s} e={[(s[0] + h[0]) / 2 + nx * b, (s[1] + h[1]) / 2 + ny * b]} h={h} color={p.color} skin={p.skin} cuff={p.cuff} w={23} />; };
  return <g>{arm(-1, lh)}{arm(1, rh)}</g>;
};
// a small revolver-like pistol, grip at the origin, barrel to the right
export const Pistol: React.FC<{ x: number; y: number; rot?: number; fire?: number; flip?: boolean }> = ({ x, y, rot = 0, fire = 0, flip }) => (
  <g transform={`translate(${x} ${y}) ${flip ? "scale(-1 1)" : ""} rotate(${rot})`}>
    <path d="M -8 -8 L 10 -8 L 6 26 L -14 24 Z" fill="#5a3a22" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
    <path d="M -10 -26 L 62 -26 L 62 -14 L 24 -12 L 14 -4 L -10 -6 Z" fill="#34363c" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
    <path d="M -4 -21 H 56" stroke="#8a8e96" strokeWidth={2.5} /><path d="M 12 -6 q 10 12 16 -5" fill="none" stroke={INK} strokeWidth={3} />
    {fire > 0 && <g opacity={cl(fire)} transform="translate(64 -20)"><path d="M 0 0 L 22 -20 L 24 -7 L 62 -12 L 34 2 L 58 18 L 24 10 L 18 24 Z" fill="#ffb02a" stroke="#d8601a" strokeWidth={3} strokeLinejoin="round" /><path d="M 2 0 L 20 -7 L 36 -1 L 18 6 Z" fill="#fff6c8" /></g>}
  </g>
);
// a 1940s press camera seen from the front: bellows, lens, wooden body, round flash reflector
export const PlateCamera: React.FC<{ x: number; y: number; s?: number; flash?: number; open?: number; bulb?: boolean; gun?: boolean }> = ({ x, y, s = 1, flash = 0, open = 0, bulb = true, gun = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {bulb && <g><rect x={56} y={-62} width={13} height={104} rx={4} fill="#b8bcc2" stroke={INK} strokeWidth={3.5} /><circle cx={62} cy={-74} r={33} fill="#dfe3e8" stroke={INK} strokeWidth={4} /><circle cx={62} cy={-74} r={23} fill="#f6f7f8" stroke="#a8adb4" strokeWidth={2.5} /><circle cx={62} cy={-74} r={9} fill="#ffe9a0" stroke={INK} strokeWidth={2.5} /></g>}
    <rect x={-52} y={-46} width={104} height={92} rx={7} fill="#2a2320" stroke={INK} strokeWidth={5} />
    <rect x={-44} y={-38} width={88} height={76} rx={4} fill="none" stroke="#7a5636" strokeWidth={4} />
    <rect x={-22} y={-62} width={44} height={16} rx={3} fill="#5a5e66" stroke={INK} strokeWidth={3.5} />
    {open > 0.02 ? (
      // the front swings down: the hidden pistol shows
      <g><rect x={-32} y={-28} width={64} height={56} fill="#0c0a09" />{gun && <g transform="scale(0.72)"><Pistol x={-14} y={14} /></g>}<path d={`M -34 30 L 34 30 L ${34 + 6 * open} ${30 + 34 * open} L ${-34 - 6 * open} ${30 + 34 * open} Z`} fill="#4a3a30" stroke={INK} strokeWidth={3.5} /></g>
    ) : (
      <g><path d="M -30 -28 H 30 V 28 H -30 Z" fill="#4e423a" stroke={INK} strokeWidth={3} /><path d="M -24 -22 H 24 V 22 H -24 Z" fill="#6a5a4e" stroke={INK} strokeWidth={2} /><circle r={20} fill="#c8ccd2" stroke={INK} strokeWidth={3.5} /><circle r={13} fill="#1c2836" stroke={INK} strokeWidth={2.5} /><circle cx={-4} cy={-5} r={4} fill="#a8c8e0" /></g>
    )}
    {flash > 0 && <g opacity={cl(flash)}><circle cx={62} cy={-74} r={92} fill="#fff8d8" opacity={0.35} /><circle cx={62} cy={-74} r={56} fill="#fffbe8" opacity={0.75} /><circle cx={62} cy={-74} r={32} fill="#fff" /></g>}
  </g>
);
export const Overcoat: React.FC<{ c: string; lapel: string; shirt?: string; tie?: string; long?: number }> = ({ c, lapel, shirt = "#e8e4d8", tie, long = 712 }) => (
  <g>
    <path d={`M 200 396 C 288 396 304 484 300 570 L 306 ${long} L 94 ${long} L 100 570 C 96 484 112 396 200 396 Z`} fill={c} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
    <path d="M 170 402 L 200 492 L 230 402 Z" fill={shirt} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    {tie && <path d="M 193 412 L 207 412 L 210 484 L 200 498 L 190 484 Z" fill={tie} stroke={INK} strokeWidth={3} strokeLinejoin="round" />}
    <path d="M 164 400 L 140 476 L 176 468 L 200 536 Z M 236 400 L 260 476 L 224 468 L 200 536 Z" fill={lapel} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d={`M 200 536 L 202 ${long}`} stroke={INK} strokeWidth={3} opacity={0.5} />
    {[566, 612, 658].map((y) => <circle key={y} cx={186} cy={y} r={6} fill="#141210" stroke={INK} strokeWidth={1.5} />)}
    <path d="M 118 610 L 160 606 M 240 606 L 282 610" stroke={INK} strokeWidth={4} opacity={0.45} />
  </g>
);
export const Ears: React.FC<{ skin: string; dx?: number; y?: number; ry?: number }> = ({ skin, dx = 86, y = 262, ry = 31 }) => (
  <g>{[-1, 1].map((f) => <g key={f}><ellipse cx={200 + f * dx} cy={y} rx={16} ry={ry} fill={skin} stroke={INK} strokeWidth={LINE} /><path d={`M ${200 + f * (dx - 4)} ${y - 15} q ${f * 9} 15 0 30`} stroke={INK} strokeWidth={2.5} fill="none" opacity={0.5} /></g>)}</g>
);
export const Nose: React.FC<{ skin: string; y?: number; len?: number; w?: number; hump?: boolean }> = ({ skin, y = 258, len = 74, w = 1, hump }) => (
  <g>
    <path d={`M 194 ${y} C 194 ${y + len * 0.4} ${200 - 13 * w} ${y + len * 0.65} ${200 - 19 * w} ${y + len * 0.82} C ${200 - 22 * w} ${y + len * 0.98} ${200 - 9 * w} ${y + len + 5} 200 ${y + len + 4} C ${200 + 9 * w} ${y + len + 5} ${200 + 22 * w} ${y + len * 0.98} ${200 + 19 * w} ${y + len * 0.82} C ${200 + 13 * w} ${y + len * 0.65} 207 ${y + len * 0.4} 206 ${y}`} fill={skin} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
    {hump && <path d={`M 198 ${y + len * 0.3} q 7 8 2 ${len * 0.22}`} stroke={INK} strokeWidth={2.5} fill="none" opacity={0.45} />}
    <path d={`M ${200 - 13 * w} ${y + len - 2} q 5 -5 9 1 M ${200 + 4 * w} ${y + len - 1} q 4 -6 9 -1`} stroke={INK} strokeWidth={2.5} fill="none" opacity={0.55} />
  </g>
);
const cheekLines = (c: string) => <path d="M 160 330 Q 150 352 162 374 M 240 330 Q 250 352 238 374" stroke={c} strokeWidth={3.2} fill="none" strokeLinecap="round" />;
const Tunic: React.FC<{ c: string; dark: string; belt?: string; cross?: boolean; gold?: boolean; open?: boolean }> = ({ c, dark, belt = "#5a3418", cross, gold, open }) => (
  <g>
    <path d={torsoPath(true)} fill={c} stroke={INK} strokeWidth={LINE} />
    {open && <g><path d="M 170 402 L 200 486 L 230 402 Z" fill="#d8d2b4" stroke={INK} strokeWidth={4} /><path d="M 193 414 L 207 414 L 210 474 L 200 486 L 190 474 Z" fill="#4a4a30" stroke={INK} strokeWidth={3} /><path d="M 166 400 L 146 466 L 180 458 L 200 516 Z M 234 400 L 254 466 L 220 458 L 200 516 Z" fill={dark} stroke={INK} strokeWidth={4} strokeLinejoin="round" /></g>}
    {!open && <path d="M 168 398 L 170 424 L 200 434 L 230 424 L 232 398 Z" fill={dark} stroke={INK} strokeWidth={4} />}
    <path d={`M 200 ${open ? 516 : 434} L 200 672`} stroke={dark} strokeWidth={3.5} />
    {[[124, 488], [232, 488]].map(([x, y]) => <g key={x}><rect x={x} y={y} width={44} height={38} rx={4} fill={c} stroke={INK} strokeWidth={3} /><path d={`M ${x} ${y + 12} L ${x + 22} ${y + 18} L ${x + 44} ${y + 12}`} stroke={INK} strokeWidth={2.5} fill="none" /><circle cx={x + 22} cy={y + 18} r={3.4} fill="#d4af37" /></g>)}
    {(open ? [540, 574] : [462, 502, 542, 574]).map((y) => <circle key={y} cx={208} cy={y} r={5} fill="#d4af37" stroke={INK} strokeWidth={1.5} />)}
    {cross && <path d="M 262 412 L 130 596" stroke={INK} strokeWidth={16} />}{cross && <path d="M 262 412 L 130 596" stroke={belt} strokeWidth={11} />}
    <path d="M 108 604 H 292" stroke={INK} strokeWidth={21} /><path d="M 109 604 H 291" stroke={belt} strokeWidth={15} />
    <rect x={184} y={592} width={32} height={24} rx={3} fill="#d4af37" stroke={INK} strokeWidth={3} /><rect x={192} y={599} width={16} height={10} fill={belt} />
    {/* shoulder boards */}
    {[-1, 1].map((f) => <g key={f} transform={`translate(${200 + f * 68} 420) rotate(${f * 24})`}><rect x={-27} y={-9} width={54} height={18} rx={5} fill={gold ? "#d4af37" : dark} stroke={INK} strokeWidth={3} />{[-10, 6].map((d) => <circle key={d} cx={d} r={3.6} fill={gold ? "#8a1e26" : "#d4af37"} />)}</g>)}
  </g>
);
export const PeakedCap: React.FC<{ c: string; band: string; gold?: boolean; holes?: number }> = ({ c, band, gold, holes = 0 }) => (
  <g>
    <path d="M 98 158 C 84 108 138 74 200 72 C 262 74 316 108 302 158 C 268 170 132 170 98 158 Z" fill={c} stroke={INK} strokeWidth={5.5} strokeLinejoin="round" />
    <path d="M 112 128 C 150 104 250 104 288 128" stroke="#000" strokeWidth={4} fill="none" opacity={0.16} />
    <path d="M 112 156 C 160 168 240 168 288 156 L 288 192 C 240 206 160 206 112 192 Z" fill={band} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
    <path d="M 114 190 C 136 236 264 236 286 190 C 240 208 160 208 114 190 Z" fill="#141210" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
    <path d="M 146 212 C 176 222 224 222 254 212" stroke="#fff" strokeWidth={3} opacity={0.35} fill="none" strokeLinecap="round" />
    {gold && <path d="M 122 191 C 160 210 240 210 278 191" stroke="#d4af37" strokeWidth={5.5} fill="none" />}
    <g transform="translate(200 150)">
      <path d="M -22 14 C -30 0 -26 -14 -16 -20 M 22 14 C 30 0 26 -14 16 -20" stroke="#d4af37" strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d="M -13 8 L -13 -10 L -7 -3 L 0 -16 L 7 -3 L 13 -10 L 13 8 Z" fill="#d4af37" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" /><circle cy={2} r={3.6} fill="#b01e2a" />
    </g>
    {([[146, 116], [250, 104], [214, 90]] as const).slice(0, holes).map(([x, y]) => <g key={x} transform={`translate(${x} ${y})`}><path d="M -13 -3 L -5 -5 L -3 -13 L 3 -6 L 12 -8 L 7 1 L 12 9 L 2 7 L -4 13 L -5 5 Z" fill="#c8b48a" stroke={INK} strokeWidth={2} /><circle r={5.5} fill="#0c0806" /></g>)}
  </g>
);

// Mohammad Reza Shah at 29 ------------------------------------------------------------------------------------------------
export const YoungShah: React.FC<Base & { mood?: Mood; cap?: boolean; holes?: number; hurt?: number; bandage?: boolean; suit?: boolean; capY?: number; capRot?: number }> = ({ mood = "neutral", cap = false, holes = 0, capY = 0, capRot = 0, hurt = 0, bandage, suit, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#dcb591", SHADE = "#b58c69", HAIR = "#17120f", COAT = "#6f6b48";
  const open = 11 * (1 - cl(blink)), st = mood === "stern", sc = mood === "scared";
  return (
    <Box height={height}>
      {suit ? <g><Legs color="#1c1e26" slim /><Suit jacket="#262a36" lapel="#1e212b" tie="#7a1e2a" slim /><Arms color="#262a36" skin={SKIN} wave={wave} cuff="#f4f4f0" slim /></g>
        : <g><Legs color="#5c583a" shoe="#14100c" slim /><Tunic c={COAT} dark="#5a5638" cross gold open /><Arms color={COAT} skin={SKIN} wave={wave} cuff="#5a5638" slim /></g>}
      {hurt > 1 && <g><path d="M 262 424 L 276 418 L 280 432 L 292 436 L 280 446 L 270 440 L 258 446 L 264 434 Z" fill="#8a1218" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" /><path d="M 270 442 C 274 466 268 480 272 500" stroke="#a8161c" strokeWidth={9} fill="none" strokeLinecap="round" /></g>}
      {bandage && <g fill="none" strokeLinecap="round"><path d="M 236 420 Q 266 428 288 462" stroke={INK} strokeWidth={33} /><path d="M 236 420 Q 266 428 288 462" stroke="#f2eee2" strokeWidth={26} /><path d="M 246 410 L 240 432 M 266 416 L 254 438 M 284 432 L 268 450" stroke="#c4bba4" strokeWidth={3} /></g>}
      <path d="M 177 372 L 176 408 L 224 408 L 223 372 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      <Ears skin={SKIN} dx={85} y={264} ry={33} />
      <path d="M 200 122 C 252 122 280 162 282 226 C 285 286 280 332 265 368 C 252 402 228 422 200 424 C 172 422 148 402 135 368 C 120 332 115 286 118 226 C 120 162 148 122 200 122 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 200 410 L 200 421" stroke={SHADE} strokeWidth={3.5} strokeLinecap="round" />
      {cheekLines(SHADE)}
      {cap ? (
        <g><path d="M 118 200 L 118 252 L 132 236 L 134 196 Z M 282 200 L 282 252 L 268 236 L 266 196 Z" fill={HAIR} stroke={INK} strokeWidth={3} strokeLinejoin="round" /></g>
      ) : (
        // thick jet-black hair, parted on his left, one full wave combed back
        <g transform="translate(0 246) scale(1 0.85) translate(0 -246)">
          <path d="M 116 246 C 98 158 124 74 196 62 C 268 54 304 126 284 246 L 272 226 C 274 194 270 176 262 164 C 252 154 246 150 240 146 C 216 158 172 160 144 158 C 132 174 128 196 128 226 Z" fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M 240 146 C 238 122 232 102 214 84" stroke="#4e443e" strokeWidth={4} fill="none" strokeLinecap="round" />
          {["M 150 154 C 148 122 166 96 198 80", "M 172 156 C 172 128 186 106 208 92", "M 196 156 C 198 134 206 116 220 106", "M 252 148 C 256 128 254 112 246 96", "M 130 190 C 124 156 130 128 146 108", "M 268 172 C 274 150 274 134 268 118"].map((d) => <path key={d} d={d} stroke="#453b36" strokeWidth={3.2} fill="none" strokeLinecap="round" />)}
          <path d="M 142 112 C 158 88 188 76 214 78" stroke="#fff" strokeWidth={6} opacity={0.18} fill="none" strokeLinecap="round" />
        </g>
      )}
      {[1, -1].map((f) => <path key={f} d={`M ${200 - f * 73} ${st ? 236 : sc ? 238 : 240} C ${200 - f * 58} ${sc ? 222 : 229} ${200 - f * 34} ${sc ? 222 : 228} ${200 - f * 15} ${st ? 241 : sc ? 226 : 235}`} stroke="#14100e" strokeWidth={12} fill="none" strokeLinecap="round" />)}
      {[162, 238].map((x) => <ellipse key={x} cx={x} cy={258} rx={21} ry={12} fill={SHADE} opacity={0.45} />)}
      <Eyes open={open} px={look * 4} iris="#2a1a0e" y={261} dx={38} rx={14} lid={0.9} mood={mood} />
      <path d="M 193 254 C 193 280 189 298 185 314 C 179 326 176 334 180 343 C 186 351 194 354 200 358 C 206 354 214 351 220 343 C 224 334 221 326 215 314 C 211 298 207 280 207 254" fill={SKIN} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
      <path d="M 198 284 q 8 8 2 20" stroke={INK} strokeWidth={2.5} fill="none" opacity={0.45} />
      <path d="M 184 343 q 6 -5 10 2 M 206 345 q 4 -7 10 -2" stroke={INK} strokeWidth={2.5} fill="none" opacity={0.55} />
      {talk > 0.05 || mood === "smile" || sc ? <Mouth m={cl(talk)} y={384} w={17} mood={mood} /> : <g><path d="M 175 384 Q 200 380 225 384" stroke="#8a4a3c" strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M 184 393 Q 200 397 216 393" stroke={SHADE} strokeWidth={3} fill="none" /></g>}
      {hurt > 0 && <g><path d="M 236 332 L 268 316" stroke="#8a1218" strokeWidth={9} strokeLinecap="round" /><path d="M 246 330 C 248 350 242 360 246 376 M 258 324 C 260 336 257 342 259 352" stroke="#b01a20" strokeWidth={6} fill="none" strokeLinecap="round" /></g>}
      {bandage && <g transform="translate(248 326) rotate(-20)"><rect x={-24} y={-17} width={48} height={34} rx={5} fill="#f6f2e6" stroke={INK} strokeWidth={3.5} /><path d="M -10 -4 H 10 M 0 -10 V 10" stroke="#d8cfb8" strokeWidth={3} /></g>}
      {cap && <g transform={`translate(0 ${capY}) rotate(${capRot} 200 190)`}><PeakedCap c={COAT} band="#8a1e26" gold holes={holes} /></g>}
    </Box>
  );
};

// Nasser Fakhrarai ---------------------------------------------------------------------------------------------------------
export const Fakhrarai: React.FC<Base & { mood?: Mood; act?: "camera" | "aim" | "stand"; k?: number; up?: number; fire?: number; hatch?: number }> = ({ mood = "stern", act = "stand", k = 1, up = 0, fire = 0, hatch = 0, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#d2a57e", SHADE = "#a87c58", HAIR = "#120e0c", COAT = "#4a443e";
  const open = 11 * (1 - cl(blink)), hx = mix(318, 366, k), hy = mix(610, 470 - 110 * up, k);
  return (
    <Box height={height}>
      <Legs color="#2a2826" shoe="#2e1e14" slim />
      <Overcoat c={COAT} lapel="#3a3530" shirt="#d6cfbd" />
      {/* the press card in the breast pocket */}
      <g transform="translate(122 512) rotate(-5)"><rect width={52} height={36} rx={3} fill="#f2ead2" stroke={INK} strokeWidth={3} /><rect x={5} y={7} width={14} height={20} fill="#8a7a66" /><text x={35} y={17} textAnchor="middle" fontSize={11} fontFamily={FONT_NUM} fill="#1d1512">کارت</text><text x={35} y={29} textAnchor="middle" fontSize={11} fontFamily={FONT_NUM} fill="#8a1e26">خبرنگار</text></g>
      {act === "stand" && <Arms color={COAT} skin={SKIN} wave={wave} slim />}
      <path d="M 180 366 L 178 408 L 222 408 L 220 366 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      <path d="M 170 398 L 200 432 L 230 398 L 234 414 L 200 448 L 166 414 Z" fill="#d6cfbd" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <Ears skin={SKIN} dx={76} y={266} ry={30} />
      {/* a narrow, hungry face */}
      <path d="M 200 124 C 246 124 272 162 272 224 C 272 268 266 298 254 330 C 246 372 226 414 200 416 C 174 414 154 372 146 330 C 134 298 128 268 128 224 C 128 162 154 124 200 124 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 148 318 C 150 366 172 406 200 412 C 228 406 250 366 252 318 C 240 346 226 354 200 354 C 174 354 160 346 148 318 Z" fill="#3a2e28" opacity={0.26} />
      <path d="M 144 300 Q 160 318 164 350 M 256 300 Q 240 318 236 350" stroke={SHADE} strokeWidth={5} fill="none" strokeLinecap="round" />
      {/* tall unruly black hair, a lock over the forehead */}
      <g transform="translate(0 250) scale(1 0.84) translate(0 -250)">
      <path d="M 124 250 C 104 176 118 100 162 72 C 176 58 196 72 204 60 C 224 52 236 68 248 74 C 288 98 296 178 276 250 L 266 214 C 264 190 256 172 246 160 C 232 172 222 156 212 158 C 208 176 200 190 188 196 C 190 178 186 166 178 162 C 164 170 152 168 146 176 C 138 190 134 206 134 218 Z" fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {["M 150 160 C 146 126 160 100 182 84", "M 178 152 C 178 124 190 100 210 86", "M 212 148 C 216 126 226 108 236 98", "M 246 150 C 256 134 256 118 250 104"].map((d) => <path key={d} d={d} stroke="#40352f" strokeWidth={3.4} fill="none" strokeLinecap="round" />)}
      </g>
      <Brow color="#120e0c" y={242} dx={37} w={10} tilt={mood === "stern" ? 9 : mood === "scared" ? -9 : 1} len={23} arch={5} />
      {[163, 237].map((x) => <ellipse key={x} cx={x} cy={268} rx={20} ry={14} fill="#6a4630" opacity={0.35} />)}
      <Eyes open={open} px={look * 4} iris="#1c120a" y={264} dx={37} rx={14} bags mood={mood} />
      <Nose skin={SKIN} y={260} len={72} w={0.85} hump />
      <path d="M 168 359 C 178 345 192 343 200 349 C 208 343 222 345 232 359 C 218 356 208 358 200 357 C 192 358 182 356 168 359 Z" fill="#17110e" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
      {talk > 0.05 || mood === "scared" ? <Mouth m={cl(talk)} y={370} w={15} mood={mood} /> : <path d="M 180 372 Q 200 366 220 373" stroke="#6a3228" strokeWidth={5} fill="none" strokeLinecap="round" />}
      {act === "camera" && <g><PlateCamera x={200} y={512} open={hatch} /><Sleeve s={[110, 466]} e={[84, 590]} h={[142, 536]} color={COAT} skin={SKIN} /><Sleeve s={[290, 466]} e={[316, 590]} h={[258, 536]} color={COAT} skin={SKIN} /></g>}
      {act === "aim" && <g><Sleeve s={[110, 466]} e={[80, 560]} h={[104, 610]} color={COAT} skin={SKIN} /><Pistol x={hx + 14} y={hy} rot={mix(70, -20 * up, k)} fire={fire} /><Sleeve s={[290, 466]} e={[mix(320, 316 + 10 * up, k), mix(540, 474 - 20 * up, k)]} h={[hx, hy]} color={COAT} skin={SKIN} /></g>}
    </Box>
  );
};

// Press photographers --------------------------------------------------------------------------------------------------------
const PRESS = [
  { coat: "#8a7452", lapel: "#74603f", tie: "#7a2a24", hat: "#5a4632", band: "#2a1e14", skin: "#deb48e", shade: "#b88c66", hair: "#2a1e16", st: "#1e1612", w: 0 },
  { coat: "#3e4a5a", lapel: "#323c4a", tie: "#c9a23a", hat: "", band: "", skin: "#e2bb98", shade: "#bc9270", hair: "#1c1512", st: "", w: 12 },
  { coat: "#5a5a50", lapel: "#4a4a42", tie: "#2a4a6a", hat: "#3a3c40", band: "#8a8c90", skin: "#cf9f78", shade: "#a87a56", hair: "#8a8680", st: "#8a8680", w: 8 },
  { coat: "#6a3e34", lapel: "#58322a", tie: "#2a3a2a", hat: "#8a8270", band: "#4a4438", skin: "#e4bf9c", shade: "#c09674", hair: "#4a3222", st: "", w: -6 },
] as const;
export const Press: React.FC<Base & { seed?: number; mood?: Mood; flash?: number; camera?: boolean }> = ({ seed = 0, mood = "neutral", flash = 0, camera = true, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const p = PRESS[((seed % 4) + 4) % 4], w = p.w, open = 12 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#34302c" shoe="#1c1410" slim />
      <Overcoat c={p.coat} lapel={p.lapel} tie={p.tie} shirt="#f0ece0" />
      {!camera && <Arms color={p.coat} skin={p.skin} wave={wave} slim />}
      <Neck shade={p.shade} />
      <Ears skin={p.skin} dx={84 + w * 0.6} y={266} />
      <path d={`M 200 128 C ${254 + w} 128 ${282 + w} 168 ${282 + w} 234 C ${282 + w} 306 ${270 + w} 350 ${250 + w} 380 C 236 402 220 412 200 412 C 180 412 164 402 ${150 - w} 380 C ${130 - w} 350 ${118 - w} 306 ${118 - w} 234 C ${118 - w} 168 ${146 - w} 128 200 128 Z`} fill={p.skin} stroke={INK} strokeWidth={LINE} />
      <path d={`M ${116 - w} 256 C ${106 - w} 150 150 96 200 94 C 250 96 ${294 + w} 150 ${284 + w} 256 L ${270 + w} 218 C 262 186 240 172 200 172 C 160 172 138 186 ${130 - w} 218 Z`} fill={p.hair} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
      {!p.hat && <g><path d="M 158 176 C 150 148 158 122 172 106 M 188 172 C 184 146 196 122 214 108 M 220 172 C 222 148 234 130 248 120 M 250 180 C 258 160 264 148 266 136" stroke="#4a3e36" strokeWidth={3.4} fill="none" strokeLinecap="round" /><path d="M 146 140 C 156 116 176 106 196 104" stroke="#fff" strokeWidth={6} opacity={0.16} fill="none" strokeLinecap="round" /></g>}
      {p.hat && <g><path d="M 118 168 C 112 108 136 72 168 74 C 184 74 190 86 200 86 C 210 86 216 74 232 74 C 264 72 288 108 282 168 Z" fill={p.hat} stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d="M 117 150 C 160 162 240 162 283 150 L 284 176 C 240 188 160 188 116 176 Z" fill={p.band} stroke={INK} strokeWidth={3} /><path d="M 72 184 C 110 160 290 160 328 184 C 320 214 262 212 200 212 C 138 212 80 214 72 184 Z" fill={p.hat} stroke={INK} strokeWidth={5} strokeLinejoin="round" /></g>}
      <Brow color={seed === 2 ? "#6a6660" : p.hair} y={242} dx={40} w={8} tilt={mood === "scared" ? -8 : 1} len={21} />
      <Eyes open={open} px={look * 4} iris="#33220f" y={264} dx={40} rx={14} mood={mood} />
      {seed === 1 && <g fill="none" stroke="#1a1614" strokeWidth={5}><circle cx={160} cy={264} r={25} fill="#dcecf4" fillOpacity={0.22} /><circle cx={240} cy={264} r={25} fill="#dcecf4" fillOpacity={0.22} /><path d="M 185 261 q 15 -8 30 0" /></g>}
      <Nose skin={p.skin} y={262} len={62} w={seed === 2 ? 1.2 : 0.95} />
      {p.st && <path d="M 158 352 C 172 334 192 338 200 344 C 208 338 228 334 242 352 C 226 358 212 354 200 352 C 188 354 174 358 158 352 Z" fill={p.st} stroke={INK} strokeWidth={3} strokeLinejoin="round" />}
      <Mouth m={cl(talk)} y={370} w={17} mood={mood} />
      {camera && <g><PlateCamera x={200} y={520} flash={flash} /><Sleeve s={[110, 466]} e={[84, 596]} h={[142, 542]} color={p.coat} skin={p.skin} /><Sleeve s={[290, 466]} e={[316, 596]} h={[258, 542]} color={p.coat} skin={p.skin} /></g>}
    </Box>
  );
};

// officers and guards of the 1320s -------------------------------------------------------------------------------------------------
export const Officer: React.FC<Base & { seed?: number; mood?: Mood; aim?: number; fire?: number }> = ({ seed = 0, mood = "stern", aim = 0, fire = 0, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = seed ? "#c99a72" : "#d8ab84", SHADE = seed ? "#a07450" : "#b0855f", C = seed ? "#4a5a6e" : "#a08a5c", D = seed ? "#3a485a" : "#86724a", grey = seed === 1;
  const open = 11 * (1 - cl(blink)), hx = mix(318, 366, aim), hy = mix(610, 470, aim);
  return (
    <Box height={height}>
      <Legs color={D} shoe="#1c120c" slim />
      <Tunic c={C} dark={D} cross open />
      <rect x={272} y={606} width={30} height={46} rx={6} fill="#5a3418" stroke={INK} strokeWidth={4} />
      {aim > 0 ? <Sleeve s={[112, 470]} e={[82, 556]} h={[100, 606]} color={C} skin={SKIN} w={23} /> : <Arms color={C} skin={SKIN} wave={wave} slim />}
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={90} y={268} />
      <path d="M 200 126 C 260 126 288 168 288 234 C 288 304 282 346 264 376 C 246 404 224 414 200 414 C 176 414 154 404 136 376 C 118 346 112 304 112 234 C 112 168 140 126 200 126 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 114 204 L 112 262 L 128 246 L 130 200 Z M 286 204 L 288 262 L 272 246 L 270 200 Z" fill={grey ? "#8a8680" : "#1a1310"} stroke={INK} strokeWidth={3} />
      <Brow color={grey ? "#4a4642" : "#17110e"} y={246} dx={41} w={11} tilt={mood === "stern" ? 8 : 0} len={24} />
      <Eyes open={open} px={look * 4} iris="#2a1a0e" y={268} dx={41} rx={14} mood={mood} />
      <Nose skin={SKIN} y={264} len={66} w={1.1} />
      <path d={seed ? "M 150 360 C 164 334 190 338 200 346 C 210 338 236 334 250 360 C 230 364 214 358 200 356 C 186 358 170 364 150 360 Z" : "M 142 344 C 160 356 180 334 200 344 C 220 334 240 356 258 344 C 250 372 218 364 200 358 C 182 364 150 372 142 344 Z"} fill={grey ? "#6a6660" : "#17110e"} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <Mouth m={cl(talk)} y={376} w={16} mood={mood === "stern" ? "neutral" : mood} />
      <PeakedCap c={C} band={seed ? "#2a3444" : "#7a2a24"} />
      {aim > 0 && <g><Pistol x={hx + 14} y={hy} rot={mix(70, 0, aim)} fire={fire} /><Sleeve s={[290, 466]} e={[318, mix(540, 474, aim)]} h={[hx, hy]} color={C} skin={SKIN} /></g>}
    </Box>
  );
};
export const Soldier: React.FC<Base & { seed?: number; mood?: Mood }> = ({ seed = 0, mood = "stern", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = ["#d0a078", "#deb28c", "#bf8c64"][seed % 3], SHADE = ["#a67a54", "#b68a66", "#966844"][seed % 3], C = "#9a8a62";
  const open = 12 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#84764f" shoe="#1c120c" slim />
      {/* cloth puttees */}
      {[169, 231].map((x) => [712, 728, 744].map((y) => <path key={`${x}${y}`} d={`M ${x - 13} ${y} l 26 6`} stroke="#5e5434" strokeWidth={3.5} />))}
      <Tunic c={C} dark="#807248" />
      {[[116, 616], [244, 616]].map(([x, y]) => <rect key={x} x={x} y={y - 24} width={40} height={30} rx={4} fill="#5a3418" stroke={INK} strokeWidth={3.5} />)}
      {/* a long Brno rifle at the shoulder */}
      <g transform="translate(316 640) rotate(4)"><path d="M -13 110 L 13 110 L 9 0 L 7 -190 L -7 -190 L -9 0 Z" fill="#7a4e2a" stroke={INK} strokeWidth={4} strokeLinejoin="round" /><rect x={-4} y={-300} width={8} height={122} fill="#3a3c42" stroke={INK} strokeWidth={3} /><path d="M -3 -300 L 0 -356 L 4 -300 Z" fill="#cfd4da" stroke={INK} strokeWidth={2.5} /><path d="M 6 -8 h 14" stroke={INK} strokeWidth={6} strokeLinecap="round" />{[-60, -130].map((y) => <rect key={y} x={-10} y={y} width={20} height={9} fill="#3a3c42" stroke={INK} strokeWidth={2} />)}</g>
      <Arms color={C} skin={SKIN} wave={wave} slim />
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={84} y={272} />
      <path d="M 200 130 C 254 130 282 172 282 238 C 282 306 272 346 254 376 C 238 402 220 412 200 412 C 180 412 162 402 146 376 C 128 346 118 306 118 238 C 118 172 146 130 200 130 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <Brow color="#1a1310" y={248} dx={39} w={10} tilt={mood === "stern" ? 6 : mood === "scared" ? -8 : 0} len={22} />
      <Eyes open={open} px={look * 4} iris="#2a1a0e" y={270} dx={39} rx={14} mood={mood} />
      <Nose skin={SKIN} y={266} len={62} w={1} />
      {seed % 3 !== 1 && <path d="M 164 350 C 178 338 192 340 200 345 C 208 340 222 338 236 350 C 220 355 210 353 200 352 C 190 353 180 355 164 350 Z" fill="#1a1310" stroke={INK} strokeWidth={2.5} />}
      <Mouth m={cl(talk)} y={370} w={16} mood={mood} />
      {/* steel helmet with a short brim and chin strap */}
      <path d="M 130 226 C 130 300 150 384 200 404 C 250 384 270 300 270 226" fill="none" stroke="#5a3418" strokeWidth={6} />
      <path d="M 108 214 C 98 128 144 78 200 76 C 256 78 302 128 292 214 Z" fill="#6c6a48" stroke={INK} strokeWidth={5.5} strokeLinejoin="round" />
      <path d="M 90 214 C 130 194 270 194 310 214 C 306 236 270 230 200 230 C 130 230 94 236 90 214 Z" fill="#5e5c3e" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 134 140 C 146 114 168 100 192 98" stroke="#fff" strokeWidth={7} opacity={0.25} fill="none" strokeLinecap="round" />
    </Box>
  );
};

// Ayatollah Kashani -------------------------------------------------------------------------------------------------------------
export const Kashani: React.FC<Base & { mood?: Mood }> = ({ mood = "stern", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#dcb48e", SHADE = "#b48a64", BEARD = "#dcd8ce", B2 = "#a8a298";
  const open = 10 * (1 - cl(blink)), wk = React.useContext(Rig).walk, ft = wk === undefined ? 0 : Math.cos(wk * Math.PI) * 30;
  return (
    <Box height={height}>
      <g fill="#2a1c12" stroke={INK} strokeWidth={2}><ellipse cx={wk === undefined ? 164 : 200 + ft} cy={764} rx={25} ry={10} /><ellipse cx={wk === undefined ? 236 : 200 - ft} cy={764} rx={25} ry={10} /></g>
      {/* long light labbada under a brown aba */}
      <path d="M 200 398 C 272 398 288 480 288 566 L 296 752 L 104 752 L 112 566 C 112 480 128 398 200 398 Z" fill="#d6cdb8" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 200 440 L 212 752" stroke="#a89c80" strokeWidth={4} /><path d="M 120 596 H 280" stroke="#efe9da" strokeWidth={22} /><path d="M 120 586 H 280 M 120 607 H 280" stroke={INK} strokeWidth={2.5} opacity={0.6} />
      {[-1, 1].map((f) => <path key={f} d={`M ${200 + f * 26} 398 C ${200 + f * 110} 398 ${200 + f * 124} 500 ${200 + f * 122} 590 L ${200 + f * 134} 756 L ${200 + f * 62} 756 C ${200 + f * 66} 640 ${200 + f * 52} 500 ${200 + f * 26} 398 Z`} fill="#5e4430" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />)}
      {[-1, 1].map((f) => <path key={f} d={`M ${200 + f * 32} 404 C ${200 + f * 58} 510 ${200 + f * 72} 640 ${200 + f * 69} 750`} stroke="#c9a44a" strokeWidth={4} fill="none" />)}
      <Arms color="#5e4430" skin={SKIN} wave={wave} />
      <Ears skin={SKIN} dx={90} y={272} />
      <path d="M 200 128 C 262 128 290 172 290 240 C 290 312 278 356 254 382 L 146 382 C 122 356 110 312 110 240 C 110 172 138 128 200 128 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* full broad beard, white at the edges, grey in the middle */}
      <path d="M 112 268 C 102 348 114 420 152 452 C 170 474 186 482 200 482 C 214 482 230 474 248 452 C 286 420 298 348 288 268 C 278 316 262 334 242 338 C 222 326 178 326 158 338 C 138 334 122 316 112 268 Z" fill={BEARD} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {["M 128 336 q 2 50 26 90", "M 150 356 q 6 50 26 92", "M 272 336 q -2 50 -26 90", "M 250 356 q -6 50 -26 92", "M 184 392 q 2 40 10 72", "M 216 392 q -2 40 -10 72", "M 200 396 v 70"].map((d) => <path key={d} d={d} stroke={B2} strokeWidth={4} fill="none" strokeLinecap="round" />)}
      <Mouth m={cl(talk)} y={366} w={18} mood={mood === "stern" ? "neutral" : mood} />
      <path d="M 146 356 C 162 330 188 332 200 342 C 212 332 238 330 254 356 C 232 366 214 356 200 354 C 186 356 168 366 146 356 Z" fill="#c4beb2" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M 128 304 q 14 -8 30 2 M 272 304 q -14 -8 -30 2" stroke={SHADE} strokeWidth={3.5} fill="none" />
      <Brow color="#3a342e" y={244} dx={42} w={14} tilt={mood === "stern" ? 6 : 0} len={27} arch={8} />
      <Eyes open={open} px={look * 4} iris="#2a1a0e" y={268} dx={42} rx={14} lid={1} bags mood={mood} />
      <Nose skin={SKIN} y={264} len={72} w={1.35} hump />
      {/* the black turban of a seyyed */}
      <path d="M 98 212 C 76 150 122 78 200 72 C 278 78 324 150 302 212 C 268 188 132 188 98 212 Z" fill="#1b1a1e" stroke={INK} strokeWidth={5.5} strokeLinejoin="round" />
      {["M 104 196 C 150 150 230 116 292 126", "M 98 172 C 140 126 200 96 262 94", "M 126 194 C 180 160 260 142 306 160", "M 300 196 C 270 172 240 164 216 166", "M 112 136 C 140 106 170 88 206 84"].map((d) => <path key={d} d={d} stroke="#4c4a54" strokeWidth={4.5} fill="none" strokeLinecap="round" />)}
    </Box>
  );
};

// PM Mohammad Saed ---------------------------------------------------------------------------------------------------------------
export const Saed: React.FC<Base & { mood?: Mood; paper?: boolean }> = ({ mood = "neutral", paper, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#e6c09e", SHADE = "#c09674", W = "#e4e0d8";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#23252c" /><Suit jacket="#2e3038" lapel="#24262d" tie="#3a3e52" broad />
      {!paper && <Arms color="#2e3038" skin={SKIN} wave={wave} cuff="#f4f4f0" />}
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={92} y={272} ry={35} />
      <path d="M 200 104 C 264 104 294 160 294 232 C 294 312 286 352 264 382 C 246 408 224 418 200 418 C 176 418 154 408 136 382 C 114 352 106 312 106 232 C 106 160 136 104 200 104 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 150 138 Q 176 116 212 120" stroke="#fff" strokeWidth={9} opacity={0.5} fill="none" strokeLinecap="round" />
      {[-1, 1].map((f) => <path key={f} d={`M ${200 + f * 93} 216 C ${200 + f * 116} 206 ${200 + f * 112} 250 ${200 + f * 98} 262 L ${200 + f * 84} 254 C ${200 + f * 80} 236 ${200 + f * 84} 222 ${200 + f * 93} 216 Z`} fill={W} stroke={INK} strokeWidth={4} strokeLinejoin="round" />)}
      <path d="M 160 190 Q 200 182 240 190 M 168 208 Q 200 202 232 208" stroke={SHADE} strokeWidth={3} fill="none" />
      <Brow color="#8a857c" y={238} dx={43} w={10} tilt={mood === "stern" ? 7 : 0} len={23} />
      <Eyes open={open} px={look * 4} iris="#4a3a28" y={268} dx={43} rx={14} bags mood={mood} />
      <g fill="none" stroke="#2a2420" strokeWidth={4.5}><circle cx={157} cy={268} r={28} fill="#dcecf4" fillOpacity={0.2} /><circle cx={243} cy={268} r={28} fill="#dcecf4" fillOpacity={0.2} /><path d="M 185 264 q 15 -9 30 0 M 129 264 L 110 258 M 271 264 L 290 258" /></g>
      <Nose skin={SKIN} y={268} len={64} w={1.25} />
      <path d="M 152 360 C 166 336 190 340 200 348 C 210 340 234 336 248 360 C 230 366 214 360 200 358 C 186 360 170 366 152 360 Z" fill={W} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M 150 400 Q 200 440 250 400" stroke={SHADE} strokeWidth={4} fill="none" strokeLinecap="round" />
      <Mouth m={cl(talk)} y={378} w={17} mood={mood === "stern" ? "neutral" : mood} />
      {paper && <g><path d="M 138 486 L 266 480 L 274 620 L 146 628 Z" fill="#f4ecd6" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" /><text x={204} y={516} textAnchor="middle" fontFamily={FONT_NUM} fontSize={23} fill="#8a1e26">اعلامیه</text>{[536, 552, 568, 584].map((y, i) => <path key={y} d={`M ${i === 3 ? 196 : 160} ${y + 2} L 256 ${y - 2}`} stroke="#6a5e4e" strokeWidth={4} />)}<circle cx={172} cy={600} r={13} fill="none" stroke="#b01e2a" strokeWidth={4} /><Sleeve s={[106, 470]} e={[76, 600]} h={[132, 584]} color="#2e3038" skin={SKIN} cuff="#f4f4f0" /><Sleeve s={[294, 470]} e={[330, 600]} h={[284, 580]} color="#2e3038" skin={SKIN} cuff="#f4f4f0" /></g>}
    </Box>
  );
};

// Asadollah Alam ----------------------------------------------------------------------------------------------------------------
export const Alam: React.FC<Base & { mood?: Mood; diary?: boolean }> = ({ mood = "neutral", diary, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#d9ae88", SHADE = "#b08460", HAIR = "#b9b6b0";
  const open = 10 * (1 - cl(blink)), C = "#3a3f4e";
  return (
    <Box height={height}>
      <Legs color="#2c303c" slim /><Suit jacket={C} lapel="#2f3340" tie="#6a2430" slim pin />
      {!diary && <Arms color={C} skin={SKIN} wave={wave} cuff="#f4f4f0" slim />}
      <path d="M 178 366 L 177 408 L 223 408 L 222 366 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      <Ears skin={SKIN} dx={81} y={264} ry={33} />
      <path d="M 200 116 C 250 116 276 160 278 224 C 280 284 268 326 254 360 C 242 398 222 420 200 420 C 178 420 158 398 146 360 C 132 326 120 284 122 224 C 124 160 150 116 200 116 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* silver hair brushed back from a high forehead, deep at the temples */}
      <path d="M 120 250 C 100 160 134 84 200 78 C 266 84 300 160 280 250 L 270 214 C 272 188 266 164 256 148 C 246 156 238 150 228 138 C 212 130 188 130 172 138 C 162 150 154 156 144 148 C 134 164 128 188 130 214 Z" fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {["M 176 134 C 178 114 190 100 208 92", "M 204 130 C 208 114 220 104 234 102", "M 150 146 C 150 122 162 106 180 96", "M 248 148 C 254 134 256 122 250 112"].map((d) => <path key={d} d={d} stroke="#7e7a74" strokeWidth={3.2} fill="none" strokeLinecap="round" />)}
      <path d="M 162 186 Q 200 178 238 186 M 168 204 Q 200 198 232 204" stroke={SHADE} strokeWidth={3} fill="none" />
      <Brow color="#2c2622" y={238} dx={38} w={11} tilt={mood === "stern" ? 7 : 1} len={24} arch={9} />
      <Eyes open={open} px={look * 4} iris="#2e1e10" y={264} dx={38} rx={14} lid={1} bags mood={mood} />
      <Nose skin={SKIN} y={258} len={82} w={1} hump />
      <path d="M 156 326 Q 144 354 160 382 M 244 326 Q 256 354 240 382" stroke={SHADE} strokeWidth={4} fill="none" strokeLinecap="round" />
      {talk > 0.05 || mood === "smile" ? <Mouth m={cl(talk)} y={378} w={17} mood={mood} /> : <path d="M 176 378 Q 200 384 226 375" stroke="#8a4a3c" strokeWidth={5} fill="none" strokeLinecap="round" />}
      {diary && <g>
        <g transform="translate(196 566) rotate(-4)"><path d="M -86 -46 Q -42 -60 0 -44 Q 42 -60 86 -46 L 86 50 Q 42 38 0 54 Q -42 38 -86 50 Z" fill="#6a2430" stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d="M -78 -48 Q -40 -60 0 -46 Q 40 -60 78 -48 L 78 40 Q 40 30 0 44 Q -40 30 -78 40 Z" fill="#f6eed8" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" /><path d="M 0 -46 V 44" stroke={INK} strokeWidth={3} />{[-28, -14, 0, 14].map((y) => <path key={y} d={`M 14 ${y} Q 40 ${y - 8} 66 ${y - 2} M -66 ${y - 2} Q -40 ${y - 8} -14 ${y}`} stroke="#5a6a8a" strokeWidth={2.8} fill="none" />)}</g>
        <Sleeve s={[112, 468]} e={[74, 592]} h={[116, 594]} color={C} skin={SKIN} cuff="#f4f4f0" w={23} /><path d="M 250 566 L 292 520" stroke={INK} strokeWidth={10} strokeLinecap="round" /><path d="M 254 562 L 290 522" stroke="#d4af37" strokeWidth={5} strokeLinecap="round" /><Sleeve s={[288, 468]} e={[330, 580]} h={[284, 566]} color={C} skin={SKIN} cuff="#f4f4f0" w={23} />
      </g>}
    </Box>
  );
};

// a British embassy man --------------------------------------------------------------------------------------------------------------
export const Briton: React.FC<Base & { mood?: Mood }> = ({ mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#f0c8b0", SHADE = "#cc9a82", G = "#a8602e", C = "#33363e";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <path d="M 330 606 L 336 752" stroke={INK} strokeWidth={15} strokeLinecap="round" /><path d="M 331 640 L 335 740" stroke="#2a2c34" strokeWidth={17} /><path d="M 329 610 Q 326 580 346 580" stroke="#7a4e2a" strokeWidth={9} fill="none" strokeLinecap="round" />
      <Legs color="#4a4c54" slim /><Suit jacket={C} lapel="#282a31" tie="#1e3a6e" slim />
      {[124, 146, 254, 276].map((x) => <path key={x} d={`M ${x} 432 L ${x + (x < 200 ? -8 : 8)} 655`} stroke="#6a6e7a" strokeWidth={2.2} opacity={0.8} />)}
      <Arms color={C} skin={SKIN} wave={wave} cuff="#f4f4f0" slim />
      <Neck shade={SHADE} /><Ears skin={SKIN} dx={82} y={270} />
      <path d="M 200 126 C 254 126 280 168 280 234 C 280 304 270 352 250 386 C 236 410 218 420 200 420 C 182 420 164 410 150 386 C 130 352 120 304 120 234 C 120 168 146 126 200 126 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {[-1, 1].map((f) => <path key={f} d={`M ${200 + f * 80} 200 L ${200 + f * 80} 262 L ${200 + f * 66} 244 L ${200 + f * 66} 200 Z`} fill={G} stroke={INK} strokeWidth={3} />)}
      <ellipse cx={146} cy={314} rx={19} ry={12} fill="#e07a68" opacity={0.4} /><ellipse cx={254} cy={314} rx={19} ry={12} fill="#e07a68" opacity={0.4} />
      <Brow color={G} y={244} dx={39} w={8} tilt={mood === "stern" ? 6 : -2} len={21} arch={9} />
      <Eyes open={open} px={look * 4} iris="#4a86b4" y={268} dx={39} rx={14} lid={1} mood={mood} />
      <Nose skin={SKIN} y={264} len={66} w={0.9} />
      <path d="M 134 344 C 150 356 178 332 200 344 C 222 332 250 356 266 344 C 262 370 222 366 200 356 C 178 366 138 370 134 344 Z" fill={G} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <Mouth m={cl(talk)} y={378} w={15} mood={mood === "stern" ? "neutral" : mood} />
      <path d="M 116 196 C 104 112 146 70 200 68 C 254 70 296 112 284 196 Z" fill="#1c1b1f" stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d="M 114 172 C 160 184 240 184 286 172 L 286 196 H 114 Z" fill="#3a3a44" />
      <path d="M 82 192 C 92 214 140 206 200 206 C 260 206 308 214 318 192 C 324 224 268 226 200 226 C 132 226 76 224 82 192 Z" fill="#1c1b1f" stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d="M 142 126 C 150 104 168 92 186 90" stroke="#fff" strokeWidth={7} opacity={0.25} fill="none" strokeLinecap="round" />
    </Box>
  );
};

// a Tudeh party man ---------------------------------------------------------------------------------------------------------------------
export const Tudeh: React.FC<Base & { mood?: Mood; paper?: boolean }> = ({ mood = "neutral", paper = true, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#cc9c74", SHADE = "#a47650", C = "#5a4a3a";
  const open = 12 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#3a4050" shoe="#3a2618" slim /><Suit jacket={C} lapel="#4a3c2e" tie="#000" shirt="#b8c4cc" slim tieless />
      <rect x={130} y={470} width={16} height={16} transform="rotate(12 138 478)" fill="#c4161c" stroke={INK} strokeWidth={2.5} />
      {!paper && <Arms color={C} skin={SKIN} wave={wave} slim />}
      <Neck shade={SHADE} /><Ears skin={SKIN} dx={84} y={270} />
      <path d="M 200 128 C 256 128 284 170 284 238 C 284 304 278 344 262 374 C 246 402 222 412 200 412 C 178 412 154 402 138 374 C 122 344 116 304 116 238 C 116 170 144 128 200 128 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 130 326 C 138 376 168 408 200 408 C 232 408 262 376 270 326 C 252 344 228 344 200 344 C 172 344 148 344 130 326 Z" fill="#2a201a" opacity={0.24} />
      <path d="M 116 200 L 114 262 L 130 244 L 132 200 Z M 284 200 L 286 262 L 270 244 L 268 200 Z" fill="#17110e" stroke={INK} strokeWidth={3} />
      <Brow color="#17110e" y={246} dx={41} w={11} tilt={mood === "stern" ? 7 : mood === "scared" ? -8 : 0} len={24} />
      <Eyes open={open} px={look * 4} iris="#2a1a0e" y={268} dx={41} rx={14} mood={mood} />
      <Nose skin={SKIN} y={264} len={64} w={1.15} />
      <path d="M 148 362 C 156 334 188 336 200 344 C 212 336 244 334 252 362 C 236 368 216 358 200 357 C 184 358 164 368 148 362 Z" fill="#17110e" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <Mouth m={cl(talk)} y={376} w={17} mood={mood === "stern" ? "neutral" : mood} />
      <path d="M 96 184 C 84 120 146 90 214 92 C 286 94 320 142 300 186 C 262 202 138 204 96 184 Z" fill="#6e6254" stroke={INK} strokeWidth={5.5} strokeLinejoin="round" /><path d="M 112 184 C 128 226 220 232 268 208 C 280 202 288 194 290 186 C 240 202 160 202 112 184 Z" fill="#54493d" stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d="M 200 93 C 180 120 178 160 184 194 M 206 93 C 240 116 262 150 268 192" stroke={INK} strokeWidth={2.5} fill="none" opacity={0.4} />
      {paper && <g><g transform="translate(200 560) rotate(5)"><rect x={-66} y={-52} width={132} height={112} fill="#efe6cc" stroke={INK} strokeWidth={4.5} /><text y={-20} textAnchor="middle" fontFamily={FONT_NUM} fontSize={34} fill="#c4161c">مردم</text><path d="M -56 -8 H 56" stroke={INK} strokeWidth={3} />{[8, 20, 32, 44].map((y) => <path key={y} d={`M 6 ${y} H 54`} stroke="#6a5e4e" strokeWidth={3.5} />)}<rect x={-54} y={4} width={50} height={44} fill="#9a917c" stroke={INK} strokeWidth={2} /></g><Sleeve s={[112, 468]} e={[72, 590]} h={[128, 580]} color={C} skin={SKIN} w={23} /><Sleeve s={[288, 468]} e={[334, 590]} h={[274, 582]} color={C} skin={SKIN} w={23} /></g>}
    </Box>
  );
};
