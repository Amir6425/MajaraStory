import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { AminHafiz, Eli, Guest, Kid, Nadia, SyrOfficer, SyrSoldier } from "../characters/CohenCast";
import { At, Badge, Clouds, NameCard, Sky, Skyline, Stage, Stamp, Stars, Sun, Moon, Vignette, YearCard, Bubble } from "../v17/Video";
import { UmayyadMosque } from "../v08/props";
import {
  ArFlag, Bill, Building, Bunker, BunkerTop, Burst, Citadel, DFTruck, EgyptCard, Euca, EucaTop, FileFolder, HangLamp, IdCard, IlFlag, INK, Jet,
  LevantMap, Ministry, MorseKey, Palm, Pill, Radio, Reticle, Sail, SovFlag, Suitcase, SyFlag, T, Tank60, TopTitle, TypewriterBig, W, H, WallClock,
  Watch, WorldMap, fa,
} from "./props";

// Video 23 — Eli Cohen. Rebuilt shot for shot from the Instagram cut (uploads were watermarked), so the YouTube version can
// carry the Raze.Dastan mark. Narration = the original voice track (public/vo23/narration.mp3, 0–96.97 s, before the outro).
// Years are Gregorian (not an Iranian subject). Scene cuts and caption times were measured on the original.
const FPS = 30;
export const V23_LEN = 96.967;
export const V23_FRAMES = Math.round(V23_LEN * FPS);
const CUTS = [0, 4.733, 8.4, 12.767, 14.6, 16.333, 19.033, 23.7, 29.033, 32.967, 38.033, 40.8, 43.1, 46.267, 48.133, 52.133, 57.333, 63.1, 66.433, 67.833, 71.867, 76.7, 78.2, 79.6, 81.0, 81.967, 86.267, 89.367, 91.967, V23_LEN];
const SceneStart = React.createContext(0);
const useT = () => React.useContext(SceneStart) + useCurrentFrame() / FPS;
const ease = Easing.bezier(0.45, 0, 0.25, 1);
const cl = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (t: number, a: number, b: number, v0: number, v1: number) => interpolate(t, [a, Math.max(b, a + 0.01)], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
const lin = (t: number, a: number, b: number, v0: number, v1: number) => interpolate(t, [a, Math.max(b, a + 0.01)], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
const pop = (t: number, a: number, d = 0.35) => interpolate(t, [a, a + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.back(1.8)) });
const fade = (t: number, a: number, b = a + 0.4) => lin(t, a, b, 0, 1);
const blinkAt = (t: number, seed = 0) => { const k = (t * 30 + seed * 37) % 110; return k < 5 ? 1 - Math.abs(k - 2.5) / 2.5 : 0; };
const bob = (t: number, seed = 0, a = 4) => Math.sin(t * 2.2 + seed) * a;
// a slow push-in for every scene (as in the original)
const Push: React.FC<{ t: number; a: number; b: number; z0?: number; z1?: number; cx?: number; cy?: number; children: React.ReactNode }> = ({ t, a, b, z0 = 1, z1 = 1.06, cx = 540, cy = 1000, children }) => {
  const z = lin(t, a, b, z0, z1);
  return <g transform={`translate(${cx} ${cy}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>;
};
const Grad: React.FC<{ id: string; stops: [number, string][]; x2?: number; y2?: number }> = ({ id, stops, x2 = 0, y2 = 1 }) => (
  <defs><linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>{stops.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}</linearGradient></defs>
);
const BG: React.FC<{ id: string; stops: [number, string][] }> = ({ id, stops }) => <g><Grad id={id} stops={stops} /><rect x={-200} y={-200} width={W + 400} height={H + 400} fill={`url(#${id})`} /></g>;
const Spot: React.FC<{ x?: number; y?: number; r?: number; o?: number; c?: string }> = ({ x = 540, y = 1100, r = 620, o = 0.25, c = "#fff4d0" }) => {
  const id = `spot${x}${y}${r}`;
  return <g><defs><radialGradient id={id} cx={x} cy={y} r={r} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs><rect width={W} height={H} fill={`url(#${id})`} /></g>;
};
const Curtain: React.FC<{ x: number; w: number; c: string; flip?: boolean }> = ({ x, w, c, flip }) => (
  <g transform={flip ? `translate(${2 * x + w} 0) scale(-1 1)` : undefined}>
    <path d={`M ${x} 0 H ${x + w} Q ${x + w * 0.7} 700 ${x + w * 0.9} 1300 L ${x} 1300 Z`} fill={c} stroke={INK} strokeWidth={4} />
    {Array.from({ length: 4 }, (_, i) => <path key={i} d={`M ${x + 20 + i * w * 0.22} 0 Q ${x + 10 + i * w * 0.2} 700 ${x + 20 + i * w * 0.2} 1300`} stroke="#000" strokeWidth={4} opacity={0.18} fill="none" />)}
    <rect x={x} y={-10} width={w} height={40} fill="#d4af37" stroke={INK} strokeWidth={3} />
  </g>
);
const Chandelier: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g transform={`rotate(${Math.sin(t * 1.3 + x) * 1.2} ${x} 0)`}>
    <circle cx={x} cy={y} r={150} fill="#fff2c0" opacity={0.1} />
    <path d={`M ${x} 0 V ${y - 30}`} stroke="#8a7a4a" strokeWidth={4} />
    <path d={`M ${x - 90} ${y} Q ${x} ${y + 60} ${x + 90} ${y}`} stroke="#d4af37" strokeWidth={7} fill="none" />
    {[-80, -40, 0, 40, 80].map((d) => <g key={d}><path d={`M ${x + d} ${y + 18 - Math.abs(d) * 0.2} V ${y - 14}`} stroke="#d4af37" strokeWidth={5} /><circle cx={x + d} cy={y - 22} r={7} fill="#fff6c0" /><path d={`M ${x + d} ${y + 22 - Math.abs(d) * 0.2} l -5 14 l 10 0 Z`} fill="#bfe6ff" /></g>)}
  </g>
);
const Rain: React.FC<{ t: number; o?: number }> = ({ t, o = 0.35 }) => (
  <g opacity={o} stroke="#b8c8e8" strokeWidth={2.5}>
    {Array.from({ length: 60 }, (_, i) => { const x = (i * 197 + t * 120) % (W + 100) - 50, y = (i * 311 + t * 1400) % (H + 200) - 100; return <path key={i} d={`M ${x} ${y} l -10 40`} />; })}
  </g>
);
const Taxi: React.FC<{ x: number; y: number; s?: number; t: number; flip?: boolean }> = ({ x, y, s = 1, t, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M -150 -20 L -140 -70 L -80 -80 L -50 -130 L 60 -130 L 100 -80 L 150 -70 L 156 -20 Z" fill="#f2c230" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -40 -120 L 50 -120 L 82 -82 L -66 -82 Z" fill="#9ec8e0" stroke={INK} strokeWidth={3} />
    <path d="M 4 -120 V -82" stroke={INK} strokeWidth={3} />
    <rect x={-20} y={-150} width={50} height={20} rx={4} fill="#fff" stroke={INK} strokeWidth={3} />
    <path d="M -150 -46 H 156" stroke="#1a1a1a" strokeWidth={6} strokeDasharray="12 10" />
    {[-90, 96].map((cx) => <g key={cx} transform={`translate(${cx} -16) rotate(${t * 500})`}><circle r={30} fill="#1a1a1a" stroke={INK} strokeWidth={3} /><circle r={12} fill="#aaa" /><path d="M -12 0 H 12" stroke="#555" strokeWidth={3} /></g>)}
  </g>
);
const BlueCar: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -150 -20 Q -150 -70 -90 -76 Q -60 -128 20 -128 Q 90 -128 110 -76 Q 156 -70 156 -20 Z" fill="#3a6ac8" stroke={INK} strokeWidth={5} />
    <path d="M -54 -116 Q 20 -124 70 -116 L 90 -80 L -76 -80 Z" fill="#cfe4f0" stroke={INK} strokeWidth={3} />
    {[-90, 96].map((cx) => <g key={cx} transform={`translate(${cx} -16) rotate(${t * 500})`}><circle r={28} fill="#1a1a1a" stroke={INK} strokeWidth={3} /><circle r={11} fill="#bbb" /><path d="M -11 0 H 11" stroke="#555" strokeWidth={3} /></g>)}
  </g>
);
const Jeep: React.FC<{ x: number; y: number; s?: number; t: number; rot?: number }> = ({ x, y, s = 1, t, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -160 -20 L -150 -90 L 120 -90 L 160 -50 L 160 -20 Z" fill="#5e6a3e" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 60 -90 L 90 -150" stroke={INK} strokeWidth={6} />
    <path d={`M -10 -60 l 10 -16 l 10 16 l -18 -10 h 16 Z`} fill="#fff" />
    {[-100, 110].map((cx) => <g key={cx} transform={`translate(${cx} -14) rotate(${t * 400})`}><circle r={30} fill="#1a1a1a" stroke={INK} strokeWidth={3} /><circle r={11} fill="#777" /><path d="M -11 0 H 11" stroke="#333" strokeWidth={3} /></g>)}
  </g>
);
const Gift: React.FC<{ x: number; y: number; c: string; s?: number }> = ({ x, y, c, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-34} y={-56} width={68} height={56} fill={c} stroke={INK} strokeWidth={4} />
    <path d="M 0 -56 V 0 M -34 -30 H 34" stroke="#ffd36a" strokeWidth={8} />
    <path d="M 0 -56 Q -24 -80 -20 -60 Z M 0 -56 Q 24 -80 20 -60 Z" fill="#ffd36a" stroke={INK} strokeWidth={3} />
  </g>
);
const Envelope: React.FC<{ x: number; y: number; rot?: number; s?: number }> = ({ x, y, rot = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {[-20, 0, 20].map((d) => <rect key={d} x={-50 + d} y={-90} width={56} height={70} fill="#8ac88a" stroke="#2a5a2a" strokeWidth={3} transform={`rotate(${d / 2})`} />)}
    <path d="M -80 -50 L 80 -50 L 80 40 L -80 40 Z" fill="#f2e6c4" stroke={INK} strokeWidth={4} />
    <path d="M -80 -50 L 0 6 L 80 -50 M -80 40 L -20 -4 M 80 40 L 20 -4" stroke={INK} strokeWidth={3} fill="none" />
  </g>
);
const Bottle: React.FC<{ x: number; y: number; c?: string }> = ({ x, y, c = "#2a5a2a" }) => (
  <g transform={`translate(${x} ${y})`}><path d="M -12 0 V -60 Q -12 -74 -5 -80 V -100 H 5 V -80 Q 12 -74 12 -60 V 0 Z" fill={c} stroke={INK} strokeWidth={3} /><rect x={-12} y={-50} width={24} height={20} fill="#f4e6c0" /></g>
);
const Glass: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M -18 -70 Q -18 -40 0 -36 Q 18 -40 18 -70 Z" fill="#a8222a" stroke={INK} strokeWidth={3} /><path d="M 0 -36 V 0 M -14 0 H 14" stroke={INK} strokeWidth={3} /></g>
);
// a framed portrait of a rig (head and shoulders), w = width of the photo
const Portrait: React.FC<{ x: number; y: number; w: number; label?: string; rot?: number; k?: number; children: React.ReactElement<{ height?: number }> }> = ({ x, y, w, label, rot = 0, k = 1, children }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
    <rect x={-w / 2 - 16} y={-w * 0.7 - 16} width={w + 32} height={w * 1.4 + (label ? 70 : 32)} fill="#f4f1ea" stroke={INK} strokeWidth={5} />
    <rect x={-w / 2} y={-w * 0.7} width={w} height={w * 1.4} fill="#cfc4ae" stroke={INK} strokeWidth={3} />
    <svg x={-w / 2} y={-w * 0.7} width={w} height={w * 1.4} viewBox="80 60 240 336">{React.cloneElement(children, { height: 800 })}</svg>
    {label && <T x={0} y={w * 0.7 + 42} s={30}>{label}</T>}
  </g>
) : null;

// ── S0 hook: the Ministry of Defence at sunset; the shadow with the Israeli armband; the deputy minister's desk ─────────
const HOOK: [string, boolean][] = [["چطوری", false], ["یه", false], ["جاسوسِ", true], ["اسرائیلی،", true], ["داشت", false], ["معاونِ", true], ["وزیرِ", true], ["دفاعِ", true], ["سوریه", true], ["می‌شد؟", false]];
const HookTitle: React.FC = () => {
  const t = useT();
  const lines = [[0, 1, 2, 3], [4, 5, 6, 7], [8, 9]];
  return (
    <AbsoluteFill style={{ alignItems: "flex-end", paddingTop: 245, paddingRight: 70 }}>
      <div style={{ direction: "rtl", fontFamily: FONT_NUM, fontSize: 66, lineHeight: 1.22, textAlign: "right", WebkitTextStroke: "10px #000", paintOrder: "stroke fill", textShadow: "0 5px 0 rgba(0,0,0,0.35)" }}>
        {lines.map((ln, li) => (
          <div key={li} style={{ textAlign: li === 2 ? "center" : "right" }}>
            {ln.map((i) => {
              const a = 0.1 + i * 0.4, k = cl((t - a) / 0.14);
              return <span key={i} style={{ color: HOOK[i][1] ? "#ffcc33" : "#fff", opacity: k, display: "inline-block", transform: `scale(${0.85 + 0.15 * k})` }}>{HOOK[i][0]}{"\u00a0"}</span>;
            })}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
const S0: React.FC = () => {
  const t = useT();
  const sh = fade(t, 1.3, 2.0), desk = lerp(t, 2.0, 2.7, 560, 160), q = pop(t, 3.75), off = lerp(t, 3.4, 3.9, 300, 0);
  return (
    <AbsoluteFill>
      <Stage>
        <Push t={t} a={0} b={4.7} z1={1.08} cy={1200}>
          <BG id="s0bg" stops={[[0, "#5a1a1a"], [0.35, "#b8442a"], [0.7, "#e47a44"], [1, "#e47a44"]]} />
          <Sun x={860} y={640} r={90} c="#f6b05a" />
          <Ministry t={t} />
          <rect x={-100} y={1400} width={W + 200} height={600} fill="#c8643a" />
          <rect x={-100} y={1400} width={W + 200} height={12} fill="#8a3a1a" />
          {/* the shadow behind him: a dark double with headphones and the Israeli armband */}
          <g opacity={sh * 0.92}>
            <g style={{ filter: "brightness(0.08)" }}><At x={700} y={1760} h={1000}><Eli variant="radio" /></At></g>
            <IlFlag x={525} y={1210} w={86} t={t} />
          </g>
          <At x={400} y={1770} h={960}><Eli variant="suit" blink={blinkAt(t)} look={t > 1.6 ? 0.6 : 0} /></At>
          {/* the deputy minister's desk rises in front of him */}
          <g transform={`translate(0 ${desk})`}>
            <path d="M 0 1470 H 760 L 740 1700 H 20 Z" fill="#6a3a1e" stroke={INK} strokeWidth={6} />
            <rect x={-10} y={1450} width={780} height={30} fill="#7a4626" stroke={INK} strokeWidth={5} />
            <g transform="translate(380 1440)"><path d="M -150 0 L -136 -60 H 136 L 150 0 Z" fill="#8a6234" stroke={INK} strokeWidth={4} /><rect x={-130} y={-56} width={260} height={46} rx={4} fill="#1d2b4a" stroke="#d8b25a" strokeWidth={3} /><T x={0} y={-22} s={30} fill="#f4e6c0">معاون وزیر دفاع</T></g>
          </g>
          <g transform={`translate(${off} 0)`}><At x={940} y={1800} h={780}><SyrOfficer seed={0} wave={0.55} blink={blinkAt(t, 2)} /></At></g>
          {q > 0 && <g transform={`translate(880 1060) scale(${q}) rotate(${Math.sin(t * 5) * 6})`}><T x={0} y={60} s={230} fill="#ffcc33" stroke="#000" sw={14}>؟</T></g>}
          <Vignette o={0.35} />
        </Push>
      </Stage>
      <HookTitle />
    </AbsoluteFill>
  );
};

// ── S1 Alexandria, 1924 ──────────────────────────────────────────────────────────────────────────────────────────────
const S1: React.FC = () => {
  const t = useT();
  return (
    <Stage>
      <Push t={t} a={4.73} b={8.4}>
        <Sky top="#7ab8e0" bot="#e8f0ea" id="s1sky" />
        <Sun x={890} y={560} r={80} c="#fff2c0" />
        <Clouds t={t} y={300} o={0.9} speed={14} />
        <rect x={-100} y={1000} width={W + 200} height={360} fill="#3e8ec0" />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${((i * 173 + t * 30) % 1200) - 80} ${1040 + (i * 53) % 280} q 20 -8 40 0 t 40 0`} stroke="#9ed0ea" strokeWidth={4} fill="none" />)}
        <Citadel x={220} y={1004} s={0.95} />
        <Sail x={980 - (t - 4.7) * 8} y={1100 + bob(t, 1, 5)} s={0.8} />
        <rect x={-100} y={1350} width={W + 200} height={700} fill="#e8d6a8" />
        <path d="M -100 1350 Q 300 1330 600 1352 T 1180 1346" stroke="#c8b47e" strokeWidth={6} fill="none" />
        <Palm x={60} y={1380} s={1.1} t={t} /><Palm x={1020} y={1390} s={1.15} t={t} />
        <At x={540} y={1820} h={900}><Eli variant="suit" blink={blinkAt(t)} /></At>
        <YearCard x={540} y={300} k={pop(t, 5.3)} text={fa(1924)} s={0.75} />
        <NameCard x={540} y={470} k={pop(t, 4.85)} name="الی کوهن" sub="Eli Cohen" />
        <Pill x={270} y={1070} k={pop(t, 5.65)} text="یهودی" bg="#1f4fb4" s={48} rot={-8} />
        <EgyptCard x={890} y={760} k={pop(t, 7.55)} />
      </Push>
    </Stage>
  );
};

// ── S2 the new name: the file, the lamp, the typewriter; the Syrian ID card ─────────────────────────────────────────────
const S2: React.FC = () => {
  const t = useT();
  const id = t > 10.95, photo = <Eli variant="suit" />;
  return (
    <Stage>
      <BG id="s2bg" stops={[[0, "#0e2018"], [0.65, "#1c3a2a"], [1, "#1c3a2a"]]} />
      {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M ${i * 72} 0 V 1300`} stroke="#000" strokeWidth={22} opacity={0.12} />)}
      <rect x={-100} y={1300} width={W + 200} height={700} fill="#3a2418" />
      <HangLamp x={640} y={-40} swing={Math.sin(t * 1.8) * 6} len={520} />
      <Spot x={560} y={1150} r={600} o={0.18} />
      <TopTitle y={230} o={fade(t, 8.5, 9.3) * 0.9} text="یه اسم جدید" />
      {!id && <FileFolder x={460} y={1080} rot={-6} photo={photo} s={1.05} />}
      <IdCard x={500} y={1080} k={id ? pop(t, 10.95) : 0} photo={photo} stamp={fade(t, 11.7, 11.95)} />
      <Pill x={540} y={360} k={pop(t, 11.1)} text="کامل امین ثابت" bg="#c4161c" s={46} />
      <TypewriterBig x={540} y={1690} t={t} text="" k={0} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S3 the rich Syrian merchant ─────────────────────────────────────────────────────────────────────────────────────────
const S3: React.FC = () => {
  const t = useT();
  return (
    <Stage>
      <Push t={t} a={12.77} b={14.6} z1={1.05}>
        <Burst t={t} />
        {Array.from({ length: 22 }, (_, i) => <Bill key={i} x={(i * 151) % 1080} y={((i * 233 + (t - 12.7) * (260 + (i % 4) * 60)) % 1700) - 100} rot={t * (40 + i * 7) + i * 30} s={0.9} />)}
        <Suitcase x={220} y={1500} s={0.85} money open={1} />
        <Suitcase x={880} y={1510} s={0.8} money open={1} />
        <At x={540} y={1760} h={940}><Eli variant="suit" mood="smile" blink={blinkAt(t)} wave={lerp(t, 13.2, 13.6, 0, 0.32)} /></At>
        <Pill x={540} y={300} k={pop(t, 12.85)} text="تاجرِ ثروتمندِ سوری" bg="#2a1e12" fg="#ffd36a" s={46} border="#d4af37" />
        <Vignette o={0.4} />
      </Push>
    </Stage>
  );
};

// ── S4 first to Argentina (the map) ─────────────────────────────────────────────────────────────────────────────────────
const S4: React.FC = () => {
  const t = useT();
  const k = lerp(t, 14.75, 16.0, 0, 1);
  const P0 = [990, 700], P1 = [70, 1560], C1 = [560, 820];
  const bz = (u: number) => [(1 - u) ** 2 * P0[0] + 2 * (1 - u) * u * C1[0] + u * u * P1[0], (1 - u) ** 2 * P0[1] + 2 * (1 - u) * u * C1[1] + u * u * P1[1]];
  const pts = Array.from({ length: 41 }, (_, i) => bz((i / 40) * k));
  const [px, py] = bz(k), [qx, qy] = bz(Math.max(0, k - 0.02));
  const ang = (Math.atan2(py - qy, px - qx) * 180) / Math.PI;
  return (
    <Stage>
      <Push t={t} a={14.6} b={16.33} z0={1.04} z1={1.0}>
        <WorldMap />
        <path d={`M -40 1450 L 70 1440 L 120 1520 L 90 1640 L 40 1760 L -40 1780 Z`} fill="#6fa8e0" opacity={fade(t, 15.9, 16.2)} stroke="#1f4fb4" strokeWidth={4} />
        <path d={pts.map((p, i) => `${i ? "L" : "M"} ${p[0]} ${p[1]}`).join(" ")} stroke="#c4161c" strokeWidth={8} strokeDasharray="22 14" fill="none" />
        <g transform={`translate(${px} ${py}) rotate(${ang})`}><path d="M 30 0 L -20 -8 L -30 -30 L -38 -30 L -32 -6 L -40 0 L -32 6 L -38 30 L -30 30 L -20 8 Z" fill="#f4f1ea" stroke={INK} strokeWidth={3} /></g>
        <circle cx={P0[0]} cy={P0[1]} r={12} fill="#fff" stroke={INK} strokeWidth={4} /><T x={P0[0] - 10} y={P0[1] - 24} s={30}>اسرائیل</T>
        <circle cx={P1[0]} cy={P1[1]} r={12} fill="#fff" stroke={INK} strokeWidth={4} /><T x={P1[0] + 70} y={P1[1] + 46} s={30}>بوئنوس‌آیرس</T>
        {fade(t, 15.9) > 0 && <g opacity={fade(t, 15.9)}><ArFlag x={150} y={1440} w={80} /></g>}
      </Push>
      <TopTitle y={210} o={fade(t, 14.65, 15.2)} text="آرژانتین" s={54} fill="#1d2b4a" />
    </Stage>
  );
};

// ── S5 Buenos Aires, 1961 ───────────────────────────────────────────────────────────────────────────────────────────────
const S5: React.FC = () => {
  const t = useT();
  const greys = ["#a8b0ba", "#c2c8d0", "#9aa2ac", "#b8bec6"];
  return (
    <Stage>
      <Push t={t} a={16.33} b={19.03}>
        <Sky top="#8ec4e8" bot="#e0eef4" id="s5sky" />
        <Clouds t={t} y={420} o={0.9} speed={12} />
        {Array.from({ length: 14 }, (_, i) => <Building key={i} x={-40 + i * 82} y={1260} w={70 + (i % 3) * 10} h={300 + ((i * 97) % 260)} c={greys[i % 4]} lit={0} />)}
        {Array.from({ length: 14 }, (_, i) => <g key={`w${i}`}>{Array.from({ length: 8 }, (_, j) => <rect key={j} x={-30 + i * 82 + (j % 2) * 30} y={1000 - ((i * 97) % 260) + Math.floor(j / 2) * 60} width={18} height={30} fill="#e8eef4" opacity={0.8} />)}</g>)}
        {/* the Obelisk */}
        <path d="M 512 1260 L 522 640 L 540 600 L 558 640 L 568 1260 Z" fill="#f4f1ea" stroke={INK} strokeWidth={5} />
        <rect x={530} y={700} width={20} height={26} fill="#2a2a2a" />
        {/* La Boca houses and jacarandas */}
        {Array.from({ length: 9 }, (_, i) => <g key={i}><rect x={-30 + i * 126} y={1150} width={120} height={200} fill={["#e85a4a", "#f2c230", "#3a8ac8", "#5ab86a", "#e87a2a", "#9a5ac8"][i % 6]} stroke={INK} strokeWidth={4} /><path d={`M ${-36 + i * 126} 1150 L ${30 + i * 126} 1110 L ${96 + i * 126} 1150 Z`} fill="#6a4a3a" stroke={INK} strokeWidth={4} /><rect x={10 + i * 126} y={1220} width={36} height={50} fill="#2a2a3a" /></g>)}
        {[60, 1010, 820].map((x, i) => <g key={x}><path d={`M ${x} 1350 V 1200`} stroke="#5a3a2a" strokeWidth={14} />{[[-40, -10], [30, -20], [0, -60], [-50, -60], [40, -70]].map(([dx, dy], j) => <circle key={j} cx={x + dx} cy={1170 + dy} r={44} fill={i % 2 ? "#a07ad8" : "#9a6ac8"} stroke={INK} strokeWidth={3} />)}</g>)}
        <rect x={-100} y={1340} width={W + 200} height={700} fill="#8a8a88" />
        <path d="M -100 1340 H 1200" stroke="#6a6a68" strokeWidth={10} />
        <BlueCar x={lin(t, 16.33, 19.03, 1250, -250)} y={1420} s={0.7} t={-t} />
        <At x={540} y={1800} h={860}><Eli variant="suit" mood="smile" blink={blinkAt(t)} wave={lerp(t, 18.3, 18.7, 0, 0.3)} /></At>
        <At x={220} y={1860} h={780}><Guest seed={0} blink={blinkAt(t, 3)} look={0.5} mood="smile" /></At>
        <At x={860} y={1860} h={780}><Guest seed={1} blink={blinkAt(t, 5)} look={-0.5} /></At>
        <Pill x={540} y={240} k={pop(t, 16.4)} text={`بوئنوس‌آیرس، ${fa(1961)}`} bg="#1d1d1d" s={42} />
      </Push>
    </Stage>
  );
};

// ── S6 Damascus, 1962: the suitcase of money ───────────────────────────────────────────────────────────────────────────
const S6: React.FC = () => {
  const t = useT();
  const ex = lerp(t, 20.2, 21.2, -260, 340);
  return (
    <Stage>
      <Push t={t} a={19.03} b={23.7}>
        <Sky top="#8ec0e0" bot="#f0ecd8" id="s6sky" />
        <Sun x={150} y={640} r={70} c="#fff2c0" />
        <Clouds t={t} y={440} o={0.9} speed={10} />
        <path d="M -100 1100 Q 200 980 500 1060 T 1180 1020 V 1260 H -100 Z" fill="#c8a878" />
        <UmayyadMosque x={540} y={1250} s={0.62} c="#efe2c4" dome="#4a9a8a" />
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-20 + i * 96} y={1180 - (i % 3) * 16} width={80} height={80 + (i % 3) * 16} fill="#e6d6b4" stroke={INK} strokeWidth={3} />)}
        <Palm x={60} y={1260} s={0.7} t={t} /><Palm x={1010} y={1260} s={0.75} t={t} />
        <rect x={-100} y={1250} width={W + 200} height={700} fill="#8a8a86" />
        {Array.from({ length: 8 }, (_, i) => <rect key={i} x={i * 160 - 40} y={1380} width={90} height={10} fill="#f4f1ea" />)}
        <Taxi x={lin(t, 19.4, 23.7, 1300, 100)} y={1340} s={0.7} t={t} flip />
        <YearCard x={540} y={290} k={pop(t, 19.1)} text={fa(1962)} s={0.75} />
        {t > 20.2 && <g>
          <Suitcase x={ex + 140} y={1580} s={0.75} money open={1} />
          {Array.from({ length: 9 }, (_, i) => { const u = ((t - 20.4) * 0.8 + i / 9) % 1; return <Bill key={i} x={ex + 140 + Math.sin(i * 3) * 120 * u} y={1480 - u * 260 + u * u * 200} rot={u * 300 + i * 40} s={0.9} />; })}
          <At x={ex} y={1830} h={880}><Eli variant="suit" blink={blinkAt(t)} /></At>
        </g>}
        <Pill x={330} y={430} k={pop(t, 20.85)} text="چمدونِ پر از پول" bg="#2a7a4a" s={42} rot={-6} />
        <Pill x={880} y={1160} k={pop(t, 22.4)} text="دمشق" bg="#c4161c" s={46} />
      </Push>
    </Stage>
  );
};

// ── S7 the party house ─────────────────────────────────────────────────────────────────────────────────────────────────
const PartyRoom: React.FC<{ t: number; dark?: number }> = ({ t, dark = 0 }) => (
  <g>
    <BG id="s7bg" stops={[[0, "#3a1418"], [1, "#5a2026"]]} />
    {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${i * 80} 0 V 1400`} stroke="#000" strokeWidth={30} opacity={0.08} />)}
    <rect x={330} y={560} width={420} height={600} fill="#0e1430" stroke={INK} strokeWidth={8} />
    <Stars n={20} o={0.6} />
    <g transform="translate(0 0)"><Skyline y={1160} c="#1e2442" lit={0.8} /></g>
    <path d="M 540 560 V 1160 M 330 860 H 750" stroke="#3a2a20" strokeWidth={10} />
    <rect x={0} y={1160} width={330} height={300} fill="#3a1418" /><rect x={750} y={1160} width={330} height={300} fill="#3a1418" />
    <Curtain x={210} w={180} c="#a8222a" /><Curtain x={690} w={180} c="#a8222a" flip />
    <Chandelier x={300} y={260} t={t} /><Chandelier x={780} y={260} t={t} />
    {dark > 0 && <rect width={W} height={H} fill="#000" opacity={dark} />}
  </g>
);
const S7: React.FC = () => {
  const t = useT();
  return (
    <Stage>
      <Push t={t} a={23.7} b={29.03} z1={1.05}>
        <PartyRoom t={t} />
        <At x={110} y={1560} h={640}><SyrOfficer seed={0} mood="smile" blink={blinkAt(t, 1)} wave={0.2 + Math.sin(t * 3) * 0.05} /></At>
        <At x={300} y={1560} h={640}><Guest seed={2} mood="smile" blink={blinkAt(t, 2)} /></At>
        <At x={540} y={1560} h={700}><Eli variant="suit" mood="smile" blink={blinkAt(t)} /></At>
        <At x={760} y={1560} h={640}><SyrOfficer seed={1} blink={blinkAt(t, 4)} /></At>
        <At x={960} y={1560} h={640}><Guest seed={1} mood="smile" blink={blinkAt(t, 6)} /></At>
        {/* the table */}
        <path d="M -40 1330 H 1120 V 1520 H -40 Z" fill="#f4f1ea" stroke={INK} strokeWidth={6} />
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${i * 118} 1340 Q ${i * 118 + 20} 1440 ${i * 118} 1520`} stroke="#d8d2c4" strokeWidth={4} fill="none" />)}
        <rect x={-40} y={1520} width={1160} height={500} fill="#2a1410" />
        {[90, 250, 830, 990].map((x, i) => <Bottle key={x} x={x} y={1340} c={i % 2 ? "#5a1a1a" : "#2a5a2a"} />)}
        {[170, 400, 680, 910].map((x) => <Glass key={x} x={x} y={1340} s={0.9} />)}
        <ellipse cx={540} cy={1330} rx={110} ry={30} fill="#d8d2c4" stroke={INK} strokeWidth={4} />
        <path d="M 470 1320 Q 540 1240 610 1320 Z" fill="#b8642a" stroke={INK} strokeWidth={4} />
        <circle cx={330} cy={1320} r={26} fill="#5aa84a" stroke={INK} strokeWidth={3} /><circle cx={360} cy={1310} r={20} fill="#e2372b" stroke={INK} strokeWidth={3} />
        {t > 27.07 && <g><Gift x={170} y={1330} c="#c4161c" s={pop(t, 27.07)} /><Gift x={900} y={1330} c="#1f4fb4" s={pop(t, 27.2)} /></g>}
        {t > 27.73 && <g><Envelope x={300} y={1460} rot={-8} s={pop(t, 27.73)} /><Envelope x={790} y={1460} rot={8} s={pop(t, 27.85)} /></g>}
      </Push>
      <TopTitle y={240} o={fade(t, 23.8, 24.6)} text="پاتوقِ افسرها و سیاستمدارها" s={46} />
      <Pill x={250} y={350} k={pop(t, 26.3)} text="مهمونی" bg="#7a3a9a" s={36} rot={-4} />
      <Pill x={560} y={350} k={pop(t, 27.07)} text="هدیه" bg="#c4161c" s={36} />
      <Pill x={830} y={350} k={pop(t, 27.73)} text="قرضِ بی‌حساب" bg="#2a7a4a" s={36} rot={4} />
    </Stage>
  );
};

// ── S8 war plans at the table ─────────────────────────────────────────────────────────────────────────────────────────
const S8: React.FC = () => {
  const t = useT();
  const a1 = lerp(t, 31.1, 31.8, 0, 1), a2 = lerp(t, 31.4, 32.1, 0, 1);
  return (
    <Stage>
      <Push t={t} a={29.03} b={32.97} z1={1.04} cy={1300}>
        <PartyRoom t={t} dark={0.35} />
        <At x={170} y={1700} h={980}><SyrOfficer seed={0} blink={blinkAt(t, 1)} look={0.6} /></At>
        <At x={480} y={1700} h={980}><SyrOfficer seed={1} blink={blinkAt(t, 3)} look={0.4} /></At>
        <At x={850} y={1700} h={1000}><Eli variant="suit" blink={blinkAt(t)} look={-0.7} /></At>
        <Glass x={70} y={1350} s={1.2} /><Glass x={1010} y={1350} s={1.2} />
        <rect x={-100} y={1340} width={W + 200} height={700} fill="#2a1410" />
        <g transform="translate(540 1600) rotate(-3)">
          <rect x={-380} y={-260} width={760} height={420} fill="#ecdcb0" stroke={INK} strokeWidth={6} />
          <path d="M -380 -60 Q -200 -140 0 -60 T 380 -80" stroke="#8a6a3a" strokeWidth={4} fill="none" />
          <ellipse cx={-180} cy={70} rx={70} ry={36} fill="#6aa8d8" stroke={INK} strokeWidth={3} />
          <path d="M -360 110 Q 0 90 360 120" stroke="#c4161c" strokeWidth={5} strokeDasharray="18 12" fill="none" />
          <T x={240} y={150} s={30} fill="#5a3a1a">جولان</T>
          {[[-220, -180], [20, -170], [250, -200], [140, -40]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={18} fill="#f4f1ea" stroke={INK} strokeWidth={3} /><path d={`M ${x - 9} ${y} H ${x + 9} M ${x} ${y - 9} V ${y + 9}`} stroke={INK} strokeWidth={3} /></g>)}
          {a1 > 0 && <path d={`M 160 -240 L ${160 - 200 * a1} ${-240 + 300 * a1}`} stroke="#c4161c" strokeWidth={14} strokeLinecap="round" />}
          {a2 > 0 && <path d={`M 330 -200 L ${330 - 230 * a2} ${-200 + 290 * a2}`} stroke="#c4161c" strokeWidth={14} strokeLinecap="round" />}
          {a1 > 0.95 && <path d="M -40 60 l 40 -10 l -20 34 Z" fill="#c4161c" />}
          {a2 > 0.95 && <path d="M 100 90 l 38 -12 l -16 36 Z" fill="#c4161c" />}
        </g>
      </Push>
      <TopTitle y={230} o={fade(t, 31.9, 32.5)} text="نقشه‌های جنگی" s={50} />
      <Stamp x={700} y={1430} k={fade(t, 32.25, 32.45)} text="سرّی" s={56} rot={-12} />
    </Stage>
  );
};

// ── S9 Bat Yam: Nadia and the three children ──────────────────────────────────────────────────────────────────────────
const S9: React.FC = () => {
  const t = useT();
  const th = pop(t, 35.0, 0.45);
  return (
    <Stage>
      <Push t={t} a={32.97} b={38.03}>
        <BG id="s9bg" stops={[[0, "#e8dcc0"], [1, "#d8c8a4"]]} />
        {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${i * 80 + 40} 0 V 1360`} stroke="#c8b890" strokeWidth={3} />)}
        <rect x={-100} y={1360} width={W + 200} height={700} fill="#b89a6a" />
        <rect x={-100} y={1350} width={W + 200} height={16} fill="#8a6a44" />
        <Portrait x={210} y={720} w={180} label="الی" rot={-3}><Eli variant="suit" /></Portrait>
        <g>
          <rect x={640} y={560} width={340} height={360} fill="#9ec8e0" stroke={INK} strokeWidth={8} />
          <rect x={640} y={780} width={340} height={140} fill="#3e8ec0" />
          <path d="M 810 560 V 920 M 640 740 H 980" stroke="#f4f1ea" strokeWidth={10} />
          <path d="M 920 600 V 720" stroke="#5a4a3a" strokeWidth={4} /><IlFlag x={922} y={600} w={56} t={t} />
        </g>
        <At x={540} y={1820} h={860}><Nadia blink={blinkAt(t)} mood={t > 35 ? "neutral" : "smile"} /></At>
        {[[200, 1840, 400, 0], [800, 1840, 430, 1], [960, 1855, 390, 2]].map(([x, y, h, s]) => <At key={s} x={x} y={y + (1 - pop(t, 33.45 + s * 0.12)) * 60} h={h} opacity={fade(t, 33.45 + s * 0.12, 33.7 + s * 0.12)}><Kid seed={s} blink={blinkAt(t, s + 4)} /></At>)}
        <Pill x={860} y={1130} k={pop(t, 33.55)} text={`${fa(3)} بچه`} bg="#c4161c" s={40} rot={-4} />
        {th > 0 && <g transform={`translate(760 600) scale(${th})`}>
          <circle cx={-170} cy={340} r={16} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={-200} cy={390} r={10} fill="#fff" stroke={INK} strokeWidth={4} />
          <ellipse cx={0} cy={60} rx={280} ry={230} fill="#fff" stroke={INK} strokeWidth={6} />
          <At x={-110} y={250} h={380}><Eli variant="suit" mood="smile" /></At>
          {[[60, 220], [140, 220], [100, 160]].map(([x, y], i) => <rect key={i} x={x - 38} y={y - 52} width={76} height={52} fill="#c89a5a" stroke={INK} strokeWidth={4} />)}
          <Pill x={80} y={-70} k={pop(t, 35.4)} text="خرید برای وزارت دفاع" bg="#1f4fb4" s={26} />
        </g>}
      </Push>
      <Pill x={540} y={230} k={pop(t, 33.05)} text="بت‌یام، اسرائیل" bg="#1f4fb4" s={42} />
    </Stage>
  );
};

// ── S10 home in secret, every few months ──────────────────────────────────────────────────────────────────────────────
const S10: React.FC = () => {
  const t = useT();
  const glow = fade(t, 40.0, 40.3);
  return (
    <Stage>
      <Push t={t} a={38.03} b={40.8}>
        <BG id="s10bg" stops={[[0, "#05070f"], [1, "#1c2238"]]} />
        <Stars n={70} />
        <rect x={-100} y={1360} width={W + 200} height={700} fill="#1e2030" />
        <path d="M 800 590 V 720" stroke="#6a6a6a" strokeWidth={5} /><IlFlag x={802} y={590} w={86} t={t} />
        <rect x={330} y={640} width={420} height={740} fill="#c8b490" stroke={INK} strokeWidth={6} />
        <rect x={380} y={720} width={320} height={660} fill={glow > 0 ? "#f6d27a" : "#2a1a12"} stroke={INK} strokeWidth={5} />
        <Spot x={540} y={1300} r={600} o={0.35 * glow} c="#ffe2a0" />
        <path d={`M 380 720 L ${380 + 320 * (1 - glow * 0.75)} ${720 + 30 * glow} L ${380 + 320 * (1 - glow * 0.75)} ${1380 - 30 * glow} L 380 1380 Z`} fill="#6a3a1e" stroke={INK} strokeWidth={5} />
        {/* calendar pages flipping */}
        {t > 39.1 && <g transform="translate(540 600)">{Array.from({ length: 5 }, (_, i) => { const f = cl((t - 39.15 - i * 0.12) / 0.25); return <g key={i} transform={`rotate(${-f * 20 - i * 3}) translate(${-f * 30} ${-f * 60})`} opacity={1 - f * 0.6}><rect x={-80} y={-110} width={160} height={190} rx={8} fill="#f4f1ea" stroke={INK} strokeWidth={4} /><rect x={-80} y={-110} width={160} height={36} rx={8} fill="#c4161c" /><T x={0} y={-84} s={22} fill="#fff">دی</T></g>; })}</g>}
        <At x={540} y={1700} h={880}><Eli variant="suit" mood={glow > 0 ? "smile" : "neutral"} blink={blinkAt(t)} wave={lerp(t, 40.2, 40.5, 0, 0.55)} /></At>
        {glow > 0 && [[800, 1820, 360, 0], [920, 1830, 340, 1]].map(([x, y, h, s]) => <At key={s} x={x} y={y} h={h} opacity={glow}><Kid seed={s} /></At>)}
      </Push>
      <TopTitle y={230} o={fade(t, 38.1, 38.7) * 0.9} text="مخفیانه به خونه" />
    </Stage>
  );
};

// ── S11 the mirror: back to Kamel Amin Thaabet ───────────────────────────────────────────────────────────────────────
const S11: React.FC = () => {
  const t = useT();
  return (
    <Stage>
      <Push t={t} a={40.8} b={43.1} z1={1.07} cx={600}>
        <BG id="s11bg" stops={[[0, "#2a2040"], [1, "#3a2c54"]]} />
        {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${i * 80} 0 V 1380`} stroke="#000" strokeWidth={26} opacity={0.12} />)}
        <rect x={-100} y={1380} width={W + 200} height={700} fill="#221a30" />
        <ellipse cx={720} cy={880} rx={250} ry={400} fill="#d4af37" stroke={INK} strokeWidth={8} />
        <defs><clipPath id="s11m"><ellipse cx={720} cy={880} rx={220} ry={370} /></clipPath></defs>
        <ellipse cx={720} cy={880} rx={220} ry={370} fill="#9cb0c8" />
        <g clipPath="url(#s11m)">
          <At x={720} y={1400} h={800}><Eli variant="suit" blink={blinkAt(t, 1)} look={-0.4} /></At>
          <path d="M 560 620 L 640 560 M 580 700 L 700 590" stroke="#fff" strokeWidth={10} opacity={0.35} />
        </g>
        <Suitcase x={290} y={1600} s={0.6} />
        <At x={330} y={1820} h={880}><Eli variant="damascus" blink={blinkAt(t)} look={0.6} /></At>
      </Push>
      <Pill x={720} y={300} k={pop(t, 41.7)} text="کامل امین ثابت" bg="#c4161c" s={44} />
    </Stage>
  );
};

