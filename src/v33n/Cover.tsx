import React from "react";
import { SplitCover } from "../brand/SplitCover";
import { Khmer, KRSoldier, PolPot } from "../characters/KampucheaCast";
import { Palm } from "../v01/props";
import { Place } from "../v01/props";
import { Palm5 } from "../v33/props";
import { DKFlag, School } from "./props";

// Cover of the house-style Cambodia video. Left: Pol Pot, his flag and two soldiers. Right: a frightened teacher whose soft
// open palm comes toward the viewer (the hook of the video), before the school that became S-21.
const Layer: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>{children}</svg>;
const At: React.FC<{ x: number; y: number; h: number; children: React.ReactElement<{ height?: number }> }> = ({ x, y, h, children }) => <Place x={x} y={y} h={h}>{React.cloneElement(children, { height: h })}</Place>;
export const V33NCover: React.FC = () => (
  <SplitCover
    left={["#3a0a0c", "#8a1a16", "#d8492c"]} right={["#1d4a5c", "#2f7f88", "#7cc0b4"]}
    title={[<span style={{ color: "#ffcc33", display: "inline-block", paddingBottom: 22 }}>دستت نرمه؟</span>, <span style={{ color: "#fff" }}>می‌کشتنت!</span>]} sizes={[168, 132]} label="کامبوج، ۱۹۷۵"
    back={<g>
      <defs><clipPath id="cvnL"><path d="M 0 0 L 640 0 L 505 1300 L 0 1300 Z" /></clipPath><clipPath id="cvnR"><path d="M 640 0 L 1080 0 L 1080 1300 L 505 1300 Z" /></clipPath></defs>
      <g clipPath="url(#cvnL)"><circle cx={270} cy={980} r={270} fill="#ffb45a" opacity={0.85} /><Palm x={20} y={1310} s={1.2} mood="sunset" /><DKFlag x={385} y={700} t={0.6} w={165} pole={620} /><g style={{ filter: "brightness(0.55)" }}><At x={70} y={1400} h={640}><KRSoldier seed={1} band /></At><At x={470} y={1400} h={640}><KRSoldier seed={2} /></At></g></g>
      <g clipPath="url(#cvnR)"><School x={860} y={1300} s={0.9} wire={1} /><rect x={480} y={600} width={620} height={720} fill="#0a1c24" opacity={0.3} /></g>
      <rect x={0} y={1300} width={1080} height={620} fill="#2a1512" /><path d="M 0 1300 H 1080" stroke="#0a0608" strokeWidth={8} />
    </g>}
    charLeft={<Layer><At x={265} y={1800} h={1200}><PolPot variant="leader" blink={0} look={0.8} mood="smile" /></At></Layer>}
    charRight={<Layer><At x={885} y={1800} h={1160}><Khmer kind="teacher" seed={0} glasses mood="scared" look={-0.8} blink={0} /></At><Palm5 x={668} y={1330} s={1.1} rot={-5} skin="#e8bd92" sleeve="#f4eee0" open={1} /></Layer>}
  />
);
