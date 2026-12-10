import React from "react";
import { Almond, Arms, Blush, Legs, Mouth, Suit } from "./SyriaCast";

// Cast for the Ceaușescu video. Same 400x800 box as the other rigs (feet at y≈766); all take blink/talk/look/wave/height.
//   Ceausescu — Nicolae Ceaușescu (ruled Romania 1965–1989): long oval face with high cheekbones and hollow cheeks,
//               deep lines from the nose to the mouth, bushy dark brows over small, deep-set dark eyes with heavy
//               lids, long nose with a fleshy, slightly hooked tip, wide thin-lipped mouth turned down, firm chin,
//               large ears; thick wavy hair combed back — dark in the 1970s, white-grey by 1989.
//               variant "young"  (1930s: shoemaker's apprentice / young communist, dark curly hair, apron)
//                       "leader" (1970s–80s: dark suit, white shirt, dark tie, greying hair)
//                       "rally"  (21 Dec 1989 balcony: black karakul (astrakhan) hat, black overcoat with a karakul
//                                 collar, white shirt and dark tie)
//                       "trial"  (25 Dec 1989: same black overcoat, no hat, white hair a bit untidy, grey scarf).
//               wave lifts the left arm (the raised hand of the speech: "Alo, alo…").
//   Elena     — Elena Ceaușescu: round full face with heavy cheeks and a double chin, small narrow dark eyes, thin
//               pursed lips, prominent nose, dark-brown hair pulled back. variant "leader" (dark suit-dress, brooch),
//               "rally" (round brown fur hat, dark-brown coat with a fur collar), "trial" (same coat, no hat).
//   RomaniaFlag — the 1965–1989 tricolour (blue-yellow-red) with the socialist coat of arms in the middle;
//                 hole = the arms cut out (the revolution's flag, Dec 1989).

const INK = "#1d1512";
const LINE = 6;
type Base = { blink?: number; talk?: number; look?: number; wave?: number; height?: number };
type Mood = "neutral" | "smile" | "stern" | "scared";
const cl = (v: number) => Math.min(1, Math.max(0, v));

// tight curly fur (karakul / astrakhan): rows of small loops clipped to a shape
const Curls: React.FC<{ id: string; d: string; base: string; hi: string; r?: number }> = ({ id, d, base, hi, r = 7 }) => (
  <g>
    <defs><clipPath id={id}><path d={d} /></clipPath></defs>
    <path d={d} fill={base} />
    <g clipPath={`url(#${id})`} fill="none" stroke={hi} strokeWidth={2.4} strokeLinecap="round" opacity={0.75}>
      {Array.from({ length: 22 }, (_, row) => Array.from({ length: 30 }, (_, c) => {
        const x = c * r * 2.1 + (row % 2) * r, y = row * r * 1.7;
        return <path key={`${row}-${c}`} d={`M ${x - r * 0.7} ${y + r * 0.2} q ${r * 0.7} ${-r * 1.1} ${r * 1.4} 0`} />;
      }))}
    </g>
    <path d={d} fill="none" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
  </g>
);

// long overcoat with a fur collar (worn over a white shirt and tie)
const Overcoat: React.FC<{ coat: string; fur: string; furHi: string; tie: string; id: string; scarf?: string }> = ({ coat, fur, furHi, tie, id, scarf }) => (
  <g>
    {/* coat body, longer than a jacket (down to the knees) */}
    <path d="M 200 396 C 300 396 318 482 314 566 C 312 640 306 690 298 726 L 102 726 C 94 690 88 640 86 566 C 82 482 100 396 200 396 Z" fill={coat} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
    <path d="M 200 520 L 206 726" stroke={INK} strokeWidth={3.5} opacity={0.55} />
    {[560, 620, 680].map((y) => <circle key={y} cx={186} cy={y} r={6} fill="#0c0c0e" stroke="#444" strokeWidth={1.5} />)}
    <path d="M 120 610 L 160 606 M 240 606 L 280 610" stroke={INK} strokeWidth={3} opacity={0.5} />
    {/* shirt and tie in the V */}
    <path d="M 176 404 L 200 486 L 224 404 Z" fill="#f4f4f0" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
    <path d="M 192 414 L 208 414 L 204 428 L 196 428 Z M 196 428 L 204 428 L 210 482 L 200 494 L 190 482 Z" fill={tie} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    {scarf && <path d="M 168 404 Q 200 432 232 404 L 236 420 Q 200 450 164 420 Z M 214 430 L 226 520 L 206 524 L 200 440 Z" fill={scarf} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />}
    {/* wide fur shawl collar and lapels */}
    <Curls id={`${id}-col`} base={fur} hi={furHi} r={6}
      d="M 160 392 C 176 402 186 404 200 404 C 214 404 224 402 240 392 C 262 400 280 410 288 424 L 262 470 L 220 500 L 208 486 L 236 440 L 222 414 C 214 420 206 422 200 422 C 194 422 186 420 178 414 L 164 440 L 192 486 L 180 500 L 138 470 L 112 424 C 120 410 138 400 160 392 Z" />
  </g>
);

