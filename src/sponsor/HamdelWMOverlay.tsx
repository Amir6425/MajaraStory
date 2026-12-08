import React from "react";
import { AbsoluteFill } from "remotion";
import { HAMDEL_WM, HamdelWatermark } from "./HamdelWatermark";

// The HamdelGap watermark alone on a transparent 1080x1920 frame, exactly where the videos put it (left 90, top 260).
export const HamdelWMOverlay: React.FC = () => (
  <AbsoluteFill style={{ background: "transparent" }}>
    <div style={{ position: "absolute", left: 90, top: 260 }}><HamdelWatermark v={HAMDEL_WM} /></div>
  </AbsoluteFill>
);
