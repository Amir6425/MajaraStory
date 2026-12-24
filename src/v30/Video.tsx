import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { handRig, rp } from "../characters/AlcatrazCast";
import { Box, Durrani, Harem, HatAt, Jazayerchi, LiftArms, liftHandY, MShah, MughalSoldier, MughalTurban, Musician, Nader, NaderiCap, Ranjit, Victoria } from "../characters/NaderCast";
import { At, Cam, Counter, Crop, Flash, Shadow, Stage, Stamp, Txt, Vignette } from "../v17/Video";
import { PhotoFrame } from "../v16/Video";
import { Chest, Court, FireCamel, Horse, Khorasan, KohINoor, PeacockThrone, QueenCrown, RedFort, Sheep, TajMahal, Tent, TowerLondon, WarElephant } from "./props";
import { AUDIO_LEN, LINES, NAR_END, WORDS } from "./words";

// Video 30 — «نادرشاه و الماسِ کوهِ نور» (1739). An Iranian subject: Shamsi years on screen and in the narration.
// Instagram cut (the ready follow end card and the MajaraStory watermark are added after the render). Narration: Peyman,
// one take with lines 3–4 re-done in context, house rhythm (tools/narration/build-nader.py). One scene per narrated line,
// cut on the word (WORDS[i][0] = start of word i, LINES[k] = first word of line k). The caption band (y 1490–1670) is
// kept clear of key action; framed portraits always show the whole head and shoulders, no character zoom-ins.

