import React from "react";
import { Arms, Brow, Eyes, Mouth } from "./SyriaCast";

// Cast for the Hashashin video (V14). Same 400x800 box as the other rigs (feet at y≈766); all take
// blink/talk/look/wave/height. No portraits from life exist for any of these men: the looks follow the medieval Persian
// miniatures (Jami al-Tawarikh, Nizami manuscripts) and the traditional Iranian depictions.
//   Hassan  — Hassan-i Sabbah, lord of Alamut (1090–1124): a lean ascetic face, hollow cheeks, deep-set burning dark
//             eyes under heavy brows, a long dark beard streaked with grey, a white turban, a dark plain robe and an
//             open black cloak (he lived as an ascetic). `book` = holds a book (scholar of Alamut's library).
//   Nizam   — Khwaja Nizam al-Mulk, vizier of the Seljuks (killed 1092): an old man, full round white beard, a large
//             white turban, a rich blue robe with gold bands; `scroll` (the Siyasatnama).
//   Sanjar  — Sultan Ahmad Sanjar (Seljuk, r. 1118–1157), as in the Nizami miniatures: a round Turkic face, almond eyes,
//             a moustache and short black beard, long black braids, the golden crown over a red cap, a red kaftan with
//             gold tiraz bands on the arms, a sword. `bed` = in a nightshirt, no crown (the dagger-by-the-pillow scene).
//   Fidai   — a fida'i: a young man with a short dark beard in white, red sash (the white-and-red of the legends), a
//             dagger. `disguise` = as a Sufi dervish: patched brown khirqa, tall felt hat, begging bowl (Nizam's killer).
//   Hulagu  — Hulagu Khan (took Alamut, 1256), as in the Jami al-Tawarikh: a broad flat face, narrow eyes, a thin
//             drooping moustache and a small chin tuft, braided hair looped behind the ears, the Mongol hat with an
//             upturned split brim and a plume, a robe closing on the right, a belt.
//   Guard   — Seljuk guard: conical helmet with a nose bar, mail, a long coat, spear.
//   Mongol  — Mongol soldier: fur-trimmed hat with ear flaps, lamellar coat, bow.

export const INK = "#1d1512";
export const LINE = 6;
export type Base = { blink?: number; talk?: number; look?: number; wave?: number; height?: number };
export type Mood = "neutral" | "smile" | "stern" | "scared";
export const cl = (v: number) => Math.min(1, Math.max(0, v));
export const GOLD = "#d8b048";
export const Box: React.FC<{ height: number; children: React.ReactNode }> = ({ height, children }) => (
  <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>{children}</svg>
);
const Neck: React.FC<{ shade: string; w?: number }> = ({ shade, w = 26 }) => <path d={`M ${200 - w} 356 L ${200 - w} 404 L ${200 + w} 404 L ${200 + w} 356 Z`} fill={shade} stroke={INK} strokeWidth={4} />;
const Ears: React.FC<{ skin: string; y?: number; dx?: number }> = ({ skin, y = 272, dx = 92 }) => (
  <g>{[200 - dx, 200 + dx].map((x) => <g key={x}><ellipse cx={x} cy={y} rx={14} ry={25} fill={skin} stroke={INK} strokeWidth={LINE} /><path d={`M ${x + (x < 200 ? 4 : -4)} ${y - 12} q ${x < 200 ? -6 : 6} 12 0 24`} stroke={INK} strokeWidth={2.5} fill="none" opacity={0.5} /></g>)}</g>
);
const Nose: React.FC<{ skin: string; y?: number; long?: number; w?: number; hook?: number }> = ({ skin, y = 266, long = 0, w = 1, hook = 0 }) => (
  <path d={`M 196 ${y} C ${196 - hook * 4} ${y + 24 + long} ${190 - 4 * w - hook * 6} ${y + 40 + long} ${182 - 6 * w} ${y + 54 + long} C ${190 - 2 * w} ${y + 70 + long} ${210 + 2 * w} ${y + 70 + long} ${218 + 6 * w} ${y + 54 + long} C ${210 + 4 * w} ${y + 40 + long} 204 ${y + 24 + long} 204 ${y}`} fill={skin} stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
);

