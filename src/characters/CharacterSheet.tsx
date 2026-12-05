import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { FONT_TEXT } from "../fonts";
import { Saddam, SaddamMood, SaddamVariant } from "./Saddam";

// Character sheet: the four Saddam variants side by side, with blink / talk / wave so the rig can be checked in motion.
const items: { v: SaddamVariant; mood: SaddamMood; label: string }[] = [
  { v: "young", mood: "neutral", label: "جوان · ۱۹۵۹" },
  { v: "uniform", mood: "stern", label: "لباس نظامی" },
  { v: "suit", mood: "smug", label: "کت‌وشلوار" },
  { v: "captured", mood: "neutral", label: "دستگیری · ۲۰۰۳" },
];

export const CharacterSheet: React.FC = () => {
  const f = useCurrentFrame();
  const blink = f % 90 < 5 ? 1 - Math.abs(f % 90 - 2.5) / 2.5 : 0;
  const talk = f > 30 && f < 90 ? (Math.sin(f * 0.9) + 1) / 2 : 0;
  const wave = interpolate(f, [100, 115, 135, 150], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg,#e9dcc3,#cdb995)", flexDirection: "row", justifyContent: "space-around", alignItems: "flex-end", padding: 60 }}>
      {items.map((it, i) => (
        <div key={it.v} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Saddam variant={it.v} mood={it.mood} blink={blink} talk={i === 1 ? talk : 0} wave={i === 2 ? wave : 0} height={760} />
          <div style={{ fontFamily: FONT_TEXT, fontSize: 40, direction: "rtl", color: "#2b1d12", marginTop: 10 }}>{it.label}</div>
        </div>
      ))}
    </AbsoluteFill>
  );
};

export const SaddamCloseup: React.FC<{ variant: SaddamVariant; mood: SaddamMood }> = ({ variant, mood }) => (
  <AbsoluteFill style={{ background: "#d9c7a5", justifyContent: "flex-start", alignItems: "center", paddingTop: 40 }}>
    <Saddam variant={variant} mood={mood} height={2000} />
  </AbsoluteFill>
);
