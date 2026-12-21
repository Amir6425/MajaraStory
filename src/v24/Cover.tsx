import React from "react";
import { SplitCover } from "../brand/SplitCover";
import { Che } from "../characters/CheCast";
import { ArgFlag, CubaFlag, Guerrillero, Stetho } from "./props";

// Instagram cover for the Che Guevara video: left, the young Argentine doctor with his stethoscope in a bright clinic;
// right, the guerrilla in the beret with his rifle at a Cuban dusk, the target rings behind him. Title: «چه‌گوارا» /
// «قهرمان یا قاتل؟» (the question the video ends on).
const Doctor: React.FC<{ height: number }> = ({ height }) => (
  <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
    <Che variant="student" mood="smile" look={0.3} height={800} />
    <Stetho />
  </svg>
);
const Palm: React.FC<{ x: number; y: number; s: number; c: string }> = ({ x, y, s, c }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={c}>
    <path d="M -12 0 Q -18 -200 -6 -420 L 6 -420 Q 18 -200 12 0 Z" />
    {[-160, -115, -70, -25, 25, 70, 115, 160].map((a, i) => <path key={i} d="M 0 0 C 50 -30 120 -10 170 50 C 110 20 50 14 0 0 Z" transform={`translate(0 -420) rotate(${a})`} />)}
  </g>
);

export const V24Cover: React.FC = () => (
  <SplitCover
    left={["#4a7aa0", "#a8c8dc", "#e4eef2"]} right={["#2a0c14", "#8a2a1a", "#e0743a"]}
    target="right"
    title={[<span style={{ color: "#ffcc33", fontSize: 160 }}>چه‌گوارا</span>, <span style={{ color: "#fff" }}>قهرمان یا قاتل؟</span>]}
    sizes={[160, 92]} label="کوبا، ۱۹۵۹"
    back={<g>
      <defs><clipPath id="cv24L"><path d="M 0 0 L 640 0 L 505 1300 L 0 1300 Z" /></clipPath><clipPath id="cv24R"><path d="M 640 0 L 1080 0 L 1080 1300 L 505 1300 Z" /></clipPath></defs>
      <g clipPath="url(#cv24L)">
        {/* the clinic: the red cross and a fever chart */}
        <g transform="translate(110 760)"><rect x={-70} y={-70} width={140} height={140} rx={12} fill="#fff" stroke="#1d1512" strokeWidth={5} /><rect x={-17} y={-48} width={34} height={96} fill="#d8202a" /><rect x={-48} y={-17} width={96} height={34} fill="#d8202a" /></g>
        <g transform="translate(470 700) rotate(4)"><ArgFlag x={0} y={0} w={150} /></g>
        <rect x={0} y={1180} width={640} height={120} fill="#c8d8e0" />
      </g>
      <g clipPath="url(#cv24R)">
        <circle cx={900} cy={1120} r={120} fill="#ffcf6a" opacity={0.9} />
        <Palm x={1010} y={1300} s={1.3} c="#2a0e10" />
        <Palm x={640} y={1300} s={0.9} c="#3a1412" />
        <g transform="translate(700 680) rotate(-4)"><CubaFlag x={0} y={0} w={260} /></g>
        {/* the famous portrait, small, on a wall poster */}
        <g transform="translate(975 760) rotate(6) scale(0.36)"><rect x={-215} y={-255} width={430} height={510} fill="#f4f1ea" /><Guerrillero x={0} y={0} /></g>
      </g>
      <rect x={0} y={1300} width={1080} height={620} fill="#24180f" />
      <path d="M 0 1300 H 1080" stroke="#140c08" strokeWidth={8} />
    </g>}
    charLeft={<div style={{ position: "absolute", left: 10, top: 860 }}><Doctor height={1080} /></div>}
    charRight={<div style={{ position: "absolute", left: 500, top: 860 }}><Che variant="guerrilla" rifle mood="stern" look={-0.3} height={1080} /></div>}
  />
);
