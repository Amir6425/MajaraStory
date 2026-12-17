import React from "react";
import { Shah } from "../characters/SadatCast";
import { Sheikh } from "../characters/BahrainCast";
import { SplitCover } from "../brand/SplitCover";
import { BahrainFlag, IranFlag } from "./props";

// Instagram cover for V19: left, the Shah at dusk under Iran's lion-and-sun flag; right, Sheikh Isa on the
// Bahraini shore under the Bahraini flag.
const Pole: React.FC<{ x: number; y: number; h: number; children: React.ReactNode }> = ({ x, y, h, children }) => (
  <g>
    <rect x={x - 6} y={y - h} width={12} height={h} fill="#c8ccd2" stroke="#1a1512" strokeWidth={3} />
    <circle cx={x} cy={y - h - 8} r={11} fill="#e0b040" stroke="#1a1512" strokeWidth={3} />
    <g transform={`translate(${x + 6} ${y - h + 10})`}>{children}</g>
  </g>
);
export const V19Cover: React.FC = () => (
  <SplitCover
    left={["#14182e", "#34304e", "#6a5060"]} right={["#e0844e", "#f2bc80", "#ecd4a4"]}
    title={[<><span style={{ color: "#ffcc33", fontSize: 140 }}>بحرین</span></>, <span style={{ color: "#fff" }}>چجوری از ایران جدا شد؟</span>]} sizes={[140, 92]} label="بحرین، ۱۳۴۹"
    back={<g>
      <defs><clipPath id="cv19L"><path d="M 0 0 L 640 0 L 505 1300 L 0 1300 Z" /></clipPath><clipPath id="cv19R"><path d="M 640 0 L 1080 0 L 1080 1300 L 505 1300 Z" /></clipPath></defs>
      <g clipPath="url(#cv19L)"><Pole x={70} y={1300} h={620}><IranFlag w={230} t={0.2} /></Pole></g>
      <g clipPath="url(#cv19R)">
        <rect x={500} y={1080} width={600} height={220} fill="#4a7aa0" />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${560 + i * 120} ${1110 + i * 40} q 25 -8 50 0`} stroke="#d8ecf6" strokeWidth={4} fill="none" opacity={0.6} />)}
        <path d="M 500 1300 L 530 1220 Q 800 1190 1080 1215 V 1300 Z" fill="#e2c88e" />
        <Pole x={830} y={1235} h={600}><BahrainFlag w={200} t={0.4} /></Pole>
      </g>
      <rect x={0} y={1300} width={1080} height={620} fill="#3a2a22" />
      <path d="M 0 1300 H 1080" stroke="#22160f" strokeWidth={8} />
    </g>}
    charLeft={<div style={{ position: "absolute", left: -20, top: 880 }}><Shah variant="suit" mood="stern" look={0.5} height={1080} /></div>}
    charRight={<div style={{ position: "absolute", left: 480, top: 840 }}><Sheikh variant="isa" mood="smile" look={-0.3} height={1100} /></div>}
  />
);