// ── S12 1963: the Ba'ath coup (night, tanks, Radio Damascus) ──────────────────────────────────────────────────────────
const S12: React.FC = () => {
  const t = useT();
  const tx = lin(t, 43.5, 46.27, -500, 380), fl = lerp(t, 45.4, 46.0, 0, 1);
  return (
    <Stage>
      <Push t={t} a={43.1} b={46.27}>
        <BG id="s12bg" stops={[[0, "#0a0c18"], [1, "#2a2840"]]} />
        <Stars n={50} o={0.7} />
        <Skyline y={1260} c="#2a2a44" lit={0.8} />
        <g>
          <rect x={700} y={1000} width={240} height={260} fill="#3a3a54" stroke={INK} strokeWidth={5} />
          <T x={820} y={1060} s={30} fill="#d8d2c4">رادیو دمشق</T>
          <path d="M 860 1000 L 900 700 L 940 1000 M 870 900 H 930 M 880 800 H 920" stroke="#8a8aa0" strokeWidth={5} fill="none" />
          <path d="M 720 1000 V 760" stroke="#8a8a8a" strokeWidth={5} />
          <g transform={`translate(0 ${(1 - fl) * 190})`}><SyFlag x={724} y={770} w={90} t={t} /></g>
        </g>
        <rect x={-100} y={1260} width={W + 200} height={700} fill="#22222c" />
        {Array.from({ length: 8 }, (_, i) => <rect key={i} x={i * 160 - 40} y={1400} width={90} height={10} fill="#8a8a8a" />)}
        <Tank60 x={tx} y={1360} s={0.75} t={t} light />
        <Tank60 x={tx - 420} y={1330} s={0.6} t={t} light />
        {Array.from({ length: 5 }, (_, i) => <At key={i} x={lin(t, 44.4, 45.4, -200, 120) + i * 190} y={1580 + Math.abs(Math.sin(t * 6 + i)) * -6} h={420}><SyrSoldier seed={i} blink={blinkAt(t, i)} /></At>)}
        <YearCard x={540} y={270} k={pop(t, 43.15)} text={fa(1963)} s={0.7} dark />
      </Push>
      <Pill x={540} y={430} k={pop(t, 45.9)} text="کودتای حزب بعث" bg="#c4161c" s={42} />
    </Stage>
  );
};

