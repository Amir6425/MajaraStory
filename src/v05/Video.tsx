import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONT_NUM, FONT_TEXT } from "../fonts";
import { Ceausescu, Dej, Elena, Official, RomaniaFlag, Romanian } from "../characters/RomaniaCast";
import { Bashar } from "../characters/SyriaCast";
import { Saddam } from "../characters/Saddam";
import { Gaddafi } from "../characters/Gaddafi";
import { HAMDEL_WM, HamdelWatermark } from "../sponsor/HamdelWatermark";
import { Place } from "../v01/props";
import { MajaraLogo } from "../v02/Video";
import { Snow } from "../v04/props";
import { Facade, Mics, Placard } from "./Preview";
import {
  Bars, Blocks, Boot, Bulldozer, CalPage, Carpathians, Church, Clock, Coupon, Dacia, Diploma, EmptyShop, Fence, Heli, INK,
  OldHouse, OldTV, Palace, Rails, Recorder, Static, Train, Typewriter, VillageHouse, WellSweep,
} from "./props";
import { AUDIO_LEN, WORDS } from "./words";

// Video 05 — the fall of Nicolae Ceaușescu (Persian narration, voice: Peyman, same as the Saddam video).
// 1080x1920, 30 fps. All times are seconds of public/vo5/narration.mp3; word i starts at WORDS[i][0].
const W = 1080, H = 1920;
const FPS = 30;
const TAIL = 1.5;
export const V05_FRAMES = Math.round((AUDIO_LEN + TAIL) * FPS);
const fr = (t: number) => Math.min(V05_FRAMES, Math.round(t * FPS));
const ws = (i: number) => WORDS[i][0];
// a scene cut before word i: in the pause, after the last word has ended, just before the next sentence starts
const cut = (i: number) => (i === 0 ? 0 : Math.max(WORDS[i - 1][1] + 0.05, WORDS[i][0] - 0.08));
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
const Cam: React.FC<{ z: number; cx?: number; cy?: number; dx?: number; dy?: number; children: React.ReactNode }> = ({ z, cx = W / 2, cy = H / 2, dx = 0, dy = 0, children }) => (
  <g transform={`translate(${cx + dx} ${cy + dy}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>
);
const Stage: React.FC<{ children: React.ReactNode; grey?: number; id?: string }> = ({ children, grey = 0, id = "st" }) => (
  <AbsoluteFill>
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      {grey > 0 && <defs><filter id={`g-${id}`}><feColorMatrix type="saturate" values={`${1 - grey}`} /></filter></defs>}
      <g filter={grey > 0 ? `url(#g-${id})` : undefined}>{children}</g>
    </svg>
  </AbsoluteFill>
);
// cold Romanian-winter grade: a little blue-grey in the shadows
const Grade: React.FC<{ o?: number; warm?: boolean }> = ({ o = 0.14, warm }) => (
  <AbsoluteFill style={{ background: warm ? `rgba(120,80,30,${o})` : `rgba(40,60,90,${o})`, mixBlendMode: "multiply" }} />
);
const Vignette: React.FC<{ o?: number }> = ({ o = 0.45 }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,${o}) 100%)` }} />
);
const Flash: React.FC<{ t: number; at: number; d?: number; color?: string }> = ({ t, at, d = 0.25, color = "#fff" }) => {
  const o = t >= at && t < at + d ? 1 - (t - at) / d : 0;
  return o > 0 ? <rect width={W} height={H} fill={color} opacity={o} /> : null;
};
const Txt: React.FC<{ x: number; y: number; s: number; children: React.ReactNode; fill?: string; o?: number; stroke?: string; sw?: number }> = ({ x, y, s, children, fill = INK, o = 1, stroke, sw = 0 }) => (
  <text x={x} y={y} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={s} fill={fill} opacity={o} stroke={stroke} strokeWidth={sw} paintOrder="stroke">{children}</text>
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
const FlagAt: React.FC<{ x: number; y: number; w: number; t: number; hole?: boolean; pole?: boolean; rot?: number }> = ({ x, y, w, t, hole, pole = true, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}><RomaniaFlag w={w} t={t} hole={hole} pole={pole} /></g>
);
const WinterSky: React.FC<{ top?: string; bot?: string; id: string }> = ({ top = "#8a929c", bot = "#c9cac6", id }) => (
  <>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bot} /></linearGradient></defs>
    <rect width={W} height={H} fill={`url(#${id})`} />
    {Array.from({ length: 7 }, (_, i) => <ellipse key={i} cx={(i * 230) % 1200} cy={110 + (i % 3) * 80} rx={280} ry={50} fill="#fff" opacity={0.16} />)}
  </>
);
// a person in a crowd seen from behind (head, hat, shoulders); fist raises an arm; boo shows a shout
const CrowdHead: React.FC<{ x: number; y: number; s: number; i: number; fist?: number; t?: number }> = ({ x, y, s, i, fist = 0, t = 0 }) => {
  const coat = ["#2a2a30", "#3a3028", "#2c3440", "#4a3a2e", "#202024", "#3a3a3a", "#5a2e2a"][i % 7];
  const hat = ["#1a1a1a", "#5a4636", "none", "#2a2a2a", "#7a2a2a"][i % 5];
  const hair = ["#2a2018", "#4a3a2a", "#6a6058", "#1a1410"][i % 4];
  const bob = Math.sin(t * 6 + i) * 3 * fist;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s})`}>
      {fist > 0 && <g transform={`rotate(${(i % 2 ? 1 : -1) * (20 - fist * 10)} ${i % 2 ? 30 : -30} 34)`}><path d={`M ${i % 2 ? 30 : -30} 40 L ${i % 2 ? 40 : -40} ${40 - fist * 90}`} stroke={coat} strokeWidth={16} strokeLinecap="round" /><circle cx={i % 2 ? 40 : -40} cy={40 - fist * 96} r={10} fill="#d8a888" stroke={INK} strokeWidth={3} /></g>}
      <path d="M -46 70 Q -44 22 0 18 Q 44 22 46 70 Z" fill={coat} stroke={INK} strokeWidth={3} />
      <circle cx={0} cy={0} r={22} fill={hair} stroke={INK} strokeWidth={3} />
      {hat !== "none" && <path d={i % 5 === 1 ? "M -24 -4 Q -24 -32 0 -32 Q 24 -32 24 -4 Z" : i % 5 === 4 ? "M -24 -2 Q -26 -26 0 -28 Q 26 -26 24 -2 Z" : "M -22 -6 L -20 -30 L 20 -30 L 22 -6 Z"} fill={hat} stroke={INK} strokeWidth={3} />}
    </g>
  );
};
// TVR live bug, top-left of a broadcast frame
const LiveBug: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={0} y={0} width={110} height={56} rx={8} fill="#f4f2ea" opacity={0.92} />
    <text x={55} y={41} textAnchor="middle" fontFamily={FONT_TEXT} fontWeight={900} fontSize={38} fill="#0b3c9e">TVR</text>
    <rect x={124} y={6} width={190} height={44} rx={6} fill="#c4161c" />
    <circle cx={146} cy={28} r={9} fill="#fff" opacity={Math.sin(t * 6) > 0 ? 1 : 0.3} />
    <text x={232} y={39} textAnchor="middle" fontFamily={FONT_TEXT} fontWeight={900} fontSize={28} fill="#fff">ÎN DIRECT</text>
  </g>
);
// a big TV camera on a tripod (seen from the side, lens toward the balcony)
const TVCamera: React.FC<{ x: number; y: number; s: number; t: number }> = ({ x, y, s, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 0 L -90 260 M 0 0 L 90 260 M 0 0 L 0 270" stroke="#2a2a2a" strokeWidth={14} strokeLinecap="round" />
    <rect x={-150} y={-120} width={260} height={120} rx={14} fill="#3a3c40" stroke={INK} strokeWidth={6} />
    <path d="M -150 -100 L -260 -130 L -260 10 L -150 -20 Z" fill="#2a2a2c" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <ellipse cx={-262} cy={-60} rx={14} ry={70} fill="#5a7a96" stroke={INK} strokeWidth={4} />
    <rect x={40} y={-170} width={100} height={60} rx={8} fill="#2a2a2c" stroke={INK} strokeWidth={5} />
    <text x={-30} y={-48} textAnchor="middle" fontFamily={FONT_TEXT} fontWeight={900} fontSize={34} fill="#d8d8d8">TVR</text>
    <circle cx={90} cy={-140} r={14} fill="#ff2a1a" opacity={Math.sin(t * 6) > 0 ? 1 : 0.35} />
    <path d="M 110 -40 L 200 20" stroke="#2a2a2a" strokeWidth={10} strokeLinecap="round" />
  </g>
);

// ─────────────────────────────────────────────────────────────────────────────
// The square on 21 Dec 1989: the Central Committee building, the balcony, the crowd. boo = how far the booing has spread
// (from the back rows forward), live = TV camera in the foreground.
const SquareWide: React.FC<{ t: number; boo?: number; live?: number }> = ({ t, boo = 0, live = 0 }) => {
  const speaking = boo < 0.3;
  return (
    <g>
      <WinterSky id="sqSky" />
      <Facade x0={-60} y0={300} w={1200} h={900} s={1.1}>
        <At x={350} y={895} h={160}><Official seed={0} glasses blink={blinkAt(t, 4)} /></At>
        <At x={730} y={895} h={160}><Official seed={2} blink={blinkAt(t, 6)} /></At>
        <At x={640} y={895} h={164}><Official seed={1} blink={blinkAt(t, 1)} /></At>
        <At x={448} y={897} h={164}><Elena variant="rally" mood="stern" look={0.6} blink={blinkAt(t, 3)} /></At>
        <At x={540} y={899} h={184}><Ceausescu variant="rally" mood={boo > 0.5 ? "scared" : "stern"} wave={speaking ? 0.32 + Math.sin(t * 2.2) * 0.12 : 0.55} talk={speaking ? talkAt(t) : 0} blink={blinkAt(t, 2)} /></At>
      </Facade>
      <Mics x={540} y={817} s={0.3} />
      {/* portraits and red banners hung on the facade */}
      {[150, 930].map((bx) => <g key={bx}><rect x={bx - 70} y={980} width={140} height={210} fill="#c4161c" stroke={INK} strokeWidth={3} /><text x={bx} y={1110} textAnchor="middle" fontFamily={FONT_TEXT} fontWeight={900} fontSize={22} fill="#f7d116">PCR</text><path d={`M ${bx - 30} 1030 l 30 -20 l 30 20`} stroke="#f7d116" strokeWidth={6} fill="none" /></g>)}
      <rect x={230} y={1205} width={620} height={10} fill="#7a7468" />
      {/* the square */}
      <rect x={0} y={1200} width={W} height={720} fill="#5e5a54" />
      {Array.from({ length: 6 }, (_, row) => Array.from({ length: 15 }, (_, c) => {
        const back = 1 - row / 5; // row 0 = the far back of the crowd
        const f = lin(boo, back * 0.6, back * 0.6 + 0.4, 0, 1);
        return <CrowdHead key={`${row}-${c}`} x={c * 78 - 30 + (row % 2) * 39} y={1235 + row * 112} s={0.62 + row * 0.17} i={row * 15 + c} fist={f} t={t} />;
      }))}
      {/* waving flags and portraits held up; they drop when the booing reaches them */}
      <FlagAt x={80} y={1130} w={190} t={t} />
      <FlagAt x={860} y={1150} w={170} t={t + 1} />
      <g transform={`translate(495 1160) rotate(${Math.sin(t * 2) * 4})`}><rect x={0} y={0} width={130} height={86} fill="#c4161c" stroke={INK} strokeWidth={3} /><path d="M 0 0 V 330" stroke="#6b5236" strokeWidth={8} /></g>
      {[[300, 1350, -4, "portrait", 0.2], [720, 1370, 5, "portrait", 0.4], [540, 1500, 0, "text", 0.7], [180, 1590, -3, "red", 0.9], [890, 1560, 3, "portrait", 0.95]].map(([px, py, r, k, b], i) => {
        const drop = lin(boo, (b as number) * 0.8, (b as number) * 0.8 + 0.2, 0, 1);
        return <g key={i} opacity={1 - drop * 0.9} transform={`translate(0 ${drop * 160})`}><Placard x={px as number} y={(py as number) + Math.sin(t * 3 + i) * 6} s={1.05 + i * 0.05} kind={k as "portrait" | "text" | "red"} rot={(r as number) + Math.sin(t * 2.4 + i) * 3} /></g>;
      })}
      {/* front rows, close */}
      {Array.from({ length: 2 }, (_, row) => Array.from({ length: 8 }, (_, c) => {
        const f = lin(boo, 0.75 + row * 0.1, 1, 0, 1);
        return <CrowdHead key={`f${row}-${c}`} x={c * 150 - 10 + (row % 2) * 70} y={1700 + row * 140} s={1.7 + row * 0.4} i={c + row * 3 + 5} fist={f} t={t} />;
      }))}
      {live > 0 && <g opacity={live} transform={`translate(${(1 - live) * 300} 0)`}><TVCamera x={900} y={1500} s={1.25} t={t} /></g>}
    </g>
  );
};

// the balcony close: Ceaușescu at the microphones, Elena beside him, officials behind
const BalconyClose: React.FC<{ t: number; scared?: number; wave?: number; talk?: number }> = ({ t, scared = 0, wave = 0, talk = 0 }) => (
  <g>
    <WinterSky id="bcSky" />
    <rect x={0} y={200} width={W} height={1300} fill="#cbc2ae" />
    {[60, 380, 700].map((x) => <g key={x}><rect x={x} y={360} width={320} height={820} fill="#3e444c" stroke={INK} strokeWidth={5} /><path d={`M ${x + 160} 360 V 1180 M ${x} 700 H ${x + 320}`} stroke="#8a8e94" strokeWidth={6} /><rect x={x - 20} y={330} width={360} height={36} fill="#ddd5c3" stroke={INK} strokeWidth={4} /></g>)}
    {Array.from({ length: 4 }, (_, i) => <rect key={i} x={20 + i * 320} y={200} width={40} height={1300} fill="#a99f8a" opacity={0.5} />)}
    <At x={110} y={1500} h={1000}><Official seed={0} glasses blink={blinkAt(t, 5)} look={scared > 0.5 ? 0.6 : 0} /></At>
    <At x={970} y={1500} h={1000}><Official seed={1} tone={0.4} blink={blinkAt(t, 7)} look={scared > 0.5 ? -0.6 : 0} /></At>
    <rect width={W} height={H} fill="#000" opacity={0.22} />
    <At x={300} y={1690} h={1150}><Elena variant="rally" mood={scared > 0.5 ? "scared" : "stern"} look={0.6} blink={blinkAt(t, 3)} /></At>
    <At x={620} y={1640} h={1320}><Ceausescu variant="rally" mood={scared > 0.5 ? "scared" : "stern"} wave={wave} talk={talk} blink={scared > 0.5 ? 0 : blinkAt(t, 2)} /></At>
    <Mics x={620} y={1252} s={1.05} />
    <rect x={-20} y={1250} width={1120} height={60} fill="#ddd5c3" stroke={INK} strokeWidth={6} />
    <rect x={-20} y={1310} width={1120} height={620} fill="#cbc2ae" stroke={INK} strokeWidth={6} />
    <path d="M -20 1340 H 1100" stroke="#ddd5c3" strokeWidth={8} />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={20 + i * 190} y={1400} width={150} height={440} fill="none" stroke="#a99f8a" strokeWidth={6} />)}
  </g>
);

// ── S1  0 → «پسرِ»: the hook. He speaks on the balcony, sure of himself… then the picture freezes and greys:
// «چهار روز بعد» — the calendar turns to 25 December.
const S1: React.FC = () => {
  const t = useT();
  const freeze = ws(13) - 0.05;
  const tt = Math.min(t, freeze);
  const grey = lerp(t, freeze, freeze + 0.5, 0, 1);
  return (
    <>
      <Stage grey={grey} id="s1">
        <Cam z={lerp(t, 0, freeze, 1.0, 1.12) + lerp(t, freeze, 7.8, 0, 0.06)} cy={900}>
          <BalconyClose t={tt} wave={0.4 + Math.sin(tt * 2.4) * 0.12} talk={tt < freeze ? talkAt(tt) : 0} />
        </Cam>
        <rect width={W} height={H} fill="#000" opacity={lerp(t, ws(17), ws(19), 0, 0.45)} />
      </Stage>
      <Grade />
      <Stage id="s1b">
        <Badge x={540} y={330} k={pop(t, ws(9))} text="هنوز قدرتمند" bg="#2a3a5a" s={58} rot={-3} />
        <g opacity={fade(t, freeze, freeze + 0.15)}>
          <CalPage x={300} y={560} s={0.8} day="21" month="دسامبر" rot={-6} red={false} />
          <g transform={`translate(0 ${lerp(t, ws(14), ws(16), 0, 0)})`}><CalPage x={760} y={600} s={pop(t, ws(15), 0.4)} day="25" month="دسامبر" rot={5} red /></g>
          <Badge x={540} y={330} k={pop(t, ws(14))} text="۴ روز بعد" s={66} />
        </g>
      </Stage>
      <Vignette o={0.5} />
    </>
  );
};

// ── S2 «پسرِ یه خانواده‌ی فقیرِ روستایی» → village (Scornicești); «نوجوونیش شاگردِ کفاش» → the cobbler's workshop
const S2: React.FC = () => {
  const t = useT();
  const shop = t >= cut(26);
  if (!shop) {
    return (
      <>
        <Stage>
          <defs><linearGradient id="s2sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9aa8b0" /><stop offset="1" stopColor="#e2dccb" /></linearGradient></defs>
          <rect width={W} height={H} fill="url(#s2sky)" />
          <Cam z={lerp(t, 7.8, 10.2, 1.0, 1.1)} cy={1100}>
            <path d="M -50 1000 Q 300 880 600 960 T 1130 940 V 1300 H -50 Z" fill="#7a8a5a" />
            <path d="M -50 1100 Q 400 1040 1130 1080 V 1920 H -50 Z" fill="#8a7a54" />
            {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-50 + i * 140} 1920 L ${300 + i * 60} 1110`} stroke="#6a5a3a" strokeWidth={3} opacity={0.5} />)}
            <VillageHouse x={600} y={1250} s={0.95} />
            <WellSweep x={160} y={1300} s={0.9} t={t} />
            <Fence y={1420} x0={-40} x1={1120} h={110} />
            <At x={760} y={1560} h={420}><Romanian kind="woman" seed={0} blink={blinkAt(t, 1)} /></At>
            <At x={890} y={1570} h={440}><Romanian kind="man" seed={2} blink={blinkAt(t, 4)} /></At>
            <At x={660} y={1580} h={300}><Ceausescu variant="young" mood="neutral" blink={blinkAt(t, 2)} /></At>
          </Cam>
          <Badge x={540} y={330} k={pop(t, ws(22))} text="اسکورنیچشتی، ۱۹۱۸" bg="#5a4630" s={52} rot={-2} />
        </Stage>
        <Grade o={0.1} warm />
        <Vignette o={0.4} />
      </>
    );
  }
  const hit = Math.max(0, Math.sin(t * 9));
  return (
    <>
      <Stage>
        <rect width={W} height={H} fill="#5a4636" />
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M 0 ${200 + i * 120} H ${W}`} stroke="#4a3a2c" strokeWidth={6} />)}
        <path d="M 760 200 L 1080 200 L 1080 900 L 760 900 Z" fill="#8a9aa4" opacity={0.6} />
        <path d="M 760 200 L 380 1600 L 1080 1600 L 1080 200 Z" fill="#f4e2b0" opacity={0.08} />
        {/* boots hanging on the wall */}
        {[[160, 520, "#4a2e1e"], [300, 540, "#2a1e16"], [440, 515, "#5a3a24"], [580, 545, "#3a2a1e"]].map(([bx, by, c], i) => <g key={i}><path d={`M ${bx} 380 V ${(by as number) - 120}`} stroke="#2a1a10" strokeWidth={3} /><Boot x={bx as number} y={by as number} s={0.9} c={c as string} rot={i % 2 ? 4 : -4} /></g>)}
        <Cam z={lerp(t, cut(26), 12.0, 1.04, 1.12)} cy={1200}>
          <At x={540} y={1700} h={1250}><Ceausescu variant="young" mood="neutral" wave={0.2 + hit * 0.35} blink={blinkAt(t, 2)} look={-0.5} /></At>
          {/* bench in front: the boot on the last, nails, the hammer coming down */}
          <rect x={60} y={1380} width={960} height={70} fill="#7a5232" stroke={INK} strokeWidth={6} />
          <rect x={60} y={1450} width={960} height={470} fill="#5a3a22" stroke={INK} strokeWidth={6} />
          <Boot x={420} y={1380} s={1.6} c="#4a2e1e" />
          {[700, 730, 760, 790].map((nx) => <path key={nx} d={`M ${nx} 1376 v -16`} stroke="#8a8e94" strokeWidth={5} />)}
          <g transform={`rotate(${-30 + hit * 30} 330 1100)`}><rect x={300} y={1100} width={20} height={150} fill="#8a6a44" stroke={INK} strokeWidth={3} /><rect x={270} y={1240} width={80} height={36} rx={6} fill="#4a4c52" stroke={INK} strokeWidth={4} /></g>
        </Cam>
        <Badge x={540} y={330} k={pop(t, ws(27))} text="شاگرد کفاش" bg="#5a4630" s={60} rot={2} />
      </Stage>
      <Grade o={0.12} warm />
      <Vignette o={0.55} />
    </>
  );
};

// ── S3 «به حزبِ کمونیست پیوست و چند بار زندانی شد»: under a red flag at night, then the bars come down; the years stamp in
const S3: React.FC = () => {
  const t = useT();
  const bars = lerp(t, ws(40) - 0.1, ws(40) + 0.25, -2100, 0);
  return (
    <>
      <Stage>
        <rect width={W} height={H} fill="#1e1a20" />
        <circle cx={540} cy={700} r={600} fill="#7a1a14" opacity={0.35} />
        <g transform={`translate(560 360) rotate(${Math.sin(t * 2) * 2})`}>
          <path d="M -400 0 V 1000" stroke="#4a3a2a" strokeWidth={14} />
          <path d={`M -400 0 Q -100 ${-30 + Math.sin(t * 3) * 20} 200 0 T 420 10 L 420 380 Q 120 ${400 + Math.sin(t * 3) * 20} -100 380 T -400 360 Z`} fill="#c4161c" stroke={INK} strokeWidth={5} />
          <g transform="translate(-250 60) scale(1.5)" fill="#f7d116">
            <path d="M 40 20 A 46 46 0 1 0 86 74 L 74 70 A 34 34 0 1 1 44 32 Z" />
            <path d="M 28 112 L 34 118 L 84 50 L 78 44 Z" /><path d="M 70 34 L 96 60 L 104 52 L 78 26 Z" />
            <path d="M 112 -6 l 6 13 l 14 1 l -11 9 l 4 14 l -13 -8 l -12 8 l 4 -14 l -11 -9 l 14 -1 Z" />
          </g>
        </g>
        <Cam z={lerp(t, 12, 15.6, 1.0, 1.08)} cy={1300}>
          <At x={540} y={1760} h={1200}><Ceausescu variant="young" mood={t > ws(38) ? "stern" : "neutral"} wave={lerp(t, ws(34), ws(36), 0, 0.85) * (t < ws(38) ? 1 : 0)} blink={blinkAt(t, 2)} /></At>
        </Cam>
        <Badge x={540} y={330} k={pop(t, ws(34))} text="حزب کمونیست" s={60} rot={-2} />
        <g transform={`translate(0 ${bars})`}>
          <rect width={W} height={H} fill="#000" opacity={0.35} />
          <Bars x={-20} y={0} w={1120} h={1920} n={8} />
        </g>
        {[["۱۹۳۳", 220, 620, -8], ["۱۹۳۶", 820, 880, 6], ["۱۹۴۰", 260, 1160, -4]].map(([y, x, yy, r], i) => (
          <g key={i} transform={`translate(${x} ${yy}) rotate(${r}) scale(${pop(t, ws(40) + 0.25 + i * 0.2, 0.25)})`}>
            <rect x={-130} y={-62} width={260} height={110} rx={10} fill="none" stroke="#e23a2a" strokeWidth={8} />
            <Txt x={0} y={22} s={80} fill="#e23a2a">{y}</Txt>
          </g>
        ))}
      </Stage>
      <Vignette o={0.55} />
    </>
  );
};

// ── S4 «همون‌جا با رهبرِ آینده‌ی حزب رفیق شد»: the cell; young Ceaușescu beside Gheorghiu-Dej
const S4: React.FC = () => {
  const t = useT();
  return (
    <>
      <Stage>
        <rect width={W} height={H} fill="#4a4844" />
        {Array.from({ length: 14 }, (_, r) => Array.from({ length: 6 }, (_, c) => <rect key={`${r}${c}`} x={c * 200 - (r % 2) * 100} y={r * 110} width={196} height={106} fill="#55524c" stroke="#3a3834" strokeWidth={4} />))}
        <path d="M 640 260 L 900 260 L 900 560 L 640 560 Z" fill="#c8d0d4" />
        <Bars x={640} y={260} w={260} h={300} n={4} />
        <path d="M 640 560 L 900 560 L 760 1700 L 160 1700 Z" fill="#f4ecd0" opacity={0.12} />
        <rect x={0} y={1560} width={W} height={360} fill="#3a3834" />
        <Cam z={lerp(t, cut(42), 18.3, 1.0, 1.07)} cy={1100}>
          <At x={330} y={1720} h={1200}><Ceausescu variant="young" mood="neutral" look={0.6} blink={blinkAt(t, 2)} /></At>
          <At x={760} y={1740} h={1280}><Dej prison mood={t > ws(47) ? "smile" : "neutral"} look={-0.6} talk={t > ws(43) && t < ws(46) ? talkAt(t) * 0.5 : 0} blink={blinkAt(t, 5)} /></At>
        </Cam>
        <g opacity={fade(t, ws(44), ws(44) + 0.3)}>
          <path d="M 760 560 L 760 470" stroke="#f4ecd0" strokeWidth={4} />
          <Badge x={760} y={420} k={pop(t, ws(44))} text="رهبر آینده" bg="#2a3a5a" s={54} />
        </g>
      </Stage>
      <Grade o={0.18} />
      <Vignette o={0.55} />
    </>
  );
};

// ── S5 «سالِ ۱۹۶۵، وقتی اون رهبر مُرد، حزب چائوشسکو رو جانشینش کرد؛ و ۲۴ سال رهبرِ رومانی موند»
const DejPortrait: React.FC<{ x: number; y: number; k: number; grey: number; ribbon: number }> = ({ x, y, k, grey, ribbon }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <defs><clipPath id="dejP"><rect x={-200} y={-250} width={400} height={500} /></clipPath><filter id="dejG"><feColorMatrix type="saturate" values={`${1 - grey}`} /></filter></defs>
    <rect x={-222} y={-272} width={444} height={544} fill="#8a6234" stroke={INK} strokeWidth={6} />
    <rect x={-208} y={-258} width={416} height={516} fill="#e2c27a" />
    <g clipPath="url(#dejP)" filter="url(#dejG)">
      <rect x={-200} y={-250} width={400} height={500} fill="#8a9aa8" />
      <At x={0} y={520} h={850}><Dej mood="neutral" /></At>
    </g>
    {ribbon > 0 && <g opacity={ribbon}><path d="M 90 -272 L 222 -272 L 222 -140 Z" fill="#111" /><path d="M 110 -272 L 222 -160" stroke="#333" strokeWidth={6} /></g>}
  </g>
) : null;
const S5: React.FC = () => {
  const t = useT();
  const year = Math.round(lin(t, ws(67), ws(71) + 0.3, 1965, 1989));
  const fa = (n: number) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);
  const lead = t >= cut(61) - 0.4;
  return (
    <>
      <Stage>
        <defs><radialGradient id="s5bg" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stopColor="#7a1e1a" /><stop offset="1" stopColor="#2a0e0c" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#s5bg)" />
        {!lead ? (
          <>
            <Txt x={540} y={470} s={190} fill="#f7d116" o={fade(t, ws(49), ws(50))}>۱۹۶۵</Txt>
            <DejPortrait x={540} y={1050} k={pop(t, ws(57), 0.4)} grey={lerp(t, ws(60) - 0.1, ws(60) + 0.4, 0, 1)} ribbon={fade(t, ws(60), ws(60) + 0.25)} />
          </>
        ) : (
          <>
            <FlagAt x={130} y={380} w={820} t={t} pole={false} />
            <Cam z={lerp(t, cut(61) - 0.4, 26, 1.0, 1.08)} cy={1200}>
              <At x={200} y={1700} h={900}><Official seed={1} hat={false} blink={blinkAt(t, 4)} /></At>
              <At x={880} y={1700} h={900}><Official seed={2} hat={false} glasses blink={blinkAt(t, 6)} /></At>
              <At x={540} y={1760} h={1300}><Ceausescu variant="leader" mood={t > ws(66) ? "smile" : "neutral"} wave={lerp(t, ws(62), ws(64), 0, 0.5)} blink={blinkAt(t, 2)} /></At>
              <path d="M 260 1380 L 820 1380 L 780 1920 L 300 1920 Z" fill="#6a3a22" stroke={INK} strokeWidth={6} />
              <circle cx={540} cy={1520} r={60} fill="#d9a520" stroke={INK} strokeWidth={4} />
            </Cam>
            <g opacity={fade(t, ws(66), ws(67))}>
              <rect x={190} y={240} width={700} height={170} rx={30} fill="#000" opacity={0.55} />
              <Txt x={540} y={360} s={110} fill="#fff">{fa(year)}</Txt>
            </g>
            <Badge x={540} y={520} k={pop(t, ws(67) + 0.2)} text="۲۴ سال" s={70} bg="#f7d116" fg={INK} />
          </>
        )}
      </Stage>
      <Vignette o={0.5} />
    </>
  );
};

// ── S6 «کم‌کم به خودش لقب داد: نابغه‌ی کارپات» — the mountains, a giant portrait over a parade
const S6: React.FC = () => {
  const t = useT();
  return (
    <>
      <Stage>
        <WinterSky id="s6sky" top="#7a8ea4" bot="#e8dcc4" />
        <Cam z={lerp(t, cut(72), 29.4, 1.18, 1.0)} cy={900}>
          <Carpathians y={900} />
          <Blocks y={1250} lit={0} c="#9a9890" />
          {/* the giant portrait hung on the block, framed in red */}
          <g transform="translate(540 820)">
            <rect x={-260} y={-330} width={520} height={640} fill="#c4161c" stroke={INK} strokeWidth={8} />
            <rect x={-230} y={-300} width={460} height={580} fill="#e8dcc0" stroke={INK} strokeWidth={5} />
            <defs><clipPath id="s6p"><rect x={-230} y={-300} width={460} height={580} /></clipPath></defs>
            <g clipPath="url(#s6p)"><At x={0} y={610} h={1030}><Ceausescu variant="leader" mood="smile" /></At></g>
          </g>
          <rect x={0} y={1250} width={W} height={700} fill="#6a645a" />
          {Array.from({ length: 5 }, (_, row) => Array.from({ length: 15 }, (_, c) => <CrowdHead key={`${row}-${c}`} x={c * 78 - 30 + (row % 2) * 39} y={1290 + row * 120} s={0.7 + row * 0.2} i={row * 15 + c + 2} fist={0} t={t} />))}
          {[100, 330, 760, 980].map((fx, i) => <FlagAt key={fx} x={fx} y={1180 + (i % 2) * 40} w={150} t={t + i} />)}
        </Cam>
        <g transform={`translate(540 ${330}) scale(${pop(t, ws(77), 0.45)})`}>
          <rect x={-420} y={-90} width={840} height={150} rx={30} fill="#1a1410" opacity={0.75} />
          <Txt x={0} y={30} s={92} fill="#f7c84a" stroke="#5a3a10" sw={4}>نابغه‌ی کارپات</Txt>
        </g>
      </Stage>
      <Grade o={0.08} warm />
      <Vignette o={0.45} />
    </>
  );
};

// ── S7 «زنش، اِلنا، شد نفرِ دومِ کشور؛ با یه مدرکِ دکترای شیمی که همه می‌دونستن واقعی نیست»
const S7: React.FC = () => {
  const t = useT();
  const dip = t >= ws(85) - 0.1;
  return (
    <>
      <Stage>
        <defs><linearGradient id="s7bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a4a3a" /><stop offset="1" stopColor="#2a2018" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#s7bg)" />
        {/* the office: wood panelling, a red velvet curtain, the coat of arms */}
        {Array.from({ length: 6 }, (_, i) => <rect key={i} x={i * 190 - 20} y={200} width={170} height={1200} fill="#6a5038" stroke="#4a3626" strokeWidth={6} />)}
        <path d="M 0 200 L 0 1400 Q 160 900 120 200 Z M 1080 200 L 1080 1400 Q 920 900 960 200 Z" fill="#8a1a18" stroke={INK} strokeWidth={5} />
        <Cam z={lerp(t, cut(79), 35.7, 1.0, 1.1)} cx={dip ? 300 : 540} cy={1100}>
          <At x={760} y={1760} h={1240}><Ceausescu variant="leader" mood="neutral" look={-0.5} blink={blinkAt(t, 2)} /></At>
          <At x={330} y={1790} h={1200}><Elena variant="leader" mood={dip ? "smile" : "neutral"} look={t > ws(91) ? 0.6 : 0} blink={blinkAt(t, 3)} /></At>
        </Cam>
        <Badge x={330} y={330} k={pop(t, ws(82)) * (dip ? 0 : 1)} text="نفر دوم" s={60} />
        {dip && <Diploma x={lerp(t, ws(85) - 0.1, ws(86) + 0.2, 1400, 700)} y={980} s={1.05} rot={-6} q={fade(t, ws(92), ws(93))} />}
      </Stage>
      <Grade o={0.06} warm />
      <Vignette o={0.5} />
    </>
  );
};

// ── S8 «پلیسِ مخفی‌ش همه‌جا گوش داشت؛ حتی ماشین‌تحریرها باید پیشِ پلیس ثبت می‌شدن»
const S8: React.FC = () => {
  const t = useT();
  const tw = t >= cut(100);
  if (tw) {
    return (
      <>
        <Stage>
          <rect width={W} height={H} fill="#3a3630" />
          <rect x={0} y={1300} width={W} height={620} fill="#5a4630" />
          <circle cx={540} cy={900} r={700} fill="#f4dca0" opacity={0.12} />
          <Cam z={lerp(t, cut(100), 40.7, 1.0, 1.1)} cy={1100}>
            <Typewriter x={540} y={1450} s={1.6} tag={pop(t, ws(104), 0.4)} t={t} />
          </Cam>
          <Badge x={540} y={330} k={pop(t, ws(101))} text="ثبت در پلیس" bg="#2a3a5a" s={58} />
        </Stage>
        <Vignette o={0.6} />
      </>
    );
  }
  return (
    <>
      <Stage>
        <rect width={W} height={H} fill="#22252a" />
        {/* the flat above: a lit window with a family talking */}
        <rect x={120} y={230} width={840} height={560} fill="#ffd98a" opacity={0.85} stroke={INK} strokeWidth={8} />
        <path d="M 540 230 V 790 M 120 510 H 960" stroke="#3a2a1e" strokeWidth={10} />
        {[[300, 0.9], [440, 1], [700, 0.95]].map(([px, sc], i) => <g key={i} transform={`translate(${px} 790) scale(${sc})`} fill="#3a2a20" opacity={0.85}><circle cx={0} cy={-330} r={56} /><path d="M -90 0 Q -90 -250 0 -260 Q 90 -250 90 0 Z" /></g>)}
        {/* the wire from the wall down to the listening post */}
        <path d={`M 940 700 C 1040 900 1000 1000 860 1080`} stroke="#111" strokeWidth={6} fill="none" />
        <rect x={0} y={1000} width={W} height={920} fill="#2e2a26" />
        <Cam z={lerp(t, cut(95), cut(100), 1.0, 1.06)} cy={1500}>
          <At x={330} y={1900} h={1100}><Official seed={2} hat={false} glasses look={-0.4} blink={blinkAt(t, 3)} /></At>
          {/* headphones on the officer */}
          <g transform="translate(330 1006)"><path d="M -110 0 Q -110 -130 0 -130 Q 110 -130 110 0" stroke="#1a1a1a" strokeWidth={14} fill="none" /><rect x={-132} y={-20} width={40} height={70} rx={12} fill="#2a2a2a" stroke={INK} strokeWidth={4} /><rect x={92} y={-20} width={40} height={70} rx={12} fill="#2a2a2a" stroke={INK} strokeWidth={4} /></g>
          <rect x={0} y={1560} width={W} height={50} fill="#5a4632" stroke={INK} strokeWidth={5} />
          <Recorder x={760} y={1560} s={1.0} t={t} />
        </Cam>
        <Badge x={540} y={330} k={pop(t, ws(95))} text="پلیس مخفی (سکوریتاته)" bg="#1a1a1a" s={58} rot={-2} />
      </Stage>
      <Grade o={0.2} />
      <Vignette o={0.6} />
    </>
  );
};

// ── S9 food exported by train → the empty shop and the queue → the ration card → the cold flat
const S9: React.FC = () => {
  const t = useT();
  const part = t < cut(119) ? 0 : t < ws(122) - 0.1 ? 1 : t < cut(126) ? 2 : 3;
  if (part === 0) {
    return (
      <>
        <Stage>
          <WinterSky id="s9sky" top="#7c8890" bot="#d4d2c8" />
          <path d="M -50 1000 Q 300 900 600 960 T 1130 920 V 1300 H -50 Z" fill="#8a9474" />
          <path d="M -50 1150 Q 500 1080 1130 1120 V 1920 H -50 Z" fill="#a49a7a" />
          <Rails y={1340} t={t} />
          <Train x={lin(t, cut(107), cut(119), 520, 1500)} y={1330} s={0.8} t={t} wagons={4} />
          <Badge x={540} y={330} k={pop(t, ws(109))} text="بدهی خارجی" bg="#2a3a5a" s={58} rot={-2} />
          <Badge x={540} y={520} k={pop(t, ws(117))} text="صادرات غذا" s={58} rot={2} />
        </Stage>
        <Grade o={0.12} />
        <Vignette o={0.4} />
      </>
    );
  }
  if (part === 1 || part === 2) {
    return (
      <>
        <Stage>
          <Cam z={lerp(t, cut(119), cut(126), 1.0, 1.08)} cy={1200}>
            <EmptyShop />
            {/* the queue, front to back */}
            {[[880, 1640, 0.9, "woman", 1], [700, 1690, 1.0, "man", 0], [520, 1740, 1.08, "woman", 2], [320, 1790, 1.15, "man", 3], [130, 1840, 1.22, "woman", 4]].map(([qx, qy, sc, k, sd], i) => (
              <At key={i} x={qx as number} y={qy as number} h={760 * (sc as number)}><Romanian kind={k as "man" | "woman"} seed={sd as number} look={0.6} blink={blinkAt(t, i)} mood="neutral" /></At>
            ))}
          </Cam>
          <Badge x={540} y={480} k={pop(t, ws(120))} text="مغازه‌های خالی" s={58} rot={-2} />
          {part === 2 && <Coupon x={540} y={lerp(t, ws(122) - 0.1, ws(123), 2300, 1000)} s={1.6} rot={-5} />}
        </Stage>
        <Grade o={0.14} />
        <Vignette o={0.5} />
      </>
    );
  }
  // the cold flat at night: coats on indoors, a candle, frost on the window, breath in the air
  return (
    <>
      <Stage>
        <rect width={W} height={H} fill="#2a3038" />
        <rect x={600} y={260} width={380} height={520} fill="#1a2a40" stroke="#4a3a2a" strokeWidth={14} />
        <Snow t={t} n={20} o={0.7} />
        <rect x={600} y={260} width={380} height={520} fill="#c8dcec" opacity={0.25} />
        <path d="M 790 260 V 780 M 600 520 H 980" stroke="#4a3a2a" strokeWidth={10} />
        <path d="M 610 770 Q 680 700 760 760 Q 820 720 970 770" fill="#e8f2f8" opacity={0.7} />
        <rect x={60} y={1150} width={300} height={170} fill="#8a8e94" stroke={INK} strokeWidth={5} />
        {Array.from({ length: 7 }, (_, i) => <rect key={i} x={76 + i * 40} y={1160} width={26} height={150} rx={8} fill="#a8acb2" stroke={INK} strokeWidth={3} />)}
        <g transform="translate(130 900)"><rect x={-24} y={-150} width={48} height={260} rx={24} fill="#f4f4f0" stroke={INK} strokeWidth={4} /><rect x={-8} y={20} width={16} height={60} fill="#3a7ac8" /><circle cx={0} cy={90} r={22} fill="#3a7ac8" stroke={INK} strokeWidth={3} /><Txt x={0} y={-170} s={40} fill="#cde">۵°</Txt></g>
        <rect x={0} y={1500} width={W} height={420} fill="#3a3028" />
        <Cam z={lerp(t, cut(126), 49, 1.0, 1.06)} cy={1300}>
          <At x={340} y={1820} h={1050}><Romanian kind="woman" seed={2} mood="neutral" blink={blinkAt(t, 1)} candle /></At>
          <At x={720} y={1840} h={1120}><Romanian kind="man" seed={0} mood="neutral" blink={blinkAt(t, 3)} /></At>
          <At x={540} y={1880} h={700}><Romanian kind="woman" seed={1} mood="neutral" blink={blinkAt(t, 5)} /></At>
          {/* breath in the cold air */}
          {[[340, 1130], [720, 1100], [540, 1460]].map(([bx, by], i) => { const p = ((t * 0.7 + i * 0.33) % 1); return <ellipse key={i} cx={bx + p * 60} cy={by - p * 60} rx={20 + p * 40} ry={12 + p * 24} fill="#fff" opacity={0.35 * (1 - p)} />; })}
        </Cam>
        <Badge x={540} y={480} k={pop(t, ws(128))} text="خانه‌های بی‌گرما" bg="#2a3a5a" s={58} rot={-2} />
      </Stage>
      <Grade o={0.22} />
      <Vignette o={0.6} />
    </>
  );
};

// ── S10 «تلویزیون روزی دو ساعت برنامه داشت؛ بیشترش هم درباره‌ی خودش»
const S10: React.FC = () => {
  const t = useT();
  const two = t > ws(136) - 0.1;
  return (
    <>
      <Stage>
        <rect width={W} height={H} fill="#3a3430" />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${i * 100} 0 V 1300`} stroke="#4a4038" strokeWidth={40} opacity={0.5} />)}
        <rect x={0} y={1300} width={W} height={620} fill="#4a3424" />
        <Cam z={lerp(t, cut(130), 52.9, 1.0, 1.12)} cy={780}>
          <OldTV x={150} y={520} w={600} h={460} id="s10tv">
            <rect width={600} height={460} fill="#7a1e1a" />
            <rect x={0} y={0} width={600} height={160} fill="#0b3c9e" opacity={0.4} />
            <At x={two ? 360 : 300} y={760} h={760}><Ceausescu variant="leader" mood={two ? "smile" : "neutral"} talk={!two ? talkAt(t) : 0} wave={two ? 0.5 : 0} blink={blinkAt(t, 2)} /></At>
            {two && <At x={150} y={760} h={680}><Elena variant="leader" mood="smile" /></At>}
            <LiveBug x={20} y={20} s={0.8} t={0} />
          </OldTV>
          <Clock x={890} y={330} r={90} m={lin(t, cut(130), 52.9, 0, 120) % 60} h={20} />
        </Cam>
        {/* the family on the sofa, from behind */}
        <rect x={60} y={1450} width={960} height={300} rx={50} fill="#6a3a2a" stroke={INK} strokeWidth={6} />
        <At x={330} y={1980} h={900}><Romanian kind="man" seed={1} back /></At>
        <At x={700} y={1990} h={860}><Romanian kind="woman" seed={0} back /></At>
        <Badge x={540} y={1250} k={pop(t, ws(132))} text="۲ ساعت در روز" bg="#2a3a5a" s={58} rot={-2} />
      </Stage>
      <Grade o={0.14} warm />
      <Vignette o={0.6} />
    </>
  );
};

