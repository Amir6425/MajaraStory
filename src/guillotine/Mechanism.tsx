import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_EN } from "../fonts";

// Test scene for the English "How the guillotine works" short: an 8-second, silent walk through the machine.
// Tilt up the whole frame, cut the post open to show the groove, zoom on the release latch, pull the lever,
// slow-motion drop with a timer, and the blade landing on the shock absorbers. No victim, no gore.

export const INK = "#1b130e";
export const ease = Easing.bezier(0.45, 0, 0.25, 1);
export const k = (t: number, a: number, b: number, v0: number, v1: number, e = ease) =>
  interpolate(t, [a, b], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: e });
export const fade = (t: number, a: number, b: number) => k(t, a, b, 0, 1);

// geometry (world coordinates, 1080x1920 at camera scale 1)
export const PL = 400, PR = 680, PW = 50; // outer x of the left / right post, post width
export const GL = PL + PW, GR = PR - PW; // the gap the blade runs in (450..630)
export const TOP = 300, DECK = 1500; // crossbeam underside, scaffold deck
export const M_TOP_UP = 380, M_TOP_DOWN = 950, M_H = 110, B_H = 150; // weight top raised / at rest, weight height, blade height
export const LUN = 1150; // centre of the neck hole

// camera keyframes: [time, scale, focus x, focus y]
const CAM: [number, number, number, number][] = [
  [0, 1.75, 540, 1380], [1.6, 1.12, 540, 990], [3.4, 1.12, 540, 990], [4.0, 2.15, 600, 520],
  [5.3, 2.15, 600, 520], [5.8, 1.08, 540, 860], [8.4, 1.08, 540, 860],
];
const cam = (t: number) => {
  let i = 0;
  while (i < CAM.length - 2 && t > CAM[i + 1][0]) i++;
  const [t0, s0, x0, y0] = CAM[i], [t1, s1, x1, y1] = CAM[i + 1];
  return { s: k(t, t0, t1, s0, s1), x: k(t, t0, t1, x0, x1), y: k(t, t0, t1, y0, y1) };
};

export const Wood: React.FC<{ x: number; y: number; w: number; h: number; id: string; vertical?: boolean; dark?: boolean; o?: number }> = ({ x, y, w, h, id, vertical, dark, o = 1 }) => (
  <g opacity={o}>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2={vertical ? 1 : 0} y2={vertical ? 0 : 1}>
        <stop offset="0" stopColor={dark ? "#5a3a22" : "#9a6a40"} /><stop offset="0.45" stopColor={dark ? "#6e4a2c" : "#b07c4c"} /><stop offset="1" stopColor={dark ? "#3e2716" : "#7a5030"} />
      </linearGradient>
    </defs>
    <rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} stroke={INK} strokeWidth={4} rx={3} />
    {Array.from({ length: Math.max(2, Math.floor((vertical ? w : h) / 14)) }, (_, i) => {
      const p = 8 + i * 14;
      return vertical
        ? <path key={i} d={`M ${x + p} ${y + 6} C ${x + p + 4} ${y + h * 0.3} ${x + p - 4} ${y + h * 0.6} ${x + p + 2} ${y + h - 6}`} stroke="#000" strokeOpacity={0.13} strokeWidth={2} fill="none" />
        : <path key={i} d={`M ${x + 6} ${y + p} C ${x + w * 0.3} ${y + p + 3} ${x + w * 0.6} ${y + p - 3} ${x + w - 6} ${y + p + 1}`} stroke="#000" strokeOpacity={0.13} strokeWidth={2} fill="none" />;
    })}
  </g>
);

export const Bolt: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 6 }) => (
  <g><circle cx={x} cy={y} r={r} fill="#8a8f96" stroke={INK} strokeWidth={2} /><circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.35} fill="#e6eaee" /></g>
);

