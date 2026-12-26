// Shared "look" for the 3D mine shots: sky + image lighting, post FX (AO, DOF, bloom, grade), procedural textures.
import React, { useLayoutEffect, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import {
  BloomEffect, BrightnessContrastEffect, DepthOfFieldEffect, EffectComposer, EffectPass, HueSaturationEffect,
  NoiseEffect, RenderPass, SMAAEffect, ToneMappingEffect, ToneMappingMode, VignetteEffect, BlendFunction,
} from "postprocessing";
import { N8AOPostPass } from "n8ao";
import { random } from "remotion";

export const SUN = new THREE.Vector3(-0.55, 0.62, 0.45).normalize();

/** gradient sky dome (deep blue -> pale horizon) as background, and the same dome as the environment map */
const skyDome = (r: number) => {
  const g = new THREE.SphereGeometry(r, 64, 32);
  const top = new THREE.Color("#2f6fc4"), mid = new THREE.Color("#79aee6"), hor = new THREE.Color("#d9e8f5"), gnd = new THREE.Color("#6d6255");
  const p = g.attributes.position as THREE.BufferAttribute, cols: number[] = [], c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i) / r;
    if (y >= 0) c.copy(hor).lerp(mid, Math.min(1, y / 0.25)).lerp(top, Math.max(0, (y - 0.25) / 0.75));
    else c.copy(hor).lerp(gnd, Math.min(1, -y * 6));
    cols.push(c.r, c.g, c.b);
  }
  g.setAttribute("color", new THREE.Float32BufferAttribute(cols, 3));
  return new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false }));
};
export const SkyEnv: React.FC<{ radius?: number; envIntensity?: number }> = ({ radius = 1500, envIntensity = 0.6 }) => {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  useLayoutEffect(() => {
    const sky = skyDome(radius);
    scene.add(sky);
    const envScene = new THREE.Scene();
    envScene.add(skyDome(100));
    const sunBall = new THREE.Mesh(new THREE.SphereGeometry(6, 16, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(14, 12, 10) }));
    sunBall.position.copy(SUN).multiplyScalar(80);
    envScene.add(sunBall);
    const pm = new THREE.PMREMGenerator(gl);
    const env = pm.fromScene(envScene, 0.02).texture;
    scene.environment = env;
    scene.environmentIntensity = envIntensity;
    return () => { scene.remove(sky); env.dispose(); pm.dispose(); };
  }, [gl, scene, radius, envIntensity]);
  return null;
};

/** post stack, rendered by us every frame (priority 1 disables R3F's own render) */
export const Post: React.FC<{ focus: THREE.Vector3; range: number; bokeh?: number; ao: number; aoIntensity?: number; bloom?: number }> = ({ focus, range, bokeh = 4, ao, aoIntensity = 2.5, bloom = 0.35 }) => {
  const { gl, scene, camera, size } = useThree();
  const { composer, dof } = useMemo(() => {
    gl.toneMapping = THREE.NoToneMapping;
    const composer = new EffectComposer(gl, { frameBufferType: THREE.HalfFloatType });
    composer.addPass(new RenderPass(scene, camera));
    const aoPass = new N8AOPostPass(scene, camera, size.width, size.height);
    aoPass.configuration.aoRadius = ao;
    aoPass.configuration.distanceFalloff = ao * 0.6;
    aoPass.configuration.intensity = aoIntensity;
    aoPass.configuration.halfRes = false;
    aoPass.setQualityMode("High");
    composer.addPass(aoPass);
    const dof = new DepthOfFieldEffect(camera, { worldFocusRange: range, bokehScale: bokeh, resolutionScale: 0.75 });
    dof.target = focus.clone();
    composer.addPass(new EffectPass(camera, dof));
    composer.addPass(new EffectPass(
      camera,
      new BloomEffect({ intensity: bloom, luminanceThreshold: 0.82, luminanceSmoothing: 0.2, mipmapBlur: true }),
      new ToneMappingEffect({ mode: ToneMappingMode.ACES_FILMIC }),
      new BrightnessContrastEffect({ contrast: 0.08 }),
      new HueSaturationEffect({ saturation: 0.06 }),
      new VignetteEffect({ darkness: 0.45, offset: 0.3 }),
    ));
    const grain = new NoiseEffect({ blendFunction: BlendFunction.OVERLAY });
    grain.blendMode.opacity.value = 0.06;
    composer.addPass(new EffectPass(camera, new SMAAEffect(), grain));
    composer.setSize(size.width, size.height);
    return { composer, dof };
  }, [gl, scene, camera, size.width, size.height, ao, aoIntensity, bloom, bokeh, range]); // eslint-disable-line
  useLayoutEffect(() => () => composer.dispose(), [composer]);
  if (dof.target) (dof.target as THREE.Vector3).copy(focus);
  useFrame((_, dt) => composer.render(dt), 1);
  return null;
};

