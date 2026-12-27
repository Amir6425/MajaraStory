import React from "react";
import { Bashar } from "../characters/SyriaCast";
import { Prisoner } from "../characters/SaydnayaCast";
import { SplitCover } from "../brand/SplitCover";
import { PrisonIso } from "./props";

// Instagram cover for V32: left, Bashar in a dark suit against a blood-red night over his prison on the hill; right,
// a gaunt prisoner behind cell bars in cold grey light.
export const V32Cover: React.FC = () => (
  <SplitCover
    left={["#0a0612", "#3a0e14", "#6a1a1a"]} right={["#2a3038", "#4a525a", "#6a6e70"]}
    title={[<span style={{ color: "#ffcc33", fontSize: 150 }}>صیدنایا</span>, <span style={{ color: "#fff" }}>کشتارگاهِ بشار اسد</span>]} sizes={[150, 92]} label="زندانِ صیدنایا، سوریه"
    back={<g>
      <defs><clipPath id="cv32L"><path d="M 0 0 L 640 0 L 505 1300 L 0 1300 Z" /></clipPath><clipPath id="cv32R"><path d="M 640 0 L 1080 0 L 1080 1300 L 505 1300 Z" /></clipPath></defs>
      <g clipPath="url(#cv32L)">
        <path d="M 0 1180 Q 200 1080 400 1120 T 700 1100 V 1300 H 0 Z" fill="#1a0a10" />
        <PrisonIso x={300} y={1210} s={0.45} night={0.9} />
      </g>
      <g clipPath="url(#cv32R)">
        <rect x={500} y={0} width={600} height={1300} fill="#3a3e44" opacity={0.5} />
        {Array.from({ length: 7 }, (_, i) => <rect key={i} x={600 + i * 75} y={700} width={16} height={600} fill="#1a1c20" stroke="#000" strokeWidth={3} />)}
        <rect x={560} y={690} width={540} height={22} fill="#1a1c20" stroke="#000" strokeWidth={3} />
      </g>
      <rect x={0} y={1300} width={1080} height={620} fill="#1a1416" />
      <path d="M 0 1300 H 1080" stroke="#0a0608" strokeWidth={8} />
    </g>}
    charLeft={<div style={{ position: "absolute", left: -30, top: 820 }}><Bashar variant="power" mood="stern" look={0.4} height={1120} /></div>}
    charRight={<div style={{ position: "absolute", left: 500, top: 900 }}><Prisoner gaunt={0.95} mood="scared" look={-0.4} height={1020} /></div>}
  />
);
