import React from "react";
import { Arms, Brow, Eyes, Legs, Mouth, Suit, torsoPath } from "./SyriaCast";

// Cast for the Atatürk video (V13). Same 400x800 box as the other rigs (feet at y≈766); all take
// blink/talk/look/wave/height.
//   Kemal — Mustafa Kemal (Atatürk). Likeness cues from his photographs: a lean face with high, sharp cheekbones and a
//           narrow chin; pale blue, deep-set staring eyes; the famous brows — thin, light-brown, rising steeply towards
//           the outer ends like a wing; a straight, slightly long nose; sandy light-brown hair combed straight back
//           from a high forehead; fair skin. variant:
//             "boy"      — Salonika, 1880s: a small boy in a dark jacket and a little red fez;
//             "cadet"    — military school, 1890s: navy cadet tunic with brass buttons, red fez;
//             "officer"  — Gallipoli, 1915: khaki Ottoman tunic, the wrapped cloth «kabalak» helmet, a short moustache;
//             "kalpak"   — War of Independence, 1919–22: the tall grey astrakhan kalpak, field-grey greatcoat, moustache;
//             "suit"     — the President, 1923–38: clean-shaven, dark three-piece suit and tie; hat "none" | "panama"
//                          (the white straw hat of the 1925 Hat Law tour) | "fedora";
//   Sultan   — Mehmed VI Vahideddin, the last Ottoman sultan: old, gaunt, a big hooked nose, short white beard, the fez,
//              a black stambouline frock coat with an order star.
//   Hoca     — the school's maths teacher, an Ottoman officer-teacher: fez, big black moustache, pointer.
//   Askar    — Ottoman soldier (Mehmetçik), 1915–22: kabalak helmet, khaki uniform, puttees, rifle.
//   Tommy    — British / ANZAC soldier at Gallipoli: khaki, slouch hat (anzac) or peaked cap.
//   Greek    — Greek army soldier, 1922: khaki-olive uniform, peaked cap, puttees.
//   Turk     — civilians: kind "man" (fez or `hat` fedora, waistcoat, moustache) / "woman" (headscarf, or `modern`: 1930s
//              cloche hat and coat) / "mother" (Zübeyde Hanım: white headscarf, dark dress).
//   TRFlag   — the red flag with the white crescent and star.

const INK = "#1d1512";
const LINE = 6;
type Base = { blink?: number; talk?: number; look?: number; wave?: number; height?: number };
type Mood = "neutral" | "smile" | "stern" | "scared";
const cl = (v: number) => Math.min(1, Math.max(0, v));
const Box: React.FC<{ height: number; children: React.ReactNode }> = ({ height, children }) => (
  <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>{children}</svg>
);
const Neck: React.FC<{ shade: string; w?: number }> = ({ shade, w = 26 }) => <path d={`M ${200 - w} 356 L ${200 - w} 404 L ${200 + w} 404 L ${200 + w} 356 Z`} fill={shade} stroke={INK} strokeWidth={4} />;
const Ears: React.FC<{ skin: string; y?: number; dx?: number }> = ({ skin, y = 272, dx = 92 }) => (
  <g>{[200 - dx, 200 + dx].map((x) => <g key={x}><ellipse cx={x} cy={y} rx={14} ry={25} fill={skin} stroke={INK} strokeWidth={LINE} /><path d={`M ${x + (x < 200 ? 4 : -4)} ${y - 12} q ${x < 200 ? -6 : 6} 12 0 24`} stroke={INK} strokeWidth={2.5} fill="none" opacity={0.5} /></g>)}</g>
);
const Nose: React.FC<{ skin: string; y?: number; long?: number; w?: number; hook?: number }> = ({ skin, y = 266, long = 0, w = 1, hook = 0 }) => (
  <path d={`M 196 ${y} C ${196 - hook * 4} ${y + 24 + long} ${190 - 4 * w - hook * 6} ${y + 40 + long} ${182 - 6 * w} ${y + 54 + long} C ${190 - 2 * w} ${y + 70 + long} ${210 + 2 * w} ${y + 70 + long} ${218 + 6 * w} ${y + 54 + long} C ${210 + 4 * w} ${y + 40 + long} 204 ${y + 24 + long} 204 ${y}`} fill={skin} stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
);
const BRASS = "#d8b048";
const KHAKI = "#8c7d54", KHAKI_D = "#6e6040";

