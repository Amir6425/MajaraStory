import React from "react";
import { Arms, Brow, Eyes, Legs, Mouth, torsoPath } from "./SyriaCast";

// Cast for «اگه ۱۰ روز نخوابی چی میشه؟». Same 400x800 box as the other rigs (feet at y≈766).
//   Sleeper — "you": striped blue pyjamas, messy dark hair. `tired` 0..1 droops the lids, darkens the eye bags,
//   reddens the eyes, pales the skin and messes the hair. mood "angry" pulls the brows down.

const INK = "#1d1512";
const LINE = 6;
const cl = (v: number) => Math.min(1, Math.max(0, v));
const mix = (a: string, b: string, t: number) => {
  const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join("");
};
const FACE = "M 200 132 C 260 132 288 178 288 246 C 288 312 276 354 252 382 C 236 400 218 408 200 408 C 182 408 164 400 148 382 C 124 354 112 312 112 246 C 112 178 140 132 200 132 Z";
export type SleepMood = "neutral" | "angry" | "scared" | "smile";

export const SleeperHead: React.FC<{ tired?: number; blink?: number; look?: number; talk?: number; mood?: SleepMood }> = ({ tired = 0, blink = 0, look = 0, talk = 0, mood = "neutral" }) => {
  const T = cl(tired);
  const SKIN = mix("#e6b48e", "#d8b8a4", T);
  const open = (mood === "scared" ? 12 : 11 - T * 5) * (1 - cl(blink));
  const m2 = mood === "angry" ? "stern" : mood;
  return (
    <g>
      {[108, 292].map((x) => <ellipse key={x} cx={x} cy={278} rx={14} ry={25} fill={SKIN} stroke={INK} strokeWidth={LINE} />)}
      <path d={FACE} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* hair: tidy at 0, spikes stick out as tired grows */}
      <path d="M 114 240 C 100 160 146 122 200 122 C 254 122 300 160 286 240 C 276 206 250 190 200 192 C 150 190 124 206 114 240 Z" fill="#2e2018" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 7 }, (_, i) => {
        const x = 128 + i * 24, h = 10 + T * (18 + ((i * 37) % 20)), r = (i - 3) * (8 + T * 10);
        return <path key={i} d={`M ${x - 12} ${150 + Math.abs(i - 3) * 6} L ${x} ${132 - h + Math.abs(i - 3) * 6} L ${x + 12} ${152 + Math.abs(i - 3) * 6} Z`} fill="#2e2018" stroke={INK} strokeWidth={3} transform={`rotate(${r} ${x} 150)`} />;
      })}
      {/* dark circles under the eyes */}
      {T > 0.05 && [160, 240].map((x) => <ellipse key={x} cx={x} cy={290} rx={22} ry={9} fill="#6a3a5a" opacity={0.42 * T} />)}
      <Brow color="#22160f" y={mood === "angry" ? 250 : 244} dx={40} w={8} tilt={mood === "angry" ? 12 : mood === "scared" ? -7 : T * 4} len={23} arch={mood === "angry" ? -3 : mood === "scared" ? 10 : 5} />
      <Eyes open={open} px={look * 5} iris="#5a3a22" y={274} dx={40} rx={14} lid={T} bags={T > 0.3} mood={mood === "scared" ? "scared" : "neutral"} />
      {/* red veins in the whites */}
      {T > 0.4 && open > 3 && [160, 240].map((x) => (
        <g key={x} stroke="#d0303a" strokeWidth={1.6} opacity={(T - 0.4) * 1.6} fill="none">
          <path d={`M ${x - 13} ${274} l 6 -1 l 3 2`} /><path d={`M ${x + 13} ${275} l -5 -2 l -3 2`} />
        </g>
      ))}
      <path d="M 196 270 C 196 296 186 312 180 324 C 190 338 210 338 220 324 C 214 312 204 296 204 270" fill={SKIN} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
      <Mouth m={cl(talk)} y={362} w={16} mood={m2} />
      {mood === "scared" && <path d="M 292 214 q 9 18 0 27 q -9 -9 0 -27 Z" fill="#9ad0ff" stroke={INK} strokeWidth={2} />}
      {mood === "angry" && <path d="M 262 168 l 14 -6 m -10 14 l 16 2 m -22 -24 l 4 -14" stroke="#e0303a" strokeWidth={5} strokeLinecap="round" />}
    </g>
  );
};

export const Sleeper: React.FC<{ tired?: number; blink?: number; look?: number; talk?: number; wave?: number; height?: number; mood?: SleepMood }> = ({ tired = 0, blink = 0, look = 0, talk = 0, wave = 0, height = 800, mood = "neutral" }) => {
  const SKIN = mix("#e6b48e", "#d8b8a4", cl(tired));
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <defs>
        <pattern id="pjStripe" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(90)">
          <rect width="26" height="26" fill="#5a7ac0" /><rect width="9" height="26" fill="#7d9ad8" />
        </pattern>
      </defs>
      <Legs color="#4f6db0" shoe="#2a3a5a" />
      <path d="M 150 700 V 760 M 250 700 V 760" stroke="#7d9ad8" strokeWidth={6} />
      <path d={torsoPath()} fill="url(#pjStripe)" stroke={INK} strokeWidth={LINE} />
      <path d="M 200 404 V 660" stroke="#2a3a6a" strokeWidth={4} />
      {[450, 510, 570, 630].map((y) => <circle key={y} cx={212} cy={y} r={5} fill="#f2ead8" stroke={INK} strokeWidth={2} />)}
      <path d="M 162 404 L 200 452 L 238 404" fill="#7d9ad8" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <Arms color="#5a7ac0" skin={SKIN} wave={wave} cuff="#7d9ad8" />
      <path d="M 174 356 L 174 404 L 226 404 L 226 356 Z" fill={SKIN} stroke={INK} strokeWidth={4} />
      <SleeperHead tired={tired} blink={blink} look={look} talk={talk} mood={mood} />
    </svg>
  );
};
