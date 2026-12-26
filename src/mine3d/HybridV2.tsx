// "What actually happens if you step on a landmine?" — HYBRID v2 (English, raw; Zero To Done watermark added after render).
// v2 per user: the mine sits a few cm under grassy soil (like the 2D Mine-EN), one continuous cutaway shot where the
// soldier, the boot and the whole mine are in frame together, gentler zoom, and each part is selected with an outline,
// a gentle motion and a callout.
// Same narration as Mine-EN (public/vo-mine). Real 3D (three.js + post FX) for the mine, the cutaway mechanism, the boot
// and the blast; our flat 2D WW1 soldier and 2D panels (movie myth, sound, treaty, casualties) over pre-rendered
// 3D stills. Render with --gl=swangle on this server.
import React, { useMemo } from "react";
import { AbsoluteFill, Audio, Img, Sequence, interpolate, random, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import * as THREE from "three";
import { FONT_EN } from "../fonts";
import { WORDS, AUDIO_LEN } from "../mine/words";
import { Badge, Burst, C, Captions, Counter, INK, SlowMo, Tag, Timer, ease, makeChunks, timing } from "../explainer/kit";
import { Ww1Soldier } from "../characters/Ww1Cast";
import { AfghanCivilian } from "../characters/BagramCast";
import { CameraRig, Clouds, Post, SkyEnv, SUN } from "./look";
import { Boot, Fence, Grass, Ground, groundH, MineTop } from "./props";
import { MineBuried, PART_AT, Sel, SURF } from "./buried";

const FPS = 30;
export const HYBRID2_FRAMES = Math.round((AUDIO_LEN + 0.4) * FPS);
const { wn } = timing(WORDS);
const CHUNKS = makeChunks(WORDS);
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const kk = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], { ...cl, easing: ease });
const kf = (t: number, xs: number[], ys: number[]) => interpolate(t, xs, ys, { ...cl, easing: ease });
const v3 = (t: number, xs: number[], ys: [number, number, number][]) => [0, 1, 2].map((i) => kf(t, xs, ys.map((y) => y[i]))) as [number, number, number];
const env = (t: number, a: number, b: number, d = 0.2) => Math.min(kk(t, a, a + d), 1 - kk(t, b - d, b));

// scene starts (seconds)
const T = {
  hook: 0, cut1: wn(9), foot: wn(56), cut2: wn(67), movies: wn(82), cut3: wn(95), blast: wn(124),
  sound: wn(141), decades: wn(147), treaty: wn(158), hurt: wn(175), civ: wn(184), end: AUDIO_LEN + 0.4,
};

// ── shared 3D bits ───────────────────────────────────────────────────────────
const Sun: React.FC<{ dist: number; box: number; intensity?: number; target?: [number, number, number] }> = ({ dist, box, intensity = 2.4, target = [0, 0, 0] }) => {
  const light = useMemo(() => {
    const l = new THREE.DirectionalLight("#fff1dc", intensity);
    l.castShadow = true;
    l.shadow.mapSize.set(4096, 4096);
    l.shadow.bias = -0.0002;
    l.shadow.normalBias = 0.02 * box;
    Object.assign(l.shadow.camera, { left: -box, right: box, top: box, bottom: -box, near: dist * 0.1, far: dist * 3 });
    return l;
  }, [dist, box, intensity]);
  light.position.set(target[0] + SUN.x * dist, target[1] + SUN.y * dist, target[2] + SUN.z * dist);
  light.target.position.set(...target);
  light.target.updateMatrixWorld();
  light.shadow.camera.updateProjectionMatrix();
  return (<><primitive object={light} /><primitive object={light.target} /></>);
};

const Field: React.FC = () => (
  <>
    <SkyEnv envIntensity={0.55} />
    <fog attach="fog" args={["#d9e8f5", 10, 90]} />
    <hemisphereLight args={["#cfe2ff", "#6b5a48", 0.2]} />
    <Clouds dist={900} y={60} n={10} />
    <Ground tint="#b9b48a" />
    <Grass r0={0.075} r1={4} clumps={2600} per={12} h={0.07} y={(x, z) => groundH(x, z)} seed="fg" />
    <Fence from={[-5, -2.6]} to={[5, -3.4]} posts={7} />
    <Fence from={[-6, -7]} to={[6, -6]} posts={8} />
  </>
);