const W = 1080, H = 1920, FPS = 30;
const INK = "#1d1512";
const GOLD = "#d8b048";
const TAIL = 0.5;
export const V30_FRAMES = Math.round((AUDIO_LEN + TAIL) * FPS);
const fr = (t: number) => Math.min(V30_FRAMES, Math.round(t * FPS));
const wn = (i: number) => WORDS[i][0];
const we = (i: number) => WORDS[i][1];
const cutN = (n: number) => (n === 0 ? 0 : Math.max(WORDS[n - 1][1] + 0.04, WORDS[n][0] - 0.03));
const cl = (k: number) => cutN(LINES[k]);
const T0 = V30_FRAMES / FPS;
const SceneStart = React.createContext(0);
const useT = () => React.useContext(SceneStart) + useCurrentFrame() / FPS;
const ease = Easing.bezier(0.45, 0, 0.25, 1);
const lin = (t: number, a: number, b: number, v0: number, v1: number) => interpolate(t, [a, Math.max(b, a + 0.01)], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
const lerp = (t: number, a: number, b: number, v0: number, v1: number) => interpolate(t, [a, Math.max(b, a + 0.01)], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
const pop = (t: number, a: number, d = 0.35) => interpolate(t, [a, a + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.back(1.8)) });
const blinkAt = (t: number, seed = 0) => { const k = (t * 30 + seed * 37) % 110; return k < 5 ? 1 - Math.abs(k - 2.5) / 2.5 : 0; };
const talkAt = (t: number) => ((Math.sin(t * 19) + 1) / 2) * (0.6 + 0.4 * Math.sin(t * 7.3));
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const noHarakat = (s: string) => s.replace(/[ً-ْ]/g, "");
const fa = (n: number) => n.toLocaleString("fa-IR");
// a walk from x0 to x1 between t0 and t1: position, leg phase (undefined when standing) and the bob
const walk = (t: number, t0: number, t1: number, x0: number, x1: number, rate = 8) => {
  const moving = t > t0 && t < t1;
  return { x: x0 + (x1 - x0) * lin(t, t0, t1, 0, 1), step: moving ? (t - t0) * rate : undefined, bob: moving ? Math.abs(Math.sin((t - t0) * rate)) : 0 };
};

// ── shared pieces ────────────────────────────────────────────────────────────────────────────────────────────────
const BG: React.FC<{ id: string; stops: [number, string][] }> = ({ id, stops }) => (
  <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{stops.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}</linearGradient></defs><rect x={-400} y={-400} width={W + 800} height={H + 800} fill={`url(#${id})`} /></g>
);
const Label: React.FC<{ x: number; y: number; k: number; text: string; bg?: string; fg?: string; s?: number; rot?: number }> = ({ x, y, k, text, bg = "#111", fg = "#ffcc33", s = 50, rot = 0 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
    <rect x={-(text.length * s * 0.29 + 36)} y={-s * 0.88} width={text.length * s * 0.58 + 72} height={s * 1.5} rx={s * 0.36} fill={bg} stroke={fg} strokeWidth={5} opacity={0.95} />
    <Txt x={0} y={s * 0.28} s={s} fill={fg}>{text}</Txt>
  </g>
) : null;
const DateTag: React.FC<{ x: number; y: number; k: number; text: string }> = ({ x, y, k, text }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-text.length * 15 - 40} y={-52} width={text.length * 30 + 80} height={88} rx={12} fill="#111" stroke="#ffcc33" strokeWidth={5} opacity={0.94} />
    <rect x={-text.length * 15 - 40} y={28} width={text.length * 30 + 80} height={10} fill="#b01c22" />
    <Txt x={0} y={10} s={50} fill="#ffcc33">{text}</Txt>
  </g>
) : null;
// an info card: a small heading and a line of detail (the extra facts on screen)
const Info: React.FC<{ x: number; y: number; k: number; head: string; body: string; w?: number }> = ({ x, y, k, head, body, w = 860 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k})`} opacity={Math.min(1, k * 1.5)}>
    <rect x={-w / 2} y={-70} width={w} height={150} rx={22} fill="#111" opacity={0.9} stroke={GOLD} strokeWidth={5} />
    <rect x={w / 2 - 22} y={-70} width={22} height={150} rx={6} fill="#b01c22" />
    <Txt x={0} y={-14} s={40} fill="#ffcc33">{head}</Txt>
    <Txt x={0} y={46} s={31} fill="#fff">{body}</Txt>
  </g>
) : null;
const Defs: React.FC = () => (
  <defs>
    <filter id="v30blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="30" /></filter>
    <filter id="v30soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8" /></filter>
    <filter id="v30glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40" /></filter>
  </defs>
);
const Glow: React.FC<{ x: number; y: number; r: number; c: string; o?: number }> = ({ x, y, r, c, o = 0.5 }) => <circle cx={x} cy={y} r={r} fill={c} opacity={o} filter="url(#v30glow)" />;
const Stars: React.FC<{ n?: number; h?: number; t?: number }> = ({ n = 70, h = 900, t = 0 }) => <g>{Array.from({ length: n }, (_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 50) * h} r={1.2 + rnd(i + 9) * 2.4} fill="#fff" opacity={0.35 + 0.5 * Math.abs(Math.sin(t * 1.5 + i))} />)}</g>;
const Dust: React.FC<{ t: number; x: number; y: number; w: number; h: number; o?: number; c?: string }> = ({ t, x, y, w, h, o = 0.6, c = "#fff6d8" }) => (
  <g>{Array.from({ length: 36 }, (_, i) => <circle key={i} cx={x + rnd(i) * w + Math.sin(t * 0.8 + i) * 12} cy={y + ((rnd(i + 3) * h + t * 14) % h)} r={1.5 + rnd(i + 6) * 2.5} fill={c} opacity={o * (0.4 + 0.6 * Math.abs(Math.sin(t + i)))} />)}</g>
);
const Smoke: React.FC<{ t: number; x: number; y: number; o?: number; s?: number; c?: string }> = ({ t, x, y, o = 0.5, s = 1, c = "#5a524c" }) => (
  <g opacity={o} filter="url(#v30soft)">{Array.from({ length: 6 }, (_, i) => { const k = ((t * 0.35 + i / 6) % 1); return <circle key={i} cx={x + Math.sin(i * 2 + t) * 30 * s + k * 60 * s} cy={y - k * 380 * s} r={(40 + k * 90) * s} fill={c} opacity={1 - k} />; })}</g>
);
const Moon: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 50 }) => <g><circle cx={x} cy={y} r={r * 3} fill="#dfe8ff" opacity={0.07} /><circle cx={x} cy={y} r={r * 1.6} fill="#dfe8ff" opacity={0.1} /><circle cx={x} cy={y} r={r} fill="#f2f0e4" /></g>;
// a figure kneeling or sitting cross-legged: the rig cut at the hips, the skirt spread on the floor
const Seated: React.FC<{ id: string; x: number; y: number; h: number; c: string; bow?: number; children: React.ReactElement<{ height?: number }> }> = ({ id, x, y, h, c, bow = 0, children }) => {
  const drop = (772 - 620) * h / 800 * 0.8;
  const cut = y - (772 - 630) * h / 800 + drop;
  return (
    <g>
      <ellipse cx={x} cy={y + 6} rx={h * 0.26} ry={h * 0.035} fill="#000" opacity={0.25} />
      <path d={`M ${x - h * 0.24} ${y} C ${x - h * 0.24} ${cut - h * 0.02} ${x - h * 0.12} ${cut - h * 0.05} ${x} ${cut - h * 0.05} C ${x + h * 0.12} ${cut - h * 0.05} ${x + h * 0.24} ${cut - h * 0.02} ${x + h * 0.24} ${y} Z`} fill={c} stroke={INK} strokeWidth={4} />
      <defs><clipPath id={id}><rect x={x - h} y={y - h * 1.6} width={h * 2} height={cut + h * 0.02 - (y - h * 1.6)} /></clipPath></defs>
      <g clipPath={`url(#${id})`}><g transform={`rotate(${bow} ${x} ${cut})`}><At x={x} y={y + drop} h={h}>{children}</At></g></g>
    </g>
  );
};
// only the headgear of a rig, so it can come off and change hands (placed exactly like the rig with At)
const HatOnly: React.FC<{ kind: "naderi" | "mughal"; height?: number }> = ({ kind, height = 800 }) => (
  <Box height={height}>{kind === "naderi" ? <NaderiCap y={-4} /> : <MughalTurban y={2} />}</Box>
);
// a rider on a horse: the rig cut at the hips sits in the saddle, the leg hangs over the flank
const Rider: React.FC<{ id: string; x: number; y: number; s: number; step?: number; coat: string; boot?: string; children: React.ReactElement<{ height?: number }>; color?: string; flip?: boolean }> = ({ id, x, y, s, step, coat, boot = "#3a1a14", children, color, flip }) => {
  const bob = step === undefined ? 0 : -Math.abs(Math.sin(step)) * 6 * s;
  const h = 300 * s, sx = x + (flip ? 5 : -5) * s, sy = y - 262 * s + bob;
  const ry = sy + (772 - 600) * h / 800, cut = sy + (618 - 600) * h / 800;
  const d = flip ? -1 : 1;
  return (
    <g>
      <g transform={`translate(0 ${bob})`}><g transform={`translate(${x} ${y - bob}) scale(${d} 1) translate(${-x} ${-y + bob})`}><Horse x={x} y={y - bob} s={s} step={step ?? 0} color={color} /></g></g>
      <defs><clipPath id={id}><rect x={sx - h} y={sy - h * 1.4} width={h * 2} height={cut - (sy - h * 1.4)} /></clipPath></defs>
      <g clipPath={`url(#${id})`}><At x={sx} y={ry} h={h}>{children}</At></g>
      {/* the leg over the flank: thigh forward, the shin down to the stirrup */}
      <path d={`M ${sx} ${sy - 4 * s} L ${sx + d * 40 * s} ${sy + 50 * s} L ${sx + d * 22 * s} ${sy + 112 * s}`} stroke={coat} strokeWidth={28 * s} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={`M ${sx} ${sy - 4 * s} L ${sx + d * 40 * s} ${sy + 50 * s} L ${sx + d * 22 * s} ${sy + 112 * s}`} stroke={INK} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.4} />
      <path d={`M ${sx + d * 6 * s} ${sy + 92 * s} L ${sx + d * 38 * s} ${sy + 92 * s} L ${sx + d * 44 * s} ${sy + 124 * s} L ${sx + d * 6 * s} ${sy + 124 * s} Z`} fill={boot} stroke={INK} strokeWidth={3} />
      <path d={`M ${sx + d * 10 * s} ${sy + 130 * s} h ${d * 36 * s}`} stroke="#c8c8c8" strokeWidth={5 * s} />
    </g>
  );
};
// a small soldier for the armies (feet at 0, about 100 tall at s = 1). Iran: Nader's men in war gear — a spiked steel
// helmet with a mail aventail, a mail shirt over the coat, a round steel shield and spear or the long jazayer musket.
// India: a Mughal soldier — a turban, a quilted coat, a dhal shield, a talwar or a spear.
const Mini: React.FC<{ x: number; y: number; s: number; side: "ir" | "in"; ph?: number; fall?: number; seed?: number; run?: number; fire?: number }> = ({ x, y, s, side, ph = 0, fall = 0, seed = 0, run = 0, fire = 0 }) => {
  const sw = Math.sin(ph) * (run ? 26 : 10);
  const coat = side === "ir" ? ["#2a3e6a", "#8a1c22", "#3a4a2a"][seed % 3] : ["#c8a46a", "#8a6a8a", "#6a8a6a", "#e8d8b0"][seed % 4];
  const skin = side === "ir" ? "#cf9e78" : "#b88460";
  const gun = side === "ir" && seed % 3 === 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${fall * (seed % 2 ? 85 : -85)} 0 0)`}>
      <path d={`M -6 -40 L ${-8 + sw * 0.5} 0 M 6 -40 L ${8 - sw * 0.5} 0`} stroke={side === "ir" ? "#1a1410" : "#e8e0d0"} strokeWidth={8} strokeLinecap="round" />
      <path d="M -16 -76 C -18 -60 -16 -48 -18 -36 L 18 -36 C 16 -48 18 -60 16 -76 Z" fill={coat} stroke={INK} strokeWidth={2.5} />
      {side === "ir" && <g><path d="M -16 -74 C -17 -62 -16 -54 -17 -46 L 17 -46 C 16 -54 17 -62 16 -74 Z" fill="#8a9098" stroke={INK} strokeWidth={2} /><rect x={-17} y={-50} width={34} height={5} fill="#b01c22" /></g>}
      {side === "ir" && <path d="M -12 -94 C -14 -80 -12 -76 -10 -74 L 10 -74 C 12 -76 14 -80 12 -94 Z" fill="#7a8088" stroke={INK} strokeWidth={1.5} />}
      <circle cx={0} cy={-88} r={11} fill={skin} stroke={INK} strokeWidth={2.5} />
      {side === "ir" ? <g><path d="M -12 -92 C -12 -110 12 -110 12 -92 Z" fill="#b0b6be" stroke={INK} strokeWidth={2} /><path d="M -1.5 -106 L 0 -120 L 1.5 -106 Z" fill="#c8ccd4" stroke={INK} strokeWidth={1} /><path d="M 4 -104 C 8 -114 14 -120 20 -124" stroke="#141414" strokeWidth={3} fill="none" /><path d="M -1 -92 v 9" stroke="#8a9098" strokeWidth={2} /></g>
        : <path d="M -14 -92 C -16 -110 16 -110 14 -92 C 8 -88 -8 -88 -14 -92 Z" fill={["#f0ece2", "#e8a040", "#c84a3a"][seed % 3]} stroke={INK} strokeWidth={2} />}
      {side === "ir" ? (gun
        ? <g><path d={`M 6 -62 L ${46 + run * 4} -84`} stroke="#4a2e1a" strokeWidth={5} strokeLinecap="round" /><path d={`M 30 -76 L ${58 + run * 4} -90`} stroke="#3a3a3e" strokeWidth={3} />{fire > 0 && <g opacity={fire}><circle cx={64} cy={-93} r={7} fill="#ffd060" /><circle cx={80} cy={-100} r={14 + (1 - fire) * 16} fill="#e8e4dc" opacity={0.7} /></g>}</g>
        : <g><path d={`M 14 -70 L ${18 + run * 10} -150`} stroke="#4a2e1a" strokeWidth={4} /><path d={`M ${16 + run * 10} -150 l 2 -12 l 3 12 Z`} fill="#c8ccd4" /><circle cx={-16} cy={-60} r={13} fill="#a8aeb6" stroke={INK} strokeWidth={2} /><circle cx={-16} cy={-60} r={4} fill={GOLD} /></g>)
        : <path d={`M 14 -66 L 30 -140`} stroke="#5a5e64" strokeWidth={3} />}
      {side === "in" && seed % 2 === 0 && <circle cx={-18} cy={-62} r={11} fill="#3a2a1a" stroke={GOLD} strokeWidth={2} />}
    </g>
  );
};
const Banner: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; lion?: boolean }> = ({ x, y, s = 1, t, c = "#b01c22", lion }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 0 V -260" stroke="#4a3220" strokeWidth={6} /><circle cx={0} cy={-264} r={8} fill={GOLD} />
    <path d={`M 0 -256 C 40 ${-262 + Math.sin(t * 5) * 8} 80 ${-250 + Math.sin(t * 5 + 1) * 10} 120 ${-232 + Math.sin(t * 5 + 2) * 10} L 0 -170 Z`} fill={c} stroke={INK} strokeWidth={3} />
    {lion && <g transform="translate(42 -220)"><circle r={14} fill={GOLD} /><path d="M -18 8 h 34 l -4 -10 h -26 Z" fill="#f4d878" /></g>}
  </g>
);
const Hourglass: React.FC<{ x: number; y: number; s?: number; k: number; rot?: number }> = ({ x, y, s = 1, k, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-80} y={-150} width={160} height={20} rx={6} fill="#6a3a1a" stroke={INK} strokeWidth={4} />
    <rect x={-80} y={130} width={160} height={20} rx={6} fill="#6a3a1a" stroke={INK} strokeWidth={4} />
    <path d="M -60 -130 C -60 -40 -10 -20 -8 0 C -10 20 -60 40 -60 130 L 60 130 C 60 40 10 20 8 0 C 10 -20 60 -40 60 -130 Z" fill="#e8f0f4" opacity={0.6} stroke={INK} strokeWidth={4} />
    <path d={`M ${-50 * (1 - k)} ${-120 + k * 100} L ${50 * (1 - k)} ${-120 + k * 100} L 0 -4 Z`} fill="#e8c070" opacity={k < 0.98 ? 1 : 0} />
    <path d={`M -54 126 L 54 126 L ${30 * (1 - k * 0.6)} ${126 - k * 90} L ${-30 * (1 - k * 0.6)} ${126 - k * 90} Z`} fill="#e8c070" />
    {k < 0.98 && <path d="M 0 0 V 124" stroke="#e8c070" strokeWidth={4} />}
  </g>
);
const Notes: React.FC<{ t: number; x: number; y: number; o?: number }> = ({ t, x, y, o = 1 }) => (
  <g opacity={o}>{Array.from({ length: 6 }, (_, i) => { const k = (t * 0.5 + i / 6) % 1; return <g key={i} transform={`translate(${x + Math.sin(k * 6 + i) * 60 + i * 12} ${y - k * 360}) rotate(${Math.sin(k * 8) * 15})`} opacity={Math.sin(k * Math.PI)}><circle cx={0} cy={0} r={14} fill="#ffcc33" stroke={INK} strokeWidth={3} /><path d="M 12 0 V -50 L 34 -40" stroke={INK} strokeWidth={4} fill="none" /></g>; })}</g>
);
// the diamond's rays when it is revealed
const Rays: React.FC<{ x: number; y: number; k: number; t: number; r?: number }> = ({ x, y, k, t, r = 600 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) rotate(${t * 12})`} opacity={k}>
    {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M 0 0 L ${r} -30 L ${r} 30 Z`} fill="#fff6d0" opacity={0.18} transform={`rotate(${i * (360 / 14)})`} />)}
  </g>
) : null;

// ── hook title: the sentence, word by word at the top ─────────────────────────────────────────────────────────────
const HookTitle: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const gold = new Set([0, 2, 5]);
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 200 }}>
      <div style={{ direction: "rtl", fontFamily: FONT_NUM, fontSize: 82, lineHeight: 1.18, textAlign: "center", WebkitTextStroke: "11px #000", paintOrder: "stroke fill", textShadow: "0 6px 0 rgba(0,0,0,0.35)" }}>
        {[[0, 1, 2], [3, 4, 5, 6, 7], [8, 9]].map((ln, li) => (
          <div key={li}>
            {ln.map((i) => {
              const k = Math.min(1, Math.max(0, (t - wn(i) + 0.06) / 0.14));
              return <span key={i} style={{ color: gold.has(i) ? "#ffcc33" : "#fff", opacity: k, display: "inline-block", transform: `scale(${0.85 + 0.15 * k})` }}>{noHarakat(WORDS[i][2])}{"\u00a0"}</span>;
            })}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ── S0 «الماسی که نادرشاه از توی عمامه‌ی پادشاه هند بیرون کشید.» — Nader's tent at night, lamplight: he holds the
// gold Mughal turban in both hands and unwinds it; on «بیرون» the diamond slips out of the folds, on «کشید» he lifts it
// up into the light and the rays fan out.
const S0: React.FC = () => {
  const t = useT();
  const a = cl(0), b = cl(1), out = wn(8) - 0.05, lift = wn(9);
  const raise = lerp(t, lift - 0.1, lift + 0.45, 0, 1);
  const NX = 470, NY = 1470, NH = 860;
  const [hx, hy] = rp(NX, NY, NH, ...handRig("R", 30 + raise * 120));
  const turbanPos = rp(NX, NY, NH, 200, 560);
  const unwind = lin(t, a + 0.4, out, 0, 1);
  const gemY = lerp(t, out, out + 0.3, turbanPos[1] - 40, turbanPos[1] - 70);
  const gx = raise > 0 ? hx : turbanPos[0] + 30, gy = raise > 0 ? hy - 30 : gemY;
  return (
    <Stage>
      <Defs />
      <Cam z={lin(t, a, b, 1.06, 1.0)} cx={540} cy={1100}>
        <Tent inside night={0.7} t={t} />
        <Glow x={gx} y={gy} r={lin(t, out, lift + 0.3, 0, 360)} c="#e8f6ff" o={0.55} />
        <Rays x={gx} y={gy} k={lin(t, lift, lift + 0.4, 0, 1)} t={t} />
        <At x={NX} y={NY} h={NH}><Nader capOff mood={raise > 0.5 ? "smile" : "stern"} hold={raise === 0} aR={raise > 0 ? 30 + raise * 120 : undefined} look={raise > 0 ? 0.8 : 0.3} blink={blinkAt(t)} /></At>
        {raise === 0 && (
          <g>
            {/* the gold turban in his hands, its cloth unrolling to the carpet */}
            <g transform={`translate(${turbanPos[0] - 200 * NH / 1600} ${turbanPos[1] - 230 * NH / 1600 + 30})`}><svg width={NH / 2 * 0.5} height={NH * 0.5} viewBox="0 0 400 800" overflow="visible"><MughalTurban /></svg></g>
            <path d={`M ${turbanPos[0] + 60} ${turbanPos[1] - 20} C ${turbanPos[0] + 140} ${turbanPos[1] + 60 * unwind} ${turbanPos[0] + 60} ${turbanPos[1] + 200 * unwind} ${turbanPos[0] + 160 + Math.sin(t * 3) * 10} ${turbanPos[1] + 320 * unwind}`} stroke="#e8c86a" strokeWidth={30} fill="none" strokeLinecap="round" opacity={unwind > 0.02 ? 1 : 0} />
          </g>
        )}
        {raise > 0 && <path d={`M ${turbanPos[0] - 80} ${NY - 8} C ${turbanPos[0] + 60} ${NY - 30} ${turbanPos[0] + 200} ${NY - 4} ${turbanPos[0] + 320} ${NY - 16}`} stroke="#e8c86a" strokeWidth={26} fill="none" strokeLinecap="round" />}
        {t > out - 0.05 && <KohINoor x={gx} y={gy} s={raise > 0 ? 0.55 + raise * 0.15 : 0.45} glow={lin(t, out, lift + 0.3, 0.2, 1)} rot={Math.sin(t * 2) * 6} />}
      </Cam>
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S1 «نادر پسر یه چوپان فقیر از خراسان بود؛ که با قدرت شمشیرش، شاه ایران شد.» — dawn on the Khorasan steppe: the
// shepherd boy walks with his flock; on «شمشیرش» a blade sweeps across the frame and the same ground is now a camp —
// Nader the king, sword raised, his musketeers and banners behind him.
const S1: React.FC = () => {
  const t = useT();
  const a = cl(1), b = cl(2), sw = wn(21) - 0.1;
  const king = t > sw + 0.12;
  const w1 = walk(t, a, sw, 300, 520, 7);
  return (
    <Stage>
      <Defs />
      {!king ? (
        <Cam z={1.0 + lin(t, a, sw, 0, 0.04)} cx={540} cy={1200}>
          <Khorasan t={t} />
          {[[140, 1340, 1.3, 0], [360, 1400, 1.1, 1], [700, 1330, 1.2, 2], [820, 1420, 1.0, 3], [560, 1430, 0.9, 4]].map(([x, y, s, i]) => <Sheep key={i} x={(x as number) + lin(t, a, sw, 0, 60 + (i as number) * 8)} y={y as number} s={s as number} t={t + (i as number)} flip={(i as number) % 2 === 1} />)}
          <At x={w1.x} y={1440 - w1.bob * 6} h={620}><Nader young step={w1.step} mood="neutral" blink={blinkAt(t)} look={0.4} /></At>
          <Dust t={t} x={0} y={900} w={1080} h={600} o={0.4} />
        </Cam>
      ) : (
        <Cam z={lin(t, sw, b, 1.08, 1.0)} cx={540} cy={1200}>
          <Khorasan t={t} />
          {[[150, 1250], [320, 1230], [760, 1240], [930, 1250]].map(([x, y], i) => <Banner key={i} x={x} y={y} s={0.9} t={t + i} c={i % 2 ? "#b01c22" : "#c89a2a"} lion={i % 2 === 0} />)}
          {Array.from({ length: 12 }, (_, i) => <Mini key={i} x={70 + i * 86} y={1290 + (i % 2) * 20} s={1.05} side="ir" seed={i} ph={t * 2 + i} />)}
          <At x={540} y={1460} h={760}><Nader sword="drawn" aR={lerp(t, sw, sw + 0.5, 20, 130)} mood="stern" blink={blinkAt(t, 2)} talk={0} /></At>
        </Cam>
      )}
      {/* the sword sweep that changes the scene */}
      {t > sw - 0.15 && t < sw + 0.4 && <g opacity={1 - lin(t, sw + 0.15, sw + 0.4, 0, 1)}><path d={`M ${lin(t, sw - 0.15, sw + 0.15, -300, 1400)} 400 L ${lin(t, sw - 0.15, sw + 0.15, -500, 1200)} 1700`} stroke="#fff" strokeWidth={60} strokeLinecap="round" /></g>}
      <Flash t={t} at={sw + 0.1} d={0.3} />
      <Info x={540} y={330} k={pop(t, wn(13) - 0.1) * (king ? 0 : 1)} head="نادر، از ایلِ افشار" body="به دنیا اومده در دره‌گز، حدودِ سالِ ۱۰۶۷" />
      <DateTag x={540} y={330} k={king ? pop(t, wn(22) - 0.1) : 0} text="تاجگذاری، ۱۱۱۴" />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S2 «اون طرف مرز، امپراتوری گورکانی هند، یکی از ثروتمندترین کشورهای دنیا بود.» — an old parchment map: Iran on
// the left, the border is drawn in ink, the Mughal empire fills in gold; on «ثروتمندترین» coins rain into India.
const S2: React.FC = () => {
  const t = useT();
  const a = cl(2), b = cl(3), border = wn(27) - 0.2, fill = wn(29) - 0.1, rich = wn(33) - 0.1;
  const IRAN = "M 120 700 L 300 600 L 520 620 L 600 700 L 620 820 L 580 960 L 520 1080 L 380 1120 L 240 1080 L 150 960 L 110 820 Z";
  const INDIA = "M 640 700 L 760 640 L 900 680 L 980 780 L 1000 900 L 960 1000 L 900 1120 L 840 1260 L 800 1380 L 760 1300 L 720 1160 L 660 1060 L 620 960 L 620 820 Z";
  const fk = lin(t, fill, fill + 0.6, 0, 1);
  return (
    <Stage>
      <Defs />
      <Cam z={lin(t, a, b, 1.0, 1.08)} cx={700} cy={950}>
        <rect width={W} height={H} fill="#d8c49a" />
        {Array.from({ length: 60 }, (_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 7) * 1920} r={20 + rnd(i + 3) * 60} fill="#c8b080" opacity={0.25} />)}
        {/* the sea */}
        <path d="M 0 1100 C 200 1180 400 1180 560 1120 C 640 1160 700 1300 800 1400 C 880 1300 940 1200 1080 1150 L 1080 1920 L 0 1920 Z" fill="#8aa8b0" opacity={0.75} />
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${60 + i * 100} ${1260 + (i % 3) * 80} q 20 -10 40 0 q 20 10 40 0`} stroke="#6a8a94" strokeWidth={3} fill="none" />)}
        <path d={IRAN} fill="#c8a070" stroke="#6a4a2a" strokeWidth={5} />
        <path d={INDIA} fill="#c8b080" stroke="#6a4a2a" strokeWidth={5} />
        <path d={INDIA} fill="#e8b830" opacity={fk * 0.85} />
        {fk > 0 && <Glow x={810} y={950} r={300 * fk} c="#ffd860" o={0.4} />}
        {/* the border drawn in ink */}
        <path d="M 620 640 L 630 760 L 620 880 L 640 1000 L 600 1120" stroke="#b01c22" strokeWidth={8} strokeDasharray="22 14" fill="none" strokeDashoffset={0} opacity={lin(t, border, border + 0.3, 0, 1)} />
        <Txt x={360} y={880} s={62} fill="#4a2a12">ایران</Txt>
        <g opacity={fk}><Txt x={810} y={930} s={52} fill="#4a2a12">امپراتوریِ</Txt><Txt x={810} y={990} s={52} fill="#4a2a12">گورکانی</Txt></g>
        <g transform="translate(380 700)"><circle r={10} fill="#4a2a12" /><Txt x={0} y={-22} s={30} fill="#4a2a12">مشهد</Txt></g>
        <g transform="translate(800 820)" opacity={fk}><circle r={12} fill="#b01c22" stroke="#fff" strokeWidth={3} /><Txt x={0} y={-24} s={34} fill="#4a2a12">دهلی</Txt></g>
        {/* coins raining into India */}
        {t > rich && Array.from({ length: 26 }, (_, i) => { const k = ((t - rich) * 1.4 + rnd(i)) % 1; return <g key={i} transform={`translate(${680 + rnd(i + 2) * 280} ${520 + k * 700}) scale(${Math.cos((t + i) * 6)} 1)`} opacity={Math.min(1, (t - rich) * 4) * (1 - k * 0.3)}><circle r={16} fill={GOLD} stroke="#8a6a1a" strokeWidth={3} /></g>; })}
        {/* compass rose */}
        <g transform="translate(180 1500)" opacity={0.8}><circle r={70} fill="none" stroke="#6a4a2a" strokeWidth={4} /><path d="M 0 -90 L 14 0 L 0 90 L -14 0 Z M -90 0 L 0 -14 L 90 0 L 0 14 Z" fill="#6a4a2a" /></g>
      </Cam>
      <Info x={540} y={330} k={pop(t, rich)} head="ثروتمندترین" body="حدودِ یک‌چهارمِ تولیدِ کلِ دنیا، مالِ هند بود" />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S3 «ولی پادشاهش، محمدشاه، بیشتر وقتشو با شعر و موسیقی و مهمونی می‌گذروند.» — the Diwan-i-Khas: Muhammad Shah
