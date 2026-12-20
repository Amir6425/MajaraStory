import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { Boy, Chef, Kim, Lenin, Mother, NKSoldier, Pezeshkian, Pope, PutinV, Queen, RuSoldier, Stalin, Yeltsin } from "../characters/PutinCast";
import { Bashar } from "../characters/SyriaCast";
import { Official } from "../characters/RomaniaCast";
import { INK, Brandenburg, Crowd, EuropeMap, MapArrow, MapPin, Smoke, Snow } from "../v07/props";
import { CITY, euXY } from "../v07/europe";
import { CargoPlane } from "../v03/props";
import { UmayyadMosque } from "../v08/props";
import { Ruins } from "../v04/props";
import {
  At, Badge, Bubble, Cam, Clouds, DaySky, Film, Flash, Framed, NameCard, Rays, Sepia, Shadow, Sky, Stage, Stamp, Sun, Txt,
  Vignette, Walker, YearCard, Moon, shake,
} from "../v17/Video";
import {
  BerlinWall, Folder, Fireworks, KgbShield, KimTrain, KremlinWall, LawBooks, Leningrad, LongTable, Lubyanka, MiniFlag, PoleFlag,
  RedSquare, SpinClock, Spasskaya, Stove, SuJet, T72,
} from "./props";
import { AUDIO_LEN, LINES, WORDS } from "./words";

