import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from "remotion";
import { FONT_NUM, FONT_TEXT } from "../fonts";
import { C, Captions, Danger, FPS, INK, Mark, Meter, cam, env, fade, k, makeChunks, rnd, sceneAt, timing } from "../explainer/kit";
import { Sleeper, SleeperHead } from "../characters/NoSleepCast";
import { AUDIO_LEN, LINES, WORDS } from "./words";

// «اگه ۱۰ روز نخوابی چی میشه؟» — raw Persian version (no watermark, no ending).
// One sentence = one scene, switching on the first word of each sentence (LINES). The HUD at the top is the spine:
// hours awake (17, 24, 48) then days (3, 5, 7). Clinical, flat look; the lab-rat beat stays schematic.
//
//  #  sentence (short)                    scene                       devices
//  0  اگه ده روز نخوابی…                  bedroom at night, calendar   calendar flips to ۱۰, clock spins, zoom
//  1  آدنوزین جمع میشه، فشارِ خواب         brain, yellow dots fill      Tag آدنوزین, Meter فشار خواب, day→night window
//  2  ساعت ۱۷: مثلِ کسی که الکل خورده      reaction test                reaction bar slows, ≈ ۰٫۰۵٪ glass
//  3  ساعت ۲۴: مثل یه آدم مست کند          brain gears slow down        ۰٫۱۰٪ counter, badge مست
//  4  آمیگدال ۶۰٪ حساس‌تر، عصبانی          brain, almond pulses red     link to the frontal lobe breaks, +۶۰٪, angry face
//  5  شب‌ها مغز زباله‌ها رو می‌شوره…        brain, purple waste          blue wash clears it (night) → ✗, waste stays
//  6  ساعت ۴۸: ریزخواب، چشم باز            face + brain + EEG           brain goes dark, slow waves, ۳ ثانیه counter
//  7  روز ۳: حافظه، توهم                   thought bubble empties       icons fade, shadow figure appears
//  8  روز ۵: چیزهایی که نیستن، شک          room warps, eyes in walls    scared look, Danger
//  9  روز ۷: حرف زدن سخت                   speech bubble breaks apart   letters fall, brain dims
// 10  اما موش‌ها ۲ تا ۳ هفته                lab cage, day counter         ✗, red pulse (only twist beat)
// 11  خبر خوب: چند شب خوابِ عمیق           asleep in bed, Zzz           meter refills, ✓
// 12  بعد از ۲۴ ساعت رانندگی نکن           car POV, eyelids close        big ✗ sign

const { wn } = timing(WORDS);
export const NOSLEEP_FRAMES = Math.round((AUDIO_LEN + 0.2) * FPS);
const CHUNKS = makeChunks(WORDS);
const S = LINES.map((i) => (i === 0 ? 0 : wn(i)));
const END = AUDIO_LEN + 0.2;
const SCENES: [string, number][] = ["hook", "aden", "h17", "h24", "amyg", "wash", "micro", "d3", "d5", "d7", "rats", "rest", "drive"].map((n, i) => [n, S[i]]);

const FA = (v: number | string) => String(v).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]).replace(".", "٫");

// ── Persian UI ──────────────────────────────────────────────────────────────────
const pw = (s: string, size: number) => s.length * size * 0.52 + 64;
const PTitle: React.FC<{ text: string; a: number; y?: number; color?: string }> = ({ text, a, y = 300, color = C.yellow }) => a <= 0 ? null : (
  <g opacity={Math.min(1, a * 1.5)} transform={`translate(540 ${y}) scale(${0.8 + 0.2 * Math.min(1, a * 1.5)})`}>
    <rect x={-pw(text, 46) / 2} y={-50} width={pw(text, 46)} height={80} rx={40} fill={C.ui} stroke={color} strokeWidth={4} />
    <text x={0} y={8} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={46} fill={color}>{text}</text>
  </g>
);
const PTag: React.FC<{ sx: number; sy: number; lx: number; ly: number; text: string; a: number; accent?: string; size?: number }> = ({ sx, sy, lx, ly, text, a, accent = C.yellow, size = 44 }) => {
  if (a <= 0) return null;
  const w = pw(text, size);
  const bx = Math.max(30, Math.min(1050 - w, lx - w / 2));
  const ex = Math.max(bx + 20, Math.min(bx + w - 20, sx));
  const s = 0.6 + 0.4 * Math.min(1, a * 1.5);
  return (
    <g opacity={Math.min(1, a * 1.4)}>
      <path d={`M ${sx} ${sy} L ${ex} ${ly}`} stroke="#fff" strokeWidth={6} strokeDasharray={`${a * 900} 900`} />
      <path d={`M ${sx} ${sy} L ${ex} ${ly}`} stroke={INK} strokeWidth={2} strokeDasharray={`${a * 900} 900`} />
      <circle cx={sx} cy={sy} r={11} fill={accent} stroke={INK} strokeWidth={4} />
      <g transform={`translate(${bx + w / 2} ${ly}) scale(${s}) translate(${-w / 2} 0)`}>
        <rect x={0} y={-size * 1.0} width={w} height={size * 1.75} rx={16} fill={C.ui} stroke={accent} strokeWidth={4} />
        <text x={w / 2} y={size * 0.25} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={size} fill="#fff">{text}</text>
      </g>
    </g>
  );
};
const PBadge: React.FC<{ x: number; y: number; text: string; a: number; bg?: string; size?: number; rot?: number }> = ({ x, y, text, a, bg = C.red, size = 60, rot = -3 }) => {
  if (a <= 0) return null;
  const w = pw(text, size);
  const s = interpolate(a, [0, 0.6, 1], [0.4, 1.12, 1]);
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`} opacity={Math.min(1, a * 2)}>
      <rect x={-w / 2} y={-size * 0.95} width={w} height={size * 1.65} rx={18} fill={bg} stroke={INK} strokeWidth={6} />
      <text x={0} y={size * 0.25} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={size} fill="#fff">{text}</text>
    </g>
  );
};
const Big: React.FC<{ x: number; y: number; text: string; sub?: string; a: number; color?: string; size?: number }> = ({ x, y, text, sub, a, color = C.yellow, size = 120 }) => a <= 0 ? null : (
  <g opacity={Math.min(1, a * 2)} transform={`translate(${x} ${y}) scale(${interpolate(a, [0, 0.6, 1], [0.5, 1.1, 1])})`}>
    <text x={0} y={0} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={size} fill={color} stroke={INK} strokeWidth={12} paintOrder="stroke">{text}</text>
    {sub && <text x={0} y={size * 0.55} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={size * 0.34} fill="#fff" stroke={INK} strokeWidth={7} paintOrder="stroke">{sub}</text>}
  </g>
);
// the 400x800 rig placed with its feet at (x, y)
const Rig: React.FC<{ x: number; y: number; h: number; children: React.ReactElement }> = ({ x, y, h, children }) => (
  <g transform={`translate(${x - h / 4} ${y - h * 0.9575})`}>{React.cloneElement(children, { height: h } as never)}</g>
);
// just the head, centred at (x, y), `s` = scale of the 400-unit rig
const Head: React.FC<{ x: number; y: number; s: number; children: React.ReactNode }> = ({ x, y, s, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) translate(-200 -270)`}>{children}</g>
);

