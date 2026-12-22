import React from "react";
import { Juhayman, Pilgrim, Rebel, Soldier } from "../characters/MeccaCast";

// The Masjid al-Haram as it stood in November 1979 (after the first Saudi expansion of 1955–73):
//   * the Kaaba under its black kiswah: the gold hizam band of calligraphy two-thirds up, the qanadeel medallions
//     under it, the embroidered sitara over the raised golden door on the north-east wall near the east corner,
//     the Black Stone in its silver frame at the east corner, the marble shadharwan skirt at the foot,
//     the semicircular Hatim (Hijr Ismail) wall on the north-west side and the golden mizab on the roof;
//   * the Maqam Ibrahim in its small gilded-brass and crystal dome (1967) in front of the door;
//   * the white marble mataf; the Ottoman riwaq of pointed arches under rows of small grey domes;
//   * the two-storey Saudi building of buff stone around it, and its seven tall minarets (square base, octagonal
//     shaft, two balconies on muqarnas corbels, a slender top, a small dome and a gold crescent);
//   * the qabu (basements) under the Saudi building: long low corridors of square pillars;
//   * the bare hills of Mecca (Abu Qubays) crowded with houses.
// Everything is drawn in the house style (flat colour, dark ink outlines) on a 1080x1920 canvas per panel.

const INK = "#1d1512";
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// ------------------------------------------------------------------------------------------------ calligraphy band
// gold "thuluth-like" strokes: tall alifs, loops and sweeping baselines — read as script, not as real words
const calliPath = (x0: number, x1: number, y: number, h: number, seed = 0) => {
  let d = ""; let x = x0 + h * 0.3; let i = 0;
  while (x < x1 - h * 0.4) {
    const r = rnd(i + seed * 31); const w = h * (0.35 + r * 0.5);
    if (r < 0.28) d += `M ${x} ${y + h * 0.42} V ${y - h * 0.45} `; // alif
    else if (r < 0.52) d += `M ${x} ${y + h * 0.2} q ${w * 0.5} ${-h * 0.5} ${w} 0 q ${-w * 0.5} ${h * 0.3} ${-w} 0 `; // loop
    else if (r < 0.75) d += `M ${x} ${y + h * 0.35} C ${x + w * 0.3} ${y + h * 0.55} ${x + w} ${y + h * 0.5} ${x + w * 1.2} ${y + h * 0.05} `; // sweep
    else d += `M ${x} ${y - h * 0.1} q ${w * 0.3} ${-h * 0.25} ${w * 0.6} 0 M ${x + w * 0.3} ${y + h * 0.3} h 1 `; // hook + dot
    x += w + h * 0.15; i++;
  }
  return d;
};

