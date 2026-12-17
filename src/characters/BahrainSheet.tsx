import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_NUM } from "../fonts";
import { Shah } from "./SadatCast";
import { Bahraini, Deputy, Envoy, Hoveyda, Marine, Pezeshkpour, Portuguese, Resident, ShahAbbas, Sheikh } from "./BahrainCast";

// Preview of the Bahrain (V19) cast.
export const BAHRAIN_SHEET = { w: 2160, h: 2600 };
const Cell: React.FC<{ x: number; y: number; label: string; children: React.ReactNode }> = ({ x, y, label, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 360, textAlign: "center" }}>
    <div style={{ display: "flex", justifyContent: "center" }}>{children}</div>
    <div style={{ fontFamily: FONT_NUM, fontSize: 30, color: "#2a1f18", direction: "rtl", marginTop: -10 }}>{label}</div>
  </div>
);
export const BahrainSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg,#e9e1cf,#d3c6aa)" }}>
    <Cell x={0} y={20} label="شاه عباس — ۹۸۱"><ShahAbbas height={720} /></Cell>
    <Cell x={360} y={20} label="فرمانده‌ی پرتغالی"><Portuguese height={720} /></Cell>
    <Cell x={720} y={20} label="شیخِ آل‌خلیفه — ۱۱۶۲"><Sheikh variant="fateh" mood="stern" height={720} /></Cell>
    <Cell x={1080} y={20} label="افسرِ انگلیسی"><Resident height={720} /></Cell>
    <Cell x={1440} y={20} label="شاه — ۱۳۴۹"><Shah variant="suit" height={720} /></Cell>
    <Cell x={1800} y={20} label="شاه — یونیفرم"><Shah variant="uniform" mood="stern" height={720} /></Cell>
    <Cell x={0} y={880} label="فرستاده‌ی سازمان ملل"><Envoy height={720} /></Cell>
    <Cell x={360} y={880} label="شیخ عیسی بن سلمان"><Sheikh variant="isa" mood="smile" height={720} /></Cell>
    <Cell x={720} y={880} label="محسن پزشکپور"><Pezeshkpour height={720} /></Cell>
    <Cell x={1080} y={880} label="هویدا"><Hoveyda height={720} /></Cell>
    <Cell x={1440} y={880} label="نماینده‌ی مجلس ۱"><Deputy seed={0} height={720} /></Cell>
    <Cell x={1800} y={880} label="نماینده‌ی مجلس ۲"><Deputy seed={1} height={720} /></Cell>
    <Cell x={0} y={1740} label="مردِ بحرینی"><Bahraini height={720} /></Cell>
    <Cell x={360} y={1740} label="مردِ بحرینی ۲"><Bahraini seed={1} height={720} /></Cell>
    <Cell x={720} y={1740} label="زنِ بحرینی"><Bahraini kind="woman" height={720} /></Cell>
    <Cell x={1080} y={1740} label="غواصِ مروارید"><Bahraini kind="diver" seed={2} height={720} /></Cell>
    <Cell x={1440} y={1740} label="تفنگدارِ ایرانی — ۱۳۵۰"><Marine height={720} /></Cell>
    <Cell x={1800} y={1740} label="نماینده‌ی مجلس ۳"><Deputy seed={2} height={720} /></Cell>
  </AbsoluteFill>
);
