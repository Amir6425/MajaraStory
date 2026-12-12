import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { BinLaden, Courier, Family, Fighter, Obama } from "../characters/BinLadenCast";
import { Delta } from "../characters/Delta";
import { USOfficial } from "../characters/LibyaCast";
import { Bashar } from "../characters/SyriaCast";
import { Saddam } from "../characters/Saddam";
import { Gaddafi } from "../characters/Gaddafi";
import { Place } from "../v01/props";
import { MajaraLogo } from "../v02/Video";
import { Boom, Heli } from "../v02/props";
import { Drone } from "../v03/props";
import {
  Airliner, Ban, Camel, Carrier, Crane, Fireball, Flag50, FlightBoard, geo6, Hideout, HideoutTop, Hind, INK, Jeep, Money,
  PhoneIcon, Pin6, Poster, RegionMap, Skyline, StealthHawk, T62, Tower, WifiIcon,
} from "./props";
import { AUDIO_LEN, WORDS } from "./words";
import { AUDIO_LEN_YT, WORDS_YT } from "./words-yt";

// Video 06 — Osama bin Laden (Persian narration, voice: Peyman, same as the Saddam video). Instagram version.
// 1080x1920, 30 fps. All times are seconds of public/vo6/narration-insta.mp3; word i starts at WORDS[i][0].
const W = 1080, H = 1920;
const FPS = 30;
const TAIL = 1.5;
export const V06_FRAMES = Math.round((AUDIO_LEN + TAIL) * FPS);
// YouTube version: same picture and narration up to word 240, then the Raze.Dastan subscribe line (no sponsor)
export const V06_FRAMES_YT = Math.round((AUDIO_LEN_YT + 0.8) * FPS);
const fr = (t: number) => Math.min(Math.max(V06_FRAMES, V06_FRAMES_YT), Math.round(t * FPS));
const ws = (i: number) => WORDS[i][0];
const we = (i: number) => WORDS[i][1];
// a scene cut before word i: at the start of the next sentence, after the narrator's full natural pause
const cut = (i: number) => (i === 0 ? 0 : Math.max(WORDS[i - 1][1] + 0.05, WORDS[i][0] - 0.03));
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
const shake = (t: number, at: number, d = 0.5, a = 14) => (t >= at && t < at + d ? Math.sin(t * 90) * a * (1 - (t - at) / d) : 0);
const fa = (n: number) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

const Cam: React.FC<{ z: number; cx?: number; cy?: number; dx?: number; dy?: number; children: React.ReactNode }> = ({ z, cx = W / 2, cy = H / 2, dx = 0, dy = 0, children }) => (
  <g transform={`translate(${cx + dx} ${cy + dy}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>
);
const Stage: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>
);
const Grade: React.FC<{ o?: number; color?: string }> = ({ o = 0.14, color = "40,60,90" }) => (
  <AbsoluteFill style={{ background: `rgba(${color},${o})`, mixBlendMode: "multiply" }} />
);
const Vignette: React.FC<{ o?: number }> = ({ o = 0.45 }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,${o}) 100%)` }} />
);
const Flash: React.FC<{ t: number; at: number; d?: number; color?: string }> = ({ t, at, d = 0.25, color = "#fff" }) => {
  const o = t >= at && t < at + d ? 1 - (t - at) / d : 0;
  return o > 0 ? <rect x={-200} y={-200} width={W + 400} height={H + 400} fill={color} opacity={o} /> : null;
};
const Txt: React.FC<{ x: number; y: number; s: number; children: React.ReactNode; fill?: string; o?: number; stroke?: string; sw?: number }> = ({ x, y, s, children, fill = INK, o = 1, stroke, sw = 0 }) => (
  <text x={x} y={y} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={s} fill={fill} opacity={o} stroke={stroke} strokeWidth={sw} paintOrder="stroke">{children}</text>
);
const Latin: React.FC<{ x: number; y: number; s: number; children: React.ReactNode; fill?: string; o?: number; anchor?: "middle" | "start" | "end"; mono?: boolean }> = ({ x, y, s, children, fill = INK, o = 1, anchor = "middle", mono }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={mono ? "'Courier New', monospace" : "Arial, Helvetica, sans-serif"} fontWeight={900} fontSize={s} fill={fill} opacity={o}>{children}</text>
);
const Badge: React.FC<{ x: number; y: number; k: number; text: string; bg?: string; fg?: string; s?: number; rot?: number }> = ({ x, y, k, text, bg = "#c4161c", fg = "#fff", s = 60, rot = 0 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
    <rect x={-(text.length * s * 0.3 + 40)} y={-s * 0.85} width={text.length * s * 0.6 + 80} height={s * 1.5} rx={s * 0.4} fill={bg} stroke={INK} strokeWidth={6} />
    <Txt x={0} y={s * 0.3} s={s} fill={fg}>{text}</Txt>
  </g>
) : null;
const At: React.FC<{ x: number; y: number; h: number; flip?: boolean; rot?: number; opacity?: number; children: React.ReactElement<{ height?: number }> }> = ({ x, y, h, flip, rot, opacity, children }) => (
  <Place x={x} y={y} h={h} flip={flip} rot={rot} opacity={opacity}>{React.cloneElement(children, { height: h })}</Place>
);
// a 400x800 rig cropped to the whole head and a little of the shoulders, fitted into a w x h box (top-left at x,y)
const Crop: React.FC<{ x: number; y: number; w: number; h: number; children: React.ReactElement<{ height?: number }> }> = ({ x, y, w, h, children }) => {
  const vw = (480 * w) / h;
  return <svg x={x} y={y} width={w} height={h} viewBox={`${200 - vw / 2} 46 ${vw} 480`}>{React.cloneElement(children, { height: 800 })}</svg>;
};
// a framed photo (centre x,y, photo width w, 2:3), pops in with k
const Framed: React.FC<{ x: number; y: number; w: number; k?: number; rot?: number; bg?: string; frame?: string; label?: string; children: React.ReactElement<{ height?: number }> }> = ({ x, y, w, k = 1, rot = 0, bg = "#cfd8de", frame = "#f4f1ea", label, children }) => {
  if (k <= 0) return null;
  const h = w * 1.4;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
      <rect x={-w / 2 - 16} y={-h / 2 - 16} width={w + 32} height={h + 32 + (label ? 70 : 0)} fill="#000" opacity={0.25} transform="translate(10 12)" />
      <rect x={-w / 2 - 16} y={-h / 2 - 16} width={w + 32} height={h + 32 + (label ? 70 : 0)} fill={frame} stroke={INK} strokeWidth={5} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={bg} />
      <Crop x={-w / 2} y={-h / 2} w={w} h={h}>{children}</Crop>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="none" stroke={INK} strokeWidth={4} />
      {label && <Txt x={0} y={h / 2 + 60} s={Math.min(48, w * 0.17)}>{label}</Txt>}
    </g>
  );
};
const Walker: React.FC<{ t: number; t0: number; t1: number; x0: number; x1?: number; y0: number; y1: number; h0: number; h1: number; seed?: number; children: React.ReactElement<{ height?: number }> }> = ({ t, t0, t1, x0, x1, y0, y1, h0, h1, seed = 0, children }) => {
  const k = lin(t, t0, t1, 0, 1);
  const h = h0 + (h1 - h0) * k;
  const bob = Math.abs(Math.sin(t * 7 + seed)) * h * 0.02;
  return <At x={x0 + ((x1 ?? x0) - x0) * k} y={y0 + (y1 - y0) * k - bob} h={h} rot={Math.sin(t * 7 + seed) * 2.5}>{children}</At>;
};
const Sky: React.FC<{ top: string; bot: string; id: string; h?: number }> = ({ top, bot, id, h = H }) => (
  <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bot} /></linearGradient></defs><rect x={-300} y={-300} width={W + 600} height={h + 300} fill={`url(#${id})`} /></g>
);
const Stars: React.FC<{ n?: number; o?: number; h?: number }> = ({ n = 60, o = 0.8, h = 900 }) => (
  <g fill="#fff" opacity={o}>{Array.from({ length: n }, (_, i) => <circle key={i} cx={(i * 197) % W} cy={(i * 131) % h} r={1.5 + (i % 3)} />)}</g>
);
const Mountains: React.FC<{ y: number; color: string; seed?: number; dx?: number; amp?: number }> = ({ y, color, seed = 0, dx = 0, amp = 1 }) => {
  const pts = Array.from({ length: 16 }, (_, i) => {
    const x = -400 + i * 140 + (((dx % 140) + 140) % 140) - 140;
    const hh = (120 + ((i * 73 + seed * 41) % 160)) * amp;
    return `L ${x} ${y - hh} L ${x + 70} ${y - hh * 0.6}`;
  }).join(" ");
  return <path d={`M -400 ${y} ${pts} L ${W + 400} ${y} V ${H + 400} H -400 Z`} fill={color} stroke={INK} strokeWidth={4} strokeLinejoin="round" />;
};
const Dune: React.FC<{ y: number; color: string; amp?: number; ph?: number }> = ({ y, color, amp = 60, ph = 0 }) => (
  <path d={`M -200 ${y} ${Array.from({ length: 12 }, (_, i) => `Q ${-200 + i * 140 + 70} ${y - amp * (1 + Math.sin(i * 1.7 + ph))} ${-200 + (i + 1) * 140} ${y}`).join(" ")} V ${H + 200} H -200 Z`} fill={color} />
);
// a soldier silhouette seen from above (for the satellite shots)
const TopMan: React.FC<{ x: number; y: number; s?: number; rot?: number; cap?: string; t: number }> = ({ x, y, s = 1, rot = 0, cap = "#f4f1ea", t }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={34} ry={20} fill="#8a8678" stroke={INK} strokeWidth={3} />
    <ellipse cx={14 * Math.sin(t * 8)} cy={-10} rx={8} ry={6} fill="#6a6658" /><ellipse cx={-14 * Math.sin(t * 8)} cy={10} rx={8} ry={6} fill="#6a6658" />
    <circle cx={0} cy={0} r={15} fill={cap} stroke={INK} strokeWidth={3} />
  </g>
);

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════
// S1 «بن لادن؛ ده سال، مهم‌ترین فراریِ دنیا بود.» — the WANTED poster
const S1: React.FC = () => {
  const t = useT();
  const z = lerp(t, 0, cut(8), 1.0, 1.1);
  const drop = pop(t, 0.05, 0.5);
  const beam = Math.sin(t * 1.6) * 260;
  return (
    <Stage>
      <rect width={W} height={H} fill="#5a3e28" />
      {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(i * 263) % W} cy={(i * 457) % H} r={3 + (i % 4)} fill="#4a321e" />)}
      <Cam z={z} cy={900}>
        {/* other notices pinned around */}
        {[[150, 420, -8], [940, 520, 7], [130, 1380, 6], [960, 1340, -5]].map(([x, y, r], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
            <rect x={-120} y={-150} width={240} height={300} fill="#e9dfc6" stroke={INK} strokeWidth={4} />
            {Array.from({ length: 7 }, (_, k) => <rect key={k} x={-90} y={-110 + k * 34} width={180 - (k % 3) * 30} height={10} fill="#b8ac90" />)}
            <circle cx={0} cy={-136} r={10} fill="#c4161c" stroke={INK} strokeWidth={3} />
          </g>
        ))}
        {/* red string between the pins */}
        <path d="M 150 284 L 540 420 L 940 384 M 540 420 L 130 1244 M 540 420 L 960 1204" stroke="#c4161c" strokeWidth={4} fill="none" opacity={fade(t, 0.9, 1.4)} />
        <g transform={`translate(0 ${(1 - drop) * -900})`}>
          <Poster x={540} y={910} s={0.92} rot={-2} reward={1 + 0.18 * Math.max(0, Math.sin(Math.min(Math.PI, (t - ws(4)) * 5)))}>
            <rect x={-210} y={-270} width={420} height={460} fill="#c9d2d8" />
            <Crop x={-210} y={-270} w={420} h={460}><BinLaden variant="leader" mood="stern" blink={blinkAt(t, 2)} /></Crop>
            <rect x={-210} y={-270} width={420} height={460} fill="none" stroke={INK} strokeWidth={6} />
          </Poster>
          <circle cx={540} cy={432} r={16} fill="#c4161c" stroke={INK} strokeWidth={4} />
        </g>
        <Badge x={790} y={1430} k={pop(t, ws(2))} text="۱۰ سال فرار" rot={-6} s={62} />
      </Cam>
      {/* the searchlight sweeping over the wall */}
      <ellipse cx={540 + beam} cy={900} rx={330} ry={420} fill="#fff6d0" opacity={0.12} />
      <Flash t={t} at={0.05} d={0.3} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// S2 «پسرِ یه میلیاردرِ ساختمون‌سازِ سعودی بود؛» — Saudi desert, camels, the BINLADIN cranes, the father
