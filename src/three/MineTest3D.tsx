// 3D test: cutaway pressure mine, camera orbits, plate presses, spring compresses, pin drops.
// Real 3D (three.js via @remotion/three): lights, shadows, metal materials.
import React, { useLayoutEffect, useMemo } from "react";
import { useThree } from "@react-three/fiber";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import * as THREE from "three";
import { FONT_EN } from "../fonts";

export const MINE3D_FRAMES = 150;
const ease = Easing.bezier(0.45, 0, 0.25, 1);
const k = (f: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(f, [a, b], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });

const CUT_START = Math.PI / 4; // the removed 90° wedge faces the camera (+z)
const CUT_LEN = Math.PI * 1.5;

/** a lathe body cut open, with both cut faces capped */
const CutBody: React.FC<{ pts: [number, number][]; color: string; metal?: number; rough?: number; y?: number }> = ({ pts, color, metal = 0.2, rough = 0.6, y = 0 }) => {
  const { lathe, cap } = useMemo(() => {
    const v = pts.map(([x, yy]) => new THREE.Vector2(x, yy));
    const lathe = new THREE.LatheGeometry([...v, v[0]], 96, CUT_START, CUT_LEN);
    const shape = new THREE.Shape(v);
    return { lathe, cap: new THREE.ShapeGeometry(shape) };
  }, [pts]);
  const mat = <meshStandardMaterial color={color} metalness={metal} roughness={rough} side={THREE.DoubleSide} />;
  const capMat = <meshStandardMaterial color={color} metalness={metal * 0.5} roughness={Math.min(1, rough + 0.15)} side={THREE.DoubleSide} />;
  return (
    <group position={[0, y, 0]}>
      <mesh geometry={lathe} castShadow receiveShadow>{mat}</mesh>
      <mesh geometry={cap} rotation={[0, CUT_START - Math.PI / 2, 0]} receiveShadow>{capMat}</mesh>
      <mesh geometry={cap} rotation={[0, CUT_START + CUT_LEN - Math.PI / 2, 0]} receiveShadow>{capMat}</mesh>
    </group>
  );
};

