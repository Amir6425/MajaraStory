import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import { FONT_EN } from "../fonts";
import { Hiker } from "../characters/MineCast";
import { INK, fade, k } from "../guillotine/Mechanism";
import { AUDIO_LEN, WORDS } from "./words";

// "What actually happens if you step on a landmine?" — raw English version (no watermark, no ending).
// One world: a field above, a soil cross-section below, a pressure mine buried a few cm down. The camera dives into
// the cutaway and follows the chain step by step: plate → catch → firing pin → detonator → booster → main charge →
// detonation → ejecta → sound. Panels for the movie myth, the treaty and the casualty figures. No gore: the screen
// is swallowed by dust and cuts to black at the moment of the blast.

const FPS = 30;
const wn = (i: number) => WORDS[i][0];
const we = (i: number) => WORDS[i][1];
export const MINE_FRAMES = Math.round((AUDIO_LEN + 0.4) * FPS);
const lin = Easing.linear;

const S = { hook: 0, step: wn(5), case: wn(9), parts: wn(27), foot: wn(56), sink: wn(67), strike: wn(78), movies: wn(82), chain: wn(95), speed: wn(110), blast: wn(124), sound: wn(141), decades: wn(147), treaty: wn(158), civ: wn(175) };
const BLAST = wn(125); // «blasts»
const DARK = wn(138); // «standing» — the dust covers the boot → black

// ── world
const SURF = 820; // ground surface
const MS = 0.25; // the mine is drawn at quarter scale (≈ tuna-can size next to the hiker)
const MX = 540, MY = SURF + 44; // mine centre (top of the plate ≈ 20 px under the surface)

type Cam = { s: number; x: number; y: number };
const CAM_KEYS: [number, number, number, number][] = [
  [0, 1.45, 430, 600], [S.step - 0.01, 1.55, 430, 610],
  [S.step, 4.2, 560, SURF - 90], [S.case - 0.01, 4.4, 560, SURF - 80],
  [S.case, 1.1, 480, 780], [wn(14), 1.15, 490, 790], [wn(17), 2.6, 530, SURF + 20], [wn(24), 4.2, 540, MY + 30],
  [S.parts, 7.6, 540, MY + 4], [wn(31), 8.8, 540, MY],
  [S.foot - 0.01, 8.8, 540, MY], [S.foot, 3.0, 540, SURF - 90], [wn(62), 3.4, 540, SURF - 60],
  [S.sink, 5.5, 540, MY - 30], [wn(73), 8.8, 540, MY],
  [S.movies, 8.8, 540, MY], [S.chain, 8.8, 540, MY], [wn(109), 9.2, 540, MY],
  [S.speed, 9.2, 540, MY], [wn(114), 3.0, 540, MY - 60], [S.blast, 2.4, 540, MY - 80],
  [BLAST, 2.2, 540, SURF - 60], [wn(134), 1.0, 540, 600], [S.sound, 0.95, 540, 600],
  [S.decades, 6.5, 540, MY - 10], [S.treaty, 7.5, 540, MY], [AUDIO_LEN + 1, 7.5, 540, MY],
];
const CUT_KEYS = new Set([S.step, S.case, S.foot, S.decades]);
const camAt = (t: number): Cam => {
  let i = 0;
  while (i < CAM_KEYS.length - 2 && t >= CAM_KEYS[i + 1][0]) i++;
  const [t0, s0, x0, y0] = CAM_KEYS[i], [t1, s1, x1, y1] = CAM_KEYS[i + 1];
  if (CUT_KEYS.has(t1) && t < t1) return { s: s0, x: x0, y: y0 };
  const p = k(t, t0, t1, 0, 1);
  return { s: s0 + (s1 - s0) * p, x: x0 + (x1 - x0) * p, y: y0 + (y1 - y0) * p };
};
const w2s = (c: Cam, x: number, y: number) => [540 + (x - c.x) * c.s, 960 + (y - c.y) * c.s];

// deterministic noise
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// ── callouts (screen space)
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
        <rect x={0} y={-44} width={w} height={84} rx={16} fill="#15110e" stroke={accent} strokeWidth={4} />
        <text x={w / 2} y={16} textAnchor="middle" fontFamily={FONT_EN} fontSize={46} fill="#fff">{text}</text>
      </g>
    </g>
  );
};
const Badge: React.FC<{ x: number; y: number; text: string; a: number; bg?: string; size?: number; rot?: number }> = ({ x, y, text, a, bg = "#c8302a", size = 66, rot = -3 }) => {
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
const Burst: React.FC<{ x: number; y: number; t: number; t0: number; text: string; color?: string; size?: number }> = ({ x, y, t, t0, text, color = "#ffcc33", size = 1 }) => {
  const a = t - t0;
  if (a < 0 || a > 0.8) return null;
  const s = interpolate(a, [0, 0.12, 0.8], [0.3, 1.15, 1]) * size, o = 1 - fade(t, t0 + 0.55, t0 + 0.8);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      {Array.from({ length: 12 }, (_, i) => { const r = (i / 12) * Math.PI * 2; return <path key={i} d={`M ${Math.cos(r) * 80} ${Math.sin(r) * 80} L ${Math.cos(r) * 135} ${Math.sin(r) * 135}`} stroke={color} strokeWidth={11} strokeLinecap="round" />; })}
      <text x={0} y={26} textAnchor="middle" fontFamily={FONT_EN} fontSize={78} fill="#fff" stroke={INK} strokeWidth={11} paintOrder="stroke">{text}</text>
    </g>
  );
};

