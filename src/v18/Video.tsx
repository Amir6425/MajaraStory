import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONT_EN, FONT_TYPE } from "../fonts";
import { Saddam } from "../characters/Saddam";
import { Bremer } from "../characters/Bremer";
import {
  Backdrop, Beam, Cash, Civilian, CivilianAt, Farmhouse, H, Hideout, INK, Moon, Palace, Palm, Pistol, Place, SaddamAt, SoldierAt, Statue, W,
} from "../v01/props";
import { AUDIO_LEN, WORDS } from "./words";
import { AUDIO_LEN2, SEGS, SUB_AT, WORDS2 } from "./words-yt2";

// Video 18 — the capture of Saddam Hussein, English narration (YouTube). 1080x1920, 30 fps.
// A different look from V01: a "case file" grade (cool, low-saturation, film grain), typewriter date stamps,
// a sepia 1959 flashback, and new scenes (the deck of cards, the reward poster, the DNA match).
// All times are seconds of public/vo18/narration.mp3.
export const FPS = 30;
const fr = (t: number) => Math.round(t * FPS);
export const TAIL = 0.5;
export const V18_FRAMES = fr(AUDIO_LEN + TAIL);

// a scene's clock is the narration time of public/vo18/narration.mp3; in the re-cut a scene can start a little
// earlier or later than its own t0, so the Sequence gives it the time it actually starts at
const SceneT0 = React.createContext<number | null>(null);
const useT = (t0: number) => (React.useContext(SceneT0) ?? t0) + useCurrentFrame() / FPS;
const ease = Easing.bezier(0.45, 0, 0.25, 1);
const lerp = (t: number, a: number, b: number, v0: number, v1: number) =>
  interpolate(t, [a, b], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
const blinkAt = (t: number, seed = 0) => { const k = (t * 30 + seed * 37) % 110; return k < 5 ? 1 - Math.abs(k - 2.5) / 2.5 : 0; };
const talkAt = (t: number) => (Math.sin(t * 19) + 1) / 2 * (0.6 + 0.4 * Math.sin(t * 7.3));
const pop = (t: number, a: number) => (t < a ? 0 : interpolate(t - a, [0, 0.14, 0.24], [1.5, 0.94, 1], { extrapolateRight: "clamp" }));

const Cam: React.FC<{ z: number; cx?: number; cy?: number; dx?: number; dy?: number; children: React.ReactNode }> = ({ z, cx = W / 2, cy = H / 2, dx = 0, dy = 0, children }) => (
  <g transform={`translate(${cx + dx} ${cy + dy}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>
);
const Stage: React.FC<{ children: React.ReactNode; sepia?: boolean }> = ({ children, sepia }) => (
  <AbsoluteFill style={{ filter: sepia ? "sepia(0.75) contrast(1.05) brightness(0.98)" : "saturate(0.8) contrast(1.08)" }}>
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg>
  </AbsoluteFill>
);
const Vignette: React.FC<{ o?: number }> = ({ o = 0.5 }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 50%, rgba(0,0,0,${o}) 100%)` }} />
);

