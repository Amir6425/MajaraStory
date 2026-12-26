import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { Farah, Shah } from "../characters/SadatCast";
import { Aide, Carter, Hostage, Police, Revo, Rosalynn, Student, Supporter, Weaver, WeaverBack } from "../characters/CarpetCast";
import { At, Bubble, Cam, Counter, Crop, Flash, NameCard, Stage, Stamp, Txt, Vignette } from "../v17/Video";
import { Clouds, MapPin2, PhotoFrame, Walker, YearCard } from "../v16/Video";
import { Fireworks } from "../v22/props";
import { Loom, PresSeal, WashingtonBust, WashingtonRug } from "./carpets";
import { Alborz, Chancery, EmbassyGate, Lectern, PlaneTree, ResultsBoard, Cannon, Canister, Capitol, CarterLibrary2, Easel, FrontPage, GlassCase, IranFlag77, PlaneDoorSet, STAIR, IronFence, Monument, Plant, PoemTableau, Sofa, UsFlag, WhiteHouse } from "./props";
import { AUDIO_LEN, EMB, EMB_SPLIT, LINES, NAR_END, WORDS } from "./words-emb";

// Video 27 — the Shah's gift to the White House (the George Washington carpet, 24 Aban 1356 / 15 Nov 1977).
// Iranian subject: Shamsi years everywhere. Raw Instagram cut for a tableau-carpet shop: no follow line, no end card,
// no watermark; the sacrificial last line is cut. Narration: Peyman, house rhythm (tools/narration/build-carpet.py).
// One scene per narrated line, cut on the word (WORDS[i][0] = start of word i, LINES[k] = first word of line k).
// The carpets are the heroes: the woven Washington portrait + the Presidential Seal, the loom time-lapse, the poem
// tableau on a living-room wall at the end. Caption band y 1490–1670 stays clear of key text; no character zoom-ins.

const W = 1080, H = 1920, FPS = 30;
const INK = "#1d1512";
const TAIL = 0.6;
export const V27_FRAMES = Math.round((AUDIO_LEN + TAIL) * FPS);
const fr = (t: number) => Math.min(V27_FRAMES, Math.round(t * FPS));
const wn = (i: number) => WORDS[i][0];
const cutN = (n: number) => (n === 0 ? 0 : Math.max(WORDS[n - 1][1] + 0.04, WORDS[n][0] - 0.03));
const cl = (k: number) => cutN(LINES[k]);
const T0 = V27_FRAMES / FPS;
const SceneStart = React.createContext(0);
const useT = () => React.useContext(SceneStart) + useCurrentFrame() / FPS;
const ease = Easing.bezier(0.45, 0, 0.25, 1);
const lin = (t: number, a: number, b: number, v0: number, v1: number) => interpolate(t, [a, Math.max(b, a + 0.01)], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
const lerp = (t: number, a: number, b: number, v0: number, v1: number) => interpolate(t, [a, Math.max(b, a + 0.01)], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
const pop = (t: number, a: number, d = 0.35) => interpolate(t, [a, a + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.back(1.8)) });
const fade = (t: number, a: number, b = a + 0.35) => lin(t, a, b, 0, 1);
const blinkAt = (t: number, seed = 0) => { const k = (t * 30 + seed * 37) % 110; return k < 5 ? 1 - Math.abs(k - 2.5) / 2.5 : 0; };
const talkAt = (t: number) => ((Math.sin(t * 19) + 1) / 2) * (0.6 + 0.4 * Math.sin(t * 7.3));
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const fa = (n: number | string) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);
const noHarakat = (s: string) => s.replace(/[ً-ْ]/g, "");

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
    <rect x={-text.length * 15 - 40} y={28} width={text.length * 30 + 80} height={10} fill="#c4161c" />
    <Txt x={0} y={10} s={50} fill="#ffcc33">{text}</Txt>
  </g>
) : null;
const Defs: React.FC = () => (
  <defs>
    <filter id="v27blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="26" /></filter>
    <filter id="v27soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8" /></filter>
    <filter id="v27glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40" /></filter>
  </defs>
);
const Glow: React.FC<{ x: number; y: number; r: number; c: string; o?: number }> = ({ x, y, r, c, o = 0.5 }) => <circle cx={x} cy={y} r={r} fill={c} opacity={o} filter="url(#v27glow)" />;
// drifting tear gas: soft white-grey puffs moving with the wind (+x)
const Gas: React.FC<{ t: number; x: number; y: number; w: number; h: number; o?: number; n?: number; drift?: number; seed?: number }> = ({ t, x, y, w, h, o = 0.6, n = 14, drift = 60, seed = 0 }) => (
  <g filter="url(#v27blur)" opacity={o}>
    {Array.from({ length: n }, (_, i) => {
      const k = (t * 0.08 + rnd(i + seed)) % 1;
      return <circle key={i} cx={x + ((rnd(i + seed + 3) * w + t * drift) % (w + 200)) - 100} cy={y + rnd(i + seed + 7) * h + Math.sin(t + i) * 20} r={90 + rnd(i + seed + 9) * 120 + k * 40} fill={i % 3 ? "#e8eae4" : "#d0d4cc"} />;
    })}
  </g>
);
// a framed tableau (the Washington carpet in a gilt frame), centre-bottom at 0,0, width w
const Framed: React.FC<{ w: number; id: string; progress?: number }> = ({ w, id, progress = 1 }) => {
  const h = w * 1.5;
  return (
    <g>
      <rect x={-w / 2 - w * 0.07} y={-h - w * 0.07} width={w * 1.14} height={h + w * 0.14} rx={4} fill="#c9a040" stroke={INK} strokeWidth={4} />
      <rect x={-w / 2 - w * 0.035} y={-h - w * 0.035} width={w * 1.07} height={h + w * 0.07} fill="none" stroke="#7a5a1a" strokeWidth={3} />
      <g transform={`translate(${-w / 2} ${-h})`}><WashingtonRug w={w} progress={progress} fringe={false} id={id} /></g>
    </g>
  );
};
// one step at a time down a stair: k = steps done (float); returns [dx, dy] of the feet
const stairPos = (k: number, steps: number, dx: number, dy: number): [number, number] => {
  const kk = Math.max(0, Math.min(steps, k));
  const i = Math.floor(kk), f = kk - i;
  const e = f < 1 ? (1 - Math.cos(f * Math.PI)) / 2 : 1;
  return [(i + e) * dx, (i + e) * dy - Math.sin(f * Math.PI) * dy * 0.35];
};
const Notes: React.FC<{ t: number; x: number; y: number; k: number }> = ({ t, x, y, k }) => k > 0 ? (
  <g opacity={k}>{Array.from({ length: 7 }, (_, i) => {
    const q = (t * 0.45 + i / 7) % 1;
    return <g key={i} transform={`translate(${x + (i - 3) * 90 + Math.sin(t * 2 + i) * 30} ${y - q * 420}) rotate(${Math.sin(t * 3 + i) * 12})`} opacity={Math.sin(q * Math.PI)}>
      <ellipse cx={0} cy={0} rx={16} ry={12} fill="#ffe7a0" transform="rotate(-20)" /><path d="M 14 -4 V -56 L 36 -48" stroke="#ffe7a0" strokeWidth={6} fill="none" />
    </g>;
  })}</g>
) : null;
const Crown: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -80 40 L -90 -40 L -45 0 L 0 -60 L 45 0 L 90 -40 L 80 40 Z" fill="#e8b830" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-84} y={36} width={168} height={26} rx={6} fill="#c99a20" stroke={INK} strokeWidth={5} />
    {[-90, 0, 90].map((cx, i) => <circle key={i} cx={cx} cy={i === 1 ? -66 : -44} r={12} fill="#c4161c" stroke={INK} strokeWidth={4} />)}
    {[-40, 0, 40].map((cx) => <circle key={cx} cx={cx} cy={49} r={7} fill="#2a6ab0" />)}
  </g>
);
const LawnBG: React.FC<{ id: string; dusk?: number }> = ({ id, dusk = 0 }) => <BG id={id} stops={dusk ? [[0, "#5a6a8a"], [0.6, "#c8b8a8"], [1, "#e8d8b8"]] : [[0, "#8aa4c0"], [0.6, "#d4dce0"], [1, "#e8ecea"]]} />;

