import React from "react";

// Muammar Gaddafi — cartoon caricature (SVG), same 400x800 box and props as the other rigs.
// What makes him recognisable, in every variant: a long face with a strong, slightly jutting chin; full lips with a
// heavy lower lip and the corners turned down; a broad nose with a rounded tip; heavy, hooded eyelids; thick brows;
// a big mass of tight black curls; olive-tan skin; clean-shaven.
// variant:
//   "young"   — Captain Gaddafi, the 1969 coup: slim smooth face, short tight curls, khaki army shirt with epaulettes.
//   "uniform" — the Colonel (1970s–2000s): white dress uniform, gold epaulettes and braid, rows of medals, peaked cap
//               with a gold band; often dark sunglasses (glasses prop).
//   "robe"    — Libyan dress: brown wool barracan wrapped over one shoulder on a cream gown, a round brown chechia cap,
//               the green brooch in the shape of Africa; big wavy hair at the sides.
//   "old"     — Sirte, October 2011: puffy, lined face, bags under the eyes, frizzy dyed hair, khaki field jacket over a
//               dark shirt with a scarf. `dirty` adds dust on the face and jacket (his capture, no blood).
// Animate: blink, talk, wave (raises his right arm; with the "uniform" it is the raised fist), look, mood.
export type GaddafiVariant = "young" | "uniform" | "robe" | "old";
export type GaddafiProps = {
  variant?: GaddafiVariant;
  mood?: "neutral" | "stern" | "proud" | "scared";
  glasses?: boolean;
  cap?: boolean;
  dirty?: boolean;
  blink?: number;
  talk?: number;
  wave?: number;
  /** 0..1: raises his right forearm with the index finger up (a warning) */
  point?: number;
  look?: number;
  height?: number;
};

const INK = "#1d1512";
const LINE = 6;
const SKIN = "#c08a62";
const SHADE = "#9c6a46";
const HAIR = "#15100d";

