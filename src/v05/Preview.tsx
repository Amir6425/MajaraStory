import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_NUM, FONT_TEXT } from "../fonts";
import { Ceausescu, Elena, Official, RomaniaFlag } from "../characters/RomaniaCast";

// Preview of the Ceaușescu cast and the 21 Dec 1989 rally: the balcony of the Central Committee building on Palace
// Square (now Revolution Square), Bucharest. A severe light-stone block (Duiliu Marcu): flat facade, a grid of tall
// windows, a central section with a long stone balcony above the entrance; a cluster of microphones on the parapet.
const INK = "#1d1512";
const STONE = "#cbc2ae", STONE_D = "#a99f8a", STONE_L = "#ddd5c3";

export const Fig: React.FC<{ x: number; y: number; h: number; children: React.ReactElement<{ height?: number }> }> = ({ x, y, h, children }) => (
  <g transform={`translate(${x - h / 4} ${y - h * 0.96})`}><foreignObject width={h / 2} height={h} style={{ overflow: "visible" }}>{React.cloneElement(children, { height: h })}</foreignObject></g>
);

// a bundle of 1980s microphones on stands, foam covers in different colours
export const Mics: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[[-60, -150, "#222"], [-30, -170, "#c22"], [0, -178, "#222"], [30, -168, "#333"], [58, -148, "#2a4aa0"], [-14, -140, "#555"], [16, -146, "#111"]].map(([dx, dy, c], i) => (
      <g key={i}>
        <path d={`M ${(dx as number) * 0.25} 0 L ${dx} ${dy}`} stroke="#2a2a2a" strokeWidth={5} />
        <ellipse cx={dx as number} cy={(dy as number) - 14} rx={12} ry={18} fill={c as string} stroke={INK} strokeWidth={3} />
      </g>
    ))}
    <rect x={-40} y={-6} width={80} height={14} rx={4} fill="#2a2a2a" stroke={INK} strokeWidth={3} />
  </g>
);

// facade of the Central Committee building, seen from the square
export const Facade: React.FC<{ x0: number; y0: number; w: number; h: number; s: number; children?: React.ReactNode }> = ({ x0, y0, w, h, s, children }) => {
  const floors = 6, bayW = 86 * s, floorH = h / (floors + 0.6);
  const bays = Math.ceil(w / bayW) + 1;
  const cx = x0 + w / 2;
  const balY = y0 + floorH * 4.15; // balcony floor (first floor above the tall ground floor)
  return (
    <g>
      <rect x={x0} y={y0} width={w} height={h} fill={STONE} stroke={INK} strokeWidth={5} />
      {/* cornice */}
      <rect x={x0 - 10} y={y0 - 26 * s} width={w + 20} height={30 * s} fill={STONE_L} stroke={INK} strokeWidth={4} />
      {/* window grid */}
      {Array.from({ length: floors - 1 }, (_, f) => Array.from({ length: bays }, (_, b) => {
        const x = x0 + b * bayW + bayW * 0.28, y = y0 + floorH * (0.35 + f * 0.95);
        return f < 4 ? <g key={`${f}-${b}`}><rect x={x} y={y} width={bayW * 0.44} height={floorH * 0.62} fill="#4a5058" stroke={INK} strokeWidth={2.5} /><path d={`M ${x + bayW * 0.22} ${y} v ${floorH * 0.62} M ${x} ${y + floorH * 0.3} h ${bayW * 0.44}`} stroke="#8a8e94" strokeWidth={2} /></g> : null;
      }))}
      {/* central section: pilasters through three floors */}
      <rect x={cx - bayW * 3.6} y={y0} width={bayW * 7.2} height={h} fill={STONE_L} opacity={0.5} />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={cx - bayW * 3.6 + i * bayW * 1.0 - 6 * s} y={y0} width={12 * s} height={balY - y0} fill={STONE_D} opacity={0.6} />)}
      {/* ground floor: rusticated, three tall entrances under the balcony */}
      <rect x={x0} y={balY + 30 * s} width={w} height={y0 + h - balY - 30 * s} fill={STONE_D} />
      {Array.from({ length: Math.ceil(w / (40 * s)) }, (_, i) => <path key={i} d={`M ${x0} ${balY + 30 * s + i * 24 * s} H ${x0 + w}`} stroke="#8e846f" strokeWidth={2} />).slice(0, Math.floor((y0 + h - balY) / (24 * s)))}
      {[-1, 0, 1].map((k) => <rect key={k} x={cx + k * bayW * 1.6 - bayW * 0.45} y={balY + 70 * s} width={bayW * 0.9} height={y0 + h - balY - 70 * s} fill="#2a2c30" stroke={INK} strokeWidth={3} />)}
      {children}
      {/* the long balcony: slab + solid stone parapet */}
      <rect x={cx - bayW * 3.4} y={balY} width={bayW * 6.8} height={30 * s} fill={STONE_L} stroke={INK} strokeWidth={4} />
      <rect x={cx - bayW * 3.4} y={balY - 46 * s} width={bayW * 6.8} height={48 * s} fill={STONE} stroke={INK} strokeWidth={4} />
      <path d={`M ${cx - bayW * 3.4} ${balY - 40 * s} H ${cx + bayW * 3.4}`} stroke={STONE_L} strokeWidth={4 * s} />
      {[[cx - bayW * 3.4 + 4, 1], [cx + bayW * 3.4 - 4, -1]].map(([bx, f]) => <path key={bx} d={`M ${bx} ${balY + 30 * s} q ${f * 20 * s} ${20 * s} 0 ${46 * s}`} fill={STONE_D} stroke={INK} strokeWidth={3} />)}
    </g>
  );
};

