import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { Place } from "../v01/props";
import { Boom, Card } from "../v02/props";
import { IraqFlag, MekEmblem, MekFlag, OldTehran } from "../v17/props";
import { Founder, Maryam, Rajavi } from "../characters/MojahedinCast";
import { HideRightArm } from "../characters/SyriaCast";
import { Saddam } from "../characters/Saddam";
import { Shah } from "../characters/SadatCast";
import { Beam, Crowd, INK, Podium, Prince, rnd, Tank, Txt } from "./props";

// V34 — long YouTube film about the Mojahedin (1920x1080). This file: a 30 s preview of the opening, no narrator;
// the captions carry the narration text at its likely pace. Sound: public/v34/preview.mp3 (tools/narration/v34-sound.py).
const FPS = 30, W = 1920, H = 1080;
export const V34_FRAMES = 900;
// scene starts (s) — keep in step with tools/narration/v34-sound.py
export const CUT = [0, 4.2, 8, 9.5, 11, 14.8, 18.6, 22, 23.6, 27, 28.4, 30];
const ox = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const lerp = (t: number, a: number, b: number, v0: number, v1: number) => interpolate(t, [a, b], [v0, v1], { ...ox, easing: Easing.bezier(0.45, 0, 0.25, 1) });
const lin = (t: number, a: number, b: number, v0: number, v1: number) => interpolate(t, [a, b], [v0, v1], ox);
const pop = (t: number, a: number, d = 0.32) => interpolate(t, [a, a + d], [0, 1], { ...ox, easing: Easing.out(Easing.back(1.7)) });
const blinkAt = (t: number, s = 0) => { const k = (t * 30 + s * 37) % 96; return k < 5 ? 1 - Math.abs(k - 2.5) / 2.5 : 0; };
const talkAt = (t: number) => (Math.sin(t * 19) + 1) / 2 * (0.6 + 0.4 * Math.sin(t * 7.3));
const Start = React.createContext(0);
const useT = () => React.useContext(Start) + useCurrentFrame() / FPS;

