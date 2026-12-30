import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_NUM } from "../fonts";
import { Alam, Briton, Fakhrarai, Kashani, Officer, Press, Saed, Soldier, Tudeh, YoungShah } from "./ShahCast";

// Preview of the V34 cast (the attempt on the Shah, 15 Bahman 1327).
export const SHAH_SHEET = { w: 2700, h: 2640 };
const ROWS: [string, React.ReactNode][][] = [
  [["شاه، ۲۹ ساله", <YoungShah />], ["شاه با کلاهِ نظامی", <YoungShah cap mood="smile" wave={0.9} />], ["بعد از گلوله‌ها", <YoungShah cap holes={3} hurt={2} mood="scared" />], ["بعد از بیمارستان", <YoungShah bandage mood="stern" />], ["شاهِ قدرتمند", <YoungShah suit mood="stern" />]],
  [["ناصر فخرآرایی", <Fakhrarai />], ["با دوربین", <Fakhrarai act="camera" look={0.6} />], ["اسلحه توی دوربین", <Fakhrarai act="camera" hatch={1} />], ["لحظه‌ی شلیک", <Fakhrarai act="aim" fire={1} look={0.8} />], ["افسرِ گارد", <Officer aim={1} />]],
  [["عکاس‌ها", <Press seed={0} flash={1} />], ["", <Press seed={1} mood="smile" />], ["", <Press seed={2} />], ["", <Press seed={3} mood="scared" />], ["سرباز", <Soldier />]],
  [["آیت‌الله کاشانی", <Kashani />], ["ساعد، نخست‌وزیر", <Saed paper />], ["اسدالله عَلَم", <Alam diary />], ["سفارتِ انگلیس", <Briton />], ["حزبِ توده", <Tudeh />]],
];
export const ShahSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg,#e9e1cf,#d3c6aa)" }}>
    {ROWS.map((r, j) => r.map(([label, el], i) => (
      <div key={`${j}${i}`} style={{ position: "absolute", left: 2700 - (i + 1) * 540, top: 20 + j * 655, width: 540, textAlign: "center" }}>
        <div style={{ display: "flex", justifyContent: "center", height: 580 }}>{React.cloneElement(el as React.ReactElement<{ height: number }>, { height: 580 })}</div>
        <div style={{ fontFamily: FONT_NUM, fontSize: 40, color: "#2a1f18", direction: "rtl", marginTop: 0 }}>{label}</div>
      </div>
    )))}
  </AbsoluteFill>
);
