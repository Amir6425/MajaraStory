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
  const SKIN = "#e4b896", SHADE = "#c49272";
  const HAIR = "#3a2a22";
  const open = (1 - cl(blink)) * (mood === "scared" ? 1.3 : 1);
  const id = `ele-${variant}`;
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <Legs color={leader ? "#d8b89a" : "#3a2a22"} shoe="#1a120e" />
      {leader ? (
        <g>
          {/* dark suit-dress with a brooch */}
          <path d="M 200 398 C 300 398 318 482 314 566 C 310 640 300 700 290 726 L 110 726 C 100 700 90 640 86 566 C 82 482 100 398 200 398 Z" fill="#2c3040" stroke={INK} strokeWidth={LINE} />
          <path d="M 170 402 L 200 450 L 230 402" fill="#e8e4dc" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
          <circle cx={244} cy={470} r={10} fill="#d4af37" stroke={INK} strokeWidth={2.5} />
          <Arms color="#2c3040" skin={SKIN} wave={wave} />
        </g>
      ) : (
        <g>
          <path d="M 200 396 C 302 396 320 482 316 566 C 314 640 308 690 300 726 L 100 726 C 92 690 86 640 84 566 C 80 482 98 396 200 396 Z" fill="#4a3428" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 200 470 L 204 726" stroke={INK} strokeWidth={3.5} opacity={0.55} />
          {[540, 610, 680].map((y) => <circle key={y} cx={212} cy={y} r={6} fill="#2a1a12" stroke="#7a5a48" strokeWidth={1.5} />)}
          {/* brown fur collar */}
          <Curls id={`${id}-col`} base="#6a4a34" hi="#a07a5c" r={6}
            d="M 150 392 C 176 404 224 404 250 392 C 276 402 292 416 296 432 L 250 486 L 206 470 L 194 470 L 150 486 L 104 432 C 108 416 124 402 150 392 Z" />
          <Arms color="#4a3428" skin={SKIN} wave={wave} />
        </g>
      )}
      <path d="M 176 344 L 174 400 L 226 400 L 224 344 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      <defs>
        <radialGradient id={`${id}-sk`} cx="0.45" cy="0.42" r="0.66"><stop offset="0.5" stopColor={SKIN} /><stop offset="1" stopColor={SHADE} /></radialGradient>
      </defs>
      {[112, 288].map((x, i) => <ellipse key={x} cx={x} cy={262} rx={14} ry={22} fill={SKIN} stroke={INK} strokeWidth={4.5} transform={`rotate(${i ? 8 : -8} ${x} 262)`} />)}
      {/* round, full face with heavy cheeks and a double chin */}
      <path d="M 200 110 C 258 110 290 150 292 212 C 294 262 290 300 276 330 C 262 362 236 386 200 388 C 164 386 138 362 124 330 C 110 300 106 262 108 212 C 110 150 142 110 200 110 Z" fill={`url(#${id}-sk)`} stroke={INK} strokeWidth={LINE} />
      <path d="M 158 382 Q 200 404 242 382" stroke={INK} strokeWidth={3} fill="none" opacity={0.45} strokeLinecap="round" />
      <path d="M 132 300 Q 146 336 170 352 M 268 300 Q 254 336 230 352" stroke={SHADE} strokeWidth={4} fill="none" opacity={0.6} strokeLinecap="round" />
      {/* hair pulled back, parted at the side; under the hat only the front shows */}
      <path d="M 110 214 C 104 146 146 96 200 96 C 256 96 298 146 290 214 L 280 212 C 278 176 262 150 240 140 C 220 150 180 146 158 138 C 136 150 122 176 120 212 Z" fill={HAIR} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
      <path d="M 158 138 C 176 120 210 116 240 140" stroke="#6a5244" strokeWidth={3} fill="none" />
      {rally && (
        <g>
          {/* round brown fur hat */}
          <Curls id={`${id}-hat`} base="#5e4230" hi="#9a785c" r={6.5} d="M 104 172 C 96 120 130 70 200 66 C 270 70 304 120 296 172 C 256 186 144 186 104 172 Z" />
          <path d="M 106 170 C 146 184 254 184 294 170" stroke="#000" strokeWidth={6} fill="none" opacity={0.4} />
        </g>
      )}
      {/* thin arched brows */}
      <g stroke="#3a2a22" strokeWidth={5.5} strokeLinecap="round" fill="none">
        <path d={`M 142 226 Q 160 ${212 + (mood === "scared" ? -4 : 0)} 184 ${220 + (mood === "stern" ? 4 : 0)}`} />
        <path d={`M 258 226 Q 240 ${212 + (mood === "scared" ? -4 : 0)} 216 ${220 + (mood === "stern" ? 4 : 0)}`} />
      </g>
      {/* small narrow dark eyes, heavy lids */}
      <Almond x={164} y={244} w={28} h={8} droop={1} f={-1} iris="#3a2418" px={look * 3} lid={0.45} id={`${id}-el`} open={open} />
      <Almond x={236} y={244} w={28} h={8} droop={1} f={1} iris="#3a2418" px={look * 3} lid={0.45} id={`${id}-er`} open={open} />
      <path d="M 150 258 Q 164 264 178 258 M 250 258 Q 236 264 222 258" stroke={INK} strokeWidth={2} fill="none" opacity={0.4} strokeLinecap="round" />
      {/* prominent nose */}
      <path d="M 195 240 C 194 266 190 284 182 298 C 182 310 194 314 200 312 C 206 314 218 310 218 298 C 210 284 206 266 205 240" fill={SKIN} stroke={INK} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 187 302 q 5 5 10 1 M 203 303 q 5 4 10 -1" stroke={INK} strokeWidth={2.5} fill="none" strokeLinecap="round" />
      <Blush y={292} dx={60} o={0.2} />
      <path d="M 174 302 Q 160 322 168 344 M 226 302 Q 240 322 232 344" stroke={INK} strokeWidth={2.4} fill="none" opacity={0.42} strokeLinecap="round" />
      {/* thin, pursed lips */}
      {cl(talk) > 0.05 ? <Mouth m={cl(talk)} y={336} w={16} /> : (
        <g>
          <path d={mood === "scared" ? "M 182 342 Q 200 332 218 342" : "M 182 338 Q 200 334 218 338"} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
          <path d="M 188 345 Q 200 349 212 345" stroke="#b05a52" strokeWidth={3.5} fill="none" opacity={0.7} strokeLinecap="round" />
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
