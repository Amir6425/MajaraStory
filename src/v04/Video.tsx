import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { Bashar, Basil, Fighter, Hafez, Putin, SyriaFlag } from "../characters/SyriaCast";
import { Saddam } from "../characters/Saddam";
import { Gaddafi } from "../characters/Gaddafi";
import { Baghdadi } from "../characters/Baghdadi";
import { HAMDEL_WM, HamdelWatermark } from "../sponsor/HamdelWatermark";
import { Civilian, H, INK, Moon, Place, W } from "../v01/props";
import { Boom, Card, GeoMap, Pin, geo } from "../v02/props";
import { MajaraLogo } from "../v02/Video";
import { Tank, TopCar } from "../v03/props";
import { CITY, Desk, Document, Domes, Helmet, HillPalace, Jacket, LuxCar, NorthLayer, PoliceCar, PrisonDoors, Ruins, Sedan, Smoke, Snow, Spray } from "./props";
import { AUDIO_LEN, WORDS } from "./words";
import { OLD_STARTS } from "./tmap";

// Video 04 — how Bashar al-Assad fled (Persian narration, voice: Peyman, same as the Saddam video).
// 1080x1920, 30 fps. All times are seconds of public/vo4/narration.mp3.
const FPS = 30;
const TAIL = 1.5;
export const V04_FRAMES = Math.round((AUDIO_LEN + TAIL) * FPS);
const fr = (t: number) => Math.min(V04_FRAMES, Math.round(t * FPS));
// Scene animation times are written in seconds of the first take (OLD_STARTS); they are carried word by word onto
// the final narration. n2o: new -> old seconds.
const NEW_STARTS = WORDS.map((w) => w[0]);
// monotone cubic (Fritsch–Carlson) through the word starts: animation speed changes smoothly instead of jumping at every word
const PCH = (() => {
  const xs: number[] = [], ys: number[] = [];
  NEW_STARTS.forEach((x, i) => { if (!xs.length || x > xs[xs.length - 1] + 1e-3) { xs.push(x); ys.push(OLD_STARTS[i]); } });
  const n = xs.length, dl = xs.slice(1).map((x, i) => (ys[i + 1] - ys[i]) / (x - xs[i]));
  const m = xs.map((_, i) => (i === 0 ? dl[0] : i === n - 1 ? dl[n - 2] : dl[i - 1] * dl[i] <= 0 ? 0 : (dl[i - 1] + dl[i]) / 2));
  for (let i = 0; i < n - 1; i++) {
    if (dl[i] === 0) { m[i] = m[i + 1] = 0; continue; }
    const a = m[i] / dl[i], b = m[i + 1] / dl[i], h = a * a + b * b;
    if (h > 9) { const k = 3 / Math.sqrt(h); m[i] = k * a * dl[i]; m[i + 1] = k * b * dl[i]; }
  }
  return { xs, ys, m };
})();
const n2o = (t: number) => {
  const { xs, ys, m } = PCH;
  if (t <= xs[0]) return ys[0] + (t - xs[0]) * m[0];
  if (t >= xs[xs.length - 1]) return ys[ys.length - 1] + (t - xs[xs.length - 1]) * m[m.length - 1];
  let lo = 0, hi = xs.length - 1;
  while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (xs[mid] <= t) lo = mid; else hi = mid; }
  const hh = xs[hi] - xs[lo], u = (t - xs[lo]) / hh, u2 = u * u, u3 = u2 * u;
  return (2 * u3 - 3 * u2 + 1) * ys[lo] + (u3 - 2 * u2 + u) * hh * m[lo] + (-2 * u3 + 3 * u2) * ys[hi] + (u3 - u2) * hh * m[hi];
};
// a scene cut: in the pause just before the word that starts near old second tOld (the last word before it has ended)
const cutAt = (tOld: number) => {
  let i = 0;
  OLD_STARTS.forEach((s, k) => { if (Math.abs(s - tOld) < Math.abs(OLD_STARTS[i] - tOld)) i = k; });
  return i === 0 ? 0 : Math.max(WORDS[i - 1][1] + 0.05, WORDS[i][0] - 0.08); // the sentence has ended; cut right before the next one
};
const SceneStart = React.createContext(0);
// current time of a scene, in old seconds (the argument only documents where the scene starts)
const useT = (_t0: number) => n2o(React.useContext(SceneStart) + useCurrentFrame() / FPS);
const ease = Easing.bezier(0.45, 0, 0.25, 1);
const lerp = (t: number, a: number, b: number, v0: number, v1: number) =>
  interpolate(t, [a, b], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
const lin = (t: number, a: number, b: number, v0: number, v1: number) =>
  interpolate(t, [a, b], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
const pop = (t: number, a: number, d = 0.35) => interpolate(t, [a, a + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.back(1.8)) });
const fade = (t: number, a: number, b: number) => lin(t, a, b, 0, 1);
const blinkAt = (t: number, seed = 0) => { const k = (t * 30 + seed * 37) % 110; return k < 5 ? 1 - Math.abs(k - 2.5) / 2.5 : 0; };
const talkAt = (t: number) => (Math.sin(t * 19) + 1) / 2 * (0.6 + 0.4 * Math.sin(t * 7.3));
const Cam: React.FC<{ z: number; cx?: number; cy?: number; dx?: number; dy?: number; children: React.ReactNode }> = ({ z, cx = W / 2, cy = H / 2, dx = 0, dy = 0, children }) => (
  <g transform={`translate(${cx + dx} ${cy + dy}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>
);
const Stage: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>
);
const Vignette: React.FC<{ o?: number }> = ({ o = 0.45 }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,${o}) 100%)` }} />
);
const Flash: React.FC<{ t: number; at: number; d?: number; color?: string }> = ({ t, at, d = 0.25, color = "#fff" }) => {
  const o = t >= at && t < at + d ? 1 - (t - at) / d : 0;
  return o > 0 ? <rect width={W} height={H} fill={color} opacity={o} /> : null;
};
const Txt: React.FC<{ x: number; y: number; s: number; children: React.ReactNode; fill?: string; o?: number; stroke?: string; sw?: number }> = ({ x, y, s, children, fill = INK, o = 1, stroke, sw = 0 }) => (
  <text x={x} y={y} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={s} fill={fill} opacity={o} stroke={stroke} strokeWidth={sw} paintOrder="stroke">{children}</text>
);
const Badge: React.FC<{ x: number; y: number; k: number; text: string; bg?: string; fg?: string; s?: number; rot?: number }> = ({ x, y, k, text, bg = "#e2372b", fg = "#fff", s = 60, rot = 0 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
    <rect x={-(text.length * s * 0.32 + 40)} y={-s * 0.85} width={text.length * s * 0.64 + 80} height={s * 1.5} rx={s * 0.4} fill={bg} stroke={INK} strokeWidth={6} />
    <Txt x={0} y={s * 0.3} s={s} fill={fg}>{text}</Txt>
  </g>
) : null;
const At: React.FC<{ x: number; y: number; h: number; flip?: boolean; rot?: number; opacity?: number; children: React.ReactElement<{ height?: number }> }> = ({ x, y, h, flip, rot, opacity, children }) => (
  <Place x={x} y={y} h={h} flip={flip} rot={rot} opacity={opacity}>{React.cloneElement(children, { height: h })}</Place>
);
// a person walking toward the camera: grows and comes down the frame, with a step bob (always moves the way it faces)
const Walker: React.FC<{ t: number; t0: number; t1: number; x0: number; x1?: number; y0: number; y1: number; h0: number; h1: number; seed?: number; children: React.ReactElement<{ height?: number }> }> = ({ t, t0, t1, x0, x1, y0, y1, h0, h1, seed = 0, children }) => {
  const k = lin(t, t0, t1, 0, 1);
  const h = h0 + (h1 - h0) * k;
  const bob = Math.abs(Math.sin(t * 7 + seed)) * h * 0.02;
  const sway = Math.sin(t * 7 + seed) * 2.5;
  return <At x={x0 + ((x1 ?? x0) - x0) * k} y={y0 + (y1 - y0) * k - bob} h={h} rot={sway}>{children}</At>;
};
const SyFlagAt: React.FC<{ x: number; y: number; w: number; t: number; kind: "baath" | "revolution"; pole?: boolean; rot?: number }> = ({ x, y, w, t, kind, pole = true, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}><SyriaFlag w={w} t={t} kind={kind} pole={pole} /></g>
);
// framed photo of a rig (head and shoulders), optional black mourning ribbon, optional grey
const Photo: React.FC<{ x: number; y: number; w: number; k: number; id: string; vb: string; bg?: string; grey?: number; ribbon?: number; rot?: number; children: React.ReactNode }> = ({ x, y, w, k, id, vb, bg = "#c9b48a", grey = 0, ribbon = 0, rot = 0, children }) => {
  if (k <= 0) return null;
  const h = w * 1.25;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
      <defs>
        <clipPath id={`ph-${id}`}><rect x={-w / 2} y={-h / 2} width={w} height={h} /></clipPath>
        <filter id={`gr-${id}`}><feColorMatrix type="saturate" values={`${1 - grey}`} /></filter>
      </defs>
      <rect x={-w / 2 - 22} y={-h / 2 - 22} width={w + 44} height={h + 44} fill="#8a6234" stroke={INK} strokeWidth={6} />
      <rect x={-w / 2 - 8} y={-h / 2 - 8} width={w + 16} height={h + 16} fill="#e2c27a" />
      <g clipPath={`url(#ph-${id})`} filter={`url(#gr-${id})`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={bg} />
        <svg x={-w / 2} y={-h / 2} width={w} height={h} viewBox={vb} preserveAspectRatio="xMidYMin slice">{children}</svg>
      </g>
      {ribbon > 0 && (
        <g opacity={ribbon}>
          <path d={`M ${w / 2 - 110} ${-h / 2 - 22} L ${w / 2 + 22} ${-h / 2 - 22} L ${w / 2 + 22} ${-h / 2 + 110} Z`} fill="#111" />
          <path d={`M ${w / 2 - 90} ${-h / 2 - 22} L ${w / 2 + 22} ${-h / 2 + 90}`} stroke="#333" strokeWidth={6} />
        </g>
      )}
    </g>
  );
};
// map with Syria in the middle; c = (lat, lon) centre, z zoom
const MapView: React.FC<{ c: [number, number]; z: number; children?: React.ReactNode; labels?: boolean; north?: number; cy?: number }> = ({ c, z, children, labels = true, north = 0, cy = 900 }) => {
  const [x, y] = geo(c[0], c[1]);
  return (
    <g transform={`translate(540 ${cy}) scale(${z}) translate(${-x} ${-y})`}>
      <GeoMap labels={labels} />
      {north > 0 && <NorthLayer o={north} />}
      {children}
    </g>
  );
};
const City: React.FC<{ at: [number, number]; label: string; s: number; k: number; color?: string; dx?: number }> = ({ at, label, s, k, color = "#6b5a3e", dx = 14 }) => {
  if (k <= 0) return null;
  const [x, y] = geo(at[0], at[1]);
  return (
    <g opacity={k}>
      <circle cx={x} cy={y} r={7 * s} fill={color} stroke="#fff" strokeWidth={2.5 * s} />
      <text x={x + dx * s} y={y + 9 * s} fontFamily={FONT_NUM} fontSize={26 * s} fill="#3a2e1e" stroke="#f1e2bf" strokeWidth={6 * s} paintOrder="stroke">{label}</text>
    </g>
  );
};
// small top-down airliner for the map, nose toward +x
const MapPlane: React.FC<{ x: number; y: number; rot: number; s: number }> = ({ x, y, rot, s }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M 40 0 Q 34 -6 20 -6 L -30 -5 L -40 -16 L -46 -16 L -40 -4 L -42 0 L -40 4 L -46 16 L -40 16 L -30 5 L 20 6 Q 34 6 40 0 Z" fill="#f4f1ea" stroke={INK} strokeWidth={2.5} />
    <path d="M 8 -5 L -10 -40 L -18 -40 L -8 -5 Z M 8 5 L -10 40 L -18 40 L -8 5 Z" fill="#dcd6c8" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
  </g>
);
const Stars: React.FC<{ n?: number; o?: number }> = ({ n = 50, o = 1 }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, i) => <circle key={i} cx={(i * 211) % W} cy={(i * 97) % 900} r={1.5 + (i % 3)} fill="#fff" opacity={0.4 + (i % 5) * 0.12} />)}</g>
);
const Minaret: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#3a3040" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={c}>
    <rect x={-16} y={-300} width={32} height={300} />
    <rect x={-26} y={-220} width={52} height={14} />
    <path d="M -18 -300 Q 0 -360 18 -300 Z" />
  </g>
);
// Damascus skyline silhouette: domes, minarets, flat roofs, Mount Qasioun behind
const Skyline: React.FC<{ y: number; c: string; hill?: string }> = ({ y, c, hill }) => (
  <g>
    {hill && <path d={`M -50 ${y - 160} Q 250 ${y - 420} 560 ${y - 300} Q 820 ${y - 210} 1130 ${y - 330} V ${y} H -50 Z`} fill={hill} />}
    <path d={`M -20 ${y} V ${y - 120} H 80 V ${y - 170} H 170 V ${y - 110} H 260 V ${y - 200} H 330 V ${y - 140} H 470 V ${y - 120} H 640 V ${y - 180} H 760 V ${y - 100} H 860 V ${y - 160} H 960 V ${y - 130} H 1100 V ${y} Z`} fill={c} />
    <path d={`M 470 ${y - 120} C 470 ${y - 260} 640 ${y - 260} 640 ${y - 120} Z`} fill={c} />
    <Minaret x={430} y={y - 100} c={c} /><Minaret x={690} y={y - 120} s={0.9} c={c} /><Minaret x={210} y={y - 100} s={0.7} c={c} />
  </g>
);

