import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_NUM } from "../fonts";
import { Batista, BolSoldier, Camilo, Che, Felix, Fidel, Granado } from "./CheCast";

export const CHE_SHEET = { w: 2410, h: 1780 };
export const CheSheet: React.FC = () => {
  const rows: [React.ReactNode, string][][] = [
    [
      [<Che variant="student" height={760} />, "چه — دانشجوی پزشکی"],
      [<Che variant="rider" height={760} />, "چه — سفر با موتور"],
      [<Che variant="guerrilla" height={760} />, "چه — چریک"],
      [<Che variant="minister" height={760} />, "چه — وزیر و سیگار"],
      [<Che variant="bolivia" height={760} />, "چه — گریمِ بولیوی"],
      [<Che variant="captured" height={760} />, "چه — اسیر"],
    ],
    [
      [<Fidel height={760} />, "فیدل کاسترو"],
      [<Granado height={760} />, "آلبرتو گرانادو"],
      [<Batista height={760} />, "باتیستا"],
      [<Camilo height={760} />, "کامیلو سینفوئگوس"],
      [<BolSoldier seed={1} height={760} />, "سربازِ بولیویایی"],
      [<Felix height={760} />, "فلیکس رودریگز (سیا)"],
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
