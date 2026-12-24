import React from "react";
import { handRig } from "../characters/AlcatrazCast";
import { MShah, Nader } from "../characters/NaderCast";
import { SplitCover } from "../brand/SplitCover";
import { KohINoor, RedFort } from "./props";

// Instagram cover for V30: left, Nader Shah in his tent's red light, the Koh-i-Noor blazing in his raised hand; right,
// Muhammad Shah in his gold turban before the Red Fort, robbed. The diamond sits above both halves.
const NX = -10, NY = 840, NH = 1100;
const [hx, hy] = handRig("R", 165);
const DX = NX + (hx * NH) / 800, DY = NY + (hy * NH) / 800;
export const V30Cover: React.FC = () => (
  <SplitCover
    left={["#3a060a", "#7a1418", "#3a0a0c"]} right={["#3a2a0a", "#8a6a24", "#4a3410"]}
    title={[<span style={{ color: "#ffcc33", fontSize: 150 }}>کوهِ نور</span>, <span style={{ color: "#fff" }}>الماسی که توی عمامه بود</span>]} sizes={[150, 88]} label="نادرشاه، دهلی ۱۱۱۸"
    back={<g>
      <defs><clipPath id="cv30L"><path d="M 0 0 L 640 0 L 505 1300 L 0 1300 Z" /></clipPath><clipPath id="cv30R"><path d="M 640 0 L 1080 0 L 1080 1300 L 505 1300 Z" /></clipPath></defs>
      <g clipPath="url(#cv30L)">
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-40 + i * 80} 0 L ${-60 + i * 90} 1300`} stroke="#5a0a10" strokeWidth={6} opacity={0.6} />)}
      </g>
      <g clipPath="url(#cv30R)"><g transform="translate(330 -420) scale(0.95)"><RedFort t={0.5} /></g></g>
      <rect x={0} y={1300} width={1080} height={620} fill="#1a0e0a" />
      <path d="M 0 1300 H 1080" stroke="#0a0604" strokeWidth={8} />
    </g>}
    charLeft={<>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <defs><filter id="cv30g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="30" /></filter></defs>
        <circle cx={DX} cy={DY - 50} r={190} fill="#e8f6ff" opacity={0.55} filter="url(#cv30g)" />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d="M 0 0 L 460 -26 L 460 26 Z" fill="#fff6d0" opacity={0.2} transform={`translate(${DX} ${DY - 50}) rotate(${i * 30 + 8})`} />)}
      </svg>
      <div style={{ position: "absolute", left: NX, top: NY }}><Nader aR={165} mood="smile" look={0.7} height={NH} /></div>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <KohINoor x={DX} y={DY - 54} s={0.66} glow={1} rot={-8} />
      </svg>
    </>}
    charRight={<div style={{ position: "absolute", left: 540, top: 880 }}><MShah mood="scared" look={-0.6} height={1060} /></div>}
  />
);