// faces --------------------------------------------------------------------------------------------------------------
const FACE = {
  lean: "M 200 128 C 260 128 290 174 288 240 C 287 280 280 306 268 330 C 256 356 240 384 222 400 C 214 408 207 412 200 412 C 193 412 186 408 178 400 C 160 384 144 356 132 330 C 120 306 113 280 112 240 C 110 174 140 128 200 128 Z",
  round: "M 200 130 C 262 130 294 178 294 246 C 294 312 280 354 256 382 C 238 402 220 410 200 410 C 180 410 162 402 144 382 C 120 354 106 312 106 246 C 106 178 138 130 200 130 Z",
  broad: "M 200 138 C 270 138 304 182 304 244 C 304 300 292 344 266 374 C 246 396 224 404 200 404 C 176 404 154 396 134 374 C 108 344 96 300 96 244 C 96 182 130 138 200 138 Z",
};
const BEARD = {
  long: "M 116 286 C 110 384 146 476 200 520 C 254 476 290 384 284 286 C 272 330 252 354 234 358 C 222 350 212 348 200 350 C 188 348 178 350 166 358 C 148 354 128 330 116 286 Z",
  full: "M 108 280 C 98 380 132 466 200 484 C 268 466 302 380 292 280 C 280 330 258 356 236 360 C 222 352 212 350 200 352 C 188 350 178 352 164 360 C 142 356 120 330 108 280 Z",
  short: "M 122 300 C 126 360 152 410 200 420 C 248 410 274 360 278 300 C 266 330 250 348 234 352 C 222 344 212 342 200 344 C 188 342 178 344 166 352 C 150 348 134 330 122 300 Z",
  young: "M 126 306 C 132 364 158 408 200 416 C 242 408 268 364 274 306 C 262 336 246 350 232 354 C 222 348 212 346 200 348 C 188 346 178 348 168 354 C 154 350 138 336 126 306 Z",
};
const TASH = {
  full: "M 156 346 C 172 330 192 332 200 338 C 208 332 228 330 244 346 C 228 352 214 348 200 346 C 186 348 172 352 156 346 Z",
  droop: "M 200 340 C 186 334 166 338 156 352 C 150 364 148 384 150 402 C 156 386 160 366 170 356 C 182 348 194 348 200 350 C 206 348 218 348 230 356 C 240 366 244 386 250 402 C 252 384 250 364 244 352 C 234 338 214 334 200 340 Z",
};
type HeadP = {
  skin: string; shade: string; face: keyof typeof FACE; beard?: keyof typeof BEARD; tash?: keyof typeof TASH; beardC: string; streak?: string;
  browC: string; browW?: number; browTilt?: number; iris?: string; open: number; look: number; talk: number; mood: Mood; eyeY?: number; eyeRx?: number;
  lid?: number; bags?: boolean; nose?: { long?: number; w?: number; hook?: number }; hollow?: boolean; wrinkles?: number; tuft?: boolean; earDx?: number; hair?: React.ReactNode;
};
export const Head: React.FC<HeadP> = (p) => {
  const ey = p.eyeY ?? 270;
  return (
    <g>
      <Neck shade={p.shade} w={24} />
      {p.hair}
      <Ears skin={p.skin} dx={p.earDx ?? 90} y={ey + 6} />
      <path d={FACE[p.face]} fill={p.skin} stroke={INK} strokeWidth={LINE} />
      {p.hollow && <path d="M 134 296 C 144 326 156 342 168 350 M 266 296 C 256 326 244 342 232 350" stroke={p.shade} strokeWidth={4} fill="none" strokeLinecap="round" />}
      {(p.wrinkles ?? 0) > 0 && <g stroke={p.shade} strokeWidth={3} fill="none" opacity={p.wrinkles} strokeLinecap="round">
        <path d="M 156 214 C 184 206 216 206 244 214 M 164 228 C 188 222 212 222 236 228" />
        <path d={`M 128 ${ey - 2} l -10 -6 M 128 ${ey + 6} l -10 4 M 272 ${ey - 2} l 10 -6 M 272 ${ey + 6} l 10 4`} />
      </g>}
      {p.beard && <path d={BEARD[p.beard]} fill={p.beardC} stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
      {p.beard && p.streak && <path d={p.beard === "long" ? "M 170 380 C 174 420 184 460 196 500 M 226 384 C 224 420 214 456 206 492 M 146 330 C 150 370 160 410 176 446" : "M 170 380 C 176 410 186 440 196 470 M 230 380 C 226 410 214 440 204 466"} stroke={p.streak} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.85} />}
      {p.tuft && <path d="M 188 394 C 188 420 194 444 200 456 C 206 444 212 420 212 394 C 206 398 194 398 188 394 Z" fill={p.beardC} stroke={INK} strokeWidth={3} strokeLinejoin="round" />}
      <Brow color={p.browC} y={ey - 26} dx={40} w={p.browW ?? 8} tilt={p.browTilt ?? (p.mood === "stern" ? 6 : p.mood === "scared" ? -5 : 2)} len={24} arch={p.mood === "stern" ? 2 : 6} />
      <Eyes open={p.open} px={p.look * 4} iris={p.iris ?? "#2a1a10"} y={ey} dx={40} rx={p.eyeRx ?? 13} mood={p.mood} lid={p.lid ?? 0.3} bags={p.bags} />
      <Nose skin={p.skin} y={ey - 4} long={p.nose?.long ?? 2} w={p.nose?.w ?? 1} hook={p.nose?.hook ?? 0} />
      {p.tash && <path d={TASH[p.tash]} fill={p.beardC} stroke={INK} strokeWidth={p.tash === "droop" ? 2.5 : 3} strokeLinejoin="round" />}
      <Mouth m={cl(p.talk)} y={364} w={15} mood={p.mood} />
    </g>
  );
};

