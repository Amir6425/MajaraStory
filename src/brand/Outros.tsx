import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import { FONT_EN, FONT_NUM, FONT_TYPE } from "../fonts";
import { MajaraLogo } from "../v02/Video";

// Ready-made endings, so they never have to be rebuilt.
// OutroFa / OutroInsta: Persian "follow" line (public/vo-common/follow-insta.mp3) and the MajaraStory end card.
// OutroYTEn: English "subscribe" line (public/vo-common/subscribe-en.mp3, Christian voice) and The Clipped History subscribe card.
const FPS = 30;
const ease = Easing.bezier(0.25, 0.1, 0.25, 1);
const k = (t: number, a: number, b: number, v0: number, v1: number) =>
  interpolate(t, [a, b], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
const pop = (t: number, a: number) => (t < a ? 0 : interpolate(t - a, [0, 0.14, 0.24], [1.5, 0.94, 1], { extrapolateRight: "clamp" }));

export const OUTRO_INSTA_FRAMES = 150; // 5 s; the voice is 3.71 s
export const OUTRO_YT_FA_FRAMES = 165; // 5.5 s; «برای دیدنِ ویدیوهای باحالِ تاریخی، کانالِ ما رو سابسکرایب کنید.» is 4.25 s
// yt: Persian YouTube (Raze.Dastan logo, red subscribe button, public/vo-common/subscribe-fa.mp3)
export const OutroFa: React.FC<{ withAudio?: boolean; yt?: boolean }> = ({ withAudio = true, yt = false }) => {
  const t = useCurrentFrame() / FPS;
  const tFollow = yt ? 3.02 : 2.96; // «سابسکرایب» / «فالو»
  const press = t > tFollow - 0.1 && t < tFollow + 0.2;
  const done = t > tFollow + 0.05;
  const hx = k(t, tFollow - 0.6, tFollow - 0.1, 820, 600), hy = k(t, tFollow - 0.6, tFollow - 0.1, 1560, 1430);
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="oiBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b1524" /><stop offset="1" stopColor="#0f0c14" /></linearGradient>
          <linearGradient id="oiBtn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f58529" /><stop offset="0.5" stopColor="#dd2a7b" /><stop offset="1" stopColor="#8134af" /></linearGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#oiBg)" />
        <ellipse cx={540} cy={760} rx={560} ry={420} fill="#2a2136" opacity={k(t, 0, 0.5, 0, 0.7)} />
        {yt ? (
          <g transform={`translate(540 620) scale(${pop(t, 0.05)})`}>
            <clipPath id="ofLogo"><rect x={-200} y={-200} width={400} height={400} rx={52} /></clipPath>
            <rect x={-205} y={-205} width={410} height={410} rx={56} fill="#050505" stroke="#7a1a14" strokeWidth={7} />
            <g clipPath="url(#ofLogo)"><image href={staticFile("brand/raze-logo.png")} x={-200} y={-200} width={400} height={400} /></g>
          </g>
        ) : <g transform={`translate(540 620) scale(${pop(t, 0.05)})`}><MajaraLogo s={0.5} /></g>}
        <text x={540} y={940} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={76} letterSpacing={1} fill="#F4EAD5" opacity={k(t, 0.2, 0.6, 0, 1)}>{yt ? "Raze.Dastan" : "MajaraStory"}</text>
        <text x={540} y={1150} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={46} fill="#d8c8c0" opacity={k(t, 0.5, 0.9, 0, 1)}>داستان‌های واقعی تاریخ</text>
        <g transform={`translate(540 1430) scale(${pop(t, 0.8) * (press ? 0.92 : 1)})`}>
          <rect x={-220} y={-54} width={440} height={108} rx={yt ? 22 : 54} fill={done ? "#3a3445" : yt ? "#e01e1e" : "url(#oiBtn)"} />
          {yt && !done && <path d="M -165 -22 L -165 22 L -128 0 Z" fill="#fff" />}
          <text x={yt && !done ? 22 : 0} y={18} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={48} fill="#fff">{yt ? (done ? "سابسکرایب شد" : "سابسکرایب") : done ? "فالو شد" : "فالو کنید"}</text>
        </g>
        {t > tFollow - 0.6 && t < tFollow + 1.4 && (
          <g transform={`translate(${hx} ${hy})`}>
            {press && <circle r={38} fill="#fff" opacity={0.35} />}
            <path d="M 0 0 L 34 70 L 12 62 L 2 88 L -10 83 L 0 57 L -22 62 Z" fill="#fff" stroke="#111" strokeWidth={4} strokeLinejoin="round" />
          </g>
        )}
      </svg>
      {withAudio && <Audio src={staticFile(yt ? "vo-common/subscribe-fa.mp3" : "vo-common/follow-insta.mp3")} />}
    </AbsoluteFill>
  );
};