// ── the boot (side view). Sole bottom-centre at (0,0), toe to the right.
const Boot: React.FC<{ x: number; y: number; s?: number; leg?: number }> = ({ x, y, s = 1, leg = 900 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M -116 -190 H 44 V ${-leg} H -116 Z`} fill="#b89a6a" stroke={INK} strokeWidth={6} />
    {leg > 430 && <path d="M -100 -420 h 60 v 90 h -60 Z" fill="#a08658" stroke={INK} strokeWidth={4} />}
    <path d="M -126 -18 L -118 -150 Q -116 -196 -80 -200 H 40 Q 52 -200 52 -186 L 54 -110 Q 60 -84 110 -72 Q 172 -58 176 -28 L 176 -18 Z" fill="#6a4426" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -126 -18 H 176 V 0 H -126 Z" fill="#2a1e16" stroke={INK} strokeWidth={5} />
    {[-100, -60, -20, 20, 60, 100, 140].map((q) => <path key={q} d={`M ${q} 0 v 10`} stroke="#2a1e16" strokeWidth={14} />)}
    {[-150, -126, -102, -78].map((q, i) => <path key={q} d={`M ${-10 + i * 16} ${q} l 44 10`} stroke="#e8dcc0" strokeWidth={5} strokeLinecap="round" />)}
    <path d="M 60 -96 Q 110 -82 150 -62" stroke="#4a2e18" strokeWidth={5} fill="none" />
  </g>
);

// ── the field above ground (world)
const Field: React.FC<{ t: number; sign: boolean; grass: number }> = ({ t, sign, grass }) => (
  <g>
    <path d={`M -900 ${SURF - 40} C -500 ${SURF - 210} -200 ${SURF - 230} 120 ${SURF - 120} C 360 ${SURF - 40} 520 ${SURF - 200} 860 ${SURF - 190} C 1200 ${SURF - 180} 1500 ${SURF - 90} 2000 ${SURF - 60} V ${SURF + 10} H -900 Z`} fill="#7a8a5a" opacity={0.55} />
    <path d={`M -900 ${SURF - 20} C -400 ${SURF - 120} 200 ${SURF - 90} 600 ${SURF - 60} C 1000 ${SURF - 30} 1500 ${SURF - 110} 2000 ${SURF - 40} V ${SURF + 10} H -900 Z`} fill="#6a7a48" />
    {/* fence with barbed wire */}
    {[-300, -60, 180, 960, 1200].map((x) => <path key={x} d={`M ${x} ${SURF} V ${SURF - 150}`} stroke="#5a4028" strokeWidth={12} strokeLinecap="round" />)}
    {[SURF - 130, SURF - 90].map((y) => <path key={y} d={`M -400 ${y} Q 0 ${y + 14} 300 ${y} M 860 ${y} Q 1100 ${y + 14} 1400 ${y}`} stroke="#3a3a3a" strokeWidth={3} fill="none" />)}
    {sign && <g transform={`translate(800 ${SURF}) rotate(${Math.sin(t * 1.3) * 1.2})`}>
      <path d="M 0 0 V -230" stroke="#4a3420" strokeWidth={14} strokeLinecap="round" />
      <path d="M 0 -380 L 96 -214 H -96 Z" fill="#c8302a" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M 0 -346 L 70 -228 H -70 Z" fill="#f2efe6" />
      <circle cx={0} cy={-286} r={22} fill={INK} /><path d="M -14 -268 h 28 v 14 h -28 Z" fill={INK} />
      <circle cx={-8} cy={-288} r={6} fill="#f2efe6" /><circle cx={8} cy={-288} r={6} fill="#f2efe6" />
      <path d="M -30 -246 L 30 -232 M 30 -246 L -30 -232" stroke={INK} strokeWidth={6} />
      <rect x={-84} y={-206} width={168} height={52} rx={6} fill="#f2efe6" stroke={INK} strokeWidth={5} />
      <text x={0} y={-166} textAnchor="middle" fontFamily={FONT_EN} fontSize={36} fill="#c8302a">MINES!</text>
    </g>}
    {/* grass tufts on the surface */}
    {Array.from({ length: 70 }, (_, i) => {
      const x = -900 + i * 42 + rnd(i) * 20, h = (14 + rnd(i + 9) * 20) * grass;
      return <path key={i} d={`M ${x - 8} ${SURF} L ${x - 4} ${SURF - h} L ${x} ${SURF} L ${x + 5} ${SURF - h * 1.2} L ${x + 9} ${SURF}`} fill="#4e6a2e" stroke="#2e4218" strokeWidth={2} />;
    })}
  </g>
);

// ── soil cross-section (world)
const Soil: React.FC<{ dip: number }> = ({ dip }) => (
  <g>
    <path d={`M -900 ${SURF} H ${MX - 70} Q ${MX} ${SURF + dip * 1.2} ${MX + 70} ${SURF} H 2000 V 2600 H -900 Z`} fill="#7a5534" />
    <path d={`M -900 ${SURF + 70} C -300 ${SURF + 60} 300 ${SURF + 90} 2000 ${SURF + 70} V 2600 H -900 Z`} fill="#6a4a2c" />
    <path d={`M -900 ${SURF + 330} C -200 ${SURF + 300} 600 ${SURF + 360} 2000 ${SURF + 320} V 2600 H -900 Z`} fill="#5a3e26" />
    <path d={`M -900 ${SURF + 700} C 0 ${SURF + 670} 700 ${SURF + 720} 2000 ${SURF + 690} V 2600 H -900 Z`} fill="#4a3220" />
    {Array.from({ length: 120 }, (_, i) => {
      const x = -900 + rnd(i * 3) * 2900, y = SURF + 30 + rnd(i * 7) * 1700, r = 4 + rnd(i * 5) * 12;
      if (Math.abs(x - MX) < 80 && Math.abs(y - MY) < 50) return null;
      return <ellipse key={i} cx={x} cy={y} rx={r * 1.4} ry={r} fill={["#8a7a6a", "#5a4a3a", "#9a8a72"][i % 3]} stroke={INK} strokeWidth={2} opacity={0.8} />;
    })}
    {/* the cut face of the cross-section */}
    <path d={`M -900 ${SURF} H ${MX - 70} Q ${MX} ${SURF + dip * 1.2} ${MX + 70} ${SURF} H 2000`} stroke="#3a5a1e" strokeWidth={10} fill="none" />
  </g>
);

// ── the pressure mine, local coords (case x -200..200, y -70..90), with a cutaway
type MineP = { cut: number; sink: number; catchOpen: number; pinDrop: number; gDet: number; gBoost: number; gMain: number; hi: string; t: number; rust: number };
const Hi: React.FC<{ on: boolean; t: number; children: React.ReactNode }> = ({ on, t, children }) => on
  ? <g style={{ filter: `drop-shadow(0 0 ${8 + 6 * Math.sin(t * 9)}px #ffdd44) drop-shadow(0 0 4px #ffdd44)` }}>{children}</g>
  : <>{children}</>;
const Mine: React.FC<MineP> = ({ cut, sink, catchOpen, pinDrop, gDet, gBoost, gMain, hi, t, rust }) => {
  const py = -28 + 22 * pinDrop; // firing-pin flange: cocked −28, fired −6 (tip reaches the detonator top at 34)
  const cap = -62 + sink;
  const coils = 7;
  const spring = Array.from({ length: coils * 2 + 1 }, (_, i) => `${i === 0 ? "M" : "L"} ${i === 0 || i === coils * 2 ? 0 : i % 2 ? -20 : 20} ${cap + ((py - 6 - cap) * i) / (coils * 2)}`).join(" ");
  const arm = (sgn: number) => <g transform={`rotate(${sgn * catchOpen * 55} ${sgn * 36} -16)`}><path d={`M ${sgn * 36} -16 L ${sgn * 14} ${-24}`} stroke="#3a3a3a" strokeWidth={9} strokeLinecap="round" /><circle cx={sgn * 36} cy={-16} r={6} fill="#777" stroke={INK} strokeWidth={2} /></g>;
  const body = "#5d6b3a", dark = "#3c4626";
  return (
    <g>
      {/* outer case */}
      <path d="M -200 -70 H 200 V 70 Q 200 90 180 90 H -180 Q -200 90 -200 70 Z" fill={body} stroke={INK} strokeWidth={7} />
      {/* interior (cutaway) */}
      <g opacity={cut}>
        <path d="M -186 -60 H 186 V 70 Q 186 78 178 78 H -178 Q -186 78 -186 70 Z" fill="#2a2a24" />
        <Hi on={hi === "main"} t={t}><path d="M -180 36 H 180 V 70 Q 180 76 174 76 H -174 Q -180 76 -180 70 Z" fill={gMain > 0 ? `rgb(${216 + 39 * gMain},${192 + 40 * gMain},${112 + 100 * gMain})` : "#d8c070"} stroke={INK} strokeWidth={3} /></Hi>
        {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={-160 + i * 25} cy={56 + (i % 2) * 8} r={2.5} fill="#a89040" />)}
        <Hi on={hi === "booster"} t={t}><rect x={-44} y={52} width={88} height={22} rx={4} fill={gBoost > 0 ? "#ffd070" : "#e0802a"} stroke={INK} strokeWidth={3} /></Hi>
        <Hi on={hi === "det"} t={t}><rect x={-12} y={32} width={24} height={22} rx={3} fill={gDet > 0 ? "#ffe08a" : "#c8302a"} stroke={INK} strokeWidth={3} /></Hi>
        {/* shelf and catch */}
        <path d="M -186 -6 H -48 M 48 -6 H 186" stroke="#6a6a5a" strokeWidth={6} />
        {arm(-1)}{arm(1)}
        <Hi on={hi === "spring"} t={t}><path d={spring} stroke="#c8ccd2" strokeWidth={5} fill="none" strokeLinejoin="round" /></Hi>
        <Hi on={hi === "pin"} t={t}>
          <rect x={-22} y={py - 6} width={44} height={8} rx={2} fill="#9aa0a8" stroke={INK} strokeWidth={2.5} />
          <path d={`M -5 ${py} H 5 V ${py + 34} L 0 ${py + 40} L -5 ${py + 34} Z`} fill="#b8bec6" stroke={INK} strokeWidth={2.5} />
        </Hi>
        {/* cap under the plate */}
        <rect x={-30} y={cap - 4} width={60} height={8} rx={2} fill="#555" stroke={INK} strokeWidth={2} />
        {/* hatch along the cut edge */}
        <path d="M -200 -70 H 200 V 70 Q 200 90 180 90 H -180 Q -200 90 -200 70 Z M -186 -60 H 186 V 70 Q 186 78 178 78 H -178 Q -186 78 -186 70 Z" fill="none" stroke="#a8b878" strokeWidth={2} strokeDasharray="10 8" />
      </g>
      {/* solid case details when not cut */}
      <g opacity={1 - cut}>
        {[-150, -100, 100, 150].map((x) => <path key={x} d={`M ${x} -60 V 80`} stroke={dark} strokeWidth={5} />)}
        <text x={0} y={40} textAnchor="middle" fontFamily={FONT_EN} fontSize={30} fill={dark}>AP</text>
      </g>
      {/* pressure plate on top */}
      <Hi on={hi === "plate"} t={t}><g transform={`translate(0 ${sink})`}>
        <path d="M -130 -70 Q -130 -92 0 -96 Q 130 -92 130 -70 Z" fill="#6e7c46" stroke={INK} strokeWidth={6} />
        <path d="M -90 -78 Q 0 -88 90 -78 M -50 -84 Q 0 -90 50 -84" stroke={dark} strokeWidth={3} fill="none" />
        <path d="M -30 -66 V -70 M 30 -66 V -70" stroke="#555" strokeWidth={6} />
      </g></Hi>
      <path d="M -200 -70 H 200" stroke={INK} strokeWidth={7} />
      {/* rust and moss for the decades scene */}
      {rust > 0 && <g opacity={rust}>
        {Array.from({ length: 22 }, (_, i) => <ellipse key={i} cx={-185 + rnd(i) * 370} cy={-80 + rnd(i + 40) * 160} rx={10 + rnd(i + 3) * 24} ry={6 + rnd(i + 5) * 12} fill={i % 3 ? "#8a4a1e" : "#6a7a2a"} opacity={0.75} />)}
      </g>}
      {/* glow of the chain */}
      {gDet > 0 && <circle cx={0} cy={44} r={30 + 30 * gDet} fill="url(#mglow)" opacity={gDet} />}
      {gBoost > 0 && <ellipse cx={0} cy={62} rx={60 + 80 * gBoost} ry={30 + 40 * gBoost} fill="url(#mglow)" opacity={gBoost} />}
      {gMain > 0 && <ellipse cx={0} cy={50} rx={200 + 220 * gMain} ry={80 + 160 * gMain} fill="url(#mglow)" opacity={gMain} />}
    </g>
  );
};

// ── ejecta (world): soil, stones and casing pieces thrown straight up, in slow motion
const Ejecta: React.FC<{ t: number }> = ({ t }) => {
  const dt = (t - BLAST) * 0.55;
  if (dt < 0) return null;
  return (
    <g>
      {Array.from({ length: 70 }, (_, i) => {
        const ang = (-90 + (rnd(i) - 0.5) * 46) * (Math.PI / 180), v = 700 + rnd(i + 11) * 1500;
        const x = MX + (rnd(i + 23) - 0.5) * 80 + Math.cos(ang) * v * dt, y = MY - 15 + Math.sin(ang) * v * dt + 300 * dt * dt;
        const kind = i % 7 === 0 ? 2 : i % 3 === 0 ? 1 : 0, r = (kind === 0 ? 14 + rnd(i + 3) * 22 : kind === 1 ? 10 + rnd(i + 5) * 14 : 12) * 0.5;
        const rot = dt * 400 * (rnd(i + 7) - 0.5);
        return <g key={i} transform={`translate(${x} ${y}) rotate(${rot}) scale(${kind === 2 ? 0.5 : 1})`}>
          {kind === 0 && <path d={`M ${-r} 0 L ${-r * 0.3} ${-r * 0.8} L ${r} ${-r * 0.3} L ${r * 0.6} ${r * 0.7} L ${-r * 0.5} ${r * 0.6} Z`} fill="#7a5534" stroke={INK} strokeWidth={3} />}
          {kind === 1 && <ellipse rx={r * 1.2} ry={r} fill="#9a8a72" stroke={INK} strokeWidth={3} />}
          {kind === 2 && <path d="M -16 -6 L 14 -10 L 18 4 L -10 10 Z" fill="#5d6b3a" stroke={INK} strokeWidth={3} />}
        </g>;
      })}
    </g>
  );
};

// ── panels (screen space)
const Panel: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    <rect width={1080} height={1920} fill="#1c1714" />
    {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 50) * 1920} r={2 + rnd(i + 9) * 3} fill="#fff" opacity={0.05} />)}
    {children}
  </svg>
);
const Mark: React.FC<{ x: number; y: number; ok: boolean; a: number }> = ({ x, y, ok, a }) => a <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${interpolate(a, [0, 0.6, 1], [0.3, 1.2, 1])})`}>
    <circle r={46} fill={ok ? "#3a9a4a" : "#c8302a"} stroke="#fff" strokeWidth={6} />
    <path d={ok ? "M -20 2 L -6 18 L 22 -16" : "M -16 -16 L 16 16 M 16 -16 L -16 16"} stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none" />
  </g>
);

const Movies: React.FC<{ t: number }> = ({ t }) => {
  const a1 = fade(t, S.movies, S.movies + 0.35), a2 = fade(t, wn(86), wn(86) + 0.35);
  const lift = k(t, wn(85), wn(85) + 0.5, 0, 1);
  return (
    <Panel>
      <g opacity={a1} transform={`translate(0 ${(1 - a1) * 40})`}>
        <rect x={90} y={230} width={900} height={560} rx={28} fill="#2a2420" stroke="#c8302a" strokeWidth={6} />
        {/* film strip */}
        <rect x={90} y={230} width={900} height={56} rx={10} fill="#111" />
        {Array.from({ length: 16 }, (_, i) => <rect key={i} x={112 + i * 56} y={246} width={30} height={24} rx={4} fill="#2a2420" />)}
        <text x={540} y={360} textAnchor="middle" fontFamily={FONT_EN} fontSize={60} fill="#fff">MOVIES</text>
        <text x={540} y={430} textAnchor="middle" fontFamily={FONT_EN} fontSize={42} fill="#ffcc33">*CLICK*  →  STEP OFF  →  BOOM</text>
        <Boot x={430} y={720 - lift * 60} s={0.42} leg={420} />
        <path d="M 600 720 Q 640 660 690 720 Z" fill="#5d6b3a" stroke={INK} strokeWidth={4} />
        <path d={`M 320 720 H 760`} stroke="#7a5534" strokeWidth={10} />
        <Mark x={900} y={340} ok={false} a={fade(t, wn(85), wn(85) + 0.3)} />
      </g>
      <g opacity={a2} transform={`translate(0 ${(1 - a2) * 40})`}>
        <rect x={90} y={850} width={900} height={560} rx={28} fill="#2a2420" stroke="#3a9a4a" strokeWidth={6} />
        <text x={540} y={960} textAnchor="middle" fontFamily={FONT_EN} fontSize={60} fill="#fff">REALITY</text>
        <text x={540} y={1030} textAnchor="middle" fontFamily={FONT_EN} fontSize={42} fill="#ffcc33">PRESSURE = INSTANT FIRE</text>
        <Boot x={480} y={1330} s={0.42} leg={420} />
        <path d={`M 320 1330 H 760`} stroke="#7a5534" strokeWidth={10} />
        {t > wn(89) && <g opacity={1 - fade(t, wn(89) + 0.4, wn(89) + 0.8)}><circle cx={520} cy={1320} r={40 + (t - wn(89)) * 300} fill="#ffdd66" opacity={0.7} /></g>}
        <Mark x={900} y={960} ok a={fade(t, wn(88), wn(88) + 0.3)} />
      </g>
    </Panel>
  );
};

const Treaty: React.FC<{ t: number }> = ({ t }) => {
  const a = fade(t, S.treaty, S.treaty + 0.4);
  const n = Math.round(k(t, wn(162), we(168), 0, 122, lin));
  const sig = k(t, wn(169), we(171), 0, 1, lin);
  return (
    <Panel>
      <g opacity={a} transform={`translate(540 860) rotate(${-2 + a * 1}) translate(-540 -860)`}>
        <rect x={150} y={240} width={780} height={1060} rx={10} fill="#efe4c8" stroke={INK} strokeWidth={6} />
        <text x={540} y={340} textAnchor="middle" fontFamily={FONT_EN} fontSize={44} fill="#3a2a1a">MINE BAN TREATY</text>
        <text x={540} y={470} textAnchor="middle" fontFamily={FONT_EN} fontSize={110} fill="#c8302a" opacity={fade(t, wn(161), wn(161) + 0.3)}>OTTAWA 1997</text>
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M 220 ${540 + i * 34} H ${860 - (i % 3) * 60}`} stroke="#a89878" strokeWidth={6} />)}
        <text x={540} y={860} textAnchor="middle" fontFamily={FONT_EN} fontSize={150} fill="#1c1714" opacity={fade(t, wn(162), wn(162) + 0.2)}>{n}</text>
        <text x={540} y={940} textAnchor="middle" fontFamily={FONT_EN} fontSize={54} fill="#3a2a1a" opacity={fade(t, wn(162), wn(162) + 0.2)}>COUNTRIES</text>
        {Array.from({ length: 8 }, (_, i) => {
          const x = 230 + (i % 4) * 170, y = 1060 + Math.floor(i / 4) * 110, p = Math.max(0, Math.min(1, sig * 8 - i));
          return <path key={i} d={`M ${x} ${y} c 20 -40 30 30 50 -10 s 30 -30 40 10 s 30 20 50 -20`} stroke="#1a2a6a" strokeWidth={5} fill="none" strokeDasharray={`${p * 260} 260`} />;
        })}
        <Badge x={760} y={560} text="BANNED" a={fade(t, wn(173), wn(173) + 0.35)} rot={-12} size={70} />
      </g>
    </Panel>
  );
};