const Stage: React.FC<{ children: React.ReactNode }> = ({ children }) => <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const Cam: React.FC<{ z?: number; cx?: number; cy?: number; dx?: number; dy?: number; children: React.ReactNode }> = ({ z = 1, cx = 960, cy = 540, dx = 0, dy = 0, children }) => <g transform={`translate(${cx + dx} ${cy + dy}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>;
const Vig: React.FC<{ o?: number }> = ({ o = 0.4 }) => <g><defs><radialGradient id="vg34" cx="50%" cy="46%" r="72%"><stop offset="55%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000" /></radialGradient></defs><rect width={W} height={H} fill="url(#vg34)" opacity={o} /></g>;
const At: React.FC<{ x: number; y: number; h: number; flip?: boolean; rot?: number; o?: number; children: React.ReactElement<{ height?: number }> }> = ({ x, y, h, flip, rot, o, children }) => <Place x={x} y={y} h={h} flip={flip} rot={rot} opacity={o}>{React.cloneElement(children, { height: h })}</Place>;
const Shadow: React.FC<{ x: number; y: number; w: number; o?: number }> = ({ x, y, w, o = 0.28 }) => <ellipse cx={x} cy={y} rx={w} ry={w * 0.13} fill="#000" opacity={o} />;
const Grad: React.FC<{ id: string; a: string; b: string; y?: number; h?: number }> = ({ id, a, b, y = -100, h = 1300 }) => <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs><rect x={-200} y={y} width={2320} height={h} fill={`url(#${id})`} /></g>;
const YEL = { bg: "#ffcc33", fg: INK }, RED = { bg: "#e2372b", fg: "#fff" };
// a sleeve with a hand between two points of the scene
const Sleeve: React.FC<{ d: string; hx: number; hy: number; c: string; skin: string; w?: number }> = ({ d, hx, hy, c, skin, w = 46 }) => <g fill="none" strokeLinecap="round"><path d={d} stroke={INK} strokeWidth={w + 12} /><path d={d} stroke={c} strokeWidth={w} /><circle cx={hx} cy={hy} r={w * 0.56} fill={skin} stroke={INK} strokeWidth={6} /></g>;

// the big hall near Paris: purple dark, a wide screen with the emblem, stage, moving beams
const Hall: React.FC<{ t: number; id: string }> = ({ t, id }) => <g>
  <Grad id={`hall${id}`} a="#141233" b="#3d2a68" />
  {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-60 + i * 250} -40 L ${40 + i * 250} 70 L ${140 + i * 250} -40`} fill="none" stroke="#514a86" strokeWidth={9} />)}<path d="M -100 72 H 2020" stroke="#514a86" strokeWidth={12} />
  <rect x={430} y={120} width={1060} height={450} rx={12} fill="#0f0d24" stroke={INK} strokeWidth={10} /><rect x={450} y={140} width={1020} height={410} fill="#efe9f8" /><rect x={450} y={140} width={1020} height={410} fill="#8f74c4" opacity={0.28} />
  <MekEmblem x={960} y={345} s={0.86} />
  {[180, 1740].map((x) => <g key={x}><rect x={x - 130} y={150} width={260} height={400} fill="#6b4fa6" stroke={INK} strokeWidth={8} /><MekEmblem x={x} y={350} s={0.5} disc="#fbfaf6" /></g>)}
</g>;
const StageFloor: React.FC<{ y: number }> = ({ y }) => <g><path d={`M 160 ${y} H 1760 L 1900 ${y + 90} H 20 Z`} fill="#6a5590" stroke={INK} strokeWidth={7} /><path d={`M 20 ${y + 90} H 1900 V ${y + 160} H 20 Z`} fill="#3b2d5c" stroke={INK} strokeWidth={7} />{Array.from({ length: 24 }, (_, i) => <circle key={i} cx={60 + i * 78} cy={y + 124} r={8} fill="#ffe08a" />)}</g>;

// 0 — the full hall, the camera moves over the heads toward the stage
const S0: React.FC = () => { const t = useT(), z = lerp(t, -0.6, 4.6, 1, 1.22), p = 1 + (z - 1) * 2;
  return <Stage><Cam z={z} cy={420}><Hall t={t} id="0" /><StageFloor y={620} />
    <Shadow x={1190} y={672} w={46} /><At x={1190} y={672} h={250}><Maryam mood="smile" blink={blinkAt(t)} wave={0.75 + Math.sin(t * 6) * 0.08} /></At>
    <Podium x={860} y={680} s={0.46} />
    {[300, 720, 1200, 1620].map((x, i) => <Beam key={x} id={`b0${i}`} x={x} a={Math.sin(t * 0.9 + i * 1.9) * 24} o={0.26} c={i % 2 ? "#cdb6ff" : "#fff2c4"} />)}</Cam>
    <Cam z={1 + (p - 1) * 0.6} cy={420}><Crowd y={800} n={17} s={0.55} t={t} seed={1} flags dark={0.25} /></Cam><Cam z={p * 0.96} cy={420}><Crowd y={920} n={11} s={0.92} t={t} seed={2} flags dark={0.12} /></Cam>
    <Card x={400} y={150} text="تابستان ۱۳۹۵" k={pop(t, 0.35)} size={92} {...YEL} rot={-3} /><Card x={400} y={286} text="نزدیکِ پاریس" k={pop(t, 1.5)} size={58} rot={2} /><Vig /></Stage>; };

// 1 — the prince comes to the podium; Maryam watches from the side; cameras flash
const S1: React.FC = () => { const t = useT(), a = CUT[1], k = lerp(t, a - 0.5, a + 1.5, 0, 1), x = 260 + k * 430, step = k < 1 ? Math.abs(Math.sin(t * 8)) * 10 : 0;
  const fl = [a + 0.5, a + 1.25, a + 1.7, a + 2.6, a + 3.2].map((q) => t >= q && t < q + 0.13 ? 1 - (t - q) / 0.13 : 0);
  return <Stage><Cam z={lerp(t, a, CUT[2], 1, 1.07)} cx={840} cy={480}><Cam z={1.35} cy={330}><Hall t={t} id="1" /></Cam><rect x={-100} y={820} width={2200} height={300} fill="#5a477e" stroke={INK} strokeWidth={7} /><path d="M -100 900 H 2100" stroke="#483868" strokeWidth={6} />
    <Beam id="b1" x={700} a={2} o={0.34} len={1000} />
    <Shadow x={1400} y={905} w={120} /><At x={1400} y={905} h={690} flip><Maryam mood="smile" look={0.9} blink={blinkAt(t, 1)} /></At>
    <Shadow x={x} y={905} w={125} /><At x={x} y={905 - step} h={740} rot={k < 1 ? Math.sin(t * 8) * 1.6 : 0}><Prince look={0.4} blink={blinkAt(t, 2)} talk={t > a + 1.9 ? talkAt(t) : 0} wave={t > a + 2.1 ? 0.12 + Math.sin(t * 4) * 0.05 : 0} /></At>
    <Podium x={700} y={945} s={0.98} /></Cam>
    <Crowd y={1010} n={9} s={0.95} t={t} seed={3} dark={0.35} />
    {fl.map((f, i) => f > 0 && <g key={i} opacity={f}><circle cx={[240, 1120, 420, 1580, 900][i]} cy={960} r={150} fill="#fff" opacity={0.5} /><circle cx={[240, 1120, 420, 1580, 900][i]} cy={960} r={50} fill="#fff" /></g>)}{fl.some((f) => f > 0) && <rect width={W} height={H} fill="#fff" opacity={Math.max(...fl) * 0.22} />}
    <Card x={400} y={120} text="شاهزاده‌ی سعودی" k={pop(t, a + 0.9)} size={66} {...YEL} rot={-3} /><Card x={330} y={236} text="ترکی الفیصل" k={pop(t, a + 1.3)} size={52} rot={2} /><Card x={1480} y={170} text="مریم رجوی" k={pop(t, a + 2.1)} size={62} rot={2} /><Vig /></Stage>; };

// 2 — close on the prince: «مرحوم»
const S2: React.FC = () => { const t = useT(), a = CUT[2], k = pop(t, a + 0.35);
  return <Stage><Cam z={lin(t, a, CUT[3], 1, 1.05)} cx={600}><Cam z={1.7} cy={300}><Hall t={t} id="2" /></Cam><rect x={-100} y={-100} width={2200} height={1300} fill="#1a1440" opacity={0.45} /><Beam id="b2" x={600} a={0} o={0.35} />
    <At x={600} y={1382} h={1500}><Prince look={0.5} talk={talkAt(t)} blink={0} /></At><Podium x={600} y={1500} s={1.6} /></Cam>
    <g transform={`translate(1330 400) scale(${k})`}><path d="M -400 -190 H 400 Q 440 -190 440 -150 V 130 Q 440 170 400 170 H -300 L -420 250 L -380 170 Q -440 170 -440 130 V -150 Q -440 -190 -400 -190 Z" fill="#fff" stroke={INK} strokeWidth={10} strokeLinejoin="round" /><Txt x={0} y={-50} s={78}>شوهرِ</Txt><Txt x={0} y={104} s={150} fill="#e2372b">مرحومت</Txt></g><Vig /></Stage>; };

// 3 — Maryam's smile freezes, the light goes cold
const S3: React.FC = () => { const t = useT(), a = CUT[3], hit = t > a + 0.4, c = lerp(t, a + 0.35, a + 0.8, 0, 1);
  return <Stage><Cam z={lin(t, a, CUT[4], 1.02, 1.14)} cy={420}><Cam z={1.7} cy={300}><Hall t={t} id="3" /></Cam><rect x={-100} y={-100} width={2200} height={1300} fill="#0c1440" opacity={0.35 + c * 0.4} /><Beam id="b3" x={960} a={0} o={0.4} c={hit ? "#b8d0ff" : "#fff2c4"} />
    <At x={960} y={1390} h={1460}><Maryam mood={hit ? "neutral" : "smile"} look={hit ? -1 : 0} blink={t > a + 0.36 && t < a + 0.5 ? 1 : 0} /></At></Cam><Vig o={0.4 + c * 0.35} /></Stage>; };

// 4 — his picture on the wall: «late?» against «alive!»
const S4: React.FC = () => { const t = useT(), a = CUT[4], s1 = a + 0.75, s2 = a + 2.35, sh = [s1, s2].reduce((v, q) => v + (t > q && t < q + 0.3 ? Math.sin(t * 90) * 14 * (1 - (t - q) / 0.3) : 0), 0);
  const stamp = (q: number) => t < q ? 0 : lin(t, q, q + 0.13, 2.4, 1);
  return <Stage><Cam z={lin(t, a, CUT[5], 1, 1.06)} dx={sh}><Grad id="w4" a="#5b3a2a" b="#2c1a16" />{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${i * 150 - 60} -60 V 1140`} stroke="#000" strokeWidth={5} opacity={0.16} />)}
    <Beam id="b4" x={960} a={0} o={0.5} />
    <path d="M 960 40 L 760 150 M 960 40 L 1160 150" stroke={INK} strokeWidth={6} /><circle cx={960} cy={40} r={13} fill="#d4af37" stroke={INK} strokeWidth={5} />
    <g transform={`rotate(${Math.sin(t * 1.3) * 0.9} 960 40)`}><rect x={672} y={166} width={600} height={740} fill="#000" opacity={0.3} /><rect x={660} y={150} width={600} height={740} fill="#c89a3c" stroke={INK} strokeWidth={10} /><rect x={704} y={194} width={512} height={652} fill="#9fb0b8" stroke={INK} strokeWidth={7} /><clipPath id="fr4"><rect x={707} y={197} width={506} height={646} /></clipPath>
      <g clipPath="url(#fr4)"><At x={960} y={1390} h={1290}><Rajavi variant="suit" mood="smile" blink={0} look={t > s2 ? Math.sin(t * 3) : 0} /></At></g>
      <path d="M 660 150 L 800 150 L 660 300 Z" fill="#141414" stroke={INK} strokeWidth={6} opacity={lin(t, s1, s1 + 0.15, 0, 1) * (1 - lin(t, s2, s2 + 0.15, 0, 1))} /></g>
    {t >= s1 && <g transform={`translate(430 480) rotate(-12) scale(${stamp(s1)})`} opacity={t > s2 ? 0.55 : 1}><rect x={-250} y={-105} width={500} height={200} rx={18} fill="#f4ecd8" stroke="#c4161c" strokeWidth={16} /><Txt x={0} y={42} s={128} fill="#c4161c">مرحوم؟</Txt></g>}
    {t >= s2 && <g transform={`translate(1490 560) rotate(9) scale(${stamp(s2)})`}><rect x={-270} y={-110} width={540} height={210} rx={18} fill="#f4ecd8" stroke="#1f7a46" strokeWidth={16} /><Txt x={0} y={42} s={124} fill="#1f7a46">زنده‌ست!</Txt></g>}
    </Cam><Vig o={0.55} /></Stage>; };

