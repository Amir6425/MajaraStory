import React from "react";
import { Arms, Brow, Eyes, Legs, Mouth, Suit, torsoPath } from "./SyriaCast";

// Cast for the Zarqawi video (V10). Same 400x800 box as the other rigs (feet at y≈766); all take
// blink/talk/look/wave/height.
//   Zarqawi — Abu Musab al-Zarqawi (Ahmad al-Khalayleh, 1966–2006): stocky and heavy-set, a very round full face
//             with fleshy cheeks, small dark eyes under heavy straight brows, a broad flat nose, short black hair
//             with a slightly receding front, and (from the 1990s on) a full, dense, rounded black beard.
//             variant "thug"   — Zarqa, Jordan, 1980s: no beard, thick moustache and stubble, quiff, black leather
//                                jacket over a white T-shirt, tattoos on the back of the hand.
//                     "afghan" — Afghanistan, 1989–90s: pakol (rolled wool cap), shalwar kameez and waistcoat.
//                     "prison" — Jordan, 1994–99: blue prison uniform, full beard.
//                     "leader" — al-Qaeda in Iraq, 2004–06 (as in his April 2006 video): black shirt and trousers,
//                                black chest rig with pouches, white trainers; `gun` gives him the belt-fed machine
//                                gun (M249) held across the body.
//   Powell  — Colin Powell at the UN Security Council, Feb 2003: brown skin, round face, close-cropped grey hair
//             receding at the temples, clean-shaven, dark suit; `vial` raises a small vial in his right hand.
//   KingAbdullah — King Abdullah II of Jordan, 1999: short dark hair, neat moustache, dark suit.
//   Adviser — his spiritual adviser (Iraq, 2006): white thobe, white headscarf with black agal, black beard.
//   Elder   — an elder of the Khalayleh family (Zarqa, 2005): red-and-white shemagh, black agal, grey moustache,
//             beige thobe; `paper` holds an open newspaper.
//   Guard   — a Jordanian prison guard: dark blue uniform, peaked cap.
//   Hostage — a hostage in an orange jumpsuit, hands behind his back, head bowed; `kneel` puts him on his knees.

const INK = "#1d1512";
const LINE = 6;
type Base = { blink?: number; talk?: number; look?: number; wave?: number; height?: number };
type Mood = "neutral" | "smile" | "stern" | "scared";
const cl = (v: number) => Math.min(1, Math.max(0, v));
const Box: React.FC<{ height: number; children: React.ReactNode }> = ({ height, children }) => (
  <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>{children}</svg>
);