// ── S13 Amin al-Hafiz on the balcony; his friends in power ──────────────────────────────────────────────────────────────
const S13: React.FC = () => {
  const t = useT();
  return (
    <Stage>
      <Push t={t} a={46.27} b={48.13} z1={1.04}>
        <BG id="s13bg" stops={[[0, "#8ab4d8"], [1, "#d8e4ea"]]} />
        <rect x={60} y={420} width={960} height={1100} fill="#efe6d0" stroke={INK} strokeWidth={6} />
        {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${120 + i * 130} 700 V 590 Q ${150 + i * 130} 540 ${180 + i * 130} 590 V 700 Z`} fill="#3a5a8a" stroke={INK} strokeWidth={4} />)}
        {[200, 400, 680, 880].map((x, i) => <g key={x}><path d={`M ${x} 430 V 360`} stroke="#5a4a3a" strokeWidth={4} /><SyFlag x={x + 2} y={360} w={70} t={t + i} /></g>)}
        <At x={540} y={1080} h={520}><AminHafiz variant="uniform" mood="smile" blink={blinkAt(t)} wave={0.85 + Math.sin(t * 8) * 0.08} /></At>
        <rect x={360} y={960} width={360} height={24} fill="#f4f1ea" stroke={INK} strokeWidth={5} />
        {Array.from({ length: 9 }, (_, i) => <rect key={i} x={372 + i * 40} y={984} width={12} height={80} fill="#f4f1ea" stroke={INK} strokeWidth={3} />)}
        <rect x={350} y={1060} width={380} height={24} fill="#f4f1ea" stroke={INK} strokeWidth={5} />
        {Array.from({ length: 40 }, (_, i) => { const y = ((i * 211 + (t - 46) * 260) % 1400) + 300, x = (i * 137 + Math.sin(t * 2 + i) * 30) % 1080; return <rect key={i} x={x} y={y} width={14} height={8} fill={["#c4161c", "#fff", "#007a3d"][i % 3]} transform={`rotate(${t * 200 + i * 40} ${x} ${y})`} />; })}
        <At x={150} y={1880} h={760}><SyrOfficer seed={1} mood="smile" blink={blinkAt(t, 2)} wave={0.2} /></At>
        <At x={930} y={1880} h={760}><SyrOfficer seed={0} mood="smile" blink={blinkAt(t, 4)} wave={0.2} /></At>
        <At x={540} y={1900} h={800}><Eli variant="suit" mood="smile" blink={blinkAt(t)} wave={0.5 + Math.sin(t * 7) * 0.1} /></At>
      </Push>
      <NameCard x={540} y={300} k={pop(t, 46.35)} name="امین الحافظ" sub="رئیس‌جمهور سوریه" />
    </Stage>
  );
};

// ── S14 the rumour: deputy minister of defence ────────────────────────────────────────────────────────────────────────
const S14: React.FC = () => {
  const t = useT();
  const sat = t > 49.25, circ = lerp(t, 49.9, 50.5, 0, 1);
  return (
    <Stage>
      <Push t={t} a={48.13} b={52.13}>
        <BG id="s14bg" stops={[[0, "#14261e"], [1, "#22402e"]]} />
        {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${i * 80} 0 V 1300`} stroke="#000" strokeWidth={24} opacity={0.12} />)}
        <Portrait x={540} y={560} w={190} label="رئیس‌جمهور"><AminHafiz variant="uniform" /></Portrait>
        {[150, 930].map((x, i) => <g key={x}><path d={`M ${x - 46} 1300 V 700`} stroke="#c8c8c8" strokeWidth={6} /><SyFlag x={x - 42} y={700} w={150} t={t + i} /></g>)}
        {!sat ? (
          <g>
            <path d="M 400 1300 L 410 1040 H 670 L 680 1300 Z" fill="#6a3a1e" stroke={INK} strokeWidth={6} />
            <g transform="translate(540 1030)"><path d="M -150 0 L -136 -60 H 136 L 150 0 Z" fill="#8a6234" stroke={INK} strokeWidth={4} /><rect x={-130} y={-56} width={260} height={46} rx={4} fill="#d4af37" stroke={INK} strokeWidth={3} /><T x={0} y={-22} s={30}>معاون وزیر دفاع</T></g>
          </g>
        ) : (
          <g>
            <path d="M 380 1300 V 1000 Q 380 940 440 940 H 640 Q 700 940 700 1000 V 1300 Z" fill="#5a2a18" stroke={INK} strokeWidth={6} />
            <At x={540} y={1580} h={820}><Eli variant="suit" blink={blinkAt(t)} /></At>
            <g transform="translate(540 1290)"><path d="M -170 0 L -156 -60 H 156 L 170 0 Z" fill="#8a6234" stroke={INK} strokeWidth={4} /><rect x={-150} y={-56} width={300} height={46} rx={4} fill="#d4af37" stroke={INK} strokeWidth={3} /><T x={0} y={-22} s={30}>معاون وزیر دفاع</T></g>
          </g>
        )}
        <rect x={-100} y={1290} width={W + 200} height={700} fill="#4a2414" stroke={INK} strokeWidth={6} />
        <rect x={-100} y={1290} width={W + 200} height={40} fill="#5a2e1a" stroke={INK} strokeWidth={5} />
        {sat && <g transform={`translate(860 1150) rotate(6) scale(${pop(t, 49.6)})`}>
          <rect x={-130} y={-180} width={260} height={360} fill="#f4f1ea" stroke={INK} strokeWidth={5} />
          <T x={0} y={-120} s={34}>نامزدها</T>
          <T x={0} y={-50} s={28} fill="#4a4a4a">سرهنگ</T>
          <T x={0} y={20} s={28}>کامل امین ثابت</T>
          <T x={0} y={90} s={28} fill="#4a4a4a">سرتیپ</T>
          {circ > 0 && <ellipse cx={0} cy={10} rx={120} ry={34} fill="none" stroke="#c4161c" strokeWidth={5} strokeDasharray={`${circ * 520} 600`} />}
        </g>}
        <Bubble x={190} y={1160} k={t < 49.25 ? pop(t, 48.2) : 0} text="می‌گن" s={44} dir={1} />
        <Stamp x={330} y={1420} k={fade(t, 50.95, 51.15)} text="شایعه" color="#d4af37" s={56} rot={-16} />
      </Push>
      <TopTitle y={210} o={fade(t, 48.2, 48.8)} text="وزارتِ دفاعِ سوریه" />
    </Stage>
  );
};