const S2: React.FC = () => {
  const t = useT();
  const a = cut(8);
  const k = t - a;
  const pan = lerp(t, a, cut(14), 0, -60);
  return (
    <Stage>
      <Sky top="#f2b866" bot="#fde7b8" id="s2sky" h={1100} />
      <circle cx={760} cy={560} r={110} fill="#fff1c4" opacity={0.95} />
      <circle cx={760} cy={560} r={170} fill="#fff1c4" opacity={0.25} />
      <g transform={`translate(${pan} 0)`}>
        {/* the city the company was building: a mosque, towers going up under cranes */}
        <g opacity={0.9}>
          <path d="M 120 1000 V 760 H 300 V 1000 Z M 340 1000 V 700 H 470 V 1000 Z" fill="#e2c79a" stroke={INK} strokeWidth={4} />
          {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M 340 ${700 + i * 50} H 470 M 120 ${760 + i * 40} H 300`} stroke="#b89a6a" strokeWidth={3} />)}
          <path d="M 620 1000 V 820 Q 700 700 780 820 V 1000 Z" fill="#efe2c4" stroke={INK} strokeWidth={4} />
          <rect x={590} y={700} width={22} height={300} fill="#efe2c4" stroke={INK} strokeWidth={4} />
          <rect x={788} y={700} width={22} height={300} fill="#efe2c4" stroke={INK} strokeWidth={4} />
          {/* skeleton tower being built */}
          <g stroke="#8a6a3a" strokeWidth={5} fill="none">
            <rect x={880} y={640} width={160} height={360} />
            {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M 880 ${640 + i * 40} H 1040`} />)}
            <path d="M 940 640 V 1000 M 990 640 V 1000" />
          </g>
          <rect x={880} y={lerp(t, a, a + 2.5, 1000, 760)} width={160} height={Math.max(0, 1000 - lerp(t, a, a + 2.5, 1000, 760))} fill="#e2c79a" stroke={INK} strokeWidth={4} />
        </g>
        <Crane x={420} y={1000} s={0.75} t={t} />
        <Crane x={960} y={1000} s={0.62} t={t + 1.3} />
      </g>
      <Dune y={1060} color="#e9b872" amp={50} />
      <Dune y={1180} color="#dca560" amp={70} ph={2} />
      {/* caravan walking to the right (forward) */}
      {[0, 1, 2, 3].map((i) => <Camel key={i} x={-120 + i * 230 + k * 70} y={1240 - (i % 2) * 14} s={0.62} t={t} seed={i} />)}
      <Dune y={1440} color="#cf9450" amp={40} ph={4} />
      {/* the father, Mohammed bin Laden, with his plans */}
      <g transform={`translate(${lerp(t, a, a + 0.5, -260, 0)} 0)`}>
        <At x={250} y={1780} h={860}><Family kind="father" talk={0} blink={blinkAt(t, 1)} wave={lerp(t, a + 0.4, a + 0.9, 0, 0.35)} /></At>
      </g>
      <g transform={`translate(560 1330) rotate(-4) scale(${pop(t, a + 0.5)})`}>
        <rect x={-10} y={-80} width={400} height={150} rx={20} fill="#fff8e6" stroke={INK} strokeWidth={6} />
        <Txt x={190} y={-18} s={50}>محمد بن لادن</Txt>
        <Txt x={190} y={44} s={38} fill="#7a4a1a">پیمانکارِ ساختمانی</Txt>
      </g>
      {/* money: the billionaire */}
      {Array.from({ length: 7 }, (_, i) => {
        const tt = ws(10) + i * 0.1;
        const y = lin(t, tt, tt + 1.4, 760, 300 + i * 18);
        return t > tt ? <Txt key={i} x={560 + ((i * 97) % 420)} y={y} s={70} fill="#2e8a3e" o={1 - lin(t, tt + 0.8, tt + 1.4, 0, 1)} stroke="#fff" sw={6}>$</Txt> : null;
      })}
      <Badge x={540} y={380} k={pop(t, ws(12) - 0.1)} text="عربستان سعودی" bg="#1f6b3a" s={60} />
      <Grade o={0.08} color="140,90,30" />
      <Vignette o={0.4} />
    </Stage>
  );
};

// S3 «یکی از پنجاه‌وچند تا بچه‌ی پدرش.» — the family, then the flood of brothers and sisters
const S3: React.FC = () => {
  const t = useT();
  const a = cut(14);
  const grid = ws(16) - 0.05;
  const n = Math.round(lin(t, grid, we(19) - 0.1, 1, 54));
  const famK = lerp(t, grid - 0.1, grid + 0.5, 1, 0.62);
  return (
    <Stage>
      <rect width={W} height={H} fill="#efe2c8" />
      {/* patterned wall */}
      {Array.from({ length: 10 }, (_, i) => Array.from({ length: 16 }, (_, j) => <path key={`${i}-${j}`} d={`M ${i * 120 + 60} ${j * 120 + 20} l 30 40 l -30 40 l -30 -40 Z`} fill="#e2d2b2" />))}
      {/* the siblings (54 children by many wives) */}
      {Array.from({ length: 54 }, (_, i) => {
        if (i >= n) return null;
        const col = i % 9, row = Math.floor(i / 9);
        const x = 60 + col * 120, y = 340 + row * 160 + (row >= 3 ? 470 : 0);
        return <g key={i} transform={`translate(${x} ${y}) scale(${pop(t, grid + i * 0.022, 0.25)})`}><Crop x={-52} y={-70} w={104} h={140}><Family kind="sib" seed={i + 1} blink={blinkAt(t, i)} /></Crop></g>;
      })}
      <g transform={`translate(540 1180) scale(${famK}) translate(-540 -1180)`}>
        <ellipse cx={540} cy={1440} rx={420} ry={40} fill="#000" opacity={0.15} />
        <At x={300} y={1440} h={760}><Family kind="father" blink={blinkAt(t, 3)} smile /></At>
        <At x={790} y={1440} h={700}><Family kind="mother" blink={blinkAt(t, 5)} smile /></At>
        <At x={545} y={1440} h={420}><Family kind="kid" blink={blinkAt(t, 1)} wave={0.25 + 0.15 * Math.sin(t * 5)} /></At>
        <circle cx={545} cy={1130} r={150} fill="none" stroke="#ffcc33" strokeWidth={10} strokeDasharray="30 16" transform={`rotate(${t * 40} 545 1130)`} opacity={fade(t, a + 0.3, a + 0.6)} />
        <g opacity={fade(t, a + 0.25, a + 0.55)}>
          <rect x={445} y={880} width={200} height={70} rx={16} fill="#ffcc33" stroke={INK} strokeWidth={5} />
          <Txt x={545} y={930} s={46}>اسامه</Txt>
          <rect x={660} y={560} width={260} height={70} rx={16} fill="#fff" stroke={INK} strokeWidth={5} />
          <Txt x={790} y={608} s={38}>مادر: سوری</Txt>
          <rect x={160} y={540} width={280} height={70} rx={16} fill="#fff" stroke={INK} strokeWidth={5} />
          <Txt x={300} y={588} s={38}>پدر: میلیاردر</Txt>
        </g>
      </g>
      {/* the counter */}
      <g transform={`translate(540 230) scale(${pop(t, grid)})`}>
        <rect x={-230} y={-90} width={460} height={140} rx={30} fill="#c4161c" stroke={INK} strokeWidth={7} />
        <Txt x={0} y={20} s={96} fill="#fff">{fa(n)}{n >= 54 ? "+" : ""} بچه</Txt>
      </g>
      <Vignette o={0.35} />
    </Stage>
  );
};

