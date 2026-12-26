import React from "react";
import { Brow, Eyes, Mouth } from "./SyriaCast";

// Cast + set for «از صفر تا یه قلعه» (step-by-step build). Flat style, INK outlines, same 400x800 rig box (feet y≈766).
//   Builder — "you": a medieval villager. Undyed linen tunic with a rope belt, brown hose, wrapped leather shoes,
//   a short green hood on the shoulders, rolled sleeves, a light beard. Props:
//   pose "stand" | "log" (log on the shoulder) | "stone" (block held at the chest) | "point" (arm out) | "hammer"
//   mood, blink, talk, look, step (-1..1 walk: which foot is lifted).
//   Site — the hilltop by the river, drawn at a 1080-wide stage. `s` turns each build stage on (0..1 each),
//   so the video can grow the place one step at a time.

const INK = "#1d1512";
const LINE = 6;
type Mood = "neutral" | "smile" | "stern" | "scared";
const cl = (v: number) => Math.min(1, Math.max(0, v));
const SKIN = "#d9a47c", SKIN_D = "#b8805a";
const TUNIC = "#c9b58a", TUNIC_D = "#a8946a", HOSE = "#6a4a30", SHOE = "#3e2a1a", HOOD = "#5a7040", HOOD_D = "#44562e", HAIR = "#4a2e1a";
const FACE = "M 200 134 C 258 134 284 178 284 246 C 284 312 272 354 250 382 C 234 400 218 408 200 408 C 182 408 166 400 150 382 C 128 354 116 312 116 246 C 116 178 142 134 200 134 Z";

const Arm: React.FC<{ sx: number; ex: number; ey: number; hx: number; hy: number }> = ({ sx, ex, ey, hx, hy }) => (
  <g>
    {/* rolled sleeve to the elbow, bare forearm */}
    <path d={`M ${sx} 466 L ${ex} ${ey}`} stroke={TUNIC} strokeWidth={42} strokeLinecap="round" />
    <path d={`M ${sx} 466 L ${ex} ${ey}`} stroke={INK} strokeWidth={48} strokeLinecap="round" opacity={0} />
    <path d={`M ${ex} ${ey} L ${hx} ${hy}`} stroke={SKIN} strokeWidth={28} strokeLinecap="round" />
    <path d={`M ${ex} ${ey} L ${hx} ${hy}`} stroke={INK} strokeWidth={3} strokeLinecap="round" opacity={0.35} />
    <ellipse cx={ex} cy={ey} rx={23} ry={14} fill={TUNIC_D} stroke={INK} strokeWidth={3} transform={`rotate(${(Math.atan2(ey - 466, ex - sx) * 180) / Math.PI} ${ex} ${ey})`} />
    <circle cx={hx} cy={hy} r={19} fill={SKIN} stroke={INK} strokeWidth={4} />
  </g>
);
const Leg: React.FC<{ side: -1 | 1; lift: number }> = ({ side, lift }) => {
  const x = 200 + side * 32, up = lift * 24;
  return (
    <g transform={`translate(0 ${-up})`}>
      <path d={`M ${x} 640 L ${x - side * 4} 748`} stroke={HOSE} strokeWidth={30} strokeLinecap="round" />
      <path d={`M ${x} 640 L ${x - side * 4} 748`} stroke={INK} strokeWidth={3} strokeLinecap="round" opacity={0.3} />
      {/* leg wraps */}
      {[700, 716, 732].map((y) => <path key={y} d={`M ${x - 16 - side * 3} ${y + 6} L ${x + 14 - side * 3} ${y - 4}`} stroke="#8a6a48" strokeWidth={5} />)}
      <path d={`M ${x - side * 4 - 22} 752 Q ${x - side * 4 + side * 14} 736 ${x - side * 4 + side * 44} 758 Q ${x - side * 4 + side * 42} 774 ${x - side * 4 - 22} 772 Z`} fill={SHOE} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
    </g>
  );
};

