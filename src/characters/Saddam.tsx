import React from "react";
import { HideRightArm } from "./SyriaCast";

// Saddam Hussein — cartoon caricature (SVG). Draws in a 400x800 box; size it with `height`.
// variant: "uniform" (olive general's uniform + black beret), "suit", "captured" (2003: grey beard, messy hair),
//          "young" (1959: slim, no mustache grey, open shirt).
// Animate from the scene: blink (0..1 closes the eyes), talk (0..1 opens the mouth), wave (0..1 raises the right arm),
// look (-1..1 moves the pupils), mood: "neutral" | "stern" | "smug" | "smile".
export type SaddamVariant = "uniform" | "suit" | "captured" | "young";
export type SaddamMood = "neutral" | "stern" | "smug" | "smile";
export type SaddamProps = {
  variant?: SaddamVariant;
  mood?: SaddamMood;
  blink?: number;
  talk?: number;
  wave?: number;
  /** 0..1 raises BOTH arms (hands up) */
  surrender?: number;
  look?: number;
  height?: number;
  style?: React.CSSProperties;
};

const INK = "#1d1512";

// Scalloped (tufty) outline along an ellipse arc, from angle a0 to a1 (degrees, SVG y-down), n bumps.
const scallop = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n: number, amp: number, jitter = 0) => {
  const pt = (a: number, k = 1) => [cx + rx * k * Math.cos((a * Math.PI) / 180), cy + ry * k * Math.sin((a * Math.PI) / 180)];
  let d = "";
  for (let i = 0; i <= n; i++) {
    const a = a0 + ((a1 - a0) * i) / n;
    const [x, y] = pt(a);
    if (i === 0) { d += `M ${x.toFixed(1)} ${y.toFixed(1)} `; continue; }
    const am = a - (a1 - a0) / n / 2;
    const k = 1 + amp * (1 + jitter * Math.sin(i * 2.7));
    const [qx, qy] = pt(am, k);
    d += `Q ${qx.toFixed(1)} ${qy.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)} `;
  }
  return d;
};
// deterministic strand list for beard/hair texture
const strands = (n: number, seed: number, box: [number, number, number, number]) =>
  Array.from({ length: n }, (_, i) => {
    const r = (k: number) => { const v = Math.sin((i + 1) * 12.9898 * k + seed * 78.233) * 43758.5453; return v - Math.floor(v); };
    const [x0, y0, w, h] = box;
    return { x: x0 + r(1) * w, y: y0 + r(2) * h, dx: (r(3) - 0.5) * 14, len: 10 + r(4) * 14, light: r(5) > 0.55 };
  });
const LINE = 6;

const palette = (v: SaddamVariant) => ({
  skin: v === "captured" ? "#b98a66" : "#c79067",
  skinShade: v === "captured" ? "#9a6e4f" : "#a8724d",
  hair: v === "captured" ? "#3e3a36" : "#17110f",
  hairHi: v === "captured" ? "#8a857e" : "#3a2c26",
  stache: v === "captured" ? "#211d1a" : "#120c0a",
  brow: v === "captured" ? "#2b2724" : "#120c0a",
});

