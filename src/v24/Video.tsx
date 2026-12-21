import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { Batista, BolSoldier, Camilo, Che, Felix, Fidel, Granado } from "../characters/CheCast";
import { Boy, Mother } from "../characters/PutinCast";
import { Crowd, Smoke } from "../v07/props";
import { MajaraLogo } from "../v02/Video";
import { At, Bubble, Cam, Clouds, Counter, Film, Flash, Moon, NameCard, Rays, Sepia, Sky, Stage, Stamp, Stars, Sun, Txt, Vignette, YearCard } from "../v17/Video";
import { Suitcase, WallClock } from "../v23/props";
import {
  AmmoBox, Andes, ArgFlag, ArmoredTrain, BolFlag, Cane, CigarHand, CubaFlag, FingerCard, Fortress, GeoMap, Granma, Guerrillero, INK, Inhaler, Jungle,
  L, MedBag, MexFlag, Norton, Passport, Pen, Peso, Pin, Propliner, RoyalPalm, Route, Schoolhouse, Sierra, Stetho, T, TShirt, Track, fa, proj, routeAt, type View,
} from "./props";
import { AUDIO_LEN, LINES, NAR_END, WORDS } from "./words-insta";

// Video 24 — Che Guevara. Persian narration (Peyman), Gregorian years (not an Iranian subject). Instagram version:
// the follow line + the MajaraStory end card, no sponsor. 1080x1920, 30 fps. Rhythm of the Saddam video (tools/narration/build-che.py).
// One scene per narrated line, cut on the word; WORDS[i][0] = start of word i, LINES[k] = first word of line k.
// The hook line is written at the top, word by word. Vehicles always move nose first (to +x). Caption band y 1490–1670 stays clear.
const W = 1080, H = 1920, FPS = 30;
export const V24_FRAMES = Math.round((AUDIO_LEN + 0.35) * FPS);
const fr = (t: number) => Math.min(V24_FRAMES, Math.round(t * FPS));
const wn = (i: number) => WORDS[i][0];
const we = (i: number) => WORDS[i][1];
const cutN = (n: number) => (n === 0 ? 0 : Math.max(WORDS[n - 1][1] + 0.05, WORDS[n][0] - 0.03));
const cl = (k: number) => cutN(LINES[k]);
const T0 = cutN(NAR_END);
const SceneStart = React.createContext(0);
const useT = () => React.useContext(SceneStart) + useCurrentFrame() / FPS;
const ease = Easing.bezier(0.45, 0, 0.25, 1);
const lin = (t: number, a: number, b: number, v0: number, v1: number) => interpolate(t, [a, Math.max(b, a + 0.01)], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
const lerp = (t: number, a: number, b: number, v0: number, v1: number) => interpolate(t, [a, Math.max(b, a + 0.01)], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
const pop = (t: number, a: number, d = 0.35) => interpolate(t, [a, a + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.back(1.8)) });
const fade = (t: number, a: number, b = a + 0.35) => lin(t, a, b, 0, 1);
const blinkAt = (t: number, seed = 0) => { const k = (t * 30 + seed * 37) % 110; return k < 5 ? 1 - Math.abs(k - 2.5) / 2.5 : 0; };
const talkAt = (t: number) => ((Math.sin(t * 19) + 1) / 2) * (0.6 + 0.4 * Math.sin(t * 7.3));
const shake = (t: number, at: number, d = 0.6, a = 18) => (t > at && t < at + d ? Math.sin(t * 70) * a * (1 - (t - at) / d) : 0);
const run = (t: number, seed = 0, a = 10) => -Math.abs(Math.sin(t * 11 + seed)) * a;

// ── shared bits
const BG: React.FC<{ id: string; stops: [number, string][] }> = ({ id, stops }) => (
  <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{stops.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}</linearGradient></defs><rect x={-300} y={-300} width={W + 600} height={H + 600} fill={`url(#${id})`} /></g>
);
const Floor: React.FC<{ y: number; c: string; c2?: string; boards?: boolean }> = ({ y, c, c2, boards }) => (
  <g>
    <rect x={-300} y={y} width={W + 600} height={H - y + 400} fill={c} />
    {boards && Array.from({ length: 8 }, (_, i) => <path key={i} d={`M -300 ${y + 24 + i * i * 10} H ${W + 300}`} stroke="#000" strokeWidth={2} opacity={0.18} />)}
    {c2 && <rect x={-300} y={y} width={W + 600} height={14} fill={c2} />}
  </g>
);
const Ground: React.FC<{ y: number; c: string; c2: string }> = ({ y, c, c2 }) => (
  <g>
    <path d={`M -300 ${y} Q 300 ${y - 30} 700 ${y - 8} T 1400 ${y - 14} V ${H + 300} H -300 Z`} fill={c} stroke={INK} strokeWidth={5} />
    {Array.from({ length: 22 }, (_, i) => <ellipse key={i} cx={(i * 151) % 1180 - 40} cy={y + 50 + ((i * 67) % 380)} rx={22 + (i % 4) * 9} ry={5} fill={c2} opacity={0.7} />)}
  </g>
);
const Rock: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#8a8274" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -160 0 L -130 -110 L -40 -170 L 60 -150 L 150 -80 L 170 0 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -40 -170 L -10 -60 L 150 -80 M -10 -60 L -130 -110" stroke="#000" strokeWidth={3} opacity={0.25} fill="none" />
  </g>
);
const Bush: React.FC<{ x: number; y: number; s?: number; c?: string; dry?: boolean }> = ({ x, y, s = 1, c = "#4a6a2e", dry }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {dry ? Array.from({ length: 9 }, (_, i) => <path key={i} d={`M 0 0 Q ${(i - 4) * 14} -60 ${(i - 4) * 30} ${-90 - (i % 3) * 30}`} stroke="#7a6a48" strokeWidth={5} fill="none" />)
      : <g><circle cx={-50} cy={-40} r={56} fill={c} stroke={INK} strokeWidth={5} /><circle cx={40} cy={-50} r={64} fill={c} stroke={INK} strokeWidth={5} /><circle cx={0} cy={-90} r={58} fill={c} stroke={INK} strokeWidth={5} /></g>}
  </g>
);
// tracer fire: bright streaks flying in a direction
const Tracers: React.FC<{ t: number; x0: number; y0: number; x1: number; y1: number; n?: number; c?: string; on?: number }> = ({ t, x0, y0, x1, y1, n = 6, c = "#ffd24a", on = 1 }) => on > 0 ? (
  <g opacity={on}>
    {Array.from({ length: n }, (_, i) => {
      const k = (t * 2.4 + i / n) % 1, jy = ((i * 97) % 120) - 60, x = x0 + (x1 - x0) * k, y = y0 + jy + (y1 - y0) * k;
      const dx = (x1 - x0) * 0.06, dy = (y1 - y0) * 0.06;
      return <path key={i} d={`M ${x} ${y} L ${x + dx} ${y + dy}`} stroke={c} strokeWidth={6} strokeLinecap="round" />;
    })}
  </g>
) : null;
const Flare: React.FC<{ x: number; y: number; t: number; seed?: number; s?: number; dir?: 1 | -1 }> = ({ x, y, t, seed = 0, s = 1, dir = 1 }) => (Math.floor(t * 14 + seed) % 3 === 0 ? (
  <g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}>
    <circle r={34} fill="#ffe9a0" opacity={0.45} />
    <path d="M 0 0 L 70 -20 L 46 0 L 80 16 L 34 10 L 44 36 Z" fill="#ffd24a" stroke="#ff8a1a" strokeWidth={3} />
  </g>
) : null);
const Birds: React.FC<{ t: number; t0: number; x: number; y: number; n?: number }> = ({ t, t0, x, y, n = 6 }) => t > t0 ? (
  <g>{Array.from({ length: n }, (_, i) => {
    const k = t - t0, bx = x + (i - n / 2) * 40 + k * (180 + i * 30), by = y - k * (240 + i * 25) + Math.sin(i) * 20, f = Math.sin(t * 22 + i) * 14;
    return <path key={i} d={`M ${bx - 24} ${by + f} Q ${bx - 10} ${by - 8} ${bx} ${by} Q ${bx + 10} ${by - 8} ${bx + 24} ${by + f}`} stroke="#1a1410" strokeWidth={5} fill="none" strokeLinecap="round" />;
  })}</g>
) : null;
const Rain: React.FC<{ t: number; n?: number; o?: number }> = ({ t, n = 70, o = 0.5 }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, i) => { const x = (i * 157) % 1200 - 60, y = ((i * 263 + t * 1600) % 2100) - 100; return <path key={i} d={`M ${x} ${y} l -14 44`} stroke="#cfe0ea" strokeWidth={3} strokeLinecap="round" />; })}</g>
);
const Dust: React.FC<{ x: number; y: number; t: number; t0: number; s?: number; c?: string }> = ({ x, y, t, t0, s = 1, c = "#d8c8a8" }) => {
  const k = lin(t, t0, t0 + 0.9, 0, 1);
  if (k <= 0 || k >= 1) return null;
  return <g opacity={1 - k}>{Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return <circle key={i} cx={x + Math.cos(a) * 160 * k * s} cy={y + Math.sin(a) * 90 * k * s - 40 * k} r={(40 + 60 * k) * s} fill={c} />; })}</g>;
};
const Label: React.FC<{ x: number; y: number; k: number; text: string; bg?: string; fg?: string; s?: number; rot?: number }> = ({ x, y, k, text, bg = "#111", fg = "#ffcc33", s = 54, rot = 0 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
    <rect x={-(text.length * s * 0.29 + 36)} y={-s * 0.88} width={text.length * s * 0.58 + 72} height={s * 1.5} rx={s * 0.36} fill={bg} stroke={fg} strokeWidth={5} opacity={0.95} />
    <Txt x={0} y={s * 0.28} s={s} fill={fg}>{text}</Txt>
  </g>
) : null;
const QMark: React.FC<{ x: number; y: number; k: number; t: number; s?: number }> = ({ x, y, k, t, s = 1 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k * s}) rotate(${Math.sin(t * 5) * 6})`}><Txt x={0} y={80} s={260} fill="#ffcc33" stroke="#000" sw={16}>؟</Txt></g>
) : null;
const Window: React.FC<{ x: number; y: number; w: number; h: number; id: string; night?: boolean; children?: React.ReactNode }> = ({ x, y, w, h, id, night, children }) => (
  <g>
    <defs><clipPath id={id}><rect x={x} y={y} width={w} height={h} /></clipPath></defs>
    <rect x={x} y={y} width={w} height={h} fill={night ? "#14203a" : "#a8cce0"} />
    <g clipPath={`url(#${id})`}>{children}</g>
    <rect x={x} y={y} width={w} height={h} fill="none" stroke="#f4ecdc" strokeWidth={14} />
    <path d={`M ${x + w / 2} ${y} V ${y + h} M ${x} ${y + h * 0.42} H ${x + w}`} stroke="#f4ecdc" strokeWidth={9} />
    <rect x={x - 20} y={y + h} width={w + 40} height={20} fill="#e8dcc4" stroke={INK} strokeWidth={3} />
  </g>
);
const Desk: React.FC<{ x: number; y: number; w?: number; c?: string; children?: React.ReactNode }> = ({ x, y, w = 760, c = "#6a3e22", children }) => (
  <g transform={`translate(${x} ${y})`}>
    {children}
    <rect x={-w / 2 - 14} y={-16} width={w + 28} height={30} rx={4} fill="#7a4a2a" stroke={INK} strokeWidth={5} />
    <path d={`M ${-w / 2} 14 H ${w / 2} L ${w / 2 - 14} 330 H ${-w / 2 + 14} Z`} fill={c} stroke={INK} strokeWidth={5} />
    <rect x={-w / 2 + 40} y={50} width={w / 2 - 80} height={100} rx={6} fill="none" stroke="#4a2a14" strokeWidth={4} />
    <rect x={40} y={50} width={w / 2 - 80} height={100} rx={6} fill="none" stroke="#4a2a14" strokeWidth={4} />
  </g>
);
const Papers: React.FC<{ x: number; y: number; n?: number }> = ({ x, y, n = 6 }) => (
  <g transform={`translate(${x} ${y})`}>{Array.from({ length: n }, (_, i) => <rect key={i} x={-90 + (i % 2) * 6} y={-i * 9 - 12} width={180} height={12} fill={i % 2 ? "#f4efe2" : "#e8e0cc"} stroke={INK} strokeWidth={2} />)}</g>
);
const Fireworks: React.FC<{ t: number; x: number; y: number; t0: number; c: string; r?: number }> = ({ t, x, y, t0, c, r = 170 }) => {
  const k = ((t - t0) % 1.4) / 1.4;
  if (t < t0) return null;
  return <g opacity={1 - k}>{Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2; return <path key={i} d={`M ${x + Math.cos(a) * r * k * 0.5} ${y + Math.sin(a) * r * k * 0.5 + k * k * 40} L ${x + Math.cos(a) * r * k} ${y + Math.sin(a) * r * k + k * k * 60}`} stroke={c} strokeWidth={6} strokeLinecap="round" />; })}</g>;
};
const Havana: React.FC<{ y: number; lit?: number }> = ({ y, lit = 1 }) => (
  <g>
    {/* the Capitolio dome in the middle of low colonial houses */}
    <path d={`M 400 ${y - 230} H 680 V ${y} H 400 Z`} fill="#3a3448" stroke={INK} strokeWidth={4} />
    <path d={`M 470 ${y - 230} Q 540 ${y - 420} 610 ${y - 230} Z`} fill="#4a4458" stroke={INK} strokeWidth={4} />
    <rect x={530} y={y - 450} width={20} height={40} fill="#4a4458" stroke={INK} strokeWidth={3} />
    {Array.from({ length: 7 }, (_, i) => <rect key={i} x={410 + i * 38} y={y - 200} width={14} height={180} fill="#2a2438" />)}
    {[[-40, 170, 160], [120, 140, 230], [250, 150, 180], [700, 160, 200], [850, 150, 150], [980, 160, 220]].map(([x, w, h], i) => (
      <g key={i}>
        <rect x={x} y={y - h} width={w} height={h} fill={["#3a3048", "#342c44", "#40364e"][i % 3]} stroke={INK} strokeWidth={4} />
        {Array.from({ length: 6 }, (_, j) => <rect key={j} x={x + 16 + (j % 3) * (w / 3.2)} y={y - h + 26 + Math.floor(j / 3) * 60} width={22} height={34} fill="#ffd27a" opacity={((i + j) % 3 ? 0.9 : 0.2) * lit} />)}
      </g>
    ))}
  </g>
);
// a Che rig with the stethoscope worn over it (the doctor)
const Doctor: React.FC<{ height?: number; blink?: number; mood?: "smile" | "neutral" | "stern" | "scared" | "sad"; look?: number }> = ({ height = 800, blink, mood, look }) => (
  <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
    <Che variant="student" blink={blink} mood={mood} look={look} height={800} />
    <Stetho />
  </svg>
);

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════
// ── S0 hook «دکتری که دست به اسلحه شد تا انقلاب کنه!» — a clinic on the left, the Cuban jungle on the right; the doctor
// with his stethoscope; at «اسلحه» a flash and he is the guerrilla with a rifle; at «انقلاب» the Cuban flag rises behind him.
const HOOK: [number, boolean][] = [[0, true], [1, false], [2, false], [3, false], [4, true], [5, false], [6, false], [7, true], [8, false]];
const HookTitle: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const lines = [[0, 1, 2, 3], [4, 5, 6], [7, 8]];
  return (
    <AbsoluteFill style={{ alignItems: "flex-end", paddingTop: 245, paddingRight: 70 }}>
      <div style={{ direction: "rtl", fontFamily: FONT_NUM, fontSize: 72, lineHeight: 1.22, textAlign: "right", WebkitTextStroke: "10px #000", paintOrder: "stroke fill", textShadow: "0 5px 0 rgba(0,0,0,0.35)" }}>
        {lines.map((ln, li) => (
          <div key={li} style={{ textAlign: "right" }}>
            {ln.map((i) => {
              const a = wn(HOOK[i][0]) - 0.06, k = Math.min(1, Math.max(0, (t - a) / 0.14));
              return <span key={i} style={{ color: HOOK[i][1] ? "#ffcc33" : "#fff", opacity: k, display: "inline-block", transform: `scale(${0.85 + 0.15 * k})` }}>{WORDS[i][2]}{"\u00a0"}</span>;
            })}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
const S0: React.FC = () => {
  const t = useT();
  const gun = wn(4) - 0.05, rev = wn(7) - 0.05, wipe = lerp(t, gun, gun + 0.45, 0, 1);
  return (
    <AbsoluteFill>
      <Stage>
        <Cam z={lin(t, 0, cl(1), 1.0, 1.08)} cx={540} cy={1150}>
          {/* clinic */}
          <BG id="s0c" stops={[[0, "#dfeaf0"], [1, "#b8ccd8"]]} />
          <rect x={-200} y={1120} width={W + 400} height={60} fill="#c8d8e0" stroke={INK} strokeWidth={4} />
          <g transform="translate(200 700)"><rect x={-90} y={-90} width={180} height={180} rx={14} fill="#fff" stroke={INK} strokeWidth={5} /><rect x={-22} y={-62} width={44} height={124} fill="#d8202a" /><rect x={-62} y={-22} width={124} height={44} fill="#d8202a" /></g>
          <g transform="translate(860 760)"><rect x={-100} y={-140} width={200} height={280} fill="#f4f1ea" stroke={INK} strokeWidth={5} />{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M -70 ${-100 + i * 40} H 70`} stroke="#9ab" strokeWidth={6} />)}<path d="M -70 60 L -30 20 L 0 50 L 40 -10 L 70 20" stroke="#d8202a" strokeWidth={6} fill="none" /></g>
          <Floor y={1180} c="#d8dfe2" boards />
          {/* the jungle and the dusk wipe in from the right at «اسلحه» */}
          <g style={{ clipPath: `inset(0 0 0 ${(1 - wipe) * 100}%)` }}>
            <BG id="s0j" stops={[[0, "#2a1a3a"], [0.45, "#b8442a"], [0.75, "#e8843a"], [1, "#e8843a"]]} />
            <Sun x={760} y={900} r={130} c="#ffcf6a" />
            <Sierra y={1250} c="#3a4a2e" c2="#2a3a22" />
            {t > rev && <g transform={`translate(0 ${lerp(t, rev, rev + 0.6, 500, 0)})`}><path d="M 120 1200 V 640" stroke="#5a4030" strokeWidth={12} /><CubaFlag x={126} y={640} w={270} t={t} /></g>}
            <Jungle y={1300} t={t} c="#2a4a22" c2="#1e3a1a" n={8} />
            <Ground y={1300} c="#5a4a30" c2="#4a3a24" />
            {t > rev && <Rays x={540} y={900} t={t} c="#ffe2a0" o={0.25 * fade(t, rev)} />}
          </g>
          <ellipse cx={540} cy={1480} rx={320} ry={26} fill="#000" opacity={0.35} />
          {t < gun + 0.1
            ? <At x={540} y={1480} h={1000}><Doctor blink={blinkAt(t, 1)} mood="smile" look={t > 0.9 ? 0.3 : 0} /></At>
            : <At x={540} y={1480} h={1000}><Che variant="guerrilla" rifle blink={blinkAt(t, 2)} mood="stern" /></At>}
          <Vignette o={0.4} />
        </Cam>
        <Flash t={t} at={gun} d={0.3} />
      </Stage>
      <HookTitle />
    </AbsoluteFill>
  );
};

// ── S1 «اسمش ارنستو گوارا بود؛ متولدِ ۱۹۲۸، آرژانتین.» — South America; Argentina fills light blue, a pin on Rosario.
const SA: View = { lon0: -62, lat0: -22, k: 21, cx: 560, cy: 880 };
const S1: React.FC = () => {
  const t = useT();
  const a = cl(1), z = lerp(t, a, a + 4.2, 1, 1.5);
  const arg = fade(t, wn(21) - 0.15, wn(21) + 0.3);
  const [rx, ry] = proj(SA, -60.65, -32.95);
  return (
    <Stage>
      <Cam z={z} cx={rx} cy={ry - 60}>
        <GeoMap v={SA} id="s1sea" fill={{ AR: arg > 0 ? `rgba(116,172,223,${0.25 + arg * 0.75})` : "#e8dcbc" }} />
        <g opacity={0.5}><T x={proj(SA, -55, -10)[0]} y={proj(SA, -55, -10)[1]} s={34} fill="#6a5a4a">برزیل</T><T x={proj(SA, -64.5, -17)[0]} y={proj(SA, -64.5, -17)[1]} s={26} fill="#6a5a4a">بولیوی</T><T x={proj(SA, -71, -27)[0]} y={proj(SA, -71, -27)[1]} s={24} fill="#6a5a4a" rot={-80}>شیلی</T></g>
        {arg > 0 && <g opacity={arg}><T x={proj(SA, -65, -38)[0]} y={proj(SA, -65, -38)[1]} s={40} fill="#1d3a6a">آرژانتین</T></g>}
        <Pin x={rx} y={ry} k={pop(t, wn(13) - 0.1)} label="روزاریو" side={1} s={0.75} />
      </Cam>
      <NameCard x={540} y={330} k={pop(t, wn(10) - 0.1)} name="ارنستو گوارا" />
      <YearCard x={540} y={1290} k={pop(t, wn(14) - 0.1)} text={fa(1928)} s={0.9} />
      {arg > 0 && <g transform={`translate(830 470) scale(${pop(t, wn(21) - 0.1)})`}><path d="M -110 -40 V 170" stroke="#5a4030" strokeWidth={8} /><ArgFlag x={-106} y={-40} w={210} /></g>}
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S2 «از بچگی آسم داشت.» — night; the boy wheezing in bed, his mother squeezing the old rubber-bulb inhaler for him.
const S2: React.FC = () => {
  const t = useT();
  const sq = (Math.sin(t * 5) + 1) / 2;
  return (
    <Stage>
      <Cam z={lin(t, cl(2), cl(3), 1.02, 1.1)} cx={540} cy={1100}>
        <BG id="s2w" stops={[[0, "#2a3048"], [1, "#3a3a52"]]} />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${i * 96} 0 V 1150`} stroke="#4a4a66" strokeWidth={12} opacity={0.5} />)}
        <Window x={640} y={330} w={300} h={380} id="s2win" night><Stars n={20} /><Moon x={790} y={430} r={34} /></Window>
        <Floor y={1150} c="#5a3e2a" boards />
        {/* bed with the boy sitting up (a shorter rig cut by the blanket) */}
        <rect x={120} y={900} width={30} height={420} fill="#6a4a2a" stroke={INK} strokeWidth={5} />
        <defs><clipPath id="s2cut"><rect x={-100} y={-100} width={1300} height={1150} /></clipPath></defs>
        <g clipPath="url(#s2cut)" transform={`translate(0 ${Math.sin(t * 6) * 4})`}><At x={420} y={1520} h={820}><Che variant="student" mood="sad" blink={blinkAt(t, 1)} /></At></g>
        <path d="M 140 1050 Q 420 1000 760 1050 L 780 1300 L 140 1300 Z" fill="#e8e0d0" stroke={INK} strokeWidth={6} />
        <path d="M 150 1100 Q 450 1060 770 1100" stroke="#c8bca8" strokeWidth={6} fill="none" />
        <rect x={140} y={1290} width={650} height={40} fill="#7a5a3a" stroke={INK} strokeWidth={5} />
        <rect x={180} y={930} width={180} height={110} rx={30} fill="#fff" stroke={INK} strokeWidth={5} />
        {/* breath puffs + the wheeze */}
        {Array.from({ length: 4 }, (_, i) => { const k = (t * 1.4 + i / 4) % 1; return <ellipse key={i} cx={470 + k * 120} cy={760 - k * 60} rx={16 + k * 30} ry={10 + k * 16} fill="#fff" opacity={(1 - k) * 0.35} />; })}
        <At x={830} y={1480} h={980}><Mother mood="scared" blink={blinkAt(t, 3)} /></At>
        <Inhaler x={600} y={830} s={1.1} squeeze={sq} />
        <rect x={-200} y={-200} width={W + 400} height={H + 400} fill="#0a1030" opacity={0.18} />
      </Cam>
      <Label x={540} y={360} k={pop(t, wn(24) - 0.1)} text="آسم" bg="#c4161c" fg="#fff" s={74} />
      <Sepia o={0.1} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S3 «پزشکی خوند؛ و با یه دوستش، سوارِ یه موتورِ قراضه، کلِ آمریکای جنوبی رو گشت.» — the medical school; then
// Ernesto and Alberto Granado on the 1939 Norton «La Poderosa» on an Andes road; then their 1952 route over the map.
const TRIP: [number, number][] = [[-58.4, -34.6], [-57.6, -38.0], [-62.3, -38.7], [-71.0, -40.2], [-72.6, -38.7], [-71.6, -33.0], [-70.4, -23.6], [-68.9, -22.3], [-70.3, -18.5], [-71.97, -13.5], [-77.0, -12.05], [-73.5, -4.5], [-71.2, -3.9], [-69.9, -4.2], [-74.1, 4.6], [-72.5, 7.9], [-66.9, 10.5]];
const S3: React.FC = () => {
  const t = useT();
  const bA = wn(28) - 0.05, bB = wn(36) - 0.05;
  if (t < bA) {
    return (
      <Stage>
        <Cam z={lin(t, cl(3), bA, 1, 1.06)} cx={540} cy={1100}>
          <BG id="s3u" stops={[[0, "#8ab8d8"], [1, "#d8e8f0"]]} />
          {/* the faculty of medicine, Buenos Aires: columns and a pediment */}
          <path d="M 60 560 L 540 380 L 1020 560 Z" fill="#e8e0cc" stroke={INK} strokeWidth={6} />
          <rect x={80} y={560} width={920} height={40} fill="#d8ccb4" stroke={INK} strokeWidth={5} />
          {Array.from({ length: 8 }, (_, i) => <g key={i}><rect x={110 + i * 116} y={600} width={60} height={560} fill="#f0e8d6" stroke={INK} strokeWidth={5} />{Array.from({ length: 4 }, (_, j) => <path key={j} d={`M ${122 + i * 116 + j * 12} 610 V 1150`} stroke="#c8bca4" strokeWidth={3} />)}</g>)}
          <T x={540} y={520} s={40} fill="#5a4a3a">FACULTAD DE MEDICINA</T>
          <Floor y={1160} c="#bcae94" c2="#a89a80" />
          <ellipse cx={540} cy={1480} rx={300} ry={24} fill="#000" opacity={0.3} />
          <At x={540} y={1480} h={1000}><Doctor blink={blinkAt(t, 1)} mood="smile" /></At>
        </Cam>
        {/* the diploma */}
        <g transform={`translate(820 1100) rotate(-8) scale(${pop(t, wn(26) + 0.05)})`}>
          <rect x={-150} y={-100} width={300} height={200} fill="#f4ead0" stroke={INK} strokeWidth={5} />
          <T x={0} y={-40} s={34} fill="#5a3a1a">دکترای پزشکی</T>
          <T x={0} y={10} s={44} fill="#5a3a1a">{fa(1953)}</T>
          <circle cx={100} cy={60} r={30} fill="#c4161c" stroke={INK} strokeWidth={4} />
          <path d="M 90 80 L 80 130 L 100 115 L 110 132 L 112 84" fill="#c4161c" stroke={INK} strokeWidth={3} />
        </g>
        <Vignette o={0.35} />
      </Stage>
    );
  }
  if (t < bB) {
    // the road through the Andes: the bike holds the middle, the world scrolls past to the left (they ride forward, to +x)
    const sc = (t - bA) * 260;
    return (
      <Stage>
        <BG id="s3s" stops={[[0, "#6aa8d8"], [1, "#e8d8c0"]]} />
        <Sun x={860} y={380} r={90} />
        <Clouds t={t} y={300} speed={30} o={0.85} />
        <g transform={`translate(${-(sc * 0.15) % 1180} 0)`}><Andes y={1160} /><g transform="translate(1180 0)"><Andes y={1160} /></g></g>
        <rect x={-100} y={1150} width={W + 200} height={800} fill="#c8a878" />
        <path d="M -100 1270 H 1180 V 1460 H -100 Z" fill="#8a7a62" stroke={INK} strokeWidth={4} />
        {Array.from({ length: 14 }, (_, i) => <rect key={i} x={((i * 160 - sc) % 2240 + 2240) % 2240 - 300} y={1360} width={80} height={10} fill="#e8dcc4" />)}
        {Array.from({ length: 8 }, (_, i) => { const x = ((i * 300 - sc * 1.4) % 2400 + 2400) % 2400 - 300; return <g key={i}><Rock x={x} y={1490} s={0.35} /><Bush x={x + 150} y={1250} s={0.5} dry /></g>; })}
        <Norton x={560} y={1440} s={1.25} t={t}>
          {/* the two riders sit on the saddle (rigs cut at the hips) and their legs reach the footpegs */}
          <defs><clipPath id="s3hip"><rect x={-700} y={-1200} width={1400} height={1012} /></clipPath></defs>
          <g clipPath="url(#s3hip)">
            <At x={-170} y={-40} h={560}><Granado mood="smile" blink={blinkAt(t, 3)} /></At>
            <At x={-60} y={-30} h={570}><Che variant="rider" blink={blinkAt(t, 1)} /></At>
          </g>
          <path d="M -90 -200 L -20 -120 L 20 -90" stroke="#3a3a4a" strokeWidth={26} strokeLinecap="round" fill="none" />
          <path d="M -200 -200 L -130 -120 L -100 -80" stroke="#4a3e34" strokeWidth={26} strokeLinecap="round" fill="none" />
          <path d="M 20 -340 L 110 -290" stroke="#6a4a2e" strokeWidth={22} strokeLinecap="round" />
        </Norton>
        <Label x={540} y={420} k={pop(t, wn(34) - 0.1)} text="موتور نورتون ۱۹۳۹" s={50} />
        <Vignette o={0.35} />
      </Stage>
    );
  }
  // the route over the map; the little bike rides along it, always facing where it goes
  const v: View = { lon0: -68, lat0: -14, k: 26, cx: 560, cy: 900 };
  const pts = TRIP.map(([lo, la]) => proj(v, lo, la));
  const k = lin(t, bB, cl(4) - 0.1, 0, 1), tip = routeAt(pts, k);
  const left = tip.ang > 90 || tip.ang < -90;
  return (
    <Stage>
      <Cam z={1} cx={540} cy={900}>
        <GeoMap v={v} id="s3sea" fill={{ AR: "#cfe0f0", CL: "#f0dcc8", PE: "#e8d4b8", CO: "#f0e4b8", VE: "#e8d0c0" }} />
        <Route pts={pts} k={k} w={9} />
        {pts.map(([x, y], i) => i === 0 || i === pts.length - 1 ? <circle key={i} cx={x} cy={y} r={12} fill="#c4161c" stroke="#fff" strokeWidth={4} /> : null)}
        <g transform={`translate(${tip.x} ${tip.y}) rotate(${left ? tip.ang + 180 : tip.ang}) scale(${left ? -1 : 1} 1)`}><Norton x={0} y={20} s={0.16} t={t} /></g>
        <T x={pts[0][0] + 90} y={pts[0][1] + 60} s={34} fill={INK}>بوئنوس آیرس</T>
        <T x={pts[pts.length - 1][0] + 20} y={pts[pts.length - 1][1] - 30} s={34} fill={INK}>کاراکاس</T>
      </Cam>
      <YearCard x={540} y={330} k={pop(t, bB)} text={fa(1952)} s={0.8} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S4 «فقر و بیماری‌ای که دید، عوضش کرد.» — a poor Andean village of adobe huts; barefoot children, a sick mother;
// Ernesto watches, and at «عوضش کرد» the camera closes in on his face, which hardens.
const Hut: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -160 0 V -200 H 160 V 0 Z" fill="#a8825a" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M -160 ${-30 - i * 36} H 160`} stroke="#8a6a46" strokeWidth={3} />)}
    <path d="M -190 -190 L 0 -290 L 190 -190 Z" fill="#c8a85a" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-170 + i * 42} -196 l 10 24`} stroke="#9a7a3a" strokeWidth={4} />)}
    <rect x={-40} y={-120} width={80} height={120} fill="#3a2a1e" stroke={INK} strokeWidth={5} />
  </g>
);
const S4: React.FC = () => {
  const t = useT();
  const ch = wn(46) - 0.1, z = lerp(t, ch, ch + 0.6, 1, 1.9);
  return (
    <Stage>
      <Cam z={z} cx={830} cy={760}>
        <BG id="s4s" stops={[[0, "#9ab0c0"], [1, "#d8ccb8"]]} />
        <Andes y={1000} />
        <Hut x={170} y={1180} s={1.1} /><Hut x={560} y={1150} s={0.9} />
        <Ground y={1180} c="#a8906a" c2="#8a7452" />
        <path d="M 40 1230 Q 80 1180 120 1230" stroke="#5a4a3a" strokeWidth={5} fill="none" />
        <At x={170} y={1460} h={820}><Mother mood="scared" blink={blinkAt(t, 2)} /></At>
        <At x={360} y={1470} h={560}><Boy seed={1} mood="scared" blink={blinkAt(t, 4)} /></At>
        <At x={520} y={1475} h={500}><Boy seed={2} mood="neutral" blink={blinkAt(t, 5)} /></At>
        {/* coughing puffs from the mother */}
        {Array.from({ length: 3 }, (_, i) => { const k = (t * 1.8 + i / 3) % 1; return <circle key={i} cx={230 + k * 60} cy={860 - k * 40} r={10 + k * 16} fill="#fff" opacity={(1 - k) * 0.5} />; })}
        <At x={830} y={1480} h={1000}><Che variant="rider" mood={t > ch + 0.2 ? "stern" : "sad"} blink={blinkAt(t, 1)} look={-0.5} /></At>
      </Cam>
      <Sepia o={0.12} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S5 «توی مکزیک، با یه وکیلِ جوونِ کوبایی آشنا شد: فیدل کاسترو.» — Mexico City, 1955, a small flat at night; the
// Mexican flag, a window on the Palacio de Bellas Artes; Fidel walks in and they shake hands.
const S5: React.FC = () => {
  const t = useT();
  const fx = lerp(t, wn(50) - 0.2, wn(55), 1200, 700), hs = pop(t, wn(55));
  return (
    <Stage>
      <Cam z={lin(t, cl(5), cl(6), 1, 1.07)} cx={540} cy={1050}>
        <BG id="s5w" stops={[[0, "#6a4a3a"], [1, "#8a5e44"]]} />
        {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${i * 84} 0 V 1170`} stroke="#7a5442" strokeWidth={14} opacity={0.5} />)}
        <Window x={120} y={300} w={360} h={440} id="s5win" night>
          <Stars n={18} />
          <path d="M 170 740 V 600 Q 300 470 430 600 V 740 Z" fill="#3a3a52" />
          <path d="M 240 560 Q 300 470 360 560 Z" fill="#c8a05a" stroke={INK} strokeWidth={3} />
          {Array.from({ length: 8 }, (_, i) => <rect key={i} x={140 + i * 42} y={680} width={14} height={20} fill="#ffd27a" />)}
        </Window>
        <g transform="translate(640 380)"><path d="M 0 -10 V 340" stroke="#5a4030" strokeWidth={8} /><MexFlag x={6} y={-10} w={260} /></g>
        {/* papel picado garland */}
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${560 + i * 56} 230 h 50 v 50 l -25 14 l -25 -14 Z`} fill={["#e84a6a", "#f6b40e", "#4ab8a0", "#8a5ac8"][i % 4]} stroke={INK} strokeWidth={2} />)}
        <path d="M 540 230 Q 800 260 1080 230" stroke={INK} strokeWidth={3} fill="none" />
        <Floor y={1170} c="#6a4a30" boards />
        <At x={330} y={1480} h={980}><Che variant="rider" mood="smile" blink={blinkAt(t, 1)} look={0.4} /></At>
        <g transform={`translate(${fx - 700} ${Math.abs(Math.sin(t * 9)) * (fx > 702 ? -8 : 0)})`}><At x={760} y={1480} h={1040}><Fidel mood="smile" cigar={false} blink={blinkAt(t, 2)} talk={t > wn(55) ? talkAt(t) * 0.6 : 0} look={-0.4} /></At></g>
        {hs > 0 && <g transform={`translate(545 1000) scale(${hs})`}>
          <circle r={110} fill="#ffcc33" opacity={0.3} />
          <path d="M -230 40 L -70 -10 L -60 50 L -220 100 Z" fill="#7a4a2a" stroke={INK} strokeWidth={5} />
          <path d="M 230 40 L 70 -10 L 60 50 L 220 100 Z" fill="#5f6a3e" stroke={INK} strokeWidth={5} />
          <path d="M -76 -14 Q -10 -40 40 -20 Q 70 0 60 30 Q 10 56 -70 50 Z" fill="#e8bc94" stroke={INK} strokeWidth={5} />
          <path d="M 76 -6 Q 20 -30 -30 -8 Q -50 10 -30 34 Q 20 50 70 44 Z" fill="#d8a880" stroke={INK} strokeWidth={5} />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-20 + i * 16} -16 q 8 18 0 36`} stroke={INK} strokeWidth={3} fill="none" />)}
          {[-1, 1].map((d) => <path key={d} d={`M ${d * 120} -90 l ${d * 30} -30 M ${d * 140} -50 l ${d * 40} -10`} stroke="#ffcc33" strokeWidth={8} strokeLinecap="round" />)}
        </g>}
      </Cam>
      <Label x={290} y={300} k={pop(t, wn(49) - 0.1)} text={`مکزیک، ${fa(1955)}`} s={46} />
      <NameCard x={540} y={1290} k={pop(t, wn(57) - 0.1)} name="فیدل کاسترو" sub="وکیل جوان کوبایی" />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S6 «سالِ ۱۹۵۶، هشتاد و دو نفر با یه قایقِ کوچیک رفتن کوبا، تا دیکتاتورش، باتیستا، رو سرنگون کنن.» — the Granma,