// headgear -----------------------------------------------------------------------------------------------------------
export const Turban: React.FC<{ c?: string; fold?: string; s?: number; y?: number; tall?: number; cap?: string; tail?: string }> = ({ c = "#f2eee4", fold = "#cfc8b8", s = 1, y = 0, tall = 0, cap, tail }) => (
  <g transform={`translate(200 ${200 + y}) scale(${s}) translate(-200 -200)`}>
    {tail && <path d="M 280 196 C 300 240 304 300 296 360 L 276 356 C 282 300 278 246 262 204 Z" fill={tail} stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
    {cap && <path d={`M 160 ${110 - tall} C 166 ${70 - tall} 234 ${70 - tall} 240 ${110 - tall} L 240 140 L 160 140 Z`} fill={cap} stroke={INK} strokeWidth={4} />}
    <path d={`M 90 206 C 74 140 120 ${96 - tall} 200 ${92 - tall} C 280 ${96 - tall} 326 140 310 206 C 262 226 138 226 90 206 Z`} fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <g stroke={fold} strokeWidth={5} fill="none" strokeLinecap="round">
      <path d={`M 96 186 C 150 ${150 - tall / 2} 250 ${126 - tall} 300 ${146 - tall / 2}`} />
      <path d={`M 102 160 C 150 ${120 - tall} 236 ${108 - tall} 290 ${122 - tall / 2}`} />
      <path d="M 300 190 C 250 166 150 160 100 206" />
      <path d={`M 130 ${126 - tall / 2} C 170 ${104 - tall} 232 ${100 - tall} 270 ${112 - tall / 2}`} />
    </g>
    <path d={`M 90 206 C 74 140 120 ${96 - tall} 200 ${92 - tall} C 280 ${96 - tall} 326 140 310 206 C 262 226 138 226 90 206 Z`} fill="none" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  </g>
);
const SeljukCrown: React.FC = () => (
  <g>
    <path d="M 118 206 C 110 150 140 110 200 108 C 260 110 290 150 282 206 Z" fill="#a8222a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {/* the golden crown: a band with three tall points, jewels */}
    <path d="M 112 210 L 106 140 L 146 170 L 160 96 L 200 150 L 240 96 L 254 170 L 294 140 L 288 210 C 240 222 160 222 112 210 Z" fill={GOLD} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 112 190 C 160 202 240 202 288 190" stroke="#a88028" strokeWidth={4} fill="none" />
    {[[200, 196, "#2a6a3a"], [150, 194, "#b81c22"], [250, 194, "#b81c22"], [160, 104, "#2a4a8a"], [240, 104, "#2a4a8a"]].map(([x, y, c]) => <circle key={`${x}${y}`} cx={x as number} cy={y as number} r={8} fill={c as string} stroke={INK} strokeWidth={2} />)}
    <path d="M 200 150 C 196 110 206 70 228 44 C 226 84 214 120 204 152 Z" fill="#f2eee4" stroke={INK} strokeWidth={3} />
  </g>
);
const MongolHat: React.FC<{ soldier?: boolean }> = ({ soldier }) => soldier ? (
  <g>
    <path d="M 96 310 C 84 260 88 210 110 180 L 130 200 C 122 236 122 276 126 314 Z M 304 310 C 316 260 312 210 290 180 L 270 200 C 278 236 278 276 274 314 Z" fill="#8a6a44" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M 120 196 C 116 130 150 96 200 94 C 250 96 284 130 280 196 Z" fill="#5a3a2a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 106 212 C 108 186 140 180 200 180 C 260 180 292 186 294 212 C 250 220 150 220 106 212 Z" fill="#9a7a54" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${116 + i * 15} 186 l 4 22`} stroke="#6a4a2a" strokeWidth={3} />)}
    <circle cx={200} cy={92} r={10} fill="#b81c22" stroke={INK} strokeWidth={3} />
  </g>
) : (
  <g>
    {/* the round crown and the upturned brim split at the front, with a plume */}
    <path d="M 132 196 C 128 128 158 96 200 94 C 242 96 272 128 268 196 Z" fill="#efe8d4" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 150 120 C 180 108 220 108 250 120" stroke="#c8bc9c" strokeWidth={4} fill="none" />
    <path d="M 84 214 C 80 172 120 160 186 168 L 190 214 C 150 222 110 222 84 214 Z M 316 214 C 320 172 280 160 214 168 L 210 214 C 250 222 290 222 316 214 Z" fill="#3a2e28" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M 98 190 C 130 178 170 176 186 180 M 302 190 C 270 178 230 176 214 180" stroke={GOLD} strokeWidth={4} fill="none" />
    <circle cx={200} cy={96} r={9} fill={GOLD} stroke={INK} strokeWidth={3} />
    <path d="M 204 92 C 230 60 262 46 300 46 C 270 60 240 78 210 100 Z" fill="#2a2a2a" stroke={INK} strokeWidth={2.5} />
  </g>
);
export const Helmet: React.FC = () => (
  <g>
    {/* mail aventail around the face */}
    <path d="M 104 200 C 96 270 104 330 128 370 L 150 360 C 134 320 130 270 134 210 Z M 296 200 C 304 270 296 330 272 370 L 250 360 C 266 320 270 270 266 210 Z" fill="#8a8c90" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={i < 7 ? 116 + (i % 2) * 10 : 284 - (i % 2) * 10} cy={220 + (i % 7) * 20} r={4} fill="none" stroke="#5a5c60" strokeWidth={2} />)}
    <path d="M 108 214 C 110 150 150 90 200 54 C 250 90 290 150 292 214 C 240 226 160 226 108 214 Z" fill="#9ea2a8" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 200 54 L 200 214" stroke="#6e7278" strokeWidth={4} />
    <path d="M 150 110 C 140 140 132 180 130 210" stroke="#d8dce0" strokeWidth={6} opacity={0.6} fill="none" strokeLinecap="round" />
    <path d="M 108 204 C 160 216 240 216 292 204" stroke={GOLD} strokeWidth={8} fill="none" />
    <rect x={193} y={206} width={14} height={92} rx={5} fill="#9ea2a8" stroke={INK} strokeWidth={3.5} />
  </g>
);
const FeltHat: React.FC = () => (
  <g>
    <path d="M 132 206 L 160 64 C 182 52 218 52 240 64 L 268 206 C 230 216 170 216 132 206 Z" fill="#8a6e4c" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 150 140 C 180 132 220 132 250 140" stroke="#6a5038" strokeWidth={4} fill="none" />
    <path d="M 128 206 C 170 220 230 220 272 206 L 270 190 C 230 202 170 202 130 190 Z" fill="#6a5038" stroke={INK} strokeWidth={4} />
  </g>
);

