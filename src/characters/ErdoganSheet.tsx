import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_NUM } from "../fonts";
import { Anchor, Civil, Erdogan, Father, Judge, Trooper } from "./ErdoganCast";

// Preview of the Erdoğan (V20) cast.
const Cell: React.FC<{ x: number; y: number; label: string; children: React.ReactNode }> = ({ x, y, label, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 360, textAlign: "center" }}>
    <div style={{ display: "flex", justifyContent: "center" }}>{children}</div>
    <div style={{ fontFamily: FONT_NUM, fontSize: 30, color: "#2a1f18", direction: "rtl", marginTop: -10 }}>{label}</div>
  </div>
);
export const ErdoganSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg,#e9e1cf,#d3c6aa)" }}>
    <Cell x={0} y={20} label="پسربچه با سینی"><Erdogan variant="boy" tray jug mood="smile" height={720} /></Cell>
    <Cell x={360} y={20} label="فوتبالیست"><Erdogan variant="player" mood="smile" height={720} /></Cell>
    <Cell x={720} y={20} label="شهردار"><Erdogan variant="suit" height={720} /></Cell>
    <Cell x={1080} y={20} label="رئیس‌جمهور"><Erdogan variant="old" height={720} /></Cell>
    <Cell x={1440} y={20} label="تعطیلات"><Erdogan variant="casual" mood="neutral" height={720} /></Cell>
    <Cell x={1800} y={20} label="پدر"><Father height={720} /></Cell>
    <Cell x={0} y={880} label="مجری"><Anchor height={720} /></Cell>
    <Cell x={360} y={880} label="قاضی"><Judge height={720} /></Cell>
    <Cell x={720} y={880} label="مرد"><Civil seed={0} flag wave={0.9} height={720} /></Cell>
    <Cell x={1080} y={880} label="زن"><Civil kind="woman" scarf seed={1} height={720} /></Cell>
    <Cell x={1440} y={880} label="زن ۲"><Civil kind="woman" seed={2} height={720} /></Cell>
    <Cell x={1800} y={880} label="سرباز"><Trooper height={720} /></Cell>
    <Cell x={0} y={1740} label="پسربچه با کلاه"><Erdogan variant="boy" height={720} /></Cell>
  </AbsoluteFill>
);