// S4 «توی دانشگاهِ جِدّه اقتصاد خوند.» — King Abdulaziz University on the Red Sea
const S4: React.FC = () => {
  const t = useT();
  const a = cut(20), b = cut(25);
  return (
    <Stage>
      <Sky top="#7cc3ea" bot="#d9f0fa" id="s4sky" h={1000} />
      <rect x={0} y={860} width={W} height={120} fill="#2f8fb8" />
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${((i * 160 + t * 30) % 1240) - 100} ${900 + (i % 3) * 25} q 20 -10 40 0`} stroke="#bfe6f6" strokeWidth={4} fill="none" />)}
      <Txt x={880} y={840} s={34} fill="#1d4a6a">دریای سرخ</Txt>
      {/* the university building with arches */}
      <rect x={60} y={620} width={960} height={420} fill="#f2ead8" stroke={INK} strokeWidth={7} />
      <rect x={40} y={600} width={1000} height={36} fill="#d8c8a4" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${110 + i * 130} 1040 V 820 Q ${160 + i * 130} 740 ${210 + i * 130} 820 V 1040`} fill="#b8a27a" stroke={INK} strokeWidth={5} />)}
      <rect x={260} y={650} width={560} height={80} rx={10} fill="#1f6b3a" stroke={INK} strokeWidth={5} />
      <Txt x={540} y={705} s={44} fill="#fff">جامعة الملك عبدالعزيز</Txt>
      <rect x={0} y={1040} width={W} height={900} fill="#e8dcc0" />
      {[[60, 1120], [1010, 1110]].map(([px, py], i) => (
        <g key={i} transform={`translate(${px} ${py})`}>
          <path d="M -8 0 Q -14 -160 0 -300 Q 12 -160 8 0 Z" fill="#8a6a44" stroke={INK} strokeWidth={4} />
          {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M 0 -300 q ${Math.cos(k) * 80} -60 ${Math.cos(k * 1.05) * 150} 10`} stroke="#3e7a3a" strokeWidth={22} fill="none" strokeLinecap="round" />)}
        </g>
      ))}
      {/* blackboard: economics */}
      <g transform={`translate(800 1260) scale(${pop(t, ws(23) - 0.1)})`}>
        <rect x={-200} y={-150} width={400} height={300} rx={12} fill="#24402e" stroke="#6a4a2a" strokeWidth={14} />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={-150 + i * 80} y={100 - lerp(t, ws(23), ws(23) + 0.8, 0, 40 + i * 45)} width={50} height={lerp(t, ws(23), ws(23) + 0.8, 0, 40 + i * 45)} fill="#f4f1ea" opacity={0.85} />)}
        <path d={`M -160 80 L -80 40 L 0 10 L 90 -60 L 160 -100`} stroke="#ffcc33" strokeWidth={8} fill="none" strokeDasharray="600" strokeDashoffset={lerp(t, ws(23) + 0.2, ws(23) + 1, 600, 0)} />
        <Txt x={0} y={-100} s={50} fill="#fff">اقتصاد</Txt>
      </g>
      {/* the student walks in from the left (forward, to the right) with his books */}
      <Walker t={t} t0={a} t1={b} x0={140} x1={420} y0={1690} y1={1700} h0={820} h1={840}><BinLaden variant="student" blink={blinkAt(t, 2)} /></Walker>
      <g transform={`translate(${140 + lin(t, a, b, 0, 280) + 120} ${1500 - Math.abs(Math.sin(t * 7)) * 16}) rotate(-8)`}>
        {["#8a2a2a", "#2a4a8a", "#2a6a3a"].map((c, i) => <rect key={i} x={-60} y={-i * 26} width={120} height={24} rx={4} fill={c} stroke={INK} strokeWidth={3} />)}
      </g>
      <Badge x={540} y={420} k={pop(t, ws(22) - 0.1)} text="جده" bg="#2a6a9a" s={64} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// S5 «سالِ ۱۹۷۹، شوروی به افغانستان حمله کرد.» — the year, the map with arrows, then the tanks rolling in
const S5: React.FC = () => {
  const t = useT();
  const a = cut(25), m = cut(33), g = cut(36);
  if (t < m) {
    const yr = Math.round(lin(t, a + 0.1, ws(32), 1957, 1979));
    return (
      <Stage>
        <rect width={W} height={H} fill="#1b1414" />
        <circle cx={540} cy={860} r={lerp(t, a, m, 300, 520)} fill="#3a1414" />
        <g transform={`translate(540 860) scale(${pop(t, a, 0.4)})`}>
          <rect x={-320} y={-260} width={640} height={520} rx={30} fill="#f4f1ea" stroke={INK} strokeWidth={8} />
          <rect x={-320} y={-260} width={640} height={130} rx={30} fill="#c4161c" stroke={INK} strokeWidth={8} />
          {[-200, 200].map((x) => <rect key={x} x={x - 14} y={-300} width={28} height={80} rx={10} fill="#555" stroke={INK} strokeWidth={4} />)}
          <Txt x={0} y={-168} s={60} fill="#fff">دسامبر</Txt>
          <Txt x={0} y={120} s={230}>{fa(yr)}</Txt>
        </g>
        <Vignette o={0.5} />
      </Stage>
    );
  }
  if (t < g) {
    const k = lin(t, m, g + 0.4, 0, 1);
    const kabul = geo6(69.17, 34.53);
    const arrows: [number, number, number, number][] = [[67.3, 37.4, 69.17, 34.6], [62.5, 36.0, 62.2, 34.3], [71.0, 38.2, 70.5, 35.0]];
    return (
      <Stage>
        <Cam z={lerp(t, m, g, 1.25, 1.4)} cy={700}>
          <RegionMap ussr={fade(t, m, m + 0.3)} hiAfg={0.6} />
          {arrows.map(([lo0, la0, lo1, la1], i) => {
            const [x0, y0] = geo6(lo0, la0), [x1, y1] = geo6(lo1, la1);
            const kk = Math.min(1, k * 1.4 - i * 0.1);
            if (kk <= 0) return null;
            const xe = x0 + (x1 - x0) * kk, ye = y0 + (y1 - y0) * kk;
            const ang = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
            return (
              <g key={i}>
                <path d={`M ${x0} ${y0} L ${xe} ${ye}`} stroke="#c4161c" strokeWidth={22} strokeLinecap="round" />
                <path d="M 0 -30 L 44 0 L 0 30 Z" fill="#c4161c" transform={`translate(${xe} ${ye}) rotate(${ang})`} />
              </g>
            );
          })}
          <Pin6 x={kabul[0]} y={kabul[1]} k={pop(t, m + 0.3)} label="کابل" s={0.8} />
        </Cam>
        <Vignette o={0.4} />
      </Stage>
    );
  }
  // tanks rolling right (forward), a Hind overhead
  const k = t - g;
  return (
    <Stage>
      <Sky top="#9fb6c8" bot="#e2d6bc" id="s5sky" h={1100} />
      <Mountains y={1000} color="#a89478" seed={2} />
      <Mountains y={1150} color="#8e7a5e" seed={5} dx={20} />
      <rect x={0} y={1150} width={W} height={800} fill="#bfa982" />
      <Hind x={-200 + k * 520} y={520} s={0.95} t={t} />
      {[0, 1, 2].map((i) => <T62 key={i} x={-260 + i * 430 + k * 160} y={1300 + i * 40} s={0.95 - i * 0.05} t={t} />)}
      <Badge x={540} y={380} k={pop(t, g)} text="حمله‌ی شوروی" s={60} />
      <g transform={`translate(0 ${shake(t, g, 1.2, 6)})`}><Grade o={0.1} color="120,90,50" /></g>
      <Vignette o={0.4} />
    </Stage>
  );
};

// S6 «بن لادن پول و آدم جمع کرد و رفت تا کنارِ مجاهدین بجنگه.»
const S6: React.FC = () => {
  const t = useT();
  const a = cut(38), g = cut(45);
  if (t < g) {
    const nMen = Math.round(lin(t, ws(42) - 0.1, g, 0, 18));
    return (
      <Stage>
        <rect width={W} height={H} fill="#2a2420" />
        <Txt x={540} y={360} s={70} fill="#ffcc33" o={fade(t, a, a + 0.2)}>پول</Txt>
        {/* the money piling up */}
        {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(0 ${(1 - pop(t, ws(40) - 0.2 + i * 0.08, 0.3)) * -600})`}><Money x={300 + i * 120} y={820 - (i % 2) * 40} s={1} n={6 - (i % 3)} /></g>)}
        <Txt x={540} y={1000} s={70} fill="#ffcc33" o={fade(t, ws(42) - 0.1, ws(42) + 0.1)}>آدم</Txt>
        {/* volunteers arriving */}
        {Array.from({ length: 18 }, (_, i) => i < nMen ? (
          <g key={i} transform={`translate(${120 + (i % 6) * 168} ${1180 + Math.floor(i / 6) * 150}) scale(${pop(t, ws(42) - 0.1 + i * 0.04, 0.25)})`}>
            <Crop x={-60} y={-80} w={120} h={160}><Fighter seed={i} rifle={false} blink={blinkAt(t, i)} /></Crop>
          </g>
        ) : null)}
        <Vignette o={0.5} />
      </Stage>
    );
  }
  const k = t - g;
  return (
    <Stage>
      <Sky top="#a8c2d4" bot="#f0dfc0" id="s6sky" h={1100} />
      <Mountains y={1000} color="#b4a07e" seed={7} dx={-k * 20} />
      <Mountains y={1120} color="#9a8462" seed={3} dx={-k * 40} />
      <rect x={0} y={1120} width={W} height={800} fill="#c8b48c" />
      {/* the volunteers' trucks driving right */}
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${-300 + i * 380 + k * 200} ${1230}) scale(0.7)`}>
          <path d="M -180 -10 V -120 H 60 V -10 Z" fill="#7a7a5a" stroke={INK} strokeWidth={6} />
          <path d="M 60 -10 V -100 L 140 -100 L 180 -50 V -10 Z" fill="#8a8a64" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <path d="M 80 -90 H 136 L 166 -54 H 80 Z" fill="#7aa3c4" stroke={INK} strokeWidth={4} />
          {[-120, 120].map((wx) => <g key={wx} transform={`translate(${wx} 0) rotate(${t * 700})`}><circle r={34} fill="#1b1b1f" stroke={INK} strokeWidth={5} /><path d="M -14 0 H 14 M 0 -14 V 14" stroke="#666" strokeWidth={4} /></g>)}
        </g>
      ))}
      <At x={180} y={1720} h={720}><Fighter seed={3} blink={blinkAt(t, 3)} /></At>
      <At x={900} y={1720} h={720}><Fighter seed={6} blink={blinkAt(t, 6)} /></At>
      <At x={540} y={1790} h={900}><BinLaden variant="young" rifle blink={blinkAt(t, 1)} /></At>
      <Badge x={540} y={400} k={pop(t, ws(49) - 0.1)} text="مجاهدین افغان" bg="#5d6440" s={60} />
      <Badge x={540} y={520} k={pop(t, g + 0.1)} text="افغانستان، دهه‌ی ۸۰" bg="#fff" fg={INK} s={44} />
      <Grade o={0.08} color="140,100,50" />
      <Vignette o={0.4} />
    </Stage>
  );
};

// S7 «وقتی شوروی عقب کشید، از همین داوطلب‌ها یه گروه ساخت به اسمِ القاعده.»
const S7: React.FC = () => {
  const t = useT();
  const a = cut(51), g = cut(55);
  if (t < g) {
    const k = t - a;
    return (
      <Stage>
        <Sky top="#8aa0b4" bot="#d8d0c0" id="s7sky" h={1100} />
        <Mountains y={1000} color="#a49276" seed={9} />
        <rect x={0} y={1000} width={W} height={300} fill="#6a8aa0" />
        {/* the bridge north, and the last tanks going home (they face and drive left) */}
        <rect x={-50} y={1080} width={W + 100} height={40} fill="#8a8a84" stroke={INK} strokeWidth={5} />
        {Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 130} y={1120} width={30} height={180} fill="#7a7a74" stroke={INK} strokeWidth={4} />)}
        {[0, 1, 2].map((i) => <T62 key={i} x={1250 + i * 430 - k * 190} y={1080} s={0.62} t={t} flip dust={false} />)}
        <rect x={0} y={1300} width={W} height={700} fill="#b8a07a" />
        <Badge x={540} y={420} k={pop(t, a + 0.1)} text="۱۹۸۹" bg="#fff" fg={INK} s={80} />
        <Badge x={540} y={560} k={pop(t, ws(53) - 0.1)} text="عقب‌نشینی شوروی" s={54} />
        <Vignette o={0.4} />
      </Stage>
    );
  }
  const stamp = ws(63);
  return (
    <Stage>
      <rect width={W} height={H} fill="#2a2018" />
      <Sky top="#3a2a1e" bot="#7a5a3a" id="s7b" h={1300} />
      <Mountains y={1150} color="#4a3a2a" seed={4} />
      <rect x={0} y={1150} width={W} height={800} fill="#5a4630" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i} transform={`translate(0 ${(1 - pop(t, g + i * 0.1, 0.3)) * 300})`}>
          <At x={110 + i * 172 + (i >= 3 ? 0 : 0)} y={1640 - (i % 2) * 30} h={560}><Fighter seed={i + 7} mask={i % 3 === 1} fist={t > stamp ? 1 : 0} blink={blinkAt(t, i)} /></At>
        </g>
      ))}
      <At x={540} y={1760} h={800}><BinLaden variant="young" rifle blink={blinkAt(t, 2)} /></At>
      {/* the name slams in */}
      <g transform={`translate(540 560) scale(${t > stamp ? 1 + 1.4 * (1 - lerp(t, stamp, stamp + 0.22, 0, 1)) : 0}) rotate(-3)`} opacity={t > stamp ? 1 : 0}>
        <rect x={-380} y={-130} width={760} height={230} rx={24} fill="#111" stroke="#c4161c" strokeWidth={12} />
        <Txt x={0} y={50} s={170} fill="#fff">القاعده</Txt>
      </g>
      <Txt x={540} y={850} s={48} fill="#ffcc33" o={fade(t, stamp + 0.3, stamp + 0.6)}>۱۹۸۸</Txt>
      <Flash t={t} at={stamp} d={0.3} />
      <g transform={`translate(0 ${shake(t, stamp, 0.5, 10)})`} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// S8 «و دشمنِ بعدیش رو آمریکا انتخاب کرد.» — the cave video, the target
const S8: React.FC = () => {
  const t = useT();
  const a = cut(64);
  const lock = ws(68);
  return (
    <Stage>
      <rect width={W} height={H} fill="#3a2e24" />
      {/* cave wall and the famous rock backdrop */}
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${(i * 211) % W - 100} ${(i * 337) % 1200 + 300} q 120 -60 240 0 q -60 80 -240 0 Z`} fill="#4a3c2e" />)}
      <path d="M 0 1300 Q 540 1240 1080 1300 V 1920 H 0 Z" fill="#2a2018" />
      {/* the camera filming him */}
      <g transform="translate(160 1360)">
        <path d="M -60 0 L 0 -40 L 60 0 M 0 -40 V 120 M 0 120 L -60 200 M 0 120 L 60 200" stroke="#1a1a1a" strokeWidth={8} fill="none" />
        <rect x={-50} y={-110} width={120} height={70} rx={8} fill="#1a1a1a" />
        <circle cx={84} cy={-76} r={22} fill="#2a2a2a" stroke="#555" strokeWidth={5} />
        <circle cx={-34} cy={-96} r={7} fill="#ff3b30" opacity={(Math.sin(t * 8) + 1) / 2} />
      </g>
      <At x={540} y={1760} h={1000}><BinLaden variant="leader" rifle mood="stern" talk={t < we(70) ? talkAt(t) * 0.25 : 0} wave={lerp(t, a + 0.3, a + 0.8, 0, 0.7)} blink={blinkAt(t, 4)} /></At>
      {/* REC overlay */}
      <g opacity={0.9}><circle cx={110} cy={320} r={14} fill="#ff3b30" opacity={(Math.sin(t * 6) + 1) / 2} /><Latin x={136} y={334} s={38} fill="#fff" anchor="start" mono>REC</Latin></g>
      {/* the target: America */}
      <g transform={`translate(800 560) scale(${pop(t, lock - 0.35, 0.4)}) rotate(4)`}>
        <rect x={-210} y={-130} width={420} height={260} fill="#000" opacity={0.3} transform="translate(8 10)" />
        <g transform="translate(-200 -106)"><Flag50 x={0} y={0} w={400} /></g>
        {t > lock && (
          <g transform={`scale(${lerp(t, lock, lock + 0.3, 2.2, 1)})`} opacity={fade(t, lock, lock + 0.15)}>
            <circle r={120} fill="none" stroke="#ff3b30" strokeWidth={10} />
            <circle r={60} fill="none" stroke="#ff3b30" strokeWidth={6} />
            <path d="M -170 0 H -70 M 70 0 H 170 M 0 -170 V -70 M 0 70 V 170" stroke="#ff3b30" strokeWidth={8} />
          </g>
        )}
      </g>
      <Badge x={800} y={810} k={pop(t, lock + 0.15)} text="آمریکا" s={58} />
      <Grade o={0.15} color="120,80,40" />
      <Vignette o={0.6} />
    </Stage>
  );
};