// ── S11 «وسطِ همین فقر، یه تیکه‌ی بزرگ از بخارست رو خراب کرد تا… بزرگ‌ترین کاخ‌های دنیا رو بسازه»
const S11: React.FC = () => {
  const t = useT();
  const palace = t >= ws(152) - 0.1;
  if (!palace) {
    const dz = lin(t, cut(140), ws(152), -300, 380);
    const crumble = (a: number) => lerp(t, a, a + 0.6, 0, 1);
    return (
      <>
        <Stage>
          <WinterSky id="s11sky" top="#8a8e90" bot="#d8d0c0" />
          <Cam z={lerp(t, cut(140), ws(152), 1.0, 1.06)} cy={1200}>
            <Church x={760} y={1340} s={0.9} crumble={crumble(ws(150) + 0.2)} />
            <OldHouse x={120} y={1360} s={1.0} crumble={crumble(ws(150))} />
            <OldHouse x={380} y={1380} s={0.9} c="#d8b890" roof="#8a3a22" crumble={crumble(ws(150) - 0.15)} />
            <rect x={0} y={1360} width={W} height={560} fill="#7a7266" />
            {/* dust */}
            {t > ws(150) && Array.from({ length: 8 }, (_, i) => { const p = lin(t, ws(150) + i * 0.05, ws(152), 0, 1); return <circle key={i} cx={200 + i * 100} cy={1340 - p * 200} r={60 + p * 120} fill="#bdb2a0" opacity={0.5 * (1 - p * 0.6)} />; })}
            <Bulldozer x={dz} y={1560} s={1.0} t={t} blade={Math.min(1, Math.max(0, (t - ws(150)) * 2))} />
          </Cam>
          <Badge x={540} y={330} k={pop(t, ws(148))} text="بخارست" bg="#2a3a5a" s={60} rot={-2} />
        </Stage>
        <Grade o={0.12} />
        <Vignette o={0.45} />
      </>
    );
  }
  return (
    <>
      <Stage>
        <WinterSky id="s11sky2" top="#9aa4b0" bot="#e4ddcc" />
        <Cam z={lerp(t, ws(152), 60.2, 1.35, 0.95)} cy={1150}>
          <Palace x={540} y={1300} s={0.62} build={lerp(t, ws(152) - 0.1, ws(157), 0.2, 1)} />
          <rect x={0} y={1300} width={W} height={700} fill="#8a8678" />
          <path d="M 340 1300 L 120 1920 L 960 1920 L 740 1300 Z" fill="#a29e90" />
          {/* tiny people for scale */}
          {Array.from({ length: 10 }, (_, i) => <At key={i} x={200 + i * 75} y={1360 + (i % 3) * 20} h={52}><Romanian kind={i % 2 ? "woman" : "man"} seed={i} /></At>)}
        </Cam>
        <Badge x={540} y={330} k={pop(t, ws(157))} text="یکی از بزرگ‌ترین کاخ‌های دنیا" s={52} />
      </Stage>
      <Grade o={0.06} warm />
      <Vignette o={0.4} />
    </>
  );
};

