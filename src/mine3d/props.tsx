// Props for the 3D mine shots. Units: metres (ground, boot, legs, fence); the cutaway uses its own scale.
import React, { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { random } from "remotion";
import { noise2D } from "@remotion/noise";
import { useCloth, useGravel, useLeather, useWood } from "./look";

const sstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
/** terrain height (m). Flat pad around the mine at the origin, gentle rolls further out */
export const groundH = (x: number, z: number, padR = 0.13) => {
  const r = Math.hypot(x, z);
  const fine = 0.006 * noise2D("g1", x * 9, z * 9) + 0.003 * noise2D("g2", x * 31, z * 31);
  const roll = 0.12 * noise2D("g3", x * 0.35, z * 0.35) * sstep(1.5, 6, r);
  const rim = 0.007 * Math.exp(-(((r - padR) / 0.035) ** 2)); // dug-up soil ring
  return (fine * sstep(padR * 0.7, padR * 1.3, r) + roll + rim);
};

export const Ground: React.FC<{ size?: number; seg?: number; pebbles?: number; pebbleR?: number; padR?: number }> = ({ size = 60, seg = 360, pebbles = 3000, pebbleR = 5, padR = 0.13 }) => {
  const gravel = useGravel(size);
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(size, size, seg, seg);
    g.rotateX(-Math.PI / 2);
    const p = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) p.setY(i, groundH(p.getX(i), p.getZ(i), padR));
    g.computeVertexNormals();
    return g;
  }, [size, seg, padR]);
  const inst = useRef<THREE.InstancedMesh>(null);
  const pg = useMemo(() => new THREE.IcosahedronGeometry(1, 1), []);
  useLayoutEffect(() => {
    const m = inst.current;
    if (!m) return;
    const o = new THREE.Object3D(), c = new THREE.Color();
    const cols = ["#a99f91", "#8c8174", "#6f6458", "#bdb4a6", "#9a8f81", "#5a5046"];
    for (let i = 0; i < pebbles; i++) {
      const a = random(`pa${i}`) * Math.PI * 2;
      const d = padR * 1.2 + random(`pd${i}`) ** 1.6 * pebbleR;
      const x = Math.cos(a) * d, z = Math.sin(a) * d;
      const s = 0.002 + random(`ps${i}`) ** 4 * 0.013;
      o.position.set(x, groundH(x, z, padR) + s * 0.25, z);
      o.rotation.set(random(`pr${i}`) * 6, random(`pq${i}`) * 6, random(`pt${i}`) * 6);
      o.scale.set(s, s * (0.45 + random(`py${i}`) * 0.4), s * (0.7 + random(`pz${i}`) * 0.5));
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
      m.setColorAt(i, c.set(cols[Math.floor(random(`pc${i}`) * cols.length)]));
    }
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [pebbles, pebbleR, padR]);
  return (
    <group>
      <mesh geometry={geo} receiveShadow>
        <meshStandardMaterial map={gravel} bumpMap={gravel} bumpScale={1.6} roughness={1} color="#f4efe8" />
      </mesh>
      <instancedMesh ref={inst} args={[pg, undefined, pebbles]} castShadow receiveShadow>
        <meshStandardMaterial roughness={0.85} />
      </instancedMesh>
    </group>
  );
};

/** wooden posts with concertina barbed wire, along a line */
export const Fence: React.FC<{ from: [number, number]; to: [number, number]; posts?: number; coil?: number }> = ({ from, to, posts = 6, coil = 0.42 }) => {
  const wood = useWood();
  const dx = to[0] - from[0], dz = to[1] - from[1], len = Math.hypot(dx, dz), ang = Math.atan2(dx, dz);
  const wire = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const loops = Math.round(len / 0.22);
    for (let i = 0; i <= loops * 40; i++) {
      const t = i / (loops * 40), a = t * loops * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * coil * 0.8, coil + Math.sin(a) * coil, t * len));
    }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), loops * 60, 0.004, 5, false);
  }, [len, coil]);
  const straight = useMemo(() => [0.35, 0.75, 1.1].map((h) => {
    const pts = Array.from({ length: 21 }, (_, i) => new THREE.Vector3(0, h - Math.sin((i / 20) * Math.PI) * 0.04, (i / 20) * len));
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.003, 4, false);
  }), [len]);
  const metal = <meshStandardMaterial color="#6b6f72" metalness={0.9} roughness={0.45} />;
  return (
    <group position={[from[0], 0, from[1]]} rotation={[0, ang, 0]}>
      <mesh geometry={wire} castShadow>{metal}</mesh>
      {straight.map((g, i) => <mesh key={i} geometry={g} castShadow>{metal}</mesh>)}
      {Array.from({ length: posts }, (_, i) => (
        <mesh key={i} position={[0, 0.6, (i / (posts - 1)) * len]} rotation={[(random(`ft${i}`) - 0.5) * 0.12, 0, (random(`fr${i}`) - 0.5) * 0.15]} castShadow receiveShadow>
          <boxGeometry args={[0.09, 1.25, 0.09]} />
          <meshStandardMaterial map={wood} roughness={0.9} />
        </mesh>
      ))}
    </group>
  );
};