// ─────────────────────────────────────────────────────────────────────────────
// 0–5.05 hook: Bashar in the charcoal suit before the Assad-era flag with his name; "24 years" — then night falls
// on "one night", the palace lights go out behind him and he looks over his shoulder
const S1: React.FC = () => {
  const t = useT(0);
  const night = lerp(t, 3.7, 4.6, 0, 1);
  return (
    <Stage>
      <defs>
        <linearGradient id="s1sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c23a2e" /><stop offset="1" stopColor="#5a1814" /></linearGradient>
        <linearGradient id="s1n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1026" /><stop offset="1" stopColor="#1c2240" /></linearGradient>
      </defs>
      <Cam z={lerp(t, 0, 5.1, 1.0, 1.1)} cy={950}>
        <rect width={W} height={H} fill="url(#s1sky)" />
        {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M 540 950 L ${540 + Math.cos(i * 0.45) * 1500} ${950 + Math.sin(i * 0.45) * 1500}`} stroke="#ffb08a" strokeWidth={120} opacity={0.08} />)}
        <rect width={W} height={H} fill="url(#s1n)" opacity={night} />
        <Stars o={night} />
        <g opacity={night}><Moon x={860} y={360} /></g>
        <HillPalace x={540} y={1250} s={0.95} night={night > 0.5} lit={1 - lerp(t, 4.4, 4.9, 0, 1)} />
        <g opacity={1 - night * 0.85}>
          <SyFlagAt x={160} y={330} w={760} t={t} kind="baath" pole={false} />
          <g transform={`translate(540 ${555 + Math.sin(t * 3) * 5}) scale(${pop(t, 0.1, 0.4)})`}>
            <text x={0} y={0} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={130} fill="#fff" stroke="#3a0d0a" strokeWidth={14} paintOrder="stroke">بشار اسد</text>
          </g>
        </g>
        <At x={540} y={2080} h={1520}><Bashar variant="power" mood={t > 4.3 ? "scared" : "stern"} blink={blinkAt(t)} look={lerp(t, 4.2, 4.6, 0, -0.9)} /></At>
      </Cam>
      <Badge x={225} y={1235} k={pop(t, 1.45) * (1 - lerp(t, 3.3, 3.6, 0, 1))} text="۲۴ سال" bg="#ffcc33" fg={INK} s={66} rot={-6} />
      <Badge x={830} y={1180} k={pop(t, 3.95)} text="یک شب" bg="#1c2240" fg="#fff" s={58} rot={5} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// 5.05–9.32 London, 1990s: Bashar the eye doctor in his clinic — eye chart, slit lamp, Big Ben and a red bus outside
const S2: React.FC = () => {
  const t = useT(5.05);
  const busX = lin(t, 5.05, 9.4, 1300, -500);
  return (
    <Stage>
      <Cam z={lerp(t, 5.05, 9.4, 1.04, 1.12)} cy={1000}>
        <rect width={W} height={H} fill="#e9e2d2" />
        <rect y={1380} width={W} height={540} fill="#b9a68a" />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${i * 100} 1380 L ${i * 140 - 300} 1920`} stroke="#a8957a" strokeWidth={4} />)}
        {/* window */}
        <g>
          <rect x={540} y={300} width={460} height={620} fill="#9ec4e4" stroke={INK} strokeWidth={10} />
          <clipPath id="s2w"><rect x={545} y={305} width={450} height={610} /></clipPath>
          <g clipPath="url(#s2w)">
            <rect x={540} y={300} width={460} height={620} fill="#b8d6ee" />
            <circle cx={640} cy={400} r={50} fill="#fff" opacity={0.6} /><circle cx={690} cy={390} r={40} fill="#fff" opacity={0.6} />
            {/* Big Ben */}
            <g transform="translate(860 920)">
              <rect x={-55} y={-520} width={110} height={520} fill="#c9a86a" stroke={INK} strokeWidth={5} />
              <rect x={-70} y={-600} width={140} height={90} fill="#d8b878" stroke={INK} strokeWidth={5} />
              <circle cx={0} cy={-555} r={34} fill="#f6efd8" stroke={INK} strokeWidth={4} />
              <path d={`M 0 -555 L ${Math.cos(t) * 20} ${-555 + Math.sin(t) * 20} M 0 -555 L 0 -580`} stroke={INK} strokeWidth={4} />
              <path d="M -70 -600 L 0 -700 L 70 -600 Z" fill="#5a6a5a" stroke={INK} strokeWidth={5} />
              {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-40} y={-480 + i * 75} width={80} height={40} fill="#b0905a" />)}
            </g>
            <rect x={540} y={830} width={460} height={90} fill="#7a7a7a" />
            {/* red double-decker, nose left, driving left */}
            <g transform={`translate(${busX} 860) scale(0.42)`}>
              <rect x={-260} y={-300} width={520} height={290} rx={20} fill="#d8261c" stroke={INK} strokeWidth={10} />
              {Array.from({ length: 5 }, (_, i) => <rect key={i} x={-230 + i * 95} y={-280} width={70} height={70} fill="#cfe4f4" stroke={INK} strokeWidth={6} />)}
              {Array.from({ length: 5 }, (_, i) => <rect key={`b${i}`} x={-230 + i * 95} y={-170} width={70} height={70} fill="#cfe4f4" stroke={INK} strokeWidth={6} />)}
              <circle cx={-170} cy={0} r={42} fill="#1b1b1f" /><circle cx={170} cy={0} r={42} fill="#1b1b1f" />
            </g>
          </g>
          <path d="M 770 300 V 920 M 540 610 H 1000" stroke={INK} strokeWidth={10} />
        </g>
        {/* eye chart */}
        <g transform="translate(250 560)">
          <rect x={-150} y={-260} width={300} height={440} fill="#fff" stroke={INK} strokeWidth={6} />
          {["E", "F P", "T O Z", "L P E D", "P E C F D"].map((r, i) => <text key={i} x={0} y={-170 + i * 78} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={90 - i * 16} fill={INK}>{r}</text>)}
        </g>
        {/* slit lamp on a desk */}
        <rect x={70} y={1150} width={420} height={40} fill="#8a6a4a" stroke={INK} strokeWidth={6} />
        <rect x={110} y={1190} width={30} height={200} fill="#6a4a2a" /><rect x={420} y={1190} width={30} height={200} fill="#6a4a2a" />
        <g transform="translate(270 1150)">
          <rect x={-60} y={-40} width={120} height={40} fill="#d8d8dc" stroke={INK} strokeWidth={5} />
          <rect x={-14} y={-220} width={28} height={180} fill="#bfc2c8" stroke={INK} strokeWidth={5} />
          <circle cx={0} cy={-230} r={40} fill="#3a3f48" stroke={INK} strokeWidth={5} />
          <circle cx={0} cy={-230} r={18} fill="#7ab8e8" />
        </g>
        <At x={700} y={1640} h={1150}><Bashar variant="doctor" mood="smile" blink={blinkAt(t, 1)} look={lerp(t, 5.2, 6, -0.3, 0.2)} /></At>
      </Cam>
      <Badge x={720} y={440} k={pop(t, 6.95)} text="چشم‌پزشک" bg="#2b6fb0" s={60} rot={-3} />
      <Badge x={820} y={1000} k={pop(t, 8.3)} text="لندن" bg="#d8261c" s={58} rot={4} />
      {/* "president?" — crossed out */}
      {t < 7.2 && <g opacity={fade(t, 5.4, 5.6) * (1 - fade(t, 6.9, 7.2))}><Badge x={720} y={440} k={pop(t, 5.35)} text="رئیس‌جمهور" bg="#fff" fg={INK} s={50} rot={-4} />{t > 6.4 && <path d={`M 540 470 L ${540 + lerp(t, 6.4, 6.65, 0, 360)} ${470 - lerp(t, 6.4, 6.65, 0, 70)}`} stroke="#e2372b" strokeWidth={16} strokeLinecap="round" />}</g>}
      <Vignette o={0.35} />
    </Stage>
  );
};

// 9.32–12.52 the heir: a big portrait of Hafez; Basil in uniform and aviators steps in beside it — "heir" arrow
const S3: React.FC = () => {
  const t = useT(9.32);
  return (
    <Stage>
      <Cam z={lerp(t, 9.32, 12.6, 1.0, 1.06)} cy={900}>
        <rect width={W} height={H} fill="#2a2420" />
        {Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 130 - 20} y={0} width={60} height={H} fill="#332c26" />)}
        <rect y={1450} width={W} height={470} fill="#4a3a2c" />
        <path d="M 0 1450 H 1080" stroke="#6a5440" strokeWidth={10} />
        <Photo x={320} y={720} w={440} k={pop(t, 9.4, 0.45)} id="s3h" vb="30 40 340 425" bg="#7a8aa0"><Hafez mood="stern" height={800} blink={blinkAt(t, 2)} /></Photo>
        <g opacity={fade(t, 10.4, 10.6)}><Txt x={320} y={1130} s={58} fill="#f4e6c8" stroke="#000" sw={10}>حافظ اسد</Txt></g>
        <At x={800} y={lerp(t, 11.1, 11.5, 1700, 1560)} h={1150} opacity={fade(t, 11.1, 11.35)}><Basil glasses mood="neutral" blink={blinkAt(t, 3)} /></At>
        {t > 11.2 && (
          <g opacity={fade(t, 11.2, 11.45)}>
            <path d={`M 560 600 Q 690 470 ${lerp(t, 11.2, 11.6, 600, 760)} ${lerp(t, 11.2, 11.6, 560, 520)}`} stroke="#ffcc33" strokeWidth={14} fill="none" strokeLinecap="round" />
            <path d="M 760 520 l -50 -10 l 26 44 Z" fill="#ffcc33" opacity={fade(t, 11.5, 11.6)} />
          </g>
        )}
        {/* a small crown over Basil: the chosen heir */}
        <g transform={`translate(800 ${400 + Math.sin(t * 3) * 6}) scale(${pop(t, 11.9)})`}>
          <path d="M -70 30 L -80 -40 L -40 -6 L 0 -60 L 40 -6 L 80 -40 L 70 30 Z" fill="#f2c230" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          {[-40, 0, 40].map((cx) => <circle key={cx} cx={cx} cy={10} r={8} fill="#e2372b" />)}
        </g>
      </Cam>
      <Badge x={800} y={1720} k={pop(t, 11.95)} text="باسل اسد" bg="#5a6236" s={56} />
      <Badge x={800} y={300} k={pop(t, 9.4)} text="جانشین؟" bg="#ffcc33" fg={INK} s={56} rot={-4} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// 12.52–16.45 1994: Basil's Mercedes races through the fog on the airport road at dawn — it skids and crashes;
