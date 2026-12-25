// "Pressure-release mine", 3D, first 15 s: step on → cutaway mechanism → standing still → walking.
// three.js + postprocessing (AO, DOF, bloom, ACES, grain). Render with --gl=swangle on this server.
import React, { useMemo } from "react";
import { AbsoluteFill, Easing, interpolate, random, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import * as THREE from "three";
import { FONT_EN } from "../fonts";
import { CameraRig, Clouds, Post, SkyEnv, SUN } from "./look";
import { Boot, Fence, Ground, groundH, Legs, MineTop } from "./props";
import { MineCut } from "./cutaway";

export const MINE3D_REF_FRAMES = 450;
const ease = Easing.bezier(0.45, 0, 0.25, 1);
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const k = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], { ...cl, easing: ease });
const kf = (f: number, xs: number[], ys: number[]) => interpolate(f, xs, ys, { ...cl, easing: ease });
const v3 = (f: number, xs: number[], ys: [number, number, number][]) =>
  [0, 1, 2].map((i) => kf(f, xs, ys.map((y) => y[i]))) as [number, number, number];

// shot windows (global frames)
const A = [0, 92], B = [78, 305], C = [295, 350], D = [340, 450];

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
  return (
    <>
      <primitive object={light} />
      <primitive object={light.target} />
    </>
  );
};

const World: React.FC = () => (
  <>
    <SkyEnv envIntensity={0.55} />
    <fog attach="fog" args={["#d9e8f5", 10, 90]} />
    <hemisphereLight args={["#cfe2ff", "#6b5a48", 0.2]} />
    <Clouds dist={900} y={60} n={10} />
    <Ground />
    <Fence from={[-5, -2.6]} to={[5, -3.4]} posts={7} />
    <Fence from={[-6, -7]} to={[6, -6]} posts={8} />
  </>
);

/** A: boot comes down onto the buried mine, ground-level camera */
const ShotA: React.FC = () => {
  const f = useCurrentFrame();
  const land = 44;
  const st = k(f, 0, land);
  const bx = kf(f, [0, land], [0.34, 0.0]);
  const by = kf(f, [0, 22, land], [0.17, 0.1, 0.02]);
  const pitch = kf(f, [0, 34, land, land + 4], [0.4, 0.18, 0.04, 0]);
  const press = k(f, land, land + 8);
  const shake = f > land ? Math.exp(-(f - land) / 5) * 0.0025 : 0;
  const cam = v3(f, [0, 92], [[0.42, 0.16, 1.75], [0.3, 0.13, 1.4]]);
  cam[1] += Math.sin(f * 3.1) * shake;
  return (
    <>
      <World />
      <Sun dist={4} box={0.7} />
      <CameraRig pos={cam} look={[-0.02, 0.09, -0.02]} fov={30} />
      <MineTop press={press} />
      <group position={[bx, by, 0.005]} rotation={[0, Math.PI / 2 + 0.05 * (1 - st), 0]}>
        <group rotation={[pitch, 0, 0]}><Boot leg={1.0} /></group>
      </group>
      <group position={[-0.13, groundH(-0.13, -0.27), -0.27]} rotation={[0, Math.PI / 2 + 0.18, 0]}>
        <Boot leg={1.0} />
      </group>
      <Post focus={new THREE.Vector3(0, 0.05, 0)} range={0.3} bokeh={5} ao={0.06} />
    </>
  );
};

/** B: cutaway, camera flies into the mechanism */
const ShotB: React.FC = () => {
  const f = useCurrentFrame();
  const press = k(f, 26, 56);
  const lock = k(f, 58, 66);
  const cock = k(f, 105, 150);
  const glow = f > 170 ? 0.35 + 0.3 * Math.sin((f - 170) * 0.22) : 0;
  const xs = [0, 45, 95, 150, 227];
  const pos = v3(f, xs, [[4, 3, 30], [2.6, 2.4, 19], [1.6, 2.5, 10.5], [1.1, 0.3, 9.5], [0.8, -2.2, 9]]);
  const look = v3(f, xs, [[0, -1, 0], [0, 0.6, 0], [0, 2.0, 0], [0, 0.1, 0], [0, -2.3, 0]]);
  return (
    <>
      <SkyEnv envIntensity={0.6} />
      <fog attach="fog" args={["#d9e8f5", 300, 1400]} />
      <hemisphereLight args={["#d6e6ff", "#5b4a3a", 0.25]} />
      <Clouds dist={1100} y={30} n={10} />
      <Sun dist={60} box={16} intensity={2.6} target={[0, -1, 0]} />
      <pointLight position={[0, 1, 7]} intensity={12} distance={30} color="#fff4e6" />
      <CameraRig pos={pos} look={look} fov={32} near={0.1} far={4000} />
      <MineCut press={press} lock={lock} cock={cock} glow={glow} />
      <Post focus={new THREE.Vector3(...look)} range={kf(f, [0, 95, 227], [16, 5, 4])} bokeh={4} ao={0.6} aoIntensity={2} bloom={0.5} />
    </>
  );
};

