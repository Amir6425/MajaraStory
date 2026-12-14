import React from "react";
import { Kemal, Sultan, TRFlag } from "../characters/AtaturkCast";
import { SplitCover } from "../brand/SplitCover";
import { Istanbul, Assembly } from "./props";

// Instagram cover for V13, in the house layout: left, the last Ottoman Sultan before the domes of old Istanbul at dusk;
// right, Mustafa Kemal in his suit before the Ankara Assembly at sunrise, the new flag flying.
export const V13Cover: React.FC = () => (
  <SplitCover
    left={["#3a3048", "#8a5a5a", "#c88a6a"]} right={["#f0a060", "#f8d8a0", "#f4ecd8"]} target="right"
    title={[<><span style={{ color: "#ffcc33", fontSize: 104 }}>چجوری</span> یه افسرِ عثمانی</>, "یه کشورِ جدید ساخت؟"]} sizes={[80, 92]} label="مصطفی کمال آتاتورک"
    back={<g>
      <defs><clipPath id="cv13L"><path d="M 0 0 L 640 0 L 505 1300 L 0 1300 Z" /></clipPath><clipPath id="cv13R"><path d="M 640 0 L 1080 0 L 1080 1300 L 505 1300 Z" /></clipPath></defs>
      <g clipPath="url(#cv13L)"><circle cx={160} cy={780} r={80} fill="#f0b07a" opacity={0.8} /><Istanbul y={1300} c="#4a3e54" dusk /></g>
      <g clipPath="url(#cv13R)">
        {Array.from({ length: 12 }, (_, i) => <path key={i} d="M 0 0 L -50 -1200 L 50 -1200 Z" fill="#fff0c0" opacity={0.25} transform={`translate(880 1000) rotate(${i * 30})`} />)}
        <circle cx={880} cy={1000} r={110} fill="#fff0c0" />
        <Assembly x={860} y={1300} s={0.75} t={0.3} />
      </g>
      <rect x={0} y={1300} width={1080} height={620} fill="#5a4636" />
      <path d="M 0 1300 H 1080" stroke="#3a2a20" strokeWidth={8} />
    </g>}
    charLeft={<div style={{ position: "absolute", left: -10, top: 860 }}><Sultan mood="scared" height={1100} /></div>}
    charRight={<div style={{ position: "absolute", left: 500, top: 860 }}><Kemal variant="suit" mood="stern" look={-0.3} height={1100} /></div>}
  />
);
