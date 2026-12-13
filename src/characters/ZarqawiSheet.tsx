import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_NUM } from "../fonts";
import { Adviser, Elder, Guard, Hostage, KingAbdullah, Powell, Zarqawi } from "./ZarqawiCast";
import { BinLaden } from "./BinLadenCast";
import { Baghdadi } from "./Baghdadi";
import { Soldier } from "./Soldier";

// Preview of the V10 (Zarqawi) cast.
export const ZARQAWI_SHEET = { w: 2160, h: 1740 };
const Cell: React.FC<{ x: number; y: number; label: string; children: React.ReactNode }> = ({ x, y, label, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 360, textAlign: "center" }}>
    <div style={{ display: "flex", justifyContent: "center" }}>{children}</div>
    <div style={{ fontFamily: FONT_NUM, fontSize: 30, color: "#2a1f18", direction: "rtl", marginTop: -10 }}>{label}</div>
  </div>
);
export const ZarqawiSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg,#e9e1cf,#d3c6aa)" }}>
    <Cell x={0} y={20} label="زرقاوی — زرقا، دهه‌ی ۸۰"><Zarqawi variant="thug" mood="neutral" height={720} /></Cell>
    <Cell x={360} y={20} label="زرقاوی — افغانستان"><Zarqawi variant="afghan" height={720} /></Cell>
    <Cell x={720} y={20} label="زرقاوی — زندان اردن"><Zarqawi variant="prison" height={720} /></Cell>
    <Cell x={1080} y={20} label="زرقاوی — القاعده‌ی عراق"><Zarqawi variant="leader" height={720} /></Cell>
    <Cell x={1440} y={20} label="زرقاوی — با مسلسل"><Zarqawi variant="leader" gun height={720} /></Cell>
    <Cell x={1800} y={20} label="کالین پاول — سازمان ملل"><Powell vial height={720} /></Cell>
    <Cell x={0} y={900} label="ملک عبدالله دوم — ۱۹۹۹"><KingAbdullah height={720} /></Cell>
    <Cell x={360} y={900} label="مشاور مذهبی"><Adviser height={720} /></Cell>
    <Cell x={720} y={900} label="بزرگ خانواده"><Elder paper height={720} /></Cell>
    <Cell x={1080} y={900} label="نگهبان زندان"><Guard height={720} /></Cell>
    <Cell x={1440} y={900} label="گروگان"><Hostage kneel height={720} /></Cell>
    <div style={{ position: "absolute", left: 1800, top: 900, width: 360, height: 760, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: -10, top: 0 }}><BinLaden variant="leader" height={380} /></div>
      <div style={{ position: "absolute", left: 170, top: 0 }}><Baghdadi variant="caliph" height={380} /></div>
      <div style={{ position: "absolute", left: 90, top: 360 }}><Soldier height={380} /></div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, textAlign: "center", fontFamily: FONT_NUM, fontSize: 28, color: "#2a1f18", direction: "rtl" }}>از ویدیوهای قبلی</div>
    </div>
  </AbsoluteFill>
);
