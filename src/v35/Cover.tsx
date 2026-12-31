import React from "react";
import { SplitCover } from "../brand/SplitCover";
import { Place } from "../v01/props";
import { Exile } from "../characters/NazinoCast";
import { Stalin } from "../characters/PutinCast";
import { Rig } from "../characters/ShahCast";
import { BLOOD, Cross, GREY, Isle, Mist, Taiga, Water } from "./props";

// Cover of the Nazino video, same layout as the Saydnaya cover (V32): left, Stalin against a blood-red night over his
// island; right, a starving, frost-bitten exile in cold grey light with the graves of the island behind him.
const Layer: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>{children}</svg>;
const Cover: React.FC<{ a: string; b: string; sizes: [number, number]; label: string }> = ({ a, b, sizes, label }) => (
  <SplitCover
    left={["#0a0612", "#3a0e14", "#6a1a1a"]} right={["#2a3038", "#4a525a", "#6a6e70"]}
    title={[<span style={{ color: "#ffcc33", display: "inline-block", paddingBottom: 20 }}>{a}</span>, <span style={{ color: "#fff" }}>{b}</span>]} sizes={sizes} label={label}
    back={<g>
      <defs><clipPath id="cv35L"><path d="M 0 0 L 640 0 L 505 1300 L 0 1300 Z" /></clipPath><clipPath id="cv35R"><path d="M 640 0 L 1080 0 L 1080 1300 L 505 1300 Z" /></clipPath></defs>
      <g clipPath="url(#cv35L)"><Taiga y={795} p={BLOOD} /><Water y={795} h={510} p={BLOOD} t={2} floes={0} /><Isle x={268} y={852} s={0.44} t={1} night={0.3} /></g>
      <g clipPath="url(#cv35R)"><g opacity={0.8}><Taiga y={950} p={GREY} /><Water y={950} h={120} p={GREY} t={3} floes={2} /></g><path d="M 480 1050 Q 760 1020 1100 1056 V 1310 H 480 Z" fill="#5c5a4a" stroke="#0a0608" strokeWidth={6} />{[[665, 1066, 0.55, 4], [945, 1062, 0.5, -4], [590, 1240, 1.05, -5], [1015, 1250, 1.1, 6]].map(([x, y, s, r], i) => <Cross key={i} x={x} y={y} s={s} rot={r} c="#5a4a3a" />)}<Mist y={1060} t={4} o={0.25} /></g>
      <rect x={0} y={1300} width={1080} height={620} fill="#1a1416" /><path d="M 0 1300 H 1080" stroke="#0a0608" strokeWidth={8} />
    </g>}
    charLeft={<Layer><Place x={262} y={1890} h={1130}><Stalin glare height={1130} mood="stern" look={0.4} /></Place></Layer>}
    charRight={<Layer><Rig.Provider value={{ lh: [160, 520], rh: [240, 545] }}><Place x={800} y={1880} h={1060}><Exile seed={0} height={1060} gaunt={1} frost={0.7} bare mood="scared" look={-0.6} tears /></Place></Rig.Provider></Layer>}
  />
);
export const V35Cover: React.FC = () => <Cover a="جزیره‌ی مرگ" b="زندانِ استالین" sizes={[165, 112]} label="نازینو، ۱۹۳۳" />;
export const V35CoverB: React.FC = () => <Cover a="نازینو" b="جزیره‌ی مرگِ استالین" sizes={[180, 96]} label="سیبری، ۱۹۳۳" />;