// S9 «یازدهِ سپتامبرِ دو هزار و یک، چهارتا هواپیما ربوده شد.» — the date, then the departure board
const S9: React.FC = () => {
  const t = useT();
  const a = cut(71), g = cut(77);
  if (t < g) {
    return (
      <Stage>
        <Sky top="#4a8fd8" bot="#b8dcf4" id="s9sky" />
        <g transform={`translate(540 880) scale(${pop(t, a, 0.4)})`}>
          <rect x={-330} y={-300} width={660} height={600} rx={30} fill="#f4f1ea" stroke={INK} strokeWidth={8} />
          <rect x={-330} y={-300} width={660} height={140} rx={30} fill="#1d1512" />
          <Txt x={0} y={-205} s={66} fill="#fff">سپتامبر</Txt>
          <Txt x={0} y={110} s={300} fill="#c4161c">{fa(11)}</Txt>
          <Txt x={0} y={240} s={84} o={fade(t, ws(73) - 0.1, ws(73) + 0.2)}>{fa(2001)}</Txt>
        </g>
        <Txt x={540} y={1360} s={52} fill="#fff" stroke={INK} sw={6} o={fade(t, a + 0.5, a + 0.8)}>سه‌شنبه، صبح، آسمانِ صاف</Txt>
        <Vignette o={0.3} />
      </Stage>
    );
  }
  const rows = [
    { f: "AA 11", from: "BOS", to: "LAX", time: "07:59", status: "DEPARTED" },
    { f: "UA 175", from: "BOS", to: "LAX", time: "08:14", status: "DEPARTED" },
    { f: "AA 77", from: "IAD", to: "LAX", time: "08:20", status: "DEPARTED" },
    { f: "UA 93", from: "EWR", to: "SFO", time: "08:42", status: "DEPARTED" },
  ].map((r, i) => ({ ...r, red: lin(t, ws(78) + i * 0.22, ws(78) + i * 0.22 + 0.18, 0, 1) }));
  return (
    <Stage>
      <rect width={W} height={H} fill="#0d0f14" />
      <Cam z={lerp(t, g, cut(81), 1.0, 1.06)} cy={860}>
        <FlightBoard x={540} y={640} rows={rows} t={t} />
        {/* four planes taking off, each drawn facing the way it climbs */}
        {[0, 1, 2, 3].map((i) => {
          const k = lin(t, g + i * 0.12, cut(81), 0, 1);
          return <Airliner key={i} x={-260 + k * 1500} y={1340 + i * 70 - k * 380} s={0.42} rot={-14} livery={i % 2 ? "ua" : "aa"} />;
        })}
      </Cam>
      <Badge x={540} y={330} k={pop(t, g)} text="۴ هواپیما" s={60} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// S10 «دوتاشون خوردن به برج‌های دوقلوی نیویورک.» — 8:46 North Tower, 9:03 South Tower
const S10: React.FC = () => {
  const t = useT();
  const a = cut(81);
  const hit1 = ws(82) + 0.15;
  const hit2 = ws(85) + 0.1;
  const NX = 470, SX = 640, BASE = 1360, TH = 980, TW = 140;
  const n1 = [NX, BASE - TH + TH * 0.12];
  const s1 = [SX, BASE - TH * 0.92 + TH * 0.2];
  const p1 = lin(t, a - 0.1, hit1, 0, 1);
  const p2 = lin(t, hit1 + 0.1, hit2, 0, 1);
  const sh = shake(t, hit1, 0.5, 10) + shake(t, hit2, 0.5, 12);
  return (
    <Stage>
      <Sky top="#3d86d8" bot="#bfe1f6" id="s10sky" />
      <g transform={`translate(${sh} ${sh * 0.4})`}>
        <Skyline y={BASE} color="#8e9db0" />
        {/* South Tower (2 WTC) is behind, slightly lower roof; North Tower (1 WTC) carries the antenna */}
        <Tower x={SX} y={BASE} w={TW} h={TH * 0.98} hit={t > hit2 ? lin(t, hit2, hit2 + 1.6, 0, 1) : 0} hitY={0.2} t={t} side="right" />
        <Tower x={NX} y={BASE} w={TW} h={TH} antenna hit={t > hit1 ? lin(t, hit1, hit1 + 1.6, 0, 1) : 0} hitY={0.12} t={t} />
        <rect x={0} y={BASE} width={W} height={H - BASE} fill="#2a5a7a" />
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${((i * 150 + t * 40) % 1260) - 100} ${BASE + 40 + (i % 4) * 50} q 25 -10 50 0`} stroke="#8ab8d4" strokeWidth={4} fill="none" />)}
        {/* AA 11 comes in level from the left */}
        {t < hit1 && <Airliner x={-260 + (n1[0] + 40 + 260) * p1} y={n1[1] + 40 * (1 - p1)} s={0.36} rot={-3} livery="aa" />}
        {/* UA 175 comes in from the left, banking and descending */}
        {t > hit1 + 0.1 && t < hit2 && <Airliner x={-260 + (s1[0] + 260) * p2} y={s1[1] - 160 * (1 - p2)} s={0.36} rot={10} livery="ua" />}
        <Fireball x={n1[0] + 50} y={n1[1]} k={lin(t, hit1, hit1 + 1.0, 0, 1)} s={0.7} />
        <Fireball x={s1[0] + 80} y={s1[1]} k={lin(t, hit2, hit2 + 1.1, 0, 1)} s={0.9} />
      </g>
      <g transform={`translate(860 400) scale(${pop(t, a + 0.05)})`}>
        <rect x={-150} y={-60} width={300} height={110} rx={18} fill="#111" stroke="#c4161c" strokeWidth={6} />
        <Latin x={0} y={26} s={70} fill="#fff" mono>{t < hit1 + 0.2 ? "08:46" : "09:03"}</Latin>
      </g>
      <Flash t={t} at={hit1} d={0.12} />
      <Flash t={t} at={hit2} d={0.12} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// S11 «نزدیکِ سه هزار نفر کشته شدن، و بن لادن تبدیل شد به تحت‌تعقیب‌ترین مردِ دنیا.»
const S11: React.FC = () => {
  const t = useT();
  const a = cut(87), g = cut(93);
  if (t < g) {
    const n = Math.round(lin(t, a + 0.1, we(92), 0, 2977));
    return (
      <Stage>
        <Sky top="#05070e" bot="#1a2236" id="s11sky" />
        <Stars n={50} o={0.5} />
        {/* the two beams of light where the towers stood */}
        {[470, 640].map((x, i) => (
          <g key={i} opacity={fade(t, a, a + 0.5)}>
            <path d={`M ${x - 50} 1360 L ${x - 120} -100 L ${x + 120} -100 L ${x + 50} 1360 Z`} fill="#bcd8ff" opacity={0.18} />
            <path d={`M ${x - 26} 1360 L ${x - 60} -100 L ${x + 60} -100 L ${x + 26} 1360 Z`} fill="#e6f0ff" opacity={0.3} />
          </g>
        ))}
        <Skyline y={1360} color="#141a28" />
        <rect x={0} y={1360} width={W} height={600} fill="#0a0e18" />
        <g transform={`translate(540 760) scale(${pop(t, a + 0.1)})`}>
          <Txt x={0} y={0} s={190} fill="#fff" stroke="#000" sw={10}>{fa(n)}</Txt>
          <Txt x={0} y={110} s={70} fill="#d8e4f4">نفر</Txt>
        </g>
        <Vignette o={0.5} />
      </Stage>
    );
  }
  const num1 = ws(99);
  return (
    <Stage>
      <rect width={W} height={H} fill="#1e1612" />
      {/* the same poster everywhere in the world */}
      {Array.from({ length: 12 }, (_, i) => {
        const x = 120 + (i % 4) * 280, y = 300 + Math.floor(i / 4) * 560;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${((i * 37) % 14) - 7}) scale(${pop(t, g + i * 0.06, 0.25) * 0.36})`} opacity={0.55}>
            <Poster x={0} y={0} s={1}>
              <rect x={-210} y={-270} width={420} height={460} fill="#c9d2d8" />
              <Crop x={-210} y={-270} w={420} h={460}><BinLaden variant="leader" /></Crop>
            </Poster>
          </g>
        );
      })}
      <g transform={`translate(540 900) scale(${lerp(t, g, g + 0.4, 1.5, 0.9)}) rotate(-2)`}>
        <Poster x={0} y={0} s={1} reward={1 + 0.15 * Math.max(0, Math.sin(Math.min(Math.PI, (t - num1) * 5)))}>
          <rect x={-210} y={-270} width={420} height={460} fill="#c9d2d8" />
          <Crop x={-210} y={-270} w={420} h={460}><BinLaden variant="leader" mood="stern" blink={blinkAt(t, 2)} /></Crop>
          <rect x={-210} y={-270} width={420} height={460} fill="none" stroke={INK} strokeWidth={6} />
        </Poster>
      </g>
      <Badge x={800} y={1400} k={pop(t, num1)} text="شماره‌ی ۱" s={70} rot={-8} />
      <Flash t={t} at={g} d={0.25} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// S12 «سال‌ها هیچ‌کس نمی‌دونست کجاست.» — map of Afghanistan/Pakistan, question marks, years running
const S12: React.FC = () => {
  const t = useT();
  const a = cut(102), b = cut(106);
  const yr = Math.round(lin(t, a + 0.1, b - 0.1, 2002, 2010));
  const qs: [number, number][] = [[66, 33], [70.5, 34.8], [69, 31], [72.5, 35.5], [64, 31.5], [71.5, 30], [67.5, 28]];
  const dk = lin(t, a, b, 0, 1);
  return (
    <Stage>
      <Cam z={1.15} cy={700}>
        <RegionMap hiAfg={0.3} hiPak={0.3} />
        {qs.map(([lo, la], i) => {
          const [x, y] = geo6(lo, la);
          return <g key={i} transform={`translate(${x} ${y}) scale(${pop(t, a + 0.15 + i * 0.18, 0.3)})`}><circle r={44} fill="#c4161c" stroke={INK} strokeWidth={5} /><Txt x={0} y={24} s={70} fill="#fff">؟</Txt></g>;
        })}
        {/* a drone sweeping across (facing the way it flies) */}
        <Drone x={-100 + dk * 1300} y={760 - dk * 200} s={0.7} rot={72} />
      </Cam>
      <g transform="translate(540 1330)">
        <rect x={-220} y={-110} width={440} height={170} rx={30} fill="#111" stroke="#ffcc33" strokeWidth={7} />
        <Txt x={0} y={30} s={130} fill="#ffcc33">{fa(yr)}</Txt>
      </g>
      <Vignette o={0.45} />
    </Stage>
  );
};

// S13 «تا اینکه سیا ردِ یه پیک رو گرفت؛» — the CIA room
const S13: React.FC = () => {
  const t = useT();
  const a = cut(106);
  const hit = ws(111);
  return (
    <Stage>
      <rect width={W} height={H} fill="#0a1424" />
      {/* wall of screens */}
      {Array.from({ length: 6 }, (_, i) => {
        const x = 70 + (i % 3) * 320, y = 260 + Math.floor(i / 3) * 230;
        return (
          <g key={i}>
            <rect x={x} y={y} width={300} height={200} rx={8} fill="#0e2a44" stroke="#2a5a8a" strokeWidth={5} />
            {i === 1 ? <Latin x={x + 150} y={y + 115} s={44} fill="#5dd0ff">CIA</Latin> : <path d={`M ${x + 20} ${y + 100} ${Array.from({ length: 13 }, (_, k) => `L ${x + 20 + k * 20} ${y + 100 + Math.sin(t * 9 + k + i) * 40 * Math.sin(k * 0.7 + i)}`).join(" ")}`} stroke="#5dff7a" strokeWidth={4} fill="none" />}
          </g>
        );
      })}
      {/* the courier's file on the big screen */}
      <rect x={140} y={760} width={800} height={600} rx={14} fill="#0e2034" stroke="#5dd0ff" strokeWidth={6} />
      <Framed x={380} y={1040} w={250} k={pop(t, a + 0.2)} bg="#a8b4bc" frame="#e8e4da"><Courier blink={blinkAt(t, 2)} /></Framed>
      <g opacity={fade(t, a + 0.4, a + 0.7)}>
        <Latin x={560} y={880} s={40} fill="#5dd0ff" anchor="start" mono>TARGET:</Latin>
        <Latin x={560} y={940} s={40} fill="#fff" anchor="start" mono>COURIER</Latin>
        <Latin x={560} y={1030} s={30} fill="#9ab8d0" anchor="start" mono>PHONE: TRACED</Latin>
        <Latin x={560} y={1080} s={30} fill="#9ab8d0" anchor="start" mono>CAR: WHITE SUV</Latin>
        <Latin x={560} y={1130} s={30} fill="#9ab8d0" anchor="start" mono>STATUS: FOLLOW</Latin>
      </g>
      {t > hit && <circle cx={380} cy={1040} r={lerp(t, hit, hit + 0.25, 320, 200)} fill="none" stroke="#ff3b30" strokeWidth={10} />}
      <Badge x={380} y={1340} k={pop(t, hit)} text="پیک" s={60} />
      {/* analysts in the dark, seen from behind */}
      {[200, 540, 880].map((x, i) => <path key={i} d={`M ${x - 110} 1920 C ${x - 110} 1700 ${x - 70} 1620 ${x} 1620 C ${x + 70} 1620 ${x + 110} 1700 ${x + 110} 1920 Z M ${x} 1600 m -55 0 a 55 62 0 1 0 110 0 a 55 62 0 1 0 -110 0`} fill="#050a12" />)}
      <Vignette o={0.55} />
    </Stage>
  );
};