// clothes --------------------------------------------------------------------------------------------------------------
export const ROBE = "M 200 398 C 292 398 312 482 308 566 L 320 734 C 250 748 150 748 80 734 L 92 566 C 88 482 108 398 200 398 Z";
export const Feet: React.FC<{ c?: string }> = ({ c = "#3a2a1c" }) => (
  <g fill={c} stroke={INK} strokeWidth={2.5}><path d="M 132 766 C 132 748 176 744 180 760 C 180 772 140 774 132 766 Z" /><path d="M 268 766 C 268 748 224 744 220 760 C 220 772 260 774 268 766 Z" /></g>
);
export const Robe: React.FC<{ c: string; d: string; trim?: string; sash?: string; open?: string; patch?: boolean; tiraz?: boolean }> = ({ c, d, trim, sash, open, patch, tiraz }) => (
  <g>
    <path d={ROBE} fill={c} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
    {/* front crossing from the left of the neck down to the right hem (closes on the right) */}
    <path d="M 166 402 C 200 470 236 540 250 600 L 254 740" fill="none" stroke={trim ?? d} strokeWidth={trim ? 12 : 4} strokeLinecap="round" />
    {trim && <path d="M 166 402 C 200 470 236 540 250 600 L 254 740" fill="none" stroke={INK} strokeWidth={2} opacity={0.5} />}
    <path d="M 130 620 C 140 680 140 710 136 736 M 280 620 C 270 680 272 710 276 736" stroke={d} strokeWidth={3} fill="none" opacity={0.6} />
    {patch && <g stroke={INK} strokeWidth={2.5}><rect x={120} y={600} width={46} height={40} fill="#6e5a3e" transform="rotate(-8 140 620)" /><rect x={236} y={480} width={40} height={36} fill="#a08460" transform="rotate(6 256 500)" /><rect x={150} y={680} width={50} height={34} fill="#7e6a4a" /><path d="M 124 604 l 40 34 M 240 484 l 30 26" strokeDasharray="5 5" opacity={0.6} /></g>}
    {sash && <g><path d="M 94 556 C 160 570 240 570 306 556 L 306 588 C 240 600 160 600 94 588 Z" fill={sash} stroke={INK} strokeWidth={3.5} /><path d="M 230 588 L 222 660 L 244 656 L 248 590" fill={sash} stroke={INK} strokeWidth={3} strokeLinejoin="round" /></g>}
    {open && <g fill={open} stroke={INK} strokeWidth={LINE} strokeLinejoin="round">
      <path d="M 200 398 C 120 398 90 470 88 560 L 76 740 C 110 748 140 748 156 744 L 168 470 C 172 440 180 410 200 398 Z" />
      <path d="M 200 398 C 280 398 310 470 312 560 L 324 740 C 290 748 260 748 244 744 L 232 470 C 228 440 220 410 200 398 Z" />
    </g>}
    {tiraz && <g fill={GOLD} stroke={INK} strokeWidth={2}><path d="M 300 500 L 326 498 L 328 520 L 302 522 Z" /><path d="M 100 500 L 74 498 L 72 520 L 98 522 Z" /></g>}
  </g>
);
export const Dagger: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M -5 -6 C -14 -40 -10 -74 6 -100 C 4 -70 10 -40 6 -6 Z" fill="#dfe3e8" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    <path d="M -2 -12 C -6 -40 -2 -66 4 -86" stroke="#fff" strokeWidth={2} fill="none" opacity={0.8} />
    <rect x={-16} y={-8} width={30} height={8} rx={3} fill={GOLD} stroke={INK} strokeWidth={2.5} />
    <rect x={-6} y={0} width={12} height={26} rx={4} fill="#5a3a22" stroke={INK} strokeWidth={2.5} />
  </g>
);

