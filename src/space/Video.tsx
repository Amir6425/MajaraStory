import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import { FONT_EN } from "../fonts";
import { Crew } from "../characters/SpaceCast";
import { INK, fade, k } from "../guillotine/Mechanism";
import { AUDIO_LEN, WORDS } from "./words";

// "What happens if you're in space without a spacesuit?" — raw English version (no watermark, no ending).
// Mission-style timer on top the whole way. The crew member drifts out of an (original) station airlock, then a big
// floating body view with an X-ray layer, close-up lenses (tongue, eye, skin, vein, alveolus), a movie-myth panel,
// a thermos cutaway, a heart monitor, and a slow pull-out at the end. No gore: swelling is cartoon, death is shown on
// the monitor.

const FPS = 30;
const wn = (i: number) => WORDS[i][0];
const we = (i: number) => WORDS[i][1];
export const SPACE_FRAMES = Math.round((AUDIO_LEN + 0.6) * FPS);
const lin = Easing.linear;
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

const S = {
  hook: 0, zero: wn(9), exhale: wn(26), three: wn(34), notHot: wn(48), gas: wn(60), ten: wn(69), explode: wn(87), blood: wn(96),
  oxy: wn(109), twelve: wn(121), fifteen: wn(134), sun: wn(139), freeze: wn(147), minute: wn(158), ninety: wn(169), two: wn(185), mummy: wn(198),
};
const END = AUDIO_LEN + 0.6;

// body placement (box 400x800 → screen) and the view camera over it
const BX = 252, BY = 280, BS = 1.44;
type View = { z: number; fx: number; fy: number };
const VIEW_KEYS: [number, number, number, number][] = [
  [S.zero, 1.0, 540, 900], [wn(12), 1.0, 540, 900], [wn(16), 1.35, 540, 960],
  [S.three - 0.01, 1.35, 540, 960], [S.three, 2.3, 540, 690], [S.notHot, 2.3, 540, 690], [wn(52), 1.8, 600, 760],
  [S.gas - 0.01, 1.8, 600, 760], [S.gas, 1.9, 540, 1170], [S.ten - 0.01, 2.0, 540, 1170],
  [S.ten, 1.0, 540, 900], [S.oxy - 0.01, 1.0, 540, 900], [S.oxy, 1.5, 540, 1010], [S.twelve - 0.01, 1.5, 540, 1010],
  [S.twelve, 2.0, 540, 650], [S.fifteen, 2.0, 540, 650], [S.fifteen + 0.01, 1.0, 540, 900],
  [S.freeze - 0.01, 1.0, 540, 900], [S.freeze, 0.92, 700, 900], [S.minute - 0.01, 0.92, 700, 900],
  [S.minute, 0.86, 540, 760], [S.mummy, 0.86, 540, 760], [END, 0.2, 540, 820],
];
const CUTS = new Set([S.three, S.gas, S.ten, S.oxy, S.twelve, S.fifteen + 0.01, S.freeze, S.minute]);
const viewAt = (t: number): View => {
  let i = 0;
  while (i < VIEW_KEYS.length - 2 && t >= VIEW_KEYS[i + 1][0]) i++;
  const [t0, z0, x0, y0] = VIEW_KEYS[i], [t1, z1, x1, y1] = VIEW_KEYS[i + 1];
  if (CUTS.has(t1) && t < t1) return { z: z0, fx: x0, fy: y0 };
  const p = t1 === END ? k(t, t0, t1, 0, 1, Easing.inOut(Easing.quad)) : k(t, t0, t1, 0, 1);
  return { z: z0 + (z1 - z0) * p, fx: x0 + (x1 - x0) * p, fy: y0 + (y1 - y0) * p };
};

// timer (narrative seconds)
const TKEYS: [number, number][] = [[S.zero, 0], [wn(34), 3], [wn(69), 10], [wn(121), 12], [wn(134), 15], [wn(158), 60], [wn(169), 90], [wn(185), 120], [END, 126]];
const timerAt = (t: number) => {
  if (t < S.zero) return -1;
  for (let i = 0; i < TKEYS.length - 1; i++) if (t < TKEYS[i + 1][0]) return k(t, TKEYS[i][0], TKEYS[i + 1][0], TKEYS[i][1], TKEYS[i + 1][1], lin);
  return 126;
};

