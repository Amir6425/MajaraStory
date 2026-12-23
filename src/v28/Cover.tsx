import React from "react";
import { Citizen, KimJongUn } from "../characters/NKCast";
import { SplitCover } from "../brand/SplitCover";
import { NKFlag, Pyongyang } from "./props";

// Instagram cover for V28: left, Kim Jong-un under the red rays and the flag; right, an ordinary woman at night in a
// dark Pyongyang, scared.
export const V28Cover: React.FC = () => (
  <SplitCover
    left={["#5a0610", "#9a1420", "#4a0a10"]} right={["#060a18", "#141c34", "#2a2a40"]}
    title={[<span style={{ color: "#ffcc33", fontSize: 150 }}>کره شمالی</span>, <span style={{ color: "#fff" }}>زندگی اونجا چجوریه؟</span>]} sizes={[150, 92]} label="زندگی زیرِ سایه‌ی سه رهبر"
    back={<g>
      <defs><clipPath id="cv28L"><path d="M 0 0 L 640 0 L 505 1300 L 0 1300 Z" /></clipPath><clipPath id="cv28R"><path d="M 640 0 L 1080 0 L 1080 1300 L 505 1300 Z" /></clipPath></defs>
      <g clipPath="url(#cv28L)">
        {Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2; return <path key={i} d={`M 300 1000 L ${300 + Math.cos(a) * 1500} ${1000 + Math.sin(a) * 1500} L ${300 + Math.cos(a + 0.2) * 1500} ${1000 + Math.sin(a + 0.2) * 1500} Z`} fill="#c41a24" opacity={0.45} />; })}
        <rect x={40} y={620} width={12} height={680} fill="#c8ccd2" stroke="#1a1512" strokeWidth={3} />
        <g transform="translate(52 630)"><NKFlag w={300} t={0.3} /></g>
      </g>
      <g clipPath="url(#cv28R)">
        {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={560 + ((i * 137) % 520)} cy={80 + ((i * 211) % 520)} r={2 + (i % 3)} fill="#fff" opacity={0.7} />)}
        <circle cx={950} cy={560} r={50} fill="#f4ecd0" opacity={0.9} />
        <g transform="translate(330 0)"><Pyongyang y={1300} t={0.5} lit={0.25} s={0.85} river={false} /></g>
      </g>
      <rect x={0} y={1300} width={1080} height={620} fill="#1a1416" />
      <path d="M 0 1300 H 1080" stroke="#0a0608" strokeWidth={8} />
    </g>}
    charLeft={<div style={{ position: "absolute", left: -10, top: 860 }}><KimJongUn mood="stern" look={0.5} height={1100} /></div>}
    charRight={<div style={{ position: "absolute", left: 520, top: 900 }}><Citizen seed={1} woman mood="scared" look={-0.5} height={1040} /></div>}
  />
);
