import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_NUM } from "../fonts";
import { Durrani, Harem, Jazayerchi, MShah, MughalSoldier, Musician, Nader, Ranjit, Victoria } from "./NaderCast";
import { Chest, Court, FireCamel, Horse, JamaMasjid, Karnal, Khorasan, KohINoor, Mountains, PeacockThrone, QueenCrown, RedFort, Sheep, TajMahal, Tent, TowerLondon, WarElephant } from "../v30/props";

// Preview of the V30 cast, animals, props and sets (Nader Shah and the Koh-i-Noor, 1739).
export const NADER_SHEET = { w: 2880, h: 1720 };
const Lab: React.FC<{ children: React.ReactNode; size?: number; color?: string }> = ({ children, size = 30, color = "#2a1f18" }) => (
  <div style={{ fontFamily: FONT_NUM, fontSize: size, color, direction: "rtl", textAlign: "center" }}>{children}</div>
);
const Cell1: React.FC<{ x: number; y: number; label: string; children: React.ReactNode }> = ({ x, y, label, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 360 }}>
    <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", height: 720 }}>{children}</div>
    <Lab>{label}</Lab>
  </div>
);
export const NaderSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg,#efe4cc,#d8c4a0)" }}>
    <Cell1 x={0} y={20} label="نادرشاه (۱۱۱۷)"><Nader height={720} /></Cell1>
    <Cell1 x={360} y={20} label="نادر، چوپانِ جوانِ خراسان"><Nader young mood="neutral" height={720} /></Cell1>
    <Cell1 x={720} y={20} label="محمدشاهِ گورکانی"><MShah height={720} /></Cell1>
    <Cell1 x={1080} y={20} label="زنِ حرمسرا"><Harem height={720} /></Cell1>
    <Cell1 x={1440} y={20} label="جزایرچی (تفنگدارِ نادر)"><Jazayerchi height={720} /></Cell1>
    <Cell1 x={1800} y={20} label="سربازِ گورکانی"><MughalSoldier aR={20} height={720} /></Cell1>
    <Cell1 x={2160} y={20} label="نوازنده‌ی دربار"><Musician height={720} /></Cell1>
    <Cell1 x={2520} y={20} label="نادر، شمشیرِ کشیده"><Nader sword="drawn" aR={60} height={720} /></Cell1>
    <Cell1 x={0} y={880} label="احمدشاه درانی"><Durrani height={720} /></Cell1>
    <Cell1 x={360} y={880} label="رنجیت سینگ (کوهِ نور روی بازو)"><Ranjit height={720} /></Cell1>
    <Cell1 x={720} y={880} label="ملکه ویکتوریا"><Victoria height={720} /></Cell1>
    <Cell1 x={1080} y={880} label="محمدشاه، بعد از عوض کردنِ عمامه"><MShah bare redCap mood="scared" height={720} /></Cell1>
    <Cell1 x={1440} y={880} label="محمدشاه، الماس در عمامه"><MShah gem={1} mood="stern" height={720} /></Cell1>
    <Cell1 x={1800} y={880} label="جزایرچی، در حالِ راه رفتن"><Jazayerchi seed={1} step={1.2} height={720} /></Cell1>
    <Cell1 x={2160} y={880} label="زنِ حرمسرا (دوم)"><Harem seed={1} mood="neutral" height={720} /></Cell1>
    <Cell1 x={2520} y={880} label="سربازِ گورکانی (دوم)"><MughalSoldier seed={2} height={720} /></Cell1>
  </AbsoluteFill>
);

