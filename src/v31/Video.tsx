import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { Bashar, Fighter, SyriaFlag } from "../characters/SyriaCast";
import { Kid, SyrOfficer, SyrSoldier } from "../characters/CohenCast";
import { Journalist, Protester } from "../characters/MubarakCast";
import { Bodyguard, Grenade, HafezX, Ikhwan, Rifaat } from "../characters/HamaCast";
import { Civilian } from "../v01/props";
import { At, Cam, Counter, Crop, Flash, Stage, Stamp, Txt, Vignette } from "../v17/Video";
import { PhotoFrame } from "../v16/Video";
import { Bulldozer, CalPage, Typewriter } from "../v05/props";
import { Tank60 } from "../v23/props";
import { Heli } from "../v26/props";
import { Prison } from "../v11/props";
import { Blast, Book, HamaCity, Howitzer, MiG, MinaretH, Noria, Plinth, Pole, Shell, Speaker } from "./props";
import { AUDIO_LEN, LINES, NAR_END, WORDS } from "./words";

// Video 31 — «حافظ اسد و حماه» (1982). Not an Iranian subject: Gregorian years on screen and in the narration.
// Instagram cut (the ready follow end card and the MajaraStory watermark are added after the render). Narration: Peyman,
// one take with the hook and lines 2, 7 and 11 re-done (tools/narration/build-hafez.py). One scene per narrated line,
// cut on the word (WORDS[i][0] = start of word i, LINES[k] = first word of line k). The caption band (y 1490–1670) is
// kept clear of key action; framed portraits always show the whole head and shoulders, no character zoom-ins.

const W = 1080, H = 1920, FPS = 30;
const INK = "#1d1512";
const GOLD = "#d8b048";
const TAIL = 0.5;
export const V31_FRAMES = Math.round((AUDIO_LEN + TAIL) * FPS);
const fr = (t: number) => Math.min(V31_FRAMES, Math.round(t * FPS));
const wn = (i: number) => WORDS[i][0];
const cutN = (n: number) => (n === 0 ? 0 : Math.max(WORDS[n - 1][1] + 0.04, WORDS[n][0] - 0.03));
const cl = (k: number) => cutN(LINES[k]);
const T0 = V31_FRAMES / FPS;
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
const noHarakat = (s: string) => s.replace(/[ً-ْ]/g, "");
const fa = (n: number) => n.toLocaleString("fa-IR");
const shake = (t: number, a: number, d = 0.35, amp = 14) => (t > a && t < a + d ? Math.sin(t * 95) * amp * (1 - (t - a) / d) : 0);
// a walk: position, the bob and a small sway, so a rig steps instead of sliding
const walk = (t: number, t0: number, t1: number, x0: number, x1: number, rate = 9) => {
  const moving = t > t0 && t < t1;
  const ph = (t - t0) * rate;
  return { x: x0 + (x1 - x0) * lin(t, t0, t1, 0, 1), bob: moving ? -Math.abs(Math.sin(ph)) * 10 : 0, rot: moving ? Math.sin(ph) * 2.2 : 0 };
};

// ── shared pieces ────────────────────────────────────────────────────────────────────────────────────────────────
const BG: React.FC<{ id: string; stops: [number, string][] }> = ({ id, stops }) => (
  <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{stops.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}</linearGradient></defs><rect x={-400} y={-400} width={W + 800} height={H + 800} fill={`url(#${id})`} /></g>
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
const Info: React.FC<{ x: number; y: number; k: number; head: string; body: string; w?: number }> = ({ x, y, k, head, body, w = 860 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k})`} opacity={Math.min(1, k * 1.5)}>
    <rect x={-w / 2} y={-70} width={w} height={150} rx={22} fill="#111" opacity={0.9} stroke={GOLD} strokeWidth={5} />
    <rect x={w / 2 - 22} y={-70} width={22} height={150} rx={6} fill="#b01c22" />
    <Txt x={0} y={-14} s={40} fill="#ffcc33">{head}</Txt>
    <Txt x={0} y={46} s={31} fill="#fff">{body}</Txt>
  </g>
) : null;
const Defs: React.FC = () => (
  <defs>
    <filter id="v31soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8" /></filter>
    <filter id="v31glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40" /></filter>
    <filter id="v31bronze" colorInterpolationFilters="sRGB">
      <feColorMatrix type="saturate" values="0" />
      <feComponentTransfer><feFuncR type="table" tableValues="0.16 0.55 0.86 1" /><feFuncG type="table" tableValues="0.10 0.36 0.62 0.86" /><feFuncB type="table" tableValues="0.05 0.16 0.30 0.5" /></feComponentTransfer>
    </filter>
    <filter id="v31grey"><feColorMatrix type="saturate" values="0" /></filter>
  </defs>
);
const Glow: React.FC<{ x: number; y: number; r: number; c: string; o?: number }> = ({ x, y, r, c, o = 0.5 }) => <circle cx={x} cy={y} r={r} fill={c} opacity={o} filter="url(#v31glow)" />;
const Stars: React.FC<{ n?: number; h?: number; t?: number; o?: number }> = ({ n = 70, h = 900, t = 0, o = 1 }) => <g opacity={o}>{Array.from({ length: n }, (_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 50) * h} r={1.2 + rnd(i + 9) * 2.4} fill="#fff" opacity={0.35 + 0.5 * Math.abs(Math.sin(t * 1.5 + i))} />)}</g>;
const Dust: React.FC<{ t: number; x: number; y: number; w: number; h: number; o?: number; c?: string }> = ({ t, x, y, w, h, o = 0.6, c = "#fff6d8" }) => (
  <g>{Array.from({ length: 36 }, (_, i) => <circle key={i} cx={x + rnd(i) * w + Math.sin(t * 0.8 + i) * 12} cy={y + ((rnd(i + 3) * h + t * 14) % h)} r={1.5 + rnd(i + 6) * 2.5} fill={c} opacity={o * (0.4 + 0.6 * Math.abs(Math.sin(t + i)))} />)}</g>
);
const Smoke: React.FC<{ t: number; x: number; y: number; o?: number; s?: number; c?: string }> = ({ t, x, y, o = 0.5, s = 1, c = "#5a524c" }) => (
  <g opacity={o} filter="url(#v31soft)">{Array.from({ length: 6 }, (_, i) => { const k = ((t * 0.35 + i / 6) % 1); return <circle key={i} cx={x + Math.sin(i * 2 + t) * 30 * s + k * 60 * s} cy={y - k * 380 * s} r={(40 + k * 90) * s} fill={c} opacity={1 - k} />; })}</g>
);
const Moon: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 50 }) => <g><circle cx={x} cy={y} r={r * 3} fill="#dfe8ff" opacity={0.07} /><circle cx={x} cy={y} r={r * 1.6} fill="#dfe8ff" opacity={0.1} /><circle cx={x} cy={y} r={r} fill="#f2f0e4" /></g>;
const Muzzle: React.FC<{ x: number; y: number; s?: number; on: boolean }> = ({ x, y, s = 1, on }) => on ? (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M 0 0 L 40 -14 L 30 0 L 40 14 Z" fill="#ffcc44" stroke="#ff7a20" strokeWidth={3} /><circle cx={6} cy={0} r={10} fill="#fff4c0" /></g>
) : null;
// a small figure for the crowds (feet at 0, ~110 tall at s = 1): a Syrian soldier of 1982 (helmet, olive, AK) or a
// militant (beard, dark jacket); aim > 0 raises the rifle, fire flashes the muzzle, ph swings the legs when walking
const Mini: React.FC<{ x: number; y: number; s: number; side: "army" | "rebel" | "civ"; ph?: number; aim?: number; fire?: boolean; fall?: number; seed?: number; flip?: boolean }> = ({ x, y, s, side, ph, aim = 0, fire, fall = 0, seed = 0, flip }) => {
  const sw = ph === undefined ? 0 : Math.sin(ph) * 12;
  const coat = side === "army" ? "#5e6040" : side === "rebel" ? ["#4a4038", "#3a4048", "#5a4a3a"][seed % 3] : ["#7a5a4a", "#3a5a7a", "#6a6a6a", "#8a6a3a"][seed % 4];
  const skin = ["#d2a27c", "#c08a62", "#b07a58"][seed % 3];
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${fall * -85} 0 0)`}>
      <path d={`M -6 -42 L ${-8 + sw * 0.5} 0 M 6 -42 L ${8 - sw * 0.5} 0`} stroke={side === "army" ? "#4a4c32" : "#2a2622"} strokeWidth={8} strokeLinecap="round" />
      <path d="M -16 -80 C -18 -64 -16 -50 -18 -38 L 18 -38 C 16 -50 18 -64 16 -80 Z" fill={coat} stroke={INK} strokeWidth={2.5} />
      <circle cx={0} cy={-92} r={11} fill={skin} stroke={INK} strokeWidth={2.5} />
      {side === "army" && <path d="M -14 -94 C -14 -112 14 -112 14 -94 L 16 -92 L -16 -92 Z" fill="#4e5034" stroke={INK} strokeWidth={2} />}
      {side === "rebel" && <path d="M -10 -88 C -8 -76 8 -76 10 -88 C 6 -84 -6 -84 -10 -88 Z" fill="#1e1a16" />}
      {side === "rebel" && (seed % 2 ? <path d="M -12 -96 C -12 -108 12 -108 12 -96 Z" fill="#f2efe6" stroke={INK} strokeWidth={1.5} /> : <path d="M -12 -94 C -14 -110 14 -110 12 -94 Z" fill="#e8e4dc" stroke="#b01c22" strokeWidth={2} />)}
      {side === "civ" && <path d="M -11 -98 C -10 -106 10 -106 11 -98 Z" fill="#2a2420" />}
      {side !== "civ" && (
        <g transform={`rotate(${-aim * 62} 0 -64)`}>
          <path d="M -4 -64 L 34 -64" stroke="#2a2420" strokeWidth={6} strokeLinecap="round" />
          <path d="M 8 -62 L 6 -54" stroke="#6a4228" strokeWidth={6} />
          <path d="M -6 -64 L 12 -60" stroke={coat} strokeWidth={9} strokeLinecap="round" />
          <Muzzle x={36} y={-64} s={0.7} on={!!fire} />
        </g>
      )}
    </g>
  );
};

