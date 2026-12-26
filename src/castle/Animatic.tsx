import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Builder, Flame, Raider, Site, Weapon } from "../characters/CastleCast";
import { C, Captions, Danger, FPS, Mark, Tag, cam, fade, k, makeChunks, Word } from "../explainer/kit";

// «From nothing to a castle» — ANIMATIC of scenes 1–4 (brief: docs/briefs/castle-brief.md, step 1).
// No voice yet: word times are estimated (0.36 s a word, 0.3 s between sentences) so pacing and staging can be judged.
// One place, one continuous camera; every build grows on screen; each problem is shown, then solved.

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
const wn = (i: number) => WORDS[i][0];
const L = (n: number, i = 0) => wn(HEADS[n] + i); // time of word i of sentence n
const END = WORDS[WORDS.length - 1][1] + 1.8;
export const CASTLE_ANIM_FRAMES = Math.round(END * FPS);
const CHUNKS = makeChunks(WORDS);

const G = 1250;
const STAKE = (i: number) => 80 + i * 34;
const Rig: React.FC<{ x: number; y: number; h: number; children: React.ReactElement }> = ({ x, y, h, children }) => (
  <g transform={`translate(${x - h / 4} ${y - h * 0.9575})`}>{React.cloneElement(children, { height: h } as never)}</g>
);

// camera keys [time, zoom, focusX, focusY]
const CAM: [number, number, number, number][] = [
  [0, 1.0, 540, 1080], [L(1) - 0.1, 1.1, 540, 1150],
  [L(1) + 0.9, 1.3, 540, 1200], [L(2) - 0.1, 1.3, 540, 1200],
  [L(2) + 0.8, 1.15, 500, 1220], [L(3) - 0.1, 1.15, 500, 1220],
  [L(3) + 0.9, 1.3, 540, 1180], [L(3, 12), 1.3, 540, 1180], [END, 1.12, 540, 1150],
];
const camAt = (t: number) => {
  let i = 0;
  while (i < CAM.length - 2 && t > CAM[i + 1][0]) i++;
  const [t0, z0, x0, y0] = CAM[i], [t1, z1, x1, y1] = CAM[i + 1];
  return { z: k(t, t0, t1, z0, z1), x: k(t, t0, t1, x0, x1), y: k(t, t0, t1, y0, y1) };
};
// screen position of a world point (for labels drawn outside the camera group)
const toScreen = (t: number, x: number, y: number) => { const c = camAt(t); return [540 + (x - c.x) * c.z, 960 + (y - c.y) * c.z] as [number, number]; };

// ── scene pieces ──────────────────────────────────────────────────────────────────
const NIGHT_RAID: { w: Weapon; from: number; to: number; y: number; h: number }[] = [
  { w: "torch", from: -160, to: 380, y: 1390, h: 230 }, { w: "spear", from: -260, to: 250, y: 1375, h: 220 }, { w: "sword", from: -200, to: 130, y: 1360, h: 215 },
  { w: "torch", from: 1240, to: 700, y: 1390, h: 230 }, { w: "bow", from: 1320, to: 830, y: 1375, h: 220 }, { w: "spear", from: 1260, to: 960, y: 1360, h: 215 },
];
const FIRE_RAID: { w: Weapon; from: number; to: number; y: number; h: number }[] = [
  { w: "torch", from: -200, to: 330, y: 1385, h: 235 }, { w: "torch", from: -320, to: 190, y: 1370, h: 225 }, { w: "spear", from: -260, to: 480, y: 1375, h: 225 },
];

