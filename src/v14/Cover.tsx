import React from "react";
import { Hassan, Nizam } from "../characters/HashashinCast";
import { SplitCover } from "../brand/SplitCover";
import { Alamut, Khanjar, Mountains } from "./props";

// Instagram cover for V14, in the house layout: left, Hassan-i Sabbah before his lit castle of Alamut on its crag under
// the moon; right, the vizier Nizam al-Mulk in the gold of the Seljuk court, in the target, a fida'i's dagger beside him.
export const V14Cover: React.FC = () => (
  <SplitCover
    left={["#0a0c1c", "#1c2038", "#3a2a3a"]} right={["#6a2a1a", "#c87a3a", "#e8b468"]} target="right"
    title={["حشاشین", "چه کسانی بودن؟"]} sizes={[150, 100]} label="حسن صباح و قلعه‌ی الموت"
    back={<g>
      <defs><clipPath id="cv14L"><path d="M 0 0 L 640 0 L 505 1300 L 0 1300 Z" /></clipPath><clipPath id="cv14R"><path d="M 640 0 L 1080 0 L 1080 1300 L 505 1300 Z" /></clipPath></defs>
      <g clipPath="url(#cv14L)">
        <circle cx={130} cy={720} r={150} fill="#fff6d8" opacity={0.08} /><circle cx={130} cy={720} r={62} fill="#f4ecd0" />
        <Mountains y={1300} far="#22283c" mid="#171a28" />
        <Alamut x={400} y={1320} s={0.85} night lit={1} t={0.4} />
      </g>
      <g clipPath="url(#cv14R)">
        {Array.from({ length: 4 }, (_, i) => <path key={i} d={`M ${560 + i * 150} 1300 V 860 Q ${635 + i * 150} 740 ${710 + i * 150} 860 V 1300`} fill="#7a2a18" stroke="#d8b048" strokeWidth={7} />)}
        <Khanjar x={1000} y={880} s={1.5} rot={-60} glint={1} />
      </g>
      <rect x={0} y={1300} width={1080} height={620} fill="#2a1e1a" />
      <path d="M 0 1300 H 1080" stroke="#140e0a" strokeWidth={8} />
    </g>}
    charLeft={<div style={{ position: "absolute", left: -10, top: 860 }}><Hassan mood="stern" look={0.4} height={1100} /></div>}
    charRight={<div style={{ position: "absolute", left: 500, top: 860 }}><Nizam mood="scared" look={-0.3} height={1100} /></div>}
  />
);
