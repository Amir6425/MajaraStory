import React from "react";
import { FONT_NUM } from "../fonts";

// Props for V19 (Bahrain). All vehicles face +x (bow / nose to the right).
export const INK = "#1d1512";
const Txt: React.FC<{ x: number; y: number; s: number; children: React.ReactNode; fill?: string; o?: number; stroke?: string; sw?: number; rot?: number }> = ({ x, y, s, children, fill = INK, o = 1, stroke, sw = 0, rot = 0 }) => (
  <text x={x} y={y} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={s} fill={fill} opacity={o} stroke={stroke} strokeWidth={sw} paintOrder="stroke" transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>{children}</text>
);

// ── the Persian Gulf (approximate coastlines, lon 47–58 E, lat 22.5–31.5 N), 102 px per degree.
export const gx = (lon: number) => (lon - 47) * 102;
export const gy = (lat: number) => (31 - lat) * 102;
export const geo = (lon: number, lat: number): [number, number] => [gx(lon), gy(lat)];
const P = (pts: number[][]) => "M " + pts.map(([a, b]) => `${gx(a).toFixed(1)} ${gy(b).toFixed(1)}`).join(" L ") + " Z";
const NORTH = [[40, 40], [40, 30.1], [48.0, 30.0], [48.5, 29.95], [48.9, 30.05], [49.3, 30.1], [49.8, 30.1], [50.15, 30.05], [50.3, 29.8], [50.55, 29.5], [50.65, 29.25], [50.85, 28.95], [51.05, 28.75], [51.2, 28.45], [51.35, 28.1], [51.6, 27.95], [52.0, 27.8], [52.4, 27.6], [52.7, 27.4], [53.1, 27.05], [53.5, 26.85], [54.0, 26.7], [54.5, 26.6], [54.85, 26.5], [55.2, 26.6], [55.5, 26.75], [55.8, 26.95], [56.1, 27.1], [56.35, 27.18], [56.7, 27.15], [56.95, 27.0], [57.1, 26.7], [57.25, 26.2], [57.35, 25.85], [57.6, 25.7], [58.5, 25.6], [65, 25.6], [65, 40]];
const SOUTH = [[40, 30.05], [47.9, 30.0], [48.1, 29.6], [47.85, 29.45], [47.95, 29.3], [48.15, 29.15], [48.4, 28.55], [48.65, 28.1], [49.1, 27.6], [49.55, 27.2], [49.75, 26.95], [50.15, 26.65], [50.2, 26.25], [50.05, 26.0], [50.0, 25.6], [50.25, 25.4], [50.55, 25.0], [50.8, 24.75], [50.85, 25.2], [50.85, 25.6], [51.05, 26.05], [51.25, 26.15], [51.55, 25.9], [51.6, 25.4], [51.55, 25.0], [51.45, 24.6], [51.6, 24.3], [52.2, 24.1], [53.0, 24.1], [53.7, 24.15], [54.2, 24.3], [54.45, 24.5], [54.7, 24.8], [55.05, 25.05], [55.3, 25.27], [55.55, 25.5], [55.95, 25.8], [56.1, 26.05], [56.25, 26.3], [56.4, 26.38], [56.45, 26.2], [56.4, 25.8], [56.35, 25.4], [56.35, 25.0], [56.55, 24.6], [56.9, 24.25], [57.3, 23.95], [58.5, 23.6], [65, 23.4], [65, 15], [40, 15]];
export const BAHRAIN = [[50.45, 26.25], [50.55, 26.27], [50.63, 26.22], [50.65, 26.05], [50.62, 25.9], [50.58, 25.8], [50.52, 25.82], [50.47, 25.95], [50.44, 26.1]];
const QESHM = [[55.3, 26.75], [55.6, 26.62], [55.9, 26.7], [56.1, 26.85], [56.3, 26.95], [56.05, 27.0], [55.7, 26.95], [55.45, 26.88]];
export const ISL = { bahrain: [50.55, 26.04], abumusa: [55.03, 25.88], tonbB: [55.30, 26.26], tonbK: [55.15, 26.24], kish: [53.98, 26.53], hormuz: [56.46, 27.06] } as const;
export const at = (k: keyof typeof ISL): [number, number] => geo(ISL[k][0], ISL[k][1]);

