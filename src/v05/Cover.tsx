import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_NUM } from "../fonts";
import { Ceausescu, RomaniaFlag, Romanian } from "../characters/RomaniaCast";
import { Heli } from "./props";

// Instagram cover for V05 (1080x1920), same layout as the Saddam / Bashar covers: the dictator in power (left, red)
// vs. the fall (right, cold winter dusk: the crowd with fists and the holed flag, the helicopter fleeing).
// Everything that matters sits inside the 4:5 grid crop (y 285–1635).
export const V05Cover: React.FC = () => (
  <AbsoluteFill style={{ background: "#0c0a10", overflow: "hidden" }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="c5L" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a0608" /><stop offset="0.55" stopColor="#6a1418" /><stop offset="1" stopColor="#b8342a" />
        </linearGradient>
        <linearGradient id="c5R" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0e1220" /><stop offset="0.6" stopColor="#2a3a5a" /><stop offset="1" stopColor="#5a6a86" />
        </linearGradient>
        <clipPath id="c5Rclip"><path d="M 640 0 L 1080 0 L 1080 1920 L 440 1920 Z" /></clipPath>
      </defs>
      <rect width={1080} height={1920} fill="url(#c5L)" />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M 300 1050 L ${300 + Math.cos(i * 0.45) * 1600} ${1050 + Math.sin(i * 0.45) * 1600}`} stroke="#ff6a4a" strokeWidth={110} opacity={0.07} />)}
      <g transform="translate(-30 600) rotate(-6)" opacity={0.65}><RomaniaFlag w={620} t={0.4} pole={false} /></g>
      {/* the fall side: snowy dusk, the helicopter flying off, the angry crowd and the holed flag */}
      <path d="M 640 0 L 1080 0 L 1080 1920 L 440 1920 Z" fill="url(#c5R)" />
      <g clipPath="url(#c5Rclip)">
        {Array.from({ length: 60 }, (_, i) => <circle key={i} cx={440 + (i * 157) % 640} cy={250 + (i * 211) % 1300} r={2 + (i % 3)} fill="#fff" opacity={0.45 + (i % 3) * 0.15} />)}
        <Heli x={860} y={860} s={0.9} t={0.37} tilt={-8} />
        <path d="M 440 1500 L 520 1500 L 520 1380 L 600 1380 L 600 1440 L 700 1440 L 700 1320 L 800 1320 L 800 1420 L 900 1420 L 900 1350 L 1000 1350 L 1000 1460 L 1080 1460 L 1080 1920 L 440 1920 Z" fill="#1a2234" />
        <g transform="translate(700 1000) rotate(4)"><RomaniaFlag w={300} t={0.8} hole /></g>
      </g>
      <path d="M 640 0 L 440 1920" stroke="#ffd36a" strokeWidth={10} opacity={0.9} />
      {Array.from({ length: 30 }, (_, i) => <circle key={`d${i}`} cx={(i * 263) % 600} cy={300 + ((i * 397) % 1500)} r={2 + (i % 4)} fill="#fff" opacity={0.12} />)}
    </svg>
    {/* the crowd with raised fists (right) */}
    {[[640, 1150, 0], [830, 1200, 1], [1010, 1140, 5]].map(([x, y, sd], i) => (
      <div key={i} style={{ position: "absolute", left: x - 170, top: y }}>
        <Romanian kind={i === 1 ? "woman" : "man"} seed={sd} fist={1} mood="stern" talk={0.7} height={640} />
      </div>
    ))}
    <div style={{ position: "absolute", left: -200, top: 640 }}>
      <Ceausescu variant="rally" mood="scared" look={0.7} height={1500} />
    </div>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0) 32%, rgba(0,0,0,0) 76%, rgba(0,0,0,0.65) 100%)" }} />

    <div style={{ position: "absolute", top: 330, left: 0, right: 0, textAlign: "center", direction: "rtl", fontFamily: FONT_NUM,
      WebkitTextStroke: "14px #000", paintOrder: "stroke fill", lineHeight: 1.12, textShadow: "0 10px 0 rgba(0,0,0,0.45)" }}>
      <div style={{ fontSize: 112, color: "#fff" }}>چائوشسکو چجوری</div>
      <div style={{ fontSize: 140, color: "#ffcc33" }}>۴ روزه سقوط کرد؟</div>
    </div>
    <div style={{ position: "absolute", bottom: 330, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ fontFamily: FONT_NUM, fontSize: 56, color: "#fff", background: "#e2372b", padding: "6px 36px", borderRadius: 18,
        border: "5px solid #000", direction: "rtl" }}>۲۴ سال قدرت، ۴ روز سقوط</div>
    </div>
  </AbsoluteFill>
);
