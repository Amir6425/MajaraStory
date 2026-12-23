import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { Citizen, Inspector, Jang, JongNam, KimIlSung, KimJongIl, KimJongUn, KSoldier, Pioneer } from "../characters/NKCast";
import { At, Cam, Counter, Crop, Flash, NameCard, Stage, Stamp, Txt, Vignette } from "../v17/Video";
import { Clouds, PhotoFrame } from "../v16/Video";
import { Fireworks } from "../v22/props";
import { AirportHall, Checkpoint, CoalCart, Computer, GiltFrame, MinePortal, Missile, Mourning, NKFlag, PeninsulaNight, Permit, Phone, Poster, Pyongyang, Radio, Room, Star, TestMountain, TV, VillageHouse, WonNotes, Window } from "./props";
import { AUDIO_LEN, LINES, NAR_END, WORDS } from "./words";

// Video 28 — «زندگی توی کره شمالی چجوریه؟». Not an Iranian subject: Gregorian years. Instagram cut (the ready follow
// end card and the MajaraStory watermark are added after the render). Narration: Peyman, house rhythm
// (tools/narration/build-nk.py), the sacrificial last line cut. One scene per narrated line, cut on the word
// (WORDS[i][0] = start of word i, LINES[k] = first word of line k). Caption band y 1490–1670 is kept clear; portraits
// and photos always show the whole head and shoulders (Crop / PhotoFrame), no character zoom-ins.

const W = 1080, H = 1920, FPS = 30;
const INK = "#1d1512";
const TAIL = 0.5;
export const V28_FRAMES = Math.round((AUDIO_LEN + TAIL) * FPS);
const fr = (t: number) => Math.min(V28_FRAMES, Math.round(t * FPS));
const wn = (i: number) => WORDS[i][0];
const cutN = (n: number) => (n === 0 ? 0 : Math.max(WORDS[n - 1][1] + 0.04, WORDS[n][0] - 0.03));
const cl = (k: number) => cutN(LINES[k]);
const T0 = V28_FRAMES / FPS;
const SceneStart = React.createContext(0);
const useT = () => React.useContext(SceneStart) + useCurrentFrame() / FPS;
const ease = Easing.bezier(0.45, 0, 0.25, 1);
const lin = (t: number, a: number, b: number, v0: number, v1: number) => interpolate(t, [a, Math.max(b, a + 0.01)], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
const lerp = (t: number, a: number, b: number, v0: number, v1: number) => interpolate(t, [a, Math.max(b, a + 0.01)], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
const pop = (t: number, a: number, d = 0.35) => interpolate(t, [a, a + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.back(1.8)) });
const fade = (t: number, a: number, b = a + 0.35) => lin(t, a, b, 0, 1);
const blinkAt = (t: number, seed = 0) => { const k = (t * 30 + seed * 37) % 110; return k < 5 ? 1 - Math.abs(k - 2.5) / 2.5 : 0; };
const talkAt = (t: number) => ((Math.sin(t * 19) + 1) / 2) * (0.6 + 0.4 * Math.sin(t * 7.3));
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const noHarakat = (s: string) => s.replace(/[ً-ْ]/g, "");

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
    <rect x={-text.length * 15 - 40} y={28} width={text.length * 30 + 80} height={10} fill="#c4161c" />
    <Txt x={0} y={10} s={50} fill="#ffcc33">{text}</Txt>
  </g>
) : null;
// an info card: a small heading and a line of detail (the extra facts on screen)
const Info: React.FC<{ x: number; y: number; k: number; head: string; body: string; w?: number }> = ({ x, y, k, head, body, w = 820 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k})`} opacity={Math.min(1, k * 1.5)}>
    <rect x={-w / 2} y={-70} width={w} height={150} rx={22} fill="#111" opacity={0.9} stroke="#c4161c" strokeWidth={5} />
    <rect x={w / 2 - 22} y={-70} width={22} height={150} rx={6} fill="#c4161c" />
    <Txt x={0} y={-14} s={40} fill="#ffcc33">{head}</Txt>
    <Txt x={0} y={46} s={32} fill="#fff">{body}</Txt>
  </g>
) : null;
const Defs: React.FC = () => (
  <defs>
    <filter id="v28blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="22" /></filter>
    <filter id="v28soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" /></filter>
    <filter id="v28glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40" /></filter>
  </defs>
);
const Glow: React.FC<{ x: number; y: number; r: number; c: string; o?: number }> = ({ x, y, r, c, o = 0.5 }) => <circle cx={x} cy={y} r={r} fill={c} opacity={o} filter="url(#v28glow)" />;
const Rays: React.FC<{ x: number; y: number; t: number; c?: string; o?: number; n?: number }> = ({ x, y, t, c = "#e8402a", o = 0.5, n = 18 }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + t * 0.08; return <path key={i} d={`M ${x} ${y} L ${x + Math.cos(a) * 1800} ${y + Math.sin(a) * 1800} L ${x + Math.cos(a + Math.PI / n) * 1800} ${y + Math.sin(a + Math.PI / n) * 1800} Z`} fill={c} />; })}</g>
);
const Snow: React.FC<{ t: number; n?: number; o?: number }> = ({ t, n = 70, o = 0.85 }) => (
  <g>{Array.from({ length: n }, (_, i) => <circle key={i} cx={(rnd(i) * 1300 + Math.sin(t + i) * 30) % 1300 - 100} cy={(rnd(i + 5) * 1950 + t * (60 + rnd(i) * 50)) % 1950} r={3 + rnd(i + 2) * 4} fill="#fff" opacity={o} />)}</g>
);
const Dust: React.FC<{ t: number; x: number; y: number; w: number; h: number; o?: number }> = ({ t, x, y, w, h, o = 0.6 }) => (
  <g>{Array.from({ length: 40 }, (_, i) => <circle key={i} cx={x + rnd(i) * w + Math.sin(t * 0.8 + i) * 12} cy={y + ((rnd(i + 3) * h + t * 14) % h)} r={1.5 + rnd(i + 6) * 2.5} fill="#fff6d8" opacity={o * (0.4 + 0.6 * Math.abs(Math.sin(t + i)))} />)}</g>
);
const ground = (y: number, c: string) => <rect x={-400} y={y} width={1880} height={1400} fill={c} />;
// a marching column: soldiers in step (a shared bob), moving across
const March: React.FC<{ t: number; n: number; x0: number; y: number; h: number; gap: number; dx: number; female?: boolean; rifle?: boolean; seed?: number }> = ({ t, n, x0, y, h, gap, dx, female, rifle, seed = 0 }) => {
  const step = Math.abs(Math.sin(t * 6)) * h * 0.035;
  return <g>{Array.from({ length: n }, (_, i) => <At key={i} x={x0 + i * gap + dx} y={y - step} h={h} rot={Math.sin(t * 6) * 1.5}><KSoldier seed={i + seed} female={female} rifle={rifle} blink={blinkAt(t, i)} /></At>)}</g>;
};
// two leaders' portraits for the wall (head and shoulders)
const PortraitPair: React.FC<{ x: number; y: number; w: number; glow?: number; dust?: number }> = ({ x, y, w, glow = 0, dust = 0 }) => {
  const h = w * 1.25;
  return (
    <g transform={`translate(${x} ${y})`}>
      <g transform={`translate(${-w - 30} 0)`}><GiltFrame w={w} h={h} glow={glow}><rect width={w} height={h} fill="#e8d4b0" /><Crop x={0} y={0} w={w} h={h} vy={60} vh={600}><KimIlSung mood="smile" /></Crop></GiltFrame></g>
      <g transform="translate(30 0)"><GiltFrame w={w} h={h} glow={glow}><rect width={w} height={h} fill="#e8d4b0" /><Crop x={0} y={0} w={w} h={h} vy={60} vh={600}><KimJongIl mood="smile" /></Crop></GiltFrame></g>
      {dust > 0 && <g opacity={dust}>{Array.from({ length: 60 }, (_, i) => <circle key={i} cx={-w - 30 + rnd(i) * (2 * w + 60)} cy={rnd(i + 9) * h} r={2 + rnd(i + 3) * 3} fill="#8a7a5a" />)}<rect x={-w - 30} y={0} width={w} height={h} fill="#a09070" opacity={0.25} /><rect x={30} y={0} width={w} height={h} fill="#a09070" opacity={0.25} /></g>}
    </g>
  );
};

// ── hook title: the question, word by word at the top ─────────────────────────────────────────────────────────────
const HookTitle: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 200 }}>
      <div style={{ direction: "rtl", fontFamily: FONT_NUM, fontSize: 92, lineHeight: 1.15, textAlign: "center", WebkitTextStroke: "11px #000", paintOrder: "stroke fill", textShadow: "0 6px 0 rgba(0,0,0,0.35)" }}>
        {[[0, 1], [2, 3, 4]].map((ln, li) => (
          <div key={li}>
            {ln.map((i) => {
              const k = Math.min(1, Math.max(0, (t - wn(i) + 0.06) / 0.14));
              return <span key={i} style={{ color: i === 2 || i === 3 ? "#ffcc33" : "#fff", opacity: k, display: "inline-block", transform: `scale(${0.85 + 0.15 * k})` }}>{noHarakat(WORDS[i][2])}{"\u00a0"}</span>;
            })}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ── S0 «زندگی توی کره شمالی چجوریه؟» — Pyongyang in the morning: the Ryugyong pyramid and the Juche flame over the
// Taedong; a column of soldiers marching across Kim Il-sung Square, red posters, the flag; a slow push in.
const S0: React.FC = () => {
  const t = useT();
  const q = wn(4) - 0.05;
  return (
    <AbsoluteFill>
      <Stage>
        <Defs />
        <BG id="s0sky" stops={[[0, "#8ab4d8"], [0.6, "#e8dcc8"], [1, "#f0e4d0"]]} />
        <Clouds t={t} y={420} color="#fff" o={0.6} speed={14} />
        <Cam z={lin(t, 0, cl(1), 1.0, 1.08)} cx={540} cy={1150}>
          <Pyongyang y={1080} t={t} />
          {ground(1250, "#c8c0b0")}
          {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${-300 + i * 240} 1250 L ${-600 + i * 300} 1950`} stroke="#b4ac9c" strokeWidth={4} />)}
          <Poster x={-60} y={1030} w={220} h={160} kind={0} />
          <Poster x={900} y={1030} w={220} h={160} kind={2} />
          <g transform="translate(160 760)"><path d="M 0 0 V 500" stroke="#c8c8c0" strokeWidth={8} /><g transform="translate(4 6)"><NKFlag w={200} t={t} /></g></g>
          <March t={t} n={6} x0={-260} y={1560} h={430} gap={190} dx={lin(t, 0, cl(1), 0, 220)} rifle />
        </Cam>
        <g transform={`translate(540 1080) scale(${pop(t, q, 0.5)})`} opacity={pop(t, q, 0.5)}>
          <circle r={120} fill="#111" opacity={0.75} stroke="#ffcc33" strokeWidth={8} /><Txt x={0} y={58} s={180} fill="#ffcc33">؟</Txt>
        </g>
        <Vignette o={0.45} />
      </Stage>
      <HookTitle />
    </AbsoluteFill>
  );
};

