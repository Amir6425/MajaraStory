import React from "react";
import { Blush, Brow, Eyes, Mouth, torsoPath } from "./SyriaCast";

// Cast for the Cambodia video in the house caricature style (big head, small round body, 400x800 box, feet at y≈766).
//   PolPot  — Saloth Sar: smooth full round face, wide nose, fleshy half-smile, black hair combed back.
//             variant "student" (Paris, 1950), "teacher" (white shirt), "leader" (black shirt, red-white krama), "old" (1998).
//   KRSoldier — Khmer Rouge fighter: very young, black shirt, soft olive cap, krama round the neck, rubber sandals, AK.
//   Khmer   — people of Phnom Penh and the villages; kind = man | woman | teacher | doctor | engineer | worker | girl |
//             boy | monk | old. glasses adds round black glasses.
//   VietSoldier — People's Army of Vietnam, January 1979: green fatigues, green pith helmet with the red-gold star.
// Hands: lh / rh are targets in the rig's own coordinates (left = viewer's left); without them the arms hang.
export const INK = "#1d1512";
type P2 = [number, number];
export type KMood = "neutral" | "smile" | "stern" | "scared";
export type KBase = { blink?: number; talk?: number; look?: number; height?: number; walk?: number; lh?: P2; rh?: P2; tilt?: number; mood?: KMood; front?: React.ReactNode; back?: React.ReactNode; glasses?: boolean; side?: boolean; run?: boolean; turn?: number };
const cl = (v: number) => Math.min(1, Math.max(0, v));
const SKINS = ["#c98f62", "#b97f54", "#d7a274", "#ad7449", "#c2885a"], SHADES = ["#a26e46", "#935f3a", "#b08052", "#86552f", "#9c6840"];