// ── HUD: hours awake → days ───────────────────────────────────────────────────────
const H_KEYS: [number, number][] = [
  [S[1], 0], [S[2] - 0.2, 16], [S[2], 17], [S[3], 17], [S[3] + 0.5, 24], [S[4], 24], [S[5] - 0.2, 30], [S[5], 32], [S[6] - 0.2, 40],
  [S[6] + 0.5, 48], [S[7], 48], [S[7] + 0.5, 50], [S[8], 64], [S[8] + 0.5, 98], [S[9], 110], [S[9] + 0.5, 146], [S[10], 150],
];
const HUD: React.FC<{ t: number }> = ({ t }) => {
  const a = fade(t, S[1], S[1] + 0.4) * (1 - fade(t, S[10] - 0.2, S[10]));
  if (a <= 0) return null;
  const h = interpolate(t, H_KEYS.map((q) => q[0]), H_KEYS.map((q) => q[1]), { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const hours = h <= 48.5;
  const big = hours ? `${FA(Math.round(h))} ساعت` : `روزِ ${FA(Math.floor(h / 24) + 1)}`;
  const tick = [S[2], S[3], S[6], S[7], S[8], S[9]].some((q) => t >= q && t < q + 0.35) ? 1.08 : 1;
  const col = h < 20 ? C.yellow : h < 48 ? "#ff9a3a" : "#ff5a4a";
  return (
    <g opacity={a} transform={`translate(540 140) scale(${tick})`}>
      <rect x={-250} y={-78} width={500} height={150} rx={26} fill={C.ui} stroke={col} strokeWidth={5} />
      <text x={0} y={-30} textAnchor="middle" direction="rtl" fontFamily={FONT_TEXT} fontSize={30} fill={col}>مدتِ بیداری</text>
      <text x={0} y={46} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={70} fill="#fff">{big}</text>
      {/* ten-day track */}
      <rect x={-230} y={88} width={460} height={14} rx={7} fill="#2a2018" stroke="#000" strokeWidth={2} />
      <rect x={230 - 460 * Math.min(1, h / 240)} y={88} width={460 * Math.min(1, h / 240)} height={14} rx={7} fill={col} />
    </g>
  );
};

// ── scenery ───────────────────────────────────────────────────────────────────────
const Room: React.FC<{ night: number; warp?: number; t: number }> = ({ night, warp = 0, t }) => {
  const sky = night > 0.5 ? "#0c1630" : "#8fc8f0";
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill={interpolate(night, [0, 1], [0, 1]) > 0.5 ? "#1c2238" : "#3a4a6a"} />
      <rect x={0} y={0} width={1080} height={1920} fill="#d8c8a8" opacity={0.18 * (1 - night)} />
      {/* wallpaper stripes, warped when hallucinating */}
      {Array.from({ length: 12 }, (_, i) => {
        const x = i * 96 + 20;
        const d = Array.from({ length: 13 }, (_, j) => { const y = j * 120; return `${j ? "L" : "M"} ${x + warp * 40 * Math.sin(t * 2.2 + j * 0.8 + i)} ${y}`; }).join(" ");
        return <path key={i} d={d} stroke="#000" strokeWidth={22} opacity={0.08} fill="none" />;
      })}
      {/* window */}
      <g transform="translate(700 470)">
        <rect x={-150} y={-160} width={300} height={300} rx={10} fill={sky} stroke="#5a4028" strokeWidth={16} />
        {night > 0.5 ? (
          <g>{Array.from({ length: 14 }, (_, i) => <circle key={i} cx={-130 + rnd(i) * 260} cy={-140 + rnd(i + 30) * 260} r={2 + rnd(i + 7) * 2} fill="#fff" opacity={0.5 + 0.5 * Math.sin(t * 3 + i)} />)}
            <circle cx={60} cy={-70} r={42} fill="#f4ecc8" /><circle cx={80} cy={-82} r={38} fill={sky} /></g>
        ) : <circle cx={-60} cy={-60} r={48} fill="#ffd84a" />}
        <path d="M 0 -160 V 140 M -150 -10 H 150" stroke="#5a4028" strokeWidth={10} />
      </g>
      {/* floor */}
      <rect x={0} y={1330} width={1080} height={600} fill="#4a3426" />
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${i * 150 - 60} 1330 L ${i * 190 - 300} 1920`} stroke="#000" strokeWidth={3} opacity={0.2} />)}
      <rect x={0} y={1320} width={1080} height={16} fill="#2a1c14" />
    </g>
  );
};
const Bed: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-330} y={-90} width={40} height={250} rx={8} fill="#6a4a30" stroke={INK} strokeWidth={5} />
    <rect x={-300} y={0} width={640} height={110} rx={14} fill="#e8e2d4" stroke={INK} strokeWidth={5} />
    <rect x={-300} y={100} width={640} height={40} fill="#6a4a30" stroke={INK} strokeWidth={5} />
    <rect x={300} y={-30} width={40} height={190} rx={8} fill="#6a4a30" stroke={INK} strokeWidth={5} />
  </g>
);
const WallClock: React.FC<{ x: number; y: number; t: number; speed: number }> = ({ x, y, t, speed }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={78} fill="#f4ecdc" stroke={INK} strokeWidth={7} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M 0 -66 V -56`} stroke={INK} strokeWidth={5} transform={`rotate(${i * 30})`} />)}
    <path d="M 0 0 V -40" stroke={INK} strokeWidth={8} strokeLinecap="round" transform={`rotate(${t * speed * 30})`} />
    <path d="M 0 0 V -60" stroke={C.red} strokeWidth={5} strokeLinecap="round" transform={`rotate(${t * speed * 360})`} />
    <circle r={7} fill={INK} />
  </g>
);

