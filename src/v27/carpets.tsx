import React from "react";

// Carpets for V27 (the Shah's gift to the White House, 1977).
//   WashingtonRug — the hand-knotted Isfahan portrait carpet: bust of George Washington and the Presidential Seal,
//                   in purple, red, pink and blue knots (the 1977 wire-photo caption), 120–160 knots/cm², two years on
//                   the loom; now in the Carter Library, Atlanta. The bust follows Gilbert Stuart's portrait type (white
//                   hair rolled over the ears, black coat, white jabot) — the usual source for woven Washington portraits.
//                   Layout (seal above, oval portrait below, Persian floral border) is our reconstruction: no photo of
//                   the rug could be opened from here.
//                   progress 0..1 = how much is woven, from the bottom up (as on a real loom); above it, bare warp.
//   PresSeal      — the Seal of the President of the United States (1960 form, 50 stars).
//   Loom          — a vertical Persian loom (dar-e amudi): two posts, top and bottom beams, warp threads, yarn balls,
//                   the comb (daftin), the cartoon (naqsheh) on squared paper; the rug grows upward.
//   WallTableau   — a modern tableau carpet (a Persian landscape) in a gilt frame, for a living-room wall.
const INK = "#1d1512";
const K = { navy: "#1e2550", blue: "#2f4f9a", sky: "#8fb0d8", purple: "#5a2e6a", plum: "#7a3a6a", red: "#9a1c2c", crimson: "#c4303a", pink: "#e6a6b0", rose: "#f2d2d0", ivory: "#f4ead8", gold: "#c9a040", brown: "#6a3e22", black: "#1a1418" };

// a woven look: a fine grid of knots over everything
const KnotGrid: React.FC<{ id: string; w: number; h: number; s?: number; o?: number }> = ({ id, w, h, s = 6, o = 0.12 }) => (
  <g>
    <defs><pattern id={id} width={s} height={s} patternUnits="userSpaceOnUse"><path d={`M 0 ${s} L ${s} ${s} M ${s} 0 L ${s} ${s}`} stroke="#000" strokeWidth={0.8} /><path d={`M ${s * 0.2} ${s * 0.5} Q ${s * 0.5} ${s * 0.15} ${s * 0.8} ${s * 0.5}`} stroke="#fff" strokeWidth={0.6} fill="none" /></pattern></defs>
    <rect width={w} height={h} fill={`url(#${id})`} opacity={o} />
  </g>
);
const Star: React.FC<{ x: number; y: number; r: number; c?: string }> = ({ x, y, r, c = "#fff" }) => (
  <path transform={`translate(${x} ${y}) scale(${r / 10})`} d="M 0 -10 L 2.4 -3.2 L 9.5 -3.1 L 3.8 1.2 L 5.9 8.1 L 0 4 L -5.9 8.1 L -3.8 1.2 L -9.5 -3.1 L -2.4 -3.2 Z" fill={c} />
);