// 5 — the desert road, 1367: his army rolls toward Tehran
const S5: React.FC = () => { const t = useT(), a = CUT[5], r = (t - a) * 230;
  return <Stage><Cam z={lin(t, a, CUT[6], 1.02, 1.08)} cx={1100}><Grad id="d5" a="#e8824a" b="#ffe0a0" /><circle cx={1380} cy={430} r={120} fill="#fff0b0" />
    <path d="M -100 640 L 180 420 L 420 560 L 700 360 L 980 580 L 1280 430 L 1560 590 L 1820 440 L 2100 640 V 800 H -100 Z" fill="#b8694a" /><path d="M -100 700 Q 500 580 1000 680 T 2100 640 V 900 H -100 Z" fill="#cf8c56" />
    <rect x={-100} y={760} width={2200} height={400} fill="#d9a868" stroke={INK} strokeWidth={6} /><path d="M -100 830 H 2100 V 975 H -100 Z" fill="#6b6058" stroke={INK} strokeWidth={6} /><path d="M -100 902 H 2100" stroke="#f0dfae" strokeWidth={9} strokeDasharray="90 60" />
    <g transform="translate(1530 800)"><path d="M -110 0 V -200 M 110 0 V -200" stroke="#5a5a5a" strokeWidth={16} /><rect x={-200} y={-380} width={400} height={190} rx={14} fill="#1f6b45" stroke={INK} strokeWidth={8} /><rect x={-186} y={-366} width={372} height={162} rx={8} fill="none" stroke="#fff" strokeWidth={6} /><Txt x={-20} y={-255} s={92} fill="#fff">تهران</Txt><path d="M 120 -285 h 40 m -16 -16 l 18 16 l -18 16" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" /></g>
    {[1180, 700, 220, -260].map((q, i) => <g key={i}>{Array.from({ length: 6 }, (_, j) => { const k = (t * 0.8 + j / 6 + i * 0.13) % 1; return <circle key={j} cx={q + r - 170 - k * 170} cy={862 - k * 70} r={18 + k * 46} fill="#e8c890" opacity={0.6 * (1 - k)} />; })}<Tank x={q + r} y={872} s={0.82} t={t + i} roll={r} /></g>)}
    </Cam>
    <Shadow x={330} y={1235} w={220} /><HideRightArm.Provider value><At x={330} y={1240} h={1080}><Rajavi variant="uniform" mood="stern" look={1} talk={talkAt(t)} blink={blinkAt(t, 2)} /></At></HideRightArm.Provider>
    <Sleeve d={`M 448 795 Q 560 790 ${650 + Math.sin(t * 5) * 8} ${690 + Math.sin(t * 5) * 6}`} hx={664 + Math.sin(t * 5) * 8} hy={682 + Math.sin(t * 5) * 6} c="#8a8458" skin="#e2b898" w={36} />
    <Card x={800} y={180} text="۱۳۶۷" k={pop(t, a + 0.4)} size={120} {...YEL} rot={-3} /><Vig /></Stage>; };

