import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_NUM } from "../fonts";
import { BinLaden, Obama } from "../characters/BinLadenCast";

// Instagram cover for V06 (1080x1920). Everything that matters sits inside the 4:5 grid crop (y 285–1635).
export const V06Cover: React.FC = () => (
  <AbsoluteFill style={{ background: "#120c0a", overflow: "hidden" }}>
    {/* split background: desert dusk on Saddam's side, deep blue on the president's side */}
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="cvL" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a1410" /><stop offset="0.55" stopColor="#8a3a1c" /><stop offset="1" stopColor="#c9792f" />
        </linearGradient>
        <linearGradient id="cvR" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b1430" /><stop offset="0.55" stopColor="#1d3a78" /><stop offset="1" stopColor="#3a63b0" />
        </linearGradient>
        <radialGradient id="cvGlow" cx="540" cy="1050" r="520" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff2c8" stopOpacity="0.55" /><stop offset="1" stopColor="#fff2c8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#cvL)" />
      <path d="M 640 0 L 1080 0 L 1080 1920 L 440 1920 Z" fill="url(#cvR)" />
      <rect width={1080} height={1920} fill="url(#cvGlow)" />
      <path d="M 640 0 L 440 1920" stroke="#ffd36a" strokeWidth={10} opacity={0.9} />
      {/* target rings behind Saddam */}
      <g transform="translate(300 1010)" fill="none" stroke="#e2372b" opacity={0.75}>
        <circle r={300} strokeWidth={10} /><circle r={200} strokeWidth={8} />
        <path d="M -360 0 H -230 M 230 0 H 360 M 0 -360 V -230 M 0 230 V 360" strokeWidth={10} />
      </g>
      {/* dust */}
      {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(i * 263) % 1080} cy={300 + ((i * 397) % 1500)} r={2 + (i % 4)} fill="#fff" opacity={0.18} />)}
    </svg>

    {/* characters */}
    <div style={{ position: "absolute", left: -90, top: 690 }}>
      <BinLaden variant="leader" mood="stern" look={0.8} height={1400} />
    </div>
    <div style={{ position: "absolute", left: 470, top: 730 }}>
      <Obama variant="situation" mood="tense" height={1300} look={-0.7} />
    </div>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 32%, rgba(0,0,0,0) 78%, rgba(0,0,0,0.6) 100%)" }} />

    {/* title */}
    <div style={{ position: "absolute", top: 330, left: 0, right: 0, textAlign: "center", direction: "rtl", fontFamily: FONT_NUM,
      WebkitTextStroke: "14px #000", paintOrder: "stroke fill", lineHeight: 1.12, textShadow: "0 10px 0 rgba(0,0,0,0.45)" }}>
      <div style={{ fontSize: 96, color: "#fff" }}>بن لادن ۱۰ سال فرار کرد؛</div>
      <div style={{ fontSize: 140, color: "#ffcc33" }}>چجوری لو رفت؟</div>
    </div>
    <div style={{ position: "absolute", bottom: 330, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ fontFamily: FONT_NUM, fontSize: 56, color: "#fff", background: "#e2372b", padding: "6px 36px", borderRadius: 18,
        border: "5px solid #000", direction: "rtl" }}>عملیات ابیت‌آباد ۲۰۱۱</div>
    </div>
  </AbsoluteFill>
);
