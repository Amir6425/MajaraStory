import React from "react";
import { SplitCover } from "../brand/SplitCover";
import { Fidai, Nizam } from "../characters/HashashinCast";
import { Alamut, Mountains } from "../v14/props";
import { Crescent, Iwan, Lantern } from "./props";

// Instagram cover for V23: left, a fida'i with his dagger under the stormy night sky of Alamut; right, the great vizier
// Nizam al-Mulk, the first name on the list, in the warm light of his court, with the target rings behind him.
export const V23Cover: React.FC = () => (
  <SplitCover
    left={["#04060f", "#141a30", "#2a2e48"]} right={["#c8703e", "#e8a868", "#f0d4a0"]} target="right"
    title={[<span style={{ color: "#ffcc33", fontSize: 160 }}>حشاشین</span>, <span style={{ color: "#fff" }}>چه کسانی رو ترور کردن؟</span>]} sizes={[160, 84]} label="فهرستِ ترورهای الموت"
    back={<g>
      <defs><clipPath id="cv23L"><path d="M 0 0 L 640 0 L 505 1300 L 0 1300 Z" /></clipPath><clipPath id="cv23R"><path d="M 640 0 L 1080 0 L 1080 1300 L 505 1300 Z" /></clipPath></defs>
      <g clipPath="url(#cv23L)">
        {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(i * 137) % 620} cy={300 + ((i * 251) % 600)} r={3} fill="#fff" opacity={0.7} />)}
        <Crescent x={130} y={620} r={46} bg="#10162a" />
        <g transform="translate(-60 260) scale(0.75)"><Mountains y={1300} far="#22283c" mid="#171a28" /></g>
        <Alamut x={330} y={1240} s={0.5} night lit={1} />
      </g>
      <g clipPath="url(#cv23R)">
        <Iwan x={860} y={1300} s={0.72} />
        <Lantern x={660} y={760} t={1} s={0.9} />
        <Lantern x={1020} y={700} t={2} s={0.9} />
      </g>
      <rect x={0} y={1300} width={1080} height={620} fill="#2a1e18" />
      <path d="M 0 1300 H 1080" stroke="#160f0b" strokeWidth={8} />
    </g>}
    charLeft={<div style={{ position: "absolute", left: 40, top: 760, transform: "scaleX(-1)" }}><Fidai mood="stern" wave={0.6} look={-0.5} height={820} /></div>}
    charRight={<div style={{ position: "absolute", left: 580, top: 760 }}><Nizam mood="scared" look={-0.6} height={820} /></div>}
  />
);