// ------------------------------------------------------------------------------------------------ the Kaaba
// origin: bottom of the north-east (front) wall, centre. 1 unit ≈ 1/15 m (front wall 180u, height 202u).
export const Kaaba: React.FC<{ x: number; y: number; s?: number; detail?: number; open?: boolean; id?: string }> = ({ x, y, s = 1, detail = 1, id = "kb" }) => {
  const FW0 = -110, FW1 = 70, H = 202, DX = 80, DY = -26; // side face goes back to the right
  const front = `M ${FW0} 0 L ${FW1} 0 L ${FW1} ${-H} L ${FW0} ${-H} Z`;
  const side = `M ${FW1} 0 L ${FW1 + DX} ${DY} L ${FW1 + DX} ${DY - H} L ${FW1} ${-H} Z`;
  const top = `M ${FW0} ${-H} L ${FW1} ${-H} L ${FW1 + DX} ${DY - H} L ${FW0 + DX} ${DY - H} Z`;
  const bandY = -146, bandH = 20; // the hizam, about 9.5 m up
  const sk = DY / DX; // slope of the side face
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <pattern id={`${id}-weave`} width={26} height={22} patternUnits="userSpaceOnUse">
          <rect width={26} height={22} fill="#0d0d0f" />
          <path d="M 2 16 q 5 -10 10 0 q 5 -10 10 0 M 6 6 v -4 M 18 8 q 3 -4 6 0" stroke="#1c1c20" strokeWidth={1.4} fill="none" />
        </pattern>
        <pattern id={`${id}-weaveS`} width={26} height={22} patternUnits="userSpaceOnUse" patternTransform={`skewY(${Math.atan(sk) * 57.3})`}>
          <rect width={26} height={22} fill="#060607" />
          <path d="M 2 16 q 5 -10 10 0 q 5 -10 10 0 M 6 6 v -4 M 18 8 q 3 -4 6 0" stroke="#131316" strokeWidth={1.4} fill="none" />
        </pattern>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4d77a" /><stop offset="0.5" stopColor="#d4a93e" /><stop offset="1" stopColor="#a8822a" /></linearGradient>
      </defs>
      {/* Hatim: low semicircular marble wall on the north-west side (behind-left) */}
      <g>
        <path d="M -104 -14 C -170 -8 -214 -28 -196 -54 C -180 -72 -120 -74 -60 -58" fill="none" stroke="#e9e5dc" strokeWidth={18} strokeLinecap="round" />
        <path d="M -104 -14 C -170 -8 -214 -28 -196 -54 C -180 -72 -120 -74 -60 -58" fill="none" stroke={INK} strokeWidth={2} strokeLinecap="round" opacity={0.6} transform="translate(0 9)" />
        <path d="M -104 -14 C -170 -8 -214 -28 -196 -54 C -180 -72 -120 -74 -60 -58" fill="none" stroke="#fbfaf6" strokeWidth={5} strokeLinecap="round" transform="translate(0 -8)" />
        <path d="M -150 -12 v 18 M -186 -26 v 18 M -190 -50 v 16" stroke="#c8c2b4" strokeWidth={1.5} />
      </g>
      {/* shadharwan: the sloping marble skirt with brass rings */}
      <path d={`M ${FW0 - 6} 6 L ${FW1 + 5} 6 L ${FW1 + DX + 5} ${DY + 4} L ${FW1 + DX} ${DY} L ${FW1} 0 L ${FW0} 0 Z`} fill="#e6e1d6" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
      {detail > 0.5 && Array.from({ length: 9 }, (_, i) => <circle key={i} cx={FW0 + 10 + i * 20} cy={3} r={1.8} fill="none" stroke="#b08a3a" strokeWidth={1} />)}
      {/* walls under the kiswah */}
      <path d={front} fill={`url(#${id}-weave)`} />
      <path d={side} fill={`url(#${id}-weaveS)`} />
      <path d={top} fill="#77726a" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
      <path d={`M ${FW0 + 6} ${-H - 2} L ${FW1 - 4} ${-H - 2}`} stroke="#9a948a" strokeWidth={2} opacity={0.7} />
      {/* the mizab (golden waterspout) on the north-west roof edge */}
      <path d={`M ${FW0 + 40} ${-H - 16} l -12 -5 l 1 -3 l 13 4 Z`} fill={`url(#${id}-gold)`} stroke={INK} strokeWidth={1.5} />
      {/* hizam: gold calligraphy band (front + side) */}
      <g>
        <path d={`M ${FW0} ${bandY} H ${FW1} V ${bandY + bandH} H ${FW0} Z`} fill="#0a0a0b" />
        <path d={`M ${FW0} ${bandY} H ${FW1} M ${FW0} ${bandY + bandH} H ${FW1}`} stroke={`url(#${id}-gold)`} strokeWidth={2.6} />
        <path d={calliPath(FW0 + 2, FW1 - 2, bandY + bandH / 2, bandH * 0.78, 1)} stroke="#e8c45a" strokeWidth={detail > 0.5 ? 1.8 : 2.4} fill="none" strokeLinecap="round" />
        <g transform={`translate(${FW1} 0) skewY(${Math.atan(sk) * 57.3})`}>
          <path d={`M 0 ${bandY} H ${DX} V ${bandY + bandH} H 0 Z`} fill="#070708" />
          <path d={`M 0 ${bandY} H ${DX} M 0 ${bandY + bandH} H ${DX}`} stroke="#b8902e" strokeWidth={2.4} />
          <path d={calliPath(2, DX - 2, bandY + bandH / 2, bandH * 0.78, 2)} stroke="#c8a040" strokeWidth={1.8} fill="none" strokeLinecap="round" />
        </g>
      </g>
      {/* qanadeel: gold lantern medallions under the band, and the round medallions at the corners */}
      {detail > 0.3 && (
        <g stroke="#d8b450" strokeWidth={1.6} fill="none">
          {[-82, -40, 30].map((cx) => <path key={cx} d={`M ${cx} ${bandY + bandH + 3} l -7 9 v 12 l 7 8 l 7 -8 v -12 Z M ${cx} ${bandY + bandH + 14} v 6`} />)}
          {[FW0 + 10, FW1 - 10].map((cx) => <g key={cx}><circle cx={cx} cy={bandY + bandH + 16} r={7} /><circle cx={cx} cy={bandY + bandH + 16} r={3.5} /></g>)}
        </g>
      )}
      {/* the door (2.2 m up) under the sitara curtain, near the east corner */}
      <g>
        <path d="M 14 -30 H 52 V -36 H 14 Z" fill={`url(#${id}-gold)`} stroke={INK} strokeWidth={1.5} />
        <path d="M 8 -36 H 58 V -108 C 58 -116 52 -120 46 -120 H 20 C 14 -120 8 -116 8 -108 Z" fill="#0b0b0c" stroke={`url(#${id}-gold)`} strokeWidth={2.4} />
        {/* embroidered panels of the sitara */}
        <path d="M 14 -42 H 52 V -60 H 14 Z M 14 -66 H 52 V -86 H 14 Z M 14 -92 H 52 V -104 C 52 -110 46 -114 40 -114 H 26 C 20 -114 14 -110 14 -104 Z" fill="none" stroke="#d8b450" strokeWidth={1.4} />
        <path d={calliPath(15, 51, -51, 12, 3)} stroke="#e8c45a" strokeWidth={1.3} fill="none" />
        <path d={calliPath(15, 51, -76, 14, 4)} stroke="#e8c45a" strokeWidth={1.3} fill="none" />
        <path d={calliPath(17, 49, -100, 8, 5)} stroke="#e8c45a" strokeWidth={1.2} fill="none" />
        <circle cx={33} cy={-63} r={3} fill="#e8c45a" />
      </g>
      {/* the Black Stone in its silver frame at the east corner, 1.5 m up; the kiswah is lifted around it */}
      <g>
        <path d={`M ${FW1 - 12} -10 Q ${FW1 - 14} -24 ${FW1 - 11} -38 L ${FW1 + 6} -40 Q ${FW1 + 8} -24 ${FW1 + 6} -10 Z`} fill="#6e6862" stroke={INK} strokeWidth={1.2} />
        <ellipse cx={FW1 - 2} cy={-24} rx={8} ry={10} fill="#d8dce0" stroke={INK} strokeWidth={1.8} />
        <ellipse cx={FW1 - 2} cy={-24} rx={4.6} ry={6} fill="#151313" />
        <path d={`M ${FW1 - 5} -27 q 2 -2 4 0`} stroke="#4a4646" strokeWidth={1} fill="none" />
      </g>
      {/* outlines */}
      <path d={front} fill="none" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <path d={side} fill="none" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      {/* the kiswah's lower edge is tied to the brass rings: a thin lighter hem */}
      <path d={`M ${FW0} -1 H ${FW1} L ${FW1 + DX} ${DY - 1}`} stroke="#3a3a3e" strokeWidth={2} fill="none" />
    </g>
  );
};

