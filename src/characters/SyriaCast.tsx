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
export const Eyes: React.FC<{ open: number; px: number; iris: string; y?: number; dx?: number; rx?: number; lid?: number; bags?: boolean; mood?: Mood }> = ({ open, px, iris, y = 262, dx = 40, rx = 15, lid = 0, bags, mood = "neutral" }) => (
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
export const Brow: React.FC<{ color: string; y: number; dx?: number; w?: number; tilt?: number; len?: number; arch?: number }> = ({ color, y, dx = 40, w = 8, tilt = 0, len = 25, arch = 7 }) => (
  <g stroke={color} strokeWidth={w} strokeLinecap="round" fill="none">
    <path d={`M ${200 - dx - len} ${y + 5} Q ${200 - dx} ${y - arch} ${200 - dx + len - 2} ${y + tilt}`} />
    <path d={`M ${200 + dx + len} ${y + 5} Q ${200 + dx} ${y - arch} ${200 + dx - len + 2} ${y + tilt}`} />
  </g>
);
export const Mouth: React.FC<{ m: number; y: number; w?: number; mood?: Mood; lip?: string }> = ({ m, y, w = 20, mood = "neutral", lip = "#b46a5a" }) => m > 0.05 ? (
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
export const Blush: React.FC<{ y?: number; dx?: number; o?: number }> = ({ y = 312, dx = 58, o = 0.22 }) => (
  <g fill="#e07a68" opacity={o}><ellipse cx={200 - dx} cy={y} rx={22} ry={12} /><ellipse cx={200 + dx} cy={y} rx={22} ry={12} /></g>
);
export const Legs: React.FC<{ color: string; shoe?: string; slim?: boolean }> = ({ color, shoe = "#121212", slim }) => (
  <g>
    <path d={`M ${slim ? 178 : 172} 650 L ${slim ? 172 : 166} 760 M ${slim ? 222 : 228} 650 L ${slim ? 228 : 234} 760`} stroke={color} strokeWidth={slim ? 20 : 23} strokeLinecap="round" />
    <path d={`M ${slim ? 178 : 172} 650 L ${slim ? 172 : 166} 760 M ${slim ? 222 : 228} 650 L ${slim ? 228 : 234} 760`} stroke={INK} strokeWidth={2} strokeLinecap="round" opacity={0.25} />
    <g fill={shoe} stroke={INK} strokeWidth={2}><ellipse cx={slim ? 162 : 156} cy={766} rx={24} ry={10} /><ellipse cx={slim ? 240 : 246} cy={766} rx={24} ry={10} /></g>
  </g>
);
export const torsoPath = (slim?: boolean, broad?: boolean) => slim
  ? "M 200 398 C 278 398 296 480 292 566 C 288 640 256 676 200 676 C 144 676 112 640 108 566 C 104 480 122 398 200 398 Z"
  : broad
    ? "M 200 396 C 300 396 320 482 314 566 C 310 640 268 678 200 678 C 132 678 90 640 86 566 C 80 482 100 396 200 396 Z"
    : "M 200 398 C 292 398 312 482 308 566 C 304 640 264 676 200 676 C 136 676 96 640 92 566 C 88 482 108 398 200 398 Z";
// inside <HideRightArm.Provider value> the rig leaves out its right-hand (viewer's) arm, for scenes that draw their own
export const HideRightArm = React.createContext(false);
export const Arms: React.FC<{ color: string; skin: string; wave: number; vSign?: boolean; slim?: boolean; cuff?: string }> = ({ color, skin, wave, vSign, slim, cuff }) => {
  const hideR = React.useContext(HideRightArm);
  const L = slim ? 112 : 104, R = slim ? 288 : 296;
  return (
    <g>
      {!hideR && <g>
      <path d={`M ${R} 470 Q ${R + 24} 540 ${R + 14} 612`} stroke={color} strokeWidth={slim ? 23 : 26} fill="none" strokeLinecap="round" />
      <path d={`M ${R} 470 Q ${R + 24} 540 ${R + 14} 612`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.45} />
      {cuff && <path d={`M ${R + 6} 600 L ${R + 24} 602`} stroke={cuff} strokeWidth={6} />}
      <circle cx={R + 14} cy={618} r={13} fill={skin} stroke={INK} strokeWidth={4} />
      </g>}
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
export const Suit: React.FC<{ jacket: string; lapel: string; tie: string; shirt?: string; slim?: boolean; broad?: boolean; tieless?: boolean; pin?: boolean }> = ({ jacket, lapel, tie, shirt = "#f4f4f0", slim, broad, tieless, pin }) => (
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
export const camoBlobs = (cols: string[], seed = 0) => Array.from({ length: 18 }, (_, i) => {
  const x = 110 + ((i * 53 + seed * 31) % 190), y = 420 + ((i * 89 + seed * 17) % 240);
  return <ellipse key={i} cx={x} cy={y} rx={18 + (i % 3) * 8} ry={10 + (i % 4) * 4} transform={`rotate(${(i * 37) % 180} ${x} ${y})`} fill={cols[i % cols.length]} />;
});
export const Rifle: React.FC<{ x?: number; y?: number; rot?: number }> = ({ x = 70, y = 560, rot = -28 }) => (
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

// an almond-shaped eye: (x,y) centre, w width, h opening, droop = how much lower the outer corner sits, f = side (-1 left, 1 right)
export const Almond: React.FC<{ x: number; y: number; w: number; h: number; droop?: number; f: 1 | -1; iris: string; px?: number; lid?: number; id: string; open?: number }> = ({ x, y, w, h, droop = 0, f, iris, px = 0, lid = 0, id, open = 1 }) => {
  const ix = x - f * w / 2, ox = x + f * w / 2, hh = h * open;
  if (open < 0.2) return <path d={`M ${ix} ${y} Q ${x} ${y + 4} ${ox} ${y + droop}`} stroke={INK} strokeWidth={3.5} fill="none" strokeLinecap="round" />;
  const shape = `M ${ix} ${y} Q ${x - f * w * 0.1} ${y - hh * 1.25} ${ox} ${y + droop} Q ${x} ${y + hh * 0.85} ${ix} ${y} Z`;
  return (
    <g>
      <defs><clipPath id={id}><path d={shape} /></clipPath></defs>
      <path d={shape} fill="#faf5ec" />
      <g clipPath={`url(#${id})`}>
        <circle cx={x + px} cy={y + 0.5} r={h * 0.72} fill={iris} />
        <circle cx={x + px} cy={y + 0.5} r={h * 0.72} fill="none" stroke="#000" strokeWidth={1.5} opacity={0.35} />
        <circle cx={x + px} cy={y + 0.5} r={h * 0.32} fill="#100a08" />
        <circle cx={x + px + 2.5} cy={y - 2.5} r={2} fill="#fff" />
        {lid > 0 && <path d={`M ${ix - 4} ${y - hh * 1.4} L ${ox + 4} ${y - hh * 1.4} L ${ox + 4} ${y + droop - hh * 0.2 + lid * hh * 0.5} Q ${x} ${y - hh * 0.9 + lid * hh * 0.9} ${ix - 4} ${y - hh * 0.2} Z`} fill="#d9a888" />}
      </g>
      <path d={`M ${ix - f * 1} ${y} Q ${x - f * w * 0.1} ${y - hh * 1.25} ${ox + f * 2} ${y + droop}`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d={`M ${ix} ${y} Q ${x} ${y + hh * 0.85} ${ox} ${y + droop}`} stroke={INK} strokeWidth={1.8} fill="none" opacity={0.55} />
    </g>
  );
};

// Bashar al-Assad ----------------------------------------------------------------------------------------------
export const Bashar: React.FC<Base & { variant?: "doctor" | "young" | "power"; mood?: Mood }> = ({ variant = "power", mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#e6bd9a", SHADE = "#c99a76";
  const doctor = variant === "doctor", young = variant === "young", power = variant === "power";
  const open = 12 * (1 - cl(blink));
  const HAIR = "#3a2a20";
  const recede = doctor ? 0 : young ? 0.5 : 1; // the hairline climbs with the years
  const tilt = mood === "stern" ? 6 : mood === "scared" ? -8 : 0;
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

      {/* long thin neck with an Adam's apple */}
      <path d="M 180 330 L 177 404 L 223 404 L 220 330 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      <path d="M 196 366 Q 201 360 205 368" stroke={INK} strokeWidth={2.5} fill="none" opacity={0.45} strokeLinecap="round" />
      <path d="M 180 338 Q 200 352 220 338" fill="#000" opacity={0.12} />
      {doctor && <path d="M 172 392 L 200 412 L 228 392 L 228 404 L 200 420 L 172 404 Z" fill="#cfe0ee" stroke={INK} strokeWidth={3} strokeLinejoin="round" />}
      {!doctor && <path d="M 172 392 L 200 414 L 228 392 L 230 406 L 200 424 L 170 406 Z" fill="#f4f4f0" stroke={INK} strokeWidth={3} strokeLinejoin="round" />}

      <defs>
        <radialGradient id={`bsf-${variant}`} cx="0.45" cy="0.42" r="0.65"><stop offset="0.55" stopColor={SKIN} /><stop offset="1" stopColor={SHADE} /></radialGradient>
      </defs>
      {/* ears that stand out */}
      {[118, 282].map((x, i) => {
        const f = i ? 1 : -1;
        return (
          <g key={x}>
            <path d={`M ${x} 214 C ${x + f * 30} 200 ${x + f * 34} 258 ${x + f * 12} 280 C ${x + f * 6} 284 ${x} 278 ${x} 272 Z`} fill={SKIN} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <path d={`M ${x + f * 8} 224 C ${x + f * 22} 224 ${x + f * 22} 254 ${x + f * 8} 266`} fill="none" stroke={INK} strokeWidth={2.5} opacity={0.5} />
          </g>
        );
      })}
      {/* face: widest at the temples, tapering to a small chin */}
      <path d="M 200 92 C 258 92 286 136 284 200 C 283 246 276 282 262 314 C 248 348 228 378 200 384 C 172 378 152 348 138 314 C 124 282 117 246 116 200 C 114 136 142 92 200 92 Z" fill={`url(#bsf-${variant})`} stroke={INK} strokeWidth={LINE} />
      {/* hollow under the cheekbones */}
      <path d="M 140 286 Q 152 318 170 334 M 260 286 Q 248 318 230 334" stroke={SHADE} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />
      {/* short hair close to the skull, side parting, M-shaped receding hairline (higher with the years) */}
      <path d={`M 116 206 C 106 128 146 78 200 78 C 254 78 294 128 284 206 L 278 206
        C 276 ${176 - recede * 6} 270 ${154 - recede * 10} 258 ${142 - recede * 8} C 250 ${132 - recede * 8} 240 ${132 - recede * 8} 232 ${138 - recede * 6}
        C 224 ${124 - recede * 4} 212 ${120 - recede * 4} 200 ${122 - recede * 4} C 188 ${120 - recede * 4} 176 ${124 - recede * 4} 168 ${138 - recede * 6}
        C 160 ${132 - recede * 8} 150 ${132 - recede * 8} 142 ${142 - recede * 8} C 130 ${154 - recede * 10} 124 ${176 - recede * 6} 122 206 Z`} fill={HAIR} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
      <path d="M 168 112 C 160 100 152 94 140 92" stroke="#6a5444" strokeWidth={3} fill="none" />
      <path d="M 176 100 Q 214 86 252 104 M 172 116 Q 212 100 256 120" stroke="#5e4a3a" strokeWidth={2.5} fill="none" opacity={0.8} />
      {power && <path d="M 120 202 C 116 178 120 160 128 148 M 280 202 C 284 178 280 160 272 148" stroke="#b0aca6" strokeWidth={9} strokeLinecap="round" fill="none" />}
      {power && <path d="M 150 96 Q 200 80 250 96" stroke="#9c978f" strokeWidth={5} fill="none" opacity={0.7} />}
      {/* forehead lines when older */}
      {!doctor && <path d="M 168 162 Q 200 156 232 162" stroke={SHADE} strokeWidth={2.4} fill="none" opacity={0.75} />}
      {power && <path d="M 172 176 Q 200 172 228 176" stroke={SHADE} strokeWidth={2.2} fill="none" opacity={0.6} />}
      {/* thin brows, raised at the inner ends (his slightly worried look) */}
      <g stroke="#3a2a20" strokeWidth={6.5} strokeLinecap="round" fill="none">
        <path d={`M 138 ${214 + tilt * 0.3} Q 158 ${204 + tilt * 0.3} ${184} ${200 + tilt}`} />
        <path d={`M 262 ${214 + tilt * 0.3} Q 242 ${204 + tilt * 0.3} ${216} ${200 + tilt}`} />
      </g>
      {/* almond eyes, light blue-green, the outer corners turned down */}
      <Almond x={162} y={232} w={36} h={11} droop={4} f={-1} iris="#6f9fb8" px={look * 4} id={`bse-l-${variant}`} open={open / 12 * (mood === "scared" ? 1.25 : 1)} />
      <Almond x={238} y={232} w={36} h={11} droop={4} f={1} iris="#6f9fb8" px={look * 4} id={`bse-r-${variant}`} open={open / 12 * (mood === "scared" ? 1.25 : 1)} />
      <path d="M 146 222 Q 162 214 178 220 M 254 222 Q 238 214 222 220" stroke={INK} strokeWidth={2} fill="none" opacity={0.3} />
      {power && <path d="M 146 246 Q 162 252 176 246 M 254 246 Q 238 252 224 246 M 128 236 l -8 3 M 272 236 l 8 3" stroke={INK} strokeWidth={2} fill="none" opacity={0.4} />}
      {/* long straight nose */}
      <path d="M 195 232 C 194 260 190 280 185 292 C 188 304 212 304 215 292 C 210 280 206 260 205 232" fill={SKIN} stroke={INK} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 188 296 q 5 4 9 0 M 203 296 q 5 4 9 0" stroke={INK} strokeWidth={2.6} fill="none" strokeLinecap="round" />
      <path d="M 199 240 L 199 282" stroke="#fff" strokeWidth={3} opacity={0.25} strokeLinecap="round" />
      <Blush y={276} dx={54} o={0.16} />
      {/* trimmed moustache */}
      <path d="M 170 314 C 180 305 192 304 200 307 C 208 304 220 305 230 314 C 224 318 216 316 210 315 C 205 314 203 315 200 315 C 197 315 195 314 190 315 C 184 316 176 318 170 314 Z" fill={power ? "#4e3e34" : HAIR} stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      {/* small mouth, thin lips */}
      {cl(talk) > 0.05 ? <Mouth m={cl(talk)} y={326} w={14} /> : (
        <g>
          <path d={mood === "smile" ? "M 182 324 Q 200 336 218 324" : mood === "scared" ? "M 184 330 Q 200 322 216 330" : "M 184 326 Q 200 331 216 326"} stroke={INK} strokeWidth={3.6} fill="none" strokeLinecap="round" />
          <path d="M 190 335 Q 200 338 210 335" stroke="#b46a5a" strokeWidth={3} fill="none" opacity={0.6} strokeLinecap="round" />
        </g>
      )}
      {/* small, slightly receding chin */}
      <path d="M 190 362 Q 200 368 210 362" stroke={INK} strokeWidth={2.4} fill="none" opacity={0.4} strokeLinecap="round" />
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
export const Fighter: React.FC<Base & { gear?: "band" | "cap" | "keffiyeh" | "mask"; tone?: number; rifle?: boolean; beard?: boolean; seed?: number; plain?: boolean }> = ({ gear = "band", tone = 0, rifle = true, beard = true, seed = 0, plain = false, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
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
      {!plain && <RevPatch x={290} y={480} w={30} rot={8} />}
      {rifle && <Rifle x={128} y={610} rot={-16} />}
      <path d="M 172 356 L 172 404 L 228 404 L 228 356 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      {gear !== "mask" && gear !== "keffiyeh" && [104, 296].map((x) => <ellipse key={x} cx={x} cy={272} rx={16} ry={27} fill={SKIN} stroke={INK} strokeWidth={LINE} />)}
      <path d="M 200 124 C 266 124 296 172 296 240 C 296 304 288 346 268 374 C 248 400 226 410 200 410 C 174 410 152 400 132 374 C 112 346 104 304 104 240 C 104 172 134 124 200 124 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {gear !== "mask" && <path d="M 106 230 C 100 168 142 124 200 122 C 258 124 300 168 294 230 C 282 196 254 178 200 176 C 146 178 118 196 106 230 Z" fill="#1a1411" stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
      {gear === "band" && plain && <path d="M 102 202 C 150 182 250 182 298 202 L 298 232 C 250 212 150 212 102 232 Z M 298 210 L 334 236 L 324 248 Z" fill="#111" stroke={INK} strokeWidth={3} />}
      {gear === "band" && !plain && (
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
          {!plain && <RevPatch x={180} y={150} w={40} />}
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
  const SKIN = "#f0caa9", SHADE = "#d6a886";
  const open = 1 - cl(blink);
  const smirk = mood === "smile" ? 1 : 0.35;
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <Legs color="#1e2230" />
      <Suit jacket="#22283a" lapel="#1c2132" tie="#7a1f2e" broad />
      <Arms color="#22283a" skin={SKIN} wave={wave} cuff="#f4f4f0" />
      <path d="M 168 352 L 168 404 L 232 404 L 232 352 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      <path d="M 164 392 L 200 414 L 236 392 L 238 406 L 200 424 L 162 406 Z" fill="#f4f4f0" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <defs>
        <radialGradient id="ptf" cx="0.5" cy="0.45" r="0.62"><stop offset="0.5" stopColor={SKIN} /><stop offset="1" stopColor={SHADE} /></radialGradient>
        <radialGradient id="ptc" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#fff" stopOpacity={0.35} /><stop offset="1" stopColor="#fff" stopOpacity={0} /></radialGradient>
      </defs>
      {/* ears, set back, slightly pointed at the top */}
      {[112, 288].map((x, i) => {
        const f = i ? 1 : -1;
        return (
          <g key={x}>
            <path d={`M ${x} 236 C ${x + f * 22} 218 ${x + f * 28} 272 ${x + f * 8} 296 C ${x + f * 2} 298 ${x} 292 ${x} 286 Z`} fill={SKIN} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <path d={`M ${x + f * 7} 246 C ${x + f * 18} 248 ${x + f * 17} 274 ${x + f * 7} 284`} fill="none" stroke={INK} strokeWidth={2.5} opacity={0.5} />
          </g>
        );
      })}
      {/* face: broad, full cheekbones; the jaw tapers to a small pointed chin */}
      <path d="M 200 112 C 258 112 290 152 292 210 C 294 250 292 282 284 306 C 272 344 244 388 200 396 C 156 388 128 344 116 306 C 108 282 106 250 108 210 C 110 152 142 112 200 112 Z" fill="url(#ptf)" stroke={INK} strokeWidth={LINE} />
      <ellipse cx={146} cy={292} rx={30} ry={22} fill="url(#ptc)" /><ellipse cx={254} cy={292} rx={30} ry={22} fill="url(#ptc)" />
      {/* very thin, light hair: the scalp shows through; deeply receded temples, a thin front swept to the side */}
      <path d="M 111 214 C 106 152 142 114 200 114 C 258 114 294 152 289 214 C 287 188 283 170 275 160 C 267 148 256 144 246 146 C 232 140 214 140 200 146 C 184 140 166 142 152 150 C 138 158 120 180 111 214 Z" fill="#c4b496" opacity={0.78} />
      <path d="M 289 214 C 287 188 283 170 275 160 C 267 148 256 144 246 146 C 232 140 214 140 200 146 C 184 140 166 142 152 150 C 138 158 120 180 111 214" stroke="#a89878" strokeWidth={2.5} fill="none" />
      <path d="M 150 134 Q 196 118 262 132 M 146 148 Q 190 128 250 138 M 140 162 Q 170 146 214 144" stroke="#e2d6bc" strokeWidth={2.5} fill="none" />
      <path d="M 170 124 Q 200 118 232 124" stroke={SKIN} strokeWidth={6} fill="none" opacity={0.5} />
      <path d="M 112 210 C 110 192 114 178 122 168 M 288 210 C 290 192 286 178 278 168" stroke="#b3aa98" strokeWidth={7} strokeLinecap="round" fill="none" />
      {/* forehead lines */}
      <path d="M 160 176 Q 200 170 240 176 M 168 192 Q 200 188 232 192" stroke={SHADE} strokeWidth={2.2} fill="none" opacity={0.7} />
      {/* faint thin brows */}
      <g stroke="#a48e70" strokeWidth={5} strokeLinecap="round" fill="none">
        <path d={`M 136 ${232} Q 158 ${222} 184 ${226 + (mood === "stern" ? 4 : 0)}`} />
        <path d={`M 264 ${232} Q 242 ${222} 216 ${226 + (mood === "stern" ? 4 : 0)}`} />
      </g>
      {/* small, deep-set light-blue eyes; heavy upper lids drooping at the outer corners; puffy lower lids */}
      <Almond x={162} y={252} w={31} h={9.5} droop={5} f={-1} iris="#7fa8c2" px={look * 3} lid={0.4} id="pt-el" open={open} />
      <Almond x={238} y={252} w={31} h={9.5} droop={5} f={1} iris="#7fa8c2" px={look * 3} lid={0.4} id="pt-er" open={open} />
      <path d="M 144 240 Q 160 232 180 238 M 256 240 Q 240 232 220 238" stroke={INK} strokeWidth={2.4} fill="none" opacity={0.4} />
      <path d="M 148 264 Q 162 272 178 264 M 252 264 Q 238 272 222 264" stroke={INK} strokeWidth={2.2} fill="none" opacity={0.45} />
      <path d="M 150 270 Q 164 280 180 272 M 250 270 Q 236 280 220 272" stroke={SHADE} strokeWidth={3} fill="none" opacity={0.6} />
      {/* straight nose, slightly broad tip */}
      <path d="M 195 250 C 194 274 189 292 184 304 C 188 318 212 318 216 304 C 211 292 206 274 205 250" fill={SKIN} stroke={INK} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 185 308 q 6 5 11 0 M 204 308 q 6 5 11 0" stroke={INK} strokeWidth={2.6} fill="none" strokeLinecap="round" />
      <path d="M 199 258 L 199 296" stroke="#fff" strokeWidth={3} opacity={0.3} strokeLinecap="round" />
      {/* deep lines from the nose to the mouth */}
      <path d="M 180 310 Q 164 326 170 352 M 220 310 Q 236 326 230 352" stroke={SHADE} strokeWidth={3.4} fill="none" strokeLinecap="round" />
      <Blush y={298} dx={56} o={0.28} />
      {/* thin lips, narrow mouth, a one-sided smirk */}
      {cl(talk) > 0.05 ? <Mouth m={cl(talk)} y={340} w={15} /> : (
        <g>
          <path d={`M 182 ${342 + 2 * (1 - smirk)} Q 198 ${346} 218 ${338 - smirk * 4}`} stroke={INK} strokeWidth={3.8} fill="none" strokeLinecap="round" />
          <path d="M 188 351 Q 200 354 212 350" stroke="#c4806e" strokeWidth={3} fill="none" opacity={0.6} strokeLinecap="round" />
        </g>
      )}
      {/* small pointed chin */}
      <path d="M 190 376 Q 200 382 210 376" stroke={INK} strokeWidth={2.4} fill="none" opacity={0.4} strokeLinecap="round" />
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