// ── shared UI
const Tag: React.FC<{ sx: number; sy: number; lx: number; ly: number; text: string; a: number; accent?: string }> = ({ sx, sy, lx, ly, text, a, accent = "#ffcc33" }) => {
  if (a <= 0) return null;
  const w = text.length * 25 + 60;
  const bx = Math.max(30, Math.min(1050 - w, lx - w / 2));
  const ex = Math.max(bx + 20, Math.min(bx + w - 20, sx));
  const s = 0.6 + 0.4 * Math.min(1, a * 1.5);
  return (
    <g opacity={Math.min(1, a * 1.4)}>
      <path d={`M ${sx} ${sy} L ${ex} ${ly}`} stroke="#fff" strokeWidth={6} strokeDasharray={`${a * 900} 900`} />
      <path d={`M ${sx} ${sy} L ${ex} ${ly}`} stroke={INK} strokeWidth={2} strokeDasharray={`${a * 900} 900`} />
      <circle cx={sx} cy={sy} r={11} fill={accent} stroke={INK} strokeWidth={4} />
      <g transform={`translate(${bx + w / 2} ${ly}) scale(${s}) translate(${-w / 2} 0)`}>
        <rect x={0} y={-44} width={w} height={84} rx={16} fill="#0c1424" stroke={accent} strokeWidth={4} />
        <text x={w / 2} y={16} textAnchor="middle" fontFamily={FONT_EN} fontSize={46} fill="#fff">{text}</text>
      </g>
    </g>
  );
};
const Badge: React.FC<{ x: number; y: number; text: string; a: number; bg?: string; size?: number; rot?: number }> = ({ x, y, text, a, bg = "#c8302a", size = 64, rot = -3 }) => {
  if (a <= 0) return null;
  const w = text.length * size * 0.5 + 70;
  const s = interpolate(a, [0, 0.6, 1], [0.4, 1.12, 1]);
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`} opacity={Math.min(1, a * 2)}>
      <rect x={-w / 2} y={-size * 0.85} width={w} height={size * 1.55} rx={18} fill={bg} stroke={INK} strokeWidth={6} />
      <text x={0} y={size * 0.3} textAnchor="middle" fontFamily={FONT_EN} fontSize={size} fill="#fff">{text}</text>
    </g>
  );
};
const Mark: React.FC<{ x: number; y: number; ok: boolean; a: number; r?: number }> = ({ x, y, ok, a, r = 46 }) => a <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${interpolate(a, [0, 0.6, 1], [0.3, 1.2, 1]) * (r / 46)})`}>
    <circle r={46} fill={ok ? "#2f9a4a" : "#c8302a"} stroke="#fff" strokeWidth={6} />
    <path d={ok ? "M -20 2 L -6 18 L 22 -16" : "M -16 -16 L 16 16 M 16 -16 L -16 16"} stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none" />
  </g>
);
// a magnifier circle with a connector to the anchor
const Lens: React.FC<{ id: string; x: number; y: number; r: number; ax: number; ay: number; a: number; label: string; accent?: string; children: React.ReactNode }> = ({ id, x, y, r, ax, ay, a, label, accent = "#ffcc33", children }) => {
  if (a <= 0) return null;
  const s = interpolate(a, [0, 0.7, 1], [0.2, 1.06, 1]);
  const ang = Math.atan2(ay - y, ax - x);
  return (
    <g opacity={Math.min(1, a * 1.6)}>
      <path d={`M ${ax} ${ay} L ${x + Math.cos(ang) * r * s} ${y + Math.sin(ang) * r * s}`} stroke="#fff" strokeWidth={5} strokeDasharray="12 8" />
      <circle cx={ax} cy={ay} r={14} fill="none" stroke="#fff" strokeWidth={5} />
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <clipPath id={id}><circle r={r} /></clipPath>
        <circle r={r + 10} fill="#0c1424" stroke={accent} strokeWidth={8} />
        <g clipPath={`url(#${id})`}>{children}</g>
        <circle r={r} fill="none" stroke="#fff" strokeWidth={3} opacity={0.5} />
        <path d={`M ${-r * 0.6} ${-r * 0.7} A ${r * 0.9} ${r * 0.9} 0 0 1 ${r * 0.2} ${-r * 0.92}`} stroke="#fff" strokeWidth={6} opacity={0.35} fill="none" strokeLinecap="round" />
        <g transform={`translate(0 ${r + 52})`}>
          <rect x={-(label.length * 13 + 30)} y={-36} width={label.length * 26 + 60} height={66} rx={14} fill="#0c1424" stroke={accent} strokeWidth={4} />
          <text x={0} y={12} textAnchor="middle" fontFamily={FONT_EN} fontSize={38} fill="#fff">{label}</text>
        </g>
      </g>
    </g>
  );
};
const Bubbles: React.FC<{ t: number; n: number; w: number; h: number; y0: number; seed: number; rmax?: number; speed?: number }> = ({ t, n, w, h, y0, seed, rmax = 12, speed = 60 }) => (
  <g>{Array.from({ length: n }, (_, i) => {
    const ph = (t * speed / h + rnd(i + seed)) % 1;
    const x = (rnd(i * 3 + seed) - 0.5) * w + Math.sin(t * 3 + i) * 4, y = y0 - ph * h, r = (3 + rnd(i * 7 + seed) * rmax) * (0.5 + ph);
    return <circle key={i} cx={x} cy={y} r={r} fill="rgba(220,245,255,0.35)" stroke="#e8fbff" strokeWidth={2.5} opacity={1 - ph * 0.6} />;
  })}</g>
);

// ── backgrounds
const Stars: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <ellipse cx={420} cy={520} rx={900} ry={180} fill="#3a4a8a" opacity={0.12} transform="rotate(-28 420 520)" />
    {Array.from({ length: 140 }, (_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 300) * 1920} r={0.8 + rnd(i + 600) * 2.4} fill="#fff" opacity={0.35 + 0.5 * Math.abs(Math.sin(t * (0.6 + rnd(i + 9)) + i))} />)}
  </g>
);
const Earth: React.FC<{ cy: number; r: number }> = ({ cy, r }) => (
  <g>
    <circle cx={540} cy={cy} r={r + 60} fill="url(#atmo)" />
    <circle cx={540} cy={cy} r={r} fill="url(#earth)" />
    <g opacity={0.85}>
      {Array.from({ length: 14 }, (_, i) => { const a = -Math.PI / 2 + (rnd(i) - 0.5) * 1.1, d = r * (0.55 + rnd(i + 5) * 0.42); return <ellipse key={i} cx={540 + Math.cos(a) * d} cy={cy + Math.sin(a) * d} rx={60 + rnd(i + 2) * 120} ry={14 + rnd(i + 4) * 20} fill="#fff" opacity={0.55} />; })}
      {Array.from({ length: 6 }, (_, i) => { const a = -Math.PI / 2 + (rnd(i + 40) - 0.5) * 0.9, d = r * (0.7 + rnd(i + 45) * 0.25); return <ellipse key={i} cx={540 + Math.cos(a) * d} cy={cy + Math.sin(a) * d} rx={90 + rnd(i + 42) * 80} ry={40 + rnd(i + 44) * 30} fill="#5a8a4a" opacity={0.7} />; })}
    </g>
    <circle cx={540} cy={cy} r={r} fill="url(#night)" />
  </g>
);

