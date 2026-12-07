import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { Delta } from "./Delta";
import { Conan } from "./Conan";
import { Trump } from "./Trump";

// Preview: Delta Force operators, Conan the K9, President Trump (Oct 2019).
export const RaidSheet: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const blink = (f % 90) < 4 ? 1 : 0;
  const label = { fontSize: 36, color: "#2a1f18", direction: "rtl" as const, textAlign: "center" as const };
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg,#e9e1cf,#d3c6aa)", fontFamily: FONT_NUM }}>
      {[{ skin: "light", beard: true, nvgDown: false }, { skin: "tan", beard: true, nvgDown: true }, { skin: "dark", beard: false, nvgDown: false }].map((p, i) => (
        <div key={i} style={{ position: "absolute", left: 10 + i * 270, top: 120 }}>
          <Delta id={`d${i}`} height={720} blink={blink} {...(p as object)} />
        </div>
      ))}
      <div style={{ ...label, position: "absolute", left: 40, top: 860, width: 760 }}>کماندوهای دلتا فورس</div>
      <div style={{ position: "absolute", left: 790, top: 430 }}>
        <Conan width={540} running run={(t * 1.6) % 1} wag={Math.sin(t * 10)} bark={t > 1.5 ? (Math.sin(t * 9) + 1) / 2 : 0} blink={blink} />
      </div>
      <div style={{ ...label, position: "absolute", left: 790, top: 860, width: 600 }}>کانن، سگ نظامی</div>
      <div style={{ position: "absolute", left: 1440, top: 120 }}>
        <Trump height={720} blink={blink} talk={t > 1 ? (Math.sin(t * 16) + 1) / 2 : 0} look={-0.2} />
      </div>
      <div style={{ ...label, position: "absolute", left: 1440, top: 860, width: 400 }}>ترامپ</div>
    </AbsoluteFill>
  );
};
