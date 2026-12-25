// Shared toolkit for "What happens if…" / "How does X work" explainers (skill: what-if-explainer).
// Everything is a pure function of time t (seconds); no state, no randomness without a seed.
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile } from "remotion";
import { FONT_EN, FONT_NUM } from "../fonts";

export const FPS = 30;
export const INK = "#1b130e";
export const ease = Easing.bezier(0.45, 0, 0.25, 1);
/** value from v0 to v1 while t goes a→b (clamped) */
export const k = (t: number, a: number, b: number, v0: number, v1: number, e: (x: number) => number = ease) =>
  interpolate(t, [a, Math.max(b, a + 1e-4)], [v0, v1], { easing: e, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
export const fade = (t: number, a: number, b: number) => k(t, a, b, 0, 1);
/** in → hold → out envelope */
export const env = (t: number, a: number, b: number, d = 0.25) => fade(t, a, a + d) * (1 - fade(t, b - d, b));
/** seeded 0..1 */
export const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

export type Word = [number, number, string];
/** wn(i) = start of word i, we(i) = end of word i */
export const timing = (W: Word[]) => ({ wn: (i: number) => W[Math.min(i, W.length - 1)][0], we: (i: number) => W[Math.min(i, W.length - 1)][1] });
/** pick the scene name for time t from ordered [name, start] pairs */
export const sceneAt = <N extends string>(t: number, starts: [N, number][]) => { let s = starts[0][0]; for (const [n, a] of starts) if (t >= a) s = n; return s; };

// ── palette (anatomy, materials, UI) ─────────────────────────────────────────────
export const C = {
  skin: "#e8a088", epidermis: "#f2c8a8", fat: "#f6dc8a", fatEdge: "#d8b860", muscle: "#c8505a", muscleLine: "#8a2a32",
  bone: "#f2ead8", boneEdge: "#b8a888", blood: "#b8202a", bloodHi: "#e8404a", nerve: "#ffe14a", organ: "#d87a6a", liver: "#8a2a2a",
  lung: "#f2a0a8", gut: "#e89a8a", metal: "#b8c0c8", metalDark: "#5a6068", brass: "#d8a840", heat: "#ff6a2a", cold: "#5ab0ff",
  ui: "#1a1208", yellow: "#ffcc33", red: "#c8302a", green: "#2f9a4a", blue: "#3a6ac8", purple: "#8a3aa8",
};

// ── labels ──────────────────────────────────────────────────────────────────────
/** leader-line label: dot at (sx,sy), box centred at (lx,ly). a = 0..1 reveal */
export const Tag: React.FC<{ sx: number; sy: number; lx: number; ly: number; text: string; a: number; accent?: string; size?: number }> = ({ sx, sy, lx, ly, text, a, accent = C.yellow, size = 46 }) => {
  if (a <= 0) return null;
  const w = text.length * size * 0.54 + 60;
  const bx = Math.max(30, Math.min(1050 - w, lx - w / 2));
  const ex = Math.max(bx + 20, Math.min(bx + w - 20, sx));
  const s = 0.6 + 0.4 * Math.min(1, a * 1.5);
  return (
    <g opacity={Math.min(1, a * 1.4)}>
      <path d={`M ${sx} ${sy} L ${ex} ${ly}`} stroke="#fff" strokeWidth={6} strokeDasharray={`${a * 900} 900`} />
      <path d={`M ${sx} ${sy} L ${ex} ${ly}`} stroke={INK} strokeWidth={2} strokeDasharray={`${a * 900} 900`} />
      <circle cx={sx} cy={sy} r={11} fill={accent} stroke={INK} strokeWidth={4} />
      <g transform={`translate(${bx + w / 2} ${ly}) scale(${s}) translate(${-w / 2} 0)`}>
        <rect x={0} y={-size * 0.96} width={w} height={size * 1.83} rx={16} fill={C.ui} stroke={accent} strokeWidth={4} />
        <text x={w / 2} y={size * 0.35} textAnchor="middle" fontFamily={FONT_EN} fontSize={size} fill="#fff">{text}</text>
      </g>
    </g>
  );
};
/** popping stamp/badge */
export const Badge: React.FC<{ x: number; y: number; text: string; a: number; bg?: string; size?: number; rot?: number; font?: string }> = ({ x, y, text, a, bg = C.red, size = 64, rot = -3, font = FONT_EN }) => {
  if (a <= 0) return null;
  const w = text.length * size * 0.5 + 70;
  const s = interpolate(a, [0, 0.6, 1], [0.4, 1.12, 1]);
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`} opacity={Math.min(1, a * 2)}>
      <rect x={-w / 2} y={-size * 0.85} width={w} height={size * 1.55} rx={18} fill={bg} stroke={INK} strokeWidth={6} />
      <text x={0} y={size * 0.3} textAnchor="middle" fontFamily={font} fontSize={size} fill="#fff">{text}</text>
    </g>
  );
};
/** top pill title for a scene ("CROSS-SECTION OF YOUR SKIN") — keep y < 250 free for the timer if used */
export const Title: React.FC<{ text: string; a: number; y?: number }> = ({ text, a, y = 290 }) => a <= 0 ? null : (
  <g opacity={a}>
    <rect x={540 - text.length * 15 - 40} y={y - 52} width={text.length * 30 + 80} height={74} rx={37} fill={C.ui} stroke={C.yellow} strokeWidth={4} />
    <text x={540} y={y} textAnchor="middle" fontFamily={FONT_EN} fontSize={44} fill={C.yellow}>{text}</text>
  </g>
);
/** ✓ / ✗ */
export const Mark: React.FC<{ x: number; y: number; ok: boolean; a: number; r?: number }> = ({ x, y, ok, a, r = 46 }) => a <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${interpolate(a, [0, 0.6, 1], [0.3, 1.2, 1]) * (r / 46)})`}>
    <circle r={46} fill={ok ? C.green : C.red} stroke="#fff" strokeWidth={6} />
    <path d={ok ? "M -20 2 L -6 18 L 22 -16" : "M -16 -16 L 16 16 M 16 -16 L -16 16"} stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none" />
  </g>
);
/** comic impact word ("RIP!", "CRACK!") for 0.8 s from t0 */
export const Burst: React.FC<{ x: number; y: number; t: number; t0: number; text: string; color?: string; size?: number }> = ({ x, y, t, t0, text, color = C.yellow, size = 78 }) => {
  const a = t - t0;
  if (a < 0 || a > 0.8) return null;
  const s = interpolate(a, [0, 0.12, 0.8], [0.3, 1.15, 1]), o = 1 - fade(t, t0 + 0.55, t0 + 0.8);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      {Array.from({ length: 12 }, (_, i) => { const r = (i / 12) * Math.PI * 2; return <path key={i} d={`M ${Math.cos(r) * 80} ${Math.sin(r) * 80} L ${Math.cos(r) * 135} ${Math.sin(r) * 135}`} stroke={color} strokeWidth={11} strokeLinecap="round" />; })}
      <text x={0} y={size / 3} textAnchor="middle" fontFamily={FONT_EN} fontSize={size} fill="#fff" stroke={INK} strokeWidth={11} paintOrder="stroke">{text}</text>
    </g>
  );
};
/** force / motion arrow from (x1,y1) to (x2,y2), drawn in with a */
export const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; a: number; color?: string; w?: number }> = ({ x1, y1, x2, y2, a, color = C.yellow, w = 14 }) => {
  if (a <= 0) return null;
  const x = x1 + (x2 - x1) * a, y = y1 + (y2 - y1) * a, ang = Math.atan2(y2 - y1, x2 - x1), h = w * 2.4;
  return (
    <g>
      <path d={`M ${x1} ${y1} L ${x} ${y}`} stroke={INK} strokeWidth={w + 8} strokeLinecap="round" />
      <path d={`M ${x1} ${y1} L ${x} ${y}`} stroke={color} strokeWidth={w} strokeLinecap="round" />
      <path d={`M ${x} ${y} L ${x - h * Math.cos(ang - 0.5)} ${y - h * Math.sin(ang - 0.5)} L ${x - h * Math.cos(ang + 0.5)} ${y - h * Math.sin(ang + 0.5)} Z`} fill={color} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    </g>
  );
};