// S14 «مردی که پیغام‌های بن لادن رو جابه‌جا می‌کرد.» — the courier's white jeep on the road, messages in and out
const S14: React.FC = () => {
  const t = useT();
  const a = cut(114), b = cut(122);
  const k = t - a;
  return (
    <Stage>
      <Sky top="#e48a5a" bot="#f6d6a0" id="s14sky" h={1100} />
      <Mountains y={1000} color="#7a8a6a" seed={11} amp={0.8} dx={-k * 30} />
      <rect x={0} y={1000} width={W} height={900} fill="#9aa47a" />
      <rect x={0} y={1180} width={W} height={160} fill="#4a4a4e" />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={((i * 180 - k * 420) % 1440 + 1440) % 1440 - 180} y={1254} width={90} height={12} fill="#f4f1ea" />)}
      <Jeep x={540 + Math.sin(k * 2) * 10} y={1300} s={1.15} t={t} />
      {/* bin Laden (home) on the left, the outside world on the right; the messages run through the courier */}
      <Framed x={190} y={560} w={200} k={pop(t, a + 0.1)} label="بن لادن" bg="#9a8a7a"><BinLaden variant="home" blink={blinkAt(t, 3)} /></Framed>
      <Framed x={890} y={560} w={200} k={pop(t, a + 0.3)} label="القاعده" bg="#8a7a6a"><Fighter seed={2} mask /></Framed>
      <path d="M 320 600 Q 540 400 760 600" stroke="#fff" strokeWidth={6} strokeDasharray="18 14" fill="none" strokeDashoffset={-t * 80} opacity={fade(t, a + 0.4, a + 0.7)} />
      {[0, 1, 2].map((i) => {
        const p = ((t - a - 0.5 + i * 0.6) % 1.8) / 1.8;
        if (t < a + 0.5 || p < 0) return null;
        const x = 320 + 440 * p, y = 600 - 4 * 200 * p * (1 - p) * 1;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${-10 + p * 20})`}>
            <rect x={-40} y={-26} width={80} height={52} rx={4} fill="#f4f1ea" stroke={INK} strokeWidth={4} />
            <path d="M -40 -26 L 0 6 L 40 -26" stroke={INK} strokeWidth={4} fill="none" />
          </g>
        );
      })}
      <Badge x={540} y={880} k={pop(t, ws(120) - 0.1)} text="پیغام‌رسان" bg="#fff" fg={INK} s={52} />
      <Grade o={0.1} color="140,80,40" />
      <Vignette o={0.4} />
      {b > 0 && null}
    </Stage>
  );
};

// S15 «ردش رسید به آبیت‌آبادِ پاکستان؛» — zoom to Abbottabad
const S15: React.FC = () => {
  const t = useT();
  const a = cut(122), b = cut(127);
  const [ax, ay] = geo6(73.24, 34.17);
  const [ix, iy] = geo6(73.05, 33.69);
  const z = lerp(t, a, b, 1.1, 2.3);
  return (
    <Stage>
      <Cam z={z} cx={ax} cy={ay} dx={540 - ax} dy={760 - ay}>
        <RegionMap hiPak={fade(t, ws(126) - 0.2, ws(126))} />
        <circle cx={ix} cy={iy} r={9} fill={INK} />
        <text x={ix + 14} y={iy + 26} fontFamily={FONT_NUM} fontSize={22} fill={INK}>اسلام‌آباد</text>
        {t > ws(125) && <circle cx={ax} cy={ay} r={lin(t, ws(125), ws(125) + 0.6, 10, 80)} fill="none" stroke="#e2372b" strokeWidth={4} opacity={1 - lin(t, ws(125), ws(125) + 0.6, 0, 1)} />}
        <Pin6 x={ax} y={ay} k={pop(t, ws(125) - 0.1)} s={0.45} label="ابیت‌آباد" dy={-120} />
      </Cam>
      <Vignette o={0.4} />
    </Stage>
  );
};

// S16 «نزدیکِ دانشکده‌ی افسریِ ارتش.» — satellite view: the compound and the Kakul military academy
const S16: React.FC = () => {
  const t = useT();
  const a = cut(127), b = cut(131);
  return (
    <Stage>
      <rect width={W} height={H} fill="#7d8a5e" />
      <Cam z={lerp(t, a, b, 1.15, 1.0)} cy={900}>
        {/* fields and roads */}
        {Array.from({ length: 8 }, (_, i) => <rect key={i} x={(i % 4) * 280 - 20} y={300 + Math.floor(i / 4) * 900} width={260} height={420} fill={i % 3 ? "#8a9a68" : "#9aa874"} stroke="#6a7a4c" strokeWidth={4} />)}
        <path d="M -50 1180 C 300 1150 700 1240 1130 1180" stroke="#cfc6b0" strokeWidth={36} fill="none" />
        <path d="M 520 -50 C 500 600 560 1200 520 1970" stroke="#cfc6b0" strokeWidth={28} fill="none" />
        {/* the academy: parade ground and barracks */}
        <g transform="translate(250 660)">
          <rect x={-200} y={-200} width={400} height={400} fill="#b8b49a" stroke="#f2ead6" strokeWidth={8} />
          <rect x={-120} y={-80} width={240} height={160} fill="#c8b48a" stroke={INK} strokeWidth={4} />
          {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-180 + (i % 3) * 130} y={i < 3 ? -180 : 110} width={100} height={60} fill="#9a4a3a" stroke={INK} strokeWidth={3} />)}
        </g>
        <g transform={`scale(${0.7}) translate(${830 / 0.7} ${1500 / 0.7})`}><HideoutTop x={0} y={0} s={0.7} /></g>
        <path d="M 330 820 L 800 1430" stroke="#ffcc33" strokeWidth={8} strokeDasharray="22 14" opacity={fade(t, ws(129) - 0.2, ws(129))} />
        <g opacity={fade(t, ws(129), ws(129) + 0.2)}>
          <rect x={430} y={1060} width={280} height={80} rx={16} fill="#111" stroke="#ffcc33" strokeWidth={5} />
          <Txt x={570} y={1114} s={44} fill="#ffcc33">۱٫۳ کیلومتر</Txt>
        </g>
      </Cam>
      <g transform={`translate(270 330) scale(${pop(t, ws(128) - 0.1)})`}>
        <rect x={-230} y={-60} width={460} height={100} rx={18} fill="#1f4a2a" stroke={INK} strokeWidth={5} />
        <Txt x={0} y={8} s={42} fill="#fff">دانشکده‌ی افسریِ کاکول</Txt>
      </g>
      {/* satellite HUD */}
      <g opacity={0.8}>
        <path d="M 60 240 h 80 M 60 240 v 80 M 1020 240 h -80 M 1020 240 v 80 M 60 1700 h 80 M 60 1700 v -80 M 1020 1700 h -80 M 1020 1700 v -80" stroke="#fff" strokeWidth={6} />
        <Latin x={80} y={1660} s={26} fill="#fff" anchor="start" mono>34°10′N 73°14′E</Latin>
      </g>
      <Vignette o={0.4} />
    </Stage>
  );
};

// S17 «یه خونه‌ی بزرگ با دیوارهای پنج‌متری.» — the house and its walls, with the measurement
const S17: React.FC = () => {
  const t = useT();
  const a = cut(131), b = cut(137);
  const m = ws(136) - 0.15;
  return (
    <Stage>
      <Sky top="#8ab4d8" bot="#e2ecf2" id="s17sky" h={1200} />
      <Mountains y={1000} color="#7a9a6a" seed={13} amp={0.9} />
      <rect x={0} y={1000} width={W} height={900} fill="#a8a07a" />
      <Cam z={lerp(t, a, b, 1.25, 1.05)} cy={1100}>
        <Hideout x={540} y={1420} s={0.95} />
        {/* measurement */}
        <g opacity={fade(t, m, m + 0.2)}>
          <path d={`M 1020 1420 V ${lerp(t, m, m + 0.4, 1420, 1420 - 230 * 0.95)}`} stroke="#c4161c" strokeWidth={8} />
          <path d="M 990 1420 h 60 M 990 1201 h 60" stroke="#c4161c" strokeWidth={8} />
        </g>
      </Cam>
      <Badge x={860} y={880} k={pop(t, m + 0.2)} text="۵ متر" s={66} />
      <Badge x={540} y={400} k={pop(t, ws(132) - 0.1)} text="۳ طبقه" bg="#fff" fg={INK} s={54} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// S18 «نه تلفن، نه اینترنت.»
const S18: React.FC = () => {
  const t = useT();
  return (
    <Stage>
      <Sky top="#2a3448" bot="#5a6478" id="s18sky" h={1300} />
      <rect x={0} y={1200} width={W} height={720} fill="#4a4a3e" />
      <g opacity={0.6}><Hideout x={540} y={1500} s={0.9} night /></g>
      <rect width={W} height={H} fill="#000" opacity={0.35} />
      <g transform={`translate(300 720) scale(${pop(t, ws(137) - 0.1)})`}>
        <circle r={190} fill="#f4f1ea" stroke={INK} strokeWidth={8} />
        <PhoneIcon x={0} y={0} s={1.6} />
      </g>
      <Ban x={300} y={720} r={190} k={pop(t, ws(138), 0.25)} />
      <g transform={`translate(780 720) scale(${pop(t, ws(139) - 0.1)})`}>
        <circle r={190} fill="#f4f1ea" stroke={INK} strokeWidth={8} />
        <WifiIcon x={0} y={-20} s={1.5} />
      </g>
      <Ban x={780} y={720} r={190} k={pop(t, ws(140), 0.25)} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// S19 «هر روز یه مردِ قدبلند توی حیاط قدم می‌زد؛» — the «pacer», from the satellite
const S19: React.FC = () => {
  const t = useT();
  const a = cut(141);
  // he walks back and forth along the garden path under the tarp
  const cyc = ((t - a) % 3.0) / 3.0;
  const p = cyc < 0.5 ? cyc * 2 : (1 - cyc) * 2;
  const pe = 0.5 - 0.5 * Math.cos(p * Math.PI);
  const mx = 300 + pe * 480;
  const bob = Math.abs(Math.sin(t * 6.5)) * 14;
  const fwd = cyc < 0.5;
  const sx = 160 + pe * 120, sy = 170;
  return (
    <Stage>
      <Sky top="#e8875a" bot="#f7d2a0" id="s19sky" h={900} />
      <circle cx={820} cy={640} r={90} fill="#fff0c8" opacity={0.85} />
      {/* the house at the back, the high walls on both sides */}
      <rect x={180} y={420} width={720} height={720} fill="#d8c8a2" stroke={INK} strokeWidth={6} />
      {[[260, 520], [600, 520], [260, 760], [600, 760]].map(([x, y], i) => <rect key={i} x={x} y={y} width={90} height={80} fill="#4a4436" stroke={INK} strokeWidth={5} />)}
      <path d="M -40 300 L 200 380 L 200 1260 L -40 1320 Z M 1120 300 L 880 380 L 880 1260 L 1120 1320 Z" fill="#cbb98e" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-40 + i * 40} ${300 + i * 13} V ${1320 - i * 10} M ${1120 - i * 40} ${300 + i * 13} V ${1320 - i * 10}`} stroke="#b4a274" strokeWidth={3} />)}
      {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={-20 + i * 30} cy={300 + i * 10} r={10} fill="none" stroke="#6a6a62" strokeWidth={3} />)}
      {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={1100 - i * 30} cy={300 + i * 10} r={10} fill="none" stroke="#6a6a62" strokeWidth={3} />)}
      {/* ground, vegetable rows, a tree, the path */}
      <path d="M 200 1140 H 880 L 1120 1320 V 1920 H -40 V 1320 Z" fill="#8a7a54" />
      {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${230 + i * 70} 1180 L ${60 + i * 60} 1900`} stroke="#5a7a34" strokeWidth={26} strokeLinecap="round" strokeDasharray="30 18" />)}
      <path d="M 560 1140 L 1000 1900 H 1100 L 680 1140 Z" fill="#b4a27a" opacity={0.6} />
      <g transform="translate(940 1250)"><path d="M -12 0 Q -18 -150 0 -260 Q 12 -150 12 0 Z" fill="#6a4a2a" stroke={INK} strokeWidth={4} /><circle cx={0} cy={-300} r={110} fill="#4e6a32" stroke={INK} strokeWidth={4} /><circle cx={-60} cy={-250} r={70} fill="#5a7a3a" /></g>
      {/* his long shadow */}
      <ellipse cx={mx + 60} cy={1710} rx={170} ry={22} fill="#000" opacity={0.25} />
      <At x={mx} y={1710 - bob} h={860} rot={Math.sin(t * 6.5) * 2}><BinLaden variant="home" blink={blinkAt(t, 3)} look={fwd ? 0.8 : -0.8} /></At>
      {/* the tarp stretched over the path: its shadow always hides his face */}
      <path d="M 120 760 L 960 720 L 1000 820 L 100 860 Z" fill="#3a5a7a" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M 120 760 L 100 860 M 960 720 L 1000 820" stroke={INK} strokeWidth={4} />
      <rect x={-50} y={850} width={W + 100} height={470} fill="#0a0a10" opacity={0.8} />
      <rect x={-50} y={1318} width={W + 100} height={70} fill="#0a0a10" opacity={0.35} />
      {/* the satellite inset, tracking him from above */}
      <g transform="translate(760 270)">
        <rect x={-10} y={-10} width={300} height={300} fill="#111" />
        <svg x={0} y={0} width={280} height={280} viewBox="0 0 280 280">
          <rect width={280} height={280} fill="#9aa47a" />
          <g transform="translate(140 140) scale(0.45)"><HideoutTop x={0} y={0} s={1} /></g>
          <TopMan x={sx} y={sy} s={0.45} rot={fwd ? 0 : 180} cap="#18181c" t={t} />
          <rect x={sx - 28} y={sy - 28} width={56} height={56} fill="none" stroke="#ffcc33" strokeWidth={3} />
          {Array.from({ length: 8 }, (_, i) => <rect key={i} x={0} y={i * 35 + ((t * 40) % 35)} width={280} height={2} fill="#fff" opacity={0.15} />)}
        </svg>
        <rect x={0} y={0} width={280} height={280} fill="none" stroke="#5dff7a" strokeWidth={4} />
        <circle cx={18} cy={20} r={7} fill="#ff3b30" opacity={(Math.sin(t * 8) + 1) / 2} />
        <Latin x={32} y={28} s={20} fill="#fff" anchor="start" mono>SAT LIVE</Latin>
        <Latin x={140} y={268} s={20} fill="#ffcc33" mono>THE PACER</Latin>
      </g>
      <Badge x={300} y={420} k={pop(t, ws(142) - 0.1)} text="هر روز" bg="#fff" fg={INK} s={50} />
      <Badge x={360} y={600} k={pop(t, ws(145) - 0.1)} text="قد: حدودِ ۱۹۳ سانت" bg="#ffcc33" fg={INK} s={48} />
      <Grade o={0.08} color="140,80,40" />
      <Vignette o={0.45} />
    </Stage>
  );
};

// S20 «ولی هیچ‌وقت صورتش دیده نمی‌شد.» — the face that never shows
const S20: React.FC = () => {
  const t = useT();
  const a = cut(150);
  return (
    <Stage>
      <rect width={W} height={H} fill="#0a0e0a" />
      <g transform={`translate(540 880) scale(${lerp(t, a, a + 2, 1.0, 1.12)})`}>
        <rect x={-300} y={-380} width={600} height={760} fill="#1a2418" stroke="#5dff7a" strokeWidth={6} />
        {/* the man from above: only the cap and the shoulders */}
        <ellipse cx={0} cy={60} rx={230} ry={130} fill="#3a4a32" />
        <circle cx={0} cy={20} r={120} fill="#121614" stroke="#5dff7a" strokeWidth={3} />
        {Array.from({ length: 16 }, (_, i) => <rect key={i} x={-300} y={-380 + i * 48 + ((t * 120) % 48)} width={600} height={6} fill="#5dff7a" opacity={0.08} />)}
        <Txt x={0} y={70} s={200} fill="#ffcc33" o={fade(t, ws(152) - 0.1, ws(152) + 0.1)}>؟</Txt>
      </g>
      <g opacity={fade(t, ws(153), ws(153) + 0.2)}>
        <rect x={140} y={1330} width={800} height={100} rx={16} fill="#3a0a0a" stroke="#ff3b30" strokeWidth={6} />
        <Latin x={540} y={1398} s={48} fill="#ff3b30" mono>FACE: NOT SEEN</Latin>
      </g>
      <Vignette o={0.55} />
    </Stage>
  );
};

// S21 «دوم مه دو هزار و یازده، نیمه‌شب، دو تا هلیکوپتر با نیروهای ویژه‌ی آمریکا رسیدن.»
const S21: React.FC = () => {
  const t = useT();
  const a = cut(155), g1 = cut(161), g2 = cut(165);
  if (t < g1) {
    return (
      <Stage>
        <Sky top="#03060e" bot="#141c30" id="s21a" />
        <Stars n={80} o={0.8} />
        <circle cx={820} cy={420} r={70} fill="#f4f1e0" opacity={0.9} />
        <g transform={`translate(540 900) scale(${pop(t, a, 0.4)})`}>
          <rect x={-300} y={-270} width={600} height={540} rx={30} fill="#f4f1ea" stroke={INK} strokeWidth={8} />
          <rect x={-300} y={-270} width={600} height={130} rx={30} fill="#1d1512" />
          <Txt x={0} y={-180} s={66} fill="#fff">مه</Txt>
          <Txt x={0} y={100} s={260} fill="#c4161c">{fa(2)}</Txt>
          <Txt x={0} y={220} s={80} o={fade(t, ws(157) - 0.1, ws(157) + 0.2)}>{fa(2011)}</Txt>
        </g>
        <Vignette o={0.5} />
      </Stage>
    );
  }
  if (t < g2) {
    const k = t - g1;
    return (
      <Stage>
        <rect width={W} height={H} fill="#06140a" />
        <Sky top="#0a2410" bot="#1e4a26" id="s21b" h={1200} />
        <Stars n={40} o={0.4} />
        <Mountains y={1150} color="#143a1c" seed={1} dx={-k * 220} />
        <Mountains y={1350} color="#0e2a14" seed={6} dx={-k * 420} amp={0.8} />
        <rect x={0} y={1350} width={W} height={600} fill="#0e2a14" />
        <StealthHawk x={380 + k * 60} y={760 + Math.sin(t * 2) * 10} s={1.0} t={t} rot={4} nvg />
        <StealthHawk x={760 + k * 60} y={1000 + Math.sin(t * 2 + 1) * 10} s={0.8} t={t + 0.3} rot={4} nvg />
        <Badge x={540} y={420} k={pop(t, g1)} text="نیمه‌شب" bg="#0e2a14" fg="#9aff9a" s={60} />
        <Txt x={540} y={540} s={40} fill="#9aff9a" o={fade(t, g1 + 0.3, g1 + 0.6)}>از جلال‌آبادِ افغانستان</Txt>
        <AbsoluteFillCircle />
      </Stage>
    );
  }
  const k = t - g2;
  return (
    <Stage>
      {/* inside the helicopter: SEALs, the door open on the night */}
      <rect width={W} height={H} fill="#0a1a0e" />
      <rect x={560} y={400} width={480} height={900} fill="#123a1a" />
      <Mountains y={1000} color="#0e2a14" seed={8} dx={-k * 500} amp={0.6} />
      {t > ws(168) && <g transform={`translate(${1000 - k * 80} 1150) scale(0.3)`}><HideoutTop x={0} y={0} s={1} night /></g>}
      <path d="M 0 0 H 560 V 1920 H 0 Z M 1040 0 H 1080 V 1920 H 1040 Z M 560 0 H 1040 V 400 H 560 Z M 560 1300 H 1040 V 1920 H 560 Z" fill="#0c140e" />
      <At x={170} y={1740} h={900}><Delta id="sa" nvgDown mood="stern" blink={blinkAt(t, 1)} /></At>
      <At x={430} y={1800} h={980}><Delta id="sb" nvgDown skin="tan" beard mood="stern" blink={blinkAt(t, 4)} /></At>
      <At x={800} y={1880} h={1000}><Delta id="sc" nvgDown mood="stern" blink={blinkAt(t, 7)} /></At>
      <rect width={W} height={H} fill="#2aff5a" opacity={0.08} />
      <Badge x={540} y={330} k={pop(t, ws(166) - 0.1)} text="نیروهای ویژه‌ی نیروی دریایی" bg="#0e2a14" fg="#9aff9a" s={44} />
      <Vignette o={0.6} />
    </Stage>
  );
};
const AbsoluteFillCircle: React.FC = () => <circle cx={540} cy={960} r={900} fill="none" stroke="#000" strokeWidth={500} opacity={0.6} />;

// S22 «یکی از هلیکوپترها، همون اول، توی حیاط سقوط کرد.»
const S22: React.FC = () => {
  const t = useT();
  const a = cut(170);
  const fall = ws(177) - 0.2;
  const k = lin(t, fall, fall + 0.5, 0, 1);
  const hx = lin(t, a, fall, -200, 330);
  const hy = lin(t, a, fall, 600, 760) + k * k * 380;
  const rot = k * -16;
  const down = t > fall + 0.5;
  return (
    <Stage>
      <Sky top="#050a14" bot="#1a2436" id="s22sky" h={1400} />
      <Stars n={50} o={0.6} />
      <rect x={0} y={1300} width={W} height={700} fill="#2a2e24" />
      <Hideout x={700} y={1400} s={0.82} night />
      <g transform={`translate(${shake(t, fall + 0.5, 0.6, 16)} 0)`}>
        <StealthHawk x={hx} y={down ? 1140 + 0 : hy} s={0.8} t={down ? 0 : t} rot={down ? -16 : rot} broken={down ? 1 : 0} />
      </g>
      {/* dust cloud on impact */}
      {t > fall + 0.45 && Array.from({ length: 10 }, (_, i) => {
        const p = lin(t, fall + 0.45, fall + 2.2, 0, 1);
        return <circle key={i} cx={330 + Math.cos(i * 0.9) * 200 * p} cy={1250 - Math.abs(Math.sin(i)) * 120 * p} r={40 + p * 90} fill="#7a7466" opacity={0.6 * (1 - p)} />;
      })}
      <Badge x={540} y={420} k={pop(t, ws(177) - 0.1)} text="سقوط!" s={74} />
      <Flash t={t} at={fall + 0.5} d={0.15} color="#ffe" />
      <Vignette o={0.55} />
    </Stage>
  );
};

const Tracer: React.FC<{ t: number; x0: number; y0: number; x1: number; y1: number; ph: number; color?: string; rate?: number }> = ({ t, x0, y0, x1, y1, ph, color = "#ffd04a", rate = 3.2 }) => {
  const p = ((t * rate + ph) % 1 + 1) % 1;
  const q = Math.max(0, p - 0.12);
  return <path d={`M ${x0 + (x1 - x0) * q} ${y0 + (y1 - y0) * q} L ${x0 + (x1 - x0) * p} ${y0 + (y1 - y0) * p}`} stroke={color} strokeWidth={6} strokeLinecap="round" opacity={0.95} />;
};
const Muzzle: React.FC<{ x: number; y: number; t: number; ph: number; dir: 1 | -1; s?: number }> = ({ x, y, t, ph, dir, s = 1 }) => {
  const on = Math.sin(t * 38 + ph) > 0.2;
  return on ? (
    <g transform={`translate(${x} ${y}) scale(${dir * s} ${s})`}>
      <path d="M 0 0 L 60 -18 L 40 0 L 60 18 Z" fill="#ffe08a" />
      <circle r={16} fill="#fff6c0" />
      <circle r={40} fill="#ffcc33" opacity={0.25} />
    </g>
  ) : null;
};
// S23 «ولی عملیات ادامه پیدا کرد.» — firefight in the courtyard: the courier fires from the guest house, the SEALs fire back
const S23: React.FC = () => {
  const t = useT();
  const a = cut(179);
  const bang = ws(182);
  return (
    <Stage>
      <Sky top="#050a14" bot="#1a2436" id="s23sky" h={1400} />
      <Stars n={40} o={0.5} />
      <rect x={0} y={1150} width={W} height={770} fill="#22261e" />
      {/* the guest house on the right, its door open, a gunman inside */}
      <rect x={640} y={640} width={460} height={540} fill="#4e5248" stroke={INK} strokeWidth={6} />
      <rect x={630} y={620} width={480} height={30} fill="#3e4238" stroke={INK} strokeWidth={5} />
      <rect x={700} y={820} width={190} height={360} fill="#0c0e0a" stroke={INK} strokeWidth={6} />
      <rect x={950} y={760} width={110} height={100} fill="#ffcf7a" opacity={0.25 + 0.1 * Math.sin(t * 30)} stroke={INK} strokeWidth={5} />
      <g opacity={t < bang ? 1 : lin(t, bang, bang + 0.3, 1, 0.3)}>
        <At x={795} y={1180} h={360}><Courier blink={blinkAt(t, 1)} /></At>
        <g transform="translate(740 1010) rotate(180) scale(0.55)"><path d="M -150 -14 L 190 -24 L 190 -10 L -146 10 Z" fill="#2e2e30" stroke={INK} strokeWidth={6} /></g>
        <Muzzle x={642} y={1010} t={t} ph={0} dir={-1} />
        {[0, 0.35, 0.7].map((ph) => <Tracer key={ph} t={t} x0={640} y0={1010} x1={-60} y1={1160 + ph * 80} ph={ph} />)}
      </g>
      {/* the SEALs behind the wrecked helicopter and the wall, firing back with lasers */}
      <StealthHawk x={180} y={1080} s={0.55} t={0} rot={-16} broken={1} />
      <At x={170} y={1720} h={760}><Delta id="ta" nvgDown laser mood="stern" /></At>
      <At x={440} y={1780} h={840}><Delta id="tb" nvgDown laser skin="tan" mood="stern" /></At>
      {[[250, 1290, 0.1], [520, 1340, 0.55]].map(([x, y, ph], i) => (
        <g key={i}>
          <path d={`M ${x} ${y} L 800 1000`} stroke="#5dff7a" strokeWidth={3} opacity={0.6} />
          <Muzzle x={x + 30} y={y - 8} t={t} ph={ph * 7} dir={1} s={1.1} />
          {[0, 0.5].map((q) => <Tracer key={q} t={t} x0={x + 40} y0={y - 10} x1={800} y1={1000} ph={q + ph} color="#ff7a3a" rate={3.6} />)}
        </g>
      ))}
      <Boom x={860} y={900} k={lin(t, bang, bang + 0.9, 0, 1)} s={1.1} />
      <rect width={W} height={H} fill="#2aff5a" opacity={0.06} />
      <Badge x={540} y={420} k={pop(t, a + 0.05)} text="درگیری توی حیاط" bg="#111" fg="#ffcc33" s={56} />
      <Flash t={t} at={bang} d={0.2} color="#fff4c8" />
      <g opacity={0.5}><Flash t={t} at={a + 0.4} d={0.08} color="#ffe" /></g>
      <Vignette o={0.6} />
    </Stage>
  );
};

// S24 «طبقه به طبقه رفتن بالا؛» — cutaway, floor by floor
const S24: React.FC = () => {
  const t = useT();
  const a = cut(184), b = cut(189);
  const floor = t < ws(185) ? 1 : t < ws(187) ? 2 : 3;
  const p = lin(t, a, b, 0, 1);
  return (
    <Stage>
      <Sky top="#050a14" bot="#1a2436" id="s24sky" h={1500} />
      <rect x={0} y={1500} width={W} height={420} fill="#22261e" />
      <Hideout x={540} y={1500} s={1.3} night cut={1} floor={floor} />
      {/* the team as dots of light climbing the stairs */}
      {[0, 1, 2, 3].map((i) => {
        const q = Math.max(0, p * 3 - i * 0.12);
        const f = Math.min(2.99, q);
        const fi = Math.floor(f), fp = f - fi;
        const x0 = fi % 2 ? 540 + 140 * 1.3 : 540 - 150 * 1.3, x1 = fi % 2 ? 540 - 10 * 1.3 : 540;
        const y = 1500 - (fi * 186 + 6 + fp * 174) * 1.3;
        const x = x0 + (x1 - x0) * fp;
        return <g key={i}><circle cx={x} cy={y - 30} r={18} fill="#5dff7a" /><path d={`M ${x} ${y - 30} l ${fi % 2 ? -90 : 90} -20`} stroke="#ff3b30" strokeWidth={3} />{i === 0 && <Muzzle x={x + (fi % 2 ? -30 : 30)} y={y - 40} t={t} ph={1} dir={fi % 2 ? -1 : 1} s={0.8} />}</g>;
      })}
      <Badge x={540} y={330} k={pop(t, a)} text={`طبقه‌ی ${fa(floor)}`} bg="#111" fg="#ffcc33" s={64} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// S25 «و توی طبقه‌ی سوم، پیداش کردن.»
const S25: React.FC = () => {
  const t = useT();
  const a = cut(189);
  const found = ws(193);
  const door = lerp(t, a + 0.3, found, 0, 1);
  return (
    <Stage>
      <rect width={W} height={H} fill="#06080a" />
      {/* a dark bedroom, the door swinging open, a torch beam */}
      <rect x={140} y={360} width={800} height={1180} fill="#14181a" stroke="#2a3034" strokeWidth={10} />
      <g opacity={fade(t, found - 0.2, found + 0.1)}>
        <path d="M 120 1200 L 900 700 L 980 1100 Z" fill="#fff6d0" opacity={0.18} />
        <At x={640} y={1500} h={880}><BinLaden variant="home" blink={1} /></At>
        <rect x={140} y={360} width={800} height={1180} fill="#000" opacity={0.35} />
      </g>
      <path d={`M 140 360 L ${140 + 800 * (1 - door * 0.85)} ${360 + door * 60} L ${140 + 800 * (1 - door * 0.85)} ${1540 - door * 60} L 140 1540 Z`} fill="#3a2a1e" stroke={INK} strokeWidth={6} />
      <Badge x={540} y={260} k={pop(t, a)} text="طبقه‌ی ۳" bg="#111" fg="#ffcc33" s={62} />
      {/* the radio call */}
      <g transform={`translate(540 1450) scale(${pop(t, found + 0.15)})`}>
        <rect x={-260} y={-70} width={520} height={120} rx={20} fill="#0e2a14" stroke="#5dff7a" strokeWidth={6} />
        <Latin x={0} y={14} s={52} fill="#9aff9a" mono>“GERONIMO”</Latin>
      </g>
      <rect width={W} height={H} fill="#2aff5a" opacity={0.07} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// S26 «کمتر از چهل دقیقه، همه‌چیز تموم شد.» — the clock, the wreck blown up, the helicopters leave
const S26: React.FC = () => {
  const t = useT();
  const a = cut(195), b = cut(202);
  const secs = Math.round(lin(t, a, ws(199), 0, 38 * 60));
  const mm = String(Math.floor(secs / 60)).padStart(2, "0"), ss = String(secs % 60).padStart(2, "0");
  const blow = ws(199) + 0.1;
  const k = lin(t, blow, b, 0, 1);
  return (
    <Stage>
      <Sky top="#050a14" bot="#1a2436" id="s26sky" h={1400} />
      <Stars n={40} o={0.5} />
      <rect x={0} y={1300} width={W} height={700} fill="#2a2e24" />
      <Hideout x={700} y={1400} s={0.82} night />
      {t < blow + 0.3 && <StealthHawk x={330} y={1140} s={0.8} t={0} rot={-16} broken={1} />}
      <Boom x={330} y={1120} k={lin(t, blow, blow + 1.1, 0, 1)} s={1.6} />
      {/* the other helicopter and the backup Chinook leave, flying right (their noses point right) */}
      <g opacity={fade(t, blow + 0.1, blow + 0.4)}>
        <StealthHawk x={500 + k * 700} y={700 - k * 200} s={0.7} t={t} rot={-6} />
        <Heli x={200 + k * 700} y={560 - k * 160} s={0.6} t={t} kind="chinook" flip />
      </g>
      <g transform="translate(540 520)">
        <rect x={-260} y={-110} width={520} height={190} rx={30} fill="#111" stroke="#ff3b30" strokeWidth={7} />
        <Latin x={0} y={40} s={130} fill="#ff3b30" mono>{mm}:{ss}</Latin>
      </g>
      <Badge x={540} y={760} k={pop(t, ws(197) - 0.1)} text="کمتر از ۴۰ دقیقه" bg="#fff" fg={INK} s={52} />
      <Flash t={t} at={blow} d={0.2} color="#fff4c8" />
      <Vignette o={0.55} />
    </Stage>
  );
};

// S27 «اوباما از اتاقِ وضعیت توی کاخ سفید، عملیات رو زنده دنبال می‌کرد.»
const S27: React.FC = () => {
  const t = useT();
  const a = cut(202);
  const live = ws(211);
  return (
    <Stage>
      <rect width={W} height={H} fill="#3a3028" />
      <rect x={0} y={0} width={W} height={1000} fill="#5a4a3a" />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 120} y={0} width={8} height={1000} fill="#4a3c2e" />)}
      {/* the screen with the live feed */}
      <g transform="translate(540 420)">
        <rect x={-380} y={-200} width={760} height={420} rx={10} fill="#0a1a0e" stroke="#1a1a1a" strokeWidth={14} />
        <g transform="translate(-380 -200)">
          <svg x={0} y={0} width={760} height={420} viewBox="0 0 760 420">
            <rect width={760} height={420} fill="#0e2a14" />
            <g transform="translate(380 260) scale(0.35)"><HideoutTop x={0} y={0} s={1} night /></g>
            {Array.from({ length: 10 }, (_, i) => <rect key={i} x={0} y={i * 44 + ((t * 60) % 44)} width={760} height={4} fill="#5dff7a" opacity={0.1} />)}
          </svg>
        </g>
        <g opacity={t > live ? 0.6 + 0.4 * Math.sin(t * 8) : 0}><circle cx={-320} cy={-150} r={14} fill="#ff3b30" /><Latin x={-296} y={-136} s={38} fill="#fff" anchor="start">LIVE</Latin></g>
      </g>
      {/* the room: officials standing, the President seated in the corner, leaning in */}
      <At x={140} y={1460} h={820}><USOfficial hair="grey" tie="#2a4a8a" blink={blinkAt(t, 1)} /></At>
      <At x={860} y={1460} h={840}><USOfficial hair="bald" glasses tie="#7a1a1a" blink={blinkAt(t, 5)} /></At>
      <At x={660} y={1480} h={860}><USOfficial hair="brown" tie="#1a3a1a" tone={0.5} blink={blinkAt(t, 3)} /></At>
      <rect x={-20} y={1300} width={W + 40} height={140} fill="#5a3a24" stroke={INK} strokeWidth={6} />
      <At x={360} y={1640} h={940}><Obama variant="situation" mood="tense" look={0.5} blink={blinkAt(t, 2)} /></At>
      <rect x={-20} y={1500} width={W + 40} height={420} fill="#4a3020" stroke={INK} strokeWidth={6} />
      <Badge x={360} y={1440} k={pop(t, a + 0.2)} text="اوباما" bg="#fff" fg={INK} s={48} />
      <Badge x={540} y={720} k={pop(t, ws(205) - 0.1)} text="اتاقِ وضعیت، کاخ سفید" bg="#1a2a4a" s={46} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// S28 «جسدش رو کمتر از یه روز بعد، توی دریا دفن کردن.» — the carrier at sea at dawn
const S28: React.FC = () => {
  const t = useT();
  const a = cut(214), b = cut(225);
  const k = t - a;
  return (
    <Stage>
      <Sky top="#e8a07a" bot="#f8dcbc" id="s28sky" h={1100} />
      <circle cx={260} cy={940} r={120} fill="#fff1c4" opacity={0.9} />
      <rect x={0} y={1000} width={W} height={920} fill="#3a6a8a" />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${((i * 170 - k * 30) % 1300 + 1300) % 1300 - 110} ${1060 + (i % 5) * 120} q 30 -12 60 0`} stroke="#9ac4dc" strokeWidth={5} fill="none" />)}
      <Cam z={lerp(t, a, b, 1.0, 1.25)} cx={540} cy={1000}>
        <Carrier x={200 + k * 70} y={1040} s={0.8} t={t} />
      </Cam>
      <Badge x={540} y={420} k={pop(t, ws(219) - 0.1)} text="کمتر از ۲۴ ساعت" bg="#fff" fg={INK} s={52} />
      <Txt x={540} y={1460} s={42} fill="#fff" o={fade(t, ws(222) - 0.2, ws(222) + 0.1)} stroke={INK} sw={6}>دریای عرب، ناوِ کارل وینسون</Txt>
      <Vignette o={0.35} />
    </Stage>
  );
};

