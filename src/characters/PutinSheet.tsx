import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_NUM } from "../fonts";
import { Chef, Kim, Lenin, Pezeshkian, Pope, PutinV, Queen, Stalin, Yeltsin } from "./PutinCast";
import { Bashar } from "./SyriaCast";

export const PUTIN_SHEET = { w: 2800, h: 1780 };
export const PutinSheet: React.FC = () => {
  const rows: [React.ReactNode, string][][] = [
    [
      [<PutinV variant="kid" height={760} />, "پوتین — بچگی"],
      [<PutinV variant="judo" height={760} mood="stern" />, "پوتین — جودو"],
      [<PutinV variant="kgb" height={760} />, "پوتین — کاگ‌ب"],
      [<PutinV variant="today" height={760} />, "پوتین — امروز"],
      [<PutinV variant="today" height={760} mood="smile" />, "پوتین — لبخند"],
      [<Chef height={760} />, "پدربزرگ — آشپز"],
      [<Lenin height={760} />, "لنین"],
    ],
    [
      [<Stalin height={760} />, "استالین"],
      [<Yeltsin height={760} />, "یلتسین"],
      [<Kim height={760} />, "کیم جونگ اون"],
      [<Bashar variant="power" height={760} />, "بشار"],
      [<Pope height={760} />, "پاپ"],
      [<Queen height={760} />, "ملکه الیزابت"],
      [<Pezeshkian height={760} />, "پزشکیان"],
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
