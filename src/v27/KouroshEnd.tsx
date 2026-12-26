import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Txt } from "../v17/Video";
import { FONT_NUM } from "../fonts";

// Kourosh Rug end card (sponsored ending, joined after the carpet video). Narration public/kourosh/address.mp3 (Peyman,
// lines 3–4 re-recorded and spliced): 0.08 «تابلو فرش کوروش.»  2.16 «بازارِ مُبلِ دِلاوَران.»
//   4.40 «بِینِ چَهارراهِ آزادِگان و تَکاوَران.»  7.51 «پِلاکِ سیصَد و سه، و سیصَد و یِک.» (ends 10.48)
// Beats: a rug gallery with the gold logo → a map card (not full screen) slides in over the gallery, showing the real
// district → it zooms to the two crossroads and the block between them lights up → the pin drops, the shop card pops.
// Map geometry is from OpenStreetMap (© OpenStreetMap contributors), in metres from the Azadegan crossroad
// (51.5070 E, 35.7461 N): Delavaran / Shahid Shadmani Blvd runs E–W with a slight tilt, Takavaran Blvd N–S (NNE),
// Iran University of Science and Technology just south-west, Resalat expressway to the south, Bagheri highway east.
const FPS = 30;
export const KOUROSH_END_FRAMES = Math.round(11.8 * FPS);
const INK = "#1d1512";
const GOLD = "#e8c460";
const ease = Easing.bezier(0.45, 0, 0.25, 1);
const lerp = (t: number, a: number, b: number, v0: number, v1: number) => interpolate(t, [a, b], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
const pop = (t: number, a: number, d = 0.4) => interpolate(t, [a, a + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.back(1.7)) });
const fade = (t: number, a: number, d = 0.3) => interpolate(t, [a, a + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
const L1 = 2.1, L2 = 4.34, L3 = 7.45;
const rr = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// ---------- the gallery behind everything ----------
const Tableau: React.FC<{ x: number; y: number; w: number; h: number; c: string; c2: string; i: number }> = ({ x, y, w, h, c, c2, i }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2 - 22} y={-h / 2 - 22} width={w + 44} height={h + 44} fill="#6a4a1e" stroke="#c9a24a" strokeWidth={6} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={c} />
    <rect x={-w / 2 + 16} y={-h / 2 + 16} width={w - 32} height={h - 32} fill="none" stroke={c2} strokeWidth={10} />
    <rect x={-w / 2 + 34} y={-h / 2 + 34} width={w - 68} height={h - 68} fill="none" stroke={GOLD} strokeWidth={3} />
    <path d={`M 0 ${-h * 0.32} L ${w * 0.26} 0 L 0 ${h * 0.32} L ${-w * 0.26} 0 Z`} fill={c2} stroke={GOLD} strokeWidth={4} />
    <circle r={w * 0.08} fill={GOLD} opacity={0.85} />
    {[-1, 1].map((sx) => [-1, 1].map((sy) => <path key={`${sx}${sy}`} d={`M ${sx * (w / 2 - 34)} ${sy * (h / 2 - 34)} l ${-sx * w * 0.16} 0 l ${sx * w * 0.16} ${-sy * w * 0.16} Z`} fill={c2} opacity={0.9} />))}
    {i % 2 === 0 && <path d={`M ${-w * 0.3} ${h * 0.4} q ${w * 0.3} -30 ${w * 0.6} 0`} stroke={GOLD} strokeWidth={3} fill="none" opacity={0.7} />}
  </g>
);

const Gallery: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs>
      <linearGradient id="kgwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a1a14" /><stop offset="1" stopColor="#5a2a1c" /></linearGradient>
      <linearGradient id="kgfloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a2e1a" /><stop offset="1" stopColor="#24140a" /></linearGradient>
      <radialGradient id="kgspot" cx="0.5" cy="0" r="1"><stop offset="0" stopColor="#ffe2a8" stopOpacity={0.55} /><stop offset="1" stopColor="#ffe2a8" stopOpacity={0} /></radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#kgwall)" />
    {/* damask-like wall pattern */}
    {Array.from({ length: 12 }, (_, r) => Array.from({ length: 7 }, (_, i) => <path key={`${r}-${i}`} d="M 0 -26 C 14 -10 14 10 0 26 C -14 10 -14 -10 0 -26 Z" transform={`translate(${i * 170 + (r % 2) * 85} ${r * 130 + 40})`} fill="#6a3424" opacity={0.35} />))}
    {/* wainscot and floor */}
    <rect x={0} y={1500} width={1080} height={60} fill="#2a140c" />
    <rect x={0} y={1560} width={1080} height={360} fill="url(#kgfloor)" />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${i * 135 - 300} 1920 L ${540 + (i - 4) * 40} 1560`} stroke="#1a0c06" strokeWidth={3} opacity={0.5} />)}
    {/* a rug on the floor */}
    <path d="M 160 1880 L 920 1880 L 820 1640 L 260 1640 Z" fill="#7a1420" stroke={GOLD} strokeWidth={5} />
    <path d="M 220 1850 L 860 1850 L 790 1670 L 290 1670 Z" fill="none" stroke="#1e2350" strokeWidth={14} />
    <path d="M 540 1690 L 640 1760 L 540 1830 L 440 1760 Z" fill="#1e2350" stroke={GOLD} strokeWidth={4} />
    {/* tableaux on the wall, each under a spotlight */}
    {[[190, 1080, 250, 330, "#8a1626", "#1e2350"], [540, 1060, 300, 380, "#1e2a5a", "#9a1c2c"], [890, 1080, 250, 330, "#7a5a2a", "#3a1a40"]].map(([x, y, w, h, c, c2], i) => (
      <g key={i}>
        <ellipse cx={x as number} cy={(y as number) - (h as number) / 2} rx={(w as number) * 0.9} ry={(h as number) * 1.1} fill="url(#kgspot)" opacity={0.7 + 0.1 * Math.sin(t * 2 + i)} />
        <Tableau x={x as number} y={y as number} w={w as number} h={h as number} c={c as string} c2={c2 as string} i={i} />
        <path d={`M ${(x as number) - 30} ${(y as number) - (h as number) / 2 - 60} h 60 l -10 14 h -40 Z`} fill="#2a1a10" stroke="#c9a24a" strokeWidth={2} />
      </g>
    ))}
  </g>
);

// ---------- the map card ----------
type V = [number, number];
const SHAD: V[] = [[-2400, 330], [-561, 100], [-8, 13], [341, -29], [912, -115], [2600, -360]]; // Delavaran / Shadmani Blvd
const TAKA: V[] = [[255, -1500], [298, -389], [330, -35], [470, 999], [560, 1900]]; // Takavaran Blvd
const AZAD: V[] = [[-40, -620], [0, 0], [26, 820]]; // Azadegan street
const RESA: V[] = [[-2400, -1190], [-300, -1350], [1021, -1488], [1870, -1621], [2800, -1800]]; // Resalat expressway
const BAGH: V[] = [[951, -2200], [951, -1532], [1500, -500], [2100, 900], [2683, 2275]]; // Bagheri highway
const UNI: V[] = [[-430, -150], [-60, -110], [-40, -620], [-480, -660]]; // IUST campus (approx. outline)
const shadAt = (x: number) => { for (let i = 0; i < SHAD.length - 1; i++) { const [x0, y0] = SHAD[i], [x1, y1] = SHAD[i + 1]; if (x >= x0 && x <= x1) return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0); } return 0; };

// panel geometry
const PX = 60, PY = 470, PW = 960, PH = 940;
const MapCard: React.FC<{ t: number; cx: number; cy: number; sc: number; seg: number; pinK: number; showLabels: number; zoomLabels: number }> = ({ t, cx, cy, sc, seg, pinK, showLabels, zoomLabels }) => {
  const P = ([x, y]: V): V => [PX + PW / 2 + (x - cx) * sc, PY + PH / 2 - (y - cy) * sc];
  const line = (pts: V[]) => "M " + pts.map((p) => P(p).map((v) => v.toFixed(1)).join(" ")).join(" L ");
  const W = (m: number, min: number) => Math.max(min, m * sc);
  // residential grid, aligned with Shadmani's tilt, skipping the campus
  const ang = Math.atan2(-115 - 100, 912 + 561);
  const ca = Math.cos(ang), sa = Math.sin(ang);
  const rot = ([u, v]: V): V => [u * ca - v * sa, u * sa + v * ca];
  const minor: V[][] = [];
  for (let k = -16; k <= 16; k++) {
    if (k === 0) continue;
    const v = k * 115;
    for (let s = -14; s < 14; s++) { if (rr(k * 50 + s) < 0.2) continue; const a = rot([s * 140, v]), b = rot([(s + 1) * 140, v]); if (a[0] < -20 && a[0] > -500 && a[1] < -100 && a[1] > -680) continue; minor.push([a, b]); }
  }
  for (let k = -14; k <= 16; k++) {
    const u = k * 140 + 60;
    for (let s = -16; s < 16; s++) { if (rr(k * 77 + s + 9) < 0.25) continue; const a = rot([u, s * 115]), b = rot([u, (s + 1) * 115]); if (a[0] < -20 && a[0] > -500 && a[1] < -100 && a[1] > -680) continue; minor.push([a, b]); }
  }
  const parks: V[][] = [[[600, 420], [760, 400], [780, 560], [620, 580]], [[-900, -300], [-760, -320], [-740, -180], [-880, -160]], [[1250, 200], [1420, 180], [1440, 330], [1270, 350]]];
  const mid = (pts: V[], x: number): V => [x, pts === SHAD ? shadAt(x) : 0];
  const label = (txt: string, at: V, s: number, rotDeg = 0, col = "#4a4038", o = 1) => { const [x, y] = P(at); return <g transform={`translate(${x} ${y}) rotate(${rotDeg})`} opacity={o}><Txt x={0} y={s * 0.35} s={s} fill={col} stroke="#fbf8f2" sw={8}>{txt}</Txt></g>; };
  const segX = 0 + 330 * seg;
  const pin = P([165, shadAt(165)]);
  const shadRot = (-ang * 180) / Math.PI;
  return (
    <g>
      <defs>
        <clipPath id="kmclip"><rect x={PX} y={PY} width={PW} height={PH} rx={36} /></clipPath>
        <filter id="kmshadow" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx={0} dy={18} stdDeviation={22} floodColor="#000" floodOpacity={0.55} /></filter>
        <filter id="kmglow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={8} /></filter>
      </defs>
      <rect x={PX} y={PY} width={PW} height={PH} rx={36} fill="#f3efe6" filter="url(#kmshadow)" />
      <g clipPath="url(#kmclip)">
        <rect x={PX} y={PY} width={PW} height={PH} fill="#f3efe6" />
        {/* buildings: faint block fill between minor streets */}
        {minor.map(([a, b], i) => <path key={`m${i}`} d={line([a, b])} stroke="#ffffff" strokeWidth={W(9, 2)} strokeLinecap="round" />)}
        {parks.map((p, i) => <path key={`p${i}`} d={line(p) + " Z"} fill="#cfe6bf" stroke="#b5d4a2" strokeWidth={2} />)}
        {/* the campus */}
        <path d={line(UNI) + " Z"} fill="#e6dccd" stroke="#cdbfa8" strokeWidth={3} />
        {Array.from({ length: 6 }, (_, i) => { const x = -400 + (i % 3) * 110, y = -260 - Math.floor(i / 3) * 200; return <path key={`u${i}`} d={line([[x, y], [x + 70, y], [x + 70, y - 90], [x, y - 90]]) + " Z"} fill="#d8cbb5" />; })}
        <path d={line([[-330, -400], [-200, -390], [-190, -500], [-320, -510]]) + " Z"} fill="#cfe6bf" />
        {/* major roads: casing then fill */}
        {[[RESA, 46, "#f2a24a", "#d8862e"], [BAGH, 46, "#f2a24a", "#d8862e"], [SHAD, 40, "#ffd86a", "#e0b440"], [TAKA, 30, "#ffe48a", "#e0b440"], [AZAD, 20, "#fff1b8", "#d8bf70"]].map(([pts, w, f, c], i) => (
          <g key={`r${i}`}>
            <path d={line(pts as V[])} stroke={c as string} strokeWidth={W((w as number) + 8, 6)} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d={line(pts as V[])} stroke={f as string} strokeWidth={W(w as number, 4)} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
        {/* Shadmani is a dual carriageway: median line */}
        <path d={line(SHAD)} stroke="#e0b440" strokeWidth={W(2, 1.2)} fill="none" />
        {/* the block between the two crossroads */}
        {seg > 0 && <g>
          <path d={line([mid(SHAD, 0), mid(SHAD, Math.min(segX, 341) * 0.5), mid(SHAD, segX)])} stroke="#e0242c" strokeWidth={W(40, 10) * 1.4} fill="none" strokeLinecap="round" filter="url(#kmglow)" opacity={0.6} />
          <path d={line([mid(SHAD, 0), mid(SHAD, segX)])} stroke="#e0242c" strokeWidth={W(30, 8)} fill="none" strokeLinecap="round" />
        </g>}
        {[[0, 13], [330, shadAt(330)]].map(([x, y], i) => { const [sx, sy] = P([x, y]); const ph = (t * 1.2 + i * 0.5) % 1; return <g key={`x${i}`} opacity={zoomLabels}><circle cx={sx} cy={sy} r={26} fill="#fff" stroke="#e0242c" strokeWidth={7} /><circle cx={sx} cy={sy} r={26 + 34 * ph} fill="none" stroke="#e0242c" strokeWidth={4} opacity={1 - ph} /></g>; })}
        {/* labels (wide view) */}
        <g opacity={showLabels}>
          {label("بزرگراه رسالت", [-700, -1300], 30, 6, "#8a5a20")}
          {label("بزرگراه باقری", [1500, -500], 30, -63, "#8a5a20")}
          {label("دانشگاه علم و صنعت", [-260, -520], 28, 0, "#6a5a48")}
          {label("بلوار تکاوران", [420, 650], 28, -82, "#7a6a3a")}
        </g>
        {label("بلوار دلاوران (شادمانی)", [-420, 170], 34 * (1 - zoomLabels) + 0.01, shadRot, "#5a3a10", 1 - zoomLabels)}
        {/* labels (zoomed) */}
        <g opacity={zoomLabels}>
          {label("چهارراه آزادگان", [-10, -95], 36, 0, "#2a2420")}
          {label("چهارراه تکاوران", [345, -130], 36, 0, "#2a2420")}
          {label("بلوار دلاوران", [-170, 50], 34, shadRot, "#5a3a10")}
        </g>
        {/* compass and scale bar */}
        <g transform={`translate(${PX + PW - 70} ${PY + 70})`}><circle r={34} fill="#fff" stroke="#cdbfa8" strokeWidth={3} /><path d="M 0 -24 L 10 6 L 0 0 L -10 6 Z" fill="#e0242c" /><text x={0} y={24} textAnchor="middle" fontSize={18} fontFamily="sans-serif" fill="#4a4038">N</text></g>
        <g transform={`translate(${PX + 50} ${PY + 60})`}><path d={`M 0 0 h ${200 * sc} M 0 -8 v 16 M ${200 * sc} -8 v 16`} stroke="#4a4038" strokeWidth={4} /><Txt x={100 * sc} y={-16} s={22} fill="#4a4038">۲۰۰ متر</Txt></g>
        <text x={PX + PW - 20} y={PY + PH - 16} textAnchor="end" fontSize={15} fontFamily="sans-serif" fill="#8a8070">© OpenStreetMap</text>
      </g>
      <rect x={PX} y={PY} width={PW} height={PH} rx={36} fill="none" stroke={GOLD} strokeWidth={6} />
      {/* the pin */}
      {pinK > 0 && <g transform={`translate(${pin[0]} ${pin[1] - (1 - pinK) * 260})`}>
        <ellipse cx={0} cy={6} rx={34 * pinK} ry={10 * pinK} fill="#000" opacity={0.3} />
        <circle cx={0} cy={0} r={50 + 30 * ((t * 1.2) % 1)} fill="none" stroke="#c4161c" strokeWidth={5} opacity={1 - ((t * 1.2) % 1)} />
        <path d="M 0 0 C -18 -36 -54 -62 -54 -106 C -54 -142 -28 -166 0 -166 C 28 -166 54 -142 54 -106 C 54 -62 18 -36 0 0 Z" fill="#c4161c" stroke={INK} strokeWidth={5} />
        <circle cx={0} cy={-108} r={22} fill="#fff" />
      </g>}
    </g>
  );
};

const Chip: React.FC<{ x: number; y: number; k: number; text: string; s?: number; bg?: string; fg?: string }> = ({ x, y, k, text, s = 46, bg = "#111", fg = "#ffcc33" }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-(text.length * s * 0.29 + 34)} y={-s * 0.9} width={text.length * s * 0.58 + 68} height={s * 1.5} rx={s * 0.4} fill={bg} stroke={fg} strokeWidth={5} opacity={0.95} />
    <Txt x={0} y={s * 0.28} s={s} fill={fg}>{text}</Txt>
  </g>
);

export const KouroshEnd: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => {
  const t = useCurrentFrame() / FPS;
  const galZ = 1 + 0.06 * (t / 11.8);
  const dim = 0.55 * fade(t, L1 - 0.1, 0.4);
  const card = lerp(t, L1 - 0.05, L1 + 0.5, 0, 1);
  // camera: wide district view → zoom to the two crossroads
  const cx = lerp(t, L2 - 0.1, L2 + 1.2, 300, 165), cy = lerp(t, L2 - 0.1, L2 + 1.2, -560, 100), sc = lerp(t, L2 - 0.1, L2 + 1.2, 0.36, 1.85) * lerp(t, L1, L2, 0.94, 1);
  const seg = lerp(t, L2 + 1.0, L2 + 2.6, 0, 1);
  const showLabels = 1 - fade(t, L2 + 0.1, 0.5), zoomLabels = fade(t, L2 + 0.9, 0.4);
  const pinK = pop(t, L3 - 0.05, 0.5);
  const shop = pop(t, L3 + 0.5, 0.5);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <g transform={`translate(540 960) scale(${galZ}) translate(-540 -960)`}><Gallery t={t} /></g>
        <rect width={1080} height={1920} fill="#000" opacity={dim} />
        {card > 0 && <g opacity={Math.min(1, card * 1.6)} transform={`translate(0 ${(1 - card) * 500})`}>
          <MapCard t={t} cx={cx} cy={cy} sc={sc} seg={seg} pinK={pinK} showLabels={showLabels} zoomLabels={zoomLabels} />
        </g>}
        <Chip x={540} y={330} k={pop(t, L1 + 0.1)} text="بازار مبل دلاوران" s={52} />
        {/* the storefront card */}
        {shop > 0 && <g transform={`translate(540 600) scale(${shop})`}>
          <rect x={-330} y={-170} width={660} height={300} rx={24} fill="#fbf6ea" stroke={INK} strokeWidth={6} />
          <rect x={-330} y={-170} width={660} height={70} rx={24} fill="#5a0c16" />
          <Txt x={0} y={-120} s={40} fill={GOLD}>تابلو فرش کوروش</Txt>
          {[-200, 0, 200].map((x, i) => <g key={i}><rect x={x - 80} y={-80} width={160} height={150} fill="#a8c4d4" stroke={INK} strokeWidth={4} /><rect x={x - 60} y={-64} width={120} height={110} fill={["#9a1c2c", "#1e2350", "#7a5a2a"][i]} stroke={GOLD} strokeWidth={4} /><path d={`M ${x - 40} -40 h 80 M ${x - 40} 20 h 80`} stroke={GOLD} strokeWidth={3} /></g>)}
          <rect x={-300} y={86} width={600} height={34} rx={8} fill="#111" />
          <Txt x={0} y={113} s={30} fill="#ffcc33">پلاک ۳۰۱ و ۳۰۳</Txt>
        </g>}
      </svg>
      {/* beat 1: the gold logo on the gallery wall */}
      {t < L1 + 0.4 && <AbsoluteFill style={{ alignItems: "center", paddingTop: 250, opacity: 1 - fade(t, L1 - 0.05, 0.35) }}>
        <div style={{ width: 640, height: 452, position: "relative", transform: `scale(${0.75 + 0.25 * pop(t, 0.05, 0.7)})`, opacity: fade(t, 0.05, 0.4) }}>
          <div style={{ position: "absolute", inset: -90, background: "radial-gradient(circle, rgba(255,214,130,0.4) 0%, rgba(0,0,0,0) 65%)" }} />
          <Img src={staticFile("kourosh/logo-gold.png")} style={{ width: 640, height: 452, position: "absolute", inset: 0 }} />
        </div>
      </AbsoluteFill>}
      {/* the address card, held to the end */}
      <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 250 }}>
        <div style={{ opacity: fade(t, L2 + 0.2, 0.4), transform: `translateY(${(1 - fade(t, L2 + 0.2, 0.4)) * 40}px)`, background: "rgba(17,17,17,0.93)", border: `5px solid ${GOLD}`, borderRadius: 26, padding: "22px 40px", direction: "rtl", textAlign: "center", width: 880, fontFamily: FONT_NUM }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 24 }}>
            <Img src={staticFile("kourosh/logo-white.png")} style={{ width: 170, height: 120 }} />
            <div style={{ color: "#fff", fontSize: 40, lineHeight: 1.45, fontWeight: 700 }}>
              <div style={{ color: "#ffcc33" }}>بازار مبل دلاوران</div>
              <div>بین چهارراه آزادگان و تکاوران</div>
              <div>پلاک ۳۰۱ و ۳۰۳</div>
            </div>
          </div>
        </div>
      </AbsoluteFill>
      {withAudio && <Audio src={staticFile("kourosh/address.mp3")} />}
    </AbsoluteFill>
  );
};
