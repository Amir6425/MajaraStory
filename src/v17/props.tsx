import React from "react";
import { staticFile } from "remotion";
import { FONT_NUM } from "../fonts";

// Props for V17 (Mojahedin, 1965–today). Every prop is drawn around (x, y) = the point where it stands on the ground,
// scaled by s. Vehicles and aircraft face +x (they drive / fly nose first to the right).
const INK = "#1d1512";
const T: React.FC<{ x: number; y: number; s: number; fill?: string; children: React.ReactNode; anchor?: "middle" | "start" | "end"; o?: number; w?: number }> = ({ x, y, s, fill = INK, children, anchor = "middle", o = 1, w }) => (
  <text x={x} y={y} fontFamily={FONT_NUM} fontSize={s} fill={fill} textAnchor={anchor} direction="rtl" opacity={o} fontWeight={w}>{children}</text>
);
const wave = (w: number, t: number) => (x: number) => Math.sin(t * 3 + x / 60) * (x / w) * 10;
const cloth = (w: number, h: number, t: number) => {
  const wv = wave(w, t);
  return `M 0 0 C ${w * 0.33} ${wv(w * 0.33)} ${w * 0.66} ${wv(w * 0.66)} ${w} ${wv(w)} L ${w} ${h + wv(w)} C ${w * 0.66} ${h + wv(w * 0.66)} ${w * 0.33} ${h + wv(w * 0.33)} 0 ${h} Z`;
};

// ── the MEK emblem, from the organisation's flag (Wikimedia Commons "Flag of the People's Mujahedin of Iran.svg"):
// red on white — star, sickle, the map of Iran, a raised fist with a rifle crossed by a second rifle, the word «مجاهد»,
// an anvil, a wheat branch, the verse on top and «مجاهدین خلق ایران» below. Drawn from the file itself.
// (x, y) = centre of the ring; s = 1 is 376 px wide.
export const MekEmblem: React.FC<{ x: number; y: number; s?: number; disc?: string; o?: number }> = ({ x, y, s = 1, disc, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {disc && <circle cx={0} cy={6} r={206} fill={disc} />}
    <image href={staticFile("v17/mek-emblem.svg")} x={-188} y={-200} width={376} height={412} />
  </g>
);
// the flag: white field with the red emblem
export const MekFlag: React.FC<{ x: number; y: number; w: number; t?: number; pole?: boolean }> = ({ x, y, w, t = 0, pole = true }) => {
  const h = w * 0.667;
  const wv = wave(w, t);
  return (
    <g transform={`translate(${x} ${y})`}>
      {pole && <g><rect x={-10} y={-20} width={10} height={h + w * 1.3} fill="#6a5440" stroke={INK} strokeWidth={3} /><circle cx={-5} cy={-24} r={9} fill="#d4af37" stroke={INK} strokeWidth={2} /></g>}
      <path d={cloth(w, h, t)} fill="#fbfaf6" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <MekEmblem x={w / 2} y={h / 2 + wv(w / 2) * 0.9} s={(h * 0.82) / 412} />
      <path d={`M ${w * 0.7} 6 C ${w * 0.74} ${h * 0.4} ${w * 0.72} ${h * 0.7} ${w * 0.76} ${h - 6}`} stroke="#000" strokeWidth={w * 0.05} opacity={0.05 + 0.04 * Math.sin(t * 3)} fill="none" />
    </g>
  );
};

// Iraq 1963–91: red / white / black with three green stars
export const IraqFlag: React.FC<{ x: number; y: number; w: number; t?: number; pole?: boolean }> = ({ x, y, w, t = 0, pole = true }) => {
  const h = w * 0.66;
  const wv = wave(w, t);
  return (
    <g transform={`translate(${x} ${y})`}>
      {pole && <rect x={-10} y={-20} width={10} height={h + w * 1.3} fill="#6a5440" stroke={INK} strokeWidth={3} />}
      <defs><clipPath id={`iqf${Math.round(w)}`}><path d={cloth(w, h, t)} /></clipPath></defs>
      <g clipPath={`url(#iqf${Math.round(w)})`}>
        <rect x={0} y={-20} width={w} height={h / 3 + 20} fill="#ce1126" />
        <rect x={0} y={h / 3} width={w} height={h / 3} fill="#fff" />
        <rect x={0} y={(2 * h) / 3} width={w} height={h / 3 + 20} fill="#111" />
        {[0.28, 0.5, 0.72].map((f) => {
          const cx = w * f, cy = h / 2 + wv(cx) * 0.8, r = h * 0.09;
          return <path key={f} d={Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.42 : r; return `${i ? "L" : "M"} ${cx + Math.cos(a) * rr} ${cy + Math.sin(a) * rr}`; }).join(" ") + " Z"} fill="#007a3d" />;
        })}
      </g>
      <path d={cloth(w, h, t)} fill="none" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    </g>
  );
};

