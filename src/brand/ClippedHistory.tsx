import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_EN, FONT_TYPE } from "../fonts";

// Brand kit for the English YouTube channel "The Clipped History" — stories of history's people AND events.
// Logo (800x800), banner (2560x1440, key content inside YouTube's 1546x423 safe area), watermark (300x300,
// transparent). No recognisable people anywhere.
// Idea: history as a strip of newspaper clippings cut along a dashed line. The mark is an hourglass printed on
// a clipping whose corner has just been snipped off by a pair of scissors — "a clip of time".
export const CH = { ink: "#14161b", paper: "#f2e7cc", paper2: "#ddcca4", red: "#d8322a", gold: "#e8b84a", text: "#1c1712" };

const pinked = (w: number, h: number, step = 18, d = 6) => {
  const pts: string[] = [];
  const nx = Math.round(w / step), ny = Math.round(h / step);
  for (let i = 0; i <= nx; i++) pts.push(`${-w / 2 + (i * w) / nx} ${-h / 2 + (i % 2 ? d : 0)}`);
  for (let i = 1; i <= ny; i++) pts.push(`${w / 2 - (i % 2 ? d : 0)} ${-h / 2 + (i * h) / ny}`);
  for (let i = 1; i <= nx; i++) pts.push(`${w / 2 - (i * w) / nx} ${h / 2 - (i % 2 ? d : 0)}`);
  for (let i = 1; i < ny; i++) pts.push(`${-w / 2 + (i % 2 ? d : 0)} ${h / 2 - (i * h) / ny}`);
  return "M " + pts.join(" L ") + " Z";
};
// small open scissors, blades pointing to +x
export const Scissors: React.FC<{ s?: number; c?: string }> = ({ s = 1, c = CH.red }) => (
  <g transform={`scale(${s})`}>
    <path d="M -6 -4 L 64 -22 L 66 -16 Z" fill="#c9ccd2" stroke="#1a1a1a" strokeWidth={2.5} strokeLinejoin="round" />
    <path d="M -6 4 L 64 22 L 66 16 Z" fill="#c9ccd2" stroke="#1a1a1a" strokeWidth={2.5} strokeLinejoin="round" />
    <circle cx={-26} cy={-16} r={14} fill="none" stroke={c} strokeWidth={8} />
    <circle cx={-26} cy={16} r={14} fill="none" stroke={c} strokeWidth={8} />
    <path d="M -14 -10 L -2 -3 M -14 10 L -2 3" stroke={c} strokeWidth={8} strokeLinecap="round" />
    <circle cx={0} cy={0} r={3.5} fill="#1a1a1a" />
  </g>
);
// an hourglass, centred, glass height 2*h
const Hourglass: React.FC<{ h?: number; ink?: string; sand?: string }> = ({ h = 100, ink = CH.text, sand = CH.gold }) => {
  const w = h * 0.62;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d={`M ${-w} ${-h} C ${-w} ${-h * 0.35} -10 -12 -8 0 C -10 12 ${-w} ${h * 0.35} ${-w} ${h} H ${w} C ${w} ${h * 0.35} 10 12 8 0 C 10 -12 ${w} ${-h * 0.35} ${w} ${-h} Z`} fill="#fbf6e8" stroke={ink} strokeWidth={9} />
      <path d={`M ${-w * 0.66} ${-h * 0.52} C ${-w * 0.46} ${-h * 0.22} -8 -10 0 -4 C 8 -10 ${w * 0.46} ${-h * 0.22} ${w * 0.66} ${-h * 0.52} Z`} fill={sand} />
      <path d={`M 0 -4 V ${h * 0.6}`} stroke={sand} strokeWidth={5} strokeDasharray="7 7" />
      <path d={`M ${-w * 0.86} ${h * 0.94} C ${-w * 0.5} ${h * 0.46} ${w * 0.5} ${h * 0.46} ${w * 0.86} ${h * 0.94} Z`} fill={sand} />
      <rect x={-w - 18} y={-h - 20} width={2 * w + 36} height={18} rx={6} fill={ink} />
      <rect x={-w - 18} y={h + 2} width={2 * w + 36} height={18} rx={6} fill={ink} />
    </g>
  );
};
// the mark: the hourglass clipping with its top-right corner snipped off (the corner drifts away), scissors at the cut
export const Mark: React.FC<{ s?: number }> = ({ s = 1 }) => {
  const W = 300, Hh = 360, c = 92; // c = size of the snipped corner
  const body = `M ${-W / 2 - 10} ${-Hh / 2 - 10} H ${W / 2 - c} L ${W / 2 + 10} ${-Hh / 2 + c + 10} V ${Hh / 2 + 10} H ${-W / 2 - 10} Z`;
  const corner = `M ${W / 2 - c} ${-Hh / 2 - 10} H ${W / 2 + 10} V ${-Hh / 2 + c + 10} Z`;
  return (
    <g transform={`scale(${s})`}>
      <defs>
        <clipPath id="mkBody"><path d={body} /></clipPath>
        <clipPath id="mkCorner"><path d={corner} /></clipPath>
      </defs>
      <g transform="rotate(-5)">
        <g clipPath="url(#mkBody)">
          <path d={pinked(W, Hh, 20, 7)} fill="#000" opacity={0.35} transform="translate(10 14)" />
          <path d={pinked(W, Hh, 20, 7)} fill={CH.paper} />
          <rect x={-W / 2 + 20} y={-Hh / 2 + 20} width={W - 40} height={Hh - 40} fill="none" stroke={CH.paper2} strokeWidth={3} />
        </g>
        <g transform="translate(-6 8)"><Hourglass h={112} /></g>
        <path d={`M ${W / 2 - c - 26} ${-Hh / 2 - 26} L ${W / 2 + 26} ${-Hh / 2 + c + 26}`} stroke={CH.text} strokeWidth={4} strokeDasharray="12 9" opacity={0.55} />
        <g transform="translate(24 -24) rotate(7)"><g clipPath="url(#mkCorner)"><path d={pinked(W, Hh, 20, 7)} fill={CH.paper} /></g></g>
        <g transform={`translate(${W / 2 + 92} ${-Hh / 2 + c + 92}) rotate(225)`}><Scissors s={1.55} /></g>
      </g>
    </g>
  );
};

