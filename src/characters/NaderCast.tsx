import React from "react";
import { Brow, Eyes, Mouth } from "./SyriaCast";
import { Arms, Pose } from "./AlcatrazCast";

// Cast for «نادرشاه و الماسِ کوهِ نور» (V30), 1739. Same 400x800 box as the other rigs (feet at y≈766); all take
// blink/talk/look/wave/height and the Alcatraz pose props (step / aL / aR / hold). The looks follow the period portraits:
//   Nader      — Nader Shah Afshar (b. 1688), the c.1740 portraits (V&A, British Library, Hermitage): a strong face, large
//                dark eyes under heavy brows, a hooked nose, a thick black moustache and a full black beard trimmed round;
//                the tall red «کلاه نادری» wound at the base with a cashmere shawl, a jewelled aigrette (جیقه) with black
//                heron plumes; a crimson brocade qaba, a fur-collared green over-robe, jewelled armbands, a shamshir.
//                `young` = the shepherd boy of Khorasan: a black lambskin cap, a sheepskin jacket, a staff.
//   MShah      — Muhammad Shah (Mughal emperor, b. 1702), the Mughal court portraits c.1730–40: a slim oval face, light
//                brown skin, almond eyes, a thin moustache and a short pointed beard; a gold-brocade Mughal turban with a
//                jewelled sarpech and a plume (the Koh-i-Noor hidden in it, says the story), strings of pearls, the
//                long white muslin jama with a flared skirt, a flowered patka sash. `bare` = after the turban swap (Nader's
//                red cap), `kneel` handled by the scene.
//   Harem      — a woman of the Mughal zenana: a long peshwaz gown, a sheer orhni veil over the head, a nose ring, pearls.
//   Jazayerchi — Nader's musketeer: a red cap with a black lambskin band, a blue coat, a sash, boots, the heavy jazayer.
//   Mughal     — a Mughal soldier: a round turban, a quilted coat (chilta), a round dhal shield, a talwar.
//   Musician   — a Mughal court musician with a sitar-like veena (the «شعر و موسیقی» of Muhammad Shah «رنگیلا»).
//   Durrani    — Ahmad Shah Durrani (Afghan, took the diamond 1747): a turban with a plume, a short beard, a green robe.
//   Ranjit     — Ranjit Singh (Sikh Maharaja, 1780–1839): blind in the left eye from smallpox, a long white beard, a
//                simple white turban, the Koh-i-Noor on his right armband.
//   Victoria   — Queen Victoria c.1850: a young round face, hair parted in the middle and drawn back into a bun, a small
//                diamond circlet, a white gown, the blue Garter sash; the Koh-i-Noor as a brooch.

const INK = "#1d1512";
const LINE = 6;
const GOLD = "#d8b048";
type Mood = "neutral" | "smile" | "stern" | "scared";
type Base = { blink?: number; talk?: number; look?: number; wave?: number; height?: number } & Pose;
const cl = (v: number) => Math.min(1, Math.max(0, v));
export const Box: React.FC<{ height: number; children: React.ReactNode }> = ({ height, children }) => (
  <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>{children}</svg>
);
const Neck: React.FC<{ shade: string; w?: number }> = ({ shade, w = 24 }) => <path d={`M ${200 - w} 356 L ${200 - w} 404 L ${200 + w} 404 L ${200 + w} 356 Z`} fill={shade} stroke={INK} strokeWidth={4} />;
const Ears: React.FC<{ skin: string; y?: number; dx?: number }> = ({ skin, y = 272, dx = 92 }) => (
  <g>{[200 - dx, 200 + dx].map((x) => <g key={x}><ellipse cx={x} cy={y} rx={14} ry={25} fill={skin} stroke={INK} strokeWidth={LINE} /><path d={`M ${x + (x < 200 ? 4 : -4)} ${y - 12} q ${x < 200 ? -6 : 6} 12 0 24`} stroke={INK} strokeWidth={2.5} fill="none" opacity={0.5} /></g>)}</g>
);
const Nose: React.FC<{ skin: string; y?: number; long?: number; w?: number; hook?: number }> = ({ skin, y = 266, long = 0, w = 1, hook = 0 }) => (
  <path d={`M 196 ${y} C ${196 - hook * 4} ${y + 24 + long} ${190 - 4 * w - hook * 6} ${y + 40 + long} ${182 - 6 * w} ${y + 54 + long} C ${190 - 2 * w} ${y + 70 + long} ${210 + 2 * w} ${y + 70 + long} ${218 + 6 * w} ${y + 54 + long} C ${210 + 4 * w} ${y + 40 + long} 204 ${y + 24 + long} 204 ${y}`} fill={skin} stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
);