// animals and props
export const NaderPropsSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg,#efe4cc,#d8c4a0)" }}>
    <svg viewBox="0 0 2880 1720" width={2880} height={1720}>
      <g transform="translate(420 700) scale(0.95)"><WarElephant x={0} y={0} /></g>
      <g transform="translate(1180 700)"><FireCamel x={0} y={0} t={0.4} /></g>
      <g transform="translate(1880 700)"><Horse x={0} y={0} step={0.6} /></g>
      <g transform="translate(2480 690)"><Sheep x={0} y={0} s={1.6} /><Sheep x={170} y={10} s={1.3} flip /></g>
      <g transform="translate(520 1520) scale(0.95)"><PeacockThrone x={0} y={0} t={0.3} /></g>
      <g transform="translate(1180 1560)"><Chest x={0} y={0} s={1.5} /></g>
      <g transform="translate(1640 1340)"><KohINoor x={0} y={0} s={1.5} glow={0.5} /></g>
      <g transform="translate(1980 1360)"><KohINoor x={0} y={0} s={1.1} recut /></g>
      <g transform="translate(2470 1600) scale(0.95)"><QueenCrown x={0} y={0} s={1.1} glow={0.5} /></g>
    </svg>
    {[[420, 760, "فیلِ جنگیِ گورکانی با هودج و فیل‌بان"], [1180, 760, "شترِ آتشین (روایتِ کرنال)"], [1880, 760, "اسبِ ایرانی"], [2560, 760, "گوسفندهای خراسان"], [520, 1640, "تختِ طاووس"], [1180, 1640, "صندوقِ جواهر"], [1640, 1480, "کوهِ نور (تراشِ گورکانی)"], [1980, 1480, "کوهِ نورِ امروز"], [2470, 1650, "تاجِ ملکه‌ی مادر"]].map(([x, y, t]) => (
      <div key={t as string} style={{ position: "absolute", left: (x as number) - 260, top: y as number, width: 520 }}><Lab>{t}</Lab></div>
    ))}
  </AbsoluteFill>
);

// the sets, eight vertical frames side by side (each 1080 x 1920 shown at 1/3)
const SETS: [string, React.ReactNode][] = [
  ["خراسان", <g key="k"><Khorasan /><Sheep x={300} y={1300} s={1.4} /><Sheep x={520} y={1340} s={1.2} flip /><Sheep x={760} y={1290} s={1.3} /></g>],
  ["دربارِ دهلی (دیوانِ خاص)", <g key="c"><Court lamps={1} /><PeacockThrone x={540} y={1500} s={0.8} /></g>],
  ["گردنه‌های افغانستان، زمستان", <Mountains key="m" t={0.5} />],
  ["دشتِ کرنال", <g key="kr"><Karnal t={0.2} /><WarElephant x={760} y={1450} s={0.7} /><FireCamel x={280} y={1500} s={0.8} t={0.6} /></g>],
  ["چادرِ نادر", <Tent key="t" />],
  ["داخلِ چادر، شب", <Tent key="ti" inside night={0.6} />],
  ["دهلی: دروازه‌ی لاهوریِ قلعه‌ی سرخ", <g key="r"><RedFort /><JamaMasjid x={880} y={880} s={0.45} /></g>],
  ["برجِ لندن", <TowerLondon key="l" />],
];
export const NaderSetsSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "#2a2420" }}>
    {SETS.map(([name, node], i) => (
      <div key={name} style={{ position: "absolute", left: 20 + (i % 4) * 365, top: 20 + Math.floor(i / 4) * 740 }}>
        <svg viewBox="0 0 1080 1920" width={345} height={613} style={{ display: "block", borderRadius: 8 }}>{node}</svg>
        <Lab size={24} color="#f4ece0">{name}</Lab>
      </div>
    ))}
    <div style={{ position: "absolute", left: 20 + 4 * 365, top: 20 }}>
      <svg viewBox="0 0 1080 1920" width={345} height={613} style={{ display: "block", borderRadius: 8 }}>
        <rect width={1080} height={1920} fill="#d8c8a8" />
        <TajMahal x={540} y={1200} s={1.2} />
        <rect y={1200} width={1080} height={720} fill="#8aa8b8" />
      </svg>
      <Lab size={24} color="#f4ece0">تاج‌محل (برای مقایسه با تختِ طاووس)</Lab>
    </div>
  </AbsoluteFill>
);
export const NADER_SETS = { w: 20 + 5 * 365, h: 1500 };