// the Turkish / Ottoman flag: red, white crescent and star ------------------------------------------------------------
export const TRFlag: React.FC<{ w: number; t?: number; pole?: boolean }> = ({ w, t = 0, pole = true }) => {
  const h = w * (2 / 3), k = (x: number) => Math.sin(t * 3 + x / 50) * (x / w) * 8;
  const xs = Array.from({ length: 13 }, (_, i) => (i * w) / 12);
  const body = `M ${xs.map((x) => `${x} ${k(x)}`).join(" L ")} L ${xs.slice().reverse().map((x) => `${x} ${h + k(x)}`).join(" L ")} Z`;
  const cx = w * 0.38, cy = h / 2 + k(w * 0.38);
  const star = Array.from({ length: 10 }, (_, i) => {
    const a = (i * Math.PI) / 5, r = i % 2 ? h * 0.062 : h * 0.145;
    return `${(w * 0.6 + Math.cos(a) * r).toFixed(1)},${(h / 2 + k(w * 0.6) + Math.sin(a) * r).toFixed(1)}`;
  }).join(" ");
  return (
    <g>
      {pole && <path d={`M 0 -10 V ${h * 3}`} stroke="#6a5a44" strokeWidth={Math.max(4, w / 30)} strokeLinecap="round" />}
      <path d={body} fill="#e30a17" />
      <circle cx={cx} cy={cy} r={h * 0.25} fill="#fff" />
      <circle cx={cx + h * 0.0625} cy={cy} r={h * 0.2} fill="#e30a17" />
      <polygon points={star} fill="#fff" transform={`rotate(-90 ${w * 0.6} ${h / 2 + k(w * 0.6)})`} />
      <path d={body} fill="none" stroke={INK} strokeWidth={Math.max(2, w / 70)} strokeLinejoin="round" />
    </g>
  );
};

