import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_NUM } from "../fonts";
import { Exile, Khanty, Ogpu, Velichko } from "./NazinoCast";
import { Stalin } from "./PutinCast";

// Preview of the V35 cast (Nazino island, 1933).
export const NAZINO_SHEET = { w: 2700, h: 1990 };
const ROWS: [string, React.ReactNode][][] = [
  [["استالین", <Stalin mood="stern" />], ["مأمورِ خیابونِ مسکو", <Ogpu militia seed={1} />], ["نگهبانِ جزیره", <Ogpu seed={0} />], ["شلیک به فراری", <Ogpu seed={1} aim={1} fire={1} look={1.4} />], ["ولیچکو، مأمورِ حزب", <Velichko write={0.8} />]],
  [["کارگرِ جوان، روزِ دستگیری", <Exile seed={0} />], ["کارمند", <Exile seed={1} mood="scared" />], ["زنِ تبعیدی", <Exile seed={2} mood="scared" />], ["پیرمرد، توی برف", <Exile seed={4} frost={1} gaunt={0.4} />], ["دندونِ طلا", <Exile seed={3} gold />]],
  [["همون کارگر، چند روز بعد", <Exile seed={0} gaunt={1} bare />], ["گرسنه", <Exile seed={1} gaunt={1} sit />], ["", <Exile seed={5} gaunt={0.9} sit frost={1} />], ["زنِ محلی", <Khanty />], ["ماهیگیرِ محلی", <Khanty man />]],
];
export const NazinoSheet: React.FC = () => <AbsoluteFill style={{ background: "linear-gradient(180deg,#dfe3dc,#b9c0b4)" }}>
  {ROWS.map((r, j) => r.map(([label, el], i) => <div key={`${j}${i}`} style={{ position: "absolute", left: 2700 - (i + 1) * 540, top: 20 + j * 655, width: 540, textAlign: "center" }}><div style={{ display: "flex", justifyContent: "center", height: 580 }}>{React.cloneElement(el as React.ReactElement<{ height: number }>, { height: 580 })}</div><div style={{ fontFamily: FONT_NUM, fontSize: 40, color: "#2a1f18", direction: "rtl" }}>{label}</div></div>))}
</AbsoluteFill>;