// ── hook title ───────────────────────────────────────────────────────────────────────────────────────────────────
const HOOK: { w: string; i: number; gold?: boolean }[][] = [
  [{ w: "پدرِ", i: 0 }, { w: "بشار", i: 1, gold: true }, { w: "اسد،", i: 2, gold: true }],
  [{ w: "یه", i: 3 }, { w: "شهر", i: 4 }, { w: "رو", i: 5 }, { w: "۲۷", i: 6, gold: true }, { w: "روز", i: 9, gold: true }, { w: "محاصره", i: 10 }, { w: "کرد؛", i: 11 }],
  [{ w: "و", i: 12 }, { w: "دنیا", i: 13 }, { w: "هیچی", i: 14 }, { w: "نگفت.", i: 15, gold: true }],
];
const HookTitle: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 190 }}>
      <div style={{ direction: "rtl", fontFamily: FONT_NUM, fontSize: 80, lineHeight: 1.2, textAlign: "center", WebkitTextStroke: "11px #000", paintOrder: "stroke fill", textShadow: "0 6px 0 rgba(0,0,0,0.35)" }}>
        {HOOK.map((ln, li) => (
          <div key={li}>
            {ln.map(({ w, i, gold }) => {
              const k = Math.min(1, Math.max(0, (t - wn(i) + 0.06) / 0.14));
              return <span key={i} style={{ color: gold ? "#ffcc33" : "#fff", opacity: k, display: "inline-block", transform: `scale(${0.85 + 0.15 * k})` }}>{w}{"\u00a0"}</span>;
            })}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ── S0 «پدرِ بشار اسد، یه شهر رو ۲۷ روز محاصره کرد؛ و دنیا هیچی نگفت.» — dusk over Hama: smoke columns over the old
// city, the norias still turning in the river; tanks roll in from both sides and close the ring; Hafez's giant portrait
// hangs on a wall; on «دنیا هیچی نگفت» the frame cools to grey and the sound of the world is a muted TV.
const S0: React.FC = () => {
  const t = useT();
  const mute = lerp(t, wn(13) - 0.1, wn(15), 0, 1);
  return (
    <Stage>
      <Defs />
      <Cam z={lerp(t, 0, cl(1), 1.12, 1.0)} cy={1150}>
        <BG id="s0" stops={[[0, "#2a1a28"], [0.45, "#8a4a3a"], [0.75, "#e08a4a"], [1, "#f2c27a"]]} />
        <Glow x={760} y={980} r={260} c="#ffb060" o={0.55} />
        <HamaCity y={1230} t={t} dmg={0.25} lit={0.3} />
        {[[300, 1020], [620, 980], [880, 1050]].map(([x, y], i) => <Smoke key={i} t={t + i} x={x} y={y} o={0.7} s={1.3} c="#3a3030" />)}
        {/* Hafez's portrait on a wall at the left */}
        <rect x={40} y={560} width={330} height={420} fill="#b8a27a" stroke={INK} strokeWidth={5} />
        <PhotoFrame x={205} y={760} w={240} h={290} k={1} rot={-2}>
          <rect width={240} height={290} fill="#7a8aa0" />
          <Crop x={0} y={0} w={240} h={290}><HafezX variant="suit" mood="stern" /></Crop>
        </PhotoFrame>
        {/* the ring of tanks closing on the city */}
        {[0, 1, 2].map((i) => <Tank60 key={`l${i}`} x={lerp(t, 0.3 + i * 0.3, 3.6, -420, 60 + i * 150) - i * 40} y={1420 + i * 46} s={0.42 + i * 0.05} t={t} light />)}
        {[0, 1].map((i) => <g key={`r${i}`} transform={`translate(${2 * 900} 0) scale(-1 1)`}><Tank60 x={lerp(t, 0.6 + i * 0.3, 3.8, 700, 1000 - i * 160) + 0} y={1440 + i * 50} s={0.44 + i * 0.05} t={-t} light /></g>)}
        <rect x={-100} y={1380} width={1280} height={600} fill="#3a2a22" opacity={0.35} />
        <Dust t={t} x={0} y={1200} w={1080} h={400} o={0.5} c="#f2c27a" />
      </Cam>
      <rect width={W} height={H} fill="#7a8090" opacity={mute * 0.35} style={{ mixBlendMode: "saturation" } as React.CSSProperties} />
      <DateTag x={540} y={1260} k={pop(t, wn(10))} text="حماه، ۱۹۸۲" />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S1 «حافظ اسد، پسرِ یه خانواده‌ی فقیرِ علوی، از یه روستای کوچیک نزدیکِ دریای مدیترانه بود.» — morning in the hills
// of Qardaha: terraced olive groves, a stone farmhouse with a flat roof; the poor family at the door, the boy Hafez in
// front; the camera rises and pans right to the blue Mediterranean on «مدیترانه».
const S1: React.FC = () => {
  const t = useT();
  const a = cl(1), sea = wn(28) - 0.2;
  const pan = lerp(t, sea, sea + 1.0, 0, 1);
  return (
    <Stage>
      <Defs />
      <BG id="s1" stops={[[0, "#8ac0e8"], [0.6, "#d8ecf4"], [1, "#f4ead0"]]} />
      <g transform={`translate(${-pan * 520} ${pan * 80})`}>
        {/* the sea on the right */}
        <rect x={900} y={900} width={1200} height={1100} fill="#3a7ab0" />
        {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${960 + ((i * 110 + t * 40) % 1100)} ${940 + (i % 6) * 60} h 60`} stroke="#bfe0f4" strokeWidth={5} opacity={0.6} strokeLinecap="round" />)}
        <path d="M 1300 960 l 40 -60 l 30 60 Z M 1320 900 v 64" fill="#f4f0e4" stroke={INK} strokeWidth={3} />
        <circle cx={1450} cy={420} r={70} fill="#fff2b0" />
        {/* hills and terraces */}
        <path d="M -200 900 C 100 760 400 720 700 800 C 820 830 900 880 1000 960 L 1000 2000 L -200 2000 Z" fill="#9aae6a" stroke={INK} strokeWidth={4} />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M -200 ${960 + i * 90} C 200 ${900 + i * 90} 600 ${910 + i * 90} 1000 ${1010 + i * 90}`} stroke="#7a8a4a" strokeWidth={5} fill="none" />)}
        {Array.from({ length: 16 }, (_, i) => { const x = -120 + (i % 8) * 140 + (i > 7 ? 70 : 0), y = 950 + Math.floor(i / 8) * 130 + (i % 3) * 10; return <g key={i}><rect x={x - 5} y={y - 10} width={10} height={30} fill="#6a4a2a" /><ellipse cx={x} cy={y - 26} rx={34} ry={24} fill="#6a8a4a" stroke={INK} strokeWidth={2.5} /></g>; })}
        {/* the farmhouse */}
        <rect x={240} y={900} width={380} height={300} fill="#d8c8a4" stroke={INK} strokeWidth={5} />
        <rect x={226} y={888} width={408} height={22} fill="#c8b890" stroke={INK} strokeWidth={4} />
        <path d="M 400 1200 L 400 1050 Q 430 1020 460 1050 L 460 1200 Z" fill="#6a4a2a" stroke={INK} strokeWidth={4} />
        <rect x={290} y={980} width={60} height={60} fill="#3a3028" stroke={INK} strokeWidth={4} />
        <rect x={520} y={980} width={60} height={60} fill="#3a3028" stroke={INK} strokeWidth={4} />
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={250 + (i % 6) * 62} y={910 + Math.floor(i / 6) * 150 + 40} width={50} height={4} fill="#a89878" />)}
        <path d="M 640 1200 C 700 1150 760 1150 800 1200" stroke="#8a6a4a" strokeWidth={8} fill="none" />
        <rect x={-200} y={1200} width={1300} height={800} fill="#b8a478" />
        <path d="M -200 1200 L 1100 1200" stroke={INK} strokeWidth={4} />
        {/* the family */}
        <At x={200} y={1440} h={520}><Civilian kind="man" tone={1} blink={blinkAt(t, 1)} /></At>
        <At x={680} y={1440} h={500}><Civilian kind="woman" tone={0} blink={blinkAt(t, 3)} /></At>
        <At x={440} y={1470} h={360}><Kid seed={0} blink={blinkAt(t, 2)} look={-0.3} /></At>
        {/* chickens */}
        {[0, 1].map((i) => { const x = 820 + i * 60 + Math.sin(t * 2 + i) * 14; return <g key={i} transform={`translate(${x} ${1380 + i * 20})`}><ellipse cx={0} cy={-16} rx={22} ry={16} fill="#f4f0e4" stroke={INK} strokeWidth={3} /><circle cx={16} cy={-30} r={9} fill="#f4f0e4" stroke={INK} strokeWidth={3} /><path d="M 24 -30 l 8 3 l -8 3" fill="#e8a020" /><path d="M 14 -40 q 3 -6 6 0" stroke="#c41e2a" strokeWidth={4} fill="none" /></g>; })}
      </g>
      <Label x={440} y={1060} k={pop(t, wn(18)) * (1 - pan)} text="حافظ، کودکی" s={42} />
      <Info x={540} y={330} k={pop(t, wn(21) - 0.1)} head="علوی‌ها" body="اقلیتی مذهبی؛ حدودِ ۱۰ درصدِ مردمِ سوریه" />
      <DateTag x={540} y={560} k={pop(t, a + 0.2)} text="قرداحه، ۱۹۳۰" />
      <Label x={560} y={900} k={pop(t, wn(29) - 0.05)} text="دریای مدیترانه" s={46} bg="#0e3a5a" fg="#fff" />
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S2 «خلبانِ جنگنده شد؛ و سالِ ۱۹۷۰ با کودتا، قدرت رو توی سوریه گرفت.» — an air base at dawn: the young pilot walks
// to his silver MiG-21, helmet under his arm; the jet rolls and climbs away in a burner glow. On «۱۹۷۰» smash to Damascus
// at night: tanks at the palace gate, Hafez in a general's uniform steps forward, the Baath flag rises behind him.
const S2: React.FC = () => {
  const t = useT();
  const a = cl(2), coup = wn(35) - 0.05;
  const isCoup = t >= coup;
  const go = wn(32);
  const jx = lerp(t, go, coup, 640, 1600), jy = lin(t, go + 0.6, coup, 1250, 700), jr = lin(t, go + 0.5, go + 1.0, 0, -14);
  const p = walk(t, a, go - 0.1, 120, 320, 8);
  return (
    <Stage>
      <Defs />
      {!isCoup ? (
        <g>
          <BG id="s2a" stops={[[0, "#3a5a8a"], [0.6, "#e8b48a"], [1, "#f4d8a8"]]} />
          <circle cx={860} cy={900} r={90} fill="#ffe6a8" opacity={0.85} />
          <path d="M -100 1050 L 1180 1050 L 1180 1100 L -100 1100 Z" fill="#8a8a7a" />
          {[150, 520, 900].map((x) => <g key={x}><path d={`M ${x - 110} 1050 L ${x - 90} 960 L ${x + 90} 960 L ${x + 110} 1050 Z`} fill="#7a7a6a" stroke={INK} strokeWidth={3} /><path d={`M ${x - 90} 960 C ${x - 60} 900 ${x + 60} 900 ${x + 90} 960`} fill="#8a8a78" stroke={INK} strokeWidth={3} /></g>)}
          <rect x={-100} y={1100} width={1280} height={900} fill="#6a6a62" />
          {Array.from({ length: 8 }, (_, i) => <rect key={i} x={i * 160 - lin(t, go, coup, 0, 600) % 160} y={1290} width={90} height={14} fill="#f4f0e4" opacity={0.8} />)}
          <path d="M -100 1100 L 1180 1100" stroke={INK} strokeWidth={4} />
          <MiG x={jx} y={jy} s={0.95} rot={jr} burner={t > go ? 1 : 0} />
          {t > go && t < go + 0.9 && <Smoke t={t} x={jx - 300} y={jy + 30} o={0.4} s={0.6} c="#c8c0b0" />}
          {/* the pilot walks out, then watches */}
          <At x={p.x} y={1500 + p.bob} h={560} rot={p.rot}><HafezX variant="pilot" helmet blink={blinkAt(t)} look={0.6} /></At>
          <Label x={320} y={820} k={pop(t, a + 0.2)} text="خلبانِ میگ ۲۱" s={44} />
          <Info x={540} y={330} k={pop(t, a + 0.5)} head="نیروی هوایی سوریه" body="دوره‌ی خلبانی در شوروی؛ بعدها فرمانده‌ی نیروی هوایی" />
        </g>
      ) : (
        <Cam z={lerp(t, coup, T0, 1.06, 1.0)} cy={1100}>
          <BG id="s2b" stops={[[0, "#0a0e1e"], [1, "#2a2a40"]]} />
          <Stars n={50} h={700} t={t} />
          {/* the palace façade */}
          <rect x={100} y={700} width={880} height={560} fill="#c8bca0" stroke={INK} strokeWidth={5} />
          <path d="M 80 700 L 540 560 L 1000 700 Z" fill="#b8ac90" stroke={INK} strokeWidth={5} />
          {Array.from({ length: 6 }, (_, i) => <rect key={i} x={150 + i * 140} y={760} width={40} height={460} fill="#e0d6c0" stroke={INK} strokeWidth={3} />)}
          {Array.from({ length: 5 }, (_, i) => <rect key={i} x={210 + i * 140} y={820} width={60} height={100} fill={`rgba(255,210,120,${0.5 + 0.3 * Math.sin(t * 3 + i)})`} stroke={INK} strokeWidth={3} />)}
          <g transform={`translate(0 ${lerp(t, coup + 0.3, coup + 1.4, 160, 0)})`}><path d="M 540 560 L 540 380" stroke="#888" strokeWidth={6} /><g transform="translate(540 390)"><SyriaFlag w={180} t={t} kind="baath" pole={false} /></g></g>
          <rect x={-100} y={1260} width={1280} height={700} fill="#3a3838" />
          <Tank60 x={lerp(t, coup, coup + 1.6, -200, 170)} y={1400} s={0.5} t={t} light />
          <g transform="translate(1080 0) scale(-1 1)"><Tank60 x={lerp(t, coup, coup + 1.6, -200, 170)} y={1400} s={0.5} t={t} light /></g>
          <At x={540} y={1470} h={600}><HafezX variant="general" cap mood="stern" blink={blinkAt(t, 1)} /></At>
          {[300, 780].map((x, i) => <At key={x} x={x} y={1430} h={430} flip={i === 1}><SyrSoldier seed={i} /></At>)}
          <Stamp x={540} y={660} k={pop(t, wn(42) - 0.05, 0.25)} text="کودتا" />
          <DateTag x={540} y={330} k={pop(t, coup + 0.05)} text="دمشق، نوامبر ۱۹۷۰" />
          <Label x={540} y={800} k={pop(t, wn(43))} text="رئیس‌جمهور" s={44} />
        </Cam>
      )}
      <Flash t={t} at={coup} d={0.18} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S3 «ولی یه دشمنِ جدی داشت: اخوان‌المسلمین.» — Hafez at his desk under the lamp, his portrait on the wall; behind
// the window the shadows of men gather in the alley; on «اخوان‌المسلمین» they step into the light: armed militants.
const S3: React.FC = () => {
  const t = useT();
  const a = cl(3), rev = wn(53) - 0.05;
  const k = lerp(t, rev, rev + 0.5, 0, 1);
  return (
    <Stage>
      <Defs />
      <BG id="s3" stops={[[0, "#1a1418"], [1, "#2e2420"]]} />
      <Cam z={lerp(t, a, T0, 1.0, 1.05)} cy={1000}>
        {/* the office: left half; the alley seen through the big window on the right */}
        <rect x={0} y={400} width={1080} height={1100} fill="#4a3a2c" />
        <rect x={500} y={520} width={520} height={760} fill="#0e1018" stroke="#2a2018" strokeWidth={16} />
        <g>
          <rect x={500} y={520} width={520} height={760} fill="#1e2230" />
          <Moon x={900} y={620} r={36} />
          <rect x={520} y={700} width={160} height={580} fill="#2a2a34" />
          <rect x={860} y={760} width={160} height={520} fill="#24242e" />
          {[0, 1, 2].map((i) => (
            <g key={i} style={{ filter: `brightness(${0.05 + k * 0.95})` }}>
              <At x={620 + i * 150} y={1260 + (i % 2) * 20} h={380 - i * 10} flip={i === 2}><Ikhwan seed={i} rifle={i !== 1} blink={blinkAt(t, i)} /></At>
            </g>
          ))}
          <Glow x={760} y={1000} r={180} c="#ffcc66" o={0.35 * k} />
        </g>
        <path d="M 760 520 v 760 M 500 900 h 520" stroke="#2a2018" strokeWidth={12} />
        {/* desk, lamp, Hafez */}
        <Glow x={250} y={860} r={240} c="#ffd890" o={0.4} />
        <At x={260} y={1420} h={720}><HafezX variant="suit" mood="stern" blink={blinkAt(t, 2)} look={lerp(t, rev - 0.4, rev, 0, 1)} /></At>
        <rect x={-20} y={1220} width={560} height={40} fill="#6a4228" stroke={INK} strokeWidth={5} />
        <rect x={0} y={1260} width={520} height={260} fill="#4e301c" stroke={INK} strokeWidth={5} />
        <path d="M 60 1220 L 90 1110 L 150 1110 L 170 1220" fill="#2a2a22" stroke={INK} strokeWidth={4} />
        <path d="M 100 1110 L 70 1060 L 170 1060 L 140 1110 Z" fill="#2e6a3a" stroke={INK} strokeWidth={4} />
        <rect x={330} y={1196} width={120} height={22} fill="#f4efe4" stroke={INK} strokeWidth={3} transform="rotate(-5 390 1206)" />
      </Cam>
      <Label x={760} y={420} k={pop(t, rev + 0.1)} text="اخوان‌المسلمین" s={54} bg="#0e2a12" fg="#e8f4d0" />
      <Info x={540} y={250} k={pop(t, a + 0.15)} head="دشمنِ اصلی" body="جنبشی اسلام‌گرا که حکومتِ حزبِ بعث را قبول نداشت" />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S4 «اواخرِ دهه‌ی هفتاد، شبه‌نظامی‌های اخوان، افسرها و طرفدارهای حکومت رو یکی‌یکی ترور می‌کردن.» — a wall of
// photographs of officers and Baath officials; on «یکی‌یکی» a red cross falls on one after another while a gunman's muzzle
// flashes from a dark doorway below.
const PORTS = [{ s: 0, sh: false }, { s: 1, sh: true }, { s: 2, sh: false }, { s: 3, sh: false }, { s: 4, sh: true }, { s: 5, sh: false }];
const S4: React.FC = () => {
  const t = useT();
  const a = cl(4), x0 = wn(64) - 0.1, step = Math.max(0.22, (wn(66) + 0.6 - x0) / 6);
  return (
    <Stage>
      <Defs />
      <BG id="s4" stops={[[0, "#2a2420"], [1, "#16120e"]]} />
      <rect x={60} y={460} width={960} height={960} fill="#3a2e24" stroke="#1a1410" strokeWidth={8} />
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M 60 ${520 + i * 96} H 1020`} stroke="#2e241c" strokeWidth={3} />)}
      {PORTS.map((p, i) => {
        const x = 240 + (i % 3) * 300, y = 680 + Math.floor(i / 3) * 420;
        const hit = t >= x0 + i * step;
        return (
          <g key={i}>
            <PhotoFrame x={x} y={y} w={210} h={250} k={pop(t, a + 0.08 * i)} rot={(i % 2 ? 2 : -2)}>
              <rect width={210} height={250} fill={["#8a9aa8", "#a89a7a", "#9aa88a"][i % 3]} />
              <g filter={hit ? "url(#v31grey)" : undefined}><Crop x={0} y={0} w={210} h={250}><SyrOfficer seed={p.s} shades={p.sh} /></Crop></g>
            </PhotoFrame>
            {hit && <g transform={`translate(${x} ${y}) scale(${pop(t, x0 + i * step, 0.2)})`}><path d="M -100 -110 L 100 110 M 100 -110 L -100 110" stroke="#d01c22" strokeWidth={20} strokeLinecap="round" /></g>}
          </g>
        );
      })}
      {/* a gunman in the doorway below */}
      <rect x={760} y={1250} width={220} height={330} fill="#0a0806" stroke="#1a1410" strokeWidth={6} />
      <At x={860} y={1600} h={330} flip><Ikhwan seed={2} blink={blinkAt(t, 4)} /></At>
      {PORTS.map((_, i) => <Muzzle key={i} x={760} y={1440} s={1.4} on={t > x0 + i * step - 0.05 && t < x0 + i * step + 0.05} />)}
      <DateTag x={540} y={300} k={pop(t, a + 0.1)} text="۱۹۷۶ تا ۱۹۸۰" />
      <Label x={300} y={1300} k={pop(t, wn(65))} text="موجِ ترور" s={50} bg="#5a0a10" fg="#fff" />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S5 «توی دانشکده‌ی توپخونه‌ی حلب، ده‌ها دانشجوی افسری رو به رگبار بستن.» — the artillery school in Aleppo: the
// gate, the sign, the citadel on the horizon; inside, cadets stand in rows in the hall; on «رگبار» the windows flash and
// the rows fall dark.
const S5: React.FC = () => {
  const t = useT();
  const a = cl(5), inside = wn(71) - 0.1, fire = wn(76) - 0.05;
  const inn = t >= inside;
  return (
    <Stage>
      <Defs />
      {!inn ? (
        <Cam z={lerp(t, a, inside, 1.0, 1.18)} cy={1000}>
          <BG id="s5a" stops={[[0, "#8ab0d0"], [1, "#f0dcb0"]]} />
          <path d="M 640 760 L 700 700 L 900 700 L 960 760 Z" fill="#b8a27a" stroke={INK} strokeWidth={4} />
          <rect x={660} y={620} width={260} height={90} fill="#c8b28a" stroke={INK} strokeWidth={4} />
          {Array.from({ length: 7 }, (_, i) => <rect key={i} x={666 + i * 38} y={604} width={22} height={20} fill="#c8b28a" stroke={INK} strokeWidth={2} />)}
          <rect x={-100} y={760} width={1280} height={1200} fill="#d8c8a0" />
          <rect x={140} y={820} width={800} height={460} fill="#e8dcc0" stroke={INK} strokeWidth={5} />
          {Array.from({ length: 8 }, (_, i) => <rect key={i} x={180 + i * 96} y={880} width={54} height={80} fill="#4a5a6a" stroke={INK} strokeWidth={3} />)}
          {Array.from({ length: 8 }, (_, i) => <rect key={i} x={180 + i * 96} y={1020} width={54} height={80} fill="#4a5a6a" stroke={INK} strokeWidth={3} />)}
          <rect x={460} y={1140} width={160} height={140} fill="#5a4a3a" stroke={INK} strokeWidth={4} />
          <rect x={250} y={760} width={580} height={70} rx={8} fill="#1a3a6a" stroke={INK} strokeWidth={4} />
          <Txt x={540} y={808} s={40} fill="#fff">دانشکده‌ی توپخانه‌ی حلب</Txt>
          <g transform="translate(880 1200)"><SyriaFlag w={120} t={t} kind="baath" /></g>
          <rect x={-100} y={1280} width={1280} height={700} fill="#b8a888" />
          <DateTag x={540} y={330} k={pop(t, a + 0.1)} text="حلب، ۱۶ ژوئن ۱۹۷۹" />
        </Cam>
      ) : (
        <Cam z={1 + shake(t, fire, 1.2, 0.01)} cy={1100}>
          <BG id="s5b" stops={[[0, "#5a4a3a"], [1, "#2a2018"]]} />
          <rect x={0} y={500} width={1080} height={900} fill="#c8b490" />
          {Array.from({ length: 4 }, (_, i) => <rect key={i} x={80 + i * 260} y={560} width={140} height={300} fill="#8ab0c8" stroke={INK} strokeWidth={5} />)}
          <rect x={0} y={1200} width={1080} height={800} fill="#8a6a4a" />
          {Array.from({ length: 18 }, (_, i) => {
            const row = Math.floor(i / 6), x = 150 + (i % 6) * 150 + row * 30, y = 1250 + row * 90;
            const down = lerp(t, fire + 0.15 + rnd(i) * 0.6, fire + 0.4 + rnd(i) * 0.6, 0, 1);
            return <Mini key={i} x={x} y={y} s={1.3 + row * 0.15} side="army" seed={i} fall={down} />;
          })}
          {Array.from({ length: 4 }, (_, i) => <Muzzle key={i} x={140 + i * 260} y={760} s={1.6} on={t > fire && Math.sin(t * 60 + i * 2) > 0.3 && t < fire + 1.2} />)}
          <rect width={W} height={H} fill="#8a0a10" opacity={lin(t, fire, fire + 0.6, 0, 0.35)} />
          <Info x={540} y={330} k={pop(t, inside + 0.1)} head="دانشجویانِ افسری" body="بیشترشان علوی بودند" />
        </Cam>
      )}
      <Flash t={t} at={inside} d={0.15} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S6 «تابستونِ ۱۹۸۰، یه نفر به طرفِ حافظ اسد نارنجک پرت کرد؛ یکی رو با پا دور کرد، و محافظش خودشو روی اون یکی انداخت.»
// — the palace steps in Damascus, a state visit, the guard of honour; two grenades arc in from the left; on «با پا»
// Hafez kicks one away down the steps, on «محافظش» the bodyguard dives on the other; the blast lifts him.
const S6: React.FC = () => {
  const t = useT();
  const a = cl(6), th = wn(90) - 0.1, land = wn(92), kick = wn(96) - 0.1, dive = wn(100) - 0.05, boom = wn(105) + 0.05;
  const g1 = lin(t, th, land, 0, 1), g2 = lin(t, th + 0.15, land + 0.15, 0, 1);
  const g1x = t < kick ? -80 + 560 * g1 : 480 - lerp(t, kick, kick + 0.5, 0, 540), g1y = t < kick ? 1000 + 420 * g1 - Math.sin(g1 * Math.PI) * 360 : 1420 + lerp(t, kick, kick + 0.5, 0, 160) - Math.sin(lin(t, kick, kick + 0.5, 0, 1) * Math.PI) * 120;
  const g2x = -80 + 700 * g2, g2y = 1000 + 450 * g2 - Math.sin(g2 * Math.PI) * 380;
  const kickRot = t > kick && t < kick + 0.35 ? -8 * Math.sin(lin(t, kick, kick + 0.35, 0, 1) * Math.PI) : 0;
  const dv = lerp(t, dive, dive + 0.45, 0, 1);
  return (
    <Stage>
      <Defs />
      <Cam z={1.0 + shake(t, boom, 0.6, 0.012) + lin(t, a, T0, 0, 0.04)} cy={1200} dx={shake(t, boom, 0.6, 16)}>
        <BG id="s6" stops={[[0, "#9ac4e8"], [1, "#f4e6c8"]]} />
        {/* palace façade and steps */}
        <rect x={60} y={560} width={960} height={720} fill="#ece2cc" stroke={INK} strokeWidth={5} />
        {Array.from({ length: 7 }, (_, i) => <rect key={i} x={110 + i * 135} y={620} width={44} height={660} fill="#f8f2e2" stroke={INK} strokeWidth={3} />)}
        <path d="M 40 560 L 540 440 L 1040 560 Z" fill="#e0d6be" stroke={INK} strokeWidth={5} />
        <g transform="translate(540 380)"><SyriaFlag w={150} t={t} kind="baath" /></g>
        {[0, 1, 2, 3].map((i) => <rect key={i} x={-100} y={1280 + i * 50} width={1280} height={50} fill={i % 2 ? "#d8ccb4" : "#cfc2a8"} stroke={INK} strokeWidth={3} />)}
        <rect x={-100} y={1480} width={1280} height={500} fill="#b8aa8e" />
        <path d="M 340 1300 L 740 1300 L 800 1480 L 280 1480 Z" fill="#b01c22" opacity={0.85} />
        {/* the guard of honour at the right */}
        {[0, 1].map((i) => <At key={i} x={900 + i * 90} y={1290} h={360}><SyrSoldier seed={i + 2} rifle /></At>)}
        {/* Hafez and the bodyguard */}
        <g transform={`rotate(${kickRot} 560 1460)`}><At x={560} y={1460} h={600}><HafezX variant="suit" mood={t > th ? "scared" : "stern"} blink={blinkAt(t)} look={t > th ? -1 : 0} /></At></g>
        {t > kick && t < kick + 0.3 && <path d="M 520 1420 L 460 1440" stroke="#25272c" strokeWidth={26} strokeLinecap="round" />}
        <g transform={`translate(${-dv * 140} ${dv * 120 - (t > boom ? lerp(t, boom, boom + 0.3, 0, 60) : 0)}) rotate(${-dv * 80} 760 1460)`}>
          <At x={760} y={1460} h={600}><Bodyguard /></At>
        </g>
        {g1 > 0 && t < kick + 0.55 && <Grenade x={g1x} y={g1y} s={0.9} rot={t * 400} />}
        {g2 > 0 && t < dive + 0.3 && <Grenade x={g2x} y={g2y} s={0.9} rot={t * 380} />}
        <Blast x={60} y={1600} k={lin(t, kick + 0.55, kick + 1.4, 0, 1)} s={0.6} />
        <Blast x={620} y={1480} k={lin(t, boom, boom + 0.9, 0, 1)} s={0.7} />
        {/* trajectory of the throw, dashed */}
        {t > th && t < land + 0.4 && <path d="M -80 1000 Q 200 600 480 1420" stroke="#fff" strokeWidth={4} strokeDasharray="12 14" fill="none" opacity={0.5} />}
      </Cam>
      <DateTag x={540} y={300} k={pop(t, a + 0.1)} text="دمشق، ۲۶ ژوئن ۱۹۸۰" />
      <Label x={340} y={760} k={pop(t, wn(90))} text="۲ نارنجک" s={48} bg="#5a0a10" fg="#fff" />
      <Info x={540} y={500} k={pop(t, boom + 0.15)} head="محافظ کشته شد" body="حافظ اسد فقط زخمیِ سطحی شد" />
      <Flash t={t} at={boom} d={0.2} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S7 «فرداش، نیروهای برادرش رفعت، رفتن زندانِ تدمر، و صدها زندانی رو توی سلول‌ها کشتن.» — Rifaat in his red beret;
// at dawn helicopters come in low over the desert to the walled prison of Tadmur, palms of Palmyra and the ruins behind;
// on «کشتن» the cell windows flash and the sky turns red.
const S7: React.FC = () => {
  const t = useT();
  const go = wn(110) - 0.1, kill = wn(118) - 0.1;
  return (
    <Stage>
      <Defs />
      <BG id="s7" stops={[[0, "#3a2a40"], [0.55, "#d8865a"], [1, "#f2c48a"]]} />
      <rect width={W} height={H} fill="#8a0a10" opacity={lin(t, kill, kill + 0.6, 0, 0.35)} />
      <circle cx={820} cy={980} r={80} fill="#ffd890" opacity={0.8} />
      {/* Palmyra's columns on the horizon */}
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={60 + i * 34} y={900 + (i % 3) * 8} width={14} height={110 - (i % 3) * 8} fill="#c89a6a" stroke={INK} strokeWidth={2} />)}
      <rect x={50} y={892} width={300} height={12} fill="#c89a6a" stroke={INK} strokeWidth={2} />
      <rect x={-100} y={1010} width={1280} height={1000} fill="#d8b07a" />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-100 + i * 260} ${1060 + (i % 3) * 30} q 80 -24 160 0`} stroke="#c09a68" strokeWidth={4} fill="none" />)}
      <Prison x={560} y={1290} s={0.95} night={false} />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={250 + i * 80} y={1160} width={30} height={30} fill={t > kill && Math.sin(t * 50 + i * 3) > 0.2 ? "#ffcc44" : "#2a2420"} />)}
      {[0, 1, 2].map((i) => <Heli key={i} x={lerp(t, go + i * 0.35, kill + 1.4, -400 - i * 300, 300 + i * 300)} y={760 + i * 150 + Math.sin(t * 3 + i) * 8} s={0.75 - i * 0.12} t={t} rot={6} />)}
      {/* Rifaat's framed portrait */}
      <PhotoFrame x={540} y={500} w={300} h={340} k={pop(t, wn(108) - 0.1)} rot={-2} label="رفعت اسد">
        <rect width={300} height={340} fill="#8a9a7a" />
        <Crop x={0} y={0} w={300} h={340}><Rifaat beret blink={blinkAt(t, 3)} /></Crop>
      </PhotoFrame>
      <DateTag x={540} y={1400} k={pop(t, wn(111) - 0.1)} text="زندانِ تدمر، ۲۷ ژوئن ۱۹۸۰" />
            <Label x={840} y={880} k={pop(t, wn(114))} text="صدها زندانی" s={44} bg="#5a0a10" fg="#fff" />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S8 «یه قانون هم تصویب شد: عضویت توی اخوان، یعنی اعدام.» — the law on the desk under the lamp: «قانونِ ۴۹»; a pen
// signs it; on «اعدام» a red stamp slams down and the lamp swings.
const S8: React.FC = () => {
  const t = useT();
  const a = cl(8), sign = wn(123), hit = wn(129) - 0.08;
  const sw = t > hit ? Math.sin((t - hit) * 7) * 6 * Math.exp(-(t - hit) * 1.5) : 0;
  return (
    <Stage>
      <Defs />
      <Cam z={lerp(t, a, T0, 1.0, 1.06) + shake(t, hit, 0.3, 0.01)} cy={1000}>
        <BG id="s8" stops={[[0, "#1a1410"], [1, "#2e2218"]]} />
        <g transform={`rotate(${sw} 540 0)`}><path d="M 540 0 L 540 320" stroke="#222" strokeWidth={5} /><path d="M 440 380 L 480 320 L 600 320 L 640 380 Z" fill="#2e6a3a" stroke={INK} strokeWidth={4} /><Glow x={540} y={700} r={320} c="#ffd890" o={0.35} /></g>
        <rect x={-100} y={980} width={1280} height={1000} fill="#5e3a20" />
        <rect x={-100} y={960} width={1280} height={30} fill="#7a4e2c" stroke={INK} strokeWidth={5} />
        {/* the document */}
        <g transform="translate(540 1060) rotate(-3)">
          <rect x={-300} y={-360} width={600} height={760} rx={10} fill="#fbf7ee" stroke={INK} strokeWidth={6} />
          <circle cx={0} cy={-280} r={40} fill="none" stroke="#c8a848" strokeWidth={5} />
          <path d="M -18 -280 l 18 -22 l 18 22 l -18 22 Z" fill="#c8a848" />
          <Txt x={0} y={-180} s={58}>قانونِ شماره‌ی ۴۹</Txt>
          <Txt x={0} y={-110} s={34} fill="#5a4a3a">جمهوریِ عربیِ سوریه، ۷ ژوئیه ۱۹۸۰</Txt>
          {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-240} y={-50 + i * 50} width={480 - (i % 2) * 90} height={12} rx={6} fill="#cfc6b4" />)}
          <Txt x={0} y={290} s={40} fill="#5a0a10">عضویت در اخوان = اعدام</Txt>
          {/* the signature being drawn */}
          <path d="M -200 360 c 30 -40 60 30 90 -10 s 50 -30 80 10 s 40 -20 70 0" stroke="#1a2a6a" strokeWidth={6} fill="none" strokeLinecap="round" strokeDasharray="420" strokeDashoffset={420 * (1 - lin(t, sign, sign + 0.9, 0, 1))} />
        </g>
        <g transform={`translate(${340 + lin(t, sign, sign + 0.9, 0, 220)} ${1410 + Math.sin(t * 20) * (t > sign && t < sign + 0.9 ? 6 : 0)}) rotate(-35)`}><rect x={-10} y={-160} width={20} height={160} rx={6} fill="#1a1a1a" stroke={INK} strokeWidth={3} /><path d="M -10 0 L 0 26 L 10 0 Z" fill="#c8a848" stroke={INK} strokeWidth={2} /></g>
        <Stamp x={540} y={1180} k={pop(t, hit, 0.2)} text="اعدام" s={90} />
      </Cam>
      <Info x={540} y={320} k={pop(t, a + 0.15)} head="قانونِ ۴۹" body="حکمِ عضویت در اخوان‌المسلمین: مرگ" />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S9 «فوریه‌ی ۱۹۸۲، توی شهرِ حماه، سربازها خونه‌به‌خونه دنبالِ شورشی‌ها می‌گشتن.» — a cold blue February morning in
// Hama: the norias turning on the Orontes, the old city on the hill; a patrol walks the lane, a soldier knocks, a door
// opens; the calendar page reads 2 February.
const S9: React.FC = () => {
  const t = useT();
  const a = cl(9), lane = wn(141) - 0.15;
  const inLane = t >= lane;
  return (
    <Stage>
      <Defs />
      {!inLane ? (
        <Cam z={lerp(t, a, lane, 1.0, 1.1)} cy={1100}>
          <BG id="s9a" stops={[[0, "#7a9ab8"], [1, "#d8dce0"]]} />
          <HamaCity y={1180} t={t} tone="#d0c4a8" />
          <rect x={-100} y={1320} width={1280} height={700} fill="#8a9a7a" />
          <CalPage x={860} y={560} s={0.9} day="۲" month="فوریه" rot={6} />
          <DateTag x={540} y={330} k={pop(t, wn(137) - 0.1)} text="حماه، ۲ فوریه ۱۹۸۲" />
          <Label x={540} y={760} k={pop(t, wn(140) - 0.05)} text="حماه" s={60} />
          <Info x={540} y={1330} k={pop(t, wn(139))} head="چهارمین شهرِ سوریه" body="معروف به چرخ‌های آبیِ چوبی روی رودِ عاصی" />
        </Cam>
      ) : (
        <Cam z={lerp(t, lane, T0, 1.0, 1.05)} cy={1100}>
          <BG id="s9b" stops={[[0, "#9ab0c8"], [1, "#e0dcd0"]]} />
          {/* a narrow lane of stone houses */}
          <path d="M 0 400 L 340 700 L 340 1300 L 0 1700 Z" fill="#c8b48e" stroke={INK} strokeWidth={5} />
          <path d="M 1080 400 L 740 700 L 740 1300 L 1080 1700 Z" fill="#bca882" stroke={INK} strokeWidth={5} />
          <path d="M 340 1300 L 740 1300 L 1080 1700 L 0 1700 Z" fill="#a89a80" />
          <rect x={340} y={700} width={400} height={600} fill="#d8c8a4" stroke={INK} strokeWidth={4} />
          <path d="M 480 1300 L 480 1120 Q 540 1060 600 1120 L 600 1300 Z" fill="#5a3a22" stroke={INK} strokeWidth={4} />
          {[[120, 760], [180, 1100], [900, 760], [880, 1100]].map(([x, y], i) => <path key={i} d={`M ${x - 40} ${y + 90} L ${x - 40} ${y + 20} Q ${x} ${y - 20} ${x + 40} ${y + 20} L ${x + 40} ${y + 90} Z`} fill="#3a3028" stroke={INK} strokeWidth={3} />)}
          <path d="M 20 1620 L 20 1300 Q 120 1220 220 1300 L 220 1620 Z" fill="#6a4a2a" stroke={INK} strokeWidth={5} transform={`rotate(0)`} />
          {/* the door opening at the left */}
          <path d={`M 20 1620 L 20 1300 Q 120 1220 220 1300 L 220 1620 Z`} fill="#1a1410" />
          <path d={`M 20 1620 L 20 1300 Q ${120 - lerp(t, wn(143), wn(144), 0, 140)} 1220 ${220 - lerp(t, wn(143), wn(144), 0, 160)} 1300 L ${220 - lerp(t, wn(143), wn(144), 0, 160)} 1620 Z`} fill="#6a4a2a" stroke={INK} strokeWidth={5} />
          {[0, 1, 2].map((i) => { const p = walk(t, lane, wn(143) - 0.1, 900 + i * 110, 380 + i * 170, 9); return <At key={i} x={p.x} y={1470 + i * 15 + p.bob} h={420 - i * 30} rot={p.rot} flip><SyrSoldier seed={i} rifle /></At>; })}
          {t > wn(142) && t < wn(143) && <g><Txt x={260} y={1240} s={44} fill="#fff" stroke="#000" sw={8}>تق تق!</Txt></g>}
          <Label x={540} y={420} k={pop(t, wn(142))} text="خانه‌به‌خانه" s={52} />
        </Cam>
      )}
      <Flash t={t} at={lane} d={0.12} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S10 «شورشی‌ها کمین کردن؛ و از بلندگوی مسجدها، مردمو به قیام، علیه دولت دعوت کردن.» — night, the patrol in the lane;
// gunmen rise on the rooftops and open fire; the camera tilts up to a minaret, its loudspeakers ringing over the dark city.
const S10: React.FC = () => {
  const t = useT();
  const amb = wn(147) - 0.05, up = wn(150) - 0.1;
  const tilt = lerp(t, up, up + 0.9, 0, 1);
  return (
    <Stage>
      <Defs />
      <g transform={`translate(0 ${tilt * 900})`}>
        <BG id="s10" stops={[[0, "#060814"], [0.5, "#141a2e"], [1, "#2a2a3a"]]} />
        <Stars n={60} h={900} t={t} o={0.8} />
        <Moon x={860} y={-420} r={44} />
        {/* the minaret with loudspeakers (seen when the camera tilts up) */}
        <MinaretH x={540} y={600} h={1100} c="#b8ac90" />
        <Speaker x={600} y={-180} s={1.1} on={lin(t, wn(151), wn(151) + 0.3, 0, 1)} t={t} />
        <g transform="translate(480 -180) scale(-1 1)"><Speaker x={0} y={0} s={1.1} on={lin(t, wn(151), wn(151) + 0.3, 0, 1)} t={t} /></g>
        {/* rooftops and the lane */}
        <HamaCity y={1260} t={t} lit={0.6} river={false} norias={false} tone="#6a6070" />
        <rect x={-100} y={1260} width={1280} height={800} fill="#2a2630" />
        {[0, 1, 2, 3].map((i) => <Mini key={i} x={260 + i * 120} y={1420 + (i % 2) * 20} s={1.6} side="army" seed={i} ph={t < amb ? t * 9 + i : undefined} fall={lerp(t, amb + 0.3 + i * 0.2, amb + 0.6 + i * 0.2, 0, i % 2 ? 1 : 0)} />)}
        {[[120, 1020], [860, 980], [980, 1060]].map(([x, y], i) => {
          const rise = lerp(t, amb - 0.2 + i * 0.1, amb + 0.2 + i * 0.1, 60, 0);
          return <Mini key={i} x={x} y={y + rise} s={2.2} side="rebel" seed={i} aim={0.45} flip={x > 540} fire={t > amb && Math.sin(t * 40 + i * 2) > 0.4} />;
        })}
      </g>
      <Label x={540} y={1300} k={pop(t, wn(147)) * (1 - tilt)} text="کمین!" s={56} bg="#5a0a10" fg="#fff" />
      <g opacity={fade(t, wn(155) - 0.1, 0.2)}><Txt x={540} y={560} s={70} fill="#ffe680" stroke="#000" sw={10}>«قیام کنید!»</Txt></g>
      <Info x={540} y={330} k={pop(t, up + 0.6)} head="بلندگوی مسجدها" body="دعوت از مردمِ حماه به قیام علیهِ دولت" />
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S11 «ده‌ها نفر از مقام‌های حکومت توی شهر کشته شدن.» — morning: the Baath party office in Hama smoking, the party sign
// hanging askew; a counter of the dead officials ticks up.
const S11: React.FC = () => {
  const t = useT();
  const a = cl(11);
  const sign = lerp(t, a + 0.6, a + 1.4, 0, 1);
  return (
    <Stage>
      <Defs />
      <Cam z={lerp(t, a, T0, 1.0, 1.06)} cy={1100}>
        <BG id="s11" stops={[[0, "#6a6a72"], [1, "#c8bca8"]]} />
        <rect x={120} y={640} width={840} height={720} fill="#d8ccb0" stroke={INK} strokeWidth={5} />
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={170 + (i % 6) * 130} y={720 + Math.floor(i / 6) * 230} width={70} height={130} fill={i % 4 === 1 ? "#1a1410" : "#4a5a6a"} stroke={INK} strokeWidth={3} />)}
        {Array.from({ length: 4 }, (_, i) => <path key={i} d={`M ${180 + i * 230} ${700 + (i % 2) * 230} q 30 -40 70 -20`} stroke="#1a1410" strokeWidth={14} opacity={0.5} />)}
        <g transform={`rotate(${sign * 18} 300 640)`}><rect x={260} y={560} width={560} height={90} fill="#1a3a6a" stroke={INK} strokeWidth={4} /><Txt x={540} y={622} s={44} fill="#fff">حزبِ بعث - حماه</Txt></g>
        <Smoke t={t} x={420} y={760} o={0.7} s={1.5} c="#2a2424" />
        <Smoke t={t + 2} x={760} y={980} o={0.6} s={1.2} c="#3a3030" />
        <rect x={-100} y={1360} width={1280} height={700} fill="#8a8070" />
        <At x={860} y={1460} h={300}><Ikhwan seed={1} /></At>
        <At x={960} y={1470} h={290} flip><Ikhwan seed={0} /></At>
      </Cam>
      <Counter x={540} y={330} k={pop(t, a + 0.1)} value={`${fa(Math.round(lin(t, a + 0.2, a + 2.2, 0, 70)))}+`} label="مقامِ دولتی کشته شد" />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S12 «حافظ اسد تصمیمشو گرفت.» — his office at night: Hafez at the desk, the red phone; he picks it up; the camera
// pushes in on the shoulders (never closer than head and shoulders).
const S12: React.FC = () => {
  const t = useT();
  const a = cl(12), pick = wn(171) - 0.1;
  return (
    <Stage>
      <Defs />
      <Cam z={lerp(t, a, T0, 1.0, 1.12)} cy={1000}>
        <BG id="s12" stops={[[0, "#120e10"], [1, "#2a1e1a"]]} />
        <rect x={300} y={360} width={480} height={400} fill="#3a2a20" stroke="#6a5030" strokeWidth={10} />
        <g transform="translate(540 560)"><SyriaFlag w={300} t={t} kind="baath" pole={false} /></g>
        <Glow x={540} y={900} r={300} c="#ffcc80" o={0.35} />
        <At x={540} y={1500} h={820}><HafezX variant="suit" mood="stern" blink={blinkAt(t, 5)} look={t < pick ? 0.6 : 0} /></At>
        <rect x={-100} y={1240} width={1280} height={60} fill="#6a4228" stroke={INK} strokeWidth={5} />
        <rect x={-100} y={1300} width={1280} height={600} fill="#4e301c" />
        {/* the red phone rings until he decides; then silence */}
        <g transform={`rotate(${t < pick ? Math.sin(t * 60) * 4 : 0} 845 1250)`}>
          <rect x={760} y={1180} width={170} height={70} rx={18} fill="#b01c22" stroke={INK} strokeWidth={4} />
          <circle cx={845} cy={1215} r={22} fill="#e8e0d0" stroke={INK} strokeWidth={3} />
          <path d="M 770 1170 C 770 1140 920 1140 920 1170 L 900 1180 L 790 1180 Z" fill="#b01c22" stroke={INK} strokeWidth={4} />
        </g>
        {t < pick && [0, 1].map((k) => { const q = (t * 2 + k / 2) % 1; return <path key={k} d={`M ${930 + q * 40} ${1130 - q * 30} q 20 40 0 80`} stroke="#ffcc33" strokeWidth={6} fill="none" opacity={1 - q} />; })}
      </Cam>
      <Label x={540} y={300} k={pop(t, wn(171))} text="تصمیم" s={60} bg="#5a0a10" fg="#fff" />
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S13 «ارتش شهر رو محاصره کرد؛ برق و تلفن قطع شد، و هیچ خبرنگاری اجازه‌ی ورود نداشت.» — a map of Hama: tank icons close
// a red ring; on «برق و تلفن» the city on the horizon goes dark and the wires snap; on «خبرنگاری» a reporter with a camera
// is turned back at the checkpoint by a soldier's raised hand.
const S13: React.FC = () => {
  const t = useT();
  const a = cl(13), cut = wn(178) - 0.1, rep = wn(184) - 0.15;
  const ring = lerp(t, a, wn(177), 0, 1);
  const phase = t < cut ? 0 : t < rep ? 1 : 2;
  return (
    <Stage>
      <Defs />
      {phase === 0 && (
        <g>
          <BG id="s13a" stops={[[0, "#e8dcc0"], [1, "#d8c8a0"]]} />
          {Array.from({ length: 20 }, (_, i) => <path key={i} d={`M 0 ${300 + i * 80} H 1080 M ${i * 60} 300 V 1900`} stroke="#c8b890" strokeWidth={2} />)}
          <path d="M -50 1050 C 200 1000 300 1100 540 1060 C 760 1020 900 1120 1130 1080" stroke="#5a8ab0" strokeWidth={26} fill="none" />
          <ellipse cx={540} cy={1060} rx={250} ry={200} fill="#c8a878" stroke={INK} strokeWidth={4} />
          <Txt x={540} y={1080} s={64}>حماه</Txt>
          <circle cx={540} cy={1060} r={430 - ring * 120} fill="none" stroke="#c41e2a" strokeWidth={10} strokeDasharray="30 18" opacity={ring} />
          {Array.from({ length: 12 }, (_, i) => { const q = (i / 12) * Math.PI * 2, r = 520 - ring * 210; return <g key={i} transform={`translate(${540 + Math.cos(q) * r} ${1060 + Math.sin(q) * r * 0.9}) rotate(${(q * 180) / Math.PI + 180})`} opacity={ring > i / 14 ? 1 : 0}><rect x={-26} y={-16} width={52} height={32} rx={6} fill="#4e5034" stroke={INK} strokeWidth={3} /><rect x={0} y={-5} width={40} height={10} fill="#3a3c26" /></g>; })}
          <Info x={540} y={330} k={pop(t, a + 0.1)} head="ارتش در محاصره‌ی شهر" body="لشکرِ سوم و «گروهان‌های دفاع» به فرماندهیِ رفعت" />
          <Label x={540} y={1560} k={0} text="" />
        </g>
      )}
      {phase === 1 && (
        <g>
          <BG id="s13b" stops={[[0, "#0a0e1a"], [1, "#262434"]]} />
          <Stars n={50} h={800} t={t} />
          <HamaCity y={1180} t={t} lit={lerp(t, cut + 0.1, cut + 0.5, 1, 0)} river={false} norias={false} tone="#5a5464" />
          <rect x={-100} y={1180} width={1280} height={800} fill="#22202a" />
          <Pole x={200} y={1500} h={600} cut={lerp(t, wn(181) - 0.1, wn(181) + 0.5, 0, 1)} span={700} />
          <Pole x={900} y={1500} h={600} cut={lerp(t, wn(181), wn(181) + 0.5, 0, 1)} span={0} />
          <Label x={540} y={420} k={pop(t, cut + 0.05)} text="برق و تلفن قطع شد" s={50} bg="#111" fg="#ffcc33" />
        </g>
      )}
      {phase === 2 && (
        <Cam z={lerp(t, rep, T0, 1.0, 1.05)} cy={1200}>
          <BG id="s13c" stops={[[0, "#8a9aa8"], [1, "#d8d0c0"]]} />
          <HamaCity y={1080} t={t} dmg={0.1} river={false} norias={false} tone="#c0b49a" />
          <Smoke t={t} x={500} y={980} o={0.6} s={1.2} c="#3a3030" />
          <rect x={-100} y={1080} width={1280} height={900} fill="#9a9080" />
          {/* the checkpoint barrier */}
          <rect x={180} y={1300} width={30} height={200} fill="#c41e2a" stroke={INK} strokeWidth={3} />
          <path d="M 195 1310 L 900 1310" stroke="#f4f0e4" strokeWidth={22} />
          {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${220 + i * 85} 1300 l 40 0 l -20 20 l -40 0 Z`} fill="#c41e2a" />)}
          <path d="M 195 1310 L 900 1310" stroke={INK} strokeWidth={3} opacity={0.5} />
          {Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={100 + i * 46} cy={1480 - (i % 2) * 30} rx={30} ry={18} fill="#b8aa7a" stroke={INK} strokeWidth={2} />)}
          <At x={330} y={1560} h={560}><SyrSoldier seed={1} rifle mood="stern" /></At>
          <g transform={`translate(${lerp(t, rep + 0.8, rep + 1.4, 0, 60)} 0)`}><At x={760} y={1580} h={540} flip><Journalist mood="scared" blink={blinkAt(t, 2)} /></At></g>
          <rect x={640} y={1150} width={90} height={60} rx={8} fill="#2a2a2a" stroke={INK} strokeWidth={3} />
          <circle cx={640} cy={1180} r={22} fill="#4a5a7a" stroke={INK} strokeWidth={3} />
          <Txt x={690} y={1240} s={26} fill="#fff">PRESS</Txt>
          <Stamp x={540} y={500} k={pop(t, wn(187) - 0.1, 0.25)} text="ورود ممنوع" />
          <Info x={540} y={300} k={pop(t, rep + 0.1)} head="بی‌خبری" body="هفته‌ها بعد، خبرش به دنیا رسید" />
        </Cam>
      )}
      <Flash t={t} at={cut} d={0.12} />
      <Flash t={t} at={rep} d={0.12} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S14 «توپخونه‌ها شب و روز، محله‌های قدیمیِ شهر رو کوبیدن.» — a battery of howitzers on the hill fires in turn; shells
// arc over to the old city, which bursts in fire; the sky swings from night (on «شب») to day (on «روز») and back.
const S14: React.FC = () => {
  const t = useT();
  const a = cl(14);
  const night = t < wn(192) - 0.1 ? 1 : t < wn(193) + 0.3 ? 0 : 1;
  const sky = lerp(t, wn(192) - 0.2, wn(192) + 0.2, 1, 0) * (1 - lerp(t, wn(195), wn(196) + 0.2, 0, 1)) + lerp(t, wn(195), wn(196) + 0.2, 0, 1);
  const P = 0.75;
  return (
    <Stage>
      <Defs />
      <Cam z={1 + shake(t, a + 0.3, 3.5, 0.004)} cy={1100}>
        <BG id="s14d" stops={[[0, "#8aa8c8"], [1, "#e8d8b8"]]} />
        <g opacity={sky}><BG id="s14n" stops={[[0, "#05060e"], [1, "#2a1e2a"]]} /><Stars n={60} h={700} t={t} /></g>
        <HamaCity y={1000} t={t} dmg={lin(t, a, T0, 0.3, 0.6)} lit={sky * 0.4} river={false} norias={false} tone={night ? "#8a8070" : "#c8b898"} />
        {Array.from({ length: 4 }, (_, i) => {
          const ph = ((t - a) / P + i * 0.25) % 1, x1 = 200 + i * 220;
          return <g key={i}><Shell x0={140 + i * 260} y0={1300} x1={x1} y1={900} k={ph * 1.4} h={500} /><Blast x={x1} y={960} k={(ph * 1.4 - 1) / 0.4} s={0.6} /></g>;
        })}
        <rect x={-100} y={1240} width={1280} height={800} fill={night ? "#3a3428" : "#8a7a58"} />
        <path d="M -100 1240 C 300 1200 700 1220 1180 1260" stroke={INK} strokeWidth={4} fill="none" />
        {[0, 1, 2].map((i) => { const ph = ((t - a) / P + i * 0.33) % 1; return <Howitzer key={i} x={150 + i * 330} y={1400 + i * 10} s={0.85} fire={ph < 0.25 ? ph / 0.25 : 0} />; })}
        {[0, 1].map((i) => <At key={i} x={330 + i * 330} y={1420} h={280}><SyrSoldier seed={i} rifle={false} /></At>)}
      </Cam>
      <Label x={540} y={330} k={pop(t, wn(190) - 0.05)} text={t < wn(192) - 0.1 ? "شب" : t < wn(193) ? "روز" : "شب و روز"} s={60} />
      <Info x={540} y={560} k={pop(t, wn(193))} head="شهرِ قدیم" body="محله‌های تاریخیِ کیلانیه و بارودیه تقریباً نابود شدند" />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S15 «بعد بولدوزرها اومدن، و خونه‌ها و مسجدها رو با خاک یکی کردن.» — dust and smoke over the ruins: two bulldozers
// grind in from the left; on «خونه‌ها» a house folds, on «مسجدها» a dome caves in and the minaret topples.
const S15: React.FC = () => {
  const t = useT();
  const a = cl(15), hs = wn(202) - 0.1, ms = wn(204) - 0.05;
  const house = lerp(t, hs, hs + 0.6, 0, 1), dome = lerp(t, ms, ms + 0.5, 0, 1), mfall = lerp(t, ms + 0.3, ms + 1.2, 0, 1);
  return (
    <Stage>
      <Defs />
      <Cam z={lerp(t, a, T0, 1.0, 1.05) + shake(t, ms, 0.5, 0.01)} cy={1150}>
        <BG id="s15" stops={[[0, "#8a8478"], [1, "#d8c8a8"]]} />
        <HamaCity y={1000} t={t} dmg={0.75} river={false} norias={false} tone="#a89a80" />
        <Smoke t={t} x={300} y={900} o={0.6} s={1.4} c="#5a524c" />
        {/* the mosque on the right */}
        <g>
          <rect x={620} y={1050} width={380} height={250} fill="#d8c8a4" stroke={INK} strokeWidth={4} />
          {Array.from({ length: 4 }, (_, i) => <path key={i} d={`M ${650 + i * 90} 1300 L ${650 + i * 90} 1180 Q ${680 + i * 90} 1140 ${710 + i * 90} 1180 L ${710 + i * 90} 1300 Z`} fill="#5a4a3a" stroke={INK} strokeWidth={3} />)}
          <g transform={`translate(0 ${dome * 140}) scale(1 ${1 - dome * 0.6})`} style={{ transformOrigin: "810px 1050px" }}>
            <path d="M 690 1050 C 690 880 930 880 930 1050 Z" fill="#7a9a8a" stroke={INK} strokeWidth={4} />
          </g>
          <g transform={`rotate(${mfall * mfall * 75} 1010 1300)`}><MinaretH x={1010} y={1300} h={420} /></g>
        </g>
        {/* the house that folds */}
        <g transform={`translate(0 ${house * 160}) scale(1 ${1 - house * 0.7})`} style={{ transformOrigin: "400px 1300px" }}>
          <rect x={260} y={1000} width={280} height={300} fill="#c8b48e" stroke={INK} strokeWidth={4} />
          <rect x={300} y={1060} width={60} height={70} fill="#3a3028" />
          <rect x={430} y={1060} width={60} height={70} fill="#3a3028" />
        </g>
        <rect x={-100} y={1300} width={1280} height={800} fill="#9a8a6a" />
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${40 + i * 110} 1330 l 30 -26 l 40 10 l 20 18 Z`} fill="#b8a888" stroke={INK} strokeWidth={2} />)}
        <Bulldozer x={lerp(t, a, hs + 0.2, -260, 160)} y={1460} s={0.85} t={t} blade={0} />
        <Bulldozer x={lerp(t, a + 0.4, ms, -500, 520)} y={1560} s={0.75} t={t} blade={0} />
        {(house > 0 || dome > 0) && Array.from({ length: 10 }, (_, i) => <circle key={i} cx={300 + i * 70} cy={1250 - lin(t, hs, T0, 0, 180) - (i % 3) * 30} r={60 + lin(t, hs, T0, 0, 80)} fill="#d8c6a2" opacity={0.6 * (1 - lin(t, hs + 1.5, T0, 0, 0.6))} />)}
      </Cam>
      <Info x={540} y={330} k={pop(t, wn(204))} head="ده‌ها مسجد و کلیسا" body="بخشِ بزرگی از شهرِ قدیم صاف شد" />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S16 «محاصره ۲۷ روز طول کشید.» — the February calendar: pages tear off one after another, the counter runs to 27.
const S16: React.FC = () => {
  const t = useT();
  const a = cl(16);
  const n = Math.round(lin(t, a + 0.2, wn(214) + 0.1, 1, 27));
  return (
    <Stage>
      <Defs />
      <BG id="s16" stops={[[0, "#2a2420"], [1, "#4a3a2c"]]} />
      <Glow x={540} y={900} r={340} c="#ffcc80" o={0.25} />
      {Array.from({ length: 4 }, (_, i) => { const d = n - i; if (d < 1) return null; return <CalPage key={d} x={540 + i * 0} y={900 - (i === 0 ? 0 : 0)} s={1.6} day={fa(Math.min(28, d + 1))} month="فوریه ۱۹۸۲" rot={i === 0 ? Math.sin(t * 8) * 1 : -i * 2} red={d >= 27} />; }).reverse()}
      {/* a page flying off */}
      <g transform={`translate(${540 + ((t * 3) % 1) * 400} ${900 - ((t * 3) % 1) * 300}) rotate(${((t * 3) % 1) * 60})`} opacity={n < 27 ? 1 - ((t * 3) % 1) : 0}><CalPage x={0} y={0} s={1.6} day={fa(n)} month="فوریه ۱۹۸۲" /></g>
      <Counter x={540} y={1360} k={pop(t, a + 0.1)} value={`${fa(n)} روز`} />
      <Info x={540} y={330} k={pop(t, wn(215))} head="۲ تا ۲۸ فوریه ۱۹۸۲" body="از ورودِ ارتش تا خاموش شدنِ آخرین مقاومت" />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S17 «هیچ‌کس دقیق نمی‌دونه چند نفر کشته شدن؛ بین ۱۰ تا ۴۰ هزار نفر.» — the ruins in grey dawn, candles in a row; a
// question mark, then the range: ۱۰٬۰۰۰ تا ۴۰٬۰۰۰.
const S17: React.FC = () => {
  const t = useT();
  const a = cl(17), rng = wn(224) - 0.1;
  return (
    <Stage>
      <Defs />
      <Cam z={lerp(t, a, T0, 1.0, 1.05)} cy={1200}>
        <BG id="s17" stops={[[0, "#4a4a52"], [1, "#9a9080"]]} />
        <HamaCity y={1150} t={t} dmg={1} river={false} norias={false} tone="#8a8070" />
        <rect x={-100} y={1150} width={1280} height={800} fill="#6a6258" />
        {Array.from({ length: 9 }, (_, i) => <g key={i} transform={`translate(${140 + i * 100} ${1380 + (i % 2) * 20})`}><rect x={-10} y={-50} width={20} height={50} fill="#f4efe2" stroke={INK} strokeWidth={2} /><ellipse cx={0} cy={-62 + Math.sin(t * 8 + i) * 2} rx={7} ry={12} fill="#ffcc44" /><circle cx={0} cy={-62} r={30} fill="#ffcc66" opacity={0.15} /></g>)}
      </Cam>
      {t < rng ? <Txt x={540} y={820} s={360} fill="#ffcc33" stroke="#000" sw={14} o={fade(t, a + 0.1)}>؟</Txt> : (
        <g transform={`translate(540 820) scale(${pop(t, rng)})`}>
          <rect x={-460} y={-140} width={920} height={250} rx={26} fill="#111" stroke="#ffcc33" strokeWidth={6} opacity={0.92} />
          <Txt x={0} y={20} s={96} fill="#fff">{`${fa(Math.round(lin(t, rng, rng + 0.5, 0, 10)))}٬۰۰۰ تا ${fa(Math.round(lin(t, wn(227) - 0.1, wn(228), 10, 40)))}٬۰۰۰`}</Txt>
          <Txt x={0} y={86} s={40} fill="#ffcc33">کشته</Txt>
        </g>
      )}
      <Info x={540} y={330} k={pop(t, a + 0.2)} head="آمارِ واقعی" body="هیچ‌وقت منتشر نشد؛ بیشترِ قربانیان غیرنظامی بودند" />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S18 «دنیا تقریباً ساکت موند؛ یه روزنامه‌نگارِ آمریکایی بعدها اسمشو گذاشت «قانونِ حماه».» — a row of TVs and
// newspapers with other news, one tiny corner for Hama; then the American journalist at his typewriter, his book stands
// up with the title «قانونِ حماه».
const S18: React.FC = () => {
  const t = useT();
  const jr = wn(234) - 0.1, book = wn(240) - 0.1;
  const two = t >= jr;
  return (
    <Stage>
      <Defs />
      {!two ? (
        <g>
          <BG id="s18a" stops={[[0, "#20242c"], [1, "#3a3c44"]]} />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${200 + i * 340} 900)`}>
              <rect x={-150} y={-120} width={300} height={240} rx={20} fill="#4a3a2a" stroke={INK} strokeWidth={5} />
              <rect x={-126} y={-98} width={252} height={196} rx={12} fill="#7a8a9a" />
              {Array.from({ length: 14 }, (_, k) => <rect key={k} x={-126} y={-98 + k * 14} width={252} height={7} fill="#fff" opacity={0.12 + 0.1 * Math.sin(t * 30 + k + i)} />)}
              <Txt x={0} y={20} s={30} fill="#fff">{["فوتبال", "بورس", "هالیوود"][i]}</Txt>
            </g>
          ))}
          {[0, 1].map((i) => (
            <g key={i} transform={`translate(${320 + i * 440} 1320) rotate(${i ? 4 : -4})`}>
              <rect x={-200} y={-150} width={400} height={300} fill="#f4efe2" stroke={INK} strokeWidth={4} />
              <rect x={-180} y={-130} width={360} height={46} fill="#2a2a2a" />
              {Array.from({ length: 6 }, (_, k) => <rect key={k} x={-180} y={-60 + k * 28} width={k === 5 ? 90 : 360} height={10} fill={k === 5 ? "#c41e2a" : "#cfc6b4"} />)}
              {i === 1 && <Txt x={110} y={98} s={20} fill="#c41e2a">حماه؟</Txt>}
            </g>
          ))}
          <Label x={540} y={560} k={pop(t, wn(232) - 0.1)} text="سکوتِ دنیا" s={56} />
        </g>
      ) : (
        <Cam z={lerp(t, jr, T0, 1.0, 1.05)} cy={1100}>
          <BG id="s18b" stops={[[0, "#3a2e24"], [1, "#5a4636"]]} />
          <rect x={60} y={420} width={420} height={560} fill="#c8d8e0" stroke="#3a2a20" strokeWidth={14} />
          <path d="M 270 420 V 980 M 60 700 H 480" stroke="#3a2a20" strokeWidth={10} />
          <Glow x={760} y={820} r={260} c="#ffd890" o={0.35} />
          <At x={620} y={1290} h={760}><Journalist blink={blinkAt(t, 1)} look={0.4} /></At>
          <rect x={-100} y={1250} width={1280} height={50} fill="#6a4228" stroke={INK} strokeWidth={5} />
          <rect x={-100} y={1300} width={1280} height={600} fill="#4e301c" />
          <Typewriter x={850} y={1250} s={0.75} t={t} />
          <g transform={`translate(230 ${1060 + (1 - lerp(t, book, book + 0.5, 0, 1)) * 400})`} opacity={lerp(t, book, book + 0.3, 0, 1)}>
            <Book x={0} y={0} s={0.85} title="قانونِ حماه" sub="Hama Rules" />
          </g>
          <Label x={640} y={500} k={pop(t, jr + 0.1)} text="توماس فریدمن" s={46} />
          <Info x={540} y={300} k={pop(t, wn(237))} head="«از بیروت تا اورشلیم»، ۱۹۸۹" body="کتابی که اصطلاحِ «قانونِ حماه» را معروف کرد" />
        </Cam>
      )}
      <Flash t={t} at={jr} d={0.12} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S19 «یعنی: یا تسلیمِ کامل، یا نابودیِ کامل.» — the screen splits: on «تسلیم» a white flag over a bowed city on the
// left, on «نابودی» the ruins burning on the right; Hafez's portrait in the middle.
const S19: React.FC = () => {
  const t = useT();
  const a = cl(19), s1 = wn(244) - 0.1, s2 = wn(247) - 0.1;
  const L = lerp(t, a, a + 0.4, 0, 1), Lf = lerp(t, s1, s1 + 0.4, 0, 1), R = lerp(t, s2, s2 + 0.4, 0, 1);
  return (
    <Stage>
      <Defs />
      <BG id="s19" stops={[[0, "#1a1418"], [1, "#2a2420"]]} />
      <defs><clipPath id="s19l"><rect x={0} y={0} width={540} height={H} /></clipPath><clipPath id="s19r"><rect x={540} y={0} width={540} height={H} /></clipPath></defs>
      <g clipPath="url(#s19l)" opacity={L}>
        <g transform={`translate(${-(1 - L) * 200} 0)`}>
          <rect width={540} height={H} fill="#d8dce4" />
          <HamaCity y={1300} t={t} river={false} norias={false} tone="#e0d8c8" />
          <rect x={0} y={1300} width={540} height={700} fill="#c8c4b8" />
          <g opacity={Lf} transform={`translate(0 ${(1 - Lf) * 300})`}><path d="M 300 1300 V 900" stroke="#6a4a2a" strokeWidth={10} />
          <path d={`M 300 900 C ${360 + Math.sin(t * 4) * 10} 880 ${400 + Math.sin(t * 4 + 1) * 10} 940 ${460 + Math.sin(t * 4 + 2) * 10} 920 L ${460 + Math.sin(t * 4 + 2) * 10} 1020 C 400 1040 360 980 300 1000 Z`} fill="#fff" stroke={INK} strokeWidth={4} />
          </g><g opacity={Lf}><Txt x={270} y={620} s={60} fill="#1a1410">تسلیمِ کامل</Txt></g>
        </g>
      </g>
      <g clipPath="url(#s19r)" opacity={R}>
        <g transform={`translate(${(1 - R) * 200} 0)`}>
          <rect x={540} width={540} height={H} fill="#3a2420" />
          <g transform="translate(540 0)"><HamaCity y={1300} t={t} dmg={1} river={false} norias={false} tone="#6a5a4a" /></g>
          <rect x={540} y={1300} width={540} height={700} fill="#2a1e1a" />
          <Smoke t={t} x={800} y={1200} o={0.7} s={1.3} c="#1a1414" />
          {[700, 900].map((x, i) => <g key={x}><ellipse cx={x} cy={1260} rx={40} ry={70 + Math.sin(t * 9 + i) * 10} fill="#ff7a20" opacity={0.8} /><ellipse cx={x} cy={1280} rx={22} ry={40} fill="#ffcc44" /></g>)}
          <Txt x={810} y={620} s={60} fill="#ffcc33">نابودیِ کامل</Txt>
        </g>
      </g>
      <path d="M 540 0 V 1920" stroke="#ffcc33" strokeWidth={8} opacity={Math.max(L, R)} />
      <Label x={540} y={330} k={pop(t, a + 0.05)} text="قانونِ حماه" s={64} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S20 «حافظ اسد ۳۰ سال حکومت کرد؛ و وقتی مرد، قدرت رو به پسرش بشار داد.» — a timeline 1970 → 2000 under Hafez's
// portrait, which ages as the years run; on «مرد» it turns grey with a black ribbon; on «بشار» young Bashar steps up beside it.
const S20: React.FC = () => {
  const t = useT();
  const a = cl(20), died = wn(257) - 0.1, bash = wn(262) - 0.15;
  const yr = Math.round(lin(t, a + 0.2, wn(254), 1970, 2000));
  const old = t > a + 1.2;
  const g = lerp(t, died, died + 0.4, 0, 1);
  return (
    <Stage>
      <Defs />
      <BG id="s20" stops={[[0, "#1a1a22"], [1, "#3a3440"]]} />
      <Glow x={540} y={820} r={340} c="#ffcc80" o={0.2} />
      <g transform={`translate(${-lerp(t, bash - 0.2, bash + 0.4, 0, 220)} 0)`}>
        <PhotoFrame x={540} y={820} w={380} h={440} k={pop(t, a + 0.05)} rot={-1} label="حافظ اسد">
          <rect width={380} height={440} fill="#7a8aa0" />
          <g filter={g > 0.5 ? "url(#v31grey)" : undefined}><Crop x={0} y={0} w={380} h={440}><HafezX variant={old ? "old" : "suit"} mood="stern" blink={blinkAt(t, 3)} /></Crop></g>
        </PhotoFrame>
        {g > 0 && <path d="M 620 580 L 740 700" stroke="#111" strokeWidth={34} opacity={g} />}
        <DateTag x={540} y={1240} k={pop(t, died)} text="درگذشت، ژوئن ۲۰۰۰" />
      </g>
      {t > bash && (
        <PhotoFrame x={760} y={820} w={300} h={360} k={pop(t, bash)} rot={2} label="بشار، ۳۴ ساله">
          <rect width={300} height={360} fill="#8aa0b8" />
          <Crop x={0} y={0} w={300} h={360}><Bashar variant="young" blink={blinkAt(t, 5)} /></Crop>
        </PhotoFrame>
      )}
      {/* the timeline */}
      <g opacity={1 - lin(t, died - 0.2, died + 0.2, 0, 1)}>
        <path d="M 140 1360 H 940" stroke="#888" strokeWidth={8} strokeLinecap="round" />
        <path d={`M 140 1360 H ${140 + (yr - 1970) / 30 * 800}`} stroke="#ffcc33" strokeWidth={10} strokeLinecap="round" />
        <circle cx={140 + (yr - 1970) / 30 * 800} cy={1360} r={20} fill="#ffcc33" stroke={INK} strokeWidth={4} />
        <Txt x={140} y={1440} s={40} fill="#fff">{fa(1970).replace(/٬/g, "")}</Txt>
        <Txt x={940} y={1440} s={40} fill="#fff">{fa(2000).replace(/٬/g, "")}</Txt>
      </g>
      <Counter x={540} y={330} k={pop(t, wn(251) - 0.1)} value={`${fa(Math.round(lin(t, a + 0.2, wn(254), 0, 30)))} سال`} label="حکومت" />
      <Info x={540} y={1440} k={pop(t, bash + 0.3)} head="قانونِ اساسی در یک روز عوض شد" body="حداقلِ سنِ ریاست‌جمهوری از ۴۰ به ۳۴ رسید" />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S21 «سالِ ۲۰۱۱، مردمِ حماه دوباره به خیابون اومدن.» — the Assi square in Hama, summer 2011: the norias, the clock
// tower and a huge crowd with the green-white-black flags, singing.
const S21: React.FC = () => {
  const t = useT();
  const a = cl(21);
  return (
    <Stage>
      <Defs />
      <Cam z={lerp(t, a, T0, 1.08, 1.0)} cy={1100}>
        <BG id="s21" stops={[[0, "#7ab0e0"], [1, "#f0e0c0"]]} />
        <HamaCity y={1060} t={t} tone="#d8ccb0" />
        {/* the clock tower */}
        <rect x={480} y={640} width={120} height={420} fill="#d8c8a4" stroke={INK} strokeWidth={4} />
        <path d="M 470 640 L 540 560 L 610 640 Z" fill="#a8a088" stroke={INK} strokeWidth={4} />
        <circle cx={540} cy={710} r={40} fill="#f4f0e4" stroke={INK} strokeWidth={4} />
        <path d={`M 540 710 L ${540 + Math.cos(t) * 26} ${710 + Math.sin(t) * 26} M 540 710 L 540 684`} stroke={INK} strokeWidth={4} strokeLinecap="round" />
        <rect x={-100} y={1200} width={1280} height={800} fill="#b8a888" />
        {Array.from({ length: 30 }, (_, i) => { const row = Math.floor(i / 10); return <Mini key={i} x={60 + (i % 10) * 105 + row * 40} y={1260 + row * 60 + Math.abs(Math.sin(t * 5 + i)) * -8} s={1.2 + row * 0.2} side="civ" seed={i} />; })}
        {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${160 + i * 250} ${1150 + (i % 2) * 40})`}><path d="M 0 0 V -220" stroke="#6a4a2a" strokeWidth={6} /><g transform="translate(0 -210)"><SyriaFlag w={140} t={t + i} kind="revolution" pole={false} /></g></g>)}
        {[0, 1, 2].map((i) => <At key={i} x={250 + i * 290} y={1470 + (i % 2) * 20} h={380 - (i % 2) * 30} flip={i === 2}><Protester seed={i} sign={i !== 1} talk={talkAt(t + i)} wave={i === 1 ? 0.9 : 0} /></At>)}
      </Cam>
      <DateTag x={540} y={330} k={pop(t, a + 0.1)} text="حماه، ژوئیه ۲۰۱۱" />
      <Info x={540} y={520} k={pop(t, wn(271))} head="بیش از نیم میلیون نفر" body="در میدانِ عاصی، علیهِ بشار" />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S22 «و دسامبرِ ۲۰۲۴، وقتی مخالف‌ها واردِ حماه شدن، مردم مجسمه‌ی حافظ اسد رو پایین کشیدن.» — the bronze Hafez on his
// plinth at the city gate; fighters drive in on pick-ups with the new flag; the crowd ropes the statue and on «پایین کشیدن»
// it tilts and crashes down in a cloud of dust.
const S22: React.FC = () => {
  const t = useT();
  const a = cl(22), rope = wn(286), fall0 = wn(292) - 0.05;
  const fall = lerp(t, fall0, fall0 + 0.8, 0, 1);
  const tilt = fall * fall * 82;
  const [x0, y0] = [600, 1080];
  return (
    <Stage>
      <Defs />
      <Cam z={lerp(t, a, T0, 1.0, 1.06)} cy={1100} dx={shake(t, fall0 + 0.75, 0.5, 14)}>
        <BG id="s22" stops={[[0, "#8ab0d8"], [1, "#f2dcb0"]]} />
        <HamaCity y={1000} t={t} river={false} norias={false} tone="#d0c4a8" dmg={0.15} />
        <rect x={-100} y={1000} width={1280} height={900} fill="#cbb48c" />
        <Plinth x={x0} y={y0} w={300} h={260} />
        <g transform={`rotate(${-tilt} ${x0 - 60} ${y0})`} filter="url(#v31bronze)">
          <At x={x0} y={y0 + 8} h={640}><HafezX variant="suit" mood="stern" wave={0.9} /></At>
        </g>
        {t > rope && fall < 1 && [0, 1].map((i) => {
          const q = (-tilt * Math.PI) / 180, px = x0 - 60, py = y0, dx = 60, dy = -520;
          const nx = px + dx * Math.cos(q) - dy * Math.sin(q), ny = py + dx * Math.sin(q) + dy * Math.cos(q);
          return <path key={i} d={`M ${nx} ${ny} Q ${300} ${ny + 260 + i * 60} ${90 + i * 60} ${1480 + i * 40}`} stroke="#b89a6a" strokeWidth={10} fill="none" opacity={lin(t, rope, rope + 0.3, 0, 1)} />;
        })}
        {/* the fighters arrive, then the crowd hauls */}
        {[0, 1].map((i) => { const p = walk(t, a, wn(286), 1200 + i * 120, 860 + i * 120, 9); return <At key={i} x={p.x} y={1500 + i * 30 + p.bob} h={460} rot={p.rot} flip><Fighter gear={i ? "cap" : "band"} seed={i} wave={t > fall0 + 0.8 ? 0.9 : 0} /></At>; })}
        {Array.from({ length: 5 }, (_, i) => <At key={i} x={70 + i * 120} y={1640 + (i % 2) * 60} h={520 + (i % 2) * 60} rot={t > rope ? -10 + Math.sin(t * 6 + i) * 3 : 0}><Civilian kind={(["man", "boy", "man", "elder", "man"] as const)[i]} tone={i % 4} /></At>)}
        {fall > 0.95 && Array.from({ length: 8 }, (_, i) => <circle key={i} cx={x0 - 420 + i * 70} cy={1200 - lin(t, fall0 + 0.8, T0, 0, 120) - (i % 3) * 30} r={60 + lin(t, fall0 + 0.8, T0, 0, 70)} fill="#d8c6a2" opacity={0.7 * (1 - lin(t, fall0 + 0.9, T0, 0, 0.8))} />)}
        <g transform={`translate(940 ${lerp(t, wn(284), wn(285) + 0.3, 300, 0) + 760})`}><SyriaFlag w={180} t={t} kind="revolution" /></g>
      </Cam>
      <DateTag x={540} y={330} k={pop(t, a + 0.1)} text="حماه، ۵ دسامبر ۲۰۲۴" />
      <Info x={540} y={530} k={pop(t, fall0 + 0.9)} head="۴۲ سال بعد از کشتارِ حماه" body="مجسمه‌ی پدر، سه روز پیش از فرارِ پسر افتاد" />
      <Flash t={t} at={fall0 + 0.75} d={0.18} />
      <Vignette o={0.45} />
    </Stage>
  );
};

const SCENE_LIST: React.FC[] = [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22];
const SCENES: [number, number, React.FC][] = SCENE_LIST.map((C, k): [number, number, React.FC] => [cl(k), k + 1 < SCENE_LIST.length ? cl(k + 1) : T0, C]);

// ── captions (house look): 1–3 words, the longest in gold; spoken numbers shown as digits ───────────────────────────
type Chunk = { a: number; b: number; words: string[]; key: number };
const MERGE: [number, number, string][] = [[36, 40, "۱۹۷۰"], [79, 83, "۱۹۸۰،"], [131, 137, "۱۹۸۲،"], [211, 213, "۲۷"], [225, 225, "۱۰"], [227, 228, "۴۰ هزار"], [251, 251, "۳۰"], [265, 268, "۲۰۱۱،"], [277, 282, "۲۰۲۴،"], [53, 53, "اخوان‌المسلمین."]];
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
const CHUNKS = mkChunks(merge(WORDS.slice(0, NAR_END)).filter((w) => w[0] >= WORDS[LINES[1]][0] - 0.01));
const show = (w: string) => w.replace(/[«»]/g, "").replace(/[ً-ْ]/g, "");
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

export const V31: React.FC<{ withAudio: boolean }> = ({ withAudio }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => <Sequence key={i} from={fr(a)} durationInFrames={Math.max(1, fr(b) - fr(a))}><SceneStart.Provider value={fr(a) / FPS}><C /></SceneStart.Provider></Sequence>)}
    <Sequence from={0} durationInFrames={fr(cl(1))}><HookTitle /></Sequence>
    <Captions />
    {withAudio && <Audio src={staticFile("vo-hafez/narration.mp3")} />}
  </AbsoluteFill>
);
export const _v31 = { W, H, noHarakat, Noria, Rifaat };
