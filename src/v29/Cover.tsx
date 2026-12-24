import React from "react";
import { Capone, Guard } from "../characters/AlcatrazCast";
import { SplitCover } from "../brand/SplitCover";
import { AlcatrazIsland, Bay, RaincoatRaft } from "./props";

// Instagram cover for V29: left, a guard with his torch before the island at night, its searchlight sweeping; right,
// Al Capone (the hunted man, target rings) and the raincoat raft on the dark bay.
export const V29Cover: React.FC = () => (
  <SplitCover
    left={["#060a18", "#141c34", "#20283c"]} right={["#0a1420", "#1a2a3a", "#0e1a24"]} target="right"
    title={[<span style={{ color: "#ffcc33", fontSize: 128 }}>زندانِ آلکاتراز!</span>, <span style={{ color: "#fff" }}>ال کاپون چجوری فرار کرد؟</span>]} sizes={[128, 84]} label="فرار از آلکاتراز، ۱۹۶۲"
    back={<g>
      <defs><clipPath id="cv29L"><path d="M 0 0 L 640 0 L 505 1300 L 0 1300 Z" /></clipPath><clipPath id="cv29R"><path d="M 640 0 L 1080 0 L 1080 1300 L 505 1300 Z" /></clipPath></defs>
      {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(i * 137) % 1080} cy={80 + ((i * 211) % 560)} r={2 + (i % 3)} fill="#fff" opacity={0.6} />)}
      <circle cx={900} cy={520} r={54} fill="#f4ecd0" opacity={0.9} />
      <g clipPath="url(#cv29L)">
        <path d="M 330 820 L -200 520 L -200 700 Z" fill="#fff6c8" opacity={0.22} />
        <AlcatrazIsland x={320} y={1000} s={0.7} night={1} beam={1} />
        <Bay t={0.4} y={1000} night={1} h={300} />
      </g>
      <g clipPath="url(#cv29R)">
        <Bay t={0.8} y={880} night={1} h={420} />
        <RaincoatRaft x={830} y={1180} s={0.5} rot={-6} />
      </g>
      <rect x={0} y={1300} width={1080} height={620} fill="#0e1218" />
      <path d="M 0 1300 H 1080" stroke="#05070a" strokeWidth={8} />
    </g>}
    charLeft={<div style={{ position: "absolute", left: -20, top: 880 }}><Guard torch mood="stern" look={0.5} height={1080} /></div>}
    charRight={<div style={{ position: "absolute", left: 520, top: 880 }}><Capone mood="stern" look={-0.5} height={1080} /></div>}
  />
);
