import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_NUM } from "../fonts";
import { Julani } from "../characters/JulaniCast";

// Instagram/YouTube cover for V08 (1080x1920), same layout as the earlier covers. Key content inside the 4:5 crop (y 285–1635).
// Left: the wanted jihadi (turban, camo, rifle) in front of smoke and fire. Right: the president in a suit with the new Syrian flag.
const SyFlag: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => {
  const h = w * 0.62;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h / 3} fill="#1f8a3a" /><rect y={h / 3} width={w} height={h / 3} fill="#fff" /><rect y={(2 * h) / 3} width={w} height={h / 3} fill="#111" />
      {[0.3, 0.5, 0.7].map((f) => (
        <path key={f} transform={`translate(${w * f} ${h / 2})`} fill="#c4161c"
          d={Array.from({ length: 5 }, (_, i) => { const a = -Math.PI / 2 + (i * 4 * Math.PI) / 5; return `${i ? "L" : "M"} ${Math.cos(a) * h * 0.11} ${Math.sin(a) * h * 0.11}`; }).join(" ") + " Z"} />
      ))}
      <rect width={w} height={h} fill="none" stroke="#000" strokeWidth={6} />
    </g>
  );
};

export const V08Cover: React.FC = () => (
  <AbsoluteFill style={{ background: "#120c0a", overflow: "hidden" }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="c8L" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a1210" /><stop offset="0.55" stopColor="#5a3a22" /><stop offset="1" stopColor="#c86a2a" /></linearGradient>
        <linearGradient id="c8R" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0e1a30" /><stop offset="0.6" stopColor="#2a4a7a" /><stop offset="1" stopColor="#8ab0d8" /></linearGradient>
        <radialGradient id="c8Glow" cx="540" cy="1100" r="520" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#fff2c8" stopOpacity="0.35" /><stop offset="1" stopColor="#fff2c8" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#c8L)" />
      <path d="M 640 0 L 1080 0 L 1080 1920 L 440 1920 Z" fill="url(#c8R)" />
      <rect width={1080} height={1920} fill="url(#c8Glow)" />
      {/* smoke and fire on the war side */}
      {Array.from({ length: 7 }, (_, i) => <circle key={`s${i}`} cx={60 + i * 80} cy={560 + ((i * 97) % 260)} r={110 + (i % 3) * 30} fill="#2a2420" opacity={0.5} />)}
      {Array.from({ length: 7 }, (_, i) => {
        const x = 20 + i * 80, h = 140 + ((i * 53) % 120);
        return <g key={i}><path d={`M ${x - 50} 1720 Q ${x - 30} ${1720 - h * 0.6} ${x} ${1720 - h} Q ${x + 30} ${1720 - h * 0.6} ${x + 50} 1720 Z`} fill="#ff6a1a" opacity={0.85} /><path d={`M ${x - 26} 1720 Q ${x} ${1720 - h * 0.5} ${x + 26} 1720 Z`} fill="#ffd25a" /></g>;
      })}
      {Array.from({ length: 24 }, (_, i) => <circle key={`e${i}`} cx={(i * 131) % 560} cy={500 + ((i * 397) % 1200)} r={3 + (i % 3)} fill="#ffb03a" opacity={0.6} />)}
      {/* the new flag behind the president */}
      <path d="M 1000 720 V 1500" stroke="#ccc" strokeWidth={10} />
      <SyFlag x={740} y={720} w={260} />
      {/* the wanted poster corner on the war side */}
      <g transform="translate(60 735) rotate(-8) scale(0.8)">
        <rect width={300} height={170} fill="#f2ead6" stroke="#000" strokeWidth={6} />
        <rect width={300} height={46} fill="#1d2b4a" />
        <text x={150} y={34} textAnchor="middle" fontFamily="Arial" fontWeight={900} fontSize={30} fill="#e8c23a" letterSpacing={3}>WANTED</text>
        <text x={150} y={130} textAnchor="middle" fontFamily="Arial" fontWeight={900} fontSize={54} fill="#b3261e">$10,000,000</text>
      </g>
      <path d="M 640 0 L 440 1920" stroke="#ffd36a" strokeWidth={10} opacity={0.9} />
    </svg>
    <div style={{ position: "absolute", left: -60, top: 790 }}><Julani variant="nusra" mood="stern" look={0.6} rifle height={1250} /></div>
    <div style={{ position: "absolute", left: 470, top: 790 }}><Julani variant="suit" mood="smile" look={-0.6} height={1250} /></div>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 78%, rgba(0,0,0,0.6) 100%)" }} />
    <div style={{ position: "absolute", top: 320, left: 0, right: 0, textAlign: "center", direction: "rtl", fontFamily: FONT_NUM,
      WebkitTextStroke: "14px #000", paintOrder: "stroke fill", lineHeight: 1.12, textShadow: "0 10px 0 rgba(0,0,0,0.45)" }}>
      <div style={{ fontSize: 92, color: "#fff" }}>۱۰ میلیون دلار جایزه</div>
      <div style={{ fontSize: 92, color: "#fff" }}>روی سرش بود؛</div>
      <div style={{ fontSize: 120, color: "#ffcc33" }}>حالا رئیس‌جمهوره!</div>
    </div>
    <div style={{ position: "absolute", bottom: 330, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ fontFamily: FONT_NUM, fontSize: 60, color: "#fff", background: "#e2372b", padding: "6px 40px", borderRadius: 18, border: "5px solid #000", direction: "rtl" }}>احمد شرع (ابومحمد جولانی)</div>
    </div>
  </AbsoluteFill>
);