// rubber stamp that slams in
const Stamp: React.FC<{ t: number; at: number; x: number; y: number; text: string; color?: string; size?: number; rot?: number }> = ({ t, at, x, y, text, color = "#d8322a", size = 92, rot = -8 }) => {
  const k = pop(t, at);
  if (k <= 0) return null;
  const w = text.length * size * 0.56 + 70;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`} opacity={Math.min(1, (t - at) * 8)}>
      <rect x={-w / 2} y={-size * 0.78} width={w} height={size * 1.45} rx={12} fill="rgba(0,0,0,0.25)" stroke={color} strokeWidth={9} />
      <text x={0} y={size * 0.34} textAnchor="middle" fontFamily={FONT_EN} fontSize={size} fill={color} letterSpacing={4}>{text}</text>
    </g>
  );
};
// typewriter line (svg)
const Typed: React.FC<{ t: number; at: number; x: number; y: number; text: string; size?: number; color?: string; anchor?: "start" | "middle"; cps?: number }> = ({ t, at, x, y, text, size = 46, color = "#f3ead2", anchor = "middle", cps = 26 }) => {
  const n = Math.max(0, Math.min(text.length, Math.floor((t - at) * cps)));
  if (t < at) return null;
  const caret = n < text.length || Math.floor(t * 3) % 2 === 0;
  const bw = text.length * size * 0.62 + 40;
  return (
    <g>
    <rect x={anchor === "middle" ? x - bw / 2 : x - 20} y={y - size * 0.95} width={bw} height={size * 1.35} rx={8} fill="rgba(10,12,14,0.55)" />
    <text x={x} y={y} textAnchor={anchor} fontFamily={FONT_TYPE} fontSize={size} fill={color} style={{ whiteSpace: "pre" }}>
      {text.slice(0, n)}<tspan fill={color} opacity={caret ? 0.9 : 0}>▌</tspan>
    </text>
    </g>
  );
};

// ─────────────────────────────── scenes
// H1 0–5.49: the hook — hands up out of the hole, a soldier's light on him: "I am Saddam Hussein…"
const H1: React.FC = () => {
  const t = useT(0);
  const rise = lerp(t, 0, 0.8, 0.35, 1);
  return (
    <Stage>
      <Cam z={lerp(t, 0, 5.49, 1.05, 1.2)} cy={1250}>
        <Backdrop mood="night" horizon={950} id="h1" />
        <Moon x={800} y={620} />
        {[[120, 950, 0.7], [860, 940, 0.75], [420, 935, 0.5]].map(([x, y, s], i) => <Palm key={i} x={x} y={y} s={s} mood="night" />)}
        <SoldierAt x={250} y={1200} h={540} kind="operator" skin="light" mood="stern" light blink={blinkAt(t, 2)} look={0.7} />
        <Beam x={440} y={1010} angle={50} len={560} spread={24} id="h1" />
        <path d="M 330 1580 L 790 1580 L 860 1700 L 260 1700 Z" fill="#1a1410" stroke={INK} strokeWidth={6} />
        <g clipPath="url(#hole-h1)">
          <SaddamAt x={570} y={2140 - rise * 380} h={900} variant="captured" mood="neutral" surrender={rise} blink={blinkAt(t, 5)} talk={t > 0.2 && t < 5.3 ? talkAt(t) : 0} look={-0.4} />
        </g>
        <defs><clipPath id="hole-h1"><rect x={0} y={0} width={W} height={1640} /></clipPath></defs>
        <path d="M 330 1640 L 790 1640 L 860 1700 L 260 1700 Z" fill="#c9a26a" stroke={INK} strokeWidth={6} />
      </Cam>
      <Vignette o={0.6} />
    </Stage>
  );
};

// H2 5.49–8.63: the camera sinks below the ground into the hideout
const H2: React.FC = () => {
  const t = useT(5.49);
  const drop = lerp(t, 6.2, 8.2, 0, 1);
  return (
    <Stage>
      <Cam z={lerp(t, 5.49, 6.6, 1.1, 1.0)} dy={-drop * 1050}>
        <Backdrop mood="night" horizon={900} id="h2" />
        <Moon x={800} y={560} />
        {[[90, 900, 0.8], [260, 880, 0.6], [760, 890, 0.7], [960, 905, 0.9]].map(([x, y, s], i) => <Palm key={i} x={x} y={y} s={s} mood="night" lean={(i % 2 ? 1 : -1) * 3} />)}
        <g transform="translate(0 1050)"><Farmhouse x={150} y={-140} s={0.55} mood="night" /></g>
        <Hideout y={1330} mood="night" id="h2" />
      </Cam>
      <Vignette o={0.55} />
    </Stage>
  );
};

// S3 8.63–11.59: twenty-four years of rule — palace steps, a counter 1979 → 2003
const S3: React.FC = () => {
  const t = useT(8.63);
  const yr = Math.round(lerp(t, 9.4, 11.1, 1979, 2003));
  return (
    <Stage>
      <Cam z={lerp(t, 8.63, 11.59, 1.0, 1.1)} cy={1300}>
        <Backdrop mood="sunset" horizon={1200} id="s3" />
        <Palace x={540} y={1260} s={1.05} />
        <rect x={0} y={1260} width={W} height={80} fill="#efe1c2" stroke={INK} strokeWidth={6} />
        <rect x={0} y={1340} width={W} height={60} fill="#e2d1ac" stroke={INK} strokeWidth={6} />
        <path d="M 330 1260 H 750 V 1400 H 330 Z" fill="#a8302a" opacity={0.85} />
        <SaddamAt x={540} y={1330} h={560} variant="suit" mood="smug" wave={lerp(t, 9.0, 9.6, 0, 1) * (0.85 + 0.15 * Math.sin(t * 7))} blink={blinkAt(t)} />
        <Palm x={90} y={1400} s={1.2} /><Palm x={1000} y={1400} s={1.15} lean={4} />
      </Cam>
      <g transform="translate(540 520)">
        <text x={0} y={0} textAnchor="middle" fontFamily={FONT_EN} fontSize={150} fill="#fff6d8" stroke="#000" strokeWidth={10} paintOrder="stroke">{yr}</text>
        <text x={0} y={80} textAnchor="middle" fontFamily={FONT_TYPE} fontSize={44} fill="#fff6d8" opacity={lerp(t, 10.3, 10.7, 0, 1)}>24 YEARS IN POWER</text>
      </g>
      <Vignette o={0.4} />
    </Stage>
  );
};

// a tank, nose to the right (+x)
const Tank: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -230 -20 H 240 L 210 50 H -200 Z" fill="#6f6a4e" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M -210 -20 L -180 -80 H 170 L 230 -20 Z" fill="#8a845f" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M -110 -80 L -80 -140 H 90 L 120 -80 Z" fill="#7a7453" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <rect x={110} y={-122} width={260} height={20} rx={6} fill="#5d5940" stroke={INK} strokeWidth={6} />
    <rect x={-40} y={-168} width={50} height={30} rx={6} fill="#5d5940" stroke={INK} strokeWidth={5} />
    <rect x={-215} y={40} width={440} height={70} rx={35} fill="#2e2b24" stroke={INK} strokeWidth={7} />
    {Array.from({ length: 7 }, (_, i) => (
      <g key={i} transform={`translate(${-180 + i * 60} 75) rotate(${t * 240})`}>
        <circle r={24} fill="#4a463b" stroke={INK} strokeWidth={4} />
        <path d="M -16 0 H 16 M 0 -16 V 16" stroke="#2a2720" strokeWidth={4} />
      </g>
    ))}
  </g>
);

// S4 11.59–15.65: the invasion — tanks roll past the statue; the man fades away
const S4: React.FC = () => {
  const t = useT(11.59);
  const fade = lerp(t, 14.6, 15.4, 1, 0);
  return (
    <Stage>
      <Cam z={lerp(t, 11.59, 15.65, 1.06, 1.0)} cy={1200}>
        <Backdrop mood="dusk" horizon={1250} id="s4" />
        <Palace x={540} y={1250} s={0.8} />
        <Statue x={300} y={1520} h={720} id="s4" />
        <SaddamAt x={760} y={1520} h={420} variant="uniform" mood="stern" opacity={fade} blink={blinkAt(t, 2)} look={-0.6} />
        {fade < 1 && fade > 0 && Array.from({ length: 9 }, (_, i) => (
          <circle key={i} cx={760 + Math.cos(i) * (1 - fade) * 160} cy={1320 - Math.sin(i * 1.7) * (1 - fade) * 120} r={30 * fade + 6} fill="#d8cfc0" opacity={fade * 0.8} />
        ))}
        <Tank x={lerp(t, 11.59, 15.65, -300, 620)} y={1700} s={0.9} t={t} />
        <Tank x={lerp(t, 11.59, 15.65, -900, 0)} y={1780} s={0.8} t={t} />
      </Cam>
      <Vignette />
    </Stage>
  );
};

// a playing card (portrait face) for the most-wanted deck
const CARD_W = 250, CARD_H = 350;
const Card: React.FC<{ face: "back" | "man" | "saddam"; rank?: string; suit?: string; seed?: number; red?: boolean }> = ({ face, rank = "K", suit = "♠", seed = 0, red }) => {
  if (face === "back") {
    return (
      <g>
        <rect x={-CARD_W / 2} y={-CARD_H / 2} width={CARD_W} height={CARD_H} rx={18} fill="#f6f1e4" stroke={INK} strokeWidth={5} />
        <rect x={-CARD_W / 2 + 16} y={-CARD_H / 2 + 16} width={CARD_W - 32} height={CARD_H - 32} rx={10} fill="#5b2420" />
        {Array.from({ length: 6 }, (_, r) => Array.from({ length: 4 }, (_, c) => (
          <path key={`${r}${c}`} transform={`translate(${-80 + c * 54} ${-128 + r * 52})`} d="M 0 -14 L 14 0 L 0 14 L -14 0 Z" fill="none" stroke="#c9a640" strokeWidth={3} />
        )))}
      </g>
    );
  }
  const col = red ? "#b3261e" : "#141414";
  const id = `card-${face}-${seed}`;
  return (
    <g>
      <rect x={-CARD_W / 2} y={-CARD_H / 2} width={CARD_W} height={CARD_H} rx={18} fill="#fbf8ef" stroke={INK} strokeWidth={5} />
      <text x={-CARD_W / 2 + 18} y={-CARD_H / 2 + 50} fontFamily={FONT_EN} fontSize={42} fill={col}>{rank}</text>
      <text x={-CARD_W / 2 + 20} y={-CARD_H / 2 + 92} fontFamily="serif" fontSize={36} fill={col}>{suit}</text>
      <g transform="rotate(180)">
        <text x={-CARD_W / 2 + 18} y={-CARD_H / 2 + 50} fontFamily={FONT_EN} fontSize={42} fill={col}>{rank}</text>
        <text x={-CARD_W / 2 + 20} y={-CARD_H / 2 + 92} fontFamily="serif" fontSize={36} fill={col}>{suit}</text>
      </g>
      <defs><clipPath id={id}><rect x={-78} y={-120} width={156} height={190} rx={8} /></clipPath></defs>
      <rect x={-78} y={-120} width={156} height={190} rx={8} fill={face === "saddam" ? "#8a9bb0" : "#9aa59a"} stroke={INK} strokeWidth={3} />
      <g clipPath={`url(#${id})`}>
        {face === "saddam"
          ? <SaddamAt x={0} y={205} h={340} variant="uniform" mood="stern" />
          : <Place x={0} y={430} h={620}><Civilian kind={seed % 3 === 0 ? "elder" : seed % 3 === 1 ? "man" : "aide"} height={620} tone={seed} /></Place>}
      </g>
      <rect x={-78} y={84} width={156} height={30} fill="#e9e2cf" />
      <path d={`M -60 ${99} H 60`} stroke="#8a8270" strokeWidth={6} strokeDasharray={face === "saddam" ? "0" : "14 8"} />
    </g>
  );
};

// S5 15.65–21.80: the most-wanted deck — cards fan out, then the ace of spades: Saddam
const S5: React.FC = () => {
  const t = useT(15.65);
  const fan = lerp(t, 16.6, 17.8, 0, 1);
  const ace = lerp(t, 19.5, 20.3, 0, 1);
  const RANKS = ["K", "Q", "J", "10", "9", "8", "7"];
  const SUITS = ["♣", "♥", "♦", "♠", "♣", "♥", "♦"];
  return (
    <Stage>
      <rect width={W} height={H} fill="#1f3a2c" />
      {Array.from({ length: 60 }, (_, i) => <circle key={i} cx={(i * 197) % W} cy={(i * 311) % H} r={3} fill="#264736" />)}
      <rect width={W} height={H} fill="url(#felt5)" />
      <defs>
        <radialGradient id="felt5" cx={540} cy={1000} r={900} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#3b6b4d" stopOpacity={0.6} />
          <stop offset="1" stopColor="#000" stopOpacity={0.5} />
        </radialGradient>
      </defs>
      <Cam z={lerp(t, 15.65, 21.8, 1.0, 1.08)} cy={1050}>
        {RANKS.map((r, i) => {
          const a = (i - 3) * 13 * fan;
          const flip = lerp(t, 17.3 + i * 0.12, 17.5 + i * 0.12, 0, 1);
          const sx = Math.abs(Math.cos(flip * Math.PI));
          const away = ace * (i === 3 ? 0 : 1);
          return (
            <g key={i} transform={`translate(540 1250) rotate(${a}) translate(0 -260) translate(0 ${away * 60})`} opacity={1 - away * 0.45}>
              <g transform={`scale(${sx} 1)`}>
                {flip < 0.5 ? <Card face="back" /> : <Card face="man" rank={r} suit={SUITS[i]} red={SUITS[i] === "♥" || SUITS[i] === "♦"} seed={i} />}
              </g>
            </g>
          );
        })}
        {ace > 0 && (
          <g transform={`translate(540 ${1000 - ace * 120}) rotate(${(1 - ace) * -12}) scale(${1 + ace * 0.75})`}>
            <Card face="saddam" rank="A" suit="♠" seed={99} />
          </g>
        )}
      </Cam>
      <Typed t={t} at={15.8} x={540} y={420} text="MOST WANTED IRAQIS" size={58} />
      <Typed t={t} at={16.6} x={540} y={490} text="55 NAMES · APRIL 2003" size={40} color="#cfd8c8" />
      <Vignette o={0.55} />
    </Stage>
  );
};

