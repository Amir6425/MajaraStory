import React from "react";
import { Arms } from "./SyriaCast";
import { Base, Box, cl, Dagger, Feet, GOLD, Head, Helmet, INK, LINE, Mood, Robe, Turban } from "./HashashinCast";

// Cast for "who did the Hashashin assassinate?" (V23). Same 400x800 rig and style as HashashinCast (V14), which already
// has Hassan, Nizam, the dervish Fidai, Hulagu and the Mongol soldier. No portraits from life exist; looks follow the
// period's own conventions (dynastic colours, dress) rather than any likeness.
//   FakhrMulk  — Fakhr al-Mulk, Nizam's eldest son, vizier at Nishapur (killed c. 1106): middle-aged, a dark beard
//                with grey, a white turban, a green robe with gold bands (his father's look, younger).
//   Amir       — al-Amir, Fatimid caliph of Egypt (killed 1130, aged 34): white was the Fatimid colour; a white robe
//                with gold tiraz, a tall white turban with the great jewel at the front; `parasol` = the caliph's
//                ceremonial parasol (mizalla) carried over him in processions.
//   Mustarshid — al-Mustarshid, Abbasid caliph (killed 1135): black was the Abbasid colour; a black turban and robe
//                with gold tiraz, a full dark beard; `captive` = no gold, rope-tied hands are not shown, just worn look.
//   Saladin    — Salah al-Din (attempt of 1176): a lean face, short black beard, a steel helmet with the turban
//                wound round it (the "iron cap" that saved him), mail, the yellow Ayyubid coat, a sword.
//   Conrad     — Conrad of Montferrat, king-elect of Jerusalem (killed 1192): jaw-length brown hair, a short beard, a
//                thin gold circlet, the Montferrat colours (white with a red chief), a blue mantle; `letter`.
//   Edward     — the Lord Edward of England (wounded at Acre, 1272): tall, fair wavy hair, a short light beard, a red
//                surcoat with the three gold lions over mail; `wounded` = a bandaged forearm.
//   FidaiX     — the fida'i in his disguises: `kind` "petitioner" (a poor man with a petition), "soldier" (a soldier
//                of Saladin's army), "monk" (a Christian monk, hood up, cross; Conrad's killers). `dagger` shows it.

