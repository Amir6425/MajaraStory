import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_NUM } from "../fonts";
import { BalconyClose } from "./Video";

// Instagram cover for V05 (1080x1920): the 21 December 1989 balcony speech — Ceaușescu at the mics with Elena,
// under the communist-era flags — with the title on top. Everything that matters sits inside the 4:5 crop (y 285–1635).
export const V05Cover: React.FC = () => (
  <AbsoluteFill style={{ background: "#0c0a10", overflow: "hidden" }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <defs><linearGradient id="cvSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a6272" /><stop offset="1" stopColor="#8a929c" /></linearGradient></defs>
      <rect width={1080} height={700} fill="url(#cvSky)" />
      <g transform="translate(0 360)">
        <BalconyClose t={0.6} flags wave={0.92} talk={0.7} />
      </g>
    </svg>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.55) 22%, rgba(0,0,0,0) 38%, rgba(0,0,0,0) 72%, rgba(0,0,0,0.7) 100%)" }} />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 60%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.45) 100%)" }} />
    <div style={{ position: "absolute", top: 300, left: 0, right: 0, textAlign: "center", direction: "rtl", fontFamily: FONT_NUM,
      WebkitTextStroke: "14px #000", paintOrder: "stroke fill", lineHeight: 1.12, textShadow: "0 10px 0 rgba(0,0,0,0.45)" }}>
      <div style={{ fontSize: 112, color: "#fff" }}>چائوشسکو چجوری</div>
      <div style={{ fontSize: 140, color: "#ffcc33" }}>۴ روزه سقوط کرد؟</div>
    </div>
  </AbsoluteFill>
);
