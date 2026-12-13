import React from "react";
import { Zarqawi } from "../characters/ZarqawiCast";
import { SplitCover } from "../brand/SplitCover";

// Instagram cover for V10, in the house layout (as the Saddam cover): left, the neighbourhood thug of Zarqa at night;
// right, the al-Qaeda in Iraq leader with his rifle before a burning skyline, in the target rings.
export const V10Cover: React.FC = () => (
  <SplitCover
    left={["#070b1c", "#1d2650", "#3a3e62"]} right={["#140a0c", "#4a1810", "#7a2a14"]} target="right"
    title={["خلافکارِ محله", "رئیس القاعده‌ی عراق شد!"]} sizes={[110, 92]} label="ابومصعب الزرقاوی"
    back={<g>
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-20 + i * 110} y={1180 - ((i * 73) % 160)} width={100} height={400} fill="#14182e" opacity={0.85} />)}
      {Array.from({ length: 14 }, (_, i) => <rect key={`w${i}`} x={10 + (i % 6) * 110} y={1230 - ((i * 37) % 140)} width={22} height={26} fill="#ffd27a" opacity={0.6} />)}
      <path d="M 560 1500 L 640 1080 L 700 1160 L 760 1040 L 840 1180 L 920 1060 L 1000 1170 L 1080 1100 V 1500 Z" fill="#ff6a1a" opacity={0.35} />
      <path d="M 560 1500 V 1260 H 640 V 1200 H 720 V 1280 H 820 V 1180 H 900 V 1250 H 1080 V 1500 Z" fill="#1a0c0c" opacity={0.9} />
    </g>}
    charLeft={<div style={{ position: "absolute", left: -80, top: 700 }}><Zarqawi variant="thug" mood="stern" look={0.5} height={1380} /></div>}
    charRight={<div style={{ position: "absolute", left: 460, top: 720 }}><Zarqawi variant="leader" mood="stern" gun look={-0.5} height={1340} /></div>}
  />
);