// Nicolae Ceaușescu -----------------------------------------------------------------------------------------------
export const Ceausescu: React.FC<Base & { variant?: "young" | "leader" | "rally" | "trial"; mood?: Mood }> = ({ variant = "rally", mood = "stern", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const young = variant === "young", leader = variant === "leader", rally = variant === "rally", trial = variant === "trial";
  const old = rally || trial;
  const SKIN = young ? "#e6b894" : "#ddb092", SHADE = young ? "#c8946c" : "#bd8c6e";
  const HAIR = young ? "#2a2018" : leader ? "#5a524c" : "#e2dfd8";
  const HAIR_HI = young ? "#4a3a2c" : leader ? "#8c847c" : "#ffffff";
  const HAIR_SH = young ? "#1a120c" : leader ? "#3a3430" : "#b6b1a8";
  const BROW = young ? "#2a2018" : leader ? "#3a3230" : "#5a524c";
  const open = (1 - cl(blink)) * (mood === "scared" ? 1.35 : 1);
  const id = `cea-${variant}`;
  const inner = mood === "scared" ? -10 : mood === "stern" ? 7 : 2; // inner end of the brows: down = stern, up = scared
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <Legs color={young ? "#4a3e34" : "#1c1c20"} />
      {young ? (
        <g>
          {/* shirt with rolled sleeves under a leather work apron */}
          <path d="M 200 398 C 292 398 312 482 308 566 C 304 640 264 676 200 676 C 136 676 96 640 92 566 C 88 482 108 398 200 398 Z" fill="#d9cfbc" stroke={INK} strokeWidth={LINE} />
          <path d="M 176 402 L 200 440 L 224 402" fill="none" stroke={INK} strokeWidth={3.5} />
          <path d="M 140 470 L 260 470 L 272 690 L 128 690 Z" fill="#7a5232" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M 150 470 L 170 404 M 250 470 L 230 404" stroke="#5a3a20" strokeWidth={8} strokeLinecap="round" />
          <rect x={176} y={540} width={48} height={40} rx={4} fill="none" stroke="#4a2e18" strokeWidth={4} />
          <Arms color="#d9cfbc" skin={SKIN} wave={wave} />
        </g>
      ) : leader ? (
        <g>
          <Suit jacket="#2a2c34" lapel="#22242a" tie="#4a1e24" />
          <Arms color="#2a2c34" skin={SKIN} wave={wave} cuff="#f4f4f0" />
        </g>
      ) : (
        <g>
          <Overcoat coat="#1d1d22" fur="#141416" furHi="#4a4a52" tie={trial ? "#3a3a44" : "#2a2a3a"} id={id} scarf={trial ? "#7a7a80" : undefined} />
          <Arms color="#1d1d22" skin={SKIN} wave={wave} cuff="#f4f4f0" />
        </g>
      )}

      {/* neck: older = thinner, with folds */}
      <path d="M 174 336 L 172 400 L 228 400 L 226 336 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      {old && <path d="M 186 352 Q 190 380 184 398 M 214 352 Q 210 380 216 398" stroke={INK} strokeWidth={2.2} fill="none" opacity={0.4} />}

      <defs>
        <radialGradient id={`${id}-sk`} cx="0.45" cy="0.4" r="0.66"><stop offset="0.5" stopColor={SKIN} /><stop offset="1" stopColor={SHADE} /></radialGradient>
      </defs>
      {/* large ears, set a little low */}
      {[114, 286].map((x, i) => {
        const f = i ? 1 : -1;
        return (
          <g key={x}>
            <path d={`M ${x} 222 C ${x + f * 34} 206 ${x + f * 38} 270 ${x + f * 14} 298 C ${x + f * 6} 304 ${x} 296 ${x} 288 Z`} fill={SKIN} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <path d={`M ${x + f * 9} 232 C ${x + f * 25} 232 ${x + f * 25} 268 ${x + f * 9} 284`} fill="none" stroke={INK} strokeWidth={2.5} opacity={0.5} />
          </g>
        );
      })}
      {/* long oval face: wide at the cheekbones, narrow cheeks, firm squarish chin */}
      <path d="M 200 96 C 256 96 286 138 286 202 C 286 246 282 270 274 296 C 264 330 250 362 232 382 C 222 392 212 396 200 396 C 188 396 178 392 168 382 C 150 362 136 330 126 296 C 118 270 114 246 114 202 C 114 138 144 96 200 96 Z" fill={`url(#${id}-sk)`} stroke={INK} strokeWidth={LINE} />
      {/* hollow cheeks under high cheekbones */}
      <path d="M 134 270 Q 140 306 160 336 M 266 270 Q 260 306 240 336" stroke={SHADE} strokeWidth={5} fill="none" strokeLinecap="round" opacity={young ? 0.35 : 0.8} />
      <path d="M 140 256 Q 156 250 170 256 M 260 256 Q 244 250 230 256" stroke={SHADE} strokeWidth={3} fill="none" opacity={0.5} />

      {/* hair: thick and wavy, combed straight back and up off a high forehead (hidden under the hat at the rally) */}
      {!rally && (
        <g>
          <path d={`M 116 214 C ${young ? 100 : 104} 130 140 ${young ? 62 : 58} 200 ${young ? 58 : 52} C 262 ${young ? 58 : 52} 300 ${young ? 62 : 58} 284 214 L 276 214
            C 274 178 266 152 252 ${young ? 136 : 142} C 238 ${young ? 124 : 130} 220 ${young ? 120 : 128} 200 ${young ? 122 : 130} C 180 ${young ? 120 : 128} 162 ${young ? 124 : 130} 148 ${young ? 136 : 142}
            C 134 152 126 178 124 214 Z`} fill={HAIR} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
          {/* the wave on top, swept back */}
          <path d={`M 150 ${young ? 118 : 124} C 170 ${young ? 84 : 86} 220 ${young ? 76 : 76} 262 ${young ? 104 : 108}`} stroke={HAIR_HI} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.85} />
          <path d={`M 160 ${young ? 102 : 104} C 182 76 226 70 256 88 M 140 140 C 150 112 172 100 196 96`} stroke={HAIR_SH} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.7} />
          {trial && <path d="M 252 74 q 18 -10 26 4 M 140 78 q -10 -12 -24 -2" stroke={HAIR} strokeWidth={6} fill="none" strokeLinecap="round" />}
          {young && Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${146 + i * 18} ${80 - Math.sin(i) * 6} q 8 -12 16 0`} stroke={HAIR_HI} strokeWidth={3} fill="none" />)}
          {/* receding temples */}
          {!young && <path d="M 124 212 C 122 186 128 166 138 152 M 276 212 C 278 186 272 166 262 152" stroke={HAIR_SH} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} />}
        </g>
      )}
      {rally && (
        <g>
          {/* hair showing at the temples and the back under the hat */}
          <path d="M 116 216 C 112 186 116 168 124 156 L 136 160 C 130 176 128 196 128 216 Z M 284 216 C 288 186 284 168 276 156 L 264 160 C 270 176 272 196 272 216 Z" fill={HAIR} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
          {/* tall black karakul (astrakhan) hat, slightly wider than the head, straight sides and a flat top */}
          <Curls id={`${id}-hat`} base="#121214" hi="#55555e" r={6.5} d="M 112 168 C 110 130 112 92 120 60 C 150 48 250 48 280 60 C 288 92 290 130 288 168 C 250 180 150 180 112 168 Z" />
          <path d="M 120 62 C 150 74 250 74 280 62" stroke="#3a3a40" strokeWidth={3} fill="none" />
          <path d="M 114 166 C 150 178 250 178 286 166" stroke="#000" strokeWidth={6} fill="none" opacity={0.5} />
        </g>
      )}

      {/* forehead lines */}
      {!young && <g stroke={SHADE} strokeWidth={2.6} fill="none" opacity={0.85} strokeLinecap="round">
        {!rally && <path d="M 162 160 Q 200 152 238 160" />}
        <path d="M 156 178 Q 200 170 244 178" /><path d="M 166 194 Q 200 188 234 194" />
      </g>}
      {/* bushy brows, thick at the inner end, low over the eyes */}
      <g strokeLinecap="round" fill="none">
        <path d={`M 136 ${226 + 2} Q 156 ${210} 186 ${214 + inner}`} stroke={BROW} strokeWidth={11} />
        <path d={`M 264 ${226 + 2} Q 244 ${210} 214 ${214 + inner}`} stroke={BROW} strokeWidth={11} />
        <path d={`M 146 ${218} l 6 -4 M 160 ${214} l 6 -3 M 254 ${218} l -6 -4 M 240 ${214} l -6 -3`} stroke={old ? "#8a847c" : HAIR_HI} strokeWidth={2.5} opacity={0.8} />
      </g>
      {/* small deep-set dark eyes with heavy upper lids and bags */}
      <path d="M 140 236 Q 160 226 182 234 M 260 236 Q 240 226 218 234" stroke={SHADE} strokeWidth={6} fill="none" opacity={0.55} strokeLinecap="round" />
      <Almond x={162} y={246} w={30} h={9} droop={2} f={-1} iris="#4a3020" px={look * 3} lid={young ? 0.2 : 0.55} id={`${id}-el`} open={open} />
      <Almond x={238} y={246} w={30} h={9} droop={2} f={1} iris="#4a3020" px={look * 3} lid={young ? 0.2 : 0.55} id={`${id}-er`} open={open} />
      {!young && <path d="M 148 260 Q 162 268 178 260 M 252 260 Q 238 268 222 260 M 132 244 l -9 4 M 268 244 l 9 4 M 130 252 l -8 6 M 270 252 l 8 6" stroke={INK} strokeWidth={2} fill="none" opacity={0.42} strokeLinecap="round" />}
      {/* long nose, slightly hooked, fleshy tip */}
      <path d="M 194 238 C 193 262 190 284 182 300 C 180 312 192 318 200 316 C 208 318 220 312 218 300 C 210 284 207 262 206 238" fill={SKIN} stroke={INK} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 186 304 q 6 6 11 1 M 203 305 q 5 5 11 -1" stroke={INK} strokeWidth={2.6} fill="none" strokeLinecap="round" />
      <path d="M 198 246 L 196 292" stroke="#fff" strokeWidth={3} opacity={0.25} strokeLinecap="round" />
      <Blush y={292} dx={58} o={young ? 0.18 : 0.12} />
      {/* deep lines from the nose to the corners of the mouth */}
      {!young && <path d="M 176 304 Q 160 326 166 352 M 224 304 Q 240 326 234 352" stroke={INK} strokeWidth={2.8} fill="none" opacity={0.5} strokeLinecap="round" />}
      {/* wide thin-lipped mouth, corners turned down */}
      {cl(talk) > 0.05 ? <Mouth m={cl(talk)} y={340} w={22} /> : (
        <g>
          <path d={mood === "smile" ? "M 172 338 Q 200 352 228 338" : mood === "scared" ? "M 176 346 Q 200 334 224 346" : "M 172 344 Q 200 336 228 344"} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
          <path d="M 184 352 Q 200 356 216 352" stroke="#a8645a" strokeWidth={3.4} fill="none" opacity={0.6} strokeLinecap="round" />
        </g>
      )}
      {/* firm chin with a soft cleft */}
      <path d="M 186 376 Q 200 384 214 376 M 200 372 v 8" stroke={INK} strokeWidth={2.3} fill="none" opacity={0.4} strokeLinecap="round" />
    </svg>
  );
};

// Elena Ceaușescu -----------------------------------------------------------------------------------------------
export const Elena: React.FC<Base & { variant?: "leader" | "rally" | "trial"; mood?: Mood }> = ({ variant = "rally", mood = "stern", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const rally = variant === "rally", leader = variant === "leader";
  const SKIN = "#ecc4a2", SHADE = "#cf9e7e";
  const HAIR = "#3e2a20", HAIR_HI = "#6e5244";
  const open = (1 - cl(blink)) * (mood === "scared" ? 1.3 : 1);
  const id = `ele-${variant}`;
  const lift = mood === "scared" ? -6 : 0;
  // big rounded waves of the bouffant, drawn as a scalloped outline
  const bump = (cx: number, cy: number, r: number) => `M ${cx - r} ${cy} a ${r} ${r} 0 0 1 ${r * 2} 0`;
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <Legs color={leader ? "#d8b89a" : "#2a1e18"} shoe="#1a120e" slim />
      {leader ? (
        <g>
          {/* dark suit-dress, fitted at the waist, flared skirt; pearl necklace and a gold brooch */}
          <path d="M 200 398 C 290 398 304 470 296 540 C 292 566 284 580 282 590 C 300 640 306 690 300 726 L 100 726 C 94 690 100 640 118 590 C 116 580 108 566 104 540 C 96 470 110 398 200 398 Z" fill="#2a2e44" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 120 588 Q 200 602 280 588" stroke={INK} strokeWidth={3.5} fill="none" opacity={0.55} />
          <path d="M 168 402 Q 200 446 232 402" fill={SKIN} stroke={INK} strokeWidth={3.5} />
          {Array.from({ length: 11 }, (_, i) => { const a = Math.PI * (0.12 + i * 0.076); return <circle key={i} cx={200 - Math.cos(a) * 30} cy={404 + Math.sin(a) * 30} r={4.5} fill="#f6f2ea" stroke="#9a948a" strokeWidth={1.2} />; })}
          <g transform="translate(250 476)"><circle r={11} fill="#d4af37" stroke={INK} strokeWidth={2.5} /><circle r={5} fill="#7a1e2a" /></g>
          <Arms color="#2a2e44" skin={SKIN} wave={wave} slim />
        </g>
      ) : (
        <g>
          {/* dark-brown wool coat, fitted then flared, with a wide brown fur collar */}
          <path d="M 200 396 C 292 396 308 470 300 540 C 296 570 290 586 288 596 C 304 646 310 694 302 728 L 98 728 C 90 694 96 646 112 596 C 110 586 104 570 100 540 C 92 470 108 396 200 396 Z" fill="#4a3226" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 116 592 Q 200 608 284 592" stroke="#2a1a12" strokeWidth={8} fill="none" />
          <path d="M 200 480 L 204 728" stroke={INK} strokeWidth={3.5} opacity={0.5} />
          {[520, 640, 690].map((y) => <circle key={y} cx={214} cy={y} r={6} fill="#2a1a12" stroke="#8a6a54" strokeWidth={1.5} />)}
          <Curls id={`${id}-col`} base="#7a5a42" hi="#b8946e" r={6}
            d="M 146 390 C 172 404 228 404 254 390 C 282 400 300 416 302 436 L 252 494 L 210 476 L 190 476 L 148 494 L 98 436 C 100 416 118 400 146 390 Z" />
          <Arms color="#4a3226" skin={SKIN} wave={wave} slim />
        </g>
      )}
      <path d="M 178 344 L 176 400 L 224 400 L 222 344 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      <defs>
        <radialGradient id={`${id}-sk`} cx="0.45" cy="0.42" r="0.66"><stop offset="0.55" stopColor={SKIN} /><stop offset="1" stopColor={SHADE} /></radialGradient>
      </defs>
      {/* hair at the back of the head, behind the face */}
      {!rally && <path d="M 92 250 C 70 170 110 86 200 80 C 290 86 330 170 308 250 Z" fill={HAIR} stroke={INK} strokeWidth={4.5} />}
      {[114, 286].map((x, i) => (
        <g key={x}>
          <ellipse cx={x} cy={264} rx={13} ry={21} fill={SKIN} stroke={INK} strokeWidth={4} transform={`rotate(${i ? 8 : -8} ${x} 264)`} />
          <circle cx={x + (i ? 4 : -4)} cy={290} r={7} fill="#f2ece0" stroke="#8a8478" strokeWidth={2} />
        </g>
      ))}
      {/* broad face, full cheeks, soft jowls and a double chin */}
      <path d="M 200 112 C 258 112 290 152 292 214 C 294 264 288 300 276 330 C 262 362 238 386 200 388 C 162 386 138 362 124 330 C 112 300 106 264 108 214 C 110 152 142 112 200 112 Z" fill={`url(#${id}-sk)`} stroke={INK} strokeWidth={LINE} />
      <path d="M 156 376 Q 200 402 244 376" stroke={INK} strokeWidth={2.8} fill="none" opacity={0.35} strokeLinecap="round" />
      <path d="M 134 306 Q 146 340 170 354 M 266 306 Q 254 340 230 354" stroke={SHADE} strokeWidth={4} fill="none" opacity={0.45} strokeLinecap="round" />
      {/* the bouffant: full, rounded waves high on the head and over the temples, side parting */}
      {!rally ? (
        <g>
          <path d="M 104 232 C 92 196 96 150 120 120 C 140 92 170 76 200 74 C 236 74 268 88 288 116 C 308 146 312 196 296 232 C 292 206 284 184 270 168 C 258 158 246 154 232 154 C 220 136 194 128 170 138 C 150 146 130 160 120 182 C 112 198 106 214 104 232 Z" fill={HAIR} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
          <g fill="none" stroke={HAIR_HI} strokeWidth={4} strokeLinecap="round" opacity={0.9}>
            <path d={bump(132, 120, 16)} /><path d={bump(166, 96, 18)} /><path d={bump(206, 88, 18)} /><path d={bump(246, 98, 18)} /><path d={bump(276, 128, 16)} />
            <path d={bump(112, 172, 12)} /><path d={bump(290, 176, 12)} />
          </g>
          {/* the side-swept front wave */}
          <path d="M 232 154 C 216 132 186 126 164 142 C 150 152 140 168 136 186 C 150 168 172 154 200 152 C 214 152 226 154 232 154 Z" fill="#4e3628" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <path d="M 236 156 C 246 134 262 120 280 118" stroke={INK} strokeWidth={2.5} fill="none" opacity={0.5} />
        </g>
      ) : (
        <g>
          <path d="M 104 240 C 96 214 100 190 112 174 L 130 180 C 122 198 120 218 122 238 Z M 296 240 C 304 214 300 190 288 174 L 270 180 C 278 198 280 218 278 238 Z" fill={HAIR} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
          {/* round, high brown fur hat */}
          <Curls id={`${id}-hat`} base="#5e4230" hi="#a07e60" r={6.5} d="M 102 176 C 92 120 128 64 200 60 C 272 64 308 120 298 176 C 256 190 144 190 102 176 Z" />
          <path d="M 104 174 C 146 188 254 188 296 174" stroke="#000" strokeWidth={6} fill="none" opacity={0.35} />
        </g>
      )}
      {/* thin, high-arched pencilled brows */}
      <g stroke="#3a2620" strokeWidth={4.5} strokeLinecap="round" fill="none">
        <path d={`M 140 ${228 + lift * 0.3} Q 160 ${208 + lift} 186 ${220 + (mood === "stern" ? 3 : 0)}`} />
        <path d={`M 260 ${228 + lift * 0.3} Q 240 ${208 + lift} 214 ${220 + (mood === "stern" ? 3 : 0)}`} />
      </g>
      {/* small dark eyes with heavy lids, a touch of eyeliner and lashes */}
      <Almond x={164} y={246} w={28} h={8.5} droop={1} f={-1} iris="#3a2418" px={look * 3} lid={0.4} id={`${id}-el`} open={open} />
      <Almond x={236} y={246} w={28} h={8.5} droop={1} f={1} iris="#3a2418" px={look * 3} lid={0.4} id={`${id}-er`} open={open} />
      <path d="M 148 242 l -6 -4 M 252 242 l 6 -4 M 151 238 l -4 -5 M 249 238 l 4 -5" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      <path d="M 152 258 Q 164 263 176 258 M 248 258 Q 236 263 224 258" stroke={INK} strokeWidth={1.8} fill="none" opacity={0.35} strokeLinecap="round" />
      {/* long, prominent nose with a rounded tip */}
      <path d="M 196 242 C 195 268 191 288 183 302 C 182 314 194 318 200 316 C 206 318 218 314 217 302 C 209 288 205 268 204 242" fill={SKIN} stroke={INK} strokeWidth={3.8} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 188 307 q 5 4 9 1 M 203 308 q 5 3 9 -1" stroke={INK} strokeWidth={2.3} fill="none" strokeLinecap="round" />
      <Blush y={292} dx={58} o={0.28} />
      {/* thin lips with red lipstick, pressed together */}
      {cl(talk) > 0.05 ? <Mouth m={cl(talk)} y={340} w={16} /> : (
        <g>
          <path d={mood === "scared" ? "M 180 344 Q 200 334 220 344 Q 200 352 180 344 Z" : "M 180 342 Q 190 336 200 339 Q 210 336 220 342 Q 200 352 180 342 Z"} fill="#b8424a" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <path d="M 182 342 Q 200 345 218 342" stroke="#7a2228" strokeWidth={2} fill="none" />
        </g>
      )}
    </svg>
  );
};

// the 1965–1989 flag: blue-yellow-red with the socialist coat of arms (or the hole cut out of it in Dec 1989)
export const RomaniaFlag: React.FC<{ w: number; t?: number; hole?: boolean; pole?: boolean }> = ({ w, t = 0, hole, pole = true }) => {
  const h = w * (2 / 3);
  const wv = (x: number) => Math.sin(x / w * 5 + t * 4) * h * 0.04 * (x / w);
  const band = (a: number, b: number) => {
    const xa = w * a, xb = w * b;
    return `M ${xa} ${wv(xa)} L ${xb} ${wv(xb)} L ${xb} ${h + wv(xb)} L ${xa} ${h + wv(xa)} Z`;
  };
  const cx = w / 2, cy = h / 2 + wv(cx), r = h * 0.2;
  return (
    <svg viewBox={`${pole ? -16 : -4} -10 ${w + (pole ? 24 : 12)} ${h + (pole ? 500 : 24)}`} width={w + (pole ? 24 : 12)} height={h + (pole ? 500 : 24)} style={{ overflow: "visible" }}>
      {pole && <rect x={-12} y={-8} width={10} height={h + 490} rx={4} fill="#6b5a44" stroke={INK} strokeWidth={3} />}
      <path d={band(0, 1 / 3)} fill="#0b3c9e" /><path d={band(1 / 3, 2 / 3)} fill="#f7d116" /><path d={band(2 / 3, 1)} fill="#ce1126" />
      {hole ? <circle cx={cx} cy={cy} r={r} fill="#f4efe4" stroke={INK} strokeWidth={3} /> : (
        <g transform={`translate(${cx} ${cy})`}>
          {/* wreath of wheat, a forested mountain, the rising sun, an oil derrick, the red star */}
          <ellipse rx={r * 0.95} ry={r * 1.05} fill="none" stroke="#d9a520" strokeWidth={r * 0.22} />
          <path d={`M ${-r * 0.7} ${r * 0.4} L ${-r * 0.2} ${-r * 0.3} L ${r * 0.1} ${r * 0.1} L ${r * 0.4} ${-r * 0.2} L ${r * 0.7} ${r * 0.4} Z`} fill="#2a6a3a" />
          <circle cx={0} cy={-r * 0.35} r={r * 0.22} fill="#f7a516" />
          <path d={`M ${r * 0.25} ${r * 0.4} L ${r * 0.35} ${-r * 0.4} L ${r * 0.45} ${r * 0.4}`} stroke="#222" strokeWidth={2} fill="none" />
          <path d={`M 0 ${-r * 1.18} l ${r * 0.08} ${r * 0.16} l ${r * 0.17} 0 l ${-r * 0.13} ${r * 0.1} l ${r * 0.05} ${r * 0.17} l ${-r * 0.17} ${-r * 0.1} l ${-r * 0.17} ${r * 0.1} l ${r * 0.05} ${-r * 0.17} l ${-r * 0.13} ${-r * 0.1} l ${r * 0.17} 0 Z`} fill="#ce1126" stroke={INK} strokeWidth={1} />
          <path d={`M ${-r * 0.5} ${r * 0.85} H ${r * 0.5}`} stroke="#0b3c9e" strokeWidth={r * 0.14} />
        </g>
      )}
      <path d={`M 0 ${wv(0)} L ${w} ${wv(w)} L ${w} ${h + wv(w)} L 0 ${h + wv(0)} Z`} fill="none" stroke={INK} strokeWidth={4} />
    </svg>
  );
};

// a party official of 1989 on the balcony / in the background: grey overcoat with a fur collar, karakul hat, glasses
export const Official: React.FC<Base & { tone?: number; glasses?: boolean; hat?: boolean; seed?: number }> = ({ tone = 0, glasses, hat = true, seed = 0, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = ["#e2b896", "#d6a682", "#c9966e"][Math.round(cl(tone) * 2)], SHADE = "#b4825e";
  const open = 1 - cl(blink);
  const id = `off-${seed}`;
  const coat = ["#3a3c42", "#2e3036", "#46403a"][seed % 3];
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <Legs color="#202024" />
      <Overcoat coat={coat} fur="#2a2622" furHi="#5a544c" tie="#3a2a2a" id={id} />
      <Arms color={coat} skin={SKIN} wave={wave} cuff="#f4f4f0" />
      <path d="M 172 330 L 170 400 L 230 400 L 228 330 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      {[108, 292].map((x, i) => <ellipse key={x} cx={x} cy={248} rx={15} ry={24} fill={SKIN} stroke={INK} strokeWidth={4.5} transform={`rotate(${i ? 8 : -8} ${x} 248)`} />)}
      <path d="M 200 104 C 262 104 292 146 292 210 C 292 268 280 318 256 350 C 238 372 220 380 200 380 C 180 380 162 372 144 350 C 120 318 108 268 108 210 C 108 146 138 104 200 104 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 112 200 C 108 140 146 100 200 100 C 254 100 292 140 288 200 C 270 160 240 148 200 150 C 160 148 130 160 112 200 Z" fill={["#4a4440", "#2a2420", "#8a847c"][seed % 3]} stroke={INK} strokeWidth={4} />
      {hat && <Curls id={`${id}-hat`} base="#1c1c1e" hi="#55555e" r={6} d="M 112 170 C 110 136 114 104 122 80 C 150 70 250 70 278 80 C 286 104 290 136 288 170 C 250 180 150 180 112 170 Z" />}
      <g stroke="#3a3230" strokeWidth={7} strokeLinecap="round" fill="none"><path d="M 140 222 Q 160 212 184 218" /><path d="M 260 222 Q 240 212 216 218" /></g>
      <Almond x={162} y={240} w={28} h={9} f={-1} iris="#4a3a2c" px={look * 3} lid={0.3} id={`${id}-el`} open={open} />
      <Almond x={238} y={240} w={28} h={9} f={1} iris="#4a3a2c" px={look * 3} lid={0.3} id={`${id}-er`} open={open} />
      {glasses && <g fill="none" stroke="#222" strokeWidth={4}><rect x={138} y={226} width={50} height={32} rx={8} /><rect x={212} y={226} width={50} height={32} rx={8} /><path d="M 188 238 h 24" /></g>}
      <path d="M 195 236 C 194 260 190 278 184 290 C 188 300 212 300 216 290 C 210 278 206 260 205 236" fill={SKIN} stroke={INK} strokeWidth={4} strokeLinecap="round" />
      {cl(talk) > 0.05 ? <Mouth m={cl(talk)} y={326} w={16} /> : <path d="M 180 326 Q 200 330 220 326" stroke={INK} strokeWidth={3.6} fill="none" strokeLinecap="round" />}
    </svg>
  );
};