// headgear ------------------------------------------------------------------------------------------------------------
export const Fez: React.FC<{ y?: number; s?: number; c?: string }> = ({ y = 168, s = 1, c = "#b81c22" }) => (
  <g transform={`translate(200 ${y}) scale(${s}) translate(-200 -168)`}>
    <path d="M 126 176 L 140 86 C 170 78 230 78 260 86 L 274 176 C 230 186 170 186 126 176 Z" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 140 86 C 170 94 230 94 260 86" fill="none" stroke={INK} strokeWidth={3} opacity={0.5} />
    <path d="M 138 120 C 150 160 154 168 156 178" stroke="#fff" strokeWidth={6} opacity={0.15} fill="none" />
    {/* the black silk tassel */}
    <path d="M 200 82 C 240 84 262 100 270 130 C 274 140 268 150 262 146 C 258 120 236 96 200 92 Z" fill="#1a1a1a" stroke={INK} strokeWidth={2} />
  </g>
);
const Kabalak: React.FC = () => (
  <g>
    <path d="M 96 214 C 86 120 140 84 200 84 C 260 84 314 120 304 214 Z" fill="#a8996a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${102 + i * 4} ${196 - i * 30} C 150 ${180 - i * 34} 250 ${170 - i * 30} ${300 - i * 6} ${200 - i * 30}`} stroke={INK} strokeWidth={3} fill="none" opacity={0.35} />)}
    <path d="M 90 214 H 310 C 306 230 270 232 200 230 C 130 232 94 230 90 214 Z" fill="#8c7d54" stroke={INK} strokeWidth={4} />
  </g>
);
const Kalpak: React.FC = () => (
  <g>
    <path d="M 110 206 L 104 70 C 150 56 250 56 296 70 L 290 206 Z" fill="#5a5a5e" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {Array.from({ length: 34 }, (_, i) => <circle key={i} cx={118 + ((i * 47) % 168)} cy={84 + ((i * 29) % 110)} r={7} fill="none" stroke="#3a3a3e" strokeWidth={3} />)}
    <path d="M 104 70 C 150 84 250 84 296 70" fill="none" stroke={INK} strokeWidth={4} />
    <path d="M 106 206 C 150 214 250 214 294 206" fill="none" stroke={INK} strokeWidth={4} />
  </g>
);
const Panama: React.FC<{ dark?: boolean }> = ({ dark }) => (
  <g>
    <path d="M 64 196 C 90 176 310 176 336 196 C 320 212 80 212 64 196 Z" fill={dark ? "#3a3632" : "#efe6cc"} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 120 190 C 116 130 136 100 200 98 C 264 100 284 130 280 190 Z" fill={dark ? "#3a3632" : "#efe6cc"} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 174 104 C 190 120 210 120 226 104" fill="none" stroke={INK} strokeWidth={3} opacity={0.5} />
    <path d="M 120 168 C 170 176 230 176 280 168 L 281 188 C 230 194 170 194 119 188 Z" fill="#1a1a1a" />
    {!dark && Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${130 + i * 18} 130 l 4 30`} stroke="#c8b888" strokeWidth={2} />)}
  </g>
);

// Mustafa Kemal's head ----------------------------------------------------------------------------------------------
const KemalHead: React.FC<{ young?: number; tash?: boolean; mood: Mood; open: number; look: number; talk: number; hair?: boolean; older?: number }> = ({ young = 0, tash, mood, open, look, talk, hair = true, older = 0 }) => {
  const SKIN = "#ecc9a6", SHADE = "#c89e7c", HAIR = "#9a7448", BROW = "#7a5a36";
  const nw = 1 - young * 0.08;
  return (
    <g>
      <Neck shade={SHADE} w={24} />
      <Ears skin={SKIN} dx={90 * nw} y={278} />
      {/* lean face: wide cheekbones, hollow cheeks, narrow pointed chin */}
      <path d={young > 0.5
        ? "M 200 134 C 258 134 288 180 286 244 C 284 304 272 344 250 372 C 234 392 218 400 200 400 C 182 400 166 392 150 372 C 128 344 116 304 114 244 C 112 180 142 134 200 134 Z"
        : "M 200 124 C 262 124 294 172 292 240 C 291 276 284 300 272 326 C 262 350 246 378 228 396 C 218 406 210 410 200 410 C 190 410 182 406 172 396 C 154 378 138 350 128 326 C 116 300 109 276 108 240 C 106 172 138 124 200 124 Z"}
        fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {young < 0.5 && <path d="M 132 300 C 142 330 154 346 166 354 M 268 300 C 258 330 246 346 234 354" stroke={SHADE} strokeWidth={3.5} fill="none" strokeLinecap="round" />}
      {older > 0 && <path d="M 150 222 C 180 214 220 214 250 222 M 160 206 C 186 200 214 200 240 206" stroke={SHADE} strokeWidth={2.5} fill="none" opacity={older} />}
      {/* sandy hair combed straight back from a high forehead, a little receding at the temples */}
      {hair && <path d="M 110 236 C 98 150 140 104 202 102 C 266 102 304 150 290 236 C 286 206 280 186 270 172 C 256 160 244 158 236 166 C 214 150 186 150 164 166 C 156 158 144 160 130 172 C 120 186 114 206 110 236 Z" fill={HAIR} stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
      {hair && <path d="M 150 132 C 176 116 226 114 254 132 M 140 150 C 172 132 232 130 266 150" stroke="#c49c68" strokeWidth={3.5} fill="none" opacity={0.7} strokeLinecap="round" />}
      {/* the wing-shaped brows: low at the nose, rising steeply to the outer ends */}
      <g stroke={BROW} strokeWidth={young > 0.5 ? 6 : 7} strokeLinecap="round" fill="none">
        <path d={`M 182 ${248 + (mood === "stern" ? 2 : 0)} C 166 244 146 232 124 222`} />
        <path d={`M 218 ${248 + (mood === "stern" ? 2 : 0)} C 234 244 254 232 276 222`} />
      </g>
      <Eyes open={open} px={look * 4} iris="#6fa6cf" y={270} dx={40} rx={13} mood={mood} lid={young > 0.5 ? 0 : 0.6} />
      <Nose skin={SKIN} y={268} long={young > 0.5 ? -4 : 4} w={0.9} />
      {tash && <path d="M 166 346 C 176 336 192 336 200 340 C 208 336 224 336 234 346 C 222 350 212 348 200 346 C 188 348 178 350 166 346 Z" fill={HAIR} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />}
      <Mouth m={cl(talk)} y={tash ? 360 : 356} w={17} mood={mood} />
    </g>
  );
};

// a field tunic with buttons and a belt
const Tunic: React.FC<{ color: string; dark: string; tabs?: string; belt?: boolean; slim?: boolean; buttons?: string }> = ({ color, dark, tabs, belt = true, slim, buttons = BRASS }) => (
  <g>
    <path d={torsoPath(slim)} fill={color} stroke={INK} strokeWidth={LINE} />
    <path d="M 166 400 L 166 432 L 234 432 L 234 400" fill={color} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    {tabs && <g fill={tabs} stroke={INK} strokeWidth={2.5}><rect x={170} y={408} width={18} height={18} /><rect x={212} y={408} width={18} height={18} /></g>}
    <path d="M 200 432 V 670" stroke={dark} strokeWidth={4} />
    {[460, 500, 540, 600, 640].map((y) => <circle key={y} cx={200} cy={y} r={5} fill={buttons} stroke={INK} strokeWidth={1.5} />)}
    {[[130, 470], [226, 470]].map(([x, y]) => <path key={x} d={`M ${x} ${y} h 44 v 30 h -44 Z M ${x} ${y} l 22 10 l 22 -10`} fill={color} stroke={dark} strokeWidth={3} />)}
    {belt && <g><rect x={96} y={568} width={208} height={22} fill="#5a3e24" stroke={INK} strokeWidth={3} /><rect x={188} y={566} width={24} height={26} rx={3} fill="none" stroke={BRASS} strokeWidth={4} /></g>}
  </g>
);

export const Kemal: React.FC<Base & { variant?: "boy" | "cadet" | "officer" | "kalpak" | "suit"; hat?: "none" | "panama" | "fedora"; mood?: Mood; binoculars?: boolean; chalk?: boolean }> = ({ variant = "suit", hat = "none", mood = "stern", binoculars, chalk, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#ecc9a6";
  const open = 10 * (1 - cl(blink));
  const v = variant;
  return (
    <Box height={height}>
      {v === "boy" && <g>
        <Legs color="#2a2a34" shoe="#2a1a10" slim />
        <path d={torsoPath(true)} fill="#2e3450" stroke={INK} strokeWidth={LINE} />
        <path d="M 172 402 L 200 440 L 228 402" fill="#f2eee4" stroke={INK} strokeWidth={4} />
        {[470, 520, 570].map((y) => <circle key={y} cx={200} cy={y} r={4} fill="#c8a868" stroke={INK} strokeWidth={1.5} />)}
        <Arms color="#2e3450" skin={SKIN} wave={wave} slim />
      </g>}
      {v === "cadet" && <g>
        <Legs color="#1e2440" shoe="#141414" slim />
        <Tunic color="#243058" dark="#141c38" tabs="#b81c22" belt={false} slim />
        <Arms color="#243058" skin={SKIN} wave={wave} slim cuff="#b81c22" />
      </g>}
      {v === "officer" && <g>
        <path d="M 172 650 L 166 760 M 228 650 L 234 760" stroke={KHAKI} strokeWidth={24} strokeLinecap="round" />
        {[0, 1].map((i) => <path key={i} d={`M ${(i ? 230 : 166) - 12} ${700} h 26 M ${(i ? 232 : 165) - 12} 724 h 26 M ${(i ? 233 : 164) - 12} 746 h 26`} stroke={KHAKI_D} strokeWidth={4} />)}
        <g fill="#2a1a10" stroke={INK} strokeWidth={2}><ellipse cx={156} cy={766} rx={24} ry={10} /><ellipse cx={246} cy={766} rx={24} ry={10} /></g>
        <Tunic color={KHAKI} dark={KHAKI_D} tabs="#b81c22" />
        <Arms color={KHAKI} skin={SKIN} wave={wave} />
        {binoculars && <g transform="translate(250 520)"><rect x={-26} y={-18} width={22} height={40} rx={6} fill="#1a1a1a" /><rect x={4} y={-18} width={22} height={40} rx={6} fill="#1a1a1a" /><path d="M -60 -100 L -14 -18 M 60 -100 L 14 -18" stroke="#3a2a1a" strokeWidth={3} /></g>}
      </g>}
      {v === "kalpak" && <g>
        <Legs color="#5e6058" shoe="#1a1410" />
        {/* the long field-grey greatcoat, double-breasted */}
        <path d="M 200 396 C 300 396 318 482 314 566 L 322 720 C 260 736 140 736 78 720 L 86 566 C 82 482 100 396 200 396 Z" fill="#6e7064" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
        <path d="M 160 400 L 200 470 L 240 400 L 246 420 L 200 500 L 154 420 Z" fill="#5a5c52" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        {[520, 580, 640].map((y) => [176, 224].map((x) => <circle key={`${x}${y}`} cx={x} cy={y} r={5.5} fill={BRASS} stroke={INK} strokeWidth={1.5} />))}
        <path d="M 200 500 V 728" stroke="#4a4c44" strokeWidth={4} />
        <rect x={92} y={578} width={216} height={20} fill="#4a3624" stroke={INK} strokeWidth={3} />
        <Arms color="#6e7064" skin="#5a4a3a" wave={wave} />
      </g>}
      {v === "suit" && <g>
        <Legs color="#22242c" />
        <Suit jacket="#262830" lapel="#30323a" tie="#5a1a20" />
        <path d="M 158 470 L 200 520 L 242 470 L 246 520 L 200 560 L 154 520 Z" fill="#30323a" opacity={0.85} />
        <path d="M 236 448 l 22 -4" stroke="#f4f4f0" strokeWidth={6} strokeLinecap="round" />
        <Arms color="#262830" skin={SKIN} wave={wave} cuff="#f4f4f0" />
        {chalk && <g transform={`rotate(${wave * 150} 104 470)`}><rect x={78} y={626} width={8} height={22} fill="#fff" stroke={INK} strokeWidth={1.5} transform="rotate(-30 82 636)" /></g>}
      </g>}
      <KemalHead young={v === "boy" ? 1 : v === "cadet" ? 0.7 : 0} tash={v === "officer" || v === "kalpak"} mood={mood} open={open} look={look} talk={talk} hair={!(v === "kalpak" || v === "officer" || hat !== "none" || v === "boy" || v === "cadet")} older={v === "suit" ? 0.6 : 0} />
      {(v === "boy" || v === "cadet") && <Fez y={v === "boy" ? 186 : 176} s={v === "boy" ? 0.82 : 0.92} />}
      {v === "officer" && <Kabalak />}
      {v === "kalpak" && <Kalpak />}
      {v === "suit" && hat === "panama" && <Panama />}
      {v === "suit" && hat === "fedora" && <Panama dark />}
    </Box>
  );
};

// Sultan Mehmed VI Vahideddin --------------------------------------------------------------------------------------
export const Sultan: React.FC<Base & { mood?: Mood; bow?: number }> = ({ mood = "neutral", bow = 0, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#e2bc9a", SHADE = "#b8907a";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#141418" shoe="#0e0e10" />
      {/* the black stambouline frock coat, long */}
      <path d="M 200 398 C 290 398 310 482 306 566 L 314 720 C 250 734 150 734 86 720 L 94 566 C 90 482 110 398 200 398 Z" fill="#17171c" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 200 404 V 726" stroke="#2a2a32" strokeWidth={5} />
      {[440, 470, 500, 530, 560].map((y) => <circle key={y} cx={200} cy={y} r={4} fill="#3a3a44" />)}
      {/* the order star on the chest */}
      <g transform="translate(250 480)">{Array.from({ length: 8 }, (_, i) => <path key={i} d="M 0 0 L 6 -24 L -6 -24 Z" fill="#e8d07a" stroke={INK} strokeWidth={1.5} transform={`rotate(${i * 45})`} />)}<circle r={9} fill="#b81c22" stroke={INK} strokeWidth={2} /></g>
      <Arms color="#17171c" skin={SKIN} wave={wave} />
      <g transform={`rotate(${bow * 14} 200 404)`}>
        <Neck shade={SHADE} w={22} />
        <Ears skin={SKIN} dx={86} y={276} />
        <path d="M 200 132 C 254 132 282 178 282 242 C 282 300 272 340 254 368 C 238 392 220 404 200 404 C 180 404 162 392 146 368 C 128 340 118 300 118 242 C 118 178 146 132 200 132 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
        {/* short white beard and moustache */}
        <path d="M 128 316 C 132 362 156 404 200 414 C 244 404 268 362 272 316 C 262 336 248 350 234 352 C 222 344 212 342 200 344 C 188 342 178 344 166 352 C 152 350 138 336 128 316 Z" fill="#e8e4dc" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d="M 160 340 C 176 328 192 330 200 336 C 208 330 224 328 240 340 C 226 346 214 344 200 342 C 186 344 174 346 160 340 Z" fill="#d8d4cc" stroke={INK} strokeWidth={2.5} />
        <Brow color="#d8d4cc" y={244} dx={40} w={6} tilt={mood === "scared" ? -4 : 3} len={22} arch={4} />
        <Eyes open={open} px={look * 4} iris="#3a2a1e" y={268} dx={38} rx={11} bags mood={mood} lid={0.7} />
        <Nose skin={SKIN} y={262} long={10} w={1.4} hook={2} />
        <Mouth m={cl(talk)} y={362} w={14} mood={mood} />
        <Fez y={170} s={1.02} c="#9a1a20" />
      </g>
    </Box>
  );
};

// the maths teacher (Ottoman officer-teacher) ----------------------------------------------------------------------
export const Hoca: React.FC<Base & { mood?: Mood; pointer?: boolean }> = ({ mood = "smile", pointer = true, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#d8a882";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Legs color="#20243a" />
      <Tunic color="#2a3050" dark="#1a1e38" tabs="#b81c22" belt={false} />
      <Arms color="#2a3050" skin={SKIN} wave={wave} />
      {pointer && <g transform={`rotate(${wave * 150} 104 470)`}><path d="M 88 618 L 20 420" stroke="#7a5230" strokeWidth={7} strokeLinecap="round" /></g>}
      <Neck shade="#b8886a" w={28} />
      <Ears skin={SKIN} dx={96} y={278} />
      <path d="M 200 128 C 266 128 296 176 296 244 C 296 310 284 352 260 380 C 242 400 222 410 200 410 C 178 410 158 400 140 380 C 116 352 104 310 104 244 C 104 176 134 128 200 128 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <Brow color="#1a1512" y={246} dx={42} w={9} tilt={1} len={26} arch={4} />
      <Eyes open={open} px={look * 4} iris="#2a1a10" y={272} dx={42} rx={12} mood={mood} />
      <Nose skin={SKIN} y={270} w={1.6} />
      {/* big black handlebar moustache */}
      <path d="M 200 336 C 180 326 150 330 128 352 C 120 360 110 356 112 348 C 130 360 150 350 168 344 C 184 340 194 342 200 346 C 206 342 216 340 232 344 C 250 350 270 360 288 348 C 290 356 280 360 272 352 C 250 330 220 326 200 336 Z" fill="#1a1512" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <Mouth m={cl(talk)} y={366} w={16} mood={mood} />
      <Fez y={172} s={1.02} />
    </Box>
  );
};

// Ottoman soldier (Mehmetçik) ------------------------------------------------------------------------------------------
export const Askar: React.FC<Base & { seed?: number; rifle?: boolean; mood?: Mood }> = ({ seed = 0, rifle = true, mood = "stern", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = ["#d8a882", "#c48e66", "#e2b896"][seed % 3];
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <path d="M 172 650 L 166 760 M 228 650 L 234 760" stroke={KHAKI} strokeWidth={24} strokeLinecap="round" />
      {[0, 1].map((i) => <path key={i} d={`M ${(i ? 230 : 166) - 12} 700 h 26 M ${(i ? 232 : 165) - 12} 724 h 26 M ${(i ? 233 : 164) - 12} 746 h 26`} stroke={KHAKI_D} strokeWidth={4} />)}
      <g fill="#3a2a1a" stroke={INK} strokeWidth={2}><ellipse cx={156} cy={766} rx={24} ry={10} /><ellipse cx={246} cy={766} rx={24} ry={10} /></g>
      <Tunic color={KHAKI} dark={KHAKI_D} buttons="#5a4a2a" />
      <path d="M 120 420 L 280 600" stroke="#5a3e24" strokeWidth={10} />
      {rifle && <g transform="translate(300 430) rotate(10)"><rect x={-6} y={-150} width={12} height={330} rx={3} fill="#6a4628" stroke={INK} strokeWidth={3} /><rect x={-3} y={-200} width={6} height={60} fill="#b8bcc4" stroke={INK} strokeWidth={2} /></g>}
      <Arms color={KHAKI} skin={SKIN} wave={wave} />
      <Neck shade="#b8886a" w={26} />
      <Ears skin={SKIN} dx={94} y={278} />
      <path d="M 200 130 C 262 130 290 176 290 244 C 290 312 278 354 254 382 C 238 400 220 408 200 408 C 180 408 162 400 146 382 C 122 354 110 312 110 244 C 110 176 138 130 200 130 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <Brow color="#1a1512" y={250} dx={40} w={8} tilt={mood === "stern" ? 5 : 0} len={24} arch={4} />
      <Eyes open={open} px={look * 4} iris="#2a1a10" y={272} dx={40} rx={12} mood={mood} />
      <Nose skin={SKIN} y={272} w={1.4} />
      <path d="M 160 344 C 176 332 194 334 200 340 C 206 334 224 332 240 344 C 226 350 212 348 200 346 C 188 348 174 350 160 344 Z" fill="#2a1e14" stroke={INK} strokeWidth={2.5} />
      <Mouth m={cl(talk)} y={362} w={16} mood={mood} />
      <Kabalak />
    </Box>
  );
};

// British / ANZAC soldier at Gallipoli ---------------------------------------------------------------------------------
export const Tommy: React.FC<Base & { anzac?: boolean; seed?: number }> = ({ anzac, seed = 0, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = ["#efc8a8", "#e2b896"][seed % 2];
  const open = 10 * (1 - cl(blink));
  const C = "#9a8a5e";
  return (
    <Box height={height}>
      <Legs color={C} shoe="#3a2a1a" />
      <Tunic color={C} dark="#7a6c48" buttons="#a8905a" />
      <g transform="translate(300 430) rotate(10)"><rect x={-6} y={-150} width={12} height={330} rx={3} fill="#7a5230" stroke={INK} strokeWidth={3} /><rect x={-3} y={-196} width={6} height={56} fill="#b8bcc4" stroke={INK} strokeWidth={2} /></g>
      <Arms color={C} skin={SKIN} wave={wave} />
      <Neck shade="#c8a080" w={26} />
      <Ears skin={SKIN} dx={94} y={278} />
      <path d="M 200 130 C 262 130 290 176 290 244 C 290 312 278 354 254 382 C 238 400 220 408 200 408 C 180 408 162 400 146 382 C 122 354 110 312 110 244 C 110 176 138 130 200 130 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <Brow color="#6a4a2a" y={250} dx={40} w={7} tilt={2} len={24} arch={4} />
      <Eyes open={open} px={look * 4} iris="#4a6a8a" y={272} dx={40} rx={12} mood="neutral" />
      <Nose skin={SKIN} y={272} w={1.2} />
      <Mouth m={cl(talk)} y={356} w={16} />
      {anzac ? (
        <g>
          {/* the slouch hat, left brim turned up */}
          <path d="M 60 206 C 110 196 290 196 340 206 C 330 220 70 220 60 206 Z" fill="#8a7a52" stroke={INK} strokeWidth={5} />
          <path d="M 110 204 C 108 140 140 110 200 110 C 260 110 292 140 290 204 Z" fill="#8a7a52" stroke={INK} strokeWidth={5} />
          <path d="M 110 180 H 290 V 200 H 110 Z" fill="#5a4a2a" />
          <path d="M 64 206 C 70 160 96 140 120 150 L 116 204 Z" fill="#7a6a44" stroke={INK} strokeWidth={4} />
        </g>
      ) : (
        <g>
          <path d="M 108 200 C 104 140 140 112 200 112 C 260 112 296 140 292 200 Z" fill="#9a8a5e" stroke={INK} strokeWidth={5} />
          <path d="M 108 200 H 292 V 214 H 108 Z" fill="#6a5a3a" stroke={INK} strokeWidth={3} />
          <path d="M 200 214 C 250 214 280 230 290 240 C 240 240 160 236 120 226 Z" fill="#2a2018" stroke={INK} strokeWidth={3} />
        </g>
      )}
    </Box>
  );
};

// Greek soldier, 1922 ---------------------------------------------------------------------------------------------------
export const Greek: React.FC<Base & { seed?: number; mood?: Mood }> = ({ seed = 0, mood = "scared", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = ["#d8a882", "#e2b896"][seed % 2];
  const open = 10 * (1 - cl(blink));
  const C = "#7a7a4e";
  return (
    <Box height={height}>
      <Legs color={C} shoe="#2a1a10" />
      <Tunic color={C} dark="#5e5e3a" buttons="#a8905a" />
      <Arms color={C} skin={SKIN} wave={wave} />
      <Neck shade="#b8886a" w={26} />
      <Ears skin={SKIN} dx={94} y={278} />
      <path d="M 200 130 C 262 130 290 176 290 244 C 290 312 278 354 254 382 C 238 400 220 408 200 408 C 180 408 162 400 146 382 C 122 354 110 312 110 244 C 110 176 138 130 200 130 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <Brow color="#1a1512" y={250} dx={40} w={8} tilt={mood === "scared" ? -5 : 3} len={24} arch={5} />
      <Eyes open={open} px={look * 4} iris="#2a1a10" y={272} dx={40} rx={12} mood={mood} />
      <Nose skin={SKIN} y={272} w={1.3} />
      <Mouth m={cl(talk)} y={356} w={16} mood={mood} />
      {/* peaked field cap with the blue-white cockade */}
      <path d="M 108 200 C 102 136 140 108 200 108 C 260 108 298 136 292 200 Z" fill={C} stroke={INK} strokeWidth={5} />
      <path d="M 108 200 H 292 V 214 H 108 Z" fill="#4e4e30" stroke={INK} strokeWidth={3} />
      <path d="M 200 214 C 250 214 280 230 290 240 C 240 240 160 236 120 226 Z" fill="#1e1a14" stroke={INK} strokeWidth={3} />
      <circle cx={200} cy={178} r={12} fill="#2a5aa8" stroke={INK} strokeWidth={2} /><circle cx={200} cy={178} r={5} fill="#fff" />
    </Box>
  );
};

// civilians ------------------------------------------------------------------------------------------------------------
export const Turk: React.FC<Base & { kind?: "man" | "woman" | "mother"; seed?: number; mood?: Mood; hat?: "fez" | "fedora" | "cap" | "none"; modern?: boolean }> = ({ kind = "man", seed = 0, mood = "neutral", hat = "fez", modern, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = ["#d8a882", "#e2b896", "#c48e66", "#ecc9a6"][seed % 4];
  const open = 10 * (1 - cl(blink));
  const coat = ["#4a3e34", "#2e3a4a", "#5a4a3a", "#3a3a3a"][seed % 4];
  const woman = kind !== "man";
  const scarf = kind === "mother" ? "#f2efe6" : ["#7a2a2a", "#2a4a6a", "#5a5a3a"][seed % 3];
  return (
    <Box height={height}>
      {woman ? (
        <g>
          <path d="M 200 398 C 280 398 298 480 294 566 L 310 760 H 90 L 106 566 C 102 480 120 398 200 398 Z" fill={kind === "mother" ? "#2a2626" : modern ? "#5a4a6a" : "#4a3a3a"} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          {modern && <g><path d="M 200 404 V 760" stroke="#3a2e4a" strokeWidth={4} /><path d="M 164 402 L 200 450 L 236 402" fill="none" stroke="#e8e0d0" strokeWidth={10} /></g>}
          <g fill="#1a1410" stroke={INK} strokeWidth={2}><ellipse cx={170} cy={766} rx={20} ry={8} /><ellipse cx={230} cy={766} rx={20} ry={8} /></g>
        </g>
      ) : (
        <g>
          <Legs color="#3a342c" />
          <path d={torsoPath()} fill={coat} stroke={INK} strokeWidth={LINE} />
          <path d="M 164 402 L 200 470 L 236 402 Z" fill="#e8e2d4" stroke={INK} strokeWidth={4} />
          <path d="M 176 430 L 200 470 L 224 430 L 228 560 H 172 Z" fill="#6a5a44" stroke={INK} strokeWidth={3} />
          {[490, 520, 550].map((y) => <circle key={y} cx={200} cy={y} r={3.5} fill="#d8c08a" />)}
        </g>
      )}
      <Arms color={woman ? (kind === "mother" ? "#2a2626" : modern ? "#5a4a6a" : "#4a3a3a") : coat} skin={SKIN} wave={wave} slim={woman} />
      <Neck shade="#b8886a" w={woman ? 20 : 26} />
      {!(woman && !modern) && <Ears skin={SKIN} dx={woman ? 86 : 94} y={278} />}
      <path d="M 200 132 C 260 132 288 178 288 246 C 288 312 276 354 252 382 C 236 400 218 408 200 408 C 182 408 164 400 148 382 C 124 354 112 312 112 246 C 112 178 140 132 200 132 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {woman && !modern && <path d="M 200 104 C 288 104 318 190 306 300 C 300 370 280 420 300 440 H 100 C 120 420 100 370 94 300 C 82 190 112 104 200 104 Z M 200 150 C 150 150 126 190 124 240 C 122 300 140 360 200 392 C 260 360 278 300 276 240 C 274 190 250 150 200 150 Z" fill={scarf} fillRule="evenodd" stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
      {woman && modern && <g>
        <path d="M 116 260 C 104 200 130 150 200 150 C 270 150 296 200 284 260 C 270 230 240 216 200 216 C 160 216 130 230 116 260 Z" fill="#3a2a1e" />
        <path d="M 100 224 C 96 150 140 110 200 110 C 260 110 304 150 300 224 C 300 236 286 234 284 224 C 250 210 150 210 116 224 C 114 234 100 236 100 224 Z" fill="#7a2a3a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M 116 210 C 160 196 240 196 284 210" stroke="#2a1a1e" strokeWidth={8} fill="none" />
      </g>}
      <Brow color={woman ? "#3a2a1e" : "#1a1512"} y={248} dx={40} w={woman ? 5 : 8} tilt={mood === "stern" ? 5 : 0} len={23} arch={5} />
      <Eyes open={open} px={look * 4} iris="#3a2618" y={272} dx={40} rx={12} mood={mood} bags={kind === "mother"} />
      <Nose skin={SKIN} y={272} w={woman ? 0.6 : 1.4} />
      {!woman && <path d="M 160 344 C 176 332 194 334 200 340 C 206 334 224 332 240 344 C 226 350 212 348 200 346 C 188 348 174 350 160 344 Z" fill="#2a1e14" stroke={INK} strokeWidth={2.5} />}
      <Mouth m={cl(talk)} y={woman ? 356 : 362} w={woman ? 13 : 16} mood={mood} />
      {!woman && hat === "fez" && <Fez y={176} />}
      {!woman && hat === "fedora" && <Panama dark />}
      {!woman && hat === "cap" && <g><path d="M 110 206 C 104 146 140 116 200 116 C 260 116 296 146 290 206 Z" fill="#5a5048" stroke={INK} strokeWidth={5} /><path d="M 200 206 C 260 204 296 214 300 226 C 250 230 170 224 116 214 Z" fill="#4a4038" stroke={INK} strokeWidth={4} /></g>}
      {!woman && hat === "none" && <path d="M 112 236 C 104 160 146 120 200 120 C 254 120 296 160 288 236 C 280 200 260 180 200 176 C 140 180 120 200 112 236 Z" fill="#2a201a" stroke={INK} strokeWidth={4} />}
    </Box>
  );
};
