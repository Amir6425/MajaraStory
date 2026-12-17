import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_EN, FONT_TYPE } from "../fonts";
import { Saddam } from "../characters/Saddam";
import { Hitler } from "../characters/HitlerCast";
import { Ceausescu } from "../characters/RomaniaCast";
import { Place } from "../v01/props";
import { Gaddafi } from "../characters/Gaddafi";

// Brand kit for the English YouTube channel "The Clipped History": logo (800x800), banner (2560x1440, all
// key content inside YouTube's 1546x423 safe area), watermark (300x300, transparent).
// Idea: a newspaper clipping cut out with pinking shears, held by a red paper clip — "clipped" history.
export const CH = { ink: "#14161b", ink2: "#22262e", paper: "#f2e7cc", paper2: "#e3d3ae", red: "#d8322a", gold: "#ffcc33", text: "#1c1712" };

// zig-zag (pinking-shear) outline of a w x h clipping centred on 0,0
const pinked = (w: number, h: number, step = 18, d = 6) => {
  const pts: string[] = [];
  const nx = Math.round(w / step), ny = Math.round(h / step);
  for (let i = 0; i <= nx; i++) pts.push(`${-w / 2 + (i * w) / nx} ${-h / 2 + (i % 2 ? d : 0)}`);
  for (let i = 1; i <= ny; i++) pts.push(`${w / 2 - (i % 2 ? d : 0)} ${-h / 2 + (i * h) / ny}`);
  for (let i = 1; i <= nx; i++) pts.push(`${w / 2 - (i * w) / nx} ${h / 2 - (i % 2 ? d : 0)}`);
  for (let i = 1; i < ny; i++) pts.push(`${-w / 2 + (i % 2 ? d : 0)} ${h / 2 - (i * h) / ny}`);
  return "M " + pts.join(" L ") + " Z";
};
// a red paper clip, upright, top at 0,0
export const PaperClip: React.FC<{ s?: number; c?: string }> = ({ s = 1, c = CH.red }) => (
  <g transform={`scale(${s})`}>
    <path d="M 14 120 V 22 C 14 4 46 4 46 22 V 140 C 46 166 -2 166 -2 140 V 40 C -2 28 30 28 30 40 V 112" fill="none" stroke="#000" strokeOpacity={0.35} strokeWidth={13} strokeLinecap="round" transform="translate(4 5)" />
    <path d="M 14 120 V 22 C 14 4 46 4 46 22 V 140 C 46 166 -2 166 -2 140 V 40 C -2 28 30 28 30 40 V 112" fill="none" stroke={c} strokeWidth={11} strokeLinecap="round" />
    <path d="M 18 110 V 24 C 18 12 30 10 36 18" fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={3} strokeLinecap="round" />
  </g>
);
// the clipping with the stacked wordmark; used by the logo and the watermark
export const Mark: React.FC<{ s?: number; full?: boolean }> = ({ s = 1, full = true }) => (
  <g transform={`scale(${s})`}>
    <g transform="rotate(-4)">
      <path d={pinked(430, 330)} fill="#000" opacity={0.35} transform="translate(10 14)" />
      <path d={pinked(430, 330)} fill={CH.paper} />
      <path d={pinked(400, 300, 18, 0)} fill="none" stroke={CH.paper2} strokeWidth={3} />
      {full ? (
        <g fontFamily={FONT_EN} textAnchor="middle" fill={CH.text}>
          <text x={0} y={-62} fontSize={50} letterSpacing={18}>THE</text>
          <text x={0} y={44} fontSize={110} letterSpacing={1}>CLIPPED</text>
          <rect x={-150} y={64} width={300} height={7} fill={CH.red} />
          <text x={0} y={128} fontSize={54} letterSpacing={14}>HISTORY</text>
        </g>
      ) : (
        <text x={0} y={70} textAnchor="middle" fontFamily={FONT_EN} fontSize={200} fill={CH.text} letterSpacing={4}>TCH</text>
      )}
    </g>
    <g transform="translate(-178 -250) rotate(-10)"><PaperClip s={1.05} /></g>
  </g>
);

export const CHLogo: React.FC = () => (
  <AbsoluteFill style={{ background: CH.ink }}>
    <svg viewBox="0 0 800 800" width={800} height={800}>
      <defs><radialGradient id="lg" cx="0.5" cy="0.45" r="0.6"><stop offset="0" stopColor="#2c313b" /><stop offset="1" stopColor={CH.ink} /></radialGradient></defs>
      <rect width={800} height={800} fill="url(#lg)" />
      <circle cx={400} cy={400} r={372} fill="none" stroke={CH.gold} strokeWidth={6} opacity={0.85} />
      <g transform="translate(400 420)"><Mark s={1.18} /></g>
    </svg>
  </AbsoluteFill>
);