// background: a grey Paris square, 1793
export const Paris: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs>
      <linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5d6a7a" /><stop offset="0.6" stopColor="#a9a9a2" /><stop offset="1" stopColor="#d4c8ae" /></linearGradient>
      <linearGradient id="gHaze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d4c8ae" stopOpacity="0" /><stop offset="1" stopColor="#d4c8ae" stopOpacity="0.7" /></linearGradient>
    </defs>
    <rect x={-1500} y={-1500} width={4080} height={4500} fill="url(#gSky)" />
    {[[-200, 320, 0.9], [420, 240, 1.2], [880, 380, 0.8]].map(([x, y, s], i) => (
      <g key={i} transform={`translate(${x + t * 6 * (i + 1)} ${y}) scale(${s})`} fill="#c9c6bd" opacity={0.55}>
        <ellipse cx={0} cy={0} rx={160} ry={46} /><ellipse cx={90} cy={-26} rx={110} ry={50} /><ellipse cx={-90} cy={-14} rx={90} ry={38} />
      </g>
    ))}
    {/* far buildings */}
    {Array.from({ length: 9 }, (_, i) => {
      const x = -700 + i * 290, h = 420 + ((i * 137) % 160), y = 1430 - h;
      return (
        <g key={i}>
          <rect x={x} y={y} width={280} height={h + 400} fill="#8d8579" stroke="#6d665c" strokeWidth={3} />
          <path d={`M ${x - 10} ${y} L ${x + 140} ${y - 90} L ${x + 290} ${y} Z`} fill="#5f5a63" />
          {Array.from({ length: 3 }, (_, c) => Array.from({ length: Math.floor(h / 110) }, (_, r) => (
            <rect key={`${c}-${r}`} x={x + 34 + c * 80} y={y + 40 + r * 110} width={40} height={64} rx={18} fill="#4b4650" stroke="#6d665c" strokeWidth={2} />
          )))}
        </g>
      );
    })}
    <rect x={-1500} y={1100} width={4080} height={400} fill="url(#gHaze)" />
    {/* flags on poles */}
    {[[-120, 980], [1220, 1000]].map(([x, y], i) => (
      <g key={i}>
        <path d={`M ${x} ${y} V ${y + 520}`} stroke="#3a3026" strokeWidth={8} />
        <g transform={`translate(${x} ${y}) skewY(${Math.sin(t * 3 + i) * 4})`}>
          <rect x={0} y={0} width={60} height={110} fill="#2a4a9a" /><rect x={60} y={0} width={60} height={110} fill="#f4f0e6" /><rect x={120} y={0} width={60} height={110} fill="#c8302a" />
        </g>
      </g>
    ))}
  </g>
);

export const Scaffold: React.FC = () => (
  <g>
    {/* deck */}
    <Wood x={120} y={DECK} w={840} h={46} id="gDeck" />
    {/* legs and braces */}
    {[150, 380, 700, 900].map((x, i) => <Wood key={i} x={x} y={DECK + 46} w={34} h={420} id={`gLeg${i}`} vertical dark />)}
    <path d={`M 184 ${DECK + 60} L 380 ${DECK + 300} M 380 ${DECK + 60} L 184 ${DECK + 300} M 734 ${DECK + 60} L 900 ${DECK + 300} M 900 ${DECK + 60} L 734 ${DECK + 300}`} stroke="#4a2f1c" strokeWidth={14} />
    {/* steps */}
    {Array.from({ length: 5 }, (_, i) => <rect key={i} x={960 + i * 46} y={DECK + 20 + i * 60} width={120} height={20} fill="#7a5030" stroke={INK} strokeWidth={3} />)}
    {/* bunting */}
    <path d={`M 120 ${DECK + 50} Q 330 ${DECK + 110} 540 ${DECK + 50} Q 750 ${DECK + 110} 960 ${DECK + 50}`} stroke="#3a3026" strokeWidth={3} fill="none" />
    {Array.from({ length: 12 }, (_, i) => {
      const x = 150 + i * 68, y = DECK + 58 + Math.sin(((x - 120) / 420) * Math.PI) * 44;
      return <path key={i} d={`M ${x} ${y} l 30 0 l -15 34 Z`} fill={["#2a4a9a", "#f4f0e6", "#c8302a"][i % 3]} stroke={INK} strokeWidth={2} />;
    })}
  </g>
);

