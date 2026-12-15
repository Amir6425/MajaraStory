import React from "react";
import { Sadat, Shah } from "../characters/SadatCast";
import { SplitCover } from "../brand/SplitCover";
import { Pyramids, EgyptFlag } from "./props";

// Instagram cover for V16: left, the Shah in exile at dusk; right, Sadat in his parade uniform before the
// pyramids of Giza under the Egyptian flag.
export const V16Cover: React.FC = () => (
  <SplitCover
    left={["#1a1430", "#3a2a4a", "#6a4a5a"]} right={["#e89a58", "#f0c890", "#e8d4a8"]} target="right"
    title={[<>مردی که <span style={{ color: "#ffcc33", fontSize: 118 }}>شاه ایران</span></>, "رو پناه داد"]} sizes={[96, 96]} label="انور سادات"
    back={<g>
      <defs><clipPath id="cv16R"><path d="M 640 0 L 1080 0 L 1080 1300 L 505 1300 Z" /></clipPath></defs>
      <g clipPath="url(#cv16R)">
        <Pyramids x={820} y={1180} s={0.95} dusk sphinx={false} />
        <path d="M 500 1300 L 540 1180 H 1080 V 1300 Z" fill="#c89060" />
        <EgyptFlag x={900} y={640} w={150} t={0.4} />
      </g>
      <rect x={0} y={1300} width={1080} height={620} fill="#3a2a22" />
      <path d="M 0 1300 H 1080" stroke="#22160f" strokeWidth={8} />
    </g>}
    charLeft={<div style={{ position: "absolute", left: -20, top: 880 }}><Shah variant="flight" mood="neutral" look={0.5} height={1080} /></div>}
    charRight={<div style={{ position: "absolute", left: 480, top: 830 }}><Sadat variant="parade" mood="smile" look={-0.3} height={1120} /></div>}
  />
);