export const CameraRig: React.FC<{ pos: [number, number, number]; look: [number, number, number]; fov: number; near?: number; far?: number }> = ({ pos, look, fov, near = 0.01, far = 4000 }) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  useLayoutEffect(() => {
    camera.fov = fov;
    camera.near = near;
    camera.far = far;
    camera.position.set(...pos);
    camera.lookAt(...look);
    camera.updateProjectionMatrix();
  }, [camera, pos[0], pos[1], pos[2], look[0], look[1], look[2], fov, near, far]); // eslint-disable-line
  return null;
};

// ── procedural textures ─────────────────────────────────────────────────────
const canvasTex = (w: number, draw: (g: CanvasRenderingContext2D, w: number) => void, repeat = 1, srgb = true) => {
  const c = document.createElement("canvas");
  c.width = c.height = w;
  draw(c.getContext("2d")!, w);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.anisotropy = 16;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
};
const specks = (g: CanvasRenderingContext2D, w: number, n: number, cols: string[], rmin: number, rmax: number, seed: string, alpha = [0.4, 1]) => {
  for (let i = 0; i < n; i++) {
    g.fillStyle = cols[Math.floor(random(`${seed}c${i}`) * cols.length)];
    g.globalAlpha = alpha[0] + random(`${seed}a${i}`) * (alpha[1] - alpha[0]);
    const r = rmin + random(`${seed}r${i}`) ** 3 * (rmax - rmin);
    g.beginPath();
    g.ellipse(random(`${seed}x${i}`) * w, random(`${seed}y${i}`) * w, r, r * (0.55 + random(`${seed}e${i}`) * 0.45), random(`${seed}o${i}`) * 3.2, 0, Math.PI * 2);
    g.fill();
  }
  g.globalAlpha = 1;
};

/** grey-brown gravel soil like a dry battlefield track */
export const useGravel = (repeat: number) =>
  useMemo(() => canvasTex(2048, (g, w) => {
    g.fillStyle = "#6f655b";
    g.fillRect(0, 0, w, w);
    specks(g, w, 2500, ["#5a5047", "#857a6c", "#4d443b"], 20, 90, "gb", [0.15, 0.35]);
    specks(g, w, 70000, ["#3f372f", "#8d8172", "#a39888", "#5e544a", "#b8ae9f", "#2e2822"], 1, 6, "gs", [0.3, 0.8]);
    specks(g, w, 1600, ["#aea596", "#8f8475", "#c2b9ab", "#6f6457"], 4, 12, "gp", [0.5, 0.85]);
  }, repeat), [repeat]);

/** layered earth for the cut face */
export const useSection = () =>
  useMemo(() => canvasTex(1024, (g, w) => {
    const grd = g.createLinearGradient(0, 0, 0, w);
    grd.addColorStop(0, "#6b5038");
    grd.addColorStop(0.15, "#4c3524");
    grd.addColorStop(1, "#2c1d12");
    g.fillStyle = grd;
    g.fillRect(0, 0, w, w);
    specks(g, w, 14000, ["#1f140c", "#7a5d43", "#3a281a", "#8f7357"], 1, 6, "ss");
    specks(g, w, 180, ["#6d6257", "#8b8072", "#504840"], 3, 12, "sr", [0.8, 1]);
  }, 1), []);