// ── S15 the Golan Heights tour ────────────────────────────────────────────────────────────────────────────────────────
const Golan: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <Sky top="#8ec4e8" bot="#e8eee8" id="s15sky" />
    <Clouds t={t} y={460} o={0.9} speed={8} />
    <rect x={-100} y={1040} width={W + 200} height={120} fill="#9ac87a" />
    <ellipse cx={260} cy={1080} rx={240} ry={34} fill="#4a8ac8" stroke={INK} strokeWidth={3} />
    <T x={260} y={1140} s={22} fill="#2a4a6a">دریاچه طبریه</T>
    {Array.from({ length: 6 }, (_, i) => <g key={i}><rect x={560 + i * 80} y={1060 - (i % 2) * 10} width={24} height={18} fill="#f4f1ea" stroke={INK} strokeWidth={2} /><path d={`M ${556 + i * 80} ${1060 - (i % 2) * 10} l 16 -12 l 16 12 Z`} fill="#c44a3a" /></g>)}
    <path d="M -100 1130 Q 400 1100 1180 1140 V 2000 H -100 Z" fill="#c8a878" />
    {Array.from({ length: 30 }, (_, i) => <ellipse key={i} cx={(i * 173) % 1100} cy={1180 + ((i * 97) % 700)} rx={18 + (i % 3) * 6} ry={8 + (i % 2) * 4} fill="#8a7458" opacity={0.6} />)}
    <path d="M 1180 1300 L -100 1760" stroke="#d8c8a0" strokeWidth={90} />
    <path d="M 1180 1300 L -100 1760" stroke="#f4f1ea" strokeWidth={5} strokeDasharray="30 30" />
  </g>
);
const S15: React.FC = () => {
  const t = useT();
  const close = t > 55.0;
  // the jeep climbs the road up toward the heights: from bottom-left to upper-right, wheels on the road
  const jx = lin(t, 53.7, 55.0, 120, 820), jy = 1300 + (1180 - jx) * 0.359 + 8, bob = Math.abs(Math.sin(t * 14)) * -5;
  return (
    <Stage>
      <Push t={t} a={52.13} b={57.33}>
        <Golan t={t} />
        {!close && t > 53.7 && <g transform={`translate(${jx} ${jy + bob}) rotate(-19.7)`}>
          <At x={-95} y={-95} h={300}><SyrOfficer seed={0} /></At>
          <At x={0} y={-98} h={315}><Eli variant="golan" /></At>
          <At x={95} y={-95} h={300}><SyrOfficer seed={1} /></At>
          <Jeep x={0} y={0} s={1.3} t={t} />
        </g>}
        {close && <g>
          <Bunker x={300} y={1300} s={1.1} /><Bunker x={720} y={1290} s={1.2} />
          <At x={830} y={1290} h={260}><SyrSoldier seed={1} blink={blinkAt(t, 3)} /></At>
          <Pill x={900} y={1040} k={pop(t, 55.2)} text="اسرائیل" bg="#1f4fb4" s={30} />
          <At x={290} y={1900} h={880}><SyrOfficer seed={0} blink={blinkAt(t, 1)} look={0.5} /></At>
          <At x={790} y={1900} h={880}><SyrOfficer seed={1} blink={blinkAt(t, 2)} look={-0.5} /></At>
          <At x={540} y={1910} h={880}><Eli variant="golan" blink={blinkAt(t)} look={0.3} /></At>
        </g>}
      </Push>
      <TopTitle y={210} o={t < 55 ? fade(t, 52.2, 52.9) : 0} text="اعتمادِ کامل" />
      <Pill x={540} y={210} k={pop(t, 55.05)} text="بلندی‌های جولان" bg="#6a4a2a" s={42} />
    </Stage>
  );
};