// text set on a circle
const RingText: React.FC<{ r: number; text: string; size: number; fill: string; id: string; bottom?: boolean }> = ({ r, text, size, fill, id, bottom }) => (
  <g>
    <defs><path id={id} d={bottom ? `M ${-r} 0 A ${r} ${r} 0 0 0 ${r} 0` : `M ${-r} 0 A ${r} ${r} 0 0 1 ${r} 0`} /></defs>
    <text fontFamily={FONT_EN} fontSize={size} fill={fill} letterSpacing={size * 0.34}>
      <textPath href={`#${id}`} startOffset="50%" textAnchor="middle">{text}</textPath>
    </text>
  </g>
);

export const CHLogo: React.FC = () => (
  <AbsoluteFill style={{ background: CH.ink }}>
    <svg viewBox="0 0 800 800" width={800} height={800}>
      <defs><radialGradient id="lg" cx="0.5" cy="0.45" r="0.6"><stop offset="0" stopColor="#2c313b" /><stop offset="1" stopColor={CH.ink} /></radialGradient></defs>
      <rect width={800} height={800} fill="url(#lg)" />
      <g transform="translate(400 400)">
        <circle r={356} fill="none" stroke={CH.gold} strokeWidth={5} />
        <circle r={262} fill="none" stroke={CH.gold} strokeWidth={3} opacity={0.6} />
        <RingText r={290} text="THE CLIPPED HISTORY" size={54} fill="#f4ead2" id="rt1" />
        <RingText r={330} text="PEOPLE · EVENTS · STORIES" size={30} fill={CH.gold} id="rt2" bottom />
        {[-1, 1].map((k) => <circle key={k} cx={k * 309} cy={0} r={8} fill={CH.red} />)}
        <g transform="translate(-10 18)"><Mark s={0.98} /></g>
      </g>
    </svg>
  </AbsoluteFill>
);

export const CHWatermark: React.FC = () => (
  <AbsoluteFill style={{ background: "transparent" }}>
    <svg viewBox="0 0 300 300" width={300} height={300}>
      <g transform="translate(122 168)"><Mark s={0.52} /></g>
    </svg>
  </AbsoluteFill>
);

