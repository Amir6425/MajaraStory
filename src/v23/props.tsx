import React from "react";
import { FONT_NUM } from "../fonts";

// Props for V23 (Eli Cohen), drawn after the frames of the original Instagram cut.
export const INK = "#1d1512";
export const W = 1080, H = 1920;

export const T: React.FC<{ x: number; y: number; s: number; children: React.ReactNode; fill?: string; o?: number; anchor?: "middle" | "start" | "end"; stroke?: string; sw?: number; rot?: number }> = ({ x, y, s, children, fill = INK, o = 1, anchor = "middle", stroke, sw = 0, rot = 0 }) => (
  <text x={x} y={y} textAnchor={anchor} direction="rtl" fontFamily={FONT_NUM} fontSize={s} fill={fill} opacity={o} stroke={stroke} strokeWidth={sw} paintOrder="stroke" transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>{children}</text>
);
export const fa = (n: number | string) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);
const star = (cx: number, cy: number, r: number) => Array.from({ length: 10 }, (_, i) => {
  const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.42 : r;
  return `${i ? "L" : "M"} ${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`;
}).join(" ") + " Z";

// a pill-shaped label (the top titles and the coloured tags)
export const Pill: React.FC<{ x: number; y: number; k: number; text: string; bg?: string; fg?: string; s?: number; rot?: number; border?: string }> = ({ x, y, k, text, bg = "#2a2a2a", fg = "#fff", s = 44, rot = 0, border = INK }) => {
  if (k <= 0) return null;
  const w = text.length * s * 0.5 + 60;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
      <rect x={-w / 2} y={-s * 0.82} width={w} height={s * 1.5} rx={s * 0.32} fill={bg} stroke={border} strokeWidth={4} />
      <T x={0} y={s * 0.3} s={s} fill={fg}>{text}</T>
    </g>
  );
};
// the faded top title of a scene (white text with a soft shadow)
export const TopTitle: React.FC<{ y?: number; o: number; text: string; s?: number; fill?: string }> = ({ y = 200, o, text, s = 50, fill = "#fff" }) => o > 0 ? (
  <T x={540} y={y} s={s} fill={fill} o={o} stroke="rgba(0,0,0,0.35)" sw={6}>{text}</T>
) : null;

// Syrian flag of the 1960s (red / white / black, three green stars)
export const SyFlag: React.FC<{ x: number; y: number; w: number; t?: number; pole?: number }> = ({ x, y, w, t = 0, pole = 0 }) => {
  const h = w * 0.62;
  const wv = (xx: number) => Math.sin(t * 4 + xx / 40) * (xx / w) * 6;
  const band = (y0: number, y1: number) => `M 0 ${y0 + wv(0)} ${Array.from({ length: 9 }, (_, i) => `L ${(w * (i + 1)) / 9} ${y0 + wv((w * (i + 1)) / 9)}`).join(" ")} L ${w} ${y1 + wv(w)} ${Array.from({ length: 9 }, (_, i) => `L ${w - (w * (i + 1)) / 9} ${y1 + wv(w - (w * (i + 1)) / 9)}`).join(" ")} Z`;
  return (
    <g transform={`translate(${x} ${y})`}>
      {pole > 0 && <path d={`M -6 -10 V ${pole}`} stroke="#5a4a3a" strokeWidth={8} />}
      <path d={band(0, h / 3)} fill="#ce1126" />
      <path d={band(h / 3, (2 * h) / 3)} fill="#fff" />
      <path d={band((2 * h) / 3, h)} fill="#111" />
      {[0.27, 0.5, 0.73].map((f) => <path key={f} d={star(w * f, h / 2 + wv(w * f), h * 0.13)} fill="#007a3d" />)}
      <path d={band(0, h)} fill="none" stroke={INK} strokeWidth={3} />
    </g>
  );
};
export const IlFlag: React.FC<{ x: number; y: number; w: number; t?: number }> = ({ x, y, w, t = 0 }) => {
  const h = w * 0.72, sk = Math.sin(t * 4) * 3;
  return (
    <g transform={`translate(${x} ${y}) skewY(${sk * 0.4})`}>
      <rect width={w} height={h} fill="#fff" stroke={INK} strokeWidth={2} />
      <rect y={h * 0.12} width={w} height={h * 0.13} fill="#1f4fb4" /><rect y={h * 0.75} width={w} height={h * 0.13} fill="#1f4fb4" />
      <g transform={`translate(${w / 2} ${h / 2})`} fill="none" stroke="#1f4fb4" strokeWidth={w * 0.03}>
        <path d={`M 0 ${-h * 0.17} L ${h * 0.15} ${h * 0.09} L ${-h * 0.15} ${h * 0.09} Z`} /><path d={`M 0 ${h * 0.17} L ${h * 0.15} ${-h * 0.09} L ${-h * 0.15} ${-h * 0.09} Z`} />
      </g>
    </g>
  );
};
export const ArFlag: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => {
  const h = w * 0.64;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} fill="#fff" stroke={INK} strokeWidth={3} />
      <rect width={w} height={h / 3} fill="#74acdf" /><rect y={(2 * h) / 3} width={w} height={h / 3} fill="#74acdf" />
      <circle cx={w / 2} cy={h / 2} r={h * 0.11} fill="#f6b40e" />
      <path d={`M -4 -6 V ${h * 2.2}`} stroke="#5a4a3a" strokeWidth={5} />
    </g>
  );
};
export const SovFlag: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width={w} height={w * 0.6} fill="#cc0000" stroke={INK} strokeWidth={2} />
    <path d={star(w * 0.18, w * 0.12, w * 0.06)} fill="#ffd700" />
    <path d={`M ${w * 0.1} ${w * 0.32} l ${w * 0.15} -${w * 0.08} M ${w * 0.12} ${w * 0.22} q ${w * 0.1} ${w * 0.1} ${w * 0.14} 0`} stroke="#ffd700" strokeWidth={w * 0.03} fill="none" />
  </g>
);