// built for 12, carrying 82 men through a stormy night sea; then the route from Tuxpan to Cuba; then Batista in his palace.
const CARIB: View = { lon0: -86, lat0: 21, k: 46, cx: 540, cy: 860 };
const S6: React.FC = () => {
  const t = useT();
  const bA = wn(75) - 0.05, bB = wn(77) - 0.05;
  if (t < bA) {
    const sc = (t - cl(6)) * 240;
    return (
      <Stage>
        <Cam z={lin(t, cl(6), bA, 1, 1.08)} cx={540} cy={1100}>
          <BG id="s6n" stops={[[0, "#0a1220"], [1, "#24384e"]]} />
          <Stars n={20} o={0.5} />
          <Moon x={200} y={360} r={50} />
          <Clouds t={t} y={480} color="#3a4a5a" o={0.8} speed={40} />
          {/* waves scroll left: the yacht sails forward, to the right */}
          {Array.from({ length: 6 }, (_, r) => (
            <path key={r} d={Array.from({ length: 14 }, (_, i) => { const x = i * 120 - ((sc * (0.6 + r * 0.15)) % 120) - 120, y = 1000 + r * 70; return `${i ? "L" : "M"} ${x} ${y + Math.sin(t * 2 + i + r) * 16} Q ${x + 60} ${y - 40 + Math.sin(t * 2 + i) * 10} ${x + 120} ${y + Math.sin(t * 2 + i + 1 + r) * 16}`; }).join(" ") + ` V 2200 H -300 Z`}
              fill={["#24425a", "#1f3a50", "#1b3448", "#172e40", "#132838", "#0f2230"][r]} stroke="#4a7090" strokeWidth={3} />
          ))}
          <Granma x={560} y={1120} s={1.15} t={t} night />
          {Array.from({ length: 5 }, (_, r) => <path key={r} d={Array.from({ length: 14 }, (_, i) => { const x = i * 120 - ((sc * 1.6) % 120) - 120, y = 1220 + r * 60; return `${i ? "L" : "M"} ${x} ${y + Math.sin(t * 2.4 + i + r) * 18} Q ${x + 60} ${y - 46} ${x + 120} ${y + Math.sin(t * 2.4 + i + 1) * 18}`; }).join(" ") + " V 2200 H -300 Z"} fill={["#14304a", "#112a40", "#0e2436", "#0b1e2e", "#081826"][r]} stroke="#3a6080" strokeWidth={3} />)}
          <Rain t={t} n={50} o={0.35} />
        </Cam>
        <YearCard x={540} y={340} k={pop(t, wn(60) - 0.1)} text={fa(1956)} s={0.85} dark />
        <Counter x={540} y={600} k={pop(t, wn(67) - 0.1)} value={`${fa(82)} نفر`} label={`قایقی برای ${fa(12)} نفر`} s={0.8} />
        <Vignette o={0.5} />
      </Stage>
    );
  }
  if (t < bB) {
    const a = proj(CARIB, -97.4, 20.95), b = proj(CARIB, -77.68, 19.85);
    const pts: [number, number][] = [a, proj(CARIB, -95.5, 21.9), proj(CARIB, -90, 22.6), proj(CARIB, -86.2, 21.6), proj(CARIB, -84.6, 19.4), proj(CARIB, -80.5, 18.9), b];
    const k = lin(t, bA, bB - 0.1, 0, 1), tip = routeAt(pts, k);
    return (
      <Stage>
        <GeoMap v={CARIB} id="s6sea" fill={{ CU: "#f0c8b0", MX: "#cfe0c4" }} />
        <T x={proj(CARIB, -101, 25)[0]} y={proj(CARIB, -101, 25)[1]} s={44} fill="#4a5a3a">مکزیک</T>
        <T x={proj(CARIB, -79.5, 22.3)[0]} y={proj(CARIB, -79.5, 22.3)[1]} s={44} fill="#8a3a2a">کوبا</T>
        <Route pts={pts} k={k} w={10} />
        <g transform={`translate(${tip.x} ${tip.y}) rotate(${tip.ang})`}><Granma x={0} y={14} s={0.13} t={t} men={0} /></g>
        <Pin x={a[0]} y={a[1]} k={1} label="توکسپان" side={1} s={0.6} />
        <Pin x={b[0]} y={b[1]} k={pop(t, bB - 0.3)} c="#2a6a3a" s={0.6} />
        <Vignette o={0.35} />
      </Stage>
    );
  }
  const tgt = pop(t, wn(81) - 0.1);
  return (
    <Stage>
      <Cam z={lin(t, bB, cl(7), 1, 1.08)} cx={540} cy={1000}>
        <BG id="s6p" stops={[[0, "#5a1a1a"], [1, "#8a3a2a"]]} />
        {/* the Presidential Palace hall: red curtains, gold frames */}
        {[-20, 860].map((x, i) => <path key={i} d={`M ${x} 0 Q ${x + 120} 600 ${x + 40} 1180 H ${x + 240} Q ${x + 170} 600 ${x + 240} 0 Z`} fill="#a8242a" stroke={INK} strokeWidth={5} />)}
        <rect x={300} y={260} width={480} height={360} fill="#d8b25a" stroke={INK} strokeWidth={6} />
        <rect x={330} y={290} width={420} height={300} fill="#2a4a3a" />
        <CubaFlag x={360} y={340} w={360} t={t} />
        <Floor y={1180} c="#c8b48a" c2="#a89068" />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${i * 220 - 100} 1180 L ${i * 260 - 300} 1920`} stroke="#a89068" strokeWidth={4} />)}
        <ellipse cx={540} cy={1480} rx={300} ry={24} fill="#000" opacity={0.3} />
        <At x={540} y={1480} h={1020}><Batista mood="smile" blink={blinkAt(t, 1)} /></At>
      </Cam>
      <Stamp x={540} y={1170} k={pop(t, wn(78) - 0.05, 0.3)} text="دیکتاتور" s={80} rot={-8} />
      {tgt > 0 && <g transform={`translate(540 800) scale(${tgt}) rotate(${t * 40})`} opacity={0.9}>
        <circle r={300} fill="none" stroke="#ff3a2a" strokeWidth={10} /><circle r={200} fill="none" stroke="#ff3a2a" strokeWidth={6} />
        <path d="M -340 0 H -150 M 150 0 H 340 M 0 -340 V -150 M 0 150 V 340" stroke="#ff3a2a" strokeWidth={10} />
      </g>}
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S7 «ارتش منتظرشون بود؛ کمتر از بیست نفر زنده موندن.» — Alegría de Pío, 5 Dec 1956: the exhausted rebels rest by a
// cane field; Batista's soldiers rise out of the cane and open fire; a plane strafes; the counter falls from 82 to under 20.
const S7: React.FC = () => {
  const t = useT();
  const up = wn(83) - 0.05, fire = wn(84), cnt = wn(86) - 0.1;
  const rise = lerp(t, up, up + 0.5, 140, 0), sh = shake(t, fire, 2.5, 10);
  const duck = lerp(t, fire + 0.1, fire + 0.6, 0, 120);
  return (
    <Stage>
      <g transform={`translate(${sh} ${sh * 0.5})`}>
        <Cam z={lin(t, cl(7), cl(8), 1, 1.08)} cx={540} cy={1100}>
          <BG id="s7s" stops={[[0, "#e8b870"], [1, "#f4dcaa"]]} />
          <Sun x={240} y={480} r={100} c="#fff0c0" />
          <Sierra y={980} c="#7a8a5a" c2="#6a7a4a" />
          {/* the plane comes over from the left, nose first */}
          {t > fire && <Propliner x={lin(t, fire, cl(8), -400, 1500)} y={380} s={0.55} t={t} c="#5a6a3a" label="FAEC" />}
          {/* cane, and the soldiers rising out of it */}
          {Array.from({ length: 9 }, (_, i) => <Cane key={i} x={i * 140 - 30} y={1060} h={360} t={t} seed={i} />)}
          <g transform={`translate(0 ${rise})`}>
            {[[160, 0], [420, 1], [700, 2], [930, 0]].map(([x, s], i) => (
              <g key={i}>
                <At x={x} y={1240} h={560}><BolSoldier seed={s} mood="stern" blink={blinkAt(t, i)} /></At>
                {t > fire && <Flare x={x + 110} y={1000} t={t} seed={i} s={1.2} />}
              </g>
            ))}
          </g>
          {Array.from({ length: 10 }, (_, i) => <Cane key={i} x={i * 120 - 60} y={1200} h={300} t={t} seed={i + 4} />)}
          <Ground y={1210} c="#a8885a" c2="#8a6e44" />
          <Tracers t={t} x0={300} y0={1020} x1={700} y1={1500} n={7} on={t > fire ? 1 : 0} />
          <Tracers t={t + 0.3} x0={900} y0={1000} x1={500} y1={1500} n={6} on={t > fire ? 1 : 0} />
          {/* the resting rebels drop flat */}
          <g transform={`translate(0 ${duck})`}>
            <At x={250} y={1480} h={700}><Camilo mood={t > fire ? "scared" : "neutral"} blink={blinkAt(t, 3)} /></At>
            <At x={540} y={1490} h={740}><Che variant="guerrilla" rifle={false} mood={t > fire ? "scared" : "neutral"} blink={blinkAt(t, 1)} /></At>
            <At x={830} y={1480} h={720}><Fidel mood={t > fire ? "scared" : "stern"} cigar={false} blink={blinkAt(t, 2)} /></At>
          </g>
          {t > fire && Array.from({ length: 6 }, (_, i) => { const k = ((t - fire) * 1.5 + i / 6) % 1; return <circle key={i} cx={200 + i * 150} cy={1440 - k * 120} r={20 + k * 40} fill="#c8b48e" opacity={(1 - k) * 0.7} />; })}
        </Cam>
      </g>
      <Flash t={t} at={fire} d={0.2} color="#fff4c0" />
      <Counter x={540} y={340} k={pop(t, cnt)} value={t > cnt + 0.6 ? `کمتر از ${fa(20)}` : fa(82)} label="نفر" s={0.8} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S8 «وسطِ تیراندازی، باید کدوم رو انتخاب می‌کرد؛ کیفِ دارو، یا جعبه‌ی فشنگ؟» — Che crouched in the cane with bullets
// flying; in front of him the doctor's bag and a box of ammunition; each lights up when it is named.
const S8: React.FC = () => {
  const t = useT();
  const m = fade(t, wn(99) - 0.1), a = fade(t, wn(102) - 0.1);
  const look = t < wn(99) - 0.1 ? 0 : t < wn(102) - 0.1 ? -0.7 : 0.7;
  return (
    <Stage>
      <Cam z={lin(t, cl(8), cl(9), 1, 1.12)} cx={540} cy={1150}>
        <BG id="s8s" stops={[[0, "#c87a3a"], [1, "#e8b870"]]} />
        <Sierra y={900} c="#6a6a4a" c2="#5a5a3a" mist />
        {Array.from({ length: 9 }, (_, i) => <Cane key={i} x={i * 140 - 30} y={1150} h={520} t={t} seed={i} dark />)}
        <Tracers t={t} x0={-100} y0={700} x1={1200} y1={820} n={8} />
        <Tracers t={t + 0.4} x0={1200} y0={950} x1={-100} y1={880} n={5} c="#ffb04a" />
        <Ground y={1180} c="#8a6e44" c2="#6a5432" />
        {Array.from({ length: 5 }, (_, i) => { const k = (t * 1.3 + i / 5) % 1; return <circle key={i} cx={100 + i * 220} cy={1200 - k * 100} r={14 + k * 30} fill="#c8b48e" opacity={(1 - k) * 0.6} />; })}
        <g transform={`translate(0 ${Math.sin(t * 8) * 3})`}><At x={540} y={1560} h={1000}><Che variant="guerrilla" rifle={false} mood="scared" blink={blinkAt(t, 1)} look={look} /></At></g>
        <MedBag x={250} y={1330} s={1.05} glow={m * (0.6 + 0.4 * Math.sin(t * 6))} />
        <AmmoBox x={830} y={1340} s={1.05} glow={a * (0.6 + 0.4 * Math.sin(t * 6))} />
      </Cam>
      <Label x={260} y={1050} k={pop(t, wn(99) - 0.1)} text="کیف دارو" bg="#fff" fg="#c4161c" s={50} />
      <Label x={820} y={1050} k={pop(t, wn(102) - 0.1)} text="جعبه‌ی فشنگ" bg="#2a2a1a" fg="#ffcc33" s={50} />
      <QMark x={540} y={430} k={pop(t, wn(103))} t={t} s={0.9} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S9 «فشنگ رو برداشت؛ و از اون روز، دیگه دکتر نبود.» — he takes the ammunition box and runs on into the smoke; the
// doctor's bag stays behind in the dust; the stethoscope lies on the ground and the word «دکتر» is struck out.
const S9: React.FC = () => {
  const t = useT();
  const grab = wn(104) + 0.15, go = wn(107) - 0.1;
  const cx = lerp(t, go, cl(10), 540, 860);
  return (
    <Stage>
      <Cam z={lin(t, cl(9), cl(10), 1, 1.06)} cx={540} cy={1150}>
        <BG id="s9s" stops={[[0, "#b8642a"], [1, "#e0a060"]]} />
        <Sierra y={900} c="#6a6a4a" c2="#5a5a3a" mist />
        <Smoke x={300} y={1100} t={t} s={1.2} color="#6a5a4a" o={0.5} />
        {Array.from({ length: 9 }, (_, i) => <Cane key={i} x={i * 140 - 30} y={1150} h={480} t={t} seed={i} dark />)}
        <Ground y={1180} c="#8a6e44" c2="#6a5432" />
        <MedBag x={230} y={1350} s={0.95} />
        <g transform="translate(420 1440) rotate(-10)"><path d="M -70 0 Q -40 -60 0 -10 Q 40 40 80 -20" stroke="#2a2a2a" strokeWidth={8} fill="none" /><circle cx={84} cy={-24} r={14} fill="#c8c8c0" stroke={INK} strokeWidth={3} /></g>
        <g transform={`translate(${cx - 540} ${t > go ? run(t, 0, 14) : 0})`}>
          <At x={540} y={1490} h={1000}><Che variant="guerrilla" rifle={t > go} mood="stern" blink={blinkAt(t, 1)} /></At>
          <AmmoBox x={lerp(t, wn(104) - 0.1, grab, 830, 650)} y={lerp(t, wn(104) - 0.1, grab, 1340, 1060)} s={0.7} rot={lerp(t, wn(104) - 0.1, grab, 0, -10)} />
        </g>
        <Dust x={230} y={1380} t={t} t0={go} />
      </Cam>
      <g transform={`translate(540 380) scale(${pop(t, wn(111) - 0.1)})`}>
        <rect x={-170} y={-80} width={340} height={130} rx={20} fill="#fff" stroke={INK} strokeWidth={6} />
        <Txt x={0} y={22} s={80} fill={INK}>دکتر</Txt>
        <path d={`M -150 -10 L ${-150 + 300 * lin(t, wn(112), wn(112) + 0.3, 0, 1)} -10`} stroke="#c4161c" strokeWidth={14} strokeLinecap="round" />
      </g>
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S10 «بهش می‌گفتن «چه»، یه کلمه‌ی آرژانتینی، یعنی «رفیق».» — a campfire in the Sierra Maestra at night: Camilo calls
// out «چه!», Che laughs; the word is explained beside the Argentine flag.
const Fire: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={-60} r={260} fill="#ffb04a" opacity={0.18} />
    {[-50, 0, 50].map((dx, i) => <path key={i} d={`M ${dx - 40} 0 Q ${dx - 30 + Math.sin(t * 9 + i) * 10} ${-90 - i * 20} ${dx + Math.sin(t * 11 + i) * 14} ${-170 - (i % 2) * 40} Q ${dx + 30} ${-80} ${dx + 40} 0 Z`} fill={["#ff8a1a", "#ffd24a", "#ff6a1a"][i]} stroke={INK} strokeWidth={3} />)}
    <path d="M -90 10 L 90 -10 M -90 -10 L 90 10" stroke="#5a3a1e" strokeWidth={20} strokeLinecap="round" />
    {Array.from({ length: 6 }, (_, i) => { const k = (t * 0.7 + i / 6) % 1; return <circle key={i} cx={Math.sin(i * 3 + t) * 40} cy={-160 - k * 300} r={5} fill="#ffd24a" opacity={1 - k} />; })}
  </g>
);
const S10: React.FC = () => {
  const t = useT();
  return (
    <Stage>
      <Cam z={lin(t, cl(10), cl(11), 1, 1.07)} cx={540} cy={1100}>
        <BG id="s10" stops={[[0, "#050814"], [1, "#1a2238"]]} />
        <Stars n={60} />
        <Moon x={860} y={330} r={46} />
        <Sierra y={1050} c="#1e2a22" c2="#16201a" />
        <Jungle y={1150} c="#14241a" c2="#101e14" n={8} />
        <Ground y={1180} c="#2a2a1e" c2="#22221a" />
        <rect x={-200} y={-200} width={W + 400} height={H + 400} fill="#ff8a2a" opacity={0.06 + Math.sin(t * 10) * 0.02} />
        <At x={170} y={1470} h={860}><Camilo mood="smile" blink={blinkAt(t, 3)} talk={t > wn(115) && t < we(116) ? talkAt(t) : 0} /></At>
        <At x={900} y={1470} h={880}><Fidel mood="smile" blink={blinkAt(t, 2)} /></At>
        <At x={540} y={1490} h={1000}><Che variant="guerrilla" mood={t > we(116) ? "smile" : "neutral"} blink={blinkAt(t, 1)} look={t < we(116) ? -0.5 : 0} /></At>
        <Fire x={540} y={1450} t={t} s={0.9} />
      </Cam>
      <Bubble x={280} y={760} k={pop(t, wn(116) - 0.15)} text="چه!" s={70} />
      {t > wn(118) - 0.1 && <g transform={`translate(540 360) scale(${pop(t, wn(118) - 0.1)})`}>
        <rect x={-380} y={-110} width={760} height={200} rx={26} fill="#111" stroke="#ffcc33" strokeWidth={6} opacity={0.94} />
        <ArgFlag x={-350} y={-70} w={150} />
        <Txt x={60} y={20} s={86} fill="#fff">«چه» <tspan fill="#ffcc33">=</tspan> {t > wn(121) - 0.1 ? <tspan fill="#ffcc33">«رفیق»</tspan> : "…"}</Txt>
      </g>}
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S11 «توی کوه‌ها جنگیدن، و سالِ ۱۹۵۸، چه یه قطارِ زرهی رو از ریل خارج کرد.» — the Sierra Maestra fighting: the rebels
// advance from rock to rock, firing; then Santa Clara: the armored train runs onto the torn-up rails and comes off.
const S11: React.FC = () => {
  const t = useT();
  const bA = wn(126) - 0.05;
  if (t < bA) {
    const adv = lin(t, cl(11), bA, 0, 220);
    return (
      <Stage>
        <g transform={`translate(${shake(t, cl(11) + 0.3, 1.2, 6)} 0)`}>
          <Cam z={lin(t, cl(11), bA, 1.02, 1.1)} cx={540} cy={1100}>
            <BG id="s11a" stops={[[0, "#8aa8b8"], [1, "#d8d8c0"]]} />
            <Sierra y={1000} c="#4a6a3a" c2="#3a5a30" mist />
            <Smoke x={900} y={1000} t={t} s={1} color="#8a8274" o={0.6} />
            {/* the enemy on the right falling back */}
            {[[960, 0], [1060, 1]].map(([x, s], i) => <g key={i} transform={`translate(${lin(t, cl(11), bA, 0, 160)} 0)`}><At x={x} y={1170} h={520}><BolSoldier seed={s} mood="scared" blink={blinkAt(t, i)} /></At><Flare x={x - 120} y={960} t={t} seed={i + 2} dir={-1} /></g>)}
            <Rock x={950} y={1190} s={0.9} />
            <Ground y={1180} c="#6a7a4a" c2="#5a6a3a" />
            {/* the rebels move up from the left */}
            {[[120, "c", 0], [330, "che", 1], [560, "f", 2]].map(([x, who, i]) => (
              <g key={who as string} transform={`translate(${adv} ${run(t, i as number, 12)})`}>
                <At x={x as number} y={1470} h={who === "che" ? 900 : 820}>{who === "che" ? <Che variant="guerrilla" mood="stern" blink={blinkAt(t, 1)} /> : who === "c" ? <Camilo mood="stern" blink={blinkAt(t, 3)} /> : <Fidel mood="stern" cigar={false} rifle blink={blinkAt(t, 2)} />}</At>
                <Flare x={(x as number) + 140} y={1220} t={t} seed={i as number} s={1.1} />
              </g>
            ))}
            <Tracers t={t} x0={500} y0={1200} x1={1100} y1={1050} n={8} />
            <Rock x={200} y={1530} s={0.8} c="#7a7264" /><Rock x={880} y={1560} s={0.7} c="#7a7264" />
          </Cam>
        </g>
        <Label x={540} y={360} k={pop(t, cl(11) + 0.1)} text="سیرا مائسترا" s={54} />
        <Vignette o={0.45} />
      </Stage>
    );
  }
  // Santa Clara, 29 Dec 1958
  const off = wn(140) - 0.05, tx = lin(t, bA, off, -620, 220), tilt = lerp(t, off, off + 0.5, 0, 1);
  const sh = shake(t, off + 0.25, 1.2, 22);
  return (
    <Stage>
      <g transform={`translate(${sh} ${sh * 0.6})`}>
        <Cam z={lin(t, bA, cl(12), 1, 1.08)} cx={540} cy={1100}>
          <BG id="s11b" stops={[[0, "#6a8aa8"], [1, "#d8c8a8"]]} />
          <Sun x={180} y={420} r={80} />
          <Sierra y={900} c="#7a8a6a" c2="#6a7a5a" />
          {[[-30, 0.9], [960, 1.1]].map(([x, s], i) => <RoyalPalm key={i} x={x} y={1140} s={s} t={t} />)}
          <rect x={-100} y={1100} width={W + 200} height={900} fill="#b8a07a" />
          <Track y={1250} broken={[760, 1000]} />
          <g transform={`translate(${tx} ${tilt * 40})`}><ArmoredTrain x={0} y={1250} s={0.9} t={t} tilt={tilt} v={t < off ? 1 : 0.2} /></g>
          {t > off && <Smoke x={760} y={1200} t={t} s={1.3} color="#4a4038" o={0.75} />}
          <Dust x={760} y={1220} t={t} t0={off + 0.2} s={1.6} c="#c8b48e" />
          <At x={150} y={1490} h={700}><Che variant="guerrilla" mood={t > off + 0.3 ? "smile" : "stern"} blink={blinkAt(t, 1)} look={0.5} /></At>
        </Cam>
      </g>
      <YearCard x={540} y={340} k={pop(t, wn(127) - 0.1)} text={fa(1958)} s={0.8} />
      <Label x={540} y={560} k={pop(t, wn(136) - 0.1)} text="قطار زرهی سانتا کلارا" s={48} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S12 «اولِ ژانویه‌ی ۱۹۵۹، باتیستا فرار کرد.» — New Year's night over Havana, fireworks; a calendar page; Batista
// hurries to a waiting plane with a suitcase of money; the plane takes off to the right, a banknote fluttering after it.
const S12: React.FC = () => {
  const t = useT();
  const run_ = wn(152) - 0.1, off = wn(153) - 0.1;
  return (
    <Stage>
      <Cam z={lin(t, cl(12), cl(13), 1, 1.06)} cx={540} cy={1000}>
        <BG id="s12" stops={[[0, "#060818"], [1, "#2a2448"]]} />
        <Stars n={50} />
        {[[260, 420, "#ff5a6a", 0], [800, 360, "#ffd24a", 0.4], [560, 300, "#6ad0ff", 0.8], [180, 620, "#a8ff7a", 1.1]].map(([x, y, c, d], i) => <Fireworks key={i} t={t} x={x as number} y={y as number} t0={cl(12) + (d as number)} c={c as string} />)}
        <Havana y={1050} />
        {/* the runway at Camp Columbia */}
        <rect x={-100} y={1050} width={W + 200} height={900} fill="#2a2a34" />
        <path d="M -100 1270 H 1180" stroke="#e8e0c0" strokeWidth={6} strokeDasharray="60 40" />
        {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={i * 120} cy={1160} r={6} fill="#ffd27a" />)}
        {t < off + 0.1
          ? <g>
            <Propliner x={720} y={1170} s={1.05} t={t} c="#2a4a7a" label="CUBANA" gear />
            <path d="M 560 1180 L 500 1290 H 540 L 590 1180 Z" fill="#9a9a9a" stroke={INK} strokeWidth={3} />
            <g transform={`translate(${lerp(t, run_, off, -200, 420)} 0)`}>
              <At x={0} y={1480} h={860}><Batista mood="scared" blink={blinkAt(t, 1)} /></At>
              <Suitcase x={150} y={1400} s={0.9} open={0} money />
            </g>
          </g>
          : <g>
            <Propliner x={lerp(t, off, cl(13) + 0.2, 720, 1500)} y={lerp(t, off + 0.3, cl(13) + 0.2, 1170, 700)} s={1.05} t={t} rot={lin(t, off + 0.2, off + 0.6, 0, -10)} c="#2a4a7a" label="CUBANA" gear={t < off + 0.5} />
            {Array.from({ length: 3 }, (_, i) => { const k = lin(t, off + 0.3 + i * 0.25, off + 1.6 + i * 0.25, 0, 1); return k > 0 ? <g key={i} transform={`translate(${900 - k * 300 + i * 60} ${900 + k * 380}) rotate(${k * 300 + i * 40})`}><rect x={-40} y={-20} width={80} height={40} fill="#8ab87a" stroke={INK} strokeWidth={3} /></g> : null; })}
          </g>}
      </Cam>
      <g transform={`translate(540 380) scale(${pop(t, wn(143) - 0.1)})`}>
        <rect x={-170} y={-140} width={340} height={260} rx={14} fill="#f4efe2" stroke={INK} strokeWidth={6} />
        <rect x={-170} y={-140} width={340} height={70} rx={14} fill="#c4161c" stroke={INK} strokeWidth={6} />
        <Txt x={0} y={-90} s={40} fill="#fff">ژانویه</Txt>
        <Txt x={0} y={40} s={120} fill={INK}>{fa(1)}</Txt>
        <Txt x={0} y={100} s={40} fill="#6a5a4a">{fa(1959)}</Txt>
      </g>
      <Label x={540} y={640} k={pop(t, off)} text="فرار" bg="#c4161c" fg="#fff" s={56} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S13 «چه‌گوارا شد مسئولِ یه زندان؛ صدها نفر اونجا اعدام شدن.» — the La Cabaña fortress at night; Che at his desk under
// a lamp signing the files; then the bullet-scarred wall in the courtyard, muzzle flashes from out of frame.
const S13: React.FC = () => {
  const t = useT();
  const wall = wn(160) - 0.1, fire = wn(163) - 0.05;
  if (t < wall) {
    return (
      <Stage>
        <Cam z={lin(t, cl(13), wall, 1, 1.08)} cx={540} cy={1100}>
          <BG id="s13" stops={[[0, "#0a0c18"], [1, "#22243a"]]} />
          <Stars n={30} o={0.6} />
          <Fortress y={1150} />
          {/* a searchlight sweeping */}
          <path d={`M 540 520 L ${540 + Math.sin(t * 1.2) * 600} -200 L ${640 + Math.sin(t * 1.2) * 600} -200 Z`} fill="#fff6d0" opacity={0.12} />
          <ellipse cx={540} cy={1350} rx={520} ry={60} fill="#ffd27a" opacity={0.15} />
          <At x={540} y={1360} h={900}><Che variant="guerrilla" rifle={false} mood="stern" blink={blinkAt(t, 1)} look={0.1} /></At>
          <Desk x={540} y={1250} w={760}>
            <Papers x={-230} y={-16} n={8} /><Papers x={230} y={-16} n={5} />
            <g transform="translate(330 -16)"><rect x={-22} y={-140} width={10} height={140} fill="#2a2a2a" /><path d="M -60 -140 H 40 L 20 -190 H -40 Z" fill="#2a4a3a" stroke={INK} strokeWidth={4} /></g>
            <g transform={`translate(${-20 + Math.sin(t * 6) * 30} -20) rotate(-20)`}><Pen x={0} y={0} s={0.8} rot={20} /></g>
          </Desk>
        </Cam>
        <Label x={540} y={360} k={pop(t, wn(157) - 0.1)} text="زندان لا کابانیا" s={54} />
        <Vignette o={0.5} />
      </Stage>
    );
  }
  const holes = Math.min(60, Math.floor(lin(t, wall, cl(14), 0, 60)));
  return (
    <Stage>
      <g transform={`translate(${shake(t, fire, 0.8, 10)} 0)`}>
        <BG id="s13b" stops={[[0, "#3a3028"], [1, "#5a4a3a"]]} />
        <rect x={-100} y={200} width={W + 200} height={1100} fill="#9a8a72" stroke={INK} strokeWidth={6} />
        {Array.from({ length: 12 }, (_, r) => Array.from({ length: 6 }, (_, c) => <rect key={`${r}-${c}`} x={-100 + c * 220 + (r % 2) * 110} y={200 + r * 92} width={214} height={86} fill="none" stroke="#7a6a54" strokeWidth={3} />))}
        {Array.from({ length: holes }, (_, i) => <g key={i}><circle cx={140 + ((i * 263) % 800)} cy={520 + ((i * 151) % 520)} r={9} fill="#2a2018" /><circle cx={140 + ((i * 263) % 800)} cy={520 + ((i * 151) % 520)} r={16} fill="none" stroke="#5a4a3a" strokeWidth={3} /></g>)}
        <rect x={-100} y={1300} width={W + 200} height={700} fill="#4a3e32" />
        {/* the rifles poke in from the left edge; flashes light the wall */}
        {t > fire && <g>{[880, 980, 1080].map((y, i) => <g key={i}><path d={`M -40 ${y} L 160 ${y - 40}`} stroke="#2a2018" strokeWidth={18} strokeLinecap="round" /><Flare x={170} y={y - 42} t={t} seed={i} s={1.3} /></g>)}</g>}
        {t > fire && Math.floor(t * 14) % 3 === 0 && <rect x={-100} y={-100} width={W + 300} height={H + 200} fill="#ffe9a0" opacity={0.15} />}
      </g>
      <Counter x={540} y={400} k={pop(t, wall)} value="صدها نفر" label="اعدام" s={0.85} fg="#ff5a4a" />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S14 «بعد شد رئیسِ بانکِ مرکزی، و روی اسکناس‌ها فقط امضا می‌کرد: «چه».» — the president of the National Bank at his
// big desk, cigar in his mouth; then the close-up: a cigar smoking in one hand, the pen in the other signing «Che».
const S14: React.FC = () => {
  const t = useT();
  const close = wn(171) - 0.1;
  if (t < close) {
    return (
      <Stage>
        <Cam z={lin(t, cl(14), close, 1, 1.08)} cx={540} cy={1100}>
          <BG id="s14" stops={[[0, "#3a4a3e"], [1, "#4a5a4a"]]} />
          {/* marble columns of the Banco Nacional */}
          {[60, 880].map((x, i) => <g key={i}><rect x={x} y={160} width={140} height={1050} fill="#e8e0d0" stroke={INK} strokeWidth={5} />{Array.from({ length: 5 }, (_, j) => <path key={j} d={`M ${x + 20 + j * 25} 170 V 1200`} stroke="#c8bca8" strokeWidth={4} />)}</g>)}
          <rect x={300} y={260} width={480} height={120} fill="#2a3a2e" stroke="#d8b25a" strokeWidth={6} />
          <L x={540} y={315} s={30} fill="#d8b25a" serif ls={2}>BANCO NACIONAL</L>
          <L x={540} y={358} s={30} fill="#d8b25a" serif ls={2}>DE CUBA</L>
          <g transform="translate(400 500)"><CubaFlag x={0} y={0} w={280} t={t} /></g>
          <Floor y={1200} c="#c8b48a" c2="#a89068" />
          <ellipse cx={540} cy={1360} rx={480} ry={50} fill="#000" opacity={0.25} />
          <At x={540} y={1380} h={940}><Che variant="minister" blink={blinkAt(t, 1)} /></At>
          <Desk x={540} y={1260} w={820} c="#5a3418">
            {/* stacks of banknotes on the desk */}
            {[-280, -200, 220].map((x, i) => <g key={i} transform={`translate(${x} -16)`}>{Array.from({ length: 6 }, (_, j) => <rect key={j} x={-50} y={-j * 9 - 10} width={100} height={9} fill={j % 2 ? "#c8b480" : "#e0d0a0"} stroke={INK} strokeWidth={1.5} />)}</g>)}
            <g transform="translate(330 -16)"><rect x={-30} y={-24} width={60} height={24} fill="#2a2a2a" /><circle cx={0} cy={-24} r={14} fill="#8a8a8a" /></g>
          </Desk>
        </Cam>
        <NameCard x={540} y={340} k={pop(t, wn(167) - 0.1)} name="رئیس بانک مرکزی" sub={fa(1959)} />
        <Vignette o={0.4} />
      </Stage>
    );
  }
  const sign = lin(t, wn(174) - 0.1, wn(176) + 0.4, 0, 1);
  // pen tip follows the signature roughly (left to right over the line)
  const px = 540 + (52 + sign * 126 - 110) * 1.25, py = 1010 + (70 + Math.sin(sign * 20) * 14) * 1.25;
  return (
    <Stage>
      <Cam z={lin(t, close, cl(15), 1.02, 1.1)} cx={600} cy={1000}>
        <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#5a3418" />
        {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M -100 ${i * 130 + 40} Q 540 ${i * 130 + 10} 1180 ${i * 130 + 50}`} stroke="#4a2a12" strokeWidth={8} fill="none" opacity={0.5} />)}
        <ellipse cx={600} cy={980} rx={620} ry={520} fill="#ffd27a" opacity={0.12} />
        {/* a stack of notes under the one being signed */}
        {Array.from({ length: 5 }, (_, i) => <g key={i} transform={`translate(${560 - i * 8} ${1010 + i * 10}) rotate(${-4 + i * 2}) scale(1.25)`}><rect x={-330} y={-150} width={660} height={300} rx={10} fill="#e0d0a0" stroke={INK} strokeWidth={3} /></g>)}
        <Peso x={540} y={1010} s={1.25} rot={-3} sign={sign} />
        <CigarHand x={170} y={760} s={1.25} t={t} rot={-8} />
        {/* the writing hand */}
        <g transform={`translate(${px} ${py})`}>
          <Pen x={0} y={0} s={1.2} rot={30} />
          <path d="M 30 -150 Q 110 -170 170 -120 Q 190 -60 120 -40 Q 60 -40 30 -90 Z" fill="#e8bc94" stroke={INK} strokeWidth={5} />
          <path d="M 150 -140 L 420 -260 L 460 -150 L 170 -60 Z" fill="#5f6a3e" stroke={INK} strokeWidth={5} />
        </g>
      </Cam>
      <g transform={`translate(540 420) scale(${pop(t, wn(176) - 0.05)})`}><rect x={-200} y={-100} width={400} height={170} rx={24} fill="#111" stroke="#ffcc33" strokeWidth={6} /><Txt x={0} y={20} s={110} fill="#ffcc33">«چه»</Txt></g>
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S15 «ولی پشتِ میز آروم نمی‌گرفت.» — the same office: the clock spins, papers pile up, he fidgets and stares out of
// the window at a plane flying away.
const S15: React.FC = () => {
  const t = useT();
  const pile = Math.floor(lin(t, cl(15), cl(16), 4, 16));
  return (
    <Stage>
      <Cam z={lin(t, cl(15), cl(16), 1.04, 1.12)} cx={540} cy={1100}>
        <BG id="s15" stops={[[0, "#3a4a3e"], [1, "#4a5a4a"]]} />
        <Window x={600} y={280} w={380} h={420} id="s15w">
          <Clouds t={t} y={380} speed={60} />
          <Propliner x={lin(t, cl(15), cl(16), 560, 1100)} y={500} s={0.3} t={t} c="#2a4a7a" />
        </Window>
        <WallClock x={240} y={420} t={t * 30} r={90} />
        <Floor y={1200} c="#c8b48a" c2="#a89068" />
        <g transform={`translate(${Math.sin(t * 16) * 8} ${Math.abs(Math.sin(t * 14)) * -10})`}><At x={540} y={1380} h={940}><Che variant="minister" mood="stern" blink={blinkAt(t, 1)} look={0.7} /></At></g>
        <Desk x={540} y={1260} w={820} c="#5a3418">
          <Papers x={-250} y={-16} n={pile} /><Papers x={250} y={-16} n={pile - 2} />
          {Array.from({ length: 4 }, (_, i) => <g key={i} transform={`translate(${-60 + i * 40} ${-30 - Math.abs(Math.sin(t * 18 + i)) * 20})`}><ellipse rx={14} ry={10} fill="#e8bc94" stroke={INK} strokeWidth={3} /></g>)}
        </Desk>
      </Cam>
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S16 «سالِ ۱۹۶۵، یهو غیب شد.» — the empty chair; poof, a cloud of dust where he stood; his beret left on the desk;
// a newspaper spins in: «چه کجاست؟».
const S16: React.FC = () => {
  const t = useT();
  const poof = wn(190) - 0.1, np = pop(t, wn(191), 0.45);
  return (
    <Stage>
      <Cam z={lin(t, cl(16), cl(17), 1, 1.06)} cx={540} cy={1100}>
        <BG id="s16" stops={[[0, "#3a4a3e"], [1, "#4a5a4a"]]} />
        <WallClock x={240} y={420} t={t * 2} r={90} />
        <Floor y={1200} c="#c8b48a" c2="#a89068" />
        {/* the chair */}
        <path d="M 400 880 H 680 V 1240 H 400 Z" fill="#3a2414" stroke={INK} strokeWidth={6} />
        <rect x={380} y={1160} width={320} height={50} fill="#4a2e1a" stroke={INK} strokeWidth={5} />
        {t < poof && <At x={540} y={1380} h={940}><Che variant="minister" mood="neutral" blink={blinkAt(t, 1)} /></At>}
        <Dust x={540} y={900} t={t} t0={poof} s={1.4} c="#e8e0cc" />
        <Desk x={540} y={1260} w={820} c="#5a3418">
          <Papers x={-250} y={-16} n={9} />
          {t > poof && <g transform="translate(160 -16)"><path d="M -110 0 C -120 -60 -20 -90 60 -80 C 130 -70 140 -20 110 0 Z" fill="#111" stroke={INK} strokeWidth={4} /><path d="M 10 -70 l 6 14 h 15 l -12 9 l 5 14 l -14 -9 l -14 9 l 5 -14 l -12 -9 h 15 Z" fill="#d8b25a" /></g>}
        </Desk>
      </Cam>
      <YearCard x={540} y={330} k={pop(t, wn(183) - 0.1)} text={fa(1965)} s={0.8} />
      {np > 0 && <g transform={`translate(540 760) rotate(${(1 - np) * 540 - 6}) scale(${np})`}>
        <rect x={-300} y={-200} width={600} height={400} fill="#f4f1ea" stroke={INK} strokeWidth={6} />
        <L x={0} y={-140} s={44} serif ls={2}>REVOLUCIÓN</L>
        <path d="M -280 -120 H 280" stroke={INK} strokeWidth={4} />
        <Txt x={0} y={-30} s={86} fill="#c4161c">چه کجاست؟</Txt>
        <rect x={-260} y={10} width={180} height={170} fill="#c8c0b0" stroke={INK} strokeWidth={3} />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M -60 ${30 + i * 26} H 260`} stroke="#b8ac98" strokeWidth={8} />)}
        <Txt x={-170} y={130} s={110} fill="#6a5a4a">؟</Txt>
      </g>}
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S17 «رفته بود کنگو، تا اونجا هم انقلاب کنه؛ شکست خورد.» — a plane over the Atlantic from Havana to the Congo
// (Congo in green); then the rainy Congo jungle by Lake Tanganyika, and the «شکست» stamp.
const ATL: View = { lon0: -24, lat0: 6, k: 9.2, cx: 540, cy: 860 };
const S17: React.FC = () => {
  const t = useT();
  const bA = wn(196) - 0.05;
  if (t < bA) {
    const a = proj(ATL, -82.4, 23.1), b = proj(ATL, 29.2, -4.4);
    const mid: [number, number] = [(a[0] + b[0]) / 2, Math.min(a[1], b[1]) - 220];
    const pts: [number, number][] = Array.from({ length: 21 }, (_, i) => { const u = i / 20; return [(1 - u) * (1 - u) * a[0] + 2 * u * (1 - u) * mid[0] + u * u * b[0], (1 - u) * (1 - u) * a[1] + 2 * u * (1 - u) * mid[1] + u * u * b[1]]; });
    const k = lin(t, cl(17), bA - 0.05, 0, 1), tip = routeAt(pts, k);
    return (
      <Stage>
        <Cam z={lin(t, cl(17), bA, 1, 1.1)} cx={540} cy={860}>
          <GeoMap v={ATL} id="s17sea" fill={{ CD: fade(t, wn(195) - 0.2) > 0 ? "#7ab86a" : "#e8dcbc", CU: "#f0c8b0" }} />
          <Route pts={pts} k={k} w={7} />
          <g transform={`translate(${tip.x} ${tip.y}) rotate(${tip.ang})`}><Propliner x={0} y={0} s={0.16} t={t} c="#2a4a7a" /></g>
          <Pin x={a[0]} y={a[1]} k={1} label="هاوانا" side={1} s={0.5} />
          <Pin x={b[0]} y={b[1]} k={pop(t, wn(195) - 0.1)} label="کنگو" side={-1} s={0.55} c="#2a6a3a" />
        </Cam>
        <Vignette o={0.35} />
      </Stage>
    );
  }
  const fail = wn(201) - 0.05;
  return (
    <Stage>
      <Cam z={lin(t, bA, cl(18), 1, 1.08)} cx={540} cy={1100}>
        <BG id="s17j" stops={[[0, "#3a4a4a"], [1, "#6a7a6a"]]} />
        <path d="M -100 900 Q 540 860 1180 900 V 1000 H -100 Z" fill="#5a7a8a" />
        <Jungle y={1000} c="#2a4a2a" c2="#22401f" n={7} t={t} />
        <Jungle y={1180} c="#1e3a1e" c2="#18321a" n={9} seed={3} t={t} />
        <Ground y={1180} c="#5a4a32" c2="#4a3a26" />
        <At x={540} y={1490} h={1000}><Che variant="guerrilla" mood={t > fail ? "sad" : "stern"} blink={blinkAt(t, 1)} /></At>
        <Rain t={t} n={90} o={0.55} />
        <rect x={-200} y={-200} width={W + 400} height={H + 400} fill="#1a2a3a" opacity={t > fail ? 0.25 : 0.1} />
      </Cam>
      <Label x={540} y={360} k={pop(t, bA)} text={`کنگو، ${fa(1965)}`} s={50} />
      <Stamp x={540} y={800} k={pop(t, fail, 0.3)} text="شکست" s={110} rot={-12} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S18 «بعد با ریشِ تراشیده و پاسپورتِ جعلی، رفت بولیوی.» — the disguise: bald crown, glasses, a grey suit; the false
// Uruguayan passport of «Adolfo Mena González» opens and is stamped; then Bolivia lights up on the map.
const S18: React.FC = () => {
  const t = useT();
  const mapT = wn(210) - 0.1;
  if (t < mapT) {
    const fall = lin(t, wn(205), wn(207), 0, 1);
    return (
      <Stage>
        <Cam z={lin(t, cl(18), mapT, 1, 1.06)} cx={540} cy={1100}>
          <BG id="s18" stops={[[0, "#4a4a5a"], [1, "#6a6a7a"]]} />
          {/* a hotel mirror with the lamp */}
          <rect x={60} y={300} width={420} height={560} rx={20} fill="#9ab4c4" stroke="#8a6a3a" strokeWidth={14} />
          <path d="M 120 340 L 220 340 L 120 480 Z" fill="#fff" opacity={0.3} />
          <Floor y={1200} c="#7a6a5a" boards />
          <ellipse cx={240} cy={1480} rx={240} ry={22} fill="#000" opacity={0.3} />
          {t < wn(205) + 0.2
            ? <At x={240} y={1480} h={940}><Che variant="guerrilla" rifle={false} mood="neutral" blink={blinkAt(t, 1)} /></At>
            : <At x={240} y={1480} h={940}><Che variant="bolivia" blink={blinkAt(t, 1)} /></At>}
          {/* the cut beard and hair falling */}
          {fall > 0 && fall < 1 && Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${140 + (i * 23) % 200} ${700 + fall * 600 + (i % 4) * 30} q 10 -16 24 -4`} stroke="#2a1c14" strokeWidth={6} fill="none" />)}
          <Flash t={t} at={wn(205) + 0.15} d={0.25} />
        </Cam>
        <Passport x={760} y={960} k={pop(t, wn(208) - 0.2) * 0.85} open={lin(t, wn(208), wn(208) + 0.45, 0, 1)} stamp={pop(t, wn(209) + 0.1, 0.3)}>
          <svg x={0} y={0} width={130} height={170} viewBox="90 80 220 290"><Che variant="bolivia" height={800} /></svg>
        </Passport>
        <Label x={540} y={360} k={pop(t, wn(208) - 0.1)} text="پاسپورت جعلی" bg="#c4161c" fg="#fff" s={52} />
        <Vignette o={0.45} />
      </Stage>
    );
  }
  const v: View = { lon0: -64, lat0: -17, k: 30, cx: 560, cy: 860 };
  const [bx, by] = proj(v, -68.15, -16.5);
  return (
    <Stage>
      <Cam z={lerp(t, mapT, cl(19), 1, 1.25)} cx={bx} cy={by}>
        <GeoMap v={v} id="s18sea" fill={{ BO: `rgba(249,227,0,${0.35 + 0.5 * fade(t, mapT)})` }} />
        <T x={proj(v, -64.5, -18)[0]} y={proj(v, -64.5, -18)[1]} s={50} fill="#5a4a1a">بولیوی</T>
        <Pin x={bx} y={by} k={pop(t, mapT)} label="لاپاز" side={-1} s={0.65} />
      </Cam>
      <g transform={`translate(790 330) scale(${pop(t, mapT + 0.1)})`}><BolFlag x={-110} y={-70} w={220} /></g>
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S19 «اکتبرِ ۱۹۶۷، ارتشِ بولیوی با کمکِ سیا گیرش انداخت.» — the dry ravine of Quebrada del Yuro: the Bolivian rangers
// close in from both sides; the CIA man with his radio; Che, wounded, is caught with his hands tied.
const S19: React.FC = () => {
  const t = useT();
  const cia = wn(224) - 0.1, caught = wn(225) - 0.05;
  const inL = lerp(t, cl(19), cia, -260, 0), inR = lerp(t, cl(19), cia, 260, 0);
  return (
    <Stage>
      <g transform={`translate(${shake(t, caught, 0.5, 10)} 0)`}>
        <Cam z={lin(t, cl(19), cl(20), 1, 1.08)} cx={540} cy={1100}>
          <BG id="s19" stops={[[0, "#c8a878"], [1, "#e8d4aa"]]} />
          {/* ravine walls */}
          <path d="M -100 200 L 260 300 L 360 900 L 300 1300 H -100 Z" fill="#9a7a56" stroke={INK} strokeWidth={6} />
          <path d="M 1180 200 L 820 300 L 720 900 L 780 1300 H 1180 Z" fill="#8a6a48" stroke={INK} strokeWidth={6} />
          {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${-80 + i * 40} ${300 + i * 110} l 200 30 M ${1160 - i * 40} ${320 + i * 110} l -200 30`} stroke="#6a5038" strokeWidth={4} opacity={0.6} />)}
          <Ground y={1200} c="#b89a6a" c2="#9a7c52" />
          {[[200, 1210], [520, 1190], [880, 1215]].map(([x, y], i) => <Bush key={i} x={x} y={y} s={0.8} dry />)}
          {/* rangers */}
          <g transform={`translate(${inL} 0)`}><At x={140} y={1440} h={760}><BolSoldier seed={0} blink={blinkAt(t, 1)} /></At><At x={300} y={1300} h={560}><BolSoldier seed={2} blink={blinkAt(t, 2)} /></At></g>
          <g transform={`translate(${inR} 0)`}><At x={940} y={1440} h={760}><BolSoldier seed={1} blink={blinkAt(t, 3)} /></At><At x={780} y={1300} h={560}><BolSoldier seed={0} blink={blinkAt(t, 4)} /></At></g>
          {t > cia && <g transform={`translate(${lerp(t, cia, cia + 0.4, 300, 0)} 0)`}><At x={800} y={1500} h={820}><Felix blink={blinkAt(t, 5)} talk={talkAt(t) * 0.5} /></At></g>}
          {t < caught
            ? <g><Rock x={540} y={1440} s={0.9} /><g transform={`translate(0 ${Math.sin(t * 4) * 4})`}><At x={540} y={1340} h={700}><Che variant="guerrilla" rifle={false} mood="scared" blink={blinkAt(t, 6)} /></At></g><Rock x={540} y={1480} s={0.85} c="#9a9284" /></g>
            : <g transform={`translate(0 ${lerp(t, caught, caught + 0.3, -60, 0)})`}><At x={460} y={1490} h={900}><Che variant="captured" blink={blinkAt(t, 6)} /></At></g>}
        </Cam>
      </g>
      <YearCard x={540} y={330} k={pop(t, wn(212) - 0.1)} text={`اکتبر ${fa(1967)}`} s={0.7} />
      {t > cia && <g transform={`translate(860 640) scale(${pop(t, cia)})`}><circle r={86} fill="#1d2b4a" stroke="#d8b25a" strokeWidth={7} /><L x={0} y={16} s={50} fill="#fff" ls={2}>CIA</L></g>}
      <Label x={360} y={640} k={pop(t, caught)} text="گیر افتاد" bg="#c4161c" fg="#fff" s={52} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S20 «فرداش، یه سرباز با رگبار اعدامش کرد.» — the adobe schoolhouse of La Higuera at dawn; a soldier walks to the door;
// the burst lights up the window, and the birds fly off the roof. Nothing more is shown.
const S20: React.FC = () => {
  const t = useT();
  const fire = wn(231) - 0.05;
  const fl = t > fire && t < fire + 1.2 && Math.floor(t * 14) % 2 === 0 ? 1 : 0;
  return (
    <Stage>
      <Cam z={lin(t, cl(20), cl(21), 1, 1.06)} cx={540} cy={1100}>
        <BG id="s20" stops={[[0, "#2a2a4a"], [0.6, "#c87a6a"], [1, "#e8b08a"]]} />
        <Sierra y={950} c="#4a4a5a" c2="#3a3a4a" />
        <Ground y={1250} c="#9a7c5a" c2="#7a5e40" />
        <Schoolhouse x={540} y={1260} s={1.05} flash={fl} />
        <Birds t={t} t0={fire} x={540} y={760} n={7} />
        {t < fire && <g transform={`translate(${lerp(t, wn(228), fire - 0.1, -300, 0)} ${run(t, 0, 6)})`}><At x={360} y={1480} h={720}><BolSoldier seed={2} blink={blinkAt(t, 1)} /></At></g>}
        {fl > 0 && <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#ffe9a0" opacity={0.12} />}
      </Cam>
      <Label x={540} y={360} k={pop(t, wn(227) - 0.1)} text={`لا ایگرا، ${fa(9)} اکتبر`} s={48} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S21 «برای اثباتِ هویتش، دست‌هاش رو بریدن.» — handled through the paperwork: the fingerprint card of the Bolivian police
// under a desk lamp; the prints appear one by one; the identity is stamped as confirmed.
const S21: React.FC = () => {
  const t = useT();
  return (
    <Stage>
      <Cam z={lin(t, cl(21), cl(22), 1, 1.08)} cx={540} cy={950}>
        <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#2a1e16" />
        {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M -100 ${i * 150} Q 540 ${i * 150 - 30} 1180 ${i * 150 + 20}`} stroke="#3a2a1e" strokeWidth={8} fill="none" />)}
        <ellipse cx={540} cy={900} rx={560} ry={460} fill="#ffe0a0" opacity={0.14} />
        <FingerCard x={540} y={900} k={1} prints={lin(t, wn(236), wn(239), 0, 1)} t={t} />
      </Cam>
      <Stamp x={700} y={1260} k={pop(t, wn(239), 0.3)} text="تأیید هویت" s={70} rot={-10} />
      <Label x={540} y={340} k={pop(t, wn(235) - 0.1)} text="اثبات هویت" s={52} />
      <Sepia o={0.12} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S22 «جسدش سی سال گم بود؛ تا اینکه زیرِ باندِ یه فرودگاهِ کوچیک پیداش کردن.» — the little airstrip of Vallegrande; the
// years run from 1967 to 1997; then a cut-away under the runway: the diggers' brushes find his olive jacket and the beret.
const S22: React.FC = () => {
  const t = useT();
  const cut = wn(247) - 0.1;
  if (t < cut) {
    const yr = Math.round(lin(t, wn(241) - 0.1, wn(244), 1967, 1997));
    return (
      <Stage>
        <Cam z={lin(t, cl(22), cut, 1, 1.06)} cx={540} cy={1100}>
          <BG id="s22" stops={[[0, "#8ab4d8"], [1, "#e8e0c8"]]} />
          <Sierra y={1000} c="#6a7a5a" c2="#5a6a4a" />
          <rect x={-100} y={1080} width={W + 200} height={900} fill="#b8a27a" />
          <path d="M -100 1220 L 1180 1180 L 1180 1330 L -100 1380 Z" fill="#8a7a62" stroke={INK} strokeWidth={4} />
          {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${i * 200} ${1288 - i * 7} h 100`} stroke="#e8dcc4" strokeWidth={8} />)}
          <Propliner x={560} y={1180} s={0.55} t={0} c="#a8242a" gear />
          <Clouds t={t} y={300} speed={30} />
        </Cam>
        <Counter x={540} y={420} k={pop(t, cl(22))} value={fa(yr)} label={`${fa(yr - 1967)} سال`} s={0.85} />
        <Label x={540} y={720} k={pop(t, wn(240) - 0.1)} text="والگرانده، بولیوی" s={46} />
        <Vignette o={0.4} />
      </Stage>
    );
  }
  const dig = lin(t, cut, cl(23) - 0.2, 0, 1);
  return (
    <Stage>
      <Cam z={lin(t, cut, cl(23), 1, 1.08)} cx={540} cy={1000}>
        <BG id="s22b" stops={[[0, "#8ab4d8"], [1, "#d8e4ea"]]} />
        <rect x={-100} y={440} width={W + 200} height={70} fill="#6a6a62" stroke={INK} strokeWidth={5} />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${i * 200 - 40} 476 h 100`} stroke="#e8e0c8" strokeWidth={8} />)}
        <T x={540} y={400} s={40} fill="#3a3a3a">باند فرودگاه</T>
        {[[510, "#8a6a46"], [760, "#7a5a3a"], [1060, "#6a4a30"], [1400, "#5a3e28"]].map(([y, c], i) => <rect key={i} x={-100} y={y as number} width={W + 200} height={260} fill={c as string} />)}
        {Array.from({ length: 30 }, (_, i) => <ellipse key={i} cx={(i * 173) % 1080} cy={560 + ((i * 97) % 1100)} rx={18 + (i % 3) * 8} ry={10} fill="#4a3420" opacity={0.5} />)}
        {/* the pit being brushed open */}
        <path d={`M ${540 - 300 * dig} 900 Q 540 ${900 + 420 * dig} ${540 + 300 * dig} 900 Z`} fill="#3a2818" opacity={dig > 0 ? 1 : 0} />
        <g opacity={lin(t, cut + 0.6, cut + 1.4, 0, 1)}>
          <path d="M 430 1020 L 650 1000 L 670 1090 L 440 1110 Z" fill="#4a5330" stroke={INK} strokeWidth={4} />
          <path d="M 380 980 C 370 940 440 920 480 930 C 520 940 520 970 500 990 Z" fill="#141414" stroke={INK} strokeWidth={4} />
          <path d="M 446 944 l 5 11 h 12 l -10 7 l 4 11 l -11 -7 l -11 7 l 4 -11 l -10 -7 h 12 Z" fill="#d8b25a" />
        </g>
        {[[360, 0], [720, 1]].map(([x, i]) => <g key={i} transform={`translate(${x} ${860 + Math.sin(t * 8 + i) * 10}) rotate(${Math.sin(t * 10 + i) * 14})`}><rect x={-8} y={-120} width={16} height={120} fill="#8a6a3a" stroke={INK} strokeWidth={3} /><rect x={-26} y={0} width={52} height={36} rx={6} fill="#d8c8a0" stroke={INK} strokeWidth={3} /></g>)}
      </Cam>
      <Label x={540} y={250} k={pop(t, cut + 0.1)} text={`پیدا شد — ${fa(1997)}`} bg="#2a6a3a" fg="#fff" s={50} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S23 «امروز عکسش روی میلیون‌ها تی‌شرت چاپ شده؛ و در سراسرِ دنیا طرفدارانِ زیادی داره.» — the famous portrait printed
// on one shirt, then on rows and rows of them; then fans around the world waving it on flags.
const S23: React.FC = () => {
  const t = useT();
  const many = wn(257) - 0.1, world = wn(261) - 0.1;
  if (t < world) {
    const n = Math.floor(lin(t, many, many + 1.2, 1, 30));
    return (
      <Stage>
        <BG id="s23" stops={[[0, "#1a1a1a"], [1, "#2a2020"]]} />
        <Cam z={lerp(t, many, many + 1.2, 1, 0.55)} cx={540} cy={950}>
          {Array.from({ length: n }, (_, i) => { const c = i % 5, r = Math.floor(i / 5), x = 540 + (c - 2) * 430 * (i === 0 ? 0 : 1), y = 950 + (r - 2) * 430 * (i === 0 ? 0 : 1); return i === 0 ? null : <TShirt key={i} x={x} y={y} s={0.95} c={["#f4f1ea", "#1a1a1a", "#c4161c", "#5f6a3e", "#2a3a6a"][i % 5]} rot={((i * 7) % 11) - 5} />; })}
          <g transform={`translate(540 950) scale(${pop(t, cl(23), 0.4)})`}>{t < wn(258) - 0.1 ? <Guerrillero x={0} y={0} s={1.5} /> : <TShirt x={0} y={0} s={1.5} />}</g>
        </Cam>
        <Counter x={540} y={1300} k={pop(t, many)} value="میلیون‌ها" label="تی‌شرت" s={0.8} />
        <Vignette o={0.5} />
      </Stage>
    );
  }
  return (
    <Stage>
      <Cam z={lin(t, world, cl(24), 1, 1.06)} cx={540} cy={1100}>
        <BG id="s23b" stops={[[0, "#3a6a9a"], [1, "#a8c8e0"]]} />
        {/* a globe behind the crowd */}
        <defs><clipPath id="s23globe"><circle cx={540} cy={760} r={420} /></clipPath></defs>
        <g clipPath="url(#s23globe)"><GeoMap v={{ lon0: -20 + (t - world) * 8, lat0: 12, k: 4.6, cx: 540, cy: 760 }} id="s23sea" fill={{ CU: "#e86a5a", AR: "#e86a5a", BO: "#e86a5a" }} land="#a8c88a" grid sea="#6a9ac0" sea2="#3a6a90" /></g>
        <circle cx={540} cy={760} r={420} fill="none" stroke={INK} strokeWidth={6} />
        <circle cx={420} cy={600} r={300} fill="#fff" opacity={0.08} />
        <Crowd y={1460} rows={3} n={9} s={1.1} t={t} cheer={1} />
        {/* the flags they wave */}
        {[[140, 0], [420, 1], [700, 2], [940, 3]].map(([x, i]) => (
          <g key={i} transform={`translate(${x} ${1000 + Math.sin(t * 5 + i) * 18}) rotate(${Math.sin(t * 4 + i) * 8})`}>
            <path d="M 0 0 V 340" stroke="#5a4030" strokeWidth={8} />
            <rect x={4} y={0} width={180} height={220} fill="#c4161c" stroke={INK} strokeWidth={4} />
            <g transform="translate(94 110) scale(0.42)"><Guerrillero x={0} y={0} /></g>
          </g>
        ))}
      </Cam>
      <Label x={540} y={330} k={pop(t, wn(263) - 0.1)} text="سراسر دنیا" s={56} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S24 «به نظرِ شما، اون قهرمان بود، یا قاتل؟» — Che in the middle; the left half turns to golden light at «قهرمان», the
// right half to dark red at «قاتل»; a big question mark.
const S24: React.FC = () => {
  const t = useT();
  const hero = fade(t, wn(272) - 0.1, wn(272) + 0.3), kill = fade(t, wn(275) - 0.1, wn(275) + 0.3);
  return (
    <Stage>
      <Cam z={lin(t, cl(24), T0, 1, 1.08)} cx={540} cy={1000}>
        <BG id="s24" stops={[[0, "#1a1a22"], [1, "#2a2a32"]]} />
        <g opacity={hero}><rect x={-200} y={-200} width={740} height={H + 400} fill="#d8a83a" /><Rays x={270} y={760} t={t} c="#fff4c0" o={0.5} /></g>
        <g opacity={kill}><rect x={540} y={-200} width={740} height={H + 400} fill="#6a0e12" /><rect x={540} y={-200} width={740} height={H + 400} fill="#000" opacity={0.3} /></g>
        <path d="M 540 -100 V 2000" stroke="#fff" strokeWidth={6} opacity={Math.max(hero, kill) * 0.6} />
        <ellipse cx={540} cy={1480} rx={330} ry={26} fill="#000" opacity={0.4} />
        <At x={540} y={1480} h={1040}><Che variant="guerrilla" mood="stern" blink={blinkAt(t, 1)} look={t < wn(274) ? -0.4 : 0.4} /></At>
      </Cam>
      <Label x={270} y={700} k={pop(t, wn(272) - 0.1)} text="قهرمان" bg="#fff4c0" fg="#8a5a0a" s={64} />
      <Label x={810} y={700} k={pop(t, wn(275) - 0.1)} text="قاتل" bg="#111" fg="#ff4a3a" s={64} />
      <QMark x={540} y={360} k={pop(t, wn(268) - 0.1)} t={t} s={0.75} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── outro: MajaraStory + follow (Instagram), the same end card as the earlier videos
const SOut: React.FC = () => {
  const t = useT();
  const t0 = T0;
  const press = t > t0 + 2.5 && t < t0 + 2.8;
  const done = t > t0 + 2.65;
  const tapX = lerp(t, t0 + 2.0, t0 + 2.5, 820, 600), tapY = lerp(t, t0 + 2.0, t0 + 2.5, 1560, 1430);
  const rise = (d: number) => lerp(t, t0 + d, t0 + d + 0.45, 120, 0);
  const op = (d: number) => fade(t, t0 + d, t0 + d + 0.3);
  return (
    <Stage>
      <defs>
        <linearGradient id="o24Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b1524" /><stop offset="1" stopColor="#0f0c14" /></linearGradient>
        <linearGradient id="o24Btn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f58529" /><stop offset="0.5" stopColor="#dd2a7b" /><stop offset="1" stopColor="#8134af" /></linearGradient>
        <linearGradient id="o24Fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c0808" stopOpacity="0" /><stop offset="1" stopColor="#0c0808" stopOpacity="1" /></linearGradient>
        <clipPath id="o24Clip"><rect x={0} y={0} width={W} height={1320} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#o24Bg)" />
      <ellipse cx={540} cy={1000} rx={560} ry={380} fill="#2a2136" opacity={lerp(t, t0, t0 + 0.5, 0, 0.7)} />
      <g transform={`translate(540 360) scale(${pop(t, t0 + 0.05, 0.45)})`}><MajaraLogo s={0.36} /></g>
      <text x={540} y={590} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={58} letterSpacing={1} fill="#F4EAD5" opacity={lerp(t, t0 + 0.2, t0 + 0.6, 0, 1)}>MajaraStory</text>
      <g clipPath="url(#o24Clip)">
        <g opacity={op(0.45)} transform={`translate(0 ${rise(0.45)})`}><At x={225} y={1500} h={840}><Fidel mood="smile" blink={blinkAt(t, 1)} /></At></g>
        <g opacity={op(0.7)} transform={`translate(0 ${rise(0.7)})`}><At x={855} y={1500} h={840}><Camilo mood="smile" blink={blinkAt(t, 3)} /></At></g>
        <g opacity={op(0.6)} transform={`translate(0 ${rise(0.6)})`}><At x={540} y={1530} h={880}><Che variant="guerrilla" mood="smile" rifle={false} blink={blinkAt(t, 2)} /></At></g>
        <rect x={0} y={1180} width={W} height={140} fill="url(#o24Fade)" />
      </g>
      <rect x={0} y={1320} width={W} height={600} fill="#0c0808" />
      <Txt x={540} y={1400} s={42} fill="#d8c8c0" o={lerp(t, t0 + 1.1, t0 + 1.5, 0, 1)}>داستان‌های واقعی تاریخ</Txt>
      <g transform={`translate(540 1500) scale(${pop(t, t0 + 1.4) * (press ? 0.92 : 1)})`}>
        <rect x={-200} y={-48} width={400} height={96} rx={48} fill={done ? "#3a3445" : "url(#o24Btn)"} />
        <Txt x={0} y={16} s={44} fill="#fff">{done ? "فالو شد" : "فالو کنید"}</Txt>
      </g>
      {t > t0 + 2.0 && t < t0 + 4.5 && (
        <g transform={`translate(${tapX} ${tapY})`}>
          {press && <circle r={38} fill="#fff" opacity={0.35} />}
          <path d="M 0 0 L 34 70 L 12 62 L 2 88 L -10 83 L 0 57 L -22 62 Z" fill="#fff" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        </g>
      )}
    </Stage>
  );
};

const SCENE_LIST: React.FC[] = [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24];
const SCENES: [number, number, React.FC][] = [
  ...SCENE_LIST.map((C, k): [number, number, React.FC] => [cl(k), k + 1 < SCENE_LIST.length ? cl(k + 1) : T0, C]),
  [T0, V24_FRAMES / FPS, SOut],
];

// ── captions (same look as the earlier videos): 1–3 words, the longest word in gold; spoken years shown as digits
type Chunk = { a: number; b: number; words: string[]; key: number };
const MERGE: [number, number, string][] = [[14, 20, "۱۹۲۸،"], [60, 66, "۱۹۵۶،"], [67, 69, "۸۲"], [88, 88, "۲۰"], [127, 133, "۱۹۵۸،"], [145, 151, "۱۹۵۹،"], [183, 189, "۱۹۶۵،"], [213, 219, "۱۹۶۷،"], [241, 241, "۳۰"]];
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
// the hook line is written at the top, so the captions start with line 2
const CHUNKS = mkChunks(merge(WORDS.slice(0, NAR_END)).filter((w) => w[0] >= WORDS[LINES[1]][0] - 0.01));
const show = (w: string) => w.replace(/[«»]/g, "").replace(/[ً-ْ]/g, "");
const Captions: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  if (t >= T0) return null;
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

export const V24: React.FC<{ withAudio: boolean }> = ({ withAudio }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => <Sequence key={i} from={fr(a)} durationInFrames={Math.max(1, fr(b) - fr(a))}><SceneStart.Provider value={fr(a) / FPS}><C /></SceneStart.Provider></Sequence>)}
    <Captions />
    {withAudio && <Audio src={staticFile("vo-che/narration-insta.mp3")} />}
  </AbsoluteFill>
);
export const _v24 = { Film, Sun, Moon, Granado, Sky };