// ── the Presidential Seal (centre 0,0; radius r) ─────────────────────────────────────────────────────────────────
export const PresSeal: React.FC<{ r?: number; id?: string; woven?: boolean }> = ({ r = 100, id = "ps", woven }) => {
  const s = r / 100;
  return (
    <g transform={`scale(${s})`}>
      <defs><path id={`${id}arc`} d="M -82 0 A 82 82 0 1 1 82 0 A 82 82 0 1 1 -82 0" /></defs>
      <circle r={100} fill={K.gold} stroke={INK} strokeWidth={3} />
      <circle r={96} fill={woven ? K.navy : "#14204a"} />
      <text fontFamily="Oswald, sans-serif" fontWeight={700} fontSize={13.5} fill={K.ivory} letterSpacing={1.6}><textPath href={`#${id}arc`} startOffset="2%">SEAL OF THE PRESIDENT OF THE UNITED STATES</textPath></text>
      <circle r={72} fill={woven ? K.blue : "#1f3a8a"} stroke={K.gold} strokeWidth={2.5} />
      {/* ring of 50 stars */}
      {Array.from({ length: 50 }, (_, i) => { const a = (i / 50) * Math.PI * 2; return <Star key={i} x={Math.cos(a) * 64} y={Math.sin(a) * 64} r={3.2} />; })}
      {/* glory: rays and a cloud arc of 13 stars over the head */}
      {Array.from({ length: 13 }, (_, i) => { const a = Math.PI * (1.15 + (i / 12) * 0.7); return <path key={i} d={`M ${Math.cos(a) * 26} ${-20 + Math.sin(a) * 26} L ${Math.cos(a) * 52} ${-20 + Math.sin(a) * 52}`} stroke="#f0d878" strokeWidth={2} />; })}
      <path d="M -34 -38 Q 0 -62 34 -38" stroke="#f4f4f0" strokeWidth={6} fill="none" strokeLinecap="round" />
      {Array.from({ length: 13 }, (_, i) => <Star key={i} x={-28 + (i % 7) * 9.3 + (i >= 7 ? 4.6 : 0)} y={-40 + (i >= 7 ? 8 : 0)} r={2.6} />)}
      {/* the eagle: wings spread and raised, the primaries fanned out like fingers */}
      {[-1, 1].map((f) => (
        <g key={f} transform={`scale(${f} 1)`}>
          <path d="M 6 -4 C 18 -14 30 -30 44 -42 C 50 -44 54 -40 52 -34 L 58 -38 C 62 -38 64 -34 60 -28 L 64 -30 C 68 -28 68 -22 62 -18 L 64 -18 C 66 -14 62 -8 56 -8 C 48 0 34 8 14 12 Z" fill="#7a5028" stroke={INK} strokeWidth={1.5} strokeLinejoin="round" />
          {[[20, -4, 40, -30], [24, 0, 48, -24], [28, 4, 54, -16]].map(([x0, y0, x1, y1], i) => <path key={i} d={`M ${x0} ${y0} L ${x1} ${y1}`} stroke="#4a3018" strokeWidth={1.2} />)}
          <path d="M 12 -6 C 22 -10 30 -16 36 -22" stroke="#a07040" strokeWidth={3} fill="none" />
        </g>
      ))}
      {/* tail feathers and legs */}
      <path d="M -8 30 L -12 46 L 0 42 L 12 46 L 8 30 Z" fill="#7a5028" stroke={INK} strokeWidth={1.2} />
      <path d="M -10 26 L -14 34 M 10 26 L 14 34" stroke="#e8b830" strokeWidth={3} strokeLinecap="round" />
      <path d="M -10 -14 C -12 -20 -6 -28 2 -26 C 8 -25 10 -20 8 -14 Z" fill="#f4f4f0" stroke={INK} strokeWidth={1.5} />
      <path d="M -10 -22 l -7 3 l 6 2 Z" fill="#e8b830" stroke={INK} strokeWidth={1} />
      <circle cx={-4} cy={-22} r={1.3} fill={INK} />
      {/* the shield on the breast: 13 stripes under a blue chief */}
      <path d="M -14 -10 H 14 V 12 Q 14 26 0 32 Q -14 26 -14 12 Z" fill="#f4f4f0" stroke={INK} strokeWidth={1.5} />
      {Array.from({ length: 7 }, (_, i) => <rect key={i} x={-14 + i * 4.3} y={-2} width={2.2} height={30} fill="#c4161c" />)}
      <rect x={-14} y={-10} width={28} height={8} fill="#1f3a8a" stroke={INK} strokeWidth={1} />
      <path d="M -14 -10 H 14 V 12 Q 14 26 0 32 Q -14 26 -14 12 Z" fill="none" stroke={INK} strokeWidth={1.5} />
      {/* olive branch (left talon) and 13 arrows (right talon) */}
      <path d="M -10 32 C -20 40 -30 42 -40 40" stroke="#4a6a2a" strokeWidth={2} fill="none" />
      {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={-16 - i * 5} cy={36 + (i % 2 ? 4 : -2)} rx={3.6} ry={1.6} fill="#5a8a3a" transform={`rotate(${i % 2 ? 30 : -30} ${-16 - i * 5} ${36 + (i % 2 ? 4 : -2)})`} />)}
      {[0, 1, 2].map((i) => <path key={i} d={`M 10 ${32 + i * 2} L 40 ${28 + i * 5}`} stroke="#c8c0b0" strokeWidth={1.4} />)}
      <path d="M 38 26 l 6 4 l -5 3 M 38 36 l 6 3 l -6 2" fill="none" stroke="#e0e0e0" strokeWidth={1.4} />
      {/* scroll in the beak: E PLURIBUS UNUM */}
      <path d="M -40 -30 Q -24 -36 -16 -26 Q -2 -18 10 -30 Q 24 -40 40 -30" stroke="#f4f4f0" strokeWidth={7} fill="none" />
      <text x={0} y={-28} textAnchor="middle" fontFamily="Oswald, sans-serif" fontWeight={700} fontSize={6} fill={INK}>E PLURIBUS UNUM</text>
    </g>
  );
};

