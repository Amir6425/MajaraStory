import React from "react";
import { AbsoluteFill, staticFile } from "remotion";
import { FONT_NUM, FONT_TEXT } from "../fonts";

// Sponsor watermark (chosen: heart in a chat bubble, outline only, one colour) beside the text (RTL):
// «همدل گپ ربات چت ناشناس», a line under it, then «تلگرام @HamdelGapBot». No colour accents.

const HEART = "M50 86 C 18 64 6 46 6 30 C 6 16 17 6 30 6 C 39 6 46 11 50 19 C 54 11 61 6 70 6 C 83 6 94 16 94 30 C 94 46 82 64 50 86 Z";

export type HeartKind = "thin" | "bold" | "double" | "bubble" | "ring" | "spark";

export const HeartIcon: React.FC<{ kind: HeartKind; size: number; color: string }> = ({ kind, size, color }) => {
  const st = { fill: "none", stroke: color, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  return (
    <svg width={size} height={size} viewBox="-10 -10 120 120">
      {kind === "thin" && <path d={HEART} {...st} strokeWidth={5} />}
      {kind === "bold" && <path d={HEART} {...st} strokeWidth={11} />}
      {kind === "double" && (<>
        <path d={HEART} {...st} strokeWidth={6} />
        <path d={HEART} {...st} strokeWidth={4} transform="translate(50 46) scale(0.6) translate(-50 -46)" />
      </>)}
      {kind === "bubble" && (<>
        {/* heart inside a chat bubble outline */}
        <path d="M14 4 H86 Q100 4 100 18 V66 Q100 80 86 80 H40 L20 98 L24 80 H14 Q0 80 0 66 V18 Q0 4 14 4 Z" {...st} strokeWidth={6} />
        <path d={HEART} {...st} strokeWidth={6} transform="translate(50 42) scale(0.52) translate(-50 -46)" />
      </>)}
      {kind === "ring" && (<>
        <circle cx="50" cy="50" r="54" {...st} strokeWidth={4} />
        <path d={HEART} {...st} strokeWidth={6} transform="translate(50 50) scale(0.66) translate(-50 -46)" />
      </>)}
      {kind === "spark" && (<>
        {/* two overlapping hearts, a big one and a small one */}
        <path d={HEART} {...st} strokeWidth={6} transform="translate(-4 6) scale(0.88)" />
        <path d={HEART} {...st} strokeWidth={6} transform="translate(56 -6) scale(0.5)" />
      </>)}
    </svg>
  );
};

export type WMVariant = { kind: HeartKind; color: string; op: number; weight: "black" | "demi" };
export const WM_VARIANTS: WMVariant[] = [
  { kind: "thin", color: "#ffffff", op: 0.6, weight: "demi" },
  { kind: "bold", color: "#ffffff", op: 0.6, weight: "black" },
  { kind: "double", color: "#ffffff", op: 0.6, weight: "black" },
  { kind: "bubble", color: "#ffffff", op: 0.6, weight: "black" },
  { kind: "ring", color: "#ffffff", op: 0.6, weight: "demi" },
  { kind: "spark", color: "#F4EAD5", op: 0.5, weight: "black" },
];

export const HamdelWatermark: React.FC<{ v: WMVariant; scale?: number }> = ({ v, scale = 1 }) => {
  const s = scale;
  return (
    <div style={{ display: "inline-flex", flexDirection: "row-reverse", alignItems: "center", gap: 16 * s, opacity: v.op,
      filter: "drop-shadow(0 2px 6px rgba(0,0,0,.6))" }}>
      <HeartIcon kind={v.kind} size={76 * s} color={v.color} />
      <div style={{ direction: "rtl", display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
        <div style={{ fontFamily: v.weight === "black" ? FONT_NUM : FONT_TEXT, fontSize: 26 * s, color: v.color, lineHeight: 1.25, whiteSpace: "nowrap" }}>همدل گپ ربات چت ناشناس</div>
        <div style={{ width: "100%", height: 2.5 * s, borderRadius: 3 * s, background: v.color, margin: `${5 * s}px 0` }} />
        <div style={{ display: "flex", flexDirection: "row", alignItems: "baseline", gap: 8 * s, fontFamily: FONT_TEXT, fontSize: 24 * s, color: v.color, lineHeight: 1.1 }}>
          <span>تلگرام</span>
          <span style={{ direction: "ltr", letterSpacing: 0.5 * s }}>@HamdelGapBot</span>
        </div>
      </div>
    </div>
  );
};

// preview sheet: each variant at real size, left half over a dark patch, right half over a light patch
export const HAMDEL_WM: WMVariant = { kind: "bubble", color: "#ffffff", op: 0.6, weight: "black" };

export const HamdelWMSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "#111", display: "grid", gridTemplateColumns: "1fr", gridTemplateRows: "1fr" }}>
    {[HAMDEL_WM].map((v, i) => (
      <div key={i} style={{ position: "relative", overflow: "hidden", borderBottom: "3px solid #000", display: "flex" }}>
        {["wm-preview/dark.png", "wm-preview/light.png"].map((bg, j) => (
          <div key={j} style={{ position: "relative", width: 540, overflow: "hidden", display: "flex", justifyContent: "center", alignItems: "center",
            backgroundImage: `url(${staticFile(bg)})`, backgroundSize: "1080px auto", backgroundPosition: j ? "-300px -20px" : "-100px -20px" }}>
            <div style={{ position: "relative" }}><HamdelWatermark v={v} scale={1} /></div>
          </div>
        ))}
      </div>
    ))}
  </AbsoluteFill>
);