const Person: React.FC<{ x: number; y: number; c: string; s: number }> = ({ x, y, c, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={-58} r={18} fill={c} />
    <path d="M -26 -32 Q 0 -44 26 -32 L 22 20 H -22 Z" fill={c} />
  </g>
);
const Civilians: React.FC<{ t: number }> = ({ t }) => {
  const a = fade(t, S.civ, S.civ + 0.3);
  const civ = fade(t, wn(187), wn(187) + 0.5);
  return (
    <Panel>
      <g opacity={a}>
        <text x={540} y={300} textAnchor="middle" fontFamily={FONT_EN} fontSize={64} fill="#fff">EVERY YEAR</text>
        {Array.from({ length: 48 }, (_, i) => {
          const col = i % 8, row = Math.floor(i / 8), p = fade(t, wn(179) + i * 0.02, wn(179) + i * 0.02 + 0.25);
          const isCiv = i < 40;
          return <Person key={i} x={170 + col * 106} y={480 + row * 150} s={p} c={isCiv && civ > 0 ? `rgb(${120 + 135 * civ},${120 + 84 * civ},${120 - 69 * civ})` : "#7a7a7a"} />;
        })}
        <Badge x={540} y={1430} text="MOST: CIVILIANS" a={civ} bg="#c8302a" size={64} />
      </g>
    </Panel>
  );
};

// ── captions (English house style)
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

export const MineVideo: React.FC<{ withAudio: boolean }> = ({ withAudio }) => {
  const t = useCurrentFrame() / FPS;
  const panel = (t >= S.movies && t < S.chain) || t >= S.treaty;
  const black = t >= DARK && t < S.decades;
  const cam = camAt(t);

  // mine state
  const sink = t >= S.sink && t < S.decades ? k(t, wn(68), we(72), 0, 10) : 0;
  const catchOpen = t >= S.sink && t < S.decades ? k(t, wn(75), we(77), 0, 1) : 0;
  const pinDrop = t >= S.strike && t < S.decades ? k(t, wn(79), wn(79) + 0.1, 0, 1, lin) : 0;
  const gDet = t >= S.strike && t < S.decades ? fade(t, wn(79) + 0.1, wn(79) + 0.35) * (t >= S.chain ? 1 : 0.8) : 0;
  const gBoost = t >= S.chain && t < S.decades ? fade(t, wn(104), wn(104) + 0.35) : 0;
  const gMain = t >= S.chain && t < S.decades ? fade(t, wn(108), wn(108) + 0.5) : 0;
  const cut = t < S.parts ? 0 : t < S.decades ? fade(t, wn(27), wn(28)) : 0;
  const hi = t >= wn(31) && t < wn(33) ? "plate" : t >= wn(36) && t < wn(39) ? "spring" : t >= wn(39) && t < wn(42) ? "pin" : t >= wn(48) && t < wn(49) + 0.1 ? "det" : t >= wn(51) && t < wn(52) + 0.1 ? "booster" : t >= wn(54) && t < S.foot ? "main" : "";
  const mineVis = t < S.case ? 0 : t >= BLAST && t < S.decades ? 0 : t >= S.decades ? 1 : fade(t, wn(14), wn(15) + 0.2);
  const rust = t >= S.decades ? k(t, wn(149), we(157), 0.15, 0.9) : 0;
  const grass = t >= S.decades ? k(t, wn(149), we(157), 1, 2.6) : 1;

  // the boot
  let bootY = -1;
  if (t >= S.step && t < S.case) bootY = k(t, S.step, S.case, SURF - 150, SURF - 30, Easing.out(Easing.quad));
  if (t >= S.foot && t < S.movies) bootY = k(t, wn(56), we(59), SURF - 260, SURF, Easing.in(Easing.quad)) + sink * 0.25;
  if (t >= S.chain && t < DARK) bootY = SURF + 2.5;
  const dip = bootY >= SURF ? Math.min(3, bootY - SURF + 1) : 0;
  const shake = t >= BLAST && t < BLAST + 0.8 ? Math.sin((t - BLAST) * 80) * 18 * (1 - (t - BLAST) / 0.8) : 0;
  const hikerVis = t < S.step || (t >= S.case && t < S.parts);

  // blast dust & crater
  const dust = t >= BLAST && t < S.decades ? k(t, BLAST, DARK, 0, 1, lin) : 0;
  const flash = t >= BLAST && t < BLAST + 0.5 ? 1 - (t - BLAST) / 0.5 : 0;
  const wave = t >= S.speed && t < S.blast ? t - wn(111) : -1;

  const sp = (x: number, y: number) => w2s(cam, x, y);
  const [mx, my] = sp(MX, MY);
  const ls = cam.s * MS; // local→screen for the mine
  const L = (lx: number, ly: number) => [mx + lx * ls, my + ly * ls];
  const timer = t >= S.chain && t < S.speed ? k(t, S.chain, we(109), 0, 0.0009, lin) : -1;

  return (
    <AbsoluteFill style={{ background: "linear-gradient(#5a6a86 0%, #c89a74 46%, #e6b98a 62%)" }}>
      {withAudio && <Audio src={staticFile("vo-mine/narration.mp3")} />}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <radialGradient id="mglow"><stop offset="0" stopColor="#fff6c0" stopOpacity={1} /><stop offset="0.4" stopColor="#ffb840" stopOpacity={0.8} /><stop offset="1" stopColor="#ff6a20" stopOpacity={0} /></radialGradient>
          <radialGradient id="dust"><stop offset="0" stopColor="#8a6a4a" /><stop offset="0.7" stopColor="#6a4e34" /><stop offset="1" stopColor="#6a4e34" stopOpacity={0} /></radialGradient>
          <radialGradient id="vig"><stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#6a0000" stopOpacity={0.75} /></radialGradient>
        </defs>
        <g transform={`translate(${540 + shake} 960) scale(${cam.s}) translate(${-cam.x} ${-cam.y})`}>
          <circle cx={880} cy={380} r={70} fill="#f6d8a0" opacity={0.6} />
          <Field t={t} sign={true} grass={grass} />
          <Soil dip={dip} />
          {/* depth measure in the case scene */}
          {t >= S.case && t < S.parts && <g opacity={fade(t, wn(11), wn(11) + 0.3)}>
            <path d={`M ${MX + 64} ${SURF + 1} V ${MY - 24}`} stroke="#fff" strokeWidth={1.6} />
            <path d={`M ${MX + 59} ${SURF + 1} H ${MX + 69} M ${MX + 59} ${MY - 24} H ${MX + 69}`} stroke="#fff" strokeWidth={1.6} />
          </g>}
          {/* crater after the blast */}
          {t >= BLAST && t < S.decades && <ellipse cx={MX} cy={MY - 14} rx={20 + 90 * fade(t, BLAST, BLAST + 0.3)} ry={10 + 45 * fade(t, BLAST, BLAST + 0.3)} fill="#3a2616" />}
          {mineVis > 0 && <g transform={`translate(${MX} ${MY}) scale(${MS})`} opacity={mineVis}>
            <Mine cut={cut} sink={sink} catchOpen={catchOpen} pinDrop={pinDrop} gDet={gDet} gBoost={gBoost} gMain={gMain} hi={hi} t={t} rust={rust} />
          </g>}
          {/* shock wave rings */}
          {wave >= 0 && [0, 0.25, 0.5].map((d) => { const r = (wave - d) * 260; return r > 0 && r < 600 ? <circle key={d} cx={MX} cy={MY} r={r} fill="none" stroke="#fff6c0" strokeWidth={5 - r / 140} opacity={1 - r / 600} /> : null; })}
          {bootY > 0 && <Boot x={MX - 8} y={bootY} s={0.42} />}
          {/* pressure arrows */}
          {t >= wn(60) && t < S.strike && <g opacity={fade(t, wn(60), wn(60) + 0.3) * (1 - fade(t, wn(77), wn(78)))}>
            <g transform={`translate(${MX - 20} ${SURF - 30}) scale(0.3)`}>{[-120, 0, 120].map((dx, i) => <path key={dx} d={`M ${dx} ${-200 + ((t * 120 + i * 30) % 60)} v 90 l -22 -26 m 22 26 l 22 -26`} stroke="#ffcc33" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}</g>
          </g>}
          {hikerVis && <g transform={`translate(${300 - 130} ${SURF - 498})`}>
            <Hiker height={520} mood={t > wn(7) ? "scared" : "neutral"} look={t > wn(4) ? 0.6 : 0} blink={(t % 3.1) < 0.12 ? 1 : 0} />
          </g>}
          <Ejecta t={t} />
          {dust > 0 && <ellipse cx={MX} cy={SURF - 60 - 400 * dust} rx={60 + 800 * dust} ry={80 + 800 * dust} fill="url(#dust)" />}
        </g>

        {/* screen-space labels */}
        {t >= S.case && t < S.parts && (() => {
          const [ax, ay] = sp(MX + 69, (SURF + MY - 24) / 2);
          const [cx, cy] = sp(MX + 38, MY + 10);
          return <g>
            <Badge x={Math.min(950, ax + 110)} y={ay} text="≈ 3 CM" a={fade(t, wn(11), wn(11) + 0.35)} bg="#15110e" size={50} rot={0} />
            <Tag sx={cx} sy={cy} lx={760} ly={1330} text="PLASTIC CASE" a={fade(t, wn(17), wn(17) + 0.4)} />
            {t >= wn(24) && <g opacity={fade(t, wn(24), wn(24) + 0.3)} transform={`translate(250 1330) scale(${fade(t, wn(24), wn(24) + 0.3)})`}>
              <ellipse cx={0} cy={44} rx={110} ry={30} fill="#9aa0a8" stroke={INK} strokeWidth={5} />
              <rect x={-110} y={-30} width={220} height={74} fill="#c8302a" stroke={INK} strokeWidth={5} />
              <ellipse cx={0} cy={-30} rx={110} ry={30} fill="#b8bec6" stroke={INK} strokeWidth={5} />
              <text x={0} y={26} textAnchor="middle" fontFamily={FONT_EN} fontSize={40} fill="#fff">TUNA</text>
              <text x={0} y={-80} textAnchor="middle" fontFamily={FONT_EN} fontSize={40} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">SAME SIZE</text>
            </g>}
          </g>;
        })()}
        {t >= S.parts && t < S.foot && (() => {
          const st = (w: number) => fade(t, wn(w), wn(w) + 0.4);
          const [p1x, p1y] = L(0, -92), [p2x, p2y] = L(-16, -44), [p3x, p3y] = L(4, -12), [p4x, p4y] = L(-8, 44), [p5x, p5y] = L(30, 64), [p6x, p6y] = L(0, 72);
          return <g>
            <Tag sx={p1x} sy={p1y} lx={540} ly={540} text="PRESSURE PLATE" a={st(31)} />
            <Tag sx={p2x} sy={p2y} lx={260} ly={680} text="SPRING" a={st(36)} />
            <Tag sx={p3x} sy={p3y} lx={830} ly={680} text="FIRING PIN" a={st(39)} />
            <Tag sx={p4x} sy={p4y} lx={250} ly={1270} text="DETONATOR" a={st(48)} accent="#ff6a4a" />
            <Tag sx={p5x} sy={p5y} lx={830} ly={1270} text="BOOSTER" a={st(51)} accent="#ff9a3a" />
            <Tag sx={p6x} sy={p6y} lx={540} ly={1420} text="MAIN CHARGE" a={st(54)} />
          </g>;
        })()}
        {t >= S.foot && t < S.movies && (() => {
          const [bx, by] = sp(MX + 70, SURF - 120);
          const [px, py] = L(0, -88);
          const [cx, cy] = L(36, -16);
          return <g>
            <Badge x={800 + 0 * bx * by} y={640} text="≈ 10 KG" a={fade(t, wn(61), wn(61) + 0.35)} size={70} />
            {t >= S.sink && <Badge x={830} y={1290} text="− 5 MM" a={fade(t, wn(71), wn(71) + 0.35)} bg="#15110e" size={56} rot={2} />}
            <Burst x={cx} y={cy - 40} t={t} t0={wn(77)} text="SNAP!" />
            <Burst x={px + 0} y={py + 300} t={t} t0={wn(79) + 0.1} text="FLASH!" color="#ff8a3a" />
          </g>;
        })()}
        {t >= S.chain && t < S.speed && <g>
          <rect x={300} y={300} width={480} height={150} rx={24} fill="#15110e" stroke="#ffcc33" strokeWidth={5} />
          <text x={540} y={404} textAnchor="middle" fontFamily={FONT_EN} fontSize={84} fill="#fff">{timer.toFixed(4)} s</text>
          <text x={540} y={500} textAnchor="middle" fontFamily={FONT_EN} fontSize={40} fill="#ffcc33" stroke={INK} strokeWidth={8} paintOrder="stroke">SLOW MOTION ×10,000</text>
          {(() => { const [a, b] = L(0, 62); return <Tag sx={a} sy={b} lx={800} ly={1290} text="BOOSTER" a={fade(t, wn(104), wn(104) + 0.3)} accent="#ff9a3a" />; })()}
          {(() => { const [a, b] = L(-140, 58); return <Tag sx={a} sy={b} lx={300} ly={1420} text="MAIN CHARGE" a={fade(t, wn(108), wn(108) + 0.3)} />; })()}
        </g>}
        {t >= S.speed && t < S.blast && <g opacity={fade(t, wn(112), wn(112) + 0.3)}>
          <rect x={70} y={220} width={940} height={330} rx={26} fill="#15110e" stroke="#fff" strokeWidth={4} opacity={0.94} />
          <text x={110} y={300} fontFamily={FONT_EN} fontSize={44} fill="#fff">EXPLOSIVE  7 KM/S</text>
          <rect x={110} y={320} width={840 * k(t, wn(115), we(116), 0, 1)} height={46} rx={10} fill="#ff6a20" />
          <text x={110} y={440} fontFamily={FONT_EN} fontSize={44} fill="#fff" opacity={fade(t, wn(119), wn(119) + 0.3)}>SOUND  0.34 KM/S</text>
          <rect x={110} y={460} width={41 * k(t, wn(121), we(123), 0, 1)} height={46} rx={10} fill="#5aa0ff" />
          <Badge x={820} y={455} text="×20" a={fade(t, wn(120), wn(120) + 0.35)} size={70} />
        </g>}
        {t >= S.blast && t < DARK && (() => {
          const dtb = (t - BLAST) * 0.55;
          const [sx, sy] = sp(MX - 0.2 * 1100 * dtb, MY - 15 - 1100 * dtb);
          const [tx, ty] = sp(MX + 0.25 * 1500 * dtb, MY - 15 - 1500 * dtb);
          const [ux, uy] = sp(MX + 0.05 * 1800 * dtb, MY - 15 - 1800 * dtb);
          return <g>
            <Tag sx={sx} sy={sy} lx={240} ly={430} text="SOIL" a={fade(t, wn(126), wn(126) + 0.3)} />
            <Tag sx={tx} sy={ty} lx={840} ly={430} text="STONES" a={fade(t, wn(127), wn(127) + 0.3)} />
            <Tag sx={ux} sy={uy} lx={540} ly={300} text="CASING SHARDS" a={fade(t, wn(129), wn(129) + 0.3)} accent="#9ac060" />
            {t >= wn(133) && <g opacity={fade(t, wn(133), wn(133) + 0.2)}>
              <path d="M 960 1250 V 700 l -40 50 m 40 -50 l 40 50" stroke="#ffcc33" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </g>}
          </g>;
        })()}
        {t >= S.decades && t < S.treaty && (() => {
          const yrs = Math.round(k(t, wn(149), we(157), 0, 50, lin) / 10) * 10;
          const [ax, ay] = L(0, -90);
          return <g>
            <Badge x={540} y={420} text={`+${yrs} YEARS`} a={fade(t, wn(149), wn(149) + 0.3)} bg="#15110e" size={80} rot={0} />
            <Tag sx={ax} sy={ay} lx={540} ly={620} text="STILL LIVE" a={fade(t, wn(155), wn(155) + 0.3)} accent="#ff4a3a" />
          </g>;
        })()}
        {flash > 0 && <rect width={1080} height={1920} fill="#fff8e0" opacity={flash} />}
        {t < S.case && <rect width={1080} height={1920} fill="url(#vig)" opacity={0.9} />}
      </svg>

      {black && <AbsoluteFill style={{ background: "#000" }}>
        {t >= wn(144) && (() => {
          const a = t - wn(144);
          const s = interpolate(a, [0, 0.15, 1], [0.4, 1.15, 1], { extrapolateRight: "clamp" });
          const jit = a < 0.6 ? Math.sin(a * 90) * 10 * (1 - a / 0.6) : 0;
          return <svg width={1080} height={1920} viewBox="0 0 1080 1920">
            {[0, 0.2, 0.4].map((d) => { const r = (a - d) * 900; return r > 0 ? <circle key={d} cx={540} cy={880} r={r} fill="none" stroke="#fff" strokeWidth={8} opacity={Math.max(0, 1 - r / 900)} /> : null; })}
            <g transform={`translate(${540 + jit} 880) scale(${s})`}>
              <text x={0} y={70} textAnchor="middle" fontFamily={FONT_EN} fontSize={220} fill="#ffcc33" stroke="#fff" strokeWidth={6} paintOrder="stroke">BOOM</text>
            </g>
          </svg>;
        })()}
      </AbsoluteFill>}
      {panel && (t < S.chain ? <Movies t={t} /> : t < S.civ ? <Treaty t={t} /> : <Civilians t={t} />)}
      <Captions t={t} />
    </AbsoluteFill>
  );
};
