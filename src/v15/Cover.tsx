import React from "react";
import { Babar, Omar } from "../characters/TalibanCast";
import { TalibanFlag } from "../characters/BagramCast";
import { Bush } from "../characters/Bush";
import { SplitCover } from "../brand/SplitCover";
import { USFlag } from "../v03/props";
import { PakFlag } from "./props";

// Instagram cover for V15: left, the makers (Pakistan's Babar and America's Bush) under their flags at dusk;
// right, Mullah Omar under the white Taliban banner in the Kandahar desert.
export const V15Cover: React.FC = () => (
  <SplitCover
    left={["#1a1430", "#4a2a3a", "#7a4a3a"]} right={["#e8a860", "#f0d098", "#e8d4a8"]} target="right"
    title={[<>کی <span style={{ color: "#ffcc33", fontSize: 128 }}>طالبان</span> رو ساخت؟</>, ""]} sizes={[104, 10]} label="ملا عمر و طالبان"
    back={<g>
      <defs><clipPath id="cv15L"><path d="M 0 0 L 640 0 L 505 1300 L 0 1300 Z" /></clipPath><clipPath id="cv15R"><path d="M 640 0 L 1080 0 L 1080 1300 L 505 1300 Z" /></clipPath></defs>
      <g clipPath="url(#cv15L)">
        <USFlag x={40} y={720} w={200} t={0.3} />
        <PakFlag x={290} y={700} w={200} t={0.8} />
      </g>
      <g clipPath="url(#cv15R)">
        <path d="M 500 1300 L 560 1160 Q 800 1120 1080 1150 V 1300 Z" fill="#c8a070" />
        <g transform="translate(870 700)"><path d="M -100 0 V 600" stroke="#5a4a34" strokeWidth={9} /><g transform="translate(-100 0)"><TalibanFlag w={200} t={0.4} /></g></g>
      </g>
      <rect x={0} y={1300} width={1080} height={620} fill="#3a2a22" />
      <path d="M 0 1300 H 1080" stroke="#22160f" strokeWidth={8} />
    </g>}
    charLeft={<>
      <div style={{ position: "absolute", left: -120, top: 980 }}><Bush look={0.6} height={950} /></div>
      <div style={{ position: "absolute", left: 130, top: 900 }}><Babar mood="neutral" look={0.6} height={1000} /></div>
    </>}
    charRight={<div style={{ position: "absolute", left: 490, top: 830 }}><Omar variant="fighter" mood="stern" look={-0.3} height={1120} /></div>}
  />
);