// Maqam Ibrahim (1967 enclosure): marble base, gilded-brass frame, crystal dome, gold crescent
export const Maqam: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -22 0 L 22 0 L 20 -10 L -20 -10 Z" fill="#ece8de" stroke={INK} strokeWidth={2} />
    <path d="M -16 -10 V -34 C -16 -50 16 -50 16 -34 V -10 Z" fill="#bcdcec" opacity={0.75} stroke="#c89a34" strokeWidth={3} />
    <path d="M -6 -10 V -40 M 6 -10 V -40 M -16 -24 H 16" stroke="#c89a34" strokeWidth={2} />
    <path d="M -10 -36 q 4 -6 8 -8" stroke="#fff" strokeWidth={2} opacity={0.8} fill="none" />
    <rect x={-5} y={-22} width={10} height={10} fill="#d8b450" opacity={0.6} />
    <path d="M 0 -46 V -54" stroke="#c89a34" strokeWidth={2} />
    <path d="M -3 -58 a 4 4 0 1 0 6 -2 a 3 3 0 1 1 -6 2 Z" fill="#e8c45a" />
  </g>
);

// a 1950s–70s Saudi minaret; (x, y) = foot, h = height in px to the crescent
export const Minaret: React.FC<{ x: number; y: number; h: number; lit?: number; children?: React.ReactNode }> = ({ x, y, h, lit = 0, children }) => {
  const k = h / 1000;
  const ST = "#e4d8be", SH = "#c4b294", DK = "#8a7a5c";
  const bal = (y0: number, w: number) => (
    <g>
      {/* muqarnas corbel */}
      <path d={`M ${-w * 0.36} ${y0 + 26} L ${-w / 2} ${y0} H ${w / 2} L ${w * 0.36} ${y0 + 26} Z`} fill={SH} stroke={INK} strokeWidth={3 / k} strokeLinejoin="round" />
      {Array.from({ length: 7 }, (_, i) => { const xx = -w * 0.42 + (i * w * 0.84) / 6; return <path key={i} d={`M ${xx - 6} ${y0 + 4} q 6 14 12 0`} stroke={DK} strokeWidth={2 / k} fill="none" />; })}
      {/* gallery floor and railing */}
      <rect x={-w / 2 - 4} y={y0 - 6} width={w + 8} height={8} fill={ST} stroke={INK} strokeWidth={2.5 / k} />
      <rect x={-w / 2} y={y0 - 34} width={w} height={28} fill="none" stroke={INK} strokeWidth={2.5 / k} />
      {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M ${-w / 2 + (i * w) / 10} ${y0 - 34} V ${y0 - 6}`} stroke={DK} strokeWidth={2.4 / k} />)}
      <path d={`M ${-w / 2 - 4} ${y0 - 34} H ${w / 2 + 4}`} stroke={INK} strokeWidth={4 / k} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      {/* square base with two stacked arched windows and string-courses */}
      <rect x={-46} y={-260} width={92} height={260} fill={ST} stroke={INK} strokeWidth={3 / k} />
      <rect x={18} y={-260} width={28} height={260} fill={SH} />
      {[-90, -180].map((yy) => <path key={yy} d={`M -46 ${yy} H 46`} stroke={DK} strokeWidth={3 / k} />)}
      {[-40, -130, -220].map((yy) => <path key={yy} d={`M -12 ${yy} V ${yy - 26} Q 0 ${yy - 42} 12 ${yy - 26} V ${yy} Z`} fill={lit ? "#f6d890" : "#4a4030"} stroke={INK} strokeWidth={2 / k} />)}
      {bal(-260, 128)}
      {/* octagonal shaft: three visible faces */}
      <path d="M -34 -294 L -24 -294 L -24 -600 L -34 -600 Z" fill={SH} />
      <rect x={-24} y={-600} width={48} height={306} fill={ST} />
      <path d="M 24 -294 L 34 -294 L 34 -600 L 24 -600 Z" fill={DK} opacity={0.55} />
      <path d="M -34 -294 V -600 M -24 -294 V -600 M 24 -294 V -600 M 34 -294 V -600" stroke={INK} strokeWidth={2.4 / k} />
      {[-360, -450, -540].map((yy) => <g key={yy}><path d={`M -8 ${yy + 30} V ${yy} Q 0 ${yy - 14} 8 ${yy} V ${yy + 30} Z`} fill={lit ? "#f6d890" : "#5a4e38"} stroke={INK} strokeWidth={1.8 / k} /><path d={`M -34 ${yy + 44} H 34`} stroke={DK} strokeWidth={2 / k} /></g>)}
      {bal(-600, 104)}
      {/* upper cylinder */}
      <rect x={-22} y={-790} width={44} height={156} fill={ST} stroke={INK} strokeWidth={2.6 / k} />
      <rect x={8} y={-790} width={14} height={156} fill={SH} />
      {[-680, -740].map((yy) => <path key={yy} d={`M -6 ${yy + 20} V ${yy} Q 0 ${yy - 10} 6 ${yy} V ${yy + 20} Z`} fill={lit ? "#f6d890" : "#5a4e38"} stroke={INK} strokeWidth={1.6 / k} />)}
      {bal(-790, 76)}
      {/* lantern, small pointed dome, finial and crescent */}
      <rect x={-16} y={-900} width={32} height={76} fill={ST} stroke={INK} strokeWidth={2.4 / k} />
      {[-10, 2].map((xx) => <rect key={xx} x={xx} y={-890} width={8} height={30} rx={4} fill={lit ? "#f6d890" : "#5a4e38"} />)}
      <path d="M -22 -900 C -22 -930 -6 -946 0 -962 C 6 -946 22 -930 22 -900 Z" fill="#b8b4aa" stroke={INK} strokeWidth={2.4 / k} />
      <path d="M 0 -962 V -982" stroke="#c89a34" strokeWidth={4 / k} />
      <circle cx={0} cy={-978} r={4} fill="#e8c45a" />
      <path d="M -8 -1000 a 9 9 0 1 0 14 -4 a 7 7 0 1 1 -14 4 Z" fill="#e8c45a" stroke={INK} strokeWidth={1 / k} />
      {children}
    </g>
  );
};

// a row of Ottoman riwaq bays: pointed arches on slim columns, each bay under a small grey dome
export const Riwaq: React.FC<{ x0: number; x1: number; y: number; h: number; bays: number; shade?: number; front?: boolean }> = ({ x0, x1, y, h, bays, shade = 0 }) => {
  const w = (x1 - x0) / bays;
  return (
    <g>
      {/* domes */}
      {Array.from({ length: bays }, (_, i) => {
        const cx = x0 + w * (i + 0.5);
        return <g key={i}>
          <path d={`M ${cx - w * 0.42} ${y - h} C ${cx - w * 0.42} ${y - h - w * 0.42} ${cx + w * 0.42} ${y - h - w * 0.42} ${cx + w * 0.42} ${y - h} Z`} fill="#a8aaa6" stroke={INK} strokeWidth={Math.max(1, w * 0.03)} />
          <path d={`M ${cx} ${y - h - w * 0.32} v ${-w * 0.12}`} stroke="#c89a34" strokeWidth={Math.max(1, w * 0.03)} />
        </g>;
      })}
      <rect x={x0} y={y - h} width={x1 - x0} height={h} fill="#e8dcc4" stroke={INK} strokeWidth={Math.max(1, w * 0.03)} />
      <path d={`M ${x0} ${y - h + h * 0.08} H ${x1}`} stroke="#b8a682" strokeWidth={Math.max(1, h * 0.04)} />
      {/* arches (dark openings, a few lit from inside) */}
      {Array.from({ length: bays }, (_, i) => {
        const cx = x0 + w * (i + 0.5), aw = w * 0.36, top = y - h * 0.82;
        return <path key={i} d={`M ${cx - aw} ${y} V ${top + aw * 0.9} Q ${cx - aw} ${top} ${cx} ${top - aw * 0.25} Q ${cx + aw} ${top} ${cx + aw} ${top + aw * 0.9} V ${y} Z`} fill={rnd(i + x0) < 0.3 ? "#f0cf8a" : "#4a3f30"} stroke={INK} strokeWidth={Math.max(1, w * 0.025)} />;
      })}
      {shade > 0 && <rect x={x0} y={y - h - w * 0.5} width={x1 - x0} height={h + w * 0.5} fill="#1a1430" opacity={shade} />}
    </g>
  );
};

// the two-storey Saudi building of buff stone: two rows of pointed arches and a crenellated parapet
export const SaudiBlock: React.FC<{ x0: number; x1: number; y: number; h: number; bays: number; shade?: number }> = ({ x0, x1, y, h, bays, shade = 0 }) => {
  const w = (x1 - x0) / bays;
  const sw = Math.max(1, w * 0.03);
  return (
    <g>
      <rect x={x0} y={y - h} width={x1 - x0} height={h} fill="#dccaa6" stroke={INK} strokeWidth={sw} />
      {Array.from({ length: Math.round((x1 - x0) / (w * 0.5)) }, (_, i) => <rect key={i} x={x0 + i * w * 0.5 + w * 0.12} y={y - h - h * 0.07} width={w * 0.26} height={h * 0.07} fill="#dccaa6" stroke={INK} strokeWidth={sw * 0.8} />)}
      <path d={`M ${x0} ${y - h * 0.5} H ${x1}`} stroke="#a8946c" strokeWidth={sw * 2} />
      {[0, 1].map((r) => Array.from({ length: bays }, (_, i) => {
        const cx = x0 + w * (i + 0.5), aw = w * 0.3, base = y - r * h * 0.5, top = base - h * 0.4;
        return <path key={`${r}-${i}`} d={`M ${cx - aw} ${base} V ${top + aw} Q ${cx - aw} ${top} ${cx} ${top - aw * 0.3} Q ${cx + aw} ${top} ${cx + aw} ${top + aw} V ${base} Z`} fill={rnd(i * 3 + r + x0) < 0.35 ? "#f2d494" : "#5a4a34"} stroke={INK} strokeWidth={sw * 0.8} />;
      }))}
      {shade > 0 && <rect x={x0} y={y - h * 1.08} width={x1 - x0} height={h * 1.08} fill="#1a1430" opacity={shade} />}
    </g>
  );
};

// worshippers as small figures seen from above/behind: white heads/cloth or dark, in prayer rows on an ellipse
export const CrowdRing: React.FC<{ cx: number; cy: number; rx0: number; rx1: number; ratio: number; rows: number; size: number; seed?: number; skip?: (x: number, y: number) => boolean }> = ({ cx, cy, rx0, rx1, ratio, rows, size, seed = 0, skip }) => {
  const dots: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    const rx = rx0 + ((rx1 - rx0) * r) / Math.max(1, rows - 1), ry = rx * ratio;
    const n = Math.round((2 * Math.PI * rx) / (size * 1.9));
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + r * 0.17, x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry;
      if (skip && skip(x, y)) continue;
      const v = rnd(i * 7 + r * 131 + seed), sz = size * (0.75 + (y - cy + ry) / (4 * ry));
      const col = v < 0.62 ? "#f6f3ea" : v < 0.8 ? "#2a2626" : v < 0.9 ? "#c8b89a" : "#6a7a8a";
      dots.push(<g key={`${r}-${i}`}><ellipse cx={x} cy={y} rx={sz * 0.55} ry={sz * 0.38} fill={col} stroke={INK} strokeWidth={0.6} /><circle cx={x} cy={y - sz * 0.32} r={sz * 0.22} fill={v < 0.5 ? "#fbfaf6" : "#2a1e16"} /></g>);
    }
  }
  return <g>{dots}</g>;
};

// the hills of Mecca with houses climbing them; lights at dawn
export const Hills: React.FC<{ y: number; lit?: boolean; seed?: number }> = ({ y, lit = true, seed = 0 }) => (
  <g>
    <path d={`M -20 ${y} L -20 ${y - 160} C 80 ${y - 260} 160 ${y - 300} 260 ${y - 220} C 340 ${y - 160} 420 ${y - 200} 520 ${y - 150} C 640 ${y - 90} 720 ${y - 260} 840 ${y - 280} C 940 ${y - 290} 1020 ${y - 210} 1100 ${y - 180} L 1100 ${y} Z`} fill="#4a3a44" />
    {Array.from({ length: 140 }, (_, i) => {
      const xx = rnd(i + seed) * 1100 - 10, yy = y - 20 - rnd(i * 3 + 7 + seed) * 220 * (0.4 + 0.6 * Math.abs(Math.sin(xx / 260)));
      const w = 12 + rnd(i * 5) * 22, h = 10 + rnd(i * 9) * 16;
      return <g key={i}><rect x={xx} y={yy} width={w} height={h} fill={["#8a7a74", "#9a8a80", "#7a6a66"][i % 3]} stroke="#2a1e22" strokeWidth={1} />
        {lit && rnd(i * 11) < 0.5 && <rect x={xx + w * 0.3} y={yy + h * 0.3} width={3} height={4} fill="#ffd88a" />}</g>;
    })}
  </g>
);

const Sky: React.FC<{ id: string; stops: [number, string][]; h?: number }> = ({ id, stops, h = 1920 }) => (
  <g>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{stops.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}</linearGradient></defs>
    <rect width={1080} height={h} fill={`url(#${id})`} />
  </g>
);
export const Glow: React.FC<{ x: number; y: number; r: number; c?: string; o?: number; id: string }> = ({ x, y, r, c = "#ffe2a0", o = 0.7, id }) => (
  <g><defs><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs><circle cx={x} cy={y} r={r} fill={`url(#${id})`} /></g>
);

// ================================================================================================ panels (1080x1920)
// 1) the whole mosque at dawn, 20 Nov 1979: the hills, the minarets, the arcades, the full mataf, the Kaaba
export const PanelDawn: React.FC = () => (
  <svg viewBox="0 0 1080 1920" width="100%" height="100%">
    <Sky id="dawn" stops={[[0, "#0b1230"], [0.32, "#27305a"], [0.5, "#7a5a7a"], [0.58, "#e09a6a"], [0.63, "#f6cf96"]]} />
    {/* last stars */}
    {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 50) * 500} r={1.5 + rnd(i + 9) * 1.5} fill="#fff" opacity={0.3 + rnd(i + 3) * 0.6} />)}
    <Glow x={760} y={1120} r={420} id="dawnSun" c="#ffd8a0" o={0.55} />
    <Hills y={1150} />
    {/* back minarets above the far side of the building */}
    {[[150, 1170, 520], [360, 1150, 560], [720, 1150, 560], [930, 1170, 520], [540, 1140, 600]].map(([x, y, h], i) => <Minaret key={i} x={x} y={y} h={h} lit={1} />)}
    <SaudiBlock x0={20} x1={1060} y={1210} h={90} bays={26} />
    {/* far side of the Ottoman riwaq */}
    <Riwaq x0={150} x1={930} y={1260} h={38} bays={22} />
    {/* the courtyard and mataf: white marble ellipse */}
    <ellipse cx={540} cy={1420} rx={500} ry={175} fill="#d8d2c4" />
    <ellipse cx={540} cy={1420} rx={330} ry={116} fill="#f2eee6" stroke="#c8c0ae" strokeWidth={2} />
    <Glow x={540} y={1380} r={360} id="mataf" c="#fff6dc" o={0.45} />
    {/* worshippers in prayer rings around the Kaaba */}
    <CrowdRing cx={540} cy={1420} rx0={150} rx1={470} ratio={0.35} rows={13} size={13} skip={(x, y) => x > 420 && x < 700 && y < 1430 && y > 1180} />
    <Kaaba x={520} y={1430} s={0.95} detail={0.6} id="kbDawn" />
    <Maqam x={560} y={1486} s={0.95} />
    {/* lamp posts of the mataf */}
    {[[300, 1440], [800, 1440], [400, 1520], [700, 1520]].map(([x, y], i) => <g key={i}><path d={`M ${x} ${y} V ${y - 90}`} stroke="#3a3430" strokeWidth={4} /><circle cx={x} cy={y - 94} r={7} fill="#fff2c4" /><Glow x={x} y={y - 94} r={40} id={`lp${i}`} o={0.6} /></g>)}
    {/* near side of the riwaq and the building, in the dark foreground */}
    <Riwaq x0={-40} x1={1120} y={1700} h={110} bays={14} shade={0.25} />
    <SaudiBlock x0={-40} x1={1120} y={1920} h={200} bays={8} shade={0.45} />
    {/* two near minarets frame the shot */}
    <Minaret x={40} y={1960} h={1300} lit={1} />
    <Minaret x={1040} y={1960} h={1240} lit={1} />
  </svg>
);

