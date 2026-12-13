import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_NUM } from "../fonts";
import { AfghanCivilian, AnaSoldier, Baradar, Ghani, Khalilzad, Kohistani, Talib, UsSoldier } from "./BagramCast";

// Preview of the V11 (Bagram / fall of Kabul) cast.
export const BAGRAM_SHEET = { w: 2160, h: 1740 };
const Cell: React.FC<{ x: number; y: number; label: string; children: React.ReactNode }> = ({ x, y, label, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 360, textAlign: "center" }}>
    <div style={{ display: "flex", justifyContent: "center" }}>{children}</div>
    <div style={{ fontFamily: FONT_NUM, fontSize: 30, color: "#2a1f18", direction: "rtl", marginTop: -10 }}>{label}</div>
  </div>
);
export const BagramSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg,#e9e1cf,#d3c6aa)" }}>
    <Cell x={0} y={20} label="اشرف غنی"><Ghani height={720} /></Cell>
    <Cell x={360} y={20} label="اشرف غنی — با لُنگی"><Ghani turban mood="stern" height={720} /></Cell>
    <Cell x={720} y={20} label="ملا برادر — دوحه"><Baradar height={720} /></Cell>
    <Cell x={1080} y={20} label="زلمای خلیلزاد"><Khalilzad height={720} /></Cell>
    <Cell x={1440} y={20} label="فرمانده‌ی افغانِ بگرام"><Kohistani mood="stern" height={720} /></Cell>
    <Cell x={1800} y={20} label="سرباز ارتش افغان"><AnaSoldier height={720} /></Cell>
    <Cell x={0} y={900} label="طالب"><Talib seed={0} height={720} /></Cell>
    <Cell x={360} y={900} label="طالب — با پرچم"><Talib seed={1} flag height={720} /></Cell>
    <Cell x={720} y={900} label="طالب"><Talib seed={2} height={720} /></Cell>
    <Cell x={1080} y={900} label="سرباز آمریکایی"><UsSoldier seed={0} height={720} /></Cell>
    <Cell x={1440} y={900} label="ژنرال داناهو — آخرین نفر"><UsSoldier kind="general" height={720} /></Cell>
    <div style={{ position: "absolute", left: 1800, top: 900, width: 360, height: 760, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: -10, top: 0 }}><AfghanCivilian kind="man" height={380} /></div>
      <div style={{ position: "absolute", left: 170, top: 0 }}><AfghanCivilian kind="woman" seed={1} height={380} /></div>
      <div style={{ position: "absolute", left: 0, top: 360 }}><AfghanCivilian kind="young" seed={2} mood="scared" height={380} /></div>
      <div style={{ position: "absolute", left: 180, top: 440 }}><AfghanCivilian kind="boy" seed={3} height={380} /></div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, textAlign: "center", fontFamily: FONT_NUM, fontSize: 28, color: "#2a1f18", direction: "rtl" }}>مردمِ کابل</div>
    </div>
  </AbsoluteFill>
);