// his photo turns grey with a black ribbon
const S4: React.FC = () => {
  const t = useT(12.52);
  const crash = 15.3;
  const carX = t < crash ? lin(t, 12.52, crash, 1300, 470) : 470 - lerp(t, crash, crash + 0.5, 0, 160);
  const rot = t < crash ? 0 : -lerp(t, crash, crash + 0.5, 0, 38);
  const photo = t > 15.85;
  return (
    <Stage>
      <defs><linearGradient id="s4sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a2238" /><stop offset="1" stopColor="#6a6a80" /></linearGradient></defs>
      <Cam z={1} dx={t > crash && t < crash + 0.5 ? Math.sin(t * 90) * 14 : 0}>
        <rect width={W} height={H} fill="url(#s4sky)" />
        <path d="M 0 1100 L 1080 1060 V 1920 H 0 Z" fill="#2a2c34" />
        <path d="M 0 1300 L 1080 1270" stroke="#3a3c44" strokeWidth={300} />
        {Array.from({ length: 10 }, (_, i) => {
          const x = ((i * 220 + t * 1400) % 2200) - 300;
          return <rect key={i} x={x} y={1290} width={110} height={14} fill="#e8e0b0" opacity={0.8} />;
        })}
        {/* lamp posts streaming right (we chase the car leftward) */}
        {Array.from({ length: 6 }, (_, i) => {
          const x = ((i * 400 + t * 1600) % 2400) - 400;
          return <g key={`l${i}`}><path d={`M ${x} 1110 V 760 H ${x - 60}`} stroke="#1a1a20" strokeWidth={10} fill="none" /><circle cx={x - 60} cy={770} r={60} fill="#ffe6a0" opacity={0.25} /></g>;
        })}
        <Sedan x={carX} y={1360} s={1.15} t={t} lights rot={rot} />
        {t < crash && Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${carX + 280} ${1250 + i * 22} h ${120 + i * 30}`} stroke="#fff" strokeWidth={4} opacity={0.4} />)}
        {/* fog banks */}
        {Array.from({ length: 6 }, (_, i) => <ellipse key={`f${i}`} cx={((i * 300 + t * 60) % 1500) - 200} cy={1080 + (i % 3) * 60} rx={360} ry={70} fill="#c8ccd8" opacity={0.25} />)}
        <Boom x={360} y={1260} k={lin(t, crash, crash + 0.8, 0, 1)} s={1.1} />
        {t > crash + 0.3 && <Smoke x={330} y={1300} t={t} s={0.8} />}
      </Cam>
      <Card x={540} y={420} text="۱۹۹۴" k={pop(t, 13.2) * (photo ? 0 : 1)} size={130} bg="#ffcc33" />
      {photo && <rect width={W} height={H} fill="#000" opacity={0.55 * fade(t, 15.85, 16.1)} />}
      <Photo x={540} y={860} w={460} k={pop(t, 15.85, 0.4)} id="s4b" vb="30 40 340 425" bg="#8a9a7a" grey={lerp(t, 16.0, 16.4, 0, 1)} ribbon={fade(t, 16.1, 16.3)}><Basil glasses mood="neutral" height={800} /></Photo>
      <Flash t={t} at={crash} d={0.3} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// 16.45–20.45 2000: Hafez's portrait goes into mourning; Bashar, 34, sworn in at the podium to applause
const S5: React.FC = () => {
  const t = useT(16.45);
  const swap = 18.32;
  return (
    <Stage>
      <rect width={W} height={H} fill={t < swap ? "#1e1a18" : "#5a1a18"} />
      {t < swap ? (
        <g>
          <Card x={540} y={360} text="۲۰۰۰" k={pop(t, 16.5)} size={130} bg="#fff" />
          <Photo x={540} y={980} w={460} k={pop(t, 16.9, 0.4)} id="s5h" vb="30 40 340 425" bg="#7a8aa0" grey={lerp(t, 17.5, 17.9, 0, 1)} ribbon={fade(t, 17.6, 17.85)}><Hafez mood="stern" height={800} /></Photo>
          {Array.from({ length: 2 }, (_, i) => <g key={i} transform={`translate(${290 + i * 500} 1500)`}><rect x={-12} y={-180} width={24} height={180} fill="#f4efe4" /><path d={`M 0 -180 q ${-10 + Math.sin(t * 8 + i) * 6} -30 0 -50 q 10 20 0 50`} fill="#ffb84a" /></g>)}
        </g>
      ) : (
        <Cam z={lerp(t, swap, 20.5, 1.0, 1.1)} cy={1000}>
          {/* parliament: red curtains, rows of clapping members */}
          {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${i * 140 - 20} 0 Q ${i * 140 + 50} 500 ${i * 140 - 20} 1100`} stroke="#7a2420" strokeWidth={70} fill="none" />)}
          <SyFlagAt x={300} y={240} w={480} t={t} kind="baath" pole={false} />
          <At x={540} y={1500} h={1250}><Bashar variant="young" mood="smile" blink={blinkAt(t, 4)} talk={t > 19.4 ? talkAt(t) * 0.6 : 0} wave={lerp(t, 18.6, 19.0, 0, 0.75)} /></At>
          {/* podium with microphones */}
          <path d="M 330 1240 L 750 1240 L 710 1700 L 370 1700 Z" fill="#6a3e22" stroke={INK} strokeWidth={8} />
          <ellipse cx={540} cy={1420} rx={80} ry={60} fill="#e2c27a" stroke={INK} strokeWidth={5} />
          {[-60, -20, 20, 60].map((dx) => <path key={dx} d={`M ${540 + dx} 1240 L ${540 + dx * 1.4} 1120`} stroke="#2a2a2a" strokeWidth={8} />)}
          {/* clapping hands in the front row */}
          {Array.from({ length: 6 }, (_, i) => {
            const c = Math.abs(Math.sin(t * 12 + i)) * 18;
            return <g key={`h${i}`} transform={`translate(${90 + i * 180} 1800)`}><ellipse cx={-c} cy={0} rx={30} ry={42} fill="#d6a37a" stroke={INK} strokeWidth={4} /><ellipse cx={c} cy={0} rx={30} ry={42} fill="#c99468" stroke={INK} strokeWidth={4} /></g>;
          })}
        </Cam>
      )}
      <Badge x={860} y={760} k={pop(t, 18.7)} text="۳۴ ساله" bg="#ffcc33" fg={INK} s={58} rot={6} />
      <Badge x={540} y={1180} k={t > 19.6 ? pop(t, 19.6) : 0} text="رئیس‌جمهور" bg="#e2372b" s={58} rot={-3} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// a teenager seen from behind (facing the wall): hoodie, jeans, sneakers; one arm can reach up to (hx, hy)
const TeenBack: React.FC<{ x: number; y: number; h: number; hoodie: string; hair?: string; hand?: [number, number]; lean?: number; cap?: boolean; bag?: string }> = ({ x, y, h, hoodie, hair = "#241a14", hand, lean = 0, cap, bag }) => {
  const u = h / 100;
  const sx = x + 13 * u, sy = y - 72 * u; // right shoulder
  return (
    <g transform={`rotate(${lean} ${x} ${y})`}>
      <ellipse cx={x} cy={y + 2 * u} rx={22 * u} ry={3 * u} fill="#000" opacity={0.25} />
      {/* legs */}
      <path d={`M ${x - 9 * u} ${y - 40 * u} L ${x - 10 * u} ${y - 3 * u} M ${x + 9 * u} ${y - 40 * u} L ${x + 10 * u} ${y - 3 * u}`} stroke="#2e4a78" strokeWidth={11 * u} strokeLinecap="round" />
      <path d={`M ${x - 17 * u} ${y} h 14 M ${x + 4 * u} ${y} h 14`} stroke="#f2f2ee" strokeWidth={6 * u} strokeLinecap="round" />
      {/* hoodie body */}
      <path d={`M ${x - 18 * u} ${y - 74 * u} Q ${x} ${y - 80 * u} ${x + 18 * u} ${y - 74 * u} L ${x + 20 * u} ${y - 38 * u} Q ${x} ${y - 34 * u} ${x - 20 * u} ${y - 38 * u} Z`} fill={hoodie} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M ${x - 10 * u} ${y - 76 * u} Q ${x} ${y - 66 * u} ${x + 10 * u} ${y - 76 * u}`} fill="none" stroke={INK} strokeWidth={4} />
      {/* hood folds, seam and pocket band */}
      <path d={`M ${x - 12 * u} ${y - 75 * u} Q ${x - 8 * u} ${y - 62 * u} ${x} ${y - 60 * u} Q ${x + 8 * u} ${y - 62 * u} ${x + 12 * u} ${y - 75 * u}`} fill="#000" opacity={0.18} />
      <path d={`M ${x} ${y - 60 * u} V ${y - 37 * u}`} stroke="#000" strokeWidth={3} opacity={0.25} />
      <path d={`M ${x - 19 * u} ${y - 42 * u} Q ${x} ${y - 38 * u} ${x + 19 * u} ${y - 42 * u}`} stroke="#000" strokeWidth={6} opacity={0.22} fill="none" />
      {bag && (
        <g>
          <path d={`M ${x - 9 * u} ${y - 74 * u} L ${x - 11 * u} ${y - 58 * u} M ${x + 9 * u} ${y - 74 * u} L ${x + 11 * u} ${y - 58 * u}`} stroke="#222" strokeWidth={3 * u} strokeLinecap="round" />
          <rect x={x - 12 * u} y={y - 68 * u} width={24 * u} height={26 * u} rx={6 * u} fill={bag} stroke={INK} strokeWidth={4} />
          <rect x={x - 8 * u} y={y - 56 * u} width={16 * u} height={10 * u} rx={3 * u} fill="#000" opacity={0.2} stroke={INK} strokeWidth={3} />
          <path d={`M ${x - 10 * u} ${y - 62 * u} H ${x + 10 * u}`} stroke="#e8d040" strokeWidth={2.5} />
        </g>
      )}
      {/* left arm hanging */}
      <path d={`M ${x - 16 * u} ${y - 70 * u} Q ${x - 22 * u} ${y - 56 * u} ${x - 21 * u} ${y - 44 * u}`} stroke={hoodie} strokeWidth={9 * u} fill="none" strokeLinecap="round" />
      <path d={`M ${x - 16 * u} ${y - 70 * u} Q ${x - 22 * u} ${y - 56 * u} ${x - 21 * u} ${y - 44 * u}`} stroke={INK} strokeWidth={9 * u + 8} fill="none" strokeLinecap="round" opacity={0} />
      <circle cx={x - 21 * u} cy={y - 42 * u} r={3.4 * u} fill="#c99468" stroke={INK} strokeWidth={3} />
      {/* right arm: hanging, or raised to the wall */}
      {hand ? (
        <g>
          <path d={`M ${sx} ${sy} Q ${(sx + hand[0]) / 2 + 6 * u} ${(sy + hand[1]) / 2 + 4 * u} ${hand[0]} ${hand[1]}`} stroke={INK} strokeWidth={9 * u + 8} fill="none" strokeLinecap="round" />
          <path d={`M ${sx} ${sy} Q ${(sx + hand[0]) / 2 + 6 * u} ${(sy + hand[1]) / 2 + 4 * u} ${hand[0]} ${hand[1]}`} stroke={hoodie} strokeWidth={9 * u} fill="none" strokeLinecap="round" />
          <circle cx={hand[0]} cy={hand[1]} r={3.6 * u} fill="#c99468" stroke={INK} strokeWidth={3} />
        </g>
      ) : (
        <g>
          <path d={`M ${x + 16 * u} ${y - 70 * u} Q ${x + 22 * u} ${y - 56 * u} ${x + 21 * u} ${y - 44 * u}`} stroke={INK} strokeWidth={9 * u + 8} fill="none" strokeLinecap="round" />
          <path d={`M ${x + 16 * u} ${y - 70 * u} Q ${x + 22 * u} ${y - 56 * u} ${x + 21 * u} ${y - 44 * u}`} stroke={hoodie} strokeWidth={9 * u} fill="none" strokeLinecap="round" />
          <circle cx={x + 21 * u} cy={y - 42 * u} r={3.4 * u} fill="#c99468" stroke={INK} strokeWidth={3} />
        </g>
      )}
      {/* back of the head: hair, ears */}
      <circle cx={x - 10.5 * u} cy={y - 87 * u} r={3 * u} fill="#c99468" stroke={INK} strokeWidth={3} />
      <circle cx={x + 10.5 * u} cy={y - 87 * u} r={3 * u} fill="#c99468" stroke={INK} strokeWidth={3} />
      <ellipse cx={x} cy={y - 88 * u} rx={11 * u} ry={12 * u} fill="#c99468" stroke={INK} strokeWidth={4} />
      <path d={`M ${x - 11.5 * u} ${y - 86 * u} Q ${x - 13 * u} ${y - 101 * u} ${x} ${y - 101 * u} Q ${x + 13 * u} ${y - 101 * u} ${x + 11.5 * u} ${y - 86 * u} Q ${x} ${y - 80 * u} ${x - 11.5 * u} ${y - 86 * u} Z`} fill={hair} stroke={INK} strokeWidth={4} />
      {cap && <path d={`M ${x - 12 * u} ${y - 92 * u} Q ${x} ${y - 106 * u} ${x + 12 * u} ${y - 92 * u} Z`} fill="#c0392b" stroke={INK} strokeWidth={4} />}
    </g>
  );
};

// 20.45–26.32 2011, Daraa: dusk at a school wall. Two teenagers, seen from behind, face the wall; one sprays
// «نوبت توئه دکتر!» right to left in big red letters while the other keeps watch
const S6: React.FC = () => {
  const t = useT(20.45);
  const write = lin(t, 23.0, 24.95, 0, 1);
  const tx0 = 960, tx1 = 130; // the text runs from right to left
  const pen = tx0 - write * (tx0 - tx1);
  const penY = 700 + Math.sin(write * 40) * 26;
  const teenX = Math.max(70, Math.min(650, pen - 120)); // the writer stands LEFT of the spray, so his arm never hides what is written
  return (
    <Stage>
      <defs>
        <linearGradient id="s6sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a2e5a" /><stop offset="1" stopColor="#d88a5a" /></linearGradient>
        <clipPath id="s6txt"><rect x={pen - 10} y={520} width={(tx0 - pen + 70) * Math.min(1, write * 20)} height={320} /></clipPath>
      </defs>
      <Cam z={lerp(t, 20.45, 26.4, 1.0, 1.06)} cy={900}>
        <rect width={W} height={H} fill="url(#s6sky)" />
        <Skyline y={420} c="#4a3a4a" />
        {/* school wall with a lamp */}
        <rect x={-20} y={420} width={1120} height={760} fill="#d8c6a2" stroke={INK} strokeWidth={8} />
        {Array.from({ length: 9 }, (_, r) => Array.from({ length: 7 }, (_, c) => <rect key={`${r}-${c}`} x={c * 170 - (r % 2) * 85} y={420 + r * 88} width={170} height={88} fill="none" stroke="#c2ae88" strokeWidth={4} />))}
        <rect x={-20} y={1180} width={1120} height={740} fill="#8a7a64" />
        <path d="M -20 1180 H 1100" stroke="#6a5a48" strokeWidth={12} />
        <path d="M 540 420 v 40 h 60" stroke="#2a2a2a" strokeWidth={8} fill="none" /><circle cx={610} cy={470} r={16} fill="#ffe6a0" /><ellipse cx={610} cy={560} rx={260} ry={150} fill="#ffe6a0" opacity={0.18} />
        {/* the slogan, sprayed as the hand moves */}
        <g clipPath="url(#s6txt)">
          <text x={545} y={752} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontWeight={800} fontSize={140} fill="none" stroke="#c0201a" strokeWidth={22} opacity={0.18} transform="rotate(-3 545 750)">نوبت توئه دکتر!</text>
          <text x={545} y={750} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontWeight={800} fontSize={140} fill="#d0221a" stroke="#7a0f0a" strokeWidth={3} transform="rotate(-3 545 750)">نوبت توئه دکتر!</text>
          {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${170 + i * 66} ${772 + (i % 3) * 6} v ${30 + (i * 17) % 50}`} stroke="#c0201a" strokeWidth={6} strokeLinecap="round" />)}
        </g>
        {t > 23.0 && t < 25.0 && <g><circle cx={pen} cy={penY} r={40} fill="#c0201a" opacity={0.25} />{Array.from({ length: 8 }, (_, i) => <circle key={i} cx={pen + Math.sin(i * 2.3 + t * 30) * 34} cy={penY + Math.cos(i * 1.7 + t * 25) * 30} r={4} fill="#c0201a" opacity={0.6} />)}</g>}
        {/* cans, a schoolbag and a ball on the pavement */}
        <g><rect x={300} y={1300} width={30} height={64} rx={8} fill="#2a8a3a" stroke={INK} strokeWidth={5} /><rect x={340} y={1310} width={30} height={54} rx={8} fill="#e8b020" stroke={INK} strokeWidth={5} transform="rotate(70 355 1337)" />
        <circle cx={1000} cy={1330} r={34} fill="#f4f0e6" stroke={INK} strokeWidth={5} /><path d="M 972 1318 Q 1000 1340 1028 1318 M 1000 1296 V 1364" stroke={INK} strokeWidth={4} fill="none" /></g>
        {/* the lookout on the left, the writer at the wall */}
        {/* the lookout stands back on the right, turning his head to the street; only the other one writes */}
        <g transform={`translate(${Math.sin(t * 1.2) * 6} 0)`}><TeenBack x={975} y={1640} h={520} hoodie="#6a8a3a" lean={-4 + Math.sin(t * 1.5) * 3} cap bag="#b0402a" /></g>
        <TeenBack x={teenX} y={1600} h={640} hoodie="#2f5a9a" bag="#3a3a44" hand={t > 22.85 && t < 25.25 ? [pen - 14, penY + 26] : undefined} />
        {t > 22.85 && t < 25.25 && <Spray x={pen - 6} y={penY + 30} rot={-70} s={1.5} />}
      </Cam>
      <Card x={540} y={420} text="۲۰۱۱" k={pop(t, 20.5) * (1 - fade(t, 22.9, 23.1))} size={110} bg="#fff" />
      <Badge x={540} y={420} k={t > 23.1 ? pop(t, 23.15) * (1 - fade(t, 23.6, 23.8)) : 0} text="دَرعا" bg="#2b6fb0" s={60} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// 26.32–30.48 a police truck comes for the boys (they're taken); then the street fills — a crowd marching at us
