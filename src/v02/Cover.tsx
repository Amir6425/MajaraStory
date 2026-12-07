import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_NUM } from "../fonts";
import { Baghdadi, IsFlag } from "../characters/Baghdadi";
import { Delta } from "../characters/Delta";

// Instagram cover for V02 (1080x1920). Everything that matters sits inside the 4:5 grid crop (y 285–1635).
export const V02Cover: React.FC = () => (
  <AbsoluteFill style={{ background: "#0c0a10", overflow: "hidden" }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="c2L" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#140c0c" /><stop offset="0.55" stopColor="#4a1a14" /><stop offset="1" stopColor="#8a3a1c" />
        </linearGradient>
        <linearGradient id="c2R" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#04140a" /><stop offset="0.55" stopColor="#0e3a1e" /><stop offset="1" stopColor="#1f6a36" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#c2L)" />
      <path d="M 640 0 L 1080 0 L 1080 1920 L 440 1920 Z" fill="url(#c2R)" />
      {/* night-vision scan lines on the operator's side */}
      {Array.from({ length: 96 }, (_, i) => <path key={i} d={`M 0 ${i * 20} H 1080`} stroke="#7dff9a" strokeWidth={2} opacity={0.06} clipPath="url(#c2Rclip)" />)}
      <clipPath id="c2Rclip"><path d="M 640 0 L 1080 0 L 1080 1920 L 440 1920 Z" /></clipPath>
      {/* the black flag behind him */}
      <g transform="translate(-60 600) rotate(-6)" opacity={0.5}><IsFlag w={640} t={0.4} pole={false} /></g>
      <path d="M 640 0 L 440 1920" stroke="#ffd36a" strokeWidth={10} opacity={0.9} />
      {/* scope rings over Baghdadi */}
      <g transform="translate(290 1060)" fill="none" stroke="#e2372b" opacity={0.85}>
        <circle r={300} strokeWidth={10} /><circle r={190} strokeWidth={7} />
        <path d="M -360 0 H -220 M 220 0 H 360 M 0 -360 V -220 M 0 220 V 360" strokeWidth={10} />
      </g>
      {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(i * 263) % 1080} cy={300 + ((i * 397) % 1500)} r={2 + (i % 4)} fill="#fff" opacity={0.16} />)}
    </svg>

    <div style={{ position: "absolute", left: -110, top: 720 }}>
      <Baghdadi variant="caliph" mood="stern" look={0.7} height={1400} />
    </div>
    <div style={{ position: "absolute", left: 500, top: 780 }}>
      <Delta height={1250} skin="tan" beard nvgDown laser={false} look={-0.6} id="cov" />
    </div>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0) 32%, rgba(0,0,0,0) 76%, rgba(0,0,0,0.65) 100%)" }} />

    <div style={{ position: "absolute", top: 330, left: 0, right: 0, textAlign: "center", direction: "rtl", fontFamily: FONT_NUM,
      WebkitTextStroke: "14px #000", paintOrder: "stroke fill", lineHeight: 1.12, textShadow: "0 10px 0 rgba(0,0,0,0.45)" }}>
      <div style={{ fontSize: 112, color: "#fff" }}>بغدادی چجوری</div>
      <div style={{ fontSize: 150, color: "#ffcc33" }}>شکار شد؟</div>
    </div>
    <div style={{ position: "absolute", bottom: 330, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ fontFamily: FONT_NUM, fontSize: 56, color: "#fff", background: "#e2372b", padding: "6px 36px", borderRadius: 18,
        border: "5px solid #000", direction: "rtl" }}>عملیات کایلا مولر ۲۰۱۹</div>
    </div>
  </AbsoluteFill>
);
