import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Txt } from "../v17/Video";
import { FONT_NUM } from "../fonts";

// Kourosh Rug end card (sponsored ending, joined after the carpet video). Narration public/kourosh/address.mp3 (Peyman):
//   0.08 «تابلو فرش کوروش.»  2.16 «بازارِ مُبلِ دِلاوَران.»  4.40 «مابِینِ چَهارراهِ آزادِگان و تَکاوَران.»
//   7.76 «پِلاکِ سیصَد و سه، و سیصَد و یِک.» (ends 10.64)
// Beats: the logo blooms on a carpet field → a stylised map of Tehran, the camera flies east to Tehranpars → the street
// map: Delavaran street with the Azadegan and Takavaran crossroads, the block between them lights up → the pin drops on
// the shop, its storefront and the address card. The map is a drawing, not a survey: streets are schematic.
const FPS = 30;
export const KOUROSH_END_FRAMES = Math.round(11.9 * FPS);
const INK = "#1d1512";
const GOLD = "#e8c460";
const ease = Easing.bezier(0.45, 0, 0.25, 1);
const lerp = (t: number, a: number, b: number, v0: number, v1: number) => interpolate(t, [a, b], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
const pop = (t: number, a: number, d = 0.4) => interpolate(t, [a, a + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.back(1.7)) });
const fade = (t: number, a: number, d = 0.3) => interpolate(t, [a, a + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
const L1 = 2.1, L2 = 4.34, L3 = 7.7;

// a carpet field: medallion lattice in deep red and indigo
const CarpetField: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill="#5a0c16" />
    {Array.from({ length: 9 }, (_, r) => Array.from({ length: 6 }, (_, i) => {
      const x = 90 + i * 180 + (r % 2) * 90, y = 100 + r * 220;
      return <g key={`${r}-${i}`} transform={`translate(${x} ${y})`} opacity={0.5}>
        <path d="M 0 -80 L 60 0 L 0 80 L -60 0 Z" fill="#7a1a26" stroke="#9a2a34" strokeWidth={3} />
        <path d="M 0 -40 L 30 0 L 0 40 L -30 0 Z" fill="#2a2a5a" />
        <circle r={8} fill={GOLD} opacity={0.6 + 0.3 * Math.sin(t * 2 + r + i)} />
      </g>;
    }))}
    {/* borders */}
    {[[0, 0, 1080, 60], [0, 1860, 1080, 60], [0, 0, 60, 1920], [1020, 0, 60, 1920]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} fill="#1e2350" />)}
    <rect x={60} y={60} width={960} height={1800} fill="none" stroke={GOLD} strokeWidth={6} />
    <rect x={78} y={78} width={924} height={1764} fill="none" stroke={GOLD} strokeWidth={2} opacity={0.6} />
  </g>
);

