import React from "react";
import { SplitCover } from "../brand/SplitCover";
import { Cage, EgyFlag, Mubarak } from "../characters/MubarakCast";
import { Pyramids } from "../v16/props";

// Cover for the Mubarak video: left, the president in his prime before the flag and the pyramids at golden hour;
// right, the old man in prison whites and dark glasses behind the courtroom cage, target rings behind him.
// Title: «حسنی مبارک» / «از کاخ تا قفس».
export const V26Cover: React.FC = () => (
  <SplitCover
    left={["#2a4a8a", "#d8905a", "#f0c080"]} right={["#120c10", "#3a1a18", "#6a3a22"]}
    target="right"
    title={[<span style={{ color: "#ffcc33", fontSize: 150 }}>حسنی مبارک</span>, <span style={{ color: "#fff" }}>از کاخ تا قفس</span>]}
    sizes={[150, 100]} label="مصر، ۱۹۸۱ تا ۲۰۱۱"
    back={<g>
      <defs><clipPath id="cv26L"><path d="M 0 0 L 640 0 L 505 1300 L 0 1300 Z" /></clipPath><clipPath id="cv26R"><path d="M 640 0 L 1080 0 L 1080 1300 L 505 1300 Z" /></clipPath></defs>
      <g clipPath="url(#cv26L)">
        <circle cx={160} cy={1060} r={110} fill="#ffd27a" opacity={0.8} />
        <Pyramids x={300} y={1300} s={1.0} dusk />
        <g transform="translate(60 700)"><EgyFlag w={300} t={0.3} /></g>
      </g>
      <g clipPath="url(#cv26R)">
        <rect x={500} y={0} width={600} height={1300} fill="#2a1c14" opacity={0.4} />
      </g>
      <rect x={0} y={1300} width={1080} height={620} fill="#1e140e" />
      <path d="M 0 1300 H 1080" stroke="#100a06" strokeWidth={8} />
    </g>}
    charLeft={<div style={{ position: "absolute", left: 0, top: 880 }}><Mubarak variant="president" mood="smile" look={0.3} height={1060} /></div>}
    charRight={<>
      <div style={{ position: "absolute", left: 520, top: 880 }}><Mubarak variant="prison" shades mood="stern" look={-0.3} height={1060} /></div>
      <div style={{ position: "absolute", left: 560, top: 820, clipPath: "polygon(8% 0, 100% 0, 100% 100%, 0 100%)" }}><Cage w={560} h={1100} /></div>
    </>}
  />
);