// ── the brain (side view, facing left), centred at (0,0), ~600×420 ────────────────
const BRAIN = "M -285 30 C -300 -120 -170 -228 -10 -225 C 160 -232 300 -140 292 -10 C 300 80 250 140 160 146 C 120 190 50 200 10 172 C -50 198 -170 192 -225 142 C -270 120 -290 80 -285 30 Z";
const FOLDS = [
  "M -230 -40 C -180 -80 -150 -30 -100 -70 C -60 -100 -20 -60 20 -100",
  "M -200 40 C -160 10 -120 60 -70 20 C -30 -10 10 40 60 0 C 110 -40 150 20 210 -30",
  "M 60 -170 C 40 -130 90 -110 70 -60 C 60 -30 100 -10 120 -50 C 140 -90 190 -80 220 -110",
  "M -120 -170 C -90 -140 -130 -110 -100 -90",
  "M -60 110 C -20 90 30 120 80 90 C 120 70 160 100 200 70",
  "M -250 100 C -210 80 -180 120 -140 100",
];
const Brain: React.FC<{ x: number; y: number; s: number; id: string; tint?: string; dim?: number; children?: React.ReactNode; over?: React.ReactNode }> = ({ x, y, s, id, tint = "#f2a8b0", dim = 0, children, over }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs><clipPath id={id}><path d={BRAIN} /></clipPath></defs>
    {/* brainstem + cerebellum */}
    <path d="M 60 150 C 70 220 80 260 70 330 L 130 330 C 125 260 130 210 150 160 Z" fill="#e89098" stroke={INK} strokeWidth={6} />
    <ellipse cx={190} cy={175} rx={95} ry={58} fill="#e89098" stroke={INK} strokeWidth={6} />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${115 + i * 10} ${160 + i * 18} Q 190 ${150 + i * 22} ${270 - i * 12} ${165 + i * 18}`} stroke={INK} strokeWidth={3} fill="none" opacity={0.5} />)}
    <path d={BRAIN} fill={tint} stroke={INK} strokeWidth={7} />
    <g clipPath={`url(#${id})`}>
      {FOLDS.map((d, i) => <path key={i} d={d} stroke="#b8606a" strokeWidth={6} fill="none" strokeLinecap="round" />)}
      {children}
      {dim > 0 && <rect x={-320} y={-260} width={640} height={480} fill="#05060a" opacity={dim} />}
    </g>
    <path d={BRAIN} fill="none" stroke={INK} strokeWidth={7} />
    {over}
  </g>
);
// points spread over the brain's inside
const BRAIN_PTS = Array.from({ length: 160 }, (_, i) => {
  const a = rnd(i * 3 + 1) * Math.PI * 2, r = Math.sqrt(rnd(i * 3 + 2));
  return [Math.cos(a) * r * 250 - 5, Math.sin(a) * r * 165 - 30] as [number, number];
});
const Gear: React.FC<{ x: number; y: number; r: number; rot: number; fill: string }> = ({ x, y, r, rot, fill }) => {
  const n = Math.round(r / 9), pts: string[] = [];
  for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2, rr = i % 2 ? r : r + 14; pts.push(`${Math.cos(a) * rr} ${Math.sin(a) * rr}`); }
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d={`M ${pts.join(" L ")} Z`} fill={fill} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <circle r={r * 0.35} fill="#2a2018" stroke={INK} strokeWidth={4} />
    </g>
  );
};