// stylised Tehran by night (navigation-app look): the Alborz in silhouette, glowing highways, the city's lights, Milad
// tower lit; a gold route draws itself from the centre east to Tehranpars.
const rr = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const TehranMap: React.FC<{ t: number; route: number }> = ({ t, route }) => {
  const hw: [number, number, number, number][] = [[-1300, 250, 2400, 300], [-1300, 900, 2400, 860], [-1300, 1500, 2400, 1560]];
  const RT = "M -520 760 C -200 760 100 880 500 880 S 1200 820 1500 760 S 1700 720 1800 700";
  return (
    <g>
      <defs>
        <filter id="keglow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10" /></filter>
        <linearGradient id="kemtn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a3456" /><stop offset="1" stopColor="#121830" /></linearGradient>
      </defs>
      <rect x={-2400} y={-2400} width={7000} height={7000} fill="#0b1020" />
      {/* the Alborz */}
      <path d="M -1400 -160 L -1100 -420 L -880 -280 L -560 -560 L -260 -330 L 60 -600 L 380 -360 L 720 -640 L 1040 -380 L 1360 -620 L 1680 -340 L 2000 -560 L 2500 -260 L 2500 -60 L -1400 -60 Z" fill="url(#kemtn)" stroke="#3a4670" strokeWidth={4} />
      {[[-560, -560], [60, -600], [720, -640], [1360, -620], [2000, -560]].map(([x, y], i) => <path key={i} d={`M ${x} ${y} l -70 80 q 30 -14 70 0 q 40 -14 70 0 Z`} fill="#dfe6f4" opacity={0.85} />)}
      {/* city blocks as faint tiles and thousands of lights */}
      {Array.from({ length: 15 }, (_, r) => Array.from({ length: 24 }, (_, i) => <rect key={`${r}-${i}`} x={-1250 + i * 150} y={-20 + r * 150} width={132} height={132} rx={10} fill={(r * 7 + i * 3) % 13 === 0 ? "#14301e" : "#151b30"} />))}
      {Array.from({ length: 900 }, (_, i) => <circle key={`l${i}`} cx={-1250 + rr(i) * 3600} cy={-20 + rr(i + 999) * 2200} r={2 + rr(i + 7) * 3} fill={rr(i + 3) > 0.7 ? "#ffd27a" : "#9fb8ff"} opacity={0.35 + 0.4 * Math.abs(Math.sin(t * 2 + i))} />)}
      {/* highways, glowing */}
      {hw.map(([x1, y1, x2, y2], i) => <g key={`h${i}`}><path d={`M ${x1} ${y1} L ${x2} ${y2}`} stroke="#ff9a3a" strokeWidth={34} filter="url(#keglow)" opacity={0.6} /><path d={`M ${x1} ${y1} L ${x2} ${y2}`} stroke="#ffb860" strokeWidth={12} /></g>)}
      {[-700, 0, 700, 1500].map((x, i) => <g key={`v${i}`}><path d={`M ${x} -60 L ${x + (i % 2 ? 80 : -50)} 2200`} stroke="#ff9a3a" strokeWidth={30} filter="url(#keglow)" opacity={0.5} /><path d={`M ${x} -60 L ${x + (i % 2 ? 80 : -50)} 2200`} stroke="#ffb860" strokeWidth={10} /></g>)}
      {/* Milad tower */}
      <g transform="translate(-520 640)">
        <circle cx={0} cy={-230} r={90} fill="#7ab8ff" opacity={0.25} filter="url(#keglow)" />
        <path d="M -12 0 L -5 -260 L 5 -260 L 12 0 Z" fill="#9ac8ff" /><ellipse cx={0} cy={-224} rx={40} ry={24} fill="#cfe4ff" stroke="#5a8acc" strokeWidth={3} /><path d="M 0 -260 V -340" stroke="#cfe4ff" strokeWidth={5} /><circle cx={0} cy={-344} r={6} fill="#ff4a4a" opacity={0.5 + 0.5 * Math.sin(t * 6)} />
      </g>
      <Txt x={-520} y={720} s={46} fill="#cfe4ff" stroke="#0b1020" sw={10}>برج میلاد</Txt>
      <Txt x={300} y={560} s={84} fill="#ffffff" o={0.5} stroke="#0b1020" sw={12}>تهران</Txt>
      {/* the gold route */}
      <path d={RT} stroke="#ffcc33" strokeWidth={40} fill="none" filter="url(#keglow)" opacity={0.7} strokeDasharray="4000" strokeDashoffset={4000 * (1 - route)} strokeLinecap="round" />
      <path d={RT} stroke="#ffe48a" strokeWidth={16} fill="none" strokeDasharray="4000" strokeDashoffset={4000 * (1 - route)} strokeLinecap="round" />
      {/* Tehranpars */}
      <circle cx={1800} cy={700} r={170 + 40 * ((t * 1.2) % 1)} fill="none" stroke="#ffcc33" strokeWidth={6} opacity={route > 0.95 ? 1 - ((t * 1.2) % 1) : 0} />
      <circle cx={1800} cy={700} r={20} fill="#ffcc33" opacity={route > 0.95 ? 1 : 0} />
      <Txt x={1800} y={600} s={64} fill="#ffe48a" stroke="#0b1020" sw={12}>تهرانپارس</Txt>
    </g>
  );
};

