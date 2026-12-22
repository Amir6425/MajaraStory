import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_NUM } from "../fonts";
import { Islambouli, Sadat } from "./SadatCast";
import { Alaa, Bouazizi, Cage, EgyFlag, FlagCoffin, FruitCart, Gamal, Journalist, Mubarak, MubarakGurney, Protester, Sisi } from "./MubarakCast";

// Preview of the V26 (Hosni Mubarak) cast.
export const MUBARAK_SHEET = { w: 2520, h: 2700 };
const Cell: React.FC<{ x: number; y: number; label: string; w?: number; children: React.ReactNode }> = ({ x, y, label, w = 360, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, textAlign: "center" }}>
    <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", height: 720 }}>{children}</div>
    <div style={{ fontFamily: FONT_NUM, fontSize: 30, color: "#2a1f18", direction: "rtl", marginTop: -10 }}>{label}</div>
  </div>
);
export const MubarakSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg,#e9e1cf,#d3c6aa)" }}>
    <Cell x={0} y={20} label="مبارک — خلبانِ بمب‌افکن"><Mubarak variant="pilot" height={720} /></Cell>
    <Cell x={360} y={20} label="مبارک — فرمانده‌ی هوایی، ۱۹۷۳"><Mubarak variant="commander" height={720} /></Cell>
    <Cell x={720} y={20} label="مبارک — معاونِ سادات"><Mubarak variant="vp" height={720} /></Cell>
    <Cell x={1080} y={20} label="مبارک — رژه، دستِ زخمی"><Mubarak variant="parade" mood="scared" height={720} /></Cell>
    <Cell x={1440} y={20} label="مبارک — رئیس‌جمهور"><Mubarak variant="president" mood="smile" height={720} /></Cell>
    <Cell x={1800} y={20} label="مبارک — ۲۰۱۱"><Mubarak variant="old" mood="stern" height={720} /></Cell>
    <Cell x={2160} y={20} label="مبارک — زندان"><Mubarak variant="prison" height={720} /></Cell>
    <Cell x={0} y={900} label="سادات — رژه‌ی ۱۹۸۱"><Sadat variant="parade" height={720} /></Cell>
    <Cell x={360} y={900} label="خالد اسلامبولی"><Islambouli height={720} /></Cell>
    <Cell x={720} y={900} label="محمد بوعزیزی"><Bouazizi height={720} /></Cell>
    <Cell x={1080} y={900} label="معترضِ تحریر"><Protester height={720} /></Cell>
    <Cell x={1440} y={900} label="معترضِ تحریر"><Protester kind="woman" seed={1} height={720} /></Cell>
    <Cell x={1800} y={900} label="روزنامه‌نگار"><Journalist height={720} /></Cell>
    <Cell x={2160} y={900} label="سیسی — ۲۰۲۰"><Sisi height={720} /></Cell>
    <Cell x={0} y={1780} label="جمال مبارک"><Gamal height={720} /></Cell>
    <Cell x={360} y={1780} label="علاء مبارک"><Alaa height={720} /></Cell>
    <Cell x={720} y={1780} w={900} label="دادگاه — روی تخت، توی قفس">
      <div style={{ position: "relative", width: 880, height: 600 }}>
        <div style={{ position: "absolute", left: 40, top: 60 }}><MubarakGurney height={500} wave={1} /></div>
        <div style={{ position: "absolute", left: 0, top: 0 }}><Cage w={880} h={600} /></div>
      </div>
    </Cell>
    <Cell x={1640} y={1780} w={440} label="گاری میوه"><FruitCart w={400} /></Cell>
    <Cell x={2080} y={1780} w={440} label="پرچم و تابوت">
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}><EgyFlag w={300} t={0.3} /><FlagCoffin w={420} /></div>
    </Cell>
  </AbsoluteFill>
);