// ── S12 «دسامبرِ ۱۹۸۹، اعتراض‌ها از شهرِ تیمیشوآرا شروع شد، و جوابِ ارتش گلوله بود» — night, snow, candles, then gunfire
const S12: React.FC = () => {
  const t = useT();
  const fire = t >= ws(176) - 0.1;
  const shots = [ws(178), ws(178) + 0.22, ws(179), ws(179) + 0.3, ws(180) + 0.1];
  return (
    <>
      <Stage>
        <rect width={W} height={H} fill="#0e1424" />
        {/* the Orthodox cathedral of Timișoara on the far side of the square */}
        <g transform="translate(540 1050)" fill="#1e2638" stroke="#0a0e18" strokeWidth={4}>
          <rect x={-260} y={-300} width={520} height={300} /><rect x={-70} y={-520} width={140} height={220} />
          <path d="M -80 -520 Q 0 -640 80 -520 Z" /><path d="M 0 -640 V -700 M -20 -680 H 20" stroke="#3a4258" strokeWidth={8} />
          {[-200, 200].map((dx) => <g key={dx}><rect x={dx - 40} y={-420} width={80} height={120} /><path d={`M ${dx - 46} -420 Q ${dx} -500 ${dx + 46} -420 Z`} /></g>)}
        </g>
        <Snow t={t} n={70} o={0.8} />
        <rect x={0} y={1060} width={W} height={860} fill="#1a2030" />
        {/* the crowd with candles and tricolours with the arms cut out */}
        {!fire ? (
          <Cam z={lerp(t, cut(162), ws(176), 1.0, 1.08)} cy={1300}>
            {Array.from({ length: 3 }, (_, row) => Array.from({ length: 6 }, (_, c) => (
              <At key={`${row}${c}`} x={c * 190 + 70 + (row % 2) * 95} y={1260 + row * 220} h={420 + row * 160}><Romanian kind={(row + c) % 2 ? "woman" : "man"} seed={row * 6 + c} candle={(row + c) % 3 !== 1} fist={(row + c) % 3 === 1 ? 1 : 0} talk={(row + c) % 4 === 0 ? talkAt(t + c) : 0} blink={blinkAt(t, row * 6 + c)} /></At>
            )))}
            <FlagAt x={120} y={980} w={190} t={t} hole />
            <FlagAt x={790} y={960} w={200} t={t + 1} hole />
          </Cam>
        ) : (
          <g>
            {/* soldiers' silhouettes in a line, rifles raised toward the square (they face right) */}
            {Array.from({ length: 5 }, (_, i) => (
              <g key={i} transform={`translate(${-60 + i * 240} ${1700 + (i % 2) * 40})`} fill="#05070c">
                <circle cx={0} cy={-410} r={50} /><path d="M -70 -420 Q -66 -500 0 -502 Q 66 -500 70 -420 Z" />
                <path d="M -96 0 L -84 -350 Q 0 -384 84 -350 L 96 0 Z" />
                <path d="M 10 -330 L 220 -356 L 224 -338 L 20 -306 Z" /><path d="M 60 -322 L 64 -290 L 80 -292 L 76 -326 Z" />
              </g>
            ))}
            {shots.map((s, i) => { const k = [1, 3, 0, 2, 4][i]; const mx = -60 + k * 240 + 236, my = 1700 + (k % 2) * 40 - 347; return t > s && t < s + 0.12 ? <g key={i}><path d={`M ${mx} ${my} l 70 -30 l -20 30 l 70 0 l -70 22 l 26 26 Z`} fill="#ffd25a" /><circle cx={mx + 20} cy={my} r={34} fill="#fff6c0" /><rect width={W} height={H} fill="#ffcf6a" opacity={0.2} /></g> : null; })}
          </g>
        )}
        <Badge x={540} y={330} k={pop(t, ws(170))} text="تیمیشوآرا" bg="#2a3a5a" s={62} rot={-2} />
        {!fire && <CalPage x={850} y={560} s={pop(t, ws(162), 0.4) * 0.6} day="16" month="دسامبر" rot={6} />}
      </Stage>
      <Vignette o={0.6} />
    </>
  );
};

