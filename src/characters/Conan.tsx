import React from "react";

// Conan — the Belgian Malinois military working dog from the Barisha raid (2019). Side view, facing right.
// Draws in a 600x400 box (paws on the bottom line); size it with `width`.
// Likeness cues: fawn/tan coat, black mask over the muzzle and round the eyes, tall black-tipped pointed ears,
// lean deep chest, black tactical K9 harness with a handle on the back.
// run: 0..1 phase of the gallop (loop it), bark: 0..1 opens the mouth, wag: -1..1 tail swing, blink: 0..1.
export type ConanProps = { width?: number; run?: number; running?: boolean; bark?: number; wag?: number; blink?: number; vest?: boolean };

const INK = "#1d1512";
const FUR = "#c99a5b";
const FUR_D = "#a57a42";
const FUR_L = "#e2bd85";
const MASK = "#2a201a";

export const Conan: React.FC<ConanProps> = ({ width = 600, run = 0, running = false, bark = 0, wag = 0, blink = 0, vest = true }) => {
  const ph = run * Math.PI * 2;
  const leg = (base: number, off: number) => (running ? Math.sin(ph + off) * 32 : 0) + base;
  const bob = running ? Math.sin(ph * 2) * 6 : 0;
  const jaw = Math.min(1, Math.max(0, bark)) * 22;
  const Leg: React.FC<{ x: number; y: number; a: number; front: boolean; far?: boolean }> = ({ x, y, a, front, far }) => (
    <g transform={`rotate(${a} ${x} ${y})`} opacity={far ? 0.85 : 1}>
      <path d={front ? `M ${x} ${y} L ${x + 4} ${y + 100} L ${x + 2} ${y + 140}` : `M ${x} ${y} Q ${x - 26} ${y + 64} ${x + 4} ${y + 96} L ${x - 4} ${y + 140}`}
        stroke={far ? FUR_D : FUR} strokeWidth={28} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={front ? `M ${x} ${y} L ${x + 4} ${y + 100} L ${x + 2} ${y + 140}` : `M ${x} ${y} Q ${x - 26} ${y + 64} ${x + 4} ${y + 96} L ${x - 4} ${y + 140}`}
        stroke={INK} strokeWidth={3} fill="none" opacity={0.4} />
      <ellipse cx={x + (front ? 10 : 4)} cy={y + 146} rx={20} ry={9} fill={FUR_D} stroke={INK} strokeWidth={3} />
    </g>
  );
  return (
    <svg viewBox="0 0 600 400" width={width} height={(width * 2) / 3} style={{ overflow: "visible" }}>
      <g transform={`translate(0 ${bob})`}>
        {/* far legs */}
        <Leg x={410} y={222} a={leg(0, Math.PI)} front far />
        <Leg x={180} y={226} a={leg(0, 0)} front={false} far />
        {/* tail: long, curving down then up, swinging */}
        <path d={`M 140 200 C 90 ${210 + wag * 10} 70 ${260 + wag * 20} ${60 + wag * 20} ${300 - wag * 30}`} stroke={FUR_D} strokeWidth={22} fill="none" strokeLinecap="round" />
        <path d={`M 140 200 C 90 ${210 + wag * 10} 70 ${260 + wag * 20} ${60 + wag * 20} ${300 - wag * 30}`} stroke={INK} strokeWidth={3} fill="none" opacity={0.4} />
        {/* body: deep chest, tucked waist */}
        <path d="M 140 180 C 160 140 260 140 340 146 C 400 150 450 160 470 200 C 486 236 466 272 430 276 C 380 282 330 262 280 252 C 230 246 180 256 156 244 C 130 230 124 206 140 180 Z" fill={FUR} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d="M 360 262 C 400 278 440 276 462 244" stroke={FUR_L} strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.7} />
        <path d="M 200 156 C 260 146 330 148 400 156" stroke={FUR_D} strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.5} />
        {/* near legs */}
        <Leg x={440} y={226} a={leg(0, 0)} front />
        <Leg x={200} y={230} a={leg(0, Math.PI)} front={false} />
        {/* K9 harness */}
        {vest && (
          <g>
            <path d="M 300 148 C 360 146 420 158 446 188 L 440 254 C 400 262 340 256 300 246 Z" fill="#1f2124" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <rect x={340} y={186} width={60} height={34} rx={6} fill="#2c2f33" stroke={INK} strokeWidth={3} />
            <path d="M 340 150 C 344 122 392 122 396 152" stroke="#2c2f33" strokeWidth={10} fill="none" strokeLinecap="round" />
            <path d="M 446 200 L 468 214 M 442 240 L 462 246" stroke="#1f2124" strokeWidth={12} strokeLinecap="round" />
          </g>
        )}
        {/* neck + head */}
        <path d="M 440 190 C 452 150 470 120 500 104 L 530 150 C 520 180 500 210 470 224 Z" fill={FUR} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        {/* ears: tall, pointed, black tips */}
        <path d="M 492 92 L 500 30 L 528 84 Z" fill={FUR_D} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M 497 54 L 500 30 L 512 54 Z" fill={MASK} />
        <path d="M 516 92 L 532 32 L 552 92 Z" fill={FUR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M 527 56 L 532 32 L 541 58 Z" fill={MASK} />
        {/* skull */}
        <path d="M 478 120 C 474 88 500 72 530 74 C 560 76 576 96 578 118 L 540 160 C 510 162 484 148 478 120 Z" fill={FUR} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        {/* lower jaw (opens) */}
        <g transform={`rotate(${jaw} 548 142)`}>
          <path d="M 548 136 L 616 140 C 618 152 604 158 590 158 L 548 156 Z" fill={MASK} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        </g>
        {bark > 0.15 && <path d="M 560 146 L 612 144 L 604 154 L 566 156 Z" fill="#c4473f" />}
        {/* black muzzle/mask */}
        <path d="M 536 96 C 560 96 590 108 624 118 C 630 128 626 138 616 140 L 548 140 C 532 134 526 112 536 96 Z" fill={MASK} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <ellipse cx={622} cy={122} rx={10} ry={8} fill="#0d0a08" />
        {/* eye */}
        {blink < 0.5 ? (
          <g><ellipse cx={530} cy={104} rx={9} ry={8} fill="#6b3f17" stroke={INK} strokeWidth={3} /><circle cx={531} cy={104} r={4.5} fill="#0d0a08" /><circle cx={533} cy={101} r={2} fill="#fff" /></g>
        ) : <path d="M 521 105 Q 530 109 539 105" stroke={INK} strokeWidth={3.5} fill="none" strokeLinecap="round" />}
      </g>
    </svg>
  );
};
