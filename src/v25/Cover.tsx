import React from "react";
import { SplitCover } from "../brand/SplitCover";
import { Juhayman, Qahtani } from "../characters/MeccaCast";
import { Kaaba, Minaret } from "./Mecca";

// Cover for the Grand Mosque 1979 video: left, Qahtani, the man proclaimed the Mahdi, in the holy mosque at dawn;
// right, Juhayman with his rifle in the red smoke of the siege, target rings behind him.
// Title: «مهدیِ دروغین» / «که مکه رو گرفت».
export const V25Cover: React.FC = () => (
  <SplitCover
    left={["#1a2a5a", "#6a7aa8", "#e8c89a"]} right={["#140808", "#5a1810", "#c0501a"]}
    target="right"
    title={[<span style={{ color: "#ffcc33", fontSize: 124 }}>امام مهدیِ دروغین</span>, <span style={{ color: "#fff", display: "inline-block", marginTop: 24 }}>گروگان‌گیری در کعبه!</span>]}
    sizes={[124, 92]} label="مکه، ۱۹۷۹"
    back={<g>
      <defs><clipPath id="cv25L"><path d="M 0 0 L 640 0 L 505 1300 L 0 1300 Z" /></clipPath><clipPath id="cv25R"><path d="M 640 0 L 1080 0 L 1080 1300 L 505 1300 Z" /></clipPath></defs>
      <g clipPath="url(#cv25L)">
        <Minaret x={90} y={1300} h={620} lit={0.6} />
        <Minaret x={540} y={1300} h={560} lit={0.6} />
        <rect x={0} y={930} width={700} height={370} fill="#d8d2c6" />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M 0 ${960 + i * 60} H 700`} stroke="#b8b0a2" strokeWidth={3} />)}
        <ellipse cx={300} cy={985} rx={330} ry={60} fill="#c8c0b2" />
        <Kaaba x={300} y={960} s={1.25} id="cv25kb" />
      </g>
      <g clipPath="url(#cv25R)">
        <Minaret x={980} y={1300} h={600} lit={0.2} />
        {Array.from({ length: 7 }, (_, i) => <circle key={i} cx={700 + (i * 97) % 380} cy={500 + (i * 151) % 600} r={120 + (i % 3) * 40} fill="#2a1410" opacity={0.35} />)}
      </g>
      <rect x={0} y={1300} width={1080} height={620} fill="#1e140e" />
      <path d="M 0 1300 H 1080" stroke="#100a06" strokeWidth={8} />
    </g>}
    charLeft={<div style={{ position: "absolute", left: 0, top: 880 }}><Qahtani mood="neutral" look={0.3} height={1060} /></div>}
    charRight={<div style={{ position: "absolute", left: 520, top: 880 }}><Juhayman variant="leader" rifle mood="stern" look={-0.3} height={1060} /></div>}
  />
);