// a person in the crowd, from behind or three-quarter: just head, hat and shoulders
export const Head: React.FC<{ x: number; y: number; s: number; i: number }> = ({ x, y, s, i }) => {
  const coat = ["#2a2a30", "#3a3028", "#2c3440", "#4a3a2e", "#202024", "#3a3a3a"][i % 6];
  const hat = i % 4 === 0 ? "#1a1a1a" : i % 4 === 1 ? "#5a4636" : i % 4 === 2 ? "none" : "#2a2a2a";
  const hair = ["#2a2018", "#4a3a2a", "#6a6058", "#1a1410"][i % 4];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -46 70 Q -44 22 0 18 Q 44 22 46 70 Z" fill={coat} stroke={INK} strokeWidth={3} />
      <circle cx={0} cy={0} r={22} fill={hair} stroke={INK} strokeWidth={3} />
      {hat !== "none" && <path d={i % 4 === 1 ? "M -24 -4 Q -24 -32 0 -32 Q 24 -32 24 -4 Z" : "M -22 -6 L -20 -30 L 20 -30 L 22 -6 Z"} fill={hat} stroke={INK} strokeWidth={3} />}
    </g>
  );
};

// a placard / portrait held up on a stick
export const Placard: React.FC<{ x: number; y: number; s: number; kind: "portrait" | "text" | "red"; rot?: number }> = ({ x, y, s, kind, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M 0 0 V 120" stroke="#6b5236" strokeWidth={7} />
    {kind === "portrait" ? (
      <g>
        <rect x={-46} y={-118} width={92} height={118} fill="#f2ede2" stroke={INK} strokeWidth={4} />
        <foreignObject x={-40} y={-112} width={80} height={106}><div style={{ width: 80, height: 106, overflow: "hidden" }}><div style={{ marginLeft: -8, marginTop: -20 }}><Ceausescu variant="leader" mood="neutral" height={190} /></div></div></foreignObject>
      </g>
    ) : kind === "text" ? (
      <g>
        <rect x={-110} y={-70} width={220} height={70} fill="#f2ede2" stroke={INK} strokeWidth={4} />
        <text x={0} y={-24} textAnchor="middle" fontFamily={FONT_TEXT} fontWeight={900} fontSize={25} fill="#b0161e">CEAUȘESCU – PCR</text>
      </g>
    ) : (
      <g><rect x={-90} y={-60} width={180} height={60} fill="#c4161c" stroke={INK} strokeWidth={4} /><text x={0} y={-20} textAnchor="middle" fontFamily={FONT_TEXT} fontWeight={900} fontSize={26} fill="#f7d116">TRĂIASCĂ PCR</text></g>
    )}
  </g>
);

export const Sky: React.FC = () => (
  <>
    <defs><linearGradient id="v5sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8e96a0" /><stop offset="1" stopColor="#c6c8c6" /></linearGradient></defs>
    <rect width={1080} height={1920} fill="url(#v5sky)" />
    {Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={(i * 240) % 1200} cy={120 + (i % 3) * 70} rx={260} ry={46} fill="#fff" opacity={0.18} />)}
  </>
);

