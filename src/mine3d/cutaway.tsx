// Cutaway of the mine in the ground (front half removed). Units: centimetres.
import React, { useMemo } from "react";
import * as THREE from "three";
import { useGravel, useSection } from "./look";

/** lathe body with the front half (+z) removed; cut faces capped */
const Half: React.FC<{ pts: [number, number][]; color: string; cut?: string; metal?: number; rough?: number; emissive?: string; glow?: number }> = ({ pts, color, cut, metal = 0.1, rough = 0.5, emissive = "#000000", glow = 0 }) => {
  const { lathe, cap } = useMemo(() => {
    const v = pts.map(([x, y]) => new THREE.Vector2(x, y));
    return { lathe: new THREE.LatheGeometry([...v, v[0]], 128, Math.PI / 2, Math.PI), cap: new THREE.ShapeGeometry(new THREE.Shape(v)) };
  }, [pts]);
  const capMat = <meshStandardMaterial color={cut ?? color} metalness={metal * 0.6} roughness={Math.min(1, rough + 0.1)} side={THREE.DoubleSide} emissive={emissive} emissiveIntensity={glow} />;
  return (
    <group>
      <mesh geometry={lathe} castShadow receiveShadow><meshStandardMaterial color={color} metalness={metal} roughness={rough} side={THREE.DoubleSide} emissive={emissive} emissiveIntensity={glow} /></mesh>
      <mesh geometry={cap} receiveShadow>{capMat}</mesh>
      <mesh geometry={cap} rotation={[0, Math.PI, 0]} receiveShadow>{capMat}</mesh>
    </group>
  );
};

const Coil: React.FC<{ y0: number; y1: number; r: number; wire: number; turns: number; color?: string }> = ({ y0, y1, r, wire, turns, color = "#d9a63a" }) => {
  const geo = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const n = turns * 48;
    for (let i = 0; i <= n; i++) {
      const t = i / n, a = t * turns * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * r, y0 + t * (y1 - y0), Math.sin(a) * r));
    }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n * 2, wire, 10, false);
  }, [y0, y1, r, wire, turns]);
  return <mesh geometry={geo} castShadow receiveShadow><meshStandardMaterial color={color} metalness={1} roughness={0.2} /></mesh>;
};

const GOLD = { color: "#f1c24a", metalness: 1, roughness: 0.16 } as const;
const STEEL = { color: "#c9ced4", metalness: 1, roughness: 0.22 } as const;