// ── George Washington, bust (Gilbert Stuart type), in a box 300 x 380 centred on 0,0 ─────────────────────────────
export const WashingtonBust: React.FC<{ woven?: boolean }> = ({ woven }) => {
  const SKIN = woven ? "#e8b8a4" : "#ecc0a8", SHADE = woven ? "#c88a80" : "#cc9a84", CHEEK = woven ? "#d0707a" : "#d88070";
  const HAIR = "#ece8e4", HS = woven ? "#b8b0c0" : "#c4bcb4";
  return (
    <g>
      {/* black coat and the white jabot */}
      <path d="M -150 190 C -146 110 -110 80 -60 66 L 60 66 C 110 80 146 110 150 190 Z" fill={K.black} stroke={INK} strokeWidth={3} />
      <path d="M -60 66 C -40 96 -24 120 0 150 C 24 120 40 96 60 66" fill="#2a2228" stroke={INK} strokeWidth={2} />
      <path d="M -30 56 C -40 86 -26 126 0 158 C 26 126 40 86 30 56 Z" fill="#f6f2ec" stroke={INK} strokeWidth={2.5} />
      {[[-18, 80], [14, 90], [-10, 110], [10, 126]].map(([x, y], i) => <path key={i} d={`M ${x - 12} ${y} q 12 10 24 0`} stroke="#c8c0c8" strokeWidth={2} fill="none" />)}
      {/* neck */}
      <path d="M -34 20 L -34 64 L 34 64 L 34 20 Z" fill={SHADE} stroke={INK} strokeWidth={2.5} />
      {/* the hair: powdered white, swept up and back, rolled in big curls over the ears, a queue behind */}
      <path d="M -90 -40 C -98 -120 -50 -168 4 -166 C 60 -164 98 -120 90 -40 C 96 -10 92 16 78 30 L -78 30 C -92 16 -96 -10 -90 -40 Z" fill={HAIR} stroke={INK} strokeWidth={3} />
      {[-1, 1].map((f) => <g key={f}>{[0, 1, 2].map((i) => <ellipse key={i} cx={f * (84 - i * 2)} cy={-30 + i * 22} rx={20} ry={12} fill={HAIR} stroke={HS} strokeWidth={3} />)}</g>)}
      {/* the face: broad, long, heavy lower face (the dentures), strong jaw */}
      <path d="M 0 -132 C 52 -132 76 -92 76 -40 C 76 6 66 40 46 60 C 30 74 14 80 0 80 C -14 80 -30 74 -46 60 C -66 40 -76 6 -76 -40 C -76 -92 -52 -132 0 -132 Z" fill={SKIN} stroke={INK} strokeWidth={3} />
      <path d="M -66 -96 C -40 -126 40 -126 66 -96 C 50 -112 -50 -112 -66 -96 Z" fill={HAIR} />
      <path d="M -76 -60 C -80 -110 -40 -140 0 -140 C 40 -140 80 -110 76 -60 C 66 -100 40 -116 0 -116 C -40 -116 -66 -100 -76 -60 Z" fill={HAIR} stroke={HS} strokeWidth={2} />
      <ellipse cx={-44} cy={-2} rx={20} ry={13} fill={CHEEK} opacity={0.5} />
      <ellipse cx={44} cy={-2} rx={20} ry={13} fill={CHEEK} opacity={0.5} />
      {/* brows, heavy-lidded blue-grey eyes */}
      <path d="M -54 -56 Q -36 -64 -16 -56 M 54 -56 Q 36 -64 16 -56" stroke="#8a7a74" strokeWidth={5} fill="none" strokeLinecap="round" />
      {[-34, 34].map((x) => <g key={x}><ellipse cx={x} cy={-40} rx={13} ry={6} fill="#f6f0ea" stroke={INK} strokeWidth={2} /><circle cx={x} cy={-39} r={4.6} fill="#5a7a9a" /><circle cx={x} cy={-39} r={2} fill={INK} /><path d={`M ${x - 14} -42 Q ${x} -50 ${x + 14} -42`} stroke={INK} strokeWidth={3} fill="none" /><path d={`M ${x - 12} -32 Q ${x} -28 ${x + 12} -32`} stroke={SHADE} strokeWidth={2} fill="none" /></g>)}
      {/* long, straight, slightly fleshy nose */}
      <path d="M -6 -46 C -6 -20 -12 2 -16 12 C -12 22 12 22 16 12 C 12 2 6 -20 6 -46" fill={SKIN} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
      <path d="M -10 18 q 4 -3 7 0 M 3 18 q 4 -3 7 0" stroke={INK} strokeWidth={1.6} fill="none" opacity={0.5} />
      {/* the set mouth: wide, thin, pressed shut; the full area below it */}
      <path d="M -28 38 Q 0 44 28 38" stroke="#9a4a4a" strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M -36 30 Q -32 46 -24 52 M 36 30 Q 32 46 24 52" stroke={SHADE} strokeWidth={2.5} fill="none" />
      <path d="M -18 62 Q 0 70 18 62" stroke={SHADE} strokeWidth={2.5} fill="none" />
    </g>
  );
};

