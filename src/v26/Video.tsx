import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { Islambouli, Sadat } from "../characters/SadatCast";
import { Alaa, Bouazizi, Cage, EgyFlag, FlagCoffin, FruitCart, Gamal, Journalist, Mubarak, MubarakGurney, Protester, Sisi } from "../characters/MubarakCast";
import { Soldier } from "../characters/MeccaCast";
import { Official } from "../characters/RomaniaCast";
import { Fighter as Gunman } from "../characters/BinLadenCast";
import { IranFlag } from "../characters/SyriaCast";
import { MajaraLogo } from "../v02/Video";
import { At, Bubble, Cam, Crop, Counter, Flash, NameCard, Stage, Stamp, Txt, Vignette } from "../v17/Video";
import { Clouds, MapPin2, NamePlate, PhotoFrame, Walker, YearCard } from "../v16/Video";
import { Azadi, Boeing707, Cairo, CellBars, Chair, GunTruck, Milad, Palm, ParadeJet, Podium, Pyramids, Stand, StreetSign } from "../v16/props";
import { Crowd, Flames } from "../v07/props";
import { Fireball } from "../v06/props";
import { T55 } from "../v15/props";
import { Fireworks } from "../v22/props";
import { GEO_ME } from "../v25/geo";
import { Bill, Bomb, Bomber, Fighter, Gavel, Gold, Heli, Limo, Paper, Phone } from "./props";
import { AUDIO_LEN, LINES, NAR_END, WORDS } from "./words-insta";

// Video 26 — Hosni Mubarak (1928–2020). Persian narration (Peyman), Gregorian years (not an Iranian subject). Instagram
// version: the follow line + the MajaraStory end card, no sponsor. 1080x1920, 30 fps. Rhythm of the Saddam video
// (tools/narration/build-mub.py). One scene per narrated line, cut on the word; WORDS[i][0] = start of word i,
// LINES[k] = first word of line k. The hook line is written at the top, word by word. Vehicles move nose first.
// Caption band y 1490–1670 stays clear of key text.

const W = 1080, H = 1920, FPS = 30;
const INK = "#1d1512";
export const V26_FRAMES = Math.round((AUDIO_LEN + 0.35) * FPS);
const fr = (t: number) => Math.min(V26_FRAMES, Math.round(t * FPS));
const wn = (i: number) => WORDS[i][0];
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
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const fa = (n: number | string) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);
const faG = (n: number) => fa(Math.round(n).toLocaleString("en-US")).replace(/,/g, "٬");

// ── shared pieces ──────────────────────────────────────────────────────────────────────────────────────────────
const BG: React.FC<{ id: string; stops: [number, string][] }> = ({ id, stops }) => (
  <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{stops.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}</linearGradient></defs><rect x={-400} y={-400} width={W + 800} height={H + 800} fill={`url(#${id})`} /></g>
);
const Label: React.FC<{ x: number; y: number; k: number; text: string; bg?: string; fg?: string; s?: number; rot?: number }> = ({ x, y, k, text, bg = "#111", fg = "#ffcc33", s = 50, rot = 0 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
    <rect x={-(text.length * s * 0.29 + 36)} y={-s * 0.88} width={text.length * s * 0.58 + 72} height={s * 1.5} rx={s * 0.36} fill={bg} stroke={fg} strokeWidth={5} opacity={0.95} />
    <Txt x={0} y={s * 0.28} s={s} fill={fg}>{text}</Txt>
  </g>
) : null;
// small date strip (top-left style tag)
const DateTag: React.FC<{ x: number; y: number; k: number; text: string; dark?: boolean }> = ({ x, y, k, text, dark = true }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-text.length * 15 - 40} y={-52} width={text.length * 30 + 80} height={88} rx={12} fill={dark ? "#111" : "#f4efe2"} stroke="#ffcc33" strokeWidth={5} opacity={0.94} />
    <rect x={-text.length * 15 - 40} y={28} width={text.length * 30 + 80} height={10} fill="#c4161c" />
    <Txt x={0} y={10} s={50} fill={dark ? "#ffcc33" : INK}>{text}</Txt>
  </g>
) : null;
const SmokeF: React.FC = () => <defs><filter id="v26smk" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="26" /></filter><filter id="v26soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9" /></filter><filter id="v26glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40" /></filter></defs>;
const Smoke: React.FC<{ x: number; y: number; t: number; s?: number; c?: string; o?: number }> = ({ x, y, t, s = 1, c = "#3a3634", o = 0.55 }) => (
  <g filter="url(#v26smk)">{Array.from({ length: 8 }, (_, i) => {
    const k = (t * 0.22 + i / 8) % 1;
    return <circle key={i} cx={x + Math.sin(i * 2.3 + t * 0.6) * 40 * s + k * 120 * s} cy={y - k * 900 * s} r={(60 + k * 170) * s} fill={c} opacity={(1 - k) * o} />;
  })}</g>
);
const Muzzle: React.FC<{ x: number; y: number; t: number; seed?: number; s?: number; dir?: 1 | -1; rot?: number }> = ({ x, y, t, seed = 0, s = 1, dir = 1, rot = 0 }) => (Math.floor(t * 15 + seed) % 3 === 0 ? (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * dir} ${s})`}>
    <circle r={30} fill="#ffe9a0" opacity={0.5} />
    <path d="M 0 0 L 64 -18 L 42 0 L 72 14 L 30 9 L 40 32 Z" fill="#ffd24a" stroke="#ff8a1a" strokeWidth={3} />
  </g>
) : null);
const Tracers: React.FC<{ t: number; x0: number; y0: number; x1: number; y1: number; n?: number; c?: string; on?: number; spread?: number }> = ({ t, x0, y0, x1, y1, n = 6, c = "#ffd24a", on = 1, spread = 80 }) => on > 0 ? (
  <g opacity={on}>{Array.from({ length: n }, (_, i) => {
    const k = (t * 2.6 + i / n) % 1, j = ((i * 97) % 100) / 100 - 0.5, x = x0 + (x1 - x0) * k + j * spread * 0.3, y = y0 + j * spread + (y1 - y0) * k;
    return <path key={i} d={`M ${x} ${y} L ${x + (x1 - x0) * 0.07} ${y + (y1 - y0) * 0.07}`} stroke={c} strokeWidth={6} strokeLinecap="round" />;
  })}</g>
) : null;
// sparks where bullets hit metal
const Sparks: React.FC<{ x: number; y: number; t: number; seed?: number; s?: number }> = ({ x, y, t, seed = 0, s = 1 }) => {
  const k = (t * 6 + seed * 0.37) % 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - k}>
      {Array.from({ length: 7 }, (_, i) => { const a = -Math.PI * (0.15 + (i / 7) * 0.9) + seed; return <path key={i} d={`M ${Math.cos(a) * 10 * k} ${Math.sin(a) * 10 * k} L ${Math.cos(a) * (24 + 50 * k)} ${Math.sin(a) * (24 + 50 * k) + k * 20}`} stroke="#ffe27a" strokeWidth={4} strokeLinecap="round" />; })}
      <circle r={10 * (1 - k)} fill="#fff6c0" />
    </g>
  );
};
const CalPage: React.FC<{ x: number; y: number; k: number; day: string; month: string; year?: string; s?: number; flip?: number }> = ({ x, y, k, day, month, year, s = 1, flip = 0 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k * s})`}>
    <rect x={-150} y={-150} width={300} height={320} rx={18} fill="#f4efe2" stroke={INK} strokeWidth={7} />
    <rect x={-150} y={-150} width={300} height={78} rx={18} fill="#c4161c" stroke={INK} strokeWidth={7} />
    {[-90, 90].map((xx) => <rect key={xx} x={xx - 9} y={-176} width={18} height={52} rx={9} fill="#5a5450" stroke={INK} strokeWidth={4} />)}
    <Txt x={0} y={-92} s={44} fill="#fff">{month}</Txt>
    <Txt x={0} y={74} s={140} fill={INK}>{day}</Txt>
    {year && <Txt x={0} y={142} s={40} fill="#6a5a4a">{year}</Txt>}
    {flip > 0 && flip < 1 && <path d={`M -150 -72 H 150 V ${-72 + 240 * (1 - flip)} H -150 Z`} fill="#e8e0cc" stroke={INK} strokeWidth={5} opacity={0.95} />}
  </g>
) : null;
// figures behind a wall: only what is above wallY shows
const Behind: React.FC<{ wallY: number; id: string; children: React.ReactNode }> = ({ wallY, id, children }) => (
  <g><defs><clipPath id={id}><rect x={-400} y={-600} width={W + 800} height={wallY + 600} /></clipPath></defs><g clipPath={`url(#${id})`}>{children}</g></g>
);
const Snow: React.FC<{ t: number; n?: number; o?: number }> = ({ t, n = 70, o = 0.9 }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, i) => { const y = ((rnd(i) * H + t * (60 + rnd(i + 7) * 80)) % (H + 40)) - 20; return <circle key={i} cx={(rnd(i + 3) * W + Math.sin(t * 1.3 + i) * 24) % W} cy={y} r={2 + rnd(i + 11) * 4} fill="#fff" />; })}</g>
);
const Embers: React.FC<{ x: number; y: number; t: number; w?: number; n?: number; h?: number }> = ({ x, y, t, w = 300, n = 26, h = 900 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const k = (t * (0.35 + rnd(i) * 0.3) + rnd(i + 5)) % 1; return <circle key={i} cx={x + (rnd(i + 2) - 0.5) * w + Math.sin(t * 3 + i) * 30 * k} cy={y - k * h} r={(3 + rnd(i + 9) * 5) * (1 - k * 0.6)} fill={i % 3 ? "#ffb040" : "#fff0a0"} opacity={1 - k} />; })}</g>
);
const Glow: React.FC<{ x: number; y: number; r: number; c: string; o?: number }> = ({ x, y, r, c, o = 0.5 }) => <circle cx={x} cy={y} r={r} fill={c} opacity={o} filter="url(#v26glow)" />;
const Rays: React.FC<{ x: number; y: number; t: number; c?: string; o?: number }> = ({ x, y, t, c = "#ffe2a0", o = 0.25 }) => (
  <g opacity={o}>{Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2 + t * 0.15; return <path key={i} d={`M ${x} ${y} L ${x + Math.cos(a - 0.08) * 1600} ${y + Math.sin(a - 0.08) * 1600} L ${x + Math.cos(a + 0.08) * 1600} ${y + Math.sin(a + 0.08) * 1600} Z`} fill={c} />; })}</g>
);
const Flag: React.FC<{ x: number; y: number; w: number; t: number; pole?: boolean }> = ({ x, y, w, t, pole = true }) => <g transform={`translate(${x} ${y})`}><EgyFlag w={w} t={t} pole={pole} /></g>;
const Film: React.FC<{ t: number; o?: number }> = ({ t, o = 1 }) => (
  <g opacity={o} pointerEvents="none">{Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${(rnd(i + Math.floor(t * 12)) * W) | 0} 0 V ${H}`} stroke="#fff" strokeWidth={2} opacity={0.12} />)}<rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#a07840" opacity={0.12} /></g>
);
// 1981 reviewing stand with the slanted canopy; the Unknown Soldier pyramid on the skyline behind
const UnknownSoldier: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -150 0 L 0 -420 L 30 0 Z" fill="#d8ccb4" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 30 0 L 0 -420 L 150 0 Z" fill="#b4a68a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-130 + i * 12} ${-60 - i * 60} L ${10 + i * 2} ${-60 - i * 60}`} stroke="#9a8e74" strokeWidth={3} opacity={0.5} />)}
  </g>
);

