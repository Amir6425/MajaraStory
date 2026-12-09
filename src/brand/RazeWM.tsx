import React from "react";
import { AbsoluteFill } from "remotion";

// Raze.Dastan watermark: the YouTube play button and the name in white with a soft dark edge. Transparent background.
// the YouTube play button: red rounded rectangle with a white triangle
const Icon: React.FC<{ s: number }> = ({ s }) => (
  <g transform={`scale(${s})`}>
    <path d="M -150 -64 C -150 -96 -128 -104 -100 -106 C -60 -109 -30 -110 0 -110 C 30 -110 60 -109 100 -106 C 128 -104 150 -96 150 -64 L 150 64 C 150 96 128 104 100 106 C 60 109 30 110 0 110 C -30 110 -60 109 -100 106 C -128 104 -150 96 -150 64 Z" fill="#ff0033" />
    <path d="M -38 -50 L 56 0 L -38 50 Z" fill="#fff" />
  </g>
);
export const RazeWM: React.FC<{ layout: "square" | "wide" }> = ({ layout }) => (
  <AbsoluteFill style={{ background: "transparent" }}>
    <svg viewBox={layout === "square" ? "0 0 600 600" : "0 0 1200 300"} width="100%" height="100%">
      <defs>
        <filter id="sh" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="3" stdDeviation="5" floodColor="#000" floodOpacity="0.55" />
        </filter>
      </defs>
      {layout === "square" ? (
        <g filter="url(#sh)">
          <g transform="translate(300 235)"><Icon s={1.3} /></g>
          <text x={300} y={520} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={86} fill="#fff" letterSpacing={1}>Raze.Dastan</text>
        </g>
      ) : (
        <g filter="url(#sh)">
          <g transform="translate(160 150)"><Icon s={0.62} /></g>
          <text x={300} y={188} fontFamily="sans-serif" fontWeight={900} fontSize={118} fill="#fff" letterSpacing={2}>Raze.Dastan</text>
        </g>
      )}
    </svg>
  </AbsoluteFill>
);
