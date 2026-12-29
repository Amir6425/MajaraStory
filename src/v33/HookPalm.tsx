import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { Cam, Flash, Stage, Vignette } from "../v17/Video";
import { Hand, Limb, V } from "../characters/Human";
import { KR } from "../characters/KhmerCast";
import { Birds, Palm, Palm5, Road, StiltHut } from "./props";

// New hook for V33: «کفِ دستت رو نگاه کن. اگه نرمه، توی این کشور می‌کشتنت!» (public/vo-kr/hook-palm.mp3).
// The viewer's own hand, seen through their eyes: they open it, a soldier takes the wrist, feels the palm, looks up;
// on «می‌کُشتنت» the world turns red and the hand drops. Nothing is shown, only implied.
export const HOOK_PALM_FRAMES = 132; // 4.4 s; the voice is 4.32 s
const INK = "#1d1512", FPS = 30;
const CUT = 1.68, SOFT = 2.02, COUNTRY = 2.73, KILL = 3.45, HIT = 3.6;
const L: [string, number, string][][] = [
  [["کفِ", -0.1, "#ffcc33"], ["دستت", 0.36, "#ffcc33"], ["رو", 0.81, "#fff"]], [["نگاه", 0.88, "#fff"], ["کن", 1.17, "#fff"]],
  [["اگه", 1.73, "#fff"], ["نرمه،", 2.02, "#ffcc33"]], [["توی", 2.73, "#fff"], ["این", 2.91, "#fff"], ["کشور", 3.09, "#fff"]], [["می‌کشتنت!", 3.45, "#ff4a3a"]],
];
const o = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const lin = (t: number, a: number, b: number, v0: number, v1: number) => interpolate(t, [a, b], [v0, v1], o);
const lerp = (t: number, a: number, b: number, v0: number, v1: number) => interpolate(t, [a, b], [v0, v1], { ...o, easing: Easing.bezier(0.45, 0, 0.25, 1) });
const outB = (t: number, a: number, b: number, v0: number, v1: number) => interpolate(t, [a, b], [v0, v1], { ...o, easing: Easing.out(Easing.back(1.4)) });
const SKIN = "#dcb088", SLEEVE = "#eee9dc", KRS = "#b88458", CLOTH = "#33313a";

const Village: React.FC<{ t: number; red: number }> = ({ t, red }) => (
  <g>
    <defs><linearGradient id="hpS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a1420" /><stop offset="0.36" stopColor="#a8442c" /><stop offset="0.56" stopColor="#f0a058" /></linearGradient>
      <linearGradient id="hpR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a0508" /><stop offset="0.6" stopColor="#d81a16" /><stop offset="1" stopColor="#7a0a0a" /></linearGradient></defs>
    <rect x={-300} y={-300} width={1700} height={2500} fill="url(#hpS)" /><circle cx={560} cy={900} r={190} fill="#ffd28a" opacity={0.85} />
    <Birds t={t} y={640} c="#2a1416" />
    <Palm x={70} y={1130} h={600} t={t} tone="#3a2a22" trunk="#2e1e18" /><Palm x={1020} y={1130} h={520} t={t} tone="#3a2a22" trunk="#2e1e18" />
    <g style={{ filter: "brightness(0.62) sepia(0.3)" }}><StiltHut x={250} y={1140} s={0.62} /><StiltHut x={860} y={1130} s={0.5} /></g>
    <Road y={1110} c="#8a5a3e" dust="#6a402a" />
    {red > 0 && <rect x={-300} y={-300} width={1700} height={2500} fill="url(#hpR)" opacity={red} />}
  </g>
);
// the soldier's hand closed round the viewer's wrist: back of the hand on the left, four fingers across the front
const WristGrip: React.FC<{ x: number; y: number; open: number }> = ({ x, y, open }) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
    <path d="M -168 -40 C -150 -74 -112 -84 -84 -74 L -70 74 C -104 92 -150 78 -170 46 Z" fill={KRS} stroke={INK} strokeWidth={9} />
    {[-58, -19, 20, 58].map((fy, i) => { const l = [186, 204, 198, 168][i] * (1 - open * 0.55); return <g key={i} transform={`translate(-104 ${fy}) rotate(${[-5, -2, 2, 6][i] - open * 14})`}><rect x={0} y={-21} width={l} height={42} rx={21} fill={KRS} stroke={INK} strokeWidth={9} /><path d={`M ${l * 0.46} -13 q 7 13 0 26 M ${l - 24} -9 q 12 9 0 18`} stroke="#5a3420" strokeWidth={4} fill="none" opacity={0.55} /></g>; })}
    <path d="M -162 -34 C -146 -66 -112 -76 -92 -68 L -82 66 C -108 82 -146 70 -162 42 Z" fill={KRS} /><path d="M -160 30 Q -124 74 -86 66 L -88 40 Q -124 52 -160 10 Z" fill="#5a3420" opacity={0.22} />
  </g>
);

