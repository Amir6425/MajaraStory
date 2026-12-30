import React from "react";
import { SplitCover } from "../brand/SplitCover";
import { Place } from "../v01/props";
import { Fakhrarai, Press, Rig, YoungShah } from "../characters/ShahCast";
import { Alborz, Brick, Slug, Snow, Uni } from "./props";

// Cover of the 15 Bahman 1327 video. Left: Fakhrarai, press card on his coat, firing at three metres, with the row of
// photographers in the dark behind him. Right: the wounded Shah in front of Tehran University, target rings behind him.
const Layer: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>{children}</svg>;
const At: React.FC<{ x: number; y: number; h: number; flip?: boolean; rot?: number; rig?: React.ContextType<typeof Rig>; children: React.ReactElement<{ height?: number }> }> = ({ x, y, h, flip, rot = 0, rig = {}, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -1 : 1} 1)`}><ellipse rx={h * 0.17} ry={h * 0.02} fill="#000" opacity={0.35} /><Rig.Provider value={rig}><Place x={0} y={0} h={h}>{React.cloneElement(children, { height: h })}</Place></Rig.Provider></g>
);
export const V34Cover: React.FC = () => (
  <SplitCover
    left={["#1c0809", "#6b1a18", "#a8322a"]} right={["#33506e", "#7f9dbb", "#cfdde8"]}
    title={[<span style={{ color: "#ffcc33", display: "inline-block", paddingBottom: 40 }}>ترورِ شاه</span>, <span style={{ color: "#fff" }}>گلوله‌ی ششم گیر کرد!</span>]} sizes={[180, 104]} label="تهران، ۱۵ بهمنِ ۱۳۲۷"
    back={<g>
      <defs><clipPath id="cv34L"><path d="M 0 0 L 640 0 L 505 1300 L 0 1300 Z" /></clipPath><clipPath id="cv34R"><path d="M 640 0 L 1080 0 L 1080 1300 L 505 1300 Z" /></clipPath></defs>
      <g clipPath="url(#cv34L)"><g opacity={0.5}><Brick y={640} h={680} c="#6b2a24" d="#58201c" /></g><g style={{ filter: "brightness(0.42)" }}><At x={60} y={1390} h={600}><Press seed={0} /></At><At x={455} y={1390} h={600}><Press seed={2} /></At></g></g>
      <g clipPath="url(#cv34R)"><Alborz y={1000} dx={120} /><Uni x={850} y={1300} s={0.86} t={1} /><rect x={480} y={560} width={620} height={760} fill="#12243a" opacity={0.28} /><g transform="translate(895 1065)" fill="none" stroke="#e2372b" opacity={0.85}><circle r={345} strokeWidth={10} /><circle r={235} strokeWidth={8} /></g></g>
      <path d="M 0 1300 H 505 L 440 1920 H 0 Z" fill="#2a1512" /><path d="M 505 1300 H 1080 V 1920 H 440 Z" fill="#b9c6d2" /><path d="M 0 1300 H 1080" stroke="#0a0608" strokeWidth={8} />
    </g>}
    charLeft={<Layer><At x={235} y={1790} h={1090}><Fakhrarai act="aim" k={1} up={1} fire={0} look={1.6} blink={0} /></At></Layer>}
    charRight={<Layer><At x={838} y={1790} h={1090} flip rot={4} rig={{ lh: [104, 430], rh: [296, 400] }}><YoungShah cap holes={3} hurt={1} mood="scared" look={1.6} blink={0} capY={-14} capRot={-5} /></At><Slug x={640} y={1035} s={0.8} rot={-33} trail={110} /><Snow t={3} n={36} o={0.7} /></Layer>}
  />
);
