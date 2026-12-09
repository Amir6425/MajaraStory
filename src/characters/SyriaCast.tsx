import React from "react";

// Cast for the Assad video. Same 400x800 box as the other rigs (feet at y≈766); all take blink/talk/look/wave/height.
//   Bashar  — Bashar al-Assad: very tall and thin, long neck, long narrow face with a small receding chin, high
//             forehead with a receding hairline combed back, thin trimmed moustache, light blue-grey eyes, ears that
//             stand out a little. variant "doctor" (London ophthalmologist, 1990s: white coat, stethoscope),
//             "young" (new president, 2000: navy suit, dark hair), "power" (2011–2024: charcoal suit, grey temples).
//   Hafez   — Hafez al-Assad (ruled 1971–2000): huge domed forehead, hair combed back, long heavy lower face,
//             pencil moustache, heavy-lidded eyes, dark suit.
//   Basil   — Basil al-Assad (heir, killed in a car crash, 1994): athletic, short black hair, full trimmed beard,
//             camouflage uniform, aviator sunglasses (glasses), optional peaked cap.
//   Sharaa  — Ahmed al-Sharaa (Abu Mohammad al-Julani), leader of the 2024 offensive: neat full black beard, short
//             hair with a side part, strong brows; variant "fighter" (olive fatigues, Dec 2024) or "suit" (2025).
//   Fighter — an opposition fighter of Dec 2024: camo, the revolution flag on the arm; gear = "band" (flag headband),
//             "cap", "keffiyeh" (red-white headscarf) or "mask" (black balaclava); tone 0..1; rifle; wave = V-sign.
//   Putin   — Vladimir Putin: thin light hair combed to the side, receding, pale skin, narrow light-blue eyes with
//             heavy lids, wide cheekbones, thin lips, dark suit and burgundy tie. Short: use a smaller height.
//   SyriaFlag — "baath" (red-white-black, two green stars: the Assad-era flag) or "revolution" (green-white-black,
//               three red stars: the opposition's flag, official since Dec 2024). RussiaFlag, IranFlag.

const INK = "#1d1512";
const LINE = 6;
type Base = { blink?: number; talk?: number; look?: number; wave?: number; height?: number };
type Mood = "neutral" | "smile" | "stern" | "scared";
const cl = (v: number) => Math.min(1, Math.max(0, v));

