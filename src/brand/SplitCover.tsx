import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_EN, FONT_NUM } from "../fonts";

// The house cover layout (as on the Saddam cover, V01): 1080x1920, diagonal split with a gold line, warm glow in the
// middle, target rings behind the hunted man, two-line title (white, then big yellow), red label at the bottom.
// Everything that matters sits inside the 4:5 grid crop (y 285–1635).
export const SplitCover: React.FC<{
  left: [string, string, string]; right: [string, string, string]; // gradient stops top / middle / bottom
  target?: "left" | "right"; title: [React.ReactNode, React.ReactNode]; sizes?: [number, number]; label: string;
  back?: React.ReactNode; // extra scenery drawn in the svg (1080x1920) under the characters
  charLeft: React.ReactNode; charRight: React.ReactNode; en?: boolean; // en: English title / label (Oswald, left-to-right)
}> = ({ left, right, target, title, sizes = [112, 150], label, back, charLeft, charRight, en }) => (
  <AbsoluteFill style={{ background: "#120c0a", overflow: "hidden" }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="scL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={left[0]} /><stop offset="0.55" stopColor={left[1]} /><stop offset="1" stopColor={left[2]} /></linearGradient>
        <linearGradient id="scR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={right[0]} /><stop offset="0.55" stopColor={right[1]} /><stop offset="1" stopColor={right[2]} /></linearGradient>
        <radialGradient id="scGlow" cx="540" cy="1050" r="520" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#fff2c8" stopOpacity="0.5" /><stop offset="1" stopColor="#fff2c8" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#scL)" />
      <path d="M 640 0 L 1080 0 L 1080 1920 L 440 1920 Z" fill="url(#scR)" />
      {back}
      <rect width={1080} height={1920} fill="url(#scGlow)" />
      <path d="M 640 0 L 440 1920" stroke="#ffd36a" strokeWidth={10} opacity={0.9} />
      {target && (
        <g transform={`translate(${target === "left" ? 300 : 790} 1010)`} fill="none" stroke="#e2372b" opacity={0.75}>
          <circle r={300} strokeWidth={10} /><circle r={200} strokeWidth={8} />
          <path d="M -360 0 H -230 M 230 0 H 360 M 0 -360 V -230 M 0 230 V 360" strokeWidth={10} />
        </g>
      )}
      {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(i * 263) % 1080} cy={300 + ((i * 397) % 1500)} r={2 + (i % 4)} fill="#fff" opacity={0.18} />)}
    </svg>
    {charLeft}
    {charRight}
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 32%, rgba(0,0,0,0) 78%, rgba(0,0,0,0.6) 100%)" }} />
    <div style={{ position: "absolute", top: 330, left: 0, right: 0, textAlign: "center", direction: en ? "ltr" : "rtl", fontFamily: en ? FONT_EN : FONT_NUM, textTransform: en ? "uppercase" : undefined,
      WebkitTextStroke: "14px #000", paintOrder: "stroke fill", lineHeight: 1.12, textShadow: "0 10px 0 rgba(0,0,0,0.45)" }}>
      <div style={{ fontSize: sizes[0], color: "#fff" }}>{title[0]}</div>
      <div style={{ fontSize: sizes[1], color: "#ffcc33" }}>{title[1]}</div>
    </div>
    {label && <div style={{ position: "absolute", bottom: 330, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ fontFamily: en ? FONT_EN : FONT_NUM, fontSize: 56, color: "#fff", background: "#e2372b", padding: "6px 36px", borderRadius: 18, border: "5px solid #000", direction: en ? "ltr" : "rtl", letterSpacing: en ? 2 : 0 }}>{label}</div>
    </div>}
  </AbsoluteFill>
);