const Box: React.FC<{ height: number; children: React.ReactNode }> = ({ height, children }) => (
  <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
    <defs><pattern id="krama" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="#f2ece0" /><rect width="11" height="11" fill="#c22a2a" /><rect x="11" y="11" width="11" height="11" fill="#c22a2a" /><rect x="11" width="11" height="11" fill="#e08a80" /></pattern></defs>
    {children}
  </svg>
);
// two short legs. walk = phase in steps. Front view: the feet lift in turn. side: a stride along +x in which the standing foot
// keeps its place on the ground (2 * STRIDE rig units per step), so nobody slides. run: longer steps, higher heels.
export const STRIDE = 44, STRIDE_RUN = 66;
const Legs: React.FC<{ color: string; shoe: string; walk?: number; bare?: string; side?: boolean; run?: boolean }> = ({ color, shoe, walk, bare, side, run }) => {
  if (side) { const A = run ? STRIDE_RUN : STRIDE; return <g>{[1, 0].map((k) => { const ph = (walk ?? 0.5) * Math.PI + k * Math.PI, fx = 200 + A * Math.cos(ph), u = Math.max(0, -Math.sin(ph)) * (run ? 62 : 26), hx = 200 + (k ? 10 : -10), kx = (hx + fx) / 2 + 12 + u * 0.5, d = `M ${hx} 640 Q ${kx} ${704 - u * 0.4} ${fx} ${756 - u}`, toe = -u * 0.5; return <g key={k} style={k ? { filter: "brightness(0.78)" } : undefined}><path d={d} stroke={INK} strokeWidth={31} strokeLinecap="round" fill="none" /><path d={d} stroke={color} strokeWidth={23} strokeLinecap="round" fill="none" />{bare && <circle cx={fx} cy={752 - u} r={11} fill={bare} />}<g transform={`translate(${fx + 9} ${766 - u}) rotate(${u > 0 ? toe + (Math.cos(ph) < 0 ? 26 : -8) : 0})`}><ellipse rx={27} ry={11} fill={shoe} stroke={INK} strokeWidth={3} /></g></g>; })}</g>; }
  const l = walk === undefined ? 0 : Math.max(0, Math.sin(walk * Math.PI)) * 30, r = walk === undefined ? 0 : Math.max(0, -Math.sin(walk * Math.PI)) * 30;
  return <g>{[[176, 164, 156, l], [224, 236, 246, r]].map(([a, b, f, u], i) => <g key={i}>
    <path d={`M ${a} 640 L ${b} ${758 - u}`} stroke={INK} strokeWidth={30} strokeLinecap="round" /><path d={`M ${a} 640 L ${b} ${758 - u}`} stroke={color} strokeWidth={22} strokeLinecap="round" />
    {bare && <path d={`M ${b} ${736 - u} V ${758 - u}`} stroke={bare} strokeWidth={22} />}
    <ellipse cx={f} cy={766 - u} rx={25} ry={11 + u * 0.12} fill={shoe} stroke={INK} strokeWidth={3} />{bare && <path d={`M ${f - 14} ${760 - u} L ${f + 6} ${770 - u} M ${f + 12} ${760 - u} L ${f - 6} ${770 - u}`} stroke="#0c0a0a" strokeWidth={5} />}</g>)}</g>;
};
// free hands swing against the legs
const swing = (sd: 1 | -1, walk?: number, side?: boolean, run?: boolean): P2 | undefined => walk === undefined ? undefined : side ? (run ? [200 + sd * 86 + sd * 8 - sd * Math.cos(walk * Math.PI) * 62, 556 - Math.abs(Math.cos(walk * Math.PI)) * 40] : [200 + sd * 100 - sd * Math.cos(walk * Math.PI) * 34, 612 - Math.abs(Math.cos(walk * Math.PI)) * 12]) : [200 + sd * (110 - Math.max(0, -sd * Math.sin(walk * Math.PI)) * 16), 614 - Math.max(0, -sd * Math.sin(walk * Math.PI)) * 40];
const Arm: React.FC<{ side: 1 | -1; to?: P2; color: string; skin: string; short?: boolean }> = ({ side, to, color, skin, short }) => {
  const s: P2 = [200 + side * 86, 466], h: P2 = to ?? [200 + side * 110, 614];
  const dx = h[0] - s[0], dy = h[1] - s[1], L = Math.hypot(dx, dy) || 1, b = Math.max(16, 58 - L * 0.2);
  // the elbow always falls outward / down
  let nx = -dy / L, ny = dx / L; if (nx * side + ny * 0.6 < 0) { nx = -nx; ny = -ny; }
  const c: P2 = [(s[0] + h[0]) / 2 + nx * b, (s[1] + h[1]) / 2 + ny * b], d = `M ${s[0]} ${s[1]} Q ${c[0]} ${c[1]} ${h[0]} ${h[1]}`;
  return <g fill="none" strokeLinecap="round"><path d={d} stroke={INK} strokeWidth={33} /><path d={d} stroke={short ? skin : color} strokeWidth={24} />
    {short && <g><path d={d} pathLength={1} strokeDasharray="0.42 2" stroke={INK} strokeWidth={38} strokeLinecap="butt" /><path d={d} pathLength={1} strokeDasharray="0.4 2" stroke={color} strokeWidth={28} strokeLinecap="butt" /><circle cx={s[0]} cy={s[1]} r={14} fill={color} /></g>}
    <circle cx={h[0]} cy={h[1]} r={16} fill={skin} stroke={INK} strokeWidth={4.5} /></g>;
};
const Neck: React.FC<{ c: string }> = ({ c }) => <path d="M 176 366 L 174 410 Q 200 424 226 410 L 224 366 Z" fill={c} stroke={INK} strokeWidth={4} />;
const Ears: React.FC<{ skin: string; dx: number; y: number }> = ({ skin, dx, y }) => <g>{[-1, 1].map((s) => <g key={s}><ellipse cx={200 + s * dx} cy={y} rx={17} ry={27} fill={skin} stroke={INK} strokeWidth={5} /><path d={`M ${200 + s * (dx + 5)} ${y - 13} q ${s * 8} 12 ${-s * 2} 24`} stroke={INK} strokeWidth={2.5} fill="none" opacity={0.5} /></g>)}</g>;
const HEAD = "M 200 126 C 260 126 288 172 288 236 C 288 306 276 352 256 382 C 240 404 222 414 200 414 C 178 414 160 404 144 382 C 124 352 112 306 112 236 C 112 172 140 126 200 126 Z";
const Face: React.FC<{ skin: string; chub?: number }> = ({ skin, chub = 0 }) => chub ? <path d={`M 200 124 C ${264 + chub} 124 ${292 + chub} 172 ${292 + chub} 240 C ${294 + chub} 312 ${284 + chub} 358 ${258 + chub * 0.7} 390 C 242 410 224 420 200 420 C 176 420 158 410 ${142 - chub * 0.7} 390 C ${116 - chub} 358 ${106 - chub} 312 ${108 - chub} 240 C ${108 - chub} 172 ${136 - chub} 124 200 124 Z`} fill={skin} stroke={INK} strokeWidth={6} /> : <path d={HEAD} fill={skin} stroke={INK} strokeWidth={6} />;
const Nose: React.FC<{ skin: string; w?: number }> = ({ skin, w = 1 }) => <g><path d={`M 195 272 C 195 292 190 300 ${182 - 7 * w} 310 C ${178 - 8 * w} 326 ${192 - w} 328 200 325 C ${208 + w} 328 ${222 + 8 * w} 326 ${218 + 7 * w} 310 C 210 300 205 292 205 272`} fill={skin} stroke={INK} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" /><path d="M 186 318 q 5 4 9 0 M 205 318 q 5 4 9 0" stroke={INK} strokeWidth={2.6} fill="none" strokeLinecap="round" /></g>;
export const RoundSpecs: React.FC<{ y?: number; dx?: number; r?: number; crack?: boolean }> = ({ y = 262, dx = 43, r = 34, crack }) => <g fill="none" stroke="#15100d" strokeWidth={8}>{[-1, 1].map((s) => <g key={s}><circle cx={200 + s * dx} cy={y} r={r} fill="#dff2fa" fillOpacity={0.28} /><path d={`M ${200 + s * dx - 18} ${y - 6} L ${200 + s * dx - 2} ${y - 22}`} stroke="#fff" strokeWidth={5} opacity={0.8} strokeLinecap="round" />{crack && <path d={`M ${200 + s * dx - 26} ${y - 18} L ${200 + s * dx} ${y} L ${200 + s * dx + 24} ${y - 14} M ${200 + s * dx} ${y} L ${200 + s * dx - 8} ${y + 30}`} stroke="#fff" strokeWidth={4} />}</g>)}<path d={`M ${200 - dx + r} ${y - 6} Q 200 ${y - 18} ${200 + dx - r} ${y - 6} M ${200 - dx - r} ${y - 4} L 108 ${y - 10} M ${200 + dx + r} ${y - 4} L 292 ${y - 10}`} /></g>;
const Lips: React.FC<{ y: number; w: number; mood: KMood; talk: number; lip: string }> = ({ y, w, mood, talk, lip }) => talk > 0.05 ? <Mouth m={cl(talk)} y={y} w={w} mood={mood} /> : (
  <g fill="none" strokeLinecap="round"><path d={mood === "smile" ? `M ${200 - w - 6} ${y - 4} Q 200 ${y + 18} ${200 + w + 6} ${y - 4}` : mood === "scared" ? `M ${200 - w} ${y + 6} Q 200 ${y - 8} ${200 + w} ${y + 6}` : mood === "stern" ? `M ${200 - w} ${y + 2} Q 200 ${y - 3} ${200 + w} ${y + 2}` : `M ${200 - w} ${y} Q 200 ${y + 5} ${200 + w} ${y}`} stroke={INK} strokeWidth={5} /><path d={`M ${200 - w * 0.6} ${y + (mood === "smile" ? 20 : 11)} Q 200 ${y + (mood === "smile" ? 25 : 16)} ${200 + w * 0.6} ${y + (mood === "smile" ? 20 : 11)}`} stroke={lip} strokeWidth={5} opacity={0.75} /></g>
);
// red-white checked scarf round the neck, one long end down the front
const Krama: React.FC<{ hang?: boolean; c?: string }> = ({ hang = true, c = "url(#krama)" }) => <g fill={c} stroke={INK} strokeWidth={4.5} strokeLinejoin="round">{hang && <path d="M 222 424 L 262 420 L 270 566 L 232 572 Z" />}{hang && <path d="M 233 572 l -2 14 M 243 571 l 0 14 M 254 569 l 1 14 M 265 567 l 3 13" />}<path d="M 142 410 C 160 394 240 394 258 410 C 268 430 240 448 200 448 C 160 448 132 430 142 410 Z" /><path d="M 160 424 Q 200 440 244 420" fill="none" strokeWidth={3} opacity={0.6} /></g>;
const Shirt: React.FC<{ c: string; dark: string; pockets?: number }> = ({ c, dark, pockets = 1 }) => <g><path d={torsoPath(true)} fill={c} stroke={INK} strokeWidth={6} /><path d="M 200 410 V 672" stroke={dark} strokeWidth={4} />{[470, 520, 570, 620].map((y) => <circle key={y} cx={207} cy={y} r={4.5} fill={dark} />)}{pockets > 0 && <path d="M 232 482 h 38 v 40 q -19 8 -38 0 Z" fill={c} stroke={dark} strokeWidth={4} />}{pockets > 1 && <path d="M 130 482 h 38 v 40 q -19 8 -38 0 Z" fill={c} stroke={dark} strokeWidth={4} />}</g>;
const Collar: React.FC<{ c: string }> = ({ c }) => <path d="M 170 396 L 150 432 L 186 446 L 200 420 L 214 446 L 250 432 L 230 396 L 200 418 Z" fill={c} stroke={INK} strokeWidth={4} strokeLinejoin="round" />;
export const AK: React.FC<{ fire?: number }> = ({ fire = 0 }) => <g stroke={INK} strokeLinejoin="round"><path d="M -4 -10 L -84 -2 L -92 30 L -4 14 Z" fill="#7a4a26" strokeWidth={4} /><rect x={-6} y={-12} width={104} height={26} rx={4} fill="#2c2b2d" strokeWidth={4} /><path d="M 40 14 Q 40 52 70 72 L 90 58 Q 68 42 68 14 Z" fill="#3a3836" strokeWidth={4} /><path d="M 4 14 l -8 34 l 18 2 l 8 -36 Z" fill="#7a4a26" strokeWidth={4} /><rect x={98} y={-10} width={62} height={18} rx={4} fill="#7a4a26" strokeWidth={4} /><path d="M 160 -3 H 222 M 206 -3 v -16" strokeWidth={9} />{fire > 0 && <g transform={`translate(228 -3) scale(${0.6 + fire * 0.7})`}><path d="M 0 -12 L 34 -44 L 40 -16 L 104 -26 L 62 0 L 104 26 L 40 16 L 34 44 L 0 12 Z" fill="#ffb02a" strokeWidth={4} /><path d="M 4 -7 L 34 -14 L 66 0 L 34 14 L 4 7 Z" fill="#fff6c8" stroke="none" /></g>}</g>;

