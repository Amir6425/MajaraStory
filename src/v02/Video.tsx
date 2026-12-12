import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { Baghdadi, IsFlag } from "../characters/Baghdadi";
import { Delta } from "../characters/Delta";
import { Conan } from "../characters/Conan";
import { Trump } from "../characters/Trump";
import { Saddam } from "../characters/Saddam";
import { HAMDEL_WM, HamdelWatermark } from "../sponsor/HamdelWatermark";
import { Backdrop, CivilianAt, H, INK, Moon, Palm, Place, SaddamAt, SoldierAt, W } from "../v01/props";
import { Boom, Card, Compound, Fence, GeoMap, Heli, Helix, Mosque, Olive, Pin, PLACES, Tent, Tower, geo } from "./props";
import { AUDIO_LEN, TMAP, WORDS } from "./words";

// Video 02 — how Abu Bakr al-Baghdadi was hunted down (Persian narration). 1080x1920, 30 fps.
// Scene times below are seconds of the first (Brian) take; TMAP maps them word by word onto the Mark take that plays,
// so every cue still lands on its word. o2n: old → new seconds, n2o: new → old.
export const SPEED = 1.0;
const FPS = 30;
const TAIL = 1.0;
const pl = (t: number, xs: number[], ys: number[]) => {
  if (t <= xs[0]) return ys[0] + (t - xs[0]);
  for (let i = 1; i < xs.length; i++) if (t <= xs[i]) return ys[i - 1] + ((t - xs[i - 1]) / (xs[i] - xs[i - 1])) * (ys[i] - ys[i - 1]);
  return ys[ys.length - 1] + (t - xs[xs.length - 1]);
};
const OX = TMAP.map((p) => p[0]), NX = TMAP.map((p) => p[1]);
const o2n = (t: number) => pl(t, OX, NX);
const n2o = (t: number) => pl(t, NX, OX);
export const V02_FRAMES = Math.round(((AUDIO_LEN + TAIL) / SPEED) * FPS);
export const fr = (t: number) => Math.min(V02_FRAMES, Math.round((o2n(t) / SPEED) * FPS));

// scene clock in old-take seconds (t0 = the scene's start, where its <Sequence> begins)
const useT = (t0: number) => n2o(((useCurrentFrame() + fr(t0)) / FPS) * SPEED);
const ease = Easing.bezier(0.45, 0, 0.25, 1);
const lerp = (t: number, a: number, b: number, v0: number, v1: number) =>
  interpolate(t, [a, b], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
const pop = (t: number, a: number, d = 0.35) => interpolate(t, [a, a + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.back(1.8)) });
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
const BagAt: React.FC<{ x: number; y: number; h: number; flip?: boolean; opacity?: number } & React.ComponentProps<typeof Baghdadi>> = ({ x, y, h, flip, opacity, ...p }) => (
  <Place x={x} y={y} h={h} flip={flip} opacity={opacity}><Baghdadi {...p} height={h} /></Place>
);
const DeltaAt: React.FC<{ x: number; y: number; h: number; flip?: boolean } & React.ComponentProps<typeof Delta>> = ({ x, y, h, flip, ...p }) => (
  <Place x={x} y={y} h={h} flip={flip}><Delta {...p} height={h} /></Place>
);
// a red "X" stamp
const Cross: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k * s})`}>
    <path d="M -90 -90 L 90 90 M 90 -90 L -90 90" stroke="#000" strokeWidth={46} strokeLinecap="round" opacity={0.3} transform="translate(8 8)" />
    <path d="M -90 -90 L 90 90 M 90 -90 L -90 90" stroke="#e2372b" strokeWidth={40} strokeLinecap="round" />
  </g>
) : null;
const Txt: React.FC<{ x: number; y: number; s: number; children: React.ReactNode; fill?: string; anchor?: "middle" | "start" | "end"; o?: number }> = ({ x, y, s, children, fill = INK, anchor = "middle", o = 1 }) => (
  <text x={x} y={y} textAnchor={anchor} direction="rtl" fontFamily={FONT_NUM} fontSize={s} fill={fill} opacity={o}>{children}</text>
);
const fa = (n: number) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

// ─────────────────────────────────────────────────────────────────────────────
// A 0–5.30: hook — "how was al-Baghdadi, the ISIS chief, hunted down?" — a sniper scope finds and locks on him
const SA: React.FC = () => {
  const t = useT(0);
  const scope = lerp(t, 3.2, 3.7, 0, 1);
  const lock = t > 4.3 ? 1 : 0;
  const sx = lerp(t, 3.3, 4.2, 300, 540), sy = lerp(t, 3.3, 4.2, 900, 760);
  return (
    <Stage>
      <Cam z={lerp(t, 0, 5.3, 1.0, 1.12)} cy={900}>
        <Backdrop mood="night" horizon={1450} id="sa" />
        <Moon x={860} y={300} />
        <g transform={`translate(180 360)`} opacity={lerp(t, 0, 0.8, 0, 0.95)}><IsFlag w={720} t={t} pole={false} /></g>
        {[[80, 1450, 0.8], [1000, 1440, 0.9]].map(([x, y, s], i) => <Palm key={i} x={x} y={y} s={s} mood="night" />)}
        <BagAt x={540} y={1900} h={1250} variant="caliph" mood="stern" blink={blinkAt(t, 1)} look={lerp(t, 0, 3, -0.6, 0.4)} />
      </Cam>
      {/* scope */}
      {scope > 0 && (
        <g opacity={scope}>
          <path fillRule="evenodd" d={`M -10 -10 H ${W + 10} V ${H + 10} H -10 Z M ${sx - 330} ${sy} a 330 330 0 1 0 660 0 a 330 330 0 1 0 -660 0 Z`} fill="#05060a" opacity={0.92} />
          <circle cx={sx} cy={sy} r={330} fill="none" stroke="#111" strokeWidth={22} />
          <g stroke={lock ? "#ff3b30" : "#111"} strokeWidth={6}>
            <path d={`M ${sx - 330} ${sy} H ${sx - 40} M ${sx + 40} ${sy} H ${sx + 330} M ${sx} ${sy - 330} V ${sy - 40} M ${sx} ${sy + 40} V ${sy + 330}`} />
            {[-200, -120, 120, 200].map((d) => <path key={d} d={`M ${sx + d} ${sy - 14} V ${sy + 14} M ${sx - 14} ${sy + d} H ${sx + 14}`} />)}
          </g>
          <circle cx={sx} cy={sy} r={lock ? 24 : 0} fill="none" stroke="#ff3b30" strokeWidth={6} />
        </g>
      )}
      <Flash t={t} at={4.32} d={0.2} color="#ff3b30" />
      <Vignette o={0.5} />
    </Stage>
  );
};

// B 5.30–10.20: "2004" — a year after Saddam Hussein's capture (the photo from the last video)
export const Polaroid: React.FC<{ x: number; y: number; k: number; rot: number }> = ({ x, y, k, rot }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
    <rect x={-330} y={-330} width={660} height={660} rx={10} fill="#fffdf6" stroke={INK} strokeWidth={6} />
    <svg x={-300} y={-300} width={600} height={520} viewBox="230 1000 620 540">
      <Backdrop mood="night" horizon={1300} id="pol" />
      <SoldierAt x={330} y={1330} h={300} kind="rifleman" skin="light" mood="stern" light />
      <path d="M 380 1460 L 720 1460 L 770 1540 L 330 1540 Z" fill="#1a1410" stroke={INK} strokeWidth={6} />
      <g clipPath="url(#polHole)"><SaddamAt x={550} y={1690} h={620} variant="captured" mood="neutral" surrender={1} /></g>
      <defs><clipPath id="polHole"><rect x={0} y={0} width={W} height={1500} /></clipPath></defs>
      <path d="M 380 1500 L 720 1500 L 770 1540 L 330 1540 Z" fill="#c9a26a" stroke={INK} strokeWidth={6} />
    </svg>
    <rect x={-300} y={-300} width={600} height={520} fill="none" stroke={INK} strokeWidth={4} />
    <Txt x={0} y={290} s={44}>صدام حسین · ۲۰۰۳</Txt>
  </g>
) : null;
const SB: React.FC = () => {
  const t = useT(5.3);
  const year = pop(t, 5.36, 0.4);
  const out = lerp(t, 7.1, 7.5, 0, 1);
  return (
    <Stage>
      <rect width={W} height={H} fill="#2a1d18" />
      <Backdrop mood="dusk" horizon={1500} id="sb" />
      {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(i * 211 + t * 40 * ((i % 3) + 1)) % W} cy={300 + ((i * 137) % 1300)} r={3 + (i % 3)} fill="#fff" opacity={0.25} />)}
      <g transform={`translate(0 ${-out * 360}) scale(${1 - out * 0.35})`} style={{ transformOrigin: "540px 760px" }}>
        <Card x={540} y={760} text="۲۰۰۴" k={year} size={230} bg="#ffcc33" />
      </g>
      <Polaroid x={lerp(t, 7.3, 7.9, -400, 540)} y={1080} k={t > 7.25 ? 1 : 0} rot={lerp(t, 7.3, 8.2, -20, -5)} />
      {t > 8.6 && (
        <g transform={`translate(800 760) scale(${pop(t, 8.6)})`}>
          <rect x={-150} y={-60} width={300} height={110} rx={24} fill="#e2372b" stroke={INK} strokeWidth={6} />
          <Txt x={0} y={22} s={60} fill="#fff">+۱ سال</Txt>
        </g>
      )}
      <Vignette />
    </Stage>
  );
};

// C 10.20–12.65: Camp Bucca mugshot — glasses, beard, yellow jumpsuit; "low risk" stamp
const SC: React.FC = () => {
  const t = useT(10.2);
  return (
    <Stage>
      <rect width={W} height={H} fill="#9aa3a8" />
      {Array.from({ length: 16 }, (_, i) => (
        <g key={i}>
          <path d={`M 0 ${300 + i * 90} H ${W}`} stroke="#6f777c" strokeWidth={i % 2 ? 2 : 5} />
          {i % 2 === 0 && <Txt x={60} y={290 + i * 90} s={30} fill="#4b5257">{fa(200 - i * 5)}</Txt>}
        </g>
      ))}
      <Cam z={lerp(t, 10.2, 12.65, 1.0, 1.08)} cy={900}>
        <BagAt x={540} y={2350} h={1700} variant="prison" mood="sad" blink={blinkAt(t, 2)} look={0} />
        {/* placard */}
        <g transform="translate(540 1720)">
          <rect x={-250} y={-90} width={500} height={180} rx={8} fill="#1f2226" stroke={INK} strokeWidth={6} />
          <Txt x={0} y={-20} s={46} fill="#fff">کمپ بوکا · عراق</Txt>
          <Txt x={0} y={52} s={44} fill="#ffcc33">۲۰۰۴</Txt>
        </g>
      </Cam>
      {t > 11.55 && (
        <g transform={`translate(760 620) rotate(-14) scale(${pop(t, 11.55, 0.3) * 1})`}>
          <rect x={-220} y={-80} width={440} height={160} rx={18} fill="none" stroke="#2fa84f" strokeWidth={14} />
          <Txt x={0} y={30} s={92} fill="#2fa84f">کم‌خطر</Txt>
        </g>
      )}
      <Flash t={t} at={10.2} d={0.3} />
    </Stage>
  );
};

// D 12.65–16.30: the American camp (tents, wire, towers, detainees in yellow) + map: Camp Bucca in the far south of Iraq
const MapInset: React.FC<{ x: number; y: number; w: number; h: number; cx: number; cy: number; z: number; k: number; children?: React.ReactNode; id: string; labels?: boolean }> = ({ x, y, w, h, cx, cy, z, k, children, id, labels = true }) => k > 0 ? (
  <g transform={`translate(${x + w / 2} ${y + h / 2}) scale(${k}) translate(${-w / 2} ${-h / 2})`}>
    <rect x={8} y={12} width={w} height={h} rx={26} fill="#000" opacity={0.3} />
    <defs><clipPath id={id}><rect width={w} height={h} rx={26} /></clipPath></defs>
    <g clipPath={`url(#${id})`}>
      <g transform={`translate(${w / 2} ${h / 2}) scale(${z}) translate(${-cx} ${-cy})`}>
        <GeoMap labels={labels} />
        {children}
      </g>
    </g>
    <rect width={w} height={h} rx={26} fill="none" stroke={INK} strokeWidth={8} />
  </g>
) : null;
const SD: React.FC = () => {
  const t = useT(12.65);
  const [bx, by] = geo(...PLACES.bucca);
  return (
    <Stage>
      <Cam z={lerp(t, 12.65, 16.3, 1.0, 1.1)} cy={1300}>
        <Backdrop mood="day" horizon={1050} id="sd" />
        <rect x={0} y={1050} width={W} height={900} fill="#dcc08a" />
        {[0, 1, 2].map((r) => Array.from({ length: 5 }, (_, i) => <Tent key={`${r}-${i}`} x={(i * 260 + r * 130) % 1300 - 60} y={1110 + r * 70} s={0.45 + r * 0.12} />))}
        <Tower x={110} y={1180} s={0.9} />
        <Tower x={980} y={1170} s={0.85} />
        <g transform="translate(980 760)"><path d="M 0 0 V 260" stroke="#555" strokeWidth={6} /><rect x={4} y={0} width={90} height={56} fill="#fff" stroke={INK} strokeWidth={3} />{Array.from({ length: 4 }, (_, i) => <rect key={i} x={4} y={i * 14} width={90} height={7} fill="#b3261e" />)}<rect x={4} y={0} width={40} height={28} fill="#2c4a8a" /></g>
        {[0, 1, 2, 3].map((i) => <CivilianAt key={i} x={240 + i * 150} y={1420 + (i % 2) * 30} h={300} kind="man" robe="#e9c23a" tone={(i % 3) / 2} blink={blinkAt(t, i)} />)}
        <BagAt x={820} y={1500} h={380} variant="prison" mood="sad" blink={blinkAt(t, 7)} />
        <Fence y={1660} h={330} />
      </Cam>
      <MapInset x={120} y={150} w={840} h={640} cx={bx - 120} cy={by - 260} z={0.95} k={pop(t, 13.6, 0.4)} id="mapD">
        <Pin at={PLACES.bucca} k={pop(t, 14.55, 0.35)} label="کمپ بوکا" s={1.2} />
      </MapInset>
    </Stage>
  );
};

