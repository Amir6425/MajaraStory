import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { Saddam } from "../characters/Saddam";
import { Comrade, Fighter, Maryam, Rajavi } from "../characters/MojahedinCast";
import { Girl } from "../characters/TalibanCast";
import { INK, Smoke, Crowd, Flames, Eiffel } from "../v07/props";
import { EuropeMap, MapArrow, MapPin } from "../v07/props";
import { euXY } from "../v07/europe";
import { GeoMap, geo } from "../v02/props";
import { T55 } from "../v15/props";
import { Podium } from "../v16/props";
import { F16 } from "../v10/props";
import { PoliceCar } from "../v04/props";
import { TV } from "../v03/props";
import { AlbaniaHills, Barracks, CampGate, Doc, Fence, Heart, IraqFlag, MekEmblem, MekFlag, OldTehran, Placard, Radio } from "../v17/props";
import {
  At, Badge, Bubble, Cam, Candle, Chip, Clouds, Counter, Crop, DateTag, DaySky, Desert, Film, Flash, Framed, Hills, Lamp, Minaret,
  Moon, NameCard, NamePlate, NightSkyB, Puppeteer, Rays, Sepia, Shadow, Sky, Skyline, Stamp, Stage, Sun, Txt, Vignette, Walker,
  XMark, YearCard, shake,
} from "../v17/Video";
import { AUDIO_LEN, LINES, WORDS } from "./words";

