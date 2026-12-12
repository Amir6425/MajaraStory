import React from "react";
import { Baghdadi, IsFlag } from "../characters/Baghdadi";
import { SplitCover } from "../brand/SplitCover";

// Instagram cover for V09, in the house layout (as the Saddam cover): left, the #10 in the Argentina kit under
// stadium lights; right, the caliph before the black flag, in the target rings.
const BARCA: [string, string, string, string] = ["#fbfaf5", "#75aadb", "#1d1d24", "#1d2b5a"];
export const V09Cover: React.FC = () => (
  <SplitCover
    left={["#07122c", "#173a6e", "#2f7d3c"]} right={["#0b0809", "#2a1012", "#4a1414"]} target="right"
    title={["مارادونای تیم مسجد", "خلیفه‌ی داعش شد!"]} sizes={[100, 132]} label="ابوبکر البغدادی"
    back={<g>
      {Array.from({ length: 50 }, (_, i) => <circle key={i} cx={(i * 53) % 620} cy={880 + ((i * 37) % 140)} r={10} fill={["#75aadb", "#fbfaf5", "#f5c518"][i % 3]} opacity={0.55} />)}
      <g transform="translate(700 640)" opacity={0.8}><IsFlag w={360} t={0} pole={false} /></g>
    </g>}
    charLeft={<div style={{ position: "absolute", left: -90, top: 690 }}><Baghdadi variant="football" kit={BARCA} look={0.6} height={1400} /></div>}
    charRight={<div style={{ position: "absolute", left: 470, top: 730 }}><Baghdadi variant="caliph" mood="stern" look={-0.6} height={1300} /></div>}
  />
);
