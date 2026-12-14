import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_NUM } from "../fonts";
import { Delta } from "./Delta";
import { Chavez, Cilia, Guard, Machado, Maduro, VenCivilian, VenFlag } from "./MaduroCast";

// Preview of the V12 (Maduro) cast.
export const MADURO_SHEET = { w: 2160, h: 1740 };
const Cell: React.FC<{ x: number; y: number; label: string; children: React.ReactNode }> = ({ x, y, label, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 360, textAlign: "center" }}>
    <div style={{ display: "flex", justifyContent: "center" }}>{children}</div>
    <div style={{ fontFamily: FONT_NUM, fontSize: 30, color: "#2a1f18", direction: "rtl", marginTop: -10 }}>{label}</div>
  </div>
);
export const MaduroSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg,#e9e1cf,#d3c6aa)" }}>
    <Cell x={0} y={20} label="مادورو — راننده‌ی اتوبوس"><Maduro variant="driver" mood="smile" height={720} /></Cell>
    <Cell x={360} y={20} label="مادورو — رئیس‌جمهور"><Maduro variant="power" height={720} /></Cell>
    <Cell x={720} y={20} label="مادورو — کاپشن سه‌رنگ"><Maduro variant="track" mood="smile" wave={0.8} height={720} /></Cell>
    <Cell x={1080} y={20} label="مادورو — دستگیری"><Maduro variant="captured" height={720} /></Cell>
    <Cell x={1440} y={20} label="سیلیا فلورس"><Cilia height={720} /></Cell>
    <Cell x={1800} y={20} label="سیلیا — دستگیری"><Cilia variant="captured" mood="stern" height={720} /></Cell>
    <Cell x={0} y={900} label="چاوز — کلاه‌بِره"><Chavez height={720} /></Cell>
    <Cell x={360} y={900} label="چاوز — پیراهن قرمز"><Chavez variant="red" wave={0.8} height={720} /></Cell>
    <Cell x={720} y={900} label="ماریا کورینا ماچادو"><Machado height={720} /></Cell>
    <Cell x={1080} y={900} label="گارد ملی ونزوئلا"><Guard height={720} /></Cell>
    <Cell x={1440} y={900} label="کماندوی آمریکایی"><Delta nvgDown height={720} /></Cell>
    <div style={{ position: "absolute", left: 1800, top: 900, width: 360, height: 760, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 25, top: 10 }}><VenCivilian kind="man" flag height={380} /></div>
      <div style={{ position: "absolute", left: 170, top: 0 }}><VenCivilian kind="woman" seed={1} mood="scared" height={380} /></div>
      <div style={{ position: "absolute", left: 0, top: 360 }}><VenCivilian kind="old" seed={2} height={380} /></div>
      <div style={{ position: "absolute", left: 190, top: 420 }}><svg width={160} height={120} viewBox="-10 -20 200 160"><VenFlag w={170} pole={false} /></svg></div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, textAlign: "center", fontFamily: FONT_NUM, fontSize: 28, color: "#2a1f18", direction: "rtl" }}>مردمِ ونزوئلا</div>
    </div>
  </AbsoluteFill>
);