// 6 — alone in a spotlight; he turns to a shadow and is gone, while the years run on
const S6: React.FC = () => { const t = useT(), a = CUT[6], gone = lerp(t, a + 0.7, a + 1.5, 0, 1), out = lerp(t, a + 1.7, a + 2.4, 1, 0), yr = Math.round(lerp(t, a + 0.8, a + 2.7, 1382, 1405));
  return <Stage><Cam z={lin(t, a, CUT[7], 1.06, 1)}><Grad id="n6" a="#0c0f1f" b="#1d2238" /><rect x={-100} y={850} width={2200} height={300} fill="#141829" /><Beam id="b6" x={960} a={0} o={0.55 - 0.2 * gone} /><ellipse cx={960} cy={930} rx={300} ry={48} fill="#fff2c4" opacity={0.3} />
    <defs><filter id="blk"><feColorMatrix type="matrix" values="0 0 0 0 0.03 0 0 0 0 0.04 0 0 0 0 0.09 0 0 0 1 0" /></filter></defs>
    <g opacity={1 - gone}><At x={960} y={935} h={780}><Rajavi variant="uniform" mood="neutral" /></At></g><g opacity={gone * out} filter="url(#blk)"><At x={960} y={935} h={780}><Rajavi variant="uniform" /></At></g>
    {gone > 0.6 && <g transform={`translate(960 600) scale(${pop(t, a + 1.9)})`}><Txt x={0} y={150} s={440} fill="#ffcc33">؟</Txt></g>}
    {Array.from({ length: 26 }, (_, i) => <circle key={i} cx={960 + (rnd(i) - 0.5) * 460} cy={(rnd(i + 9) * 900 + t * (14 + rnd(i) * 18)) % 920} r={2 + rnd(i + 3) * 3} fill="#fff2c4" opacity={0.4} />)}</Cam>
    <Card x={1500} y={420} text={String(yr)} k={pop(t, a + 0.5)} size={130} {...(yr >= 1405 ? RED : YEL)} rot={3} /><Vig o={0.6} /></Stage>; };