// ── the framed portrait of Ayatollah Khomeini (only as a picture, head and shoulders): black turban, long white
// beard, heavy dark brows over deep-set eyes, black aba over a grey qaba.
export const KhomeiniPortrait: React.FC<{ x: number; y: number; w?: number; rot?: number; stick?: boolean }> = ({ x, y, w = 240, rot = 0, stick }) => {
  const s = w / 300;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {stick && <rect x={-9} y={180} width={18} height={360} fill="#8a6a44" stroke={INK} strokeWidth={4} />}
      <rect x={-150} y={-190} width={300} height={380} rx={6} fill="#f4efe2" stroke={INK} strokeWidth={6} />
      <defs><clipPath id="khP"><rect x={-132} y={-172} width={264} height={344} /></clipPath></defs>
      <g clipPath="url(#khP)">
        <rect x={-132} y={-172} width={264} height={344} fill="#9aa4ac" />
        {/* aba over the qaba */}
        <path d="M -150 180 C -150 90 -100 54 0 50 C 100 54 150 90 150 180 Z" fill="#14141a" />
        <path d="M -40 56 L 0 180 L 40 56 Z" fill="#6a6a70" />
        {/* the long beard and face */}
        <path d="M -64 -40 C -66 30 -40 104 0 120 C 40 104 66 30 64 -40 Z" fill="#e8e4dc" stroke={INK} strokeWidth={3} />
        <path d="M -58 -92 C -58 -128 -30 -142 0 -142 C 30 -142 58 -128 58 -92 L 58 -30 C 40 -14 -40 -14 -58 -30 Z" fill="#d8b49a" stroke={INK} strokeWidth={4} />
        {[-30, -10, 10, 30].map((bx) => <path key={bx} d={`M ${bx} -10 Q ${bx * 1.2} 50 ${bx * 0.6} 100`} stroke="#b8b4ac" strokeWidth={2.5} fill="none" />)}
        <path d="M -60 -40 C -40 -20 40 -20 60 -40 C 50 -4 -50 -4 -60 -40 Z" fill="#e8e4dc" />
        <path d="M -30 -34 Q 0 -44 30 -34 Q 0 -26 -30 -34 Z" fill="#dedad2" stroke={INK} strokeWidth={2} />
        {/* heavy dark brows, deep-set eyes, long nose */}
        <path d="M -48 -92 Q -32 -104 -12 -94 M 48 -92 Q 32 -104 12 -94" stroke="#2a2420" strokeWidth={9} fill="none" strokeLinecap="round" />
        <ellipse cx={-28} cy={-80} rx={12} ry={6} fill="#a08070" /><ellipse cx={28} cy={-80} rx={12} ry={6} fill="#a08070" />
        <circle cx={-27} cy={-80} r={4} fill="#1a120c" /><circle cx={27} cy={-80} r={4} fill="#1a120c" />
        <path d="M -4 -86 L -8 -50 Q 0 -44 8 -50 L 4 -86" fill="#d8b49a" stroke={INK} strokeWidth={2.5} />
        {/* the black turban */}
        <path d="M -72 -112 C -82 -176 -30 -196 0 -196 C 30 -196 82 -176 72 -112 C 40 -126 -40 -126 -72 -112 Z" fill="#141418" stroke={INK} strokeWidth={4} />
        {[0, 1, 2].map((i) => <path key={i} d={`M -66 ${-128 - i * 18} C -30 ${-140 - i * 18} 30 ${-140 - i * 18} 66 ${-128 - i * 18}`} stroke="#34343c" strokeWidth={3} fill="none" />)}
      </g>
      <rect x={-132} y={-172} width={264} height={344} fill="none" stroke={INK} strokeWidth={3} />
    </g>
  );
};

