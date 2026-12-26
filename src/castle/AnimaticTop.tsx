import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Builder, Flame, Raider, Weapon } from "../characters/CastleCast";
import { GATE_X, HF, SiteTop, X0, X1, Z0, Z1, at, perimeter } from "../characters/CastleTop";
import { C, Captions, Danger, FPS, Mark, Tag, fade, k, makeChunks, Word } from "../explainer/kit";

// «From nothing to a castle» — ANIMATIC, scenes 1–4, high-angle set (brief: docs/briefs/castle-brief.md).
// The camera lives with the man: it starts close on him (he fills a good part of the frame) and only cranes up to
// reveal what he built or what is coming. Proportions are real (37 units = 1 m); "big" comes from the camera.
// No voice yet: word times are estimated (0.36 s a word, 0.3 s between sentences).

const LINES = [
  "Imagine your village gets attacked every single night.",
  "So you drive sharpened logs into the ground all around it: a wooden fence.",
  "But the enemy comes with torches, and your fence goes up in flames.",
  "So you replace it with a tall wall of stone and mortar that can't burn.",
];
const WORDS: Word[] = [];
const HEADS: number[] = [];
{
  let tt = 0.25;
  for (const l of LINES) {
    HEADS.push(WORDS.length);
    for (const w of l.split(" ")) { WORDS.push([tt, tt + 0.3, w]); tt += 0.36; }
    tt += 0.3;
  }
}
const L = (n: number, i = 0) => WORDS[HEADS[n] + i][0];
const END = WORDS[WORDS.length - 1][1] + 1.8;
export const CASTLE_TOP_FRAMES = Math.round(END * FPS);
const CHUNKS = makeChunks(WORDS);

const STAKES = perimeter(22);
const NS = STAKES.length;
const RIG_H = 80; // 1.75 m person in this rig
const ease = (x: number) => x;

// ── camera: [time, zoom, world x, world z, world height of the focus point]
type Key = [number, number, number, number, number];
const CAM: Key[] = [
  [0, 7.5, 540, 470, 40], [1.6, 6.4, 540, 470, 40], [L(0, 6), 1.9, 540, 720, 30], [L(1) - 0.05, 1.75, 540, 730, 30],
  // S2: close on him at the first stakes, then crane up as the ring closes
  [L(1) + 0.5, 6.4, X0 + 60, Z0 + 60, 40], [L(1, 6), 5.4, X0 + 90, Z0 + 80, 40], [L(1, 11), 1.05, 540, 470, 0], [L(2) - 0.05, 1.05, 540, 470, 0],
  // S3: down to the front fence where they come, then back to see the ring burn
  [L(2) + 0.7, 2.6, 420, 960, 0], [L(2, 9), 2.6, 420, 960, 0], [L(2, 12), 1.1, 540, 560, 0], [L(3) - 0.05, 1.1, 540, 560, 0],
  // S4: close on him with a stone, crane up while the wall rises, hold on the proof
  [L(3) + 0.6, 6.4, 430, 640, 40], [L(3, 5), 5.0, 430, 640, 40], [L(3, 11), 1.15, 540, 640, 0], [END, 1.05, 540, 640, 0],
];
const camAt = (t: number) => {
  let i = 0;
  while (i < CAM.length - 2 && t > CAM[i + 1][0]) i++;
  const [t0, z0, x0, w0, h0] = CAM[i], [t1, z1, x1, w1, h1] = CAM[i + 1];
  // zoom interpolates in log space so a crane feels even
  const z = Math.exp(k(t, t0, t1, Math.log(z0), Math.log(z1)));
  const [sx, sy] = at(k(t, t0, t1, x0, x1), k(t, t0, t1, w0, w1), k(t, t0, t1, h0, h1));
  return { z, sx, sy };
};
const toScreen = (t: number, x: number, z: number, h = 0) => { const c = camAt(t); const [px, py] = at(x, z, h); return [540 + (px - c.sx) * c.z, 960 + (py - c.sy) * c.z] as [number, number]; };