export const OutroInsta: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => <OutroFa withAudio={withAudio} />;
export const OutroYTFa: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => <OutroFa withAudio={withAudio} yt />;

const YtIcon: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <svg width={68 * s} height={48 * s} viewBox="0 0 68 48"><rect x={0} y={0} width={68} height={48} rx={13} fill="#ff0000" /><path d="M 27 14 L 46 24 L 27 34 Z" fill="#fff" /></svg>
);
export const OUTRO_YT_EN_FRAMES = 135; // 4.5 s; the voice ("For more history videos, subscribe to our channel.") is 3.32 s
export const OutroYTEn: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => {
  const t = useCurrentFrame() / FPS;
  const wSub = 1.537; // "subscribe"
  const inK = k(t, 0, 0.4, 0, 1);
  const click = t >= wSub + 0.25;
  const press = interpolate(t, [wSub + 0.15, wSub + 0.25, wSub + 0.4], [1, 0.9, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const hx = k(t, wSub - 0.5, wSub + 0.2, 900, 470), hy = k(t, wSub - 0.5, wSub + 0.2, 1700, 1190);
  const bell = click ? Math.sin((t - wSub - 0.3) * 30) * 18 * Math.max(0, 1 - (t - wSub - 0.3) * 1.5) : 0;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 42%, #2a2e36 0%, #121418 60%, #08090b 100%)", alignItems: "center" }}>
      <div style={{ position: "absolute", top: 520, transform: `scale(${0.6 + 0.4 * inK})`, opacity: inK, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ width: 300, height: 300, borderRadius: 150, background: "#1d2026", border: "8px solid #ff0000", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 80px rgba(255,0,0,0.35)" }}>
          <YtIcon s={2.9} />
        </div>
        <div style={{ marginTop: 50, fontFamily: FONT_EN, fontSize: 84, color: "#fff", letterSpacing: 1 }}>TheClippedHistory</div>
        <div style={{ marginTop: 6, fontFamily: FONT_TYPE, fontSize: 38, color: "#b8bcc4" }}>@TheClippedHistory · History in minutes</div>
        <div style={{ marginTop: 70, display: "flex", alignItems: "center", gap: 26, transform: `scale(${press})` }}>
          <div style={{ fontFamily: FONT_EN, fontSize: 64, letterSpacing: 2, padding: "22px 64px", borderRadius: 60, color: click ? "#d8d8d8" : "#fff", background: click ? "#3a3d44" : "#ff0000",
            boxShadow: click ? "none" : "0 8px 30px rgba(255,0,0,0.45)" }}>{click ? "SUBSCRIBED" : "SUBSCRIBE"}</div>
          <svg width={86} height={86} viewBox="0 0 40 40" style={{ transform: `rotate(${bell}deg)`, opacity: click ? 1 : 0.35 }}>
            <path d="M 20 5 C 13 5 10 10 10 16 V 24 L 6 29 H 34 L 30 24 V 16 C 30 10 27 5 20 5 Z" fill="#fff" /><circle cx={20} cy={33} r={4} fill="#fff" />
          </svg>
        </div>
      </div>
      <svg width={120} height={140} viewBox="0 0 60 70" style={{ position: "absolute", left: hx, top: hy, opacity: t > wSub - 0.5 && t < wSub + 1.6 ? 1 : 0 }}>
        <path d="M 18 4 C 18 0 26 0 26 4 V 30 C 26 26 34 26 34 30 C 34 26 42 26 42 31 C 42 27 50 27 50 32 V 50 C 50 62 42 68 32 68 C 22 68 16 62 10 52 L 4 40 C 2 36 8 32 12 36 L 18 44 Z" fill="#fff" stroke="#000" strokeWidth={3} strokeLinejoin="round" />
      </svg>
      {withAudio && <Audio src={staticFile("vo-common/subscribe-en.mp3")} />}
    </AbsoluteFill>
  );
};