export const CastleAnimatic: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const c = camAt(t);
  // day / night: night in scene 1 and 3
  const night = Math.max(1 - fade(t, L(1) - 0.2, L(1) + 0.6), fade(t, L(2) - 0.3, L(2) + 0.4) * (1 - fade(t, L(3) - 0.2, L(3) + 0.6)));
  // build state
  const pal = k(t, L(1, 2), L(1, 13), 0, 1, (x) => x);
  const IGNITE = L(2, 9), FIRE_X = STAKE(7);
  const burnt = fade(t, IGNITE + 0.6, IGNITE + 2.0);
  const palOut = fade(t, L(3) + 0.1, L(3, 3));
  const wallRows = 7, wallP = k(t, L(3, 3), L(3, 11), 0, 1, (x) => x);
  const wall = Math.floor(wallP * wallRows + 0.0001) / wallRows + (wallP < 1 ? fade((wallP * wallRows) % 1, 0, 1) / wallRows : 0);
  const fireOn = (i: number) => fade(t, IGNITE + Math.abs(STAKE(i) - FIRE_X) / 520, IGNITE + Math.abs(STAKE(i) - FIRE_X) / 520 + 0.3) * (1 - fade(t, L(3) - 0.2, L(3) + 0.8));
  const walk = (ph: number) => Math.sin(t * 7 + ph);

  // the builder: scared in 1, carrying logs along the fence in 2, scared in 3, carrying stone in 4
  const cur = Math.min(27, Math.floor(pal * 28));
  const bx = t < L(1) ? 540 : t < L(2) ? interpolate(t, [L(1), L(1, 2), L(1, 13), L(2)], [700, STAKE(0) + 40, STAKE(27) - 30, STAKE(27) - 30], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : t < L(3) ? 860 : k(t, L(3), L(3, 11), 860, 720);
  const by = t < L(1) ? 1440 : 1360;
  const moving = (t > L(1) && t < L(1, 13)) || (t > L(3) && t < L(3, 11));
  const pose = t < L(1) ? "stand" : t < L(2) ? (pal >= 1 && t > L(1, 13) + 0.2 ? "hammer" : "log") : t < L(3) ? "point" : "stone";
  void cur;

  // proof: a torch thrown at the new wall fizzles out
  const PROOF = L(3, 12);
  const throwP = k(t, PROOF, PROOF + 0.7, 0, 1, (x) => x);
  const throw1 = k(t, IGNITE - 0.7, IGNITE, 0, 1, (x) => x);

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={cam(c.z, c.x, c.y)}>
          <Site s={{ night, palisade: t >= L(1) ? pal : 0, burnt, palOut, wall: t >= L(3) ? wall : 0 }} t={t} />
          {/* flames along the fence */}
          {t > IGNITE && t < L(3) + 0.9 && Array.from({ length: 28 }, (_, i) => { const a = fireOn(i); return a > 0 ? <Flame key={i} x={STAKE(i)} y={G - 120} s={0.8 * a} t={t} seed={i} /> : null; })}
          {t > IGNITE && t < L(3) + 1.5 && Array.from({ length: 8 }, (_, i) => {
            const p = ((t - IGNITE) * 0.4 + i / 8) % 1, o = fade(t, IGNITE + 0.3, IGNITE + 1) * (1 - fade(t, L(3), L(3) + 1.2));
            return <circle key={i} cx={STAKE(3 + i * 3) + Math.sin(p * 5 + i) * 20} cy={G - 200 - p * 420} r={14 + p * 34} fill="#3a3430" opacity={(1 - p) * 0.35 * o} />;
          })}
          {/* torch flying onto the fence */}
          {throw1 > 0 && throw1 < 1 && (() => { const x = interpolate(throw1, [0, 1], [370, FIRE_X]), y = interpolate(throw1, [0, 1], [1210, G - 110]) - Math.sin(throw1 * Math.PI) * 260;
            return <g transform={`rotate(${throw1 * 540} ${x} ${y})`}><path d={`M ${x} ${y + 30} L ${x} ${y - 20}`} stroke="#6a4424" strokeWidth={10} strokeLinecap="round" /><Flame x={x} y={y - 20} s={0.6} t={t} /></g>; })()}
          {/* proof torch at the stone wall */}
          {throwP > 0 && (() => { const x = interpolate(throwP, [0, 1], [180, 420]), y = interpolate(throwP, [0, 1], [1260, G - 120]) - Math.sin(throwP * Math.PI) * 220, done = throwP >= 1;
            const fiz = fade(t, PROOF + 0.7, PROOF + 1.3);
            return (
              <g>
                {!done && <g transform={`rotate(${throwP * 540} ${x} ${y})`}><path d={`M ${x} ${y + 30} L ${x} ${y - 20}`} stroke="#6a4424" strokeWidth={10} strokeLinecap="round" /><Flame x={x} y={y - 20} s={0.6} t={t} /></g>}
                {done && <g><path d={`M 400 ${G - 6} L 450 ${G - 16}`} stroke="#3a2a1a" strokeWidth={10} strokeLinecap="round" />{fiz < 1 && <Flame x={440} y={G - 18} s={0.6 * (1 - fiz)} t={t} />}
                  {[0, 1, 2].map((i) => <circle key={i} cx={440 + i * 8} cy={G - 40 - fiz * 120 - i * 30} r={14 + fiz * 20} fill="#8a8680" opacity={0.6 * (1 - fiz) + 0.2} />)}</g>}
              </g>
            );
          })()}
          {/* the night raid (scene 1) and the fire raid (scene 3) */}
          {t < L(1) + 0.6 && NIGHT_RAID.map((r, i) => (
            <g key={i} opacity={1 - fade(t, L(1) - 0.2, L(1) + 0.5)}>
              <Rig x={k(t, 0.2 + i * 0.12, L(1) - 0.2, r.from, r.to)} y={r.y} h={r.h}><Raider weapon={r.w} step={t < L(1) - 0.2 ? walk(i) : 0} t={t} seed={i} mood={i % 2 ? "shout" : "stern"} /></Rig>
            </g>
          ))}
          {t > L(2) - 0.2 && t < L(3) + 0.6 && FIRE_RAID.map((r, i) => (
            <g key={i} opacity={fade(t, L(2) - 0.2, L(2) + 0.2) * (1 - fade(t, L(3) - 0.1, L(3) + 0.5))}>
              <Rig x={k(t, L(2) + i * 0.15, L(2, 6), r.from, r.to)} y={r.y} h={r.h}><Raider weapon={i === 0 && t > IGNITE - 0.7 ? "sword" : r.w} step={t < L(2, 6) ? walk(i) : 0} t={t} seed={i + 3} mood="shout" swing={0} /></Rig>
            </g>
          ))}
          {/* the builder */}
          <Rig x={bx} y={by} h={t < L(1) ? 300 : 260}><Builder pose={pose as never} mood={t < L(1) || (t > L(2) && t < L(3)) ? "scared" : "neutral"} step={moving ? walk(0.5) : 0} look={t < L(1) ? Math.sin(t * 2) : 0} /></Rig>
        </g>

        {/* labels (screen space, pinned to world points) */}
        {(() => { const [sx, sy] = toScreen(t, STAKE(14), G - 150); return <Tag sx={sx} sy={sy} lx={540} ly={sy - 260} text="WOODEN FENCE" a={fade(t, L(1, 12), L(1, 12) + 0.35) * (1 - fade(t, L(2) - 0.2, L(2)))} />; })()}
        {(() => { const [sx, sy] = toScreen(t, FIRE_X, G - 170); return <Tag sx={sx} sy={sy} lx={720} ly={sy - 300} text="WOOD BURNS" accent={C.red} a={fade(t, L(2, 11), L(2, 11) + 0.35) * (1 - fade(t, L(3) - 0.2, L(3)))} />; })()}
        {(() => { const [sx, sy] = toScreen(t, 760, G - 120); return <Tag sx={sx} sy={sy} lx={720} ly={sy - 330} text="STONE + MORTAR" a={fade(t, L(3, 9), L(3, 9) + 0.35)} />; })()}
        {(() => { const [sx, sy] = toScreen(t, 440, G - 30); return <g><Mark x={sx} y={sy - 170} ok a={fade(t, PROOF + 1.0, PROOF + 1.3)} r={52} /></g>; })()}
        <Danger a={fade(t, IGNITE + 0.2, IGNITE + 0.8) * (1 - fade(t, L(3) - 0.3, L(3) + 0.3)) * 0.3} t={t} />
        <text x={40} y={70} fontFamily="Oswald" fontSize={30} fill="#fff" opacity={0.6}>ANIMATIC · scenes 1–4 · timing estimated</text>
      </svg>
      <Captions t={t} chunks={CHUNKS} />
    </AbsoluteFill>
  );
};
