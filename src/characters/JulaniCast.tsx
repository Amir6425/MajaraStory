import React from "react";
import { Almond, Arms, Brow, Legs, Mouth, Rifle, Suit, camoBlobs, torsoPath } from "./SyriaCast";
import { Trump, TrumpProps } from "./Trump";

// Ahmed al-Sharaa (Abu Mohammad al-Julani), drawn from his photos across the years. Same 400x800 box as the
// other rigs (feet at y≈766). Likeness cues: long narrow face, thick short dark hair brushed back with a slight
// lift at the front, thick low straight brows that dip towards the nose, deep-set dark eyes under heavy lids,
// long straight nose with a broad base, full black beard joined to a trimmed moustache, light olive skin.
//   variant "young"    — 2003, aged 21, leaving for Iraq: short scruffy beard, khaki jacket, backpack straps
//           "prisoner" — US detention in Iraq (Camp Bucca), 2006–2011: buzzed hair, scruffy beard, yellow jumpsuit
//           "nusra"    — al-Nusra years (2016 video): off-white turban wound tight, long full beard, woodland camo jacket
//           "fighter"  — Dec 2024 offensive: bare head, full beard, plain olive field uniform
//           "suit"     — president, 2025: navy suit, white shirt, dark tie, beard trimmed short with grey
// Animate: blink, talk, look, wave (raises his right arm), mood.
type Mood = "neutral" | "smile" | "stern" | "scared";
export type JulaniVariant = "young" | "prisoner" | "nusra" | "fighter" | "suit";
const INK = "#1d1512";
const LINE = 6;
const cl = (v: number) => Math.min(1, Math.max(0, v));
const SKIN = "#d6a682", SHADE = "#b8865f", HAIR = "#15100d", HAIR_HI = "#3b302a";

