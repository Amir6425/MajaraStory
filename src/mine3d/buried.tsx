// The mine buried a few cm under grassy soil, cut in half (front removed). Units: centimetres.
// Like the 2D Mine-EN look: soil section below, grass on the surface, the mine a few cm down.
// Parts can be selected (hl 0..1): yellow outline + glow + a gentle motion so the viewer sees which part is meant.
import React, { useMemo } from "react";
import * as THREE from "three";
import { useGravel, useSection } from "./look";
import { Grass } from "./props";
import { Coil, Half } from "./cutaway";

export const SURF = 7; // ground surface (cm); plate top ≈ 4.1 → ~3 cm of soil on top
export type Sel = Partial<Record<"case" | "plate" | "spring" | "pin" | "det" | "boost" | "charge", number>>;

const GOLD = { color: "#f1c24a", metalness: 1, roughness: 0.16 } as const;
const STEEL = { color: "#c9ced4", metalness: 1, roughness: 0.22 } as const;
const HALO = "#ffd23a";

/** world points of each part (for callouts) */
export const PART_AT: Record<keyof Sel, [number, number, number]> = {
  case: [-4.06, -2.5, 0], plate: [-2.6, 3.75, 0], spring: [-0.5, 0.75, 0], pin: [0.2, -0.9, 0], det: [-0.62, -4.48, 0], boost: [0.6, -5.3, 0], charge: [2.4, -2.5, 0],
};

