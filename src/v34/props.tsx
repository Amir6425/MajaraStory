import React from "react";
import { FONT_NUM } from "../fonts";
import { Arms, Brow, Eyes, Legs, Mouth, Suit } from "../characters/SyriaCast";
import { Box, Ears, Neck } from "../characters/BagramCast";
import { MekEmblem } from "../v17/props";

// Set pieces and the one new character for V34 (long Mojahedin film, 1920x1080).
export const INK = "#1d1512";
const clamp = (v: number) => Math.min(1, Math.max(0, v));
export const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// Prince Turki al-Faisal at the 2016 rally: a long face, bald crown with short grey sides, grey goatee, dark suit.
export const Prince: React.FC<{ blink?: number; talk?: number; look?: number; wave?: number; height?: number; mood?: "neutral" | "smile" | "stern" }> = ({ blink = 0, talk = 0, look = 0, wave = 0, height = 800, mood = "neutral" }) => {
  const SKIN = "#cf9f78", SHADE = "#a97c58", GREY = "#b9b4ae";
  return (
    <Box height={height}>
      <Legs color="#1c1f2a" />
      <Suit jacket="#242a3a" lapel="#1b2030" tie="#1f6b45" pin />
      <Arms color="#242a3a" skin={SKIN} wave={wave} cuff="#f4f4f0" />
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={92} y={270} />
      <path d="M 200 104 C 262 104 292 158 291 238 C 290 306 280 350 262 378 C 246 404 224 418 200 418 C 176 418 154 404 138 378 C 120 350 110 306 109 238 C 108 158 138 104 200 104 Z" fill={SKIN} stroke={INK} strokeWidth={6} />
      <path d="M 110 262 C 98 214 104 170 128 144 C 122 176 122 204 126 226 L 124 268 Z M 290 262 C 302 214 296 170 272 144 C 278 176 278 204 274 226 L 276 268 Z" fill={GREY} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 164 126 Q 196 112 232 124" stroke="#fff" strokeWidth={9} opacity={0.28} fill="none" strokeLinecap="round" />
      <path d="M 160 186 Q 200 178 240 186 M 168 204 Q 200 197 232 204" stroke={SHADE} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Brow color="#6a625c" y={234} dx={40} w={8} tilt={mood === "stern" ? 5 : 0} len={25} arch={6} />
      <Eyes open={10 * (1 - clamp(blink))} px={look * 4} iris="#2a1a10" y={262} dx={40} rx={13} bags mood={mood} />
      <path d="M 196 262 C 196 290 186 306 178 322 C 184 340 216 340 222 322 C 214 306 204 290 204 262" fill={SKIN} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
      <path d="M 148 332 Q 138 356 152 378 M 252 332 Q 262 356 248 378" stroke={SHADE} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <path d="M 164 352 C 176 340 224 340 236 352 C 244 374 240 412 222 424 C 210 432 190 432 178 424 C 160 412 156 374 164 352 Z" fill={GREY} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 180 408 v 12 M 194 412 v 14 M 208 412 v 14 M 221 406 v 11" stroke="#8d8780" strokeWidth={3} strokeLinecap="round" />
      <Mouth m={clamp(talk)} y={370} w={17} mood={mood} />
    </Box>
  );
};

