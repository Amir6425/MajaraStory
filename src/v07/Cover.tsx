import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_NUM } from "../fonts";
import { Hitler } from "../characters/HitlerCast";
import { Painting, WCDefs } from "./props";

// Instagram/YouTube cover for V07 (1080x1920), same layout as the Saddam cover. Key content inside the 4:5 crop (y 285–1635).
// Left: the young painter in warm watercolour light. Right: the dictator in front of a burning sky.
export const V07Cover: React.FC = () => (
  <AbsoluteFill style={{ background: "#120c0a", overflow: "hidden" }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <WCDefs />
      <defs>
        <linearGradient id="c7L" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a4430" /><stop offset="0.55" stopColor="#b88a5a" /><stop offset="1" stopColor="#e8c890" /></linearGradient>
        <linearGradient id="c7R" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a0606" /><stop offset="0.55" stopColor="#8a1e10" /><stop offset="1" stopColor="#e2541a" /></linearGradient>
        <radialGradient id="c7Glow" cx="540" cy="1050" r="520" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#fff2c8" stopOpacity="0.45" /><stop offset="1" stopColor="#fff2c8" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#c7L)" />
      <path d="M 640 0 L 1080 0 L 1080 1920 L 440 1920 Z" fill="url(#c7R)" />
      <rect width={1080} height={1920} fill="url(#c7Glow)" />
      <path d="M 640 0 L 440 1920" stroke="#ffd36a" strokeWidth={10} opacity={0.9} />
      {/* fire along the bottom of the war side, embers rising */}
      {Array.from({ length: 9 }, (_, i) => {
        const x = 560 + i * 70, h = 160 + ((i * 53) % 120);
        return <g key={i}><path d={`M ${x - 50} 1700 Q ${x - 30} ${1700 - h * 0.6} ${x} ${1700 - h} Q ${x + 30} ${1700 - h * 0.6} ${x + 50} 1700 Z`} fill="#ff6a1a" opacity={0.85} /><path d={`M ${x - 26} 1700 Q ${x} ${1700 - h * 0.5} ${x + 26} 1700 Z`} fill="#ffd25a" /></g>;
      })}
      {Array.from({ length: 36 }, (_, i) => <circle key={i} cx={600 + ((i * 131) % 480)} cy={300 + ((i * 397) % 1400)} r={3 + (i % 3)} fill="#ffb03a" opacity={0.6} />)}
      {/* his own watercolour on the painter's side, its corner starting to burn */}
      <Painting x={300} y={700} w={420} kind="opera" frame="gold" rot={-6} />
    </svg>
    <div style={{ position: "absolute", left: -60, top: 760 }}><Hitler variant="young" look={0.7} height={1300} /></div>
    <div style={{ position: "absolute", left: 470, top: 700 }}><Hitler variant="leader" mood="angry" look={-0.7} height={1400} /></div>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 78%, rgba(0,0,0,0.6) 100%)" }} />
    <div style={{ position: "absolute", top: 320, left: 0, right: 0, textAlign: "center", direction: "rtl", fontFamily: FONT_NUM,
      WebkitTextStroke: "14px #000", paintOrder: "stroke fill", lineHeight: 1.12, textShadow: "0 10px 0 rgba(0,0,0,0.45)" }}>
      <div style={{ fontSize: 100, color: "#fff" }}>می‌خواست نقاش بشه؛</div>
      <div style={{ fontSize: 124, color: "#ffcc33" }}>دنیا رو آتیش زد!</div>
    </div>
    <div style={{ position: "absolute", bottom: 330, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ fontFamily: FONT_NUM, fontSize: 60, color: "#fff", background: "#e2372b", padding: "6px 40px", borderRadius: 18, border: "5px solid #000", direction: "rtl" }}>آدولف هیتلر</div>
    </div>
  </AbsoluteFill>
);