// ── the station (original design) for the hook
const Station: React.FC<{ t: number; hatch: number }> = ({ hatch }) => (
  <g>
    {/* solar arrays */}
    {[[-260, 250], [760, 250]].map(([x, y], j) => <g key={j}>
      <path d={`M ${j ? 760 : 320} 690 H ${j ? 980 : 100}`} stroke="#8a919c" strokeWidth={16} />
      <g transform={`translate(${x} ${y})`}>
        <rect width={580} height={260} fill="url(#solar)" stroke="#c8ced8" strokeWidth={6} />
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${i * 64.4} 0 V 260`} stroke="#7a8aaa" strokeWidth={2} opacity={0.6} />)}
        {Array.from({ length: 4 }, (_, i) => <path key={i} d={`M 0 ${i * 65} H 580`} stroke="#7a8aaa" strokeWidth={2} opacity={0.6} />)}
      </g>
      <g transform={`translate(${x} ${y + 760})`}>
        <rect width={580} height={260} fill="url(#solar)" stroke="#c8ced8" strokeWidth={6} />
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${i * 64.4} 0 V 260`} stroke="#7a8aaa" strokeWidth={2} opacity={0.6} />)}
      </g>
      <path d={`M ${j ? 1050 : 30} 510 V 1010`} stroke="#8a919c" strokeWidth={14} />
    </g>)}
    {/* module */}
    <rect x={150} y={540} width={780} height={300} rx={60} fill="url(#hull)" stroke="#2a2e36" strokeWidth={7} />
    {[260, 380, 700, 820].map((x) => <path key={x} d={`M ${x} 548 V 832`} stroke="#9aa2ae" strokeWidth={4} />)}
    <path d="M 160 600 H 920 M 160 780 H 920" stroke="#b8bec8" strokeWidth={3} opacity={0.7} />
    <rect x={300} y={600} width={60} height={40} rx={6} fill="#1a2a44" stroke="#2a2e36" strokeWidth={3} />
    <text x={790} y={640} fontFamily={FONT_EN} fontSize={34} fill="#3a4a6a">ORBITAL 7</text>
    {/* airlock hatch */}
    <circle cx={540} cy={690} r={110} fill="#d8dde4" stroke="#2a2e36" strokeWidth={7} />
    <circle cx={540} cy={690} r={86} fill="#ffe8b0" />
    <circle cx={540} cy={690} r={86} fill="url(#hatchglow)" />
    <g transform={`translate(${540 - 86 + 86 * (1 - hatch)} 690) scale(${1 - hatch} 1)`}>
      <circle cx={0} cy={0} r={86} fill="#b8bec8" stroke="#2a2e36" strokeWidth={6} transform={`translate(${86 * hatch} 0)`} />
    </g>
    {hatch < 0.5 && <path d="M 500 690 H 580 M 540 650 V 730" stroke="#6a727e" strokeWidth={8} opacity={1 - hatch * 2} />}
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i / 8) * Math.PI * 2; return <circle key={i} cx={540 + Math.cos(a) * 98} cy={690 + Math.sin(a) * 98} r={5} fill="#6a727e" />; })}
    <rect x={380} y={812} width={320} height={44} rx={8} fill="#c8302a" stroke="#2a2e36" strokeWidth={4} />
    <text x={540} y={845} textAnchor="middle" fontFamily={FONT_EN} fontSize={30} fill="#fff">AIRLOCK</text>
  </g>
);

// ── lens contents (local coords, centre 0,0)
const Tongue: React.FC<{ t: number; boil: number }> = ({ t, boil }) => (
  <g>
    <rect x={-200} y={-200} width={400} height={400} fill="#6a1e24" />
    <path d="M -140 -200 H 140 V -90 Q 0 -40 -140 -90 Z" fill="#f4f0ea" />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-130 + i * 44} y={-150} width={36} height={60} rx={10} fill="#fff" stroke="#c8c0b0" strokeWidth={2} />)}
    <path d="M -170 200 C -170 40 -100 -10 0 -10 C 100 -10 170 40 170 200 Z" fill="#e87a88" stroke="#a84a58" strokeWidth={5} />
    <path d="M 0 10 V 190" stroke="#c85a6a" strokeWidth={5} />
    {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={-140 + rnd(i) * 280} cy={20 + rnd(i + 7) * 160} r={3} fill="#f8a8b4" />)}
    {boil > 0 && <g opacity={boil}><Bubbles t={t} n={26} w={300} h={170} y0={120} seed={3} rmax={10} speed={90} /></g>}
  </g>
);
const EyeC: React.FC<{ t: number; boil: number }> = ({ t, boil }) => (
  <g>
    <rect x={-200} y={-200} width={400} height={400} fill="#e8bc96" />
    <path d="M -170 0 Q 0 -120 170 0 Q 0 120 -170 0 Z" fill="#fff" stroke={INK} strokeWidth={6} />
    <circle cx={0} cy={0} r={62} fill="#4a7a3a" stroke={INK} strokeWidth={4} />
    <circle cx={0} cy={0} r={30} fill="#111" />
    <circle cx={-20} cy={-20} r={12} fill="#fff" opacity={0.9} />
    <path d="M -170 0 Q 0 -120 170 0" stroke="#3a2618" strokeWidth={10} fill="none" />
    {boil > 0 && <g opacity={boil}>
      <path d="M -170 0 Q 0 120 170 0" stroke="#bfe8ff" strokeWidth={10} fill="none" opacity={0.7} />
      <Bubbles t={t} n={18} w={280} h={90} y0={40} seed={11} rmax={8} speed={70} />
    </g>}
  </g>
);
const Skin: React.FC<{ t: number; puff: number }> = ({ t, puff }) => {
  const top = -120 - 60 * puff;
  return (
    <g>
      <rect x={-200} y={-200} width={400} height={400} fill="#0c1424" />
      <path d={`M -200 ${top + 40} Q 0 ${top - 10} 200 ${top + 40} V 200 H -200 Z`} fill="#c4664a" />
      <path d={`M -200 ${top} Q 0 ${top - 50} 200 ${top} V ${top + 44} Q 0 ${top - 6} -200 ${top + 44} Z`} fill="#e8bc96" stroke={INK} strokeWidth={4} />
      <text x={-150} y={top + 30} fontFamily={FONT_EN} fontSize={26} fill="#7a4a2a">SKIN</text>
      {Array.from({ length: 18 }, (_, i) => {
        const x = -160 + rnd(i) * 320, y = top + 90 + rnd(i + 3) * (200 - top - 120), r = 7 + puff * (10 + rnd(i + 8) * 22);
        return puff < 0.15
          ? <ellipse key={i} cx={x} cy={y} rx={8} ry={10} fill="#5ab0ff" stroke="#e8f6ff" strokeWidth={2} />
          : <circle key={i} cx={x + Math.sin(t * 2 + i) * 3} cy={y} r={r} fill="rgba(220,245,255,0.3)" stroke="#e8fbff" strokeWidth={3} />;
      })}
    </g>
  );
};
const Vein: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect x={-260} y={-260} width={520} height={520} fill="#e0a088" />
    <path d="M -260 -70 C -100 -100 100 -40 260 -70 V 70 C 100 40 -100 100 -260 70 Z" fill="#7a1018" stroke="#5a0a10" strokeWidth={10} />
    {Array.from({ length: 16 }, (_, i) => {
      const x = ((t * 160 + i * 70) % 640) - 320, y = Math.sin(i * 1.7) * 30;
      return <g key={i} transform={`translate(${x} ${y}) rotate(${i * 37})`}><ellipse rx={26} ry={16} fill="#d8303a" stroke="#8a1018" strokeWidth={3} /><ellipse rx={10} ry={5} fill="#a81a24" /></g>;
    })}
    {[-1, 1].map((s) => <path key={s} d={`M ${-120} ${s * 120} l 30 ${-s * 30} M 0 ${s * 130} l 0 ${-s * 40} M 120 ${s * 120} l -30 ${-s * 30}`} stroke="#ffcc33" strokeWidth={10} strokeLinecap="round" />)}
  </g>
);
const Alveolus: React.FC<{ t: number; out: number }> = ({ t, out }) => (
  <g>
    <rect x={-240} y={-240} width={480} height={480} fill="#0c1424" />
    <circle cx={0} cy={-40} r={150} fill="#f2a0a8" stroke="#ffe0e4" strokeWidth={6} opacity={0.9} />
    <circle cx={0} cy={-40} r={126} fill="#2a1a2a" />
    <text x={0} y={-150} textAnchor="middle" fontFamily={FONT_EN} fontSize={26} fill="#ffe0e4">AIR SAC</text>
    <path d="M -240 150 C -100 110 100 110 240 150 V 230 C 100 190 -100 190 -240 230 Z" fill="#7a1018" stroke="#5a0a10" strokeWidth={6} />
    {Array.from({ length: 8 }, (_, i) => {
      const x = ((t * 90 + i * 64) % 512) - 256;
      const c = out > 0 ? `rgb(${216 - 90 * out},${48 - 10 * out},${58 + 40 * out})` : "#d8303a";
      return <ellipse key={i} cx={x} cy={178 + Math.sin(i) * 8} rx={24} ry={14} fill={c} stroke="#5a0a10" strokeWidth={3} />;
    })}
    {Array.from({ length: 14 }, (_, i) => {
      const ph = (t * 0.7 + rnd(i)) % 1, x0 = -150 + rnd(i + 5) * 300;
      const y = 170 - ph * 380 * out, x = x0 + (ph * 60 - 30) * Math.sign(x0);
      return out > 0 ? <g key={i} opacity={1 - ph * 0.8}><circle cx={x - 7} cy={y} r={9} fill="#5ab0ff" stroke="#fff" strokeWidth={2} /><circle cx={x + 7} cy={y} r={9} fill="#5ab0ff" stroke="#fff" strokeWidth={2} /></g> : null;
    })}
  </g>
);

