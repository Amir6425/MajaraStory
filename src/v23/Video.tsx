import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { Hassan, Nizam, Fidai, Guard, Mongol, Hulagu } from "../characters/HashashinCast";
import { FakhrMulk, Amir, Mustarshid, Saladin, Conrad, Edward, FidaiX } from "../characters/HashashinTargetsCast";
import { INK, Smoke } from "../v07/props";
import { Alamut, Bed, Horse, Khanjar, Litter, Mountains, Note, Pillow, Quilt, Trebuchet } from "../v14/props";
import {
  At, Badge, Bolt, Cam, Candle, DateTag, Flash, NightSkyB, Shadow, Sky, Stage, Stamp, Sun, Txt, Vignette, Walker, YearCard, Moon,
  lightning, shake, Desert, Water, Reticle,
} from "../v17/Video";
import {
  BigTent, Banner, Church, City, CITIES, Clang, Crescent, CrusaderStreet, DomeCity, Felucca, Font, gx, HitList, Iwan, Jug, Lantern, Palm,
  Poison, Portrait, Quill, ROW_H, Row, Sparks, WorldMap,
} from "./props";
import { AUDIO_LEN, LINES, WORDS } from "./words";

// Video 23 — "who did the Hashashin assassinate?". Persian narration (Peyman). An Iranian subject: years are Shamsi as
// spoken. 1080x1920, 30 fps. Times are seconds of public/vo23/narration.mp3; word i starts at WORDS[i][0]; LINES[k] is
// the first word of line k. One scene per line, cut on the word. The spine is Hasan's hit list («فهرستِ الموت»): each
// target is introduced with his portrait, the portrait flies into its row; when the attack succeeds the row is ticked,
// when it fails it is crossed. The caption band (y 1490–1670) stays clear; feet stand at 1450.
const W = 1080, H = 1920;
const FPS = 30;
export const V23_FRAMES = Math.round((AUDIO_LEN + 0.3) * FPS);
const fr = (t: number) => Math.min(V23_FRAMES, Math.round(t * FPS));
// scene code was written against the first take; two lines were re-made longer (+4 words in the Nizam line, +6 in the
// Nile line), so old word numbers are shifted here. wx() takes a word number of the current take directly.
const ix = (i: number) => (i <= 42 ? i : i <= 94 ? i + 4 : i + 10);
const wn = (i: number) => WORDS[ix(i)][0];
const we = (i: number) => WORDS[ix(i)][1];
const wx = (i: number) => WORDS[i][0];
const cutN = (n: number) => (n === 0 ? 0 : Math.max(WORDS[n - 1][1] + 0.05, WORDS[n][0] - 0.03));
const cl = (k: number) => (k >= LINES.length ? V23_FRAMES / FPS : cutN(LINES[k]));
const SceneStart = React.createContext(0);
const useT = () => React.useContext(SceneStart) + useCurrentFrame() / FPS;
const ease = Easing.bezier(0.45, 0, 0.25, 1);
const lerp = (t: number, a: number, b: number, v0: number, v1: number) =>
  interpolate(t, [a, Math.max(b, a + 0.01)], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
const lin = (t: number, a: number, b: number, v0: number, v1: number) =>
  interpolate(t, [a, Math.max(b, a + 0.01)], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
const pop = (t: number, a: number, d = 0.35) => interpolate(t, [a, a + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.back(1.8)) });
const fade = (t: number, a: number, b: number) => lin(t, a, b, 0, 1);
const blinkAt = (t: number, seed = 0) => { const k = (t * 30 + seed * 37) % 110; return k < 5 ? 1 - Math.abs(k - 2.5) / 2.5 : 0; };
const talkAt = (t: number) => (Math.sin(t * 19) + 1) / 2 * (0.6 + 0.4 * Math.sin(t * 7.3));
const fa = (n: number | string) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);
const FLOOR = 1450;
// a stab: the arm comes up over 0.25s before `at`, holds, and drops after
const stab = (t: number, at: number, hold = 0.35) => (t < at - 0.3 ? 0.15 : t < at ? lerp(t, at - 0.3, at, 0.15, 0.95) : t < at + hold ? 0.95 : lerp(t, at + hold, at + hold + 0.3, 0.95, 0.5));
// a fall: rotates about the feet and sinks a little
const fallRot = (t: number, at: number, dir = 1, d = 0.5) => dir * lerp(t, at, at + d, 0, 84);

// ── the hit list ───────────────────────────────────────────────────────────────────────────────────────────────
const ROWS: Row[] = [
  { name: "نظام‌الملک", year: "۴۷۱", rig: <Nizam />, bg: "#9cb0c8", mark: "tick" },
  { name: "فخرالملک", year: "۴۸۵", rig: <FakhrMulk />, bg: "#b8c8a0", mark: "tick" },
  { name: "الآمِر", year: "۵۰۹", rig: <Amir />, bg: "#d8c8a0", mark: "tick" },
  { name: "المسترشد", year: "۵۱۴", rig: <Mustarshid />, bg: "#c8b8a8", mark: "tick" },
  { name: "صلاح‌الدین", year: "۵۵۵", rig: <Saladin />, bg: "#e0c890", mark: "cross" },
  { name: "کنراد", year: "۵۷۱", rig: <Conrad />, bg: "#a8b8d8", mark: "tick" },
  { name: "ادوارد", year: "۶۵۱", rig: <Edward />, bg: "#d8a8a0", mark: "cross" },
];
const BIG: { label: string; sub: string; rig: React.ReactElement<{ height?: number }> }[] = [
  { label: "خواجه نظام‌الملک", sub: "وزیرِ اعظمِ سلجوقی", rig: <Nizam mood="neutral" /> },
  { label: "فخرالملک", sub: "پسرِ نظام‌الملک · وزیرِ سنجر", rig: <FakhrMulk mood="neutral" /> },
  { label: "الآمِر بِاَحکامِ‌الله", sub: "خلیفه‌ی فاطمیِ مصر", rig: <Amir mood="neutral" /> },
  { label: "المسترشد", sub: "خلیفه‌ی عباسی", rig: <Mustarshid mood="stern" /> },
  { label: "صلاح‌الدین ایوبی", sub: "سلطانِ مصر و شام", rig: <Saladin mood="stern" /> },
  { label: "کنراد مون‌فرا", sub: "پادشاهِ اورشلیم", rig: <Conrad mood="neutral" /> },
  { label: "ادوارد", sub: "شاهزاده‌ی انگلیس", rig: <Edward mood="stern" /> },
];

// the year scenes: a map of the city behind, the year, the portrait and one extra fact; then the portrait flies into
// its row on the list
const YearScene = (o: { k: number; idx: number; yearW: number; nameW: number; city: string; chip: string; chipW: number; zoom?: number; extra?: (t: number) => React.ReactNode }): React.FC => {
  const S: React.FC = () => {
    const t = useT();
    const a = cl(o.k), b = cl(o.k + 1);
    const fly0 = b - 1.35, fly1 = b - 0.55;
    const [cx, cy] = gx(...CITIES[o.city].ll);
    const z = o.zoom ?? 2.2;
    const zz = lerp(t, a, fly0, z * 0.85, z);
    // the scroll, rising from below for the second phase
    const sc = 0.82;
    const rise = lerp(t, fly0 - 0.15, fly0 + 0.45, 1400, 0);
    const rowY = 1000;
    const sy = rowY - sc * (310 + o.idx * ROW_H) + rise;
    const slotX = 540 + sc * (450 - 115), slotY = sy + sc * (230 + o.idx * ROW_H + 80);
    const f = lerp(t, fly0 + 0.2, fly1, 0, 1);
    const pk = pop(t, wn(o.nameW) - 0.12, 0.45);
    const px = 540 + (slotX - 540) * f, py = 780 + (slotY - 780) * f, pw = 360 + (150 * sc * 0.93 - 360) * f;
    const marks = ROWS.map((_, i) => (i < o.idx ? 1 : 0));
    return (
      <Stage>
        <g transform={`translate(540 1200) scale(${zz}) translate(${-cx} ${-cy})`}>
          <WorldMap />
          <City id={o.city} k={pop(t, a + 0.1)} s={1 / zz * 1.8} />
          <circle cx={cx} cy={cy} r={(20 + ((t * 40) % 40)) / zz * 1.8} fill="none" stroke="#c4161c" strokeWidth={4 / zz * 1.8} opacity={1 - ((t * 40) % 40) / 40} />
        </g>
        <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#1a1208" opacity={0.28} />
        {o.extra && o.extra(t)}
        <YearCard x={540} y={300} k={pop(t, wn(o.yearW) - 0.15) * (1 - fade(t, fly0, fly0 + 0.3))} text={WORDS[ix(o.yearW)][2].replace(/[،.]/g, "")} s={0.95} />
        <g opacity={1 - fade(t, fly0 - 0.1, fly0 + 0.2)}>
          <Badge x={540} y={1260} k={pop(t, wn(o.chipW))} text={o.chip} bg="#1a1410" fg="#ffcc33" s={50} />
        </g>
        {/* the list */}
        {rise < 1399 && <g transform={`translate(0 ${sy}) scale(1)`}>
          <g transform={`translate(540 0) scale(${sc}) translate(-540 0)`}>
            <HitList x={540} y={0} rows={ROWS} shown={o.idx + (t > fly1 ? 1 : 0)} marks={marks} hi={o.idx} hiK={fade(t, fly1, fly1 + 0.2)} />
          </g>
        </g>}
        {t < fly1 + 0.05 && <Portrait x={px} y={py} w={pw} k={pk} rot={lerp(t, fly0, fly1, -2, 0)} bg={ROWS[o.idx].bg} label={f < 0.3 ? BIG[o.idx].label : undefined} sub={f < 0.3 ? BIG[o.idx].sub : undefined}>{BIG[o.idx].rig}</Portrait>}
        <Vignette o={0.4} />
      </Stage>
    );
  };
  return S;
};
// the small card in the corner of the attack scenes: the target's portrait, ticked or crossed when the attack ends
const MiniCard: React.FC<{ t: number; idx: number; k: number; markAt: number }> = ({ t, idx, k, markAt }) => (
  <Portrait x={910} y={330} w={170} k={k} rot={4} bg={ROWS[idx].bg} label={ROWS[idx].name} mark={ROWS[idx].mark} markK={lin(t, markAt, markAt + 0.3, 0, 1)}>{ROWS[idx].rig}</Portrait>
);

