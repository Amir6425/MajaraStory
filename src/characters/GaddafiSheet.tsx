import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { Gaddafi, GaddafiProps } from "./Gaddafi";

const items: [GaddafiProps, string][] = [
  [{ variant: "young", mood: "proud" }, "جوانی، کودتای ۱۹۶۹"],
  [{ variant: "uniform", mood: "proud", glasses: true }, "سرهنگ، لباس نظامی"],
  [{ variant: "robe", mood: "stern" }, "لباس محلی لیبی"],
  [{ variant: "old", mood: "scared", dirty: true }, "پیری، سرت ۲۰۱۱"],
];
export const GaddafiSheet: React.FC = () => {
  const f = useCurrentFrame();
  const blink = (f % 90) < 4 ? 1 : 0;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg,#efe6d4,#d9cdb5)", fontFamily: FONT_NUM }}>
      {items.map(([p, label], i) => (
        <div key={i} style={{ position: "absolute", left: 30 + i * 470, top: 30, width: 440, textAlign: "center" }}>
          <div style={{ display: "flex", justifyContent: "center" }}><Gaddafi {...p} height={880} blink={blink} /></div>
          <div style={{ fontSize: 40, color: "#2a1f18", marginTop: -30, direction: "rtl" }}>{label}</div>
        </div>
      ))}
    </AbsoluteFill>
  );
};
