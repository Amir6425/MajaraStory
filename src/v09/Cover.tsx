import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_NUM } from "../fonts";
import { Baghdadi, IsFlag } from "../characters/Baghdadi";
import { Ball } from "./props";

// Instagram/YouTube cover for V09 (1080x1920). Key content inside the 4:5 crop (y 285–1635).
// Left: the mosque team's #10 on a sunny pitch with the ball. Right: the caliph in black before the black flag.
export const V09Cover: React.FC = () => (
  <AbsoluteFill style={{ background: "#120c0a", overflow: "hidden" }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="c9L" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5aa6d8" /><stop offset="0.55" stopColor="#bfe0f0" /><stop offset="0.56" stopColor="#3f8a4a" /><stop offset="1" stopColor="#2f6e3a" /></linearGradient>
        <linearGradient id="c9R" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c0a0c" /><stop offset="1" stopColor="#2a1416" /></linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#c9L)" />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={0} y={1075 + i * 140} width={640} height={70} fill="#47964f" />)}
      <path d="M 640 0 L 1080 0 L 1080 1920 L 440 1920 Z" fill="url(#c9R)" />
      <g transform="translate(640 700)" opacity={0.85}><IsFlag w={420} t={0} pole={false} /></g>
      <g transform="translate(470 1790)"><Ball x={0} y={0} r={62} rot={20} /></g>
      <path d="M 640 0 L 440 1920" stroke="#ffd36a" strokeWidth={10} opacity={0.9} />
    </svg>
    <div style={{ position: "absolute", left: -40, top: 820 }}><Baghdadi variant="football" height={1150} look={0.5} /></div>
    <div style={{ position: "absolute", left: 500, top: 800 }}><Baghdadi variant="caliph" mood="stern" look={-0.5} height={1200} /></div>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 78%, rgba(0,0,0,0.6) 100%)" }} />
    <div style={{ position: "absolute", top: 320, left: 0, right: 0, textAlign: "center", direction: "rtl", fontFamily: FONT_NUM,
      WebkitTextStroke: "14px #000", paintOrder: "stroke fill", lineHeight: 1.12, textShadow: "0 10px 0 rgba(0,0,0,0.45)" }}>
      <div style={{ fontSize: 100, color: "#fff" }}>مسیِ تیم مسجد</div>
      <div style={{ fontSize: 92, color: "#ffcc33" }}>خطرناک‌ترین مرد دنیا شد!</div>
    </div>
    <div style={{ position: "absolute", bottom: 330, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ fontFamily: FONT_NUM, fontSize: 60, color: "#fff", background: "#e2372b", padding: "6px 40px", borderRadius: 18, border: "5px solid #000", direction: "rtl" }}>ابوبکر البغدادی</div>
    </div>
  </AbsoluteFill>
);
