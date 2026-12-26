import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FONT_NUM, FONT_TEXT } from "../fonts";
import { Builder, Raider, Site, Stage } from "./CastleCast";

// Look-development stills for «از صفر تا یه قلعه»: the character in his poses, and the place before/after.
const POSES: { pose: "stand" | "log" | "stone" | "point" | "hammer"; mood: "neutral" | "smile" | "stern" | "scared"; label: string }[] = [
  { pose: "stand", mood: "neutral", label: "ایستاده" },
  { pose: "log", mood: "neutral", label: "حملِ تنه" },
  { pose: "stone", mood: "stern", label: "حملِ سنگ" },
  { pose: "hammer", mood: "smile", label: "ساختن" },
  { pose: "point", mood: "scared", label: "دشمن!" },
];
export const CastleCharSheet: React.FC = () => {
  const f = useCurrentFrame();
  const blink = f % 90 < 5 ? 1 - Math.abs((f % 90) - 2.5) / 2.5 : 0;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg,#e9dcc3,#cdb995)", flexDirection: "row", justifyContent: "space-around", alignItems: "flex-end", padding: "0 40px 70px" }}>
      {POSES.map((p) => (
        <div key={p.pose} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Builder pose={p.pose} mood={p.mood} blink={blink} height={720} />
          <div style={{ fontFamily: FONT_NUM, fontSize: 40, direction: "rtl", color: "#2b1d12", marginTop: 12 }}>{p.label}</div>
        </div>
      ))}
      <div style={{ position: "absolute", top: 40, width: "100%", textAlign: "center", fontFamily: FONT_TEXT, fontSize: 44, direction: "rtl", color: "#2b1d12" }}>کارکتر: روستاییِ قرونِ وسطا</div>
    </AbsoluteFill>
  );
};
const FULL: Stage = { wall: 1, moat: 1, bridge: 1, portcullis: 1, crenel: 1, towers: 1, well: 1, watch: 1 };
export const CastleSet: React.FC<{ stage: "start" | "palisade" | "full" | "night" }> = ({ stage }) => {
  const t = useCurrentFrame() / 30;
  const s: Stage = stage === "start" ? {} : stage === "palisade" ? { palisade: 1 } : stage === "full" ? FULL : { ...FULL, night: 1 };
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <Site s={s} t={t} />
        {stage === "start" && <g transform="translate(700 1680) translate(-150 -575)"><Builder pose="log" height={600} /></g>}
      </svg>
    </AbsoluteFill>
  );
};

const WEAPONS: { w: import("./CastleCast").Weapon; label: string }[] = [
  { w: "sword", label: "شمشیر و سپر" }, { w: "spear", label: "نیزه" }, { w: "bow", label: "تیرکمان" }, { w: "torch", label: "مشعل" }, { w: "ladder", label: "نردبون" },
];
export const CastleEnemySheet: React.FC = () => {
  const t = useCurrentFrame() / 30;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg,#e9dcc3,#cdb995)", flexDirection: "row", justifyContent: "space-around", alignItems: "flex-end", padding: "0 40px 70px" }}>
      {WEAPONS.map((p, i) => (
        <div key={p.w} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Raider weapon={p.w} height={640} t={t} seed={i} mood={i === 0 ? "shout" : "stern"} />
          <div style={{ fontFamily: FONT_NUM, fontSize: 40, direction: "rtl", color: "#2b1d12", marginTop: 12 }}>{p.label}</div>
        </div>
      ))}
      <div style={{ position: "absolute", top: 40, width: "100%", textAlign: "center", fontFamily: FONT_TEXT, fontSize: 44, direction: "rtl", color: "#2b1d12" }}>دشمن: سربازِ قرمزپوش</div>
    </AbsoluteFill>
  );
};
