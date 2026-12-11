import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_NUM } from "../fonts";
import { EvaBraun, GermanSoldier, Hitler, Professor, RedSoldier, Stauffenberg } from "./HitlerCast";

// Preview of the V07 cast.
const Cell: React.FC<{ x: number; y: number; label: string; children: React.ReactNode }> = ({ x, y, label, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 360, textAlign: "center" }}>
    <div style={{ display: "flex", justifyContent: "center" }}>{children}</div>
    <div style={{ fontFamily: FONT_NUM, fontSize: 32, color: "#2a1f18", direction: "rtl", marginTop: -10 }}>{label}</div>
  </div>
);
export const HitlerSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg,#e9e1cf,#d3c6aa)" }}>
    <Cell x={0} y={40} label="هیتلر جوان (نقاش، وین)"><Hitler variant="young" height={700} /></Cell>
    <Cell x={360} y={40} label="سرباز جنگ جهانی اول"><Hitler variant="soldier" height={700} /></Cell>
    <Cell x={720} y={40} label="سخنران (دهه‌ی ۲۰)"><Hitler variant="speaker" mood="angry" talk={0.7} wave={0.6} fist={1} height={700} /></Cell>
    <Cell x={1080} y={40} label="پیشوا (جنگ جهانی دوم)"><Hitler variant="leader" cap height={700} /></Cell>
    <Cell x={1440} y={40} label="پناهگاه برلین (۱۹۴۵)"><Hitler variant="bunker" mood="tired" height={700} /></Cell>
    <Cell x={0} y={860} label="اوا براون"><EvaBraun height={700} /></Cell>
    <Cell x={360} y={860} label="اشتاوفنبرگ (بمب)"><Stauffenberg height={700} /></Cell>
    <Cell x={720} y={860} label="سرباز آلمانی"><GermanSoldier height={700} /></Cell>
    <Cell x={1080} y={860} label="سرباز شوروی"><RedSoldier height={700} /></Cell>
    <Cell x={1440} y={860} label="استاد دانشکده‌ی هنر وین"><Professor height={700} /></Cell>
  </AbsoluteFill>
);