// with the green revolution flags; on "war" smoke rises and a tank rolls in
const S7: React.FC = () => {
  const t = useT(26.32);
  const crowd = t > 27.72;
  const war = t > 29.4;
  return (
    <Stage>
      {!crowd ? (
        <g>
          <rect width={W} height={H} fill="#2a2040" />
          <Skyline y={760} c="#3a3050" />
          <rect y={760} width={W} height={1160} fill="#4a4250" />
          <rect x={-20} y={900} width={1120} height={360} fill="#d8c6a2" opacity={0.85} />
          <text x={540} y={1110} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={96} fill="#c0201a" transform="rotate(-4 540 1110)">نوبت توئه دکتر!</text>
          <rect y={1260} width={W} height={660} fill="#3a3440" />
          <PoliceCar x={lin(t, 26.32, 27.0, 1400, 560)} y={1560} s={1.4} t={t} />
          {Array.from({ length: 2 }, (_, i) => <At key={i} x={340 + i * 160} y={1440} h={520} opacity={1 - fade(t, 26.9, 27.3)}><Civilian kind="boy" tone={i + 1} robe={i ? "#6a8a3a" : "#3a5a8a"} /></At>)}
          <Badge x={540} y={420} k={pop(t, 26.38)} text="دستگیر و شکنجه" bg="#2a2a2a" s={56} rot={-3} />
        </g>
      ) : (
        <Cam z={lerp(t, 27.65, 30.5, 1.0, 1.08)} cy={1100}>
          <rect width={W} height={H} fill={war ? "#5a2a1e" : "#c9a070"} />
          <Skyline y={900} c={war ? "#3a1e18" : "#8a6a4a"} />
          <rect y={900} width={W} height={1020} fill={war ? "#4a2a22" : "#b08a5e"} />
          {war && <><Smoke x={200} y={900} t={t} s={1.3} /><Smoke x={820} y={880} t={t + 3} s={1.1} /></>}
          {/* the crowd: rows marching toward the camera; back rows small */}
          {Array.from({ length: 4 }, (_, r) => Array.from({ length: 6 - (r > 1 ? 1 : 0) }, (_, c) => {
            const seed = r * 7 + c;
            const kind = (["man", "boy", "woman", "man", "elder"] as const)[seed % 5];
            return (
              <Walker key={`${r}-${c}`} t={t} t0={27.65} t1={30.5} x0={90 + c * 190 + (r % 2) * 80} y0={1000 + r * 140} y1={1080 + r * 190} h0={220 + r * 120} h1={260 + r * 170} seed={seed}>
                <Civilian kind={kind} tone={seed % 4} />
              </Walker>
            );
          }))}
          {[160, 540, 900].map((fx, i) => <SyFlagAt key={i} x={fx - 100} y={lerp(t, 27.65, 30.5, 760, 800) + (i % 2) * 40 + Math.sin(t * 7 + i) * 6} w={200} t={t + i} kind="revolution" />)}
          {war && <Tank x={lin(t, 29.4, 30.5, 1300, 900)} y={1100} s={0.8} />}
        </Cam>
      )}
      <Badge x={540} y={420} k={war ? pop(t, 29.45) : 0} text="جنگ" bg="#e2372b" s={72} rot={-4} />
      <Flash t={t} at={27.65} d={0.18} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// 30.48–34.93 thirteen years of war: a ruined city under smoke; the counter; families walking toward us
const S8: React.FC = () => {
  const t = useT(30.48);
  return (
    <Stage>
      <defs><linearGradient id="s8sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a4a44" /><stop offset="1" stopColor="#b08a6a" /></linearGradient></defs>
      <Cam z={lerp(t, 30.48, 35, 1.05, 1.0)} cy={1100}>
        <rect width={W} height={H} fill="url(#s8sky)" />
        <Ruins y={1100} color="#6a5a4e" seed={1} s={0.9} x0={-40} />
        <Smoke x={300} y={800} t={t} s={1.2} /><Smoke x={800} y={760} t={t + 2} s={1.0} />
        <Ruins y={1180} color="#4e4038" seed={4} s={1.1} x0={-160} />
        <rect y={1180} width={W} height={740} fill="#8a7460" />
        {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${(i * 97) % W} ${1220 + (i * 53) % 600} l 30 -16 l 26 18 l -18 14 Z`} fill="#6a5a4a" stroke={INK} strokeWidth={3} />)}
        {/* refugees walking toward the camera */}
        {t > 32.7 && (["woman", "boy", "elder", "man", "woman"] as const).map((k, i) => (
          <Walker key={i} t={t} t0={32.7} t1={35} x0={220 + i * 160} y0={1230} y1={1500 + (i % 2) * 50} h0={260} h1={560} seed={i}>
            <Civilian kind={k} tone={i % 4} />
          </Walker>
        ))}
      </Cam>
      <g transform="translate(540 460)">
        <Card x={0} y={0} text={`${Math.round(lin(t, 30.5, 31.6, 1, 13)).toLocaleString("fa-IR")} سال`} k={pop(t, 30.5)} size={120} bg="#fff" />
      </g>
      <Badge x={540} y={680} k={pop(t, 32.0)} text="صدها هزار کشته" bg="#2a2a2a" s={54} rot={-2} />
      <Badge x={540} y={820} k={pop(t, 33.7)} text="میلیون‌ها آواره" bg="#e2372b" s={54} rot={2} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// 34.93–39.04 on the edge: storm, Bashar teeters at a cliff edge, stones crumble — each time, unseen hands from
// the dark grab his jacket and haul him back (no flags: just anonymous gloved hands and ropes from above)
const S9: React.FC = () => {
  const t = useT(34.93);
  const tip = t < 37.1 ? lerp(t, 35.8, 36.6, 0, 14) + Math.sin(t * 9) * 2 : lerp(t, 37.1, 38.2, 14, -4);
  const grab = lerp(t, 37.05, 37.5, 0, 1);
  const pull = lerp(t, 37.6, 38.6, 0, 1);
  const bx = 640 - pull * 130;
  return (
    <Stage>
      <defs><linearGradient id="s9sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#141826" /><stop offset="1" stopColor="#3a3a52" /></linearGradient></defs>
      <Cam z={lerp(t, 34.93, 39.1, 1.0, 1.1)} cy={1000}>
        <rect width={W} height={H} fill="url(#s9sky)" />
        {t > 35.5 && t < 35.65 && <rect width={W} height={H} fill="#cfd8ff" opacity={0.4} />}
        <path d="M 900 120 l -60 160 l 40 0 l -70 200" stroke="#e8ecff" strokeWidth={8} fill="none" opacity={t > 35.5 && t < 35.65 ? 1 : 0} />
        {/* abyss to the right, cliff to the left */}
        <path d="M -20 1350 L 760 1350 L 800 1400 L 770 1480 L 820 1600 L 780 1920 L -20 1920 Z" fill="#3a3228" stroke={INK} strokeWidth={8} />
        <path d="M -20 1350 L 760 1350" stroke="#5a4a3a" strokeWidth={16} />
        {Array.from({ length: 4 }, (_, i) => {
          const k = lin(t, 36.2 + i * 0.12, 37.2 + i * 0.12, 0, 1);
          return k > 0 ? <path key={i} d="M -16 0 l 14 -14 l 18 6 l -4 16 Z" transform={`translate(${770 + i * 14} ${1360 + k * k * 600}) rotate(${k * 300})`} fill="#5a4a3a" stroke={INK} strokeWidth={3} /> : null;
        })}
        <At x={bx} y={1352} h={1100} rot={tip}><Bashar variant="power" mood={t > 35.8 && t < 38 ? "scared" : "stern"} blink={blinkAt(t, 5)} look={0.3} /></At>
        {/* the hands: two arms in dark sleeves reach out of the shadow on the left and grip his shoulder and arm */}
        {grab > 0 && [0, 1].map((k) => {
          const y = 880 + k * 170;
          const reach = bx - 150 + k * 20 - (1 - grab) * 700;
          return (
            <g key={k}>
              <path d={`M -60 ${y + 90} C ${reach * 0.35} ${y + 60} ${reach * 0.7} ${y + 10} ${reach - 40} ${y}`} stroke="#23232e" strokeWidth={84} fill="none" strokeLinecap="round" />
              <path d={`M -60 ${y + 90} C ${reach * 0.35} ${y + 60} ${reach * 0.7} ${y + 10} ${reach - 40} ${y}`} stroke="#34344a" strokeWidth={30} fill="none" strokeLinecap="round" opacity={0.6} />
              <rect x={reach - 70} y={y - 46} width={34} height={92} rx={10} fill="#e8e4da" stroke={INK} strokeWidth={4} />
              <g transform={`translate(${reach} ${y})`}>
                <path d="M -40 -40 Q 10 -52 42 -30 Q 58 -10 50 14 L 44 40 Q 0 52 -40 40 Z" fill="#c9946a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
                {[-26, -8, 10, 28].map((fy, i) => <path key={i} d={`M 30 ${fy} q 34 -2 36 14 q 0 12 -18 10`} fill="#c9946a" stroke={INK} strokeWidth={4} strokeLinecap="round" />)}
                <path d="M -20 -40 q 20 -20 46 -10" fill="none" stroke={INK} strokeWidth={4} />
              </g>
            </g>
          );
        })}
        {/* the shadow they come from */}
        <ellipse cx={-80} cy={980} rx={260} ry={520} fill="#07080e" opacity={0.85 * grab} />
      </Cam>
      <Badge x={540} y={420} k={pop(t, 36.25) * (1 - fade(t, 36.9, 37.1))} text="لبه‌ی سقوط" bg="#e2372b" s={58} rot={-3} />
      <Badge x={540} y={420} k={t > 37.15 ? pop(t, 37.15) : 0} text="هر بار نجات" bg="#ffcc33" fg={INK} s={58} rot={3} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// 39.04–42.98 Azar 1403 (Nov 2024): the date card; the map of the north-west — the offensive bursts out of Idlib
const S10: React.FC = () => {
  const t = useT(39.04);
  const z = lerp(t, 39.6, 41.0, 1.9, 3.4);
  const [ix, iy] = geo(CITY.idlib[0], CITY.idlib[1]);
  return (
    <Stage>
      <MapView c={[lerp(t, 39.6, 41.0, 35.0, 35.4), lerp(t, 39.6, 41.0, 38.4, 36.9)]} z={z} cy={980} labels={t < 40.6}>
        <City at={CITY.aleppo} label="حلب" s={1 / z * 2.2} k={1} />
        <City at={CITY.hama} label="حما" s={1 / z * 2.2} k={1} />
        <City at={CITY.homs} label="حمص" s={1 / z * 2.2} k={1} />
        <City at={CITY.damascus} label="دمشق" s={1 / z * 2.2} k={1} color="#c0392b" />
        <Pin at={CITY.idlib} k={pop(t, 41.8)} label="ادلب" s={0.42} color="#1f8a3a" />
        {t > 42.2 && Array.from({ length: 3 }, (_, i) => {
          const k = lin(t, 42.2 + i * 0.12, 43.0 + i * 0.12, 0, 1);
          return <TopCar key={i} x={ix + k * 32} y={iy + 8 + i * 6} rot={8} s={0.18} color="#e8e4da" />;
        })}
        {t > 42.25 && <path d={`M ${ix} ${iy} L ${ix + lin(t, 42.25, 42.98, 0, 34)} ${iy + lin(t, 42.25, 42.98, 0, 4)}`} stroke="#1f8a3a" strokeWidth={4} strokeLinecap="round" />}
      </MapView>
      <g opacity={1 - fade(t, 40.9, 41.2)}><rect width={W} height={H} fill="#000" opacity={0.25} /><Card x={540} y={760} text="آذر ۱۴۰۳" k={pop(t, 39.4)} size={130} bg="#fff" /></g>
      <Vignette o={0.35} />
    </Stage>
  );
};

// 42.98–46.75 three days: Aleppo falls (flag swap), then Hama, then Homs — the arrow runs south toward Damascus
const S11: React.FC = () => {
  const t = useT(42.98);
  const z = lerp(t, 42.98, 46.75, 3.2, 2.6);
  const P = [CITY.idlib, CITY.aleppo, CITY.hama, CITY.homs, CITY.damascus].map((c) => geo(c[0], c[1]));
  const fall = [44.15, 45.15, 46.0];
  const arrowK = lin(t, 43.2, 46.7, 0, 1);
  // path: idlib -> aleppo -> hama -> homs -> toward damascus
  const pts = [P[0], P[1], P[2], P[3], [P[3][0] - 8, P[3][1] + 60]] as [number, number][];
  const seg = (k: number) => { const n = pts.length - 1; const f = Math.min(n - 0.001, k * n); const i = Math.floor(f); const r = f - i; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * r, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * r]; };
  const head = seg(arrowK);
  const d = "M " + [...pts.slice(0, Math.floor(arrowK * (pts.length - 1)) + 1), head].map((p) => `${p[0]} ${p[1]}`).join(" L ");
  return (
    <Stage>
      <MapView c={[lerp(t, 42.98, 46.75, 35.6, 34.6), 36.9]} z={z} cy={960} labels={false}>
        <path d={d} stroke="#1f8a3a" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={head[0]} cy={head[1]} r={6} fill="#1f8a3a" stroke="#fff" strokeWidth={2} />
        <City at={CITY.damascus} label="دمشق" s={0.8} k={1} color="#c0392b" />
        <Pin at={CITY.idlib} k={1} s={0.32} color="#1f8a3a" />
        {[CITY.aleppo, CITY.hama, CITY.homs].map((c, i) => <Pin key={i} at={c} k={pop(t, fall[i])} s={0.36} label={["حلب", "حما", "حمص"][i]} color="#1f8a3a" side="right" />)}
        {[CITY.aleppo, CITY.hama, CITY.homs].map((c, i) => {
          const [x, y] = geo(c[0], c[1]);
          return t < fall[i] ? <g key={`b${i}`} transform={`translate(${x - 14} ${y - 34})`}><SyriaFlag w={28} t={t} kind="baath" pole={false} /></g> : null;
        })}
      </MapView>
      <Card x={540} y={420} text="۳ روز" k={pop(t, 43.35)} size={110} bg="#ffcc33" />
      <Vignette o={0.35} />
    </Stage>
  );
};

// 46.75–50.94 an army that fought 13 years melts away: abandoned tanks, helmets and jackets on the road,
// soldiers in plain clothes walking off toward us
const S12: React.FC = () => {
  const t = useT(46.75);
  return (
    <Stage>
      <defs><linearGradient id="s12sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8aa0b8" /><stop offset="1" stopColor="#e2c89a" /></linearGradient></defs>
      <Cam z={lerp(t, 46.75, 51, 1.0, 1.08)} cy={1100}>
        <rect width={W} height={H} fill="url(#s12sky)" />
        <path d="M -20 900 Q 300 820 600 880 Q 850 920 1100 860 V 1000 H -20 Z" fill="#b0946a" />
        <rect y={980} width={W} height={940} fill="#cdb084" />
        <path d="M 470 980 L 610 980 L 1000 1920 L 80 1920 Z" fill="#6a6660" />
        <path d="M 540 990 V 1920" stroke="#e8e0b0" strokeWidth={10} strokeDasharray="60 60" />
        <Tank x={230} y={1100} s={0.6} />
        <Tank x={880} y={1180} s={0.75} flip />
        <Helmet x={420} y={1500} s={1.1} rot={-12} /><Helmet x={720} y={1620} s={1.2} rot={18} /><Helmet x={590} y={1340} s={0.8} />
        <Jacket x={300} y={1680} s={1.4} rot={8} /><Jacket x={800} y={1430} s={1.1} rot={-14} /><Jacket x={520} y={1780} s={1.5} rot={-4} />
        {(["man", "aide", "man"] as const).map((k, i) => (
          <Walker key={i} t={t} t0={46.75} t1={51} x0={440 + i * 110} x1={300 + i * 240} y0={1060} y1={1380} h0={240} h1={620} seed={i * 2}>
            <Civilian kind={k} tone={i + 1} robe={k === "aide" ? "#6a6f3c" : undefined} />
          </Walker>
        ))}
      </Cam>
      <Badge x={540} y={420} k={pop(t, 48.85)} text="بدون جنگ" bg="#2a2a2a" s={60} rot={-3} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// 50.94–56.40 night of 8 Dec 2024 (18 Azar): the palace on the hill, a black car with its lights off slips out
// toward us; cut inside — aides still at their desks, Bashar's portrait on the wall, the phone ringing, unaware
const S13: React.FC = () => {
  const t = useT(50.94);
  const inside = t > 54.29;
  return (
    <Stage>
      {!inside ? (
        t < 52.75 ? (
          <Cam z={lerp(t, 50.94, 52.75, 1.0, 1.12)} cy={950}>
            <defs><linearGradient id="s13sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#070b1e" /><stop offset="0.7" stopColor="#1a2246" /><stop offset="1" stopColor="#2c2a52" /></linearGradient>
              <radialGradient id="s13moon"><stop offset="0" stopColor="#fff6d8" stopOpacity="0.55" /><stop offset="1" stopColor="#fff6d8" stopOpacity="0" /></radialGradient></defs>
            <rect width={W} height={H} fill="url(#s13sky)" />
            <Stars n={80} />
            <circle cx={820} cy={330} r={220} fill="url(#s13moon)" />
            <Moon x={820} y={330} />
            {/* Mount Mezzeh with the palace, its windows going dark one by one */}
            <path d="M -40 1180 Q 200 900 540 860 Q 880 900 1120 1180 Z" fill="#141a34" />
            <g transform="translate(540 980) scale(1.05)">
              <rect x={-380} y={-250} width={760} height={210} fill="#4a4e64" stroke={INK} strokeWidth={7} />
              <rect x={-410} y={-280} width={820} height={34} fill="#3e4258" stroke={INK} strokeWidth={6} />
              {Array.from({ length: 13 }, (_, i) => <rect key={i} x={-350 + i * 56} y={-240} width={22} height={196} fill="#5a5e76" stroke={INK} strokeWidth={3} />)}
              {Array.from({ length: 12 }, (_, i) => {
                const off = 51.9 + ((i * 5) % 12) * 0.06;
                const on = t < off ? 1 : 1 - lin(t, off, off + 0.12, 0, 1);
                return <g key={`w${i}`}><rect x={-322 + i * 56} y={-200} width={28} height={110} fill="#20243a" /><rect x={-322 + i * 56} y={-200} width={28} height={110} fill="#ffd98a" opacity={on} /></g>;
              })}
              <ellipse cx={0} cy={-150} rx={460} ry={180} fill="#ffd98a" opacity={0.12 * (1 - lin(t, 51.9, 52.7, 0, 1))} />
            </g>
            {/* cypress rows on the slope */}
            {[-20, 90, 960, 1070].map((x, i) => <path key={i} d={`M ${x} 1200 C ${x - 34} 1080 ${x - 20} 940 ${x} 860 C ${x + 20} 940 ${x + 34} 1080 ${x} 1200 Z`} fill="#0c1226" />)}
            {/* the city below: twinkling lights */}
            <rect y={1180} width={W} height={740} fill="#0e1430" />
            {Array.from({ length: 90 }, (_, i) => <circle key={i} cx={(i * 131) % W} cy={1230 + ((i * 73) % 650)} r={2 + (i % 3)} fill={i % 4 ? "#ffcf7a" : "#fff2c8"} opacity={0.35 + 0.5 * Math.abs(Math.sin(t * 2 + i))} />)}
            <Skyline y={1260} c="#0b1026" />
          </Cam>
        ) : (
          <Cam z={lerp(t, 52.75, 54.3, 1.08, 1.0)} cy={1100}>
            <rect width={W} height={H} fill="#0a0f24" />
            <Stars n={40} />
            <Moon x={180} y={300} />
            {/* palace wall and gate (stone pillars, lanterns) */}
            <rect x={-20} y={820} width={1120} height={420} fill="#2a2e44" />
            {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 100 - 20} y={800} width={90} height={30} fill="#33384f" stroke="#1a1d2c" strokeWidth={3} />)}
            {[600, 1000].map((x) => (
              <g key={x}>
                <rect x={x - 45} y={700} width={90} height={540} fill="#3a3e58" stroke={INK} strokeWidth={6} />
                <rect x={x - 60} y={690} width={120} height={30} fill="#454a66" stroke={INK} strokeWidth={5} />
                <rect x={x - 18} y={630} width={36} height={60} rx={6} fill="#ffd98a" stroke={INK} strokeWidth={4} />
                <circle cx={x} cy={660} r={70} fill="#ffd98a" opacity={0.18} />
              </g>
            ))}
            {/* the iron gate swinging open */}
            {[0, 1].map((k) => {
              const o = lerp(t, 52.8, 53.2, 0, 1);
              const w = 155 * Math.cos(o * 1.3);
              const x0 = k ? 955 : 645;
              return <g key={k} transform={`translate(${x0} 0) scale(${k ? -1 : 1} 1)`}>
                <rect x={0} y={860} width={w} height={380} fill="none" stroke="#151826" strokeWidth={8} />
                {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${(w / 6) * (i + 0.5)} 860 V 1240`} stroke="#151826" strokeWidth={7} />)}
              </g>;
            })}
            {/* trees and the driveway that runs out to the left */}
            <path d="M 600 1240 H 1000 L 1100 1300 L 1100 1500 L -40 1500 L -40 1300 Z" fill="#1c2034" />
            <path d="M -40 1500 H 1100 V 1920 H -40 Z" fill="#101428" />
            {[120, 330, 460].map((x, i) => <path key={i} d={`M ${x} 1240 C ${x - 40} 1100 ${x - 26} 900 ${x} 780 C ${x + 26} 900 ${x + 40} 1100 ${x} 1240 Z`} fill="#0c1226" />)}
            {/* black saloon, lights off, nose LEFT, rolls out of the gate and off to the left; his silhouette in the back */}
            {(() => {
              const cx = lerp(t, 53.0, 54.4, 900, -260);
              return (
                <g>
                  <Sedan x={cx} y={1420} s={1.0} t={t * 0.6} color="#0e0f14" />
                  <g transform={`translate(${cx + 60} 1300)`}>
                    <path d="M -16 6 Q -18 -26 0 -32 Q 18 -30 16 -4 L 12 6 Z" fill="#05060a" />
                    <path d="M -8 6 V 16 M 8 6 V 16" stroke="#05060a" strokeWidth={10} />
                  </g>
                </g>
              );
            })()}
            <rect width={W} height={H} fill="#0a0f24" opacity={0.2} />
          </Cam>
        )
      ) : (
        <Cam z={lerp(t, 54.2, 56.45, 1.05, 1.0)} cy={1000}>
          <rect width={W} height={H} fill="#3a2e26" />
          <rect y={1260} width={W} height={660} fill="#5a3e2a" />
          <rect x={360} y={260} width={360} height={460} fill="#8a6234" stroke={INK} strokeWidth={8} />
          <Photo x={540} y={490} w={300} k={1} id="s13p" vb="30 40 340 425" bg="#7a8aa0"><Bashar variant="power" mood="stern" height={800} /></Photo>
          <SyFlagAt x={90} y={300} w={200} t={t} kind="baath" />
          <rect x={60} y={840} width={260} height={360} fill="#2a2e3e" stroke={INK} strokeWidth={6} /><rect x={80} y={860} width={220} height={320} fill="#0b1026" /><Moon x={190} y={960} />
          <At x={300} y={1420} h={720}><Civilian kind="aide" tone={2} talk={talkAt(t) * 0.5} blink={blinkAt(t, 3)} /></At>
          <At x={800} y={1420} h={720}><Civilian kind="aide" tone={0} blink={blinkAt(t, 6)} robe="#2a3a5a" /></At>
          <Desk x={300} y={1300} s={0.85} />
          <Desk x={800} y={1300} s={0.85} ring={t} />
          <g transform={`translate(800 ${720 + Math.sin(t * 4) * 6})`} opacity={fade(t, 54.9, 55.1)}><Txt x={0} y={0} s={120} fill="#ffcc33" stroke={INK} sw={10}>؟</Txt></g>
        </Cam>
      )}
      <Card x={540} y={430} text="۱۸ آذر" k={pop(t, 51.2) * (1 - fade(t, 52.6, 52.8))} size={110} bg="#fff" />
      <Badge x={540} y={430} k={t > 52.75 && !inside ? pop(t, 52.75) : 0} text="بی‌سروصدا" bg="#1c2240" s={58} rot={-3} />
      <Badge x={540} y={420} k={inside ? pop(t, 55.6) : 0} text="بی‌خبر" bg="#e2372b" s={58} rot={3} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// 56.40–60.66 to the Russian air base at Hmeimim on the coast, then a plane north — the map pulls back to Moscow