// hi: Bahrain glow (0..1); bahrainFill: colour of the island; islands: the three islands pop (0..1);
// iran: tints the Iranian shore (0..1); labels: country names; old: parchment look
export const GulfMap: React.FC<{ t?: number; hi?: number; bahrainFill?: string; islands?: number; iran?: number; labels?: boolean; old?: boolean; arab?: number; dashed?: boolean }> = ({ t = 0, hi = 0, bahrainFill, islands = 0, iran = 0, labels = true, old, arab = 0, dashed }) => {
  const sea = old ? "#b8c4a8" : "#5d9fc4", sea2 = old ? "#a4b294" : "#3f84ad";
  const land = old ? "#e8d6a8" : "#e9d9b0", land2 = old ? "#d8c08a" : "#d9c494";
  const [bx, by] = at("bahrain");
  return (
    <g>
      <defs>
        <linearGradient id="gmSea" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={sea} /><stop offset="1" stopColor={sea2} /></linearGradient>
      </defs>
      <rect x={-1000} y={-1000} width={3200} height={3000} fill="url(#gmSea)" />
      {/* gentle wave marks on the water */}
      {Array.from({ length: 34 }, (_, i) => {
        const x = ((i * 157) % 1000) + 40 + Math.sin(t * 1.2 + i) * 6, y = ((i * 97) % 520) + 280;
        return <path key={i} d={`M ${x} ${y} q 12 -8 24 0 q 12 8 24 0`} stroke="#fff" strokeWidth={3} fill="none" opacity={0.18} />;
      })}
      <path d={P(SOUTH)} fill={land} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d={P(NORTH)} fill={land} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {iran > 0 && <path d={P(NORTH)} fill="#3e9a4e" opacity={0.35 * iran} />}
      {arab > 0 && <path d={P(SOUTH)} fill="#c8a060" opacity={0.3 * arab} />}
      {/* terrain texture: dunes in the south, Zagros ridges in the north */}
      {Array.from({ length: 16 }, (_, i) => { const [x, y] = geo(48.5 + (i % 8) * 1.1, 24.0 + Math.floor(i / 8) * 0.9 - (i % 3) * 0.2); return <path key={`d${i}`} d={`M ${x - 26} ${y} q 26 -16 52 0`} stroke={land2} strokeWidth={5} fill="none" />; })}
      {Array.from({ length: 14 }, (_, i) => { const [x, y] = geo(50.6 + i * 0.5, 30.6 - i * 0.28); return <path key={`z${i}`} d={`M ${x - 22} ${y + 12} L ${x} ${y - 16} L ${x + 22} ${y + 12}`} stroke="#a88a5a" strokeWidth={4} fill="none" />; })}
      {/* Qeshm, Kish, Hormuz */}
      <path d={P(QESHM)} fill={land} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <circle cx={at("kish")[0]} cy={at("kish")[1]} r={6} fill={land} stroke={INK} strokeWidth={2.5} />
      <circle cx={at("hormuz")[0]} cy={at("hormuz")[1]} r={4} fill={land} stroke={INK} strokeWidth={2} />
      {/* Bahrain */}
      {hi > 0 && <circle cx={bx} cy={by} r={30 + 8 * Math.sin(t * 5)} fill="#ffd23a" opacity={0.35 * hi} />}
      {hi > 0 && <circle cx={bx} cy={by} r={46 + 10 * Math.sin(t * 5)} fill="none" stroke="#ffd23a" strokeWidth={4} opacity={0.7 * hi} />}
      <path d={P(BAHRAIN)} fill={bahrainFill ?? land} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
      {dashed && <path d={P(BAHRAIN)} fill="none" stroke="#c4161c" strokeWidth={2} strokeDasharray="4 3" transform={`translate(${bx} ${by}) scale(1.9) translate(${-bx} ${-by})`} />}
      {/* the three islands */}
      {(["abumusa", "tonbB", "tonbK"] as const).map((k, i) => {
        const [x, y] = at(k), r = [5, 3.8, 2.8][i];
        return (
          <g key={k}>
            {islands > 0 && <circle cx={x} cy={y} r={r * 4 + 6 * Math.sin(t * 5 + i)} fill="#ffd23a" opacity={0.4 * islands} />}
            <circle cx={x} cy={y} r={r} fill={land} stroke={INK} strokeWidth={1.5} />
          </g>
        );
      })}
      {labels && (
        <g>
          <Txt x={gx(53.6)} y={gy(29.3)} s={52} fill="#5a4630">ایران</Txt>
          <Txt x={gx(48.6)} y={gy(24.4)} s={40} fill="#6a5438">عربستان</Txt>
          <Txt x={gx(51.2)} y={gy(24.9)} s={26} fill="#6a5438">قطر</Txt>
          <Txt x={gx(47.8)} y={gy(30.55)} s={28} fill="#6a5438">عراق</Txt>
          <Txt x={gx(47.25)} y={gy(29.15)} s={24} fill="#6a5438">کویت</Txt>
          <Txt x={gx(54.6)} y={gy(23.8)} s={30} fill="#6a5438">امارات</Txt>
          <Txt x={gx(52.6)} y={gy(26.75)} s={40} fill="#e9f3f8" o={0.9} rot={-24}>خلیج فارس</Txt>
        </g>
      )}
    </g>
  );
};