const Spring: React.FC<{ y0: number; h: number; r: number }> = ({ y0, h, r }) => {
  const geo = useMemo(() => {
    const turns = 5, pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 400; i++) {
      const t = i / 400, a = t * turns * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * r, y0 + t * h, Math.sin(a) * r));
    }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 400, 0.03, 10, false);
  }, [y0, h, r]);
  return <mesh geometry={geo} castShadow><meshStandardMaterial color="#d9a521" metalness={0.9} roughness={0.25} /></mesh>;
};

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  // timeline
  const press = k(f, 30, 60); // boot weight pushes the plate down
  const release = k(f, 84, 90); // latch lets go: pin snaps down
  const flash = interpolate(f, [90, 94, 120], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const plateY = -0.1 * press;
  const pinY = -0.16 * release; // latch lets go, pin tip hits the detonator
  const springBot = pinY + 0.285, springTop = 0.62 + plateY;

  // camera orbit around the open wedge
  const ang = interpolate(f, [0, MINE3D_FRAMES], [-0.75, 0.55]);
  const dist = interpolate(f, [0, MINE3D_FRAMES], [8.2, 6.4], { easing: ease });
  const camY = interpolate(f, [0, MINE3D_FRAMES], [3.6, 2.2]);

  return (
    <>
      <color attach="background" args={["#0b1220"]} />
      <fog attach="fog" args={["#0b1220", 7, 14]} />
      <CameraRig x={Math.sin(ang) * dist} y={camY} z={Math.cos(ang) * dist} />
      <ambientLight intensity={0.35} />
      <hemisphereLight args={["#bcd4ff", "#3a2a1a", 0.45]} />
      <directionalLight position={[3, 6, 4]} intensity={2.2} castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-left={-3} shadow-camera-right={3} shadow-camera-top={3} shadow-camera-bottom={-3} />
      <pointLight position={[-3, 2, 3]} intensity={6} color="#5fb7ff" distance={10} />
      <pointLight position={[0, -0.3, 0.6]} intensity={14 * flash} color="#ff9a3c" distance={4} />

      {/* soil */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.9, 0]} receiveShadow>
        <circleGeometry args={[6, 64]} />
        <meshStandardMaterial color="#4a3a2a" roughness={1} />
      </mesh>

      <group position={[0, -0.2, 0]}>
        {/* casing: thick wall, open top */}
        <CutBody color="#3f6b3a" metal={0.35} rough={0.55} pts={[[0.95, -0.7], [1.1, -0.7], [1.1, 0.66], [0.95, 0.66]]} />
        <CutBody color="#3f6b3a" metal={0.35} rough={0.55} pts={[[0.001, -0.7], [1.1, -0.7], [1.1, -0.6], [0.001, -0.6]]} />
        {/* explosive charge */}
        <CutBody color="#e07b28" rough={0.85} pts={[[0.12, -0.6], [0.95, -0.6], [0.95, -0.15], [0.12, -0.15]]} />
        {/* detonator */}
        <mesh position={[0, -0.45, 0]} castShadow>
          <cylinderGeometry args={[0.11, 0.11, 0.3, 32]} />
          <meshStandardMaterial color="#b9c2cc" metalness={0.8} roughness={0.3} emissive="#ff7a1a" emissiveIntensity={flash * 3} />
        </mesh>
        {/* pressure plate */}
        <group position={[0, plateY, 0]}>
          <CutBody color="#5a8a52" metal={0.4} rough={0.45} pts={[[0.001, 0.62], [0.92, 0.62], [0.92, 0.7], [0.6, 0.76], [0.001, 0.78]]} />
        </group>
        {/* spring */}
        <Spring y0={springBot} h={springTop - springBot} r={0.2} />
        {/* firing pin */}
        <group position={[0, pinY, 0]}>
          <mesh position={[0, 0.12, 0]} castShadow>
            <cylinderGeometry args={[0.05, 0.05, 0.24, 24]} />
            <meshStandardMaterial color="#f2c14e" metalness={0.55} roughness={0.3} emissive="#6b4a00" emissiveIntensity={0.4} />
          </mesh>
          <mesh position={[0, -0.08, 0]} rotation={[Math.PI, 0, 0]} castShadow>
            <coneGeometry args={[0.07, 0.14, 24]} />
            <meshStandardMaterial color="#f2c14e" metalness={0.55} roughness={0.3} emissive="#6b4a00" emissiveIntensity={0.4} />
          </mesh>
          <mesh position={[0, 0.26, 0]} castShadow>
            <cylinderGeometry args={[0.22, 0.22, 0.05, 32]} />
            <meshStandardMaterial color="#c9ced6" metalness={0.9} roughness={0.25} />
          </mesh>
        </group>
      </group>
    </>
  );
};

const CameraRig: React.FC<{ x: number; y: number; z: number }> = ({ x, y, z }) => {
  const camera = useThree((st) => st.camera);
  useLayoutEffect(() => {
    camera.position.set(x, y, z);
    camera.lookAt(0, -0.1, 0);
    camera.updateProjectionMatrix();
  }, [camera, x, y, z]);
  return null;
};

const Label: React.FC<{ text: string; y: number; a: number }> = ({ text, y, a }) => (
  <div style={{ position: "absolute", top: y, width: "100%", textAlign: "center", opacity: a, transform: `translateY(${(1 - a) * 20}px)` }}>
    <span style={{ fontFamily: FONT_EN, fontSize: 64, color: "#fff", letterSpacing: 4, background: "rgba(11,18,32,0.75)", padding: "10px 28px", borderRadius: 14, border: "3px solid #ffcc33" }}>{text}</span>
  </div>
);

export const MineTest3D: React.FC = () => {
  const { width, height } = useVideoConfig();
  const f = useCurrentFrame();
  const lab = (a: number, b: number) => Math.min(k(f, a, a + 8), 1 - k(f, b, b + 8));
  return (
    <AbsoluteFill style={{ backgroundColor: "#0b1220" }}>
      <ThreeCanvas width={width} height={height} shadows camera={{ fov: 38, position: [0, 2, 5] }}>
        <Scene />
      </ThreeCanvas>
      <Label text="PRESSURE PLATE" y={260} a={lab(10, 52)} />
      <Label text="SPRING + FIRING PIN" y={260} a={lab(60, 96)} />
      <Label text="DETONATOR" y={260} a={lab(100, 150)} />
    </AbsoluteFill>
  );
};