// lounging on the Peacock Throne's cushion, a musician plays the veena, a dancer turns; «شعر»، «موسیقی»، «مهمونی»
// pop up one by one as he sways along.
const S3: React.FC = () => {
  const t = useT();
  const a = cl(3), b = cl(4);
  const spin = Math.sin(t * 3.2);
  return (
    <Stage>
      <Defs />
      <Cam z={lin(t, a, b, 1.1, 1.0)} cx={540} cy={1150}>
        <Court t={t} lamps={1} />
        <PeacockThrone x={540} y={1290} s={0.62} t={t} />
        <Seated id="s3sh" x={540} y={1240} h={520} c="#f4f0e6"><MShah mood="smile" look={Math.sin(t * 1.4) * 0.6} talk={t > wn(39) && t < we(39) ? talkAt(t) : 0} blink={blinkAt(t)} /></Seated>
        <Seated id="s3mu" x={200} y={1440} h={480} c="#e8d8a8"><Musician strum={t * 10} blink={blinkAt(t, 3)} /></Seated>
        <g transform={`translate(880 1440) scale(${0.92 + 0.08 * spin} 1) translate(-880 -1440)`}><At x={880} y={1440} h={520}><Harem seed={1} mood="smile" aL={60 + spin * 30} aR={60 - spin * 30} blink={blinkAt(t, 5)} /></At></g>
        <Notes t={t} x={240} y={1100} o={lin(t, wn(45) - 0.2, wn(45), 0.3, 1)} />
      </Cam>
      {[[230, wn(43), "شعر"], [540, wn(45), "موسیقی"], [850, wn(47), "مهمونی"]].map(([x, ti, s]) => <Label key={s as string} x={x as number} y={620} k={pop(t, (ti as number) - 0.08)} text={s as string} s={46} />)}
      <Info x={540} y={330} k={pop(t, wn(39) - 0.1)} head="محمدشاهِ «رنگیلا»" body="لقبش یعنی «خوش‌گذران»" />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S4 «زمستون ۱۱۱۷، نادر با سپاهش از گردنه‌های افغانستان گذشت، و رسید به هند.» — a snowy ridge in the passes: the
// column marches left to right through falling snow — Nader on his horse at the head, banners, musketeers, a loaded
// camel; the camera tracks along; on «هند» the plains open up beyond the last ridge.
const SnowRidge: React.FC<{ t: number; pan: number }> = ({ t, pan }) => (
  <g>
    <BG id="s4sky" stops={[[0, "#5a6a80"], [1, "#c8ccd4"]]} />
    <g transform={`translate(${-pan * 0.2} 0)`}><path d="M -200 1000 L 60 560 L 220 760 L 420 460 L 640 800 L 840 520 L 1040 780 L 1300 480 L 1500 900 L 1500 1300 L -200 1300 Z" fill="#7a7a8a" />
      <path d="M 60 560 L 120 660 L 90 670 L 60 620 L 30 660 Z M 420 460 L 490 580 L 440 590 L 410 540 L 380 580 Z M 840 520 L 900 640 L 860 650 L 830 600 Z M 1300 480 L 1370 600 L 1320 610 Z" fill="#f4f6f8" /></g>
    <g transform={`translate(${-pan * 0.5} 0)`}><path d="M -200 1200 L 200 860 L 420 1040 L 700 820 L 980 1060 L 1260 880 L 1600 1100 L 1600 1400 L -200 1400 Z" fill="#5a5866" />
      <path d="M 200 860 L 260 920 M 700 820 L 760 880 M 1260 880 L 1320 940" stroke="#f4f6f8" strokeWidth={30} strokeLinecap="round" />
      {/* the plains of India beyond the last ridge (revealed by the pan) */}
      <path d="M 1120 1190 C 1300 1160 1700 1170 2300 1150 L 2300 1400 L 1120 1400 Z" fill="#b8a878" /></g>
    {/* the ledge path */}
    <path d="M -100 1330 C 300 1300 700 1320 1180 1300 L 1180 1920 L -100 1920 Z" fill="#e8ecf0" />
    <path d="M -100 1330 C 300 1300 700 1320 1180 1300" stroke="#a8b0bc" strokeWidth={8} fill="none" />
    <path d="M -100 1500 C 300 1480 700 1500 1180 1480 L 1180 1920 L -100 1920 Z" fill="#6a6470" />
    {Array.from({ length: 90 }, (_, i) => <circle key={i} cx={(rnd(i) * 1300 + t * 40 * (1 + (i % 3)) - pan * 0.6) % 1300 - 100} cy={(rnd(i + 4) * 1920 + t * 170 * (1 + (i % 2))) % 1920} r={2 + (i % 3)} fill="#fff" opacity={0.85} />)}
  </g>
);
const S4: React.FC = () => {
  const t = useT();
  const a = cl(4), hind = wn(65) - 0.3;
  const pan = (t - a) * 70;
  const st = (t - a) * 7;
  return (
    <Stage>
      <Defs />
      <SnowRidge t={t} pan={pan} />
      {/* rocks on the ledge scroll past: the column keeps its place in frame and the mountain moves */}
      {Array.from({ length: 7 }, (_, i) => { const x = ((i * 230 + 80 - pan * 1.6) % 1610 + 1610) % 1610 - 260; return <g key={i} transform={`translate(${x} ${1330 + (i % 3) * 50})`}><path d="M -50 0 C -46 -40 -10 -56 20 -44 C 46 -34 56 -12 54 0 Z" fill="#7a7684" stroke={INK} strokeWidth={3} /><path d="M -30 -38 C -10 -54 20 -50 36 -36 C 10 -44 -10 -44 -30 -38 Z" fill="#fff" /></g>; })}
      {/* the column, rear to front, marching right (east) */}
      {Array.from({ length: 6 }, (_, i) => <Mini key={i} x={-40 + i * 66} y={1372 + (i % 2) * 14} s={1.3} side="ir" seed={i} ph={st + i} />)}
      <Banner x={150} y={1380} s={0.9} t={t} c="#c89a2a" lion />
      <g transform={`translate(0 ${-Math.abs(Math.sin(st * 0.8)) * 4})`}><FireCamel x={420} y={1410} s={0.55} step={st * 0.8} fire={0} /></g>
      <g transform={`translate(${430 - 64} ${1205 - Math.abs(Math.sin(st * 0.8)) * 4}) scale(0.45)`}><Chest x={0} y={0} s={1} open={0} /></g>
      {Array.from({ length: 3 }, (_, i) => <Mini key={i} x={520 + i * 64} y={1380 + (i % 2) * 14} s={1.35} side="ir" seed={i + 3} ph={st + i * 1.3} />)}
      <Banner x={700} y={1390} s={1.0} t={t + 1} c="#b01c22" />
      <Rider id="s4r" x={830} y={1440} s={0.9} step={st} coat="#8a9098" color="#2a1a12"><Nader armor mood="stern" look={0.8} blink={blinkAt(t)} /></Rider>
      <DateTag x={540} y={330} k={pop(t, a + 0.05)} text="زمستونِ ۱۱۱۷" />
      <Info x={540} y={520} k={pop(t, wn(59) - 0.1)} head="گردنه‌ی خیبر" body="از کابل و پیشاور گذشتن و وارد هند شدن" />
      <Label x={800} y={1020} k={pop(t, hind)} text="به‌سوی هند" s={46} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── the plain of Karnal seen from high ground: a hazy morning sky, the low hills and the trees along the canal on the
// horizon (y 620), the dusty plain coming toward us. pf(y) = the perspective scale of a figure standing at y.
const HZ = 620;
const pf = (y: number) => 0.1 + (y - HZ) * 0.00098;
const BattlePlain: React.FC<{ t: number; dust?: number; smoke?: number }> = ({ t, dust = 0, smoke = 0 }) => (
  <g>
    <BG id="bpsky" stops={[[0, "#9cb4c4"], [0.25, "#d8d0b8"], [0.33, "#ead8b0"], [1, "#b08c54"]]} />
    <circle cx={820} cy={300} r={70} fill="#fff4d8" opacity={0.85} />
    <circle cx={820} cy={300} r={160} fill="#fff4d8" opacity={0.18} />
    <path d="M -200 600 C 0 560 140 580 300 556 C 460 534 600 572 760 548 C 900 530 1040 560 1280 540 L 1280 640 L -200 640 Z" fill="#a8a48c" opacity={0.75} />
    <path d={`M -200 ${HZ} C 200 610 600 612 1280 606 L 1280 1920 L -200 1920 Z`} fill="#d0b07a" />
    <defs><linearGradient id="bpgr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d8bc88" /><stop offset="1" stopColor="#a88448" /></linearGradient></defs>
    <rect x={-200} y={HZ + 6} width={1480} height={1920 - HZ} fill="url(#bpgr)" />
    {/* the trees along the canal on the horizon */}
    {Array.from({ length: 26 }, (_, i) => <g key={i} transform={`translate(${-100 + i * 52 + (i % 3) * 9} ${HZ + 4})`}><path d="M 0 0 v -14" stroke="#4a3a24" strokeWidth={3} /><ellipse cx={0} cy={-20} rx={14 + (i % 3) * 4} ry={11} fill={i % 2 ? "#6a7a4a" : "#5a6a3e"} /></g>)}
    {/* the plain: furrows and tufts that grow toward us */}
    {Array.from({ length: 70 }, (_, i) => { const y = HZ + 30 + Math.pow(rnd(i + 11), 1.6) * 1250; const k = pf(y); return <path key={i} d={`M ${rnd(i) * 1280 - 100} ${y} q ${10 * k} ${-24 * k} ${20 * k} 0 q ${8 * k} ${-18 * k} ${16 * k} 0`} stroke="#8a6a34" strokeWidth={Math.max(1.5, 4 * k)} fill="none" opacity={0.7} />; })}
    {dust > 0 && <g opacity={dust} filter="url(#v30soft)">{Array.from({ length: 10 }, (_, i) => <ellipse key={i} cx={(i * 150 + t * 40) % 1400 - 160} cy={HZ + 260 + (i % 3) * 90} rx={200} ry={60} fill="#f0dcb0" opacity={0.5} />)}</g>}
    {smoke > 0 && <g opacity={smoke}>{[120, 400, 700, 960].map((x, i) => <Smoke key={x} t={t + i} x={x} y={HZ + 300} s={1.3} o={0.5} c="#6a625a" />)}</g>}
  </g>
);
// a far soldier: just a turban or helmet, a body and the glint of a spear (for the host on the horizon)
const Speck: React.FC<{ x: number; y: number; k: number; c: string; hat: string; spear?: boolean; bob?: number }> = ({ x, y, k, c, hat, spear, bob = 0 }) => (
  <g transform={`translate(${x} ${y - bob}) scale(${k})`}>
    <rect x={-14} y={-74} width={28} height={74} rx={8} fill={c} />
    <circle cx={0} cy={-86} r={13} fill={hat} />
    {spear && <path d="M 14 -60 L 20 -150" stroke="#4a4a50" strokeWidth={4} />}
  </g>
);
// a war elephant coming straight at us: the great head and ears, a painted forehead cloth, tusks with steel tips, the
// trunk swinging, and the howdah with its archer on the back
const FrontElephant: React.FC<{ x: number; y: number; s: number; t: number; step?: number; trump?: number }> = ({ x, y, s, t, step = 0, trump = 0 }) => {
  const sw = Math.sin(t * 2.2 + x) * 10;
  const lf = Math.sin(step) * 8, rf = -lf;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={150} ry={22} fill="#000" opacity={0.2} />
      <path d={`M -120 -190 C -130 -110 -110 -40 -108 ${0 + lf} L -48 ${0 + lf} L -40 -150 Z`} fill="#8a8a92" stroke={INK} strokeWidth={5} />
      <path d={`M 120 -190 C 130 -110 110 -40 108 ${0 + rf} L 48 ${0 + rf} L 40 -150 Z`} fill="#8a8a92" stroke={INK} strokeWidth={5} />
      {[-78, 78].map((dx) => <path key={dx} d={`M ${dx - 26} -36 h 52`} stroke={GOLD} strokeWidth={8} />)}
      <path d="M -150 -260 C -150 -330 150 -330 150 -260 L 140 -150 C 80 -120 -80 -120 -140 -150 Z" fill="#9a9aa2" stroke={INK} strokeWidth={5} />
      {/* the howdah: a gilded box with a red canopy and an archer */}
      <rect x={-90} y={-400} width={180} height={90} rx={10} fill={GOLD} stroke={INK} strokeWidth={5} />
      <path d="M -90 -380 h 180 M -90 -345 h 180" stroke="#8a6a1a" strokeWidth={4} />
      <circle cx={0} cy={-430} r={22} fill="#b88460" stroke={INK} strokeWidth={3} />
      <path d="M -22 -440 C -24 -470 24 -470 22 -440 Z" fill="#f0ece2" stroke={INK} strokeWidth={3} />
      <path d="M 26 -470 C 52 -440 52 -400 26 -372" stroke="#5a3a1a" strokeWidth={5} fill="none" /><path d="M 26 -470 L 26 -372" stroke="#ddd" strokeWidth={1.5} />
      <path d="M -110 -400 C -100 -520 100 -520 110 -400" fill="#b01c22" stroke={INK} strokeWidth={5} />
      <path d="M -110 -400 L -110 -470 M 110 -400 L 110 -470" stroke={GOLD} strokeWidth={6} />
      {/* ears, head, forehead cloth */}
      <path d={`M -70 -250 C -190 -290 -230 -160 -170 -90 C -130 -60 -90 -100 -70 -140 Z`} fill="#8a8a92" stroke={INK} strokeWidth={5} transform={`rotate(${Math.sin(t * 3) * 4} -70 -200)`} />
      <path d={`M 70 -250 C 190 -290 230 -160 170 -90 C 130 -60 90 -100 70 -140 Z`} fill="#8a8a92" stroke={INK} strokeWidth={5} transform={`rotate(${-Math.sin(t * 3) * 4} 70 -200)`} />
      <path d="M -80 -260 C -80 -320 80 -320 80 -260 C 84 -190 60 -130 30 -110 L -30 -110 C -60 -130 -84 -190 -80 -260 Z" fill="#a2a2aa" stroke={INK} strokeWidth={5} />
      <path d="M -66 -276 C -60 -310 60 -310 66 -276 L 40 -190 L 0 -170 L -40 -190 Z" fill="#b01c22" stroke={INK} strokeWidth={4} />
      <path d="M -50 -270 L 0 -190 L 50 -270" stroke={GOLD} strokeWidth={5} fill="none" />
      <circle cx={0} cy={-250} r={12} fill={GOLD} stroke={INK} strokeWidth={2} />
      {[-1, 1].map((d) => <g key={d}><circle cx={d * 46} cy={-180} r={7} fill="#1a1410" /><path d={`M ${d * 30} -120 C ${d * 50} -90 ${d * 60} -60 ${d * 50} -36`} stroke="#f4efe2" strokeWidth={14} strokeLinecap="round" fill="none" /><path d={`M ${d * 54} -50 l ${d * -4} 16`} stroke="#c8ccd4" strokeWidth={10} strokeLinecap="round" /></g>)}
      {/* the trunk: hanging and swinging, or raised to trumpet */}
      <path d={trump > 0 ? `M -24 -120 C -30 -170 ${-60 - trump * 20} -260 ${-30 - trump * 30} ${-330 - trump * 40}` : `M -24 -120 C -28 -70 ${-20 + sw} -30 ${-6 + sw * 1.6} 6`} stroke="#9a9aa2" strokeWidth={44} strokeLinecap="round" fill="none" />
      <path d={trump > 0 ? `M -24 -120 C -30 -170 ${-60 - trump * 20} -260 ${-30 - trump * 30} ${-330 - trump * 40}` : `M -24 -120 C -28 -70 ${-20 + sw} -30 ${-6 + sw * 1.6} 6`} stroke={INK} strokeWidth={4} strokeDasharray="2 14" fill="none" opacity={0.6} />
    </g>
  );
};
// a zamburak: Nader's swivel gun mounted on a kneeling camel, the gunner behind it
const Zamburak: React.FC<{ x: number; y: number; s: number; t: number; fire?: number }> = ({ x, y, s, t, fire = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -110 0 C -120 -60 -60 -110 0 -110 C 70 -110 110 -60 100 0 Z" fill="#c89a5a" stroke={INK} strokeWidth={5} />
    <path d="M -40 -110 C -30 -160 30 -160 40 -110" fill="#b48444" stroke={INK} strokeWidth={5} />
    <path d="M 90 -60 C 130 -80 150 -130 140 -170 C 160 -180 186 -170 186 -150 C 170 -146 160 -110 120 -40 Z" fill="#c89a5a" stroke={INK} strokeWidth={5} />
    <rect x={-50} y={-150} width={100} height={28} rx={6} fill="#b01c22" stroke={INK} strokeWidth={4} />
    <path d="M 0 -150 L 40 -190" stroke="#4a3a2a" strokeWidth={8} />
    <path d="M -10 -186 L 120 -216" stroke="#3a3a3e" strokeWidth={14} strokeLinecap="round" />
    {fire > 0 && <g opacity={fire}><circle cx={136} cy={-220} r={16} fill="#ffd060" /><circle cx={170} cy={-232} r={30 + (1 - fire) * 40} fill="#ece6dc" opacity={0.75} /></g>}
    <Mini x={-70} y={-70} s={1.1} side="ir" seed={0} ph={t} />
  </g>
);
// the host of Hindustan: rows of specks to the horizon, ~300 «thousand» in spirit — far rows thin to a crowd of glints
const HOST = (() => {
  const out: { x: number; y: number; k: number; c: string; hat: string; spear: boolean; i: number }[] = [];
  let n = 0;
  for (let r = 0; r < 16; r++) {
    const y = HZ + 24 + Math.pow(r / 15, 1.35) * 330;
    const k = pf(y) * 0.9, gap = Math.max(9, 40 * k);
    for (let x = -60 + (r % 2) * gap / 2; x < 1140; x += gap) {
      out.push({ x: x + (rnd(n) - 0.5) * gap * 0.4, y: y + (rnd(n + 3) - 0.5) * 6, k, c: ["#c8a46a", "#8a6a8a", "#6a8a6a", "#e8d8b0", "#b85a3a"][n % 5], hat: ["#f0ece2", "#e8a040", "#c84a3a"][n % 3], spear: n % 3 === 0, i: n });
      n++;
    }
  }
  return out;
})();
const HostRows: React.FC<{ t: number; adv?: number }> = ({ t, adv = 0 }) => (
  <g>{HOST.map((h) => <Speck key={h.i} x={h.x} y={h.y + adv * pf(h.y) * 60} k={h.k} c={h.c} hat={h.hat} spear={h.spear} bob={Math.abs(Math.sin(t * 3 + h.i)) * 3 * h.k * (adv > 0 ? 1 : 0.3)} />)}</g>
);
// Nader's army in the foreground: blocks of armoured men (≈ 50 «thousand» against the ≈ 300 above)
const IR_ARMY = Array.from({ length: 64 }, (_, i) => { const row = (i / 16) | 0, col = i % 16; const y = 1220 + row * 58; return { x: 70 + col * 60 + (row % 2) * 30 + (col >= 8 ? 40 : 0), y, i, k: pf(y) * 1.05 }; });

// ── S5 «توی دشت کرنال، سپاه کوچیک نادر، با لشکر عظیم هند روبه‌رو شد؛ با صدها فیل جنگی.» — from the high ground: first
// close on Nader's small armoured army with its banners and swivel-gun camels, Nader on his horse in front; then the
// camera pulls back and up: across the plain the host of Hindustan fills the land to the horizon; on «صدها فیل جنگی»
// the war elephants in the front line come on toward us, trunks raised.
const S5: React.FC = () => {
  const t = useT();
  const a = cl(5), reveal = wn(73) - 0.25, ele = wn(79) - 0.1;
  const z = lerp(t, a, reveal + 0.7, 1.75, 1.0);
  const cy = lerp(t, a, reveal + 0.7, 1330, 960);
  const eAdv = lerp(t, ele, ele + 1.6, 0, 1);
  const EY = 980;
  return (
    <Stage>
      <Defs />
      <Cam z={z} cx={540} cy={cy} dy={lerp(t, a, reveal + 0.7, -370, 0)}>
        <BattlePlain t={t} dust={0.35} />
        <HostRows t={t} adv={eAdv * 0.3} />
        {[80, 260, 460, 640, 840, 1010].map((x, i) => <Banner key={x} x={x} y={HZ + 80} s={0.3} t={t + i} c={i % 2 ? "#2a7a3a" : "#e8a040"} />)}
        {/* the front line of war elephants */}
        {Array.from({ length: 9 }, (_, i) => { const y = EY + eAdv * 50 + (i % 2) * 14; return <FrontElephant key={i} x={50 + i * 122} y={y} s={pf(y) * 0.72} t={t + i} step={eAdv > 0 && eAdv < 1 ? (t - ele) * 7 + i : 0} trump={i % 3 === 1 ? lin(t, ele + 0.3 + i * 0.05, ele + 0.7, 0, 1) : 0} />; })}
        {/* no-man's land, then Nader's army */}
        {IR_ARMY.map((p) => <Mini key={p.i} x={p.x} y={p.y} s={p.k} side="ir" seed={p.i} ph={t * 2 + p.i} />)}
        {[150, 520, 900].map((x, i) => <Banner key={x} x={x} y={1218} s={0.75} t={t + i} c={i === 1 ? "#c89a2a" : "#b01c22"} lion={i === 1} />)}
        <Zamburak x={40} y={1360} s={0.5} t={t} /><Zamburak x={1020} y={1360} s={0.5} t={t + 1} />
        <Rider id="s5r" x={540} y={1470} s={0.72} coat="#8a9098" color="#2a1a12"><Nader armor mood="stern" look={0.6} blink={blinkAt(t)} /></Rider>
      </Cam>
      <g opacity={lin(t, reveal, reveal + 0.3, 0, 1)}>
        <Counter x={290} y={300} k={pop(t, reveal + 0.25)} value="۳۰۰٬۰۰۰" label="لشکرِ هند" s={0.6} fg="#7ad07a" />
        <Counter x={790} y={300} k={pop(t, reveal)} value="۵۰٬۰۰۰" label="سپاهِ نادر" s={0.6} fg="#ffcc33" />
      </g>
      <DateTag x={540} y={300} k={pop(t, a + 0.05) * (1 - lin(t, reveal - 0.1, reveal, 0, 1))} text="دشتِ کرنال، ۱۱۱۷" />
      <Label x={540} y={520} k={pop(t, ele)} text="صدها فیلِ جنگی" s={46} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S6 «می‌گن نادر روی شترها آتیش روشن کرد و فرستادشون سمت فیل‌ها؛ فیل‌ها ترسیدن، و لشکر خودشونو له کردن.» — the
// legend of Karnal, close in: braziers of naphtha on the camels' backs are lit, the burning camels charge, the elephants
// rear and trumpet, wheel round and stampede back into their own lines, soldiers scattering and falling.
const S6: React.FC = () => {
  const t = useT();
  const a = cl(6), b = cl(7), lit = wn(86) - 0.1, go = wn(90) - 0.1, fear = wn(93) - 0.1, crush = wn(96) - 0.1;
  const fire = lin(t, lit, lit + 0.5, 0, 1);
  const adv = lin(t, go, fear + 0.4, 0, 1);
  const run = t > go && t < fear + 0.6;
  const turn = lerp(t, fear + 0.2, fear + 0.6, -1, 1);
  const rear = t > fear - 0.1 && t < fear + 0.6 ? Math.sin(Math.max(0, t - fear + 0.1) / 0.7 * Math.PI) : 0;
  const stamp = lin(t, fear + 0.55, b, 0, 1);
  const EL = [[430, 1250], [560, 1290], [700, 1250], [830, 1290]];
  const eleX = (i: number) => EL[i][0] + stamp * 460;
  const shake = t > crush ? Math.sin(t * 60) * 5 : 0;
  return (
    <Stage>
      <Defs />
      <g transform={`translate(${shake} ${shake * 0.6})`}>
        <Cam z={1.22} cx={540} cy={1150} dx={lerp(t, go, b, 70, -110)}>
          <BattlePlain t={t} dust={lin(t, go, crush, 0.2, 0.9)} smoke={lin(t, go, b, 0, 0.6)} />
          <HostRows t={t} />
          {/* Nader's musketeers on the left, firing volleys behind the camels */}
          {Array.from({ length: 9 }, (_, i) => { const y0 = 1150 + (i % 3) * 26; const fk = (t * 0.9 + i * 0.37) % 1; return <Mini key={i} x={30 + i * 34} y={y0} s={pf(y0) * 1.2} side="ir" seed={1 + 3 * i} ph={0} fire={t > go ? Math.max(0, 1 - fk * 4) : 0} />; })}
          {/* the Mughal ranks behind the elephants: they scatter and fall when their own elephants come back through them */}
          {Array.from({ length: 56 }, (_, i) => {
            const row = (i / 14) | 0, x0 = 580 + (i % 14) * 36 + row * 12, y0 = 1090 + row * 36;
            const reach = 560 + stamp * 560;
            const hitAt = fear + 0.55 + ((x0 - 560) / 560) * (b - fear - 0.55);
            const hit = t > hitAt;
            const fall = hit && i % 3 === 0 ? lin(t, hitAt, hitAt + 0.3, 0, 1) : 0;
            return <Mini key={i} x={x0 + (hit && fall === 0 ? (t - hitAt) * 160 : 0)} y={y0 + fall * 8} s={pf(y0) * 1.2} side="in" seed={i} ph={t * (hit ? 16 : 2) + i} fall={fall} run={hit && reach > x0 ? 1 : 0} />;
          })}
          {[620, 820, 1000].map((x, i) => <Banner key={x} x={x + (t > fear + 0.8 + i * 0.3 ? 0 : 0)} y={1030} s={0.5} t={t + i} c={i % 2 ? "#2a7a3a" : "#e8a040"} />)}
          {EL.map(([, ey], i) => {
            const ex = eleX(i);
            return <g key={i} transform={`translate(${ex} ${ey}) scale(${turn} 1) translate(${-ex} ${-ey})`}><WarElephant x={ex} y={ey} s={0.4} step={stamp > 0 ? (t - fear) * 11 + i : (t - a) * 1.5 + i} flee={rear} trunk={rear} /></g>;
          })}
          {/* the burning camels driven at the elephants */}
          {Array.from({ length: 5 }, (_, i) => {
            const x0 = 40 + i * 70, y0 = 1330 + (i % 2) * 40;
            const cx = x0 + adv * 300 - (t > fear + 0.4 ? (t - fear - 0.4) * 40 : 0);
            return <g key={i}><FireCamel x={cx} y={y0} s={0.42} step={run ? (t - go) * 13 + i : 0} t={t + i} fire={fire} />{fire > 0 && <Smoke t={t + i} x={cx + 20} y={y0 - 200} o={0.35 * fire} s={0.6} />}</g>;
          })}
          {/* the soldier lighting the braziers, then driving them on */}
          <Mini x={lin(t, go, b, 20, 260)} y={1400} s={1.4} side="ir" seed={1} ph={run ? (t - go) * 12 : 0} run={run ? 1 : 0} />
          {t < go && <g><path d={`M 44 1290 L 70 ${1230 + Math.sin(t * 9) * 4}`} stroke="#4a2e1a" strokeWidth={6} /><circle cx={70} cy={1222} r={12 + Math.sin(t * 20) * 3} fill="#ffb03a" /><circle cx={70} cy={1222} r={30} fill="#ffb03a" opacity={0.25} /></g>}
        </Cam>
      </g>
      <Label x={540} y={260} k={pop(t, a + 0.05)} text="روایتِ مشهور" s={44} bg="#111" fg="#fff" />
      <Info x={540} y={440} k={pop(t, lit)} head="شترهای آتشین" body="روی پشتشون نفت و کاه آتش زدن" />
      <Label x={540} y={700} k={pop(t, fear)} text="فیل‌ها ترسیدن!" s={50} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S7 «جنگ کمتر از سه ساعت طول کشید.» — dusk over the battlefield: smoke, a fallen green banner, a broken wheel; a
// big hourglass runs out in front of it all, «کمتر از ۳ ساعت».
const S7: React.FC = () => {
  const t = useT();
  const a = cl(7), b = cl(8);
  return (
    <Stage>
      <Defs />
      <Cam z={lin(t, a, b, 1.08, 1.0)} cx={540} cy={1200}>
        <BattlePlain t={t} dust={0.5} smoke={0.7} />
        <rect width={W} height={H} fill="#7a3a1a" opacity={0.3} />
        {[150, 420, 780, 960].map((x, i) => <Smoke key={x} t={t + i} x={x} y={1100} o={0.5} s={1.2} c="#3a3230" />)}
        <g transform="translate(260 1420) rotate(-70)"><Banner x={0} y={0} s={0.9} t={0} c="#2a7a3a" /></g>
        <g transform="translate(820 1400)"><circle r={70} fill="none" stroke="#4a3220" strokeWidth={12} />{Array.from({ length: 8 }, (_, i) => <path key={i} d="M 0 0 L 70 0" stroke="#4a3220" strokeWidth={8} transform={`rotate(${i * 45})`} />)}</g>
        {Array.from({ length: 5 }, (_, i) => <Mini key={i} x={380 + i * 70} y={1440} s={1.1} side="in" seed={i} fall={1} />)}
      </Cam>
      <Hourglass x={540} y={760} s={1.5} k={lin(t, a + 0.1, b - 0.1, 0, 1)} />
      <Counter x={540} y={1150} k={pop(t, wn(101) - 0.1)} value="کمتر از ۳ ساعت" s={0.78} />
      <DateTag x={540} y={330} k={pop(t, a + 0.05)} text="اسفندِ ۱۱۱۷" />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S8 «محمدشاه تسلیم شد، و نادر وارد دهلی شد.» — the Lahori Gate of the Red Fort: Muhammad Shah kneels by the road;
// Nader rides in on his horse from the left and passes him toward the gate.
const S8: React.FC = () => {
  const t = useT();
  const a = cl(8), b = cl(9), sur = wn(108) - 0.15, ride = wn(110);
  const kneel = lerp(t, sur, sur + 0.4, 0, 1);
  const rx = lerp(t, ride - 0.3, b, -120, 470);
  return (
    <Stage>
      <Defs />
      <Cam z={lin(t, a, b, 1.0, 1.06)} cx={540} cy={1200}>
        <RedFort t={t} />
        {[200, 880].map((x, i) => <Banner key={x} x={x} y={1400} s={0.9} t={t + i} c="#c89a2a" lion />)}
        {[120, 300, 820, 980].map((x, i) => <Mini key={x} x={x} y={1440} s={1.3} side="ir" seed={i} ph={t * 2} />)}
        {kneel < 0.5 ? <At x={780} y={1470} h={640}><MShah mood="scared" blink={blinkAt(t)} hold /></At>
          : <Seated id="s8k" x={780} y={1470} h={640} c="#f4f0e6" bow={-14 * kneel}><MShah mood="scared" blink={blinkAt(t)} hold /></Seated>}
        <Rider id="s8r" x={rx} y={1500} s={0.95} step={t > ride - 0.3 ? (t - ride) * 8 : undefined} coat="#8a9098" color="#2a1a12"><Nader armor mood="stern" look={0.7} blink={blinkAt(t, 1)} /></Rider>
      </Cam>
      <Label x={780} y={760} k={pop(t, sur + 0.1)} text="تسلیم" s={50} />
      <Info x={540} y={330} k={pop(t, wn(112) - 0.1)} head="ورود به دهلی" body="نوروزِ ۱۱۱۸، قلعه‌ی سرخ" />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S9 «هند تصرف شد، و نوبت گنج‌ها رسید.» — Nader's banner rises over the gate; then the camera pushes into the gate
// and its doors open on a golden light.
const S9: React.FC = () => {
  const t = useT();
  const b = cl(10), flag = wn(116) - 0.2, doors = wn(119) - 0.15;
  const z = lerp(t, doors - 0.2, b, 1.0, 2.0);
  const op = lerp(t, doors, doors + 0.6, 0, 1);
  return (
    <Stage>
      <Defs />
      <Cam z={z} cx={540} cy={1200}>
        <RedFort t={t} />
        {/* the doors in the arch */}
        <g>
          <rect x={440} y={1060} width={200} height={340} fill="#ffd860" />
          <Glow x={540} y={1240} r={200 * op} c="#ffd860" o={0.7} />
          {[0, 1].map((d) => <rect key={d} x={d ? 540 + op * 100 : 440} y={1060} width={100 * (1 - op)} height={340} fill="#5a2a14" stroke={INK} strokeWidth={4} />)}
        </g>
        <g transform={`translate(540 ${lerp(t, flag, flag + 0.8, 780, 700)})`}><Banner x={0} y={0} s={0.9} t={t} c="#c89a2a" lion /></g>
      </Cam>
      <Flash t={t} at={doors + 0.3} d={0.4} color="#fff2c0" />
      <Label x={540} y={330} k={pop(t, flag)} text="هند تصرف شد" s={50} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// a vault of the Mughal treasury (arches, lamps)
const Vault: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={W} height={H} fill="#2a1a12" />
    {[180, 540, 900].map((x) => <path key={x} d={`M ${x - 150} 1300 V 640 C ${x - 150} 500 ${x} 440 ${x} 420 C ${x} 440 ${x + 150} 500 ${x + 150} 640 V 1300 Z`} fill="#3e281a" stroke="#5a3a24" strokeWidth={8} />)}
    <path d="M 0 1300 H 1080 V 1920 H 0 Z" fill="#4a3020" />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${i * 160} 1300 L ${540 + (i - 3.5) * 360} 1920`} stroke="#3a2416" strokeWidth={4} />)}
    {[180, 900].map((x, i) => <g key={x}><path d={`M ${x} 420 V 560`} stroke="#8a6a2a" strokeWidth={3} /><circle cx={x} cy={580} r={16} fill="#ffd070" /><circle cx={x} cy={580} r={80 + 6 * Math.sin(t * 6 + i)} fill="#ffd070" opacity={0.15} /></g>)}
  </g>
);
// ── S10 «تخت طاووس، صندوق‌صندوق طلا و جواهر؛ اونقدر که نادر مالیات مردم ایران رو سه سال بخشید.» — the treasury: the
// Peacock Throne gleams in the middle, chests burst open one after another with gold; then Nader's decree unrolls:
// «مالیات: ۳ سال بخشیده شد».
const S10: React.FC = () => {
  const t = useT();
  const a = cl(10), b = cl(11), chests = wn(124) - 0.1, decree = wn(128) - 0.1, stamp = wn(135) - 0.1;
  const dk = lerp(t, decree, decree + 0.5, 0, 1);
  return (
    <Stage>
      <Defs />
      <Cam z={lin(t, a, b, 1.08, 1.0)} cx={540} cy={1150}>
        <Vault t={t} />
        <Glow x={540} y={1050} r={420} c="#ffd860" o={0.35} />
        <PeacockThrone x={540} y={1220} s={0.75 * (0.85 + 0.15 * pop(t, a))} t={t} />
        {[[160, 1440, 0], [380, 1480, 1], [700, 1480, 2], [920, 1440, 3]].map(([x, y, i]) => <Chest key={i} x={x} y={y} s={0.85} open={lerp(t, chests + i * 0.25, chests + i * 0.25 + 0.35, 0, 1)} />)}
        {t > chests && Array.from({ length: 30 }, (_, i) => { const k = ((t - chests) * 0.9 + rnd(i)) % 1; const cx = [160, 380, 700, 920][i % 4]; return <circle key={i} cx={cx + (rnd(i + 1) - 0.5) * 220 * k} cy={1330 - Math.sin(k * Math.PI) * 260} r={12} fill={GOLD} stroke="#8a6a1a" strokeWidth={2} opacity={1 - k} />; })}
      </Cam>
      {dk > 0 && (
        <g transform={`translate(540 ${760}) scale(${0.6 + 0.4 * dk})`} opacity={dk}>
          <rect x={-360} y={-200 * dk} width={720} height={400 * dk} fill="#efe2c0" stroke="#8a6a3a" strokeWidth={6} />
          {[-1, 1].map((d) => <rect key={d} x={-380} y={d * 200 * dk - 20} width={760} height={40} rx={20} fill="#c8a870" stroke={INK} strokeWidth={4} />)}
          <g opacity={lin(t, decree + 0.3, decree + 0.6, 0, 1)}>
            <Txt x={0} y={-90} s={44} fill="#4a2a12">فرمانِ نادر</Txt>
            <Txt x={0} y={0} s={60} fill="#b01c22">مالیات: ۳ سال</Txt>
            <Txt x={0} y={80} s={40} fill="#4a2a12">برای همه‌ی مردمِ ایران</Txt>
          </g>
          {t > stamp && <Stamp x={200} y={120} k={pop(t, stamp, 0.25)} text="بخشیده شد" s={46} rot={-12} />}
        </g>
      )}
      <Label x={540} y={330} k={pop(t, a + 0.05) * (1 - dk)} text="تختِ طاووس" s={52} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S11 «ساختن تخت طاووس هفت سال طول کشیده بود؛ قیمتش دو برابر تاج‌محل بود.» — a calendar ticks off seven years
// beside the throne; then a balance: the throne on one pan, the Taj Mahal on the other — the throne sinks; a second
// Taj Mahal drops on, and the beam finally levels.
const S11: React.FC = () => {
  const t = useT();
  const yrs = wn(141) - 0.1, scale = wn(146) - 0.2, two = wn(147) - 0.05;
  const yk = lin(t, yrs, yrs + 0.9, 0, 7);
  const sk = lerp(t, scale - 0.2, scale + 0.2, 0, 1);
  const tilt = t < two + 0.1 ? lerp(t, scale, scale + 0.5, 0, -14) : lerp(t, two + 0.1, two + 0.6, -14, 0);
  const r = tilt * Math.PI / 180;
  const L: [number, number] = [540 - Math.cos(r) * 330, 900 - Math.sin(r) * 330], R: [number, number] = [540 + Math.cos(r) * 330, 900 + Math.sin(r) * 330];
  return (
    <Stage>
      <Defs />
      <BG id="s11" stops={[[0, "#3a2418"], [1, "#1a100a"]]} />
      <Glow x={540} y={900} r={500} c="#ffd070" o={0.2} />
      {sk < 1 && (
        <g opacity={1 - sk}>
          <PeacockThrone x={380} y={1280} s={0.6} t={t} />
          <g transform="translate(830 900)">
            <rect x={-130} y={-150} width={260} height={300} rx={16} fill="#efe2c0" stroke={INK} strokeWidth={6} />
            <rect x={-130} y={-150} width={260} height={70} rx={16} fill="#b01c22" stroke={INK} strokeWidth={6} />
            <Txt x={0} y={60} s={140} fill="#4a2a12">{fa(Math.max(1, Math.floor(yk)))}</Txt>
            <Txt x={0} y={-100} s={36} fill="#fff">سال</Txt>
          </g>
        </g>
      )}
      {sk > 0 && (
        <g opacity={sk}>
          <path d="M 540 900 V 1440 M 420 1440 H 660" stroke={GOLD} strokeWidth={18} strokeLinecap="round" />
          <path d={`M ${L[0]} ${L[1]} L ${R[0]} ${R[1]}`} stroke={GOLD} strokeWidth={16} strokeLinecap="round" />
          <circle cx={540} cy={900} r={20} fill={GOLD} stroke={INK} strokeWidth={4} />
          {[L, R].map(([x, y], i) => <g key={i}><path d={`M ${x} ${y} L ${x - 140} ${y + 240} M ${x} ${y} L ${x + 140} ${y + 240}`} stroke="#8a6a2a" strokeWidth={4} /><path d={`M ${x - 160} ${y + 240} C ${x - 120} ${y + 290} ${x + 120} ${y + 290} ${x + 160} ${y + 240} Z`} fill={GOLD} stroke={INK} strokeWidth={4} /></g>)}
          <PeacockThrone x={L[0]} y={L[1] + 236} s={0.28} t={t} />
          <TajMahal x={R[0] - (t > two ? 60 : 0)} y={R[1] + 240} s={0.22} />
          {t > two && <TajMahal x={R[0] + 60} y={R[1] + 240 - lerp(t, two, two + 0.3, 300, 0)} s={0.22} />}
          <Txt x={L[0]} y={L[1] + 340} s={40} fill="#ffcc33">تختِ طاووس</Txt>
          <Txt x={R[0]} y={R[1] + 340} s={40} fill="#fff">تاج‌محل</Txt>
        </g>
      )}
      <Counter x={540} y={420} k={pop(t, two)} value="×۲" label="دو برابرِ تاج‌محل" s={0.6} />
      <Info x={540} y={420} k={pop(t, yrs) * (1 - lin(t, two - 0.1, two, 0, 1))} head="۷ سال کار" body="بیش از ۱۰۰۰ کیلو طلا و صدها جواهر" />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S12 «ولی معروف‌ترین الماس هند، هیچ‌جا نبود.» — Nader in the vault with a lamp, searching; an empty velvet cushion
// with the shape of a missing stone; a question mark.
const S12: React.FC = () => {
  const t = useT();
  const a = cl(12), none = wn(155) - 0.1;
  const w1 = walk(t, a, none, 300, 600, 7);
  return (
    <Stage>
      <Defs />
      <Vault t={t} />
      <Glow x={w1.x + 160} y={1000} r={360} c="#ffd070" o={0.25} />
      {/* the empty cushion */}
      <g transform="translate(820 1300)"><rect x={-110} y={-40} width={220} height={130} fill="#5a3a24" stroke={INK} strokeWidth={4} /><path d="M -120 -40 C -120 -100 120 -100 120 -40 Z" fill="#7a1a2a" stroke={INK} strokeWidth={4} /><ellipse cx={0} cy={-62} rx={44} ry={18} fill="#4a0e18" /></g>
      <At x={w1.x} y={1460 - w1.bob * 6} h={760}><Nader mood={t > none ? "stern" : "neutral"} step={w1.step} look={Math.sin(t * 2.4)} aR={80} blink={blinkAt(t)} /></At>
      {(() => { const [hx, hy] = rp(w1.x, 1460 - w1.bob * 6, 760, ...handRig("R", 80)); return <g transform={`translate(${hx} ${hy + 30})`}><path d="M 0 -20 V 0" stroke="#8a6a2a" strokeWidth={3} /><path d="M -20 0 h 40 l -8 40 h -24 Z" fill={GOLD} stroke={INK} strokeWidth={3} /><circle cx={0} cy={20} r={60} fill="#ffd070" opacity={0.25} /></g>; })()}
      <g transform={`translate(880 960) scale(${pop(t, none, 0.5)})`}><circle r={100} fill="#111" opacity={0.75} stroke="#ffcc33" strokeWidth={7} /><Txt x={0} y={52} s={150} fill="#ffcc33">؟</Txt></g>
      <Label x={540} y={330} k={pop(t, wn(152) - 0.1)} text="کوهِ نور کجاست؟" s={50} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S13 «می‌گن یکی از زن‌های حرمسرا، رازشو به نادر گفت: الماس توی عمامه‌ی محمدشاهه.» — night behind a carved marble
// jali screen: a woman of the zenana whispers to Nader; her whisper opens into a framed portrait of Muhammad Shah
// with a glowing ring on his turban.
const Jali: React.FC<{ x: number; w: number; h: number; y: number }> = ({ x, w, h, y }) => (
  <g>
    <path d={`M ${x} ${y + h} V ${y + 120} C ${x} ${y + 40} ${x + w / 2} ${y} ${x + w / 2} ${y - 20} C ${x + w / 2} ${y} ${x + w} ${y + 40} ${x + w} ${y + 120} V ${y + h} Z`} fill="#f2ece0" stroke={INK} strokeWidth={5} opacity={0.9} />
    {Array.from({ length: Math.floor(w / 50) * Math.floor((h - 140) / 50) }, (_, i) => { const cols = Math.floor(w / 50); const cx = x + 25 + (i % cols) * 50, cy = y + 160 + Math.floor(i / cols) * 50; return <path key={i} d={`M ${cx} ${cy - 18} L ${cx + 18} ${cy} L ${cx} ${cy + 18} L ${cx - 18} ${cy} Z`} fill="#1a1428" opacity={0.85} />; })}
  </g>
);
const S13: React.FC = () => {
  const t = useT();
  const a = cl(13), said = wn(165) - 0.1, photo = wn(166) - 0.1;
  const pk = lerp(t, photo, photo + 0.4, 0, 1);
  return (
    <Stage>
      <Defs />
      <BG id="s13" stops={[[0, "#0c0e20"], [1, "#2a1e2a"]]} />
      <Moon x={860} y={360} r={50} />
      <Stars t={t} h={700} />
      <rect x={0} y={1300} width={W} height={620} fill="#3a2a2a" />
      <g opacity={1 - pk * 0.75}>
        <Jali x={20} w={300} h={1000} y={460} />
        <At x={450} y={1450} h={700}><Harem mood="neutral" talk={t > a + 0.2 && t < we(169) ? talkAt(t) * 0.6 : 0} look={1} blink={blinkAt(t)} /></At>
        <At x={810} y={1460} h={760}><Nader mood="neutral" look={-1} blink={blinkAt(t, 2)} /></At>
        <Glow x={540} y={900} r={200} c="#ffd070" o={0.2} />
        {/* the whisper */}
        {t > said && <g transform={`translate(640 640) scale(${pop(t, said)})`}><ellipse rx={110} ry={80} fill="#fff" stroke={INK} strokeWidth={5} /><path d="M -60 60 L -100 110 L -20 70 Z" fill="#fff" stroke={INK} strokeWidth={5} /><g transform="translate(-70 -60) scale(0.35)"><MughalTurban gem={1} /></g></g>}
      </g>
      <PhotoFrame x={540} y={900} w={460} h={560} k={pk} rot={-2} label="محمدشاه">
        <rect width={460} height={560} fill="#d8c8a0" />
        <Crop x={0} y={0} w={460} h={560} vy={60} vh={480}><MShah mood="neutral" blink={0} /></Crop>
        <circle cx={230} cy={150} r={90} fill="none" stroke="#c4161c" strokeWidth={8} strokeDasharray={600} strokeDashoffset={600 * (1 - lin(t, photo + 0.4, photo + 0.8, 0, 1))} />
        <g opacity={lin(t, photo + 0.6, photo + 0.9, 0, 1)}><KohINoor x={230} y={140} s={0.4} glow={0.8} /></g>
      </PhotoFrame>
      <Label x={540} y={330} k={pop(t, a + 0.1)} text="رازِ حرمسرا" s={50} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S14 «نادر یه جشن گرفت، و گفت طبق یه رسم قدیمی، دو پادشاه باید عمامه‌هاشونو با هم عوض کنن.» — a feast in the
// lamplit court: the two kings side by side over a spread of dishes; Nader rises and speaks; a bubble shows the two
// headdresses trading places.
const Feast: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M -420 0 H 420 L 400 30 H -400 Z" fill="#b01c22" stroke={INK} strokeWidth={4} />
    {[-320, -180, -40, 100, 240, 360].map((dx, i) => <g key={dx} transform={`translate(${dx} -6)`}><ellipse rx={56} ry={16} fill={GOLD} stroke={INK} strokeWidth={3} /><path d="M -40 -6 C -40 -50 40 -50 40 -6 Z" fill={["#e8c870", "#c84a2a", "#f4f0e6", "#8a5a2a", "#e8a040", "#6a8a3a"][i]} stroke={INK} strokeWidth={3} /></g>)}
    {[-250, 170].map((dx) => <g key={dx} transform={`translate(${dx} -10)`}><path d="M -14 0 L -18 -40 H 18 L 14 0 Z" fill={GOLD} stroke={INK} strokeWidth={3} /></g>)}
  </g>
);
const S14: React.FC = () => {
  const t = useT();
  const a = cl(14), b = cl(15), stand = wn(175) - 0.3, rule = wn(180) - 0.1;
  const up = lerp(t, stand, stand + 0.4, 0, 1);
  const sw = lerp(t, wn(186) - 0.1, wn(186) + 0.5, 0, 1);
  return (
    <Stage>
      <Defs />
      <Cam z={lin(t, a, b, 1.0, 1.06)} cx={540} cy={1150}>
        <Court t={t} lamps={1} />
        <rect width={W} height={H} fill="#1a0a20" opacity={0.25} />
        <Seated id="s14m" x={330} y={1330} h={560} c="#f4f0e6"><MShah mood="neutral" look={0.8} blink={blinkAt(t)} /></Seated>
        {up < 0.5 ? <Seated id="s14n" x={750} y={1330} h={600} c="#b8262a"><Nader mood="smile" look={-0.6} blink={blinkAt(t, 3)} /></Seated>
          : <At x={750} y={1330} h={600}><Nader mood="smile" look={-0.8} aL={lerp(t, stand, stand + 0.6, 0, 70)} talk={t > wn(175) && t < we(187) ? talkAt(t) : 0} blink={blinkAt(t, 3)} /></At>}
        <Feast x={540} y={1380} />
      </Cam>
      {t > rule && (
        <g transform={`translate(540 660) scale(${pop(t, rule)})`}>
          <rect x={-300} y={-150} width={600} height={300} rx={60} fill="#fff" stroke={INK} strokeWidth={6} />
          <path d="M 140 150 L 200 240 L 60 150 Z" fill="#fff" stroke={INK} strokeWidth={6} />
          <g transform={`translate(${-150 + sw * 300} ${-Math.sin(sw * Math.PI) * 60 - 90}) scale(0.4)`}><svg x={-200} y={-200} width={400} height={800} viewBox="0 0 400 800" overflow="visible"><MughalTurban /></svg></g>
          <g transform={`translate(${150 - sw * 300} ${Math.sin(sw * Math.PI) * 60 - 90}) scale(0.4)`}><svg x={-200} y={-200} width={400} height={800} viewBox="0 0 400 800" overflow="visible"><NaderiCap /></svg></g>
          <path d="M -80 90 C -30 60 30 60 80 90 M 80 90 l -20 -4 l 6 -18 M -80 -110 C -30 -80 30 -80 80 -110" stroke="#b01c22" strokeWidth={6} fill="none" opacity={0} />
          <Txt x={0} y={120} s={36} fill="#4a2a12">رسمِ برادری</Txt>
        </g>
      )}
      <Label x={540} y={330} k={pop(t, a + 0.1)} text="جشنِ نادر" s={50} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S15 «محمدشاه نمی‌تونست نه بگه.» — the two kings face to face; Muhammad Shah's face falls, he swallows; the gold
// turban lifts off his head and floats across to Nader while Nader's red cap comes down on his.
const S15: React.FC = () => {
  const t = useT();
  const a = cl(15), b = cl(16);
  const sw = lerp(t, a + 0.3, b - 0.15, 0, 1);
  const MX = 330, NX = 760, Y = 1460, h = 760;
  return (
    <Stage>
      <Defs />
      <Court t={t} lamps={1} />
      <rect width={W} height={H} fill="#1a0a20" opacity={0.3} />
      <At x={MX} y={Y} h={h}><MShah bare mood="scared" look={0.6} blink={blinkAt(t)} /></At>
      <At x={NX} y={Y} h={h}><Nader capOff mood="smile" look={-0.6} blink={blinkAt(t, 2)} /></At>
      {/* the headdresses trade places in an arc */}
      <g transform={`translate(${(NX - MX) * sw} ${-Math.sin(sw * Math.PI) * 140})`}><At x={MX} y={Y} h={h}><HatOnly kind="mughal" /></At></g>
      <g transform={`translate(${(MX - NX) * sw} ${-Math.sin(sw * Math.PI) * 90})`}><At x={NX} y={Y} h={h}><HatOnly kind="naderi" /></At></g>
      {/* a drop of sweat */}
      <path d={`M ${MX + 90} ${Y - 600 + lin(t, a, b, 0, 60)} q 10 16 0 24 q -10 -8 0 -24 Z`} fill="#9ad0f0" stroke={INK} strokeWidth={2} />
      <Label x={MX} y={360} k={pop(t, wn(189) - 0.1)} text="نه نمی‌تونست بگه" s={44} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S16 «نادر رفت توی چادرش، عمامه رو باز کرد؛ و یه الماس بزرگ افتاد بیرون.» — night: Nader walks into his red tent
// with the gold turban under his arm; inside, he unwinds it, the cloth spills out, and the diamond drops onto the carpet
// and blazes.
const S16: React.FC = () => {
  const t = useT();
  const a = cl(16), inside = wn(196) - 0.12, lift = wn(196) - 0.02, off = wn(197) + 0.05, open = wn(198) + 0.4, drop = wn(204) - 0.15;
  const w1 = walk(t, a, inside - 0.15, 140, 560, 8);
  // k: 0 hanging, 1 hands at the brim, 2 holding it at the chest
  const k = t < lift ? 0 : t < off ? lerp(t, lift, off, 0, 1) : lerp(t, off, open, 1, 2);
  const NX = 440, NY = 1470, NH = 860;
  const dyR = t < off ? 0 : liftHandY(k) - liftHandY(1);
  const unwind = lin(t, open, drop + 0.2, 0, 1);
  const [tx, ty] = rp(NX, NY, NH, 200, 172 + dyR);
  const gy = t < drop ? ty : lerp(t, drop, drop + 0.35, ty, 1520) - (t > drop + 0.35 ? Math.abs(Math.sin((t - drop - 0.35) * 9)) * 40 * Math.max(0, 1 - (t - drop - 0.35) * 2) : 0);
  const gx = tx + 160;
  return (
    <Stage>
      <Defs />
      {t < inside ? (
        <g>
          <Tent night={1} t={t} />
          <Stars t={t} h={700} />
          {[[200, 1500], [900, 1500]].map(([x, y], i) => <Mini key={i} x={x} y={y} s={1.7} side="ir" seed={i * 3} />)}
          {/* Nader walks to his tent wearing Muhammad Shah's gold turban */}
          <g opacity={1 - lin(t, inside - 0.35, inside - 0.08, 0, 1)}><At x={w1.x} y={1310 - w1.bob * 5} h={520}><Nader turban step={w1.step} look={0.6} mood="smile" blink={blinkAt(t)} /></At></g>
        </g>
      ) : (
        <g>
          <Tent inside night={0.8} t={t} />
          <At x={NX} y={NY} h={NH}><Nader capOff noArms mood={t > drop + 0.2 ? "smile" : "stern"} look={t > drop ? 0.7 : 0.2} blink={blinkAt(t, 1)} /></At>
          {/* the turban: on his head, lifted off with both hands, held at the chest while he unwinds it */}
          <At x={NX} y={NY} h={NH}><HatAt kind="mughal" dy={dyR} s={1 - lin(t, off, open, 0, 0.12)} /></At>
          <At x={NX} y={NY} h={NH}><LiftArms k={k} /></At>
          <path d={`M ${tx + 40} ${ty + 10} C ${tx + 100} ${ty + 30 + 60 * unwind} ${tx + 30} ${ty + 70 + 100 * unwind} ${tx + 120 + Math.sin(t * 3) * 10} ${ty + 30 + 200 * unwind}`} stroke="#e8c86a" strokeWidth={30} fill="none" strokeLinecap="round" opacity={unwind > 0.02 ? 1 : 0} />
          {t > drop - 0.1 && <g><Glow x={gx} y={gy} r={lin(t, drop + 0.3, drop + 0.8, 60, 300)} c="#e8f6ff" o={0.6} /><Rays x={gx} y={gy} k={lin(t, drop + 0.4, drop + 0.8, 0, 0.8)} t={t} r={500} /><KohINoor x={gx} y={gy} s={0.4} glow={lin(t, drop + 0.3, drop + 0.8, 0, 1)} rot={Math.sin(t * 3) * 8} /></g>}
        </g>
      )}
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S17 «داد زد: «کوه نور!»» — Nader lifts the diamond high; rays burst; the name lands in big gold letters.
const S17: React.FC = () => {
  const t = useT();
  const a = cl(17), name = wn(208) - 0.1;
  const aR = lerp(t, a, a + 0.4, 40, 150);
  const [hx, hy] = rp(540, 1470, 860, ...handRig("R", aR));
  return (
    <Stage>
      <Defs />
      <Tent inside night={0.6} t={t} />
      <Glow x={hx} y={hy - 30} r={420} c="#e8f6ff" o={0.6} />
      <Rays x={hx} y={hy - 30} k={lin(t, a, name, 0.4, 1)} t={t} r={900} />
      <At x={540} y={1470} h={860}><Nader capOff aR={aR} mood="smile" talk={t > a && t < we(207) ? talkAt(t) : t > name && t < we(209) ? 1 : 0} look={0.8} blink={0} /></At>
      <KohINoor x={hx} y={hy - 40} s={0.7} glow={1} rot={Math.sin(t * 3) * 6} />
      <g transform={`translate(540 640) scale(${pop(t, name, 0.4)})`}>
        <Txt x={0} y={0} s={150} fill="#ffcc33" stroke="#000" sw={14}>کوهِ نور!</Txt>
      </g>
      <Info x={540} y={330} k={pop(t, name + 0.4)} head="کوهِ نور" body="حدودِ ۱۸۶ قیراط، یکی از بزرگ‌ترین الماس‌های دنیا" />
      <Flash t={t} at={name} d={0.3} color="#fff6d0" />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S18 «گنج‌ها رو با هزاران شتر و فیل، به ایران آوردن.» — sunset in the desert: the long treasure caravan walks home
// westward — camels loaded with chests, elephants with howdahs, riders — with a small map tracing Delhi → Mashhad.
const S18: React.FC = () => {
  const t = useT();
  const a = cl(18), b = cl(19);
  const st = (t - a) * 6;
  const pan = (t - a) * 60;
  return (
    <Stage>
      <Defs />
      <BG id="s18" stops={[[0, "#e8783a"], [0.5, "#f4b860"], [1, "#f8e0a8"]]} />
      <circle cx={760} cy={900} r={120} fill="#fff0c0" opacity={0.9} />
      <path d="M -100 1100 C 200 1060 500 1090 800 1060 C 950 1050 1080 1070 1200 1060 L 1200 1920 L -100 1920 Z" fill="#d8a868" />
      <path d="M -100 1220 C 300 1190 700 1210 1200 1180 L 1200 1920 L -100 1920 Z" fill="#c89050" />
      {/* the far caravan in silhouette */}
      <g opacity={0.6}>{Array.from({ length: 16 }, (_, i) => <g key={i} transform={`translate(${((i * 90 - pan * 0.5) % 1500) - 200} 1100) scale(-0.18 0.18)`}><Shadow><FireCamel x={0} y={0} step={st + i} fire={0} /></Shadow></g>)}</g>
      {/* the near caravan, walking left (west) */}
      <g transform={`translate(${-pan} 0)`}>
        {Array.from({ length: 5 }, (_, i) => {
          const x = 300 + i * 320;
          return i % 2 === 1 ? <g key={i} transform={`translate(${x} 1440) scale(-1 1) translate(${-x} -1440)`}><WarElephant x={x} y={1440} s={0.48} step={st + i} /></g>
            : <g key={i}><g transform={`translate(${x} 1450) scale(-1 1) translate(${-x} -1450)`}><FireCamel x={x} y={1450} s={0.55} step={st * 1.3 + i} fire={0} /></g><g transform={`translate(${x + 10} 1290) scale(0.45)`}><Chest x={0} y={0} s={1} open={0} /></g></g>;
        })}
        {Array.from({ length: 6 }, (_, i) => <Mini key={i} x={420 + i * 260} y={1500} s={1.3} side="ir" seed={i} ph={st * 1.3 + i} />)}
      </g>
      {/* the map inset */}
      <g transform={`translate(780 560) scale(${pop(t, a + 0.2)})`}>
        <rect x={-210} y={-150} width={420} height={300} rx={18} fill="#efe2c0" stroke="#6a4a2a" strokeWidth={5} />
        <path d="M -160 -60 L -60 -100 L 20 -70 L 40 0 L -20 60 L -140 60 Z" fill="#c8a070" stroke="#6a4a2a" strokeWidth={3} />
        <path d="M 60 -60 L 150 -40 L 170 40 L 110 120 L 70 40 Z" fill="#e8b830" stroke="#6a4a2a" strokeWidth={3} />
        <path d="M 110 -10 C 60 -60 -20 -70 -80 -40" stroke="#b01c22" strokeWidth={6} fill="none" strokeDasharray={300} strokeDashoffset={300 * (1 - lin(t, a + 0.3, b - 0.2, 0, 1))} />
        <circle cx={110} cy={-10} r={8} fill="#b01c22" /><circle cx={-80} cy={-40} r={8} fill="#4a2a12" />
        <Txt x={120} y={30} s={26} fill="#4a2a12">دهلی</Txt><Txt x={-80} y={-60} s={26} fill="#4a2a12">مشهد</Txt>
      </g>
      <Info x={540} y={330} k={pop(t, wn(213) - 0.1)} head="غنیمتِ دهلی" body="تختِ طاووس هم با کاروان به ایران رفت" />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S19 «ولی الماس براش خوش‌یمن نبود؛ هشت سال بعد، نادر توی چادرش کشته شد.» — night in a camp in Khorasan: the tent
// glows from inside; on its wall the shadows play — Nader asleep, then the shadows of his own officers creeping in,
// swords raised; on «کشته» the swords fall, the lamp goes out.
const S19: React.FC = () => {
  const t = useT();
  const yrs = wn(225) - 0.1, creep = wn(228) - 0.3, kill = wn(231) - 0.1;
  const out = t > kill + 0.25;
  const cx = lerp(t, creep, kill, -200, 120);
  return (
    <Stage>
      <Defs />
      <BG id="s19" stops={[[0, "#05060e"], [1, "#1a1424"]]} />
      <Stars t={t} h={800} />
      <Moon x={200} y={380} r={44} />
      <rect y={1300} width={W} height={620} fill="#2a2228" />
      <g transform="translate(540 1400)">
        <path d="M -400 0 L -360 -520 L 360 -520 L 400 0 Z" fill={out ? "#3a0e10" : "#e88a40"} stroke={INK} strokeWidth={6} />
        <path d="M -360 -520 L 0 -760 L 360 -520 Z" fill={out ? "#2a0a0c" : "#c8602a"} stroke={INK} strokeWidth={6} />
        {!out && <Glow x={0} y={-260} r={300} c="#ffcc70" o={0.4} />}
        {/* the shadow play on the tent wall */}
        {!out && <g>
          <defs><clipPath id="s19c"><path d="M -390 -10 L -352 -510 L 352 -510 L 390 -10 Z" /></clipPath></defs>
          <g clipPath="url(#s19c)" opacity={0.85}>
            <Shadow><g transform="translate(120 -60)"><path d="M -160 0 H 160 V -40 H -160 Z" fill="#000" /><g transform="rotate(-90 -100 -70)"><At x={-100} y={-70} h={300}><Nader /></At></g></g></Shadow>
            {[0, 1, 2].map((i) => {
              const sx = cx - i * 130;
              const raise = lin(t, kill - 0.3, kill, 60, 160);
              const strike = t > kill ? lerp(t, kill, kill + 0.2, 160, 40) : raise;
              return <Shadow key={i}><At x={sx} y={0} h={380}><Jazayerchi gun={false} sword={false} step={t < kill - 0.3 ? (t - creep) * 6 + i : undefined} aR={strike} /></At><g transform={`rotate(${-strike + 90} ${sx + 45} ${-225})`}><path d={`M ${sx + 45} -225 L ${sx + 45 + 150} -225`} stroke="#000" strokeWidth={12} strokeLinecap="round" /></g></Shadow>;
            })}
          </g>
        </g>}
        <path d="M -80 0 L -60 -260 L 60 -260 L 80 0 Z" fill={out ? "#000" : "#ffcc70"} opacity={0.9} stroke={INK} strokeWidth={4} />
      </g>
      <Flash t={t} at={kill} d={0.3} color="#b01c22" />
      <DateTag x={540} y={330} k={pop(t, yrs)} text="۱۱۲۶ – قوچان" />
      <Info x={540} y={520} k={pop(t, wn(228) - 0.1)} head="ترورِ نادر" body="به دستِ فرمانده‌های خودش، نصفه‌شب" />
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S20 «الماس دست‌به‌دست گشت: از افغان‌ها، به سیک‌ها، و آخر سر، به انگلیسی‌ها.» — three framed portraits in a row
// down the screen (whole head and shoulders): Ahmad Shah Durrani, Ranjit Singh, Queen Victoria; the glowing diamond hops
// from one frame to the next on each name, with the year.
const S20: React.FC = () => {
  const t = useT();
  const a = cl(20);
  const hops = [wn(237) - 0.15, wn(239) - 0.15, wn(244) - 0.15];
  const F = [{ x: 290, y: 660, lab: "احمدشاه درانی", yr: "۱۱۲۶", node: <Durrani />, vy: 30 }, { x: 790, y: 920, lab: "رنجیت سینگ", yr: "۱۱۹۲", node: <Ranjit />, vy: 50 }, { x: 300, y: 1200, lab: "ملکه ویکتوریا", yr: "۱۲۲۸", node: <Victoria />, vy: 80 }];
  const idx = hops.filter((h) => t > h).length - 1;
  const cur = idx < 0 ? { x: 540, y: 420 } : F[idx];
  const prev = idx <= 0 ? { x: 540, y: 420 } : F[idx - 1];
  const hk = idx < 0 ? 0 : lerp(t, hops[idx], hops[idx] + 0.35, 0, 1);
  const dx = prev.x + (cur.x - prev.x) * hk, dy = prev.y + (cur.y - prev.y) * hk - Math.sin(hk * Math.PI) * 160;
  return (
    <Stage>
      <Defs />
      <BG id="s20" stops={[[0, "#2a1a12"], [1, "#120a06"]]} />
      {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 5) * 1920} r={2} fill="#ffd070" opacity={0.3} />)}
      {F.map((f, i) => (
        <g key={i}>
          <PhotoFrame x={f.x} y={f.y} w={300} h={340} k={pop(t, hops[i] - 0.3)} rot={i % 2 ? 3 : -3} label={f.lab}>
            <rect width={300} height={340} fill="#d8c8a0" />
            <Crop x={0} y={0} w={300} h={340} vy={f.vy} vh={480}>{f.node}</Crop>
          </PhotoFrame>
          <DateTag x={f.x + (i % 2 ? -300 : 300)} y={f.y + (i ? 70 : 0)} k={pop(t, hops[i] + 0.15)} text={f.yr} />
        </g>
      ))}
      {idx >= 0 && <g><Glow x={dx} y={dy - 150} r={120} c="#e8f6ff" o={0.6} /><KohINoor x={dx} y={dy - 150} s={0.35} glow={0.6} rot={Math.sin(t * 3) * 8} /></g>}
      <Label x={540} y={330} k={pop(t, a + 0.05)} text="دست‌به‌دست" s={50} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S21 «امروز، کوه نور روی تاج ملکه‌ی بریتانیاست، توی برج لندن.» — the crown in its case in the dark Jewel House,
// spotlit, the Koh-i-Noor shining in the front cross; on «برج لندن» the camera pulls back through the window to the
// Tower by the Thames.
const S21: React.FC = () => {
  const t = useT();
  const a = cl(21), tower = wn(254) - 0.2;
  const ok = lerp(t, tower, tower + 0.5, 0, 1);
  return (
    <Stage>
      <Defs />
      <g opacity={1 - ok}>
        <BG id="s21" stops={[[0, "#06060c"], [1, "#14121c"]]} />
        <path d="M 340 200 L 740 200 L 900 1400 L 180 1400 Z" fill="#fff6d8" opacity={0.08} />
        <rect x={240} y={1100} width={600} height={360} fill="#2a2430" stroke="#4a4450" strokeWidth={6} />
        <rect x={260} y={560} width={560} height={540} fill="#9ab8c8" opacity={0.12} stroke="#c8d8e0" strokeWidth={4} />
        <QueenCrown x={540} y={1060} s={lin(t, a, tower, 1.0, 1.06)} glow={1} />
        <Rays x={540} y={860} k={0.5} t={t} r={420} />
      </g>
      {ok > 0 && <g opacity={ok}><Cam z={lerp(t, tower, tower + 0.8, 1.3, 1.0)} cx={540} cy={900}><TowerLondon t={t} /></Cam></g>}
      <Info x={540} y={330} k={pop(t, a + 0.1)} head="امروز" body="جزوِ جواهراتِ سلطنتیِ بریتانیا" />
      <Label x={540} y={700} k={pop(t, wn(250) - 0.1) * (1 - ok)} text="تاجِ ملکه" s={48} />
      <Label x={540} y={1060} k={pop(t, tower + 0.2)} text="برجِ لندن" s={56} />
      <Info x={540} y={1300} k={pop(t, tower + 0.6)} head="ادعای مالکیت" body="ایران، هند، پاکستان و افغانستان" />
      <Vignette o={0.5} />
    </Stage>
  );
};

const SCENE_LIST: React.FC[] = [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21];
const SCENES: [number, number, React.FC][] = SCENE_LIST.map((C, k): [number, number, React.FC] => [cl(k), k + 1 < SCENE_LIST.length ? cl(k + 1) : T0, C]);

// ── captions (house look): 1–3 words, the longest in gold; spoken numbers shown as digits ───────────────────────────
type Chunk = { a: number; b: number; words: string[]; key: number };
const MERGE: [number, number, string][] = [[50, 54, "۱۱۱۷،"], [103, 103, "۳"], [135, 135, "۳"], [141, 141, "۷"], [147, 147, "۲"], [225, 225, "۸"]];
const merge = (WS: [number, number, string][]) => {
  const out: [number, number, string][] = [];
  for (let i = 0; i < WS.length; i++) {
    const y = MERGE.find((g) => g[0] === i);
    if (y) { out.push([WS[y[0]][0], WS[y[1]][1], y[2]]); i = y[1]; } else out.push(WS[i]);
  }
  return out;
};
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
const CHUNKS = mkChunks(merge(WORDS.slice(0, NAR_END)).filter((w) => w[0] >= WORDS[LINES[1]][0] - 0.01));
const show = (w: string) => w.replace(/[«»]/g, "").replace(/[ً-ْ]/g, "");
const Captions: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const c = CHUNKS.find((k) => t >= k.a && t < k.b);
  if (!c) return null;
  const p = interpolate(t - c.a, [0, 0.12], [0.86, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 300 }}>
      <div style={{ direction: "rtl", fontFamily: FONT_NUM, fontSize: 58, lineHeight: 1.25, textAlign: "center", padding: "0 120px", whiteSpace: "nowrap", transform: `scale(${p})`,
        WebkitTextStroke: "9px #000", paintOrder: "stroke fill", textShadow: "0 5px 0 rgba(0,0,0,0.4)" }}>
        {c.words.map((w, i) => <span key={i} style={{ color: i === c.key ? "#ffcc33" : "#ffffff" }}>{show(w)}{i < c.words.length - 1 ? " " : ""}</span>)}
      </div>
    </AbsoluteFill>
  );
};

export const V30: React.FC<{ withAudio: boolean }> = ({ withAudio }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => <Sequence key={i} from={fr(a)} durationInFrames={Math.max(1, fr(b) - fr(a))}><SceneStart.Provider value={fr(a) / FPS}><C /></SceneStart.Provider></Sequence>)}
    <Sequence from={0} durationInFrames={fr(cl(1))}><HookTitle /></Sequence>
    <Captions />
    {withAudio && <Audio src={staticFile("vo-nader/narration.mp3")} />}
  </AbsoluteFill>
);
export const _v30 = { W, H, Jazayerchi, MughalSoldier };
