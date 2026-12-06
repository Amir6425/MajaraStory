import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { FONT_NUM, FONT_TEXT } from "../fonts";

// Sponsor watermark: a man and a woman with a heart between them, text beside it (RTL):
// «ربات تلگرام چت ناشناس همدل گپ», a line under it, then @HamdelGapBot.

export const CoupleIcon: React.FC<{ size: number; body: string; heart: string; id: string }> = ({ size, body, heart, id }) => (
  <svg width={size * 1.3} height={size} viewBox="0 0 260 200">
    {/* man (left): short hair, broad shoulders with a V collar */}
    <g fill={body}>
      <circle cx="58" cy="84" r="28" />
      <path d="M24 74 Q22 36 58 36 Q94 36 93 72 Q88 50 58 50 Q32 50 24 74 Z" />
      <path d="M2 200 Q4 132 58 124 Q112 132 114 200 Z" />
    </g>
        {/* woman (right): long hair framing the face (a thin gap separates face and hair) */}
    <defs>
      <mask id={`wf-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="260" height="200">
        <rect width="260" height="200" fill="white" />
        <circle cx="202" cy="86" r="34" fill="black" />
        <path d="M144 200 Q146 138 202 128 Q258 138 260 200 Z" fill="black" />
      </mask>
    </defs>
    <g fill={body}>
      <path d="M160 156 Q154 96 168 68 Q182 40 202 40 Q222 40 236 68 Q250 96 244 156 Q224 150 202 150 Q180 150 160 156 Z" mask={`url(#wf-${id})`} />
      <circle cx="202" cy="88" r="28" />
      <path d="M176 66 Q200 52 228 70 Q216 58 202 56 Q186 56 176 66 Z" />
      <path d="M152 200 Q154 144 202 136 Q250 144 252 200 Z" />
    </g>
    {/* heart floating between them */}
    <path d="M130 118 C 98 96 100 62 118 60 C 124 59 130 64 130 72 C 130 64 136 59 142 60 C 160 62 162 96 130 118 Z" fill={heart} transform="translate(130 88) scale(1.35) translate(-130 -88)" />
  </svg>
);

export type WMStyle = "cream" | "white" | "color" | "pill";

export const HamdelWatermark: React.FC<{ style: WMStyle; scale?: number }> = ({ style, scale = 1 }) => {
  const s = scale;
  const cfg = {
    cream: { body: "#F4EAD5", heart: "#F4EAD5", text: "#F4EAD5", handle: "#F4EAD5", line: "#F4EAD5", bg: "transparent", op: 0.45 },
    white: { body: "#ffffff", heart: "#ff5c8a", text: "#ffffff", handle: "#ffffff", line: "#ff5c8a", bg: "transparent", op: 0.6 },
    color: { body: "#ffffff", heart: "#ff4f7f", text: "#ffffff", handle: "#ffd36a", line: "linear-gradient(90deg,#ffcf5a,#ff5c8a,#8b3dff)", bg: "transparent", op: 0.85 },
    pill: { body: "#ffffff", heart: "#ff5c8a", text: "#ffffff", handle: "#e4d6ff", line: "rgba(255,255,255,0.7)", bg: "rgba(28,15,58,0.55)", op: 0.9 },
  }[style];
  return (
    <div style={{ display: "inline-flex", flexDirection: "row-reverse", alignItems: "center", gap: 14 * s, opacity: cfg.op,
      background: cfg.bg, borderRadius: 60 * s, padding: style === "pill" ? `${12 * s}px ${30 * s}px ${12 * s}px ${22 * s}px` : 0,
      filter: style === "pill" ? "drop-shadow(0 4px 14px rgba(0,0,0,.35))" : "drop-shadow(0 2px 6px rgba(0,0,0,.6))" }}>
      <CoupleIcon size={84 * s} body={cfg.body} heart={cfg.heart} id={style} />
      <div style={{ direction: "rtl", display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
        <div style={{ fontFamily: FONT_NUM, fontSize: 26 * s, color: cfg.text, lineHeight: 1.25, whiteSpace: "nowrap" }}>ربات تلگرام چت ناشناس همدل گپ</div>
        <div style={{ width: "100%", height: 3 * s, borderRadius: 3 * s, background: cfg.line, margin: `${5 * s}px 0` }} />
        <div style={{ fontFamily: FONT_TEXT, fontSize: 24 * s, color: cfg.handle, direction: "ltr", letterSpacing: 0.5 * s, lineHeight: 1.1 }}>@HamdelGapBot</div>
      </div>
    </div>
  );
};

// preview sheet: each style at real size over a dark and a light patch of the video
export const HamdelWMSheet: React.FC = () => {
  const styles: WMStyle[] = ["cream", "white", "color", "pill"];
  return (
    <AbsoluteFill style={{ background: "#111", display: "grid", gridTemplateColumns: "1fr", gridTemplateRows: "repeat(8, 1fr)" }}>
      {styles.flatMap((st, i) => ["wm-preview/dark.png", "wm-preview/light.png"].map((bg, j) => (
        <div key={`${i}-${j}`} style={{ position: "relative", overflow: "hidden", borderBottom: "3px solid #000" }}>
          <Img src={staticFile(bg)} style={{ position: "absolute", width: 1080, top: j ? -40 : -150 }} />
          <div style={{ position: "absolute", left: 24, top: 20, color: "#ff0", fontFamily: FONT_NUM, fontSize: 34, background: "#000a", padding: "0 14px", borderRadius: 8 }}>{i + 1}</div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0, display: "flex", justifyContent: "center", alignItems: "center" }}>
            <HamdelWatermark style={st} />
          </div>
        </div>
      )))}
    </AbsoluteFill>
  );
};