// Video 21 — Maryam Rajavi, the leader of the MEK today. Persian narration (Peyman), Iranian years in the Persian calendar.
// 1080x1920, 30 fps. Times are seconds of public/vo21/narration.mp3; word i starts at WORDS[i][0]; LINES[k] = first word
// of line k. One scene per line. Vehicles and aircraft always move nose first. The caption band (y 1490–1670) stays clear.
const W = 1080, H = 1920;
const FPS = 30;
export const V21_FRAMES = Math.round((AUDIO_LEN + 0.3) * FPS);
const fr = (t: number) => Math.min(V21_FRAMES, Math.round(t * FPS));
const wn = (i: number) => WORDS[i][0];
const cutN = (n: number) => (n === 0 ? 0 : Math.max(WORDS[n - 1][1] + 0.05, WORDS[n][0] - 0.03));
const cl = (k: number) => (k >= LINES.length ? V21_FRAMES / FPS : cutN(LINES[k]));
const SceneStart = React.createContext(0);
const useT = () => React.useContext(SceneStart) + useCurrentFrame() / FPS;
const ease = Easing.bezier(0.45, 0, 0.25, 1);
const lerp = (t: number, a: number, b: number, v0: number, v1: number) =>
  interpolate(t, [a, Math.max(b, a + 0.05)], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
const lin = (t: number, a: number, b: number, v0: number, v1: number) =>
  interpolate(t, [a, Math.max(b, a + 0.05)], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
const pop = (t: number, a: number, d = 0.35) => interpolate(t, [a, a + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.back(1.8)) });
const fade = (t: number, a: number, b: number) => lin(t, a, b, 0, 1);
const blinkAt = (t: number, seed = 0) => { const k = (t * 30 + seed * 37) % 110; return k < 5 ? 1 - Math.abs(k - 2.5) / 2.5 : 0; };
const talkAt = (t: number) => (Math.sin(t * 19) + 1) / 2 * (0.6 + 0.4 * Math.sin(t * 7.3));

// ── props drawn for this video ─────────────────────────────────────────────────────────────────────────────────
// an explosion: fireball, sparks, smoke
const Boom: React.FC<{ x: number; y: number; t: number; at: number; s?: number }> = ({ x, y, t, at, s = 1 }) => {
  if (t < at) return null;
  const u = t - at;
  const f = Math.min(1, u / 0.25), out = Math.max(0, 1 - (u - 0.4) / 1.2);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Smoke x={0} y={-60} t={t + at * 3} s={0.7 + u * 0.15} color="#2a2420" o={Math.min(0.6, u * 1.2)} />
      {out > 0 && <g opacity={out}>
        <circle r={160 * f} fill="#ff8a1a" opacity={0.5} />
        <path d={Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2, r = (i % 2 ? 90 : 170) * f; return `${i ? "L" : "M"} ${Math.cos(a) * r} ${Math.sin(a) * r * 0.85 - 40 * f}`; }).join(" ") + " Z"} fill="#ffcc33" stroke="#ff6a10" strokeWidth={6} />
        <circle r={60 * f} cy={-30 * f} fill="#fff6c8" />
      </g>}
    </g>
  );
};
// a falling bomb (nose down) with a whistle trail
const Bomb: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 -160 V -60" stroke="#fff" strokeWidth={4} opacity={0.35} strokeDasharray="10 10" />
    <path d="M -16 -50 L -26 -76 L 26 -76 L 16 -50 Z" fill="#3a3e38" stroke={INK} strokeWidth={3} />
    <path d="M -16 -50 Q -20 10 0 30 Q 20 10 16 -50 Z" fill="#4a5048" stroke={INK} strokeWidth={4} />
  </g>
);
// Sharif University of Technology in the 1970s: the long concrete faculty block, the entrance gate with its name
const University: React.FC<{ y: number }> = ({ y }) => (
  <g>
    <rect x={60} y={y - 470} width={960} height={470} fill="#d8cdb8" stroke={INK} strokeWidth={6} />
    <rect x={60} y={y - 500} width={960} height={40} fill="#b8aa90" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 4 }, (_, r) => Array.from({ length: 11 }, (_, c) => (
      <rect key={`${r}-${c}`} x={92 + c * 84} y={y - 440 + r * 100} width={52} height={64} fill={(r + c) % 4 ? "#6a8aa0" : "#f4e0a0"} stroke={INK} strokeWidth={3} />
    )))}
    {/* the gate */}
    {[300, 780].map((px) => <rect key={px} x={px - 26} y={y - 300} width={52} height={300} fill="#a89878" stroke={INK} strokeWidth={5} />)}
    <rect x={260} y={y - 330} width={560} height={90} rx={8} fill="#1d2b4a" stroke="#d8b25a" strokeWidth={5} />
    <Txt x={540} y={y - 270} s={50} fill="#f4e6c0">دانشگاه صنعتی شریف</Txt>
    {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M ${120 + i * 170} ${y} v -60 a 34 34 0 1 1 1 0`} fill="#5a7a40" stroke={INK} strokeWidth={3} />)}
  </g>
);
// a 19th-c. French country house with a mansard roof (Auvers-sur-Oise, the MEK's base near Paris)
const FrenchHouse: React.FC<{ x: number; y: number; s?: number; lit?: number }> = ({ x, y, s = 1, lit = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-300} y={-300} width={600} height={300} fill="#e8dcc4" stroke={INK} strokeWidth={6} />
    <path d="M -330 -300 L -270 -430 L 270 -430 L 330 -300 Z" fill="#4a5462" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {[-180, 0, 180].map((dx) => <g key={dx}><rect x={dx - 34} y={-410} width={68} height={80} fill={lit ? "#ffd27a" : "#8aa0b8"} stroke={INK} strokeWidth={4} /><path d={`M ${dx - 44} -410 L ${dx} -450 L ${dx + 44} -410 Z`} fill="#4a5462" stroke={INK} strokeWidth={4} /></g>)}
    {[-200, -80, 80, 200].map((dx) => <g key={dx}><rect x={dx - 34} y={-250} width={68} height={110} fill={lit ? "#ffd27a" : "#8aa0b8"} stroke={INK} strokeWidth={4} /><rect x={dx - 46} y={-250} width={12} height={110} fill="#5a7a5a" stroke={INK} strokeWidth={2} /><rect x={dx + 34} y={-250} width={12} height={110} fill="#5a7a5a" stroke={INK} strokeWidth={2} /></g>)}
    <rect x={-40} y={-120} width={80} height={120} fill="#6a4a2a" stroke={INK} strokeWidth={5} />
    <rect x={-250} y={-470} width={40} height={60} fill="#9a6a4a" stroke={INK} strokeWidth={4} />
    <rect x={210} y={-470} width={40} height={60} fill="#9a6a4a" stroke={INK} strokeWidth={4} />
  </g>
);
// a court house front with columns and the scales over the door
const Court: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -420 -560 L 0 -720 L 420 -560 Z" fill="#e8e0d0" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-420} y={-560} width={840} height={60} fill="#d8d0c0" stroke={INK} strokeWidth={5} />
    {[-340, -200, -60, 60, 200, 340].map((cx) => <g key={cx}><rect x={cx - 30} y={-500} width={60} height={440} fill="#f0e8d8" stroke={INK} strokeWidth={4} />{[0, 1, 2].map((k) => <path key={k} d={`M ${cx - 14 + k * 14} -490 V -70`} stroke={INK} strokeWidth={2} opacity={0.25} />)}</g>)}
    <rect x={-460} y={-60} width={920} height={60} fill="#d8d0c0" stroke={INK} strokeWidth={5} />
    <Txt x={0} y={-600} s={46}>دادگاه</Txt>
  </g>
);
// a smartphone, a globe with wifi arcs (internet), for the banned list
const Mobile: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-48} y={-90} width={96} height={180} rx={16} fill="#1a1a1e" stroke={INK} strokeWidth={5} />
    <rect x={-38} y={-72} width={76} height={136} rx={6} fill="#5aa0e0" />
    <rect x={-30} y={-60} width={26} height={26} rx={6} fill="#ffcc33" /><rect x={4} y={-60} width={26} height={26} rx={6} fill="#e2372b" /><rect x={-30} y={-26} width={26} height={26} rx={6} fill="#4ab070" /><rect x={4} y={-26} width={26} height={26} rx={6} fill="#fff" />
    <circle cx={0} cy={76} r={6} fill="#777" />
  </g>
);
const Globe: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={62} fill="#5aa0e0" stroke={INK} strokeWidth={5} />
    <path d="M -40 -30 Q -10 -50 10 -30 Q 30 -10 0 10 Q -30 20 -40 -30 Z M 10 20 Q 40 10 50 30 Q 30 56 10 40 Z" fill="#6ab06a" stroke={INK} strokeWidth={3} />
    <ellipse rx={62} ry={24} fill="none" stroke={INK} strokeWidth={2} opacity={0.5} /><ellipse rx={24} ry={62} fill="none" stroke={INK} strokeWidth={2} opacity={0.5} />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${-30 - i * 16} ${-82 - i * 14} Q 0 ${-104 - i * 24} ${30 + i * 16} ${-82 - i * 14}`} stroke="#1d2b4a" strokeWidth={8} fill="none" strokeLinecap="round" />)}
  </g>
);
// camera, film camera, microphone (no photo, no video, no speech)
const CameraIcon: React.FC = () => (
  <g><rect x={-62} y={-34} width={124} height={80} rx={12} fill="#3a3a40" stroke={INK} strokeWidth={5} /><rect x={-30} y={-52} width={50} height={22} rx={5} fill="#3a3a40" stroke={INK} strokeWidth={4} /><circle cx={0} cy={6} r={28} fill="#8ab4d8" stroke={INK} strokeWidth={5} /><circle cx={0} cy={6} r={12} fill="#1d2b4a" /></g>
);
const FilmCamIcon: React.FC = () => (
  <g><circle cx={-28} cy={-44} r={24} fill="#3a3a40" stroke={INK} strokeWidth={4} /><circle cx={22} cy={-44} r={24} fill="#3a3a40" stroke={INK} strokeWidth={4} /><rect x={-58} y={-20} width={96} height={64} rx={8} fill="#3a3a40" stroke={INK} strokeWidth={5} /><path d="M 38 -6 L 70 -22 L 70 34 L 38 18 Z" fill="#5a5a60" stroke={INK} strokeWidth={4} /><circle cx={-10} cy={12} r={8} fill="#e2372b" /></g>
);
const MicIcon: React.FC = () => (
  <g><rect x={-24} y={-64} width={48} height={80} rx={24} fill="#5a5a60" stroke={INK} strokeWidth={5} />{[-40, -26, -12].map((yy) => <path key={yy} d={`M -18 ${yy} H 18`} stroke="#2a2a30" strokeWidth={3} />)}<path d="M -40 0 Q -40 44 0 44 Q 40 44 40 0" stroke={INK} strokeWidth={6} fill="none" /><path d="M 0 44 V 66 M -26 66 H 26" stroke={INK} strokeWidth={7} strokeLinecap="round" /></g>
);
// a thought cloud
const Thought: React.FC<{ x: number; y: number; k: number; s?: number; children?: React.ReactNode }> = ({ x, y, k, s = 1, children }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k * s})`}>
    <circle cx={-150} cy={190} r={16} fill="#fff" stroke={INK} strokeWidth={4} />
    <circle cx={-110} cy={140} r={26} fill="#fff" stroke={INK} strokeWidth={4} />
    <path d="M -160 40 C -230 30 -230 -80 -150 -80 C -150 -160 -40 -170 -10 -110 C 30 -170 150 -150 150 -80 C 240 -80 240 40 160 50 C 150 120 40 130 0 90 C -40 130 -160 120 -160 40 Z" fill="#fff" stroke={INK} strokeWidth={6} />
    {children}
  </g>
) : null;
// a big wall portrait poster in a gold frame
const Poster: React.FC<{ x: number; y: number; w: number; children: React.ReactElement<{ height?: number }>; bg?: string }> = ({ x, y, w, children, bg = "#c8b890" }) => {
  const h = w * 1.3;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-w / 2 - 20} y={-h / 2 - 20} width={w + 40} height={h + 40} fill="#b8962a" stroke={INK} strokeWidth={6} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={bg} />
      <Crop x={-w / 2} y={-h / 2} w={w} h={h} vy={50} vh={560}>{children}</Crop>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="none" stroke={INK} strokeWidth={4} />
    </g>
  );
};
// the seated circle of members seen from behind (the daily confession)
const SeatedRow: React.FC<{ y: number }> = ({ y }) => (
  <g>
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i} transform={`translate(${120 + i * 210} ${y + (i % 2) * 30})`}>
        <path d="M -80 60 Q -80 -60 0 -70 Q 80 -60 80 60 Z" fill="#a8986a" stroke={INK} strokeWidth={5} />
        {i % 2 ? <path d="M -56 -80 C -60 -150 60 -150 56 -80 C 50 -40 -50 -40 -56 -80 Z" fill="#7a1e26" stroke={INK} strokeWidth={4} /> : <circle cx={0} cy={-100} r={50} fill="#2a2420" stroke={INK} strokeWidth={4} />}
      </g>
    ))}
  </g>
);

// an old Iranian birth certificate page: wide enough for the full name
const BirthCert: React.FC<{ x: number; y: number; k: number; rot?: number }> = ({ x, y, k, rot = 0 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
    <rect x={-290} y={-290} width={580} height={580} rx={10} fill="#000" opacity={0.25} transform="translate(12 14)" />
    <rect x={-290} y={-290} width={580} height={580} rx={10} fill="#f6efdc" stroke={INK} strokeWidth={6} />
    <rect x={-268} y={-268} width={536} height={536} rx={6} fill="none" stroke="#5a7a5a" strokeWidth={4} strokeDasharray="14 6" />
    <circle cx={0} cy={-200} r={40} fill="#e8dcc0" stroke="#5a7a5a" strokeWidth={4} />
    <path d="M -14 -186 L 0 -222 L 14 -186 M -22 -200 H 22" stroke="#5a7a5a" strokeWidth={5} fill="none" strokeLinecap="round" />
    <Txt x={0} y={-118} s={54}>شناسنامه</Txt>
    <path d="M -200 -96 H 200" stroke={INK} strokeWidth={3} />
    {["نام: مریم", "نام خانوادگی: قجر عضدانلو", "تاریخ تولد: ۱۳۳۲", "محل تولد: تهران"].map((l, i) => (
      <g key={i}>
        <Txt x={0} y={-36 + i * 72} s={38}>{l}</Txt>
        <path d={`M -230 ${-22 + i * 72} H 230`} stroke={INK} strokeWidth={2} opacity={0.2} strokeDasharray="6 6" />
      </g>
    ))}
    <circle cx={190} cy={230} r={34} fill="none" stroke="#7a3a8a" strokeWidth={4} opacity={0.6} />
    <circle cx={190} cy={230} r={24} fill="none" stroke="#7a3a8a" strokeWidth={2} opacity={0.6} />
  </g>
) : null;
// a Tehran doroshke of the 1950s seen from the side, moving right: the horse in front (head, ear, mane, tail, trotting
// legs), the shafts and reins, the open carriage on two spoked wheels with its folded hood, the driver on the box
const Doroshke: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => {
  const sp = t * 7; // wheel turn
  const bob = Math.abs(Math.sin(t * 9)) * 4;
  const leg = (ph: number) => Math.sin(t * 9 + ph) * 16;
  const Wheel = ({ cx, r }: { cx: number; r: number }) => (
    <g transform={`translate(${cx} ${-r})`}>
      <circle r={r} fill="none" stroke={INK} strokeWidth={7} />
      <circle r={r - 6} fill="none" stroke="#8a5a2a" strokeWidth={4} />
      {Array.from({ length: 8 }, (_, i) => { const an = sp * (40 / r) + (i * Math.PI) / 4; return <path key={i} d={`M 0 0 L ${Math.cos(an) * (r - 6)} ${Math.sin(an) * (r - 6)}`} stroke="#5a3418" strokeWidth={4} />; })}
      <circle r={8} fill="#5a3418" stroke={INK} strokeWidth={3} />
    </g>
  );
  const HorseLeg = ({ lx, ph, front }: { lx: number; ph: number; front?: boolean }) => {
    const sw = leg(ph);
    return (
      <g>
        <path d={`M ${lx} -112 L ${lx + sw * 0.5} -58 L ${lx + sw} -6`} stroke={front ? "#6a3a1c" : "#5a3016"} strokeWidth={15} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x={lx + sw - 10} y={-10} width={20} height={10} rx={2} fill="#2a1a10" />
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={20} cy={2} rx={300} ry={14} fill="#000" opacity={0.18} />
      {/* far legs (darker), behind the body */}
      <HorseLeg lx={150} ph={Math.PI} /><HorseLeg lx={252} ph={0} />
      {/* tail */}
      <path d={`M 112 -150 C 80 -140 ${78 + Math.sin(t * 6) * 6} -100 ${86 + Math.sin(t * 6) * 8} -60`} stroke="#2a1a10" strokeWidth={16} fill="none" strokeLinecap="round" />
      <g transform={`translate(0 ${-bob})`}>
        {/* body */}
        <path d="M 110 -150 C 110 -180 150 -186 200 -182 C 240 -180 270 -178 282 -160 C 292 -138 280 -110 250 -106 L 140 -106 C 116 -108 106 -126 110 -150 Z" fill="#7a4a24" stroke={INK} strokeWidth={5} />
        {/* neck and head */}
        <path d="M 252 -170 C 262 -210 280 -244 304 -262 L 326 -256 C 344 -244 368 -222 380 -206 C 388 -196 382 -186 372 -186 C 360 -188 344 -196 330 -206 C 318 -190 304 -160 286 -134 Z" fill="#7a4a24" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M 300 -264 L 296 -290 L 314 -268 Z" fill="#7a4a24" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d="M 302 -262 C 286 -246 272 -220 262 -180" stroke="#2a1a10" strokeWidth={12} fill="none" strokeLinecap="round" />
        <circle cx={330} cy={-238} r={5} fill={INK} />
        <circle cx={372} cy={-196} r={3} fill={INK} />
        {/* bridle and collar */}
        <path d="M 316 -256 L 352 -196 M 322 -228 L 372 -206" stroke="#c4161c" strokeWidth={4} />
        <path d="M 252 -176 C 240 -150 244 -120 262 -110" stroke="#3a2010" strokeWidth={14} fill="none" strokeLinecap="round" />
        <circle cx={248} cy={-142} r={6} fill="#d4af37" stroke={INK} strokeWidth={2} />
        {/* harness strap */}
        <path d="M 160 -184 V -108" stroke="#3a2010" strokeWidth={10} />
      </g>
      {/* near legs */}
      <HorseLeg lx={130} ph={0} front /><HorseLeg lx={236} ph={Math.PI} front />
      {/* shafts */}
      <path d="M 10 -100 L 250 -140" stroke="#5a3418" strokeWidth={8} strokeLinecap="round" />
      {/* carriage body */}
      <path d="M -250 -150 L -60 -150 L -40 -96 L -230 -96 Q -250 -100 -250 -120 Z" fill="#2a2420" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M -240 -138 H -70" stroke="#d4af37" strokeWidth={3} />
      {/* folded hood behind the passenger seat */}
      <path d="M -255 -150 C -270 -210 -230 -250 -180 -246 L -186 -150 Z" fill="#3a3430" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {[-236, -212].map((hx) => <path key={hx} d={`M ${hx} -150 C ${hx - 6} -190 ${hx + 10} -228 ${hx + 30} -238`} stroke="#5a524c" strokeWidth={3} fill="none" />)}
      {/* driver's box and footboard */}
      <rect x={-84} y={-186} width={56} height={40} rx={4} fill="#2a2420" stroke={INK} strokeWidth={4} />
      <path d="M -40 -110 L 14 -122" stroke="#5a3418" strokeWidth={8} strokeLinecap="round" />
      {/* the driver: felt hat, moustache, dark jacket, holding the reins */}
      <g transform={`translate(-58 ${-186 - bob * 0.5})`}>
        <path d="M -16 0 L -4 -70 L 30 -70 L 34 0 Z" fill="#3a3a4a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d="M 30 -4 L 62 0 L 66 64" stroke="#2a2a36" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x={56} y={60} width={22} height={10} rx={3} fill="#1a1410" />
        <circle cx={12} cy={-94} r={24} fill="#d8a878" stroke={INK} strokeWidth={4} />
        <path d="M 22 -84 Q 30 -80 36 -86" stroke={INK} strokeWidth={4} fill="none" />
        <circle cx={24} cy={-98} r={3} fill={INK} />
        <path d="M -18 -110 H 42" stroke={INK} strokeWidth={7} strokeLinecap="round" />
        <path d="M -8 -110 C -8 -130 32 -130 32 -110 Z" fill="#4a3a2a" stroke={INK} strokeWidth={4} />
        <path d="M 20 -54 L 56 -46" stroke="#3a3a4a" strokeWidth={12} strokeLinecap="round" />
        <circle cx={58} cy={-46} r={8} fill="#d8a878" stroke={INK} strokeWidth={3} />
        {/* the whip, swaying */}
        <path d={`M 56 -50 L 74 -120 Q ${110 + Math.sin(t * 5) * 14} -150 ${150 + Math.sin(t * 5) * 20} -120`} stroke="#3a2010" strokeWidth={3} fill="none" />
      </g>
      {/* the reins from his hands to the bit */}
      <path d={`M 2 ${-232 - bob * 0.5} Q 190 ${-200 - bob} 350 ${-208 - bob}`} stroke="#3a2010" strokeWidth={3} fill="none" />
      <Wheel cx={-180} r={58} /><Wheel cx={-40} r={40} />
    </g>
  );
};

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════
// ── S0 «مریم رجوی، رئیسِ فعلیِ مجاهدینِ خلق.» — Maryam Rajavi today in her lilac scarf, the MEK flag waving behind her,
// the rows of khaki-clad members in silhouette at her feet; her name, then the title under it.
const S0: React.FC = () => {
  const t = useT();
  return (
    <Stage>
      <defs><radialGradient id="v21hk" cx="0.5" cy="0.45" r="0.75"><stop offset="0" stopColor="#5a3a6a" /><stop offset="1" stopColor="#120a18" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#v21hk)" />
      <Rays x={540} y={900} t={t} c="#c8a0e0" o={0.12} />
      <Cam z={lin(t, 0, cl(1), 1.0, 1.07)} cx={540} cy={1050}>
        {[0, 1].map((i) => <MekFlag key={i} x={i ? 830 : 30} y={640} w={220} t={t + i} />)}
        <Shadow o={0.85}>
          {[0, 1, 2, 3, 4, 5].map((i) => <At key={i} x={60 + i * 192} y={1440} h={520} flip={i > 2}><Fighter kind={i % 2 ? "woman" : "man"} seed={i} rifle={false} /></At>)}
        </Shadow>
        <ellipse cx={540} cy={1460} rx={360} ry={26} fill="#000" opacity={0.45} />
        <At x={540} y={1470} h={1000}><Maryam variant="today" mood="smile" blink={blinkAt(t, 2)} look={0.1} /></At>
      </Cam>
      <g transform={`translate(540 330) scale(${pop(t, 0.02, 0.32)})`}><Txt x={0} y={0} s={140} fill="#ffcc33" stroke="#000" sw={14}>مریم رجوی</Txt></g>
      <g transform={`translate(540 470) scale(${pop(t, wn(2) - 0.08, 0.32)})`}><Txt x={0} y={0} s={70} fill="#fff" stroke="#000" sw={10}>رئیس فعلی مجاهدین خلق</Txt></g>
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S1 «مریم قجر، سالِ ۱۳۳۲ توی تهران به دنیا اومد.» — old Tehran of the 1950s in sepia: low brick houses, a dome and
// a minaret, a horse cart going by (nose first); her birth certificate drops in with the name and the year.
const S1: React.FC = () => {
  const t = useT();
  const a = cl(1);
  return (
    <Stage>
      <Sky top="#c8b088" bot="#f0e4c8" id="s1Sky" />
      <Sun x={850} y={420} r={70} c="#fff2c8" />
      <Cam z={lin(t, a, cl(2), 1.0, 1.07)} cx={540} cy={1150}>
        <OldTehran y={1300} />
        <rect x={-100} y={1300} width={1280} height={700} fill="#a8946e" />
        <path d="M -100 1330 H 1180" stroke="#8a7656" strokeWidth={8} />
        {/* a horse-drawn carriage (doroshke) rolls to the right, horse in front, the driver on the box with the reins */}
        <Doroshke x={lin(t, a, cl(2), -380, 820)} y={1450} t={t} s={1.05} />
      </Cam>
      <g transform="translate(540 800) scale(0.92)"><BirthCert x={0} y={0} k={pop(t, wn(6) - 0.15)} rot={-3} /></g>
      <YearCard x={540} y={330} k={pop(t, wn(8) - 0.1)} text="۱۳۳۲" />
      <Badge x={540} y={480} k={pop(t, wn(17) - 0.08)} text="تهران" bg="#1d2b4a" fg="#f4e6c0" s={54} />
      <Film t={t} o={0.7} />
      <Sepia o={0.16} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S2 «دانشجوی متالورژیِ دانشگاهِ شریف بود، که به سازمانِ مجاهدینِ خلق پیوست.» — the faculty block of Sharif in the
// 70s; Maryam walks in through the gate with her books; a crucible of molten metal for "metallurgy"; then an MEK
// leaflet is slipped into her hand, the emblem fills the corner and the flag rises behind her.
const S2: React.FC = () => {
  const t = useT();
  const a = cl(2), join = wn(28) - 0.1;
  if (t < join) {
    return (
      <Stage>
        <DaySky id="s2Sky" />
        <Clouds t={t} y={300} o={0.7} />
        <Cam z={lin(t, a, join, 1.0, 1.05)} cx={540} cy={1150}>
          <University y={1300} />
          <rect x={-100} y={1300} width={1280} height={700} fill="#9a9a94" />
          <path d="M -100 1300 H 1180" stroke={INK} strokeWidth={5} />
          <Walker t={t} t0={a} t1={join + 0.4} x0={-120} x1={250} y0={1470} y1={1470} h0={820} h1={820} seed={1}>
            <Maryam variant="young" mood="smile" blink={blinkAt(t, 1)} look={0.6} />
          </Walker>
        </Cam>
        <Chip x={830} y={420} k={pop(t, wn(22) - 0.1)} label="متالورژی" bg="#2a2420">
          <g><path d="M -50 -40 L 50 -40 L 36 40 L -36 40 Z" fill="#6a6a70" stroke={INK} strokeWidth={5} /><ellipse cx={0} cy={-40} rx={50} ry={14} fill="#ff8a1a" stroke={INK} strokeWidth={4} /><path d={`M 30 -46 Q 70 -80 ${60 + Math.sin(t * 8) * 4} -10`} stroke="#ffcc33" strokeWidth={10} fill="none" strokeLinecap="round" /></g>
        </Chip>
        <Film t={t} o={0.5} />
        <Sepia o={0.1} />
        <Vignette o={0.45} />
      </Stage>
    );
  }
  return (
    <Stage>
      <rect width={W} height={H} fill="#2a1e1e" />
      <ellipse cx={540} cy={900} rx={700} ry={700} fill="#ffcc77" opacity={0.1} />
      <Cam z={lin(t, join, cl(3), 1.0, 1.07)} cx={540} cy={1100}>
        <g opacity={fade(t, join, join + 0.4)} transform={`translate(0 ${(1 - lerp(t, join, join + 0.6, 0, 1)) * 200})`}><MekFlag x={300} y={420} w={480} t={t} pole={false} /></g>
        <At x={540} y={1470} h={920}><Maryam variant="young" mood="neutral" blink={blinkAt(t, 2)} look={0.2} /></At>
        <g transform={`translate(${760} ${980}) rotate(${8 + Math.sin(t * 2) * 2}) scale(${pop(t, join + 0.15)})`}>
          <rect x={-120} y={-160} width={240} height={300} fill="#f6f0e0" stroke={INK} strokeWidth={5} />
          <Txt x={0} y={-110} s={30}>اعلامیه</Txt>
          <MekEmblem x={0} y={10} s={0.26} />
        </g>
      </Cam>
      <NameCard x={540} y={330} k={pop(t, wn(29) - 0.05)} name="سازمان مجاهدین خلق" />
      <Badge x={540} y={500} k={pop(t, wn(31) - 0.05)} text="پیوست" bg="#c4161c" s={56} />
      <Film t={t} o={0.5} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S3 «بعد از انقلاب، با مهدی ابریشمچی ازدواج کرد.» — the street placards of 1357 fade behind; Maryam and Mehdi
// Abrishamchi side by side, two gold rings pop between them.
const S3: React.FC = () => {
  const t = useT();
  const a = cl(3), wed = wn(38) - 0.1;
  return (
    <Stage>
      <Sky top="#c89a7a" bot="#f4e4cc" id="s3Sky" />
      <Cam z={lin(t, a, cl(4), 1.0, 1.06)} cx={540} cy={1100}>
        <g opacity={0.55}>
          <OldTehran y={1120} />
          {[[170, 820, -5, "استقلال، آزادی"], [540, 790, 3, "۲۲ بهمن ۱۳۵۷"], [900, 820, -3, "آزادی"]].map(([x, y, r, txt], i) => (
            <Placard key={i} x={x as number} y={(y as number) + Math.sin(t * 3 + i) * 8} text={txt as string} rot={r as number} s={0.75} w={300} />
          ))}
        </g>
        <rect x={-100} y={1300} width={1280} height={700} fill="#8a7a64" />
        <At x={380} y={1470} h={860}><Maryam variant="young" mood="smile" blink={blinkAt(t, 1)} look={0.5} /></At>
        <At x={700} y={1470} h={900} flip><Comrade mood="neutral" blink={blinkAt(t, 2)} look={0.5} /></At>
      </Cam>
      <Badge x={540} y={330} k={pop(t, wn(32) - 0.1)} text="بعد از انقلاب" bg="#111" fg="#ffcc33" s={56} />
      <NamePlate x={720} y={520} k={pop(t, wn(36) - 0.05)} text="مهدی ابریشمچی" s={0.8} />
      {[0, 1].map((i) => <g key={i} transform={`translate(${510 + i * 60} 700) scale(${pop(t, wed + i * 0.1)})`}><circle r={44} fill="none" stroke="#d4af37" strokeWidth={14} /><circle r={44} fill="none" stroke={INK} strokeWidth={3} /></g>)}
      <Film t={t} o={0.45} />
      <Sepia o={0.08} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S4 «سالِ ۱۳۶۳، مسعود رجوی، رهبرِ سازمان، بهش علاقه‌مند شد.» — Paris at dusk, the Eiffel Tower; Massoud Rajavi in his
// dark suit looks across at Maryam, who stands beside her husband; a heart beats above him.
const S4: React.FC = () => {
  const t = useT();
  const a = cl(4);
  return (
    <Stage>
      <Sky top="#3a3a6a" bot="#f0a888" id="s4Sky" />
      <Cam z={lin(t, a, cl(5), 1.0, 1.06)} cx={540} cy={1100}>
        <Eiffel x={560} y={1220} s={0.95} color="#4a3e40" />
        <Skyline y={1230} c="#5a4a5a" lit={0.4} />
        <rect x={-100} y={1230} width={1280} height={700} fill="#7a6a6a" />
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${-100 + i * 140} 1240 L ${-160 + i * 160} 1500`} stroke="#6a5a5a" strokeWidth={3} />)}
        <Lamp x={110} y={980} on={0.8} />
        <At x={230} y={1470} h={900}><Rajavi variant="suit" mood={t > wn(52) ? "smile" : "neutral"} blink={blinkAt(t, 1)} look={1} /></At>
        <At x={660} y={1470} h={820} flip><Maryam variant="young" mood="neutral" blink={blinkAt(t, 2)} look={-0.6} /></At>
        <At x={900} y={1470} h={860} flip><Comrade mood="neutral" blink={blinkAt(t, 3)} look={-0.3} /></At>
      </Cam>
      <YearCard x={540} y={330} k={pop(t, wn(40) - 0.1)} text="۱۳۶۳" />
      <NamePlate x={260} y={540} k={pop(t, wn(48) - 0.05)} text="مسعود رجوی" s={0.78} />
      <Badge x={260} y={660} k={pop(t, wn(50) - 0.05)} text="رهبر سازمان" bg="#1d2b4a" fg="#f4e6c0" s={42} />
      <Heart x={420} y={800} k={pop(t, wn(53) - 0.1)} s={1.3 + Math.sin(t * 8) * 0.06} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S5 «مریم از همسرش جدا شد؛ و با خودِ مسعود ازدواج کرد.» — the marriage paper tears in two in front of the husband;
