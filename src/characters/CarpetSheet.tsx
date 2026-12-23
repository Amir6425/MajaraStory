import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_NUM } from "../fonts";
import { Farah, Shah } from "./SadatCast";
import { Carter, Police, Rosalynn, Student, Supporter, Weaver } from "./CarpetCast";
import { Loom, PresSeal, WallTableau, WashingtonRug } from "../v27/carpets";

// Preview of the V27 cast and the carpets (the Shah's Washington carpet, 1977).
export const CARPET_SHEET = { w: 2520, h: 3200 };
const Cell: React.FC<{ x: number; y: number; label: string; w?: number; h?: number; children: React.ReactNode }> = ({ x, y, label, w = 360, h = 720, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, textAlign: "center" }}>
    <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", height: h }}>{children}</div>
    <div style={{ fontFamily: FONT_NUM, fontSize: 30, color: "#2a1f18", direction: "rtl", marginTop: -6 }}>{label}</div>
  </div>
);
const Svg: React.FC<{ w: number; h: number; vb: string; children: React.ReactNode }> = ({ w, h, vb, children }) => <svg width={w} height={h} viewBox={vb} style={{ overflow: "visible" }}>{children}</svg>;
export const CarpetSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg,#e9e1cf,#d3c6aa)" }}>
    <Cell x={0} y={20} label="شاه — کاخ سفید، ۱۳۵۶"><Shah variant="suit" height={720} /></Cell>
    <Cell x={360} y={20} label="شاه — گازِ اشک‌آور"><Shah variant="suit" tears mood="scared" height={720} /></Cell>
    <Cell x={720} y={20} label="فرح"><Farah coat="#d8c8a8" mood="smile" height={720} /></Cell>
    <Cell x={1080} y={20} label="کارتر"><Carter height={720} /></Cell>
    <Cell x={1440} y={20} label="کارتر — گازِ اشک‌آور"><Carter mood="scared" tears hanky height={720} /></Cell>
    <Cell x={1800} y={20} label="رزالین کارتر"><Rosalynn height={720} /></Cell>
    <Cell x={2160} y={20} label="پلیس پارک"><Police height={720} /></Cell>
    <Cell x={0} y={830} label="دانشجوی معترض (نقاب)"><Student seed={0} height={720} /></Cell>
    <Cell x={360} y={830} label="دانشجوی معترض (کیسه)"><Student seed={1} height={720} /></Cell>
    <Cell x={720} y={830} label="طرفدارِ شاه"><Supporter height={720} /></Cell>
    <Cell x={1080} y={830} label="پلیس با ماسکِ گاز"><Police gasmask height={720} /></Cell>
    <Cell x={1440} y={830} label="بافنده‌ی اصفهانی"><Weaver seed={0} height={720} /></Cell>
    <Cell x={1800} y={830} label="بافنده"><Weaver seed={1} mood="smile" height={720} /></Cell>
    <Cell x={2160} y={830} label="استادکار با نقشه"><Weaver master mood="smile" height={720} /></Cell>
    <Cell x={30} y={1660} w={720} h={1360} label="تابلو فرشِ جورج واشنگتن (هدیه‌ی شاه)">
      <Svg w={680} h={1060} vb="-40 -50 680 1060"><WashingtonRug w={600} id="sheetrug" /></Svg>
    </Cell>
    <Cell x={790} y={1660} w={920} h={1360} label="دارِ قالی: گره به گره، از پایین به بالا">
      <Svg w={880} h={1210} vb="0 0 880 1210"><Loom w={880} progress={0.55} /></Svg>
    </Cell>
    <Cell x={1760} y={1660} w={720} h={560} label="مُهرِ ریاست‌جمهوری (نزدیک)">
      <Svg w={520} h={520} vb="-130 -130 260 260"><PresSeal r={124} id="sheetseal" /></Svg>
    </Cell>
    <Cell x={1760} y={2380} w={720} h={640} label="تابلو فرش روی دیوارِ خونه (پایانِ ویدیو)">
      <Svg w={620} h={600} vb="-60 -60 620 600">
        <rect x={-60} y={-60} width={620} height={600} fill="#e8d8c0" />
        <WallTableau w={500} />
        <rect x={-10} y={430} width={520} height={110} rx={30} fill="#6a4a3a" stroke="#1d1512" strokeWidth={4} />
        <rect x={10} y={390} width={480} height={70} rx={24} fill="#8a6050" stroke="#1d1512" strokeWidth={4} />
      </Svg>
    </Cell>
  </AbsoluteFill>
);