// E 16.30–18.60: ten months later the gate opens and he walks out
const SE: React.FC = () => {
  const t = useT(16.3);
  const gate = lerp(t, 16.5, 17.4, 0, 1);
  const walk = lerp(t, 17.0, 18.6, 0, 1);
  return (
    <Stage>
      <Backdrop mood="day" horizon={1100} id="se" />
      <rect x={0} y={1100} width={W} height={900} fill="#dcc08a" />
      <Tower x={120} y={1180} s={0.8} />
      <Tent x={760} y={1120} s={0.5} /><Tent x={420} y={1110} s={0.4} />
      <BagAt x={540} y={1250 + walk * 500} h={360 + walk * 520} variant="prison" mood="neutral" blink={blinkAt(t, 3)} />
      {/* fence with a two-leaf gate */}
      <Fence y={1500} x0={-100} x1={300} h={360} />
      <Fence y={1500} x0={780} x1={1200} h={360} />
      <g transform={`translate(${300 - gate * 220} 0)`}><Fence y={1500} x0={0} x1={240} h={360} /></g>
      <g transform={`translate(${gate * 220} 0)`}><Fence y={1500} x0={540} x1={780} h={360} /></g>
      <g transform={`translate(800 420) scale(${pop(t, 16.4)})`}>
        <rect x={-200} y={-140} width={400} height={300} rx={24} fill="#fff" stroke={INK} strokeWidth={8} />
        <rect x={-200} y={-140} width={400} height={80} rx={24} fill="#e2372b" stroke={INK} strokeWidth={8} />
        {[-120, 120].map((x) => <rect key={x} x={x - 12} y={-170} width={24} height={60} rx={8} fill="#555" stroke={INK} strokeWidth={4} />)}
        <Txt x={0} y={80} s={120}>{fa(Math.round(lerp(t, 16.4, 17.6, 1, 10)))}</Txt>
        <Txt x={0} y={140} s={40}>ماه</Txt>
      </g>
    </Stage>
  );
};