// 2) the Kaaba close: kiswah, hizam, door and sitara, Black Stone, Hatim, Maqam; arcades and a minaret behind
export const PanelKaaba: React.FC = () => (
  <svg viewBox="0 0 1080 1920" width="100%" height="100%">
    <Sky id="kbSky" stops={[[0, "#1a2448"], [0.4, "#3a4a7a"], [0.62, "#c89a8a"], [0.7, "#f2d4a6"]]} />
    <Minaret x={190} y={1220} h={900} lit={1} />
    <Minaret x={930} y={1220} h={860} lit={1} />
    <SaudiBlock x0={-20} x1={1100} y={1240} h={150} bays={10} />
    <Riwaq x0={-20} x1={1100} y={1330} h={120} bays={9} />
    <rect y={1330} width={1080} height={590} fill="#ece8de" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${-200 + i * 130} 1920 L ${540 + (i - 5.5) * 30} 1330`} stroke="#d4cec0" strokeWidth={2} />)}
    {[1400, 1500, 1640, 1820].map((y) => <path key={y} d={`M 0 ${y} H 1080`} stroke="#d4cec0" strokeWidth={2} />)}
    <Glow x={540} y={1150} r={600} id="kbGlow" c="#fff2d0" o={0.35} />
    <Kaaba x={500} y={1560} s={3.4} detail={1} id="kbBig" />
    <Maqam x={760} y={1800} s={3} />
    {/* a few worshippers at the foot of the Kaaba, seen from behind */}
    {[[170, 1900, 330], [320, 1920, 300], [880, 1920, 320]].map(([x, y, h], i) => <g key={i} transform={`translate(${x - h / 4} ${y - h})`}><Pilgrim kind={(["man", "elder", "african"] as const)[i]} height={h} /></g>)}
  </svg>
);

// 3) a minaret with a sniper in its gallery; smoke over the arcades
const SmokeBlur: React.FC = () => <defs><filter id="smk" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="28" /></filter></defs>;
export const PanelMinaret: React.FC<{ flash?: number }> = ({ flash = 1 }) => (
  <svg viewBox="0 0 1080 1920" width="100%" height="100%">
    <SmokeBlur />
    <Sky id="minSky" stops={[[0, "#8eb4d0"], [0.6, "#d8e2e4"], [1, "#efe6d2"]]} />
    {/* smoke rising */}
    {Array.from({ length: 9 }, (_, i) => <circle key={i} filter="url(#smk)" cx={160 + i * 30 + Math.sin(i) * 40} cy={1300 - i * 120} r={70 + i * 18} fill="#4a4644" opacity={0.42 - i * 0.03} />)}
    <Hills y={1500} lit={false} seed={5} />
    <SaudiBlock x0={-20} x1={1100} y={1700} h={260} bays={6} />
    <Riwaq x0={-20} x1={1100} y={1920} h={180} bays={5} />
    <Minaret x={660} y={1980} h={1880} >
      {/* a rebel crouched in the upper gallery, rifle over the rail (minaret local units: gallery at y −600) */}
      <g transform="translate(-26 -686) scale(0.105)"><Rebel seed={2} height={800} rifle={false} /></g>
      <rect x={-52} y={-634} width={104} height={28} fill="#e4d8be" stroke={INK} strokeWidth={1.2} />
      {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M ${-52 + i * 10.4} -634 V -606`} stroke="#8a7a5c" strokeWidth={1.3} />)}
      <g transform="translate(-36 -640) rotate(24)">
        <rect x={-60} y={-2} width={70} height={4} rx={1} fill="#2a2622" />
        <rect x={6} y={-3} width={14} height={7} rx={2} fill="#6b4a2e" />
        {flash > 0 && <path d="M -60 0 l -12 -6 l 3 6 l -12 2 l 12 2 l -3 6 Z" fill="#ffd25a" stroke="#ff8a2a" strokeWidth={1} />}
      </g>
    </Minaret>
  </svg>
);

