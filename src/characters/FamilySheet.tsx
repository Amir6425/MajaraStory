import React from "react";
import { AbsoluteFill } from "remotion";
import { BinLaden, Family } from "./BinLadenCast";

export const FamilySheet: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg,#e9e1cf,#d3c6aa)", flexDirection: "row", alignItems: "flex-end", padding: 20 }}>
    <BinLaden variant="student" height={600} />
    <Family kind="father" height={600} />
    <Family kind="mother" height={560} />
    <Family kind="kid" height={330} />
    <Family kind="sib" seed={1} height={340} />
    <Family kind="sib" seed={2} height={360} />
    <Family kind="sib" seed={3} height={350} />
  </AbsoluteFill>
);