// F 18.60–24.60: but before that, like every detainee, a DNA sample — the cheek swab, the tube, the file
const SF: React.FC = () => {
  const t = useT(18.6);
  const swab = lerp(t, 21.5, 22.2, 0, 1) * (1 - lerp(t, 22.6, 23.0, 0, 1));
  const tube = pop(t, 22.55, 0.35);
  const file = lerp(t, 23.2, 23.9, 0, 1);
  return (
    <Stage>
      <rect width={W} height={H} fill="#cfc5ae" />
      <rect x={0} y={1300} width={W} height={620} fill="#a8946c" />
      <path d="M 0 1300 H 1080" stroke={INK} strokeWidth={6} />
      {/* queue of detainees */}
      {[0, 1, 2].map((i) => <CivilianAt key={i} x={120 + i * 110} y={1330} h={340 - i * 20} kind="man" robe="#e9c23a" tone={i / 3} blink={blinkAt(t, i + 2)} />)}
      <Cam z={lerp(t, 18.6, 21.5, 1.0, 1.25)} cx={620} cy={1000}>
        {/* medic */}
        <SoldierAt x={860} y={1560} h={820} flip kind="officer" skin="tan" mood="neutral" blink={blinkAt(t, 5)} wave={swab * 0.45} />
        <BagAt x={500} y={1580} h={860} variant="prison" mood="sad" blink={blinkAt(t, 1)} talk={swab > 0.5 ? 1 : 0} look={0.6} />
        {/* the swab */}
        {swab > 0 && <g transform={`translate(${lerp(swab, 0, 1, 740, 520)} ${lerp(swab, 0, 1, 1050, 1060)})`}><path d="M 0 0 H 150" stroke="#fff" strokeWidth={8} strokeLinecap="round" /><ellipse cx={0} cy={0} rx={16} ry={11} fill="#f6f1e4" stroke={INK} strokeWidth={3} /></g>}
        {/* table */}
        <rect x={560} y={1240} width={420} height={30} fill="#7a6248" stroke={INK} strokeWidth={5} />
      </Cam>
      {/* tube + DNA + the file */}
      {tube > 0 && (
        <g transform={`translate(${780 - file * 240} ${520 + file * 120}) scale(${tube * (1 - file * 0.5)})`}>
          <rect x={-40} y={-170} width={80} height={300} rx={36} fill="#e9f4ff" stroke={INK} strokeWidth={6} />
          <rect x={-40} y={-200} width={80} height={50} rx={10} fill="#3a86ff" stroke={INK} strokeWidth={6} />
          <rect x={-30} y={-60} width={60} height={70} fill="#fff" stroke={INK} strokeWidth={3} />
          {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${-22 + i * 7} -50 V -10`} stroke={INK} strokeWidth={i % 2 ? 2 : 4} />)}
          <Txt x={0} y={4} s={14}>DNA</Txt>
        </g>
      )}
      {tube > 0 && file < 1 && <Helix x={300} y={560} h={460} t={t} o={tube * (1 - file)} />}
      {file > 0 && (
        <g transform={`translate(540 640) scale(${pop(t, 23.2)})`}>
          <path d="M -260 -170 H -60 L -30 -200 H 260 V 190 H -260 Z" fill="#e8c27a" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          <rect x={-200} y={-100} width={400} height={90} rx={8} fill="#fff" stroke={INK} strokeWidth={4} />
          <Txt x={0} y={-38} s={50}>بوکا ۲۰۰۴</Txt>
          <rect x={-200} y={20} width={400} height={44} rx={6} fill="#e2372b" />
          <Txt x={0} y={54} s={32} fill="#fff">نمونه DNA بایگانی شد</Txt>
        </g>
      )}
      <Flash t={t} at={18.6} d={0.35} color="#f3e2b8" />
    </Stage>
  );
};

// G 24.60–27.00: 2014 — the map slides north to Mosul
const SG: React.FC = () => {
  const t = useT(24.6);
  const [mx, my] = geo(...PLACES.mosul);
  const z = lerp(t, 24.8, 26.6, 0.85, 1.6);
  const cx = lerp(t, 24.8, 26.6, 620, mx), cy = lerp(t, 24.8, 26.6, 900, my);
  return (
    <Stage>
      <g transform={`translate(540 1000) scale(${z}) translate(${-cx} ${-cy})`}>
        <GeoMap dimIraq={lerp(t, 25.0, 25.6, 0, 1)} />
        <Pin at={PLACES.mosul} k={pop(t, 26.0, 0.35)} label="موصل" s={1} />
      </g>
      <Card x={540} y={440} text="۲۰۱۴" k={pop(t, 24.7, 0.4)} size={170} bg="#ffcc33" />
      <Vignette o={0.35} />
    </Stage>
  );
};

// H 27.00–31.20: the al-Nuri mosque (leaning al-Hadba minaret), then the pulpit: he declares himself caliph
const SH: React.FC = () => {
  const t = useT(27.0);
  const inside = t > 28.15;
  return (
    <Stage>
      {!inside ? (
        <g>
          <Backdrop mood="day" horizon={1450} id="sh" />
          <Cam z={lerp(t, 27.0, 28.15, 1.0, 1.1)} cy={1100}>
            <Mosque x={500} y={1450} s={1.25} />
            {Array.from({ length: 9 }, (_, i) => <CivilianAt key={i} x={60 + i * 120} y={1700 + (i % 2) * 40} h={260} kind="man" robe={i % 3 ? "#2a2a30" : "#f1ece1"} tone={(i % 4) / 3} />)}
          </Cam>
        </g>
      ) : (
        <g>
          <rect width={W} height={H} fill="#cbb48c" />
          {/* carved stone wall and arches */}
          {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${-60 + i * 260} 1500 V 700 Q ${70 + i * 260} 520 ${200 + i * 260} 700 V 1500`} fill="#b39a70" stroke="#7a6446" strokeWidth={8} />)}
          {Array.from({ length: 30 }, (_, i) => <path key={`o${i}`} d={`M ${(i * 73) % W} ${300 + ((i * 53) % 300)} l 20 20 l -20 20 l -20 -20 Z`} fill="none" stroke="#8a7350" strokeWidth={4} />)}
          <Cam z={lerp(t, 28.15, 31.2, 1.0, 1.15)} cy={1000}>
            {/* minbar: steps with a railing and a canopy */}
            <path d="M 300 1560 L 300 1100 L 780 1100 L 780 1560 Z" fill="#d9c7a2" stroke={INK} strokeWidth={8} />
            <path d="M 320 1140 H 760 M 320 1240 H 760" stroke="#a88f64" strokeWidth={6} />
            {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${360 + i * 70} 1300 q 20 -40 40 0 v 200 h -40 Z`} fill="#bfa77c" stroke="#8a7350" strokeWidth={4} />)}
            <BagAt x={540} y={1150} h={760} variant="caliph" mood="stern" blink={blinkAt(t, 4)} talk={t > 28.5 && t < 30.9 ? talkAt(t) : 0} wave={lerp(t, 29.5, 29.9, 0, 0.95)} />
            <rect x={390} y={1060} width={300} height={60} rx={8} fill="#cdb98f" stroke={INK} strokeWidth={6} />
            {/* microphones */}
            <path d="M 470 1060 L 500 960 M 610 1060 L 580 960" stroke="#222" strokeWidth={6} /><circle cx={500} cy={955} r={13} fill="#222" /><circle cx={580} cy={955} r={13} fill="#222" />
          </Cam>
          {/* congregation from behind */}
          {Array.from({ length: 8 }, (_, i) => <g key={i}><circle cx={70 + i * 135} cy={1760 + (i % 2) * 30} r={60} fill="#1c1c22" /><path d={`M ${-20 + i * 135} 1920 Q ${70 + i * 135} 1790 ${160 + i * 135} 1920 Z`} fill="#1c1c22" /></g>)}
          {t > 29.6 && <circle cx={540} cy={700} r={lerp(t, 29.6, 30.4, 0, 700)} fill="#ffe7a0" opacity={lerp(t, 29.6, 30.6, 0.35, 0)} />}
        </g>
      )}
      <Vignette o={0.4} />
    </Stage>
  );
};

// I 31.20–34.10: then he vanished for five years
const SI: React.FC = () => {
  const t = useT(31.2);
  const fade = lerp(t, 32.6, 33.6, 0, 1);
  return (
    <Stage>
      <rect width={W} height={H} fill="#16131c" />
      <circle cx={540} cy={1000} r={600} fill="#2a2433" opacity={1 - fade * 0.7} />
      <g opacity={1 - fade}>
        <BagAt x={540} y={1700} h={1050} variant="caliph" mood="stern" blink={blinkAt(t, 2)} />
      </g>
      {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={420 + (i * 37) % 240} cy={900 + (i * 61) % 600 - fade * 200} r={60 + (i % 4) * 25} fill="#3a3445" opacity={fade * (1 - fade) * 1.6} />)}
      <Txt x={540} y={1150} s={260} fill="#fff" o={fade}>؟</Txt>
      <g transform={`translate(540 380) scale(${pop(t, 31.3)})`}>
        <rect x={-300} y={-100} width={600} height={170} rx={30} fill="#fff" stroke={INK} strokeWidth={8} />
        <Txt x={0} y={22} s={100}>{fa(Math.round(lerp(t, 31.8, 33.6, 2014, 2019)))}</Txt>
      </g>
    </Stage>
  );
};

// J 34.10–37.30: no phone, no internet — only couriers
const SJ: React.FC = () => {
  const t = useT(34.1);
  const bike = lerp(t, 36.3, 37.3, -300, 1300);
  return (
    <Stage>
      <Backdrop mood="dusk" horizon={1250} id="sj" />
      {t < 36.3 ? (
        <g>
          {/* phone */}
          <g transform={`translate(330 820) scale(${pop(t, 34.15)})`}>
            <rect x={-110} y={-200} width={220} height={400} rx={36} fill="#222" stroke={INK} strokeWidth={8} />
            <rect x={-90} y={-160} width={180} height={300} rx={10} fill="#3a86ff" />
            <circle cx={0} cy={170} r={14} fill="#555" />
          </g>
          <Cross x={330} y={820} k={pop(t, 34.6, 0.25)} />
          {/* internet */}
          <g transform={`translate(750 820) scale(${pop(t, 35.25)})`} fill="none" stroke="#fff" strokeLinecap="round">
            <circle cx={0} cy={80} r={22} fill="#fff" stroke="none" />
            <path d="M -70 20 Q 0 -40 70 20" strokeWidth={26} />
            <path d="M -130 -40 Q 0 -150 130 -40" strokeWidth={26} />
            <path d="M -190 -100 Q 0 -260 190 -100" strokeWidth={26} />
          </g>
          <Cross x={750} y={780} k={pop(t, 35.7, 0.25)} />
        </g>
      ) : (
        <g>
          <rect x={0} y={1250} width={W} height={700} fill="#5d5577" />
          <path d="M 0 1450 H 1080" stroke="#3a3555" strokeWidth={120} />
          <path d="M 0 1450 H 1080" stroke="#d9cfa0" strokeWidth={8} strokeDasharray="60 60" strokeDashoffset={t * 600} />
          <g transform={`translate(${bike} 1400)`}>
            <circle cx={-90} cy={30} r={50} fill="#1b1b1f" stroke={INK} strokeWidth={6} /><circle cx={110} cy={30} r={50} fill="#1b1b1f" stroke={INK} strokeWidth={6} />
            <path d="M -90 30 L 0 -30 L 110 30 M 0 -30 L 70 -40 L 110 30" stroke="#a83a2a" strokeWidth={18} fill="none" strokeLinecap="round" />
            <CivilianAt x={0} y={-10} h={300} kind="man" robe="#3a3f4a" />
            <rect x={-110} y={-90} width={80} height={60} rx={6} fill="#e8c27a" stroke={INK} strokeWidth={5} />
            <path d="M -110 -90 L -70 -60 L -30 -90" stroke={INK} strokeWidth={4} fill="none" />
          </g>
          {Array.from({ length: 5 }, (_, i) => <circle key={i} cx={bike - 160 - i * 40} cy={1430 - i * 6} r={20 + i * 8} fill="#bfb3a0" opacity={0.4 - i * 0.07} />)}
        </g>
      )}
    </Stage>
  );
};

// K 37.30–40.27: until his network tore apart
const SK: React.FC = () => {
  const t = useT(37.3);
  const snap = lerp(t, 38.8, 39.4, 0, 1);
  const nodes = Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2 + 0.3; return [540 + Math.cos(a) * 340, 980 + Math.sin(a) * 420]; });
  return (
    <Stage>
      <rect width={W} height={H} fill="#12161f" />
      {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M ${(i * 37) % W} 0 V ${H}`} stroke="#1a2030" strokeWidth={2} />)}
      {nodes.map(([x, y], i) => {
        const broken = i === 2 && snap > 0;
        const fall = i >= 2 && i <= 4 ? snap * (i === 2 ? 1 : 0.6) : 0;
        return (
          <g key={i}>
            {!broken ? (
              <path d={`M 540 980 L ${x} ${y + fall * 300}`} stroke={fall > 0 ? "#e2372b" : "#4ac0ff"} strokeWidth={6} opacity={1 - fall * 0.6} />
            ) : (
              <g stroke="#e2372b" strokeWidth={6}>
                <path d={`M 540 980 L ${540 + (x - 540) * 0.45} ${980 + (y - 980) * 0.45 + snap * 40}`} />
                <path d={`M ${540 + (x - 540) * 0.55} ${980 + (y - 980) * 0.55 + snap * 120} L ${x} ${y + snap * 300}`} />
              </g>
            )}
            <circle cx={x} cy={y + fall * 300} r={46} fill="#1f2a3c" stroke={fall > 0 ? "#e2372b" : "#4ac0ff"} strokeWidth={6} />
            <circle cx={x} cy={y - 12 + fall * 300} r={14} fill={fall > 0 ? "#e2372b" : "#4ac0ff"} />
            <path d={`M ${x - 24} ${y + 26 + fall * 300} q 24 -30 48 0`} fill={fall > 0 ? "#e2372b" : "#4ac0ff"} />
          </g>
        );
      })}
      <circle cx={540} cy={980} r={130} fill="#1f2a3c" stroke="#ffcc33" strokeWidth={8} />
      <svg x={430} y={850} width={220} height={260} viewBox="90 90 220 260" overflow="hidden">
        <Baghdadi variant="hideout" height={800} blink={blinkAt(t)} />
      </svg>
      {snap > 0 && snap < 1 && <circle cx={540 + (nodes[2][0] - 540) * 0.5} cy={980 + (nodes[2][1] - 980) * 0.5} r={30 + snap * 80} fill="#ffcc33" opacity={1 - snap} />}
    </Stage>
  );
};

