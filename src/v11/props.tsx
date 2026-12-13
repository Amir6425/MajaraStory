import React from "react";
import { FONT_NUM } from "../fonts";

// Props for V11 (Bagram / the fall of Kabul). Every vehicle faces +x (nose on the right); flip it to move left.
const INK = "#1d1512";
const T: React.FC<{ x: number; y: number; s: number; fill?: string; children: React.ReactNode; o?: number }> = ({ x, y, s, fill = INK, children, o = 1 }) => (
  <text x={x} y={y} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={s} fill={fill} opacity={o}>{children}</text>
);
const L: React.FC<{ x: number; y: number; s: number; fill?: string; children: React.ReactNode; anchor?: "middle" | "start" | "end" }> = ({ x, y, s, fill = INK, children, anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily="Arial, Helvetica, sans-serif" fontWeight={900} fontSize={s} fill={fill}>{children}</text>
);

// ── C-17 Globemaster III, side view, nose at +x. (x,y) = ground under the main gear. ~1000 px long at s=1.
// Grey body, high wing with four engines underneath, T-tail at the back (left), cockpit windows at the nose.
// `ramp` 0..1 lowers the rear cargo ramp; `gear` shows the wheels; `lights` the nav/landing lights; `night` darkens.
export const C17: React.FC<{ x: number; y: number; s?: number; rot?: number; flip?: boolean; ramp?: number; gear?: boolean; lights?: number; night?: boolean; t?: number; people?: number }> = ({ x, y, s = 1, rot = 0, flip, ramp = 0, gear = true, lights = 0, night, t = 0, people = 0 }) => {
  const body = night ? "#3c444c" : "#8a949c", dark = night ? "#2c3238" : "#6e7880", belly = night ? "#343a40" : "#7a848c";
  const blink = Math.sin(t * 6) > 0.6 ? 1 : 0.15;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`}>
      {gear && <ellipse cx={0} cy={4} rx={470} ry={18} fill="#000" opacity={0.2} />}
      {lights > 0 && <path d="M 470 -150 L 1200 -260 L 1200 -20 Z" fill="#fff6c8" opacity={0.22 * lights} />}
      {/* gear */}
      {gear && (
        <g>
          {[-40, 40].map((gx) => <g key={gx}><rect x={gx - 30} y={-80} width={60} height={46} rx={10} fill={dark} stroke={INK} strokeWidth={4} /><circle cx={gx - 16} cy={-20} r={20} fill="#1a1a1e" stroke={INK} strokeWidth={4} /><circle cx={gx + 16} cy={-20} r={20} fill="#1a1a1e" stroke={INK} strokeWidth={4} /></g>)}
          <path d="M 380 -96 V -40" stroke="#3a3a3a" strokeWidth={10} />
          <circle cx={380} cy={-22} r={18} fill="#1a1a1e" stroke={INK} strokeWidth={4} />
        </g>
      )}
      {/* tail fin (T-tail) and horizontal stabiliser */}
      <path d="M -330 -200 L -420 -400 L -360 -400 L -230 -200 Z" fill={body} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M -470 -400 L -310 -400 L -300 -386 L -460 -380 Z" fill={dark} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {/* the ramp, hinged at the bottom of the tail */}
      <g transform={`rotate(${-ramp * 38} -330 -96)`}>
        <path d="M -330 -96 L -460 -168 L -460 -150 L -330 -80 Z" fill={dark} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      </g>
      {/* fuselage: fat body, upswept tail, rounded nose */}
      <path d="M -460 -168 Q -420 -200 -300 -220 L 330 -232 Q 440 -232 480 -170 Q 500 -130 470 -104 Q 430 -84 340 -82 L -300 -82 Q -360 -84 -460 -150 Z" fill={body} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M -300 -86 L 340 -86 Q 420 -88 462 -110" stroke={belly} strokeWidth={14} fill="none" />
      {/* open ramp interior */}
      {ramp > 0.05 && <path d="M -330 -96 L -440 -160 Q -400 -190 -330 -200 Z" fill="#1a1612" opacity={Math.min(1, ramp * 2)} />}
      {ramp > 0.3 && <path d="M -350 -110 L -400 -150 L -360 -170 Z" fill="#ffd27a" opacity={0.35 * ramp} />}
      {/* landing-gear pods */}
      <path d="M -120 -84 Q -110 -120 -40 -120 L 120 -120 Q 170 -116 180 -84 Z" fill={belly} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {/* cockpit windows */}
      <path d="M 404 -206 L 446 -206 Q 466 -190 474 -172 L 420 -172 Z" fill="#26323e" stroke={INK} strokeWidth={3} />
      <path d="M 408 -200 L 440 -200" stroke="#9cb4c8" strokeWidth={3} opacity={0.6} />
      {/* door and a small window row */}
      <rect x={300} y={-176} width={30} height={60} rx={4} fill={dark} stroke={INK} strokeWidth={3} />
      {Array.from({ length: 4 }, (_, i) => <circle key={i} cx={240 - i * 120} cy={-176} r={7} fill="#26323e" />)}
      {/* US Air Force roundel and the tail flash */}
      <g transform="translate(150 -150)"><circle r={22} fill="#fff" stroke={INK} strokeWidth={2} /><circle r={18} fill="#1c2f6b" /><path d="M 0 -15 L 4 -5 L 15 -5 L 6 2 L 9 13 L 0 6 L -9 13 L -6 2 L -15 -5 L -4 -5 Z" fill="#fff" /><rect x={20} y={-7} width={44} height={14} fill="#fff" stroke={INK} strokeWidth={2} /><rect x={20} y={-3} width={44} height={6} fill="#c8202f" /><rect x={-64} y={-7} width={44} height={14} fill="#fff" stroke={INK} strokeWidth={2} /><rect x={-64} y={-3} width={44} height={6} fill="#c8202f" /></g>
      <rect x={-380} y={-340} width={60} height={14} fill={dark} />
      <L x={-340} y={-300} s={22} fill={night ? "#8a949c" : "#3a4048"}>AIR FORCE</L>
      {/* the wing (high, swept) seen from the side + four engines hanging below */}
      <path d="M -120 -226 L 270 -238 L 250 -212 L -90 -204 Z" fill={dark} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {[-30, 150].map((ex, i) => (
        <g key={ex} transform={`translate(${ex} ${-168 + i * 4}) scale(1.15)`}>
          <path d="M 20 -24 L 40 -40 L 70 -40 L 60 -20 Z" fill={dark} stroke={INK} strokeWidth={3} />
          <path d="M -40 -20 Q -50 0 -40 20 L 70 18 Q 96 0 70 -18 Z" fill={body} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <ellipse cx={74} cy={0} rx={10} ry={18} fill="#1a1a1e" stroke={INK} strokeWidth={3} />
          <path d="M -40 -12 L -50 -10 L -50 10 L -40 12" fill={dark} stroke={INK} strokeWidth={3} />
        </g>
      ))}
      {/* people clinging to the side (Kabul airport) */}
      {people > 0 && Array.from({ length: Math.round(people * 7) }, (_, i) => {
        const px = -180 + i * 70, py = -110 - (i % 2) * 14;
        return <g key={i} transform={`translate(${px} ${py})`}><circle cx={0} cy={-24} r={10} fill="#c8956f" stroke={INK} strokeWidth={2.5} /><path d="M -10 -14 L 10 -14 L 12 18 L -12 18 Z" fill={["#6a7a8a", "#c8bca2", "#3a3a40", "#9aa6a8"][i % 4]} stroke={INK} strokeWidth={2.5} /><path d="M -10 -10 L -18 -34 M 10 -10 L 18 -34" stroke={INK} strokeWidth={4} strokeLinecap="round" /></g>;
      })}
      {/* lights */}
      {lights > 0 && (
        <g opacity={lights}>
          <circle cx={440} cy={-100} r={9} fill="#fff6c8" /><circle cx={440} cy={-100} r={26} fill="#fff6c8" opacity={0.35} />
          <circle cx={-390} cy={-400} r={7} fill="#fff" opacity={blink} />
          <circle cx={60} cy={-224} r={8} fill="#ff3b3b" opacity={blink} /><circle cx={60} cy={-224} r={22} fill="#ff3b3b" opacity={0.3 * blink} />
        </g>
      )}
    </g>
  );
};

// ── Mi-17 helicopter (the Afghan Air Force type that flew Ghani out), side view, nose at +x. (x,y) = centre of the cabin.
export const Mi17: React.FC<{ x: number; y: number; s?: number; rot?: number; flip?: boolean; t?: number; night?: boolean; door?: number; money?: number }> = ({ x, y, s = 1, rot = 0, flip, t = 0, night, door = 0, money = 0 }) => {
  const c1 = night ? "#3a4234" : "#6e7a58", c2 = night ? "#2c3228" : "#55603f", c3 = night ? "#4a4a3a" : "#9a8e66";
  const blur = (Math.sin(t * 50) + 1) / 2;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`}>
      {/* tail boom + tail rotor */}
      <path d="M -150 -40 L -420 -60 L -430 -40 L -150 0 Z" fill={c1} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M -400 -58 L -450 -130 L -424 -132 L -380 -60 Z" fill={c1} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <ellipse cx={-432} cy={-120} rx={10} ry={54} fill="#3a4258" opacity={0.45 + blur * 0.2} />
      <path d="M -300 -44 L -330 -10 L -300 -12 Z" fill={c2} stroke={INK} strokeWidth={3} />
      {/* cabin */}
      <path d="M -170 -60 Q -160 -100 -100 -104 L 170 -104 Q 230 -100 260 -50 Q 280 -10 250 20 L 220 36 L -150 36 Q -180 20 -170 -60 Z" fill={c1} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {/* camo blotches */}
      <path d="M -120 -90 Q -60 -100 -40 -60 Q -80 -40 -130 -50 Z M 40 -100 Q 100 -96 110 -60 Q 60 -50 30 -70 Z M -60 0 Q 0 -20 40 10 Q -10 30 -60 20 Z" fill={c3} opacity={0.7} />
      <path d="M 120 20 Q 170 -10 210 10 L 200 30 L 130 32 Z" fill={c2} opacity={0.7} />
      {/* glazed nose */}
      <path d="M 200 -96 Q 250 -86 268 -40 L 214 -40 Q 206 -70 200 -96 Z" fill="#2a3644" stroke={INK} strokeWidth={4} />
      <path d="M 210 -84 Q 236 -76 250 -52" stroke="#9cb4c8" strokeWidth={3} fill="none" opacity={0.6} />
      {/* round windows */}
      {[-110, -60, -10, 40, 90].map((wx) => <circle key={wx} cx={wx} cy={-56} r={13} fill="#2a3644" stroke={INK} strokeWidth={3} />)}
      {/* sliding door */}
      <rect x={110 + door * 70} y={-80} width={64} height={100} rx={4} fill={c2} stroke={INK} strokeWidth={4} />
      {door > 0 && <rect x={110} y={-80} width={door * 70} height={100} fill="#16140f" />}
      {money > 0 && door > 0 && <g opacity={money}>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${126 + i * 14} ${-6 - i * 18})`}><rect x={-14} y={-10} width={36} height={20} rx={3} fill="#7fae6a" stroke={INK} strokeWidth={2} /><circle cx={4} cy={0} r={5} fill="#5a8a4a" /></g>)}</g>}
      {/* engine housing + exhausts + rotor hub */}
      <path d="M -120 -104 Q -110 -146 -40 -146 L 140 -146 Q 190 -140 200 -104 Z" fill={c1} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M -70 -130 L -130 -128 L -130 -112 L -70 -116 Z" fill="#2a2a26" stroke={INK} strokeWidth={3} />
      <rect x={10} y={-176} width={30} height={32} fill="#2a2a26" stroke={INK} strokeWidth={3} />
      <ellipse cx={25} cy={-180} rx={430} ry={10 + blur * 6} fill="#3a4258" opacity={0.55} />
      <path d={`M ${25 - 420 * Math.cos(t * 30)} -180 L ${25 + 420 * Math.cos(t * 30)} -180`} stroke="#2a2a2a" strokeWidth={6} opacity={0.5} />
      {/* fixed tricycle gear */}
      <path d="M -60 36 L -80 70 M 40 36 L 60 70 M 210 30 L 220 60" stroke="#2a2a2a" strokeWidth={8} />
      <circle cx={-82} cy={74} r={14} fill="#1a1a1e" stroke={INK} strokeWidth={3} /><circle cx={62} cy={74} r={14} fill="#1a1a1e" stroke={INK} strokeWidth={3} /><circle cx={222} cy={64} r={11} fill="#1a1a1e" stroke={INK} strokeWidth={3} />
      {/* Afghan Air Force roundel (black-red-green) */}
      <g transform="translate(-230 -40)"><circle r={18} fill="#007a36" stroke={INK} strokeWidth={2} /><circle r={12} fill="#c1272d" /><circle r={6} fill="#111" /></g>
    </g>
  );
};

// ── Humvee seen from the side is in v08 (faces +x). A plain covered pickup / Ford Ranger the Afghan army used, faces +x.
export const Ranger: React.FC<{ x: number; y: number; s?: number; flip?: boolean; t?: number; color?: string; flag?: "afg" | "taliban" | "none"; riders?: number }> = ({ x, y, s = 1, flip, t = 0, color = "#5f6a4a", flag = "none", riders = 0 }) => {
  const wv = Math.sin(t * 6) * 5;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={4} rx={200} ry={12} fill="#000" opacity={0.25} />
      {riders > 0 && Array.from({ length: Math.round(riders) }, (_, i) => (
        <g key={i} transform={`translate(${-150 + i * 50} -96)`}>
          <circle cx={0} cy={-44} r={16} fill="#c8956f" stroke={INK} strokeWidth={3} />
          <path d="M -18 -52 Q 0 -74 18 -52 Q 0 -60 -18 -52 Z" fill={i % 2 ? "#f2efe6" : "#16161a"} stroke={INK} strokeWidth={3} />
          <path d="M -12 -36 Q 0 -10 12 -36 Z" fill="#16110d" />
          <path d="M -18 -28 L 18 -28 L 22 10 L -22 10 Z" fill={["#7c8270", "#d8d2c2", "#5a5e52"][i % 3]} stroke={INK} strokeWidth={3} />
        </g>
      ))}
      <path d="M -190 -30 L -190 -96 L -10 -96 L 10 -100 L 50 -150 L 130 -150 L 160 -100 L 196 -92 L 200 -30 Z" fill={color} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 56 -142 L 38 -104 L 94 -104 L 94 -142 Z M 104 -142 L 104 -104 L 150 -104 L 132 -142 Z" fill="#5a6a78" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M -190 -96 H 0" stroke={INK} strokeWidth={4} />
      <rect x={186} y={-84} width={14} height={18} fill="#fff6c8" stroke={INK} strokeWidth={2} />
      <path d="M -190 -60 H 200" stroke="#000" strokeWidth={3} opacity={0.2} />
      {flag !== "none" && (
        <g>
          <path d="M -180 -96 V -260" stroke="#4a4038" strokeWidth={6} />
          {flag === "taliban"
            ? <g><path d={`M -180 -258 q 40 ${wv} 80 0 q 40 ${-wv} 80 0 v 90 q -40 ${wv} -80 0 q -40 ${-wv} -80 0 Z`} fill="#f7f6f2" stroke={INK} strokeWidth={3} /><path d={`M -166 -222 h 132 M -160 -200 h 120`} stroke="#111" strokeWidth={5} /></g>
            : <g><path d="M -180 -258 h 50 v 90 h -50 Z" fill="#111" /><path d="M -130 -258 h 50 v 90 h -50 Z" fill="#c1272d" /><path d="M -80 -258 h 50 v 90 h -50 Z" fill="#007a36" /><circle cx={-105} cy={-213} r={18} fill="none" stroke="#fff" strokeWidth={4} /></g>}
        </g>
      )}
      {[-120, 130].map((cx) => (
        <g key={cx} transform={`translate(${cx} -30)`}>
          <circle r={36} fill="#1f1d1a" stroke={INK} strokeWidth={5} /><circle r={16} fill="#8a8a80" stroke={INK} strokeWidth={3} />
          <path d={`M ${Math.cos(t * 10) * 14} ${Math.sin(t * 10) * 14} L ${-Math.cos(t * 10) * 14} ${-Math.sin(t * 10) * 14}`} stroke={INK} strokeWidth={3} />
        </g>
      ))}
    </g>
  );
};

// ── Afghanistan (the Islamic Republic) tricolour with a simplified white emblem
export const AfgFlag: React.FC<{ x: number; y: number; w: number; t?: number; pole?: boolean; o?: number }> = ({ x, y, w, t = 0, pole = true, o = 1 }) => {
  const h = w * 0.62, wv = (px: number) => Math.sin(t * 3 + px / 60) * (px / w) * 10;
  const band = (x0: number, x1: number) => `M ${x0} ${wv(x0)} L ${x1} ${wv(x1)} L ${x1} ${h + wv(x1)} L ${x0} ${h + wv(x0)} Z`;
  return (
    <g transform={`translate(${x} ${y})`} opacity={o}>
      {pole && <path d={`M -8 -20 V ${h * 3}`} stroke="#8a7a5a" strokeWidth={10} strokeLinecap="round" />}
      <path d={band(0, w / 3)} fill="#111" /><path d={band(w / 3, (2 * w) / 3)} fill="#c1272d" /><path d={band((2 * w) / 3, w)} fill="#007a36" />
      <g transform={`translate(${w / 2} ${h / 2 + wv(w / 2)})`} fill="none" stroke="#fff" strokeWidth={w * 0.012}>
        <circle r={w * 0.12} /><path d={`M ${-w * 0.05} ${w * 0.04} h ${w * 0.1} v ${-w * 0.06} l ${-w * 0.05} ${-w * 0.035} l ${-w * 0.05} ${w * 0.035} Z`} />
      </g>
      <path d={`M 0 ${wv(0)} L ${w} ${wv(w)} L ${w} ${h + wv(w)} L 0 ${h} Z`} fill="none" stroke={INK} strokeWidth={4} />
    </g>
  );
};
// ── Qatar flag: white band at the hoist, maroon with a nine-point serrated edge
export const QatarFlag: React.FC<{ x: number; y: number; w: number; pole?: boolean }> = ({ x, y, w, pole = true }) => {
  const h = w * 0.4, z = w * 0.3, n = 9, step = h / n;
  const ser = Array.from({ length: n }, (_, i) => `L ${z + w * 0.06} ${i * step + step / 2} L ${z} ${(i + 1) * step}`).join(" ");
  return (
    <g transform={`translate(${x} ${y})`}>
      {pole && <path d={`M -8 -20 V ${h * 4}`} stroke="#c8b07a" strokeWidth={8} strokeLinecap="round" />}
      <rect width={w} height={h} fill="#8a1538" />
      <path d={`M 0 0 L ${z} 0 ${ser} L 0 ${h} Z`} fill="#fff" />
      <rect width={w} height={h} fill="none" stroke={INK} strokeWidth={3} />
    </g>
  );
};

// ── Bagram scenery
// runway with markings, seen from the side at ground level (a band); `lit` turns on the edge lights
export const Runway: React.FC<{ y: number; lit?: number; night?: boolean; t?: number }> = ({ y, lit = 0, night, t = 0 }) => (
  <g>
    <rect x={-400} y={y} width={1880} height={110} fill={night ? "#25282c" : "#55585c"} />
    <rect x={-400} y={y} width={1880} height={8} fill={night ? "#3a3e44" : "#8a8c8e"} />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={((i * 180 - t * 0) % 2160) - 300} y={y + 50} width={100} height={10} fill="#e8e4d8" opacity={night ? 0.45 : 0.9} />)}
    {Array.from({ length: 16 }, (_, i) => <g key={`l${i}`}><circle cx={-300 + i * 120} cy={y + 4} r={6} fill={lit > 0 ? "#ffe9a0" : "#5a5a5a"} /><circle cx={-300 + i * 120} cy={y + 4} r={18} fill="#ffe9a0" opacity={0.3 * lit} /></g>)}
  </g>
);
// the Bagram control tower: a tall concrete stem with the glass cab on top
export const ControlTower: React.FC<{ x: number; y: number; s?: number; lit?: number; night?: boolean }> = ({ x, y, s = 1, lit = 0, night }) => {
  const c = night ? "#4a4c50" : "#c9c2b0", d = night ? "#3a3c40" : "#a8a090";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -40 0 L -32 -380 L 32 -380 L 40 0 Z" fill={c} stroke={INK} strokeWidth={5} />
      <path d="M 0 0 L 6 -380 L 32 -380 L 40 0 Z" fill={d} opacity={0.6} />
      {[-90, -170, -250, -330].map((wy) => <rect key={wy} x={-14} y={wy} width={28} height={30} fill={lit > 0 ? "#ffd27a" : "#2a3038"} opacity={lit > 0 ? 0.4 + lit * 0.6 : 1} stroke={INK} strokeWidth={2} />)}
      <path d="M -80 -380 H 80 L 70 -400 H -70 Z" fill={d} stroke={INK} strokeWidth={4} />
      <path d="M -70 -400 L -86 -470 L 86 -470 L 70 -400 Z" fill={lit > 0 ? "#ffe39a" : night ? "#1e2a36" : "#3f5a70"} opacity={lit > 0 ? 0.5 + 0.5 * lit : 1} stroke={INK} strokeWidth={5} />
      {[-50, -16, 18, 52].map((mx) => <path key={mx} d={`M ${mx} -400 L ${mx * 1.18} -470`} stroke={INK} strokeWidth={3} />)}
      <path d="M -96 -470 H 96 L 84 -490 H -84 Z" fill={c} stroke={INK} strokeWidth={4} />
      <path d="M 0 -490 V -560 M -20 -540 H 20" stroke="#3a3a3a" strokeWidth={5} />
      <circle cx={0} cy={-564} r={7} fill="#ff3b3b" opacity={night ? 1 : 0.6} />
    </g>
  );
};
// a curved-roof aircraft hangar; `open` 0..1 opens the doors (lit inside)
export const Hangar: React.FC<{ x: number; y: number; w?: number; s?: number; night?: boolean; lit?: number; open?: number }> = ({ x, y, w = 420, s = 1, night, lit = 0, open = 0.4 }) => {
  const c = night ? "#3e4440" : "#9aa08c", d = night ? "#2e3430" : "#7c826e";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M ${-w / 2} 0 V -140 Q 0 -260 ${w / 2} -140 V 0 Z`} fill={c} stroke={INK} strokeWidth={5} />
      {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${-w / 2 + (i + 1) * (w / 8)} ${-140 - Math.sin(((i + 1) / 8) * Math.PI) * 58 + 4} V -150`} stroke={d} strokeWidth={4} />)}
      <rect x={-w * 0.38} y={-140} width={w * 0.76} height={140} fill={lit > 0 ? "#ffd27a" : "#1a1c1a"} opacity={lit > 0 ? 0.35 + lit * 0.5 : 1} />
      <rect x={-w * 0.38} y={-140} width={w * 0.38 * (1 - open)} height={140} fill={d} stroke={INK} strokeWidth={4} />
      <rect x={w * 0.38 * open} y={-140} width={w * 0.38 * (1 - open)} height={140} fill={d} stroke={INK} strokeWidth={4} />
      <path d={`M ${-w / 2} -140 H ${w / 2}`} stroke={INK} strokeWidth={4} />
    </g>
  );
};
// a row of the concrete T-walls (blast walls) every base had
export const TWalls: React.FC<{ x0: number; x1: number; y: number; h?: number; night?: boolean }> = ({ x0, x1, y, h = 150, night }) => {
  const n = Math.floor((x1 - x0) / 70);
  return (
    <g>{Array.from({ length: n }, (_, i) => (
      <g key={i} transform={`translate(${x0 + i * 70} ${y})`}>
        <path d={`M 2 0 L 6 ${-h} L 64 ${-h} L 68 0 Z`} fill={night ? "#4e4e4a" : i % 2 ? "#c8c0aa" : "#beb6a0"} stroke={INK} strokeWidth={3} />
        <path d={`M 10 ${-h + 14} H 60`} stroke="#000" strokeWidth={2} opacity={0.15} />
      </g>
    ))}</g>
  );
};
// rows of the tan military tents
export const Tents: React.FC<{ x: number; y: number; n?: number; s?: number; night?: boolean; lit?: number }> = ({ x, y, n = 4, s = 1, night, lit = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: n }, (_, i) => (
      <g key={i} transform={`translate(${i * 190} 0)`}>
        <path d="M -80 0 V -60 Q 0 -120 80 -60 V 0 Z" fill={night ? "#4a4436" : "#c8b48a"} stroke={INK} strokeWidth={4} />
        <path d="M -80 -60 Q 0 -96 80 -60" stroke="#000" strokeWidth={3} opacity={0.15} fill="none" />
        <rect x={-18} y={-44} width={36} height={44} fill={lit > 0 ? "#ffd27a" : "#3a3428"} opacity={lit > 0 ? 0.4 + lit * 0.6 : 1} stroke={INK} strokeWidth={3} />
      </g>
    ))}
  </g>
);
// a floodlight mast; `on` 0..1
export const Flood: React.FC<{ x: number; y: number; h?: number; on?: number }> = ({ x, y, h = 360, on = 1 }) => (
  <g>
    {on > 0 && <path d={`M ${x} ${y - h + 20} L ${x - 240} ${y} H ${x + 240} Z`} fill="#fff3c0" opacity={0.14 * on} />}
    <path d={`M ${x} ${y} V ${y - h}`} stroke="#3a3a40" strokeWidth={10} />
    <rect x={x - 46} y={y - h - 24} width={92} height={30} rx={4} fill="#2a2a30" stroke={INK} strokeWidth={3} />
    {[-30, -10, 10, 30].map((dx) => <circle key={dx} cx={x + dx} cy={y - h - 9} r={8} fill={on > 0 ? "#fff8d8" : "#555"} opacity={on > 0 ? 0.4 + 0.6 * on : 1} />)}
    {on > 0 && <circle cx={x} cy={y - h - 9} r={60} fill="#fff3c0" opacity={0.25 * on} />}
  </g>
);
// a fence with coiled razor wire on top
export const WireFence: React.FC<{ x0: number; x1: number; y: number; h?: number; night?: boolean }> = ({ x0, x1, y, h = 120, night }) => {
  const c = night ? "#5a5a5a" : "#6a6a66";
  const n = Math.floor((x1 - x0) / 80);
  return (
    <g>
      <rect x={x0} y={y - h} width={x1 - x0} height={h} fill="url(#v11mesh)" opacity={0.6} />
      <defs><pattern id="v11mesh" width={18} height={18} patternUnits="userSpaceOnUse"><path d="M 0 0 L 18 18 M 18 0 L 0 18" stroke={c} strokeWidth={1.6} /></pattern></defs>
      {Array.from({ length: n + 1 }, (_, i) => <path key={i} d={`M ${x0 + i * 80} ${y} V ${y - h - 20}`} stroke={c} strokeWidth={6} />)}
      <path d={`M ${x0} ${y - h} H ${x1}`} stroke={c} strokeWidth={4} />
      {Array.from({ length: Math.floor((x1 - x0) / 24) }, (_, i) => <circle key={`c${i}`} cx={x0 + i * 24} cy={y - h - 12} r={14} fill="none" stroke={c} strokeWidth={2.5} />)}
    </g>
  );
};
// a fast-food trailer (generic burger sign — no real brand)
export const FastFood: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={190} ry={12} fill="#000" opacity={0.2} />
    <rect x={-170} y={-200} width={340} height={180} rx={14} fill="#f2ede0" stroke={INK} strokeWidth={5} />
    <rect x={-170} y={-70} width={340} height={20} fill="#d23a2a" />
    <path d="M -180 -200 L -150 -250 H 150 L 180 -200 Z" fill="#d23a2a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-150 + i * 60} -250 L ${-180 + i * 60 + 60} -200`} stroke="#fff" strokeWidth={10} opacity={0.6} />)}
    <rect x={-130} y={-180} width={260} height={90} rx={6} fill="#2a3038" stroke={INK} strokeWidth={4} />
    <rect x={-130} y={-104} width={260} height={14} fill="#c8b07a" stroke={INK} strokeWidth={3} />
    {/* burger glyph */}
    <g transform="translate(0 -300)">
      <rect x={-100} y={-60} width={200} height={110} rx={20} fill="#ffcc33" stroke={INK} strokeWidth={5} />
      <path d="M -56 -6 Q -56 -42 0 -42 Q 56 -42 56 -6 Z" fill="#d89040" stroke={INK} strokeWidth={4} />
      <rect x={-60} y={-6} width={120} height={10} rx={4} fill="#5aa040" stroke={INK} strokeWidth={2} />
      <rect x={-58} y={4} width={116} height={14} rx={4} fill="#6a3a20" stroke={INK} strokeWidth={3} />
      <path d="M -56 18 H 56 Q 56 36 40 36 H -40 Q -56 36 -56 18 Z" fill="#d89040" stroke={INK} strokeWidth={4} />
    </g>
    <path d="M -120 -20 V 0 M 120 -20 V 0" stroke="#3a3a3a" strokeWidth={8} />
    <circle cx={-120} cy={4} r={14} fill="#1a1a1a" /><circle cx={120} cy={4} r={14} fill="#1a1a1a" />
  </g>
);
// the base store (PX): a flat building with a shop window and a sign
export const Store: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-200} y={-240} width={400} height={240} fill="#d8cdb4" stroke={INK} strokeWidth={5} />
    <rect x={-210} y={-262} width={420} height={30} fill="#8a7a5a" stroke={INK} strokeWidth={4} />
    <rect x={-120} y={-330} width={240} height={70} rx={8} fill="#1c2f6b" stroke={INK} strokeWidth={5} />
    <L x={0} y={-280} s={52} fill="#fff">PX</L>
    <rect x={-170} y={-200} width={200} height={140} fill="#9cc0d0" stroke={INK} strokeWidth={4} />
    {[[-150, -120, "#c4161c"], [-110, -120, "#2a6fb5"], [-70, -120, "#e8a33a"], [-30, -120, "#3aa04a"]].map(([bx, by, c], i) => <rect key={i} x={bx as number} y={by as number} width={30} height={60} rx={4} fill={c as string} stroke={INK} strokeWidth={2} />)}
    {[-150, -100, -50].map((bx) => <rect key={bx} x={bx} y={-180} width={40} height={40} rx={4} fill="#f4efe2" stroke={INK} strokeWidth={2} />)}
    <rect x={60} y={-180} width={110} height={180} fill="#5a4a3a" stroke={INK} strokeWidth={4} />
    <rect x={70} y={-170} width={90} height={80} fill="#9cc0d0" stroke={INK} strokeWidth={3} />
  </g>
);
// the Parwan detention facility at Bagram: a long concrete block, a fence, a watchtower and a gate (open 0..1)
export const Prison: React.FC<{ x: number; y: number; s?: number; open?: number; night?: boolean }> = ({ x, y, s = 1, open = 0, night }) => {
  const c = night ? "#4a4a46" : "#bdb4a0";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-300} y={-260} width={600} height={200} fill={c} stroke={INK} strokeWidth={5} />
      {Array.from({ length: 9 }, (_, i) => <g key={i}><rect x={-270 + i * 62} y={-230} width={30} height={40} fill="#2a2a2a" stroke={INK} strokeWidth={2} />{[0, 1, 2].map((k) => <path key={k} d={`M ${-262 + i * 62 + k * 8} -230 V -190`} stroke="#888" strokeWidth={2} />)}</g>)}
      <g transform="translate(-320 -60)">
        <path d="M -30 0 L -20 -260 L 20 -260 L 30 0" fill="none" stroke="#5a5048" strokeWidth={8} />
        <path d="M -24 -160 L 24 -100 M 24 -160 L -24 -100" stroke="#5a5048" strokeWidth={5} />
        <rect x={-50} y={-320} width={100} height={60} fill="#6a5a48" stroke={INK} strokeWidth={4} />
        <path d="M -60 -320 L 0 -356 L 60 -320 Z" fill="#4a3a30" stroke={INK} strokeWidth={4} />
      </g>
      <WireFence x0={-380} x1={-80} y={0} h={110} night={night} />
      <WireFence x0={80} x1={380} y={0} h={110} night={night} />
      {/* gate: two leaves swinging open */}
      <rect x={-80} y={-130} width={160} height={10} fill="#3a3a3a" />
      <g transform={`translate(-80 0) scale(${1 - open * 0.85} 1)`}><rect x={0} y={-120} width={80} height={120} fill="#4a5048" stroke={INK} strokeWidth={4} />{[16, 32, 48, 64].map((bx) => <path key={bx} d={`M ${bx} -120 V 0`} stroke="#2a2e2a" strokeWidth={3} />)}</g>
      <g transform={`translate(80 0) scale(${-(1 - open * 0.85)} 1)`}><rect x={0} y={-120} width={80} height={120} fill="#4a5048" stroke={INK} strokeWidth={4} />{[16, 32, 48, 64].map((bx) => <path key={bx} d={`M ${bx} -120 V 0`} stroke="#2a2e2a" strokeWidth={3} />)}</g>
    </g>
  );
};