// ── S13 «چائوشسکو فکر می‌کرد هنوز همه‌چیز دستشه» (sure of himself) → «بیست‌ویکِ دسامبر… سخنرانیِ بزرگ… زنده از تلویزیون»
const S13: React.FC = () => {
  const t = useT();
  const rally = t >= cut(187);
  if (!rally) {
    return (
      <>
        <Stage>
          <defs><radialGradient id="s13bg" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stopColor="#6a1e1a" /><stop offset="1" stopColor="#1e0a08" /></radialGradient></defs>
          <rect width={W} height={H} fill="url(#s13bg)" />
          <FlagAt x={90} y={300} w={900} t={t} pole={false} />
          <Cam z={lerp(t, cut(181), cut(187), 1.0, 1.1)} cy={1000}>
            <At x={540} y={1840} h={1500}><Ceausescu variant="rally" mood="smile" wave={lerp(t, ws(184), ws(186), 0, 0.3)} blink={blinkAt(t, 2)} /></At>
          </Cam>
          <Badge x={540} y={330} k={pop(t, ws(185))} text="همه‌چیز تحت کنترل" bg="#2a3a5a" s={56} rot={-2} />
        </Stage>
        <Vignette o={0.5} />
      </>
    );
  }
  // the rally: from far over the crowd, the camera glides in toward the balcony
  const z = lerp(t, cut(187), 74.0, 1.0, 1.45);
  return (
    <>
      <Stage>
        <Cam z={z} cy={lerp(t, cut(187), 74.0, 1100, 900)}>
          <SquareWide t={t} live={0} />
        </Cam>
        {/* TV camera in the foreground, and the live bug of the broadcast */}
        <g opacity={fade(t, ws(194) - 0.1, ws(194) + 0.2)}><TVCamera x={880} y={1560} s={1.3} t={t} /></g>
        <g opacity={fade(t, ws(194), ws(194) + 0.15)}><LiveBug x={60} y={420} s={1.1} t={t} /></g>
        <CalPage x={860} y={600} s={pop(t, ws(187), 0.4) * 0.62 * (1 - fade(t, ws(190), ws(191)))} day="21" month="دسامبر" rot={6} red />
      </Stage>
      <Grade o={0.1} />
      <Vignette o={0.4} />
    </>
  );
};

