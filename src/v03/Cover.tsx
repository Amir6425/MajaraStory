import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_NUM } from "../fonts";
import { Gaddafi } from "../characters/Gaddafi";
import { LibyaFlag } from "../characters/LibyaCast";

// Instagram cover for V03 (1080x1920): the Colonel in power (left, green) vs. the man in the drain pipe (right, sand).
// Everything that matters sits inside the 4:5 grid crop (y 285–1635).
export const V03Cover: React.FC = () => (
  <AbsoluteFill style={{ background: "#0c0a10", overflow: "hidden" }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="c3L" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#04140a" /><stop offset="0.55" stopColor="#0f4a22" /><stop offset="1" stopColor="#1f8a3a" />
        </linearGradient>
        <linearGradient id="c3R" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a120a" /><stop offset="0.55" stopColor="#6a4a26" /><stop offset="1" stopColor="#c49a5a" />
        </linearGradient>
        <clipPath id="c3Rclip"><path d="M 640 0 L 1080 0 L 1080 1920 L 440 1920 Z" /></clipPath>
        <clipPath id="c3Pipe"><circle cx={790} cy={1190} r={262} /></clipPath>
      </defs>
      <rect width={1080} height={1920} fill="url(#c3L)" />
      {/* rays behind the leader */}
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M 300 1050 L ${300 + Math.cos(i * 0.45) * 1600} ${1050 + Math.sin(i * 0.45) * 1600}`} stroke="#39c060" strokeWidth={110} opacity={0.08} />)}
      <g transform="translate(-40 610) rotate(-6)" opacity={0.55}><LibyaFlag w={600} t={0.4} kind="green" pole={false} /></g>
      {/* the sand side with the concrete pipe */}
      <path d="M 640 0 L 1080 0 L 1080 1920 L 440 1920 Z" fill="url(#c3R)" />
      <g clipPath="url(#c3Rclip)">
        {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={460 + (i * 157) % 640} cy={300 + (i * 211) % 1600} r={6 + (i % 4) * 5} fill="#000" opacity={0.08} />)}
        <circle cx={790} cy={1190} r={340} fill="#a39d92" stroke="#1d1512" strokeWidth={12} />
        {Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2; return <circle key={i} cx={790 + Math.cos(a) * 302} cy={1190 + Math.sin(a) * 302} r={6 + (i % 3) * 3} fill="#857f74" />; })}
        <circle cx={790} cy={1190} r={266} fill="#100c0a" stroke="#7d776c" strokeWidth={10} />
      </g>
      <g clipPath="url(#c3Pipe)">
        <circle cx={790} cy={1190} r={262} fill="#100c0a" />
        <circle cx={790} cy={1190} r={170} fill="#070505" />
        <g transform="translate(518 790)"><Gaddafi variant="old" mood="scared" dirty look={-0.5} height={1090} /></g>
        <circle cx={790} cy={1190} r={262} fill="none" stroke="#000" strokeWidth={60} opacity={0.45} />
      </g>
      <path d="M 640 0 L 440 1920" stroke="#ffd36a" strokeWidth={10} opacity={0.9} />
      {Array.from({ length: 40 }, (_, i) => <circle key={`s${i}`} cx={(i * 263) % 1080} cy={300 + ((i * 397) % 1500)} r={2 + (i % 4)} fill="#fff" opacity={0.14} />)}
    </svg>

    <div style={{ position: "absolute", left: -150, top: 690 }}>
      <Gaddafi variant="uniform" mood="proud" glasses look={0.5} height={1440} />
    </div>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0) 32%, rgba(0,0,0,0) 76%, rgba(0,0,0,0.65) 100%)" }} />

    <div style={{ position: "absolute", top: 330, left: 0, right: 0, textAlign: "center", direction: "rtl", fontFamily: FONT_NUM,
      WebkitTextStroke: "14px #000", paintOrder: "stroke fill", lineHeight: 1.12, textShadow: "0 10px 0 rgba(0,0,0,0.45)" }}>
      <div style={{ fontSize: 112, color: "#fff" }}>قذافی چجوری</div>
      <div style={{ fontSize: 132, color: "#ffcc33" }}>از قدرت افتاد؟</div>
    </div>
    <div style={{ position: "absolute", bottom: 330, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ fontFamily: FONT_NUM, fontSize: 56, color: "#fff", background: "#e2372b", padding: "6px 36px", borderRadius: 18,
        border: "5px solid #000", direction: "rtl" }}>از کاخ تا لوله‌ی فاضلاب</div>
    </div>
  </AbsoluteFill>
);
