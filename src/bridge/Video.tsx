import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Builder } from "../characters/CastleCast";
import { at } from "../characters/CastleTop";
import { Burst, C, Captions, Danger, FPS, INK, Mark, Tag, fade, k, makeChunks } from "../explainer/kit";
import { AUDIO_LEN, LINES, WORDS } from "./words";

// «From a log to a suspension bridge» (EN). Same rules as the castle video (docs/briefs/castle-brief.md,
// memory: build-up-video-style): one place seen from a high angle, no hard cuts, the builder is seen building,
// problem (red) → solution → proof (✓), every change on its word, real proportions (37 units = 1 m).
// World: the river runs along z (away from / toward the camera); the bridge spans x at z = BZ.

const L = (n: number, i = 0) => WORDS[Math.min(LINES[n] + i, WORDS.length - 1)][0];
const LE = (n: number, i: number) => WORDS[Math.min(LINES[n] + i, WORDS.length - 1)][1];
/** end of the last word of line n (the pause after it is free time for building) */
const E = (n: number) => WORDS[(n + 1 < LINES.length ? LINES[n + 1] : WORDS.length) - 1][1];
export const BRIDGE_END = AUDIO_LEN + 1.6;
export const BRIDGE_FRAMES = Math.round(BRIDGE_END * FPS);
const CHUNKS = makeChunks(WORDS);
const RIG = 80;
const RL = 170, RR = 910, W0 = -55; // river banks (20 m apart) and normal water level (1.5 m below the bank)
const BZ = 620, ZB = 545, ZF = 695, ZC = 700; // bridge line, back and front edge of the deck, cut plane
const DH = 380, DT = 30; // pier/suspension deck height (10 m: a 8 m mast passes under) and thickness
const PIERS = [355, 540, 725];
const TX = [160, 920], TH = 780; // towers (21 m)
const AX = [-560, 1640]; // anchorages
const MAST = 300; // the boat's mast above the water (8 m): taller than the arch (road 6.9 m above the water), lower than the raised deck (10.8 m)
const CMIN = 450; // lowest point of the main cables
const JOINTS = [350, 540, 730];
const lin = (x: number) => x;
const cl = (v: number) => Math.min(1, Math.max(0, v));
const between = (t: number, a: number, b: number) => t >= a && t < b;
const S = (x: number, z: number, h = 0) => at(x, z, h).map((v) => v.toFixed(1)).join(" ");
const poly = (p: [number, number, number][]) => `M ${p.map(([x, z, h]) => S(x, z, h)).join(" L ")} Z`;
const line = (p: [number, number, number][]) => `M ${p.map(([x, z, h]) => S(x, z, h)).join(" L ")}`;
const mix = (a: string, b: string, q: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16)), pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return "#" + pa.map((v, i) => Math.round(v + (pb[i] - v) * cl(q)).toString(16).padStart(2, "0")).join("");
};
const rndS = (i: number) => { const x = Math.sin(i * 91.7 + 13.3) * 43758.5453; return x - Math.floor(x); };

// ── camera keys: [time, zoom, world x, world z, world height]
type Key = [number, number, number, number, number];
const CAM: Key[] = [
  [0, 6.5, 80, 780, 40], [1.4, 5.6, 80, 780, 40], [L(0, 6), 0.52, 540, 680, 40], [L(1) - 0.05, 0.56, 540, 680, 40],
  // 1 the tree falls across, he walks over it
  [L(1) + 0.4, 2.2, 260, 640, 160], [L(1, 6), 1.7, 470, 640, 40], [L(1, 8), 3.8, 300, 640, 30], [L(1, 12), 3.6, 800, 640, 30], [L(2) - 0.05, 3.2, 820, 660, 30],
  // 2 flood
  [L(2) + 0.6, 0.85, 540, 800, 0], [L(3) - 0.05, 0.78, 540, 900, 0],
  // 3 stone arch: on him with a stone, then wide while it is built stone by stone, then follow him across
  [L(3) + 0.3, 4.4, 110, 740, 40], [L(3, 2), 3.4, 150, 730, 60], [L(3, 4), 1.35, 540, 660, 90], [L(3, 19), 1.35, 540, 660, 90], [L(3, 21), 3.4, 250, 620, 160], [L(4, 2), 3.2, 650, 620, 200],
  // 4 the boat's mast hits the arch
  [L(4, 3), 2.0, 540, 800, 150], [L(5) - 0.05, 1.8, 540, 780, 150],
  // 5 the arch comes down, piers rise, the deck is laid, he walks out, the boat sails under
  [L(5) + 0.6, 1.1, 540, 700, 160], [L(5, 10), 1.1, 540, 700, 180], [E(5) + 0.4, 0.8, 540, 700, 180], [L(6, 4), 1.3, 540, 680, 260],
  // 6 scour: down to the water at the middle pier
  [L(6, 6), 2.6, 540, 720, 40], [L(6, 10), 2.4, 540, 720, 60], [L(7) - 0.05, 1.5, 540, 700, 100],
  // 7 cutaway to the bedrock
  [L(7) + 0.7, 0.9, 540, 700, -120], [L(8) - 0.05, 0.9, 540, 700, -120],
  // 8 every pier is a risk
  [L(8) + 0.6, 1.3, 540, 560, 80], [L(9) - 0.05, 1.2, 540, 600, 120],
  // 9–10 towers and cables, the deck hangs
  [L(9) + 0.6, 0.52, 540, 640, 320], [L(10, 6), 0.52, 540, 640, 320], [L(11) - 0.05, 0.5, 540, 640, 300],
  // 11 anchorages, he walks across
  [L(11) + 0.6, 1.4, -420, 700, 100], [L(11, 12), 1.4, -380, 700, 120], [L(12), 2.4, 150, 640, 380], [L(12, 3), 2.3, 400, 640, 390],
  // 12–13 wind and truss
  [L(12, 5), 0.62, 540, 660, 320], [L(13, 4), 0.62, 540, 660, 320], [L(13, 9), 1.3, 540, 680, 330], [L(14) - 0.05, 1.2, 540, 680, 330],
  // 14–15 summer / winter, joints: close on one joint
  [L(14) + 0.5, 0.65, 540, 660, 320], [L(15, 1), 0.85, 540, 660, 330], [L(15, 8), 4.2, 540, 640, 380], [L(16) - 0.05, 3.8, 540, 640, 380],
  // 16 paint
  [L(16) + 0.6, 2.4, 300, 640, 380], [L(16, 9), 1.4, 540, 650, 360], [L(17) - 0.05, 0.62, 540, 660, 300],
  // 17–18 a single log → a suspension bridge
  [L(17) + 0.5, 4.6, 70, 720, 40], [L(18), 4.2, 80, 720, 40], [L(18, 3), 0.42, 540, 660, 300], [BRIDGE_END, 0.46, 540, 660, 300],
];
const camAt = (t: number) => {
  let i = 0;
  while (i < CAM.length - 2 && t > CAM[i + 1][0]) i++;
  const [t0, z0, x0, w0, h0] = CAM[i], [t1, z1, x1, w1, h1] = CAM[i + 1];
  const z = Math.exp(k(t, t0, t1, Math.log(z0), Math.log(z1)));
  const [sx, sy] = at(k(t, t0, t1, x0, x1), k(t, t0, t1, w0, w1), k(t, t0, t1, h0, h1));
  return { z, sx, sy };
};
const toScreen = (t: number, x: number, z: number, h = 0) => { const c = camAt(t); const [px, py] = at(x, z, h); return [540 + (px - c.sx) * c.z, 960 + (py - c.sy) * c.z] as [number, number]; };