export const Julani: React.FC<{ variant?: JulaniVariant; mood?: Mood; blink?: number; talk?: number; look?: number; wave?: number; height?: number; rifle?: boolean }> = ({
  variant = "fighter", mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800, rifle = false,
}) => {
  const id = `jl-${variant}`;
  const open = 1 - cl(blink);
  const young = variant === "young", prisoner = variant === "prisoner", nusra = variant === "nusra", suit = variant === "suit";
  // beard: how far it drops below the chin, and whether it is neatly trimmed
  const drop = young ? 0 : prisoner ? 14 : nusra ? 60 : suit ? -14 : 26;
  const neat = suit;
  const tilt = mood === "stern" ? 8 : mood === "scared" ? -6 : 3;
  const chin = 416 + drop;
  const beardPath = `M 112 262 C 110 300 114 340 128 372 C 146 ${404 + drop * 0.7} 172 ${chin} 200 ${chin + 4} C 228 ${chin} 254 ${404 + drop * 0.7} 272 372 C 286 340 290 300 288 262
    C 284 296 274 318 258 330 C 244 326 226 324 200 330 C 174 324 156 326 142 330 C 126 318 116 296 112 262 Z`;
  const outfit = young ? "#8a7a56" : prisoner ? "#e8b42c" : nusra ? "#7a7a56" : suit ? "#1d2740" : "#5f6646";
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <defs>
        <clipPath id={`${id}-t`}><path d={torsoPath()} /></clipPath>
        <clipPath id={`${id}-b`}><path d={beardPath} /></clipPath>
      </defs>
      <Legs color={young ? "#33415a" : prisoner ? "#e0aa22" : nusra ? "#5c5a42" : suit ? "#1a2238" : "#565c3e"} shoe={prisoner ? "#e8e2d6" : suit ? "#0e0e0e" : "#2a2420"} />

      {/* ---- clothes ---- */}
      {suit ? (
        <g>
          <Suit jacket="#1d2740" lapel="#18203a" tie="#1e2a4a" />
          <Arms color="#1d2740" skin={SKIN} wave={wave} cuff="#f4f4f0" />
        </g>
      ) : (
        <g>
          <path d={torsoPath()} fill={outfit} stroke={INK} strokeWidth={LINE} />
          {nusra && <g clipPath={`url(#${id}-t)`}>{camoBlobs(["#4e5236", "#9a9068", "#3a3426", "#6f7a4a"], 5)}</g>}
          {prisoner && (
            <g>
              {/* jumpsuit: V-neck, front zip, chest pocket, detainee number */}
              <path d="M 170 400 L 200 452 L 230 400" fill="#d9a420" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
              <path d="M 200 452 V 672" stroke={INK} strokeWidth={3} opacity={0.55} />
              <rect x={226} y={480} width={46} height={40} rx={4} fill="#d9a420" stroke={INK} strokeWidth={3} />
              <rect x={124} y={478} width={58} height={26} rx={3} fill="#f6f2e8" stroke={INK} strokeWidth={2.5} />
              <path d="M 130 491 h 46" stroke={INK} strokeWidth={3} strokeDasharray="5 3" />
            </g>
          )}
          {young && (
            <g>
              {/* open khaki jacket over a dark t-shirt, backpack straps */}
              <path d="M 166 400 L 200 470 L 234 400 L 236 676 L 164 676 Z" fill="#2c2f36" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
              <path d="M 166 400 L 150 460 L 176 470 L 186 676 M 234 400 L 250 460 L 224 470 L 214 676" fill="none" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
              <path d="M 128 420 C 120 500 124 600 136 660 M 272 420 C 280 500 276 600 264 660" stroke="#2d2a26" strokeWidth={18} fill="none" strokeLinecap="round" />
              <rect x={118} y={520} width={28} height={16} rx={3} fill="#555" stroke={INK} strokeWidth={2} />
              <rect x={254} y={520} width={28} height={16} rx={3} fill="#555" stroke={INK} strokeWidth={2} />
            </g>
          )}
          {(nusra || variant === "fighter") && (
            <g>
              <path d="M 168 400 L 200 448 L 232 400" fill={nusra ? "#5e6040" : "#565c3e"} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
              <path d="M 200 448 V 672" stroke={INK} strokeWidth={3} opacity={0.6} />
              {[130, 224].map((x) => <g key={x}><rect x={x} y={472} width={46} height={42} rx={4} fill={nusra ? "#6a6c4a" : "#565c3e"} stroke={INK} strokeWidth={3} /><path d={`M ${x} 484 h 46`} stroke={INK} strokeWidth={3} /><circle cx={x + 23} cy={492} r={3} fill={INK} /></g>)}
              {[140, 228].map((x) => <rect key={`p${x}`} x={x} y={580} width={38} height={36} rx={4} fill={nusra ? "#6a6c4a" : "#565c3e"} stroke={INK} strokeWidth={3} />)}
            </g>
          )}
          <path d={torsoPath()} fill="none" stroke={INK} strokeWidth={LINE} />
          <Arms color={outfit} skin={SKIN} wave={wave} />
        </g>
      )}

      {/* ---- neck, ears, face ---- */}
      <path d="M 174 352 L 174 404 L 226 404 L 226 352 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      {!nusra && [108, 292].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy={268} rx={15} ry={27} fill={SKIN} stroke={INK} strokeWidth={LINE} />
          <path d={`M ${x + (x < 200 ? 3 : -3)} 256 q ${x < 200 ? -6 : 6} 12 0 24`} stroke={SHADE} strokeWidth={3} fill="none" />
        </g>
      ))}
      {/* long narrow face */}
      <path d="M 200 118 C 258 118 290 160 290 228 C 290 292 286 336 272 366 C 256 398 230 414 200 414 C 170 414 144 398 128 366 C 114 336 110 292 110 228 C 110 160 142 118 200 118 Z"
        fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* cheekbone shading */}
      <path d="M 128 300 Q 140 318 152 322 M 272 300 Q 260 318 248 322" stroke={SHADE} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.7} />

      {/* ---- hair / turban ---- */}
      {nusra ? (
        <g>
          {/* off-white turban wound round the head, a tail down behind the shoulder */}
          <path d="M 102 210 C 92 140 140 84 200 82 C 260 84 308 140 298 210 C 300 222 296 230 288 232 C 240 214 160 214 112 232 C 104 230 100 222 102 210 Z" fill="#f1ece2" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${112 + i * 4} ${206 - i * 26} C ${160} ${180 - i * 30} ${240} ${170 - i * 30} ${290 - i * 6} ${200 - i * 24}`} stroke="#c9c0ae" strokeWidth={3} fill="none" strokeLinecap="round" />)}
          <path d="M 112 232 C 160 214 240 214 288 232" stroke={INK} strokeWidth={4} fill="none" />
          <path d="M 108 236 C 108 250 110 262 112 270 M 292 236 C 292 250 290 262 288 270" stroke={HAIR} strokeWidth={8} strokeLinecap="round" />
        </g>
      ) : prisoner ? (
        <g>
          {/* buzzed hair */}
          <path d="M 110 230 C 104 160 146 110 200 108 C 254 110 296 160 290 230 C 284 196 270 176 250 166 C 230 158 170 158 150 166 C 130 176 116 196 110 230 Z" fill="#2a221d" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={140 + (i * 37) % 120} cy={142 + ((i * 53) % 26)} r={1.6} fill="#4a3e36" />)}
        </g>
      ) : (
        <g>
          {/* thick short hair brushed back, a little lift at the front, short sides */}
          <path d="M 110 236 C 98 156 140 96 202 94 C 266 94 304 150 290 236 C 286 206 280 186 270 174 C 262 154 238 142 206 142 C 172 142 146 150 132 170 C 120 186 114 208 110 236 Z"
            fill={HAIR} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 132 168 C 150 132 196 116 248 126 C 272 132 286 150 288 170" stroke={INK} strokeWidth={4} fill="none" />
          <path d="M 150 140 C 180 116 232 112 266 132 M 160 154 C 196 132 240 132 272 150 M 176 116 C 206 104 240 106 262 118" stroke={HAIR_HI} strokeWidth={3} fill="none" strokeLinecap="round" />
          {suit && <path d="M 118 204 C 116 214 114 224 112 232 M 284 204 C 286 214 288 224 290 232" stroke="#8a8580" strokeWidth={3} strokeLinecap="round" />}
        </g>
      )}

      {/* ---- brows: thick, low, straight, dipping to the nose ---- */}
      <Brow color={HAIR} y={236} dx={42} w={12} tilt={tilt} arch={2} len={27} />
      {/* deep-set dark eyes under heavy lids */}
      <path d="M 134 250 Q 158 244 184 252 M 266 250 Q 242 244 216 252" stroke={SHADE} strokeWidth={3} fill="none" opacity={0.7} />
      <Almond id={`${id}-el`} x={158} y={266} w={36} h={10} f={-1} droop={2} iris="#2a1a10" px={look * 4} lid={0.35} open={open} />
      <Almond id={`${id}-er`} x={242} y={266} w={36} h={10} f={1} droop={2} iris="#2a1a10" px={look * 4} lid={0.35} open={open} />
      <path d="M 144 282 Q 158 288 174 283 M 256 282 Q 242 288 226 283" stroke={SHADE} strokeWidth={2.5} fill="none" opacity={0.8} />
      {/* long straight nose, broad base */}
      <path d="M 194 262 C 193 286 190 302 182 316 C 184 330 216 330 218 316 C 210 302 207 286 206 262" fill={SKIN} stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 184 321 q 7 6 12 0 M 204 321 q 7 6 12 0" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />

      {/* ---- beard ---- */}
      {young ? (
        <g>
          {/* short scruff: a shadow of stubble plus a thin beard line */}
          <path d={beardPath} fill="#3a2e28" opacity={0.55} />
          <path d={beardPath} fill="none" stroke={HAIR} strokeWidth={2} opacity={0.5} />
          <path d="M 168 340 C 180 332 194 334 200 337 C 206 334 220 332 232 340 C 222 346 210 344 200 343 C 190 344 178 346 168 340 Z" fill={HAIR} opacity={0.85} />
        </g>
      ) : (
        <g>
          <path d={beardPath} fill={HAIR} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
          <g clipPath={`url(#${id}-b)`}>
            {Array.from({ length: neat ? 8 : 16 }, (_, i) => {
              const x = 124 + (i * 151) % 152, y = 336 + ((i * 67) % (40 + drop));
              return <path key={i} d={`M ${x} ${y} q ${neat ? 1 : 3} 6 ${neat ? 0 : -1} ${neat ? 8 : 14}`} stroke={HAIR_HI} strokeWidth={2.2} fill="none" strokeLinecap="round" />;
            })}
            {suit && Array.from({ length: 9 }, (_, i) => <path key={`g${i}`} d={`M ${150 + i * 12} ${380 + Math.sin(i) * 10} l 1 7`} stroke="#9a948c" strokeWidth={2} />)}
          </g>
          {(prisoner || nusra) && <path d={`M 140 ${360 + drop * 0.5} l -6 10 M 260 ${360 + drop * 0.5} l 6 10 M 200 ${chin + 2} l 0 8`} stroke={HAIR} strokeWidth={4} strokeLinecap="round" />}
          {/* moustache joined to the beard */}
          <path d="M 162 344 C 176 330 194 332 200 336 C 206 332 224 330 238 344 C 228 352 212 350 200 348 C 188 350 172 352 162 344 Z" fill={HAIR} stroke={INK} strokeWidth={3} />
        </g>
      )}
      {/* lips show through the beard */}
      <path d="M 180 358 Q 200 352 220 358 Q 212 372 200 373 Q 188 372 180 358 Z" fill="#b97a66" />
      <g transform="translate(0 6)"><Mouth m={cl(talk)} y={354} w={16} mood={mood} lip="#b8705e" /></g>
      {/* bare skin patch under the lower lip */}
      {!young && <path d="M 192 372 Q 200 376 208 372" stroke={HAIR} strokeWidth={6} strokeLinecap="round" />}
      {rifle && <Rifle x={128} y={610} rot={-16} />}
    </svg>
  );
};