const Circlet: React.FC = () => (
  <g>
    <path d="M 118 168 C 160 180 240 180 282 168 L 284 186 C 240 198 160 198 116 186 Z" fill={GOLD} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
    {[140, 170, 200, 230, 260].map((x, i) => <path key={x} d={`M ${x - 8} ${176 + (i % 4 ? 0 : 2)} L ${x} ${i % 2 ? 160 : 152} L ${x + 8} ${176}`} fill={GOLD} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />)}
    <circle cx={200} cy={183} r={6} fill="#b81c22" stroke={INK} strokeWidth={2} />
  </g>
);
// European hair: the back mass (behind the face) and the fringe on top.
const HairBack: React.FC<{ c: string; len?: number }> = ({ c, len = 0 }) => (
  <path d={`M 110 250 C 100 170 140 116 200 114 C 260 116 300 170 290 250 C 296 300 296 ${330 + len} 284 ${350 + len} C 270 ${330 + len} 266 300 262 270 L 138 270 C 134 300 130 ${330 + len} 116 ${350 + len} C 104 ${330 + len} 104 300 110 250 Z`} fill={c} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
);
const HairTop: React.FC<{ c: string; d: string; wavy?: boolean }> = ({ c, d, wavy }) => (
  <g>
    <path d={`M 112 236 C 104 160 146 118 200 116 C 254 118 296 160 288 236 C 270 ${wavy ? 196 : 206} 252 ${wavy ? 176 : 190} 228 186 C ${wavy ? 216 : 214} ${wavy ? 200 : 194} 190 196 174 188 C 156 ${wavy ? 182 : 192} 128 ${wavy ? 196 : 208} 112 236 Z`} fill={c} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
    <path d={wavy ? "M 140 160 C 160 150 176 156 186 170 M 212 150 C 232 144 252 154 262 172 M 170 136 C 186 130 204 132 214 140" : "M 150 150 C 172 140 196 140 214 148 M 226 140 C 246 142 262 154 270 172"} stroke={d} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.8} />
  </g>
);
const Sword: React.FC<{ x?: number; y?: number; r?: number }> = ({ x = 104, y = 586, r = 8 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <path d="M -6 10 C -10 60 -8 110 -2 150 L 6 150 C 10 110 10 60 6 10 Z" fill="#3a2a1c" stroke={INK} strokeWidth={3} />
    <path d="M -22 4 H 22" stroke={GOLD} strokeWidth={8} strokeLinecap="round" />
    <rect x={-5} y={-30} width={10} height={32} rx={4} fill="#4a2e1a" stroke={INK} strokeWidth={2.5} />
    <circle cx={0} cy={-34} r={7} fill={GOLD} stroke={INK} strokeWidth={2.5} />
  </g>
);
const Paper: React.FC<{ x: number; y: number; r?: number; seal?: boolean }> = ({ x, y, r = -14, seal }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <path d="M -24 -40 L 22 -44 L 26 22 L -20 26 Z" fill="#f2e6c4" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    {[-28, -16, -4, 8].map((yy) => <path key={yy} d={`M -14 ${yy} L 14 ${yy - 2}`} stroke="#8a7a5a" strokeWidth={2.5} />)}
    {seal && <circle cx={4} cy={18} r={7} fill="#a8222a" stroke={INK} strokeWidth={2} />}
  </g>
);
const Mail: React.FC<{ y0?: number; y1?: number }> = ({ y0 = 410, y1 = 560 }) => (
  <g>
    <path d={`M 116 ${y0 + 10} C 160 ${y0 - 6} 240 ${y0 - 6} 284 ${y0 + 10} L 294 ${y1} C 230 ${y1 + 12} 170 ${y1 + 12} 106 ${y1} Z`} fill="#8a8c90" stroke={INK} strokeWidth={4} />
    {Array.from({ length: Math.floor((y1 - y0) / 26) * 8 }, (_, i) => <circle key={i} cx={126 + (i % 8) * 21} cy={y0 + 26 + Math.floor(i / 8) * 26} r={6} fill="none" stroke="#5a5c60" strokeWidth={2.5} />)}
  </g>
);

// Fakhr al-Mulk -----------------------------------------------------------------------------------------------------------
export const FakhrMulk: React.FC<Base & { mood?: Mood }> = ({ mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#deb692", SHADE = "#b48e6e", ROBE_C = "#2f5a3e";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Feet c="#5a2a1a" />
      <Robe c={ROBE_C} d="#1c3a26" trim={GOLD} sash="#e8dcc0" tiraz />
      <Arms color={ROBE_C} skin={SKIN} wave={wave} cuff={GOLD} />
      <Head skin={SKIN} shade={SHADE} face="round" beard="full" beardC="#2a221c" streak="#9a948c" browC="#2a221c" browW={9} iris="#3a2a1e" open={open * 0.9} look={look} talk={talk} mood={mood} lid={0.5} wrinkles={0.4} nose={{ long: 5, w: 1.3 }} tash="full" earDx={94} />
      <Turban c="#f6f3ea" fold="#d4cebe" s={1.1} y={-2} tall={12} />
    </Box>
  );
};

// al-Amir, Fatimid caliph ----------------------------------------------------------------------------------------------------
export const Amir: React.FC<Base & { mood?: Mood; parasol?: boolean }> = ({ mood = "neutral", parasol, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#dcb08a", SHADE = "#b08a68";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      {parasol && <g>
        <path d="M 346 760 L 346 -40" stroke="#8a6a2a" strokeWidth={8} strokeLinecap="round" />
        <path d="M 40 10 C 90 -90 310 -110 380 -40 C 400 -20 410 0 412 14 C 380 2 350 4 330 14 C 300 2 266 0 240 12 C 210 0 176 0 146 12 C 116 0 76 0 40 10 Z" fill="#f4ecd4" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d="M 40 10 C 76 0 116 0 146 12 C 176 0 210 0 240 12 C 266 0 300 2 330 14 C 350 4 380 2 412 14" stroke={GOLD} strokeWidth={7} fill="none" />
        <path d="M 226 -84 C 200 -40 160 -10 146 12 M 226 -84 C 236 -40 240 -10 240 12 M 226 -84 C 280 -50 316 -20 330 14" stroke="#d8c8a0" strokeWidth={3} fill="none" />
        {[40, 146, 240, 330, 412].map((x) => <path key={x} d={`M ${x} 12 l 0 18`} stroke={GOLD} strokeWidth={4} strokeLinecap="round" />)}
        <circle cx={226} cy={-88} r={10} fill={GOLD} stroke={INK} strokeWidth={3} />
      </g>}
      <Feet c="#d8b048" />
      <Robe c="#f4efe2" d="#c8bea8" trim={GOLD} sash={GOLD} tiraz />
      <path d="M 96 520 C 160 532 240 532 304 520" stroke={GOLD} strokeWidth={5} fill="none" strokeDasharray="12 8" />
      <Arms color="#f4efe2" skin={SKIN} wave={wave} cuff={GOLD} />
      <Head skin={SKIN} shade={SHADE} face="round" beard="short" beardC="#1e1814" browC="#1e1814" browW={8} iris="#24160e" open={open * 0.9} look={look} talk={talk} mood={mood} lid={0.45} nose={{ long: 4, w: 1.1, hook: 1 }} tash="full" earDx={94} />
      <Turban c="#fbf8f0" fold="#d8d0bc" s={1.18} y={-8} tall={30} tail="#fbf8f0" />
      {/* the great jewel on the turban (al-yatima, "the orphan" pearl, set with gold) */}
      <path d="M 200 108 L 222 140 L 200 172 L 178 140 Z" fill={GOLD} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <ellipse cx={200} cy={140} rx={11} ry={14} fill="#f4f0ff" stroke={INK} strokeWidth={2.5} />
      <path d="M 196 132 q 4 -4 8 0" stroke="#fff" strokeWidth={2.5} fill="none" />
    </Box>
  );
};

