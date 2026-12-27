import React from "react";
import { SplitCover } from "../brand/SplitCover";
import { Builder, Site, Stage } from "../characters/CastleCast";

// Cover for «From a few logs to a castle» (EN): left, the villager with a single log on an empty hill;
// right, the finished castle (walls, moat, round towers, watchtower) — same man, proud.
const FULL: Stage = { wall: 1, moat: 1, bridge: 1, portcullis: 1, crenel: 1, towers: 1, well: 1, watch: 1 };
export const CastleCover: React.FC = () => (
  <SplitCover en
    left={["#2c4a6a", "#6a8ab0", "#a8c4d8"]} right={["#3a1c10", "#a0522a", "#e8a050"]}
    title={["From a few logs", <span key="b">to a castle</span>]} sizes={[100, 168]} label="STEP BY STEP"
    back={<g>
      <defs><clipPath id="ccL"><path d="M 0 0 L 640 0 L 440 1920 L 0 1920 Z" /></clipPath><clipPath id="ccR"><path d="M 640 0 L 1080 0 L 1080 1920 L 440 1920 Z" /></clipPath></defs>
      <g clipPath="url(#ccL)" opacity={0.9}><Site s={{}} t={0} /></g>
      <g clipPath="url(#ccR)"><g transform="translate(400 330) scale(0.66)"><Site s={FULL} t={0} /></g></g>
    </g>}
    charLeft={<div style={{ position: "absolute", left: -30, top: 900 }}><Builder pose="log" mood="neutral" height={900} /></div>}
    charRight={<div style={{ position: "absolute", left: 560, top: 960 }}><Builder pose="point" mood="smile" height={840} /></div>}
  />
);