export const Builder: React.FC<{ pose?: "stand" | "log" | "stone" | "point" | "hammer"; mood?: Mood; blink?: number; talk?: number; look?: number; step?: number; height?: number }> = ({ pose = "stand", mood = "neutral", blink = 0, talk = 0, look = 0, step = 0, height = 800 }) => {
  const open = 11 * (1 - cl(blink));
  // hand positions per pose: [left shoulder side (viewer's left), right]
  const arms: Record<string, [number, number, number, number, number, number, number, number]> = {
    stand: [84, 540, 80, 630, 316, 540, 320, 630],
    log: [92, 470, 150, 420, 308, 470, 262, 410],
    stone: [92, 530, 140, 560, 308, 530, 260, 560],
    point: [84, 540, 80, 630, 340, 440, 395, 375],
    hammer: [84, 540, 80, 630, 345, 480, 360, 405],
  };
  const [lx, ley, lhx, lhy, rx, rey, rhx, rhy] = arms[pose];
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <Leg side={-1} lift={cl(-step)} />
      <Leg side={1} lift={cl(step)} />
      {/* tunic: knee length, a little flared, rope belt */}
      <path d="M 200 398 C 286 398 306 470 302 548 L 322 676 C 270 692 130 692 78 676 L 98 548 C 94 470 114 398 200 398 Z" fill={TUNIC} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 120 610 L 112 676 M 280 610 L 288 676 M 200 600 L 200 688" stroke={TUNIC_D} strokeWidth={4} />
      <path d="M 100 566 Q 200 586 300 566" stroke="#7a5a32" strokeWidth={12} fill="none" />
      <path d="M 232 578 l -6 38 m 14 -38 l 4 34" stroke="#7a5a32" strokeWidth={6} strokeLinecap="round" />
      {/* collar slit */}
      <path d="M 180 404 L 200 452 L 220 404" fill={SKIN_D} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      {/* hood resting on the shoulders */}
      <path d="M 116 430 C 130 396 170 386 200 386 C 230 386 270 396 284 430 C 260 452 230 446 200 470 C 170 446 140 452 116 430 Z" fill={HOOD} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 140 432 C 170 440 230 440 260 432" stroke={HOOD_D} strokeWidth={4} fill="none" />
      {pose === "log" && (
        <g>
          <rect x={20} y={352} width={380} height={56} rx={28} fill="#8a5a32" stroke={INK} strokeWidth={5} transform="rotate(-6 200 380)" />
          <ellipse cx={398} cy={358} rx={18} ry={28} fill="#c8935a" stroke={INK} strokeWidth={4} transform="rotate(-6 200 380)" />
          <circle cx={398} cy={358} r={8} fill="none" stroke="#8a5a32" strokeWidth={3} transform="rotate(-6 200 380)" />
          {[90, 170, 250, 320].map((x) => <path key={x} d={`M ${x} 370 h 26`} stroke="#5a3a1e" strokeWidth={3} transform="rotate(-6 200 380)" />)}
        </g>
      )}
      {pose === "stone" && (
        <g>
          <rect x={120} y={500} width={160} height={96} rx={10} fill="#9a968c" stroke={INK} strokeWidth={5} />
          <path d="M 140 520 l 30 10 M 230 560 l 30 -8 M 200 512 l -10 20" stroke="#6a665c" strokeWidth={4} strokeLinecap="round" />
        </g>
      )}
      <Arm sx={112} ex={lx} ey={ley} hx={lhx} hy={lhy} />
      <Arm sx={288} ex={rx} ey={rey} hx={rhx} hy={rhy} />
      {pose === "hammer" && (
        <g transform={`rotate(-30 ${rhx} ${rhy})`}>
          <rect x={rhx - 6} y={rhy - 110} width={12} height={130} rx={4} fill="#8a5a32" stroke={INK} strokeWidth={3.5} />
          <rect x={rhx - 34} y={rhy - 132} width={68} height={34} rx={5} fill="#7a7e84" stroke={INK} strokeWidth={4} />
        </g>
      )}
      {/* neck + head */}
      <path d="M 176 356 L 176 400 L 224 400 L 224 356 Z" fill={SKIN} stroke={INK} strokeWidth={4} />
      {[110, 290].map((x) => <ellipse key={x} cx={x} cy={278} rx={14} ry={25} fill={SKIN} stroke={INK} strokeWidth={LINE} />)}
      <path d={FACE} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* short beard along the jaw */}
      <path d="M 124 300 C 130 360 160 404 200 408 C 240 404 270 360 276 300 C 268 340 250 370 236 372 C 220 352 180 352 164 372 C 150 370 132 340 124 300 Z" fill={HAIR} opacity={0.85} />
      <path d="M 170 352 Q 200 340 230 352 Q 200 362 170 352 Z" fill={HAIR} />
      {/* hair: messy fringe */}
      <path d="M 114 250 C 98 168 146 118 202 118 C 258 118 304 168 286 250 C 280 214 262 196 236 192 C 226 206 206 208 196 194 C 180 208 156 206 150 192 C 128 200 118 224 114 250 Z" fill={HAIR} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <Brow color="#3a2212" y={mood === "stern" ? 248 : 244} dx={40} w={8} tilt={mood === "stern" ? 10 : mood === "scared" ? -7 : 0} len={23} arch={mood === "scared" ? 10 : mood === "stern" ? -2 : 5} />
      <Eyes open={open} px={look * 5} iris="#4a3420" y={274} dx={40} rx={13} mood={mood === "scared" ? "scared" : "neutral"} />
      <path d="M 196 270 C 196 296 186 312 180 324 C 190 338 210 338 220 324 C 214 312 204 296 204 270" fill={SKIN} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
      <Mouth m={cl(talk)} y={364} w={15} mood={mood} />
      {mood === "scared" && <path d="M 290 214 q 9 18 0 27 q -9 -9 0 -27 Z" fill="#9ad0ff" stroke={INK} strokeWidth={2} />}
    </svg>
  );
};

