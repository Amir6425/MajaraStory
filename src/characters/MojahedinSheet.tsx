import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_NUM } from "../fonts";
import { Banisadr, Comrade, Fighter, Founder, Maryam, Pilot, Rajavi, Savaki } from "./MojahedinCast";

// Preview of the V17 (Mojahedin) cast.
export const MOJAHEDIN_SHEET = { w: 2160, h: 2600 };
const Cell: React.FC<{ x: number; y: number; label: string; children: React.ReactNode }> = ({ x, y, label, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 360, textAlign: "center" }}>
    <div style={{ display: "flex", justifyContent: "center" }}>{children}</div>
    <div style={{ fontFamily: FONT_NUM, fontSize: 30, color: "#2a1f18", direction: "rtl", marginTop: -10 }}>{label}</div>
  </div>
);
export const MojahedinSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg,#e9e1cf,#d3c6aa)" }}>
    <Cell x={0} y={20} label="مسعود رجوی — ۱۳۵۸"><Rajavi variant="young" height={720} /></Cell>
    <Cell x={360} y={20} label="مسعود رجوی — پاریس"><Rajavi variant="suit" mood="smile" height={720} /></Cell>
    <Cell x={720} y={20} label="مسعود رجوی — عراق"><Rajavi variant="uniform" mood="stern" height={720} /></Cell>
    <Cell x={1080} y={20} label="مریم — ۱۹۸۵"><Maryam variant="young" mood="neutral" height={720} /></Cell>
    <Cell x={1440} y={20} label="مریم رجوی — امروز"><Maryam variant="today" height={720} /></Cell>
    <Cell x={1800} y={20} label="بنی‌صدر"><Banisadr height={720} /></Cell>
    <Cell x={0} y={880} label="بنیان‌گذار ۱"><Founder seed={0} height={720} /></Cell>
    <Cell x={360} y={880} label="بنیان‌گذار ۲"><Founder seed={1} height={720} /></Cell>
    <Cell x={720} y={880} label="بنیان‌گذار ۳"><Founder seed={2} height={720} /></Cell>
    <Cell x={1080} y={880} label="همسرِ اولِ مریم"><Comrade height={720} /></Cell>
    <Cell x={1440} y={880} label="خلبان"><Pilot height={720} /></Cell>
    <Cell x={1800} y={880} label="مأمورِ ساواک"><Savaki height={720} /></Cell>
    <Cell x={0} y={1740} label="رزمنده — مرد"><Fighter height={720} /></Cell>
    <Cell x={360} y={1740} label="رزمنده — زن"><Fighter kind="woman" height={720} /></Cell>
    <Cell x={720} y={1740} label="رزمنده — زن ۲"><Fighter kind="woman" seed={2} rifle={false} mood="neutral" height={720} /></Cell>
    <Cell x={1080} y={1740} label="رزمنده — مرد ۲"><Fighter seed={1} rifle={false} height={720} /></Cell>
  </AbsoluteFill>
);