// L 40.27–48.40: Iraqi intelligence arrests one of his aides and interrogates him — at last he talks
const SL: React.FC = () => {
  const t = useT(40.27);
  const room = t > 43.4;
  return (
    <Stage>
      {!room ? (
        <g>
          <Backdrop mood="night" horizon={1350} id="sl" />
          <rect x={0} y={1350} width={W} height={600} fill="#2c3048" />
          {/* Iraqi flag on the car door */}
          <g transform="translate(120 1180)">
            <rect x={0} y={0} width={860} height={230} rx={40} fill="#e8e6e0" stroke={INK} strokeWidth={7} />
            <path d="M 120 0 L 220 -110 H 620 L 720 0" fill="#bcc7d6" stroke={INK} strokeWidth={7} />
            <circle cx={180} cy={230} r={60} fill="#1b1b1f" stroke={INK} strokeWidth={6} /><circle cx={680} cy={230} r={60} fill="#1b1b1f" stroke={INK} strokeWidth={6} />
            <g transform="translate(380 50)"><rect width={140} height={90} fill="#fff" stroke={INK} strokeWidth={3} /><rect width={140} height={30} fill="#c8202f" /><rect y={60} width={140} height={30} fill="#111" />{[30, 70, 110].map((x) => <circle key={x} cx={x} cy={45} r={6} fill="#1f7a3a" />)}</g>
          </g>
          <CivilianAt x={360} y={1600} h={620} kind="aide" blink={blinkAt(t, 2)} />
          <CivilianAt x={lerp(t, 40.3, 42.7, 900, 560)} y={1620} h={600} kind="man" robe="#d8d2c4" blink={blinkAt(t, 5)} />
          <CivilianAt x={820} y={1610} h={620} kind="aide" blink={blinkAt(t, 8)} flip />
          {t > 42.6 && <g transform="translate(560 1330)"><circle cx={-30} cy={0} r={22} fill="none" stroke="#bbb" strokeWidth={8} /><circle cx={30} cy={0} r={22} fill="none" stroke="#bbb" strokeWidth={8} /></g>}
          <Card x={540} y={420} text="اطلاعات عراق" k={pop(t, 40.35)} size={90} bg="#fff" />
        </g>
      ) : (
        <g>
          <rect width={W} height={H} fill="#2a2620" />
          <path d={`M 540 0 V ${300 + Math.sin(t * 2) * 8}`} stroke="#111" strokeWidth={6} />
          <g transform={`rotate(${Math.sin(t * 2) * 6} 540 0)`}>
            <path d="M 440 380 L 640 380 L 580 300 L 500 300 Z" fill="#3a3a3a" stroke={INK} strokeWidth={5} />
            <path d="M 440 380 L 100 1700 L 980 1700 L 640 380 Z" fill="#fff4c8" opacity={0.16} />
          </g>
          <CivilianAt x={300} y={1520} h={760} kind="aide" blink={blinkAt(t, 1)} talk={t < 46.2 ? talkAt(t) * 0.7 : 0} flip />
          <CivilianAt x={790} y={1540} h={760} kind="man" robe="#d8d2c4" blink={blinkAt(t, 6)} talk={t > 46.8 ? talkAt(t) : 0} />
          <rect x={120} y={1380} width={840} height={60} fill="#5a4630" stroke={INK} strokeWidth={6} />
          <path d="M 200 1440 V 1700 M 880 1440 V 1700" stroke="#3a2c1d" strokeWidth={20} />
          {t > 47.0 && (
            <g transform={`translate(560 1350) scale(${pop(t, 47.0)})`}>
              <rect x={-150} y={-90} width={300} height={130} fill="#efe3c2" stroke={INK} strokeWidth={4} transform="rotate(-6)" />
              <circle cx={40} cy={-30} r={18} fill="none" stroke="#e2372b" strokeWidth={6} />
              <path d="M -120 -20 Q -40 -60 30 -30" stroke="#4a8fd0" strokeWidth={6} fill="none" />
            </g>
          )}
          {t > 46.8 && <g transform={`translate(830 760) scale(${pop(t, 46.8)})`}><path d="M -110 -70 H 110 Q 130 -70 130 -50 V 30 Q 130 50 110 50 H -20 L -60 90 L -50 50 H -110 Q -130 50 -130 30 V -50 Q -130 -70 -110 -70 Z" fill="#fff" stroke={INK} strokeWidth={6} /><Txt x={0} y={10} s={60}>...</Txt></g>}
        </g>
      )}
      <Vignette o={0.55} />
    </Stage>
  );
};

// M 48.40–55.10: 26 October 2019 — eight helicopters cross the moon, lights off
const SM: React.FC = () => {
  const t = useT(48.4);
  const lights = t < 53.9 ? 1 : lerp(t, 53.9, 54.3, 1, 0);
  const fly = lerp(t, 51.6, 55.1, 0, 1);
  return (
    <Stage>
      <Backdrop mood="night" horizon={1500} id="sm" />
      <Moon x={680} y={620} />
      <path d="M 0 1500 Q 200 1380 420 1470 Q 640 1360 820 1460 Q 960 1400 1080 1450 V 1920 H 0 Z" fill="#1f2440" />
      {t < 51.7 && <Card x={540} y={900} text="۲۶ اکتبر ۲۰۱۹" k={pop(t, 48.5, 0.4) * (1 - lerp(t, 51.3, 51.7, 0, 1))} size={110} bg="#fff" />}
      {t > 51.6 && Array.from({ length: 8 }, (_, i) => {
        const row = i % 3, x = 1300 - fly * 1900 + i * 190 + row * 70, y = 560 + row * 220 + (i % 2) * 60;
        return <Heli key={i} x={x} y={y} s={0.42 + row * 0.08} t={t + i} lights={lights} kind={i % 3 === 0 ? "chinook" : "hawk"} />;
      })}
      {t > 51.8 && t < 53.2 && <Txt x={540} y={430} s={110} fill="#fff" o={0.9}>۸ هلیکوپتر</Txt>}
    </Stage>
  );
};

// N 55.10–59.00: over the hills of northern Syria — the route on the map
const SN: React.FC = () => {
  const t = useT(55.1);
  const [ex, ey] = geo(...PLACES.erbil), [bx, by] = geo(...PLACES.barisha);
  const p = lerp(t, 55.3, 58.6, 0, 1);
  const hx = ex + (bx - ex) * p, hy = ey + (by - ey) * p - Math.sin(p * Math.PI) * 140;
  const z = lerp(t, 55.1, 58.9, 0.95, 1.2);
  return (
    <Stage>
      <g transform={`translate(540 980) scale(${z}) translate(${-lerp(t, 55.1, 58.9, (ex + bx) / 2, bx + 80)} ${-lerp(t, 55.1, 58.9, 760, by)})`}>
        <GeoMap dimSyria={lerp(t, 56.4, 57.0, 0, 1)} />
        <path d={`M ${ex} ${ey} Q ${(ex + bx) / 2} ${(ey + by) / 2 - 280} ${bx} ${by}`} stroke="#1d2230" strokeWidth={7} strokeDasharray="18 16" fill="none" opacity={0.25} />
        <path d={`M ${ex} ${ey} Q ${(ex + bx) / 2} ${(ey + by) / 2 - 280} ${bx} ${by}`} stroke="#e2372b" strokeWidth={9} strokeDasharray="22 14" fill="none" pathLength={1} strokeDashoffset={0} style={{ strokeDasharray: `${p} 1` }} />
        {/* hills symbols in northern Syria */}
        {Array.from({ length: 7 }, (_, i) => { const [x, y] = geo(36.4 + (i % 2) * 0.25, 36.9 + i * 0.5); return <path key={i} d={`M ${x - 30} ${y} L ${x} ${y - 34} L ${x + 30} ${y} Z`} fill="#9a8a62" stroke={INK} strokeWidth={3} opacity={lerp(t, 56.4, 57.0, 0, 1)} />; })}
        <Heli x={hx} y={hy} s={0.32} t={t} />
      </g>
      <Vignette o={0.35} />
    </Stage>
  );
};

// O 59.00–63.40: the target — a two-storey house in a walled yard, olive groves all round
const SO: React.FC = () => {
  const t = useT(59.0);
  const more = lerp(t, 62.0, 62.6, 0, 1);
  return (
    <Stage>
      <Backdrop mood="night" horizon={1300} id="so" />
      <Moon x={860} y={360} />
      <Cam z={lerp(t, 59.0, 63.4, 1.15, 0.92)} cy={1250}>
        {Array.from({ length: 6 }, (_, i) => <Olive key={`b${i}`} x={60 + i * 190} y={1310} s={0.7} night />)}
        <Compound x={540} y={1500} s={1.0} night window={1} />
        {Array.from({ length: 7 }, (_, i) => <g key={i} opacity={i < 3 ? 1 : more}><Olive x={-20 + i * 180} y={1700 + (i % 2) * 70} s={1.2} night /></g>)}
      </Cam>
      <Vignette o={0.5} />
    </Stage>
  );
};