// ── S16 the eucalyptus idea ───────────────────────────────────────────────────────────────────────────────────────────
const S16: React.FC = () => {
  const t = useT();
  const g = (d: number) => lerp(t, 59.6 + d, 60.3 + d, 0, 1);
  return (
    <Stage>
      <Push t={t} a={57.33} b={63.1}>
        <Sky top="#8ec4e8" bot="#e8eee8" id="s16sky" />
        <Sun x={850} y={520} r={90} c="#fff0a0" />
        <path d="M -100 1150 Q 500 1120 1180 1160 V 2000 H -100 Z" fill="#c8a878" />
        {[150, 470, 790].map((x, i) => <g key={x}><Bunker x={x} y={1180} s={0.7} /><Euca x={x + 90} y={1180} s={0.8} grow={g(i * 0.1)} t={t} /></g>)}
        {[300, 640, 960].map((x, i) => <g key={x}><Bunker x={x} y={1320} s={0.95} /><Euca x={x + 110} y={1320} s={1.1} grow={g(0.2 + i * 0.1)} t={t} /></g>)}
        {t > 61.4 && <g><Euca x={1000} y={1480} s={1.6} grow={lerp(t, 61.4, 62.0, 0, 1)} t={t} /><At x={980} y={1500} h={320}><SyrSoldier seed={2} rifle={false} blink={blinkAt(t, 5)} /></At></g>}
        <At x={190} y={1900} h={900}><SyrOfficer seed={1} blink={blinkAt(t, 2)} look={0.6} /></At>
        <At x={490} y={1900} h={900}><Eli variant="golan" blink={blinkAt(t)} wave={lerp(t, 58.3, 58.7, 0, 0.35) * (t < 61 ? 1 : 0)} look={-0.3} /></At>
      </Push>
      <Pill x={130} y={300} k={pop(t, 57.4)} text="می‌گن" bg="#7a3a9a" s={34} rot={-8} />
      <Pill x={560} y={300} k={pop(t, 59.6)} text="درختِ اکالیپتوس" bg="#2a7a4a" s={40} />
      <TopTitle y={420} o={fade(t, 61.2, 61.7)} text="سایه برای سربازها" s={42} />
    </Stage>
  );
};

