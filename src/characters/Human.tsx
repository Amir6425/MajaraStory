import React from "react";
import { useCurrentFrame } from "remotion";

// A naturally proportioned, jointed person drawn straight into a scene's <svg> (feet at x,y; h = standing height in px).
// Unlike the 400x800 caricature rigs, arms and legs are two-bone limbs solved to where the hand / foot has to be, so
// people can walk without sliding feet, bend over, sit, kneel, carry and point. Local units: feet at 0, head top ≈ -770.
//   view   front | side (faces +x; flip for -x) | back
//   walk   distance walked in px (side: steps are planted, see STRIDE) — or a phase for front/back
//   hip / lean / fl / fr / hl / hr   override the pose: hip point, torso lean (deg, + = forward), foot and hand targets
//   propL / propR   drawn at the hand (origin = palm)
export type V = [number, number];
const INK = "#1d1512";
export type Hair = "short" | "swept" | "bob" | "bun" | "long" | "shaved" | "grey" | "none";
export type Hat = "mao" | "pith" | "palm" | "krama" | "hard" | "none";
export type Mood = "neutral" | "smile" | "stern" | "scared" | "sad";
export type HumanProps = {
  x?: number; y?: number; h?: number; flip?: boolean; opacity?: number;
  view?: "front" | "side" | "back"; walk?: number; run?: boolean; hip?: V; lean?: number; fl?: V; fr?: V; hl?: V; hr?: V; headRot?: number;
  skin?: string; hair?: Hair; hairColor?: string; hat?: Hat; glasses?: boolean; blindfold?: boolean; face?: "oval" | "round" | "gaunt"; old?: boolean;
  mood?: Mood; blink?: number; talk?: number; look?: number; tears?: boolean;
  shirt?: string; pants?: string; shoes?: "shoe" | "sandal" | "bare"; skirt?: string; coat?: string; collar?: "shirt" | "mao" | "round"; sleeves?: "long" | "short";
  krama?: boolean; tag?: string; tie?: string; belt?: boolean; pouch?: boolean; hs?: number; slim?: number;
  propL?: React.ReactNode; propR?: React.ReactNode; overL?: boolean; handL?: HandK; handR?: HandK; arms?: boolean;
};
const S = 770;
const add = (a: V, b: V): V => [a[0] + b[0], a[1] + b[1]];
const rot = (p: V, o: V, d: number): V => { const r = (d * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r), x = p[0] - o[0], y = p[1] - o[1]; return [o[0] + x * c - y * s, o[1] + x * s + y * c]; };
// two-bone solve: the middle joint between a and target t (t is pulled in if out of reach); bend = which side
const ik = (a: V, t: V, l1: number, l2: number, bend: number): [V, V] => {
  let dx = t[0] - a[0], dy = t[1] - a[1]; let d = Math.hypot(dx, dy) || 1; const m = (l1 + l2) * 0.998, n = Math.abs(l1 - l2) + 4;
  if (d > m) { dx *= m / d; dy *= m / d; d = m; } else if (d < n) { dx *= n / d; dy *= n / d; d = n; }
  const q = (l1 * l1 - l2 * l2 + d * d) / (2 * d), hh = Math.sqrt(Math.max(0, l1 * l1 - q * q));
  return [[a[0] + (dx * q) / d + (dy * hh * bend) / d, a[1] + (dy * q) / d - (dx * hh * bend) / d], [a[0] + dx, a[1] + dy]];
};
// One continuous limb: a centre line that curves through the elbow / knee, given an anatomical width all along it
// (deltoid, slim elbow, forearm swell, narrow wrist). w = [fraction of length, half-width][]. `outer` = the side (+1/-1)
// whose outline runs up over the shoulder; the other side's outline starts lower so the arm grows out of the body.
const limb = (p: [V, V, V], w: V[], k: number, from = 0, to = 1) => {
  const L = (a: V, b: V) => Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, mix = (a: V, b: V, q: number): V => [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q];
  const l1 = L(p[0], p[1]), l2 = L(p[1], p[2]), k1 = Math.min(k, l1 * 0.6), k2 = Math.min(k, l2 * 0.6);
  const e1 = mix(p[1], p[0], k1 / l1), e2 = mix(p[1], p[2], k2 / l2), c: V[] = [];
  for (let i = 0; i < 12; i++) c.push(mix(p[0], e1, i / 12));
  for (let i = 0; i <= 14; i++) { const q = i / 14; c.push(mix(mix(e1, p[1], q), mix(p[1], e2, q), q)); }
  for (let i = 1; i <= 12; i++) c.push(mix(e2, p[2], i / 12));
  const n = c.length - 1, A: V[] = [], B: V[] = [];
  for (let i = Math.round(from * n); i <= Math.round(to * n); i++) {
    const a = c[Math.max(0, i - 1)], b = c[Math.min(n, i + 1)], d = L(a, b), f = i / n;
    let j = 0; while (j < w.length - 2 && f > w[j + 1][0]) j++;
    const q = Math.min(1, Math.max(0, (f - w[j][0]) / (w[j + 1][0] - w[j][0]))), r = w[j][1] + (w[j + 1][1] - w[j][1]) * q * q * (3 - 2 * q), nx = (-(b[1] - a[1]) / d) * r, ny = ((b[0] - a[0]) / d) * r;
    A.push([c[i][0] + nx, c[i][1] + ny]); B.push([c[i][0] - nx, c[i][1] - ny]);
  }
  return { A, B };
};
const line = (q: V[]) => q.map((v) => `${v[0].toFixed(1)} ${v[1].toFixed(1)}`).join(" L ");
export const Limb: React.FC<{ p: [V, V, V]; w: V[]; k: number; c: string; from?: number; to?: number; outer?: number; open?: number; dark?: number }> = ({ p, w, k, c, from = 0, to = 1, outer = 0, open = 0, dark = 0.14 }) => {
  const { A, B } = limb(p, w, k, from, to), r = w[0][1], cut = Math.round(A.length * open), raised = p[1][1] - p[0][1] <= 0.55 * Math.hypot(p[1][0] - p[0][0], p[1][1] - p[0][1]), top = raised ? Math.round(A.length * 0.09) : 0;
  const cap = `A ${r} ${r} 0 0 0 `, start = from === 0;
  const body = `M ${line(A)} L ${line([...B].reverse())} ${start ? cap + `${A[0][0]} ${A[0][1]}` : ""} Z`;
  const mid = A.map((a, i): V => [a[0] * 0.42 + B[i][0] * 0.58, a[1] * 0.42 + B[i][1] * 0.58]), sh = A[0][0] < B[0][0] ? A : B;
  return (
    <g strokeLinejoin="round" strokeLinecap="round" fill="none">
      {!start || !open ? <path d={body} stroke={INK} strokeWidth={9} />
        : <g stroke={INK} strokeWidth={9}><path d={`M ${line(outer > 0 ? A.slice(top) : A.slice(cut))}`} /><path d={`M ${line(outer < 0 ? B.slice(top) : B.slice(cut))}`} />
          {outer !== 0 && p[1][1] - p[0][1] > 0.55 * Math.hypot(p[1][0] - p[0][0], p[1][1] - p[0][1]) && <path d={outer > 0 ? `M ${line([A[0]])} A ${r} ${r} 0 0 1 ${p[0][0] + (p[0][0] - p[1][0]) * (r / Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]))} ${p[0][1] + (p[0][1] - p[1][1]) * (r / Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]))}` : `M ${line([B[0]])} A ${r} ${r} 0 0 0 ${p[0][0] + (p[0][0] - p[1][0]) * (r / Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]))} ${p[0][1] + (p[0][1] - p[1][1]) * (r / Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]))}`} />}</g>}
      <path d={body} fill={c} /><path d={`M ${line(sh.slice(cut))} L ${line(mid.slice(cut).reverse())} Z`} fill="#000" opacity={dark} />
    </g>
  );
};
// A hand, palm root at 0,0, fingers towards +y; thumb on +x (m = -1 mirrors). relax = hanging, fingers softly curled;
// grip = closed round something; open = fingers straight; point = index out.
export type HandK = "relax" | "grip" | "open" | "point";
export const Hand: React.FC<{ kind?: HandK; skin: string; m?: number }> = ({ kind = "relax", skin, m = 1 }) => {
  const fin = (x: number, y: number, l: number, r: number, wd = 8.6) => <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-wd / 2} y={-6} width={wd} height={l + 6} rx={wd / 2} fill={skin} stroke={INK} strokeWidth={5} /></g>;
  const fil = (x: number, y: number, l: number, r: number, wd = 8.6) => <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-wd / 2} y={-6} width={wd} height={l + 6} rx={wd / 2} fill={skin} /></g>;
  const palm = "M -9 -8 C -13 2 -15 14 -13 26 Q 0 31 13 26 C 15 14 12 2 9 -8 Z", ln = { stroke: INK, strokeWidth: 1.8, fill: "none", opacity: 0.38, strokeLinecap: "round" as const };
  if (kind === "grip") return (
    <g transform={`scale(${m} 1)`} strokeLinejoin="round">
      <path d="M -9 -8 C -16 0 -18 12 -15 23 Q -12 32 0 32 Q 13 32 16 23 C 18 12 14 0 9 -8 Z" fill={skin} stroke={INK} strokeWidth={4.5} />
      <path d="M -14 17 Q -10 13 -6.5 17 Q -3 13 1 17 Q 5 13 8.5 17 Q 12 13 15 17 M -6.5 17 V 30 M 1 17 V 31 M 8.5 17 V 30" {...ln} />
      <path d="M 11 0 Q 19 5 17 14 Q 14 21 4 20 Q -1 18 1 14 Q 8 14 9 8 Z" fill={skin} stroke={INK} strokeWidth={3} />
    </g>
  );
  const F: [number, number, number, number][] = kind === "relax" ? [[-9.5, 24, 13, -4], [-3.4, 26, 18, -3], [3.2, 26, 19, -4], [9.4, 24, 16, -7]] : kind === "open" ? [[-9.5, 24, 18, 8], [-3.4, 26, 24, 3], [3.2, 26, 25, -2], [9.4, 24, 21, -7]] : [[-9.5, 22, 5, 0], [-3.4, 24, 6, 0], [3.2, 24, 6, 0], [8.6, 24, 25, -3]];
  return (
    <g transform={`scale(${m} 1)`} strokeLinejoin="round">
      <path d={palm} fill={skin} stroke={INK} strokeWidth={5} />{F.map((q) => fin(...q))}
      <path d={palm} fill={skin} />{F.map((q) => fil(...q))}
      <path d="M -6.4 25 V 36 M 0 27 V 40 M 6.4 26 V 37" {...ln} />
      <path d={kind === "open" ? "M 8 -3 Q 18 5 27 19 Q 30 26 24 27 Q 16 20 9 15 Z" : "M 8 -3 Q 17 5 18 20 Q 19 30 13 30 Q 8 22 7 12 Z"} fill={skin} stroke={INK} strokeWidth={2.8} /><path d="M 5 -4 L 11 1 L 8 13 L 3 10 Z" fill={skin} />
    </g>
  );
};
export const STRIDE = 500; // local units travelled per full cycle (two steps)
// u in 0..1 → [x, y, foot tilt]: flat on the ground and carried back, heel peels off, swings through, lands on the heel
const foot = (u: number): [number, number, number] => {
  const p = ((u % 1) + 1) % 1, r = STRIDE / 4;
  if (p < 0.5) { const o = Math.max(0, (p - 0.34) / 0.16), l = Math.max(0, 1 - p / 0.07); return [r - p * 4 * r, -15 * o * o, 26 * o * o - 14 * l]; }
  const q = (p - 0.5) * 2, e = q * q * (3 - 2 * q);
  return [-r + 2 * r * e, -15 * (1 - q) * (1 - q) - Math.sin(q * Math.PI) * 36, 26 - 40 * e + Math.sin(q * Math.PI) * 14];
};
export const RUN = 800; // a running cycle: short stance, both feet off the ground in between, heel kicked up behind
const runFoot = (u: number): [number, number, number] => {
  const p = ((u % 1) + 1) % 1, r = 118, f = (2 * r) / RUN;
  if (p < f) { const q = p / f; return [r - 2 * r * q, -22 * Math.max(0, (q - 0.6) / 0.4) ** 2, 34 * Math.max(0, (q - 0.6) / 0.4) ** 2]; }
  const q = (p - f) / (1 - f), e = q * q * (3 - 2 * q), k = Math.sin(Math.pow(q, 0.72) * Math.PI);
  return [-r + 2 * r * e - k * 46 * (1 - q), -22 * (1 - q) ** 3 - k * 150 * (1 - q * 0.45), 34 * (1 - q) + k * 46 * (1 - q)];
};
const Krama: React.FC<{ d: string; id: string }> = ({ d, id }) => (
  <g><defs><pattern id={id} width={14} height={14} patternUnits="userSpaceOnUse"><rect width={14} height={14} fill="#f0e8dc" /><rect width={7} height={7} fill="#b02a2a" /><rect x={7} y={7} width={7} height={7} fill="#b02a2a" /><rect x={7} width={7} height={7} fill="#d88a80" /></pattern></defs>
    <path d={d} fill={`url(#${id})`} stroke={INK} strokeWidth={4} strokeLinejoin="round" /></g>
);
const HAIRC: Record<string, string> = { grey: "#b8b4ae" };