// shared pieces ------------------------------------------------------------------------------------------------
const Eyes: React.FC<{ open: number; px: number; iris: string; y?: number; dx?: number; rx?: number; lid?: number; bags?: boolean; mood?: Mood }> = ({ open, px, iris, y = 262, dx = 40, rx = 15, lid = 0, bags, mood = "neutral" }) => (
  <g>
    {[200 - dx, 200 + dx].map((x, i) => {
      const f = i ? 1 : -1;
      const o = mood === "scared" ? open * 1.2 : open;
      return o > 2 ? (
        <g key={x}>
          <ellipse cx={x} cy={y} rx={rx} ry={o * 0.55} fill="#f8f2e8" stroke={INK} strokeWidth={3} />
          <circle cx={x + px} cy={y + 0.5} r={Math.min(6.8, o * 0.55)} fill={iris} />
          <circle cx={x + px} cy={y + 0.5} r={Math.min(3, o * 0.25)} fill="#120c0a" />
          <circle cx={x + px + 2.4} cy={y - 2.6} r={1.9} fill="#fff" />
          {/* upper lid; a heavy lid covers the top of the eye */}
          <path d={`M ${x - rx - 2} ${y} Q ${x} ${y - 2 - o * 0.8} ${x + rx + 2} ${y}`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          {lid > 0 && <path d={`M ${x - rx - 1} ${y - 1} Q ${x} ${y - 2 - o * 0.8} ${x + rx + 1} ${y - 1} Q ${x} ${y - o * 0.8 + lid * 6} ${x - rx - 1} ${y - 1} Z`} fill="#000" opacity={0.18} />}
          <path d={`M ${x - rx - 4} ${y - 9 - o * 0.4} Q ${x - f * 2} ${y - 13 - o * 0.6} ${x + rx + 4} ${y - 8 - o * 0.4}`} fill="none" stroke={INK} strokeWidth={2} opacity={0.35} strokeLinecap="round" />
          {bags && <path d={`M ${x - rx + 1} ${y + 9} Q ${x} ${y + 15} ${x + rx - 1} ${y + 9}`} fill="none" stroke={INK} strokeWidth={2.2} opacity={0.45} strokeLinecap="round" />}
        </g>
      ) : (
        <path key={x} d={`M ${x - rx} ${y} Q ${x} ${y + 5} ${x + rx} ${y}`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      );
    })}
  </g>
);
const Brow: React.FC<{ color: string; y: number; dx?: number; w?: number; tilt?: number; len?: number; arch?: number }> = ({ color, y, dx = 40, w = 8, tilt = 0, len = 25, arch = 7 }) => (
  <g stroke={color} strokeWidth={w} strokeLinecap="round" fill="none">
    <path d={`M ${200 - dx - len} ${y + 5} Q ${200 - dx} ${y - arch} ${200 - dx + len - 2} ${y + tilt}`} />
    <path d={`M ${200 + dx + len} ${y + 5} Q ${200 + dx} ${y - arch} ${200 + dx - len + 2} ${y + tilt}`} />
  </g>
);
const Mouth: React.FC<{ m: number; y: number; w?: number; mood?: Mood; lip?: string }> = ({ m, y, w = 20, mood = "neutral", lip = "#b46a5a" }) => m > 0.05 ? (
  <g>
    <ellipse cx={200} cy={y + m * 4} rx={w * 0.8} ry={3 + m * 11} fill="#4a1914" stroke={INK} strokeWidth={3.5} />
    {m > 0.4 && <path d={`M ${200 - w * 0.5} ${y + m * 4 - 2 - m * 8} h ${w}`} stroke="#fff" strokeWidth={4} opacity={0.9} />}
  </g>
) : mood === "smile" ? (
  <g>
    <path d={`M ${200 - w - 4} ${y - 4} Q 200 ${y + 16} ${200 + w + 4} ${y - 4} Q 200 ${y + 6} ${200 - w - 4} ${y - 4} Z`} fill="#fff" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
  </g>
) : mood === "scared" ? (
  <path d={`M ${200 - w} ${y + 4} Q 200 ${y - 6} ${200 + w} ${y + 4}`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
) : (
  <g>
    <path d={`M ${200 - w} ${y} Q 200 ${y + (mood === "stern" ? 1 : 5)} ${200 + w} ${y}`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
    <path d={`M ${200 - w * 0.6} ${y + 9} Q 200 ${y + 13} ${200 + w * 0.6} ${y + 9}`} stroke={lip} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.6} />
  </g>
);
const Blush: React.FC<{ y?: number; dx?: number; o?: number }> = ({ y = 312, dx = 58, o = 0.22 }) => (
  <g fill="#e07a68" opacity={o}><ellipse cx={200 - dx} cy={y} rx={22} ry={12} /><ellipse cx={200 + dx} cy={y} rx={22} ry={12} /></g>
);
const Legs: React.FC<{ color: string; shoe?: string; slim?: boolean }> = ({ color, shoe = "#121212", slim }) => (
  <g>
    <path d={`M ${slim ? 178 : 172} 650 L ${slim ? 172 : 166} 760 M ${slim ? 222 : 228} 650 L ${slim ? 228 : 234} 760`} stroke={color} strokeWidth={slim ? 20 : 23} strokeLinecap="round" />
    <path d={`M ${slim ? 178 : 172} 650 L ${slim ? 172 : 166} 760 M ${slim ? 222 : 228} 650 L ${slim ? 228 : 234} 760`} stroke={INK} strokeWidth={2} strokeLinecap="round" opacity={0.25} />
    <g fill={shoe} stroke={INK} strokeWidth={2}><ellipse cx={slim ? 162 : 156} cy={766} rx={24} ry={10} /><ellipse cx={slim ? 240 : 246} cy={766} rx={24} ry={10} /></g>
  </g>
);
const torsoPath = (slim?: boolean, broad?: boolean) => slim
  ? "M 200 398 C 278 398 296 480 292 566 C 288 640 256 676 200 676 C 144 676 112 640 108 566 C 104 480 122 398 200 398 Z"
  : broad
    ? "M 200 396 C 300 396 320 482 314 566 C 310 640 268 678 200 678 C 132 678 90 640 86 566 C 80 482 100 396 200 396 Z"
    : "M 200 398 C 292 398 312 482 308 566 C 304 640 264 676 200 676 C 136 676 96 640 92 566 C 88 482 108 398 200 398 Z";
const Arms: React.FC<{ color: string; skin: string; wave: number; vSign?: boolean; slim?: boolean; cuff?: string }> = ({ color, skin, wave, vSign, slim, cuff }) => {
  const L = slim ? 112 : 104, R = slim ? 288 : 296;
  return (
    <g>
      <path d={`M ${R} 470 Q ${R + 24} 540 ${R + 14} 612`} stroke={color} strokeWidth={slim ? 23 : 26} fill="none" strokeLinecap="round" />
      <path d={`M ${R} 470 Q ${R + 24} 540 ${R + 14} 612`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.45} />
      {cuff && <path d={`M ${R + 6} 600 L ${R + 24} 602`} stroke={cuff} strokeWidth={6} />}
      <circle cx={R + 14} cy={618} r={13} fill={skin} stroke={INK} strokeWidth={4} />
      <g transform={`rotate(${wave * 150} ${L} 470)`}>
        <path d={`M ${L} 470 Q ${L - 26} 540 ${L - 16} 612`} stroke={color} strokeWidth={slim ? 23 : 26} fill="none" strokeLinecap="round" />
        <path d={`M ${L} 470 Q ${L - 26} 540 ${L - 16} 612`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.45} />
        {cuff && <path d={`M ${L - 24} 602 L ${L - 6} 600`} stroke={cuff} strokeWidth={6} />}
        <circle cx={L - 16} cy={618} r={13} fill={skin} stroke={INK} strokeWidth={4} />
        {vSign && wave > 0.5 && <path d={`M ${L - 22} 628 L ${L - 30} 662 M ${L - 10} 628 L ${L} 662`} stroke={skin} strokeWidth={9} strokeLinecap="round" />}
      </g>
    </g>
  );
};
// a suit jacket over a shirt and tie
const Suit: React.FC<{ jacket: string; lapel: string; tie: string; shirt?: string; slim?: boolean; broad?: boolean; tieless?: boolean; pin?: boolean }> = ({ jacket, lapel, tie, shirt = "#f4f4f0", slim, broad, tieless, pin }) => (
  <g>
    <path d={torsoPath(slim, broad)} fill={jacket} stroke={INK} strokeWidth={LINE} />
    <path d="M 170 402 L 200 500 L 230 402 Z" fill={shirt} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    {!tieless ? (
      <g>
        <path d="M 191 412 L 209 412 L 204 426 L 196 426 Z" fill={tie} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <path d="M 196 426 L 204 426 L 212 500 L 200 516 L 188 500 Z" fill={tie} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <path d="M 194 450 L 206 444 M 192 470 L 208 464 M 191 490 L 209 484" stroke="#000" strokeWidth={2} opacity={0.18} />
      </g>
    ) : (
      <path d="M 186 404 L 200 430 L 214 404" fill="none" stroke={INK} strokeWidth={3} />
    )}
    <path d="M 166 402 L 150 470 L 182 458 L 200 528 Z" fill={lapel} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M 234 402 L 250 470 L 218 458 L 200 528 Z" fill={lapel} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M 200 528 L 200 670" stroke={INK} strokeWidth={3} opacity={0.5} />
    {[560, 610].map((y) => <circle key={y} cx={208} cy={y} r={5} fill="#111" />)}
    <path d="M 238 488 L 268 486" stroke={INK} strokeWidth={3} opacity={0.6} />
    <path d="M 242 486 L 248 476 L 256 486" fill="#f4f4f0" stroke={INK} strokeWidth={2} />
    {pin && <circle cx={150} cy={480} r={6} fill="#d4af37" stroke={INK} strokeWidth={2} />}
  </g>
);
const camoBlobs = (cols: string[], seed = 0) => Array.from({ length: 18 }, (_, i) => {
  const x = 110 + ((i * 53 + seed * 31) % 190), y = 420 + ((i * 89 + seed * 17) % 240);
  return <ellipse key={i} cx={x} cy={y} rx={18 + (i % 3) * 8} ry={10 + (i % 4) * 4} transform={`rotate(${(i * 37) % 180} ${x} ${y})`} fill={cols[i % cols.length]} />;
});
const Rifle: React.FC<{ x?: number; y?: number; rot?: number }> = ({ x = 70, y = 560, rot = -28 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={0} y={-10} width={230} height={22} rx={5} fill="#2a2622" stroke={INK} strokeWidth={4} />
    <rect x={-60} y={-8} width={70} height={30} rx={6} fill="#6b4a2e" stroke={INK} strokeWidth={4} />
    <path d="M 110 12 Q 96 40 104 64 L 126 60 Q 122 36 132 12 Z" fill="#2a2622" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <rect x={230} y={-4} width={50} height={10} fill="#2a2622" stroke={INK} strokeWidth={3} />
    <rect x={150} y={-18} width={40} height={10} rx={3} fill="#5a3e26" stroke={INK} strokeWidth={3} />
  </g>
);
// the opposition's flag as a small patch (green-white-black, three red stars)
const RevPatch: React.FC<{ x: number; y: number; w: number; rot?: number }> = ({ x, y, w, rot = 0 }) => {
  const h = w * 0.66;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect x={0} y={0} width={w} height={h / 3} fill="#1f8a3a" /><rect x={0} y={h / 3} width={w} height={h / 3} fill="#fff" /><rect x={0} y={(2 * h) / 3} width={w} height={h / 3} fill="#111" />
      {[0.3, 0.5, 0.7].map((k) => <circle key={k} cx={w * k} cy={h / 2} r={h * 0.09} fill="#d62b2b" />)}
      <rect x={0} y={0} width={w} height={h} fill="none" stroke={INK} strokeWidth={2.5} />
    </g>
  );
};
const star = (cx: number, cy: number, r: number) => Array.from({ length: 10 }, (_, i) => {
  const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.42 : r;
  return `${i ? "L" : "M"} ${cx + Math.cos(a) * rr} ${cy + Math.sin(a) * rr}`;
}).join(" ") + " Z";

// Bashar al-Assad ----------------------------------------------------------------------------------------------
export const Bashar: React.FC<Base & { variant?: "doctor" | "young" | "power"; mood?: Mood }> = ({ variant = "power", mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#e6bd9a", SHADE = "#c99a76";
  const doctor = variant === "doctor", young = variant === "young", power = variant === "power";
  const open = 12 * (1 - cl(blink));
  const HAIR = "#3a2a20";
  const recede = doctor ? 0 : young ? 0.5 : 1; // the hairline climbs with the years
  const tilt = mood === "stern" ? 6 : mood === "scared" ? -8 : 0;
  const DY = -22; // long neck: the head sits higher
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <Legs color={doctor ? "#3d4048" : young ? "#1c2438" : "#2b2d33"} slim />
      {doctor ? (
        <g>
          {/* white coat over a light-blue shirt and tie, stethoscope round the neck */}
          <path d={torsoPath(true)} fill="#cfe0ee" stroke={INK} strokeWidth={LINE} />
          <path d="M 191 412 L 209 412 L 212 500 L 200 516 L 188 500 Z" fill="#2c3e6a" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <path d="M 200 398 C 278 398 296 480 292 566 C 290 620 282 660 270 700 L 214 700 L 214 520 L 236 404 Z" fill="#f7f7f4" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 200 398 C 122 398 104 480 108 566 C 110 620 118 660 130 700 L 186 700 L 186 520 L 164 404 Z" fill="#f7f7f4" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 164 404 L 150 466 L 186 520 M 236 404 L 250 466 L 214 520" fill="none" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
          <rect x={226} y={540} width={44} height={40} rx={4} fill="none" stroke={INK} strokeWidth={3} />
          <path d="M 236 538 V 528 M 248 538 V 524" stroke="#2c5aa0" strokeWidth={4} strokeLinecap="round" />
          <rect x={130} y={600} width={44} height={44} rx={4} fill="none" stroke={INK} strokeWidth={3} />
          <path d="M 168 400 C 150 440 150 486 170 512 M 232 400 C 250 440 250 486 230 512 M 170 512 Q 200 540 230 512" fill="none" stroke="#2a2d33" strokeWidth={6} strokeLinecap="round" />
          <circle cx={200} cy={532} r={13} fill="#c8ccd2" stroke={INK} strokeWidth={3.5} /><circle cx={200} cy={532} r={6} fill="#8a9098" />
          <rect x={142} y={444} width={36} height={14} rx={3} fill="#fff" stroke={INK} strokeWidth={2} /><path d="M 146 451 h 26" stroke="#2c5aa0" strokeWidth={2} />
          <Arms color="#f7f7f4" skin={SKIN} wave={wave} slim />
        </g>
      ) : (
        <g>
          <Suit jacket={young ? "#1f2a44" : "#2c2f36"} lapel={young ? "#18223a" : "#24272d"} tie={young ? "#8a1f2a" : "#3a4a6a"} slim pin={power} />
          <Arms color={young ? "#1f2a44" : "#2c2f36"} skin={SKIN} wave={wave} slim cuff="#f4f4f0" />
        </g>
      )}

      {/* long neck */}
      <path d="M 176 330 L 176 404 L 224 404 L 224 330 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      <path d="M 186 372 Q 200 380 214 372" stroke={INK} strokeWidth={2} fill="none" opacity={0.3} />
      {doctor && <path d="M 172 392 L 200 412 L 228 392 L 228 404 L 200 420 L 172 404 Z" fill="#cfe0ee" stroke={INK} strokeWidth={3} strokeLinejoin="round" />}
      {!doctor && <path d="M 172 392 L 200 414 L 228 392 L 230 406 L 200 424 L 170 406 Z" fill="#f4f4f0" stroke={INK} strokeWidth={3} strokeLinejoin="round" />}

      <g transform={`translate(0 ${DY})`}>
        {/* ears, standing out a little */}
        {[112, 288].map((x, i) => (
          <g key={x}>
            <path d={`M ${x} 244 C ${x + (i ? 26 : -26)} 236 ${x + (i ? 30 : -30)} 280 ${x + (i ? 8 : -8)} 304 Z`} fill={SKIN} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
            <path d={`M ${x + (i ? 6 : -6)} 256 C ${x + (i ? 18 : -18)} 256 ${x + (i ? 18 : -18)} 282 ${x + (i ? 6 : -6)} 292`} fill="none" stroke={INK} strokeWidth={2.5} opacity={0.5} />
          </g>
        ))}
        {/* long narrow face, small receding chin */}
        <path d="M 200 118 C 254 118 282 160 282 226 C 282 290 274 334 258 364 C 244 392 224 408 200 410 C 176 408 156 392 142 364 C 126 334 118 290 118 226 C 118 160 146 118 200 118 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
        <path d="M 150 364 C 168 392 186 402 200 402 C 214 402 232 392 250 364 C 236 384 220 396 200 398 C 180 396 164 384 150 364 Z" fill={SHADE} opacity={0.5} />
        {/* hair: combed straight back, the hairline high and receding at the temples */}
        <path d={`M 118 232 C 110 156 146 106 200 106 C 254 106 290 156 282 232 L 276 232 C ${274 - recede * 2} ${196 - recede * 8} ${268 - recede * 4} ${170 - recede * 10} ${252 - recede * 6} ${156 - recede * 8}
          C 236 ${146 - recede * 8} 220 ${148 - recede * 6} 200 ${146 - recede * 8} C 180 ${148 - recede * 6} 164 ${146 - recede * 8} ${148 + recede * 6} ${156 - recede * 8}
          C ${132 + recede * 4} ${170 - recede * 10} ${126 + recede * 2} ${196 - recede * 8} 124 232 Z`} fill={HAIR} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
        {/* combed-back strands and shine */}
        <path d="M 162 124 Q 200 114 238 124 M 150 136 Q 200 124 250 136" stroke="#5a4636" strokeWidth={3} fill="none" opacity={0.8} />
        {power && <path d="M 122 226 C 118 200 124 180 134 170 M 278 226 C 282 200 276 180 266 170" stroke="#a8a49e" strokeWidth={9} strokeLinecap="round" fill="none" />}
        {power && <path d="M 170 130 Q 200 120 230 130" stroke="#8c8781" strokeWidth={4} fill="none" opacity={0.7} />}
        {/* forehead lines when older */}
        {!doctor && <path d={`M 166 ${188 - recede * 4} Q 200 ${182 - recede * 4} 234 ${188 - recede * 4}`} stroke={SHADE} strokeWidth={2.5} fill="none" opacity={0.7} />}
        <Brow color="#3a2a20" y={236 - tilt * 0.4} dx={38} w={7} tilt={tilt} len={24} arch={6} />
        <Eyes open={open} px={look * 4} iris="#6a92b4" y={262} dx={38} rx={14} bags={power} mood={mood} />
        {/* long thin nose */}
        <path d="M 196 260 C 195 286 190 304 186 318 C 190 330 210 330 214 318 C 210 304 205 286 204 260" fill={SKIN} stroke={INK} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 189 322 q 5 4 9 0 M 202 322 q 5 4 9 0" stroke={INK} strokeWidth={2.6} fill="none" strokeLinecap="round" />
        <Blush y={304} dx={56} o={0.18} />
        {power && <path d="M 150 300 Q 158 330 172 344 M 250 300 Q 242 330 228 344" stroke={SHADE} strokeWidth={3} fill="none" strokeLinecap="round" />}
        {/* thin trimmed moustache */}
        <path d="M 162 342 C 172 332 188 330 200 333 C 212 330 228 332 238 342 C 232 346 224 344 216 342 C 208 340 204 341 200 342 C 196 341 192 340 184 342 C 176 344 168 346 162 342 Z" fill={power ? "#4a3a30" : HAIR} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
        <Mouth m={cl(talk)} y={354} w={17} mood={mood} />
        {/* small chin */}
        <path d="M 188 384 Q 200 390 212 384" stroke={INK} strokeWidth={2.5} fill="none" opacity={0.45} strokeLinecap="round" />
      </g>
    </svg>
  );
};

// Hafez al-Assad -----------------------------------------------------------------------------------------------
export const Hafez: React.FC<Base & { mood?: Mood }> = ({ mood = "stern", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#d8a982", SHADE = "#b5845e";
  const open = 10 * (1 - cl(blink));
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <Legs color="#25272c" />
      <Suit jacket="#2a2b30" lapel="#222328" tie="#2e3440" />
      <Arms color="#2a2b30" skin={SKIN} wave={wave} cuff="#f4f4f0" />
      <path d="M 170 356 L 170 404 L 230 404 L 230 356 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      <path d="M 166 392 L 200 414 L 234 392 L 236 406 L 200 424 L 164 406 Z" fill="#f4f4f0" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      {/* big ears */}
      {[100, 300].map((x, i) => <ellipse key={x} cx={x} cy={280} rx={20} ry={32} fill={SKIN} stroke={INK} strokeWidth={LINE} transform={`rotate(${i ? 8 : -8} ${x} 280)`} />)}
      {/* huge domed head, long heavy lower face */}
      <path d="M 200 92 C 274 92 304 152 302 232 C 300 300 290 350 268 384 C 248 414 226 428 200 428 C 174 428 152 414 132 384 C 110 350 100 300 98 232 C 96 152 126 92 200 92 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <ellipse cx={180} cy={140} rx={44} ry={16} fill="#fff" opacity={0.18} />
      {/* thin hair combed straight back over the crown, darker at the back, grey at the sides */}
      <path d="M 100 238 C 94 150 138 86 200 84 C 262 86 306 150 300 238 L 292 238 C 290 184 276 146 252 128 C 232 116 168 116 148 128 C 124 146 110 184 108 238 Z" fill="#3a3632" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 104 236 C 102 210 106 190 114 176 M 296 236 C 298 210 294 190 286 176" stroke="#8e8a84" strokeWidth={9} strokeLinecap="round" fill="none" />
      <path d="M 160 124 Q 200 114 240 124" stroke="#5a5650" strokeWidth={3} fill="none" />
      {/* forehead creases */}
      <path d="M 156 176 Q 200 168 244 176 M 164 196 Q 200 190 236 196" stroke={SHADE} strokeWidth={2.8} fill="none" />
      <Brow color="#2a2420" y={240} dx={42} w={9} tilt={mood === "stern" ? 5 : 0} len={26} arch={4} />
      <Eyes open={open} px={look * 4} iris="#3a2a1e" y={266} dx={42} rx={14} lid={1} bags mood={mood} />
      {/* long, slightly hooked nose */}
      <path d="M 196 262 C 196 290 186 310 180 326 C 186 340 214 340 220 326 C 214 310 206 290 204 262" fill={SKIN} stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 184 330 q 6 5 11 0 M 205 330 q 6 5 11 0" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
      {/* heavy jowls */}
      <path d="M 136 306 Q 144 350 164 368 M 264 306 Q 256 350 236 368 M 150 388 Q 160 402 176 410 M 250 388 Q 240 402 224 410" stroke={SHADE} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      {/* pencil moustache */}
      <path d="M 160 352 C 170 340 188 338 200 342 C 212 338 230 340 240 352 C 232 356 222 352 214 350 C 208 349 204 350 200 351 C 196 350 192 349 186 350 C 178 352 168 356 160 352 Z" fill="#2e2a26" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
      <Mouth m={cl(talk)} y={366} w={20} mood={mood} />
      <path d="M 184 396 Q 200 404 216 396" stroke={INK} strokeWidth={2.5} fill="none" opacity={0.4} strokeLinecap="round" />
    </svg>
  );
};

// Basil al-Assad -----------------------------------------------------------------------------------------------
export const Basil: React.FC<Base & { glasses?: boolean; cap?: boolean; mood?: Mood }> = ({ glasses = true, cap = false, mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#d9ad86", SHADE = "#b98a62";
  const open = 12 * (1 - cl(blink));
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <Legs color="#5c6244" shoe="#2a2420" />
      {/* camouflage uniform */}
      <defs><clipPath id="basilT"><path d={torsoPath(false, true)} /></clipPath></defs>
      <path d={torsoPath(false, true)} fill="#6b7350" stroke={INK} strokeWidth={LINE} />
      <g clipPath="url(#basilT)">{camoBlobs(["#4e5538", "#8a8458", "#3a3a2a"], 1)}</g>
      <path d={torsoPath(false, true)} fill="none" stroke={INK} strokeWidth={LINE} />
      <path d="M 168 400 L 200 446 L 232 400" fill="#6b7350" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 200 446 V 670" stroke={INK} strokeWidth={3} opacity={0.6} />
      {[132, 222].map((x) => <g key={x}><rect x={x} y={470} width={46} height={40} rx={4} fill="#5c6244" stroke={INK} strokeWidth={3} /><path d={`M ${x} 482 h 46`} stroke={INK} strokeWidth={3} /></g>)}
      {[[118, 412], [246, 412]].map(([x, y], i) => <rect key={i} x={x} y={y} width={36} height={14} rx={3} fill="#4e5538" stroke={INK} strokeWidth={3} />)}
      <Arms color="#6b7350" skin={SKIN} wave={wave} />
      <path d="M 172 356 L 172 404 L 228 404 L 228 356 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      {[104, 296].map((x) => <ellipse key={x} cx={x} cy={272} rx={16} ry={27} fill={SKIN} stroke={INK} strokeWidth={LINE} />)}
      {/* strong, square face */}
      <path d="M 200 122 C 266 122 296 168 296 236 C 296 300 290 340 276 368 C 258 400 230 414 200 414 C 170 414 142 400 124 368 C 110 340 104 300 104 236 C 104 168 134 122 200 122 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* short black hair */}
      {!cap && <path d="M 106 232 C 98 158 142 108 202 108 C 262 110 304 158 294 232 C 286 196 270 174 246 166 C 220 158 180 158 154 166 C 130 174 114 196 106 232 Z" fill="#14100e" stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
      {cap && (
        <g>
          <path d="M 102 210 C 100 140 150 104 204 104 C 262 104 304 142 298 210 Z" fill="#5c6244" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 96 212 Q 200 186 306 212 Q 314 230 296 236 Q 200 214 104 236 Q 88 230 96 212 Z" fill="#2a2a22" stroke={INK} strokeWidth={4} />
          <path d={star(200, 168, 16)} fill="#d4af37" stroke={INK} strokeWidth={2} />
        </g>
      )}
      <Brow color="#14100e" y={238} dx={40} w={9} tilt={mood === "stern" ? 6 : 1} />
      {glasses ? (
        <g>
          {/* aviator sunglasses */}
          <path d="M 124 248 Q 158 240 190 250 Q 192 286 166 292 Q 132 292 124 248 Z M 276 248 Q 242 240 210 250 Q 208 286 234 292 Q 268 292 276 248 Z" fill="#2a3a4a" stroke="#c9a640" strokeWidth={4} strokeLinejoin="round" />
          <path d="M 190 252 Q 200 246 210 252 M 124 250 L 106 256 M 276 250 L 294 256" stroke="#c9a640" strokeWidth={4} fill="none" />
          <path d="M 138 256 L 160 252 M 224 256 L 246 252" stroke="#fff" strokeWidth={4} opacity={0.4} strokeLinecap="round" />
        </g>
      ) : (
        <Eyes open={open} px={look * 4} iris="#2a1a10" y={264} dx={40} rx={15} mood={mood} />
      )}
      <path d="M 195 264 C 194 288 188 304 183 316 C 186 330 214 330 217 316 C 212 304 206 288 205 264" fill={SKIN} stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
      {/* full, trimmed black beard joined to the moustache */}
      <path d="M 106 282 C 108 360 146 418 200 420 C 254 418 292 360 294 282 C 286 318 268 336 248 340 C 234 330 220 326 200 330 C 180 326 166 330 152 340 C 132 336 114 318 106 282 Z" fill="#1a1411" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M 166 340 C 180 330 194 332 200 336 C 206 332 220 330 234 340 C 224 350 212 348 200 346 C 188 348 176 350 166 340 Z" fill="#1a1411" stroke={INK} strokeWidth={3} />
      <path d="M 150 380 Q 200 396 250 380" stroke="#3a302a" strokeWidth={3} fill="none" opacity={0.7} />
      <g transform="translate(0 4)"><Mouth m={cl(talk)} y={358} w={17} mood={mood} lip="#c07a6a" /></g>
    </svg>
  );
};

// Ahmed al-Sharaa ----------------------------------------------------------------------------------------------
export const Sharaa: React.FC<Base & { variant?: "fighter" | "suit"; mood?: Mood }> = ({ variant = "fighter", mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#d6a780", SHADE = "#b48460";
  const open = 12 * (1 - cl(blink));
  const fighter = variant === "fighter";
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <Legs color={fighter ? "#5a5e42" : "#1c2232"} shoe={fighter ? "#2a2420" : "#111"} />
      {fighter ? (
        <g>
          {/* plain olive field jacket */}
          <path d={torsoPath()} fill="#5f6646" stroke={INK} strokeWidth={LINE} />
          <path d="M 168 400 L 200 448 L 232 400" fill="#565c3e" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 200 448 V 672" stroke={INK} strokeWidth={3} opacity={0.6} />
          {[130, 224].map((x) => <g key={x}><rect x={x} y={472} width={46} height={42} rx={4} fill="#565c3e" stroke={INK} strokeWidth={3} /><path d={`M ${x} 484 h 46`} stroke={INK} strokeWidth={3} /><circle cx={x + 23} cy={492} r={3} fill={INK} /></g>)}
          {[140, 228].map((x) => <g key={`p${x}`}><rect x={x} y={580} width={38} height={36} rx={4} fill="#565c3e" stroke={INK} strokeWidth={3} /></g>)}
          <Arms color="#5f6646" skin={SKIN} wave={wave} />
        </g>
      ) : (
        <g>
          <Suit jacket="#1f2636" lapel="#1a2030" tie="#000" tieless />
          <Arms color="#1f2636" skin={SKIN} wave={wave} cuff="#f4f4f0" />
        </g>
      )}
      <path d="M 172 356 L 172 404 L 228 404 L 228 356 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      {[106, 294].map((x) => <ellipse key={x} cx={x} cy={270} rx={16} ry={27} fill={SKIN} stroke={INK} strokeWidth={LINE} />)}
      {/* oval face */}
      <path d="M 200 120 C 262 120 292 166 292 234 C 292 298 286 340 270 368 C 254 396 228 412 200 412 C 172 412 146 396 130 368 C 114 340 108 298 108 234 C 108 166 138 120 200 120 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* short black hair with a side part */}
      <path d="M 108 236 C 98 160 140 104 204 104 C 264 106 304 158 292 236 C 288 204 278 180 258 168 C 236 158 196 160 170 162 C 150 166 128 182 118 206 C 114 216 110 226 108 236 Z" fill="#17120f" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 170 162 C 180 140 200 128 226 126" stroke="#3a302a" strokeWidth={3} fill="none" />
      <path d="M 152 130 Q 200 112 250 128" stroke="#3a302a" strokeWidth={3} fill="none" opacity={0.8} />
      {/* strong straight brows */}
      <Brow color="#17120f" y={236} dx={40} w={10} tilt={mood === "stern" ? 7 : 3} arch={3} />
      <Eyes open={open} px={look * 4} iris="#2a1a10" y={264} dx={40} rx={14} bags mood={mood} />
      <path d="M 195 262 C 194 288 188 304 183 316 C 186 330 214 330 217 316 C 212 304 206 288 205 262" fill={SKIN} stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 186 320 q 6 5 10 0 M 204 320 q 6 5 10 0" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
      {/* neat full black beard, cheek line kept clean */}
      <path d="M 110 268 C 112 356 150 418 200 420 C 250 418 288 356 290 268 C 284 304 270 322 254 330 C 238 326 222 326 200 330 C 178 326 162 326 146 330 C 130 322 116 304 110 268 Z" fill="#17120f" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M 120 290 C 138 300 150 304 160 300" stroke="#3a302a" strokeWidth={2} fill="none" />
      <path d="M 164 340 C 178 328 194 330 200 334 C 206 330 222 328 236 340 C 226 350 212 348 200 346 C 188 348 174 350 164 340 Z" fill="#17120f" stroke={INK} strokeWidth={3} />
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${140 + i * 13} ${364 + Math.sin((i / 9) * Math.PI) * 30} l 2 8`} stroke="#3a302a" strokeWidth={2} />)}
      <g transform="translate(0 4)"><Mouth m={cl(talk)} y={356} w={17} mood={mood} lip="#c07a6a" /></g>
    </svg>
  );
};

// an opposition fighter (Dec 2024) -----------------------------------------------------------------------------
export const Fighter: React.FC<Base & { gear?: "band" | "cap" | "keffiyeh" | "mask"; tone?: number; rifle?: boolean; beard?: boolean; seed?: number }> = ({ gear = "band", tone = 0, rifle = true, beard = true, seed = 0, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = ["#d8aa82", "#c08a62", "#a87452"][Math.round(cl(tone) * 2)], SHADE = "#946240";
  const open = 12 * (1 - cl(blink));
  const id = `ft-${gear}-${seed}`;
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <Legs color="#5c5a46" shoe="#2a2420" />
      <defs><clipPath id={id}><path d={torsoPath()} /></clipPath></defs>
      <path d={torsoPath()} fill="#6e6c50" stroke={INK} strokeWidth={LINE} />
      <g clipPath={`url(#${id})`}>{camoBlobs(["#4f4e38", "#8c8460", "#3e3c2c", "#a09a72"], seed)}</g>
      <path d={torsoPath()} fill="none" stroke={INK} strokeWidth={LINE} />
      {/* chest rig with magazines */}
      <path d="M 120 520 L 280 520 L 284 600 L 116 600 Z" fill="#3e3c2c" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={130 + i * 38} y={530} width={30} height={56} rx={5} fill="#4f4e38" stroke={INK} strokeWidth={3} />)}
      <path d="M 140 404 L 130 520 M 260 404 L 270 520" stroke="#3e3c2c" strokeWidth={14} />
      <Arms color="#6e6c50" skin={SKIN} wave={wave} vSign />
      <RevPatch x={290} y={480} w={30} rot={8} />
      {rifle && <Rifle x={128} y={610} rot={-16} />}
      <path d="M 172 356 L 172 404 L 228 404 L 228 356 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      {gear !== "mask" && gear !== "keffiyeh" && [104, 296].map((x) => <ellipse key={x} cx={x} cy={272} rx={16} ry={27} fill={SKIN} stroke={INK} strokeWidth={LINE} />)}
      <path d="M 200 124 C 266 124 296 172 296 240 C 296 304 288 346 268 374 C 248 400 226 410 200 410 C 174 410 152 400 132 374 C 112 346 104 304 104 240 C 104 172 134 124 200 124 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {gear !== "mask" && <path d="M 106 230 C 100 168 142 124 200 122 C 258 124 300 168 294 230 C 282 196 254 178 200 176 C 146 178 118 196 106 230 Z" fill="#1a1411" stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
      {gear === "band" && (
        <g>
          <path d="M 102 202 C 150 182 250 182 298 202 L 298 212 C 250 192 150 192 102 212 Z" fill="#1f8a3a" />
          <path d="M 102 212 C 150 192 250 192 298 212 L 298 224 C 250 204 150 204 102 224 Z" fill="#fff" />
          <path d="M 102 224 C 150 204 250 204 298 224 L 298 234 C 250 214 150 214 102 234 Z" fill="#111" />
          {[160, 200, 240].map((x) => <circle key={x} cx={x} cy={202} r={4.5} fill="#d62b2b" />)}
          <path d="M 102 202 C 150 182 250 182 298 202 L 298 234 C 250 214 150 214 102 234 Z" fill="none" stroke={INK} strokeWidth={3} />
          <path d="M 298 210 L 334 236 L 324 248 Z M 298 222 L 326 256 L 314 262 Z" fill="#1f8a3a" stroke={INK} strokeWidth={3} />
        </g>
      )}
      {gear === "cap" && (
        <g>
          <path d="M 104 206 C 102 146 150 112 204 112 C 258 112 300 146 296 206 Z" fill="#6e6c50" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 104 206 Q 60 214 70 226 Q 140 222 200 214 Z" fill="#4f4e38" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <RevPatch x={180} y={150} w={40} />
        </g>
      )}
      {gear === "keffiyeh" && (
        <g>
          {/* red-and-white headscarf wrapped round the head and neck */}
          <defs><clipPath id={`${id}k`}><path d="M 96 250 C 84 150 140 104 200 104 C 260 104 316 150 304 250 C 310 300 300 360 268 392 L 268 300 C 270 230 250 176 200 174 C 150 176 130 230 132 300 L 132 392 C 100 360 90 300 96 250 Z" /></clipPath></defs>
          <path d="M 96 250 C 84 150 140 104 200 104 C 260 104 316 150 304 250 C 310 300 300 360 268 392 L 268 300 C 270 230 250 176 200 174 C 150 176 130 230 132 300 L 132 392 C 100 360 90 300 96 250 Z" fill="#f2ece4" />
          <g clipPath={`url(#${id}k)`}>
            {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${80 + i * 22} 100 L ${70 + i * 24} 400`} stroke="#c8202f" strokeWidth={4} opacity={0.75} />)}
            {Array.from({ length: 9 }, (_, i) => <path key={`h${i}`} d={`M 80 ${130 + i * 32} Q 200 ${118 + i * 32} 320 ${130 + i * 32}`} stroke="#c8202f" strokeWidth={4} fill="none" opacity={0.6} />)}
          </g>
          <path d="M 96 250 C 84 150 140 104 200 104 C 260 104 316 150 304 250 C 310 300 300 360 268 392 L 268 300 C 270 230 250 176 200 174 C 150 176 130 230 132 300 L 132 392 C 100 360 90 300 96 250 Z" fill="none" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
        </g>
      )}
      {gear === "mask" ? (
        <g>
          {/* black balaclava, only the eyes show */}
          <path d="M 200 116 C 270 116 302 170 300 240 C 300 310 290 352 270 380 C 250 406 226 416 200 416 C 174 416 150 406 130 380 C 110 352 100 310 100 240 C 98 170 130 116 200 116 Z" fill="#1c1c20" stroke={INK} strokeWidth={LINE} />
          <path d="M 130 240 Q 200 226 270 240 Q 276 268 262 286 Q 200 296 138 286 Q 124 268 130 240 Z" fill={SKIN} stroke={INK} strokeWidth={4} />
          <Eyes open={open} px={look * 4} iris="#2a1a10" y={262} dx={38} rx={14} />
          <path d="M 120 220 Q 200 200 280 220" stroke="#2c2c32" strokeWidth={4} fill="none" />
        </g>
      ) : (
        <g>
          <Brow color="#1a1411" y={240} dx={40} w={9} tilt={4} />
          <Eyes open={open} px={look * 4} iris="#2a1a10" y={266} dx={40} rx={15} />
          <path d="M 195 266 C 194 290 188 306 183 318 C 186 332 214 332 217 318 C 212 306 206 290 205 266" fill={SKIN} stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
          {beard && <path d="M 112 290 C 114 360 150 412 200 414 C 250 412 286 360 288 290 C 278 336 254 352 232 354 C 222 346 178 346 168 354 C 146 352 122 336 112 290 Z" fill="#241a14" opacity={0.92} stroke={INK} strokeWidth={3} transform={gear === "keffiyeh" ? "translate(200 0) scale(0.8 1) translate(-200 0)" : undefined} />}
          <path d="M 164 342 C 178 332 194 334 200 340 C 206 334 222 332 236 342 C 226 352 212 350 200 348 C 188 350 174 352 164 342 Z" fill="#1a1411" stroke={INK} strokeWidth={3} />
          <Mouth m={cl(talk)} y={362} w={18} lip="#c07a6a" />
        </g>
      )}
    </svg>
  );
};

// Vladimir Putin -----------------------------------------------------------------------------------------------
export const Putin: React.FC<Base & { mood?: Mood }> = ({ mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#efc9a8", SHADE = "#d4a684";
  const open = 10 * (1 - cl(blink));
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <Legs color="#1e2230" />
      <Suit jacket="#22283a" lapel="#1c2132" tie="#7a1f2e" />
      <Arms color="#22283a" skin={SKIN} wave={wave} cuff="#f4f4f0" />
      <path d="M 172 356 L 172 404 L 228 404 L 228 356 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      <path d="M 166 392 L 200 414 L 234 392 L 236 406 L 200 424 L 164 406 Z" fill="#f4f4f0" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      {/* ears, slightly pointed at the top */}
      {[106, 294].map((x, i) => <path key={x} d={`M ${x} 246 C ${x + (i ? 22 : -22)} 232 ${x + (i ? 28 : -28)} 280 ${x + (i ? 6 : -6)} 300 Z`} fill={SKIN} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />)}
      {/* face: wide cheekbones, narrower jaw, firm small chin */}
      <path d="M 200 120 C 260 120 288 162 290 226 C 292 270 286 300 276 326 C 264 362 236 404 200 406 C 164 404 136 362 124 326 C 114 300 108 270 110 226 C 112 162 140 120 200 120 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <ellipse cx={180} cy={162} rx={30} ry={12} fill="#fff" opacity={0.25} />
      {/* thin light hair, receding at the temples, combed to the side */}
      <path d="M 112 228 C 104 160 140 108 198 106 C 258 106 298 156 288 228 C 284 198 278 180 268 170 C 260 156 250 150 240 150 C 224 146 212 150 200 156 C 186 148 170 144 156 150 C 138 158 120 186 112 228 Z" fill="#b8a888" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 150 140 Q 196 120 262 138 M 136 160 Q 180 136 236 144" stroke="#d6c8aa" strokeWidth={3} fill="none" />
      <path d="M 116 222 C 114 206 118 192 126 182 M 284 222 C 286 206 282 192 274 182" stroke="#a8a090" strokeWidth={6} strokeLinecap="round" fill="none" />
      <path d="M 160 192 Q 200 186 240 192" stroke={SHADE} strokeWidth={2.5} fill="none" />
      {/* thin brows, lowered toward the outside */}
      <Brow color="#9a8466" y={240} dx={40} w={6} tilt={mood === "stern" ? 7 : 4} len={24} arch={3} />
      {/* narrow, light-blue eyes with heavy lids and puffy lower lids */}
      <Eyes open={open * 0.85} px={look * 4} iris="#7aa6c4" y={264} dx={40} rx={14} lid={1} bags mood={mood} />
      <path d="M 196 262 C 195 286 190 302 186 314 C 190 328 210 328 214 314 C 210 302 205 286 204 262" fill={SKIN} stroke={INK} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 186 318 q 6 5 10 0 M 204 318 q 6 5 10 0" stroke={INK} strokeWidth={2.8} fill="none" strokeLinecap="round" />
      {/* cheekbones and the deep lines beside the mouth */}
      <path d="M 134 286 Q 150 296 168 292 M 266 286 Q 250 296 232 292" stroke={SHADE} strokeWidth={3} fill="none" strokeLinecap="round" />
      <path d="M 172 322 Q 160 344 168 364 M 228 322 Q 240 344 232 364" stroke={SHADE} strokeWidth={3.2} fill="none" strokeLinecap="round" />
      <Blush y={306} dx={54} o={0.3} />
      {/* thin lips, a slight smirk */}
      {cl(talk) > 0.05 ? <Mouth m={cl(talk)} y={350} w={16} /> : (
        <g>
          <path d={mood === "smile" ? "M 180 348 Q 200 360 222 344" : "M 182 350 Q 200 354 220 347"} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
          <path d="M 188 358 Q 200 361 212 358" stroke="#c4806e" strokeWidth={3} fill="none" opacity={0.6} strokeLinecap="round" />
        </g>
      )}
      <path d="M 188 382 Q 200 388 212 382" stroke={INK} strokeWidth={2.5} fill="none" opacity={0.4} strokeLinecap="round" />
    </svg>
  );
};

// flags --------------------------------------------------------------------------------------------------------
const wave3 = (w: number, t: number) => (x: number) => Math.sin(t * 3 + x / 60) * (x / w) * 10;
const bandPath = (w: number, wv: (x: number) => number) => (y0: number, y1: number) =>
  `M 0 ${y0} C ${w * 0.33} ${y0 + wv(w * 0.33)} ${w * 0.66} ${y0 + wv(w * 0.66)} ${w} ${y0 + wv(w)} L ${w} ${y1 + wv(w)} C ${w * 0.66} ${y1 + wv(w * 0.66)} ${w * 0.33} ${y1 + wv(w * 0.33)} 0 ${y1} Z`;
const FlagFrame: React.FC<{ w: number; h: number; pole: boolean; children: React.ReactNode; outline: string }> = ({ w, h, pole, children, outline }) => (
  <svg width={w + (pole ? 30 : 0)} height={h + 40} viewBox={`${pole ? -30 : 0} -20 ${w + (pole ? 30 : 0)} ${h + 40}`} style={{ overflow: "visible" }}>
    {pole && <path d={`M -12 -20 V ${h * 2.2}`} stroke="#5a4a3a" strokeWidth={12} strokeLinecap="round" />}
    {children}
    <path d={outline} fill="none" stroke={INK} strokeWidth={4} />
  </svg>
);
export const SyriaFlag: React.FC<{ w: number; t?: number; kind: "baath" | "revolution"; pole?: boolean }> = ({ w, t = 0, kind, pole = true }) => {
  const h = w * (2 / 3), wv = wave3(w, t), band = bandPath(w, wv);
  const rev = kind === "revolution";
  const stars = rev ? [0.3, 0.5, 0.7] : [0.35, 0.65];
  return (
    <FlagFrame w={w} h={h} pole={pole} outline={band(0, h)}>
      <path d={band(0, h / 3)} fill={rev ? "#1f8a3a" : "#ce1126"} />
      <path d={band(h / 3, (2 * h) / 3)} fill="#fff" />
      <path d={band((2 * h) / 3, h)} fill="#111" />
      {stars.map((k) => <path key={k} d={star(w * k, h / 2 + wv(w * k), h * 0.12)} fill={rev ? "#ce1126" : "#007a3d"} />)}
    </FlagFrame>
  );
};
export const RussiaFlag: React.FC<{ w: number; t?: number; pole?: boolean }> = ({ w, t = 0, pole = true }) => {
  const h = w * (2 / 3), band = bandPath(w, wave3(w, t));
  return (
    <FlagFrame w={w} h={h} pole={pole} outline={band(0, h)}>
      <path d={band(0, h / 3)} fill="#fff" /><path d={band(h / 3, (2 * h) / 3)} fill="#0039a6" /><path d={band((2 * h) / 3, h)} fill="#d52b1e" />
    </FlagFrame>
  );
};
export const IranFlag: React.FC<{ w: number; t?: number; pole?: boolean }> = ({ w, t = 0, pole = true }) => {
  const h = w * (4 / 7), wv = wave3(w, t), band = bandPath(w, wv);
  return (
    <FlagFrame w={w} h={h} pole={pole} outline={band(0, h)}>
      <path d={band(0, h / 3)} fill="#239f40" /><path d={band(h / 3, (2 * h) / 3)} fill="#fff" /><path d={band((2 * h) / 3, h)} fill="#da0000" />
      <g transform={`translate(${w / 2} ${h / 2 + wv(w / 2)})`} fill="none" stroke="#da0000" strokeWidth={h * 0.025} strokeLinecap="round">
        <path d={`M ${-h * 0.1} ${-h * 0.11} Q ${-h * 0.14} 0 ${-h * 0.04} ${h * 0.12} M ${h * 0.1} ${-h * 0.11} Q ${h * 0.14} 0 ${h * 0.04} ${h * 0.12} M 0 ${-h * 0.13} V ${h * 0.13}`} />
      </g>
    </FlagFrame>
  );
};
