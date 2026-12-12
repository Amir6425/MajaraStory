import React from "react";
import { FONT_NUM } from "../fonts";

const INK = "#1d1512";

// the Malwiya: the spiral minaret of the Great Mosque of Samarra (9th c.) — a brick cone wound by a ramp, a small
// pavilion on top. (x,y) = base centre, height ≈ 620*s
export const Malwiya: React.FC<{ x: number; y: number; s?: number; c?: string; c2?: string }> = ({ x, y, s = 1, c = "#c9a06a", c2 = "#a77b4e" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -230 0 L -60 -560 L 60 -560 L 230 0 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {/* the ramp: five turns wound round the cone */}
    {Array.from({ length: 5 }, (_, i) => {
      const y0 = -i * 112, y1 = y0 - 112;
      const hw0 = 230 - (i * 112 * 170) / 560, hw1 = 230 - ((i + 1) * 112 * 170) / 560;
      return <path key={i} d={`M ${-hw0} ${y0 - 20} L ${hw1} ${y1 + 10}`} stroke={c2} strokeWidth={14} strokeLinecap="round" />;
    })}
    {Array.from({ length: 5 }, (_, i) => {
      const yy = -i * 112 - 60, hw = 230 - ((i * 112 + 60) * 170) / 560;
      return <path key={`a${i}`} d={`M ${-hw * 0.4} ${yy} v -22 q ${hw * 0.05} -14 ${hw * 0.1} 0 v 22`} fill="#6b4f30" />;
    })}
    <rect x={-46} y={-640} width={92} height={80} fill={c} stroke={INK} strokeWidth={6} />
    <path d="M -30 -600 v -26 q 30 -24 60 0 v 26" fill="#6b4f30" />
    <path d="M -50 -640 H 50" stroke={INK} strokeWidth={6} />
  </g>
);

// an eye-test chart (Latin E chart) on a stand; `blur` smudges the lower rows
export const EyeChart: React.FC<{ x: number; y: number; s?: number; blur?: number }> = ({ x, y, s = 1, blur = 0 }) => {
  const rows = ["E", "F P", "T O Z", "L P E D", "P E C F D", "E D F C Z P"];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs><filter id="ecBlur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={blur * 7} /></filter></defs>
      <rect x={-170} y={-10} width={340} height={480} rx={10} fill="#fbfaf5" stroke={INK} strokeWidth={6} />
      <g filter={blur > 0 ? "url(#ecBlur)" : undefined}>
        {rows.map((r, i) => (
          <text key={i} x={0} y={110 + i * 64 - (i ? 0 : 10)} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={900} fontSize={i === 0 ? 120 : 64 - i * 8} letterSpacing={i * 2} fill="#141414">{r}</text>
        ))}
      </g>
      <path d="M -150 432 H 150" stroke="#c4161c" strokeWidth={4} />
    </g>
  );
};

// a framed diploma with a seal and ribbon
export const Diploma: React.FC<{ x: number; y: number; s?: number; rot?: number; title: string; sub?: string }> = ({ x, y, s = 1, rot = 0, title, sub }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-250} y={-180} width={500} height={360} rx={6} fill="#000" opacity={0.25} transform="translate(10 12)" />
    <rect x={-250} y={-180} width={500} height={360} rx={6} fill="#6b4320" stroke={INK} strokeWidth={6} />
    <rect x={-222} y={-152} width={444} height={304} fill="#f7efd8" stroke="#b8945a" strokeWidth={5} />
    <rect x={-206} y={-136} width={412} height={272} fill="none" stroke="#c9a868" strokeWidth={2} strokeDasharray="6 5" />
    <text x={0} y={-62} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={46} fill="#3a2a16">{title}</text>
    {sub && <text x={0} y={-12} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={30} fill="#6b5434">{sub}</text>}
    {[24, 52, 80].map((yy) => <path key={yy} d={`M -160 ${yy} H 160`} stroke="#cbb88e" strokeWidth={4} />)}
    <g transform="translate(150 100)">
      <path d="M -16 10 L -26 70 L -6 58 L 0 76 L 6 58 L 26 70 L 16 10 Z" fill="#b8202a" stroke={INK} strokeWidth={3} />
      <circle r={36} fill="#d8b04a" stroke={INK} strokeWidth={4} />
      <circle r={24} fill="none" stroke="#9a7420" strokeWidth={3} />
    </g>
  </g>
);

