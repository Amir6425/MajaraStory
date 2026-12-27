import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { Bashar, Fighter, SyriaFlag } from "../characters/SyriaCast";
import { HafezX } from "../characters/HamaCast";
import { Child, Guard, Lady, Mother, Prisoner, Rescuer, Son } from "../characters/SaydnayaCast";
import { At, Cam, Counter, Crop, Flash, Stage, Stamp, Txt, Vignette } from "../v17/Video";
import { PhotoFrame } from "../v16/Video";
import { Technical } from "../v08/props";
import { CellInterior, Corridor, CourtDesk, IronPress, NightTruck, PhotoSmall, PrisonGate, PrisonIso, SaltRoom, Damascus, Calendar } from "./props";
import { AUDIO_LEN, LE, LINES, LS, NAR_END, ORDER, WORDS } from "./words-v2";

// Video 32 — «صیدنایا، کشتارگاهِ انسان». Not an Iranian subject: Gregorian years. Instagram cut (the ready follow end card
// and the MajaraStory watermark are added after the render). Narration: Peyman, take A, house rhythm
// (tools/narration/build-say.py). One scene per narrated line, cut on the word (WORDS[i][0] = start of word i,
// LINES[k] = first word of line k). The caption band (y 1490–1670) is kept clear of key action; framed photos show
// the whole head and shoulders, characters are never zoomed into.

const W = 1080, H = 1920, FPS = 30;
const INK = "#1d1512";
const GOLD = "#d8b048";
const TAIL = 0.5;
export const V32_FRAMES = Math.round((AUDIO_LEN + TAIL) * FPS);
const fr = (t: number) => Math.min(V32_FRAMES, Math.round(t * FPS));
const wn = (i: number) => WORDS[i][0];
const cutN = (n: number) => (n === 0 ? 0 : Math.max(WORDS[n - 1][1] + 0.04, WORDS[n][0] - 0.03));
const cl = (k: number) => LS[k];
const ce = (k: number) => LE[k];
const T0 = V32_FRAMES / FPS;
const SceneStart = React.createContext(0);
const useT = () => React.useContext(SceneStart) + useCurrentFrame() / FPS;
const ease = Easing.bezier(0.45, 0, 0.25, 1);
const lin = (t: number, a: number, b: number, v0: number, v1: number) => interpolate(t, [a, Math.max(b, a + 0.01)], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
const lerp = (t: number, a: number, b: number, v0: number, v1: number) => interpolate(t, [a, Math.max(b, a + 0.01)], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
const pop = (t: number, a: number, d = 0.35) => interpolate(t, [a, a + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.back(1.8)) });
const fade = (t: number, a: number, d = 0.3) => lin(t, a, a + d, 0, 1);
const blinkAt = (t: number, seed = 0) => { const k = (t * 30 + seed * 37) % 110; return k < 5 ? 1 - Math.abs(k - 2.5) / 2.5 : 0; };
const talkAt = (t: number) => ((Math.sin(t * 19) + 1) / 2) * (0.6 + 0.4 * Math.sin(t * 7.3));
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const fa = (n: number) => n.toLocaleString("fa-IR").replace(/٬/g, "");
const shake = (t: number, a: number, d = 0.35, amp = 14) => (t > a && t < a + d ? Math.sin(t * 95) * amp * (1 - (t - a) / d) : 0);
// a walk: position, the bob and a small sway, plus the leg phase for rigs with legs (step)
const walk = (t: number, t0: number, t1: number, x0: number, x1: number, rate = 8) => {
  const moving = t > t0 && t < t1;
  const ph = (Math.min(Math.max(t, t0), t1) - t0) * rate;
  return { x: x0 + (x1 - x0) * lin(t, t0, t1, 0, 1), bob: moving ? -Math.abs(Math.sin(ph)) * 9 : 0, rot: moving ? Math.sin(ph) * 1.6 : 0, step: moving ? ph : undefined };
};

// ── shared pieces ────────────────────────────────────────────────────────────────────────────────────────────────
const BG: React.FC<{ id: string; stops: [number, string][] }> = ({ id, stops }) => (
  <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{stops.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}</linearGradient></defs><rect x={-600} y={-600} width={W + 1200} height={H + 1200} fill={`url(#${id})`} /></g>
);
const Label: React.FC<{ x: number; y: number; k: number; text: string; bg?: string; fg?: string; s?: number; rot?: number }> = ({ x, y, k, text, bg = "#111", fg = "#ffcc33", s = 50, rot = 0 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
    <rect x={-(text.length * s * 0.29 + 36)} y={-s * 0.88} width={text.length * s * 0.58 + 72} height={s * 1.5} rx={s * 0.36} fill={bg} stroke={fg} strokeWidth={5} opacity={0.95} />
    <Txt x={0} y={s * 0.28} s={s} fill={fg}>{text}</Txt>
  </g>
) : null;
const DateTag: React.FC<{ x: number; y: number; k: number; text: string }> = ({ x, y, k, text }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-text.length * 15 - 40} y={-52} width={text.length * 30 + 80} height={88} rx={12} fill="#111" stroke="#ffcc33" strokeWidth={5} opacity={0.94} />
    <rect x={-text.length * 15 - 40} y={28} width={text.length * 30 + 80} height={10} fill="#b01c22" />
    <Txt x={0} y={10} s={50} fill="#ffcc33">{text}</Txt>
  </g>
) : null;
const Info: React.FC<{ x: number; y: number; k: number; head: string; body: string; w?: number }> = ({ x, y, k, head, body, w = 880 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k})`} opacity={Math.min(1, k * 1.5)}>
    <rect x={-w / 2} y={-70} width={w} height={150} rx={22} fill="#111" opacity={0.9} stroke={GOLD} strokeWidth={5} />
    <rect x={w / 2 - 22} y={-70} width={22} height={150} rx={6} fill="#b01c22" />
    <Txt x={0} y={-14} s={40} fill="#ffcc33">{head}</Txt>
    <Txt x={0} y={46} s={31} fill="#fff">{body}</Txt>
  </g>
) : null;
const Defs: React.FC = () => (
  <defs>
    <filter id="v32soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8" /></filter>
    <filter id="v32glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40" /></filter>
    <filter id="v32grey"><feColorMatrix type="saturate" values="0.1" /></filter>
    <radialGradient id="v32torch" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#fff6d0" stopOpacity={0.55} /><stop offset="1" stopColor="#fff6d0" stopOpacity={0} /></radialGradient>
  </defs>
);
const Glow: React.FC<{ x: number; y: number; r: number; c: string; o?: number }> = ({ x, y, r, c, o = 0.5 }) => <circle cx={x} cy={y} r={r} fill={c} opacity={o} filter="url(#v32glow)" />;
const Stars: React.FC<{ n?: number; h?: number; t?: number; o?: number }> = ({ n = 80, h = 900, t = 0, o = 1 }) => <g opacity={o}>{Array.from({ length: n }, (_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 50) * h} r={1.2 + rnd(i + 9) * 2.4} fill="#fff" opacity={0.35 + 0.5 * Math.abs(Math.sin(t * 1.5 + i))} />)}</g>;
const Dust: React.FC<{ t: number; x: number; y: number; w: number; h: number; o?: number; c?: string }> = ({ t, x, y, w, h, o = 0.6, c = "#fff6d8" }) => (
  <g>{Array.from({ length: 36 }, (_, i) => <circle key={i} cx={x + rnd(i) * w + Math.sin(t * 0.8 + i) * 12} cy={y + ((rnd(i + 3) * h + t * 14) % h)} r={1.5 + rnd(i + 6) * 2.5} fill={c} opacity={o * (0.4 + 0.6 * Math.abs(Math.sin(t + i)))} />)}</g>
);
const Moon: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 50 }) => <g><circle cx={x} cy={y} r={r * 3} fill="#dfe8ff" opacity={0.07} /><circle cx={x} cy={y} r={r * 1.6} fill="#dfe8ff" opacity={0.1} /><circle cx={x} cy={y} r={r} fill="#f2f0e4" /></g>;
const Hills: React.FC<{ y: number; c1: string; c2: string }> = ({ y, c1, c2 }) => (
  <g>
    <path d={`M -200 ${y} L -60 ${y - 230} L 120 ${y - 140} L 300 ${y - 300} L 470 ${y - 170} L 640 ${y - 330} L 820 ${y - 190} L 980 ${y - 280} L 1280 ${y - 120} V ${y + 40} H -200 Z`} fill={c1} />
    <path d={`M -200 ${y + 20} C 100 ${y - 120} 300 ${y - 60} 520 ${y - 110} S 900 ${y - 60} 1280 ${y - 90} V ${y + 80} H -200 Z`} fill={c2} />
  </g>
);
// the bare bulb on its cord, swinging a little
const Bulb: React.FC<{ x: number; y: number; t: number; len?: number; o?: number }> = ({ x, y, t, len = 260, o = 1 }) => {
  const a = Math.sin(t * 1.3) * 4;
  return (
    <g transform={`rotate(${a} ${x} ${y})`}>
      <path d={`M ${x} ${y} V ${y + len}`} stroke="#111" strokeWidth={4} />
      <circle cx={x} cy={y + len + 18} r={170} fill="#fff2b0" opacity={0.08 * o} />
      <circle cx={x} cy={y + len + 18} r={20} fill="#fff2b0" opacity={(0.85 + 0.15 * Math.sin(t * 23)) * o} />
    </g>
  );
};
// a small figure for the crowds (feet at 0, ~110 tall at s = 1)
const Mini: React.FC<{ x: number; y: number; s: number; side: "army" | "rebel" | "civ" | "woman" | "prisoner"; ph?: number; seed?: number; flip?: boolean; photo?: boolean }> = ({ x, y, s, side, ph, seed = 0, flip, photo }) => {
  const sw = ph === undefined ? 0 : Math.sin(ph) * 12;
  const coat = side === "army" ? "#5e6040" : side === "rebel" ? ["#4a4038", "#3a4048", "#5a4a3a"][seed % 3] : side === "woman" ? ["#1e1c22", "#2a2626", "#3a2e36"][seed % 3] : side === "prisoner" ? "#8a8676" : ["#7a5a4a", "#3a5a7a", "#6a6a6a", "#8a6a3a"][seed % 4];
  const skin = ["#d2a27c", "#c08a62", "#b07a58"][seed % 3];
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d={`M -6 -42 L ${-8 + sw * 0.5} 0 M 6 -42 L ${8 - sw * 0.5} 0`} stroke={side === "army" ? "#4a4c32" : "#2a2622"} strokeWidth={8} strokeLinecap="round" />
      {side === "woman" ? <path d="M -18 -82 C -22 -50 -24 -20 -22 -4 L 22 -4 C 24 -20 22 -50 18 -82 Z" fill={coat} stroke={INK} strokeWidth={2.5} /> : <path d="M -16 -80 C -18 -64 -16 -50 -18 -38 L 18 -38 C 16 -50 18 -64 16 -80 Z" fill={coat} stroke={INK} strokeWidth={2.5} />}
      <circle cx={0} cy={-92} r={11} fill={skin} stroke={INK} strokeWidth={2.5} />
      {side === "woman" && <path d="M -14 -88 C -16 -112 16 -112 14 -88 C 14 -80 12 -76 10 -74 C 8 -90 -8 -90 -10 -74 C -12 -76 -14 -80 -14 -88 Z" fill="#141216" />}
      {side === "army" && <path d="M -14 -94 C -14 -112 14 -112 14 -94 L 16 -92 L -16 -92 Z" fill="#4e5034" stroke={INK} strokeWidth={2} />}
      {side === "rebel" && <path d="M -10 -88 C -8 -76 8 -76 10 -88 C 6 -84 -6 -84 -10 -88 Z" fill="#1e1a16" />}
      {side === "civ" && <path d="M -11 -98 C -10 -106 10 -106 11 -98 Z" fill="#2a2420" />}
      {photo && <g><rect x={-14} y={-76} width={28} height={34} fill="#c8a868" stroke={INK} strokeWidth={2} /><rect x={-10} y={-72} width={20} height={26} fill="#b8c4c8" /><circle cx={0} cy={-63} r={5} fill="#d8b08a" /></g>}
    </g>
  );
};
// a side-view jet airliner (nose to +x), stairs at the front door when parked
const Airliner: React.FC<{ x: number; y: number; s?: number; t: number; lights?: boolean; rot?: number }> = ({ x, y, s = 1, t, lights = true, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -520 -150 L -600 -330 L -540 -330 L -420 -170 Z" fill="#e8ecf0" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -560 -320 L -520 -320 L -470 -250 L -510 -250 Z" fill="#d52b1e" />
    <path d="M -566 -330 L -526 -330 L -520 -320 L -560 -320 Z" fill="#fff" /><path d="M -546 -300 L -506 -300 L -496 -285 L -536 -285 Z" fill="#0039a6" />
    <path d="M -560 -120 C -560 -170 -520 -190 -440 -190 L 420 -190 C 520 -190 600 -150 620 -110 C 600 -70 540 -50 420 -50 L -440 -50 C -520 -50 -560 -70 -560 -120 Z" fill="#f2f4f6" stroke={INK} strokeWidth={6} />
    <path d="M -560 -110 H 618" stroke="#2a5aa8" strokeWidth={10} />
    {Array.from({ length: 26 }, (_, i) => <rect key={i} x={-420 + i * 32} y={-158} width={14} height={20} rx={5} fill={lights ? "#ffe8a0" : "#2a3a4a"} stroke={INK} strokeWidth={1.5} />)}
    <path d="M 540 -170 L 590 -150 L 560 -136 L 528 -150 Z" fill="#1a2a3a" />
    <rect x={430} y={-170} width={36} height={100} rx={6} fill="#dfe3e8" stroke={INK} strokeWidth={3} />
    {[-480, -400].map((ex) => <g key={ex}><rect x={ex - 60} y={-200} width={140} height={46} rx={20} fill="#d8dce0" stroke={INK} strokeWidth={4} /><ellipse cx={ex + 80} cy={-177} rx={6} ry={20} fill="#333" /></g>)}
    <path d="M -120 -80 L -260 40 L -180 40 L 40 -80 Z" fill="#d0d4d8" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    {[-40, 380].map((wx) => <g key={wx}><path d={`M ${wx} -52 V 0`} stroke="#333" strokeWidth={10} /><circle cx={wx} cy={10} r={18} fill="#141414" /></g>)}
    {lights && <circle cx={-560} cy={-330} r={8} fill="#ff3030" opacity={0.5 + 0.5 * Math.sin(t * 8)} />}
  </g>
);
// the stairs truck at the airliner's door
const AirStairs: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 0 L 300 -300 L 330 -300 L 330 0 Z" fill="#c8ccd0" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${i * 25} ${-i * 25} h 30`} stroke="#5a5e62" strokeWidth={5} />)}
    <path d="M 0 -70 L 300 -370" stroke="#8a8e92" strokeWidth={6} />
    <rect x={-20} y={-20} width={380} height={30} rx={6} fill="#e8b830" stroke={INK} strokeWidth={4} />
    {[30, 300].map((wx) => <circle key={wx} cx={wx} cy={14} r={18} fill="#141414" />)}
  </g>
);

