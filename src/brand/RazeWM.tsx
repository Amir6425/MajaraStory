import React from "react";
import { AbsoluteFill } from "remotion";

// Raze.Dastan watermark: an open book with a keyhole on it (the "secret of the story"), white with a soft dark
// edge so it reads on any frame. Transparent background.
const Icon: React.FC<{ s: number }> = ({ s }) => (
  <g transform={`scale(${s})`}>
    {/* pages */}
    <path d="M 0 -20 C -40 -44 -96 -46 -140 -30 L -140 70 C -96 54 -40 56 0 80 Z" fill="#fff" />
    <path d="M 0 -20 C 40 -44 96 -46 140 -30 L 140 70 C 96 54 40 56 0 80 Z" fill="#fff" />
    <path d="M -150 -22 L -150 84 C -100 66 -40 68 0 94 C 40 68 100 66 150 84 L 150 -22" fill="none" stroke="#fff" strokeWidth={10} strokeLinejoin="round" />
    {/* lines of text on the pages */}
    {[0, 22, 44].map((y) => <path key={`l${y}`} d={`M -118 ${-10 + y} C -84 ${-22 + y} -50 ${-20 + y} -22 ${-6 + y}`} stroke="#1b1524" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.35} />)}
    {[0, 22, 44].map((y) => <path key={`r${y}`} d={`M 118 ${-10 + y} C 84 ${-22 + y} 50 ${-20 + y} 22 ${-6 + y}`} stroke="#1b1524" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.35} />)}
    {/* keyhole badge above the spine */}
    <circle cx={0} cy={-92} r={50} fill="#fff" />
    <circle cx={0} cy={-104} r={15} fill="#1b1524" />
    <path d="M -9 -96 L -16 -62 L 16 -62 L 9 -96 Z" fill="#1b1524" />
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
          <g transform="translate(300 250)"><Icon s={1.35} /></g>
          <text x={300} y={520} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={86} fill="#fff" letterSpacing={1}>Raze.Dastan</text>
        </g>
      ) : (
        <g filter="url(#sh)">
          <g transform="translate(150 165)"><Icon s={0.78} /></g>
          <text x={300} y={188} fontFamily="sans-serif" fontWeight={900} fontSize={118} fill="#fff" letterSpacing={2}>Raze.Dastan</text>
        </g>
      )}
    </svg>
  </AbsoluteFill>
);