const Rig: React.FC<{ x: number; z: number; e?: number; h?: number; children: React.ReactElement }> = ({ x, z, e = 0, h = RIG, children }) => {
  const [sx, sy] = at(x, z, e);
  return (
    <g transform={`translate(${sx} ${sy}) scale(1 0.86) translate(${-h / 4} ${-h * 0.9575})`}>
      <ellipse cx={h / 4} cy={h * 0.9575} rx={h * 0.17} ry={h * 0.06} fill="#000" opacity={0.25} />
      {React.cloneElement(children, { height: h } as never)}
    </g>
  );
};
const path2 = (t: number, keys: [number, number, number][]) => {
  const ts: number[] = []; keys.forEach((q, i) => ts.push(i ? Math.max(q[0], ts[i - 1] + 0.01) : q[0]));
  const o = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
  return [interpolate(t, ts, keys.map((q) => q[1]), o), interpolate(t, ts, keys.map((q) => q[2]), o)];
};
const Tree: React.FC<{ x: number; z: number; s: number; c: string }> = ({ x, z, s, c }) => {
  const [sx, sy] = at(x, z);
  return (
    <g transform={`translate(${sx} ${sy}) scale(${s} ${s * 0.8})`}>
      <ellipse cx={0} cy={2} rx={30} ry={10} fill="#000" opacity={0.2} />
      <rect x={-5} y={-24} width={10} height={24} fill="#5a3a22" />
      <path d="M 0 -120 L 34 -54 L 18 -54 L 42 -16 L -42 -16 L -18 -54 L -34 -54 Z" fill={c} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    </g>
  );
};
const Hut: React.FC<{ x: number; z: number; s?: number; t: number; smoke?: boolean }> = ({ x, z, s = 1, t, smoke }) => {
  const [sx, sy] = at(x, z);
  return (
    <g transform={`translate(${sx} ${sy}) scale(${s} ${s * 0.75})`}>
      <ellipse cx={0} cy={4} rx={66} ry={22} fill="#000" opacity={0.18} />
      <path d="M -54 0 V -46 H 54 V 0 Z" fill="#b89a6a" stroke={INK} strokeWidth={4} />
      <path d="M -18 0 V -30 Q 0 -40 18 -30 V 0 Z" fill="#4a3220" stroke={INK} strokeWidth={3} />
      <path d="M -72 -40 Q 0 -150 72 -40 Q 0 -22 -72 -40 Z" fill="#d8b85a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {smoke && [0, 1, 2].map((i) => { const p = (t * 0.25 + i / 3) % 1; return <circle key={i} cx={10 + p * 26} cy={-120 - p * 100} r={8 + p * 18} fill="#e8e4dc" opacity={(1 - p) * 0.6} />; })}
    </g>
  );
};
const Stall: React.FC<{ x: number; z: number; c: string }> = ({ x, z, c }) => {
  const [sx, sy] = at(x, z);
  return (
    <g transform={`translate(${sx} ${sy}) scale(1 0.75)`}>
      <ellipse cx={0} cy={4} rx={70} ry={20} fill="#000" opacity={0.18} />
      <path d="M -56 0 V -60 M 56 0 V -60" stroke="#5a3a22" strokeWidth={6} />
      <rect x={-58} y={-34} width={116} height={30} fill="#9a7a4e" stroke={INK} strokeWidth={3} />
      {[-36, -12, 12, 36].map((xx, i) => <circle key={xx} cx={xx} cy={-40} r={9} fill={["#e8a030", "#c8302a", "#7ab040", "#e8d040"][i]} stroke={INK} strokeWidth={2} />)}
      <path d="M -66 -60 L 66 -60 L 54 -88 L -54 -88 Z" fill={c} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      {[-40, -14, 12, 38].map((xx) => <path key={xx} d={`M ${xx} -60 l 8 -28`} stroke="#fff" strokeWidth={5} opacity={0.7} />)}
    </g>
  );
};
const Boat: React.FC<{ x: number; z: number; w: number; mast: number; tilt?: number }> = ({ x, z, w, mast, tilt = 0 }) => {
  const [sx, sy] = at(x, z, w), [, my] = at(x, z, w + mast);
  return (
    <g transform={`rotate(${tilt} ${sx} ${sy})`}>
      <ellipse cx={sx} cy={sy + 8} rx={60} ry={14} fill="#1a3a5a" opacity={0.25} />
      <path d={`M ${sx - 44} ${sy - 30} L ${sx + 44} ${sy - 30} L ${sx + 30} ${sy + 4} L ${sx - 30} ${sy + 4} Z`} fill="#8a5a32" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <path d={`M ${sx - 44} ${sy - 30} H ${sx + 44}`} stroke="#c8935a" strokeWidth={4} />
      <path d={`M ${sx} ${sy - 30} V ${my}`} stroke="#5a3a22" strokeWidth={5} />
      <path d={`M ${sx + 3} ${my + 10} L ${sx + 3} ${sy - 40} L ${sx + 50} ${sy - 40} Z`} fill="#f2ead8" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <path d={`M ${sx} ${my} l 18 6 l -18 6 Z`} fill={C.red} />
    </g>
  );
};

/** deck top height at x for the pier / suspension deck (ramps down to the banks) */
const deckH = (x: number) => (x < 60 ? DH * cl((x + 360) / 420) : x > 1020 ? DH * cl((1440 - x) / 420) : DH);
const X_A = -360, X_B = 1440; // deck ends
/** arch bridge: road top and intrados */
const archTop = (x: number) => 200 * Math.sqrt(cl(1 - ((x - 540) / 490) ** 2));
const archIn = (x: number) => W0 + 205 * Math.sqrt(cl(1 - ((x - 540) / 370) ** 2));

