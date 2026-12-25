import React from "react";
import { Arms, Brow, Eyes, Mouth, torsoPath } from "./SyriaCast";

// Cast for the "space without a suit" short. Same 400x800 box as the other rigs (feet at y≈766).
//   Crew — a station crew member in a light-blue mission polo, navy cargo trousers and grey socks (no suit). Floats:
//          legs slightly apart, arms a little out. puff (0..1) swells the body (ebullism, cartoon, no gore),
//          closed shuts the eyes, exhale opens the mouth with a breath, burn (0..1) reddens the sun-side skin,
//          xray (0..1) shows lungs, heart, stomach, gut and brain; lungs/gas/o2 drive those organs.

const INK = "#1d1512";
const LINE = 6;
const cl = (v: number) => Math.min(1, Math.max(0, v));
const FACE = "M 200 132 C 260 132 288 178 288 246 C 288 312 276 354 252 382 C 236 400 218 408 200 408 C 182 408 164 400 148 382 C 124 354 112 312 112 246 C 112 178 140 132 200 132 Z";

export type CrewP = {
  height?: number; puff?: number; closed?: number; exhale?: number; burn?: number; xray?: number;
  lungs?: number; tear?: number; gas?: number; o2?: number; blink?: number; look?: number; t?: number; scared?: boolean;
};