// 4) the prayer hall at dawn: arcades receding, red carpets, the coffins laid before the rows — one opened, rifles inside
export const PanelCoffins: React.FC<{ open?: number }> = ({ open = 1 }) => {
  const vx = 540, vy = 820;
  return (
    <svg viewBox="0 0 1080 1920" width="100%" height="100%">
      <rect width={1080} height={1920} fill="#2a2018" />
      {/* receding arches on both sides */}
      {Array.from({ length: 7 }, (_, i) => {
        const t = Math.pow(0.72, i), w = 1080 * t, h = 1500 * t, x = vx - w / 2, y = vy + 600 * t - h;
        return <g key={i}>
          <path d={`M ${x} ${vy + 600 * t} V ${y + h * 0.4} Q ${x} ${y} ${vx} ${y - h * 0.08} Q ${x + w} ${y} ${x + w} ${y + h * 0.4} V ${vy + 600 * t}`} fill="none" stroke="#e8dcc4" strokeWidth={60 * t} />
          <path d={`M ${x} ${vy + 600 * t} V ${y + h * 0.4} Q ${x} ${y} ${vx} ${y - h * 0.08} Q ${x + w} ${y} ${x + w} ${y + h * 0.4} V ${vy + 600 * t}`} fill="none" stroke={INK} strokeWidth={3 * t + 1} />
          {/* striped voussoirs */}
          <path d={`M ${x} ${y + h * 0.4} Q ${x} ${y} ${vx} ${y - h * 0.08} Q ${x + w} ${y} ${x + w} ${y + h * 0.4}`} fill="none" stroke="#b08a5a" strokeWidth={60 * t} strokeDasharray={`${18 * t} ${18 * t}`} opacity={0.5} />
          {/* chandelier */}
          <g transform={`translate(${vx} ${y + h * 0.12}) scale(${t})`}><path d="M 0 -80 V 0" stroke="#8a6a2a" strokeWidth={3} /><ellipse cx={0} cy={10} rx={60} ry={14} fill="#c8a040" stroke={INK} strokeWidth={2} />{[-50, -25, 0, 25, 50].map((xx) => <circle key={xx} cx={xx} cy={0} r={6} fill="#fff2c4" />)}</g>
        </g>;
      })}
      <Glow x={540} y={700} r={500} id="hallGlow" c="#ffe0a0" o={0.35} />
      {/* floor with red carpet rows */}
      <path d={`M 0 1920 L ${vx - 20} ${vy + 10} L ${vx + 20} ${vy + 10} L 1080 1920 Z`} fill="#8a1e22" />
      {Array.from({ length: 14 }, (_, i) => { const t = Math.pow(0.82, i); const y = vy + 1100 * t; return <path key={i} d={`M ${vx - 600 * t * 1.1} ${y} H ${vx + 600 * t * 1.1}`} stroke="#c8a040" strokeWidth={3 * t + 0.5} opacity={0.6} />; })}
      {/* rows of worshippers far back */}
      {Array.from({ length: 4 }, (_, r) => Array.from({ length: 12 }, (_, i) => { const t = 0.36 + r * 0.05, y = vy + 1100 * t * 0.9, x = vx + (i - 5.5) * 60 * t * 2; return <g key={`${r}-${i}`}><ellipse cx={x} cy={y} rx={22 * t * 2} ry={16 * t * 2} fill={rnd(i + r * 9) < 0.7 ? "#f2eee4" : "#2a2626"} /><circle cx={x} cy={y - 18 * t * 2} r={8 * t * 2} fill="#fbfaf6" /></g>; }))}
      {/* the coffins (plain wood, a dark cloth) laid on the carpet in front */}
      {[[260, 1380, 0.9], [820, 1380, 0.9]].map(([x, y, s], i) => <Coffin key={i} x={x} y={y} s={s} />)}
      <Coffin x={540} y={1640} s={1.35} open={open} />
    </svg>
  );
};
export const Coffin: React.FC<{ x: number; y: number; s?: number; open?: number }> = ({ x, y, s = 1, open = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* box in light perspective: front face + top */}
    <path d="M -200 0 L 200 0 L 200 60 L -200 60 Z" fill="#8a5e36" stroke={INK} strokeWidth={4} />
    <path d="M -200 0 L -150 -60 L 250 -60 L 200 0 Z" fill="#6a4426" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M 200 0 L 250 -60 L 250 0 L 200 60 Z" fill="#5a3a20" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    {open > 0 && (
      <g>
        {/* inside: rifles and cartridge boxes */}
        <path d="M -180 -6 L -140 -54 L 230 -54 L 190 -6 Z" fill="#2a1e14" />
        {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${-120 + i * 18} ${-36 + i * 6}) rotate(-6)`}><rect x={0} y={-5} width={240} height={10} rx={3} fill="#2a2622" stroke="#000" strokeWidth={1.5} /><rect x={-40} y={-5} width={46} height={16} rx={4} fill="#7a5434" stroke="#000" strokeWidth={1.5} /><rect x={110} y={5} width={14} height={20} fill="#2a2622" /></g>)}
        <rect x={150} y={-40} width={40} height={24} fill="#5a6a3a" stroke="#000" strokeWidth={1.5} />
        {/* lid slid aside */}
        <g transform={`translate(${-60 * open} ${-62 - 40 * open})`}>
          <path d="M -200 0 L -150 -60 L 250 -60 L 200 0 Z" fill="#7a5030" stroke={INK} strokeWidth={4} strokeLinejoin="round" transform="scale(1 0.5)" opacity={0} />
        </g>
        <path d="M -230 70 L -190 -120 L -150 -124 L -186 72 Z" fill="#7a5030" stroke={INK} strokeWidth={4} strokeLinejoin="round" opacity={open} />
      </g>
    )}
    {open === 0 && <path d="M -150 -30 C -60 -50 60 -50 220 -34 L 210 -8 C 60 -20 -60 -20 -170 -6 Z" fill="#1e3a2a" stroke={INK} strokeWidth={3} opacity={0.9} />}
  </g>
);

// 5) the qabu: long low corridors of square pillars under the mosque, smoke and a single lamp
export const PanelBasement: React.FC = () => {
  const vx = 540, vy = 900;
  return (
    <svg viewBox="0 0 1080 1920" width="100%" height="100%">
      <rect width={1080} height={1920} fill="#14100c" />
      {/* ceiling and floor planes */}
      <path d={`M 0 0 L ${vx} ${vy} L 1080 0 Z`} fill="#2a241c" />
      <path d={`M 0 1920 L ${vx} ${vy} L 1080 1920 Z`} fill="#3a3024" />
      {Array.from({ length: 10 }, (_, i) => { const t = Math.pow(0.7, i); return <g key={i}>
        <path d={`M ${vx - 540 * t * 1.6} ${vy - 900 * t} H ${vx + 540 * t * 1.6}`} stroke="#4a3e2e" strokeWidth={6 * t + 1} />
        <path d={`M ${vx - 540 * t * 1.6} ${vy + 1020 * t} H ${vx + 540 * t * 1.6}`} stroke="#2a2218" strokeWidth={4 * t + 1} />
      </g>; })}
      {/* rows of square pillars */}
      {Array.from({ length: 8 }, (_, i) => { const t = Math.pow(0.68, i + 0.5); return [-1, 1].map((sd) => {
        const cx = vx + sd * 380 * t, w = 150 * t;
        return <g key={`${i}${sd}`}>
          <rect x={cx - w / 2} y={vy - 900 * t} width={w} height={1920 * t} fill="#8a7a62" stroke={INK} strokeWidth={3 * t + 0.5} />
          <rect x={sd > 0 ? cx - w / 2 : cx + w * 0.15} y={vy - 900 * t} width={w * 0.35} height={1920 * t} fill="#5a4c3a" />
          {i === 1 && sd < 0 && <g fill="#2a2018">{[[0.2, 0.55], [0.6, 0.62], [0.35, 0.7]].map(([a, b], k) => <circle key={k} cx={cx - w / 2 + w * a} cy={vy - 900 * t + 1920 * t * b} r={5 * t + 2} />)}</g>}
        </g>;
      }); }).flat().reverse()}
      {/* a bare bulb and its pool of light */}
      <path d={`M ${vx + 30} ${vy - 380} V ${vy - 300}`} stroke="#222" strokeWidth={3} />
      <circle cx={vx + 30} cy={vy - 292} r={9} fill="#fff2b0" />
      <Glow x={vx + 30} y={vy - 292} r={260} id="bulb" c="#ffd88a" o={0.5} />
      {/* smoke from burning tyres drifting along the ceiling */}
      {Array.from({ length: 14 }, (_, i) => <ellipse key={i} cx={rnd(i) * 1080} cy={300 + rnd(i + 4) * 700} rx={180 + rnd(i + 8) * 160} ry={60 + rnd(i + 2) * 50} fill="#6a625a" opacity={0.18} />)}
      {/* a rebel waiting behind a pillar */}
      <g transform="translate(140 1100)"><Rebel seed={0} height={760} mood="stern" /></g>
      <rect width={1080} height={1920} fill="url(#vig)" />
      <defs><radialGradient id="vig" cx="0.5" cy="0.5" r="0.7"><stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.75} /></radialGradient></defs>
    </svg>
  );
};

// 6) the siege outside: a gate of the Saudi building with its two minarets, armoured cars and soldiers
export const PanelSiege: React.FC = () => (
  <svg viewBox="0 0 1080 1920" width="100%" height="100%">
    <Sky id="siegeSky" stops={[[0, "#9ab4c8"], [0.55, "#e2dccc"], [1, "#e8d8b8"]]} />
    <SmokeBlur />
    {Array.from({ length: 8 }, (_, i) => <circle key={i} filter="url(#smk)" cx={700 + i * 20 + Math.sin(i) * 30} cy={1000 - i * 110} r={80 + i * 20} fill="#3a3634" opacity={0.45 - i * 0.04} />)}
    <Minaret x={330} y={1360} h={1100} />
    <Minaret x={750} y={1360} h={1100} />
    <SaudiBlock x0={-40} x1={1120} y={1380} h={300} bays={7} />
    {/* the gate: a tall pointed portal with a lattice */}
    <path d="M 420 1380 V 1170 Q 420 1080 540 1050 Q 660 1080 660 1170 V 1380 Z" fill="#3a2e22" stroke={INK} strokeWidth={5} />
    <path d="M 440 1380 V 1180 Q 440 1100 540 1074 Q 640 1100 640 1180 V 1380" fill="none" stroke="#c8a040" strokeWidth={4} />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${450 + i * 36} 1380 V 1150`} stroke="#c8a040" strokeWidth={2} opacity={0.6} />)}
    <rect y={1380} width={1080} height={540} fill="#c8b48e" />
    {/* armoured car (M113-style box on tracks) */}
    <g transform="translate(130 1560)">
      <path d="M 0 0 L 40 -120 L 300 -120 L 330 -60 L 330 0 Z" fill="#a89468" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <rect x={180} y={-150} width={60} height={30} fill="#8a7650" stroke={INK} strokeWidth={4} /><path d="M 240 -138 H 320" stroke="#2a2622" strokeWidth={9} />
      <rect x={-10} y={0} width={350} height={46} rx={23} fill="#3a3630" stroke={INK} strokeWidth={4} />
      {[20, 80, 140, 200, 260, 310].map((x) => <circle key={x} cx={x} cy={23} r={16} fill="#5a5650" stroke={INK} strokeWidth={3} />)}
    </g>
    {[[700, 1880, 560, "army", 0], [880, 1900, 600, "guard", 1], [560, 1940, 520, "army", 2]].map(([x, y, h, v, s], i) => (
      <g key={i} transform={`translate(${(x as number) - (h as number) / 4} ${(y as number) - (h as number)})`}><Soldier variant={v as "army" | "guard"} seed={s as number} height={h as number} /></g>
    ))}
  </svg>
);

// the cast sheet helper: Juhayman preaching, for the panel set
export const PanelPreach: React.FC = () => (
  <svg viewBox="0 0 1080 1920" width="100%" height="100%">
    <Sky id="prSky" stops={[[0, "#1a2448"], [0.5, "#4a4a6a"], [0.7, "#d8a070"]]} />
    <rect y={1250} width={1080} height={670} fill="#e8e4da" />
    <Kaaba x={420} y={1250} s={2.4} id="kbPr" />
    <g transform="translate(560 960)"><Juhayman variant="preach" height={960} /></g>
  </svg>
);