// the Ministry of Defence: a columned facade with a pediment, the crest and the flag
export const Ministry: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect x={-20} y={720} width={1120} height={60} fill="#d8ccb0" stroke={INK} strokeWidth={5} />
    <path d="M 20 720 L 540 520 L 1060 720 Z" fill="#e8dcc0" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M 120 704 L 540 548 L 960 704 Z" fill="#d6c8a8" stroke={INK} strokeWidth={3} />
    <circle cx={540} cy={640} r={34} fill="#c4161c" stroke={INK} strokeWidth={4} />
    <path d={star(540, 640, 20)} fill="#ffcc33" />
    <T x={540} y={702} s={34} fill={INK}>وزارة الدفاع</T>
    <rect x={-20} y={780} width={1120} height={620} fill="#e6dcc6" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 9 }, (_, i) => (
      <g key={i}>
        <rect x={20 + i * 122} y={800} width={62} height={560} fill="#f2ead8" stroke={INK} strokeWidth={4} />
        <path d={`M ${36 + i * 122} 810 V 1350 M ${52 + i * 122} 810 V 1350 M ${68 + i * 122} 810 V 1350`} stroke="#c8bca2" strokeWidth={3} />
        <rect x={10 + i * 122} y={784} width={82} height={22} fill="#d8ccb0" stroke={INK} strokeWidth={3} />
      </g>
    ))}
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={98 + i * 122} y={860} width={30} height={110} fill="#f4c860" stroke={INK} strokeWidth={3} opacity={0.9} />)}
    <rect x={-20} y={1360} width={1120} height={50} fill="#c8b898" stroke={INK} strokeWidth={4} />
    {/* side towers with flags */}
    {[60, 1020].map((x) => <g key={x}><rect x={x - 20} y={440} width={40} height={280} fill="#cfc2a4" stroke={INK} strokeWidth={4} /><path d={`M ${x - 26} 440 L ${x} 400 L ${x + 26} 440 Z`} fill="#cfc2a4" stroke={INK} strokeWidth={4} /></g>)}
    <path d="M 540 524 V 380" stroke="#4a3a2a" strokeWidth={8} />
    <SyFlag x={544} y={384} w={130} t={t} />
  </g>
);