// faces, beards ------------------------------------------------------------------------------------------------------
const FACE = {
  strong: "M 200 126 C 266 126 296 176 294 244 C 293 300 284 334 268 360 C 250 390 228 410 200 412 C 172 410 150 390 132 360 C 116 334 107 300 106 244 C 104 176 134 126 200 126 Z",
  oval: "M 200 130 C 258 130 286 176 284 240 C 283 296 272 336 254 366 C 238 392 220 408 200 410 C 180 408 162 392 146 366 C 128 336 117 296 116 240 C 114 176 142 130 200 130 Z",
  soft: "M 200 132 C 262 132 290 178 288 244 C 287 304 274 346 252 374 C 236 394 218 404 200 404 C 182 404 164 394 148 374 C 126 346 113 304 112 244 C 110 178 138 132 200 132 Z",
  young: "M 200 136 C 256 136 282 180 280 242 C 279 296 268 334 250 362 C 236 384 218 398 200 398 C 182 398 164 384 150 362 C 132 334 121 296 120 242 C 118 180 144 136 200 136 Z",
};
const BEARD = {
  round: "M 108 278 C 100 372 132 452 200 470 C 268 452 300 372 292 278 C 282 326 260 352 238 358 C 224 350 212 348 200 350 C 188 348 176 350 162 358 C 140 352 118 326 108 278 Z",
  point: "M 140 330 C 146 380 172 426 200 446 C 228 426 254 380 260 330 C 248 352 232 362 220 364 C 212 360 206 358 200 358 C 194 358 188 360 180 364 C 168 362 152 352 140 330 Z",
  long: "M 112 284 C 104 390 140 494 200 540 C 260 494 296 390 288 284 C 276 330 256 354 236 358 C 222 350 212 348 200 350 C 188 348 178 350 164 358 C 144 354 124 330 112 284 Z",
  short: "M 124 300 C 128 360 154 406 200 416 C 246 406 272 360 276 300 C 264 330 248 348 232 352 C 222 344 212 342 200 344 C 188 342 178 344 168 352 C 152 348 136 330 124 300 Z",
};
const TASH = {
  thick: "M 150 350 C 166 328 190 330 200 338 C 210 330 234 328 250 350 C 236 358 216 352 200 348 C 184 352 164 358 150 350 Z",
  thin: "M 162 346 C 176 336 192 338 200 342 C 208 338 224 336 238 346 C 224 350 212 348 200 347 C 188 348 176 350 162 346 Z",
  long: "M 200 338 C 184 330 160 334 146 352 C 140 362 140 376 146 388 C 152 372 162 358 176 352 C 186 348 194 348 200 350 C 206 348 214 348 224 352 C 238 358 248 372 254 388 C 260 376 260 362 254 352 C 240 334 216 330 200 338 Z",
};
type HeadP = {
  skin: string; shade: string; face: keyof typeof FACE; beard?: keyof typeof BEARD; tash?: keyof typeof TASH; beardC?: string;
  browC: string; browW?: number; iris?: string; open: number; look: number; talk: number; mood: Mood; eyeY?: number; eyeRx?: number;
  lid?: number; bags?: boolean; nose?: { long?: number; w?: number; hook?: number }; wrinkles?: number; earDx?: number; hair?: React.ReactNode;
  blindL?: boolean; lips?: string; lash?: boolean;
};
const Head: React.FC<HeadP> = (p) => {
  const ey = p.eyeY ?? 270;
  return (
    <g>
      <Neck shade={p.shade} />
      {p.hair}
      <Ears skin={p.skin} dx={p.earDx ?? 90} y={ey + 6} />
      <path d={FACE[p.face]} fill={p.skin} stroke={INK} strokeWidth={LINE} />
      <path d="M 132 300 C 140 330 152 350 166 362 M 268 300 C 260 330 248 350 234 362" stroke={p.shade} strokeWidth={3} fill="none" opacity={0.45} strokeLinecap="round" />
      {(p.wrinkles ?? 0) > 0 && <g stroke={p.shade} strokeWidth={3} fill="none" opacity={p.wrinkles} strokeLinecap="round">
        <path d="M 158 214 C 184 206 216 206 242 214" />
        <path d={`M 128 ${ey - 2} l -10 -6 M 128 ${ey + 6} l -10 4 M 272 ${ey - 2} l 10 -6 M 272 ${ey + 6} l 10 4`} />
      </g>}
      {p.beard && <path d={BEARD[p.beard]} fill={p.beardC} stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
      {p.beard && <g stroke={p.beardC === "#f2f0ea" ? "#c8c4bc" : "#4a3e36"} strokeWidth={2.5} fill="none" opacity={0.7} strokeLinecap="round">
        {[150, 172, 228, 250].map((x) => <path key={x} d={`M ${x} 372 q ${(x - 200) * 0.06} 30 ${(200 - x) * 0.12} 60`} />)}
      </g>}
      <Brow color={p.browC} y={ey - 26} dx={40} w={p.browW ?? 8} tilt={p.mood === "stern" ? 7 : p.mood === "scared" ? -6 : 2} len={25} arch={p.mood === "stern" ? 2 : 6} />
      {p.blindL ? (
        <g>
          <Eyes open={p.open} px={p.look * 4} iris={p.iris ?? "#2a1a10"} y={ey} dx={40} rx={p.eyeRx ?? 13} mood={p.mood} lid={p.lid ?? 0.3} bags={p.bags} />
          {/* the blind left eye (viewer's right): closed, sunken */}
          <ellipse cx={240} cy={ey} rx={(p.eyeRx ?? 13) + 3} ry={11} fill={p.skin} />
          <path d={`M ${226} ${ey + 1} Q 240 ${ey + 6} ${254} ${ey + 1}`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
          <path d={`M ${228} ${ey - 8} Q 240 ${ey - 12} ${252} ${ey - 8}`} stroke={p.shade} strokeWidth={3} fill="none" />
        </g>
      ) : <Eyes open={p.open} px={p.look * 4} iris={p.iris ?? "#2a1a10"} y={ey} dx={40} rx={p.eyeRx ?? 13} mood={p.mood} lid={p.lid ?? 0.3} bags={p.bags} />}
      {p.lash && <g stroke={INK} strokeWidth={3} strokeLinecap="round">{[160, 240].map((x) => <path key={x} d={`M ${x - 14} ${ey - 8} l -6 -6 M ${x + 14} ${ey - 8} l 6 -6`} />)}</g>}
      <Nose skin={p.skin} y={ey - 4} long={p.nose?.long ?? 2} w={p.nose?.w ?? 1} hook={p.nose?.hook ?? 0} />
      {p.tash && <path d={TASH[p.tash]} fill={p.beardC} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />}
      <Mouth m={cl(p.talk)} y={366} w={15} mood={p.mood} lip={p.lips} />
    </g>
  );
};

// feet under a long robe: step moves them in turn, so a walking figure reads as walking --------------------------------
const Feet: React.FC<{ c?: string; step?: number; boot?: boolean }> = ({ c = "#3a2a1c", step, boot }) => {
  const a = step === undefined ? 0 : Math.sin(step) * 16, lift = (ph: number) => (step === undefined ? 0 : Math.max(0, Math.sin(ph)) * 10);
  const foot = (x: number, d: number, dx: number, ly: number) => (
    <g key={x} transform={`translate(${dx} ${-ly})`}>
      {boot && <path d={`M ${x - 18} 700 L ${x - 18} 760 L ${x + 18} 760 L ${x + 18} 700 Z`} fill={c} stroke={INK} strokeWidth={3} />}
      <path d={`M ${x - d * 8} 766 C ${x - d * 8} 748 ${x + d * 36} 744 ${x + d * 40} 760 C ${x + d * 40} 772 ${x} 774 ${x - d * 8} 766 Z`} fill={c} stroke={INK} strokeWidth={2.5} />
      <path d={`M ${x + d * 34} 756 q ${d * 10} -6 ${d * 14} -14`} stroke={c} strokeWidth={5} strokeLinecap="round" fill="none" />
    </g>
  );
  return <g>{foot(160, -1, a, lift(step ?? 0))}{foot(240, 1, -a, lift((step ?? 0) + Math.PI))}</g>;
};
// a long Persian/Mughal coat; `flare` = the Mughal jama's wide skirt; the hem sways with the walk
const Coat: React.FC<{ c: string; d: string; trim?: string; flare?: number; step?: number; short?: boolean; sheer?: boolean }> = ({ c, d, trim, flare = 0, step, short, sheer }) => {
  const sw = step === undefined ? 0 : Math.sin(step) * 8, hem = short ? 690 : 734;
  const path = `M 200 398 C 290 398 312 478 306 556 L ${318 + flare + sw} ${hem} C ${250 + sw} ${hem + 14} ${150 + sw} ${hem + 14} ${82 - flare + sw} ${hem} L 94 556 C 88 478 110 398 200 398 Z`;
  return (
    <g>
      <path d={path} fill={c} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" opacity={sheer ? 0.94 : 1} />
      {flare > 0 && <g stroke={d} strokeWidth={3} fill="none" opacity={0.7}>{[-60, -30, 0, 30, 60].map((k) => <path key={k} d={`M ${200 + k * 0.5} 600 L ${200 + k * 1.6 + sw} ${hem + 8}`} />)}</g>}
      <path d={`M 164 402 C 196 466 232 530 246 590 L ${252 + sw} ${hem + 6}`} fill="none" stroke={trim ?? d} strokeWidth={trim ? 11 : 4} strokeLinecap="round" />
      {trim && <path d={`M 164 402 C 196 466 232 530 246 590 L ${252 + sw} ${hem + 6}`} fill="none" stroke={INK} strokeWidth={2} opacity={0.5} />}
      {trim && <path d={`M ${86 - flare + sw} ${hem - 4} C ${150 + sw} ${hem + 8} ${250 + sw} ${hem + 8} ${314 + flare + sw} ${hem - 4}`} fill="none" stroke={trim} strokeWidth={9} />}
    </g>
  );
};
const Sash: React.FC<{ c: string; flower?: string; y?: number; tail?: boolean }> = ({ c, flower, y = 560, tail = true }) => (
  <g>
    <path d={`M 94 ${y - 4} C 160 ${y + 10} 240 ${y + 10} 306 ${y - 4} L 306 ${y + 28} C 240 ${y + 40} 160 ${y + 40} 94 ${y + 28} Z`} fill={c} stroke={INK} strokeWidth={3.5} />
    {tail && <path d={`M 186 ${y + 32} L 180 ${y + 150} L 220 ${y + 150} L 214 ${y + 32} Z`} fill={c} stroke={INK} strokeWidth={3} strokeLinejoin="round" />}
    {tail && flower && <g fill={flower}>{[y + 70, y + 100, y + 130].map((yy) => <g key={yy}><circle cx={200} cy={yy} r={7} /><circle cx={200} cy={yy} r={3} fill={GOLD} /></g>)}<path d={`M 180 ${y + 144} H 220`} stroke={GOLD} strokeWidth={5} /></g>}
  </g>
);
// the shamshir in its scabbard at the left hip
const Shamshir: React.FC<{ out?: boolean; x?: number; y?: number; r?: number }> = ({ out, x = 104, y = 590, r = 0 }) => out ? (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <path d="M -6 0 C -4 -60 6 -130 40 -196 C 30 -130 16 -66 8 0 Z" fill="#e6eaee" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    <path d="M 0 -10 C 4 -70 14 -130 34 -184" stroke="#fff" strokeWidth={2.5} fill="none" />
    <rect x={-20} y={-2} width={40} height={9} rx={4} fill={GOLD} stroke={INK} strokeWidth={2.5} />
    <path d="M -5 7 L -6 44 C -6 52 6 52 6 44 L 5 7 Z" fill="#2a1a12" stroke={INK} strokeWidth={2.5} />
    <path d="M -6 44 C -16 50 -18 56 -14 60" stroke={GOLD} strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>
) : (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <path d="M 0 0 C -14 50 -16 100 -2 150 L 10 146 C 0 100 2 52 14 4 Z" fill="#3a1a14" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    {[30, 90].map((yy) => <path key={yy} d={`M ${-10 + yy * 0.02} ${yy} h 22`} stroke={GOLD} strokeWidth={5} />)}
    <rect x={-12} y={-10} width={32} height={9} rx={4} fill={GOLD} stroke={INK} strokeWidth={2.5} />
    <path d="M 2 -10 L 0 -42 C 0 -50 10 -50 10 -42 L 8 -10 Z" fill="#2a1a12" stroke={INK} strokeWidth={2.5} />
  </g>
);
const Pearls: React.FC<{ rows?: number; y?: number }> = ({ rows = 3, y = 410 }) => (
  <g>{Array.from({ length: rows }, (_, r) => {
    const yy = y + r * 18, n = 9 + r * 2;
    return <g key={r}>{Array.from({ length: n }, (_, i) => { const t = i / (n - 1), x = 150 - r * 8 + t * (100 + r * 16), ty = yy + Math.sin(t * Math.PI) * (40 + r * 14); return <circle key={i} cx={x} cy={ty} r={5} fill="#f6f2e8" stroke="#9a9284" strokeWidth={1.5} />; })}</g>;
  })}<path d={`M 192 ${y + 96} l 8 14 l 8 -14 Z`} fill="#c81c34" stroke={INK} strokeWidth={2} /></g>
);
const Armband: React.FC<{ x: number; y: number; jewel?: string; big?: boolean }> = ({ x, y, jewel = "#c81c34", big }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-18} y={-7} width={36} height={14} rx={5} fill={GOLD} stroke={INK} strokeWidth={2.5} />
    {big ? <g><path d="M -12 0 L -6 -12 L 6 -12 L 12 0 L 6 12 L -6 12 Z" fill="#eef6fa" stroke={INK} strokeWidth={2} /><path d="M -6 -12 L 0 0 L 6 -12 M -12 0 H 12 M -6 12 L 0 0 L 6 12" stroke="#a8c4d4" strokeWidth={1.5} /></g> : <circle r={6} fill={jewel} stroke={INK} strokeWidth={2} />}
  </g>
);
// the jewelled aigrette (جیقه) with black heron plumes; also the Mughal sarpech
export const Jiqe: React.FC<{ x: number; y: number; s?: number; plume?: string; gem?: string }> = ({ x, y, s = 1, plume = "#141414", gem = "#c81c34" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 0 C -8 -40 -2 -86 14 -120 C 14 -80 10 -40 6 0 Z" fill={plume} stroke={INK} strokeWidth={2} />
    <path d="M 2 0 C 10 -36 26 -70 50 -96 C 36 -64 22 -32 10 2 Z" fill={plume} stroke={INK} strokeWidth={2} />
    <path d="M -2 0 C -14 -30 -30 -56 -48 -76 C -32 -50 -18 -24 -8 4 Z" fill={plume} stroke={INK} strokeWidth={2} />
    <path d="M -12 -4 C -14 -26 14 -26 12 -4 L 6 18 C 2 24 -2 24 -6 18 Z" fill={GOLD} stroke={INK} strokeWidth={2.5} />
    <circle cy={-6} r={7} fill={gem} stroke={INK} strokeWidth={2} />
    <circle cy={12} r={4} fill="#2a8a4a" stroke={INK} strokeWidth={1.5} />
    <circle cx={-9} cy={-16} r={3} fill="#f6f2e8" /><circle cx={9} cy={-16} r={3} fill="#f6f2e8" />
  </g>
);

// headgear ------------------------------------------------------------------------------------------------------------
// the Naderi cap: a tall red cap, the base wound with a cashmere shawl, a jiqe in front
export const NaderiCap: React.FC<{ y?: number; s?: number }> = ({ y = 0, s = 1 }) => (
  <g transform={`translate(200 ${200 + y}) scale(${s}) translate(-200 -200)`}>
    <path d="M 128 196 C 120 120 140 44 200 26 C 260 44 280 120 272 196 Z" fill="#b01c22" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 200 30 V 190 M 160 60 C 146 100 140 150 142 192 M 240 60 C 254 100 260 150 258 192" stroke="#7a1016" strokeWidth={3} fill="none" />
    <path d="M 150 70 C 144 110 140 150 142 180" stroke="#e05a5a" strokeWidth={5} fill="none" opacity={0.5} strokeLinecap="round" />
    {/* the shawl wound round the base: cream with a red-and-green boteh border */}
    <path d="M 96 214 C 88 170 120 156 200 154 C 280 156 312 170 304 214 C 260 232 140 232 96 214 Z" fill="#efe4c8" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <g stroke="#c8b890" strokeWidth={4} fill="none"><path d="M 100 196 C 150 178 250 178 300 196" /><path d="M 104 178 C 150 164 250 164 296 178" /></g>
    {[118, 150, 182, 218, 250, 282].map((x, i) => <path key={x} d={`M ${x} ${206 - Math.abs(x - 200) * 0.06} c -6 -10 4 -18 10 -10 c 4 6 -2 14 -10 10 Z`} fill={i % 2 ? "#2a6a3a" : "#b01c22"} />)}
    <Jiqe x={200} y={164} s={0.9} />
  </g>
);
// the Mughal turban: tight wound folds of gold brocade, a sarpech and a plume; `gem` = the Koh-i-Noor's glint
export const MughalTurban: React.FC<{ c?: string; fold?: string; y?: number; s?: number; gem?: number; plain?: boolean }> = ({ c = "#e8c86a", fold = "#b8943a", y = 0, s = 1, gem = 0, plain }) => (
  <g transform={`translate(200 ${200 + y}) scale(${s}) translate(-200 -200)`}>
    <path d="M 98 208 C 86 140 128 92 200 88 C 272 92 314 140 302 208 C 260 228 140 228 98 208 Z" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <g stroke={fold} strokeWidth={5} fill="none" strokeLinecap="round">
      <path d="M 104 190 C 160 150 250 128 298 150" /><path d="M 110 166 C 160 124 240 110 290 126" /><path d="M 130 130 C 170 104 230 98 270 108" />
      <path d="M 296 192 C 240 170 160 168 102 204" />
    </g>
    {!plain && <g>{[[130, 150], [270, 140], [200, 116], [160, 186], [250, 182]].map(([x, yy], i) => <circle key={i} cx={x} cy={yy} r={3.5} fill="#f6f2e8" />)}</g>}
    <path d="M 98 208 C 86 140 128 92 200 88 C 272 92 314 140 302 208 C 260 228 140 228 98 208 Z" fill="none" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {!plain && <g>
      <path d="M 200 150 C 196 112 210 70 236 40 C 230 80 218 118 208 152 Z" fill="#141414" stroke={INK} strokeWidth={2} />
      <path d="M 176 168 C 176 150 224 150 224 168 L 214 188 L 186 188 Z" fill={GOLD} stroke={INK} strokeWidth={3} />
      {[184, 200, 216].map((x) => <circle key={x} cx={x} cy={170} r={4.5} fill={x === 200 ? "#2a8a4a" : "#c81c34"} stroke={INK} strokeWidth={1.5} />)}
      {[180, 192, 208, 220].map((x) => <path key={x} d={`M ${x} 188 v 12`} stroke="#f6f2e8" strokeWidth={4} strokeLinecap="round" />)}
    </g>}
    {gem > 0 && <g opacity={gem}><circle cx={200} cy={130} r={26} fill="#fff" opacity={0.5} />{[0, 45, 90, 135].map((a) => <path key={a} d="M -40 0 H 40" stroke="#fff" strokeWidth={3} transform={`translate(200 130) rotate(${a})`} />)}</g>}
  </g>
);
const RoundTurban: React.FC<{ c: string; fold: string; y?: number; s?: number; tail?: string }> = ({ c, fold, y = 0, s = 1, tail }) => (
  <g transform={`translate(200 ${200 + y}) scale(${s}) translate(-200 -200)`}>
    {tail && <path d="M 280 196 C 300 240 304 300 296 350 L 276 346 C 282 300 278 246 262 204 Z" fill={tail} stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
    <path d="M 94 208 C 80 144 122 98 200 94 C 278 98 320 144 306 208 C 262 228 138 228 94 208 Z" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <g stroke={fold} strokeWidth={5} fill="none" strokeLinecap="round">
      <path d="M 98 190 C 150 150 250 130 302 152" /><path d="M 104 164 C 150 128 236 114 292 130" /><path d="M 302 192 C 250 168 150 164 100 206" />
    </g>
    <path d="M 94 208 C 80 144 122 98 200 94 C 278 98 320 144 306 208 C 262 228 138 228 94 208 Z" fill="none" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  </g>
);
const LambCap: React.FC<{ red?: boolean }> = ({ red }) => (
  <g>
    {red && <path d="M 140 180 C 136 110 160 70 200 64 C 240 70 264 110 260 180 Z" fill="#a8222a" stroke={INK} strokeWidth={5} />}
    <path d={red ? "M 108 214 C 102 176 130 160 200 158 C 270 160 298 176 292 214 C 250 230 150 230 108 214 Z" : "M 110 214 C 100 146 140 104 200 100 C 260 104 300 146 290 214 C 250 230 150 230 110 214 Z"} fill="#1e1a18" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {Array.from({ length: red ? 18 : 30 }, (_, i) => <circle key={i} cx={118 + (i * 37) % 166} cy={red ? 172 + (i * 13) % 40 : 118 + (i * 23) % 96} r={5} fill="none" stroke="#3e3632" strokeWidth={2.5} />)}
  </g>
);

// Nader Shah -----------------------------------------------------------------------------------------------------------
// Nader's war helmet (khula-khud): a steel bowl with a tall spike, plume tubes and a nasal bar, the mail aventail hanging
// round the face to the shoulders (drawn in two parts: `back` behind the head, the bowl in front)
export const KhulaKhud: React.FC<{ back?: boolean; plume?: string }> = ({ back, plume = "#141414" }) => back ? (
  <g>
    <path d="M 104 200 C 96 260 100 330 118 380 C 150 404 250 404 282 380 C 300 330 304 260 296 200 Z" fill="#8a9098" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {Array.from({ length: 48 }, (_, i) => <circle key={i} cx={112 + (i % 8) * 25 + (Math.floor(i / 8) % 2) * 12} cy={226 + Math.floor(i / 8) * 28} r={7} fill="none" stroke="#5e646c" strokeWidth={2.5} />)}
  </g>
) : (
  <g>
    <path d="M 106 214 C 96 132 140 88 200 84 C 260 88 304 132 294 214 C 250 228 150 228 106 214 Z" fill="#a8aeb6" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 130 196 C 126 140 156 108 196 100" stroke="#e8ecf0" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7} />
    <path d="M 104 206 C 150 222 250 222 296 206 L 296 222 C 250 238 150 238 104 222 Z" fill={GOLD} stroke={INK} strokeWidth={4} />
    {[130, 165, 200, 235, 270].map((x) => <circle key={x} cx={x} cy={222 + Math.abs(x - 200) * -0.05} r={4} fill="#b01c22" />)}
    <path d="M 190 86 L 200 18 L 210 86 Z" fill="#c8ccd4" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <circle cx={200} cy={88} r={12} fill={GOLD} stroke={INK} strokeWidth={3} />
    {/* plume tubes with black heron plumes, the nasal bar down over the nose */}
    {[-1, 1].map((d) => <g key={d}><rect x={200 + d * 34 - 6} y={96} width={12} height={46} rx={4} fill={GOLD} stroke={INK} strokeWidth={3} /><path d={`M ${200 + d * 34} 98 C ${200 + d * 44} 60 ${200 + d * 70} 30 ${200 + d * 96} 10 C ${200 + d * 70} 46 ${200 + d * 50} 72 ${200 + d * 40} 98 Z`} fill={plume} stroke={INK} strokeWidth={2} /></g>)}
    <rect x={193} y={212} width={14} height={92} rx={6} fill="#a8aeb6" stroke={INK} strokeWidth={4} />
    <path d="M 186 300 h 28 l -4 12 h -20 Z" fill={GOLD} stroke={INK} strokeWidth={3} />
  </g>
);
// the turban (or helmet) as a separate prop placed in rig units: dx, dy move it from the head, r turns it
export const HatAt: React.FC<{ kind: "mughal" | "naderi"; dx?: number; dy?: number; r?: number; s?: number; height?: number }> = ({ kind, dx = 0, dy = 0, r = 0, s = 1, height = 800 }) => (
  <Box height={height}><g transform={`translate(${dx} ${dy}) rotate(${r} 200 170) translate(200 170) scale(${s}) translate(-200 -170)`}>{kind === "mughal" ? <MughalTurban y={2} /> : <NaderiCap y={-4} />}</g></Box>
);
export const Nader: React.FC<Base & { mood?: Mood; young?: boolean; sword?: "sheath" | "drawn" | "none"; capOff?: boolean; holdTurban?: boolean; armor?: boolean; turban?: boolean; noArms?: boolean }> = ({ mood = "stern", young, sword = "sheath", capOff, armor, turban, noArms, blink = 0, talk = 0, look = 0, wave = 0, height = 800, step, aL, aR, hold }) => {
  const SKIN = young ? "#d8aa84" : "#d0a07a", SHADE = "#a87a58";
  const open = 10 * (1 - cl(blink));
  if (young) return (
    <Box height={height}>
      <Feet c="#5a4030" step={step} />
      <Coat c="#7a5a3a" d="#4e3a26" short step={step} />
      {/* the sheepskin jacket, fleece at the edges */}
      <path d="M 200 398 C 120 398 94 460 92 540 L 96 640 L 168 640 L 172 470 Z M 200 398 C 280 398 306 460 308 540 L 304 640 L 232 640 L 228 470 Z" fill="#c8a878" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={i < 8 ? 172 - (i % 2) * 6 : 228 + (i % 2) * 6} cy={430 + (i % 8) * 28} r={7} fill="#efe4cc" stroke="#a89068" strokeWidth={2} />)}
      <Sash c="#6a2a1a" tail={false} y={600} />
      <Arms color="#c8a878" skin={SKIN} wave={wave} step={step} aL={aL} aR={aR} hold={hold} />
      {/* the shepherd's staff in the right hand */}
      {!hold && <path d="M 300 460 L 312 770 M 300 460 C 296 430 312 414 330 424" stroke="#6a4a2a" strokeWidth={10} fill="none" strokeLinecap="round" transform={`rotate(${-(aR ?? 0)} 296 470)`} />}
      <Head skin={SKIN} shade={SHADE} face="young" browC="#1a120c" browW={8} iris="#22160e" open={open} look={look} talk={talk} mood={mood} lid={0.3} nose={{ long: 2, w: 1, hook: 0.8 }} earDx={86} />
      <path d="M 170 356 C 184 352 216 352 230 356" stroke="#5a4636" strokeWidth={3} opacity={0.4} fill="none" />
      <LambCap />
    </Box>
  );
  return (
    <Box height={height}>
      <Feet c="#6a1a1a" step={step} boot />
      <Coat c="#b8262a" d="#7a1418" trim={GOLD} step={step} />
      {/* brocade: small gold flowers on the crimson */}
      {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M ${118 + (i * 47) % 170} ${440 + Math.floor(i / 4) * 52} l 5 -8 l 5 8 l -5 8 Z`} fill={GOLD} opacity={0.75} />)}
      <Sash c="#efe4c8" y={556} tail={false} />
      <path d="M 108 562 C 160 576 240 576 292 562" stroke="#2a6a3a" strokeWidth={4} fill="none" />
      {/* a jewelled dagger in the sash */}
      <g transform="translate(232 548) rotate(18)"><rect x={-5} y={-30} width={11} height={32} rx={4} fill={GOLD} stroke={INK} strokeWidth={2} /><circle cx={0} cy={-34} r={7} fill="#2a8a4a" stroke={INK} strokeWidth={2} /></g>
      {!armor && sword === "sheath" && <Shamshir x={110} y={600} r={8} />}
      {armor && <g>
        {/* the mail hauberk over the qaba, to the knee, and the four-mirror cuirass (chahar-aineh) */}
        <path d="M 200 398 C 126 398 98 462 98 540 L 94 700 C 150 716 250 716 306 700 L 302 540 C 302 462 274 398 200 398 Z" fill="#8a9098" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
        {Array.from({ length: 70 }, (_, i) => <path key={i} d={`M ${108 + (i % 10) * 20 + (Math.floor(i / 10) % 2) * 10} ${590 + Math.floor(i / 10) * 16} a 8 6 0 0 0 16 0`} fill="none" stroke="#5e646c" strokeWidth={2.5} />)}
        <path d="M 132 420 H 268 L 262 552 H 138 Z" fill="#b8bec6" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M 142 430 H 258 L 253 542 H 147 Z" fill="none" stroke={GOLD} strokeWidth={5} />
        <circle cx={200} cy={486} r={30} fill="#d0d6de" stroke={GOLD} strokeWidth={5} />
        <circle cx={200} cy={486} r={12} fill={GOLD} stroke={INK} strokeWidth={2} />
        <path d="M 156 444 L 176 444 M 224 444 L 244 444 M 156 528 L 176 528 M 224 528 L 244 528" stroke="#f0f2f4" strokeWidth={4} strokeLinecap="round" opacity={0.7} />
        <path d="M 104 470 L 128 430 L 128 560 L 102 560 Z M 296 470 L 272 430 L 272 560 L 298 560 Z" fill="#a8aeb6" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <Sash c="#b01c22" y={566} tail={false} />
        {sword === "sheath" && <Shamshir x={110} y={600} r={8} />}
      </g>}
      {/* the fur-collared green over-robe, open in front, short sleeves */}
      {!armor && <g>
      <path d="M 200 400 C 128 400 98 462 96 548 L 88 736 C 112 744 138 746 152 742 L 160 480 C 164 446 176 414 200 400 Z M 200 400 C 272 400 302 462 304 548 L 312 736 C 288 744 262 746 248 742 L 240 480 C 236 446 224 414 200 400 Z" fill="#2a5a3a" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 158 404 C 140 420 156 470 160 500 L 160 742 M 242 404 C 260 420 244 470 240 500 L 240 742" stroke="#6a4a2e" strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d="M 158 404 C 140 420 156 470 160 500 L 160 742 M 242 404 C 260 420 244 470 240 500 L 240 742" stroke="#8a6a46" strokeWidth={6} fill="none" strokeDasharray="4 6" strokeLinecap="round" />
      <path d="M 150 398 C 170 420 230 420 250 398 C 240 384 160 384 150 398 Z" fill="#6a4a2e" stroke={INK} strokeWidth={3} />
      </g>}
      {!noArms && <Arms color={armor ? "#8a9098" : "#b8262a"} skin={SKIN} wave={wave} step={step} aL={aL} aR={aR} hold={hold} cuff={armor ? "#c8ccd4" : GOLD} />}
      {!hold && !noArms && <g transform={`rotate(${wave * 150 + (aL ?? 0) + (step === undefined ? 0 : Math.sin(step) * 16)} 104 470)`}><Armband x={96} y={520} /></g>}
      {!hold && !noArms && <g transform={`rotate(${-(aR ?? 0) + (step === undefined ? 0 : Math.sin(step) * 16)} 296 470)`}><Armband x={304} y={520} />{sword === "drawn" && <Shamshir out x={312} y={622} r={10} />}</g>}
      {armor && <KhulaKhud back />}
      <Head skin={SKIN} shade={SHADE} face="strong" beard="round" beardC="#141010" tash="thick" browC="#120e0c" browW={11} iris="#1a100a" open={open * 0.95} look={look} talk={talk} mood={mood} lid={0.45} bags wrinkles={0.35} nose={{ long: 8, w: 1.15, hook: 1.8 }} earDx={92} eyeRx={14} />
      {armor ? <KhulaKhud /> : turban ? <MughalTurban y={2} /> : capOff ? <path d="M 112 222 C 100 150 146 110 200 108 C 254 110 300 150 288 222 C 272 190 250 180 200 180 C 150 180 128 190 112 222 Z" fill="#1a1412" stroke={INK} strokeWidth={5} /> : <NaderiCap y={-4} />}
    </Box>
  );
};

// Muhammad Shah --------------------------------------------------------------------------------------------------------
export const MShah: React.FC<Base & { mood?: Mood; bare?: boolean; redCap?: boolean; gem?: number }> = ({ mood = "neutral", bare, redCap, gem = 0, blink = 0, talk = 0, look = 0, wave = 0, height = 800, step, aL, aR, hold }) => {
  const SKIN = "#d8aa82", SHADE = "#b08462";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      {/* churidar trousers peeking under the jama, then slippers */}
      <Feet c="#c8a040" step={step} />
      <Coat c="#f4f0e6" d="#c8c0ae" flare={26} step={step} sheer />
      <path d="M 136 420 C 170 440 230 440 264 420" stroke="#e0d8c4" strokeWidth={3} fill="none" />
      <Sash c="#efe2b8" flower="#c84a5a" y={566} />
      <Arms color="#f4f0e6" skin={SKIN} wave={wave} step={step} aL={aL} aR={aR} hold={hold} cuff={GOLD} />
      <Pearls rows={3} y={408} />
      <Head skin={SKIN} shade={SHADE} face="oval" beard="point" beardC="#1a1410" tash="thin" browC="#1a1410" browW={7} iris="#2a1a10" open={open * 0.85} look={look} talk={talk} mood={mood} lid={0.75} eyeRx={14} nose={{ long: 4, w: 0.95, hook: 0.6 }} earDx={88} lips="#a85a54" />
      {/* pearl earrings */}
      {[110, 290].map((x) => <circle key={x} cx={x} cy={306} r={6} fill="#f6f2e8" stroke="#9a9284" strokeWidth={1.5} />)}
      {bare ? (redCap ? <NaderiCap y={-2} s={0.95} /> : <path d="M 118 222 C 106 150 150 112 200 110 C 250 112 294 150 282 222 C 268 190 248 180 200 180 C 152 180 132 190 118 222 Z" fill="#1a1410" stroke={INK} strokeWidth={5} />) : <MughalTurban gem={gem} y={2} />}
    </Box>
  );
};

// a woman of the zenana ------------------------------------------------------------------------------------------------
export const Harem: React.FC<Base & { mood?: Mood; seed?: number }> = ({ mood = "scared", seed = 0, blink = 0, talk = 0, look = 0, wave = 0, height = 800, step, aL, aR, hold }) => {
  const SKIN = ["#d8aa84", "#e2b892"][seed % 2], SHADE = "#b08664";
  const gown = ["#2a6a6a", "#8a2a4a"][seed % 2];
  const open = 10 * (1 - cl(blink));
  const veil = "M 200 100 C 120 100 92 170 96 250 C 96 330 84 420 70 520 L 92 528 C 110 440 124 360 132 300 L 268 300 C 276 360 290 440 308 528 L 330 520 C 316 420 304 330 304 250 C 308 170 280 100 200 100 Z";
  return (
    <Box height={height}>
      <Feet c="#c8a040" step={step} />
      <Coat c={gown} d="#1a3a3a" trim={GOLD} flare={34} step={step} />
      {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={130 + (i * 53) % 150} cy={600 + Math.floor(i / 3) * 34} r={4} fill={GOLD} opacity={0.8} />)}
      <Arms color={gown} skin={SKIN} wave={wave} step={step} aL={aL} aR={aR} hold={hold} cuff={GOLD} slim />
      <Pearls rows={2} y={410} />
      <path d={veil} fill="#e8b84a" opacity={0.55} stroke={INK} strokeWidth={3} />
      <path d="M 122 300 C 110 220 140 150 200 146 C 260 150 290 220 278 300" fill="#1a1210" stroke={INK} strokeWidth={4} />
      <Head skin={SKIN} shade={SHADE} face="soft" browC="#1a1210" browW={6} iris="#2a1a10" open={open} look={look} talk={talk} mood={mood} lid={0.35} eyeRx={14} nose={{ long: 0, w: 0.85 }} earDx={86} lips="#b04a4a" lash />
      {/* the nath (nose ring) and the tika */}
      {/* centre-parted hair under the veil */}
      <path d="M 116 252 C 110 172 150 128 200 126 C 250 128 290 172 284 252 C 272 212 240 198 206 198 L 200 186 L 194 198 C 160 198 128 212 116 252 Z" fill="#1a1210" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 104 246 C 96 150 140 96 200 94 C 260 96 304 150 296 246 C 286 192 258 152 200 148 C 142 152 114 192 104 246 Z" fill="#e8b84a" opacity={0.8} stroke={INK} strokeWidth={3} />
      <circle cx={186} cy={322} r={11} fill="none" stroke={GOLD} strokeWidth={3} />
      <circle cx={200} cy={196} r={6} fill="#c81c34" stroke={GOLD} strokeWidth={2} />
      <path d="M 200 150 V 190" stroke={GOLD} strokeWidth={2.5} />
      <path d="M 120 214 C 120 140 160 108 200 106 C 240 108 280 140 280 214" fill="none" stroke="#e8b84a" strokeWidth={10} opacity={0.6} />
      <path d={veil} fill="none" stroke={GOLD} strokeWidth={4} strokeDasharray="2 10" strokeLinecap="round" />
    </Box>
  );
};

// Nader's musketeer ----------------------------------------------------------------------------------------------------
export const Jazayerchi: React.FC<Base & { mood?: Mood; seed?: number; gun?: boolean; sword?: boolean }> = ({ mood = "stern", seed = 0, gun = true, sword, blink = 0, talk = 0, look = 0, wave = 0, height = 800, step, aL, aR, hold }) => {
  const SKIN = ["#cf9e78", "#d8aa84", "#c49068"][seed % 3], SHADE = "#a07858";
  const coat = ["#2a3e6a", "#5a2a2a", "#3a4a2a"][seed % 3];
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Feet c="#2a1e16" step={step} boot />
      <Coat c={coat} d="#141a2a" short step={step} />
      <path d="M 200 400 L 200 690" stroke="#141a2a" strokeWidth={4} />
      {[450, 500, 550].map((y) => <path key={y} d={`M 180 ${y} H 220`} stroke={GOLD} strokeWidth={5} />)}
      <Sash c="#c8a040" y={570} tail={false} />
      {/* powder flask and bullet pouch */}
      <path d="M 120 610 C 110 640 130 660 150 646 C 156 630 146 610 120 610 Z" fill="#6a4a2a" stroke={INK} strokeWidth={3} />
      <path d="M 300 400 L 110 640" stroke="#4a3220" strokeWidth={6} />
      {sword && <Shamshir x={108} y={606} r={10} />}
      <Arms color={coat} skin={SKIN} wave={wave} step={step} aL={aL} aR={aR} hold={hold} />
      {gun && <g transform={hold ? "translate(200 560) rotate(-80)" : `rotate(${-(aR ?? 0) + (step === undefined ? 0 : Math.sin(step) * 16)} 296 470) translate(312 612) rotate(-8)`}>
        {/* the jazayer: a long heavy matchlock */}
        <path d="M -8 160 L -8 -230 L 6 -230 L 8 160 Z" fill="#4a2e1a" stroke={INK} strokeWidth={3} />
        <rect x={-5} y={-300} width={9} height={130} fill="#5a5e64" stroke={INK} strokeWidth={2.5} />
        <path d="M -12 150 C -22 170 -20 196 0 200 C 18 196 20 170 10 150 Z" fill="#4a2e1a" stroke={INK} strokeWidth={3} />
        {[-180, -100, -20].map((y) => <rect key={y} x={-10} y={y} width={20} height={6} fill={GOLD} stroke={INK} strokeWidth={1.5} />)}
      </g>}
      <Head skin={SKIN} shade={SHADE} face={seed % 2 ? "oval" : "strong"} beard={seed % 3 === 1 ? "short" : undefined} tash={seed % 3 === 2 ? "long" : "thick"} beardC="#1a1410" browC="#1a1410" browW={9} iris="#1e140c" open={open} look={look} talk={talk} mood={mood} lid={0.4} nose={{ long: 4, w: 1.05, hook: 1 }} />
      <LambCap red />
    </Box>
  );
};

// a Mughal soldier -----------------------------------------------------------------------------------------------------
export const MughalSoldier: React.FC<Base & { mood?: Mood; seed?: number }> = ({ mood = "stern", seed = 0, blink = 0, talk = 0, look = 0, wave = 0, height = 800, step, aL, aR, hold }) => {
  const SKIN = ["#b88460", "#c49068", "#a87452"][seed % 3], SHADE = "#8a5e40";
  const coat = ["#c8a46a", "#8a6a8a", "#6a8a6a"][seed % 3];
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Feet c="#5a3a20" step={step} />
      <Coat c={coat} d="#6a5030" flare={14} step={step} />
      {/* quilting */}
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M 110 ${440 + i * 40} C 160 ${452 + i * 40} 240 ${452 + i * 40} 290 ${440 + i * 40}`} stroke="#6a5030" strokeWidth={2.5} fill="none" opacity={0.6} />)}
      <Sash c="#b81c22" y={560} />
      <Arms color={coat} skin={SKIN} wave={wave} step={step} aL={aL} aR={aR} hold={hold} />
      {/* the round dhal shield on the left arm, the talwar raised in the right hand */}
      {!hold && <g transform={`rotate(${wave * 150 + (aL ?? 0)} 104 470)`}><circle cx={84} cy={560} r={52} fill="#3a2a1a" stroke={INK} strokeWidth={4} /><circle cx={84} cy={560} r={40} fill="none" stroke={GOLD} strokeWidth={3} />{[0, 90, 180, 270].map((a) => <circle key={a} cx={84 + Math.cos(a * Math.PI / 180) * 20} cy={560 + Math.sin(a * Math.PI / 180) * 20} r={6} fill={GOLD} stroke={INK} strokeWidth={1.5} />)}</g>}
      {!hold && <g transform={`rotate(${-(aR ?? 0)} 296 470)`}><Shamshir out x={312} y={622} r={14} /></g>}
      <Head skin={SKIN} shade={SHADE} face="oval" beard={seed % 2 ? "short" : undefined} tash="long" beardC="#141010" browC="#141010" browW={8} iris="#1e140c" open={open} look={look} talk={talk} mood={mood} lid={0.35} nose={{ long: 4, w: 1.05 }} />
      <RoundTurban c={["#f0ece2", "#e8a040", "#c84a3a"][seed % 3]} fold={["#cbc3b0", "#b87a20", "#8a2a1a"][seed % 3]} s={0.92} y={8} />
    </Box>
  );
};

