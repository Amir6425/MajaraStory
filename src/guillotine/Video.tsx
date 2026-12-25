import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from "remotion";
import { FONT_EN, FONT_NUM } from "../fonts";
import { Citizen, Condemned, Executioner } from "../characters/GuillotineCast";
import { B_H, BladeUnit, Bolt, DECK, GL, GR, INK, LUN, M_H, M_TOP_DOWN, M_TOP_UP, PL, PR, PW, Paris, Scaffold, TOP, Wood, fade, k } from "./Mechanism";
import { AUDIO_LEN as FA_LEN, WORDS as FA_WORDS } from "./words";
import { AUDIO_LEN as EN_LEN, WORDS as EN_WORDS, EN_MAP } from "./words-en";
import { EN_TEXT } from "./text-en";

// «اگه با گیوتین اعدامت می‌کردن، چه اتفاق‌هایی برات می‌افتاد؟» — raw Persian version (no watermark, no ending).
// Everything is driven by the narration's word timings. Front view of the machine (camera moves, cutaways, close-ups),
// a comparison panel for the angled edge, and a side view for the tilting plank. No blood, no victim on screen at the
// moment of the drop: it cuts to black before the blade reaches the collar.

const FPS = 30;
export const GUILLOTINE_FRAMES = Math.round((FA_LEN + 0.4) * FPS);
export const GUILLOTINE_EN_FRAMES = Math.round((EN_LEN + 0.4) * FPS);
const build = (WORDS: [number, number, string][], AUDIO_LEN: number, en: boolean, audio: string, MAP: (i: number) => number) => {
const wn = (i: number) => WORDS[MAP(i)][0];
const we = (i: number) => WORDS[MAP(i)][1];
const tx = (x: string) => (en ? EN_TEXT[x] ?? x : x);
const FF = en ? FONT_EN : FONT_NUM;
const DIR = en ? "ltr" : "rtl";
const DIG = (d: string) => (en ? d : "۰۱۲۳۴۵۶۷۸۹"[+d]);

// scene boundaries (sentence starts)
const S = { hook: 0, steps: wn(9), groove: wn(24), blade: wn(39), angle: wn(56), compare: wn(65), rope: wn(75), latch: wn(89), strap: wn(104), tilt: wn(111), collar: wn(119), lever: wn(134), fall: wn(143), time: wn(155), end: wn(164) };
const BLACK0 = 0; // set below
const DROP0 = wn(143) + 0.1, DROP1 = we(160) + 0.1; // the slow-motion fall, timer reaches 0.68 on «دهم»
const pOf = (t: number) => Math.max(0, Math.min(1, (t - DROP0) / (DROP1 - DROP0)));
const CONTACT = DROP0 + 0.9 * (DROP1 - DROP0); // the blade reaches the collar → black

type Cam = { s: number; x: number; y: number };
const lerpCam = (t: number, keys: [number, number, number, number][]): Cam => {
  if (t <= keys[0][0]) return { s: keys[0][1], x: keys[0][2], y: keys[0][3] };
  let i = 0;
  while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
  const [t0, s0, x0, y0] = keys[i], [t1, s1, x1, y1] = keys[i + 1];
  return { s: k(t, t0, t1, s0, s1), x: k(t, t0, t1, x0, x1), y: k(t, t0, t1, y0, y1) };
};
const FULL: [number, number, number] = [1.05, 540, 940];
const CAM_KEYS: [number, number, number, number][] = [
  [0.2, 2.7, 540, 500], [3.9, ...FULL],
  [S.steps, 1.6, 540, 1460], [S.steps + 2.6, ...FULL],
  [S.groove, ...FULL], [S.groove + 1.2, 1.25, 600, 860], [S.blade - 0.1, 1.25, 600, 860],
  [S.blade + 0.5, 2.1, 540, 470], [S.angle - 0.05, 2.1, 540, 470],
  [S.angle + 0.5, 2.9, 520, 590], [S.compare, 2.9, 520, 590],
  [S.rope, ...FULL], [S.latch - 0.05, ...FULL],
  [S.latch + 0.45, 3.2, 548, TOP + 40], [S.strap, 3.2, 548, TOP + 40],
  [S.collar, 2.5, 540, LUN], [S.lever - 0.05, 2.5, 540, LUN],
  [S.lever + 0.4, 2.3, 700, 700], [we(137) + 0.4, 2.3, 700, 700], [we(137) + 0.7, 3.2, 548, TOP + 40], [S.fall - 0.05, 3.2, 548, TOP + 40],
  [S.fall + 0.35, ...FULL], [S.end, ...FULL],
  [S.end + 0.01, 2.4, 540, 1080], [S.end + 1.4, 2.4, 540, 1080], [S.end + 2.4, ...FULL], [AUDIO_LEN + 1, ...FULL],
];

// ── Persian callout (screen space)
const Tag: React.FC<{ sx: number; sy: number; lx: number; ly: number; text: string; sub?: string; a: number; accent?: string }> = ({ sx, sy, lx, ly, text, sub, a, accent = "#ffcc33" }) => {
  if (a <= 0) return null;
  const w = Math.max(text.length * 30, (sub?.length ?? 0) * 19) + 56;
  const bx = Math.max(30, Math.min(1050 - w, lx - w / 2));
  const ex = Math.max(bx + 20, Math.min(bx + w - 20, sx));
  const s = 0.6 + 0.4 * Math.min(1, a * 1.5);
  return (
    <g opacity={Math.min(1, a * 1.4)}>
      <path d={`M ${sx} ${sy} L ${ex} ${ly}`} stroke="#fff" strokeWidth={6} strokeDasharray={`${a * 700} 700`} />
      <path d={`M ${sx} ${sy} L ${ex} ${ly}`} stroke={INK} strokeWidth={2} strokeDasharray={`${a * 700} 700`} />
      <circle cx={sx} cy={sy} r={12} fill={accent} stroke={INK} strokeWidth={4} />
      <g transform={`translate(${bx + w / 2} ${ly}) scale(${s}) translate(${-w / 2} 0)`}>
        <rect x={0} y={-46} width={w} height={sub ? 122 : 86} rx={16} fill="#15110e" stroke={accent} strokeWidth={4} />
        <text x={w / 2} y={12} textAnchor="middle" direction={DIR} fontFamily={FF} fontSize={48} fill="#fff">{text}</text>
        {sub && <text x={w / 2} y={60} textAnchor="middle" direction={DIR} fontFamily={FF} fontSize={32} fill={accent}>{sub}</text>}
      </g>
    </g>
  );
};
const Badge: React.FC<{ x: number; y: number; text: string; a: number; bg?: string; size?: number }> = ({ x, y, text, a, bg = "#c8302a", size = 64 }) => {
  if (a <= 0) return null;
  const w = text.length * size * 0.56 + 70;
  const s = interpolate(a, [0, 0.6, 1], [0.4, 1.12, 1]);
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(-3)`} opacity={Math.min(1, a * 2)}>
      <rect x={-w / 2} y={-size * 0.85} width={w} height={size * 1.55} rx={18} fill={bg} stroke={INK} strokeWidth={6} />
      <text x={0} y={size * 0.28} textAnchor="middle" direction={DIR} fontFamily={FF} fontSize={size} fill="#fff">{text}</text>
    </g>
  );
};
const Burst: React.FC<{ x: number; y: number; t: number; t0: number; text: string }> = ({ x, y, t, t0, text }) => {
  const a = t - t0;
  if (a < 0 || a > 0.7) return null;
  const s = interpolate(a, [0, 0.12, 0.7], [0.3, 1.15, 1]), o = 1 - fade(t, t0 + 0.45, t0 + 0.7);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      {Array.from({ length: 10 }, (_, i) => { const r = (i / 10) * Math.PI * 2; return <path key={i} d={`M ${Math.cos(r) * 70} ${Math.sin(r) * 70} L ${Math.cos(r) * 120} ${Math.sin(r) * 120}`} stroke="#ffcc33" strokeWidth={10} strokeLinecap="round" />; })}
      <text x={0} y={22} textAnchor="middle" direction={DIR} fontFamily={FF} fontSize={70} fill="#fff" stroke={INK} strokeWidth={10} paintOrder="stroke">{text}</text>
    </g>
  );
};

// hair seen in the neck hole (the head is face-down, beyond the collar)
const HeadInHole: React.FC<{ a: number }> = ({ a }) => a <= 0 ? null : (
  <g opacity={a}>
    <ellipse cx={540} cy={LUN + 6} rx={40} ry={36} fill="#6a4a2a" stroke={INK} strokeWidth={3} />
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${514 + i * 9} ${LUN - 18} q 4 18 0 40`} stroke="#4a3018" strokeWidth={3} fill="none" />)}
  </g>
);