// S6 21.80–24.91: the reward — a wanted poster, the figure counts up to $25,000,000
const S6: React.FC = () => {
  const t = useT(21.8);
  const v = Math.round(lerp(t, 22.9, 24.1, 0, 25));
  return (
    <Stage>
      <rect width={W} height={H} fill="#3a3a3e" />
      {Array.from({ length: 16 }, (_, i) => <rect key={i} x={0} y={i * 120} width={W} height={4} fill="#333336" />)}
      <Cam z={lerp(t, 21.8, 24.91, 1.06, 1.0)} cy={1000}>
        <g transform="translate(540 1040) rotate(-2)">
          <rect x={-380} y={-560} width={760} height={1100} fill="#efe3c4" stroke={INK} strokeWidth={6} />
          <rect x={-350} y={-530} width={700} height={1040} fill="none" stroke="#6b5a3a" strokeWidth={4} />
          <text x={0} y={-410} textAnchor="middle" fontFamily={FONT_EN} fontSize={150} fill="#2a1d14" letterSpacing={10}>WANTED</text>
          <defs><clipPath id="wp6"><rect x={-230} y={-370} width={460} height={420} /></clipPath></defs>
          <rect x={-230} y={-370} width={460} height={420} fill="#9a8f7a" stroke={INK} strokeWidth={5} />
          <g clipPath="url(#wp6)"><SaddamAt x={0} y={310} h={720} variant="uniform" mood="stern" blink={blinkAt(t, 1)} /></g>
          <text x={0} y={120} textAnchor="middle" fontFamily={FONT_TYPE} fontSize={46} fill="#2a1d14">SADDAM HUSSEIN</text>
          <text x={0} y={230} textAnchor="middle" fontFamily={FONT_EN} fontSize={74} fill="#8a1f18" opacity={lerp(t, 22.2, 22.5, 0, 1)}>REWARD</text>
          <text x={0} y={380} textAnchor="middle" fontFamily={FONT_EN} fontSize={132} fill="#1b5e2a" opacity={lerp(t, 22.8, 23.0, 0, 1)}>${v},000,000</text>
          <path d="M -380 -560 l 40 0 l -40 40 Z" fill="#cbbd98" />
        </g>
        {[[-330, -520], [330, -520]].map(([x, y], i) => <circle key={i} cx={540 + x} cy={1040 + y} r={14} fill="#b3261e" stroke={INK} strokeWidth={4} />)}
      </Cam>
      <Vignette o={0.55} />
    </Stage>
  );
};

// S7 24.91–27.00: flashback — an old photo of young Saddam develops, "BAGHDAD, 1959"
const S7: React.FC = () => {
  const t = useT(24.91);
  const dev = lerp(t, 25.0, 26.2, 0, 1);
  return (
    <Stage sepia>
      <rect width={W} height={H} fill="#2b2118" />
      <Cam z={lerp(t, 24.91, 27.0, 1.0, 1.08)} cy={960}>
        <g transform="translate(540 960) rotate(3)">
          <rect x={-360} y={-470} width={720} height={900} fill="#f4ecd8" stroke={INK} strokeWidth={5} />
          <defs><clipPath id="ph7"><rect x={-320} y={-430} width={640} height={700} /></clipPath></defs>
          <rect x={-320} y={-430} width={640} height={700} fill="#7c6e5c" />
          <g clipPath="url(#ph7)" opacity={dev}>
            <rect x={-320} y={-430} width={640} height={700} fill="#b9a789" />
            <SaddamAt x={0} y={960} h={1300} variant="young" mood="stern" blink={blinkAt(t, 3)} look={0.2} />
          </g>
          <text x={0} y={360} textAnchor="middle" fontFamily={FONT_TYPE} fontSize={56} fill="#3a2a1a">Baghdad, 1959</text>
        </g>
      </Cam>
      <Vignette o={0.6} />
    </Stage>
  );
};

// the river at sunset (1959)
const River: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <Backdrop mood="sunset" horizon={820} stars={false} id={id} />
    {[[80, 820, 0.55], [230, 812, 0.45], [600, 816, 0.5], [760, 808, 0.42], [960, 820, 0.55]].map(([x, y, s], i) => <Palm key={i} x={x} y={y} s={s} mood="sunset" />)}
    <rect x={640} y={720} width={300} height={100} fill="#8a5a4a" stroke={INK} strokeWidth={5} />
    <rect x={-50} y={820} width={W + 100} height={H} fill="#3f6fb8" />
    <path d={`M -50 820 H ${W + 50} V 880 C 700 900 300 860 -50 900 Z`} fill="#f0a36d" opacity={0.55} />
    {Array.from({ length: 22 }, (_, i) => (
      <path key={i} d={`M ${(i * 173) % W} ${980 + ((i * 97) % 900)} q 20 -10 40 0`} stroke="#a9d0ff" strokeWidth={5} fill="none" strokeLinecap="round" />
    ))}
  </g>
);

// S8 27.00–33.42: 1959 — after the failed plot, young Saddam swims across the Tigris (left → right, forward)
const S8: React.FC = () => {
  const t = useT(27.0);
  const swim = lerp(t, 27.0, 33.42, 0, 1);
  const clip = lerp(t, 28.3, 28.7, 0, 1) * lerp(t, 30.6, 31.0, 1, 0);
  return (
    <Stage sepia>
      <Cam z={lerp(t, 27.0, 33.42, 1.0, 1.15)} cy={1100}>
        <River id="s8" />
        <g transform={`translate(${-150 + swim * 820} ${1150 - swim * 140})`}>
          <g clipPath="url(#water8)">
            <SaddamAt x={0} y={330 + Math.sin(t * 5) * 8} h={720} variant="young" mood="stern" blink={blinkAt(t, 4)} look={0.4} wave={(Math.sin(t * 5) + 1) / 2} />
          </g>
          <defs><clipPath id="water8"><rect x={-400} y={-600} width={800} height={600} /></clipPath></defs>
          <ellipse cx={0} cy={0} rx={200} ry={26} fill="#a9d0ff" opacity={0.85} />
          <path d={`M -150 0 q -60 ${8 + Math.sin(t * 6) * 6} -140 0`} stroke="#d6ecff" strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
      </Cam>
      {clip > 0 && (
        <g transform={`translate(540 520) rotate(-3) scale(${0.9 + clip * 0.1})`} opacity={clip}>
          <rect x={-400} y={-150} width={800} height={290} fill="#f1e8d0" stroke={INK} strokeWidth={5} />
          <text x={0} y={-80} textAnchor="middle" fontFamily={FONT_TYPE} fontSize={34} fill="#5a4a36">BAGHDAD — OCTOBER 1959</text>
          <text x={0} y={0} textAnchor="middle" fontFamily={FONT_EN} fontSize={70} fill="#1d1512">PLOT TO KILL</text>
          <text x={0} y={86} textAnchor="middle" fontFamily={FONT_EN} fontSize={70} fill="#1d1512">PRIME MINISTER FAILS</text>
        </g>
      )}
      <Vignette o={0.55} />
    </Stage>
  );
};

// S9 33.42–37.77: eight months, farm after farm (soldiers walk right, forward); then nothing
const S9: React.FC = () => {
  const t = useT(33.42);
  const march = lerp(t, 33.42, 36.6, 0, 1);
  if (t > 36.6) {
    return (
      <Stage>
        <Cam z={lerp(t, 36.6, 37.77, 1.0, 1.06)} cy={1100}>
          <Backdrop mood="day" horizon={1000} id="s9b" />
          <rect x={140} y={300} width={800} height={1300} fill="#c89a63" stroke={INK} strokeWidth={8} />
          <rect x={330} y={560} width={420} height={1040} fill="#18141c" stroke={INK} strokeWidth={8} />
          <path d="M 330 560 L 260 520 L 260 1640 L 330 1600 Z" fill="#3d7fd6" stroke={INK} strokeWidth={8} />
          <SoldierAt x={560} y={1720} h={980} kind="rifleman" skin="tan" mood="neutral" look={lerp(t, 36.7, 37.4, -1, 1)} blink={blinkAt(t, 3)} />
        </Cam>
        <Stamp t={t} at={36.85} x={540} y={420} text="NOTHING" />
      </Stage>
    );
  }
  return (
    <Stage>
      <Cam z={1.0} dx={-march * 260}>
        <Backdrop mood="day" horizon={1100} id="s9" />
        {[[120, 1100, 0.7], [1200, 1090, 0.8], [700, 1080, 0.55]].map(([x, y, s], i) => <Palm key={i} x={x} y={y} s={s} />)}
        <Farmhouse x={700} y={1420} s={1.1} doorOpen={lerp(t, 34.6, 35.2, 0, 1)} />
        <Farmhouse x={1380} y={1380} s={0.9} doorOpen={lerp(t, 35.8, 36.3, 0, 1)} />
        {[0, 1, 2].map((i) => (
          <SoldierAt key={i} x={60 + i * 170 + march * 520} y={1520 + (i % 2) * 40} h={460} kind="rifleman" skin={(["light", "brown", "tan"] as const)[i]} mood="stern" blink={blinkAt(t, i)} />
        ))}
      </Cam>
      <Typed t={t} at={33.5} x={540} y={420} text="APRIL — DECEMBER 2003" size={50} color="#fff6d8" />
    </Stage>
  );
};

