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

// Second cover (new hook «چجوری آتاتورک امپراتوریِ عثمانی‌ها رو نابود کرد؟»): left, the old Sultan in the cracked red
// throne hall; right, Kemal in his kalpak on the smoking battlefield, the new flag behind him.
export const V13CoverB: React.FC = () => (
  <SplitCover
    left={["#2a0c0c", "#4a1414", "#5a1c1a"]} right={["#8a8a80", "#c8a878", "#e8c890"]} target="right"
    title={[<><span style={{ color: "#ffcc33", fontSize: 108 }}>چجوری</span> آتاتورک</>, "امپراتوریِ عثمانی‌ها رو نابود کرد؟"]} sizes={[96, 74]} label="مصطفی کمال آتاتورک"
    back={<g>
      <defs><clipPath id="cv13bL"><path d="M 0 0 L 640 0 L 505 1300 L 0 1300 Z" /></clipPath><clipPath id="cv13bR"><path d="M 640 0 L 1080 0 L 1080 1300 L 505 1300 Z" /></clipPath></defs>
      <g clipPath="url(#cv13bL)">
        {Array.from({ length: 3 }, (_, i) => <path key={i} d={`M ${-60 + i * 260} 1300 V 760 Q ${70 + i * 260} 560 ${200 + i * 260} 760 V 1300`} fill="#5a1c1a" stroke="#c8a040" strokeWidth={8} />)}
        <g transform="translate(300 1300)">
          <path d="M -220 0 V -330 Q -220 -560 0 -600 Q 220 -560 220 -330 V 0 Z" fill="#c8a040" stroke="#1d1512" strokeWidth={6} />
          <path d="M -165 0 V -300 Q -165 -500 0 -530 Q 165 -500 165 -300 V 0 Z" fill="#8a1a20" stroke="#1d1512" strokeWidth={4} />
        </g>
        <path d="M 330 560 L 290 700 L 380 820 L 300 960 L 390 1100 L 320 1260" stroke="#1a0c08" strokeWidth={10} fill="none" strokeLinejoin="round" />
        <path d="M 380 820 L 520 880 M 300 960 L 160 1010" stroke="#1a0c08" strokeWidth={6} fill="none" />
      </g>
      <g clipPath="url(#cv13bR)">
        {[[760, 820, 120], [950, 700, 150], [880, 980, 110]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#6a6258" opacity={0.45} />)}
        <circle cx={930} cy={900} r={90} fill="#ffb040" opacity={0.7} /><circle cx={930} cy={900} r={50} fill="#fff0b0" opacity={0.8} />
        <path d="M 500 1300 L 560 1180 L 1080 1160 V 1300 Z" fill="#8a7450" />
        <g transform="translate(860 640)"><path d="M 0 0 V 540" stroke="#5a4a34" strokeWidth={9} /><TRFlag w={180} t={0.4} pole={false} /></g>
      </g>
      <rect x={0} y={1300} width={1080} height={620} fill="#3a2a22" />
      <path d="M 0 1300 H 1080" stroke="#22160f" strokeWidth={8} />
    </g>}
    charLeft={<div style={{ position: "absolute", left: -10, top: 860 }}><Sultan mood="scared" height={1100} /></div>}
    charRight={<div style={{ position: "absolute", left: 500, top: 860 }}><Kemal variant="kalpak" mood="stern" look={-0.3} height={1100} /></div>}
  />
);