const Put: React.FC<{ x: number; z: number; h?: number; children: React.ReactElement }> = ({ x, z, h = RIG_H, children }) => {
  const [sx, sy] = at(x, z);
  return (
    <g transform={`translate(${sx} ${sy}) scale(1 0.86) translate(${-h / 4} ${-h * 0.9575})`}>
      <ellipse cx={h / 4} cy={h * 0.9575} rx={h * 0.17} ry={h * 0.06} fill="#000" opacity={0.25} />
      {React.cloneElement(children, { height: h } as never)}
    </g>
  );
};
const path = (t: number, keys: [number, number, number][]) => {
  const ts = keys.map((q) => q[0]);
  return [interpolate(t, ts, keys.map((q) => q[1]), { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), interpolate(t, ts, keys.map((q) => q[2]), { extrapolateLeft: "clamp", extrapolateRight: "clamp" })];
};

const RAID1: { w: Weapon; x: number; z0: number; z1: number }[] = [
  { w: "torch", x: 380, z0: 1500, z1: 930 }, { w: "spear", x: 470, z0: 1560, z1: 980 }, { w: "torch", x: 620, z0: 1520, z1: 940 }, { w: "sword", x: 720, z0: 1580, z1: 990 }, { w: "bow", x: 560, z0: 1620, z1: 1030 },
];
const RAID3: { w: Weapon; x: number; z0: number; z1: number }[] = [
  { w: "torch", x: 360, z0: 1400, z1: 1000 }, { w: "spear", x: 450, z0: 1450, z1: 1050 }, { w: "torch", x: 280, z0: 1460, z1: 1060 },
];

export const CastleAnimaticTop: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const c = camAt(t);
  const night = Math.max(1 - fade(t, L(1) - 0.3, L(1) + 0.4), fade(t, L(2) - 0.3, L(2) + 0.3) * (1 - fade(t, L(3) - 0.3, L(3) + 0.4)));
  const walk = (ph: number) => Math.sin(t * 8 + ph);

  // build progress: the first four stakes slowly (each one driven in), then the rest race round the ring
  const pal = t < L(1, 2) ? 0 : t < L(1, 6) ? k(t, L(1, 2), L(1, 6), 0, 4 / NS, ease) : k(t, L(1, 6), L(1, 11), 4 / NS, 1);
  const IGN = L(2, 9), IGN_I = Math.round(NS * 0.62); // a front stake, left of the gate
  const ringDist = (i: number) => Math.min(Math.abs(i - IGN_I), NS - Math.abs(i - IGN_I));
  const fireOn = (i: number) => fade(t, IGN + ringDist(i) * 0.035, IGN + ringDist(i) * 0.035 + 0.25) * (1 - fade(t, L(3) - 0.3, L(3) + 0.6));
  const burnt = fade(t, IGN + 0.8, IGN + 2.2);
  const palOut = fade(t, L(3), L(3) + 0.8);
  const wallP = k(t, L(3, 3), L(3, 11), 0, 1, ease);
  const wall = wallP;
  const PROOF = L(3, 12);

  // the man
  const [mx, mz] = t < L(1)
    ? [540, 470]
    : t < L(2)
      ? path(t, [[L(1), 540, 470], [L(1) + 0.6, X0 + 40, Z0 + 46], [L(1, 6), X0 + 40 + 66, Z0 + 46], [L(1, 8), X0 + 110, Z0 + 46], [L(1, 11), 330, 480]])
      : t < L(3) ? [540, 560] : path(t, [[L(3), 540, 600], [L(3) + 0.6, 430, 640]]);
  const moving = (t > L(1) && t < L(1) + 0.6) || (t > L(1, 8) && t < L(1, 11)) || (t > L(3) && t < L(3) + 0.6);
  const hammering = t > L(1) + 0.6 && t < L(1, 6);
  const pose = t < L(1) ? "stand" : t < L(2) ? (hammering ? "hammer" : "log") : t < L(3) ? "point" : t < L(3, 11) ? "stone" : "stand";
  const mood = t < L(1) || (t > L(2) && t < L(3)) ? "scared" : t > PROOF + 1 ? "smile" : "neutral";

  const throwA = k(t, IGN - 0.6, IGN, 0, 1, ease);
  const throwB = k(t, PROOF, PROOF + 0.6, 0, 1, ease);
  const [ix, iz] = STAKES[IGN_I];

  const TorchFly: React.FC<{ p: number; x0: number; z0: number; x1: number; z1: number; h1: number }> = ({ p, x0, z0, x1, z1, h1 }) => {
    if (p <= 0 || p >= 1) return null;
    const [ax, ay] = at(x0, z0, 70), [bx, by] = at(x1, z1, h1);
    const x = ax + (bx - ax) * p, y = ay + (by - ay) * p - Math.sin(p * Math.PI) * 90;
    return <g transform={`translate(${x} ${y}) rotate(${p * 600}) scale(0.35)`}><path d="M 0 30 L 0 -20" stroke="#6a4424" strokeWidth={12} strokeLinecap="round" /><Flame x={0} y={-20} s={0.8} t={t} /></g>;
  };

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(540 960) scale(${c.z}) translate(${-c.sx} ${-c.sy})`}>
          <SiteTop s={{ palisade: pal, burnt, palOut, wall: t > L(3) ? wall : 0, night }} t={t} layer="back" split={mz} />
          <Put x={mx} z={mz}><Builder pose={pose as never} mood={mood as never} step={moving ? walk(0) : 0} look={t < 1.6 ? Math.sin(t * 3) : 0} blink={t % 3.2 < 0.12 ? 1 : 0} /></Put>
          <SiteTop s={{ palisade: pal, burnt, palOut, wall: t > L(3) ? wall : 0, night }} t={t} layer="front" split={mz} />
          {/* raiders (all outside, in front of the walls) */}
          {t < L(1) + 0.4 && RAID1.map((r, i) => (
            <g key={i} opacity={1 - fade(t, L(1) - 0.2, L(1) + 0.3)}>
              <Put x={r.x} z={k(t, 0.3 + i * 0.1, L(1) - 0.3, r.z0, r.z1)}><Raider weapon={r.w} step={walk(i)} t={t} seed={i} mood={i % 2 ? "shout" : "stern"} /></Put>
            </g>
          ))}
          {t > L(2) - 0.3 && t < L(3) + 0.5 && RAID3.map((r, i) => (
            <g key={i} opacity={fade(t, L(2) - 0.3, L(2)) * (1 - fade(t, L(3) - 0.2, L(3) + 0.4))}>
              <Put x={r.x} z={k(t, L(2) + i * 0.12, L(2, 6), r.z0, r.z1)}><Raider weapon={i === 0 && t > IGN - 0.6 ? "sword" : r.w} step={t < L(2, 6) ? walk(i) : 0} t={t} seed={i + 4} mood="shout" /></Put>
            </g>
          ))}
          {t > PROOF - 1.2 && (
            <g opacity={fade(t, PROOF - 1.2, PROOF - 0.8)}>
              <Put x={300} z={1090}><Raider weapon={t < PROOF ? "torch" : "sword"} t={t} seed={7} mood="shout" /></Put>
            </g>
          )}
          {/* fire ring + smoke, drawn above the night tint so it glows */}
          {t > IGN && t < L(3) + 0.7 && STAKES.map(([x, z], i) => { const a = fireOn(i); if (a <= 0 || i % 2) return null; const [fx, fy] = at(x, z, 100); return <Flame key={i} x={fx} y={fy} s={0.42 * a} t={t} seed={i} />; })}
          {t > IGN && t < L(3) + 1.2 && Array.from({ length: 10 }, (_, i) => {
            const [x, z] = STAKES[(IGN_I + i * 14) % NS], p = ((t - IGN) * 0.45 + i / 10) % 1, [sx, sy] = at(x, z, 120);
            return <circle key={i} cx={sx + Math.sin(p * 4 + i) * 12} cy={sy - p * 260} r={10 + p * 30} fill="#3a3430" opacity={(1 - p) * 0.35 * fade(t, IGN + 0.3, IGN + 1) * (1 - fade(t, L(3), L(3) + 1))} />;
          })}
          {/* torch glow for the night scenes */}
          {night > 0.3 && t < L(1) && RAID1.map((r, i) => r.w === "torch" && (() => { const [gx, gy] = at(r.x + 14, k(t, 0.3 + i * 0.1, L(1) - 0.3, r.z0, r.z1), 80); return <circle key={`g${i}`} cx={gx} cy={gy} r={60} fill="#ffb84a" opacity={0.18 * night} />; })())}
          <TorchFly p={throwA} x0={360} z0={1000} x1={ix} z1={iz} h1={90} />
          <TorchFly p={throwB} x0={300} z0={1090} x1={330} z1={Z1 + 56} h1={110} />
          {/* the torch that hits the wall and dies */}
          {t > PROOF + 0.6 && (() => { const fiz = fade(t, PROOF + 0.6, PROOF + 1.3), [ex, ey] = at(330, Z1 + 70); return (
            <g><path d={`M ${ex - 14} ${ey} L ${ex + 14} ${ey - 4}`} stroke="#3a2a1a" strokeWidth={5} strokeLinecap="round" />
              {fiz < 1 && <Flame x={ex + 10} y={ey - 4} s={0.3 * (1 - fiz)} t={t} />}
              {[0, 1, 2].map((i) => <circle key={i} cx={ex + 6 + i * 4} cy={ey - 14 - fiz * 60 - i * 14} r={6 + fiz * 10} fill="#9a968e" opacity={0.5 * (1 - fiz) + 0.15} />)}</g>
          ); })()}
          {/* a shower of wood chips each time a stake is driven in (close-up) */}
          {hammering && (() => { const ph = ((t - L(1) - 0.6) * 2.6) % 1; const [hx, hy] = at(mx + 22, mz - 20, 60); return ph < 0.25 ? <g>{[0, 1, 2, 3].map((i) => <rect key={i} x={hx + (i - 1.5) * 8 * ph * 8} y={hy - 10 - ph * 40 + i * 3} width={5} height={3} fill="#c8935a" />)}</g> : null; })()}
        </g>

        {/* labels, pinned to world points */}
        {(() => { const [sx, sy] = toScreen(t, STAKES[Math.round(NS * 0.12)][0], Z0, 110); return <Tag sx={sx} sy={sy} lx={540} ly={Math.max(330, sy - 220)} text="WOODEN FENCE" a={fade(t, L(1, 12), L(1, 12) + 0.35) * (1 - fade(t, L(2) - 0.2, L(2)))} />; })()}
        {(() => { const [sx, sy] = toScreen(t, ix, iz, 110); return <Tag sx={sx} sy={sy} lx={700} ly={Math.max(330, sy - 260)} text="WOOD BURNS" accent={C.red} a={fade(t, L(2, 11), L(2, 11) + 0.35) * (1 - fade(t, L(3) - 0.2, L(3)))} />; })()}
        {(() => { const [sx, sy] = toScreen(t, 760, Z1 + 56, 180); return <Tag sx={sx} sy={sy} lx={760} ly={Math.max(330, sy - 240)} text="STONE + MORTAR" a={fade(t, L(3, 9), L(3, 9) + 0.35)} />; })()}
        {(() => { const [sx, sy] = toScreen(t, 330, Z1 + 70, 0); return <Mark x={sx} y={sy - 150} ok a={fade(t, PROOF + 1.1, PROOF + 1.4)} r={52} />; })()}
        <Danger a={fade(t, IGN + 0.2, IGN + 0.8) * (1 - fade(t, L(3) - 0.3, L(3) + 0.3)) * 0.3} t={t} />
        <text x={40} y={70} fontFamily="Oswald" fontSize={30} fill="#fff" opacity={0.6}>ANIMATIC · scenes 1–4 · timing estimated</text>
      </svg>
      <Captions t={t} chunks={CHUNKS} />
    </AbsoluteFill>
  );
};
void X1; void GATE_X; void HF;