const CutWorld: React.FC<{ children: React.ReactNode; box?: number }> = ({ children, box = 16 }) => (
  <>
    <SkyEnv envIntensity={0.6} />
    <fog attach="fog" args={["#d9e8f5", 700, 2400]} />
    <hemisphereLight args={["#d6e6ff", "#5b4a3a", 0.25]} />
    <Clouds dist={1100} y={30} n={10} />
    <Sun dist={box * 4} box={box} intensity={2.6} target={[0, 2, -20]} />
    <pointLight position={[0, 0, 8]} intensity={12} distance={30} color="#fff4e6" />
    {children}
  </>
);

/** debris + dust column, metres */
const BlastM: React.FC<{ t: number }> = ({ t }) => {
  const bits = useMemo(() => Array.from({ length: 170 }, (_, i) => {
    const th = random(`bt${i}`) * Math.PI * 2, up = 0.65 + random(`bu${i}`) * 0.35, sp = 3 + random(`bs${i}`) * 6;
    return { vx: Math.cos(th) * sp * (1 - up) * 1.4, vy: sp * up, vz: Math.sin(th) * sp * (1 - up) * 1.4, s: 0.008 + random(`bz${i}`) ** 2 * 0.04, r: random(`br${i}`) * 9, green: random(`bg${i}`) < 0.2 };
  }), []);
  const puffs = useMemo(() => Array.from({ length: 160 }, (_, i) => ({ a: random(`sa${i}`) * Math.PI * 2, d: random(`sd${i}`), up: random(`su${i}`), s: 0.6 + random(`ss${i}`) * 0.8, dl: random(`sl${i}`) * 0.25, g: random(`sg${i}`) })), []);
  if (t <= 0) return null;
  return (
    <group>
      {bits.map((b, i) => {
        const y = b.vy * t - 4.9 * t * t;
        if (y < 0) return null;
        return (
          <mesh key={i} position={[b.vx * t, y, b.vz * t]} rotation={[b.r + t * 9, b.r * 2 + t * 7, 0]} scale={b.s} castShadow>
            <dodecahedronGeometry args={[1, 0]} />
            <meshStandardMaterial color={b.green ? "#3f6a30" : "#6b5a46"} roughness={0.9} />
          </mesh>
        );
      })}
      {t < 0.25 && <mesh position={[0, 0.15, 0]} scale={0.1 + t * 2.2}><sphereGeometry args={[1, 32, 20]} /><meshBasicMaterial color="#ffd27a" transparent opacity={1 - t / 0.25} /></mesh>}
      {puffs.map((p, i) => {
        const tt = t - p.dl;
        if (tt <= 0) return null;
        const grow = 1 - Math.exp(-tt * 2.2);
        const plume = p.up > 0.35;
        const rad = plume ? 0.06 + p.d * 0.3 * grow + tt * 0.04 : 0.12 + p.d * 0.75 * grow;
        const y = plume ? 0.15 + p.up * 3.2 * grow + tt * 0.12 : 0.1 + p.up * 0.4 * grow;
        const r = (0.06 + grow * (plume ? 0.24 : 0.16)) * p.s;
        const c = p.g < 0.5 ? "#8b7b66" : p.g < 0.8 ? "#6f604f" : "#a39580";
        return (
          <mesh key={`p${i}`} position={[Math.cos(p.a) * rad, y, Math.sin(p.a) * rad]} castShadow>
            <sphereGeometry args={[r, 18, 12]} />
            <meshStandardMaterial color={c} emissive="#ff8a30" emissiveIntensity={Math.max(0, 1.2 - tt * 5)} roughness={1} transparent opacity={0.72} depthWrite={false} />
          </mesh>
        );
      })}
    </group>
  );
};

