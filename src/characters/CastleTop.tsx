import React from "react";

// High-angle ("3/4 from above") version of the castle set, so the courtyard and the outside show together.
// Ground point (x, z) → screen (x, Y0 + z·K); a height h lifts it by h. Things are drawn back to front (by z).
// SiteTop takes the same build-stage switches as Site (0..1 each). Characters are placed with `at(x, z)`.

const INK = "#1d1512";
// camera looks down at ~55°: ground depth shrinks by K, heights by HF (so a wall never hides the courtyard)
export const K = 0.82, HF = 0.58, Y0 = 500;
export const at = (x: number, z: number, h = 0) => [x, Y0 + z * K - h * HF] as [number, number];
// courtyard walls (world)
export const X0 = 170, X1 = 910, Z0 = 60, Z1 = 860, GATE_X = 540;
const cl = (v: number) => Math.min(1, Math.max(0, v));
export const M = 37; // world units per metre
const rndS = (i: number) => { const x = Math.sin(i * 91.7 + 13.3) * 43758.5453; return x - Math.floor(x); };
export type TopStage = Partial<Record<"palisade" | "burnt" | "palOut" | "wall" | "dig" | "moat" | "bridge" | "bridgeUp" | "door" | "doorCrack" | "cracks" | "portcullis" | "crenel" | "towers" | "well" | "store" | "watch" | "night", number>>;

const STONE = "#b4b0a6", STONE_TOP = "#cfcbc0", STONE_D = "#8e8a80";
const Box: React.FC<{ x: number; z: number; w: number; d: number; h: number; e?: number; face?: string; top?: string; rows?: boolean }> = ({ x, z, w, d, h, e = 0, face = STONE, top = STONE_TOP, rows }) => {
  if (h <= 0) return null;
  const [sx, sy] = at(x, z + d, e); // front-bottom-left, lifted by e
  const topY = sy - h * HF, topH = d * K;
  return (
    <g>
      <rect x={sx} y={topY - topH} width={w} height={topH} fill={top} stroke={INK} strokeWidth={3} />
      <rect x={sx} y={topY} width={w} height={h * HF} fill={face} stroke={INK} strokeWidth={3} />
      {rows && Array.from({ length: Math.floor(h / 22) }, (_, r) => (
        <g key={r}>
          <path d={`M ${sx} ${sy - r * 22 * HF} H ${sx + w}`} stroke={STONE_D} strokeWidth={2} />
          {Array.from({ length: Math.floor(w / 40) }, (_, j) => <path key={j} d={`M ${sx + j * 40 + (r % 2) * 20} ${sy - r * 22 * HF} v ${-22 * HF}`} stroke={STONE_D} strokeWidth={2} />)}
        </g>
      ))}
    </g>
  );
};
const HutTop: React.FC<{ x: number; z: number; s?: number; smoke?: number; t?: number }> = ({ x, z, s = 1, smoke = 0, t = 0 }) => {
  const [sx, sy] = at(x, z);
  return (
    <g transform={`translate(${sx} ${sy}) scale(${s} ${s * HF * 1.3})`}>
      <ellipse cx={0} cy={4} rx={66} ry={22} fill="#000" opacity={0.18} />
      <path d="M -54 0 V -46 H 54 V 0 Z" fill="#b89a6a" stroke={INK} strokeWidth={4} />
      <path d="M -18 0 V -30 Q 0 -40 18 -30 V 0 Z" fill="#4a3220" stroke={INK} strokeWidth={3} />
      <path d="M -72 -40 Q 0 -150 72 -40 Q 0 -22 -72 -40 Z" fill="#d8b85a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {[-40, -14, 14, 40].map((xx) => <path key={xx} d={`M ${xx} -36 Q ${xx * 0.5} -80 ${xx * 0.15} -110`} stroke="#b8963a" strokeWidth={2.5} fill="none" />)}
      {smoke > 0 && [0, 1, 2].map((i) => { const p = (t * 0.25 + i / 3) % 1; return <circle key={i} cx={10 + p * 26} cy={-120 - p * 100} r={8 + p * 18} fill="#e8e4dc" opacity={(1 - p) * 0.6 * smoke} />; })}
    </g>
  );
};
const TreeTop: React.FC<{ x: number; z: number; s: number; c: string }> = ({ x, z, s, c }) => {
  const [sx, sy] = at(x, z);
  return (
    <g transform={`translate(${sx} ${sy}) scale(${s} ${s * HF * 1.4})`}>
      <ellipse cx={0} cy={2} rx={30} ry={10} fill="#000" opacity={0.2} />
      <rect x={-5} y={-24} width={10} height={24} fill="#5a3a22" />
      <path d="M 0 -120 L 34 -54 L 18 -54 L 42 -16 L -42 -16 L -18 -54 L -34 -54 Z" fill={c} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    </g>
  );
};
const Stake: React.FC<{ x: number; z: number; h: number; burnt: number; o: number }> = ({ x, z, h, burnt, o }) => {
  const [sx, sy] = at(x, z);
  return h <= 0 ? null : (
    <g opacity={o}>
      <path d={`M ${sx - 9} ${sy} V ${sy - h * HF + 10} L ${sx} ${sy - h * HF} L ${sx + 9} ${sy - h * HF + 10} V ${sy} Z`} fill={burnt > 0.5 ? "#2e1e14" : "#8a5a32"} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <ellipse cx={sx} cy={sy - h * HF + 8} rx={6} ry={3} fill={burnt > 0.5 ? "#4a3020" : "#c8935a"} />
    </g>
  );
};
/** points along the courtyard perimeter, every `step` units, with z for sorting */
export const perimeter = (step: number, inset = 0) => {
  const a = X0 + inset, b = X1 - inset, c = Z0 + inset, d = Z1 - inset, out: [number, number][] = [];
  for (let x = a; x <= b; x += step) out.push([x, c]);
  for (let z = c + step; z <= d; z += step) out.push([b, z]);
  for (let x = b - step; x >= a; x -= step) out.push([x, d]);
  for (let z = d - step; z > c; z -= step) out.push([a, z]);
  return out;
};
const STAKES = perimeter(22);

