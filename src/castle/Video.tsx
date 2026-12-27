import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Builder, Flame, Raider, Weapon } from "../characters/CastleCast";
import { Extra, GATE_X, SiteTop, X0, X1, Z0, Z1, at, perimeter } from "../characters/CastleTop";
import { Burst, C, Captions, Danger, FPS, INK, Mark, Tag, fade, k, makeChunks } from "../explainer/kit";
import { AUDIO_LEN, LINES, WORDS } from "./words";

// «From a few logs to a castle» (EN). Brief: docs/briefs/castle-brief.md. One place, no hard cuts: a single camera
// that lives with the builder and cranes up only to reveal what he built or what is coming. Problem → solution → proof.
// Real proportions (37 units = 1 m); everything is a pure function of t, keyed to the narration's word times.

const L = (n: number, i = 0) => WORDS[Math.min(LINES[n] + i, WORDS.length - 1)][0];
const LE = (n: number, i: number) => WORDS[Math.min(LINES[n] + i, WORDS.length - 1)][1];
export const CASTLE_END = AUDIO_LEN + 1.6;
export const CASTLE_FRAMES = Math.round(CASTLE_END * FPS);
const CHUNKS = makeChunks(WORDS);
const T = 56, WH = 222; // wall thickness and height
const STAKES = perimeter(22);
const NS = STAKES.length;
const RIG = 120; // people drawn 1.5× life size so the audience can read faces (stylised hero scale)
const lin = (x: number) => x;
const cl = (v: number) => Math.min(1, Math.max(0, v));
const between = (t: number, a: number, b: number) => t >= a && t < b;

// ── camera: directed with three shot sizes only (no zoom pumping). One shot per line, changed on the line's first
// word with a 1.1 s ease; inside a shot the camera only drifts (a slow 5 % push-in, or a crane/track), so the eye rests.
const WIDE = 1.3, MED = 2.1, CLOSE = 3.0;
type Shot = [number, number, number, number, number]; // [start, size, world x, world z, world height]
const SHOTS: Shot[] = [
  [0, CLOSE, 540, 520, 50], [L(0, 4), WIDE, 540, 600, 20],          // hook: on him, then pull back once to the village
  [L(1) - 0.2, MED, X0 + 120, Z0 + 140, 40], [L(1, 10), WIDE, 540, 470, 0], // fence: with him at the stakes → the ring
  [L(2) - 0.2, WIDE, 540, 640, 0],                                   // torches: the fence burns all around
  [L(3) - 0.2, MED, 450, 660, 50],                                   // stone wall
  [L(4) - 0.2, MED, 420, 930, 110],                                  // ladders
  [L(5) - 0.2, WIDE, 540, 780, 0],                                   // moat
  [L(6) - 0.2, MED, 400, 1010, 70],                                  // ladder too short
  [L(7) - 0.2, CLOSE, 540, 910, 40],                                 // he can't get out
  [L(8) - 0.2, MED, 540, 990, 50],                                   // drawbridge
  [L(9) - 0.2, MED, 540, 1010, 50],                                  // ram
  [L(10) - 0.2, CLOSE, 540, 950, 60],                                // portcullis
  [L(11) - 0.2, MED, 520, 990, 170],                                 // archers exposed
  [L(12) - 0.2, MED, 450, 950, 190],                                 // battlements
  [L(13) - 0.2, WIDE, 540, 940, 20],                                 // catapults
  [L(14, 8), MED, 330, 930, 90],                                     // round towers: wide while they rise, then the curve
  [L(15) - 0.2, WIDE * 0.92, 540, 640, 0],                           // siege
  [L(16) - 0.2, MED, 530, 470, 30],                                  // well + grain
  [L(17) - 0.2, MED, 540, 200, 120], [L(17, 6), MED, 540, 70, 520],  // watchtower: crane up, same size
  [L(18) - 0.2, CLOSE, 540, 700, 40], [L(18, 6), WIDE * 0.92, 540, 620, 0], // a few logs → a castle
  [CASTLE_END, WIDE * 0.92, 540, 620, 0],
];
const TR = 1.1;
type Key = [number, number, number, number, number];
const CAM: Key[] = [];
SHOTS.forEach((sh, i) => {
  const next = SHOTS[i + 1];
  const [st, z, x, w, h] = sh;
  if (i === 0) CAM.push([0, z, x, w, h]);
  else CAM.push([st + Math.min(TR, next ? (next[0] - st) * 0.6 : TR), z, x, w, h]);
  if (next) CAM.push([next[0], z * 1.05, x, w, h]);
});
const camAt = (t: number) => {
  let i = 0;
  while (i < CAM.length - 2 && t > CAM[i + 1][0]) i++;
  const [t0, z0, x0, w0, h0] = CAM[i], [t1, z1, x1, w1, h1] = CAM[i + 1];
  const z = Math.exp(k(t, t0, t1, Math.log(z0), Math.log(z1)));
  const [sx, sy] = at(k(t, t0, t1, x0, x1), k(t, t0, t1, w0, w1), k(t, t0, t1, h0, h1));
  return { z, sx, sy };
};
const toScreen = (t: number, x: number, z: number, h = 0) => { const c = camAt(t); const [px, py] = at(x, z, h); return [540 + (px - c.sx) * c.z, 960 + (py - c.sy) * c.z] as [number, number]; };

