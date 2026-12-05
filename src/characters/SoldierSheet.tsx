import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { FONT_TEXT } from "../fonts";
import { Soldier, SoldierProps } from "./Soldier";

// Character sheet: US soldiers of Operation Red Dawn (night scene), with blink / talk / wave / weapon light.
const items: (SoldierProps & { label: string })[] = [
  { kind: "rifleman", skin: "light", mood: "stern", light: true, label: "تفنگدار لشکر ۴" },
  { kind: "rifleman", skin: "dark", mood: "neutral", nvgDown: true, label: "دید در شب" },
  { kind: "officer", skin: "tan", mood: "stern", label: "فرمانده · بی‌سیم" },
  { kind: "operator", skin: "light", mood: "neutral", nvgDown: true, label: "نیروی ویژه TF-121" },
  { kind: "rifleman", skin: "brown", mood: "smile", label: "«گرفتیمش!»" },
];

export const SoldierSheet: React.FC = () => {
  const f = useCurrentFrame();
  const blink = f % 80 < 5 ? 1 - Math.abs((f % 80) - 2.5) / 2.5 : 0;
  const talk = f > 20 && f < 80 ? (Math.sin(f * 0.9) + 1) / 2 : 0;
  const wave = interpolate(f, [90, 105, 130, 145], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 30%, #2d3a63, #121a33)", flexDirection: "row", justifyContent: "space-around", alignItems: "flex-end", padding: "60px 30px" }}>
      {items.map(({ label, ...p }, i) => (
        <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Soldier {...p} blink={blink} talk={i === 2 ? talk : 0} wave={i === 4 ? wave : 0} height={700} />
          <div style={{ fontFamily: FONT_TEXT, fontSize: 34, direction: "rtl", color: "#f1e6cf", marginTop: 10 }}>{label}</div>
        </div>
      ))}
    </AbsoluteFill>
  );
};