export const MineBuried: React.FC<{ tw: number; sel?: Sel; press?: number; release?: number; fire?: number; det?: number; boost?: number; charge?: number; shock?: number; grass?: boolean }> = ({ tw, sel = {}, press = 0, release = 0, fire = 0, det = 0, boost = 0, charge = 0, shock = 0, grass = true }) => {
  const section = useSection();
  const gravel = useGravel(1);
  const geo = useMemo(() => {
    // soil section with a hole the shape of the mine (front cut plane z = 0)
    const f = new THREE.Shape();
    [[-300, -400], [300, -400], [300, SURF], [-300, SURF]].forEach(([x, y], i) => (i ? f.lineTo(x, y) : f.moveTo(x, y)));
    const hole = new THREE.Path();
    const sil: [number, number][] = [[-4.14, -6.07], [4.14, -6.07], [4.14, 3.2], [4.2, 3.48], [3.4, 3.68], [2.0, 4.0], [0, 4.12], [-2.0, 4.0], [-3.4, 3.68], [-4.2, 3.48], [-4.14, 3.2]];
    sil.forEach(([x, y], i) => (i ? hole.lineTo(x, y) : hole.moveTo(x, y)));
    f.holes.push(hole);
    const front = new THREE.ShapeGeometry(f);
    const top = new THREE.PlaneGeometry(1400, 1400, 1, 1);
    top.rotateX(-Math.PI / 2);
    top.translate(0, 0, -700);
    const shockGeo = new THREE.SphereGeometry(1, 64, 32, Math.PI / 2, Math.PI);
    return { front, top, shockGeo };
  }, []);
  const sec = useMemo(() => { const s = section.clone(); s.repeat.set(1 / 30, 1 / 30); s.needsUpdate = true; return s; }, [section]);
  const grav = useMemo(() => { const s = gravel.clone(); s.repeat.set(1 / 60, 1 / 60); s.needsUpdate = true; return s; }, [gravel]);
  const h = (k: keyof Sel) => sel[k] ?? 0;
  // selection motions
  const plateBob = -h("plate") * 0.22 * (0.5 + 0.5 * Math.sin(tw * 6.5));
  const springBreath = h("spring") * 0.28 * Math.sin(tw * 5.5);
  const pinJig = h("pin") * 0.12 * Math.sin(tw * 8);
  const detPulse = 1 + h("det") * 0.06 * Math.sin(tw * 9);
  const dp = -0.32 * press + plateBob;
  const collar = 0.35 - 2.05 * fire + springBreath + pinJig;
  const ballX = 0.74 + 0.18 * release;
  const charged = Math.max(charge, shock > 0 ? 1 : 0);
  return (
    <group>
      {/* soil */}
      <mesh geometry={geo.front} receiveShadow><meshStandardMaterial map={sec} bumpMap={sec} bumpScale={3} roughness={1} /></mesh>
      <mesh position={[0, SURF - 0.7, 0.02]}><planeGeometry args={[600, 1.4]} /><meshStandardMaterial color="#6a4a30" map={sec} roughness={1} /></mesh>
      <mesh geometry={geo.top} position={[0, SURF, 0]} receiveShadow><meshStandardMaterial map={grav} bumpMap={grav} bumpScale={2} roughness={1} color="#8f8a5a" /></mesh>
      {grass && (
        <group position={[0, SURF, 0]} scale={100}>
          <Grass rect={[-2.6, 2.6, -2.2, -0.004]} clumps={1100} per={12} h={0.075} seed="cg" />
          <Grass rect={[-2.6, 2.6, -9, -2.2]} clumps={900} per={10} h={0.09} seed="cf" />
        </group>
      )}

      {/* casing + band */}
      <Half color="#2f6b2a" cut="#3f8a37" metal={0.25} rough={0.35} hl={h("case")} emissive="#ffcc33" glow={h("case") * 0.25} pts={[[0.001, -6.0], [4.0, -6.0], [4.0, 3.2], [3.45, 3.2], [3.45, -5.6], [0.001, -5.6]]} />
      <Half color="#e9dca4" cut="#f3e9bd" rough={0.45} pts={[[4.0, 2.35], [4.12, 2.35], [4.12, 3.2], [4.0, 3.2]]} />

      {/* rubber pressure plate */}
      <group position={[0, dp * 0.8, 0]}>
        <Half color="#f4f3ee" cut="#ffffff" rough={0.28} hl={h("plate")} emissive="#ffcc33" glow={h("plate") * 0.5} pts={[[0.2, 3.78], [2.0, 3.66], [3.3, 3.38], [3.95, 3.2], [4.18, 3.22], [4.18, 3.46], [3.4, 3.64], [2.0, 3.97], [0.2, 4.08]]} />
        <mesh position={[0, 3.62, 0]}><cylinderGeometry args={[0.55, 0.55, 0.25, 48]} /><meshStandardMaterial {...STEEL} /></mesh>
      </group>

      {/* main charge, booster */}
      <Half color="#e07b28" cut="#f08a36" rough={0.85} hl={h("charge")} emissive="#ff7a1a" glow={charged * 2.2 + h("charge") * 0.6} pts={[[1.05, -5.6], [3.45, -5.6], [3.45, 0.3], [1.05, 0.3]]} />
      <Half color="#1f4a22" cut="#2f6a30" metal={0.3} rough={0.35} pts={[[1.05, 0.3], [3.45, 0.3], [3.45, 0.42], [1.05, 0.42]]} />
      <Half color="#efe3a6" cut="#fff2b8" rough={0.7} hl={h("boost")} emissive="#ffd040" glow={boost * 3 + h("boost") * 0.8} pts={[[0.001, -5.6], [1.05, -5.6], [1.05, -4.95], [0.001, -4.95]]} />

      {/* fuze well */}
      <Half color="#8d959c" cut="#b7bec4" metal={1} rough={0.3} pts={[[0.9, -4.95], [1.05, -4.95], [1.05, 2.45], [0.9, 2.45]]} />

      {/* plunger */}
      <group position={[0, dp, 0]}>
        <mesh position={[0, 3.12, 0]} castShadow><cylinderGeometry args={[0.17, 0.17, 1.0, 32]} /><meshStandardMaterial {...STEEL} /></mesh>
        <mesh position={[0, 2.18, 0]} castShadow><cylinderGeometry args={[0.56, 0.56, 0.9, 48]} /><meshStandardMaterial {...GOLD} /></mesh>
        <mesh position={[0, 1.98, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.56, 0.08, 12, 48]} /><meshStandardMaterial color="#8a6a1c" metalness={1} roughness={0.35} /></mesh>
        <mesh position={[0, 1.2, 0]} castShadow><cylinderGeometry args={[0.18, 0.18, 1.0, 32]} /><meshStandardMaterial {...GOLD} /></mesh>
      </group>
      <Coil y0={2.63 + dp} y1={3.5 + dp * 0.8} r={0.4} wire={0.045} turns={5} />
      <mesh position={[0, 1.15, 0]} castShadow><cylinderGeometry args={[0.88, 0.88, 0.2, 48]} /><meshStandardMaterial {...STEEL} /></mesh>

      {/* catch */}
      {[-1, 1].map((s) => (
        <group key={s}>
          <mesh position={[s * 0.98, 0.35, -0.2]} castShadow><boxGeometry args={[0.26, 0.5, 0.5]} /><meshStandardMaterial {...GOLD} /></mesh>
          <mesh position={[s * ballX, 0.35, 0]} castShadow><sphereGeometry args={[0.15, 32, 20]} /><meshStandardMaterial {...STEEL} /></mesh>
        </group>
      ))}

      {/* main spring (holds the pin back) */}
      <Coil y0={collar + 0.12} y1={1.05} r={0.5} wire={0.06} turns={7} hl={h("spring")} glow={h("spring") * 0.4} />
      <mesh position={[0, -2.9, 0]} castShadow><cylinderGeometry args={[0.88, 0.88, 0.16, 48]} /><meshStandardMaterial {...STEEL} /></mesh>

      {/* firing pin */}
      <group position={[0, collar, 0]}>
        <mesh castShadow><cylinderGeometry args={[0.62, 0.62, 0.22, 48]} /><meshStandardMaterial {...STEEL} /></mesh>
        <mesh position={[0, -0.85, 0]} castShadow><cylinderGeometry args={[0.2, 0.2, 1.5, 32]} /><meshStandardMaterial {...GOLD} emissive="#ffb030" emissiveIntensity={h("pin") * 1.2} /></mesh>
        <mesh position={[0, -1.95, 0]} rotation={[Math.PI, 0, 0]} castShadow><coneGeometry args={[0.3, 0.7, 40]} /><meshStandardMaterial {...GOLD} emissive="#ffb030" emissiveIntensity={h("pin") * 1.6} /></mesh>
        {h("pin") > 0 && (
          <>
            <mesh position={[0, -0.85, 0]}><cylinderGeometry args={[0.3, 0.3, 1.6, 32]} /><meshBasicMaterial color={HALO} transparent opacity={h("pin") * 0.55} side={THREE.BackSide} depthWrite={false} /></mesh>
            <mesh position={[0, -1.98, 0]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.42, 0.9, 40]} /><meshBasicMaterial color={HALO} transparent opacity={h("pin") * 0.55} side={THREE.BackSide} depthWrite={false} /></mesh>
          </>
        )}
      </group>

      {/* detonator */}
      <group position={[0, -4.48, 0]} scale={detPulse}>
        <mesh castShadow receiveShadow><cylinderGeometry args={[0.62, 0.62, 0.85, 48]} /><meshStandardMaterial color="#c98a4a" metalness={0.6} roughness={0.35} emissive="#ff9a30" emissiveIntensity={det * 4 + h("det") * 0.8} /></mesh>
        {h("det") > 0 && <mesh><cylinderGeometry args={[0.74, 0.74, 0.97, 48]} /><meshBasicMaterial color={HALO} transparent opacity={h("det") * 0.6} side={THREE.BackSide} depthWrite={false} /></mesh>}
      </group>
      <mesh position={[0, -4.04, 0]}><cylinderGeometry args={[0.64, 0.64, 0.06, 48]} /><meshStandardMaterial {...STEEL} /></mesh>

      {shock > 0 && shock < 1 && (
        <mesh geometry={geo.shockGeo} position={[0, -5.2, 0]} scale={0.5 + shock * 3.6}>
          <meshBasicMaterial color="#ffd080" transparent opacity={(1 - shock) * 0.35} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} />
        </mesh>
      )}
    </group>
  );
};