export const Saddam: React.FC<SaddamProps> = ({
  variant = "uniform",
  mood = "neutral",
  blink = 0,
  talk = 0,
  wave = 0,
  surrender = 0,
  look = 0,
  height = 800,
  style,
}) => {
  const hideR = React.useContext(HideRightArm);
  const c = palette(variant);
  const young = variant === "young";
  const captured = variant === "captured";

  // ── eyes
  const lid = Math.min(1, Math.max(0, blink));
  const eyeOpen = 16 * (1 - lid);
  const px = look * 5;
  const lidDrop = (mood === "smug" ? 6 : mood === "stern" ? 4 : 2) + (captured ? 3 : 0); // heavy upper lids are part of the likeness
  const browTilt = mood === "stern" ? 9 : mood === "smug" ? -4 : mood === "smile" ? -6 : 2;

  const Eye: React.FC<{ x: number; flip: 1 | -1 }> = ({ x, flip }) => {
    const id = `eye${x}`;
    const top = 262 - eyeOpen;
    // almond: outer corner a touch lower, as in his photos
    const almond = `M ${x - 22 * flip} ${265} Q ${x - 2 * flip} ${262 - eyeOpen * 1.7} ${x + 20 * flip} ${260} Q ${x} ${265 + eyeOpen * 1.0} ${x - 22 * flip} ${265} Z`;
    const lidY = 262 - eyeOpen * 0.75 + lidDrop; // the upper lid hides the top of the iris
    return (
      <g>
        <defs><clipPath id={id}><path d={almond} /></clipPath></defs>
        {eyeOpen > 2 ? (
          <>
            <path d={almond} fill="#f6efe4" />
            <g clipPath={`url(#${id})`}>
              <circle cx={x + px} cy={263} r={10.5} fill="#2b1a10" />
              <circle cx={x + px + 3} cy={260} r={2.4} fill="#fff" />
              <path d={`M ${x - 26} ${top - 30} H ${x + 26} V ${260} Q ${x - 2 * flip} ${2 * lidY - 262} ${x - 26} ${265} Z`} fill={c.skinShade} />
            </g>
            <path d={`M ${x - 22 * flip} ${265} Q ${x - 2 * flip} ${2 * lidY - 262} ${x + 20 * flip} ${260}`} fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
            <path d={almond} fill="none" stroke={INK} strokeWidth={2.5} />
            {/* lid crease */}
            <path d={`M ${x - 20 * flip} ${252} Q ${x} ${top - 12} ${x + 18 * flip} ${249}`} fill="none" stroke={c.skinShade} strokeWidth={3} strokeLinecap="round" />
          </>
        ) : (
          <path d={`M ${x - 20 * flip} ${264} Q ${x} ${268} ${x + 18 * flip} ${260}`} fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
        )}
        {/* under-eye bags */}
        <path d={`M ${x - 15 * flip} ${276} Q ${x} ${284} ${x + 14 * flip} ${274}`} fill="none" stroke={c.skinShade} strokeWidth={3} strokeLinecap="round" />
      </g>
    );
  };

  // ── mouth (under the mustache)
  const m = Math.min(1, Math.max(0, talk));
  const smile = mood === "smile" || mood === "smug";

  // ── right arm (viewer's left) waves
  const armAngle = Math.max(wave, surrender) * 150;

  const torsoFill = variant === "uniform" ? "#5a6236" : variant === "suit" ? "#20263a" : captured ? "#3f3b38" : "#e9e1d0";

  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible", ...style }}>
      {/* ── legs */}
      <g stroke={INK} strokeWidth={LINE} strokeLinecap="round" fill="none">
        <path d="M 170 650 L 162 760" />
        <path d="M 232 650 L 240 760" />
      </g>
      <g fill={INK}>
        <ellipse cx={150} cy={764} rx={24} ry={10} />
        <ellipse cx={252} cy={764} rx={24} ry={10} />
      </g>

      {/* ── left arm (viewer's right), resting */}
      {!hideR && <g transform={`rotate(${-surrender * 150} 300 470)`}>
        <path d="M 300 470 Q 330 540 318 610" stroke={INK} strokeWidth={LINE} fill="none" strokeLinecap="round" />
        <circle cx={318} cy={614} r={11} fill={c.skin} stroke={INK} strokeWidth={4} />
      </g>}

      {/* ── body */}
      <path
        d={young
          ? "M 200 400 C 280 400 300 480 296 560 C 292 630 260 670 200 670 C 140 670 108 630 104 560 C 100 480 120 400 200 400 Z"
          : "M 200 395 C 300 395 322 485 318 570 C 314 645 270 680 200 680 C 130 680 86 645 82 570 C 78 485 100 395 200 395 Z"}
        fill={torsoFill} stroke={INK} strokeWidth={LINE}
      />

      {variant === "uniform" && (
        <g>
          {/* collar + red general's tabs */}
          <path d="M 160 402 L 200 450 L 240 402" fill="#4b5230" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <rect x={162} y={410} width={18} height={10} rx={2} fill="#b3261e" transform="rotate(48 171 415)" />
          <rect x={220} y={410} width={18} height={10} rx={2} fill="#b3261e" transform="rotate(-48 229 415)" />
          {/* epaulettes */}
          <rect x={98} y={430} width={58} height={16} rx={6} fill="#4b5230" stroke={INK} strokeWidth={4} transform="rotate(-18 127 438)" />
          <rect x={244} y={430} width={58} height={16} rx={6} fill="#4b5230" stroke={INK} strokeWidth={4} transform="rotate(18 273 438)" />
          <circle cx={118} cy={441} r={4} fill="#d4af37" /><circle cx={134} cy={436} r={4} fill="#d4af37" />
          <circle cx={282} cy={441} r={4} fill="#d4af37" /><circle cx={266} cy={436} r={4} fill="#d4af37" />
          {/* buttons, pockets, belt */}
          {[475, 520, 565].map((y) => <circle key={y} cx={200} cy={y} r={5} fill="#c9a640" stroke={INK} strokeWidth={2} />)}
          <path d="M 130 490 h 46 v 30 h -46 Z M 224 490 h 46 v 30 h -46 Z" fill="none" stroke={INK} strokeWidth={3} />
          <rect x={93} y={590} width={214} height={22} fill="#2d2418" stroke={INK} strokeWidth={4} />
          <rect x={186} y={586} width={28} height={30} rx={3} fill="#c9a640" stroke={INK} strokeWidth={3} />
        </g>
      )}
      {variant === "suit" && (
        <g>
          <path d="M 165 400 L 200 520 L 235 400 Z" fill="#f4f1ea" stroke={INK} strokeWidth={4} />
          <path d="M 193 418 L 207 418 L 212 500 L 200 515 L 188 500 Z" fill="#8c1c1c" stroke={INK} strokeWidth={3} />
          <path d="M 160 402 L 200 530 M 240 402 L 200 530" stroke={INK} strokeWidth={4} />
          <path d="M 150 405 L 185 470 L 170 480 Z M 250 405 L 215 470 L 230 480 Z" fill="#161b2b" stroke={INK} strokeWidth={3} />
          {[560, 600].map((y) => <circle key={y} cx={200} cy={y} r={5} fill="#0e1220" stroke={INK} strokeWidth={2} />)}
        </g>
      )}
      {captured && (
        <g>
          <path d="M 170 400 Q 200 430 230 400" fill="none" stroke={INK} strokeWidth={4} />
          <path d="M 200 420 L 200 560" stroke="#2c2927" strokeWidth={4} />
          {[450, 490, 530].map((y) => <circle key={y} cx={200} cy={y} r={4} fill="#2c2927" />)}
          {/* dust smudges */}
          <ellipse cx={140} cy={600} rx={22} ry={10} fill="#5a544f" opacity={0.6} />
          <ellipse cx={262} cy={520} rx={16} ry={8} fill="#5a544f" opacity={0.6} />
        </g>
      )}
      {young && (
        <g>
          <path d="M 170 402 L 200 455 L 230 402" fill="#d9d0bd" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 200 455 L 200 650" stroke="#b9ae98" strokeWidth={3} />
          {[490, 540, 590].map((y) => <circle key={y} cx={200} cy={y} r={4} fill="#b9ae98" />)}
        </g>
      )}

      {/* ── right arm (viewer's left), waves */}
      <g transform={`rotate(${armAngle} 100 470)`}>
        <path d="M 100 470 Q 70 540 82 610" stroke={INK} strokeWidth={LINE} fill="none" strokeLinecap="round" />
        <circle cx={82} cy={614} r={11} fill={c.skin} stroke={INK} strokeWidth={4} />
      </g>

      {/* ── neck */}
      <path d="M 168 360 L 168 405 L 232 405 L 232 360 Z" fill={c.skinShade} stroke={INK} strokeWidth={4} />

      {/* ── ears */}
      <ellipse cx={young ? 104 : 92} cy={272} rx={18} ry={28} fill={c.skin} stroke={INK} strokeWidth={LINE} />
      <ellipse cx={young ? 296 : 308} cy={272} rx={18} ry={28} fill={c.skin} stroke={INK} strokeWidth={LINE} />
      <path d={young ? "M 100 262 q 8 10 0 22 M 300 262 q -8 10 0 22" : "M 88 262 q 8 10 0 22 M 312 262 q -8 10 0 22"} stroke={c.skinShade} strokeWidth={4} fill="none" />

      {/* ── head: broad face, strong wide jaw, a little double chin */}
      <path
        d={young
          ? "M 200 120 C 268 120 296 170 296 240 C 296 320 262 378 200 380 C 138 378 104 320 104 240 C 104 170 132 120 200 120 Z"
          : "M 200 122 C 282 122 312 176 312 244 C 312 300 306 338 284 364 C 260 392 230 402 200 402 C 170 402 140 392 116 364 C 94 338 88 300 88 244 C 88 176 118 122 200 122 Z"}
        fill={c.skin} stroke={INK} strokeWidth={LINE}
      />
      {/* nasolabial folds */}
      <path d="M 170 318 Q 150 340 154 366" stroke={c.skinShade} strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M 230 318 Q 250 340 246 366" stroke={c.skinShade} strokeWidth={4} fill="none" strokeLinecap="round" />
      {/* jaw / cheek shading */}
      {!young && <path d="M 140 360 Q 200 404 260 360 Q 200 384 140 360 Z" fill={c.skinShade} opacity={0.55} />}
      {!young && !captured && <path d="M 168 384 Q 200 396 232 384" stroke={c.skinShade} strokeWidth={4} fill="none" strokeLinecap="round" />}
      <path d="M 118 300 Q 128 336 152 350" stroke={c.skinShade} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.8} />
      <path d="M 282 300 Q 272 336 248 350" stroke={c.skinShade} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.8} />

      {/* ── captured (Dec 2003): long, bushy salt-and-pepper beard — dark round the mouth and chin, white at the sides */}
      {captured && (
        <g>
          <defs>
            <radialGradient id="beardGrad" cx={200} cy={380} r={150} gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#2e2a27" />
              <stop offset="0.22" stopColor="#57514b" />
              <stop offset="0.5" stopColor="#a39d94" />
              <stop offset="1" stopColor="#ddd8cf" />
            </radialGradient>
          </defs>
          <path
            d={scallop(200, 250, 122, 232, 182, -2, 18, 0.07, 0.6) +
              "L 302 252 Q 290 300 254 320 Q 228 312 200 316 Q 172 312 146 320 Q 110 300 98 252 Z"}
            fill="url(#beardGrad)" stroke={INK} strokeWidth={5} strokeLinejoin="round"
          />
          <g strokeLinecap="round" fill="none">
            {strands(70, 3, [100, 300, 200, 175]).map((t, i) => {
              const inside = ((t.x - 200) / 118) ** 2 + ((t.y - 250) / 224) ** 2 < 0.92 && t.y > 322;
              return inside ? (
                <path key={i} d={`M ${t.x} ${t.y} q ${t.dx} ${t.len / 2} ${t.dx / 2} ${t.len}`}
                  stroke={t.light ? "#e4ded4" : "#1c1816"} strokeWidth={2.4} opacity={t.light ? 0.75 : 0.6} />
              ) : null;
            })}
          </g>
        </g>
      )}

      {/* ── hair: thick, black, combed straight back (captured: long, wild, wavy, falling over the ears) */}
      {captured ? (
        <g>
          <defs>
            <radialGradient id="hairGrad" cx={200} cy={150} r={170} gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#2a2522" />
              <stop offset="0.7" stopColor="#3a3531" />
              <stop offset="1" stopColor="#6e6861" />
            </radialGradient>
          </defs>
          <path
            d={scallop(200, 250, 140, 146, 150, 390, 22, 0.065, 0.9) +
              "L 300 270 Q 302 204 266 180 Q 232 162 200 166 Q 168 162 134 180 Q 98 204 100 270 Z"}
            fill="url(#hairGrad)" stroke={INK} strokeWidth={LINE} strokeLinejoin="round"
          />
          <g stroke="#8f8981" strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.85}>
            <path d="M 112 200 q 4 -40 40 -66" /><path d="M 152 130 q 30 -18 58 -10" /><path d="M 226 120 q 32 6 46 28" />
            <path d="M 288 188 q -2 -34 -26 -58" /><path d="M 92 250 q -8 -28 6 -60" /><path d="M 308 250 q 8 -28 -6 -60" />
          </g>
          <g stroke="#14110f" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.8}>
            <path d="M 130 150 q 20 -26 56 -30" /><path d="M 214 118 q 30 0 54 24" /><path d="M 104 236 q -2 -30 14 -52" />
          </g>
        </g>
      ) : (
        <path
          d={young
            ? "M 104 236 C 96 168 130 104 200 102 C 270 104 304 168 296 236 C 290 196 278 172 258 160 C 236 148 220 146 200 146 C 176 146 158 150 140 162 C 120 176 110 200 104 236 Z"
            : "M 90 236 C 76 160 116 84 204 80 C 292 84 326 160 310 236 C 306 206 298 188 284 178 C 270 168 252 168 236 170 C 222 164 182 164 166 170 C 148 168 130 168 116 178 C 102 188 94 206 90 236 Z"}
          fill={c.hair} stroke={INK} strokeWidth={LINE} strokeLinejoin="round"
        />
      )}
      {/* comb lines + grey temples (uniform/suit) */}
      {!captured && !young && (
        <g stroke={c.hairHi} strokeWidth={4} fill="none" strokeLinecap="round">
          <path d="M 140 118 Q 204 96 266 118" />
          <path d="M 124 140 Q 204 112 284 140" />
          <path d="M 116 160 Q 204 134 292 160" />
        </g>
      )}
      {/* ── beret (uniform), pulled down to his right */}
      {variant === "uniform" && (
        <g transform="translate(200 132) rotate(-7) scale(0.86) translate(-200 -150)">
          <path d="M 92 176 C 80 112 150 66 236 72 C 306 78 340 126 318 170 C 304 156 262 148 204 150 C 150 152 114 160 92 176 Z"
            fill="#151515" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 96 176 Q 204 144 316 168" stroke="#333" strokeWidth={9} fill="none" strokeLinecap="round" />
          <circle cx={150} cy={140} r={13} fill="#d4af37" stroke={INK} strokeWidth={2.5} />
          <path d="M 140 140 q 10 -10 20 0 q -10 4 -20 0 Z M 150 132 v 16" stroke={INK} strokeWidth={2} fill="#a8862a" />
        </g>
      )}

      {/* ── eyebrows: thick, dark, slightly arched */}
      <g fill={c.brow} stroke={INK} strokeWidth={1.5}>
        <path d={`M 126 ${244 - browTilt * 0.2} C 136 ${222} 166 ${218 - browTilt * 0.3} 188 ${232 + browTilt} L 186 ${246 + browTilt} C 166 ${236 - browTilt * 0.3} 142 ${238} 128 ${252 - browTilt * 0.2} Z`} />
        <path d={`M 274 ${244 - browTilt * 0.2} C 264 ${222} 234 ${218 - browTilt * 0.3} 212 ${232 + browTilt} L 214 ${246 + browTilt} C 234 ${236 - browTilt * 0.3} 258 ${238} 272 ${252 - browTilt * 0.2} Z`} />
      </g>
      {mood === "stern" && <path d="M 194 238 l 0 14 M 206 238 l 0 14" stroke={c.skinShade} strokeWidth={3} strokeLinecap="round" />}

      <Eye x={158} flip={1} />
      <Eye x={242} flip={-1} />

      {/* ── nose: broad, fleshy, round tip, wide nostril wings */}
      <path d="M 191 272 C 190 290 188 300 184 306" fill="none" stroke={c.skinShade} strokeWidth={4} strokeLinecap="round" />
      <path d="M 211 286 C 212 296 214 302 218 306" fill="none" stroke={c.skinShade} strokeWidth={3} strokeLinecap="round" opacity={0.7} />
      <path d="M 180 300 C 164 302 160 320 172 328 C 182 336 218 336 228 328 C 240 320 236 302 220 300"
        fill={c.skin} stroke={INK} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 184 304 C 186 290 214 290 216 304 C 218 318 206 324 200 324 C 194 324 182 318 184 304 Z" fill={c.skin} />
      <path d="M 186 318 C 192 326 208 326 214 318" stroke={c.skinShade} strokeWidth={3} fill="none" strokeLinecap="round" />
      <path d="M 176 322 q 8 4 12 -2 M 212 320 q 4 6 12 2" stroke={INK} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <ellipse cx={204} cy={308} rx={7} ry={4} fill="#fff" opacity={0.22} />

      {/* ── mouth */}
      {captured ? null : (
        <g>
          {m > 0.05 ? (
            <ellipse cx={200} cy={378 + m * 4} rx={20} ry={4 + m * 14} fill="#5a1d17" stroke={INK} strokeWidth={4} />
          ) : (
            <path
              d={smile ? "M 178 378 Q 200 392 222 378" : mood === "stern" ? "M 182 382 Q 200 378 218 382" : "M 182 380 Q 200 383 218 380"}
              fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round"
            />
          )}
        </g>
      )}
      {captured && <ellipse cx={200} cy={388 + m * 4} rx={17} ry={4 + m * 12} fill="#3a1410" stroke={INK} strokeWidth={3} />}

      {/* ── the mustache: thick, black, wide, ends turned down past the mouth corners */}
      <path
        d={captured
          ? "M 144 360 C 144 340 172 330 200 336 C 228 330 256 340 256 360 C 260 380 250 394 238 386 C 226 374 212 372 200 372 C 188 372 174 374 162 386 C 150 394 140 380 144 360 Z"
          : young
          ? "M 166 350 C 176 338 190 340 200 344 C 210 340 224 338 234 350 C 224 356 212 354 200 352 C 188 354 176 356 166 350 Z"
          : "M 148 362 C 148 346 170 336 200 340 C 230 336 252 346 252 362 C 254 372 250 378 242 374 C 228 368 214 366 200 366 C 186 366 172 368 158 374 C 150 378 146 372 148 362 Z"}
        fill={c.stache} stroke={INK} strokeWidth={3} strokeLinejoin="round"
      />
      {!young && (
        <g stroke="#3a2e2a" strokeWidth={2.5} strokeLinecap="round">
          <path d="M 166 350 l 4 10 M 180 344 l 3 12 M 194 342 l 1 13 M 206 342 l -1 13 M 220 344 l -3 12 M 234 350 l -4 10" />
        </g>
      )}
    </svg>
  );
};