// ── the head: chin at 0,0, crown at ≈ -132 ──
export const Head: React.FC<HumanProps> = ({ view = "front", skin = "#c08c60", hair = "short", hairColor, hat = "none", glasses, blindfold, face = "oval", old, mood = "neutral", blink = 0, talk = 0, look = 0, tears }) => {
  const hc = hairColor ?? HAIRC[hair] ?? "#16120f";
  const w = face === "round" ? 52 : face === "gaunt" ? 43 : 46, jaw = face === "round" ? 40 : face === "gaunt" ? 25 : 31;
  const op = Math.max(0.08, 1 - blink), up = mood === "scared" ? 1.25 : mood === "smile" ? 0.75 : 1;
  const dark = "#5a3420";
  if (view === "back") return (
    <g>
      {[-1, 1].map((s) => <ellipse key={s} cx={s * w} cy={-60} rx={7} ry={14} fill={skin} stroke={INK} strokeWidth={4} />)}
      <path d={`M ${-w} -70 C ${-w} -146 ${w} -146 ${w} -70 C ${w} -30 ${jaw} 0 0 2 C ${-jaw} 0 ${-w} -30 ${-w} -70 Z`} fill={skin} stroke={INK} strokeWidth={5} />
      {hair !== "shaved" && <path d={`M ${-w - 1} -62 C ${-w - 8} -150 ${w + 8} -150 ${w + 1} -62 ${hair === "bob" || hair === "long" ? `L ${w + 4} ${hair === "long" ? 50 : 4} Q 0 ${hair === "long" ? 62 : 14} ${-w - 4} ${hair === "long" ? 50 : 4}` : `Q ${w - 6} -22 ${w - 18} -16 Q 0 -8 ${-w + 18} -16 Q ${-w + 6} -22 ${-w - 1} -62`} Z`} fill={hc} stroke={INK} strokeWidth={5} />}
      {hair === "shaved" && <path d={`M ${-w} -62 C ${-w} -146 ${w} -146 ${w} -62 Q 0 -30 ${-w} -62 Z`} fill="#2a2018" opacity={0.4} />}
      {hair === "bun" && <circle cx={0} cy={-88} r={24} fill={hc} stroke={INK} strokeWidth={4} />}
      <HatG hat={hat} w={w} view="back" />
    </g>
  );
  if (view === "side") {
    const sk = face === "gaunt" ? 5 : 0;
    return (
      <g>
        {(hair === "bob" || hair === "long") && <path d={`M -20 -132 C -66 -128 -62 -60 -60 ${hair === "long" ? 40 : 6} L -8 ${hair === "long" ? 30 : 4} L 4 -80 Z`} fill={hc} stroke={INK} strokeWidth={5} />}
        <path d={`M -48 -78 C -50 -126 -18 -138 8 -134 C 36 -130 46 -112 46 -92 C 46 -84 45 -80 47 -74 L 60 -52 C 62 -47 56 -45 51 -44 L 54 -34 C 55 -30 53 -29 51 -28 C 54 -25 53 -21 50 -20 C 53 -10 46 0 32 0 C 20 0 6 -8 ${-4 + sk} -20 C -20 -20 -46 -40 -48 -78 Z`} fill={skin} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M -44 -78 C -46 -40 -20 -22 -4 -22 C 8 -8 20 -2 32 -2 C 18 -12 4 -30 -4 -56 Z" fill={dark} opacity={0.18} />
        {hair !== "none" && hair !== "shaved" && <path d={`M 45 -100 C 44 -140 -10 -150 -36 -128 C -58 -110 -56 -66 -42 -40 L ${hair === "bob" || hair === "long" ? "-16 -30 L -4 -66" : "-22 -46 L -16 -72 L -6 -62"} L 2 -92 C 18 -92 34 -98 45 -100 Z`} fill={hc} stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
        {hair === "shaved" && <path d="M 44 -104 C 36 -136 -16 -144 -36 -122 C -50 -106 -50 -76 -42 -52 L -16 -72 L 2 -96 Z" fill="#2a2018" opacity={0.38} />}
        {hair === "bun" && <circle cx={-56} cy={-88} r={21} fill={hc} stroke={INK} strokeWidth={4} />}
        <path d="M -12 -74 C -22 -78 -24 -52 -12 -48 C -4 -50 -2 -72 -12 -74 Z" fill={skin} stroke={INK} strokeWidth={3.5} />
        <path d={`M 26 ${mood === "scared" || mood === "sad" ? -92 : -88} Q 36 -95 46 ${mood === "stern" ? -84 : -89}`} stroke={hc} strokeWidth={5} fill="none" strokeLinecap="round" />
        {!blindfold && <g><path d={`M 25 -73 Q 35 ${-73 - 9 * op * up} 43 -73 Q 36 ${-73 + 5 * op} 25 -73 Z`} fill="#f4eee4" stroke={INK} strokeWidth={2} /><ellipse cx={38 + look} cy={-74} rx={3.4} ry={4.4 * op} fill="#1a100a" /><path d={`M 23 -73 Q 35 ${-74 - 9 * op * up} 44 -73`} stroke={INK} strokeWidth={3} fill="none" /></g>}
        <path d={`M 51 -28 Q 42 ${mood === "smile" ? -23 : mood === "sad" || mood === "scared" ? -31 : -28} 34 ${mood === "smile" ? -33 : mood === "sad" || mood === "scared" ? -24 : -28}`} stroke="#5a2418" strokeWidth={3.5} fill="none" strokeLinecap="round" />
        {talk > 0.1 && <ellipse cx={46} cy={-27} rx={6} ry={5 * talk} fill="#3a100c" />}
        {old && <path d="M 30 -46 Q 24 -36 28 -24 M 14 -70 l 8 -2 M 14 -64 l 8 3" stroke={dark} strokeWidth={2.5} fill="none" opacity={0.7} />}
        {tears && <path d="M 32 -64 Q 30 -48 32 -36" stroke="#d8ecf8" strokeWidth={4} fill="none" opacity={0.85} />}
        {glasses && <g fill="#dff0f8" fillOpacity={0.3} stroke="#17120e" strokeWidth={4.5}><ellipse cx={38} cy={-72} rx={12} ry={14} /><path d="M 27 -74 L -10 -70" fill="none" /></g>}
        {blindfold && <path d="M 48 -86 L -46 -84 L -46 -60 L 50 -66 Z M -46 -78 L -66 -60 L -58 -48 L -44 -64" fill="#d8d0bc" stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
        <HatG hat={hat} w={w} view="side" />
      </g>
    );
  }
  const by = mood === "scared" || mood === "sad" ? 5 : mood === "stern" ? -4 : 0; // inner brow up / down
  return (
    <g>
      {(hair === "bob" || hair === "long") && <path d={`M ${-w - 6} -84 C ${-w - 10} -152 ${w + 10} -152 ${w + 6} -84 L ${w + 8} ${hair === "long" ? 48 : 2} L ${-w - 8} ${hair === "long" ? 48 : 2} Z`} fill={hc} stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
      {[-1, 1].map((s) => <path key={s} d={`M ${s * (w - 2)} -76 C ${s * (w + 13)} -82 ${s * (w + 11)} -46 ${s * (w - 3)} -46 Z`} fill={skin} stroke={INK} strokeWidth={4} />)}
      <path d={`M 0 -134 C ${w * 0.8} -134 ${w} -108 ${w} -78 C ${w} -44 ${jaw + 8} -20 ${jaw - 8} -7 Q ${jaw - 20} 1 0 2 Q ${-jaw + 20} 1 ${-jaw + 8} -7 C ${-jaw - 8} -20 ${-w} -44 ${-w} -78 C ${-w} -108 ${-w * 0.8} -134 0 -134 Z`} fill={skin} stroke={INK} strokeWidth={5} />
      {/* form shadow on one side, cheek and under the lip */}
      <path d={`M ${-w + 3} -80 C ${-w + 4} -46 ${-jaw - 4} -20 ${-jaw + 10} -8 Q ${-jaw + 22} -1 -4 0 C ${-jaw + 6} -16 ${-w + 18} -46 ${-w + 14} -92 Z`} fill={dark} opacity={0.2} />
      <ellipse cx={16} cy={-46} rx={12} ry={7} fill="#e8a080" opacity={0.18} />
      <path d="M -8 -14 Q 0 -10 8 -14" stroke={dark} strokeWidth={3} fill="none" opacity={0.5} />
      {face === "gaunt" && <path d="M -32 -54 Q -24 -36 -26 -22 M 32 -54 Q 24 -36 26 -22" stroke={dark} strokeWidth={4} fill="none" opacity={0.55} />}
      {old && <path d="M -20 -44 Q -26 -34 -24 -24 M 20 -44 Q 26 -34 24 -24 M -22 -110 Q 0 -114 22 -110 M -18 -101 Q 0 -104 18 -101 M -40 -76 l -5 -3 M -40 -70 l -5 3 M 40 -76 l 5 -3 M 40 -70 l 5 3" stroke={dark} strokeWidth={2.4} fill="none" opacity={0.65} />}
      {[-1, 1].map((s) => (
        <g key={s}>
          <path d={`M ${s * 9} ${-90 - by} Q ${s * 20} ${-98} ${s * 33} ${-89}`} stroke={hair === "grey" ? "#8a8680" : hc} strokeWidth={5} fill="none" strokeLinecap="round" />
          {!blindfold && <g>
            <path d={`M ${s * 10} -71 Q ${s * 20} ${-72 - 11 * op * up} ${s * 31} -73 Q ${s * 21} ${-72 + 6 * op} ${s * 10} -71 Z`} fill="#f4eee4" stroke={INK} strokeWidth={1.5} />
            <circle cx={s * 20.5 + look * 4} cy={-73.5} r={4.8 * Math.min(1, op + 0.05)} fill="#1a100a" /><circle cx={s * 20.5 + look * 4 + 1.6} cy={-75.4} r={1.3 * op} fill="#fff" />
            <path d={`M ${s * 9} -71 Q ${s * 20} ${-73 - 11 * op * up} ${s * 32} -73`} stroke={INK} strokeWidth={3.4} fill="none" strokeLinecap="round" />
            <path d={`M ${s * 12} -62 Q ${s * 21} -58 ${s * 29} -63`} stroke={dark} strokeWidth={2} fill="none" opacity={old || face === "gaunt" ? 0.75 : 0.3} />
          </g>}
          {tears && <path d={`M ${s * 23} -64 Q ${s * 26} -46 ${s * 23} -30`} stroke="#d8ecf8" strokeWidth={4} fill="none" opacity={0.85} />}
        </g>
      ))}
      <path d="M -4 -72 Q -5 -54 -11 -47 Q -10 -41 -3 -42 Q 0 -39 3 -42 Q 10 -41 11 -47" stroke={dark} strokeWidth={3} fill="none" strokeLinecap="round" />
      {talk > 0.1 ? <path d={`M -13 -26 Q 0 ${-31} 13 -26 Q 0 ${-24 + 13 * talk} -13 -26 Z`} fill="#3a100c" stroke="#7a3a2a" strokeWidth={3} />
        : <path d={mood === "smile" ? "M -15 -29 Q 0 -18 15 -29" : mood === "sad" || mood === "scared" ? "M -12 -22 Q 0 -29 12 -22" : "M -13 -25 Q 0 -26 13 -25"} stroke="#6a2e20" strokeWidth={4} fill="none" strokeLinecap="round" />}
      {hair === "swept" && <path d={`M ${-w - 1} -76 C ${-w - 8} -124 ${-w + 10} -152 6 -150 C ${w} -148 ${w + 8} -118 ${w + 1} -76 L ${w - 5} -92 C ${w - 8} -112 26 -120 6 -120 C -14 -122 ${-w + 12} -114 ${-w + 6} -92 Z`} fill={hc} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />}
      {hair === "grey" && <path d={`M ${-w - 1} -76 C ${-w - 6} -120 ${-w + 12} -146 4 -145 C ${w - 6} -145 ${w + 6} -118 ${w + 1} -76 L ${w - 5} -96 C ${w - 12} -116 22 -124 4 -124 C -18 -124 ${-w + 12} -114 ${-w + 5} -96 Z`} fill={hc} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />}
      {(hair === "short" || hair === "bun") && <path d={`M ${-w - 1} -74 C ${-w - 8} -122 ${-w + 8} -150 4 -149 C ${w - 2} -148 ${w + 8} -118 ${w + 1} -74 L ${w - 5} -96 C 34 -106 26 -112 14 -108 C -4 -102 -24 -104 -34 -112 L ${-w + 5} -96 Z`} fill={hc} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />}
      {(hair === "bob" || hair === "long") && <path d={`M ${-w - 3} -58 C ${-w - 6} -130 -20 -146 -4 -140 C 10 -148 ${w + 6} -130 ${w + 3} -58 C ${w - 2} -92 24 -104 -4 -122 C -20 -104 ${-w + 4} -92 ${-w - 3} -58 Z`} fill={hc} stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
      {hair === "bun" && <path d="M -18 -146 a 19 15 0 1 1 38 0 Z" fill={hc} stroke={INK} strokeWidth={4} />}
      {hair === "shaved" && <path d={`M ${-w + 3} -88 C ${-w + 2} -140 ${w - 2} -140 ${w - 3} -88 C ${w - 12} -112 20 -118 0 -118 C -20 -118 ${-w + 12} -112 ${-w + 3} -88 Z`} fill="#2a2018" opacity={0.4} />}
      {glasses && <g><g fill="#dff0f8" fillOpacity={0.24} stroke="#17120e" strokeWidth={5}><circle cx={-21} cy={-71} r={17} /><circle cx={21} cy={-71} r={17} /></g><path d={`M -5 -74 Q 0 -79 5 -74 M -38 -74 L ${-w - 2} -77 M 38 -74 L ${w + 2} -77`} stroke="#17120e" strokeWidth={4.5} fill="none" /><path d="M -30 -78 l 9 -7 M 12 -78 l 9 -7" stroke="#fff" strokeWidth={3} opacity={0.75} /></g>}
      {blindfold && <path d={`M ${-w - 2} -88 Q 0 -96 ${w + 2} -88 L ${w + 2} -58 Q 0 -54 ${-w - 2} -58 Z`} fill="#d8d0bc" stroke={INK} strokeWidth={4} />}
      <HatG hat={hat} w={w} view="front" />
    </g>
  );
};
const HatG: React.FC<{ hat: Hat; w: number; view: string }> = ({ hat, w, view }) => {
  const side = view === "side", o = side ? 0 : 0, id = `hk${view}`;
  if (hat === "mao") return <g transform={`translate(${o} 0)`}><path d={`M ${-w - 5} -98 C ${-w - 12} -142 -34 -158 0 -157 C 36 -158 ${w + 12} -142 ${w + 5} -98 Z`} fill="#4a5236" stroke={INK} strokeWidth={5} /><path d={`M ${-w - 5} -112 Q 0 -122 ${w + 5} -112 L ${w + 5} -97 Q 0 -107 ${-w - 5} -97 Z`} fill="#3c432b" stroke={INK} strokeWidth={3.5} />{view !== "back" && <path d={side ? `M ${w - 14} -101 Q ${w + 24} -104 ${w + 34} -90 Q ${w + 10} -92 ${w - 12} -93 Z` : `M ${-w + 2} -98 Q 0 -112 ${w - 2} -98 Q 0 -80 ${-w + 2} -98 Z`} fill="#333a24" stroke={INK} strokeWidth={4} />}</g>;
  if (hat === "pith") return <g><path d={`M ${-w - 2} -100 C ${-w - 4} -156 ${w + 4} -156 ${w + 2} -100 Z`} fill="#6a7a4a" stroke={INK} strokeWidth={5} /><path d={`M ${-w - 24} -94 Q 0 -122 ${w + 24} -94 Q 0 -98 ${-w - 24} -94 Z`} fill="#5c6b3e" stroke={INK} strokeWidth={5} strokeLinejoin="round" />{view !== "back" && <g transform={`translate(${side ? 32 : 0} -124)`}><circle r={11} fill="#c8261e" stroke={INK} strokeWidth={2.5} /><path d="M 0 -8 L 2.2 -2.6 L 8 -2.4 L 3.5 1.2 L 5 7 L 0 3.6 L -5 7 L -3.5 1.2 L -8 -2.4 L -2.2 -2.6 Z" fill="#ffd84a" /></g>}</g>;
  if (hat === "palm") return <g><path d={`M ${-w - 40} -92 Q -30 -150 0 -164 Q 30 -150 ${w + 40} -92 Q 0 -112 ${-w - 40} -92 Z`} fill="#d8b878" stroke={INK} strokeWidth={5} strokeLinejoin="round" />{[-0.7, -0.35, 0, 0.35, 0.7].map((k) => <path key={k} d={`M 0 -160 L ${k * (w + 34)} ${-106 + Math.abs(k) * 12}`} stroke="#8a6a38" strokeWidth={2.5} opacity={0.7} />)}</g>;
  if (hat === "hard") return <g><path d={`M ${-w - 4} -100 C ${-w - 6} -158 ${w + 6} -158 ${w + 4} -100 Z`} fill="#e8b020" stroke={INK} strokeWidth={5} /><path d={`M ${-w - 14} -99 Q 0 -112 ${w + 18} -99`} stroke={INK} strokeWidth={11} fill="none" strokeLinecap="round" /><path d={`M ${-w - 12} -99 Q 0 -112 ${w + 16} -99`} stroke="#c89010" strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M -6 -142 V -108 M 8 -142 V -108" stroke="#c89010" strokeWidth={3} /></g>;
  if (hat === "krama") return <Krama id={id} d={`M ${-w - 4} -86 C ${-w - 14} -150 ${w + 14} -156 ${w + 4} -86 Q 0 -116 ${-w - 4} -86 Z M ${-w - 2} -96 q -24 20 -18 62 q 14 2 22 -6 q -4 -30 6 -52 Z`} />;
  return null;
};

export const Human: React.FC<HumanProps> = (pp) => {
  // everyone breathes, shifts their weight and blinks
  const fr0 = useCurrentFrame() / 30, sd = (pp.x ?? 0) * 0.013 + (pp.h ?? 0) * 0.007, still = pp.walk === undefined, br = still ? Math.sin(fr0 * 2.1 + sd) : 0;
  const bk = (fr0 * 30 + sd * 370) % 104, p: HumanProps = { ...pp, blink: pp.blink ?? (bk < 5 ? 1 - Math.abs(bk - 2.5) / 2.5 : 0) };
  const { x = 0, y = 0, h = 600, flip, opacity, view = "front", walk, run, lean: lean0 = 0, headRot: hr0 = 0, skin = "#c08c60", shirt = "#1e1c1c", pants = "#1a1818", shoes = "sandal", skirt, coat, collar = "round", sleeves = "long", krama, tag, tie, belt, pouch, hs = 1.22, slim = 1, propL, propR, overL } = p;
  const lean = lean0 + (still ? Math.sin(fr0 * 0.9 + sd) * 0.5 : 0), headRot = hr0 + (still ? Math.sin(fr0 * 0.75 + sd * 2) * 1.3 : 0);
  const s = h / S, side = view === "side", ph = walk === undefined ? undefined : side ? walk / ((run ? RUN : STRIDE) * s) : walk;
  let fl = p.fl, fr = p.fr, hip: V = p.hip ?? [0, -362];
  let tl = 0, tr = 0;
  const uL = ph ?? 0, uR = uL + 0.5;
  if (ph !== undefined && !p.hip) hip = side && run ? [0, -342 - 13 * (1 - Math.cos((ph - 0.15) * 4 * Math.PI))] : side ? [0, -341 - Math.abs(Math.sin(ph * 2 * Math.PI)) * 14] : [0, -358];
  if (side) { if (ph !== undefined && !fl && !fr) { const g = run ? runFoot : foot, a = g(uL), b = g(uR); fl = [a[0], a[1]]; fr = [b[0], b[1]]; tl = a[2]; tr = b[2]; } fl = fl ?? [-14, 0]; fr = fr ?? [16, 0]; }
  else { const l = (u: number) => (ph === undefined ? 0 : -Math.max(0, Math.sin(u * 2 * Math.PI)) * 30); fl = fl ?? [-30, l(uL)]; fr = fr ?? [30, l(uR)]; }
  const T = (q: V) => rot(add(q, [hip[0], hip[1] + 362 + (q[1] < -500 ? br * -2.2 : 0)]), hip, lean); // torso-space → local
  const shY = -588, sw = (side ? 0 : 60) * slim;
  const shL = T([side ? -4 : -sw, side ? shY : -574]), shR = T([side ? 6 : sw, side ? shY : -574]), neck = T([side ? 6 : 0, -612]);
  const swing = ph === undefined ? 0 : Math.cos(ph * 2 * Math.PI) * 58;
  const pump = (sg: number): V => [40 + sg * swing * 1.5, 118 - sg * swing * 0.75];
  const hl = p.hl ?? (side && run ? add(shL, pump(-1)) : undefined) ?? (side ? add(shL, [-swing + 8, 214 - Math.abs(swing) * 0.18]) : add(shL, [-16, 220 + (ph === undefined ? 0 : swing * 0.12)]));
  const hr = p.hr ?? (side && run ? add(shR, pump(1)) : undefined) ?? (side ? add(shR, [swing + 12, 214 - Math.abs(swing) * 0.18]) : add(shR, [16, 220 - (ph === undefined ? 0 : swing * 0.12)]));
  const hpL: V = side ? [hip[0] - 5, hip[1]] : [hip[0] - 26, hip[1]], hpR: V = side ? [hip[0] + 5, hip[1]] : [hip[0] + 26, hip[1]];
  const ank = (f: V): V => [f[0], f[1] - 16];
  const [kL, aL] = ik(hpL, ank(fl), 175, 172, side ? 1 : -0.35), [kR, aR] = ik(hpR, ank(fr), 175, 172, side ? 1 : 0.35);
  // elbows: backwards in profile, outwards from the front
  // seen from the front a bent arm is foreshortened, so its bones shorten on screen instead of folding into a sharp "V"
  const fs = (a: V, b: V) => (side ? 1 : Math.max(0.62, Math.min(1, Math.hypot(b[0] - a[0], b[1] - a[1]) / 196)));
  const fL = fs(shL, hl), fR = fs(shR, hr);
  const [eL, wL] = ik(shL, hl, 114 * fL, 106 * fL, !side && hl[1] < -500 ? 1 : -1), [eR, wR] = ik(shR, hr, 114 * fR, 106 * fR, side || hr[1] < -500 ? -1 : 1);
  const outer = coat ?? shirt, uid = `hm${view}${(shirt + (skirt ?? "")).replace(/#/g, "")}`;
  const Foot = ({ a, tilt }: { a: V; tilt: number }) => {
    const c = shoes === "shoe" ? "#141210" : skin;
    return <g transform={`translate(${a[0]} ${a[1]}) rotate(${tilt})`}>{side ? <path d="M -14 -6 L 12 -8 Q 40 2 42 14 L -16 16 Q -18 4 -14 -6 Z" fill={c} stroke={INK} strokeWidth={4} strokeLinejoin="round" /> : <path d="M -13 -8 L 13 -8 Q 22 10 15 17 L -15 17 Q -22 10 -13 -8 Z" fill={c} stroke={INK} strokeWidth={4} />}
      {shoes === "sandal" && <path d={side ? "M -17 16 H 43 M 10 -4 L 24 12" : "M -17 17 H 17 M -12 12 L 0 -2 L 12 12"} stroke="#0e0c0a" strokeWidth={6} fill="none" />}</g>;
  };
  const leg = (hp: V, k: V, a: V, tilt: number, key: string) => <g key={key}><Foot a={a} tilt={tilt} /><Limb p={[hp, k, [a[0], a[1] - 2]]} w={[[0, 28 * slim], [0.25, 27 * slim], [0.5, 20 * slim], [0.68, 20 * slim], [1, 15]]} k={46} c={pants} dark={0.16} /></g>;
  const arm = (sh: V, e: V, w: V, key: string, m: number, prop?: React.ReactNode, over = true, kind?: HandK) => {
    if (pp.arms === false) return null; // the scene draws its own (close-ups)
    let an = (Math.atan2(w[1] - e[1], w[0] - e[0]) * 180) / Math.PI - 90; if (an < -180) an += 360;
    const kd = kind ?? (prop || (run && side) ? "grip" : "relax"), short = sleeves === "short" && !coat, o = side ? 0 : key[1] === "l" ? 1 : -1;
    if (kd === "relax" && Math.abs(an) < 70) an *= 0.7; // a loose hand hangs
    const cloth: V[] = [[0, 23 * slim], [0.2, 21 * slim], [0.5, 16.5 * slim], [0.68, 16.5 * slim], [1, 13]], bare: V[] = [[0, 18 * slim], [0.25, 16 * slim], [0.5, 12 * slim], [0.66, 13.5 * slim], [1, 8.5]];
    const hand = <g transform={`translate(${w[0]} ${w[1]}) rotate(${an}) scale(1.12)`}><Hand kind={kd} skin={skin} m={m} /></g>;
    return (
      <g key={key}>
        {!over && <g transform={`translate(${w[0]} ${w[1]}) translate(${-Math.sin((an * Math.PI) / 180) * 18} ${Math.cos((an * Math.PI) / 180) * 18})`}>{prop}</g>}
        {!short && hand && kd !== "grip" && hand}
        {over && prop && <g transform={`translate(${w[0]} ${w[1]}) translate(${-Math.sin((an * Math.PI) / 180) * 18} ${Math.cos((an * Math.PI) / 180) * 18})`}>{prop}</g>}
        {short ? <g>{kd !== "grip" && hand}<Limb p={[sh, e, w]} w={bare} k={30} c={skin} from={0.2} dark={0.12} />{kd === "grip" && hand}<Limb p={[sh, e, w]} w={[[0, 23 * slim], [0.4, 21 * slim], [1, 21 * slim]]} k={30} c={outer} to={0.42} outer={o} open={0.45} /></g>
          : <g>{kd === "grip" && hand}<Limb p={[sh, e, w]} w={cloth} k={32} c={outer} outer={o} open={0.24} /></g>}
      </g>
    );
  };
  const w0 = 62 * slim;
  const tor = side ? "M -30 -600 C -44 -560 -44 -500 -36 -440 L -34 -345 L 34 -345 L 36 -440 C 44 -500 44 -556 28 -600 Q 0 -616 -30 -600 Z"
    : `M ${-22} -616 Q ${-w0} -612 ${-w0 - 10} -578 C ${-w0 - 4} -520 ${-w0 + 8} -480 ${-w0 + 10} -440 L ${-w0 + 6} -340 L ${w0 - 6} -340 L ${w0 - 10} -440 C ${w0 - 8} -480 ${w0 + 4} -520 ${w0 + 10} -578 Q ${w0} -612 22 -616 Z`;
  const tf = `translate(${hip[0]} ${hip[1] + 362}) rotate(${lean} 0 -362)`;
  const hem = Math.max(fl[1], fr[1]);
  const sk = skirt && (side ? `M ${hip[0] - 40} ${hip[1] - 10} L ${hip[0] + 38} ${hip[1] - 10} Q ${Math.max(kL[0], kR[0], hip[0]) + 34} ${(hip[1] + hem) / 2} ${Math.max(aL[0], aR[0]) + 24} ${hem - 44} L ${Math.min(aL[0], aR[0]) - 4} ${hem - 40} Q ${Math.min(kL[0], kR[0], hip[0]) - 38} ${(hip[1] + hem) / 2} ${hip[0] - 40} ${hip[1] - 10} Z` : `M ${hip[0] - 54} ${hip[1] - 10} L ${hip[0] + 54} ${hip[1] - 10} L ${hip[0] + 64} ${hem - 44} L ${hip[0] - 64} ${hem - 44} Z`);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={opacity}>
      <ellipse cx={hip[0]} cy={4} rx={86} ry={13} fill="#000" opacity={0.22} />
      {side && arm(shL, eL, wL, "al", -1, propL, false, p.handL)}
      {leg(hpL, kL, aL, tl, "ll")}{leg(hpR, kR, aR, tr, "lr")}
      {sk && <g><path d={sk} fill={skirt} stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d={side ? `M ${hip[0] - 6} ${hip[1] + 20} L ${(aL[0] + aR[0]) / 2} ${hem - 60}` : `M ${hip[0] - 30} ${hip[1] + 20} L ${hip[0] - 40} ${hem - 60} M ${hip[0] + 6} ${hip[1] + 20} L ${hip[0] + 10} ${hem - 60}`} stroke="#000" strokeWidth={5} opacity={0.22} fill="none" /></g>}
      <g transform={tf}>
        <path d={side ? "M -36 -690 L 12 -660 Q 14 -626 26 -600 L -28 -598 Q -24 -640 -36 -690 Z" : "M -19 -640 L 19 -640 L 24 -604 L -24 -604 Z"} fill={skin} stroke={INK} strokeWidth={4} />
        <path d={side ? "M -28 -650 L 13 -640 L 20 -610 L -24 -606 Z" : "M -17 -634 L 17 -634 L 20 -616 Q 0 -606 -20 -616 Z"} fill="#5a3420" opacity={0.35} />
        <defs><clipPath id={uid}><path d={tor} /></clipPath></defs>
        <path d={tor} fill={shirt} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <g clipPath={`url(#${uid})`}>
          <path d={side ? "M -50 -620 H -14 C -26 -520 -20 -420 -12 -330 H -50 Z" : `M -90 -620 H ${-w0 + 22} C ${-w0 + 34} -520 ${-w0 + 30} -420 ${-w0 + 26} -330 H -90 Z`} fill="#000" opacity={0.16} />
          <path d={side ? "M 20 -470 Q 0 -460 -10 -440 M 24 -420 Q 6 -414 -6 -396" : "M 44 -480 Q 26 -470 18 -452 M -40 -430 Q -24 -420 -14 -404 M 40 -400 Q 22 -396 10 -380"} stroke="#000" strokeWidth={4} fill="none" opacity={0.22} strokeLinecap="round" />
          {view === "front" && collar !== "round" && <g><path d="M 0 -604 V -335" stroke="#000" strokeWidth={3} opacity={0.4} />{[-560, -510, -460, -410].map((by) => <circle key={by} cx={5} cy={by} r={4} fill="#000" opacity={0.45} />)}</g>}
          {view === "front" && collar === "mao" && [-1, 1].map((q) => <path key={q} d={`M ${q * 16} -540 h ${q * 32} v 36 h ${-q * 32} Z M ${q * 14} -541 h ${q * 36}`} fill="none" stroke="#000" strokeWidth={3.5} opacity={0.5} />)}
          {belt && <g><rect x={-90} y={-392} width={180} height={18} fill="#4a3a22" stroke={INK} strokeWidth={3} />{view === "front" && <rect x={-12} y={-394} width={24} height={22} fill="#b8a060" stroke={INK} strokeWidth={2.5} />}</g>}
        </g>
        {coat && <path d={side ? "M -34 -602 C -48 -520 -44 -420 -46 -250 L 34 -250 L 36 -440 L 14 -606 Z" : `M ${-w0 - 10} -578 Q ${-w0} -612 -22 -616 L -14 -470 L -18 -240 L ${-w0 - 4} -240 L ${-w0 + 6} -440 Z M ${w0 + 10} -578 Q ${w0} -612 22 -616 L 14 -470 L 18 -240 L ${w0 + 4} -240 L ${w0 - 6} -440 Z`} fill={coat} stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
        {pouch && !side && <g>{[-34, 0, 34].map((q) => <rect key={q} x={q - 15} y={-500} width={30} height={46} rx={4} fill="#5a6040" stroke={INK} strokeWidth={3} />)}<path d="M -50 -598 L -34 -500 M 50 -598 L 34 -500" stroke="#4a5034" strokeWidth={8} /></g>}
        {view === "front" && tie && <path d="M -7 -604 L 7 -604 L 5 -590 L 11 -500 L 0 -484 L -11 -500 L -5 -590 Z" fill={tie} stroke={INK} strokeWidth={3} />}
        {view === "front" && collar === "shirt" && <path d="M -23 -622 L 0 -596 L -18 -578 L -34 -608 Z M 23 -622 L 0 -596 L 18 -578 L 34 -608 Z" fill={shirt} stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
        {view === "front" && collar === "mao" && <path d="M -25 -628 L -2 -604 L -20 -590 L -36 -610 Z M 25 -628 L 2 -604 L 20 -590 L 36 -610 Z" fill={shirt} stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
        {krama && <Krama id={`k${uid}`} d={side ? "M -30 -622 Q 0 -596 34 -616 L 36 -588 Q 4 -570 -32 -592 Z M 16 -590 L 34 -592 L 40 -470 L 14 -470 Z" : "M -38 -624 Q 0 -586 38 -624 L 46 -596 Q 0 -560 -46 -596 Z M 14 -588 L 40 -594 L 44 -462 L 16 -462 Z"} />}
        {tag && view === "front" && <g><rect x={-32} y={-546} width={64} height={38} fill="#f4efe2" stroke={INK} strokeWidth={3} /><text x={0} y={-518} textAnchor="middle" fontSize={27} fontWeight={900} fontFamily="Arial" fill="#111">{tag}</text></g>}
      </g>
      {!side && !overL && arm(shL, eL, wL, "al", 1, propL, true, p.handL)}
      <g transform={`translate(${neck[0]} ${neck[1] - 12}) rotate(${lean * 0.55 + headRot}) scale(${hs})`}><Head {...p} /></g>
      {!side && overL && arm(shL, eL, wL, "al2", 1, propL, true, p.handL)}
      {arm(shR, eR, wR, "ar", side ? 1 : -1, propR, true, p.handR)}
    </g>
  );
};