// ── thermos cutaway
const Thermos: React.FC<{ t: number; a: number }> = ({ t, a }) => a <= 0 ? null : (
  <g opacity={a} transform={`translate(860 900) scale(${0.8 + 0.2 * a})`}>
    <rect x={-120} y={-300} width={240} height={560} rx={50} fill="#7a828e" stroke={INK} strokeWidth={6} />
    <rect x={-100} y={-280} width={200} height={520} rx={40} fill="#0c1424" />
    <rect x={-76} y={-256} width={152} height={472} rx={30} fill="#c8ced8" stroke={INK} strokeWidth={4} />
    <rect x={-64} y={-160} width={128} height={364} rx={22} fill="#c8602a" />
    {Array.from({ length: 5 }, (_, i) => { const y = 100 - ((t * 60 + i * 50) % 240); return <path key={i} d={`M ${-30 + i * 15} ${y} q 10 -14 0 -28 q -10 -14 0 -28`} stroke="#ffcc88" strokeWidth={5} fill="none" opacity={0.8} />; })}
    <rect x={-90} y={-350} width={180} height={60} rx={14} fill="#3a404a" stroke={INK} strokeWidth={5} />
    <text x={0} y={330} textAnchor="middle" fontFamily={FONT_EN} fontSize={40} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">VACUUM GAP</text>
    <path d="M -110 0 H -150 M 110 0 H 150" stroke="#ffcc33" strokeWidth={6} />
  </g>
);

