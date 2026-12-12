import React from "react";
import { Julani } from "../characters/JulaniCast";
import { SplitCover } from "../brand/SplitCover";

// Instagram cover for V08, in the house layout (as the Saddam cover): left, the wanted jihadi (camo, rifle) in the
// target rings against smoke and fire; right, the president in a suit with the new Syrian flag.
const SyFlag: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => {
  const h = w * 0.62;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h / 3} fill="#1f8a3a" /><rect y={h / 3} width={w} height={h / 3} fill="#fff" /><rect y={(2 * h) / 3} width={w} height={h / 3} fill="#111" />
      {[0.3, 0.5, 0.7].map((f) => (
        <path key={f} transform={`translate(${w * f} ${h / 2})`} fill="#c4161c"
          d={Array.from({ length: 5 }, (_, i) => { const a = -Math.PI / 2 + (i * 4 * Math.PI) / 5; return `${i ? "L" : "M"} ${Math.cos(a) * h * 0.11} ${Math.sin(a) * h * 0.11}`; }).join(" ") + " Z"} />
      ))}
      <rect width={w} height={h} fill="none" stroke="#000" strokeWidth={6} />
    </g>
  );
};
export const V08Cover: React.FC = () => (
  <SplitCover
    left={["#2a1410", "#6a3418", "#c9792f"]} right={["#0b1430", "#1d3a78", "#3a63b0"]} target="left"
    title={["۱۰ میلیون دلار جایزه", "حالا رئیس‌جمهوره!"]} sizes={[100, 132]} label="احمد شرع (ابومحمد جولانی)"
    back={<g>
      {Array.from({ length: 7 }, (_, i) => <circle key={i} cx={60 + i * 80} cy={620 + ((i * 97) % 240)} r={110 + (i % 3) * 30} fill="#2a2420" opacity={0.4} />)}
      <path d="M 1010 680 V 1500" stroke="#ccc" strokeWidth={10} />
      <SyFlag x={770} y={680} w={240} />
    </g>}
    charLeft={<div style={{ position: "absolute", left: -90, top: 690 }}><Julani variant="nusra" mood="stern" look={0.6} rifle height={1400} /></div>}
    charRight={<div style={{ position: "absolute", left: 470, top: 730 }}><Julani variant="suit" mood="smile" look={-0.6} height={1300} /></div>}
  />
);