// al-Mustarshid, Abbasid caliph -------------------------------------------------------------------------------------------
export const Mustarshid: React.FC<Base & { mood?: Mood; captive?: boolean }> = ({ mood = "stern", captive, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#e0b892", SHADE = "#b89070", BLACK = "#1e1c22";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Feet c="#1a1410" />
      <Robe c={BLACK} d="#0c0b0e" trim={captive ? undefined : GOLD} sash={captive ? "#3a3430" : GOLD} tiraz={!captive} />
      <Arms color={BLACK} skin={SKIN} wave={wave} cuff={captive ? undefined : GOLD} />
      <Head skin={SKIN} shade={SHADE} face="round" beard="full" beardC="#2a1e16" browC="#2a1e16" browW={9} iris="#2a1a10" open={open * (captive ? 0.75 : 0.9)} look={look} talk={talk} mood={mood} lid={captive ? 0.9 : 0.5} bags={captive} wrinkles={captive ? 0.6 : 0.3} nose={{ long: 6, w: 1.2, hook: 1 }} tash="full" earDx={94} />
      <Turban c={BLACK} fold="#3e3a44" s={1.14} y={-4} tall={16} tail={captive ? undefined : BLACK} />
      {!captive && <path d="M 112 196 C 160 214 240 214 288 196" stroke={GOLD} strokeWidth={5} fill="none" />}
    </Box>
  );
};