// ── S17 from the air: the trees mark the bunkers ─────────────────────────────────────────────────────────────────────
const SPOTS: [number, number][] = [[260, 760], [760, 660], [420, 1060], [880, 1050], [200, 1360], [660, 1340]];
const S17: React.FC = () => {
  const t = useT();
  const jx = lin(t, 63.9, 65.6, -200, 1300), jy = lin(t, 63.9, 65.6, 1500, 500);
  return (
    <Stage>
      <Push t={t} a={63.1} b={66.43} z0={1.06} z1={1.0}>
        <rect width={W} height={H} fill="#c2a478" />
        {Array.from({ length: 40 }, (_, i) => <ellipse key={i} cx={(i * 173) % 1080} cy={(i * 251) % 1920} rx={30} ry={14} fill="#a88a62" opacity={0.5} />)}
        <path d="M -100 520 Q 400 640 600 380 T 1200 300" stroke="#e8dcc0" strokeWidth={26} fill="none" />
        <path d="M -100 1620 Q 500 1500 700 1720 T 1200 1600" stroke="#e8dcc0" strokeWidth={26} fill="none" />
        {SPOTS.map(([x, y], i) => <g key={i}><BunkerTop x={x - 50} y={y + 10} /><EucaTop x={x + 30} y={y - 20} r={50} /></g>)}
        <Jet x={jx} y={jy} s={1.1} rot={-38} />
        {SPOTS.map(([x, y], i) => <Reticle key={i} x={x + 30} y={y - 20} k={pop(t, 65.5 + i * 0.06)} r={64} />)}
      </Push>
      <Pill x={540} y={300} k={pop(t, 65.55)} text="نشونه‌ی سنگرها" bg="#c4161c" s={42} />
    </Stage>
  );
};

// ── S18 the Israeli pilots ────────────────────────────────────────────────────────────────────────────────────────────
const S18: React.FC = () => {
  const t = useT();
  return (
    <Stage>
      <Sky top="#8eb4d4" bot="#e0e8ea" id="s18sky" />
      {[0, 0.45, 0.9].map((d, i) => <Jet key={i} x={lin(t, 66.3 + d, 67.9 + d, 1300, -300)} y={660 + i * 140 + Math.sin(t * 2 + i) * 6} s={0.9 - i * 0.1} flip rot={4} />)}
      <path d="M -100 1420 Q 500 1400 1180 1430 V 2000 H -100 Z" fill="#c8a878" />
      {[200, 540, 880].map((x, i) => <g key={x}><Bunker x={x - 40} y={1460} s={0.7} /><Euca x={x + 40} y={1460} s={0.9} t={t} /><Reticle x={x + 40} y={1360} k={1} r={62} /></g>)}
      <Pill x={540} y={230} k={1} text="نشونه‌ی سنگرها" bg="#c4161c" s={42} />
      <Pill x={540} y={330} k={pop(t, 66.5)} text="خلبان‌های اسرائیلی" bg="#1f4fb4" s={36} />
    </Stage>
  );
};