// Hassan-i Sabbah ------------------------------------------------------------------------------------------------------
export const Hassan: React.FC<Base & { mood?: Mood; book?: boolean }> = ({ mood = "stern", book, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#d2a47e", SHADE = "#a87e5e";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Feet c="#2a1e16" />
      <Robe c="#4a3a2e" d="#2e241c" sash="#2a2420" open="#141214" />
      <Arms color="#141214" skin={SKIN} wave={wave} slim />
      {book && <g transform="translate(300 592) rotate(-10)"><rect x={-30} y={-6} width={56} height={44} rx={3} fill="#6a2a1a" stroke={INK} strokeWidth={3.5} /><rect x={-24} y={-2} width={44} height={36} fill="none" stroke={GOLD} strokeWidth={2} /></g>}
      <Head skin={SKIN} shade={SHADE} face="lean" beard="long" beardC="#2a221e" streak="#8a8480" browC="#1e1814" browW={10} iris="#1a120c" open={open * 0.9} look={look} talk={talk} mood={mood} lid={0.8} bags hollow wrinkles={0.6} nose={{ long: 8, w: 1.1, hook: 1.5 }} tash="full" earDx={88} />
      <Turban c="#f2eee4" fold="#cfc8b8" s={0.98} y={4} />
    </Box>
  );
};