// ── heart monitor
const Monitor: React.FC<{ t: number; bpm: number; bp: string; dead: number; a: number }> = ({ t, bpm, bp, dead, a }) => {
  if (a <= 0) return null;
  const pts: string[] = [];
  const period = bpm > 0 ? 60 / bpm : 99;
  for (let i = 0; i <= 140; i++) {
    const x = i * 4, tt = t - (140 - i) * 0.012;
    const ph = ((tt % period) + period) % period / period;
    let y = 0;
    if (ph > 0.1 && ph < 0.14) y = -14; else if (ph > 0.18 && ph < 0.2) y = 18; else if (ph >= 0.2 && ph < 0.23) y = -90; else if (ph >= 0.23 && ph < 0.26) y = 30; else if (ph > 0.4 && ph < 0.5) y = -18;
    const isDead = tt > dead;
    pts.push(`${x},${isDead ? 0 : y}`);
  }
  const flat = t > dead;
  return (
    <g opacity={a} transform={`translate(70 270)`}>
      <rect width={940} height={300} rx={26} fill="#06120c" stroke="#2a6a4a" strokeWidth={5} />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${30 + i * 48} 30 V 270`} stroke="#0e2a1c" strokeWidth={2} />)}
      <polyline transform="translate(30 160)" points={pts.join(" ")} fill="none" stroke={flat ? "#ff4a4a" : "#3aff8a"} strokeWidth={6} strokeLinejoin="round" />
      <text x={640} y={110} fontFamily={FONT_EN} fontSize={40} fill="#3aff8a">HEART</text>
      <text x={640} y={190} fontFamily={FONT_EN} fontSize={96} fill={flat ? "#ff4a4a" : "#3aff8a"}>{Math.round(bpm)}</text>
      <text x={800} y={190} fontFamily={FONT_EN} fontSize={34} fill="#3aff8a">BPM</text>
      <text x={640} y={260} fontFamily={FONT_EN} fontSize={40} fill="#ffcc33">BP {bp}</text>
    </g>
  );
};

// ── movie-myth panel
const Myth: React.FC<{ t: number }> = ({ t }) => {
  const a1 = fade(t, S.explode, S.explode + 0.3), a2 = fade(t, wn(91), wn(91) + 0.3);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <rect width={1080} height={1920} fill="#05070f" />
      <g opacity={a1} transform={`translate(0 ${(1 - a1) * 40})`}>
        <rect x={90} y={250} width={900} height={560} rx={28} fill="#141a2a" stroke="#c8302a" strokeWidth={6} />
        <rect x={90} y={250} width={900} height={56} rx={10} fill="#000" />
        {Array.from({ length: 16 }, (_, i) => <rect key={i} x={112 + i * 56} y={266} width={30} height={24} rx={4} fill="#141a2a" />)}
        <text x={540} y={380} textAnchor="middle" fontFamily={FONT_EN} fontSize={60} fill="#fff">MOVIES</text>
        <g transform={`translate(540 620) scale(${1 + 0.15 * Math.sin(t * 20)})`}>
          {Array.from({ length: 14 }, (_, i) => { const r = (i / 14) * Math.PI * 2; return <path key={i} d={`M ${Math.cos(r) * 70} ${Math.sin(r) * 70} L ${Math.cos(r) * 170} ${Math.sin(r) * 140}`} stroke="#ff8a3a" strokeWidth={18} strokeLinecap="round" />; })}
          <text x={0} y={30} textAnchor="middle" fontFamily={FONT_EN} fontSize={96} fill="#ffcc33" stroke={INK} strokeWidth={12} paintOrder="stroke">KABOOM</text>
        </g>
        <Mark x={900} y={360} ok={false} a={fade(t, wn(90), wn(90) + 0.3)} />
      </g>
      <g opacity={a2} transform={`translate(0 ${(1 - a2) * 40})`}>
        <rect x={90} y={870} width={900} height={560} rx={28} fill="#141a2a" stroke="#2f9a4a" strokeWidth={6} />
        <text x={540} y={980} textAnchor="middle" fontFamily={FONT_EN} fontSize={60} fill="#fff">REALITY</text>
        <text x={540} y={1050} textAnchor="middle" fontFamily={FONT_EN} fontSize={42} fill="#ffcc33">SWELLING, HELD IN BY SKIN</text>
        <g transform="translate(440 1070)"><Crew height={340} puff={0.9} t={t} closed={0} /></g>
        <ellipse cx={540} cy={1250} rx={150 + 8 * Math.sin(t * 4)} ry={190} fill="none" stroke="#5ae08a" strokeWidth={6} strokeDasharray="16 12" />
        <Mark x={900} y={980} ok a={fade(t, wn(93), wn(93) + 0.3)} />
      </g>
    </svg>
  );
};

// ── captions
type Chunk = { a: number; b: number; words: string[]; key: number };
const CHUNKS: Chunk[] = (() => {
  const out: Chunk[] = [];
  let cur: [number, number, string][] = [];
  const clean = (w: string) => w.replace(/[.,?!:]/g, "");
  const flush = () => {
    if (!cur.length) return;
    const words = cur.map((w) => w[2]);
    const key = words.reduce((q, w, i) => (clean(w).length > clean(words[q]).length ? i : q), 0);
    out.push({ a: cur[0][0], b: cur[cur.length - 1][1], words, key });
    cur = [];
  };
  for (const w of WORDS) {
    cur.push(w);
    if (/[.,?!:]$/.test(w[2]) || cur.length >= 3 || w[1] - cur[0][0] > 1.1) flush();
  }
  flush();
  return out.map((c, i) => ({ ...c, a: Math.max(0, c.a - 0.05), b: i + 1 < out.length ? Math.min(out[i + 1].a - 0.05, c.b + 1.2) : c.b + 0.6 }));
})();
const Captions: React.FC<{ t: number }> = ({ t }) => {
  const c = CHUNKS.find((q) => t >= q.a && t < q.b);
  if (!c) return null;
  const pop = interpolate(t - c.a, [0, 0.12], [0.86, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 300 }}>
      <div style={{ fontFamily: FONT_EN, fontSize: 76, lineHeight: 1.2, textAlign: "center", padding: "0 80px", whiteSpace: "nowrap", transform: `scale(${pop})`, textTransform: "uppercase",
        WebkitTextStroke: "11px #000", paintOrder: "stroke fill", textShadow: "0 5px 0 rgba(0,0,0,0.4)" }}>
        {c.words.map((w, i) => <span key={i} style={{ color: i === c.key ? "#ffcc33" : "#ffffff" }}>{w}{i < c.words.length - 1 ? " " : ""}</span>)}
      </div>
    </AbsoluteFill>
  );
};

export const SpaceVideo: React.FC<{ withAudio: boolean }> = ({ withAudio }) => {
  const t = useCurrentFrame() / FPS;
  const hook = t < S.zero;
  const myth = t >= S.explode && t < S.blood;
  const v = viewAt(t);

  // body state
  const xray = (t >= wn(11) && t < S.three) ? fade(t, wn(11), wn(12)) : (t >= S.gas && t < S.ten) ? fade(t, S.gas, S.gas + 0.3) : (t >= S.oxy && t < S.fifteen) ? fade(t, S.oxy, S.oxy + 0.3) : 0;
  const lungs = t < S.exhale ? k(t, wn(17), we(21), 0, 1) : t < S.three ? k(t, wn(32), we(33), 0.2, -0.3) : t >= S.oxy && t < S.fifteen ? -0.3 : 0;
  const tear = t < S.exhale ? k(t, wn(23), we(25), 0, 1) : 0;
  const exhale = t >= wn(32) && t < S.three ? fade(t, wn(32), wn(32) + 0.15) : t >= S.three && t < S.gas ? 0.5 : 0;
  const gas = t >= S.gas && t < S.ten ? k(t, wn(61), we(68), 0, 1) : 0;
  const puff = t < S.ten ? 0 : k(t, wn(76), we(86), 0, 1);
  const o2 = t >= S.twelve ? k(t, wn(123), we(133), 1, 0) : 1;
  const closed = t >= wn(137) ? 1 : 0;
  const burn = t >= S.sun ? k(t, wn(144), we(146), 0, 1) : 0;
  const bob = Math.sin(t * 0.9) * 10, rot = Math.sin(t * 0.5) * 3 + (t >= S.mummy ? (t - S.mummy) * 9 : 0);
  const dry = t >= S.two ? k(t, wn(194), END, 0, 1) : 0;

  const b2s = (bx: number, by: number) => {
    const sx = 1 + 0.36 * puff;
    const px = BX + (200 + (bx - 200) * (by > 400 ? sx : 1)) * BS, py = BY + by * BS + bob;
    return [540 + (px - v.fx) * v.z, 960 + (py - v.fy) * v.z];
  };

  // POV fade + black
  const vision = t >= wn(132) && t < S.fifteen + 0.6 ? k(t, wn(132), we(135), 0, 1) : 0;
  const blackOut = t >= we(135) && t < wn(137) ? 1 : t >= wn(137) && t < wn(137) + 0.5 ? 1 - (t - wn(137)) / 0.5 : 0;
  const timer = timerAt(t);
  const bpm = t < S.minute ? 72 : t < S.two ? k(t, wn(161), we(168), 72, 34) : k(t, S.two, wn(196), 34, 12);
  const dead = wn(196);
  const bp = t < wn(166) ? "120/80" : t < S.two ? "70/40" : "40/20";

  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 70% 20%, #16244a 0%, #070b1a 55%, #02030a 100%)" }}>
      {withAudio && <Audio src={staticFile("vo-space/narration.mp3")} />}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <radialGradient id="earth" cx="0.45" cy="0.2" r="0.8"><stop offset="0" stopColor="#4a9ae0" /><stop offset="0.6" stopColor="#1e5aa8" /><stop offset="1" stopColor="#0a2a5a" /></radialGradient>
          <radialGradient id="atmo"><stop offset="0.9" stopColor="#6ac0ff" stopOpacity={0.55} /><stop offset="1" stopColor="#6ac0ff" stopOpacity={0} /></radialGradient>
          <linearGradient id="night" x1="0" y1="0" x2="1" y2="0"><stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.55} /></linearGradient>
          <linearGradient id="hull" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4f6f8" /><stop offset="0.55" stopColor="#c8ced8" /><stop offset="1" stopColor="#7a828e" /></linearGradient>
          <linearGradient id="solar" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2a3a7a" /><stop offset="0.5" stopColor="#1a2a5a" /><stop offset="1" stopColor="#3a4a9a" /></linearGradient>
          <radialGradient id="hatchglow"><stop offset="0" stopColor="#fff6d8" /><stop offset="1" stopColor="#e8b060" /></radialGradient>
          <radialGradient id="sun"><stop offset="0" stopColor="#fff" /><stop offset="0.25" stopColor="#fff6d0" stopOpacity={0.95} /><stop offset="1" stopColor="#ffd070" stopOpacity={0} /></radialGradient>
          <radialGradient id="pov"><stop offset="0.25" stopColor="#000" stopOpacity={0} /><stop offset="0.75" stopColor="#000" stopOpacity={1} /></radialGradient>
        </defs>
        <Stars t={t} />
        {/* sun: always top-right, flares in the sunlight scene */}
        <circle cx={980} cy={160} r={140 + (t >= S.sun && t < S.freeze ? 120 * fade(t, S.sun, S.sun + 0.4) : 0)} fill="url(#sun)" />

        {hook && <g>
          <g transform={`translate(0 ${-t * 12})`}><Earth cy={2700} r={1300} /></g>
          <g transform={`translate(540 700) scale(${1 + t * 0.03}) translate(-540 -700)`}><Station t={t} hatch={k(t, wn(1), wn(4), 0, 1)} /></g>
          {t >= wn(4) && (() => {
            const p = k(t, wn(4), S.zero, 0, 1, Easing.out(Easing.quad));
            const h = 180 + 380 * p;
            return <g transform={`translate(${540 + 40 * p} ${700 + 420 * p}) rotate(${-10 + 40 * p})`}>
              <g transform={`translate(${-h / 4} ${-h / 2})`}><Crew height={h} t={t} scared look={0.4} /></g>
            </g>;
          })()}
        </g>}

        {!hook && <g>
          {/* Earth below the body */}
          <g transform={`translate(0 ${t >= S.mummy ? -60 * fade(t, S.mummy, END) : 0})`}><Earth cy={2500} r={1150} /></g>
          <g style={{ filter: dry > 0 ? `saturate(${1 - 0.7 * dry}) brightness(${1 - 0.25 * dry})` : undefined }}
            transform={`translate(540 960) scale(${v.z}) translate(${-v.fx} ${-v.fy}) translate(0 ${bob}) rotate(${rot} 540 1000)`}>
            {/* heat glow kept in by the vacuum */}
            {t >= S.freeze && t < S.minute && <ellipse cx={540} cy={1000} rx={360} ry={620} fill="#ff8a3a" opacity={0.12 * fade(t, wn(152), wn(152) + 0.5)} />}
            <g transform={`translate(${BX} ${BY})`}>
              <Crew height={800 * BS} t={t} puff={puff} xray={xray} lungs={lungs} tear={tear} exhale={exhale} gas={gas} o2={o2} closed={closed} burn={burn}
                scared={t < S.fifteen} blink={(t % 3.3) < 0.1 ? 1 : 0} look={t >= S.three && t < S.gas ? 0 : Math.sin(t * 0.7) * 0.5} />
            </g>
            {/* breath leaving the mouth */}
            {t >= wn(32) && t < S.three && Array.from({ length: 10 }, (_, i) => {
              const ph = ((t - wn(32)) * 1.2 + i * 0.1) % 1;
              return <circle key={i} cx={BX + 200 * BS + Math.sin(i * 2) * 40 * ph} cy={BY + 362 * BS + 20 + ph * 220} r={10 + ph * 30} fill="#dff4ff" opacity={0.5 * (1 - ph)} />;
            })}
            {/* boiling on the face */}
            {t >= wn(40) && t < S.gas && <g transform={`translate(${BX} ${BY}) scale(${BS})`}>
              <g transform="translate(200 352)"><Bubbles t={t} n={10} w={40} h={40} y0={10} seed={21} rmax={4} speed={30} /></g>
              {[160, 240].map((x, j) => <g key={x} transform={`translate(${x} 282)`} opacity={fade(t, wn(44), wn(44) + 0.3)}><Bubbles t={t} n={6} w={30} h={30} y0={6} seed={30 + j} rmax={3} speed={24} /></g>)}
            </g>}
          </g>
          {/* UV rays */}
          {t >= S.sun && t < S.freeze && <g opacity={fade(t, S.sun, S.sun + 0.4)}>
            {Array.from({ length: 7 }, (_, i) => {
              const ph = (t * 1.4 + i / 7) % 1, x0 = 980 - ph * 520, y0 = 160 + ph * 520 + i * 40;
              return <path key={i} d={`M ${x0} ${y0 - i * 40} l -70 70`} stroke="#c88aff" strokeWidth={10} strokeLinecap="round" opacity={1 - ph} />;
            })}
          </g>}
        </g>}

        {/* ── overlays per scene */}
        {t >= S.zero && t < S.three && (() => {
          const [lx, ly] = b2s(250, 520), [mx, my] = b2s(200, 368);
          return <g>
            {t < S.exhale && <Badge x={540} y={1410} text="IF YOU HOLD IT" a={fade(t, wn(11), wn(11) + 0.3)} bg="#c8302a" rot={0} />}
            {t < S.exhale && <Tag sx={lx} sy={ly} lx={840} ly={1260} text="AIR EXPANDS" a={fade(t, wn(21), wn(21) + 0.3)} />}
            {t < S.exhale && <Tag sx={lx - 80} sy={ly + 40} lx={260} ly={1260} text="LUNGS TEAR" a={fade(t, wn(23), wn(23) + 0.3)} accent="#ff4a4a" />}
            {t < S.exhale && <Mark x={830} y={560} ok={false} a={fade(t, wn(24), wn(24) + 0.3)} r={60} />}
            {t >= S.exhale && <Badge x={540} y={1410} text="BREATHE OUT" a={fade(t, wn(32), wn(32) + 0.3)} bg="#2f9a4a" rot={0} />}
            {t >= S.exhale && <Tag sx={mx} sy={my} lx={820} ly={600} text="EMPTY LUNGS" a={fade(t, wn(33), wn(33) + 0.3)} accent="#5ae08a" />}
            {t >= S.exhale && <Mark x={830} y={460} ok a={fade(t, wn(33), wn(33) + 0.3)} r={50} />}
          </g>;
        })()}
        {t >= S.three && t < S.gas && (() => {
          const [mx, my] = b2s(200, 362), [ex, ey] = b2s(240, 272);
          return <g>
            <Lens id="tongue" x={270} y={1180} r={170} ax={mx} ay={my} a={fade(t, wn(40), wn(40) + 0.35)} label="SALIVA BOILS"><Tongue t={t} boil={fade(t, wn(45), wn(47))} /></Lens>
            <Lens id="eye" x={810} y={1180} r={170} ax={ex} ay={ey} a={fade(t, wn(44), wn(44) + 0.35)} label="TEARS BOIL"><EyeC t={t} boil={fade(t, wn(45), wn(47))} /></Lens>
            {t >= S.notHot && <g opacity={fade(t, S.notHot, S.notHot + 0.3)}>
              <rect x={110} y={270} width={860} height={300} rx={26} fill="#0c1424" stroke="#fff" strokeWidth={4} opacity={0.95} />
              <text x={540} y={340} textAnchor="middle" fontFamily={FONT_EN} fontSize={44} fill="#9ad0ff">WATER BOILS AT</text>
              <text x={150} y={430} fontFamily={FONT_EN} fontSize={52} fill="#fff">ON EARTH</text>
              <text x={930} y={430} textAnchor="end" fontFamily={FONT_EN} fontSize={64} fill="#ff8a3a">100°C</text>
              <g opacity={fade(t, wn(54), wn(54) + 0.3)}>
                <text x={150} y={520} fontFamily={FONT_EN} fontSize={52} fill="#fff">IN A VACUUM</text>
                <text x={930} y={520} textAnchor="end" fontFamily={FONT_EN} fontSize={64} fill="#5ae08a">37°C</text>
              </g>
              <Badge x={720} y={520} text="BODY TEMP" a={fade(t, wn(58), wn(58) + 0.3)} bg="#2f6ac8" size={40} rot={-4} />
            </g>}
          </g>;
        })()}
        {t >= S.gas && t < S.ten && (() => {
          const [gx, gy] = b2s(220, 610), [hx, hy] = b2s(170, 650);
          return <g>
            <Tag sx={gx} sy={gy} lx={810} ly={600} text="STOMACH" a={fade(t, wn(64), wn(64) + 0.3)} />
            <Tag sx={hx} sy={hy} lx={270} ly={600} text="INTESTINES" a={fade(t, wn(66), wn(66) + 0.3)} />
            <Badge x={540} y={420} text="GAS EXPANDS" a={fade(t, wn(67), wn(67) + 0.3)} bg="#2f6ac8" rot={0} />
          </g>;
        })()}
        {t >= S.ten && t < S.explode && (() => {
          const [ax, ay] = b2s(300, 560);
          return <g>
            <Lens id="skin" x={820} y={720} r={170} ax={ax} ay={ay} a={fade(t, wn(73), wn(73) + 0.35)} label="WATER TURNS TO VAPOR"><Skin t={t} puff={puff} /></Lens>
            <Badge x={220} y={640} text="×2" a={fade(t, wn(84), wn(84) + 0.3)} size={110} />
          </g>;
        })()}
        {t >= S.blood && t < S.oxy && (() => {
          const [ax, ay] = b2s(120, 560);
          return <g>
            <Lens id="vein" x={560} y={720} r={230} ax={ax} ay={ay} a={fade(t, wn(97), wn(97) + 0.35)} label="NO BUBBLES IN BLOOD" accent="#5ae08a"><Vein t={t} /></Lens>
            <Badge x={540} y={1270} text="VEIN PRESSURE" a={fade(t, wn(102), wn(102) + 0.3)} bg="#2f6ac8" size={54} rot={0} />
            <Mark x={800} y={530} ok a={fade(t, wn(99), wn(99) + 0.3)} />
          </g>;
        })()}
        {t >= S.oxy && t < S.twelve && (() => {
          const [ax, ay] = b2s(250, 500);
          return <Lens id="alv" x={560} y={620} r={220} ax={ax} ay={ay} a={fade(t, wn(110), wn(110) + 0.35)} label="OXYGEN PULLED OUT" accent="#5ab0ff"><Alveolus t={t} out={k(t, wn(114), we(120), 0, 1)} /></Lens>;
        })()}
        {t >= S.twelve && t < S.fifteen && (() => {
          const [bx, by] = b2s(200, 196);
          return <g>
            <Tag sx={bx} sy={by} lx={540} ly={330} text="BRAIN" a={fade(t, wn(129), wn(129) + 0.3)} accent="#5ab0ff" />
            <g transform="translate(930 560)">
              <rect x={-40} y={-200} width={80} height={400} rx={20} fill="#0c1424" stroke="#fff" strokeWidth={4} />
              <rect x={-28} y={188 - 376 * o2} width={56} height={376 * o2} rx={12} fill={o2 > 0.4 ? "#5ab0ff" : "#ff4a4a"} />
              <text x={0} y={250} textAnchor="middle" fontFamily={FONT_EN} fontSize={40} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">O2</text>
            </g>
          </g>;
        })()}
        {t >= S.fifteen && t < S.sun && <Badge x={540} y={430} text="UNCONSCIOUS" a={fade(t, wn(137), wn(137) + 0.3)} bg="#5a3aa8" rot={0} />}
        {t >= S.sun && t < S.freeze && (() => {
          const [ax, ay] = b2s(270, 260);
          return <g>
            <Tag sx={ax} sy={ay} lx={300} ly={420} text="RAW SUNLIGHT + UV" a={fade(t, wn(140), wn(140) + 0.3)} accent="#c88aff" />
            <Badge x={760} y={1240} text="SUNBURN" a={fade(t, wn(145), wn(145) + 0.3)} bg="#e0602a" rot={-4} />
          </g>;
        })()}
        {t >= S.freeze && t < S.minute && <g>
          <Thermos t={t} a={fade(t, wn(152), wn(152) + 0.4)} />
          <Badge x={360} y={420} text="NO FREEZING" a={fade(t, wn(150), wn(150) + 0.3)} bg="#2f6ac8" rot={0} />
          <Badge x={860} y={500} text="HEAT STAYS IN" a={fade(t, wn(154), wn(154) + 0.3)} bg="#e0602a" size={44} rot={3} />
        </g>}
        {t >= S.minute && t < S.mummy && <g>
          <Monitor t={t} bpm={t > dead ? 0 : bpm} bp={t > dead ? "0/0" : bp} dead={dead} a={fade(t, S.minute, S.minute + 0.3)} />
          {t >= S.ninety && t < S.two && <g opacity={fade(t, S.ninety, S.ninety + 0.3)}>
            <rect x={130} y={640} width={820} height={60} rx={30} fill="#0c1424" stroke="#fff" strokeWidth={4} />
            <rect x={140} y={650} width={800 * k(t, S.ninety, S.two, 1, 0.12, lin)} height={40} rx={20} fill="#2f9a4a" />
            <text x={540} y={760} textAnchor="middle" fontFamily={FONT_EN} fontSize={44} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">RESCUE WINDOW</text>
            <Badge x={540} y={1260} text="STILL SAVEABLE" a={fade(t, wn(181), wn(181) + 0.3)} bg="#2f9a4a" rot={0} />
          </g>}
          {t >= S.two && (() => {
            const [bx, by] = b2s(200, 200);
            return <Tag sx={bx} sy={by} lx={540} ly={700} text="BRAIN SHUTS DOWN" a={fade(t, wn(194), wn(194) + 0.3)} accent="#ff4a4a" />;
          })()}
        </g>}
        {t >= S.mummy && <Badge x={540} y={420} text="FREEZE-DRIED" a={fade(t, wn(202), wn(202) + 0.3)} bg="#5a5a6a" rot={0} />}

        {/* mission timer */}
        {timer >= 0 && !myth && <g transform="translate(540 150)">
          <rect x={-230} y={-70} width={460} height={130} rx={24} fill="#05070f" stroke={timer >= 15 ? "#ff4a4a" : "#ffcc33"} strokeWidth={5} opacity={0.92} />
          <text x={0} y={30} textAnchor="middle" fontFamily={FONT_EN} fontSize={86} fill="#fff">T+ {Math.floor(timer / 60)}:{String(Math.floor(timer % 60)).padStart(2, "0")}</text>
          <text x={0} y={100} textAnchor="middle" fontFamily={FONT_EN} fontSize={34} fill={timer >= 15 ? "#ff6a6a" : "#ffcc33"} stroke={INK} strokeWidth={7} paintOrder="stroke">IN A VACUUM</text>
        </g>}
        {vision > 0 && <rect width={1080} height={1920} fill="url(#pov)" opacity={vision} />}
        {blackOut > 0 && <rect width={1080} height={1920} fill="#000" opacity={blackOut} />}
      </svg>
      {myth && <Myth t={t} />}
      <Captions t={t} />
    </AbsoluteFill>
  );
};
