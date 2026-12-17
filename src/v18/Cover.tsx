import React from "react";
import { Saddam } from "../characters/Saddam";
import { SplitCover } from "../brand/SplitCover";
import { Moon, Palace, Palm } from "../v01/props";

// YouTube cover for V18 (English): left, Saddam in uniform before his palace at dusk; right, the bearded man
// pulled from the hole at night — from a palace to a hole.
export const V18Cover: React.FC = () => (
  <SplitCover en
    left={["#3a1410", "#8a3a1c", "#c9792f"]} right={["#0b1430", "#1d3a78", "#3a63b0"]} target="right"
    title={["From a palace", <span key="b" style={{ fontSize: 170 }}>to a hole</span>]} sizes={[104, 170]} label="SADDAM HUSSEIN"
    back={<g>
      <defs><clipPath id="cv18L"><path d="M 0 0 L 640 0 L 505 1300 L 0 1300 Z" /></clipPath><clipPath id="cv18R"><path d="M 640 0 L 1080 0 L 1080 1300 L 505 1300 Z" /></clipPath></defs>
      <g clipPath="url(#cv18L)" opacity={0.85}><Palace x={300} y={1300} s={0.75} /></g>
      <g clipPath="url(#cv18R)"><Moon x={900} y={700} />{[[640, 1300, 0.7], [1010, 1300, 0.85]].map(([x, y, s], i) => <Palm key={i} x={x} y={y} s={s} mood="night" />)}</g>
      <rect x={0} y={1300} width={1080} height={620} fill="#2a1d16" />
      <path d="M 0 1300 H 1080" stroke="#1a110c" strokeWidth={8} />
    </g>}
    charLeft={<div style={{ position: "absolute", left: -20, top: 860 }}><Saddam variant="uniform" mood="smug" look={0.4} height={1100} /></div>}
    charRight={<div style={{ position: "absolute", left: 500, top: 860 }}><Saddam variant="captured" mood="neutral" look={-0.3} height={1100} /></div>}
  />
);
