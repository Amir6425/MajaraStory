import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_NUM } from "../fonts";
import { BinLaden, Courier, Fighter, Obama } from "./BinLadenCast";
import { Delta } from "./Delta";

// Preview of the V06 cast: bin Laden in three periods, Obama, the courier, fighters and the SEALs.
const Cell: React.FC<{ x: number; y: number; label: string; children: React.ReactNode }> = ({ x, y, label, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 360, textAlign: "center" }}>
    <div style={{ display: "flex", justifyContent: "center" }}>{children}</div>
    <div style={{ fontFamily: FONT_NUM, fontSize: 34, color: "#2a1f18", direction: "rtl", marginTop: -10 }}>{label}</div>
  </div>
);
export const BinLadenSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg,#e9e1cf,#d3c6aa)" }}>
    <Cell x={0} y={40} label="بن لادن جوان (افغانستان، دهه‌ی ۸۰)"><BinLaden variant="young" rifle height={700} /></Cell>
    <Cell x={360} y={40} label="بن لادن (ویدیوهای ۱۹۹۸ تا ۲۰۰۱)"><BinLaden variant="leader" rifle height={700} /></Cell>
    <Cell x={720} y={40} label="بن لادن (ابیت‌آباد، ۲۰۱۱)"><BinLaden variant="home" height={700} /></Cell>
    <Cell x={1080} y={40} label="اوباما (اتاق وضعیت)"><Obama variant="situation" mood="tense" height={700} /></Cell>
    <Cell x={1440} y={40} label="اوباما (سخنرانی)"><Obama variant="speech" talk={0.5} height={700} /></Cell>
    <Cell x={0} y={860} label="پیک (ابواحمد کویتی)"><Courier height={700} /></Cell>
    <Cell x={360} y={860} label="جنگجوی القاعده"><Fighter seed={0} height={700} /></Cell>
    <Cell x={720} y={860} label="طرفدار (صورت پوشیده)"><Fighter seed={1} mask height={700} /></Cell>
    <Cell x={1080} y={860} label="طرفدار (مشت بالا)"><Fighter seed={2} fist={1} rifle={false} height={700} /></Cell>
    <Cell x={1440} y={860} label="نیروی ویژه‌ی آمریکا (SEAL)"><Delta id="s1" nvgDown height={700} /></Cell>
  </AbsoluteFill>
);
