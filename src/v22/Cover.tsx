import React from "react";
import { SplitCover } from "../brand/SplitCover";
import { PutinV } from "../characters/PutinCast";
import { KgbShield, KremlinWall, Spasskaya, StBasil } from "./props";

// Instagram cover for V22: left, the young KGB officer in the cold blue night of 1980s East Germany under the KGB shield;
// right, Putin today in front of the Kremlin at dusk under the Russian flag.
export const V22SplitCover: React.FC = () => (
  <SplitCover
    left={["#0c1428", "#1e2c4a", "#3a4a66"]} right={["#e0844e", "#f2bc80", "#ecd4a4"]}
    title={[<span style={{ color: "#ffcc33", fontSize: 150 }}>پوتین</span>, <span style={{ color: "#fff" }}>از کاگ‌ب تا کرملین</span>]} sizes={[150, 92]} label="از ۱۹۵۲ تا امروز"
    back={<g>
      <defs><clipPath id="cv22L"><path d="M 0 0 L 640 0 L 505 1300 L 0 1300 Z" /></clipPath><clipPath id="cv22R"><path d="M 640 0 L 1080 0 L 1080 1300 L 505 1300 Z" /></clipPath></defs>
      <g clipPath="url(#cv22L)">
        {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(i * 137) % 620} cy={360 + ((i * 251) % 900)} r={3} fill="#fff" opacity={0.7} />)}
        <KgbShield x={140} y={830} s={0.8} />
      </g>
      <g clipPath="url(#cv22R)">
        <KremlinWall y={1300} x0={480} x1={1180} />
        <StBasil x={1000} y={1300} s={0.62} />
        <Spasskaya x={700} y={1300} s={0.72} h={7} m={50} />
        
      </g>
      <rect x={0} y={1300} width={1080} height={620} fill="#3a2a22" />
      <path d="M 0 1300 H 1080" stroke="#22160f" strokeWidth={8} />
    </g>}
    charLeft={<div style={{ position: "absolute", left: -10, top: 900 }}><PutinV variant="kgb" mood="stern" look={0.4} height={1060} /></div>}
    charRight={<div style={{ position: "absolute", left: 490, top: 860 }}><PutinV variant="today" mood="smile" look={-0.3} height={1100} /></div>}
  />
);
