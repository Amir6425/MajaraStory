import React from "react";
import { random } from "remotion";
import { Saddam, SaddamProps } from "../characters/Saddam";
import { Soldier, SoldierProps } from "../characters/Soldier";

// Shared scene pieces for video 01 (all SVG, drawn in a 1080x1920 scene box).
export const INK = "#1d1512";
export const W = 1080;
export const H = 1920;

export type Mood = "night" | "day" | "sunset" | "dusk";
const SKY: Record<Mood, [string, string]> = {
  night: ["#0b1430", "#2b3f78"],
  day: ["#4f9fe0", "#cbe8ff"],
  sunset: ["#5b3a78", "#ffb877"],
  dusk: ["#1d2550", "#7b6aa8"],
};
const GROUND: Record<Mood, [string, string]> = {
  night: ["#3b4466", "#262c47"],
  day: ["#e6c88d", "#cfa865"],
  sunset: ["#d79a6a", "#a8704f"],
  dusk: ["#5d5577", "#3a3555"],
};

// ── placing a 400x800 character inside a scene svg: x = centre of feet, y = ground line, h = height in px
export const Place: React.FC<{ x: number; y: number; h: number; flip?: boolean; children: React.ReactNode; opacity?: number; rot?: number }> = ({ x, y, h, flip, children, opacity = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -1 : 1} 1) translate(${-h / 4} ${-h * 0.965})`} opacity={opacity}>
    {children}
  </g>
);
export const SaddamAt: React.FC<{ x: number; y: number; h: number; flip?: boolean; opacity?: number } & SaddamProps> = ({ x, y, h, flip, opacity, ...p }) => (
  <Place x={x} y={y} h={h} flip={flip} opacity={opacity}><Saddam {...p} height={h} /></Place>
);
export const SoldierAt: React.FC<{ x: number; y: number; h: number; flip?: boolean; opacity?: number } & SoldierProps> = ({ x, y, h, flip, opacity, ...p }) => (
  <Place x={x} y={y} h={h} flip={flip} opacity={opacity}><Soldier {...p} height={h} /></Place>
);

// ── sky + ground + stars
export const Backdrop: React.FC<{ mood: Mood; horizon?: number; stars?: boolean; id: string }> = ({ mood, horizon = 1000, stars, id }) => {
  const [s0, s1] = SKY[mood];
  const [g0, g1] = GROUND[mood];
  return (
    <g>
      <defs>
        <linearGradient id={`sky-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={s0} />
          <stop offset="1" stopColor={s1} />
        </linearGradient>
        <linearGradient id={`gr-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={g0} />
          <stop offset="1" stopColor={g1} />
        </linearGradient>
      </defs>
      <rect x={-400} y={-400} width={W + 800} height={horizon + 400} fill={`url(#sky-${id})`} />
      {(stars ?? mood === "night") &&
        Array.from({ length: 70 }, (_, i) => (
          <circle key={i} cx={random(`sx${i}`) * W} cy={random(`sy${i}`) * horizon * 0.8} r={1 + random(`sr${i}`) * 2.4} fill="#fff" opacity={0.35 + random(`so${i}`) * 0.6} />
        ))}
      <rect x={-400} y={horizon} width={W + 800} height={H - horizon + 600} fill={`url(#gr-${id})`} />
      {/* pebbles */}
      {Array.from({ length: 40 }, (_, i) => (
        <ellipse key={i} cx={random(`px${i}`) * W} cy={horizon + 40 + random(`py${i}`) * (H - horizon)} rx={6 + random(`pr${i}`) * 10} ry={3 + random(`pr${i}`) * 4}
          fill={mood === "day" ? "#b98f55" : "#1f2440"} opacity={0.35} />
      ))}
    </g>
  );
};

export const Moon: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g>
    <circle cx={x} cy={y} r={90} fill="#fff6d8" opacity={0.12} />
    <circle cx={x} cy={y} r={52} fill="#fff4cf" />
    <circle cx={x + 20} cy={y - 8} r={44} fill="#2b3f78" opacity={0.0} />
  </g>
);

