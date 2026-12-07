import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { Baghdadi, BaghdadiVariant, IsFlag } from "./Baghdadi";

const items: [BaghdadiVariant, string][] = [["prison", "زندان کمپ بوکا ۲۰۰۴"], ["caliph", "اعلام خلافت، موصل ۲۰۱۴"], ["hideout", "مخفیگاه ۲۰۱۹"]];
export const BaghdadiSheet: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const blink = (f % 90) < 4 ? 1 : 0;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg,#efe6d4,#d9cdb5)", fontFamily: FONT_NUM }}>
      {items.map(([v, label], i) => (
        <div key={v} style={{ position: "absolute", left: 40 + i * 400, top: 40, width: 380, textAlign: "center" }}>
          <Baghdadi variant={v} height={860} blink={blink} talk={i === 1 && t > 1 ? (Math.sin(t * 18) + 1) / 2 : 0} wave={i === 1 ? Math.min(1, t / 1.2) * 0.9 : 0} mood={i === 0 ? "sad" : "stern"} />
          <div style={{ fontSize: 40, color: "#2a1f18", marginTop: -20, direction: "rtl" }}>{label}</div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 1270, top: 220 }}>
        <IsFlag w={600} t={t} />
      </div>
      <div style={{ position: "absolute", left: 1290, top: 900, width: 600, textAlign: "center", fontSize: 40, color: "#2a1f18", direction: "rtl" }}>پرچم داعش</div>
    </AbsoluteFill>
  );
};
