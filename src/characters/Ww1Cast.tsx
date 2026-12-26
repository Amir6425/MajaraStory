import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { FONT_TEXT } from "../fonts";
import { Arms, Brow, Eyes, Mouth, torsoPath } from "./SyriaCast";

// WW1 soldier (British "Tommy", 1914–18) in our flat style, 400x800 box (feet at y≈770), slim build.
// Brodie steel helmet, khaki service-dress tunic with four pockets and brass buttons, 1908 web equipment
// (belt, cross braces, ammunition pouches), small pack, breeches, wound puttees, hobnailed ankle boots.
// Props: mood, rifle (Lee-Enfield held across the body), step (-1..1 walk cycle: which foot is lifted),
// blink / talk / look / wave / height like the other rigs.

const INK = "#1d1512";
const LINE = 6;
type Mood = "neutral" | "smile" | "stern" | "scared";
const cl = (v: number) => Math.min(1, Math.max(0, v));
const KHAKI = "#8d7d52", KHAKI_D = "#6f6140", KHAKI_L = "#a29266";
const WEB = "#a39c78", WEB_D = "#7f785a";
const BRASS = "#d8b048";
const HELMET = "#5f6146", HELMET_D = "#474832";
const BOOT = "#3b2618";
const FACE = "M 200 136 C 256 136 282 180 282 246 C 282 310 270 352 248 380 C 234 398 218 406 200 406 C 182 406 166 398 152 380 C 130 352 118 310 118 246 C 118 180 144 136 200 136 Z";

