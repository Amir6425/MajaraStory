import React from "react";
import { Maduro, VenFlag } from "../characters/MaduroCast";
import { SplitCover } from "../brand/SplitCover";
import { StealthHawk } from "../v06/props";
import { Miraflores, NYSkyline, Liberty } from "./props";

// Instagram cover for V12, in the house layout: left, President Maduro with the sash in front of a sunny Miraflores;
// right, the same man in the cuffed arrest photo, at night in New York, the helicopter flying off nose first.
export const V12Cover: React.FC = () => (
  <SplitCover
    left={["#5a9ad0", "#b8d4e0", "#e0d0a0"]} right={["#04060e", "#14182e", "#2a2438"]} target="right"
    title={[<><span style={{ color: "#ffcc33", fontSize: 104 }}>چجوری</span> رئیس‌جمهورِ ونزوئلا</>, "رو از خونه‌ش دزدیدن؟"]} sizes={[76, 96]} label="نیکلاس مادورو"
    back={<g>
      <path d="M 0 1100 L 140 980 L 260 1060 L 400 950 L 560 1080 L 640 1000 V 1300 H 0 Z" fill="#7a9a7a" opacity={0.6} />
      <g transform="translate(-60 0)"><Miraflores x={260} y={1300} s={0.62} /></g>
      <g transform="translate(70 760)"><VenFlag w={170} t={0.3} /></g>
      <path d="M 640 0 L 1080 0 L 1080 1300 L 505 1300 Z" fill="#070a16" opacity={0.35} />
      {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={680 + ((i * 131) % 400)} cy={120 + ((i * 197) % 700)} r={2 + (i % 3)} fill="#fff" opacity={0.7} />)}
      <circle cx={985} cy={250} r={46} fill="#f2ead2" />
      <defs><clipPath id="cvR"><path d="M 640 0 L 1080 0 L 1080 1920 L 440 1920 Z" /></clipPath></defs>
      <g clipPath="url(#cvR)"><NYSkyline y={1300} c="#2a2a44" lit={0.9} /></g>
      <Liberty x={980} y={1300} s={0.62} c="#3a6a62" />
      <StealthHawk x={820} y={700} s={0.55} t={0.4} rot={-8} />
      <path d="M 820 730 L 720 1300 L 920 1300 Z" fill="#e8f4ff" opacity={0.12} />
      <rect x={0} y={1300} width={1080} height={620} fill="#3a3a40" />
      <path d="M 0 1300 H 1080" stroke="#22222a" strokeWidth={8} />
    </g>}
    charLeft={<div style={{ position: "absolute", left: -10, top: 860 }}><Maduro variant="power" mood="smile" look={0.4} height={1100} /></div>}
    charRight={<div style={{ position: "absolute", left: 500, top: 860 }}><Maduro variant="captured" mood="stern" height={1100} /></div>}
  />
);
