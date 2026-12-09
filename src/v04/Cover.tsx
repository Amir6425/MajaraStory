import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_NUM } from "../fonts";
import { Bashar, SyriaFlag } from "../characters/SyriaCast";

// Instagram cover for V04 (1080x1920), same layout as the Saddam / Gaddafi covers: the president in his palace (left, red)
// vs. the night flight out (right, deep blue). Everything that matters sits inside the 4:5 grid crop (y 285–1635).
const Plane: React.FC<{ x: number; y: number; s: number; rot: number }> = ({ x, y, s, rot }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -120 0 Q -110 -14 -80 -14 L 110 -12 Q 140 -8 150 0 Q 140 8 110 12 L -80 14 Q -110 14 -120 0 Z" fill="#e8edf5" stroke="#0a0f1e" strokeWidth={6} />
    <path d="M 10 -12 L -40 -90 L -10 -90 L 60 -12 Z M 10 12 L -40 90 L -10 90 L 60 12 Z" fill="#c9d2e2" stroke="#0a0f1e" strokeWidth={6} strokeLinejoin="round" />
    <path d="M -95 -12 L -125 -55 L -105 -55 L -70 -12 Z" fill="#c9d2e2" stroke="#0a0f1e" strokeWidth={6} strokeLinejoin="round" />
    {[-50, -25, 0, 25, 50, 75].map((cx) => <circle key={cx} cx={cx} cy={-3} r={4} fill="#ffd36a" />)}
    <circle cx={152} cy={0} r={5} fill="#ff4a3a" />
  </g>
);

export const V04Cover: React.FC = () => (
  <AbsoluteFill style={{ background: "#0c0a10", overflow: "hidden" }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="c4L" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a0608" /><stop offset="0.55" stopColor="#6a1418" /><stop offset="1" stopColor="#b8342a" />
        </linearGradient>
        <linearGradient id="c4R" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#040814" /><stop offset="0.6" stopColor="#0f2350" /><stop offset="1" stopColor="#2a4f90" />
        </linearGradient>
        <clipPath id="c4Rclip"><path d="M 640 0 L 1080 0 L 1080 1920 L 440 1920 Z" /></clipPath>
      </defs>
      <rect width={1080} height={1920} fill="url(#c4L)" />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M 300 1050 L ${300 + Math.cos(i * 0.45) * 1600} ${1050 + Math.sin(i * 0.45) * 1600}`} stroke="#ff6a4a" strokeWidth={110} opacity={0.07} />)}
      <g transform="translate(-30 600) rotate(-6)" opacity={0.6}><SyriaFlag w={600} t={0.4} kind="baath" pole={false} /></g>
      {/* the night side: stars, moon, the dark city and the plane leaving */}
      <path d="M 640 0 L 1080 0 L 1080 1920 L 440 1920 Z" fill="url(#c4R)" />
      <g clipPath="url(#c4Rclip)">
        {Array.from({ length: 50 }, (_, i) => <circle key={i} cx={440 + (i * 157) % 640} cy={250 + (i * 211) % 1100} r={2 + (i % 3)} fill="#fff" opacity={0.5 + (i % 3) * 0.15} />)}
        <circle cx={900} cy={720} r={70} fill="#f6efd8" /><circle cx={900} cy={720} r={110} fill="#f6efd8" opacity={0.12} />
        <path d="M 440 1500 L 520 1500 L 520 1420 L 560 1420 L 560 1380 L 600 1380 L 600 1440 L 660 1440 L 660 1340 L 700 1340 L 700 1300 L 720 1260 L 740 1300 L 740 1440 L 800 1440 L 800 1400 L 860 1400 L 860 1460 L 920 1460 L 920 1360 L 950 1330 L 980 1360 L 980 1470 L 1080 1470 L 1080 1920 L 440 1920 Z" fill="#070c1c" />
        {[[540, 1450], [620, 1470], [830, 1430], [950, 1400], [1010, 1500]].map(([x, y], i) => <rect key={i} x={x} y={y} width={14} height={18} fill="#2a3450" />)}
        <path d="M 520 1220 Q 660 1120 820 1020" stroke="#fff" strokeWidth={6} strokeDasharray="4 22" strokeLinecap="round" opacity={0.55} fill="none" />
        <Plane x={860} y={980} s={1.15} rot={-28} />
      </g>
      <path d="M 640 0 L 440 1920" stroke="#ffd36a" strokeWidth={10} opacity={0.9} />
      {Array.from({ length: 30 }, (_, i) => <circle key={`d${i}`} cx={(i * 263) % 600} cy={300 + ((i * 397) % 1500)} r={2 + (i % 4)} fill="#fff" opacity={0.12} />)}
    </svg>

    <div style={{ position: "absolute", left: -140, top: 700 }}>
      <Bashar variant="power" mood="scared" look={0.7} height={1420} />
    </div>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0) 32%, rgba(0,0,0,0) 76%, rgba(0,0,0,0.65) 100%)" }} />

    <div style={{ position: "absolute", top: 330, left: 0, right: 0, textAlign: "center", direction: "rtl", fontFamily: FONT_NUM,
      WebkitTextStroke: "14px #000", paintOrder: "stroke fill", lineHeight: 1.12, textShadow: "0 10px 0 rgba(0,0,0,0.45)" }}>
      <div style={{ fontSize: 112, color: "#fff" }}>بشار اسد چجوری</div>
      <div style={{ fontSize: 140, color: "#ffcc33" }}>یه شبه فرار کرد؟</div>
    </div>
    <div style={{ position: "absolute", bottom: 330, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ fontFamily: FONT_NUM, fontSize: 56, color: "#fff", background: "#e2372b", padding: "6px 36px", borderRadius: 18,
        border: "5px solid #000", direction: "rtl" }}>۲۴ سال قدرت، یک شب فرار</div>
    </div>
  </AbsoluteFill>
);