// ── hook title: the question, word by word at the top ─────────────────────────────────────────────────────────────
const HOOK_LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8, 9], [10]];
const HOOK_GOLD = new Set([1, 2, 6, 10]);
const HookTitle: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{ alignItems: "flex-end", paddingTop: 190, paddingRight: 70 }}>
      <div style={{ direction: "rtl", fontFamily: FONT_NUM, fontSize: 78, lineHeight: 1.18, textAlign: "right", WebkitTextStroke: "10px #000", paintOrder: "stroke fill", textShadow: "0 5px 0 rgba(0,0,0,0.35)" }}>
        {HOOK_LINES.map((ln, li) => (
          <div key={li}>
            {ln.map((i) => {
              const a = wn(i) - 0.06, k = Math.min(1, Math.max(0, (t - a) / 0.14));
              return <span key={i} style={{ color: HOOK_GOLD.has(i) ? "#ffcc33" : "#fff", opacity: k, display: "inline-block", transform: `scale(${0.85 + 0.15 * k})`, fontSize: i === 10 ? 110 : undefined }}>{noHarakat(WORDS[i][2])}{"\u00a0"}</span>;
            })}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ── S0 hook «هدیه‌ی شاهِ ایران به کاخِ سفید، اشکِ همه رو درآورد؛ چرا؟» — the South Lawn, Nov 1977: the woven
// Washington on its easel in the warm light, the Shah and Carter either side; on «اشک» the gas haze rolls in and the
// tears come; on «چرا؟» a slow push to the carpet and a golden question mark.
const S0: React.FC = () => {
  const t = useT();
  const tear = wn(6) - 0.05, why = wn(10) - 0.05;
  const haze = lin(t, tear - 0.3, why, 0, 0.75);
  return (
    <AbsoluteFill>
      <Stage>
        <Defs />
        <LawnBG id="h0sky" />
        <Cam z={lerp(t, 0, AUDIO_LEN, 1, 1) * lin(t, 0, cl(1), 1.0, 1.07)} cx={540} cy={1150}>
          <WhiteHouse x={540} y={1060} s={0.78} />
          <rect x={-200} y={1050} width={1480} height={900} fill="#5a8a3e" />
          {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M ${rnd(i) * 1100} ${1080 + rnd(i + 3) * 400} l 8 -14`} stroke="#4a7a30" strokeWidth={3} />)}
          <path d="M 470 1060 L 610 1060 L 760 1950 L 320 1950 Z" fill="#a8222c" />
          {[140, 940].map((x, i) => <g key={i}><path d={`M ${x} 1080 V 760`} stroke="#c8c8c0" strokeWidth={8} /><g transform={`translate(${x + 4} 770)`}>{i ? <UsFlag w={130} t={t} /> : <IranFlag77 w={130} t={t} />}</g></g>)}
          <Glow x={540} y={1080} r={300} c="#ffd890" o={0.45} />
          <Easel x={540} y={1440} h={640}><g transform="translate(0 -150)"><Framed w={290} id="h0rug" /></g></Easel>
          <At x={250} y={1470} h={720}><Shah variant="suit" mood={t > tear ? "stern" : "neutral"} tears={t > tear + 0.2} blink={blinkAt(t, 1)} look={0.4} /></At>
          <At x={830} y={1470} h={720}><Carter mood={t > tear ? "neutral" : "smile"} tears={t > tear + 0.3} hanky={t > tear + 0.6} blink={blinkAt(t, 4)} look={-0.4} /></At>
          <Gas t={t} x={-200} y={900} w={1500} h={700} o={haze} />
        </Cam>
        <g transform={`translate(540 1120) scale(${pop(t, why, 0.5)})`} opacity={pop(t, why, 0.5)}>
          <circle r={130} fill="#111" opacity={0.75} stroke="#ffcc33" strokeWidth={8} /><Txt x={0} y={62} s={190} fill="#ffcc33">؟</Txt>
        </g>
        <Vignette o={0.5} />
      </Stage>
      <HookTitle />
    </AbsoluteFill>
  );
};

// ── S1 «سالِ ۱۳۵۵، آمریکا جشنِ دویست سالگیِ استقلالش رو گرفت.» — Washington at night: the Monument and the Capitol,
// red-white-blue fireworks over the Mall, bunting; the year; «۲۰۰» counts up; the crowd on the grass.
const S1: React.FC = () => {
  const t = useT();
  const a = cl(1), b = cl(2), yr = wn(12) - 0.05, two = wn(21) - 0.1;
  const n = Math.round(lerp(t, two - 0.4, two + 0.5, 1, 200));
  return (
    <Stage>
      <Defs />
      <BG id="s1sky" stops={[[0, "#050818"], [0.6, "#1a2448"], [1, "#2a2a40"]]} />
      <Fireworks t={t} bursts={[[260, 420, a + 0.2, "#ff4a4a"], [800, 360, a + 0.6, "#ffffff"], [540, 520, a + 1.0, "#4a8aff"], [180, 300, a + 1.5, "#ffd24a"], [900, 560, a + 1.9, "#ff4a4a"], [420, 280, a + 2.3, "#4a8aff"]]} />
      <Cam z={lin(t, a, b, 1.04, 1.0)} cx={540} cy={1200}>
        <Capitol x={760} y={1180} s={0.9} c="#c8c4d8" />
        <Monument x={330} y={1200} s={1.2} c="#d8d4e4" lit={1} />
        <Glow x={330} y={900} r={160} c="#ffe0a0" o={0.25} />
        <rect x={-100} y={1180} width={1280} height={800} fill="#14182a" />
        {/* the crowd watching, heads and raised hands */}
        {Array.from({ length: 40 }, (_, i) => { const x = -20 + (i % 20) * 58 + (i > 19 ? 29 : 0), y = 1300 + (i > 19 ? 70 : 0); const up = Math.sin(t * 3 + i) > 0.4; return <g key={i}><circle cx={x} cy={y - 40} r={22} fill="#0a0c16" /><path d={`M ${x - 30} ${y + 60} C ${x - 30} ${y - 10} ${x + 30} ${y - 10} ${x + 30} ${y + 60} Z`} fill="#0a0c16" />{up && <path d={`M ${x + 18} ${y - 8} l 14 -50`} stroke="#0a0c16" strokeWidth={12} strokeLinecap="round" />}</g>; })}
        {/* bunting */}
        <path d="M -40 1140 Q 270 1230 540 1150 T 1120 1150" stroke="#e8e2d0" strokeWidth={3} fill="none" />
        {Array.from({ length: 16 }, (_, i) => { const x = -20 + i * 75, y = 1150 + Math.sin(i * 0.8) * 30; return <path key={i} d={`M ${x} ${y} l 30 0 l -15 40 Z`} fill={["#b22234", "#fff", "#3c3b6e"][i % 3]} stroke={INK} strokeWidth={2} />; })}
      </Cam>
      <YearCard x={540} y={330} k={pop(t, yr)} text="۱۳۵۵" />
      <g transform={`translate(540 700) scale(${pop(t, two - 0.4, 0.5)})`}>
        <Txt x={0} y={60} s={230} fill="#ffcc33" stroke="#000" sw={14}>{fa(n)}</Txt>
        <Txt x={0} y={140} s={52} fill="#fff" stroke="#000" sw={8}>سالگیِ استقلال</Txt>
      </g>
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S2 «شاه برای این جشن، یه هدیه‌ی خاص سفارش داد.» — Niavaran palace study: the Shah at his desk under the window
// (the Alborz behind), he signs the order; on «هدیه» a gift box with a gold ribbon pops up on the desk.
const S2: React.FC = () => {
  const t = useT();
  const a = cl(2), b = cl(3), gift = wn(31) - 0.1, order = wn(33) - 0.1;
  const pen = t > order ? Math.sin(t * 22) * 8 : 0;
  return (
    <Stage>
      <Defs />
      <BG id="s2bg" stops={[[0, "#5a3e2a"], [1, "#3a281a"]]} />
      <Cam z={lin(t, a, b, 1.0, 1.06)} cx={540} cy={1100}>
        {/* window onto the Alborz */}
        <rect x={250} y={330} width={580} height={560} fill="#9ac0e0" stroke="#e8d8a8" strokeWidth={16} />
        <path d="M 260 760 L 380 600 L 460 680 L 560 540 L 680 700 L 820 620 V 880 H 260 Z" fill="#8a96b0" />
        <path d="M 560 540 L 600 590 L 570 596 L 540 570 Z M 380 600 L 410 640 L 384 640 Z" fill="#fff" />
        <path d="M 540 330 V 890 M 250 610 H 830" stroke="#e8d8a8" strokeWidth={10} />
        {[[150, 300], [930, 300]].map(([x], i) => <path key={i} d={`M ${x - 90} 280 C ${x - 60} 600 ${x - 100} 900 ${x - 70} 1100 L ${x + 90} 1100 C ${x + 60} 800 ${x + 90} 500 ${x + 90} 280 Z`} fill="#7a1c22" stroke={INK} strokeWidth={4} />)}
        <g transform="translate(910 380)"><path d="M 0 0 V 330" stroke="#c9a040" strokeWidth={7} /><g transform="translate(4 10)"><IranFlag77 w={130} t={t} /></g></g>
        <At x={540} y={1330} h={760}><Shah variant="suit" mood="neutral" blink={blinkAt(t, 2)} talk={t > a + 0.1 && t < order ? talkAt(t) * 0.5 : 0} look={t > order ? 0.3 : 0} /></At>
        {/* the desk */}
        <rect x={110} y={1180} width={860} height={60} fill="#6a3e22" stroke={INK} strokeWidth={6} />
        <rect x={150} y={1240} width={780} height={260} fill="#5a3418" stroke={INK} strokeWidth={6} />
        {[300, 780].map((x) => <rect key={x} x={x - 90} y={1290} width={180} height={150} rx={8} fill="#6a3e22" stroke={INK} strokeWidth={4} />)}
        {/* the order on the desk, signed */}
        <g transform="translate(600 1150) rotate(-4)">
          <rect x={-120} y={-34} width={240} height={60} fill="#f6f0dc" stroke={INK} strokeWidth={3} />
          {[-16, -4, 8].map((yy) => <path key={yy} d={`M -100 ${yy} H 60`} stroke="#9a8e74" strokeWidth={3} />)}
          <path d={`M 40 16 q 20 -${lin(t, order, order + 0.6, 0, 14)} ${lin(t, order, order + 0.6, 0, 60)} 0`} stroke="#1a3a8a" strokeWidth={3} fill="none" />
          <g transform={`translate(${40 + lin(t, order, order + 0.6, 0, 60) + pen * 0.2} -10) rotate(30)`}><rect x={-4} y={-60} width={8} height={64} fill="#1a1a1a" /><path d="M -4 4 L 0 14 L 4 4 Z" fill="#c9a040" /></g>
        </g>
        {/* the gift */}
        <g transform={`translate(300 1180) scale(${pop(t, gift, 0.5)})`}>
          <rect x={-90} y={-130} width={180} height={130} fill="#1a3a6a" stroke={INK} strokeWidth={5} />
          <rect x={-100} y={-160} width={200} height={40} fill="#22468a" stroke={INK} strokeWidth={5} />
          <path d="M -12 -160 V 0 H 12 V -160 Z" fill="#e8b830" stroke={INK} strokeWidth={3} />
          <path d="M 0 -160 C -60 -220 -80 -170 0 -160 C 80 -170 60 -220 0 -160 Z" fill="#e8b830" stroke={INK} strokeWidth={4} />
          <Glow x={0} y={-80} r={120} c="#ffd27a" o={0.4} />
        </g>
      </Cam>
      <Label x={540} y={360} k={pop(t, wn(29) - 0.05)} text="کاخ نیاوران، تهران" s={44} />
      <Label x={540} y={1400} k={pop(t, order)} text="سفارشِ ویژه" bg="#c4161c" fg="#fff" s={50} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S3 «یه تابلو فرش از جرج واشینگتن، اولین رئیس‌جمهورِ آمریکا.» — the carpet itself, on a dark velvet wall under a
// spotlight, unrolls from the top; Gilbert Stuart's portrait in a small frame beside it; the knots catch the light.
const S3: React.FC = () => {
  const t = useT();
  const a = cl(3), b = cl(4), un = lerp(t, a, a + 1.3, 0, 1), gw = wn(39) - 0.1;
  const RW = 560, RH = 840;
  return (
    <Stage>
      <Defs />
      <BG id="s3bg" stops={[[0, "#1a0e18"], [1, "#2a1626"]]} />
      <path d="M 540 -60 L 140 1500 L 940 1500 Z" fill="#ffe6b0" opacity={0.1} />
      <Glow x={540} y={760} r={420} c="#ffd890" o={0.3} />
      <Cam z={lin(t, a, b, 1.0, 1.05)} cx={540} cy={760}>
        <g transform={`translate(${540 - RW / 2} 300)`}>
          <defs><clipPath id="s3un"><rect x={-20} y={-40} width={RW + 40} height={(RH + 80) * un} /></clipPath></defs>
          <g clipPath="url(#s3un)"><WashingtonRug w={RW} id="s3rug" /></g>
          {un < 1 && <g transform={`translate(0 ${(RH + 40) * un - 30})`}><rect x={-6} y={0} width={RW + 12} height={60} rx={30} fill="#5a2e6a" stroke={INK} strokeWidth={4} /><path d={`M 0 30 H ${RW}`} stroke="#c9a040" strokeWidth={4} /></g>}
          {/* a glint sweeping over the knots */}
          {un >= 1 && <rect x={lin(t, a + 1.4, a + 2.6, -200, RW + 200)} y={-40} width={70} height={RH + 80} fill="#fff" opacity={0.12} transform="skewX(-14)" />}
        </g>
      </Cam>
      <PhotoFrame x={190} y={1250} w={230} h={280} k={pop(t, gw)} rot={-6} label="گیلبرت استوارت" labelSize={30}>
        <rect width={230} height={280} fill="#4a3a5a" /><svg x={0} y={0} width={230} height={280} viewBox="-150 -170 300 365"><WashingtonBust /></svg>
      </PhotoFrame>
      <NameCard x={700} y={1330} k={pop(t, gw + 0.15)} name="جرج واشنگتن" sub="اولین رئیس‌جمهورِ آمریکا" />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S4 «بافنده‌های ایرانی، گره به گره، چهره‌ی واشینگتن و نشانِ ریاست‌جمهوری رو بافتن.» — an Isfahan workshop: brick
// arches, the dome of the Sheikh Lotfollah through the window; the loom with the carpet half up; two weavers on the
// bench and the ostad with the naqsheh calling colours; an inset: one Persian knot tied round two warps and cut.
const KnotInset: React.FC<{ t: number; k: number; x: number; y: number }> = ({ t, k, x, y }) => {
  if (k <= 0) return null;
  const c = (t * 1.4) % 1; // one knot per cycle
  const loop = lin(c, 0.1, 0.55, 0, 1), cut = c > 0.7 && c < 0.82, pull = lin(c, 0.55, 0.7, 0, 1);
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <circle r={210} fill="#f4ead8" stroke="#c9a040" strokeWidth={10} />
      <clipPath id="kinset"><circle r={200} /></clipPath>
      <g clipPath="url(#kinset)">
        <rect x={-210} y={-210} width={420} height={420} fill="#efe6d2" />
        {/* finished rows below */}
        {Array.from({ length: 5 }, (_, r) => Array.from({ length: 9 }, (_, i) => <ellipse key={`${r}-${i}`} cx={-170 + i * 42} cy={90 + r * 30} rx={20} ry={14} fill={["#9a1c2c", "#5a2e6a", "#e6a6b0", "#2f4f9a"][(i + r) % 4]} stroke="#00000033" strokeWidth={2} />))}
        {/* two warp threads */}
        {[-30, 30].map((wx) => <path key={wx} d={`M ${wx} -210 V 80`} stroke="#fbf6ea" strokeWidth={14} />)}
        {[-30, 30].map((wx) => <path key={wx} d={`M ${wx} -210 V 80`} stroke="#d8ccb4" strokeWidth={2} />)}
        {/* the yarn wraps the left warp, passes under the right (Persian / asymmetric knot) */}
        <path d={`M -120 ${-40 + loop * 20} C -60 ${-80 + loop * 20} -40 ${-20} -30 ${-10} C -20 0 ${0 + 40 * loop} ${10 - pull * 30} ${30 + 60 * loop} ${-20 - pull * 60}`} stroke="#9a1c2c" strokeWidth={16} fill="none" strokeLinecap="round" />
        {/* the hand with the knife */}
        <g transform={`translate(${70 + 60 * loop} ${-40 - pull * 60})`}><ellipse rx={40} ry={30} fill="#d6a882" stroke={INK} strokeWidth={4} /><path d="M 20 -20 L 70 -60" stroke="#9a9a9a" strokeWidth={8} strokeLinecap="round" /></g>
        {cut && <path d="M 40 -90 l 40 -30 M 40 -120 l 40 30" stroke="#fff" strokeWidth={5} />}
      </g>
      <rect x={-150} y={170} width={300} height={56} rx={14} fill="#111" stroke="#ffcc33" strokeWidth={4} />
      <Txt x={0} y={210} s={34} fill="#ffcc33">گرهِ فارسی</Txt>
    </g>
  );
};
const Workshop: React.FC<{ t: number; light?: number }> = ({ t, light = 1 }) => (
  <g>
    <rect x={-200} y={-200} width={W + 400} height={H + 400} fill="#b8865a" />
    {Array.from({ length: 34 }, (_, r) => Array.from({ length: 14 }, (_, i) => <rect key={`${r}-${i}`} x={-40 + i * 90 + (r % 2) * 45} y={-40 + r * 44} width={86} height={40} fill={(r + i) % 3 ? "#c4946a" : "#b2845a"} />))}
    {/* the window arch with the dome of Sheikh Lotfollah */}
    <path d="M 760 260 V 640 H 1020 V 260 C 1020 160 760 160 760 260 Z" fill={light > 0.5 ? "#9ac8e8" : "#1a2448"} stroke="#5a3a22" strokeWidth={14} />
    <g transform="translate(890 560)"><path d="M -80 0 C -80 -110 80 -110 80 0 Z" fill="#d8c09a" stroke="#6a5a4a" strokeWidth={3} />{Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${-70 + i * 23} -10 Q ${-60 + i * 20} -80 0 -98`} stroke="#4a8a9a" strokeWidth={3} fill="none" />)}<rect x={-90} y={0} width={180} height={80} fill="#d0b890" /></g>
    <path d="M 890 160 V 640" stroke="#5a3a22" strokeWidth={8} />
  </g>
);
const S4: React.FC = () => {
  const t = useT();
  const a = cl(4), b = cl(5), knot = wn(46) - 0.1, kn2 = wn(48) + 0.2, face = wn(49) - 0.05, seal = wn(52) - 0.05;
  const handBob = (s: number) => Math.sin(t * 16 + s) * 6;
  return (
    <Stage>
      <Defs />
      <Workshop t={t} />
      <Glow x={890} y={420} r={300} c="#fff2c0" o={0.35} />
      <Cam z={lin(t, a, b, 1.0, 1.05)} cx={480} cy={1000}>
        <g transform="translate(40 230)"><Loom w={760} progress={0.42} t={t} /></g>
        {/* highlights on the woven face / the seal still on the cartoon */}
        {t > face && t < seal + 1.2 && <ellipse cx={420} cy={t > seal ? 590 : 900} rx={t > seal ? 130 : 160} ry={t > seal ? 130 : 200} fill="none" stroke="#ffcc33" strokeWidth={10} strokeDasharray="30 18" opacity={fade(t, t > seal ? seal : face, (t > seal ? seal : face) + 0.25)} />}
        {/* the weavers on the bench, their hands at the newest row */}
        <g transform={`translate(0 ${handBob(0) * 0.15})`}><At x={300} y={1440} h={560}><WeaverBack hair="brown" blouse="#7a5a8a" work={t} /></At></g>
        <g transform={`translate(0 ${handBob(2) * 0.15})`}><At x={560} y={1440} h={560}><WeaverBack hair="black" blouse="#3a6a7a" work={t + 0.37} /></At></g>
        <rect x={110} y={1300} width={680} height={50} fill="#6a4020" stroke={INK} strokeWidth={5} />
        <At x={880} y={1460} h={720}><Weaver master talk={t > a + 0.3 && t < b - 0.3 ? talkAt(t) * 0.7 : 0} blink={blinkAt(t, 5)} look={-0.5} /></At>
      </Cam>
      <KnotInset t={t} k={pop(t, knot, 0.45)} x={250} y={540} />
      <Label x={540} y={330} k={pop(t, a + 0.15)} text="تبریز" s={50} />
      <Label x={640} y={810} k={pop(t, kn2)} text="۱۲۰ تا ۱۶۰ گره در هر سانت" s={38} bg="#7a1c22" fg="#fff" />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S5 «ولی بافتنش دو سال طول کشید؛ و به جشن نرسید.» — the time-lapse: the same loom, the light outside flicking
// day/night, the weavers' hands a blur, the month counter running 1→24 and the carpet growing up from the bottom; on
// «به جشن نرسید» the wall calendar shows the 13 Tir 1355 fireworks with only the lower half woven (Washington's head
// half done) and a red «نرسید» stamp; the counter keeps running to 24 and the carpet is finished.
const S5: React.FC = () => {
  const t = useT();
  const a = cl(5), b = cl(6), mid = wn(62) - 0.05, miss = wn(64) - 0.05;
  const months = t < mid ? lin(t, a, mid, 1, 12) : lin(t, mid + 0.5, b - 0.25, 12, 24);
  const prog = 0.18 + ((Math.min(24, months) - 1) / 23) * 0.82;
  const day = Math.sin(t * 9) > 0;
  const blur = (s: number) => Math.sin(t * 60 + s) * 10;
  return (
    <Stage>
      <Defs />
      <Workshop t={t} light={day ? 1 : 0} />
      {!day && <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#0a1028" opacity={0.35} />}
      <Cam z={lin(t, a, b, 1.06, 1.12)} cx={460} cy={900}>
        <g transform="translate(40 230)"><Loom w={760} progress={prog} t={t * 4} /></g>
        <g transform={`translate(${blur(0) * 0.4} 0)`}><At x={300} y={1440} h={560}><WeaverBack hair="brown" blouse="#7a5a8a" work={t * 6} /></At></g>
        <g transform={`translate(${blur(1.3) * 0.4} 0)`}><At x={560} y={1440} h={560}><WeaverBack hair="black" blouse="#3a6a7a" work={t * 6 + 0.37} /></At></g>
        <rect x={110} y={1300} width={680} height={50} fill="#6a4020" stroke={INK} strokeWidth={5} />
        {/* the wall calendar */}
        <g transform="translate(900 900)">
          <rect x={-110} y={-130} width={220} height={250} rx={10} fill="#f4efe2" stroke={INK} strokeWidth={6} />
          <rect x={-110} y={-130} width={220} height={60} rx={10} fill="#1a4aa0" stroke={INK} strokeWidth={6} />
          <Txt x={0} y={-86} s={36} fill="#fff">{t > miss - 0.3 && t < b - 0.6 ? "تیرِ ۱۳۵۵" : `ماهِ ${fa(Math.floor(months))}`}</Txt>
          {t > miss - 0.3 && t < b - 0.6 ? <g><Fireworks t={t} bursts={[[-40, 10, miss - 0.3, "#ff4a4a"], [40, 30, miss - 0.1, "#4a8aff"]]} /><Txt x={0} y={100} s={30} fill={INK}>جشنِ ۲۰۰ سالگی</Txt></g> : <Txt x={0} y={60} s={90} fill={INK}>{fa(Math.floor(months))}</Txt>}
        </g>
        {t > miss && t < b - 0.6 && <Stamp x={900} y={900} k={pop(t, miss, 0.3)} text="نرسید!" s={70} rot={-14} />}
      </Cam>
      {/* the month counter */}
      <g transform="translate(540 330)">
        <rect x={-260} y={-70} width={520} height={130} rx={20} fill="#111" stroke="#ffcc33" strokeWidth={6} opacity={0.92} />
        <Txt x={0} y={20} s={64} fill="#ffcc33">{`ماهِ ${fa(Math.floor(months))} از ۲۴`}</Txt>
        <rect x={-220} y={70} width={440} height={16} rx={8} fill="#333" /><rect x={-220} y={70} width={440 * (Math.min(24, months) / 24)} height={16} rx={8} fill="#ffcc33" />
      </g>
      {/* fast-forward mark */}
      <g transform="translate(130 330)" opacity={0.5 + 0.5 * Math.sin(t * 10)}><path d="M -30 -30 L 10 0 L -30 30 Z M 10 -30 L 50 0 L 10 30 Z" fill="#fff" /></g>
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S6 «بیست و چهارمِ آبانِ ۱۳۵۶، شاه و فرح، با این فرش رسیدن به کاخ سفید.» — Andrews, a grey November morning, a
// close shot at true scale: the Iran Air 707's forward door swings open; the Shah steps out first, pauses on the
// platform to wave, and walks down one step at a time, hand on the rail; Farah follows; then the aide-de-camp in white
// gloves, carrying the framed carpet in front of him; at the bottom they walk off along the red carpet.
type Pose = { x: number; y: number; on: boolean; walk: boolean; at: "door" | "top" | "stairs" | "ground" };
const stairWalk = (t: number, t0: number, pause: number, stepT = 0.36): Pose => {
  const { topX, topY, steps, dx, dy, doorX } = STAIR;
  if (t < t0) return { x: doorX, y: topY, on: false, walk: false, at: "door" };
  const t1 = t0 + 0.45, t2 = t1 + pause, t3 = t2 + steps * stepT;
  if (t < t1) return { x: lerp(t, t0, t1, doorX, topX), y: topY, on: true, walk: true, at: "door" };
  if (t < t2) return { x: topX, y: topY, on: true, walk: false, at: "top" };
  if (t < t3) { const [ox, oy] = stairPos((t - t2) / stepT, steps, dx, dy); return { x: topX + ox, y: topY + oy, on: true, walk: true, at: "stairs" }; }
  return { x: topX + steps * dx - (t - t3) * 150, y: topY + steps * dy, on: true, walk: true, at: "ground" };
};
const stairClimb = (t: number, t0: number, k0: number, stepT = 0.34): Pose => {
  const { topX, topY, steps, dx, dy, doorX } = STAIR;
  const k = Math.min(steps, k0 + Math.max(0, t - t0) / stepT);
  const [ox, oy] = stairPos(steps - k, steps, dx, dy);
  if (k < steps) return { x: topX + ox, y: topY + oy, on: true, walk: t > t0, at: "stairs" };
  const t3 = t0 + (steps - k0) * stepT;
  return { x: lerp(t, t3 + 0.5, t3 + 1.0, topX, doorX), y: topY, on: true, walk: t > t3 + 0.5, at: "top" };
};
const sway = (p: Pose, t: number, s: number) => (p.walk ? Math.sin(t * 8 + s) * 2.2 : 0);
const bobY = (p: Pose, t: number, s: number) => (p.walk && p.at !== "stairs" ? -Math.abs(Math.sin(t * 8 + s)) * 7 : 0);
const PH = 370;
const AideWithGift: React.FC<{ p: Pose; t: number; s: number; h?: number; empty?: boolean }> = ({ p, t, s, h = PH, empty }) => (
  <g transform={`rotate(${sway(p, t, s) * 0.5} ${p.x} ${p.y})`}>
    <At x={p.x} y={p.y + bobY(p, t, s)} h={h}>{empty ? <Aide blink={blinkAt(t, 6)} /> : <Aide noArms blink={blinkAt(t, 6)} />}</At>
    {!empty && <g transform={`translate(${p.x} ${p.y + bobY(p, t, s) - h * 0.25}) scale(${h / PH}) translate(0 ${0})`}>
      <path d={`M -62 ${-PH * 0.36} C -80 -60 -70 -30 -58 -20 M 62 ${-PH * 0.36} C 80 -60 70 -30 58 -20`} stroke="#4a5030" strokeWidth={26} fill="none" strokeLinecap="round" />
      <Framed w={104} id={`aide${s}`} />
      <circle cx={-56} cy={-24} r={14} fill="#f4f4f0" stroke={INK} strokeWidth={3} /><circle cx={56} cy={-24} r={14} fill="#f4f4f0" stroke={INK} strokeWidth={3} />
    </g>}
  </g>
);
const S6: React.FC = () => {
  const t = useT();
  const a = cl(6), b = cl(7);
  const door = lerp(t, a + 0.0, a + 0.4, 0, 1);
  const sh = stairWalk(t, a + 0.3, 0.55), fr_ = stairWalk(t, a + 1.25, 0.05), ai = stairWalk(t, a + 2.0, 0.05);
  const shWave = sh.at === "top" ? Math.sin(((t - a - 0.75) / 0.55) * Math.PI) : 0;
  return (
    <Stage>
      <Defs />
      <BG id="s6sky" stops={[[0, "#7e8a9a"], [0.55, "#c4c8cc"], [1, "#d4d6d4"]]} />
      <Clouds t={t} y={180} color="#a8b0b8" o={0.7} speed={12} />
      <Cam z={lin(t, a, b, 1.0, 1.06)} cx={lin(t, a, b, 640, 500)} cy={1000}>
        <rect x={-400} y={1180} width={1900} height={900} fill="#8a8a86" />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-300 + i * 300} 1560 h 150`} stroke="#e8e4d0" strokeWidth={10} />)}
        <path d="M 160 1420 L -400 1420 L -400 1520 L 120 1520 Z" fill="#a8222c" />
        <PlaneDoorSet door={door} t={t} layer="back" />
        {ai.on && <AideWithGift p={ai} t={t} s={2} />}
        {fr_.on && <At x={fr_.x} y={fr_.y + bobY(fr_, t, 1)} h={PH * 0.95} rot={sway(fr_, t, 1)}><Farah coat="#d8c8a8" mood="smile" blink={blinkAt(t, 3)} look={-0.3} /></At>}
        {sh.on && <At x={sh.x} y={sh.y + bobY(sh, t, 0)} h={PH} rot={sway(sh, t, 0)}><Shah variant="suit" mood="smile" blink={blinkAt(t, 1)} look={-0.3} wave={Math.max(0, shWave)} /></At>}
        <PlaneDoorSet door={door} t={t} layer="front" />
        {sh.on && <Label x={sh.x} y={sh.y - PH - 20} k={pop(t, wn(77) - 0.05)} text="شاه" s={40} />}
        {fr_.on && <Label x={fr_.x} y={fr_.y - PH - 20} k={pop(t, Math.max(wn(79) - 0.05, a + 1.5))} text="فرح" s={40} />}
        {/* welcoming flags at the foot of the stairs */}
        {[-260, -120].map((x, i) => <g key={i}><path d={`M ${x} 1430 V 1080`} stroke="#c8c8c0" strokeWidth={7} /><g transform={`translate(${x + 3} 1086)`}>{i ? <UsFlag w={110} t={t} /> : <IranFlag77 w={110} t={t} />}</g></g>)}
      </Cam>
      <g transform={`translate(170 300) scale(${0.85 * pop(t, wn(66) - 0.05)})`}>
        <rect x={-130} y={-130} width={260} height={280} rx={18} fill="#f4efe2" stroke={INK} strokeWidth={7} />
        <rect x={-130} y={-130} width={260} height={70} rx={18} fill="#c4161c" stroke={INK} strokeWidth={7} />
        <Txt x={0} y={-80} s={40} fill="#fff">آبان</Txt><Txt x={0} y={64} s={124} fill={INK}>۲۴</Txt><Txt x={0} y={124} s={36} fill="#6a5a4a">۱۳۵۶</Txt>
      </g>
      <Label x={540} y={1400} k={pop(t, wn(82) - 0.1) * (1 - fade(t, b - 0.3, b))} text="و این هدیه" bg="#7a1c22" fg="#fff" s={46} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S7 «کارتر، رئیس‌جمهورِ تازه‌ی آمریکا، روی چمن کاخ منتظرشون بود.» — the South Lawn: the portico, the red
// carpet, the colour guard; Jimmy and Rosalynn Carter waiting, smiling; the Shah and Farah come in from the left with
// the aide; the Shah takes the framed carpet and hands it to Carter.
const S7: React.FC = () => {
  const t = useT();
  const a = cl(7), b = cl(8), give = wn(92) - 0.1;
  const H7 = 520, Y = 1330;
  const walkK = (d: number) => lerp(t, a, a + 1.8 + d, 0, 1);
  const shX = -140 + walkK(0) * 560, faX = -300 + walkK(0.1) * 560, aiX = -470 + walkK(0.2) * 560;
  const walking = t < a + 2.0;
  const pose = (x: number): Pose => ({ x, y: Y, on: true, walk: walking, at: "ground" });
  // the gift: carried by the aide → handed to the Shah → the Shah turns and gives it to Carter, who holds it up with him
  const took = give - 0.9, handed = give - 0.05;
  const k1 = lerp(t, took, took + 0.5, 0, 1), k2 = lerp(t, handed, handed + 0.6, 0, 1);
  const gW = 146;
  const gx = aiX + (shX + 40 - aiX) * k1 + (640 - shX - 40) * k2;
  const gy = Y - H7 * 0.25 - 10 * k1 - 30 * k2;
  return (
    <Stage>
      <Defs />
      <LawnBG id="s7sky" />
      <Cam z={lin(t, a, b, 1.0, 1.05)} cx={560} cy={1150}>
        <WhiteHouse x={540} y={1000} s={0.72} />
        <rect x={-200} y={990} width={1480} height={1000} fill="#5a8a3e" />
        {Array.from({ length: 40 }, (_, i) => <path key={i} d={`M ${rnd(i) * 1100} ${1010 + rnd(i + 3) * 500} l 8 -14`} stroke="#4a7a30" strokeWidth={3} />)}
        <path d="M -200 1250 L 1280 1250 L 1280 1350 L -200 1350 Z" fill="#a8222c" />
        {Array.from({ length: 6 }, (_, i) => <g key={i}><path d={`M ${80 + i * 170} 1060 V 860`} stroke="#c8c8c0" strokeWidth={6} /><g transform={`translate(${83 + i * 170} 866)`}>{i % 2 ? <UsFlag w={70} t={t + i} /> : <IranFlag77 w={70} t={t + i} />}</g></g>)}
        <At x={1010} y={Y - 10} h={490}><Rosalynn mood="smile" blink={blinkAt(t, 2)} look={-0.5} /></At>
        <At x={820} y={Y} h={H7}><Carter mood="smile" blink={blinkAt(t, 4)} look={-0.6} wave={t > handed && t < handed + 0.8 ? 0.5 : 0} /></At>
        <AideWithGift p={pose(aiX)} t={t} s={2} h={H7 * 0.97} empty={t > took} />
        <At x={faX} y={Y + bobY(pose(faX), t, 1)} h={H7 * 0.94} rot={sway(pose(faX), t, 1)}><Farah coat="#d8c8a8" mood="smile" blink={blinkAt(t, 3)} look={0.4} /></At>
        <At x={shX} y={Y + bobY(pose(shX), t, 0)} h={H7} rot={sway(pose(shX), t, 0)}><Shah variant="suit" mood="smile" blink={blinkAt(t, 1)} look={t > took && t < handed ? -0.5 : 0.5} /></At>
        {t > took && <g transform={`translate(${gx} ${gy})`}><Framed w={gW} id="s7rug" /></g>}
        {t > handed + 0.6 && Array.from({ length: 6 }, (_, i) => { const at = handed + 0.6 + i * 0.35; return t > at && t < at + 0.08 ? <circle key={i} cx={100 + rnd(i) * 880} cy={1550 + rnd(i + 2) * 120} r={80} fill="#fff" opacity={0.85} /> : null; })}
      </Cam>
      <NameCard x={540} y={360} k={pop(t, wn(87) - 0.05)} name="جیمی کارتر" sub="رئیس‌جمهورِ تازه‌ی آمریکا" />
      <Label x={540} y={560} k={pop(t, wn(92) - 0.1)} text="چمنِ جنوبیِ کاخ سفید" s={40} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S8 «ولی پشتِ نرده‌ها، هزاران دانشجوی ایرانی جمع شده بودن؛ خیلی‌هاشون با نقاب، علیه شاه.» — across the iron
// fence, the Ellipse is packed: Iranian students in white masks and paper bags, placards bobbing, fists up; the
// camera slides along the fence.
const S8: React.FC = () => {
  const t = useT();
  const a = cl(8), b = cl(9), thou = wn(99) - 0.05, mask = wn(107) - 0.1;
  const pan = lerp(t, a, b, 0, -260);
  return (
    <Stage>
      <Defs />
      <LawnBG id="s8sky" />
      <Cam z={1.0} cx={540} cy={1100} dx={pan}>
        <Monument x={1000} y={900} s={0.75} c="#d8d4cc" />
        <rect x={-300} y={880} width={1900} height={300} fill="#7a9a5a" />
        {/* rows of students, the back rows smaller */}
        {Array.from({ length: 3 }, (_, r) => Array.from({ length: 12 }, (_, i) => {
          const x = -200 + i * 140 + (r % 2) * 70, h = 300 + r * 90, y = 1000 + r * 100 + Math.abs(Math.sin(t * 5 + i + r)) * -10;
          return <At key={`${r}-${i}`} x={x} y={y} h={h}><Student seed={i + r * 5} sign={(i + r) % 2 === 0} mask={(i + r) % 3 === 0 ? "bag" : "white"} wave={(i + r) % 2 ? Math.max(0, Math.sin(t * 6 + i)) : 0} /></At>;
        }))}
        <IronFence y={1340} h={330} x0={-300} x1={1600} />
        <rect x={-300} y={1340} width={1900} height={700} fill="#5a8a3e" />
      </Cam>
      <g transform={`translate(540 360) scale(${pop(t, thou)})`}>
        <rect x={-230} y={-80} width={460} height={140} rx={20} fill="#111" stroke="#ffcc33" strokeWidth={6} opacity={0.94} />
        <Txt x={0} y={22} s={72} fill="#ffcc33">هزاران نفر</Txt>
      </g>
      <Label x={540} y={1430} k={pop(t, mask)} text="نقاب: از ترسِ ساواک" bg="#c4161c" fg="#fff" s={44} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S9 «طرفدارهای شاه هم اومده بودن؛ و دو گروه، با چوب و پلاکارد، به جونِ هم افتادن.» — the Shah's supporters with
// his portrait on sticks come in from the left, the masked students from the right; they run at each other and the
// placard poles swing; dust and flying placards in the middle.
const S9: React.FC = () => {
  const t = useT();
  const a = cl(9), b = cl(10), clash = wn(118) - 0.2;
  const run = lerp(t, wn(115) - 0.2, clash, 0, 1);
  const fight = t > clash;
  const sw = (s: number) => (fight ? Math.sin(t * 12 + s) * 25 : 0);
  return (
    <Stage>
      <Defs />
      <LawnBG id="s9sky" />
      <Cam z={lin(t, a, b, 1.0, 1.06)} cx={540} cy={1200} dx={fight ? Math.sin(t * 40) * 4 : 0}>
        <rect x={-200} y={1000} width={1480} height={1000} fill="#7a9a5a" />
        <Monument x={540} y={1010} s={0.6} c="#d8d4cc" />
        {Array.from({ length: 5 }, (_, i) => { const x = -40 + i * 110 + run * 220, y = 1300 + (i % 2) * 90; return <g key={i} transform={`rotate(${sw(i)} ${x} ${y - 200})`}><At x={x} y={y - Math.abs(Math.sin(t * 9 + i)) * (run < 1 ? 14 : 4)} h={440 + (i % 2) * 40}><Supporter seed={i} mood={fight ? "stern" : "smile"} blink={blinkAt(t, i)} /></At></g>; })}
        {Array.from({ length: 5 }, (_, i) => { const x = 1120 - i * 110 - run * 220, y = 1300 + (i % 2) * 90; return <g key={i} transform={`rotate(${-sw(i + 3)} ${x} ${y - 200})`}><At x={x} y={y - Math.abs(Math.sin(t * 9 + i + 1)) * (run < 1 ? 14 : 4)} h={440 + (i % 2) * 40}><Student seed={i + 2} mask={i % 2 ? "bag" : "white"} wave={fight ? 1 : 0} /></At></g>; })}
        {fight && <g filter="url(#v27soft)">{Array.from({ length: 8 }, (_, i) => <circle key={i} cx={540 + Math.sin(t * 3 + i) * 120} cy={1300 + Math.cos(t * 2 + i) * 60} r={70 + i * 8} fill="#c8b890" opacity={0.35} />)}</g>}
        {fight && Array.from({ length: 3 }, (_, i) => { const k = ((t - clash) * 0.9 + i / 3) % 1; return <g key={i} transform={`translate(${520 + (i - 1) * 140 + k * 80} ${1200 - Math.sin(k * Math.PI) * 360}) rotate(${k * 540})`}><rect x={-50} y={-30} width={100} height={60} fill="#f4f0e4" stroke={INK} strokeWidth={4} /></g>; })}
      </Cam>
      <Label x={540} y={360} k={pop(t, wn(110) - 0.05)} text="طرفدارهای شاه" bg="#1f7a4a" fg="#fff" s={48} />
      <Label x={540} y={1420} k={pop(t, wn(123) - 0.05)} text="بیش از ۱۰۰ زخمی" bg="#c4161c" fg="#fff" s={46} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S10 «پلیس گازِ اشک‌آور زد.» — the Park Police line in gas masks; the launchers thump; canisters arc over and burst.
const S10: React.FC = () => {
  const t = useT();
  const a = cl(10), b = cl(11), fire = wn(127) - 0.1;
  return (
    <Stage>
      <Defs />
      <LawnBG id="s10sky" />
      <Cam z={lin(t, a, b, 1.0, 1.06)} cx={540} cy={1200}>
        <rect x={-200} y={1000} width={1480} height={1000} fill="#7a9a5a" />
        {[0, 1, 2].map((i) => { const at = fire + i * 0.25, k = lin(t, at, at + 0.9, 0, 1); return t > at ? <g key={i}><g>{Array.from({ length: 8 }, (_, q) => { const kk = Math.max(0, k - q * 0.04); return <circle key={q} cx={260 + i * 200 + kk * 500} cy={1150 - Math.sin(kk * Math.PI) * 600 - kk * 50} r={10 + q * 5} fill="#e8eae4" opacity={0.6 - q * 0.06} />; })}<Canister x={260 + i * 200 + k * 500} y={1150 - Math.sin(k * Math.PI) * 600 - k * 50} rot={k * 720} s={2.2} /></g>{k >= 1 && <Gas t={t} x={700 + i * 80} y={950} w={500} h={300} o={0.7} n={6} seed={i} drift={20} />}</g> : null; })}
        {Array.from({ length: 4 }, (_, i) => <At key={i} x={120 + i * 170} y={1440} h={640}><Police gasmask /></At>)}
      </Cam>
      <Flash t={t} at={fire} d={0.15} color="#fff6d0" />
      <Label x={540} y={360} k={pop(t, fire)} text="گازِ اشک‌آور" bg="#c4161c" fg="#fff" s={56} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S11 «و باد، گاز رو آورد روی چمنِ کاخ سفید.» — a high wide shot: the wind sweeps the white cloud over the fence and
// across the lawn to the welcome ceremony by the portico; the little figures by the stand rub their eyes.
const S11: React.FC = () => {
  const t = useT();
  const a = cl(11), b = cl(12), wind = wn(131) - 0.1;
  const drift = lin(t, wind, b, 0, 1);
  return (
    <Stage>
      <Defs />
      <LawnBG id="s11sky" />
      <Cam z={lin(t, a, b, 1.0, 1.05)} cx={540} cy={1000}>
        <WhiteHouse x={760} y={900} s={0.55} />
        <rect x={-200} y={890} width={1480} height={1100} fill="#5a8a3e" />
        <path d="M 640 910 L 880 910 L 1000 1500 L 520 1500 Z" fill="#a8222c" opacity={0.8} />
        {Array.from({ length: 8 }, (_, i) => <At key={i} x={600 + (i % 4) * 90} y={1010 + Math.floor(i / 4) * 30} h={180}>{i % 3 === 0 ? <Carter mood="neutral" hanky={drift > 0.5} /> : i % 3 === 1 ? <Shah variant="suit" mood="neutral" tears={drift > 0.5} /> : <Rosalynn mood="neutral" />}</At>)}
        <IronFence y={1450} h={160} x0={-200} x1={1300} gap={26} />
        <Gas t={t} x={-400 + drift * 900} y={980} w={900} h={500} o={0.75} n={16} drift={0} seed={4} />
        {Array.from({ length: 6 }, (_, i) => { const k = (t * 1.3 + i / 6) % 1; return <path key={i} d={`M ${-100 + k * 1300} ${700 + i * 90} q 60 -20 120 0 t 120 0`} stroke="#fff" strokeWidth={6} fill="none" opacity={Math.sin(k * Math.PI) * 0.8} strokeLinecap="round" />; })}
      </Cam>
      <Label x={540} y={360} k={pop(t, wind)} text="باد ←" s={56} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S12 «وسطِ سرودِ ملی و شلیکِ توپ‌های احترام، کارتر و شاه و فرح، اشک می‌ریختن.» — the stand by the portico: the
// lectern with the seal; Carter, the Shah and Farah in a row, the framed carpet on its easel beside them; the anthem
// notes float, the saluting guns fire behind (21 rounds), the haze settles, and the tears and handkerchiefs come.
const S12: React.FC = () => {
  const t = useT();
  const a = cl(12), b = cl(13), guns = wn(143) - 0.1, tears = wn(151) - 0.15;
  const cry = t > tears;
  return (
    <Stage>
      <Defs />
      <LawnBG id="s12sky" />
      <Cam z={lin(t, a, b, 1.0, 1.04)} cx={540} cy={1150}>
        <WhiteHouse x={540} y={960} s={0.62} />
        <rect x={-200} y={950} width={1480} height={1000} fill="#5a8a3e" />
        {[0, 1, 2].map((i) => <Cannon key={i} x={-40 + i * 120} y={1060} s={0.55} t={t} fire={guns + i * 0.5} />)}
        <rect x={60} y={1340} width={960} height={140} fill="#e8e2d0" stroke={INK} strokeWidth={5} />
        <path d="M 60 1340 H 1020" stroke="#b22234" strokeWidth={12} /><path d="M 60 1356 H 1020" stroke="#3c3b6e" strokeWidth={8} />
        <Easel x={900} y={1350} h={500}><g transform="translate(0 -130)"><Framed w={190} id="s12rug" /></g></Easel>
        <Glow x={900} y={1040} r={160} c="#ffd890" o={0.35} />
        <At x={200} y={1350} h={600}><Farah coat="#d8c8a8" mood="neutral" tears={cry} blink={blinkAt(t, 3)} /></At>
        <At x={420} y={1350} h={640}><Shah variant="suit" mood={cry ? "stern" : "neutral"} tears={cry} blink={blinkAt(t, 1)} /></At>
        <At x={650} y={1350} h={640}><Carter mood="neutral" tears={cry} hanky={cry} blink={blinkAt(t, 4)} /></At>
        <Gas t={t} x={-300} y={900} w={1500} h={600} o={0.45} n={12} drift={40} seed={9} />
      </Cam>
      <Notes t={t} x={540} y={1200} k={fade(t, a, a + 0.4) * (1 - fade(t, b - 0.3, b))} />
      <Label x={540} y={360} k={pop(t, wn(140) - 0.1)} text="سرودِ ملی" s={50} />
      <Label x={540} y={500} k={pop(t, guns)} text="۲۱ گلوله توپ" bg="#7a1c22" fg="#fff" s={42} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S13 «عکسِ دستمال‌ها و چشم‌های خیس، رفت روی صفحه‌ی اولِ روزنامه‌ها.» — front pages fly in and stack up: the photo
// of the leaders with handkerchiefs and wet eyes (whole heads and shoulders in the frame).
const S13: React.FC = () => {
  const t = useT();
  const a = cl(13);
  const papers = [
    { at: a, x: 300, y: 820, r: -10, mast: "MORNING HERALD", head: "TEARS ON THE LAWN" },
    { at: a + 0.7, x: 760, y: 900, r: 8, mast: "THE EVENING NEWS", head: "GAS AT WHITE HOUSE" },
    { at: wn(160) - 0.2, x: 540, y: 960, r: -2, mast: "THE DAILY TRIBUNE", head: "SHAH'S VISIT IN TEARS" },
  ];
  return (
    <Stage>
      <Defs />
      <BG id="s13bg" stops={[[0, "#2a2420"], [1, "#4a3a2e"]]} />
      {papers.map((p, i) => {
        const k = lerp(t, p.at, p.at + 0.45, 0, 1);
        return k > 0 ? (
          <FrontPage key={i} x={p.x} y={p.y} s={0.9 * (0.4 + 0.6 * k)} rot={p.r + (1 - k) * 360} mast={p.mast} head={p.head} sub="Washington, Nov. 15, 1977"
            photo={<g><rect width={540} height={330} fill="#bdb8ae" /><Crop x={0} y={0} w={180} h={330} vy={60} vh={600}><Farah coat="#d8c8a8" tears /></Crop><Crop x={180} y={0} w={180} h={330} vy={60} vh={600}><Shah variant="suit" mood="stern" tears /></Crop><Crop x={360} y={0} w={180} h={330} vy={60} vh={600}><Carter mood="neutral" tears hanky /></Crop><rect width={540} height={330} fill="#7a6a50" opacity={0.25} /></g>} />
        ) : null;
      })}
      <Label x={540} y={330} k={pop(t, wn(160) - 0.05)} text="صفحه‌ی اول" s={52} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S14 «شاه و فرح، از خجالت، چند بار از کارتر عذرخواهی کردن.» — inside, by the fireplace: the Shah and Farah bow
// their apologies again and again; Carter laughs it off with a joke about Washington's air.
const S14: React.FC = () => {
  const t = useT();
  const a = cl(14), b = cl(15), sorry = wn(172) - 0.1;
  const bowK = lerp(t, a + 0.4, a + 0.8, 0, 1) * (1 - lerp(t, a + 1.4, a + 1.8, 0, 1));
  const bow = (s: number) => bowK * (4 - s * 2);
  return (
    <Stage>
      <Defs />
      <BG id="s14bg" stops={[[0, "#e8dcc0"], [1, "#c8b890"]]} />
      <Cam z={lin(t, a, b, 1.0, 1.04)} cx={540} cy={1100}>
        {/* the Oval Office look: cream walls, the window behind the desk, the flags */}
        {[300, 780].map((x) => <g key={x}><rect x={x - 110} y={420} width={220} height={520} fill="#bcd4e8" stroke="#f4ecd8" strokeWidth={16} /><path d={`M ${x - 150} 400 C ${x - 120} 700 ${x - 140} 900 ${x - 120} 1000 L ${x - 90} 1000 L ${x - 100} 400 Z M ${x + 150} 400 C ${x + 120} 700 ${x + 140} 900 ${x + 120} 1000 L ${x + 90} 1000 L ${x + 100} 400 Z`} fill="#c8a050" stroke={INK} strokeWidth={3} /></g>)}
        <rect x={-200} y={1080} width={1480} height={900} fill="#2a3a6a" />
        <ellipse cx={540} cy={1300} rx={520} ry={150} fill="#22305a" stroke="#c9a040" strokeWidth={6} />
        <At x={250} y={1400} h={620} rot={bow(0.5)}><Farah coat="#d8c8a8" mood="neutral" blink={blinkAt(t, 3)} look={0.4} /></At>
        <At x={480} y={1400} h={660} rot={bow(0)}><Shah variant="suit" mood="neutral" blink={blinkAt(t, 1)} look={0.5} talk={t > a + 0.4 && t < a + 1.2 ? talkAt(t) * 0.5 : 0} /></At>
        <At x={820} y={1400} h={660}><Carter mood="smile" blink={blinkAt(t, 4)} look={-0.5} wave={t > sorry ? lerp(t, sorry, sorry + 0.4, 0, 0.35) : 0} /></At>
      </Cam>
      <Bubble x={330} y={600} k={pop(t, a + 0.4) * (1 - fade(t, sorry - 0.2, sorry + 0.05))} text="ببخشید!" s={50} dir={1} />
      <Bubble x={780} y={640} k={pop(t, sorry)} text="اشکال نداره، پیش میاد!" s={40} dir={-1} />
      <Label x={540} y={330} k={pop(t, wn(168) - 0.05)} text="چند بار" s={50} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S15 «یه سال بعد، شاه با چشم‌های خیس، ایران رو ترک کرد.» — Mehrabad, a cold morning (26 Dey 1357), snow
// falling: the same airstair; Farah reaches the door first, the Shah climbs one step at a time with wet eyes, stops at
// the top, turns back to look, and goes in.
const S15: React.FC = () => {
  const t = useT();
  const a = cl(15), b = cl(16);
  const fr_ = stairClimb(t, a + 0.05, 4.6), sh = stairClimb(t, a + 0.2, 1.2, 0.33);
  const inK = (p: Pose) => (p.at === "top" ? lin(p.x, STAIR.topX + 40, STAIR.doorX, 1, 0) : 1);
  return (
    <Stage>
      <Defs />
      <BG id="s15sky" stops={[[0, "#6e7886"], [0.6, "#aab0b8"], [1, "#cfd2d6"]]} />
      <path d="M -200 1220 L 60 1000 L 220 1080 L 420 940 L 620 1100 L 860 980 L 1280 1180 V 1260 H -200 Z" fill="#9aa4b4" />
      <Cam z={lin(t, a, b, 1.0, 1.05)} cx={600} cy={1000}>
        <rect x={-400} y={1180} width={1900} height={900} fill="#c8c8c4" />
        <PlaneDoorSet door={1} t={t} layer="back" snow />
        {fr_.on && <g opacity={inK(fr_)}><At x={fr_.x} y={fr_.y} h={PH * 0.95} rot={sway(fr_, t, 1)}><Farah coat="#2a2630" mood="neutral" tears blink={blinkAt(t, 3)} /></At></g>}
        <g opacity={inK(sh)}><At x={sh.x} y={sh.y} h={PH} rot={sway(sh, t, 0)}><Shah variant="suit" mood="stern" tears blink={blinkAt(t, 1)} look={sh.at === "top" ? -0.6 : 0.3} /></At></g>
        <PlaneDoorSet door={1} t={t} layer="front" />
      </Cam>
      {Array.from({ length: 70 }, (_, i) => <circle key={i} cx={(rnd(i) * 1300 + Math.sin(t + i) * 30) % 1300 - 100} cy={(rnd(i + 5) * 1950 + t * (70 + rnd(i) * 50)) % 1950} r={3 + rnd(i + 2) * 4} fill="#fff" opacity={0.85} />)}
      <DateTag x={540} y={340} k={pop(t, a + 0.1)} text="۲۶ دیِ ۱۳۵۷" />
      <Label x={540} y={1400} k={pop(t, wn(181) - 0.1)} text="خداحافظ ایران" bg="#c4161c" fg="#fff" s={46} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S16 «رابطه‌ی ایران و آمریکا، دیگه هیچ‌وقت مثلِ قبل نشد.» — the 1977 handshake photo between the two flags; on
// «هیچ‌وقت» it tears down the middle and the halves drift apart.
const S16: React.FC = () => {
  const t = useT();
  const rip = wn(190) - 0.1;
  const k = lerp(t, rip, rip + 0.7, 0, 1);
  const half = (side: -1 | 1) => (
    <g transform={`translate(${side * k * 120} ${k * 40}) rotate(${side * k * 8} 540 900)`}>
      <defs><clipPath id={`s16c${side}`}><path d={side < 0 ? "M 0 0 H 540 L 520 300 L 560 600 L 510 900 L 550 1200 L 530 1920 H 0 Z" : "M 1080 0 H 540 L 520 300 L 560 600 L 510 900 L 550 1200 L 530 1920 H 1080 Z"} /></clipPath></defs>
      <g clipPath={`url(#s16c${side})`}>
        <PhotoFrame x={540} y={900} w={700} h={460} k={1} rot={0}>
          <rect width={700} height={460} fill="#c8c0b0" /><Crop x={60} y={0} w={280} h={460} vy={60} vh={600}><Shah variant="suit" mood="smile" /></Crop><Crop x={360} y={0} w={280} h={460} vy={60} vh={600}><Carter mood="smile" /></Crop><rect width={700} height={460} fill="#a07840" opacity={0.18} />
        </PhotoFrame>
      </g>
    </g>
  );
  return (
    <Stage>
      <Defs />
      <BG id="s16bg" stops={[[0, "#1a1a22"], [1, "#2a2230"]]} />
      <g transform="translate(-60 360)" opacity={0.85}><path d="M 120 0 V 500" stroke="#8a8680" strokeWidth={8} /><g transform="translate(124 6)"><IranFlag77 w={300} t={t} /></g></g>
      <g transform="translate(560 360)" opacity={0.85}><path d="M 500 0 V 500" stroke="#8a8680" strokeWidth={8} /><g transform="translate(196 6)"><UsFlag w={300} t={t} /></g></g>
      {half(-1)}{half(1)}
      <Label x={540} y={1330} k={pop(t, rip + 0.5)} text="قطعِ رابطه: فروردینِ ۱۳۵۹" bg="#c4161c" fg="#fff" s={42} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S17 «ولی اون تابلو فرش، هنوز توی کتابخونه‌ی کارتر، توی آتلانتاست.» — the Carter Library (four round pavilions
// by the lake) on a sunny day, then inside: the carpet in a glass case under museum spotlights, a small plaque, the
// silhouettes of visitors; a pin on Atlanta.
const S17: React.FC = () => {
  const t = useT();
  const a = cl(17), b = cl(18), lib = wn(200) - 0.1, atl = wn(203) - 0.1;
  if (t < lib) {
    return (
      <Stage>
        <Defs />
        <BG id="s17sky" stops={[[0, "#5a7a8a"], [1, "#2a1a22"]]} />
        <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#1a1418" />
        <Cam z={lin(t, a, lib, 1.0, 1.08)} cx={540} cy={900}>
          <path d="M 540 -50 L 220 1450 L 860 1450 Z" fill="#ffe6b0" opacity={0.12} />
          <GlassCase x={300} y={420} w={480} h={760}><g transform="translate(20 20)"><WashingtonRug w={440} id="s17rugA" fringe={false} /></g></GlassCase>
        </Cam>
        <Glow x={540} y={760} r={360} c="#ffd890" o={0.25} />
        <Vignette o={0.6} />
      </Stage>
    );
  }
  return (
    <Stage>
      <Defs />
      <BG id="s17sky2" stops={[[0, "#4a8ad8"], [0.55, "#a8d0f0"], [1, "#e8f0f0"]]} />
      <Clouds t={t} y={260} o={0.85} speed={10} />
      <Cam z={lin(t, lib, b, 1.0, 1.07)} cx={540} cy={1080}>
        {/* Atlanta's skyline far behind the trees */}
        <g opacity={0.45}>{[[600, 260], [660, 330], [720, 240], [790, 380], [860, 280], [920, 210], [980, 300]].map(([bx, bh], i) => <g key={i}><rect x={bx} y={900 - bh} width={52} height={bh} fill="#7a92aa" />{i === 3 && <path d={`M ${bx + 26} ${900 - bh} v -50`} stroke="#7a92aa" strokeWidth={6} />}</g>)}</g>
        <path d="M -200 920 C 100 870 300 900 540 880 C 800 860 1000 900 1280 880 V 1000 H -200 Z" fill="#4e7e3e" />
        {Array.from({ length: 9 }, (_, i) => { const tx = -100 + i * 160, ty = 950 + (i % 2) * 20; return i % 3 === 1
          ? <g key={i}><path d={`M ${tx} ${ty - 260} L ${tx - 60} ${ty - 60} L ${tx + 60} ${ty - 60} Z`} fill="#2e5a2e" stroke={INK} strokeWidth={3} /><path d={`M ${tx} ${ty - 300} L ${tx - 45} ${ty - 160} L ${tx + 45} ${ty - 160} Z`} fill="#356a34" stroke={INK} strokeWidth={3} /><rect x={tx - 8} y={ty - 60} width={16} height={60} fill="#5a3a22" /></g>
          : <g key={i}><rect x={tx - 9} y={ty - 80} width={18} height={80} fill="#5a3a22" /><circle cx={tx} cy={ty - 150} r={90} fill={i % 2 ? "#4a8a3a" : "#5a9a44"} stroke={INK} strokeWidth={3} /><circle cx={tx - 30} cy={ty - 180} r={40} fill="#6aaa54" opacity={0.6} /></g>; })}
        <rect x={-200} y={1000} width={1480} height={900} fill="#6aa04e" />
        <CarterLibrary2 x={540} y={1120} s={0.95} t={t} />
        {/* the lake with the library's reflection */}
        <path d="M -200 1330 Q 540 1290 1280 1330 V 1640 H -200 Z" fill="#4a86b0" />
        <g transform="translate(0 2660) scale(1 -1)" opacity={0.18}><CarterLibrary2 x={540} y={1330} s={0.95} t={t} /></g>
        {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${((i * 160 + t * 25) % 1400) - 150} ${1380 + (i % 3) * 60} h 70`} stroke="#d8f0fc" strokeWidth={4} opacity={0.7} strokeLinecap="round" />)}
        {/* reeds and a bench in front */}
        {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${40 + i * 22} 1650 q ${Math.sin(t * 2 + i) * 6} -50 ${4 + (i % 3) * 4} -${70 + (i % 4) * 14}`} stroke="#3e6a2e" strokeWidth={5} fill="none" />)}
        <rect x={-200} y={1640} width={1480} height={400} fill="#5a8e40" />
      </Cam>
      <NameCard x={540} y={380} k={pop(t, lib + 0.05)} name="کتابخانه‌ی کارتر" sub="موزه و کتابخانه‌ی ریاست‌جمهوری" />
      <MapPin2 x={540} y={760} k={pop(t, atl)} label="آتلانتا، جورجیا" />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S18 «یه روزی، تابلو فرش هدیه‌ی پادشاه‌ها بود.» — a palace hall: crimson damask wall between gilded pilasters, a
// carved gilt arch with a crown cartouche; the Washington carpet alone in its heavy ornate frame under two sconces;
// the camera pushes in slowly on it.
const S18: React.FC = () => {
  const t = useT();
  const a = cl(18), b = cl(19), crown = wn(209) - 0.1;
  const RW = 420, RH = RW * 1.5, cx = 540, top = 560;
  const ornament = (x: number, y: number, r: number, k: number) => <g key={k} transform={`translate(${x} ${y})`}>{[0, 60, 120, 180, 240, 300].map((q) => <ellipse key={q} cx={0} cy={-r * 0.6} rx={r * 0.25} ry={r * 0.55} fill="#e8c060" stroke="#7a5a1a" strokeWidth={2} transform={`rotate(${q})`} />)}<circle r={r * 0.28} fill="#c4161c" stroke="#7a5a1a" strokeWidth={2} /></g>;
  return (
    <Stage>
      <Defs />
      <BG id="s18bg" stops={[[0, "#5a1020"], [1, "#2a0610"]]} />
      <Cam z={lerp(t, a, b, 1.0, 1.22)} cx={540} cy={lerp(t, a, b, 1000, 880)}>
        {/* damask wall */}
        {Array.from({ length: 12 }, (_, r) => Array.from({ length: 7 }, (_, i) => <g key={`${r}-${i}`} transform={`translate(${60 + i * 170 + (r % 2) * 85} ${120 + r * 150})`} opacity={0.5}><path d="M 0 -50 C 34 -26 34 26 0 50 C -34 26 -34 -26 0 -50 Z" fill="#7a1c30" /><path d="M 0 -30 C 16 -14 16 14 0 30 C -16 14 -16 -14 0 -30 Z" fill="#8a2a3e" /></g>))}
        {/* gilded pilasters */}
        {[90, 990].map((x) => <g key={x}><rect x={x - 50} y={240} width={100} height={1100} fill="#c9a040" stroke={INK} strokeWidth={5} />{Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${x - 32 + i * 16} 290 V 1290`} stroke="#9a7a2a" strokeWidth={3} />)}<rect x={x - 66} y={220} width={132} height={40} fill="#d8b050" stroke={INK} strokeWidth={4} /><rect x={x - 66} y={1320} width={132} height={50} fill="#d8b050" stroke={INK} strokeWidth={4} /></g>)}
        {/* the carved gilt arch over the carpet */}
        <path d={`M ${cx - RW / 2 - 110} ${top + RH + 90} V ${top - 40} C ${cx - RW / 2 - 110} ${top - 260} ${cx + RW / 2 + 110} ${top - 260} ${cx + RW / 2 + 110} ${top - 40} V ${top + RH + 90}`} fill="#3a0a14" stroke="#c9a040" strokeWidth={22} />
        <path d={`M ${cx - RW / 2 - 80} ${top + RH + 90} V ${top - 30} C ${cx - RW / 2 - 80} ${top - 220} ${cx + RW / 2 + 80} ${top - 220} ${cx + RW / 2 + 80} ${top - 30} V ${top + RH + 90}`} fill="none" stroke="#e8c870" strokeWidth={5} />
        {Array.from({ length: 13 }, (_, i) => { const q = Math.PI + (i / 12) * Math.PI; return ornament(cx + Math.cos(q) * (RW / 2 + 110), top - 40 + Math.sin(q) * 200, 16, i); })}
        {/* crown cartouche at the keystone */}
        <g transform={`translate(${cx} ${top - 250})`}><ellipse rx={90} ry={70} fill="#c9a040" stroke={INK} strokeWidth={5} /><ellipse rx={72} ry={54} fill="#5a1020" stroke="#e8c870" strokeWidth={3} /><Crown x={0} y={6} s={0.55} /></g>
        {/* the wall sconces */}
        {[cx - RW / 2 - 200, cx + RW / 2 + 200].map((x, i) => <g key={i}><Glow x={x} y={top + 200} r={150} c="#ffd890" o={0.35 + 0.05 * Math.sin(t * 7 + i)} /><path d={`M ${x} ${top + 300} C ${x - 40} ${top + 280} ${x - 40} ${top + 240} ${x} ${top + 230} C ${x + 40} ${top + 240} ${x + 40} ${top + 280} ${x} ${top + 300} Z`} fill="#c9a040" stroke={INK} strokeWidth={3} />{[-30, 0, 30].map((dx) => <g key={dx}><rect x={x + dx - 6} y={top + 180} width={12} height={50} fill="#f4efe2" stroke={INK} strokeWidth={2} /><ellipse cx={x + dx} cy={top + 170 + Math.sin(t * 9 + dx) * 2} rx={6} ry={12} fill="#ffcc44" /></g>)}</g>)}
        {/* light pooled on the carpet */}
        <Glow x={cx} y={top + RH / 2} r={380} c="#ffe0a0" o={0.3} />
        {/* the heavy carved frame and the carpet */}
        <rect x={cx - RW / 2 - 56} y={top - 56} width={RW + 112} height={RH + 112} rx={10} fill="#b8902e" stroke={INK} strokeWidth={6} />
        <rect x={cx - RW / 2 - 40} y={top - 40} width={RW + 80} height={RH + 80} fill="#e0b850" stroke="#7a5a1a" strokeWidth={4} />
        {Array.from({ length: 10 }, (_, i) => ornament(cx - RW / 2 - 48 + (i * (RW + 96)) / 9, top - 48, 12, 100 + i))}
        {Array.from({ length: 10 }, (_, i) => ornament(cx - RW / 2 - 48 + (i * (RW + 96)) / 9, top + RH + 48, 12, 200 + i))}
        {Array.from({ length: 12 }, (_, i) => ornament(cx - RW / 2 - 48, top - 48 + (i * (RH + 96)) / 11, 12, 300 + i))}
        {Array.from({ length: 12 }, (_, i) => ornament(cx + RW / 2 + 48, top - 48 + (i * (RH + 96)) / 11, 12, 400 + i))}
        <rect x={cx - RW / 2 - 14} y={top - 14} width={RW + 28} height={RH + 28} fill="#7a5a1a" />
        <g transform={`translate(${cx - RW / 2} ${top})`}><WashingtonRug w={RW} fringe={false} id="s18w" /></g>
        <rect x={lin(t, a + 0.4, a + 1.8, cx - RW, cx + RW)} y={top} width={70} height={RH} fill="#fff" opacity={0.12} transform="skewX(-14)" />
        {/* marble dado and floor */}
        <rect x={-200} y={1380} width={1480} height={700} fill="#e8e0d0" />
        {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${-200 + i * 220} 1380 L ${-400 + i * 300} 1920`} stroke="#c8bca8" strokeWidth={3} />)}
        <rect x={-200} y={1360} width={1480} height={30} fill="#c9a040" stroke={INK} strokeWidth={4} />
      </Cam>
      <Label x={540} y={300} k={pop(t, crown + 0.1)} text="هدیه‌ی پادشاه‌ها" s={50} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S19 «ولی حالا برای داشتنِ یه تابلو فرش روی دیوارِ خونه‌ت، لازم نیست حتماً شاه باشی.» — a warm modern living
// room at golden hour: the poem tableau carpet (Khayyam, nastaliq verse) in its gilt frame above the sofa; tea
// steaming on the table, a plant, a floor lamp; a light sweeps across the silk; on «شاه» a crown drops in and is
// crossed out: no need to be a king.
const S19: React.FC = () => {
  const t = useT();
  const a = cl(19), tab = wn(216) - 0.1, king = wn(224) - 0.1;
  const end = T0;
  return (
    <Stage>
      <Defs />
      <BG id="s19bg" stops={[[0, "#3e5a50"], [1, "#2e463e"]]} />
      <Cam z={lerp(t, a, end, 1.0, 1.1)} cx={540} cy={lerp(t, a, end, 900, 680)}>
        {/* subtle wallpaper and a warm evening sunbeam from the left */}
        {Array.from({ length: 12 }, (_, r) => Array.from({ length: 8 }, (_, i) => <path key={`${r}-${i}`} transform={`translate(${-60 + i * 170 + (r % 2) * 85} ${-60 + r * 120})`} d="M 0 -26 C 18 -12 18 12 0 26 C -18 12 -18 -12 0 -26 Z" fill="#4e6e62" opacity={0.45} />))}
        {/* wall panels framing the tableau */}
        {[[40, 160, 1000, 1000]].map(([x0, y0, w0, h0], i) => <rect key={i} x={x0} y={y0} width={w0} height={h0} fill="none" stroke="#5e7e72" strokeWidth={6} />)}
        <path d="M -200 100 L 200 -100 L 1300 1240 L 600 1240 Z" fill="#fff0c8" opacity={0.12} />
        {/* the wall, wainscot, the floor */}
        <rect x={-200} y={1240} width={1480} height={800} fill="#8a5a3a" />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${-200 + i * 140} 1240 L ${-400 + i * 180} 1920`} stroke="#7a4a2e" strokeWidth={4} />)}
        <rect x={-200} y={1200} width={1480} height={40} fill="#f4ead8" />
        {/* the tableau on the wall */}
        <Glow x={540} y={620} r={420} c="#ffe0a0" o={0.35 + 0.2 * fade(t, tab, tab + 0.5)} />
        {/* brass sconces either side */}
        {[90, 990].map((x, i) => <g key={i}><Glow x={x} y={560} r={130} c="#ffd890" o={0.45} /><path d={`M ${x} 640 V 600`} stroke="#c9a040" strokeWidth={8} /><path d={`M ${x - 40} 600 L ${x - 26} 530 H ${x + 26} L ${x + 40} 600 Z`} fill="#f4e6c0" stroke={INK} strokeWidth={3} /><path d={`M ${x - 40} 600 L ${x - 26} 530 H ${x + 26} L ${x + 40} 600 Z`} fill="#ffe8a0" opacity={0.5} /></g>)}
        <g transform="translate(180 300)"><PoemTableau w={720} id="s19p" t={t} /></g>
        {t > tab && <g><defs><clipPath id="s19sw"><rect x={180} y={300} width={720} height={638} /></clipPath></defs><rect clipPath="url(#s19sw)" x={lin(t, tab, tab + 1.2, -100, 1000)} y={300} width={90} height={800} fill="#fff" opacity={0.22} transform="skewX(-16)" /></g>}
        <g transform="translate(1000 1440)"><rect x={-70} y={-170} width={140} height={170} fill="#5a3a22" stroke={INK} strokeWidth={4} /><path d="M -30 -170 C -50 -220 -30 -260 0 -262 C 30 -260 50 -220 30 -170 Z" fill="#2a6a8a" stroke={INK} strokeWidth={4} />{[-20, 0, 18].map((x, i) => <path key={i} d={`M ${x / 2} -260 Q ${x} -300 ${x * 1.6} -330`} stroke="#3a7a3a" strokeWidth={5} fill="none" />)}{[-32, 0, 29].map((x, i) => <circle key={i} cx={x} cy={-334 + Math.abs(x) * 0.2} r={13} fill={["#e8a0a8", "#f4e08a", "#e06a5a"][i]} stroke={INK} strokeWidth={2} />)}</g>
        <Sofa x={460} y={1440} s={1.1} />
        <Plant x={-10} y={1440} s={1.2} t={t} />
        {/* coffee table and tea */}
        <rect x={290} y={1470} width={380} height={30} rx={10} fill="#5a3a22" stroke={INK} strokeWidth={4} />
        <g transform="translate(440 1470)"><path d="M -22 0 L -18 -36 H 18 L 22 0 Z" fill="#f4f0e8" stroke={INK} strokeWidth={3} /><rect x={-16} y={-30} width={32} height={20} fill="#b0402a" opacity={0.8} />{[0, 1].map((i) => <path key={i} d={`M ${-6 + i * 12} -44 q ${Math.sin(t * 3 + i) * 8} -20 0 -40`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.6} />)}</g>
        <g transform="translate(540 1470)"><ellipse cx={0} cy={-8} rx={40} ry={12} fill="#c9a040" stroke={INK} strokeWidth={3} />{[-16, 0, 16].map((x) => <circle key={x} cx={x} cy={-16} r={8} fill={x ? "#c4486a" : "#e8b04a"} />)}</g>
      </Cam>
      <g transform={`translate(540 ${lerp(t, king, king + 0.35, 1090, 1190)}) scale(${pop(t, king, 0.4) * 0.75})`}>
        <Crown x={0} y={0} />
        <path d="M -130 -110 L 130 110 M 130 -110 L -130 110" stroke="#c4161c" strokeWidth={26} strokeLinecap="round" opacity={fade(t, king + 0.3, king + 0.5)} />
      </g>
      <Label x={540} y={1360} k={pop(t, king + 0.25)} text="لازم نیست شاه باشی!" bg="#7a1c22" fg="#fff" s={52} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── the embassy insert (13 Aban 1358): two lines spoken after «ایران رو ترک کرد.» ─────────────────────────────────
const ew = (i: number) => EMB[i][0];
const midCut = (e: number, s: number) => Math.max(e + 0.04, s - 0.03);
const EA = midCut(WORDS[184][1], EMB[0][0]);
const EB = midCut(EMB[EMB_SPLIT - 1][1], EMB[EMB_SPLIT][0]);

// SE1 «چند ماه بعد، ۱۳ آبانِ ۱۳۵۸، دانشجوها ریختن توی سفارتِ آمریکا در تهران؛ و ۵۲ نفر آمریکایی رو، ۴۴۴ روز،
// گروگان نگه داشتن.» — Taleghani Avenue on an autumn morning, the Alborz behind: the long red-brick wall, the seal,
// the iron gate between its piers, the Chancery and the flag inside. The students gather and chant; on «دانشجوها» the
// first ones climb the gate and drop over; on «ریختن» the gate swings open and the crowd pours in. Cut on «و ۵۲»:
// inside, in front of the Chancery, the blindfolded hostages are led across the yard, hands tied, one student each;
// the counter shows ۵۲, then runs the days 1→444; «آزادی: ۳۰ دیِ ۱۳۵۹».
const SE1: React.FC = () => {
  const t = useT();
  const cut = (EMB[12][1] + EMB[13][0]) / 2;
  if (t < cut) {
    const open = lerp(t, ew(7) - 0.15, ew(7) + 0.7, 0, 1);
    const pour = lerp(t, ew(7) + 0.2, cut + 0.4, 0, 1);
    const crowd = Array.from({ length: 14 }, (_, i) => {
      const row = i % 2, side = i % 4 < 2 ? -1 : 1;
      const x0 = 540 + side * (120 + (i >> 1) * 70) + (row ? 35 : 0);
      const arrive = lerp(t, EA - 0.4 + (i % 5) * 0.12, EA + 1.4 + (i % 5) * 0.12, 1, 0);
      const k = Math.max(0, pour * 1.6 - (Math.abs(x0 - 540) / 600));
      const x = x0 + side * arrive * 420 + (540 - x0) * Math.min(1, k);
      const y = 1330 + row * 100 - Math.min(1, k) * (row ? 230 : 140);
      const h = (row ? 430 : 380) * (1 - Math.min(1, k) * 0.35);
      return { i, x, y, h, o: 1 - lin(k, 0.85, 1, 0, 1), walk: arrive > 0.02 || (k > 0 && k < 1), row };
    }).filter((c) => c.o > 0).sort((p, q) => p.y - q.y);
    const climbers = [
      { x: 488, t0: ew(5) - 0.3, seed: 1 }, { x: 592, t0: ew(6) - 0.4, seed: 3 }, { x: 330, t0: ew(6) - 0.1, seed: 4 }, { x: 750, t0: ew(6) + 0.25, seed: 2 },
    ];
    return (
      <Stage>
        <Defs />
        <BG id="se1sky" stops={[[0, "#8fa6c2"], [0.6, "#d8d4c8"], [1, "#e8e0d0"]]} />
        <Cam z={lin(t, EA, cut, 1.0, 1.08)} cx={540} cy={1050}>
          <Alborz y={820} />
          {[-60, 160, 960, 1140].map((x, i) => <PlaneTree key={i} x={x} y={1000} s={0.9} c={i % 2 ? "#c89a3a" : "#d4aa48"} />)}
          <Chancery x={60} y={1000} w={960} />
          <path d="M 905 1000 V 420" stroke="#d8d8d0" strokeWidth={10} /><circle cx={905} cy={414} r={10} fill="#d8b040" />
          <g transform="translate(910 428)"><UsFlag w={210} t={t} /></g>
          {/* those already inside, small, running for the Chancery (seen through the open gate) */}
          {pour > 0.05 && Array.from({ length: 6 }, (_, i) => {
            const k = lin(t, ew(8) + i * 0.3, ew(8) + i * 0.3 + 2.2, 0, 1);
            return k > 0 && k < 1 ? <At key={i} x={480 + (i % 3) * 40 + k * (i % 2 ? 140 : -140)} y={1170 - k * 150 - Math.abs(Math.sin(t * 9 + i)) * 6} h={260 - k * 90}><Revo seed={i + 2} wave={i % 2} /></At> : null;
          })}
          <EmbassyGate y={1180} gate={open} part="back" />
          <EmbassyGate y={1180} gate={open} />
          {climbers.map((c, i) => {
            const up = lerp(t, c.t0, c.t0 + 1.3, 0, 1), over = lerp(t, c.t0 + 1.3, c.t0 + 1.8, 0, 1);
            if (up <= 0 || over >= 1) return null;
            return <g key={i} opacity={1 - over}><At x={c.x + Math.sin(t * 10 + i) * 3} y={1200 - up * 300 - over * 60} h={360}><Revo seed={c.seed} climb={over < 0.5} wave={1} /></At></g>;
          })}
          <rect x={-200} y={1180} width={1480} height={60} fill="#b8b0a0" stroke={INK} strokeWidth={4} />
          <rect x={-200} y={1240} width={1480} height={800} fill="#5a5a5e" />
          <path d="M -200 1600 H 1280" stroke="#e8e4d8" strokeWidth={10} strokeDasharray="70 50" />
          {crowd.map((c) => (
            <g key={c.i} opacity={c.o}>
              <At x={c.x} y={c.y - (c.walk ? Math.abs(Math.sin(t * 9 + c.i)) * 9 : 0)} h={c.h} rot={c.walk ? Math.sin(t * 9 + c.i) * 2 : 0}>
                <Revo seed={c.i} wave={c.walk ? 0.2 : 0.5 + 0.5 * Math.max(0, Math.sin(t * 6 + c.i))} talk={c.walk ? 0 : talkAt(t + c.i) * 0.8} blink={blinkAt(t, c.i)} look={(540 - c.x) / 900} />
              </At>
            </g>
          ))}
        </Cam>
        <DateTag x={540} y={330} k={pop(t, ew(3) - 0.1)} text="۱۳ آبانِ ۱۳۵۸" />
        <Label x={540} y={470} k={pop(t, ew(9) - 0.1)} text="سفارتِ آمریکا، تهران" s={46} />
        <Vignette o={0.45} />
      </Stage>
    );
  }
  const days = lin(t, ew(18) - 0.05, ew(19), 1, 444);
  return (
    <Stage>
      <Defs />
      <BG id="se1sky2" stops={[[0, "#9aaec6"], [1, "#e4ddd0"]]} />
      <Cam z={lin(t, cut, EB, 1.04, 1.0)} cx={540} cy={1100}>
        <PlaneTree x={-40} y={1150} s={1.1} /><PlaneTree x={1120} y={1150} s={1.1} c="#c89a3a" />
        <Chancery x={-60} y={1150} w={1200} banner />
        <rect x={-200} y={1150} width={1480} height={900} fill="#c8bca8" />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${-200 + i * 130} 1150 L ${-400 + i * 170} 2000`} stroke="#000" strokeWidth={2} opacity={0.1} />)}
        {[1230, 1330].map((y) => <path key={y} d={`M -200 ${y} H 1280`} stroke="#000" strokeWidth={2} opacity={0.1} />)}
        {Array.from({ length: 4 }, (_, i) => {
          const x = -180 + i * 330 + (t - cut) * 85, bob = (s: number) => Math.abs(Math.sin(t * 7 + s)) * 7;
          return (
            <g key={i}>
              <At x={x - 120} y={1405 - bob(i + 1.5)} h={470} rot={Math.sin(t * 7 + i + 1.5) * 1.5}><Revo seed={i + 1} look={0.6} blink={blinkAt(t, i)} /></At>
              <At x={x} y={1440 - bob(i)} h={450} rot={Math.sin(t * 7 + i) * 1.5}><Hostage seed={i} /></At>
            </g>
          );
        })}
      </Cam>
      <Counter x={540} y={420} k={pop(t, ew(14) - 0.05)} value={t < ew(18) - 0.05 ? "۵۲" : fa(Math.round(days))} label={t < ew(18) - 0.05 ? "گروگانِ آمریکایی" : "روز"} />
      <Label x={540} y={720} k={pop(t, ew(21) - 0.05)} text="آزادی: ۳۰ دیِ ۱۳۵۹" bg="#1f6a3a" fg="#fff" s={42} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// SE2 «همون کارتری که کنارِ شاه اشک ریخته بود، سرِ همین گروگان‌ها، انتخاباتِ بعدی رو باخت.» — the tear-gas front
// page again, a circle on Carter with his handkerchief; cut on «سرِ»: election night, 13 Aban 1359 — a year to the
// day after the takeover: Carter at the lectern conceding, flashes going off; behind him the board runs Reagan 489,
// Carter 49, and «باخت» is stamped on his bar.
const SE2: React.FC = () => {
  const t = useT();
  const b = cl(16), cut = (EMB[EMB_SPLIT + 7][1] + EMB[EMB_SPLIT + 8][0]) / 2;
  if (t < cut) {
    const k = lerp(t, EB, EB + 0.5, 0, 1);
    return (
      <Stage>
        <Defs />
        <BG id="se2bg" stops={[[0, "#2a2420"], [1, "#4a3a2e"]]} />
        <Cam z={lin(t, EB, cut, 1.0, 1.06)} cx={600} cy={900}>
          <FrontPage x={540} y={900} s={1.1 * (0.5 + 0.5 * k)} rot={(1 - k) * -30} mast="THE DAILY TRIBUNE" head="SHAH'S VISIT IN TEARS" sub="Washington, Nov. 15, 1977"
            photo={<g><rect width={540} height={330} fill="#bdb8ae" /><Crop x={0} y={0} w={180} h={330} vy={60} vh={600}><Farah coat="#d8c8a8" tears /></Crop><Crop x={180} y={0} w={180} h={330} vy={60} vh={600}><Shah variant="suit" mood="stern" tears /></Crop><Crop x={360} y={0} w={180} h={330} vy={60} vh={600}><Carter mood="neutral" tears hanky /></Crop><rect width={540} height={330} fill="#7a6a50" opacity={0.25} /></g>} />
          {t > ew(EMB_SPLIT + 1) - 0.1 && <circle cx={540 + 180 * 1.1} cy={900 + 5} r={130} fill="none" stroke="#ffcc33" strokeWidth={10} strokeDasharray={`${lin(t, ew(EMB_SPLIT + 1) - 0.1, ew(EMB_SPLIT + 1) + 0.4, 0, 820)} 900`} transform={`rotate(-90 ${540 + 198} 905)`} />}
        </Cam>
        <Label x={540} y={330} k={pop(t, ew(EMB_SPLIT + 1) - 0.05)} text="کارتر" s={52} />
        <Vignette o={0.5} />
      </Stage>
    );
  }
  const k = lerp(t, cut + 0.15, ew(EMB.length - 1), 0, 1);
  const flash = (i: number) => ((t * 2.3 + rnd(i) * 7) % 1.6 < 0.07 ? 1 : 0);
  return (
    <Stage>
      <Defs />
      <BG id="se2bg2" stops={[[0, "#0e1428"], [1, "#22283e"]]} />
      <Cam z={lin(t, cut, b, 1.0, 1.04)} cx={540} cy={1000}>
        <ResultsBoard x={540} y={650} k={k} />
        <g transform="translate(-20 820)"><path d="M 120 0 V 560" stroke="#8a8680" strokeWidth={8} /><g transform="translate(124 6)"><UsFlag w={230} t={t} /></g></g>
        <g transform="translate(700 820)"><path d="M 300 0 V 560" stroke="#8a8680" strokeWidth={8} /><g transform="translate(66 6)"><UsFlag w={230} t={t + 1} /></g></g>
        <rect x={-200} y={1380} width={1480} height={700} fill="#2a1e1a" />
        <At x={540} y={1440} h={720}><Carter mood="neutral" blink={blinkAt(t, 4)} look={0.2} talk={t > cut + 0.3 ? talkAt(t) * 0.45 : 0} /></At>
        <Lectern x={540} y={1450} s={0.74} />
        {Array.from({ length: 5 }, (_, i) => flash(i) ? <circle key={i} cx={80 + i * 230} cy={1380 + (i % 2) * 40} r={70} fill="#fff" opacity={0.85} filter="url(#v27soft)" /> : null)}
      </Cam>
      <DateTag x={540} y={330} k={pop(t, cut + 0.05)} text="۱۳ آبانِ ۱۳۵۹" />
      <Stamp x={790} y={740} k={pop(t, ew(EMB.length - 1) - 0.05)} text="باخت" s={70} rot={-12} />
      <Vignette o={0.45} />
    </Stage>
  );
};

const SCENE_LIST: React.FC[] = [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19];
const SCENES: [number, number, React.FC][] = SCENE_LIST.flatMap((C, k): [number, number, React.FC][] => {
  const end = k + 1 < SCENE_LIST.length ? cl(k + 1) : T0;
  // the embassy lines sit between the «ترک کرد» scene (S15) and S16
  return k === 15 ? [[cl(15), EA, C], [EA, EB, SE1], [EB, end, SE2]] : [[cl(k), end, C]];
});

// ── captions (house look): 1–3 words, the longest in gold; spoken numbers shown as digits ───────────────────────────
type Chunk = { a: number; b: number; words: string[]; key: number };
const MERGE: [number, number, string][] = [[12, 18, "۱۳۵۵،"], [21, 21, "۲۰۰"], [66, 68, "۲۴"], [70, 76, "۱۳۵۶،"], [58, 58, "۲"]];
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
const CHUNKS = mkChunks(merge(WORDS.slice(0, NAR_END).map((w, i) => [w[0], w[1], i === 37 ? "فرش" : w[2]] as [number, number, string])).filter((w) => w[0] >= WORDS[LINES[1]][0] - 0.01).concat(EMB).sort((p, q) => p[0] - q[0]));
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

export const V27: React.FC<{ withAudio: boolean }> = ({ withAudio }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => <Sequence key={i} from={fr(a)} durationInFrames={Math.max(1, fr(b) - fr(a))}><SceneStart.Provider value={fr(a) / FPS}><C /></SceneStart.Provider></Sequence>)}
    <Captions />
    {withAudio && <Audio src={staticFile("vo-carpet/narration-emb.mp3")} />}
  </AbsoluteFill>
);
export const _v27 = { PresSeal, NAR_END, Walker, Supporter };