// P 63.40–68.66: map — Barisha village, Idlib; six kilometres to the Turkish border
const SP: React.FC = () => {
  const t = useT(63.4);
  const [bx, by] = geo(...PLACES.barisha);
  const [tx, ty] = geo(36.25, 36.56);
  const z = lerp(t, 63.4, 64.6, 2.2, 3.6);
  const meas = lerp(t, 65.6, 66.6, 0, 1);
  return (
    <Stage>
      <g transform={`translate(540 980) scale(${z}) translate(${-bx} ${-by})`}>
        <GeoMap labels={false} />
        {/* the border, highlighted */}
        <path d={`M ${geo(35.9, 35.92)[0]} ${geo(35.9, 35.92)[1]} L ${geo(36.2, 36.55)[0]} ${geo(36.2, 36.55)[1]} L ${geo(36.65, 36.66)[0]} ${geo(36.65, 36.66)[1]}`} stroke="#e2372b" strokeWidth={6 / z * 2.5} strokeDasharray={`${12 / z * 2.5} ${8 / z * 2.5}`} fill="none" opacity={lerp(t, 66.7, 67.1, 0, 1)} />
        {Array.from({ length: 10 }, (_, i) => <g key={i} opacity={0.9}><Olive x={bx - 60 + (i % 5) * 28} y={by + 20 + Math.floor(i / 5) * 26} s={0.12} /></g>)}
        {meas > 0 && <path d={`M ${bx} ${by} L ${bx + (tx - bx) * meas} ${by + (ty - by) * meas}`} stroke="#1d2230" strokeWidth={2.4} strokeDasharray="5 4" />}
      </g>
      {/* labels drawn at screen scale */}
      {(() => {
        const sx = (x: number) => 540 + (x - bx) * z, sy = (y: number) => 980 + (y - by) * z;
        return (
          <g>
            <g transform={`translate(${sx(bx)} ${sy(by)}) scale(${pop(t, 64.5)})`}>
              <path d="M 0 0 C -10 -24 -34 -40 -34 -64 A 34 34 0 1 1 34 -64 C 34 -40 10 -24 0 0 Z" fill="#e2372b" stroke={INK} strokeWidth={6} />
              <circle cx={0} cy={-64} r={13} fill="#fff" stroke={INK} strokeWidth={4} />
              <rect x={-120} y={-190} width={240} height={70} rx={18} fill="#fff" stroke={INK} strokeWidth={5} />
              <Txt x={0} y={-140} s={46}>بریشا</Txt>
            </g>
            {meas > 0.6 && <g transform={`translate(${(sx(bx) + sx(tx)) / 2 - 170} ${(sy(by) + sy(ty)) / 2}) scale(${pop(t, 66.0)})`}><rect x={-140} y={-44} width={280} height={80} rx={18} fill="#1d2230" stroke={INK} strokeWidth={4} /><Txt x={0} y={12} s={44} fill="#fff">۶ کیلومتر</Txt></g>}
            {t > 66.8 && <g transform={`translate(${sx(tx) + 200} ${sy(ty) - 330}) scale(${pop(t, 66.8)})`}><rect x={-150} y={-44} width={300} height={80} rx={18} fill="#e2372b" stroke={INK} strokeWidth={4} /><Txt x={0} y={12} s={44} fill="#fff">مرز ترکیه</Txt></g>}
            <Txt x={250} y={320} s={64} fill="#6b7050" o={lerp(t, 63.6, 64.2, 0, 0.8)}>ترکیه</Txt>
            <Txt x={800} y={1500} s={64} fill="#7a6440" o={lerp(t, 63.6, 64.2, 0, 0.8)}>سوریه</Txt>
          </g>
        );
      })()}
      <Vignette o={0.35} />
    </Stage>
  );
};

// Q 68.66–78.98: inside the house, the man nobody had seen for five years; a $25 million bounty
const SQ: React.FC = () => {
  const t = useT(68.66);
  const poster = t > 73.7;
  const money = Math.round(lerp(t, 74.7, 76.5, 0, 25));
  return (
    <Stage>
      {!poster ? (
        <g>
          <rect width={W} height={H} fill="#1a1720" />
          <Cam z={lerp(t, 68.66, 73.7, 1.0, 1.25)} cy={1100}>
            {/* cut-away room */}
            <rect x={90} y={500} width={900} height={1100} fill="#4a4152" stroke={INK} strokeWidth={8} />
            <rect x={90} y={1460} width={900} height={140} fill="#6b5a4a" />
            <rect x={640} y={640} width={220} height={260} fill="#11101a" stroke={INK} strokeWidth={6} />
            <path d="M 750 640 V 900 M 640 770 H 860" stroke={INK} strokeWidth={4} />
            <path d="M 300 500 V 640" stroke="#222" strokeWidth={4} /><circle cx={300} cy={660} r={26} fill="#ffd27a" /><circle cx={300} cy={660} r={200} fill="#ffd27a" opacity={0.12} />
            <rect x={160} y={1340} width={360} height={120} rx={14} fill="#7a3b3b" stroke={INK} strokeWidth={6} />
            <BagAt x={520} y={1480} h={880} variant="hideout" mood="stern" blink={blinkAt(t, 3)} look={lerp(t, 69, 72, -0.8, 0.8)} />
          </Cam>
          {t > 71.0 && (
            <g transform={`translate(800 380) scale(${pop(t, 71.0)})`}>
              <rect x={-170} y={-110} width={340} height={210} rx={24} fill="#fff" stroke={INK} strokeWidth={8} />
              <Txt x={0} y={10} s={110}>۵</Txt>
              <Txt x={0} y={78} s={40}>سال پنهان</Txt>
            </g>
          )}
          <Vignette o={0.55} />
        </g>
      ) : (
        <g>
          <rect width={W} height={H} fill="#3a2f22" />
          <Cam z={lerp(t, 73.7, 78.98, 1.0, 1.06)}>
            <g transform={`rotate(-2 540 900)`}>
              <rect x={160} y={300} width={760} height={1180} fill="#efe1bf" stroke={INK} strokeWidth={8} />
              <Txt x={540} y={430} s={92} fill="#8a2a1e">تحت تعقیب</Txt>
              <rect x={290} y={480} width={500} height={560} fill="#cbb994" stroke={INK} strokeWidth={6} />
              <svg x={290} y={480} width={500} height={560} viewBox="60 70 280 314"><Baghdadi variant="caliph" height={800} mood="stern" /></svg>
              <Txt x={540} y={1120} s={56}>ابوبکر البغدادی</Txt>
              <Txt x={540} y={1230} s={44} fill="#8a2a1e">جایزه</Txt>
              <Txt x={540} y={1360} s={110} fill="#1f7a3a">{`${fa(money)} میلیون دلار`}</Txt>
            </g>
            {Array.from({ length: Math.min(9, Math.floor(lerp(t, 74.8, 77.0, 0, 9))) }, (_, i) => (
              <g key={i} transform={`translate(${140 + (i % 3) * 300} ${1560 + Math.floor(i / 3) * 70}) scale(${pop(t, 74.8 + i * 0.24)})`}>
                <rect x={-120} y={-40} width={240} height={80} rx={6} fill="#7cc576" stroke={INK} strokeWidth={5} />
                <rect x={-30} y={-40} width={60} height={80} fill="#e9e3cc" stroke={INK} strokeWidth={3} />
              </g>
            ))}
          </Cam>
          <Vignette o={0.4} />
        </g>
      )}
    </Stage>
  );
};