// Khwaja Nizam al-Mulk ---------------------------------------------------------------------------------------------------
export const Nizam: React.FC<Base & { mood?: Mood; scroll?: boolean; robe?: string }> = ({ mood = "neutral", scroll, robe = "#2c4a7a", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#e2bc98", SHADE = "#b89274";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Feet c="#5a2a1a" />
      <Robe c={robe} d="#1c1c28" trim={GOLD} sash="#e8dcc0" tiraz />
      <Arms color={robe} skin={SKIN} wave={wave} cuff={GOLD} />
      {scroll && <g transform="translate(306 600) rotate(-20)"><rect x={-8} y={-50} width={16} height={60} fill="#efe2c0" stroke={INK} strokeWidth={3} /><circle cx={0} cy={-50} r={9} fill="#d8c8a0" stroke={INK} strokeWidth={3} /></g>}
      <Head skin={SKIN} shade={SHADE} face="round" beard="full" beardC="#eeeae4" browC="#e0dcd4" browW={8} iris="#3a2a1e" open={open * 0.85} look={look} talk={talk} mood={mood} lid={0.7} bags wrinkles={0.9} nose={{ long: 6, w: 1.4 }} tash="full" earDx={96} />
      <Turban c="#f6f3ea" fold="#d4cebe" s={1.2} y={-6} tall={20} />
    </Box>
  );
};

