import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_NUM } from "../fonts";
import { Khmer, KRSoldier, PolPot, VietSoldier } from "./KampucheaCast";

export const KAMPUCHEA_SHEET = { w: 2520, h: 1700 };
const ROWS: [string, React.ReactElement<{ height?: number }>][][] = [
  [["پُل پُت، رهبر", <PolPot variant="leader" />], ["معلم", <PolPot variant="teacher" mood="neutral" />], ["دانشجوی پاریس", <PolPot variant="student" mood="neutral" />], ["پیری، ۱۹۹۸", <PolPot variant="old" mood="neutral" />], ["خمر سرخ", <KRSoldier />], ["خمر سرخ", <KRSoldier seed={1} band />], ["سرباز ویتنامی", <VietSoldier />]],
  [["معلم", <Khmer kind="teacher" glasses />], ["دکتر", <Khmer kind="doctor" seed={1} glasses />], ["مهندس", <Khmer kind="engineer" seed={2} />], ["زن شهری", <Khmer kind="woman" seed={0} />], ["کارگر شالیزار", <Khmer kind="worker" seed={0} hat />], ["راهب", <Khmer kind="monk" seed={3} />], ["بچه", <Khmer kind="girl" seed={1} mood="smile" />]],
];
export const KampucheaSheet: React.FC = () => <AbsoluteFill style={{ background: "linear-gradient(#e8e0d0,#d2c3a4)" }}>{ROWS.map((r, j) => <div key={j} style={{ display: "flex", justifyContent: "space-around", marginTop: 40 }}>{r.map(([n, e], i) => <div key={i} style={{ textAlign: "center", fontFamily: FONT_NUM, fontSize: 38, direction: "rtl" }}>{React.cloneElement(e, { height: 700 })}<div>{n}</div></div>)}</div>)}</AbsoluteFill>;
