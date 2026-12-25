import React from "react";
import { Arms, Brow, Eyes, Legs, Mouth, torsoPath } from "./SyriaCast";

// Cast for the landmine short. Same 400x800 box as the other rigs (feet at y≈766).
//   Hiker — "you": olive field jacket, khaki cargo trousers, brown boots, a cap and backpack straps.

const INK = "#1d1512";
const LINE = 6;
type Mood = "neutral" | "smile" | "stern" | "scared";
const cl = (v: number) => Math.min(1, Math.max(0, v));
const FACE = "M 200 132 C 260 132 288 178 288 246 C 288 312 276 354 252 382 C 236 400 218 408 200 408 C 182 408 164 400 148 382 C 124 354 112 312 112 246 C 112 178 140 132 200 132 Z";

export const Hiker: React.FC<{ blink?: number; talk?: number; look?: number; wave?: number; height?: number; mood?: Mood }> = ({ blink = 0, talk = 0, look = 0, wave = 0, height = 800, mood = "neutral" }) => {
  const SKIN = "#e2b690";
  const open = 10 * (1 - cl(blink));
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      {/* backpack peeking out behind the shoulders */}
      <path d="M 96 420 C 90 380 120 360 150 360 H 250 C 280 360 310 380 304 420 L 300 600 H 100 Z" fill="#7a4a2a" stroke={INK} strokeWidth={5} />
      <Legs color="#b89a6a" shoe="#5a3a1e" />
      {/* cargo pockets and boot tops */}
      <path d="M 152 690 h 26 v 30 h -26 Z M 222 690 h 26 v 30 h -26 Z" fill="#a08658" stroke={INK} strokeWidth={3} />
      <path d="M 148 740 h 36 v 22 h -36 Z M 216 740 h 36 v 22 h -36 Z" fill="#5a3a1e" stroke={INK} strokeWidth={3} />
      <path d={torsoPath()} fill="#5e6b3c" stroke={INK} strokeWidth={LINE} />
      {/* jacket: zip, chest pockets, belt */}
      <path d="M 200 404 V 660" stroke="#3a4424" strokeWidth={5} />
      <path d="M 136 470 h 44 v 40 h -44 Z M 220 470 h 44 v 40 h -44 Z" fill="#525e33" stroke={INK} strokeWidth={3.5} />
      <path d="M 96 620 H 304" stroke="#3a2a1a" strokeWidth={14} />
      {/* backpack straps */}
      <path d="M 140 404 C 134 470 132 540 136 600 M 260 404 C 266 470 268 540 264 600" stroke="#3a2a1a" strokeWidth={14} fill="none" />
      <path d="M 136 520 H 264" stroke="#3a2a1a" strokeWidth={8} />
      <Arms color="#5e6b3c" skin={SKIN} wave={wave} />
      <path d="M 174 356 L 174 404 L 226 404 L 226 356 Z" fill="#c4966e" stroke={INK} strokeWidth={4} />
      {[108, 292].map((x) => <ellipse key={x} cx={x} cy={278} rx={14} ry={25} fill={SKIN} stroke={INK} strokeWidth={LINE} />)}
      <path d={FACE} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 116 236 C 108 170 150 136 200 136 C 250 136 292 170 284 236 C 270 214 250 204 200 204 C 150 204 130 214 116 236 Z" fill="#4a3220" />
      <Brow color="#3a2618" y={244} dx={40} w={8} tilt={mood === "scared" ? -7 : 0} len={23} arch={mood === "scared" ? 10 : 5} />
      <Eyes open={open} px={look * 4} iris="#3a5a3a" y={274} dx={40} rx={13} mood={mood} />
      <path d="M 196 270 C 196 296 186 312 180 324 C 190 338 210 338 220 324 C 214 312 204 296 204 270" fill={SKIN} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
      <Mouth m={cl(talk)} y={362} w={15} mood={mood} />
      {mood === "scared" && <path d="M 292 214 q 9 18 0 27 q -9 -9 0 -27 Z" fill="#9ad0ff" stroke={INK} strokeWidth={2} />}
      {/* cap */}
      <path d="M 108 214 C 100 140 146 104 200 104 C 254 104 300 140 292 214 C 250 200 150 200 108 214 Z" fill="#4c5830" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 100 214 C 150 196 250 196 300 214 C 320 222 330 236 318 242 C 270 226 130 226 82 242 C 72 236 80 222 100 214 Z" fill="#3e4826" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
      <circle cx={200} cy={106} r={8} fill="#3e4826" stroke={INK} strokeWidth={3} />
    </svg>
  );
};
