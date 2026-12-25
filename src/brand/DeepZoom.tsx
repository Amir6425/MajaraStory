// "Deep Zoom" brand — minimal. Idea: we zoom deeper and deeper into one moment.
// Two colours on deep navy, thick round strokes, nothing else.
import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_EN } from "../fonts";

export const DZ = { bg: "#0a0f1c", tile: "#121a2c", white: "#ffffff", accent: "#38d6ff", grey: "#6f7d96" };
const W = 30; // stroke

/** 1: lens with rings that shrink toward one point (depth) */
export const DzLens: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} fill="none" strokeLinecap="round">
    <path d="M 92 92 L 170 170" stroke={DZ.white} strokeWidth={W * 1.3} />
    <circle r={130} stroke={DZ.white} strokeWidth={W} />
    <circle cx={18} cy={18} r={78} stroke={DZ.accent} strokeWidth={W * 0.7} />
    <circle cx={34} cy={34} r={34} stroke={DZ.accent} strokeWidth={W * 0.55} />
    <circle cx={44} cy={44} r={7} fill={DZ.accent} />
  </g>
);
/** 2: viewfinder corners closing in on a single dot */
export const DzFinder: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} fill="none" stroke={DZ.white} strokeWidth={W} strokeLinecap="round" strokeLinejoin="round">
    {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, y], i) => <path key={i} d={`M ${x * 140} ${y * 70} V ${y * 140} H ${x * 70}`} />)}
    {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, y], i) => <path key={`i${i}`} d={`M ${x * 72} ${y * 38} V ${y * 72} H ${x * 38}`} stroke={DZ.accent} strokeWidth={W * 0.6} />)}
    <circle r={12} fill={DZ.accent} stroke="none" />
  </g>
);
/** 3: the "OO" of ZOOM as two lenses, the second one deeper */
export const DzOO: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} fill="none" strokeLinecap="round">
    <circle cx={-80} r={80} stroke={DZ.white} strokeWidth={W} />
    <circle cx={80} r={80} stroke={DZ.white} strokeWidth={W} />
    <circle cx={80} r={44} stroke={DZ.accent} strokeWidth={W * 0.6} />
    <circle cx={80} r={12} fill={DZ.accent} />
  </g>
);
/** 4: a D whose bowl holds a tunnel of shrinking rings */
export const DzD: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M -90 -140 H -10 A 130 140 0 0 1 -10 140 H -90 Z" stroke={DZ.white} strokeWidth={W} />
    <circle cx={0} cy={0} r={70} stroke={DZ.accent} strokeWidth={W * 0.55} />
    <circle cx={14} cy={0} r={36} stroke={DZ.accent} strokeWidth={W * 0.45} />
    <circle cx={22} cy={0} r={9} fill={DZ.accent} />
  </g>
);
/** wordmark: DEEP Z[O][O]M with the second O zoomed in */
export const DzWord: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <text x={-40} y={42} textAnchor="end" fontFamily={FONT_EN} fontSize={130} fill={DZ.white} letterSpacing={12}>DEEP</text>
    <text x={20} y={42} fontFamily={FONT_EN} fontSize={130} fill={DZ.white} letterSpacing={12}>Z</text>
    <g transform="translate(150 -4)"><DzOO s={0.42} /></g>
    <text x={232} y={42} fontFamily={FONT_EN} fontSize={130} fill={DZ.white} letterSpacing={12}>M</text>
  </g>
);

export const DZConcepts: React.FC = () => {
  const items: [React.ReactNode, string][] = [[<DzLens s={0.85} />, "1"], [<DzFinder s={0.9} />, "2"], [<DzOO s={0.95} />, "3"], [<DzD s={0.85} />, "4"]];
  return (
    <AbsoluteFill><svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <rect width={1920} height={1080} fill={DZ.bg} />
      {items.map(([el, n], i) => (
        <g key={n} transform={`translate(${240 + i * 480} 400)`}>
          <circle r={200} fill={DZ.tile} />
          {el}
          <text y={300} textAnchor="middle" fontFamily={FONT_EN} fontSize={56} fill={DZ.grey}>{n}</text>
        </g>
      ))}
      <g transform="translate(940 900)"><DzWord s={0.9} /></g>
    </svg></AbsoluteFill>
  );
};
