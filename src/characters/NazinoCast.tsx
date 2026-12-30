import React from "react";
import { Brow, Eyes, Mouth } from "./SyriaCast";
import { Box, Neck } from "./BagramCast";
import { Arms, Ears, Legs, Nose, Rig, Sleeve } from "./ShahCast";

// Cast of the Nazino video (V35, Siberia 1933). House style: big caricature head on a small round body, 400x800 box.
//   Exile    — people taken off the city streets, in the clothes they stood in. seed: 0 the young worker we follow (flat cap, red scarf),
//              1 a clerk with glasses, 2 a woman in a headscarf, 3 a man in a fur hat, 4 an old man, 5 a boy of eighteen.
//              gaunt 0..1 hollows the face and tears the coat; frost 0..1; sit; back (seen from behind); bare (one bare foot); gold (a gold tooth).
//   Ogpu     — guards: greatcoat, pointed budenovka or blue-topped cap, long rifle; aim 0..1, fire 0..1. militia = the Moscow street police.
//   Velichko — Vasily Velichko, the party instructor who wrote the report: young, leather coat, notebook.
//   Khanty   — the river people who still call it the island of death: elder woman with a flowered shawl, or a fisherman.
const INK = "#1d1512";
const LINE = 6;
type Base = { blink?: number; talk?: number; look?: number; wave?: number; height?: number };
type Mood = "neutral" | "smile" | "stern" | "scared";
const cl = (v: number) => Math.min(1, Math.max(0, v));
const mix = (a: number, b: number, k: number) => a + (b - a) * cl(k);
const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const blend = (a: string, b: string, k: number) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(mix(v, B[i], k))).join(",")})`; };

const EX = [
  { coat: "#6b6458", dark: "#524c42", pants: "#3a3630", skin: "#e2b48e", shade: "#ba8a66", hair: "#3a2618", scarf: "#a8342a", hat: "cap", hc: "#6a4a30", st: 0, w: 0 },
  { coat: "#3c4454", dark: "#2c3340", pants: "#2a2c34", skin: "#e8c2a0", shade: "#c09676", hair: "#2a1e18", scarf: "", hat: "", hc: "", st: 0, w: 4 },
  { coat: "#7a4f4a", dark: "#5e3a36", pants: "#4a3a34", skin: "#ecc6a4", shade: "#c49878", hair: "#6a4426", scarf: "", hat: "shawl", hc: "#4f6f8a", st: 0, w: 2 },
  { coat: "#5c5a3e", dark: "#46442e", pants: "#3c3a2c", skin: "#d6a47c", shade: "#ac7a56", hair: "#2a1c14", scarf: "", hat: "ushanka", hc: "#5a3f2a", st: 1, w: 12 },
  { coat: "#58504e", dark: "#423b3a", pants: "#34302e", skin: "#dfb492", shade: "#b68a6a", hair: "#d2cec4", scarf: "", hat: "ushanka", hc: "#77706a", st: 2, w: 4 },
  { coat: "#8a7a56", dark: "#6c5e40", pants: "#46443a", skin: "#edc8a4", shade: "#c69a76", hair: "#b08848", scarf: "#4a6a5a", hat: "", hc: "", st: 0, w: -6 },
] as const;

const Ushanka: React.FC<{ c: string; star?: boolean }> = ({ c, star }) => { const f = blend(c, "#ffffff", 0.18); return <g strokeLinejoin="round">
  {[-1, 1].map((q) => <path key={q} d={`M ${200 + q * 92} 190 C ${200 + q * 116} 210 ${200 + q * 118} 300 ${200 + q * 96} 338 C ${200 + q * 76} 330 ${200 + q * 78} 240 ${200 + q * 76} 200 Z`} fill={f} stroke={INK} strokeWidth={5} />)}
  <path d="M 112 170 C 104 96 150 62 200 62 C 250 62 296 96 288 170 Z" fill={c} stroke={INK} strokeWidth={5.5} /><path d="M 200 66 V 150" stroke={INK} strokeWidth={3} opacity={0.4} />
  <path d="M 100 206 C 92 164 108 142 128 142 C 168 132 232 132 272 142 C 292 142 308 164 300 206 C 268 222 132 222 100 206 Z" fill={f} stroke={INK} strokeWidth={5.5} />
  {[118, 146, 174, 202, 230, 258, 282].map((x, i) => <path key={x} d={`M ${x} ${166 + (i % 2) * 16} q 6 8 2 18`} stroke={INK} strokeWidth={3} fill="none" opacity={0.4} strokeLinecap="round" />)}
  {star && <path transform="translate(200 176) scale(1.5)" d="M 0 -13 L 4 -4 L 13 -4 L 6 2 L 8 12 L 0 6 L -8 12 L -6 2 L -13 -4 L -4 -4 Z" fill="#d8302a" stroke={INK} strokeWidth={2} />}</g>; };
const FlatCap: React.FC<{ c: string }> = ({ c }) => <g strokeLinejoin="round"><path d="M 96 186 C 74 120 140 74 212 78 C 284 82 322 128 304 178 C 270 196 140 202 96 186 Z" fill={c} stroke={INK} strokeWidth={5.5} /><path d="M 108 184 C 126 226 270 228 296 178 C 250 200 156 204 108 184 Z" fill={blend(c, "#000000", 0.35)} stroke={INK} strokeWidth={5} /><path d="M 206 80 C 190 110 180 150 182 196 M 206 80 C 244 104 262 140 262 190" stroke={INK} strokeWidth={3} fill="none" opacity={0.35} /><circle cx={207} cy={79} r={7} fill={c} stroke={INK} strokeWidth={3} /></g>;

export const Exile: React.FC<Base & { seed?: number; mood?: Mood; gaunt?: number; frost?: number; sit?: boolean; back?: boolean; bare?: boolean; gold?: boolean; tears?: boolean }> = ({ seed = 0, mood = "neutral", gaunt = 0, frost = 0, sit, back, bare, gold, tears, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const p = EX[((seed % 6) + 6) % 6], g = cl(gaunt), rig = React.useContext(Rig);
  const SKIN = blend(p.skin, "#c9c0a8", g * 0.75), SHADE = blend(p.shade, "#8c8472", g * 0.7), w = p.w - g * 9, hol = g * 15, open = 12 * (1 - cl(blink));
  const coat = blend(p.coat, "#4c463c", g * 0.45), dark = blend(p.dark, "#36322a", g * 0.45), L = sit ? 600 : 706;
  const hem = g > 0.25 ? `L 302 ${L} L 284 ${L - 16} L 268 ${L + 12} L 246 ${L - 10} L 226 ${L + 14} L 200 ${L - 12} L 176 ${L + 12} L 156 ${L - 14} L 134 ${L + 10} L 116 ${L - 12} L 98 ${L}` : `L 304 ${L} L 96 ${L}`;
  const face = `M 200 128 C ${252 + w} 128 ${282 + w} 168 ${282 + w} 236 C ${282 + w} 292 ${272 + w - hol} 330 ${254 + w - hol * 0.6} 372 C 238 400 222 412 200 412 C 178 412 162 400 ${146 - w + hol * 0.6} 372 C ${128 - w + hol} 330 ${118 - w} 292 ${118 - w} 236 C ${118 - w} 168 ${148 - w} 128 200 128 Z`;
  const up = sit ? 148 : 0;
  const body = <g><path d={`M 200 396 C 286 396 302 484 298 570 ${hem} L 102 570 C 98 484 114 396 200 396 Z`} fill={coat} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
    {!back && <g><path d="M 172 402 L 200 474 L 228 402 Z" fill={seed === 1 ? "#eee8da" : "#b8ab92"} stroke={INK} strokeWidth={4} strokeLinejoin="round" />{seed === 1 && <path d="M 193 412 L 207 412 L 210 462 L 200 474 L 190 462 Z" fill="#7a2a2a" stroke={INK} strokeWidth={3} />}<path d="M 166 400 L 144 470 L 178 462 L 200 516 Z M 234 400 L 256 470 L 222 462 L 200 516 Z" fill={dark} stroke={INK} strokeWidth={4} strokeLinejoin="round" /><path d={`M 200 516 V ${L - 14}`} stroke={INK} strokeWidth={3} opacity={0.5} />{[548, 594, 640].filter((y) => y < L - 20).map((y, i) => g > 0.6 && i === 1 ? <path key={y} d={`M 188 ${y} l -7 11`} stroke={INK} strokeWidth={2.5} /> : <circle key={y} cx={187} cy={y} r={6} fill="#171310" />)}<path d="M 120 606 L 160 602 M 240 602 L 280 606" stroke={INK} strokeWidth={4} opacity={0.45} /></g>}
    {back && <path d={`M 200 410 V ${L - 14}`} stroke={INK} strokeWidth={3} opacity={0.35} />}
    {g > 0.4 && <g stroke={INK} strokeWidth={3} strokeLinejoin="round"><path d="M 232 536 l 38 -6 l 4 34 l -36 6 Z" fill={blend(p.coat, "#a89878", 0.5)} /><path d="M 236 532 l 4 10 M 250 530 l 3 10 M 264 528 l 3 10" fill="none" /><path d="M 122 510 l 26 22 l -8 6 l 14 16" fill="none" /></g>}</g>;
  return <Box height={height}>
    {!sit && <Legs color={p.pants} shoe={seed === 2 ? "#3a2a22" : "#1e1612"} slim />}
    {!sit && bare && rig.walk === undefined && <g><ellipse cx={242} cy={766} rx={25} ry={11} fill={SKIN} stroke={INK} strokeWidth={3} /><path d="M 254 762 l 8 3 M 250 759 l 10 1" stroke={INK} strokeWidth={2} /></g>}
    <g transform={`translate(0 ${up})`}>{body}</g>
    {sit && <g strokeLinejoin="round"><path d="M 108 764 C 96 660 118 610 160 610 C 190 610 200 640 200 764 Z" fill={p.pants} stroke={INK} strokeWidth={LINE} /><path d="M 292 764 C 304 660 282 610 240 610 C 210 610 200 640 200 764 Z" fill={p.pants} stroke={INK} strokeWidth={LINE} /><ellipse cx={146} cy={764} rx={36} ry={13} fill="#1e1612" stroke={INK} strokeWidth={3} /><ellipse cx={254} cy={764} rx={36} ry={13} fill={bare ? SKIN : "#1e1612"} stroke={INK} strokeWidth={3} /></g>}
    <g transform={`translate(0 ${up})`}>
      {sit && !rig.lh && !rig.rh ? <g><Sleeve s={[112, 472]} e={[78, 566]} h={[206, 522]} color={coat} skin={SKIN} w={24} /><Sleeve s={[288, 472]} e={[322, 566]} h={[190, 540]} color={coat} skin={SKIN} w={24} /></g> : <Arms color={coat} skin={SKIN} wave={wave} slim />}
      <Neck shade={SHADE} />
      {p.scarf && <g strokeLinejoin="round"><path d="M 150 396 C 176 424 224 424 250 396 L 258 424 C 226 452 174 452 142 424 Z" fill={blend(p.scarf, "#6a5a4a", g * 0.5)} stroke={INK} strokeWidth={4.5} />{!back && <path d="M 224 432 L 254 428 L 262 508 L 246 502 L 236 514 Z" fill={blend(p.scarf, "#6a5a4a", g * 0.5)} stroke={INK} strokeWidth={4} />}</g>}
      {back ? <g><path d={face} fill={p.hair} stroke={INK} strokeWidth={LINE} />{p.hat === "ushanka" && <Ushanka c={p.hc} />}{p.hat === "cap" && <path d="M 100 196 C 74 120 140 74 200 76 C 262 74 326 120 300 196 C 250 214 150 214 100 196 Z" fill={p.hc} stroke={INK} strokeWidth={5.5} />}{p.hat === "shawl" && <path d="M 200 104 C 288 104 306 190 300 280 C 296 350 260 420 200 440 C 140 420 104 350 100 280 C 94 190 112 104 200 104 Z" fill={p.hc} stroke={INK} strokeWidth={5.5} />}</g> : <g>
        {p.hat !== "shawl" && <Ears skin={SKIN} dx={84 + w * 0.7} y={266} />}
        {p.hat === "shawl" && <path d="M 200 92 C 300 92 318 190 308 290 C 302 360 268 424 200 436 C 132 424 98 360 92 290 C 82 190 100 92 200 92 Z" fill={p.hc} stroke={INK} strokeWidth={5.5} />}
        <path d={face} fill={SKIN} stroke={INK} strokeWidth={LINE} />
        {g > 0.2 && <g opacity={g}><path d={`M ${140 - w + hol} 314 Q 166 330 158 372 Q ${142 - w + hol} 352 ${138 - w + hol} 322 Z M ${260 + w - hol} 314 Q 234 330 242 372 Q ${258 + w - hol} 352 ${262 + w - hol} 322 Z`} fill={SHADE} opacity={0.8} /><ellipse cx={160} cy={274} rx={25} ry={15} fill="#6a5a5e" opacity={0.45} /><ellipse cx={240} cy={274} rx={25} ry={15} fill="#6a5a5e" opacity={0.45} /></g>}
        {(p.hat === "" || p.hat === "cap") && <path d={`M ${116 - w} 254 C ${104 - w} 150 146 98 200 96 C 254 98 ${296 + w} 150 ${284 + w} 254 L ${270 + w} 214 C 256 176 236 168 196 172 C 160 168 140 184 ${130 - w} 216 Z`} fill={p.hair} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />}
        {p.hat === "" && <path d={g > 0.4 ? "M 142 150 L 126 96 L 168 124 L 184 74 L 210 118 L 246 82 L 250 128 L 290 116 L 268 160 Z" : seed === 5 ? "M 140 156 C 130 120 160 92 196 98 C 224 70 280 100 270 150 C 240 130 220 172 186 150 C 170 172 150 170 140 156 Z" : "M 134 166 C 140 108 214 84 270 126 C 250 124 200 128 170 168 Z"} fill={p.hair} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />}
        {p.hat === "shawl" && <g strokeLinejoin="round"><path d="M 116 250 C 114 158 158 132 200 130 C 242 132 286 158 284 250 C 276 196 246 168 200 166 C 154 168 124 196 116 250 Z" fill={blend(p.hc, "#ffffff", 0.12)} stroke={INK} strokeWidth={4.5} /><path d="M 140 196 C 158 172 180 168 200 168 C 180 178 160 188 140 196 Z" fill={p.hair} stroke={INK} strokeWidth={3} /><path d="M 176 422 L 154 486 L 196 462 L 204 500 L 232 424 Z" fill={p.hc} stroke={INK} strokeWidth={4.5} /></g>}
        <Brow color={p.st === 2 ? "#b8b2a6" : p.hair} y={244} dx={40} w={seed === 2 ? 6 : 9} tilt={mood === "scared" ? -9 : mood === "stern" ? 7 : -3 * g} len={22} />
        <Eyes open={open} px={look * 4} iris={seed === 5 ? "#4a6a7a" : "#3a2616"} y={268} dx={40} rx={14} mood={mood} bags={g > 0.3} lid={g > 0.6 ? 0.6 : 0} />
        {seed === 1 && <g fill="none" stroke="#1a1614" strokeWidth={5}><circle cx={160} cy={268} r={26} fill="#dcecf4" fillOpacity={0.2} /><circle cx={240} cy={268} r={26} fill="#dcecf4" fillOpacity={0.2} /><path d="M 186 264 q 14 -8 28 0" />{g > 0.4 && <path d="M 226 252 l 14 14 l -6 12 l 16 10" strokeWidth={2.5} />}</g>}
        <Nose skin={frost > 0.3 ? blend(p.skin, "#d8705a", 0.45) : SKIN} y={266} len={seed === 2 ? 48 : 60} w={seed === 2 ? 0.8 : seed === 4 ? 1.25 : 1} />
        {(p.st === 1) && <path d="M 150 354 C 166 334 190 338 200 346 C 210 338 234 334 250 354 C 232 362 214 356 200 354 C 186 356 168 362 150 354 Z" fill={p.hair} stroke={INK} strokeWidth={3} strokeLinejoin="round" />}
        {(p.st === 2) && <path d="M 130 324 C 140 340 172 336 200 346 C 228 336 260 340 270 324 C 280 390 250 470 200 484 C 150 470 120 390 130 324 Z" fill={p.hair} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />}
        {p.st === 0 && seed !== 2 && g > 0.25 && <g fill={p.hair} opacity={0.6 * g}>{Array.from({ length: 26 }, (_, i) => <circle key={i} cx={156 + ((i * 37) % 88)} cy={356 + ((i * 23) % 44)} r={2.2} />)}</g>}
        <Mouth m={cl(talk)} y={372} w={seed === 2 ? 14 : 17} mood={mood === "neutral" && g > 0.5 ? "scared" : mood} lip={g > 0.5 ? "#8a7a80" : "#b46a5a"} />
        {gold && <g><ellipse cx={200} cy={374} rx={21} ry={11} fill="#4a1914" stroke={INK} strokeWidth={3.5} /><path d="M 184 367 h 32 v 6 h -32 Z" fill="#fff" /><rect x={203} y={366} width={11} height={11} rx={3} fill="#ffcc33" stroke={INK} strokeWidth={2} /></g>}
        {tears && <g fill="#9fd4ee" stroke={INK} strokeWidth={2}><path d="M 152 288 q -8 18 0 22 q 10 -2 0 -22 Z M 248 296 q -8 18 0 22 q 10 -2 0 -22 Z" /></g>}
        {p.hat === "ushanka" && <Ushanka c={p.hc} />}{p.hat === "cap" && <FlatCap c={blend(p.hc, "#4a4036", g * 0.4)} />}
        {frost > 0.05 && <g opacity={cl(frost)} fill="#fff"><path d={p.hat ? "M 118 122 C 140 74 260 72 286 122 C 262 104 236 118 214 102 C 190 118 150 104 118 122 Z" : "M 124 140 C 146 86 256 84 280 140 C 256 118 232 128 208 112 C 182 130 150 118 124 140 Z"} stroke={INK} strokeWidth={3.5} /><path d="M 104 470 C 112 424 150 402 168 400 C 150 424 130 440 104 470 Z M 296 470 C 288 424 250 402 232 400 C 250 424 270 440 296 470 Z" stroke={INK} strokeWidth={3} />{[[148, 252], [250, 252], [190, 346], [214, 348], [176, 398], [222, 400]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={3.6} />)}</g>}
      </g>}
    </g>
  </Box>;
};

// a Mosin rifle along +x, origin at the grip
export const Mosin: React.FC<{ x: number; y: number; rot?: number; fire?: number; s?: number }> = ({ x, y, rot = 0, fire = 0, s = 1 }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round"><path d="M -118 22 L -110 -8 L -10 -14 L 150 -12 L 150 2 L 0 6 L -14 14 Z" fill="#7a4e2a" /><rect x={150} y={-11} width={66} height={8} fill="#3a3c42" strokeWidth={3} /><path d="M 216 -10 L 272 -7 L 216 -4 Z" fill="#cfd4da" strokeWidth={2.5} /><path d="M -6 -14 h 26 M 4 -18 l -10 14" strokeWidth={6} strokeLinecap="round" />{[60, 116].map((q) => <rect key={q} x={q} y={-14} width={9} height={18} fill="#3a3c42" strokeWidth={2} />)}<path d="M -4 8 q 10 14 20 -2" fill="none" />{fire > 0 && <g transform="translate(222 -7) scale(1.7)" opacity={cl(fire)}><path d="M 0 0 L 22 -20 L 24 -7 L 62 -12 L 34 2 L 58 18 L 24 10 L 18 24 Z" fill="#ffb02a" stroke="#d8601a" strokeWidth={3} /><path d="M 2 0 L 20 -7 L 36 -1 L 18 6 Z" fill="#fff6c8" stroke="none" /></g>}</g>;

export const Ogpu: React.FC<Base & { seed?: number; mood?: Mood; aim?: number; fire?: number; militia?: boolean; rifle?: boolean; frost?: number }> = ({ seed = 0, mood = "stern", aim = 0, fire = 0, militia, rifle = !militia, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = ["#e0b08a", "#d0a078", "#e8be9c"][seed % 3], SHADE = ["#b6845e", "#a67a54", "#be906c"][seed % 3], C = militia ? "#3a4a66" : "#7c7658", D = militia ? "#2a3650" : "#625d44", HAIR = ["#2a1c14", "#6a4a2a", "#1a1310"][seed % 3], open = 11 * (1 - cl(blink)), r = mix(66, 0, aim), bud = !militia && seed % 2 === 0;
  return <Box height={height}>
    <Legs color="#2e3038" shoe="#14100e" slim />
    <path d="M 200 396 C 288 396 304 484 300 570 L 312 720 L 88 720 L 100 570 C 96 484 112 396 200 396 Z" fill={C} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
    <path d="M 200 420 V 716" stroke={INK} strokeWidth={3} opacity={0.5} />{[452, 500, 548, 640, 688].map((y) => <circle key={y} cx={212} cy={y} r={5.5} fill="#d4af37" stroke={INK} strokeWidth={2} />)}
    {!militia && [450, 500, 550].map((y) => <path key={y} d={`M 150 ${y} H 240 l 10 8 l -10 8 H 150 Z`} fill={seed % 2 ? "#4a5a7a" : "#a8342a"} opacity={0.85} stroke={INK} strokeWidth={2.5} />)}
    <path d="M 264 412 L 130 596" stroke={INK} strokeWidth={17} /><path d="M 264 412 L 130 596" stroke="#5a3418" strokeWidth={11} /><path d="M 104 604 H 296" stroke={INK} strokeWidth={22} /><path d="M 105 604 H 295" stroke="#5a3418" strokeWidth={15} /><rect x={184} y={591} width={32} height={26} rx={3} fill="#d4af37" stroke={INK} strokeWidth={3} />
    <path d="M 148 398 L 154 430 L 198 440 L 198 404 Z M 252 398 L 246 430 L 202 440 L 202 404 Z" fill={D} stroke={INK} strokeWidth={4} strokeLinejoin="round" />{[166, 234].map((x) => <rect key={x} x={x - 11} y={412} width={22} height={13} fill={militia ? "#4aa0c8" : "#8a1e26"} stroke={INK} strokeWidth={2.5} />)}
    {rifle && aim <= 0 && <g transform="translate(318 640) rotate(-86)"><Mosin x={0} y={0} /></g>}
    {aim <= 0 && <Arms color={C} skin={SKIN} wave={wave} slim />}
    <Neck shade={SHADE} /><Ears skin={SKIN} dx={88} y={270} />
    <path d="M 200 128 C 258 128 286 170 286 236 C 286 304 278 348 260 378 C 242 404 222 414 200 414 C 178 414 158 404 140 378 C 122 348 114 304 114 236 C 114 170 142 128 200 128 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
    <path d="M 116 206 L 114 262 L 130 246 L 132 204 Z M 284 206 L 286 262 L 270 246 L 268 204 Z" fill={HAIR} stroke={INK} strokeWidth={3} />
    <Brow color={HAIR} y={248} dx={40} w={11} tilt={mood === "stern" ? 9 : 0} len={23} /><Eyes open={open * 0.9} px={look * 4} iris="#3a4a5a" y={270} dx={40} rx={14} mood={mood} /><Nose skin={SKIN} y={266} len={62} w={1.1} />
    {seed % 3 === 1 && <path d="M 150 356 C 166 336 190 340 200 347 C 210 340 234 336 250 356 C 232 362 214 356 200 355 C 186 356 168 362 150 356 Z" fill={HAIR} stroke={INK} strokeWidth={3} />}
    <Mouth m={cl(talk)} y={374} w={17} mood={mood} />
    {bud ? <g strokeLinejoin="round"><path d="M 104 206 C 96 140 140 96 184 84 L 200 34 L 216 84 C 260 96 304 140 296 206 C 260 190 140 190 104 206 Z" fill={C} stroke={INK} strokeWidth={5.5} /><path d="M 200 40 V 180 M 150 104 Q 140 150 142 190 M 250 104 Q 260 150 258 190" stroke={INK} strokeWidth={3} fill="none" opacity={0.4} /><path d="M 112 204 C 130 236 270 236 288 204 C 250 190 150 190 112 204 Z" fill={D} stroke={INK} strokeWidth={5} />{[-1, 1].map((f) => <path key={f} d={`M ${200 + f * 92} 196 C ${200 + f * 112} 226 ${200 + f * 108} 296 ${200 + f * 90} 312 C ${200 + f * 76} 290 ${200 + f * 80} 230 ${200 + f * 82} 204 Z`} fill={D} stroke={INK} strokeWidth={4.5} />)}<path transform="translate(200 148) scale(2.5)" d="M 0 -13 L 4 -4 L 13 -4 L 6 2 L 8 12 L 0 6 L -8 12 L -6 2 L -13 -4 L -4 -4 Z" fill="#d8302a" stroke={INK} strokeWidth={1.8} /></g>
      : <g strokeLinejoin="round"><path d="M 98 158 C 82 104 138 70 200 68 C 262 70 318 104 302 158 C 268 170 132 170 98 158 Z" fill={militia ? "#46587a" : "#3a5a94"} stroke={INK} strokeWidth={5.5} /><path d="M 112 156 C 160 168 240 168 288 156 V 192 C 240 206 160 206 112 192 Z" fill={militia ? "#c83a30" : "#8a1e26"} stroke={INK} strokeWidth={4.5} /><path d="M 114 190 C 136 236 264 236 286 190 C 240 208 160 208 114 190 Z" fill="#141210" stroke={INK} strokeWidth={4.5} /><path d="M 146 212 C 176 222 224 222 254 212" stroke="#fff" strokeWidth={3} opacity={0.35} fill="none" /><path transform="translate(200 176) scale(1.35)" d="M 0 -13 L 4 -4 L 13 -4 L 6 2 L 8 12 L 0 6 L -8 12 L -6 2 L -13 -4 L -4 -4 Z" fill="#ffcc33" stroke={INK} strokeWidth={2.2} /></g>}
    {aim > 0 && <g><Sleeve s={[112, 470]} e={[150, mix(620, 560, aim)]} h={[mix(230, 286, aim), mix(590, 488, aim)]} color={C} skin={SKIN} w={24} /><Mosin x={mix(272, 296, aim)} y={mix(560, 462, aim)} rot={r} fire={fire} /><Sleeve s={[290, 468]} e={[330, mix(610, 540, aim)]} h={[mix(300, 384, aim), mix(640, 474, aim)]} color={C} skin={SKIN} w={24} /></g>}
  </Box>;
};

export const Velichko: React.FC<Base & { mood?: Mood; write?: number; note?: boolean }> = ({ mood = "neutral", write = 0, note = true, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#eac09a", SHADE = "#c2946e", C = "#4a3226", D = "#36231a", HAIR = "#7a5430", open = 12 * (1 - cl(blink));
  return <Box height={height}>
    <Legs color="#2c2c30" shoe="#14100e" slim />
    <path d="M 200 396 C 286 396 302 484 298 570 L 308 700 L 92 700 L 102 570 C 98 484 114 396 200 396 Z" fill={C} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" /><path d="M 124 470 Q 116 560 118 670 M 276 480 Q 284 560 282 660" stroke="#8a6a54" strokeWidth={6} fill="none" opacity={0.6} strokeLinecap="round" />
    <path d="M 172 402 L 200 470 L 228 402 Z" fill="#8a8466" stroke={INK} strokeWidth={4} /><path d="M 164 400 L 134 476 L 176 468 L 200 540 Z M 236 400 L 266 476 L 224 468 L 200 540 Z" fill={D} stroke={INK} strokeWidth={4} strokeLinejoin="round" /><path d="M 200 540 V 696" stroke={INK} strokeWidth={3} opacity={0.6} />{[[178, 560], [222, 560], [178, 650], [222, 650]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={6.5} fill="#1a120e" />)}<path d="M 98 606 H 302" stroke={INK} strokeWidth={20} /><path d="M 99 606 H 301" stroke={D} strokeWidth={13} /><rect x={184} y={594} width={32} height={24} rx={3} fill="#b8bcc4" stroke={INK} strokeWidth={3} />
    <circle cx={150} cy={500} r={11} fill="#d8302a" stroke={INK} strokeWidth={3} /><circle cx={150} cy={500} r={4} fill="#ffcc33" />
    {!note && <Arms color={C} skin={SKIN} wave={wave} slim />}
    <Neck shade={SHADE} /><Ears skin={SKIN} dx={86} y={268} />
    <path d="M 200 126 C 254 126 284 168 284 234 C 284 300 272 346 250 378 C 236 402 220 412 200 412 C 180 412 164 402 150 378 C 128 346 116 300 116 234 C 116 168 146 126 200 126 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
    <Brow color="#5a3c20" y={244} dx={40} w={9} tilt={mood === "scared" ? -8 : mood === "stern" ? 6 : -2} len={23} /><Eyes open={open} px={look * 4} iris="#3f6480" y={268} dx={40} rx={15} mood={mood} /><Nose skin={SKIN} y={264} len={60} w={0.95} /><Mouth m={cl(talk)} y={370} w={17} mood={mood} />
    <path d="M 114 252 C 100 146 146 92 204 90 C 262 90 302 140 286 252 L 272 212 C 262 178 246 168 226 164 C 196 176 160 176 140 170 C 130 184 130 200 128 214 Z" fill={HAIR} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" /><path d="M 146 166 C 160 130 200 106 252 112 M 170 172 C 190 140 226 124 268 134" stroke="#a87c4c" strokeWidth={4} fill="none" strokeLinecap="round" />
    {note && <g><g transform="translate(196 556) rotate(-6)" stroke={INK} strokeWidth={4} strokeLinejoin="round"><path d="M -66 -46 H 66 V 46 H -66 Z" fill="#7a2a24" /><path d="M -58 -52 H 0 V 38 H -58 Z M 0 -52 H 58 V 38 H 0 Z" fill="#f6eed6" />{[-34, -18, -2, 14].map((y) => <path key={y} d={`M -50 ${y} h 40`} stroke="#8a8272" strokeWidth={3} />)}{[-34, -18, -2, 14].map((y, i) => <path key={y} d={`M 8 ${y} h ${40 * cl(write * 4 - i)}`} stroke="#3a4a7a" strokeWidth={4} />)}</g><Sleeve s={[112, 470]} e={[82, 590]} h={[142, 582]} color={C} skin={SKIN} w={24} /><Sleeve s={[288, 470]} e={[322, 590]} h={[232 + 22 * ((write * 4) % 1), 548 + 14 * Math.floor(write * 4)]} color={C} skin={SKIN} w={24} /><path d={`M ${214 + 22 * ((write * 4) % 1)} ${528 + 14 * Math.floor(write * 4)} l 24 -34`} stroke={INK} strokeWidth={10} strokeLinecap="round" /><path d={`M ${214 + 22 * ((write * 4) % 1)} ${528 + 14 * Math.floor(write * 4)} l 24 -34`} stroke="#ffcc33" strokeWidth={5} /></g>}
  </Box>;
};

export const Khanty: React.FC<Base & { man?: boolean; mood?: Mood }> = ({ man, mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = man ? "#c8946a" : "#d2a07a", SHADE = "#a06e4a", C = man ? "#6e5236" : "#2f5a6e", open = 8 * (1 - cl(blink)), band = (y: number, x0: number, x1: number) => <g><path d={`M ${x0} ${y} H ${x1}`} stroke={INK} strokeWidth={34} /><path d={`M ${x0} ${y} H ${x1}`} stroke={man ? "#e8dcc0" : "#c8342a"} strokeWidth={28} />{Array.from({ length: Math.round((x1 - x0) / 24) }, (_, i) => <path key={i} d={`M ${x0 + 12 + i * 24} ${y - 9} l 9 9 l -9 9 l -9 -9 Z`} fill={man ? "#8a3a2a" : "#ffe2a0"} stroke={INK} strokeWidth={1.5} />)}</g>;
  return <Box height={height}>
    <Legs color="#5a4634" shoe="#7a5a3a" slim />
    <path d="M 200 396 C 290 396 306 484 302 570 L 316 700 L 84 700 L 98 570 C 94 484 110 396 200 396 Z" fill={C} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />{band(668, 90, 312)}<path d="M 200 430 V 650" stroke={INK} strokeWidth={24} /><path d="M 200 430 V 650" stroke={man ? "#e8dcc0" : "#ffe2a0"} strokeWidth={17} />{[450, 486, 522, 558, 594, 630].map((y) => <path key={y} d={`M 200 ${y - 9} l 7 9 l -7 9 l -7 -9 Z`} fill="#c8342a" />)}
    <path d="M 84 706 Q 100 722 116 706 Q 132 722 148 706 Q 164 722 180 706 Q 196 722 212 706 Q 228 722 244 706 Q 260 722 276 706 Q 292 722 316 706 L 314 690 H 86 Z" fill="#f2ead8" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <Arms color={C} skin={SKIN} wave={wave} slim cuff="#f2ead8" />
    {man ? <g><path d="M 200 70 C 306 70 330 190 316 300 C 306 380 270 432 200 440 C 130 432 94 380 84 300 C 70 190 94 70 200 70 Z" fill="#8a6a48" stroke={INK} strokeWidth={5.5} /><path d="M 200 104 C 288 104 304 200 296 290 C 290 356 258 410 200 420 C 142 410 110 356 104 290 C 96 200 112 104 200 104 Z" fill="#f2ead8" stroke={INK} strokeWidth={5} strokeDasharray="14 7" /></g>
      : <path d="M 200 84 C 306 84 326 190 316 300 C 310 372 290 440 306 520 L 200 470 L 94 520 C 110 440 90 372 84 300 C 74 190 94 84 200 84 Z" fill="#c8342a" stroke={INK} strokeWidth={5.5} strokeLinejoin="round" />}
    <path d="M 200 138 C 252 138 280 176 280 240 C 280 306 262 352 246 378 C 232 398 218 406 200 406 C 182 406 168 398 154 378 C 138 352 120 306 120 240 C 120 176 148 138 200 138 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
    {!man && <g><path d="M 116 252 C 112 168 154 136 200 134 C 246 136 288 168 284 252 C 274 204 246 178 200 176 C 154 178 126 204 116 252 Z" fill="#d8483c" stroke={INK} strokeWidth={4.5} />{[[108, 210], [130, 140], [200, 108], [270, 140], [294, 214], [100, 320], [302, 330], [112, 440], [288, 440]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={9 * Math.cos(a / 57.3)} cy={9 * Math.sin(a / 57.3)} r={6} fill={i % 2 ? "#ffe2a0" : "#fff"} />)}<circle r={5} fill="#ffcc33" stroke={INK} strokeWidth={1.5} /></g>)}<path d="M 150 206 C 170 186 186 182 200 182 C 214 182 230 186 250 206" stroke="#b8b2a8" strokeWidth={10} fill="none" strokeLinecap="round" /></g>}
    <Brow color={man ? "#1c1410" : "#8a8278"} y={250} dx={39} w={6} tilt={-2} len={20} />
    {[-1, 1].map((f) => <g key={f}>{open > 2 ? <g><path d={`M ${200 + f * 22} 274 Q ${200 + f * 40} 262 ${200 + f * 60} 270 Q ${200 + f * 42} 284 ${200 + f * 22} 274 Z`} fill="#f8f2e8" stroke={INK} strokeWidth={4} strokeLinejoin="round" /><circle cx={200 + f * 40 + look * 4} cy={273} r={5.4} fill="#1a100a" /></g> : <path d={`M ${200 + f * 22} 274 Q ${200 + f * 40} 280 ${200 + f * 60} 272`} stroke={INK} strokeWidth={4} fill="none" />}<path d={`M ${200 + f * 62} 262 l ${f * 14} -8 M ${200 + f * 64} 272 l ${f * 14} 0 M ${200 + f * 62} 280 l ${f * 12} 8`} stroke={SHADE} strokeWidth={3.5} strokeLinecap="round" /></g>)}
    <Nose skin={SKIN} y={272} len={48} w={1.1} />
    {!man && <path d="M 146 318 Q 138 346 154 368 M 254 318 Q 262 346 246 368 M 168 218 Q 200 210 232 218 M 174 230 Q 200 224 226 230 M 186 392 Q 200 398 214 392" stroke={SHADE} strokeWidth={3.5} fill="none" strokeLinecap="round" />}
    {man && <path d="M 166 350 Q 184 340 200 346 Q 216 340 234 350" stroke="#1c1410" strokeWidth={6} fill="none" strokeLinecap="round" />}
    <Mouth m={cl(talk)} y={364} w={16} mood={mood} />
  </Box>;
};
