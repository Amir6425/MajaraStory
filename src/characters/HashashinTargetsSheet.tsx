import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_NUM } from "../fonts";
import { Hassan, Nizam, Fidai, Hulagu, Mongol } from "./HashashinCast";
import { Amir, Conrad, Edward, FakhrMulk, FidaiX, Mustarshid, Saladin } from "./HashashinTargetsCast";

// V23 cast: who the Hashashin targeted. Row 1 reuses the V14 rigs; the rest are new.
const cells: [string, React.ReactElement][] = [
  ["حسن صباح", <Hassan />], ["نظام‌الملک", <Nizam scroll />], ["فدایی (درویش)", <Fidai disguise />], ["فخرالملک", <FakhrMulk />], ["فدایی (دادخواه)", <FidaiX kind="petitioner" />],
  ["خلیفه‌ی فاطمی", <Amir parasol />], ["خلیفه‌ی عباسی", <Mustarshid />], ["خلیفه (اسیر)", <Mustarshid captive mood="scared" />], ["صلاح‌الدین", <Saladin />], ["فدایی (سرباز)", <FidaiX kind="soldier" dagger />],
  ["کنراد", <Conrad letter />], ["فدایی (راهب)", <FidaiX kind="monk" seed={1} />], ["شاهزاده ادوارد", <Edward wounded />], ["هولاکوخان", <Hulagu />], ["سرباز مغول", <Mongol />],
];
export const HASHASHIN_TARGETS_SHEET = { w: 1900, h: 2280 };
export const HashashinTargetsSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "#e8e0d0" }}>
    {cells.map(([n, el], i) => (
      <div key={n} style={{ position: "absolute", left: (i % 5) * 380 + 30, top: Math.floor(i / 5) * 760 + 20 }}>
        {React.cloneElement(el, { height: 660 } as never)}
        <div style={{ fontFamily: FONT_NUM, fontSize: 34, textAlign: "center", width: 330, direction: "rtl" }}>{n}</div>
      </div>
    ))}
  </AbsoluteFill>
);