const Shot1: React.FC<{ t: number }> = ({ t }) => {
  const up = lerp(t, -0.45, 0.5, 560, 0), op = lerp(t, 0.12, 0.75, 0.62, 1), ring = lerp(t, 0.5, 1.05, 0, 1);
  return <Stage>
    <Cam z={lin(t, 0, CUT, 1, 1.05)} cy={1100}>
      <Village t={t} red={0} />
      {[[165, 0, 0.1], [930, 4, 0.4]].map(([x, s, ph]) => <KR key={x} seed={s} view="front" x={x} y={1190 + t * 34} h={620 + t * 62} walk={t * 1.25 + ph} />)}
      <g transform={`translate(${Math.sin(t * 2.2) * 5} ${up})`}>
        <Palm5 x={540} y={1130} s={2.05} rot={lerp(t, 0, 0.8, -9, -2) + Math.sin(t * 2.6)} skin={SKIN} sleeve={SLEEVE} open={op} />
        {ring > 0 && <path d="M 700 1110 C 716 1290 610 1390 510 1380 C 390 1368 340 1220 376 1090 C 410 980 600 950 668 1036 C 700 1080 706 1130 694 1180" fill="none" stroke="#ffcc33" strokeWidth={13} strokeLinecap="round" pathLength={1} strokeDasharray={`${ring} 1.2`} opacity={0.95} />}
      </g>
    </Cam><Vignette o={0.5} /></Stage>;
};
const Shot2: React.FC<{ t: number }> = ({ t }) => {
  const red = t >= HIT ? 1 : 0, sil = red ? { filter: "brightness(0.07)" } : undefined;
  const grab = lerp(t, CUT - 0.08, CUT + 0.2, 0, 1), rub = t > SOFT - 0.1 && t < COUNTRY ? Math.sin((t - SOFT) * 11) * 24 : 0;
  const touch = lerp(t, SOFT - 0.24, SOFT, 0, 1) * (1 - lerp(t, COUNTRY - 0.06, COUNTRY + 0.24, 0, 1));
  const eye = lerp(t, COUNTRY - 0.05, COUNTRY + 0.16, 0, 1), yank = lerp(t, KILL - 0.02, HIT, 0, 1), fall = interpolate(t, [HIT + 0.06, 4.35], [0, 1], { ...o, easing: Easing.in(Easing.quad) });
  const jolt = t > CUT + 0.12 && t < CUT + 0.42 ? Math.sin((t - CUT) * 60) * 9 * (1 - (t - CUT - 0.12) / 0.3) : 0;
  const sx = 335 + yank * 14, hx = 745 + jolt - yank * 62, hy = 1150 + yank * 34; // soldier, the viewer's palm
  const wrist: V = [hx - 128 - (1 - grab) * 210 - fall * 40, hy + 312 + (1 - grab) * 190 + fall * 60];
  const shake = t > HIT && t < HIT + 0.4 ? Math.sin(t * 95) * 20 * (1 - (t - HIT) / 0.4) : 0;
  const tip: V = [hx - 26 + rub, hy + 26 + Math.abs(rub) * 0.3], rh: V = [250 + (tip[0] - 150 - 250) * touch, 1480 + (tip[1] + 74 - 1480) * touch];
  const shR: V = [sx - 116, 1096], shL: V = [sx + 116, 1096];
  const w: V[] = [[0, 50], [0.2, 48], [0.5, 42], [0.7, 45], [1, 40]];
  return <Stage>
    <Cam z={lin(t, CUT, HIT, 1, 1.05) + red * 0.05} cy={1050} dx={shake}>
      <Village t={t} red={red} />
      <g style={sil}>
        {[[90, 1, 660], [965, 4, 700]].map(([x, s, h]) => <KR key={x} seed={s} x={x} y={1240} h={h} />)}
        <KR arms={false} gun={false} seed={0} shirt={CLOTH} x={sx} y={2250 + lerp(t, CUT - 0.1, CUT + 0.25, 50, 0)} h={1540} look={(1 - eye) * 1.7} headRot={(1 - eye) * 7} blink={eye * 0.3} mood="stern" />
        <Limb p={[shL, [sx + 178, 1360], [wrist[0] - 34, wrist[1] + 4]]} w={w} k={70} c={CLOTH} outer={1} open={0.2} />
      </g>
      <g transform={`translate(${fall * 60} ${fall * 1000}) rotate(${fall * 24} ${hx} ${hy + 400})`}><Palm5 x={hx} y={hy} s={1.72} rot={lerp(t, CUT, CUT + 0.3, -8, 3) - yank * 9} skin={SKIN} sleeve={SLEEVE} open={1 - lerp(t, CUT + 0.05, CUT + 0.2, 0, 0.1) - yank * 0.12 - fall * 0.25} />
        {touch > 0.9 && <ellipse cx={tip[0]} cy={tip[1]} rx={30} ry={17} fill="#8a4a30" opacity={0.3} />}</g>
      <g style={sil}>
        <WristGrip x={wrist[0] + 128} y={wrist[1] - 14} open={Math.max(1 - grab, Math.min(1, fall * 3))} />
        <g transform={`translate(${rh[0]} ${rh[1]}) rotate(${-90 * touch + 8 * touch}) scale(3.7)`}><Hand kind={touch > 0.25 ? "point" : "relax"} skin={KRS} m={-1} /></g>
        <Limb p={[shR, [sx - 176 + touch * 60, 1345], rh]} w={w} k={70} c={CLOTH} outer={-1} open={0.2} />
      </g>
    </Cam><Flash t={t} at={HIT} d={0.1} color="#ff5038" /><Vignette o={red ? 0.7 : 0.5} /></Stage>;
};
const Title: React.FC<{ t: number }> = ({ t }) => {
  const rows = t < CUT ? L.slice(0, 2) : L.slice(2);
  return <AbsoluteFill style={{ alignItems: "center", paddingTop: 150 }}><div style={{ direction: "rtl", fontFamily: FONT_NUM, fontSize: 100, lineHeight: 1.18, textAlign: "center", WebkitTextStroke: "13px #000", paintOrder: "stroke fill" }}>
    {rows.map((l, i) => { const big = l.length === 1; return <div key={i} style={{ fontSize: big ? 132 : undefined, lineHeight: big ? 1.1 : undefined }}>{l.map(([w, a, c]) => { const k = lin(t, a - 0.06, a + 0.08, 0, 1); return <span key={w} style={{ color: big && t >= HIT ? "#fff" : c, opacity: k, display: "inline-block", transform: `scale(${big ? outB(t, a - 0.06, a + 0.16, 1.5, 1) : 0.85 + 0.15 * k})` }}>{w}{"\u00a0"}</span>; })}</div>; })}
  </div></AbsoluteFill>;
};
export const HookPalm: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => {
  const t = useCurrentFrame() / FPS;
  return <AbsoluteFill style={{ background: "#000" }}>{t < CUT ? <Shot1 t={t} /> : <Shot2 t={t} />}<Title t={t} />{withAudio && <Audio src={staticFile("vo-kr/hook-palm.mp3")} />}</AbsoluteFill>;
};