// wide: the square, the building and the crowd (Dec 21, 1989, around noon)
export const BalconyWide: React.FC = () => (
  <AbsoluteFill style={{ background: "#888" }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <Sky />
      <Facade x0={-60} y0={300} w={1200} h={900} s={1.1}>
        {/* the people on the balcony (tiny at this distance) */}
        <Fig x={430} y={968} h={150}><Elena variant="rally" /></Fig>
        <Fig x={540} y={972} h={168}><Ceausescu variant="rally" /></Fig>
        <Fig x={330} y={966} h={146}><Official seed={0} glasses /></Fig>
        <Fig x={650} y={966} h={146}><Official seed={1} /></Fig>
      </Facade>
      <Mics x={540} y={928} s={0.32} />
      {/* banners hung on the facade */}
      <rect x={170} y={1040} width={140} height={170} fill="#c4161c" stroke={INK} strokeWidth={3} />
      <rect x={770} y={1040} width={140} height={170} fill="#c4161c" stroke={INK} strokeWidth={3} />
      {/* the square: crowd, flags, placards */}
      <rect x={0} y={1200} width={1080} height={720} fill="#5a5650" />
      {Array.from({ length: 5 }, (_, row) => Array.from({ length: 14 }, (_, c) => (
        <Head key={`${row}-${c}`} x={c * 82 - 20 + (row % 2) * 40} y={1240 + row * 120} s={0.7 + row * 0.18} i={row * 14 + c} />
      )))}
      <g transform="translate(90 1150)"><RomaniaFlag w={180} t={0.4} /></g>
      <g transform="translate(850 1170)"><RomaniaFlag w={170} t={1.1} /></g>
      <rect x={430} y={1170} width={130} height={86} fill="#c4161c" stroke={INK} strokeWidth={3} /><path d="M 430 1170 V 1500" stroke="#6b5236" strokeWidth={8} />
      <Placard x={330} y={1360} s={1.0} kind="portrait" rot={-4} />
      <Placard x={700} y={1380} s={1.05} kind="portrait" rot={5} />
      <Placard x={540} y={1520} s={1.3} kind="text" />
      <Placard x={190} y={1600} s={1.2} kind="red" rot={-3} />
      {Array.from({ length: 2 }, (_, row) => Array.from({ length: 8 }, (_, c) => (
        <Head key={`f${row}-${c}`} x={c * 150 - 10 + (row % 2) * 70} y={1700 + row * 140} s={1.7 + row * 0.4} i={c + row * 3 + 5} />
      )))}
    </svg>
  </AbsoluteFill>
);

// close: Ceaușescu at the microphones on the balcony, Elena beside him
export const BalconyClose: React.FC<{ scared?: boolean }> = ({ scared }) => (
  <AbsoluteFill style={{ background: "#888" }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <Sky />
      {/* wall behind them: stone with the tall balcony doors */}
      <rect x={0} y={200} width={1080} height={1300} fill={STONE} />
      {[60, 380, 700].map((x) => <g key={x}><rect x={x} y={360} width={320} height={820} fill="#3e444c" stroke={INK} strokeWidth={5} /><path d={`M ${x + 160} 360 V 1180 M ${x} 700 H ${x + 320}`} stroke="#8a8e94" strokeWidth={6} /><rect x={x - 20} y={330} width={360} height={36} fill={STONE_L} stroke={INK} strokeWidth={4} /></g>)}
      {Array.from({ length: 4 }, (_, i) => <rect key={i} x={20 + i * 320} y={200} width={40} height={1300} fill={STONE_D} opacity={0.5} />)}
      {/* officials in the second row */}
      <Fig x={110} y={1500} h={1000}><Official seed={0} glasses /></Fig>
      <Fig x={970} y={1500} h={1000}><Official seed={1} tone={0.4} /></Fig>
    </svg>
    <AbsoluteFill style={{ background: "rgba(0,0,0,0.25)" }} />
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <Fig x={300} y={1690} h={1150}><Elena variant="rally" mood={scared ? "scared" : "stern"} look={0.6} /></Fig>
      <Fig x={620} y={1640} h={1320}><Ceausescu variant="rally" mood={scared ? "scared" : "stern"} wave={scared ? 0.55 : 0} talk={scared ? 0.25 : 0} /></Fig>
      <Mics x={620} y={1252} s={1.05} />
      {/* parapet */}
      <rect x={-20} y={1250} width={1120} height={60} fill={STONE_L} stroke={INK} strokeWidth={6} />
      <rect x={-20} y={1310} width={1120} height={620} fill={STONE} stroke={INK} strokeWidth={6} />
      <path d="M -20 1340 H 1100" stroke={STONE_L} strokeWidth={8} />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={20 + i * 190} y={1400} width={150} height={440} fill="none" stroke={STONE_D} strokeWidth={6} />)}
    </svg>
  </AbsoluteFill>
);