// Qaitbay citadel of Alexandria (small, on the left), palms
export const Citadel: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-170} y={-90} width={340} height={90} fill="#efe4c4" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-170 + i * 40} y={-108} width={22} height={20} fill="#efe4c4" stroke={INK} strokeWidth={4} />)}
    <rect x={-70} y={-210} width={140} height={120} fill="#f4ead0" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 4 }, (_, i) => <rect key={i} x={-70 + i * 40} y={-226} width={22} height={18} fill="#f4ead0" stroke={INK} strokeWidth={4} />)}
    <rect x={-14} y={-170} width={28} height={40} rx={14} fill="#6a5a4a" />
    <path d="M 0 -226 V -300" stroke={INK} strokeWidth={4} /><path d="M 0 -300 L 36 -288 L 0 -276 Z" fill="#c4161c" stroke={INK} strokeWidth={2} />
    {[-150, 130].map((xx) => <rect key={xx} x={xx} y={-150} width={22} height={60} fill="#f4ead0" stroke={INK} strokeWidth={4} />)}
  </g>
);
export const Palm: React.FC<{ x: number; y: number; s?: number; t?: number; c?: string }> = ({ x, y, s = 1, t = 0, c = "#3e8a4a" }) => {
  const sw = Math.sin(t * 1.6 + x) * 4;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M 0 0 Q 14 -150 -6 -300" stroke="#8a6a44" strokeWidth={18} fill="none" strokeLinecap="round" />
      <g transform={`translate(-6 -300) rotate(${sw})`} fill={c} stroke={INK} strokeWidth={3}>
        {[-160, -120, -60, -20, 30, 80].map((a, i) => <path key={i} d="M 0 0 Q 60 -40 130 10 Q 60 -18 0 0 Z" transform={`rotate(${a})`} />)}
      </g>
    </g>
  );
};
// a little sailing boat
export const Sail: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -50 0 L 50 0 L 36 18 L -36 18 Z" fill="#8a5a3a" stroke={INK} strokeWidth={3} />
    <path d="M 0 0 V -90 L 40 -6 Z" fill="#f4f1ea" stroke={INK} strokeWidth={3} /><path d="M -4 -80 L -36 -6 L -4 -6 Z" fill="#f4f1ea" stroke={INK} strokeWidth={3} />
  </g>
);
// an inset map card: Egypt with Alexandria
export const EgyptCard: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-130} y={-140} width={260} height={280} rx={14} fill="#bcd8e6" stroke={INK} strokeWidth={5} />
    <path d="M -128 -70 Q -60 -96 0 -84 Q 60 -96 128 -80 V 138 H -128 Z" fill="#e8b860" stroke={INK} strokeWidth={3} />
    <path d="M 60 -84 Q 66 0 96 60 Q 110 100 128 110" stroke="#4a8ac8" strokeWidth={5} fill="none" />
    <circle cx={-40} cy={-80} r={9} fill="#c4161c" stroke="#fff" strokeWidth={3} />
    <T x={-40} y={-104} s={28}>اسکندریه</T>
    <T x={20} y={90} s={30} fill="#6a4a20">مصر</T>
  </g>
) : null;