// 7 — Tehran by night, 1344: one window is still lit
const S7: React.FC = () => { const t = useT(), a = CUT[7], z = lerp(t, a - 0.2, CUT[8] + 0.2, 1, 1.75);
  return <Stage><Cam z={z} cx={1286} cy={520}><Grad id="n7" a="#0b1430" b="#33457f" />{Array.from({ length: 60 }, (_, i) => <circle key={i} cx={rnd(i) * 1920} cy={rnd(i + 70) * 420} r={1.5 + rnd(i + 5) * 2.5} fill="#fff" opacity={0.4 + 0.5 * Math.abs(Math.sin(t * 2 + i))} />)}
    <circle cx={330} cy={170} r={70} fill="#fff3cf" /><circle cx={362} cy={152} r={62} fill="#101a3a" />
    <path d="M -100 700 L 200 420 L 480 560 L 800 330 L 1150 540 L 1500 380 L 2050 640 V 900 H -100 Z" fill="#1b2750" /><path d="M 740 380 L 800 330 L 870 378 L 820 392 Z" fill="#cfd8ee" />
    <g transform="translate(-100 0)"><OldTehran y={920} night lit={0} /></g><g transform="translate(1010 0)"><OldTehran y={920} night lit={0} /></g>
    <rect x={-100} y={920} width={2200} height={260} fill="#1c1f30" stroke={INK} strokeWidth={6} />
    <defs><radialGradient id="gl7"><stop offset="0" stopColor="#ffc860" stopOpacity={0.6} /><stop offset="1" stopColor="#ffc860" stopOpacity={0} /></radialGradient></defs><g transform="translate(276 0)"><circle cx={1010} cy={520} r={260} fill="url(#gl7)" /><rect x={930} y={440} width={160} height={150} fill="#ffd88a" stroke={INK} strokeWidth={9} /><path d="M 930 440 h 46 q -8 80 -46 150 Z M 1090 440 h -46 q 8 80 46 150 Z" fill="#b5493c" stroke={INK} strokeWidth={5} />
    <g fill="#3a2418"><circle cx={990} cy={545} r={17} /><circle cx={1032} cy={540} r={17} /><path d="M 966 590 q 24 -46 48 0 Z M 1008 590 q 24 -50 50 0 Z" /></g></g></Cam>
    <Card x={400} y={330} text="تهران، ۱۳۴۴" k={pop(t, a + 0.25)} size={88} {...YEL} rot={-3} /><Vig o={0.55} /></Stage>; };