// ── the machine, front view (world coordinates)
type MachineProps = {
  t: number; cut: number; my: number; jaw: number; lever: number; lunUp: number; head: number; glint: number;
  explode: number; hiBlade: number; hiWeight: number; hiGroove: number; ropeRun: number; edgeGlow: number; dust: number;
};
const Machine: React.FC<MachineProps> = ({ t, cut, my, jaw, lever, lunUp, head, glint, explode, hiBlade, hiWeight, hiGroove, ropeRun, edgeGlow, dust }) => {
  const ex = explode * 80;
  return (
    <g>
      <Paris t={t} />
      <Scaffold />
      {/* bascule (tilting plank) lying horizontal, empty, and its pivot */}
      <Wood x={GR + 10} y={LUN + 120} w={330} h={30} id="vBasc" />
      <path d={`M ${GR + 160} ${LUN + 150} L ${GR + 130} ${DECK} M ${GR + 160} ${LUN + 150} L ${GR + 190} ${DECK}`} stroke="#4a2f1c" strokeWidth={14} />
      <circle cx={GR + 160} cy={LUN + 150} r={10} fill="#55595f" stroke={INK} strokeWidth={3} />
      {/* basket */}
      <path d={`M ${GL - 150} ${DECK} L ${GL - 160} ${DECK - 90} H ${GL - 20} L ${GL - 30} ${DECK} Z`} fill="#8a6a3a" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${GL - 158 + i * 2} ${DECK - 80 + i * 18} H ${GL - 22 - i * 2}`} stroke="#5a4320" strokeWidth={3} />)}
      {/* grooves */}
      {[GL - 16, GR].map((x, i) => (
        <g key={i}>
          <rect x={x} y={TOP} width={16} height={DECK - TOP} fill="#1a120c" opacity={0.4 + 0.6 * cut} />
          <rect x={x + 3} y={TOP} width={10} height={DECK - TOP} fill="#9aa3ab" opacity={0.25 + 0.55 * cut} />
          {hiGroove > 0 && <rect x={x - 6} y={TOP} width={28} height={DECK - TOP} fill="#7fd3ff" opacity={0.35 * hiGroove} rx={8} />}
        </g>
      ))}
      <rect x={GL} y={TOP + 10} width={GR - GL} height={LUN - 60 - TOP - 10} fill="#2a1d14" opacity={0.55} />
      {/* lunette: lower half fixed, upper half slides in the grooves */}
      <Wood x={GL} y={LUN} w={GR - GL} h={50} id="vLunB" />
      <path d={`M ${540 - 44} ${LUN} A 44 44 0 0 0 ${540 + 44} ${LUN} Z`} fill="#120c08" stroke={INK} strokeWidth={3} />
      <HeadInHole a={head} />
      <g transform={`translate(0 ${-lunUp})`}>
        <Wood x={GL} y={LUN - 50} w={GR - GL} h={50} id="vLunT" />
        <path d={`M ${540 - 44} ${LUN} A 44 44 0 0 1 ${540 + 44} ${LUN} Z`} fill={head > 0 && lunUp < 4 ? "#6a4a2a" : "#120c08"} stroke={INK} strokeWidth={3} />
        {[GL + 20, GR - 20].map((x, i) => <Bolt key={i} x={x} y={LUN - 25} />)}
      </g>
      {/* blade unit, optionally exploded: weight up, blade down */}
      <g>
        <defs><clipPath id="vTop"><rect x={0} y={-2000} width={1080} height={my + M_H + 2000} /></clipPath><clipPath id="vBot"><rect x={0} y={my + M_H} width={1080} height={2000} /></clipPath></defs>
        <g transform={`translate(0 ${-ex * 0.5})`} clipPath="url(#vTop)"><BladeUnit y={my} glint={glint} /></g>
        <g transform={`translate(0 ${ex})`} clipPath="url(#vBot)"><BladeUnit y={my} glint={glint} /></g>
        {explode > 0.05 && [GL + 30, 540, GR - 30].map((x, i) => (
          <g key={i} transform={`translate(${x} ${my + M_H + 6}) rotate(${explode * 360})`} opacity={explode}>
            <rect x={-6} y={-30} width={12} height={40} fill="#8a8f96" stroke={INK} strokeWidth={2} /><circle r={10} cy={-34} fill="#8a8f96" stroke={INK} strokeWidth={2} />
          </g>
        ))}
        {hiWeight > 0 && <rect x={GL - 6} y={my - ex * 0.5 - 6} width={GR - GL + 12} height={M_H + 12} rx={10} fill="none" stroke="#ffcc33" strokeWidth={8} opacity={hiWeight} />}
        {hiBlade > 0 && <path d={`M ${GL} ${my + M_H + ex - 4} H ${GR} V ${my + M_H + 64 + ex} L ${GL} ${my + M_H + B_H + 6 + ex} Z`} fill="none" stroke="#7fd3ff" strokeWidth={8} opacity={hiBlade} />}
        {edgeGlow > 0 && <path d={`M ${GL + 4} ${my + M_H + B_H} L ${GR - 4} ${my + M_H + 60}`} stroke="#ff4a3a" strokeWidth={10} opacity={edgeGlow} strokeLinecap="round" />}
      </g>
      {/* shock absorbers */}
      {[GL, GR - 40].map((x, i) => (
        <g key={i}>
          <rect x={x} y={M_TOP_DOWN + M_H} width={40} height={36} rx={6} fill="#7a3a2a" stroke={INK} strokeWidth={3} />
          {[0, 1, 2].map((j) => <path key={j} d={`M ${x + 6} ${M_TOP_DOWN + M_H + 9 + j * 9} H ${x + 34}`} stroke="#4a2018" strokeWidth={2} />)}
        </g>
      ))}
      {/* posts */}
      {[PL, GR].map((x, i) => (
        <g key={i}>
          <Wood x={x} y={TOP - 10} w={PW} h={DECK - TOP + 10} id={`vPost${i}`} vertical o={1 - 0.72 * cut} />
          {cut > 0 && <rect x={x} y={TOP - 10} width={PW} height={DECK - TOP + 10} fill="none" stroke="#ffcc33" strokeWidth={4} strokeDasharray="16 10" opacity={cut} rx={3} />}
          {[TOP + 60, 760, 1300].map((y, j) => <Bolt key={j} x={x + PW / 2} y={y} r={7} />)}
        </g>
      ))}
      {/* crossbeam and pulley */}
      <Wood x={PL - 40} y={TOP - 70} w={PR - PL + 80} h={60} id="vBeam" />
      <path d={`M ${PL - 40} ${TOP - 70} L 540 ${TOP - 120} L ${PR + 40} ${TOP - 70} Z`} fill="#6e4a2c" stroke={INK} strokeWidth={4} />
      <g transform={`rotate(${ropeRun * 4} 540 ${TOP - 130})`}>
        <circle cx={540} cy={TOP - 130} r={26} fill="#55595f" stroke={INK} strokeWidth={4} />
        {[0, 60, 120].map((r) => <path key={r} d={`M 540 ${TOP - 150} V ${TOP - 110}`} stroke="#2a2d31" strokeWidth={4} transform={`rotate(${r} 540 ${TOP - 130})`} />)}
        <circle cx={540} cy={TOP - 130} r={7} fill="#c8ced4" />
      </g>
      {/* rope: from the latch over the pulley and down the left post to the cleat */}
      <path d={`M 540 ${TOP - 104} V ${TOP + 20} M 514 ${TOP - 130} C 470 ${TOP - 130} ${PL - 30} ${TOP - 100} ${PL - 26} ${TOP} V 900`} stroke="#c9a46a" strokeWidth={7} fill="none" />
      <path d={`M 540 ${TOP - 104} V ${TOP + 20} M 514 ${TOP - 130} C 470 ${TOP - 130} ${PL - 30} ${TOP - 100} ${PL - 26} ${TOP} V 900`} stroke="#8a6a3a" strokeWidth={2.5} strokeDasharray="7 7" strokeDashoffset={-ropeRun * 6} fill="none" />
      <rect x={PL - 44} y={890} width={34} height={14} rx={5} fill="#55595f" stroke={INK} strokeWidth={3} />
      {/* release latch */}
      <rect x={540 - 26} y={TOP + 18} width={52} height={30} rx={6} fill="#4a4e54" stroke={INK} strokeWidth={4} />
      <g transform={`rotate(${-jaw} 526 ${TOP + 46})`}><path d={`M 526 ${TOP + 46} C 506 ${TOP + 60} 506 ${TOP + 80} 530 ${M_TOP_UP - 12}`} stroke="#3c4046" strokeWidth={10} fill="none" strokeLinecap="round" /></g>
      <g transform={`rotate(${jaw} 554 ${TOP + 46})`}><path d={`M 554 ${TOP + 46} C 574 ${TOP + 60} 574 ${TOP + 80} 550 ${M_TOP_UP - 12}`} stroke="#3c4046" strokeWidth={10} fill="none" strokeLinecap="round" /></g>
      <circle cx={526} cy={TOP + 46} r={5} fill="#c8ced4" /><circle cx={554} cy={TOP + 46} r={5} fill="#c8ced4" />
      <path d={`M 566 ${TOP + 34} L ${PR + 18} ${TOP + 34} L ${PR + 18} ${720 + lever * 34}`} stroke="#c9a46a" strokeWidth={4} fill="none" />
      <circle cx={PR + 18} cy={TOP + 34} r={9} fill="#55595f" stroke={INK} strokeWidth={3} />
      {/* lever */}
      <g transform={`rotate(${-lever * 55} ${PR + 10} 760)`}>
        <rect x={PR + 4} y={688} width={14} height={80} rx={5} fill="#3c4046" stroke={INK} strokeWidth={3} transform={`rotate(40 ${PR + 10} 760)`} />
        <circle cx={PR + 10 + Math.sin((40 * Math.PI) / 180) * 72} cy={760 - Math.cos((40 * Math.PI) / 180) * 72} r={13} fill="#7a3a2a" stroke={INK} strokeWidth={3} />
      </g>
      <circle cx={PR + 10} cy={760} r={9} fill="#c8ced4" stroke={INK} strokeWidth={3} />
      {/* settling dust on the absorbers */}
      {dust > 0 && Array.from({ length: 16 }, (_, i) => {
        const a = (i / 16) * Math.PI * 2, d = 30 + dust * (120 + (i % 4) * 50);
        const bx = i % 2 ? GL + 20 : GR - 20;
        return <circle key={i} cx={bx + Math.cos(a) * d} cy={M_TOP_DOWN + M_H + 4 + Math.sin(a) * d * 0.4 - dust * 50} r={7 + (i % 3) * 5} fill="#d4c8ae" opacity={(1 - dust) * 0.85} />;
      })}
      {/* crowd in front */}
      {Array.from({ length: 12 }, (_, i) => {
        const x = -120 + i * 120 + (i % 2) * 30, y = 1760 + (i % 3) * 30, bob = Math.sin(t * 2.4 + i) * 6;
        return (
          <g key={i} transform={`translate(${x} ${y + bob})`}>
            <path d="M -70 200 C -70 80 -40 40 0 40 C 40 40 70 80 70 200 Z" fill="#2a2018" />
            <circle cx={0} cy={0} r={44} fill="#3a2c22" />
            {i % 3 !== 1 && <path d="M -44 -6 C -40 -50 30 -60 44 -10 C 30 -24 0 -30 -44 -6 Z" fill="#a8282a" stroke="#1a1410" strokeWidth={3} />}
          </g>
        );
      })}
    </g>
  );
};

// ── groove cross-section magnifier (screen space)
const GrooveLens: React.FC<{ t: number; a: number }> = ({ t, a }) => a <= 0 ? null : (
  <g transform={`translate(300 600) scale(${0.5 + 0.5 * a})`} opacity={a}>
    <defs><clipPath id="lens"><circle r={210} /></clipPath></defs>
    <circle r={222} fill="#15110e" stroke="#7fd3ff" strokeWidth={8} />
    <g clipPath="url(#lens)">
      <rect x={-260} y={-260} width={520} height={520} fill="#2a1d14" />
      {/* the post seen from above: oak block with a U-channel lined with metal */}
      <rect x={-150} y={-120} width={300} height={240} fill="#a87444" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M -150 ${-100 + i * 28} C -60 ${-96 + i * 28} 40 ${-104 + i * 28} 150 ${-98 + i * 28}`} stroke="#000" strokeOpacity={0.15} strokeWidth={3} fill="none" />)}
      <path d="M 150 -50 H 40 V 50 H 150" fill="#1a120c" stroke={INK} strokeWidth={5} />
      <path d="M 150 -50 H 40 V 50 H 150" fill="none" stroke="#b8c0c8" strokeWidth={12} />
      {/* the weight's guide tab sliding inside */}
      <rect x={66} y={-30} width={120} height={60} rx={6} fill="#55595f" stroke={INK} strokeWidth={4} />
      {/* grease drops */}
      {[[-1, 0], [1, 0.5]].map(([s, ph], i) => (
        <circle key={i} cx={52 + ((t * 0.8 + ph) % 1) * 4} cy={s * (36 + ((t * 0.8 + ph) % 1) * 6)} r={7} fill="#e8c84a" stroke={INK} strokeWidth={2} />
      ))}
    </g>
    <text x={0} y={-150} textAnchor="middle" direction={DIR} fontFamily={FF} fontSize={40} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">{tx("نمای بالا")}</text>
    <text x={-60} y={170} textAnchor="middle" direction={DIR} fontFamily={FF} fontSize={34} fill="#7fd3ff" stroke={INK} strokeWidth={7} paintOrder="stroke">{tx("شیارِ فلزی + چربی")}</text>
  </g>
);

