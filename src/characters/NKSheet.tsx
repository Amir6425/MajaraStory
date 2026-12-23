import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_NUM } from "../fonts";
import { Citizen, Inspector, Jang, JongNam, KimIlSung, KimJongIl, KimJongUn, KSoldier, Pioneer } from "./NKCast";

// Preview of the V28 cast (life in North Korea).
export const NK_SHEET = { w: 2520, h: 1700 };
const Cell: React.FC<{ x: number; y: number; label: string; children: React.ReactNode }> = ({ x, y, label, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 360, textAlign: "center" }}>
    <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", height: 720 }}>{children}</div>
    <div style={{ fontFamily: FONT_NUM, fontSize: 30, color: "#2a1f18", direction: "rtl", marginTop: -6 }}>{label}</div>
  </div>
);
export const NKSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg,#e9e1cf,#d3c6aa)" }}>
    <Cell x={0} y={20} label="کیم ایل سونگ (پیر)"><KimIlSung height={720} /></Cell>
    <Cell x={360} y={20} label="کیم ایل سونگ (جوان)"><KimIlSung old={false} mood="neutral" height={720} /></Cell>
    <Cell x={720} y={20} label="مجسمه‌ی برنزی"><KimIlSung statue wave={0.55} height={720} /></Cell>
    <Cell x={1080} y={20} label="کیم جونگ ایل"><KimJongIl height={720} /></Cell>
    <Cell x={1440} y={20} label="کیم جونگ اون"><KimJongUn mood="smile" height={720} /></Cell>
    <Cell x={1800} y={20} label="جانگ سونگ تک"><Jang height={720} /></Cell>
    <Cell x={2160} y={20} label="کیم جونگ نام"><JongNam height={720} /></Cell>
    <Cell x={0} y={850} label="شهروند"><Citizen seed={0} height={720} /></Cell>
    <Cell x={360} y={850} label="زن با چیما جوگوری"><Citizen seed={1} woman height={720} /></Cell>
    <Cell x={720} y={850} label="کارگر"><Citizen seed={2} worker height={720} /></Cell>
    <Cell x={1080} y={850} label="کشاورز"><Citizen seed={3} farmer height={720} /></Cell>
    <Cell x={1440} y={850} label="سرباز"><KSoldier rifle height={720} /></Cell>
    <Cell x={1800} y={850} label="سرباز زن"><KSoldier female salute={1} height={720} /></Cell>
    <Cell x={2160} y={850} label="بازرس / بچه"><div style={{ display: "flex", alignItems: "flex-end" }}><Inspector torch height={720} /><Pioneer girl height={420} /></div></Cell>
  </AbsoluteFill>
);