/** The scene. `back` draws everything behind z (so characters can be slotted in between); call with layer. */
export type Extra = { z: number; el: React.ReactNode };
export const SiteTop: React.FC<{ s?: TopStage; t?: number; layer: "back" | "front"; split?: number; extra?: Extra[] }> = ({ s = {}, t = 0, layer, split = 99999, extra = [] }) => {
  const v = (k: keyof TopStage) => cl(s[k] ?? 0);
  const night = v("night");
  const items: { z: number; el: React.ReactNode }[] = [];
  const push = (z: number, el: React.ReactNode) => items.push({ z, el });
  const T = 56; // wall thickness: 1.5 m (scale: 37 units = 1 m, a person is 1.75 m)

  // palisade stakes, they rise one after another around the ring
  if (v("palisade") > 0 && v("palOut") < 1)
    STAKES.forEach(([x, z], i) => {
      const a = cl(v("palisade") * STAKES.length - i);
      if (a > 0) push(z, <Stake key={`st${i}`} x={x} z={z} h={110 * a * (1 - 0.3 * v("burnt"))} burnt={v("burnt")} o={1 - v("palOut")} />);
    });
  // walls (height grows), gate gap in the front
  const wh = 222 * v("wall");
  if (wh > 0) {
    push(Z0, <Box key="wb" x={X0} z={Z0 - T} w={X1 - X0} d={T} h={wh} rows />);
    push(Z0 + 1, <Box key="wl" x={X0 - T} z={Z0 - T} w={T} d={Z1 - Z0 + T} h={wh} face={STONE_D} />);
    push(Z0 + 1, <Box key="wr" x={X1} z={Z0 - T} w={T} d={Z1 - Z0 + T} h={wh} face={STONE_D} />);
    push(Z1 + 1, <Box key="wf1" x={X0 - T} z={Z1} w={GATE_X - 60 - X0 + T} d={T} h={wh} rows />);
    push(Z1 + 1, <Box key="wf2" x={GATE_X + 60} z={Z1} w={X1 + T - GATE_X - 60} d={T} h={wh} rows />);
    // gatehouse arch over the gap
    push(Z1 + 2, (
      <g key="gate">
        <Box x={GATE_X - 60} z={Z1} w={120} d={T} h={wh} rows />
        {(() => { const [gx, gy] = at(GATE_X, Z1 + T); return <path d={`M ${gx - 46} ${gy} V ${gy - Math.min(wh, 130) * HF + 20} Q ${gx} ${gy - Math.min(wh, 130) * HF - 6} ${gx + 46} ${gy - Math.min(wh, 130) * HF + 20} V ${gy} Z`} fill="#2a2018" stroke={INK} strokeWidth={3} />; })()}
        {v("door") > 0 && (() => { const [gx, gy] = at(GATE_X, Z1 + T); const ah = Math.min(wh, 130) * HF; const sh = Math.sin(t * 40) * 2 * v("doorCrack") * (v("doorCrack") < 1 ? 1 : 0);
          return <g opacity={v("door")} transform={`translate(${sh} 0)`}>
            <path d={`M ${gx - 44} ${gy} V ${gy - ah + 20} Q ${gx} ${gy - ah - 5} ${gx + 44} ${gy - ah + 20} V ${gy} Z`} fill="#7a4a26" stroke={INK} strokeWidth={3} />
            {[-22, 0, 22].map((d) => <path key={d} d={`M ${gx + d} ${gy} V ${gy - ah + 8}`} stroke="#4a2a14" strokeWidth={3} />)}
            <path d={`M ${gx - 44} ${gy - ah * 0.35} H ${gx + 44} M ${gx - 44} ${gy - ah * 0.75} H ${gx + 44}`} stroke="#3a3e44" strokeWidth={5} />
            {v("doorCrack") > 0 && <path d={`M ${gx - 6} ${gy - ah + 14} L ${gx + 8} ${gy - ah * 0.6} L ${gx - 10} ${gy - ah * 0.4} L ${gx + 6} ${gy - 6}`} stroke="#140c06" strokeWidth={4} fill="none" strokeDasharray={`${v("doorCrack") * 200} 200`} />}
          </g>; })()}
        {v("portcullis") > 0 && (() => { const [gx, gy] = at(GATE_X, Z1 + T); const drop = 126 * v("portcullis") * HF;
          return <g>{[-32, -16, 0, 16, 32].map((d) => <path key={d} d={`M ${gx + d} ${gy - 130 * HF} V ${gy - 130 * HF + drop}`} stroke="#3a3e44" strokeWidth={6} />)}{[15, 32, 50, 66].filter((y) => y < drop).map((y) => <path key={y} d={`M ${gx - 42} ${gy - 130 * HF + y} H ${gx + 42}`} stroke="#3a3e44" strokeWidth={6} />)}</g>; })()}
      </g>
    ));
    if (v("cracks") > 0) [X0 - T + 20, X1 + T - 70].forEach((cx, i) => {
      const [sx, sy] = at(cx, Z1 + T); const H = wh * HF;
      push(Z1 + 4, <g key={`ck${i}`}><path d={`M ${sx + 20} ${sy - H} L ${sx + 34} ${sy - H * 0.75} L ${sx + 14} ${sy - H * 0.55} L ${sx + 40} ${sy - H * 0.3} L ${sx + 22} ${sy - 4}`} stroke="#1a120c" strokeWidth={5} fill="none" strokeLinejoin="round" strokeDasharray={`${v("cracks") * 300} 300`} />
        <path d={`M ${sx + 14} ${sy - H * 0.55} L ${sx - 4} ${sy - H * 0.45} M ${sx + 34} ${sy - H * 0.75} L ${sx + 52} ${sy - H * 0.82}`} stroke="#1a120c" strokeWidth={3.5} opacity={cl(v("cracks") * 2 - 1)} /></g>);
    });
    // crenellations along the tops
    if (v("crenel") > 0) {
      const ch = 37 * v("crenel");
      for (let x = X0 - T; x < X1 + T - 10; x += 74) push(Z0 - 0.5, <Box key={`cb${x}`} x={x} z={Z0 - T} w={37} d={20} e={wh} h={ch} />);
      for (let x = X0 - T; x < X1 + T - 10; x += 74) push(Z1 + 3, <Box key={`cf${x}`} x={x} z={Z1 + T - 20} w={37} d={20} e={wh} h={ch} />);
    }
  }
  // round corner towers
  if (v("towers") > 0) {
    const th = 333 * v("towers") * HF;
    [[X0 - T / 2, Z0 - T / 2], [X1 + T / 2, Z0 - T / 2], [X0 - T / 2, Z1 + T / 2], [X1 + T / 2, Z1 + T / 2]].forEach(([x, z], i) => {
      const [sx, sy] = at(x, z);
      push(z + 5, (
        <g key={`tw${i}`}>
          <path d={`M ${sx - 90} ${sy} V ${sy - th} A 90 70 0 0 1 ${sx + 90} ${sy - th} V ${sy} A 90 70 0 0 1 ${sx - 90} ${sy} Z`} fill={STONE} stroke={INK} strokeWidth={3} />
          <path d={`M ${sx - 46} ${sy + 26} V ${sy - th + 28} M ${sx + 46} ${sy + 26} V ${sy - th + 28}`} stroke={STONE_D} strokeWidth={3} opacity={0.6} />
          <rect x={sx - 8} y={sy - th + 80} width={16} height={44} rx={8} fill="#2a2018" />
          <path d={`M ${sx - 100} ${sy - th} L ${sx} ${sy - th - 170 * v("towers") * HF} L ${sx + 100} ${sy - th} Q ${sx} ${sy - th + 70} ${sx - 100} ${sy - th} Z`} fill="#8a3a2a" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        </g>
      ));
    });
  }
  // drawbridge, hinged at the gate; bridgeUp 0 = lying across the moat, 1 = raised against the gate
  if (v("bridge") > 0) {
    const L = 280 * v("bridge"), ang = v("bridgeUp") * Math.PI / 2 * 0.92, dz = L * Math.cos(ang), dh = L * Math.sin(ang);
    const p1 = at(GATE_X - 56, Z1 + T), p2 = at(GATE_X + 56, Z1 + T), p3 = at(GATE_X + 56, Z1 + T + dz, dh), p4 = at(GATE_X - 56, Z1 + T + dz, dh);
    const c1 = at(GATE_X - 56, Z1 + T, 150), c2 = at(GATE_X + 56, Z1 + T, 150);
    push(Z1 + T + 6, (
      <g key="bridge">
        <path d={`M ${p1[0]} ${p1[1]} L ${p2[0]} ${p2[1]} L ${p3[0]} ${p3[1]} L ${p4[0]} ${p4[1]} Z`} fill="#8a5a32" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        {[0.2, 0.4, 0.6, 0.8].map((q) => <path key={q} d={`M ${p1[0] + (p4[0] - p1[0]) * q} ${p1[1] + (p4[1] - p1[1]) * q} L ${p2[0] + (p3[0] - p2[0]) * q} ${p2[1] + (p3[1] - p2[1]) * q}`} stroke="#5a3a1e" strokeWidth={2.5} />)}
        {v("wall") > 0.5 && <path d={`M ${c1[0]} ${c1[1]} L ${p4[0]} ${p4[1]} M ${c2[0]} ${c2[1]} L ${p3[0]} ${p3[1]}`} stroke="#3a3e44" strokeWidth={4} strokeDasharray="7 4" />}
      </g>
    ));
  }
  // courtyard content
  push(260, <HutTop key="h1" x={330} z={240} s={0.9} smoke={1} t={t} />);
  push(220, <HutTop key="h2" x={720} z={220} s={1} smoke={1} t={t + 1.3} />);
  push(560, <HutTop key="h3" x={290} z={600} s={0.85} t={t} />);
  push(590, <HutTop key="h4" x={790} z={620} s={0.9} smoke={0.8} t={t + 0.6} />);
  if (v("well") > 0) {
    const [sx, sy] = at(470, 520);
    push(520, (
      <g key="well" opacity={v("well")}>
        <ellipse cx={sx} cy={sy - 26} rx={34} ry={13} fill="#2a3a4a" stroke={INK} strokeWidth={3} />
        <path d={`M ${sx - 34} ${sy - 26} V ${sy} Q ${sx} ${sy + 14} ${sx + 34} ${sy} V ${sy - 26}`} fill={STONE} stroke={INK} strokeWidth={3} />
        <path d={`M ${sx - 30} ${sy - 26} V ${sy - 86} M ${sx + 30} ${sy - 26} V ${sy - 86} M ${sx - 38} ${sy - 86} H ${sx + 38}`} stroke="#6a4a30" strokeWidth={6} strokeLinecap="round" />
      </g>
    ));
  }
  if (v("store") > 0) {
    push(380, (
      <g key="store" opacity={v("store")}>
        <Box x={590} z={300} w={185} d={110} h={110} face="#9a7a4e" top="#b89a6a" />
        {(() => { const [sx, sy] = at(590, 410, 110); return <path d={`M ${sx - 14} ${sy - 90} L ${sx + 92} ${sy - 150} L ${sx + 199} ${sy - 90} Z`} fill="#7a3a2a" stroke={INK} strokeWidth={3} strokeLinejoin="round" />; })()}
        {[0, 1, 2].map((i) => { const [sx, sy] = at(610 + i * 30, 440); return <ellipse key={i} cx={sx} cy={sy - 16} rx={13} ry={17} fill="#d8c08a" stroke={INK} strokeWidth={3} />; })}
      </g>
    ));
  }
  if (v("watch") > 0) {
    const wh2 = 520 * v("watch");
    push(140, (
      <g key="watch">
        <Box x={465} z={90} w={150} d={110} h={wh2} rows />
        {(() => { const [sx, sy] = at(540, 200, wh2); return <g><path d={`M ${sx} ${sy - 68} V ${sy - 170}`} stroke="#5a3a22" strokeWidth={6} /><path d={`M ${sx} ${sy - 170} L ${sx + 64 + 6 * Math.sin(t * 4)} ${sy - 150} L ${sx} ${sy - 130} Z`} fill="#c8302a" stroke={INK} strokeWidth={3} /></g>; })()}
      </g>
    ));
  }
  items.push(...extra);
  items.sort((a, b) => a.z - b.z);
  const part = items.filter((it) => (layer === "back" ? it.z <= split : it.z > split));

  if (layer === "front") return <g>{part.map((it) => it.el)}{night > 0 && <rect x={-400} y={-600} width={1880} height={3200} fill="#0a1230" opacity={night * 0.55} />}</g>;

  return (
    <g>
      {/* sky strip + mountains */}
      <rect x={-400} y={-600} width={1880} height={1100} fill={night > 0.5 ? "#101838" : "#86c0ec"} />
      <path d="M -400 470 L -120 300 L 80 400 L 260 250 L 440 390 L 620 240 L 800 380 L 980 270 L 1480 420 V 520 H -400 Z" fill="#8aa0b8" />
      {/* ground */}
      <rect x={-400} y={440} width={1880} height={2400} fill="#7aa858" />
      {Array.from({ length: 60 }, (_, i) => { const [sx, sy] = at(rndS(i) * 1300 - 110, rndS(i + 100) * 1700 - 400); return <path key={i} d={`M ${sx} ${sy} l 4 -10 l 4 10 m 2 0 l 4 -8 l 3 8`} stroke="#5a8a40" strokeWidth={2.5} fill="none" />; })}
      {/* trees: a forest across the back, a few at the sides */}
      {Array.from({ length: 26 }, (_, i) => <TreeTop key={`f${i}`} x={i * 46 - 20 + rndS(i) * 20} z={-260 + rndS(i + 5) * 90} s={2.2 + rndS(i + 9) * 0.5} c={i % 3 ? "#2e5a34" : "#3a6a3a"} />)}
      {Array.from({ length: 22 }, (_, i) => <TreeTop key={`g${i}`} x={i * 52 - 30 + rndS(i + 40) * 20} z={-150 + rndS(i + 45) * 70} s={2.0 + rndS(i + 49) * 0.5} c={i % 2 ? "#2e5a34" : "#3a6a3a"} />)}
      {[[-250, 300], [-220, 700], [1330, 360], [1300, 760], [-180, 1300], [1260, 1300]].map(([x, z], i) => <TreeTop key={`s${i}`} x={x} z={z} s={2.2} c="#2e5a34" />)}
      {/* river along the bottom */}
      {(() => { const p = (z: number) => at(0, z)[1];
        return <path d={`M -400 ${p(1460)} C 200 ${p(1400)} 600 ${p(1540)} 1480 ${p(1470)} L 1480 ${p(1700)} C 600 ${p(1770)} 200 ${p(1630)} -400 ${p(1690)} Z`} fill="#4a8ac8" stroke={INK} strokeWidth={3} />; })()}
      {Array.from({ length: 7 }, (_, i) => { const q = (t * 0.06 + i / 7) % 1; const [sx, sy] = at(q * 1300 - 110, 1580 + Math.sin(q * 6) * 20); return <path key={i} d={`M ${sx} ${sy} q 14 -6 28 0`} stroke="#bfe4ff" strokeWidth={3} fill="none" />; })}
      {/* moat ring + channel to the river */}
      {(v("moat") > 0 || v("dig") > 0) && (() => {
        const m = 74, w2 = 185 * Math.max(v("dig"), v("moat") > 0 ? 1 : 0), o = 1;
        const ring = (d: number) => { const [ax, ay] = at(X0 - d, Z0 - d), [bx, by] = at(X1 + d, Z1 + d); return [ax, ay, bx, by]; };
        const [a1, b1, c1, d1] = ring(m + w2), [a2, b2, c2, d2] = ring(m);
        const [cx1, cy1] = at(X1 + m + 20, Z1 + m + w2), [cx2, cy2] = at(X1 + m + 90, 1460);
        return (
          <g opacity={o}>
            <path d={`M ${a1} ${b1} H ${c1} V ${d1} H ${a1} Z M ${a2} ${b2} V ${d2} H ${c2} V ${b2} Z`} fill="#7a5a3a" fillRule="evenodd" stroke={INK} strokeWidth={3} />
            <path d={`M ${cx1} ${cy1 - 4} L ${cx2} ${cy2} L ${cx2 + 110} ${cy2} L ${cx1 + 110} ${cy1 - 4} Z`} fill="#7a5a3a" stroke={INK} strokeWidth={3} opacity={v("dig") > 0.95 || v("moat") > 0 ? 1 : 0} />
            {v("moat") > 0 && <g opacity={v("moat")}>
              <path d={`M ${a1 + 5} ${b1 + 5} H ${c1 - 5} V ${d1 - 5} H ${a1 + 5} Z M ${a2 - 5} ${b2 - 5} V ${d2 + 5} H ${c2 + 5} V ${b2 - 5} Z`} fill="#3a7ab8" fillRule="evenodd" />
              <path d={`M ${cx1 + 5} ${cy1 - 4} L ${cx2 + 5} ${cy2} L ${cx2 + 105} ${cy2} L ${cx1 + 105} ${cy1 - 4} Z`} fill="#3a7ab8" />
              {Array.from({ length: 10 }, (_, i) => { const q = (t * 0.1 + i / 10) % 1; const x = a1 + 30 + (c1 - a1 - 60) * q; return <path key={i} d={`M ${x} ${d2 + 40 + (i % 3) * 30} q 12 -5 24 0`} stroke="#bfe4ff" strokeWidth={3} fill="none" />; })}
            </g>}
          </g>
        );
      })()}
      {/* courtyard floor: packed earth inside the ring */}
      {(() => { const [ax, ay] = at(X0, Z0), [bx, by] = at(X1, Z1); return <rect x={ax} y={ay} width={bx - ax} height={by - ay} fill="#c8b48a" opacity={0.45} />; })()}
      {part.map((it) => it.el)}
    </g>
  );
};