// ── S14 «وسطِ سخنرانی، از تهِ جمعیت صدای هُو بلند شد» — the boo starts at the back and rolls forward
const S14: React.FC = () => {
  const t = useT();
  const boo = lin(t, ws(201), ws(207) + 0.3, 0, 1);
  const shake = boo > 0.3 ? Math.sin(t * 40) * 3 * boo : 0;
  return (
    <>
      <Stage>
        <Cam z={lerp(t, cut(199), cut(208), 1.3, 1.42)} cy={1050} dx={shake}>
          <SquareWide t={t} boo={boo} />
        </Cam>
        {/* the shouts: «هووو!» bubbles rising from the back rows */}
        {Array.from({ length: 9 }, (_, i) => {
          const a = ws(204) + i * 0.12;
          const k = pop(t, a, 0.3);
          if (k <= 0) return null;
          const x = 140 + ((i * 337) % 820), y = 1130 + (i % 3) * 110 - (t - a) * 60;
          return <g key={i} transform={`translate(${x} ${y}) scale(${k * (0.7 + (i % 3) * 0.15)}) rotate(${(i % 2 ? 1 : -1) * 6})`}><rect x={-110} y={-48} width={220} height={86} rx={40} fill="#fff" stroke={INK} strokeWidth={5} /><Txt x={0} y={14} s={50} fill="#c4161c">هووو!</Txt></g>;
        })}
        <LiveBug x={60} y={420} s={1.1} t={t} />
      </Stage>
      <Grade o={0.1} />
      <Vignette o={0.45} />
    </>
  );
};

