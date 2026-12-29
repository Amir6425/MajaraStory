import React from "react";

// Sets and props for V33 (Cambodia 1975–1998), drawn from period photographs: French-colonial Phnom Penh and the art-deco
// Central Market, sugar palms and paddies, the Tuol Sleng school (S-21), T-54s of January 1979, stilt huts in the Dangrek.
export const INK = "#1d1512";
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
type P = { x: number; y: number; s?: number; t?: number };

// sugar palm (Borassus): tall bare trunk, a round crown of fans — the tree of the Cambodian plain
export const Palm: React.FC<P & { h?: number; tone?: string; trunk?: string }> = ({ x, y, h = 520, t = 0, tone = "#3e5a34", trunk = "#5a4838", s = 1 }) => {
  const sw = Math.sin(t * 0.9 + x) * 1.6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M -11 0 Q -4 ${-h / 2} -7 ${-h} L 7 ${-h} Q 10 ${-h / 2} 13 0 Z`} fill={trunk} stroke={INK} strokeWidth={3} />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M -9 ${-40 - (i * h) / 10} h 19`} stroke="#000" strokeWidth={2} opacity={0.25} />)}
      <g transform={`translate(0 ${-h}) rotate(${sw})`}>
        {Array.from({ length: 15 }, (_, i) => { const a = -200 + i * 15.7; return <g key={i} transform={`rotate(${a + Math.sin(t * 1.7 + i) * 2})`}><path d="M 0 0 H 52" stroke={INK} strokeWidth={4} /><path d="M 46 0 L 92 -32 L 86 -18 L 110 -18 L 96 -6 L 116 2 L 96 8 L 106 22 L 86 16 L 88 32 Z" fill={tone} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" /></g>; })}
        <circle r={26} fill={tone} stroke={INK} strokeWidth={3} />{[-14, 0, 14].map((q) => <circle key={q} cx={q} cy={20} r={9} fill="#3a2430" stroke={INK} strokeWidth={2} />)}
      </g>
    </g>
  );
};
// one colonial shop-house (w wide, three storeys): arcade below, shuttered windows, balcony, tiled roof
const House: React.FC<{ x: number; y: number; w: number; h: number; c: string; seed: number; shut?: boolean; lit?: number }> = ({ x, y, w, h, c, seed, shut, lit = 0 }) => {
  const n = Math.max(2, Math.round(w / 90)), g = w / n, f = h / 3.3;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={0} y={-h} width={w} height={h} fill={c} stroke={INK} strokeWidth={4} />
      <rect x={0} y={-h} width={w * 0.14} height={h} fill="#000" opacity={0.1} />
      <path d={`M -10 ${-h} L 14 ${-h - 46} H ${w - 14} L ${w + 10} ${-h} Z`} fill="#9a4a34" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {Array.from({ length: Math.floor(w / 22) }, (_, i) => <path key={i} d={`M ${18 + i * 22} ${-h - 42} L ${10 + i * 22} ${-h - 3}`} stroke="#6a2e20" strokeWidth={2.5} />)}
      {[1, 2].map((r) => Array.from({ length: n }, (_, i) => {
        const cx = g * (i + 0.5), cy = -f * r - f * 0.62, open = !shut && rnd(seed + i * 3 + r) > 0.45;
        return <g key={`${r}${i}`}><path d={`M ${cx - 17} ${cy + 46} V ${cy - 14} Q ${cx} ${cy - 34} ${cx + 17} ${cy - 14} V ${cy + 46} Z`} fill={open ? (lit ? "#ffd890" : "#2e3436") : "#5a7a6a"} stroke={INK} strokeWidth={3} />{open ? <path d={`M ${cx - 17} ${cy - 14} h -13 v 60 h 13 M ${cx + 17} ${cy - 14} h 13 v 60 h -13`} fill="#5a7a6a" stroke={INK} strokeWidth={2.5} /> : <path d={`M ${cx} ${cy - 26} V ${cy + 46} M ${cx - 13} ${cy} h 26 M ${cx - 13} ${cy + 14} h 26 M ${cx - 13} ${cy + 28} h 26`} stroke="#33483e" strokeWidth={2.5} />}</g>;
      }))}
      {[1, 2].map((r) => <g key={r}><rect x={6} y={-f * r - 8} width={w - 12} height={10} fill="#e8dcc0" stroke={INK} strokeWidth={2.5} />{Array.from({ length: Math.floor(w / 13) }, (_, i) => <path key={i} d={`M ${12 + i * 13} ${-f * r - 34} v 26`} stroke="#4a3a2e" strokeWidth={2.5} />)}<path d={`M 6 ${-f * r - 35} H ${w - 6}`} stroke="#4a3a2e" strokeWidth={4} /></g>)}
      {Array.from({ length: n }, (_, i) => <path key={i} d={`M ${g * i + 10} 0 V ${-f * 0.5} Q ${g * (i + 0.5)} ${-f * 0.95} ${g * (i + 1) - 10} ${-f * 0.5} V 0 Z`} fill="#2a2622" stroke={INK} strokeWidth={3} />)}
      {shut && Array.from({ length: n }, (_, i) => <path key={i} d={`M ${g * i + 12} ${-f * 0.45} H ${g * (i + 1) - 12} V 0 H ${g * i + 12} Z`} fill="#6a6a66" stroke={INK} strokeWidth={2} />)}
    </g>
  );
};
export const Street: React.FC<{ y: number; shut?: boolean; dx?: number; market?: boolean; h?: number }> = ({ y, shut, dx = 0, market = true, h = 420 }) => (
  <g transform={`translate(${dx} 0)`}>
    {/* the Central Market's stepped art-deco dome, far off */}
    {market && <g transform={`translate(590 ${y - 10})`}><path d="M -230 0 V -170 H 230 V 0 Z" fill="#dcc070" stroke={INK} strokeWidth={4} />{[[180, 170, 230], [146, 230, 290], [108, 290, 345], [66, 345, 392], [30, 392, 430]].map(([r, a, b], i) => <path key={i} d={`M ${-r} ${-a} L ${-r + 18} ${-b} H ${r - 18} L ${r} ${-a} Z`} fill={i % 2 ? "#e0c678" : "#ead28c"} stroke={INK} strokeWidth={3.5} />)}{Array.from({ length: 11 }, (_, i) => <rect key={i} x={-208 + i * 39} y={-140} width={22} height={110} fill="#6a5a34" />)}<path d="M 0 -430 V -480" stroke={INK} strokeWidth={5} /></g>}
    <House x={-140} y={y + 14} w={300} h={h * 1.12} c="#e2c07a" seed={1} shut={shut} /><House x={160} y={y + 14} w={210} h={h * 0.9} c="#d8a878" seed={7} shut={shut} />
    <House x={800} y={y + 14} w={190} h={h * 0.94} c="#c8c0a0" seed={13} shut={shut} /><House x={990} y={y + 14} w={300} h={h * 1.18} c="#e6cc90" seed={19} shut={shut} />
    {[[10, 142, "CAFÉ"], [265, 114, "LIBRAIRIE"], [895, 119, "CINÉMA"]].map(([sx, f, tx]) => <g key={tx}><rect x={+sx - 66} y={y + 14 - +f + 4} width={132} height={27} fill="#7a2420" stroke={INK} strokeWidth={3} /><text x={+sx} y={y + 14 - +f + 25} textAnchor="middle" fontSize={21} fontWeight={900} fontFamily="Georgia, serif" fill="#f4e6b8">{tx}</text></g>)}
    {[-30, 395, 770, 1120].map((px) => <g key={px}><path d={`M ${px} ${y + 14} V ${y - 330} M ${px - 34} ${y - 312} H ${px + 34}`} stroke="#3a3028" strokeWidth={8} /></g>)}{[0, 1].map((q) => <path key={q} d={`M ${-60 + q * 60} ${y - 316} Q 190 ${y - 270} ${365 + q * 60} ${y - 316} Q 580 ${y - 262} ${740 + q * 60} ${y - 316} Q 950 ${y - 270} ${1090 + q * 60} ${y - 316}`} stroke="#2a221c" strokeWidth={2.5} fill="none" />)}
  </g>
);
export const Road: React.FC<{ y: number; c?: string; dust?: string }> = ({ y, c = "#a08a6a", dust = "#8a7454" }) => (
  <g><rect x={-300} y={y} width={1700} height={1100} fill={c} />{Array.from({ length: 46 }, (_, i) => <ellipse key={i} cx={rnd(i) * 1200 - 60} cy={y + 16 + rnd(i + 40) * 560} rx={18 + rnd(i + 9) * 50} ry={3 + rnd(i + 2) * 4} fill={dust} opacity={0.4} />)}</g>
);
// a Chinese-built army lorry, nose to +x; children ride in the bed (origin = bed floor)
export const Lorry: React.FC<P & { flag?: boolean; children?: React.ReactNode; travel?: number; c?: string }> = ({ x, y, s = 1, t = 0, flag, children, travel = 0, c = "#56603e" }) => {
  const b = Math.sin(t * 9) * 2.5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={20} cy={6} rx={390} ry={20} fill="#000" opacity={0.25} />
      <g transform={`translate(0 ${b})`}>
        <g transform="translate(-150 -112)">{children}</g>
        <path d="M -360 -190 H 60 V -100 H -360 Z" fill={c} stroke={INK} strokeWidth={5} />{[-300, -240, -180, -120, -60, 0].map((q) => <path key={q} d={`M ${q} -188 V -102`} stroke={INK} strokeWidth={3} opacity={0.5} />)}
        <path d="M 74 -290 Q 78 -304 96 -304 H 190 Q 206 -304 214 -288 L 246 -210 H 330 Q 352 -208 354 -186 V -90 H 74 Z" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M 112 -286 H 182 Q 192 -286 198 -274 L 222 -212 H 112 Z" fill="#a8c0c4" stroke={INK} strokeWidth={4} /><path d="M 130 -220 L 164 -282" stroke="#fff" strokeWidth={6} opacity={0.4} />
        <path d="M 104 -200 V -96 M 234 -204 V -96" stroke={INK} strokeWidth={3} opacity={0.6} /><circle cx={340} cy={-160} r={15} fill="#fff2c0" stroke={INK} strokeWidth={4} /><rect x={-366} y={-104} width={730} height={18} fill="#33382a" stroke={INK} strokeWidth={4} />
        {flag && <g transform="translate(66 -300)"><path d="M 0 210 V -130" stroke="#3a2a1a" strokeWidth={7} /><path d={`M 0 -130 Q -50 ${-150 + Math.sin(t * 6) * 10} -100 ${-126} T -190 ${-130 + Math.cos(t * 6) * 8} L -190 -24 Q -150 ${-6 + Math.sin(t * 6) * 8} -100 -22 T 0 -26 Z`} fill="#c0201c" stroke={INK} strokeWidth={4} /><path d="M -128 -56 h 66 M -124 -56 v -16 h 14 v -14 h 9 v -14 h 12 v 14 h 9 v 14 h 14 v 16" fill="#f0c830" stroke="#f0c830" strokeWidth={4} /></g>}
      </g>
      {[-270, -170, 280].map((q) => <g key={q} transform={`translate(${q} -44) rotate(${(travel / (46 * s)) * 57.3})`}><circle r={46} fill="#161412" stroke={INK} strokeWidth={4} /><circle r={22} fill="#6a6e58" stroke={INK} strokeWidth={3} />{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={13 * Math.cos((a * Math.PI) / 180)} cy={13 * Math.sin((a * Math.PI) / 180)} r={3} fill={INK} />)}</g>)}
    </g>
  );
};
// T-54, gun to +x
export const Tank: React.FC<P & { travel?: number }> = ({ x, y, s = 1, t = 0, travel = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={340} ry={18} fill="#000" opacity={0.28} />
    <g transform={`translate(0 ${Math.sin(t * 11) * 1.8})`}>
      <path d="M 110 -232 L 470 -262 L 470 -246 L 110 -206 Z" fill="#4c5a34" stroke={INK} strokeWidth={4} /><rect x={440} y={-268} width={40} height={24} rx={5} fill="#4c5a34" stroke={INK} strokeWidth={4} />
      <path d="M -130 -170 Q -130 -266 -10 -272 Q 120 -272 150 -170 Z" fill="#5a6a3c" stroke={INK} strokeWidth={5} /><rect x={-60} y={-292} width={74} height={22} rx={8} fill="#4c5a34" stroke={INK} strokeWidth={4} />
      <path d="M -30 -214 l 5 -15 l 5 15 h 16 l -13 9 l 5 15 l -13 -9 l -13 9 l 5 -15 l -13 -9 Z" fill="#f0c830" stroke={INK} strokeWidth={2} transform="translate(24 -8) scale(1.2)" />
      <path d="M -310 -120 L -280 -176 H 240 L 320 -120 Z" fill="#5a6a3c" stroke={INK} strokeWidth={5} strokeLinejoin="round" /><rect x={-250} y={-166} width={120} height={24} fill="#4c5a34" stroke={INK} strokeWidth={3} />
    </g>
    <path d="M -300 -128 H 300 Q 346 -112 330 -76 L 286 -20 Q 276 0 250 0 H -250 Q -280 0 -290 -20 L -330 -76 Q -340 -120 -300 -128 Z" fill="#2a2a24" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 26 }, (_, i) => { const q = -270 + ((((i * 22 - travel / s) % 572) + 572) % 572) - 16; return q > -276 && q < 276 ? <path key={i} d={`M ${q} 0 v -9`} stroke="#777264" strokeWidth={9} /> : null; })}
    {[-215, -110, -5, 100, 205].map((q) => <g key={q} transform={`translate(${q} -52) rotate(${(travel / (46 * s)) * 57.3})`}><circle r={45} fill="#4c5a34" stroke={INK} strokeWidth={5} /><circle r={14} fill="#2e361e" /><path d="M 0 -36 V -20 M 0 36 V 20 M -36 0 H -20 M 36 0 H 20" stroke={INK} strokeWidth={5} /></g>)}
  </g>
);
export const Clouds: React.FC<{ t: number; y?: number; c?: string; o?: number }> = ({ t, y = 520, c = "#fff", o = 0.55 }) => <g fill={c} opacity={o}>{[0, 1, 2, 3].map((i) => <path key={i} transform={`translate(${-120 + i * 340 + t * (3 + i)} ${y + (i % 2) * 150 - i * 20}) scale(${0.8 + rnd(i) * 0.6})`} d="M 0 0 C -10 -34 34 -54 60 -34 C 76 -72 140 -66 144 -30 C 180 -40 200 -4 176 6 H 6 C -4 6 -4 2 0 0 Z" />)}</g>;
// flooded paddies between low dykes with rows of shoots, down the frame from y
export const Paddy: React.FC<{ y: number; water?: string; dyke?: string; shoot?: string; t?: number; rows?: number }> = ({ y, water = "#8ab0b0", dyke = "#6a5a3a", shoot = "#6a9a3a", t = 0, rows = 4 }) => (
  <g>
    <rect x={-300} y={y} width={1700} height={1200} fill={water} />
    {Array.from({ length: rows }, (_, r) => { const yy = y + r * r * 34 + r * 46, n = 22 - r * 3, sc = 0.45 + r * 0.32; return <g key={r}><path d={`M -300 ${yy - 5} Q 300 ${yy - 13} 1400 ${yy - 3} V ${yy + 9 + r * 4} H -300 Z`} fill={dyke} />{Array.from({ length: n * 2 }, (_, i) => { const xx = -60 + (i % n) * (1220 / n) + (i >= n ? 30 : 0), y2 = yy + 34 * sc + (i >= n ? 34 * sc : 0); return <path key={i} transform={`translate(${xx} ${y2}) scale(${sc}) rotate(${Math.sin(t * 2 + i) * 3})`} d="M 0 6 Q -4 -18 -15 -30 M 0 6 V -36 M 0 6 Q 5 -16 15 -28" stroke={shoot} strokeWidth={5} fill="none" strokeLinecap="round" />; })}</g>; })}
    {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${rnd(i) * 1080} ${y + 24 + rnd(i + 5) * 420} h ${30 + rnd(i + 7) * 80}`} stroke="#fff" strokeWidth={3} opacity={0.18 + 0.14 * Math.sin(t * 2 + i)} />)}
  </g>
);
export const StiltHut: React.FC<P & { lamp?: number }> = ({ x, y, s = 1, lamp = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-150, -60, 60, 150].map((q) => <rect key={q} x={q - 8} y={-120} width={16} height={122} fill="#4a3626" stroke={INK} strokeWidth={3} />)}
    <path d="M -180 -120 H 180 V -260 H -180 Z" fill="#8a6a42" stroke={INK} strokeWidth={5} />{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${-168 + i * 26} -258 V -122`} stroke="#4a3626" strokeWidth={2.5} opacity={0.7} />)}
    <rect x={-40} y={-236} width={70} height={114} fill={lamp > 0 ? "#ffc860" : "#1a1410"} stroke={INK} strokeWidth={4} opacity={1} />{lamp > 0 && <rect x={-40} y={-236} width={70} height={114} fill="#1a1410" opacity={1 - lamp} />}
    <rect x={80} y={-222} width={56} height={48} fill={lamp > 0 ? "#ffc860" : "#1a1410"} stroke={INK} strokeWidth={4} />{lamp > 0 && <rect x={80} y={-222} width={56} height={48} fill="#1a1410" opacity={1 - lamp} />}
    <path d="M -214 -244 L -110 -372 H 110 L 214 -244 Q 0 -262 -214 -244 Z" fill="#a8884e" stroke={INK} strokeWidth={5} strokeLinejoin="round" />{Array.from({ length: 22 }, (_, i) => <path key={i} d={`M ${-104 + i * 10} -366 L ${-196 + i * 19} -254`} stroke="#6a5028" strokeWidth={2.5} opacity={0.7} />)}
    <path d="M -36 -120 L -66 0 M 26 -120 L -4 0 M -44 -90 h 62 M -52 -60 h 62 M -60 -30 h 62" stroke="#4a3626" strokeWidth={7} />
  </g>
);
// the Tuol Sleng school: three storeys of open galleries; wire = 0..1 of the barbed-wire net drawn over the front
export const School: React.FC<{ y: number; wire?: number; x?: number; s?: number }> = ({ y, wire = 0, x = 540, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-470} y={-560} width={940} height={560} fill="#d8ceb4" stroke={INK} strokeWidth={5} /><path d="M -500 -560 H 500 L 470 -606 H -470 Z" fill="#8a4a38" stroke={INK} strokeWidth={5} />
    {[0, 1, 2].map((r) => { const fy = -r * 186; return <g key={r}><rect x={-450} y={fy - 170} width={900} height={150} fill="#7a7262" /><rect x={-450} y={fy - 170} width={900} height={34} fill="#000" opacity={0.28} />
      {Array.from({ length: 8 }, (_, i) => i % 2 ? <g key={i}><rect x={-432 + i * 112} y={fy - 128} width={78} height={62} fill="#2e2a26" stroke={INK} strokeWidth={3} />{[1, 2, 3].map((q) => <path key={q} d={`M ${-432 + i * 112 + q * 19.5} ${fy - 128} v 62`} stroke="#9a9484" strokeWidth={3} />)}</g> : <rect key={i} x={-424 + i * 112} y={fy - 138} width={56} height={118} fill="#4a5a50" stroke={INK} strokeWidth={3} />)}
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-458 + i * 112} y={fy - 176} width={18} height={176} fill="#e4dac0" stroke={INK} strokeWidth={3} />)}
      {r > 0 && <g><rect x={-458} y={fy - 60} width={916} height={12} fill="#e4dac0" stroke={INK} strokeWidth={3} />{Array.from({ length: 42 }, (_, i) => <path key={i} d={`M ${-446 + i * 21.5} ${fy - 48} v 44`} stroke="#b8ac90" strokeWidth={5} />)}</g>}<rect x={-462} y={fy - 12} width={924} height={14} fill="#c4b898" stroke={INK} strokeWidth={3} /></g>; })}
    {wire > 0 && <g><defs><clipPath id="v33wire"><rect x={-480} y={-570} width={960 * wire} height={580} /></clipPath></defs><g clipPath="url(#v33wire)" stroke="#1e1c1a" strokeWidth={3.5} fill="none">{Array.from({ length: 17 }, (_, i) => <path key={i} d={`M ${-470 + i * 59} -556 L ${-440 + i * 59} -4 M ${-440 + i * 59} -556 L ${-470 + i * 59} -4`} />)}{Array.from({ length: 11 }, (_, i) => <path key={i} d={`M -470 ${-548 + i * 54} H 470`} />)}{Array.from({ length: 90 }, (_, i) => <path key={i} d={`M ${-460 + rnd(i) * 920} ${-548 + Math.floor(rnd(i + 90) * 11) * 54} m -8 -8 l 16 16 m 0 -16 l -16 16`} strokeWidth={2.5} />)}</g></g>}
  </g>
);
// a pair of round 1970s spectacles, centre 0,0, ≈ 400 wide at s = 1; crack 0..1 = star cracks in the lenses
export const Specs: React.FC<{ x: number; y: number; s?: number; rot?: number; crack?: number; o?: number }> = ({ x, y, s = 1, rot = 0, crack = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o} strokeLinecap="round">
    <g fill="#e4f2f8" fillOpacity={0.35} stroke="#17120e" strokeWidth={20}><circle cx={-105} r={82} /><circle cx={105} r={82} /></g>
    <path d="M -25 -16 Q 0 -40 25 -16 M -187 -20 L -214 -34 M 187 -20 L 214 -34" stroke="#17120e" strokeWidth={18} fill="none" /><path d="M -150 -32 L -112 -64 M 60 -32 L 98 -64" stroke="#fff" strokeWidth={12} opacity={0.7} />
    {crack > 0 && [-105, 105].map((c, k) => <g key={c} transform={`translate(${c + (k ? -12 : 16)} ${k ? 14 : -10})`} stroke="#fff" strokeWidth={5} fill="none">{Array.from({ length: 9 }, (_, i) => { const a = i * 0.7 + k, L = 66 * crack * (0.65 + rnd(i + k * 9) * 0.35); return <path key={i} d={`M 0 0 L ${Math.cos(a + 0.14) * L * 0.5} ${Math.sin(a + 0.14) * L * 0.5} L ${Math.cos(a) * L} ${Math.sin(a) * L}`} />; })}<path d="M 22 -8 L 12 20 L -16 18 L -22 -10 L 0 -24 Z" opacity={crack} strokeWidth={3} /></g>)}
  </g>
);
// an open palm, fingers up; worked = calluses, cuts, dirt
export const Palm5: React.FC<{ x: number; y: number; s?: number; rot?: number; flip?: boolean; skin: string; sleeve: string; worked?: boolean; open?: number }> = ({ x, y, s = 1, rot = 0, flip, skin, sleeve, worked, open = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">
    <path d="M -62 150 L -100 900 H 100 L 62 150 Z" fill={sleeve} stroke={INK} strokeWidth={7} />
    <path d="M -54 110 V 170 H 54 V 110 Z" fill={skin} stroke={INK} strokeWidth={7} />
    {[[-58, -52, 108, -9], [-20, -66, 128, -3], [19, -62, 118, 3], [55, -42, 92, 10]].map(([a, b, l0, r0], i) => [a, b, l0 * open, r0 * (0.4 + 0.6 * open)]).map(([a, b, l, r], i) => <g key={i} transform={`translate(${a} ${b}) rotate(${r})`}><rect x={-18} y={-l} width={36} height={l + 40} rx={18} fill={skin} stroke={INK} strokeWidth={7} /><path d={`M -10 ${-l * 0.32} q 10 6 20 0 M -10 ${-l * 0.66} q 10 6 20 0`} stroke="#5a3420" strokeWidth={3.5} fill="none" opacity={0.6} /></g>)}
    <path d="M -78 -56 C -90 20 -86 90 -56 136 H 54 C 74 110 84 60 78 -44 Q 40 -76 0 -76 Q -50 -76 -78 -56 Z" fill={skin} stroke={INK} strokeWidth={7} /><path d="M -74 -54 Q 0 -70 74 -44 L 72 -20 H -76 Z" fill={skin} />
    <path d="M 62 92 C 100 76 128 24 140 -14 C 148 -40 118 -52 106 -28 C 96 -4 84 14 68 26 Z" fill={skin} stroke={INK} strokeWidth={7} /><path d="M 40 110 Q 62 70 72 24 L 84 34 L 66 92 Z" fill={skin} />
    <path d="M 60 -2 Q 10 10 -20 100 M 66 -22 Q 0 -26 -66 18 M 40 -44 Q -20 -56 -70 -18" stroke="#5a3420" strokeWidth={5} fill="none" opacity={0.65} strokeLinecap="round" />
    {worked && <g>{[[-54, -44], [-18, -52], [20, -50], [54, -34]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={15} ry={11} fill="#d8a878" stroke="#7a4a2a" strokeWidth={3} />)}<path d="M -40 40 l 30 18 M 10 70 l 26 -8 M -20 -120 l 10 12" stroke="#8a2a1a" strokeWidth={5} /><path d="M -70 60 Q -40 90 -50 130 M 30 100 Q 50 90 60 60" stroke="#3a2a1a" strokeWidth={12} opacity={0.25} fill="none" /></g>}
  </g>
);
export const Book: React.FC<{ x: number; y: number; s?: number; rot?: number; open?: boolean; c?: string }> = ({ x, y, s = 1, rot = 0, open, c = "#7a2a2a" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} strokeLinejoin="round">{open
    ? <g><path d="M -122 -72 L 0 -58 L 122 -72 V 72 L 0 86 L -122 72 Z" fill={c} stroke={INK} strokeWidth={5} /><path d="M 0 -62 Q -56 -92 -112 -78 V 62 Q -56 50 0 76 Q 56 50 112 62 V -78 Q 56 -92 0 -62 Z" fill="#f4eedc" stroke={INK} strokeWidth={5} /><path d="M 0 -62 V 76" stroke={INK} strokeWidth={4} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M -98 ${-56 + i * 19} q 42 -8 84 8 M 98 ${-56 + i * 19} q -42 -8 -84 8`} stroke="#6a6254" strokeWidth={4} fill="none" />)}</g>
    : <g><rect x={-46} y={-62} width={92} height={124} rx={5} fill={c} stroke={INK} strokeWidth={5} /><path d="M 38 -58 V 58" stroke="#f0e8d0" strokeWidth={8} /><path d="M -28 -34 H 22 M -28 -20 H 10" stroke="#e8c868" strokeWidth={6} /></g>}</g>
);
export const Note: React.FC<{ x: number; y: number; rot: number; s?: number; sq?: number }> = ({ x, y, rot, s = 1, sq = 1 }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s} ${s * sq})`}><rect x={-58} y={-28} width={116} height={56} rx={3} fill="#a8b88a" stroke={INK} strokeWidth={3} /><rect x={-50} y={-21} width={100} height={42} fill="none" stroke="#5a6a4a" strokeWidth={3} /><circle r={16} fill="#d8dcb8" stroke="#5a6a4a" strokeWidth={3} /><path d="M -5 8 L 0 -10 L 5 8 Z" fill="#5a6a4a" /></g>;
export const Typewriter: React.FC<P & { sheet?: number }> = ({ x, y, s = 1, sheet = 0.5, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><g transform={`translate(${Math.sin(t * 2.2) * 14} 0)`}><rect x={-62} y={-104 - 110 * sheet} width={124} height={124 + 100 * sheet} fill="#f4efe0" stroke={INK} strokeWidth={4} />{Array.from({ length: Math.floor(8 * sheet) }, (_, i) => <path key={i} d={`M -48 ${-88 - 110 * sheet + i * 20} h ${70 + rnd(i) * 26}`} stroke="#4a443a" strokeWidth={5} />)}<rect x={-104} y={-112} width={208} height={24} rx={12} fill="#1e1e20" stroke={INK} strokeWidth={4} /></g><path d="M -92 -92 H 92 L 122 0 H -122 Z" fill="#33383a" stroke={INK} strokeWidth={5} />{[0, 1, 2].map((r) => Array.from({ length: 8 }, (_, i) => <circle key={`${r}${i}`} cx={-77 + i * 22 - r * 4 + 4} cy={-50 + r * 18 + (Math.floor(t * 9) % 8 === i && r === Math.floor(t * 5) % 3 ? 4 : 0)} r={7.5} fill="#e8e4d8" stroke={INK} strokeWidth={2} />))}</g>
);
export const Bundle: React.FC<{ c?: string }> = ({ c = "#c87a4a" }) => <g><path d="M -30 10 Q -44 -26 0 -34 Q 44 -26 32 12 Q 26 46 0 46 Q -30 46 -30 10 Z" fill={c} stroke={INK} strokeWidth={4} transform="translate(0 40)" /><path d="M -12 10 Q 0 -8 12 10 M -20 60 Q 0 72 22 58" stroke={INK} strokeWidth={4} fill="none" /></g>;
export const Suitcase: React.FC<{ c?: string }> = ({ c = "#7a4a2a" }) => <g><path d="M -14 22 V 10 H 14 V 22" stroke={INK} strokeWidth={6} fill="none" /><rect x={-48} y={22} width={96} height={68} rx={6} fill={c} stroke={INK} strokeWidth={4} /><path d="M -30 22 V 90 M 30 22 V 90" stroke="#3a2214" strokeWidth={6} /></g>;
export const Hoe: React.FC<{ rot?: number; l?: number }> = ({ rot = 0, l = 330 }) => <g transform={`rotate(${rot})`}><path d={`M 0 90 V ${90 - l}`} stroke={INK} strokeWidth={15} strokeLinecap="round" /><path d={`M 0 90 V ${90 - l}`} stroke="#8a6238" strokeWidth={9} strokeLinecap="round" /><path d={`M -8 ${94 - l} H 62 L 76 ${126 - l} L 52 ${116 - l} H -8 Z`} fill="#6a6e72" stroke={INK} strokeWidth={4} strokeLinejoin="round" /></g>;
// a simplified outline of Cambodia, ≈ 760 x 640, centre 0,0
export const KH_PATH = "M -330 -120 L -300 -200 L -210 -258 L -120 -262 L -30 -250 L 30 -270 L 92 -222 L 130 -262 L 210 -258 L 262 -300 L 330 -286 L 318 -190 L 342 -90 L 326 20 L 250 60 L 196 92 L 150 96 L 168 160 L 96 182 L 60 238 L 10 246 L -46 300 L -92 282 L -120 296 L -150 230 L -186 206 L -190 130 L -238 176 L -262 96 L -282 20 L -322 -40 Z";
export const Jungle: React.FC<{ y: number; t: number; c1?: string; c2?: string; c3?: string }> = ({ y, t, c1 = "#2a4430", c2 = "#1e3626", c3 = "#142a1c" }) => (
  <g>{[[c1, -330, 0.9], [c2, -160, 1.1], [c3, 0, 1.35]].map(([c, dy, s], r) => <g key={r}>{Array.from({ length: 9 }, (_, i) => { const xx = -60 + i * 150 + (r % 2) * 70, hh = (300 + rnd(i + r * 11) * 200) * (s as number); return <g key={i} transform={`translate(${xx} ${y + (dy as number)}) rotate(${Math.sin(t * 0.8 + i + r) * 0.8})`}><path d={`M -10 0 L -5 ${-hh} H 6 L 12 0 Z`} fill="#1a1a14" />{Array.from({ length: 6 }, (_, k) => <ellipse key={k} cx={(rnd(i * 7 + k + r) - 0.5) * 170} cy={-hh + (rnd(i * 3 + k) - 0.3) * 150} rx={72 + rnd(k + i) * 34} ry={52 + rnd(k) * 24} fill={c as string} />)}</g>; })}<rect x={-200} y={y + (dy as number) - 70} width={1500} height={400} fill={c as string} /></g>)}
    {Array.from({ length: 12 }, (_, i) => <g key={i} transform={`translate(${-20 + i * 100} ${y + 70})`}>{[-60, -30, 0, 30, 60].map((a) => <path key={a} transform={`rotate(${a + Math.sin(t * 1.4 + i) * 3})`} d="M 0 0 Q -20 -70 0 -150 Q 20 -70 0 0 Z" fill={i % 2 ? "#24482c" : "#1c3c26"} stroke="#0e2014" strokeWidth={2.5} />)}</g>)}
  </g>
);

// a pushed or parked bicycle, front wheel to +x (ground at y); travel turns the wheels; load = bundles tied on
export const Bike: React.FC<P & { travel?: number; load?: boolean; c?: string }> = ({ x, y, s = 1, travel = 0, load, c = "#2a5a6a" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinecap="round" fill="none">
    <ellipse cx={0} cy={4} rx={170} ry={10} fill="#000" opacity={0.2} />
    {[-92, 92].map((q) => <g key={q} transform={`translate(${q} -60) rotate(${(travel / (60 * s)) * 57.3})`}><circle r={58} stroke={INK} strokeWidth={9} />{[0, 30, 60, 90, 120, 150].map((a) => <path key={a} transform={`rotate(${a})`} d="M -56 0 H 56" stroke="#8a8a88" strokeWidth={2} />)}<circle r={7} fill={INK} /></g>)}
    <path d="M -92 -60 L -44 -150 L 58 -150 L -8 -58 Z M -44 -150 L -8 -58 H -92 M 92 -60 L 56 -172" stroke={INK} strokeWidth={13} strokeLinejoin="round" /><path d="M -92 -60 L -44 -150 L 58 -150 L -8 -58 Z M -44 -150 L -8 -58 H -92 M 92 -60 L 56 -172" stroke={c} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -50 -158 L -54 -172 M -76 -176 Q -50 -186 -24 -172" stroke={INK} strokeWidth={12} /><path d="M 56 -172 L 52 -192 Q 30 -198 22 -186" stroke={INK} strokeWidth={8} /><circle cx={-8} cy={-58} r={13} fill="#777" stroke={INK} strokeWidth={4} />
    {load && <g strokeWidth={4} stroke={INK}><path d="M -150 -128 H -60" strokeWidth={8} /><path d="M -152 -132 Q -168 -188 -110 -194 Q -58 -190 -66 -132 Z" fill="#b86a4a" /><path d="M -140 -192 Q -146 -232 -104 -234 Q -70 -230 -78 -192 Z" fill="#7a8a5a" /><path d="M -112 -234 V -130 M -158 -160 H -62" strokeWidth={3} /></g>}
  </g>
);
// foreground palm fronds hanging in from a top corner, out of the lens's focus
export const Fronds: React.FC<{ t: number; right?: boolean; y?: number; c?: string }> = ({ t, right, y = 0, c = "#16301e" }) => (
  <g transform={`translate(${right ? 1100 : -20} ${y}) scale(${right ? -1 : 1} 1)`} opacity={0.94}>{[8, 32, 56, 80].map((a, i) => <g key={a} transform={`rotate(${a + Math.sin(t * 1.1 + i) * 2.2})`}><path d="M 0 0 Q 190 -26 390 34" stroke={c} strokeWidth={9} fill="none" />{Array.from({ length: 13 }, (_, k) => { const u = 60 + k * 26, v = -14 + k * k * 0.32; return <g key={k}><path d={`M ${u} ${v} q 40 -46 86 -52 q -30 34 -72 58 Z M ${u} ${v} q 44 40 90 40 q -36 -30 -78 -46 Z`} fill={c} /></g>; })}</g>)}</g>
);
export const Birds: React.FC<{ t: number; y?: number; c?: string }> = ({ t, y = 560, c = "#2a2a30" }) => <g stroke={c} strokeWidth={5} fill="none" strokeLinecap="round">{[0, 1, 2, 3, 4].map((i) => { const f = Math.sin(t * 9 + i * 1.7) * 9; return <path key={i} transform={`translate(${180 + i * 46 + t * 34 % 700} ${y - Math.abs(i - 2) * -22 - i * 8}) scale(0.8)`} d={`M -22 ${-f} Q -10 -9 0 0 Q 10 -9 22 ${-f}`} />; })}</g>;
export const Shaft: React.FC<{ d: string; o?: number }> = ({ d, o = 0.16 }) => <path d={d} fill="#fff4c8" opacity={o} />;
// the big foot in a car-tyre sandal that comes down in the hook (sole on y = 0, toes to -x)
export const Stomp: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round"><path d="M 24 -190 L 60 -1500 H 420 L 210 -190 Z" fill="#17151a" stroke={INK} strokeWidth={9} /><path d="M 60 -230 L 100 -1500 H 200 L 120 -230 Z" fill="#fff" opacity={0.05} /><path d="M 48 -200 H 186 L 196 -110 Q 214 -44 196 -20 H -206 Q -236 -30 -222 -58 Q -150 -92 -60 -112 Q 24 -134 48 -200 Z" fill="#a8744c" stroke={INK} strokeWidth={9} /><path d="M 186 -196 L 196 -110 Q 214 -44 196 -20 H 60 Q 150 -60 150 -196 Z" fill="#5a3420" opacity={0.25} /><path d="M -190 -66 q 12 14 4 32 M -150 -80 q 14 18 6 44 M -112 -92 q 14 22 6 54" stroke={INK} strokeWidth={5} fill="none" opacity={0.7} />
    <path d="M -110 -94 L 30 -26 M 44 -150 L -60 -26 M 50 -120 Q 130 -80 200 -100" stroke="#0e0c0a" strokeWidth={26} fill="none" /><path d="M -240 -28 H 214 V 4 Q 0 16 -230 2 Z" fill="#141210" stroke={INK} strokeWidth={6} />{Array.from({ length: 17 }, (_, i) => <path key={i} d={`M ${-220 + i * 26} -12 l 10 14`} stroke="#4a4640" strokeWidth={5} />)}</g>
);
export const Phone: React.FC<{ on?: number }> = ({ on = 1 }) => <g transform="translate(0 -26)"><rect x={-22} y={-42} width={44} height={82} rx={8} fill="#16161a" stroke={INK} strokeWidth={4} /><circle cx={-10} cy={-30} r={5} fill="#3a3a44" /><circle cx={-10} cy={-17} r={5} fill="#3a3a44" /><rect x={-32} y={-52} width={64} height={102} rx={14} fill="#a8d8ff" opacity={0.16 * on} /></g>;
