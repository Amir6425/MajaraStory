import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { Shah } from "../characters/SadatCast";
import { Bahraini, Deputy, Envoy, Hoveyda, Marine, Pezeshkpour, Portuguese, Resident, ShahAbbas, Sheikh } from "../characters/BahrainCast";
import { Moon } from "../v01/props";
import { Crowd } from "../v07/props";
import { Destroyer } from "../v12/props";
import { BallotBox } from "../v13/props";
import { Boeing707, Podium } from "../v16/props";
import { MajaraLogo } from "../v02/Video";
import { At, Badge, Bubble, Cam, Clouds, Counter, Film, Flash, NameCard, Sepia, Sky, Stage, Stamp, Stars, Sun, Txt, Vignette, XMark, YearCard, Arrow, Shadow, Rays } from "../v17/Video";
import { BahrainFlag, BenchRow, Carrack, Derrick, Dhow, FlagPole, Fort, GulfMap, Gunboat, Hovercraft, INK, IranFlag, IslandIcon, MajlisHall, Newspaper, Oyster, QMark, LionSun, Scales, SCChamber, UKFlag, UNFlag, UNHQ, at, geo } from "./props";
import { AUDIO_LEN, LINES, WORDS } from "./words-insta";
import { HOOK_FRAMES, HOOK_LEN, HOOK_WORDS } from "./words-hook";

// Video 19 — Bahrain, 1349: how Iran's "14th province" became independent, and the three islands.
// Persian narration (Peyman). 1080x1920, 30 fps. Instagram version (follow line, MajaraStory end card, no sponsor).
// Word i starts at WORDS[i][0]; LINES[k] = first word of line k. Ships and planes move bow / nose first (+x).
const W = 1080, H = 1920, FPS = 30;
const MAIN_FRAMES = Math.round((AUDIO_LEN - 0.12) * FPS);
export const V19_FRAMES = MAIN_FRAMES + HOOK_FRAMES; // the hook question comes first
const fr = (t: number) => Math.min(MAIN_FRAMES, Math.round(t * FPS));
const wn = (i: number) => WORDS[i][0];
const cutN = (n: number) => (n === 0 ? 0 : Math.max(WORDS[n - 1][1] + 0.05, WORDS[n][0] - 0.03));
const cl = (k: number) => cutN(LINES[k]);
const SceneStart = React.createContext(0);
const useT = () => React.useContext(SceneStart) + useCurrentFrame() / FPS;
const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
const lin = (t: number, a: number, b: number, v0: number, v1: number) => interpolate(t, [a, Math.max(b, a + 0.05)], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
const lerp = (t: number, a: number, b: number, v0: number, v1: number) => v0 + (v1 - v0) * ease(lin(t, a, b, 0, 1));
const pop = (t: number, a: number, d = 0.35) => { const x = lin(t, a, a + d, 0, 1); const c = 1.8; return x <= 0 ? 0 : 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const fade = (t: number, a: number, b: number) => lin(t, a, b, 0, 1);
const blinkAt = (t: number, seed = 0) => { const k = (t * 30 + seed * 37) % 110; return k < 5 ? 1 - Math.abs(k - 2.5) / 2.5 : 0; };
const talkAt = (t: number) => ((Math.sin(t * 19) + 1) / 2) * (0.6 + 0.4 * Math.sin(t * 7.3));
const talking = (t: number, a: number, b: number) => (t > a && t < b ? talkAt(t) : 0);

// ── small shared pieces
const Sea: React.FC<{ y: number; t: number; c?: string; c2?: string; night?: boolean }> = ({ y, t, c = "#3f84ad", c2 = "#2a6a92", night }) => (
  <g>
    <defs><linearGradient id={`sea${y}${night ? "n" : ""}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={night ? "#1a2a40" : c} /><stop offset="1" stopColor={night ? "#0a1422" : c2} /></linearGradient></defs>
    <rect x={-200} y={y} width={W + 400} height={H - y + 300} fill={`url(#sea${y}${night ? "n" : ""})`} />
    {Array.from({ length: 26 }, (_, i) => {
      const row = i % 6, x = ((i * 173 + t * (18 + row * 6)) % 1300) - 110, yy = y + 30 + row * row * 22 + (i % 3) * 8;
      return <path key={i} d={`M ${x} ${yy} q ${18 + row * 6} -${6 + row} ${36 + row * 12} 0`} stroke={night ? "#4a6a8a" : "#d8ecf6"} strokeWidth={3 + row * 0.6} fill="none" opacity={0.5} />;
    })}
  </g>
);
const Beach: React.FC<{ y: number; c?: string }> = ({ y, c = "#e2c88e" }) => (
  <g>
    <path d={`M -200 ${y} Q 300 ${y - 30} 700 ${y - 10} T 1300 ${y - 20} V 2200 H -200 Z`} fill={c} stroke={INK} strokeWidth={4} />
    {Array.from({ length: 20 }, (_, i) => <ellipse key={i} cx={(i * 137) % 1080} cy={y + 40 + ((i * 59) % 400)} rx={20 + (i % 4) * 8} ry={4} fill="#c8a868" opacity={0.6} />)}
  </g>
);
const DatePalm: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 0 C -10 -160 10 -320 -10 -460" stroke="#7a5a32" strokeWidth={26} fill="none" />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M -10 -${40 + i * 46} h 26`} stroke="#5a3a1a" strokeWidth={5} />)}
    {[-150, -110, -60, -20, 20, 60, 110, 150].map((a, i) => (
      <path key={i} d="M 0 0 C 40 -40 110 -30 170 30 C 110 0 50 -6 0 0 Z" fill={i % 2 ? "#3a7a32" : "#4a8a3a"} stroke={INK} strokeWidth={3} transform={`translate(-10 -460) rotate(${a + Math.sin(t * 1.5 + i) * 3})`} />
    ))}
    <g transform="translate(-10 -440)">{[-20, 0, 20].map((d) => <circle key={d} cx={d} cy={16} r={11} fill="#c87a2a" stroke={INK} strokeWidth={2} />)}</g>
  </g>
);
// a low Gulf house of coral stone with a wind tower (badgir)
const GulfHouse: React.FC<{ x: number; y: number; s?: number; tower?: boolean }> = ({ x, y, s = 1, tower = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-170} width={300} height={170} fill="#e4d4b0" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-146 + i * 38} y={-186} width={20} height={18} fill="#e4d4b0" stroke={INK} strokeWidth={3} />)}
    <rect x={-30} y={-100} width={60} height={100} rx={30} fill="#6a4a2a" stroke={INK} strokeWidth={4} />
    <rect x={-120} y={-130} width={44} height={40} fill="#3a2a1a" stroke={INK} strokeWidth={3} /><rect x={76} y={-130} width={44} height={40} fill="#3a2a1a" stroke={INK} strokeWidth={3} />
    {tower && <g><rect x={60} y={-330} width={80} height={160} fill="#e4d4b0" stroke={INK} strokeWidth={5} />{[0, 1, 2].map((i) => <rect key={i} x={70 + i * 22} y={-320} width={14} height={90} fill="#3a2a1a" />)}</g>}
  </g>
);
// shimmering path of sunlight on the water below a low sun
const SunGlitter: React.FC<{ x: number; y: number; t: number; h?: number; c?: string }> = ({ x, y, t, h = 260, c = "#ffe8b0" }) => (
  <g>
    {Array.from({ length: 22 }, (_, i) => {
      const yy = y + 8 + (i * i) * (h / 484), w = 30 + i * 9, o = 0.55 - i * 0.02;
      const sh = Math.sin(t * 3 + i * 1.7) * (6 + i);
      return <rect key={i} x={x - w / 2 + sh} y={yy} width={w * (0.6 + 0.4 * Math.abs(Math.sin(t * 2 + i)))} height={3 + i * 0.25} rx={2} fill={c} opacity={Math.max(0.08, o)} />;
    })}
  </g>
);
// a few gulls gliding across, wings flapping
const Gulls: React.FC<{ t: number; y: number; n?: number; speed?: number; c?: string }> = ({ t, y, n = 4, speed = 40, c = "#3a2a2a" }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const x = ((i * 290 + t * (speed + i * 6)) % 1400) - 160, yy = y + (i % 3) * 60 + Math.sin(t * 0.8 + i) * 14, f = Math.sin(t * 7 + i * 2) * 9, sc = 0.7 + (i % 3) * 0.25;
      return <path key={i} d={`M ${-22 * sc} ${-f * sc} Q ${-10 * sc} ${-10 * sc} 0 0 Q ${10 * sc} ${-10 * sc} ${22 * sc} ${-f * sc}`} transform={`translate(${x} ${yy})`} stroke={c} strokeWidth={3.5} fill="none" strokeLinecap="round" />;
    })}
  </g>
);
// low silhouette of a far shore: palms, a fort and houses, on the horizon
const FarShore: React.FC<{ x: number; y: number; w: number; c?: string; s?: number }> = ({ x, y, w, c = "#7a4a48", s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={c}>
    <path d={`M 0 0 Q ${w * 0.2} -26 ${w * 0.5} -20 T ${w} 0 Z`} />
    <rect x={w * 0.3} y={-62} width={70} height={44} /><rect x={w * 0.3 - 8} y={-80} width={22} height={62} /><rect x={w * 0.3 + 56} y={-80} width={22} height={62} />
    {[0.12, 0.2, 0.62, 0.7, 0.84].map((f, i) => <g key={i} transform={`translate(${w * f} -18)`}><path d="M 0 0 L 2 -60" stroke={c} strokeWidth={5} /><path d="M 2 -60 q -22 2 -30 14 M 2 -60 q 22 2 30 14 M 2 -60 q -16 -12 -26 -6 M 2 -60 q 16 -12 26 -6" stroke={c} strokeWidth={5} fill="none" /></g>)}
    {[0.42, 0.5, 0.56].map((f, i) => <rect key={i} x={w * f} y={-40 - i * 6} width={34} height={24 + i * 6} />)}
  </g>
);
// a wooden jetty running out into the water, with a small moored boat
const Jetty: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 7 }, (_, i) => <rect key={i} x={-20 + i * 70} y={-6 + i * 4} width={12} height={70 - i * 6} fill="#5a3a1a" stroke={INK} strokeWidth={3} />)}
    <path d="M -40 -20 L 470 0 L 470 16 L -40 -2 Z" fill="#9a6a3a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${-30 + i * 42} ${-19 + i * 1.6} v 17`} stroke="#6a4420" strokeWidth={2} />)}
    <g transform={`translate(300 ${70 + Math.sin(t * 2.2) * 3}) rotate(${Math.sin(t * 1.7) * 2})`}>
      <path d="M -90 -20 C -60 0 60 0 100 -28 L 86 0 C 50 16 -60 16 -80 0 Z" fill="#c8843a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M -70 -12 C -30 2 40 2 86 -18" stroke="#8a5420" strokeWidth={3} fill="none" />
    </g>
    <path d={`M 200 30 Q 250 ${60 + Math.sin(t * 2.2) * 3} 290 ${66 + Math.sin(t * 2.2) * 3}`} stroke="#3a2a1a" strokeWidth={2} fill="none" />
  </g>
);
// a slim minaret silhouette
const Minaret: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#e4d4b0" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-22} y={-300} width={44} height={300} fill={c} stroke={INK} strokeWidth={4} />
    <rect x={-34} y={-220} width={68} height={16} fill={c} stroke={INK} strokeWidth={4} />
    <rect x={-16} y={-360} width={32} height={60} fill={c} stroke={INK} strokeWidth={4} />
    <path d="M -20 -360 Q 0 -410 20 -360 Z" fill="#c8a040" stroke={INK} strokeWidth={4} />
    <path d="M 0 -400 v -20" stroke={INK} strokeWidth={3} />
    {[0, 1].map((i) => <rect key={i} x={-7} y={-180 + i * 70} width={14} height={30} rx={7} fill="#3a2a1a" />)}
  </g>
);
// a dark scrim behind the overlay text at the top
const TopScrim: React.FC<{ o?: number; h?: number }> = ({ o = 0.65, h = 760 }) => (
  <g pointerEvents="none"><defs><linearGradient id={`ts${h}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity={o} /><stop offset="1" stopColor="#000" stopOpacity={0} /></linearGradient></defs><rect x={0} y={0} width={W} height={h} fill={`url(#ts${h})`} /></g>
);
// the map placed so that lon/lat (cx,cy) sits at screen (sx,sy), scale z
const MapView: React.FC<{ z: number; lon: number; lat: number; sx?: number; sy?: number; children: React.ReactNode }> = ({ z, lon, lat, sx = 540, sy = 1050, children }) => {
  const [mx, my] = geo(lon, lat);
  return <g transform={`translate(${sx} ${sy}) scale(${z}) translate(${-mx} ${-my})`}>{children}</g>;
};
const Label: React.FC<{ x: number; y: number; k: number; text: string; s?: number; bg?: string; fg?: string }> = ({ x, y, k, text, s = 44, bg = "#1d1512", fg = "#fff" }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-text.length * s * 0.29 - 26} y={-s * 0.95} width={text.length * s * 0.58 + 52} height={s * 1.5} rx={s * 0.4} fill={bg} opacity={0.9} stroke="#fff" strokeWidth={3} />
    <Txt x={0} y={s * 0.24} s={s} fill={fg}>{text}</Txt>
  </g>
) : null;
const MArrow: React.FC<{ pts: [number, number][]; k: number; c?: string; w?: number }> = ({ pts, k, c = "#c4161c", w = 4 }) => {
  if (k <= 0) return null;
  const d = `M ${pts[0][0]} ${pts[0][1]} Q ${pts[1][0]} ${pts[1][1]} ${pts[2][0]} ${pts[2][1]}`;
  const [x1, y1] = pts[2], [x0, y0] = pts[1];
  const ang = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
  return (
    <g>
      <path d={d} stroke="#000" strokeOpacity={0.35} strokeWidth={w * 1.8} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - k} />
      <path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - k} />
      {k > 0.95 && <path d={`M 0 0 L ${-w * 3.2} ${-w * 2} L ${-w * 3.2} ${w * 2} Z`} fill={c} stroke={INK} strokeWidth={w * 0.25} transform={`translate(${x1} ${y1}) rotate(${ang})`} />}
    </g>
  );
};
const Firework: React.FC<{ x: number; y: number; t: number; at: number; c: string }> = ({ x, y, t, at: a, c }) => {
  const k = (t - a) / 1.4;
  if (k < 0 || k > 1) return null;
  return <g transform={`translate(${x} ${y})`} opacity={1 - k}>{Array.from({ length: 16 }, (_, i) => { const ang = (i / 16) * Math.PI * 2; const r = 40 + k * 200; return <circle key={i} cx={Math.cos(ang) * r} cy={Math.sin(ang) * r + k * k * 60} r={7} fill={c} />; })}</g>;
};