// Video 22 — Vladimir Putin. Persian narration (Peyman); the years are Gregorian (not an Iranian subject).
// 1080x1920, 30 fps. Times are seconds of public/vo22/narration.mp3; word i starts at WORDS[i][0]; LINES[k] = first word
// of line k. One scene per line, cut on the word. Each era gets its own colour: sepia Soviet 1950s, grey-green 1960s,
// cold blue 1980s Germany, the 1999 New Year night, the steel grey of today's wars. Vehicles always move nose first.
// The caption band (y 1490–1670) stays clear; feet stand at 1450–1480.
const W = 1080, H = 1920;
const FPS = 30;
export const V22_FRAMES = Math.round((AUDIO_LEN + 0.3) * FPS);
const fr = (t: number) => Math.min(V22_FRAMES, Math.round(t * FPS));
const wn = (i: number) => WORDS[i][0];
const cutN = (n: number) => (n === 0 ? 0 : Math.max(WORDS[n - 1][1] + 0.05, WORDS[n][0] - 0.03));
const cl = (k: number) => (k >= LINES.length ? V22_FRAMES / FPS : cutN(LINES[k]));
const SceneStart = React.createContext(0);
const useT = () => React.useContext(SceneStart) + useCurrentFrame() / FPS;
const ease = Easing.bezier(0.45, 0, 0.25, 1);
const lerp = (t: number, a: number, b: number, v0: number, v1: number) =>
  interpolate(t, [a, b], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
const lin = (t: number, a: number, b: number, v0: number, v1: number) =>
  interpolate(t, [a, b], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
const pop = (t: number, a: number, d = 0.35) => interpolate(t, [a, a + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.back(1.8)) });
const fade = (t: number, a: number, b: number) => lin(t, a, b, 0, 1);
const blinkAt = (t: number, seed = 0) => { const k = (t * 30 + seed * 37) % 110; return k < 5 ? 1 - Math.abs(k - 2.5) / 2.5 : 0; };
const talkAt = (t: number) => (Math.sin(t * 19) + 1) / 2 * (0.6 + 0.4 * Math.sin(t * 7.3));
const fa = (n: number) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

// a map window onto the Europe map: the map point (cx, cy) sits at screen (540, sy), zoom z
const MapView: React.FC<{ cx: number; cy: number; z: number; sy?: number; hi?: Record<string, string>; cold?: number; children?: React.ReactNode }> = ({ cx, cy, z, sy = 760, hi, cold, children }) => (
  <g transform={`translate(540 ${sy}) scale(${z}) translate(${-cx} ${-cy})`}>
    <EuropeMap hi={hi} cold={cold} sea="#8fb4c4" land="#e8dcbc" />
    {children}
  </g>
);
// a room: wallpaper, skirting and wooden floor
const Room: React.FC<{ wall: string; paper?: string; floor?: string; y?: number }> = ({ wall, paper, floor = "#8a6440", y = 1180 }) => (
  <g>
    <rect x={-100} y={-100} width={W + 200} height={y + 100} fill={wall} />
    {paper && Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${i * 84} 0 V ${y}`} stroke={paper} strokeWidth={14} opacity={0.5} />)}
    {paper && Array.from({ length: 14 }, (_, i) => Array.from({ length: 12 }, (_, j) => <circle key={`${i}-${j}`} cx={42 + i * 84} cy={60 + j * 100} r={7} fill={paper} opacity={0.6} />))}
    <rect x={-100} y={y} width={W + 200} height={H - y + 100} fill={floor} />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M -100 ${y + 30 + i * i * 9} H ${W + 100}`} stroke="#000" strokeWidth={2} opacity={0.18} />)}
    <rect x={-100} y={y - 30} width={W + 200} height={30} fill="#5a3a22" stroke={INK} strokeWidth={3} />
  </g>
);
const Window: React.FC<{ x: number; y: number; w: number; h: number; night?: boolean; snow?: boolean; children?: React.ReactNode; id: string }> = ({ x, y, w, h, night, snow, children, id }) => (
  <g>
    <defs><clipPath id={id}><rect x={x} y={y} width={w} height={h} /></clipPath></defs>
    <rect x={x} y={y} width={w} height={h} fill={night ? "#14203a" : "#b8d0e0"} />
    <g clipPath={`url(#${id})`}>{children}</g>
    {snow && <rect x={x} y={y + h - 26} width={w} height={26} fill="#fff" opacity={0.9} />}
    <rect x={x} y={y} width={w} height={h} fill="none" stroke="#f4ecdc" strokeWidth={14} />
    <path d={`M ${x + w / 2} ${y} V ${y + h} M ${x} ${y + h * 0.4} H ${x + w}`} stroke="#f4ecdc" strokeWidth={9} />
    <rect x={x - 20} y={y + h} width={w + 40} height={20} fill="#e8dcc4" stroke={INK} strokeWidth={3} />
  </g>
);
// the comic dust cloud of a scuffle
const Scuffle: React.FC<{ x: number; y: number; t: number; k: number }> = ({ x, y, t, k }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    {Array.from({ length: 11 }, (_, i) => { const a = (i / 11) * Math.PI * 2 + t * 2; return <circle key={i} cx={Math.cos(a) * 150} cy={Math.sin(a) * 100} r={80 + Math.sin(t * 9 + i) * 10} fill="#e8dcc4" stroke={INK} strokeWidth={5} />; })}
    <ellipse cx={0} cy={0} rx={190} ry={130} fill="#e8dcc4" />
    {[[-80, -40, 0], [70, 30, 1], [10, -90, 2]].map(([dx, dy, s], i) => (
      <g key={i} transform={`translate(${dx + Math.sin(t * 17 + s) * 16} ${dy + Math.cos(t * 13 + s) * 14})`}>
        <circle r={28} fill="#f0caa9" stroke={INK} strokeWidth={4} />
        <path d="M -16 -8 h 32 M -16 4 h 32" stroke={INK} strokeWidth={3} />
      </g>
    ))}
    {[[-150, -120], [160, -100], [0, 150]].map(([sx, sy], i) => <path key={i} d={`M ${sx} ${sy} l 10 22 l 24 2 l -18 16 l 6 24 l -22 -12 l -22 12 l 6 -24 l -18 -16 l 24 -2 Z`} fill="#ffcc33" stroke={INK} strokeWidth={3} transform={`rotate(${t * 200 + i * 60} ${sx} ${sy})`} />)}
    <Txt x={130} y={-130} s={90} fill="#c4161c" stroke="#000" sw={6}>!</Txt>
  </g>
) : null;
// an old wooden TV set; children are drawn in a 0..w x 0..h screen
const TVSet: React.FC<{ x: number; y: number; w: number; h: number; id: string; children?: React.ReactNode; t: number }> = ({ x, y, w, h, id, children, t }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-40} y={-40} width={w + 200} height={h + 80} rx={28} fill="#6a4a2e" stroke={INK} strokeWidth={7} />
    <defs><clipPath id={id}><rect x={0} y={0} width={w} height={h} rx={30} /></clipPath></defs>
    <rect x={0} y={0} width={w} height={h} rx={30} fill="#2a3a4a" />
    <g clipPath={`url(#${id})`}>{children}{Array.from({ length: Math.ceil(h / 8) }, (_, i) => <rect key={i} x={0} y={i * 8 + ((t * 40) % 8)} width={w} height={2} fill="#000" opacity={0.12} />)}</g>
    <rect x={0} y={0} width={w} height={h} rx={30} fill="none" stroke={INK} strokeWidth={6} />
    {[0.3, 0.6].map((f) => <circle key={f} cx={w + 80} cy={h * f} r={26} fill="#d8c8a0" stroke={INK} strokeWidth={4} />)}
    <path d={`M ${w * 0.3} ${h + 40} l -40 80 M ${w * 0.7} ${h + 40} l 40 80`} stroke={INK} strokeWidth={10} strokeLinecap="round" />
  </g>
);
// the open constitution book
const Constitution: React.FC<{ x: number; y: number; k: number; edit: number; t: number }> = ({ x, y, k, edit, t }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <path d="M -320 -200 Q -160 -230 0 -200 Q 160 -230 320 -200 L 320 200 Q 160 170 0 200 Q -160 170 -320 200 Z" fill="#8a1c1c" stroke={INK} strokeWidth={6} />
    <path d="M -300 -190 Q -150 -214 0 -186 L 0 188 Q -150 160 -300 184 Z" fill="#fbf6ea" stroke={INK} strokeWidth={4} />
    <path d="M 300 -190 Q 150 -214 0 -186 L 0 188 Q 150 160 300 184 Z" fill="#fbf6ea" stroke={INK} strokeWidth={4} />
    <Txt x={-150} y={-120} s={40} fill="#8a1c1c">قانون اساسی</Txt>
    <Txt x={-150} y={-70} s={28} fill="#6a5a4a">روسیه</Txt>
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M -270 ${-20 + i * 36} H -40`} stroke="#b8ac98" strokeWidth={6} strokeLinecap="round" />)}
    {Array.from({ length: 3 }, (_, i) => <path key={i} d={`M 40 ${-150 + i * 36} H 270`} stroke="#b8ac98" strokeWidth={6} strokeLinecap="round" />)}
    <Txt x={155} y={-30} s={30} fill={INK}>رئیس‌جمهور:</Txt><Txt x={155} y={14} s={34} fill={INK}>حداکثر ۲ دوره</Txt>
    {edit > 0 && <path d={`M 60 2 L ${60 + 200 * Math.min(1, edit * 2)} -2`} stroke="#c4161c" strokeWidth={10} strokeLinecap="round" />}
    {edit > 0.5 && <g opacity={Math.min(1, (edit - 0.5) * 3)} transform="rotate(-6 155 90)"><Txt x={155} y={100} s={56} fill="#c4161c">تا ۲۰۳۶</Txt></g>}
    {edit > 0 && edit < 1 && <g transform={`translate(${40 + 240 * Math.min(1, edit * 2)} ${-30 + Math.sin(t * 20) * 4}) rotate(30)`}><rect x={-8} y={-110} width={16} height={110} fill="#2a2a2a" stroke={INK} strokeWidth={3} /><path d="M -8 0 L 0 18 L 8 0 Z" fill="#c4161c" /></g>}
  </g>
) : null;

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════
// ── S0 «ولادیمیر پوتین؛ یه مأمورِ ساده‌ی کاگ‌ب، که بیشتر از بیست‌وپنج ساله روسیه رو اداره می‌کنه.» — Red Square at dusk,
// light snow, the ruby star glowing; Putin today in front; his name, then the KGB shield, then the 25 years.
const S0: React.FC = () => {
  const t = useT();
  const kgb = pop(t, wn(5) - 0.1), yrs = pop(t, wn(11) - 0.1);
  return (
    <Stage>
      <Sky top="#1a2240" bot="#c87a5a" id="s0sky" />
      <Cam z={lin(t, 0, cl(1), 1.0, 1.08)} cx={540} cy={1100}>
        <RedSquare y={1240} h={7} m={50} />
        <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#1a2240" opacity={0.22} />
        <PoleFlag code="ru" x={70} y={1240} h={600} w={250} t={t} />
        <ellipse cx={540} cy={1470} rx={330} ry={26} fill="#000" opacity={0.4} />
        <At x={540} y={1470} h={1020}><PutinV variant="today" mood={t > wn(13) ? "smile" : "neutral"} blink={blinkAt(t, 1)} look={0.1} /></At>
      </Cam>
      <Snow t={t} n={70} o={0.7} size={0.8} />
      <g transform={`translate(540 300) scale(${pop(t, 0.02, 0.32)})`}><Txt x={0} y={0} s={130} fill="#ffcc33" stroke="#000" sw={14}>ولادیمیر پوتین</Txt></g>
      {kgb > 0 && <g transform={`translate(890 560) scale(${kgb})`}><KgbShield x={0} y={0} s={0.75} /><Txt x={0} y={160} s={44} fill="#fff" stroke="#000" sw={8}>مأمور کاگ‌ب</Txt></g>}
      {yrs > 0 && <g transform={`translate(190 560) scale(${yrs})`}>
        <circle r={110} fill="#c4161c" stroke="#fff" strokeWidth={8} />
        <Txt x={0} y={-6} s={84} fill="#fff">+{fa(25)}</Txt>
        <Txt x={0} y={52} s={38} fill="#fff">سال قدرت</Txt>
      </g>}
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S1 «پوتین سالِ ۱۹۵۲ توی لنینگراد، توی یه آپارتمانِ اشتراکیِ فقیرانه به دنیا اومد.» — a snowy Leningrad street in
// sepia, a tram going by; then the communal flat: one kitchen for many families, three stoves, laundry on a line, the
// door with a bell per family; his mother with the new baby.
const Tram: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M -40 -330 L 40 -330 M 0 -330 L -20 -250" stroke="#2a2a2a" strokeWidth={4} />
    <rect x={-260} y={-250} width={520} height={210} rx={20} fill="#c4161c" stroke={INK} strokeWidth={6} />
    <rect x={-260} y={-110} width={520} height={50} fill="#f4e6c0" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-240 + i * 78} y={-226} width={60} height={90} rx={6} fill="#3a4a5a" stroke="#f4e6c0" strokeWidth={4} />)}
    <path d="M 250 -230 C 280 -220 284 -100 260 -60" fill="#c4161c" stroke={INK} strokeWidth={4} />
    <circle cx={262} cy={-90} r={12} fill="#fff6c8" stroke={INK} strokeWidth={3} />
    {[-170, 170].map((wx) => <g key={wx} transform={`translate(${wx} -30)`}><circle r={30} fill="#2a2a2a" stroke={INK} strokeWidth={4} /><path d={`M ${Math.cos(t * 8) * 20} ${Math.sin(t * 8) * 20} L ${-Math.cos(t * 8) * 20} ${-Math.sin(t * 8) * 20}`} stroke="#8a8a8a" strokeWidth={5} /></g>)}
  </g>
);
const S1: React.FC = () => {
  const t = useT();
  const a = cl(1), inside = wn(28) - 0.12;
  if (t < inside) {
    return (
      <Stage>
        <Sky top="#8a9aa8" bot="#e8e0d0" id="s1sky" />
        <Cam z={lin(t, a, inside, 1.0, 1.06)} cx={540} cy={1100}>
          <Leningrad y={1300} snow />
          <rect x={-100} y={1300} width={W + 200} height={700} fill="#e8e8ec" />
          <path d="M -100 1340 H 1180 M -100 1400 H 1180" stroke="#6a6a6a" strokeWidth={6} />
          {/* a tram, nose first to the right */}
          <Tram x={lin(t, a, inside, -300, 1300)} y={1420} t={t} />
          <Walker t={t} t0={a} t1={inside} x0={880} x1={760} y0={1470} y1={1470} h0={560} h1={560} seed={2}><Mother mood="neutral" /></Walker>
        </Cam>
        <Snow t={t} n={110} o={0.85} />
        <YearCard x={540} y={330} k={pop(t, wn(19) - 0.1)} text="۱۹۵۲" />
        <Badge x={540} y={500} k={pop(t, wn(27) - 0.1)} text="لنینگراد" bg="#1d2b4a" fg="#f4e6c0" s={56} />
        <Film t={t} o={0.6} /><Sepia o={0.2} /><Vignette o={0.55} />
      </Stage>
    );
  }
  return (
    <Stage>
      <Room wall="#a89a74" paper="#c8b88c" floor="#7a5a3a" y={1200} />
      <Cam z={lin(t, inside, cl(2), 1.04, 1.0)} cx={540} cy={1000}>
        <Window x={420} y={200} w={240} h={300} snow id="s1w"><Snow t={t} n={30} /></Window>
        {/* the laundry line across the kitchen */}
        <path d="M -20 160 Q 540 240 1100 160" stroke="#5a4a3a" strokeWidth={4} fill="none" />
        {[[120, "#c84a4a"], [260, "#4a6ac8"], [760, "#e8e0cc"], [900, "#6a8a4a"]].map(([x, c], i) => <path key={i} d={`M ${+x - 40} ${190 + Math.sin(i) * 6} L ${+x + 40} ${190 + Math.sin(i) * 6} L ${+x + 34} ${290} L ${+x - 34} ${290} Z`} fill={c as string} stroke={INK} strokeWidth={3} transform={`rotate(${Math.sin(t * 2 + i) * 3} ${x} 190)`} />)}
        {/* three gas stoves, one per family, each with its pot */}
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${130 + i * 240} 1180)`}>
            <rect x={-90} y={-260} width={180} height={260} rx={8} fill="#f4f0e4" stroke={INK} strokeWidth={5} />
            <rect x={-70} y={-180} width={140} height={120} rx={6} fill="#d8d0c0" stroke={INK} strokeWidth={3} />
            <path d="M -60 -262 Q -40 -340 0 -330 Q 50 -340 60 -262 Z" fill={["#6a8aa8", "#a8584a", "#7a8a5a"][i]} stroke={INK} strokeWidth={4} />
            <path d={`M -10 -340 q ${Math.sin(t * 3 + i) * 10} -30 0 -60`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.6} />
          </g>
        ))}
        {/* the shared door with a bell for each family */}
        <rect x={830} y={600} width={210} height={580} fill="#6a4a2e" stroke={INK} strokeWidth={5} />
        {Array.from({ length: 6 }, (_, i) => <g key={i}><rect x={850} y={640 + i * 44} width={90} height={30} fill="#f4ecdc" stroke={INK} strokeWidth={2} /><circle cx={960} cy={655 + i * 44} r={10} fill="#d8b45a" stroke={INK} strokeWidth={2} /></g>)}
        <At x={600} y={1460} h={980}><Mother baby mood="smile" blink={blinkAt(t, 3)} look={-0.2} /></At>
      </Cam>
      <Badge x={540} y={440} k={pop(t, wn(30) - 0.1)} text="آپارتمان اشتراکی" bg="#5a3a22" fg="#f4e6c0" s={56} />
      <Badge x={540} y={560} k={pop(t, wn(32) - 0.08)} text="فقیرانه" bg="#c4161c" s={48} />
      <Film t={t} o={0.6} /><Sepia o={0.2} /><Vignette o={0.55} />
    </Stage>
  );
};