const S14: React.FC = () => {
  const t = useT(56.4);
  const d = geo(CITY.damascus[0], CITY.damascus[1]), h = geo(CITY.hmeimim[0], CITY.hmeimim[1]), m = geo(CITY.moscow[0], CITY.moscow[1]);
  const carK = lin(t, 56.5, 57.7, 0, 1);
  const flyK = lerp(t, 58.4, 60.4, 0, 1);
  const z = t < 58.4 ? lerp(t, 56.4, 57.7, 2.4, 2.6) : lerp(t, 58.4, 59.9, 2.6, 0.62);
  const cLat = t < 58.4 ? 34.5 : lerp(t, 58.4, 59.9, 34.5, 45.8);
  const cLon = t < 58.4 ? 36.3 : lerp(t, 58.4, 59.9, 36.3, 37.0);
  const car = [d[0] + (h[0] - d[0]) * carK, d[1] + (h[1] - d[1]) * carK];
  const pl = [h[0] + (m[0] - h[0]) * flyK, h[1] + (m[1] - h[1]) * flyK];
  const ang = (Math.atan2(m[1] - h[1], m[0] - h[0]) * 180) / Math.PI;
  return (
    <Stage>
      <MapView c={[cLat, cLon]} z={z} cy={1000} north={lerp(t, 58.4, 59.2, 0, 1)}>
        <City at={CITY.damascus} label="دمشق" s={1.6 / z * 1.6} k={1} color="#c0392b" />
        <path d={`M ${d[0]} ${d[1]} L ${car[0]} ${car[1]}`} stroke="#15161c" strokeWidth={4 / z * 2} strokeDasharray={`${8 / z * 2} ${6 / z * 2}`} />
        {flyK <= 0 && <TopCar x={car[0]} y={car[1]} rot={(Math.atan2(h[1] - d[1], h[0] - d[0]) * 180) / Math.PI} s={0.22 / z * 2.6} color="#15161c" />}
        <Pin at={CITY.hmeimim} k={pop(t, 57.55)} label="حمیمیم" s={0.9 / z} color="#2a3a5a" side="left" />
        {flyK > 0 && <path d={`M ${h[0]} ${h[1]} L ${pl[0]} ${pl[1]}`} stroke="#fff" strokeWidth={5 / z} strokeDasharray={`${14 / z} ${10 / z}`} />}
        {flyK > 0 && <MapPlane x={pl[0]} y={pl[1]} rot={ang} s={1.6 / z} />}
      </MapView>
            <Vignette o={0.35} />
    </Stage>
  );
};