// R 78.98–82.40: Abu Bakr al-Baghdadi, leader of ISIS — close-up in front of the black flag
const SR: React.FC = () => {
  const t = useT(78.98);
  return (
    <Stage>
      <rect width={W} height={H} fill="#141217" />
      <g transform="translate(110 260)" opacity={0.95}><IsFlag w={860} t={t} pole={false} /></g>
      <Cam z={lerp(t, 78.98, 82.4, 1.05, 1.18)} cy={1200}>
        <BagAt x={540} y={2450} h={1900} variant="hideout" mood="stern" blink={blinkAt(t, 5)} look={0} />
      </Cam>
      <rect x={0} y={1460} width={W} height={10} fill="#e2372b" opacity={lerp(t, 80.5, 80.9, 0, 1)} />
      <Flash t={t} at={78.98} d={0.25} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// S 82.40–88.60: that night Delta Force operators blow a hole in the compound wall
const SS: React.FC = () => {
  const t = useT(82.4);
  const boomK = lerp(t, 86.25, 87.6, 0, 1);
  const breach = t > 86.3 ? 1 : 0;
  const shake = t > 86.25 && t < 87.2 ? Math.sin(t * 90) * 14 : 0;
  return (
    <Stage>
      <g transform={`translate(${shake} ${shake * 0.6})`}>
        <Backdrop mood="night" horizon={1300} id="ss" />
        <Moon x={880} y={330} />
        <Cam z={lerp(t, 82.4, 86.2, 1.0, 1.12)} cy={1300}>
          {Array.from({ length: 6 }, (_, i) => <Olive key={i} x={60 + i * 190} y={1310} s={0.7} night />)}
          <Compound x={540} y={1500} s={1.0} night breach={breach} />
          {[0, 1, 2].map((i) => {
            const adv = lerp(t, 82.5, 85.0, 0, 1);
            const back = t > 85.9 ? lerp(t, 85.9, 86.2, 0, 1) : 0;
            return <DeltaAt key={i} x={1180 - i * 190 - adv * 330 + back * 160} y={1820 + (i % 2) * 40} h={560} id={`s${i}`} skin={(["light", "tan", "dark"] as const)[i]} beard={i !== 2} nvgDown laser={t < 86.2} flip />;
          })}
          {/* the charge on the wall, blinking */}
          {t > 85.0 && t < 86.3 && <g><rect x={260} y={1400} width={60} height={40} rx={4} fill="#c9a640" stroke={INK} strokeWidth={4} /><circle cx={290} cy={1395} r={8} fill={Math.floor(t * 8) % 2 ? "#ff3b30" : "#5a0000"} /></g>}
          <Boom x={290} y={1420} k={boomK} s={1.0} />
        </Cam>
        <Flash t={t} at={86.25} d={0.3} />
      </g>
      <Vignette o={0.5} />
    </Stage>
  );
};

// T 88.60–93.10: he runs with two children into a tunnel — a dead end
const Tunnel: React.FC<{ t: number; children?: React.ReactNode; end?: number }> = ({ t, children, end = 0 }) => (
  <g>
    <Backdrop mood="night" horizon={700} id="tun" />
    <rect x={0} y={700} width={W} height={1300} fill="#5a4636" />
    {Array.from({ length: 40 }, (_, i) => <ellipse key={i} cx={(i * 173) % W} cy={760 + ((i * 97) % 1100)} rx={18} ry={9} fill="#4a382a" />)}
    <Compound x={180} y={700} s={0.45} night />
    {/* the tunnel */}
    <path d="M -40 1180 H 960 Q 1010 1180 1010 1230 V 1500 Q 1010 1550 960 1550 H -40 Z" fill="#241a14" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${60 + i * 170} 1180 V 1550`} stroke="#3a2c20" strokeWidth={14} />)}
    {end > 0 && <g transform={`translate(975 1365) scale(${end})`}><rect x={-14} y={-150} width={28} height={300} fill="#e2372b" opacity={0.8} /></g>}
    {children}
    <path d={`M 0 ${1180 + Math.sin(t) * 2} H 0`} />
  </g>
);
const ST: React.FC = () => {
  const t = useT(88.6);
  const run = lerp(t, 89.6, 92.0, 0, 1);
  const bob = Math.abs(Math.sin(t * 9)) * 14;
  return (
    <Stage>
      <Cam z={2.0} cx={lerp(t, 89.4, 92.2, 380, 700)} cy={1300} dy={0}>
        <Tunnel t={t} end={pop(t, 91.9, 0.3)}>
          <BagAt x={120 + run * 700} y={1540 - bob} h={330} variant="hideout" mood="stern" blink={blinkAt(t)} />
          <CivilianAt x={40 + run * 690} y={1545 - bob * 0.6} h={200} kind="boy" />
          <CivilianAt x={-30 + run * 680} y={1545 - bob * 0.8} h={190} kind="boy" tone={0.5} />
        </Tunnel>
      </Cam>
      {t > 91.85 && <g transform={`translate(840 700) scale(${pop(t, 91.85)})`}><rect x={-170} y={-70} width={340} height={130} rx={24} fill="#e2372b" stroke={INK} strokeWidth={6} /><Txt x={0} y={22} s={70} fill="#fff">بن‌بست</Txt></g>}
      <Vignette o={0.5} />
    </Stage>
  );
};

// U 93.10–102.20: Conan the military dog goes after him; cornered, he sets off the bomb he carried
const SU: React.FC = () => {
  const t = useT(93.1);
  const dog = lerp(t, 93.2, 96.6, -350, 560);
  const boom = lerp(t, 100.15, 101.0, 0, 1);
  const blown = t > 100.3;
  // dust: fills the whole tunnel within half a second, then hangs there, thinning only a little
  const dust = t < 100.15 ? 0 : interpolate(t, [100.15, 100.7, 102.4], [0, 0.97, 0.72], { extrapolateRight: "clamp" });
  const shake = t > 100.15 && t < 101.2 ? Math.sin(t * 95) * 10 * (1 - (t - 100.15) / 1.05) : 0;
  const z = t < 96.8 ? 2.0 : t < 100.15 ? lerp(t, 96.8, 100.1, 2.15, 2.4) : 2.0;
  const cx = t < 96.8 ? lerp(t, 93.2, 96.6, 380, 720) : t < 100.15 ? 800 : 730;
  return (
    <Stage>
      <g transform={`translate(${shake} ${shake * 0.7})`}>
        <Cam z={z} cx={cx} cy={1330}>
          <Tunnel t={t} end={1}>
            {!blown && <BagAt x={860} y={1540} h={330} variant="hideout" mood="stern" blink={blinkAt(t, 3)} look={-1} />}
            {!blown && <CivilianAt x={930} y={1545} h={200} kind="boy" />}
            {!blown && <CivilianAt x={790} y={1545} h={190} kind="boy" tone={0.5} />}
            <Boom x={880} y={1380} k={boom} s={0.75} />
            {dust > 0 && (
              <g>
                <defs><clipPath id="tunDust"><path d="M -40 1180 H 960 Q 1010 1180 1010 1230 V 1500 Q 1010 1550 960 1550 H -40 Z" /></clipPath></defs>
                <g clipPath="url(#tunDust)">
                  <rect x={-40} y={1180} width={1060} height={370} fill="#9c8a74" opacity={dust * 0.75} />
                  {Array.from({ length: 34 }, (_, i) => {
                    const grow = lerp(t, 100.15 + (i % 6) * 0.05, 100.9 + (i % 6) * 0.1, 0.2, 1);
                    const x = 880 - ((i * 97) % 980) * grow + Math.sin(t * 1.3 + i) * 14;
                    const y = 1220 + ((i * 53) % 320) + Math.cos(t + i) * 8;
                    return <circle key={i} cx={x} cy={y} r={(50 + (i % 5) * 22) * (0.6 + grow * 0.6)} fill={i % 3 ? "#b3a28a" : "#8c7b66"} opacity={dust * 0.8} />;
                  })}
                </g>
                {/* dust bursting up through the ground above the dead end */}
                {Array.from({ length: 8 }, (_, i) => {
                  const k = lerp(t, 100.25 + i * 0.06, 101.6 + i * 0.1, 0, 1);
                  return <circle key={`u${i}`} cx={840 + (i % 4) * 45 - 60} cy={1170 - k * (160 + i * 30)} r={40 + k * 60} fill="#a8977f" opacity={(1 - k) * 0.8} />;
                })}
              </g>
            )}
            {/* Conan: runs in, barks, and after the blast stays where he is, hurt (lying low, no wagging) */}
            <g transform={`translate(${dog} ${blown ? 1440 : 1405})`}>
              <g transform={blown ? "rotate(6) scale(1 0.82)" : ""}>
                <Conan width={240} running={t < 96.6} run={(t * 1.8) % 1} bark={t > 96.6 && !blown ? (Math.sin(t * 12) + 1) / 2 : 0} wag={blown ? 0 : Math.sin(t * 10)} blink={blown ? 0.7 : blinkAt(t, 2)} />
              </g>
            </g>
            {blown && <ellipse cx={dog + 20} cy={1470} rx={170} ry={70} fill="#b3a28a" opacity={dust * 0.3} />}
          </Tunnel>
        </Cam>
      </g>
      {t > 94.5 && t < 97 && <g transform={`translate(300 860) scale(${pop(t, 94.55)})`}><rect x={-140} y={-60} width={280} height={110} rx={24} fill="#fff" stroke={INK} strokeWidth={6} /><Txt x={0} y={20} s={64}>کانن</Txt></g>}
      <Flash t={t} at={100.15} d={0.45} />
      <Vignette o={0.5} />
    </Stage>
  );
};


// V 102.20–108.10: in the morning the US president tells the cameras: "Abu Bakr al-Baghdadi is dead."
const SV: React.FC = () => {
  const t = useT(102.2);
  const close = lerp(t, 105.5, 105.9, 0, 1);
  const flashAt = (i: number) => { const k = (t * 30 + i * 53) % (23 + (i % 5) * 7); return k < 3 ? 1 - k / 3 : 0; };
  return (
    <Stage>
      <Cam z={lerp(t, 102.2, 105.5, 1.0, 1.08) + close * 0.7} cy={lerp(t, 102.2, 105.9, 1150, 780)}>
        <rect width={W} height={H} fill="#d9b76a" />
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 90} y={0} width={45} height={H} fill="#c9a659" />)}
        {[[150, "us"], [930, "us"]].map(([x], i) => (
          <g key={i} transform={`translate(${x} 0)`}>
            <path d="M 0 380 V 1400" stroke="#c9a640" strokeWidth={10} />
            <circle cx={0} cy={372} r={14} fill="#d4af37" stroke={INK} strokeWidth={3} />
            <g transform={`translate(${i ? -156 : 6} 400)`}>
              <path d="M 0 0 Q 70 30 150 0 V 300 Q 70 330 0 300 Z" fill="#fff" stroke={INK} strokeWidth={4} />
              {Array.from({ length: 7 }, (_, k) => <path key={k} d={`M 0 ${k * 43} Q 70 ${30 + k * 43} 150 ${k * 43} V ${k * 43 + 21} Q 70 ${51 + k * 43} 0 ${k * 43 + 21} Z`} fill="#b3261e" />)}
              <path d="M 0 0 Q 35 16 70 13 V 150 Q 35 152 0 150 Z" fill="#2c4a8a" />
            </g>
          </g>
        ))}
        <Place x={540} y={1560} h={1100}><Trump height={1100} talk={(t > 102.6 && t < 104.8) || (t > 105.8 && t < 107.9) ? talkAt(t) : 0} blink={blinkAt(t, 4)} look={0} /></Place>
        {[-90, -50, -10, 30, 70, 100].map((dx, i) => (
          <g key={i}><path d={`M ${540 + dx} 1250 L ${540 + dx * 0.4} 1190`} stroke="#222" strokeWidth={7} /><rect x={540 + dx * 0.4 - 16} y={1150 - (i % 3) * 8} width={32} height={46} rx={14} fill={["#333", "#c0392b", "#1f5fa8", "#444", "#e0b030", "#2a2a2a"][i]} stroke={INK} strokeWidth={4} /></g>
        ))}
        <path d="M 330 1250 H 750 L 720 1700 H 360 Z" fill="#6b4426" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        <rect x={310} y={1230} width={460} height={40} rx={8} fill="#7d522f" stroke={INK} strokeWidth={7} />
        <circle cx={540} cy={1420} r={80} fill="#2c4a8a" stroke="#d4af37" strokeWidth={10} />
        <circle cx={540} cy={1420} r={50} fill="#d4af37" opacity={0.7} />
        {Array.from({ length: 7 }, (_, i) => {
          const x = 70 + i * 160 + (i % 2) * 30, y = 1780 + (i % 3) * 40, f = flashAt(i);
          return (
            <g key={i}>
              <path d={`M ${x - 110} 1920 Q ${x - 100} ${y + 40} ${x} ${y + 30} Q ${x + 100} ${y + 40} ${x + 110} 1920 Z`} fill="#0d1226" />
              <circle cx={x} cy={y - 30} r={56} fill="#0d1226" />
              <g transform={`translate(${x + (i % 2 ? 40 : -60)} ${y - 150})`}><rect x={-46} y={-30} width={92} height={60} rx={10} fill="#141a30" /><circle r={18} fill="#0a0d1a" stroke="#3a4266" strokeWidth={4} />{f > 0 && <circle cx={27} cy={-38} r={40 + f * 90} fill="#fff" opacity={f} />}</g>
            </g>
          );
        })}
      </Cam>
      <Vignette o={0.35} />
    </Stage>
  );
};

// X 108.10–113.60: identity confirmed against the very same Camp Bucca DNA sample
const SX: React.FC = () => {
  const t = useT(108.1);
  const slide = lerp(t, 109.8, 111.6, 0, 1);
  const ok = pop(t, 112.0, 0.4);
  return (
    <Stage>
      <rect width={W} height={H} fill="#e9eef5" />
      {Array.from({ length: 20 }, (_, i) => <path key={i} d={`M 0 ${i * 100} H ${W} M ${i * 100} 0 V ${H}`} stroke="#d5dde8" strokeWidth={2} />)}
      <g transform={`translate(540 560) scale(${pop(t, 108.2)})`}>
        <path d="M -260 -150 H -60 L -30 -180 H 260 V 170 H -260 Z" fill="#e8c27a" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <rect x={-200} y={-90} width={400} height={90} rx={8} fill="#fff" stroke={INK} strokeWidth={4} />
        <Txt x={0} y={-28} s={50}>بوکا ۲۰۰۴</Txt>
        <Txt x={0} y={100} s={40} fill="#6b5a3e">نمونه DNA</Txt>
      </g>
      <Helix x={540 - 260 + slide * 160} y={1150} h={700} t={t} color="#3a86ff" color2="#8ab8ff" />
      <Helix x={540 + 260 - slide * 160} y={1150} h={700} t={t} color="#ff5c8a" color2="#ffb0c8" />
      <Txt x={280} y={820} s={56} o={1 - slide}>۲۰۰۴</Txt>
      <Txt x={800} y={820} s={56} o={1 - slide}>۲۰۱۹</Txt>
      {ok > 0 && (
        <g transform={`translate(540 1150) scale(${ok})`}>
          <circle r={170} fill="#2fa84f" stroke={INK} strokeWidth={8} />
          <path d="M -80 0 L -20 60 L 90 -60" stroke="#fff" strokeWidth={36} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </Stage>
  );
};

// Y 113.60–117.90: chance of error below one thousandth of a percent
const SY: React.FC = () => {
  const t = useT(113.6);
  const n = lerp(t, 115.2, 117.0, 0, 1);
  return (
    <Stage>
      <rect width={W} height={H} fill="#141a26" />
      <Txt x={540} y={620} s={70} fill="#9fb3d1" o={lerp(t, 113.7, 114.2, 0, 1)}>احتمال خطا</Txt>
      <g transform={`translate(540 900) scale(${pop(t, 115.2, 0.5)})`}>
        <rect x={-420} y={-150} width={840} height={260} rx={40} fill="#fff" stroke={INK} strokeWidth={8} />
        <Txt x={0} y={40} s={150} fill="#e2372b">{`< ۰٫۰۰۱٪`}</Txt>
      </g>
      {/* a bar: the error sliver is invisible against the whole */}
      <g transform="translate(140 1250)">
        <rect width={800} height={90} rx={45} fill="#2fa84f" stroke={INK} strokeWidth={6} opacity={lerp(t, 114.4, 115.0, 0, 1)} />
        <rect x={798 - n * 2} width={Math.max(0.5, n * 2)} height={90} fill="#e2372b" />
        <Txt x={400} y={190} s={46} fill="#9fb3d1" o={n}>۹۹٫۹۹۹٪ درست</Txt>
      </g>
    </Stage>
  );
};

// Z 117.90–123.20: 24 hours later he was buried at sea
const SZ: React.FC = () => {
  const t = useT(117.9);
  const sea = t > 119.9;
  const hand = lerp(t, 118.0, 119.8, 0, 720);
  // the coffin slides down a board off the ship's deck and drops into the sea
  const slide = lerp(t, 120.05, 120.6, 0, 1);
  const fall = interpolate(t, [120.6, 121.0], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.quad) });
  const sink = lerp(t, 121.0, 122.6, 0, 1);
  const cx0 = 600, cy0 = 1060, cx1 = 430, cy1 = 1160; // along the board
  const cx = fall > 0 ? cx1 - fall * 70 : cx0 + (cx1 - cx0) * slide;
  const cy = fall > 0 ? cy1 + fall * 250 + sink * 60 : cy0 + (cy1 - cy0) * slide;
  const rot = fall > 0 ? 30 + fall * 50 : 30;
  const splash = t > 121.0 ? lerp(t, 121.0, 121.7, 0, 1) : 0;
  return (
    <Stage>
      {!sea ? (
        <g>
          <rect width={W} height={H} fill="#1d2433" />
          <g transform="translate(540 900)">
            <circle r={330} fill="#fff" stroke={INK} strokeWidth={14} />
            {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M 0 -290 V -250`} stroke={INK} strokeWidth={10} transform={`rotate(${i * 30})`} />)}
            <path d="M 0 0 V -230" stroke={INK} strokeWidth={14} strokeLinecap="round" transform={`rotate(${hand})`} />
            <path d="M 0 0 V -160" stroke="#e2372b" strokeWidth={18} strokeLinecap="round" transform={`rotate(${hand / 12})`} />
            <circle r={18} fill={INK} />
          </g>
          <Card x={540} y={1450} text="۲۴ ساعت بعد" k={pop(t, 118.2)} size={100} bg="#ffcc33" />
        </g>
      ) : (
        <Cam z={lerp(t, 119.9, 123.2, 1.0, 1.08)} cy={1200}>
          <Backdrop mood="sunset" horizon={900} id="sz" />
          <rect x={0} y={900} width={W} height={1100} fill="#2f5a8a" />
          {Array.from({ length: 26 }, (_, i) => <path key={i} d={`M ${(i * 173 + t * 30) % 1200 - 60} ${940 + ((i * 97) % 940)} q 20 -10 40 0`} stroke="#8ab8e8" strokeWidth={5} fill="none" strokeLinecap="round" />)}
          {/* the warship, close, side on */}
          <g>
            <path d="M 520 1240 L 470 1040 H 1120 V 1240 Z" fill="#59657a" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
            <path d="M 470 1040 H 1120" stroke="#3d4657" strokeWidth={14} />
            <path d="M 700 1040 V 900 H 940 V 1040 M 780 900 V 820 H 880 V 900 M 830 820 V 720" fill="#6b778c" stroke={INK} strokeWidth={6} />
            {[740, 800, 860].map((x) => <rect key={x} x={x} y={930} width={34} height={26} rx={4} fill="#c9d6e8" stroke={INK} strokeWidth={3} />)}
            {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={560 + i * 90} cy={1110} r={10} fill="#3d4657" />)}
            {/* sailors at the rail */}
            {[640, 720].map((x, i) => <SoldierAt key={x} x={x} y={1040} h={170} kind="officer" skin={i ? "tan" : "light"} mood="neutral" flip />)}
            {/* the board */}
            <path d={`M ${cx0 + 60} ${cy0 - 30} L ${cx1 - 40} ${cy1 + 20}`} stroke="#8a6a44" strokeWidth={16} strokeLinecap="round" />
            <path d="M 520 1240 Q 800 1270 1120 1240" stroke="#cfe6ff" strokeWidth={6} fill="none" opacity={0.6} />
          </g>
          {/* the coffin, draped in white */}
          {sink < 1 && (
            <g transform={`translate(${cx} ${cy}) rotate(${rot})`} opacity={1 - sink}>
              <path d="M -110 -34 L 110 -34 L 120 0 L 110 34 L -110 34 L -120 0 Z" fill="#6b4426" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
              <path d="M -96 -38 L 96 -38 L 104 6 L -104 6 Z" fill="#f1ece1" stroke={INK} strokeWidth={4} />
            </g>
          )}
          {/* water line over the sinking coffin */}
          {fall >= 1 && <rect x={200} y={cy1 + 250 - 10} width={400} height={200} fill="#2f5a8a" />}
          {splash > 0 && splash < 1 && Array.from({ length: 9 }, (_, i) => {
            const a = Math.PI * (0.15 + (i / 8) * 0.7);
            return <circle key={i} cx={cx1 - 70 + Math.cos(a) * splash * 170 * (i % 2 ? 1 : -1)} cy={cy1 + 250 - Math.sin(a) * splash * 200 + splash * splash * 160} r={14 + (i % 3) * 6} fill="#e6f3ff" opacity={1 - splash} />;
          })}
          {[0, 1, 2].map((i) => { const k = ((t - 121.0) * 0.55 + i / 3) % 1; return t > 121.0 ? <ellipse key={i} cx={cx1 - 70} cy={cy1 + 260} rx={50 + k * 300} ry={14 + k * 70} fill="none" stroke="#cfe6ff" strokeWidth={6} opacity={1 - k} /> : null; })}
        </Cam>
      )}
      <Vignette o={0.4} />
    </Stage>
  );
};