// S29 «مردی که ده سال از قوی‌ترین ارتشِ دنیا فرار کرد، آخرش با یه پیک لو رفت.»
const S29: React.FC = () => {
  const t = useT();
  const a = cut(225);
  const pk = ws(238);
  const stamp = ws(239);
  return (
    <Stage>
      <rect width={W} height={H} fill="#5a3e28" />
      {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(i * 263) % W} cy={(i * 457) % H} r={3 + (i % 4)} fill="#4a321e" />)}
      {/* timeline 2001 → 2011 */}
      <g transform="translate(0 300)">
        <path d={`M 120 0 H ${120 + 840 * lin(t, a + 0.2, ws(232), 0, 1)}`} stroke="#ffcc33" strokeWidth={10} />
        <Txt x={120} y={70} s={44} fill="#fff">{fa(2001)}</Txt>
        <Txt x={960} y={70} s={44} fill="#fff" o={fade(t, ws(232) - 0.2, ws(232))}>{fa(2011)}</Txt>
        <Txt x={540} y={-26} s={40} fill="#ffcc33" o={fade(t, ws(227), ws(228))}>۱۰ سال</Txt>
      </g>
      <Poster x={400} y={960} s={0.66} rot={-3} stamp={lerp(t, stamp, stamp + 0.25, 0, 1)}>
        <rect x={-210} y={-270} width={420} height={460} fill="#c9d2d8" />
        <Crop x={-210} y={-270} w={420} h={460}><BinLaden variant="leader" mood="stern" blink={blinkAt(t, 2)} /></Crop>
        <rect x={-210} y={-270} width={420} height={460} fill="none" stroke={INK} strokeWidth={6} />
      </Poster>
      <Framed x={840} y={1180} w={200} k={pop(t, pk - 0.25)} rot={5} label="پیک" bg="#a8b4bc"><Courier blink={blinkAt(t, 4)} /></Framed>
      <path d={`M 840 1000 Q 700 820 ${lerp(t, pk, pk + 0.4, 840, 560)} ${lerp(t, pk, pk + 0.4, 1000, 760)}`} stroke="#c4161c" strokeWidth={6} fill="none" opacity={t > pk ? 1 : 0} />
      <Flash t={t} at={stamp} d={0.2} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── outro (Instagram): MajaraStory and a follow button — same as the earlier videos