// ── loot and left-behind items
export const Crate: React.FC<{ x: number; y: number; s?: number; label?: string }> = ({ x, y, s = 1, label }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-60} y={-90} width={120} height={90} fill="#a88a58" stroke={INK} strokeWidth={4} />
    <path d="M -60 -90 L 60 0 M 60 -90 L -60 0" stroke="#8a6e42" strokeWidth={6} />
    <rect x={-60} y={-90} width={120} height={90} fill="none" stroke={INK} strokeWidth={4} />
    {label && <L x={0} y={-36} s={20} fill="#2a1e10">{label}</L>}
  </g>
);
// a shrink-wrapped pallet of water bottles
export const WaterPallet: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-80} y={-14} width={160} height={14} fill="#8a6e42" stroke={INK} strokeWidth={3} />
    {Array.from({ length: 4 }, (_, r) => Array.from({ length: 6 }, (_, c) => (
      <g key={`${r}-${c}`} transform={`translate(${-66 + c * 26} ${-20 - r * 44})`}>
        <path d="M -9 0 V -30 Q -9 -36 -4 -38 V -42 H 4 V -38 Q 9 -36 9 -30 V 0 Z" fill="#bfe3f2" stroke="#4a7a9a" strokeWidth={2} />
        <rect x={-4} y={-46} width={8} height={5} fill="#2a6fb5" />
        <rect x={-9} y={-24} width={18} height={8} fill="#2a6fb5" opacity={0.7} />
      </g>
    )))}
    <rect x={-80} y={-196} width={160} height={182} fill="#fff" opacity={0.18} stroke="#9ab" strokeWidth={2} />
  </g>
);
// a stack of US dollar bundles; `n` bundles
export const Cash: React.FC<{ x: number; y: number; s?: number; n?: number; rot?: number }> = ({ x, y, s = 1, n = 6, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {Array.from({ length: n }, (_, i) => (
      <g key={i} transform={`translate(${(i % 2) * 10 - 5} ${-i * 22})`}>
        <rect x={-70} y={-20} width={140} height={22} rx={3} fill="#9cc08a" stroke={INK} strokeWidth={3} />
        <rect x={-16} y={-20} width={32} height={22} fill="#e8e0c8" stroke={INK} strokeWidth={2} />
        <circle cx={-44} cy={-9} r={6} fill="#5a8a4a" /><circle cx={44} cy={-9} r={6} fill="#5a8a4a" />
      </g>
    ))}
  </g>
);
// a money duffel bag (open, notes showing)
export const MoneyBag: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -90 0 Q -110 -60 -70 -90 L 70 -90 Q 110 -60 90 0 Z" fill="#3a3a40" stroke={INK} strokeWidth={5} />
    {[-50, -20, 10, 40].map((bx, i) => <rect key={bx} x={bx} y={-110 - (i % 2) * 12} width={40} height={30} rx={3} fill="#9cc08a" stroke={INK} strokeWidth={3} transform={`rotate(${(i - 1.5) * 10} ${bx + 20} -95)`} />)}
    <path d="M -70 -90 Q 0 -150 70 -90" stroke="#2a2a2e" strokeWidth={10} fill="none" />
    <L x={0} y={-30} s={44} fill="#9cc08a">$</L>
  </g>
);

