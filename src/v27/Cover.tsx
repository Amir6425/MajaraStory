import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_NUM } from "../fonts";
import { WashingtonRug } from "./carpets";
import { IranFlag77, UsFlag, WhiteHouse } from "./props";
import { Shah } from "../characters/SadatCast";
import { Carter } from "../characters/CarpetCast";

// Instagram cover for V27 (the Shah's carpet gift to the White House): the woven Washington portrait rug in a gilt frame,
// under a spotlight, the White House at dusk behind it; title on top.
const RW = 370, RH = RW * 1.5, RX = 540 - RW / 2, RY = 690;
export const V27Cover: React.FC = () => (
  <AbsoluteFill style={{ background: "#0e0a14", overflow: "hidden" }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="c27sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c1030" /><stop offset="0.5" stopColor="#3a2a5a" /><stop offset="0.8" stopColor="#c2604a" /><stop offset="1" stopColor="#e8a060" /></linearGradient>
        <radialGradient id="c27spot" cx="540" cy="1150" r="620" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#fff0c0" stopOpacity="0.55" /><stop offset="1" stopColor="#fff0c0" stopOpacity="0" /></radialGradient>
        <linearGradient id="c27gilt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0a8" /><stop offset="0.35" stopColor="#c9962e" /><stop offset="0.65" stopColor="#f2d278" /><stop offset="1" stopColor="#8a5e18" /></linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#c27sky)" />
      {Array.from({ length: 60 }, (_, i) => <circle key={i} cx={(i * 263) % 1080} cy={(i * 397) % 900} r={1.5 + (i % 3)} fill="#fff" opacity={0.5} />)}
      <g opacity={0.9}><WhiteHouse x={540} y={1760} s={1.6} dusk={1} /></g>
      <rect x={0} y={1700} width={1080} height={220} fill="#1a2a1a" />
      <rect width={1080} height={1920} fill="url(#c27spot)" />
      {/* flags on poles, behind the frame: Iran (1977) left, the US right */}
      {[[30, "ir"], [1050, "us"]].map(([x, k]) => <g key={k as string}>
        <path d={`M ${x} 560 V 1720`} stroke="#c9a24a" strokeWidth={12} /><circle cx={x as number} cy={552} r={14} fill="#e8c460" />
        <g transform={k === "ir" ? `translate(${(x as number) + 6} 575)` : `translate(${(x as number) - 6} 575) scale(-1 1)`}>{k === "ir" ? <IranFlag77 w={230} t={0.6} /> : <UsFlag w={230} t={0.6} />}</g>
      </g>)}
      {/* gilt frame */}
      <g>
        <rect x={RX - 70} y={RY - 70} width={RW + 140} height={RH + 140} rx={10} fill="url(#c27gilt)" stroke="#5a3a0a" strokeWidth={6} />
        <rect x={RX - 44} y={RY - 44} width={RW + 88} height={RH + 88} fill="none" stroke="#7a5212" strokeWidth={6} />
        {Array.from({ length: 26 }, (_, i) => <circle key={`t${i}`} cx={RX - 50 + i * ((RW + 100) / 25)} cy={RY - 57} r={6} fill="#fff2b8" opacity={0.8} />)}
        {Array.from({ length: 26 }, (_, i) => <circle key={`b${i}`} cx={RX - 50 + i * ((RW + 100) / 25)} cy={RY + RH + 57} r={6} fill="#fff2b8" opacity={0.8} />)}
        {[[RX - 70, RY - 70], [RX + RW + 70, RY - 70], [RX - 70, RY + RH + 70], [RX + RW + 70, RY + RH + 70]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><circle r={34} fill="url(#c27gilt)" stroke="#5a3a0a" strokeWidth={5} /><path d="M 0 -20 L 8 0 L 0 20 L -8 0 Z" fill="#7a5212" /></g>)}
        <path d={`M ${540 - 90} ${RY - 70} Q 540 ${RY - 150} ${540 + 90} ${RY - 70} Z`} fill="url(#c27gilt)" stroke="#5a3a0a" strokeWidth={5} />
        <rect x={RX - 20} y={RY - 20} width={RW + 40} height={RH + 40} fill="#2a1408" />
      </g>
      <g transform={`translate(${RX} ${RY})`}><WashingtonRug w={RW} fringe={false} id="c27rug" /></g>
      {/* glass sheen */}
      <path d={`M ${RX} ${RY} L ${RX + RW * 0.45} ${RY} L ${RX} ${RY + RH * 0.4} Z`} fill="#fff" opacity={0.08} />
    </svg>
    <div style={{ position: "absolute", left: -40, top: 1150 }}><Shah variant="suit" mood="smile" look={0.4} height={780} /></div>
    <div style={{ position: "absolute", left: 690, top: 1150 }}><Carter mood="smile" look={-0.4} height={780} /></div>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 80%, rgba(0,0,0,0.5) 100%)" }} />
    <div style={{ position: "absolute", top: 300, left: 0, right: 0, textAlign: "center", direction: "rtl", fontFamily: FONT_NUM,
      WebkitTextStroke: "14px #000", paintOrder: "stroke fill", lineHeight: 1.12, textShadow: "0 10px 0 rgba(0,0,0,0.45)" }}>
      <div style={{ fontSize: 120, color: "#ffcc33" }}>هدیه‌ی شاه ایران</div>
      <div style={{ fontSize: 110, color: "#fff" }}>به کاخ سفید</div>
    </div>
  </AbsoluteFill>
);