// S10 37.77–41.26: questioning the family; then the queue of nearly forty relatives
const S10: React.FC = () => {
  const t = useT(37.77);
  if (t < 39.55) {
    return (
      <Stage>
        <Cam z={lerp(t, 37.77, 39.55, 1.05, 1.0)} cy={1300}>
          <Backdrop mood="dusk" horizon={1050} id="s10" />
          <Farmhouse x={430} y={1400} s={1.25} doorOpen={1} mood="dusk" />
          <CivilianAt x={330} y={1480} h={460} kind="woman" blink={blinkAt(t, 5)} />
          <CivilianAt x={520} y={1490} h={480} kind="man" talk={t > 38.8 ? talkAt(t) : 0} blink={blinkAt(t, 1)} />
          <SoldierAt x={800} y={1540} h={500} flip kind="officer" skin="light" mood="neutral" talk={t < 38.8 ? talkAt(t) : 0} />
          <SoldierAt x={960} y={1520} h={470} flip kind="rifleman" skin="dark" mood="stern" />
        </Cam>
        <Vignette />
      </Stage>
    );
  }
  const n = 40;
  return (
    <Stage>
      <Cam z={lerp(t, 39.55, 41.26, 1.15, 0.95)} cy={1200}>
        <Backdrop mood="dusk" horizon={900} id="s10b" />
        <Farmhouse x={700} y={1100} s={0.8} doorOpen={1} mood="dusk" />
        {Array.from({ length: n }, (_, i) => {
          const k = i / (n - 1);
          const x = 640 - Math.sin(k * 5.2) * 260 - k * 120;
          const y = 1130 + k * 640;
          const kinds = ["man", "woman", "elder", "boy", "man", "woman"] as const;
          const kind = kinds[i % kinds.length];
          const show = lerp(t, 39.6 + k * 1.1, 39.8 + k * 1.1, 0, 1);
          return show > 0 ? <CivilianAt key={i} x={x} y={y} h={(kind === "boy" ? 190 : 250) * (0.8 + k * 0.5)} kind={kind} tone={i} blink={blinkAt(t, i)} /> : null;
        })}
      </Cam>
      <g transform="translate(540 430)">
        <text textAnchor="middle" fontFamily={FONT_EN} fontSize={130} fill="#fff6d8" stroke="#000" strokeWidth={10} paintOrder="stroke">
          ~{Math.round(lerp(t, 39.6, 40.7, 1, 40))}
        </text>
        <text y={70} textAnchor="middle" fontFamily={FONT_TYPE} fontSize={42} fill="#fff6d8">RELATIVES QUESTIONED</text>
      </g>
    </Stage>
  );
};

// S11 41.26–44.10: one of his closest bodyguards talks (close-up, interrogation lamp)
const S11: React.FC = () => {
  const t = useT(41.26);
  return (
    <Stage>
      <rect width={W} height={H} fill="#15171c" />
      <path d="M 540 0 L 120 1300 H 960 Z" fill="#f3e2a8" opacity={0.12} />
      <Cam z={lerp(t, 41.26, 44.1, 1.0, 1.08)} cy={900}>
        <CivilianAt x={540} y={2500} h={2300} kind="aide" talk={t > 43.3 ? talkAt(t) : 0} blink={blinkAt(t, 4)} />
      </Cam>
      <path d="M 470 0 V 120 M 430 120 H 610 L 580 190 H 460 Z" stroke="#555" strokeWidth={8} fill="#2a2a2a" />
      <Typed t={t} at={41.4} x={60} y={400} text="SOURCE: CLOSE BODYGUARD" size={40} anchor="start" color="#e8dcb8" />
      <Vignette o={0.65} />
    </Stage>
  );
};

// the map: the Tigris and two farms
const MapBoard: React.FC<{ hi1?: number; hi2?: number; lab1?: number; lab2?: number }> = ({ hi1 = 0, hi2 = 0, lab1 = 0, lab2 = 0 }) => (
  <g>
    <rect x={60} y={420} width={960} height={1080} rx={16} fill="#e9eee6" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 11 }, (_, i) => <path key={`v${i}`} d={`M ${60 + i * 96} 420 V 1500`} stroke="#cfd9cf" strokeWidth={2} />)}
    {Array.from({ length: 12 }, (_, i) => <path key={`h${i}`} d={`M 60 ${420 + i * 96} H 1020`} stroke="#cfd9cf" strokeWidth={2} />)}
    <path d="M 60 760 C 300 700 420 860 620 820 C 800 790 900 640 1020 660" stroke="#3a7fb8" strokeWidth={46} fill="none" />
    <path d="M 60 760 C 300 700 420 860 620 820 C 800 790 900 640 1020 660" stroke="#8cc0e2" strokeWidth={12} fill="none" />
    <text x={880} y={610} textAnchor="middle" fontFamily={FONT_TYPE} fontSize={40} fill="#2f6fae">TIGRIS</text>
    {Array.from({ length: 26 }, (_, i) => <circle key={i} cx={100 + ((i * 137) % 880)} cy={950 + ((i * 89) % 500)} r={11} fill="#6aa864" />)}
    {[[300, 1050, hi1, "WOLVERINE 1", lab1], [720, 1120, hi2, "WOLVERINE 2", lab2]].map(([x, y, hi, name, lab], i) => (
      <g key={i}>
        <rect x={(x as number) - 70} y={(y as number) - 50} width={140} height={100} rx={8} fill="#c89a63" stroke={INK} strokeWidth={6} />
        <rect x={(x as number) - 46} y={(y as number) - 30} width={92} height={60} rx={4} fill="#a57b48" stroke={INK} strokeWidth={4} />
        {(hi as number) > 0 && <circle cx={x as number} cy={y as number} r={110} fill="none" stroke="#d8322a" strokeWidth={10} opacity={hi as number} strokeDasharray="30 14" />}
        {(lab as number) > 0 && (
          <g transform={`translate(${x} ${(y as number) + 160}) scale(${lab as number})`}>
            <rect x={-150} y={-40} width={300} height={66} rx={8} fill="#1d1512" />
            <text y={10} textAnchor="middle" fontFamily={FONT_EN} fontSize={44} fill="#ffd34d">{name as string}</text>
          </g>
        )}
      </g>
    ))}
  </g>
);

// S12 44.10–49.73: the two farms near the Tigris, then their code names
const S12: React.FC = () => {
  const t = useT(44.1);
  return (
    <Stage>
      <rect width={W} height={H} fill="#2c3430" />
      <Cam z={lerp(t, 44.1, 49.73, 1.2, 1.0)} cy={1000}>
        <MapBoard hi1={lerp(t, 44.7, 45.0, 0, 1)} hi2={lerp(t, 45.0, 45.3, 0, 1)} lab1={pop(t, 47.6)} lab2={pop(t, 48.7)} />
      </Cam>
      <Typed t={t} at={44.2} x={540} y={380} text="NEAR AD-DAWR, SOUTH OF TIKRIT" size={42} color="#e8dcb8" />
      <Vignette o={0.55} />
    </Stage>
  );
};

