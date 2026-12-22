import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_NUM } from "../fonts";
import { Gign, IbnBaz, Imam, Juhayman, King, Pilgrim, Qahtani, Rebel, Soldier } from "./MeccaCast";
import { PanelBasement, PanelCoffins, PanelDawn, PanelKaaba, PanelMinaret, PanelSiege } from "../v25/Mecca";

export const MECCA_SHEET = { w: 3180, h: 1780 };
export const MeccaSheet: React.FC = () => {
  const rows: [React.ReactNode, string][][] = [
    [
      [<Juhayman variant="leader" height={760} />, "جُهَیمان — رهبر"],
      [<Juhayman variant="preach" height={760} />, "جُهَیمان — پشتِ میکروفون"],
      [<Juhayman variant="captured" height={760} mood="scared" />, "جُهَیمان — دستگیر"],
      [<Qahtani height={760} />, "محمد قحطانی («مهدی»)"],
      [<Rebel seed={0} height={760} />, "مهاجم"],
      [<Rebel seed={1} height={760} />, "مهاجم"],
      [<Imam mic height={760} />, "امامِ جماعت (سُبَیِّل)"],
      [<IbnBaz height={760} />, "شیخ ابن باز"],
    ],
    [
      [<King height={760} />, "ملک خالد"],
      [<Soldier variant="army" height={760} />, "سربازِ ارتش"],
      [<Soldier variant="guard" seed={1} height={760} />, "گاردِ ملی"],
      [<Gign height={760} />, "کماندوی فرانسوی"],
      [<Pilgrim kind="man" height={760} />, "نمازگزار"],
      [<Pilgrim kind="woman" height={760} />, "نمازگزار"],
      [<Pilgrim kind="african" height={760} />, "نمازگزار"],
      [<Pilgrim kind="asian" height={760} />, "نمازگزار"],
    ],
  ];
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg,#efe6d4,#d9cdb5)", fontFamily: FONT_NUM }}>
      {rows.map((row, r) => row.map(([el, label], i) => (
        <div key={`${r}-${i}`} style={{ position: "absolute", left: 20 + i * 395, top: 20 + r * 870, width: 380, textAlign: "center" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>{el}</div>
          <div style={{ fontSize: 34, color: "#2a1f18", marginTop: -6, direction: "rtl" }}>{label}</div>
        </div>
      )))}
    </AbsoluteFill>
  );
};

export const MECCA_PLACES = { w: 1700, h: 2040 };
export const MeccaPlaces: React.FC = () => {
  const panels: [React.ReactNode, string][] = [
    [<PanelDawn />, "مسجدالحرام، سحرِ ۲۰ نوامبر ۱۹۷۹"],
    [<PanelKaaba />, "خانه‌ی کعبه"],
    [<PanelMinaret />, "مناره و تک‌تیرانداز"],
    [<PanelCoffins />, "شبستان و تابوت‌ها"],
    [<PanelBasement />, "زیرزمین‌ها (قَبو)"],
    [<PanelSiege />, "محاصره‌ی مسجد"],
  ];
  return (
    <AbsoluteFill style={{ background: "#1a1612", fontFamily: FONT_NUM }}>
      {panels.map(([el, label], i) => (
        <div key={i} style={{ position: "absolute", left: 20 + (i % 3) * 560, top: 20 + Math.floor(i / 3) * 1010, width: 540 }}>
          <div style={{ width: 540, height: 960, overflow: "hidden", borderRadius: 8 }}>{el}</div>
          <div style={{ fontSize: 30, color: "#efe6d4", textAlign: "center", direction: "rtl", marginTop: 4 }}>{label}</div>
        </div>
      ))}
    </AbsoluteFill>
  );
};