/** one leg: breeches, puttees, boot. side -1 = left, 1 = right. lift = 0..1 */
const Leg: React.FC<{ side: -1 | 1; lift: number }> = ({ side, lift }) => {
  const x = 200 + side * 30;
  const up = lift * 26, sq = 1 - lift * 0.12; // a lifted foot rises and foreshortens
  const stripes = Array.from({ length: 7 }, (_, i) => 700 + i * 8.5);
  return (
    <g transform={`translate(0 ${-up}) translate(${x} 700) scale(1 ${sq}) translate(${-x} -700)`}>
      {/* breeches: full at the thigh, tight below the knee */}
      <path d={`M ${x - 26} 640 C ${x - 30} 668 ${x - 24} 690 ${x - 18} 700 L ${x + 18} 700 C ${x + 24} 690 ${x + 30} 668 ${x + 26} 640 Z`} fill={KHAKI} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {/* puttees: wound wool strips */}
      <path d={`M ${x - 18} 698 L ${x - 16} 752 L ${x + 16} 752 L ${x + 18} 698 Z`} fill={KHAKI_D} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {stripes.map((y) => <path key={y} d={`M ${x - 17} ${y + 6} L ${x + 17} ${y}`} stroke="#5a4e32" strokeWidth={2.5} />)}
      {/* ankle boot, toe turned slightly outward */}
      <path d={`M ${x - 17} 748 L ${x + 17} 748 L ${x + 18} 762 C ${x + 18 + side * 18} 762 ${x + 20 + side * 24} 768 ${x + 18 + side * 22} 776 L ${x - 20 - side * 2} 776 C ${x - 22} 770 ${x - 20} 760 ${x - 17} 748 Z`} fill={BOOT} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M ${x - 21} 776 L ${x + 18 + side * 22} 776`} stroke="#1a110b" strokeWidth={5} strokeLinecap="round" />
      <path d={`M ${x - 8} 752 l 10 6 M ${x - 8} 758 l 10 6`} stroke="#6a4a32" strokeWidth={2} />
    </g>
  );
};

/** Lee-Enfield, held diagonally across the body */
const Rifle: React.FC = () => (
  <g transform="translate(206 560) rotate(-32)">
    <path d="M -150 -12 L 60 -12 L 120 -6 L 150 6 L 150 16 L 100 16 L 60 8 L -150 8 Z" fill="#7a4e2c" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
    <rect x={-210} y={-6} width={64} height={9} rx={2} fill="#4a4c50" stroke={INK} strokeWidth={2.5} />
    <rect x={-40} y={-20} width={36} height={10} rx={3} fill="#4a4c50" stroke={INK} strokeWidth={2.5} />
    <path d="M -100 8 q 40 24 120 8" stroke={WEB_D} strokeWidth={4} fill="none" />
  </g>
);

export const Ww1Soldier: React.FC<{ mood?: Mood; rifle?: boolean; step?: number; blink?: number; talk?: number; look?: number; wave?: number; height?: number; seed?: number }> = ({
  mood = "neutral", rifle = false, step = 0, blink = 0, talk = 0, look = 0, wave = 0, height = 800, seed = 0,
}) => {
  const SKIN = ["#e9c09c", "#dcae86", "#c99872"][seed % 3];
  const SKIN_D = ["#cf9f7c", "#c19068", "#ad7c58"][seed % 3];
  const open = 10 * (1 - cl(blink));
  const bob = Math.abs(step) * -6;
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <g transform={`translate(0 ${bob})`}>
        {/* small pack behind the shoulders */}
        <path d="M 112 430 C 108 396 132 384 156 384 H 244 C 268 384 292 396 288 430 L 286 560 H 114 Z" fill="#8c8462" stroke={INK} strokeWidth={5} />
      </g>
      <Leg side={-1} lift={cl(step)} />
      <Leg side={1} lift={cl(-step)} />
      <g transform={`translate(0 ${bob})`}>
        {/* tunic */}
        <path d={torsoPath(true)} fill={KHAKI} stroke={INK} strokeWidth={LINE} />
        <path d="M 200 430 V 672" stroke={KHAKI_D} strokeWidth={4} />
        {[452, 496, 540, 616, 652].map((y) => <circle key={y} cx={200} cy={y} r={5.5} fill={BRASS} stroke={INK} strokeWidth={1.5} />)}
        {/* four pockets: pleated chest pockets with flaps, lower pockets */}
        {[[132, 452], [222, 452]].map(([x, y]) => (
          <g key={x}>
            <rect x={x} y={y} width={46} height={44} rx={3} fill={KHAKI} stroke={KHAKI_D} strokeWidth={3} />
            <path d={`M ${x + 23} ${y + 12} V ${y + 44}`} stroke={KHAKI_D} strokeWidth={2.5} />
            <path d={`M ${x - 2} ${y} h 50 l -4 14 l -21 6 l -21 -6 Z`} fill={KHAKI_L} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
            <circle cx={x + 23} cy={y + 13} r={3.5} fill={BRASS} stroke={INK} strokeWidth={1} />
          </g>
        ))}
        {[[118, 608], [230, 608]].map(([x, y]) => <path key={x} d={`M ${x} ${y} h 52 v 44 h -52 Z M ${x - 2} ${y} h 56 l -3 12 h -50 Z`} fill={KHAKI} stroke={KHAKI_D} strokeWidth={3} strokeLinejoin="round" />)}
        {/* stand collar */}
        <path d="M 162 398 L 166 432 L 200 440 L 234 432 L 238 398" fill={KHAKI_L} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        {/* 1908 webbing: braces, belt, ammunition pouches */}
        <path d="M 150 402 C 146 470 144 520 146 578 M 250 402 C 254 470 256 520 254 578" stroke={WEB} strokeWidth={13} fill="none" />
        <path d="M 150 402 C 146 470 144 520 146 578 M 250 402 C 254 470 256 520 254 578" stroke={WEB_D} strokeWidth={2} fill="none" opacity={0.7} />
        <rect x={100} y={576} width={200} height={22} fill={WEB} stroke={INK} strokeWidth={3} />
        <rect x={186} y={573} width={28} height={28} rx={3} fill="none" stroke={BRASS} strokeWidth={4.5} />
        {[-1, 1].map((s) => (
          <g key={s}>
            {[0, 1].map((r) => [0, 1, 2].map((c) => {
              const x = 200 + s * (38 + c * 22) - (s < 0 ? 20 : 0), y = 528 + r * 24;
              return <g key={`${r}${c}`}><rect x={x} y={y} width={20} height={22} rx={2} fill={WEB} stroke={INK} strokeWidth={2.2} /><path d={`M ${x} ${y + 7} h 20`} stroke={WEB_D} strokeWidth={2} /></g>;
            }))}
          </g>
        ))}
        {rifle && <Rifle />}
        <Arms color={KHAKI} skin={SKIN} wave={wave} slim />
        {/* neck, ears, face */}
        <path d="M 176 356 L 176 404 L 224 404 L 224 356 Z" fill={SKIN_D} stroke={INK} strokeWidth={4} />
        {[112, 288].map((x) => <ellipse key={x} cx={x} cy={276} rx={13} ry={24} fill={SKIN} stroke={INK} strokeWidth={LINE} />)}
        {/* chin strap: runs under the jaw, only the part below the chin shows */}
        <path d="M 122 240 C 124 330 156 404 200 414 C 244 404 276 330 278 240" stroke="#5a3e26" strokeWidth={6} fill="none" />
        <path d={FACE} fill={SKIN} stroke={INK} strokeWidth={LINE} />
        {/* lean cheeks + a day's stubble */}
        <path d="M 138 318 C 146 344 160 362 176 372 M 262 318 C 254 344 240 362 224 372" stroke={SKIN_D} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />
        <path d="M 150 350 C 170 392 230 392 250 350 C 246 384 224 404 200 404 C 176 404 154 384 150 350 Z" fill="#7a5a44" opacity={0.18} />
        <Brow color="#4a3220" y={244} dx={38} w={7} tilt={mood === "scared" ? -8 : mood === "stern" ? 6 : 1} len={22} arch={mood === "scared" ? 11 : 4} />
        <Eyes open={open} px={look * 4} iris="#4d6a7c" y={272} dx={38} rx={12} mood={mood} />
        <path d="M 197 268 C 197 292 188 308 182 320 C 192 333 208 333 218 320 C 212 308 203 292 203 268" fill={SKIN} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
        <Mouth m={cl(talk)} y={358} w={14} mood={mood} />
        {mood === "scared" && <path d="M 280 212 q 9 18 0 27 q -9 -9 0 -27 Z" fill="#9ad0ff" stroke={INK} strokeWidth={2} />}
        {/* Brodie helmet: shallow dish with a wide brim */}
        <path d="M 120 214 C 118 150 154 112 200 112 C 246 112 282 150 280 214 Z" fill={HELMET} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M 144 160 C 160 132 184 122 204 122" stroke="#7b7d5e" strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d="M 66 214 C 66 200 120 196 200 196 C 280 196 334 200 334 214 C 334 228 280 234 200 234 C 120 234 66 228 66 214 Z" fill={HELMET} stroke={INK} strokeWidth={5} />
        <path d="M 72 216 C 120 226 280 226 328 216" stroke={HELMET_D} strokeWidth={4} fill="none" />
        <circle cx={200} cy={114} r={5} fill={HELMET_D} stroke={INK} strokeWidth={2} />
      </g>
    </svg>
  );
};

// character sheet ------------------------------------------------------------------------------------------------------
const POSES: { label: string; p: React.ComponentProps<typeof Ww1Soldier> }[] = [
  { label: "عادی", p: { mood: "neutral" } },
  { label: "با تفنگ", p: { mood: "stern", rifle: true, seed: 1 } },
  { label: "ترسیده", p: { mood: "scared" } },
  { label: "در حالِ راه رفتن", p: { mood: "neutral", rifle: true, seed: 2 } },
];

export const Ww1Sheet: React.FC = () => {
  const f = useCurrentFrame();
  const blink = f % 70 < 5 ? 1 - Math.abs((f % 70) - 2.5) / 2.5 : 0;
  const talk = f > 15 && f < 60 ? (Math.sin(f * 0.9) + 1) / 2 : 0;
  const wave = interpolate(f, [70, 85, 110, 125], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 30%, #3f6aa8, #16233d)", flexDirection: "row", justifyContent: "space-around", alignItems: "flex-end", padding: "40px 30px 50px" }}>
      {POSES.map(({ label, p }, i) => (
        <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Ww1Soldier {...p} blink={blink} talk={i === 0 ? talk : 0} wave={i === 0 ? wave : 0} step={i === 3 ? Math.sin(f * 0.25) : 0} height={820} />
          <div style={{ fontFamily: FONT_TEXT, fontSize: 38, direction: "rtl", color: "#f1e6cf", marginTop: 14 }}>{label}</div>
        </div>
      ))}
    </AbsoluteFill>
  );
};