// belt-fed light machine gun (M249), drawn across the body from the hip (stock at viewer's right)
export const Saw: React.FC<{ x?: number; y?: number; rot?: number; s?: number }> = ({ x = 200, y = 560, rot = -14, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -250 -8 H -120" stroke="#1b1b1e" strokeWidth={11} strokeLinecap="round" />
    <path d="M -250 -8 H -120" stroke={INK} strokeWidth={2} />
    <path d="M -236 -2 L -248 34 M -230 -2 L -218 34" stroke="#26262a" strokeWidth={5} strokeLinecap="round" />
    <path d="M -130 -26 H 40 V 14 H -130 Z" fill="#26262a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -126 -26 H -30 V -38 H -120 Z" fill="#1d1d20" stroke={INK} strokeWidth={3} />
    <path d="M -150 -18 H -126 M -150 6 H -126" stroke="#3a3a40" strokeWidth={8} strokeLinecap="round" />
    <path d="M -70 14 H -10 V 72 H -70 Z" fill="#4a4b3a" stroke={INK} strokeWidth={4} />
    <path d="M -70 30 H -10" stroke={INK} strokeWidth={2} opacity={0.5} />
    <path d="M -64 14 C -76 -6 -96 -10 -110 -26" stroke="#b08d3c" strokeWidth={8} fill="none" strokeDasharray="5 3" />
    <path d="M 0 14 L 14 54 L 34 54 L 24 14 Z" fill="#26262a" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    <path d="M 40 -20 L 130 -8 L 134 30 L 40 14 Z" fill="#26262a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
  </g>
);

// Zarqawi ------------------------------------------------------------------------------------------------------
export type ZarqawiVariant = "thug" | "afghan" | "prison" | "leader";
export const Zarqawi: React.FC<Base & { variant?: ZarqawiVariant; mood?: Mood; gun?: boolean }> = ({ variant = "leader", mood = "stern", gun = false, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#cf9a73", SHADE = "#ad7a55", HAIR = "#15110e";
  const thug = variant === "thug", afghan = variant === "afghan", prison = variant === "prison", leader = variant === "leader";
  const open = 10 * (1 - cl(blink));
  const body = thug ? "#1e1c1e" : afghan ? "#8f8270" : prison ? "#f2f0ea" : "#1a1a1e";
  const legs = thug ? "#2c3a52" : afghan ? "#a3977f" : prison ? "#f2f0ea" : "#18181c";
  const beardBottom = afghan ? 440 : prison ? 446 : 458;
  return (
    <Box height={height}>
      <Legs color={legs} shoe={leader ? "#e9e9e6" : thug ? "#2a2018" : "#2a241e"} />
      {leader && <path d="M 136 764 h 36 M 226 764 h 36" stroke="#9aa0a8" strokeWidth={3} />}
      {prison && <path d="M 171 664 L 166 750 M 229 664 L 234 750" stroke="#141416" strokeWidth={23} strokeDasharray="12 14" />}
      {/* body: broad, heavy-set */}
      {afghan ? (
        <g>
          {/* kameez: a long tunic to the knees, with slits; waistcoat over it */}
          <path d="M 200 396 C 300 396 318 482 314 566 L 322 700 L 78 700 L 86 566 C 82 482 100 396 200 396 Z" fill={body} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 120 412 C 98 470 96 590 104 660 L 178 664 L 184 460 Z M 280 412 C 302 470 304 590 296 660 L 222 664 L 216 460 Z" fill="#4e463c" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 200 404 L 200 470" stroke="#6f6454" strokeWidth={4} />
        </g>
      ) : (
        <path d={torsoPath(false, true)} fill={body} stroke={INK} strokeWidth={LINE} />
      )}
      {thug && (
        <g>
          {/* white T-shirt under an open leather jacket */}
          <path d="M 168 402 L 182 678 L 218 678 L 232 402 Z" fill="#f2f0ea" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 168 402 L 148 470 L 176 460 L 182 678 M 232 402 L 252 470 L 224 460 L 218 678" fill="none" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 120 470 C 140 500 150 560 150 640 M 280 470 C 260 500 250 560 250 640" stroke="#3a3638" strokeWidth={3} fill="none" opacity={0.7} />
          <path d="M 110 440 C 130 430 150 434 160 446" stroke="#4a4648" strokeWidth={4} fill="none" opacity={0.6} />
        </g>
      )}
      {prison && (
        <g>
          {/* black-and-white striped prison uniform */}
          <clipPath id="zqStripe"><path d={torsoPath(false, true)} /></clipPath>
          <g clipPath="url(#zqStripe)">{Array.from({ length: 10 }, (_, i) => <rect key={i} x={70} y={400 + i * 30} width={260} height={15} fill="#141416" />)}</g>
          <path d={torsoPath(false, true)} fill="none" stroke={INK} strokeWidth={LINE} />
          <path d="M 166 402 L 200 446 L 234 402" fill="#f2f0ea" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <rect x={226} y={486} width={52} height={26} fill="#f2f0ea" stroke={INK} strokeWidth={3} />
          <path d="M 234 499 h 36" stroke="#141416" strokeWidth={4} strokeDasharray="5 3" />
        </g>
      )}
      {leader && (
        <g>
          {/* black chest rig: straps over the shoulders, a row of magazine pouches */}
          <path d="M 150 404 L 168 520 M 250 404 L 232 520" stroke="#2c2e28" strokeWidth={22} />
          <path d="M 116 520 H 284 V 600 H 116 Z" fill="#2c2e28" stroke={INK} strokeWidth={4} />
          {[124, 166, 208, 250].map((x) => <g key={x}><rect x={x} y={510} width={34} height={60} rx={4} fill="#34362f" stroke={INK} strokeWidth={3} /><path d={`M ${x} ${526} h 34`} stroke={INK} strokeWidth={2.5} /></g>)}
          <path d="M 200 404 L 200 510" stroke="#2a2a30" strokeWidth={4} />
        </g>
      )}
      <Arms color={thug ? "#262325" : body} skin={SKIN} wave={wave} cuff={afghan ? "#a3977f" : undefined} />
      {prison && (
        <g stroke="#141416" strokeWidth={26} fill="none" strokeDasharray="12 14">
          <path d="M 296 470 Q 320 540 310 600" />
          <g transform={`rotate(${wave * 150} 104 470)`}><path d="M 104 470 Q 80 540 90 600" /></g>
        </g>
      )}
      {thug && (
        <g stroke="#2f4a7a" strokeWidth={2.5} fill="none" strokeLinecap="round">
          {/* homemade tattoos on the back of the hands */}
          <path d="M 306 612 l 6 6 l 6 -6 M 312 618 v 6" />
          <path d="M 82 614 q 6 -6 12 0 q -6 6 -12 0" />
        </g>
      )}
      {gun && <Saw x={226} y={600} rot={-14} s={0.95} />}
      {gun && <circle cx={140} cy={606} r={13} fill={SKIN} stroke={INK} strokeWidth={4} />}

      {/* thick neck */}
      <path d="M 162 358 L 162 406 L 238 406 L 238 358 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      {thug && <path d="M 170 400 Q 200 418 230 400" stroke={INK} strokeWidth={3} fill="none" />}
      {/* ears */}
      {[92, 308].map((x) => <ellipse key={x} cx={x} cy={276} rx={17} ry={27} fill={SKIN} stroke={INK} strokeWidth={LINE} />)}
      {/* very round, full face with fleshy cheeks */}
      <path d="M 200 130 C 282 130 314 182 314 252 C 314 318 300 362 270 390 C 250 408 226 416 200 416 C 174 416 150 408 130 390 C 100 362 86 318 86 252 C 86 182 118 130 200 130 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 120 300 Q 128 338 152 354 M 280 300 Q 272 338 248 354" stroke={SHADE} strokeWidth={3} fill="none" strokeLinecap="round" />
      {/* hair: short and black, a slightly receding front; the thug wears it fuller with a quiff */}
      {thug ? (
        <path d="M 88 248 C 80 158 134 104 204 104 C 270 106 320 156 312 248 C 296 208 286 186 272 172 C 252 152 226 142 196 150 C 170 140 140 152 126 170 C 112 188 104 212 100 244 Z" fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      ) : !afghan && (
        <path d="M 96 226 C 90 160 136 114 200 112 C 264 114 310 160 304 226 C 300 204 292 188 282 176 C 258 166 230 162 200 164 C 170 162 142 166 118 176 C 108 188 100 204 96 226 Z" fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      )}
      {afghan && (
        <g>
          {/* pakol: a flat round wool cap with a thick rolled brim */}
          <path d="M 108 196 C 104 132 150 100 200 100 C 250 100 296 132 292 196 Z" fill="#c9b48e" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M 100 214 C 98 182 140 168 200 168 C 260 168 302 182 300 214 C 300 236 260 230 200 230 C 140 230 100 236 100 214 Z" fill="#b8a27a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M 120 200 C 160 188 240 188 280 200" stroke="#9d8862" strokeWidth={3} fill="none" />
        </g>
      )}
      <Brow color={HAIR} y={240} dx={42} w={11} tilt={mood === "stern" ? 6 : 0} len={27} arch={2} />
      <Eyes open={open * 0.85} px={look * 4} iris="#2a1a10" y={268} dx={44} rx={12} lid={1} mood={mood} />
      {/* broad, flat nose */}
      <path d="M 194 262 C 194 284 186 302 176 318 C 182 336 218 336 224 318 C 214 302 206 284 206 262" fill={SKIN} stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 182 324 q 7 6 13 0 M 205 324 q 7 6 13 0" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
      {/* beard: full, dense and rounded (the thug has only stubble) */}
      {thug ? (
        <path d="M 100 290 C 108 342 134 384 168 402 C 186 412 214 412 232 402 C 266 384 292 342 300 290 C 280 330 262 356 240 360 C 226 352 214 350 200 350 C 186 350 174 352 160 360 C 138 356 120 330 112 290 Z" fill={HAIR} opacity={0.28} />
      ) : (
        <g>
          <path d={`M 98 262 C 96 312 106 352 130 390 C 146 ${beardBottom - 14} 172 ${beardBottom} 200 ${beardBottom} C 228 ${beardBottom} 254 ${beardBottom - 14} 270 390 C 294 352 304 312 302 262 C 298 310 280 334 250 344 C 234 334 216 332 200 334 C 184 332 166 334 150 342 C 126 330 110 304 104 252 Z`} fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <g stroke="#3a302a" strokeWidth={2.5} fill="none" strokeLinecap="round" opacity={0.6}>
            {Array.from({ length: 22 }, (_, i) => { const x = 136 + ((i * 37) % 128), y = 364 + ((i * 53) % Math.max(30, beardBottom - 384)); return <path key={i} d={`M ${x} ${y} q ${(i % 3) - 1} 8 ${i % 2 ? 3 : -3} 14`} />; })}
          </g>
        </g>
      )}
      {/* thick moustache */}
      <path d="M 160 344 C 176 332 192 334 200 340 C 208 334 224 332 240 344 C 232 354 214 354 200 351 C 186 354 168 354 160 344 Z" fill={HAIR} stroke={INK} strokeWidth={3} />
      {!thug && <ellipse cx={200} cy={368} rx={17} ry={7} fill="#a86650" stroke={INK} strokeWidth={2.5} />}
      <Mouth m={cl(talk)} y={364} w={18} mood={mood} />
    </Box>
  );
};

// Colin Powell -------------------------------------------------------------------------------------------------
export const Powell: React.FC<Base & { mood?: Mood; vial?: boolean }> = ({ mood = "neutral", vial = false, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#8e5d3f", SHADE = "#714730";
  const open = 10 * (1 - cl(blink));
  const w = vial ? Math.max(wave, 0.72) : wave;
  return (
    <Box height={height}>
      <Legs color="#1f2638" />
      <Suit jacket="#222a3e" lapel="#1b2234" tie="#6b88b8" />
      <Arms color="#222a3e" skin={SKIN} wave={w} cuff="#f4f4f0" />
      {vial && (
        <g transform={`rotate(${w * 150} 104 470)`}>
          <rect x={80} y={630} width={14} height={40} rx={6} fill="#e8f2f6" stroke={INK} strokeWidth={3} />
          <rect x={80} y={630} width={14} height={10} rx={3} fill="#c94a3a" stroke={INK} strokeWidth={2} />
        </g>
      )}
      <path d="M 170 356 L 170 404 L 230 404 L 230 356 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      <path d="M 166 392 L 200 414 L 234 392 L 236 406 L 200 424 L 164 406 Z" fill="#f4f4f0" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      {[102, 298].map((x) => <ellipse key={x} cx={x} cy={274} rx={18} ry={28} fill={SKIN} stroke={INK} strokeWidth={LINE} />)}
      {/* round head, broad jaw */}
      <path d="M 200 116 C 268 116 300 166 300 238 C 300 306 290 352 266 382 C 248 404 226 414 200 414 C 174 414 152 404 134 382 C 110 352 100 306 100 238 C 100 166 132 116 200 116 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* close-cropped grey hair, high receding temples */}
      <path d="M 102 236 C 96 166 136 116 200 114 C 264 116 304 166 298 236 C 294 214 288 196 278 184 C 270 160 240 146 200 146 C 160 146 130 160 122 184 C 112 196 106 214 102 236 Z" fill="#b9b4ac" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 140 150 Q 200 134 260 150" stroke="#d6d2cb" strokeWidth={3} fill="none" opacity={0.7} />
      <path d="M 160 188 Q 200 180 240 188" stroke={SHADE} strokeWidth={2.5} fill="none" />
      <Brow color="#2a2420" y={238} dx={42} w={8} tilt={mood === "stern" ? 4 : 0} len={25} arch={6} />
      <Eyes open={open} px={look * 4} iris="#2a1a10" y={264} dx={42} rx={14} bags mood={mood} />
      {/* broad nose */}
      <path d="M 194 262 C 194 284 186 302 176 318 C 182 336 218 336 224 318 C 214 302 206 284 206 262" fill={SKIN} stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 182 324 q 7 6 13 0 M 205 324 q 7 6 13 0" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
      <path d="M 150 320 Q 158 350 176 360 M 250 320 Q 242 350 224 360" stroke={SHADE} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Mouth m={cl(talk)} y={362} w={22} mood={mood} lip="#6e3a2c" />
    </Box>
  );
};

// King Abdullah II, 1999 ---------------------------------------------------------------------------------------
export const KingAbdullah: React.FC<Base & { mood?: Mood }> = ({ mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#d3a27c", SHADE = "#b4825d";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#1d1f26" />
      <Suit jacket="#25272f" lapel="#1f2128" tie="#7a2430" pin />
      <Arms color="#25272f" skin={SKIN} wave={wave} cuff="#f4f4f0" />
      <path d="M 170 356 L 170 404 L 230 404 L 230 356 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      <path d="M 166 392 L 200 414 L 234 392 L 236 406 L 200 424 L 164 406 Z" fill="#f4f4f0" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      {[104, 296].map((x) => <ellipse key={x} cx={x} cy={272} rx={16} ry={26} fill={SKIN} stroke={INK} strokeWidth={LINE} />)}
      <path d="M 200 120 C 266 120 296 168 296 238 C 296 306 286 350 262 380 C 244 402 224 410 200 410 C 176 410 156 402 138 380 C 114 350 104 306 104 238 C 104 168 134 120 200 120 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* short dark hair, cut close, receding at the temples */}
      <path d="M 106 232 C 98 160 140 114 200 112 C 260 114 302 160 294 232 C 290 206 282 188 270 176 C 262 158 236 148 200 150 C 164 148 138 158 130 176 C 118 188 110 206 106 232 Z" fill="#231c17" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <Brow color="#231c17" y={240} dx={40} w={8} tilt={mood === "stern" ? 4 : 0} len={24} arch={5} />
      <Eyes open={open} px={look * 4} iris="#3a2a1e" y={264} dx={40} rx={14} mood={mood} />
      <path d="M 196 262 C 196 286 190 304 184 318 C 190 332 210 332 216 318 C 210 304 204 286 204 262" fill={SKIN} stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
      {/* neat moustache, light shadow of a beard */}
      <path d="M 120 300 C 126 350 156 396 200 400 C 244 396 274 350 280 300" fill="none" stroke="#231c17" strokeWidth={10} opacity={0.12} />
      <path d="M 168 340 C 180 332 192 332 200 336 C 208 332 220 332 232 340 C 226 348 212 348 200 346 C 188 348 174 348 168 340 Z" fill="#231c17" stroke={INK} strokeWidth={2.5} />
      <Mouth m={cl(talk)} y={360} w={18} mood={mood} />
    </Box>
  );
};

// headscarf (ghutra / shemagh) with agal: frames the face and falls over the shoulders
const SCARF = "M 92 250 C 82 150 130 96 200 94 C 270 96 318 150 308 250 C 318 330 330 410 324 470 L 268 452 C 280 380 280 300 276 250 L 124 250 C 120 300 120 380 132 452 L 76 470 C 70 410 82 330 92 250 Z";
const Headscarf: React.FC<{ cloth: string; check?: string }> = ({ cloth, check }) => (
  <g>
    <clipPath id="zqScarf"><path d={SCARF} /></clipPath>
    <path d="M 92 250 C 82 150 130 96 200 94 C 270 96 318 150 308 250 C 318 330 330 410 324 470 L 268 452 C 280 380 280 300 276 250 L 124 250 C 120 300 120 380 132 452 L 76 470 C 70 410 82 330 92 250 Z" fill={cloth} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
    {check && (
      <g stroke={check} strokeWidth={4} opacity={0.85} clipPath="url(#zqScarf)">
        {Array.from({ length: 9 }, (_, i) => <path key={`a${i}`} d={`M ${110 + i * 22} 110 L ${80 + i * 22} 460`} strokeDasharray="7 7" />)}
        {Array.from({ length: 9 }, (_, i) => <path key={`b${i}`} d={`M ${90 + i * 26} 120 L ${150 + i * 22} 460`} strokeDasharray="7 7" />)}
      </g>
    )}
    <path d="M 120 168 C 150 150 250 150 280 168 L 280 186 C 250 170 150 170 120 186 Z" fill="#141414" stroke={INK} strokeWidth={3} />
    <path d="M 118 190 C 150 174 250 174 282 190 L 282 206 C 250 192 150 192 118 206 Z" fill="#141414" stroke={INK} strokeWidth={3} />
  </g>
);
const ThobeBody: React.FC<{ color: string }> = ({ color }) => (
  <g>
    <path d="M 200 398 C 286 398 304 480 304 560 L 316 760 L 84 760 L 96 560 C 96 480 114 398 200 398 Z" fill={color} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
    <path d="M 200 404 L 200 520" stroke="#000" strokeWidth={3} opacity={0.15} />
  </g>
);
const Face: React.FC<{ skin: string; shade: string }> = ({ skin, shade }) => (
  <g>
    <path d="M 170 356 L 170 404 L 230 404 L 230 356 Z" fill={shade} stroke={INK} strokeWidth={4} />
    <path d="M 200 120 C 264 120 294 168 294 238 C 294 306 284 350 260 380 C 242 402 222 410 200 410 C 178 410 158 402 140 380 C 116 350 106 306 106 238 C 106 168 136 120 200 120 Z" fill={skin} stroke={INK} strokeWidth={LINE} />
  </g>
);

// spiritual adviser ----------------------------------------------------------------------------------------------
export const Adviser: React.FC<Base & { mood?: Mood }> = ({ mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#c9956f", SHADE = "#a87552";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <ThobeBody color="#f2efe6" />
      <Arms color="#f2efe6" skin={SKIN} wave={wave} />
      <Face skin={SKIN} shade={SHADE} />
      <Headscarf cloth="#f7f5ef" />
      <Brow color="#1d1612" y={242} dx={40} w={8} tilt={mood === "stern" ? 4 : 0} />
      <Eyes open={open} px={look * 4} iris="#2a1a10" y={266} dx={40} rx={14} mood={mood} />
      <path d="M 196 264 C 196 288 190 306 184 320 C 190 334 210 334 216 320 C 210 306 204 288 204 264" fill={SKIN} stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 114 260 C 114 320 130 370 160 410 C 172 432 228 432 240 410 C 270 370 286 320 286 260 C 280 310 264 334 244 344 C 230 336 214 334 200 336 C 186 334 170 336 156 344 C 136 334 120 310 114 260 Z" fill="#1d1612" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 166 346 C 180 336 194 338 200 342 C 206 338 220 336 234 346 C 226 354 212 354 200 352 C 188 354 174 354 166 346 Z" fill="#140f0c" stroke={INK} strokeWidth={3} />
      <Mouth m={cl(talk)} y={366} w={16} mood={mood} />
    </Box>
  );
};

// family elder with a newspaper -----------------------------------------------------------------------------------
export const Elder: React.FC<Base & { mood?: Mood; paper?: boolean }> = ({ mood = "neutral", paper = false, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#c48d66", SHADE = "#a2704c";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <ThobeBody color="#d9ccb0" />
      <Arms color="#d9ccb0" skin={SKIN} wave={wave} />
      <Face skin={SKIN} shade={SHADE} />
      <Headscarf cloth="#f4f1ea" check="#c0282d" />
      <path d="M 150 196 Q 200 186 250 196" stroke={SHADE} strokeWidth={2.5} fill="none" />
      <Brow color="#8e8a84" y={242} dx={40} w={8} tilt={mood === "stern" ? 4 : -3} />
      <Eyes open={open} px={look * 4} iris="#2a1a10" y={266} dx={40} rx={14} bags mood={mood} />
      <path d="M 196 264 C 196 290 188 308 180 322 C 186 336 214 336 220 322 C 212 308 204 290 204 264" fill={SKIN} stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 140 300 Q 148 340 166 356 M 260 300 Q 252 340 234 356" stroke={SHADE} strokeWidth={3} fill="none" strokeLinecap="round" />
      <path d="M 158 348 C 174 334 192 336 200 342 C 208 336 226 334 242 348 C 234 360 214 358 200 354 C 186 358 166 360 158 348 Z" fill="#a8a39b" stroke={INK} strokeWidth={3} />
      <Mouth m={cl(talk)} y={370} w={18} mood={mood} />
      {paper && (
        <g transform="translate(200 560)">
          <path d="M -150 -90 L 0 -80 L 150 -90 L 150 90 L 0 100 L -150 90 Z" fill="#f2efe6" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M 0 -80 V 100" stroke={INK} strokeWidth={3} />
          {[-60, -36, -12, 12, 36, 60].map((y) => <g key={y} stroke="#9a948a" strokeWidth={6}><path d={`M -130 ${y} H -20`} /><path d={`M 20 ${y} H 130`} /></g>)}
          <rect x={20} y={-70} width={110} height={34} fill="#3a3a3a" />
          <circle cx={-136} cy={60} r={13} fill={SKIN} stroke={INK} strokeWidth={4} />
          <circle cx={136} cy={60} r={13} fill={SKIN} stroke={INK} strokeWidth={4} />
        </g>
      )}
    </Box>
  );
};

// Jordanian prison guard --------------------------------------------------------------------------------------------
export const Guard: React.FC<Base & { mood?: Mood; seed?: number }> = ({ mood = "stern", seed = 0, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = ["#c9956f", "#b98660", "#d4a47e"][seed % 3], SHADE = "#a17150";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#1f2a40" />
      <path d={torsoPath()} fill="#26334d" stroke={INK} strokeWidth={LINE} />
      <path d="M 200 404 L 200 670" stroke="#1a2438" strokeWidth={4} />
      {[[124, 470], [232, 470]].map(([x, y], i) => <rect key={i} x={x} y={y} width={44} height={40} rx={4} fill="#2c3a56" stroke={INK} strokeWidth={3} />)}
      <path d="M 92 606 H 308" stroke="#141414" strokeWidth={16} />
      <rect x={190} y={598} width={20} height={16} fill="#c9a640" stroke={INK} strokeWidth={2} />
      <Arms color="#26334d" skin={SKIN} wave={wave} />
      <Face skin={SKIN} shade={SHADE} />
      {/* peaked cap with a badge */}
      <path d="M 110 206 C 106 140 150 108 200 108 C 250 108 294 140 290 206 Z" fill="#1f2a40" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 104 206 H 296 L 300 222 H 100 Z" fill="#141414" stroke={INK} strokeWidth={4} />
      <path d="M 130 222 C 160 248 240 248 270 222 Z" fill="#141414" stroke={INK} strokeWidth={4} />
      <circle cx={200} cy={166} r={14} fill="#d4af37" stroke={INK} strokeWidth={3} />
      <Brow color="#1d1612" y={250} dx={40} w={8} tilt={mood === "stern" ? 5 : 0} />
      <Eyes open={open} px={look * 4} iris="#2a1a10" y={272} dx={40} rx={13} mood={mood} />
      <path d="M 196 270 C 196 292 190 308 184 320 C 190 334 210 334 216 320 C 210 308 204 292 204 270" fill={SKIN} stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 164 344 C 178 334 194 336 200 340 C 206 336 222 334 236 344 C 228 352 212 352 200 350 C 188 352 172 352 164 344 Z" fill="#1d1612" stroke={INK} strokeWidth={3} />
      <Mouth m={cl(talk)} y={364} w={16} mood={mood} />
    </Box>
  );
};

// hostage in an orange jumpsuit -----------------------------------------------------------------------------------
export const Hostage: React.FC<Base & { kneel?: boolean }> = ({ kneel = false, blink = 0, height = 800 }) => {
  const SKIN = "#e2b896", SHADE = "#c49674";
  const open = 6 * (1 - cl(blink));
  const dy = kneel ? 120 : 0;
  return (
    <Box height={height}>
      {kneel ? (
        <g>
          <path d="M 120 740 C 120 700 160 690 200 690 C 240 690 280 700 280 740 L 290 766 L 110 766 Z" fill="#e8742a" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 200 700 V 766" stroke="#c45e1e" strokeWidth={4} />
        </g>
      ) : (
        <Legs color="#e8742a" shoe="#2a241e" />
      )}
      <g transform={`translate(0 ${dy})`}>
        <path d={torsoPath(true)} fill="#e8742a" stroke={INK} strokeWidth={LINE} />
        <path d="M 170 402 L 200 450 L 230 402" fill="#d9661f" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d="M 200 450 L 200 670" stroke="#c45e1e" strokeWidth={4} />
        {/* arms behind the back */}
        <path d="M 112 470 Q 96 540 130 600 M 288 470 Q 304 540 270 600" stroke="#e8742a" strokeWidth={24} fill="none" strokeLinecap="round" />
        <path d="M 112 470 Q 96 540 130 600 M 288 470 Q 304 540 270 600" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.45} />
        <g transform="rotate(10 200 300)">
          <path d="M 172 360 L 172 404 L 228 404 L 228 360 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
          {[108, 292].map((x) => <ellipse key={x} cx={x} cy={272} rx={15} ry={25} fill={SKIN} stroke={INK} strokeWidth={LINE} />)}
          <path d="M 200 124 C 262 124 290 170 290 238 C 290 304 280 348 258 378 C 240 400 222 408 200 408 C 178 408 160 400 142 378 C 120 348 110 304 110 238 C 110 170 138 124 200 124 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
          <path d="M 112 236 C 104 166 144 120 200 118 C 256 120 296 166 288 236 C 284 206 276 186 264 174 C 240 166 160 166 136 174 C 124 186 116 206 112 236 Z" fill="#4a3424" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <Brow color="#4a3424" y={244} dx={40} w={7} tilt={-4} />
          <Eyes open={open} px={0} iris="#3a2a1e" y={270} dx={40} rx={13} mood="scared" />
          <path d="M 196 268 C 196 290 190 306 184 318 C 190 330 210 330 216 318 C 210 306 204 290 204 268" fill={SKIN} stroke={INK} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 124 300 C 130 350 160 396 200 400 C 240 396 270 350 276 300" fill="none" stroke="#4a3424" strokeWidth={14} opacity={0.25} />
          <Mouth m={0} y={360} w={16} mood="scared" />
        </g>
      </g>
    </Box>
  );
};