// ── the comparison panel: straight edge vs angled edge
const Compare: React.FC<{ t: number }> = ({ t }) => {
  const t0 = S.compare;
  const hitA = wn(67) + 0.1; // «ضربه»
  const slice = k(t, wn(71) - 0.1, we(74), 0, 1); // «سر می‌خوره و می‌بره»
  const panel = (y: number, title: string, good: boolean, children: React.ReactNode, mark: number) => (
    <g transform={`translate(0 ${y})`}>
      <rect x={60} y={0} width={960} height={560} rx={30} fill="#231b15" stroke={good ? "#5ad07a" : "#e2372b"} strokeWidth={6} />
      <text x={540} y={70} textAnchor="middle" direction={DIR} fontFamily={FF} fontSize={52} fill="#fff">{title}</text>
      {children}
      {mark > 0 && <g transform={`translate(900 120) scale(${interpolate(mark, [0, 0.6, 1], [0.3, 1.2, 1])})`}>
        <circle r={56} fill={good ? "#2e9e52" : "#c8302a"} stroke={INK} strokeWidth={6} />
        <path d={good ? "M -26 2 L -6 22 L 28 -20" : "M -22 -22 L 22 22 M 22 -22 L -22 22"} stroke="#fff" strokeWidth={14} strokeLinecap="round" fill="none" />
      </g>}
    </g>
  );
  // straight blade: drops, thuds on the log, bounces
  const sd = t < hitA ? k(t, t0 + 0.2, hitA, -150, 0) : -Math.abs(Math.sin((t - hitA) * 14)) * 26 * Math.max(0, 1 - (t - hitA) * 2);
  return (
    <g>
      <rect width={1080} height={1920} fill="#120d0a" />
      {panel(260, tx("لبه‌ی صاف: ضربه می‌زنه"), false, (
        <g>
          <ellipse cx={540} cy={460} rx={230} ry={56} fill="#8a6a3a" stroke={INK} strokeWidth={5} />
          <rect x={310} y={400} width={460} height={60} fill="#9a7444" stroke={INK} strokeWidth={5} />
          <ellipse cx={540} cy={400} rx={230} ry={56} fill="#c8a06a" stroke={INK} strokeWidth={5} />
          {[30, 60, 90].map((r) => <ellipse key={r} cx={540} cy={400} rx={r * 2} ry={r * 0.5} fill="none" stroke="#8a6a3a" strokeWidth={3} />)}
          <g transform={`translate(0 ${sd})`}>
            <rect x={380} y={170} width={320} height={110} rx={6} fill="#4a4e54" stroke={INK} strokeWidth={5} />
            <path d="M 380 280 H 700 V 344 H 380 Z" fill="#c8ced4" stroke={INK} strokeWidth={5} />
          </g>
          {t > hitA && t < hitA + 0.5 && <text x={540} y={250} textAnchor="middle" direction={DIR} fontFamily={FF} fontSize={64} fill="#ffcc33" stroke={INK} strokeWidth={10} paintOrder="stroke" opacity={1 - (t - hitA) * 2}>{tx("بوم!")}</text>}
        </g>
      ), fade(t, wn(68), wn(68) + 0.3))}
      {panel(900, tx("لبه‌ی مورب: مثلِ قیچی می‌بُره"), true, (
        <g>
          {/* a thick rope bundle, cut cleanly by the sliding edge */}
          <defs><clipPath id="cut1"><path d={`M 0 0 H 1080 V 600 H 0 Z`} /></clipPath></defs>
          {[0, 1].map((side) => (
            <g key={side} transform={`translate(${side ? slice * 30 : -slice * 30} 0)`}>
              <rect x={side ? 540 : 230} y={360} width={310} height={80} rx={side ? 0 : 30} fill="#c9a46a" stroke={INK} strokeWidth={5} />
              {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${(side ? 540 : 230) + i * 44} 362 l 30 76`} stroke="#8a6a3a" strokeWidth={5} />)}
            </g>
          ))}
          {/* the angled blade slides down and across */}
          <g transform={`translate(${-80 + slice * 80} ${-10 + slice * 150})`}>
            <rect x={400} y={130} width={280} height={90} rx={6} fill="#4a4e54" stroke={INK} strokeWidth={5} />
            <path d="M 400 220 H 680 V 250 L 400 330 Z" fill="#c8ced4" stroke={INK} strokeWidth={5} />
            <path d="M 404 322 L 676 246" stroke="#fff" strokeWidth={6} />
          </g>
          {/* scissors icon */}
          {t > wn(70) - 0.1 && <g transform={`translate(190 200) scale(${Math.min(1, (t - wn(70) + 0.1) * 4)}) rotate(${Math.sin(t * 12) * 8})`}>
            <circle cx={-30} cy={40} r={22} fill="none" stroke="#e2372b" strokeWidth={10} /><circle cx={30} cy={40} r={22} fill="none" stroke="#e2372b" strokeWidth={10} />
            <path d="M -16 22 L 40 -70 M 16 22 L -40 -70" stroke="#c8ced4" strokeWidth={12} strokeLinecap="round" />
          </g>}
          <path d="M 760 200 l 60 90" stroke="#5ad07a" strokeWidth={10} strokeLinecap="round" opacity={slice > 0 && slice < 1 ? 1 : 0} />
        </g>
      ), fade(t, we(74) - 0.2, we(74) + 0.1))}
    </g>
  );
};

// ── side view: strapped to the plank, the plank tips and slides into the collar
const Side: React.FC<{ t: number }> = ({ t }) => {
  const strap = fade(t, wn(110), wn(110) + 0.35);
  const rot = k(t, wn(112) - 0.1, we(114), 0, -90);
  const slide = k(t, wn(116), we(118), 0, -205);
  const PIV: [number, number] = [760, 1240];
  const cam = k(t, S.strap, S.collar, 1, 1.12);
  const blink = Math.abs(Math.sin(t * 1.7)) > 0.97 ? 1 : 0;
  return (
    <g transform={`translate(540 960) scale(${cam}) translate(-560 -1060)`}>
      <Paris t={t} />
      <Scaffold />
      {/* the guillotine seen from the side: one post, the weight and blade edge-on, the collar on its face */}
      <Wood x={300} y={300} w={64} h={1200} id="sPost" vertical />
      <Wood x={240} y={230} w={190} h={70} id="sBeam" />
      <rect x={364} y={380} width={30} height={110} rx={5} fill="#4a4e54" stroke={INK} strokeWidth={4} />
      <rect x={368} y={490} width={10} height={150} fill="#c8ced4" stroke={INK} strokeWidth={3} />
      <rect x={364} y={1170} width={36} height={140} rx={6} fill="#8a5a34" stroke={INK} strokeWidth={4} />
      <path d={`M 364 1240 H 400`} stroke={INK} strokeWidth={3} />
      {/* executioner and helper */}
      <g transform="translate(1030 1500)"><g transform="translate(-180 -720)"><Executioner height={720} look={-0.6} blink={blink} /></g></g>
      <g transform="translate(140 1500)"><g transform="translate(-160 -640)"><Citizen seed={1} height={640} look={0.7} mood="stern" /></g></g>
      {/* plank + condemned, rotating about the pivot and sliding to the collar */}
      <g transform={`translate(${slide} 0) rotate(${rot} ${PIV[0]} ${PIV[1]})`}>
        <Wood x={PIV[0] - 26} y={PIV[1] - 420} w={52} h={680} id="sPlank" vertical />
        <rect x={PIV[0] - 70} y={PIV[1] + 250} width={140} height={18} fill="#6e4a2c" stroke={INK} strokeWidth={3} />
        <g transform={`translate(${PIV[0] - 160} ${PIV[1] + 250 - 640})`}><Condemned height={640} look={rot < -10 ? 0 : -0.5} blink={blink} /></g>
        {strap > 0 && [PIV[1] - 150, PIV[1] + 60].map((y, i) => (
          <g key={i} opacity={strap}>
            <rect x={PIV[0] - 110} y={y} width={220 * strap} height={26} rx={6} fill="#5a3a1e" stroke={INK} strokeWidth={3} />
            <rect x={PIV[0] - 12} y={y + 2} width={24} height={22} fill="none" stroke="#c8b070" strokeWidth={4} opacity={strap > 0.9 ? 1 : 0} />
          </g>
        ))}
      </g>
      <circle cx={PIV[0] + slide} cy={PIV[1]} r={12} fill="#55595f" stroke={INK} strokeWidth={3} />
      <path d={`M ${PIV[0]} ${PIV[1] + 10} L ${PIV[0] - 40} 1500 M ${PIV[0]} ${PIV[1] + 10} L ${PIV[0] + 40} 1500`} stroke="#4a2f1c" strokeWidth={16} />
      {/* crowd */}
      {Array.from({ length: 12 }, (_, i) => {
        const x = -120 + i * 120 + (i % 2) * 30, y = 1760 + (i % 3) * 30, bob = Math.sin(t * 2.4 + i) * 6;
        return (
          <g key={i} transform={`translate(${x} ${y + bob})`}>
            <path d="M -70 200 C -70 80 -40 40 0 40 C 40 40 70 80 70 200 Z" fill="#2a2018" />
            <circle cx={0} cy={0} r={44} fill="#3a2c22" />
            {i % 3 !== 1 && <path d="M -44 -6 C -40 -50 30 -60 44 -10 C 30 -24 0 -30 -44 -6 Z" fill="#a8282a" stroke="#1a1410" strokeWidth={3} />}
          </g>
        );
      })}
    </g>
  );
};

// a gloved hand reaching for the lever (world coords near the lever)
const Hand: React.FC<{ a: number; pull: number }> = ({ a, pull }) => a <= 0 ? null : (
  <g transform={`translate(${PR + 10 + (1 - a) * 260 + 30} ${700 + pull * 60}) rotate(${-20 + pull * 30})`}>
    <path d="M 40 10 L 300 60" stroke="#1c1f27" strokeWidth={56} strokeLinecap="round" />
    <path d="M 60 14 L 76 -16" stroke="#f4f1ea" strokeWidth={12} />
    <path d="M -20 -20 C -40 0 -40 30 -16 40 L 40 40 C 56 30 56 -10 40 -24 Z" fill="#3a2a1e" stroke={INK} strokeWidth={5} />
    {[0, 1, 2].map((i) => <path key={i} d={`M -24 ${-8 + i * 14} C -44 ${-6 + i * 14} -44 ${4 + i * 14} -24 ${6 + i * 14}`} stroke={INK} strokeWidth={4} fill="#3a2a1e" />)}
  </g>
);

const Captions: React.FC<{ t: number }> = ({ t }) => {
  const c = CHUNKS.find((q) => t >= q.a && t < q.b);
  if (!c) return null;
  const pop2 = interpolate(t - c.a, [0, 0.12], [0.86, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 300 }}>
      <div style={{ direction: DIR, fontFamily: FF, fontSize: en ? 76 : 58, lineHeight: 1.25, textAlign: "center", padding: "0 120px", whiteSpace: "nowrap", transform: `scale(${pop2})`, textTransform: en ? "uppercase" : undefined,
        WebkitTextStroke: en ? "11px #000" : "9px #000", paintOrder: "stroke fill", textShadow: "0 5px 0 rgba(0,0,0,0.4)" }}>
        {c.words.map((w, i) => <span key={i} style={{ color: i === c.key ? "#ffcc33" : "#ffffff" }}>{w}{i < c.words.length - 1 ? " " : ""}</span>)}
      </div>
    </AbsoluteFill>
  );
};
type Chunk = { a: number; b: number; words: string[]; key: number };
const CHUNKS: Chunk[] = (() => {
  const out: Chunk[] = [];
  let cur: [number, number, string][] = [];
  const clean = (w: string) => w.replace(/[«»،.:؟!؛,?]/g, "");
  const flush = () => {
    if (!cur.length) return;
    const words = cur.map((w) => w[2]);
    const key = words.reduce((q, w, i) => (clean(w).length > clean(words[q]).length ? i : q), 0);
    out.push({ a: cur[0][0], b: cur[cur.length - 1][1], words, key });
    cur = [];
  };
  for (const w of WORDS) {
    cur.push(w);
    if (/[،.:؟!؛,?]$/.test(w[2]) || cur.length >= 3 || w[1] - cur[0][0] > 1.1) flush();
  }
  flush();
  return out.map((c, i) => ({ ...c, a: Math.max(0, c.a - 0.05), b: i + 1 < out.length ? Math.min(out[i + 1].a - 0.05, c.b + 1.2) : c.b + 0.6 }));
})();

const GuillotineVideo: React.FC<{ withAudio: boolean }> = ({ withAudio }) => {
  const t = useCurrentFrame() / FPS;
  const side = t >= S.strap && t < S.collar;
  const compare = t >= S.compare && t < S.rope;
  const black = t >= CONTACT && t < S.end;

  // machine state over time
  const p = pOf(t);
  let my = M_TOP_UP;
  if (t >= S.rope && t < S.latch) my = k(t, wn(76), we(88) - 0.3, M_TOP_DOWN, M_TOP_UP); // the rope hauls it up
  if (t >= DROP0) my = M_TOP_UP + (M_TOP_DOWN - M_TOP_UP) * p * p;
  if (t >= S.end) my = M_TOP_DOWN - k(t, S.end + 2.6, S.end + 3.4, 0, 90); // hauled up again for the next one
  const jawClose = wn(97) + 0.05;
  let jaw = 0;
  if (t >= S.rope && t < jawClose) jaw = 26;
  if (t >= jawClose && t < jawClose + 0.15) jaw = 26 * (1 - (t - jawClose) / 0.15);
  const jawOpen = wn(141);
  if (t >= jawOpen - 0.05) jaw = k(t, jawOpen - 0.05, jawOpen + 0.13, 0, 26);
  if (t >= S.end) jaw = 26;
  const lever = t < wn(137) ? 0 : t < S.end ? k(t, wn(137), wn(137) + 0.3, 0, 1) : k(t, S.end + 2, S.end + 2.4, 1, 0);
  const lunUp = t < S.collar ? 0 : t < S.end ? k(t, wn(129), we(130), 130, 0) : k(t, S.end + 1.2, S.end + 2.0, 0, 130);
  const head = t >= S.collar && t < CONTACT ? fade(t, wn(120) - 0.1, wn(120) + 0.3) : 0;
  const shake = t >= CONTACT && t < CONTACT + 0.5 ? Math.sin((t - CONTACT) * 70) * 16 * (1 - (t - CONTACT) * 2) : 0;
  const cam = lerpCam(t, CAM_KEYS);
  const SC = (x: number, y: number): [number, number] => [540 + (x - cam.x) * cam.s, 900 + (y - cam.y) * cam.s + shake];
  const a = (t0: number, t1: number) => fade(t, t0, t0 + 0.3) * (1 - fade(t, t1 - 0.2, t1));

  const mp: MachineProps = {
    t, my, jaw, lever, lunUp, head, glint: (t * 0.55) % 1,
    cut: t >= S.groove && t < S.blade + 0.6 ? fade(t, wn(26) - 0.2, wn(26) + 0.3) * (1 - fade(t, S.blade + 0.1, S.blade + 0.6)) : 0,
    explode: t >= S.blade && t < S.angle ? k(t, wn(49) - 0.1, wn(49) + 0.35, 0, 1) * (1 - k(t, we(50) + 0.15, wn(53), 0, 1)) : 0,
    hiBlade: t >= S.blade && t < S.angle ? a(wn(42), wn(46)) : 0,
    hiWeight: t >= S.blade && t < S.angle ? a(wn(46), wn(49)) : 0,
    hiGroove: t >= S.groove && t < S.blade ? a(wn(28), S.blade) : 0,
    ropeRun: t >= S.rope && t < S.latch ? (t - wn(76)) * 30 * (t < we(88) - 0.3 ? 1 : 0) + (t >= we(88) - 0.3 ? (we(88) - 0.3 - wn(76)) * 30 : 0) : 0,
    edgeGlow: t >= S.angle && t < S.compare ? fade(t, wn(62), wn(62) + 0.25) * (0.7 + 0.3 * Math.sin(t * 10)) : 0,
    dust: t >= S.end ? k(t, S.end, S.end + 2.2, 0, 1) : 0,
  };

  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <radialGradient id="vVig" cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.6" /></radialGradient>
          <radialGradient id="vRed" cx="0.5" cy="0.5" r="0.75"><stop offset="0.4" stopColor="#5a0000" stopOpacity="0" /><stop offset="1" stopColor="#5a0000" stopOpacity="0.55" /></radialGradient>
        </defs>
        {!side && !compare && (
          <g transform={`translate(${540 - cam.x * cam.s} ${900 - cam.y * cam.s + shake}) scale(${cam.s})`}>
            <Machine {...mp} />
            {/* hook: light rays on the blade */}
            {t < S.steps && <g opacity={0.35 * (1 - fade(t, 3, S.steps))}>{[-1, 0, 1].map((i) => <path key={i} d={`M ${540 + i * 60} 0 L ${470 + i * 120} 700 L ${610 + i * 120} 700 Z`} fill="#fff2c8" opacity={0.25} />)}</g>}
            {/* «۴ متر» measuring arrow at the left post */}
            {t >= S.steps && t < S.groove && (() => { const o = a(wn(20) - 0.1, S.groove); return o > 0 ? (
              <g opacity={o}>
                <path d={`M ${PL - 90} ${DECK} V ${DECK - (DECK - TOP + 70) * Math.min(1, o * 1.4)}`} stroke="#ffcc33" strokeWidth={8} />
                <path d={`M ${PL - 110} ${DECK} H ${PL - 70} M ${PL - 110} ${TOP - 70} H ${PL - 70}`} stroke="#ffcc33" strokeWidth={8} opacity={o > 0.7 ? 1 : 0} />
              </g>) : null; })()}
            {/* groove: chevrons sliding down the right groove */}
            {t >= wn(33) - 0.1 && t < S.blade && Array.from({ length: 6 }, (_, i) => {
              const y = TOP + 40 + (((t - wn(33)) * 260 + i * 180) % (DECK - TOP - 100));
              return <path key={i} d={`M ${GR - 6} ${y} l 14 18 l 14 -18`} stroke="#7fd3ff" strokeWidth={6} fill="none" opacity={fade(t, wn(33) - 0.1, wn(33) + 0.2)} />;
            })}
            {/* 45° protractor on the edge */}
            {t >= S.angle && t < S.compare && (() => { const o = fade(t, wn(61) - 0.2, wn(61) + 0.3); const bx = GL + 4, by = my + M_H + B_H; const ang = Math.atan2(60 - B_H, GR - GL - 8); return o > 0 ? (
              <g opacity={o}>
                <path d={`M ${bx} ${by} H ${bx + 200}`} stroke="#fff" strokeWidth={4} strokeDasharray="10 8" />
                <path d={`M ${bx + 120} ${by} A 120 120 0 0 0 ${bx + 120 * Math.cos(ang * o)} ${by + 120 * Math.sin(ang * o)}`} stroke="#ffcc33" strokeWidth={7} fill="none" />
                <text x={bx + 150} y={by - 22} fontFamily={FF} fontSize={40} fill="#ffcc33" stroke={INK} strokeWidth={7} paintOrder="stroke">{tx("۴۵°")}</text>
              </g>) : null; })()}
            {/* rope: «+۲ متر» between collar and blade */}
            {t >= S.rope && t < S.latch && (() => { const o = a(wn(84) - 0.1, S.latch); const y1 = my + M_H + B_H; return o > 0 ? (
              <g opacity={o}>
                <path d={`M ${GR + 60} ${LUN - 50} V ${y1}`} stroke="#ffcc33" strokeWidth={7} />
                <path d={`M ${GR + 44} ${LUN - 50} H ${GR + 76} M ${GR + 44} ${y1} H ${GR + 76}`} stroke="#ffcc33" strokeWidth={7} />
              </g>) : null; })()}
            {t >= S.lever && t < S.fall && <Hand a={fade(t, S.lever + 0.1, wn(137) - 0.1)} pull={k(t, wn(137), wn(137) + 0.3, 0, 1)} />}
            {/* speed lines while falling */}
            {t > DROP0 && t < CONTACT && Array.from({ length: 6 }, (_, i) => (
              <path key={i} d={`M ${GL + 20 + i * 30} ${my - 30 - (i % 3) * 40} V ${my - 30 - (i % 3) * 40 - 80 - p * 200}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.6 * Math.min(1, p * 3)} />
            ))}
          </g>
        )}
        {side && <Side t={t} />}
        {compare && <Compare t={t} />}
        {black && <rect width={1080} height={1920} fill="#000" />}
        {t >= CONTACT && t < CONTACT + 0.25 && <rect width={1080} height={1920} fill="#fff" opacity={0.6 * (1 - (t - CONTACT) * 4)} />}
        <rect width={1080} height={1920} fill={t < S.steps ? "url(#vRed)" : "url(#vVig)"} />

        {/* ── screen-space labels */}
        {!side && !compare && !black && (() => {
          const out: React.ReactNode[] = [];
          const push = (key: string, wx: number, wy: number, dx: number, dy: number, text: string, sub: string | undefined, o: number, accent?: string) => {
            if (o <= 0) return;
            const [sx, sy] = SC(wx, wy);
            out.push(<Tag key={key} sx={sx} sy={sy} lx={sx + dx} ly={sy + dy} text={text} sub={sub} a={o} accent={accent} />);
          };
          if (t >= S.steps && t < S.groove) {
            push("h", PL - 90, (DECK + TOP) / 2, 120, -60, tx("۴ متر"), tx("ستونِ چوبیِ بلوط"), a(wn(20), S.groove));
          }
          if (t >= S.groove && t < S.blade) push("g", GR + 8, 640, 180, 260, tx("شیار"), tx("تیغه داخلش سُر می‌خوره"), a(wn(28), wn(33)), "#7fd3ff");
          if (t >= S.blade && t < S.angle) {
            push("b", GR - 30, my + M_H + 70, 0, 300, tx("تیغه‌ی فولادی"), undefined, a(wn(42), wn(46)), "#7fd3ff");
            push("w", 540, my + 40, 0, -300, tx("وزنه‌ی آهنی"), tx("سنگین"), a(wn(46), wn(49)));
            push("p", GL + 30, my + M_H + 6, -40, 280, tx("پیچ‌ها"), undefined, a(wn(49), wn(53)), "#c8ced4");
          }
          if (t >= S.angle && t < S.compare) push("e", 540, my + M_H + 105, 0, 300, tx("لبه‌ی مورب"), undefined, a(wn(62), S.compare), "#ff6a5a");
          if (t >= S.rope && t < S.latch) {
            push("pu", 540, TOP - 130, 250, 140, tx("قرقره"), undefined, a(wn(78), wn(84)));
            push("r", PL - 26, 700, -60, 220, tx("طناب"), undefined, a(wn(76), wn(84)), "#c9a46a");
            push("d", GR + 60, (LUN - 50 + my + M_H + B_H) / 2, 150, 0, tx("+۲ متر"), tx("بالای گردن"), a(wn(84), S.latch));
          }
          if (t >= S.latch && t < S.strap) {
            push("l", 540, TOP + 30, 0, -420, tx("گیره‌ی آهنی"), undefined, a(wn(92), wn(97)), "#7fd3ff");
            push("j", 510, TOP + 70, -60, 380, tx("دو تا فک"), undefined, a(wn(97), S.strap), "#ff6a5a");
            push("ri", 540, M_TOP_UP - 14, 120, 300, tx("حلقه‌ی وزنه"), undefined, a(wn(98), S.strap));
          }
          if (t >= S.collar && t < S.lever) push("c", 540, LUN - 25, 0, -420, tx("قابِ گردن"), tx("دوتیکه: بالایی پایین میاد"), a(wn(123), S.lever));
          if (t >= S.lever && t < S.fall) push("lv", PR + 50, 720, -260, 360, tx("اهرم"), undefined, a(S.lever + 0.2, wn(138)), "#ff6a5a");
          if (t >= S.end) push("ab", GR - 20, M_TOP_DOWN + M_H + 18, 0, 320, tx("ضربه‌گیرها"), undefined, a(wn(165), AUDIO_LEN + 1));
          return out;
        })()}

        {/* bursts */}
        {t >= S.latch && t < S.strap && (() => { const [x, y] = SC(540, M_TOP_UP); return <Burst x={x} y={y - 80} t={t} t0={jawClose} text={tx(tx("تق!"))} />; })()}
        {t >= S.collar && t < S.lever && (() => { const [x, y] = SC(540, LUN); return <Burst x={x} y={y - 160} t={t} t0={wn(132)} text={tx(tx("قفل!"))} />; })()}
        {t >= S.lever && t < S.fall && (() => { const [x, y] = SC(540, TOP + 60); return <Burst x={x} y={y + 160} t={t} t0={jawOpen} text={tx(tx("رها!"))} />; })()}

        {/* «۴۰ کیلو» badge */}
        {t >= S.blade && t < S.angle && <Badge x={540} y={420} text={tx(tx("حدودِ ۴۰ کیلو"))} a={k(t, wn(54) - 0.1, wn(54) + 0.3, 0, 1) * (1 - fade(t, S.angle - 0.2, S.angle))} />}

        {/* groove lens */}
        {t >= S.groove && t < S.blade && <GrooveLens t={t} a={a(wn(29) - 0.1, S.blade)} />}

        {/* speed gauge and timer */}
        {t >= S.fall - 0.2 && t < CONTACT && (
          <g>
            <g opacity={fade(t, DROP0 - 0.3, DROP0)} transform="translate(540 330)">
              <rect x={-230} y={-66} width={460} height={132} rx={22} fill="#15110e" stroke="#ffcc33" strokeWidth={5} />
              <text x={0} y={26} textAnchor="middle" fontFamily={FF} fontSize={80} fill="#fff" direction={DIR}>{(p * 0.68).toFixed(2).replace(/\d/g, DIG)}{tx(" ثانیه")}</text>
              <text x={0} y={110} textAnchor="middle" fontFamily={FF} fontSize={36} fill="#ffcc33" direction={DIR}>{tx("حرکتِ آهسته")}</text>
            </g>
            {t >= wn(146) - 0.2 && (() => { const o = fade(t, wn(146) - 0.2, wn(146) + 0.1); const v = k(t, wn(147), we(149), 0, 24); const ang = -210 + (v / 30) * 240; return (
              <g opacity={o} transform="translate(250 620)">
                <circle r={150} fill="#15110e" stroke="#ffcc33" strokeWidth={6} />
                {Array.from({ length: 7 }, (_, i) => { const r = ((-210 + i * 40) * Math.PI) / 180; return <path key={i} d={`M ${Math.cos(r) * 112} ${Math.sin(r) * 112} L ${Math.cos(r) * 134} ${Math.sin(r) * 134}`} stroke="#fff" strokeWidth={6} />; })}
                <path d={`M 0 0 L ${Math.cos((ang * Math.PI) / 180) * 110} ${Math.sin((ang * Math.PI) / 180) * 110}`} stroke="#ff4a3a" strokeWidth={10} strokeLinecap="round" />
                <circle r={14} fill="#ffcc33" stroke={INK} strokeWidth={4} />
                <text x={0} y={80} textAnchor="middle" fontFamily={FF} fontSize={52} fill="#fff" direction={DIR}>{Math.round(v).toString().replace(/\d/g, DIG)}</text>
                <text x={0} y={122} textAnchor="middle" fontFamily={FF} fontSize={26} fill="#ffcc33" direction={DIR}>{tx("کیلومتر بر ساعت")}</text>
              </g>); })()}
          </g>
        )}
        {/* big timer on black */}
        {black && (
          <g opacity={fade(t, CONTACT + 0.1, CONTACT + 0.35)} transform="translate(540 900)">
            <text x={0} y={30} textAnchor="middle" fontFamily={FF} fontSize={170} fill="#fff" direction={DIR}>{(Math.min(1, pOf(t)) * 0.68).toFixed(2).replace(/\d/g, DIG)}</text>
            <text x={0} y={130} textAnchor="middle" fontFamily={FF} fontSize={64} fill="#ffcc33" direction={DIR}>{tx("ثانیه")}</text>
          </g>
        )}
        {/* POV climbing: big foreground steps sliding down */}
        {t >= S.steps && t < S.steps + 2.7 && Array.from({ length: 4 }, (_, i) => {
          const q = (t - S.steps) / 2.7, y = 1500 + i * 220 + q * 900 + Math.sin((t - S.steps) * 9) * 6;
          return <rect key={i} x={-40} y={y} width={1160} height={60} fill="#6e4a2c" stroke={INK} strokeWidth={6} opacity={1 - q} />;
        })}
      </svg>
      <Captions t={t} />
      {withAudio && <Audio src={staticFile(audio)} />}
    </AbsoluteFill>
  );
};
  // eslint-disable-next-line
  void BLACK0;
  return GuillotineVideo;
};
export const GuillotineVideo = build(FA_WORDS, FA_LEN, false, "vo-guillotine/narration.mp3", (i) => i);
export const GuillotineVideoEN = build(EN_WORDS, EN_LEN, true, "vo-guillotine/narration-en.mp3", (i) => { const j = EN_MAP[i]; if (j === undefined) throw new Error("EN_MAP missing " + i); return j; });