// ── date palm
export const Palm: React.FC<{ x: number; y: number; s?: number; mood?: Mood; lean?: number }> = ({ x, y, s = 1, mood = "day", lean = 0 }) => {
  const dark = mood === "night" || mood === "dusk";
  const trunk = dark ? "#3c3a52" : mood === "sunset" ? "#7a4d3a" : "#8a6440";
  const leaf = dark ? "#2d5a52" : mood === "sunset" ? "#3e6a4a" : "#3f9a4a";
  const leaf2 = dark ? "#244842" : mood === "sunset" ? "#2f553b" : "#2f7d3b";
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${lean})`}>
      <path d="M -14 0 C -10 -120 -2 -260 8 -380 L 26 -380 C 18 -260 12 -120 14 0 Z" fill={trunk} stroke={INK} strokeWidth={5} />
      {[-330, -270, -210, -150, -90, -30].map((yy) => (
        <path key={yy} d={`M ${-10 + (yy + 380) * 0.02} ${yy} h 24`} stroke={INK} strokeWidth={3} opacity={0.5} />
      ))}
      <g transform="translate(17 -384)">
        {[-160, -120, -75, -30, 15, 60, 105, 150, 195].map((a, i) => (
          <path key={a} transform={`rotate(${a})`} d="M 0 0 C 50 -30 110 -20 150 20 C 110 4 50 6 0 8 Z" fill={i % 2 ? leaf : leaf2} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        ))}
        <circle r={12} fill="#a8592a" stroke={INK} strokeWidth={3} />
      </g>
    </g>
  );
};

// ── mud-brick farmhouse with a blue door
export const Farmhouse: React.FC<{ x: number; y: number; s?: number; mood?: Mood; doorOpen?: number; dark?: boolean }> = ({ x, y, s = 1, mood = "day", doorOpen = 0, dark }) => {
  const night = mood === "night" || dark;
  const wall = night ? "#59546e" : "#c89a63";
  const wallS = night ? "#433f57" : "#a57b48";
  const door = night ? "#2a4f8a" : "#3d7fd6";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -260 0 V -300 H 140 V 0 Z" fill={wall} stroke={INK} strokeWidth={6} />
      <path d="M 140 0 V -300 L 260 -250 V 0 Z" fill={wallS} stroke={INK} strokeWidth={6} />
      <path d="M -275 -300 H 150 L 270 -250" stroke={INK} strokeWidth={10} fill="none" />
      {/* bricks */}
      {Array.from({ length: 9 }, (_, r) => Array.from({ length: 6 }, (_, c) => (
        <rect key={`${r}-${c}`} x={-250 + c * 64 + (r % 2) * 32} y={-290 + r * 32} width={50} height={22} rx={3} fill="none" stroke={wallS} strokeWidth={2} opacity={0.7} />
      )))}
      {/* window */}
      <rect x={-210} y={-220} width={70} height={60} fill={night ? "#1a1c2c" : "#3a2a1c"} stroke={INK} strokeWidth={5} />
      <path d="M -175 -220 V -160" stroke="#7a5532" strokeWidth={5} />
      {/* door + frame */}
      <rect x={-20} y={-200} width={110} height={200} fill="#1a1520" stroke={INK} strokeWidth={5} />
      <path d={`M -20 -200 L ${-20 + 110 * (1 - doorOpen * 0.75)} ${-200 - doorOpen * 18} L ${-20 + 110 * (1 - doorOpen * 0.75)} ${doorOpen * 18} L -20 0 Z`}
        fill={door} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <rect x={-40} y={-222} width={150} height={20} fill="#6b4a2a" stroke={INK} strokeWidth={4} />
    </g>
  );
};

// ── palace with domes and arches
export const Palace: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -420 0 V -330 H 420 V 0 Z" fill="#f1e2c4" stroke={INK} strokeWidth={7} />
    <path d="M -440 -330 H 440 V -360 H -440 Z" fill="#d9c49a" stroke={INK} strokeWidth={6} />
    {[-300, -150, 0, 150, 300].map((ax) => (
      <g key={ax}>
        <path d={`M ${ax - 50} 0 V -170 Q ${ax} -250 ${ax + 50} -170 V 0 Z`} fill="#7c5b3a" stroke={INK} strokeWidth={5} />
        <path d={`M ${ax - 38} 0 V -165 Q ${ax} -228 ${ax + 38} -165 V 0`} fill="none" stroke="#e7c870" strokeWidth={4} />
      </g>
    ))}
    {/* domes */}
    <path d="M -150 -360 C -150 -520 150 -520 150 -360 Z" fill="#3aa5c8" stroke={INK} strokeWidth={7} />
    <path d="M -110 -380 C -100 -470 -20 -500 30 -500" fill="none" stroke="#9ee0f2" strokeWidth={8} strokeLinecap="round" />
    <path d="M 0 -515 V -560" stroke={INK} strokeWidth={6} />
    <circle cx={0} cy={-566} r={10} fill="#e7c870" stroke={INK} strokeWidth={4} />
    {[-340, 340].map((dx) => (
      <g key={dx}>
        <path d={`M ${dx - 70} -360 C ${dx - 70} -450 ${dx + 70} -450 ${dx + 70} -360 Z`} fill="#3aa5c8" stroke={INK} strokeWidth={6} />
        <path d={`M ${dx} -444 V -476`} stroke={INK} strokeWidth={5} />
      </g>
    ))}
    {/* minaret-like towers */}
    {[-470, 470].map((dx) => (
      <g key={dx}>
        <rect x={dx - 26} y={-560} width={52} height={560} fill="#e8d6b1" stroke={INK} strokeWidth={6} />
        <path d={`M ${dx - 36} -560 H ${dx + 36} L ${dx} -630 Z`} fill="#3aa5c8" stroke={INK} strokeWidth={5} />
        <rect x={dx - 36} y={-420} width={72} height={18} fill="#d9c49a" stroke={INK} strokeWidth={4} />
      </g>
    ))}
  </g>
);

// ── bronze statue of Saddam (the uniform rig, arm raised, through a bronze filter) on a stone plinth
export const Statue: React.FC<{ x: number; y: number; h: number; id: string }> = ({ x, y, h, id }) => {
  const plinthW = h * 0.42;
  const plinthH = h * 0.5;
  return (
    <g>
      <defs>
        <filter id={`bronze-${id}`} colorInterpolationFilters="sRGB">
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncR type="table" tableValues="0.16 0.55 0.86 1" />
            <feFuncG type="table" tableValues="0.10 0.36 0.62 0.86" />
            <feFuncB type="table" tableValues="0.05 0.16 0.30 0.5" />
          </feComponentTransfer>
        </filter>
        <linearGradient id={`plinth-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#cfc6b5" />
          <stop offset="0.6" stopColor="#efe8da" />
          <stop offset="1" stopColor="#b9af9c" />
        </linearGradient>
      </defs>
      {/* plinth */}
      <rect x={x - plinthW / 2 - 30} y={y - 40} width={plinthW + 60} height={40} fill="#b9af9c" stroke={INK} strokeWidth={6} />
      <rect x={x - plinthW / 2} y={y - plinthH} width={plinthW} height={plinthH - 40} fill={`url(#plinth-${id})`} stroke={INK} strokeWidth={6} />
      <rect x={x - plinthW / 2 - 18} y={y - plinthH - 24} width={plinthW + 36} height={28} fill="#d8cfbd" stroke={INK} strokeWidth={6} />
      <rect x={x - plinthW * 0.3} y={y - plinthH * 0.62} width={plinthW * 0.6} height={plinthH * 0.22} rx={6} fill="#c2a24e" stroke={INK} strokeWidth={4} />
      {/* figure */}
      <g filter={`url(#bronze-${id})`}>
        <SaddamAt x={x} y={y - plinthH - 18} h={h} variant="uniform" mood="stern" wave={0.92} />
      </g>
      {/* rim light */}
      <ellipse cx={x - h * 0.08} cy={y - plinthH - h * 0.62} rx={h * 0.05} ry={h * 0.12} fill="#fff1c8" opacity={0.18} />
    </g>
  );
};