// Trump standing, full figure (2025): the Trump head rig on a broad navy suit with the long red tie, arms and legs,
// so he can stand and shake hands next to the other rigs. wave raises his right arm.
export const TrumpFull: React.FC<TrumpProps & { wave?: number }> = ({ wave = 0, height = 800, ...p }) => (
  <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
    <defs><clipPath id="tf-head"><rect x={0} y={0} width={400} height={300} /><path transform="translate(20 -10) scale(0.9)" d="M 60 240 L 340 240 L 306 300 C 304 340 304 340 290 368 C 272 400 238 412 200 412 C 162 412 128 400 110 368 C 96 340 96 340 94 300 Z" /></clipPath></defs>
    <Legs color="#1c2540" />
    <Suit jacket="#1c2540" lapel="#171d2c" tie="#d4232b" broad pin />
    <path d="M 192 424 L 208 424 L 216 600 L 200 620 L 184 600 Z" fill="#d4232b" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    <Arms color="#1c2540" skin="#eba571" wave={wave} cuff="#f4f4f0" />
    <path d="M 176 340 L 176 404 L 224 404 L 224 340 Z" fill="#cf8650" stroke={INK} strokeWidth={4} />
    <g clipPath="url(#tf-head)"><g transform="translate(20 -10) scale(0.9)"><Trump {...p} height={800} /></g></g>
  </svg>
);