// ── S19 the secret transmitter, every night ──────────────────────────────────────────────────────────────────────────
const RadioRoom: React.FC<{ t: number; door?: number; win?: boolean }> = ({ t, door = -1, win = true }) => (
  <g>
    <BG id="s19bg" stops={[[0, "#14162a"], [1, "#22243c"]]} />
    {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${i * 80} 0 V 1320`} stroke="#000" strokeWidth={24} opacity={0.12} />)}
    {win && <g>
      <rect x={380} y={300} width={320} height={420} fill="#0a0e20" stroke={INK} strokeWidth={6} />
      <Moon x={640} y={380} r={34} />
      <Skyline y={720} c="#1e2442" lit={0.7} />
      <path d="M 540 300 V 720 M 380 510 H 700" stroke="#2a2a3a" strokeWidth={8} />
      <Curtain x={250} w={160} c="#3a2a5a" /><Curtain x={670} w={160} c="#3a2a5a" flip />
    </g>}
    {door >= 0 && <g>
      <rect x={760} y={560} width={260} height={760} fill={door > 0 ? "#fff2c0" : "#1a1410"} stroke={INK} strokeWidth={6} />
      {door > 0 && <path d={`M 760 560 L 300 1900 L 1100 1900 L 1020 560 Z`} fill="#fff2c0" opacity={0.18 * door} />}
      <path d={`M 760 560 L ${760 + 260 * (1 - door)} ${560 - 60 * door} L ${760 + 260 * (1 - door)} ${1320 + 60 * door} L 760 1320 Z`} fill="#7a4a2a" stroke={INK} strokeWidth={5} transform={door > 0 ? `skewX(${-door * 6})` : undefined} />
    </g>}
  </g>
);
const S19: React.FC = () => {
  const t = useT();
  return (
    <Stage>
      <Push t={t} a={67.83} b={71.87}>
        <RadioRoom t={t} />
        <WallClock x={190} y={620} t={t * 4} r={56} />
        <path d="M 150 900 V 1060" stroke="#2a2a2a" strokeWidth={4} /><path d="M 110 1100 Q 150 1040 190 1100 Z" fill="#2e5a3a" stroke={INK} strokeWidth={4} />
        <At x={470} y={1660} h={980}><Eli variant="radio" blink={blinkAt(t)} look={0.3} /></At>
        <rect x={-100} y={1360} width={W + 200} height={700} fill="#4a2c1a" stroke={INK} strokeWidth={6} />
        <Radio x={520} y={1370} t={t} s={1.05} />
        <path d="M 600 1220 L 650 980" stroke="#3a3a3a" strokeWidth={6} />
        {[0, 1, 2].map((i) => { const u = ((t * 0.9 + i / 3) % 1); return <path key={i} d={`M ${650 - 40 - u * 120} ${980 - u * 60} A ${40 + u * 120} ${40 + u * 120} 0 0 1 ${650 + 40 + u * 120} ${980 - u * 60}`} stroke="#ffd36a" strokeWidth={6} fill="none" opacity={1 - u} />; })}
        <MorseKey x={820} y={1370} press={Math.floor(t * 7) % 3 === 0 ? 1 : 0} />
        {t > 70.6 && <g transform={`translate(300 1060) rotate(-4) scale(${pop(t, 70.65)})`}>
          <rect x={-150} y={-130} width={300} height={260} rx={10} fill="#bcd8e6" stroke={INK} strokeWidth={5} />
          <path d="M -60 -130 L -40 -40 L -70 60 L -90 130 H 150 V -130 Z" fill="#ead8a8" stroke="#8a6a3a" strokeWidth={3} />
          <circle cx={70} cy={-70} r={9} fill="#c4161c" /><T x={90} y={-86} s={20}>دمشق</T>
          <circle cx={-60} cy={60} r={9} fill="#1f4fb4" /><T x={-40} y={96} s={20}>تل‌آویو</T>
          <path d={`M 70 -70 Q 20 0 -60 60`} stroke="#e8a020" strokeWidth={5} strokeDasharray="10 8" fill="none" />
        </g>}
      </Push>
      <TopTitle y={220} o={fade(t, 67.9, 68.5)} text="هر شب، فرستنده‌ی مخفی" s={46} />
    </Stage>
  );
};

// ── S20 January 1965: the Soviet direction finders ───────────────────────────────────────────────────────────────────
const S20: React.FC = () => {
  const t = useT();
  return (
    <Stage>
      <Push t={t} a={71.87} b={76.7}>
        <BG id="s20bg" stops={[[0, "#0a0c18"], [1, "#22243a"]]} />
        <Skyline y={1240} c="#2a2c46" lit={0.9} />
        {[140, 940, 540].map((x) => <g key={x}><path d={`M ${x} 1340 V 1060`} stroke="#3a3a4a" strokeWidth={8} /><circle cx={x} cy={1050} r={18} fill="#ffe28a" /><circle cx={x} cy={1050} r={60} fill="#ffe28a" opacity={0.15} /></g>)}
        <rect x={-100} y={1260} width={W + 200} height={700} fill="#1e202c" />
        {Array.from({ length: 8 }, (_, i) => <rect key={i} x={i * 160 - 40} y={1420} width={90} height={10} fill="#6a6a78" />)}
        <DFTruck x={lin(t, 73.9, 76.7, -300, 520)} y={1300} s={0.55} t={t} />
        <DFTruck x={lin(t, 73.5, 76.7, -400, 700)} y={1440} s={0.95} t={t} />
        <Rain t={t} />
        <YearCard x={540} y={280} k={pop(t, 72.0)} text={`ژانویه‌ی ${fa(1965)}`} s={0.62} dark />
      </Push>
      {t > 75.55 && <g transform={`translate(820 520) scale(${pop(t, 75.6)})`}>
        <rect x={-200} y={-50} width={400} height={96} rx={16} fill="#1a1a1a" stroke="#c4161c" strokeWidth={5} />
        <SovFlag x={-180} y={-30} w={90} />
        <T x={60} y={14} s={38} fill="#fff">ردیابِ شوروی</T>
      </g>}
    </Stage>
  );
};

// ── S21 triangulation on the city grid ───────────────────────────────────────────────────────────────────────────────
const PINS: [number, number, string][] = [[170, 700, "ردیاب ۱"], [930, 820, "ردیاب ۲"], [260, 1300, "ردیاب ۳"]];
const S21: React.FC = () => {
  const t = useT();
  const X = [560, 1020];
  return (
    <Stage>
      <rect width={W} height={H} fill="#0e2a1e" />
      {Array.from({ length: 9 }, (_, i) => Array.from({ length: 15 }, (_, j) => <rect key={`${i}-${j}`} x={20 + i * 122} y={40 + j * 130} width={100} height={106} rx={8} fill="#1e4a32" stroke="#2a6a46" strokeWidth={3} />))}
      <path d="M 560 0 V 1920 M 0 1020 H 1080" stroke="#3a7a54" strokeWidth={26} />
      {PINS.map(([x, y, l], i) => {
        const k = lerp(t, 76.9 + i * 0.15, 77.7 + i * 0.1, 0, 1);
        return (
          <g key={i}>
            {k > 0 && <path d={`M ${x} ${y} L ${x + (X[0] - x) * k} ${y + (X[1] - y) * k}`} stroke="#ffd36a" strokeWidth={5} strokeDasharray="16 10" />}
            <circle cx={x} cy={y} r={20 * pop(t, 76.75 + i * 0.1)} fill="#e2231a" stroke="#fff" strokeWidth={5} />
            <T x={x} y={y + 52} s={26} fill="#ffd36a" o={fade(t, 76.8 + i * 0.1)}>{l}</T>
          </g>
        );
      })}
      {t > 77.85 && <g transform={`translate(${X[0]} ${X[1]}) scale(${pop(t, 77.85)})`}><circle r={90 + Math.sin(t * 10) * 8} fill="#e2231a" opacity={0.2} /><rect x={-40} y={-40} width={80} height={80} fill="#e2231a" stroke="#fff" strokeWidth={5} /></g>}
      <Stamp x={540} y={330} k={fade(t, 77.95, 78.1)} text="پیدا شد" s={58} rot={-8} />
    </Stage>
  );
};

// ── S22–S23 caught in the middle of a message ──────────────────────────────────────────────────────────────────────
const Caught: React.FC<{ burst: boolean }> = ({ burst }) => {
  const t = useT();
  const d = burst ? lerp(t, 79.6, 79.8, 0, 1) : 0;
  const sx = burst ? Math.sin(t * 70) * 14 * cl(1 - (t - 79.6) / 0.6) : 0;
  return (
    <Stage>
      <g transform={`translate(${sx} 0)`}>
        <Push t={t} a={burst ? 79.6 : 78.2} b={burst ? 81 : 79.6} z1={1.04}>
          <RadioRoom t={t} door={d} win={false} />
          {burst && <g opacity={cl((t - 79.68) / 0.25)}>
            <At x={1010} y={1820} h={880}><SyrSoldier seed={0} blink={blinkAt(t, 3)} /></At>
            <At x={860} y={1830} h={920}><SyrOfficer shades mood="stern" talk={Math.sin(t * 12) * 0.5 + 0.5} /></At>
            <At x={700} y={1860} h={880}><SyrSoldier seed={1} blink={blinkAt(t, 2)} /></At>
          </g>}
          <At x={300} y={1660} h={980}><Eli variant="radio" mood={burst ? "scared" : "neutral"} blink={burst ? 0 : blinkAt(t)} look={burst ? 0.8 : 0} wave={burst ? lerp(t, 79.8, 80.1, 0, 0.6) : 0} /></At>
          <rect x={-100} y={1380} width={760} height={700} fill="#4a2c1a" stroke={INK} strokeWidth={6} />
          <Radio x={300} y={1390} t={t} s={0.9} on={burst ? 0.2 : 1} />
          <MorseKey x={520} y={1390} press={!burst && Math.floor(t * 7) % 3 === 0 ? 1 : 0} />
        </Push>
      </g>
      <TopTitle y={220} o={fade(t, 78.25, 78.7)} text="وسطِ ارسالِ پیام" s={46} />
    </Stage>
  );
};
const S22: React.FC = () => <Caught burst={false} />;
const S23: React.FC = () => <Caught burst />;

// ── S24 four months later: Mezzeh prison ──────────────────────────────────────────────────────────────────────────────
const S24: React.FC = () => {
  const t = useT();
  const n = Math.floor(lin(t, 81.0, 81.9, 8, 34));
  return (
    <Stage>
      <rect width={W} height={H} fill="#4a4844" />
      {Array.from({ length: 22 }, (_, j) => Array.from({ length: 9 }, (_, i) => <rect key={`${i}-${j}`} x={(j % 2 ? -60 : 0) + i * 130} y={j * 64} width={124} height={58} fill="#5a5854" stroke="#3a3834" strokeWidth={3} />))}
      <rect x={640} y={420} width={240} height={180} fill="#14182a" stroke={INK} strokeWidth={6} />
      <Moon x={800} y={480} r={26} />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${660 + i * 40} 420 V 600`} stroke="#2a2a2a" strokeWidth={8} />)}
      <path d="M 300 0 L 120 1500 H 900 L 760 0 Z" fill="#fff6d8" opacity={0.08} />
      <g stroke="#e8e4dc" strokeWidth={4} opacity={0.8}>
        {Array.from({ length: n }, (_, i) => { const g = Math.floor(i / 5), r = i % 5, x = 140 + (g % 5) * 90 + r * 15, y = 720 + Math.floor(g / 5) * 90; return r === 4 ? <path key={i} d={`M ${x - 64} ${y + 50} L ${x + 4} ${y + 4}`} /> : <path key={i} d={`M ${x} ${y} V ${y + 56}`} />; })}
      </g>
      <rect x={-100} y={1330} width={W + 200} height={700} fill="#2e2c2a" />
      <rect x={60} y={1290} width={620} height={30} fill="#6a5a44" stroke={INK} strokeWidth={4} />
      <At x={330} y={1760} h={920}><Eli variant="prison" blink={blinkAt(t)} /></At>
      <g transform="translate(470 1370) rotate(-8)"><rect x={-60} y={-40} width={120} height={80} fill="#f4f1ea" stroke={INK} strokeWidth={3} />{[-18, 0, 18].map((y) => <path key={y} d={`M -40 ${y} H 40`} stroke="#8a8a8a" strokeWidth={3} />)}</g>
      <Pill x={540} y={230} k={pop(t, 81.05)} text={`${fa(4)} ماه بعد`} bg="#1a1a1a" fg="#ffcc33" s={44} border="#ffcc33" />
      <T x={540} y={330} s={28} fill="#d8d2c4" o={fade(t, 81.3)}>زندان مزه</T>
    </Stage>
  );
};

// ── S25 Marjeh Square, Damascus ───────────────────────────────────────────────────────────────────────────────────────
const S25: React.FC = () => {
  const t = useT();
  const dark = lerp(t, 85.1, 85.5, 0, 0.6);
  return (
    <Stage>
      <BG id="s25bg" stops={[[0, "#06070e"], [1, "#1a1c2a"]]} />
      <Stars n={30} o={0.5} />
      {Array.from({ length: 8 }, (_, i) => <Building key={i} x={-40 + i * 145} y={1320} w={130} h={260 + ((i * 89) % 200)} c="#262838" lit={0.7} seed={i} />)}
      <g><path d="M 170 1320 V 820" stroke="#c8c4bc" strokeWidth={26} /><path d="M 140 820 L 170 760 L 200 820 Z" fill="#c8c4bc" /><rect x={130} y={1280} width={80} height={40} fill="#a8a49c" /></g>
      <path d="M 960 760 V 640" stroke="#6a6a6a" strokeWidth={4} /><SyFlag x={962} y={640} w={80} t={t} />
      <rect x={-100} y={1320} width={W + 200} height={700} fill="#18182a" />
      <path d="M 420 960 L 760 1460 M 660 960 L 320 1460" stroke="#fff6d8" strokeWidth={60} opacity={0.05} />
      <g stroke="#5a3a22" strokeWidth={14} fill="none"><path d="M 440 1310 V 1000 H 640 V 1310" /><path d="M 420 1310 H 660" /></g>
      <path d="M 560 1000 V 1060" stroke="#d8d2c4" strokeWidth={3} />
      <path d="M 545 1060 Q 560 1050 575 1060 L 580 1170 H 540 Z" fill="#f4f1ea" stroke={INK} strokeWidth={3} />
      {Array.from({ length: 26 }, (_, i) => <g key={i} fill="#0a0a12"><circle cx={(i * 47) % 1120 - 20} cy={1500 + (i % 3) * 50} r={34} /><path d={`M ${(i * 47) % 1120 - 64} ${1590 + (i % 3) * 50} Q ${(i * 47) % 1120 - 20} ${1500 + (i % 3) * 50} ${(i * 47) % 1120 + 24} ${1590 + (i % 3) * 50} V 1960 H ${(i * 47) % 1120 - 64} Z`} /></g>)}
      <rect width={W} height={H} fill="#000" opacity={dark} />
      <g transform={`translate(540 940) scale(${pop(t, 85.2)})`}>
        <rect x={-230} y={-60} width={460} height={110} fill="#0a0a0a" stroke="#c4161c" strokeWidth={6} />
        <rect x={-230} y={36} width={460} height={14} fill="#c4161c" />
        <T x={0} y={18} s={58} fill="#ffcc33">{`${fa(18)} مه ${fa(1965)}`}</T>
      </g>
      <Pill x={540} y={230} k={pop(t, 82.05)} text="میدانِ مرجه، دمشق" bg="#1a1a1a" s={40} border="#d8d2c4" />
    </Stage>
  );
};