// ── 3D shots (each receives global time t) ───────────────────────────────────
// ── one continuous cutaway: soldier above, whole mine below ──────────────────
type CamK = { pos: [number, number, number]; look: [number, number, number]; fov: number };
const LAND = wn(59) + 0.12;
const RELEASE = wn(77) + 0.05;
const HIT = RELEASE + 0.22;
const UK: [number, [number, number, number], [number, number, number]][] = [
  [0, [-10, 62, 700], [-10, 48, 0]],
  [T.cut1, [0, 60, 680], [0, 47, 0]],
  [wn(14), [4, 14, 95], [0, 4, 0]],
  [wn(17), [5, 11, 44], [0, 0.8, 0]],
  [wn(27), [4, 11, 32], [0, 2.0, 0]],
  [wn(33), [3.5, 9.5, 29], [0, 0.2, 0]],
  [wn(42), [3.5, 8.5, 29], [0, -2.4, 0]],
  [wn(52), [4, 10, 38], [0, -1.6, 0]],
  [T.foot, [6, 22, 125], [0, 15, 0]],
  [wn(68), [6, 22, 125], [0, 15, 0]],
  [wn(72), [4, 12, 46], [0, 3, 0]],
  [RELEASE, [3.5, 9.5, 31], [0, 0.2, 0]],
  [HIT + 0.35, [3.5, 8.5, 31], [0, -2.8, 0]],
  [T.movies, [3.8, 9, 34], [0, -2.4, 0]],
];
export const underCam = (t: number): CamK => {
  const xs = UK.map((k) => k[0]);
  return { pos: v3(t, xs, UK.map((k) => k[1])), look: v3(t, xs, UK.map((k) => k[2])), fov: 32 };
};
const projCam = new THREE.PerspectiveCamera(32, 1080 / 1920, 0.1, 5000);
const proj = (c: CamK, p: [number, number, number]) => {
  projCam.fov = c.fov;
  projCam.position.set(...c.pos);
  projCam.lookAt(...c.look);
  projCam.updateProjectionMatrix();
  projCam.updateMatrixWorld();
  const v = new THREE.Vector3(...p).project(projCam);
  return { x: (v.x + 1) * 540, y: (1 - v.y) * 960 };
};

// which part is selected when (seconds)
const SEL: [keyof Sel, number, number, string][] = [
  ["case", wn(17), wn(27), "PLASTIC CASE"],
  ["plate", wn(29), wn(33), "PRESSURE PLATE"],
  ["spring", wn(36), wn(39), "SPRING"],
  ["pin", wn(39), wn(42), "FIRING PIN"],
  ["det", wn(46), wn(49), "DETONATOR"],
  ["boost", wn(50), wn(52), "BOOSTER"],
  ["charge", wn(53), T.foot, "MAIN CHARGE"],
  ["plate", wn(68), wn(73), "PLATE SINKS"],
  ["pin", wn(75), wn(78), "PIN RELEASED"],
  ["det", wn(79), T.movies, "DETONATOR"],
];
const selAt = (t: number): Sel => {
  const o: Sel = {};
  for (const [k, a, b] of SEL) o[k] = Math.max(o[k] ?? 0, env(t, a, b, 0.3));
  return o;
};
const bootAt = (t: number) => {
  const y = kf(t, [T.foot, T.foot + 0.5, LAND], [70, 40, SURF - 0.4]);
  const x = kf(t, [T.foot, LAND], [5, -4]);
  const pitch = kf(t, [T.foot, LAND - 0.3, LAND, LAND + 0.15], [0.35, 0.15, 0.03, 0]);
  return { x, y, pitch, on: t >= T.foot };
};

const Under: React.FC<{ t: number }> = ({ t }) => {
  const c = underCam(t);
  const b = bootAt(t);
  const press = Math.max(kk(t, LAND, LAND + 0.3) * 0.35, kk(t, wn(69), wn(72)));
  const release = kk(t, RELEASE, RELEASE + 0.1);
  const fire = interpolate(t, [RELEASE + 0.08, HIT], [0, 1], cl);
  const det = t < HIT ? 0 : interpolate(t, [HIT, HIT + 0.08, HIT + 1.2], [0, 1, 0.55], cl);
  const shake = t > LAND ? Math.exp(-(t - LAND) / 0.15) * 0.8 : 0;
  const pos: [number, number, number] = [c.pos[0], c.pos[1] + Math.sin(t * 90) * shake, c.pos[2]];
  const dist = Math.hypot(c.pos[0] - c.look[0], c.pos[1] - c.look[1], c.pos[2] - c.look[2]);
  return (
    <CutWorld box={Math.min(260, Math.max(20, dist * 0.6))}>
      <CameraRig pos={pos} look={c.look} fov={c.fov} near={0.5} far={6000} />
      <MineBuried tw={t} sel={selAt(t)} press={press} release={release} fire={fire} det={det} />
      {b.on && (
        <group position={[b.x, b.y, -4]} rotation={[0, Math.PI / 2, 0]} scale={100}>
          <group rotation={[b.pitch, 0, 0]}><Boot leg={1.0} /></group>
        </group>
      )}
      <Post focus={new THREE.Vector3(...c.look)} range={dist * 0.5} bokeh={kf(dist, [30, 700], [3.5, 1])} ao={Math.max(0.6, dist * 0.02)} aoIntensity={2} bloom={0.5} />
    </CutWorld>
  );
};