// a wooden folding Quran stand (rahl) with an open book; (x,y) = floor point
export const Rahl: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -70 0 L 40 -110 M 70 0 L -40 -110" stroke="#7a4e26" strokeWidth={14} strokeLinecap="round" />
    <path d="M -70 0 L 40 -110 M 70 0 L -40 -110" stroke={INK} strokeWidth={3} strokeLinecap="round" opacity={0.5} />
    <path d="M -86 -112 Q -40 -136 0 -118 Q 40 -136 86 -112 L 80 -92 Q 40 -112 0 -96 Q -40 -112 -80 -92 Z" fill="#f4ecd6" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M 0 -118 V -96" stroke={INK} strokeWidth={3} />
    {[-60, -40, 20, 40].map((xx) => <path key={xx} d={`M ${xx} ${-112 + Math.abs(xx) * 0.08} h 26`} stroke="#8a7a5a" strokeWidth={2.5} />)}
    <path d="M -86 -112 Q -40 -136 0 -118 Q 40 -136 86 -112" fill="none" stroke="#1f6a3e" strokeWidth={5} />
  </g>
);

// a football (classic black-and-white), rotating with `rot`
export const Ball: React.FC<{ x: number; y: number; r?: number; rot?: number }> = ({ x, y, r = 30, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${r / 30})`}>
    <circle r={30} fill="#fbfaf5" stroke={INK} strokeWidth={4} />
    <path d="M 0 -11 L 10.5 -3.4 L 6.5 8.9 L -6.5 8.9 L -10.5 -3.4 Z" fill="#1d1d1d" />
    {[0, 72, 144, 216, 288].map((a) => (
      <g key={a} transform={`rotate(${a})`}>
        <path d="M 0 -11 L 0 -20" stroke={INK} strokeWidth={2.5} />
        <path d="M -7 -28 L 0 -20 L 7 -28 Q 0 -31 -7 -28 Z" fill="#1d1d1d" />
      </g>
    ))}
  </g>
);

// a goal (front view, with net); (x,y) = centre of the goal line
export const Goal: React.FC<{ x: number; y: number; s?: number; shake?: number }> = ({ x, y, s = 1, shake = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g stroke="#d8d6cf" strokeWidth={2.5} opacity={0.9} transform={`translate(0 ${shake * 8})`}>
      {Array.from({ length: 15 }, (_, i) => <path key={i} d={`M ${-280 + i * 40} -230 L ${-250 + i * 36} -40`} />)}
      {Array.from({ length: 6 }, (_, i) => <path key={`h${i}`} d={`M ${-280 + i * 6} ${-230 + i * 38} H ${280 - i * 6}`} />)}
    </g>
    <path d="M -290 0 V -240 H 290 V 0" fill="none" stroke="#fbfaf5" strokeWidth={16} strokeLinejoin="round" />
    <path d="M -290 0 V -240 H 290 V 0" fill="none" stroke={INK} strokeWidth={3} />
  </g>
);

// a star striker seen from behind: sky-blue/white striped shirt, number 10 on the back, dark curly hair (the famous
// left-footer the mosque team compared him with — shown from behind, no likeness). 400x800 box, feet at 766.
export const Striker: React.FC<{ height?: number; name?: string; t?: number }> = ({ height = 800, name = "MARADONA", t = 0 }) => {
  const arm = Math.sin(t * 2) * 6;
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <clipPath id="stShirt"><path d="M 200 396 C 290 396 312 480 306 566 C 302 630 266 664 200 664 C 134 664 98 630 94 566 C 88 480 110 396 200 396 Z" /></clipPath>
      <path d="M 170 650 L 164 760 M 230 650 L 236 760" stroke="#d6a684" strokeWidth={24} strokeLinecap="round" />
      <path d="M 168 690 L 164 756 M 232 690 L 236 756" stroke="#1d1d24" strokeWidth={28} strokeLinecap="round" />
      <g fill={INK}><ellipse cx={156} cy={766} rx={24} ry={10} /><ellipse cx={244} cy={766} rx={24} ry={10} /></g>
      <g transform={`rotate(${arm} 296 470)`}><path d="M 296 470 Q 324 540 312 612" stroke="#7ec3ea" strokeWidth={26} fill="none" strokeLinecap="round" /><path d="M 314 534 Q 318 572 312 612" stroke="#d6a684" strokeWidth={22} fill="none" strokeLinecap="round" /></g>
      <g transform={`rotate(${-arm} 104 470)`}><path d="M 104 470 Q 76 540 88 612" stroke="#7ec3ea" strokeWidth={26} fill="none" strokeLinecap="round" /><path d="M 86 534 Q 82 572 88 612" stroke="#d6a684" strokeWidth={22} fill="none" strokeLinecap="round" /></g>
      <path d="M 200 396 C 290 396 312 480 306 566 C 302 630 266 664 200 664 C 134 664 98 630 94 566 C 88 480 110 396 200 396 Z" fill="#fbfaf5" />
      <g clipPath="url(#stShirt)">{[-2, -1, 0, 1, 2].map((k) => <rect key={k} x={182 + k * 64} y={390} width={34} height={300} fill="#7ec3ea" />)}<rect x={80} y={606} width={240} height={80} fill="#1d1d24" /></g>
      <path d="M 200 396 C 290 396 312 480 306 566 C 302 630 266 664 200 664 C 134 664 98 630 94 566 C 88 480 110 396 200 396 Z" fill="none" stroke={INK} strokeWidth={6} />
      <text x={200} y={458} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={900} fontSize={25} letterSpacing={1} fill="#1d1d24">{name}</text>
      <text x={200} y={566} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={900} fontSize={110} fill="#1d1d24" stroke="#fbfaf5" strokeWidth={6} paintOrder="stroke">10</text>
      {/* back of the head: hair to the collar, a beard edge at the jaw */}
      <path d="M 172 360 L 172 404 L 228 404 L 228 360 Z" fill="#c4936f" stroke={INK} strokeWidth={4} />
      <ellipse cx={108} cy={268} rx={14} ry={24} fill="#d6a684" stroke={INK} strokeWidth={5} />
      <ellipse cx={292} cy={268} rx={14} ry={24} fill="#d6a684" stroke={INK} strokeWidth={5} />
      <path d="M 200 122 C 266 122 294 172 292 246 C 290 320 270 372 200 380 C 130 372 110 320 108 246 C 106 172 134 122 200 122 Z" fill="#1d1410" stroke={INK} strokeWidth={6} />
      {[[150, 170], [200, 150], [250, 170], [135, 225], [185, 210], [235, 210], [270, 235], [150, 285], [200, 270], [250, 290], [170, 335], [230, 340]].map(([cx, cy], i) => <path key={i} d={`M ${cx - 16} ${cy} a 16 14 0 1 1 32 0`} stroke="#3a2a20" strokeWidth={5} fill="none" strokeLinecap="round" />)}
    </svg>
  );
};

// a mosque with a single dome and a slim minaret (Baghdad neighbourhood mosque), (x,y) = ground centre
export const SmallMosque: React.FC<{ x: number; y: number; s?: number; night?: boolean }> = ({ x, y, s = 1, night }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-220} y={-230} width={440} height={230} fill={night ? "#8a7a68" : "#e6d6b8"} stroke={INK} strokeWidth={6} />
    {[-150, -50, 50, 150].map((dx) => <path key={dx} d={`M ${dx - 30} 0 V -110 Q ${dx} -160 ${dx + 30} -110 V 0`} fill={night ? "#ffd27a" : "#5a4a38"} stroke={INK} strokeWidth={4} opacity={night ? 0.85 : 1} />)}
    <path d="M -130 -230 Q 0 -440 130 -230 Z" fill="#2f7a6a" stroke={INK} strokeWidth={6} />
    <path d="M 0 -390 V -450" stroke="#d4af37" strokeWidth={6} />
    <path d="M 0 -470 a 14 14 0 1 0 0.1 0" stroke="#d4af37" strokeWidth={5} fill="none" />
    <g transform="translate(290 0)">
      <rect x={-26} y={-560} width={52} height={560} fill={night ? "#8a7a68" : "#e6d6b8"} stroke={INK} strokeWidth={6} />
      <rect x={-42} y={-440} width={84} height={22} fill="#c9b48e" stroke={INK} strokeWidth={4} />
      <path d="M -28 -560 Q 0 -660 28 -560 Z" fill="#2f7a6a" stroke={INK} strokeWidth={5} />
      <circle cx={0} cy={-500} r={9} fill={night ? "#ffd27a" : "#5a4a38"} />
    </g>
  </g>
);

// a sign board on two posts
export const Sign: React.FC<{ x: number; y: number; s?: number; text: string; sub?: string; bg?: string; fg?: string; latin?: boolean; rot?: number }> = ({ x, y, s = 1, text, sub, bg = "#f4f1ea", fg = "#1d1512", latin, rot = 0 }) => {
  const w = Math.max(260, text.length * (latin ? 34 : 30) + 80);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d={`M ${-w / 2 + 40} 0 V 260 M ${w / 2 - 40} 0 V 260`} stroke="#5a4a38" strokeWidth={14} />
      <rect x={-w / 2} y={-30} width={w} height={sub ? 150 : 110} rx={8} fill={bg} stroke={INK} strokeWidth={6} />
      {latin ? (
        <text x={0} y={46} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={900} fontSize={58} letterSpacing={3} fill={fg}>{text}</text>
      ) : <text x={0} y={46} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={56} fill={fg}>{text}</text>}
      {sub && <text x={0} y={100} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={700} fontSize={30} fill={fg}>{sub}</text>}
    </g>
  );
};