const T0_YT = Math.max(WORDS_YT[240][1] + 0.05, WORDS_YT[241][0] - 0.03);
const SOut: React.FC<{ yt?: boolean }> = ({ yt }) => {
  const t = useT();
  const t0 = yt ? T0_YT : cut(241);
  const press = t > t0 + 3.1 && t < t0 + 3.4;
  const done = t > t0 + 3.25;
  const tapX = lerp(t, t0 + 2.6, t0 + 3.1, 820, 600), tapY = lerp(t, t0 + 2.6, t0 + 3.1, 1560, 1430);
  const rise = (d: number) => lerp(t, t0 + d, t0 + d + 0.45, 120, 0);
  const op = (d: number) => fade(t, t0 + d, t0 + d + 0.3);
  return (
    <Stage>
      <defs>
        <linearGradient id="o6Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b1524" /><stop offset="1" stopColor="#0f0c14" /></linearGradient>
        <linearGradient id="o6Btn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f58529" /><stop offset="0.5" stopColor="#dd2a7b" /><stop offset="1" stopColor="#8134af" /></linearGradient>
        <linearGradient id="o6Fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c0808" stopOpacity="0" /><stop offset="1" stopColor="#0c0808" stopOpacity="1" /></linearGradient>
        <clipPath id="o6Clip"><rect x={0} y={0} width={W} height={1320} /></clipPath>
        <clipPath id="o6Logo"><rect x={-180} y={-180} width={360} height={360} rx={44} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#o6Bg)" />
      <ellipse cx={540} cy={1000} rx={560} ry={380} fill="#2a2136" opacity={lerp(t, t0, t0 + 0.5, 0, 0.7)} />
      {yt ? (
        <g transform={`translate(540 320) scale(${pop(t, t0 + 0.05, 0.45)})`}>
          <rect x={-184} y={-184} width={368} height={368} rx={48} fill="#050505" stroke="#7a1a14" strokeWidth={6} />
          <g clipPath="url(#o6Logo)"><image href={staticFile("brand/raze-logo.png")} x={-180} y={-180} width={360} height={360} /></g>
        </g>
      ) : <g transform={`translate(540 360) scale(${pop(t, t0 + 0.05, 0.45)})`}><MajaraLogo s={0.36} /></g>}
      <text x={540} y={590} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={58} letterSpacing={1} fill="#F4EAD5" opacity={lerp(t, t0 + 0.2, t0 + 0.6, 0, 1)}>{yt ? "Raze.Dastan" : "MajaraStory"}</text>
      <g clipPath="url(#o6Clip)">
        <g opacity={op(0.45)} transform={`translate(0 ${rise(0.45)})`}><At x={225} y={1500} h={840}><Saddam variant="uniform" mood="neutral" blink={blinkAt(t, 1)} /></At></g>
        <g opacity={op(0.7)} transform={`translate(0 ${rise(0.7)})`}><At x={855} y={1500} h={840}><Bashar variant="power" mood="neutral" blink={blinkAt(t, 3)} /></At></g>
        <g opacity={op(0.6)} transform={`translate(0 ${rise(0.6)})`}><At x={540} y={1530} h={880}><Gaddafi variant="old" mood="neutral" blink={blinkAt(t, 2)} /></At></g>
        <rect x={0} y={1180} width={W} height={140} fill="url(#o6Fade)" />
      </g>
      <rect x={0} y={1320} width={W} height={600} fill="#0c0808" />
      <Txt x={540} y={1400} s={42} fill="#d8c8c0" o={lerp(t, t0 + 1.1, t0 + 1.5, 0, 1)}>داستان‌های واقعی تاریخ</Txt>
      <g transform={`translate(540 1500) scale(${pop(t, t0 + 1.4) * (press ? 0.92 : 1)})`}>
        <rect x={-200} y={-48} width={400} height={96} rx={yt ? 20 : 48} fill={done ? "#3a3445" : yt ? "#e01e1e" : "url(#o6Btn)"} />
        {yt && !done && <path d="M -150 -20 L -150 20 L -116 0 Z" fill="#fff" />}
        <Txt x={yt && !done ? 20 : 0} y={16} s={44} fill="#fff">{yt ? (done ? "سابسکرایب شد" : "سابسکرایب") : done ? "فالو شد" : "فالو کنید"}</Txt>
      </g>
      {t > t0 + 2.6 && t < t0 + 4.5 && (
        <g transform={`translate(${tapX} ${tapY})`}>
          {press && <circle r={38} fill="#fff" opacity={0.35} />}
          <path d="M 0 0 L 34 70 L 12 62 L 2 88 L -10 83 L 0 57 L -22 62 Z" fill="#fff" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        </g>
      )}
    </Stage>
  );
};