// Saladin ------------------------------------------------------------------------------------------------------------------
export const Saladin: React.FC<Base & { mood?: Mood; sword?: boolean; cut?: boolean }> = ({ mood = "stern", sword = true, cut, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#d6a882", SHADE = "#aa8262", COAT = "#d8a830";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Feet c="#3a2a1c" />
      <Robe c={COAT} d="#9a7418" trim="#7a2a1a" sash="#5a2a1a" />
      <Mail y0={404} y1={500} />
      {sword && <Sword />}
      <Arms color="#8a8c90" skin={SKIN} wave={wave} cuff={COAT} />
      <Head skin={SKIN} shade={SHADE} face="lean" beard="short" beardC="#16110e" browC="#16110e" browW={9} iris="#1e140c" open={open * 0.9} look={look} talk={talk} mood={mood} lid={0.55} hollow nose={{ long: 6, w: 1, hook: 2 }} tash="full" earDx={88} />
      {cut && <path d="M 252 300 l 18 26" stroke="#a8222a" strokeWidth={5} strokeLinecap="round" />}
      {/* the steel cap with the turban wound round its base */}
      <path d="M 116 200 C 118 140 156 86 200 70 C 244 86 282 140 284 200 Z" fill="#a4a8ae" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 200 70 L 200 196" stroke="#74787e" strokeWidth={4} />
      <path d="M 160 108 C 148 134 140 164 138 196" stroke="#e2e6ea" strokeWidth={6} opacity={0.6} fill="none" strokeLinecap="round" />
      <circle cx={200} cy={66} r={8} fill={GOLD} stroke={INK} strokeWidth={3} />
      <path d="M 100 222 C 96 180 140 168 200 168 C 260 168 304 180 300 222 C 252 238 148 238 100 222 Z" fill="#f2eee4" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 108 204 C 150 186 250 186 292 204 M 112 218 C 160 200 230 196 290 214" stroke="#cfc8b8" strokeWidth={4} fill="none" strokeLinecap="round" />
    </Box>
  );
};

// Conrad of Montferrat ----------------------------------------------------------------------------------------------------
export const Conrad: React.FC<Base & { mood?: Mood; letter?: boolean }> = ({ mood = "neutral", letter, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#ecc6a6", SHADE = "#c49e80", HAIR = "#5a3a22";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Feet c="#2a1e16" />
      <Robe c="#f2f0ea" d="#c8c4ba" sash="#6a4a22" open="#2a3e74" />
      {/* the red chief of the Montferrat arms across the chest */}
      <path d="M 166 404 C 186 412 214 412 234 404 L 236 488 C 212 494 188 494 164 488 Z" fill="#b81c22" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 158 400 C 180 420 220 420 242 400" fill="none" stroke={GOLD} strokeWidth={6} />
      <circle cx={200} cy={414} r={9} fill={GOLD} stroke={INK} strokeWidth={2.5} />
      {letter && <Paper x={312} y={590} seal />}
      <Arms color="#2a3e74" skin={SKIN} wave={wave} cuff={GOLD} />
      <Head skin={SKIN} shade={SHADE} face="lean" beard="short" beardC={HAIR} browC={HAIR} browW={8} iris="#3a5a7a" open={open} look={look} talk={talk} mood={mood} lid={0.35} nose={{ long: 6, w: 1 }} tash="full" earDx={88} hair={<HairBack c={HAIR} len={10} />} />
      <HairTop c={HAIR} d="#3a2414" />
      <Circlet />
    </Box>
  );
};

