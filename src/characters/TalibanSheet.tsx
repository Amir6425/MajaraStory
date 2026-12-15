import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_NUM } from "../fonts";
import { BinLaden } from "./BinLadenCast";
import { Babar, Girl, Najibullah, Omar, Shuravi, TalibStudent, Warlord } from "./TalibanCast";

// Preview of the V15 (who made the Taliban) cast.
export const TALIBAN_SHEET = { w: 2160, h: 1740 };
const Cell: React.FC<{ x: number; y: number; label: string; children: React.ReactNode }> = ({ x, y, label, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 360, textAlign: "center" }}>
    <div style={{ display: "flex", justifyContent: "center" }}>{children}</div>
    <div style={{ fontFamily: FONT_NUM, fontSize: 30, color: "#2a1f18", direction: "rtl", marginTop: -10 }}>{label}</div>
  </div>
);
export const TalibanSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg,#e9e1cf,#d3c6aa)" }}>
    <Cell x={0} y={20} label="ملا عمر — ۱۹۹۴"><Omar height={720} /></Cell>
    <Cell x={360} y={20} label="ملا عمر — با خرقه"><Omar variant="amir" height={720} /></Cell>
    <Cell x={720} y={20} label="فرمانده‌ی مجاهدین"><Warlord height={720} /></Cell>
    <Cell x={1080} y={20} label="فرمانده‌ی مجاهدین"><Warlord seed={1} mood="stern" height={720} /></Cell>
    <Cell x={1440} y={20} label="طلبه — با کتاب"><TalibStudent height={720} /></Cell>
    <Cell x={1800} y={20} label="طلبه — با تفنگ"><TalibStudent seed={1} hold="rifle" mood="stern" height={720} /></Cell>
    <Cell x={0} y={900} label="نجیب‌الله"><Najibullah height={720} /></Cell>
    <Cell x={360} y={900} label="نصیرالله بابر"><Babar height={720} /></Cell>
    <Cell x={720} y={900} label="سربازِ شوروی — ۱۹۸۹"><Shuravi height={720} /></Cell>
    <Cell x={1080} y={900} label="دو دخترِ روستا"><div style={{ display: "flex", marginTop: 160 }}><Girl height={560} /><div style={{ marginLeft: -110 }}><Girl seed={1} height={520} /></div></div></Cell>
    <Cell x={1440} y={900} label="اسامه بن لادن"><BinLaden height={720} /></Cell>
    <Cell x={1800} y={900} label="طلبه"><TalibStudent seed={2} hold="none" height={720} /></Cell>
  </AbsoluteFill>
);