// a rig standing on the ground (or at height e) at world (x, z)
const rig = (x: number, z: number, el: React.ReactElement, e = 0, h = RIG, zz?: number, key?: string): Extra => {
  const [sx, sy] = at(x, z, e);
  return {
    z: zz ?? z,
    el: (
      <g key={key ?? `${x}_${z}_${e}`} transform={`translate(${sx} ${sy}) scale(1 0.86) translate(${-h / 4} ${-h * 0.9575})`}>
        <ellipse cx={h / 4} cy={h * 0.9575} rx={h * 0.17} ry={h * 0.06} fill="#000" opacity={0.25} />
        {React.cloneElement(el, { height: h } as never)}
      </g>
    ),
  };
};
const path = (t: number, keys: [number, number, number][]) => {
  const ts: number[] = []; keys.forEach((q, i) => ts.push(i ? Math.max(q[0], ts[i - 1] + 0.01) : q[0]));
  const o = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
  return [interpolate(t, ts, keys.map((q) => q[1]), o), interpolate(t, ts, keys.map((q) => q[2]), o)];
};
const Ladder: React.FC<{ a: [number, number]; b: [number, number] }> = ({ a, b }) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy), nx = (-dy / len) * 9, ny = (dx / len) * 9;
  return (
    <g>
      <path d={`M ${a[0] + nx} ${a[1] + ny} L ${b[0] + nx} ${b[1] + ny} M ${a[0] - nx} ${a[1] - ny} L ${b[0] - nx} ${b[1] - ny}`} stroke="#6a4424" strokeWidth={4} strokeLinecap="round" />
      {Array.from({ length: Math.floor(len / 14) }, (_, i) => { const q = (i + 0.5) / Math.floor(len / 14); const x = a[0] + dx * q, y = a[1] + dy * q; return <path key={i} d={`M ${x + nx} ${y + ny} L ${x - nx} ${y - ny}`} stroke="#6a4424" strokeWidth={3} />; })}
    </g>
  );
};
const Arrow: React.FC<{ p: number; a: [number, number, number]; b: [number, number, number]; arc?: number }> = ({ p, a, b, arc = 60 }) => {
  if (p <= 0 || p > 1) return null;
  const [ax, ay] = at(a[0], a[1], a[2]), [bx, by] = at(b[0], b[1], b[2]);
  const pt = (q: number) => [ax + (bx - ax) * q, ay + (by - ay) * q - Math.sin(q * Math.PI) * arc];
  const [x, y] = pt(p), [x0, y0] = pt(Math.max(0, p - 0.05));
  const ang = Math.atan2(y - y0, x - x0), c = Math.cos(ang), s = Math.sin(ang);
  return <g><path d={`M ${x - c * 22} ${y - s * 22} L ${x} ${y}`} stroke="#3a2a1a" strokeWidth={3} /><path d={`M ${x} ${y} l ${-c * 7 - s * 4} ${-s * 7 + c * 4} l ${s * 8} ${-c * 8} Z`} fill="#5a6068" /><path d={`M ${x - c * 22} ${y - s * 22} l ${-c * 5 - s * 4} ${-s * 5 + c * 4} M ${x - c * 22} ${y - s * 22} l ${-c * 5 + s * 4} ${-s * 5 - c * 4}`} stroke="#e8e0d0" strokeWidth={3} /></g>;
};
const Boulder: React.FC<{ x: number; y: number; r?: number; rot?: number }> = ({ x, y, r = 16, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}><path d={`M ${-r} 0 Q ${-r} ${-r} 0 ${-r} Q ${r * 1.1} ${-r * 0.9} ${r} 0 Q ${r * 0.9} ${r} 0 ${r} Q ${-r * 1.1} ${r * 0.9} ${-r} 0 Z`} fill="#8a8478" stroke={INK} strokeWidth={3} /><path d={`M ${-r * 0.4} ${-r * 0.3} l ${r * 0.3} ${r * 0.2}`} stroke="#5a554c" strokeWidth={2} /></g>
);
const Catapult: React.FC<{ x: number; z: number; arm: number; flip?: boolean }> = ({ x, z, arm, flip }) => {
  const [sx, sy] = at(x, z);
  const a = -35 + arm * 110; // arm angle: cocked (-35°) → thrown (75°)
  return (
    <g transform={`translate(${sx} ${sy}) scale(${flip ? -1 : 1} 1)`}>
      <ellipse cx={0} cy={6} rx={90} ry={22} fill="#000" opacity={0.2} />
      <rect x={-80} y={-20} width={160} height={20} fill="#7a4a26" stroke={INK} strokeWidth={3} />
      {[-62, 62].map((wx) => <g key={wx}><circle cx={wx} cy={2} r={16} fill="#5a3a1e" stroke={INK} strokeWidth={3} /><circle cx={wx} cy={2} r={4} fill={INK} /></g>)}
      <path d="M -20 -20 L 0 -80 L 20 -20" fill="none" stroke="#6a4424" strokeWidth={9} strokeLinejoin="round" />
      <g transform={`translate(0 -76) rotate(${a})`}><rect x={-100} y={-5} width={120} height={10} fill="#8a5a32" stroke={INK} strokeWidth={3} /><path d="M -104 -16 Q -114 0 -104 12" stroke="#4a3220" strokeWidth={5} fill="none" /><rect x={12} y={-16} width={26} height={32} fill="#5a554c" stroke={INK} strokeWidth={3} /></g>
    </g>
  );
};
const Tent: React.FC<{ x: number; z: number; t: number }> = ({ x, z, t }) => {
  const [sx, sy] = at(x, z);
  return (
    <g transform={`translate(${sx} ${sy})`}>
      <path d="M -46 0 L 0 -66 L 46 0 Z" fill="#c8b48a" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <path d="M -8 0 L 0 -40 L 8 0 Z" fill="#4a3220" />
      <path d="M 0 -66 V -92" stroke="#4a3220" strokeWidth={3} /><path d={`M 0 -92 L ${22 + 3 * Math.sin(t * 5 + x)} -86 L 0 -80 Z`} fill={C.red} />
    </g>
  );
};