// ── boot ────────────────────────────────────────────────────────────────────
/** footprint half-width along the length (m), toe at -y in shape space */
const FOOT: [number, number][] = [[-0.152, 0], [-0.145, 0.026], [-0.12, 0.046], [-0.06, 0.052], [0.0, 0.045], [0.05, 0.039], [0.1, 0.043], [0.13, 0.04], [0.148, 0.026], [0.154, 0]];
const footShape = (k = 1) => {
  const right = FOOT.map(([y, w]) => new THREE.Vector2(w * k, y * k));
  const left = [...FOOT].reverse().slice(1, -1).map(([y, w]) => new THREE.Vector2(-w * k, y * k));
  const s = new THREE.Shape();
  s.moveTo(right[0].x, right[0].y);
  s.splineThru([...right.slice(1), ...left, right[0]]);
  return s;
};
const BOOT_COL = "#66727a";

/** boot + gaiter (+ trouser leg when `leg`), toe facing -z, sole at y=0 */
export const Boot: React.FC<{ leg?: number }> = ({ leg = 0.9 }) => {
  const leather = useLeather();
  const cloth = useCloth();
  const g = useMemo(() => {
    const sole = new THREE.ExtrudeGeometry(footShape(1.0), { depth: 0.026, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, bevelSegments: 3, curveSegments: 60 });
    sole.rotateX(-Math.PI / 2);
    const vamp = new THREE.ExtrudeGeometry(footShape(0.92), { depth: 0.03, bevelEnabled: true, bevelThickness: 0.022, bevelSize: 0.013, bevelSegments: 10, curveSegments: 72, steps: 4 });
    vamp.rotateX(-Math.PI / 2);
    // slope the top: low rounded toe rising to the instep and ankle
    const p = vamp.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) {
      const z = p.getZ(i), y = p.getY(i);
      const t = Math.min(1, Math.max(0, (z + 0.15) / 0.17));
      const sc = 0.75 + 2.1 * t * t * (3 - 2 * t);
      p.setY(i, y > 0 ? y * sc : y);
    }
    vamp.computeVertexNormals();
    return { sole, vamp };
  }, []);
  const leatherMat = <meshStandardMaterial color={BOOT_COL} map={leather} bumpMap={leather} bumpScale={1.2} roughness={0.5} metalness={0.05} />;
  return (
    <group>
      <mesh geometry={g.sole} castShadow receiveShadow><meshStandardMaterial color="#1a1b1c" roughness={0.85} /></mesh>
      {/* welt line */}
      <mesh geometry={g.vamp} position={[0, 0.026, -0.004]} castShadow receiveShadow>{leatherMat}</mesh>
      {/* laces across the instep */}
      {Array.from({ length: 5 }, (_, i) => (
        <mesh key={i} position={[0, 0.118 - i * 0.011, -0.0 - i * 0.02]} rotation={[0.5, 0, Math.PI / 2]} castShadow>
          <capsuleGeometry args={[0.0035, 0.045, 4, 8]} />
          <meshStandardMaterial color="#2a2a26" roughness={0.8} />
        </mesh>
      ))}
      {/* gaiter / ankle shaft */}
      <mesh position={[0, 0.16, 0.075]} scale={[1, 1, 1.12]} castShadow receiveShadow>
        <cylinderGeometry args={[0.056, 0.062, 0.17, 48]} />
        {leatherMat}
      </mesh>
      {[0.12, 0.19].map((h) => (
        <group key={h}>
          <mesh position={[0, h, 0.075]} scale={[1, 1, 1.12]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.06, 0.006, 8, 48]} /><meshStandardMaterial color="#2c3033" roughness={0.45} /></mesh>
          <mesh position={[0.058, h, 0.06]} rotation={[0, 0.4, 0]} castShadow><boxGeometry args={[0.008, 0.016, 0.022]} /><meshStandardMaterial color="#a8adb1" metalness={1} roughness={0.25} /></mesh>
        </group>
      ))}
      {leg > 0 && (
        <>
          <mesh position={[0, 0.25, 0.075]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 1.15, 1]}><torusGeometry args={[0.068, 0.009, 12, 48]} /><meshStandardMaterial color="#5b5545" map={cloth} roughness={0.95} /></mesh>
          <mesh position={[0, 0.25 + leg / 2, 0.075]} castShadow receiveShadow>
            <cylinderGeometry args={[0.085, 0.07, leg, 40]} />
            <meshStandardMaterial color="#5b5545" map={cloth} bumpMap={cloth} bumpScale={0.6} roughness={0.95} />
          </mesh>
        </>
      )}
    </group>
  );
};