// ── S15 «دوربین چهره‌ش رو نشون داد: مات و مبهوت. پخشِ زنده قطع شد.» — on the TV: the face; then static
const S15: React.FC = () => {
  const t = useT();
  const off = t >= ws(218) - 0.05;
  const z = lerp(t, cut(208), ws(213), 1.0, 1.55);
  const zin = lerp(t, cut(208), ws(215), 0.62, 0.78);
  return (
    <>
      <Stage>
        <rect width={W} height={H} fill="#2a2420" />
        <Cam z={z} cx={450} cy={720}>
          <OldTV x={150} y={420} w={600} h={600} id="s15tv">
            {!off ? (
              <g>
                <g transform={`translate(${300 - 620 * zin} ${300 - 786 * zin}) scale(${zin})`}>
                  <BalconyClose t={t} scared={t > ws(213) - 0.15 ? 1 : 0} wave={0.55} talk={t < ws(212) ? talkAt(t) * 0.6 : 0} />
                </g>
                <LiveBug x={24} y={24} s={0.75} t={t} />
              </g>
            ) : t < ws(219) + 0.25 ? <Static w={600} h={600} t={t} /> : (
              <g>
                {["#c0c0c0", "#c0c000", "#00c0c0", "#00c000", "#c000c0", "#c00000", "#0000c0"].map((c, i) => <rect key={c} x={i * (600 / 7)} y={0} width={600 / 7 + 1} height={440} fill={c} />)}
                <rect x={0} y={440} width={600} height={160} fill="#111" />
                <text x={300} y={540} textAnchor="middle" fontFamily={FONT_TEXT} fontWeight={900} fontSize={60} fill="#eee">TVR</text>
              </g>
            )}
          </OldTV>
        </Cam>
        <Flash t={t} at={ws(218) - 0.05} d={0.15} color="#fff" />
      </Stage>
      <Vignette o={0.55} />
    </>
  );
};

// ── S16 «فرداش، مردم ریختن توی ساختمونِ حزب. چائو و النا با هلیکوپتر از پشت‌بوم فرار کردن.»
const S16: React.FC = () => {
  const t = useT();
  const roof = t >= cut(226);
  if (!roof) {
    const surge = lin(t, cut(220), cut(226), 0, 1);
    return (
      <>
        <Stage>
          <WinterSky id="s16sky" top="#7a8290" bot="#bcbcb6" />
          <Cam z={lerp(t, cut(220), cut(226), 1.0, 1.1)} cy={1000}>
            <Facade x0={-60} y0={300} w={1200} h={900} s={1.1} />
            <Mics x={540} y={817} s={0.3} />
            <rect x={0} y={1200} width={W} height={720} fill="#5e5a54" />
            {/* the crowd pours forward into the building (seen from behind, moving away from us) */}
            {Array.from({ length: 7 }, (_, row) => Array.from({ length: 14 }, (_, c) => {
              const y0 = 1240 + row * 110;
              const y = y0 - surge * 120 * (1 + row * 0.15);
              return <CrowdHead key={`${row}-${c}`} x={c * 82 - 30 + (row % 2) * 41} y={y} s={0.62 + row * 0.18} i={row * 14 + c + 3} fist={(row + c) % 3 === 0 ? 1 : 0} t={t} />;
            }))}
            <FlagAt x={120} y={1060 - surge * 60} w={200} t={t} hole />
            <FlagAt x={760} y={1080 - surge * 80} w={200} t={t + 1} hole />
          </Cam>
          <Badge x={540} y={330} k={pop(t, ws(220))} text="۲۲ دسامبر" bg="#2a3a5a" s={60} rot={-2} />
        </Stage>
        <Grade o={0.1} />
        <Vignette o={0.45} />
      </>
    );
  }
  // the roof: the helicopter lifts off and flies away to the right (nose first)
  const lift = lerp(t, ws(230), ws(233), 0, 1);
  const hx = 520 + lerp(t, ws(232), 87.9, 0, 900);
  const hy = 1180 - lift * 380 - lerp(t, ws(232), 87.9, 0, 260);
  return (
    <>
      <Stage>
        <WinterSky id="s16sky2" top="#6e7888" bot="#b8bab6" />
        <Cam z={lerp(t, cut(226), 87.9, 1.1, 1.0)} cy={1200}>
        <Blocks y={1300} lit={0.05} c="#7a7a78" />
        <rect x={-40} y={1260} width={1160} height={700} fill="#a49c8a" stroke={INK} strokeWidth={6} />
        <rect x={-40} y={1240} width={1160} height={30} fill="#c2b8a4" stroke={INK} strokeWidth={5} />
        <circle cx={520} cy={1400} r={170} fill="none" stroke="#f4efe4" strokeWidth={10} opacity={0.7} />
        <text x={520} y={1440} textAnchor="middle" fontFamily={FONT_TEXT} fontWeight={900} fontSize={110} fill="#f4efe4" opacity={0.7}>H</text>
        {/* people bursting out of the roof door */}
        <rect x={60} y={1060} width={220} height={210} fill="#8a8272" stroke={INK} strokeWidth={5} />
        <rect x={110} y={1100} width={120} height={170} fill="#1a1a1a" />
        {t > ws(232) && [0, 1].map((i) => <At key={i} x={130 + i * 90} y={1290} h={lerp(t, ws(232) + i * 0.2, 87.8, 160, 260)}><Romanian kind="man" seed={i + 2} fist={1} mood="neutral" /></At>)}
        <Heli x={hx} y={hy} s={0.9} t={t} tilt={lerp(t, ws(232), ws(233), 0, 9)} />
        <Snow t={t} n={40} o={0.7} />
        </Cam>
        {/* faces at the cabin windows */}
        <Badge x={540} y={330} k={pop(t, ws(230))} text="فرار با هلیکوپتر" s={58} rot={-2} />
      </Stage>
      <Grade o={0.1} />
      <Vignette o={0.45} />
    </>
  );
};

