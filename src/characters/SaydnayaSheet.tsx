import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_NUM } from "../fonts";
import { Child, Guard, Mother, Prisoner, Rescuer } from "./SaydnayaCast";
import { Bashar, Fighter, SyriaFlag } from "./SyriaCast";
import { HafezX } from "./HamaCast";
import { Saddam } from "./Saddam";
import { CellInterior, Corridor, CourtDesk, FilePile, IronPress, NightTruck, PhotoSmall, PrisonAerial, PrisonGate, PrisonHill, Report, SaltRoom } from "../v32/props";

// Preview sheets for V32 (Saydnaya): the cast, and the sets.
export const SAY_SHEET = { w: 2880, h: 1700 };
const Cell1: React.FC<{ x: number; y: number; label: string; children: React.ReactNode }> = ({ x, y, label, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 360, textAlign: "center" }}>
    <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", height: 720 }}>{children}</div>
    <div style={{ fontFamily: FONT_NUM, fontSize: 30, color: "#2a1f18", direction: "rtl", marginTop: -6 }}>{label}</div>
  </div>
);
export const SaydnayaSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg,#e4ded2,#cfc6b4)" }}>
    <Cell1 x={0} y={20} label="زندانی (شماره)"><Prisoner height={720} /></Cell1>
    <Cell1 x={360} y={20} label="زندانی، چشم‌بسته"><Prisoner seed={1} blindfold num="۳۰۸۹" height={720} /></Cell1>
    <Cell1 x={720} y={20} label="رو به دیوار"><Prisoner seed={2} back blindfold height={720} /></Cell1>
    <Cell1 x={1080} y={20} label="نگهبان (پلیس نظامی)"><Guard height={720} /></Cell1>
    <Cell1 x={1440} y={20} label="افسرِ دادگاهِ صحرایی"><Guard officer seed={1} height={720} /></Cell1>
    <Cell1 x={1800} y={20} label="مادر، با عکسِ پسرش"><Mother photo={<PhotoSmall />} height={720} /></Cell1>
    <Cell1 x={2160} y={20} label="امدادگرِ کلاه‌سفید"><Rescuer height={720} /></Cell1>
    <Cell1 x={2520} y={20} label="بچه‌ی پیدا شده"><Child height={460} /></Cell1>
    <Cell1 x={0} y={850} label="بشار اسد"><Bashar variant="power" mood="stern" height={720} /></Cell1>
    <Cell1 x={360} y={850} label="حافظ اسد (۱۹۸۷)"><HafezX variant="suit" height={720} /></Cell1>
    <Cell1 x={720} y={850} label="صدام (در خیالِ زندانی‌ها)"><Saddam variant="uniform" height={720} /></Cell1>
    <Cell1 x={1080} y={850} label="مخالفِ مسلح (دسامبر ۲۰۲۴)"><Fighter gear="band" height={720} /></Cell1>
    <Cell1 x={1440} y={850} label="زندانیِ آزادشده"><Prisoner seed={0} gaunt={1} mood="neutral" aL={40} height={720} /></Cell1>
    <Cell1 x={1800} y={850} label="مادرِ دوم"><Mother seed={1} mood="scared" photo={<PhotoSmall skin="#c89a74" shirt="#7a4a3a" />} height={720} /></Cell1>
    <div style={{ position: "absolute", left: 2180, top: 900 }}>
      <svg width={660} height={700} viewBox="0 0 660 700">
        <g transform="translate(30 40)"><SyriaFlag w={260} kind="baath" /></g>
        <g transform="translate(350 40)"><SyriaFlag w={260} kind="revolution" /></g>
        <text x={330} y={300} textAnchor="middle" fontFamily={FONT_NUM} fontSize={30} direction="rtl" fill="#2a1f18">پرچمِ بعث / پرچمِ انقلاب</text>
        <g transform="translate(220 360)"><Report w={220} /></g>
      </svg>
    </div>
  </AbsoluteFill>
);

// the sets, each a full 1080x1920 frame shrunk into a tile
export const SAY_SETS = { w: 2880, h: 1700 };
const Tile: React.FC<{ i: number; label: string; children: React.ReactNode }> = ({ i, label, children }) => {
  const x = (i % 6) * 480, y = Math.floor(i / 6) * 850;
  return (
    <div style={{ position: "absolute", left: x + 15, top: y + 10, width: 450, textAlign: "center" }}>
      <svg width={450} height={800} viewBox="0 0 1080 1920" style={{ background: "#222" }}>{children}</svg>
      <div style={{ fontFamily: FONT_NUM, fontSize: 28, color: "#2a1f18", direction: "rtl" }}>{label}</div>
    </div>
  );
};
export const SaydnayaSets: React.FC = () => (
  <AbsoluteFill style={{ background: "#d8d0c0" }}>
    <Tile i={0} label="زندان روی تپه، از بالا"><rect width={1080} height={1920} fill="#9a8e70" /><PrisonAerial x={540} y={960} s={0.95} /></Tile>
    <Tile i={1} label="تپه‌ی صیدنایا در شب"><PrisonHill y={1250} night={0.8} beam={0.3} /><rect y={1290} width={1080} height={630} fill="#2a261e" /></Tile>
    <Tile i={2} label="راهروی ساختمانِ قرمز"><Corridor food open={1} /></Tile>
    <Tile i={3} label="سلولِ شلوغ"><CellInterior /></Tile>
    <Tile i={4} label="دادگاهِ صحرایی"><rect width={1080} height={1920} fill="#5a5446" /><rect y={1300} width={1080} height={620} fill="#3a342c" /><g transform="translate(700 380)"><SyriaFlag w={260} kind="baath" /></g><CourtDesk x={540} y={1300} s={1.3} /></Tile>
    <Tile i={5} label="کامیون در شب"><rect width={1080} height={1920} fill="#0c1020" /><rect y={1250} width={1080} height={670} fill="#1a1a1a" /><NightTruck x={420} y={1300} s={0.9} t={0.2} /></Tile>
    <Tile i={6} label="درِ زندان باز می‌شه"><rect width={1080} height={1920} fill="#c8d4dc" /><PrisonGate open={0.7} /></Tile>
    <Tile i={7} label="کوهِ پرونده‌ها"><rect width={1080} height={1920} fill="#5a5248" /><rect y={1100} width={1080} height={820} fill="#4a4238" /><FilePile x={540} y={1500} s={1.1} /></Tile>
    <Tile i={8} label="دستگاهِ آهنی"><rect width={1080} height={1920} fill="#3a3a3e" /><rect y={1400} width={1080} height={520} fill="#2a2a2e" /><IronPress x={540} y={1400} s={1.2} /></Tile>
    <Tile i={9} label="اتاقِ نمک"><SaltRoom /></Tile>
    <Tile i={10} label="گزارشِ عفوِ بین‌الملل"><rect width={1080} height={1920} fill="#2a2a2a" /><g transform="translate(240 500) rotate(-4)"><Report w={600} /></g></Tile>
    <Tile i={11} label="عکسِ گمشده"><rect width={1080} height={1920} fill="#3a3a3a" /><g transform="translate(300 600) scale(3.3)"><PhotoSmall /></g></Tile>
  </AbsoluteFill>
);