// ── flags. All are w wide, 4:7 (Iran) / 3:5; drawn from the top-left corner of the cloth, with a gentle wave.
const wavePath = (w: number, h: number, t: number, amp = 6) => {
  const y = (x: number) => Math.sin(t * 4 - x / w * 5) * amp * (x / w);
  return `M 0 ${y(0)} C ${w * 0.33} ${y(w * 0.33) - amp * 0.3} ${w * 0.66} ${y(w * 0.66) + amp * 0.3} ${w} ${y(w)} L ${w} ${h + y(w)} C ${w * 0.66} ${h + y(w * 0.66) + amp * 0.3} ${w * 0.33} ${h + y(w * 0.33) - amp * 0.3} 0 ${h + y(0)} Z`;
};
let flagId = 0;
const FlagCloth: React.FC<{ w: number; h: number; t: number; children: React.ReactNode }> = ({ w, h, t, children }) => {
  const [id] = React.useState(() => `fc${flagId++}`);
  return (
    <g>
      <defs><clipPath id={id}><path d={wavePath(w, h, t)} /></clipPath></defs>
      <g clipPath={`url(#${id})`}>{children}<path d={`M ${w * 0.3} -20 V ${h + 20} M ${w * 0.7} -20 V ${h + 20}`} stroke="#000" strokeWidth={w * 0.12} opacity={0.06 + 0.04 * Math.sin(t * 4)} /></g>
      <path d={wavePath(w, h, t)} fill="none" stroke={INK} strokeWidth={Math.max(2, w / 90)} />
    </g>
  );
};
// the lion-and-sun flag of Pahlavi Iran (as flown in 1349–1350)
export const LionSun: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    {/* the sun */}
    {Array.from({ length: 16 }, (_, i) => <path key={i} d="M 0 -26 L 4 -40 L -4 -40 Z" fill="#e0a020" transform={`translate(4 -6) rotate(${i * 22.5})`} />)}
    <circle cx={4} cy={-6} r={24} fill="#f2c230" stroke="#a87010" strokeWidth={2} />
    {/* the lion, walking left, sword raised */}
    <path d="M -34 22 C -36 6 -30 -6 -20 -10 C -24 -20 -14 -30 -4 -26 C 4 -30 12 -22 8 -12 L 26 -10 C 34 -10 38 -2 36 8 L 36 22 L 30 22 L 29 10 L 22 12 L 20 22 L 14 22 L 14 10 L -12 10 L -14 22 L -20 22 L -21 10 L -26 8 L -27 22 Z" fill="#e0a020" stroke="#8a5a10" strokeWidth={2} strokeLinejoin="round" />
    <path d="M 36 4 C 46 -2 44 -14 38 -16" stroke="#8a5a10" strokeWidth={3} fill="none" strokeLinecap="round" />
    <path d="M -20 -12 L -34 -40" stroke="#c8ccd2" strokeWidth={4} strokeLinecap="round" /><path d="M -24 -14 L -16 -10" stroke="#8a5a10" strokeWidth={3} />
    {/* the crown */}
    <path d="M -10 -46 L -8 -58 L -2 -50 L 4 -60 L 10 -50 L 16 -58 L 18 -46 Z" fill="#f2c230" stroke="#8a5a10" strokeWidth={2} transform="translate(0 -10)" />
  </g>
);
export const IranFlag: React.FC<{ w?: number; t?: number }> = ({ w = 300, t = 0 }) => {
  const h = w * 4 / 7;
  return (
    <FlagCloth w={w} h={h} t={t}>
      <rect width={w} height={h / 3} fill="#239f40" /><rect y={h / 3} width={w} height={h / 3} fill="#fff" /><rect y={(h * 2) / 3} width={w} height={h / 3} fill="#da0000" />
      <g transform={`translate(${w / 2} ${h / 2 + h * 0.02})`}><LionSun s={h / 300} /></g>
    </FlagCloth>
  );
};
// Bahrain (1971): red with a white serrated band at the hoist, eight points
export const BahrainFlag: React.FC<{ w?: number; t?: number }> = ({ w = 300, t = 0 }) => {
  const h = w * 0.6, n = 8, x0 = w * 0.25, d = w * 0.1;
  const teeth = Array.from({ length: n }, (_, i) => `L ${x0} ${(h / n) * i} L ${x0 + d} ${(h / n) * (i + 0.5)}`).join(" ");
  return (
    <FlagCloth w={w} h={h} t={t}>
      <rect width={w} height={h} fill="#ce1126" />
      <path d={`M 0 0 ${teeth} L ${x0} ${h} L 0 ${h} Z`} fill="#fff" />
    </FlagCloth>
  );
};
export const UKFlag: React.FC<{ w?: number; t?: number }> = ({ w = 300, t = 0 }) => {
  const h = w / 2;
  return (
    <FlagCloth w={w} h={h} t={t}>
      <rect width={w} height={h} fill="#012169" />
      <path d={`M 0 0 L ${w} ${h} M ${w} 0 L 0 ${h}`} stroke="#fff" strokeWidth={h * 0.2} />
      <path d={`M 0 0 L ${w} ${h} M ${w} 0 L 0 ${h}`} stroke="#c8102e" strokeWidth={h * 0.067} />
      <path d={`M ${w / 2} 0 V ${h} M 0 ${h / 2} H ${w}`} stroke="#fff" strokeWidth={h * 0.33} />
      <path d={`M ${w / 2} 0 V ${h} M 0 ${h / 2} H ${w}`} stroke="#c8102e" strokeWidth={h * 0.2} />
    </FlagCloth>
  );
};
export const UNFlag: React.FC<{ w?: number; t?: number }> = ({ w = 300, t = 0 }) => {
  const h = w * 2 / 3, r = h * 0.3;
  return (
    <FlagCloth w={w} h={h} t={t}>
      <rect width={w} height={h} fill="#5b92e5" />
      <g transform={`translate(${w / 2} ${h / 2})`} stroke="#fff" fill="none" strokeWidth={r * 0.06}>
        <circle r={r} /><circle r={r * 0.66} /><circle r={r * 0.33} /><path d={`M ${-r} 0 H ${r} M 0 ${-r} V ${r}`} />
        <path d={`M ${-r * 1.25} ${-r * 0.6} C ${-r * 1.5} ${r * 0.4} ${-r * 0.8} ${r * 1.3} 0 ${r * 1.3} C ${r * 0.8} ${r * 1.3} ${r * 1.5} ${r * 0.4} ${r * 1.25} ${-r * 0.6}`} strokeWidth={r * 0.12} />
      </g>
    </FlagCloth>
  );
};
// a flag on a pole; raise 0..1 runs it up the halyard. (x,y) = foot of the pole
export const FlagPole: React.FC<{ x: number; y: number; h: number; raise?: number; s?: number; children: React.ReactNode }> = ({ x, y, h, raise = 1, s = 1, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-6} y={-h} width={12} height={h} fill="#c8ccd2" stroke={INK} strokeWidth={3} />
    <circle cy={-h - 8} r={11} fill="#e0b040" stroke={INK} strokeWidth={3} />
    <g transform={`translate(6 ${-h + 10 + (1 - raise) * (h * 0.72)})`}>{children}</g>
  </g>
);