// ── hook ───────────────────────────────────────────────────────────────────────────────────────────────────────
const HOOK_LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8, 9], [10, 11, 12, 13, 14]];
const HOOK_GOLD = new Set([3, 4, 8, 13, 14]);
const HookTitle: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{ alignItems: "flex-end", paddingTop: 200, paddingRight: 70 }}>
      <div style={{ direction: "rtl", fontFamily: FONT_NUM, fontSize: 76, lineHeight: 1.2, textAlign: "right", WebkitTextStroke: "10px #000", paintOrder: "stroke fill", textShadow: "0 5px 0 rgba(0,0,0,0.35)" }}>
        {HOOK_LINES.map((ln, li) => (
          <div key={li} style={{ textAlign: "right" }}>
            {ln.map((i) => {
              const a = wn(i) - 0.06, k = Math.min(1, Math.max(0, (t - a) / 0.14));
              return <span key={i} style={{ color: HOOK_GOLD.has(i) ? "#ffcc33" : "#fff", opacity: k, display: "inline-block", transform: `scale(${0.85 + 0.15 * k})` }}>{WORDS[i][2]}{"\u00a0"}</span>;
            })}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ── S0 hook «مردی که کنارِ اَنور سادات بود، از ترور زنده موند، و بعد شد رئیس‌جمهورِ مصر.» — the 1981 stand at the
// golden hour: Sadat and Mubarak side by side; on «ترور» a red flash and gunfire, Sadat falls back out of frame and the
// world goes grey except Mubarak (a spotlight finds him); on «رئیس‌جمهورِ» the shot turns: Mubarak, now president,
// stands before a huge waving flag in gold rays.
const S0: React.FC = () => {
  const t = useT();
  const fire = wn(7) - 0.05, live = wn(8), pres = wn(12) - 0.05;
  const fall = lerp(t, fire + 0.15, fire + 0.9, 0, 1);
  const grey = fade(t, live - 0.1, live + 0.3);
  if (t < pres) {
    return (
      <AbsoluteFill>
        <Stage>
          <SmokeF />
          <BG id="h0sky" stops={[[0, "#3a2a4a"], [0.5, "#c86a4a"], [1, "#f0b070"]]} />
          <Cam z={lin(t, 0, pres, 1.02, 1.16)} cx={560} cy={1300} dx={shake(t, fire, 0.7, 16)}>
            <UnknownSoldier x={560} y={1000} s={0.9} />
            <Stand y={1500} />
            <Behind wallY={1350} id="h0w">
              <At x={350} y={1510 + fall * 260} h={900} rot={-fall * 35}><Sadat variant="parade" mood={t > fire ? "scared" : "neutral"} blink={blinkAt(t, 1)} look={0.3} /></At>
              <At x={720} y={1510} h={880}><Mubarak variant="parade" mood={t > fire ? "scared" : "neutral"} blink={blinkAt(t, 3)} look={-0.4} /></At>
            </Behind>
            <Stand y={1500} part="front" />
            {t > fire && <Chair x={260} y={1350} s={0.8} tipped={fall} />}
            <Tracers t={t} x0={-100} y0={1250} x1={600} y1={1100} n={8} on={t > fire && t < fire + 1.4 ? 1 : 0} spread={160} />
            {t > fire && <Smoke x={200} y={1350} t={t} s={0.7} c="#5a4a44" o={0.5} />}
          </Cam>
          {/* the grey world, a spotlight hole around Mubarak */}
          {grey > 0 && (
            <g>
              <defs><radialGradient id="h0spot" cx={720 / W} cy={1080 / H} r="0.36"><stop offset="0.45" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.82} /></radialGradient></defs>
              <rect width={W} height={H} fill="url(#h0spot)" opacity={grey} />
              <Glow x={760} y={1100} r={260} c="#ffe2a0" o={0.35 * grey} />
            </g>
          )}
          <Flash t={t} at={fire} d={0.25} color="#ff3a2a" />
          <NamePlate x={350} y={760} k={pop(t, wn(3)) * (1 - fade(t, fire, fire + 0.2))} text="سادات" s={0.8} />
          <NamePlate x={760} y={760} k={pop(t, live)} text="مبارک" s={0.8} />
          <Vignette o={0.55} />
        </Stage>
        <HookTitle />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <Stage>
        <SmokeF />
        <BG id="h0sky2" stops={[[0, "#0e1a36"], [0.6, "#2a3a6a"], [1, "#4a3a4a"]]} />
        <Rays x={540} y={1000} t={t} c="#ffd27a" o={0.22} />
        <Glow x={540} y={1050} r={380} c="#ffc860" o={0.35} />
        <g transform={`translate(0 ${lerp(t, pres, pres + 0.5, 120, 0)})`}><Flag x={190} y={720} w={700} t={t} pole={false} /></g>
        <rect x={-100} y={1460} width={W + 200} height={600} fill="#14141c" />
        <g transform={`translate(0 ${lerp(t, pres, pres + 0.45, 500, 0)})`}>
          <ellipse cx={540} cy={1500} rx={320} ry={40} fill="#000" opacity={0.5} />
          <At x={540} y={1510} h={1000}><Mubarak variant="vp" mood="neutral" blink={blinkAt(t, 2)} /></At>
        </g>
        <Flash t={t} at={pres} d={0.3} color="#ffe8b0" />
        <Vignette o={0.55} />
      </Stage>
      <HookTitle />
    </AbsoluteFill>
  );
};

// ── S1 «حسنی مبارک، خلبانِ بمب‌افکن بود؛ توی شوروی آموزش دیده بود.» — a Soviet airfield in winter (snow, the Tian Shan
// peaks, a hangar with a red star): young Mubarak in a leather flying helmet walks in under the wing of a Tu-16;
// on «شوروی» the Soviet flag unrolls on the hangar and a second Tu-16 thunders off the runway behind.
const SovFlag: React.FC<{ x: number; y: number; w: number; k: number }> = ({ x, y, w, k }) => k > 0 ? (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={0} width={w} height={w * 0.5 * k} fill="#c4161c" stroke={INK} strokeWidth={4} />
    {k > 0.6 && <g transform={`translate(${-w / 2 + w * 0.16} ${w * 0.12}) scale(${w / 300})`} fill="#ffcc33"><path d="M 0 -18 L 5 -5 L 19 -5 L 8 3 L 12 17 L 0 8 L -12 17 L -8 3 L -19 -5 L -5 -5 Z" /><path d="M -14 40 Q 0 60 22 36 L 26 40 Q 0 72 -18 44 Z M 4 20 L 30 46 L 24 50 L 0 24 Z" /></g>}
  </g>
) : null;
const S1: React.FC = () => {
  const t = useT();
  const a = cl(1), b = cl(2), sov = wn(21) - 0.05;
  const toff = lin(t, sov, b + 0.4, 0, 1);
  return (
    <Stage>
      <BG id="s1sky" stops={[[0, "#5a6a80"], [0.55, "#b8c4cc"], [1, "#dfe4e6"]]} />
      <Cam z={lin(t, a, b, 1.0, 1.08)} cx={540} cy={1250}>
        {/* Tian Shan */}
        <path d="M -100 980 L 80 760 L 200 860 L 360 680 L 520 860 L 700 700 L 880 880 L 1040 740 L 1180 900 L 1180 1080 L -100 1080 Z" fill="#8a96a6" />
        <path d="M 80 760 L 130 820 L 100 830 Z M 360 680 L 420 760 L 380 760 L 340 720 Z M 700 700 L 760 770 L 710 770 Z M 1040 740 L 1090 800 L 1050 800 Z" fill="#fff" />
        <rect x={-100} y={1060} width={1280} height={900} fill="#e8ecee" />
        {/* runway, taking-off bomber far away */}
        <path d="M -100 1110 L 1180 1080 L 1180 1110 L -100 1150 Z" fill="#7a8088" />
        {t > sov && <Bomber x={lin(toff, 0, 1, -200, 1300)} y={1090 - Math.max(0, toff - 0.35) * 380} s={0.32} rot={-Math.max(0, toff - 0.35) * 12} red t={t} />}
        {/* hangar with a red star */}
        <path d="M 620 1080 L 620 860 Q 840 720 1060 860 L 1060 1080 Z" fill="#9aa2a8" stroke={INK} strokeWidth={6} />
        <rect x={680} y={940} width={320} height={140} fill="#3a3e44" stroke={INK} strokeWidth={5} />
        <g transform="translate(840 880) scale(2.2)"><path d="M 0 -18 L 5 -5 L 19 -5 L 8 3 L 12 17 L 0 8 L -12 17 L -8 3 L -19 -5 L -5 -5 Z" fill="#c4161c" stroke="#fff" strokeWidth={2} /></g>
        <SovFlag x={900} y={800} w={150} k={lerp(t, sov, sov + 0.5, 0, 1)} />
        {/* parked Tu-16 with the Egyptian roundel; snow on the wings */}
        <Bomber x={420} y={1180} s={1.05} gear={1} t={0} />
        {/* Mubarak walks in from the right */}
        <Walker t={t} t0={a} t1={wn(19)} x0={1000} x1={720} y0={1460} y1={1470} h0={820} h1={860} seed={1} flip><Mubarak variant="pilot" mood="neutral" blink={blinkAt(t, 2)} /></Walker>
        {t >= wn(19) && <At x={720} y={1470} h={860}><Mubarak variant="pilot" mood="smile" blink={blinkAt(t, 2)} look={-0.3} /></At>}
      </Cam>
      <Snow t={t} />
      <NameCard x={540} y={380} k={pop(t, wn(15) - 0.05)} name="حسنی مبارک" sub={t > wn(17) - 0.1 ? "خلبانِ بمب‌افکن" : undefined} />
      <Label x={330} y={860} k={pop(t, wn(18))} text="توپولف Tu-16" s={40} />
      <Label x={540} y={600} k={pop(t, sov)} text="آموزش در شوروی" bg="#c4161c" fg="#fff" s={48} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S2 «سالِ ۱۹۷۳، اولین موجِ حمله به اسرائیل، کارِ هواپیماهای اون بود.» — 6 Oct 1973, 2 pm, the Suez Canal: wave
// after wave of Egyptian jets streaks over the water and bombs the Israeli forts on the far bank; then the commander.
const S2: React.FC = () => {
  const t = useT();
  const a = cl(2), b = cl(3), wave = wn(33) - 0.1, hit = wn(36), cmd = wn(38) - 0.05;
  const jets = Array.from({ length: 14 }, (_, i) => ({ d: (i % 5) * 0.18 + Math.floor(i / 5) * 0.55, y: 520 + (i % 5) * 70 + Math.floor(i / 5) * 30, s: 0.55 + (i % 3) * 0.12 }));
  return (
    <Stage>
      <SmokeF />
      <BG id="s2sky" stops={[[0, "#5a9ad0"], [0.6, "#d8e4e8"], [1, "#e8dcc0"]]} />
      <Cam z={lin(t, a, b, 1.0, 1.1)} cx={540} cy={1150} dx={shake(t, hit, 0.6, 12)}>
        {/* far (Sinai) bank: the Bar-Lev sand rampart and a fort */}
        <path d="M -100 1040 L 200 1010 L 500 1030 L 800 1000 L 1180 1020 L 1180 1120 L -100 1120 Z" fill="#e2c890" />
        <path d="M -100 1120 L 60 1060 L 1180 1060 L 1180 1140 L -100 1140 Z" fill="#d4b47a" stroke={INK} strokeWidth={3} />
        {[220, 620, 940].map((x, i) => <g key={i}><rect x={x - 60} y={1030} width={120} height={40} fill="#b89a6a" stroke={INK} strokeWidth={3} /><path d={`M ${x} 1030 V 990`} stroke={INK} strokeWidth={3} /><rect x={x} y={990} width={34} height={20} fill="#2a5aa8" /></g>)}
        {/* the canal */}
        <rect x={-100} y={1140} width={1280} height={150} fill="#3a7aa8" />
        {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${((i * 170 + t * 40) % 1400) - 150} ${1180 + (i % 3) * 30} q 30 -8 60 0`} stroke="#9acae0" strokeWidth={4} fill="none" />)}
        {/* near (Egyptian) bank with sandbags */}
        <path d="M -100 1290 L 1180 1290 L 1180 1960 L -100 1960 Z" fill="#c8a870" />
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-60 + i * 100} y={1270 + (i % 2) * 8} width={96} height={40} rx={16} fill="#a8946a" stroke={INK} strokeWidth={3} />)}
        {/* bombs & explosions on the far bank */}
        {[0, 1, 2, 3, 4].map((i) => { const at = hit + i * 0.32, x = 200 + i * 190; return <g key={i}>{t > at - 0.45 && t < at && <Bomb x={x - 60 + (t - at + 0.45) * 130} y={800 + (t - at + 0.45) * 520} rot={40 + (t - at + 0.45) * 90} s={1.2} />}<Fireball x={x} y={1040} k={lin(t, at, at + 0.9, 0, 1)} s={0.9} />{t > at && <Smoke x={x} y={1040} t={t} s={0.5} c="#4a3a30" o={0.5} />}</g>; })}
        {/* the jets */}
        {t > wave && jets.map((j, i) => <Fighter key={i} x={lin(t, wave + j.d, wave + j.d + 1.5, -250, 1350)} y={j.y + Math.sin(t * 3 + i) * 6} s={j.s} rot={2} t={t} />)}
      </Cam>
      <CalPage x={210} y={430} k={pop(t, wn(25))} day="۶" month="اکتبر" year="۱۹۷۳" s={0.8} />
      <Label x={720} y={360} k={pop(t, wn(30))} text="ساعتِ ۲ بعدازظهر" s={44} />
      <Label x={720} y={470} k={pop(t, wave + 0.2)} text="بیش از ۲۰۰ جت" bg="#c4161c" fg="#fff" s={44} />
      <MapPin2 x={130} y={1180} k={pop(t, wn(34))} label="کانالِ سوئز" />
      {t > cmd && (
        <g transform={`translate(0 ${lerp(t, cmd, cmd + 0.4, 900, 0)})`}>
          <PhotoFrame x={760} y={1060} w={380} h={460} k={1} rot={4} label="فرمانده‌ی نیروی هوایی">
            <rect width={380} height={460} fill="#9ab4c8" />
            <Crop x={0} y={0} w={380} h={460} vy={60} vh={560}><Mubarak variant="commander" mood="stern" /></Crop>
          </PhotoFrame>
        </g>
      )}
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S3 «سادات کردش معاونِ خودش؛ یه افسرِ ساکت، که هیچ‌وقت رو حرفش حرف نمی‌زد.» — the presidential office: Sadat with
// his pipe talks and talks; vice-president Mubarak, folder under his arm, only nods; a zip closes over his mouth.
const S3: React.FC = () => {
  const t = useT();
  const a = cl(3), b = cl(4), zip = wn(47);
  const nod = Math.max(0, Math.sin((t - a) * 5)) * (t > wn(46) ? 1 : 0);
  return (
    <Stage>
      <BG id="s3w" stops={[[0, "#5a3a24"], [1, "#3a2416"]]} />
      <Cam z={lin(t, a, b, 1.0, 1.08)} cx={540} cy={1150}>
        {/* wood panelling, a tall window on the Nile with the Cairo Tower */}
        {Array.from({ length: 7 }, (_, i) => <rect key={i} x={-40 + i * 170} y={300} width={150} height={1200} fill="#6a4428" stroke="#3a2416" strokeWidth={6} />)}
        <rect x={330} y={420} width={420} height={620} fill="#8ab8d8" stroke="#2a1a10" strokeWidth={14} />
        <rect x={330} y={860} width={420} height={180} fill="#3a7aa8" />
        <Cairo y={880} c="#5a6a80" />
        <path d="M 540 420 V 1040 M 330 730 H 750" stroke="#2a1a10" strokeWidth={10} />
        <path d="M 300 400 Q 320 760 300 1100 L 250 1100 L 250 400 Z M 780 400 Q 760 760 780 1100 L 830 1100 L 830 400 Z" fill="#7a1a1a" stroke={INK} strokeWidth={4} />
        <Flag x={880} y={560} w={130} t={t} />
        {/* the desk */}
        <At x={350} y={1480} h={880}><Sadat variant="suit" pipe mood="smile" talk={t > a && t < wn(53) ? talkAt(t) : 0} blink={blinkAt(t, 1)} look={0.4} /></At>
        <path d="M 40 1250 L 700 1250 L 720 1500 L 20 1500 Z" fill="#4a2a14" stroke={INK} strokeWidth={6} />
        <rect x={20} y={1236} width={700} height={24} fill="#6a3e20" stroke={INK} strokeWidth={4} />
        <rect x={420} y={1196} width={110} height={44} fill="#f4f1ea" stroke={INK} strokeWidth={3} transform="rotate(-6 470 1218)" />
        <g transform={`translate(0 ${nod * 10})`}><At x={800} y={1490} h={900}><Mubarak variant="vp" mood="neutral" blink={blinkAt(t, 4)} look={-0.5} /></At></g>
        <rect x={880} y={1180} width={110} height={150} rx={6} fill="#2a4a7a" stroke={INK} strokeWidth={4} transform="rotate(8 935 1255)" />
        {/* the zip over his mouth */}
        {t > zip && (
          <g transform={`translate(800 ${1490 - 900 + 0.46 * 900 + nod * 10})`}>
            <path d={`M -50 0 L ${-50 + 100 * lerp(t, zip, zip + 0.5, 0, 1)} 0`} stroke="#c9a030" strokeWidth={12} strokeLinecap="round" />
            {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-46 + i * 11} -8 V 8`} stroke="#8a6a1a" strokeWidth={3} opacity={i * 11 < 100 * lerp(t, zip, zip + 0.5, 0, 1) ? 1 : 0} />)}
            <rect x={-56 + 100 * lerp(t, zip, zip + 0.5, 0, 1)} y={-12} width={16} height={24} rx={3} fill="#d8b040" stroke={INK} strokeWidth={2} />
          </g>
        )}
      </Cam>
      <Bubble x={300} y={640} k={pop(t, wn(42)) * (1 - fade(t, wn(46), wn(46) + 0.2))} text="از امروز معاونِ منی!" s={46} dir={1} />
      <Bubble x={720} y={640} k={pop(t, wn(52) - 0.1)} text="بله، قربان." s={48} />
      <YearCard x={540} y={330} k={pop(t, wn(43))} text="۱۹۷۵" s={0.8} />
      <Label x={540} y={480} k={pop(t, wn(44))} text="معاونِ رئیس‌جمهور" s={46} />
      <Label x={540} y={1400} k={pop(t, wn(50))} text="لقبش بینِ مصری‌ها: «گاوِ خندان»" bg="#f4efe2" fg="#c4161c" s={38} rot={-3} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S4 «سالِ ۱۹۸۱، توی رژه، درست کنارِ سادات نشسته بود.» — the anniversary parade: jets trail red, white and black
// smoke over Nasr City; the camera tilts down from the sky to the stand and pushes in on the two men side by side.
const S4: React.FC = () => {
  const t = useT();
  const a = cl(4), b = cl(5), down = wn(63) - 0.2;
  const tilt = lerp(t, a, down + 0.6, -500, 0);
  return (
    <Stage>
      <BG id="s4sky" stops={[[0, "#4a8ad0"], [0.7, "#cfe0ec"], [1, "#eef0e8"]]} />
      <g transform={`translate(0 ${-tilt * 0.4})`}>
        {["#ce1126", "#f4f4f0", "#222"].map((c, i) => <ParadeJet key={i} x={lin(t, a + i * 0.08, a + 2.4, -200, 1500) - i * 110} y={300 + i * 70} s={0.75} smoke={c} />)}
        <Clouds t={t} y={200} o={0.6} />
      </g>
      <Cam z={lerp(t, down + 0.4, b, 1.0, 1.35)} cx={560} cy={1250} dy={-tilt}>
        <UnknownSoldier x={560} y={1000} s={0.8} />
        <Stand y={1500} />
        <Behind wallY={1350} id="s4w">
          <At x={120} y={1510} h={760}><Official tone={1} seed={4} hat={false} blink={blinkAt(t, 4)} /></At>
          <At x={420} y={1510} h={880}><Sadat variant="parade" mood="smile" blink={blinkAt(t, 1)} look={-0.4} /></At>
          <At x={700} y={1510} h={860}><Mubarak variant="commander" mood="neutral" blink={blinkAt(t, 3)} look={-0.5} /></At>
          <At x={960} y={1510} h={760} flip><Official tone={2} glasses seed={5} hat={false} blink={blinkAt(t, 6)} /></At>
        </Behind>
        <Stand y={1500} part="front" />
        <Flag x={-20} y={560} w={120} t={t} />
        {/* soldiers march past below the stand */}
        {Array.from({ length: 6 }, (_, i) => <g key={i} transform={`translate(${((i * 220 + (t - a) * 160) % 1500) - 200} 0)`}><At x={0} y={1720 + Math.abs(Math.sin(t * 6 + i)) * -8} h={420}><Soldier seed={i} /></At></g>)}
      </Cam>
      <DateTag x={540} y={360} k={pop(t, wn(55))} text="۶ اکتبر ۱۹۸۱" />
      <Label x={540} y={480} k={pop(t, wn(64))} text="رژه‌ی سالگردِ جنگِ ۱۹۷۳" s={40} />
      <NamePlate x={420} y={720} k={pop(t, wn(67) - 0.05)} text="سادات" s={0.75} />
      <NamePlate x={720} y={720} k={pop(t, wn(66) - 0.05)} text="مبارک" s={0.75} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S5 «رگبار که شروع شد، سادات کشته شد؛ مبارک فقط دستش زخمی شد.» — the gun truck has stopped; Islambouli and his men
// open fire from the road, a grenade bursts; the chairs fly, Sadat goes down in the smoke; then Mubarak, hand bandaged.
const S5: React.FC = () => {
  const t = useT();
  const a = cl(5), b = cl(6), sd = wn(74) - 0.05, mb = wn(77) - 0.05;
  const fireSh = Math.sin(t * 50) * 9;
  if (t < sd) {
    return (
      <Stage>
        <SmokeF />
        <BG id="s5sky" stops={[[0, "#6aa8d8"], [1, "#eef0e8"]]} />
        <Cam z={lin(t, a, sd, 1.0, 1.08)} cx={540} cy={1250} dx={fireSh} dy={fireSh * 0.4}>
          <Stand y={1500} />
          <Behind wallY={1350} id="s5w"><At x={760} y={1510} h={860}><Sadat variant="parade" mood="scared" blink={0} look={-0.6} /></At></Behind>
          <Stand y={1500} part="front" />
          <GunTruck x={-160} y={1640} s={0.8} t={t} stopped />
          {/* the grenade: arcs in, bursts */}
          {t < wn(72) && <circle cx={lin(t, a + 0.1, wn(72), 200, 700)} cy={1300 - Math.sin(lin(t, a + 0.1, wn(72), 0, Math.PI)) * 300} r={14} fill="#3a4a2a" stroke={INK} strokeWidth={3} />}
          <Fireball x={700} y={1330} k={lin(t, wn(72), wn(72) + 0.9, 0, 1)} s={0.9} />
          <Chair x={620} y={1350} s={0.8} tipped={lerp(t, wn(72), wn(72) + 0.4, 0, 1)} />
          <Chair x={900} y={1350} s={0.8} tipped={lerp(t, wn(72) + 0.15, wn(72) + 0.6, 0, -0.8)} />
          <Smoke x={720} y={1330} t={t} s={0.7} c="#8a847a" o={0.55} />
          <At x={300} y={1720} h={900}><Islambouli mood="stern" aim blink={0} /></At>
          <At x={120} y={1760} h={860}><Islambouli mood="stern" aim blink={0} /></At>
          <Muzzle x={540} y={1360} t={t} s={1.5} />
          <Muzzle x={355} y={1405} t={t} seed={1} s={1.4} />
          <Tracers t={t} x0={560} y0={1350} x1={900} y1={1200} n={7} spread={120} />
        </Cam>
        <Flash t={t} at={a} d={0.2} />
        <Flash t={t} at={wn(72)} d={0.25} color="#ffd27a" />
        {Math.floor(t * 12) % 4 === 0 && <rect width={W} height={H} fill="#fff" opacity={0.12} />}
        <Vignette o={0.5} />
      </Stage>
    );
  }
  if (t < mb) {
    const fall = lerp(t, sd, sd + 0.8, 0, 1);
    return (
      <Stage>
        <SmokeF />
        <BG id="s5sky2" stops={[[0, "#8a9aa8"], [1, "#d8d4c8"]]} />
        <Cam z={lin(t, sd, mb, 1.15, 1.25)} cx={540} cy={1200} dx={shake(t, sd, 0.5, 10)}>
          <Stand y={1500} />
          <Behind wallY={1350} id="s5w2"><At x={500} y={1510 + fall * 320} h={900} rot={fall * 40}><Sadat variant="parade" mood="scared" blink={fall > 0.6 ? 1 : 0} /></At></Behind>
          <Stand y={1500} part="front" />
          <Chair x={300} y={1350} s={0.8} tipped={1} />
          <Chair x={760} y={1350} s={0.8} tipped={-0.7} />
          <Smoke x={400} y={1350} t={t} s={0.8} c="#7a746a" o={0.55} />
        </Cam>
        <rect width={W} height={H} fill="#000" opacity={fade(t, sd + 0.4, mb) * 0.45} />
        <Label x={540} y={420} k={pop(t, wn(75))} text="سادات کشته شد" bg="#c4161c" fg="#fff" s={56} />
        <Label x={540} y={560} k={pop(t, wn(76) - 0.1)} text="۱۱ نفر جان باختند" s={40} />
        <Film t={t} o={0.6} />
        <Vignette o={0.6} />
      </Stage>
    );
  }
  const ring = ((t - wn(79)) * 1.5) % 1;
  return (
    <Stage>
      <SmokeF />
      <BG id="s5sky3" stops={[[0, "#8a9aa8"], [1, "#d8d4c8"]]} />
      <Smoke x={200} y={1400} t={t} s={0.8} c="#7a746a" o={0.4} />
      <Cam z={lin(t, mb, b, 1.0, 1.06)} cx={540} cy={1100}>
        <At x={540} y={1980} h={1700}><Mubarak variant="parade" mood="scared" blink={blinkAt(t, 3)} look={-0.3} wave={0} /></At>
        {t > wn(79) && <circle cx={540 + 104 * 1700 / 800 - 0} cy={1980 - 1700 + 628 * 1700 / 800} r={60 + ring * 120} fill="none" stroke="#ff3a2a" strokeWidth={8} opacity={1 - ring} />}
      </Cam>
      <Label x={540} y={420} k={pop(t, wn(80) - 0.1)} text="فقط دستش زخمی شد" s={50} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S6 «هشت روز بعد، رئیس‌جمهور شد.» — calendar pages tear off from 6 to 14 October; Mubarak takes the oath at the
// podium, the flag behind, a gold stamp.
const S6: React.FC = () => {
  const t = useT();
  const a = cl(6), b = cl(7), p = wn(85) - 0.05;
  const day = Math.round(lin(t, a + 0.1, p - 0.1, 6, 14));
  if (t < p) {
    return (
      <Stage>
        <BG id="s6bg" stops={[[0, "#1a1a28"], [1, "#2a2a3a"]]} />
        <Rays x={540} y={900} t={t} c="#ffcc33" o={0.08} />
        {Array.from({ length: 4 }, (_, i) => { const k = ((t - a) * 4 + i / 4) % 1; return t > a ? <g key={i} transform={`translate(${540 + k * 500} ${880 - k * 300}) rotate(${k * 120})`} opacity={1 - k}><rect x={-120} y={-120} width={240} height={260} fill="#f4efe2" stroke={INK} strokeWidth={5} /></g> : null; })}
        <CalPage x={540} y={880} k={pop(t, a)} day={fa(day)} month="اکتبر" year="۱۹۸۱" s={1.5} />
        <Counter x={540} y={1300} k={pop(t, wn(82))} value="۸ روز" s={0.8} />
        <Vignette o={0.5} />
      </Stage>
    );
  }
  return (
    <Stage>
      <BG id="s6bg2" stops={[[0, "#3a1a1a"], [1, "#1a0e0e"]]} />
      <Rays x={540} y={800} t={t} c="#ffcc33" o={0.15} />
      <Flag x={170} y={420} w={740} t={t} pole={false} />
      <Cam z={lin(t, p, b, 1.0, 1.05)} cx={540} cy={1300}>
        <At x={540} y={1560} h={1000}><Mubarak variant="vp" mood="neutral" talk={talkAt(t) * 0.7} blink={blinkAt(t, 2)} /></At>
        <Podium x={540} y={1520} s={1.1} />
      </Cam>
      <Stamp x={540} y={420} k={fade(t, p, p + 0.25)} text="رئیس‌جمهور" color="#ffcc33" s={90} rot={-6} />
      <DateTag x={540} y={1400} k={pop(t, p + 0.2)} text="۱۴ اکتبر ۱۹۸۱" />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S7 «اولین کارش، اعلامِ وضعیتِ اضطراری بود؛ که سی سال تموم نشد.» — Cairo at night: a T-55 at a checkpoint, soldiers,
// blue lights; a red stamp slams down; then the years race 1981 → 2011 while the stamp stays.
const S7: React.FC = () => {
  const t = useT();
  const a = cl(7), b = cl(8), st = wn(89) - 0.05, yrs = wn(93);
  const yr = Math.round(lin(t, yrs, b - 0.3, 1981, 2011));
  const blue = Math.floor(t * 6) % 2;
  return (
    <Stage>
      <BG id="s7sky" stops={[[0, "#060a18"], [1, "#1a2440"]]} />
      <Cam z={lin(t, a, b, 1.0, 1.1)} cx={540} cy={1250} dy={shake(t, st, 0.5, 14)}>
        <Cairo y={1150} c="#1e2638" lit={0.7} />
        <rect x={-100} y={1150} width={1280} height={800} fill="#2a2a30" />
        <path d="M -100 1300 H 1180" stroke="#ffd27a" strokeWidth={6} strokeDasharray="60 50" opacity={0.6} />
        {/* checkpoint barrier */}
        <rect x={120} y={1330} width={600} height={30} fill="#f4f4f0" stroke={INK} strokeWidth={4} />
        {Array.from({ length: 6 }, (_, i) => <rect key={i} x={120 + i * 100} y={1330} width={50} height={30} fill="#c4161c" />)}
        <T55 x={740} y={1390} s={0.9} t={t} color="#5e6146" />
        <circle cx={300} cy={1240} r={16} fill={blue ? "#3a6aff" : "#1a2a6a"} /><circle cx={300} cy={1240} r={70} fill="#3a6aff" opacity={blue ? 0.3 : 0} />
        <At x={200} y={1560} h={600}><Soldier seed={1} /></At>
        <At x={420} y={1580} h={620} flip><Soldier seed={2} /></At>
      </Cam>
      <rect width={W} height={H} fill="#3a0000" opacity={fade(t, st, st + 0.3) * 0.25} />
      <Stamp x={540} y={560} k={fade(t, st, st + 0.25)} text="وضعیتِ اضطراری" s={92} rot={-8} />
      {t > yrs - 0.1 && (
        <g transform={`translate(540 880) scale(${pop(t, yrs - 0.1)})`}>
          <rect x={-260} y={-100} width={520} height={170} rx={22} fill="#111" stroke="#ffcc33" strokeWidth={6} />
          <Txt x={0} y={30} s={120} fill="#ffcc33">{fa(yr)}</Txt>
        </g>
      )}
      <Label x={540} y={1070} k={pop(t, wn(95))} text="۳۰ سال" bg="#c4161c" fg="#fff" s={52} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S8 «توی تهران، به اسمِ قاتلِ سادات خیابون زدن؛ و مبارک، تا آخر با ایران آشتی نکرد.» — Tehran at dusk; the blue
// street sign «خالد اسلامبولی»; then the two flags with a broken bridge between them, Mubarak arms crossed.
const S8: React.FC = () => {
  const t = useT();
  const a = cl(8), m = wn(106) - 0.05;
  if (t < m) {
    return (
      <Stage>
        <BG id="s8sky" stops={[[0, "#2a2a5a"], [1, "#e89a6a"]]} />
        <path d="M -100 1060 L 120 940 L 300 1000 L 520 890 L 760 990 L 960 910 L 1180 1000 L 1180 1200 L -100 1200 Z" fill="#6a5a7a" />
        <Cam z={lin(t, a, m, 1.08, 1.0)} cx={540} cy={1150}>
          <Milad x={860} y={1300} s={1.05} c="#5a5a70" lit />
          <Azadi x={330} y={1330} s={1.2} dusk hole="#b0707a" />
          <rect x={-100} y={1330} width={1280} height={600} fill="#3a3a40" />
          {Array.from({ length: 6 }, (_, i) => <rect key={i} x={((i * 260 + t * 300) % 1500) - 200} y={1380 + (i % 2) * 40} width={90} height={10} rx={5} fill={i % 2 ? "#ffe8a0" : "#ff5a4a"} opacity={0.8} />)}
        </Cam>
        <MapPin2 x={180} y={760} k={pop(t, wn(99) - 0.1)} label="تهران" />
        <PhotoFrame x={800} y={620} w={220} h={260} k={pop(t, wn(102) - 0.05)} rot={6} label="اسلامبولی">
          <rect width={220} height={260} fill="#b8b0a0" /><Crop x={0} y={0} w={220} h={260} vy={70} vh={560}><Islambouli rifle={false} /></Crop>
        </PhotoFrame>
        <StreetSign x={440} y={420} k={pop(t, wn(104) - 0.1)} s={0.95} name="خالد اسلامبولی" />
        <Vignette o={0.45} />
      </Stage>
    );
  }
  const brk = lerp(t, wn(112), wn(112) + 0.4, 0, 1);
  return (
    <Stage>
      <BG id="s8bg" stops={[[0, "#1a1c24"], [1, "#2c2a30"]]} />
      <g transform={`translate(${-brk * 30} 0) rotate(${-brk * 4} 200 700)`}><g transform="translate(60 560)"><IranFlag w={320} t={t} /></g></g>
      <g transform={`translate(${brk * 30} 0) rotate(${brk * 4} 880 700)`}><Flag x={700} y={560} w={320} t={t} /></g>
      {/* the bridge between them, snapping */}
      <g stroke="#c9a030" strokeWidth={14} strokeLinecap="round">
        <path d={`M 380 700 L ${540 - brk * 30} ${700 + brk * 60}`} />
        <path d={`M 700 700 L ${540 + brk * 30} ${700 + brk * 60}`} />
      </g>
      {brk > 0 && <path d="M 530 650 L 550 690 L 525 720 L 555 760" stroke="#ff3a2a" strokeWidth={8} fill="none" />}
      <At x={540} y={1500} h={760}><Mubarak variant="president" mood="stern" blink={blinkAt(t, 2)} /></At>
      <Label x={540} y={430} k={pop(t, wn(110))} text="رابطه‌ی ایران و مصر: قطع" bg="#c4161c" fg="#fff" s={44} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S9 «توی اتیوپی، به ماشینش رگبار بستن؛ به راننده گفت: «برگرد فرودگاه»؛ و زنده موند.» — Addis Ababa, 26 June 1995: the
// armoured Mercedes speeds in from the airport; gunmen jump up behind a parked truck and rake it; sparks and webbed
// glass; the car brakes, swings round in a U-turn and races back while the bullets still hit; then the plane lifts off.
const LIMO_HITS: [number, number][] = [[60, -190], [-120, -180], [140, -100], [-60, -90], [210, -150], [-260, -100], [20, -60], [100, -200], [-150, -120], [300, -100]];
const S9: React.FC = () => {
  const t = useT();
  const a = cl(9), b = cl(10), shoot = wn(118) - 0.1, turn = wn(121), back = wn(124) + 0.1, live = wn(125);
  // car x: drives in, brakes under fire, U-turn (scaleX 1 → -1), then races off to the left
  const cx = t < shoot ? lerp(t, a, shoot + 0.3, -500, 420) : t < turn ? lerp(t, shoot, turn, 420, 520) : t < back ? 520 : lerp(t, back, live + 0.2, 520, -700);
  const dir = t < turn ? 1 : t < back ? Math.cos(lin(t, turn, back, 0, Math.PI)) : -1;
  const nh = Math.floor(lin(t, shoot + 0.1, live, 0, LIMO_HITS.length));
  const firing = t > shoot && t < live + 0.4;
  const scroll = (t - a) * (t < shoot ? 900 : t < back ? 120 : -900);
  const pass = <At x={-95} y={24} h={300}><Mubarak variant="president" mood={t > shoot ? "scared" : "neutral"} blink={blinkAt(t, 2)} talk={t > wn(122) && t < live ? talkAt(t) : 0} /></At>;
  if (t < live + 0.25) {
    return (
      <Stage>
        <SmokeF />
        <BG id="s9sky" stops={[[0, "#7ab0d8"], [0.6, "#dce8e0"], [1, "#e8dcc4"]]} />
        {/* Entoto hills, eucalyptus, the city; parallax */}
        <g transform={`translate(${-(scroll * 0.15) % 600} 0)`}>{[0, 1, 2].map((k) => <path key={k} transform={`translate(${k * 600} 0)`} d="M -100 1000 Q 100 820 300 920 Q 450 840 600 960 L 600 1120 L -100 1120 Z" fill="#6a8a5a" />)}</g>
        <g transform={`translate(${-(scroll * 0.4) % 400} 0)`}>{Array.from({ length: 8 }, (_, i) => <g key={i} transform={`translate(${i * 200 - 100} 1140)`}><rect x={-6} y={-200} width={12} height={200} fill="#8a6a4a" /><ellipse cx={0} cy={-230} rx={50} ry={90} fill="#4a7a4a" stroke={INK} strokeWidth={3} /></g>)}</g>
        <rect x={-100} y={1160} width={1280} height={800} fill="#6a6a6a" />
        <rect x={-100} y={1150} width={1280} height={20} fill="#a8a090" />
        <g transform={`translate(${-(scroll) % 240} 0)`}>{Array.from({ length: 8 }, (_, i) => <rect key={i} x={i * 240 - 120} y={1330} width={110} height={12} fill="#f4f4f0" />)}</g>
        <Cam z={lin(t, a, live, 1.0, 1.08)} cx={540} cy={1300} dx={firing ? Math.sin(t * 47) * 6 : 0} dy={firing ? Math.cos(t * 53) * 4 : 0}>
          {/* the gunmen behind a parked blue minibus on the far side */}
          <g transform={`translate(${1500 - lerp(t, shoot - 0.8, shoot, 0, 780)} 0)`}>
            <rect x={-60} y={1050} width={420} height={170} rx={20} fill="#2a5aa8" stroke={INK} strokeWidth={5} />
            {[0, 1, 2, 3].map((i) => <rect key={i} x={-40 + i * 95} y={1070} width={80} height={60} fill="#9ac0d8" stroke={INK} strokeWidth={3} />)}
            {[30, 280].map((x) => <circle key={x} cx={x} cy={1225} r={34} fill="#141414" stroke={INK} strokeWidth={4} />)}
          </g>
          {t > shoot - 0.2 && [0, 1].map((i) => (
            <g key={i}>
              <At x={770 + i * 120} y={lerp(t, shoot - 0.2, shoot + 0.1, 1350, 1130) + i * 10} h={560} flip><Gunman seed={i + 1} mask={i === 0} /></At>
              {firing && <Muzzle x={690 + i * 120} y={940 + i * 10} t={t} seed={i} s={1.1} dir={-1} />}
            </g>
          ))}
          {firing && <Tracers t={t} x0={680} y0={960} x1={cx + 60} y1={1180} n={8} spread={120} />}
          {/* the car */}
          <g transform={`translate(${cx} 1330) scale(${dir} 1)`}>
            <Limo x={0} y={0} s={0.95} t={t} spin={t < back ? (t < turn ? t * 600 : 0) : -t * 900} holes={LIMO_HITS.slice(0, nh)} crack={lin(t, shoot, live, 0, 1)} brake={t > shoot && t < back ? 1 : 0} pass={pass} />
          </g>
          {firing && [0, 1, 2].map((i) => <Sparks key={i} x={cx + (rnd(Math.floor(t * 6) + i) - 0.5) * 500} y={1330 - 60 - rnd(Math.floor(t * 6) + i + 9) * 140} t={t} seed={i} s={0.8} />)}
          {/* skid marks + tyre smoke when braking and turning */}
          {t > shoot + 0.2 && <path d={`M ${cx - 420} 1336 L ${cx - 120} 1332`} stroke="#1a1a1a" strokeWidth={10} opacity={0.5} />}
          {t > turn - 0.2 && t < live && <Smoke x={cx} y={1330} t={t} s={0.45} c="#c8c0b0" o={0.5} />}
        </Cam>
        <DateTag x={330} y={360} k={pop(t, a + 0.05)} text="۲۶ ژوئن ۱۹۹۵" />
        <MapPin2 x={640} y={500} k={pop(t, wn(115) - 0.1)} label="آدیس‌آبابا" />
        <Label x={540} y={620} k={pop(t, wn(119))} text="ماشینِ ضدگلوله" bg="#c4161c" fg="#fff" s={44} />
        <Bubble x={560} y={820} k={pop(t, wn(123) - 0.1) * (1 - fade(t, live, live + 0.2))} text="برگرد فرودگاه!" s={58} />
        <Vignette o={0.4} />
      </Stage>
    );
  }
  return (
    <Stage>
      <BG id="s9sky2" stops={[[0, "#5a9ad0"], [1, "#e8e4d8"]]} />
      <path d="M -100 1200 Q 300 1080 600 1160 Q 900 1090 1180 1160 L 1180 1300 L -100 1300 Z" fill="#6a8a5a" />
      <rect x={-100} y={1290} width={1280} height={700} fill="#8a8a80" />
      <Boeing707 x={lerp(t, live + 0.25, b, 200, 900)} y={lerp(t, live + 0.25, b, 1260, 900)} s={0.9} rot={-12} plain />
      <Stamp x={540} y={560} k={fade(t, live + 0.3, live + 0.55)} text="زنده موند" color="#1f8a4c" s={92} rot={-8} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S10 «یه روزنامه‌نگار، فقط به خاطرِ نوشتن درباره‌ی بیماریش، محکوم به زندان شد.» — the printing press rolls; the
// editor at his desk; the front page «رئیس‌جمهور بیمار است؟» slaps down; the gavel; the bars drop over him.
const S10: React.FC = () => {
  const t = useT();
  const a = cl(10), b = cl(11), pg = wn(133) - 0.1, gv = wn(136) - 0.05, bars = wn(138);
  return (
    <Stage>
      <BG id="s10bg" stops={[[0, "#2a2a30"], [1, "#4a4440"]]} />
      <Cam z={lin(t, a, b, 1.0, 1.08)} cx={540} cy={1200}>
        {/* the rotary press behind */}
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(${200 + i * 340} 700)`}><circle r={90} fill="#5a5a60" stroke={INK} strokeWidth={6} /><g transform={`rotate(${t * 300 + i * 40})`}>{[0, 60, 120].map((r) => <path key={r} d={`M 0 0 L ${Math.cos(r) * 80} ${Math.sin(r) * 80}`} stroke="#3a3a40" strokeWidth={8} transform={`rotate(${r})`} />)}</g></g>)}
        <path d={`M -100 ${780} H 1180`} stroke="#f4efe2" strokeWidth={60} />
        {Array.from({ length: 10 }, (_, i) => <rect key={i} x={((i * 150 + t * 500) % 1400) - 150} y={758} width={90} height={44} fill="#c8c0b0" />)}
        <At x={540} y={1500} h={880}><Journalist mood={t > gv ? "scared" : "neutral"} blink={blinkAt(t, 3)} talk={0} /></At>
        <path d="M 120 1300 L 960 1300 L 980 1500 L 100 1500 Z" fill="#5a3a22" stroke={INK} strokeWidth={6} />
        <rect x={200} y={1220} width={160} height={90} rx={6} fill="#3a3a3a" stroke={INK} strokeWidth={4} />
        {t > bars && <CellBars x0={-100} x1={1180} y0={300} y1={1500} drop={lerp(t, bars, bars + 0.4, 0, 1)} n={9} />}
      </Cam>
      {t > pg && t < gv + 0.4 && <Paper x={lerp(t, pg, pg + 0.35, 1400, 560)} y={900} s={0.8} rot={lerp(t, pg, pg + 0.35, 30, -6)} head="رئیس‌جمهور بیمار است؟" photo={<g><rect width={240} height={200} fill="#b8b0a0" /><Crop x={0} y={0} w={240} h={200} vy={70} vh={520}><Mubarak variant="old" /></Crop></g>} />}
      {t > gv - 0.2 && <Gavel x={780} y={500} s={1.1} hit={lin(t, gv - 0.2, gv, 0, 1) - lin(t, gv + 0.2, gv + 0.5, 0, 0.6)} />}
      <Flash t={t} at={gv} d={0.18} />
      <DateTag x={300} y={360} k={pop(t, wn(129) - 0.1)} text="ابراهیم عیسی، ۲۰۰۸" />
      <Stamp x={540} y={1180} k={fade(t, gv + 0.05, gv + 0.3)} text="محکوم" s={90} rot={-8} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S11 «می‌گفتن ثروتِ خانواده‌ش، تا هفتاد میلیارد دلار بود.» — a dark vault, a spotlight: gold bars pile up, dollar
// bills rain; Mubarak behind the pile; the counter runs to 70 billion.
const S11: React.FC = () => {
  const t = useT();
  const a = cl(11), b = cl(12), cnt = wn(143);
  const v = lin(t, cnt, wn(146), 0, 70);
  return (
    <Stage>
      <BG id="s11bg" stops={[[0, "#0e0c08"], [1, "#2a2010"]]} />
      <path d="M 540 0 L 120 1600 L 960 1600 Z" fill="#fff2c0" opacity={0.08} />
      <Cam z={lin(t, a, b, 1.05, 1.0)} cx={540} cy={1300}>
        <At x={540} y={1420} h={800}><Mubarak variant="old" mood="smile" blink={blinkAt(t, 1)} /></At>
        <Gold x={540} y={1520} s={1.25} n={lin(t, a, b, 0.4, 1)} />
        {Array.from({ length: 16 }, (_, i) => { const k = ((t - a) * 0.6 + rnd(i)) % 1; return <Bill key={i} x={rnd(i + 3) * W} y={-100 + k * 1700} rot={t * 90 * (i % 2 ? 1 : -1) + i * 30} s={0.8} />; })}
      </Cam>
      <Glow x={540} y={1300} r={300} c="#ffcc33" o={0.2} />
      <g transform={`translate(540 520) scale(${pop(t, cnt - 0.1)})`}>
        <rect x={-330} y={-110} width={660} height={220} rx={24} fill="#111" stroke="#ffcc33" strokeWidth={7} />
        <Txt x={0} y={10} s={110} fill="#ffcc33">{fa(Math.round(v))}</Txt>
        <Txt x={0} y={80} s={46} fill="#f4efe2">میلیارد دلار</Txt>
      </g>
      <Label x={540} y={330} k={pop(t, wn(140))} text="«می‌گفتن…»" bg="#f4efe2" fg={INK} s={44} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S12 «ولی سالِ ۲۰۱۱، یه میوه‌فروشِ جوون توی تونس، خودش رو آتیش زد؛ و آتیشش به قاهره رسید.» — Sidi Bouzid: whitewashed
// walls, the Tunisian flag; Bouazizi pushes his fruit cart; then the scene goes dark — his silhouette becomes a column of
// fire whose embers rise into the sky; they fly across the map of North Africa from Tunisia to Cairo, which catches.
type V = { lon0: number; lat0: number; k: number; cx: number; cy: number };
const NA: V = { lon0: 20, lat0: 30, k: 44, cx: 540, cy: 1000 };
const pr = (v: V, lon: number, lat: number): [number, number] => [v.cx + (lon - v.lon0) * v.k, v.cy - (lat - v.lat0) * v.k];
const MapNA: React.FC<{ v: V; fill?: Record<string, string> }> = ({ v, fill = {} }) => (
  <g>
    <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#2a3a4a" />
    <g transform={`translate(${v.cx - v.lon0 * v.k} ${v.cy + v.lat0 * v.k}) scale(${v.k})`} strokeLinejoin="round">
      {Object.entries(GEO_ME).map(([c, d]) => <path key={c} d={d} fill={fill[c] ?? "#5a5448"} stroke="#1a1410" strokeWidth={2} vectorEffect="non-scaling-stroke" />)}
    </g>
  </g>
);
const TnFlag: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M 0 0 V ${w * 1.4}`} stroke="#8a8680" strokeWidth={6} />
    <rect x={0} y={0} width={w} height={w * 0.66} fill="#e70013" stroke={INK} strokeWidth={3} />
    <circle cx={w / 2} cy={w * 0.33} r={w * 0.17} fill="#fff" />
    <circle cx={w / 2 + 2} cy={w * 0.33} r={w * 0.11} fill="#e70013" /><circle cx={w / 2 + 6} cy={w * 0.33} r={w * 0.09} fill="#fff" />
  </g>
);
const S12: React.FC = () => {
  const t = useT();
  const a = cl(12), b = cl(13), fire = wn(159) - 0.05, map = wn(164) - 0.05;
  if (t < fire) {
    return (
      <Stage>
        <BG id="s12sky" stops={[[0, "#8ac0e8"], [1, "#f4ecd8"]]} />
        <Cam z={lin(t, a, fire, 1.0, 1.1)} cx={540} cy={1250}>
          {/* whitewashed low buildings with blue doors */}
          {[[-60, 300], [260, 380], [660, 320], [900, 420]].map(([x, h], i) => <g key={i}><rect x={x} y={1260 - h} width={260} height={h} fill="#f4f0e6" stroke={INK} strokeWidth={5} /><rect x={x + 90} y={1260 - 160} width={80} height={160} rx={30} fill="#2a6ab0" stroke={INK} strokeWidth={4} /><rect x={x + 30} y={1260 - h + 50} width={50} height={60} fill="#2a6ab0" stroke={INK} strokeWidth={3} /></g>)}
          <TnFlag x={700} y={760} w={130} />
          <Palm x={600} y={1260} s={0.8} t={t} />
          <rect x={-100} y={1260} width={1280} height={700} fill="#d8c8a8" />
          <Walker t={t} t0={a} t1={fire} x0={-150} x1={560} y0={1560} y1={1560} h0={760} h1={760} seed={2}><Bouazizi mood="neutral" blink={blinkAt(t, 1)} /></Walker>
          <g transform={`translate(${lin(t, a, fire, -150, 560) + 260} 1470)`}><FruitCart w={340} /></g>
        </Cam>
        <NameCard x={540} y={420} k={pop(t, wn(155) - 0.1)} name="محمد بوعزیزی" sub="میوه‌فروش، ۲۶ ساله" />
        <MapPin2 x={240} y={700} k={pop(t, wn(158) - 0.1)} label="سیدی بوزید، تونس" />
        <Vignette o={0.35} />
      </Stage>
    );
  }
  if (t < map) {
    const burn = lerp(t, fire, fire + 0.6, 0, 1);
    return (
      <Stage>
        <BG id="s12dark" stops={[[0, "#0a0606"], [1, "#2a1008"]]} />
        <Glow x={540} y={1100} r={500} c="#ff6a1a" o={0.45 * burn} />
        <Cam z={lin(t, fire, map, 1.0, 1.12)} cx={540} cy={1100}>
          <g style={{ filter: "brightness(0)" }} opacity={1 - burn * 0.7}><At x={540} y={1500} h={900}><Bouazizi /></At></g>
          <Flames x={540} y={1500} w={420 * burn + 40} h={1000 * burn} t={t} />
          <Embers x={540} y={1200} t={t} w={400} n={34} h={1200} />
        </Cam>
        <Txt x={540} y={420} s={60} fill="#ffcc33" stroke="#000" sw={10} o={fade(t, fire + 0.3, fire + 0.7)}>۱۷ دسامبرِ ۲۰۱۰</Txt>
        <Vignette o={0.6} />
      </Stage>
    );
  }
  const [tx, ty] = pr(NA, 9.5, 34.8), [ex, ey] = pr(NA, 31.24, 30.04);
  const k = lerp(t, map + 0.2, b - 0.3, 0, 1);
  const mx = (tx + ex) / 2, my = Math.min(ty, ey) - 320;
  const pt = (u: number): [number, number] => [(1 - u) ** 2 * tx + 2 * (1 - u) * u * mx + u * u * ex, (1 - u) ** 2 * ty + 2 * (1 - u) * u * my + u * u * ey];
  const [hx, hy] = pt(k);
  const caught = k > 0.98;
  return (
    <Stage>
      <SmokeF />
      <Cam z={lin(t, map, b, 1.0, 1.1)} cx={540} cy={1000}>
        <MapNA v={NA} fill={{ TN: "#c84a1a", EG: caught ? "#c84a1a" : "#5a5448" }} />
        <path d={`M ${tx} ${ty} Q ${mx} ${my} ${hx} ${hy}`} stroke="#ff8a2a" strokeWidth={10} fill="none" strokeDasharray="22 14" opacity={0.9} />
        <Flames x={tx} y={ty + 10} w={120} h={180} t={t} />
        <Embers x={hx} y={hy + 40} t={t} w={80} n={14} h={200} />
        <circle cx={hx} cy={hy} r={26} fill="#ffd25a" /><circle cx={hx} cy={hy} r={60} fill="#ff6a1a" opacity={0.35} />
        {caught && <Flames x={ex} y={ey + 10} w={160} h={lin(t, map + 0.2 + (b - 0.5 - map), b, 60, 240)} t={t} />}
        {caught && <Glow x={ex} y={ey} r={200} c="#ff6a1a" o={0.5} />}
      </Cam>
      <MapPin2 x={tx - 10} y={ty - 40} k={pop(t, map)} label="تونس" s={0.8} />
      <MapPin2 x={ex} y={ey - 40} k={pop(t, wn(166) - 0.1)} label="قاهره" s={0.8} />
      <Label x={540} y={420} k={pop(t, wn(165))} text="بهارِ عربی" bg="#c4161c" fg="#fff" s={56} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S13 «میدانِ تحریر پُر از معترض شد، و مبارک اینترنتِ کلِ مصر رو قطع کرد.» — Tahrir at dusk: the Mogamma behind,
// a sea of flags and «ارحل» signs; on «قطع» every phone in the crowd loses its signal and the map of Egypt goes dark.
const Mogamma: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -420 0 L -420 -420 Q 0 -470 420 -420 L 420 0 Z" fill="#c8b89a" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 12 }, (_, r) => Array.from({ length: 22 }, (_, i) => <rect key={`${r}-${i}`} x={-400 + i * 36} y={-400 + r * 32} width={20} height={18} fill="#4a4038" />))}
  </g>
);
const S13: React.FC = () => {
  const t = useT();
  const a = cl(13), b = cl(14), net = wn(175) - 0.05, off = wn(180);
  if (t < net) {
    return (
      <Stage>
        <BG id="s13sky" stops={[[0, "#2a3060"], [0.6, "#c86a4a"], [1, "#e8a060"]]} />
        <Cam z={lin(t, a, net, 1.15, 1.0)} cx={540} cy={1200}>
          <Mogamma x={540} y={1150} s={1.1} />
          <rect x={-100} y={1140} width={1280} height={800} fill="#3a3430" />
          <T55 x={880} y={1220} s={0.6} t={t} />
          <Crowd y={1180} rows={4} n={11} s={1.0} t={t} cheer={1} dark />
          {Array.from({ length: 7 }, (_, i) => <g key={i} transform={`translate(${60 + i * 160} ${1080 + (i % 2) * 50}) rotate(${Math.sin(t * 3 + i) * 8})`}><EgyFlag w={90} t={t + i} /></g>)}
          <At x={300} y={1560} h={820}><Protester seed={0} blink={blinkAt(t, 1)} talk={talkAt(t + 1)} /></At>
          <At x={780} y={1580} h={800} flip><Protester kind="woman" seed={1} blink={blinkAt(t, 4)} talk={talkAt(t)} /></At>
        </Cam>
        <DateTag x={540} y={360} k={pop(t, a + 0.05)} text="میدانِ تحریر، ۲۰۱۱" />
        <Label x={540} y={490} k={pop(t, wn(172))} text="صدها هزار نفر" bg="#c4161c" fg="#fff" s={46} />
        <Vignette o={0.45} />
      </Stage>
    );
  }
  const o = t > off ? 1 : 0;
  const [ex, ey] = pr({ lon0: 30, lat0: 27, k: 70, cx: 540, cy: 1050 }, 30, 27);
  return (
    <Stage>
      <BG id="s13bg" stops={[[0, "#0e1220"], [1, "#1a2030"]]} />
      <Cam z={lin(t, net, b, 1.0, 1.06)} cx={540} cy={1000} dx={shake(t, off, 0.4, 10)}>
        <g opacity={0.9}><MapNA v={{ lon0: 30, lat0: 27, k: 70, cx: 540, cy: 1050 }} fill={{ EG: t > off ? "#1a1a1e" : "#3a78c8" }} /></g>
        {t <= off && Array.from({ length: 20 }, (_, i) => <circle key={i} cx={ex - 300 + rnd(i) * 600} cy={ey - 350 + rnd(i + 4) * 600} r={6} fill="#9ad0ff" opacity={0.5 + 0.5 * Math.sin(t * 8 + i)} />)}
        {[0, 1, 2, 3, 4].map((i) => <Phone key={i} x={150 + i * 195} y={1360 + (i % 2) * 40} s={0.9} off={o} rot={(i - 2) * 6} />)}
      </Cam>
      <Flash t={t} at={off} d={0.2} color="#000" />
      <Stamp x={540} y={560} k={fade(t, off, off + 0.25)} text="اینترنت قطع شد" s={84} rot={-6} />
      <Label x={540} y={400} k={pop(t, wn(176))} text="۲۸ ژانویه ۲۰۱۱" s={46} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S14 «ولی هجده روز بعد، مبارک تسلیم شد و رفت.» — the days tear off to 18; Mubarak walks to the helicopter, which
// lifts off and banks away; Tahrir erupts in fireworks and flags.
const S14: React.FC = () => {
  const t = useT();
  const a = cl(14), b = cl(15), go = wn(186) - 0.05, lift = wn(189) - 0.1;
  if (t < go) {
    const d = Math.round(lin(t, a + 0.1, go - 0.1, 1, 18));
    return (
      <Stage>
        <BG id="s14bg" stops={[[0, "#14141e"], [1, "#24242e"]]} />
        <Crowd y={1450} rows={3} n={10} s={0.9} t={t} cheer={0.6} dark />
        <CalPage x={540} y={850} k={pop(t, a)} day={fa(d)} month="روز" s={1.5} />
        <Vignette o={0.5} />
      </Stage>
    );
  }
  if (t < lift + 0.6) {
    return (
      <Stage>
        <BG id="s14sky" stops={[[0, "#6a7a98"], [1, "#e0c8a8"]]} />
        <rect x={-100} y={1300} width={1280} height={700} fill="#8a8a80" />
        <circle cx={700} cy={1350} r={130} fill="none" stroke="#f4f4f0" strokeWidth={10} /><Txt x={700} y={1380} s={90} fill="#f4f4f0">H</Txt>
        <Heli x={700} y={1300 - lerp(t, lift, lift + 1, 0, 400)} s={1.0} t={t} rot={-lerp(t, lift, lift + 1, 0, 8)} />
        {t < lift && <Walker t={t} t0={go} t1={lift} x0={150} x1={480} y0={1500} y1={1440} h0={760} h1={700} seed={1}><Mubarak variant="old" mood="stern" blink={blinkAt(t, 2)} /></Walker>}
        <Stamp x={540} y={480} k={fade(t, wn(187), wn(187) + 0.25)} text="استعفا" s={110} rot={-8} />
        <DateTag x={540} y={680} k={pop(t, wn(188))} text="۱۱ فوریه ۲۰۱۱" />
        <Vignette o={0.4} />
      </Stage>
    );
  }
  return (
    <Stage>
      <BG id="s14night" stops={[[0, "#0a0e22"], [1, "#2a2440"]]} />
      <Fireworks t={t} bursts={[[200, 400, lift + 0.6, "#ff4a4a"], [800, 330, lift + 0.8, "#ffd24a"], [520, 560, lift + 1.0, "#ffffff"], [300, 700, lift + 1.2, "#5ad0ff"]]} />
      <Heli x={lerp(t, lift + 0.6, b, 700, 1400)} y={lerp(t, lift + 0.6, b, 900, 600)} s={0.35} t={t} rot={-6} />
      <Mogamma x={540} y={1250} s={1.0} />
      <rect x={-100} y={1240} width={1280} height={700} fill="#2a2420" />
      <Crowd y={1300} rows={4} n={11} s={1.0} t={t} cheer={1} dark />
      {Array.from({ length: 6 }, (_, i) => <g key={i} transform={`translate(${80 + i * 180} ${1150 + (i % 2) * 40}) rotate(${Math.sin(t * 4 + i) * 10})`}><EgyFlag w={100} t={t + i} /></g>)}
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S15 «مردی که سی سال قاضی‌ها رو خودش انتخاب می‌کرد، روی تختِ بیمارستان، توی قفس، به دادگاه رسوندنش.» — first the
// president at his desk signing judges into their seats (the robes light up one by one); then the courtroom: the
// gurney is wheeled into the black cage.
const S15: React.FC = () => {
  const t = useT();
  const b = cl(16), court = wn(200) - 0.05;
  if (t < court) {
    const n = Math.floor(lin(t, wn(195), court - 0.2, 0, 5));
    return (
      <Stage>
        <BG id="s15bg" stops={[[0, "#2a1a14"], [1, "#4a2e1e"]]} />
        <Txt x={540} y={340} s={60} fill="#ffcc33" stroke="#000" sw={10} o={fade(t, wn(193), wn(193) + 0.3)}>۳۰ سال</Txt>
        {Array.from({ length: 5 }, (_, i) => (
          <g key={i} transform={`translate(${130 + i * 205} 760) scale(${i < n ? 1 : 0.9})`} opacity={i < n ? 1 : 0.35}>
            <rect x={-90} y={-170} width={180} height={300} rx={10} fill="#1a1a1a" stroke="#c9a030" strokeWidth={4} />
            <At x={0} y={150} h={330}><Official tone={i % 3} seed={i} hat={false} glasses={i % 2 === 0} /></At>
            <path d="M -60 40 L 60 130" stroke="#1f7a4a" strokeWidth={18} />
            {i < n && <g transform={`translate(50 -140) scale(${pop(t, wn(195) + i * 0.3)})`}><circle r={28} fill="#c4161c" /><path d="M -12 0 L -2 10 L 14 -10" stroke="#fff" strokeWidth={6} fill="none" /></g>}
          </g>
        ))}
        <At x={540} y={1560} h={800}><Mubarak variant="president" mood="smile" blink={blinkAt(t, 1)} wave={Math.max(0, Math.sin(t * 6))} /></At>
        <Label x={540} y={1060} k={pop(t, wn(198))} text="قاضی‌ها رو خودش انتخاب می‌کرد" s={40} />
        <Vignette o={0.5} />
      </Stage>
    );
  }
  const gx = lerp(t, court, court + 1.6, -700, 160);
  return (
    <Stage>
      <BG id="s15court" stops={[[0, "#6a4a30"], [1, "#3a2818"]]} />
      <Cam z={lin(t, court, b, 1.0, 1.1)} cx={600} cy={1200}>
        {/* the bench with the eagle */}
        <rect x={-100} y={600} width={1280} height={360} fill="#5a3a22" stroke={INK} strokeWidth={6} />
        <g transform="translate(540 680)"><path d="M -60 -20 L 0 -50 L 60 -20 L 40 60 L 0 80 L -40 60 Z" fill="#c09300" stroke={INK} strokeWidth={4} /></g>
        {[240, 540, 840].map((x, i) => <At key={i} x={x} y={960} h={420}><Official tone={i} seed={i + 2} hat={false} glasses={i === 1} /></At>)}
        <rect x={-100} y={900} width={1280} height={80} fill="#4a2a14" stroke={INK} strokeWidth={6} />
        <rect x={-100} y={980} width={1280} height={1000} fill="#8a6a4a" />
        {/* gurney wheeled in */}
        <g transform={`translate(${gx} 1000) scale(0.8)`}><MubarakGurney height={500} wave={0} /></g>
        <g transform="translate(60 900)"><Cage w={1000} h={620} /></g>
      </Cam>
      <DateTag x={540} y={360} k={pop(t, court + 0.1)} text="۳ اوت ۲۰۱۱" />
      <Label x={540} y={490} k={pop(t, wn(204))} text="توی قفس" bg="#c4161c" fg="#fff" s={48} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S16 «با عینکِ آفتابی، از توی قفس برای طرفدارهاش دست تکون می‌داد.» — close on the gurney behind the mesh: dark
// glasses, a slow wave; camera flashes pop; outside, a few supporters lift his portrait.
const S16: React.FC = () => {
  const t = useT();
  const a = cl(16), b = cl(17), wv = wn(216) - 0.1;
  const waveK = t > wv ? (Math.sin((t - wv) * 7) + 1) / 2 : 0;
  return (
    <Stage>
      <BG id="s16bg" stops={[[0, "#4a3220"], [1, "#2a1c12"]]} />
      <Cam z={lin(t, a, b, 1.0, 1.12)} cx={540} cy={1000}>
        <g transform="translate(-200 620) scale(1.7)"><MubarakGurney height={500} wave={waveK} /></g>
        <Cage w={W + 200} h={1500} />
      </Cam>
      {Array.from({ length: 6 }, (_, i) => { const at = a + 0.3 + i * 0.55; return t > at && t < at + 0.12 ? <circle key={i} cx={150 + rnd(i) * 800} cy={1300 + rnd(i + 3) * 200} r={90} fill="#fff" opacity={0.8} /> : null; })}
      <Label x={330} y={420} k={pop(t, wn(209) - 0.1)} text="عینکِ آفتابی" s={48} />
      <PhotoFrame x={820} y={1250} w={200} h={240} k={pop(t, wn(215) - 0.1)} rot={-6} label="طرفدارها">
        <rect width={200} height={240} fill="#d8ccb4" /><Crop x={0} y={0} w={200} h={240} vy={70} vh={560}><Mubarak variant="president" mood="smile" /></Crop>
      </PhotoFrame>
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S17 «حبسِ ابد گرفت؛ و خودش و دو تا پسرش، توی یه زندان، به جرمِ فساد زندانی شدن.» — the gavel and the stamp; then
// Tora prison at dusk; inside, the father and the two sons in white behind the bars.
const S17: React.FC = () => {
  const t = useT();
  const a = cl(17), b = cl(18), jail = wn(222) - 0.05, bars = wn(230) - 0.1;
  if (t < jail) {
    return (
      <Stage>
        <BG id="s17bg" stops={[[0, "#1a1210"], [1, "#3a2418"]]} />
        <Gavel x={540} y={1050} s={2.0} hit={lin(t, a, wn(220), 0, 1)} />
        <Flash t={t} at={wn(220)} d={0.2} />
        <Stamp x={540} y={600} k={fade(t, wn(220), wn(220) + 0.25)} text="حبسِ ابد" s={120} rot={-8} />
        <DateTag x={540} y={1380} k={pop(t, wn(221))} text="ژوئن ۲۰۱۲" />
        <Vignette o={0.5} />
      </Stage>
    );
  }
  return (
    <Stage>
      <BG id="s17cell" stops={[[0, "#3a3a40"], [1, "#24242a"]]} />
      <Cam z={lin(t, jail, b, 1.12, 1.0)} cx={540} cy={1100}>
        <rect x={380} y={420} width={320} height={200} fill="#1a2440" stroke={INK} strokeWidth={6} />
        {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${420 + i * 60} 420 V 620`} stroke="#5a5a60" strokeWidth={10} />)}
        <path d="M 540 620 L 320 1500 L 760 1500 Z" fill="#c8d4ff" opacity={0.08} />
        <At x={260} y={1500} h={800}><Gamal mood="neutral" blink={blinkAt(t, 1)} /></At>
        <At x={540} y={1500} h={830}><Mubarak variant="prison" mood="stern" blink={blinkAt(t, 3)} /></At>
        <At x={820} y={1500} h={790}><Alaa mood="neutral" blink={blinkAt(t, 5)} /></At>
        {t > bars && <CellBars x0={-100} x1={1180} y0={300} y1={1540} drop={lerp(t, bars, bars + 0.4, 0, 1)} n={9} />}
      </Cam>
      <NamePlate x={260} y={620} k={pop(t, wn(225))} text="جمال" s={0.6} />
      <NamePlate x={820} y={620} k={pop(t, wn(226))} text="علاء" s={0.6} />
      <Label x={540} y={330} k={pop(t, wn(229))} text="زندانِ طُره، قاهره" s={46} />
      <Stamp x={540} y={1380} k={fade(t, wn(233) - 0.05, wn(233) + 0.2)} text="فساد" s={90} rot={-8} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S18 «ولی چند سال بعد، تبرئه شد، و آزاد شد.» — the cell door swings open onto daylight; Mubarak steps out; a green
// «تبرئه» stamp; March 2017.
const S18: React.FC = () => {
  const t = useT();
  const b = cl(19), op = wn(240) - 0.05, out = wn(242);
  const door = lerp(t, op, op + 0.6, 0, 1);
  return (
    <Stage>
      <BG id="s18bg" stops={[[0, "#24242a"], [1, "#3a3a40"]]} />
      <rect x={300} y={500} width={480} height={1000} fill="#fff6d8" />
      <Glow x={540} y={1000} r={420} c="#fff2c0" o={0.6 * door} />
      <Walker t={t} t0={out} t1={b} x0={540} x1={560} y0={1480} y1={1600} h0={800} h1={980} seed={1}><Mubarak variant="old" mood="smile" blink={blinkAt(t, 2)} /></Walker>
      {t < out && <At x={540} y={1480} h={800}><Mubarak variant="prison" mood="neutral" blink={blinkAt(t, 2)} /></At>}
      {/* the barred door, swinging open (perspective squash) */}
      <g transform={`translate(300 500) scale(${1 - door * 0.85} 1)`}>
        <rect x={0} y={0} width={480} height={1000} fill="#4a4a52" stroke={INK} strokeWidth={8} />
        {Array.from({ length: 7 }, (_, i) => <rect key={i} x={30 + i * 64} y={40} width={22} height={920} fill="#2a2a30" />)}
        <rect x={0} y={460} width={480} height={30} fill="#2a2a30" />
      </g>
      <rect x={-100} y={400} width={400} height={1200} fill="#2a2a30" /><rect x={780} y={400} width={400} height={1200} fill="#2a2a30" />
      <Stamp x={540} y={360} k={fade(t, wn(240), wn(240) + 0.25)} text="تبرئه" color="#1f8a4c" s={110} rot={-8} />
      <DateTag x={540} y={1360} k={pop(t, wn(243))} text="مارسِ ۲۰۱۷" />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S19 «سرانجام، سالِ ۲۰۲۰ که مُرد، رئیس‌جمهورِ مصر براش تشییعِ نظامی گرفت.» — grey February morning: the flag-draped
// coffin on a gun carriage rolls past a line of saluting soldiers; President Sisi stands before it; the camera lifts to
// the flag at half-mast.
const S19: React.FC = () => {
  const t = useT();
  const a = cl(19), b = T0, ss = wn(253) - 0.05;
  const cx = lerp(t, a, b, -300, 620);
  return (
    <Stage>
      <BG id="s19sky" stops={[[0, "#6a7280"], [0.7, "#bcc0c4"], [1, "#d8d4c8"]]} />
      <Clouds t={t} y={300} color="#9aa0a8" o={0.7} speed={10} />
      <Cam z={lin(t, a, b, 1.0, 1.1)} cx={540} cy={1250} dy={lerp(t, b - 1.2, b, 0, 140)}>
        <Pyramids x={540} y={1060} s={0.6} />
        <rect x={-100} y={1050} width={1280} height={900} fill="#a8a090" />
        {/* the flag at half-mast */}
        <path d="M 940 520 V 1060" stroke="#8a8680" strokeWidth={10} />
        <g transform="translate(944 700)"><EgyFlag w={150} t={t} pole={false} /></g>
        {/* honour guard */}
        {Array.from({ length: 5 }, (_, i) => <At key={i} x={60 + i * 120} y={1240} h={430}><Soldier seed={i} variant="army" /></At>)}
        {/* gun carriage with the coffin */}
        <g transform={`translate(${cx} 1340)`}>
          <rect x={-260} y={-50} width={520} height={34} fill="#4a4a3a" stroke={INK} strokeWidth={5} />
          {[-180, 180].map((wx) => <g key={wx} transform={`translate(${wx} 10) rotate(${t * 90})`}><circle r={54} fill="#3a3a2e" stroke={INK} strokeWidth={5} />{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M 0 0 l ${Math.cos(i * 0.785) * 48} ${Math.sin(i * 0.785) * 48}`} stroke="#6a6a58" strokeWidth={5} />)}</g>)}
          <g transform="translate(-260 -216)"><FlagCoffin w={520} /></g>
        </g>
        <g transform={`translate(0 ${lerp(t, ss, ss + 0.5, 500, 0)})`}><At x={800} y={1640} h={900} flip><Sisi mood="neutral" blink={blinkAt(t, 2)} /></At></g>
      </Cam>
      <DateTag x={540} y={360} k={pop(t, wn(246))} text="فوریه‌ی ۲۰۲۰" />
      <Label x={540} y={480} k={pop(t, wn(252))} text="۹۱ سالگی" s={44} />
      <NameCard x={540} y={620} k={pop(t, ss + 0.1)} name="سیسی" sub="رئیس‌جمهورِ مصر" />
      <Label x={540} y={1400} k={pop(t, wn(256))} text="تشییعِ نظامی" bg="#c4161c" fg="#fff" s={50} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── outro: MajaraStory + follow (Instagram), the same end card as the earlier videos; the pyramids at dusk on the card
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
        <linearGradient id="o26Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b1524" /><stop offset="1" stopColor="#0f0c14" /></linearGradient>
        <linearGradient id="o26Btn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f58529" /><stop offset="0.5" stopColor="#dd2a7b" /><stop offset="1" stopColor="#8134af" /></linearGradient>
        <linearGradient id="o26Fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c0808" stopOpacity="0" /><stop offset="1" stopColor="#0c0808" stopOpacity="1" /></linearGradient>
        <clipPath id="o26Clip"><rect x={0} y={0} width={W} height={1320} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#o26Bg)" />
      <ellipse cx={540} cy={1000} rx={560} ry={380} fill="#2a2136" opacity={lerp(t, t0, t0 + 0.5, 0, 0.7)} />
      <g transform={`translate(540 360) scale(${pop(t, t0 + 0.05, 0.45)})`}><MajaraLogo s={0.36} /></g>
      <text x={540} y={590} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={58} letterSpacing={1} fill="#F4EAD5" opacity={lerp(t, t0 + 0.2, t0 + 0.6, 0, 1)}>MajaraStory</text>
      <g clipPath="url(#o26Clip)">
        <g opacity={op(0.45)} transform={`translate(0 ${rise(0.45)})`}>
          <circle cx={760} cy={900} r={120} fill="#ffb060" opacity={0.6} />
          <Pyramids x={540} y={1300} s={1.1} dusk />
        </g>
        <rect x={0} y={1180} width={W} height={140} fill="url(#o26Fade)" />
      </g>
      <rect x={0} y={1320} width={W} height={600} fill="#0c0808" />
      <Txt x={540} y={1400} s={42} fill="#d8c8c0" o={lerp(t, t0 + 1.1, t0 + 1.5, 0, 1)}>داستان‌های واقعی تاریخ</Txt>
      <g transform={`translate(540 1500) scale(${pop(t, t0 + 1.4) * (press ? 0.92 : 1)})`}>
        <rect x={-200} y={-48} width={400} height={96} rx={48} fill={done ? "#3a3445" : "url(#o26Btn)"} />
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

const SCENE_LIST: React.FC[] = [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19];
const SCENES: [number, number, React.FC][] = [
  ...SCENE_LIST.map((C, k): [number, number, React.FC] => [cl(k), k + 1 < SCENE_LIST.length ? cl(k + 1) : T0, C]),
  [T0, V26_FRAMES / FPS, SOut],
];

// ── captions (same look as the earlier videos): 1–3 words, the longest word in gold; spoken numbers shown as digits
type Chunk = { a: number; b: number; words: string[]; key: number };
const MERGE: [number, number, string][] = [[15, 15, "حسنی"], [26, 32, "۱۹۷۳،"], [56, 62, "۱۹۸۱،"], [82, 82, "۸"], [94, 94, "۳۰"], [144, 144, "۷۰"], [150, 153, "۲۰۱۱،"], [183, 183, "۱۸"], [193, 193, "۳۰"], [225, 226, "۲ تا"], [247, 250, "۲۰۲۰"]];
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

export const V26: React.FC<{ withAudio: boolean }> = ({ withAudio }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => <Sequence key={i} from={fr(a)} durationInFrames={Math.max(1, fr(b) - fr(a))}><SceneStart.Provider value={fr(a) / FPS}><C /></SceneStart.Provider></Sequence>)}
    <Captions />
    {withAudio && <Audio src={staticFile("vo-mub/narration-insta.mp3")} />}
  </AbsoluteFill>
);
export const _v26 = { faG, YearCard };