// a court musician -----------------------------------------------------------------------------------------------------
export const Musician: React.FC<Base & { mood?: Mood; strum?: number }> = ({ mood = "smile", strum = 0, blink = 0, talk = 0, look = 0, height = 800 }) => {
  const SKIN = "#c89a74", SHADE = "#a07858";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Feet c="#8a6a2a" />
      <Coat c="#e8d8a8" d="#b8a070" flare={20} />
      <Sash c="#4a7a6a" y={560} />
      <Arms color="#e8d8a8" skin={SKIN} hold />
      {/* the veena: a long neck with two gourds */}
      <g transform={`translate(200 560) rotate(${-28 + Math.sin(strum) * 2})`}>
        <circle cx={-150} cy={0} r={40} fill="#8a4a1a" stroke={INK} strokeWidth={4} />
        <circle cx={130} cy={0} r={34} fill="#8a4a1a" stroke={INK} strokeWidth={4} />
        <rect x={-150} y={-12} width={280} height={24} rx={8} fill="#5a3a1a" stroke={INK} strokeWidth={3.5} />
        {[-4, 0, 4].map((y) => <path key={y} d={`M -140 ${y} H 120`} stroke="#e8e4dc" strokeWidth={1.5} />)}
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-110 + i * 26} -12 v 24`} stroke={GOLD} strokeWidth={2} />)}
      </g>
      <Head skin={SKIN} shade={SHADE} face="oval" tash="thin" beardC="#1a1410" browC="#1a1410" browW={7} iris="#2a1a10" open={open * 0.7} look={look} talk={talk} mood={mood} lid={0.7} nose={{ long: 2, w: 1 }} />
      <RoundTurban c="#c8484a" fold="#8a2a2a" s={0.9} y={8} />
    </Box>
  );
};

// Ahmad Shah Durrani ---------------------------------------------------------------------------------------------------
export const Durrani: React.FC<Base & { mood?: Mood }> = ({ mood = "stern", blink = 0, talk = 0, look = 0, wave = 0, height = 800, step, aL, aR, hold }) => {
  const SKIN = "#d0a07a", SHADE = "#a87a58";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Feet c="#3a2a1a" step={step} boot />
      <Coat c="#2a5a3a" d="#163a22" trim={GOLD} step={step} />
      <Sash c="#efe4c8" y={560} tail={false} />
      <Shamshir x={110} y={600} r={8} />
      <Arms color="#2a5a3a" skin={SKIN} wave={wave} step={step} aL={aL} aR={aR} hold={hold} cuff={GOLD} />
      <Head skin={SKIN} shade={SHADE} face="oval" beard="short" tash="thick" beardC="#1a1410" browC="#1a1410" browW={9} iris="#1e140c" open={open} look={look} talk={talk} mood={mood} lid={0.4} nose={{ long: 6, w: 1.05, hook: 1.4 }} />
      <RoundTurban c="#f0ece2" fold="#cbc3b0" s={1.02} y={0} tail="#f0ece2" />
      <Jiqe x={200} y={150} s={0.8} />
    </Box>
  );
};

// Ranjit Singh ---------------------------------------------------------------------------------------------------------
export const Ranjit: React.FC<Base & { mood?: Mood }> = ({ mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800, step, aL, aR, hold }) => {
  const SKIN = "#c89068", SHADE = "#a07050";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Feet c="#c8a040" step={step} />
      <Coat c="#f0e8d0" d="#c8bc9c" flare={10} step={step} />
      <Sash c="#e89a30" y={560} tail={false} />
      <Arms color="#f0e8d0" skin={SKIN} wave={wave} step={step} aL={aL} aR={aR} hold={hold} />
      {/* the Koh-i-Noor on his right armband */}
      {!hold && <g transform={`rotate(${-(aR ?? 0) + (step === undefined ? 0 : Math.sin(step) * 16)} 296 470)`}><Armband x={302} y={522} big /></g>}
      <Pearls rows={1} y={414} />
      {/* pockmarks */}
      <Head skin={SKIN} shade={SHADE} face="oval" beard="long" tash="long" beardC="#f2f0ea" browC="#e8e4dc" browW={8} iris="#2a1a10" open={open} look={look} talk={talk} mood={mood} lid={0.5} bags wrinkles={0.8} nose={{ long: 6, w: 1.1, hook: 0.8 }} blindL />
      {[[150, 300], [252, 296], [160, 320], [244, 318], [170, 244], [232, 240]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2.5} fill={SHADE} opacity={0.7} />)}
      <RoundTurban c="#f4f0e6" fold="#cfc8b6" s={0.98} y={4} />
      <Jiqe x={200} y={142} s={0.6} plume="#f4f0e6" gem="#2a8a4a" />
    </Box>
  );
};

// Queen Victoria -------------------------------------------------------------------------------------------------------
export const Victoria: React.FC<Base & { mood?: Mood }> = ({ mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800, step, aL, aR, hold }) => {
  const SKIN = "#f2d4b8", SHADE = "#d0a888";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Feet c="#e8e4dc" step={step} />
      <Coat c="#f6f2ea" d="#d0c8b8" flare={44} step={step} />
      {/* off-shoulder bodice, the blue Garter sash, the Koh-i-Noor brooch */}
      <path d="M 120 410 C 160 430 240 430 280 410" stroke="#d0c8b8" strokeWidth={6} fill="none" />
      <path d="M 270 420 L 150 610" stroke="#3a5aa8" strokeWidth={26} strokeLinecap="round" />
      <path d="M 192 444 L 184 458 L 192 476 L 208 476 L 216 458 L 208 444 Z" fill="#eef6fa" stroke={INK} strokeWidth={2.5} />
      <path d="M 184 458 H 216 M 192 444 L 200 476 L 208 444" stroke="#a8c4d4" strokeWidth={1.5} />
      <Arms color={SKIN} skin={SKIN} wave={wave} step={step} aL={aL} aR={aR} hold={hold} slim />
      <path d="M 116 470 C 112 490 120 510 132 516 M 284 470 C 288 490 280 510 268 516" stroke="#f6f2ea" strokeWidth={22} strokeLinecap="round" />
      {/* hair parted in the middle, drawn back into a bun */}
      <path d="M 116 260 C 104 170 146 118 200 116 C 254 118 296 170 284 260 C 276 210 256 180 200 176 C 144 180 124 210 116 260 Z" fill="#5a3a22" stroke={INK} strokeWidth={5} />
      <Head skin={SKIN} shade={SHADE} face="soft" browC="#5a3a22" browW={5} iris="#4a6a9a" open={open} look={look} talk={talk} mood={mood} lid={0.45} eyeRx={14} nose={{ long: 0, w: 0.9 }} earDx={86} lips="#c06a6a" />
            <path d="M 118 250 C 110 172 150 128 200 126 C 250 128 290 172 282 250 C 274 214 244 198 204 196 L 200 182 L 196 196 C 156 198 126 214 118 250 Z" fill="#5a3a22" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 150 150 C 170 140 186 138 196 140 M 250 150 C 230 140 214 138 204 140" stroke="#7a5638" strokeWidth={3} fill="none" />
      {/* the braided loops over the ears */}
      {[114, 286].map((x) => <ellipse key={x} cx={x} cy={270} rx={18} ry={30} fill="#5a3a22" stroke={INK} strokeWidth={4} />)}
      {/* a small diamond circlet */}
      <path d="M 150 166 C 170 150 230 150 250 166 L 244 140 L 226 156 L 200 128 L 174 156 L 156 140 Z" fill="#e8ecf0" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    </Box>
  );
};

// Nader's arms for lifting the turban off his head (the rig arms are too short to reach it): k = 0 hanging, 1 hands at
// the turban's brim, 2 hands together at the chest (holding it). Returns the hands' mid-point via liftHands().
const LK: [number, number, number, number][] = [[88, 545, 88, 618], [34, 372, 138, 236], [88, 560, 160, 576]];
const lk = (k: number) => { const i = Math.min(1, Math.floor(k)), f = Math.min(1, k - i); const A = LK[i], B = LK[i + 1]; return A.map((v, j) => v + (B[j] - v) * f) as [number, number, number, number]; };
export const liftHandY = (k: number) => lk(k)[3];
export const LiftArms: React.FC<{ k: number; height?: number; color?: string; skin?: string; cuff?: string }> = ({ k, height = 800, color = "#b8262a", skin = "#d0a07a", cuff = GOLD }) => {
  const [ex, ey, hx, hy] = lk(k);
  return (
    <Box height={height}>
      {[1, -1].map((d) => {
        const sx = d > 0 ? 104 : 296, X = (x: number) => (d > 0 ? x : 400 - x);
        const path = `M ${sx} 470 L ${X(ex)} ${ey} L ${X(hx)} ${hy}`;
        return (
          <g key={d}>
            <path d={path} stroke={color} strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d={path} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.45} />
            <circle cx={X(hx)} cy={hy} r={13} fill={skin} stroke={INK} strokeWidth={4} />
            <path d={`M ${X(ex) + (X(hx) - X(ex)) * 0.86 - 9} ${ey + (hy - ey) * 0.86} h 18`} stroke={cuff} strokeWidth={6} />
          </g>
        );
      })}
    </Box>
  );
};