const RAID1: { w: Weapon; x: number; z0: number; z1: number }[] = [
  { w: "torch", x: 380, z0: 1500, z1: 930 }, { w: "spear", x: 470, z0: 1560, z1: 980 }, { w: "torch", x: 620, z0: 1520, z1: 940 }, { w: "sword", x: 720, z0: 1580, z1: 990 }, { w: "bow", x: 560, z0: 1620, z1: 1030 },
];
const RAID3: { w: Weapon; x: number; z0: number; z1: number }[] = [
  { w: "torch", x: 360, z0: 1400, z1: 1000 }, { w: "spear", x: 450, z0: 1450, z1: 1050 }, { w: "torch", x: 280, z0: 1460, z1: 1060 },
];
// defenders stand on the front wall in the gaps the battlements will leave
const DEF_X = [318, 392, 688, 762];
const SIEGE: [number, number, Weapon][] = [
  [80, 1200, "spear"], [230, 1230, "sword"], [380, 1220, "bow"], [700, 1230, "spear"], [850, 1220, "sword"], [990, 1190, "bow"],
  [-90, 900, "spear"], [-110, 600, "sword"], [-90, 300, "bow"], [1170, 880, "sword"], [1190, 580, "spear"], [1170, 280, "bow"],
  [200, -170, "spear"], [420, -190, "sword"], [660, -180, "bow"], [880, -170, "spear"],
];
const TENTS: [number, number][] = [[-160, 1060], [1240, 1040], [-180, 420], [1250, 420], [300, -260], [800, -260]];