// OUT 123.20–end: follow the page for more history stories
export const MajaraLogo: React.FC<{ s: number }> = ({ s }) => (
  <svg x={-200 * s} y={-260 * s} width={400 * s} height={520 * s} viewBox="340 250 400 520">
    <defs><mask id="mjm" maskUnits="userSpaceOnUse" x="340" y="250" width="400" height="520">
      <rect x="340" y="250" width="400" height="520" fill="black" />
      <path d="M453,285 Q540,238 627,285 L636,372 L444,372 Z" fill="white" />
      <ellipse cx="540" cy="408" rx="191" ry="27" fill="white" />
      <path d="M478,425 L602,425 L594,528 C578,562 502,562 486,528 Z" fill="white" />
      <path d="M390,585 L465,458 L512,612 L540,682 L568,612 L615,458 L690,585 L720,780 L360,780 Z" fill="white" />
      <path d="M520,562 L560,562 L568,612 L540,682 L512,612 Z" fill="white" />
      <rect x="440" y="372" width="200" height="16" fill="black" />
      <path d="M465,458 L442,608 L512,614" stroke="black" strokeWidth="9" fill="none" />
      <path d="M615,458 L638,608 L568,614" stroke="black" strokeWidth="9" fill="none" />
      <path d="M486,548 C510,566 570,566 594,548" stroke="black" strokeWidth="9" fill="none" />
      <path d="M540,682 L540,780" stroke="black" strokeWidth="8" />
      <circle cx="517" cy="767" r="10" fill="black" /><circle cx="563" cy="767" r="10" fill="black" />
    </mask></defs>
    <rect x="340" y="250" width="400" height="520" fill="#F4EAD5" mask="url(#mjm)" />
  </svg>
);
export const Avatar: React.FC<{ x: number; y: number; r: number; k: number; bg: string; children: React.ReactNode; id: string }> = ({ x, y, r, k, bg, children, id }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <defs><clipPath id={id}><circle r={r} /></clipPath></defs>
    <circle r={r + 7} fill="#F4EAD5" />
    <circle r={r} fill={bg} />
    <g clipPath={`url(#${id})`}><svg x={-r} y={-r * 1.05} width={r * 2} height={r * 2.36} viewBox="95 95 210 248">{children}</svg></g>
  </g>
) : null;
const SOut: React.FC = () => {
  const t = useT(123.2);
  const press = t > 126.45 && t < 126.75;
  const followed = t > 126.6;
  const tapX = lerp(t, 126.0, 126.45, 820, 600), tapY = lerp(t, 126.0, 126.45, 1420, 1290);
  return (
    <Stage>
      <defs>
        <linearGradient id="outBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b1524" /><stop offset="1" stopColor="#0f0c14" /></linearGradient>
        <linearGradient id="igBtn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f58529" /><stop offset="0.5" stopColor="#dd2a7b" /><stop offset="1" stopColor="#8134af" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#outBg)" />
      <circle cx={540} cy={900} r={420} fill="#2a2136" opacity={lerp(t, 123.2, 123.8, 0, 0.6)} />
      {/* the logo: small, simple */}
      <g transform={`translate(540 640) scale(${pop(t, 123.3, 0.45)})`}><MajaraLogo s={0.42} /></g>
      <text x={540} y={830} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={60} letterSpacing={1} fill="#F4EAD5" opacity={lerp(t, 123.5, 123.9, 0, 1)}>MajaraStory</text>
      {/* the cast, three small portraits */}
      <Avatar x={330} y={1040} r={78} k={pop(t, 123.75)} bg="#5b4a3a" id="avS"><Saddam variant="uniform" mood="neutral" height={800} /></Avatar>
      <Avatar x={540} y={1040} r={78} k={pop(t, 123.95)} bg="#3a3445" id="avB"><Baghdadi variant="caliph" height={800} /></Avatar>
      <Avatar x={750} y={1040} r={78} k={pop(t, 124.15)} bg="#2c4a8a" id="avT"><Trump height={800} /></Avatar>
      <Txt x={540} y={1210} s={40} fill="#cbbfd8" o={lerp(t, 124.4, 124.8, 0, 1)}>داستان‌های واقعی تاریخ</Txt>
      {/* follow button */}
      <g transform={`translate(540 1320) scale(${pop(t, 124.7) * (press ? 0.92 : 1)})`}>
        <rect x={-170} y={-46} width={340} height={92} rx={46} fill={followed ? "#3a3445" : "url(#igBtn)"} />
        <Txt x={0} y={15} s={42} fill="#fff">{followed ? "فالو شد" : "فالو کنید"}</Txt>
      </g>
      {t > 126.0 && t < 127.6 && (
        <g transform={`translate(${tapX} ${tapY})`}>
          {press && <circle r={38} fill="#fff" opacity={0.35} />}
          <path d="M 0 0 L 34 70 L 12 62 L 2 88 L -10 83 L 0 57 L -22 62 Z" fill="#fff" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        </g>
      )}
    </Stage>
  );
};