// then Massoud and Maryam stand together, two rings; the first husband, small at the side, with a broken heart.
const S5: React.FC = () => {
  const t = useT();
  const a = cl(5), wed = wn(61) - 0.1;
  if (t < wed) {
    return (
      <Stage>
        <rect width={W} height={H} fill="#3a3040" />
        <rect x={-100} y={1300} width={1280} height={700} fill="#2a2430" />
        <Cam z={lin(t, a, wed, 1.0, 1.06)} cx={540} cy={1100}>
          <At x={300} y={1470} h={820}><Maryam variant="young" mood="neutral" blink={blinkAt(t, 2)} look={0.8} /></At>
          <At x={780} y={1470} h={880} flip><Comrade mood="scared" blink={blinkAt(t, 3)} look={0.5} /></At>
        </Cam>
        <Doc x={540} y={760} k={pop(t, a + 0.05)} s={0.85} title="عقدنامه" lines={["مریم قجر عضدانلو", "مهدی ابریشمچی"]} tear={lerp(t, wn(58) - 0.05, wn(58) + 0.35, 0, 1)} />
        <Stamp x={540} y={1130} k={pop(t, wn(58) + 0.15, 0.3)} text="طلاق" />
        <Vignette o={0.55} />
      </Stage>
    );
  }
  return (
    <Stage>
      <Sky top="#4a3a5a" bot="#e8b898" id="s5Sky" />
      <Rays x={540} y={900} t={t} o={0.18} />
      <rect x={-100} y={1300} width={1280} height={700} fill="#5a4a50" />
      <Cam z={lin(t, wed, cl(6), 1.0, 1.06)} cx={540} cy={1100}>
        <At x={380} y={1470} h={900}><Rajavi variant="suit" mood="smile" blink={blinkAt(t, 1)} look={0.6} /></At>
        <At x={680} y={1470} h={820} flip><Maryam variant="young" mood="smile" blink={blinkAt(t, 2)} look={0.4} /></At>
        <g opacity={0.9}><At x={980} y={1500} h={680} flip><Comrade mood="scared" blink={blinkAt(t, 3)} /></At></g>
      </Cam>
      {[0, 1].map((i) => <g key={i} transform={`translate(${510 + i * 60} 520) scale(${pop(t, wed + 0.2 + i * 0.1)})`}><circle r={46} fill="none" stroke="#d4af37" strokeWidth={14} /><circle r={46} fill="none" stroke={INK} strokeWidth={3} /></g>)}
      <Heart x={980} y={800} k={pop(t, wed + 0.3)} s={0.8} broken={lerp(t, wed + 0.5, wed + 1.0, 0, 1)} />
      <Badge x={540} y={360} k={pop(t, wn(63) - 0.05)} text="ازدواج با مسعود" s={56} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S6 «دو سال بعد، مجاهدین رفتن عراق، و توی جنگ، کنارِ صدام علیه ایران ایستادن.» — the map: the line from Paris
// reaches Baghdad and the camp (Ashraf) near the Iranian border; then in Baghdad Massoud and Maryam stand beside Saddam
// under the two flags, and a column of tanks rolls off toward Iran (nose first).
const S6: React.FC = () => {
  const t = useT();
  const a = cl(6), meet = wn(75) - 0.1;
  if (t < meet) {
    const [ax, ay] = geo(33.9, 44.6);
    const [tx, ty] = geo(35.7, 51.4);
    return (
      <Stage>
        <Cam z={lin(t, a, meet, 1.0, 1.08)} cx={540} cy={900}>
          <g transform="translate(-240 160)">
            <GeoMap labels />
            <MapArrow pts={[[60, 140], [300, 380], [560, 640], [ax, ay - 10]]} k={lerp(t, wn(69) - 0.1, wn(71), 0, 1)} color="#c4161c" w={14} />
            <MapPin x={ax} y={ay} k={pop(t, wn(71) - 0.1)} label="اردوگاه اشرف" s={2.2} side="left" color="#c4161c" />
            <MapPin x={tx} y={ty} k={pop(t, wn(73))} label="تهران" s={2.0} side="left" color="#1d6a3a" />
          </g>
        </Cam>
        <YearCard x={540} y={330} k={pop(t, a + 0.05)} text="۱۳۶۵" />
        <Badge x={300} y={1340} k={pop(t, wn(69) - 0.1)} text="از پاریس" bg="#1d2b4a" fg="#f4e6c0" s={46} />
        <Badge x={780} y={1340} k={pop(t, wn(74) - 0.1)} text="وسط جنگ" s={50} />
        <Vignette o={0.35} />
      </Stage>
    );
  }
  const anti = wn(77) - 0.1;
  return (
    <Stage>
      <Sky top="#7a9ab8" bot="#f0dcb8" id="s6Sky" />
      <Hills y={1250} c="#c8a878" seed={4} amp={0.6} />
      <Desert y={1250} />
      {t > anti && [0, 1].map((i) => <T55 key={i} x={lin(t, anti, anti + 2.0, -320 - i * 420, 1350 - i * 420)} y={1260 + i * 6} s={0.42} t={t} dust />)}
      <Cam z={lin(t, meet, cl(7), 1.0, 1.05)} cx={540} cy={1100}>
        <IraqFlag x={380} y={430} w={190} t={t} />
        <MekFlag x={560} y={430} w={190} t={t + 1} />
        <At x={220} y={1470} h={820}><Rajavi variant="uniform" mood="smile" blink={blinkAt(t, 1)} look={1} /></At>
        <At x={560} y={1480} h={900}><Saddam variant="uniform" mood="smug" blink={blinkAt(t, 2)} /></At>
        <At x={880} y={1470} h={760} flip><Maryam variant="young" mood="smile" blink={blinkAt(t, 3)} look={1} /></At>
      </Cam>
      <NamePlate x={560} y={330} k={pop(t, wn(76) - 0.05)} text="صدام حسین" s={0.85} />
      <Badge x={780} y={1340} k={pop(t, anti)} text="علیه ایران" bg="#c4161c" s={54} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S7 «سالِ ۱۳۸۲، آمریکا به عراق حمله کرد؛ و اردوگاه‌های مجاهدین بمباران شد.» — Baghdad at night: American jets cross
// the sky nose first, flashes over the domes; then the camp gate under the MEK flag, bombs falling and bursting.
const S7: React.FC = () => {
  const t = useT();
  const a = cl(7), camp = wn(93) - 0.1;
  if (t < camp) {
    const bs = [wn(90) - 0.1, wn(91), wn(92) + 0.1];
    return (
      <Stage>
        <g transform={`translate(${bs.reduce((s, b) => s + shake(t, b, 0.5, 12), 0)} 0)`}>
          <NightSkyB id="s7Sky" top="#05060f" bot="#2a2238" />
          <Moon x={860} y={300} r={40} />
          <Cam z={lin(t, a, camp, 1.0, 1.06)} cx={540} cy={1100}>
            <Skyline y={1300} c="#141824" lit={0.5} />
            <Minaret x={160} y={1300} s={1.1} c="#141824" /><Minaret x={940} y={1300} s={0.9} c="#141824" />
            {bs.map((b, i) => <Boom key={i} x={[280, 760, 520][i]} y={[1200, 1180, 1240][i]} t={t} at={b} s={[1.2, 1.4, 1.0][i]} />)}
            <rect x={-100} y={1300} width={1280} height={700} fill="#14100e" />
          </Cam>
          {[0, 1].map((i) => <F16 key={i} x={lin(t, a + i * 0.4, a + 2.6 + i * 0.4, -300, 1400)} y={560 + i * 160} s={0.75} rot={-4} t={t} />)}
        </g>
        {bs.map((b, i) => <Flash key={i} t={t} at={b} d={0.18} color="#ffd8a0" />)}
        <YearCard x={540} y={330} k={pop(t, wn(80) - 0.1)} text="۱۳۸۲" dark />
        <Badge x={540} y={1340} k={pop(t, wn(88) - 0.08)} text="حمله‌ی آمریکا به عراق" bg="#1d2b4a" fg="#fff" s={50} />
        <Vignette o={0.55} />
      </Stage>
    );
  }
  const drops = [camp + 0.2, camp + 0.7, wn(96) - 0.1];
  return (
    <Stage>
      <g transform={`translate(${drops.reduce((s, b) => s + shake(t, b + 0.5, 0.5, 14), 0)} 0)`}>
        <Sky top="#3a3040" bot="#c89070" id="s7Sky2" />
        <Cam z={lin(t, camp, cl(8), 1.0, 1.06)} cx={540} cy={1150}>
          <Desert y={1240} c="#b8986a" c2="#a88a5a" />
          <Barracks x={170} y={1250} s={0.62} />
          <Barracks x={920} y={1250} s={0.62} />
          <CampGate x={540} y={1270} s={0.75} label="اردوگاه اشرف" t={t} />
          {drops.map((b, i) => <g key={i}>{t > b && t < b + 0.5 && <Bomb x={[260, 800, 520][i]} y={lin(t, b, b + 0.5, 300, 1180)} s={1.1} />}<Boom x={[260, 800, 520][i]} y={1220} t={t} at={b + 0.5} s={1.2} /></g>)}
        </Cam>
        <F16 x={lin(t, camp, camp + 2.2, -300, 1400)} y={420} s={0.6} rot={-3} t={t} />
      </g>
      {drops.map((b, i) => <Flash key={i} t={t} at={b + 0.5} d={0.18} color="#ffd8a0" />)}
      <Stamp x={540} y={420} k={pop(t, wn(96) - 0.05, 0.3)} text="بمباران" s={84} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S8 «مسعود رجوی همون روزها ناپدید شد.» — Massoud in fatigues in the desert at dusk; fog rolls in and he fades away.
const S8: React.FC = () => {
  const t = useT();
  const a = cl(8), gone = wn(102) - 0.15;
  const fadeOut = 1 - lerp(t, gone, gone + 0.8, 0, 1);
  return (
    <Stage>
      <Sky top="#2a2a3a" bot="#b88a6a" id="s8Sky" />
      <Hills y={1250} c="#4a3a3a" seed={5} />
      <rect x={-100} y={1250} width={1280} height={700} fill="#5a4a40" />
      <Cam z={lin(t, a, cl(9), 1.0, 1.08)} cx={540} cy={1100}>
        <g opacity={fadeOut}><At x={540} y={1470} h={920}><Rajavi variant="uniform" mood="neutral" blink={blinkAt(t, 1)} /></At></g>
        <ellipse cx={540} cy={1475} rx={200} ry={20} fill="#000" opacity={0.3 * fadeOut} />
      </Cam>
      {Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={((i * 260 + t * 70) % 1500) - 200} cy={1120 + i * 70} rx={440} ry={90} fill="#d8d0c8" opacity={0.28 * lerp(t, gone - 0.6, gone + 0.5, 0.2, 1)} />)}
      <NameCard x={540} y={330} k={pop(t, a + 0.05)} name="مسعود رجوی" />
      <Badge x={540} y={500} k={pop(t, wn(102) - 0.05)} text="ناپدید شد" s={60} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S9 «از اون روز، هیچ‌کس اون رو ندیده؛ نه عکسی، نه ویدیویی، نه سخنرانی‌ای.» — his last photo on the wall with a
// question mark, the counter of years since 1382; then three crossed-out signs: no photo, no video, no speech.
const S9: React.FC = () => {
  const t = useT();
  const a = cl(9);
  const yrs = Math.round(lin(t, a + 0.2, wn(110), 0, 23));
  const ic = [wn(112) - 0.1, wn(114) - 0.1, wn(116) - 0.1];
  return (
    <Stage>
      <rect width={W} height={H} fill="#24202a" />
      <ellipse cx={540} cy={800} rx={600} ry={520} fill="#ffe8b0" opacity={0.07} />
      <Cam z={lin(t, a, cl(10), 1.0, 1.05)} cx={540} cy={900}>
        <g style={{ filter: "grayscale(1)" }}><Framed x={540} y={730} w={300} k={pop(t, a + 0.02)} rot={-3} label="آخرین تصویر"><Rajavi variant="uniform" mood="stern" /></Framed></g>
        <Txt x={760} y={600} s={210} fill="#ffcc33" stroke="#000" sw={14} o={fade(t, wn(107) - 0.1, wn(107) + 0.2)}>؟</Txt>
      </Cam>
      <Counter x={540} y={300} k={pop(t, a + 0.15)} value={`${yrs.toLocaleString("fa-IR")} سال`} s={0.75} />
      {[CameraIcon, FilmCamIcon, MicIcon].map((Ic, i) => (
        <g key={i}>
          <Chip x={200 + i * 340} y={1180} k={pop(t, ic[i])} label={["عکس", "ویدیو", "سخنرانی"][i]} bg="#f4efe2"><Ic /></Chip>
          <XMark x={200 + i * 340} y={1180} k={lerp(t, ic[i] + 0.15, ic[i] + 0.45, 0, 1)} s={0.55} />
        </g>
      ))}
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S10 «فقط گاهی پیام‌هایی به اسمش منتشر میشه.» — an old radio crackles, a printed statement in his name slides out:
// a blank frame where his face would be.
const S10: React.FC = () => {
  const t = useT();
  const a = cl(10);
  return (
    <Stage>
      <rect width={W} height={H} fill="#e8dcc0" />
      <rect x={-100} y={1250} width={1280} height={700} fill="#8a6a44" />
      <path d="M -100 1250 H 1180" stroke={INK} strokeWidth={6} />
      <Cam z={lin(t, a, cl(11), 1.0, 1.06)} cx={540} cy={1000}>
        <Radio x={290} y={1250} s={1.5} />
        {[0, 1, 2].map((i) => { const r = 60 + (((t - a) * 120 + i * 50) % 150); return <path key={i} d={`M ${340 + r * 0.7} ${980 - r * 0.7} A ${r} ${r} 0 0 1 ${340 + r * 0.7} ${980 + r * 0.7}`} stroke="#c4161c" strokeWidth={6} fill="none" opacity={1 - (r - 60) / 150} />; })}
        <g transform={`translate(760 ${lerp(t, wn(119) - 0.2, wn(119) + 0.4, 1500, 880)}) rotate(4)`}>
          <rect x={-210} y={-300} width={420} height={560} fill="#000" opacity={0.25} transform="translate(12 14)" />
          <rect x={-210} y={-300} width={420} height={560} fill="#f8f2e2" stroke={INK} strokeWidth={5} />
          <Txt x={0} y={-230} s={42} fill="#7a1a14">پیام مسعود رجوی</Txt>
          <path d="M -170 -200 H 170" stroke={INK} strokeWidth={3} />
          <rect x={-80} y={-170} width={160} height={190} fill="#d8d0c0" stroke={INK} strokeWidth={4} strokeDasharray="12 8" />
          <Txt x={0} y={-40} s={110} fill="#8a8070">؟</Txt>
          {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-170} y={50 + i * 34} width={[340, 300, 320, 280, 330, 200][i]} height={10} rx={5} fill="#a8a090" />)}
        </g>
      </Cam>
      <Badge x={540} y={330} k={pop(t, wn(118) - 0.08)} text="گاهی، فقط یک پیام" bg="#111" fg="#ffcc33" s={54} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S11 «با این حال، اعضای سازمانش هنوز میگن که زنده‌ست.» — a hall in the camp: his big portrait on the wall, the members
// in khaki below raise their fists; one of them calls out: "He's alive!"
const S11: React.FC = () => {
  const t = useT();
  const a = cl(11);
  return (
    <Stage>
      <rect width={W} height={H} fill="#3a2a2e" />
      <ellipse cx={540} cy={700} rx={600} ry={480} fill="#ffcc77" opacity={0.12} />
      <Cam z={lin(t, a, cl(12), 1.0, 1.06)} cx={540} cy={1000}>
        <Poster x={540} y={620} w={320}><Rajavi variant="uniform" mood="smile" /></Poster>
        {[0, 1].map((i) => <MekFlag key={i} x={i ? 850 : 40} y={420} w={180} t={t + i} />)}
        <rect x={-100} y={1100} width={1280} height={900} fill="#5a4a44" />
        {[0, 1, 2, 3, 4].map((i) => <At key={i} x={110 + i * 215} y={1480 + (i % 2) * 20} h={600} flip={i > 2}><Fighter kind={i % 2 ? "woman" : "man"} seed={i + 1} rifle={false} mood="smile" blink={blinkAt(t, i)} wave={0.7 + Math.sin(t * 4 + i) * 0.15} talk={i === 2 && t > wn(130) ? talkAt(t) * 0.8 : 0} /></At>)}
      </Cam>
      <Badge x={540} y={1040} k={pop(t, wn(127) - 0.08)} text="اعضای سازمان" bg="#1d2b4a" fg="#f4e6c0" s={48} />
      <Bubble x={640} y={370} k={pop(t, wn(131) - 0.05)} text="«زنده‌ست!»" s={64} dir={-1} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S12 «همون سال، پلیسِ فرانسه مریم رو دستگیر کرد.» — dawn at the MEK house in Auvers-sur-Oise near Paris; French police
// cars race in nose first with their lights flashing; then her photo with the arrest stamp.
const S12: React.FC = () => {
  const t = useT();
  const a = cl(12), arr = wn(139) - 0.1;
  if (t < arr) {
    return (
      <Stage>
        <Sky top="#3a4a6a" bot="#e8c0a0" id="s12Sky" />
        <Eiffel x={930} y={1100} s={0.45} color="#5a5060" />
        <Cam z={lin(t, a, arr, 1.0, 1.05)} cx={540} cy={1150}>
          <Hills y={1150} c="#5a7a5a" seed={3} amp={0.4} />
          <FrenchHouse x={560} y={1250} s={1.0} lit={1} />
          <rect x={-100} y={1250} width={1280} height={700} fill="#6a7a5a" />
          <path d="M -100 1360 H 1180 V 1460 H -100 Z" fill="#5a5a58" />
          {[0, 1].map((i) => <g key={i} transform={`translate(${lin(t, a + i * 0.3, arr + 0.2, -400 - i * 520, 520 - i * 520)} ${1440 - i * 4}) scale(-0.95 0.95)`}><PoliceCar x={0} y={0} t={t} /></g>)}
        </Cam>
        <DateTag x={540} y={330} k={pop(t, wn(133) - 0.1)} text="خرداد ۱۳۸۲" />
        <Badge x={540} y={480} k={pop(t, wn(135) - 0.08)} text="پلیس فرانسه" bg="#1d3a8a" fg="#fff" s={56} />
        <Vignette o={0.5} />
      </Stage>
    );
  }
  const blink = Math.floor(t * 6) % 2;
  return (
    <Stage>
      <rect width={W} height={H} fill="#1a1a26" />
      <rect width={W} height={H} fill={blink ? "#e2372b" : "#2b6fe0"} opacity={0.12} />
      <Cam z={lin(t, arr, cl(13), 1.0, 1.06)} cx={540} cy={900}>
        <Framed x={540} y={820} w={360} k={pop(t, arr + 0.02)} rot={-2} sepia={false} bg="#c8b8d8" label="مریم رجوی"><Maryam variant="today" mood="neutral" /></Framed>
      </Cam>
      <Stamp x={540} y={1300} k={pop(t, wn(140) - 0.05, 0.3)} text="بازداشت" s={90} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S13 «چند تا از هوادارهاش، به نشانه‌ی اعتراض به دستگیریش، خودشون رو آتیش زدن.» — night in Paris: supporters gather
// with her pictures and placards, candles in their hands; flames rise in front of the crowd, smoke over the street.
const S13: React.FC = () => {
  const t = useT();
  const a = cl(13), fire = wn(152) - 0.1;
  return (
    <Stage>
      <NightSkyB id="s13Sky" top="#0a0a18" bot="#3a2a3a" />
      <Eiffel x={820} y={1000} s={0.6} color="#2a2430" />
      <Cam z={lin(t, a, cl(14), 1.0, 1.07)} cx={540} cy={1150}>
        <Skyline y={1060} c="#1e1a26" lit={0.5} />
        <rect x={-100} y={1060} width={1280} height={900} fill="#2a2628" />
        {[[160, 720, -5, "آزادی مریم"], [540, 690, 3, "اعتراض"], [910, 720, -3, "آزادی مریم"]].map(([x, y, r, txt], i) => (
          <Placard key={i} x={x as number} y={(y as number) + Math.sin(t * 3 + i) * 10} text={txt as string} rot={(r as number) + Math.sin(t * 2 + i) * 2} s={0.8} w={300} bg="#f4efe2" />
        ))}
        <Crowd y={1290} rows={3} n={8} s={1.15} t={t} cheer={0.7} dark />
        {[220, 860].map((x, i) => <Candle key={i} x={x} y={1440} t={t + i} s={1.2} />)}
        {t > fire && <g opacity={fade(t, fire, fire + 0.3)}>
          <Smoke x={420} y={1100} t={t} s={1.8} color="#1a1416" o={0.6} />
          <Flames x={430} y={1420} w={130} h={200 * lerp(t, fire, fire + 0.4, 0.3, 1)} t={t} />
          <Flames x={660} y={1430} w={110} h={170 * lerp(t, fire + 0.15, fire + 0.55, 0.3, 1)} t={t + 1} />
        </g>}
      </Cam>
      <Badge x={540} y={330} k={pop(t, wn(144) - 0.08)} text="هوادارها" bg="#111" fg="#ffcc33" s={56} />
      <Stamp x={540} y={500} k={pop(t, wn(152) - 0.05, 0.3)} text="خودسوزی" s={78} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S14 «و چند روز بعد، مریم با قرارِ وثیقه آزاد شد.» — the court house; the scales tip, the bail order is stamped;
// Maryam walks out down the steps to the right, smiling.
const S14: React.FC = () => {
  const t = useT();
  const a = cl(14), out = wn(162) - 0.15;
  return (
    <Stage>
      <Sky top="#8ab0d8" bot="#f0e8d8" id="s14Sky" />
      <Cam z={lin(t, a, cl(15), 1.0, 1.05)} cx={540} cy={1150}>
        <Court x={540} y={1300} s={1.0} />
        <rect x={-100} y={1300} width={1280} height={700} fill="#b8b0a0" />
        {[0, 1, 2].map((i) => <rect key={i} x={60 - i * 40} y={1300 + i * 36} width={960 + i * 80} height={36} fill="#d8d0c0" stroke={INK} strokeWidth={3} />)}
        <Walker t={t} t0={out} t1={cl(15) + 0.4} x0={540} x1={840} y0={1470} y1={1480} h0={820} h1={860} seed={2}>
          <Maryam variant="today" mood="smile" blink={blinkAt(t, 2)} look={0.6} wave={lerp(t, out + 0.3, out + 0.6, 0, 0.8)} />
        </Walker>
      </Cam>
      <g transform={`translate(260 ${700}) scale(${pop(t, wn(160) - 0.1)})`}>
        <Doc x={0} y={0} k={1} s={0.6} rot={-4} title="قرار وثیقه" lines={["متهم: مریم رجوی", "آزاد با وثیقه"]} />
      </g>
      <DateTag x={540} y={330} k={pop(t, wn(155) - 0.1)} text="چند روز بعد" />
      <Badge x={820} y={760} k={pop(t, wn(162) - 0.05)} text="آزاد شد" bg="#1f7a4a" s={58} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S15 «امروز اون از فرانسه، و یه اردوگاه توی آلبانی، سازمان رو اداره می‌کنه.» — the map of Europe: France lights up
// with a pin near Paris, a dashed line flies to Albania and the camp near Durrës (Ashraf 3); her portrait between.
const S15: React.FC = () => {
  const t = useT();
  const a = cl(15);
  const [px, py] = euXY(2.17, 49.07);
  const [qx, qy] = euXY(19.62, 41.42);
  const fr0 = wn(166) - 0.1, al = wn(171) - 0.1;
  return (
    <Stage>
      <rect width={W} height={H} fill="#9cc0c8" />
      <Cam z={lin(t, a, cl(16), 1.0, 1.06)} cx={540} cy={800}>
        <g transform="translate(0 420)">
          <EuropeMap hi={{ france: t > fr0 ? "#f2c878" : "#e6d8b4", albania: t > al ? "#f2a070" : "#e6d8b4" }} />
          <MapPin x={px} y={py} k={pop(t, fr0)} label="پاریس" s={1.6} side="left" color="#1d3a8a" />
          <MapArrow pts={[[px, py], [380, 420], [qx - 10, qy - 10]]} k={lerp(t, al - 0.2, al + 0.5, 0, 1)} color="#c4161c" w={10} />
          <MapPin x={qx} y={qy} k={pop(t, al + 0.3)} label="اشرف ۳، آلبانی" s={1.6} side="right" color="#c4161c" />
        </g>
      </Cam>
      <DateTag x={540} y={300} k={pop(t, a + 0.05)} text="امروز" />
      <g transform={`translate(830 1330) scale(${pop(t, wn(173) - 0.1)})`}>
        <circle r={130} fill="#c8b8d8" stroke={INK} strokeWidth={7} />
        <svg x={-130} y={-130} width={260} height={260} viewBox="0 0 260 260"><Crop x={0} y={0} w={260} h={260} vy={60} vh={420}><Maryam variant="today" mood="smile" blink={blinkAt(t, 2)} /></Crop></svg>
        <circle r={130} fill="none" stroke={INK} strokeWidth={7} />
      </g>
      <Badge x={360} y={1360} k={pop(t, wn(175) - 0.05)} text="اداره‌ی سازمان" bg="#111" fg="#ffcc33" s={50} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S16 «به گفته‌ی اعضای خودشون، توی اردوگاه نه موبایل هست، نه اینترنت، نه حتی تلویزیون.» — the walled camp under the
// green Albanian mountains; then the three things that are not there: a phone, the internet, a TV, each crossed out.
const S16: React.FC = () => {
  const t = useT();
  const a = cl(16), list = wn(183) - 0.15;
  if (t < list) {
    return (
      <Stage>
        <Sky top="#7ab0e0" bot="#e8f0f0" id="s16Sky" />
        <Clouds t={t} y={440} o={0.7} />
        <Cam z={lin(t, a, list, 1.0, 1.06)} cx={540} cy={1150}>
          <AlbaniaHills y={1250} />
          <rect x={-100} y={1250} width={1280} height={700} fill="#8a9a78" />
          <Barracks x={180} y={1260} s={0.55} c="#e8e0d0" />
          <Barracks x={900} y={1260} s={0.55} c="#e8e0d0" />
          <CampGate x={540} y={1290} s={0.7} label="اشرف ۳" t={t} />
          <Fence x0={-100} x1={300} y={1300} h={200} />
          <Fence x0={780} x1={1180} y={1300} h={200} />
        </Cam>
        <Badge x={540} y={330} k={pop(t, wn(177) - 0.05)} text="به گفته‌ی اعضای خودشون" bg="#111" fg="#ffcc33" s={48} />
        <Vignette o={0.4} />
      </Stage>
    );
  }
  const ic = [wn(184) - 0.1, wn(187) - 0.1, wn(190) - 0.1];
  return (
    <Stage>
      <rect width={W} height={H} fill="#e8dcc0" />
      <rect x={-100} y={1250} width={1280} height={700} fill="#8a6a44" />
      <path d="M -100 1250 H 1180" stroke={INK} strokeWidth={6} />
      <Cam z={lin(t, list, cl(17), 1.0, 1.05)} cx={540} cy={1000}>
        <g transform={`translate(0 ${(1 - pop(t, ic[0])) * 300})`} opacity={fade(t, ic[0], ic[0] + 0.15)}><Mobile x={200} y={1120} s={1.4} /></g>
        <g transform={`translate(0 ${(1 - pop(t, ic[1])) * 300})`} opacity={fade(t, ic[1], ic[1] + 0.15)}><Globe x={540} y={1110} s={1.3} /></g>
        <g opacity={fade(t, ic[2], ic[2] + 0.15)} transform={`translate(0 ${(1 - pop(t, ic[2])) * 300})`}>
          <TV x={780} y={960} w={200} h={150} id="s16tv">
            {Array.from({ length: 40 }, (_, i) => <rect key={i} x={(i * 47 + Math.floor(t * 20) * 13) % 200} y={(i * 31 + Math.floor(t * 20) * 7) % 150} width={10} height={6} fill="#fff" opacity={0.6} />)}
            <rect width={200} height={150} fill="#6a6a6a" opacity={0.5} />
          </TV>
        </g>
        {[200, 540, 880].map((x, i) => <XMark key={i} x={x} y={1100} k={lerp(t, ic[i] + 0.2, ic[i] + 0.5, 0, 1)} s={0.75} />)}
      </Cam>
      {["موبایل", "اینترنت", "تلویزیون"].map((l, i) => <Badge key={i} x={200 + i * 340} y={1360} k={pop(t, ic[i] + 0.05)} text={l} bg="#1d1512" fg="#fff" s={42} />)}
      <Stamp x={540} y={480} k={pop(t, wn(189) - 0.05, 0.3)} text="ممنوع" s={90} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S17 «اونا حق ندارن خانواده‌هاشون رو ببینن.» — a member in khaki behind the camp fence; outside, a father and his
// daughter wave; the fence and its wire rise between them.
const S17: React.FC = () => {
  const t = useT();
  const a = cl(17);
  const up = lerp(t, a + 0.2, wn(193) + 0.2, 0, 1);
  return (
    <Stage>
      <Sky top="#8ab0d0" bot="#eef0e8" id="s17Sky" />
      <Cam z={lin(t, a, cl(18), 1.0, 1.06)} cx={540} cy={1150}>
        <AlbaniaHills y={1180} />
        <rect x={-100} y={1180} width={1280} height={800} fill="#8a9a78" />
        <At x={230} y={1470} h={840}><Fighter kind="woman" seed={2} rifle={false} mood="scared" blink={blinkAt(t, 1)} look={1} /></At>
        <At x={720} y={1470} h={880} flip><Comrade mood="scared" blink={blinkAt(t, 2)} look={-1} wave={0.7 + Math.sin(t * 5) * 0.2} /></At>
        <At x={920} y={1480} h={560} flip><Girl seed={1} mood="scared" blink={blinkAt(t, 3)} look={-1} wave={0.6 + Math.sin(t * 6) * 0.2} /></At>
        <g transform={`translate(0 ${(1 - up) * 560})`}><Fence x0={420} x1={570} y={1490} h={560} /></g>
      </Cam>
      <Badge x={800} y={330} k={pop(t, wn(194) - 0.1)} text="خانواده" bg="#1d2b4a" fg="#f4e6c0" s={54} />
      <Stamp x={540} y={520} k={pop(t, wn(196) - 0.05, 0.3)} text="ملاقات ممنوع" s={70} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S18 «حتی اگه توی ذهنشون به اهدافِ سازمان شک کنن، مجازات میشن.» — a member alone on her bunk; a thought cloud over
// her head with the emblem, a question mark grows in it; the room flashes red and the shadow of a guard falls across.
const S18: React.FC = () => {
  const t = useT();
  const a = cl(18), doubt = wn(204) - 0.1, pun = wn(206) - 0.1;
  const red = t > pun ? 0.18 + 0.1 * Math.sin(t * 14) : 0;
  return (
    <Stage>
      <rect width={W} height={H} fill="#3a3a42" />
      {Array.from({ length: 14 }, (_, r) => <path key={r} d={`M -50 ${r * 110 + 40} H 1130`} stroke="#2e2e36" strokeWidth={5} />)}
      <rect x={-100} y={1340} width={1280} height={600} fill="#2a2a2e" />
      <Cam z={lin(t, a, cl(19), 1.0, 1.08)} cx={540} cy={1100}>
        <rect x={120} y={1290} width={840} height={60} rx={8} fill="#6a5a4a" stroke={INK} strokeWidth={5} />
        <rect x={140} y={1270} width={800} height={30} rx={8} fill="#a89a80" stroke={INK} strokeWidth={4} />
        <At x={540} y={1470} h={860}><Fighter kind="woman" seed={4} rifle={false} mood={t > pun ? "scared" : "neutral"} blink={blinkAt(t, 1)} look={0.2} /></At>
        <Thought x={720} y={520} k={pop(t, a + 0.15)} s={1.1}>
          <MekEmblem x={-40} y={-10} s={0.22} />
          <Txt x={90} y={40} s={150 * lerp(t, doubt, doubt + 0.4, 0, 1) + 1} fill="#c4161c">؟</Txt>
        </Thought>
        {t > pun && <g opacity={lerp(t, pun, pun + 0.4, 0, 0.8)}><Shadow><At x={1000} y={1480} h={980} flip><Fighter kind="man" seed={3} /></At></Shadow></g>}
      </Cam>
      <rect width={W} height={H} fill="#e2231a" opacity={red} />
      <Badge x={300} y={330} k={pop(t, wn(197) - 0.05)} text="حتی توی ذهن" bg="#111" fg="#ffcc33" s={50} />
      <Stamp x={540} y={1310} k={pop(t, wn(206) - 0.05, 0.3)} text="مجازات" s={90} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S19 «برای همین، هر روز همه‌ی اعضا باید فکرهاشون رو جلوی جمع اعتراف کنن.» — the meeting room, Maryam's portrait on the
// wall; one member stands in the circle of seated comrades and confesses; a calendar flips day after day.
const S19: React.FC = () => {
  const t = useT();
  const a = cl(19), conf = wn(219) - 0.1;
  const day = Math.floor(lin(t, a, conf, 1, 30));
  return (
    <Stage>
      <rect width={W} height={H} fill="#4a4034" />
      <ellipse cx={540} cy={1000} rx={600} ry={500} fill="#ffe8b0" opacity={0.1} />
      <Cam z={lin(t, a, cl(20), 1.0, 1.08)} cx={540} cy={1100}>
        <Poster x={190} y={640} w={210} bg="#c8b8d8"><Maryam variant="today" mood="smile" /></Poster>
        <g transform="translate(880 620)">
          <rect x={-110} y={-120} width={220} height={240} rx={14} fill="#f4efe2" stroke={INK} strokeWidth={6} />
          <rect x={-110} y={-120} width={220} height={66} rx={14} fill="#c4161c" stroke={INK} strokeWidth={6} />
          <Txt x={0} y={-74} s={36} fill="#fff">روز</Txt>
          <Txt x={0} y={60} s={110}>{day.toLocaleString("fa-IR")}</Txt>
        </g>
        <rect x={-100} y={1300} width={1280} height={700} fill="#6a5a44" />
        <At x={540} y={1400} h={720}><Fighter kind="man" seed={1} rifle={false} mood="scared" blink={blinkAt(t, 1)} talk={t > conf - 0.6 ? talkAt(t) * 0.7 : 0} /></At>
        <SeatedRow y={1500} />
      </Cam>
      <Bubble x={600} y={560} k={pop(t, conf - 0.5)} text="من فکرِ بدی کردم!" s={50} dir={-1} />
      <Badge x={540} y={330} k={pop(t, wn(210) - 0.05)} text="هر روز، جلوی جمع" bg="#111" fg="#ffcc33" s={52} />
      <Stamp x={540} y={1300} k={pop(t, wn(219) - 0.05, 0.3)} text="اعتراف" s={84} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S20 «هوادارهاش بهش میگن رئیس‌جمهورِ آینده‌ی ایران؛ ولی خیلی‌ها سازمانش رو یه فرقه می‌دونن.» — a rally: Maryam at
// the podium under the banner, flags and cheering supporters; at "but" the light drains, a shadow hand appears above and
// its strings run down to the members; the last stamp.
const S20: React.FC = () => {
  const t = useT();
  const a = cl(20), but = wn(227) - 0.1;
  const dark = lerp(t, but, but + 0.6, 0, 1);
  return (
    <Stage>
      <defs><radialGradient id="s20Bg" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stopColor="#3a5a8a" /><stop offset="1" stopColor="#141a2a" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#s20Bg)" />
      <Rays x={540} y={760} t={t} c="#ffe2a0" o={0.16 * (1 - dark)} />
      <Cam z={lin(t, a, cl(21), 1.0, 1.06)} cx={540} cy={1050}>
        {[0, 1].map((i) => <MekFlag key={i} x={i ? 820 : 40} y={460} w={220} t={t + i} />)}
        <At x={540} y={1170} h={720}><Maryam variant="today" mood="smile" blink={blinkAt(t, 2)} wave={t < but ? 0.6 + Math.sin(t * 3) * 0.1 : 0} /></At>
        <Podium x={540} y={1220} s={1.0} mics={false} />
        <Crowd y={1420} rows={3} n={8} s={1.15} t={t} cheer={1 - dark} />
      </Cam>
      <g transform={`translate(540 320) scale(${lerp(t, wn(223) - 0.2, wn(223) + 0.2, 0, 1)} 1)`} opacity={1 - dark}>
        <rect x={-440} y={-70} width={880} height={130} rx={14} fill="#1f7a4a" stroke={INK} strokeWidth={6} />
        <Txt x={0} y={22} s={62} fill="#fff">رئیس‌جمهور آینده‌ی ایران؟</Txt>
      </g>
      <rect width={W} height={H} fill="#000" opacity={0.55 * dark} />
      <Puppeteer t={t} k={lerp(t, but + 0.2, but + 0.8, 0, 1)} xs={[150, 320, 760, 930]} y1={1250} />
      <Stamp x={540} y={1290} k={pop(t, wn(232) - 0.08, 0.3)} text="فرقه؟" s={110} />
      <Badge x={540} y={330} k={pop(t, wn(228) - 0.05)} text="خیلی‌ها می‌گن" bg="#111" fg="#ffcc33" s={54} />
      <Vignette o={0.55} />
    </Stage>
  );
};

const SCENE_LIST: [number, React.FC][] = [
  [0, S0], [1, S1], [2, S2], [3, S3], [4, S4], [5, S5], [6, S6], [7, S7], [8, S8], [9, S9], [10, S10],
  [11, S11], [12, S12], [13, S13], [14, S14], [15, S15], [16, S16], [17, S17], [18, S18], [19, S19], [20, S20],
];
const SCENES: [number, number, React.FC][] = SCENE_LIST.map(([k, C]) => [cl(k), cl(k + 1), C]);

// ── captions (same look as the earlier videos): 1–3 words, the longest word in gold
type Chunk = { a: number; b: number; words: string[]; key: number };
const mkChunks = (WS: [number, number, string][]): Chunk[] => {
  const out: Chunk[] = [];
  let cur: [number, number, string][] = [];
  const clean = (w: string) => w.replace(/[«»،.:؟!؛…]/g, "").replace(/[ً-ْ]/g, "");
  const flush = () => {
    if (!cur.length) return;
    const words = cur.map((w) => w[2]);
    const key = words.reduce((k, w, i) => (clean(w).length > clean(words[k]).length ? i : k), 0);
    out.push({ a: cur[0][0], b: cur[cur.length - 1][1], words, key });
    cur = [];
  };
  for (const w of WS) {
    cur.push(w);
    if (/[،.:»؟!؛…]$/.test(w[2]) || cur.length >= 3 || w[1] - cur[0][0] > 1.1) flush();
  }
  flush();
  return out.map((c, i) => ({ ...c, a: Math.max(0, c.a - 0.05), b: i + 1 < out.length ? Math.min(out[i + 1].a - 0.05, c.b + 1.2) : c.b + 0.6 }));
};
// spoken Persian-calendar years are shown as digits
const YEARS: [number, number, string][] = [[9, 15, "۱۳۳۲،"], [41, 47, "۱۳۶۳،"], [81, 87, "۱۳۸۲،"]];
const mergeYears = (WS: [number, number, string][]) => {
  const out: [number, number, string][] = [];
  for (let i = 0; i < WS.length; i++) {
    const y = YEARS.find((g) => g[0] === i);
    if (y) { out.push([WS[y[0]][0], WS[y[1]][1], y[2]]); i = y[1]; } else out.push(WS[i]);
  }
  return out;
};
const CHUNKS = mkChunks(mergeYears(WORDS));
const show = (w: string) => w.replace(/[«»]/g, "").replace(/[ً-ْ]/g, "");
const Captions: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const c = CHUNKS.find((k) => t >= k.a && t < k.b);
  if (!c) return null;
  const pop2 = interpolate(t - c.a, [0, 0.12], [0.86, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 300 }}>
      <div style={{ direction: "rtl", fontFamily: FONT_NUM, fontSize: 58, lineHeight: 1.25, textAlign: "center", padding: "0 120px", whiteSpace: "nowrap", transform: `scale(${pop2})`,
        WebkitTextStroke: "9px #000", paintOrder: "stroke fill", textShadow: "0 5px 0 rgba(0,0,0,0.4)" }}>
        {c.words.map((w, i) => <span key={i} style={{ color: i === c.key ? "#ffcc33" : "#ffffff" }}>{show(w)}{i < c.words.length - 1 ? " " : ""}</span>)}
      </div>
    </AbsoluteFill>
  );
};

export const V21: React.FC<{ withAudio: boolean }> = ({ withAudio }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => <Sequence key={i} from={fr(a)} durationInFrames={Math.max(1, fr(b) - fr(a))}><SceneStart.Provider value={fr(a) / FPS}><C /></SceneStart.Provider></Sequence>)}
    <Captions />
    {withAudio && <Audio src={staticFile("vo21/narration.mp3")} />}
  </AbsoluteFill>
);

// ── cover: Maryam today under the flag, the title and the question
export const V21Cover: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <SceneStart.Provider value={2}><CoverInner /></SceneStart.Provider>
  </AbsoluteFill>
);
const CoverInner: React.FC = () => {
  const t = 2;
  return (
    <Stage>
      <defs><radialGradient id="v21cv" cx="0.5" cy="0.45" r="0.75"><stop offset="0" stopColor="#5a3a6a" /><stop offset="1" stopColor="#120a18" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#v21cv)" />
      <Rays x={540} y={1000} t={t} c="#c8a0e0" o={0.12} />
      {[0, 1].map((i) => <MekFlag key={i} x={i ? 800 : 30} y={760} w={250} t={t + i} />)}
      <Shadow o={0.85}>{[0, 1, 2, 3, 4, 5].map((i) => <At key={i} x={60 + i * 192} y={1580} h={520} flip={i > 2}><Fighter kind={i % 2 ? "woman" : "man"} seed={i} rifle={false} /></At>)}</Shadow>
      <g style={{ filter: "grayscale(1)" }}><Framed x={840} y={900} w={230} k={1} rot={6} label="مسعود؟"><Rajavi variant="uniform" mood="stern" /></Framed></g>
      <Txt x={980} y={800} s={170} fill="#ffcc33" stroke="#000" sw={12}>؟</Txt>
      <At x={500} y={1610} h={1040}><Maryam variant="today" mood="smile" /></At>
      <Txt x={540} y={430} s={170} fill="#ffcc33" stroke="#000" sw={16}>مریم رجوی</Txt>
      <Txt x={540} y={570} s={74} fill="#fff" stroke="#000" sw={11}>رهبر مجاهدین خلق کیه؟</Txt>
      <g transform="translate(540 1720)">
        <rect x={-300} y={-58} width={600} height={100} rx={18} fill="#c4161c" stroke={INK} strokeWidth={6} />
        <Txt x={0} y={14} s={54} fill="#fff">از ۱۳۳۲ تا امروز</Txt>
      </g>
      <Vignette o={0.4} />
    </Stage>
  );
};