// ── S2 «پدربزرگش، آشپزِ لنین و استالین بود.» — the 1920s dacha dining room in deep sepia: the grandfather in chef's
// whites carries a steaming tureen to the table; Lenin is already seated, then Stalin appears at the other end.
const S2: React.FC = () => {
  const t = useT();
  const a = cl(2);
  return (
    <Stage>
      <Room wall="#6a4a32" floor="#4a3020" y={1180} />
      <Cam z={lin(t, a, cl(3), 1.0, 1.06)} cx={540} cy={1000}>
        {/* wood panelling, a red banner, a chandelier */}
        {Array.from({ length: 7 }, (_, i) => <rect key={i} x={i * 160} y={640} width={140} height={510} fill="#5a3a24" stroke="#3a2416" strokeWidth={5} />)}
        <path d="M 330 120 L 750 120 L 750 400 L 540 360 L 330 400 Z" fill="#a81c1c" stroke={INK} strokeWidth={5} />
        <path d="M 540 190 l 12 26 l 28 2 l -22 18 l 8 28 l -26 -16 l -26 16 l 8 -28 l -22 -18 l 28 -2 Z" fill="#e8c23a" />
        <Framed x={150} y={360} w={150} k={1} rot={-3} sepia><Lenin /></Framed>
        <Framed x={930} y={360} w={150} k={fade(t, wn(40) - 0.2, wn(40))} rot={3} sepia><Stalin /></Framed>
        {/* Lenin seated at the left, Stalin at the right, behind the table */}
        <At x={230} y={1400} h={900}><Lenin mood="smile" blink={blinkAt(t, 1)} look={0.4} talk={t > wn(38) && t < wn(39) ? talkAt(t) * 0.5 : 0} /></At>
        {t > wn(40) - 0.25 && <At x={850} y={1400} h={900} opacity={fade(t, wn(40) - 0.25, wn(40))}><Stalin blink={blinkAt(t, 4)} look={-0.4} /></At>}
        <rect x={60} y={1080} width={960} height={300} fill="#f4efe2" stroke={INK} strokeWidth={6} />
        <path d="M 60 1120 H 1020" stroke="#d8ccb4" strokeWidth={6} />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${110 + i * 170} 1080 v 300`} stroke="#e2d8c4" strokeWidth={4} />)}
        {[[230, 1070], [850, 1070]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={60} ry={14} fill="#fff" stroke={INK} strokeWidth={3} /><ellipse cx={x} cy={y - 3} rx={36} ry={8} fill="#c8a070" /></g>)}
        <Walker t={t} t0={a} t1={wn(38)} x0={-100} x1={540} y0={1460} y1={1460} h0={880} h1={880} seed={3}><Chef mood="smile" blink={blinkAt(t, 2)} /></Walker>
        {/* the tureen on the chef's hands */}
        <g transform={`translate(${lin(t, a, wn(38), -100, 540) + 4} 1215)`}>
          <ellipse cx={0} cy={0} rx={90} ry={18} fill="#c8ccd4" stroke={INK} strokeWidth={4} />
          <path d="M -70 -4 C -70 -90 70 -90 70 -4 Z" fill="#dfe2e8" stroke={INK} strokeWidth={4} />
          <circle cx={0} cy={-70} r={10} fill="#c8ccd4" stroke={INK} strokeWidth={3} />
          {[-30, 0, 30].map((dx, i) => <path key={i} d={`M ${dx} -90 q ${Math.sin(t * 4 + i) * 12} -30 0 -60`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.7} />)}
        </g>
      </Cam>
      <NameCard x={230} y={200} k={pop(t, wn(38) - 0.1)} name="لنین" />
      <NameCard x={850} y={200} k={pop(t, wn(40) - 0.1)} name="استالین" />
      <Badge x={540} y={420} k={pop(t, wn(37) - 0.1)} text="پدربزرگ: آشپز" bg="#f4efe2" fg={INK} s={56} />
      <Film t={t} o={0.8} /><Sepia o={0.3} /><Vignette o={0.6} />
    </Stage>
  );
};

// ── S3 «بچه که بود، هَمَش توی کوچه دعوا می‌کرد؛ برای همین فرستادنش جودو.» — a Leningrad back yard of the early 60s:
// little Vova squares up to a bigger boy, a dust cloud of a scuffle; then the dojo: green tatami, he throws a boy over
// his hip.
const S3: React.FC = () => {
  const t = useT();
  const a = cl(3), dojo = wn(50) - 0.12;
  if (t < dojo) {
    const fight = fade(t, wn(48) - 0.2, wn(48));
    return (
      <Stage>
        <Sky top="#9aa8b4" bot="#dcd6c8" id="s3sky" />
        <Cam z={lin(t, a, dojo, 1.0, 1.08)} cx={540} cy={1150}>
          {/* the yard: grey walls, an archway, a lamp, firewood */}
          <rect x={-100} y={300} width={W + 200} height={1050} fill="#a8a294" stroke={INK} strokeWidth={5} />
          {Array.from({ length: 4 }, (_, r) => Array.from({ length: 6 }, (_, c) => <rect key={`${r}${c}`} x={40 + c * 175} y={360 + r * 190} width={80} height={120} fill="#4a5462" stroke="#e8e0d0" strokeWidth={5} />))}
          <path d="M 400 1350 V 1080 A 140 120 0 0 1 680 1080 V 1350 Z" fill="#3a342c" stroke={INK} strokeWidth={5} />
          <rect x={-100} y={1350} width={W + 200} height={600} fill="#8a8274" />
          {[[90, 1350], [140, 1330], [190, 1350]].map(([x, y], i) => <rect key={i} x={x} y={y - 40} width={120} height={36} rx={18} fill="#8a5a2a" stroke={INK} strokeWidth={3} />)}
          <At x={lin(t, a, wn(46), 300, 380)} y={1470} h={640}><PutinV variant="kid" mood="stern" blink={blinkAt(t, 1)} wave={Math.sin(t * 12) * 0.25 + 0.2} /></At>
          <At x={760} y={1470} h={720} flip><Boy seed={0} mood="stern" blink={blinkAt(t, 3)} wave={0.3} /></At>
          <Scuffle x={560} y={1150} t={t} k={fight} />
        </Cam>
        <YearCard x={540} y={300} k={pop(t, wn(42) - 0.1)} text="دهه‌ی ۶۰" s={0.85} />
        <Badge x={540} y={460} k={pop(t, wn(48) - 0.1)} text="دعوا توی کوچه" bg="#c4161c" s={54} />
        <Film t={t} o={0.6} /><Sepia o={0.12} /><Vignette o={0.55} />
      </Stage>
    );
  }
  const thr = lerp(t, wn(53) - 0.3, wn(53) + 0.5, 0, 1);
  return (
    <Stage>
      <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#d8c8a0" />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-40 + i * 130} y={0} width={120} height={1180} fill="#c8b48a" stroke="#a8946a" strokeWidth={4} />)}
      <path d="M 300 160 H 780 V 400 H 300 Z" fill="#f4efe2" stroke={INK} strokeWidth={5} />
      <path d="M 540 210 l 14 30 l 32 3 l -24 21 l 8 32 l -30 -18 l -30 18 l 8 -32 l -24 -21 l 32 -3 Z" fill="#c4161c" stroke={INK} strokeWidth={3} />
      <path d="M 360 340 H 720" stroke="#1d1512" strokeWidth={22} strokeLinecap="round" />
      <path d="M 520 340 l -30 50 M 560 340 l 30 50" stroke="#1d1512" strokeWidth={16} strokeLinecap="round" />
      {/* the tatami */}
      <path d="M -100 1180 H 1180 V 2000 H -100 Z" fill="#5a8a4a" />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${540 + (i - 3) * 160} 1180 L ${540 + (i - 3) * 420} 2000`} stroke="#3a6a32" strokeWidth={5} />)}
      {[1260, 1380].map((y) => <path key={y} d={`M -100 ${y} H 1180`} stroke="#3a6a32" strokeWidth={5} />)}
      <Cam z={lin(t, dojo, cl(4), 1.06, 1.0)} cx={540} cy={1100}>
        <At x={440} y={1470} h={700}><PutinV variant="judo" young mood="stern" blink={blinkAt(t, 1)} wave={thr * 0.6} /></At>
        <g transform={`rotate(${-thr * 200} 470 1100)`}><At x={lin(t, dojo, wn(53) - 0.3, 760, 600)} y={1470} h={680} flip><Boy seed={1} gi mood="scared" blink={blinkAt(t, 2)} /></At></g>
        {thr > 0.95 && <ellipse cx={300} cy={1440} rx={200} ry={24} fill="#fff" opacity={0.5 * (1 - fade(t, wn(53) + 0.5, wn(53) + 1.2))} />}
      </Cam>
      <Badge x={540} y={560} k={pop(t, wn(53) - 0.1)} text="جودو" bg="#1d1512" fg="#fff" s={70} />
      <Flash t={t} at={wn(53) + 0.4} d={0.2} />
      <Film t={t} o={0.5} /><Vignette o={0.45} />
    </Stage>
  );
};