// the street at night in a tilted 3D view: Delavaran street glows gold across the frame, the two crossroads, lit
// furniture shops and buildings extruded in perspective; the block between the crossroads lights up.
const VY0 = 360, VY1 = 1920;
const P = (x: number, y: number): [number, number] => [540 + (x - 540) * (0.5 + 0.5 * y), VY0 + (VY1 - VY0) * y];
const quad = (pts: [number, number][]) => `M ${pts.map((q) => q.join(" ")).join(" L ")} Z`;
const XS = [-520, -40, 200, 880, 1120, 1600], YS = [0.0, 0.17, 0.38, 0.52, 0.74, 1.05];
const StreetMap: React.FC<{ t: number; seg: number }> = ({ t, seg }) => {
  // eslint-disable-next-line
  const blocks: { x0: number; x1: number; y0: number; y1: number; h: number; k: number; shop: boolean }[] = [];
  for (let r = 0; r < YS.length - 1; r++) for (let c = 0; c < XS.length - 1; c++) {
    if (r === 2) continue; // Delavaran street
    const pad = 26, y0 = YS[r] + 0.012, y1 = YS[r + 1] - 0.012;
    const n = 2;
    for (let k = 0; k < n; k++) {
      const xa = XS[c] + pad + ((XS[c + 1] - XS[c] - 2 * pad) * k) / n + 6, xb = XS[c] + pad + ((XS[c + 1] - XS[c] - 2 * pad) * (k + 1)) / n - 6;
      blocks.push({ x0: xa, x1: xb, y0, y1, h: 16 + rr(r * 31 + c * 7 + k) * 44, k: r * 100 + c * 10 + k, shop: r === 1 || r === 3 });
    }
  }
  blocks.sort((a, b) => a.y1 - b.y1);
  const road = (pts: [number, number][], w: number, c: string) => <path d={quad(pts)} fill={c} />;
  return (
    <g>
      <defs><filter id="keglow2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9" /></filter>
        <linearGradient id="kesky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#05070f" /><stop offset="1" stopColor="#141a30" /></linearGradient></defs>
      <rect x={-200} y={-200} width={1480} height={2400} fill="#141a30" />
      <rect x={-200} y={-200} width={1480} height={VY0 + 200} fill="url(#kesky)" />
      {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={rr(i) * 1080} cy={rr(i + 50) * (VY0 - 40)} r={1.5 + rr(i + 4) * 2} fill="#fff" opacity={0.3 + 0.4 * Math.abs(Math.sin(t + i))} />)}
      {/* cross streets */}
      {XS.slice(1, -1).map((x, i) => { const w = x === 200 || x === 880 ? 44 : 28; return <g key={i}>{road([P(x - w, 0), P(x + w, 0), P(x + w, 1.05), P(x - w, 1.05)], w, "#0c101e")}<path d={`M ${P(x, 0).join(" ")} L ${P(x, 1.05).join(" ")}`} stroke="#3a4466" strokeWidth={3} strokeDasharray="20 24" /></g>; })}
      {/* side streets */}
      {[0.17, 0.74].map((y, i) => road([P(-600, y - 0.012), P(1700, y - 0.012), P(1700, y + 0.012), P(-600, y + 0.012)], 0, "#0c101e"))}
      {/* Delavaran street, glowing */}
      {road([P(-600, 0.385), P(1700, 0.385), P(1700, 0.515), P(-600, 0.515)], 0, "#0e1324")}
      <path d={`M ${P(-600, 0.385).join(" ")} L ${P(1700, 0.385).join(" ")} M ${P(-600, 0.515).join(" ")} L ${P(1700, 0.515).join(" ")}`} stroke="#5a6690" strokeWidth={4} />
      <path d={`M ${P(-600, 0.45).join(" ")} L ${P(1700, 0.45).join(" ")}`} stroke="#e8c460" strokeWidth={26} filter="url(#keglow2)" opacity={0.55} />
      <path d={`M ${P(-600, 0.45).join(" ")} L ${P(1700, 0.45).join(" ")}`} stroke="#e8c460" strokeWidth={5} strokeDasharray="34 26" />
      {/* the block between the crossroads */}
      {seg > 0 && <g>
        <path d={`M ${P(200, 0.45).join(" ")} L ${P(200 + 680 * seg, 0.45).join(" ")}`} stroke="#ff3a3a" strokeWidth={40} filter="url(#keglow2)" opacity={0.7} strokeLinecap="round" />
        <path d={`M ${P(200, 0.45).join(" ")} L ${P(200 + 680 * seg, 0.45).join(" ")}`} stroke="#ff5a5a" strokeWidth={14} strokeLinecap="round" />
      </g>}
      {[200, 880].map((x, i) => { const [cx, cy] = P(x, 0.45); return <g key={i} opacity={seg > i * 0.95 ? 1 : 0.35}><ellipse cx={cx} cy={cy} rx={70} ry={30} fill="none" stroke="#ffcc33" strokeWidth={6} /><ellipse cx={cx} cy={cy} rx={70 + 24 * ((t * 1.3 + i * 0.5) % 1)} ry={30 + 10 * ((t * 1.3 + i * 0.5) % 1)} fill="none" stroke="#ffcc33" strokeWidth={4} opacity={1 - ((t * 1.3 + i * 0.5) % 1)} /></g>; })}
      {/* buildings, far to near */}
      {blocks.map((b) => {
        const d = (b.y0 + b.y1) / 2, sc = 0.5 + 0.5 * d, h = b.h * sc;
        const bl = P(b.x0, b.y1), br = P(b.x1, b.y1), fl = P(b.x0, b.y0), fr = P(b.x1, b.y0);
        const up = (q: [number, number]): [number, number] => [q[0], q[1] - h];
        const lit = b.shop && rr(b.k) > 0.25;
        const near = b.y1 < 0.45 ? "front" : "front";
        return <g key={b.k}>
          <path d={quad([up(fl), up(fr), up(br), up(bl)])} fill={["#3a4670", "#44507a", "#36405e", "#4a4a6e"][b.k % 4]} stroke="#5e6a96" strokeWidth={2} />
          <path d={quad([bl, br, up(br), up(bl)])} fill="#222a46" stroke="#0a0e1a" strokeWidth={2} />
          {br[0] < 540 && <path d={quad([br, fr, up(fr), up(br)])} fill="#1a2038" />}
          {bl[0] > 540 && <path d={quad([bl, fl, up(fl), up(bl)])} fill="#1a2038" />}
          {/* windows */}
          {Array.from({ length: Math.max(1, Math.floor(h / 26)) }, (_, r) => Array.from({ length: Math.max(1, Math.floor((br[0] - bl[0]) / 28)) }, (_, c) => rr(b.k * 13 + r * 5 + c) > 0.45 ? <rect key={`${r}-${c}`} x={bl[0] + 10 + c * 28 * 1} y={bl[1] - h + 10 + r * 26} width={12 * sc + 4} height={10 * sc + 3} fill={rr(b.k + r + c) > 0.3 ? "#ffd27a" : "#9fb8ff"} opacity={0.85} /> : null))}
          {/* shop fronts facing Delavaran */}
          {lit && near && b.y1 < 0.45 && <g><rect x={bl[0] + 6} y={bl[1] - 26 * sc} width={br[0] - bl[0] - 12} height={22 * sc} fill="#ffe0a0" opacity={0.9} /><rect x={bl[0] + 6} y={bl[1] - 26 * sc} width={br[0] - bl[0] - 12} height={22 * sc} fill="#ffcc66" opacity={0.6} filter="url(#keglow2)" /></g>}
        </g>;
      })}
      {/* street names */}
      <Chip x={P(200, 0.6)[0] - 20} y={P(200, 0.6)[1]} k={1} text="چهارراه آزادگان" s={42} bg="#111" fg="#fff" />
      <Chip x={P(880, 0.6)[0] + 20} y={P(880, 0.6)[1]} k={1} text="چهارراه تکاوران" s={42} bg="#111" fg="#fff" />
      <Txt x={P(540, 0.45)[0]} y={P(540, 0.45)[1] + 80} s={56} fill="#ffe48a" stroke="#0b1020" sw={12}>خیابان دلاوران</Txt>
    </g>
  );
};