// 8 — the three founders round the table; the Shah looks down from the newspaper on the wall
const S8: React.FC = () => { const t = useT(), a = CUT[8], names = ["بدیع‌زادگان", "حنیف‌نژاد", "سعید محسن"], cross = a + 2.45;
  return <Stage><Cam z={lin(t, a, CUT[9], 1, 1.07)} cy={600}><Grad id="r8" a="#5a3b2a" b="#8a5b3a" />{Array.from({ length: 13 }, (_, i) => <path key={i} d={`M ${i * 160} -50 V 860`} stroke="#3c251a" strokeWidth={4} opacity={0.35} />)}
    <rect x={-100} y={850} width={2200} height={300} fill="#4a2c1e" stroke={INK} strokeWidth={7} />
    <g transform="translate(270 330) rotate(-4)"><rect x={-150} y={-190} width={300} height={390} fill="#efe3c4" stroke={INK} strokeWidth={7} /><Txt x={0} y={-132} s={46}>روزنامه</Txt><rect x={-112} y={-112} width={224} height={210} fill="#b9b2a0" stroke={INK} strokeWidth={5} /><clipPath id="sh8"><rect x={-110} y={-110} width={220} height={206} /></clipPath><g clipPath="url(#sh8)"><At x={0} y={253} h={420}><Shah variant="uniform" mood="neutral" /></At></g>{[118, 138, 158, 178].map((y) => <path key={y} d={`M -112 ${y} H 112`} stroke="#6a6250" strokeWidth={6} />)}
      {t > cross && <g fill="none" stroke="#e2372b" strokeWidth={22} strokeLinecap="round"><path d="M -100 -95 L 100 85" strokeDasharray={280} strokeDashoffset={lin(t, cross, cross + 0.18, 280, 0)} /><path d="M 100 -95 L -100 85" strokeDasharray={280} strokeDashoffset={lin(t, cross + 0.2, cross + 0.38, 280, 0)} /></g>}</g>
    <g transform="translate(1660 300)">{[0, 1].map((r) => <g key={r}><rect x={-170} y={70 + r * 170} width={340} height={18} fill="#6e4429" stroke={INK} strokeWidth={5} />{Array.from({ length: 8 }, (_, i) => <rect key={i} x={-160 + i * 40} y={70 + r * 170 - 86 - rnd(i + r * 9) * 34} width={34} height={86 + rnd(i + r * 9) * 34} fill={["#a93a32", "#2f5d7c", "#d1a13d", "#3f6d4a", "#7a4f86"][(i + r * 2) % 5]} stroke={INK} strokeWidth={4} />)}</g>)}</g>
    <path d="M 960 -20 V 130" stroke={INK} strokeWidth={6} /><path d="M 880 190 Q 890 120 960 120 Q 1030 120 1040 190 Z" fill="#2f6b4a" stroke={INK} strokeWidth={7} /><circle cx={960} cy={196} r={24} fill="#fff3b8" stroke={INK} strokeWidth={5} /><path d="M 890 200 L 420 1080 H 1500 L 1030 200 Z" fill="#ffdf90" opacity={0.17 + Math.sin(t * 11) * 0.012} />
    {[620, 960, 1300].map((x, i) => <At key={i} x={x} y={1110 + (i === 1 ? -20 : 0) + Math.sin(t * 2 + i) * 3} h={840} flip={i === 2} rot={Math.sin(t * 1.5 + i * 2) * 0.8}><Founder seed={[2, 0, 1][i]} mood={t > cross ? "stern" : "neutral"} look={i === 1 ? Math.sin(t * 2) : 0.8} blink={blinkAt(t, i * 2)} talk={i === 1 && t < cross ? talkAt(t) : 0} /></At>)}
    <path d="M 380 850 H 1540 L 1660 1000 H 260 Z" fill="#9a6238" stroke={INK} strokeWidth={8} strokeLinejoin="round" /><path d="M 260 1000 H 1660 V 1100 H 260 Z" fill="#7a4a29" stroke={INK} strokeWidth={8} />
    <g stroke={INK} strokeWidth={5} strokeLinejoin="round"><path d="M 830 930 L 960 948 L 1090 930 L 1070 880 L 960 894 L 850 880 Z" fill="#fff8e4" /><path d="M 960 948 V 894 M 866 896 l 76 11 M 862 912 l 80 12 M 1054 896 l -76 11 M 1058 912 l -80 12" strokeWidth={3} fill="none" /><rect x={500} y={888} width={170} height={28} fill="#a93a32" /><rect x={512} y={862} width={150} height={26} fill="#2f5d7c" /><path d="M 1240 880 h 60 l -8 52 h -44 Z" fill="#c96a2e" /><ellipse cx={1270} cy={934} rx={46} ry={9} fill="#f4ecd8" /></g>
    {[0, 1, 2].map((i) => <path key={i} d={`M ${1258 + i * 12} 868 q ${Math.sin(t * 3 + i) * 14} -24 0 -50`} stroke="#fff" strokeWidth={4} opacity={0.35} fill="none" strokeLinecap="round" />)}</Cam>
    {[620, 960, 1300].map((x, i) => <Card key={i} x={x} y={238 - (i === 1 ? 14 : 0)} text={names[i]} k={pop(t, a + 0.35 + i * 0.35)} size={42} rot={[-3, 0, 3][i]} />)}<Vig o={0.55} /></Stage>; };