export const BridgeVideo: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const c = camAt(t);
  const walk = (ph: number) => Math.sin(t * 8 + ph);

  // ── timeline values
  const FALL0 = L(1, 2), FALL1 = L(1, 5) + 0.15;
  const fall = k(t, FALL0, FALL1, 0, 1, (x) => x * x); // the tree tips over (gravity)
  const flood = fade(t, L(2, 2), L(2, 4)) * (1 - fade(t, L(3) - 0.2, L(3) + 0.8));
  const W = W0 + 45 * flood;
  const drift = k(t, L(2, 6), L(3) + 0.3, 0, 1, lin);
  const logOn = t < L(3) + 0.3;
  // arch: timber centering rib by rib, then the stones one by one from both banks, the keystone last,
  // then the centering comes out (the arch stands on its own) and the road is built up course by course
  const centP = k(t, L(3) - 0.4, L(3, 3), 0, 1, lin);
  const centOut = k(t, L(3, 19), E(3) - 0.1, 0, 1, lin);
  const archP = k(t, L(3, 3), L(3, 12), 0, 1, lin); // the 16 voussoirs (without the keystone)
  const keyP = fade(t, L(3, 12), L(3, 13) + 0.1);
  const archFill = k(t, L(3, 20), L(4, 1), 0, 1, lin);
  const archDis = k(t, L(5), L(5, 6), 0, 1, lin); // the arch is taken apart: road first, then stone by stone
  const HIT = L(4, 3);
  // raised bridge: piers rise course by course one after another, then the deck is laid span by span
  const pierP = (i: number) => k(t, L(5, 5) + i * 0.35, L(5, 5) + i * 0.35 + 1.1, 0, 1, lin);
  const deckSeg = k(t, L(5, 10), E(5) + 0.7, 0, 1, lin);
  const deckIn = deckSeg > 0 ? 1 : 0;
  const deckRise = 1;
  const lean = fade(t, L(6, 11), LE(6, 14)) * (1 - fade(t, L(7, 2), L(7, 4)));
  const scour = fade(t, L(6, 3), L(6, 6)) * (1 - fade(t, L(7, 6), L(7, 9)));
  const cut = fade(t, L(7), L(7) + 0.6) * (1 - fade(t, L(8), L(8) + 0.5));
  const found = k(t, L(7, 4), LE(7, 11), 0, 1);
  const debris = k(t, L(8, 1), L(8, 5), 0, 1) * (1 - fade(t, L(9) + 0.2, L(9) + 0.8));
  const risk = fade(t, L(8, 6), L(8, 8)) * (1 - fade(t, L(9), L(9) + 0.4));
  const towers = k(t, L(9, 1), LE(9, 6) + 0.2, 0, 1, lin);
  const cables = k(t, L(9, 7), E(9) + 0.1, 0, 1, lin);
  const hangers = k(t, L(10), L(10, 6), 0, 1, lin);
  const pierGone = (i: number) => fade(t, L(10, 6) + [1, 0, 2][i] * 0.45, L(10, 6) + [1, 0, 2][i] * 0.45 + 0.7);
  const piersGone = Math.min(pierGone(0), pierGone(1), pierGone(2));
  const steelDeck = k(t, L(10), L(10, 6), 0, 1, lin); // the deck is renewed in steel as it is hung
  const anch = k(t, L(11, 6), E(11) - 0.2, 0, 1, lin);
  const wind = fade(t, L(12, 3), L(12, 5)) * (1 - fade(t, L(13, 10), L(14)));
  const truss = k(t, L(13, 4), E(13) + 0.3, 0, 1, lin);
  const twistAmp = 30 * fade(t, L(12, 8), L(12, 12)) * (1 - fade(t, L(13, 8), E(13) + 0.3));
  const summer = fade(t, L(14, 1), L(14, 3)) * (1 - fade(t, L(14, 9), L(14, 11)));
  const winter = fade(t, L(14, 10), L(14, 12)) * (1 - fade(t, L(15), L(15) + 0.6));
  const bulge = 22 * fade(t, L(14, 5), L(14, 8)) * (1 - fade(t, L(14, 10), L(14, 12)));
  const crack = fade(t, L(14, 12), LE(14, 13)) * (1 - fade(t, L(15, 2), L(15, 4)));
  const jointOn = (j: number) => fade(t, L(15, 2) + j * 0.45, L(15, 2) + j * 0.45 + 0.4);
  const cycle = t > L(15, 8) ? Math.sin((t - L(15, 8)) * 3.2) : 0; // summer (+) / winter (−) after the joints exist
  const gapW = 9 - 6 * cycle * fade(t, L(15, 8), L(15, 9));
  const rust = fade(t, L(16, 4), L(16, 6));
  const paint = k(t, L(16, 5), E(16) + 0.4, 0, 1, lin);
  const warm = fade(t, L(18, 2), L(18, 5));
  const stumpGlow = fade(t, L(17, 4), L(17, 5)) * (1 - fade(t, L(18), L(18) + 0.5));

  const painted = (x: number) => paint > (x - X_A) / (X_B - X_A);
  const isSteel = (x: number) => steelDeck > (x - X_A) / (X_B - X_A) || t > L(11);
  // the pier bridge has a timber deck; the suspension deck is steel (grey), later rusting and painted red
  const steelCol = (x: number) => { if (!isSteel(x)) return "#8a5a32"; const base = mix("#7a8088", "#9a5a3a", rust * (0.4 + 0.6 * rndS(Math.round(x / 40)))); return painted(x) ? "#c4402a" : base; };
  const steelTop = (x: number) => (!isSteel(x) ? "#b07a44" : painted(x) ? "#d8583a" : mix("#a8aeb6", "#b0704a", rust * 0.6));
  const HL = "#ffcc33"; // the part being explained turns yellow
  const hl = (n: number, i: number, len = 1.6) => fade(t, L(n, i) - 0.1, L(n, i) + 0.2) * (1 - fade(t, L(n, i) + len, L(n, i) + len + 0.4));
  const hlPier = Math.max(hl(5, 9), hl(7, 4, 2.2)), hlTower = hl(9, 6), hlCable = hl(9, 10, 2.0), hlHang = hl(10, 2, 1.8), hlAnch = hl(11, 11, 1.8), hlTruss = hl(13, 8, 2.0), hlJoint = hl(15, 9, 2.0);
  const twist = (x: number, side: 1 | -1) => (x > TX[0] && x < TX[1] ? side * twistAmp * Math.sin(((x - TX[0]) / (TX[1] - TX[0])) * Math.PI * 2 + t * 5) * Math.sin(((x - TX[0]) / (TX[1] - TX[0])) * Math.PI) : 0);
  const bump = (x: number) => (x > TX[0] && x < TX[1] ? bulge * Math.sin(((x - TX[0]) / (TX[1] - TX[0])) * Math.PI) : 0);
  const deckLift = deckRise; // fraction of the full height while rising
  const pierDrop = (x: number) => { // the deck sags where a pier leans
    let d = 0; PIERS.forEach((px, i) => { const a = lean * (i === 1 ? 1 : 0.45); d += a * 40 * Math.max(0, 1 - Math.abs(x - px) / 180); }); return d;
  };
  const dTop = (x: number, side: 1 | -1) => deckH(x) * deckLift - pierDrop(x) + twist(x, side) + bump(x);

  // ── the builder
  let bx = 80, bz = 780, be = 0, pose: "stand" | "log" | "stone" | "point" | "hammer" = "stand", mood: "neutral" | "smile" | "stern" | "scared" = "neutral", moving = false;
  if (t < L(1)) { mood = "neutral"; pose = "point"; }
  else if (t < L(2)) {
    if (t < L(1, 8)) { bx = 60; bz = 700; pose = t < FALL0 ? "hammer" : "point"; }
    else { const p = k(t, L(1, 8), L(1, 12), 0, 1, lin); bx = 150 + p * 760; bz = BZ + 4; be = 22; moving = p > 0 && p < 1; mood = p >= 1 ? "smile" : "neutral"; }
    if (t > L(1, 12)) { bx = 930; bz = BZ + 4; be = 0; moving = false; mood = "smile"; }
  } else if (t < L(3)) { bx = 960; bz = 700; pose = "point"; mood = "scared"; }
  else if (t < L(4)) {
    if (t < L(3, 20)) { [bx, bz] = path2(t, [[L(3), 60, 760], [L(3) + 0.5, 110, 760]]); moving = t < L(3) + 0.5; pose = t < L(3, 13) ? "stone" : "point"; }
    else { const p = k(t, L(3, 20), L(4, 2), 0, 1, lin); bx = 60 + p * 640; bz = BZ + 4; be = archTop(bx); moving = p > 0 && p < 1; }
  } else if (t < L(4, 2)) { const p = k(t, L(3, 20), L(4, 2), 0, 1, lin); bx = 60 + p * 640; bz = BZ + 4; be = archTop(bx); moving = p < 1; }
  else if (t < L(5)) { bx = 700; bz = BZ + 4; be = archTop(700); pose = "point"; mood = t > HIT ? "scared" : "neutral"; }
  else if (t < E(5) + 0.4) { bx = 40; bz = 760; pose = t < L(5, 6) ? "point" : "hammer"; mood = "neutral"; }
  else if (t < L(6, 4)) { const p = k(t, E(5) + 0.4, L(6, 4), 0, 1, lin); bx = -120 + p * 820; bz = BZ; be = dTop(bx, 1); moving = p < 1; mood = "smile"; }
  else if (t < L(7)) { bx = 700; bz = BZ; be = dTop(700, 1); pose = t > L(6, 11) ? "point" : "stand"; mood = t > L(6, 11) ? "scared" : t > L(5, 15) ? "smile" : "neutral"; }
  else if (t < L(9)) { bx = 70; bz = 560; pose = "point"; mood = t > L(8, 6) ? "scared" : t > LE(7, 11) ? "smile" : "neutral"; }
  else if (t < L(11, 12)) { bx = -120; bz = 780; pose = "point"; mood = "neutral"; }
  else if (t < L(12, 3)) { const p = k(t, L(11, 12), L(12, 3), 0, 1, lin); bx = -120 + p * 560; bz = BZ; be = deckH(bx); moving = p < 1; mood = "smile"; }
  else if (t < L(14)) { bx = 440; bz = BZ; be = dTop(440, 1); pose = t < L(13) ? "point" : "stand"; mood = t < L(13) ? "scared" : t > LE(13, 13) ? "smile" : "neutral"; }
  else if (t < L(16)) { bx = 470; bz = BZ; be = dTop(470, 1); pose = t > L(15) && t < L(15, 7) ? "hammer" : "stand"; mood = t > L(14, 5) && t < L(15) ? "scared" : t > L(15, 10) ? "smile" : "neutral"; }
  else if (t < L(17)) { const p = k(t, L(16, 7), LE(16, 10) + 0.4, 0, 1, lin); bx = -100 + p * 1000; bz = BZ; be = deckH(bx); pose = "hammer"; moving = p > 0 && p < 1; mood = "neutral"; }
  else { bx = 70; bz = 770; pose = t < L(18) ? "log" : "stand"; mood = "smile"; }
  const onDeck = be > 5;

  // ── draw
  const back: React.ReactNode[] = [], mid: React.ReactNode[] = [], front: React.ReactNode[] = [], top: React.ReactNode[] = [];
  const waterCol = mix("#4a8ac8", "#8a6a3a", flood * 0.8);

  // tree → log
  if (t < FALL0 + 0.01) {
    back.push(<Tree key="tree" x={130} z={BZ} s={3.2} c="#2e5a34" />);
  } else if (logOn) {
    const ang = fall * Math.PI / 2;
    let cx = 130, cz = BZ, a = 0, lift = 0;
    if (drift > 0) { cx = 130 + 430 + drift * 60; cz = BZ + drift * 1100; a = drift * 1.1; lift = W - W0; }
    const L2 = 430;
    const e1: [number, number, number] = drift > 0 ? [cx - L2 * Math.cos(a), cz - L2 * Math.sin(a), 18 + W0 + lift] : [130, BZ, 18];
    const e2: [number, number, number] = drift > 0 ? [cx + L2 * Math.cos(a), cz + L2 * Math.sin(a), 18 + W0 + lift] : [130 + 860 * Math.sin(ang), BZ, 18 + 860 * Math.cos(ang)];
    if (drift > 0) { e1[2] = Math.max(e1[2], 18 + W - 10); e2[2] = Math.max(e2[2], 18 + W - 10); }
    const [p1x, p1y] = at(...e1), [p2x, p2y] = at(...e2);
    mid.push(
      <g key="log">
        <path d={`M ${p1x} ${p1y} L ${p2x} ${p2y}`} stroke={INK} strokeWidth={36} strokeLinecap="round" />
        <path d={`M ${p1x} ${p1y} L ${p2x} ${p2y}`} stroke="#8a5a32" strokeWidth={29} strokeLinecap="round" />
        <path d={`M ${p1x} ${p1y - 6} L ${p2x} ${p2y - 6}`} stroke="#a8743e" strokeWidth={6} strokeLinecap="round" />
        <circle cx={p2x} cy={p2y} r={14} fill="#c8935a" stroke={INK} strokeWidth={3} /><circle cx={p2x} cy={p2y} r={6} fill="none" stroke="#8a5a32" strokeWidth={2} />
        {fall < 0.9 && <g transform={`translate(${p2x} ${p2y}) rotate(${-90 + fall * 90}) scale(2.2)`} opacity={1 - fall}><path d="M 0 0 L 40 -30 L 30 -10 L 60 -20 L 40 10 L 60 20 L 30 14 L 40 30 Z" fill="#2e5a34" stroke={INK} strokeWidth={2} /></g>}
      </g>,
    );
    if (t > FALL1 && t < FALL1 + 0.8) { const q = fade(t, FALL1, FALL1 + 0.8), [dx, dy] = at(980, BZ, 10); top.push(<g key="dust" opacity={1 - q}>{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={dx + (i - 2) * 22 * (1 + q)} cy={dy - q * 20} r={10 + q * 20} fill="#c8b48a" opacity={0.7} />)}</g>); }
  }
  // stump stays on the bank from the moment the tree is felled
  if (t > FALL0) { const [sx, sy] = at(130, BZ - 40); back.push(<g key="stump"><ellipse cx={sx} cy={sy} rx={22} ry={9} fill="#c8935a" stroke={INK} strokeWidth={3} /><path d={`M ${sx - 22} ${sy} v 14 q 22 10 44 0 v -14`} fill="#8a5a32" stroke={INK} strokeWidth={3} />{stumpGlow > 0 && <circle cx={sx} cy={sy} r={40} fill="none" stroke={C.yellow} strokeWidth={5} opacity={stumpGlow * (0.6 + 0.4 * Math.sin(t * 8))} />}</g>); }

  // stone arch (sandstone)
  if (t > L(3) - 0.3 && archDis < 1) {
    const N = 17, KEY = (N - 1) / 2, xs: number[] = []; for (let x = 50; x <= 1030; x += 14) xs.push(x);
    const RIBS = [250, 350, 450, 540, 630, 730, 830];
    // timber centering: ribs go up one by one, and come out one by one once the keystone is in
    RIBS.forEach((x, i) => {
      const inn = cl(centP * RIBS.length - i), out = cl(centOut * RIBS.length - i);
      if (inn <= 0 || out >= 1) return;
      mid.push(<path key={`rib${x}`} d={line([[x, ZF - 10, W0], [x, ZF - 10, W0 + (archIn(x) - 4 - W0) * inn]])} stroke="#8a5a32" strokeWidth={7} opacity={1 - out} transform={`translate(0 ${out * 50})`} />);
    });
    if (centP > 0.99 && centOut < 1) mid.push(<path key="cbeam" d={line(xs.filter((x) => x >= RL + 40 && x <= RR - 40).map((x) => [x, ZF - 10, archIn(x) - 4]))} stroke="#8a5a32" strokeWidth={6} fill="none" opacity={1 - cl(centOut * 1.4)} />);
    // spandrel walls + road: built up course by course from the banks (and taken down first when the arch goes)
    const fillH = 205 * archFill * (1 - cl(archDis * 3));
    if (fillH > 0) {
      const cap = (x: number) => Math.min(archTop(x), fillH);
      const topF = xs.map((x) => [x, ZF, cap(x)] as [number, number, number]);
      const topB = xs.map((x) => [x, ZB, cap(x)] as [number, number, number]).reverse();
      const inner = xs.filter((x) => x >= RL && x <= RR).map((x) => [x, ZF, Math.min(archIn(x), cap(x))] as [number, number, number]).reverse();
      mid.push(
        <g key="archfill">
          <path d={poly([...topF, ...topB])} fill="#e2d2a8" stroke={INK} strokeWidth={3} />
          <path d={poly([...topF, [1030, ZF, 0], [RR, ZF, 0], [RR, ZF, W0], ...inner, [RL, ZF, W0], [RL, ZF, 0], [50, ZF, 0]])} fill="#cdb684" stroke={INK} strokeWidth={3} />
          {[40, 80, 120, 160].filter((hh) => hh < fillH).map((hh) => <path key={hh} d={line(xs.filter((x) => archTop(x) > hh + 6 && (x < RL + 10 || x > RR - 10 || archIn(x) < hh - 4)).map((x) => [x, ZF, hh]))} stroke="#a8925e" strokeWidth={2} fill="none" />)}
          {archFill >= 1 && <path d={line(xs.map((x) => [x, ZF, archTop(x) + 6]))} stroke="#8a7448" strokeWidth={5} fill="none" />}
        </g>,
      );
    }
    // voussoirs: laid one by one from both banks; the keystone drops in last; taken away in reverse
    for (let i = 0; i < N; i++) {
      const order = Math.min(i, N - 1 - i), key = i === KEY;
      const placed = key ? keyP : cl(archP * KEY - order);
      const removed = cl((archDis - 0.25) / 0.75 * (KEY + 1) - (KEY - order));
      const shown = placed * (1 - removed);
      if (shown <= 0) continue;
      const a0 = Math.PI - (i / N) * Math.PI, a1 = Math.PI - ((i + 1) / N) * Math.PI;
      const q = (a: number, r: number): [number, number, number] => [540 + 370 * (1 + r) * Math.cos(a), ZF, W0 + 205 * (1 + r * 1.4) * Math.sin(a)];
      const lock = Math.max(key ? fade(t, L(3, 12), L(3, 13)) * (1 - fade(t, L(3, 14), L(3, 15))) : 0, fade(t, L(3, 19), L(3, 20)) * (1 - fade(t, LE(3, 24), LE(3, 24) + 0.4)));
      const lift = (1 - cl(placed)) * 90 + removed * 90;
      mid.push(<path key={`v${i}`} d={poly([q(a0, 0), q(a1, 0), q(a1, 0.1), q(a0, 0.1)])} fill={mix("#d8c08a", HL, lock * (key ? 1 : 0.6))} stroke={INK} strokeWidth={3} opacity={cl(shown * 1.5)} transform={`translate(0 ${-lift})`} />);
    }
    // the weight pushed out to both banks
    const wa = fade(t, L(3, 13), L(3, 14)) * (1 - fade(t, L(3, 18), L(3, 19)));
    if (wa > 0) {
      const flowP = (t - L(3, 13)) * 0.8 % 1;
      [-1, 1].forEach((sg) => {
        const pts: [number, number, number][] = []; for (let j = 0; j <= 20; j++) { const a = Math.PI / 2 + sg * (j / 20) * (Math.PI / 2); pts.push([540 + 370 * 1.05 * Math.cos(a), ZF + 4, W0 + 205 * 1.07 * Math.sin(a)]); }
        top.push(<g key={`wa${sg}`} opacity={wa}><path d={line(pts)} stroke={HL} strokeWidth={10} fill="none" strokeDasharray="24 16" strokeDashoffset={-flowP * 40} /><path d={(() => { const [ex2, ey] = at(pts[20][0], ZF + 4, pts[20][2]); return `M ${ex2 - 16 * sg} ${ey - 22} L ${ex2 + 8 * sg} ${ey + 6} L ${ex2 - 24 * sg} ${ey + 8} Z`; })()} fill={HL} stroke={INK} strokeWidth={3} /></g>);
      });
      const [kx, ky] = at(540, ZF, 200); top.push(<g key="wt" opacity={wa}><path d={`M ${kx} ${ky - 120} V ${ky - 30}`} stroke={HL} strokeWidth={12} /><path d={`M ${kx - 20} ${ky - 44} L ${kx} ${ky - 14} L ${kx + 20} ${ky - 44} Z`} fill={HL} stroke={INK} strokeWidth={3} /></g>);
    }
  }

  // piers (with lean) — back to front order: piers sit between the deck's back and front edge
  if (pierP(0) > 0 && piersGone < 1) PIERS.forEach((px, i) => {
    const pu = pierP(i), gone = pierGone(i);
    if (pu <= 0 || gone >= 1) return;
    const h1 = W0 + (DH - DT - W0) * (Math.floor(pu * 8) + fade(pu * 8 % 1, 0, 1)) / 8; // course by course
    const a = lean * (i === 1 ? 6 : -3);
    const [ox, oy] = at(px, ZF - 8, W0);
    const red = risk * (0.5 + 0.5 * Math.sin(t * 10));
    mid.push(
      <g key={`pier${i}`} transform={`rotate(${a} ${ox} ${oy}) translate(0 ${gone * 160})`} opacity={1 - gone}>
        <path d={poly([[px - 22, ZB + 15, h1], [px + 22, ZB + 15, h1], [px + 22, ZF - 8, h1], [px - 22, ZF - 8, h1]])} fill="#cfcbc0" stroke={INK} strokeWidth={3} />
        <path d={poly([[px - 22, ZF - 8, W0 - 6], [px + 22, ZF - 8, W0 - 6], [px + 22, ZF - 8, h1], [px - 22, ZF - 8, h1]])} fill={mix("#b4b0a6", HL, hlPier * 0.7)} stroke={red > 0 ? C.red : INK} strokeWidth={red > 0 ? 3 + red * 5 : 3} />
        {Array.from({ length: 8 }, (_, q) => W0 + (DH - DT - W0) * q / 8).filter((hh) => hh < h1).map((hh) => <path key={hh} d={line([[px - 22, ZF - 8, hh], [px + 22, ZF - 8, hh]])} stroke="#8e8a80" strokeWidth={2} />)}
      </g>,
    );
    if (scour > 0) { const [sx, sy] = at(px, ZF + 6, W0); mid.push(<g key={`sc${i}`} opacity={scour}>{[0, 1, 2].map((j) => { const p = (t * 1.2 + j / 3) % 1; return <ellipse key={j} cx={sx} cy={sy + 6} rx={24 + p * 50} ry={8 + p * 14} fill="none" stroke="#e8f4ff" strokeWidth={3} opacity={1 - p} />; })}<ellipse cx={sx} cy={sy + 10} rx={34} ry={10} fill="#6a5434" opacity={0.6} /></g>); }
  });

  // deck (pier deck, then the same deck hung from the cables): drawn in 20-unit slices so paint / joints / twist work per slice
  if (deckIn > 0) {
    const o = deckIn;
    for (let x = X_A; x < X_B; x += 20) {
      const x2 = x + 20, mx = x + 10;
      const laid = cl((deckSeg * (X_B - X_A + 80) - (mx - X_A)) / 80);
      if (laid <= 0) continue;
      const drop = (1 - laid) * 70;
      let gap = false, jo = 0; JOINTS.forEach((j, n) => { if (jointOn(n) > 0 && Math.abs(mx - j) < 10) { gap = true; jo = jointOn(n); } });
      if (crack > 0 && Math.abs(mx - 540) < 10) gap = true;
      const g1 = gap ? (crack > 0 ? 4 * crack : (gapW / 2) * jo) : 0;
      const xa = gap && JOINTS.concat(crack > 0 ? [540] : []).some((j) => j > x && j <= x2) ? x : x, xb = x2;
      const fa = dTop(xa, 1), fb = dTop(xb, 1), ba = dTop(xa, -1), bb = dTop(xb, -1);
      if (gap) {
        // two half slices with a gap in the middle and finger joints
        const jx = x + 10;
        [[xa, jx - g1], [jx + g1, xb]].forEach(([u, v], q) => {
          mid.push(<path key={`dt${x}${q}`} d={poly([[u, ZF, dTop(u, 1)], [v, ZF, dTop(v, 1)], [v, ZB, dTop(v, -1)], [u, ZB, dTop(u, -1)]])} fill={mix(steelTop(mx), HL, hlJoint * 0.8)} stroke={INK} strokeWidth={1.5} opacity={o} />);
          front.push(<path key={`df${x}${q}`} d={poly([[u, ZF, dTop(u, 1)], [v, ZF, dTop(v, 1)], [v, ZF, dTop(v, 1) - DT], [u, ZF, dTop(u, 1) - DT]])} fill={steelCol(mx)} stroke={INK} strokeWidth={1.5} opacity={o} />);
        });
        if (jo > 0 && crack <= 0) for (let f = 0; f < 6; f++) { const zz = ZB + 12 + f * 23, side = f % 2 ? 1 : -1; mid.push(<path key={`jf${x}${f}`} d={poly([[jx - g1 * side, zz, dTop(jx, 1) + 1], [jx + (g1 + 7) * side, zz, dTop(jx, 1) + 1], [jx + (g1 + 7) * side, zz + 12, dTop(jx, 1) + 1], [jx - g1 * side, zz + 12, dTop(jx, 1) + 1]])} fill="#5a6068" opacity={o * jo} />); }
        if (jo > 0 && jo < 1) { const [jx2, jy2] = at(jx, ZF, dTop(jx, 1)); top.push(<g key={`saw${x}`}>{[0, 1, 2, 3, 4].map((f) => <path key={f} d={`M ${jx2} ${jy2} l ${Math.cos(f * 1.3 + t * 20) * 22} ${-Math.abs(Math.sin(f * 1.3 + t * 20)) * 22}`} stroke={HL} strokeWidth={3} />)}</g>); }
        if (crack > 0) mid.push(<path key={`ck${x}`} d={line([[jx, ZB, dTop(jx, -1) + 1], [jx + 6, ZB + 40, dTop(jx, 1) + 1], [jx - 5, ZB + 80, dTop(jx, 1) + 1], [jx + 4, ZF, dTop(jx, 1) + 1]])} stroke="#140c06" strokeWidth={4} fill="none" opacity={crack} />);
        continue;
      }
      const hgc = hlHang * (mx > TX[0] && mx < TX[1] ? 0.6 : 0);
      mid.push(<path key={`dt${x}`} d={poly([[xa, ZF, fa + drop], [xb, ZF, fb + drop], [xb, ZB, bb + drop], [xa, ZB, ba + drop]])} fill={mix(steelTop(mx), HL, hgc)} stroke={isSteel(mx) ? steelTop(mx) : "#7a5028"} strokeWidth={1} opacity={o * laid} />);
      front.push(<path key={`df${x}`} d={poly([[xa, ZF, fa + drop], [xb, ZF, fb + drop], [xb, ZF, fb - DT + drop], [xa, ZF, fa - DT + drop]])} fill={steelCol(mx)} stroke={steelCol(mx)} strokeWidth={1} opacity={o * laid} />);
      if (!isSteel(mx) && laid >= 1) mid.push(<path key={`pl${x}`} d={line([[xb, ZF, fb], [xb, ZB, bb]])} stroke="#7a5028" strokeWidth={1.5} />);
      if (winter > 0) mid.push(<path key={`sn${x}`} d={line([[xa, ZB + 30, (fa + ba) / 2 + 2], [xb, ZB + 30, (fb + bb) / 2 + 2]])} stroke="#fff" strokeWidth={6} opacity={winter * 0.8} />);
    }
    // deck outline + railing
    front.push(<path key="dline" d={line(Array.from({ length: 91 }, (_, i) => X_A + i * 20).filter((x) => x <= X_A + deckSeg * (X_B - X_A)).map((x) => [x, ZF, dTop(x, 1)] as [number, number, number]))} stroke={INK} strokeWidth={3} fill="none" opacity={o} />);
    front.push(<path key="dline2" d={line(Array.from({ length: 91 }, (_, i) => X_A + i * 20).filter((x) => x <= X_A + deckSeg * (X_B - X_A)).map((x) => [x, ZF, dTop(x, 1) - DT] as [number, number, number]))} stroke={INK} strokeWidth={3} fill="none" opacity={o} />);
    back.push(<path key="rail" d={line(Array.from({ length: 91 }, (_, i) => X_A + i * 20).filter((x) => x <= X_A + deckSeg * (X_B - X_A)).map((x) => [x, ZB, dTop(x, -1) + 30] as [number, number, number]))} stroke="#5a6068" strokeWidth={3} fill="none" opacity={o} />);
    // steel truss under the deck (front face)
    if (truss > 0) {
      const xs: number[] = []; for (let x = TX[0]; x <= TX[1]; x += 38) xs.push(x);
      const d = xs.filter((x) => x <= TX[0] + (TX[1] - TX[0]) * truss);
      const zig = d.map((x, i) => [x, ZF + 2, dTop(x, 1) - DT - (i % 2 ? 56 : 0)] as [number, number, number]);
      const tc = mix(steelCol(540), HL, hlTruss);
      if (zig.length > 1) front.push(<g key="truss"><path d={line(d.map((x) => [x, ZF + 2, dTop(x, 1) - DT - 56]))} stroke={tc} strokeWidth={7} fill="none" /><path d={line(zig)} stroke={tc} strokeWidth={6} fill="none" />{d.map((x) => <path key={x} d={line([[x, ZF + 2, dTop(x, 1) - DT], [x, ZF + 2, dTop(x, 1) - DT - 56]])} stroke={INK} strokeWidth={2} />)}<path d={line(zig)} stroke={INK} strokeWidth={1.5} fill="none" /></g>);
    }
  }

  // suspension: towers, cables, hangers, anchorages
  if (towers > 0) {
    const th = TH * towers;
    TX.forEach((tx, i) => {
      [ZB, ZF].forEach((z) => {
        const tcol = mix(isSteel(0) || t > L(9) ? (painted(tx) ? "#c4402a" : mix("#7a8088", "#9a5a3a", rust * 0.5)) : "#7a8088", HL, hlTower * 0.8);
        const el = <g key={`tw${i}${z}`}><path d={poly([[tx - 18, z - 14, th], [tx + 18, z - 14, th], [tx + 18, z + 14, th], [tx - 18, z + 14, th]])} fill={tcol} stroke={INK} strokeWidth={3} /><path d={poly([[tx - 18, z + 14, 0], [tx + 18, z + 14, 0], [tx + 18, z + 14, th], [tx - 18, z + 14, th]])} fill={tcol} stroke={INK} strokeWidth={3} />{Array.from({ length: 12 }, (_, q) => (q + 1) * TH / 12).filter((hh) => hh < th).map((hh) => <path key={hh} d={line([[tx - 18, z + 14, hh], [tx + 18, z + 14, hh]])} stroke={INK} strokeWidth={1.5} opacity={0.5} />)}</g>;
        (z === ZB ? back : front).push(el);
      });
      [440, 740].filter((hh) => hh < th).forEach((hh) => back.push(<path key={`cb${i}${hh}`} d={poly([[tx - 14, ZB, hh], [tx + 14, ZB, hh], [tx + 14, ZF, hh], [tx - 14, ZF, hh], [tx - 14, ZF, hh - 24], [tx - 14, ZB, hh - 24]])} fill={painted(tx) ? "#c4402a" : "#7a8088"} stroke={INK} strokeWidth={2} />));
    });
    const cableH = (x: number) => (x < TX[0] ? 34 + (TH - 34) * cl((x - AX[0]) / (TX[0] - AX[0])) : x > TX[1] ? 34 + (TH - 34) * cl((AX[1] - x) / (AX[1] - TX[1])) : CMIN + (TH - CMIN) * ((x - 540) / 380) ** 2);
    if (cables > 0) {
      const xs: number[] = []; for (let x = AX[0]; x <= AX[1]; x += 20) xs.push(x);
      [ZB, ZF].forEach((z) => {
        const el = <path key={`cab${z}`} d={line(xs.map((x) => [x, z, cableH(x) + (x > TX[0] && x < TX[1] ? twist(x, z === ZF ? 1 : -1) * 0.4 : 0)]))} stroke={mix(paint > 0.5 ? "#a83224" : "#3a3e44", HL, hlCable)} strokeWidth={6 + hlCable * 3} fill="none" strokeDasharray={`${cables * 4200} 4200`} />;
        (z === ZB ? back : front).push(el);
      });
    }
    if (cables > 0 && cables < 1) { const xs2: number[] = []; for (let x = AX[0]; x <= AX[1]; x += 20) xs2.push(x); const idx = Math.min(xs2.length - 1, Math.floor(cables * xs2.length)); const [rx, ry] = at(xs2[idx], ZF, cableH(xs2[idx])); top.push(<g key="reel" transform={`translate(${rx} ${ry}) rotate(${t * 400})`}><circle r={16} fill="#5a6068" stroke={INK} strokeWidth={3} /><path d="M -14 0 H 14 M 0 -14 V 14" stroke="#c8ccd2" strokeWidth={3} /></g>); }
    if (hangers > 0) for (let x = TX[0] + 38; x < TX[1]; x += 38) {
      const q = cl(hangers * 1.3 - Math.abs(x - 540) / 600);
      if (q <= 0) continue;
      [ZB, ZF].forEach((z) => { const s = z === ZF ? 1 : -1; const el = <path key={`hg${x}${z}`} d={line([[x, z, cableH(x) + twist(x, s) * 0.4], [x, z, cableH(x) - (cableH(x) - dTop(x, s as 1 | -1)) * q]])} stroke={mix("#3a3e44", HL, hlHang)} strokeWidth={2.5 + hlHang * 1.5} />; (z === ZB ? back : front).push(el); });
    }
    if (anch > 0) AX.forEach((ax, i) => {
      const ah = 130 * (Math.floor(anch * 5) + fade(anch * 5 % 1, 0, 1)) / 5;
      front.push(<g key={`an${i}`}>
        <path d={poly([[ax - 100, ZB - 30, ah], [ax + 100, ZB - 30, ah], [ax + 100, ZF + 30, ah], [ax - 100, ZF + 30, ah]])} fill={mix("#d0ccc4", HL, hlAnch * 0.7)} stroke={INK} strokeWidth={3} />
        <path d={poly([[ax - 100, ZF + 30, 0], [ax + 100, ZF + 30, 0], [ax + 100, ZF + 30, ah], [ax - 100, ZF + 30, ah]])} fill={mix("#aaa69c", HL, hlAnch * 0.6)} stroke={INK} strokeWidth={3} />
        {[26, 52, 78, 104].filter((hh) => hh < ah).map((hh) => <path key={hh} d={line([[ax - 100, ZF + 30, hh], [ax + 100, ZF + 30, hh]])} stroke="#8a867c" strokeWidth={2} />)}
      </g>);
    });
  }

  // boat
  let boat: React.ReactNode = null, boatBehind = false;
  if (between(t, L(4) - 0.9, L(6) + 2.2)) {
    const PASS = E(5) + 0.7;
    const z = t < L(5) ? k(t, L(4) - 0.9, HIT, 1500, ZF + 80, lin) + (t > HIT ? Math.max(0, Math.sin((t - HIT) * 12) * 14 * (1 - fade(t, HIT, HIT + 0.8))) : 0) + fade(t, HIT + 0.5, L(5)) * 160 : k(t, PASS, L(6) + 2.2, ZF + 240, -260, lin);
    // after the hit it backs off and steers into the gap between the first two piers (clear width 3.8 m, the hull is 2.4 m)
    const bxB = k(t, L(5), L(5, 8), 540, (PIERS[0] + PIERS[1]) / 2);
    const tilt = t > HIT && t < HIT + 0.8 ? Math.sin((t - HIT) * 20) * 5 * (1 - fade(t, HIT, HIT + 0.8)) : 0;
    boatBehind = z < BZ;
    boat = <g key="boat" opacity={fade(t, L(4) - 0.9, L(4) - 0.5) * (1 - fade(t, L(6) + 1.8, L(6) + 2.2))}><Boat x={bxB} z={z} w={W} mast={MAST} tilt={tilt} /></g>;
  }
  // flood / risk debris
  const debrisEl: React.ReactNode[] = [];
  if (debris > 0) for (let i = 0; i < 6; i++) {
    const px = PIERS[i % 3] + (i < 3 ? -10 : 14), z = -500 + (ZB - 30 + 500) * cl(debris * 1.3 - i * 0.06) - (i >= 3 ? 26 : 0);
    const [sx, sy] = at(px, z, W0 + 4);
    debrisEl.push(<g key={`db${i}`} transform={`translate(${sx} ${sy}) rotate(${(i * 37) % 60 - 30})`} opacity={1 - fade(t, L(9) + 0.2, L(9) + 0.8)}><rect x={-46} y={-8} width={92} height={16} rx={8} fill="#6a4424" stroke={INK} strokeWidth={3} /><path d="M 20 -8 l 14 -14 M -10 8 l -10 12" stroke="#4a3220" strokeWidth={3} /></g>);
  }

  const v = (n: number, i: number, d = 0.35) => fade(t, L(n, i), L(n, i) + d);
  const off = (n: number) => 1 - fade(t, L(n) - 0.2, L(n));
  const sc = (x: number, z: number, h = 0) => toScreen(t, x, z, h);

  // ── background
  const riverTop = at(0, -1600)[1];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("vo-bridge/narration.mp3")} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(540 960) scale(${c.z}) translate(${-c.sx} ${-c.sy})`}>
          <rect x={-2400} y={-3000} width={5880} height={8000} fill="#7aa858" />
          <rect x={-2400} y={-3000} width={5880} height={riverTop + 3000 - 200} fill={mix("#86c0ec", "#ffd08a", warm * 0.5)} />
          <path d={`M -2400 ${riverTop - 120} L -1600 ${riverTop - 420} L -900 ${riverTop - 220} L -300 ${riverTop - 520} L 300 ${riverTop - 250} L 800 ${riverTop - 560} L 1400 ${riverTop - 300} L 2100 ${riverTop - 500} L 3480 ${riverTop - 160} V ${riverTop - 190} H -2400 Z`} fill="#8aa0b8" transform={`translate(0 0)`} />
          <rect x={-2400} y={riverTop - 200} width={5880} height={200} fill="#7aa858" />
          {Array.from({ length: 90 }, (_, i) => { const [sx, sy] = at(rndS(i) * 2600 - 760, rndS(i + 100) * 2600 - 900); return sx > at(RL - 20, 0)[0] && sx < at(RR + 20, 0)[0] ? null : <path key={i} d={`M ${sx} ${sy} l 4 -10 l 4 10 m 2 0 l 4 -8 l 3 8`} stroke="#5a8a40" strokeWidth={2.5} fill="none" />; })}
          {/* river */}
          <path d={poly([[RL - 16, -1600, 0], [RR + 16, -1600, 0], [RR + 16, 6000, 0], [RL - 16, 6000, 0]])} fill="#8a6a42" />
          <path d={poly([[RL, -1600, W], [RR, -1600, W], [RR, 6000, W], [RL, 6000, W]])} fill={waterCol} stroke={INK} strokeWidth={3} />
          {Array.from({ length: 26 }, (_, i) => { const q = ((t * (0.05 + flood * 0.12)) + i / 26) % 1; const z = -1500 + q * 4000; const x = RL + 40 + rndS(i) * (RR - RL - 80); return <path key={`fl${i}`} d={`M ${S(x, z, W)} l 26 4`} stroke={flood > 0.3 ? "#d8c098" : "#bfe4ff"} strokeWidth={3} />; })}
          {/* banks: trees, village (left), market (right) */}
          {Array.from({ length: 16 }, (_, i) => <Tree key={`ta${i}`} x={-1100 + i * 140 + rndS(i) * 50} z={-900 + rndS(i + 5) * 200} s={2.4 + rndS(i + 9) * 0.6} c={i % 3 ? "#2e5a34" : "#3a6a3a"} />).filter((_, i) => { const x = -1100 + i * 140; return x < RL - 120 || x > RR + 120; })}
          <Hut x={-150} z={460} s={1.2} t={t} smoke />
          <Hut x={-420} z={560} s={1.1} t={t + 1} />
          <Hut x={-250} z={880} s={1.2} t={t + 2} smoke />
          <Stall x={1150} z={480} c="#c8302a" />
          <Stall x={1380} z={600} c="#3a6ac8" />
          <Stall x={1180} z={860} c="#e8a030" />
          {[[-560, 300], [-620, 1000], [1560, 380], [1600, 1040], [-120, 1260], [1240, 1300]].map(([x, z], i) => <Tree key={`ts${i}`} x={x} z={z} s={2.6} c="#2e5a34" />)}
          {/* the bridge, back to front */}
          {boatBehind && boat}
          {debrisEl}
          {back}
          {mid}
          {front}
          {!boatBehind && boat}
          {/* cutaway: the world in front of the bridge is cut away to show the riverbed and the bedrock */}
          {cut > 0 && (() => {
            const xs: number[] = []; for (let x = -1400; x <= 2500; x += 40) xs.push(x);
            return (
              <g opacity={cut}>
                <rect x={-2400} y={at(0, ZC, -480)[1]} width={5880} height={4000} fill="#14100c" />
                <path d={poly([[-1400, ZC, 0], [RL, ZC, 0], [RL, ZC, -120], [RR, ZC, -120], [RR, ZC, 0], [2500, ZC, 0], [2500, ZC, -480], [-1400, ZC, -480]])} fill="#8a6a42" stroke={INK} strokeWidth={3} />
                <path d={poly([[-1400, ZC, -120], [2500, ZC, -120], [2500, ZC, -260], [-1400, ZC, -260]])} fill="#d8c08a" />
                <path d={poly([[-1400, ZC, -260], [2500, ZC, -260], [2500, ZC, -480], [-1400, ZC, -480]])} fill="#6a6e74" />
                {[-900, -300, 300, 700, 1100, 1700, 2200].map((x, i) => <path key={x} d={line([[x, ZC, -280 - (i % 3) * 30], [x + 40, ZC, -330], [x + 10, ZC, -400]])} stroke="#4a4e54" strokeWidth={3} fill="none" />)}
                {xs.filter((_, i) => i % 3 === 0).map((x, i) => <circle key={`sd${i}`} cx={at(x + 13, ZC, -150 - (i % 4) * 25)[0]} cy={at(x + 13, ZC, -150 - (i % 4) * 25)[1]} r={3} fill="#b89a6a" />)}
                <path d={poly([[RL, ZC, W0], [RR, ZC, W0], [RR, ZC, -120], [RL, ZC, -120]])} fill="#4a8ac8" opacity={0.85} />
                <path d={line([[-1400, ZC, -260], [2500, ZC, -260]])} stroke={INK} strokeWidth={3} />
                {PIERS.map((px) => {
                  const fd = -150 - found * 190;
                  return <g key={px}>
                    {found < 0.3 && <path d={poly([[px - 60, ZC, -120], [px + 60, ZC, -120], [px + 26, ZC, -170], [px - 26, ZC, -170]])} fill="#4a8ac8" opacity={0.7 * (1 - found / 0.3)} />}
                    <path d={poly([[px - 22, ZC, W0], [px + 22, ZC, W0], [px + 22, ZC, fd], [px - 22, ZC, fd]])} fill="#cfcbc0" stroke={INK} strokeWidth={3} />
                    {found > 0.9 && <path d={poly([[px - 34, ZC, fd], [px + 34, ZC, fd], [px + 34, ZC, fd + 30], [px - 34, ZC, fd + 30]])} fill="#b4b0a6" stroke={INK} strokeWidth={3} />}
                  </g>;
                })}
              </g>
            );
          })()}
          {/* the builder (and his shadow) */}
          <g>
            <Rig x={bx} z={bz} e={be}><Builder pose={pose} mood={mood} step={moving ? walk(0) : 0} look={t < 1.4 ? Math.sin(t * 3) : 0} blink={t % 3.1 < 0.12 ? 1 : 0} /></Rig>
          </g>
          {onDeck && null}
          {top}
        </g>
        {/* weather */}
        {wind > 0 && Array.from({ length: 14 }, (_, i) => { const p = (t * 1.4 + i / 14) % 1; const y = 300 + rndS(i) * 1100; return <path key={`w${i}`} d={`M ${-200 + p * 1500} ${y} q 60 -14 120 0 t 120 0`} stroke="#fff" strokeWidth={4} fill="none" opacity={wind * 0.7 * Math.sin(p * Math.PI)} />; })}
        {summer > 0 && <g opacity={summer}><rect width={1080} height={1920} fill="#ffb040" opacity={0.16} /><circle cx={900} cy={360} r={70} fill="#ffd84a" stroke="#ff9a2a" strokeWidth={8} />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${900 + Math.cos(i * 0.52 + t) * 90} ${360 + Math.sin(i * 0.52 + t) * 90} L ${900 + Math.cos(i * 0.52 + t) * 120} ${360 + Math.sin(i * 0.52 + t) * 120}`} stroke="#ff9a2a" strokeWidth={8} strokeLinecap="round" />)}</g>}
        {winter > 0 && <g opacity={winter}><rect width={1080} height={1920} fill="#a8d0ff" opacity={0.2} />{Array.from({ length: 60 }, (_, i) => { const p = (t * 0.25 + rndS(i)) % 1; return <circle key={i} cx={(rndS(i + 7) * 1180 + Math.sin(t * 2 + i) * 20) % 1080} cy={p * 1920} r={4 + rndS(i + 3) * 4} fill="#fff" />; })}</g>}
        {warm > 0 && <rect width={1080} height={1920} fill="#ffb040" opacity={warm * 0.12} />}

        {/* labels pinned to world points */}
        {(() => { const [sx, sy] = sc(560, BZ, 40); return <Tag sx={sx} sy={sy} lx={540} ly={Math.max(330, sy - 300)} text="TREE TRUNK" a={v(1, 5) * off(2)} />; })()}
        {(() => { const [sx, sy] = sc(800, BZ, 40); return <Mark x={sx} y={sy - 170} ok a={fade(t, LE(1, 12), LE(1, 12) + 0.3) * off(2)} r={50} />; })()}
        {(() => { const [sx, sy] = sc(540, 900, W); return <Tag sx={sx} sy={sy} lx={540} ly={Math.max(330, sy - 320)} text="FLOOD" accent={C.red} a={v(2, 3) * off(3)} />; })()}
        {(() => { const [sx, sy] = sc(540, ZF, 160); return <Tag sx={sx} sy={sy} lx={540} ly={Math.max(330, sy - 330)} text="STONE ARCH" a={v(3, 8) * (1 - v(3, 10)) } />; })()}
        {(() => { const [sx, sy] = sc(540, ZF, 210); return <Tag sx={sx} sy={sy} lx={760} ly={Math.max(330, sy - 300)} text="KEYSTONE" a={v(3, 19) * (1 - v(3, 23))} />; })()}
        {(() => { const [sx, sy] = sc(700, BZ, 240); return <Mark x={sx} y={sy - 200} ok a={fade(t, L(4, 1), L(4, 1) + 0.3) * (1 - fade(t, L(4, 3), L(4, 3) + 0.2))} r={50} />; })()}
        {(() => { const [sx, sy] = sc(540, ZF + 70, W + MAST); return <Mark x={sx + 120} y={sy - 30} ok={false} a={v(4, 4) * off(5)} r={50} />; })()}
        {(() => { const [sx, sy] = sc(725, ZF, 120); return <Tag sx={sx} sy={sy} lx={760} ly={Math.max(330, sy - 300)} text="PIERS" a={v(5, 9) * off(6)} />; })()}
        {(() => { const [sx, sy] = sc(540, BZ, DH); return <Mark x={sx} y={sy - 200} ok a={fade(t, L(6, 4), L(6, 4) + 0.3) * (1 - fade(t, L(6, 8), L(6, 9)))} r={50} />; })()}
        {(() => { const [sx, sy] = sc(540, ZF, W0); return <Tag sx={sx} sy={sy} lx={760} ly={Math.max(330, sy - 280)} text="SCOUR" accent={C.red} a={v(6, 5) * off(7)} />; })()}
        {(() => { const [sx, sy] = sc(725, ZC, -320); return <Tag sx={sx} sy={sy} lx={760} ly={Math.min(1350, sy + 160)} text="BEDROCK" a={v(7, 11) * off(8)} />; })()}
        {(() => { const [sx, sy] = sc(355, ZC, -200); return <Mark x={sx - 140} y={sy} ok a={fade(t, LE(7, 11), LE(7, 11) + 0.3) * off(8)} r={50} />; })()}
        {(() => { const [sx, sy] = sc(TX[1], ZF, TH * 0.8); return <Tag sx={sx} sy={sy} lx={820} ly={Math.max(330, sy - 160)} text="TOWERS" a={v(9, 6) * off(10)} />; })()}
        {(() => { const [sx, sy] = sc(300, ZF, 470); return <Tag sx={sx} sy={sy} lx={330} ly={Math.max(330, sy - 220)} text="STEEL CABLES" a={v(9, 10) * off(10)} />; })()}
        {(() => { const [sx, sy] = sc(540, ZF, DH - 40); return <Tag sx={sx} sy={sy} lx={540} ly={Math.min(1320, sy + 280)} text="SUSPENSION BRIDGE" a={v(10, 7) * off(11)} />; })()}
        {(() => { const [sx, sy] = sc(AX[0], ZF + 20, 110); return <Tag sx={sx} sy={sy} lx={420} ly={Math.max(330, sy - 300)} text="ANCHORAGE" a={v(11, 12) * off(12)} />; })()}
        {(() => { const [sx, sy] = sc(440, BZ, DH + 60); return <Mark x={sx} y={sy - 160} ok a={fade(t, L(12, 2), L(12, 3)) * (1 - fade(t, L(12, 5), L(12, 6)))} r={50} />; })()}
        {(() => { const [sx, sy] = sc(540, ZF, DH - 70); return <Tag sx={sx} sy={sy} lx={540} ly={Math.min(1320, sy + 300)} text="STEEL TRUSS" a={v(13, 8) * off(14)} />; })()}
        {(() => { const [sx, sy] = sc(540, BZ, DH + 60); return <Mark x={sx} y={sy - 220} ok a={fade(t, LE(13, 13), LE(13, 13) + 0.3) * off(14)} r={50} />; })()}
        {(() => { const [sx, sy] = sc(540, BZ, DH + 40); return <Mark x={sx + 160} y={sy - 200} ok={false} a={Math.max(v(14, 8), v(14, 13)) * off(15)} r={50} />; })()}
        {(() => { const [sx, sy] = sc(540, ZF, DH); return <Tag sx={sx} sy={sy} lx={540} ly={Math.max(330, sy - 330)} text="EXPANSION JOINT" a={v(15, 9) * off(16)} />; })()}
        {(() => { const [sx, sy] = sc(540, BZ, DH); return <Mark x={sx + 200} y={sy + 160} ok a={fade(t, LE(15, 11), LE(15, 11) + 0.3) * off(16)} r={50} />; })()}
        {(() => { const [sx, sy] = sc(700, ZF, DH - 10); return <Tag sx={sx} sy={sy} lx={760} ly={Math.max(330, sy - 300)} text="RUST" accent={C.red} a={v(16, 5) * (1 - v(16, 8))} />; })()}
        <Burst x={sc(980, BZ, 20)[0]} y={sc(980, BZ, 20)[1] - 120} t={t} t0={FALL1} text="THUD!" />
        <Burst x={sc(540, ZF + 70, W + MAST)[0]} y={sc(540, ZF + 70, W + MAST)[1] - 80} t={t} t0={HIT} text="CRACK!" />
        <Danger a={Math.max(v(2, 3, 0.5) * off(3), v(4, 3, 0.3) * off(5), v(6, 11, 0.5) * (1 - fade(t, L(7, 2), L(7, 4))), risk, v(12, 8, 0.5) * (1 - fade(t, L(13, 9), L(13, 12))), v(14, 6, 0.4) * off(15), v(16, 4, 0.4) * (1 - v(16, 8))) * 0.3} t={t} />
        <rect width={1080} height={1920} fill="#000" opacity={fade(t, BRIDGE_END - 0.6, BRIDGE_END)} />
      </svg>
      <Captions t={t} chunks={CHUNKS} />
    </AbsoluteFill>
  );
};