// ── framed portrait: head and shoulders of the rig, cropped
export const Portrait: React.FC<{ x: number; y: number; w: number; variant: "suit" | "uniform"; id: string; tilt?: number }> = ({ x, y, w, variant, id, tilt = 0 }) => {
  const h = w * 1.3;
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
      <defs><clipPath id={`pc-${id}`}><rect x={-w / 2} y={-h / 2} width={w} height={h} /></clipPath></defs>
      <rect x={-w / 2 - 18} y={-h / 2 - 18} width={w + 36} height={h + 36} fill="#c99a3c" stroke={INK} strokeWidth={6} />
      <rect x={-w / 2 - 8} y={-h / 2 - 8} width={w + 16} height={h + 16} fill="none" stroke="#8a6420" strokeWidth={4} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={variant === "suit" ? "#3b5f8a" : "#7a3b33"} />
      <g clipPath={`url(#pc-${id})`}>
        <SaddamAt x={0} y={h * 1.25} h={w * 2.6} variant={variant} mood={variant === "suit" ? "smug" : "stern"} />
      </g>
    </g>
  );
};

// ── underground hideout cross-section: soil, the box, vent pipe, hatch; Saddam lying inside with cash and pistol
export const Hideout: React.FC<{ y: number; mood: Mood; saddam?: boolean; ventGlow?: number; hatchGlow?: number; id: string }> = ({ y, mood, saddam = true, ventGlow = 0, hatchGlow = 0, id }) => {
  const box = { x: 230, y: y + 140, w: 620, h: 330 };
  return (
    <g>
      <defs>
        <pattern id={`soil-${id}`} width={60} height={60} patternUnits="userSpaceOnUse">
          <rect width={60} height={60} fill="#8a5a34" />
          <circle cx={12} cy={14} r={4} fill="#6f4627" /><circle cx={42} cy={36} r={5} fill="#a06a3e" /><circle cx={24} cy={50} r={3} fill="#5e3a20" />
        </pattern>
        <pattern id={`sand-${id}`} width={50} height={50} patternUnits="userSpaceOnUse">
          <rect width={50} height={50} fill="#d6a865" />
          <circle cx={10} cy={10} r={3} fill="#c4924f" /><circle cx={34} cy={30} r={4} fill="#e5bd7f" /><circle cx={22} cy={42} r={2.5} fill="#b9864a" />
        </pattern>
      </defs>
      <rect x={-200} y={y} width={W + 400} height={H} fill={`url(#soil-${id})`} />
      <path d={`M -200 ${y} H ${W + 200}`} stroke={INK} strokeWidth={7} />
      {/* strata */}
      {[110, 520, 700].map((d, i) => (
        <path key={d} d={`M -200 ${y + d} Q 270 ${y + d + (i % 2 ? 24 : -18)} 540 ${y + d} T ${W + 200} ${y + d}`} stroke="#5e3a20" strokeWidth={5} fill="none" opacity={0.6} />
      ))}
      {/* shaft from the hatch */}
      <rect x={640} y={y} width={150} height={box.y - y} fill={`url(#sand-${id})`} stroke={INK} strokeWidth={5} />
      <rect x={636} y={y - 14} width={158} height={20} rx={3} fill="#6b4a2a" stroke={INK} strokeWidth={4} />
      {hatchGlow > 0 && <rect x={636} y={y - 14} width={158} height={20} fill="#ff6a5a" opacity={hatchGlow * 0.8} />}
      {/* the box */}
      <rect x={box.x} y={box.y} width={box.w} height={box.h} fill={`url(#sand-${id})`} stroke={INK} strokeWidth={7} />
      <rect x={box.x} y={box.y} width={box.w} height={box.h} fill="#000" opacity={mood === "night" ? 0.18 : 0} />
      {/* vent pipe */}
      <rect x={300} y={y - 70} width={26} height={box.y - y + 110} fill="#4a5f86" stroke={INK} strokeWidth={4} />
      <circle cx={313} cy={box.y + 52} r={30} fill="#1a1820" stroke={INK} strokeWidth={5} />
      {ventGlow > 0 && <circle cx={313} cy={box.y + 52} r={44} fill="none" stroke="#ffd34d" strokeWidth={10} opacity={ventGlow} />}
      {ventGlow > 0 && <rect x={296} y={y - 74} width={34} height={box.y - y + 118} fill="none" stroke="#ffd34d" strokeWidth={6} opacity={ventGlow} />}
      {/* contents */}
      <Cash x={box.x + 70} y={box.y + box.h - 10} s={0.9} />
      <Pistol x={box.x + 300} y={box.y + box.h - 12} s={0.8} />
      {saddam && (
        <g transform={`translate(${box.x + 260} ${box.y + box.h - 20}) rotate(-90)`}>
          <SaddamAt x={0} y={260} h={360} variant="captured" mood="neutral" blink={0.55} />
        </g>
      )}
    </g>
  );
};

