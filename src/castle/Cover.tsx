import React from "react";
import { SplitCover } from "../brand/SplitCover";
import { Builder, Site, Stage } from "../characters/CastleCast";

// Cover for «From a few logs to a castle» (EN): left, the villager with a single log on an empty hill;
// right, the finished castle (walls, moat, round towers, watchtower) — same man, proud.
const FULL: Stage = { wall: 1, moat: 1, bridge: 1, portcullis: 1, crenel: 1, towers: 1, well: 1, watch: 1 };
export const CastleCover: React.FC = () => (
  <SplitCover en
    left={["#2c4a6a", "#6a8ab0", "#a8c4d8"]} right={["#3a6a9a", "#8ab4d8", "#c8e0f0"]}
    title={["From a few logs", <span key="b">to a castle</span>]} sizes={[100, 168]} label="STEP BY STEP"
    back={<g>
      <defs><clipPath id="ccL"><path d="M 0 0 L 640 0 L 440 1920 L 0 1920 Z" /></clipPath><clipPath id="ccR"><path d="M 640 0 L 1080 0 L 1080 1920 L 440 1920 Z" /></clipPath></defs>
      <g clipPath="url(#ccL)"><g transform="translate(-190 330) scale(0.75)"><Site s={{ palisade: 1 }} t={0} /></g></g>
      <g clipPath="url(#ccR)"><rect width={1080} height={700} fill="#7cb8e8" /><g transform="translate(534 610) scale(0.48)"><Site s={FULL} t={0} /></g></g>
    </g>}
    charLeft={<div style={{ position: "absolute", left: -40, top: 1080 }}><Builder pose="log" mood="neutral" height={720} /></div>}
    charRight={<div style={{ position: "absolute", left: 600, top: 1120 }}><Builder pose="point" mood="smile" height={680} /></div>}
  />
);