// ── S17 «ولی خلبان وسطِ راه فرودشون آورد. ماشین عوض کردن، دست‌به‌دست شدن، و آخرش گیر افتادن.»
const S17: React.FC = () => {
  const t = useT();
  const part = t < cut(241) ? 0 : t < cut(246) ? 1 : 2;
  if (part === 0) {
    const land = lerp(t, ws(237), ws(240) + 0.1, 0, 1);
    return (
      <>
        <Stage>
          <WinterSky id="s17sky" top="#7e8894" bot="#d2d0c6" />
          <path d="M -50 1000 Q 300 930 600 970 T 1130 950 V 1300 H -50 Z" fill="#8a9474" />
          <path d="M -50 1180 Q 500 1100 1130 1160 V 1920 H -50 Z" fill="#c8c4b4" />
          {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${-100 + i * 130} 1920 L ${300 + i * 60} 1170`} stroke="#a8a494" strokeWidth={4} />)}
          {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${i * 150 + 20} 1000 l 22 -90 l 22 90 Z`} fill="#3a4a3a" />)}
          <Heli x={lerp(t, cut(235), ws(239), 0, 560)} y={lerp(t, cut(235), ws(237), 700, 760) + land * 640} s={0.9} t={t} tilt={9 - land * 9} />
          <Snow t={t} n={30} o={0.6} />
        </Stage>
        <Grade o={0.12} />
        <Vignette o={0.45} />
      </>
    );
  }
  if (part === 1) {
    // a country road: the first car, then another — each driving on to the right
    const second = t > ws(244) - 0.1;
    const x = second ? lin(t, ws(244) - 0.1, cut(246), -300, 1350) : lin(t, cut(241), ws(244) - 0.1, -260, 1350);
    return (
      <>
        <Stage>
          <WinterSky id="s17sky2" top="#7e8894" bot="#d6d2c4" />
          <path d="M -50 1000 Q 300 930 600 970 T 1130 950 V 1300 H -50 Z" fill="#8a9474" />
          <rect x={0} y={1180} width={W} height={740} fill="#b8b4a2" />
          {Array.from({ length: 8 }, (_, i) => <g key={i}><path d={`M ${i * 160 - 40} 1180 V 900`} stroke="#4a3a2a" strokeWidth={14} /><circle cx={i * 160 - 40} cy={880} r={90} fill="#5a6248" opacity={0.6} /></g>)}
          <rect x={0} y={1360} width={W} height={220} fill="#4a4a48" />
          {Array.from({ length: 8 }, (_, i) => <rect key={i} x={((i * 180 - t * 0) % 1300) - 60} y={1462} width={90} height={14} fill="#e8e4d8" />)}
          <Dacia x={x} y={1560} s={1.0} t={t} color={second ? "#c8321e" : "#e8e2d0"} />
          {/* two heads at the windows */}
          <g transform={`translate(${x} 1560)`}><circle cx={-20} cy={-100} r={18} fill="#e2dfd8" /><circle cx={56} cy={-104} r={18} fill="#5a3a24" /></g>
        </Stage>
        <Badge x={540} y={330} k={pop(t, ws(241))} text="ماشین عوض کردن" bg="#2a3a5a" s={56} rot={-2} />
        <Grade o={0.12} />
        <Vignette o={0.45} />
      </>
    );
  }
  return (
    <>
      <Stage>
        <rect width={W} height={H} fill="#5a5a52" />
        <rect x={0} y={1400} width={W} height={520} fill="#3e3e38" />
        <Cam z={lerp(t, cut(246), 93.4, 1.06, 1.0)} cy={1200}>
          <At x={120} y={1760} h={1000}><Romanian kind="soldier" seed={0} /></At>
          <At x={960} y={1760} h={1000}><Romanian kind="soldier" seed={1} /></At>
          <At x={380} y={1760} h={1060}><Elena variant="trial" mood="scared" blink={blinkAt(t, 3)} /></At>
          <At x={680} y={1740} h={1160}><Ceausescu variant="trial" mood="scared" blink={blinkAt(t, 2)} /></At>
        </Cam>
        <Badge x={540} y={330} k={pop(t, ws(248))} text="دستگیر شدند" s={60} rot={-2} />
      </Stage>
      <Grade o={0.16} />
      <Vignette o={0.55} />
    </>
  );
};

// ── S18 «روزِ کریسمس، یه دادگاهِ نظامی تشکیل شد که کمتر از یه ساعت طول کشید» — a classroom-like room in a barracks
const S18: React.FC = () => {
  const t = useT();
  return (
    <>
      <Stage>
        <rect width={W} height={H} fill="#b8b0a0" />
        <rect x={0} y={0} width={W} height={260} fill="#cfc8b8" />
        <rect x={0} y={1180} width={W} height={740} fill="#8a7a62" />
        <Clock x={820} y={470} r={110} m={lin(t, ws(253), ws(263), 0, 55)} h={2} />
        <CalPage x={250} y={500} s={pop(t, ws(251), 0.4) * 0.62} day="25" month="دسامبر" rot={-5} red />
        <Cam z={lerp(t, cut(250), 97.9, 1.0, 1.06)} cy={1300}>
          <At x={980} y={1640} h={900}><Romanian kind="soldier" seed={2} /></At>
          <At x={370} y={1640} h={1000}><Elena variant="trial" mood="stern" look={0.5} blink={blinkAt(t, 3)} talk={t > ws(256) && t < ws(258) ? talkAt(t) * 0.5 : 0} /></At>
          <At x={680} y={1630} h={1080}><Ceausescu variant="trial" mood="stern" look={-0.3} blink={blinkAt(t, 2)} talk={t > ws(253) && t < ws(255) ? talkAt(t) * 0.6 : 0} /></At>
          <rect x={160} y={1370} width={760} height={46} fill="#6a4a2e" stroke={INK} strokeWidth={6} />
          <rect x={180} y={1416} width={720} height={330} fill="#5a3e26" stroke={INK} strokeWidth={6} />
        </Cam>
        <Badge x={540} y={330} k={pop(t, ws(253))} text="دادگاه نظامی" bg="#2a3a5a" s={58} rot={-2} />
        <Badge x={820} y={720} k={pop(t, ws(258))} text="کمتر از ۱ ساعت" s={48} rot={4} />
      </Stage>
      <Grade o={0.14} />
      <Vignette o={0.55} />
    </>
  );
};

// ── S19 «چند دقیقه بعد، هر دوشون رو کنارِ دیوار تیربارون کردن.» — the courtyard wall; flashes; the empty wall
const S19: React.FC = () => {
  const t = useT();
  const after = t > ws(272) + 0.35;
  return (
    <>
      <Stage grey={0.55} id="s19">
        <Cam z={lerp(t, cut(264), 101.2, 1.0, 1.12)} cy={900}>
        <rect width={W} height={H} fill="#9ea2a4" />
        <rect x={0} y={300} width={W} height={1000} fill="#c8bca6" />
        {Array.from({ length: 10 }, (_, r) => <path key={r} d={`M 0 ${320 + r * 100} H ${W}`} stroke="#b0a48e" strokeWidth={4} />)}
        <rect x={0} y={1300} width={W} height={620} fill="#e4e4e2" />
        <Snow t={t} n={60} o={0.9} />
        {after && Array.from({ length: 14 }, (_, i) => <circle key={i} cx={300 + ((i * 97) % 500)} cy={720 + ((i * 53) % 300)} r={8} fill="#4a4036" />)}
        {/* soldiers' silhouettes in the foreground, from behind */}
        {!after && Array.from({ length: 4 }, (_, i) => (
          <g key={i} transform={`translate(${170 + i * 250} 1920)`} fill="#14161a">
            <circle cx={0} cy={-560} r={70} /><path d="M -130 0 L -120 -480 Q 0 -520 120 -480 L 130 0 Z" />
            <path d={`M ${i % 2 ? 50 : -50} -480 L ${i % 2 ? 70 : -70} -610`} stroke="#14161a" strokeWidth={26} strokeLinecap="round" /><path d="M -80 -610 Q 0 -680 80 -610 Z" />
          </g>
        ))}
        </Cam>
        {[0, 0.12, 0.26].map((d, i) => <Flash key={i} t={t} at={ws(272) + d} d={0.1} />)}
      </Stage>
      <Vignette o={0.6} />
    </>
  );
};