// ── boats. Dhow: lateen-rigged wooden boat, bow at +x. (x,y) = waterline centre.
export const Dhow: React.FC<{ x: number; y: number; s?: number; t?: number; sail?: string; crew?: number; flag?: string; noBob?: boolean }> = ({ x, y, s = 1, t = 0, sail = "#f2e8d0", crew = 3, flag, noBob }) => (
  <g transform={`translate(${x} ${y + (noBob ? 0 : Math.sin(t * 2.4) * 4)}) rotate(${noBob ? 0 : Math.sin(t * 1.9) * 1.6}) scale(${s})`}>
    <path d="M -260 -70 C -200 -40 160 -40 280 -110 L 250 -40 C 200 10 -180 14 -230 -20 Z" fill="#8a5a30" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {Array.from({ length: 4 }, (_, i) => <path key={i} d={`M -230 ${-50 + i * 14} C -100 ${-24 + i * 12} 120 ${-30 + i * 12} 260 ${-90 + i * 16}`} stroke="#6a4020" strokeWidth={3} fill="none" opacity={0.7} />)}
    <path d="M -250 -70 L -270 -120 L -236 -116 L -224 -66" fill="#7a4a24" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 0 -50 V -470" stroke="#5a3a1a" strokeWidth={12} />
    <path d="M -190 -140 L 230 -500" stroke="#5a3a1a" strokeWidth={8} strokeLinecap="round" />
    <path d={`M -180 -150 C ${-60 + Math.sin(t * 2) * 8} -220 ${120 + Math.sin(t * 2) * 10} -380 220 -490 C 130 -330 40 -160 -10 -60 Z`} fill={sail} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -100 -180 C 0 -250 100 -360 160 -430" stroke="#c8b898" strokeWidth={3} fill="none" />
    {flag && <path d={`M 230 -500 L 290 ${-490 + Math.sin(t * 6) * 6} L 230 -476 Z`} fill={flag} stroke={INK} strokeWidth={3} />}
    {Array.from({ length: crew }, (_, i) => (
      <g key={i} transform={`translate(${-150 + i * 90} -62)`}>
        <path d="M -16 0 C -18 -40 18 -40 16 0 Z" fill={i % 2 ? "#e8e0d0" : "#d8d0c0"} stroke={INK} strokeWidth={3} />
        <circle cy={-46} r={13} fill="#b07a50" stroke={INK} strokeWidth={3} />
        <path d="M -15 -50 C -14 -66 14 -66 15 -50 L 16 -36 L -16 -36 Z" fill="#f4f0e6" stroke={INK} strokeWidth={2.5} />
      </g>
    ))}
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${-260 - i * 50 - ((t * 80) % 50)} ${-6 + i * 3} q 25 -8 50 0`} stroke="#f4f8fa" strokeWidth={5} fill="none" opacity={0.7 - i * 0.12} />)}
    <path d="M 270 -60 q 30 14 70 20" stroke="#f4f8fa" strokeWidth={6} fill="none" opacity={0.8} />
  </g>
);
// a Portuguese carrack (c. 1600), bow at +x
export const Carrack: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 2 + 1) * 4}) rotate(${Math.sin(t * 1.6) * 1.4}) scale(${s})`}>
    <path d="M -300 -150 L -260 -40 C -100 10 120 10 250 -40 L 320 -120 L 220 -100 L 200 -80 L -170 -80 L -200 -150 Z" fill="#6a3a1c" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -280 -110 H 240" stroke="#d8b25a" strokeWidth={6} />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-200 + i * 70} y={-66} width={22} height={18} fill="#1a0e08" stroke="#d8b25a" strokeWidth={2} />)}
    {[[-150, 360, 220], [30, 420, 260], [190, 300, 170]].map(([mx, mh, sw], i) => (
      <g key={i}>
        <path d={`M ${mx} -80 V ${-80 - mh}`} stroke="#4a2a10" strokeWidth={10} />
        <path d={`M ${mx - sw / 2} ${-120 - mh * 0.45} Q ${mx + Math.sin(t * 2 + i) * 6} ${-80 - mh * 0.2} ${mx + sw / 2} ${-120 - mh * 0.45} L ${mx + sw / 2 - 12} ${-90 - mh * 0.05} Q ${mx} ${-70} ${mx - sw / 2 + 12} ${-90 - mh * 0.05} Z`} fill="#f2ead6" stroke={INK} strokeWidth={4} />
        <path d={`M ${mx - sw * 0.35} ${-110 - mh * 0.8} Q ${mx} ${-90 - mh * 0.62} ${mx + sw * 0.35} ${-110 - mh * 0.8} L ${mx + sw * 0.3} ${-90 - mh * 0.55} Q ${mx} ${-80 - mh * 0.5} ${mx - sw * 0.3} ${-90 - mh * 0.55} Z`} fill="#f2ead6" stroke={INK} strokeWidth={4} />
        {i === 1 && <g><path d={`M ${mx - 40} ${-115 - mh * 0.45} L ${mx + 40} ${-115 - mh * 0.45}`} stroke="#c4161c" strokeWidth={10} opacity={0} /><path d={`M ${mx} ${-110 - mh * 0.62} v 50 M ${mx - 24} ${-85 - mh * 0.62} h 48`} stroke="#c4161c" strokeWidth={10} /></g>}
        <path d={`M ${mx} ${-80 - mh} L ${mx + 50} ${-70 - mh + Math.sin(t * 6 + i) * 6} L ${mx} ${-58 - mh} Z`} fill="#c4161c" stroke={INK} strokeWidth={2} />
      </g>
    ))}
    <path d="M 250 -110 L 380 -170" stroke="#4a2a10" strokeWidth={8} />
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${-300 - i * 50 - ((t * 70) % 50)} ${-10 + i * 3} q 25 -8 50 0`} stroke="#f4f8fa" strokeWidth={5} fill="none" opacity={0.7 - i * 0.12} />)}
  </g>
);
// a British gunboat / sloop of the 1820s–1900s: steam and sail, bow at +x, the white ensign
export const Gunboat: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 2) * 3}) rotate(${Math.sin(t * 1.7) * 1.2}) scale(${s})`}>
    {Array.from({ length: 6 }, (_, i) => { const k = (t * 0.6 + i / 6) % 1; return <circle key={i} cx={-20 - k * 240} cy={-300 - k * 90} r={18 + k * 36} fill="#3a3634" opacity={0.45 * (1 - k)} />; })}
    <path d="M -320 -90 L 300 -90 L 380 -130 L 330 -10 C 200 20 -200 20 -300 -10 Z" fill="#1e2228" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -310 -60 H 340" stroke="#f2f0e8" strokeWidth={10} />
    {Array.from({ length: 7 }, (_, i) => <rect key={i} x={-240 + i * 80} y={-70} width={24} height={20} fill="#0a0a0c" stroke="#f2f0e8" strokeWidth={2} />)}
    <rect x={-60} y={-150} width={110} height={60} fill="#e8e0cc" stroke={INK} strokeWidth={4} />
    <path d="M -30 -150 L -24 -290 H 16 L 22 -150 Z" fill="#c89a3a" stroke={INK} strokeWidth={4} /><rect x={-26} y={-290} width={44} height={16} fill="#1a1a1a" />
    {[-200, 170].map((mx, i) => (
      <g key={i}>
        <path d={`M ${mx} -90 V -420`} stroke="#3a2a1a" strokeWidth={9} />
        <path d={`M ${mx - 90} -360 H ${mx + 90} M ${mx - 70} -280 H ${mx + 70}`} stroke="#3a2a1a" strokeWidth={6} />
        <path d={`M ${mx - 86} -356 Q ${mx} ${-330 + Math.sin(t * 2 + i) * 5} ${mx + 86} -356 L ${mx + 70} -284 Q ${mx} -270 ${mx - 70} -284 Z`} fill="#f0e8d4" stroke={INK} strokeWidth={3} opacity={0.95} />
      </g>
    ))}
    <path d="M -300 -100 L -330 -190" stroke="#3a2a1a" strokeWidth={6} />
    <g transform={`translate(-330 -190) scale(-1 1)`}><rect width={70} height={42} fill="#f4f4f4" stroke={INK} strokeWidth={2} /><path d="M 0 21 H 70 M 35 0 V 42" stroke="#c8102e" strokeWidth={8} /><g transform="scale(0.5)"><rect width={70} height={42} fill="#012169" /><path d="M 0 0 L 70 42 M 70 0 L 0 42" stroke="#fff" strokeWidth={8} /><path d="M 35 0 V 42 M 0 21 H 70" stroke="#fff" strokeWidth={12} /><path d="M 35 0 V 42 M 0 21 H 70" stroke="#c8102e" strokeWidth={6} /></g></g>
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-320 - i * 55 - ((t * 90) % 55)} ${-2 + i * 3} q 27 -8 55 0`} stroke="#f4f8fa" strokeWidth={5} fill="none" opacity={0.7 - i * 0.11} />)}
    <path d="M 350 -40 q 34 14 80 22" stroke="#f4f8fa" strokeWidth={6} fill="none" opacity={0.85} />
  </g>
);
// an SR.N6 hovercraft of the Imperial Iranian Navy (1350), nose at +x
export const Hovercraft: React.FC<{ x: number; y: number; s?: number; t?: number; night?: boolean }> = ({ x, y, s = 1, t = 0, night }) => {
  const body = night ? "#4a5a52" : "#7a8a7e";
  return (
    <g transform={`translate(${x} ${y + Math.sin(t * 6) * 3}) scale(${s})`}>
      {Array.from({ length: 10 }, (_, i) => { const k = (t * 1.4 + i / 10) % 1; return <ellipse key={i} cx={-200 - k * 240 + (i % 3) * 40} cy={-6 - k * 26} rx={30 + k * 40} ry={12 + k * 10} fill="#e8f0f4" opacity={0.55 * (1 - k)} />; })}
      <path d="M -230 -20 C -240 -60 -220 -70 -190 -70 H 210 C 250 -70 262 -40 250 -20 C 240 0 -220 0 -230 -20 Z" fill="#2a2a2e" stroke={INK} strokeWidth={5} />
      <path d="M -200 -70 L -190 -130 H 140 C 190 -130 210 -100 220 -70 Z" fill={body} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-150 + i * 50} y={-118} width={32} height={22} rx={4} fill={night ? "#ffe8a0" : "#a8c8d8"} stroke={INK} strokeWidth={2.5} opacity={night ? 0.8 : 1} />)}
      <path d="M 140 -130 L 160 -170 H 200 L 204 -128" fill={body} stroke={INK} strokeWidth={4} />
      <path d="M -170 -130 V -210 M -170 -210 L -150 -130" stroke={INK} strokeWidth={6} />
      <circle cx={-170} cy={-210} r={34} fill="none" stroke={INK} strokeWidth={4} opacity={0.6} />
      <path d={`M ${-170 + Math.cos(t * 40) * 34} ${-210 + Math.sin(t * 40) * 34} L ${-170 - Math.cos(t * 40) * 34} ${-210 - Math.sin(t * 40) * 34}`} stroke={INK} strokeWidth={5} />
      <path d="M -210 -130 L -230 -210 H -195 L -186 -130 Z" fill={body} stroke={INK} strokeWidth={4} />
    </g>
  );
};

// ── the old Portuguese fort of Bahrain (Qal'at al-Bahrain): squat stone walls with round corner towers
export const Fort: React.FC<{ x: number; y: number; s?: number; flag?: React.ReactNode }> = ({ x, y, s = 1, flag }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -300 0 V -170 H 300 V 0 Z" fill="#c8a878" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-290 + i * 50} y={-196} width={28} height={28} fill="#c8a878" stroke={INK} strokeWidth={4} />)}
    {Array.from({ length: 18 }, (_, i) => <path key={`b${i}`} d={`M ${-280 + (i % 6) * 100 + (Math.floor(i / 6) % 2) * 50} ${-140 + Math.floor(i / 6) * 46} h 60`} stroke="#a8885a" strokeWidth={4} />)}
    {[-300, 300].map((tx) => (
      <g key={tx}>
        <path d={`M ${tx - 70} 0 V -230 H ${tx + 70} V 0 Z`} fill="#bfa070" stroke={INK} strokeWidth={6} />
        {Array.from({ length: 4 }, (_, i) => <rect key={i} x={tx - 66 + i * 36} y={-256} width={24} height={28} fill="#bfa070" stroke={INK} strokeWidth={4} />)}
        <rect x={tx - 10} y={-170} width={20} height={40} rx={10} fill="#2a1e14" />
      </g>
    ))}
    <path d="M -50 0 V -90 Q 0 -140 50 -90 V 0 Z" fill="#3a2a1a" stroke={INK} strokeWidth={5} />
    {flag && <g transform="translate(300 -256)">{flag}</g>}
  </g>
);
// a pearl oyster, open k (0..1), the pearl inside
export const Oyster: React.FC<{ x: number; y: number; s?: number; k?: number; t?: number }> = ({ x, y, s = 1, k = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={120} ry={46} fill="#8a7a6a" stroke={INK} strokeWidth={5} />
    <ellipse cx={0} cy={-6} rx={100} ry={32} fill="#e8e0f0" />
    <circle cx={0} cy={-14} r={26} fill="#fbf8ff" stroke="#c8c0d8" strokeWidth={3} />
    <circle cx={-8} cy={-22} r={8} fill="#fff" />
    {k > 0.6 && Array.from({ length: 6 }, (_, i) => <path key={i} d="M 0 -50 V -70" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.8 * Math.abs(Math.sin(t * 4 + i))} transform={`rotate(${-75 + i * 30} 0 -14)`} />)}
    <g transform={`rotate(${-70 * k} -110 -4)`}>
      <path d="M -120 -4 C -110 -90 110 -90 120 -4 C 80 -30 -80 -30 -120 -4 Z" fill="#7a6a5a" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${-90 + i * 45} -14 C ${-80 + i * 40} -50 ${-60 + i * 30} -60 ${-40 + i * 20} -66`} stroke="#5a4a3a" strokeWidth={3} fill="none" />)}
    </g>
  </g>
);
// the first oil well of Bahrain (1311 / 1932): a timber derrick
export const Derrick: React.FC<{ x: number; y: number; s?: number; t?: number; gush?: number }> = ({ x, y, s = 1, t = 0, gush = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -120 0 L -30 -560 H 30 L 120 0" fill="none" stroke="#5a3a1a" strokeWidth={14} strokeLinejoin="round" />
    {Array.from({ length: 7 }, (_, i) => { const yy = -60 - i * 72, hw = 110 - i * 13; return <path key={i} d={`M ${-hw} ${yy} H ${hw} M ${-hw} ${yy} L ${hw - 13} ${yy - 72} M ${hw} ${yy} L ${-hw + 13} ${yy - 72}`} stroke="#6a4a22" strokeWidth={6} />; })}
    <rect x={-44} y={-590} width={88} height={30} fill="#6a4a22" stroke={INK} strokeWidth={4} />
    <rect x={-170} y={-10} width={340} height={30} fill="#4a3420" stroke={INK} strokeWidth={4} />
    {gush > 0 && (
      <g>
        <path d={`M 0 -580 C ${-30 + Math.sin(t * 9) * 10} ${-700 - gush * 120} ${30 + Math.sin(t * 7) * 10} ${-720 - gush * 140} 0 -580`} fill="#141010" />
        {Array.from({ length: 14 }, (_, i) => { const k = (t * 1.2 + i / 14) % 1; const side = i % 2 ? 1 : -1; return <circle key={i} cx={side * k * (120 + i * 8)} cy={-640 - gush * 160 + k * k * 600} r={10 + (i % 3) * 4} fill="#141010" opacity={gush * (1 - k * 0.5)} />; })}
      </g>
    )}
  </g>
);
// a newspaper front page; head = headline, sub = small line, date = date strip
export const Newspaper: React.FC<{ x: number; y: number; s?: number; rot?: number; k?: number; name?: string; head: string; head2?: string; date?: string; children?: React.ReactNode }> = ({ x, y, s = 1, rot = 0, k = 1, name = "اطلاعات", head, head2, date, children }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k * s})`}>
    <rect x={-380} y={-500} width={760} height={1000} fill="#000" opacity={0.3} transform="translate(14 16)" />
    <rect x={-380} y={-500} width={760} height={1000} fill="#f2ead6" stroke={INK} strokeWidth={6} />
    <Txt x={0} y={-390} s={110} fill="#1a1a1a">{name}</Txt>
    <path d="M -340 -350 H 340 M -340 -340 H 340" stroke={INK} strokeWidth={4} />
    {date && <Txt x={0} y={-300} s={34} fill="#5a4a3a">{date}</Txt>}
    <Txt x={0} y={-190} s={84} fill="#b01818">{head}</Txt>
    {head2 && <Txt x={0} y={-90} s={66} fill="#1a1a1a">{head2}</Txt>}
    <rect x={-340} y={-40} width={330} height={260} fill="#c8c0b0" stroke={INK} strokeWidth={3} />
    {children}
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={20} y={-30 + i * 30} width={320 - (i % 3) * 30} height={12} rx={6} fill="#a8a090" />)}
    {Array.from({ length: 6 }, (_, i) => <rect key={`b${i}`} x={-340} y={260 + i * 34} width={680 - (i % 2) * 60} height={12} rx={6} fill="#a8a090" />)}
  </g>
) : null;
// the UN headquarters in New York (the Secretariat slab + the General Assembly dome)
export const UNHQ: React.FC<{ x: number; y: number; s?: number; lit?: number }> = ({ x, y, s = 1, lit = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -480 0 C -460 -120 -240 -150 -160 -110 L -160 0 Z" fill="#e6e2da" stroke={INK} strokeWidth={5} />
    <path d="M -360 -128 Q -330 -170 -300 -128" fill="#c8c4bc" stroke={INK} strokeWidth={4} />
    <rect x={-120} y={-860} width={300} height={860} fill="#7aa0b8" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 38 }, (_, r) => <path key={r} d={`M -120 ${-840 + r * 22} H 180`} stroke="#4a7088" strokeWidth={3} />)}
    {Array.from({ length: 10 }, (_, c) => <path key={c} d={`M ${-120 + c * 30} -860 V 0`} stroke="#5a809a" strokeWidth={2} opacity={0.6} />)}
    {lit > 0 && Array.from({ length: 40 }, (_, i) => <rect key={i} x={-112 + (i * 67) % 280} y={-840 + ((i * 131) % 820)} width={20} height={14} fill="#ffe8a0" opacity={lit * 0.8} />)}
    <rect x={-128} y={-870} width={316} height={18} fill="#d8dcde" stroke={INK} strokeWidth={4} />
    <rect x={180} y={-860} width={22} height={860} fill="#d8d4cc" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 9 }, (_, i) => <g key={i} transform={`translate(${240 + i * 26} -120)`}><path d="M 0 120 V 0" stroke="#5a5a5a" strokeWidth={3} /><rect width={20} height={12} fill={["#5b92e5", "#c4161c", "#239f40", "#f2c230", "#1a1a1a", "#fff", "#5b92e5", "#da0000", "#0a5a2a"][i]} stroke={INK} strokeWidth={1.5} /></g>)}
  </g>
);
// the Security Council chamber: the horseshoe table, k = hands raised
export const SCChamber: React.FC<{ t?: number; hands?: number; children?: React.ReactNode }> = ({ hands = 0, children }) => (
  <g>
    <rect x={-200} y={-200} width={1480} height={2300} fill="#1e2a3a" />
    {/* the Krohg mural: a phoenix rising over the wall */}
    <rect x={90} y={260} width={900} height={560} fill="#c8a868" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={110 + (i % 6) * 145} y={290 + Math.floor(i / 6) * 260} width={125} height={230} fill={["#b89058", "#a87848", "#c8a060"][i % 3]} stroke="#7a5a2a" strokeWidth={3} />)}
    {Array.from({ length: 12 }, (_, i) => <g key={`f${i}`} transform={`translate(${172 + (i % 6) * 145} ${420 + Math.floor(i / 6) * 260})`}><circle cy={-60} r={18} fill="#7a4a2a" /><path d="M -26 60 L -16 -36 H 16 L 26 60 Z" fill={["#8a3a2a", "#3a5a6a", "#6a6a3a"][i % 3]} /></g>)}
    <rect x={-200} y={820} width={1480} height={80} fill="#2e3e52" />
    {children}
    {/* the horseshoe */}
    <path d="M 120 1460 C 120 1060 960 1060 960 1460 L 860 1460 C 860 1160 220 1160 220 1460 Z" fill="#e8dcc0" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 15 }, (_, i) => {
      const a = Math.PI * (1 - i / 14), cx = 540 + Math.cos(a) * 380, cy = 1400 - Math.sin(a) * 290;
      const up = hands > 0 ? Math.min(1, Math.max(0, hands * 15 - i * 0.6)) : 0;
      return (
        <g key={i} transform={`translate(${cx} ${cy})`}>
          <circle cy={-60} r={22} fill={["#d6b08e", "#b07a50", "#e8c8a8", "#8a5a3a"][i % 4]} stroke={INK} strokeWidth={3} />
          <path d="M -26 -36 C -30 -10 30 -10 26 -36 Z" fill={["#2a2a30", "#3a3a48", "#1a2230"][i % 3]} stroke={INK} strokeWidth={3} />
          {up > 0 && <path d={`M 18 -40 L ${22 + 6 * up} ${-40 - 70 * up}`} stroke={["#d6b08e", "#b07a50", "#e8c8a8", "#8a5a3a"][i % 4]} strokeWidth={10} strokeLinecap="round" />}
          <rect x={-22} y={-12} width={44} height={14} fill="#f4f0e4" stroke={INK} strokeWidth={2} />
        </g>
      );
    })}
  </g>
);
// a pair of scales: tilt -1..1 (positive = right pan down); left / right = what sits in each pan
export const Scales: React.FC<{ x: number; y: number; s?: number; tilt?: number; left?: React.ReactNode; right?: React.ReactNode }> = ({ x, y, s = 1, tilt = 0, left, right }) => {
  const a = tilt * 14, r = (a * Math.PI) / 180, L = 330;
  const lx = -Math.cos(r) * L, ly = -Math.sin(r) * L, rx = Math.cos(r) * L, ry = Math.sin(r) * L;
  const Pan: React.FC<{ px: number; py: number; children?: React.ReactNode }> = ({ px, py, children }) => (
    <g transform={`translate(${px} ${py})`}>
      <path d="M 0 0 L -130 240 M 0 0 L 130 240 M 0 0 L 0 240" stroke="#8a6a2a" strokeWidth={4} />
      <g transform="translate(0 236)">{children}</g>
      <path d="M -160 240 C -140 300 140 300 160 240 Z" fill="#d8a838" stroke={INK} strokeWidth={6} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -120 700 H 120 L 90 660 H -90 Z" fill="#a87818" stroke={INK} strokeWidth={6} />
      <rect x={-16} y={-20} width={32} height={680} fill="#c8962a" stroke={INK} strokeWidth={6} />
      <path d={`M ${lx} ${ly} L ${rx} ${ry}`} stroke="#c8962a" strokeWidth={24} strokeLinecap="round" />
      <path d={`M ${lx} ${ly} L ${rx} ${ry}`} stroke={INK} strokeWidth={4} opacity={0.5} />
      <circle r={26} fill="#e8c050" stroke={INK} strokeWidth={6} />
      <Pan px={lx} py={ly}>{left}</Pan>
      <Pan px={rx} py={ry}>{right}</Pan>
    </g>
  );
};
// a small island cut-out with a palm (for the scales)
export const IslandIcon: React.FC<{ x: number; y: number; s?: number; label?: string; c?: string }> = ({ x, y, s = 1, label, c = "#e8d4a0" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -110 0 C -100 -50 -40 -70 0 -66 C 50 -70 100 -50 110 0 Z" fill={c} stroke={INK} strokeWidth={5} />
    <path d="M 10 -60 C 16 -110 6 -150 -4 -170" stroke="#6a4a22" strokeWidth={9} fill="none" />
    {[-60, -20, 25, 70].map((a, i) => <path key={i} d="M 0 0 C 20 -14 50 -10 70 10 C 46 0 22 0 0 0 Z" fill="#3a8a3a" stroke={INK} strokeWidth={3} transform={`translate(-4 -170) rotate(${a + 160})`} />)}
    {label && <g><rect x={-label.length * 16 - 24} y={-290} width={label.length * 32 + 48} height={62} rx={16} fill="#1d1512" opacity={0.9} /><Txt x={0} y={-246} s={40} fill="#fff">{label}</Txt></g>}
  </g>
);
// the Majlis (1349): the semicircular chamber with tiers of benches, the speaker's dais and the gold frieze
export const MajlisHall: React.FC<{ t?: number }> = () => (
  <g>
    <rect x={-200} y={-200} width={1480} height={2300} fill="#3a2418" />
    <path d="M -100 200 H 1180 V 700 H -100 Z" fill="#5a3422" />
    {Array.from({ length: 9 }, (_, i) => <g key={i}><rect x={20 + i * 120} y={260} width={70} height={380} rx={35} fill="#2a180e" stroke="#c89a3a" strokeWidth={5} /><path d={`M ${55 + i * 120} 280 V 620`} stroke="#c89a3a" strokeWidth={2} opacity={0.5} /></g>)}
    <rect x={-100} y={196} width={1280} height={30} fill="#c89a3a" />
    {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M ${i * 40 - 60} 198 l 20 26 l 20 -26`} stroke="#8a5a1a" strokeWidth={3} fill="none" />)}
    <rect x={-100} y={700} width={1280} height={40} fill="#c89a3a" />
    {/* the speaker's dais at the back */}
    <rect x={380} y={560} width={320} height={200} fill="#6a3a1e" stroke={INK} strokeWidth={6} />
    <rect x={420} y={600} width={240} height={30} fill="#c89a3a" />
    <rect x={-100} y={740} width={1280} height={1500} fill="#7a1a1a" />
    {Array.from({ length: 5 }, (_, r) => <path key={r} d={`M -100 ${840 + r * 150} Q 540 ${780 + r * 150} 1180 ${840 + r * 150}`} stroke="#5a1010" strokeWidth={30} fill="none" />)}
  </g>
);
// a row of benches (in front of seated MPs), drawn across the frame at y
export const BenchRow: React.FC<{ y: number }> = ({ y }) => (
  <g>
    <path d={`M -100 ${y} Q 540 ${y - 50} 1180 ${y} V ${y + 70} Q 540 ${y + 20} -100 ${y + 70} Z`} fill="#6a3a1e" stroke={INK} strokeWidth={5} />
    <path d={`M -100 ${y + 12} Q 540 ${y - 38} 1180 ${y + 12}`} stroke="#c89a3a" strokeWidth={4} fill="none" />
  </g>
);
// a hand-drawn question mark badge
export const QMark: React.FC<{ x: number; y: number; k: number; s?: number; c?: string }> = ({ x, y, k, s = 1, c = "#ffcc33" }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k * s})`}>
    <circle r={120} fill="#111" stroke={c} strokeWidth={10} opacity={0.92} />
    <Txt x={0} y={58} s={190} fill={c}>؟</Txt>
  </g>
) : null;
// a minimal microphone cluster on a table / podium top
export const Mics: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-60, -20, 20, 60].map((dx, i) => <g key={i} transform={`rotate(${dx / 6})`}><path d={`M ${dx * 0.4} 0 L ${dx} -90`} stroke="#2a2a2a" strokeWidth={6} /><rect x={dx - 14} y={-130} width={28} height={44} rx={12} fill={["#3a3a40", "#5a5a60", "#2a2a30", "#4a4a50"][i]} stroke={INK} strokeWidth={3} /></g>)}
  </g>
);