// ── S1 «اونجا، سرنوشتت قبل از به دنیا اومدنت نوشته شده.» — a maternity ward: a newborn in a cot; above, a Party file
// drops open with the family's record (the grandfather's photograph, head and shoulders) and a red stamp slams down.
const Baby: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M -200 0 H 200 V 120 H -200 Z" fill="#e8e0d0" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M ${-190 + i * 38} -120 V 0`} stroke="#c8b898" strokeWidth={8} />)}
    <path d="M -200 -120 H 200" stroke="#a88a5a" strokeWidth={12} />
    <ellipse cx={0} cy={-20} rx={150} ry={60} fill="#f4c8d0" stroke={INK} strokeWidth={4} />
    <circle cx={-90} cy={-40} r={46} fill="#f6d8bc" stroke={INK} strokeWidth={4} />
    <path d="M -110 -44 q 8 -6 14 0 M -84 -44 q 8 -6 14 0" stroke={INK} strokeWidth={3} fill="none" />
    <path d="M -96 -22 q 6 4 12 0" stroke={INK} strokeWidth={3} fill="none" />
    <circle cx={-118} cy={-30} r={8} fill="#f0a0a0" opacity={0.5} /><circle cx={-62} cy={-30} r={8} fill="#f0a0a0" opacity={0.5} />
    <path d={`M -40 -60 C 0 ${-90 + Math.sin(t * 2) * 4} 100 -80 140 -30`} stroke="#e8a8b8" strokeWidth={8} fill="none" />
  </g>
);
const S1: React.FC = () => {
  const t = useT();
  const a = cl(1), b = cl(2), file = wn(7) - 0.1, stamp = wn(12) - 0.05;
  const open = lerp(t, file, file + 0.5, 0, 1);
  return (
    <Stage>
      <Defs />
      <BG id="s1bg" stops={[[0, "#dfe8e4"], [1, "#c8d4cc"]]} />
      <Cam z={lin(t, a, b, 1.0, 1.05)} cx={540} cy={1100}>
        <Window x={680} y={380} w={300} h={380} />
        <rect x={-200} y={1240} width={1480} height={800} fill="#a8b4ac" />
        <Baby x={540} y={1360} t={t} />
        <g transform={`translate(540 ${lerp(t, file - 0.2, file + 0.3, -400, 760)}) rotate(${lerp(t, file, file + 0.5, -8, -2)})`}>
          <rect x={-330} y={-230} width={660} height={460} rx={14} fill="#c8a868" stroke={INK} strokeWidth={6} />
          <g transform={`scale(1 ${0.2 + 0.8 * open})`}>
            <rect x={-310} y={-210} width={620} height={420} fill="#f4ecd4" stroke={INK} strokeWidth={4} />
            <rect x={-280} y={-180} width={180} height={230} fill="#c8c0b0" stroke={INK} strokeWidth={3} />
            <svg x={-280} y={-180} width={180} height={230} viewBox="0 0 180 230"><Crop x={0} y={0} w={180} h={230} vy={60} vh={600}><Citizen seed={1} mood="neutral" /></Crop><rect width={180} height={230} fill="#a08050" opacity={0.25} /></svg>
            <Txt x={-190} y={90} s={28} fill={INK}>پدربزرگ</Txt>
            {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M -60 ${-160 + i * 44} H 270`} stroke="#9a907a" strokeWidth={7} />)}
            <Txt x={110} y={180} s={34} fill="#5a3a22">پرونده‌ی خانوادگی</Txt>
          </g>
        </g>
        {t > stamp && <Stamp x={700} y={780} k={pop(t, stamp, 0.25)} text="ثبت شد" s={70} rot={-14} />}
      </Cam>
      <Flash t={t} at={stamp} d={0.12} color="#fff" />
      <Info x={540} y={330} k={pop(t, a + 0.2)} head="سونگبون" body="طبقه‌بندیِ مردم بر اساسِ خانواده" />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S2 «دولت همه رو سه دسته کرده: وفادار، مردد، و دشمن؛ بسته به این‌که پدربزرگت کی بوده.» — three lanes, green,
// yellow and red; people step forward and are pushed into a lane one by one; on «پدربزرگت» the grandfather's
// photograph decides it.
const S2: React.FC = () => {
  const t = useT();
  const a = cl(2), b = cl(3), cls = [wn(20), wn(21), wn(23)].map((x) => x - 0.1), gp = wn(27) - 0.1;
  const lanes = [{ x: 860, c: "#2a8a4a", n: "وفادار" }, { x: 540, c: "#d8a820", n: "مردد" }, { x: 220, c: "#c4161c", n: "دشمن" }];
  return (
    <Stage>
      <Defs />
      <BG id="s2bg" stops={[[0, "#2a2a30"], [1, "#4a4a52"]]} />
      <Cam z={lin(t, a, b, 1.0, 1.04)} cx={540} cy={1050}>
        {lanes.map((l, i) => (
          <g key={i} opacity={0.35 + 0.65 * fade(t, cls[i], cls[i] + 0.25)}>
            <path d={`M ${l.x - 140} 1450 L ${l.x - 110} 560 H ${l.x + 110} L ${l.x + 140} 1450 Z`} fill={l.c} opacity={0.3} />
            <rect x={l.x - 140} y={470} width={280} height={100} rx={16} fill={l.c} stroke={INK} strokeWidth={5} />
            <Txt x={l.x} y={538} s={52} fill="#fff">{l.n}</Txt>
          </g>
        ))}
        {lanes.map((l, i) => {
          const k = lerp(t, cls[i], cls[i] + 0.7, 0, 1);
          return [0, 1].map((j) => <At key={`${i}${j}`} x={540 + (l.x - 540) * k + (j ? 60 : -60) * k} y={1430 - k * 120 - j * 30} h={420 - k * 60} opacity={fade(t, cls[i] - 0.3, cls[i])}><Citizen seed={i * 2 + j} woman={j === 1} mood={i === 2 ? "scared" : i === 1 ? "neutral" : "smile"} blink={blinkAt(t, i + j)} /></At>);
        })}
      </Cam>
      <PhotoFrame x={540} y={1230} w={210} h={280} k={pop(t, gp)} rot={-5} label="پدربزرگ"><rect width={210} height={294} fill="#c8c0b0" /><Crop x={0} y={0} w={210} h={294} vy={60} vh={600}><Citizen seed={3} /></Crop></PhotoFrame>
      <Label x={540} y={330} k={pop(t, a + 0.1)} text="۳ طبقه، ۵۱ زیرگروه" s={46} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S3 «اگه خانواده‌ت وفادار باشه، شاید اجازه بدن توی پایتخت، پیونگ‌یانگ، زندگی کنی.» — sunny Pyongyang from the
// river promenade: the loyal family (father, mother, the boy in the red neckerchief) strolls; a pin on Pyongyang.
const S3: React.FC = () => {
  const t = useT();
  const a = cl(3), b = cl(4), py = wn(39) - 0.05;
  const walk = lin(t, a, b, 0, 1);
  return (
    <Stage>
      <Defs />
      <BG id="s3sky" stops={[[0, "#7ab0e0"], [0.7, "#e0e8ec"], [1, "#f0ece4"]]} />
      <Clouds t={t} y={360} color="#fff" o={0.8} speed={16} />
      <Cam z={lin(t, a, b, 1.0, 1.05)} cx={540} cy={1050}>
        <Pyongyang y={1000} t={t} />
        {ground(1180, "#d8d0c0")}
        <path d="M -400 1200 H 1480" stroke="#8a8478" strokeWidth={10} />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${-200 + i * 130} 1200 V 1150`} stroke="#8a8478" strokeWidth={6} />)}
        {[60, 1000].map((x, i) => <g key={i}><path d={`M ${x} 1450 V 1100`} stroke="#5a3a22" strokeWidth={16} /><circle cx={x} cy={1080} r={110} fill="#5a9a4a" stroke={INK} strokeWidth={4} /><circle cx={x - 50} cy={1040} r={70} fill="#6aaa5a" /></g>)}
        {[[0, false, 0], [1, true, 120]].map(([s, wmn, off]) => <At key={String(s)} x={300 + walk * 220 + Number(off)} y={1470 - Math.abs(Math.sin(t * 7 + Number(s))) * 8} h={520} rot={Math.sin(t * 7 + Number(s)) * 2}><Citizen seed={Number(s)} woman={Boolean(wmn)} mood="smile" blink={blinkAt(t, Number(s))} /></At>)}
        <At x={360 + walk * 220 + 60} y={1480 - Math.abs(Math.sin(t * 8)) * 10} h={330} rot={Math.sin(t * 8) * 3}><Pioneer mood="smile" blink={blinkAt(t, 5)} /></At>
      </Cam>
      <Label x={540} y={360} k={pop(t, py)} text="پیونگ‌یانگ" s={60} />
      <Info x={540} y={540} k={pop(t, py + 0.4)} head="ویترینِ کشور" body="فقط خانواده‌های وفادار حقِ سکونت دارن" />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S4 «اگه نه، باید بری روستاها و معدن‌ها؛ و برای رفتن به یه شهر دیگه هم، مجوز لازم داری.» — a grey mining valley:
// a miner pushes a loaded coal cart out of the adit; then a road checkpoint: a soldier reads the travel permit,
// stamps it, the barrier lifts.
const S4: React.FC = () => {
  const t = useT();
  const a = cl(4), b = cl(5), cut = wn(49) - 0.05, permit = wn(57) - 0.1;
  if (t < cut) {
    const k = lin(t, a, cut, 0, 1);
    return (
      <Stage>
        <Defs />
        <BG id="s4sky" stops={[[0, "#8a8e94"], [1, "#b4b0a8"]]} />
        <Cam z={lin(t, a, cut, 1.0, 1.06)} cx={540} cy={1050}>
          <VillageHouse x={140} y={820} s={0.6} c="#c8c0b0" /><VillageHouse x={940} y={840} s={0.55} c="#bcb4a4" />
          <MinePortal x={540} y={1060} s={1.2} />
          {ground(1060, "#5a524a")}
          <path d="M 470 1060 L 60 1950 M 610 1060 L 1020 1950" stroke="#8a8a8a" strokeWidth={10} />
          {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${470 - i * 46} ${1060 + i * 100} H ${610 + i * 46}`} stroke="#4a3a2a" strokeWidth={12} />)}
          <CoalCart x={540} y={1150 + k * 240} s={0.7 + k * 0.6} t={t} />
          <At x={540} y={1150 + k * 240 - 20} h={(0.7 + k * 0.6) * 380} opacity={0.95}><Citizen seed={2} worker mood="neutral" blink={blinkAt(t, 2)} /></At>
          <Dust t={t} x={0} y={600} w={1080} h={900} o={0.4} />
        </Cam>
        <Label x={540} y={360} k={pop(t, wn(46) - 0.05)} text="روستاها و معدن‌ها" bg="#3a3a3a" fg="#fff" s={50} />
        <Vignette o={0.55} />
      </Stage>
    );
  }
  const arm = lerp(t, permit + 0.5, permit + 1.1, 0, 1);
  return (
    <Stage>
      <Defs />
      <BG id="s4sky2" stops={[[0, "#9aa4ac"], [1, "#c8c4b8"]]} />
      <Cam z={lin(t, cut, b, 1.0, 1.04)} cx={540} cy={1050}>
        <path d="M -400 1000 L 200 760 L 520 900 L 900 720 L 1480 960 V 1100 H -400 Z" fill="#7a8a6a" />
        {ground(1050, "#8a8478")}
        <path d="M 300 1050 L -200 1950 M 780 1050 L 1280 1950" stroke="#e8e4d0" strokeWidth={8} strokeDasharray="40 30" />
        <Checkpoint x={180} y={1320} arm={arm} />
        <At x={760} y={1460} h={500}><Citizen seed={0} mood="scared" blink={blinkAt(t, 1)} look={-0.4} /></At>
        <At x={470} y={1460} h={520}><KSoldier seed={1} blink={blinkAt(t, 3)} look={0.4} /></At>
      </Cam>
      <Permit x={540} y={560} s={1.1} rot={-4} stamp={pop(t, permit + 0.2, 0.25)} />
      <Info x={540} y={830} k={pop(t, permit + 0.6)} head="سفر بینِ شهرها" body="بدونِ مجوزِ رسمی ممنوعه" />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S5 «توی هر خونه، عکس دو رهبر قبلی به دیوار آویزونه.» — a modest apartment: the family eats at a low table on the
// floor; the camera tilts up the wall to the two leaders' portraits hung side by side at the top, nothing else beside.
const LowTable: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-260} y={-40} width={520} height={30} rx={10} fill="#8a5a32" stroke={INK} strokeWidth={4} />
    <path d="M -230 -10 V 40 M 230 -10 V 40" stroke="#6a4020" strokeWidth={14} />
    {[-140, 0, 140].map((bx) => <g key={bx}><ellipse cx={bx} cy={-46} rx={46} ry={14} fill="#f4f0e4" stroke={INK} strokeWidth={3} /><ellipse cx={bx} cy={-52} rx={34} ry={8} fill="#f8f8f4" /></g>)}
    <path d="M 70 -56 l 30 -30 M 80 -56 l 30 -30" stroke="#c9a040" strokeWidth={3} />
  </g>
);
const S5: React.FC = () => {
  const t = useT();
  const a = cl(5), b = cl(6), pic = wn(63) - 0.1;
  const tilt = lerp(t, pic - 0.3, pic + 0.8, 1250, 760);
  return (
    <Stage>
      <Defs />
      <Cam z={lerp(t, a, b, 1.0, 1.06)} cx={540} cy={tilt}>
        <Room />
        <Window x={120} y={640} w={260} h={320} />
        <PortraitPair x={540} y={330} w={230} glow={fade(t, pic, pic + 0.4)} />
        <LowTable x={540} y={1440} />
        <At x={300} y={1520} h={430}><Citizen seed={0} mood="neutral" blink={blinkAt(t, 1)} look={0.3} /></At>
        <At x={780} y={1520} h={410}><Citizen seed={1} woman mood="neutral" blink={blinkAt(t, 4)} look={-0.3} /></At>
        <At x={540} y={1560} h={300}><Pioneer seed={1} girl mood="neutral" blink={blinkAt(t, 7)} /></At>
      </Cam>
      <Label x={540} y={300} k={pop(t, wn(68) - 0.05)} text="بالاترین نقطه‌ی دیوار" s={44} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S6 «باید هر روز تمیزش کنی؛ و اگه خاک بگیره، ممکنه جونتو از دست بدی.» — the mother on a stool wipes the glass with
// a special cloth, stroke by stroke; on «خاک» the dust settles; then the inspector's torch from the doorway.
const S6: React.FC = () => {
  const t = useT();
  const a = cl(6), b = cl(7), dust = wn(77) - 0.1, risk = wn(79) - 0.1;
  const wipe = Math.sin(t * 7);
  return (
    <Stage>
      <Defs />
      <Cam z={lin(t, a, b, 1.0, 1.05)} cx={540} cy={900}>
        <Room />
        <PortraitPair x={540} y={540} w={230} dust={t > dust && t < risk + 0.3 ? fade(t, dust, dust + 0.4) : 0} />
        {/* the stool and the woman reaching up with the cloth */}
        <rect x={500} y={1170} width={200} height={30} fill="#8a5a32" stroke={INK} strokeWidth={4} />
        <path d="M 520 1200 V 1520 M 680 1200 V 1520 M 520 1380 H 680" stroke="#6a4020" strokeWidth={12} />
        <At x={600} y={1180} h={600}><Citizen seed={1} woman wave={0.95} mood={t > risk ? "scared" : "neutral"} blink={blinkAt(t, 2)} look={-0.2} /></At>
        <g transform={`translate(${400 + wipe * 60} ${820 + Math.cos(t * 7) * 18})`}><path d="M -40 -20 C -20 -40 30 -34 44 -10 C 50 14 20 30 -10 26 C -40 22 -56 0 -40 -20 Z" fill="#f4f0e4" stroke={INK} strokeWidth={3} /></g>
        {t > risk && <g><path d={`M 1180 900 L 400 ${600 + Math.sin(t * 3) * 40} L 400 ${900 + Math.sin(t * 3) * 40} Z`} fill="#fff6c0" opacity={0.3} /><At x={1060} y={1500} h={560}><Inspector torch blink={blinkAt(t, 5)} look={-0.6} /></At></g>}
      </Cam>
      <Info x={540} y={300} k={pop(t, a + 0.2) * (1 - fade(t, risk - 0.2, risk))} head="هر روز" body="با پارچه‌ی مخصوص، فقط برای همین قاب‌ها" />
      {t > risk && <Stamp x={540} y={330} k={pop(t, risk, 0.25)} text="جرمِ سیاسی" s={64} rot={-8} />}
      <Vignette o={0.45 + 0.2 * fade(t, risk, risk + 0.4)} />
    </Stage>
  );
};

// ── S7 «اولین رهبر، کیم ایل سونگ بود.» — red rays, the young Kim Il-sung in his Mao suit, the flag behind.
const S7: React.FC = () => {
  const t = useT();
  const a = cl(7), b = cl(8), nm = wn(86) - 0.05;
  return (
    <Stage>
      <Defs />
      <BG id="s7bg" stops={[[0, "#8a0a14"], [1, "#4a0610"]]} />
      <Rays x={540} y={900} t={t} c="#b01a24" o={0.6} />
      <Cam z={lin(t, a, b, 1.0, 1.06)} cx={540} cy={1000}>
        <g transform="translate(250 520)"><NKFlag w={580} t={t} /></g>
        <At x={540} y={1500} h={900}><KimIlSung old={false} mood="neutral" blink={blinkAt(t, 1)} wave={Math.max(0, Math.sin((t - a) * 2)) * 0.5} /></At>
      </Cam>
      <NameCard x={540} y={360} k={pop(t, nm)} name="کیم ایل سونگ" sub="بنیان‌گذار؛ رهبر از ۱۹۴۸ تا ۱۹۹۴" />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S8 «مجسمه‌هاش توی هر شهری هست، عکسش توی هر خونه، و تولدش، بزرگ‌ترین جشن ساله.» — Mansudae Hill: the 22-metre
// bronze statue, people bow and lay flowers; then night: fireworks over the Juche Tower for his birthday.
const S8: React.FC = () => {
  const t = useT();
  const a = cl(8), b = cl(9), photo = wn(95) - 0.1, bday = wn(100) - 0.1;
  if (t < bday) {
    return (
      <Stage>
        <Defs />
        <BG id="s8sky" stops={[[0, "#7aa8d8"], [1, "#e8e0d0"]]} />
        <Cam z={lin(t, a, bday, 1.0, 1.05)} cx={540} cy={1000}>
          <rect x={-200} y={1080} width={1480} height={60} fill="#d8cfc0" stroke={INK} strokeWidth={4} />
          {/* the mosaic of Mount Paektu behind */}
          <rect x={-100} y={560} width={1280} height={520} fill="#6a8ab0" stroke={INK} strokeWidth={4} />
          <path d="M -100 1080 L 200 760 L 400 860 L 600 640 L 820 860 L 1180 700 V 1080 Z" fill="#e8e8f0" />
          <path d="M 400 860 L 600 640 L 820 860 Z" fill="#5a6a8a" opacity={0.4} />
          <At x={540} y={1110} h={760}><KimIlSung statue wave={0.55} /></At>
          {ground(1140, "#c8bca8")}
          {Array.from({ length: 6 }, (_, i) => { const bw = Math.max(0, Math.sin((t - a) * 2.2 - i * 0.25)); return <At key={i} x={120 + i * 170} y={1540} h={380}><Citizen seed={i} woman={i % 2 === 1} bow={bw} badge /></At>; })}
          {Array.from({ length: 5 }, (_, i) => <g key={i} transform={`translate(${380 + i * 80} 1100)`}>{[0, 1, 2].map((k) => <circle key={k} cx={k * 14 - 14} cy={-k * 4} r={12} fill={["#e83a5a", "#f4d060", "#fff"][k]} stroke={INK} strokeWidth={2} />)}</g>)}
        </Cam>
        <PhotoFrame x={840} y={500} w={200} h={260} k={pop(t, photo)} rot={6} label="در هر خانه"><rect width={200} height={280} fill="#e8d4b0" /><Crop x={0} y={0} w={200} h={280} vy={60} vh={600}><KimIlSung mood="smile" /></Crop></PhotoFrame>
        <Info x={420} y={330} k={pop(t, a + 0.1)} head="بیش از ۵۰۰ مجسمه" body="تعظیم و گل، اجباری" w={640} />
        <Vignette o={0.45} />
      </Stage>
    );
  }
  return (
    <Stage>
      <Defs />
      <BG id="s8n" stops={[[0, "#060818"], [1, "#1a1a3a"]]} />
      <Fireworks t={t} bursts={[[240, 520, bday + 0.1, "#ff4a4a"], [800, 460, bday + 0.4, "#ffd24a"], [540, 640, bday + 0.8, "#ffffff"], [180, 360, bday + 1.2, "#4a8aff"], [900, 640, bday + 1.5, "#ff4a4a"]]} />
      <Cam z={lin(t, bday, b, 1.0, 1.04)} cx={540} cy={1100}>
        <Pyongyang y={1200} t={t} lit={1} />
      </Cam>
      <DateTag x={540} y={330} k={pop(t, bday + 0.1)} text="۱۵ آوریل: روزِ خورشید" />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S9 «بعدش قدرت رسید به پسرش، کیم جونگ ایل.» — 1994: the father's portrait in a black ribbon; the son steps forward.
const S9: React.FC = () => {
  const t = useT();
  const a = cl(9), b = cl(10), son = wn(109) - 0.05;
  return (
    <Stage>
      <Defs />
      <BG id="s9bg" stops={[[0, "#2a2a30"], [1, "#4a4048"]]} />
      <Cam z={lin(t, a, b, 1.0, 1.05)} cx={540} cy={1000}>
        <g transform={`translate(${lerp(t, a, son, 390, 120)} 460) scale(${lerp(t, a, son, 1, 0.7)})`}><Mourning w={300} h={380}><rect width={300} height={380} fill="#d8d0c0" /><Crop x={0} y={0} w={300} h={380} vy={60} vh={600}><KimIlSung mood="neutral" /></Crop></Mourning></g>
        <g transform={`translate(${lerp(t, son - 0.9, son + 0.3, 700, 0)} 0)`}>
          <Glow x={700} y={1100} r={260} c="#ffd27a" o={0.3} />
          <At x={700} y={1500 - (t < son + 0.3 ? Math.abs(Math.sin(t * 7)) * 10 : 0)} h={820} rot={t < son + 0.3 ? Math.sin(t * 7) * 2 : 0}><KimJongIl mood="neutral" blink={blinkAt(t, 2)} /></At>
        </g>
      </Cam>
      <DateTag x={540} y={330} k={pop(t, a + 0.1)} text="۱۹۹۴" />
      <NameCard x={540} y={1360} k={pop(t, son)} name="کیم جونگ ایل" sub="پسر؛ رهبر از ۱۹۹۴ تا ۲۰۱۱" />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S10 «همون سال‌ها قحطی اومد؛ و صدها هزار نفر از گرسنگی مُردن.» — a brown, dry village; a line of thin people at a
// shut ration window; a close bowl with a few grains; the counter.
const S10: React.FC = () => {
  const t = useT();
  const a = cl(10), b = cl(11), num = wn(117) - 0.1;
  return (
    <Stage>
      <Defs />
      <BG id="s10sky" stops={[[0, "#a89878"], [1, "#d8c8a0"]]} />
      <Cam z={lin(t, a, b, 1.0, 1.05)} cx={540} cy={1050}>
        <path d="M -400 1000 L 100 820 L 400 900 L 800 780 L 1480 960 V 1100 H -400 Z" fill="#9a8a6a" />
        {[-20, 360].map((x, i) => <VillageHouse key={i} x={x + 150} y={1080} s={0.7} c="#bcae90" />)}
        {/* the ration centre, shutter down */}
        <g transform="translate(860 1080)"><rect x={-170} y={-300} width={340} height={300} fill="#a89880" stroke={INK} strokeWidth={5} /><rect x={-120} y={-220} width={240} height={140} fill="#6a6a64" stroke={INK} strokeWidth={4} />{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M -120 ${-200 + i * 22} H 120`} stroke="#4a4a44" strokeWidth={4} />)}<rect x={-90} y={-290} width={180} height={50} fill="#c4161c" /></g>
        {ground(1080, "#a8987a")}
        {Array.from({ length: 5 }, (_, i) => <At key={i} x={680 - i * 150} y={1460 + (i % 2) * 20} h={460 - i * 10}><Citizen seed={i} woman={i % 2 === 1} mood="scared" blink={blinkAt(t, i)} badge={false} /></At>)}
        <Dust t={t} x={0} y={700} w={1080} h={900} o={0.5} />
      </Cam>
      <g transform={`translate(540 640) scale(${pop(t, a + 0.3)})`}>
        <ellipse cx={0} cy={0} rx={190} ry={60} fill="#f4f0e4" stroke={INK} strokeWidth={6} />
        <path d="M -190 0 C -170 130 170 130 190 0" fill="#e8e4d8" stroke={INK} strokeWidth={6} />
        <ellipse cx={0} cy={0} rx={160} ry={44} fill="#d8d4c8" />
        {Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={-40 + i * 16} cy={6 + (i % 2) * 6} rx={5} ry={3} fill="#fff" />)}
      </g>
      <DateTag x={540} y={330} k={pop(t, a + 0.1)} text="دهه‌ی ۱۹۹۰" />
      <Counter x={540} y={1340} k={pop(t, num)} value="صدها هزار" label="قربانیِ قحطی" />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S11 «ولی اون پول کشور رو، خرج یه چیز دیگه کرد: بمب اتم.» — won notes stream out of the state's sack, over the