// ── wall calendar with a year that flips
export const Calendar: React.FC<{ x: number; y: number; s?: number; year: string; flip?: number }> = ({ x, y, s = 1, year, flip = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-180} width={300} height={340} rx={14} fill="#000" opacity={0.3} transform="translate(10 12)" />
    <rect x={-150} y={-180} width={300} height={340} rx={14} fill="#f4efe2" stroke={INK} strokeWidth={6} />
    <rect x={-150} y={-180} width={300} height={90} rx={14} fill="#c4161c" stroke={INK} strokeWidth={6} />
    {[-90, -30, 30, 90].map((rx) => <rect key={rx} x={rx - 8} y={-206} width={16} height={46} rx={8} fill="#3a3a40" stroke={INK} strokeWidth={3} />)}
    <T x={0} y={90} s={130}>{year}</T>
    {flip > 0 && flip < 1 && <path d={`M -150 -90 L 150 -90 L 150 ${-90 + 250 * (1 - flip)} L -150 ${-90 + 250 * (1 - flip)} Z`} fill="#e8e0cc" stroke={INK} strokeWidth={4} opacity={0.9} />}
  </g>
);
// ── a wall clock; h, m are hours and minutes
export const Clock: React.FC<{ x: number; y: number; r?: number; h: number; m: number; dark?: boolean }> = ({ x, y, r = 120, h, m, dark }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r + 14} fill="#000" opacity={0.3} transform="translate(8 10)" />
    <circle r={r + 14} fill={dark ? "#2a2a30" : "#8a6234"} stroke={INK} strokeWidth={6} />
    <circle r={r} fill={dark ? "#141418" : "#f4efe2"} stroke={INK} strokeWidth={4} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M 0 ${-r + 8} V ${-r + (i % 3 ? 22 : 34)}`} stroke={dark ? "#9ad0a0" : INK} strokeWidth={i % 3 ? 4 : 8} transform={`rotate(${i * 30})`} />)}
    <path d={`M 0 0 V ${-r * 0.5}`} stroke={dark ? "#d8f0d8" : INK} strokeWidth={12} strokeLinecap="round" transform={`rotate(${(h % 12) * 30 + m * 0.5})`} />
    <path d={`M 0 0 V ${-r * 0.78}`} stroke={dark ? "#d8f0d8" : INK} strokeWidth={7} strokeLinecap="round" transform={`rotate(${m * 6})`} />
    <circle r={10} fill="#c4161c" stroke={INK} strokeWidth={3} />
  </g>
);

// ── Afghanistan map (same projection as v06 RegionMap) with the main cities; `taken` lists how far each city's
// white Taliban circle has spread (0..1). Neighbours are plain land, no flags.
export const geo11 = (lon: number, lat: number): [number, number] => [(lon - 58) * 54, (40 - lat) * 62 + 300];
const AFG: [number, number][] = [[61.0, 35.6], [62.2, 35.3], [63.1, 35.9], [64.5, 36.3], [65.6, 37.3], [67.8, 37.2], [68.9, 37.3], [70.0, 37.6], [71.5, 37.9], [71.6, 36.7], [73.0, 36.9], [74.9, 37.4], [74.6, 37.0], [72.6, 36.4], [71.2, 36.0], [71.6, 35.2], [71.0, 34.4], [69.9, 34.0], [70.3, 33.4], [69.3, 32.0], [69.0, 31.6], [67.8, 31.6], [66.9, 31.3], [66.4, 30.0], [64.4, 29.6], [62.5, 29.3], [60.9, 29.8], [61.8, 31.4], [60.9, 31.5], [60.5, 32.9], [60.9, 33.5], [60.5, 34.3]];
const afgPath = "M " + AFG.map(([lo, la]) => geo11(lo, la).map((v) => v.toFixed(1)).join(" ")).join(" L ") + " Z";
export const CITIES11: Record<string, { at: [number, number]; fa: string }> = {
  kabul: { at: geo11(69.17, 34.53), fa: "کابل" },
  bagram: { at: geo11(69.26, 34.95), fa: "بگرام" },
  kandahar: { at: geo11(65.71, 31.61), fa: "قندهار" },
  herat: { at: geo11(62.2, 34.35), fa: "هرات" },
  mazar: { at: geo11(67.11, 36.71), fa: "مزار شریف" },
  kunduz: { at: geo11(68.86, 36.73), fa: "قندوز" },
  jalalabad: { at: geo11(70.45, 34.43), fa: "جلال‌آباد" },
  ghazni: { at: geo11(68.42, 33.55), fa: "غزنی" },
  lashkargah: { at: geo11(64.36, 31.59), fa: "لشکرگاه" },
};
export const AfgMap: React.FC<{ taken?: Record<string, number>; base?: number; mountains?: boolean }> = ({ taken = {}, base = 0, mountains = true }) => (
  <g>
    <rect x={-2000} y={-2000} width={5080} height={5920} fill="#e6dcc4" />
    <defs><clipPath id="v11afg"><path d={afgPath} /></clipPath></defs>
    <path d={afgPath} fill="#d7c49a" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    {mountains && <g clipPath="url(#v11afg)" opacity={0.5}>{Array.from({ length: 18 }, (_, i) => { const [mx, my] = geo11(64.5 + (i % 6) * 1.5, 33.5 + Math.floor(i / 6) * 1.3); return <path key={i} d={`M ${mx - 40} ${my + 20} L ${mx} ${my - 30} L ${mx + 40} ${my + 20} Z`} fill="#b8a478" />; })}</g>}
    <g clipPath="url(#v11afg)">
      {base > 0 && <rect x={0} y={0} width={1080} height={1920} fill="#f7f6f2" opacity={base} />}
      {Object.entries(taken).map(([k, v]) => v > 0 && CITIES11[k] ? <circle key={k} cx={CITIES11[k].at[0]} cy={CITIES11[k].at[1]} r={260 * v} fill="#f7f6f2" opacity={0.92} /> : null)}
    </g>
    <path d={afgPath} fill="none" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  </g>
);

// ── Kabul: a valley city of low flat houses climbing the hills, the snowy Hindu Kush behind
export const Kabul: React.FC<{ y: number; night?: boolean; lit?: number; dusk?: boolean }> = ({ y, night, lit = 0, dusk }) => {
  const m1 = night ? "#2a3040" : dusk ? "#8a7a8a" : "#9aa4b0", m2 = night ? "#363c4a" : dusk ? "#a08a86" : "#b6a88e";
  const hc = night ? "#4a4a4c" : "#cbb894";
  return (
    <g>
      <path d={`M -100 ${y - 360} L 100 ${y - 600} L 260 ${y - 420} L 420 ${y - 680} L 600 ${y - 450} L 760 ${y - 640} L 960 ${y - 420} L 1180 ${y - 560} V ${y} H -100 Z`} fill={m1} />
      <path d={`M 50 ${y - 540} L 100 ${y - 600} L 150 ${y - 540} L 125 ${y - 548} L 100 ${y - 530} L 75 ${y - 552} Z M 360 ${y - 600} L 420 ${y - 680} L 480 ${y - 600} L 450 ${y - 612} L 420 ${y - 590} L 390 ${y - 612} Z M 700 ${y - 560} L 760 ${y - 640} L 820 ${y - 560} L 790 ${y - 572} L 760 ${y - 552} L 730 ${y - 574} Z`} fill={night ? "#8a90a0" : "#f4f6f8"} />
      <path d={`M -100 ${y - 200} Q 200 ${y - 380} 420 ${y - 260} Q 700 ${y - 120} 1180 ${y - 300} V ${y} H -100 Z`} fill={m2} />
      {Array.from({ length: 4 }, (_, r) => Array.from({ length: 15 - r }, (_, i) => {
        const hx = -60 + i * 78 + (r % 2) * 39 + ((i * 37 + r * 11) % 20), hy = y - 10 - r * 46 - Math.abs(Math.sin(i * 0.9 + r)) * 10;
        const ww = 58 + ((i + r) % 3) * 12, hh = 40 + ((i * 3 + r) % 3) * 8;
        return <g key={`${r}-${i}`}><rect x={hx} y={hy - hh} width={ww} height={hh} fill={r % 2 ? hc : night ? "#545456" : "#d8c6a2"} stroke={INK} strokeWidth={2.5} /><rect x={hx + 12} y={hy - hh + 12} width={12} height={14} fill={lit > 0 && (i + r) % 3 ? "#ffd27a" : "#3a3028"} opacity={lit > 0 && (i + r) % 3 ? lit : 0.8} /><rect x={hx + ww - 26} y={hy - hh + 12} width={12} height={14} fill={lit > 0 && (i + r) % 2 ? "#ffd27a" : "#3a3028"} opacity={lit > 0 && (i + r) % 2 ? lit : 0.8} /></g>;
      })).reverse()}
      <rect x={-100} y={y - 20} width={1280} height={40} fill={night ? "#3a3a3c" : "#a8946c"} />
    </g>
  );
};
// the presidential palace (Arg): a pale building with a clock tower
export const Arg: React.FC<{ x: number; y: number; s?: number; night?: boolean }> = ({ x, y, s = 1, night }) => {
  const c = night ? "#6a6458" : "#e8dcc0", d = night ? "#4a4438" : "#c8b890";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-300} y={-170} width={600} height={170} fill={c} stroke={INK} strokeWidth={5} />
      <rect x={-320} y={-190} width={640} height={24} fill={d} stroke={INK} strokeWidth={4} />
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${-270 + i * 60} -20 V -130 Q ${-255 + i * 60} -150 ${-240 + i * 60} -130 V -20 Z`} fill={night ? "#2a2a30" : "#5a6a7a"} stroke={INK} strokeWidth={3} />)}
      <rect x={-50} y={-360} width={100} height={180} fill={c} stroke={INK} strokeWidth={5} />
      <circle cx={0} cy={-300} r={30} fill="#f4efe2" stroke={INK} strokeWidth={4} />
      <path d="M 0 -300 V -320 M 0 -300 L 14 -300" stroke={INK} strokeWidth={4} />
      <path d="M -64 -360 L 0 -420 L 64 -360 Z" fill="#3a6a5a" stroke={INK} strokeWidth={5} />
      <path d="M 0 -420 V -470" stroke="#3a3a3a" strokeWidth={5} />
    </g>
  );
};
// a generic embassy building with a sign plate (the flag left out on purpose)
export const Embassy: React.FC<{ x: number; y: number; s?: number; sign: string }> = ({ x, y, s = 1, sign }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-300} y={-320} width={600} height={320} fill="#e2d8c4" stroke={INK} strokeWidth={5} />
    <path d="M -330 -320 L 0 -430 L 330 -320 Z" fill="#cfc2a6" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {[-240, -150, -60, 60, 150, 240].map((cx) => <rect key={cx} x={cx - 18} y={-300} width={36} height={300} fill="#f2ecdc" stroke={INK} strokeWidth={3} />)}
    <rect x={-60} y={-160} width={120} height={160} fill="#5a4a3a" stroke={INK} strokeWidth={4} />
    <rect x={-sign.length * 15 - 30} y={-250} width={sign.length * 30 + 60} height={64} rx={8} fill="#2a2a30" stroke="#c8a24a" strokeWidth={4} />
    <T x={0} y={-206} s={40} fill="#f4e6c0">{sign}</T>
  </g>
);
// the airport perimeter gate (Abbey Gate): a concrete wall, a gate frame, the sewage canal in front
export const AirportGate: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-700} y={-300} width={1400} height={300} fill="#c8bea6" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 20 }, (_, i) => <path key={i} d={`M ${-700 + i * 70} -300 V 0`} stroke="#000" strokeWidth={2} opacity={0.15} />)}
    {Array.from({ length: 58 }, (_, i) => <circle key={`w${i}`} cx={-700 + i * 24} cy={-316} r={14} fill="none" stroke="#5a5a5a" strokeWidth={2.5} />)}
    <rect x={-140} y={-360} width={280} height={360} fill="#2a2a2a" stroke={INK} strokeWidth={5} />
    <rect x={-120} y={-330} width={240} height={330} fill="#4a4a46" />
    <rect x={-180} y={-420} width={360} height={70} rx={6} fill="#3a4a5a" stroke={INK} strokeWidth={4} />
    <L x={0} y={-372} s={36} fill="#f4efe2">ABBEY GATE</L>
  </g>
);

