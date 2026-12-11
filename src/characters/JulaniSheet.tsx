import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_NUM } from "../fonts";
import { Julani, TrumpFull } from "./JulaniCast";
import { Bashar } from "./SyriaCast";
import { Baghdadi } from "./Baghdadi";
import { WhiteHouse } from "../v08/props";

// Preview of the V08 cast.
export const JULANI_SHEET = { w: 2520, h: 1900 };
const Cell: React.FC<{ x: number; y: number; label: string; children: React.ReactNode }> = ({ x, y, label, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 360, textAlign: "center" }}>
    <div style={{ display: "flex", justifyContent: "center" }}>{children}</div>
    <div style={{ fontFamily: FONT_NUM, fontSize: 32, color: "#2a1f18", direction: "rtl", marginTop: -10 }}>{label}</div>
  </div>
);
export const JulaniSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg,#e9e1cf,#d3c6aa)" }}>
    <Cell x={0} y={30} label="جولانی — ۲۰۰۳، ۲۱ ساله"><Julani variant="young" height={720} /></Cell>
    <Cell x={360} y={30} label="جولانی — کمپ بوکا"><Julani variant="prisoner" height={720} /></Cell>
    <Cell x={720} y={30} label="جولانی — النصره"><Julani variant="nusra" height={720} mood="stern" /></Cell>
    <Cell x={1080} y={30} label="جولانی — ۲۰۲۴"><Julani variant="fighter" height={720} /></Cell>
    <Cell x={1440} y={30} label="احمد الشرع — ۲۰۲۵"><Julani variant="suit" height={720} mood="smile" /></Cell>
    <Cell x={1800} y={30} label="بغدادی — کمپ بوکا"><Baghdadi variant="prison" height={720} /></Cell>
    <Cell x={2160} y={30} label="بغدادی — داعش"><Baghdadi variant="caliph" height={720} /></Cell>
    <Cell x={0} y={860} label="بشار اسد"><Bashar variant="power" height={720} /></Cell>
    <Cell x={360} y={860} label="ترامپ"><TrumpFull height={720} /></Cell>
    <div style={{ position: "absolute", left: 800, top: 940 }}><WhiteHouse w={1600} /></div>
  </AbsoluteFill>
);
