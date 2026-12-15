import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_NUM } from "../fonts";
import { Begin, Farah, Islambouli, Mubarak, Nasser, Sadat, Shah } from "./SadatCast";

// Preview of the V16 (Anwar Sadat) cast.
export const SADAT_SHEET = { w: 2160, h: 1740 };
const Cell: React.FC<{ x: number; y: number; label: string; children: React.ReactNode }> = ({ x, y, label, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 360, textAlign: "center" }}>
    <div style={{ display: "flex", justifyContent: "center" }}>{children}</div>
    <div style={{ fontFamily: FONT_NUM, fontSize: 30, color: "#2a1f18", direction: "rtl", marginTop: -10 }}>{label}</div>
  </div>
);
export const SadatSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg,#e9e1cf,#d3c6aa)" }}>
    <Cell x={0} y={20} label="محمدرضا شاه — فرار، ۱۳۵۷"><Shah variant="flight" height={720} /></Cell>
    <Cell x={360} y={20} label="محمدرضا شاه — تبعید، ۱۹۸۰"><Shah variant="exile" height={720} /></Cell>
    <Cell x={720} y={20} label="فرح پهلوی"><Farah height={720} /></Cell>
    <Cell x={1080} y={20} label="سادات — افسرِ جوان"><Sadat variant="young" height={720} /></Cell>
    <Cell x={1440} y={20} label="سادات — رئیس‌جمهور"><Sadat variant="suit" pipe height={720} /></Cell>
    <Cell x={1800} y={20} label="سادات — رژه‌ی ۱۹۸۱"><Sadat variant="parade" height={720} /></Cell>
    <Cell x={0} y={900} label="جمال عبدالناصر"><Nasser height={720} /></Cell>
    <Cell x={360} y={900} label="حسنی مبارک — ۱۹۸۱"><Mubarak height={720} /></Cell>
    <Cell x={720} y={900} label="حسنی مبارک — کت‌وشلوار"><Mubarak suit old height={720} /></Cell>
    <Cell x={1080} y={900} label="مناخیم بگین"><Begin height={720} /></Cell>
    <Cell x={1440} y={900} label="خالد اسلامبولی"><Islambouli height={720} /></Cell>
    <Cell x={1800} y={900} label="سادات — بلند می‌شود"><Sadat variant="parade" mood="scared" wave={0.6} height={720} /></Cell>
  </AbsoluteFill>
);