// 9 — the street goes up
const S9: React.FC = () => { const t = useT(), a = CUT[9], hit = a + 0.42, k = lin(t, hit, hit + 1.25, 0, 1), sh = t > hit ? Math.sin(t * 85) * 34 * Math.max(0, 1 - (t - hit) / 0.8) : 0;
  return <Stage><Cam z={1.06 + (t > hit ? 0.05 : 0)} dx={sh} dy={sh * 0.6}><Grad id="d9" a={t > hit ? "#8a3a2a" : "#6fa8d8"} b={t > hit ? "#ffb060" : "#e6f0f4"} /><g transform="translate(-100 0)"><OldTehran y={860} /></g><g transform="translate(1010 0)"><OldTehran y={860} /></g>
    <rect x={-100} y={860} width={2200} height={300} fill="#8f8478" stroke={INK} strokeWidth={6} /><path d="M -100 985 H 2100" stroke="#efe4c4" strokeWidth={9} strokeDasharray="90 60" />
    {t < hit + 0.06 && <g transform="translate(960 850)"><path d="M -46 -20 Q -46 -70 0 -70 Q 46 -70 46 -20 Z" fill="#5a4030" stroke={INK} strokeWidth={7} /><rect x={-66} y={-26} width={132} height={76} rx={10} fill="#6b4a34" stroke={INK} strokeWidth={7} /><circle cx={0} cy={8} r={13} fill={Math.sin(t * 40) > 0 ? "#ff3020" : "#5a1410"} stroke={INK} strokeWidth={4} /></g>}
    <Boom x={960} y={720} k={k} s={1.9} />
    {t > hit && Array.from({ length: 34 }, (_, i) => { const d = t - hit, an = rnd(i) * Math.PI, v = 700 + rnd(i + 40) * 900; return <rect key={i} x={-16} y={-12} width={20 + rnd(i + 5) * 26} height={16 + rnd(i + 6) * 18} fill={["#b88a64", "#8a5a3a", "#4a3a30", "#d8c0a0"][i % 4]} stroke={INK} strokeWidth={4} transform={`translate(${960 + Math.cos(an) * v * d} ${760 - Math.sin(an) * v * d + 900 * d * d}) rotate(${d * 500 * (rnd(i) - 0.5)})`} />; })}</Cam>
    {t > hit && t < hit + 0.12 && <rect width={W} height={H} fill="#fff" opacity={0.9 * (1 - (t - hit) / 0.12)} />}<Vig o={0.45} /></Stage>; };