// S13 49.73–56.19: six hundred soldiers move in after dark (marching right); "OPERATION RED DAWN"
const S13: React.FC = () => {
  const t = useT(49.73);
  const adv = lerp(t, 49.73, 56.19, 0, 1);
  return (
    <Stage>
      <Cam z={lerp(t, 49.73, 56.19, 1.0, 1.12)} cy={1200}>
        <Backdrop mood="night" horizon={1000} id="s13" />
        <Moon x={820} y={600} />
        {[[80, 1000, 0.8], [300, 980, 0.6], [640, 990, 0.7], [980, 1000, 0.9], [480, 970, 0.5]].map(([x, y, s], i) => <Palm key={i} x={x} y={y} s={s} mood="night" />)}
        <Farmhouse x={820} y={1080} s={0.45} mood="night" />
        {Array.from({ length: 14 }, (_, i) => {
          const row = Math.floor(i / 5);
          const x = -120 + (i % 5) * 230 + row * 90 + adv * 260;
          const y = 1250 + row * 180;
          const h = 300 + row * 70;
          const bob = Math.sin(t * 8 + i) * 4;
          return (
            <g key={i}>
              <Beam x={x + h * 0.36} y={y - h * 0.28 + bob} angle={8 + (i % 3) * 6} len={260 + row * 60} id={`s13-${i}`} o={0.75} />
              <SoldierAt x={x} y={y + bob} h={h} kind={i % 7 === 3 ? "operator" : "rifleman"} skin={(["light", "dark", "tan", "brown"] as const)[i % 4]} mood="stern" nvgDown={i % 2 === 0} light />
            </g>
          );
        })}
      </Cam>
      <Typed t={t} at={49.8} x={540} y={380} text="DECEMBER 13, 2003 · NIGHT" size={44} color="#e8dcb8" />
      <g transform="translate(540 540)">
        <text textAnchor="middle" fontFamily={FONT_EN} fontSize={120} fill="#fff6d8" stroke="#000" strokeWidth={10} paintOrder="stroke" opacity={lerp(t, 51.0, 51.3, 0, 1) * lerp(t, 53.4, 53.6, 1, 0)}>600 SOLDIERS</text>
      </g>
      <Stamp t={t} at={55.3} x={540} y={480} text="OPERATION RED DAWN" size={80} rot={-5} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// S14 56.19–59.41: Wolverine One: empty. Wolverine Two: empty.
const Room: React.FC<{ t: number; t0: number; second?: boolean }> = ({ t, t0, second }) => (
  <Cam z={lerp(t, t0, t0 + 1.6, 1.0, 1.1)} cy={1100}>
    <rect width={W} height={H} fill={second ? "#232a3f" : "#2a2f45"} />
    <rect x={60} y={200} width={960} height={1450} fill={second ? "#3b4256" : "#454a5e"} stroke={INK} strokeWidth={8} />
    <rect x={second ? 160 : 520} y={520} width={380} height={1130} fill="#0d0c14" stroke={INK} strokeWidth={8} />
    <path d={second ? "M 540 520 L 620 480 L 620 1690 L 540 1650 Z" : "M 520 520 L 440 480 L 440 1690 L 520 1650 Z"} fill="#4a5a4a" stroke={INK} strokeWidth={8} />
    <Beam x={second ? 520 : 560} y={1180} angle={second ? 170 : 10} len={360} spread={30} id={`r14${second ? 2 : 1}`} />
    <SoldierAt x={second ? 760 : 320} y={1760} h={980} flip={!!second} kind="rifleman" skin={second ? "dark" : "light"} mood="neutral" light blink={blinkAt(t, second ? 7 : 1)} look={second ? -0.8 : 0.8} />
  </Cam>
);
const S14: React.FC = () => {
  const t = useT(56.19);
  const second = t >= 57.7;
  return (
    <Stage>
      <Room t={t} t0={second ? 57.7 : 56.19} second={second} />
      <g transform="translate(540 330)">
        <rect x={-230} y={-50} width={460} height={76} rx={8} fill="#1d1512" />
        <text y={12} textAnchor="middle" fontFamily={FONT_EN} fontSize={56} fill="#ffd34d">{second ? "WOLVERINE 2" : "WOLVERINE 1"}</text>
      </g>
      {!second && <Stamp t={t} at={57.35} x={540} y={520} text="EMPTY" size={110} />}
      {second && <Stamp t={t} at={58.9} x={540} y={520} text="EMPTY" size={110} rot={6} />}
      <Vignette o={0.6} />
    </Stage>
  );
};

// S15 59.41–64.05: between the farms a soldier brushes away dirt (walks right, forward) — and finds a hatch
const S15: React.FC = () => {
  const t = useT(59.41);
  if (t > 63.35) {
    return (
      <Stage>
        <rect width={W} height={H} fill="#3a4062" />
        {Array.from({ length: 30 }, (_, i) => <ellipse key={i} cx={(i * 197) % W} cy={(i * 311) % H} rx={14} ry={8} fill="#2a2f4d" />)}
        <Cam z={lerp(t, 63.35, 64.05, 1.0, 1.1)}>
          <g transform="translate(540 1000) rotate(-12)">
            <rect x={-330} y={-230} width={660} height={460} rx={10} fill="#5a3a24" stroke={INK} strokeWidth={10} />
            {[-165, 0, 165].map((x) => <path key={x} d={`M ${x} -230 V 230`} stroke="#3d2716" strokeWidth={10} />)}
            <circle r={40} fill="none" stroke="#2a1a10" strokeWidth={12} />
          </g>
          <Beam x={1100} y={300} angle={128} len={1100} spread={24} id="s15b1" o={0.8} />
          <Beam x={-60} y={500} angle={30} len={900} spread={20} id="s15b2" o={0.6} />
        </Cam>
        <Stamp t={t} at={63.5} x={540} y={420} text="THE HATCH" size={90} rot={-4} color="#ffd34d" />
        <Vignette o={0.5} />
      </Stage>
    );
  }
  const walk = lerp(t, 59.41, 61.6, 0, 1);
  const brush = t > 61.8 ? Math.sin(t * 16) * 18 : 0;
  const dirt = lerp(t, 61.9, 63.2, 1, 0);
  return (
    <Stage>
      <Cam z={lerp(t, 59.41, 63.35, 1.0, 1.25)} cx={560} cy={1450}>
        <Backdrop mood="night" horizon={950} id="s15" />
        {[[100, 950, 0.7], [380, 930, 0.55], [760, 940, 0.65], [1000, 950, 0.85]].map(([x, y, s], i) => <Palm key={i} x={x} y={y} s={s} mood="night" />)}
        <Farmhouse x={140} y={1080} s={0.5} mood="night" />
        <Farmhouse x={960} y={1060} s={0.45} mood="night" />
        <rect x={470} y={1440} width={200} height={34} rx={4} fill="#6b4a2a" stroke={INK} strokeWidth={4} />
        <path d="M 440 1460 q 70 -36 160 -10 q 60 16 110 -2 q 20 26 -30 40 q -130 26 -240 -2 q -30 -12 0 -26 Z" fill="#a58a52" stroke={INK} strokeWidth={4} opacity={dirt} />
        <Beam x={330 + walk * 120} y={1300} angle={30} len={340} spread={26} id="s15" />
        <SoldierAt x={180 + walk * 150 + brush} y={1520} h={560} kind="rifleman" skin="light" mood={t > 62.9 ? "surprised" : "neutral"} light look={0.6} />
      </Cam>
      <Vignette o={0.55} />
    </Stage>
  );
};

// S16 64.05–71.73: inside — a hole just big enough to lie down in; the man, the pistol, the cash
const S16: React.FC = () => {
  const t = useT(64.05);
  if (t < 67.0) {
    return (
      <Stage>
        <Cam z={lerp(t, 64.05, 67.0, 1.35, 1.55)} cx={540} cy={1650}>
          <Backdrop mood="night" horizon={800} id="s16a" />
          <Hideout y={1330} mood="night" id="s16a" />
        </Cam>
        <g transform="translate(540 430)" opacity={lerp(t, 65.0, 65.4, 0, 1)}>
          <text textAnchor="middle" fontFamily={FONT_EN} fontSize={92} fill="#fff6d8" stroke="#000" strokeWidth={9} paintOrder="stroke">THE SPIDER HOLE</text>
          <text y={64} textAnchor="middle" fontFamily={FONT_TYPE} fontSize={38} fill="#fff6d8">ROOM TO LIE DOWN. NOTHING MORE.</text>
        </g>
        <Vignette o={0.55} />
      </Stage>
    );
  }
  const shot = t < 67.95 ? 0 : t < 68.75 ? 1 : 2;
  const cash = Math.round(lerp(t, 69.0, 70.6, 0, 750));
  return (
    <Stage>
      <rect width={W} height={H} fill="#c79b5e" />
      {Array.from({ length: 50 }, (_, i) => <circle key={i} cx={(i * 211) % W} cy={(i * 397) % H} r={6 + (i % 4) * 2} fill={i % 2 ? "#b58648" : "#d8b073"} />)}
      <rect width={W} height={H} fill="#000" opacity={0.2} />
      {shot === 0 && (
        <Cam z={lerp(t, 67.0, 67.95, 1.0, 1.06)} cy={900}>
          <g transform="translate(540 1500)"><Saddam variant="captured" mood="neutral" height={2100} blink={blinkAt(t, 3)} look={0.3} style={{ transform: "translate(-525px,-1700px)" }} /></g>
        </Cam>
      )}
      {shot === 1 && <Cam z={lerp(t, 67.95, 68.75, 1.0, 1.1)}><Pistol x={330} y={1060} s={4.2} rot={-8} /></Cam>}
      {shot === 2 && (
        <>
          <Cam z={lerp(t, 68.75, 71.73, 1.0, 1.1)}>
            <Cash x={330} y={1250} s={3.2} />
            <path d="M 260 1300 h 560" stroke="#a87a42" strokeWidth={8} />
          </Cam>
          <text x={540} y={520} textAnchor="middle" fontFamily={FONT_EN} fontSize={140} fill="#bff0b4" stroke="#000" strokeWidth={10} paintOrder="stroke">${cash},000</text>
        </>
      )}
      <Vignette o={0.55} />
    </Stage>
  );
};

// S17 71.73–73.94: the DNA test — two samples, a spinning helix, MATCH
const Helix: React.FC<{ x: number; y: number; t: number; h: number }> = ({ x, y, t, h }) => (
  <g transform={`translate(${x} ${y})`}>
    {Array.from({ length: 22 }, (_, i) => {
      const yy = -h / 2 + (i * h) / 21;
      const ph = i * 0.55 + t * 3;
      const a = Math.sin(ph) * 110, b = -a;
      const front = Math.cos(ph) > 0;
      return (
        <g key={i}>
          <path d={`M ${a} ${yy} L ${b} ${yy}`} stroke={i % 2 ? "#5ad1c2" : "#f2b84b"} strokeWidth={8} opacity={0.75} />
          <circle cx={a} cy={yy} r={14} fill={front ? "#7fd6ff" : "#3b6f8f"} stroke={INK} strokeWidth={3} />
          <circle cx={b} cy={yy} r={14} fill={front ? "#3b6f8f" : "#7fd6ff"} stroke={INK} strokeWidth={3} />
        </g>
      );
    })}
  </g>
);
const S17: React.FC = () => {
  const t = useT(71.73);
  const bands = (seed: number) => Array.from({ length: 14 }, (_, i) => [(i * 61 + 30) % 600, 12 + ((i * 7 + seed) % 3) * 8]);
  const fill = lerp(t, 72.0, 73.1, 0, 1);
  return (
    <Stage>
      <rect width={W} height={H} fill="#0f1a22" />
      {Array.from({ length: 24 }, (_, i) => <path key={i} d={`M 0 ${i * 80} H ${W}`} stroke="#14232e" strokeWidth={2} />)}
      <Cam z={lerp(t, 71.73, 73.94, 1.0, 1.06)} cy={1000}>
        <Helix x={540} y={760} t={t} h={560} />
        {[0, 1].map((k) => (
          <g key={k} transform={`translate(${290 + k * 500} 1140)`}>
            <rect x={-150} y={0} width={300} height={640} rx={12} fill="#16252f" stroke="#5ad1c2" strokeWidth={4} />
            <text x={0} y={-20} textAnchor="middle" fontFamily={FONT_TYPE} fontSize={36} fill="#cfe9e4">{k ? "SAMPLE B" : "SAMPLE A"}</text>
            {bands(0).map(([y, w], i) => (y as number) < 600 * fill && <rect key={i} x={-110} y={20 + (y as number)} width={220} height={w as number} fill="#5ad1c2" opacity={0.9} />)}
          </g>
        ))}
      </Cam>
      <Stamp t={t} at={73.2} x={540} y={420} text="MATCH" size={120} color="#4fe07a" rot={-6} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// S18 73.94–78.42: Baghdad, Dec 14 2003 — the press conference: "Ladies and gentlemen, we got him."
const flashAt = (t: number, i: number) => { const k = (t * 30 + i * 53) % (23 + (i % 5) * 7); return k < 3 ? 1 - k / 3 : 0; };
const S18: React.FC = () => {
  const t = useT(73.94);
  const close = lerp(t, 76.4, 76.8, 0, 1);
  const talk = t > 76.5 && t < 78.3 ? talkAt(t) : 0;
  const flashes = t > 77.6 ? 1 : 0.5;
  return (
    <Stage>
      <Cam z={lerp(t, 73.94, 76.4, 1.0, 1.1) + close * 0.7} cy={lerp(t, 73.94, 76.8, 1150, 780)}>
        <rect width={W} height={H} fill="#22324a" />
        {Array.from({ length: 14 }, (_, i) => <rect key={i} x={i * 80} y={0} width={40} height={H} fill="#28394f" />)}
        <Place x={540} y={1560} h={1100}><Bremer height={1100} talk={talk} smile={t > 77.8 ? 1 : 0.2} blink={blinkAt(t, 3)} look={0.1} /></Place>
        {[-90, -50, -10, 30, 70, 100].map((dx, i) => (
          <g key={i}>
            <path d={`M ${540 + dx} 1250 L ${540 + dx * 0.4} 1190`} stroke="#222" strokeWidth={7} />
            <rect x={540 + dx * 0.4 - 16} y={1150 - (i % 3) * 8} width={32} height={46} rx={14} fill={["#333", "#c0392b", "#1f5fa8", "#444", "#e0b030", "#2a2a2a"][i]} stroke={INK} strokeWidth={4} />
          </g>
        ))}
        <path d="M 330 1250 H 750 L 720 1700 H 360 Z" fill="#5a3d26" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        <rect x={310} y={1230} width={460} height={40} rx={8} fill="#6d4a2e" stroke={INK} strokeWidth={7} />
        {Array.from({ length: 7 }, (_, i) => {
          const x = 70 + i * 160 + (i % 2) * 30;
          const y = 1780 + (i % 3) * 40;
          const f = flashes * flashAt(t, i);
          return (
            <g key={i}>
              <path d={`M ${x - 110} 1920 Q ${x - 100} ${y + 40} ${x} ${y + 30} Q ${x + 100} ${y + 40} ${x + 110} 1920 Z`} fill="#0b0f18" />
              <circle cx={x} cy={y - 30} r={56} fill="#0b0f18" />
              <g transform={`translate(${x + (i % 2 ? 40 : -60)} ${y - 150}) rotate(${(i % 3 - 1) * 8})`}>
                <rect x={-46} y={-30} width={92} height={60} rx={10} fill="#141a24" stroke="#2a3140" strokeWidth={4} />
                <circle r={18} fill="#0a0d14" stroke="#3a4256" strokeWidth={4} />
                {f > 0 && <circle cx={27} cy={-38} r={40 + f * 90} fill="#fff" opacity={f} />}
              </g>
            </g>
          );
        })}
        <rect width={W} height={H} fill="#fff" opacity={flashes * 0.2 * Math.max(...[0, 1, 2, 3, 4, 5, 6].map((i) => flashAt(t, i)))} />
      </Cam>
      <Typed t={t} at={74.0} x={540} y={380} text="BAGHDAD · DECEMBER 14, 2003" size={42} color="#e8dcb8" />
      <Vignette o={0.4} />
    </Stage>
  );
};

// S19 78.42–end: forty-four years later — the map: 1959 crossing and the 2003 capture, a few hundred meters apart
const S19: React.FC = () => {
  const t = useT(78.42);
  const swimPath = lerp(t, 79.6, 80.4, 0, 1);
  const pin1 = lerp(t, 79.7, 80.1, 0, 1);
  const pin2 = lerp(t, 81.0, 81.4, 0, 1);
  const dist = lerp(t, 81.8, 82.7, 0, 1);
  const P1 = [380, 900], P2 = [620, 1220];
  const Pin: React.FC<{ x: number; y: number; k: number; color: string; label: string }> = ({ x, y, k, color, label }) => k > 0 ? (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <path d="M 0 0 C -10 -24 -34 -40 -34 -64 A 34 34 0 1 1 34 -64 C 34 -40 10 -24 0 0 Z" fill={color} stroke={INK} strokeWidth={6} />
      <circle cx={0} cy={-64} r={13} fill="#fff" stroke={INK} strokeWidth={4} />
      <g transform="translate(0 -128)">
        <rect x={-74} y={-34} width={148} height={60} rx={12} fill="#fff" stroke={INK} strokeWidth={5} />
        <text x={0} y={12} textAnchor="middle" fontFamily={FONT_EN} fontSize={42} fill={INK}>{label}</text>
      </g>
    </g>
  ) : null;
  return (
    <Stage>
      <rect width={W} height={H} fill="#2c3430" />
      <Cam z={lerp(t, 78.42, 84.3, 1.0, 1.08)} cy={1000}>
        <rect x={50} y={560} width={980} height={1200} rx={18} fill="#e9eee6" stroke={INK} strokeWidth={8} />
        {Array.from({ length: 11 }, (_, i) => <path key={`v${i}`} d={`M ${50 + i * 98} 560 V 1760`} stroke="#cfd9cf" strokeWidth={2} />)}
        {Array.from({ length: 13 }, (_, i) => <path key={`h${i}`} d={`M 50 ${560 + i * 98} H 1030`} stroke="#cfd9cf" strokeWidth={2} />)}
        <path d="M 50 1000 C 250 960 340 1100 520 1060 C 700 1020 820 920 1030 960" stroke="#3a7fb8" strokeWidth={70} fill="none" />
        <path d="M 50 1000 C 250 960 340 1100 520 1060 C 700 1020 820 920 1030 960" stroke="#8cc0e2" strokeWidth={16} fill="none" />
        <text x={880} y={880} textAnchor="middle" fontFamily={FONT_TYPE} fontSize={42} fill="#2f6fae">TIGRIS</text>
        {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={90 + ((i * 137) % 900)} cy={1200 + ((i * 89) % 300)} r={12} fill="#6aa864" />)}
        <rect x={700} y={1240} width={110} height={80} rx={8} fill="#c89a63" stroke={INK} strokeWidth={6} />
        <path d={`M 380 900 L ${380 + swimPath * 30} ${900 + swimPath * 300}`} stroke="#1d4f8a" strokeWidth={8} strokeDasharray="4 18" strokeLinecap="round" fill="none" />
        <Pin x={P1[0]} y={P1[1]} k={pin1} color="#3a86ff" label="1959" />
        {dist > 0 && (
          <g opacity={dist}>
            <path d={`M ${P1[0]} ${P1[1]} L ${P1[0] + (P2[0] - P1[0]) * dist} ${P1[1] + (P2[1] - P1[1]) * dist}`} stroke="#d8322a" strokeWidth={8} strokeDasharray="22 14" strokeLinecap="round" />
            <g transform={`translate(${(P1[0] + P2[0]) / 2 - 190} ${(P1[1] + P2[1]) / 2 + 40})`}>
              <rect x={-190} y={-38} width={380} height={66} rx={12} fill="#d8322a" stroke={INK} strokeWidth={5} />
              <text x={0} y={12} textAnchor="middle" fontFamily={FONT_EN} fontSize={38} fill="#fff">A FEW HUNDRED METERS</text>
            </g>
          </g>
        )}
        <Pin x={P2[0]} y={P2[1]} k={pin2} color="#d8322a" label="2003" />
      </Cam>
      <g transform="translate(540 400)">
        <text textAnchor="middle" fontFamily={FONT_EN} fontSize={130} fill="#fff6d8" stroke="#000" strokeWidth={10} paintOrder="stroke" opacity={lerp(t, 78.45, 78.75, 0, 1)}>44 YEARS</text>
      </g>
      <Vignette o={0.5} />
    </Stage>
  );
};

const SCENES: [number, number, React.FC][] = [
  [0, 5.49, H1], [5.49, 8.63, H2], [8.63, 11.59, S3], [11.59, 15.65, S4], [15.65, 21.8, S5], [21.8, 24.91, S6],
  [24.91, 27.0, S7], [27.0, 33.42, S8], [33.42, 37.77, S9], [37.77, 41.26, S10], [41.26, 44.1, S11], [44.1, 49.73, S12],
  [49.73, 56.19, S13], [56.19, 59.41, S14], [59.41, 64.05, S15], [64.05, 71.73, S16], [71.73, 73.94, S17], [73.94, 78.42, S18],
  [78.42, AUDIO_LEN + TAIL, S19],
];

// top-left case-file stamp: place and date for each stretch
const STAMPS: [number, string][] = [
  [0, "AD-DAWR, IRAQ · DEC 13, 2003"], [8.63, "BAGHDAD · 1979–2003"], [11.59, "IRAQ · SPRING 2003"], [15.65, "IRAQ · APRIL 2003"],
  [21.8, "JULY 2003"], [24.91, "FLASHBACK · 1959"], [33.42, "TIKRIT REGION · 2003"], [44.1, "OPERATION RED DAWN"], [73.94, "BAGHDAD · DEC 14, 2003"],
  [78.42, "THE TIGRIS"],
];

// ─────────────────────────────── captions: 1–3 words, uppercase Oswald; the key word in black on a yellow box
type Chunk = { a: number; b: number; words: string[]; key: number };
const clean = (w: string) => w.replace(/["“”]/g, "");
const mkChunks = (WS: [number, number, string][]): Chunk[] => {
  const out: Chunk[] = [];
  let cur: [number, number, string][] = [];
  const flush = () => {
    if (!cur.length) return;
    const words = cur.map((w) => clean(w[2]));
    const key = words.reduce((k, w, i) => (w.replace(/[^A-Za-z0-9]/g, "").length > words[k].replace(/[^A-Za-z0-9]/g, "").length ? i : k), 0);
    out.push({ a: cur[0][0], b: cur[cur.length - 1][1], words, key });
    cur = [];
  };
  for (const w of WS) {
    cur.push(w);
    const punct = /[,.:;!?]"?$/.test(w[2]);
    if (punct || cur.length >= 3 || w[1] - cur[0][0] > 1.0 || cur.map((x) => x[2]).join(" ").length > 15) flush();
  }
  flush();
  return out.map((c, i) => ({ ...c, b: i + 1 < out.length ? Math.min(out[i + 1].a, c.b + 0.7) : c.b + 0.6 }));
};
const CHUNKS: Chunk[] = mkChunks(WORDS);

// stretches where the action sits at the bottom of the frame: captions move to the middle there
const MID_CAPTIONS: [number, number][] = [[59.41, 63.35], [64.05, 67.0], [33.42, 36.6]];

const Captions: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const c = CHUNKS.find((k) => t >= k.a && t < k.b);
  if (!c) return null;
  const s = interpolate(t - c.a, [0, 0.1], [0.88, 1], { extrapolateRight: "clamp" });
  const mid = MID_CAPTIONS.some(([a, b]) => c.a >= a && c.a < b);
  return (
    <AbsoluteFill style={{ justifyContent: mid ? "center" : "flex-end", alignItems: "center", paddingBottom: mid ? 0 : 280 }}>
      <div style={{ fontFamily: FONT_EN, fontSize: 78, lineHeight: 1.15, textAlign: "center", whiteSpace: "nowrap", textTransform: "uppercase", letterSpacing: 1,
        transform: `scale(${s})`, WebkitTextStroke: "10px #000", paintOrder: "stroke fill", textShadow: "0 6px 0 rgba(0,0,0,0.35)" }}>
        {c.words.map((w, i) => (
          <span key={i} style={i === c.key
            ? { color: "#111", background: "#ffd34d", WebkitTextStroke: "0px", padding: "0 14px", borderRadius: 10, margin: "0 6px", boxShadow: "0 6px 0 rgba(0,0,0,0.35)" }
            : { color: "#fff", margin: "0 6px" }}>{w}</span>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// the case-file grade on top of everything: cool shadows, warm highlights, film grain, thin frame
const Grade: React.FC<{ stamps?: [number, string][]; until?: number }> = ({ stamps = STAMPS, until = 1e9 }) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t >= until) return null;
  const st = [...stamps].reverse().find(([a]) => t >= a);
  const sinceSt = st ? t - st[0] : 0;
  const n = st ? Math.min(st[1].length, Math.floor(sinceSt * 30)) : 0;
  return (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,60,80,0.22) 0%, rgba(0,0,0,0) 45%, rgba(120,70,20,0.16) 100%)", mixBlendMode: "soft-light" }} />
      <AbsoluteFill>
        <svg width={W} height={H} style={{ opacity: 0.09, mixBlendMode: "overlay" }}>
          <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency={0.85} numOctaves={2} seed={f % 9} /><feColorMatrix type="saturate" values="0" /></filter>
          <rect width={W} height={H} filter="url(#grain)" />
        </svg>
      </AbsoluteFill>
      <AbsoluteFill style={{ border: "3px solid rgba(240,230,200,0.25)", margin: 28, borderRadius: 6 }} />
      {st && (
        <div style={{ position: "absolute", left: 56, top: 150, fontFamily: FONT_TYPE, fontSize: 32, color: "#f3ead2", letterSpacing: 1,
          background: "rgba(0,0,0,0.45)", padding: "6px 16px", borderLeft: "6px solid #d8322a", opacity: Math.min(1, sinceSt * 4) }}>
          {st[1].slice(0, n)}
        </div>
      )}
      <div style={{ position: "absolute", right: 56, top: 158, display: "flex", alignItems: "center", gap: 10, fontFamily: FONT_TYPE, fontSize: 28, color: "#f3ead2" }}>
        <div style={{ width: 16, height: 16, borderRadius: 8, background: "#d8322a", opacity: Math.floor(t * 2) % 2 ? 1 : 0.3 }} />
        CASE FILE
      </div>
    </>
  );
};

export const V18: React.FC<{ withAudio: boolean }> = ({ withAudio }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => (
      <Sequence key={i} from={fr(a)} durationInFrames={fr(b) - fr(a)}><C /></Sequence>
    ))}
    <Grade />
    <Captions />
    {withAudio && <Audio src={staticFile("vo18/narration.mp3")} />}
  </AbsoluteFill>
);

// ══════════════════════════════════════════════════════════════════════════════════════════════════════════════
// YouTube re-cut (V18-YT): the 1959 swim is told at the end, right before "Forty-four years after he swam…", as in
// the Persian version; "He had disappeared like this once before." is dropped. Scenes keep their own clocks
// (narration.mp3 time) and are placed where their audio now plays. Captions in the house style (white words, the
// key word in yellow, black outline, no box). A "TheClippedHistory" tag shows top-left 5 s on / 5 s off. Ends on
// a subscribe card with its own narrated line.
const newT = (old: number) => {
  for (const [a, b, n] of SEGS) if (old >= a - 1e-6 && old < b - 1e-6) return n + old - a;
  for (const [a, b, n] of SEGS) if (Math.abs(old - b) < 1e-6) return n + b - a;
  return -1;
};
const SCENES2: [number, number, React.FC][] = [
  [0, 5.49, H1], [5.49, 8.63, H2], [8.63, 11.59, S3], [11.59, 15.65, S4], [15.65, 21.8, S5], [21.8, 24.8, S6],
  [33.32, 37.77, S9], [37.77, 41.26, S10], [41.26, 44.1, S11], [44.1, 49.73, S12], [49.73, 56.19, S13], [56.19, 59.41, S14],
  [59.41, 64.05, S15], [64.05, 71.73, S16], [71.73, 73.94, S17], [73.94, 78.28, S18],
  [26.93, 33.32, S8], [78.28, AUDIO_LEN, S19],
];
const END_AT = newT(AUDIO_LEN);
export const V18YT_FRAMES = fr(AUDIO_LEN2);
const STAMPS2: [number, string][] = [
  [0, "AD-DAWR, IRAQ · DEC 13, 2003"], [newT(8.63), "BAGHDAD · 1979–2003"], [newT(11.59), "IRAQ · SPRING 2003"], [newT(15.65), "IRAQ · APRIL 2003"],
  [newT(21.8), "JULY 2003"], [newT(33.32), "TIKRIT REGION · 2003"], [newT(44.1), "OPERATION RED DAWN"], [newT(73.94), "BAGHDAD · DEC 14, 2003"],
  [newT(26.93), "FLASHBACK · 1959"], [newT(78.28), "THE TIGRIS"],
];
const MID2: [number, number][] = [[newT(59.41), newT(63.35)], [newT(64.05), newT(67.0)], [newT(33.42), newT(36.6)]];
const CHUNKS2 = mkChunks(WORDS2);
const Captions2: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const c = CHUNKS2.find((k) => t >= k.a && t < k.b);
  if (!c) return null;
  const s = interpolate(t - c.a, [0, 0.12], [0.86, 1], { extrapolateRight: "clamp" });
  const mid = MID2.some(([a, b]) => c.a >= a && c.a < b);
  return (
    <AbsoluteFill style={{ justifyContent: mid ? "center" : "flex-end", alignItems: "center", paddingBottom: mid ? 0 : 300 }}>
      <div style={{ fontFamily: FONT_EN, fontSize: 76, lineHeight: 1.15, textAlign: "center", whiteSpace: "nowrap", textTransform: "uppercase", letterSpacing: 1,
        transform: `scale(${s})`, WebkitTextStroke: "11px #000", paintOrder: "stroke fill", textShadow: "0 6px 0 rgba(0,0,0,0.4)" }}>
        {c.words.map((w, i) => <span key={i} style={{ color: i === c.key ? "#ffcc33" : "#ffffff" }}>{w}{i < c.words.length - 1 ? " " : ""}</span>)}
      </div>
    </AbsoluteFill>
  );
};
const YtIcon: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <svg width={68 * s} height={48 * s} viewBox="0 0 68 48"><rect x={0} y={0} width={68} height={48} rx={13} fill="#ff0000" /><path d="M 27 14 L 46 24 L 27 34 Z" fill="#fff" /></svg>
);
// channel tag: top-left, 5 s on, 5 s off
const ChannelTag: React.FC<{ until: number }> = ({ until }) => {
  const t = useCurrentFrame() / FPS;
  if (t >= until) return null;
  const ph = t % 10, o = ph < 5 ? Math.min(1, ph / 0.3, (5 - ph) / 0.3) : 0;
  if (o <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 50, top: 66, opacity: o, display: "flex", alignItems: "center", gap: 12, background: "rgba(0,0,0,0.5)",
      padding: "8px 18px 8px 12px", borderRadius: 40, fontFamily: FONT_EN, fontSize: 34, color: "#fff", letterSpacing: 0.5 }}>
      <YtIcon s={0.62} />TheClippedHistory
    </div>
  );
};
// end card: the YouTube logo, the channel name and a subscribe button that gets clicked on "subscribe"
const SubCard: React.FC = () => {
  const f = useCurrentFrame();
  const t = END_AT + f / FPS;
  const wSub = WORDS2.find((w) => w[2] === "subscribe")?.[0] ?? SUB_AT + 1.4;
  const inK = interpolate(t, [END_AT, END_AT + 0.4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
  const click = t >= wSub + 0.25;
  const press = interpolate(t, [wSub + 0.15, wSub + 0.25, wSub + 0.4], [1, 0.9, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const hx = interpolate(t, [wSub - 0.5, wSub + 0.2], [900, 470], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
  const hy = interpolate(t, [wSub - 0.5, wSub + 0.2], [1700, 1190], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
  const bell = click ? Math.sin((t - wSub - 0.3) * 30) * 18 * Math.max(0, 1 - (t - wSub - 0.3) * 1.5) : 0;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 42%, #2a2e36 0%, #121418 60%, #08090b 100%)", alignItems: "center" }}>
      <div style={{ position: "absolute", top: 520, transform: `scale(${0.6 + 0.4 * inK})`, opacity: inK, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ width: 300, height: 300, borderRadius: 150, background: "#1d2026", border: "8px solid #ff0000", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 80px rgba(255,0,0,0.35)" }}>
          <YtIcon s={2.9} />
        </div>
        <div style={{ marginTop: 50, fontFamily: FONT_EN, fontSize: 84, color: "#fff", letterSpacing: 1 }}>TheClippedHistory</div>
        <div style={{ marginTop: 6, fontFamily: FONT_TYPE, fontSize: 38, color: "#b8bcc4" }}>@TheClippedHistory · History in minutes</div>
        <div style={{ marginTop: 70, display: "flex", alignItems: "center", gap: 26, transform: `scale(${press})` }}>
          <div style={{ fontFamily: FONT_EN, fontSize: 64, letterSpacing: 2, padding: "22px 64px", borderRadius: 60, color: click ? "#d8d8d8" : "#fff", background: click ? "#3a3d44" : "#ff0000",
            boxShadow: click ? "none" : "0 8px 30px rgba(255,0,0,0.45)" }}>{click ? "SUBSCRIBED" : "SUBSCRIBE"}</div>
          <svg width={86} height={86} viewBox="0 0 40 40" style={{ transform: `rotate(${bell}deg)`, opacity: click ? 1 : 0.35 }}>
            <path d="M 20 5 C 13 5 10 10 10 16 V 24 L 6 29 H 34 L 30 24 V 16 C 30 10 27 5 20 5 Z" fill="#fff" /><circle cx={20} cy={33} r={4} fill="#fff" />
          </svg>
        </div>
      </div>
      <svg width={120} height={140} viewBox="0 0 60 70" style={{ position: "absolute", left: hx, top: hy, opacity: t > wSub - 0.5 && t < wSub + 1.6 ? 1 : 0 }}>
        <path d="M 18 4 C 18 0 26 0 26 4 V 30 C 26 26 34 26 34 30 C 34 26 42 26 42 31 C 42 27 50 27 50 32 V 50 C 50 62 42 68 32 68 C 22 68 16 62 10 52 L 4 40 C 2 36 8 32 12 36 L 18 44 Z" fill="#fff" stroke="#000" strokeWidth={3} strokeLinejoin="round" />
      </svg>
    </AbsoluteFill>
  );
};
export const V18YT: React.FC<{ withAudio: boolean }> = ({ withAudio }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES2.map(([a, b, C], i) => {
      const n = newT(a), from = fr(n), dur = fr(n + (b - a)) - from;
      return <Sequence key={i} from={from} durationInFrames={dur}><SceneT0.Provider value={a}><C /></SceneT0.Provider></Sequence>;
    })}
    <Grade stamps={STAMPS2} until={END_AT} />
    <Sequence from={fr(END_AT)}><SubCard /></Sequence>
    <Captions2 />
    <ChannelTag until={END_AT} />
    {withAudio && <Audio src={staticFile("vo18/narration-yt2.mp3")} />}
  </AbsoluteFill>
);