// 60.66–63.55 dawn: fighters walk into Damascus with the green flag; then the palace hall — empty, the portrait
// knocked off the wall, papers on the floor
const S15: React.FC = () => {
  const t = useT(60.66);
  const hall = t > 62.71;
  return (
    <Stage>
      <defs><linearGradient id="s15sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2a86a" /><stop offset="1" stopColor="#fbe0a8" /></linearGradient></defs>
      {!hall ? (
        <Cam z={lerp(t, 60.66, 62.7, 1.0, 1.06)} cy={1100}>
          <rect width={W} height={H} fill="url(#s15sky)" />
          <circle cx={540} cy={900} r={160} fill="#fff1c0" opacity={0.85} />
          <Skyline y={1060} c="#7a5a4a" hill="#c08a6a" />
          <rect y={1060} width={W} height={860} fill="#c9a87e" />
          {[0, 1, 2, 3].map((i) => (
            <Walker key={i} t={t} t0={60.66} t1={62.7} x0={250 + i * 190} y0={1200 + (i % 2) * 40} y1={1520 + (i % 2) * 60} h0={420} h1={760} seed={i * 3}>
              <Fighter gear={(["band", "keffiyeh", "cap", "band"] as const)[i]} tone={i * 0.3} seed={i} wave={i === 1 ? 0.85 : 0} blink={blinkAt(t, i)} />
            </Walker>
          ))}
          <SyFlagAt x={lerp(t, 60.66, 62.7, 560, 600)} y={lerp(t, 60.66, 62.7, 760, 640) + Math.sin(t * 5) * 6} w={300} t={t} kind="revolution" />
        </Cam>
      ) : (
        <Cam z={lerp(t, 62.65, 63.6, 1.1, 1.0)} cy={1000}>
          <defs>
            <linearGradient id="s15wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3e6c8" /><stop offset="1" stopColor="#e2cfa4" /></linearGradient>
            <linearGradient id="s15gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6d77a" /><stop offset="0.5" stopColor="#c9962e" /><stop offset="1" stopColor="#f2cf6a" /></linearGradient>
            <linearGradient id="s15floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#efe6d6" /><stop offset="1" stopColor="#c9bca4" /></linearGradient>
          </defs>
          <rect width={W} height={H} fill="url(#s15wall)" />
          {/* coffered ceiling */}
          <rect width={W} height={200} fill="#e8d6aa" />
          {Array.from({ length: 6 }, (_, i) => <rect key={i} x={20 + i * 180} y={40} width={140} height={120} fill="#f3e3bc" stroke="#c9a65a" strokeWidth={6} />)}
          <path d="M 0 200 H 1080" stroke="url(#s15gold)" strokeWidth={24} />
          {/* marble columns with gold capitals */}
          {[70, 1010].map((x) => (
            <g key={x}>
              <rect x={x - 46} y={220} width={92} height={1100} fill="#f7f1e4" stroke={INK} strokeWidth={5} />
              {[0, 1, 2].map((k) => <path key={k} d={`M ${x - 24 + k * 24} 240 V 1300`} stroke="#ddd2bc" strokeWidth={6} />)}
              <rect x={x - 62} y={210} width={124} height={40} fill="url(#s15gold)" stroke={INK} strokeWidth={4} />
              <rect x={x - 62} y={1300} width={124} height={40} fill="url(#s15gold)" stroke={INK} strokeWidth={4} />
            </g>
          ))}
          {/* heavy red curtains */}
          {[150, 930].map((x, i) => <path key={i} d={`M ${x - 40} 230 Q ${x + (i ? -60 : 60)} 700 ${x - 30} 1300 L ${x + 50} 1300 Q ${x + (i ? 10 : 110)} 700 ${x + 50} 230 Z`} fill="#9a1e22" stroke={INK} strokeWidth={4} />)}
          {/* two gilded paintings and the big portrait (full head in the frame) */}
          {[[300, 560, "#6a8aa8"], [780, 560, "#8a7a4a"]].map(([x, y, c], i) => (
            <g key={i}>
              <rect x={(x as number) - 110} y={(y as number) - 140} width={220} height={280} fill="url(#s15gold)" stroke={INK} strokeWidth={6} />
              <rect x={(x as number) - 88} y={(y as number) - 118} width={176} height={236} fill={c as string} />
              <path d={`M ${(x as number) - 88} ${(y as number) + 60} Q ${x} ${(y as number) - 20} ${(x as number) + 88} ${(y as number) + 40} V ${(y as number) + 118} H ${(x as number) - 88} Z`} fill="#4a6a3a" opacity={0.8} />
              <circle cx={(x as number) + 40} cy={(y as number) - 60} r={22} fill="#f6e2a0" />
            </g>
          ))}
          <Photo x={540} y={560} w={190} k={1} id="s15p" vb="30 40 340 425" bg="#7a8aa0"><Bashar variant="power" mood="stern" height={800} /></Photo>
          {/* crystal chandelier, swaying a little */}
          <g transform={`translate(540 230) rotate(${Math.sin(t * 2) * 2})`}>
            <path d="M 0 -30 V 60" stroke="#c9962e" strokeWidth={6} />
            <path d="M -150 120 Q 0 200 150 120" stroke="url(#s15gold)" strokeWidth={14} fill="none" />
            <path d="M -90 80 Q 0 130 90 80" stroke="url(#s15gold)" strokeWidth={10} fill="none" />
            {Array.from({ length: 9 }, (_, i) => <g key={i}><path d={`M ${-140 + i * 35} ${125 + Math.sin(i / 8 * Math.PI) * 38} v 34`} stroke="#d8eef8" strokeWidth={4} /><path d={`M ${-140 + i * 35} ${162 + Math.sin(i / 8 * Math.PI) * 38} l -8 14 l 8 14 l 8 -14 Z`} fill="#e8f6ff" stroke="#9ac0d8" strokeWidth={2} /></g>)}
            {Array.from({ length: 7 }, (_, i) => <circle key={`c${i}`} cx={-120 + i * 40} cy={112 + Math.sin(i / 6 * Math.PI) * 30} r={9} fill="#fff6c8" />)}
            <circle cx={0} cy={140} r={170} fill="#fff6c8" opacity={0.12} />
          </g>
          {/* marble floor with a red carpet running to us */}
          <path d="M 0 1320 H 1080 V 1920 H 0 Z" fill="url(#s15floor)" />
          {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${540 + (i - 3.5) * 110} 1320 L ${540 + (i - 3.5) * 420} 1920`} stroke="#d8ccb6" strokeWidth={4} />)}
          {[1400, 1520, 1690].map((y) => <path key={y} d={`M 0 ${y} H 1080`} stroke="#d8ccb6" strokeWidth={4} />)}
          <path d="M 470 1320 L 610 1320 L 760 1920 L 320 1920 Z" fill="#9a1e22" />
          <path d="M 470 1320 L 320 1920 M 610 1320 L 760 1920" stroke="url(#s15gold)" strokeWidth={10} />
          {/* gilded sofas either side and a bronze statue on a plinth */}
          {[[200, 1460, 1], [880, 1460, -1]].map(([x, y, k], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${k} 1)`}>
              <path d="M -150 0 Q -160 -120 -110 -130 Q 0 -150 110 -130 Q 160 -120 150 0 Z" fill="#7a1a26" stroke="url(#s15gold)" strokeWidth={10} />
              <rect x={-160} y={-10} width={320} height={60} rx={20} fill="#8a2230" stroke="url(#s15gold)" strokeWidth={8} />
              <path d="M -150 50 l -10 40 M 150 50 l 10 40" stroke="url(#s15gold)" strokeWidth={12} strokeLinecap="round" />
              <circle cx={-70} cy={-50} r={26} fill="#c9962e" opacity={0.7} /><circle cx={70} cy={-50} r={26} fill="#c9962e" opacity={0.7} />
            </g>
          ))}
          <g transform="translate(540 1330)">
            <rect x={-60} y={-160} width={120} height={160} fill="#efe6d6" stroke={INK} strokeWidth={5} />
            <rect x={-74} y={-176} width={148} height={20} fill="url(#s15gold)" stroke={INK} strokeWidth={4} />
            <path d="M -40 -176 Q -50 -250 -20 -280 Q 0 -330 20 -280 Q 50 -250 40 -176 Z" fill="#8a6234" stroke={INK} strokeWidth={4} />
            <circle cx={0} cy={-300} r={26} fill="#8a6234" stroke={INK} strokeWidth={4} />
          </g>
          {/* gleam sweeping across */}
          <rect x={lerp(t, 62.7, 63.55, -300, 1200)} y={0} width={120} height={H} fill="#fff" opacity={0.12} transform={`skewX(-15)`} />
        </Cam>
      )}
      <Badge x={540} y={420} k={pop(t, 61.8) * (hall ? 0 : 1)} text="دمشق" bg="#1f8a3a" s={60} rot={-3} />
      <Badge x={540} y={420} k={hall ? pop(t, 62.95) : 0} text="کاخ خالی" bg="#e2372b" s={60} rot={3} />
      <Flash t={t} at={62.65} d={0.18} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// 63.55–70.17 people pour into the palace garage: rows of luxury cars; the camera pans down the row — Ferrari,