export const PolPot: React.FC<KBase & { variant?: "student" | "teacher" | "leader" | "old" }> = ({ variant = "leader", mood = "smile", blink = 0, talk = 0, look = 0, height = 800, walk, lh, rh, tilt = 0, side, run, turn = 0, front, back, glasses }) => {
  const old = variant === "old", leader = variant === "leader", young = variant === "student" || variant === "teacher";
  const SKIN = old ? "#d0a27c" : "#d9a878", SHADE = "#ae7c52", HAIR = old ? "#d8d6d0" : "#17120f", LN = old ? "#a5a29a" : "#3b332d";
  const c = leader ? "#26252a" : variant === "student" ? "#4a4e58" : old ? "#c4cdd2" : "#f3efe4", dk = leader ? "#45434a" : variant === "student" ? "#333640" : old ? "#8d979c" : "#bdb6a4";
  const open = 10.5 * (1 - cl(blink)) * (mood === "smile" ? 0.82 : 1);
  return <Box height={height}>{back}
    <Legs color={leader ? "#201f24" : young ? "#3a3c44" : "#5c5648"} shoe={leader || old ? "#17120f" : "#2a1a12"} walk={walk} side={side} run={run} bare={leader || old ? SKIN : undefined} />
    <path d={torsoPath(false)} fill={c} stroke={INK} strokeWidth={6} />
    {variant === "student" ? <g><path d="M 168 400 L 200 520 L 232 400 Z" fill="#f4f0e6" stroke={INK} strokeWidth={4} /><path d="M 192 416 H 208 L 214 500 L 200 518 L 186 500 Z" fill="#7a2228" stroke={INK} strokeWidth={3} /><path d="M 164 402 L 148 472 L 182 460 L 200 530 M 236 402 L 252 472 L 218 460 L 200 530 V 672" fill="none" stroke={INK} strokeWidth={4} strokeLinejoin="round" /></g>
      : <g><path d="M 200 412 V 672" stroke={dk} strokeWidth={4} />{[466, 516, 566, 616].map((y) => <circle key={y} cx={208} cy={y} r={5} fill={dk} />)}<path d="M 238 478 h 42 v 44 q -21 8 -42 0 Z M 122 478 h 42 v 44 q -21 8 -42 0 Z" fill={c} stroke={dk} strokeWidth={4} />{variant === "teacher" && <path d="M 252 482 V 460 M 264 482 V 464" stroke="#2a4a8a" strokeWidth={6} strokeLinecap="round" />}</g>}
    <Neck c={SHADE} />{variant !== "student" && <Collar c={c} />}{leader && <Krama />}{old && <path d="M 118 414 C 104 470 108 560 118 610 L 152 606 C 144 550 146 470 160 408 Z" fill="url(#krama)" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />}
    <Arm side={-1} to={lh ?? swing(-1, walk, side, run)} color={c} skin={SKIN} short={variant === "teacher" || old} />
    <g transform={`rotate(${tilt} 200 410)`}>
      <Ears skin={SKIN} dx={100} y={274} /><Face skin={SKIN} chub={old ? 9 : young ? 3 : 7} />
      <Blush y={322} dx={64} o={0.2} />
      {/* thick hair combed straight back from a broad forehead; the hairline climbs with age */}
      <path d={young ? "M 102 240 C 90 148 142 100 204 98 C 266 100 310 148 298 240 C 292 206 280 186 264 176 C 238 168 214 176 196 162 C 176 180 152 172 138 184 C 122 196 108 210 102 240 Z" : `M 99 246 C 86 154 140 ${old ? 108 : 100} 200 ${old ? 106 : 98} C 262 ${old ? 108 : 100} 314 154 301 246 C 294 208 284 184 266 ${old ? 160 : 168} C 236 ${old ? 146 : 154} 164 ${old ? 146 : 154} 134 ${old ? 160 : 168} C 116 184 106 208 99 246 Z`} fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {[140, 168, 200, 232, 260].map((x) => <path key={x} d={`M ${x} ${156 - (young ? 0 : 2)} Q ${x + (x - 200) * 0.06} 132 ${x - (x - 200) * 0.1} 112`} stroke={LN} strokeWidth={3.5} fill="none" strokeLinecap="round" />)}
      {old && <g stroke={SHADE} strokeWidth={3} fill="none" opacity={0.8}><path d="M 158 184 Q 200 176 242 184 M 164 202 Q 200 196 236 202 M 142 326 Q 148 350 160 364 M 258 326 Q 252 350 240 364" /><ellipse cx={262} cy={214} rx={7} ry={5} fill={SHADE} stroke="none" /><ellipse cx={136} cy={204} rx={5} ry={4} fill={SHADE} stroke="none" /></g>}
      <g transform={`translate(${turn * 17} 0)`}>
      <Brow color={old ? "#8e8a82" : "#1a1512"} y={232} dx={45} w={9} tilt={mood === "stern" ? 7 : mood === "scared" ? -6 : 0} len={26} arch={6} />
      <Eyes open={open} px={look * 4} iris="#1f1510" y={262} dx={45} rx={15} mood={mood} bags={old} />
      <Nose skin={SKIN} w={1.7} /><Lips y={358} w={26} mood={mood} talk={talk} lip="#b06250" />
      <path d="M 150 392 Q 200 416 250 392" stroke={SHADE} strokeWidth={4} fill="none" opacity={0.7} strokeLinecap="round" />
      {glasses && <RoundSpecs />}
      </g>
    </g>
    <Arm side={1} to={rh ?? swing(1, walk, side, run)} color={c} skin={SKIN} short={variant === "teacher" || old} />{front}
  </Box>;
};