/** near-white leather grain (tinted by material colour) */
export const useLeather = () =>
  useMemo(() => canvasTex(1024, (g, w) => {
    g.fillStyle = "#d8d8d8";
    g.fillRect(0, 0, w, w);
    specks(g, w, 30000, ["#bdbdbd", "#efefef", "#a8a8a8"], 1, 3.5, "lg", [0.3, 0.8]);
    g.strokeStyle = "#8d8d8d";
    for (let i = 0; i < 90; i++) {
      g.globalAlpha = 0.25 + random(`lc${i}`) * 0.3;
      g.lineWidth = 1 + random(`lw${i}`) * 2;
      const x = random(`lx${i}`) * w, y = random(`ly${i}`) * w;
      g.beginPath();
      g.moveTo(x, y);
      g.quadraticCurveTo(x + 40, y + (random(`lq${i}`) - 0.5) * 30, x + 60 + random(`ll${i}`) * 80, y + (random(`le${i}`) - 0.5) * 20);
      g.stroke();
    }
    g.globalAlpha = 1;
  }, 2), []);

/** twill cloth */
export const useCloth = () =>
  useMemo(() => canvasTex(512, (g, w) => {
    g.fillStyle = "#cfcfcf";
    g.fillRect(0, 0, w, w);
    g.strokeStyle = "#a9a9a9";
    g.lineWidth = 2;
    for (let i = -w; i < w * 2; i += 6) {
      g.beginPath();
      g.moveTo(i, 0);
      g.lineTo(i + w, w);
      g.stroke();
    }
    specks(g, w, 6000, ["#b5b5b5", "#e2e2e2", "#9a9a9a"], 1, 3, "cl", [0.2, 0.6]);
  }, 6), []);

export const useWood = () =>
  useMemo(() => canvasTex(512, (g, w) => {
    g.fillStyle = "#7b6a4c";
    g.fillRect(0, 0, w, w);
    for (let i = 0; i < 160; i++) {
      g.strokeStyle = random(`wc${i}`) < 0.5 ? "#5a4b33" : "#94835f";
      g.globalAlpha = 0.3 + random(`wa${i}`) * 0.5;
      g.lineWidth = 1 + random(`ww${i}`) * 3;
      const x = random(`wx${i}`) * w;
      g.beginPath();
      g.moveTo(x, 0);
      g.bezierCurveTo(x + 8, w * 0.3, x - 8, w * 0.7, x + 4, w);
      g.stroke();
    }
    g.globalAlpha = 1;
    specks(g, w, 400, ["#3d4a2a", "#55663a"], 4, 26, "wm", [0.3, 0.7]);
  }, 1), []);

export const useCloud = () =>
  useMemo(() => canvasTex(512, (g, w) => {
    g.clearRect(0, 0, w, w);
    for (let i = 0; i < 60; i++) {
      const x = w * (0.15 + random(`cx${i}`) * 0.7), y = w * (0.4 + random(`cy${i}`) * 0.3), r = w * (0.06 + random(`cr${i}`) * 0.14);
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, "rgba(255,255,255,0.55)");
      gr.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = gr;
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.fill();
    }
  }, 1), []);

export const Clouds: React.FC<{ dist?: number; y?: number; n?: number }> = ({ dist = 600, y = 40, n = 9 }) => {
  const tex = useCloud();
  const items = useMemo(() => Array.from({ length: n }, (_, i) => ({ a: i * ((Math.PI * 2) / n) + random(`ca${i}`) * 0.3, s: 160 + random(`cs${i}`) * 180, h: y + random(`ch${i}`) * 60 })), [n, y]);
  return (
    <>
      {items.map((c, i) => {
        const x = Math.sin(c.a) * dist, z = Math.cos(c.a) * dist;
        return (
          <mesh key={i} position={[x, c.h, z]} rotation={[0, c.a + Math.PI, 0]}>
            <planeGeometry args={[c.s * 2, c.s]} />
            <meshBasicMaterial map={tex} transparent depthWrite={false} fog={false} color="#ffffff" />
          </mesh>
        );
      })}
    </>
  );
};

/** wound puttee strips (diagonal bands), near-white so the material colour tints it */
export const usePuttee = () =>
  useMemo(() => canvasTex(512, (g, w) => {
    g.fillStyle = "#d6d6d6";
    g.fillRect(0, 0, w, w);
    for (let i = -8; i < 24; i++) {
      const y = i * (w / 14);
      g.fillStyle = "#9c9c9c";
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(w, y - w * 0.18);
      g.lineTo(w, y - w * 0.18 + 5);
      g.lineTo(0, y + 5);
      g.fill();
    }
    specks(g, w, 5000, ["#bcbcbc", "#e8e8e8"], 1, 2.5, "pt", [0.3, 0.7]);
  }, 1), []);