// the falling part: weight block (mouton) with the angled blade bolted underneath
export const BladeUnit: React.FC<{ y: number; glint: number }> = ({ y, glint }) => (
  <g transform={`translate(0 ${y})`}>
    <defs>
      <linearGradient id="gSteel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d9dee3" /><stop offset="0.5" stopColor="#9aa3ab" /><stop offset="1" stopColor="#c8ced4" /></linearGradient>
      <linearGradient id="gIron" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6a6f76" /><stop offset="1" stopColor="#3c4046" /></linearGradient>
      <clipPath id="gBladeClip"><path d={`M ${GL + 4} ${M_H} H ${GR - 4} V ${M_H + 60} L ${GL + 4} ${M_H + B_H} Z`} /></clipPath>
    </defs>
    {/* guide tabs that ride in the grooves */}
    <rect x={GL - 14} y={14} width={18} height={80} fill="#55595f" stroke={INK} strokeWidth={3} />
    <rect x={GR - 4} y={14} width={18} height={80} fill="#55595f" stroke={INK} strokeWidth={3} />
    {/* weight */}
    <rect x={GL + 2} y={0} width={GR - GL - 4} height={M_H} rx={6} fill="url(#gIron)" stroke={INK} strokeWidth={4} />
    <rect x={GL + 14} y={10} width={GR - GL - 28} height={16} rx={4} fill="#80868d" opacity={0.6} />
    {/* lifting ring */}
    <circle cx={540} cy={-14} r={16} fill="none" stroke="#3c4046" strokeWidth={8} />
    <circle cx={540} cy={-14} r={16} fill="none" stroke={INK} strokeWidth={2} />
    {/* blade */}
    <path d={`M ${GL + 4} ${M_H} H ${GR - 4} V ${M_H + 60} L ${GL + 4} ${M_H + B_H} Z`} fill="url(#gSteel)" stroke={INK} strokeWidth={4} />
    <path d={`M ${GL + 4} ${M_H + B_H - 14} L ${GR - 4} ${M_H + 46}`} stroke="#f4f7fa" strokeWidth={6} opacity={0.9} />
    <g clipPath="url(#gBladeClip)">
      <rect x={GL - 80 + glint * 300} y={M_H - 20} width={36} height={B_H + 40} fill="#fff" opacity={0.75 * Math.sin(glint * Math.PI)} transform={`skewX(-25)`} />
    </g>
    {[GL + 30, 540, GR - 30].map((x, i) => <Bolt key={i} x={x} y={M_H + 16} />)}
    {[GL + 30, 540, GR - 30].map((x, i) => <Bolt key={i} x={x} y={M_H - 84} r={5} />)}
  </g>
);

