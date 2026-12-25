import React from "react";
import { Bashar } from "../characters/SyriaCast";
import { HafezX } from "../characters/HamaCast";
import { SplitCover } from "../brand/SplitCover";
import { HamaCity } from "./props";

// Instagram cover for V31: left, Hafez al-Assad in his general's uniform, the target rings behind him, Hama burning in
// red behind; right, his son Bashar before the ruined, smoking old city with its norias.
export const V31Cover: React.FC = () => (
  <SplitCover
    left={["#3a060a", "#7a1418", "#3a0a0c"]} right={["#2a2e3a", "#5a5a62", "#2a2a30"]} target="left"
    title={[<span style={{ color: "#ffcc33", fontSize: 140 }}>کشتارِ حماه</span>, <span style={{ color: "#fff" }}>پدرِ بشار چیکار کرد؟</span>]} sizes={[140, 92]} label="حماه، ۱۹۸۲"
    back={<g>
      <defs><clipPath id="cv31L"><path d="M 0 0 L 640 0 L 505 1300 L 0 1300 Z" /></clipPath><clipPath id="cv31R"><path d="M 640 0 L 1080 0 L 1080 1300 L 505 1300 Z" /></clipPath></defs>
      <g clipPath="url(#cv31L)" opacity={0.55}>
        <HamaCity y={1300} t={0.3} dmg={0.6} river={false} norias={false} tone="#8a3a2a" />
        {[120, 330].map((x) => <g key={x}><ellipse cx={x} cy={1080} rx={60} ry={120} fill="#ff7a20" opacity={0.7} /><ellipse cx={x} cy={1120} rx={30} ry={60} fill="#ffcc44" /></g>)}
      </g>
      <g clipPath="url(#cv31R)">
        <HamaCity y={1180} t={0.3} dmg={0.85} tone="#8a8070" />
        {[700, 900].map((x, i) => <g key={x}>{[0, 1, 2, 3].map((k) => <circle key={k} cx={x + k * 30} cy={900 - k * 140 - i * 40} r={60 + k * 40} fill="#2a2424" opacity={0.5 - k * 0.1} />)}</g>)}
      </g>
      <rect x={0} y={1300} width={1080} height={620} fill="#1a0e0a" />
      <path d="M 0 1300 H 1080" stroke="#0a0604" strokeWidth={8} />
    </g>}
    charLeft={<div style={{ position: "absolute", left: -20, top: 820 }}><HafezX variant="general" cap mood="stern" look={0.5} height={1120} /></div>}
    charRight={<div style={{ position: "absolute", left: 560, top: 900 }}><Bashar variant="young" mood="scared" look={-0.6} height={1040} /></div>}
  />
);