/** C: boot planted on the mine, close and still; dust in the air */
const ShotC: React.FC = () => {
  const f = useCurrentFrame();
  const ang = kf(f, [0, 55], [-0.55, -0.85]);
  const d = kf(f, [0, 55], [0.72, 0.62]);
  const dust = useMemo(() => Array.from({ length: 70 }, (_, i) => ({ x: (random(`dx${i}`) - 0.5) * 0.5, y: random(`dy${i}`) * 0.3, z: (random(`dz${i}`) - 0.5) * 0.4, s: 0.00025 + random(`ds${i}`) * 0.0006, v: 0.2 + random(`dv${i}`) })), []);
  return (
    <>
      <World />
      <Sun dist={4} box={0.7} />
      <CameraRig pos={[Math.sin(ang) * d, 0.045, Math.cos(ang) * d]} look={[0, 0.07, 0]} fov={34} />
      <MineTop press={1} />
      <group position={[0, 0.02, 0.005]} rotation={[0, Math.PI / 2, 0]}><Boot leg={1.0} /></group>
      {dust.map((p, i) => (
        <mesh key={i} position={[p.x + Math.sin(f * 0.03 * p.v + i) * 0.01, p.y + f * 0.0002 * p.v, p.z]}>
          <sphereGeometry args={[p.s, 6, 4]} />
          <meshBasicMaterial color="#fff6e0" transparent opacity={0.35} />
        </mesh>
      ))}
      <Post focus={new THREE.Vector3(0, 0.05, 0)} range={0.2} bokeh={6} ao={0.06} />
    </>
  );
};

/** D: legs walk toward the camera between the wire */
const ShotD: React.FC = () => {
  const f = useCurrentFrame();
  const dist = interpolate(f, [0, 110], [0, 2.05], cl);
  const z0 = -3.1;
  const camZ = kf(f, [0, 110], [0.55, 0.85]);
  return (
    <>
      <World />
      <Fence from={[-1.4, -14]} to={[-1.2, 1.5]} posts={9} />
      <Fence from={[1.7, -14]} to={[1.5, 1.5]} posts={9} />
      <Sun dist={8} box={4} target={[0, 0, -2]} />
      <CameraRig pos={[0.3, 0.1, camZ]} look={[0.05, 0.16, -1.6]} fov={22} />
      <group position={[0, 0, z0]}><Legs dist={dist} /></group>
      <Post focus={new THREE.Vector3(0, 0.2, z0 + dist)} range={0.8} bokeh={5} ao={0.2} />
    </>
  );
};

const Label: React.FC<{ text: string; a: number }> = ({ text, a }) => (
  <div style={{ position: "absolute", top: 250, width: "100%", textAlign: "center", opacity: a, transform: `translateY(${(1 - a) * 20}px)` }}>
    <span style={{ fontFamily: FONT_EN, fontSize: 62, color: "#fff", letterSpacing: 4, background: "rgba(11,18,32,0.72)", padding: "10px 28px", borderRadius: 14, border: "3px solid #ffcc33" }}>{text}</span>
  </div>
);

const Shot: React.FC<{ win: number[]; fadeIn?: number; children: React.ReactNode }> = ({ win, fadeIn = 0, children }) => {
  const { width, height } = useVideoConfig();
  const f = useCurrentFrame();
  return (
    <Sequence from={win[0]} durationInFrames={win[1] - win[0]}>
      <AbsoluteFill style={{ opacity: fadeIn ? k(f, win[0], win[0] + fadeIn) : 1 }}>
        <ThreeCanvas width={width} height={height} shadows="soft" gl={{ antialias: false, powerPreference: "high-performance" }}>
          {children}
        </ThreeCanvas>
      </AbsoluteFill>
    </Sequence>
  );
};

export const Mine3DRef: React.FC = () => {
  const f = useCurrentFrame();
  const lab = (a: number, b: number) => Math.min(k(f, a, a + 8), 1 - k(f, b, b + 8));
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Shot win={A}><ShotA /></Shot>
      <Shot win={B} fadeIn={12}><ShotB /></Shot>
      <Shot win={C} fadeIn={10}><ShotC /></Shot>
      <Shot win={D} fadeIn={10}><ShotD /></Shot>
      <Label text="PRESSURE PLATE" a={lab(B[0] + 28, B[0] + 95)} />
      <Label text="SPRING" a={lab(B[0] + 108, B[0] + 160)} />
      <Label text="FIRING PIN" a={lab(B[0] + 170, B[1] - 8)} />
    </AbsoluteFill>
  );
};