export const CastleVideo: React.FC<{ guides?: boolean }> = () => {
  const t = useCurrentFrame() / FPS;
  const c = camAt(t);
  const walk = (ph: number) => Math.sin(t * 8 + ph);
  const ex: Extra[] = [];
  const fl: React.ReactNode[] = []; // drawn above the night tint (flames, glows)

  // ── stage
  const night = Math.max(1 - fade(t, L(1) - 0.3, L(1) + 0.4), fade(t, L(2) - 0.3, L(2) + 0.3) * (1 - fade(t, L(3) - 0.3, L(3) + 0.4)), 0.5 * fade(t, L(15) + 0.4, L(15, 5)) * (1 - fade(t, L(16) + 0.2, L(16) + 1)));
  const pal = t < L(1, 2) ? 0 : t < L(1, 6) ? k(t, L(1, 2), L(1, 6), 0, 4 / NS, lin) : k(t, L(1, 6), L(1, 11), 4 / NS, 1);
  const IGN = L(2, 9), IGN_I = Math.round(NS * 0.62);
  const ringDist = (i: number) => Math.min(Math.abs(i - IGN_I), NS - Math.abs(i - IGN_I));
  const fireOn = (i: number) => fade(t, IGN + ringDist(i) * 0.035, IGN + ringDist(i) * 0.035 + 0.25) * (1 - fade(t, L(3) - 0.3, L(3) + 0.6));
  const burnt = fade(t, IGN + 0.8, IGN + 2.2);
  const palOut = fade(t, L(3), L(3) + 0.8);
  const wall = t > L(3) ? k(t, L(3, 3), L(3, 10), 0, 1, lin) : 0;
  const PROOF3 = L(3, 11);
  const dig = k(t, L(5, 2), L(5, 8), 0, 1, lin);
  const moat = fade(t, L(5, 9), LE(5, 13));
  const bridge = k(t, L(8, 2), L(8, 5), 0, 1);
  const bridgeUp = Math.max(fade(t, L(8, 7), L(8, 10)) * (1 - fade(t, L(9) - 0.1, L(9) + 0.5)), fade(t, L(11) - 0.2, L(11) + 0.6));
  const HITS = [L(9, 7), LE(9, 9) - 0.05, L(10) + 0.35];
  const doorCrack = cl(HITS.filter((h) => t > h).length / 3 + 0.0001) * (t > HITS[0] ? 1 : 0);
  const doorGone = fade(t, L(10, 4), L(10, 6)); // broken door swings away before the grille drops
  const portc = fade(t, L(10, 8), L(10, 10));
  const CLANG = L(10, 13) + 0.25;
  const crenel = fade(t, L(12, 2), L(12, 7));
  const FIRE1 = L(13, 1), FIRE2 = L(13, 3), CRACK = L(13, 11);
  const cracks = Math.max(0.35 * fade(t, FIRE1 + 1, FIRE1 + 1.1) + 0.35 * fade(t, FIRE2 + 1, FIRE2 + 1.1), fade(t, CRACK, LE(13, 13))) * (1 - fade(t, L(14, 4), L(14, 6)));
  const towers = fade(t, L(14, 1), LE(14, 6));
  const GLANCE = L(14, 10);
  const well = fade(t, L(16, 2), LE(16, 4)), store = fade(t, L(16, 8), LE(16, 10));
  const watch = k(t, L(17, 4), LE(17, 6) + 0.4, 0, 1);
  const stage = { palisade: pal, burnt, palOut, wall, dig, moat, bridge, bridgeUp, door: t > L(8) ? 1 - doorGone : 0, doorCrack, portcullis: portc, crenel, cracks, towers, well, store, watch };

  // ── the builder
  let bx = 540, bz = 470, pose: "stand" | "log" | "stone" | "point" | "hammer" = "stand", mood: "neutral" | "smile" | "stern" | "scared" = "neutral", moving = false;
  if (t < L(1)) { mood = "scared"; }
  else if (t < L(2)) {
    [bx, bz] = path(t, [[L(1), 540, 470], [L(1) + 0.6, X0 + 40, Z0 + 46], [L(1, 6), X0 + 106, Z0 + 46], [L(1, 8), X0 + 110, Z0 + 46], [L(1, 11), 330, 480]]);
    moving = between(t, L(1), L(1) + 0.6) || between(t, L(1, 8), L(1, 11)); pose = between(t, L(1) + 0.6, L(1, 6)) ? "hammer" : "log";
  } else if (t < L(3)) { bx = 540; bz = 560; pose = "point"; mood = "scared"; }
  else if (t < L(4)) { [bx, bz] = path(t, [[L(3), 540, 600], [L(3) + 0.6, 430, 640]]); moving = t < L(3) + 0.6; pose = t < L(3, 10) ? "stone" : "stand"; mood = t > PROOF3 + 0.9 ? "smile" : "neutral"; }
  else if (t < L(5)) { bx = 430; bz = 800; pose = "point"; mood = "scared"; }
  else if (t < L(7)) {
    [bx, bz] = path(t, [[L(5), 430, 800], [L(5) + 0.5, 520, 880], [L(5) + 0.9, 330, 1020], [L(5, 8), 330, 1020], [L(5, 9) + 0.4, 540, 880]]);
    moving = between(t, L(5), L(5) + 0.9) || between(t, L(5, 8), L(5, 9) + 0.4); pose = between(t, L(5) + 0.9, L(5, 8)) ? "hammer" : "stand"; mood = t > L(6, 5) ? "smile" : "neutral";
  } else if (t < L(9)) {
    [bx, bz] = t < L(8) ? [540, 885] : path(t, [[L(8, 4), 540, 885], [L(8, 5) + 0.3, 540, 1120], [L(8, 6), 540, 1120], [L(8, 7) - 0.05, 540, 870]]);
    moving = between(t, L(8, 4), L(8, 5) + 0.3) || between(t, L(8, 6), L(8, 7)); mood = t < L(8) ? "scared" : t > L(8, 10) ? "smile" : "neutral"; pose = t < L(8) ? "point" : "stand";
  } else if (t < L(11)) { bx = 540; bz = 780; pose = t > CLANG ? "stand" : "point"; mood = t > CLANG + 0.3 ? "smile" : "scared"; }
  else if (t < L(13)) { bx = 540; bz = 700; pose = "point"; mood = t > L(12, 9) ? "stern" : "scared"; }
  else if (t < L(15)) { bx = 540; bz = 600; pose = t < L(14) ? "point" : "stone"; mood = t < L(14) ? "scared" : t > GLANCE + 0.4 ? "smile" : "neutral"; }
  else if (t < L(16)) { bx = 540; bz = 560; pose = "stand"; mood = "scared"; }
  else if (t < L(17)) { [bx, bz] = path(t, [[L(16), 540, 560], [L(16) + 0.7, 430, 560]]); moving = t < L(16) + 0.7; pose = between(t, L(16, 8), L(16, 11)) ? "log" : "stand"; mood = t > LE(16, 10) ? "smile" : "neutral"; }
  else if (t < L(18)) { bx = 600; bz = 260; pose = "point"; mood = "stern"; }
  else { bx = 540; bz = 700; pose = t < L(18, 6) ? "log" : "stand"; mood = "smile"; }
  ex.push(rig(bx, bz, <Builder pose={pose} mood={mood} step={moving ? walk(0) : 0} look={t < 1.6 ? Math.sin(t * 3) : 0} blink={t % 3.2 < 0.12 ? 1 : 0} />, 0, RIG, bz, "builder"));

  // ── S1 night raid
  if (t < L(1) + 0.4) RAID1.forEach((r, i) => {
    const z = k(t, 0.3 + i * 0.1, L(1) - 0.3, r.z0, r.z1);
    ex.push(rig(r.x, z, <Raider weapon={r.w} step={walk(i)} t={t} seed={i} mood={i % 2 ? "shout" : "stern"} />, 0, RIG, z, `r1${i}`));
    if (r.w === "torch") { const [gx, gy] = at(r.x + 14, z, 80); fl.push(<circle key={`g${i}`} cx={gx} cy={gy} r={60} fill="#ffb84a" opacity={0.2 * night * (1 - fade(t, L(1) - 0.2, L(1) + 0.3))} />); }
  });
  // ── S3 torches
  if (between(t, L(2) - 0.3, L(3) + 0.3)) RAID3.forEach((r, i) => {
    const z = k(t, L(2) + i * 0.12, L(2, 6), r.z0, r.z1);
    ex.push(rig(r.x, z, <Raider weapon={i === 0 && t > IGN - 0.6 ? "sword" : r.w} step={t < L(2, 6) ? walk(i) : 0} t={t} seed={i + 4} mood="shout" />, 0, RIG, z, `r3${i}`));
  });
  const fly = (p: number, x0: number, z0: number, x1: number, z1: number, h1: number, key: string) => {
    if (p <= 0 || p >= 1) return;
    const [ax, ay] = at(x0, z0, 70), [bx2, by] = at(x1, z1, h1);
    const x = ax + (bx2 - ax) * p, y = ay + (by - ay) * p - Math.sin(p * Math.PI) * 90;
    fl.push(<g key={key} transform={`translate(${x} ${y}) rotate(${p * 600}) scale(0.35)`}><path d="M 0 30 L 0 -20" stroke="#6a4424" strokeWidth={12} strokeLinecap="round" /><Flame x={0} y={-20} s={0.8} t={t} /></g>);
  };
  const [ix, iz] = STAKES[IGN_I];
  fly(k(t, IGN - 0.6, IGN, 0, 1, lin), 360, 1000, ix, iz, 90, "tA");
  if (between(t, IGN, L(3) + 0.7)) STAKES.forEach(([x, z], i) => { const a = fireOn(i); if (a > 0 && i % 2 === 0) { const [fx, fy] = at(x, z, 100); fl.push(<Flame key={`f${i}`} x={fx} y={fy} s={0.42 * a} t={t} seed={i} />); } });
  if (between(t, IGN, L(3) + 1.2)) for (let i = 0; i < 10; i++) {
    const [x, z] = STAKES[(IGN_I + i * 14) % NS], p = ((t - IGN) * 0.45 + i / 10) % 1, [sx, sy] = at(x, z, 120);
    fl.push(<circle key={`sm${i}`} cx={sx + Math.sin(p * 4 + i) * 12} cy={sy - p * 260} r={10 + p * 30} fill="#3a3430" opacity={(1 - p) * 0.35 * fade(t, IGN + 0.3, IGN + 1) * (1 - fade(t, L(3), L(3) + 1))} />);
  }
  // ── S4 proof: torch on the stone wall dies
  if (between(t, PROOF3 - 1.2, L(4) + 0.4)) ex.push(rig(300, 1090, <Raider weapon={t < PROOF3 ? "torch" : "sword"} t={t} seed={7} mood="shout" />, 0, RIG, 1090, "rp"));
  fly(k(t, PROOF3, PROOF3 + 0.5, 0, 1, lin), 300, 1090, 330, Z1 + 56, 110, "tB");
  if (between(t, PROOF3 + 0.5, L(4) + 0.3)) { const fiz = fade(t, PROOF3 + 0.5, PROOF3 + 1.1), [qx, qy] = at(330, Z1 + 70);
    fl.push(<g key="fz"><path d={`M ${qx - 14} ${qy} L ${qx + 14} ${qy - 4}`} stroke="#3a2a1a" strokeWidth={5} strokeLinecap="round" />{fiz < 1 && <Flame x={qx + 10} y={qy - 4} s={0.3 * (1 - fiz)} t={t} />}{[0, 1, 2].map((i) => <circle key={i} cx={qx + 6 + i * 4} cy={qy - 14 - fiz * 60 - i * 14} r={6 + fiz * 10} fill="#9a968e" opacity={0.5 * (1 - fiz) + 0.15} />)}</g>); }

  // ── S5 ladders over the wall
  if (between(t, L(4) - 0.4, L(5) + 0.5)) {
    const o = fade(t, L(4) - 0.4, L(4)) * (1 - fade(t, L(5), L(5) + 0.5));
    [[300, 0], [470, 1], [700, 2]].forEach(([x, i]) => {
      const up = fade(t, L(4, 1) + i * 0.15, L(4, 2) + i * 0.15);
      const base: [number, number] = at(x, Z1 + T + 70), top: [number, number] = at(x, Z1 + T + 4, WH + 20);
      const tip: [number, number] = [base[0] + (top[0] - base[0]) * up, base[1] + (top[1] - base[1]) * up + (1 - up) * 0];
      ex.push({ z: Z1 + T + 60, el: <g key={`ld${i}`} opacity={o}><Ladder a={base} b={up > 0 ? tip : [base[0] - 120, base[1]]} /></g> });
      const climb = i === 1 ? k(t, L(4, 2), LE(4, 6), 0, 1, lin) : i === 0 ? k(t, L(4, 4), LE(4, 6) + 0.5, 0, 0.55, lin) : 0;
      const zc = Z1 + T + 66 - climb * 60, e = climb * (WH - 10);
      ex.push({ z: zc + 1, el: <g key={`cl${i}`} opacity={o}>{rig(x, zc, <Raider weapon={i === 2 ? "spear" : "sword"} step={climb > 0 && climb < 1 ? walk(i) * 0.6 : 0} t={t} seed={i + 10} mood="shout" />, e, RIG, zc, `rc${i}`).el}</g> });
    });
  }
  // ── S6 ladder too short, falls into the moat
  if (between(t, L(6) - 0.3, L(7) + 0.3)) {
    const o = fade(t, L(6) - 0.3, L(6) + 0.1) * (1 - fade(t, L(7), L(7) + 0.3));
    const fall = fade(t, L(6, 5), L(6, 5) + 0.45);
    const base = at(380, 1140), tipUp = at(380, 1000, 150), tipDown = at(380, 960, 0);
    const tip: [number, number] = [tipUp[0] + (tipDown[0] - tipUp[0]) * fall, tipUp[1] + (tipDown[1] - tipUp[1]) * fall];
    const lift = fade(t, L(6) - 0.2, L(6, 2));
    ex.push({ z: 1135, el: <g key="ls" opacity={o}><Ladder a={base} b={[base[0] + (tip[0] - base[0]) * lift, base[1] + (tip[1] - base[1]) * lift]} /></g> });
    ex.push({ ...rig(420, 1170, <Raider weapon="sword" t={t} seed={12} mood={fall > 0.5 ? "stern" : "shout"} />, 0, RIG, 1170, "rl"), el: <g key="rlo" opacity={o}>{rig(420, 1170, <Raider weapon="sword" t={t} seed={12} mood={fall > 0.5 ? "stern" : "shout"} />).el}</g> });
    if (fall > 0.8) { const sp = fade(t, L(6, 5) + 0.4, L(6, 5) + 1.1); const [wx, wy] = at(380, 970); fl.push(<g key="spl" opacity={1 - sp}>{[-1, 0, 1].map((d) => <path key={d} d={`M ${wx + d * 10} ${wy} q ${d * 14} ${-30 - sp * 20} ${d * 26} ${-8}`} stroke="#bfe4ff" strokeWidth={4} fill="none" />)}<ellipse cx={wx} cy={wy} rx={20 + sp * 40} ry={6 + sp * 10} fill="none" stroke="#bfe4ff" strokeWidth={3} /></g>); }
  }
  // ── S9–10 battering ram
  if (between(t, L(9) - 0.2, L(11) + 0.3)) {
    const o = fade(t, L(9) - 0.2, L(9) + 0.2) * (1 - fade(t, L(11) - 0.2, L(11) + 0.3));
    const hitPulse = HITS.concat([CLANG]).reduce((m, h) => Math.max(m, t > h - 0.25 && t < h ? (t - h + 0.25) / 0.25 : t >= h && t < h + 0.3 ? 1 - (t - h) / 0.3 : 0), 0);
    const zr = k(t, L(9) + 0.2, L(9, 6), 1300, 1000, lin) - hitPulse * 40 + 40;
    [[-1, 0], [1, 1], [-1, 2], [1, 3]].forEach(([side, i]) => { const z = zr + Math.floor(i / 2) * 70; ex.push({ z, el: <g key={`rm${i}`} opacity={o}>{rig(GATE_X + side * 34, z, <Raider weapon="ram" step={t < L(9, 6) ? walk(i) : 0} t={t} seed={i + 20} mood="shout" />, 0, RIG, z).el}</g> }); });
    const [r1x, r1y] = at(GATE_X, zr - 30, 30), [r2x, r2y] = at(GATE_X, zr + 140, 30);
    ex.push({ z: zr + 35, el: <g key="ramlog" opacity={o}><path d={`M ${r1x} ${r1y} L ${r2x} ${r2y}`} stroke="#6a4424" strokeWidth={22} strokeLinecap="round" /><path d={`M ${r1x} ${r1y} L ${r2x} ${r2y}`} stroke="#8a5a32" strokeWidth={14} strokeLinecap="round" /><circle cx={r1x} cy={r1y} r={12} fill="#5a6068" stroke={INK} strokeWidth={3} /></g> });
  }
  // ── S11–12 archers: the defenders on the wall, the enemy's bowmen beyond the moat
  if (between(t, L(11) - 0.3, L(13) + 0.4)) {
    const o = fade(t, L(11) - 0.3, L(11) + 0.2) * (1 - fade(t, L(13), L(13) + 0.4));
    DEF_X.forEach((x, i) => {
      const duck = t < L(12, 2) && t > L(11, 7) ? 0.5 + 0.5 * Math.sin(t * 9 + i) : 0;
      ex.push({ z: Z1 + 2, el: <g key={`df${i}`} opacity={o}>{rig(x, Z1 + 28, <Builder pose={t > L(12, 9) ? "point" : duck > 0.5 ? "stand" : "point"} mood={t > L(12, 9) ? "stern" : "scared"} />, WH - duck * 18, RIG * 0.95).el}</g> });
    });
    const EN = [[300, 1230], [440, 1260], [640, 1250], [790, 1225]];
    EN.forEach(([x, z], i) => ex.push({ z, el: <g key={`eb${i}`} opacity={o}>{rig(x, z, <Raider weapon="bow" t={t} seed={30 + i} mood="stern" />).el}</g> }));
    // volleys
    for (let v = 0; v < 6; v++) {
      const t0 = L(11, 5) + v * 0.55;
      EN.forEach(([x, z], i) => {
        const tgt = DEF_X[(i + v) % 4], blocked = t0 > L(12, 6);
        const p = k(t, t0 + i * 0.07, t0 + i * 0.07 + 0.5, 0, 1, lin);
        fl.push(<g key={`ar${v}${i}`} opacity={o}><Arrow p={p} a={[x, z, 60]} b={[tgt + (blocked ? 30 : 0), Z1 + T + (blocked ? 2 : -20), WH + (blocked ? 18 : 50)]} arc={50} /></g>);
        if (blocked && p >= 1 && t < t0 + 0.9) { const [hx, hy] = at(tgt + 30, Z1 + T, WH + 18); fl.push(<g key={`sp${v}${i}`}>{[0, 1, 2, 3].map((j) => <path key={j} d={`M ${hx} ${hy} l ${Math.cos(j * 1.6) * 12} ${Math.sin(j * 1.6) * 12 - 4}`} stroke={C.yellow} strokeWidth={3} />)}</g>); }
      });
    }
    // defenders shoot back through the gaps
    for (let v = 0; v < 4; v++) DEF_X.forEach((x, i) => { const t0 = L(12, 9) + v * 0.5 + i * 0.08; fl.push(<Arrow key={`db${v}${i}`} p={k(t, t0, t0 + 0.45, 0, 1, lin)} a={[x, Z1 + 30, WH + 50]} b={[[300, 440, 640, 790][(i + v) % 4], 1240, 40]} arc={30} />); });
  }
  // ── S13–14 catapults
  if (between(t, L(13) - 0.2, L(15) + 0.3)) {
    const o = fade(t, L(13) - 0.2, L(13) + 0.4) * (1 - fade(t, L(15), L(15) + 0.3));
    const shots = [FIRE1, FIRE2, L(14, 8) - 0.6];
    const arm = (side: number) => Math.max(...shots.filter((_, j) => j % 2 === side || j === 2).map((s) => (t > s && t < s + 1.4 ? (t < s + 0.2 ? (t - s) / 0.2 : 1 - (t - s - 0.2) / 1.2) : 0)));
    ex.push({ z: 1330, el: <g key="cp1" opacity={o}><Catapult x={120} z={1330} arm={arm(0)} /></g> });
    ex.push({ z: 1330, el: <g key="cp2" opacity={o}><Catapult x={960} z={1330} arm={arm(1)} flip /></g> });
    ex.push({ ...rig(200, 1350, <Raider weapon="sword" t={t} seed={40} mood="shout" />), el: <g key="co1" opacity={o}>{rig(200, 1350, <Raider weapon="sword" t={t} seed={40} mood="shout" />).el}</g>, z: 1350 });
    ex.push({ ...rig(880, 1350, <Raider weapon="spear" t={t} seed={41} mood="shout" />), el: <g key="co2" opacity={o}>{rig(880, 1350, <Raider weapon="spear" t={t} seed={41} mood="shout" />).el}</g>, z: 1350 });
    shots.forEach((s, j) => {
      const fromL = j % 2 === 0, x0 = fromL ? 40 : 1040, tx = fromL ? X0 - T + 40 : X1 + T - 40, p = k(t, s + 0.15, s + 1.0, 0, 1, lin);
      const hitTower = j === 2;
      if (p > 0 && p < 1) { const [ax, ay] = at(x0, 1330, 120), [bx2, by] = at(tx, Z1 + T + (hitTower ? 40 : 0), hitTower ? 120 : 110); fl.push(<Boulder key={`b${j}`} x={ax + (bx2 - ax) * p} y={ay + (by - ay) * p - Math.sin(p * Math.PI) * 260} rot={p * 400} />); }
      if (p >= 1 && !hitTower && t < s + 1.6) { const q = fade(t, s + 1, s + 1.6), [hx, hy] = at(tx, Z1 + T, 110 - q * 110); fl.push(<g key={`bh${j}`}><Boulder x={hx} y={hy + q * 10} /><circle cx={hx} cy={hy} r={20 + q * 50} fill="#cfc6b6" opacity={(1 - q) * 0.6} /></g>); }
      if (p >= 1 && hitTower && t < s + 2.2) { const q = fade(t, s + 1, s + 2), [hx, hy] = at(tx - 260 * q, Z1 + T + 40 + 180 * q, 120 * (1 - q)); fl.push(<g key={`bg${j}`}><Boulder x={hx} y={hy - Math.sin(q * Math.PI) * 80} rot={-q * 300} />{q < 0.3 && <circle cx={at(tx, Z1 + T + 40, 120)[0]} cy={at(tx, Z1 + T + 40, 120)[1]} r={20 + q * 120} fill="#cfc6b6" opacity={0.5 - q} />}</g>); }
    });
  }
  // ── S15 siege
  if (between(t, L(15) - 0.2, L(17) + 0.5)) {
    const o = fade(t, L(15) - 0.2, L(15) + 0.6) * (1 - fade(t, L(17), L(17) + 0.5));
    TENTS.forEach(([x, z], i) => ex.push({ z, el: <g key={`tn${i}`} opacity={o * fade(t, L(15, 5) + i * 0.08, L(15, 5) + i * 0.08 + 0.4)}><Tent x={x} z={z} t={t} /></g> }));
    SIEGE.forEach(([x, z, w], i) => {
      const zz = z + (1 - fade(t, L(15) + i * 0.05, L(15, 5))) * (z > 800 ? 250 : z < 0 ? -200 : 0), xx = x + (1 - fade(t, L(15) + i * 0.05, L(15, 5))) * (x < 0 ? -200 : x > 1080 ? 200 : 0);
      ex.push({ z: zz, el: <g key={`sg${i}`} opacity={o}>{rig(xx, zz, <Raider weapon={w} step={t < L(15, 5) ? walk(i) : 0} t={t} seed={50 + i} mood="stern" />).el}</g> });
    });
    TENTS.forEach(([x, z], i) => { const [fx, fy] = at(x + 60, z + 20); fl.push(<g key={`cf${i}`} opacity={o * night * 1.6}><circle cx={fx} cy={fy - 10} r={40} fill="#ffb84a" opacity={0.25} /><Flame x={fx} y={fy} s={0.3} t={t} seed={i} /></g>); });
  }
  // ── S17 far-off enemies seen from the watchtower
  if (between(t, L(17, 7), L(18) + 0.4)) {
    const o = fade(t, L(17, 8), L(17, 10)) * (1 - fade(t, L(18), L(18) + 0.4));
    for (let i = 0; i < 9; i++) { const [sx, sy] = at(200 + i * 70 + Math.sin(i) * 20, -560 + (i % 3) * 18); fl.push(<g key={`far${i}`} opacity={o}><rect x={sx - 3} y={sy - 12} width={6} height={12} fill={C.red} /><circle cx={sx} cy={sy - 15} r={3} fill="#9aa0a8" /></g>); }
  }

  const v = (n: number, i: number, d = 0.35) => fade(t, L(n, i), L(n, i) + d);
  const off = (n: number) => 1 - fade(t, L(n) - 0.2, L(n));
  const sc = (x: number, z: number, h = 0) => toScreen(t, x, z, h);
  const warm = fade(t, L(18, 7), L(18, 10));

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("vo-castle/narration.mp3")} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(540 960) scale(${c.z}) translate(${-c.sx} ${-c.sy})`}>
          <SiteTop s={stage} t={t} layer="back" extra={ex} />
          {night > 0 && <rect x={-1400} y={-1600} width={3880} height={5200} fill="#0a1230" opacity={night * 0.55} />}
          {fl}
        </g>
        {warm > 0 && <rect width={1080} height={1920} fill="#ffb040" opacity={warm * 0.12} />}

        {/* labels pinned to world points */}
        {(() => { const [sx, sy] = sc(STAKES[Math.round(NS * 0.12)][0], Z0, 110); return <Tag sx={sx} sy={sy} lx={540} ly={Math.max(330, sy - 220)} text="WOODEN FENCE" a={v(1, 13) * off(2)} />; })()}
        {(() => { const [sx, sy] = sc(ix, iz, 110); return <Tag sx={sx} sy={sy} lx={700} ly={Math.max(330, sy - 260)} text="WOOD BURNS" accent={C.red} a={v(2, 11) * off(3)} />; })()}
        {(() => { const [sx, sy] = sc(760, Z1 + 56, 180); return <Tag sx={sx} sy={sy} lx={760} ly={Math.max(330, sy - 240)} text="STONE + MORTAR" a={v(3, 9) * off(4)} />; })()}
        {(() => { const [sx, sy] = sc(330, Z1 + 70, 0); return <Mark x={sx} y={sy - 150} ok a={fade(t, PROOF3 + 1.0, PROOF3 + 1.3) * off(4)} r={52} />; })()}
        {(() => { const [sx, sy] = sc(470, Z1 + T, WH + 60); return <Mark x={sx} y={sy - 120} ok={false} a={v(4, 6) * off(5)} r={52} />; })()}
        {(() => { const [sx, sy] = sc(240, 1060, 0); return <Tag sx={sx} sy={sy} lx={380} ly={Math.max(330, sy - 300)} text="MOAT" accent={C.blue} a={v(5, 5) * off(6)} />; })()}
        {(() => { const [sx, sy] = sc(380, 990, 120); return <Mark x={sx} y={sy - 80} ok a={fade(t, L(6, 5) + 0.6, L(6, 5) + 0.9) * off(7)} r={52} />; })()}
        {(() => { const [sx, sy] = sc(540, 1000, 0); return <Mark x={sx + 150} y={sy - 200} ok={false} a={v(7, 5) * off(8)} r={52} />; })()}
        {(() => { const [sx, sy] = sc(GATE_X + 56, Z1 + T, 200); return <Tag sx={sx} sy={sy} lx={760} ly={Math.max(330, sy - 260)} text="DRAWBRIDGE" a={v(8, 11) * off(9)} />; })()}
        {(() => { const [sx, sy] = sc(GATE_X, Z1 + T, 60); return <Tag sx={sx} sy={sy} lx={760} ly={Math.max(330, sy - 300)} text="PORTCULLIS" a={v(10, 14) * off(11)} />; })()}
        {(() => { const [sx, sy] = sc(GATE_X, Z1 + T, 60); return <Mark x={sx - 200} y={sy - 260} ok a={fade(t, CLANG + 0.3, CLANG + 0.6) * off(11)} r={52} />; })()}
        {(() => { const [sx, sy] = sc(355, Z1 + T, WH + 30); return <Tag sx={sx} sy={sy} lx={540} ly={Math.max(330, sy - 280)} text="BATTLEMENTS" a={v(12, 7) * off(13)} />; })()}
        {(() => { const [sx, sy] = sc(540, Z1 + T, WH + 80); return <Mark x={sx} y={sy - 120} ok a={v(12, 16) * off(13)} r={52} />; })()}
        {(() => { const [sx, sy] = sc(X0 - T + 60, Z1 + T, 120); return <Tag sx={sx} sy={sy} lx={380} ly={Math.max(330, sy - 320)} text="CRACKS" accent={C.red} a={v(13, 13) * off(14)} />; })()}
        {(() => { const [sx, sy] = sc(X0 - T / 2, Z1 + T, 250); return <Tag sx={sx} sy={sy} lx={480} ly={Math.max(330, sy - 300)} text="ROUND TOWERS" a={v(14, 6) * off(15)} />; })()}
        {(() => { const [sx, sy] = sc(X0 - T / 2, Z1 + T, 250); return <Mark x={sx + 260} y={sy - 40} ok a={fade(t, GLANCE + 0.5, GLANCE + 0.8) * off(15)} r={52} />; })()}
        {(() => { const [sx, sy] = sc(470, 520, 90); return <Tag sx={sx} sy={sy} lx={300} ly={Math.max(330, sy - 280)} text="WELL" accent={C.blue} a={v(16, 4) * off(17)} />; })()}
        {(() => { const [sx, sy] = sc(680, 410, 160); return <Tag sx={sx} sy={sy} lx={760} ly={Math.max(330, sy - 260)} text="GRAIN STORE" a={v(16, 10) * off(17)} />; })()}
        {(() => { const [sx, sy] = sc(615, 200, 520); return <Tag sx={sx} sy={sy} lx={790} ly={Math.max(330, sy - 200)} text="WATCHTOWER" a={fade(t, LE(17, 6), LE(17, 6) + 0.35) * off(18)} />; })()}
        <Burst x={sc(GATE_X, Z1 + T, 60)[0]} y={sc(GATE_X, Z1 + T, 60)[1] - 120} t={t} t0={HITS[0]} text="BOOM!" />
        <Burst x={sc(GATE_X, Z1 + T, 60)[0]} y={sc(GATE_X, Z1 + T, 60)[1] - 120} t={t} t0={HITS[1]} text="BOOM!" />
        <Burst x={sc(GATE_X, Z1 + T, 60)[0]} y={sc(GATE_X, Z1 + T, 60)[1] - 120} t={t} t0={CLANG} text="CLANG!" />
        <Danger a={Math.max(fade(t, IGN + 0.2, IGN + 0.8) * off(3), v(4, 2, 0.5) * off(5), v(9, 7, 0.4) * off(10), v(11, 7, 0.5) * (1 - fade(t, L(12, 2), L(12, 5))), v(13, 11, 0.4) * off(14), v(15, 9, 0.6) * off(16)) * 0.3} t={t} />
        <rect width={1080} height={1920} fill="#000" opacity={fade(t, CASTLE_END - 0.6, CASTLE_END)} />
      </svg>
      <Captions t={t} chunks={CHUNKS} />
    </AbsoluteFill>
  );
};
void X1; void Z0;