// ── S4 «شونزده سالش بود که رفت اداره‌ی کاگ‌ب و گفت: «می‌خوام جاسوس بشم.»» — the Lubyanka block in grey Moscow; the
// sixteen-year-old walks up to its door; inside, an officer behind the desk under the KGB shield hears him out.
const S4: React.FC = () => {
  const t = useT();
  const a = cl(4), inside = wn(63) - 0.12;
  if (t < inside) {
    return (
      <Stage>
        <Sky top="#7a8a9a" bot="#d8d4cc" id="s4sky" />
        <Cam z={lin(t, a, inside, 1.0, 1.12)} cx={540} cy={1250}>
          <Lubyanka x={540} y={1300} s={1.05} />
          <rect x={-100} y={1300} width={W + 200} height={700} fill="#8a8a88" />
          <Walker t={t} t0={a} t1={inside} x0={140} x1={500} y0={1470} y1={1330} h0={640} h1={420} seed={1}><PutinV variant="kid" blink={blinkAt(t, 1)} /></Walker>
        </Cam>
        <Badge x={540} y={300} k={pop(t, wn(54) - 0.1)} text="۱۶ ساله" bg="#f4efe2" fg={INK} s={64} />
        <g transform={`translate(540 520) scale(${pop(t, wn(60) - 0.1)})`}><KgbShield x={0} y={0} s={0.7} /><Txt x={0} y={150} s={48} fill="#fff" stroke="#000" sw={8}>ساختمان کاگ‌ب</Txt></g>
        <Film t={t} o={0.5} /><Sepia o={0.1} /><Vignette o={0.5} />
      </Stage>
    );
  }
  return (
    <Stage>
      <Room wall="#5a6a5a" floor="#5a3a22" y={1180} />
      <Cam z={lin(t, inside, cl(5), 1.0, 1.06)} cx={540} cy={1000}>
        <KgbShield x={760} y={330} s={1.1} />
        <Framed x={300} y={380} w={170} k={1} rot={-2} sepia={false}><Lenin /></Framed>
        <At x={760} y={1250} h={820}><Official tone={0.1} glasses hat={false} blink={blinkAt(t, 2)} look={-0.5} /></At>
        {/* the desk with the phone, the lamp and the files */}
        <rect x={500} y={1040} width={540} height={260} fill="#5a3a22" stroke={INK} strokeWidth={6} />
        <rect x={480} y={1020} width={580} height={30} fill="#6a4a2e" stroke={INK} strokeWidth={5} />
        <path d="M 980 1020 L 960 900 L 1010 880" stroke="#2a2a2a" strokeWidth={8} fill="none" />
        <path d="M 980 870 L 1050 900 L 1030 930 Z" fill="#2a6a3a" stroke={INK} strokeWidth={4} />
        <rect x={560} y={980} width={90} height={40} rx={10} fill="#1a1a1a" stroke={INK} strokeWidth={3} />
        <Walker t={t} t0={inside} t1={wn(64)} x0={150} x1={260} y0={1470} y1={1470} h0={700} h1={700} seed={2}><PutinV variant="kid" blink={blinkAt(t, 1)} talk={t > wn(65) ? talkAt(t) : 0} /></Walker>
      </Cam>
      <Bubble x={330} y={520} k={pop(t, wn(65) - 0.1)} text="می‌خوام جاسوس بشم!" s={54} dir={-1} />
      <Film t={t} o={0.5} /><Vignette o={0.55} />
    </Stage>
  );
};