const SCENES: [number, number, React.FC][] = [
  [0, 5.3, SA], [5.3, 10.2, SB], [10.2, 12.65, SC], [12.65, 16.3, SD], [16.3, 18.6, SE], [18.6, 24.6, SF],
  [24.6, 27.0, SG], [27.0, 31.2, SH], [31.2, 34.1, SI], [34.1, 37.3, SJ], [37.3, 40.27, SK], [40.27, 48.4, SL],
  [48.4, 55.1, SM], [55.1, 59.0, SN], [59.0, 63.4, SO], [63.4, 68.66, SP], [68.66, 78.98, SQ], [78.98, 82.4, SR],
  [82.4, 88.6, SS], [88.6, 93.1, ST], [93.1, 102.2, SU], [102.2, 108.1, SV], [108.1, 113.6, SX], [113.6, 117.9, SY],
  [117.9, 123.2, SZ], [123.2, 999, SOut],
];

// ── captions: ≤3 words, the longest word in yellow; middle of the frame where the action is at the bottom
type Chunk = { a: number; b: number; words: string[]; key: number };
const CHUNKS: Chunk[] = (() => {
  const out: Chunk[] = [];
  let cur: [number, number, string][] = [];
  const flush = () => {
    if (!cur.length) return;
    const words = cur.map((w) => w[2]);
    const key = words.reduce((k, w, i) => (w.replace(/[«»،.:؟]/g, "").length > words[k].replace(/[«»،.:؟]/g, "").length ? i : k), 0);
    out.push({ a: cur[0][0], b: cur[cur.length - 1][1], words, key });
    cur = [];
  };
  for (const w of WORDS) {
    cur.push(w);
    if (/[،.:»؟]$/.test(w[2]) || cur.length >= 3 || w[1] - cur[0][0] > 1.1) flush();
  }
  flush();
  return out.map((c, i) => ({ ...c, b: i + 1 < out.length ? Math.min(out[i + 1].a, c.b + 1.2) : c.b + 0.6 }));
})();
const MID_CAPTIONS: [number, number][] = [
  [12.65, 16.3], // camp: detainees and the fence at the bottom
  [36.3, 37.3], // the courier on the road
  [40.27, 48.4], // arrest and interrogation
  [59.0, 63.4], // the compound and olive trees
  [82.4, 88.6], // the breach
  [88.6, 102.2], // the tunnel and Conan
];
const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const t = (frame / FPS) * SPEED;
  const c = CHUNKS.find((k) => t >= k.a && t < k.b);
  if (!c) return null;
  const pop2 = interpolate(t - c.a, [0, 0.12], [0.86, 1], { extrapolateRight: "clamp" });
  const mid = MID_CAPTIONS.some(([a, b]) => c.a >= o2n(a) && c.a < o2n(b));
  return (
    <AbsoluteFill style={mid ? { justifyContent: "center", alignItems: "center" } : { justifyContent: "flex-end", alignItems: "center", paddingBottom: 300 }}>
      <div style={{ direction: "rtl", fontFamily: FONT_NUM, fontSize: 58, lineHeight: 1.25, textAlign: "center", padding: "0 120px", whiteSpace: "nowrap", transform: `scale(${pop2})`,
        WebkitTextStroke: "9px #000", paintOrder: "stroke fill", textShadow: "0 5px 0 rgba(0,0,0,0.4)" }}>
        {c.words.map((w, i) => (
          <span key={i} style={{ color: i === c.key ? "#ffcc33" : "#ffffff" }}>{w.replace(/[«»]/g, "")}{i < c.words.length - 1 ? " " : ""}</span>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ── watermarks: same 15s cycle as video 01 (MajaraStory 5s, HamdelGap 5s, 5s nothing), placed a little lower and
// further in so Instagram's frame does not cover them. Slots that would sit on a character are listed in SKIP.
const WM_SLOTS = [1, 16, 31, 46, 61, 76, 91, 106];
const SPONSOR_SLOTS = [6, 21, 36, 51, 66, 81, 96];
const SKIP: number[] = [];
const slotOpacity = (t: number, slots: number[], len: number) =>
  Math.max(0, ...slots.filter((k) => !SKIP.includes(k)).map((k) => Math.min(1, Math.max(0, Math.min((t - k) * 2, (k + len - t) * 2)))));
const Watermark: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const end = V02_FRAMES / FPS;
  const o = slotOpacity(t, WM_SLOTS.filter((k) => k + 5 <= end), 5);
  const so = slotOpacity(t, SPONSOR_SLOTS.filter((k) => k + 5 <= end), 5);
  return (
    <>
      {o > 0 && <Img src={staticFile("watermark/MajaraStory-watermark.png")} style={{ position: "absolute", left: 70, top: 250, width: 268, height: 92, opacity: o }} />}
      {so > 0 && <div style={{ position: "absolute", left: 90, top: 260, opacity: so }}><HamdelWatermark v={HAMDEL_WM} /></div>}
    </>
  );
};

export const V02: React.FC<{ withAudio: boolean; clean?: boolean }> = ({ withAudio, clean }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => (
      <Sequence key={i} from={fr(a)} durationInFrames={fr(b) - fr(a)}><C /></Sequence>
    ))}
    <Captions />
    {!clean && <Watermark />}
    {withAudio && <Audio src={staticFile("vo2/narration-mark.mp3")} />}
  </AbsoluteFill>
);