export const Crew: React.FC<CrewP> = ({ height = 800, puff = 0, closed = 0, exhale = 0, burn = 0, xray = 0, lungs = 0, tear = 0, gas = 0, o2 = 1, blink = 0, look = 0, t = 0, scared = false }) => {
  const SKIN = "#e8bc96";
  const skin = burn > 0 ? `rgb(${232 + 8 * burn},${188 - 40 * burn},${150 - 40 * burn})` : SKIN;
  const open = 10 * (1 - cl(Math.max(blink, closed)));
  const sx = 1 + 0.36 * puff, sy = 1 + 0.08 * puff;
  const legW = 26 * (1 + 0.5 * puff);
  const lungS = 1 + 0.28 * lungs;
  const mood = scared ? "scared" : "neutral";
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <g transform={`translate(200 560) scale(${sx} ${sy}) translate(-200 -560)`}>
        {/* legs floating apart, socks */}
        <path d="M 172 650 L 150 752 M 228 650 L 250 752" stroke="#26324e" strokeWidth={legW} strokeLinecap="round" />
        <path d="M 160 680 h 20 v 26 h -20 Z M 222 680 h 20 v 26 h -20 Z" fill="#1e2840" stroke={INK} strokeWidth={2.5} />
        <g fill="#9aa2ae" stroke={INK} strokeWidth={3}><ellipse cx={146} cy={766} rx={22} ry={13} transform="rotate(-14 146 766)" /><ellipse cx={254} cy={766} rx={22} ry={13} transform="rotate(14 254 766)" /></g>
        <path d={torsoPath()} fill="#8ab8e0" stroke={INK} strokeWidth={LINE} />
        {/* polo collar, placket, mission patch, belt */}
        <path d="M 164 400 L 200 440 L 236 400 L 226 396 L 200 424 L 174 396 Z" fill="#6a9ac8" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
        <path d="M 200 430 V 480" stroke="#4a7aa8" strokeWidth={4} />
        <circle cx={250} cy={470} r={20} fill="#1e3a6a" stroke={INK} strokeWidth={3} />
        <path d="M 236 474 Q 250 456 264 474" stroke="#ffcc33" strokeWidth={3} fill="none" /><circle cx={250} cy={466} r={4} fill="#fff" />
        <path d="M 98 640 H 302" stroke="#1e2840" strokeWidth={12} />
        {/* sunburn on the sun side */}
        {burn > 0 && <path d="M 200 398 C 292 398 312 482 308 566 C 304 640 264 676 200 676 Z" fill="#ff5a3a" opacity={0.0} />}
        <g transform="rotate(-22 104 470)"><Arms color="#8ab8e0" skin={skin} wave={0.18} /></g>
        {/* x-ray: organs over the torso */}
        {xray > 0 && <g opacity={xray}>
          <path d={torsoPath()} fill="#0e2a44" opacity={0.78} />
          <path d="M 200 360 V 440 M 200 440 Q 180 450 172 470 M 200 440 Q 220 450 228 470" stroke="#bfe6ff" strokeWidth={8} fill="none" strokeLinecap="round" />
          <g transform={`translate(200 500) scale(${lungS}) translate(-200 -500)`}>
            {[-1, 1].map((s) => <path key={s} d={`M ${200 + s * 12} 446 C ${200 + s * 40} 440 ${200 + s * 80} 470 ${200 + s * 82} 530 C ${200 + s * 84} 580 ${200 + s * 60} 592 ${200 + s * 14} 580 Z`} fill={tear > 0.5 ? "#ff6a6a" : "#f2a0a8"} stroke="#ffe0e4" strokeWidth={4} opacity={0.92} />)}
            {tear > 0 && [-1, 1].map((s) => <path key={s} d={`M ${200 + s * 40} 470 l ${s * 14} 20 l ${-s * 10} 16 l ${s * 16} 22`} stroke="#fff" strokeWidth={4} fill="none" strokeDasharray={`${tear * 120} 120`} />)}
          </g>
          <path d="M 210 520 C 222 506 240 510 240 526 C 240 544 222 556 214 562 C 206 556 190 544 190 526 C 190 510 204 506 210 520 Z" fill="#e0404a" stroke="#ffd0d4" strokeWidth={3} transform={`translate(210 534) scale(${1 + 0.06 * Math.sin(t * 7)}) translate(-210 -534)`} />
          <path d="M 196 590 C 230 580 262 596 258 618 C 254 640 220 640 196 626 C 180 616 180 596 196 590 Z" fill="#f0b070" stroke="#ffe8d0" strokeWidth={3} opacity={0.9} />
          <path d="M 150 640 c 20 -16 40 16 60 0 s 40 16 60 0 M 150 660 c 20 -16 40 16 60 0 s 40 16 60 0" stroke="#e8a080" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.9} />
          {gas > 0 && [[220, 604, 1], [180, 646, 0.8], [240, 662, 0.9], [205, 668, 0.7], [160, 660, 0.6]].map(([x, y, s], i) => <circle key={i} cx={x} cy={y} r={(6 + 14 * gas) * s} fill="#c8f0ff" stroke="#fff" strokeWidth={2.5} opacity={0.85} />)}
        </g>}
      </g>
      <path d="M 176 356 L 176 404 L 224 404 L 224 356 Z" fill="#c8987a" stroke={INK} strokeWidth={4} />
      <g transform={`translate(200 270) scale(${1 + 0.12 * puff} ${1 + 0.05 * puff}) translate(-200 -270)`}>
        {[108, 292].map((x) => <ellipse key={x} cx={x} cy={278} rx={14} ry={25} fill={skin} stroke={INK} strokeWidth={LINE} />)}
        <path d={FACE} fill={skin} stroke={INK} strokeWidth={LINE} />
        {burn > 0 && <path d="M 200 132 C 260 132 288 178 288 246 C 288 312 276 354 252 382 C 236 400 218 408 200 408 Z" fill="#ff4a2a" opacity={0.35 * burn} />}
        {puff > 0 && [150, 250].map((x) => <ellipse key={x} cx={x} cy={318} rx={26 * puff} ry={18 * puff} fill="#f09a8a" opacity={0.45} />)}
        <path d="M 116 230 C 106 160 150 124 200 124 C 252 124 296 160 284 230 C 276 196 250 176 200 176 C 152 176 126 196 116 230 Z" fill="#5a3a22" stroke={INK} strokeWidth={4} />
        <path d="M 150 140 C 170 120 230 118 258 140 C 240 136 214 140 196 152 Z" fill="#6a4628" />
        <Brow color="#3a2618" y={242} dx={40} w={8} tilt={scared ? -7 : 0} len={23} arch={scared ? 10 : 5} />
        {closed > 0.5
          ? [160, 240].map((x) => <path key={x} d={`M ${x - 16} 274 Q ${x} 284 ${x + 16} 274`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />)
          : <Eyes open={open} px={look * 4} iris="#4a6a3a" y={272} dx={40} rx={13} mood={mood} />}
        <path d="M 196 270 C 196 296 186 312 180 324 C 190 338 210 338 220 324 C 214 312 204 296 204 270" fill={skin} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
        {exhale > 0.05
          ? <ellipse cx={200} cy={362} rx={10 + 6 * exhale} ry={8 + 10 * exhale} fill="#5a2020" stroke={INK} strokeWidth={4} />
          : <Mouth m={0} y={360} w={15} mood={closed > 0.5 ? "neutral" : mood} />}
        {/* brain under x-ray */}
        {xray > 0 && <g opacity={xray}>
          <ellipse cx={200} cy={196} rx={78} ry={56} fill="#0e2a44" opacity={0.75} />
          <ellipse cx={200} cy={196} rx={66} ry={46} fill={`rgb(${150 + 90 * o2},${120 + 48 * o2},${170 + 14 * o2})`} stroke="#ffe0ea" strokeWidth={3} />
          <path d="M 200 152 V 240 M 160 180 q 14 -10 24 4 M 216 176 q 14 -10 26 4 M 150 206 q 18 10 30 -2 M 222 210 q 16 10 30 -4" stroke="#ffe0ea" strokeWidth={3} fill="none" opacity={0.7} />
        </g>}
      </g>
    </svg>
  );
};