// hungry, into a hangar where a missile rises on its launcher; on «بمب اتم» the radiation sign glows.
const S11: React.FC = () => {
  const t = useT();
  const a = cl(11), b = cl(12), bomb = wn(133) - 0.1;
  const up = lerp(t, a + 0.6, bomb, 0, 1);
  return (
    <Stage>
      <Defs />
      <BG id="s11bg" stops={[[0, "#1a1e24"], [1, "#3a3e44"]]} />
      <Cam z={lin(t, a, b, 1.0, 1.05)} cx={540} cy={1050}>
        {/* the hangar */}
        <path d="M -200 1300 V 700 C -200 420 1280 420 1280 700 V 1300 Z" fill="#2a2e34" stroke={INK} strokeWidth={6} />
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${-180 + i * 150} 1300 V ${640 - Math.sin((i / 9) * Math.PI) * 180}`} stroke="#3a3e44" strokeWidth={10} />)}
        {Array.from({ length: 4 }, (_, i) => <g key={i}><path d={`M ${140 + i * 260} 420 V 560`} stroke="#5a5a5a" strokeWidth={4} /><path d={`M ${100 + i * 260} 560 H ${180 + i * 260} L ${160 + i * 260} 580 H ${120 + i * 260} Z`} fill="#c8c0a0" /><path d={`M ${140 + i * 260} 580 L ${40 + i * 260} 1300 H ${240 + i * 260} Z`} fill="#fff6d0" opacity={0.08} /></g>)}
        {ground(1300, "#4a4e54")}
        <Missile x={600} y={1300} s={0.9} up={up} />
        {Array.from({ length: 14 }, (_, i) => { const k = ((t - a) * 0.7 + i / 14) % 1; return <WonNotes key={i} x={-100 + k * 900 + rnd(i) * 80} y={500 + Math.sin(k * Math.PI) * -160 + rnd(i + 3) * 200 + k * 300} s={0.7} rot={k * 400 + i * 30} />; })}
      </Cam>
      {t > bomb && <g transform={`translate(540 520) scale(${pop(t, bomb, 0.4)})`}>
        <Glow x={0} y={0} r={240} c="#ffd24a" o={0.5} />
        <circle r={170} fill="#ffd24a" stroke={INK} strokeWidth={8} />
        {[0, 1, 2].map((i) => <path key={i} transform={`rotate(${i * 120 - 90})`} d="M 30 -17 L 150 -87 A 173 173 0 0 1 150 87 L 30 17 A 35 35 0 0 0 30 -17 Z" fill="#1a1a1a" />)}
        <circle r={24} fill="#1a1a1a" />
      </g>}
      <Info x={540} y={330} k={pop(t, a + 0.2) * (1 - fade(t, bomb - 0.2, bomb))} head="سیاستِ «اول ارتش»" body="بودجه به جای غذا، خرجِ موشک و اتم" />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S12 «سال ۲۰۰۶، کره شمالی اولین آزمایش اتمیش رو انجام داد.» — Mount Mantap, Punggye-ri: the ground jumps, the
// slopes shed rock, a seismograph needle goes wild.
const S12: React.FC = () => {
  const t = useT();
  const a = cl(12), b = cl(13), boom = wn(143) - 0.1;
  const sh = t > boom ? Math.max(0, 1 - (t - boom) / 1.6) : 0;
  return (
    <Stage>
      <Defs />
      <BG id="s12sky" stops={[[0, "#8a9aa8"], [1, "#c8ccc8"]]} />
      <Cam z={lin(t, a, b, 1.0, 1.05)} cx={540} cy={1000} dx={Math.sin(t * 60) * 18 * sh} dy={Math.cos(t * 53) * 12 * sh}>
        <TestMountain x={540} y={1200} s={1.2} shake={sh} />
        {ground(1200, "#5a6a4a")}
        {t > boom && Array.from({ length: 10 }, (_, i) => { const k = Math.min(1, (t - boom) * 0.9); return <circle key={i} cx={340 + i * 50 + k * (i - 5) * 30} cy={700 + k * 400 + i * 20} r={14 + rnd(i) * 14} fill="#7a7a6a" stroke={INK} strokeWidth={3} opacity={1 - k * 0.4} />; })}
        {t > boom && <circle cx={540} cy={1180} r={200 * Math.min(1, (t - boom) * 1.5)} fill="#d8ccb0" opacity={0.5 * sh} filter="url(#v28blur)" />}
      </Cam>
      {/* the seismograph */}
      <g transform="translate(540 1300)">
        <rect x={-380} y={-110} width={760} height={220} rx={14} fill="#f4f0e4" stroke={INK} strokeWidth={6} />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M -360 ${-80 + i * 32} H 360`} stroke="#d8c8c0" strokeWidth={2} />)}
        <path d={Array.from({ length: 140 }, (_, i) => { const x = -360 + i * 5.15, tt = t - (140 - i) * 0.012; const amp = tt > boom ? 80 * Math.max(0, 1 - (tt - boom) / 1.8) : 3; return `${i ? "L" : "M"} ${x} ${Math.sin(i * 1.9 + t * 30) * amp * (0.5 + rnd(i) * 0.5)}`; }).join(" ")} stroke="#c4161c" strokeWidth={3} fill="none" />
        <Txt x={0} y={150} s={34} fill="#fff" stroke="#000" sw={6}>زلزله‌ی ۴.۳ ریشتری</Txt>
      </g>
      <DateTag x={540} y={330} k={pop(t, a + 0.1)} text="۹ اکتبر ۲۰۰۶" />
      <Label x={540} y={500} k={pop(t, boom)} text="پونگیه‌ری" bg="#c4161c" fg="#fff" s={46} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S13 «سال ۲۰۱۱، پسر هم مُرد؛ و نوه، کیم جونگ اون، با بیست و هفت سال سن، رهبر شد.» — December 2011, snow: crowds