const UnderOverlay: React.FC<{ t: number }> = ({ t }) => {
  if (t >= T.movies) return null;
  const c = underCam(t);
  // 2D WW1 soldier standing on the surface, tracked with the 3D camera
  const sx = kf(t, [0, wn(5)], [-95, -45]);
  const feet = proj(c, [sx, SURF, -25]);
  const head = proj(c, [sx, SURF + 175, -25]);
  const hpx = (feet.y - head.y) * (800 / 715);
  const soldierA = 1 - kk(t, T.cut1 + 0.1, wn(11));
  const tags = SEL.map(([k, a, bb, text], i) => {
    const al = env(t, a, bb, 0.3);
    if (al <= 0) return null;
    const p = proj(c, PART_AT[k]);
    const left = p.x > 540;
    return <Tag key={i} sx={p.x} sy={p.y} lx={left ? 300 : 780} ly={Math.max(430, Math.min(1350, p.y - 260))} text={text} a={al} accent={text.includes("RELEASED") ? C.red : C.yellow} size={50} />;
  });
  const depthA = env(t, wn(10), wn(17), 0.3);
  const s0 = proj(c, [-5.2, SURF, 0]), s1 = proj(c, [-5.2, 4.1, 0]);
  return (
    <AbsoluteFill>
      {soldierA > 0 && hpx > 40 && (
        <div style={{ opacity: soldierA }}>
          <Fig x={feet.x} y={feet.y} h={hpx}><Ww1Soldier rifle step={t < wn(5) ? Math.sin(t * 2.2 * Math.PI) : 0} mood={t > wn(5) ? "scared" : "neutral"} look={t > wn(5) ? 0.8 : 0} blink={t % 2.4 < 0.12 ? 1 : 0} height={hpx} /></Fig>
        </div>
      )}
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        {depthA > 0 && (
          <g opacity={depthA}>
            <path d={`M ${s0.x - 30} ${s0.y} H ${s0.x + 10} M ${s1.x - 30} ${s1.y} H ${s1.x + 10} M ${s0.x - 10} ${s0.y} V ${s1.y}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
            <path d={`M ${s0.x - 30} ${s0.y} H ${s0.x + 10} M ${s1.x - 30} ${s1.y} H ${s1.x + 10} M ${s0.x - 10} ${s0.y} V ${s1.y}`} stroke={INK} strokeWidth={3} strokeLinecap="round" />
          </g>
        )}
        <Tag sx={s0.x - 10} sy={(s0.y + s1.y) / 2} lx={300} ly={Math.max(420, (s0.y + s1.y) / 2 - 240)} text="≈ 3 CM UNDER" a={depthA} size={50} />
        {tags}
        <Counter x={540} y={330} value={10} unit=" KG" label="IS ENOUGH" a={env(t, wn(60), wn(68))} size={120} />
        <Burst x={540} y={620} t={t} t0={wn(79)} text="STRIKE!" />
      </svg>
      <Pill text="≈ SIZE OF A TUNA CAN" a={env(t, wn(19), wn(27))} />
    </AbsoluteFill>
  );
};

const Cut3: React.FC<{ t: number }> = ({ t }) => {
  const boost = kk(t, wn(104), wn(104) + 0.3);
  const charge = kk(t, wn(108), wn(109) + 0.3);
  const shock = interpolate(t, [wn(110), wn(118)], [0, 1], cl);
  const xs = [T.cut3, wn(104), wn(108), wn(110), T.blast];
  const pos = v3(t, xs, [[3.5, -2.5, 30], [3.5, -3, 30], [4, -1.5, 36], [5, 4, 60], [6, 10, 90]]);
  const look = v3(t, xs, [[0, -3.4, 0], [0, -3.8, 0], [0, -2, 0], [0, 2, 0], [0, 8, 0]]);
  return (
    <CutWorld box={40}>
      <CameraRig pos={pos} look={look} fov={32} near={0.5} far={6000} />
      <MineBuried tw={t} press={1} release={1} fire={1} det={0.6} boost={boost} charge={charge} shock={shock} sel={{ boost: env(t, wn(103), wn(107), 0.3), charge: env(t, wn(107), wn(110), 0.3) }} />
      <group position={[-4, SURF - 0.4, -4]} rotation={[0, Math.PI / 2, 0]} scale={100}><Boot leg={1.0} /></group>
      <Post focus={new THREE.Vector3(...look)} range={kf(t, [T.cut3, wn(108), T.blast], [15, 20, 45])} bokeh={4} ao={0.6} aoIntensity={2} bloom={0.8} />
    </CutWorld>
  );
};

const BLASTS = wn(125) + 0.3;
const Blast: React.FC<{ t: number }> = ({ t }) => {
  const bt = t - BLASTS;
  const gone = bt > 0.07;
  const flash = interpolate(bt, [0, 0.08, 1.2], [0, 1, 0], cl);
  const sh = bt > 0 ? Math.exp(-bt / 0.5) * 0.05 : 0;
  return (
    <>
      <Field />
      <Sun dist={6} box={2.5} />
      <pointLight position={[0, 0.3, 0.4]} intensity={80 * flash} color="#ff9a3c" distance={8} />
      <CameraRig pos={[kf(t, [T.blast, BLASTS], [0.42, 1.4]) + Math.sin(t * 80) * sh, kf(t, [T.blast, BLASTS], [0.16, 0.55]) + Math.cos(t * 95) * sh, kf(t, [T.blast, BLASTS], [1.75, 4.6])]} look={[0, kf(t, [T.blast, BLASTS], [0.09, 1.1]), 0]} fov={40} />
      {!gone && <MineTop press={1} />}
      {!gone && <group position={[0, 0.02, 0.005]} rotation={[0, Math.PI / 2, 0]}><Boot leg={1.0} /></group>}
      {!gone && <group position={[-0.13, groundH(-0.13, -0.27), -0.27]} rotation={[0, Math.PI / 2 + 0.18, 0]}><Boot leg={1.0} /></group>}
      <BlastM t={bt} />
      {gone && <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, 0]}><circleGeometry args={[0.2, 48]} /><meshStandardMaterial color="#2a1f16" roughness={1} /></mesh>}
      <Post focus={new THREE.Vector3(0, 0.6, 0)} range={3} bokeh={2} ao={0.15} bloom={0.45} />
    </>
  );
};

// ── stills used under the 2D scenes (rendered once to public/hybrid/) ────────
export const Hybrid2StillField: React.FC = () => {
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill>
      <ThreeCanvas width={width} height={height} shadows="soft" gl={{ antialias: false }}>
        <Field />
        <Sun dist={8} box={4} target={[0, 0, -1]} />
        <CameraRig pos={[0.25, 1.05, 3.2]} look={[0, 0.35, -1.5]} fov={48} />
        <MineTop />
        <Post focus={new THREE.Vector3(0, 0.1, 0)} range={2.5} bokeh={2} ao={0.2} />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
export const Hybrid2StillCut: React.FC = () => {
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill>
      <ThreeCanvas width={width} height={height} shadows="soft" gl={{ antialias: false }}>
        <CutWorld box={40}>
          <CameraRig pos={[4, 11, 48]} look={[0, 0, 0]} fov={32} near={0.5} far={6000} />
          <MineBuried tw={0} />
          <Post focus={new THREE.Vector3(0, 0, 0)} range={25} bokeh={3} ao={0.6} aoIntensity={2} />
        </CutWorld>
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
const FIELD = "hybrid/field2.png", CUT = "hybrid/cut2.png";
const MINE_XY = { x: 488, y: 1320 }; // where the buried mine sits in field.png (set after the still is rendered)

// ── 2D overlays ───────────────────────────────────────────────────────────────
const Pill: React.FC<{ text: string; a: number; y?: number; color?: string }> = ({ text, a, y = 250, color = C.yellow }) => a <= 0 ? null : (
  <div style={{ position: "absolute", top: y, width: "100%", textAlign: "center", opacity: a, transform: `translateY(${(1 - a) * 20}px)` }}>
    <span style={{ fontFamily: FONT_EN, fontSize: 60, color: "#fff", letterSpacing: 4, background: "rgba(11,18,32,0.75)", padding: "10px 28px", borderRadius: 14, border: `3px solid ${color}` }}>{text}</span>
  </div>
);
const Still: React.FC<{ src: string; z?: number; blur?: number; dim?: number; sepia?: number; fx?: number; fy?: number }> = ({ src, z = 1, blur = 0, dim = 0, sepia = 0, fx = 540, fy = 960 }) => (
  <AbsoluteFill style={{ overflow: "hidden" }}>
    <Img src={staticFile(src)} style={{ width: 1080, height: 1920, transformOrigin: `${fx}px ${fy}px`, transform: `scale(${z})`, filter: `blur(${blur}px) brightness(${1 - dim}) sepia(${sepia})` }} />
  </AbsoluteFill>
);
const Fig: React.FC<{ x: number; y: number; h: number; children: React.ReactNode; flip?: boolean }> = ({ x, y, h, children, flip }) => (
  <div style={{ position: "absolute", left: x - h / 4, top: y - h * 0.9625, width: h / 2, height: h, transform: flip ? "scaleX(-1)" : undefined }}>{children}</div>
);

const Movies2D: React.FC<{ t: number }> = ({ t }) => {
  const stamp = kk(t, wn(86), wn(86) + 0.25);
  const myth = 1 - kk(t, wn(86) + 0.6, wn(86) + 0.9) * 0.4;
  return (
    <AbsoluteFill style={{ background: "#0d0b09" }}>
      {/* film frame */}
      <div style={{ position: "absolute", left: 90, top: 330, width: 900, height: 1180, overflow: "hidden", borderRadius: 18, border: "6px solid #222" }}>
        <div style={{ position: "absolute", left: -90, top: -330 }}><Still src={FIELD} sepia={0.85} dim={0.1} blur={1} z={1.05} /></div>
        <AbsoluteFill style={{ background: "radial-gradient(ellipse, rgba(0,0,0,0) 50%, rgba(0,0,0,0.6) 100%)" }} />
        <div style={{ position: "absolute", left: 450 - 290, top: 1180 - 1120 }}><Ww1Soldier mood="scared" look={Math.sin(t * 3) * 0.6} blink={t % 2 < 0.1 ? 1 : 0} height={1120} /></div>
        <svg width={900} height={1180} style={{ position: "absolute", left: 0, top: 0 }}>
          <g opacity={kk(t, T.movies + 0.4, T.movies + 0.6) * myth}>
            <path d="M 560 860 C 600 800 700 800 740 860 C 790 900 740 980 680 960 L 640 1000 L 640 960 C 580 960 520 920 560 860 Z" fill="#fff" stroke={INK} strokeWidth={5} />
            <text x={655} y={905} textAnchor="middle" fontFamily={FONT_EN} fontSize={54} fill={INK}>CLICK!</text>
          </g>
        </svg>
      </div>
      {/* sprocket holes */}
      {[50, 1030].map((x) => Array.from({ length: 14 }, (_, i) => <div key={`${x}${i}`} style={{ position: "absolute", left: x - 20, top: 330 + i * 86, width: 40, height: 50, borderRadius: 8, background: "#2a2622" }} />))}
      <Pill text="IN THE MOVIES" a={kk(t, T.movies, T.movies + 0.25)} y={210} />
      {stamp > 0 && (
        <div style={{ position: "absolute", left: 0, width: 1080, top: 760, textAlign: "center", opacity: stamp, transform: `rotate(-12deg) scale(${1.6 - stamp * 0.6})` }}>
          <span style={{ fontFamily: FONT_EN, fontSize: 210, color: C.red, border: `14px solid ${C.red}`, padding: "0 40px", borderRadius: 24, letterSpacing: 10 }}>MYTH</span>
        </div>
      )}
      <Badge x={540} y={1400} text="MOST FIRE THE MOMENT THEY'RE PRESSED" a={kk(t, wn(88), wn(88) + 0.3)} size={44} bg={C.red} />
    </AbsoluteFill>
  );
};

const Sound2D: React.FC<{ t: number }> = ({ t }) => {
  const s = wn(144);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920}>
        {[0, 1, 2, 3].map((i) => {
          const p = interpolate(t, [s + i * 0.18, s + i * 0.18 + 1.2], [0, 1], cl);
          return p > 0 && p < 1 ? <circle key={i} cx={540} cy={900} r={60 + p * 620} fill="none" stroke="#fff" strokeWidth={14 * (1 - p)} opacity={1 - p} /> : null;
        })}
      </svg>
      <Burst x={540} y={900} t={t} t0={s + 0.05} text="BOOM" color="#fff" size={150} />
      <Pill text="THE SOUND COMES LAST" a={env(t, T.sound + 0.1, T.decades)} y={300} />
    </AbsoluteFill>
  );
};

const Decades2D: React.FC<{ t: number }> = ({ t }) => {
  const years = Math.round(interpolate(t, [wn(150), wn(157)], [0, 60], { ...cl, easing: ease }));
  const age = kk(t, wn(150), wn(157));
  return (
    <AbsoluteFill>
      <Still src={CUT} z={interpolate(t, [T.decades, T.treaty], [1.0, 1.12])} sepia={age * 0.45} dim={age * 0.15} />
      <AbsoluteFill style={{ background: `rgba(60,40,20,${age * 0.18})` }} />
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <Counter x={540} y={330} value={years} unit="+ YEARS" label="STILL LIVE" a={kk(t, wn(148), wn(149))} size={110} />
      </svg>
    </AbsoluteFill>
  );
};

const SIGN = (i: number) => `M ${120 + (i % 3) * 230} ${760 + Math.floor(i / 3) * 120} c 20 -30 40 30 60 0 s 40 -30 60 10 s 40 20 70 -20`;
const Treaty2D: React.FC<{ t: number }> = ({ t }) => {
  const n = Math.round(interpolate(t, [wn(162), wn(169)], [0, 122], { ...cl, easing: ease }));
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 35%, #2e4c7a, #101a2e)" }}>
      <svg width={1080} height={1920}>
        <g transform={`translate(0 ${(1 - kk(t, T.treaty, T.treaty + 0.4)) * 80})`} opacity={kk(t, T.treaty, T.treaty + 0.3)}>
          <rect x={100} y={420} width={880} height={1000} rx={14} fill="#f3ead2" stroke={INK} strokeWidth={6} />
          <text x={540} y={530} textAnchor="middle" fontFamily={FONT_EN} fontSize={64} fill={INK}>MINE BAN TREATY</text>
          <text x={540} y={600} textAnchor="middle" fontFamily={FONT_EN} fontSize={44} fill="#6a5a40">OTTAWA · 1997</text>
          {Array.from({ length: 4 }, (_, i) => <path key={i} d={`M 170 ${660 + i * 26} H 910`} stroke="#c9bc9c" strokeWidth={6} />)}
          {Array.from({ length: 15 }, (_, i) => {
            const p = interpolate(t, [wn(162) + i * 0.22, wn(162) + i * 0.22 + 0.3], [0, 1], cl);
            return p > 0 ? <path key={i} d={SIGN(i)} stroke={["#1b3a7a", "#2a2a2a", "#7a1b1b"][i % 3]} strokeWidth={5} fill="none" strokeDasharray={400} strokeDashoffset={400 * (1 - p)} strokeLinecap="round" /> : null;
          })}
        </g>
        <Counter x={540} y={300} value={n} unit=" COUNTRIES" label="SIGNED" a={kk(t, wn(161), wn(162))} size={100} />
      </svg>
    </AbsoluteFill>
  );
};

const Hurt2D: React.FC<{ t: number }> = ({ t }) => {
  const a = kk(t, T.hurt, T.hurt + 0.3);
  return (
    <AbsoluteFill>
      <Still src={FIELD} z={interpolate(t, [T.hurt, T.civ], [1.12, 1.2])} dim={0.25} fy={MINE_XY.y} />
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <g transform={`translate(760 ${1150 + (1 - a) * 60})`} opacity={a}>
          <rect x={-8} y={0} width={16} height={330} fill="#7a5a3a" stroke={INK} strokeWidth={4} />
          <path d="M 0 -170 L 150 90 L -150 90 Z" fill="#d8262b" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <text x={0} y={30} textAnchor="middle" fontFamily={FONT_EN} fontSize={46} fill="#fff">DANGER</text>
          <text x={0} y={76} textAnchor="middle" fontFamily={FONT_EN} fontSize={40} fill="#fff">MINES</text>
        </g>
      </svg>
      <Pill text="THOUSANDS HURT EVERY YEAR" a={kk(t, wn(179), wn(180))} y={300} color={C.red} />
    </AbsoluteFill>
  );
};

const Civ2D: React.FC<{ t: number }> = ({ t }) => {
  const a = (i: number) => kk(t, T.civ + i * 0.15, T.civ + i * 0.15 + 0.3);
  return (
    <AbsoluteFill>
      <Still src={FIELD} z={1.2} dim={0.3} fy={MINE_XY.y} />
      <Fig x={300} y={1420 + (1 - a(0)) * 40} h={760}><AfghanCivilian kind="man" mood="neutral" height={760} /></Fig>
      <Fig x={560} y={1440 + (1 - a(1)) * 40} h={560}><AfghanCivilian kind="boy" seed={1} mood="neutral" height={560} /></Fig>
      <Fig x={800} y={1420 + (1 - a(2)) * 40} h={740}><AfghanCivilian kind="woman" seed={2} mood="neutral" height={740} /></Fig>
      <Badge x={540} y={330} text="MOST ARE CIVILIANS" a={kk(t, wn(185), wn(186))} size={64} bg={C.red} />
    </AbsoluteFill>
  );
};

// ── 3D overlays (labels on top of the canvases) ───────────────────────────────
const Overlay: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill>
    {/* cut 3 */}
    <svg width={1080} height={1920} style={{ position: "absolute" }}>
      <Timer t={t} keys={[[wn(96), 0], [wn(109), 0.001]]} ms label="< 1/1000 SECOND" a={env(t, wn(96), wn(110))} />
      <SlowMo a={env(t, wn(110), wn(119))} factor="1000×" />
      <Counter x={540} y={330} value={7} unit=" KM/S" label="DETONATION" a={env(t, wn(114), wn(119))} size={110} />
      <Counter x={540} y={330} value={20} unit="×" label="FASTER THAN SOUND" a={env(t, wn(119), T.blast)} size={120} />
    </svg>
    <Pill text="BOOSTER" a={env(t, wn(104), wn(107))} y={560} />
    <Pill text="MAIN CHARGE" a={env(t, wn(107), wn(110))} y={560} />
    {/* blast */}
    <Pill text="SOIL · STONES · CASING" a={env(t, wn(126), wn(133))} />
    <Pill text="STRAIGHT UP" a={env(t, wn(133), wn(137))} color={C.red} />
  </AbsoluteFill>
);

// ── composition ───────────────────────────────────────────────────────────────
const Shot3D: React.FC<{ a: number; b: number; fadeIn?: number; render: (t: number) => React.ReactNode }> = ({ a, b, fadeIn = 0, render }) => {
  const { width, height } = useVideoConfig();
  const from = Math.round(a * FPS), dur = Math.round(b * FPS) - from;
  return (
    <Sequence from={from} durationInFrames={dur}>
      <Inner from={from} fadeIn={fadeIn}>{(t) => (
        <ThreeCanvas width={width} height={height} shadows="soft" gl={{ antialias: false }}>{render(t)}</ThreeCanvas>
      )}</Inner>
    </Sequence>
  );
};
const Inner: React.FC<{ from: number; fadeIn: number; children: (t: number) => React.ReactNode }> = ({ from, fadeIn, children }) => {
  const f = useCurrentFrame();
  const t = (from + f) / FPS;
  return <AbsoluteFill style={{ opacity: fadeIn ? kk(f, 0, fadeIn) : 1 }}>{children(t)}</AbsoluteFill>;
};
const Shot2D: React.FC<{ a: number; b: number; render: (t: number) => React.ReactNode }> = ({ a, b, render }) => {
  const from = Math.round(a * FPS), dur = Math.round(b * FPS) - from;
  return (
    <Sequence from={from} durationInFrames={dur}>
      <Inner from={from} fadeIn={0}>{render}</Inner>
    </Sequence>
  );
};

export const MineHybrid2: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const black = env(t, wn(136), T.sound + 0.05, 0.6);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Shot3D a={0} b={T.movies} render={(t) => <Under t={t} />} />
      <Shot2D a={T.movies} b={T.cut3} render={(t) => <Movies2D t={t} />} />
      <Shot3D a={T.cut3} b={T.blast} render={(t) => <Cut3 t={t} />} />
      <Shot3D a={T.blast} b={T.sound} render={(t) => <Blast t={t} />} />
      <AbsoluteFill style={{ background: "#fff3dc", opacity: interpolate(t, [BLASTS, BLASTS + 0.06, BLASTS + 0.45], [0, 0.9, 0], cl) }} />
      <AbsoluteFill style={{ background: "#000", opacity: black }} />
      <Shot2D a={T.sound} b={T.decades} render={(t) => <Sound2D t={t} />} />
      <Shot2D a={T.decades} b={T.treaty} render={(t) => <Decades2D t={t} />} />
      <Shot2D a={T.treaty} b={T.hurt} render={(t) => <Treaty2D t={t} />} />
      <Shot2D a={T.hurt} b={T.civ} render={(t) => <Hurt2D t={t} />} />
      <Shot2D a={T.civ} b={T.end} render={(t) => <Civ2D t={t} />} />
      <UnderOverlay t={t} />
      <Overlay t={t} />
      <Captions t={t} chunks={CHUNKS} />
      <Audio src={staticFile("vo-mine/narration.mp3")} />
    </AbsoluteFill>
  );
};
