// Props for the 3D mine shots. Units: metres (ground, boot, legs, fence); the cutaway uses its own scale.
import React, { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { random } from "remotion";
import { noise2D } from "@remotion/noise";
import { useCloth, useGravel, useLeather, usePuttee, useWood } from "./look";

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

export const Ground: React.FC<{ size?: number; seg?: number; pebbles?: number; pebbleR?: number; padR?: number; tint?: string }> = ({ size = 60, seg = 360, pebbles = 3000, pebbleR = 5, padR = 0.13, tint = "#f4efe8" }) => {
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
        <meshStandardMaterial map={gravel} bumpMap={gravel} bumpScale={1.6} roughness={1} color={tint} />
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
const BOOT_COL = "#4a2f1c"; // WW1 brown ammunition boot (matches the 2D soldier)
const PUTTEE = "#7c6d48", BREECH = "#8d7d52";

/** boot + gaiter (+ trouser leg when `leg`), toe facing -z, sole at y=0 */
export const Boot: React.FC<{ leg?: number }> = ({ leg = 0.9 }) => {
  const leather = useLeather();
  const cloth = useCloth();
  const puttee = usePuttee();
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
      {/* boot collar + wound puttees up the shin */}
      <mesh position={[0, 0.115, 0.075]} scale={[1, 1, 1.12]} castShadow receiveShadow>
        <cylinderGeometry args={[0.058, 0.062, 0.07, 48]} />
        {leatherMat}
      </mesh>
      <mesh position={[0, 0.25, 0.075]} scale={[1, 1, 1.1]} castShadow receiveShadow>
        <cylinderGeometry args={[0.06, 0.054, 0.22, 48]} />
        <meshStandardMaterial color={PUTTEE} map={puttee} bumpMap={puttee} bumpScale={2} roughness={0.95} />
      </mesh>
      {leg > 0 && (
        <>
          <mesh position={[0, 0.36 + (leg - 0.1) / 2, 0.075]} castShadow receiveShadow>
            <cylinderGeometry args={[0.1, 0.062, leg - 0.1, 40]} />
            <meshStandardMaterial color={BREECH} map={cloth} bumpMap={cloth} bumpScale={0.6} roughness={0.95} />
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
  const pants = <meshStandardMaterial color={BREECH} map={cloth} bumpMap={cloth} bumpScale={0.6} roughness={0.95} />;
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

/** instanced grass blades in clumps (metres). Placed in a rect [x0,x1,z0,z1] or an annulus round the origin. */
export const Grass: React.FC<{ clumps?: number; per?: number; rect?: [number, number, number, number]; r0?: number; r1?: number; h?: number; y?: (x: number, z: number) => number; seed?: string; avoid?: number }> = ({ clumps = 400, per = 12, rect, r0 = 0.15, r1 = 4, h = 0.07, y = () => 0, seed = "g", avoid = 0 }) => {
  const inst = useRef<THREE.InstancedMesh>(null);
  const n = clumps * per;
  const geo = useMemo(() => {
    const segs = 4, pos: number[] = [], col: number[] = [], idx: number[] = [];
    for (let i = 0; i <= segs; i++) {
      const t = i / segs, w = 0.0045 * (1 - t * 0.92), bend = t * t * 0.28;
      pos.push(-w, t, bend, w, t, bend);
      const c = 0.45 + t * 0.55;
      col.push(c, c, c, c, c, c);
      if (i < segs) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }, []);
  useLayoutEffect(() => {
    const m = inst.current;
    if (!m) return;
    const o = new THREE.Object3D(), c = new THREE.Color();
    const cols = ["#6f8a3a", "#5c7a2e", "#8a9a4a", "#7d8f3f", "#9aa15a", "#4f6a28"];
    let k = 0;
    for (let i = 0; i < clumps; i++) {
      let cx: number, cz: number;
      if (rect) { cx = rect[0] + random(`${seed}x${i}`) * (rect[1] - rect[0]); cz = rect[2] + random(`${seed}z${i}`) ** 0.7 * (rect[3] - rect[2]); }
      else { const a = random(`${seed}a${i}`) * Math.PI * 2, d = r0 + random(`${seed}d${i}`) ** 1.5 * (r1 - r0); cx = Math.cos(a) * d; cz = Math.sin(a) * d; }
      const cr = 0.015 + random(`${seed}r${i}`) * 0.04, ch = h * (0.5 + random(`${seed}h${i}`) * 0.9);
      for (let j = 0; j < per; j++, k++) {
        const a = random(`${seed}b${i}_${j}`) * Math.PI * 2, d = Math.sqrt(random(`${seed}e${i}_${j}`)) * cr;
        let x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d;
        if (rect) z = Math.min(z, rect[3]);
        const hide = avoid > 0 && Math.hypot(x, z) < avoid;
        const s = hide ? 0 : ch * (0.55 + random(`${seed}s${i}_${j}`) * 0.6);
        o.position.set(x, y(x, z) - 0.002, z);
        o.rotation.set((random(`${seed}l${i}_${j}`) - 0.5) * 0.5, random(`${seed}y${i}_${j}`) * Math.PI * 2, (random(`${seed}m${i}_${j}`) - 0.5) * 0.5);
        o.scale.set(1 + random(`${seed}w${i}_${j}`), s, s);
        o.updateMatrix();
        m.setMatrixAt(k, o.matrix);
        m.setColorAt(k, c.set(cols[Math.floor(random(`${seed}c${i}_${j}`) * cols.length)]));
      }
    }
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [clumps, per, rect, r0, r1, h, y, seed, avoid]);
  return (
    <instancedMesh ref={inst} args={[geo, undefined, n]} castShadow receiveShadow>
      <meshStandardMaterial vertexColors roughness={0.8} side={THREE.DoubleSide} />
    </instancedMesh>
  );
};