// a hand-lettered placard on a stick
export const Placard: React.FC<{ x: number; y: number; text: string; s?: number; rot?: number; bg?: string; fg?: string; w?: number }> = ({ x, y, text, s = 1, rot = 0, bg = "#f4efe2", fg = "#b8141c", w = 300 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-8} y={60} width={16} height={320} fill="#8a6a44" stroke={INK} strokeWidth={4} />
    <rect x={-w / 2} y={-60} width={w} height={130} rx={6} fill={bg} stroke={INK} strokeWidth={5} />
    <T x={0} y={24} s={Math.min(54, (w * 1.6) / Math.max(4, text.length))} fill={fg} w={700}>{text}</T>
  </g>
);

// a long cloth banner strung across the street
export const Banner: React.FC<{ x: number; y: number; w: number; text: string; bg?: string; fg?: string; t?: number; s?: number }> = ({ x, y, w, text, bg = "#f4efe2", fg = "#14141a", t = 0, s = 56 }) => {
  const sag = 14 + Math.sin(t * 2) * 3;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M ${-w / 2} 0 Q 0 ${sag} ${w / 2} 0 L ${w / 2} 90 Q 0 ${90 + sag} ${-w / 2} 90 Z`} fill={bg} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <T x={0} y={62 + sag / 2} s={s} fill={fg} w={700}>{text}</T>
    </g>
  );
};

// ── Tehran in the 60s/70s: a street of brick fronts with shop signs and balconies
export const OldTehran: React.FC<{ y: number; night?: boolean; lit?: number }> = ({ y, night, lit = 0 }) => {
  const B = night ? ["#3a2e2a", "#2e2a2e", "#40342c", "#342a28"] : ["#b88a64", "#c49e78", "#a87a58", "#bca084"];
  const xs = [-60, 170, 380, 600, 820, 1000];
  return (
    <g>
      {xs.map((x, i) => {
        const w = (xs[i + 1] ?? 1200) - x + 4, h = 420 + ((i * 97) % 3) * 70;
        return (
          <g key={i}>
            <rect x={x} y={y - h} width={w} height={h} fill={B[i % 4]} stroke={INK} strokeWidth={4} />
            {/* brick courses */}
            {Array.from({ length: Math.floor(h / 26) }, (_, r) => <path key={r} d={`M ${x} ${y - h + r * 26} H ${x + w}`} stroke={INK} strokeWidth={1} opacity={0.12} />)}
            <rect x={x - 4} y={y - h - 14} width={w + 8} height={16} fill={night ? "#2a2220" : "#8a6a4a"} stroke={INK} strokeWidth={3} />
            {/* windows with shutters (lit at night) */}
            {[0, 1].map((r) => [0, 1].map((c) => {
              const wx = x + 30 + c * (w / 2), wy = y - h + 60 + r * 120;
              return wy < y - 200 ? <g key={`${r}${c}`}>
                <rect x={wx} y={wy} width={w / 2 - 60} height={80} fill={night && (i + r + c) % 3 !== 0 ? `rgba(255,200,110,${0.35 + 0.5 * lit})` : night ? "#141820" : "#4a6a80"} stroke={INK} strokeWidth={3} />
                <path d={`M ${wx + (w / 2 - 60) / 2} ${wy} V ${wy + 80}`} stroke={INK} strokeWidth={2} />
                <path d={`M ${wx - 6} ${wy + 84} H ${wx + w / 2 - 54}`} stroke={INK} strokeWidth={5} />
              </g> : null;
            }))}
            {/* shop front */}
            <rect x={x + 16} y={y - 160} width={w - 32} height={160} fill={night ? "#1a1614" : "#5a4a3a"} stroke={INK} strokeWidth={3} />
            <rect x={x + 26} y={y - 200} width={w - 52} height={40} fill={["#2a5a8a", "#8a2a2a", "#2a6a4a", "#6a4a8a"][i % 4]} stroke={INK} strokeWidth={3} opacity={night ? 0.6 : 1} />
            <T x={x + w / 2} y={y - 170} s={26} fill="#f4efe2" o={night ? 0.7 : 1}>{["عطاری", "خیاطی", "نانوایی", "کتاب‌فروشی", "ساعت‌سازی", "بقالی"][i % 6]}</T>
          </g>
        );
      })}
    </g>
  );
};

// a 1970s bank front
export const Bank: React.FC<{ x: number; y: number; s?: number; alarm?: number }> = ({ x, y, s = 1, alarm = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-300} y={-560} width={600} height={560} fill="#d8d2c4" stroke={INK} strokeWidth={6} />
    <rect x={-320} y={-590} width={640} height={40} fill="#bab2a2" stroke={INK} strokeWidth={5} />
    {[-240, -120, 120, 240].map((cx) => <g key={cx}><rect x={cx - 26} y={-540} width={52} height={540} fill="#e8e2d4" stroke={INK} strokeWidth={4} />{[0, 1, 2].map((i) => <path key={i} d={`M ${cx - 14 + i * 14} -530 V -10`} stroke={INK} strokeWidth={1.5} opacity={0.3} />)}</g>)}
    <rect x={-210} y={-480} width={420} height={70} fill="#1d3a6a" stroke={INK} strokeWidth={4} />
    <T x={0} y={-430} s={54} fill="#f4e6c0" w={700}>بانک</T>
    <rect x={-80} y={-320} width={160} height={320} fill="#2a3442" stroke={INK} strokeWidth={5} />
    <path d="M 0 -320 V 0" stroke="#8a9aaa" strokeWidth={3} />
    <circle cx={-14} cy={-160} r={6} fill="#d4af37" /><circle cx={14} cy={-160} r={6} fill="#d4af37" />
    {[-180, 180].map((wx) => <rect key={wx} x={wx - 50} y={-360} width={100} height={160} fill="#6a8aa0" stroke={INK} strokeWidth={4} />)}
    <rect x={-300} y={-20} width={600} height={20} fill="#a8a092" stroke={INK} strokeWidth={4} />
    {alarm > 0 && <g><circle cx={250} cy={-520} r={22} fill={Math.floor(alarm * 6) % 2 ? "#ff3020" : "#801010"} stroke={INK} strokeWidth={3} />{Math.floor(alarm * 6) % 2 === 1 && <circle cx={250} cy={-520} r={50} fill="#ff3020" opacity={0.3} />}</g>}
  </g>
);

// a big 70s American sedan, nose to +x
export const Sedan: React.FC<{ x: number; y: number; s?: number; t?: number; c?: string; flag?: boolean; dark?: boolean }> = ({ x, y, s = 1, t = 0, c = "#2a3a52", flag, dark }) => {
  const spin = (t * 540) % 360;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={300} ry={14} fill="#000" opacity={0.3} />
      <path d="M -290 -40 L -280 -96 L -150 -104 L -90 -170 L 90 -170 L 150 -104 L 280 -96 L 300 -60 L 300 -30 L -290 -30 Z" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M -76 -158 L 80 -158 L 128 -106 L -124 -106 Z" fill={dark ? "#141a24" : "#8ab0c8"} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 4 -158 V -106" stroke={INK} strokeWidth={5} />
      <path d="M -290 -70 H 300" stroke="#e8e8e8" strokeWidth={4} opacity={0.7} />
      <rect x={286} y={-70} width={18} height={22} fill="#fff6c0" stroke={INK} strokeWidth={2} />
      <rect x={-296} y={-74} width={12} height={20} fill="#d02020" stroke={INK} strokeWidth={2} />
      <rect x={270} y={-44} width={40} height={14} rx={4} fill="#c8c8c8" stroke={INK} strokeWidth={2} />
      <rect x={-300} y={-44} width={40} height={14} rx={4} fill="#c8c8c8" stroke={INK} strokeWidth={2} />
      {flag && <g><path d="M 250 -104 V -150" stroke="#888" strokeWidth={3} /><rect x={250} y={-150} width={36} height={22} fill="#fff" stroke={INK} strokeWidth={1.5} />{[0, 2, 4, 6].map((i) => <rect key={i} x={250} y={-150 + i * 3.14} width={36} height={3.14} fill="#b22234" />)}<rect x={250} y={-150} width={15} height={12} fill="#3c3b6e" /></g>}
      {[-170, 180].map((wx) => (
        <g key={wx} transform={`translate(${wx} -26)`}>
          <circle r={42} fill="#141414" stroke={INK} strokeWidth={4} />
          <circle r={24} fill="#b8b8b8" stroke={INK} strokeWidth={3} />
          <g transform={`rotate(${spin})`}>{[0, 72, 144, 216, 288].map((a) => <path key={a} d="M 0 0 L 0 -20" stroke="#6a6a6a" strokeWidth={4} transform={`rotate(${a})`} />)}</g>
        </g>
      ))}
    </g>
  );
};

// an air-force Boeing 707 (grey, no flag), nose to +x
export const AirForce707: React.FC<{ x: number; y: number; s?: number; rot?: number; gear?: boolean; lit?: boolean }> = ({ x, y, s = 1, rot = 0, gear, lit }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M 10 -6 L -90 -70 L -60 -70 L 70 -10 Z" fill="#8a929a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    {[-40, 10].map((ex, i) => <rect key={i} x={ex - 4} y={-46 + i * 16} width={46} height={16} rx={8} fill="#7a828a" stroke={INK} strokeWidth={3} />)}
    <path d="M -300 -20 C -300 -40 -280 -46 -250 -46 L 230 -46 C 290 -46 320 -30 330 -10 C 320 10 290 14 230 14 L -250 14 C -280 14 -300 4 -300 -20 Z" fill="#c8ccd2" stroke={INK} strokeWidth={5} />
    <path d="M -300 -6 C -200 2 200 2 326 -2 C 318 10 290 14 230 14 L -250 14 C -280 14 -300 4 -300 -6 Z" fill="#9aa2aa" />
    <path d="M -290 -16 H 318" stroke="#2a3a5a" strokeWidth={5} />
    <path d="M -230 -46 L -290 -160 L -250 -160 L -170 -46 Z" fill="#aab2ba" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -278 -150 L -256 -150" stroke="#2a3a5a" strokeWidth={6} />
    <path d="M -230 -14 L -300 -40 L -280 -40 L -200 -16 Z" fill="#b8bec4" stroke={INK} strokeWidth={3} />
    {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={-200 + i * 20} cy={-28} r={4.5} fill={lit ? "#ffd890" : "#2a3a4a"} />)}
    <path d="M 290 -36 L 316 -24 L 300 -20 Z" fill={lit ? "#ffe0a0" : "#2a3a4a"} />
    <T x={0} y={-54} s={26} fill="#2a3a5a" w={700}>نیروی هوایی</T>
    <path d="M 60 -4 L -60 96 L -20 96 L 130 0 Z" fill="#b0b6bc" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    {[-20, 40].map((ex, i) => <g key={i}><rect x={ex - 6} y={58 - i * 32} width={60} height={20} rx={10} fill="#9aa2aa" stroke={INK} strokeWidth={3} /><path d={`M ${ex + 16} ${58 - i * 32} l 10 -12`} stroke={INK} strokeWidth={3} /></g>)}
    {gear && <g><path d="M 160 14 V 40 M -40 14 V 40" stroke="#3a3a3a" strokeWidth={6} /><circle cx={160} cy={46} r={10} fill="#1a1a1a" /><circle cx={-40} cy={46} r={12} fill="#1a1a1a" /><circle cx={-16} cy={46} r={12} fill="#1a1a1a" /></g>}
    <circle cx={-60} cy={96} r={6} fill="#ff3030" /><circle cx={-290} cy={-160} r={5} fill="#fff" />
  </g>
);

// the flight deck seen from behind the seats: windshield, panel of dials, the yokes
export const Cockpit: React.FC<{ t: number; night?: boolean }> = ({ t, night = true }) => (
  <g>
    <rect x={-50} y={-50} width={1180} height={2020} fill="#1a1e24" />
    {/* windshield panes */}
    <path d="M 40 300 L 300 180 L 520 170 L 520 620 L 60 640 Z M 1040 300 L 780 180 L 560 170 L 560 620 L 1020 640 Z" fill={night ? "#0c1830" : "#6aa0d0"} stroke="#3a3e46" strokeWidth={22} strokeLinejoin="round" />
    {night && Array.from({ length: 26 }, (_, i) => <circle key={i} cx={(i * 211) % 980 + 60} cy={200 + ((i * 97) % 380)} r={2 + (i % 3)} fill="#fff" opacity={0.6 + 0.4 * Math.sin(t * 3 + i)} />)}
    <path d="M 60 600 C 300 570 780 570 1020 600 L 1020 640 L 60 640 Z" fill={night ? "#060a14" : "#8aa080"} />
    {/* glare shield and panel */}
    <path d="M -50 640 C 200 600 880 600 1130 640 L 1130 760 L -50 760 Z" fill="#2a2e36" stroke={INK} strokeWidth={6} />
    <rect x={-50} y={760} width={1180} height={400} fill="#30343c" />
    {Array.from({ length: 14 }, (_, i) => {
      const cx = 120 + (i % 7) * 140, cy = 840 + Math.floor(i / 7) * 150;
      const a = Math.sin(t * (0.6 + i * 0.13) + i) * 60 + i * 20;
      return <g key={i}><circle cx={cx} cy={cy} r={54} fill="#0e1014" stroke="#6a6e76" strokeWidth={8} />{[0, 60, 120, 180, 240, 300].map((k) => <path key={k} d={`M ${cx} ${cy - 44} v 10`} stroke="#c8c8c8" strokeWidth={3} transform={`rotate(${k} ${cx} ${cy})`} />)}<path d={`M ${cx} ${cy} L ${cx} ${cy - 40}`} stroke={i % 3 ? "#f4f4f4" : "#ffb030"} strokeWidth={5} strokeLinecap="round" transform={`rotate(${a} ${cx} ${cy})`} /><circle cx={cx} cy={cy} r={6} fill="#888" /></g>;
    })}
    {/* the throttles in the middle */}
    <rect x={430} y={1120} width={220} height={240} rx={14} fill="#24272e" stroke={INK} strokeWidth={5} />
    {[460, 510, 560, 610].map((tx) => <g key={tx}><path d={`M ${tx} 1240 L ${tx} 1150`} stroke="#9a9ea6" strokeWidth={10} /><rect x={tx - 14} y={1130} width={28} height={30} rx={6} fill="#d8d8d8" stroke={INK} strokeWidth={3} /></g>)}
  </g>
);

// an army camp: low barracks, a water tower, wire fence
export const Barracks: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#c8b48a" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-220} y={-140} width={440} height={140} fill={c} stroke={INK} strokeWidth={5} />
    <path d="M -240 -140 L 0 -200 L 240 -140 Z" fill="#8a7a5a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {[-160, -80, 80, 160].map((wx) => <rect key={wx} x={wx - 26} y={-110} width={52} height={44} fill="#3a4450" stroke={INK} strokeWidth={3} />)}
    <rect x={-30} y={-100} width={60} height={100} fill="#6a5a40" stroke={INK} strokeWidth={4} />
  </g>
);
export const CampGate: React.FC<{ x: number; y: number; s?: number; label: string; flag?: boolean; t?: number }> = ({ x, y, s = 1, label, flag = true, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-260, 260].map((px) => <g key={px}><rect x={px - 30} y={-380} width={60} height={380} fill="#c8b890" stroke={INK} strokeWidth={5} /><rect x={px - 40} y={-400} width={80} height={26} fill="#a89870" stroke={INK} strokeWidth={4} /></g>)}
    <rect x={-300} y={-370} width={600} height={90} fill="#e8dcc0" stroke={INK} strokeWidth={5} />
    <T x={0} y={-308} s={50} w={700}>{label}</T>
    <path d="M -230 -40 H 230" stroke="#c4161c" strokeWidth={14} strokeDasharray="40 30" />
    <path d="M -230 -40 H 230" stroke={INK} strokeWidth={2} opacity={0.4} />
    {flag && <MekFlag x={-200} y={-640} w={150} t={t} />}
  </g>
);
export const Fence: React.FC<{ x0: number; x1: number; y: number; h?: number; wire?: boolean }> = ({ x0, x1, y, h = 260, wire = true }) => (
  <g>
    {Array.from({ length: Math.ceil((x1 - x0) / 150) + 1 }, (_, i) => <rect key={i} x={x0 + i * 150 - 6} y={y - h} width={12} height={h} fill="#5a5a5a" stroke={INK} strokeWidth={3} />)}
    <g opacity={0.55} stroke="#7a7a7a" strokeWidth={2}>
      {Array.from({ length: Math.ceil((x1 - x0) / 30) }, (_, i) => <path key={i} d={`M ${x0 + i * 30} ${y - h} L ${x0 + i * 30 + h * 0.5} ${y} M ${x0 + i * 30 + h * 0.5} ${y - h} L ${x0 + i * 30} ${y}`} />)}
    </g>
    <path d={`M ${x0} ${y - h} H ${x1} M ${x0} ${y - 10} H ${x1}`} stroke="#5a5a5a" strokeWidth={5} />
    {wire && Array.from({ length: Math.ceil((x1 - x0) / 40) }, (_, i) => <circle key={i} cx={x0 + i * 40 + 20} cy={y - h - 14} r={16} fill="none" stroke="#6a6a6a" strokeWidth={3} />)}
  </g>
);

// a rotary phone and a transistor radio (banned in the camp)
export const Phone: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -110 0 L -80 -110 L 80 -110 L 110 0 Z" fill="#1a1a1e" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <circle cx={0} cy={-56} r={44} fill="#e8e4dc" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 10 }, (_, i) => { const a = (i * 30 - 60) * Math.PI / 180; return <circle key={i} cx={Math.cos(a) * 30} cy={-56 + Math.sin(a) * 30} r={7} fill="#1a1a1e" />; })}
    <path d="M -120 -120 C -120 -170 120 -170 120 -120 L 90 -116 C 70 -140 -70 -140 -90 -116 Z" fill="#1a1a1e" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  </g>
);
export const Radio: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -80 -150 L 80 -230" stroke="#b8b8b8" strokeWidth={5} />
    <rect x={-130} y={-150} width={260} height={150} rx={18} fill="#8a3a2a" stroke={INK} strokeWidth={5} />
    <circle cx={-60} cy={-75} r={46} fill="#3a2a24" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M -96 ${-100 + i * 12} H -24`} stroke="#6a5a50" strokeWidth={4} />)}
    <rect x={10} y={-120} width={100} height={40} rx={4} fill="#f4e8c0" stroke={INK} strokeWidth={3} />
    <path d="M 40 -120 V -80" stroke="#c4161c" strokeWidth={3} />
    <circle cx={40} cy={-44} r={14} fill="#d8d8d8" stroke={INK} strokeWidth={3} /><circle cx={84} cy={-44} r={14} fill="#d8d8d8" stroke={INK} strokeWidth={3} />
  </g>
);

