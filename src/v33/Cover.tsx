import React from "react";
import { SplitCover } from "../brand/SplitCover";
import { KR, PolPot, Teacher } from "../characters/KhmerCast";
import { Book, Palm, School, Specs } from "./props";

// Cover for V33: left, Pol Pot with his mild smile against a blood-red dusk, his soldiers behind him; right, a frightened
// teacher with cracked glasses, holding his book, in front of the school that became S-21.
const Layer: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>{children}</svg>;
const TH = 1080, TX = 800, TY = 1850, k = TH / 770;
export const V33Cover: React.FC = () => (
  <SplitCover
    left={["#14060a", "#5a1218", "#c0442a"]} right={["#1c2630", "#40505a", "#8a8f86"]}
    title={[<span style={{ color: "#ffcc33", fontSize: 160, display: "inline-block", paddingBottom: 26 }}>جرم: عینک</span>, <span style={{ color: "#fff" }}>مجازات: مرگ</span>]} sizes={[160, 108]} label="کامبوج، ۱۹۷۵"
    back={<g>
      <defs><clipPath id="cv33L"><path d="M 0 0 L 640 0 L 505 1300 L 0 1300 Z" /></clipPath><clipPath id="cv33R"><path d="M 640 0 L 1080 0 L 1080 1300 L 505 1300 Z" /></clipPath></defs>
      <g clipPath="url(#cv33L)"><circle cx={285} cy={1010} r={250} fill="#ffb060" opacity={0.8} /><Palm x={50} y={1310} h={520} tone="#1a0c10" trunk="#1a0c10" /><g style={{ filter: "brightness(0.3)" }}><KR seed={0} x={60} y={1420} h={600} /><KR seed={1} x={480} y={1420} h={600} /></g></g>
      <g clipPath="url(#cv33R)"><g opacity={0.8}><School x={880} y={1300} s={0.82} wire={1} /></g><rect x={500} y={600} width={600} height={720} fill="#0a1018" opacity={0.35} /></g>
      <rect x={0} y={1300} width={1080} height={620} fill="#1c1412" /><path d="M 0 1300 H 1080" stroke="#0a0608" strokeWidth={8} />
    </g>}
    charLeft={<Layer><PolPot x={265} y={1890} h={1160} blink={0} /></Layer>}
    charRight={<Layer><Teacher glasses={false} x={TX} y={TY} h={TH} mood="scared" blink={0} hl={[-34, -440]} hr={[40, -430]} handL="grip" propR={<Book x={-38} y={-24} s={1.05} rot={5} />} /><Specs x={TX} y={TY - 711 * k} s={0.244 * k} crack={1} /></Layer>}
  />
);