// 10 — the handshake with Saddam; it freezes into red on the last beat
const S10: React.FC = () => { const t = useT(), a = CUT[10], z = a + 1.05, red = t > z, sk = red ? 0 : Math.sin(t * 13) * 9, k = lerp(t, a - 0.1, a + 0.3, 0, 1);
  const L = 620 - (1 - k) * 160, R = 1300 + (1 - k) * 160;
  return <Stage><Cam z={red ? 1.1 : lin(t, a, z, 1, 1.05)} cy={560}><Grad id="p10" a="#6a1f1c" b="#b5503a" />{[200, 700, 1220, 1720].map((x) => <g key={x}><rect x={x - 50} y={-50} width={100} height={940} fill="#d8b878" stroke={INK} strokeWidth={7} /><path d={`M ${x - 18} -50 V 890 M ${x + 18} -50 V 890`} stroke="#a88a50" strokeWidth={6} /></g>)}
    <rect x={-100} y={880} width={2200} height={300} fill="#7a2a26" stroke={INK} strokeWidth={7} /><IraqFlag x={1420} y={150} w={300} t={t} pole={false} /><MekFlag x={330} y={150} w={300} t={t} pole={false} />
    <Shadow x={L} y={1090} w={190} /><Shadow x={R} y={1090} w={190} />
    <HideRightArm.Provider value><At x={L} y={1095} h={930}><Rajavi variant="uniform" mood="smile" look={1} /></At></HideRightArm.Provider><HideRightArm.Provider value><At x={R} y={1095} h={930} flip><Saddam variant="uniform" mood="smug" look={1} /></At></HideRightArm.Provider>
    <Sleeve d={`M ${R - 118} 700 Q ${R - 190} 790 ${968} ${760 + sk}`} hx={972} hy={760 + sk} c="#5a6236" skin="#c99468" w={40} /><Sleeve d={`M ${L + 104} 712 Q ${L + 190} 800 ${946} ${764 + sk}`} hx={950} hy={764 + sk} c="#8a8458" skin="#e2b898" w={36} />
    </Cam>{red && <rect width={W} height={H} fill="#d01818" style={{ mixBlendMode: "multiply" }} opacity={0.85} />}{red && t < z + 0.1 && <rect width={W} height={H} fill="#fff" opacity={1 - (t - z) / 0.1} />}
    <Card x={960} y={190} text="صدام حسین" k={pop(t, a + 0.25)} size={84} {...YEL} rot={-2} /><rect width={W} height={H} fill="#000" opacity={lin(t, 29.82, 29.97, 0, 1)} /><Vig o={0.5} /></Stage>; };

const SC = [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10];

// captions: [start, end, text, index of the yellow word]
const CAP: [number, number, string, number][] = [
  [0.3, 1.45, "تابستون ۱۳۹۵،", 1], [1.45, 2.6, "نزدیک پاریس؛", 1], [2.6, 4.2, "یه سالن، پر از آدم.", 1],
  [4.2, 5.7, "یه شاهزاده‌ی سعودی", 1], [5.7, 6.7, "میره پشت تریبون،", 2], [6.7, 8, "و به مریم رجوی میگه:", 2],
  [8, 9.5, "«شوهر مرحومت،", 1], [9.5, 11, "مسعود رجوی.»", 0],
  [11, 12, "ولی یه مشکل هست:", 2], [12, 13.2, "سازمان مجاهدین میگه", 1], [13.2, 14.8, "مسعود زنده‌ست!", 1],
  [14.8, 15.9, "مردی که یه روز،", 0], [15.9, 17.2, "برای گرفتن تهران", 2], [17.2, 18.6, "ارتش فرستاد؛", 0],
  [18.6, 20.2, "و بیشتر از بیست ساله،", 3], [20.2, 22, "هیچ‌کس ندیدتش.", 0],
  [22, 23.6, "سازمانش با سه تا جوون شروع شد،", 4], [23.6, 25.3, "که می‌خواستن مردم رو", 2], [25.3, 27, "از دست شاه نجات بدن.", 2],
  [27, 28.4, "ولی کارش رسید به بمب،", 4], [28.4, 29.8, "به صدام!", 1],
];
const Captions: React.FC = () => { const t = useCurrentFrame() / FPS, c = CAP.find((q) => t >= q[0] && t < q[1]); if (!c) return null; const w = c[2].split(" ");
  return <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 46 }}><div style={{ direction: "rtl", fontFamily: FONT_NUM, fontSize: 64, lineHeight: 1.25, whiteSpace: "nowrap", transform: `scale(${interpolate(t - c[0], [0, 0.12], [0.86, 1], ox)})`, WebkitTextStroke: "10px #000", paintOrder: "stroke fill", textShadow: "0 5px 0 rgba(0,0,0,.4)" }}>{w.map((q, i) => <span key={i} style={{ color: i === c[3] ? "#ffcc33" : "#fff" }}>{q}{i < w.length - 1 ? " " : ""}</span>)}</div></AbsoluteFill>; };

export const V34Preview: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => <AbsoluteFill style={{ background: "#000" }}>
  {SC.map((S, i) => { const f = Math.round(CUT[i] * FPS), e = Math.round(CUT[i + 1] * FPS); return <Sequence key={i} from={f} durationInFrames={e - f}><Start.Provider value={f / FPS}><S /></Start.Provider></Sequence>; })}
  <Captions />{withAudio && <Audio src={staticFile("v34/preview.mp3")} />}
</AbsoluteFill>;