// Saddam's bronze statue (Firdos Square), tilt = 0..1 as it is pulled down
export const SaddamStatue: React.FC<{ x: number; y: number; s?: number; tilt?: number }> = ({ x, y, s = 1, tilt = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-120} y={-420} width={240} height={420} fill="#c8c0b0" stroke={INK} strokeWidth={6} />
    {[0, 1, 2].map((i) => <path key={i} d={`M -120 ${-120 - i * 110} H 120`} stroke={INK} strokeWidth={2} opacity={0.3} />)}
    <rect x={-140} y={-440} width={280} height={30} fill="#b0a898" stroke={INK} strokeWidth={5} />
    <g transform={`translate(0 -440) rotate(${tilt * 72} 60 0)`}>
      {/* legs, coat, raised right arm */}
      <path d="M -34 0 L -30 -150 L 30 -150 L 34 0 L 10 0 L 0 -100 L -10 0 Z" fill="#4a4a3e" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M -60 -140 C -64 -250 -40 -290 0 -294 C 40 -290 64 -250 60 -140 Z" fill="#525246" stroke={INK} strokeWidth={4} />
      <path d="M 50 -270 L 120 -380 L 104 -392 L 36 -290 Z" fill="#525246" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M -50 -270 L -70 -170 L -52 -166 L -36 -260 Z" fill="#525246" stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={-324} r={34} fill="#5a5a4c" stroke={INK} strokeWidth={4} />
      <path d="M -18 -314 Q 0 -306 18 -314" stroke="#2a2a22" strokeWidth={6} />
      {tilt > 0 && <path d="M 0 -300 Q 300 -200 700 400" stroke="#c8a060" strokeWidth={5} fill="none" />}
    </g>
  </g>
);