// screen-space callout
export const Callout: React.FC<{ sx: number; sy: number; lx: number; ly: number; text: string; sub?: string; a: number; accent?: string }> = ({ sx, sy, lx, ly, text, sub, a, accent = "#ffcc33" }) => {
  if (a <= 0) return null;
  let right = lx > sx;
  const w = Math.max(text.length * 27, (sub?.length ?? 0) * 17) + 44;
  const bx = Math.max(30, Math.min(1050 - w, right ? lx : lx - w));
  right = true;
  return (
    <g opacity={Math.min(1, a * 1.4)}>
      <path d={`M ${sx} ${sy} L ${Math.max(bx, Math.min(bx + w, lx))} ${ly}`} stroke="#fff" strokeWidth={5} strokeDasharray={`${a * 600} 600`} />
      <path d={`M ${sx} ${sy} L ${Math.max(bx, Math.min(bx + w, lx))} ${ly}`} stroke={INK} strokeWidth={2} strokeDasharray={`${a * 600} 600`} />
      <circle cx={sx} cy={sy} r={11} fill={accent} stroke={INK} strokeWidth={4} />
      <g transform={`translate(${bx} ${ly}) scale(${0.6 + 0.4 * Math.min(1, a * 1.5)})`}>
        <rect x={0} y={-40} width={w} height={sub ? 104 : 72} rx={14} fill="#15110e" stroke={accent} strokeWidth={4} />
        <text x={22} y={10} fontFamily={FONT_EN} fontSize={44} fill="#fff" letterSpacing={1.5}>{text.toUpperCase()}</text>
        {sub && <text x={22} y={50} fontFamily={FONT_EN} fontSize={28} fill={accent} letterSpacing={1}>{sub}</text>}
      </g>
    </g>
  );
};

export const GUILLOTINE_TEST_FRAMES = 252;