const SCENE_LIST: [number, React.FC][] = [
  [0, S1], [8, S2], [14, S3], [20, S4], [25, S5], [38, S6], [51, S7], [64, S8], [71, S9], [81, S10], [87, S11],
  [102, S12], [106, S13], [114, S14], [122, S15], [127, S16], [131, S17], [137, S18], [141, S19], [150, S20],
  [155, S21], [170, S22], [179, S23], [184, S24], [189, S25], [195, S26], [202, S27], [214, S28], [225, S29], [241, SOut],
];
const SOutYT: React.FC = () => <SOut yt />;
const sceneTable = (yt: boolean): [number, number, React.FC][] => SCENE_LIST.map(([i, C], k) => {
  const a = yt && i === 241 ? T0_YT : cut(i);
  const nx = k + 1 < SCENE_LIST.length ? SCENE_LIST[k + 1][0] : -1;
  const b = nx < 0 ? (yt ? V06_FRAMES_YT : V06_FRAMES) / FPS + 1 : yt && nx === 241 ? T0_YT : cut(nx);
  return [a, b, yt && i === 241 ? SOutYT : C];
});
const SCENES = sceneTable(false), SCENES_YT = sceneTable(true);
const OUTRO = cut(241);

// ── captions (same look as the earlier videos; the first chunk sits at the top)
type Chunk = { a: number; b: number; words: string[]; key: number };
const mkChunks = (WORDS: [number, number, string][]): Chunk[] => {
  const out: Chunk[] = [];
  let cur: [number, number, string][] = [];
  const clean = (w: string) => w.replace(/[«»،.:؟!؛…]/g, "");
  const flush = () => {
    if (!cur.length) return;
    const words = cur.map((w) => w[2]);
    const key = words.reduce((k, w, i) => (clean(w).length > clean(words[k]).length ? i : k), 0);
    out.push({ a: cur[0][0], b: cur[cur.length - 1][1], words, key });
    cur = [];
  };
  for (const w of WORDS) {
    cur.push(w);
    if (/[،.:»؟!؛…]$/.test(w[2]) || cur.length >= 3 || w[1] - cur[0][0] > 1.1) flush();
  }
  flush();
  return out.map((c, i) => ({ ...c, a: Math.max(0, c.a - 0.05), b: i + 1 < out.length ? Math.min(out[i + 1].a - 0.05, c.b + 1.2) : c.b + 0.6 }));
};
const CHUNKS = mkChunks(WORDS), CHUNKS_YT = mkChunks(WORDS_YT);
const show = (w: string) => w.replace(/[«»]/g, "").replace(/[ً-ْ]/g, "");
const Captions: React.FC<{ yt: boolean }> = ({ yt }) => {
  const t = useCurrentFrame() / FPS;
  if (t >= (yt ? T0_YT : OUTRO)) return null;
  const CH = yt ? CHUNKS_YT : CHUNKS;
  const c = CH.find((k) => t >= k.a && t < k.b);
  if (!c) return null;
  const pop2 = interpolate(t - c.a, [0, 0.12], [0.86, 1], { extrapolateRight: "clamp" });
  const top = c === CH[0];
  return (
    <AbsoluteFill style={top ? { justifyContent: "flex-start", alignItems: "center", paddingTop: 225 } : { justifyContent: "flex-end", alignItems: "center", paddingBottom: 300 }}>
      <div style={{ direction: "rtl", fontFamily: FONT_NUM, fontSize: top ? 92 : 58, lineHeight: 1.25, textAlign: "center", padding: "0 120px", whiteSpace: "nowrap", transform: `scale(${pop2})`,
        WebkitTextStroke: "9px #000", paintOrder: "stroke fill", textShadow: "0 5px 0 rgba(0,0,0,0.4)" }}>
        {c.words.map((w, i) => <span key={i} style={{ color: i === c.key ? "#ffcc33" : "#ffffff" }}>{show(w)}{i < c.words.length - 1 ? " " : ""}</span>)}
      </div>
    </AbsoluteFill>
  );
};

export const V06: React.FC<{ withAudio: boolean; version?: "insta" | "youtube" }> = ({ withAudio, version = "insta" }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    {(version === "youtube" ? SCENES_YT : SCENES).map(([a, b, C], i) => <Sequence key={i} from={fr(a)} durationInFrames={fr(b) - fr(a)}><SceneStart.Provider value={fr(a) / FPS}><C /></SceneStart.Provider></Sequence>)}
    <Captions yt={version === "youtube"} />
    {withAudio && <Audio src={staticFile(version === "youtube" ? "vo6/narration-yt.mp3" : "vo6/narration-insta.mp3")} />}
  </AbsoluteFill>
);
