import React from "react";
import { AbsoluteFill } from "remotion";
import { Hassan, Nizam, Sanjar, Fidai, Hulagu, Guard, Mongol } from "./HashashinCast";

const cells: [string, React.ReactElement][] = [
  ["حسن صباح", <Hassan />], ["حسن (کتاب)", <Hassan book mood="neutral" />], ["خواجه نظام‌الملک", <Nizam scroll />], ["سلطان سنجر", <Sanjar />], ["سنجر (خواب)", <Sanjar bed mood="scared" />],
  ["فدایی", <Fidai />], ["فدایی (درویش)", <Fidai disguise />], ["هولاکوخان", <Hulagu />], ["نگهبان سلجوقی", <Guard />], ["سرباز مغول", <Mongol />],
];
export const HASHASHIN_SHEET = { w: 1900, h: 1520 };
export const HashashinSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "#e8e0d0" }}>
    {cells.map(([n, el], i) => (
      <div key={n} style={{ position: "absolute", left: (i % 5) * 380 + 30, top: Math.floor(i / 5) * 760 + 20 }}>
        {React.cloneElement(el, { height: 660 } as never)}
        <div style={{ font: "bold 34px Vazirmatn, Arial", textAlign: "center", width: 330, direction: "rtl" }}>{n}</div>
      </div>
    ))}
  </AbsoluteFill>
);