// the Lord Edward ----------------------------------------------------------------------------------------------------------
const Lion: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={GOLD} stroke={INK} strokeWidth={1.8} strokeLinejoin="round">
    <path d="M -24 4 C -20 -6 -6 -8 6 -6 L 12 -14 C 16 -18 24 -16 24 -10 C 26 -4 22 0 18 0 L 16 8 L 10 8 L 8 2 L -10 2 L -12 8 L -18 8 L -18 2 C -22 4 -26 0 -30 -8 C -28 -2 -26 2 -24 4 Z" />
  </g>
);
export const Edward: React.FC<Base & { mood?: Mood; wounded?: boolean; sword?: boolean }> = ({ mood = "stern", wounded, sword = true, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = "#f0caa8", SHADE = "#c8a084", HAIR = "#c8a060";
  const open = 10 * (1 - cl(blink));
  return (
    <Box height={height}>
      <Feet c="#2a1e16" />
      <Robe c="#b81c22" d="#7a1014" sash="#3a2a1c" />
      {/* mail at the neck and the hem showing under the surcoat */}
      <path d="M 150 400 C 170 416 230 416 250 400 L 246 380 L 154 380 Z" fill="#8a8c90" stroke={INK} strokeWidth={3.5} />
      <Lion x={204} y={450} s={1.4} /><Lion x={204} y={500} s={1.4} /><Lion x={204} y={634} s={1.4} />
      {sword && <Sword x={100} y={590} r={6} />}
      <Arms color="#8a8c90" skin={SKIN} wave={wave} />
      {wounded && <g><path d="M 296 560 C 310 560 322 566 324 578 L 320 606 C 306 608 294 602 292 592 Z" fill="#f4f0e6" stroke={INK} strokeWidth={3} /><circle cx={308} cy={584} r={7} fill="#a8222a" opacity={0.85} /></g>}
      <Head skin={SKIN} shade={SHADE} face="lean" beard="young" beardC={HAIR} browC="#a8804a" browW={8} iris="#4a6a8a" open={open} look={look} talk={talk} mood={mood} lid={0.4} nose={{ long: 8, w: 0.95 }} tash="full" earDx={88} hair={<HairBack c={HAIR} len={4} />} />
      <HairTop c={HAIR} d="#9a7840" wavy />
    </Box>
  );
};

// the fida'i in disguise -------------------------------------------------------------------------------------------------
export const FidaiX: React.FC<Base & { kind: "petitioner" | "soldier" | "monk"; mood?: Mood; dagger?: boolean; seed?: number }> = ({ kind, mood = "stern", dagger = false, seed = 0, blink = 0, talk = 0, look = 0, wave = 0, height = 800 }) => {
  const SKIN = ["#cf9e78", "#d8aa84", "#c49068"][seed % 3], SHADE = "#a07858";
  const open = 10 * (1 - cl(blink));
  const robe = kind === "petitioner" ? "#8e8676" : kind === "soldier" ? "#8a4a24" : "#4a3626";
  const sleeve = kind === "soldier" ? "#8a8c90" : robe;
  const hood = kind === "monk" ? <path d="M 96 300 C 80 190 126 106 200 102 C 274 106 320 190 304 300 C 300 340 286 380 262 400 L 138 400 C 114 380 100 340 96 300 Z" fill={robe} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" /> : undefined;
  return (
    <Box height={height}>
      <Feet c={kind === "monk" ? "#3a2a1c" : "#4a3424"} />
      {kind === "petitioner" && <Robe c={robe} d="#5e584c" patch sash="#5e584c" />}
      {kind === "soldier" && <><Robe c={robe} d="#5a2e14" sash="#2a1e16" /><Mail y0={404} y1={520} /></>}
      {kind === "monk" && <g>
        <Robe c={robe} d="#2e2218" />
        <path d="M 96 560 C 160 572 240 572 304 560" stroke="#e8dcc0" strokeWidth={7} fill="none" />
        <path d="M 236 566 C 240 600 238 640 232 680 M 248 566 C 256 606 256 646 252 690" stroke="#e8dcc0" strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d="M 200 410 L 200 470" stroke="#3a2414" strokeWidth={3} />
        <g fill="#8a5a2a" stroke={INK} strokeWidth={2.5}><rect x={194} y={466} width={12} height={46} rx={2} /><rect x={182} y={478} width={36} height={11} rx={2} /></g>
      </g>}
      {kind === "petitioner" && <Paper x={310} y={596} />}
      <Arms color={sleeve} skin={SKIN} wave={wave} slim={kind !== "soldier"} />
      {dagger && <g transform={`rotate(${wave * 150} 112 470)`}><Dagger x={96} y={616} r={-12} s={1.1} /></g>}
      <Head skin={SKIN} shade={SHADE} face="lean" beard={kind === "monk" ? "young" : "short"} beardC="#1c1612" browC="#1c1612" browW={9} iris="#1e140c" open={open} look={look} talk={talk} mood={mood} lid={0.45} nose={{ long: 2, w: 1 }} tash={kind === "monk" ? undefined : "full"} hair={hood} />
      {kind === "petitioner" && <Turban c="#b8b0a0" fold="#8e8676" s={0.86} y={14} />}
      {kind === "soldier" && <Helmet />}
      {kind === "monk" && <path d="M 112 232 C 112 160 150 122 200 120 C 250 122 288 160 288 232 C 268 196 240 180 200 180 C 160 180 132 196 112 232 Z" fill={robe} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />}
    </Box>
  );
};