// the cast, labelled
export const RomaniaSheet: React.FC = () => {
  const items: [React.ReactElement, string][] = [
    [<Ceausescu variant="young" mood="neutral" />, "چائوشسکو جوان"],
    [<Ceausescu variant="leader" mood="neutral" />, "رهبر (دهه‌ی ۷۰)"],
    [<Ceausescu variant="rally" />, "سخنرانی ۱۹۸۹"],
    [<Ceausescu variant="trial" mood="scared" />, "دادگاه"],
    [<Elena variant="leader" mood="neutral" />, "النا"],
    [<Elena variant="rally" />, "النا، سخنرانی"],
  ];
  return (
    <AbsoluteFill style={{ background: "#efe9dc" }}>
      <div style={{ display: "flex", flexWrap: "wrap", padding: 30, gap: 10 }}>
        {items.map(([el, label], i) => (
          <div key={i} style={{ width: 330, display: "flex", flexDirection: "column", alignItems: "center" }}>
            {React.cloneElement(el as React.ReactElement<{ height?: number }>, { height: 760 })}
            <div style={{ fontFamily: FONT_NUM, fontSize: 34, direction: "rtl", color: "#222" }}>{label}</div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", right: 60, bottom: 40 }}><RomaniaFlag w={240} pole={false} /></div>
      <div style={{ position: "absolute", right: 340, bottom: 40 }}><RomaniaFlag w={240} pole={false} hole /></div>
    </AbsoluteFill>
  );
};

// Elena close-ups: the three outfits, big, plus the couple on the balcony
export const ElenaSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "#efe9dc" }}>
    <div style={{ display: "flex", justifyContent: "center", gap: 0, paddingTop: 40 }}>
      {(["leader", "rally", "trial"] as const).map((v) => (
        <div key={v} style={{ width: 360, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Elena variant={v} mood={v === "trial" ? "scared" : v === "leader" ? "neutral" : "stern"} height={900} />
          <div style={{ fontFamily: FONT_NUM, fontSize: 36, direction: "rtl", color: "#222" }}>{v === "leader" ? "النا، رسمی" : v === "rally" ? "سخنرانی ۱۹۸۹" : "دادگاه"}</div>
        </div>
      ))}
    </div>
    <div style={{ position: "absolute", bottom: 40, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "flex-end" }}>
      <Elena variant="rally" height={820} look={0.6} />
      <Ceausescu variant="rally" height={900} />
    </div>
  </AbsoluteFill>
);
