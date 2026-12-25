// Visual reference sheet for the explainer kit (composition "Explainer-Kit-Demo", 6 s). Not a video to publish.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SKIN_TO_GUT, TissueStack } from "./anatomy";
import { Arrow, Badge, Burst, C, Counter, Danger, fade, k, Lens, Mark, Meter, ScaleBar, SlowMo, Tag, Timer, Title, VsCard } from "./kit";

export const KIT_DEMO_FRAMES = 180;
export const KitDemo: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const depth = k(t, 1, 3, 0, 380);
  return (
    <AbsoluteFill style={{ background: "#cfe8f0" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <TissueStack y0={900} t={t} layers={SKIN_TO_GUT} channel={depth} cavity={k(t, 1.5, 2, 0, 1) * (1 - fade(t, 2, 2.6))} bleed={fade(t, 2.5, 4)} labels={1} vessel={1260} />
        <Arrow x1={540} y1={560} x2={540} y2={860} a={fade(t, 0.2, 0.8)} color={C.heat} />
        <Timer t={t} keys={[[0, 0], [6, 0.004]]} ms label="AFTER THE SHOT" />
        <Title text="CROSS-SECTION" a={fade(t, 0, 0.3)} />
        <Counter x={830} y={480} value={k(t, 0, 3, 360, 0)} unit="M/S" label="SPEED" a={fade(t, 0, 0.3)} />
        <Meter x={110} y={560} v={fade(t, 2, 5)} label="BLOOD LOSS" a={1} color={C.blood} h={300} />
        <Tag sx={540} sy={900 + depth} lx={820} ly={1500} text="WOUND CHANNEL" a={fade(t, 2, 2.3)} />
        <Lens id="d" x={830} y={760} r={120} a={fade(t, 3, 3.4)} px={560} py={1000} label="×200"><circle r={60} fill={C.fat} /></Lens>
        <ScaleBar x={60} y={1780} px={200} text="5 CM" a={1} />
        <Badge x={300} y={1600} text="TEMPORARY CAVITY" a={fade(t, 1.6, 1.9)} size={44} rot={0} />
        <Mark x={980} y={1780} ok a={fade(t, 4, 4.3)} />
        <Burst x={540} y={880} t={t} t0={1} text="IMPACT!" />
        <SlowMo a={fade(t, 0.5, 0.8)} factor="×10,000" />
        <VsCard x={540} y={1650} w={420} h={200} title="MOVIES" sub="FLY BACKWARDS" ok={false} a={fade(t, 4.5, 4.9)} />
        <Danger a={fade(t, 3, 4)} t={t} />
      </svg>
    </AbsoluteFill>
  );
};
