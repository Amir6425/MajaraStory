import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { Amazon, Idris, Jibril, LibyaFlag, Loyalist, Obama, Rebel } from "./LibyaCast";

export const LibyaSheet: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const blink = (f % 90) < 4 ? 1 : 0;
  const items: [React.ReactNode, string][] = [
    [<Idris height={700} blink={blink} />, "ملک ادریس"],
    [<Jibril height={620} blink={blink} />, "محمود جبریل"],
    [<Obama height={620} blink={blink} />, "اوباما"],
    [<Amazon height={700} blink={blink} />, "محافظ زن قذافی"],
    [<Rebel height={700} blink={blink} wave={0.85} />, "مبارز انقلابی"],
    [<Loyalist height={700} blink={blink} />, "سرباز قذافی"],
  ];
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg,#efe6d4,#d9cdb5)", fontFamily: FONT_NUM }}>
      {items.map(([el, label], i) => (
        <div key={i} style={{ position: "absolute", left: 10 + i * 320, top: 20, width: 300, textAlign: "center" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>{el}</div>
          <div style={{ fontSize: 34, color: "#2a1f18", marginTop: i === 1 || i === 2 ? 20 : -10, direction: "rtl" }}>{label}</div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 470, top: 830 }}><LibyaFlag w={300} t={t} kind="green" /></div>
      <div style={{ position: "absolute", left: 1150, top: 830 }}><LibyaFlag w={300} t={t} kind="kingdom" /></div>
      <div style={{ position: "absolute", left: 800, top: 880, fontSize: 30, color: "#2a1f18", direction: "rtl" }}>پرچم قذافی</div>
      <div style={{ position: "absolute", left: 1480, top: 880, fontSize: 30, color: "#2a1f18", direction: "rtl" }}>پرچم پادشاهی / انقلابی‌ها</div>
    </AbsoluteFill>
  );
};