// Lamborghini, Rolls-Royce light up one by one
const S16: React.FC = () => {
  const t = useT(63.55);
  // one continuous camera move (no stops between the cars): slow drift, faster past the cars, slow again at the end
  const pan = interpolate(t, [63.55, 66.4, 67.65, 68.3, 69.1, 70.3], [60, -120, -360, -980, -1600, -1720], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const hits = [67.65, 68.3, 69.1];
  const shine = (i: number) => lin(t, hits[i], hits[i] + 0.25, 0, 1) * (1 - lin(t, hits[i] + 0.5, hits[i] + 0.9, 0, 0.6));
  return (
    <Stage>
      <rect width={W} height={H} fill="#2a2c34" />
      <g transform={`translate(${pan} 0)`}>
        {/* garage: concrete pillars, strip lights, painted bays */}
        <rect x={-200} y={0} width={3400} height={360} fill="#3a3c44" />
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-100 + i * 320} y={120} width={200} height={18} rx={9} fill="#f6f2e0" opacity={0.9} />)}
        <rect x={-200} y={360} width={3400} height={760} fill="#4a4c54" />
        {Array.from({ length: 9 }, (_, i) => <rect key={`c${i}`} x={60 + i * 320} y={360} width={60} height={760} fill="#5a5c64" stroke={INK} strokeWidth={4} />)}
        <rect x={-200} y={1120} width={3400} height={800} fill="#6a6c74" />
        {Array.from({ length: 9 }, (_, i) => <path key={`b${i}`} d={`M ${90 + i * 320} 1120 L ${60 + i * 320} 1900`} stroke="#e8d84a" strokeWidth={8} />)}
        {/* back row (smaller) */}
        {(["merc", "bmw", "merc", "bmw", "merc", "bmw"] as const).map((k, i) => <LuxCar key={`r${i}`} x={180 + i * 380} y={1150} s={0.7} kind={k} />)}
        {/* front row: the stars */}
        <LuxCar x={260} y={1500} s={1.2} kind="merc" />
        <LuxCar x={900} y={1500} s={1.2} kind="ferrari" shine={shine(0)} />
        <LuxCar x={1520} y={1500} s={1.2} kind="lambo" shine={shine(1)} />
        <LuxCar x={2140} y={1500} s={1.2} kind="rolls" shine={shine(2)} />
        {[900, 1520, 2140].map((x, i) => <Badge key={i} x={x} y={1230} k={pop(t, hits[i])} text={["فراری", "لامبورگینی", "رولزرویس"][i]} bg={["#d4161c", "#f2c014", "#1d2340"][i]} fg={i === 1 ? INK : "#fff"} s={50} />)}
      </g>
      {/* the crowd at the door, amazed (stays at the left, the camera moves on) */}
      <g transform={`translate(${pan * 0.4} 0)`} opacity={1 - fade(t, 67.0, 67.6)}>
        <At x={160} y={1720} h={760}><Civilian kind="man" tone={1} talk={talkAt(t) * 0.8} blink={blinkAt(t, 1)} /></At>
        <At x={420} y={1760} h={800}><Fighter gear="cap" tone={0.5} seed={2} rifle={false} blink={blinkAt(t, 2)} /></At>
        <At x={680} y={1740} h={720}><Civilian kind="boy" tone={2} blink={blinkAt(t, 4)} /></At>
        {[160, 680].map((x, i) => <g key={i} transform={`translate(${x + 60} ${1000 + Math.sin(t * 6 + i) * 8})`} opacity={fade(t, 64.0, 64.3)}><Txt x={0} y={0} s={90} fill="#ffcc33" stroke={INK} sw={8}>!</Txt></g>)}
      </g>
      <Badge x={540} y={420} k={pop(t, 65.8) * (1 - fade(t, 67.3, 67.5))} text="ده‌ها ماشین لوکس" bg="#ffcc33" fg={INK} s={54} rot={-3} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// 70.17–74.47 Sednaya: the iron doors swing open, light floods in; prisoners walk out toward the light (us)
const S17: React.FC = () => {
  const t = useT(70.17);
  const open = lerp(t, 70.4, 71.8, 0, 1);
  return (
    <Stage>
      <Cam z={lerp(t, 70.17, 74.5, 1.0, 1.08)} cy={1000}>
        <rect width={W} height={H} fill="#16181c" />
        {Array.from({ length: 10 }, (_, i) => <rect key={i} x={0} y={i * 200} width={W} height={6} fill="#22252a" />)}
        {/* light from beyond the doors (the open air) */}
        <rect x={190} y={420} width={700} height={1000} fill="#fff4d0" opacity={open} />
        <path d={`M 190 1420 L 890 1420 L ${1080 + open * 300} 1920 L ${-open * 300} 1920 Z`} fill="#fff4d0" opacity={open * 0.35} />
        {/* prisoners inside walking toward the light — toward the camera */}
        {t > 71.6 && (["elder", "boy", "boy"] as const).map((k, i) => (
          <Walker key={i} t={t} t0={71.6} t1={74.5} x0={430 + i * 110} x1={300 + i * 240} y0={1400} y1={1700} h0={420} h1={820} seed={i}>
            <Civilian kind={k} tone={i + 1} robe="#8a8478" />
          </Walker>
        ))}
        <PrisonDoors x={540} y={1420} w={700} h={1000} open={open} />
        <rect x={160} y={390} width={760} height={34} fill="#3a3e43" stroke={INK} strokeWidth={6} />
      </Cam>
      <Badge x={540} y={300} k={pop(t, 70.9)} text="زندان صیدنایا" bg="#2a2a2a" s={56} rot={-2} />
      <g transform={`translate(540 ${600 + Math.sin(t * 2) * 4})`}><Card x={0} y={0} text="«کشتارگاه انسان»" k={pop(t, 73.05)} size={80} bg="#c0201a" fg="#fff" /></g>
      <Vignette o={0.5} />
    </Stage>
  );
};