// ── S20 «مردی که ۲۴ سال به مردمش می‌گفت چی بگن، چی بخورن، چی بپوشن… آخرش با قدرتِ همون مردم سقوط کرد.»
const S20: React.FC = () => {
  const t = useT();
  const end = t >= cut(287);
  if (!end) {
    const icon = (a: number, x: number, y: number, children: React.ReactNode) => (
      <g transform={`translate(${x} ${y}) scale(${pop(t, a, 0.4)})`}>
        <circle r={120} fill="#f4efe4" stroke={INK} strokeWidth={8} />
        {children}
      </g>
    );
    return (
      <>
        <Stage>
          <defs><radialGradient id="s20bg" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stopColor="#5a1a16" /><stop offset="1" stopColor="#1a0806" /></radialGradient></defs>
          <rect width={W} height={H} fill="url(#s20bg)" />
          <Cam z={lerp(t, cut(274), cut(287), 1.0, 1.08)} cy={1200}>
            <At x={540} y={2020} h={1450}><Ceausescu variant="leader" mood="stern" wave={0.45 + Math.sin(t * 3) * 0.08} talk={talkAt(t)} blink={blinkAt(t, 2)} /></At>
            <path d="M 280 1500 L 800 1500 L 760 1920 L 320 1920 Z" fill="#6a3a22" stroke={INK} strokeWidth={6} />
          </Cam>
          <Txt x={540} y={300} s={80} fill="#f7d116" o={fade(t, ws(276), ws(277))}>۲۴ سال</Txt>
          {icon(ws(282) - 0.1, 200, 520, <g><rect x={-70} y={-50} width={140} height={90} rx={30} fill="#fff" stroke={INK} strokeWidth={6} /><path d="M -30 40 L -50 70 L 0 40 Z" fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><Txt x={0} y={14} s={50}>...</Txt></g>)}
          {icon(ws(284) - 0.1, 540, 470, <g><path d="M -80 20 Q -80 -60 0 -60 Q 80 -60 80 20 Z" fill="#c8904a" stroke={INK} strokeWidth={6} /><path d="M -50 -30 L -30 -10 M -10 -40 L 10 -20 M 30 -30 L 50 -10" stroke="#8a5a2a" strokeWidth={6} /><rect x={-90} y={20} width={180} height={24} rx={10} fill="#e8e2d0" stroke={INK} strokeWidth={5} /></g>)}
          {icon(ws(286) - 0.1, 880, 520, <g><path d="M -60 -70 L -20 -80 L 0 -60 L 20 -80 L 60 -70 L 86 0 L 60 6 L 56 -20 L 56 80 L -56 80 L -56 -20 L -60 6 L -86 0 Z" fill="#3a4048" stroke={INK} strokeWidth={6} strokeLinejoin="round" /></g>)}
        </Stage>
        <Vignette o={0.5} />
      </>
    );
  }
  // the square afterwards: the balcony is empty, the crowd waves the flags with the arms cut out
  return (
    <>
      <Stage>
        <WinterSky id="s20sky" top="#8aa0b8" bot="#ece2cc" />
        <Cam z={lerp(t, cut(287), 109.3, 1.12, 1.0)} cy={1000}>
          <Facade x0={-60} y0={300} w={1200} h={900} s={1.1} />
          <Mics x={540} y={817} s={0.3} />
          <rect x={0} y={1200} width={W} height={720} fill="#6a665e" />
          {Array.from({ length: 6 }, (_, row) => Array.from({ length: 15 }, (_, c) => <CrowdHead key={`${row}-${c}`} x={c * 78 - 30 + (row % 2) * 39} y={1235 + row * 112} s={0.62 + row * 0.17} i={row * 15 + c} fist={(row * 3 + c) % 4 === 0 ? 1 : 0} t={t} />))}
          {[60, 300, 560, 820].map((fx, i) => <FlagAt key={fx} x={fx} y={1080 + (i % 2) * 60} w={210} t={t + i} hole rot={Math.sin(t * 2 + i) * 4} />)}
        </Cam>
        <Badge x={540} y={330} k={pop(t, ws(291))} text="قدرت مردم" s={62} rot={-2} />
      </Stage>
      <Grade o={0.06} warm />
      <Vignette o={0.4} />
    </>
  );
};

// ── outro: logo, then Saddam, Gaddafi and Bashar standing in a row
const SOut: React.FC = () => {
  const t = useT();
  const t0 = cut(294);
  const press = t > t0 + 3.1 && t < t0 + 3.4;
  const followed = t > t0 + 3.25;
  const tapX = lerp(t, t0 + 2.6, t0 + 3.1, 820, 600), tapY = lerp(t, t0 + 2.6, t0 + 3.1, 1560, 1430);
  const rise = (a: number) => lerp(t, t0 + a, t0 + a + 0.45, 120, 0);
  const op = (a: number) => fade(t, t0 + a, t0 + a + 0.3);
  return (
    <Stage>
      <defs>
        <linearGradient id="o5Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b1524" /><stop offset="1" stopColor="#0f0c14" /></linearGradient>
        <linearGradient id="o5Btn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f58529" /><stop offset="0.5" stopColor="#dd2a7b" /><stop offset="1" stopColor="#8134af" /></linearGradient>
        <linearGradient id="o5Fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#120e18" stopOpacity="0" /><stop offset="1" stopColor="#120e18" stopOpacity="1" /></linearGradient>
        <clipPath id="o5Clip"><rect x={0} y={0} width={W} height={1320} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#o5Bg)" />
      <ellipse cx={540} cy={1000} rx={560} ry={380} fill="#2a2136" opacity={lerp(t, t0, t0 + 0.5, 0, 0.7)} />
      <g transform={`translate(540 360) scale(${pop(t, t0 + 0.05, 0.45)})`}><MajaraLogo s={0.36} /></g>
      <text x={540} y={530} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={58} letterSpacing={1} fill="#F4EAD5" opacity={lerp(t, t0 + 0.2, t0 + 0.6, 0, 1)}>MajaraStory</text>
      <g clipPath="url(#o5Clip)">
        <g opacity={op(0.45)} transform={`translate(0 ${rise(0.45)})`}><At x={225} y={1500} h={840}><Saddam variant="uniform" mood="neutral" blink={blinkAt(t, 1)} /></At></g>
        <g opacity={op(0.7)} transform={`translate(0 ${rise(0.7)})`}><At x={855} y={1500} h={840}><Bashar variant="power" mood="neutral" blink={blinkAt(t, 3)} /></At></g>
        <g opacity={op(0.6)} transform={`translate(0 ${rise(0.6)})`}><At x={540} y={1530} h={880}><Gaddafi variant="old" mood="neutral" blink={blinkAt(t, 2)} /></At></g>
        <rect x={0} y={1180} width={W} height={140} fill="url(#o5Fade)" />
      </g>
      <rect x={0} y={1320} width={W} height={600} fill="#120e18" />
      <Txt x={540} y={1400} s={42} fill="#cbbfd8" o={lerp(t, t0 + 1.1, t0 + 1.5, 0, 1)}>داستان‌های واقعی تاریخ</Txt>
      <g transform={`translate(540 1500) scale(${pop(t, t0 + 1.4) * (press ? 0.92 : 1)})`}>
        <rect x={-180} y={-48} width={360} height={96} rx={48} fill={followed ? "#3a3445" : "url(#o5Btn)"} />
        <Txt x={0} y={16} s={44} fill="#fff">{followed ? "فالو شد" : "فالو کنید"}</Txt>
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

// scenes start at the first word of their sentence (cut just before it)
const SCENE_LIST: [number, React.FC][] = [
  [0, S1], [20, S2], [30, S3], [42, S4], [49, S5], [72, S6], [79, S7], [95, S8], [107, S9], [130, S10], [140, S11],
  [162, S12], [181, S13], [199, S14], [208, S15], [220, S16], [235, S17], [250, S18], [264, S19], [274, S20], [294, SOut],
];
const SCENES: [number, number, React.FC][] = SCENE_LIST.map(([i, C], k) => [cut(i), k + 1 < SCENE_LIST.length ? cut(SCENE_LIST[k + 1][0]) : V05_FRAMES / FPS + 1, C]);
const OUTRO = cut(294);

// ── captions (same look as the earlier videos)
type Chunk = { a: number; b: number; words: string[]; key: number };
const CHUNKS: Chunk[] = (() => {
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
})();
const show = (w: string) => w.replace(/[«»]/g, "").replace(/[ً-ْ]/g, "");
const Captions: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  if (t >= OUTRO) return null;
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

// ── watermarks (Instagram version only; the YouTube version gets its Raze overlay after rendering)
const WM_SLOTS = [1, 16, 31, 46, 61, 76, 91, 106];
const SPONSOR_SLOTS = [6, 21, 36, 51, 66, 81, 96];
const slotOpacity = (t: number, slots: number[], len: number) =>
  Math.max(0, ...slots.map((k) => Math.min(1, Math.max(0, Math.min((t - k) * 2, (k + len - t) * 2)))));
const WatermarkInsta: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const o = slotOpacity(t, WM_SLOTS, 5);
  const so = slotOpacity(t, SPONSOR_SLOTS, 5);
  return (
    <>
      {o > 0 && <Img src={staticFile("watermark/MajaraStory-watermark.png")} style={{ position: "absolute", left: 70, top: 250, width: 268, height: 92, opacity: o }} />}
      {so > 0 && <div style={{ position: "absolute", left: 90, top: 260, opacity: so }}><HamdelWatermark v={HAMDEL_WM} /></div>}
    </>
  );
};

export const V05: React.FC<{ withAudio: boolean; wm?: "insta" | "none" }> = ({ withAudio, wm = "none" }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => <Sequence key={i} from={fr(a)} durationInFrames={fr(b) - fr(a)}><SceneStart.Provider value={fr(a) / FPS}><C /></SceneStart.Provider></Sequence>)}
    <Captions />
    {wm === "insta" && <WatermarkInsta />}
    {withAudio && <Audio src={staticFile("vo5/narration.mp3")} />}
  </AbsoluteFill>
);