// ════════ top-down (aerial) props — every vehicle's nose points to +x; rotate it to the travel direction ════════
// C-17 seen from above: long fuselage, swept high wing with four engines, T-tail at the back (left)
export const TopC17: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={10} cy={14} rx={250} ry={200} fill="#000" opacity={0.12} />
    <path d="M -40 0 L 60 -230 L 100 -230 L 70 -20 Z M -40 0 L 60 230 L 100 230 L 70 20 Z" fill="#8a949c" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {[-150, -80, 80, 150].map((ey) => <rect key={ey} x={40 + Math.abs(ey) * 0.12} y={ey - 12} width={60} height={24} rx={10} fill="#6e7880" stroke={INK} strokeWidth={3} />)}
    <path d="M -240 0 L -200 -90 L -180 -90 L -190 0 L -180 90 L -200 90 Z" fill="#7e8890" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -250 -22 Q -260 0 -250 22 L 200 26 Q 260 20 268 0 Q 260 -20 200 -26 Z" fill="#98a2aa" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 214 -12 Q 240 -8 248 0 Q 240 8 214 12 Z" fill="#26323e" />
    <circle cx={80} cy={0} r={12} fill="#1c2f6b" /><path d="M 80 -9 L 82 -3 L 89 -3 L 83 1 L 85 8 L 80 4 L 75 8 L 77 1 L 71 -3 L 78 -3 Z" fill="#fff" />
  </g>
);
// Humvee from above (tan), nose +x; `gun` adds the roof turret
export const TopHumvee: React.FC<{ x: number; y: number; s?: number; rot?: number; gun?: boolean }> = ({ x, y, s = 1, rot = 0, gun = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-56} y={-30} width={118} height={66} rx={10} fill="#000" opacity={0.18} transform="translate(5 6)" />
    {[-36, 36].map((wx) => [-34, 34].map((wy) => <rect key={`${wx}${wy}`} x={wx - 14} y={wy - 6} width={28} height={12} rx={4} fill="#1f1d1a" />))}
    <rect x={-58} y={-32} width={120} height={64} rx={10} fill="#c8b07a" stroke={INK} strokeWidth={4} />
    <rect x={30} y={-28} width={28} height={56} rx={6} fill="#b49a64" stroke={INK} strokeWidth={3} />
    <path d="M 30 -24 L 16 -24 L 16 24 L 30 24 Z" fill="#5a6a72" stroke={INK} strokeWidth={2} />
    <rect x={-50} y={-26} width={60} height={52} rx={6} fill="#bda46c" stroke={INK} strokeWidth={3} />
    {gun && <g><circle cx={-18} cy={0} r={16} fill="#8a7a54" stroke={INK} strokeWidth={3} /><rect x={-18} y={-3} width={52} height={6} fill="#2a2622" /></g>}
    <rect x={58} y={-26} width={6} height={10} fill="#fff6c8" /><rect x={58} y={16} width={6} height={10} fill="#fff6c8" />
  </g>
);
// M1 Abrams tank from above (tan), nose +x: hull, tracks, turret with the long gun forward
export const TopTank: React.FC<{ x: number; y: number; s?: number; rot?: number; t?: number }> = ({ x, y, s = 1, rot = 0, t = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-84} y={-48} width={172} height={100} rx={8} fill="#000" opacity={0.18} transform="translate(6 7)" />
    {[-42, 42].map((ty) => <g key={ty}><rect x={-86} y={ty - 12} width={172} height={24} rx={6} fill="#2a2622" stroke={INK} strokeWidth={3} />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${-80 + ((i * 14 + t * 60) % 168)} ${ty - 12} V ${ty + 12}`} stroke="#4a443c" strokeWidth={3} />)}</g>)}
    <rect x={-80} y={-32} width={164} height={64} rx={6} fill="#c2a872" stroke={INK} strokeWidth={4} />
    <path d="M -24 -26 L 40 -22 L 52 0 L 40 22 L -24 26 L -40 14 L -40 -14 Z" fill="#b49a64" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <rect x={44} y={-5} width={110} height={10} rx={3} fill="#a08a58" stroke={INK} strokeWidth={3} />
    <circle cx={-8} cy={-10} r={8} fill="#8a7a54" stroke={INK} strokeWidth={2} />
  </g>
);
// a military supply truck from above, nose +x
export const TopTruck: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-100} y={-32} width={200} height={68} rx={6} fill="#000" opacity={0.18} transform="translate(6 7)" />
    <rect x={-100} y={-32} width={140} height={64} rx={4} fill="#7a7458" stroke={INK} strokeWidth={4} />
    {[-70, -40, -10, 20].map((rx) => <path key={rx} d={`M ${rx} -32 V 32`} stroke="#5a5440" strokeWidth={3} />)}
    <rect x={46} y={-28} width={54} height={56} rx={8} fill="#8a8466" stroke={INK} strokeWidth={4} />
    <rect x={84} y={-22} width={12} height={44} fill="#3a4a5a" />
  </g>
);
// the base seen from above: a 1080 x 2000 world (origin top-left). `hi` highlights 0..1 for fastfood / store / prison
export const BASE_SPOTS = { fastfood: [250, 1270] as [number, number], store: [800, 1290] as [number, number], prison: [540, 1760] as [number, number] };
export const AerialBase: React.FC<{ t: number; hi?: { fastfood?: number; store?: number; prison?: number } }> = ({ t, hi = {} }) => {
  const ring = (cx: number, cy: number, w: number, h: number, k = 0) => k > 0 ? <rect x={cx - w / 2 - 14} y={cy - h / 2 - 14} width={w + 28} height={h + 28} rx={16} fill="none" stroke="#e2231a" strokeWidth={12} strokeDasharray={`${(w + h) * 2.3 * k} 9999`} /> : null;
  const loopX = (sp: number, off: number, span = 1500) => ((t * sp + off) % span + span) % span - 200;
  return (
    <g>
      <rect x={-600} y={-600} width={2280} height={3200} fill="#cdb88e" />
      {Array.from({ length: 40 }, (_, i) => <ellipse key={i} cx={(i * 263) % 1500 - 200} cy={(i * 457) % 2400 - 200} rx={60 + (i % 5) * 30} ry={30 + (i % 3) * 14} fill="#bba57a" opacity={0.45} />)}
      {/* runway + taxiway + apron */}
      <rect x={-600} y={150} width={2280} height={190} fill="#5a5d60" />
      {Array.from({ length: 16 }, (_, i) => <rect key={i} x={-560 + i * 170} y={238} width={100} height={12} fill="#f0ece0" />)}
      {Array.from({ length: 8 }, (_, i) => <rect key={`th${i}`} x={-40} y={168 + i * 21} width={60} height={10} fill="#f0ece0" />)}
      <path d="M -600 150 H 1680 M -600 340 H 1680" stroke="#f0ece0" strokeWidth={4} />
      <rect x={-600} y={400} width={2280} height={60} fill="#66696c" />
      <rect x={-600} y={460} width={2280} height={300} fill="#8a8c8a" />
      {Array.from({ length: 30 }, (_, i) => <path key={`ap${i}`} d={`M ${-600 + i * 80} 460 V 760`} stroke="#7c7e7c" strokeWidth={2} />)}
      <TopC17 x={250} y={610} s={0.55} rot={0} />
      <TopC17 x={820} y={610} s={0.55} rot={0} />
      {/* hangars and the tower */}
      {[80, 360, 640, 920].map((hx, i) => <g key={hx}><rect x={hx - 110} y={790} width={220} height={130} fill="#9aa08c" stroke={INK} strokeWidth={4} />{Array.from({ length: 10 }, (_, k) => <path key={k} d={`M ${hx - 110 + k * 22} 790 V 920`} stroke="#7c826e" strokeWidth={3} />)}{i === 2 && <circle cx={hx} cy={855} r={0} />}</g>)}
      {/* roads: the perimeter road (y 990) and the main north–south road (x 540) */}
      <rect x={-600} y={960} width={2280} height={70} fill="#4a4c4e" />
      {Array.from({ length: 24 }, (_, i) => <rect key={`rd${i}`} x={-600 + i * 100} y={992} width={50} height={6} fill="#e8dfa0" />)}
      <rect x={505} y={1030} width={70} height={1100} fill="#4a4c4e" />
      {Array.from({ length: 12 }, (_, i) => <rect key={`rv${i}`} x={537} y={1050 + i * 100} width={6} height={50} fill="#e8dfa0" />)}
      {/* tents on the left, T-walls */}
      {Array.from({ length: 12 }, (_, i) => <g key={`tn${i}`} transform={`translate(${40 + (i % 3) * 110} ${1080 + Math.floor(i / 3) * 0})`}>{null}</g>)}
      {Array.from({ length: 3 }, (_, r) => Array.from({ length: 4 }, (_, c) => <g key={`t${r}${c}`}><rect x={30 + c * 110} y={1450 + r * 80} width={90} height={56} rx={22} fill="#c8b48a" stroke={INK} strokeWidth={3} /><path d={`M ${30 + c * 110} ${1478 + r * 80} H ${120 + c * 110}`} stroke="#a8946a" strokeWidth={3} /></g>))}
      {Array.from({ length: 4 }, (_, r) => Array.from({ length: 3 }, (_, c) => <g key={`b${r}${c}`}><rect x={640 + c * 140} y={1460 + r * 0} width={0} height={0} /></g>))}
      {/* fast food: a red-and-white roof with a burger on it */}
      <g transform={`translate(${BASE_SPOTS.fastfood[0]} ${BASE_SPOTS.fastfood[1]})`}>
        <rect x={-120} y={-80} width={240} height={160} fill="#f2ede0" stroke={INK} strokeWidth={4} />
        {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-120 + i * 40} y={-80} width={20} height={160} fill="#d23a2a" />)}
        <rect x={-120} y={-80} width={240} height={160} fill="none" stroke={INK} strokeWidth={4} />
        <circle r={44} fill="#ffcc33" stroke={INK} strokeWidth={4} />
        <path d="M -26 -2 Q -26 -22 0 -22 Q 26 -22 26 -2 Z M -26 6 H 26 Q 26 18 0 18 Q -26 18 -26 6 Z" fill="#d89040" stroke={INK} strokeWidth={2.5} />
        <rect x={-28} y={-3} width={56} height={8} rx={3} fill="#6a3a20" />
        {[-150, 150].map((ux) => <g key={ux}><circle cx={ux * 0.9} cy={110} r={22} fill="#e8e0cc" stroke={INK} strokeWidth={3} /><circle cx={ux * 0.9} cy={110} r={8} fill="#d23a2a" /></g>)}
      </g>
      {ring(BASE_SPOTS.fastfood[0], BASE_SPOTS.fastfood[1], 240, 160, hi.fastfood)}
      {/* the PX: big flat grey roof with AC units and the painted letters */}
      <g transform={`translate(${BASE_SPOTS.store[0]} ${BASE_SPOTS.store[1]})`}>
        <rect x={-170} y={-100} width={340} height={200} fill="#b8b4aa" stroke={INK} strokeWidth={4} />
        {[[-130, -70], [-90, -70], [100, 60], [130, 60]].map(([ax, ay], i) => <g key={i}><rect x={ax - 16} y={ay - 16} width={32} height={32} fill="#8a8a86" stroke={INK} strokeWidth={2} /><circle cx={ax} cy={ay} r={11} fill="#5a5a58" /></g>)}
        <L x={0} y={30} s={90} fill="#1c2f6b">PX</L>
        <rect x={-170} y={100} width={340} height={22} fill="#1c2f6b" stroke={INK} strokeWidth={3} />
      </g>
      {ring(BASE_SPOTS.store[0], BASE_SPOTS.store[1], 340, 222, hi.store)}
      {/* the prison: walled compound, two cell blocks, a yard, towers in the corners */}
      <g transform={`translate(${BASE_SPOTS.prison[0]} ${BASE_SPOTS.prison[1]})`}>
        <rect x={-240} y={-150} width={480} height={300} fill="#bdb4a0" stroke={INK} strokeWidth={5} />
        <rect x={-240} y={-150} width={480} height={300} fill="none" stroke="#6a6a66" strokeWidth={10} strokeDasharray="4 8" />
        {[-110, 110].map((bx) => <g key={bx}><rect x={bx - 90} y={-110} width={180} height={110} fill="#9a9488" stroke={INK} strokeWidth={4} />{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${bx - 90 + i * 22.5} -110 V 0`} stroke="#7a7468" strokeWidth={2.5} />)}</g>)}
        <rect x={-200} y={30} width={400} height={90} fill="#c8bea8" stroke={INK} strokeWidth={3} />
        {[[-240, -150], [240, -150], [-240, 150], [240, 150]].map(([tx, ty], i) => <g key={i}><rect x={tx - 18} y={ty - 18} width={36} height={36} fill="#6a5a48" stroke={INK} strokeWidth={3} /></g>)}
      </g>
      {ring(BASE_SPOTS.prison[0], BASE_SPOTS.prison[1], 480, 300, hi.prison)}
      {/* convoys: on the perimeter road heading +x, on the main road heading down (+y): noses point the way they go */}
      <TopTank x={loopX(110, 0)} y={995} s={0.55} t={t} />
      <TopHumvee x={loopX(110, 260)} y={995} s={0.62} />
      <TopTruck x={loopX(110, 470)} y={995} s={0.55} />
      <TopHumvee x={loopX(110, 700)} y={995} s={0.62} gun={false} />
      <TopTank x={loopX(110, 980)} y={995} s={0.55} t={t} />
      {[0, 1, 2].map((i) => { const vy = ((t * 90 + i * 180) % 540) + 1030; return <g key={`v${i}`} opacity={Math.min(1, (1570 - vy) / 60)}>{i === 1 ? <TopTank x={540} y={vy} s={0.5} rot={90} t={t} /> : <TopHumvee x={540} y={vy} s={0.6} rot={90} />}</g>; })}
      {/* perimeter T-walls */}
      {Array.from({ length: 34 }, (_, i) => <rect key={`tw${i}`} x={-200 + i * 44} y={2100} width={36} height={16} fill="#bfb7a0" stroke={INK} strokeWidth={2} />)}
    </g>
  );
};
// small inset map: Afghanistan outline with a US flag on it (fades with `us`); used in the hook
export const MiniAfg: React.FC<{ x: number; y: number; s?: number; us?: number; t?: number }> = ({ x, y, s = 1, us = 1, t = 0 }) => {
  const [cx, cy] = geo11(66.5, 34);
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) translate(${-cx} ${-cy})`}>
      <path d={afgPath} fill="#d7c49a" stroke="#f4efe2" strokeWidth={14} strokeLinejoin="round" />
      <path d={afgPath} fill="#d7c49a" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <g opacity={us} transform={`translate(${cx - 90} ${cy - 60}) scale(0.6)`}>
        <path d="M -8 -20 V 230" stroke="#6a5a44" strokeWidth={10} />
        <g transform="translate(0 0)">{/* flag */}
          <rect x={0} y={0} width={300} height={160} fill="#fff" />
          {Array.from({ length: 7 }, (_, i) => <rect key={i} x={0} y={i * 24.6} width={300} height={12.3} fill="#c8202f" />)}
          <rect x={0} y={0} width={120} height={86} fill="#1c2f6b" />
          {Array.from({ length: 15 }, (_, i) => <circle key={i} cx={14 + (i % 5) * 23} cy={14 + Math.floor(i / 5) * 26} r={4} fill="#fff" />)}
          <rect x={0} y={0} width={300} height={160} fill="none" stroke={INK} strokeWidth={5} />
        </g>
      </g>
      <circle cx={geo11(69.17, 34.53)[0]} cy={geo11(69.17, 34.53)[1]} r={14 + Math.sin(t * 5) * 2} fill="#c4161c" stroke={INK} strokeWidth={4} />
    </g>
  );
};