// ── hook title ───────────────────────────────────────────────────────────────────────────────────────────────────
const HOOK: { w: string; i: number; gold?: boolean }[][] = [
  [{ w: "زندانِ", i: 0 }, { w: "بشار", i: 1, gold: true }, { w: "اسد،", i: 2, gold: true }],
  [{ w: "کشتارگاهِ", i: 3, gold: true }, { w: "انسان", i: 4 }],
];
const HookTitle: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 200 }}>
      <div style={{ direction: "rtl", fontFamily: FONT_NUM, fontSize: 92, lineHeight: 1.2, textAlign: "center", WebkitTextStroke: "12px #000", paintOrder: "stroke fill", textShadow: "0 6px 0 rgba(0,0,0,0.35)" }}>
        {HOOK.map((ln, li) => (
          <div key={li}>
            {ln.map(({ w, i, gold }) => {
              const k = Math.min(1, Math.max(0, (t - wn(i) + 0.06) / 0.14));
              return <span key={i} style={{ color: gold ? (i === 3 ? "#ff4a3a" : "#ffcc33") : "#fff", opacity: k, display: "inline-block", transform: `scale(${0.85 + 0.15 * k})` }}>{w}{"\u00a0"}</span>;
            })}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ── S0 «زندانِ بشار اسد، کشتارگاهِ انسان.» — night over the Qalamoun: the walled compound on its hill, searchlights
// sweeping from the towers. On «بشار» Bashar rises out of the dark behind the hills like a giant shadow over his
// prison — head and shoulders, lit red from below, cold stare; the searchlight beams cross in front of him. On
// «کشتارگاه» the frame pulses red and the tower lamps flare; razor wire drifts across the foreground.
const S0: React.FC = () => {
  const t = useT();
  const red = t > wn(3) - 0.05 ? Math.max(0, 1 - (t - wn(3)) / 1.2) : 0;
  const rise = lerp(t, wn(1) - 0.25, wn(2) + 0.2, 0, 1);
  return (
    <Stage>
      <Defs />
      <Cam z={lerp(t, 0, ce(0), 1.0, 1.05)} cy={1100}>
        <BG id="s0" stops={[[0, "#03050e"], [0.55, "#0e1430"], [1, "#2a2a44"]]} />
        <Stars t={t} h={760} o={1 - rise * 0.5} />
        {/* the giant over the prison */}
        <g opacity={rise}>
          <defs><radialGradient id="s0rg"><stop offset="0" stopColor="#c01818" stopOpacity={0.55 + red * 0.35} /><stop offset="0.6" stopColor="#c01818" stopOpacity={0.25 + red * 0.2} /><stop offset="1" stopColor="#c01818" stopOpacity={0} /></radialGradient></defs>
          <circle cx={540} cy={860} r={560} fill="url(#s0rg)" />
          <g transform={`translate(0 ${(1 - rise) * 90})`}>
            <At x={540} y={1600} h={1300}><Bashar variant="power" mood="stern" blink={blinkAt(t, 1)} look={0} /></At>
          </g>
        </g>
        <Hills y={1330} c1="#0e1424" c2="#161c2e" />
        <rect x={-100} y={1380} width={1300} height={400} fill="#0c1020" />
        <PrisonIso x={540} y={1400} s={0.78} t={t} night={0.9} beams />
      </Cam>
      <g transform={`translate(${-lin(t, 0, 3.2, 0, 60)} 0)`}>
        <rect x={-100} y={1440} width={1300} height={500} fill="#05070c" />
        {[-60, 260, 580, 900, 1220].map((px) => <rect key={px} x={px} y={1260} width={18} height={300} fill="#0a0c12" />)}
        {Array.from({ length: 18 }, (_, i) => <ellipse key={i} cx={-40 + i * 76} cy={1300} rx={46} ry={40} fill="none" stroke="#2a3040" strokeWidth={5} />)}
        {Array.from({ length: 4 }, (_, k) => <path key={k} d={`M -100 ${1340 + k * 34} H 1300`} stroke="#1a1e28" strokeWidth={4} />)}
      </g>
      <rect width={W} height={H} fill="#d01010" opacity={red * 0.32} style={{ mixBlendMode: "multiply" } as React.CSSProperties} />
      <Vignette o={0.65} />
    </Stage>
  );
};

// ── S1 «صیدنایا؛ یه زندانِ نظامی، روی یه تپه، نیم ساعت بالاتر از دمشق.» — late afternoon in the Qalamoun hills: the prison
// on its bare hilltop; on «نیم ساعت» the camera rides the road down past olive terraces to Damascus, a jeep climbing.
const S1: React.FC = () => {
  const t = useT();
  const a = cl(1), pan0 = wn(12) - 0.1;
  const pan = lerp(t, pan0, wn(16) + 0.2, 0, 1);
  const route = lin(t, pan0, wn(16) + 0.2, 0, 1);
  // road as a cubic from the gate (540, 1180) down to Damascus (520, 2860)
  const P = [[600, 1210], [980, 1700], [80, 2250], [520, 2900]];
  const bz = (u: number) => { const v = 1 - u; return [0, 1].map((d) => v * v * v * P[0][d] + 3 * v * v * u * P[1][d] + 3 * v * u * u * P[2][d] + u * u * u * P[3][d]); };
  const car = bz(1 - lin(t, a, ce(1), 0.15, 0.75));
  const carN = bz(1 - lin(t, a, ce(1), 0.15, 0.75) - 0.01);
  const ang = (Math.atan2(carN[1] - car[1], carN[0] - car[0]) * 180) / Math.PI;
  return (
    <Stage>
      <Defs />
      <g transform={`translate(0 ${-pan * 1450})`}>
        <BG id="s1" stops={[[0, "#7aa8d8"], [0.25, "#e8c49a"], [0.5, "#d8b080"], [1, "#a88a5a"]]} />
        <Glow x={880} y={380} r={220} c="#ffd8a0" o={0.6} />
        <Hills y={900} c1="#9a8a7a" c2="#b09a78" />
        <rect x={-100} y={880} width={1300} height={2400} fill="#b89c70" />
        {/* olive terraces on the slopes */}
        {Array.from({ length: 16 }, (_, r) => <path key={r} d={`M -40 ${1500 + r * 90} C 300 ${1460 + r * 90} 700 ${1540 + r * 90} 1120 ${1490 + r * 90}`} stroke="#a08458" strokeWidth={4} fill="none" />)}
        {Array.from({ length: 70 }, (_, i) => <g key={i} transform={`translate(${rnd(i) * 1080} ${1450 + rnd(i + 3) * 1300})`}><path d="M 0 0 V -16" stroke="#5a4028" strokeWidth={4} /><circle cy={-24} r={14} fill="#6a7a44" stroke="#3a4424" strokeWidth={2} /></g>)}
        <path d={`M ${P[0][0]} ${P[0][1]} C ${P[1][0]} ${P[1][1]} ${P[2][0]} ${P[2][1]} ${P[3][0]} ${P[3][1]}`} stroke="#6a6458" strokeWidth={36} fill="none" />
        <path d={`M ${P[0][0]} ${P[0][1]} C ${P[1][0]} ${P[1][1]} ${P[2][0]} ${P[2][1]} ${P[3][0]} ${P[3][1]}`} stroke="#e8e0c8" strokeWidth={3} strokeDasharray="16 18" fill="none" />
        <path d={`M ${P[0][0]} ${P[0][1]} C ${P[1][0]} ${P[1][1]} ${P[2][0]} ${P[2][1]} ${P[3][0]} ${P[3][1]}`} stroke="#ffcc33" strokeWidth={10} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - route} opacity={0.9} />
        <PrisonIso x={540} y={1010} s={0.78} t={t} />
        {/* the jeep climbing (nose up the road) */}
        <g transform={`translate(${car[0]} ${car[1]}) rotate(${ang})`}><rect x={-34} y={-16} width={68} height={32} rx={6} fill="#4a5a3a" stroke={INK} strokeWidth={3} /><rect x={-8} y={-12} width={24} height={24} fill="#2a3440" /></g>
        <rect x={-100} y={2900} width={1300} height={700} fill="#8a7a5e" />
        <Damascus y={2960} lit={0.5} />
      </g>
      <Label x={540} y={360} k={pop(t, a + 0.05) * (1 - fade(t, pan0, 0.3))} text="صیدنایا" s={66} />
      <Info x={540} y={560} k={pop(t, wn(8) - 0.05) * (1 - fade(t, pan0, 0.3))} head="زندانِ نظامیِ صیدنایا" body="روی تپه‌ای در کوه‌های قلمون" />
      <Label x={540} y={360} k={pop(t, wn(16) - 0.05)} text="دمشق" s={66} />
      <g opacity={fade(t, pan0 + 0.3)}><Counter x={540} y={600} k={pop(t, pan0 + 0.3)} value="۳۰ کیلومتر" label="تا مرکزِ دمشق" s={0.8} /></g>
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S2 «سالِ ۱۹۸۷، زندان رو حافظ اسد، پدرِ بشار ساخت.» — 1987, the building site: the walls and the red wings rise out
// of the ground, a tower crane swings a load, trucks of cement; Hafez in his suit on the right inspects the plans; on
// «پدرِ بشار» a photo of young Bashar pops in.
const S2: React.FC = () => {
  const t = useT();
  const a = cl(2), b = ce(2);
  const build = lerp(t, a, b - 0.3, 0.12, 1);
  const crane = Math.sin(t * 0.7) * 18;
  const hp = walk(t, wn(25) - 0.4, wn(27) + 0.2, 1180, 860, 7);
  return (
    <Stage>
      <Defs />
      <Cam z={lerp(t, a, b, 1.0, 1.06)} cy={1100}>
        <BG id="s2" stops={[[0, "#86b4dc"], [0.6, "#f0dcb8"], [1, "#d8bc90"]]} />
        <Hills y={820} c1="#a89a88" c2="#bca88a" />
        <rect x={-100} y={800} width={1300} height={1300} fill="#c0a47a" />
        <PrisonIso x={540} y={960} s={0.9} t={t} build={build} />
        {/* the tower crane */}
        <g transform="translate(190 1080)">
          <rect x={-14} y={-620} width={28} height={620} fill="none" stroke="#e8b830" strokeWidth={6} />
          {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M -14 ${-i * 44} L 14 ${-(i + 1) * 44}`} stroke="#e8b830" strokeWidth={4} />)}
          <g transform={`rotate(${crane} 0 -620)`}>
            <path d="M -140 -620 H 460" stroke="#e8b830" strokeWidth={14} />
            <rect x={-160} y={-640} width={60} height={40} fill="#6a6a6a" stroke={INK} strokeWidth={3} />
            <path d={`M 380 -620 V ${-420 + Math.sin(t * 1.4) * 20}`} stroke="#222" strokeWidth={3} />
            <rect x={340} y={-420 + Math.sin(t * 1.4) * 20} width={80} height={34} fill="#9a9488" stroke={INK} strokeWidth={3} />
          </g>
          <rect x={-30} y={-660} width={60} height={40} fill="#e8b830" stroke={INK} strokeWidth={3} />
        </g>
        <Dust t={t} x={200} y={900} w={700} h={300} o={0.45} c="#f0dcb0" />
        {/* workers with barrows */}
        {[0, 1, 2].map((i) => { const wx = 140 + ((t * 70 + i * 260) % 760); return <Mini key={i} x={wx} y={1320 + i * 24} s={0.9} side="civ" ph={t * 9 + i} seed={i} />; })}
        {/* the plans table */}
        <g transform="translate(700 1440)"><rect x={-130} y={-120} width={260} height={16} fill="#6a4a2a" stroke={INK} strokeWidth={3} /><path d="M -110 -104 V 0 M 110 -104 V 0" stroke="#5a3e22" strokeWidth={10} /><rect x={-120} y={-132} width={220} height={14} fill="#3a6aa8" stroke={INK} strokeWidth={2} transform="rotate(-3)" /></g>
        <At x={hp.x} y={1448 + hp.bob} h={640} rot={hp.rot} flip><HafezX variant="suit" mood="stern" blink={blinkAt(t, 2)} /></At>
      </Cam>
      <DateTag x={540} y={330} k={pop(t, wn(18) - 0.05)} text="۱۹۸۷" />
      <Label x={540} y={470} k={pop(t, wn(27) - 0.05)} text="حافظ اسد" s={52} />
      {t > wn(29) - 0.1 && (
        <PhotoFrame x={250} y={560} w={210} h={250} k={pop(t, wn(29) - 0.1)} rot={-4} label="پسرش، بشار" labelSize={36}>
          <rect width={210} height={250} fill="#8aa0b8" />
          <Crop x={0} y={0} w={210} h={250} vy={30} vh={620}><Bashar variant="young" blink={blinkAt(t, 5)} /></Crop>
        </PhotoFrame>
      )}
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S3 «دو تا ساختمون داشت: سفید، برای نظامی‌ها؛ و قرمز، برای مخالف‌ها.» — the compound from above; on «سفید» the camera
// glides to the white L block (soldiers), on «قرمز» to the red star (political prisoners).
const S3: React.FC = () => {
  const t = useT();
  const a = cl(3), w1 = wn(36) - 0.1, w2 = wn(40) - 0.1;
  const hl = t > w2 ? "red" : t > w1 ? "white" : undefined;
  const cx = lerp(t, w1, w1 + 0.5, 540, 540 + 240 * 0.92) + lerp(t, w2, w2 + 0.5, 0, (-90 - 240) * 0.92);
  const z = lerp(t, a, w1 + 0.5, 1.0, 1.45);
  return (
    <Stage>
      <Defs />
      <Cam z={z} cx={cx} cy={960}>
        <g transform={`translate(${540 - cx} 0)`}>
          <BG id="s3" stops={[[0, "#9ab8d8"], [0.3, "#c8b898"], [1, "#9a8a64"]]} />
          <PrisonIso x={540} y={960} s={0.92} t={t} highlight={hl} />
        </g>
      </Cam>
      <Label x={540} y={360} k={pop(t, a + 0.05) * (1 - fade(t, w1 - 0.1, 0.2))} text="دو ساختمان" s={60} />
      <g opacity={t < w2 ? 1 : 1 - fade(t, w2 - 0.05, 0.15)}>
        <Label x={540} y={360} k={pop(t, w1)} text="ساختمانِ سفید" bg="#f2eee4" fg="#1a1410" s={58} />
        <Info x={540} y={1300} k={pop(t, w1 + 0.25)} head="سربازها و نظامی‌ها" body="سربازهای خاطی و افسرهای مظنون" w={760} />
      </g>
      <Label x={540} y={360} k={pop(t, w2)} text="ساختمانِ قرمز" bg="#8a2a20" fg="#fff" s={58} />
      <Info x={540} y={1300} k={pop(t, w2 + 0.25)} head="مخالف‌ها" body="زندانی‌های سیاسی و معترض‌ها" w={760} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S4 «ساختمونِ قرمز شکلِ یه ستاره‌ی سه‌پَر بود؛ وسطش یه برج، که نگهبان‌ها از اونجا همه‌جا رو می‌دیدن.» — a blueprint:
// the three wings are drawn line by line, the central tower rises, and from it three cones of sight sweep the wings.
const S4: React.FC = () => {
  const t = useT();
  const a = cl(4), tw = wn(50) - 0.1, gd = wn(54) - 0.1;
  const CX = 540, CY = 930;
  const draw = lerp(t, a + 0.1, wn(48) + 0.2, 0, 1);
  const tower = pop(t, tw, 0.5);
  const sweep = t > gd ? (t - gd) * 1.6 : 0;
  const wingPath = (ang: number) => { const r = (ang * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r); const P = (x: number, y: number) => `${CX + x * c - y * s} ${CY + x * s + y * c}`; return `M ${P(80, -62)} L ${P(420, -62)} L ${P(420, 62)} L ${P(80, 62)}`; };
  return (
    <Stage>
      <Defs />
      <rect width={W} height={H} fill="#0e2a4a" />
      {Array.from({ length: 28 }, (_, i) => <path key={`v${i}`} d={`M ${i * 40} 0 V 1920`} stroke="#2a4a70" strokeWidth={i % 5 ? 1 : 2.5} />)}
      {Array.from({ length: 49 }, (_, i) => <path key={`h${i}`} d={`M 0 ${i * 40} H 1080`} stroke="#2a4a70" strokeWidth={i % 5 ? 1 : 2.5} />)}
      <g opacity={0.92}>
        {[-90, 30, 150].map((ang) => (
          <g key={ang}>
            <path d={wingPath(ang)} fill="none" stroke="#e8f0ff" strokeWidth={7} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - draw} />
            {/* cells along the wing */}
            {Array.from({ length: 9 }, (_, k) => { const f = (k + 0.5) / 9, r = (ang * Math.PI) / 180, x = 80 + 340 * f; return [-30, 30].map((yy) => <rect key={`${k}${yy}`} x={CX + x * Math.cos(r) - yy * Math.sin(r) - 12} y={CY + x * Math.sin(r) + yy * Math.cos(r) - 12} width={24} height={24} fill="none" stroke="#9ab8e0" strokeWidth={2} opacity={lin(t, a + 0.3 + f, a + 0.6 + f, 0, 1)} />); })}
          </g>
        ))}
        <circle cx={CX} cy={CY} r={98} fill="none" stroke="#e8f0ff" strokeWidth={7} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - draw} />
      </g>
      {/* sight cones from the tower */}
      {t > gd && [0, 1, 2].map((i) => { const ang = -90 + i * 120 + Math.sin(sweep + i) * 28; const r = (ang * Math.PI) / 180, r1 = r - 0.26, r2 = r + 0.26; return <path key={i} d={`M ${CX} ${CY} L ${CX + Math.cos(r1) * 520} ${CY + Math.sin(r1) * 520} A 520 520 0 0 1 ${CX + Math.cos(r2) * 520} ${CY + Math.sin(r2) * 520} Z`} fill="#ffcc33" opacity={0.22 * fade(t, gd, 0.4)} />; })}
      {/* the tower, seen from above, rising */}
      <g transform={`translate(${CX} ${CY}) scale(${tower})`}>
        <circle r={70} fill="#c45a46" stroke="#fff" strokeWidth={6} />
        <circle r={40} fill="#7a2a20" stroke="#fff" strokeWidth={4} />
        {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={-8} y={-66} width={16} height={12} fill="#ffd27a" transform={`rotate(${k * 60})`} />)}
      </g>
      {t > gd && <g transform={`translate(${CX} ${CY - 8})`}><circle r={16} fill="#c89a72" stroke={INK} strokeWidth={3} /><path d="M -16 -4 C -16 -22 16 -22 16 -4 Z" fill="#b8222a" stroke={INK} strokeWidth={2} /></g>}
      <Label x={540} y={330} k={pop(t, a + 0.05)} text="ساختمانِ قرمز، از بالا" s={52} />
      <Label x={CX + 270} y={CY - 230} k={pop(t, tw + 0.1)} text="برجِ نگهبانی" s={44} />
      <Info x={540} y={1330} k={pop(t, wn(57) - 0.1)} head="سه بال، هر بال سه طبقه" body="همه‌ی راهروها از برجِ وسط دیده می‌شدن" w={840} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S5 «اونجا کسی اسم نداشت؛ هر زندانی فقط یه شماره بود.» — the registration wall with height marks; a name card is
// struck out with a red line, the number on the prisoner's tag rolls in; behind him, others wait with their numbers.
const S5: React.FC = () => {
  const t = useT();
  const nm = wn(62) - 0.1, no = wn(63), num = wn(68) - 0.1;
  const n = Math.round(lin(t, num, num + 0.6, 1000, 1247));
  return (
    <Stage>
      <Defs />
      <BG id="s5" stops={[[0, "#4a4a46"], [1, "#2e2e2a"]]} />
      {/* the height chart */}
      <rect x={140} y={360} width={800} height={1100} fill="#d8d4c4" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 12 }, (_, i) => <g key={i}><path d={`M 140 ${420 + i * 90} H ${i % 2 ? 210 : 260}`} stroke="#2a2a2a" strokeWidth={4} /><text x={280} y={432 + i * 90} fontFamily={FONT_NUM} fontSize={30} fill="#2a2a2a">{fa(200 - i * 10)}</text></g>)}
      <Bulb x={540} y={0} t={t} len={180} />
      <rect y={1440} width={W} height={480} fill="#3a3630" />
      {/* the others waiting in a line, behind */}
      {[0, 1, 2].map((i) => <At key={i} x={[150, 960, 1050][i] - (i === 2 ? 30 : 0)} y={1440} h={520} flip={i > 0} opacity={0.75}><Prisoner seed={i + 1} num={["۲۰۳۱", "۱۸۸۶", "۰۹۷۲"][i]} gaunt={0.5} blink={blinkAt(t, i)} /></At>)}
      <rect width={W} height={H} fill="#000" opacity={0.18} />
      <At x={540} y={1440} h={760}><Prisoner num={t > num ? fa(n) : "؟"} gaunt={0.55} blink={blinkAt(t, 4)} look={Math.sin(t) * 0.4} /></At>
      {/* the name card, struck out */}
      <g transform={`translate(300 600) rotate(-4) scale(${pop(t, nm)})`} opacity={1 - fade(t, num, 0.3) * 0.6}>
        <rect x={-170} y={-70} width={340} height={130} rx={8} fill="#f4f0e4" stroke={INK} strokeWidth={4} />
        <Txt x={0} y={14} s={50} fill="#1a1410">اسم: احمد</Txt>
        <path d={`M -160 0 L ${-160 + 320 * lin(t, no, no + 0.3, 0, 1)} 0`} stroke="#c4161c" strokeWidth={12} strokeLinecap="round" />
      </g>
      <Counter x={540} y={330} k={pop(t, num)} value={fa(n)} label="شماره‌ی زندانی" s={0.85} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S6 «هر بار نگهبان می‌اومد، باید رو به دیوار می‌نشستی، و چشم‌هاتو می‌بستی.» — inside the cell: light falls through the
// door slot as boots approach; the men spin round to the wall, kneel, hands on heads; on «چشم‌ها» the frame's eyelids close.
const S6: React.FC = () => {
  const t = useT();
  const come = wn(72), turn = wn(77) - 0.25, eyes = wn(80) - 0.05;
  const turned = t > turn;
  const slot = lerp(t, come, come + 0.3, 0, 1);
  const lid = lerp(t, eyes, wn(81) + 0.4, 0, 1);
  return (
    <Stage>
      <Defs />
      <CellInterior n={0} t={t} />
      <rect x={80} y={1240} width={150} height={30} fill="#ffe8a0" opacity={slot * 0.9} />
      <path d="M 80 1270 L 230 1270 L 420 1440 L -80 1440 Z" fill="#ffe8a0" opacity={slot * 0.25} />
      {[0, 1, 2].map((i) => {
        const x = 470 + i * 200, sq = turned ? Math.max(0, 1 - (t - turn) / 0.2) : 0;
        return <g key={i} transform={`translate(0 ${sq * 12})`}><At x={x} y={1450} h={560}>{turned ? <Prisoner seed={i} back sit /> : <Prisoner seed={i} sit gaunt={0.6} look={slot * -1} blink={blinkAt(t, i)} mood="scared" />}</At></g>;
      })}
      {/* the boots heard outside: ripples by the door */}
      {t > come && t < turn + 0.4 && [0, 1, 2].map((k) => { const p = ((t - come) * 1.6 + k / 3) % 1; return <circle key={k} cx={150} cy={1255} r={40 + p * 220} fill="none" stroke="#ffe8a0" strokeWidth={4} opacity={(1 - p) * 0.6} />; })}
      <Label x={540} y={330} k={pop(t, come)} text="نگهبان می‌آد" s={52} />
      <Info x={540} y={500} k={pop(t, turn + 0.15) * (1 - fade(t, eyes, 0.2))} head="رو به دیوار، دست‌ها روی سر" body="نگاه کردن به نگهبان، یعنی کتک" w={800} />
      <rect x={0} y={0} width={W} height={(H / 2) * lid} fill="#000" />
      <rect x={0} y={H - (H / 2) * lid} width={W} height={(H / 2) * lid} fill="#000" />
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S7 «برای همین زندانی‌ها، دنیا رو فقط با گوششون می‌شناختن.» — darkness; only the sounds: rings of sound spread from
// the dark, a seated blindfolded man in the faint light; the sound labels drift past.
const S7: React.FC = () => {
  const t = useT();
  const a = cl(7), ear = wn(89) - 0.1;
  return (
    <Stage>
      <Defs />
      <rect width={W} height={H} fill="#050608" />
      <Glow x={540} y={1120} r={300} c="#8a96b0" o={0.18 + 0.05 * Math.sin(t * 2)} />
      {[0, 1, 2, 3, 4].map((k) => { const p = ((t - a) * 0.6 + k / 5) % 1; return <circle key={k} cx={540} cy={980} r={60 + p * 640} fill="none" stroke="#c8d4ff" strokeWidth={5 - p * 4} opacity={(1 - p) * 0.5 * fade(t, a, 0.4)} />; })}
      <At x={540} y={1440} h={600}><Prisoner seed={1} back blindfold sit /></At>
      {[["تق، تق", 210, 600, 0.2], ["جیرینگ", 860, 720, 1.0], ["تَرَق", 250, 1060, 1.8], ["پچ‌پچ؟", 850, 1180, 2.4]].map(([s, x, y, d], i) => {
        const k = fade(t, a + (d as number), 0.25) * (1 - fade(t, a + (d as number) + 1.2, 0.4));
        return <g key={i} opacity={k} transform={`translate(0 ${-(t - a - (d as number)) * 30})`}><Txt x={x as number} y={y as number} s={52} fill="#c8d4ff" stroke="#000" sw={8}>{s as string}</Txt></g>;
      })}
      {/* an ear glyph on «گوش» */}
      <g transform={`translate(540 640) scale(${pop(t, ear) * 1.4})`} opacity={0.95}>
        <path d="M -20 60 C -60 40 -70 -20 -40 -60 C -10 -100 60 -90 70 -30 C 78 10 40 30 30 60 C 22 80 0 90 -20 60 Z" fill="#e8c4a0" stroke="#fff" strokeWidth={5} />
        <path d="M -10 30 C -30 10 -30 -30 0 -40 C 30 -46 40 -10 20 6" fill="none" stroke="#a0785a" strokeWidth={6} strokeLinecap="round" />
      </g>
      <Vignette o={0.7} />
    </Stage>
  );
};

// ── S8 «از صدای قدم‌ها می‌فهمیدن کدوم نگهبانه؛ از صدای کلید، می‌فهمیدن کدوم سلول رو باز کردن.» — the red-wing corridor:
// a guard walks toward us, each step rippling on the floor; on «کلید» his ring of keys swings into the foreground and
// on «باز» a cell door on the right is unlocked, light spilling out.
const S8: React.FC = () => {
  const t = useT();
  const a = cl(8), key = wn(98) - 0.1, open = wn(104) - 0.1;
  const g = lin(t, a, key + 0.3, 0, 1);
  const gx = 540 - g * 70, gy = 980 + g * 470, gh = 300 + g * 520;
  const ph = (t - a) * 7.5;
  return (
    <Stage>
      <Defs />
      <Corridor t={t} />
      {/* door on the right unlocking */}
      <path d={`M 1080 260 L ${1080 - lerp(t, open, open + 0.6, 0, 140)} 300 L ${1080 - lerp(t, open, open + 0.6, 0, 140)} 1660 L 1080 1720 Z`} fill="#ffe8a0" opacity={lerp(t, open, open + 0.5, 0, 0.5)} />
      {/* footfall ripples */}
      {t < key + 0.3 && [0, 1].map((k) => { const p = ((ph / Math.PI + k * 0.5) % 1); return <ellipse key={k} cx={gx + (k ? 40 : -40)} cy={gy} rx={30 + p * 160 * (0.5 + g)} ry={(10 + p * 50) * (0.5 + g)} fill="none" stroke="#ffe8a0" strokeWidth={4} opacity={(1 - p) * 0.55} />; })}
      <At x={gx} y={gy - Math.abs(Math.sin(ph)) * 8 * (0.3 + g)} h={gh}><Guard step={t < key + 0.3 ? ph : undefined} blink={blinkAt(t, 3)} baton={false} /></At>
      {/* the key ring */}
      {t > key && <g transform={`translate(800 ${lerp(t, key, key + 0.4, 2100, 1180)}) rotate(${Math.sin((t - key) * 9) * 18 * Math.exp(-(t - key) * 1.2)})`}>
        <path d="M 0 -300 V -60" stroke="#2a2a2a" strokeWidth={8} />
        <circle cx={0} cy={0} r={70} fill="none" stroke="#9a9a9a" strokeWidth={14} />
        {[-50, -15, 20, 55].map((ang, i) => <g key={i} transform={`rotate(${ang + Math.sin(t * 12 + i) * 6}) translate(0 70)`}><rect x={-10} y={0} width={20} height={150} rx={5} fill={["#c8a040", "#a8a8a8", "#b89040", "#9a9a9a"][i]} stroke={INK} strokeWidth={3} /><circle cx={0} cy={10} r={24} fill="none" stroke={["#c8a040", "#a8a8a8", "#b89040", "#9a9a9a"][i]} strokeWidth={10} /><path d="M 10 120 h 18 M 10 138 h 12" stroke={INK} strokeWidth={6} /></g>)}
      </g>}
      <Label x={540} y={330} k={pop(t, a + 0.05) * (1 - fade(t, key - 0.1, 0.2))} text="صدای قدم" s={56} />
      <Label x={540} y={330} k={pop(t, key)} text="صدای کلید" s={56} />
      <Info x={540} y={500} k={pop(t, wn(95) - 0.1) * (1 - fade(t, key - 0.1, 0.2))} head="هر نگهبان، قدمِ خودش رو داشت" body="سنگین، تند، کشیده؛ می‌شناختنشون" w={820} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S9 «غذا رو از زیرِ در، می‌ریختن روی زمین؛ اونم برای یه سلولِ پر از آدم.» — close on the slot at the bottom of the
// door: a tray shoves in and the food spills across the dirty floor; on «یه سلولِ پر از آدم» the camera pulls back and
// the crowded cell is revealed.
const S9: React.FC = () => {
  const t = useT();
  const a = cl(9), spill = wn(111) - 0.1, back = wn(114) - 0.1;
  const z = lerp(t, back, back + 1.1, 2.6, 1.0);
  const tray = lerp(t, spill - 0.3, spill + 0.2, 0, 1);
  const sp = lin(t, spill, spill + 0.8, 0, 1);
  return (
    <Stage>
      <Defs />
      <Cam z={z} cx={240} cy={1290}>
        <CellInterior n={18} t={t} />
        <rect x={80} y={1240} width={150} height={30} fill="#ffe8a0" opacity={0.5} />
        <g transform={`translate(${155 + tray * 110} 1286)`}><path d="M -70 -6 L 60 -6 L 50 8 L -60 8 Z" fill="#8a8a8a" stroke={INK} strokeWidth={3} /></g>
        {Array.from({ length: 16 }, (_, i) => { const d = sp * (40 + rnd(i) * 200), an = -0.4 + rnd(i + 5) * 1.4; return <ellipse key={i} cx={240 + Math.cos(an) * d} cy={1294 + Math.sin(an) * d * 0.25} rx={8 + rnd(i + 2) * 8} ry={4 + rnd(i + 3) * 4} fill={["#d8c890", "#a88a50", "#5a6a3a", "#e8e0c8"][i % 4]} stroke={INK} strokeWidth={1.5} opacity={sp > 0 ? 1 : 0} />; })}
      </Cam>
      <Label x={540} y={330} k={pop(t, a + 0.05) * (1 - fade(t, back, 0.2))} text="غذا، از زیرِ در" s={56} />
      <Info x={540} y={520} k={pop(t, back + 0.6)} head="یک سلولِ جمعی" body="ده‌ها نفر، و غذایی که به همه نمی‌رسید" w={820} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S10 «بیشترِ کسایی که اونجا مُردن، اعدام نشدن؛ از گرسنگی، بیماری و شکنجه مُردن.» — the noose is crossed out on «اعدام
// نشدن»; then three panels light up one by one on «گرسنگی», «بیماری», «شکنجه».
const S10: React.FC = () => {
  const t = useT();
  const a = cl(10), no = wn(126) - 0.1, p1 = wn(129) - 0.1, p2 = wn(130) - 0.1, p3 = wn(132) - 0.1;
  const panel = (i: number, at: number, title: string, body: React.ReactNode, tint: string) => {
    const k = lerp(t, at, at + 0.35, 0, 1);
    return k > 0 ? (
      <g key={i} transform={`translate(${30 + i * 345} ${520 + (1 - k) * 200})`} opacity={k}>
        <rect width={330} height={880} rx={16} fill={tint} stroke="#ffcc33" strokeWidth={5} />
        <svg x={0} y={0} width={330} height={880} viewBox="0 0 330 880">{body}</svg>
        <rect y={-8} width={330} height={90} rx={16} fill="#111" stroke="#ffcc33" strokeWidth={5} />
        <Txt x={165} y={52} s={46} fill="#ffcc33">{title}</Txt>
      </g>
    ) : null;
  };
  return (
    <Stage>
      <Defs />
      <BG id="s10" stops={[[0, "#1a1614"], [1, "#2a2420"]]} />
      {/* the crossed noose */}
      <g opacity={1 - fade(t, p1 - 0.1, 0.25)} transform={`translate(540 860) scale(${pop(t, a + 0.1)})`}>
        <path d="M 0 -380 V -120" stroke="#c8a878" strokeWidth={14} />
        <ellipse cx={0} cy={-40} rx={70} ry={90} fill="none" stroke="#c8a878" strokeWidth={14} />
        <Stamp x={0} y={-40} k={fade(t, no, 0.2)} text="اعدام نشدن" s={70} rot={-12} />
      </g>
      {panel(0, p1, "گرسنگی", <g><rect y={600} width={330} height={280} fill="#3a342c" /><At x={165} y={790} h={520}><Prisoner gaunt={1} sit mood="neutral" blink={blinkAt(t, 1)} /></At><g transform="translate(250 760)"><ellipse rx={50} ry={14} fill="#8a8a8a" stroke={INK} strokeWidth={3} /><ellipse rx={36} ry={8} fill="#6a6a6a" /></g></g>, "#4a3c30")}
      {panel(1, p2, "بیماری", <g><rect y={600} width={330} height={280} fill="#2e3430" /><g transform="translate(165 700) rotate(-90)"><At x={0} y={150} h={420}><Prisoner seed={2} gaunt={0.9} mood="scared" blink={0.8} /></At></g>{Array.from({ length: 10 }, (_, i) => <circle key={i} cx={60 + rnd(i) * 220 + Math.sin(t * 3 + i) * 10} cy={300 + rnd(i + 4) * 300 + Math.cos(t * 2 + i) * 10} r={8 + rnd(i) * 8} fill="#8ab04a" opacity={0.55} stroke="#5a7a2a" strokeWidth={2} />)}</g>, "#30403a")}
      {panel(2, p3, "شکنجه", <g><rect y={600} width={330} height={280} fill="#2a2020" /><At x={110} y={800} h={500}><Prisoner seed={1} back sit blindfold /></At><g opacity={0.92}><At x={250} y={810} h={600} flip><Guard blink={blinkAt(t, 2)} aR={-50 - Math.max(0, Math.sin((t - p3) * 6)) * 40} /></At></g><rect width={330} height={880} fill="#5a0a0a" opacity={0.25} /></g>, "#3a2424")}
      <Label x={540} y={330} k={pop(t, a + 0.05)} text="مرگ در صیدنایا" s={56} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S11 «دادگاهشون، یکی دو دقیقه طول می‌کشید.» — the military field court: an officer behind a bare desk under Bashar's
// portrait, the blindfolded prisoner before him; a stopwatch ticks and the stamp comes down before two minutes.
const S11: React.FC = () => {
  const t = useT();
  const a = cl(11), b = ce(11);
  const sec = Math.round(lin(t, a + 0.1, b - 0.25, 0, 110));
  const st = b - 0.45;
  return (
    <Stage>
      <Defs />
      <BG id="s11" stops={[[0, "#5a5446"], [1, "#4a4438"]]} />
      <rect y={1250} width={W} height={700} fill="#3a342c" />
      <PhotoFrame x={540} y={560} w={230} h={280} k={1} label="بشار اسد" labelSize={36}>
        <rect width={230} height={280} fill="#8aa0b8" />
        <Crop x={0} y={0} w={230} h={280} vy={30} vh={620}><Bashar variant="power" mood="stern" /></Crop>
      </PhotoFrame>
      <g transform="translate(860 360)"><SyriaFlag w={170} t={t} kind="baath" /></g>
      <At x={540} y={1340} h={600}><Guard officer talk={Math.abs(Math.sin(t * 9)) * 0.7} blink={blinkAt(t, 1)} /></At>
      <CourtDesk x={540} y={1250} s={1.15} />
      <At x={170} y={1460} h={640}><Prisoner seed={2} blindfold gaunt={0.7} /></At>
      <At x={930} y={1460} h={640} flip><Guard seed={1} blink={blinkAt(t, 4)} /></At>
      {/* stopwatch */}
      <g transform={`translate(540 300) scale(${pop(t, a + 0.05)})`}>
        <circle r={110} fill="#f4f0e4" stroke={INK} strokeWidth={8} />
        <rect x={-18} y={-148} width={36} height={32} rx={6} fill="#2a2a2a" />
        <path d={`M 0 0 L ${Math.sin((sec / 120) * Math.PI * 2) * 86} ${-Math.cos((sec / 120) * Math.PI * 2) * 86}`} stroke="#c4161c" strokeWidth={8} strokeLinecap="round" />
        <path d={`M 0 0 L 0 -110 A 110 110 0 ${sec > 60 ? 1 : 0} 1 ${Math.sin((sec / 120) * Math.PI * 2) * 110} ${-Math.cos((sec / 120) * Math.PI * 2) * 110} Z`} fill="#c4161c" opacity={0.18} />
        <Txt x={0} y={60} s={40} fill="#1a1410">{`${fa(Math.floor(sec / 60))}:${fa(sec % 60).padStart(2, "۰")}`}</Txt>
      </g>
      <Stamp x={540} y={1060} k={fade(t, st, 0.18)} text="اعدام" s={110} rot={-10} />
      <Flash t={t} at={st + 0.1} d={0.12} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S12 «بعد، شب‌ها، چند ده نفر رو با هم می‌بردن پایین؛ و صبح، دیگه برنمی‌گشتن.» — night: a file of blindfolded men,
// each with a hand on the shoulder ahead, led down the stairs to the basement by a guard with a torch; on «صبح» dawn
// light falls on the empty stairs and the slippers left behind.
const S12: React.FC = () => {
  const t = useT();
  const a = cl(12), morn = wn(151) - 0.15;
  const day = lerp(t, morn, morn + 0.6, 0, 1);
  const stepY = (x: number) => 860 + (x - 100) * 0.62;
  return (
    <Stage>
      <Defs />
      <BG id="s12" stops={[[0, day > 0.5 ? "#7a6a5a" : "#14161e"], [1, day > 0.5 ? "#4a3e34" : "#0a0a10"]]} />
      {/* the barred window, moon then dawn */}
      <rect x={760} y={260} width={220} height={260} fill={day > 0.5 ? "#f2c890" : "#1a2440"} stroke={INK} strokeWidth={8} />
      {day < 0.5 && <Moon x={880} y={360} r={34} />}
      {[800, 850, 900, 950].map((x) => <path key={x} d={`M ${x} 260 V 520`} stroke="#111" strokeWidth={10} />)}
      {day > 0 && <path d="M 760 520 L 980 520 L 640 1500 L 200 1500 Z" fill="#ffd8a0" opacity={0.2 * day} />}
      {/* the stairs going down to the right */}
      <path d={`M 0 ${stepY(0) + 30} L 1080 ${stepY(1080) + 30} L 1080 1920 L 0 1920 Z`} fill={day > 0.5 ? "#5a4e42" : "#2e2c34"} />
      {Array.from({ length: 22 }, (_, i) => { const x = i * 52; return <path key={i} d={`M ${x} ${stepY(x) + 30} h 52 v 32`} stroke={day > 0.5 ? "#3a3028" : "#0e0d0c"} strokeWidth={5} fill="none" />; })}
      {day < 0.6 && <g opacity={1 - day}>
        {Array.from({ length: 6 }, (_, i) => { const x0 = 150 - i * 130, x = x0 + (t - a) * 120; const y = stepY(Math.max(0, x)) + 28; return <At key={i} x={x} y={y - Math.abs(Math.sin((t - a) * 6 + i)) * 6} h={430}><Prisoner seed={i} blindfold gaunt={0.7} step={(t - a) * 6 + i} aL={i === 0 ? 0 : 40} /></At>; })}
        {(() => { const x = 300 + (t - a) * 120; return <g><path d={`M ${x + 60} ${stepY(x) - 200} L ${x + 520} ${stepY(x) + 80} L ${x + 520} ${stepY(x) - 200} Z`} fill="url(#v32torch)" /><At x={x} y={stepY(x) + 28 - Math.abs(Math.sin((t - a) * 6)) * 6} h={460} ><Guard step={(t - a) * 6} baton={false} aR={-60} /></At></g>; })()}
      </g>}
      {day > 0 && [[300, 0], [480, 1], [690, 2]].map(([x, i]) => <g key={i} opacity={day} transform={`translate(${x} ${stepY(x) + 26})`}><ellipse cx={-14} cy={0} rx={24} ry={9} fill="#4a5a6a" stroke={INK} strokeWidth={2} /><ellipse cx={18} cy={4} rx={24} ry={9} fill="#4a5a6a" stroke={INK} strokeWidth={2} transform={`rotate(${i * 20})`} /></g>)}
      <Label x={540} y={330} k={pop(t, a + 0.05) * (1 - fade(t, morn, 0.2))} text="نیمه‌شب" s={56} />
      <Label x={540} y={330} k={pop(t, morn + 0.1)} text="صبح" s={56} />
      <Info x={540} y={1360} k={pop(t, morn + 0.6)} head="عفوِ بین‌الملل، ۲۰۱۷" body="۵ تا ۱۳ هزار اعدامِ مخفیانه، ۲۰۱۱ تا ۲۰۱۵" w={840} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S13 «جنازه‌ها رو با کامیون، می‌بردن به گورهای جمعیِ بیرونِ دمشق.» — night road: the closed truck drives off with its
// headlights on, the lights of Damascus far behind; the camera follows it to the trenches dug in the desert.
const S13: React.FC = () => {
  const t = useT();
  const a = cl(13), gr = wn(160) - 0.15;
  const tx = lin(t, a, ce(13), 0, 1750);
  const camX = lerp(t, gr - 0.4, gr + 0.6, 0, 1100);
  return (
    <Stage>
      <Defs />
      <BG id="s13" stops={[[0, "#04060e"], [1, "#1a1c2a"]]} />
      <Stars t={t} h={900} />
      <g transform={`translate(${-camX * 0.3} 0)`}><Damascus y={1060} lit={0.85} s={0.7} x0={60} /></g>
      <g transform={`translate(${-camX} 0)`}>
        <rect x={-200} y={1060} width={2600} height={900} fill="#2a261e" />
        <rect x={-200} y={1240} width={2600} height={90} fill="#1a1a1a" />
        {Array.from({ length: 30 }, (_, i) => <rect key={i} x={i * 90 - ((t * 0) % 90)} y={1282} width={44} height={6} fill="#c8c0a0" opacity={0.5} />)}
        {/* the trenches */}
        {[1300, 1600, 1900].map((gx, i) => <g key={i}><path d={`M ${gx - 120} ${1180 + i * 10} L ${gx + 140} ${1170 + i * 10} L ${gx + 120} ${1210 + i * 10} L ${gx - 110} ${1220 + i * 10} Z`} fill="#0e0c0a" /><path d={`M ${gx - 160} ${1180 + i * 10} C ${gx - 60} ${1110 + i * 10} ${gx + 60} ${1110 + i * 10} ${gx + 170} ${1170 + i * 10}`} fill="#4a3e2e" /></g>)}
        <g transform="translate(2150 1220) scale(-0.6 0.6)"><rect x={-160} y={-120} width={200} height={90} fill="#c8a020" stroke={INK} strokeWidth={4} /><rect x={-60} y={-200} width={90} height={90} fill="#c8a020" stroke={INK} strokeWidth={4} /><path d="M 40 -90 L 160 -30 L 200 0 L 120 0 Z" fill="#8a7a3a" stroke={INK} strokeWidth={4} /><circle cx={-110} cy={-20} r={30} fill="#141414" /><circle cx={0} cy={-20} r={30} fill="#141414" /></g>
        <NightTruck x={tx} y={1300} s={0.62} t={t * 1.4} />
      </g>
      <Label x={540} y={330} k={pop(t, a + 0.05) * (1 - fade(t, gr, 0.2))} text="شب، کامیونِ بسته" s={52} />
      <Label x={540} y={330} k={pop(t, gr + 0.2)} text="گورهای جمعی" s={56} />
      <Info x={540} y={500} k={pop(t, wn(163) - 0.1)} head="قطیفه و نجها" body="دو گورِ جمعیِ بزرگ در اطرافِ دمشق" w={760} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── the airbase (8 Dec 2024, night) — runs across the end of S16 and the start of S17 on one clock, so the cut
// between them is invisible. The nose section of a Russian airliner fills the right (door open, warm light inside),
// the airstair against it; a black car with its door held open at the left. The family climbs one step at a time —
// Asma first, the daughter, the two sons with their bags — and Bashar last, out of the car and up; each walks in
// through the door; then the door swings shut.
const AB = { sx: 306, sy: 1440, ss: 0.98, stepT: 0.12, door: 600 };
const climbPos = (u: number, c0: number) => {
  const { sx, sy, ss, stepT } = AB;
  if (u < c0) { const x = sx - 6 - (c0 - u) * 150; return { x, y: sy - Math.abs(Math.sin(u * 9)) * 7, step: u * 9, o: 1, rot: Math.sin(u * 9) * 1.5 }; }
  const k = (u - c0) / stepT;
  if (k < 12) {
    const f = k - Math.floor(k), e = f * f * (3 - 2 * f);
    return { x: sx + (k * 25 + 10) * ss, y: sy - (Math.floor(k) + e) * 25 * ss, step: k * Math.PI, o: 1, rot: 0 };
  }
  const w = u - c0 - 12 * stepT, x = sx + (12 * 25 + 10) * ss + w * 300;
  return { x, y: sy - 12 * 25 * ss - Math.abs(Math.sin(w * 9)) * 5, step: w * 9, o: 1 - lin(x, AB.door + 20, AB.door + 90, 0, 1), rot: 0 };
};
const Airbase: React.FC<{ t: number; t0: number; t1: number }> = ({ t, t0, t1 }) => {
  const u = t - t0, D = t1 - t0;
  const last = D - 2.0;                 // Bashar starts up the stairs
  const fam = [
    { c0: last - 1.6, el: (p: ReturnType<typeof climbPos>) => <Lady hair="#b8865a" step={p.step} blink={blinkAt(t, 1)} look={0.6} /> },
    { c0: last - 1.2, el: (p: ReturnType<typeof climbPos>) => <Lady hair="#3a2a20" coat="#3a2e36" step={p.step} blink={blinkAt(t, 2)} look={0.6} /> },
    { c0: last - 0.8, el: (p: ReturnType<typeof climbPos>) => <Son jacket="#2a2e26" step={p.step} blink={blinkAt(t, 3)} look={0.6} /> },
    { c0: last - 0.4, el: (p: ReturnType<typeof climbPos>) => <Son glasses step={p.step} blink={blinkAt(t, 4)} look={0.6} /> },
  ];
  const bp = climbPos(u, last);
  const shut = lin(u, D - 0.3, D - 0.02, 0, 1);
  const H_ = 330;
  return (
    <g>
      <BG id="abSky" stops={[[0, "#03050c"], [1, "#16202e"]]} />
      <Stars t={t} h={760} />
      <rect y={1150} width={W} height={800} fill="#1c2028" />
      {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={i * 80 + 10} cy={1170} r={5} fill="#4a8aff" opacity={0.6 + 0.4 * Math.sin(t * 3 + i)} />)}
      <path d="M 0 1600 H 1080" stroke="#e8c840" strokeWidth={8} strokeDasharray="60 40" opacity={0.6} />
      <Glow x={300} y={1300} r={260} c="#ffe8b0" o={0.18} />
      <Airliner x={-690} y={1356} s={3} t={t} />
      <g transform="translate(790 808)"><rect width={90} height={20} fill="#fff" stroke={INK} strokeWidth={2} /><rect y={20} width={90} height={20} fill="#0039a6" /><rect y={40} width={90} height={20} fill="#d52b1e" stroke={INK} strokeWidth={2} /></g>
      {/* the open door: dark cabin with warm light; the door panel swings back at the end */}
      <rect x={AB.door} y={846} width={108} height={300} rx={14} fill="#2a2018" stroke={INK} strokeWidth={5} />
      <rect x={AB.door + 10} y={856} width={88} height={280} rx={10} fill="#ffcf80" opacity={0.55} />
      <At x={60} y={1450} h={300}><Guard blink={blinkAt(t, 5)} look={0.5} /></At>
      {fam.map((f, i) => { const p = climbPos(u, f.c0); return p.o > 0 ? <g key={i} opacity={p.o}><At x={p.x} y={p.y} h={H_} rot={p.rot}>{f.el(p)}</At></g> : null; })}
      {bp.o > 0 && <g opacity={bp.o}>
        <At x={bp.x} y={bp.y} h={H_ * 1.05} rot={bp.rot}><Bashar variant="power" mood="stern" blink={blinkAt(t, 1)} look={u > last + 1.2 ? -0.8 : 0.5} /></At>
        <g transform={`translate(${bp.x - 70} ${bp.y - 120})`}><rect width={46} height={60} rx={6} fill="#2a1e14" stroke={INK} strokeWidth={3} /><path d="M 12 0 V -10 H 34 V 0" stroke={INK} strokeWidth={4} fill="none" /></g>
      </g>}
      {shut > 0 && <g transform={`translate(${AB.door + 108} 0) scale(${shut} 1) translate(${-AB.door - 108} 0)`}><rect x={AB.door} y={846} width={108} height={300} rx={14} fill="#dfe3e8" stroke={INK} strokeWidth={5} /><rect x={AB.door + 30} y={890} width={48} height={50} rx={10} fill="#2a3a4a" /></g>}
      <AirStairs x={AB.sx} y={AB.sy} s={AB.ss} />
      {/* the car the family came in */}
      <g transform="translate(-40 1440)">
        <path d="M 0 -40 L 20 -110 C 40 -150 90 -160 150 -160 L 230 -160 C 270 -160 300 -130 320 -100 L 340 -40 Z" fill="#101216" stroke={INK} strokeWidth={5} />
        <path d="M 60 -112 L 80 -146 L 150 -146 L 150 -112 Z M 164 -112 L 164 -146 L 230 -146 L 270 -112 Z" fill="#2a3444" />
        <rect x={-10} y={-50} width={360} height={30} rx={10} fill="#16181c" stroke={INK} strokeWidth={4} />
        {[60, 270].map((x) => <circle key={x} cx={x} cy={-18} r={30} fill="#0a0a0a" stroke="#444" strokeWidth={4} />)}
        <path d="M 340 -70 L 560 -110 L 560 -20 Z" fill="#fff6c8" opacity={0.12} />
        <path d="M 164 -112 L 250 -150 L 262 -60 L 176 -40 Z" fill="#101216" stroke={INK} strokeWidth={4} />
      </g>
    </g>
  );
};

// ── S16 «ولی دسامبرِ ۲۰۲۴، همه‌چی عوض شد.» — the calendar pages tear off one after another until December 2024; on
// «همه‌چی عوض شد» cut to the airbase (Airbase above).
const S16: React.FC = () => {
  const t = useT();
  const a = cl(16), ch = wn(189) - 0.1;
  const yrs = [2019, 2020, 2021, 2022, 2023];
  const idx = Math.min(yrs.length, Math.floor(lin(t, a + 0.05, wn(188), 0, yrs.length + 0.99)));
  const tear = ((t - a - 0.05) / ((wn(188) - a - 0.05) / (yrs.length + 1))) % 1;
  if (t >= ch) return (
    <Stage>
      <Defs />
      <Airbase t={t} t0={ch} t1={cutN(197)} />
      <DateTag x={540} y={330} k={pop(t, ch + 0.05)} text="۸ دسامبر ۲۰۲۴" />
      <Vignette o={0.5} />
    </Stage>
  );
  return (
    <Stage>
      <Defs />
      <BG id="s16a" stops={[[0, "#0a0c18"], [1, "#1a1a2a"]]} />
      <Hills y={1350} c1="#14182a" c2="#1a1e2e" />
      <rect x={-100} y={1330} width={1300} height={700} fill="#14161e" />
      <PrisonIso x={540} y={1260} s={0.55} t={t} night={1} flag="baath" />
      {idx < yrs.length
        ? <Calendar x={540} y={760} s={1.1} top="سال" big={fa(yrs[idx])} tear={Math.max(0, tear)} nextTop={idx + 1 < yrs.length ? "سال" : "دسامبر"} nextBig={fa(idx + 1 < yrs.length ? yrs[idx + 1] : 2024)} />
        : <Calendar x={540} y={760} s={1.1} top="دسامبر" big="۲۰۲۴" />}
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S17 «بشار شبونه فرار کرد مسکو، و مخالف‌ها درهای صیدنایا رو باز کردن.» — the airbase continues (the family boards,
// Bashar last; the door shuts on «مسکو»); cut on «و مخالف‌ها»: morning, the fighters drive up in a pick-up with the
// revolution flag and the steel gates swing open.
const S17: React.FC = () => {
  const t = useT();
  const cut = cutN(197), opn = wn(202) - 0.2;
  if (t < cut) {
    return (
      <Stage>
        <Defs />
        <Airbase t={t} t0={wn(189) - 0.1} t1={cut} />
        <DateTag x={540} y={330} k={1} text="۸ دسامبر ۲۰۲۴" />
        <Label x={540} y={470} k={pop(t, wn(192) - 0.05)} text="شبانه، به مسکو" s={50} />
        <Info x={540} y={640} k={pop(t, wn(195) - 0.1)} head="پایگاهِ روسیِ حمیمیم" body="و از آنجا با هواپیمای روسی به مسکو" w={820} />
        <Vignette o={0.5} />
      </Stage>
    );
  }
  const tk = lin(t, cut, opn, -500, 260);
  return (
    <Stage>
      <Defs />
      <BG id="s17b" stops={[[0, "#9ac0e0"], [1, "#f0dcb8"]]} />
      <PrisonGate open={lerp(t, opn, opn + 0.9, 0, 1)} />
      {t > opn + 0.3 && <rect x={240} y={560} width={600} height={740} fill="#ffe8b0" opacity={0.35 * fade(t, opn + 0.3)} />}
      <Technical x={tk} y={1500} s={0.85} t={t} flag="revolution" dust />
      {[0, 1].map((i) => { const p = walk(t, opn + 0.2, opn + 3, 760 + i * 170, 560 + i * 60, 8); return <At key={i} x={p.x} y={1500 + p.bob} h={520} rot={p.rot} flip><Fighter gear={i ? "cap" : "band"} seed={i} wave={t > opn + 0.6 && i === 0 ? 0.9 : 0} /></At>; })}
      <Label x={540} y={330} k={pop(t, cut + 0.05)} text="درهای صیدنایا" s={56} />
      <Flash t={t} at={cut} d={0.15} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S14 «هیچ خبری از بیرون به داخلِ زندان نمی‌رسید.» — now spoken after the gates open: the freed prisoners walk out
// of the gate into the daylight, gaunt, barefoot, shielding their eyes; fighters stand aside to let them pass.
const S14: React.FC = () => {
  const t = useT();
  const a = cl(14), b = ce(14);
  return (
    <Stage>
      <Defs />
      <BG id="s14" stops={[[0, "#9ac0e0"], [1, "#f0dcb8"]]} />
      <PrisonGate open={1} />
      <rect x={240} y={560} width={600} height={740} fill="#ffe8b0" opacity={0.35} />
      <Glow x={540} y={900} r={340} c="#fff4d0" o={0.4} />
      {[0, 1, 2, 3].map((i) => {
        const k = lin(t, a - 0.6 + i * 0.45, b + 0.8 + i * 0.45, 0, 1);
        const x = 540 + [-60, 90, -150, 160][i] * (0.6 + k * 0.8), y = 1180 + k * 280, h = 300 + k * 260;
        const ph = (t - a) * 7 + i;
        return <At key={i} x={x} y={y - Math.abs(Math.sin(ph)) * 6} h={h} rot={Math.sin(ph) * 1.2}><Prisoner seed={i} gaunt={0.85} mood="scared" step={ph} aR={i % 2 ? -150 : 0} blink={blinkAt(t, i)} look={0.2} /></At>;
      }).reverse()}
      <At x={110} y={1470} h={540}><Fighter gear="band" seed={2} /></At>
      <At x={980} y={1470} h={540} flip><Fighter gear="keffiyeh" seed={3} /></At>
      <Label x={540} y={330} k={pop(t, a + 0.05)} text="بی‌خبری" s={56} />
      <Info x={540} y={490} k={pop(t, wn(170) - 0.1)} head="نه رادیو، نه روزنامه" body="ملاقات هم تقریباً ممنوع بود" w={720} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S15 «بعضی از زندانی‌ها هنوز فکر می‌کردن حافظ اسد رئیس‌جمهوره.» — outside the gate: a freed prisoner, bewildered,
// talks with a fighter; in his thought bubble the framed portrait of Hafez; the fighter shakes his head.
const S15: React.FC = () => {
  const t = useT();
  const a = cl(15), hf = wn(178) - 0.15;
  const no = t > wn(180) - 0.1 ? Math.sin(t * 9) * 4 : 0;
  return (
    <Stage>
      <Defs />
      <BG id="s15" stops={[[0, "#9ac0e0"], [1, "#f0dcb8"]]} />
      <PrisonGate open={1} />
      <rect x={-100} y={1300} width={1300} height={700} fill="#c8b08a" />
      <At x={330} y={1460} h={640}><Prisoner seed={1} gaunt={0.9} mood="neutral" look={0.7} talk={t > a + 0.2 && t < hf ? talkAt(t) * 0.5 : 0} blink={blinkAt(t, 2)} /></At>
      <g transform={`rotate(${no} 790 980)`}><At x={790} y={1460} h={640} flip><Fighter gear="cap" seed={1} rifle={false} /></At></g>
      <g opacity={fade(t, a + 0.3, 0.3)}>
        {[[380, 760, 18], [420, 700, 28], [470, 630, 40]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r * pop(t, a + 0.3 + i * 0.1)} fill="#f4f0e4" stroke={INK} strokeWidth={4} />)}
        <g transform={`translate(540 430) scale(${pop(t, hf - 0.2)})`}>
          <path d="M -260 0 C -280 -140 -160 -220 -40 -210 C 40 -270 220 -250 250 -140 C 330 -100 330 60 250 110 C 220 220 40 230 -40 190 C -160 240 -290 150 -260 0 Z" fill="#f4f0e4" stroke={INK} strokeWidth={6} />
          <PhotoFrame x={0} y={-20} w={190} h={230} k={1} rot={-2} label="رئیس‌جمهور" labelSize={34}>
            <rect width={190} height={230} fill="#7a8aa0" />
            <Crop x={0} y={0} w={190} h={230} vy={30} vh={620}><HafezX variant="suit" mood="stern" blink={blinkAt(t, 3)} /></Crop>
          </PhotoFrame>
        </g>
      </g>
      <Info x={540} y={820} k={pop(t, wn(180) - 0.05)} head="حافظ اسد ۲۴ سال پیش مرده بود" body="سالِ ۲۰۰۰؛ و بشار جاش نشسته بود" w={860} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S18 «توی بخشِ زنان، چند تا بچه پیدا کردن؛ بچه‌هایی که توی همون زندان به دنیا اومده بودن.» — the women's wing: a cell
// door is forced open, daylight from the corridor; a mother holds her small child to her side, a fighter kneels and
// reaches out.
const S18: React.FC = () => {
  const t = useT();
  const a = cl(18), born = wn(217) - 0.1;
  const door = lerp(t, a + 0.1, a + 0.8, 0, 1);
  return (
    <Stage>
      <Defs />
      <BG id="s18" stops={[[0, "#2a2422"], [1, "#3a302a"]]} />
      {/* the back wall of the cell with scratched tallies */}
      <rect x={60} y={300} width={960} height={1160} fill="#5a4e44" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 6 }, (_, g) => <g key={g} transform={`translate(${150 + g * 60} ${520 + (g % 2) * 30})`}>{[0, 1, 2, 3].map((k) => <path key={k} d={`M ${k * 10} 0 V 50`} stroke="#2a2420" strokeWidth={3} />)}<path d="M -4 40 L 38 8" stroke="#2a2420" strokeWidth={3} /></g>)}
      <rect x={640} y={380} width={160} height={90} fill="#1a2030" stroke={INK} strokeWidth={6} />
      {[670, 710, 750].map((x) => <path key={x} d={`M ${x} 380 V 470`} stroke="#111" strokeWidth={8} />)}
      {/* the door opening on the left, light flooding in */}
      <path d={`M 60 1460 L 60 560 L 300 560 L 300 1460 Z`} fill="#fff0c8" opacity={door * 0.9} />
      <path d={`M 60 1460 L 300 1460 L 760 1900 L -200 1900 Z`} fill="#fff0c8" opacity={door * 0.25} />
      <path d={`M 60 560 L ${60 + 240 * (1 - door)} ${560 - door * 30} L ${60 + 240 * (1 - door)} ${1460 + door * 30} L 60 1460 Z`} fill="#4a5258" stroke={INK} strokeWidth={6} />
      <rect y={1460} width={W} height={460} fill="#3a322a" />
      <At x={700} y={1460} h={720}><Mother seed={1} mood="scared" blink={blinkAt(t, 2)} look={-0.6} /></At>
      <At x={850} y={1460} h={380}><Child girl mood="scared" look={-0.8} blink={blinkAt(t, 5)} /></At>
      <At x={540} y={1465} h={380}><Child mood="scared" look={-0.8} blink={blinkAt(t, 7)} /></At>
      <g opacity={fade(t, a + 0.6, 0.4)}><At x={lerp(t, a + 0.6, born, 120, 270)} y={1470} h={640}><Fighter gear="keffiyeh" seed={2} rifle={false} wave={lerp(t, born - 0.5, born, 0, 0.45)} blink={blinkAt(t, 1)} /></At></g>
      <Label x={540} y={330} k={pop(t, a + 0.05)} text="بخشِ زنان" s={56} />
      <Info x={540} y={500} k={pop(t, born)} head="به دنیا آمده در زندان" body="بچه‌هایی که بیرون رو ندیده بودن" w={760} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// a flashlight beam from a hand at (x, y) toward angle a (radians)
const Torch: React.FC<{ x: number; y: number; a: number; len?: number; w?: number }> = ({ x, y, a, len = 1100, w = 0.22 }) => (
  <path d={`M ${x} ${y} L ${x + Math.cos(a - w) * len} ${y + Math.sin(a - w) * len} L ${x + Math.cos(a + w) * len} ${y + Math.sin(a + w) * len} Z`} fill="#fff6d0" opacity={0.18} style={{ mixBlendMode: "screen" } as React.CSSProperties} />
);

// ── S19 «یه دستگاهِ بزرگِ آهنی پیدا شد؛ برای لِه کردنِ جنازه‌ها.» — a dark basement room; the fighters' torches sweep and
// find the huge steel press; its plate creaks down a little.
const S19: React.FC = () => {
  const t = useT();
  const a = cl(19);
  return (
    <Stage>
      <Defs />
      <rect width={W} height={H} fill="#141416" />
      <rect y={1400} width={W} height={520} fill="#1e1e22" />
      <IronPress x={600} y={1400} s={1.25} k={0.25 + 0.15 * Math.sin((t - a) * 1.2)} />
      <rect width={W} height={H} fill="#000" opacity={0.55 - 0.3 * fade(t, a + 0.6, 0.6)} />
      <Torch x={130} y={1180} a={-0.35 + Math.sin(t * 0.9) * 0.25} />
      <Torch x={150} y={1280} a={-0.1 + Math.sin(t * 0.7 + 1) * 0.2} />
      <At x={110} y={1470} h={560}><Fighter gear="mask" seed={1} blink={blinkAt(t, 2)} /></At>
      <Label x={540} y={330} k={pop(t, a + 0.05)} text="دستگاهِ آهنی" s={56} />
      <Info x={540} y={500} k={pop(t, wn(228) - 0.1)} head="پرسِ آهنیِ بزرگ" body="در زیرزمینِ ساختمانِ قرمز" w={720} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S20 «گزارش‌هایی هم از اتاق‌هایی پر از نمک اومد؛ برای نگه داشتنِ جنازه‌ها.» — the salt room revealed by a torch.
const S20: React.FC = () => {
  const t = useT();
  const a = cl(20);
  return (
    <Stage>
      <Defs />
      <Cam z={lerp(t, a, ce(20), 1.12, 1.0)} cy={1300}><SaltRoom /></Cam>
      <rect width={W} height={H} fill="#000" opacity={0.5 - 0.3 * fade(t, a + 0.5, 0.6)} />
      <Torch x={1000} y={1300} a={Math.PI + 0.25 + Math.sin(t * 0.8) * 0.2} />
      <Label x={540} y={330} k={pop(t, a + 0.05)} text="اتاق‌های نمک" s={56} />
      <Info x={540} y={500} k={pop(t, wn(239) - 0.1)} head="گزارشِ انجمنِ زندانیانِ صیدنایا" body="سال ۲۰۲۲؛ نمک برای نگه داشتنِ جنازه‌ها" w={860} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S21 «هزاران خانواده هجوم آوردن؛ با عکسِ بچه‌هاشون توی دست.» — the gate: a sea of families pressing toward the prison,
// mothers in front holding up framed photos of their sons; the camera drifts across them.
const S21: React.FC = () => {
  const t = useT();
  const a = cl(21);
  const pan = lin(t, a, ce(21), 0, -160);
  return (
    <Stage>
      <Defs />
      <BG id="s21" stops={[[0, "#a8c4dc"], [1, "#f0e0c4"]]} />
      <g transform={`translate(${pan * 0.4} 0)`}>
        <rect x={-200} y={420} width={1600} height={620} fill="#a89c84" stroke={INK} strokeWidth={5} />
        {Array.from({ length: 24 }, (_, i) => <ellipse key={i} cx={-180 + i * 66} cy={396} rx={36} ry={30} fill="none" stroke="#4a4a4a" strokeWidth={5} />)}
        <rect x={380} y={560} width={420} height={480} fill="#14100c" />
        <rect x={380} y={560} width={60} height={480} fill="#3a5a4a" stroke={INK} strokeWidth={5} /><rect x={740} y={560} width={60} height={480} fill="#3a5a4a" stroke={INK} strokeWidth={5} />
        <rect x={140} y={200} width={60} height={240} fill="#9a9280" stroke={INK} strokeWidth={4} /><rect x={120} y={170} width={100} height={46} fill="#5a5446" stroke={INK} strokeWidth={4} />
      </g>
      <rect x={-100} y={1040} width={1300} height={900} fill="#b8a888" />
      <g transform={`translate(${pan * 0.7} 0)`}>
        {Array.from({ length: 46 }, (_, i) => { const row = Math.floor(i / 12); return <Mini key={i} x={-60 + (i % 12) * 110 + row * 50} y={1110 + row * 70 + Math.abs(Math.sin(t * 4 + i)) * -6} s={1.15 + row * 0.25} side={i % 3 ? "woman" : "civ"} seed={i} photo={i % 2 === 0} />; })}
      </g>
      <g transform={`translate(${pan} 0)`}>
        {[0, 1, 2].map((i) => <At key={i} x={200 + i * 350} y={1470 + (i % 2) * 10} h={720 - (i % 2) * 40} flip={i === 2}><Mother seed={i % 2} mood={i === 1 ? "scared" : "neutral"} blink={blinkAt(t, i)} photo={<PhotoSmall skin={["#d8b08a", "#c89a74", "#dcb896"][i]} hair={["#1a1411", "#2a1e16", "#3a2a1e"][i]} shirt={["#3a5a7a", "#7a4a3a", "#4a6a4a"][i]} />} /></At>)}
      </g>
      <Label x={540} y={330} k={pop(t, a + 0.05)} text="هزاران خانواده" s={56} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S22 «دنبالِ سلول‌های مخفیِ زیرِ زمین گشتن؛ دیوارها رو خراب کردن.» — a cutaway: above, White Helmets volunteers with
// crowbars and a sledgehammer at a basement wall; below the floor, dashed rooms with question marks; on «خراب کردن» the
// wall bursts open in a cloud of dust.
const S22: React.FC = () => {
  const t = useT();
  const a = cl(22), brk = wn(260) - 0.05;
  const hit = (k: number) => Math.max(0, Math.sin((t - a) * 5 + k));
  const broke = t > brk;
  return (
    <Stage>
      <Defs />
      <Cam z={1} dx={shake(t, brk, 0.4, 16)}>
        <BG id="s22" stops={[[0, "#3a3430"], [1, "#2a2420"]]} />
        <rect y={1150} width={W} height={60} fill="#5a524a" stroke={INK} strokeWidth={4} />
        {/* below ground: the imagined cells */}
        <rect y={1210} width={W} height={720} fill="#4a3e30" />
        {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={rnd(i) * 1080} cy={1240 + rnd(i + 5) * 680} r={4 + rnd(i) * 6} fill="#3a3024" />)}
        {[[120, 1300], [440, 1330], [760, 1300]].map(([x, y], i) => <g key={i} opacity={0.5 + 0.3 * Math.sin(t * 3 + i)}><rect x={x} y={y} width={240} height={150} fill="none" stroke="#ffcc33" strokeWidth={5} strokeDasharray="18 12" /><Txt x={x + 120} y={y + 100} s={80} fill="#ffcc33">؟</Txt></g>)}
        {/* the wall being broken */}
        <rect x={620} y={400} width={420} height={750} fill="#8a7e6a" stroke={INK} strokeWidth={5} />
        {Array.from({ length: 12 }, (_, r) => Array.from({ length: 5 }, (_, c) => <rect key={`${r}${c}`} x={620 + c * 84 + (r % 2) * 42} y={400 + r * 62} width={84} height={62} fill="none" stroke="#6a5e4a" strokeWidth={3} />))}
        {broke && <g><path d="M 700 620 L 760 560 L 860 600 L 940 560 L 980 680 L 940 820 L 860 880 L 760 860 L 700 760 Z" fill="#0e0c0a" />{Array.from({ length: 14 }, (_, i) => { const tt = t - brk; return <rect key={i} x={840 + Math.cos(i) * tt * (200 + rnd(i) * 300) - 20} y={720 + Math.sin(i * 1.3) * tt * 200 + tt * tt * 900} width={30 + rnd(i) * 20} height={20 + rnd(i + 1) * 14} fill="#8a7e6a" stroke={INK} strokeWidth={2} transform={`rotate(${tt * 300 * (i % 2 ? 1 : -1)} 840 720)`} />; })}{Array.from({ length: 8 }, (_, i) => <circle key={`d${i}`} cx={760 + i * 40} cy={720 - (t - brk) * 120} r={50 + (t - brk) * 120} fill="#c8b898" opacity={0.6 * Math.max(0, 1 - (t - brk) / 1.5)} filter="url(#v32soft)" />)}</g>}
        <At x={500} y={1150} h={600}><Rescuer bar aL={20} wave={0} blink={blinkAt(t, 1)} /></At>
        <g transform={`rotate(${-30 + hit(0) * 50} 300 760)`}><rect x={290} y={560} width={16} height={260} fill="#6a4a2a" stroke={INK} strokeWidth={3} /><rect x={262} y={540} width={72} height={46} rx={6} fill="#4a4a4a" stroke={INK} strokeWidth={3} /></g>
        <At x={240} y={1150} h={600}><Rescuer seed={1} bar={false} aR={-hit(0) * 70} blink={blinkAt(t, 4)} /></At>
      </Cam>
      <Label x={540} y={330} k={pop(t, a + 0.05)} text="سلول‌های مخفی؟" s={56} />
      <Info x={540} y={500} k={pop(t, wn(256) - 0.1)} head="کلاه‌سفیدها، ۱۰ دسامبر" body="جست‌وجو تموم شد؛ سلولِ مخفی‌ای پیدا نشد" w={860} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S23 «خیلی‌ها هنوز منتظرن؛ چون اسمِ عزیزشون، هیچ‌جا پیدا نشد.» — dusk at the prison wall: a wall of missing-person
// photos, candles at its foot; a mother stands alone with her son's photo; the counter of the missing rises.
const S23: React.FC = () => {
  const t = useT();
  const a = cl(23);
  const n = Math.round(lin(t, wn(267), wn(270) + 0.6, 0, 112));
  return (
    <Stage>
      <Defs />
      <Cam z={lerp(t, a, T0, 1.0, 1.08)} cy={1000}>
        <BG id="s23" stops={[[0, "#2a2040"], [0.55, "#a85a4a"], [1, "#e09a6a"]]} />
        <rect x={-100} y={380} width={1300} height={1080} fill="#9a8e78" stroke={INK} strokeWidth={5} />
        {Array.from({ length: 24 }, (_, i) => <ellipse key={i} cx={-80 + i * 60} cy={360} rx={32} ry={28} fill="none" stroke="#3a3a3a" strokeWidth={5} />)}
        {Array.from({ length: 30 }, (_, i) => { const c = i % 6, r = Math.floor(i / 6); return <g key={i} transform={`translate(${70 + c * 160 + (r % 2) * 20} ${470 + r * 190}) rotate(${(rnd(i) - 0.5) * 10})`} opacity={fade(t, a + i * 0.05, 0.2)}><rect x={-6} y={-6} width={116} height={142} fill="#f4f0e4" stroke={INK} strokeWidth={3} /><svg width={104} height={130} viewBox="0 0 144 176"><PhotoSmall skin={["#d8b08a", "#c89a74", "#dcb896", "#b88a64"][i % 4]} hair={["#1a1411", "#2a1e16", "#3a2a1e", "#4a4a4a"][i % 4]} shirt={["#3a5a7a", "#7a4a3a", "#4a6a4a", "#6a6a6a", "#5a3a5a"][i % 5]} /></svg></g>; })}
        <rect x={-100} y={1450} width={1300} height={500} fill="#4a3e30" />
        {Array.from({ length: 9 }, (_, i) => <g key={i} transform={`translate(${80 + i * 115} 1450)`}><rect x={-9} y={-40} width={18} height={40} fill="#f4efe2" stroke={INK} strokeWidth={2} /><ellipse cx={0} cy={-56 + Math.sin(t * 9 + i) * 2} rx={7} ry={14} fill="#ffb84a" /><circle cx={0} cy={-56} r={30} fill="#ffcc66" opacity={0.18} /></g>)}
        <At x={820} y={1462} h={760} flip><Mother seed={0} mood="neutral" blink={blinkAt(t, 3)} photo={<PhotoSmall />} /></At>
      </Cam>
      <Counter x={540} y={330} k={pop(t, wn(266) - 0.1)} value={`${fa(n)} هزار`} label="ناپدیدشده در سوریه" s={0.85} />
      <Vignette o={0.55} />
    </Stage>
  );
};

const SCENE_LIST: React.FC[] = [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23];
const SCENES: [number, number, React.FC][] = ORDER.map((k, j): [number, number, React.FC] => [cl(k), j + 1 < ORDER.length ? cl(ORDER[j + 1]) : T0, SCENE_LIST[k]]);

// ── captions (house look): 1–3 words, the longest in gold; spoken numbers shown as digits ───────────────────────────
type Chunk = { a: number; b: number; words: string[]; key: number };
const MERGE: [number, number, string][] = [[18, 24, "۱۹۸۷،"], [183, 188, "۲۰۲۴،"]];
const merge = (WS: [number, number, string][]) => {
  const out: [number, number, string][] = [];
  for (let i = 0; i < WS.length; i++) {
    const y = MERGE.find((g) => g[0] === i);
    if (y) { out.push([WS[y[0]][0], WS[y[1]][1], y[2]]); i = y[1]; } else out.push(WS[i]);
  }
  return out;
};
const mkChunks = (WS: [number, number, string][]): Chunk[] => {
  const out: Chunk[] = [];
  let cur: [number, number, string][] = [];
  const clean = (w: string) => w.replace(/[«»،.:؟!؛…]/g, "").replace(/[ً-ْ]/g, "");
  const flush = () => {
    if (!cur.length) return;
    const words = cur.map((w) => w[2]);
    const key = words.reduce((k, w, i) => (clean(w).length > clean(words[k]).length ? i : k), 0);
    out.push({ a: cur[0][0], b: cur[cur.length - 1][1], words, key });
    cur = [];
  };
  for (const w of WS) {
    cur.push(w);
    if (/[،.:»؟!؛…]$/.test(w[2]) || cur.length >= 3 || w[1] - cur[0][0] > 1.1) flush();
  }
  flush();
  return out.map((c, i) => ({ ...c, a: Math.max(0, c.a - 0.05), b: i + 1 < out.length ? Math.min(out[i + 1].a - 0.05, c.b + 1.2) : c.b + 0.6 }));
};
const CHUNKS = mkChunks(merge(WORDS.slice(0, NAR_END)).filter((w) => w[0] >= WORDS[LINES[1]][0] - 0.01).sort((p, q) => p[0] - q[0]));
const show = (w: string) => w.replace(/[«»]/g, "").replace(/[ً-ْ]/g, "").replace(/[؛:]$/, "");
const Captions: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const c = CHUNKS.find((k) => t >= k.a && t < k.b);
  if (!c) return null;
  const p = interpolate(t - c.a, [0, 0.12], [0.86, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 300 }}>
      <div style={{ direction: "rtl", fontFamily: FONT_NUM, fontSize: 58, lineHeight: 1.25, textAlign: "center", padding: "0 120px", whiteSpace: "nowrap", transform: `scale(${p})`,
        WebkitTextStroke: "9px #000", paintOrder: "stroke fill", textShadow: "0 5px 0 rgba(0,0,0,0.4)" }}>
        {c.words.map((w, i) => <span key={i} style={{ color: i === c.key ? "#ffcc33" : "#ffffff" }}>{show(w)}{i < c.words.length - 1 ? " " : ""}</span>)}
      </div>
    </AbsoluteFill>
  );
};

export const V32: React.FC<{ withAudio: boolean }> = ({ withAudio }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => <Sequence key={i} from={fr(a)} durationInFrames={Math.max(1, fr(b) - fr(a))}><SceneStart.Provider value={fr(a) / FPS}><C /></SceneStart.Provider></Sequence>)}
    <Sequence from={0} durationInFrames={fr(cl(1))}><HookTitle /></Sequence>
    <Captions />
    {withAudio && <Audio src={staticFile("vo-say/narration-v2.mp3")} />}
  </AbsoluteFill>
);