// ── Persian border pieces ────────────────────────────────────────────────────────────────────────────────────────
// shah-abbasi palmette, roughly 40 x 40 centred on 0,0
const Palmette: React.FC<{ c1: string; c2: string; c3: string }> = ({ c1, c2, c3 }) => (
  <g>
    <path d="M 0 -20 C 14 -18 22 -6 18 8 C 14 18 6 20 0 18 C -6 20 -14 18 -18 8 C -22 -6 -14 -18 0 -20 Z" fill={c1} stroke={INK} strokeWidth={1.2} />
    <path d="M 0 -12 C 8 -10 12 -2 10 6 C 6 12 -6 12 -10 6 C -12 -2 -8 -10 0 -12 Z" fill={c2} />
    <circle r={4} fill={c3} />
    {[-1, 1].map((f) => <path key={f} d={`M ${f * 16} -14 q ${f * 8} -6 ${f * 6} 4`} stroke={c2} strokeWidth={2} fill="none" />)}
  </g>
);
const Rosette: React.FC<{ c1: string; c2: string; r?: number }> = ({ c1, c2, r = 9 }) => (
  <g>{Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx={0} cy={-r * 0.7} rx={r * 0.32} ry={r * 0.6} fill={c1} transform={`rotate(${i * 45})`} />)}<circle r={r * 0.36} fill={c2} /></g>
);
// a band along a straight run: a wavy vine (islimi) with palmettes and rosettes alternating
const BorderRun: React.FC<{ len: number; h: number; n: number }> = ({ len, h, n }) => {
  const step = len / n;
  return (
    <g>
      <rect width={len} height={h} fill={K.red} />
      <path d={Array.from({ length: n + 1 }, (_, i) => `${i ? "Q" : "M"} ${i ? `${(i - 0.5) * step} ${i % 2 ? h * 0.15 : h * 0.85} ` : ""}${i * step} ${h / 2}`).join(" ")} stroke={K.gold} strokeWidth={2.5} fill="none" />
      {Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${(i + 0.5) * step} ${h / 2})`}>{i % 2 ? <Rosette c1={K.pink} c2={K.navy} r={h * 0.22} /> : <g transform={`scale(${h / 64})`}><Palmette c1={K.navy} c2={K.sky} c3={K.pink} /></g>}</g>)}
    </g>
  );
};
const Guard: React.FC<{ len: number; h: number; c: string; dot: string }> = ({ len, h, c, dot }) => (
  <g><rect width={len} height={h} fill={c} />{Array.from({ length: Math.floor(len / (h * 1.4)) }, (_, i) => <circle key={i} cx={(i + 0.5) * h * 1.4} cy={h / 2} r={h * 0.22} fill={dot} />)}</g>
);
// draws a rectangular frame of a band by placing runs along the 4 sides (corners drawn by the top/bottom runs)
const Frame: React.FC<{ x: number; y: number; w: number; h: number; t: number; children: (len: number, vertical: boolean) => React.ReactNode }> = ({ x, y, w, h, t, children }) => (
  <g>
    <g transform={`translate(${x} ${y})`}>{children(w, false)}</g>
    <g transform={`translate(${x} ${y + h - t})`}>{children(w, false)}</g>
    <g transform={`translate(${x + t} ${y + t}) rotate(90)`}>{children(h - 2 * t, true)}</g>
    <g transform={`translate(${x + w} ${y + t}) rotate(90)`}>{children(h - 2 * t, true)}</g>
  </g>
);
const Fringe: React.FC<{ x: number; y: number; w: number; len: number; up?: boolean }> = ({ x, y, w, len, up }) => (
  <g stroke="#efe6d2" strokeWidth={2.2}>{Array.from({ length: Math.floor(w / 6) }, (_, i) => <path key={i} d={`M ${x + 3 + i * 6} ${y} l ${Math.sin(i * 1.7) * 2} ${up ? -len : len}`} />)}</g>
);

// ── the Washington carpet ─────────────────────────────────────────────────────────────────────────────────────────
// native size 600 x 900 (without fringe); drawn at width w with its top-left at 0,0
export const WashingtonRug: React.FC<{ w?: number; progress?: number; fringe?: boolean; id?: string }> = ({ w = 600, progress = 1, fringe = true, id = "wr" }) => {
  const W = 600, H = 900;
  const shown = H * Math.max(0, Math.min(1, progress));
  return (
    <g transform={`scale(${w / W})`}>
      <defs>
        <clipPath id={`${id}woven`}><rect x={-10} y={H - shown} width={W + 20} height={shown + 10} /></clipPath>
        <clipPath id={`${id}oval`}><ellipse cx={300} cy={575} rx={168} ry={214} /></clipPath>
        <radialGradient id={`${id}field`} cx="50%" cy="45%" r="65%"><stop offset="0" stopColor={K.ivory} /><stop offset="1" stopColor={K.rose} /></radialGradient>
        <radialGradient id={`${id}bg`} cx="50%" cy="40%" r="70%"><stop offset="0" stopColor="#4a3a7a" /><stop offset="1" stopColor="#24183a" /></radialGradient>
      </defs>
      {/* the warp, visible above the woven part */}
      {progress < 1 && <g stroke="#efe6d2" strokeWidth={1.4} opacity={0.9}>{Array.from({ length: 100 }, (_, i) => <path key={i} d={`M ${3 + i * 6} ${-20} V ${H - shown}`} />)}</g>}
      <g clipPath={`url(#${id}woven)`}>
        <rect width={W} height={H} fill={K.navy} />
        {/* outer guard, main border, inner guard */}
        <Frame x={8} y={8} w={584} h={884} t={14}>{(len) => <Guard len={len} h={14} c={K.navy} dot={K.pink} />}</Frame>
        <Frame x={22} y={22} w={556} h={856} t={58}>{(len) => <BorderRun len={len} h={58} n={Math.round(len / 62)} />}</Frame>
        {[[22, 22], [520, 22], [22, 820], [520, 820]].map(([x, y], i) => <g key={i} transform={`translate(${x + 29} ${y + 29})`}><rect x={-29} y={-29} width={58} height={58} fill={K.red} /><Rosette c1={K.gold} c2={K.crimson} r={20} /></g>)}
        <Frame x={80} y={80} w={440} h={740} t={12}>{(len) => <Guard len={len} h={12} c={K.ivory} dot={K.purple} />}</Frame>
        {/* the field */}
        <rect x={92} y={92} width={416} height={716} fill={`url(#${id}field)`} />
        {/* corner spandrels: quarter medallions in blue and purple arabesque */}
        {[[92, 92, 0], [508, 92, 90], [508, 808, 180], [92, 808, 270]].map(([x, y, r], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="M 0 0 L 110 0 C 104 40 80 70 50 84 C 30 96 12 104 0 110 Z" fill={K.blue} stroke={K.gold} strokeWidth={2} />
            <path d="M 0 0 L 70 0 C 66 28 50 48 0 70 Z" fill={K.plum} />
            <g transform="translate(34 34)"><Rosette c1={K.pink} c2={K.gold} r={12} /></g>
          </g>
        ))}
        {/* small floral sprays scattered on the field */}
        {[[150, 330], [450, 330], [140, 820 - 40], [460, 780], [300, 120]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><Rosette c1={K.pink} c2={K.purple} r={8} /><path d="M -14 10 q 6 -10 14 -4 M 14 10 q -6 -10 -14 -4" stroke="#5a8a6a" strokeWidth={2} fill="none" /></g>)}
        {/* the Presidential Seal at the top */}
        <g transform="translate(300 222)"><PresSeal r={104} id={`${id}seal`} woven /></g>
        {/* the oval portrait medallion: a gold-and-purple chain frame */}
        <ellipse cx={300} cy={575} rx={184} ry={230} fill={K.purple} stroke={K.gold} strokeWidth={4} />
        {Array.from({ length: 36 }, (_, i) => { const a = (i / 36) * Math.PI * 2; return <circle key={i} cx={300 + Math.cos(a) * 176} cy={575 + Math.sin(a) * 222} r={4.5} fill={i % 2 ? K.gold : K.pink} />; })}
        <ellipse cx={300} cy={575} rx={168} ry={214} fill={`url(#${id}bg)`} stroke={K.gold} strokeWidth={3} />
        <g clipPath={`url(#${id}oval)`}><g transform="translate(300 600) scale(1.02)"><WashingtonBust woven /></g></g>
        <KnotGrid id={`${id}knot`} w={W} h={H} s={5} o={0.14} />
        {/* the weaving line */}
        {progress < 1 && <rect x={0} y={H - shown - 3} width={W} height={6} fill="#000" opacity={0.25} />}
      </g>
      {fringe && <g><Fringe x={0} y={H} w={W} len={34} />{progress >= 1 && <Fringe x={0} y={0} w={W} len={34} up />}</g>}
    </g>
  );
};

// ── the vertical loom, with a rug growing on it ─────────────────────────────────────────────────────────────────────
export const Loom: React.FC<{ w?: number; progress?: number; t?: number; children?: React.ReactNode }> = ({ w = 800, progress = 0.5, t = 0, children }) => {
  const W = 800;
  const RW = 520, RX = 140, RY = 140, RH = RW * 1.5;
  return (
    <g transform={`scale(${w / W})`}>
      {/* the posts and beams */}
      {[60, 700].map((x) => <rect key={x} x={x} y={40} width={40} height={1040} fill="#8a5a30" stroke={INK} strokeWidth={4} />)}
      {[[40, 90], [40, 960]].map(([x, y], i) => <rect key={i} x={x} y={y} width={720} height={38} rx={18} fill="#a06a3a" stroke={INK} strokeWidth={4} />)}
      {/* yarn balls hanging from a bar above: the rug's colours */}
      <path d="M 120 60 H 680" stroke="#6a4020" strokeWidth={8} />
      {[K.purple, K.red, K.pink, K.blue, K.navy, K.ivory, K.gold, K.crimson, "#3a2a1a", K.sky].map((c, i) => (
        <g key={i}><path d={`M ${140 + i * 54} 60 V ${100 + (i % 3) * 14}`} stroke={c} strokeWidth={3} /><circle cx={140 + i * 54} cy={110 + (i % 3) * 14} r={16} fill={c} stroke={INK} strokeWidth={2.5} /><path d={`M ${130 + i * 54} ${106 + (i % 3) * 14} q 10 -6 20 4`} stroke="#000" strokeWidth={1.2} opacity={0.3} fill="none" /></g>
      ))}
      {/* the rug on the warp */}
      <g transform={`translate(${RX} ${RY + 10})`}><WashingtonRug w={RW} progress={progress} fringe={false} id="loomrug" /></g>
      {/* the comb (daftin) beating down the newest row */}
      {progress < 1 && (() => {
        const y = RY + 10 + RH * (1 - progress) - 10 + Math.max(0, Math.sin(t * 6)) * -24;
        return <g transform={`translate(${RX + 200} ${y})`}><rect x={0} y={0} width={120} height={26} rx={6} fill="#5a3a1a" stroke={INK} strokeWidth={3} />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${6 + i * 10} 26 v 18`} stroke="#3a2a1a" strokeWidth={3} />)}<rect x={46} y={-60} width={28} height={64} rx={8} fill="#8a5a30" stroke={INK} strokeWidth={3} /></g>;
      })()}
      {/* the cartoon (naqsheh) on squared paper, pinned to the post */}
      <g transform="translate(700 300) rotate(4)">
        <rect x={0} y={0} width={150} height={190} fill="#f6f2e4" stroke={INK} strokeWidth={3} />
        <g stroke="#9ab0c8" strokeWidth={0.8}>{Array.from({ length: 16 }, (_, i) => <path key={i} d={`M ${i * 10} 0 V 190`} />)}{Array.from({ length: 20 }, (_, i) => <path key={i} d={`M 0 ${i * 10} H 150`} />)}</g>
        <g transform="translate(75 70) scale(0.17)"><WashingtonBust woven /></g>
        <g transform="translate(75 150) scale(0.24)"><PresSeal r={100} id="nqseal" woven /></g>
        {Array.from({ length: 30 }, (_, i) => <rect key={i} x={(i * 37) % 150} y={170 + (i % 2) * 10} width={10} height={10} fill={[K.red, K.pink, K.purple, K.blue][i % 4]} opacity={0.7} />)}
      </g>
      {/* the weavers' bench */}
      <rect x={90} y={1000} width={620} height={30} fill="#6a4020" stroke={INK} strokeWidth={4} />
      {children}
    </g>
  );
};

// ── a tableau carpet for a living-room wall (a Persian landscape), in a gilt frame ────────────────────────────────
export const WallTableau: React.FC<{ w?: number; id?: string }> = ({ w = 500, id = "wt" }) => {
  const W = 500, H = 360;
  return (
    <g transform={`scale(${w / W})`}>
      <defs>
        <linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6a9ad0" /><stop offset="1" stopColor="#f0d8b0" /></linearGradient>
        <linearGradient id={`${id}gold`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f0d070" /><stop offset="0.5" stopColor="#b8862a" /><stop offset="1" stopColor="#f0d070" /></linearGradient>
      </defs>
      {/* gilt frame */}
      <rect x={-26} y={-26} width={W + 52} height={H + 52} rx={6} fill={`url(#${id}gold)`} stroke={INK} strokeWidth={4} />
      <rect x={-12} y={-12} width={W + 24} height={H + 24} fill="none" stroke="#8a5a1a" strokeWidth={4} />
      {/* narrow carpet border */}
      <rect width={W} height={H} fill={K.red} />
      {Array.from({ length: 24 }, (_, i) => <circle key={i} cx={10 + i * 20.8} cy={8} r={4} fill={K.gold} />)}
      {Array.from({ length: 24 }, (_, i) => <circle key={i} cx={10 + i * 20.8} cy={H - 8} r={4} fill={K.gold} />)}
      {/* the landscape */}
      <g transform="translate(16 16)">
        <rect width={W - 32} height={H - 32} fill={`url(#${id}sky)`} />
        <path d="M 0 170 L 70 90 L 120 130 L 200 50 L 280 140 L 350 80 L 468 170 L 468 220 L 0 220 Z" fill="#7a8aa8" />
        <path d="M 200 50 L 228 82 L 210 84 L 198 70 L 186 86 L 176 80 Z M 350 80 L 372 98 L 356 100 Z M 70 90 L 88 110 L 72 108 Z" fill="#fff" />
        <rect y={200} width={W - 32} height={60} fill="#4a8ab0" />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${40 + i * 70} ${220 + (i % 2) * 14} h 30`} stroke="#bfe0f0" strokeWidth={3} />)}
        <path d="M 0 250 Q 120 230 240 250 T 468 248 L 468 328 L 0 328 Z" fill="#5a8a3a" />
        {[[40, 290], [80, 280], [400, 284], [440, 292]].map(([x, y], i) => <g key={i}><path d={`M ${x} ${y} C ${x - 12} ${y - 40} ${x - 4} ${y - 90} ${x} ${y - 110} C ${x + 4} ${y - 90} ${x + 12} ${y - 40} ${x} ${y} Z`} fill="#2a5a2a" /></g>)}
        <g transform="translate(300 270)"><rect x={-30} y={-30} width={60} height={34} fill="#e8d8b8" stroke={INK} strokeWidth={2} /><path d="M -36 -30 L 0 -56 L 36 -30 Z" fill="#9a4a2a" /><rect x={-6} y={-16} width={12} height={20} fill="#5a3a1a" /></g>
        {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={130 + (i * 37) % 160} cy={296 + (i % 3) * 8} r={4} fill={i % 2 ? "#f0d8a0" : "#e06a6a"} />)}
        <KnotGrid id={`${id}knot`} w={W - 32} h={H - 32} s={4} o={0.12} />
      </g>
    </g>
  );
};