/** walking lower body toward +z. `dist` = metres walked */
export const Legs: React.FC<{ dist: number }> = ({ dist }) => {
  const cloth = useCloth();
  const L1 = 0.44, L2 = 0.42, ANK = 0.2; // thigh, shin, ankle-to-sole
  const stride = 0.62;
  const legPose = (off: number) => {
    const ph = (dist / stride) * Math.PI + off;
    const thigh = 0.3 * Math.sin(ph);
    const knee = 0.06 + 0.6 * Math.max(0, Math.cos(ph)) ** 1.5;
    const reach = L1 * Math.cos(thigh) + L2 * Math.cos(thigh - knee) + ANK;
    return { thigh, knee, reach };
  };
  const a = legPose(0), b = legPose(Math.PI);
  const hipY = Math.max(a.reach, b.reach);
  const pants = <meshStandardMaterial color="#5b5545" map={cloth} bumpMap={cloth} bumpScale={0.6} roughness={0.95} />;
  const leg = (p: ReturnType<typeof legPose>, x: number) => (
    <group position={[x, hipY, 0]} rotation={[-p.thigh, 0, 0]}>
      <mesh position={[0, -L1 / 2, 0]} castShadow><capsuleGeometry args={[0.082, L1 - 0.1, 8, 24]} />{pants}</mesh>
      <group position={[0, -L1, 0]} rotation={[p.knee, 0, 0]}>
        <mesh position={[0, -L2 / 2, 0]} castShadow><capsuleGeometry args={[0.07, L2 - 0.12, 8, 24]} />{pants}</mesh>
        <group position={[0, -L2 - ANK, 0.075]} rotation={[p.thigh - p.knee, Math.PI, 0]}>
          <Boot leg={0} />
        </group>
      </group>
    </group>
  );
  return (
    <group position={[0, 0, dist]}>
      {leg(a, -0.1)}
      {leg(b, 0.1)}
    </group>
  );
};

/** buried mine seen from outside: rubber pressure cap flush with the soil, moss ring */
export const MineTop: React.FC<{ press?: number }> = ({ press = 0 }) => {
  const cap = useMemo(() => {
    const pts = [[0, 0.016], [0.03, 0.0155], [0.052, 0.013], [0.062, 0.008], [0.066, 0.0], [0.07, -0.01]].map(([x, y]) => new THREE.Vector2(x, y));
    return new THREE.LatheGeometry(pts, 96);
  }, []);
  return (
    <group position={[0, 0.004 - press * 0.004, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.0005, 0]} receiveShadow><ringGeometry args={[0.062, 0.095, 64]} /><meshStandardMaterial color="#334126" roughness={1} transparent opacity={0.85} /></mesh>
      <mesh geometry={cap} castShadow receiveShadow><meshStandardMaterial color="#4f7a33" roughness={0.5} metalness={0.05} side={THREE.DoubleSide} /></mesh>
      <mesh position={[0, -0.012, 0]}><cylinderGeometry args={[0.072, 0.072, 0.02, 64]} /><meshStandardMaterial color="#2f4523" roughness={0.6} /></mesh>
    </group>
  );
};