// ── S5 «بهش گفتن اول برو حقوق بخون؛ اونم همین کار رو کرد، و بعد فرستادنش آلمانِ شرقی.» — the officer's answer, the
// university of Leningrad, the pile of law books grows; then the map: the line from Leningrad to Dresden, East Germany.
const S5: React.FC = () => {
  const t = useT();
  const a = cl(5), map = wn(80) - 0.12;
  if (t < map) {
    return (
      <Stage>
        <DaySky id="s5sky" />
        <Clouds t={t} y={250} o={0.7} />
        <Cam z={lin(t, a, map, 1.0, 1.06)} cx={540} cy={1100}>
          {/* the red-and-white Twelve Collegia of Leningrad University */}
          <rect x={-100} y={620} width={W + 200} height={700} fill="#b8463a" stroke={INK} strokeWidth={5} />
          {Array.from({ length: 8 }, (_, i) => <g key={i}><rect x={-60 + i * 150} y={600} width={150} height={40} fill="#f4ecdc" stroke={INK} strokeWidth={3} /><path d={`M ${-60 + i * 150} 600 L ${15 + i * 150} 540 L ${90 + i * 150} 600 Z`} fill="#b8463a" stroke={INK} strokeWidth={3} /></g>)}
          {Array.from({ length: 3 }, (_, r) => Array.from({ length: 8 }, (_, i) => <rect key={`${r}${i}`} x={-20 + i * 150} y={690 + r * 180} width={70} height={110} fill="#3a4a5a" stroke="#f4ecdc" strokeWidth={6} />))}
          <rect x={-100} y={1300} width={W + 200} height={700} fill="#a8a294" />
          <LawBooks x={300} y={1300} k={lerp(t, wn(72) - 0.2, wn(78), 0, 1)} n={6} />
          <At x={700} y={1470} h={980}><PutinV variant="kgb" blink={blinkAt(t, 1)} look={-0.5} mood={t > wn(74) ? "smile" : "neutral"} /></At>
        </Cam>
        <Bubble x={700} y={300} k={pop(t, wn(70) - 0.1) * (1 - fade(t, wn(74), wn(74) + 0.2))} text="اول برو حقوق بخون" s={52} dir={1} />
        <Badge x={540} y={460} k={pop(t, wn(74) - 0.05)} text="دانشکده‌ی حقوق لنینگراد" bg="#1d2b4a" fg="#f4e6c0" s={46} />
        <Film t={t} o={0.5} /><Sepia o={0.08} /><Vignette o={0.45} />
      </Stage>
    );
  }
  const dr = euXY(13.74, 51.05);
  return (
    <Stage>
      <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#8fb4c4" />
      <MapView cx={lerp(t, map, map + 1, 600, 560)} cy={180} z={lerp(t, map, map + 1, 1.7, 2.0)} sy={800} hi={{ russia: "#e8c8b4", belarus: "#e8c8b4", ukraine: "#e8c8b4" }}>
        <circle cx={dr[0]} cy={dr[1]} r={40 * pop(t, wn(82) - 0.1)} fill="#e8b84a" opacity={0.45} />
        <MapArrow pts={[CITY.leningrad, [620, 140], dr]} k={lerp(t, map + 0.1, wn(83), 0, 1)} color="#c4161c" w={7} />
        <MapPin x={CITY.leningrad[0]} y={CITY.leningrad[1]} k={1} label="لنینگراد" s={0.55} />
        <MapPin x={dr[0]} y={dr[1]} k={pop(t, wn(82) - 0.1)} label="درسدن" s={0.55} side="down" />
      </MapView>
      <Badge x={540} y={360} k={pop(t, wn(82) - 0.12)} text="آلمان شرقی" bg="#1d1512" fg="#ffcc33" s={70} />
      <g transform={`translate(${lin(t, map, cl(6), 820, 860)} 1250) scale(${pop(t, map + 0.2)})`}><Framed x={0} y={0} w={170} k={1} rot={4} sepia={false} label="افسر کاگ‌ب"><PutinV variant="kgb" /></Framed></g>
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S6 «سالِ ۱۹۸۹، دیوارِ برلین فرو ریخت، و پوتین مجبور شد اسنادِ کاگ‌ب رو آتیش بزنه.» — the night of 9 November:
// the painted wall in front of the Brandenburg Gate, people on top with hammers, fireworks; a slab gives way. Then the
// KGB villa in Dresden: Putin feeds the files into the stove, the papers glow.
const S6: React.FC = () => {
  const t = useT();
  const a = cl(6), fire = wn(96) - 0.12;
  if (t < fire) {
    const br = lerp(t, wn(94) - 0.1, wn(95) + 0.4, 0, 1);
    return (
      <Stage>
        <Sky top="#04081a" bot="#2a2a4a" id="s6sky" />
        <Fireworks t={t} bursts={[[200, 320, a, "#ff5a5a"], [800, 260, a + 0.5, "#ffcc33"], [520, 420, a + 1.1, "#5ac8ff"], [900, 480, a + 1.7, "#8aff8a"]]} />
        <Cam z={lin(t, a, fire, 1.0, 1.08) + shake(t, wn(94), 0.5, 0.01)} cx={540} cy={1150}>
          <Brandenburg x={540} y={1060} s={0.9} night />
          <rect x={-100} y={1060} width={W + 200} height={900} fill="#2a2a34" />
          <BerlinWall y={1400} break_={br} t={t} />
          <Shadow o={0.9}><Crowd y={1060} rows={1} n={10} s={0.9} t={t} cheer={1} /></Shadow>
          <Crowd y={1480} rows={2} n={9} s={1.05} t={t} cheer={lin(t, wn(94), wn(95), 0.3, 1)} />
        </Cam>
        <YearCard x={540} y={300} k={pop(t, wn(85) - 0.1)} text="۱۹۸۹" dark />
        <Badge x={540} y={460} k={pop(t, wn(92) - 0.1)} text="دیوار برلین" bg="#c4161c" s={60} />
        <Vignette o={0.5} />
      </Stage>
    );
  }
  return (
    <Stage>
      <Room wall="#3a4452" floor="#3a2a1e" y={1200} />
      <Cam z={lin(t, fire, cl(7), 1.04, 1.1)} cx={540} cy={1050}>
        <Window x={110} y={260} w={300} h={380} night id="s6w"><Moon x={330} y={340} r={36} /></Window>
        <KgbShield x={800} y={340} s={0.8} />
        <Stove x={720} y={1200} s={1.2} t={t} fire={1} />
        <rect x={720 - 200} y={600} width={400} height={500} fill="#ff8a2a" opacity={0.15 + Math.sin(t * 13) * 0.04} />
        {[[160, 1160, -8], [240, 1140, 6], [180, 1110, -2], [260, 1100, 10]].map(([x, y, r], i) => <Folder key={i} x={x} y={y} s={1.2} rot={r} />)}
        <At x={430} y={1470} h={1000}><PutinV variant="kgb" mood="stern" blink={blinkAt(t, 1)} look={0.6} wave={0.35 + Math.sin(t * 5) * 0.08} /></At>
        {/* papers fly from his hand into the fire */}
        {Array.from({ length: 5 }, (_, i) => {
          const k = ((t - fire) * 0.9 + i / 5) % 1;
          return <g key={i} transform={`translate(${560 + k * 140} ${900 + Math.sin(k * Math.PI) * -120 + k * 120}) rotate(${k * 260})`} opacity={1 - k * 0.6}><rect x={-26} y={-34} width={52} height={68} fill="#f4ecdc" stroke={INK} strokeWidth={2} /><path d="M -16 -14 H 16 M -16 0 H 16 M -16 14 H 8" stroke="#8a7a6a" strokeWidth={3} /></g>;
        })}
        {Array.from({ length: 8 }, (_, i) => { const k = ((t * 0.6 + i / 8) % 1); return <circle key={i} cx={720 + Math.sin(i * 2.3 + t) * 60} cy={1000 - k * 500} r={4} fill="#ffcc33" opacity={1 - k} />; })}
      </Cam>
      <Stamp x={540} y={350} k={pop(t, wn(100) - 0.1)} text="اسناد کاگ‌ب" s={62} />
      <Badge x={540} y={520} k={pop(t, wn(105) - 0.1)} text="درسدن" bg="#1d2b4a" fg="#f4e6c0" s={50} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S7 «بعد رفت مسکو، و خیلی سریع بالا رفت.» — Moscow in the 90s: he climbs a staircase of posts in front of the Kremlin.
const S7: React.FC = () => {
  const t = useT();
  const a = cl(7);
  const steps = ["کرملین ۱۹۹۶", "رئیس FSB ۱۹۹۸", "نخست‌وزیر ۱۹۹۹"];
  const up = lerp(t, wn(111) - 0.2, cl(8) - 0.1, 0, 1);
  return (
    <Stage>
      <Sky top="#6a8aaa" bot="#e8e4dc" id="s7sky" />
      <Sun x={880} y={260} r={70} c="#fff4d0" />
      <Cam z={lin(t, a, cl(8), 1.0, 1.05)} cx={540} cy={1100}>
        <g transform="translate(0 -80)"><RedSquare y={1060} snow /></g>
        <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#e8eef4" opacity={0.25} />
        {/* the staircase of posts */}
        {steps.map((s, i) => (
          <g key={i} opacity={fade(t, wn(111) - 0.3 + i * 0.2, wn(111) + i * 0.2)}>
            <rect x={60 + i * 320} y={1360 - i * 200} width={320} height={130 + i * 200} fill={["#5a6a8a", "#3a4a6a", "#c4161c"][i]} stroke={INK} strokeWidth={6} />
            <Txt x={220 + i * 320} y={1420 - i * 200} s={34} fill="#fff">{s}</Txt>
          </g>
        ))}
        <At x={220 + up * 640} y={1360 - Math.min(2, Math.floor(up * 2.999)) * 200 - Math.abs(Math.sin(up * Math.PI * 3)) * 40} h={560}><PutinV variant="kgb" mood="smile" blink={blinkAt(t, 1)} /></At>
      </Cam>
      <Badge x={540} y={330} k={pop(t, wn(109) - 0.1)} text="مسکو" bg="#c4161c" s={70} />
      <g transform={`translate(880 560) scale(${pop(t, wn(113) - 0.1)})`}><path d="M -50 60 L 0 -60 L 50 60 L 20 60 L 20 120 L -20 120 L -20 60 Z" fill="#2ea84a" stroke={INK} strokeWidth={6} /></g>
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S8 «شبِ سالِ نوی ۲۰۰۰، یلتسین استعفا داد، و پوتین رو جانشینِ خودش کرد.» — New Year's Eve 1999: the Spasskaya clock
// at a minute to midnight, fireworks over the snow; a TV in a flat shows Yeltsin's address; then the hand-over.
const S8: React.FC = () => {
  const t = useT();
  const a = cl(8), tv = wn(120) - 0.15, hand = wn(123) - 0.12;
  if (t < tv) {
    return (
      <Stage>
        <Sky top="#04081a" bot="#1a2a4a" id="s8sky" />
        <Fireworks t={t} bursts={[[160, 300, a + 0.3, "#ffcc33"], [900, 360, a + 0.8, "#ff5a5a"], [700, 200, a + 1.3, "#8aff8a"]]} />
        <Cam z={lin(t, a, tv, 1.0, 1.1)} cx={540} cy={900}>
          <Spasskaya x={540} y={1460} s={1.35} night h={11} m={lin(t, a, tv, 58, 60)} />
          <KremlinWall y={1460} night />
          <rect x={-100} y={1460} width={W + 200} height={600} fill="#e8eef4" />
        </Cam>
        <Snow t={t} n={90} o={0.8} />
        <YearCard x={540} y={330} k={pop(t, wn(115) - 0.1)} text="۳۱ دسامبر ۱۹۹۹" s={0.8} dark />
        <YearCard x={540} y={500} k={pop(t, wn(118) - 0.1)} text="۲۰۰۰" />
        <Vignette o={0.5} />
      </Stage>
    );
  }
  if (t < hand) {
    return (
      <Stage>
        <Room wall="#7a6a54" paper="#8a7a62" floor="#5a3a22" y={1220} />
        <Cam z={lin(t, tv, hand, 1.0, 1.08)} cx={540} cy={900}>
          {/* a New Year tree in the corner, the TV on its legs */}
          <g transform="translate(940 1220)">
            {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-150 + i * 30} ${-i * 150} L 0 ${-180 - i * 150} L ${150 - i * 30} ${-i * 150} Z`} fill="#2a6a3a" stroke={INK} strokeWidth={4} />)}
            {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={Math.sin(i * 2.1) * (100 - i * 8)} cy={-40 - i * 55} r={12} fill={["#ffcc33", "#ff5a5a", "#5ac8ff"][i % 3]} opacity={0.6 + 0.4 * Math.sin(t * 6 + i)} />)}
          </g>
          <TVSet x={120} y={500} w={620} h={470} id="s8tv" t={t}>
            <rect width={620} height={470} fill="#5a7a9a" />
            <PoleFlag code="ru" x={520} y={470} h={360} w={150} t={t} />
            <At x={300} y={760} h={760}><Yeltsin mood="neutral" blink={blinkAt(t, 2)} talk={talkAt(t)} /></At>
          </TVSet>
        </Cam>
        <Badge x={540} y={330} k={pop(t, wn(121) - 0.1)} text="یلتسین: استعفا می‌دم" bg="#f4efe2" fg={INK} s={56} />
        <Vignette o={0.45} />
      </Stage>
    );
  }
  return (
    <Stage>
      <Room wall="#e8dcc4" floor="#8a6440" y={1200} />
      <Cam z={lin(t, hand, cl(9), 1.0, 1.06)} cx={540} cy={1000}>
        <PoleFlag code="ru" x={540} y={1200} h={720} w={280} t={t} />
        {/* the double-headed eagle, a gold medallion on the wall */}
        <circle cx={150} cy={330} r={100} fill="#d8b45a" stroke={INK} strokeWidth={5} /><Txt x={150} y={350} s={60} fill="#7a1c1c">★</Txt>
        <At x={300} y={1470} h={1000}><Yeltsin mood="smile" blink={blinkAt(t, 2)} look={0.6} wave={lerp(t, hand, hand + 0.6, 0, 0.5)} /></At>
        <At x={780} y={1470} h={960}><PutinV variant="kgb" mood="neutral" blink={blinkAt(t, 1)} look={-0.6} /></At>
        {/* a pen passes from one to the other */}
        <g transform={`translate(${lerp(t, hand + 0.2, hand + 1.2, 420, 640)} ${1030 - Math.sin(lin(t, hand + 0.2, hand + 1.2, 0, Math.PI)) * 60}) rotate(-30)`}><rect x={-6} y={-70} width={12} height={90} fill="#1a1a1a" /><rect x={-7} y={-70} width={14} height={18} fill="#d8b45a" /></g>
      </Cam>
      <Badge x={540} y={330} k={pop(t, wn(126) - 0.1)} text="جانشین" bg="#c4161c" s={72} />
      <Fireworks t={t} bursts={[[160, 560, hand + 0.4, "#ffcc33"], [920, 600, hand + 0.9, "#ff5a5a"]]} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S9 «از اون روز، با عوض کردنِ قانون، هیچ‌وقت از قدرت پایین نیومد.» — the constitution open: "at most two terms" is struck
// out and "until 2036" written in; behind it, the years roll on while he stays at the lectern.
const S9: React.FC = () => {
  const t = useT();
  const a = cl(9);
  const yr = Math.round(lin(t, wn(135), cl(10) - 0.2, 2000, 2025));
  return (
    <Stage>
      <defs><radialGradient id="s9bg" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stopColor="#3a4a6a" /><stop offset="1" stopColor="#0e1220" /></radialGradient></defs>
      <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="url(#s9bg)" />
      <Rays x={540} y={700} t={t} c="#c8d8ff" o={0.1} />
      <Cam z={lin(t, a, cl(10), 1.0, 1.05)} cx={540} cy={1000}>
        <PoleFlag code="ru" x={130} y={1300} h={700} w={240} t={t} />
        <At x={700} y={1470} h={1000}><PutinV variant="today" mood={t > wn(136) ? "smile" : "neutral"} blink={blinkAt(t, 1)} look={-0.3} /></At>
        <Constitution x={480} y={1150} k={pop(t, a + 0.05, 0.4)} edit={lin(t, wn(133) - 0.1, wn(135), 0, 1)} t={t} />
      </Cam>
      {t > wn(135) - 0.1 && <g transform={`translate(540 330) scale(${pop(t, wn(135) - 0.1)})`}>
        <rect x={-210} y={-90} width={420} height={150} rx={14} fill="#f4efe2" stroke={INK} strokeWidth={6} />
        <Txt x={0} y={30} s={110} fill={INK}>{fa(yr)}</Txt>
      </g>}
      <Badge x={540} y={520} k={pop(t, wn(138) - 0.1)} text="هنوز سر قدرت" bg="#c4161c" s={56} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S10 «سالِ ۲۰۱۵، وقتی بشار اسد داشت سقوط می‌کرد، پوتین ارتشش رو فرستاد سوریه و نجاتش داد.» — the map: Syria lights up;
// then Bashar on a cracking pedestal, rebels' smoke behind; Russian jets fly in, nose first, and Putin props him up.
const S10: React.FC = () => {
  const t = useT();
  const a = cl(10), scene = wn(146) - 0.12;
  const mos = CITY.moscow, dam = euXY(36.3, 33.5);
  if (t < scene) {
    return (
      <Stage>
        <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#8fb4c4" />
        <MapView cx={820} cy={470} z={lerp(t, a, scene, 1.6, 1.8)} sy={860} hi={{ russia: "#e8c8b4", syria: "#e8b84a" }}>
          <MapArrow pts={[mos, [900, 420], dam]} k={lerp(t, a + 0.2, scene, 0, 1)} color="#c4161c" w={6} />
          <MapPin x={mos[0]} y={mos[1]} k={1} label="مسکو" s={0.6} />
          <MapPin x={dam[0]} y={dam[1]} k={pop(t, a + 0.3)} label="سوریه" s={0.6} side="down" />
        </MapView>
        <YearCard x={540} y={300} k={pop(t, wn(141) - 0.1)} text="۲۰۱۵" />
        <Vignette o={0.35} />
      </Stage>
    );
  }
  const save = wn(157) - 0.2;
  const wob = t < save ? Math.sin(t * 6) * lin(t, scene, wn(150), 4, 12) : Math.sin(t * 6) * lin(t, save, save + 0.6, 12, 0);
  return (
    <Stage>
      <Sky top="#d8a46a" bot="#f4e2c0" id="s10sky" />
      <Sun x={820} y={360} r={90} c="#fff0c8" />
      <UmayyadMosque x={540} y={1180} s={1.0} />
      {[150, 930].map((x, i) => <Smoke key={x} x={x} y={1150} t={t + i} s={0.8} o={0.4} />)}
      {/* jets fly in from the left, nose first */}
      {t > wn(152) - 0.3 && [0, 1, 2].map((i) => <SuJet key={i} x={lin(t, wn(152) - 0.3 + i * 0.2, wn(152) + 1.6 + i * 0.2, -300, 1400)} y={420 + i * 110} s={0.75} rot={-4} t={t} />)}
      <Cam z={lin(t, scene, cl(11), 1.0, 1.06)} cx={540} cy={1150}>
        <rect x={-100} y={1180} width={W + 200} height={800} fill="#c8a878" />
        {/* the cracking pedestal */}
        <g transform={`rotate(${wob} 560 1470)`}>
          <path d="M 380 1470 L 740 1470 L 700 1300 L 420 1300 Z" fill="#d8ccb4" stroke={INK} strokeWidth={6} />
          <path d="M 520 1300 L 550 1360 L 530 1400 L 570 1470" stroke={INK} strokeWidth={4} fill="none" opacity={t < save ? 1 : 0.4} />
          <At x={560} y={1310} h={820}><Bashar variant="power" mood={t < save ? "stern" : "smile"} blink={blinkAt(t, 2)} /></At>
        </g>
        {t > wn(152) - 0.15 && <Walker t={t} t0={wn(152) - 0.15} t1={save} x0={1200} x1={860} y0={1470} y1={1470} h0={900} h1={900} seed={1} flip><PutinV variant="today" mood="smile" blink={blinkAt(t, 1)} wave={t > save ? 0.4 : 0} /></Walker>}
        {t > wn(155) && [0, 1].map((i) => <At key={i} x={lin(t, wn(155), cl(11), -200, 120 + i * 120)} y={1480} h={560}><RuSoldier seed={i} z={false} /></At>)}
      </Cam>
      <Badge x={540} y={320} k={pop(t, wn(147) - 0.1) * (1 - fade(t, save, save + 0.2))} text="بشار در حال سقوط" bg="#1d1512" fg="#fff" s={54} />
      <Badge x={540} y={320} k={pop(t, save + 0.1)} text="نجاتش داد" bg="#2ea84a" s={64} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S11 «سالِ ۲۰۲۲، به اوکراین حمله کرد؛ بزرگ‌ترین جنگِ اروپا بعد از جنگِ جهانیِ دوم شروع شد.» — the map: arrows from
// Russia and Belarus into Ukraine; then a burned-out town in grey snow, Z-tanks rolling west, nose first.
const S11: React.FC = () => {
  const t = useT();
  const a = cl(11), war = wn(171) - 0.12;
  const kyiv = euXY(30.52, 50.45), kh = euXY(36.23, 49.99), minsk = euXY(27.56, 53.9), mos = CITY.moscow;
  if (t < war) {
    const k = lerp(t, wn(168) - 0.2, war, 0, 1);
    return (
      <Stage>
        <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#8fb4c4" />
        <MapView cx={780} cy={290} z={lerp(t, a, war, 2.0, 2.3)} sy={860} hi={{ ukraine: t > wn(168) - 0.2 ? "#ffd75a" : "#f0e0a0", russia: "#e8b8a8", belarus: "#e0c4b4" }}>
          <MapArrow pts={[minsk, kyiv]} k={k} color="#c4161c" w={6} />
          <MapArrow pts={[mos, [800, 250], kh]} k={k} color="#c4161c" w={6} />
          <MapArrow pts={[[930, 420], [820, 400]]} k={k} color="#c4161c" w={6} />
          <MapPin x={kyiv[0]} y={kyiv[1]} k={pop(t, wn(168) - 0.1)} label="کی‌یف" s={0.5} side="down" />
          <MapPin x={mos[0]} y={mos[1]} k={1} label="مسکو" s={0.5} />
        </MapView>
        <YearCard x={540} y={300} k={pop(t, wn(160) - 0.1)} text="۲۰۲۲" />
        <g transform={`translate(540 470) scale(${pop(t, wn(168) - 0.1)})`}><MiniFlag code="ua" x={-90} y={-60} w={180} /></g>
        <Vignette o={0.35} />
      </Stage>
    );
  }
  return (
    <Stage>
      <Sky top="#5a6068" bot="#b8bcc0" id="s11sky" />
      <Ruins y={1250} color="#6a6a6e" seed={2} s={1.1} />
      {[200, 600, 920].map((x, i) => <Smoke key={x} x={x} y={1050} t={t + i * 0.7} s={0.9} o={0.5} />)}
      <Cam z={lin(t, war, cl(12), 1.0, 1.06) + shake(t, wn(176), 0.5, 0.008)} cx={540} cy={1200}>
        <rect x={-100} y={1250} width={W + 200} height={800} fill="#8a8a84" />
        <rect x={-100} y={1250} width={W + 200} height={800} fill="#f4f6fa" opacity={0.4} />
        {/* the tanks roll to the left, gun forward (flipped rigs face -x) */}
        <T72 x={lin(t, war, cl(12), 1300, 520)} y={1360} s={0.9} t={t} flip fire={t > wn(176) && t < wn(176) + 0.2 ? 1 : 0} />
        <T72 x={lin(t, war, cl(12), 1900, 1100)} y={1460} s={1.0} t={t} flip />
        {[0, 1, 2].map((i) => <At key={i} x={lin(t, war, cl(12), 1200 + i * 150, 760 + i * 120)} y={1480} h={500} flip><RuSoldier seed={i} /></At>)}
      </Cam>
      <Badge x={540} y={320} k={pop(t, wn(171) - 0.1)} text="بزرگ‌ترین جنگ اروپا" bg="#c4161c" s={60} />
      <Badge x={540} y={450} k={pop(t, wn(176) - 0.1)} text="از ۱۹۴۵ تا حالا" bg="#1d1512" fg="#fff" s={48} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S12 «روسیه نزدیکِ پنج‌هزار و پونصد بمبِ اتم داره؛ بیشتر از هر کشوری توی دنیا.» — the chart: nuclear warheads by
// country (FAS estimate, 2025), bars growing one after the other, Russia on top in gold.
const NUKES: [string, string, number][] = [
  ["ru", "روسیه", 5459], ["us", "آمریکا", 5177], ["cn", "چین", 600], ["fr", "فرانسه", 290], ["uk", "بریتانیا", 225],
  ["in", "هند", 180], ["pk", "پاکستان", 170], ["il", "اسرائیل", 90], ["kp", "کره‌ی شمالی", 50],
];
const S12: React.FC = () => {
  const t = useT();
  const a = cl(12);
  return (
    <Stage>
      <defs><radialGradient id="s12bg" cx="0.5" cy="0.35" r="0.9"><stop offset="0" stopColor="#3a2a1a" /><stop offset="1" stopColor="#0c0a08" /></radialGradient></defs>
      <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="url(#s12bg)" />
      {/* a faint mushroom cloud behind the chart */}
      <g opacity={0.14} transform={`translate(540 ${lin(t, a, cl(13), 1250, 1200)})`}>
        <path d="M -60 0 L -40 -420 L 40 -420 L 60 0 Z" fill="#ffb060" />
        <ellipse cx={0} cy={-500} rx={300} ry={150} fill="#ffb060" />
        <ellipse cx={0} cy={-560} rx={200} ry={110} fill="#ffd090" />
      </g>
      <Txt x={540} y={220} s={78} fill="#ffcc33" stroke="#000" sw={8}>بمب‌های اتم دنیا</Txt>
      <Txt x={540} y={290} s={34} fill="#d8ccb4">تعداد کلاهک هسته‌ای — تخمین ۲۰۲۵</Txt>
      {NUKES.map(([code, name, n], i) => {
        const at = a + 0.25 + i * 0.32;
        const k = lerp(t, at, at + 0.7, 0, 1);
        if (t < at) return null;
        const y = 360 + i * 110, bw = Math.max(18, (n / 5459) * 540) * k;
        const hi = i === 0;
        return (
          <g key={code} opacity={fade(t, at, at + 0.15)}>
            <rect x={60} y={y - 8} width={960} height={96} rx={16} fill={hi ? "#4a3a10" : "#1e1a16"} opacity={0.8} stroke={hi ? "#ffcc33" : "none"} strokeWidth={4} />
            <MiniFlag code={code} x={920} y={y + 14} w={84} />
            <text x={905} y={y + 58} textAnchor="end" fontFamily={FONT_NUM} fontSize={36} fill="#fff">{name}</text>
            <rect x={700 - bw} y={y + 18} width={bw} height={52} rx={8} fill={hi ? "#ffcc33" : i === 1 ? "#d8d0c0" : "#c4161c"} stroke="#000" strokeWidth={3} />
            {bw > 200
              ? <text x={700 - bw + 16} y={y + 58} textAnchor="start" fontFamily={FONT_NUM} fontSize={38} fill="#1d1512">{fa(Math.round(n * k))}</text>
              : <text x={690 - bw} y={y + 58} textAnchor="end" fontFamily={FONT_NUM} fontSize={38} fill="#fff">{fa(Math.round(n * k))}</text>}
          </g>
        );
      })}
      {t > wn(189) - 0.1 && <g transform={`translate(540 1432) scale(${pop(t, wn(189) - 0.1)}) rotate(-3)`}><rect x={-120} y={-36} width={240} height={64} rx={14} fill="#c4161c" stroke="#000" strokeWidth={4} /><Txt x={0} y={10} s={40} fill="#fff">رتبه‌ی اول</Txt></g>}
      <Txt x={540} y={1362} s={26} fill="#a89a84">منبع: فدراسیون دانشمندان آمریکایی (FAS)</Txt>
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S13 «غرب تحریمش کرد؛ اما اون رفت سراغِ کیم جونگ اون.» — the West's flags slam "sanctions" stamps on Russia; then the
// Far East station: Kim's green armoured train pulls in nose first, Kim steps down, Putin waits on the platform.
const S13: React.FC = () => {
  const t = useT();
  const a = cl(13), kim = wn(198) - 0.12;
  if (t < kim) {
    return (
      <Stage>
        <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#2a2e3a" />
        <Cam z={lin(t, a, kim, 1.0, 1.05)} cx={540} cy={1000}>
          <PoleFlag code="ru" x={80} y={1300} h={620} w={230} t={t} />
          <At x={540} y={1470} h={1000}><PutinV variant="today" mood="stern" blink={blinkAt(t, 1)} /></At>
        </Cam>
        {[["us", 170, 520, -14], ["eu", 900, 560, 10], ["uk", 200, 900, 8], ["fr", 880, 940, -6]].map(([c, x, y, r], i) => {
          const k = pop(t, a + 0.1 + i * 0.18);
          return k > 0 ? <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}><MiniFlag code={c as string} x={-75} y={-50} w={150} /></g> : null;
        })}
        <Stamp x={540} y={340} k={pop(t, wn(196) - 0.15)} text="تحریم" s={110} />
        <Vignette o={0.5} />
      </Stage>
    );
  }
  const arrive = lerp(t, kim, wn(202), 0, 1);
  return (
    <Stage>
      <Sky top="#7aa0c8" bot="#e8eef4" id="s13sky" />
      <Clouds t={t} y={260} o={0.6} />
      {/* far hills and the station building */}
      <path d="M -100 900 Q 200 760 500 880 T 1180 820 V 1100 H -100 Z" fill="#8aa0a0" />
      <rect x={560} y={760} width={420} height={300} fill="#e8dcc4" stroke={INK} strokeWidth={5} />
      <path d="M 540 760 L 770 640 L 1000 760 Z" fill="#6a8a9a" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 4 }, (_, i) => <rect key={i} x={590 + i * 100} y={820} width={60} height={90} fill="#3a4a5a" stroke="#f4ecdc" strokeWidth={4} />)}
      <rect x={-100} y={1060} width={W + 200} height={900} fill="#a8a49a" />
      <rect x={-100} y={1250} width={W + 200} height={30} fill="#d8d4cc" stroke={INK} strokeWidth={3} />
      <Cam z={lin(t, kim, cl(14), 1.0, 1.04)} cx={540} cy={1150}>
        {/* the train comes in from the right and stops, engine first (flipped: nose to -x) */}
        <KimTrain x={lerp(t, kim, wn(201), 1600, 380)} y={1240} s={0.85} t={t * (1 - arrive)} flip cars={3} />
        <PoleFlag code="ru" x={90} y={1460} h={500} w={190} t={t} />
        <At x={240} y={1470} h={900}><PutinV variant="today" mood="smile" blink={blinkAt(t, 1)} look={0.5} wave={t > wn(202) ? 0.4 : 0} /></At>
        {t > wn(202) - 0.3 && <Walker t={t} t0={wn(202) - 0.3} t1={cl(14)} x0={760} x1={620} y0={1470} y1={1470} h0={880} h1={880} seed={2} flip><Kim mood="smile" blink={blinkAt(t, 3)} wave={0.3} /></Walker>}
      </Cam>
      <NameCard x={760} y={330} k={pop(t, wn(202) - 0.1)} name="کیم جونگ اون" sub="رهبر کره‌ی شمالی" />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S14 «با هم پیمانِ دفاعی بستن، و سربازهای کره‌ی شمالی، برای روسیه جنگیدن.» — the signing table between the two flags,
// then North Korean soldiers marching through the snowy Russian front.
const S14: React.FC = () => {
  const t = useT();
  const a = cl(14), front = wn(210) - 0.12;
  if (t < front) {
    const sign = lerp(t, wn(207), wn(209), 0, 1);
    return (
      <Stage>
        <Room wall="#e8dcc4" floor="#8a6440" y={1200} />
        <Cam z={lin(t, a, front, 1.0, 1.06)} cx={540} cy={1000}>
          <PoleFlag code="ru" x={390} y={1200} h={720} w={220} t={t} />
          <PoleFlag code="kp" x={690} y={1200} h={720} w={220} t={t + 1} />
          <At x={260} y={1400} h={960}><PutinV variant="today" mood="smile" blink={blinkAt(t, 1)} look={0.5} wave={sign > 0.9 ? 0.5 : 0} /></At>
          <At x={820} y={1400} h={920} flip><Kim mood="smile" blink={blinkAt(t, 3)} wave={sign > 0.9 ? 0.5 : 0} /></At>
          <rect x={60} y={1080} width={960} height={240} fill="#f4efe2" stroke={INK} strokeWidth={6} />
          <rect x={60} y={1080} width={960} height={40} fill="#7a1c1c" stroke={INK} strokeWidth={4} />
          {/* the treaty with the two signatures */}
          <g transform="translate(540 1060)">
            <rect x={-150} y={-60} width={300} height={90} fill="#fbf8ee" stroke={INK} strokeWidth={3} />
            <Txt x={0} y={-20} s={28} fill={INK}>پیمان دفاعی</Txt>
            <path d={`M -120 10 q 20 -16 40 0 t 40 0`} stroke="#1a3a8a" strokeWidth={4} fill="none" strokeDasharray="200" strokeDashoffset={200 * (1 - Math.min(1, sign * 2))} />
            <path d={`M 40 10 q 20 -16 40 0 t 40 0`} stroke="#c4161c" strokeWidth={4} fill="none" strokeDasharray="200" strokeDashoffset={200 * (1 - Math.max(0, sign * 2 - 1))} />
          </g>
        </Cam>
        <Badge x={540} y={330} k={pop(t, wn(207) - 0.1)} text="پیمان دفاعی" bg="#c4161c" s={66} />
        <Flash t={t} at={wn(209)} d={0.2} />
        <Vignette o={0.4} />
      </Stage>
    );
  }
  return (
    <Stage>
      <Sky top="#7a8a9a" bot="#e4e8ec" id="s14sky" />
      <path d="M -100 1000 Q 300 900 600 980 T 1180 960 V 1300 H -100 Z" fill="#c8ccd0" />
      {[160, 880].map((x, i) => <Smoke key={x} x={x} y={1000} t={t + i} s={0.7} color="#5a5a5a" o={0.4} />)}
      <rect x={-100} y={1150} width={W + 200} height={900} fill="#f4f6fa" />
      <Cam z={lin(t, front, cl(15), 1.0, 1.06)} cx={540} cy={1200}>
        <PoleFlag code="ru" x={lin(t, front, cl(15), 200, 520)} y={1300} h={520} w={180} t={t} />
        {/* two ranks marching to the right */}
        {Array.from({ length: 5 }, (_, i) => <Walker key={`b${i}`} t={t} t0={front} t1={cl(15)} x0={-500 + i * 200} x1={-100 + i * 200} y0={1340} y1={1340} h0={460} h1={460} seed={i}><NKSoldier seed={i} /></Walker>)}
        {Array.from({ length: 4 }, (_, i) => <Walker key={`f${i}`} t={t} t0={front} t1={cl(15)} x0={-400 + i * 240} x1={20 + i * 240} y0={1475} y1={1475} h0={560} h1={560} seed={i + 3}><NKSoldier seed={i + 1} /></Walker>)}
      </Cam>
      <Snow t={t} n={100} o={0.8} />
      <Badge x={540} y={330} k={pop(t, wn(211) - 0.1)} text="سربازهای کره‌ی شمالی" bg="#1d1512" fg="#fff" s={54} />
      <g transform={`translate(540 470) scale(${pop(t, wn(214) - 0.1)})`}><MiniFlag code="kp" x={-150} y={-45} w={110} /><Txt x={0} y={20} s={60} fill="#fff" stroke="#000" sw={8}>←</Txt><MiniFlag code="ru" x={40} y={-45} w={110} /></g>
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S15 «سالِ ۲۰۲۴، وقتی بشار از دمشق فرار کرد، پوتین توی مسکو بهش پناه داد.» — Damascus by night: Bashar hurries up
// the ramp of a Russian transport that takes off nose first; then snowy Moscow, Putin opens the door to him.
const S15: React.FC = () => {
  const t = useT();
  const a = cl(15), mos = wn(230) - 0.12;
  if (t < mos) {
    const off = lerp(t, wn(228), mos, 0, 1);
    return (
      <Stage>
        <Sky top="#04081a" bot="#2a2440" id="s15sky" />
        <Moon x={860} y={300} r={50} />
        <UmayyadMosque x={540} y={1000} s={0.9} c="#4a4458" dome="#3a3448" />
        <rect x={-100} y={1000} width={W + 200} height={900} fill="#2a2630" />
        <path d="M -100 1300 H 1180" stroke="#f4e6c0" strokeWidth={6} strokeDasharray="60 40" opacity={0.6} />
        <Cam z={lin(t, a, mos, 1.0, 1.05)} cx={540} cy={1200}>
          {/* the plane faces left and rolls/lifts off to the left */}
          <g transform={`translate(${lin(t, wn(228), mos, 0, -900)} ${-off * off * 500}) rotate(${off * 8} 540 1300)`}><CargoPlane x={560} y={1300} s={0.75} ramp={1 - off} t={t} unmarked /></g>
          {t < wn(228) + 0.2 && <Walker t={t} t0={a} t1={wn(228)} x0={1100} x1={830} y0={1470} y1={1300} h0={700} h1={440} seed={2} flip><Bashar variant="power" mood="stern" blink={blinkAt(t, 2)} /></Walker>}
        </Cam>
        <YearCard x={540} y={300} k={pop(t, wn(217) - 0.1)} text="۲۰۲۴" dark />
        <Badge x={540} y={460} k={pop(t, wn(227) - 0.1)} text="فرار از دمشق" bg="#c4161c" s={58} />
        <g transform="translate(860 560)" opacity={pop(t, wn(225) - 0.1)}><MiniFlag code="sy" x={-60} y={-40} w={120} /></g>
        <Vignette o={0.5} />
      </Stage>
    );
  }
  return (
    <Stage>
      <Sky top="#2a3450" bot="#8a94a8" id="s15sky2" />
      <Cam z={lin(t, mos, cl(16), 1.0, 1.06)} cx={540} cy={1100}>
        <g transform="translate(0 -60)"><RedSquare y={1060} night snow /></g>
        <rect x={-100} y={1000} width={W + 200} height={900} fill="#e8eef4" opacity={0.7} />
        <At x={320} y={1470} h={980}><PutinV variant="today" mood="smile" blink={blinkAt(t, 1)} look={0.5} wave={0.45} /></At>
        <Walker t={t} t0={mos} t1={wn(234)} x0={1100} x1={760} y0={1470} y1={1470} h0={960} h1={960} seed={2} flip><Bashar variant="power" mood="smile" blink={blinkAt(t, 2)} /></Walker>
      </Cam>
      <Snow t={t} n={110} o={0.85} />
      <Badge x={540} y={320} k={pop(t, wn(232) - 0.1)} text="مسکو" bg="#c4161c" s={66} />
      <Badge x={540} y={460} k={pop(t, wn(234) - 0.1)} text="پناهندگی" bg="#f4efe2" fg={INK} s={58} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S16 «پوتین یه عادتِ معروف هم داره: مهمون‌هاش رو منتظر می‌ذاره.» — the gilded Kremlin hall and the long white table;
// a guest waits alone at the far end, the clock races, his fingers drum.
const S16: React.FC = () => {
  const t = useT();
  const a = cl(16);
  return (
    <Stage>
      <Cam z={lin(t, a, cl(17), 1.0, 1.08)} cx={540} cy={1050}>
        <LongTable t={t} />
        <SpinClock x={540} y={660} r={80} min={lin(t, wn(242), cl(17), 0, 55)} />
        <At x={540} y={1060} h={300}><Official tone={0.3} hat={false} blink={blinkAt(t, 3)} /></At>
        {/* an empty chair at the near end */}
        <g transform="translate(540 1600)"><rect x={-90} y={-260} width={180} height={220} rx={20} fill="#f4efe2" stroke="#c8a85a" strokeWidth={8} /></g>
      </Cam>
      <Badge x={540} y={330} k={pop(t, wn(238) - 0.1)} text="عادت معروف" bg="#c4161c" s={64} />
      <g transform={`translate(540 470) scale(${pop(t, wn(244) - 0.1)})`}><rect x={-230} y={-50} width={460} height={90} rx={20} fill="#f4efe2" stroke={INK} strokeWidth={5} /><Txt x={0} y={14} s={50} fill={INK}>منتظر می‌ذاره…</Txt></g>
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S17 «پاپ رو نزدیکِ یه ساعت، و ملکه‌ی انگلیس رو یه ربع، و سالِ ۲۰۲۵ مسعود پزشکیان رو یه ساعت توی کرملین منتظر
// گذاشت.» — three waiting rooms stacked: the Pope, the Queen, Pezeshkian; each with a clock and the time it took.
const Waiting: React.FC<{ y: number; k: number; t: number; code: string; label: string; wait: string; mins: number; who: React.ReactElement<{ height?: number }>; c: string }> = ({ y, k, t, code, label, wait, mins, who, c }) => k > 0 ? (
  <g transform={`translate(0 ${y + (1 - k) * 200})`} opacity={k}>
    <rect x={50} y={0} width={980} height={400} rx={26} fill={c} stroke={INK} strokeWidth={6} />
    <rect x={50} y={0} width={980} height={400} rx={26} fill="url(#wroom)" opacity={0.3} />
    <At x={860} y={390} h={420}>{who}</At>
    <MiniFlag code={code} x={680} y={36} w={84} />
    <text x={660} y={92} textAnchor="end" fontFamily={FONT_NUM} fontSize={52} fill="#fff" stroke="#000" strokeWidth={6} paintOrder="stroke">{label}</text>
    <SpinClock x={190} y={200} r={110} min={mins} />
    <rect x={330} y={260} width={330} height={96} rx={20} fill="#1d1512" />
    <text x={495} y={325} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={52} fill="#ffcc33">{wait}</text>
    <Txt x={495} y={210} s={40} fill="#fff" o={0.6 + 0.4 * Math.sin(t * 6)}>در انتظار…</Txt>
  </g>
) : null;
const S17: React.FC = () => {
  const t = useT();
  const p1 = pop(t, wn(246) - 0.12, 0.4), p2 = pop(t, wn(252) - 0.12, 0.4), p3 = pop(t, wn(265) - 0.12, 0.4);
  const end = wn(272);
  return (
    <Stage>
      <defs><pattern id="wroom" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M 0 40 L 40 0" stroke="#fff" strokeWidth={2} opacity={0.3} /></pattern></defs>
      <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#e8dcc4" />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={20 + i * 210} y={0} width={60} height={H} fill="#f4ecdc" opacity={0.6} />)}
      <Txt x={540} y={150} s={64} fill={INK}>منتظر در کرملین</Txt>
      <Waiting y={190} k={p1} t={t} code="va" label="پاپ" wait="نزدیک ۱ ساعت" mins={lin(t, wn(246), wn(250), 0, 50)} c="#b8a07a" who={<Pope blink={blinkAt(t, 1)} mood="neutral" />} />
      <Waiting y={620} k={p2} t={t} code="uk" label="ملکه‌ی انگلیس" wait="۱ ربع" mins={lin(t, wn(252), wn(256), 0, 15)} c="#7a92b8" who={<Queen blink={blinkAt(t, 2)} mood="neutral" />} />
      <Waiting y={1050} k={p3} t={t} code="ir" label={`پزشکیان — ${fa(2025)}`} wait="۱ ساعت" mins={lin(t, wn(265), wn(270), 0, 60)} c="#5a7a6a" who={<Pezeshkian blink={blinkAt(t, 3)} mood="stern" />} />
      {/* at the end Putin finally walks in, smiling */}
      {t > end - 0.4 && <g opacity={fade(t, end - 0.4, end)}><rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#000" opacity={0.35} /><At x={540} y={1480} h={1000}><PutinV variant="today" mood="smile" blink={blinkAt(t, 4)} wave={0.4} /></At></g>}
      <Vignette o={0.35} />
    </Stage>
  );
};

const SCENE_LIST: [number, React.FC][] = [
  [0, S0], [1, S1], [2, S2], [3, S3], [4, S4], [5, S5], [6, S6], [7, S7], [8, S8], [9, S9], [10, S10],
  [11, S11], [12, S12], [13, S13], [14, S14], [15, S15], [16, S16], [17, S17],
];
const SCENES: [number, number, React.FC][] = SCENE_LIST.map(([k, C]) => [cl(k), cl(k + 1), C]);

// ── captions (same look as the earlier videos): 1–3 words, the longest word in gold
type Chunk = { a: number; b: number; words: string[]; key: number };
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
// spoken years and «کا گِ بِ» are shown merged, years as digits
const MERGE: [number, number, string][] = [
  [5, 7, "کاگ‌ب،"], [19, 25, "۱۹۵۲،"], [60, 62, "کاگ‌ب"], [85, 91, "۱۹۸۹،"], [101, 103, "کاگ‌ب"], [118, 119, "۲۰۰۰،"],
  [142, 145, "۲۰۱۵،"], [161, 166, "۲۰۲۲،"], [183, 185, "۵۵۰۰"], [218, 223, "۲۰۲۴،"], [259, 264, "۲۰۲۵،"],
];
const merge = (WS: [number, number, string][]) => {
  const out: [number, number, string][] = [];
  for (let i = 0; i < WS.length; i++) {
    const y = MERGE.find((g) => g[0] === i);
    if (y) { out.push([WS[y[0]][0], WS[y[1]][1], y[2]]); i = y[1]; } else out.push(WS[i]);
  }
  return out;
};
const CHUNKS = mkChunks(merge(WORDS));
const show = (w: string) => w.replace(/[«»]/g, "").replace(/[ً-ْ]/g, "");
const Captions: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const c = CHUNKS.find((k) => t >= k.a && t < k.b);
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

export const V22: React.FC<{ withAudio: boolean }> = ({ withAudio }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => <Sequence key={i} from={fr(a)} durationInFrames={Math.max(1, fr(b) - fr(a))}><SceneStart.Provider value={fr(a) / FPS}><C /></SceneStart.Provider></Sequence>)}
    <Captions />
    {withAudio && <Audio src={staticFile("vo22/narration.mp3")} />}
  </AbsoluteFill>
);

// ── cover: Putin in front of the Kremlin at dusk, the title and the hook
export const V22Cover: React.FC = () => {
  const t = 2;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Stage>
        <Sky top="#1a2240" bot="#c87a5a" id="cvsky" />
        <RedSquare y={1300} h={7} m={50} />
        <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#1a2240" opacity={0.25} />
        <g style={{ filter: "grayscale(0.2)" }}><Framed x={170} y={900} w={200} k={1} rot={-6} label="کاگ‌ب" sepia><PutinV variant="kgb" /></Framed></g>
        <At x={560} y={1640} h={1120}><PutinV variant="today" mood="smile" /></At>
        <Txt x={540} y={400} s={160} fill="#ffcc33" stroke="#000" sw={16}>پوتین</Txt>
        <Txt x={540} y={540} s={70} fill="#fff" stroke="#000" sw={11}>از جاسوس کاگ‌ب تا تزار روسیه</Txt>
        <g transform="translate(540 1730)">
          <rect x={-320} y={-58} width={640} height={100} rx={18} fill="#c4161c" stroke={INK} strokeWidth={6} />
          <Txt x={0} y={14} s={52} fill="#fff">{`${fa(25)} سال در قدرت`}</Txt>
        </g>
        <Snow t={t} n={60} o={0.6} />
        <Vignette o={0.4} />
      </Stage>
    </AbsoluteFill>
  );
};