// ── S26 1967: Israel takes the Golan ──────────────────────────────────────────────────────────────────────────────────
const S26: React.FC = () => {
  const t = useT();
  const g = lerp(t, 87.9, 88.3, 0, 1);
  return (
    <Stage>
      <Push t={t} a={86.27} b={89.37} z0={1.08} z1={1.0} cy={900}>
        <LevantMap golan={g} t={t} />
        {[0, 0.3].map((d, i) => <Jet key={i} x={lin(t, 86.9 + d, 88.4 + d, -150, 700)} y={lin(t, 86.9 + d, 88.4 + d, 640 + i * 60, 760 + i * 60)} s={0.55} rot={10} />)}
        {g > 0 && <path d={`M 560 1240 L 600 ${1240 - 180 * g}`} stroke="#1f4fb4" strokeWidth={14} strokeLinecap="round" />}
        {g > 0.95 && <path d="M 580 1050 l 44 4 l -30 34 Z" fill="#1f4fb4" />}
      </Push>
      <YearCard x={540} y={260} k={pop(t, 86.3)} text={fa(1967)} s={0.7} />
      <Pill x={540} y={1430} k={pop(t, 87.85)} text="جولان به دستِ اسرائیل" bg="#1f4fb4" s={38} />
    </Stage>
  );
};

// ── S27 his body never came back ─────────────────────────────────────────────────────────────────────────────────────
const S27: React.FC = () => {
  const t = useT();
  return (
    <Stage>
      <Push t={t} a={89.37} b={91.97}>
        <BG id="s27bg" stops={[[0, "#05070f"], [1, "#1c2030"]]} />
        <Stars n={60} />
        <rect x={-100} y={1340} width={W + 200} height={700} fill="#1a1c26" />
        <path d="M 880 640 V 1120" stroke="#8a8a8a" strokeWidth={6} /><SyFlag x={884} y={640} w={120} t={t} />
        <g>{Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${720 + i * 46} 900 V 1340`} stroke="#6a6a72" strokeWidth={10} />)}<rect x={700} y={880} width={320} height={26} fill="#6a6a72" /><rect x={700} y={1100} width={320} height={16} fill="#6a6a72" /></g>
        <rect x={140} y={1230} width={340} height={110} fill="#d8d2c4" stroke={INK} strokeWidth={4} />
        <Portrait x={310} y={1020} w={170} label="الی کوهن"><Eli variant="suit" /></Portrait>
        {Array.from({ length: 7 }, (_, i) => <g key={i} transform={`translate(${170 + i * 46} 1260)`}><rect x={-8} y={-40} width={16} height={40} fill="#f4f1ea" /><ellipse cx={0} cy={-50 + Math.sin(t * 9 + i) * 2} rx={6} ry={11} fill="#ffcc33" /></g>)}
        <At x={560} y={1840} h={820}><Nadia mood="sad" blink={blinkAt(t)} /></At>
      </Push>
      <TopTitle y={220} o={fade(t, 89.45, 90.1)} text="جسدش برنگشت" s={48} />
      <Stamp x={600} y={1130} k={fade(t, 90.65, 90.85)} text="هیچ‌وقت" s={56} rot={-10} />
    </Stage>
  );
};

// ── S28 53 years later: the watch ────────────────────────────────────────────────────────────────────────────────────
const S28: React.FC = () => {
  const t = useT();
  const yrs = Math.round(lin(t, 91.97, 92.7, 13, 53));
  const ws = lerp(t, 92.1, 94.0, 0.6, 0.95);
  return (
    <Stage>
      <rect width={W} height={H} fill="#0c0a0c" />
      <path d="M 460 0 L 160 1700 H 920 L 620 0 Z" fill="#fff6d8" opacity={0.06} />
      <rect x={170} y={1300} width={740} height={700} fill="#2a1c14" />
      <rect x={200} y={720} width={680} height={600} rx={20} fill="#6a1e2a" stroke={INK} strokeWidth={6} />
      <rect x={230} y={750} width={620} height={30} fill="#8a2a3a" opacity={0.6} />
      <Watch x={540} y={1010} s={ws} t={t} />
      <g transform={`translate(540 290) scale(${pop(t, 92.0)})`}>
        <rect x={-210} y={-90} width={420} height={170} rx={14} fill="#111" stroke="#ffcc33" strokeWidth={6} />
        <T x={0} y={4} s={80} fill="#ffcc33">{`${fa(yrs)} سال بعد`}</T>
        <T x={0} y={60} s={36} fill="#f4efe2">{fa(2018)}</T>
      </g>
      <Pill x={540} y={480} k={pop(t, 92.9)} text="ساعتِ مچیِ الی کوهن" bg="#1a1a1a" fg="#ffcc33" s={34} border="#ffcc33" />
      <g transform={`translate(860 1520) rotate(-8) scale(${pop(t, 93.4)})`}>
        <rect x={-150} y={-90} width={300} height={180} fill="#ecd8a0" stroke={INK} strokeWidth={4} />
        <T x={0} y={-30} s={36}>موساد</T>
        <T x={0} y={30} s={26} fill="#4a3a2a">{`عملیاتِ ویژه — ${fa(2018)}`}</T>
      </g>
      {t > 95.6 && <At x={170} y={1920 + (1 - lerp(t, 95.6, 96.3, 0, 1)) * 300} h={620}><Nadia mood="sad" blink={blinkAt(t)} look={0.6} /></At>}
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── captions: measured on the original (start time, text); the longest word is gold ───────────────────────────────────
const CAPS: [number, string][] = [
  [4.83, "الی کوهن،"], [5.6, "یه یهودی متولد"], [7.0, "اسکندریه‌ی مصر"], [8.17, "بود."], [8.37, "اطلاعات اسرائیل بهش"], [9.8, "یه اسم جدید"], [10.7, "داد:"],
  [11.0, "کامل امین ثابت؛"], [12.77, "یه تاجر ثروتمند"], [14.07, "سوری."], [14.6, "اول فرستادنش آرژانتین،"], [16.33, "تا بین سوری‌های"],
  [17.2, "بوئنوس‌آیرس آشنا پیدا"], [18.57, "کنه."], [19.03, "سال ۱۹۶۲،"], [20.7, "با چمدون پر"], [21.77, "از پول،"], [22.37, "وارد دمشق شد."],
  [23.7, "خونه‌ش شد پاتوق"], [24.63, "افسرها و سیاستمدارها؛"], [26.3, "مهمونی،"], [27.07, "هدیه،"], [27.73, "و قرض بی‌حساب."], [29.03, "توی مهمونی‌هاش،"],
  [30.03, "افسرها راحت از"], [31.1, "نقشه‌های جنگی حرف"], [32.27, "می‌زدن."], [32.97, "زن و ۳"], [33.47, "تا بچه‌ش توی"], [34.13, "اسرائیل بودن؛"],
  [35.03, "زنش فکر می‌کرد"], [35.8, "اون برای وزارت"], [36.87, "دفاع خرید می‌کنه."], [38.03, "هر چند ماه"], [38.63, "یه بار،"], [39.13, "مخفیانه برمی‌گشت خونه؛"],
  [40.8, "و دوباره می‌شد"], [41.73, "کامل امین ثابت."], [43.1, "سال ۱۹۶۳،"], [44.77, "حزب بعث کودتا"], [45.9, "کرد؛"], [46.27, "و دوست‌هاش رسیدن"],
  [47.33, "به قدرت."], [48.13, "می‌گن حتا اسمش"], [49.27, "برای معاونت وزارت"], [50.83, "دفاع مطرح شد."], [52.1, "اونقدر بهش اعتماد"], [53.33, "داشتن،"],
  [53.9, "که بردنش بالای"], [55.03, "بلندی‌های جولان،"], [56.13, "کنار سنگرها."], [57.3, "می‌گن پیشنهاد داد"], [58.3, "کنار هر سنگر"], [59.57, "درخت اکالیپتوس بکارن،"],
  [61.13, "تا سربازها سایه"], [62.2, "داشته باشن."], [63.1, "و همون درخت‌ها،"], [64.13, "بعدها شدن نشونه‌ی"], [65.5, "سنگرها برای خلبان‌های"], [67.07, "اسرائیلی."],
  [67.8, "هر شب،"], [68.37, "با یه فرستنده‌ی"], [69.3, "مخفی،"], [69.97, "پیام‌هاش رو به"], [70.7, "تل‌آویو می‌فرستاد."], [71.83, "ولی ژانویه‌ی ۱۹۶۵،"],
  [74.43, "سوری‌ها با دستگاه‌های"], [75.6, "ردیابی شوروی،"], [76.7, "سیگنالش رو پیدا"], [77.6, "کردن."], [78.2, "وسط ارسال پیام،"], [79.63, "ریختن توی خونه‌ش."],
  [81.0, "۴ ماه بعد،"], [81.97, "توی میدون مرجه‌ی"], [83.13, "دمشق،"], [83.83, "جلوی چشم مردم،"], [85.2, "اعدامش کردن."], [86.23, "۲ سال بعد،"],
  [87.1, "اسرائیل بلندی‌های جولان"], [88.57, "رو گرفت."], [89.37, "جسدش هیچ‌وقت به"], [90.63, "اسرائیل برنگشت."], [91.93, "۵۳ سال بعد،"], [93.43, "موساد فقط ساعت"],
  [94.57, "مچیش رو پیدا"], [95.33, "کرد و برگردوند."],
];
const clean = (w: string) => w.replace(/[«»،.:؟!؛…]/g, "");
const CHUNKS = CAPS.map(([a, s], i) => {
  const words = s.split(" ");
  const key = words.reduce((k, w, j) => (clean(w).length > clean(words[k]).length ? j : k), 0);
  const nx = i + 1 < CAPS.length ? CAPS[i + 1][0] : V23_LEN;
  return { a, b: Math.min(nx, a + 2.6), words, key };
});
const Captions: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const c = CHUNKS.find((k) => t >= k.a && t < k.b);
  if (!c) return null;
  const p = interpolate(t - c.a, [0, 0.12], [0.86, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 300 }}>
      <div style={{ direction: "rtl", fontFamily: FONT_NUM, fontSize: 58, lineHeight: 1.25, textAlign: "center", padding: "0 120px", whiteSpace: "nowrap", transform: `scale(${p})`,
        WebkitTextStroke: "9px #000", paintOrder: "stroke fill", textShadow: "0 5px 0 rgba(0,0,0,0.4)" }}>
        {c.words.map((w, i) => <span key={i} style={{ color: i === c.key ? "#ffcc33" : "#ffffff" }}>{w}{i < c.words.length - 1 ? " " : ""}</span>)}
      </div>
    </AbsoluteFill>
  );
};

const SCENE_LIST: React.FC[] = [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28];
const fr = (s: number) => Math.round(s * FPS);
export const V23: React.FC<{ withAudio: boolean }> = ({ withAudio }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENE_LIST.map((C, i) => <Sequence key={i} from={fr(CUTS[i])} durationInFrames={Math.max(1, fr(CUTS[i + 1]) - fr(CUTS[i]))}><SceneStart.Provider value={fr(CUTS[i]) / FPS}><C /></SceneStart.Provider></Sequence>)}
    <Captions />
    {withAudio && <Audio src={staticFile("vo23/narration.mp3")} />}
  </AbsoluteFill>
);
// unused imports guard
export const _v23 = { Badge, INK };