// ── the place ───────────────────────────────────────────────────────────────────
export type Stage = Partial<Record<"burnt" | "palOut" | "palisade" | "wall" | "moat" | "bridge" | "portcullis" | "crenel" | "towers" | "well" | "watch" | "night", number>>;
const rndS = (i: number) => { const x = Math.sin(i * 91.7 + 13.3) * 43758.5453; return x - Math.floor(x); };

const Hut: React.FC<{ x: number; y: number; s?: number; smoke?: number; t?: number }> = ({ x, y, s = 1, smoke = 0, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {smoke > 0 && [0, 1, 2].map((i) => { const p = (t * 0.25 + i / 3) % 1; return <circle key={i} cx={20 + p * 30 + Math.sin(p * 6) * 8} cy={-150 - p * 120} r={10 + p * 22} fill="#d8d4cc" opacity={(1 - p) * 0.6 * smoke} />; })}
    <path d="M -70 0 L -70 -70 L 70 -70 L 70 0 Z" fill="#b89a6a" stroke={INK} strokeWidth={5} />
    {[-50, -20, 10, 40].map((xx) => <path key={xx} d={`M ${xx} -66 V -4`} stroke="#9a7c4e" strokeWidth={3} />)}
    <path d="M -24 0 V -46 Q 0 -60 24 -46 V 0 Z" fill="#4a3220" stroke={INK} strokeWidth={4} />
    <path d="M -96 -62 L 0 -150 L 96 -62 Z" fill="#d8b85a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {[-60, -30, 0, 30, 60].map((xx) => <path key={xx} d={`M ${xx * 0.95} -66 L ${xx * 0.3} -128`} stroke="#b8963a" strokeWidth={3} />)}
  </g>
);
const Pine: React.FC<{ x: number; y: number; s: number; c?: string }> = ({ x, y, s, c = "#2e5a34" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-6} y={-20} width={12} height={22} fill="#5a3a22" />
    <path d="M 0 -130 L 40 -50 L 22 -50 L 52 0 L -52 0 L -22 -50 L -40 -50 Z" fill={c} stroke={INK} strokeWidth={3} strokeLinejoin="round" transform="translate(0 -14)" />
  </g>
);
const StoneRows: React.FC<{ x: number; y: number; w: number; h: number; seed: number }> = ({ x, y, w, h, seed }) => {
  const rows = Math.floor(h / 34), out: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    let cx = x - (r % 2) * 30;
    let j = 0;
    while (cx < x + w) { const bw = 52 + rndS(seed + r * 31 + j) * 30; out.push(<path key={`${r}-${j}`} d={`M ${Math.max(x, cx)} ${y + r * 34 + 34} V ${y + r * 34}`} stroke="#6e6a60" strokeWidth={3} />); cx += bw; j++; }
    out.push(<path key={`h${r}`} d={`M ${x} ${y + r * 34} H ${x + w}`} stroke="#6e6a60" strokeWidth={3} />);
  }
  return <g>{out}</g>;
};

