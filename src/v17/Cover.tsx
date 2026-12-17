import React from "react";
import { Rajavi } from "../characters/MojahedinCast";
import { Saddam } from "../characters/Saddam";
import { SplitCover } from "../brand/SplitCover";
import { OldTehran, MekFlag, IraqFlag } from "./props";

// Instagram cover for V17: left, Massoud Rajavi in Tehran at night under the MEK flag; right, Saddam in his
// uniform in the Iraqi desert under the Iraqi flag — the group's road from Tehran to Saddam's side.
export const V17Cover: React.FC = () => (
  <SplitCover
    left={["#10142a", "#2a3050", "#4a4a60"]} right={["#d88a48", "#eab878", "#e8d0a0"]}
    title={[<><span style={{ color: "#ffcc33", fontSize: 130 }}>مجاهدین</span></>, <span style={{ color: "#fff" }}>چه کسانی بودن؟</span>]} sizes={[130, 100]} label="سازمان مجاهدین خلق"
    back={<g>
      <defs><clipPath id="cv17L"><path d="M 0 0 L 640 0 L 505 1300 L 0 1300 Z" /></clipPath><clipPath id="cv17R"><path d="M 640 0 L 1080 0 L 1080 1300 L 505 1300 Z" /></clipPath></defs>
      <g clipPath="url(#cv17L)"><g opacity={0.7}><OldTehran y={1300} night /></g><MekFlag x={70} y={660} w={200} t={0.3} /></g>
      <g clipPath="url(#cv17R)">
        <path d="M 500 1300 L 560 1150 Q 800 1120 1080 1160 V 1300 Z" fill="#c89060" />
        <IraqFlag x={850} y={660} w={190} t={0.5} />
      </g>
      <rect x={0} y={1300} width={1080} height={620} fill="#2e2620" />
      <path d="M 0 1300 H 1080" stroke="#1a140f" strokeWidth={8} />
    </g>}
    charLeft={<div style={{ position: "absolute", left: -10, top: 860 }}><Rajavi variant="young" mood="stern" look={0.4} height={1100} /></div>}
    charRight={<div style={{ position: "absolute", left: 500, top: 850 }}><Saddam variant="uniform" mood="smug" look={-0.4} height={1100} /></div>}
  />
);