// Albania: green mountains, the walled camp below
export const AlbaniaHills: React.FC<{ y: number }> = ({ y }) => (
  <g>
    <path d={`M -100 ${y - 120} L 120 ${y - 420} L 300 ${y - 300} L 520 ${y - 520} L 760 ${y - 330} L 940 ${y - 460} L 1180 ${y - 220} L 1180 ${y} L -100 ${y} Z`} fill="#6a8a9a" />
    <path d={`M 470 ${y - 470} L 520 ${y - 520} L 570 ${y - 480} L 540 ${y - 470} Z M 900 ${y - 420} L 940 ${y - 460} L 980 ${y - 424} Z`} fill="#f4f4f4" />
    <path d={`M -100 ${y - 40} C 200 ${y - 200} 400 ${y - 120} 600 ${y - 200} C 800 ${y - 280} 1000 ${y - 150} 1180 ${y - 190} L 1180 ${y} L -100 ${y} Z`} fill="#4a7a4a" />
    {Array.from({ length: 16 }, (_, i) => { const tx = -60 + i * 80, ty = y - 60 - ((i * 53) % 90); return <g key={i}><path d={`M ${tx} ${ty} l -18 40 h 36 Z`} fill="#2e5a34" /><path d={`M ${tx} ${ty - 22} l -14 32 h 28 Z`} fill="#3a6a3e" /></g>; })}
  </g>
);