// ══════════════════════════════════════════════════════════════════════════════════════════════════════════════
// ── S0 «سالِ ۱۳۴۹، ایران یکی از استان‌هاش رو بدونِ شلیکِ یه گلوله از دست داد.» — a quiet golden evening on the
// Manama shore: coral-stone houses, palms, a dhow sailing by (bow first). In the middle of the beach the Iranian flag
// of the time flies on a tall pole; nobody fights, nothing is fired. At «از دست داد» the flag is slowly lowered and
// the light goes cold. Only the year card on top.
const S0: React.FC = () => {
  const t = useT();
  const lost = wn(17) - 0.1, end = cl(1);
  const down = lerp(t, lost, lost + 0.9, 0, 1);
  const z = lerp(t, 0, end, 1, 1.06);
  return (
    <Stage>
      <Cam z={z} cy={1150}>
        <Sky top="#d9784e" bot="#fbe2b4" id="s0sky" />
        <Sun x={300} y={930} r={90} c="#fff0c8" />
        <Clouds t={t} y={300} o={0.45} speed={10} />
        <Gulls t={t} y={560} n={4} speed={34} c="#5a3a32" />
        <Sea y={960} t={t} c="#c88a5a" c2="#4a5a72" />
        <SunGlitter x={300} y={960} t={t} h={260} />
        <FarShore x={620} y={968} w={460} c="#8a5a50" s={0.6} />
        <Dhow x={lin(t, 0, end, 760, 900)} y={1010} s={0.26} t={t + 3} sail="#f0dcc0" crew={1} />
        <Dhow x={lin(t, 0, end, 110, 330)} y={1085} s={0.6} t={t} sail="#f4e6c8" crew={2} />
        <Jetty x={700} y={1225} t={t} s={0.75} />
        <Beach y={1250} />
        <Minaret x={330} y={1330} s={0.62} />
        <GulfHouse x={180} y={1345} s={0.55} />
        <GulfHouse x={880} y={1335} s={0.5} tower={false} />
        <GulfHouse x={1010} y={1360} s={0.42} />
        <DatePalm x={70} y={1560} s={0.85} t={t} />
        <DatePalm x={1020} y={1540} s={0.95} t={t + 1} />
        <DatePalm x={760} y={1420} s={0.55} t={t + 2} />
        {[[250, 1640], [430, 1700], [690, 1660], [860, 1720]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><ellipse rx={14} ry={6} fill="#f4ead8" stroke={INK} strokeWidth={2} /><path d="M -10 0 q 10 -12 20 0" stroke="#c8a878" strokeWidth={2} fill="none" /></g>)}
        <ellipse cx={540} cy={1562} rx={70} ry={14} fill="#000" opacity={0.2} />
        <FlagPole x={540} y={1560} h={860} raise={1 - down * 0.85}><IranFlag w={340} t={t} /></FlagPole>
        <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#1a2440" opacity={down * 0.35} />
      </Cam>
      <TopScrim o={0.45} h={620} />
      <YearCard x={540} y={400} k={pop(t, wn(0))} text="۱۳۴۹" />
      <Film t={t} o={0.35} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S1 «تا اون موقع، روی نقشه‌های رسمیِ ایران، بحرین «استان چهاردهم» بود.» — an official map of the time on a wooden
// desk: Iran tinted green, Bahrain tinted with it; a magnifying glass slides to the island; a red stamp «استان ۱۴».
const S1: React.FC = () => {
  const t = useT();
  const a = cl(1), b = cl(2);
  const [mx0, my0] = geo(52.0, 27.0), [bx0, by0] = at("bahrain"), zz = lerp(t, a, b, 0.95, 1.2);
  const tx = 60 + 480 + (bx0 - mx0) * zz, ty = 560 + 520 + (by0 - my0) * zz;
  const mgx = lerp(t, a + 0.3, wn(27), 820, tx), mgy = lerp(t, a + 0.3, wn(27), 1350, ty);
  return (
    <Stage>
      <rect width={W} height={H} fill="#5a3a22" />
      {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M -50 ${i * 130 + 40} C 300 ${i * 130 + 20} 700 ${i * 130 + 70} 1130 ${i * 130 + 40}`} stroke="#4a2e18" strokeWidth={6} fill="none" opacity={0.6} />)}
      <g transform={`rotate(-3 540 1000)`}>
        <rect x={60} y={560} width={960} height={1000} fill="#000" opacity={0.35} transform="translate(16 18)" />
        <svg x={60} y={560} width={960} height={1000} viewBox="0 0 960 1000">
          <MapView z={lerp(t, a, b, 0.95, 1.2)} lon={52.0} lat={27.0} sx={480} sy={520}>
            <GulfMap t={0} old iran={0.9} bahrainFill="#8ac48e" labels />
          </MapView>
        </svg>
        <rect x={60} y={560} width={960} height={1000} fill="none" stroke="#6a4a22" strokeWidth={12} />
        <rect x={80} y={580} width={920} height={960} fill="none" stroke="#6a4a22" strokeWidth={3} />
        <rect x={300} y={600} width={480} height={90} fill="#f2e6c4" stroke="#6a4a22" strokeWidth={4} />
        <Txt x={540} y={662} s={44} fill="#4a2e18">نقشهٔ رسمی کشور ایران</Txt>
      </g>
      {/* magnifying glass */}
      <g transform={`translate(${mgx} ${mgy})`}>
        <circle r={130} fill="#ffffff" opacity={0.12} stroke="#2a1a10" strokeWidth={16} />
        <path d="M 92 92 L 230 230" stroke="#2a1a10" strokeWidth={34} strokeLinecap="round" />
      </g>
      <Stamp x={720} y={1420} k={fade(t, wn(28) - 0.05, wn(28) + 0.2)} text="استان ۱۴" s={64} rot={-12} />
      <TopScrim o={0.55} h={560} />
      <Badge x={540} y={400} k={pop(t, wn(24) - 0.1)} text="نقشهٔ رسمی ایران" bg="#111" fg="#ffcc33" s={56} />
      <Sepia o={0.1} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S2 «بحرین یه جزیره‌ی کوچیک توی خلیج فارسه؛ پر از مروارید، و نفت.» — the map: a small island in the Persian Gulf;
// then under water a pearl diver on his rope reaches an oyster, which opens on a pearl; then the island's first oil
// derrick strikes oil.
const S2: React.FC = () => {
  const t = useT();
  const a = cl(2), pearl = wn(38) - 0.15, oil = wn(41) - 0.05;
  if (t < pearl) {
    return (
      <Stage>
        <MapView z={lerp(t, a, pearl, 3.4, 1.15)} lon={51.6} lat={26.6} sy={1020}>
          <GulfMap t={t} hi={1} bahrainFill="#f2d27a" />
        </MapView>
        <TopScrim o={0.6} h={600} />
        <Badge x={540} y={420} k={pop(t, a + 0.1)} text="جزیرهٔ کوچیک" bg="#111" fg="#ffcc33" s={58} />
        <Label x={540} y={560} k={pop(t, wn(35))} text="توی خلیج فارس" s={50} bg="#1f5a8a" />
        <Vignette o={0.45} />
      </Stage>
    );
  }
  if (t < oil) {
    const dy = lerp(t, pearl, pearl + 0.9, -500, 0);
    const open = lin(t, pearl + 0.6, pearl + 1.2, 0, 1);
    return (
      <Stage>
        <Sky top="#2a7aa0" bot="#0a2a48" id="s2uw" />
        {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${120 + i * 150 + Math.sin(t + i) * 30} -50 L ${60 + i * 160} 1500`} stroke="#bfe8ff" strokeWidth={40 + (i % 3) * 20} opacity={0.06} />)}
        {Array.from({ length: 16 }, (_, i) => { const k = (t * 0.4 + i / 16) % 1; return <circle key={i} cx={(i * 97) % 1080 + Math.sin(t * 2 + i) * 10} cy={1500 - k * 1500} r={4 + (i % 4) * 3} fill="none" stroke="#d8f4ff" strokeWidth={2} opacity={0.6} />; })}
        <path d="M -100 1380 Q 200 1320 540 1360 T 1180 1350 V 2000 H -100 Z" fill="#c8b080" stroke={INK} strokeWidth={4} />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${80 + i * 190} 1370 c -20 -60 20 -100 -6 -170 m 6 170 c 30 -50 40 -90 26 -140`} stroke={i % 2 ? "#3a8a5a" : "#5a9a3a"} strokeWidth={10} fill="none" strokeLinecap="round" />)}
        <path d={`M 360 -40 V ${800 + dy}`} stroke="#d8c8a0" strokeWidth={6} />
        <g transform={`translate(0 ${dy + Math.sin(t * 2) * 8})`}><At x={360} y={1400} h={720}><Bahraini kind="diver" seed={2} blink={blinkAt(t, 2)} look={0.6} wave={open > 0 ? 0.5 : 0} /></At></g>
        <Oyster x={700} y={1360} s={1.6} k={open} t={t} />
        {[[150, 1390], [960, 1385]].map(([ox, oy], i) => <Oyster key={i} x={ox} y={oy} s={0.8} k={0} />)}
        <TopScrim o={0.5} h={600} />
        <Badge x={540} y={420} k={pop(t, wn(40) - 0.1)} text="مروارید" bg="#f4f0ff" fg={INK} s={70} />
        <Vignette o={0.55} />
      </Stage>
    );
  }
  const gush = lin(t, oil + 0.3, oil + 0.9, 0, 1);
  return (
    <Stage>
      <Sky top="#f0a858" bot="#fbe2b0" id="s2oil" />
      <Sun x={820} y={760} r={110} c="#fff0c0" />
      <path d="M -100 1180 Q 300 1140 540 1170 T 1180 1150 V 2000 H -100 Z" fill="#e2c486" />
      <path d="M -100 1280 Q 400 1240 1180 1290 V 2000 H -100 Z" fill="#d4b070" />
      <DatePalm x={140} y={1300} s={0.9} t={t} />
      <Derrick x={560} y={1400} s={1.25} t={t} gush={gush} />
      {gush > 0.5 && [0, 1, 2].map((i) => <g key={i} transform={`translate(${380 + i * 340} 1460) scale(0.8)`}><At x={0} y={0} h={520} flip={i === 2}><Bahraini seed={i} mood="smile" wave={0.6} blink={blinkAt(t, i)} /></At></g>)}
      <TopScrim o={0.45} h={560} />
      <Badge x={540} y={420} k={pop(t, wn(42) - 0.1)} text="نفت" bg="#111" fg="#ffcc33" s={80} />
      <YearCard x={860} y={420} k={pop(t, wn(42) + 0.25)} text="۱۳۱۱" s={0.5} dark />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S3 «سالِ ۹۸۱، شاه عباس پرتغالی‌ها رو از اونجا بیرون کرد، و بحرین شد جزو ایران.» — a beach under the Portuguese fort:
// the Portuguese captain retreats to his carrack, which sails off (bow first); Shah Abbas stands on the sand; the
// fort's red-cross banner comes down and a Safavid green banner goes up.
const SafavidBanner: React.FC<{ w?: number; t?: number }> = ({ w = 220, t = 0 }) => (
  <g>
    <path d={`M 0 0 H ${w} L ${w - 30} ${w * 0.32} L ${w} ${w * 0.64} H 0 Z`} fill="#1f7a3a" stroke={INK} strokeWidth={4} transform={`skewY(${Math.sin(t * 3) * 3})`} />
    <g transform={`translate(${w * 0.42} ${w * 0.34}) scale(${w / 400})`}>
      {Array.from({ length: 12 }, (_, i) => <path key={i} d="M 0 -40 L 6 -62 L -6 -62 Z" fill="#f2c230" transform={`rotate(${i * 30})`} />)}
      <circle r={38} fill="#f2c230" stroke="#8a5a10" strokeWidth={3} />
    </g>
  </g>
);
const S3: React.FC = () => {
  const t = useT();
  const a = cl(3), out = wn(55) - 0.2, iran = wn(57) - 0.1;
  const shipX = lerp(t, out, cl(4), 700, 1500);
  const captX = lerp(t, a + 0.5, out + 0.4, 620, 920);
  const swap = lin(t, iran, iran + 0.7, 0, 1);
  return (
    <Stage>
      <Sky top="#7ab8e0" bot="#f4ead8" id="s3sky" />
      <Clouds t={t} y={300} o={0.7} speed={14} />
      <Sea y={880} t={t} />
      <Carrack x={shipX} y={1010} s={0.85} t={t} />
      <Beach y={1150} />
      <Fort x={230} y={1240} s={0.62} flag={
        <g>
          <FlagPole x={0} y={0} h={180} raise={1 - swap}><g><rect width={110} height={70} fill="#f4f0e6" stroke={INK} strokeWidth={3} /><path d="M 55 0 V 70 M 0 35 H 110" stroke="#c4161c" strokeWidth={14} /></g></FlagPole>
          <FlagPole x={30} y={0} h={180} raise={swap}><SafavidBanner w={120} t={t} /></FlagPole>
        </g>
      } />
      <DatePalm x={1000} y={1350} s={0.7} t={t} />
      {t < out + 0.6 && <At x={captX} y={1470} h={620} flip><Portuguese mood="scared" blink={blinkAt(t, 1)} /></At>}
      <g opacity={fade(t, wn(49) - 0.3, wn(49) + 0.1)}>
        <At x={480} y={1500} h={820}><ShahAbbas mood="stern" blink={blinkAt(t, 2)} wave={t > wn(51) && t < out + 0.4 ? 0.8 : 0} /></At>
      </g>
      <TopScrim o={0.55} h={720} />
      <YearCard x={540} y={380} k={pop(t, wn(44) - 0.1)} text="۹۸۱" />
      <NameCard x={540} y={570} k={t < iran ? pop(t, wn(49) - 0.05) : 0} name="شاه عباس" sub="صفوی" />
      <Badge x={540} y={570} k={pop(t, wn(60) - 0.1)} text="جزو ایران" bg="#1f7a3a" s={62} />
      <Film t={t} o={0.5} />
      <Sepia o={0.18} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S4 «ولی سالِ ۱۱۶۲، یه قبیله‌ی عرب به اسمِ آلِ خلیفه از اونورِ آب حمله کرد و جزیره رو گرفت.» — evening sea: a
// fleet of dhows under lateen sails crosses (bow first), their sheikh at the bow; then the map: an arrow from
// Zubarah (Qatar) across the water onto Bahrain, which turns red.
const S4: React.FC = () => {
  const t = useT();
  const a = cl(4), mapAt = wn(78) - 0.1, b = cl(5);
  if (t < mapAt) {
    const dx = lin(t, a - 0.2, mapAt + 0.2, -40, 300);
    const bob = Math.sin((t + 2) * 2.4) * 4, rot = Math.sin((t + 2) * 1.9) * 1.6;
    return (
      <Stage>
        <Sky top="#c8603e" bot="#f6d090" id="s4sky" />
        <Sun x={820} y={840} r={100} c="#ffe0a0" />
        <Clouds t={t} y={360} o={0.35} speed={8} color="#ffe6c8" />
        <Gulls t={t} y={600} n={5} speed={46} c="#4a2a2a" />
        <Sea y={900} t={t} c="#b8704a" c2="#4a3040" />
        <SunGlitter x={820} y={900} t={t} h={300} c="#ffd890" />
        <FarShore x={-40} y={906} w={520} c="#6a3a3a" s={0.55} />
        <FarShore x={760} y={910} w={420} c="#7a4a44" s={0.4} />
        {[0, 1, 2].map((i) => <Dhow key={i} x={dx * 0.4 + 200 + i * 260} y={935 + i * 6} s={0.18} t={t + i * 0.7} sail="#ead8b8" crew={1} flag="#c4161c" />)}
        <Dhow x={dx - 330} y={1010} s={0.48} t={t} sail="#e8d8b8" crew={2} flag="#c4161c" />
        <Dhow x={dx + 560} y={1050} s={0.55} t={t + 1} sail="#f0e0c0" crew={2} flag="#c4161c" />
        <g transform={`translate(${dx + 200} ${1330 + bob}) rotate(${rot}) scale(1.12)`}>
          <Dhow x={0} y={0} s={1.0} t={t + 2} sail="#f6ead0" crew={3} flag="#c4161c" noBob />
          <At x={220} y={-62} h={360}><Sheikh variant="fateh" mood="stern" sword blink={blinkAt(t, 1)} /></At>
        </g>
        {[0, 1, 2].map((i) => <path key={i} d={`M ${dx - 160 - i * 140} ${1352 + i * 10} q 70 ${10 + i * 4} 150 2`} stroke="#f4e0c8" strokeWidth={6 - i} fill="none" opacity={0.45 - i * 0.12} />)}
        {Array.from({ length: 7 }, (_, i) => { const x = ((i * 210 - t * 30) % 1300 + 1300) % 1300 - 110, y = 1500 + (i % 3) * 110; return <path key={i} d={`M ${x} ${y} q 40 -16 80 0 q 40 16 80 0`} stroke="#e8b890" strokeWidth={5} fill="none" opacity={0.35} />; })}
        <TopScrim o={0.55} h={720} />
        <YearCard x={540} y={380} k={pop(t, wn(64) - 0.1)} text="۱۱۶۲" />
        <NameCard x={540} y={580} k={pop(t, wn(76) - 0.1)} name="آل خلیفه" sub="قبیله‌ای عرب" />
        <Film t={t} o={0.4} />
        <Vignette o={0.5} />
      </Stage>
    );
  }
  const k = lin(t, mapAt + 0.1, wn(81) + 0.2, 0, 1);
  const red = lin(t, wn(84) - 0.1, wn(84) + 0.4, 0, 1);
  const [zx, zy] = geo(51.03, 25.98), [bx, by] = at("bahrain");
  return (
    <Stage>
      <MapView z={lerp(t, mapAt, b, 3.0, 3.4)} lon={50.8} lat={26.0} sy={1050}>
        <GulfMap t={t} hi={red} bahrainFill={red > 0.5 ? "#ce1126" : "#4aa05a"} iran={0.5} labels={false} />
        <MArrow pts={[[zx, zy], [(zx + bx) / 2 + 10, (zy + by) / 2 - 40], [bx + 8, by - 4]]} k={k} w={2.2} c="#c4161c" />
        <circle cx={zx} cy={zy} r={4} fill="#c4161c" stroke={INK} strokeWidth={1.5} />
      </MapView>
      <TopScrim o={0.6} h={640} />
      <Label x={790} y={1330} k={pop(t, mapAt + 0.1)} text="زباره (قطر)" s={40} />
      <Label x={300} y={1220} k={pop(t, wn(84) - 0.1)} text="بحرین" s={44} bg="#ce1126" />
      <Badge x={540} y={420} k={pop(t, mapAt)} text="از اونورِ آب" bg="#111" fg="#ffcc33" s={58} />
      <Badge x={540} y={580} k={pop(t, wn(81) - 0.1)} text="حمله!" s={64} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S5 «ایران هیچ‌وقت قبولش نکرد.» — an old parchment map: Bahrain's outline in a red dashed ring; a stamp
// «هرگز قبول نکرد».
const S5: React.FC = () => {
  const t = useT();
  const a = cl(5);
  return (
    <Stage>
      <rect width={W} height={H} fill="#4a3020" />
      <MapView z={lerp(t, a, cl(6), 3.6, 4.0)} lon={50.6} lat={26.4} sy={1060}>
        <GulfMap t={0} old iran={0.8} bahrainFill="#8ac48e" labels={false} dashed />
      </MapView>
      <TopScrim o={0.6} h={600} />
      <Stamp x={540} y={1060} k={fade(t, wn(89) - 0.1, wn(89) + 0.15)} text="هرگز قبول نکرد" s={78} rot={-10} />
      <Badge x={540} y={420} k={pop(t, a + 0.05)} text="ایران" bg="#1f7a3a" s={64} />
      <Film t={t} o={0.5} />
      <Sepia o={0.14} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S6 «بعد انگلیس اومد؛ با آلِ خلیفه قرارداد بست و بحرین شد تحت حمایتِ بریتانیا.» — a British steam sloop under the
// white ensign comes in (bow first); then a tent on the beach: the British officer and the sheikh sign a treaty; the
// Union Jack goes up over the island.
const S6: React.FC = () => {
  const t = useT();
  const a = cl(6), sign = wn(94) - 0.1, prot = wn(102) - 0.15;
  if (t < sign) {
    return (
      <Stage>
        <Sky top="#8ac0e0" bot="#f0ece0" id="s6sky" />
        <Clouds t={t} y={330} o={0.8} speed={16} />
        <Sea y={940} t={t} />
        <Gunboat x={lerp(t, a, sign + 0.3, -320, 460)} y={1180} s={1.0} t={t} />
        <TopScrim o={0.5} h={640} />
        <Badge x={540} y={420} k={pop(t, wn(92) - 0.1)} text="انگلیس" bg="#012169" s={70} />
        <Film t={t} o={0.4} />
        <Sepia o={0.12} />
        <Vignette o={0.45} />
      </Stage>
    );
  }
  const ink = lin(t, wn(97), wn(98) + 0.3, 0, 1);
  return (
    <Stage>
      <Sky top="#8ac0e0" bot="#f0ece0" id="s6sky2" />
      <Sea y={880} t={t} />
      <Beach y={1000} />
      <FlagPole x={900} y={1100} h={560} raise={lin(t, prot, prot + 1.0, 0, 1)}><UKFlag w={240} t={t} /></FlagPole>
      <At x={250} y={1470} h={800}><Resident mood="smile" blink={blinkAt(t, 1)} talk={talking(t, sign, wn(97))} /></At>
      <At x={790} y={1470} h={800} flip><Sheikh variant="fateh" mood="neutral" blink={blinkAt(t, 3)} /></At>
      <path d="M 200 1260 H 880 L 920 1310 H 160 Z" fill="#7a5030" stroke={INK} strokeWidth={5} />
      <path d="M 200 1310 V 1470 M 880 1310 V 1470" stroke="#5a3a1a" strokeWidth={16} />
      <g transform="translate(540 1240) rotate(-4)">
        <rect x={-130} y={-80} width={260} height={100} fill="#f4ecd4" stroke={INK} strokeWidth={4} />
        {[-60, -40, -20].map((yy) => <path key={yy} d={`M -100 ${yy} H 100`} stroke="#b8a888" strokeWidth={5} />)}
        <path d={`M -80 0 q 20 -20 40 0 t 40 0 t ${40 * ink} 0`} stroke="#1a2a6a" strokeWidth={4} fill="none" />
      </g>
      <TopScrim o={0.55} h={700} />
      <Badge x={540} y={400} k={pop(t, wn(97) - 0.1)} text="قرارداد" bg="#111" fg="#ffcc33" s={66} />
      <Badge x={540} y={570} k={pop(t, prot)} text="تحت حمایت بریتانیا" bg="#012169" s={54} />
      <Film t={t} o={0.4} />
      <Sepia o={0.12} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S7 «آبانِ ۱۳۳۶، ایران رسماً بحرین رو استانِ چهاردهم اعلام کرد.» — the front page of the day: «بحرین، استان
// چهاردهم ایران», with the island on the map in its photo.
const S7: React.FC = () => {
  const t = useT();
  const a = cl(7);
  return (
    <Stage>
      <rect width={W} height={H} fill="#2a2420" />
      {Array.from({ length: 10 }, (_, i) => <rect key={i} x={-100 + (i % 3) * 420} y={200 + Math.floor(i / 3) * 520} width={380} height={480} fill="#3a322a" transform={`rotate(${(i % 2 ? 4 : -5)} ${100 + (i % 3) * 420} ${400 + Math.floor(i / 3) * 520})`} />)}
      <Newspaper x={540} y={1060} s={lerp(t, a, cl(8), 1.0, 1.08)} k={pop(t, a + 0.15, 0.45)} rot={-3} name="روزنامه" date="آبان ۱۳۳۶" head="بحرین" head2="استان چهاردهم ایران">
        <svg x={-340} y={-40} width={330} height={260} viewBox="0 0 330 260">
          <MapView z={1.5} lon={50.8} lat={26.4} sx={165} sy={130}><GulfMap t={0} iran={0.8} bahrainFill="#4aa05a" hi={0.8} labels={false} /></MapView>
        </svg>
      </Newspaper>
      <TopScrim o={0.6} h={560} />
      <YearCard x={540} y={380} k={pop(t, wn(105) - 0.1)} text="آبان ۱۳۳۶" s={0.9} />
      <Stamp x={760} y={1380} k={fade(t, wn(114) - 0.1, wn(114) + 0.15)} text="رسماً" s={70} rot={-14} />
      <Sepia o={0.1} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S8 «ده سال بعد، انگلیسی‌ها جزیره‌ی بحرین رو ترک کردن.» — the Union Jack is lowered on the quay; a grey warship
// sails out (bow first) past the palms.
const S8: React.FC = () => {
  const t = useT();
  const a = cl(8), b = cl(9);
  return (
    <Stage>
      <Sky top="#e8a060" bot="#f6e0b0" id="s8sky" />
      <Sun x={240} y={760} r={90} c="#fff0c0" />
      <Sea y={900} t={t} c="#c08a60" c2="#6a5050" />
      <Destroyer x={lerp(t, a, b + 0.5, 420, 1100)} y={1030} s={0.6} t={t} />
      <path d="M -100 1180 H 1180 V 2000 H -100 Z" fill="#a89070" stroke={INK} strokeWidth={5} />
      <path d="M -100 1200 H 1180" stroke="#8a7050" strokeWidth={6} />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 130} y={1180} width={14} height={60} fill="#6a5040" />)}
      <DatePalm x={980} y={1260} s={0.8} t={t} />
      <FlagPole x={300} y={1250} h={560} raise={lin(t, wn(124), wn(129) + 0.3, 1, 0)}><UKFlag w={230} t={t} /></FlagPole>
      <At x={580} y={1490} h={700}><Resident mood="neutral" blink={blinkAt(t, 1)} /></At>
      <TopScrim o={0.55} h={640} />
      <Badge x={540} y={420} k={pop(t, a + 0.05)} text="۱۰ سال بعد" bg="#111" fg="#ffcc33" s={66} />
      <Badge x={540} y={580} k={pop(t, wn(128) - 0.1)} text="خداحافظ بحرین" bg="#012169" s={52} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S9 «حالا سؤال اینجا بود: چه کسی باید جزیره رو اداره می‌کرد؟» — the island from above, an empty flag pole in the
// middle; the sheikh's and the Shah's silhouettes on either side; a big question mark.
const S9: React.FC = () => {
  const t = useT();
  const a = cl(9);
  return (
    <Stage>
      <Sky top="#2a3a5a" bot="#6a7a9a" id="s9sky" />
      <Sea y={820} t={t} c="#2a5a7a" c2="#14304a" />
      <path d="M 140 1180 C 180 1040 420 990 560 1000 C 760 990 940 1060 950 1180 C 940 1290 700 1320 540 1320 C 360 1320 150 1290 140 1180 Z" fill="#e2c88e" stroke={INK} strokeWidth={6} />
      <GulfHouse x={330} y={1180} s={0.5} /><GulfHouse x={760} y={1200} s={0.45} tower={false} />
      <DatePalm x={250} y={1240} s={0.4} t={t} /><DatePalm x={860} y={1230} s={0.35} t={t} />
      <FlagPole x={540} y={1200} h={520} raise={0}><g /></FlagPole>
      <g opacity={fade(t, a + 0.2, a + 0.8)}>
        <Shadow o={0.85}><At x={150} y={1560} h={900}><Sheikh variant="isa" /></At></Shadow>
        <Shadow o={0.85}><At x={940} y={1560} h={900} flip><Shah variant="suit" /></At></Shadow>
      </g>
      <QMark x={540} y={620} k={pop(t, wn(134) - 0.1, 0.45)} s={1.1} />
      <TopScrim o={0.5} h={460} />
      <Badge x={540} y={380} k={pop(t, a + 0.05)} text="چه کسی؟" bg="#111" fg="#ffcc33" s={64} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S10 «آلِ خلیفه کوتاه نمی‌اومد، و شاه نمی‌خواست به خاطرِ یه جزیره با همه‌ی عرب‌ها و غرب درگیر بشه.» — the sheikh
// in his majlis, arms folded; then the Shah at his desk, weighing it: on one side the Arab capitals, on the other the
// West — arrows pressing in on him.
const S10: React.FC = () => {
  const t = useT();
  const a = cl(10), shah = wn(146) - 0.15;
  if (t < shah) {
    return (
      <Stage>
        <rect width={W} height={H} fill="#e6d6b0" />
        {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${80 + i * 130} 200 V 1300`} stroke="#d0bc90" strokeWidth={40} />)}
        <rect x={-100} y={1300} width={1280} height={700} fill="#8a3a2a" />
        {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M -100 ${1330 + i * 26} H 1180`} stroke="#6a2a1a" strokeWidth={4} />)}
        <FlagPole x={860} y={1320} h={620} raise={1}><BahrainFlag w={200} t={t} /></FlagPole>
        <At x={480} y={1500} h={940}><Sheikh variant="isa" mood="stern" blink={blinkAt(t, 1)} /></At>
        <TopScrim o={0.55} h={700} />
        <NameCard x={540} y={400} k={pop(t, a + 0.05)} name="آل خلیفه" />
        <Badge x={540} y={580} k={pop(t, wn(143) - 0.1)} text="کوتاه نمی‌اومد" bg="#ce1126" s={56} />
        <Vignette o={0.45} />
      </Stage>
    );
  }
  const arab = wn(153) - 0.1, west = wn(156) - 0.1;
  return (
    <Stage>
      <rect width={W} height={H} fill="#3a2a22" />
      <rect x={-100} y={200} width={1280} height={1100} fill="#5a3e2c" />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={30 + i * 180} y={240} width={140} height={1000} fill="#4a3022" stroke="#7a5a3a" strokeWidth={4} />)}
      <At x={540} y={1450} h={900}><Shah variant="suit" mood="stern" blink={blinkAt(t, 2)} look={lin(t, arab, west, -0.6, 0.6)} /></At>
      <path d="M 120 1250 H 960 L 1010 1320 H 70 Z" fill="#6a3a1e" stroke={INK} strokeWidth={6} />
      <rect x={90} y={1320} width={900} height={160} fill="#5a2e16" stroke={INK} strokeWidth={6} />
      {/* the Arabs (left) and the West (right) */}
      <g transform={`translate(${lerp(t, arab, arab + 0.5, -300, 0)} 0)`} opacity={fade(t, arab, arab + 0.3)}>
        <Crowd y={1020} rows={2} n={3} s={1.4} t={t} x0={30} x1={280} />
        <Label x={150} y={800} k={1} text="عرب‌ها" s={48} bg="#7a4a1a" />
        <Arrow pts={[[250, 900], [300, 860], [360, 880]]} k={lin(t, arab + 0.3, arab + 0.7, 0, 1)} c="#ffcc33" w={14} />
      </g>
      <g transform={`translate(${lerp(t, west, west + 0.5, 300, 0)} 0)`} opacity={fade(t, west, west + 0.3)}>
        <g transform="translate(860 760)"><UKFlag w={150} t={t} /></g>
        <g transform="translate(860 880) scale(0.9)"><rect width={150} height={80} fill="#b22234" stroke={INK} strokeWidth={3} />{[1, 3, 5].map((r) => <rect key={r} y={r * 11.4} width={150} height={11.4} fill="#fff" />)}<rect width={64} height={46} fill="#3c3b6e" /></g>
        <Label x={935} y={1040} k={1} text="غرب" s={48} bg="#012169" />
        <Arrow pts={[[830, 900], [780, 860], [720, 880]]} k={lin(t, west + 0.3, west + 0.7, 0, 1)} c="#ffcc33" w={14} />
      </g>
      <TopScrim o={0.55} h={620} />
      <Badge x={540} y={400} k={pop(t, shah + 0.05)} text="شاه نمی‌خواست درگیر بشه" bg="#111" fg="#ffcc33" s={50} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S11 «پس گفت: بذارید خودِ مردمِ بحرین تصمیم بگیرن.» — a press conference: the Shah at the microphones, camera
// flashes; his words in a bubble.
const S11: React.FC = () => {
  const t = useT();
  const a = cl(11), b = cl(12);
  return (
    <Stage>
      <rect width={W} height={H} fill="#1e2430" />
      <rect x={-100} y={200} width={1280} height={1100} fill="#2a3242" />
      {Array.from({ length: 5 }, (_, i) => <rect key={i} x={60 + i * 210} y={260} width={160} height={900} fill="#323c50" />)}
      <At x={540} y={1460} h={900}><Shah variant="suit" mood="neutral" blink={blinkAt(t, 1)} talk={talking(t, wn(160), wn(166) + 0.4)} /></At>
      <Podium x={540} y={1470} s={1.05} mics />
      {Array.from({ length: 6 }, (_, i) => <Flash key={i} t={t} at={a + 0.3 + i * 0.47} d={0.15} />)}
      {[[90, 1330], [990, 1350], [180, 1420], [900, 1430]].map(([cx, cy], i) => (
        <g key={i} transform={`translate(${cx} ${cy})`}><rect x={-50} y={-36} width={100} height={70} rx={8} fill="#1a1a1a" stroke={INK} strokeWidth={3} /><circle r={24} fill="#3a4a5a" stroke="#888" strokeWidth={4} /><rect x={-40} y={-56} width={30} height={20} fill="#2a2a2a" /></g>
      ))}
      <TopScrim o={0.5} h={460} />
      <Bubble x={540} y={500} k={pop(t, wn(161) - 0.1, 0.4)} text="بذارید مردم بحرین تصمیم بگیرن" s={44} />
      <Vignette o={0.55} />
      <g opacity={lin(t, b - 0.2, b, 0, 0)} />
    </Stage>
  );
};

// ── S12 «فروردینِ ۱۳۴۹، سازمانِ ملل یه فرستاده‌ی ایتالیایی رو فرستاد بحرین.» — the UN headquarters in New York with
// its flag; then an airliner flying east over the Gulf (nose first), and the envoy's name card.
const S12: React.FC = () => {
  const t = useT();
  const a = cl(12), fly = wn(177) - 0.1, b = cl(13);
  if (t < fly) {
    return (
      <Stage>
        <Sky top="#7ab4e0" bot="#e8f0f4" id="s12sky" />
        <Clouds t={t} y={360} o={0.8} speed={14} />
        <path d="M -100 1300 H 1180 V 2000 H -100 Z" fill="#4a6a8a" />
        <UNHQ x={560} y={1310} s={lerp(t, a, fly, 1.0, 1.06)} />
        <FlagPole x={180} y={1320} h={520} raise={1}><UNFlag w={230} t={t} /></FlagPole>
        <TopScrim o={0.55} h={640} />
        <YearCard x={540} y={380} k={pop(t, wn(167) - 0.1)} text="فروردین ۱۳۴۹" s={0.85} />
        <Badge x={540} y={560} k={pop(t, wn(175) - 0.1)} text="سازمان ملل" bg="#5b92e5" s={62} />
        <Vignette o={0.45} />
      </Stage>
    );
  }
  return (
    <Stage>
      <Sky top="#4a90c8" bot="#cde4f0" id="s12sky2" />
      <Clouds t={t * 3} y={420} o={0.7} speed={40} />
      <Clouds t={t * 3 + 7} y={1180} o={0.5} speed={60} />
      <Boeing707 x={lerp(t, fly, b + 0.4, 60, 1000)} y={lerp(t, fly, b + 0.4, 1000, 860)} s={1.35} rot={-4} plain />
      <Crop0 t={t} fly={fly} />
      <TopScrim o={0.55} h={560} />
      <NameCard x={540} y={420} k={pop(t, wn(178) - 0.1)} name="فرستادهٔ سازمان ملل" sub="یک دیپلمات ایتالیایی" />
      <Label x={540} y={1380} k={pop(t, wn(182) - 0.1)} text="← بحرین" s={50} bg="#ce1126" />
      <Vignette o={0.45} />
    </Stage>
  );
};
// the envoy's portrait in a round frame (S12)
const Crop0: React.FC<{ t: number; fly: number }> = ({ t, fly }) => {
  const k = pop(t, fly + 0.5, 0.4);
  if (k <= 0) return null;
  return (
    <g transform={`translate(830 640) scale(${k})`}>
      <circle r={150} fill="#f4efe2" stroke={INK} strokeWidth={8} />
      <clipPath id="envClip"><circle r={140} /></clipPath>
      <g clipPath="url(#envClip)"><At x={0} y={330} h={640}><Envoy mood="neutral" blink={blinkAt(t, 1)} /></At></g>
    </g>
  );
};

// ── S13 «رفراندوم نبود؛ فقط با گروه‌ها و نماینده‌های مردم حرف زد.» — a ballot box crossed out; then the envoy at a
// low table in a Bahraini majlis, with the representatives of the people, taking notes.
const S13: React.FC = () => {
  const t = useT();
  const a = cl(13), talk = wn(185) - 0.1;
  if (t < talk) {
    return (
      <Stage>
        <rect width={W} height={H} fill="#2a2a32" />
        <ellipse cx={540} cy={1100} rx={520} ry={420} fill="#4a4a58" opacity={0.6} />
        <BallotBox x={540} y={1360} s={2.2} />
        <XMark x={540} y={1110} k={lin(t, wn(184) - 0.15, wn(184) + 0.2, 0, 1)} s={1.6} />
        <TopScrim o={0.5} h={600} />
        <Badge x={540} y={420} k={pop(t, a + 0.05)} text="رفراندوم نبود" s={66} />
        <Vignette o={0.55} />
      </Stage>
    );
  }
  return (
    <Stage>
      <rect width={W} height={H} fill="#e8d8b4" />
      {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${120 + i * 210} 260 V 640 Q ${210 + i * 210} 560 ${300 + i * 210} 640 V 260`} fill="#d4c098" stroke="#b8a070" strokeWidth={5} />)}
      <rect x={-100} y={1260} width={1280} height={800} fill="#a8402a" />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M -100 ${1290 + i * 30} H 1180`} stroke="#882e1e" strokeWidth={6} />)}
      <At x={160} y={1420} h={700}><Bahraini seed={0} mood="neutral" blink={blinkAt(t, 1)} talk={talking(t, talk + 0.2, talk + 1.4)} /></At>
      <At x={390} y={1440} h={720}><Bahraini kind="woman" blink={blinkAt(t, 2)} /></At>
      <At x={930} y={1420} h={700} flip><Bahraini seed={1} mood="smile" blink={blinkAt(t, 3)} talk={talking(t, talk + 1.5, talk + 2.6)} /></At>
      <At x={670} y={1450} h={760}><Envoy mood="neutral" blink={blinkAt(t, 4)} look={-0.4} /></At>
      <path d="M 120 1330 H 960 L 1000 1380 H 80 Z" fill="#6a3a1e" stroke={INK} strokeWidth={5} />
      <g transform="translate(640 1320) rotate(-6)"><rect x={-60} y={-40} width={120} height={60} fill="#f4f0e0" stroke={INK} strokeWidth={3} />{[-24, -10, 4].map((yy) => <path key={yy} d={`M -46 ${yy} H 46`} stroke="#8a8a9a" strokeWidth={3} />)}</g>
      {[[300, 1300], [800, 1300]].map(([cx, cy], i) => <g key={i} transform={`translate(${cx} ${cy})`}><path d="M -18 0 L -12 -34 H 12 L 18 0 Z" fill="#f4f0e6" stroke={INK} strokeWidth={3} /><path d="M -10 -34 q 10 -14 20 0" stroke="#c89a3a" strokeWidth={3} fill="none" /></g>)}
      <TopScrim o={0.5} h={620} />
      <Badge x={540} y={420} k={pop(t, talk + 0.05)} text="گروه‌ها و نماینده‌های مردم" bg="#111" fg="#ffcc33" s={48} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S14 «جوابش روشن بود: بیشتر مردم یه کشور عربیِ مستقل می‌خواستن.» — a Bahraini street crowd waving their flag; a
// banner «کشور عربی مستقل».
const S14: React.FC = () => {
  const t = useT();
  const a = cl(14);
  return (
    <Stage>
      <Sky top="#7ab8e0" bot="#f4ecd8" id="s14sky" />
      <GulfHouse x={150} y={1060} s={0.9} /><GulfHouse x={560} y={1040} s={0.8} tower={false} /><GulfHouse x={950} y={1060} s={0.9} />
      <path d="M -100 1050 H 1180 V 2000 H -100 Z" fill="#d8c494" />
      <Crowd y={1180} rows={3} n={7} s={1.15} t={t} cheer={lin(t, wn(196), wn(197), 0, 1)} />
      {[[160, 1100], [480, 1060], [800, 1090]].map(([fx, fy], i) => <g key={i} opacity={fade(t, wn(196) + i * 0.15, wn(196) + i * 0.15 + 0.3)}><FlagPole x={fx} y={fy} h={330} s={1} raise={1}><BahrainFlag w={150} t={t + i} /></FlagPole></g>)}
      <At x={300} y={1520} h={700}><Bahraini seed={1} mood="smile" wave={0.8} blink={blinkAt(t, 1)} /></At>
      <At x={790} y={1520} h={680} flip><Bahraini kind="woman" mood="smile" blink={blinkAt(t, 2)} /></At>
      <TopScrim o={0.55} h={700} />
      <Badge x={540} y={400} k={pop(t, a + 0.05)} text="جوابش روشن بود" bg="#111" fg="#ffcc33" s={56} />
      <Badge x={540} y={570} k={pop(t, wn(199) - 0.1)} text="کشور عربی مستقل" bg="#ce1126" s={58} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S15 «شورای امنیت به اتفاقِ آرا تأییدش کرد.» — the Security Council chamber under its phoenix mural: all fifteen
// hands go up; the count «۱۵ از ۱۵».
const S15: React.FC = () => {
  const t = useT();
  const a = cl(15);
  const hands = lin(t, wn(206) - 0.2, wn(207) + 0.3, 0, 1);
  return (
    <Stage>
      <Cam z={lerp(t, a, cl(16), 1.0, 1.06)} cx={540} cy={1100}>
        <SCChamber t={t} hands={hands} />
      </Cam>
      <TopScrim o={0.55} h={560} />
      <Badge x={540} y={400} k={pop(t, a + 0.05)} text="شورای امنیت" bg="#5b92e5" s={62} />
      <Counter x={540} y={760} k={pop(t, wn(206) - 0.05)} value="۱۵ از ۱۵" label="به اتفاق آرا" s={0.85} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S16 «فقط یه حزبِ کوچیک، پان‌ایرانیست‌ها، فریاد زد: «بحرین رو فروختید!»» — the Majlis: the Pan-Iranist leader on
// his feet among seated deputies, shouting.
const S16: React.FC = () => {
  const t = useT();
  const a = cl(16), shout = wn(216) - 0.1;
  const sh = t > shout && t < shout + 1.6 ? Math.sin(t * 60) * 4 : 0;
  return (
    <Stage>
      <g transform={`translate(${sh} 0)`}>
        <MajlisHall />
        {[0, 1, 2].map((i) => <At key={`r${i}`} x={140 + i * 400} y={1120} h={420}><Deputy seed={(i + 1) % 3} blink={blinkAt(t, i + 4)} look={0.3} /></At>)}
        <BenchRow y={1060} />
        <At x={780} y={1500} h={900}><Pezeshkpour mood="stern" blink={blinkAt(t, 1)} talk={talking(t, shout, shout + 1.4) * 1.3} wave={t > shout ? 0.9 : 0} /></At>
        <At x={190} y={1520} h={760}><Deputy seed={0} blink={blinkAt(t, 2)} look={0.6} /></At>
        <BenchRow y={1320} />
      </g>
      <TopScrim o={0.55} h={640} />
      <Badge x={540} y={400} k={pop(t, Math.max(a + 0.05, wn(214) - 0.1))} text="پان‌ایرانیست‌ها" bg="#111" fg="#ffcc33" s={58} />
      <Bubble x={560} y={600} k={pop(t, shout + 0.1, 0.3)} text="بحرین رو فروختید!" s={54} fill="#fff0f0" fg="#b01818" dir={1} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S17 «اردیبهشتِ ۱۳۴۹، مجلسِ ایران به جدایی بحرین رأی داد.» — the Majlis votes: hands go up across the benches;
// a stamp «تصویب شد».
const S17: React.FC = () => {
  const t = useT();
  const a = cl(17), vote = wn(233) - 0.2;
  const up = (i: number) => (t > vote + i * 0.08 ? 0.9 : 0);
  return (
    <Stage>
      <Cam z={lerp(t, a, cl(18), 1.0, 1.05)} cx={540} cy={1100}>
        <MajlisHall />
        {[0, 1, 2, 3].map((i) => <At key={`b${i}`} x={110 + i * 290} y={1130} h={420}><Deputy seed={i % 3} blink={blinkAt(t, i)} wave={up(i)} /></At>)}
        <BenchRow y={1070} />
        {[0, 1].map((i) => <At key={`f${i}`} x={200 + i * 340} y={1470} h={700}><Deputy seed={(i + 2) % 3} blink={blinkAt(t, i + 5)} wave={up(i + 4)} /></At>)}
        <At x={880} y={1470} h={700} flip><Hoveyda blink={blinkAt(t, 7)} wave={up(6)} /></At>
        <BenchRow y={1300} />
      </Cam>
      <TopScrim o={0.55} h={700} />
      <YearCard x={540} y={380} k={pop(t, a + 0.05)} text="اردیبهشت ۱۳۴۹" s={0.8} />
      <Badge x={540} y={560} k={pop(t, wn(231) - 0.1)} text="جدایی بحرین" bg="#ce1126" s={56} />
      <Stamp x={540} y={900} k={fade(t, wn(234) - 0.1, wn(234) + 0.15)} text="تصویب شد" s={80} rot={-8} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S18 «مردادِ ۱۳۵۰، بحرین رسماً مستقل شد.» — Manama at night: the Bahraini flag goes up, fireworks, Sheikh Isa waves.
const S18: React.FC = () => {
  const t = useT();
  const a = cl(18);
  return (
    <Stage>
      <Sky top="#0a1230" bot="#3a2a5a" id="s18sky" />
      <Stars n={50} />
      {[[200, 520, "#ffcc33"], [820, 460, "#ff5a4a"], [520, 640, "#fff"], [300, 420, "#ff5a4a"], [880, 640, "#ffcc33"]].map(([x, y, c], i) => <Firework key={i} x={x as number} y={y as number} t={t} at={a + 0.2 + i * 0.6} c={c as string} />)}
      <GulfHouse x={150} y={1150} s={0.9} /><GulfHouse x={950} y={1150} s={0.9} />
      <path d="M -100 1140 H 1180 V 2000 H -100 Z" fill="#3a3040" />
      <FlagPole x={540} y={1180} h={640} raise={lin(t, a + 0.1, wn(244), 0.1, 1)}><BahrainFlag w={280} t={t} /></FlagPole>
      <Crowd y={1240} rows={2} n={8} s={1.0} t={t} cheer={1} dark />
      <At x={540} y={1530} h={760}><Sheikh variant="isa" mood="smile" wave={0.9} blink={blinkAt(t, 1)} /></At>
      <TopScrim o={0.45} h={640} />
      <YearCard x={540} y={380} k={pop(t, a + 0.05)} text="مرداد ۱۳۵۰" s={0.85} />
      <Badge x={540} y={560} k={pop(t, wn(243) - 0.1)} text="بحرین مستقل شد" bg="#ce1126" s={56} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S19 «درست یه روز قبل از رفتنِ انگلیس، توی آذرِ ۱۳۵۰، ارتشِ ایران واردِ سه جزیره‌ی تنبِ بزرگ، تنبِ کوچک، و
// ابوموسی شد، و اختیارِ کاملِ سه جزیره رو به دست گرفت.» — night at sea: the navy's hovercraft and a destroyer under
// the flag of the time; then the map at the Strait of Hormuz with the three islands named one by one; then dawn on
// Abu Musa: marines on the beach and the flag goes up.
const S19: React.FC = () => {
  const t = useT();
  const a = cl(19), mapAt = wn(259) - 0.15, land = wn(272) - 0.15;
  if (t < mapAt) {
    return (
      <Stage>
        <Sky top="#04081a" bot="#1a2a48" id="s19sky" />
        <Stars n={70} />
        <Moon x={830} y={420} />
        <Sea y={900} t={t} night />
        <Destroyer x={lerp(t, a, mapAt + 0.4, 160, 620)} y={1030} s={0.75} t={t} night />
        <g transform={`translate(${lerp(t, a, mapAt + 0.4, 160, 620) + 140} 830) scale(0.6)`}><FlagPole x={0} y={0} h={180} raise={1}><IranFlag w={150} t={t} /></FlagPole></g>
        <Hovercraft x={lerp(t, a, mapAt + 0.4, 0, 480)} y={1300} s={1.2} t={t} night />
        <TopScrim o={0.5} h={640} />
        <YearCard x={540} y={380} k={pop(t, wn(253) - 0.1)} text="آذر ۱۳۵۰" s={0.9} dark />
        <Badge x={540} y={560} k={pop(t, a + 0.05)} text="یه روز قبل از رفتن انگلیس" bg="#012169" s={46} />
        <Vignette o={0.6} />
      </Stage>
    );
  }
  if (t < land) {
    const [bx, by] = geo(56.27, 27.18);
    const lab = (i: number) => pop(t, wn(i) - 0.1);
    const [ax, ay] = at("abumusa"), [tbx, tby] = at("tonbB"), [tkx, tky] = at("tonbK");
    return (
      <Stage>
        <MapView z={lerp(t, mapAt, land, 4.6, 5.4)} lon={55.4} lat={26.3} sy={1060}>
          <GulfMap t={t} islands={lin(t, wn(262), wn(263), 0, 1)} iran={0.6} labels={false} />
          <MArrow pts={[[bx, by], [(bx + tbx) / 2, by + 10], [tbx + 3, tby - 4]]} k={lin(t, mapAt + 0.2, mapAt + 1.0, 0, 1)} w={1.4} c="#239f40" />
          <MArrow pts={[[bx - 10, by], [(bx + ax) / 2 - 20, (by + ay) / 2], [ax + 4, ay - 4]]} k={lin(t, mapAt + 0.4, mapAt + 1.2, 0, 1)} w={1.4} c="#239f40" />
        </MapView>
        <TopScrim o={0.55} h={620} />
        <Badge x={540} y={400} k={pop(t, mapAt + 0.05)} text="سه جزیره" bg="#111" fg="#ffcc33" s={62} />
        {(() => {
          const z = lerp(t, mapAt, land, 4.6, 5.4), [mx, my] = geo(55.4, 26.3);
          const sp = (x: number, y: number): [number, number] => [540 + (x - mx) * z, 1060 + (y - my) * z];
          const [x1, y1] = sp(tbx, tby), [x2, y2] = sp(tkx, tky), [x3, y3] = sp(ax, ay);
          return (
            <g>
              <Label x={x1 + 150} y={y1 - 90} k={lab(264)} text="تنب بزرگ" s={42} bg="#239f40" />
              <Label x={x2 - 140} y={y2 - 110} k={lab(266)} text="تنب کوچک" s={42} bg="#239f40" />
              <Label x={x3 - 40} y={y3 + 110} k={lab(269)} text="ابوموسی" s={42} bg="#239f40" />
            </g>
          );
        })()}
        <Vignette o={0.45} />
      </Stage>
    );
  }
  const up = lin(t, wn(276) - 0.2, wn(280) + 0.2, 0.05, 1);
  return (
    <Stage>
      <Sky top="#f0a070" bot="#fce6c0" id="s19dawn" />
      <Sun x={180} y={830} r={90} c="#fff2c8" />
      <Sea y={880} t={t} c="#c88a6a" c2="#6a5a6a" />
      <Hovercraft x={300} y={1010} s={0.6} t={t} />
      <Beach y={1080} />
      <FlagPole x={600} y={1200} h={600} raise={up}><IranFlag w={250} t={t} /></FlagPole>
      <At x={250} y={1490} h={720}><Marine seed={0} blink={blinkAt(t, 1)} /></At>
      <At x={830} y={1490} h={720} flip><Marine seed={1} blink={blinkAt(t, 2)} /></At>
      <At x={470} y={1520} h={660}><Marine seed={2} rifle={false} wave={t > wn(276) ? 0.9 : 0} blink={blinkAt(t, 3)} /></At>
      <TopScrim o={0.5} h={640} />
      <Badge x={540} y={400} k={pop(t, wn(273) - 0.1)} text="اختیار کامل" bg="#239f40" s={62} />
      <Label x={540} y={560} k={pop(t, wn(273) + 0.3)} text="ابوموسی و تنب‌ها" s={44} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S20 «خیلیا هنوز می‌گن: بحرین رو از دست دادیم تا این سه جزیره بمونن.» — a pair of scales: Bahrain on one pan,
// the three islands on the other.
const S20: React.FC = () => {
  const t = useT();
  const a = cl(20);
  const isl = pop(t, wn(290) - 0.1, 0.45);
  const tilt = lerp(t, wn(290), wn(293) + 0.4, -0.9, 0.05);
  return (
    <Stage>
      <defs><radialGradient id="s20bg" cx="0.5" cy="0.5" r="0.7"><stop offset="0" stopColor="#3a3046" /><stop offset="1" stopColor="#120e18" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#s20bg)" />
      <Rays x={540} y={900} t={t} c="#ffe2a0" o={0.08} />
      <Scales x={540} y={760} s={1.1} tilt={tilt}
        left={<IslandIcon x={0} y={0} s={1.0} label="بحرین" c="#e8c890" />}
        right={isl > 0 ? <g transform={`scale(${isl})`}><IslandIcon x={-80} y={0} s={0.5} /><IslandIcon x={0} y={-30} s={0.42} /><IslandIcon x={80} y={0} s={0.46} /><g transform="translate(0 -250)"><rect x={-120} y={-10} width={240} height={62} rx={16} fill="#1d1512" opacity={0.9} /><Txt x={0} y={34} s={40} fill="#239f40" stroke="#fff" sw={0}>سه جزیره</Txt></g></g> : null} />
      <TopScrim o={0.4} h={520} />
      <Badge x={540} y={400} k={pop(t, a + 0.05)} text="خیلیا هنوز می‌گن" bg="#111" fg="#ffcc33" s={56} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S21 «به نظرتون بحرین با این سه جزیره معامله شد؟» — the map once more: Bahrain (red) and the three islands
// (green) joined by a two-way arrow; a big question mark.
const S21: React.FC = () => {
  const t = useT();
  const a = cl(21);
  const [bx, by] = at("bahrain"), [ix, iy] = at("tonbB");
  return (
    <Stage>
      <MapView z={lerp(t, a, a + 3, 0.98, 1.05)} lon={52.6} lat={26.6} sy={1080}>
        <GulfMap t={t} hi={1} islands={1} iran={0.5} bahrainFill="#ce1126" labels />
        <MArrow pts={[[bx + 20, by - 20], [(bx + ix) / 2, by - 140], [ix - 14, iy - 10]]} k={lin(t, a + 0.2, a + 1.0, 0, 1)} w={4} c="#ffcc33" />
        <MArrow pts={[[ix - 14, iy + 14], [(bx + ix) / 2, iy + 120], [bx + 20, by + 14]]} k={lin(t, a + 0.6, a + 1.4, 0, 1)} w={4} c="#ffcc33" />
      </MapView>
      <TopScrim o={0.6} h={680} />
      <Badge x={540} y={400} k={pop(t, wn(301) - 0.1)} text="معامله شد؟" bg="#111" fg="#ffcc33" s={66} />
      <QMark x={540} y={600} k={pop(t, wn(302) - 0.05, 0.4)} s={0.6} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── outro: MajaraStory + follow (Instagram), as in the earlier videos
const NAR_END = 303;
const T0 = Math.max(WORDS[NAR_END - 1][1] + 0.05, WORDS[NAR_END][0] - 0.03);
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
        <linearGradient id="o19Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b1524" /><stop offset="1" stopColor="#0f0c14" /></linearGradient>
        <linearGradient id="o19Btn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f58529" /><stop offset="0.5" stopColor="#dd2a7b" /><stop offset="1" stopColor="#8134af" /></linearGradient>
        <linearGradient id="o19Fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c0808" stopOpacity="0" /><stop offset="1" stopColor="#0c0808" stopOpacity="1" /></linearGradient>
        <clipPath id="o19Clip"><rect x={0} y={0} width={W} height={1320} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#o19Bg)" />
      <ellipse cx={540} cy={1000} rx={560} ry={380} fill="#2a2136" opacity={lerp(t, t0, t0 + 0.5, 0, 0.7)} />
      <g transform={`translate(540 360) scale(${pop(t, t0 + 0.05, 0.45)})`}><MajaraLogo s={0.36} /></g>
      <text x={540} y={590} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={58} letterSpacing={1} fill="#F4EAD5" opacity={lerp(t, t0 + 0.2, t0 + 0.6, 0, 1)}>MajaraStory</text>
      <g clipPath="url(#o19Clip)">
        <g opacity={op(0.45)} transform={`translate(0 ${rise(0.45)})`}><At x={225} y={1500} h={840}><Sheikh variant="isa" mood="smile" blink={blinkAt(t, 1)} /></At></g>
        <g opacity={op(0.7)} transform={`translate(0 ${rise(0.7)})`}><At x={855} y={1500} h={840}><Envoy mood="smile" blink={blinkAt(t, 3)} /></At></g>
        <g opacity={op(0.6)} transform={`translate(0 ${rise(0.6)})`}><At x={540} y={1530} h={880}><Shah variant="suit" mood="neutral" blink={blinkAt(t, 2)} /></At></g>
        <rect x={0} y={1180} width={W} height={140} fill="url(#o19Fade)" />
      </g>
      <rect x={0} y={1320} width={W} height={600} fill="#0c0808" />
      <Txt x={540} y={1400} s={42} fill="#d8c8c0" o={lerp(t, t0 + 1.1, t0 + 1.5, 0, 1)}>داستان‌های واقعی تاریخ</Txt>
      <g transform={`translate(540 1500) scale(${pop(t, t0 + 1.4) * (press ? 0.92 : 1)})`}>
        <rect x={-200} y={-48} width={400} height={96} rx={48} fill={done ? "#3a3445" : "url(#o19Btn)"} />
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

const SCENE_LIST: [number, React.FC][] = [
  [0, S0], [1, S1], [2, S2], [3, S3], [4, S4], [5, S5], [6, S6], [7, S7], [8, S8], [9, S9], [10, S10], [11, S11],
  [12, S12], [13, S13], [14, S14], [15, S15], [16, S16], [17, S17], [18, S18], [19, S19], [20, S20], [21, S21], [-1, SOut],
];
const SCENES: [number, number, React.FC][] = SCENE_LIST.map(([k, C], j) => {
  const nx = j + 1 < SCENE_LIST.length ? SCENE_LIST[j + 1][0] : -2;
  const a = k < 0 ? T0 : cl(k);
  const b = nx === -2 ? MAIN_FRAMES / FPS + 1 : nx < 0 ? T0 : cl(nx);
  return [a, b, C];
});

// ── captions (same look as the earlier videos); spoken years shown as digits
type Chunk = { a: number; b: number; words: string[]; key: number };
const YEARS: [number, number, string][] = [[1, 7, "۱۳۴۹،"], [44, 48, "۹۸۱،"], [64, 70, "۱۱۶۲،"], [106, 112, "۱۳۳۶،"], [168, 174, "۱۳۴۹،"], [221, 227, "۱۳۴۹،"], [236, 240, "۱۳۵۰،"], [254, 258, "۱۳۵۰،"]];
const mergeYears = (WS: [number, number, string][]) => {
  const out: [number, number, string][] = [];
  for (let i = 0; i < WS.length; i++) {
    const y = YEARS.find((g) => g[0] === i);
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
const CHUNKS = mkChunks(mergeYears(WORDS.slice(0, NAR_END)));
const show = (w: string) => w.replace(/[«»]/g, "").replace(/[ً-ْ]/g, "");
const Captions: React.FC<{ chunks?: Chunk[]; end?: number }> = ({ chunks = CHUNKS, end = T0 }) => {
  const t = useCurrentFrame() / FPS;
  if (t >= end) return null;
  const c = chunks.find((k) => t >= k.a && t < k.b);
  if (!c) return null;
  const pop2 = interpolate(t - c.a, [0, 0.12], [0.86, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 300 }}>
      <div style={{ direction: "rtl", fontFamily: FONT_NUM, fontSize: 58, lineHeight: 1.25, textAlign: "center", padding: "0 120px", whiteSpace: "nowrap", transform: `scale(${pop2})`,
        WebkitTextStroke: "9px #000", paintOrder: "stroke fill", textShadow: "0 5px 0 rgba(0,0,0,0.4)" }}>
        {c.words.map((w, i) => <span key={i} style={{ color: i === c.key ? "#ffcc33" : "#ffffff" }}>{show(w)}{i < c.words.length - 1 ? " " : ""}</span>)}
      </div>
    </AbsoluteFill>
  );
};

export const V19: React.FC<{ withAudio: boolean }> = ({ withAudio }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Sequence from={0} durationInFrames={HOOK_FRAMES}><V19Hook0 /><Captions chunks={HOOK_CHUNKS} end={HOOK_LEN + 1} /></Sequence>
    <Sequence from={HOOK_FRAMES}>
      {SCENES.map(([a, b, C], i) => <Sequence key={i} from={fr(a)} durationInFrames={Math.max(1, fr(b) - fr(a))}><SceneStart.Provider value={fr(a) / FPS}><C /></SceneStart.Provider></Sequence>)}
      <Captions />
    </Sequence>
    {withAudio && <Audio src={staticFile("vo19/narration-full.mp3")} />}
  </AbsoluteFill>
);

// ══════════════════════════════════════════════════════════════════════════════════════════════════════════════
// ── New hook (stand-alone, to be put in front of the video later): «بحرین، چجوری از ایران جدا شد؟» then the
// original hook line. A calm, uncluttered frame: dark sea, the island of Bahrain alone and large in the middle,
// painted in Iran's colours; one title and one changing line of text at the top. At «از دست داد» the island
// drifts a little away and its colours turn into Bahrain's flag.
export const V19_HOOK_FRAMES = Math.round(HOOK_LEN * FPS);
const HW = (i: number) => HOOK_WORDS[i][0];
const ISLE_LL = [[50.45, 26.235], [50.52, 26.24], [50.575, 26.235], [50.605, 26.215], [50.62, 26.19], [50.625, 26.165], [50.655, 26.16], [50.66, 26.135], [50.64, 26.11], [50.615, 26.095], [50.62, 26.05], [50.615, 26.0], [50.6, 25.94], [50.585, 25.88], [50.57, 25.83], [50.555, 25.795], [50.54, 25.8], [50.525, 25.84], [50.505, 25.9], [50.485, 25.96], [50.47, 26.01], [50.455, 26.06], [50.45, 26.11], [50.445, 26.16], [50.44, 26.2]];
const ISLE = ISLE_LL.map(([lo, la]) => [(lo - 50.55) * 1900, (26.02 - la) * 1900]);
const MUH = [[50.585, 26.255], [50.62, 26.27], [50.655, 26.27], [50.66, 26.255], [50.635, 26.24], [50.6, 26.24]].map(([lo, la]) => [(lo - 50.55) * 1900, (26.02 - la) * 1900]);
const MUH_D = "M " + MUH.map((p) => p.join(" ")).join(" L ") + " Z";
const ISLE_D = (() => { const p = ISLE; let d = `M ${p[0][0]} ${p[0][1]}`; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length], c = p[(i + 2) % p.length]; const m1 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], m2 = [(b[0] + c[0]) / 2, (b[1] + c[1]) / 2]; d += i === 0 ? ` M ${m1[0]} ${m1[1]}` : ""; d += ` Q ${b[0]} ${b[1]} ${m2[0]} ${m2[1]}`; } return d + " Z"; })();
const V19Hook0: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const lost = HW(4) - 0.05, swap = lin(t, lost, lost + 0.5, 0, 1);
  const s = lerp(t, 0, HOOK_LEN, 1, 1.07), dx = lerp(t, lost, HOOK_LEN, 0, 90), dy = Math.sin(t * 1.3) * 6;
  return (
    <AbsoluteFill>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <radialGradient id="hkbg" cx="0.5" cy="0.55" r="0.75"><stop offset="0" stopColor="#1f4f6e" /><stop offset="0.6" stopColor="#0f2c42" /><stop offset="1" stopColor="#06121d" /></radialGradient>
          <clipPath id="hkisle"><path d={ISLE_D} /><path d={MUH_D} /></clipPath>
          <filter id="hkglow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18" /></filter>
        </defs>
        <rect width={W} height={H} fill="url(#hkbg)" />
        {Array.from({ length: 9 }, (_, i) => {
          const y = 820 + i * 110, ph = t * 0.6 + i * 0.9;
          return <path key={i} d={`M -40 ${y} q 135 ${-14 * Math.sin(ph)} 270 0 t 270 0 t 270 0 t 270 0 t 270 0`} stroke="#5fa3c8" strokeWidth={3} fill="none" opacity={0.08 + 0.04 * Math.sin(ph)} />;
        })}
        <g transform={`translate(${540 + dx} ${1080 + dy}) scale(${s})`}>
          <ellipse cx={0} cy={40} rx={330} ry={470} fill="#7fd0ff" opacity={0.10} filter="url(#hkglow)" />
          <path d={ISLE_D} fill="#000" opacity={0.35} transform="translate(14 22)" /><path d={MUH_D} fill="#000" opacity={0.35} transform="translate(14 22)" />
          <g clipPath="url(#hkisle)">
            <g opacity={1 - swap}>
              <rect x={-300} y={-520} width={600} height={370} fill="#239f40" />
              <rect x={-300} y={-150} width={600} height={300} fill="#ffffff" />
              <rect x={-300} y={150} width={600} height={360} fill="#da0000" />
              <g transform="translate(0 -10)"><LionSun s={1.25} /></g>
            </g>
            <g opacity={swap}>
              <rect x={-300} y={-520} width={600} height={1040} fill="#ce1126" />
              <path d={`M -300 -520 L 300 -520 L 300 -130 ${Array.from({ length: 6 }, (_, i) => `L ${300 - i * 110 - 55} -60 L ${300 - (i + 1) * 110} -130`).join(" ")} L -300 -130 Z`} fill="#ffffff" />
            </g>
          </g>
          <path d={ISLE_D} fill="none" stroke="#f3d27a" strokeWidth={7} strokeLinejoin="round" opacity={0.9} /><path d={MUH_D} fill="none" stroke="#f3d27a" strokeWidth={6} strokeLinejoin="round" opacity={0.9} />
        </g>
        <rect width={W} height={760} fill="url(#hktop)" />
        <defs><linearGradient id="hktop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#06121d" stopOpacity={0.9} /><stop offset="1" stopColor="#06121d" stopOpacity={0} /></linearGradient></defs>
        <g transform={`translate(540 340) scale(${pop(t, Math.max(0, HW(0) - 0.2), 0.3)})`}><Txt x={0} y={0} s={150} fill="#ffcc33" stroke="#000" sw={14}>بحرین</Txt></g>
        <g transform={`translate(540 520) scale(${pop(t, HW(1) - 0.12, 0.3)})`}><Txt x={0} y={0} s={78} fill="#fff" stroke="#000" sw={10}>چجوری از ایران <tspan fill="#ff5a4a">جدا شد؟</tspan></Txt></g>
        <Vignette o={0.45} />
      </svg>
    </AbsoluteFill>
  );
};
const HOOK_CHUNKS = mkChunks(HOOK_WORDS);
export const V19Hook: React.FC<{ withAudio: boolean }> = ({ withAudio }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    <V19Hook0 />
    <Captions chunks={HOOK_CHUNKS} end={HOOK_LEN + 1} />
    {withAudio && <Audio src={staticFile("vo19/hook-new.mp3")} />}
  </AbsoluteFill>
);