export const CHWatermark: React.FC = () => (
  <AbsoluteFill style={{ background: "transparent" }}>
    <svg viewBox="0 0 300 300" width={300} height={300}>
      <circle cx={150} cy={150} r={146} fill={CH.ink} opacity={0.82} />
      <circle cx={150} cy={150} r={140} fill="none" stroke={CH.gold} strokeWidth={4} />
      <g transform="translate(150 160)"><Mark s={0.45} /></g>
    </svg>
  </AbsoluteFill>
);

// a sepia photo clipping (head and shoulders) with a typed caption, held by a paper clip
const Photo: React.FC<{ x: number; y: number; rot: number; cap: string; id: string; dim?: boolean; children: React.ReactNode }> = ({ x, y, rot, cap, id, dim, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={dim ? 0.55 : 1}>
    <path d={pinked(250, 310, 16, 5)} fill="#000" opacity={0.4} transform="translate(10 14)" />
    <path d={pinked(250, 310, 16, 5)} fill={CH.paper} />
    <defs><clipPath id={id}><rect x={-105} y={-130} width={210} height={210} /></clipPath></defs>
    <rect x={-105} y={-130} width={210} height={210} fill="#b9a789" />
    <g clipPath={`url(#${id})`} style={{ filter: "sepia(0.85) contrast(1.05)" }}>{children}</g>
    <rect x={-105} y={-130} width={210} height={210} fill="none" stroke="#6b5a3a" strokeWidth={3} />
    <text x={0} y={122} textAnchor="middle" fontFamily={FONT_TYPE} fontSize={26} fill={CH.text}>{cap}</text>
    <g transform="translate(40 -178) rotate(6)"><PaperClip s={0.62} /></g>
  </g>
);

// banner: the wordmark centred in the safe area between two clippings; two more clippings outside it show on
// wide screens only (TV / desktop), so nothing important is lost on phones
export const CHBanner: React.FC = () => (
  <AbsoluteFill style={{ background: CH.ink }}>
    <svg viewBox="0 0 2560 1440" width={2560} height={1440}>
      <defs>
        <radialGradient id="bg2" cx="0.5" cy="0.5" r="0.65"><stop offset="0" stopColor="#2b3039" /><stop offset="1" stopColor="#0c0e12" /></radialGradient>
        <filter id="gr2"><feTurbulence type="fractalNoise" baseFrequency={0.9} numOctaves={2} seed={3} /><feColorMatrix type="saturate" values="0" /></filter>
      </defs>
      <rect width={2560} height={1440} fill="url(#bg2)" />
      <path d="M 0 1000 H 2560" stroke={CH.gold} strokeWidth={3} opacity={0.16} />
      {[1789, 1914, 1945, 1989, 2003].map((y, i) => (
        <g key={y} transform={`translate(${210 + i * 535} 1000)`} opacity={0.2}>
          <circle r={9} fill={CH.gold} /><text y={52} textAnchor="middle" fontFamily={FONT_TYPE} fontSize={34} fill={CH.gold}>{y}</text>
        </g>
      ))}
      <rect width={2560} height={1440} filter="url(#gr2)" opacity={0.06} />
      <Photo x={250} y={735} rot={-5} cap="LIBYA · 2011" id="p0" dim><Place x={0} y={215} h={420}><Gaddafi variant="uniform" mood="neutral" height={420} /></Place></Photo>
      <Photo x={650} y={722} rot={-6} cap="IRAQ · 2003" id="p1"><Place x={0} y={215} h={420}><Saddam variant="uniform" mood="stern" height={420} /></Place></Photo>
      <Photo x={1910} y={728} rot={5} cap="BERLIN · 1945" id="p2"><Place x={0} y={210} h={420}><Hitler variant="leader" mood="neutral" height={420} /></Place></Photo>
      <Photo x={2310} y={738} rot={4} cap="ROMANIA · 1989" id="p3" dim><Place x={0} y={210} h={420}><Ceausescu variant="leader" mood="stern" height={420} /></Place></Photo>
      <g textAnchor="middle">
        <text x={1280} y={640} fontFamily={FONT_EN} fontSize={46} fill={CH.gold} letterSpacing={22}>THE</text>
        <text x={1280} y={790} fontFamily={FONT_EN} fontSize={116} fill="#fff" letterSpacing={4}>CLIPPED HISTORY</text>
        <rect x={1220} y={820} width={120} height={8} fill={CH.red} />
        <text x={1280} y={892} fontFamily={FONT_TYPE} fontSize={36} fill="#d9d2c0">The real stories behind history&apos;s famous names</text>
      </g>
    </svg>
  </AbsoluteFill>
);