export const GuillotineMechanism: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // timeline
  const tCut = 1.9; // the post turns see-through
  const tPull = 4.5; // the lever is pulled
  const tOpen = 4.8; // the latch jaws open
  const tDrop = 5.8, tHit = 7.2; // slow-motion fall (real 0.68 s shown over 1.4 s)
  const p = Math.max(0, Math.min(1, (t - tDrop) / (tHit - tDrop)));
  const my = t < tDrop ? M_TOP_UP + (t > tOpen ? Math.sin((t - tOpen) * 40) * 2 * (1 - fade(t, tOpen, tOpen + 0.3)) : 0) : M_TOP_UP + (M_TOP_DOWN - M_TOP_UP) * p * p;
  const hit = t >= tHit;
  const shake = hit ? Math.sin((t - tHit) * 70) * 18 * Math.max(0, 1 - (t - tHit) / 0.45) : 0;
  const c = cam(t);
  const S = (x: number, y: number) => [540 + (x - c.x) * c.s, 900 + (y - c.y) * c.s + shake];
  const cut = fade(t, tCut, tCut + 0.5);
  const lever = k(t, tPull, tPull + 0.3, 0, 1);
  const jaw = k(t, tOpen, tOpen + 0.18, 0, 1) * 26;
  const glint = ((t * 0.6) % 1);

  return (
    <AbsoluteFill style={{ background: "#1a1410", overflow: "hidden" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="gGroove" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#120c08" /><stop offset="0.5" stopColor="#2a1d14" /><stop offset="1" stopColor="#120c08" /></linearGradient>
          <radialGradient id="gVig" cx="0.5" cy="0.5" r="0.75"><stop offset="0.6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.55" /></radialGradient>
        </defs>
        <g transform={`translate(${540 - c.x * c.s} ${900 - c.y * c.s + shake}) scale(${c.s})`}>
          <Paris t={t} />
          <Scaffold />

          {/* bascule (tilting plank) and its pivot */}
          <Wood x={GR + 10} y={LUN + 120} w={330} h={30} id="gBasc" />
          <path d={`M ${GR + 160} ${LUN + 150} L ${GR + 130} ${DECK} M ${GR + 160} ${LUN + 150} L ${GR + 190} ${DECK}`} stroke="#4a2f1c" strokeWidth={14} />
          <circle cx={GR + 160} cy={LUN + 150} r={10} fill="#55595f" stroke={INK} strokeWidth={3} />
          {/* basket */}
          <path d={`M ${GL - 150} ${DECK} L ${GL - 160} ${DECK - 90} H ${GL - 20} L ${GL - 30} ${DECK} Z`} fill="#8a6a3a" stroke={INK} strokeWidth={4} />
          {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${GL - 158 + i * 2} ${DECK - 80 + i * 18} H ${GL - 22 - i * 2}`} stroke="#5a4320" strokeWidth={3} />)}

          {/* grooves (seen through the posts when cut away) */}
          <rect x={GL - 16} y={TOP} width={16} height={DECK - TOP} fill="url(#gGroove)" opacity={0.4 + 0.6 * cut} />
          <rect x={GR} y={TOP} width={16} height={DECK - TOP} fill="url(#gGroove)" opacity={0.4 + 0.6 * cut} />

          {/* back board between the posts */}
          <rect x={GL} y={TOP + 10} width={GR - GL} height={LUN - 60 - TOP - 10} fill="#2a1d14" opacity={0.55} />

          {/* shock absorbers */}
          {[GL, GR - 40].map((x, i) => (
            <g key={i}>
              <rect x={x} y={M_TOP_DOWN + M_H} width={40} height={36} rx={6} fill="#7a3a2a" stroke={INK} strokeWidth={3} />
              {[0, 1, 2].map((j) => <path key={j} d={`M ${x + 6} ${M_TOP_DOWN + M_H + 9 + j * 9} H ${x + 34}`} stroke="#4a2018" strokeWidth={2} />)}
            </g>
          ))}

          {/* lunette: the two-part neck collar */}
          <Wood x={GL} y={LUN - 50} w={GR - GL} h={50} id="gLunT" />
          <Wood x={GL} y={LUN} w={GR - GL} h={50} id="gLunB" />
          <path d={`M ${540 - 44} ${LUN} A 44 44 0 0 1 ${540 + 44} ${LUN} Z`} fill="#120c08" stroke={INK} strokeWidth={3} />
          <path d={`M ${540 - 44} ${LUN} A 44 44 0 0 0 ${540 + 44} ${LUN} Z`} fill="#120c08" stroke={INK} strokeWidth={3} />
          <path d={`M ${GL} ${LUN} H ${GR}`} stroke={INK} strokeWidth={3} />
          {[GL + 20, GR - 20].map((x, i) => <Bolt key={i} x={x} y={LUN - 25} />)}

          {/* the blade unit (behind the post faces so the cutaway reveals its tabs) */}
          <BladeUnit y={my} glint={glint} />

          {/* speed lines while it falls */}
          {t > tDrop && t < tHit + 0.05 && Array.from({ length: 6 }, (_, i) => (
            <path key={i} d={`M ${GL + 20 + i * 30} ${my - 30 - (i % 3) * 40} V ${my - 30 - (i % 3) * 40 - 80 - p * 160}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.55 * p} />
          ))}

          {/* posts (front faces: become see-through for the cutaway) */}
          {[PL, GR].map((x, i) => (
            <g key={i}>
              <Wood x={x} y={TOP - 10} w={PW} h={DECK - TOP + 10} id={`gPost${i}`} vertical o={1 - 0.72 * cut} />
              {cut > 0 && <rect x={x} y={TOP - 10} width={PW} height={DECK - TOP + 10} fill="none" stroke="#ffcc33" strokeWidth={4} strokeDasharray="16 10" opacity={cut} rx={3} />}
              {[TOP + 60, 760, 1300].map((y, j) => <Bolt key={j} x={x + PW / 2} y={y} r={7} />)}
            </g>
          ))}

          {/* crossbeam (chapeau) with the pulley */}
          <Wood x={PL - 40} y={TOP - 70} w={PR - PL + 80} h={60} id="gBeam" />
          <path d={`M ${PL - 40} ${TOP - 70} L ${540} ${TOP - 120} L ${PR + 40} ${TOP - 70} Z`} fill="#6e4a2c" stroke={INK} strokeWidth={4} />
          <circle cx={540} cy={TOP - 130} r={26} fill="#55595f" stroke={INK} strokeWidth={4} />
          <circle cx={540} cy={TOP - 130} r={8} fill="#2a2d31" />

          {/* rope: over the pulley, down the outside of the left post to a cleat */}
          <path d={`M 540 ${TOP - 104} V ${TOP + 22} M 514 ${TOP - 130} C 470 ${TOP - 130} ${PL - 30} ${TOP - 100} ${PL - 26} ${TOP} V 900`} stroke="#c9a46a" strokeWidth={7} fill="none" />
          <path d={`M 540 ${TOP - 104} V ${TOP + 22} M 514 ${TOP - 130} C 470 ${TOP - 130} ${PL - 30} ${TOP - 100} ${PL - 26} ${TOP} V 900`} stroke="#8a6a3a" strokeWidth={2} strokeDasharray="6 6" fill="none" />
          <rect x={PL - 44} y={890} width={34} height={14} rx={5} fill="#55595f" stroke={INK} strokeWidth={3} />

          {/* release latch (déclic): an iron block on the rope with two jaws gripping the ring */}
          <g>
            <rect x={540 - 26} y={TOP + 18} width={52} height={30} rx={6} fill="#4a4e54" stroke={INK} strokeWidth={4} />
            <g transform={`rotate(${-jaw} 526 ${TOP + 46})`}>
              <path d={`M 526 ${TOP + 46} C 506 ${TOP + 60} 506 ${TOP + 80} 530 ${M_TOP_UP - 12}`} stroke="#3c4046" strokeWidth={10} fill="none" strokeLinecap="round" />
            </g>
            <g transform={`rotate(${jaw} 554 ${TOP + 46})`}>
              <path d={`M 554 ${TOP + 46} C 574 ${TOP + 60} 574 ${TOP + 80} 550 ${M_TOP_UP - 12}`} stroke="#3c4046" strokeWidth={10} fill="none" strokeLinecap="round" />
            </g>
            <circle cx={526} cy={TOP + 46} r={5} fill="#c8ced4" /><circle cx={554} cy={TOP + 46} r={5} fill="#c8ced4" />
            {/* trip cord from the latch to the lever */}
            <path d={`M 566 ${TOP + 34} L ${PR + 18} ${TOP + 34} L ${PR + 18} ${720 + lever * 34}`} stroke="#c9a46a" strokeWidth={4} fill="none" />
            <circle cx={PR + 18} cy={TOP + 34} r={9} fill="#55595f" stroke={INK} strokeWidth={3} />
          </g>

          {/* the lever on the right post */}
          <g transform={`rotate(${-lever * 55} ${PR + 10} 760)`}>
            <rect x={PR + 4} y={688} width={14} height={80} rx={5} fill="#3c4046" stroke={INK} strokeWidth={3} transform={`rotate(40 ${PR + 10} 760)`} />
            <circle cx={PR + 10 + Math.sin((40 * Math.PI) / 180) * 72} cy={760 - Math.cos((40 * Math.PI) / 180) * 72} r={13} fill="#7a3a2a" stroke={INK} strokeWidth={3} />
          </g>
          <circle cx={PR + 10} cy={760} r={9} fill="#c8ced4" stroke={INK} strokeWidth={3} />

          {/* impact dust and splinters */}
          {hit && Array.from({ length: 14 }, (_, i) => {
            const a = (i / 14) * Math.PI * 2, d = (t - tHit) * (160 + (i % 4) * 60), o = Math.max(0, 1 - (t - tHit) / 0.8);
            const bx = i % 2 ? GL + 20 : GR - 20;
            return <circle key={i} cx={bx + Math.cos(a) * d} cy={M_TOP_DOWN + M_H + 10 + Math.sin(a) * d * 0.5 - (t - tHit) * 40} r={6 + (i % 3) * 4} fill="#d4c8ae" opacity={o * 0.8} />;
          })}

          {/* front crowd silhouettes with red caps */}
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

        {/* flash on impact */}
        {hit && <rect width={1080} height={1920} fill="#fff" opacity={Math.max(0, 0.55 - (t - tHit) * 2)} />}
        <rect width={1080} height={1920} fill="url(#gVig)" />

        {/* callouts (screen space) */}
        {(() => {
          const out: React.ReactNode[] = [];
          const a = (t0: number, t1: number) => fade(t, t0, t0 + 0.35) * (1 - fade(t, t1, t1 + 0.25));
          const [ux, uy] = S(PL + PW / 2, 1330); out.push(<Callout key="u" sx={ux} sy={uy} lx={ux - 40} ly={uy + 40} text="Upright" sub="4.5 m of oak" a={a(1.0, 3.3)} />);
          const [px, py] = S(540, TOP - 130); out.push(<Callout key="p" sx={px} sy={py} lx={px + 120} ly={py - 90} text="Pulley" a={a(1.3, 3.3)} />);
          const [gx, gy] = S(GR + 8, 700); out.push(<Callout key="g" sx={gx} sy={gy} lx={gx + 70} ly={gy + 120} text="Groove" sub="the blade rides inside" a={a(tCut + 0.3, 3.3)} accent="#7fd3ff" />);
          const [wx, wy] = S(540, my + 55); out.push(<Callout key="w" sx={wx} sy={wy} lx={wx - 330} ly={wy - 40} text="Weight + blade" sub="about 40 kg" a={a(2.2, 3.4)} />);
          const [bx, by] = S(GL + 60, my + M_H + 110); out.push(<Callout key="b" sx={bx} sy={by} lx={bx - 120} ly={by + 140} text="Angled edge" sub="slices like scissors" a={a(2.5, 3.4)} accent="#ff6a5a" />);
          const [lx, ly] = S(540, LUN); out.push(<Callout key="l" sx={lx} sy={ly} lx={lx + 140} ly={ly + 160} text="Lunette" sub="the neck collar" a={a(2.7, 3.4)} />);
          const [dx, dy] = S(540, TOP + 40); out.push(<Callout key="d" sx={dx} sy={dy} lx={dx - 420} ly={dy - 240} text="Release latch" sub="two jaws grip the ring" a={a(4.0, 5.3)} accent="#7fd3ff" />);
          const [vx, vy] = S(PR + 50, 720); out.push(<Callout key="v" sx={vx} sy={vy} lx={vx - 80} ly={vy + 260} text="Lever" a={a(4.2, 5.3)} accent="#ff6a5a" />);
          const [sx2, sy2] = S(GR - 20, M_TOP_DOWN + M_H + 18); out.push(<Callout key="s" sx={sx2} sy={sy2} lx={sx2 + 30} ly={sy2 + 200} text="Shock absorbers" a={a(tHit + 0.15, 9)} />);
          return out;
        })()}

        {/* PULL! arrow on the lever */}
        {t > tPull - 0.3 && t < tOpen + 0.4 && (() => {
          const [ax, ay] = S(PR + 70, 700);
          const o = fade(t, tPull - 0.3, tPull - 0.1) * (1 - fade(t, tOpen + 0.2, tOpen + 0.4));
          return (
            <g opacity={o} transform={`translate(${ax + 40} ${ay + Math.sin(t * 20) * 6})`}>
              <path d="M 0 -60 V 40 M -26 14 L 0 44 L 26 14" stroke="#ff6a5a" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <text x={30} y={-10} fontFamily={FONT_EN} fontSize={56} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">PULL</text>
            </g>
          );
        })()}

        {/* slow-motion timer */}
        {t > tDrop - 0.2 && (
          <g opacity={fade(t, tDrop - 0.2, tDrop)} transform="translate(540 330)">
            <rect x={-200} y={-62} width={400} height={124} rx={20} fill="#15110e" stroke="#ffcc33" strokeWidth={5} />
            <text x={0} y={22} textAnchor="middle" fontFamily={FONT_EN} fontSize={76} fill="#fff" letterSpacing={3}>{(p * 0.68).toFixed(2)} s</text>
            <text x={0} y={100} textAnchor="middle" fontFamily={FONT_EN} fontSize={34} fill="#ffcc33" letterSpacing={4}>SLOW MOTION ×2</text>
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};