export const KRSoldier: React.FC<KBase & { seed?: number; gun?: boolean; band?: boolean; raise?: number; fire?: number }> = ({ seed = 0, gun = true, band, raise = 0, fire = 0, mood = "stern", blink = 0, talk = 0, look = 0, height = 800, walk, lh, rh, tilt = 0, side, run, turn = 0, front, back }) => {
  const SKIN = SKINS[seed % 5], SHADE = SHADES[seed % 5], BL = ["#29282e", "#302f36", "#232329"][seed % 3], CAP = ["#56623c", "#4d5a38", "#5f6a42"][seed % 3], hold = gun && !lh && !rh;
  return <Box height={height}>{back}
    <Legs color={BL} shoe="#17120f" walk={walk} side={side} run={run} bare={SKIN} /><Shirt c={BL} dark="#4c4a54" pockets={2} /><Neck c={SHADE} /><Krama />
    {hold && <g transform={`translate(${168 + raise * 92 - fire * 5} ${560 - raise * 112 + fire * 13}) rotate(${-34 - raise * 37 - fire * 3})`}><AK fire={fire} /></g>}
    <Arm side={-1} to={lh ?? (hold ? [160 + raise * 96, 574 - raise * 112 + fire * 12] : swing(-1, walk, side, run))} color={BL} skin={SKIN} />
    <g transform={`rotate(${tilt} 200 410)`}>
      <Ears skin={SKIN} dx={96} y={278} /><Face skin={SKIN} />
      <path d="M 112 256 C 106 220 112 196 124 188 L 128 246 Z M 288 256 C 294 220 288 196 276 188 L 272 246 Z" fill="#17120f" />
      {band ? <g><path d="M 106 234 C 96 150 146 108 200 108 C 254 108 304 150 294 234 C 240 204 160 204 106 234 Z" fill="url(#krama)" stroke={INK} strokeWidth={5} /><path d="M 292 222 q 40 0 46 40 l -24 -2 l -8 22 Q 296 250 288 236 Z" fill="url(#krama)" stroke={INK} strokeWidth={4} /></g>
        : <g><path d="M 102 212 C 88 138 134 92 202 92 C 268 92 312 138 298 212 C 240 190 160 190 102 212 Z" fill={CAP} stroke={INK} strokeWidth={5.5} strokeLinejoin="round" /><path d="M 104 194 C 160 172 240 172 296 194" stroke="#343e22" strokeWidth={4} fill="none" /><path d="M 104 210 C 160 188 240 188 296 210 C 306 232 296 238 280 234 C 230 214 170 214 120 234 C 104 238 94 232 104 210 Z" fill="#465231" stroke={INK} strokeWidth={5} strokeLinejoin="round" /></g>}
      <g transform={`translate(${turn * 17} 0)`}>
      <Brow color="#15100d" y={248} dx={42} w={8} tilt={mood === "stern" ? 8 : mood === "scared" ? -8 : 0} len={24} arch={4} />
      <Eyes open={11 * (1 - cl(blink))} px={look * 5} iris="#1f1510" y={276} dx={42} rx={14} mood={mood} />
      <Nose skin={SKIN} w={1.2} /><Lips y={362} w={20} mood={mood} talk={talk} lip="#9a5240" /></g>
    </g>
    <Arm side={1} to={rh ?? (hold ? [276 + raise * 26, 494 - raise * 158 + fire * 12] : swing(1, walk, side, run))} color={BL} skin={SKIN} />{front}
  </Box>;
};