// ── measuring things ────────────────────────────────────────────────────────────
/** mission/stopwatch timer. keys: [time, shownSeconds] pairs; shows "T+ m:ss" or with ms when ms=true */
export const Timer: React.FC<{ t: number; keys: [number, number][]; x?: number; y?: number; ms?: boolean; label?: string; color?: string; a?: number }> = ({ t, keys, x = 540, y = 130, ms, label, color = C.yellow, a = 1 }) => {
  if (a <= 0) return null;
  const v = interpolate(t, keys.map((q) => q[0]), keys.map((q) => q[1]), { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const txt = ms ? `${v.toFixed(3)} s` : `T+ ${Math.floor(v / 60)}:${String(Math.floor(v % 60)).padStart(2, "0")}`;
  return (
    <g opacity={a} transform={`translate(${x} ${y})`}>
      <rect x={-170} y={-52} width={340} height={100} rx={18} fill={C.ui} stroke={color} strokeWidth={5} />
      <text x={0} y={22} textAnchor="middle" fontFamily={FONT_EN} fontSize={64} fill="#fff">{txt}</text>
      {label && <text x={0} y={86} textAnchor="middle" fontFamily={FONT_EN} fontSize={30} fill={color}>{label}</text>}
    </g>
  );
};
/** animated number with unit, e.g. speed "360 M/S", depth "12 CM" */
export const Counter: React.FC<{ x: number; y: number; value: number; unit: string; label?: string; a: number; decimals?: number; color?: string; size?: number }> = ({ x, y, value, unit, label, a, decimals = 0, color = C.yellow, size = 72 }) => a <= 0 ? null : (
  <g opacity={Math.min(1, a * 2)} transform={`translate(${x} ${y})`}>
    <text x={0} y={0} textAnchor="middle" fontFamily={FONT_EN} fontSize={size} fill="#fff" stroke={INK} strokeWidth={10} paintOrder="stroke">{value.toFixed(decimals)}<tspan fill={color} fontSize={size * 0.55}> {unit}</tspan></text>
    {label && <text x={0} y={size * 0.62} textAnchor="middle" fontFamily={FONT_EN} fontSize={size * 0.4} fill={color} stroke={INK} strokeWidth={6} paintOrder="stroke">{label}</text>}
  </g>
);
/** vertical level bar (oxygen, venom, blood loss…) v = 0..1 */
export const Meter: React.FC<{ x: number; y: number; v: number; label: string; a: number; color?: string; h?: number }> = ({ x, y, v, label, a, color = C.green, h = 400 }) => a <= 0 ? null : (
  <g opacity={a} transform={`translate(${x} ${y})`}>
    <rect x={-40} y={-h / 2} width={80} height={h} rx={20} fill={C.ui} stroke="#fff" strokeWidth={4} />
    <rect x={-28} y={h / 2 - 12 - (h - 24) * v} width={56} height={(h - 24) * v} rx={12} fill={color} />
    <text x={0} y={h / 2 + 50} textAnchor="middle" fontFamily={FONT_EN} fontSize={34} fill="#fff" stroke={INK} strokeWidth={7} paintOrder="stroke">{label}</text>
  </g>
);
/** scale bar: "1 MM" etc. so the viewer knows how big things are */
export const ScaleBar: React.FC<{ x: number; y: number; px: number; text: string; a: number }> = ({ x, y, px, text, a }) => a <= 0 ? null : (
  <g opacity={a} transform={`translate(${x} ${y})`}>
    <path d={`M 0 -14 V 14 M 0 0 H ${px} M ${px} -14 V 14`} stroke="#fff" strokeWidth={6} />
    <text x={px / 2} y={-24} textAnchor="middle" fontFamily={FONT_EN} fontSize={36} fill="#fff" stroke={INK} strokeWidth={7} paintOrder="stroke">{text}</text>
  </g>
);
/** side-by-side comparison card (MYTH vs REALITY, EARTH vs SPACE) */
export const VsCard: React.FC<{ x: number; y: number; w: number; h: number; title: string; sub?: string; ok: boolean; a: number; children?: React.ReactNode }> = ({ x, y, w, h, title, sub, ok, a, children }) => a <= 0 ? null : (
  <g opacity={a} transform={`translate(${x} ${y + (1 - a) * 30})`}>
    <rect width={w} height={h} rx={26} fill={C.ui} stroke={ok ? C.green : C.red} strokeWidth={6} />
    <text x={w / 2} y={68} textAnchor="middle" fontFamily={FONT_EN} fontSize={52} fill="#fff">{title}</text>
    {sub && <text x={w / 2} y={116} textAnchor="middle" fontFamily={FONT_EN} fontSize={32} fill={C.yellow}>{sub}</text>}
    {children}
    <Mark x={w - 50} y={50} ok={ok} a={a} r={36} />
  </g>
);

// ── zoom devices ─────────────────────────────────────────────────────────────────
/** circular magnifier: content drawn in its own coords centred on 0,0 (radius r), with a pointer to (px,py) */
export const Lens: React.FC<{ id: string; x: number; y: number; r: number; a: number; px?: number; py?: number; label?: string; bg?: string; children: React.ReactNode }> = ({ id, x, y, r, a, px, py, label, bg = "#f6efe0", children }) => {
  if (a <= 0) return null;
  const s = interpolate(a, [0, 0.7, 1], [0.2, 1.06, 1]);
  return (
    <g opacity={Math.min(1, a * 2)}>
      {px !== undefined && py !== undefined && <path d={`M ${px} ${py} L ${x} ${y}`} stroke="#fff" strokeWidth={5} strokeDasharray="14 10" />}
      {px !== undefined && py !== undefined && <circle cx={px} cy={py} r={12} fill={C.yellow} stroke={INK} strokeWidth={4} />}
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <clipPath id={`lens-${id}`}><circle r={r} /></clipPath>
        <circle r={r + 14} fill={INK} />
        <circle r={r} fill={bg} />
        <g clipPath={`url(#lens-${id})`}>{children}</g>
        <circle r={r} fill="none" stroke="#fff" strokeWidth={8} />
        <path d={`M ${-r * 0.6} ${-r * 0.55} A ${r * 0.8} ${r * 0.8} 0 0 1 ${r * 0.1} ${-r * 0.82}`} stroke="#fff" strokeWidth={10} fill="none" opacity={0.35} strokeLinecap="round" />
        {label && <g transform={`translate(0 ${r + 40})`}><rect x={-label.length * 13 - 26} y={-30} width={label.length * 26 + 52} height={56} rx={14} fill={C.ui} stroke={C.yellow} strokeWidth={3} />
          <text x={0} y={12} textAnchor="middle" fontFamily={FONT_EN} fontSize={34} fill="#fff">{label}</text></g>}
      </g>
    </g>
  );
};
/** full-screen microscope eyepiece mask (draw content first, then this on top) */
export const MicroFrame: React.FC<{ a: number; label: string; cy?: number; r?: number }> = ({ a, label, cy = 900, r = 520 }) => a <= 0 ? null : (
  <g opacity={a}>
    <path d={`M 0 0 H 1080 V 1920 H 0 Z M 540 ${cy - r} A ${r} ${r} 0 1 0 540.1 ${cy - r} Z`} fill="#05040a" fillRule="evenodd" />
    <circle cx={540} cy={cy} r={r} fill="none" stroke="#3a3a44" strokeWidth={24} />
    <circle cx={540} cy={cy} r={r - 20} fill="none" stroke="#7a7a88" strokeWidth={4} />
    <text x={540} y={cy - r - 50} textAnchor="middle" fontFamily={FONT_EN} fontSize={40} fill="#9ad0ff">{label}</text>
  </g>
);
/** camera: wrap a scene in <g transform={cam(...)}> to zoom on (fx,fy) */
export const cam = (z: number, fx: number, fy: number, sx = 540, sy = 960) => `translate(${sx} ${sy}) scale(${z}) translate(${-fx} ${-fy})`;
/** slow-motion overlay ("SLOW-MO ×1000") + film-frame corners */
export const SlowMo: React.FC<{ a: number; factor: string }> = ({ a, factor }) => a <= 0 ? null : (
  <g opacity={a}>
    {[[60, 380, 1, 1], [1020, 380, -1, 1], [60, 1440, 1, -1], [1020, 1440, -1, -1]].map(([x, y, sx, sy], i) => <path key={i} d={`M ${x} ${y + sy * 70} V ${y} H ${x + sx * 70}`} stroke="#fff" strokeWidth={8} fill="none" />)}
    <circle cx={110} cy={446} r={14} fill={C.red} />
    <text x={140} y={460} fontFamily={FONT_EN} fontSize={40} fill="#fff" stroke={INK} strokeWidth={6} paintOrder="stroke">SLOW-MO {factor}</text>
  </g>
);
/** red danger vignette pulse */
export const Danger: React.FC<{ a: number; t: number }> = ({ a, t }) => a <= 0 ? null : (
  <g opacity={a * (0.7 + 0.3 * Math.sin(t * 6))}>
    <defs><radialGradient id="dangerVig"><stop offset="0.6" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#8a0000" stopOpacity={0.6} /></radialGradient></defs>
    <rect width={1080} height={1920} fill="url(#dangerVig)" />
  </g>
);

// ── sound ───────────────────────────────────────────────────────────────────────
/** one-shot sound effect from public/sfx at time `at` (seconds) */
export const Sfx: React.FC<{ src: string; at: number; volume?: number }> = ({ src, at, volume = 0.5 }) => (
  <Sequence from={Math.max(0, Math.round(at * FPS))} layout="none"><Audio src={staticFile(`sfx/${src}`)} volume={volume} /></Sequence>
);

// ── captions ────────────────────────────────────────────────────────────────────
type Chunk = { a: number; b: number; words: string[]; key: number };
export const makeChunks = (W: Word[], clean: (w: string) => string = (w) => w.replace(/[.,?!:؟،«»]/g, "")): Chunk[] => {
  const out: Chunk[] = [];
  let cur: Word[] = [];
  const flush = () => {
    if (!cur.length) return;
    const words = cur.map((w) => w[2]);
    const key = words.reduce((q, w, i) => (clean(w).length > clean(words[q]).length ? i : q), 0);
    out.push({ a: cur[0][0], b: cur[cur.length - 1][1], words, key });
    cur = [];
  };
  for (const w of W) { cur.push(w); if (/[.,?!:؟،]$/.test(w[2]) || cur.length >= 3 || w[1] - cur[0][0] > 1.1) flush(); }
  flush();
  return out.map((c, i) => ({ ...c, a: Math.max(0, c.a - 0.05), b: i + 1 < out.length ? Math.min(out[i + 1].a - 0.05, c.b + 1.2) : c.b + 0.6 }));
};
/** house captions. en: Oswald 76 uppercase, stroke 11. fa: IRANSansX Black 58, rtl, stroke 9, Persian digits, no diacritics */
export const Captions: React.FC<{ t: number; chunks: Chunk[]; fa?: boolean }> = ({ t, chunks, fa }) => {
  const c = chunks.find((q) => t >= q.a && t < q.b);
  if (!c) return null;
  const pop = interpolate(t - c.a, [0, 0.12], [0.86, 1], { extrapolateRight: "clamp" });
  const fix = (w: string) => fa ? w.replace(/[\u064B-\u0652\u0670]/g, "").replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]) : w;
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 300 }}>
      <div style={{ fontFamily: fa ? FONT_NUM : FONT_EN, fontSize: fa ? 58 : 76, lineHeight: 1.2, textAlign: "center", padding: "0 80px", whiteSpace: "nowrap", transform: `scale(${pop})`,
        textTransform: fa ? undefined : "uppercase", direction: fa ? "rtl" : "ltr", WebkitTextStroke: `${fa ? 9 : 11}px #000`, paintOrder: "stroke fill", textShadow: "0 5px 0 rgba(0,0,0,0.4)" }}>
        {c.words.map((w, i) => <span key={i} style={{ color: i === c.key ? C.yellow : "#ffffff" }}>{fix(w)}{i < c.words.length - 1 ? " " : ""}</span>)}
      </div>
    </AbsoluteFill>
  );
};
