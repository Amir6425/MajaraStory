import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_NUM } from "../fonts";
import { Clerk, Doctor, Engineer, Kid, KR, PolPot, Prisoner33, Reporter, Teacher, Townsman, Townswoman, Viet, Worker } from "./KhmerCast";

// Preview sheet for V33: the cast (standing), and walking / working poses.
export const KH_SHEET = { w: 2880, h: 1800 };
const L: React.FC<{ x: number; y: number; t: string }> = ({ x, y, t }) => <text x={x} y={y} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={32} fill="#2a1f18">{t}</text>;
export const KhmerSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg,#e8e2d4,#cfc4ae)" }}>
    <svg viewBox="0 0 2880 1800" width={2880} height={1800}>
      <PolPot variant="student" x={170} y={790} h={690} /><L x={170} y={850} t="پل پت، معلم" />
      <PolPot x={460} y={790} h={690} /><L x={460} y={850} t="پل پت، رهبر" />
      <PolPot variant="old" x={750} y={790} h={690} mood="neutral" /><L x={750} y={850} t="پل پت، ۱۹۹۷" />
      <KR x={1060} y={790} h={690} /><L x={1060} y={850} t="سرباز خمر سرخ" />
      <KR woman seed={1} x={1370} y={790} h={660} /><L x={1370} y={850} t="سرباز زن" />
      <Teacher x={1660} y={790} h={690} /><L x={1660} y={850} t="معلم" />
      <Doctor x={1930} y={790} h={670} /><L x={1930} y={850} t="دکتر" />
      <Engineer x={2200} y={790} h={690} /><L x={2200} y={850} t="مهندس" />
      <Clerk x={2470} y={790} h={690} /><L x={2470} y={850} t="بازجو" />
      <Reporter x={2730} y={790} h={720} /><L x={2730} y={850} t="خبرنگار" />
      <Townsman seed={1} view="side" walk={100} x={170} y={1680} h={690} /><L x={170} y={1750} t="مردم شهر" />
      <Townswoman view="side" walk={300} x={460} y={1680} h={660} /><L x={460} y={1750} t="زن شهری" />
      <Kid x={700} y={1680} h={400} /><L x={700} y={1750} t="بچه" />
      <Worker x={930} y={1680} h={690} /><L x={930} y={1750} t="کارگر مزرعه" />
      <Worker seed={1} view="side" x={1190} y={1680} h={690} lean={78} hip={[-30, -330]} hr={[140, -60]} hl={[110, -70]} fl={[-50, 0]} fr={[10, 0]} /><L x={1230} y={1750} t="برنج‌کاری" />
      <Prisoner33 x={1560} y={1680} h={670} /><L x={1560} y={1750} t="زندانی" />
      <Prisoner33 seed={1} blindfold x={1820} y={1680} h={660} hl={[-14, -380]} hr={[14, -380]} /><L x={1820} y={1750} t="زندانی چشم‌بسته" />
      <Viet x={2110} y={1680} h={690} /><L x={2110} y={1750} t="سرباز ویتنامی" />
      <KR seed={2} view="side" walk={200} x={2450} y={1680} h={690} /><L x={2450} y={1750} t="راه رفتن" />
    </svg>
  </AbsoluteFill>
);