const Pin: React.FC<{ x: number; y: number; k: number; t: number }> = ({ x, y, k, t }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y - (1 - k) * 300})`}>
    <ellipse cx={0} cy={10} rx={40 * k} ry={12 * k} fill="#000" opacity={0.25} />
    <circle cx={0} cy={0} r={60 + 30 * ((t * 1.2) % 1)} fill="none" stroke="#c4161c" strokeWidth={5} opacity={1 - ((t * 1.2) % 1)} />
    <path d="M 0 0 C -20 -40 -60 -70 -60 -120 C -60 -160 -32 -186 0 -186 C 32 -186 60 -160 60 -120 C 60 -70 20 -40 0 0 Z" fill="#c4161c" stroke={INK} strokeWidth={5} />
    <circle cx={0} cy={-122} r={24} fill="#fff" />
  </g>
);

const Chip: React.FC<{ x: number; y: number; k: number; text: string; s?: number; bg?: string; fg?: string }> = ({ x, y, k, text, s = 46, bg = "#111", fg = "#ffcc33" }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-(text.length * s * 0.29 + 34)} y={-s * 0.9} width={text.length * s * 0.58 + 68} height={s * 1.5} rx={s * 0.4} fill={bg} stroke={fg} strokeWidth={5} opacity={0.95} />
    <Txt x={0} y={s * 0.28} s={s} fill={fg}>{text}</Txt>
  </g>
);

export const KouroshEnd: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => {
  const t = useCurrentFrame() / FPS;
  // beat 1: logo; beat 2: Tehran fly-over; beat 3: street; beat 4: pin + shop + address
  const b2 = fade(t, L1 - 0.15, 0.3), b3 = fade(t, L2 - 0.15, 0.3);
  const camX = lerp(t, L1, L2 - 0.2, -350, 1800), camY = lerp(t, L1, L2 - 0.2, 650, 700), camZ = lerp(t, L1, L2 - 0.2, 0.55, 1.0);
  const seg = lerp(t, L2 + 0.4, L2 + 2.4, 0, 1);
  const sz = lerp(t, L2, 11.9, 0.9, 0.98);
  const pinK = pop(t, L3 - 0.1, 0.5);
  const shop = pop(t, L3 + 0.5, 0.5);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <CarpetField t={t} />
        {/* beat 2: Tehran */}
        {t < L2 + 0.2 && <g opacity={b2 * (1 - b3)}>
          <g transform={`translate(540 960) scale(${camZ}) translate(${-camX} ${-camY})`}><TehranMap t={t} route={lerp(t, L1 + 0.2, L2 - 0.3, 0, 1)} /></g>
          <Chip x={540} y={330} k={pop(t, L1 + 0.1)} text="تهران، تهرانپارس" s={50} />
        </g>}
        {/* beat 3 and 4: the street */}
        {t > L2 - 0.2 && <g opacity={b3}>
          <g transform={`translate(540 1060) scale(${sz}) translate(-540 -1060)`}>
            <StreetMap t={t} seg={seg} />
            <Pin x={P(540, 0.45)[0]} y={P(540, 0.45)[1] - 10} k={pinK} t={t} />
          </g>
          <Chip x={540} y={330} k={pop(t, L2 + 0.1)} text="بازار مبل دلاوران" s={52} />
          {/* the storefront card */}
          {shop > 0 && <g transform={`translate(540 600) scale(${shop})`}>
            <rect x={-330} y={-170} width={660} height={300} rx={24} fill="#fbf6ea" stroke={INK} strokeWidth={6} />
            <rect x={-330} y={-170} width={660} height={70} rx={24} fill="#5a0c16" />
            <Txt x={0} y={-120} s={40} fill={GOLD}>تابلو فرش کوروش</Txt>
            {[-200, 0, 200].map((x, i) => <g key={i}><rect x={x - 80} y={-80} width={160} height={150} fill="#a8c4d4" stroke={INK} strokeWidth={4} /><rect x={x - 60} y={-64} width={120} height={110} fill={["#9a1c2c", "#1e2350", "#7a5a2a"][i]} stroke={GOLD} strokeWidth={4} /><path d={`M ${x - 40} -40 h 80 M ${x - 40} 20 h 80`} stroke={GOLD} strokeWidth={3} /></g>)}
            <rect x={-300} y={86} width={600} height={34} rx={8} fill="#111" />
            <Txt x={0} y={113} s={30} fill="#ffcc33">پلاک ۳۰۱ و ۳۰۳</Txt>
          </g>}
        </g>}
      </svg>
      {/* beat 1: the logo blooms in the middle of the carpet */}
      {t < L1 + 0.3 && <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: 1 - fade(t, L1 - 0.1, 0.3) }}>
        <div style={{ width: 860, height: 607, position: "relative", transform: `scale(${0.7 + 0.3 * pop(t, 0.05, 0.7)})`, opacity: fade(t, 0.05, 0.4) }}>
          <div style={{ position: "absolute", inset: -80, background: "radial-gradient(circle, rgba(255,214,130,0.35) 0%, rgba(0,0,0,0) 65%)" }} />
          <Img src={staticFile("kourosh/logo-gold.png")} style={{ width: 860, height: 607, position: "absolute", inset: 0 }} />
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