// Sultan Sanjar --------------------------------------------------------------------------------------------------------
export const Sanjar: React.FC<Base & { mood?: Mood; bed?: boolean; sword?: boolean }> = ({ mood = "stern", bed, sword = true, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#e8c4a0", SHADE = "#c09c7c";
  const open = 10 * (1 - cl(blink));
  const braids = <g fill="#18120e" stroke={INK} strokeWidth={3}>
    <path d="M 112 240 C 98 320 104 400 118 470 L 138 466 C 128 400 126 320 134 250 Z" /><path d="M 288 240 C 302 320 296 400 282 470 L 262 466 C 272 400 274 320 266 250 Z" />
    {[300, 340, 380, 420].map((y) => <path key={y} d={`M 108 ${y} l 26 8 M 292 ${y} l -26 8`} stroke="#3a2e26" strokeWidth={2.5} />)}
  </g>;
  return (
    <Box height={height}>
      <Feet c={bed ? "#d8c8a8" : "#5a2a1a"} />
      {bed ? <Robe c="#ece4d2" d="#bcb29c" /> : <Robe c="#a8222a" d="#701418" trim={GOLD} sash="#2a1e16" tiraz />}
      {!bed && sword && <g><path d="M 108 590 C 96 640 92 680 96 724" stroke="#2a1e16" strokeWidth={12} strokeLinecap="round" fill="none" /><path d="M 96 580 h 30" stroke={GOLD} strokeWidth={8} strokeLinecap="round" /></g>}
      <Arms color={bed ? "#ece4d2" : "#a8222a"} skin={SKIN} wave={wave} cuff={bed ? undefined : GOLD} />
      <Head skin={SKIN} shade={SHADE} face="round" beard="short" beardC="#18120e" browC="#18120e" browW={9} iris="#24160e" open={open * 0.8} look={look} talk={talk} mood={mood} lid={0.9} eyeRx={14} nose={{ long: 0, w: 1.05 }} tash="full" earDx={94} hair={braids} />
      {bed ? <path d="M 116 220 C 104 150 146 112 200 110 C 254 112 296 150 284 220 C 270 186 250 176 200 176 C 150 176 130 186 116 220 Z" fill="#18120e" stroke={INK} strokeWidth={5} /> : <SeljukCrown />}
    </Box>
  );
};

// a fida'i -------------------------------------------------------------------------------------------------------------
export const Fidai: React.FC<Base & { mood?: Mood; disguise?: boolean; dagger?: boolean; seed?: number }> = ({ mood = "stern", disguise, dagger = true, seed = 0, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = ["#cf9e78", "#d8aa84", "#c49068"][seed % 3], SHADE = "#a07858";
  const open = 10 * (1 - cl(blink));
  const sleeve = disguise ? "#8a7454" : "#f0ece2";
  return (
    <Box height={height}>
      <Feet c="#4a3424" />
      {disguise ? <Robe c="#8a7454" d="#5e4c34" patch sash="#5a4a34" /> : <Robe c="#f0ece2" d="#c4bcaa" sash="#b81c22" />}
      <Arms color={sleeve} skin={SKIN} wave={wave} slim />
      {disguise && <g transform="translate(312 626)"><path d="M -34 0 C -30 30 30 30 34 0 Z" fill="#3a2a1c" stroke={INK} strokeWidth={3.5} /><path d="M -34 0 C -10 -40 10 -40 34 0" stroke="#3a2a1c" strokeWidth={4} fill="none" /></g>}
      {dagger && <g transform={`rotate(${wave * 150} 112 470)`}><Dagger x={96} y={616} r={disguise ? 180 : -12} s={1.1} /></g>}
      <Head skin={SKIN} shade={SHADE} face="lean" beard="young" beardC="#1c1612" browC="#1c1612" browW={9} iris="#1e140c" open={open} look={look} talk={talk} mood={mood} lid={0.4} nose={{ long: 2, w: 1 }} tash="full" />
      {disguise ? <FeltHat /> : <Turban c="#f0ece2" fold="#cbc3b0" s={0.9} y={8} tail="#b81c22" />}
    </Box>
  );
};

// Hulagu Khan ----------------------------------------------------------------------------------------------------------
export const Hulagu: React.FC<Base & { mood?: Mood }> = ({ mood = "stern", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#e6c08e", SHADE = "#be9868";
  const open = 10 * (1 - cl(blink));
  const loops = <g fill="none" stroke="#18120e" strokeWidth={14} strokeLinecap="round"><path d="M 112 220 C 80 260 84 320 116 330" /><path d="M 288 220 C 320 260 316 320 284 330" /></g>;
  return (
    <Box height={height}>
      <Feet c="#2a1e16" />
      <Robe c="#2e5a52" d="#1c3c36" trim={GOLD} sash="#6a4a22" />
      <path d="M 94 572 h 212" stroke={GOLD} strokeWidth={4} strokeDasharray="10 14" />
      <Arms color="#2e5a52" skin={SKIN} wave={wave} cuff={GOLD} />
      <Head skin={SKIN} shade={SHADE} face="broad" tash="droop" tuft beardC="#18120e" browC="#18120e" browW={7} browTilt={4} iris="#1a100a" open={open * 0.5} look={look} talk={talk} mood={mood} lid={1} eyeRx={16} eyeY={272} nose={{ long: -6, w: 1.2 }} earDx={100} hair={loops} />
      <MongolHat />
    </Box>
  );
};

// Seljuk guard ---------------------------------------------------------------------------------------------------------
export const Guard: React.FC<Base & { mood?: Mood; seed?: number; spear?: boolean }> = ({ mood = "stern", seed = 0, spear = true, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = ["#dcb08a", "#c89a70", "#e4bc96"][seed % 3];
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Feet c="#2a1e16" />
      <Robe c="#6a2a24" d="#4a1a16" sash="#2a1e16" />
      <path d="M 120 420 C 160 404 240 404 280 420 L 290 540 C 230 552 170 552 110 540 Z" fill="#8a8c90" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 24 }, (_, i) => <circle key={i} cx={128 + (i % 8) * 20} cy={436 + Math.floor(i / 8) * 34} r={6} fill="none" stroke="#5a5c60" strokeWidth={2.5} />)}
      {spear && <g><path d="M 312 760 L 312 250" stroke="#6a4a2a" strokeWidth={9} strokeLinecap="round" /><path d="M 312 196 L 324 250 L 300 250 Z" fill="#c8ccd2" stroke={INK} strokeWidth={3} strokeLinejoin="round" /></g>}
      <Arms color="#6a2a24" skin={SKIN} wave={wave} />
      <Head skin={SKIN} shade="#a88060" face="round" beard="short" tash="full" beardC="#1c1612" browC="#1c1612" iris="#1e140c" open={open * 0.85} look={look} talk={talk} mood={mood} lid={0.6} />
      <Helmet />
    </Box>
  );
};

