import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { Bashar, Basil, Fighter, Hafez, IranFlag, Putin, RussiaFlag, Sharaa, SyriaFlag } from "./SyriaCast";

export const SYRIA_SHEET = { w: 2800, h: 2160 };
export const SyriaSheet: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const blink = (f % 90) < 4 ? 1 : 0;
  const rows: [React.ReactNode, string][][] = [
    [
      [<Bashar variant="doctor" height={760} blink={blink} mood="smile" />, "بشار — چشم‌پزشک لندن"],
      [<Bashar variant="young" height={760} blink={blink} />, "بشار — رئیس‌جمهور ۲۰۰۰"],
      [<Bashar variant="power" height={760} blink={blink} mood="stern" />, "بشار — دوران قدرت"],
      [<Hafez height={760} blink={blink} />, "حافظ اسد"],
      [<Basil height={760} blink={blink} />, "باسل اسد"],
      [<Basil height={760} blink={blink} glasses={false} cap />, "باسل (کلاه، بی‌عینک)"],
      [<div style={{ marginTop: 60 }}><Putin height={700} blink={blink} /></div>, "پوتین"],
    ],
    [
      [<Sharaa height={760} blink={blink} variant="fighter" />, "احمد الشرع — ۲۰۲۴"],
      [<Sharaa height={760} blink={blink} variant="suit" />, "احمد الشرع — کت‌وشلوار"],
      [<Fighter height={760} blink={blink} gear="band" wave={0.85} seed={1} />, "مبارز — سربند"],
      [<Fighter height={760} blink={blink} gear="keffiyeh" tone={0.5} seed={2} />, "مبارز — چفیه"],
      [<Fighter height={760} blink={blink} gear="cap" tone={1} seed={3} />, "مبارز — کلاه"],
      [<Fighter height={760} blink={blink} gear="mask" seed={4} />, "مبارز — نقاب"],
      [<div style={{ marginTop: 60 }}><Putin height={700} blink={blink} mood="smile" talk={0} /></div>, "پوتین — لبخند"],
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
      <div style={{ position: "absolute", left: 400, top: 1760, display: "flex", gap: 70, alignItems: "flex-start", direction: "rtl" }}>
        {[[<SyriaFlag w={300} t={t} kind="baath" />, "پرچم دوران اسد"], [<SyriaFlag w={300} t={t} kind="revolution" />, "پرچم انقلابی‌ها / سوریه‌ی جدید"], [<RussiaFlag w={300} t={t} />, "روسیه"], [<IranFlag w={300} t={t} />, "ایران"]].map(([el, l], i) => (
          <div key={i} style={{ textAlign: "center" }}>{el}<div style={{ fontSize: 30, color: "#2a1f18" }}>{l}</div></div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