// 74.47–81.58 the bronze Hafez is pulled off its plinth with ropes; then "54 years — ended in 11 days"
const S18: React.FC = () => {
  const t = useT(74.47);
  const fall = lerp(t, 75.7, 76.5, 0, 1);
  const tilt = fall * fall * 80;
  const counter = t > 76.8;
  const [x0, y0] = [560, 1240];
  return (
    <Stage>
      <defs>
        <filter id="s18br" colorInterpolationFilters="sRGB">
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer><feFuncR type="table" tableValues="0.16 0.55 0.86 1" /><feFuncG type="table" tableValues="0.10 0.36 0.62 0.86" /><feFuncB type="table" tableValues="0.05 0.16 0.30 0.5" /></feComponentTransfer>
        </filter>
        <linearGradient id="s18sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8ab0d8" /><stop offset="1" stopColor="#f2dcb0" /></linearGradient>
      </defs>
      <Cam z={counter ? 1.05 : lerp(t, 74.47, 76.6, 1.0, 1.08)} cy={1100} dx={t > 76.45 && t < 76.8 ? Math.sin(t * 90) * 12 : 0}>
        <rect width={W} height={H} fill="url(#s18sky)" />
        <Skyline y={1100} c="#a8907a" />
        <rect y={1100} width={W} height={820} fill="#cbb48c" />
        {/* plinth */}
        <rect x={x0 - 170} y={y0} width={340} height={300} fill="#d8cfbd" stroke={INK} strokeWidth={6} />
        <rect x={x0 - 200} y={y0 + 280} width={400} height={40} fill="#b9af9c" stroke={INK} strokeWidth={6} />
        {/* statue pivoting at its feet */}
        <g transform={`rotate(${-tilt} ${x0 - 60} ${y0})`} filter="url(#s18br)">
          <At x={x0} y={y0 + 8} h={760}><Hafez mood="stern" wave={0.9} /></At>
        </g>
        {/* ropes from the statue's neck to the crowd at the left */}
        {fall < 1 && [0, 1].map((i) => {
          const a = (-tilt * Math.PI) / 180, px = x0 - 60, py = y0, dx = 60, dy = -600;
          const nx = px + dx * Math.cos(a) - dy * Math.sin(a), ny = py + dx * Math.sin(a) + dy * Math.cos(a);
          return <path key={i} d={`M ${nx} ${ny} Q ${300} ${ny + 260 + i * 60} ${90 + i * 60} ${1480 + i * 40}`} stroke="#b89a6a" strokeWidth={10} fill="none" />;
        })}
        {/* the crowd hauling (front-facing, leaning back) */}
        {Array.from({ length: 5 }, (_, i) => (
          <At key={i} x={70 + i * 120} y={1640 + (i % 2) * 60} h={560 + (i % 2) * 60} rot={-10 + Math.sin(t * 6 + i) * 3}><Civilian kind={(["man", "boy", "man", "elder", "man"] as const)[i]} tone={i % 4} /></At>
        ))}
        {fall > 0.95 && Array.from({ length: 8 }, (_, i) => <circle key={i} cx={x0 - 400 + i * 70} cy={1300 - lin(t, 76.45, 77.4, 0, 120) - (i % 3) * 30} r={60 + lin(t, 76.45, 77.4, 0, 70)} fill="#d8c6a2" opacity={0.7 * (1 - lin(t, 76.6, 77.6, 0, 1))} />)}
      </Cam>
      {counter && (
        <g>
          <rect width={W} height={H} fill="#140f0c" opacity={0.75 * fade(t, 76.8, 77.1)} />
          <Txt x={540} y={700} s={60} fill="#f4e6c8" o={fade(t, 76.9, 77.2)}>حکومت خاندان اسد</Txt>
          <Card x={540} y={880} text={`${Math.round(lin(t, 77.35, 78.3, 1, 54)).toLocaleString("fa-IR")} سال`} k={pop(t, 77.35)} size={140} bg="#fff" />
          <g opacity={fade(t, 79.6, 79.9)}><path d="M 540 1000 v 90 m -30 -30 l 30 30 l 30 -30" stroke="#f4e6c8" strokeWidth={10} fill="none" strokeLinecap="round" /></g>
          <Card x={540} y={1230} text="۱۱ روز" k={pop(t, 80.0)} size={140} bg="#e2372b" fg="#fff" />
        </g>
      )}
      <Flash t={t} at={76.45} d={0.2} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// 81.58–85.29 Moscow: snow at the window, onion domes outside; Bashar looks out; Putin hands him the asylum paper
const S19: React.FC = () => {
  const t = useT(81.58);
  return (
    <Stage>
      <Cam z={lerp(t, 81.58, 85.3, 1.0, 1.06)} cy={1000}>
        <rect width={W} height={H} fill="#3a2e3e" />
        {/* the window */}
        <rect x={120} y={260} width={840} height={760} fill="#b8c6d8" stroke={INK} strokeWidth={14} />
        <clipPath id="s19w"><rect x={127} y={267} width={826} height={746} /></clipPath>
        <g clipPath="url(#s19w)">
          <rect x={120} y={260} width={840} height={760} fill="#a8b8cc" />
          <Domes x={540} y={1000} s={1.15} />
          <rect x={120} y={950} width={840} height={80} fill="#f2f4f8" />
          <Snow t={t} n={60} />
        </g>
        <path d="M 540 260 V 1020 M 120 640 H 960" stroke={INK} strokeWidth={12} />
        <rect x={90} y={1010} width={900} height={40} fill="#6a4a3a" stroke={INK} strokeWidth={6} />
        <rect y={1500} width={W} height={420} fill="#4a3a32" />
        <At x={lerp(t, 81.58, 82.6, 560, 470)} y={1640} h={1150}><Bashar variant="power" mood="neutral" blink={blinkAt(t, 2)} look={lerp(t, 83.2, 83.7, -0.4, 0.6)} /></At>
        <At x={lerp(t, 83.3, 84.0, 1300, 860)} y={1620} h={900}><Putin mood="neutral" blink={blinkAt(t, 5)} talk={t > 84.1 && t < 85 ? talkAt(t) * 0.5 : 0} /></At>
        {t > 83.6 && <Document x={lerp(t, 83.6, 84.2, 1100, 700)} y={1160} s={0.9} rot={-8} stamp={lin(t, 84.4, 84.7, 0, 1)} />}
      </Cam>
      <Badge x={540} y={210} k={pop(t, 82.3)} text="مسکو" bg="#2a3a5a" s={56} rot={-3} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// 85.29–end follow: logo, then Saddam, Gaddafi and Baghdadi standing in a row (full figures, no circles)
const SOut: React.FC = () => {
  const t = useT(85.29);
  const press = t > 88.4 && t < 88.7;
  const followed = t > 88.55;
  const tapX = lerp(t, 87.9, 88.4, 820, 600), tapY = lerp(t, 87.9, 88.4, 1560, 1430);
  const rise = (a: number) => lerp(t, a, a + 0.45, 120, 0);
  const op = (a: number) => fade(t, a, a + 0.3);
  return (
    <Stage>
      <defs>
        <linearGradient id="o4Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b1524" /><stop offset="1" stopColor="#0f0c14" /></linearGradient>
        <linearGradient id="o4Btn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f58529" /><stop offset="0.5" stopColor="#dd2a7b" /><stop offset="1" stopColor="#8134af" /></linearGradient>
        <linearGradient id="o4Fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#120e18" stopOpacity="0" /><stop offset="1" stopColor="#120e18" stopOpacity="1" /></linearGradient>
        <clipPath id="o4Clip"><rect x={0} y={0} width={W} height={1320} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#o4Bg)" />
      <ellipse cx={540} cy={1000} rx={560} ry={380} fill="#2a2136" opacity={lerp(t, 85.3, 85.8, 0, 0.7)} />
      <g transform={`translate(540 360) scale(${pop(t, 85.35, 0.45)})`}><MajaraLogo s={0.36} /></g>
      <text x={540} y={530} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={58} letterSpacing={1} fill="#F4EAD5" opacity={lerp(t, 85.5, 85.9, 0, 1)}>MajaraStory</text>
      {/* the three: full heads and bodies down to the waist, standing side by side */}
      <g clipPath="url(#o4Clip)">
        <g opacity={op(85.75)} transform={`translate(0 ${rise(85.75)})`}><At x={225} y={1500} h={840}><Saddam variant="uniform" mood="neutral" blink={blinkAt(t, 1)} /></At></g>
        <g opacity={op(86.0)} transform={`translate(0 ${rise(86.0)})`}><At x={855} y={1500} h={840}><Baghdadi variant="caliph" blink={blinkAt(t, 3)} /></At></g>
        <g opacity={op(85.9)} transform={`translate(0 ${rise(85.9)})`}><At x={540} y={1530} h={880}><Gaddafi variant="old" mood="neutral" blink={blinkAt(t, 2)} /></At></g>
        <rect x={0} y={1180} width={W} height={140} fill="url(#o4Fade)" />
      </g>
      <rect x={0} y={1320} width={W} height={600} fill="#120e18" />
      <Txt x={540} y={1400} s={42} fill="#cbbfd8" o={lerp(t, 86.4, 86.8, 0, 1)}>داستان‌های واقعی تاریخ</Txt>
      <g transform={`translate(540 1500) scale(${pop(t, 86.7) * (press ? 0.92 : 1)})`}>
        <rect x={-180} y={-48} width={360} height={96} rx={48} fill={followed ? "#3a3445" : "url(#o4Btn)"} />
        <Txt x={0} y={16} s={44} fill="#fff">{followed ? "فالو شد" : "فالو کنید"}</Txt>
      </g>
      {t > 87.9 && t < 89.8 && (
        <g transform={`translate(${tapX} ${tapY})`}>
          {press && <circle r={38} fill="#fff" opacity={0.35} />}
          <path d="M 0 0 L 34 70 L 12 62 L 2 88 L -10 83 L 0 57 L -22 62 Z" fill="#fff" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        </g>
      )}
    </Stage>
  );
};

const SCENE_LIST: [number, React.FC][] = [
  [0, S1], [5.13, S2], [9.38, S3], [12.57, S4], [16.51, S5], [20.49, S6], [26.38, S7], [30.53, S8], [34.98, S9],
  [39.08, S10], [43.02, S11], [46.77, S12], [50.96, S13], [56.42, S14], [60.68, S15], [63.57, S16], [70.19, S17],
  [74.49, S18], [81.61, S19], [85.31, SOut],
];
const SCENES: [number, number, React.FC][] = SCENE_LIST.map(([a, C], i) => [cutAt(a), i + 1 < SCENE_LIST.length ? cutAt(SCENE_LIST[i + 1][0]) : V04_FRAMES / FPS + 1, C]);
const OUTRO = cutAt(85.31);

// ── captions (same look as the earlier videos)
type Chunk = { a: number; b: number; words: string[]; key: number };
const CHUNKS: Chunk[] = (() => {
  const out: Chunk[] = [];
  let cur: [number, number, string][] = [];
  const clean = (w: string) => w.replace(/[«»،.:؟!؛]/g, "");
  const flush = () => {
    if (!cur.length) return;
    const words = cur.map((w) => w[2]);
    const key = words.reduce((k, w, i) => (clean(w).length > clean(words[k]).length ? i : k), 0);
    out.push({ a: cur[0][0], b: cur[cur.length - 1][1], words, key });
    cur = [];
  };
  for (const w of WORDS) {
    cur.push(w);
    if (/[،.:»؟!؛]$/.test(w[2]) || cur.length >= 3 || w[1] - cur[0][0] > 1.1) flush();
  }
  flush();
  return out.map((c, i) => ({ ...c, a: Math.max(0, c.a - 0.05), b: i + 1 < out.length ? Math.min(out[i + 1].a - 0.05, c.b + 1.2) : c.b + 0.6 }));
})();
// strip the reading marks (diacritics) for display
const show = (w: string) => w.replace(/[«»]/g, "").replace(/[ً-ْ]/g, "");
// the outro has its own text; no captions there
const Captions: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  if (t >= OUTRO) return null;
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

// ── watermarks: MajaraStory 5s, HamdelGap 5s, nothing 5s (top-left, inside the Instagram frame)
const WM_SLOTS = [1, 16, 31, 46, 61, 76];
const SPONSOR_SLOTS = [6, 21, 36, 51, 66];
const slotOpacity = (t: number, slots: number[], len: number) =>
  Math.max(0, ...slots.map((k) => Math.min(1, Math.max(0, Math.min((t - k) * 2, (k + len - t) * 2)))));
const Watermark: React.FC<{ kind: "insta" | "none" }> = ({ kind }) => {
  if (kind === "none") return null;
  return <WatermarkInsta />;
};
const WatermarkInsta: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const o = slotOpacity(t, WM_SLOTS, 5);
  const so = slotOpacity(t, SPONSOR_SLOTS, 5);
  return (
    <>
      {o > 0 && <Img src={staticFile("watermark/MajaraStory-watermark.png")} style={{ position: "absolute", left: 70, top: 250, width: 268, height: 92, opacity: o }} />}
      {so > 0 && <div style={{ position: "absolute", left: 90, top: 260, opacity: so }}><HamdelWatermark v={HAMDEL_WM} /></div>}
    </>
  );
};

export const V04: React.FC<{ withAudio: boolean; wm?: "insta" | "none" }> = ({ withAudio, wm = "insta" }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => <Sequence key={i} from={fr(a)} durationInFrames={fr(b) - fr(a)}><SceneStart.Provider value={fr(a) / FPS}><C /></SceneStart.Provider></Sequence>)}
    <Captions />
    <Watermark kind={wm} />
    {withAudio && <Audio src={staticFile("vo4/narration.mp3")} />}
  </AbsoluteFill>
);