/** 1080-wide stage. Ground line of the hilltop is y=1250. */
export const Site: React.FC<{ s?: Stage; t?: number }> = ({ s = {}, t = 0 }) => {
  const v = (k: keyof Stage) => cl(s[k] ?? 0);
  const night = v("night");
  const G = 1250; // foot of the walls
  return (
    <g>
      {/* sky */}
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7cb8e8" /><stop offset="1" stopColor="#d6ecf6" /></linearGradient>
        <linearGradient id="skyN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c1430" /><stop offset="1" stopColor="#2a3460" /></linearGradient>
      </defs>
      <rect x={-400} y={-600} width={1880} height={3200} fill="url(#sky)" />
      <rect x={-400} y={-600} width={1880} height={3200} fill="url(#skyN)" opacity={night} />
      {night > 0 && Array.from({ length: 30 }, (_, i) => <circle key={i} cx={rndS(i) * 1080} cy={rndS(i + 50) * 700} r={1.5 + rndS(i + 9) * 2} fill="#fff" opacity={night * (0.5 + 0.5 * Math.sin(t * 2 + i))} />)}
      <circle cx={840} cy={300} r={60} fill={night > 0.5 ? "#f2ecc8" : "#ffe27a"} opacity={0.95} />
      {[[180, 260, 1], [620, 200, 0.8]].map(([x, y, sc], i) => (
        <g key={i} transform={`translate(${x + ((t * 12) % 200)} ${y}) scale(${sc})`} opacity={1 - night * 0.7}>
          <ellipse cx={0} cy={0} rx={90} ry={34} fill="#fff" /><ellipse cx={-50} cy={10} rx={60} ry={26} fill="#fff" /><ellipse cx={55} cy={8} rx={66} ry={28} fill="#fff" />
        </g>
      ))}
      {/* far mountains */}
      <path d="M 0 900 L 140 640 L 260 780 L 420 560 L 560 760 L 700 600 L 860 790 L 1000 650 L 1080 720 V 1000 H 0 Z" fill="#8aa0b8" />
      <path d="M 420 560 L 470 630 L 445 620 L 420 650 L 395 618 L 375 625 Z M 700 600 L 740 655 L 715 648 L 700 668 L 683 646 L 662 652 Z" fill="#f2f4f8" />
      {/* forest belt */}
      <path d="M 0 960 Q 270 900 540 940 T 1080 930 V 1340 H 0 Z" fill="#5a8a4a" />
      {Array.from({ length: 22 }, (_, i) => <Pine key={i} x={i * 52 + rndS(i) * 20} y={980 + rndS(i + 3) * 30} s={0.55 + rndS(i + 7) * 0.25} c={i % 3 ? "#2e5a34" : "#3a6a3a"} />)}
      {/* hill */}
      <path d="M -400 1420 L -40 1300 Q 160 1120 540 1110 Q 920 1120 1120 1300 L 1480 1420 V 2700 H -400 Z" fill="#7aa858" stroke={INK} strokeWidth={4} />
      <path d="M -400 1520 Q 540 1420 1480 1520 V 2700 H -400 Z" fill="#6a9a4a" />
      {/* river: from the left, around the foot of the hill, out to the bottom right */}
      <path d="M -20 1090 C 120 1150 60 1330 220 1420 C 380 1510 700 1480 860 1560 C 980 1620 1040 1720 1100 1780 L 1100 1880 C 1020 1800 960 1700 840 1640 C 680 1560 360 1600 180 1490 C 20 1390 80 1220 -20 1170 Z" fill="#4a8ac8" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 6 }, (_, i) => { const p = ((t * 0.08 + i / 6) % 1); return <path key={i} d={`M ${180 + p * 700} ${1480 + p * 80} q 20 -8 40 0`} stroke="#bfe4ff" strokeWidth={4} fill="none" />; })}
      {/* moat (fed from the river) */}
      {v("moat") > 0 && (
        <g opacity={v("moat")}>
          <path d={`M 70 ${G + 10} H 1010 L 1030 ${G + 80} H 50 Z`} fill="#3a7ab8" stroke={INK} strokeWidth={4} />
          <path d={`M 60 ${G + 60} C 40 ${G + 120} 120 ${G + 150} 200 1420`} stroke="#3a7ab8" strokeWidth={30} fill="none" />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${150 + i * 220 + ((t * 20) % 60)} ${G + 46} q 18 -8 36 0`} stroke="#bfe4ff" strokeWidth={3} fill="none" />)}
        </g>
      )}
      {/* the village (always) */}
      <Hut x={300} y={G - 60} s={0.9} smoke={1} t={t} />
      <Hut x={560} y={G - 80} s={1.05} smoke={1} t={t + 1.3} />
      <Hut x={790} y={G - 56} s={0.85} t={t} />
      <Hut x={430} y={G - 10} s={0.8} />
      <Hut x={690} y={G - 4} s={0.78} />
      {/* well in the courtyard */}
      {v("well") > 0 && (
        <g opacity={v("well")} transform={`translate(160 ${G - 30})`}>
          <ellipse cx={0} cy={0} rx={46} ry={14} fill="#3a3a3a" stroke={INK} strokeWidth={4} />
          <path d="M -46 0 V 40 Q 0 56 46 40 V 0" fill="#9a968c" stroke={INK} strokeWidth={4} />
          <path d="M -40 0 V -70 M 40 0 V -70 M -50 -70 H 50" stroke="#6a4a30" strokeWidth={8} strokeLinecap="round" />
          <path d="M 0 -70 V -20" stroke="#5a4a3a" strokeWidth={3} /><rect x={-10} y={-24} width={20} height={18} fill="#8a5a32" stroke={INK} strokeWidth={2} />
        </g>
      )}
      {/* watch tower: tall keep behind the village */}
      {v("watch") > 0 && (
        <g transform={`translate(560 ${G - 120}) scale(1 ${v("watch")})`}>
          <rect x={-60} y={-520} width={120} height={520} fill="#b4b0a6" stroke={INK} strokeWidth={5} />
          <StoneRows x={-60} y={-520} w={120} h={520} seed={7} />
          {[-60, -20, 20].map((x) => <rect key={x} x={x} y={-556} width={28} height={36} fill="#b4b0a6" stroke={INK} strokeWidth={4} />)}
          <rect x={-14} y={-440} width={28} height={50} rx={14} fill="#2a2018" />
          <path d="M 0 -556 V -640" stroke="#5a3a22" strokeWidth={6} />
          <path d={`M 0 -640 L ${60 + 6 * Math.sin(t * 4)} -620 L 0 -600 Z`} fill="#c8302a" stroke={INK} strokeWidth={3} />
        </g>
      )}
      {/* palisade: sharpened logs */}
      {v("palisade") > 0 && (
        <g>
          {Array.from({ length: 28 }, (_, i) => {
            const x = 80 + i * 34, h = 150 + rndS(i) * 20, a = cl(v("palisade") * 28 - i);
            if (a <= 0) return null;
            const hb = h * a * (1 - 0.25 * v("burnt")) * (1 - v("palOut"));
            return <path key={i} d={`M ${x - 16} ${G + 6} V ${G - hb + 26} L ${x} ${G - hb} L ${x + 16} ${G - hb + 26} V ${G + 6} Z`} fill={v("burnt") > 0.5 ? "#2e1e14" : i % 2 ? "#8a5a32" : "#7a4e2a"} stroke={INK} strokeWidth={4} strokeLinejoin="round" opacity={1 - v("palOut")} />;
          })}
          <path d={`M 64 ${G - 60} H ${64 + 952 * v("palisade")}`} stroke="#5a3a1e" strokeWidth={8} opacity={(1 - v("burnt")) * (1 - v("palOut"))} />
        </g>
      )}
      {/* stone wall with a gate */}
      {v("wall") > 0 && (() => {
        const h = 230 * v("wall"), top = G - h;
        return (
          <g>
            <rect x={70} y={top} width={940} height={h + 8} fill="#b4b0a6" stroke={INK} strokeWidth={5} />
            <clipPath id="wallC"><rect x={70} y={top} width={940} height={h + 8} /></clipPath>
            <g clipPath="url(#wallC)"><StoneRows x={70} y={G - 230} w={940} h={238} seed={3} /></g>
            {/* gate arch */}
            <path d={`M 480 ${G + 8} V ${Math.max(top + 30, G - 120)} Q 540 ${Math.max(top, G - 180)} 600 ${Math.max(top + 30, G - 120)} V ${G + 8} Z`} fill="#2a2018" stroke={INK} strokeWidth={5} />
            {/* portcullis */}
            {v("portcullis") > 0 && (
              <g clipPath="url(#gateC)">
                <clipPath id="gateC"><path d={`M 480 ${G + 8} V ${G - 120} Q 540 ${G - 180} 600 ${G - 120} V ${G + 8} Z`} /></clipPath>
                <g transform={`translate(0 ${-190 * (1 - v("portcullis"))})`}>
                  {[492, 516, 540, 564, 588].map((x) => <path key={x} d={`M ${x} ${G - 190} V ${G + 4} l -5 10 m 5 -10 l 5 10`} stroke="#3a3e44" strokeWidth={7} />)}
                  {[G - 150, G - 110, G - 70, G - 30].map((y) => <path key={y} d={`M 480 ${y} H 600`} stroke="#3a3e44" strokeWidth={7} />)}
                </g>
              </g>
            )}
            {/* crenellations */}
            {v("crenel") > 0 && Array.from({ length: 16 }, (_, i) => i % 2 === 0 && <rect key={i} x={70 + i * 58.75} y={top - 44 * v("crenel")} width={58.75} height={44 * v("crenel")} fill="#b4b0a6" stroke={INK} strokeWidth={5} />)}
          </g>
        );
      })()}
      {/* round corner towers */}
      {v("towers") > 0 && [70, 1010].map((x) => {
        const h = 360 * v("towers");
        return (
          <g key={x}>
            <rect x={x - 70} y={G - h} width={140} height={h + 8} fill="#a8a49a" stroke={INK} strokeWidth={5} />
            <path d={`M ${x - 40} ${G - h} V ${G + 8} M ${x + 40} ${G - h} V ${G + 8}`} stroke="#8a867c" strokeWidth={6} opacity={0.6} />
            <rect x={x - 8} y={G - h + 80} width={16} height={46} rx={8} fill="#2a2018" />
            <path d={`M ${x - 84} ${G - h + 4} L ${x} ${G - h - 120 * v("towers")} L ${x + 84} ${G - h + 4} Z`} fill="#7a3a2a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          </g>
        );
      })}
      {/* drawbridge (lowered when bridge = 1, up when 0 < bridge < … handled by caller) */}
      {v("bridge") > 0 && (
        <g transform={`translate(540 ${G + 8}) scale(1 ${v("bridge")})`}>
          <path d="M -62 0 L -76 96 H 76 L 62 0 Z" fill="#8a5a32" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          {[-40, -12, 16, 44].map((x) => <path key={x} d={`M ${x} 4 L ${x * 1.2} 92`} stroke="#5a3a1e" strokeWidth={3} />)}
          <path d="M -60 0 L -100 -170 M 60 0 L 100 -170" stroke="#4a4e54" strokeWidth={5} strokeDasharray="10 6" />
        </g>
      )}
      {/* night: lit windows/torches */}
      {night > 0 && [300, 560, 790].map((x, i) => <circle key={x} cx={x} cy={G - 100 - i * 4} r={16} fill="#ffb84a" opacity={night * (0.7 + 0.3 * Math.sin(t * 7 + i))} />)}
    </g>
  );
};

// ── the enemy ────────────────────────────────────────────────────────────────────
//   Raider — red soldier: steel nasal helmet over a mail coif, red surcoat (tabard) with a dark-red border over a
//   mail shirt (mail shows at the sleeves and below the hem), leather belt, brown boots. Same 400x800 rig.
//   weapon: "sword" (with a round red shield) | "spear" | "bow" (arrow drawn) | "torch" | "ram" (hands forward, for
//   carrying the battering ram) | "ladder". step = walk cycle, mood "stern" | "shout".
const RED = "#b3262a", RED_D = "#7e161c", MAIL = "#8c9098", MAIL_D = "#5e626a", STEEL = "#a8aeb6", STEEL_D = "#6e747c", LEATHER = "#5a3a22";
const MailPattern: React.FC<{ id: string }> = ({ id }) => (
  <pattern id={id} width="12" height="10" patternUnits="userSpaceOnUse">
    <rect width="12" height="10" fill={MAIL} />
    <path d="M 0 5 Q 3 0 6 5 Q 9 0 12 5" stroke={MAIL_D} strokeWidth={1.6} fill="none" />
    <path d="M -6 10 Q -3 5 0 10 Q 3 5 6 10 Q 9 5 12 10" stroke={MAIL_D} strokeWidth={1.6} fill="none" />
  </pattern>
);
const MailArm: React.FC<{ sx: number; ex: number; ey: number; hx: number; hy: number; pid: string }> = ({ sx, ex, ey, hx, hy, pid }) => (
  <g>
    <path d={`M ${sx} 466 L ${ex} ${ey} L ${hx} ${hy}`} stroke={INK} strokeWidth={42} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d={`M ${sx} 466 L ${ex} ${ey} L ${hx} ${hy}`} stroke={`url(#${pid})`} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    {/* leather glove */}
    <circle cx={hx} cy={hy} r={19} fill={LEATHER} stroke={INK} strokeWidth={4} />
  </g>
);
export type Weapon = "sword" | "spear" | "bow" | "torch" | "ram" | "ladder";
export const Raider: React.FC<{ weapon?: Weapon; mood?: "stern" | "shout"; blink?: number; step?: number; height?: number; t?: number; seed?: number; swing?: number }> = ({ weapon = "sword", mood = "stern", blink = 0, step = 0, height = 800, t = 0, seed = 0, swing = 0 }) => {
  const pid = `mail${seed}`;
  const skin = ["#d9a47c", "#c89068", "#e0b08a"][seed % 3];
  const open = 10 * (1 - cl(blink));
  const A: Record<Weapon, [number, number, number, number, number, number, number, number]> = {
    sword: [84, 540, 96, 600, 330, 500 - swing * 90, 360, 440 - swing * 150],
    spear: [84, 540, 130, 590, 320, 520, 300, 470],
    bow: [60, 470, 0, 470, 320, 480, 250, 462],
    torch: [84, 540, 80, 630, 330, 470, 360, 380],
    ram: [90, 500, 60, 560, 310, 500, 340, 560],
    ladder: [90, 470, 120, 400, 310, 470, 280, 400],
  };
  const [lx, ley, lhx, lhy, rx, rey, rhx, rhy] = A[weapon];
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <defs><MailPattern id={pid} /></defs>
      {/* spear shaft behind the body */}
      {weapon === "spear" && (
        <g>
          <path d="M 300 -120 L 300 790" stroke={INK} strokeWidth={16} strokeLinecap="round" />
          <path d="M 300 -120 L 300 790" stroke="#8a6238" strokeWidth={10} strokeLinecap="round" />
          <path d="M 300 -210 L 318 -130 L 300 -116 L 282 -130 Z" fill={STEEL} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 300 -204 V -124" stroke={STEEL_D} strokeWidth={2} />
          <path d="M 292 -116 h 16 v 10 h -16 Z" fill={LEATHER} stroke={INK} strokeWidth={2} />
        </g>
      )}
      <Leg side={-1} lift={cl(-step)} />
      <Leg side={1} lift={cl(step)} />
      {/* red legs + boots over the shared leg: recolour */}
      {[-1, 1].map((side) => { const x = 200 + side * 32, up = cl(side * step) * 24; return (
        <g key={side} transform={`translate(0 ${-up})`}>
          <path d={`M ${x} 646 L ${x - side * 4} 712`} stroke={MAIL_D} strokeWidth={30} strokeLinecap="round" />
          <path d={`M ${x - side * 4 - 17} 712 L ${x - side * 4 + 17} 712 L ${x - side * 4 + 16} 752 L ${x - side * 4 - 16} 752 Z`} fill={LEATHER} stroke={INK} strokeWidth={3.5} />
        </g>
      ); })}
      {/* mail shirt hem below the surcoat */}
      <path d="M 96 600 L 84 668 Q 200 690 316 668 L 304 600 Z" fill={`url(#${pid})`} stroke={INK} strokeWidth={5} />
      {/* surcoat */}
      <path d="M 200 398 C 284 398 304 470 300 548 L 314 650 C 264 664 136 664 86 650 L 100 548 C 96 470 116 398 200 398 Z" fill={RED} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 92 640 C 140 652 260 652 308 640" stroke={RED_D} strokeWidth={10} fill="none" />
      <path d="M 200 470 V 650" stroke={RED_D} strokeWidth={4} opacity={0.7} />
      {/* emblem: a gold chevron */}
      <path d="M 150 540 L 200 486 L 250 540 L 250 566 L 200 512 L 150 566 Z" fill="#e0b040" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M 104 566 Q 200 584 296 566" stroke={LEATHER} strokeWidth={13} fill="none" />
      <rect x={186} y={566} width={28} height={22} rx={3} fill="none" stroke="#c8a040" strokeWidth={4} />
      {/* scabbard */}
      {weapon !== "sword" && <path d="M 116 576 L 92 690" stroke={LEATHER} strokeWidth={14} strokeLinecap="round" />}
      {/* mail collar (coif) */}
      <path d="M 128 420 C 140 390 170 380 200 380 C 230 380 260 390 272 420 C 250 436 226 432 200 444 C 174 432 150 436 128 420 Z" fill={`url(#${pid})`} stroke={INK} strokeWidth={5} />
      {weapon === "sword" && (
        <g>
          {/* round shield on the left arm */}
          <circle cx={92} cy={560} r={92} fill={RED} stroke={INK} strokeWidth={6} />
          <circle cx={92} cy={560} r={78} fill="none" stroke={RED_D} strokeWidth={8} />
          <circle cx={92} cy={560} r={22} fill={STEEL} stroke={INK} strokeWidth={4} />
          {[0, 1, 2, 3, 4, 5].map((i) => { const a = i * Math.PI / 3; return <circle key={i} cx={92 + Math.cos(a) * 64} cy={560 + Math.sin(a) * 64} r={4} fill={STEEL_D} />; })}
        </g>
      )}
      {weapon !== "sword" && <MailArm sx={112} ex={lx} ey={ley} hx={lhx} hy={lhy} pid={pid} />}
      {weapon === "bow" && (
        <g>
          <path d="M 10 300 Q -40 470 10 640" stroke={INK} strokeWidth={14} fill="none" strokeLinecap="round" />
          <path d="M 10 300 Q -40 470 10 640" stroke="#7a4e28" strokeWidth={8} fill="none" strokeLinecap="round" />
          <path d={`M 10 300 L ${rhx} ${rhy} L 10 640`} stroke="#e8e0c8" strokeWidth={2.5} fill="none" />
          <path d={`M ${rhx + 10} ${rhy} L -50 470`} stroke="#8a6238" strokeWidth={5} />
          <path d="M -50 470 l 18 -8 v 16 Z" fill={STEEL} stroke={INK} strokeWidth={2} />
          <path d={`M ${rhx + 4} ${rhy - 6} l 18 -8 m -18 14 l 18 8`} stroke="#e8e0c8" strokeWidth={4} />
        </g>
      )}
      {weapon === "ladder" && (
        <g>
          <path d="M 60 120 L 120 700 M 300 120 L 280 700" stroke={INK} strokeWidth={18} strokeLinecap="round" />
          <path d="M 60 120 L 120 700 M 300 120 L 280 700" stroke="#a07040" strokeWidth={11} strokeLinecap="round" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M ${64 + i * 8} ${160 + i * 80} L ${298 - i * 2.4} ${160 + i * 80}`} stroke="#a07040" strokeWidth={9} />)}
        </g>
      )}
      <MailArm sx={288} ex={rx} ey={rey} hx={rhx} hy={rhy} pid={pid} />
      {weapon === "sword" && (
        <g transform={`rotate(${-20 + swing * 70} ${rhx} ${rhy})`}>
          <path d={`M ${rhx - 5} ${rhy - 18} L ${rhx - 5} ${rhy - 230} L ${rhx} ${rhy - 256} L ${rhx + 5} ${rhy - 230} L ${rhx + 5} ${rhy - 18} Z`} fill="#d8dee6" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
          <path d={`M ${rhx} ${rhy - 24} V ${rhy - 236}`} stroke="#9aa2ac" strokeWidth={2} />
          <path d={`M ${rhx - 34} ${rhy - 18} H ${rhx + 34}`} stroke={INK} strokeWidth={12} strokeLinecap="round" />
          <path d={`M ${rhx - 32} ${rhy - 18} H ${rhx + 32}`} stroke="#c8a040" strokeWidth={7} strokeLinecap="round" />
          <circle cx={rhx} cy={rhy + 22} r={9} fill="#c8a040" stroke={INK} strokeWidth={3} />
        </g>
      )}
      {weapon === "torch" && (
        <g>
          <path d={`M ${rhx} ${rhy + 20} L ${rhx + 8} ${rhy - 90}`} stroke={INK} strokeWidth={16} strokeLinecap="round" />
          <path d={`M ${rhx} ${rhy + 20} L ${rhx + 8} ${rhy - 90}`} stroke="#6a4424" strokeWidth={10} strokeLinecap="round" />
          <path d={`M ${rhx + 8} ${rhy - 84} h 0`} stroke="#3a2a1a" strokeWidth={22} strokeLinecap="round" />
          <Flame x={rhx + 8} y={rhy - 94} s={1.1} t={t} seed={seed} />
        </g>
      )}
      {/* head: face inside the mail coif, steel nasal helmet */}
      <path d="M 120 300 C 112 200 150 150 200 150 C 250 150 288 200 280 300 C 282 360 260 404 200 410 C 140 404 118 360 120 300 Z" fill={`url(#${pid})`} stroke={INK} strokeWidth={LINE} />
      <path d="M 146 250 C 150 220 172 206 200 206 C 228 206 250 220 254 250 C 258 320 246 370 200 380 C 154 370 142 320 146 250 Z" fill={skin} stroke={INK} strokeWidth={4.5} />
      <path d="M 158 334 C 170 352 186 356 200 352 C 214 356 230 352 242 334" stroke="#4a2e1a" strokeWidth={9} fill="none" strokeLinecap="round" />
      <Brow color="#2a1a10" y={258} dx={30} w={8} tilt={10} len={18} arch={-2} />
      <Eyes open={open} px={0} iris="#3a2a1a" y={280} dx={30} rx={11} />
      {mood === "shout" ? <ellipse cx={200} cy={346} rx={16} ry={14} fill="#4a1914" stroke={INK} strokeWidth={3.5} /> : <path d="M 184 346 Q 200 342 216 346" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />}
      {/* helmet */}
      <path d="M 132 232 C 132 150 168 112 200 104 C 232 112 268 150 268 232 Z" fill={STEEL} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 200 104 V 232" stroke={STEEL_D} strokeWidth={4} />
      <path d="M 150 160 C 160 132 180 118 198 112" stroke="#e4e8ee" strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M 126 226 H 274 V 246 H 126 Z" fill={STEEL_D} stroke={INK} strokeWidth={4} />
      <path d="M 192 244 h 16 v 60 l -8 8 l -8 -8 Z" fill={STEEL} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    </svg>
  );
};

/** flickering flame, base at (x, y) */
export const Flame: React.FC<{ x: number; y: number; s: number; t: number; seed?: number }> = ({ x, y, s, t, seed = 0 }) => {
  const f = (k: number) => Math.sin(t * (11 + k) + seed * 1.7 + k) * 0.5 + 0.5;
  const h = 70 + 18 * f(1), w = 26 + 6 * f(2), lean = 10 * (f(3) - 0.5);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M ${-w} 0 Q ${-w - 4} ${-h * 0.5} ${lean} ${-h} Q ${w + 4} ${-h * 0.5} ${w} 0 Q 0 ${12} ${-w} 0 Z`} fill="#ff7a1a" stroke={INK} strokeWidth={3} />
      <path d={`M ${-w * 0.6} 0 Q ${-w * 0.6} ${-h * 0.4} ${lean * 0.7} ${-h * 0.7} Q ${w * 0.6} ${-h * 0.4} ${w * 0.6} 0 Z`} fill="#ffc83a" />
      <path d={`M ${-w * 0.25} 0 Q ${-w * 0.3} ${-h * 0.2} ${lean * 0.4} ${-h * 0.4} Q ${w * 0.3} ${-h * 0.2} ${w * 0.25} 0 Z`} fill="#fff2b0" />
    </g>
  );
};