// a hanging lamp with its light cone (swing in degrees)
export const HangLamp: React.FC<{ x: number; y: number; swing: number; len?: number; light?: number }> = ({ x, y, swing, len = 330, light = 1 }) => (
  <g transform={`rotate(${swing} ${x} ${y})`}>
    <path d={`M ${x} ${y} V ${y + len}`} stroke="#1a1a1a" strokeWidth={4} />
    <path d={`M ${x - 340} ${y + len + 1500} L ${x - 30} ${y + len + 20} L ${x + 30} ${y + len + 20} L ${x + 340} ${y + len + 1500} Z`} fill="#fff6c8" opacity={0.08 * light} />
    <path d={`M ${x - 50} ${y + len + 30} Q ${x} ${y + len - 20} ${x + 50} ${y + len + 30} Z`} fill="#2e5a3a" stroke={INK} strokeWidth={4} />
    <circle cx={x} cy={y + len + 34} r={11} fill="#fff6c8" stroke={INK} strokeWidth={2} />
  </g>
);
// the old file folder with a photo slot
export const FileFolder: React.FC<{ x: number; y: number; rot?: number; photo: React.ReactNode; s?: number }> = ({ x, y, rot = -4, photo, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -230 -130 L -120 -130 L -100 -156 L -20 -156 L 0 -130 L 230 -130 L 230 150 L -230 150 Z" fill="#c9a56a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-220} y={-120} width={440} height={262} fill="#dcbc84" stroke={INK} strokeWidth={3} />
    <T x={60} y={-60} s={40}>پرونده: الی کوهن</T>
    <T x={60} y={-16} s={26} fill="#5a4a3a">{`متولد اسکندریه — ${fa(1924)}`}</T>
    <rect x={-200} y={-10} width={120} height={140} fill="#f4efe2" stroke={INK} strokeWidth={4} />
    <svg x={-196} y={-6} width={112} height={132} viewBox="110 70 180 300">{photo}</svg>
    <T x={60} y={70} s={52} fill="#c4161c">سرّی</T>
  </g>
);
// the Syrian ID card of «Kamel Amin Thaabet»
export const IdCard: React.FC<{ x: number; y: number; k: number; photo: React.ReactNode; stamp: number }> = ({ x, y, k, photo, stamp }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) rotate(-5) scale(${k})`}>
    <rect x={-250} y={-150} width={500} height={300} rx={18} fill="#f4efe0" stroke={INK} strokeWidth={6} />
    <rect x={-250} y={-150} width={500} height={60} rx={18} fill="#3a7a4a" stroke={INK} strokeWidth={6} />
    <rect x={-244} y={-110} width={488} height={20} fill="#3a7a4a" />
    <T x={0} y={-108} s={30} fill="#fff">الجمهورية العربية السورية</T>
    <rect x={110} y={-70} width={120} height={150} fill="#e8e2d0" stroke={INK} strokeWidth={4} />
    <svg x={114} y={-66} width={112} height={142} viewBox="110 70 180 300">{photo}</svg>
    <T x={90} y={-46} s={24} anchor="end" fill="#5a5040">:الاسم</T>
    <T x={90} y={0} s={44} anchor="end">کامل أمین ثابت</T>
    <T x={90} y={46} s={28} anchor="end" fill="#3a3a3a">المهنة: تاجر</T>
    <T x={90} y={86} s={28} anchor="end" fill="#3a3a3a">الجنسية: سوري</T>
    {stamp > 0 && (
      <g transform={`translate(-150 60) rotate(-16) scale(${1 + (1 - stamp) * 1.2})`} opacity={stamp}>
        <rect x={-100} y={-40} width={200} height={80} rx={12} fill="none" stroke="#7a3a9a" strokeWidth={7} />
        <T x={0} y={14} s={44} fill="#7a3a9a">تأیید شد</T>
      </g>
    )}
  </g>
) : null;
export const TypewriterBig: React.FC<{ x: number; y: number; t: number; text: string; k?: number }> = ({ x, y, t, text, k = 1 }) => {
  const bump = Math.abs(Math.sin(t * 22)) * 3;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-140} y={-110 - bump} width={280} height={110} fill="#f4f1ea" stroke={INK} strokeWidth={4} />
      {k > 0 && <T x={0} y={-50 - bump} s={44}>{text}</T>}
      <rect x={-250} y={-20} width={500} height={44} rx={22} fill="#2a2a2a" stroke={INK} strokeWidth={5} />
      <path d="M -210 24 L 210 24 L 240 150 L -240 150 Z" fill="#3a3a3a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {Array.from({ length: 3 }, (_, r) => Array.from({ length: 11 - r }, (_, i) => (
        <circle key={`${r}-${i}`} cx={-170 + r * 18 + i * 34} cy={56 + r * 32 + (Math.floor(t * 12) % 11 === i && r === 1 ? 3 : 0)} r={12} fill="#f4f1ea" stroke={INK} strokeWidth={2} />
      )))}
    </g>
  );
};
// a bank note
export const Bill: React.FC<{ x: number; y: number; rot: number; s?: number }> = ({ x, y, rot, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-26} y={-14} width={52} height={28} rx={3} fill="#8ac88a" stroke="#2a5a2a" strokeWidth={2.5} />
    <circle r={7} fill="none" stroke="#2a5a2a" strokeWidth={2} />
  </g>
);
// a brown suitcase; money = bundles showing at the top
export const Suitcase: React.FC<{ x: number; y: number; s?: number; open?: number; money?: boolean }> = ({ x, y, s = 1, open = 0, money }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -36 -110 V -128 H 36 V -110" stroke={INK} strokeWidth={8} fill="none" />
    <rect x={-150} y={-110} width={300} height={110} rx={12} fill="#7a4a2a" stroke={INK} strokeWidth={5} />
    <path d="M -150 -66 H 150" stroke={INK} strokeWidth={3} opacity={0.5} />
    {[-110, 110].map((xx) => <rect key={xx} x={xx - 10} y={-116} width={20} height={16} fill="#d4af37" stroke={INK} strokeWidth={2} />)}
    {money && Array.from({ length: 10 }, (_, i) => <rect key={i} x={-140 + i * 28} y={-104 - open * 30} width={24} height={40} fill="#8ac88a" stroke="#2a5a2a" strokeWidth={2} />)}
  </g>
);
// gold sunburst rays
export const Burst: React.FC<{ t: number; c1?: string; c2?: string }> = ({ t, c1 = "#f2c24a", c2 = "#e0a030" }) => (
  <g>
    <rect width={W} height={H} fill={c2} />
    <g transform={`translate(540 980) rotate(${t * 6})`}>
      {Array.from({ length: 18 }, (_, i) => <path key={i} d="M 0 0 L -120 -1400 L 120 -1400 Z" fill={c1} transform={`rotate(${i * 20})`} />)}
    </g>
    <circle cx={540} cy={980} r={420} fill="#fff4c0" opacity={0.35} />
  </g>
);

// the world map (Atlantic view): land shapes in a 1080x1920 frame
export const WorldMap: React.FC = () => (
  <g>
    <rect width={W} height={H} fill="#8cc0e0" />
    {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${i * 80} 0 V ${H}`} stroke="#a8d0ea" strokeWidth={2} />)}
    {Array.from({ length: 25 }, (_, i) => <path key={`h${i}`} d={`M 0 ${i * 80} H ${W}`} stroke="#a8d0ea" strokeWidth={2} />)}
    <g fill="#ecd8a4" stroke="#8a6a3a" strokeWidth={4} strokeLinejoin="round">
      {/* Europe */}
      <path d="M 520 520 L 600 470 L 660 500 L 700 440 L 780 420 L 860 450 L 940 430 L 1000 470 L 1080 460 L 1080 640 L 1000 660 L 960 700 L 900 690 L 860 720 L 800 700 L 760 730 L 700 700 L 640 720 L 600 690 L 560 640 Z" />
      {/* Africa */}
      <path d="M 560 760 L 640 730 L 740 740 L 820 760 L 900 790 L 950 840 L 1000 900 L 1030 980 L 1010 1060 L 960 1120 L 940 1220 L 900 1320 L 860 1400 L 800 1440 L 760 1400 L 740 1320 L 720 1220 L 700 1120 L 640 1080 L 560 1040 L 520 980 L 500 900 L 520 820 Z" />
      {/* Arabia */}
      <path d="M 1000 860 L 1080 840 L 1080 1000 L 1040 980 Z" />
      {/* South America */}
      <path d="M -40 1120 L 40 1100 L 120 1130 L 200 1180 L 230 1260 L 200 1340 L 160 1420 L 120 1520 L 80 1640 L 40 1760 L -40 1800 Z" />
    </g>
    <g opacity={0.85}>
      <T x={340} y={980} s={40} fill="#4a7aa0">اقیانوس اطلس</T>
      <T x={760} y={1000} s={64} fill="#8a6a3a">آفریقا</T>
      <T x={800} y={560} s={44} fill="#8a6a3a">اروپا</T>
      <T x={90} y={1260} s={36} fill="#8a6a3a">آمریکای جنوبی</T>
    </g>
  </g>
);
// the Levant map for 1967: coast, Israel, Syria, the Golan, Damascus
export const LevantMap: React.FC<{ golan: number; t: number }> = ({ golan }) => (
  <g>
    <rect width={W} height={H} fill="#8cc0e0" />
    <path d="M 300 -20 L 380 260 L 330 560 L 300 860 L 250 1160 L 200 1500 L 120 1940 L 1100 1940 L 1100 -20 Z" fill="#ead8a8" stroke="#8a6a3a" strokeWidth={5} strokeLinejoin="round" />
    <path d="M 300 860 L 520 900 L 560 1040 L 520 1220 L 470 1500 L 420 1940 L 120 1940 L 200 1500 L 250 1160 Z" fill="#d8e4b0" stroke="#8a6a3a" strokeWidth={4} strokeLinejoin="round" />
    <path d="M 520 900 L 640 760 L 760 700 L 1100 640 M 560 1040 L 760 1120 L 1100 1160" stroke="#8a6a3a" strokeWidth={4} fill="none" />
    {/* Jordan river and the lake */}
    <path d="M 560 960 Q 552 1100 540 1240 Q 530 1500 520 1940" stroke="#4a8ac8" strokeWidth={14} fill="none" />
    <ellipse cx={556} cy={1000} rx={22} ry={44} fill="#4a8ac8" />
    {/* the Golan */}
    <path d="M 570 880 L 640 820 L 680 900 L 660 1000 L 600 1040 L 570 990 Z" fill={golan > 0.5 ? "#9ec0ea" : "#f0a860"} stroke="#c4161c" strokeWidth={8} strokeDasharray="22 12" />
    <circle cx={760} cy={760} r={16} fill="none" stroke={INK} strokeWidth={6} /><circle cx={760} cy={760} r={5} fill={INK} />
    <T x={820} y={720} s={80} stroke="#fff" sw={10}>دمشق</T>
    <T x={630} y={960} s={46} fill="#1f4fb4" stroke="#fff" sw={8}>جولان</T>
  </g>
);
export const Jet: React.FC<{ x: number; y: number; s?: number; rot?: number; flip?: boolean; c?: string }> = ({ x, y, s = 1, rot = 0, flip, c = "#d8b878" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`}>
    <path d="M 120 0 L 40 -14 L -90 -12 L -120 -40 L -134 -40 L -120 -8 L -120 8 L -90 12 L 40 14 Z" fill={c} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M 10 -10 L -50 -70 L -70 -70 L -40 -10 Z M 10 10 L -50 50 L -70 50 L -40 10 Z" fill={c} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M 70 -8 Q 90 -6 98 0" stroke="#4a6a8a" strokeWidth={6} />
    <circle cx={-20} cy={0} r={8} fill="#1f4fb4" stroke="#fff" strokeWidth={2} />
    <path d="M -134 0 L -170 0" stroke="#ffb040" strokeWidth={8} opacity={0.8} />
  </g>
);
// a bunker (a mound with a gun slit) seen from the side
export const Bunker: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -90 0 Q -80 -60 0 -64 Q 80 -60 90 0 Z" fill="#9a8a68" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 7 }, (_, i) => <ellipse key={i} cx={-84 + i * 28} cy={-6} rx={16} ry={9} fill="#b8a478" stroke={INK} strokeWidth={2.5} />)}
    <rect x={-36} y={-42} width={72} height={12} rx={6} fill="#1a1a1a" />
  </g>
);
// a eucalyptus tree; grow 0..1
export const Euca: React.FC<{ x: number; y: number; s?: number; grow?: number; t?: number }> = ({ x, y, s = 1, grow = 1, t = 0 }) => grow > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${s * grow})`}>
    <path d="M 0 0 L -4 -80" stroke="#8a7a5a" strokeWidth={10} />
    <g transform={`rotate(${Math.sin(t * 2 + x) * 2} 0 -80)`} fill="#7ab878" stroke={INK} strokeWidth={3}>
      <circle cx={-26} cy={-100} r={30} /><circle cx={24} cy={-104} r={32} /><circle cx={0} cy={-130} r={34} />
    </g>
  </g>
) : null;
// a top-down eucalyptus tree (aerial)
export const EucaTop: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 44 }) => (
  <g transform={`translate(${x} ${y})`}>
    {Array.from({ length: 7 }, (_, i) => { const a = (i * Math.PI * 2) / 7; return <circle key={i} cx={Math.cos(a) * r * 0.45} cy={Math.sin(a) * r * 0.45} r={r * 0.55} fill="#7ab878" stroke={INK} strokeWidth={3} />; })}
    <circle r={r * 0.4} fill="#5a9858" stroke={INK} strokeWidth={2} />
    {Array.from({ length: 3 }, (_, i) => <circle key={i} r={r * (0.25 + i * 0.22)} fill="none" stroke="#4a8848" strokeWidth={2} />)}
  </g>
);
// a bunker seen from above (a round pit with a gun)
export const BunkerTop: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={40} fill="#7a7060" stroke={INK} strokeWidth={4} />
    <circle r={26} fill="#4a4436" />
    <rect x={-46} y={-5} width={40} height={10} fill="#1a1a1a" />
  </g>
);
export const Reticle: React.FC<{ x: number; y: number; k: number; r?: number }> = ({ x, y, k, r = 56 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k})`} stroke="#e2231a" strokeWidth={6} fill="none">
    <circle r={r} /><path d={`M ${-r - 22} 0 H ${-r + 18} M ${r - 18} 0 H ${r + 22} M 0 ${-r - 22} V ${-r + 18} M 0 ${r - 18} V ${r + 22}`} />
  </g>
) : null;
// the radio transmitter on the desk
export const Radio: React.FC<{ x: number; y: number; t: number; s?: number; on?: number }> = ({ x, y, t, s = 1, on = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-150} width={300} height={150} rx={10} fill="#4a4a44" stroke={INK} strokeWidth={5} />
    <rect x={-130} y={-128} width={120} height={70} rx={6} fill="#1a2a1e" stroke={INK} strokeWidth={3} />
    <path d={Array.from({ length: 24 }, (_, i) => `${i ? "L" : "M"} ${-124 + i * 4.6} ${-93 + Math.sin(i * 0.7 + t * 9) * 16 * on}`).join(" ")} stroke="#5ae07a" strokeWidth={3} fill="none" />
    {[[40, -100], [100, -100], [40, -40], [100, -40]].map(([cx, cy], i) => (
      <g key={i}><circle cx={cx} cy={cy} r={20} fill="#2a2a26" stroke={INK} strokeWidth={3} /><path d={`M ${cx} ${cy} l ${Math.cos(t * (i + 1)) * 12} ${Math.sin(t * (i + 1)) * 12}`} stroke="#ddd" strokeWidth={3} /></g>
    ))}
    <circle cx={-110} cy={-30} r={8} fill={Math.floor(t * 4) % 2 && on ? "#ff4a3a" : "#5a1a14"} />
    <path d="M -80 -30 H -20" stroke="#8a8a80" strokeWidth={4} />
  </g>
);
// the Morse key
export const MorseKey: React.FC<{ x: number; y: number; press: number }> = ({ x, y, press }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-50} y={-12} width={100} height={14} rx={3} fill="#6a4a2a" stroke={INK} strokeWidth={3} />
    <path d={`M -36 -14 L 34 ${-22 + press * 6}`} stroke="#c8a040" strokeWidth={6} strokeLinecap="round" />
    <circle cx={36} cy={-22 + press * 6} r={8} fill="#1a1a1a" />
  </g>
);
// a wall clock
export const WallClock: React.FC<{ x: number; y: number; t: number; r?: number }> = ({ x, y, t, r = 50 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#f4f1ea" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M 0 ${-r + 6} V ${-r + 14}`} stroke={INK} strokeWidth={3} transform={`rotate(${i * 30})`} />)}
    <path d={`M 0 0 L 0 ${-r * 0.55}`} stroke={INK} strokeWidth={5} transform={`rotate(${t * 30})`} strokeLinecap="round" />
    <path d={`M 0 0 L 0 ${-r * 0.8}`} stroke={INK} strokeWidth={3} transform={`rotate(${t * 360})`} strokeLinecap="round" />
  </g>
);
// a Soviet direction-finding truck with a loop antenna
export const DFTruck: React.FC<{ x: number; y: number; s?: number; t?: number; flip?: boolean }> = ({ x, y, s = 1, t = 0, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <rect x={-170} y={-150} width={220} height={120} rx={6} fill="#5a6a3a" stroke={INK} strokeWidth={5} />
    <rect x={-120} y={-120} width={60} height={40} fill="#e8d888" stroke={INK} strokeWidth={3} />
    <path d="M 50 -30 V -110 L 100 -110 L 140 -70 L 140 -30 Z" fill="#6a7a44" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 60 -100 L 96 -100 L 126 -70 L 60 -70 Z" fill="#9ec8e0" stroke={INK} strokeWidth={3} />
    <rect x={-176} y={-34} width={326} height={14} fill="#2a2a22" />
    {[-120, 90].map((cx) => <g key={cx} transform={`translate(${cx} -16) rotate(${t * 400})`}><circle r={30} fill="#1a1a1a" stroke={INK} strokeWidth={3} /><circle r={11} fill="#6a6a6a" /><path d="M -11 0 H 11" stroke="#333" strokeWidth={3} /></g>)}
    <path d="M -60 -150 V -200" stroke="#3a3a3a" strokeWidth={6} />
    <g transform={`translate(-60 -228) scale(${Math.cos(t * 2.6)} 1)`}><circle r={30} fill="none" stroke="#e8e8e0" strokeWidth={6} /></g>
    <path d={`M ${-60} -150 L ${-60} -150`} />
    <circle cx={30} cy={-130} r={10} fill="#c4161c" />
  </g>
);
// a 1960s tank (side, nose to +x)
export const Tank60: React.FC<{ x: number; y: number; s?: number; t?: number; light?: boolean }> = ({ x, y, s = 1, t = 0, light }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {light && <path d="M 200 -70 L 700 -180 L 700 60 Z" fill="#fff6c8" opacity={0.18} />}
    <path d="M -200 -20 Q -210 -80 -170 -90 L 190 -90 Q 230 -80 210 -20 Z" fill="#5a5a38" stroke={INK} strokeWidth={5} />
    <path d="M -110 -90 Q -100 -150 0 -156 Q 100 -150 110 -90 Z" fill="#6a6a42" stroke={INK} strokeWidth={5} />
    <rect x={100} y={-132} width={180} height={18} rx={4} fill="#4a4a30" stroke={INK} strokeWidth={4} />
    <circle cx={196} cy={-72} r={10} fill="#fff0a0" stroke={INK} strokeWidth={2} />
    <rect x={-200} y={-30} width={410} height={50} rx={25} fill="#2a2a22" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 7 }, (_, i) => <g key={i} transform={`translate(${-165 + i * 55} -5) rotate(${t * 300})`}><circle r={19} fill="#4a4a3a" stroke={INK} strokeWidth={3} /><path d="M -12 0 H 12" stroke="#222" strokeWidth={3} /></g>)}
  </g>
);
// the gallows square backdrop pieces
export const Building: React.FC<{ x: number; y: number; w: number; h: number; c: string; lit?: number; seed?: number }> = ({ x, y, w, h, c, lit = 0.8, seed = 0 }) => (
  <g>
    <rect x={x} y={y - h} width={w} height={h} fill={c} />
    {Array.from({ length: Math.floor(w / 50) * Math.floor(h / 70) }, (_, i) => {
      const cols = Math.floor(w / 50), cx = x + 14 + (i % cols) * 50, cy = y - h + 20 + Math.floor(i / cols) * 70;
      return ((i * 7 + seed) % 3 !== 0) ? <rect key={i} x={cx} y={cy} width={22} height={30} fill="#f6d27a" opacity={lit} /> : null;
    })}
  </g>
);
// the watch in its display case
export const Watch: React.FC<{ x: number; y: number; s: number; t: number }> = ({ x, y, s, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-50} y={-330} width={100} height={220} fill="#8a5a32" stroke={INK} strokeWidth={5} />
    <rect x={-50} y={110} width={100} height={220} fill="#8a5a32" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M -50 ${-310 + i * 40} H 50 M -50 ${130 + i * 40} H 50`} stroke="#6a4222" strokeWidth={2} />)}
    <rect x={-22} y={200} width={44} height={44} fill="none" stroke="#d4af37" strokeWidth={5} />
    <circle r={150} fill="#d4af37" stroke={INK} strokeWidth={6} />
    <circle r={128} fill="#fbf8ee" stroke={INK} strokeWidth={4} />
    <rect x={150} y={-14} width={20} height={28} rx={4} fill="#d4af37" stroke={INK} strokeWidth={3} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d="M 0 -116 V -100" stroke={INK} strokeWidth={i % 3 ? 3 : 6} transform={`rotate(${i * 30})`} />)}
    <path d="M 0 0 L 0 -64" stroke={INK} strokeWidth={9} strokeLinecap="round" transform="rotate(-60)" />
    <path d="M 0 0 L 0 -96" stroke={INK} strokeWidth={6} strokeLinecap="round" transform={`rotate(${110 + t * 2})`} />
    <path d="M 0 16 L 0 -108" stroke="#d4161c" strokeWidth={3} transform={`rotate(${t * 36})`} />
    <circle r={8} fill="#d4161c" />
  </g>
);