// line icons of eras and events (no people), drawn in ink on a clipping
const ICONS: Record<string, React.ReactNode> = {
  pyramid: <g><path d="M -70 50 L 0 -50 L 70 50 Z M 0 -50 L 14 50" /><path d="M -90 50 H 90" /></g>,
  temple: <g><path d="M -70 -30 L 0 -62 L 70 -30 Z M -66 -30 H 66 V -20 H -66 Z M -66 46 H 66 M -74 56 H 74" />{[-50, -18, 18, 50].map((x) => <path key={x} d={`M ${x} -18 V 44`} />)}</g>,
  castle: <g><path d="M -60 56 V -20 H -40 V -36 H -24 V -20 H -8 V -36 H 8 V -20 H 24 V -36 H 40 V -20 H 60 V 56 Z M -14 56 V 22 C -14 4 14 4 14 22 V 56" /><path d="M 0 -36 V -64 L 22 -56 L 0 -48" /></g>,
  ship: <g><path d="M -70 30 H 70 L 50 56 H -50 Z M 0 30 V -64 M -6 -56 C -46 -36 -46 6 -6 20 Z M 6 -50 C 40 -30 40 0 6 16 Z" /></g>,
  crown: <g><path d="M -60 40 L -70 -30 L -30 4 L 0 -48 L 30 4 L 70 -30 L 60 40 Z M -60 54 H 60" /></g>,
  cannon: <g><path d="M -64 10 L 46 -30 L 54 -10 L -56 30 Z" /><circle cx={-16} cy={34} r={24} /><circle cx={-16} cy={34} r={5} /></g>,
  plane: <g><path d="M -70 0 H 60 C 74 0 74 12 60 12 H -70 Z M -10 0 L -36 -50 H -20 L 20 0 M -10 12 L -36 60 H -20 L 20 12 M -64 0 L -76 -24 H -66 L -50 0" /></g>,
  rocket: <g><path d="M 0 -66 C 26 -40 26 10 18 34 H -18 C -26 10 -26 -40 0 -66 Z M -18 14 L -36 44 L -14 36 M 18 14 L 36 44 L 14 36 M -8 34 L 0 58 L 8 34" /><circle cx={0} cy={-18} r={10} /></g>,
};
const Clip: React.FC<{ x: number; y: number; rot: number; icon: string; year: string; o?: number }> = ({ x, y, rot, icon, year, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o}>
    <path d={pinked(220, 260, 16, 5)} fill="#000" opacity={0.4} transform="translate(9 12)" />
    <path d={pinked(220, 260, 16, 5)} fill={CH.paper} />
    <rect x={-90} y={-110} width={180} height={170} fill="none" stroke={CH.paper2} strokeWidth={3} />
    <g transform="translate(0 -24)" fill="none" stroke={CH.text} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">{ICONS[icon]}</g>
    <text x={0} y={102} textAnchor="middle" fontFamily={FONT_TYPE} fontSize={32} fill={CH.text}>{year}</text>
  </g>
);

export const CHBanner: React.FC = () => {
  // a strip of clippings along a dashed cut line; the two inner ones sit inside the safe area, the rest show on
  // wide screens only
  const strip: [number, string, string, number, number][] = [
    [-20, "pyramid", "2560 BC", 0.35, 4], [210, "temple", "432 BC", 0.5, -4], [430, "castle", "1066", 0.7, 3], [620, "ship", "1492", 1, -5],
    [1940, "cannon", "1815", 1, 4], [2160, "plane", "1903", 0.7, -3], [2370, "crown", "1953", 0.5, 4], [2590, "rocket", "1969", 0.35, -4],
  ];
  return (
    <AbsoluteFill style={{ background: CH.ink }}>
      <svg viewBox="0 0 2560 1440" width={2560} height={1440}>
        <defs>
          <radialGradient id="bg3" cx="0.5" cy="0.5" r="0.62"><stop offset="0" stopColor="#2c313a" /><stop offset="1" stopColor="#0b0d11" /></radialGradient>
          <filter id="gr3"><feTurbulence type="fractalNoise" baseFrequency={0.9} numOctaves={2} seed={5} /><feColorMatrix type="saturate" values="0" /></filter>
        </defs>
        <rect width={2560} height={1440} fill="url(#bg3)" />
        <rect width={2560} height={1440} filter="url(#gr3)" opacity={0.05} />
        <path d="M 0 720 H 700 M 1850 720 H 2560" stroke={CH.gold} strokeWidth={4} strokeDasharray="22 16" opacity={0.4} />
        {strip.map(([x, icon, year, o, r], i) => <Clip key={i} x={x} y={720} rot={r} icon={icon} year={year} o={o} />)}
        <g transform="translate(755 720)"><Scissors s={0.9} c={CH.red} /></g>
        <g textAnchor="middle">
          <text x={1280} y={650} fontFamily={FONT_EN} fontSize={40} fill={CH.gold} letterSpacing={24}>THE</text>
          <text x={1280} y={782} fontFamily={FONT_EN} fontSize={104} fill="#fff" letterSpacing={6}>CLIPPED HISTORY</text>
          <text x={1280} y={840} fontFamily={FONT_TYPE} fontSize={34} fill="#d9d2c0">The people and events that shaped the world</text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
