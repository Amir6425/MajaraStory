import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { Saddam } from "../characters/Saddam";
import { Bashar } from "../characters/SyriaCast";
import { Gaddafi } from "../characters/Gaddafi";

// Persian YouTube ending (Raze.Dastan), third version: same card as v2 with its own line (public/vo-common/subscribe-fa-v2.mp3, Peyman):
// «برای دیدنِ داستان‌های ناگفته‌ی تاریخی، کانالِ ما رو سابسکرایب کنید.» The button is tapped on «سابسکرایب» (3.78 s).
const FPS = 30;
const ease = Easing.bezier(0.25, 0.1, 0.25, 1);
const k = (t: number, a: number, b: number, v0: number, v1: number) =>
  interpolate(t, [a, b], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
const pop = (t: number, a: number) => (t < a ? 0 : interpolate(t - a, [0, 0.14, 0.24], [1.5, 0.94, 1], { extrapolateRight: "clamp" }));

export const OUTRO_YT_FA_V3_FRAMES = 171; // 5.7 s; the voice is 4.6 s
export const OutroYTFaV3: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const tF = 3.78; // «سابسکرایب»
  const press = t > tF - 0.1 && t < tF + 0.2;
  const done = t > tF + 0.05;
  const hx = k(t, tF - 0.6, tF - 0.1, 820, 600), hy = k(t, tF - 0.6, tF - 0.1, 1560, 1430);
  const blink = (o: number) => ((t + o) % 2.6 < 0.12 ? 1 : 0);
  const rise = (a: number) => k(t, a, a + 0.45, 120, 0);
  const op = (a: number) => k(t, a, a + 0.3, 0, 1);
  const At: React.FC<{ x: number; y: number; h: number; children: React.ReactNode }> = ({ x, y, h, children }) => <g transform={`translate(${x - h / 4} ${y - h})`}>{children}</g>;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="iv2Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b1524" /><stop offset="1" stopColor="#0f0c14" /></linearGradient>
          <linearGradient id="iv2Fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c0808" stopOpacity="0" /><stop offset="1" stopColor="#0c0808" stopOpacity="1" /></linearGradient>
          <clipPath id="iv2Raze"><circle r={112} /></clipPath>
          <clipPath id="iv2Clip"><rect x={0} y={0} width={1080} height={1320} /></clipPath>
        </defs>
        <rect width={1080} height={1920} fill="url(#iv2Bg)" />
        <ellipse cx={540} cy={1000} rx={560} ry={380} fill="#2a2136" opacity={k(t, 0, 0.5, 0, 0.7)} />
        <g transform={`translate(540 380) scale(${pop(t, 0.05)})`}>
          <circle r={112} fill="#15111c" />
          <g clipPath="url(#iv2Raze)"><image href={staticFile("brand/raze-logo.png")} x={-112} y={-112} width={224} height={224} /></g>
        </g>
        <text x={540} y={590} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={58} letterSpacing={1} fill="#F4EAD5" opacity={k(t, 0.2, 0.6, 0, 1)}>Raze.Dastan</text>
        <g clipPath="url(#iv2Clip)">
          <g opacity={op(0.45)} transform={`translate(0 ${rise(0.45)})`}><At x={225} y={1500} h={840}><Saddam variant="uniform" mood="neutral" blink={blink(1)} height={840} /></At></g>
          <g opacity={op(0.7)} transform={`translate(0 ${rise(0.7)})`}><At x={855} y={1500} h={840}><Bashar variant="power" mood="neutral" blink={blink(3)} height={840} /></At></g>
          <g opacity={op(0.6)} transform={`translate(0 ${rise(0.6)})`}><At x={540} y={1530} h={880}><Gaddafi variant="old" mood="neutral" blink={blink(2)} height={880} /></At></g>
          <rect x={0} y={1180} width={1080} height={140} fill="url(#iv2Fade)" />
        </g>
        <rect x={0} y={1320} width={1080} height={600} fill="#0c0808" />
        <text x={540} y={1400} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={42} fill="#d8c8c0" opacity={k(t, 1.1, 1.5, 0, 1)}>داستان‌های ناگفته‌ی تاریخ</text>
        <g transform={`translate(540 1500) scale(${pop(t, 1.4) * (press ? 0.92 : 1)})`}>
          <rect x={-200} y={-48} width={400} height={96} rx={20} fill={done ? "#3a3445" : "#e01e1e"} />
          {!done && <path d="M -150 -20 L -150 20 L -116 0 Z" fill="#fff" />}
          <text x={done ? 0 : 20} y={16} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={44} fill="#fff">{done ? "سابسکرایب شد" : "سابسکرایب"}</text>
        </g>
        {t > tF - 0.6 && t < tF + 1.4 && (
          <g transform={`translate(${hx} ${hy + 70})`}>
            {press && <circle r={38} fill="#fff" opacity={0.35} />}
            <path d="M 0 0 L 34 70 L 12 62 L 2 88 L -10 83 L 0 57 L -22 62 Z" fill="#fff" stroke="#111" strokeWidth={4} strokeLinejoin="round" />
          </g>
        )}
      </svg>
      <Audio src={staticFile("vo-common/subscribe-fa-v2.mp3")} />
    </AbsoluteFill>
  );
};