/** press: 0..1 (plate pushed), lock: 0..1 (balls in), cock: 0..1 (pin pulled back), glow: 0..1 */
export const MineCut: React.FC<{ press: number; lock: number; cock: number; glow: number }> = ({ press, lock, cock, glow }) => {
  const section = useSection();
  const gravel = useGravel(1);
  const geo = useMemo(() => {
    // soil cut face with a notch the shape of the mine + fuze well
    const f = new THREE.Shape();
    [[-60, -18], [60, -18], [60, 2.6], [4.12, 2.6], [4.12, 0], [1.05, 0], [1.05, -6], [-1.05, -6], [-1.05, 0], [-4.12, 0], [-4.12, 2.6], [-60, 2.6]].forEach(([x, y], i) => (i ? f.lineTo(x, y) : f.moveTo(x, y)));
    const front = new THREE.ShapeGeometry(f);
    // soil surface behind the cut, with a half-round notch around the mine
    const t = new THREE.Shape();
    t.moveTo(-400, 0);
    t.lineTo(-4.12, 0);
    t.absarc(0, 0, 4.12, Math.PI, 0, true);
    t.lineTo(400, 0);
    t.lineTo(400, 700);
    t.lineTo(-400, 700);
    t.lineTo(-400, 0);
    const top = new THREE.ShapeGeometry(t, 48);
    top.rotateX(-Math.PI / 2); // (x, y) -> (x, 0, -y): y>0 goes back, normal up
    return { front, top };
  }, []);
  const sec = useMemo(() => { const s = section.clone(); s.repeat.set(1 / 30, 1 / 30); s.needsUpdate = true; return s; }, [section]);
  const grav = useMemo(() => { const s = gravel.clone(); s.repeat.set(1 / 90, 1 / 90); s.needsUpdate = true; return s; }, [gravel]);

  const dp = -0.32 * press; // plate / plunger travel
  const pinY = 0.95 * cock; // firing pin pulled back (up)
  const collar = -0.6 + pinY;
  const ballX = 0.74 - 0.14 * lock;
  const g = glow;
  return (
    <group>
      {/* ground */}
      <mesh geometry={geo.front} receiveShadow><meshStandardMaterial map={sec} bumpMap={sec} bumpScale={3} roughness={1} /></mesh>
      <mesh geometry={geo.top} position={[0, 2.6, 0]} receiveShadow><meshStandardMaterial map={grav} bumpMap={grav} bumpScale={2} roughness={1} color="#efe8dd" side={THREE.DoubleSide} /></mesh>

      {/* body, band, rubber cap */}
      <Half color="#2f6b2a" cut="#3f8a37" metal={0.25} rough={0.35} pts={[[1.05, 0], [4.0, 0], [4.0, 3.2], [3.45, 3.2], [3.45, 0.5], [1.05, 0.5]]} />
      <Half color="#e9dca4" cut="#f3e9bd" rough={0.45} pts={[[4.0, 2.35], [4.12, 2.35], [4.12, 3.2], [4.0, 3.2]]} />
      <group position={[0, dp * 0.8, 0]}>
        <Half color="#f4f3ee" cut="#ffffff" rough={0.28} pts={[[0.2, 3.78], [2.0, 3.66], [3.3, 3.38], [3.95, 3.2], [4.18, 3.22], [4.18, 3.46], [3.4, 3.64], [2.0, 3.97], [0.2, 4.08]]} />
        <mesh position={[0, 3.62, 0]}><cylinderGeometry args={[0.55, 0.55, 0.25, 48]} /><meshStandardMaterial {...STEEL} /></mesh>
      </group>
      {/* inside of the cavity reads glossy dark green */}
      <Half color="#14361a" cut="#2a5a2a" metal={0.3} rough={0.25} pts={[[1.05, 0.5], [3.45, 0.5], [3.45, 0.55], [1.05, 0.55]]} />

      {/* fuze well */}
      <Half color="#8d959c" cut="#b7bec4" metal={1} rough={0.3} pts={[[0.9, -6.0], [1.05, -6.0], [1.05, 2.45], [0.9, 2.45]]} />

      {/* plunger: rod, upper spring, gold block with groove */}
      <group position={[0, dp, 0]}>
        <mesh position={[0, 3.12, 0]} castShadow><cylinderGeometry args={[0.17, 0.17, 1.0, 32]} /><meshStandardMaterial {...STEEL} /></mesh>
        <mesh position={[0, 2.18, 0]} castShadow><cylinderGeometry args={[0.56, 0.56, 0.9, 48]} /><meshStandardMaterial {...GOLD} /></mesh>
        <mesh position={[0, 1.98, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.56, 0.08, 12, 48]} /><meshStandardMaterial color="#8a6a1c" metalness={1} roughness={0.35} /></mesh>
        <mesh position={[0, 1.5, 0]} castShadow><cylinderGeometry args={[0.24, 0.24, 0.6, 32]} /><meshStandardMaterial {...GOLD} /></mesh>
      </group>
      <Coil y0={2.63 + dp} y1={3.5 + dp * 0.8} r={0.4} wire={0.045} turns={5} />

      {/* latch: fixed gold brackets, steel balls */}
      {[-1, 1].map((s) => (
        <group key={s}>
          <mesh position={[s * 0.95, 2.0, -0.2]} castShadow><boxGeometry args={[0.26, 0.6, 0.5]} /><meshStandardMaterial {...GOLD} /></mesh>
          <mesh position={[s * 0.82, 2.0, -0.2]}><boxGeometry args={[0.04, 0.34, 0.52]} /><meshStandardMaterial color="#2a2a2a" roughness={0.6} /></mesh>
          <mesh position={[s * ballX, 2.0 + dp * (1 - lock), 0]} castShadow><sphereGeometry args={[0.16, 32, 20]} /><meshStandardMaterial {...STEEL} /></mesh>
        </group>
      ))}

      {/* fixed guide rings */}
      <mesh position={[0, 1.15, 0]} castShadow><cylinderGeometry args={[0.88, 0.88, 0.2, 48]} /><meshStandardMaterial {...STEEL} /></mesh>
      <mesh position={[0, -2.55, 0]} castShadow><cylinderGeometry args={[0.88, 0.88, 0.18, 48]} /><meshStandardMaterial {...STEEL} /></mesh>

      {/* main spring between the upper ring and the pin collar */}
      <Coil y0={collar + 0.12} y1={1.05} r={0.5} wire={0.06} turns={7} />

      {/* firing pin */}
      <group position={[0, collar, 0]}>
        <mesh castShadow><cylinderGeometry args={[0.62, 0.62, 0.22, 48]} /><meshStandardMaterial {...STEEL} /></mesh>
        {[-1, 1].map((s) => <mesh key={s} position={[s * 0.68, 0, 0]}><boxGeometry args={[0.14, 0.1, 0.18]} /><meshStandardMaterial {...STEEL} /></mesh>)}
        <mesh position={[0, -0.85, 0]} castShadow><cylinderGeometry args={[0.2, 0.2, 1.5, 32]} /><meshStandardMaterial {...GOLD} emissive="#ffb030" emissiveIntensity={g * 1.4} /></mesh>
        <mesh position={[0, -1.95, 0]} rotation={[Math.PI, 0, 0]} castShadow><coneGeometry args={[0.3, 0.7, 40]} /><meshStandardMaterial {...GOLD} emissive="#ffb030" emissiveIntensity={g * 2} /></mesh>
      </group>

      {/* detonator */}
      <mesh position={[0, -4.8, 0]} castShadow receiveShadow><cylinderGeometry args={[0.82, 0.82, 1.6, 48]} /><meshStandardMaterial color="#d8a056" roughness={0.6} /></mesh>
      <mesh position={[0, -3.98, 0]}><cylinderGeometry args={[0.84, 0.84, 0.08, 48]} /><meshStandardMaterial {...STEEL} /></mesh>
    </group>
  );
};