// a scalloped (curly) outline along an ellipse arc, from angle a0 to a1 (degrees, maths convention: 90 = top)
const curlArc = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n: number, jitter = 0) => {
  const pt = (a: number, k = 1) => [cx + rx * k * Math.cos((a * Math.PI) / 180), cy - ry * k * Math.sin((a * Math.PI) / 180)];
  const [x0, y0] = pt(a0);
  let d = `M ${x0.toFixed(1)} ${y0.toFixed(1)}`;
  for (let i = 1; i <= n; i++) {
    const a = a0 + ((a1 - a0) * i) / n;
    const [x, y] = pt(a, 1 + (jitter ? Math.sin(i * 2.3) * jitter : 0));
    const [px, py] = pt(a0 + ((a1 - a0) * (i - 1)) / n);
    const r = Math.hypot(x - px, y - py) * 0.62;
    d += ` A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 ${a1 < a0 ? 1 : 0} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
};

export const Gaddafi: React.FC<GaddafiProps> = ({ variant = "uniform", mood = "neutral", glasses = false, cap, dirty = false, blink = 0, talk = 0, wave = 0, point = 0, look = 0, height = 800 }) => {
  const young = variant === "young", uniform = variant === "uniform", robe = variant === "robe", old = variant === "old";
  const wearCap = cap ?? uniform;
  const open = 12 * (1 - Math.min(1, Math.max(0, blink)));
  const m = Math.min(1, Math.max(0, talk));
  const px = look * 4;
  const browTilt = mood === "stern" ? 8 : mood === "scared" ? -10 : mood === "proud" ? -3 : 0;
  const armAngle = wave * 150;
  const age = young ? 0 : old ? 1 : 0.55; // drives wrinkles, puffiness and hair volume
  const id = `gd-${variant}`;

  // hair mass: tight and close when young, a big frizzy halo when old
  const hrx = young ? 104 : old ? 134 : 122;
  const hry = young ? 102 : old ? 128 : 118;
  const hcy = young ? 220 : 210;

  const Eye: React.FC<{ x: number; f: 1 | -1 }> = ({ x, f }) => (
    <g>
      <ellipse cx={x} cy={258} rx={25} ry={11} fill={SHADE} opacity={0.45} />
      {open > 2 ? (
        <>
          <path d={`M ${x - 19 * f} 264 Q ${x} ${263 - open * 1.1} ${x + 18 * f} 263 Q ${x} ${267 + open * 0.55} ${x - 19 * f} 264 Z`} fill="#f3eadc" stroke={INK} strokeWidth={2.5} />
          <circle cx={x + px} cy={265} r={Math.min(8, open * 0.66)} fill="#24160e" />
          <circle cx={x + px + 2.5} cy={262} r={2} fill="#fff" />
          {/* heavy, hooded upper lid: covers the top of the eye */}
          <path d={`M ${x - 21 * f} 263 Q ${x} ${253 - open * 0.25} ${x + 20 * f} 262 L ${x + 18 * f} 264 Q ${x} ${262 - open * 0.55} ${x - 19 * f} 265 Z`} fill={SKIN} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        </>
      ) : (
        <path d={`M ${x - 18 * f} 265 Q ${x} 270 ${x + 17 * f} 264`} fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
      )}
      {/* bags under the eyes, deeper with age */}
      <path d={`M ${x - 15 * f} 279 Q ${x} ${285 + age * 6} ${x + 14 * f} 278`} fill="none" stroke={SHADE} strokeWidth={2.5 + age * 1.5} strokeLinecap="round" />
      {age > 0.8 && <path d={`M ${x - 12 * f} 289 Q ${x} 296 ${x + 12 * f} 288`} fill="none" stroke={SHADE} strokeWidth={2.5} strokeLinecap="round" />}
    </g>
  );

  const shirt = young ? "#a9935f" : uniform ? "#f2efe6" : robe ? "#efe4cc" : "#8c7f5a";

  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <defs>
        <radialGradient id={`${id}-dust`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#8a7a62" stopOpacity="0.55" /><stop offset="1" stopColor="#8a7a62" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* legs / long gown */}
      {robe ? null : (
        <path d="M 172 650 L 166 760 M 228 650 L 234 760" stroke={young ? "#8f7b4c" : uniform ? "#e6e2d6" : "#4a4236"} strokeWidth={22} strokeLinecap="round" />
      )}
      <g fill={uniform ? "#111" : INK}>
        <ellipse cx={156} cy={766} rx={24} ry={10} />
        <ellipse cx={246} cy={766} rx={24} ry={10} />
      </g>

      {/* left arm (viewer's right), resting */}
      <path d="M 296 470 Q 322 540 312 612" stroke={robe ? "#7a5232" : shirt} strokeWidth={26} fill="none" strokeLinecap="round" />
      <path d="M 296 470 Q 322 540 312 612" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.5} />
      {uniform && <path d="M 300 590 L 322 594" stroke="#c9a640" strokeWidth={6} />}
      <circle cx={312} cy={618} r={13} fill={SKIN} stroke={INK} strokeWidth={4} />

      {/* body */}
      {robe ? (
        <g>
          {/* cream gown to the feet */}
          <path d="M 200 398 C 286 398 304 480 304 560 L 314 760 L 86 760 L 96 560 C 96 480 114 398 200 398 Z" fill="#efe4cc" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          {/* brown barracan: over his left shoulder, across the chest and down the right side */}
          <path d="M 300 420 C 318 520 320 650 312 768 L 200 768 C 214 650 210 560 150 470 C 180 430 250 404 300 420 Z" fill="#7a5232" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M 108 440 C 96 560 92 680 96 768 L 160 768 C 150 650 150 560 150 470 Z" fill="#7a5232" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M 170 470 C 220 520 236 620 230 760 M 250 440 C 280 520 290 640 286 760" stroke="#5e3d24" strokeWidth={4} fill="none" />
          {/* the green Africa brooch */}
          <g transform="translate(244 470) scale(0.9)">
            <path d="M -14 -26 C -4 -30 10 -28 18 -22 L 26 -6 C 22 4 14 6 12 16 C 10 26 2 32 -2 34 C -6 24 -8 14 -10 6 C -18 2 -26 -6 -24 -14 Z" fill="#1f8a3a" stroke="#c9a640" strokeWidth={3} strokeLinejoin="round" />
          </g>
        </g>
      ) : (
        <path d="M 200 398 C 292 398 312 482 308 566 C 304 640 264 676 200 676 C 136 676 96 640 92 566 C 88 482 108 398 200 398 Z" fill={shirt} stroke={INK} strokeWidth={LINE} />
      )}
      {young && (
        <g>
          {/* khaki shirt: open collar, button placket, two flap pockets, epaulettes with captain's stars */}
          <path d="M 162 402 L 186 446 L 200 420 L 214 446 L 238 402" fill="#b9a46c" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 200 420 L 200 668" stroke="#8a7748" strokeWidth={4} />
          {[480, 530, 580, 630].map((y) => <circle key={y} cx={200} cy={y} r={4} fill="#6d5c36" />)}
          {[132, 222].map((x) => <g key={x}><rect x={x} y={470} width={46} height={44} rx={4} fill="none" stroke="#8a7748" strokeWidth={4} /><path d={`M ${x} 482 h 46`} stroke="#8a7748" strokeWidth={4} /></g>)}
          {[[120, 416, -18], [280, 416, 18]].map(([x, y, r], i) => <g key={i} transform={`rotate(${r} ${x} ${y})`}><rect x={x - 26} y={y - 9} width={52} height={18} rx={6} fill="#a08c58" stroke={INK} strokeWidth={3} /><circle cx={x - 8} cy={y} r={3.5} fill="#e3c25a" /><circle cx={x + 8} cy={y} r={3.5} fill="#e3c25a" /></g>)}
        </g>
      )}
      {uniform && (
        <g>
          {/* white dress jacket: high collar, gold buttons, braid, a block of medal ribbons */}
          <path d="M 170 400 L 200 432 L 230 400" fill="none" stroke="#c9a640" strokeWidth={6} />
          <path d="M 200 432 L 200 668" stroke="#d8d3c4" strokeWidth={4} />
          {[470, 520, 570, 620].map((y) => <circle key={y} cx={200} cy={y} r={6} fill="#d4af37" stroke={INK} strokeWidth={2} />)}
          {/* medals: a big block of coloured ribbon bars on his left breast */}
          <g transform="translate(220 452)">
            {Array.from({ length: 5 }, (_, r) => Array.from({ length: 4 }, (_, c) => (
              <rect key={`${r}-${c}`} x={c * 15} y={r * 11} width={14} height={10} fill={["#1f8a3a", "#c0392b", "#d4af37", "#2c4a8a", "#111", "#e9e2c9"][(r * 4 + c * 3) % 6]} stroke={INK} strokeWidth={1.5} />
            )))}
            <circle cx={30} cy={76} r={12} fill="#d4af37" stroke={INK} strokeWidth={2.5} /><path d="M 24 66 L 30 58 L 36 66" fill="#c0392b" />
          </g>
          {/* gold aiguillette from the right shoulder */}
          <path d="M 116 420 C 120 470 150 500 196 496 M 120 422 C 130 486 160 516 196 512" stroke="#d4af37" strokeWidth={5} fill="none" />
          {/* gold epaulettes with fringe */}
          {[[118, 414, -16], [282, 414, 16]].map(([x, y, r], i) => (
            <g key={i} transform={`rotate(${r} ${x} ${y})`}>
              <rect x={x - 32} y={y - 12} width={64} height={24} rx={10} fill="#d4af37" stroke={INK} strokeWidth={3} />
              {Array.from({ length: 7 }, (_, k) => <path key={k} d={`M ${x - 28 + k * 9} ${y + 12} v 14`} stroke="#c9a640" strokeWidth={4} />)}
            </g>
          ))}
          <rect x={98} y={600} width={204} height={20} fill="#d4af37" stroke={INK} strokeWidth={3} />
        </g>
      )}
      {old && (
        <g>
          {/* khaki field jacket open over a dark shirt, a scarf round the neck */}
          <path d="M 178 404 L 200 520 L 222 404 Z" fill="#2a2a26" />
          <path d="M 120 418 C 104 480 104 600 112 660 L 190 668 L 196 520 L 176 404 Z" fill="#8c7f5a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M 280 418 C 296 480 296 600 288 660 L 210 668 L 204 520 L 224 404 Z" fill="#8c7f5a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          {[[126, 520], [232, 520]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width={44} height={44} rx={4} fill="#7d7150" stroke={INK} strokeWidth={3} /><path d={`M ${x} ${y + 12} h 44`} stroke={INK} strokeWidth={3} /></g>)}
          <path d="M 160 400 C 170 430 230 430 240 400 C 236 416 220 440 214 470 L 196 470 C 190 444 168 420 160 400 Z" fill="#6b4a3a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        </g>
      )}
      {dirty && <g><ellipse cx={150} cy={560} rx={60} ry={40} fill={`url(#${id}-dust)`} /><ellipse cx={260} cy={620} rx={50} ry={34} fill={`url(#${id}-dust)`} /></g>}

      {/* right arm (viewer's left): waves / raises a fist — or, with `point`, a raised warning finger */}
      {point > 0 ? (() => {
        const k = Math.min(1, point);
        const ex = 104 - 74 * k, ey = 470 + 120 * (1 - k) + 10 * k, hx = ex + (88 - ex) * (1 - k) + 6 * k, hy = 618 * (1 - k) + 330 * k;
        const sleeve = robe ? "#efe4cc" : shirt;
        return (
          <g>
            <path d={`M 104 470 L ${ex} ${ey} L ${hx} ${hy}`} stroke={sleeve} strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d={`M 104 470 L ${ex} ${ey} L ${hx} ${hy}`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.5} />
            <g transform={`translate(${hx} ${hy - 6})`}>
              <rect x={-16} y={-18} width={32} height={30} rx={11} fill={SKIN} stroke={INK} strokeWidth={4} />
              <rect x={-6} y={-60 * k - 14} width={13} height={60 * k + 4} rx={6.5} fill={SKIN} stroke={INK} strokeWidth={4} />
            </g>
          </g>
        );
      })() : (
      <g transform={`rotate(${armAngle} 104 470)`}>
        <path d="M 104 470 Q 78 540 88 612" stroke={robe ? "#efe4cc" : shirt} strokeWidth={26} fill="none" strokeLinecap="round" />
        <path d="M 104 470 Q 78 540 88 612" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.5} />
        {uniform && <path d="M 78 590 L 100 594" stroke="#c9a640" strokeWidth={6} />}
        <circle cx={88} cy={618} r={13} fill={SKIN} stroke={INK} strokeWidth={4} />
      </g>
      )}

      {/* neck */}
      <path d="M 170 360 L 170 404 L 230 404 L 230 360 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      {uniform && <path d="M 166 392 L 234 392 L 236 408 L 164 408 Z" fill="#f2efe6" stroke={INK} strokeWidth={4} />}

      {/* the curly hair mass behind the head (puffs out at the temples and over the ears) */}
      <path d={`${curlArc(200, hcy, hrx, hry, 215, -35, young ? 18 : 22, old ? 0.04 : 0)} ${curlArc(200, hcy, hrx * 0.93, hry * 0.85, -35, -145, 6)} Z`}
        fill={HAIR} stroke={INK} strokeWidth={4} strokeLinejoin="round" />

      {/* ears */}
      <ellipse cx={young ? 117 : 110} cy={276} rx={15} ry={26} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <ellipse cx={young ? 283 : 290} cy={276} rx={15} ry={26} fill={SKIN} stroke={INK} strokeWidth={LINE} />

      <g transform={young ? "translate(12 0) scale(0.94 1)" : undefined}>
      {/* head: long face, broad cheekbones, a strong jutting chin; fuller and heavier with age */}
      <path d={`M 200 128 C 260 128 288 172 288 236 C ${288 + age * 6} 300 ${282 + age * 8} 344 ${262 + age * 6} 376 C 248 398 ${232 + age * 4} 418 200 420 C ${168 - age * 4} 418 152 398 ${138 - age * 6} 376 C ${118 - age * 8} 344 ${112 - age * 6} 300 112 236 C 112 172 140 128 200 128 Z`}
        fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* chin: the forward, cleft-less block */}
      <path d="M 176 404 Q 200 414 224 404" stroke={SHADE} strokeWidth={3} fill="none" strokeLinecap="round" />
      {/* cheekbone shade */}
      <path d="M 128 300 Q 140 330 160 338 M 272 300 Q 260 330 240 338" stroke={SHADE} strokeWidth={3} fill="none" opacity={0.7} />
      {/* jowls when old */}
      </g>
      {age > 0.8 && <path d="M 136 372 Q 150 396 172 404 M 264 372 Q 250 396 228 404" stroke={SHADE} strokeWidth={3.5} fill="none" strokeLinecap="round" />}
      {/* forehead lines */}
      {age > 0.3 && !wearCap && <path d={`M 160 ${200} Q 200 ${194} 240 200 M 166 ${214} Q 200 ${209} 234 214${age > 0.8 ? " M 172 186 Q 200 181 228 186" : ""}`} stroke={SHADE} strokeWidth={2.5} fill="none" strokeLinecap="round" />}

      {/* front hair: curls over the top of the forehead (hidden under a cap) */}
      {!wearCap && (
        <path d={`${curlArc(200, hcy + 4, hrx * 0.92, hry * 0.9, 165, 15, young ? 12 : 14, old ? 0.05 : 0)} C 268 ${young ? 186 : 194} 240 ${young ? 176 : 184} 200 ${young ? 178 : 186} C 160 ${young ? 176 : 184} 132 ${young ? 186 : 194} ${200 - hrx * 0.92 * 0.966} ${hcy + 4 - hry * 0.9 * 0.259} Z`}
          fill={HAIR} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      )}
      {!wearCap && Array.from({ length: young ? 6 : 9 }, (_, i) => (
        <path key={i} d={`M ${148 + i * (104 / (young ? 5 : 8))} ${hcy - hry * 0.82 + (i % 2) * 12} q 6 -8 12 0`} stroke="#4a3c33" strokeWidth={3} fill="none" strokeLinecap="round" />
      ))}

      {/* robe: the round brown chechia sits on top of the curls */}
      {robe && (
        <g>
          <path d="M 128 152 C 128 96 272 96 272 152 L 268 176 C 230 166 170 166 132 176 Z" fill="#6e4a2e" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 134 162 C 170 154 230 154 266 162" stroke="#5a3a22" strokeWidth={5} fill="none" />
        </g>
      )}

      {/* uniform: peaked officer's cap — white crown, black band with gold leaves, black visor, gold eagle */}
      {wearCap && (
        <g>
          <path d={curlArc(200, 236, 112, 70, 200, 160, 3)} fill="none" />
          {/* curls sticking out under the cap at the temples */}
          <path d={`${curlArc(118, 214, 22, 40, 250, 110, 4)} Z`} fill={HAIR} stroke={INK} strokeWidth={3} />
          <path d={`${curlArc(282, 214, 22, 40, -70, 70, 4)} Z`} fill={HAIR} stroke={INK} strokeWidth={3} />
          <path d="M 90 150 C 90 92 310 92 310 150 C 300 170 280 182 270 186 L 130 186 C 120 182 100 170 90 150 Z" fill="#f4f1ea" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 126 170 L 274 170 L 274 204 L 126 204 Z" fill="#1a1a1a" stroke={INK} strokeWidth={4} />
          {Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx={138 + i * 18} cy={187} rx={7} ry={4} fill="#d4af37" transform={`rotate(${i % 2 ? 25 : -25} ${138 + i * 18} 187)`} />)}
          <path d="M 120 200 C 150 232 250 232 280 200 C 262 216 230 222 200 222 C 170 222 138 216 120 200 Z" fill="#111" stroke={INK} strokeWidth={4} />
          <path d="M 186 132 L 200 120 L 214 132 L 208 150 L 192 150 Z" fill="#d4af37" stroke={INK} strokeWidth={3} />
          <path d="M 176 136 Q 200 128 224 136" stroke="#d4af37" strokeWidth={5} fill="none" />
        </g>
      )}

      {/* brows: thick and dark, slightly arched */}
      <g fill={HAIR}>
        <path d={`M 128 ${242 + browTilt * 0.2} C 140 ${228} 166 ${226 - browTilt * 0.3} 188 ${236 + browTilt} L 186 ${247 + browTilt} C 166 ${239 - browTilt * 0.3} 144 ${241} 130 ${251 + browTilt * 0.2} Z`} />
        <path d={`M 272 ${242 + browTilt * 0.2} C 260 ${228} 234 ${226 - browTilt * 0.3} 212 ${236 + browTilt} L 214 ${247 + browTilt} C 234 ${239 - browTilt * 0.3} 256 ${241} 270 ${251 + browTilt * 0.2} Z`} />
      </g>
      <Eye x={158} f={1} />
      <Eye x={242} f={-1} />

      {/* sunglasses: dark rounded aviators */}
      {glasses && (
        <g>
          <path d="M 124 256 C 124 244 192 242 192 256 C 192 282 180 296 158 296 C 136 296 124 282 124 256 Z" fill="#141414" stroke={INK} strokeWidth={4} />
          <path d="M 276 256 C 276 244 208 242 208 256 C 208 282 220 296 242 296 C 264 296 276 282 276 256 Z" fill="#141414" stroke={INK} strokeWidth={4} />
          <path d="M 192 256 Q 200 250 208 256 M 124 254 L 106 250 M 276 254 L 294 250" stroke="#b8a060" strokeWidth={4} fill="none" />
          <path d="M 136 258 q 10 -6 22 -4 M 220 258 q 10 -6 22 -4" stroke="#fff" strokeOpacity={0.35} strokeWidth={4} fill="none" strokeLinecap="round" />
        </g>
      )}

      {/* nose: broad, rounded tip, wide nostrils */}
      <path d="M 194 268 C 192 290 186 306 178 318 C 176 334 190 340 200 336 C 210 340 224 334 222 318 C 214 306 208 290 206 268" fill={SKIN} stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 184 326 q 6 6 12 1 M 204 327 q 6 5 12 -1" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
      {/* deep folds from the nose to the mouth corners */}
      <path d={`M 172 318 Q ${160 - age * 4} 344 ${166 - age * 2} 372 M 228 318 Q ${240 + age * 4} 344 ${234 + age * 2} 372`} stroke={SHADE} strokeWidth={3 + age * 1.5} fill="none" strokeLinecap="round" />

      {/* mouth: full lips, heavy lower lip, corners down */}
      {m > 0.05 ? (
        <g>
          <path d={`M 172 360 Q 200 ${352 - m * 2} 228 360 Q 222 ${372 + m * 16} 200 ${376 + m * 16} Q 178 ${372 + m * 16} 172 360 Z`} fill="#4a1914" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
          <path d={`M 178 ${370 + m * 14} Q 200 ${384 + m * 18} 222 ${370 + m * 14}`} stroke="#9a5a48" strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
      ) : (
        <g>
          {/* upper lip */}
          <path d="M 172 362 C 182 352 194 354 200 357 C 206 354 218 352 228 362 C 214 364 186 364 172 362 Z" fill="#8a4e3e" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          {/* lower lip, fuller and pushed out */}
          <path d={`M 174 362 C 182 ${380 + (mood === "scared" ? 4 : 0)} 218 ${380 + (mood === "scared" ? 4 : 0)} 226 362 C 214 366 186 366 174 362 Z`} fill="#a05e4c" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          {/* corners turned down */}
          <path d={mood === "proud" ? "M 172 362 l -5 -2 M 228 362 l 5 -2" : "M 172 362 l -6 6 M 228 362 l 6 6"} stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
        </g>
      )}

      {/* stubble when old */}
      {old && <path d="M 140 360 C 150 400 180 418 200 418 C 220 418 250 400 260 360 C 250 384 230 400 200 402 C 170 400 150 384 140 360 Z" fill="#3a3028" opacity={0.18} />}
      {dirty && <g><ellipse cx={150} cy={300} rx={34} ry={22} fill={`url(#${id}-dust)`} /><ellipse cx={250} cy={210} rx={40} ry={24} fill={`url(#${id}-dust)`} /><ellipse cx={232} cy={380} rx={26} ry={16} fill={`url(#${id}-dust)`} /></g>}
    </svg>
  );
};