export type KKind = "man" | "woman" | "teacher" | "doctor" | "engineer" | "worker" | "girl" | "boy" | "monk" | "old";
export const Khmer: React.FC<KBase & { kind?: KKind; seed?: number; hat?: boolean; tie?: boolean; tag?: string }> = ({ kind = "man", seed = 0, hat, glasses, tag, mood = "neutral", blink = 0, talk = 0, look = 0, height = 800, walk, lh, rh, tilt = 0, side, run, turn = 0, front, back }) => {
  const i = seed % 5, SKIN = SKINS[(i + 2) % 5], SHADE = SHADES[(i + 2) % 5], fem = kind === "woman" || kind === "girl", kid = kind === "girl" || kind === "boy", worker = kind === "worker", monk = kind === "monk", old = kind === "old";
  const c = worker ? ["#3b3a42", "#45434a", "#34333a", "#4a4640", "#3d3c46"][i] : kind === "teacher" ? "#f4f0e4" : kind === "doctor" ? "#cfe0ea" : kind === "engineer" ? "#d2b374" : fem ? ["#e0a93e", "#d9614e", "#7fb3a4", "#f0e6cf", "#b56a9a"][i] : ["#5b8ab0", "#d8c9a0", "#a85a42", "#6f9360", "#e6ddc8"][i];
  const dk = worker ? "#5d5a64" : "#00000044", pants = worker ? c : ["#3a4254", "#4d4438", "#33363f", "#5a4a3a", "#3c4a48"][i], HAIR = old ? "#cfcac0" : "#17110e", bare = worker || kid;
  const short = !worker && !monk && kind !== "doctor";
  const open = (kid ? 13 : 11) * (1 - cl(blink));
  return <Box height={height}>{back}
    {fem && !worker ? <g>{[[178, 170], [222, 230]].map(([a, b], k) => { const u = walk === undefined ? 0 : Math.max(0, (k ? -1 : 1) * Math.sin(walk * Math.PI)) * 24; return <g key={k}><path d={`M ${a} 690 L ${b} ${756 - u}`} stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d={`M ${a} 690 L ${b} ${756 - u}`} stroke={SKIN} strokeWidth={18} strokeLinecap="round" /><ellipse cx={b + (k ? 8 : -8)} cy={766 - u} rx={22} ry={9} fill="#5a3420" stroke={INK} strokeWidth={3} /></g>; })}</g> : <Legs color={monk ? SKIN : pants} shoe={bare ? SKIN : "#2a1a12"} walk={walk} side={side} run={run} />}
    <Shirt c={monk ? "#e08a28" : c} dark={dk} pockets={worker || kind === "engineer" ? 2 : kind === "teacher" ? 1 : 0} />
    {fem && !worker && <path d="M 112 590 C 100 640 104 690 108 716 H 292 C 296 690 300 640 288 590 Q 200 616 112 590 Z" fill={["#5a2a6a", "#2a4a6a", "#8a2a3a", "#2f5a4a", "#3a3a5a"][i]} stroke={INK} strokeWidth={6} strokeLinejoin="round" />}{fem && !worker && <path d="M 106 690 Q 200 708 294 690" stroke="#e0b040" strokeWidth={9} fill="none" />}
    {monk && <path d="M 226 398 C 288 410 298 490 292 566 L 300 700 H 100 L 110 560 C 130 500 180 440 226 398 Z" fill="#e88f22" stroke={INK} strokeWidth={6} strokeLinejoin="round" />}{monk && <path d="M 236 410 C 190 480 150 560 140 690 M 262 430 C 226 500 190 580 184 696" stroke="#b0641a" strokeWidth={5} fill="none" />}
    <Neck c={SHADE} />
    {kind === "doctor" ? <g><path d="M 200 398 C 278 398 296 480 292 566 C 290 620 284 664 276 704 H 216 V 520 L 236 404 Z M 200 398 C 122 398 104 480 108 566 C 110 620 116 664 124 704 H 184 V 520 L 164 404 Z" fill="#fbfbf7" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d="M 166 404 C 148 450 152 490 176 510 M 234 404 C 252 450 248 490 224 510 M 176 510 Q 200 530 224 510 M 200 520 V 552" fill="none" stroke="#2a2d33" strokeWidth={7} strokeLinecap="round" /><circle cx={200} cy={562} r={14} fill="#c8ccd2" stroke={INK} strokeWidth={4} /></g>
      : !monk && <Collar c={c} />}
    {kind === "teacher" && <path d="M 191 424 H 209 L 216 530 L 200 552 L 184 530 Z" fill="#7a2a2a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />}{kind === "teacher" && <path d="M 246 486 V 462 M 258 486 V 466" stroke="#2a4a8a" strokeWidth={6} strokeLinecap="round" />}
    {worker && seed % 2 === 0 && <Krama hang={false} c={["url(#krama)", "#6a7a8a"][Math.floor(seed / 2) % 2]} />}
    {tag && <g><rect x={150} y={470} width={100} height={62} fill="#f8f5ea" stroke={INK} strokeWidth={5} /><text x={200} y={516} textAnchor="middle" fontFamily="Arial" fontWeight={700} fontSize={44} fill={INK}>{tag}</text></g>}
    <Arm side={-1} to={lh ?? swing(-1, walk, side, run)} color={kind === "doctor" ? "#fbfbf7" : monk ? SKIN : c} skin={SKIN} short={short} />
    <g transform={`rotate(${tilt} 200 410)`}>
      {fem && <path d={kid ? "M 104 210 C 84 280 88 340 104 366 L 296 366 C 312 340 316 280 296 210 Z" : "M 102 210 C 78 300 84 390 104 436 L 296 436 C 316 390 322 300 298 210 Z"} fill={HAIR} stroke={INK} strokeWidth={5} />}
      <Ears skin={SKIN} dx={96} y={276} /><Face skin={SKIN} chub={kid ? 4 : 0} /><Blush y={318} dx={60} o={kid ? 0.32 : 0.2} />
      {monk ? <path d="M 118 200 Q 150 132 200 128 Q 252 132 282 200" stroke={SHADE} strokeWidth={5} fill="none" opacity={0.5} />
        : hat ? null
        : fem ? <path d="M 104 256 C 84 156 138 100 200 98 C 262 100 316 156 296 256 C 292 214 276 184 250 172 C 226 186 176 192 146 188 C 124 200 110 224 104 256 Z" fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        : <path d={["M 108 236 C 96 152 146 104 204 104 C 262 106 304 152 292 236 C 284 204 268 184 240 180 C 216 196 160 176 134 192 C 120 202 112 216 108 236 Z", "M 108 236 C 98 150 148 106 200 106 C 254 106 302 150 292 236 C 288 206 276 180 262 170 C 236 160 214 178 180 168 C 156 164 140 180 128 192 C 118 204 112 220 108 236 Z"][seed % 2]} fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
      {!monk && !hat && <path d="M 146 136 Q 190 112 240 122 M 160 154 Q 200 134 252 148" stroke={old ? "#a39e92" : "#3d332c"} strokeWidth={3.5} fill="none" strokeLinecap="round" />}
      {old && <path d="M 156 206 Q 200 198 244 206 M 142 330 Q 148 350 158 360 M 258 330 Q 252 350 242 360" stroke={SHADE} strokeWidth={3} fill="none" />}
      {kind === "engineer" && <g><path d="M 104 206 C 98 128 146 90 200 90 C 254 90 302 128 296 206 Z" fill="#f2b92c" stroke={INK} strokeWidth={6} /><path d="M 176 94 Q 200 84 224 94 L 228 200 H 172 Z" fill="#ffd25a" stroke={INK} strokeWidth={4} /><path d="M 88 206 Q 200 178 312 206 Q 316 224 300 224 Q 200 200 100 224 Q 84 224 88 206 Z" fill="#f2b92c" stroke={INK} strokeWidth={5} /></g>}
      {hat && <g><path d="M 108 238 C 104 210 120 190 140 186 H 260 C 280 190 296 210 292 238 L 276 210 H 124 Z" fill={HAIR} /><path d="M 40 216 Q 120 130 200 84 Q 280 130 360 216 Q 280 244 200 244 Q 120 244 40 216 Z" fill="#e3c27a" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d="M 200 88 L 120 234 M 200 88 L 170 242 M 200 88 L 232 242 M 200 88 L 284 232 M 84 184 Q 200 216 316 184 M 126 146 Q 200 168 274 146" stroke="#a8854a" strokeWidth={3.5} fill="none" /></g>}
      <g transform={`translate(${turn * 17} 0)`}>
      <Brow color={old ? "#8e897e" : "#17110e"} y={fem ? 236 : 238} dx={43} w={fem ? 6 : 8} tilt={mood === "stern" ? 7 : mood === "scared" ? -9 : 0} len={23} arch={fem ? 9 : 5} />
      <Eyes open={open} px={look * 5} iris="#241812" y={264} dx={43} rx={kid ? 16 : 14} mood={mood} />
      {fem && open > 3 && <path d="M 140 254 l -9 -7 M 260 254 l 9 -7" stroke={INK} strokeWidth={4} strokeLinecap="round" />}
      <Nose skin={SKIN} w={fem || kid ? 0.6 : 1.2} /><Lips y={360} w={fem ? 17 : 20} mood={mood} talk={talk} lip={fem ? "#c04a4a" : "#9a5240"} />
      {glasses && <RoundSpecs />}
      </g>
    </g>
    <Arm side={1} to={rh ?? swing(1, walk, side, run)} color={kind === "doctor" ? "#fbfbf7" : monk ? "#e88f22" : c} skin={SKIN} short={short} />{front}
  </Box>;
};

export const VietSoldier: React.FC<KBase & { seed?: number; gun?: boolean }> = ({ seed = 0, gun = true, mood = "stern", blink = 0, talk = 0, look = 0, height = 800, walk, lh, rh, side, run, turn = 0, front }) => {
  const SKIN = ["#dcb084", "#d0a076", "#e2ba90"][seed % 3], G = "#6f7f45", hold = gun && !lh && !rh;
  return <Box height={height}>
    <Legs color={G} shoe="#2c3a22" walk={walk} side={side} run={run} /><Shirt c={G} dark="#4c5a2c" pockets={2} /><path d="M 112 604 Q 200 632 288 604" stroke="#4a3018" strokeWidth={18} fill="none" /><rect x={186} y={606} width={28} height={24} fill="#d0a63a" stroke={INK} strokeWidth={4} /><Neck c="#a87c54" /><Collar c={G} />
    <g fill="#d22a26" stroke={INK} strokeWidth={3}><rect x={156} y={414} width={20} height={16} transform="rotate(24 166 422)" /><rect x={224} y={414} width={20} height={16} transform="rotate(-24 234 422)" /></g>
    {hold && <g transform="translate(168 560) rotate(-34)"><AK /></g>}<Arm side={-1} to={lh ?? (hold ? [160, 574] : undefined)} color={G} skin={SKIN} />
    <Ears skin={SKIN} dx={96} y={278} /><Face skin={SKIN} /><path d="M 112 256 C 108 220 114 200 126 192 L 128 240 Z M 288 256 C 292 220 286 200 274 192 L 272 240 Z" fill="#17110e" />
    <path d="M 116 198 C 112 120 150 84 200 82 C 250 84 288 120 284 198 Z" fill="#76874a" stroke={INK} strokeWidth={6} /><path d="M 70 214 Q 120 180 200 178 Q 280 180 330 214 Q 330 232 306 230 Q 200 204 94 230 Q 70 232 70 214 Z" fill="#66763e" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <circle cx={200} cy={146} r={21} fill="#d22a26" stroke="#e8c040" strokeWidth={5} /><path d="M 200 131 l 4 10 h 11 l -9 7 l 3 11 l -9 -7 l -9 7 l 3 -11 l -9 -7 h 11 Z" fill="#ffd84a" />
    <g transform={`translate(${turn * 17} 0)`}><Brow color="#17110e" y={246} dx={42} w={8} tilt={mood === "stern" ? 6 : 0} len={23} arch={4} /><Eyes open={11 * (1 - cl(blink))} px={look * 5} iris="#1f1510" y={272} dx={42} rx={14} mood={mood} /><Nose skin={SKIN} w={0.9} /><Lips y={360} w={20} mood={mood} talk={talk} lip="#a85a48" /></g>
    <Arm side={1} to={rh ?? (hold ? [276, 494] : undefined)} color={G} skin={SKIN} />{front}
  </Box>;
};
