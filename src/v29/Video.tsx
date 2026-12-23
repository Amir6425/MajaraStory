import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { Agent, Capone, Clarence, Guard, handRig, Inmate, JohnA, Morris, rp } from "../characters/AlcatrazCast";
import { At, Cam, Counter, Crop, Flash, Shadow, Stage, Stamp, Txt, Vignette, XMark } from "../v17/Video";
import { Clouds, PhotoFrame } from "../v16/Video";
import { Accordion, AlcatrazIsland, Bay, Broadway, Cell, DummyHead, Envelope, GoldenGate, Gull, Launch, Letter2013, Paddle, Plane, Raincoat, RaincoatRaft, RoofVent, SearchBoat, SFSkyline, Siren, Spoon, Thermo, VacDrill, WantedPoster } from "./props";
import { AUDIO_LEN, LINES, NAR_END, WORDS } from "./words";

// Video 29 — «فرار از آلکاتراز» (June 1962). Not an Iranian subject: Gregorian years. Instagram cut (the ready follow
// end card and the MajaraStory watermark are added after the render). Narration: Peyman, one take plus five approved
// re-takes, house rhythm (tools/narration/build-alc.py), the sacrificial last line cut. One scene per narrated line,
// cut on the word (WORDS[i][0] = start of word i, LINES[k] = first word of line k). Caption band y 1490–1670 kept clear
// of key action; photos and posters always show the whole head and shoulders (Crop / PhotoFrame), no character zoom-ins.