// Mongol soldier -------------------------------------------------------------------------------------------------------
export const Mongol: React.FC<Base & { mood?: Mood; seed?: number; bow?: boolean }> = ({ mood = "stern", seed = 0, bow = true, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = ["#e0b884", "#d4a876", "#e8c494"][seed % 3];
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Feet c="#2a1e16" />
      <Robe c="#5a3e2a" d="#3a2818" sash="#2a1e16" />
      {/* lamellar plates */}
      <path d="M 116 420 C 160 404 240 404 284 420 L 292 556 C 230 568 170 568 108 556 Z" fill="#7a6248" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 5 }, (_, r) => Array.from({ length: 9 }, (_, c) => <rect key={`${r}${c}`} x={118 + c * 19} y={424 + r * 26} width={16} height={22} rx={3} fill="none" stroke="#4a3a28" strokeWidth={2} />))}
      {bow && <path d="M 334 420 C 380 500 380 600 334 680 M 334 420 L 334 680" stroke="#4a2e18" strokeWidth={7} fill="none" strokeLinecap="round" />}
      <Arms color="#5a3e2a" skin={SKIN} wave={wave} />
      <Head skin={SKIN} shade="#b08860" face="broad" tash="droop" beardC="#18120e" browC="#18120e" browW={7} iris="#1a100a" open={open * 0.5} look={look} talk={talk} mood={mood} lid={1} eyeRx={15} nose={{ long: -6, w: 1.2 }} earDx={100} />
      <MongolHat soldier />
    </Box>
  );
};

// a Seljuk-era qadi (judge): an old, thin, sharp face, a hooked nose, a pointed grey goatee and grey moustache, round
// spectacles-free deep eyes under bushy grey brows; a white turban with the dark green taylasan (the scholar's shawl)
// laid over it and down to the shoulders, a black robe, a book of law in his hand.
export const Qadi: React.FC<Base & { mood?: Mood; book?: boolean }> = ({ mood = "stern", book = true, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#c89a74", SHADE = "#9a7452", SHAWL = "#2a4a3a";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Feet c="#1a1410" />
      <Robe c="#1c1a1e" d="#0e0c10" sash="#3a3430" />
      <path d="M 140 404 C 110 440 100 520 104 600 L 140 600 C 140 520 150 450 176 410 Z M 260 404 C 290 440 300 520 296 600 L 260 600 C 260 520 250 450 224 410 Z" fill={SHAWL} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <Arms color="#1c1a1e" skin={SKIN} wave={wave} slim />
      {book && <g transform="translate(304 600) rotate(-8)"><rect x={-30} y={-10} width={58} height={48} rx={3} fill="#2a4a3a" stroke={INK} strokeWidth={3.5} /><path d="M -24 -4 H 22 M -24 32 H 22" stroke={GOLD} strokeWidth={3} /></g>}
      <Head skin={SKIN} shade={SHADE} face="lean" beardC="#b8b4ac" browC="#c8c4bc" browW={11} browTilt={7} iris="#2a1a10" open={open * 0.75} look={look} talk={talk} mood={mood} lid={0.9} bags hollow wrinkles={1} nose={{ long: 14, w: 1.2, hook: 3 }} tash="full" earDx={86} />
      {/* the pointed goatee */}
      <path d="M 170 372 C 176 420 190 470 200 500 C 210 470 224 420 230 372 C 216 384 184 384 170 372 Z" fill="#b8b4ac" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 190 400 C 194 430 198 456 200 470" stroke="#8a8680" strokeWidth={3} fill="none" />
      <Mouth m={cl(talk)} y={364} w={13} mood={mood} />
      <Turban c="#f2eee4" fold="#cfc8b8" s={1.05} y={0} tall={10} />
      {/* the taylasan over the turban */}
      <path d="M 120 150 C 150 100 250 100 280 150 C 300 190 304 260 300 330 L 280 330 C 282 260 274 200 250 176 C 220 162 180 162 150 176 C 126 200 118 260 120 330 L 100 330 C 96 260 100 190 120 150 Z" fill={SHAWL} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    </Box>
  );
};