export const Cash: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 3 }, (_, r) => Array.from({ length: 3 }, (_, c) => (
      <g key={`${r}-${c}`} transform={`translate(${c * 46} ${-r * 30 - 30})`}>
        <rect width={44} height={28} rx={3} fill="#7fcf7a" stroke={INK} strokeWidth={3.5} />
        <rect x={16} width={12} height={28} fill="#e8e1c2" stroke={INK} strokeWidth={2} />
      </g>
    )))}
  </g>
);

export const Pistol: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
    <path d="M 0 -30 H 90 V -12 H 34 L 26 14 H 4 L 10 -12 H 0 Z" fill="#2a2a2e" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M 30 -12 Q 36 -2 46 -10" stroke={INK} strokeWidth={3} fill="none" />
  </g>
);

// ── Iraqi civilians and the aide (same box and line style as the main rigs)
export const Civilian: React.FC<{ kind: "man" | "woman" | "aide" | "boy" | "elder"; talk?: number; blink?: number; height?: number; tone?: number; robe?: string }> = ({ kind, talk = 0, blink = 0, height = 800, tone = 0, robe }) => {
  const skins = ["#c99468", "#b98257", "#d6a37a", "#a8734c"];
  const sk = skins[tone % skins.length];
  const eye = 11 * (1 - blink);
  const woman = kind === "woman";
  const aide = kind === "aide";
  const body = robe ?? (woman ? "#1f1c26" : aide ? "#5a6236" : kind === "elder" ? "#e9e2d2" : "#f1ece1");
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      {!woman && !aide && <g stroke={INK} strokeWidth={6} strokeLinecap="round"><path d="M 172 690 L 168 760" /><path d="M 228 690 L 232 760" /></g>}
      {aide && <g stroke={INK} strokeWidth={6} strokeLinecap="round"><path d="M 170 650 L 162 760" /><path d="M 230 650 L 238 760" /></g>}
      <g fill={INK}><ellipse cx={156} cy={764} rx={22} ry={9} /><ellipse cx={244} cy={764} rx={22} ry={9} /></g>
      {/* robe / body */}
      {aide ? (
        <path d="M 200 395 C 296 395 318 485 314 570 C 310 645 268 680 200 680 C 132 680 90 645 86 570 C 82 485 104 395 200 395 Z" fill={body} stroke={INK} strokeWidth={6} />
      ) : (
        <path d={woman ? "M 200 380 C 280 380 300 520 316 760 H 84 C 100 520 120 380 200 380 Z" : "M 200 392 C 286 392 304 520 300 700 H 100 C 96 520 114 392 200 392 Z"}
          fill={body} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      )}
      {aide && [470, 520, 570].map((y) => <circle key={y} cx={200} cy={y} r={6} fill="#c9a640" stroke={INK} strokeWidth={2} />)}
      {!woman && !aide && <path d="M 200 410 V 560" stroke="#cfc6b3" strokeWidth={4} />}
      {/* arms */}
      <path d="M 110 460 Q 84 540 96 610" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M 290 460 Q 316 540 304 610" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
      <circle cx={96} cy={614} r={11} fill={sk} stroke={INK} strokeWidth={4} />
      <circle cx={304} cy={614} r={11} fill={sk} stroke={INK} strokeWidth={4} />
      {/* head */}
      <path d="M 200 150 C 264 150 290 196 290 258 C 290 324 258 372 200 374 C 142 372 110 324 110 258 C 110 196 136 150 200 150 Z" fill={sk} stroke={INK} strokeWidth={6} />
      {/* headwear */}
      {woman && (
        <path d="M 200 120 C 290 120 318 200 312 300 C 306 380 270 410 200 412 C 130 410 94 380 88 300 C 82 200 110 120 200 120 Z M 200 176 C 150 176 132 210 132 262 C 132 330 160 366 200 366 C 240 366 268 330 268 262 C 268 210 250 176 200 176 Z"
          fill="#2a2433" stroke={INK} strokeWidth={6} fillRule="evenodd" />
      )}
      {(kind === "man" || kind === "elder") && (
        <g>
          <path d="M 96 270 C 86 170 140 120 200 120 C 260 120 314 170 304 270 C 290 230 260 200 200 200 C 140 200 110 230 96 270 Z" fill="#f5f2ea" stroke={INK} strokeWidth={6} />
          {[150, 180, 210, 240].map((x) => <path key={x} d={`M ${x} 132 L ${x - 20} 196`} stroke="#c0392b" strokeWidth={5} opacity={0.75} />)}
          <path d="M 110 196 Q 200 168 290 196" stroke={INK} strokeWidth={12} fill="none" />
          <path d="M 96 270 Q 86 340 110 400 M 304 270 Q 314 340 290 400" stroke="#f5f2ea" strokeWidth={22} fill="none" />
        </g>
      )}
      {aide && <path d="M 112 230 C 104 170 140 136 200 134 C 260 136 296 170 288 230 C 274 200 250 186 200 186 C 150 186 126 200 112 230 Z" fill="#1b1512" stroke={INK} strokeWidth={6} />}
      {kind === "boy" && <path d="M 112 230 C 104 160 140 128 200 126 C 260 128 296 160 288 230 C 270 196 240 184 200 184 C 160 184 130 196 112 230 Z" fill="#241a14" stroke={INK} strokeWidth={6} />}
      {/* face */}
      <g>
        <ellipse cx={168} cy={262} rx={12} ry={Math.max(1.5, eye)} fill="#fbf6ee" stroke={INK} strokeWidth={4} />
        <ellipse cx={232} cy={262} rx={12} ry={Math.max(1.5, eye)} fill="#fbf6ee" stroke={INK} strokeWidth={4} />
        {eye > 3 && <><circle cx={168} cy={263} r={6} fill="#2a1d15" /><circle cx={232} cy={263} r={6} fill="#2a1d15" /></>}
        <path d="M 148 238 L 184 236 M 216 236 L 252 238" stroke="#2a1d15" strokeWidth={7} strokeLinecap="round" />
        <path d="M 200 266 C 196 286 190 296 194 302 C 198 306 206 306 210 302" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
        {(kind === "man" || aide || kind === "elder") && (
          <path d="M 168 322 C 176 312 190 314 200 318 C 210 314 224 312 232 322 C 222 328 210 326 200 326 C 190 326 178 328 168 322 Z" fill={kind === "elder" ? "#cfc8bc" : "#1b1512"} stroke={INK} strokeWidth={2.5} />
        )}
        {kind === "elder" && <path d="M 140 320 C 140 380 170 410 200 412 C 230 410 260 380 260 320 C 240 350 160 350 140 320 Z" fill="#dcd5ca" stroke={INK} strokeWidth={4} />}
        {talk > 0.05 ? (
          <ellipse cx={200} cy={344} rx={14} ry={3 + talk * 13} fill="#5a1d17" stroke={INK} strokeWidth={4} />
        ) : (
          <path d="M 184 344 Q 200 350 216 344" stroke={INK} strokeWidth={4.5} fill="none" strokeLinecap="round" />
        )}
      </g>
    </svg>
  );
};

export const CivilianAt: React.FC<{ x: number; y: number; h: number; flip?: boolean } & React.ComponentProps<typeof Civilian>> = ({ x, y, h, flip, ...p }) => (
  <Place x={x} y={y} h={h} flip={flip}><Civilian {...p} height={h} /></Place>
);

// ── red torch beam from a point toward an angle
export const Beam: React.FC<{ x: number; y: number; angle: number; len?: number; spread?: number; id: string; o?: number }> = ({ x, y, angle, len = 420, spread = 22, id, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${angle})`} opacity={o}>
    <defs>
      <linearGradient id={`bm-${id}`} x1="0" x2="1">
        <stop offset="0" stopColor="#ff5a4e" stopOpacity={0.8} />
        <stop offset="1" stopColor="#ff5a4e" stopOpacity={0} />
      </linearGradient>
    </defs>
    <path d={`M 0 0 L ${len} ${-len * Math.tan((spread * Math.PI) / 360)} L ${len} ${len * Math.tan((spread * Math.PI) / 360)} Z`} fill={`url(#bm-${id})`} />
  </g>
);
