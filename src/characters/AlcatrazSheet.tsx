import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_NUM } from "../fonts";
import { Agent, Capone, Clarence, Guard, JohnA, Morris } from "./AlcatrazCast";
import { Crop } from "../v17/Video";
import { AlcatrazIsland, Bay, Broadway, Cell, DummyHead, GoldenGate, Letter2013, Paddle, RaincoatRaft, RoofVent, SFSkyline, Spoon, UtilityCorridor, VacDrill, WantedPoster } from "../v29/props";

// Preview of the V29 cast and sets (the 1962 Alcatraz escape).
export const ALC_SHEET = { w: 2520, h: 1700 };
const Cell1: React.FC<{ x: number; y: number; label: string; children: React.ReactNode }> = ({ x, y, label, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 360, textAlign: "center" }}>
    <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", height: 720 }}>{children}</div>
    <div style={{ fontFamily: FONT_NUM, fontSize: 30, color: "#2a1f18", direction: "rtl", marginTop: -6 }}>{label}</div>
  </div>
);
export const AlcatrazSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg,#e9e1cf,#d3c6aa)" }}>
    <Cell1 x={0} y={20} label="فرانک موریس (AZ-1441)"><Morris height={720} /></Cell1>
    <Cell1 x={360} y={20} label="جان انگلین (AZ-1476)"><JohnA height={720} /></Cell1>
    <Cell1 x={720} y={20} label="کلارنس انگلین (AZ-1485)"><Clarence height={720} /></Cell1>
    <Cell1 x={1080} y={20} label="آل کاپون (زندانی)"><Capone height={720} /></Cell1>
    <Cell1 x={1440} y={20} label="آل کاپون (قبل از زندان)"><Capone suit mood="smile" height={720} /></Cell1>
    <Cell1 x={1800} y={20} label="نگهبانِ آلکاتراز"><Guard height={720} /></Cell1>
    <Cell1 x={2160} y={20} label="مأمورِ FBI"><Agent height={720} /></Cell1>
    <Cell1 x={0} y={850} label="موریس، کار با قاشق"><Morris mood="stern" look={-0.4} height={720} /></Cell1>
    <Cell1 x={360} y={850} label="نگهبان، چراغ‌قوه"><Guard seed={1} torch mood="scared" height={720} /></Cell1>
    <div style={{ position: "absolute", left: 760, top: 870 }}>
      <svg width={1700} height={760} viewBox="0 0 1700 760">
        <g transform="translate(0 0)"><rect width={540} height={340} fill="#c8c4b8" /><Crop x={0} y={0} w={180} h={225} vy={90} vh={460}><Morris /></Crop><g transform="translate(180 0)"><Crop x={0} y={0} w={180} h={225} vy={90} vh={460}><JohnA /></Crop></g><g transform="translate(360 0)"><Crop x={0} y={0} w={180} h={225} vy={90} vh={460}><Clarence /></Crop></g>
          <text x={270} y={290} textAnchor="middle" fontFamily={FONT_NUM} fontSize={28} fill="#2a1f18" direction="rtl">عکس‌ها: کلِ سر و شانه</text></g>
        <g transform="translate(600 20) scale(0.9)"><DummyHead x={120} y={180} s={1} /><text x={120} y={340} textAnchor="middle" fontFamily={FONT_NUM} fontSize={30} direction="rtl" fill="#2a1f18">سرِ مصنوعی</text></g>
        <g transform="translate(860 60)"><Spoon x={30} y={150} rot={-10} /><VacDrill x={250} y={120} s={0.8} /><text x={200} y={300} textAnchor="middle" fontFamily={FONT_NUM} fontSize={30} direction="rtl" fill="#2a1f18">قاشقِ تیز و دریلِ جاروبرقی</text></g>
        <g transform="translate(1320 120)"><RaincoatRaft x={170} y={60} s={0.55} /><Paddle x={360} y={20} s={0.5} rot={30} /><text x={190} y={240} textAnchor="middle" fontFamily={FONT_NUM} fontSize={30} direction="rtl" fill="#2a1f18">قایقِ ۵۰ بارانی و پارو</text></g>
        <g transform="translate(0 400)"><svg width={1700} height={340} viewBox="0 0 1700 340">
          <svg x={0} y={0} width={420} height={340} viewBox="-60 -40 1180 1000"><Broadway /></svg>
          <svg x={440} y={0} width={300} height={340} viewBox="0 0 1080 1300"><Cell open={0.6} dummy /></svg>
          <svg x={760} y={0} width={240} height={340} viewBox="100 0 880 1300"><UtilityCorridor /></svg>
          <g transform="translate(1030 10)"><WantedPoster w={250}>{[<Crop key={0} x={0} y={0} w={70} h={88} vy={90} vh={460}><Morris /></Crop>, <Crop key={1} x={0} y={0} w={70} h={88} vy={90} vh={460}><JohnA /></Crop>, <Crop key={2} x={0} y={0} w={70} h={88} vy={90} vh={460}><Clarence /></Crop>]}</WantedPoster></g>
          <g transform="translate(1310 30) scale(0.9)"><Letter2013 w={200} /><g transform="translate(330 260)"><RoofVent x={0} y={0} s={0.6} lid={0.6} /></g></g>
        </svg></g>
      </svg>
    </div>
  </AbsoluteFill>
);

// the island and the bay, as a separate vertical frame (1080 x 1920)
export const AlcatrazIslandSheet: React.FC = () => (
  <AbsoluteFill>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs><linearGradient id="alsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9ac0dc" /><stop offset="1" stopColor="#e8e4dc" /></linearGradient></defs>
      <rect width={1080} height={1920} fill="url(#alsky)" />
      <SFSkyline x={700} y={900} s={0.7} />
      <GoldenGate x={160} y={900} s={0.55} />
      <Bay t={0} y={900} />
      <AlcatrazIsland x={560} y={1240} s={0.95} />
      <rect y={1420} width={1080} height={500} fill="#2e5a7a" />
    </svg>
    <div style={{ position: "absolute", top: 1500, width: "100%", textAlign: "center", fontFamily: FONT_NUM, fontSize: 50, color: "#fff", direction: "rtl", WebkitTextStroke: "8px #000", paintOrder: "stroke fill" }}>جزیره‌ی آلکاتراز، ۱۹۶۲</div>
  </AbsoluteFill>
);
export const AlcatrazNightSheet: React.FC = () => (
  <AbsoluteFill>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <rect width={1080} height={1920} fill="#0a1020" />
      {Array.from({ length: 50 }, (_, i) => <circle key={i} cx={(i * 211) % 1080} cy={(i * 137) % 800} r={1.5 + (i % 3)} fill="#fff" opacity={0.6} />)}
      <SFSkyline x={700} y={900} s={0.7} lit={1} />
      <Bay t={0} y={900} night={1} />
      <AlcatrazIsland x={560} y={1240} s={0.95} night={1} beam={0.3} />
      <g transform="translate(700 1500)"><RaincoatRaft x={0} y={0} s={0.5} /></g>
    </svg>
    <div style={{ position: "absolute", top: 1620, width: "100%", textAlign: "center", fontFamily: FONT_NUM, fontSize: 50, color: "#fff", direction: "rtl", WebkitTextStroke: "8px #000", paintOrder: "stroke fill" }}>شبِ ۱۱ ژوئن ۱۹۶۲</div>
  </AbsoluteFill>
);
