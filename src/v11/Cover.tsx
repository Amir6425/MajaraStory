import React from "react";
import { UsSoldier, Talib, TalibanFlag } from "../characters/BagramCast";
import { SplitCover } from "../brand/SplitCover";
import { USFlag } from "../v03/props";
import { C17, ControlTower, Hangar } from "./props";

// Instagram cover for V11, in the house layout: left, the US soldier at a bright Bagram with the flag up;
// right, a Talib with the white flag at the dark, empty base while the last C-17 climbs away (nose first).
export const V11Cover: React.FC = () => (
  <SplitCover
    left={["#5a8ac0", "#a8c4d8", "#d8c49a"]} right={["#060914", "#141c34", "#2a2c40"]} target="right"
    title={[<><span style={{ color: "#ffcc33", fontSize: 116 }}>چجوری</span> آمریکا یه‌شبه</>, "از افغانستان فرار کرد؟"]} sizes={[90, 96]} label="پایگاه هوایی بگرام"
    back={<g>
      <path d="M 0 1180 L 120 1060 L 240 1140 L 360 1020 L 480 1120 L 600 1040 L 720 1130 L 860 1010 L 1000 1110 L 1080 1060 V 1300 H 0 Z" fill="#6a7088" opacity={0.55} />
      <Hangar x={-260} y={1230} w={380} s={1} />
      <ControlTower x={150} y={1240} s={1.1} />
      <g transform="translate(20 0)"><USFlag x={330} y={720} w={170} /></g>
      <path d="M 640 0 L 1080 0 L 1080 1300 L 505 1300 Z" fill="#070a16" opacity={0.35} />
      {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={680 + ((i * 131) % 400)} cy={120 + ((i * 197) % 700)} r={2 + (i % 3)} fill="#fff" opacity={0.7} />)}
      <circle cx={980} cy={260} r={48} fill="#f2ead2" />
      <g transform="translate(690 715)"><C17 x={0} y={0} s={0.36} rot={-14} gear={false} night lights={1} /></g>
      <path d="M 985 790 V 1500" stroke="#6a5a44" strokeWidth={12} strokeLinecap="round" /><g transform="translate(790 800)"><TalibanFlag w={184} pole={false} /></g>
      <rect x={0} y={1300} width={1080} height={620} fill="#3a3a40" />
      <path d="M 0 1300 H 1080" stroke="#22222a" strokeWidth={8} />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={20 + i * 140} y={1420} width={80} height={14} fill="#e8e0c0" opacity={0.6} />)}
    </g>}
    charLeft={<div style={{ position: "absolute", left: -10, top: 860 }}><UsSoldier mood="neutral" look={0.4} height={1100} /></div>}
    charRight={<div style={{ position: "absolute", left: 500, top: 860 }}>
      <Talib seed={2} mood="stern" look={-0.4} height={1100} />
    </div>}
  />
);