// weep before the black-framed portrait; then the young grandson walks up to the front, the crowd behind him.
const S13: React.FC = () => {
  const t = useT();
  const a = cl(13), b = cl(14), gs = wn(157) - 0.1, age = wn(162) - 0.1;
  return (
    <Stage>
      <Defs />
      <BG id="s13sky" stops={[[0, "#7a8290"], [1, "#c8ccd0"]]} />
      <Cam z={lin(t, a, b, 1.0, 1.04)} cx={540} cy={1000}>
        {ground(1150, "#e8ecf0")}
        <g transform={`translate(${lerp(t, gs - 0.3, gs + 0.4, 390, 70)} 430) scale(${lerp(t, gs - 0.3, gs + 0.4, 1, 0.75)})`}><Mourning w={300} h={380}><rect width={300} height={380} fill="#d8d0c0" /><Crop x={0} y={0} w={300} h={380} vy={60} vh={600}><KimJongIl /></Crop></Mourning></g>
        {Array.from({ length: 7 }, (_, i) => { const sob = Math.abs(Math.sin(t * 5 + i)) * 10; return <At key={i} x={-20 + i * 180} y={1560 + sob * 0.3} h={420} rot={Math.sin(t * 4 + i) * 3} opacity={t > gs ? 0.6 : 1}><Citizen seed={i} woman={i % 2 === 0} mood="scared" wave={i % 3 === 0 ? 0.3 : 0} /></At>; })}
        {t > gs - 0.2 && <g opacity={fade(t, gs - 0.2, gs + 0.2)}><Glow x={700} y={1050} r={240} c="#fff" o={0.3} /><At x={lerp(t, gs - 0.2, gs + 0.8, 1100, 720)} y={1420 - Math.abs(Math.sin(t * 7)) * (t < gs + 0.8 ? 8 : 0)} h={720}><KimJongUn mood="neutral" blink={blinkAt(t, 3)} /></At></g>}
        {t < gs && Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${-10 + i * 180} ${1230 + ((t * 120 + i * 40) % 80)} q 4 10 0 16`} stroke="#9ad0f0" strokeWidth={5} fill="none" />)}
      </Cam>
      <Snow t={t} />
      <DateTag x={540} y={330} k={pop(t, a + 0.1) * (1 - fade(t, gs - 0.2, gs))} text="دسامبر ۲۰۱۱" />
      <NameCard x={540} y={330} k={pop(t, gs + 0.1)} name="کیم جونگ اون" sub="نوه؛ رهبرِ سوم" />
      <Counter x={540} y={1320} k={pop(t, age)} value="۲۷" label="سال سن" />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S14 «دو سال بعد، شوهرعمه‌ی خودش رو به جرم خیانت اعدام کرد.» — the uncle's photograph next to the nephew; on
// «خیانت» a red stamp; on «اعدام» the photo goes grey and is crossed out; the state TV still that erased him.
const S14: React.FC = () => {
  const t = useT();
  const a = cl(14), b = cl(15), trait = wn(177) - 0.1, ex = wn(178) - 0.05;
  const grey = fade(t, ex, ex + 0.4);
  return (
    <Stage>
      <Defs />
      <BG id="s14bg" stops={[[0, "#1a1418"], [1, "#2a2028"]]} />
      <Cam z={lin(t, a, b, 1.0, 1.04)} cx={540} cy={960}>
        <PhotoFrame x={540} y={880} w={420} h={560} k={1} label="جانگ سونگ تک">
          <rect width={420} height={588} fill="#bcc4c8" /><Crop x={0} y={0} w={420} h={588} vy={60} vh={600}><Jang mood="neutral" blink={blinkAt(t, 1)} /></Crop>
          <rect width={420} height={588} fill="#777" opacity={0.7 * grey} />
        </PhotoFrame>
        {t > ex && <path d={`M 290 520 L ${290 + 500 * fade(t, ex, ex + 0.3)} ${520 + 680 * fade(t, ex, ex + 0.3)} M 790 520 L ${790 - 500 * fade(t, ex + 0.15, ex + 0.45)} ${520 + 680 * fade(t, ex + 0.15, ex + 0.45)}`} stroke="#c4161c" strokeWidth={22} strokeLinecap="round" />}
      </Cam>
      <PhotoFrame x={850} y={360} w={160} h={210} k={pop(t, a + 0.2)} rot={6} label="برادرزاده"><rect width={160} height={224} fill="#c8c0b0" /><Crop x={0} y={0} w={160} h={224} vy={60} vh={600}><KimJongUn mood="stern" /></Crop></PhotoFrame>
      <DateTag x={300} y={330} k={pop(t, a + 0.1)} text="دسامبر ۲۰۱۳" />
      {t > trait && <Stamp x={540} y={1380} k={pop(t, trait, 0.25)} text="خیانت" s={80} rot={-10} />}
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S15 «و سال ۲۰۱۷، برادر ناتنیش، توی فرودگاه کوالالامپور، با سم کشته شد.» — klia2, a February morning: Kim Jong-nam
// walks to the check-in hall for his Macau flight; a woman comes from behind and smears his face (VX nerve agent);
// he stumbles, rubbing his eyes.
const S15: React.FC = () => {
  const t = useT();
  const a = cl(15), b = cl(16), apt = wn(189) - 0.1, poison = wn(192) - 0.2;
  const walk = lin(t, a, poison, 0, 1);
  const hit = t > poison;
  const sway = hit ? Math.sin((t - poison) * 4) * 8 * Math.min(1, (t - poison)) : 0;
  return (
    <Stage>
      <Defs />
      <Cam z={lin(t, a, b, 1.0, 1.05)} cx={540} cy={1000}>
        <AirportHall t={t} />
        {Array.from({ length: 4 }, (_, i) => <At key={i} x={-60 + i * 380 + ((t * 40 + i * 90) % 200)} y={1320} h={300} opacity={0.55}><Citizen seed={i + 4} woman={i % 2 === 0} badge={false} /></At>)}
        <At x={760 - walk * 180} y={1520 - (hit ? 0 : Math.abs(Math.sin(t * 7)) * 8)} h={600} rot={sway + (hit ? 0 : Math.sin(t * 7) * 2)}><JongNam mood={hit ? "scared" : "neutral"} blink={hit ? 1 : blinkAt(t, 2)} wave={hit ? 0.9 : 0} /></At>
        {/* the woman behind him, reaching for his face */}
        <At x={lerp(t, poison - 0.9, poison, 1200, 700 - walk * 180 + 120)} y={1530} h={560} opacity={t > poison - 0.9 ? 1 : 0}><Citizen seed={6} woman badge={false} wave={t > poison - 0.2 && t < poison + 0.5 ? 0.8 : 0} /></At>
      </Cam>
      <DateTag x={540} y={330} k={pop(t, a + 0.1)} text="۱۳ فوریه‌ی ۲۰۱۷" />
      <Label x={540} y={470} k={pop(t, apt)} text="فرودگاهِ کوالالامپور، مالزی" s={42} />
      <Info x={540} y={1360} k={pop(t, poison + 0.2)} head="گازِ اعصابِ VX" body="روی صورتش مالیدن؛ در ۲۰ دقیقه مُرد" />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S16 «رهبرها عوض شدن؛ ولی زندگی مردم، همون موند.» — three portraits lit one after another on a red wall; below
// them the same tired queue shuffles on in the same place.
const S16: React.FC = () => {
  const t = useT();
  const a = cl(16), b = cl(17), ppl = wn(199) - 0.1;
  const leaders = [<KimIlSung key={0} mood="smile" />, <KimJongIl key={1} mood="smile" />, <KimJongUn key={2} mood="smile" />];
  return (
    <Stage>
      <Defs />
      <BG id="s16bg" stops={[[0, "#6a1018"], [1, "#2a0810"]]} />
      <Cam z={lin(t, a, b, 1.0, 1.04)} cx={540} cy={1000}>
        {leaders.map((L, i) => {
          const on = pop(t, a + 0.1 + i * 0.45, 0.4);
          return <g key={i} transform={`translate(${70 + i * 330} ${520 - on * 30})`} opacity={0.3 + 0.7 * on}><GiltFrame w={280} h={350} glow={on}><rect width={280} height={350} fill="#e8d4b0" /><Crop x={0} y={0} w={280} h={350} vy={60} vh={600}>{L}</Crop></GiltFrame></g>;
        })}
        {ground(1180, "#3a3a3e")}
        {Array.from({ length: 6 }, (_, i) => <At key={i} x={1000 - i * 170 + Math.sin(t * 2 + i) * 6} y={1560} h={420} rot={Math.sin(t * 3 + i) * 1.5}><Citizen seed={i} woman={i % 2 === 1} mood="neutral" blink={blinkAt(t, i)} /></At>)}
      </Cam>
      <Label x={540} y={1380} k={pop(t, ppl)} text="مردم: همون صف، همون زندگی" bg="#111" fg="#fff" s={42} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S17 «تلویزیون و رادیو، فقط کانال‌های دولتی رو می‌گیرن.» — an evening living room: the CRT TV with the famous
// state announcer in a pink hanbok; the radio's dial fixed on the state station and sealed with a red Party seal.
const Anchor: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={300} height={220} fill="#3a6aa8" />
    <path d="M 0 160 H 300" stroke="#fff" strokeWidth={2} opacity={0.4} />
    <g transform="translate(150 230) scale(0.5)">
      <path d="M -170 0 C -170 -120 -110 -170 0 -170 C 110 -170 170 -120 170 0 Z" fill="#f08aa8" stroke={INK} strokeWidth={5} />
      <path d="M -40 -170 L 0 -110 L 40 -170" fill="#fff" stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={-250} r={80} fill="#efcaa4" stroke={INK} strokeWidth={5} />
      <path d="M -86 -240 C -96 -340 96 -340 86 -240 C 70 -300 -70 -300 -86 -240 Z" fill="#1a1716" stroke={INK} strokeWidth={4} />
      <circle cx={-28} cy={-252} r={6} fill={INK} /><circle cx={28} cy={-252} r={6} fill={INK} />
      <ellipse cx={0} cy={-212} rx={18} ry={6 + Math.abs(Math.sin(t * 18)) * 10} fill="#8a2a3a" />
    </g>
    <rect x={0} y={190} width={300} height={30} fill="#c4161c" />
    <rect x={10} y={197} width={180} height={16} fill="#fff" opacity={0.85} />
    {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M 0 ${i * 8 + ((t * 60) % 8)} H 300`} stroke="#000" strokeWidth={1} opacity={0.08} />)}
  </g>
);
const S17: React.FC = () => {
  const t = useT();
  const a = cl(17), b = cl(18), state = wn(208) - 0.1;
  return (
    <Stage>
      <Defs />
      <Cam z={lin(t, a, b, 1.0, 1.06)} cx={540} cy={960}>
        <Room night={1} />
        <PortraitPair x={540} y={260} w={180} />
        <TV x={180} y={760} s={1.25}><Anchor t={t} /></TV>
        <Glow x={360} y={900} r={320} c="#7ab0ff" o={0.25} />
        <Radio x={830} y={1360} s={1.1} sealed={pop(t, state)} />
        <At x={820} y={1520} h={380} opacity={0}><Citizen /></At>
      </Cam>
      <Info x={540} y={1360} k={pop(t, state)} head="۴ کانالِ دولتی" body="پیچِ رادیو جوش داده و پلمب می‌شه" />
      <Label x={540} y={640} k={pop(t, a + 0.15)} text="خبرِ رسمی، هر شب" s={46} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// ── S18 «موبایل هست؛ ولی نمی‌تونی به خارج زنگ بزنی.» — a hand holds a phone; the number of a relative abroad is dialled;
// a red screen: international calls blocked.
const S18: React.FC = () => {
  const t = useT();
  const a = cl(18), b = cl(19), dial = wn(213) - 0.1, block = wn(216) - 0.1;
  const digits = "+82 10 4471";
  const shown = Math.floor(lin(t, dial, block, 0, digits.length));
  return (
    <Stage>
      <Defs />
      <BG id="s18bg" stops={[[0, "#1a2030"], [1, "#2a3040"]]} />
      <Cam z={lin(t, a, b, 1.0, 1.04)} cx={540} cy={960}>
        <Glow x={540} y={900} r={300} c={t > block ? "#ff3a3a" : "#5a8aff"} o={0.3} />
        <Phone x={420} y={560} s={1.5} rot={-4}>
          <rect width={160} height={280} fill={t > block ? "#6a0a10" : "#0a1a2a"} />
          {t < block ? (
            <g><text x={80} y={60} textAnchor="middle" fontFamily="Oswald, sans-serif" fontSize={22} fill="#fff">{digits.slice(0, shown)}</text>
              {Array.from({ length: 12 }, (_, i) => <g key={i}><circle cx={35 + (i % 3) * 45} cy={110 + Math.floor(i / 3) * 42} r={16} fill="#2a3a4a" /><text x={35 + (i % 3) * 45} y={117 + Math.floor(i / 3) * 42} textAnchor="middle" fontFamily="Oswald, sans-serif" fontSize={18} fill="#fff">{"123456789*0#"[i]}</text></g>)}</g>
          ) : (
            <g><circle cx={80} cy={110} r={46} fill="none" stroke="#fff" strokeWidth={8} /><path d="M 48 78 L 112 142" stroke="#fff" strokeWidth={8} /><text x={80} y={200} textAnchor="middle" fontFamily={FONT_NUM} fontSize={22} fill="#fff">تماسِ خارجی</text><text x={80} y={232} textAnchor="middle" fontFamily={FONT_NUM} fontSize={22} fill="#fff">مسدوده</text></g>
          )}
        </Phone>
      </Cam>
      <Info x={540} y={330} k={pop(t, a + 0.15)} head="حدود ۷ میلیون خط" body="فقط شبکه‌ی داخلیِ کوریولینک" />
      {t > block && <Stamp x={540} y={1360} k={pop(t, block, 0.25)} text="ممنوع" s={80} rot={-10} />}
      <Vignette o={0.5} />
    </Stage>
  );
};

// ── S19 «اینترنتم یه شبکه‌ی داخلی دارن که دولت پرش کرده از اطلاعات خودش.» — a school computer room: the screen shows
// the intranet portal (Kwangmyong); the globe outside is cut off by a wall.
const S19: React.FC = () => {
  const t = useT();
  const a = cl(19), b = cl(20), wall = wn(221) - 0.1, own = wn(229) - 0.1;
  return (
    <Stage>
      <Defs />
      <BG id="s19bg" stops={[[0, "#d8e0dc"], [1, "#b8c4c0"]]} />
      <Cam z={lin(t, a, b, 1.0, 1.04)} cx={540} cy={1000}>
        <g transform={`translate(850 560) scale(${0.9})`} opacity={0.9}>
          <circle r={150} fill="#3a7ac8" stroke={INK} strokeWidth={6} />
          <path d="M -90 -60 C -40 -100 20 -80 40 -40 C 70 0 20 30 -20 20 C -60 50 -110 10 -90 -60 Z M 40 40 C 80 30 110 60 90 100 C 60 120 30 90 40 40 Z" fill="#5aa84a" />
          {t > wall && <g><rect x={-200} y={-200} width={400} height={400} fill="none" /><path d="M -170 -170 L 170 170" stroke="#c4161c" strokeWidth={24 * fade(t, wall, wall + 0.3)} strokeLinecap="round" /><circle r={170} fill="none" stroke="#c4161c" strokeWidth={22} opacity={fade(t, wall, wall + 0.3)} /></g>}
        </g>
        <Computer x={180} y={760} s={1.4}>
          <rect width={360} height={260} fill="#f4f0e4" />
          <rect width={360} height={46} fill="#c4161c" /><Star x={26} y={23} r={14} c="#f4d060" />
          <text x={200} y={32} textAnchor="middle" fontFamily={FONT_NUM} fontSize={24} fill="#fff">کوانگمیونگ</text>
          {Array.from({ length: 5 }, (_, i) => <g key={i}><rect x={16} y={60 + i * 38} width={80} height={28} fill="#d8c8a8" /><rect x={110} y={66 + i * 38} width={230 - (i % 3) * 40} height={14} fill="#8a8070" /></g>)}
          {t > own && <rect x={0} y={0} width={360} height={260} fill="#c4161c" opacity={0.12} />}
        </Computer>
        {ground(1460, "#8a6a4a")}
      </Cam>
      <Info x={540} y={330} k={pop(t, wall)} head="اینترنتِ جهانی" body="فقط برای چند هزار نفر از نخبه‌ها" />
      <Label x={540} y={1380} k={pop(t, own)} text="فقط سایت‌های دولتی" bg="#c4161c" fg="#fff" s={44} />
      <Vignette o={0.45} />
    </Stage>
  );
};

// ── S20 «دیدن یه سریال کره جنوبی، می‌تونه کارتو به اعدام بِکشونه.» — night, under a blanket: a teenager watches a
// smuggled South Korean drama on a small player (hearts on screen); the door bursts open, a torch beam, the inspector.
const S20: React.FC = () => {
  const t = useT();
  const a = cl(20), b = cl(21), raid = wn(236) - 0.1, ex = wn(239) - 0.1;
  const busted = t > raid;
  return (
    <Stage>
      <Defs />
      <BG id="s20bg" stops={[[0, "#06080e"], [1, "#10141e"]]} />
      <Cam z={lin(t, a, b, 1.0, 1.06)} cx={540} cy={1050}>
        <Room night={1} />
        <rect x={-200} y={-200} width={1480} height={2400} fill="#000" opacity={0.6} />
        {/* the door on the right, opening */}
        <g transform="translate(780 640)"><rect x={0} y={0} width={240} height={640} fill={busted ? "#e8d8a0" : "#1a1410"} /><rect x={0} y={0} width={240 * (1 - lin(t, raid, raid + 0.3, 0, 0.85))} height={640} fill="#3a2a1a" stroke={INK} strokeWidth={4} /></g>
        {busted && <path d={`M 890 820 L 200 ${1100 + Math.sin(t * 5) * 30} L 300 ${1500 + Math.sin(t * 5) * 30} Z`} fill="#fff6c0" opacity={0.35} />}
        {busted && <At x={900} y={1290} h={600} opacity={fade(t, raid, raid + 0.3)}><Inspector torch blink={blinkAt(t, 1)} look={-0.7} /></At>}
        {/* the teenager under the blanket, the player's glow on the face */}
        <At x={420} y={1500} h={560}><Pioneer seed={1} girl mood={busted ? "scared" : "smile"} blink={blinkAt(t, 3)} look={busted ? 0.8 : 0} /></At>
        <path d="M 150 1520 C 160 1200 300 1120 420 1120 C 560 1120 700 1220 700 1520 Z" fill="#5a4a7a" stroke={INK} strokeWidth={5} opacity={busted ? 0.4 : 0.95} />
        <g transform="translate(330 1260)">
          <rect x={0} y={0} width={180} height={120} rx={10} fill="#1a1a1a" stroke={INK} strokeWidth={4} />
          <rect x={10} y={10} width={160} height={100} fill="#f8c8d8" />
          <circle cx={60} cy={60} r={20} fill="#f2d2b0" /><circle cx={120} cy={60} r={20} fill="#f2d2b0" />
          {[0, 1, 2].map((i) => <path key={i} transform={`translate(${70 + i * 20} ${40 - ((t * 30 + i * 12) % 30)}) scale(0.5)`} d="M 0 10 C -20 -10 -10 -24 0 -10 C 10 -24 20 -10 0 10 Z" fill="#e83a5a" />)}
        </g>
        <Glow x={420} y={1320} r={200} c="#f8a8c8" o={busted ? 0.1 : 0.35} />
      </Cam>
      <Info x={540} y={330} k={pop(t, a + 0.15) * (1 - fade(t, ex - 0.2, ex))} head="فلش و DVD قاچاق از چین" body="سریالِ کره‌ی جنوبی، زیرِ پتو" />
      {t > ex && <Stamp x={540} y={330} k={pop(t, ex, 0.25)} text="مجازات: اعدام" s={64} rot={-8} />}
      <Label x={540} y={500} k={pop(t, ex + 0.3)} text="قانونِ ۲۰۲۰" bg="#c4161c" fg="#fff" s={44} />
      <Vignette o={0.6} />
    </Stage>
  );
};

// ── S21 «شب‌ها برق بیشتر شهرها قطع میشه.» — the satellite view at night: the South a field of light, the North black
// except a dot at Pyongyang; the camera drifts north.
const S21: React.FC = () => {
  const t = useT();
  const a = cl(21), b = cl(22);
  return (
    <Stage>
      <Defs />
      <Cam z={lerp(t, a, b, 1.15, 1.3)} cx={lerp(t, a, b, 520, 470)} cy={lerp(t, a, b, 900, 760)}>
        <g transform="translate(0 260)"><PeninsulaNight t={t} /></g>
      </Cam>
      <Label x={330} y={760} k={pop(t, a + 0.3)} text="کره شمالی" bg="#111" fg="#fff" s={40} />
      <Label x={780} y={1220} k={pop(t, a + 0.6)} text="کره جنوبی" bg="#111" fg="#ffcc33" s={40} />
      <Label x={540} y={330} k={pop(t, a + 0.1)} text="عکسِ ماهواره‌ای در شب" s={46} />
      <Vignette o={0.4} />
    </Stage>
  );
};

// ── S22 «مردها و زن‌ها سربازی اجباری می‌رن؛ خیلی بیشتر از هر جای دیگه‌ای تو دنیا.» — Kim Il-sung Square, a parade:
// rows of men, then a row of women soldiers, marching in step; the flags; the service lengths on screen.
const S22: React.FC = () => {
  const t = useT();
  const a = cl(22), wom = wn(249) - 0.1, more = wn(253) - 0.1;
  return (
    <Stage>
      <Defs />
      <BG id="s22sky" stops={[[0, "#8ab4d8"], [1, "#e8e0d0"]]} />
      <Cam z={lin(t, a, T0, 1.0, 1.06)} cx={540} cy={1050}>
        <Pyongyang y={980} t={t} river={false} />
        {ground(980, "#c8c0b0")}
        {Array.from({ length: 6 }, (_, i) => <g key={i} transform={`translate(${-60 + i * 230} 760)`}><path d="M 0 0 V 260" stroke="#c8c8c0" strokeWidth={6} /><g transform="translate(3 4)"><NKFlag w={110} t={t + i} /></g></g>)}
        <March t={t} n={8} x0={-500} y={1240} h={300} gap={150} dx={(t - a) * 90} rifle seed={2} />
        <March t={t} n={7} x0={-420} y={1400} h={360} gap={170} dx={(t - a) * 100} rifle />
        <g opacity={fade(t, wom - 0.2, wom + 0.2)}><March t={t} n={6} x0={-360} y={1580} h={420} gap={200} dx={(t - a) * 110} female /></g>
      </Cam>
      <Info x={540} y={330} k={pop(t, a + 0.2)} head="سربازیِ اجباری" body="مردها حدود ۱۰ سال، زن‌ها حدود ۷ سال" />
      <Label x={540} y={1380} k={pop(t, more)} text="طولانی‌ترین سربازیِ دنیا" bg="#c4161c" fg="#fff" s={44} />
      <Vignette o={0.45} />
    </Stage>
  );
};

const SCENE_LIST: React.FC[] = [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22];
const SCENES: [number, number, React.FC][] = SCENE_LIST.map((C, k): [number, number, React.FC] => [cl(k), k + 1 < SCENE_LIST.length ? cl(k + 1) : T0, C]);

// ── captions (house look): 1–3 words, the longest in gold; spoken numbers shown as digits ───────────────────────────
type Chunk = { a: number; b: number; words: string[]; key: number };
const MERGE: [number, number, string][] = [[136, 139, "۲۰۰۶،"], [149, 152, "۲۰۱۱،"], [162, 164, "۲۷"], [182, 185, "۲۰۱۷،"], [17, 17, "۳"]];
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

export const V28: React.FC<{ withAudio: boolean }> = ({ withAudio }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => <Sequence key={i} from={fr(a)} durationInFrames={Math.max(1, fr(b) - fr(a))}><SceneStart.Provider value={fr(a) / FPS}><C /></SceneStart.Provider></Sequence>)}
    <Captions />
    {withAudio && <Audio src={staticFile("vo-nk/narration.mp3")} />}
  </AbsoluteFill>
);
export const _v28 = { talkAt, W, H };