// a small conical tent
const Tent: React.FC<{ x: number; y: number; s?: number; c?: string; lit?: number }> = ({ x, y, s = 1, c = "#e8dcc0", lit = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -180 0 L 0 -220 L 180 0 Z" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -40 0 L 0 -150 L 40 0 Z" fill={lit ? "#ffcf6a" : "#3a2a1e"} opacity={lit ? 0.4 + 0.5 * lit : 1} />
    <path d="M 0 -220 V -260" stroke="#4a3424" strokeWidth={5} /><path d="M 0 -260 L 30 -250 L 0 -240 Z" fill="#a8222a" />
  </g>
);
const StoneWall: React.FC<{ c?: string; y1?: number }> = ({ c = "#4a3c34", y1 = FLOOR }) => (
  <g>
    <rect x={-100} y={-100} width={W + 200} height={y1 + 100} fill={c} />
    {Array.from({ length: 22 }, (_, r) => Array.from({ length: 8 }, (_, k) => <rect key={`${r}-${k}`} x={-60 + k * 160 + (r % 2) * 80} y={r * 70} width={150} height={62} rx={6} fill="#000" opacity={0.08 + ((r * 7 + k * 3) % 5) * 0.02} />))}
  </g>
);

// ── S0 hook «حشاشین چه کسانی رو ترور کردن؟» — storm over Alamut; the hit list unrolls with seven faces on it; at «ترور»
// a dagger comes down and pins it.
const S0: React.FC = () => {
  const t = useT();
  const L = lightning(t, 0.2) || lightning(t, wn(4) - 0.05);
  const hit = wn(4) + 0.12;
  const dk = lerp(t, hit - 0.25, hit, -500, 0);
  return (
    <Stage>
      <g transform={`translate(${shake(t, hit, 0.4, 14)} 0)`}>
        <Cam z={lerp(t, 0, cl(1), 1.0, 1.08)} cy={700}>
          <NightSkyB id="h23a" top="#04050c" bot="#1a1e34" />
          <rect width={W} height={H} fill="#c8d0ff" opacity={L * 0.25} />
          <Bolt x={860} o={L} />
          <Mountains y={1000} far="#22283c" mid="#171a28" />
          <Alamut x={540} y={1050} s={0.75} night lit={0.8 + 0.2 * Math.sin(t * 5)} t={t} />
          <rect x={-100} y={1040} width={W + 200} height={900} fill="#0d0c12" />
          {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M ${(i * 97 + t * 400) % 1200 - 60} ${(i * 173 + t * 900) % 1900} l -10 40`} stroke="#9aa4c8" strokeWidth={2} opacity={0.3} />)}
        </Cam>
        <g transform="translate(540 760) scale(0.7) translate(-540 0)">
          <HitList x={540} y={0} rows={ROWS} shown={lin(t, 0.4, 1.6, 0, 7)} marks={[]} unroll={lerp(t, 0.1, 1.3, 0.08, 0.5)} />
        </g>
        {t > hit - 0.25 && <Khanjar x={720} y={1180 + dk} s={1.3} rot={8} glint={fade(t, hit, hit + 0.1) * (1 - fade(t, hit + 0.3, hit + 0.6))} />}
      </g>
      <Vignette o={0.6} />
      <Txt x={540} y={330} s={150} fill="#ffcc33" stroke="#000" sw={16} o={fade(t, wn(0) - 0.05, wn(0) + 0.15)}>حشاشین</Txt>
      <Txt x={540} y={480} s={74} fill="#fff" stroke="#000" sw={12} o={fade(t, wn(1) - 0.05, wn(1) + 0.15)}>چه کسانی رو ترور کردن؟</Txt>
      <Flash t={t} at={0.2} d={0.2} color="#dfe6ff" />
      <Flash t={t} at={hit} d={0.2} color="#c4161c" />
    </Stage>
  );
};

// ── S1 «حسن صباح از قلعه‌ی الموت، فقط یه اسم می‌فرستاد؛ و اون آدم، هر جای دنیا که بود، دیگه در امان نبود.» — Hasan writes
// one name by candlelight in his room in the castle and hands the folded note to a fida'i, who leaves; then the map:
// from Alamut red lines run to the cities of the story and a cross-hair settles on each.
const S1: React.FC = () => {
  const t = useT();
  const mapAt = cl(1) + (wn(15) - cl(1));
  const give = wn(13);
  return (
    <Stage>
      {t < mapAt + 0.3 && (
        <Cam z={lerp(t, cl(1), mapAt, 1.0, 1.1)} cy={1000}>
          <StoneWall y1={1560} />
          {/* the floor and a carpet */}
          <rect x={-200} y={1540} width={W + 400} height={800} fill="#3a2618" />
          <path d="M -40 1600 H 1120 L 1200 1900 H -120 Z" fill="#7a1a1c" stroke={INK} strokeWidth={5} />
          <path d="M 10 1630 H 1070 L 1130 1870 H -50 Z" fill="none" stroke="#d8b048" strokeWidth={6} />
          {/* the window onto the Alborz at night */}
          <g>
            <path d="M 700 330 V 820 H 960 V 330 Q 830 190 700 330 Z" fill="#0c1430" stroke="#2a2018" strokeWidth={18} />
            <defs><clipPath id="w23"><path d="M 700 330 V 820 H 960 V 330 Q 830 190 700 330 Z" /></clipPath></defs>
            <g clipPath="url(#w23)"><Crescent x={880} y={380} r={40} bg="#0c1430" /><g transform="translate(560 420) scale(0.45)"><Mountains y={900} far="#2a3048" mid="#1a1e2c" /></g></g>
          </g>
          {/* shelves of books */}
          <rect x={-20} y={300} width={330} height={760} fill="#3a2418" stroke={INK} strokeWidth={5} />
          {Array.from({ length: 6 }, (_, r) => <g key={r}>{Array.from({ length: 11 }, (_, i) => <rect key={i} x={0 + i * 26} y={322 + r * 122 + ((i * 7 + r * 3) % 14)} width={22} height={100 - ((i * 7 + r * 3) % 14)} fill={["#8a2a1e", "#2a4a6a", "#6a5a2a", "#3a5a3a", "#7a4a2a"][(i + r) % 5]} stroke={INK} strokeWidth={1.5} />)}<rect x={-20} y={422 + r * 122} width={330} height={12} fill="#5a3a24" /></g>)}
          <defs><clipPath id="hs23"><rect x={-200} y={-200} width={1500} height={1760} /></clipPath></defs>
          <g clipPath="url(#hs23)"><At x={470} y={1700} h={1180}><Hassan mood="stern" blink={blinkAt(t, 2)} look={t < give - 0.5 ? 0.4 : -0.6} talk={0} wave={t > give - 0.4 && t < give + 0.6 ? 0.3 : 0} /></At></g>
          {/* the writing desk */}
          <ellipse cx={540} cy={1600} rx={470} ry={34} fill="#000" opacity={0.35} />
          <path d="M 150 1180 H 930 L 960 1260 H 120 Z" fill="#6a3e1e" stroke={INK} strokeWidth={6} />
          <rect x={150} y={1260} width={780} height={300} fill="#4a2a14" stroke={INK} strokeWidth={6} />
          <path d="M 200 1300 H 880 M 200 1420 H 880" stroke="#2a1a0c" strokeWidth={4} />
          {[170, 870].map((x) => <rect key={x} x={x} y={1556} width={40} height={44} rx={6} fill="#3a200e" stroke={INK} strokeWidth={5} />)}
          <Candle x={830} y={1190} t={t} s={1.2} />
          {/* the note: written, folded, taken */}
          {t < give + 0.15 && <g transform="translate(560 1205) rotate(-4)">
            <path d="M -110 -30 L 110 -36 L 116 34 L -106 38 Z" fill="#efe0b8" stroke={INK} strokeWidth={4} />
            <path d={`M 80 0 H ${80 - 160 * lin(t, cl(1) + 0.3, give - 0.2, 0, 1)}`} stroke="#3a1a10" strokeWidth={6} strokeLinecap="round" />
          </g>}
          {t < give - 0.15 && <g transform={`translate(${560 + 80 - 160 * lin(t, cl(1) + 0.3, give - 0.2, 0, 1)} 1205) rotate(60) scale(0.55)`}><Quill x={0} y={0} t={t} /></g>}
          {/* the fida'i comes for it and leaves */}
          <Walker t={t} t0={wn(11) - 0.3} t1={give} x0={-200} x1={170} y0={1560} y1={1560} h0={900} h1={900} seed={1}><Fidai mood="stern" blink={blinkAt(t, 3)} dagger={false} wave={t > give - 0.3 && t < give + 0.4 ? 0.25 : 0} /></Walker>
          {t > give + 0.05 && <Note x={170 + lerp(t, give + 0.2, mapAt, 0, -380) + 90} y={1000} w={80} h={56} k={1} rot={-12} />}
        </Cam>
      )}
      {t > mapAt - 0.3 && (
        <g opacity={fade(t, mapAt - 0.3, mapAt)}>
          <g transform={`translate(540 960) scale(${lerp(t, mapAt, cl(2), 1.15, 1.0)}) translate(-540 -960)`}>
            <WorldMap />
            {(["nishapur", "nahavand", "cairo", "maragheh", "azaz", "tyre", "acre"] as const).map((c, i) => {
              const at = mapAt + 0.25 + i * 0.32;
              const [x0, y0] = gx(...CITIES.alamut.ll), [x1, y1] = gx(...CITIES[c].ll);
              const k = lin(t, at, at + 0.4, 0, 1);
              const mx = (x0 + x1) / 2, my = Math.min(y0, y1) - 120;
              return (
                <g key={c}>
                  {k > 0 && <path d={`M ${x0} ${y0} Q ${mx} ${my} ${x1} ${y1}`} stroke="#c4161c" strokeWidth={5} fill="none" strokeDasharray="12 10" pathLength={1000} strokeDashoffset={0} opacity={0.85} style={{ strokeDasharray: `${k * 1000} 1000` }} />}
                  <City id={c} k={pop(t, at + 0.35)} s={1.2} dy={c === "acre" ? 38 : -24} />
                  <Reticle x={x1} y={y1} k={pop(t, wn(23) + i * 0.08) * (1 - fade(t, cl(2) - 0.2, cl(2)))} r={34} />
                </g>
              );
            })}
            <g transform={`translate(${gx(...CITIES.alamut.ll)[0]} ${gx(...CITIES.alamut.ll)[1]})`}>
              <circle r={22} fill="#1a1410" stroke="#ffcc33" strokeWidth={5} />
              <path d="M -10 8 L -10 -6 L -4 -6 L -4 -12 L 4 -12 L 4 -6 L 10 -6 L 10 8 Z" fill="#ffcc33" />
              <Txt x={0} y={-36} s={34} fill="#ffcc33" stroke="#000" sw={7}>الموت</Txt>
            </g>
          </g>
          <Txt x={540} y={420} s={70} fill="#fff" stroke="#000" sw={11} o={fade(t, wn(18), wn(18) + 0.2)}>از قاهره تا نیشابور</Txt>
          <Stamp x={540} y={1380} k={pop(t, wn(24))} text="در امان نبود" s={64} rot={-6} />
          <Vignette o={0.35} />
        </g>
      )}
    </Stage>
  );
};

// ── S2 «سالِ ۴۷۱، نظام‌الملک، قدرتمندترین وزیرِ سلجوقی.» (Nahavand on the map)
const S2 = YearScene({ k: 2, idx: 0, yearW: 28, nameW: 29, city: "nahavand", chip: "۳۰ سال وزیرِ اعظم", chipW: 30 });

// ── S3 «یه فدایی در لباسِ درویش، شبِ رمضان، کنارِ کجاوه‌ش اومد، یه خنجر زد به قلبش و کُشتش.» — a Ramadan night in the
// camp near Nahavand: lanterns, a crescent; the vizier's litter is carried in on its poles by two bearers; a dervish in a
// patched cloak comes up beside it as if to ask for alms, then the dagger to the heart; the vizier slumps.
const S3: React.FC = () => {
  const t = useT();
  const a = cl(3), strike = wx(45) - 0.08, kill = wx(49);
  const lx = lerp(t, a, wx(40), 260, 600);
  const walking = t < wx(40) ? 1 : 0;
  const bearerY = FLOOR;
  const poleY = bearerY - 560 * 0.46;
  const dx = lerp(t, wx(37) - 0.3, wx(42), -260, lx - 300) + (t > strike - 0.25 && t < strike + 0.5 ? lerp(t, strike - 0.25, strike, 0, 40) : 0);
  const after = fade(t, strike + 0.1, kill + 0.3);
  const slump = lerp(t, kill - 0.1, kill + 0.5, 0, 1);
  return (
    <Stage>
      <g transform={`translate(${shake(t, strike, 0.45, 14) + shake(t, kill, 0.3, 8)} 0)`}>
        <Cam z={lerp(t, wx(42), kill, 1.0, 1.12)} cx={lx - 120} cy={1100}>
          <Sky top="#070a1c" bot="#28264a" id="s23c" />
          <NightSkyB id="s23c2" top="#070a1c" bot="#28264a" />
          <Crescent x={830} y={300} r={60} bg="#0a0d22" />
          <Mountains y={1050} far="#262844" mid="#1c1c30" />
          <rect x={-200} y={1040} width={W + 400} height={1000} fill="#3a3028" />
          <Tent x={140} y={1130} s={0.8} c="#c8bca0" lit={1} /><Tent x={950} y={1110} s={1.0} c="#bcb094" lit={1} /><Tent x={620} y={1080} s={0.55} c="#a89c84" lit={1} />
          {[[200, 760], [480, 700], [760, 740], [1000, 690]].map(([x, y], i) => <g key={i}><path d={`M ${x - 140} ${y - 60} Q ${x} ${y} ${x + 140} ${y - 60}`} stroke="#3a2a1a" strokeWidth={2} fill="none" /><Lantern x={x} y={y} t={t} s={0.8} /></g>)}
          {/* the litter and its bearers */}
          <g transform={`translate(0 ${walking ? Math.abs(Math.sin(t * 7)) * -6 : 0})`}>
            <At x={lx - 300} y={bearerY} h={560} rot={walking ? Math.sin(t * 7) * 2 : 0}><Guard seed={1} spear={false} blink={blinkAt(t, 1)} look={t > strike ? 1 : 0.3} mood={t > strike ? "scared" : "stern"} /></At>
            <Litter x={lx} y={poleY + 40} s={1.0} open={0.9}>
              <At x={0} y={10 + slump * 40} h={380} rot={t > strike ? lerp(t, strike, strike + 0.4, 0, 8) + slump * 18 : 0}><Nizam mood={t > strike - 0.2 ? "scared" : "neutral"} blink={slump > 0.6 ? 1 : t > strike ? 0 : blinkAt(t)} look={t > wx(40) ? -0.8 : 0} /></At>
            </Litter>
            <At x={lx + 300} y={bearerY} h={560} rot={walking ? Math.sin(t * 7 + 1) * 2 : 0}><Guard seed={2} spear={false} blink={blinkAt(t, 2)} look={t > strike ? -1 : -0.3} mood={t > strike ? "scared" : "stern"} /></At>
          </g>
          {/* the dervish */}
          <At x={dx} y={FLOOR + 10} h={620} flip rot={t > strike - 0.25 && t < strike + 0.5 ? 8 : t < wx(42) ? Math.sin(t * 7) * 2 : 0}><Fidai disguise mood="stern" wave={stab(t, strike, 0.6)} blink={blinkAt(t, 3)} /></At>
          {/* the wound over the heart */}
          {t > strike + 0.05 && <circle cx={lx + 16} cy={poleY + 40 - 150} r={lerp(t, strike, kill, 4, 16)} fill="#a8121a" opacity={0.9} />}
        </Cam>
        <rect width={W} height={H} fill="#4a0000" opacity={after * 0.45} />
        <Flash t={t} at={strike} d={0.3} color="#e2231a" />
      </g>
      <Badge x={540} y={200} k={pop(t, wx(38)) * (1 - fade(t, wx(43), wx(43) + 0.2))} text="شبِ رمضان" bg="#1a2a5a" fg="#fff" s={54} />
      <DateTag x={540} y={330} k={pop(t, wx(39)) * (1 - fade(t, wx(43), wx(43) + 0.2))} text="۱۰ رمضان، نزدیکِ نهاوند" />
      <Badge x={330} y={760} k={pop(t, wx(36)) * (1 - fade(t, wx(38) + 0.3, wx(38) + 0.5))} text="درویش" bg="#6a5038" s={46} rot={-4} />
      <Badge x={540} y={230} k={pop(t, wx(47))} text="خنجر به قلب" bg="#c4161c" s={56} rot={-3} />
      <MiniCard t={t} idx={0} k={pop(t, a + 0.1)} markAt={kill + 0.25} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S4 «سالِ ۴۸۵، پسرش فخرالملک، توی نیشابور.»
const S4 = YearScene({
  k: 4, idx: 1, yearW: 47, nameW: 49, city: "nishapur", chip: "وزیرِ سلطان سنجر", chipW: 50, zoom: 2.0,
  extra: (t) => <Portrait x={190} y={720} w={150} k={pop(t, wn(48) - 0.1) * (1 - fade(t, cl(5) - 1.5, cl(5) - 1.2))} rot={-6} bg={ROWS[0].bg} label="پدر" mark="tick" markK={1}>{ROWS[0].rig}</Portrait>,
});

// ── S5 «قاتل، خودش رو یه آدمِ مظلوم جا زد که شکایت داره؛ و وقتی وزیر خم شد تا حرفش رو بشنوه، خنجر خورد.» — the gate of the
// vizier's palace in Nishapur: a poor man kneels with a petition, weeping; the vizier bends down to hear him; the man
// rises with a dagger.
const S5: React.FC = () => {
  const t = useT();
  const a = cl(5), bend = wn(66), strike = wn(72) + 0.05;
  const rise = lerp(t, strike - 0.4, strike - 0.1, 0, 1);
  const lean = lerp(t, bend - 0.1, wn(68), 0, -14) * (1 - fade(t, strike + 0.1, strike + 0.4));
  return (
    <Stage>
      <g transform={`translate(${shake(t, strike, 0.45, 14)} 0)`}>
        <Cam z={lerp(t, a, strike, 1.0, 1.14)} cy={1150} cx={540}>
          <Sky top="#7ab0d8" bot="#f0dcb0" id="s23e" />
          <Sun x={180} y={300} r={70} />
          <DomeCity y={1100} c="#c8a47a" dome="#2a8a9a" s={0.8} x0={-40} />
          <Iwan x={540} y={FLOOR} s={0.95} />
          <rect x={-100} y={FLOOR} width={W + 200} height={600} fill="#b89a74" />
          {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${-100 + i * 180} ${FLOOR} L ${-200 + i * 220} ${FLOOR + 470}`} stroke="#9a7c58" strokeWidth={3} />)}
          <At x={940} y={FLOOR} h={640} flip><Guard seed={1} blink={blinkAt(t, 1)} look={t > strike ? -1 : 0} mood={t > strike ? "scared" : "stern"} /></At>
          <At x={650} y={FLOOR} h={720} rot={t > strike + 0.2 ? lerp(t, strike + 0.2, strike + 0.8, lean, 70) : lean}><FakhrMulk mood={t > strike - 0.15 ? "scared" : "neutral"} blink={t > strike ? 0 : blinkAt(t)} look={-0.9} talk={0} /></At>
          {/* the petitioner: kneeling (sunk, slumped), then up */}
          <defs><clipPath id="kn23"><rect x={-200} y={-200} width={1500} height={FLOOR + 230} /></clipPath></defs>
          <g clipPath="url(#kn23)"><At x={400} y={FLOOR + 200 * (1 - rise)} h={640} flip rot={t > strike - 0.2 && t < strike + 0.4 ? 10 : Math.sin(t * 5) * 1.5 * (1 - rise)}>
            <FidaiX kind="petitioner" mood={rise > 0.5 ? "stern" : "scared"} talk={t > wn(55) && t < wn(63) ? talkAt(t) : 0} dagger={rise > 0.3} wave={t > strike - 0.45 ? stab(t, strike) : 0.12} blink={blinkAt(t, 4)} look={0.5} />
          </At></g>
          {/* tears while he pleads */}
          {rise < 0.3 && t > wn(57) && [0, 1].map((i) => { const p = ((t * 1.3 + i * 0.5) % 1); return <path key={i} d={`M ${412 + i * 8} ${FLOOR + 210 - 640 * 0.6 + p * 50} q 5 9 0 14 q -5 -5 0 -14`} fill="#8ac8f0" opacity={1 - p} />; })}
        </Cam>
        <rect width={W} height={H} fill="#4a0000" opacity={fade(t, strike + 0.1, strike + 0.4) * 0.4} />
        <Flash t={t} at={strike} d={0.3} color="#e2231a" />
      </g>
      <Badge x={330} y={700} k={pop(t, wn(57)) * (1 - fade(t, wn(64), wn(64) + 0.2))} text="مظلوم‌نما" bg="#6a6050" s={50} rot={-5} />
      <Badge x={540} y={230} k={pop(t, wn(61)) * (1 - fade(t, wn(66), wn(66) + 0.2))} text="«شکایت دارم!»" bg="#f4efe2" fg={INK} s={56} />
      <MiniCard t={t} idx={1} k={pop(t, a + 0.1)} markAt={strike + 0.4} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S6 «سالِ ۵۰۹، خلیفه‌ی فاطمیِ مصر، توی قاهره.»
const S6 = YearScene({ k: 6, idx: 2, yearW: 75, nameW: 76, city: "cairo", chip: "۲۹ سال خلافت", chipW: 79, zoom: 2.0 });

// ── S7 «سرِ راهش به یه جزیره روی نیل، چند تا فدایی از کمین بیرون پریدن، و بهش حمله کردن و کشتنش.» — the Nile at Cairo:
// palms, feluccas, domes on the far bank. The caliph rides in on a white horse under his parasol, sitting astride in the
// saddle; the fida'is leap from the reeds; the horse rears, the daggers fall, the caliph drops from the saddle.
const S7: React.FC = () => {
  const t = useT();
  const a = cl(7), jump = wx(97) - 0.1, attack = wx(101), kill = wx(104);
  const hx = lerp(t, a, jump + 0.2, -300, 430);
  const gait = t < jump ? 1 : lerp(t, jump, jump + 0.45, 1, 0);
  const rear = t < attack - 0.2 ? 0 : t < kill ? lerp(t, attack - 0.2, attack + 0.2, 0, -14) : lerp(t, kill, kill + 0.4, -14, 0);
  const fallen = t > kill + 0.05;
  const fallK = lerp(t, kill + 0.05, kill + 0.55, 0, 1);
  const scared = t > jump + 0.2;
  const HS = 1.15;
  // a rider sitting astride: torso above the saddle, the near leg down the horse's flank to the stirrup
  const rider = (
    <g>
      <defs><clipPath id="rid23"><rect x={-500} y={-1000} width={1000} height={790} /></clipPath></defs>
      <g clipPath="url(#rid23)"><At x={-20} y={-100} h={450}><Amir parasol mood={scared ? "scared" : "neutral"} blink={blinkAt(t, 5)} look={scared ? 0.9 : 0.2} /></At></g>
      <path d="M 2 -224 C 34 -200 46 -168 36 -132 C 30 -112 24 -96 22 -82" stroke={INK} strokeWidth={42} fill="none" strokeLinecap="round" />
      <path d="M 2 -224 C 34 -200 46 -168 36 -132 C 30 -112 24 -96 22 -82" stroke="#f4f1ea" strokeWidth={34} fill="none" strokeLinecap="round" />
      <path d="M 8 -74 h 34 a 8 8 0 0 0 0 -16 h -26 Z" fill="#d8b048" stroke={INK} strokeWidth={3} />
      <path d="M -10 -232 L 30 -76" stroke="#5a3a1a" strokeWidth={3} />
      {/* reins from his hands to the bit */}
      <path d={`M 40 -300 Q 140 ${-250 + Math.sin(t * 9) * 4} 250 -262`} stroke="#5a2a14" strokeWidth={4} fill="none" />
    </g>
  );
  return (
    <Stage>
      <g transform={`translate(${shake(t, attack, 0.4, 10) + shake(t, kill, 0.45, 14)} 0)`}>
        <Cam z={lerp(t, jump, kill, 1.0, 1.12)} cx={hx + 60} cy={1150}>
          <Sky top="#5aa0d8" bot="#f4e2b8" id="s23g" />
          <Sun x={880} y={260} r={80} />
          <DomeCity y={900} c="#d8b890" dome="#c8a060" s={0.6} x0={-60} />
          <Water y0={900} y1={1180} t={t} c="#3a7aa8" />
          <Felucca x={lerp(t, a, cl(8), 160, 320)} y={1040} t={t} s={0.7} />
          <Felucca x={lerp(t, a, cl(8), 860, 780)} y={980} t={t + 1} s={0.45} />
          {/* the island across the water, and the plank bridge to it */}
          <ellipse cx={900} cy={1170} rx={340} ry={70} fill="#b8a070" stroke={INK} strokeWidth={4} />
          <Palm x={880} y={1160} s={0.7} t={t} /><Palm x={1010} y={1170} s={0.85} t={t} />
          <rect x={-200} y={1180} width={W + 400} height={800} fill="#d8b884" />
          {Array.from({ length: 10 }, (_, i) => <ellipse key={i} cx={-40 + i * 130} cy={1260 + (i % 3) * 70} rx={40} ry={8} fill="#c4a070" />)}
          <Palm x={60} y={1300} s={1.05} t={t} />
          {/* the reeds of the ambush (back row) */}
          {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M ${780 + i * 24} ${FLOOR + 20} Q ${788 + i * 24 + Math.sin(t * 2 + i) * 8} ${FLOOR - 160} ${776 + i * 24 + Math.sin(t * 2 + i) * 14} ${FLOOR - 260 - (i % 3) * 40}`} stroke={i % 2 ? "#5a7a3a" : "#7a9a4a"} strokeWidth={12} fill="none" strokeLinecap="round" />)}
          <defs><clipPath id="amb23"><rect x={-400} y={-400} width={2000} height={FLOOR + 400} /></clipPath></defs>
          <g clipPath="url(#amb23)">
          {/* the fida'is: three leap from the reeds, one runs in from behind */}
          {[0, 1, 2].map((i) => {
            const j = lin(t, jump + i * 0.1, jump + 0.5 + i * 0.1, 0, 1);
            const lunge = t > attack - 0.1 ? Math.abs(Math.sin((t - attack) * 7 + i)) * 30 : 0;
            const tx = [hx - 170, hx + 110, hx + 330][i];
            const x = 860 + i * 90 + (tx - 860 - i * 90) * j - lunge * (i === 0 ? -1 : 1);
            const y = FLOOR - 40 + 380 * (1 - j) - Math.sin(j * Math.PI) * 150;
            return <At key={i} flip={i === 0} x={x} y={y} h={600} rot={-8 * Math.sin(j * Math.PI) - (lunge > 10 ? 6 : 0)}><Fidai seed={i} mood="stern" wave={t > attack - 0.4 ? 0.35 + 0.6 * Math.abs(Math.sin((t - attack) * 7 + i)) : j > 0 ? 0.55 : 0.2} blink={blinkAt(t, i)} look={-0.8} /></At>;
          })}
          </g>
          <ellipse cx={hx + 10} cy={FLOOR + 6} rx={260} ry={20} fill="#000" opacity={0.18} />
          {/* the horse rears about its hind hooves */}
          <g transform={`rotate(${rear} ${hx - 90 * HS} ${FLOOR})`}>
            <Horse x={hx} y={FLOOR} s={HS} t={t} gait={gait} c="#f0ece4" mane="#c8c0b0" saddle="#2a7a3a">
              {!fallen ? rider : <g />}
            </Horse>
          </g>
          {/* the caliph falls from the saddle */}
          {fallen && <At x={hx - 20 * HS - fallK * 60} y={FLOOR - 120 * HS * (1 - fallK)} h={450 * HS} rot={-fallK * 82}><Amir mood="scared" blink={fallK > 0.8 ? 1 : 0} look={0.9} /></At>}
          {t > jump && <At x={lerp(t, jump, attack, -260, hx - 330)} y={FLOOR} h={600} flip rot={t < attack ? Math.sin(t * 9) * 4 : 6}><Fidai seed={1} mood="stern" wave={t > attack - 0.4 ? 0.35 + 0.6 * Math.abs(Math.sin((t - attack) * 7 + 2)) : 0.5} blink={blinkAt(t, 4)} look={0.8} /></At>}
          {/* the reeds (front row) */}
          {Array.from({ length: 16 }, (_, i) => <path key={`f${i}`} d={`M ${790 + i * 24} ${FLOOR + 40} Q ${800 + i * 24} ${FLOOR - 60} ${790 + i * 24 + Math.sin(t * 2 + i) * 10} ${FLOOR - 140 - (i % 4) * 20}`} stroke="#4a6a2e" strokeWidth={14} fill="none" strokeLinecap="round" />)}
        </Cam>
        <rect width={W} height={H} fill="#4a0000" opacity={fade(t, attack, kill + 0.3) * 0.42} />
        <Flash t={t} at={attack} d={0.2} color="#e2231a" />
        <Flash t={t} at={kill} d={0.3} color="#e2231a" />
      </g>
      <Badge x={540} y={220} k={pop(t, wx(89)) * (1 - fade(t, wx(94), wx(94) + 0.2))} text="جزیره‌ی روضه، رودِ نیل" bg="#1a4a7a" fg="#fff" s={50} />
      <Stamp x={520} y={330} k={pop(t, wx(96)) * (1 - fade(t, wx(101), wx(101) + 0.2))} text="کمین!" s={80} rot={-8} />
      <Badge x={520} y={230} k={pop(t, wx(101))} text="حمله با خنجر" bg="#c4161c" s={56} rot={-3} />
      <MiniCard t={t} idx={2} k={pop(t, a + 0.1)} markAt={kill + 0.3} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// ── S8 «سالِ ۵۱۴، خلیفه‌ی عباسی، نزدیکِ مراغه.»
const S8 = YearScene({ k: 8, idx: 3, yearW: 96, nameW: 97, city: "maragheh", chip: "خلیفه‌ی بغداد", chipW: 99, zoom: 2.2 });

// ── S9 «اسیرِ سلطانِ سلجوقی بود؛ فدایی‌ها ریختن توی چادرش، و با چندین ضربه کشتنش.» — night in the Seljuk camp: the
// captive caliph's tent glows; we watch the shadow play on its wall — the caliph and a guard; then many shadows burst
// in, the arms rise and fall, and the tent turns red.
const S9: React.FC = () => {
  const t = useT();
  const a = cl(9), rush = wn(105), blows = wn(111), kill = wn(113);
  const red = fade(t, kill, kill + 0.5);
  const sil = (i: number) => {
    const from = i % 2 ? 1 : -1;
    const k = lerp(t, rush + i * 0.12, wn(108) + i * 0.08, 0, 1);
    return { x: from * (520 - 300 * k) + from * i * 25, k };
  };
  return (
    <Stage>
      <g transform={`translate(${shake(t, blows, 0.4, 8) + shake(t, wn(112), 0.4, 8)} 0)`}>
        <NightSkyB id="s23i" top="#05060f" bot="#1e1a30" />
        <Moon x={170} y={260} r={50} />
        <Mountains y={1080} far="#22243a" mid="#1a1a2a" />
        <rect x={-100} y={1060} width={W + 200} height={900} fill="#2a2420" />
        <Tent x={110} y={1160} s={0.7} c="#5a5448" /><Tent x={990} y={1150} s={0.8} c="#5a5448" />
        <Banner x={150} y={1450} t={t} c="#1e1c22" c2="#d8b048" h={420} />
        <BigTent x={540} y={1450} s={1.05} glow={1 - red * 0.5} red={red}>
          {/* inside, as shadows: the captive caliph and his guard, then the fida'is */}
          <At x={30} y={0} h={520} rot={t > kill ? lerp(t, kill, kill + 0.6, 0, -70) : 0}><Mustarshid captive /></At>
          <At x={-260} y={0} h={540} rot={t > rush ? lerp(t, rush + 0.2, rush + 0.6, 0, -80) : 0}><Guard spear /></At>
          {[0, 1, 2, 3].map((i) => { const s = sil(i); return s.k > 0 ? <At key={i} x={s.x} y={0} h={520} flip={i % 2 === 0}><Fidai dagger wave={t > blows - 0.3 ? 0.4 + 0.5 * Math.abs(Math.sin((t - blows) * 9 + i)) : 0.3} /></At> : null; })}
        </BigTent>
        <Lantern x={900} y={900} t={t} s={0.9} />
        <rect width={W} height={H} fill="#3a0000" opacity={red * 0.3} />
        {[blows, wn(112), kill].map((at, i) => <Flash key={i} t={t} at={at} d={0.15} color="#e2231a" />)}
      </g>
      <Badge x={540} y={220} k={pop(t, wn(101)) * (1 - fade(t, wn(105), wn(105) + 0.2))} text="اسیرِ سلطان مسعودِ سلجوقی" bg="#1a1410" fg="#ffcc33" s={48} />
      <Badge x={540} y={220} k={pop(t, wn(111))} text="بیش از ۲۰ ضربه" bg="#c4161c" s={56} rot={-3} />
      <MiniCard t={t} idx={3} k={pop(t, a + 0.1)} markAt={kill + 0.4} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S10 «سالِ ۵۵۵، صلاح‌الدین ایوبی، معروف‌ترین فرمانده‌ی مسلمون‌ها.»
const S10 = YearScene({
  k: 10, idx: 4, yearW: 115, nameW: 116, city: "azaz", chip: "فاتحِ اورشلیم", chipW: 118, zoom: 2.0,
  extra: (t) => <Badge x={540} y={1360} k={pop(t, wn(119)) * (1 - fade(t, cl(11) - 1.5, cl(11) - 1.2))} text="محاصره‌ی اعزاز" bg="#6a4a2a" s={40} />,
});

// ── S11 «یه فدایی در لباسِ سرباز، خنجر رو به سرش زد؛ ولی کلاهِ آهنیش جونشو نجات داد.» — Saladin's camp before Azaz:
// yellow banners; a soldier of his own army walks up, and brings the dagger down on his head — it rings off the steel cap
// hidden under the turban. The camera pushes in on the cap; the strike is crossed off.
const S11: React.FC = () => {
  const t = useT();
  const a = cl(11), strike = wn(130) - 0.05;
  const sx = lerp(t, a, wn(126) - 0.1, -240, 380);
  const clang = lin(t, strike, strike + 0.6, 0, 1);
  const zoom = lerp(t, wn(131), wn(133), 1, 1.75);
  const headY = FLOOR - 760 * (766 - 120) / 800;
  return (
    <Stage>
      <g transform={`translate(${shake(t, strike, 0.4, 16)} 0)`}>
        <Cam z={zoom} cx={640} cy={headY + 60}>
          <Sky top="#8ab8e0" bot="#f4dcb0" id="s23k" />
          <Sun x={180} y={280} r={70} />
          <Desert y={1080} />
          <rect x={-100} y={1080} width={W + 200} height={900} fill="#d8b884" />
          <Tent x={150} y={1150} s={0.8} c="#e8d8b0" /><Tent x={420} y={1110} s={0.55} c="#e0d0a8" /><Tent x={990} y={1150} s={0.9} c="#e8d8b0" />
          <Banner x={860} y={1450} t={t} c="#f0c830" c2="#c89a18" h={520} />
          <Banner x={260} y={1300} t={t + 1} c="#f0c830" c2="#c89a18" h={420} />
          <At x={640} y={FLOOR} h={760} rot={t > strike ? lerp(t, strike, strike + 0.2, 0, 5) - lerp(t, strike + 0.2, strike + 0.6, 0, 5) : 0}>
            <Saladin mood={t > strike && t < strike + 0.8 ? "scared" : "stern"} blink={blinkAt(t, 2)} look={t > wn(124) ? -0.8 : 0} wave={t > wn(134) ? 0.3 : 0} />
          </At>
          <At x={sx} y={FLOOR} h={720} flip rot={t < wn(126) - 0.1 ? Math.sin(t * 7) * 2 : t > strike + 0.7 ? lerp(t, strike + 0.7, strike + 1.2, 0, -40) : 6}>
            <FidaiX kind="soldier" dagger={t > wn(125)} mood="stern" wave={t > wn(126) - 0.5 ? stab(t, strike, 0.5) : 0.1} blink={blinkAt(t, 1)} look={0.6} />
          </At>
          <Sparks x={640} y={headY + 20} k={clang} s={1.2} />
        </Cam>
        <Flash t={t} at={strike} d={0.2} color="#fff6c0" />
      </g>
      <Badge x={330} y={680} k={pop(t, wn(124)) * (1 - fade(t, wn(126), wn(126) + 0.2))} text="لباسِ سربازِ خودی" bg="#6a4a2a" s={44} rot={-4} />
      <Clang x={760} y={520} k={lin(t, strike, strike + 1.2, 0, 1.6)} text="دینگ!" />
      <Badge x={450} y={300} k={pop(t, wn(132))} text="کلاهِ آهنی زیرِ عمامه" bg="#3a3e46" fg="#fff" s={54} />
      <MiniCard t={t} idx={4} k={pop(t, a + 0.1)} markAt={wn(135)} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S12 «سالِ ۵۷۱، کنراد، پادشاهِ تازه‌ی اورشلیم، توی شهرِ صور.»
const S12 = YearScene({ k: 12, idx: 5, yearW: 138, nameW: 139, city: "tyre", chip: "چند روز بعد از انتخابش", chipW: 141, zoom: 2.4 });

// ── S13 «دو تا فدایی ماه‌ها لباسِ راهب پوشیده بودن، و حتی غسل تعمید گرفته بودن.» — inside a church in Tyre: two monks pray
// by the font, the months flip by; then the water of baptism is poured over their heads.
const S13: React.FC = () => {
  const t = useT();
  const a = cl(13), bap = wn(156);
  const month = Math.min(6, Math.floor(lin(t, wn(149), wn(153), 1, 6.99)));
  return (
    <Stage>
      <Cam z={lerp(t, a, cl(14), 1.0, 1.08)} cy={1100}>
        <Church t={t} />
        <Font x={540} y={FLOOR} s={1.1} />
        <At x={330} y={FLOOR} h={700} rot={Math.sin(t * 1.5) * 1}><FidaiX kind="monk" seed={0} mood="neutral" blink={t > bap ? 1 : blinkAt(t, 1)} look={0.4} /></At>
        <At x={760} y={FLOOR} h={690} rot={Math.sin(t * 1.5 + 1) * 1}><FidaiX kind="monk" seed={1} mood="neutral" blink={t > bap + 0.4 ? 1 : blinkAt(t, 3)} look={-0.4} /></At>
        {/* a hand with a jug pours the water */}
        {t > bap - 0.5 && (() => {
          const tx = t < wn(158) ? 330 : 760;
          const k = fade(t, bap - 0.5, bap - 0.1);
          return <g transform={`translate(0 ${(1 - k) * -500})`}>
            <path d={`M ${tx + 260} 420 C ${tx + 200} 560 ${tx + 120} 640 ${tx + 60} 700`} stroke="#e8dcc8" strokeWidth={46} fill="none" strokeLinecap="round" />
            <Jug x={tx + 40} y={700} pour={lerp(t, bap - 0.1, bap + 0.2, 0, 1)} t={t} />
          </g>;
        })()}
      </Cam>
      {/* the months go by */}
      <g transform="translate(540 260)" opacity={fade(t, wn(149) - 0.1, wn(149) + 0.1) * (1 - fade(t, wn(155), wn(155) + 0.2))}>
        <rect x={-170} y={-90} width={340} height={190} rx={14} fill="#f4efe2" stroke={INK} strokeWidth={6} />
        <rect x={-170} y={-90} width={340} height={54} rx={14} fill="#c4161c" stroke={INK} strokeWidth={6} />
        {[-110, 110].map((d) => <rect key={d} x={d - 8} y={-112} width={16} height={44} rx={6} fill="#3a3a3a" />)}
        <Txt x={0} y={68} s={84}>{`ماهِ ${fa(month)}`}</Txt>
      </g>
      <Badge x={540} y={260} k={pop(t, wn(156))} text="غسلِ تعمید" bg="#2a5aa8" fg="#fff" s={60} />
      <Badge x={540} y={420} k={pop(t, wn(146)) * (1 - fade(t, wn(149) - 0.2, wn(149)))} text="۲ فدایی" bg="#c4161c" s={56} />
      <MiniCard t={t} idx={5} k={pop(t, a + 0.1)} markAt={999} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S14 «یکی‌شون یه نامه داد دستش؛ و تا نامه رو باز کرد، اون یکی خنجر زد.» — a street of Tyre at dusk: Conrad walks home;
// one monk steps up with a letter; Conrad stops and opens it; the other monk comes from behind with the dagger.
const S14: React.FC = () => {
  const t = useT();
  const a = cl(14), give = wn(163), open = wn(169), strike = wn(174) - 0.05;
  const cx = lerp(t, a, give - 0.1, 980, 600);
  const m2 = lerp(t, open - 0.4, strike - 0.25, 1180, 800);
  return (
    <Stage>
      <g transform={`translate(${shake(t, strike, 0.45, 14)} 0)`}>
        <Cam z={lerp(t, open, strike, 1.0, 1.12)} cy={1100} cx={600}>
          <CrusaderStreet t={t} dusk={1} />
          <Banner x={180} y={420} t={t} c="#f4f1ea" cross h={200} />
          <Banner x={900} y={420} t={t + 1} c="#f4f1ea" c2="#c4161c" h={200} />
          {/* Conrad */}
          <At x={cx} y={FLOOR - (t < give - 0.1 ? Math.abs(Math.sin(t * 7)) * 10 : 0)} h={760} rot={t > strike ? fallRot(t, strike + 0.25, -1, 0.6) : t < give - 0.1 ? Math.sin(t * 7) * 2 : 0}>
            <Conrad letter={t > give + 0.1} mood={t > strike - 0.1 ? "scared" : "neutral"} blink={t > strike ? 0 : blinkAt(t, 1)} look={t > open ? -0.2 : -0.7} wave={t > open - 0.2 && t < strike ? 0.25 : 0} />
          </At>
          {/* the monk with the letter */}
          <At x={330} y={FLOOR} h={720} flip rot={Math.sin(t * 2) * 1}><FidaiX kind="monk" seed={0} mood={t > strike ? "stern" : "neutral"} blink={blinkAt(t, 2)} look={0.6} wave={t > give - 0.4 && t < give + 0.2 ? 0.3 : 0} /></At>
          {t > give - 0.4 && t < give + 0.15 && <Note x={lerp(t, give - 0.4, give + 0.1, 420, 560)} y={1050} w={80} h={56} k={1} rot={-8} />}
          {/* the second monk, from behind */}
          <At x={m2} y={FLOOR} h={720} rot={t < strike - 0.25 ? Math.sin(t * 7) * 2 : t < strike + 0.4 ? -8 : 0}><FidaiX kind="monk" seed={1} dagger={t > open} mood="stern" blink={blinkAt(t, 4)} look={-0.7} wave={t > strike - 0.5 ? stab(t, strike) : 0.15} /></At>
        </Cam>
        <rect width={W} height={H} fill="#4a0000" opacity={fade(t, strike + 0.1, strike + 0.4) * 0.4} />
        <Flash t={t} at={strike} d={0.3} color="#e2231a" />
      </g>
      <Badge x={540} y={230} k={pop(t, wn(162)) * (1 - fade(t, wn(166), wn(166) + 0.2))} text="یک نامه" bg="#efe0b8" fg={INK} s={56} />
      <MiniCard t={t} idx={5} k={pop(t, a + 0.1)} markAt={strike + 0.35} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S15 «سالِ ۶۵۱، شاهزاده ادواردِ انگلیسی، توی عکا.»
const S15 = YearScene({ k: 15, idx: 6, yearW: 176, nameW: 178, city: "acre", chip: "بعدها پادشاهِ انگلیس", chipW: 179, zoom: 2.4 });

// ── S16 «قاتل با یه خنجرِ زهرآلود به دستش زد؛ شاهزاده خودش قاتل رو کشت، و به زور زنده موند.» — Edward's chamber in Acre:
// a messenger kneels with letters, draws a green-dripping dagger and strikes the prince's arm; Edward pulls his own knife
// from his belt and kills him; then, pale and bandaged, he lives.
const S16: React.FC = () => {
  const t = useT();
  const a = cl(16), draw = wn(185), strike = wn(189) - 0.05, kill = wn(194) - 0.05, live = wn(197);
  const pale = fade(t, live - 0.2, live + 0.4);
  // Edward: the hand goes to the belt at «شاهزاده», draws the knife at «خودش», raises it and drives it down at «کشت»
  const grab = wn(191) - 0.05;
  const ew = t < grab ? lerp(t, wn(190), grab, 0, 0.06) : t < kill - 0.15 ? lerp(t, grab + 0.05, kill - 0.2, 0.06, 0.9) : t < kill + 0.6 ? lerp(t, kill - 0.15, kill + 0.05, 0.9, 0.4) : lerp(t, kill + 0.6, kill + 1.0, 0.4, 0.05);
  const erot = t > strike && t < strike + 0.4 ? -5 : t > live ? -3 : 0;
  return (
    <Stage>
      <g transform={`translate(${shake(t, strike, 0.4, 12) + shake(t, kill, 0.4, 14)} 0)`}>
        <Cam z={lerp(t, a, strike, 1.0, 1.1)} cy={1050}>
          <StoneWall c="#6a5a48" />
          <path d="M 420 360 V 800 H 660 V 360 A 120 120 0 0 0 420 360 Z" fill="#3a8ab0" stroke="#3a2e24" strokeWidth={18} />
          <rect x={420} y={640} width={240} height={160} fill="#2a6a90" />
          {Array.from({ length: 4 }, (_, i) => <path key={i} d={`M ${((i * 70 + t * 30) % 220) + 430} ${680 + i * 26} q 12 -6 24 0`} stroke="#e8f4ff" strokeWidth={3} fill="none" />)}
          <Banner x={140} y={1100} t={t} c="#c4161c" c2="#d8b048" h={460} />
          <rect x={-100} y={FLOOR} width={W + 200} height={600} fill="#7a6248" />
          <path d={`M 200 ${FLOOR + 30} H 880 L 960 ${FLOOR + 200} H 120 Z`} fill="#8a1a20" opacity={0.8} />
          <At x={660} y={FLOOR} h={760} rot={erot}>
            <Edward mood={t > strike - 0.2 && t < kill ? "scared" : "stern"} wounded={t > strike} sword blink={blinkAt(t, 2)} look={t < kill + 0.5 ? -0.8 : 0} wave={ew} />
          </At>
          {/* his own knife: in its sheath at the belt, drawn into the hand, raised and driven down */}
          <g transform={`rotate(${erot} 660 ${FLOOR})`}>
            {t < grab && <g transform="translate(600 1262) rotate(200) scale(0.42)"><Khanjar x={0} y={0} /></g>}
            {t >= grab && <g transform={`rotate(${ew * 150} 576 1163) translate(561 1300) rotate(${t < kill ? 180 : 200}) scale(0.5)`}><Khanjar x={0} y={0} glint={fade(t, grab, grab + 0.15) * (1 - fade(t, grab + 0.3, grab + 0.5))} /></g>}
            <rect x={586} y={1238} width={30} height={64} rx={8} fill="#4a2a14" stroke={INK} strokeWidth={3} transform="rotate(20 600 1262)" />
          </g>
          {/* the assassin */}
          <At x={400} y={FLOOR + (t < draw ? 90 : lerp(t, draw, draw + 0.3, 90, 0))} h={700} flip rot={t > kill ? fallRot(t, kill, -1) : t > strike - 0.2 && t < strike + 0.4 ? 10 : 0}>
            <FidaiX kind="petitioner" dagger={t > draw - 0.1} mood={t > kill ? "scared" : "stern"} blink={t > kill + 0.3 ? 1 : blinkAt(t, 3)} look={0.6} wave={t > draw - 0.2 ? stab(t, strike, 0.5) : 0.1} />
          </At>
          {t > draw && t < kill + 0.2 && <Poison x={t < strike ? 300 + 400 * 0 + 120 : 560} y={t < strike ? 860 : 980} t={t} k={1 - fade(t, kill, kill + 0.2)} />}
        </Cam>
        <rect width={W} height={H} fill="#0a3a0a" opacity={fade(t, strike, strike + 0.3) * 0.25 * (1 - pale)} />
        <rect width={W} height={H} fill="#ffffff" opacity={pale * 0.12} />
        <Flash t={t} at={strike} d={0.3} color="#5ae04a" />
        <Flash t={t} at={kill} d={0.25} color="#e2231a" />
      </g>
      <Badge x={540} y={230} k={pop(t, wn(186)) * (1 - fade(t, wn(190), wn(190) + 0.2))} text="خنجرِ زهرآلود" bg="#1e6a14" fg="#fff" s={58} />
      <Badge x={540} y={230} k={pop(t, wn(197))} text="ماه‌ها بیمار ماند" bg="#3a3e46" fg="#fff" s={52} />
      <MiniCard t={t} idx={6} k={pop(t, a + 0.1)} markAt={wn(198)} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S17 «نزدیکِ دو قرن، وزیر و خلیفه و پادشاه، شب‌ها با ترس می‌خوابیدن.» — three bedrooms, stacked: a vizier, a caliph, a
// king, each lying awake; the shadow of a dagger passes across each wall.
const Sleeper: React.FC<{ y: number; k: number; t: number; awake: number; label: string; tint: string; children: React.ReactElement<{ height?: number }>; seed: number }> = ({ y, k, t, awake, label, tint, children, seed }) => k > 0 ? (
  <g transform={`translate(${(1 - k) * (seed % 2 ? 1200 : -1200)} ${y})`}>
    <defs><clipPath id={`sl${seed}`}><rect x={40} y={0} width={1000} height={400} rx={18} /></clipPath></defs>
    <g clipPath={`url(#sl${seed})`}>
      <rect x={40} y={0} width={1000} height={400} fill={tint} />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${40 + i * 90} 0 V 400`} stroke="#000" strokeWidth={2} opacity={0.1} />)}
      <path d="M 820 60 V 220 H 960 V 60 Q 890 0 820 60 Z" fill="#0c1430" stroke="#2a2018" strokeWidth={8} />
      <circle cx={910} cy={100} r={22} fill="#f4eecc" />
      <rect x={40} y={330} width={1000} height={80} fill="#2a1e1e" />
      <g transform="translate(470 360) scale(0.62)"><Bed x={0} y={0} /><Pillow x={-300} y={-150} /></g>
      <At x={700} y={300} h={360} rot={-90}>{React.cloneElement(children, { blink: awake > 0.5 ? 0 : 1, mood: awake > 0.5 ? "scared" : "neutral", look: awake > 0.5 ? Math.sin(t * 3 + seed) : 0 } as object)}</At>
      <g transform="translate(470 320) scale(0.62)"><Quilt x={250} y={0} /></g>
      {/* the dagger's shadow on the wall */}
      <g transform={`translate(${lin(t, 0, 1, 0, 0) + 200 + ((t * 120 + seed * 200) % 900)} 130) rotate(-30) scale(0.6)`} opacity={0.4 * awake}><Shadow><Khanjar x={0} y={0} /></Shadow></g>
      <rect x={40} y={0} width={1000} height={400} fill="#000" opacity={0.25} />
    </g>
    <rect x={40} y={0} width={1000} height={400} rx={18} fill="none" stroke="#d8b048" strokeWidth={6} />
    <g transform="translate(130 50)"><rect x={-80} y={-34} width={160} height={60} rx={10} fill="#1a1410" stroke="#d8b048" strokeWidth={3} /><Txt x={0} y={12} s={40} fill="#ffcc33">{label}</Txt></g>
  </g>
) : null;
const S17: React.FC = () => {
  const t = useT();
  const fear = wn(208);
  const aw = fade(t, fear, fear + 0.4);
  return (
    <Stage>
      <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#0a0a14" />
      <Sleeper y={210} k={lerp(t, wn(203) - 0.25, wn(203) + 0.15, 0, 1)} t={t} awake={aw} label="وزیر" tint="#2a2440" seed={0}><Nizam /></Sleeper>
      <Sleeper y={640} k={lerp(t, wn(205) - 0.25, wn(205) + 0.15, 0, 1)} t={t} awake={aw} label="خلیفه" tint="#24342e" seed={1}><Amir /></Sleeper>
      <Sleeper y={1070} k={lerp(t, wn(207) - 0.25, wn(207) + 0.15, 0, 1)} t={t} awake={aw} label="پادشاه" tint="#3a2424" seed={2}><Conrad /></Sleeper>
      <Badge x={540} y={140} k={pop(t, wn(201))} text={`نزدیکِ ${fa(200)} سال`} bg="#c4161c" s={56} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S18 «تا سالِ ۶۳۵، مغول‌ها رسیدن، و الموت رو گرفتن.» — the Mongol host in the valley under Alamut: Hulagu, the
// trebuchets throw; the castle is broken.
const S18: React.FC = () => {
  const t = useT();
  const a = cl(18), fire = wn(216), fall = wn(220);
  const ruin = lerp(t, fall - 0.2, fall + 0.6, 0, 0.85);
  const stone = lin(t, fire + 0.15, fire + 0.9, 0, 1);
  return (
    <Stage>
      <g transform={`translate(${shake(t, fire + 0.9, 0.4, 10) + shake(t, fall, 0.5, 14)} 0)`}>
        <Cam z={lerp(t, a, cl(19), 1.05, 1.0)} cy={1000}>
          <Sky top="#6a5a6a" bot="#e8a06a" id="s23s" />
          <Mountains y={1060} far="#7a6a7a" mid="#5a4a52" dusk={1} />
          <Alamut x={600} y={1000} s={0.72} ruin={ruin} t={t} banner />
          {ruin > 0.2 && <Smoke x={620} y={720} t={t} s={1.2} o={0.6} />}
          <rect x={-100} y={1000} width={W + 200} height={1000} fill="#7a6248" />
          {/* the stone in flight */}
          {stone > 0 && stone < 1 && <circle cx={240 + 360 * stone} cy={1130 - 520 * Math.sin(stone * Math.PI) - 220 * stone} r={18} fill="#6a6060" stroke={INK} strokeWidth={3} />}
          <Trebuchet x={240} y={1300} s={0.8} fire={lerp(t, fire - 0.1, fire + 0.3, 0, 1)} />
          {Array.from({ length: 7 }, (_, i) => (
            <At key={i} x={((i * 150 + lerp(t, a, cl(19), 0, 120)) % 1200) - 60} y={1340 + (i % 2) * 30} h={420} rot={Math.sin(t * 6 + i) * 2}><Mongol seed={i} bow={i % 2 === 0} blink={blinkAt(t, i)} /></At>
          ))}
          <Banner x={60} y={1340} t={t} c="#f4f1ea" c2="#1e1c22" h={520} />
          <At x={850} y={FLOOR + 40} h={880}><Hulagu mood="stern" blink={blinkAt(t, 2)} look={-0.7} /></At>
        </Cam>
      </g>
      <YearCard x={540} y={300} k={pop(t, wn(214) - 0.15)} text="۶۳۵" s={0.95} />
      <NameTag x={850} y={560} k={pop(t, wn(215))} text="هلاکوخان" />
      <Stamp x={520} y={600} k={pop(t, fall + 0.2)} text="پایانِ الموت" s={76} rot={-8} />
      <Vignette o={0.4} />
    </Stage>
  );
};
const NameTag: React.FC<{ x: number; y: number; k: number; text: string }> = ({ x, y, k, text }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-text.length * 18 - 30} y={-40} width={text.length * 36 + 60} height={76} rx={12} fill="#1a1410" stroke="#ffcc33" strokeWidth={4} />
    <Txt x={0} y={14} s={44} fill="#ffcc33">{text}</Txt>
  </g>
) : null;

// ── S19 «اگه جای حسن صباح بودی، اسمِ کی رو توی لیست می‌نوشتی؟» — Hasan's portrait, then the whole list by candlelight:
// five ticks, two crosses, and an empty row with a question mark, the quill waiting over it.
const S19: React.FC = () => {
  const t = useT();

  const hk = pop(t, wn(223) - 0.15) * (1 - fade(t, wn(225) + 0.1, wn(225) + 0.4));
  const lk = fade(t, wn(225), wn(226));
  return (
    <Stage>
      <StoneWall c="#2a221c" />
      <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#000" opacity={0.35} />
      <g opacity={lk} transform={`translate(0 ${(1 - lk) * 120})`}>
        <g transform={`translate(540 190) scale(0.7) translate(-540 0)`}>
          <HitList x={540} y={0} rows={ROWS} shown={7} marks={[1, 1, 1, 1, 1, 1, 1]} blankRow={fade(t, wn(226), wn(227))} quill={lin(t, wn(227), wn(231) + 0.4, 0, 0.8)} t={t} hi={-1} />
        </g>
        <Candle x={90} y={1440} t={t} s={1.4} />
        <Candle x={990} y={1440} t={t} s={1.4} />
      </g>
      <Portrait x={540} y={760} w={380} k={hk} bg="#8a7a6a" label="حسن صباح" sub="خداوندِ الموت">{<Hassan mood="stern" />}</Portrait>
      <Txt x={540} y={140} s={64} fill="#ffcc33" stroke="#000" sw={10} o={fade(t, wn(230), wn(231))}>نفرِ بعدی؟</Txt>
      <Vignette o={0.45} />
    </Stage>
  );
};

const SCENE_LIST: [number, React.FC][] = [
  [0, S0], [1, S1], [2, S2], [3, S3], [4, S4], [5, S5], [6, S6], [7, S7], [8, S8], [9, S9], [10, S10],
  [11, S11], [12, S12], [13, S13], [14, S14], [15, S15], [16, S16], [17, S17], [18, S18], [19, S19],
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
const CHUNKS = mkChunks(WORDS);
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

export const V23: React.FC<{ withAudio: boolean }> = ({ withAudio }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => <Sequence key={i} from={fr(a)} durationInFrames={Math.max(1, fr(b) - fr(a))}><SceneStart.Provider value={fr(a) / FPS}><C /></SceneStart.Provider></Sequence>)}
    <Captions />
    {withAudio && <Audio src={staticFile("vo23/narration.mp3")} />}
  </AbsoluteFill>
);
// eslint-disable-next-line
export const _unused = { we, Shadow, Felucca };