const W = 1080, H = 1920, FPS = 30;
const INK = "#1d1512";
const TAIL = 0.5;
export const V29_FRAMES = Math.round((AUDIO_LEN + TAIL) * FPS);
const fr = (t: number) => Math.min(V29_FRAMES, Math.round(t * FPS));
const wn = (i: number) => WORDS[i][0];
const cutN = (n: number) => (n === 0 ? 0 : Math.max(WORDS[n - 1][1] + 0.04, WORDS[n][0] - 0.03));
const cl = (k: number) => cutN(LINES[k]);
const T0 = V29_FRAMES / FPS;
const SceneStart = React.createContext(0);
const useT = () => React.useContext(SceneStart) + useCurrentFrame() / FPS;
const ease = Easing.bezier(0.45, 0, 0.25, 1);
const lin = (t: number, a: number, b: number, v0: number, v1: number) => interpolate(t, [a, Math.max(b, a + 0.01)], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
const lerp = (t: number, a: number, b: number, v0: number, v1: number) => interpolate(t, [a, Math.max(b, a + 0.01)], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
const pop = (t: number, a: number, d = 0.35) => interpolate(t, [a, a + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.back(1.8)) });
const blinkAt = (t: number, seed = 0) => { const k = (t * 30 + seed * 37) % 110; return k < 5 ? 1 - Math.abs(k - 2.5) / 2.5 : 0; };
const talkAt = (t: number) => ((Math.sin(t * 19) + 1) / 2) * (0.6 + 0.4 * Math.sin(t * 7.3));
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const noHarakat = (s: string) => s.replace(/[ً-ْ]/g, "");
// a walk from x0 to x1 between t0 and t1: position, leg phase (undefined when standing) and the bob
const walk = (t: number, t0: number, t1: number, x0: number, x1: number, rate = 8) => {
  const moving = t > t0 && t < t1;
  return { x: x0 + (x1 - x0) * lin(t, t0, t1, 0, 1), step: moving ? (t - t0) * rate : undefined, bob: moving ? Math.abs(Math.sin((t - t0) * rate)) : 0 };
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
    <rect x={-text.length * 15 - 40} y={28} width={text.length * 30 + 80} height={10} fill="#c4161c" />
    <Txt x={0} y={10} s={50} fill="#ffcc33">{text}</Txt>
  </g>
) : null;
// an info card: a small heading and a line of detail (the extra facts on screen)
const Info: React.FC<{ x: number; y: number; k: number; head: string; body: string; w?: number }> = ({ x, y, k, head, body, w = 840 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k})`} opacity={Math.min(1, k * 1.5)}>
    <rect x={-w / 2} y={-70} width={w} height={150} rx={22} fill="#111" opacity={0.9} stroke="#2a7ac8" strokeWidth={5} />
    <rect x={w / 2 - 22} y={-70} width={22} height={150} rx={6} fill="#2a7ac8" />
    <Txt x={0} y={-14} s={40} fill="#ffcc33">{head}</Txt>
    <Txt x={0} y={46} s={31} fill="#fff">{body}</Txt>
  </g>
) : null;
const Defs: React.FC = () => (
  <defs>
    <filter id="v29blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="30" /></filter>
    <filter id="v29soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" /></filter>
    <filter id="v29glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40" /></filter>
  </defs>
);
const Glow: React.FC<{ x: number; y: number; r: number; c: string; o?: number }> = ({ x, y, r, c, o = 0.5 }) => <circle cx={x} cy={y} r={r} fill={c} opacity={o} filter="url(#v29glow)" />;
const Stars: React.FC<{ n?: number; h?: number; t?: number }> = ({ n = 70, h = 900, t = 0 }) => <g>{Array.from({ length: n }, (_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 50) * h} r={1.2 + rnd(i + 9) * 2.4} fill="#fff" opacity={0.35 + 0.5 * Math.abs(Math.sin(t * 1.5 + i))} />)}</g>;
const Fog: React.FC<{ t: number; y: number; o: number; c?: string }> = ({ t, y, o, c = "#9aa8b8" }) => o > 0 ? (
  <g opacity={o} filter="url(#v29blur)">{Array.from({ length: 7 }, (_, i) => <ellipse key={i} cx={((i * 260 + t * (30 + i * 6)) % 1700) - 300} cy={y + (i % 3) * 70} rx={360} ry={90} fill={c} />)}</g>
) : null;
const Dust: React.FC<{ t: number; x: number; y: number; w: number; h: number; o?: number; c?: string }> = ({ t, x, y, w, h, o = 0.6, c = "#fff6d8" }) => (
  <g>{Array.from({ length: 36 }, (_, i) => <circle key={i} cx={x + rnd(i) * w + Math.sin(t * 0.8 + i) * 12} cy={y + ((rnd(i + 3) * h + t * 14) % h)} r={1.5 + rnd(i + 6) * 2.5} fill={c} opacity={o * (0.4 + 0.6 * Math.abs(Math.sin(t + i)))} />)}</g>
);
const Moon: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 50 }) => <g><circle cx={x} cy={y} r={r * 3} fill="#dfe8ff" opacity={0.07} /><circle cx={x} cy={y} r={r * 1.6} fill="#dfe8ff" opacity={0.1} /><circle cx={x} cy={y} r={r} fill="#f2f0e4" /><circle cx={x - r * 0.3} cy={y - r * 0.2} r={r * 0.18} fill="#dcd8c8" /><circle cx={x + r * 0.25} cy={y + r * 0.3} r={r * 0.12} fill="#dcd8c8" /></g>;
// a kneeling figure: the rig cut at the thighs, folded knees on the floor
const Kneel: React.FC<{ id: string; x: number; y: number; h: number; children: React.ReactElement<{ height?: number }> }> = ({ id, x, y, h, children }) => {
  const cut = y + ((700 - 772) * h) / 800;
  return (
    <g>
      <defs><clipPath id={id}><rect x={x - h} y={y - h * 1.3} width={h * 2} height={cut - (y - h * 1.3)} /></clipPath></defs>
      {[-1, 1].map((d) => <ellipse key={d} cx={x + d * h * 0.07} cy={cut + h * 0.02} rx={h * 0.085} ry={h * 0.05} fill="#2a3a5a" stroke={INK} strokeWidth={4} />)}<ellipse cx={x} cy={cut + h * 0.075} rx={h * 0.2} ry={h * 0.02} fill="#000" opacity={0.3} />
      <g clipPath={`url(#${id})`}><At x={x} y={y} h={h}>{children}</At></g>
    </g>
  );
};
// a mugshot backdrop (height lines) for photos
const Mug: React.FC<{ w: number; h: number; num: string; children: React.ReactElement<{ height?: number }> }> = ({ w, h, num, children }) => (
  <g>
    <rect width={w} height={h} fill="#c8ccd0" />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M 0 ${i * (h / 8)} H ${w}`} stroke="#9aa0a8" strokeWidth={2} />)}
    <Crop x={0} y={0} w={w} h={h} vy={86} vh={470}>{children}</Crop>
    <rect x={w * 0.18} y={h * 0.83} width={w * 0.64} height={h * 0.13} fill="#1a1a1a" />
    <text x={w / 2} y={h * 0.92} textAnchor="middle" fontFamily="'Courier New', monospace" fontWeight={700} fontSize={h * 0.075} fill="#f4f0e4">{num}</text>
  </g>
);
// cell bars in front of a cell (drawn separately so a character can sit between the cot and the bars)
const Bars: React.FC<{ o?: number; door?: number }> = ({ o = 1, door = 0 }) => (
  <g opacity={o}>
    <rect x={-200} y={-200} width={1480} height={60} fill="#4a4e54" />
    {Array.from({ length: 16 }, (_, i) => <rect key={i} x={-100 + i * 84 + (i >= 6 && i <= 10 ? door * 420 : 0)} y={-160} width={14} height={1700} fill="#3a3e44" stroke={INK} strokeWidth={2} />)}
    {[200, 900].map((by) => <rect key={by} x={-200} y={by} width={1480} height={22} fill="#3a3e44" stroke={INK} strokeWidth={2} />)}
  </g>
);

// ── hook title: the sentence, word by word at the top ─────────────────────────────────────────────────────────────
const HookTitle: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const gold = new Set([3, 9, 10, 11]);
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 190 }}>
      <div style={{ direction: "rtl", fontFamily: FONT_NUM, fontSize: 84, lineHeight: 1.18, textAlign: "center", WebkitTextStroke: "11px #000", paintOrder: "stroke fill", textShadow: "0 6px 0 rgba(0,0,0,0.35)" }}>
        {[[0, 1, 2, 3], [4, 5, 6, 7], [8, 9, 10, 11]].map((ln, li) => (
          <div key={li}>
            {ln.map((i) => {
              const k = Math.min(1, Math.max(0, (t - wn(i) + 0.06) / 0.14));
              const w = i === 0 ? "۳" : noHarakat(WORDS[i][2]);
              return <span key={i} style={{ color: gold.has(i) ? "#ffcc33" : "#fff", opacity: k, display: "inline-block", transform: `scale(${0.85 + 0.15 * k})` }}>{w}{"\u00a0"}</span>;
            })}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ── S0 «سه نفر از امن‌ترین زندان دنیا فرار کردن؛ و هیچ‌وقت پیدا نشدن.» — night on the bay: the Rock with its lit
// cellhouse and the lighthouse beam sweeping; under the moon's path three dark figures paddle a raincoat raft away from
// the island; on «هیچ‌وقت» the fog rolls in and swallows them.
const RaftCrew: React.FC<{ t: number; dark?: number; paddle?: boolean }> = ({ t, dark = 1, paddle = true }) => (
  <g>
    {[0, 1, 2].map((i) => {
      const rig = [<Morris key={0} sit hold />, <JohnA key={1} sit hold />, <Clarence key={2} sit hold />][i];
      const bob = Math.sin(t * 3 + i) * 3;
      return <g key={i}>{dark > 0.5 ? <Shadow o={0.92}><At x={-150 + i * 150} y={-6 + bob} h={250}>{rig}</At></Shadow> : <At x={-150 + i * 150} y={-6 + bob} h={250}>{rig}</At>}</g>;
    })}
    <RaincoatRaft x={0} y={0} s={0.52} />
    {paddle && [-1, 1].map((d) => <Paddle key={d} x={d * 200} y={-30} s={0.42} rot={d * (-35 + Math.sin(t * 3.4) * 28)} />)}
  </g>
);
const S0: React.FC = () => {
  const t = useT();
  const b = cl(1), gone = wn(9) - 0.08;
  const fog = lin(t, gone, b, 0, 1);
  return (
    <AbsoluteFill>
      <Stage>
        <Defs />
        <BG id="s0sky" stops={[[0, "#03050c"], [0.5, "#121c34"], [1, "#0a1222"]]} />
        <Stars t={t} />
        <Moon x={640} y={560} r={48} />
        <Cam z={lin(t, 0, b, 1.0, 1.1)} cx={540} cy={1150}>
          <SFSkyline x={900} y={960} s={0.6} lit={1} />
          <Bay t={t} y={960} night={1} />
          {/* the moon's path on the water */}
          {Array.from({ length: 16 }, (_, i) => <rect key={i} x={640 - 30 - i * 6 + Math.sin(t * 2 + i) * 14} y={980 + i * 34} width={60 + i * 12} height={6} rx={3} fill="#dfe8ff" opacity={0.35 - i * 0.015} />)}
          <AlcatrazIsland x={420} y={1150} s={0.7} night={1} beam={0.3 + t * 0.45} />
          <g transform={`translate(${lin(t, 0, b, 760, 470)} ${1400 + Math.sin(t * 2) * 6}) scale(0.9)`} opacity={1 - fog * 0.95}>
            <RaftCrew t={t} />
          </g>
        </Cam>
        <Fog t={t} y={1250} o={0.3 + fog * 0.7} />
        <Fog t={t + 3} y={1420} o={fog} c="#b8c4d0" />
        <Vignette o={0.6} />
      </Stage>
      <HookTitle />
    </AbsoluteFill>
  );
};

// ── S1 «آلکاتراز، یه جزیره‌ی سنگی وسط خلیج سانفرانسیسکو بود.» — a bright day: the camera pulls back from the Rock to
// the whole bay: the Golden Gate on the left, the city on the right, the prison launch crossing, gulls.
const S1: React.FC = () => {
  const t = useT();
  const a = cl(1), b = cl(2);
  return (
    <Stage>
      <Defs />
      <BG id="s1sky" stops={[[0, "#6aa4d4"], [0.5, "#cfe0ea"], [1, "#e8e4dc"]]} />
      <Clouds t={t} y={330} o={0.7} speed={12} />
      <Cam z={lerp(t, a, b, 1.22, 1.0)} cx={540} cy={1060}>
        <GoldenGate x={150} y={960} s={0.5} fog={0.25} />
        <SFSkyline x={900} y={960} s={0.75} />
        <Bay t={t} y={960} />
        <AlcatrazIsland x={540} y={1240} s={0.9} />
        <Launch x={lin(t, a, b, 60, 330)} y={1390} s={0.42} t={t} />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${lin(t, a, b, 60, 330) - 140 - i * 26} ${1404 + (i % 2) * 6} h -20`} stroke="#fff" strokeWidth={4} opacity={0.6 - i * 0.04} />)}
      </Cam>
      {[0, 1, 2, 3].map((i) => <Gull key={i} x={(200 + i * 210 + t * (60 + i * 10)) % 1200 - 60} y={620 + i * 50 + Math.sin(t + i) * 20} t={t} s={0.9 + (i % 2) * 0.4} seed={i} />)}
      <Label x={540} y={700} k={pop(t, wn(12) - 0.05)} text="آلکاتراز" s={54} />
      <Label x={860} y={830} k={pop(t, wn(18) - 0.05)} text="سانفرانسیسکو" s={36} bg="#1d2b4a" fg="#fff" />
      <Info x={540} y={330} k={pop(t, a + 0.25)} head="۲ کیلومتر تا ساحلِ شهر" body="یه صخره‌ی ۹ هکتاری وسطِ آب" />
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S2 «آب اطرافش یخ بود، و جریانش اون‌قدر تند که هیچ‌کس جرئت نمی‌کرد ازش شنا کنه.» — a split view at the waterline:
// the Rock above, the cold green-blue water below; the thermometer sinks to 10 °C and frost creeps in; on «جریانش» the
// current streaks speed up and drag the bubbles away; a no-swimming sign drops in.
const S2: React.FC = () => {
  const t = useT();
  const a = cl(2), b = cl(3), WL = 820;
  const cold = lin(t, wn(22) - 0.1, wn(22) + 0.5, 0, 1), fast = lin(t, wn(25) - 0.1, wn(27) + 0.2, 0, 1);
  const sp = 120 + 900 * fast;
  return (
    <Stage>
      <Defs />
      <BG id="s2sky" stops={[[0, "#8aa4b8"], [0.42, "#d8dde0"], [1, "#d8dde0"]]} />
      <Cam z={lin(t, a, b, 1.0, 1.06)} cx={540} cy={WL}>
        <GoldenGate x={80} y={WL} s={0.32} fog={0.5} />
        <AlcatrazIsland x={560} y={WL} s={0.5} />
        <defs><linearGradient id="s2w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a7a8a" /><stop offset="1" stopColor="#06141e" /></linearGradient></defs>
        <rect x={-300} y={WL} width={1700} height={1400} fill="url(#s2w)" />
        <path d={`M -300 ${WL} ${Array.from({ length: 30 }, (_, i) => `Q ${-300 + i * 60 + 30} ${WL - 14 * Math.sin(t * 3 + i)} ${-240 + i * 60} ${WL}`).join(" ")}`} fill="none" stroke="#e8f4f8" strokeWidth={5} />
        {/* light shafts */}
        {[0, 1, 2].map((i) => <path key={i} d={`M ${200 + i * 300} ${WL} L ${100 + i * 300} 1700 L ${220 + i * 300} 1700 L ${260 + i * 300} ${WL} Z`} fill="#bfe8f0" opacity={0.06} />)}
        {/* current streaks and arrows */}
        {Array.from({ length: 46 }, (_, i) => {
          const x = ((rnd(i) * 1600 + (t - a) * sp * (0.6 + rnd(i + 3) * 0.6)) % 1700) - 300, y = WL + 60 + rnd(i + 7) * 900;
          return <path key={i} d={`M ${x} ${y} h ${50 + fast * 110}`} stroke="#bfe8f0" strokeWidth={3 + (i % 3)} strokeLinecap="round" opacity={0.25 + 0.3 * fast} />;
        })}
        {fast > 0 && [0, 1, 2].map((i) => { const x = ((t - a) * sp * 0.8 + i * 420) % 1400 - 200; return <path key={i} d={`M ${x} ${1180 + i * 120} h 120 l -26 -22 M ${x + 120} ${1180 + i * 120} l -26 22`} stroke="#ffcc33" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.8 * fast} />; })}
        {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={((rnd(i) * 1100 + (t - a) * sp * 0.5) % 1300) - 100} cy={1650 - (((t - a) * 120 + rnd(i + 2) * 800) % 800)} r={4 + rnd(i) * 8} fill="none" stroke="#dff4f8" strokeWidth={2} opacity={0.6} />)}
        {/* kelp swept by the current */}
        {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${80 + i * 150} 1700 q ${20 + fast * 60} -80 ${10 + fast * 110} -160 q ${-10 + fast * 40} -60 ${fast * 120} -120`} stroke="#2a5a3a" strokeWidth={14} fill="none" strokeLinecap="round" />)}
      </Cam>
      <Thermo x={150} y={1380} v={lerp(t, a, wn(22) + 0.4, 24, 10)} s={0.9} />
      <Txt x={150} y={1480} s={44} fill="#fff" stroke="#000" sw={8}>{`${Math.round(lerp(t, a, wn(22) + 0.4, 24, 10)).toLocaleString("fa-IR")}°`}</Txt>
      <rect x={0} y={0} width={W} height={H} fill="#cfe8ff" opacity={0.16 * cold} />
      {cold > 0 && Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${i < 5 ? 0 : W} ${200 + i * 160} l ${(i < 5 ? 1 : -1) * 60 * cold} 20 l ${(i < 5 ? -1 : 1) * 20} 30 l ${(i < 5 ? 1 : -1) * 50 * cold} 16`} stroke="#eaf6ff" strokeWidth={4} fill="none" opacity={0.7 * cold} />)}
      <Label x={640} y={1060} k={pop(t, wn(25) - 0.05)} text="جریانِ تند" s={46} bg="#0a1a2a" />
      {t > wn(29) - 0.1 && (
        <g transform={`translate(840 560) scale(${pop(t, wn(29) - 0.1)}) rotate(${Math.sin((t - wn(29)) * 6) * 4 * (1 - lin(t, wn(29), wn(29) + 1, 0, 1))})`}>
          <circle r={96} fill="#fff" stroke="#c4161c" strokeWidth={16} />
          <circle cx={-24} cy={-22} r={14} fill="#1a1a1a" />
          <path d="M -54 6 q 20 -18 40 -4 q 20 14 40 0 M -60 34 q 22 -14 42 0 q 22 14 44 0 q 14 -10 26 -4" stroke="#1a1a1a" strokeWidth={9} fill="none" strokeLinecap="round" />
          <path d="M -66 -66 L 66 66" stroke="#c4161c" strokeWidth={16} />
        </g>
      )}
      <Info x={540} y={320} k={pop(t, a + 0.25)} head="دمای آب: ۱۰ تا ۱۲ درجه" body="جریانِ قوی، رو به اقیانوس" />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S3 «خطرناک‌ترین زندانی‌های آمریکا رو می‌فرستادن اونجا؛ حتی آل کاپون.» — the dock under Building 64 and its sign:
// the launch moored, guards marching a chained line of inmates up the pier; on «حتی آل کاپون» Capone himself steps
// forward and his mugshot (AZ-85) is pinned beside him.
const S3: React.FC = () => {
  const t = useT();
  const a = cl(3), b = cl(4), cap = wn(41) - 0.15;
  const line = [0, 1, 2, 3, 4];
  const cw = walk(t, cap - 0.1, cap + 0.9, 1240, 700, 8);
  return (
    <Stage>
      <Defs />
      <BG id="s3sky" stops={[[0, "#8ab4d4"], [1, "#e4e0d6"]]} />
      <Cam z={lin(t, a, b, 1.0, 1.05)} cx={600} cy={1200} dx={lerp(t, cap, cap + 0.8, 0, -60)}>
        <AlcatrazIsland x={996} y={1250} s={2.4} />
        <Launch x={-40} y={1290} s={0.8} t={t} />
        {/* the pier */}
        <rect x={-300} y={1250} width={1700} height={220} fill="#7a6044" stroke={INK} strokeWidth={5} />
        {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M ${-300 + i * 80} 1250 V 1470`} stroke="#5a4430" strokeWidth={4} />)}
        <rect x={-300} y={1470} width={1700} height={400} fill="#2e5a7a" />
        {[100, 500, 900].map((px) => <rect key={px} x={px} y={1470} width={26} height={80} fill="#4a3826" />)}
        {/* the chained line walking to the gate */}
        {line.map((i) => {
          const w = walk(t, a - 0.2, b + 2, 980 + i * 150, 980 + i * 150 - 620, 8);
          const isGuard = i === 0 || i === 4;
          const rig = isGuard ? <Guard seed={i} club={i === 0} step={w.step} blink={blinkAt(t, i)} /> : <Inmate seed={i + 4} step={w.step} mood="stern" blink={blinkAt(t, i)} aL={6} aR={6} />;
          return <At key={i} x={w.x} y={1330 - w.bob * 6} h={360}>{rig}</At>;
        })}
        {[1, 2].map((i) => <path key={i} d={`M ${walk(t, a - 0.2, b + 2, 980 + i * 150, 360 + i * 150).x + 10} 1200 Q ${walk(t, a - 0.2, b + 2, 980 + i * 150, 360 + i * 150).x + 85} 1230 ${walk(t, a - 0.2, b + 2, 1130 + i * 150, 510 + i * 150).x - 10} 1200`} stroke="#a8a8a8" strokeWidth={5} fill="none" strokeDasharray="10 5" />)}
        {t > cap - 0.2 && <At x={cw.x} y={1470 - cw.bob * 8} h={560}><Capone step={cw.step} mood="stern" blink={blinkAt(t, 3)} look={-0.4} /></At>}
      </Cam>
      <PhotoFrame x={800} y={640} w={240} h={300} k={pop(t, wn(42) - 0.05)} rot={4} label="AZ-85">
        <Mug w={240} h={300} num="85"><Capone /></Mug>
      </PhotoFrame>
      <Info x={540} y={320} k={pop(t, a + 0.25)} head="سخت‌ترین زندانِ آمریکا" body="هر زندانی، سلولِ تک‌نفره" />
      <Label x={300} y={560} k={pop(t, wn(42) + 0.1)} text="آل کاپون" s={52} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S4 «توی بیست و نه سال، سی و شش نفر خواستن فرار کنن.» — night outside the cellhouse wall, a searchlight sweeping;
// the years 1934–1963 and a big «۲۹ سال»; then thirty-six mugshot heads fill a grid one by one with a counter.
const S4: React.FC = () => {
  const t = useT();
  const g0 = wn(49) - 0.1, g1 = wn(53);
  const n = Math.round(lin(t, g0, g1, 0, 36));
  return (
    <Stage>
      <Defs />
      <BG id="s4" stops={[[0, "#0a0e18"], [1, "#1a2030"]]} />
      <rect x={-100} y={760} width={1280} height={1300} fill="#2a2e36" />
      {Array.from({ length: 9 }, (_, i) => <g key={i}><rect x={40 + i * 120} y={820} width={60} height={200} fill="#14161c" stroke="#0a0a0a" strokeWidth={3} />{[0, 1, 2].map((k) => <path key={k} d={`M ${55 + i * 120 + k * 15} 820 v 200`} stroke="#3a3e46" strokeWidth={4} />)}</g>)}
      <path d={`M 980 120 L ${540 + Math.sin(t * 1.4) * 700} 1500 L ${700 + Math.sin(t * 1.4) * 700} 1500 Z`} fill="#fff6c0" opacity={0.1} />
      <circle cx={980} cy={120} r={20} fill="#fff6c0" />
      <DateTag x={540} y={330} k={pop(t, wn(44) - 0.05)} text="۱۹۳۴ تا ۱۹۶۳" />
      <Counter x={540} y={560} k={pop(t, wn(45) - 0.05)} value="۲۹" label="سال" s={1.1} />
      {Array.from({ length: 36 }, (_, i) => {
        const k = i < n ? pop(t, g0 + (i / 36) * (g1 - g0), 0.25) : 0;
        const x = 210 + (i % 6) * 132, y = 790 + Math.floor(i / 6) * 112;
        return k > 0 ? (
          <g key={i} transform={`translate(${x} ${y}) scale(${k})`}>
            <rect x={-56} y={-50} width={112} height={100} rx={10} fill="#c8ccd0" stroke={INK} strokeWidth={3} />
            <svg x={-56} y={-50} width={112} height={100} viewBox="0 0 112 100"><Crop x={0} y={0} w={112} h={100} vy={90} vh={400}><Inmate seed={i * 7 + 3} mood={i % 3 === 0 ? "stern" : "neutral"} /></Crop></svg>
          </g>
        ) : null;
      })}
      <Label x={540} y={1440} k={pop(t, wn(51))} text={`${n.toLocaleString("fa-IR")} نفر · ۱۴ بار تلاش`} s={46} bg="#c4161c" fg="#fff" />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S5 «همه‌شون یا گیر افتادن، یا تیر خوردن، یا غرق شدن.» — three panels slam in, one on each «یا»: a searchlit
// yard, hands up and cuffs; the guard tower, a rifle flash, a man falling from the wall; black water and a hand sinking.
const S5: React.FC = () => {
  const t = useT();
  const b = cl(6);
  const ts = [wn(56) + 0.1, wn(60) - 0.08, wn(63) - 0.08];
  const P: React.FC<{ i: number; children: React.ReactNode; label: string; num: string }> = ({ i, children, label, num }) => {
    const k = lerp(t, ts[i] - 0.1, ts[i] + 0.25, 0, 1);
    if (k <= 0) return null;
    const y = 250 + i * 405;
    return (
      <g transform={`translate(${(1 - k) * (i % 2 ? -1100 : 1100)} 0)`}>
        <rect x={52} y={y - 8} width={976} height={380} rx={14} fill="#000" />
        <svg x={60} y={y} width={960} height={364} viewBox="0 0 960 364">{children}</svg>
        <rect x={60} y={y} width={960} height={364} fill="none" stroke="#f4f0e4" strokeWidth={6} />
        <Label x={850} y={y + 60} k={1} text={label} s={40} bg="#111" />
        <Label x={160} y={y + 60} k={1} text={num} s={36} bg="#c4161c" fg="#fff" />
      </g>
    );
  };
  const st = (i: number) => t - ts[i];
  return (
    <Stage>
      <Defs />
      <rect width={W} height={H} fill="#121418" />
      <P i={0} label="گیر افتادن" num="۲۳ نفر">
        <rect width={960} height={364} fill="#1e2228" />
        <path d={`M 480 -40 L ${300 + Math.sin(st(0) * 2) * 40} 364 L ${660 + Math.sin(st(0) * 2) * 40} 364 Z`} fill="#fff6c0" opacity={0.18} />
        <rect y={300} width={960} height={64} fill="#3a3e44" />
        <At x={560} y={340} h={300}><Inmate seed={2} mood="scared" aL={lerp(t, ts[0], ts[0] + 0.4, 0, 165)} aR={lerp(t, ts[0], ts[0] + 0.4, 0, 165)} blink={blinkAt(t, 1)} /></At>
        <At x={360} y={340} h={320}><Guard seed={1} club mood="stern" aR={lerp(t, ts[0], ts[0] + 0.5, 0, 70)} /></At>
        <g transform={`translate(${470} ${150 + lerp(t, ts[0] + 0.3, ts[0] + 0.7, -40, 0)})`} opacity={lin(t, ts[0] + 0.3, ts[0] + 0.5, 0, 1)}><circle cx={-14} r={14} fill="none" stroke="#c8c8c8" strokeWidth={6} /><circle cx={18} r={14} fill="none" stroke="#c8c8c8" strokeWidth={6} /></g>
      </P>
      <P i={1} label="تیر خوردن" num="۶ نفر">
        <rect width={960} height={364} fill="#2a2a34" />
        <rect y={250} width={960} height={114} fill="#4a4a50" />
        <path d="M 120 364 L 140 80 H 220 L 240 364 Z" fill="#5a5048" stroke={INK} strokeWidth={4} />
        <rect x={100} y={40} width={160} height={60} fill="#3a3e44" stroke={INK} strokeWidth={4} />
        <path d="M 230 70 L 330 80" stroke="#1a1a1a" strokeWidth={10} />
        {st(1) > 0.35 && st(1) < 0.5 && <g><circle cx={340} cy={80} r={26} fill="#ffcc33" /><circle cx={340} cy={80} r={12} fill="#fff" /></g>}
        <g transform={`translate(${720} ${250 + lin(t, ts[1] + 0.45, ts[1] + 0.9, 0, 100)}) rotate(${lerp(t, ts[1] + 0.4, ts[1] + 0.9, 0, 78)})`}><At x={0} y={0} h={220}><Inmate seed={6} mood="scared" aL={40} aR={60} /></At></g>
        <rect x={560} y={230} width={400} height={20} fill="#6a6a70" />
      </P>
      <P i={2} label="غرق شدن" num="۲ نفر">
        <rect width={960} height={364} fill="#0a1828" />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M -20 ${130 + i * 40} ${Array.from({ length: 12 }, (_, k) => `q 40 ${(k % 2 ? 1 : -1) * 12} 80 0`).join(" ")}`} transform={`translate(${-((st(2) * 60 + i * 20) % 80)} 0)`} stroke="#3a6a8a" strokeWidth={5} fill="none" />)}
        <g transform={`translate(480 ${150 + lin(t, ts[2] + 0.2, b, 0, 120)})`}>
          <path d="M -14 60 L -10 -10 M 0 -26 v 34 M 12 -22 v 30 M 22 -12 v 24 M -22 0 l -12 -20" stroke="#e8c8a4" strokeWidth={14} strokeLinecap="round" />
          <path d="M -30 60 h 60 v 80 h -60 Z" fill="#9fb8d4" />
        </g>
        <rect y={210} width={960} height={154} fill="#0a1828" opacity={0.85} />
        {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={470 + Math.sin(i * 2 + st(2) * 3) * 30} cy={210 - ((st(2) * 90 + i * 25) % 120)} r={5 + (i % 3) * 3} fill="none" stroke="#bfe8f0" strokeWidth={3} />)}
      </P>
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S6 «تا این‌که سه نفر یه نقشه کشیدن: فرانک موریس، و دو برادر، جان و کلارنس انگلین.» — a blueprint of the
// cellhouse draws itself, the escape route snakes from the cell to the roof and the shore; then the three mugshots
// slap down on it: Morris first, then the two brothers.
const S6: React.FC = () => {
  const t = useT();
  const a = cl(6), b = cl(7);
  const p = lin(t, a, wn(72) + 0.2, 0, 1), route = lin(t, wn(70) - 0.1, wn(73) + 0.4, 0, 1);
  const dash = (len: number, k: number) => ({ strokeDasharray: len, strokeDashoffset: len * (1 - k) });
  return (
    <Stage>
      <Defs />
      <rect width={W} height={H} fill="#0e2a4a" />
      {Array.from({ length: 28 }, (_, i) => <path key={i} d={`M ${i * 40} 0 V ${H}`} stroke="#1e4a7a" strokeWidth={i % 5 ? 1 : 2} />)}
      {Array.from({ length: 48 }, (_, i) => <path key={i} d={`M 0 ${i * 40} H ${W}`} stroke="#1e4a7a" strokeWidth={i % 5 ? 1 : 2} />)}
      <Cam z={lin(t, a, b, 1.0, 1.06)} cx={540} cy={960} dy={lin(t, a, b, 20, -20)}>
        <g stroke="#cfe4ff" strokeWidth={4} fill="none">
          <rect x={120} y={420} width={840} height={1100} style={dash(3900, p)} />
          {Array.from({ length: 10 }, (_, i) => <rect key={i} x={170} y={480 + i * 100} width={160} height={90} style={dash(500, lin(p, i * 0.07, i * 0.07 + 0.3, 0, 1))} />)}
          {Array.from({ length: 10 }, (_, i) => <rect key={i} x={750} y={480 + i * 100} width={160} height={90} style={dash(500, lin(p, i * 0.07 + 0.1, i * 0.07 + 0.4, 0, 1))} />)}
          <path d="M 380 420 V 1520 M 700 420 V 1520" strokeDasharray="14 10" opacity={0.7} />
        </g>
        <text x={540} y={400} textAnchor="middle" fontFamily="'Courier New', monospace" fontWeight={700} fontSize={30} fill="#cfe4ff" opacity={p}>CELLHOUSE · BLOCK B</text>
        <path d="M 250 1430 H 360 V 560 L 360 380 H 1000 V 1700" fill="none" stroke="#ff4a3a" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" style={dash(3400, route)} />
        {route > 0.98 && <g><circle cx={250} cy={1430} r={18} fill="#ff4a3a" /><path d="M 1000 1700 l -22 -30 h 44 Z" fill="#ff4a3a" /></g>}
      </Cam>
      <PhotoFrame x={540} y={560} w={290} h={360} k={pop(t, wn(73) - 0.08)} rot={-3} label="فرانک موریس">
        <Mug w={290} h={360} num="1441"><Morris /></Mug>
      </PhotoFrame>
      <Label x={540} y={895} k={pop(t, wn(74) + 0.15)} text="ضریبِ هوشی ۱۳۳" s={38} bg="#111" />
      <Label x={540} y={985} k={pop(t, wn(76) - 0.05)} text="۲ برادر" s={44} bg="#c4161c" fg="#fff" />
      <PhotoFrame x={300} y={1210} w={250} h={310} k={pop(t, wn(78) - 0.08)} rot={-4} label="جان انگلین">
        <Mug w={250} h={310} num="1476"><JohnA /></Mug>
      </PhotoFrame>
      <PhotoFrame x={780} y={1210} w={250} h={310} k={pop(t, wn(80) - 0.08)} rot={4} label="کلارنس انگلین">
        <Mug w={250} h={310} num="1485"><Clarence /></Mug>
      </PhotoFrame>
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S7 «با قاشق‌های تیزشده، شب‌ها دیوار پشت دریچه‌ی هوای سلولشون رو تراشیدن.» — the cell after lights-out, lit by a
// dim bulb: Morris on his knees at the vent under the sink, scraping with a sharpened spoon, grit trickling down and a
// small pile growing; an inset magnifies the spoon chewing the wet concrete.
const S7: React.FC = () => {
  const t = useT();
  const a = cl(7), b = cl(8);
  const scr = Math.sin(t * 13);
  const aR = 140 + scr * 9;
  const MX = 560, MY = 1228, MH = 560;
  const [hx, hy] = handRig("R", aR);
  const [sx, sy] = rp(MX, MY, MH, hx, hy);
  return (
    <Stage>
      <Defs />
      <Cam z={lin(t, a, b, 1.0, 1.07)} cx={680} cy={960}>
        <g transform="translate(0 60)"><Cell bars={0} night={1} open={0.6} dig={lin(t, a, b, 0.3, 1)} /></g>
        <Glow x={700} y={600} r={260} c="#ffd890" o={0.22} />
        <Kneel id="s7k" x={MX} y={MY} h={MH}><Morris mood="stern" look={1} blink={blinkAt(t, 2)} aR={aR} aL={10} /></Kneel>
        <Spoon x={sx} y={sy} s={0.55} rot={60 + scr * 6} />
        {/* grit falling from the hole */}
        {Array.from({ length: 12 }, (_, i) => { const k = ((t * 1.6 + rnd(i)) % 1); return <circle key={i} cx={700 + rnd(i + 3) * 60} cy={920 + k * 160} r={2 + rnd(i) * 3} fill="#b8b4aa" opacity={1 - k} />; })}
        <Dust t={t} x={600} y={820} w={260} h={300} o={0.4} c="#d8d4c8" />
      </Cam>
      {/* the magnifier */}
      <g transform={`translate(800 640) scale(${pop(t, wn(83) - 0.05)})`}>
        <defs><clipPath id="s7mag"><circle r={150} /></clipPath></defs>
        <g clipPath="url(#s7mag)">
          <rect x={-160} y={-160} width={320} height={320} fill="#8a8a84" />
          {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={-150 + rnd(i) * 300} cy={-150 + rnd(i + 2) * 300} r={3 + rnd(i + 4) * 8} fill={i % 2 ? "#6a6a64" : "#a8a8a0"} />)}
          <path d="M -40 -160 V 40 Q -40 70 -10 70 H 160 V 160 H -160 V -160 Z" fill="#0a0a0c" opacity={0.85} />
          <g transform={`translate(${-10 + scr * 18} ${30 + scr * 10}) rotate(-35)`}><Spoon x={0} y={60} s={1.2} /></g>
          {Array.from({ length: 8 }, (_, i) => { const k = (t * 3 + i / 8) % 1; return <rect key={i} x={-20 + k * 80 * Math.cos(i)} y={40 - k * 70 + k * k * 90} width={8} height={8} fill="#c8c4b8" opacity={1 - k} />; })}
        </g>
        <circle r={150} fill="none" stroke="#1a1a1a" strokeWidth={14} />
        <path d="M 106 106 L 170 170" stroke="#1a1a1a" strokeWidth={24} strokeLinecap="round" />
      </g>
      <Label x={830} y={1030} k={pop(t, wn(88) - 0.05)} text="۱۵ × ۲۵ سانت" s={34} bg="#111" />
      <Info x={540} y={320} k={pop(t, a + 0.25)} head="قاشقِ تیزشده" body="بتنِ دیوار از رطوبتِ دریا پوک شده بود" />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S8 «موریس آکاردئون می‌زد، تا صدای کندن شنیده نشه.» — music hour: Morris on his cot squeezing the accordion,
// notes floating out through the bars; a guard strolls past on the tier and hears only the music; an inset of the
// scraping sound is drowned by the notes.
const S8: React.FC = () => {
  const t = useT();
  const a = cl(8), b = cl(9);
  const g = walk(t, a, b + 0.4, -260, 1200, 7);
  const opn = 0.5 + 0.5 * Math.sin(t * 4.2);
  return (
    <Stage>
      <Defs />
      <g transform="translate(0 60)">
        <Cell bars={0} night={0.4} />
        <At x={380} y={1092} h={600}><Morris sit hold mood="smile" blink={blinkAt(t, 1)} look={0.3} /></At>
        <Accordion x={380} y={952} s={0.9} open={opn} />
        {Array.from({ length: 7 }, (_, i) => { const k = ((t - a) * 0.6 + i / 7) % 1; return <text key={i} x={380 + Math.sin(k * 6 + i) * 80 + k * 200} y={880 - k * 520} fontSize={60 + (i % 3) * 14} fill="#ffcc33" stroke="#000" strokeWidth={3} opacity={1 - k}>{i % 2 ? "♪" : "♫"}</text>; })}
        <Bars />
      </g>
      <At x={g.x} y={1560 - g.bob * 10} h={900}><Guard seed={2} step={g.step} mood="smile" look={-1} blink={blinkAt(t, 4)} /></At>
      <g transform={`translate(800 600) scale(${pop(t, wn(97) - 0.1)})`}>
        <rect x={-190} y={-90} width={380} height={180} rx={20} fill="#111" opacity={0.9} stroke="#c4161c" strokeWidth={5} />
        <path d={`M -160 0 ${Array.from({ length: 32 }, (_, i) => `L ${-160 + i * 10} ${Math.sin(i * 1.9 + t * 20) * 50 * (1 - lin(t, wn(99), wn(100), 0, 0.85))}`).join(" ")}`} stroke="#ff5a4a" strokeWidth={5} fill="none" />
        <Txt x={0} y={78} s={28} fill="#fff">صدای کندن</Txt>
      </g>
      {t > wn(99) - 0.05 && <Stamp x={800} y={600} k={pop(t, wn(99) - 0.05, 0.25)} text="شنیده نشد" s={52} rot={-10} />}
      <Info x={540} y={320} k={pop(t, a + 0.2)} head="ساعتِ موسیقی" body="هر عصر، زندانی‌ها اجازه داشتن ساز بزنن" />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S9 «با موتور جاروبرقی، یه دریل ساختن.» — a workbench under a bare bulb: a stolen vacuum cleaner; its shell opens,
// the motor slides out to the middle, a bit is tied on, and the home-made drill spins into a block of concrete.
const S9: React.FC = () => {
  const t = useT();
  const a = cl(9), m = wn(102) - 0.1, d = wn(105) - 0.1;
  const out = lerp(t, m, m + 0.5, 0, 1), on = t > d + 0.2;
  return (
    <Stage>
      <Defs />
      <BG id="s9" stops={[[0, "#1a1614"], [1, "#2a221c"]]} />
      <Glow x={540} y={700} r={420} c="#ffd890" o={0.25} />
      <path d="M 540 380 V 520" stroke="#2a2a2a" strokeWidth={4} /><circle cx={540} cy={540} r={26} fill="#fff4c0" />
      <rect x={-100} y={1180} width={1280} height={500} fill="#6a4a2e" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M -100 ${1210 + i * 38} H 1180`} stroke="#5a3e26" strokeWidth={3} />)}
      {/* the vacuum cleaner body opening */}
      <g transform="translate(250 1080)">
        <rect x={-150} y={-80} width={300} height={160} rx={70} fill="#8a9aa8" stroke={INK} strokeWidth={6} />
        <g transform={`translate(${-out * 30} ${-out * 160}) rotate(${-out * 25})`}><path d="M -150 -10 Q -150 -80 -80 -80 H 80 Q 150 -80 150 -10 Z" fill="#a8b8c4" stroke={INK} strokeWidth={6} /></g>
        <path d="M 150 0 C 260 0 300 80 360 80" stroke="#3a3a3a" strokeWidth={14} fill="none" />
        <circle cx={-110} cy={80} r={22} fill="#2a2a2a" /><circle cx={110} cy={80} r={22} fill="#2a2a2a" />
      </g>
      <g opacity={out}>
        <VacDrill x={lerp(t, m, m + 0.6, 250, 520)} y={lerp(t, m, m + 0.6, 1060, 1000)} s={1.3} spin={on ? t * 30 : 0} rot={on ? Math.sin(t * 60) * 1.2 : 0} />
      </g>
      {/* hands holding the drill once it is built */}
      {t > d && <g opacity={lin(t, d, d + 0.2, 0, 1)}>
        <path d="M 300 1300 Q 380 1120 420 1040" stroke="#9fb8d4" strokeWidth={46} strokeLinecap="round" fill="none" /><circle cx={426} cy={1030} r={26} fill="#ecc8a2" stroke={INK} strokeWidth={4} />
        <path d="M 560 1320 Q 600 1150 600 1060" stroke="#9fb8d4" strokeWidth={46} strokeLinecap="round" fill="none" /><circle cx={600} cy={1048} r={26} fill="#ecc8a2" stroke={INK} strokeWidth={4} />
      </g>}
      {/* the concrete block and the dust */}
      <rect x={880} y={900} width={260} height={280} fill="#a8a49a" stroke={INK} strokeWidth={5} />
      {on && <g><circle cx={880} cy={1000} r={18} fill="#2a2a2a" />{Array.from({ length: 14 }, (_, i) => { const k = (t * 2.5 + i / 14) % 1; return <circle key={i} cx={870 - k * 160 * (0.5 + rnd(i))} cy={1000 - k * 80 + k * k * 220} r={3 + rnd(i) * 5} fill="#d8d4c8" opacity={1 - k} />; })}</g>}
      <Label x={330} y={820} k={pop(t, wn(102) - 0.05)} text="موتورِ جاروبرقی" s={44} />
      <Label x={760} y={820} k={pop(t, wn(105) - 0.05)} text="دریل" s={54} bg="#c4161c" fg="#fff" />
      <Info x={540} y={320} k={pop(t, a + 0.2)} head="دریلِ دست‌ساز" body="موتورِ جاروبرقیِ دزدیده‌شده از کارگاه" />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S10 «با بیش از پنجاه تا بارونی، یه قایق بادی دوختن.» — raincoats come flying in and pile up as a counter races
// past fifty; a needle stitches the seams in one sweep; the raft swells up in the middle with a paddle beside it.
const S10: React.FC = () => {
  const t = useT();
  const a = cl(10), p0 = a + 0.05, p1 = wn(112) + 0.1, sew = wn(113) - 0.1, inf = wn(114) - 0.1;
  const n = Math.round(lin(t, p0, p1, 0, 50));
  return (
    <Stage>
      <Defs />
      <BG id="s10" stops={[[0, "#2a2620"], [1, "#3a3228"]]} />
      <Glow x={540} y={900} r={460} c="#ffd890" o={0.18} />
      <rect x={-100} y={1250} width={1280} height={500} fill="#4a4038" />
      {Array.from({ length: 14 }, (_, i) => {
        const ti = p0 + (i / 14) * (p1 - p0);
        const k = lerp(t, ti, ti + 0.3, 0, 1);
        if (k <= 0) return null;
        const fx = i % 2 ? 1250 : -170, tx = 200 + (i % 4) * 30, ty = 1200 - i * 18;
        return <Raincoat key={i} x={fx + (tx - fx) * k} y={ty - Math.sin(k * Math.PI) * 220} s={0.9} rot={(1 - k) * (i % 2 ? 180 : -180) + (i % 3 - 1) * 12} c={["#4a4a3a", "#3a3e34", "#55503e"][i % 3]} />;
      })}
      <Counter x={250} y={720} k={pop(t, p0)} value={n >= 50 ? "+۵۰" : n.toLocaleString("fa-IR")} label="بارونی" s={0.9} />
      <g opacity={lin(t, sew - 0.1, sew + 0.2, 0, 1)}>
        <RaincoatRaft x={700} y={1160} s={0.75} inflate={lerp(t, inf, inf + 0.8, 0.12, 1)} />
        <path d={`M 480 1160 H ${480 + 440 * lin(t, sew, sew + 0.6, 0, 1)}`} stroke="#ffcc33" strokeWidth={6} strokeDasharray="14 8" />
        <g transform={`translate(${480 + 440 * lin(t, sew, sew + 0.6, 0, 1)} ${1150 + Math.sin(t * 30) * 12}) rotate(-30)`}><path d="M 0 0 L 0 -70" stroke="#d8dce0" strokeWidth={6} /><ellipse cx={0} cy={-64} rx={3} ry={7} fill="none" stroke="#1a1a1a" strokeWidth={2} /></g>
        <Paddle x={1010} y={1060} s={0.6} rot={20} />
      </g>
      <Label x={720} y={900} k={pop(t, wn(114) - 0.05)} text="قایقِ بادی" s={50} bg="#c4161c" fg="#fff" />
      <Info x={540} y={320} k={pop(t, a + 0.2)} head="بارونی‌های لاستیکی" body="درزها رو با گرمای لوله‌های بخار چسبوندن" />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S11 «و با صابون و کاغذ و موی واقعی از آرایشگاه زندان، سه تا سر مصنوعی درست کردن.» — the night workshop table:
// a bar of soap, a roll of toilet paper, a tuft of hair swept from the barbershop floor land one by one; then three
// heads pop up, each painted with a brush and given its owner's hair.
const S11: React.FC = () => {
  const t = useT();
  const a = cl(11), b = cl(12);
  const items: [number, string, React.ReactNode][] = [
    [wn(119) - 0.08, "صابون", <g key={0}><rect x={-80} y={-46} width={160} height={92} rx={22} fill="#f0ead0" stroke={INK} strokeWidth={5} /><path d="M -50 -10 h 100" stroke="#d8d0b0" strokeWidth={8} /></g>],
    [wn(121) - 0.08, "کاغذ", <g key={1}><ellipse cx={0} cy={0} rx={70} ry={80} fill="#fbfaf4" stroke={INK} strokeWidth={5} /><ellipse cx={0} cy={0} rx={24} ry={28} fill="#c8b898" stroke={INK} strokeWidth={4} /><path d="M 60 30 Q 110 60 90 110 L 40 90" fill="#fbfaf4" stroke={INK} strokeWidth={4} /></g>],
    [wn(123) - 0.08, "موی واقعی", <g key={2}>{Array.from({ length: 22 }, (_, i) => <path key={i} d={`M ${-60 + i * 6} 30 q ${10 + (i % 4) * 6} -50 ${(i % 3) * 14 - 10} -90`} stroke={["#3a2a20", "#8a6a44", "#a8844e"][i % 3]} strokeWidth={4} fill="none" />)}</g>],
  ];
  const hs = [wn(128) - 0.05, wn(130) - 0.05, wn(131) - 0.02];
  return (
    <Stage>
      <Defs />
      <BG id="s11" stops={[[0, "#1e1c1a"], [1, "#2c2620"]]} />
      <Glow x={540} y={760} r={480} c="#ffd890" o={0.22} />
      <rect x={-100} y={1100} width={1280} height={600} fill="#6a4a2e" stroke={INK} strokeWidth={5} />
      <Cam z={lin(t, a, b, 1.0, 1.05)} cx={540} cy={1000}>
        {items.map(([ti, lab, node], i) => {
          const k = pop(t, ti, 0.35);
          const x = 220 + i * 320, y = 620 - lerp(t, ti, ti + 0.3, 200, 0);
          const shrink = lin(t, hs[0] - 0.3, hs[0], 1, 0.6);
          return k > 0 ? <g key={i} transform={`translate(${x} ${y + (1 - shrink) * -140}) scale(${k * shrink})`}>{node}<Txt x={0} y={150} s={38} fill="#ffcc33" stroke="#000" sw={7}>{lab}</Txt></g> : null;
        })}
        {t > wn(126) - 0.1 && <g transform={`translate(860 470) rotate(${Math.sin(t * 16) * 14}) scale(${pop(t, wn(126) - 0.1)})`}><circle cx={-24} cy={30} r={18} fill="none" stroke="#c8c8c8" strokeWidth={8} /><circle cx={24} cy={30} r={18} fill="none" stroke="#c8c8c8" strokeWidth={8} /><path d="M -14 16 L 30 -80 M 14 16 L -30 -80" stroke="#d8dce0" strokeWidth={10} strokeLinecap="round" /></g>}
        {hs.map((ti, i) => {
          const k = pop(t, ti, 0.4), paint = lin(t, ti + 0.15, ti + 0.6, 0, 1);
          return k > 0 ? (
            <g key={i} transform={`translate(${250 + i * 290} ${1030}) scale(${k})`}>
              <rect x={-60} y={100} width={120} height={30} fill="#5a4030" />
              <g opacity={0.4 + 0.6 * paint}><DummyHead x={0} y={0} s={0.85} hair={["#3a2a20", "#8a6a44", "#a8844e"][i]} /></g>
              {paint < 1 && <rect x={-90} y={-140} width={180} height={240 * (1 - paint)} fill="#e8e4dc" opacity={0.85} />}
              {paint > 0 && paint < 1 && <g transform={`translate(${70 - paint * 140} ${-120 + paint * 200}) rotate(-40)`}><rect x={-6} y={-90} width={12} height={90} fill="#8a5a3a" /><path d="M -10 0 h 20 l -4 26 h -12 Z" fill="#e2bc96" stroke={INK} strokeWidth={2} /></g>}
            </g>
          ) : null;
        })}
      </Cam>
      <Label x={540} y={720} k={pop(t, wn(130) - 0.05)} text="۳ سرِ مصنوعی" s={50} bg="#c4161c" fg="#fff" />
      <Info x={540} y={320} k={pop(t, a + 0.2)} head="از آرایشگاهِ زندان" body="مو رو از کفِ آرایشگاه جمع می‌کردن" />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S12 «شب یازدهم ژوئن هزار و نهصد و شصت و دو، سرها رو گذاشتن روی تخت‌ها.» — the night date; John Anglin lays his
// dummy head on the pillow and draws the blanket up; then the tier from outside: three cells side by side, a «sleeping»
// head in every bed, the lights dimmed.
const S12: React.FC = () => {
  const t = useT();
  const a = cl(12), put = wn(144) - 0.1, wide = wn(147) - 0.05;
  const moveK = lerp(t, put, put + 0.7, 0, 1);
  const JX = 470, JY = 1235, JH = 600;
  const [hx, hy] = rp(JX, JY, JH, 200, 560);
  const px = 262, py = 1020;
  return (
    <Stage>
      <Defs />
      {t < wide ? (
        <g>
          <Cam z={lin(t, a, wide, 1.0, 1.05)} cx={500} cy={1000}>
            <g transform="translate(0 60)"><Cell bars={0} night={1} dummy={moveK >= 1} /></g>
            <Glow x={400} y={900} r={300} c="#9ab0d8" o={0.12} />
            <At x={JX} y={JY} h={JH}><JohnA hold={moveK < 1} aL={moveK >= 1 ? 20 : 0} aR={moveK >= 1 ? 20 : 0} mood="neutral" look={-0.6} blink={blinkAt(t, 3)} /></At>
            {moveK < 1 && <DummyHead x={hx + (px - hx) * moveK} y={hy - 40 + (py - hy + 40) * moveK - Math.sin(moveK * Math.PI) * 80} s={0.36} hair="#8a6a44" rot={-moveK * 70} />}
          </Cam>
        </g>
      ) : (
        <g>
          <rect width={W} height={H} fill="#1a1c22" />
          {[0, 1, 2].map((i) => (
            <svg key={i} x={30 + i * 345} y={640} width={330} height={560} viewBox="100 100 900 1500">
              <Cell bars={1} night={0} dummy /><rect x={-200} y={-200} width={1480} height={1900} fill="#0a1430" opacity={0.45} />
            </svg>
          ))}
          <rect x={0} y={1200} width={W} height={40} fill="#3a3e44" />
          {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${i * 96} 1200 v 40`} stroke="#2a2e34" strokeWidth={6} />)}
          {["موریس", "جان", "کلارنس"].map((n, i) => <Label key={i} x={195 + i * 345} y={1300} k={pop(t, wide + 0.1 + i * 0.15)} text={n} s={36} bg="#111" />)}
        </g>
      )}
      <DateTag x={540} y={330} k={pop(t, wn(134) - 0.05)} text="۱۱ ژوئن ۱۹۶۲" />
      <Label x={540} y={470} k={pop(t, wn(137))} text="ساعت ۹:۳۰ شب، بعد از خاموشی" s={34} bg="#1d2b4a" fg="#fff" />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S13 «از سوراخ‌ها رد شدن، از لوله‌ها بالا رفتن، و از پشت بوم خودشون رو رسوندن به ساحل.» — a cut-away of the
// cellhouse: the three crawl out of the vent holes into the utility corridor, climb the ladder and pipes up through the
// dark, burst out of the roof ventilator under the stars, cross the roof, slide down the drain pipe and run to the shore.
const S13: React.FC = () => {
  const t = useT();
  const a = cl(13), b = cl(14);
  const k1 = wn(149) - 0.1, k2 = wn(153) - 0.1, k3 = wn(157), k4 = wn(161) - 0.1, k5 = b;
  // key path of the lead (world coords; y = feet)
  const keys: [number, number, number][] = [
    [k1, 330, 2400], [k1 + 0.9, 500, 2400], [k2, 560, 2400], [k3 - 0.25, 560, 640], [k3 + 0.15, 560, 560], [k3 + 0.75, 690, 560],
    [k4 + 0.9, 740, 2400], [k5, 960, 2420],
  ];
  const pos = (tt: number): { x: number; y: number; ph: "crawl" | "walk" | "climb" | "slide" | "run" } => {
    if (tt <= keys[0][0]) return { x: keys[0][1], y: keys[0][2], ph: "crawl" };
    for (let i = 0; i < keys.length - 1; i++) {
      const [ta, xa, ya] = keys[i], [tb, xb, yb] = keys[i + 1];
      if (tt <= tb) {
        const k = (tt - ta) / Math.max(0.01, tb - ta);
        const ph = i === 0 ? "crawl" : i === 1 ? "walk" : i === 2 || i === 3 ? "climb" : i === 4 ? "run" : i === 5 ? "slide" : "run";
        return { x: xa + (xb - xa) * k, y: ya + (yb - ya) * k, ph };
      }
    }
    return { x: keys[keys.length - 1][1], y: keys[keys.length - 1][2], ph: "run" };
  };
  const lead = pos(t);
  const camY = Math.max(720, Math.min(1900, lead.y - 160));
  const rigs = (i: number, p: { step?: number; aL?: number; aR?: number }) => [<Morris key={0} blink={blinkAt(t, i)} {...p} />, <JohnA key={1} blink={blinkAt(t, i)} {...p} />, <Clarence key={2} blink={blinkAt(t, i)} {...p} />][i];
  const label = t < k2 ? "از سوراخِ دریچه" : t < k3 ? "از لوله‌ها و نردبان بالا" : t < k4 ? "پشت‌بام، ۱۵ متر بالاتر" : "با لوله‌ی ناودون پایین";
  return (
    <Stage>
      <Defs />
      <rect width={W} height={H} fill="#06080e" />
      <g transform={`translate(540 960) scale(1.35) translate(${-Math.max(400, Math.min(680, lead.x))} ${-camY})`}>
        {/* sky, city, roof */}
        <rect x={-200} y={-400} width={1480} height={960} fill="#0a1020" />
        <Stars n={60} h={520} t={t} />
        <Moon x={880} y={180} r={40} />
        <SFSkyline x={980} y={560} s={0.5} lit={1} />
        <rect x={-200} y={560} width={880} height={30} fill="#4a4c52" stroke={INK} strokeWidth={4} />
        <RoofVent x={560} y={560} s={0.6} lid={lerp(t, k3 - 0.3, k3, 0, 1)} />
        {/* inside: the cellhouse volume, the three tiers of cells on the left */}
        <rect x={-200} y={590} width={880} height={1810} fill="#16181e" />
        {Array.from({ length: 4 }, (_, i) => <rect key={i} x={40 + i * 100} y={650} width={60} height={300} fill="#22283a" />)}
        {[0, 1, 2].map((r) => (
          <g key={r}>
            <rect x={0} y={1200 + r * 400} width={400} height={400} fill={r === 2 ? "#2a2e36" : "#20242c"} stroke="#0a0a0a" strokeWidth={4} />
            {Array.from({ length: 2 }, (_, c) => <g key={c}><rect x={20 + c * 190} y={1230 + r * 400} width={170} height={350} fill="#1a1c22" />{Array.from({ length: 8 }, (_, k) => <path key={k} d={`M ${30 + c * 190 + k * 20} ${1230 + r * 400} v 350`} stroke="#3a3e44" strokeWidth={4} />)}</g>)}
            <rect x={370} y={1530 + r * 400} width={60} height={46} fill="#000" />
          </g>
        ))}
        {/* a dummy in the bottom cell */}
        <g transform="translate(110 2330)"><rect x={-70} y={10} width={180} height={20} fill="#5a5e64" /><circle cx={-40} cy={-6} r={20} fill="#e2bc96" stroke={INK} strokeWidth={3} /><path d="M -60 -8 q 20 -26 40 0" fill="#8a6a44" /><path d="M -20 -10 h 130 v 22 h -130 Z" fill="#7a7e84" /></g>
        {/* the utility corridor: pipes, the ladder */}
        <rect x={430} y={590} width={220} height={1810} fill="#1e2128" />
        {[450, 476, 630].map((px, i) => <rect key={i} x={px - 8} y={590} width={16} height={1810} fill={["#5a4a3a", "#4a5058", "#6a5040"][i]} />)}
        <path d="M 520 640 V 2400 M 600 640 V 2400" stroke="#6a6e74" strokeWidth={8} />
        {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M 520 ${660 + i * 60} H 600`} stroke="#6a6e74" strokeWidth={6} />)}
        {/* the outer wall and the drain pipe */}
        <rect x={650} y={560} width={34} height={1860} fill="#8a8a84" stroke={INK} strokeWidth={4} />
        <rect x={730} y={580} width={16} height={1830} fill="#5a5a5a" stroke={INK} strokeWidth={3} />
        <rect x={684} y={2400} width={600} height={200} fill="#2a2c30" />
        <path d="M 684 2400 L 760 2390 L 860 2410 L 900 2400" stroke="#3a3c40" strokeWidth={6} fill="none" />
        <rect x={900} y={2420} width={400} height={200} fill="#0c1424" />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${900 + ((i * 70 + t * 40) % 400)} ${2440 + (i % 3) * 30} h 40`} stroke="#2a3a5a" strokeWidth={4} />)}
        {/* torch light on the lead */}
        <circle cx={lead.x} cy={lead.y - 100} r={220} fill="#fff2c0" opacity={lead.y > 600 && lead.x < 650 ? 0.07 : 0.03} />
        {/* the three escapees, each 0.35 s behind the one before */}
        {[2, 1, 0].map((i) => {
          const p = pos(t - i * 0.35);
          if (t - i * 0.35 < k1 - 0.2) return null;
          const h = 190;
          const ph = Math.max(0, t - i * 0.35) * 9;
          if (p.ph === "crawl") return <g key={i} transform={`translate(${p.x} ${p.y - 18})`}><g transform="rotate(-90)"><At x={0} y={0} h={h}>{rigs(i, { aL: 160, aR: 160 })}</At></g></g>;
          if (p.ph === "climb") return <At key={i} x={p.x} y={p.y} h={h}>{rigs(i, { aL: 150 + Math.sin(ph) * 20, aR: 150 - Math.sin(ph) * 20, step: ph * 0.5 })}</At>;
          if (p.ph === "slide") return <At key={i} x={p.x - 30} y={p.y} h={h}>{rigs(i, { aL: 0, aR: 170 })}</At>;
          return <At key={i} x={p.x} y={p.y - Math.abs(Math.sin(ph)) * 6} h={h}>{rigs(i, { step: ph })}</At>;
        })}
      </g>
      <Label x={540} y={330} k={pop(t, a + 0.1)} text={label} s={44} bg="#111" />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S14 «قایق رو باد کردن، و رفتن توی تاریکی آب.» — the rocks on the north shore at night: the raft swelling up as the
// accordion is pumped like bellows; one by one they step in and sit; they push off and paddle out into the black water,
// the lighthouse beam sliding over the fog.
const S14: React.FC = () => {
  const t = useT();
  const a = cl(14), b = cl(15), bo = wn(170) - 0.25, go = wn(172) - 0.1;
  const inflate = lerp(t, a, wn(169), 0.25, 1);
  const rx = 640 + lin(t, go, b, 0, 300), rs = lin(t, go, b, 1, 0.75);
  const dark = lin(t, wn(173) - 0.1, b, 0, 0.7);
  return (
    <Stage>
      <Defs />
      <BG id="s14" stops={[[0, "#04060e"], [0.5, "#0e1628"], [1, "#0a1020"]]} />
      <Stars t={t} h={700} />
      <SFSkyline x={880} y={940} s={0.5} lit={1} />
      <path d={`M 60 360 L ${1400 * Math.cos(t * 0.6)} ${200 + 300 * Math.sin(t * 0.6)} L ${1400 * Math.cos(t * 0.6)} ${400 + 300 * Math.sin(t * 0.6)} Z`} fill="#fff6c0" opacity={0.12} />
      <Bay t={t} y={940} night={1} />
      <path d="M -100 1500 L -100 1080 C 60 1060 160 1120 260 1160 C 340 1190 400 1260 440 1330 L 500 1500 Z" fill="#1e2024" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 7 }, (_, i) => <ellipse key={i} cx={40 + i * 60} cy={1200 + (i % 3) * 60 + i * 20} rx={50} ry={24} fill="#2a2c30" />)}
      <g transform={`translate(${rx} ${1350 + Math.sin(t * 2.2) * 5}) scale(${rs})`}>
        <RaincoatRaft x={0} y={0} s={0.62} inflate={inflate} />
        {[0, 1, 2].map((i) => {
          const ti = bo + i * 0.28;
          const k = lerp(t, ti, ti + 0.45, 0, 1);
          const sx = [-500, -340, -600][i], tx = -120 + i * 120;
          const seated = k >= 1;
          if (i === 1 && t < ti) return null;
          const rig = (p: object) => [<Morris key={0} {...p} />, <JohnA key={1} {...p} />, <Clarence key={2} {...p} />][i];
          return <At key={i} x={sx + (tx - sx) * k} y={(seated ? -4 : -40 - Math.sin(k * Math.PI) * 30) + (seated ? 0 : (1 - k) * -30)} h={seated ? 240 : 300}>{rig(seated ? { sit: true, hold: true, blink: blinkAt(t, i) } : { step: k > 0 && k < 1 ? t * 9 : undefined, aL: 20, aR: 20, blink: blinkAt(t, i) })}</At>;
        })}
        {t > go && [-1, 1].map((d) => <Paddle key={d} x={d * 220} y={-30} s={0.5} rot={d * (-35 + Math.sin(t * 3.4) * 30)} />)}
      </g>
      {/* the accordion being pumped on the rocks before boarding */}
      {t < bo + 0.28 && <g><At x={300} y={1290} h={300}><JohnA hold mood="stern" blink={blinkAt(t, 5)} /></At><Accordion x={300} y={1220} s={0.45} open={0.5 + 0.5 * Math.sin(t * 7)} /><path d={`M 340 1220 Q ${450} 1240 ${520} 1340`} stroke="#3a3a3a" strokeWidth={8} fill="none" /></g>}
      <rect width={W} height={H} fill="#000" opacity={dark} />
      <Fog t={t} y={1300} o={0.35 + dark * 0.5} c="#6a7a90" />
      <Info x={540} y={320} k={pop(t, a + 0.15)} head="آکاردئون، تلمبه‌ی باد" body="قایق رو با دمِ آکاردئون باد کردن" />
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S15 «صبح، نگهبان صداشون کرد؛ ولی هیچ‌کس جواب نداد.» — morning light through the high windows; the officer making
// the 7:15 count stops at Morris's cell and calls in; the shape in the bed doesn't stir; the silence hangs.
const S15: React.FC = () => {
  const t = useT();
  const a = cl(15), b = cl(16), call = wn(177) - 0.1, sil = wn(179) - 0.05;
  const g = walk(t, a, call - 0.05, 1300, 860, 7);
  return (
    <Stage>
      <Defs />
      <Cam z={lin(t, sil, b, 1.0, 1.05)} cx={360} cy={1000}>
        <g transform="translate(0 60)"><Cell bars={0} night={0} dummy /><Bars /></g>
        {[0, 1, 2].map((i) => <path key={i} d={`M ${-100 + i * 260} -100 L ${200 + i * 260} 1800 L ${330 + i * 260} 1800 L ${30 + i * 260} -100 Z`} fill="#fff4c8" opacity={0.08} />)}
        <Dust t={t} x={0} y={300} w={1080} h={1200} o={0.5} />
      </Cam>
      <At x={g.x} y={1580 - g.bob * 10} h={880}><Guard seed={0} step={g.step} talk={t > call && t < sil ? talkAt(t) : 0} look={-1} mood={t > sil ? "scared" : "stern"} blink={blinkAt(t, 2)} aL={t > call && t < sil ? 30 : 0} /></At>
      {t > call && (
        <g transform={`translate(640 780) scale(${pop(t, call, 0.3)})`}>
          <path d="M -170 -80 H 170 Q 200 -80 200 -50 V 50 Q 200 80 170 80 H 60 L 110 140 L 10 80 H -170 Q -200 80 -200 50 V -50 Q -200 -80 -170 -80 Z" fill="#fff" stroke={INK} strokeWidth={6} />
          <Txt x={0} y={22} s={64}>موریس!</Txt>
        </g>
      )}
      {t > sil && <g transform="translate(300 860)" opacity={lin(t, sil, sil + 0.3, 0, 1)}>{[0, 1, 2].map((i) => <circle key={i} cx={-60 + i * 60} cy={0} r={16} fill="#fff" stroke="#000" strokeWidth={5} opacity={Math.floor((t - sil) * 3) % 4 > i ? 1 : 0.2} />)}</g>}
      <Label x={540} y={330} k={pop(t, a + 0.1)} text="۷:۱۵ صبح، سرشماری" s={44} bg="#111" />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S16 «دستشو زد به یکی از سرها، و سر افتاد روی زمین.» — close on the pillow through the bars: the guard's hand
// reaches in and nudges the head; it tips off the pillow, tumbles off the cot and bounces on the floor; the hand jerks
// back.
const S16: React.FC = () => {
  const t = useT();
  const a = cl(16), touch = wn(184) - 0.05, fall = wn(189) - 0.1;
  const reach = lerp(t, a, touch + 0.1, 0, 1) * (1 - lerp(t, fall + 0.1, fall + 0.4, 0, 1) * 0.6);
  const dt = Math.max(0, t - fall);
  const floorY = 1240;
  let hx = 262, hy = 960, rot = 0;
  if (t > fall) {
    hx = 262 + dt * 220;
    const y = 960 + 0.5 * 2600 * dt * dt;
    const land = Math.sqrt((2 * (floorY - 960)) / 2600);
    hy = dt < land ? y : floorY - Math.abs(Math.sin((dt - land) * 9)) * 60 * Math.exp(-(dt - land) * 4);
    rot = dt * 420;
  }
  const handX = 760 - reach * 420, handY = 940 + Math.sin(t * 2) * 4;
  return (
    <Stage>
      <Defs />
      <Cam z={1.45} cx={300} cy={1000} dx={200}>
        <g transform="translate(0 60)"><Cell bars={0} night={0} /></g>
        <g transform="translate(0 60)"><DummyHead x={hx} y={hy - 60} s={0.36} hair="#3a2a20" rot={rot} /></g>
        <g transform="translate(0 200)"><Bars /></g>
        <path d={`M ${handX + 600} ${handY + 70} L ${handX + 30} ${handY + 6}`} stroke="#0e1424" strokeWidth={58} strokeLinecap="round" />
        <path d={`M ${handX + 600} ${handY + 70} L ${handX + 30} ${handY + 6}`} stroke="#1e2a44" strokeWidth={46} strokeLinecap="round" />
        <path d={`M ${handX + 46} ${handY - 16} L ${handX + 40} ${handY + 28}`} stroke="#e8ecf0" strokeWidth={10} />
        <circle cx={handX} cy={handY} r={26} fill="#ecc8a2" stroke={INK} strokeWidth={4} />
        <path d={`M ${handX - 20} ${handY - 10} h -26 M ${handX - 20} ${handY + 4} h -30`} stroke="#ecc8a2" strokeWidth={12} strokeLinecap="round" />
      </Cam>
      <Flash t={t} at={fall + 0.15} d={0.15} color="#fff" />
      {t > wn(190) && <Stamp x={700} y={600} k={pop(t, wn(190), 0.25)} text="سرِ مصنوعی!" s={64} rot={-10} />}
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S17 «بزرگترین جست‌وجوی تاریخ زندان شروع شد.» — the alarm: red lights spinning over the Rock; the bay filled with
// coast-guard boats sweeping searchlights, a plane overhead, FBI agents on the dock with binoculars.
const S17: React.FC = () => {
  const t = useT();
  const a = cl(17), b = cl(18);
  return (
    <Stage>
      <Defs />
      <BG id="s17" stops={[[0, "#5a6a7a"], [0.5, "#aab4bc"], [1, "#c8ccd0"]]} />
      <Cam z={lin(t, a, b, 1.08, 1.0)} cx={540} cy={1000}>
        <SFSkyline x={880} y={900} s={0.6} />
        <Bay t={t} y={900} />
        <AlcatrazIsland x={480} y={1060} s={0.55} />
        <Siren x={480} y={830} t={t} s={0.8} />
        {[0, 1, 2, 3].map((i) => <SearchBoat key={i} x={((i * 340 + (t - a) * (90 + i * 25) * (i % 2 ? -1 : 1)) % 1500 + 1500) % 1500 - 200} y={1120 + i * 70} s={0.38 + i * 0.05} t={t + i} beam={1} flip={i % 2 === 1} />)}
        <Plane x={lin(t, a, b, -200, 1300)} y={520} s={0.7} t={t} />
        <rect x={-200} y={1380} width={1480} height={600} fill="#6a5a46" />
        {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M ${-200 + i * 100} 1380 V 1980`} stroke="#5a4a36" strokeWidth={4} />)}
        <At x={260} y={1470} h={520}><Agent mood="stern" aR={95} look={0.8} blink={blinkAt(t, 1)} /></At>
                <At x={560} y={1480} h={540}><Agent seed={1} mood="stern" talk={talkAt(t)} look={0.6} blink={blinkAt(t, 4)} /></At>
        <At x={850} y={1470} h={540}><Guard seed={1} mood="stern" aL={40} blink={blinkAt(t, 2)} /></At>
      </Cam>
      <Info x={540} y={320} k={pop(t, a + 0.15)} head="۱۷ سال تحقیقِ FBI" body="قایق، هواپیما و صدها مأمور" />
      <Label x={540} y={490} k={pop(t, wn(196) - 0.05)} text="ارتش · گارد ساحلی · FBI" s={38} bg="#c4161c" fg="#fff" />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S18 «فقط یه پارو و چند تیکه از بارونی‌ها پیدا شد؛ نه جسدی، نه ردی.» — a foggy beach on Angel Island: an agent
// pulls a home-made paddle out of the shallows; shreds of raincoat on the sand; then two red crosses: no body, no trace.
const S18: React.FC = () => {
  const t = useT();
  const a = cl(18), pick = wn(202) - 0.1;
  const up = lerp(t, pick, pick + 0.6, 0, 1);
  const ax = 640, ay = 1430, ah = 560;
  const [hx, hy] = rp(ax, ay, ah, 200, 580);
  return (
    <Stage>
      <Defs />
      <BG id="s18" stops={[[0, "#b8c4cc"], [0.6, "#dce0e0"], [1, "#d8d0c0"]]} />
      <path d="M -100 900 C 200 820 500 840 800 880 L 1200 900 V 1000 H -100 Z" fill="#7a8a70" opacity={0.7} />
      <Bay t={t} y={980} h={260} />
      <path d={`M -100 1240 C 200 ${1210 + Math.sin(t * 1.5) * 10} 600 ${1230 - Math.sin(t * 1.5) * 10} 1200 1220 V 2000 H -100 Z`} fill="#d8c8a4" />
      <path d={`M -100 1240 C 200 ${1210 + Math.sin(t * 1.5) * 10} 600 ${1230 - Math.sin(t * 1.5) * 10} 1200 1220`} stroke="#f4f4f0" strokeWidth={10} fill="none" />
      {[[180, 1330, 30], [860, 1360, -20], [420, 1420, 60]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${0.55})`}><path d="M -60 -20 L 50 -36 L 70 10 L 0 30 L -50 20 Z" fill="#4a4a3a" stroke={INK} strokeWidth={4} /></g>)}
      <At x={ax} y={ay} h={ah}><Agent mood="stern" hold={up > 0.5} look={-0.5} blink={blinkAt(t, 3)} /></At>
      <Paddle x={up < 0.5 ? 400 + up * 2 * (hx - 400) : hx} y={up < 0.5 ? 1250 - up * 2 * (1250 - hy - 40) : hy + 40} s={0.6} rot={up < 0.5 ? 80 - up * 2 * 60 : 20} />
      <Fog t={t} y={1000} o={0.5} c="#e8ecf0" />
      <Info x={540} y={320} k={pop(t, a + 0.15)} head="جزیره‌ی اِنجل" body="پارو و تیکه‌های بارونی، کنارِ ساحل" />
      {[[300, wn(210) - 0.05, "جسد"], [780, wn(212) - 0.05, "ردّ پا"]].map(([x, ti, s], i) => (
        <g key={i}>
          <Label x={x as number} y={620} k={pop(t, ti as number)} text={s as string} s={50} bg="#111" fg="#fff" />
          <XMark x={x as number} y={600} k={pop(t, (ti as number) + 0.12)} s={1.1} />
        </g>
      ))}
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S19 «یه سال بعد، آلکاتراز برای همیشه بسته شد.» — Broadway, empty: the cell lights clunk off bank by bank, the
// great barred gate slides shut with a shudder and a padlock snaps on.
const S19: React.FC = () => {
  const t = useT();
  const a = cl(19), shut = wn(220) - 0.15;
  const gate = lerp(t, shut - 0.4, shut + 0.1, 1, 0);
  const off = lin(t, a + 0.3, shut, 0, 1);
  const sh = t > shut + 0.1 && t < shut + 0.5 ? Math.sin(t * 80) * 10 * (1 - (t - shut - 0.1) / 0.4) : 0;
  return (
    <Stage>
      <Defs />
      <g transform={`translate(${sh} 0)`}>
        <Broadway night={0} />
        <rect width={W} height={H} fill="#000" opacity={off * 0.6} />
        {/* the gate */}
        {[-1, 1].map((d) => (
          <g key={d} transform={`translate(${d * gate * 560} 0)`}>
            <rect x={d < 0 ? 0 : 540} y={380} width={540} height={1200} fill="none" />
            {Array.from({ length: 8 }, (_, i) => <rect key={i} x={(d < 0 ? 20 : 560) + i * 66} y={380} width={20} height={1200} fill="#2a2e34" stroke={INK} strokeWidth={3} />)}
            {[420, 900, 1380].map((y) => <rect key={y} x={d < 0 ? 0 : 540} y={y} width={540} height={26} fill="#2a2e34" stroke={INK} strokeWidth={3} />)}
          </g>
        ))}
        {gate < 0.02 && <g transform={`translate(540 ${960 + lerp(t, shut + 0.2, shut + 0.45, -60, 0)})`}><path d="M -30 -10 V -50 Q 0 -86 30 -50 V -10" stroke="#a8a8a8" strokeWidth={12} fill="none" /><rect x={-46} y={-14} width={92} height={80} rx={10} fill="#c9a040" stroke={INK} strokeWidth={4} /></g>}
      </g>
      <DateTag x={540} y={330} k={pop(t, a + 0.1)} text="۲۱ مارس ۱۹۶۳" />
      <Info x={540} y={1400} k={pop(t, wn(219))} head="بسته شد" body="هزینه‌ی سنگین و ساختمونِ فرسوده از آبِ شور" />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S20 «سال دو هزار و سیزده، پلیس یه نامه گرفت، با امضای جان انگلین: «ما زنده موندیم.»» — a San Francisco police
// desk, 2013: an envelope slides in, opens, the typed letter unfolds; the signature is circled; the words «ما زنده
// موندیم» rise over it.
const S20: React.FC = () => {
  const t = useT();
  const a = cl(20), env = wn(228) - 0.1, open = wn(229) + 0.1, sig = wn(232) - 0.05, quote = wn(235) - 0.08;
  const lk = lerp(t, open + 0.1, open + 0.6, 0, 1);
  return (
    <Stage>
      <Defs />
      <BG id="s20" stops={[[0, "#2a2a30"], [1, "#3a3530"]]} />
      <rect x={-100} y={900} width={1280} height={1100} fill="#5a3e28" />
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M -100 ${940 + i * 60} H 1180`} stroke="#4a3220" strokeWidth={3} />)}
      <Glow x={540} y={1000} r={420} c="#ffe8b0" o={0.18} />
      <g transform="translate(900 980)"><rect x={-90} y={-40} width={180} height={110} fill="#1a1a2a" stroke={INK} strokeWidth={4} /><path d="M -60 -40 L 0 -120 L 60 -40" stroke="#c9a040" strokeWidth={8} fill="none" /><Txt x={0} y={30} s={26} fill="#c9a040">SFPD</Txt></g>
      {lk < 1 && <Envelope x={lerp(t, env, env + 0.5, -400, 420)} y={1150} w={420} open={lin(t, open - 0.2, open + 0.1, 0, 1)} rot={lerp(t, env, env + 0.5, -20, -4)} />}
      {lk > 0 && <g transform={`translate(${540 - 230} ${lerp(t, open + 0.1, open + 0.6, 1200, 700)}) scale(${0.6 + 0.4 * lk})`}><Letter2013 w={460} /></g>}
      {t > sig && <ellipse cx={612} cy={1235} rx={170} ry={60} fill="none" stroke="#c4161c" strokeWidth={8} strokeDasharray={1000} strokeDashoffset={1000 * (1 - lin(t, sig, sig + 0.4, 0, 1))} />}
      {t > quote && (
        <g opacity={lin(t, quote, quote + 0.2, 0, 1)}>
          <rect x={60} y={1330} width={960} height={140} rx={24} fill="#111" opacity={0.92} stroke="#ffcc33" strokeWidth={6} />
          <Txt x={540} y={1425} s={76} fill="#ffcc33">«ما زنده موندیم.»</Txt>
        </g>
      )}
      <DateTag x={540} y={330} k={pop(t, a + 0.1)} text="سال ۲۰۱۳" />
      <Info x={540} y={500} k={pop(t, wn(230))} head="نامه‌ای به پلیسِ سانفرانسیسکو" body="آزمایشِ FBI روی نامه: نتیجه قطعی نبود" />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S21 «هنوزم پرونده‌شون بازه؛ و هیچ‌کس نمی‌دونه اون شب، دریا اونا رو بلعید یا آزادشون کرد.» — the wanted poster
// on the corkboard gets an «OPEN» stamp; then the night sea once more: the little raft drifting into the fog under the
// moon until only a question mark is left.
const S21: React.FC = () => {
  const t = useT();
  const a = cl(21), b = T0, sea = wn(244) - 0.1;
  const fade = lin(t, sea - 0.2, sea + 0.2, 0, 1);
  const lost = lin(t, wn(249) - 0.2, wn(252) + 0.3, 0, 1);
  return (
    <Stage>
      <Defs />
      {fade < 1 && (
        <g opacity={1 - fade}>
          <rect width={W} height={H} fill="#a07a4a" />
          {Array.from({ length: 120 }, (_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 3) * 1920} r={3 + rnd(i + 1) * 4} fill="#8a6a3a" />)}
          <g transform={`translate(${540 - 330} ${640}) rotate(-2)`}>
            <WantedPoster w={660}>{[<Crop key={0} x={0} y={0} w={185} h={231} vy={86} vh={470}><Morris /></Crop>, <Crop key={1} x={0} y={0} w={185} h={231} vy={86} vh={470}><JohnA /></Crop>, <Crop key={2} x={0} y={0} w={185} h={231} vy={86} vh={470}><Clarence /></Crop>]}</WantedPoster>
            <circle cx={330} cy={14} r={16} fill="#c4161c" stroke={INK} strokeWidth={3} />
          </g>
          {t > wn(240) - 0.1 && <Stamp x={700} y={1320} k={pop(t, wn(240) - 0.1, 0.25)} text="پرونده باز است" s={66} rot={-12} />}
          <Info x={540} y={320} k={pop(t, a + 0.15)} head="مارشال‌های آمریکا" body="هنوز دنبالشونن" />
        </g>
      )}
      {fade > 0 && (
        <g opacity={fade}>
          <BG id="s21" stops={[[0, "#02040a"], [0.5, "#0c1426"], [1, "#060a14"]]} />
          <Stars t={t} h={900} />
          <Moon x={540} y={520} r={56} />
          <Bay t={t} y={960} night={1} />
          {Array.from({ length: 16 }, (_, i) => <rect key={i} x={540 - 30 - i * 6 + Math.sin(t * 2 + i) * 14} y={980 + i * 34} width={60 + i * 12} height={6} rx={3} fill="#dfe8ff" opacity={0.35 - i * 0.015} />)}
          <g transform={`translate(${lin(t, sea, b, 380, 640)} ${lin(t, sea, b, 1300, 1160)}) scale(${lin(t, sea, b, 0.7, 0.4)})`} opacity={1 - lost * 0.9}>
            <RaftCrew t={t} />
          </g>
          <Fog t={t} y={1150} o={0.25 + lost * 0.65} />
          <g transform={`translate(540 ${1180}) scale(${pop(t, wn(252) - 0.1, 0.5)})`} opacity={lin(t, wn(252) - 0.1, wn(252) + 0.3, 0, 1)}>
            <circle r={130} fill="#111" opacity={0.75} stroke="#ffcc33" strokeWidth={8} /><Txt x={0} y={62} s={190} fill="#ffcc33">؟</Txt>
          </g>
          <Label x={300} y={760} k={pop(t, wn(249) - 0.05)} text="بلعید؟" s={44} bg="#111" fg="#fff" />
          <Label x={780} y={760} k={pop(t, wn(251) - 0.05)} text="آزاد شدن؟" s={44} bg="#111" />
        </g>
      )}
      <Vignette o={0.55} />
    </Stage>
  );
};

const SCENE_LIST: React.FC[] = [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21];
const SCENES: [number, number, React.FC][] = SCENE_LIST.map((C, k): [number, number, React.FC] => [cl(k), k + 1 < SCENE_LIST.length ? cl(k + 1) : T0, C]);

// ── captions (house look): 1–3 words, the longest in gold; spoken numbers shown as digits ───────────────────────────
type Chunk = { a: number; b: number; words: string[]; key: number };
const MERGE: [number, number, string][] = [[45, 47, "۲۹"], [49, 51, "۳۶"], [68, 68, "۳"], [76, 76, "۲"], [110, 110, "۵۰"], [128, 128, "۳"], [137, 143, "۱۹۶۲،"], [223, 226, "۲۰۱۳،"]];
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

export const V29: React.FC<{ withAudio: boolean }> = ({ withAudio }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => <Sequence key={i} from={fr(a)} durationInFrames={Math.max(1, fr(b) - fr(a))}><SceneStart.Provider value={fr(a) / FPS}><C /></SceneStart.Provider></Sequence>)}
    <Captions />
    {withAudio && <Audio src={staticFile("vo-alc/narration.mp3")} />}
  </AbsoluteFill>
);
export const _v29 = { W, H };