// people seen from behind in the hall, some with small flags or a raised hand
export const Crowd: React.FC<{ y: number; n: number; s: number; t: number; seed?: number; dark?: number; flags?: boolean; x0?: number; x1?: number }> = ({ y, n, s, t, seed = 0, dark = 0, flags, x0 = -80, x1 = 2000 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const r = rnd(i + seed * 31), x = x0 + ((x1 - x0) * (i + 0.2 + r * 0.5)) / n, b = Math.sin(t * (2 + r) + i * 1.7) * 4 * s;
      const scarf = i % 3 !== 1, c = scarf ? ["#a92a34", "#8d74ad", "#d8c9a4", "#3f6f8f"][(i + seed) % 4] : ["#2a201b", "#4a3a30", "#6d655f"][i % 3];
      const coat = ["#39404f", "#544a42", "#2f4a44", "#5c3b40", "#434343"][(i * 2 + seed) % 5];
      return (
        <g key={i} transform={`translate(${x} ${y + b + r * 20 * s}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
          {flags && i % 4 === 1 && <g transform={`translate(66 -110) rotate(${Math.sin(t * 5 + i) * 12})`}><path d="M 0 70 V -120" strokeWidth={7} /><path d={`M 0 -120 Q 40 ${-130 + Math.sin(t * 7 + i) * 10} 96 -118 V -56 Q 40 ${-66 + Math.sin(t * 7 + i) * 10} 0 -58 Z`} fill="#fbfaf6" /><g stroke="none"><MekEmblem x={48} y={-89} s={0.13} /></g></g>}
          <path d="M -88 190 C -92 60 -56 26 0 26 C 56 26 92 60 88 190 Z" fill={coat} />
          {scarf ? <path d="M 0 -92 C 56 -92 66 -40 60 6 C 58 36 66 54 74 68 H -74 C -66 54 -58 36 -60 6 C -66 -40 -56 -92 0 -92 Z" fill={c} />
            : <g><circle cx={-54} cy={-18} r={11} fill="#c99c78" /><circle cx={54} cy={-18} r={11} fill="#c99c78" /><path d="M -24 20 h 48 v 24 h -48 Z" fill="#b98c6a" /><path d="M 0 -88 C 48 -88 58 -44 52 -4 C 46 24 24 32 0 32 C -24 32 -46 24 -52 -4 C -58 -44 -48 -88 0 -88 Z" fill={c} /></g>}
          {dark > 0 && <path d="M -100 200 V -110 H 100 V 200 Z" fill="#0b1026" opacity={0} />}
        </g>
      );
    })}
    {dark > 0 && <rect x={-200} y={y - 130 * s} width={2400} height={700} fill="#0a0e22" opacity={dark} />}
  </g>
);

export const Podium: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <path d="M -40 -330 Q -52 -396 -14 -418 M 40 -330 Q 52 -396 14 -418" fill="none" strokeWidth={8} />
    <ellipse cx={-10} cy={-424} rx={17} ry={12} fill="#2b2b2b" transform="rotate(-24 -10 -424)" /><ellipse cx={12} cy={-424} rx={17} ry={12} fill="#2b2b2b" transform="rotate(24 12 -424)" />
    <path d="M -150 -330 H 150 L 134 -286 H -134 Z" fill="#8c5a34" /><path d="M -126 -286 H 126 L 108 0 H -108 Z" fill="#a66d40" /><path d="M -96 -262 H 96 L 84 -30 H -84 Z" fill="#935d35" strokeWidth={4} />
    <circle cx={0} cy={-150} r={62} fill="#fbfaf6" /><g stroke="none"><MekEmblem x={0} y={-153} s={0.25} /></g>
  </g>
);

export const Beam: React.FC<{ x: number; a: number; o?: number; c?: string; len?: number; id: string }> = ({ x, a, o = 0.3, c = "#fff2c4", len = 1100, id }) => (
  <g transform={`translate(${x} -20) rotate(${a})`} opacity={o}><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c} /><stop offset="1" stopColor={c} stopOpacity={0} /></linearGradient></defs><path d={`M -16 0 L -190 ${len} H 190 L 16 0 Z`} fill={`url(#${id})`} /></g>
);

// desert-coloured tank of the camp in Iraq, faces +x
export const Tank: React.FC<{ x: number; y: number; s?: number; t: number; roll: number }> = ({ x, y, s = 1, t, roll }) => { const b = Math.sin(t * 12 + x * 0) * 2; return (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <ellipse cx={0} cy={30} rx={260} ry={20} fill="#000" opacity={0.22} stroke="none" />
    <path d="M -200 -14 Q -208 -56 -170 -62 H 176 Q 214 -56 204 -14 Q 190 26 156 28 H -156 Q -190 26 -200 -14 Z" fill="#3b3524" />
    <path d="M -196 -16 Q -204 -54 -168 -58 H 174 Q 208 -54 198 -16 Q 186 20 154 22 H -154 Q -186 20 -196 -16 Z" fill="none" stroke="#7b7050" strokeWidth={9} strokeDasharray="14 8" strokeDashoffset={-(roll / s) % 22} />
    {Array.from({ length: 5 }, (_, i) => <g key={i} transform={`translate(${-126 + i * 64} -14) rotate(${(roll / s / 27) * 57.3})`}><circle r={27} fill="#8b7d55" /><path d="M -22 0 H 22 M 0 -22 V 22" strokeWidth={4} /></g>)}
    <g transform={`translate(0 ${b})`}>
      <path d="M -214 -62 L -180 -102 H 160 L 222 -62 Z" fill="#a8986a" />
      <path d="M 70 -142 H 330 V -124 H 70 Z" fill="#96875b" /><rect x={312} y={-148} width={34} height={30} rx={5} fill="#7b6e48" />
      <path d="M -104 -102 C -100 -166 -50 -182 6 -182 C 66 -182 104 -154 108 -102 Z" fill="#b8a878" /><path d="M -46 -180 h 66 v -14 h -66 Z" fill="#96875b" />
      <path d="M -60 -190 V -320" strokeWidth={6} /><path d={`M -60 -320 Q -110 ${-332 + Math.sin(t * 7) * 9} -176 ${-318 + Math.sin(t * 7 + 1) * 8} V ${-246 + Math.sin(t * 7 + 1) * 8} Q -110 ${-260 + Math.sin(t * 7) * 9} -60 -248 Z`} fill="#fbfaf6" /><g stroke="none"><MekEmblem x={-116} y={-286 + Math.sin(t * 7) * 6} s={0.15} /></g>
    </g>
  </g>); };

export const Txt: React.FC<{ x: number; y: number; s: number; fill?: string; children: React.ReactNode; o?: number }> = ({ x, y, s, fill = INK, children, o = 1 }) => <text x={x} y={y} fontFamily={FONT_NUM} fontSize={s} fill={fill} textAnchor="middle" direction="rtl" opacity={o}>{children}</text>;
