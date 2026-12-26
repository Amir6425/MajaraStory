import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FONT_NUM, FONT_TEXT } from "../fonts";
import { Builder, Raider, Site, Stage } from "./CastleCast";
import { SiteTop, TopStage, at } from "./CastleTop";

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

// high-angle set: the builder in his courtyard, inside and outside visible together
const TOP_FULL: TopStage = { wall: 1, moat: 1, bridge: 1, portcullis: 1, crenel: 1, towers: 1, well: 1, store: 1, watch: 1 };
const PutRig: React.FC<{ x: number; z: number; h: number; children: React.ReactElement }> = ({ x, z, h, children }) => {
  const [sx, sy] = at(x, z);
  return <g transform={`translate(${sx} ${sy}) scale(1 0.82) translate(${-h / 4} ${-h * 0.9575})`}><ellipse cx={h / 4} cy={h * 0.9575} rx={h * 0.16} ry={h * 0.06} fill="#000" opacity={0.22} />{React.cloneElement(children, { height: h } as never)}</g>;
};
export const CastleTopSet: React.FC<{ stage: "start" | "palisade" | "full" | "siege" | "close" }> = ({ stage }) => {
  const t = useCurrentFrame() / 30;
  const s: TopStage = stage === "start" ? {} : stage === "palisade" ? { palisade: 1 } : TOP_FULL;
  const BZ = 440;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={stage === "close" ? "translate(540 960) scale(2.6) translate(-560 -830)" : "translate(540 960) scale(0.74) translate(-540 -1083)"}>
        <SiteTop s={s} t={t} layer="back" split={BZ} />
        <PutRig x={540} z={BZ} h={80}><Builder pose={stage === "siege" ? "point" : stage === "start" ? "log" : "hammer"} mood={stage === "siege" ? "scared" : "neutral"} /></PutRig>
        <SiteTop s={s} t={t} layer="front" split={BZ} />
        {stage === "siege" && [[120, 1240, "spear"], [260, 1290, "torch"], [400, 1260, "sword"], [700, 1280, "bow"], [850, 1240, "ladder"], [980, 1290, "spear"], [-120, 800, "sword"], [1200, 780, "bow"]].map(([x, z, w], i) => (
          <PutRig key={i} x={x as number} z={z as number} h={80}><Raider weapon={w as never} t={t} seed={i} mood={i % 2 ? "shout" : "stern"} /></PutRig>
        ))}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