// a heart (Rajavi's eye on Maryam) and a broken one
export const Heart: React.FC<{ x: number; y: number; k: number; s?: number; broken?: number; c?: string }> = ({ x, y, k, s = 1, broken = 0, c = "#e0303a" }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}>
    <g transform={`translate(${-broken * 20} 0) rotate(${-broken * 12})`}><path d="M 0 40 C -60 0 -70 -40 -40 -56 C -20 -66 -4 -52 0 -40 L 8 -10 L -6 10 L 6 30 Z" fill={c} stroke={INK} strokeWidth={4} strokeLinejoin="round" /></g>
    <g transform={`translate(${broken * 20} 0) rotate(${broken * 12})`}><path d="M 0 40 C 60 0 70 -40 40 -56 C 20 -66 4 -52 0 -40 L 8 -10 L -6 10 L 6 30 Z" fill={c} stroke={INK} strokeWidth={4} strokeLinejoin="round" /></g>
  </g>
) : null;

// a court/marriage document with a title and a stamp
export const Doc: React.FC<{ x: number; y: number; k: number; title: string; lines?: string[]; s?: number; rot?: number; tear?: number }> = ({ x, y, k, title, lines = [], s = 1, rot = -3, tear = 0 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * k})`}>
    <g transform={`translate(${-tear * 60} ${tear * 30}) rotate(${-tear * 10})`}>
      <path d={`M -200 -260 H ${tear ? 6 : 200} ${tear ? "L -10 -150 L 14 -40 L -8 60 L 10 160 L -4 260" : "V 260"} H -200 Z`} fill="#f6f0e0" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    </g>
    {tear > 0 && <g transform={`translate(${tear * 60} ${tear * 30}) rotate(${tear * 10})`}><path d="M 6 -260 H 200 V 260 H -4 L 10 160 L -8 60 L 14 -40 L -10 -150 Z" fill="#f6f0e0" stroke={INK} strokeWidth={5} strokeLinejoin="round" /></g>}
    {tear === 0 && <g>
      <T x={0} y={-180} s={52} w={700}>{title}</T>
      <path d="M -150 -150 H 150" stroke={INK} strokeWidth={3} />
      {lines.map((l, i) => <T key={i} x={150} y={-90 + i * 60} s={34} anchor="start">{l}</T>)}
      {Array.from({ length: 4 }, (_, i) => <path key={i} d={`M -160 ${70 + i * 36} H 160`} stroke={INK} strokeWidth={2} opacity={0.25} />)}
    </g>}
  </g>
) : null;

// a dark room with a single bulb (the 1965 basement)
export const Bulb: React.FC<{ x: number; y: number; t: number; on?: number }> = ({ x, y, t, on = 1 }) => {
  const sw = Math.sin(t * 1.6) * 4;
  return (
    <g transform={`rotate(${sw} ${x} ${y - 300})`}>
      <path d={`M ${x} ${y - 300} V ${y - 30}`} stroke="#2a2a2a" strokeWidth={4} />
      <rect x={x - 14} y={y - 40} width={28} height={22} fill="#5a5a5a" stroke={INK} strokeWidth={3} />
      <circle cx={x} cy={y} r={24} fill="#fff0b0" stroke={INK} strokeWidth={3} opacity={0.5 + 0.5 * on} />
      <circle cx={x} cy={y} r={120} fill="#ffd870" opacity={0.18 * on} />
    </g>
  );
};

// a pistol (for the table) and a stack of leaflets
export const Pistol: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -70 -30 H 60 V -8 H -10 L -18 40 L -44 40 L -40 -8 H -70 Z" fill="#2a2a2e" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -30 -8 Q -26 12 -8 8" stroke={INK} strokeWidth={4} fill="none" />
    <rect x={40} y={-36} width={8} height={8} fill="#2a2a2e" />
  </g>
);
export const Leaflets: React.FC<{ x: number; y: number; s?: number; n?: number; title?: string }> = ({ x, y, s = 1, n = 5, title }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: n }, (_, i) => <rect key={i} x={-120 + i * 3} y={-16 - i * 8} width={240} height={160} fill={i === n - 1 ? "#f6f0e0" : "#e8e0cc"} stroke={INK} strokeWidth={3} transform={`rotate(${(i % 2 ? 2 : -2)} 0 ${-i * 8})`} />)}
    {title && <T x={0} y={40 - n * 8} s={30} w={700}>{title}</T>}
    {title && Array.from({ length: 3 }, (_, i) => <path key={i} d={`M -90 ${64 - n * 8 + i * 22} H 90`} stroke={INK} strokeWidth={2} opacity={0.3} />)}
  </g>
);
