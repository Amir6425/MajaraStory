import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_NUM } from "../fonts";
import { AminHafiz, Eli, Nadia, SyrOfficer, SyrSoldier } from "./CohenCast";

export const COHEN_SHEET = { w: 2410, h: 1780 };
export const CohenSheet: React.FC = () => {
  const rows: [React.ReactNode, string][][] = [
    [
      [<Eli variant="suit" height={760} />, "الی کوهن — کت‌وشلوار"],
      [<Eli variant="golan" height={760} />, "الی — جولان"],
      [<Eli variant="damascus" height={760} />, "الی — دمشق"],
      [<Eli variant="radio" height={760} />, "الی — فرستنده"],
      [<Eli variant="prison" height={760} />, "الی — زندان"],
      [<Nadia height={760} />, "نادیا کوهن"],
    ],
    [
      [<AminHafiz variant="uniform" height={760} />, "امین الحافظ — یونیفرم"],
      [<AminHafiz variant="suit" height={760} />, "امین الحافظ — کت‌وشلوار"],
      [<SyrOfficer shades height={760} />, "سرهنگ سویدانی"],
      [<SyrOfficer seed={0} height={760} />, "افسرِ سوری ۱"],
      [<SyrOfficer seed={1} height={760} />, "افسرِ سوری ۲"],
      [<SyrSoldier height={760} />, "سربازِ سوری"],
    ],
  ];
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg,#efe6d4,#d9cdb5)", fontFamily: FONT_NUM }}>
      {rows.map((row, r) => row.map(([el, label], i) => (
        <div key={`${r}-${i}`} style={{ position: "absolute", left: 20 + i * 395, top: 20 + r * 870, width: 380, textAlign: "center" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>{el}</div>
          <div style={{ fontSize: 34, color: "#2a1f18", marginTop: -6, direction: "rtl" }}>{label}</div>
        </div>
      )))}
    </AbsoluteFill>
  );
};