// ── extras ─────────────────────────────────────────────────────────────────────────
const Rat: React.FC<{ x: number; y: number; s: number; down: number; t: number }> = ({ x, y, s, down, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${down * 0})`}>
    <path d={`M 70 0 C 120 ${-10 + 6 * Math.sin(t * 6) * (1 - down)} 160 20 190 10`} stroke="#d89a9a" strokeWidth={8} fill="none" strokeLinecap="round" />
    <ellipse cx={0} cy={-30 + down * 18} rx={80} ry={45 - down * 12} fill="#c8c4bc" stroke={INK} strokeWidth={5} />
    <g transform={`translate(-70 ${-40 + down * 26}) rotate(${down * 25})`}>
      <ellipse cx={-20} cy={0} rx={42} ry={30} fill="#d4d0c8" stroke={INK} strokeWidth={5} />
      <circle cx={-2} cy={-30} r={16} fill="#e8b0b0" stroke={INK} strokeWidth={4} />
      {down < 0.5 ? <circle cx={-34} cy={-6} r={5} fill={INK} /> : <path d="M -40 -6 h 12" stroke={INK} strokeWidth={4} />}
      <circle cx={-62} cy={4} r={6} fill="#e88a9a" />
    </g>
    {down < 0.5 && <path d="M -40 10 v 18 M 30 10 v 18" stroke="#d89a9a" strokeWidth={7} strokeLinecap="round" />}
  </g>
);
const Bubble: React.FC<{ x: number; y: number; w: number; h: number; a: number; tail?: [number, number]; children?: React.ReactNode }> = ({ x, y, w, h, a, tail = [0, 1], children }) => a <= 0 ? null : (
  <g opacity={Math.min(1, a * 1.5)} transform={`translate(${x} ${y}) scale(${0.7 + 0.3 * Math.min(1, a * 1.5)})`}>
    <path d={`M ${tail[0] * w * 0.3 - 30} ${h / 2 - 8} L ${tail[0] * w * 0.3 - 70 * tail[0]} ${h / 2 + 70} L ${tail[0] * w * 0.3 + 30} ${h / 2 - 8} Z`} fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={50} fill="#fff" stroke={INK} strokeWidth={6} />
    <rect x={-w / 2 + 3} y={h / 2 - 16} width={w - 6} height={14} fill="#fff" />
    {children}
  </g>
);
const Lids: React.FC<{ c: number }> = ({ c }) => c <= 0 ? null : (
  <g>
    <path d={`M 0 0 H 1080 V ${960 * c - 60} Q 540 ${960 * c + 60} 0 ${960 * c - 60} Z`} fill="#000" />
    <path d={`M 0 1920 H 1080 V ${1920 - 960 * c + 60} Q 540 ${1920 - 960 * c - 60} 0 ${1920 - 960 * c + 60} Z`} fill="#000" />
  </g>
);

export const NoSleepVideo: React.FC<{ withAudio: boolean }> = ({ withAudio }) => {
  const t = useCurrentFrame() / FPS;
  const scene = sceneAt(t, SCENES);
  const blink = (p: number) => { const q = (t + p) % 3.1; return q < 0.14 ? Math.sin((q / 0.14) * Math.PI) : 0; };
  return (
    <AbsoluteFill style={{ background: "#0d1420" }}>
      {withAudio && <Audio src={staticFile("vo-nosleep/narration.mp3")} />}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>

        {/* 0 ─ hook: wide awake in the bedroom at night, the calendar runs to ten days */}
        {scene === "hook" && (
          <g>
            <g transform={cam(k(t, 0, S[1], 1, 1.14), 540, 980)}>
              <Room night={1} t={t} />
              <WallClock x={300} y={470} t={t} speed={k(t, wn(1), wn(6), 0.4, 6)} />
              <Bed x={560} y={1220} />
              {/* calendar */}
              <g transform="translate(250 760)">
                <rect x={-110} y={-120} width={220} height={240} rx={14} fill="#f4ecdc" stroke={INK} strokeWidth={6} />
                <rect x={-110} y={-120} width={220} height={66} rx={14} fill={C.red} stroke={INK} strokeWidth={6} />
                <text x={0} y={-74} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={34} fill="#fff">روز</text>
                <text x={0} y={76} textAnchor="middle" fontFamily={FONT_NUM} fontSize={120} fill={INK}>{FA(Math.max(1, Math.min(10, Math.floor(k(t, wn(1), wn(6) + 0.3, 1, 10.99)))))}</text>
              </g>
              <Rig x={640} y={1330} h={820}><Sleeper tired={k(t, wn(2), S[1], 0.1, 0.55)} blink={0} look={-0.4} mood="scared" /></Rig>
            </g>
            <PTitle text="۱۰ روز بی‌خوابی" a={fade(t, wn(1), wn(1) + 0.35)} y={250} />
            <Big x={400} y={600} text="؟" a={fade(t, wn(7), wn(7) + 0.3)} size={150} color="#fff" />
          </g>
        )}

        {/* 1 ─ adenosine builds up from the moment you wake */}
        {scene === "aden" && (() => {
          const fill = k(t, wn(18), S[2] - 0.2, 0, 1);
          const n = Math.floor(fill * BRAIN_PTS.length);
          const night = fade(t, wn(26), wn(28));
          return (
            <g>
              <rect width={1080} height={1920} fill={interpolate(night, [0, 1], [0, 1]) > 0.5 ? "#141a30" : "#20304e"} />
              {/* sun → moon arc */}
              <path d="M 180 560 Q 540 330 900 560" stroke="#fff" strokeWidth={3} strokeDasharray="10 12" fill="none" opacity={0.35} />
              {(() => { const p = k(t, S[1], S[2], 0, 1), x = 180 + 720 * p, y = 560 - 460 * p * (1 - p);
                return p < 0.75 ? <circle cx={x} cy={y} r={34} fill="#ffd84a" stroke={INK} strokeWidth={4} /> : <g transform={`translate(${x} ${y})`}><circle r={30} fill="#f4ecc8" /><circle cx={14} cy={-8} r={27} fill="#141a30" /></g>; })()}
              <text x={180} y={620} textAnchor="middle" direction="rtl" fontFamily={FONT_TEXT} fontSize={30} fill="#fff" opacity={0.7}>بیدار میشی</text>
              <Brain x={500} y={960} s={1.25} id="bA">
                {BRAIN_PTS.slice(0, n).map(([px, py], i) => <circle key={i} cx={px} cy={py} r={9} fill={C.yellow} stroke={INK} strokeWidth={2.5} />)}
              </Brain>
              <PTag sx={500 + BRAIN_PTS[3][0] * 1.25} sy={960 + BRAIN_PTS[3][1] * 1.25} lx={330} ly={1350} text="آدنوزین" a={fade(t, wn(23), wn(23) + 0.35)} />
              <Meter x={965} y={980} v={fill} label="" a={fade(t, wn(13), wn(13) + 0.3)} color={C.yellow} h={460} />
              <text x={965} y={1270} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={34} fill={C.yellow} stroke={INK} strokeWidth={6} paintOrder="stroke" opacity={fade(t, wn(13), wn(13) + 0.3)}>فشارِ خواب</text>
              <PBadge x={540} y={720} text="فشارِ خواب" a={fade(t, wn(26), wn(26) + 0.3)} bg={C.purple} />
            </g>
          );
        })()}

        {/* 2 ─ hour 17: reactions like after a drink */}
        {scene === "h17" && (() => {
          const go = (t - S[2]) % 1.6;
          const lit = go < 0.9;
          return (
            <g>
              <rect width={1080} height={1920} fill="#1a1f33" />
              <PTitle text="زمانِ واکنش" a={fade(t, S[2], S[2] + 0.3)} y={330} />
              {[["خوب خوابیده", 0.25, 330], ["۱۷ ساعت بیدار", 0.62, 650]].map(([lab, dl, y], i) => {
                const p = Math.min(1, Math.max(0, (go - (dl as number)) / 0.3));
                return (
                  <g key={i} transform={`translate(0 ${(y as number) + 160})`}>
                    <text x={980} y={-30} textAnchor="start" direction="rtl" fontFamily={FONT_NUM} fontSize={42} fill={i ? "#ff9a3a" : C.green}>{lab as string}</text>
                    <circle cx={190} cy={60} r={56} fill={lit ? "#ff3a3a" : "#4a1818"} stroke={INK} strokeWidth={6} />
                    <rect x={300} y={30} width={680} height={60} rx={30} fill="#2a2018" stroke="#000" strokeWidth={3} />
                    <rect x={300} y={30} width={680 * (dl as number) * 1.4 * Math.min(1, go / ((dl as number) + 0.05))} height={60} rx={30} fill={i ? "#ff9a3a" : C.green} />
                    <g transform={`translate(${300 + 680 * (dl as number) * 1.4} 60) scale(${1 + 0.25 * p})`}><circle r={22} fill="#fff" stroke={INK} strokeWidth={4} /></g>
                  </g>
                );
              })}
              <Head x={540} y={1220} s={1.0}><SleeperHead tired={0.4} blink={blink(0.3)} look={-0.6} /></Head>
              {/* glass */}
              <g opacity={fade(t, wn(35), wn(35) + 0.3)} transform={`translate(860 1210) scale(${k(t, wn(35), wn(35) + 0.3, 0.6, 1)})`}>
                <path d="M -60 -120 L 60 -120 L 40 60 L -40 60 Z" fill="#cfe8f4" opacity={0.5} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
                <path d="M -48 -40 L 48 -40 L 38 54 L -38 54 Z" fill="#e8a83a" />
                <rect x={-50} y={60} width={100} height={14} rx={6} fill={INK} />
              </g>
              <Big x={240} y={1200} text="۰٫۰۵٪" sub="الکل در خون" a={fade(t, wn(35), wn(35) + 0.3)} size={84} color="#ff9a3a" />
            </g>
          );
        })()}

        {/* 3 ─ hour 24: as slow as a drunk */}
        {scene === "h24" && (() => {
          const sp = k(t, S[3], wn(45) + 0.4, 160, 18);
          const rot = (S[3] - 0.0) * 160 + (t - S[3]) * sp;
          return (
            <g>
              <rect width={1080} height={1920} fill="#1d1a2e" />
              <Brain x={540} y={900} s={1.3} id="bB" tint={interpolate(fade(t, wn(43), wn(46)), [0, 1], [0, 1]) > 0.5 ? "#c8a0a8" : "#f2a8b0"}>
                <Gear x={-110} y={-30} r={70} rot={rot} fill="#d8a840" />
                <Gear x={22} y={-70} r={52} rot={-rot * 1.35 + 12} fill="#c89838" />
                <Gear x={120} y={10} r={62} rot={rot * 1.13} fill="#d8a840" />
              </Brain>
              <PBadge x={540} y={460} text="مثلِ یک آدمِ مست" a={fade(t, wn(43), wn(43) + 0.3)} bg={C.red} />
              <Big x={540} y={1330} text="۰٫۱۰٪" sub="الکل در خون، مثلِ مستی" a={fade(t, wn(39), wn(39) + 0.35)} size={110} color="#ff7a4a" />
              <PTag sx={540 + 22 * 1.3} sy={900 - 70 * 1.3} lx={300} ly={600} text="کُند" a={fade(t, wn(45), wn(45) + 0.3)} accent="#ff7a4a" />
            </g>
          );
        })()}

        {/* 4 ─ amygdala 60% more reactive; the frontal brake disconnects */}
        {scene === "amyg" && (() => {
          const pulse = 1 + 0.18 * fade(t, wn(51), wn(54)) * (0.5 + 0.5 * Math.sin(t * 14));
          const brk = fade(t, wn(53), wn(54) + 0.2);
          return (
            <g>
              <rect width={1080} height={1920} fill="#1e1428" />
              <Brain x={540} y={880} s={1.3} id="bC" over={
                <g>
                  {/* frontal lobe → amygdala link */}
                  <path d={`M -200 -40 Q -140 30 ${-70 - brk * 20} ${50 + brk * 10}`} stroke="#5ab0ff" strokeWidth={10} strokeDasharray={brk > 0 ? "26 16" : "0"} fill="none" opacity={1 - brk * 0.6} />
                  {brk > 0.3 && <path d="M -120 0 l 18 -24 l 8 16 l 18 -26" stroke="#fff" strokeWidth={6} fill="none" />}
                  <g transform={`translate(-40 60) scale(${pulse}) rotate(-25)`}>
                    <ellipse rx={36} ry={22} fill={interpolate(fade(t, wn(51), wn(53)), [0, 1], [0, 1]) > 0.5 ? "#ff2a2a" : "#e06060"} stroke={INK} strokeWidth={5} />
                  </g>
                  <circle cx={-40} cy={60} r={60 + 30 * Math.sin(t * 14)} fill="none" stroke="#ff4a4a" strokeWidth={5} opacity={0.6 * fade(t, wn(51), wn(53))} />
                </g>
              }>
                <ellipse cx={-200} cy={-40} rx={90} ry={110} fill="#5ab0ff" opacity={0.25} />
              </Brain>
              <PTag sx={540 - 40 * 1.3} sy={880 + 60 * 1.3} lx={760} ly={1330} text="آمیگدال، مرکزِ ترس" a={fade(t, wn(48), wn(48) + 0.35)} accent="#ff5a5a" />
              <PTag sx={540 - 200 * 1.3} sy={880 - 40 * 1.3} lx={300} ly={520} text="ترمزِ مغز" a={fade(t, wn(52), wn(52) + 0.3)} accent="#5ab0ff" size={38} />
              <Big x={800} y={560} text="۶۰٪" sub="حساس‌تر" a={fade(t, wn(52), wn(52) + 0.3)} size={120} color="#ff4a4a" />
              <g opacity={fade(t, wn(56), wn(56) + 0.3)}>
                <circle cx={230} cy={1250} r={150} fill="#2a1a2a" stroke="#ff4a4a" strokeWidth={6} />
                <Head x={230} y={1265} s={0.5}><SleeperHead tired={0.6} mood="angry" /></Head>
              </g>
            </g>
          );
        })()}

        {/* 5 ─ at night the brain rinses its waste; awake, the waste stays */}
        {scene === "wash" && (() => {
          const wave = k(t, wn(59) + 0.3, wn(65) + 0.3, -380, 380);
          const stay = fade(t, wn(66), wn(66) + 0.3);
          const grow = k(t, wn(66), S[6], 0, 1);
          return (
            <g>
              <rect width={1080} height={1920} fill="#121a2c" />
              <g transform="translate(160 470)" opacity={fade(t, S[5], S[5] + 0.3)}>
                <circle r={46} fill="#f4ecc8" /><circle cx={20} cy={-12} r={40} fill="#121a2c" />
                <Mark x={70} y={50} ok={false} a={stay} r={30} />
              </g>
              <PTitle text={stay > 0.5 ? "بدونِ خواب: بدونِ شست‌وشو" : "شست‌وشوی شبانه"} a={fade(t, S[5], S[5] + 0.3)} y={330} color={stay > 0.5 ? "#ff7a5a" : "#5ab0ff"} />
              <Brain x={540} y={930} s={1.3} id="bD">
                {BRAIN_PTS.slice(0, 70).map(([px, py], i) => {
                  const gone = stay > 0 ? 0 : px < wave ? 1 : 0;
                  const r = 10 + 8 * rnd(i + 5) + (stay > 0 ? grow * 7 : 0);
                  return gone ? null : <circle key={i} cx={px} cy={py} r={r} fill="#8a5aa8" stroke={INK} strokeWidth={2.5} opacity={stay > 0 ? 0.6 + 0.4 * stay : 1} />;
                })}
                {stay <= 0 && <g opacity={fade(t, wn(59), wn(59) + 0.3)}>
                  <rect x={wave - 120} y={-260} width={120} height={480} fill="#5ab0ff" opacity={0.55} />
                  {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${wave - 120 + i * 20} -260 q 20 60 0 120 t 0 120 t 0 120 t 0 120`} stroke="#bfe4ff" strokeWidth={4} fill="none" opacity={0.6} />)}
                </g>}
              </Brain>
              <PTag sx={540 + BRAIN_PTS[10][0] * 1.3} sy={930 + BRAIN_PTS[10][1] * 1.3} lx={760} ly={1340} text="زباله‌ی سمی" a={fade(t, wn(61), wn(61) + 0.35)} accent="#b07ad0" />
              <PTag sx={540 + (wave - 60) * 1.3} sy={930 + 120} lx={280} ly={1340} text="مایعِ شست‌وشو" a={stay > 0 ? 0 : fade(t, wn(62), wn(62) + 0.35)} accent="#5ab0ff" size={38} />
              <Danger a={stay * 0.8} t={t} />
            </g>
          );
        })()}

        {/* 6 ─ hour 48: microsleeps with the eyes open */}
        {scene === "micro" && (() => {
          const off = env(t, wn(75), wn(82) + 0.4, 0.2);
          return (
            <g>
              <rect width={1080} height={1920} fill="#151a28" />
              <Head x={300} y={760} s={1.0}><SleeperHead tired={0.75} look={0} /></Head>
              <PTag sx={300 - 40} sy={760 + 4} lx={290} ly={420} text="چشم‌ها باز" a={fade(t, wn(80), wn(80) + 0.3)} />
              <Brain x={780} y={760} s={0.62} id="bE" dim={off * 0.85} />
              <text x={780} y={590} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={40} fill={off > 0.5 ? "#7a7a8a" : "#7fe08a"}>{off > 0.5 ? "خاموش" : "روشن"}</text>
              {/* EEG strip */}
              <g transform="translate(0 1180)">
                <rect x={60} y={-120} width={960} height={240} rx={20} fill="#0a0e16" stroke="#3a4a5a" strokeWidth={4} />
                <path d={Array.from({ length: 240 }, (_, i) => { const x = 80 + i * 3.9, tt = t - (240 - i) * 0.008; const o = env(tt, wn(75), wn(82) + 0.4, 0.2);
                  const y = (1 - o) * (Math.sin(tt * 60) * 18 + Math.sin(tt * 97) * 12) + o * Math.sin(tt * 9) * 70; return `${i ? "L" : "M"} ${x} ${y}`; }).join(" ")}
                  stroke={off > 0.5 ? "#ffcc33" : "#7fe08a"} strokeWidth={4} fill="none" />
                <text x={980} y={-80} textAnchor="start" direction="rtl" fontFamily={FONT_TEXT} fontSize={28} fill="#8a9aaa">امواجِ مغز</text>
              </g>
              <PBadge x={790} y={470} text="ریزخواب" a={fade(t, wn(72), wn(72) + 0.3)} bg={C.purple} />
              <Big x={780} y={1000} text={`${FA(Math.min(3, Math.floor(k(t, wn(75), wn(79), 0, 3.9))))} ثانیه`} a={off} size={70} color={C.yellow} />
            </g>
          );
        })()}

        {/* 7 ─ day 3: short-term memory fails, hallucinations begin */}
        {scene === "d3" && (() => {
          const forget = fade(t, wn(87), wn(89) + 0.3);
          const ghost = fade(t, wn(91), wn(93) + 0.4);
          return (
            <g>
              <Room night={1} t={t} />
              {/* shadow figure in the corner */}
              <g opacity={ghost * (0.55 + 0.2 * Math.sin(t * 5))} transform="translate(860 1150)">
                <ellipse cx={0} cy={-330} rx={60} ry={70} fill="#000" />
                <path d="M -90 -250 Q 0 -280 90 -250 L 120 160 L -120 160 Z" fill="#000" />
                <circle cx={-20} cy={-335} r={7} fill="#ff4a4a" /><circle cx={20} cy={-335} r={7} fill="#ff4a4a" />
              </g>
              <Rig x={420} y={1330} h={780}><Sleeper tired={0.85} look={ghost > 0.3 ? 0.9 : 0} mood={ghost > 0.5 ? "scared" : "neutral"} blink={blink(0.7)} /></Rig>
              <Bubble x={430} y={560} w={560} h={240} a={fade(t, wn(85), wn(85) + 0.3)}>
                {[-170, 0, 170].map((x, i) => (
                  <g key={i} opacity={1 - fade(t, wn(87) + i * 0.25, wn(87) + i * 0.25 + 0.4)} transform={`translate(${x} ${-10 - 60 * fade(t, wn(87) + i * 0.25, wn(87) + i * 0.25 + 0.4)})`}>
                    {i === 0 && <g><circle cx={-24} cy={0} r={28} fill="none" stroke="#d8a840" strokeWidth={14} /><path d="M 4 0 H 70 M 50 0 v 22 M 66 0 v 16" stroke="#d8a840" strokeWidth={14} strokeLinecap="round" /></g>}
                    {i === 1 && <g><rect x={-34} y={-60} width={68} height={120} rx={14} fill="#2a2a34" stroke={INK} strokeWidth={5} /><rect x={-24} y={-46} width={48} height={84} rx={4} fill="#5ab0ff" /></g>}
                    {i === 2 && <text x={0} y={24} textAnchor="middle" fontFamily={FONT_NUM} fontSize={64} fill={INK}>۴۲۱۷</text>}
                  </g>
                ))}
                {forget > 0.6 && <text x={0} y={40} textAnchor="middle" fontFamily={FONT_NUM} fontSize={120} fill="#c8c0b0" opacity={forget}>؟</text>}
              </Bubble>
              <PTag sx={860} sy={820} lx={800} ly={1450} text="توهم" a={fade(t, wn(91), wn(91) + 0.35)} accent="#ff5a5a" />
              <PTitle text="حافظه‌ی کوتاه‌مدت" a={fade(t, wn(85), wn(85) + 0.3) * (1 - fade(t, wn(91) - 0.3, wn(91)))} y={330} />
            </g>
          );
        })()}

        {/* 8 ─ day 5: seeing things that aren't there, trusting no one */}
        {scene === "d5" && (() => {
          const w = k(t, S[8], wn(100), 0.2, 1);
          const sus = fade(t, wn(102), wn(104));
          return (
            <g>
              <Room night={1} t={t} warp={w} />
              {/* eyes in the walls */}
              {Array.from({ length: 9 }, (_, i) => {
                const x = 90 + rnd(i + 40) * 900, y = 420 + rnd(i + 50) * 800, a = fade(t, wn(96) + i * 0.15, wn(96) + i * 0.15 + 0.3);
                const op = (0.5 + 0.5 * Math.sin(t * 2 + i)) > 0.12 ? 1 : 0.1;
                return a <= 0 ? null : (
                  <g key={i} transform={`translate(${x} ${y}) scale(${a * 0.9})`} opacity={0.9}>
                    <ellipse rx={44} ry={20 * op} fill="#f4ecdc" stroke={INK} strokeWidth={4} />
                    <circle cx={Math.sin(t * 1.5 + i) * 14} r={11 * op} fill={INK} />
                  </g>
                );
              })}
              {/* silhouettes you suspect */}
              {[-1, 1].map((f, i) => (
                <g key={i} opacity={sus * 0.9} transform={`translate(${540 + f * 380} 1330)`}>
                  <ellipse cx={0} cy={-560} rx={56} ry={64} fill="#0a0a12" />
                  <path d="M -90 -480 Q 0 -510 90 -480 L 110 0 L -110 0 Z" fill="#0a0a12" />
                  <text x={0} y={-620 - 20 * Math.abs(Math.sin(t * 4 + i))} textAnchor="middle" fontFamily={FONT_NUM} fontSize={90} fill="#ff5a4a" stroke={INK} strokeWidth={6} paintOrder="stroke">؟</text>
                </g>
              ))}
              <Rig x={540} y={1330} h={800}><Sleeper tired={0.92} mood="scared" look={Math.sin(t * 3) * 0.9} /></Rig>
              <PBadge x={540} y={420} text="چیزهایی که وجود ندارن" a={fade(t, wn(96), wn(96) + 0.3)} bg={C.purple} size={52} />
              <Danger a={0.5 + 0.4 * sus} t={t} />
            </g>
          );
        })()}

        {/* 9 ─ day 7: speech falls apart */}
        {scene === "d7" && (() => {
          const words = ["من", "باید", "برم", "سرِ"];
          return (
            <g>
              <rect width={1080} height={1920} fill="#14141e" />
              <Head x={540} y={1100} s={1.05}><SleeperHead tired={1} talk={0.3 + 0.3 * Math.sin(t * 9)} look={0.2} blink={blink(0.1)} /></Head>
              <Bubble x={540} y={590} w={760} h={260} a={fade(t, wn(108), wn(108) + 0.3)}>
                {words.map((w2, i) => {
                  const on = fade(t, wn(108) + i * 0.45, wn(108) + i * 0.45 + 0.2);
                  const fall = fade(t, wn(113) + i * 0.12, wn(114) + i * 0.12);
                  return <text key={i} x={240 - i * 160} y={30 + fall * 260} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={76} fill={INK} opacity={on * (1 - fall)} transform={`rotate(${fall * (i % 2 ? 30 : -30)} ${240 - i * 160} ${30 + fall * 260})`}>{w2}</text>;
                })}
                {fade(t, wn(114), wn(115)) > 0 && <text x={-330 + 30} y={30} textAnchor="middle" fontFamily={FONT_NUM} fontSize={76} fill="#c8c0b0" opacity={fade(t, wn(114), wn(115))}>ـــ</text>}
              </Bubble>
              <PTitle text="حرف زدن سخت میشه" a={fade(t, wn(108), wn(108) + 0.3)} y={330} color="#ff9a5a" />
              <Brain x={180} y={1460} s={0.3} id="bF" dim={0.55} />
            </g>
          );
        })()}

        {/* 10 ─ twist: lab rats kept awake died within about two to three weeks */}
        {scene === "rats" && (() => {
          const day = k(t, wn(125), wn(132), 0, 21);
          const down = fade(t, wn(132), wn(132) + 0.6);
          return (
            <g>
              <rect width={1080} height={1920} fill="#10141c" />
              <PTitle text="آزمایشگاه" a={fade(t, S[10], S[10] + 0.3)} y={300} color="#9ad0ff" />
              {/* cage: disk over water */}
              <g transform="translate(540 940)">
                <rect x={-420} y={-360} width={840} height={600} rx={16} fill="#1a2230" stroke="#8aa0b8" strokeWidth={6} />
                {Array.from({ length: 15 }, (_, i) => <path key={i} d={`M ${-420 + i * 60} -360 V 240`} stroke="#8aa0b8" strokeWidth={3} opacity={0.5} />)}
                <rect x={-416} y={120} width={832} height={116} fill="#3a7ab8" opacity={0.7} />
                {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-400 + i * 140} 150 q 30 -12 60 0 t 60 0`} stroke="#bfe4ff" strokeWidth={3} fill="none" opacity={0.6} />)}
                <g transform={`translate(0 100)`}>
                  <ellipse rx={300} ry={36} fill="#c8ccd2" stroke={INK} strokeWidth={5} />
                  {Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4 + t * 0.8 * (1 - down); return <circle key={i} cx={Math.cos(a) * 240} cy={Math.sin(a) * 26} r={6} fill="#6a7078" />; })}
                </g>
                <Rat x={-20} y={80} s={1.0} down={down} t={t} />
              </g>
              <g transform="translate(540 1380)">
                <rect x={-230} y={-70} width={460} height={130} rx={22} fill={C.ui} stroke={down > 0 ? C.red : C.yellow} strokeWidth={5} />
                <text x={0} y={22} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={70} fill="#fff">{`روزِ ${FA(Math.floor(day))}`}</text>
              </g>
              <PTag sx={540 - 60} sy={940 + 30} lx={330} ly={1250} text="بیدار نگه داشته شده" a={fade(t, wn(121), wn(121) + 0.35)} size={38} />
              <Big x={540} y={500} text="۲ تا ۳ هفته" a={fade(t, wn(128), wn(128) + 0.3)} size={100} color="#ff5a4a" />
              <Mark x={820} y={760} ok={false} a={down} r={70} />
              <Danger a={0.4 + 0.6 * down} t={t} />
            </g>
          );
        })()}

        {/* 11 ─ the good news: a few nights of deep sleep reverse most of it */}
        {scene === "rest" && (() => {
          const fill = k(t, wn(138), wn(144) + 0.3, 0.15, 0.95);
          return (
            <g>
              <g transform={cam(k(t, S[11], S[12], 1.05, 1.15), 540, 1050)}>
                <Room night={1} t={t} />
                <Bed x={540} y={1180} />
                {/* sleeping: head on the pillow, blanket over the body */}
                <rect x={240} y={1110} width={140} height={70} rx={30} fill="#f4f0e8" stroke={INK} strokeWidth={5} />
                <Head x={330} y={1110} s={0.42}><g transform="rotate(-80 200 270)"><SleeperHead tired={0.3} blink={1} mood="smile" /></g></Head>
                <path d={`M 370 ${1150 - 6 * Math.sin(t * 2.2)} Q 600 ${1110 - 8 * Math.sin(t * 2.2)} 860 1160 L 870 1230 L 360 1230 Z`} fill="#5a7ac0" stroke={INK} strokeWidth={5} />
                {[0, 1, 2].map((i) => { const p = ((t * 0.6 + i / 3) % 1); return <text key={i} x={380 + p * 120} y={1020 - p * 260} fontFamily={FONT_NUM} fontSize={50 + p * 40} fill="#bfe4ff" opacity={1 - p}>Z</text>; })}
              </g>
              <Meter x={150} y={700} v={fill} label="" a={fade(t, S[11], S[11] + 0.3)} color={C.green} h={360} />
              <text x={150} y={935} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={36} fill={C.green} stroke={INK} strokeWidth={6} paintOrder="stroke" opacity={fade(t, S[11], S[11] + 0.3)}>ترمیم</text>
              <PBadge x={540} y={330} text="چند شب خوابِ عمیق" a={fade(t, wn(137), wn(137) + 0.3)} bg={C.green} size={52} />
              <Mark x={150} y={460} ok a={fade(t, wn(144), wn(144) + 0.3)} r={56} />
            </g>
          );
        })()}

        {/* 12 ─ never drive after 24 hours awake */}
        {scene === "drive" && (() => {
          const shut = env(t, wn(150), wn(151) + 0.2, 0.35) * 0.85;
          return (
            <g>
              <rect width={1080} height={900} fill="#1a2a48" />
              <rect y={900} width={1080} height={1020} fill="#2a2e34" />
              <path d="M 380 900 L -200 1920 H 1280 L 700 900 Z" fill="#3a3e44" />
              {Array.from({ length: 6 }, (_, i) => { const p = ((t * 0.9 + i / 6) % 1), y = 900 + p * p * 1020, w = 6 + p * 40;
                return <rect key={i} x={540 - w / 2 + p * 0} y={y} width={w} height={20 + p * 120} fill="#e8e2c8" />; })}
              {/* dashboard + steering wheel */}
              <path d="M 0 1420 Q 540 1330 1080 1420 V 1920 H 0 Z" fill="#141414" />
              <g transform={`translate(540 1640) rotate(${Math.sin(t * 1.3) * 6})`}>
                <circle r={300} fill="none" stroke="#0a0a0a" strokeWidth={50} />
                <circle r={300} fill="none" stroke="#2a2a2a" strokeWidth={8} />
                <path d="M -280 0 H 280 M 0 0 V 280" stroke="#0a0a0a" strokeWidth={40} />
                <circle r={70} fill="#1a1a1a" stroke="#333" strokeWidth={6} />
              </g>
              <Lids c={shut} />
              <PTitle text="۲۴ ساعت بیداری" a={fade(t, wn(148), wn(148) + 0.3)} y={300} color="#ff9a3a" />
              <g opacity={fade(t, wn(151), wn(151) + 0.3)} transform={`translate(540 700) scale(${k(t, wn(151), wn(151) + 0.3, 0.6, 1)})`}>
                <circle r={210} fill="#fff" stroke={C.red} strokeWidth={34} />
                <path d="M -150 150 L 150 -150" stroke={C.red} strokeWidth={34} />
                <path d="M -110 30 h 220 l -30 -70 h -160 Z M -90 30 v 30 M 90 30 v 30" stroke={INK} strokeWidth={14} fill="none" strokeLinejoin="round" />
              </g>
              <PBadge x={540} y={1010} text="رانندگی نکن" a={fade(t, wn(152), wn(152) + 0.3)} bg={C.red} />
            </g>
          );
        })()}

        <HUD t={t} />
        {t > END - 0.25 && <rect width={1080} height={1920} fill="#000" opacity={fade(t, END - 0.25, END)} />}
      </svg>
      <Captions t={t} chunks={CHUNKS} fa />
    </AbsoluteFill>
  );
};
