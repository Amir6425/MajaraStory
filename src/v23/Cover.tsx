import React from "react";
import { SplitCover } from "../brand/SplitCover";
import { AminHafiz, Eli, SyrOfficer } from "../characters/CohenCast";

// Instagram cover for the Eli Cohen video: left, the charming businessman "Kamel Amin Thaabet" in Damascus at night,
// the Syrian flag of the 1960s behind him and the president at his shoulder; right, the same man at his hidden radio
// with the headphones on, the target rings behind him and the dark-glasses colonel closing in.
const star = (cx: number, cy: number, r: number) => Array.from({ length: 10 }, (_, i) => {
  const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.42 : r;
  return `${i ? "L" : "M"} ${cx + rr * Math.cos(a)} ${cy + rr * Math.sin(a)}`;
}).join(" ") + " Z";
const Flag1963: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => {
  const h = w * 0.66;
  return (
    <g>
      <path d={`M ${x - 8} ${y - 10} V ${y + h * 2.4}`} stroke="#3a2c22" strokeWidth={10} />
      <rect x={x} y={y} width={w} height={h / 3} fill="#ce1126" />
      <rect x={x} y={y + h / 3} width={w} height={h / 3} fill="#fff" />
      <rect x={x} y={y + (2 * h) / 3} width={w} height={h / 3} fill="#111" />
      {[0.25, 0.5, 0.75].map((f) => <path key={f} d={star(x + w * f, y + h / 2, h * 0.13)} fill="#007a3d" />)}
      <rect x={x} y={y} width={w} height={h} fill="none" stroke="#1d1512" strokeWidth={4} />
    </g>
  );
};
const Mosque: React.FC<{ x: number; y: number; s: number; c: string }> = ({ x, y, s, c }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={c}>
    <rect x={-160} y={-120} width={320} height={120} />
    <path d="M -110 -120 C -110 -260 110 -260 110 -120 Z" />
    <path d="M -8 -250 h 16 v -30 h -16 Z" />
    {[-230, 230].map((mx) => (
      <g key={mx}>
        <rect x={mx - 16} y={-380} width={32} height={380} />
        <rect x={mx - 26} y={-300} width={52} height={14} />
        <path d={`M ${mx - 16} -380 L ${mx} -430 L ${mx + 16} -380 Z`} />
      </g>
    ))}
  </g>
);

export const V23Cover: React.FC = () => (
  <SplitCover
    left={["#0a1226", "#1a2a4c", "#33466a"]} right={["#2a0c0c", "#5a1a14", "#8a3a22"]}
    target="right"
    title={[<span style={{ color: "#ffcc33", fontSize: 150 }}>الی کوهن</span>, <span style={{ color: "#fff" }}>جاسوسی که رفیقِ رئیس‌جمهور شد</span>]}
    sizes={[150, 66]} label="دمشق، ۱۹۶۵"
    back={<g>
      <defs><clipPath id="cv23L"><path d="M 0 0 L 640 0 L 505 1300 L 0 1300 Z" /></clipPath><clipPath id="cv23R"><path d="M 640 0 L 1080 0 L 1080 1300 L 505 1300 Z" /></clipPath></defs>
      <g clipPath="url(#cv23L)">
        <circle cx={470} cy={720} r={60} fill="#f6e7b8" opacity={0.9} />
        <Mosque x={290} y={1300} s={1.05} c="#0c1530" />
        {Array.from({ length: 14 }, (_, i) => <rect key={i} x={20 + i * 44} y={1210 + (i % 3) * 20} width={14} height={18} fill="#ffd36a" opacity={0.75} />)}
        <Flag1963 x={70} y={760} w={190} />
      </g>
      <g clipPath="url(#cv23R)">
        {/* the hidden transmitter on a table */}
        <rect x={560} y={1160} width={560} height={30} fill="#3a2414" />
        <g transform="translate(860 1040)">
          <rect x={-120} y={0} width={240} height={120} rx={10} fill="#4a4a44" stroke="#1d1512" strokeWidth={5} />
          <rect x={-100} y={20} width={90} height={50} rx={4} fill="#9ec8a0" stroke="#1d1512" strokeWidth={3} />
          <path d="M -96 50 l 14 -16 l 14 26 l 14 -30 l 14 24 l 14 -10 l 14 8" stroke="#1d4a26" strokeWidth={3} fill="none" />
          {[30, 80].map((cx) => <circle key={cx} cx={cx} cy={45} r={18} fill="#2a2a26" stroke="#1d1512" strokeWidth={3} />)}
          <path d="M 60 0 L 110 -160" stroke="#2a2a26" strokeWidth={6} />
        </g>
        {/* the radio waves */}
        {[60, 110, 160].map((r) => <path key={r} d={`M ${970 - r * 0.7} ${880 - r * 0.7} A ${r} ${r} 0 0 1 ${970 + r * 0.7} ${880 - r * 0.7}`} stroke="#ffd36a" strokeWidth={8} fill="none" opacity={0.8} strokeLinecap="round" />)}
        {/* the red "secret" stamp */}
        <g transform="translate(870 650) rotate(-14)">
          <rect x={-120} y={-46} width={240} height={92} rx={10} fill="none" stroke="#e2372b" strokeWidth={9} />
          <text x={0} y={22} textAnchor="middle" fontSize={64} fill="#e2372b" style={{ fontFamily: "IRANSansX Black" }}>سرّی</text>
        </g>
      </g>
      <rect x={0} y={1300} width={1080} height={620} fill="#24180f" />
      <path d="M 0 1300 H 1080" stroke="#140c08" strokeWidth={8} />
    </g>}
    charLeft={<>
      <div style={{ position: "absolute", left: 250, top: 930 }}><AminHafiz variant="uniform" mood="smile" height={760} /></div>
      <div style={{ position: "absolute", left: -20, top: 880 }}><Eli variant="suit" mood="smile" look={0.4} height={1080} /></div>
    </>}
    charRight={<>
      <div style={{ position: "absolute", left: 830, top: 980 }}><SyrOfficer shades height={780} /></div>
      <div style={{ position: "absolute", left: 500, top: 880 }}><Eli variant="radio" mood="scared" look={0.6} height={1080} /></div>
    </>}
  />
);
