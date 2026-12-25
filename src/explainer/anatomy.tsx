// Reusable anatomy pieces for explainers: a layered tissue cross-section with an optional wound channel,
// temporary cavity, bleeding and swelling. Stylized and clinical (no gore): flat colours, clean outlines.
import React from "react";
import { FONT_EN } from "../fonts";
import { C, INK, rnd } from "./kit";

export type Layer = { name: string; h: number; fill: string; edge?: string; pattern?: "cells" | "fibers" | "fat" | "none" };
/** default outside→in stack, heights in px */
export const SKIN_TO_GUT: Layer[] = [
  { name: "SKIN", h: 60, fill: C.epidermis, edge: "#d8a080", pattern: "cells" },
  { name: "FAT", h: 170, fill: C.fat, edge: C.fatEdge, pattern: "fat" },
  { name: "MUSCLE", h: 190, fill: C.muscle, edge: C.muscleLine, pattern: "fibers" },
  { name: "INTESTINES", h: 600, fill: C.gut, edge: "#b86a5a", pattern: "none" },
];

/**
 * Horizontal cross-section: layers stacked top→bottom from y0, full width.
 * channel: depth (px from y0) the projectile/needle has reached, at x = cx, width cw.
 * cavity: 0..1 temporary-cavity balloon around the channel (millisecond stretch), max radius cavR.
 * bleed: 0..1 blood spreading from the channel. bulge: 0..1 surface swelling.
 */
export const TissueStack: React.FC<{
  y0: number; t: number; layers?: Layer[]; cx?: number; channel?: number; cw?: number; cavity?: number; cavR?: number;
  bleed?: number; bulge?: number; labels?: number; vessel?: number;
}> = ({ y0, t, layers = SKIN_TO_GUT, cx = 540, channel = 0, cw = 18, cavity = 0, cavR = 160, bleed = 0, bulge = 0, labels = 0, vessel }) => {
  let y = y0;
  const tops = layers.map((l) => { const a = y; y += l.h; return a; });
  const bottom = y;
  const surf = (x: number) => y0 - bulge * 120 * Math.exp(-(((x - cx) / 260) ** 2));
  const surfPath = Array.from({ length: 28 }, (_, i) => { const x = -20 + i * 42; return `${i ? "L" : "M"} ${x} ${surf(x)}`; }).join(" ");
  return (
    <g>
      {layers.map((l, i) => {
        const top = tops[i];
        const d = i === 0 ? `${surfPath} L 1100 ${top + l.h} L -20 ${top + l.h} Z` : `M -20 ${top} H 1100 V ${top + l.h} H -20 Z`;
        return (
          <g key={l.name}>
            <path d={d} fill={l.fill} stroke={l.edge ?? INK} strokeWidth={4} />
            {l.pattern === "cells" && Array.from({ length: 26 }, (_, j) => <path key={j} d={`M ${j * 44} ${top + 12} v ${l.h - 24}`} stroke={l.edge} strokeWidth={2} opacity={0.6} />)}
            {l.pattern === "fat" && Array.from({ length: 18 }, (_, j) => <circle key={j} cx={20 + j * 62} cy={top + l.h / 2 + ((j % 2) - 0.5) * l.h * 0.35} r={Math.min(34, l.h * 0.3)} fill="#fbe8a8" stroke={l.edge} strokeWidth={3} />)}
            {l.pattern === "fibers" && Array.from({ length: Math.floor(l.h / 22) }, (_, j) => <path key={j} d={`M -20 ${top + 14 + j * 22} C 300 ${top + 6 + j * 22} 700 ${top + 22 + j * 22} 1100 ${top + 14 + j * 22}`} stroke={l.edge} strokeWidth={3} fill="none" opacity={0.7} />)}
            {l.name === "INTESTINES" && Array.from({ length: 5 }, (_, j) => <path key={j} d={`M -20 ${top + 80 + j * 110} C 200 ${top + 20 + j * 110} 350 ${top + 150 + j * 110} 560 ${top + 80 + j * 110} S 900 ${top + 20 + j * 110} 1100 ${top + 90 + j * 110}`} stroke="#c87a6a" strokeWidth={54} fill="none" strokeLinecap="round" opacity={0.9} />)}
          </g>
        );
      })}
      {vessel !== undefined && <g>
        <path d={`M -20 ${vessel} C 300 ${vessel - 30} 700 ${vessel + 30} 1100 ${vessel - 10}`} stroke={C.blood} strokeWidth={34} fill="none" strokeLinecap="round" />
        <path d={`M -20 ${vessel} C 300 ${vessel - 30} 700 ${vessel + 30} 1100 ${vessel - 10}`} stroke={C.bloodHi} strokeWidth={12} fill="none" strokeDasharray="20 30" strokeDashoffset={-t * 120} />
      </g>}
      {/* temporary cavity: tissue pushed outward for a few milliseconds */}
      {cavity > 0 && channel > 0 && <ellipse cx={cx} cy={y0 + channel * 0.55} rx={cw + cavR * cavity} ry={channel * 0.5 + cavR * 0.4 * cavity} fill="#2a0a0a" opacity={0.35 + 0.3 * cavity} stroke="#fff" strokeWidth={3} strokeDasharray="10 8" />}
      {/* permanent channel */}
      {channel > 0 && <path d={`M ${cx - cw / 2} ${surf(cx)} L ${cx - cw / 2} ${y0 + channel} L ${cx + cw / 2} ${y0 + channel} L ${cx + cw / 2} ${surf(cx)} Z`} fill="#3a0808" stroke={INK} strokeWidth={3} />}
      {bleed > 0 && Array.from({ length: 14 }, (_, i) => {
        const yy = y0 + rnd(i) * Math.max(40, channel), r = 10 + 40 * bleed * rnd(i + 3);
        return <circle key={i} cx={cx + (rnd(i + 7) - 0.5) * (40 + 200 * bleed)} cy={yy} r={r} fill={C.blood} opacity={0.55 * bleed} />;
      })}
      {labels > 0 && layers.map((l, i) => (
        <g key={l.name} opacity={labels}>
          <rect x={30} y={tops[i] + l.h / 2 - 24} width={l.name.length * 22 + 30} height={46} rx={10} fill="rgba(26,18,8,0.8)" />
          <text x={45} y={tops[i] + l.h / 2 + 10} fontFamily={FONT_EN} fontSize={30} fill="#fff">{l.name}</text>
        </g>
      ))}
      <rect x={-20} y={bottom} width={1120} height={4} fill="none" />
    </g>
  );
};
