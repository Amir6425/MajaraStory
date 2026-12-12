import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONT_NUM } from "../fonts";
import { Gaddafi } from "../characters/Gaddafi";
import { Amazon, Idris, Jibril, LibyaFlag, Loyalist, Rebel, USOfficial } from "../characters/LibyaCast";
import { Saddam } from "../characters/Saddam";
import { Baghdadi } from "../characters/Baghdadi";
import { HAMDEL_WM, HamdelWatermark } from "../sponsor/HamdelWatermark";
import { Backdrop, H, INK, Moon, Palm, Place, W } from "../v01/props";
import { Boom, Card } from "../v02/props";
import { MajaraLogo, Polaroid } from "../v02/Video";
import { BedouinTent, CargoPlane, CITIES, Crate, FrontCar, GoldPistol, GreenBook, Jet, LibyaMap, Pin, Pipe, Plane, PredatorSide, Rafale, Rat, Tank, TopCar, TV, USFlag, geo } from "./props";
import { AUDIO_LEN, GREN, TMAP, WORDS } from "./words";

// Video 03 — how Gaddafi fell (Persian narration, voice: Mark). 1080x1920, 30 fps. Times = seconds of the voice file.
const FPS = 30;
const TAIL = 1.0;
export const V03_FRAMES = Math.round((AUDIO_LEN + TAIL) * FPS);
// Scene times below are seconds of the first take; TMAP carries them word by word onto the edited take that plays
// (new opening, the grenade insert, tighter pauses). o2n: old -> new seconds, n2o: new -> old.
const pl = (t: number, xs: number[], ys: number[]) => {
  if (t <= xs[0]) return ys[0] + (t - xs[0]);
  const n = xs.length - 1;
  if (t >= xs[n]) return ys[n] + (t - xs[n]);
  let lo = 0, hi = n;
  while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (xs[mid] <= t) lo = mid; else hi = mid; }
  const k = xs[hi] === xs[lo] ? 0 : (t - xs[lo]) / (xs[hi] - xs[lo]);
  return ys[lo] + k * (ys[hi] - ys[lo]);
};
const OX = TMAP.map((p) => p[0]), NX = TMAP.map((p) => p[1]);
const o2n = (t: number) => pl(t, OX, NX);
const n2o = (t: number) => pl(t, NX, OX);
const fr = (t: number) => Math.min(V03_FRAMES, Math.round(o2n(t) * FPS));
const useT = (t0: number) => n2o((useCurrentFrame() + fr(t0)) / FPS);
// the grenade insert runs on new seconds
const useTN = (t0: number) => t0 + useCurrentFrame() / FPS;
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
const Txt: React.FC<{ x: number; y: number; s: number; children: React.ReactNode; fill?: string; o?: number }> = ({ x, y, s, children, fill = INK, o = 1 }) => (
  <text x={x} y={y} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={s} fill={fill} opacity={o}>{children}</text>
);
const Badge: React.FC<{ x: number; y: number; k: number; text: string; bg?: string; fg?: string; s?: number; rot?: number }> = ({ x, y, k, text, bg = "#e2372b", fg = "#fff", s = 60, rot = 0 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
    <rect x={-(text.length * s * 0.32 + 40)} y={-s * 0.85} width={text.length * s * 0.64 + 80} height={s * 1.5} rx={s * 0.4} fill={bg} stroke={INK} strokeWidth={6} />
    <Txt x={0} y={s * 0.3} s={s} fill={fg}>{text}</Txt>
  </g>
) : null;
const G: React.FC<{ x: number; y: number; h: number; flip?: boolean; opacity?: number } & React.ComponentProps<typeof Gaddafi>> = ({ x, y, h, flip, opacity, ...p }) => (
  <Place x={x} y={y} h={h} flip={flip} opacity={opacity}><Gaddafi {...p} height={h} /></Place>
);
const At: React.FC<{ x: number; y: number; h: number; flip?: boolean; children: React.ReactElement<{ height?: number }> }> = ({ x, y, h, flip, children }) => (
  <Place x={x} y={y} h={h} flip={flip}>{React.cloneElement(children, { height: h })}</Place>
);
const FlagAt: React.FC<{ x: number; y: number; w: number; t: number; kind: "green" | "kingdom"; pole?: boolean }> = ({ x, y, w, t, kind, pole = true }) => (
  <g transform={`translate(${x} ${y})`}><LibyaFlag w={w} t={t} kind={kind} pole={pole} /></g>
);
// a map view: centre (lat, lon) and zoom
const MapView: React.FC<{ c: [number, number]; z: number; children?: React.ReactNode; labels?: boolean; hiLibya?: number; red?: { tunisia?: number; egypt?: number; libya?: number }; cy?: number }> = ({ c, z, children, labels, hiLibya, red, cy = 960 }) => {
  const [x, y] = geo(c[0], c[1]);
  return <g transform={`translate(540 ${cy}) scale(${z}) translate(${-x} ${-y})`}><LibyaMap labels={labels} hiLibya={hiLibya} red={red} />{children}</g>;
};
const Sand: React.FC<{ y: number; night?: boolean }> = ({ y, night }) => (
  <g>
    <rect x={0} y={y} width={W} height={H - y} fill={night ? "#3a3550" : "#e0c088"} />
    {Array.from({ length: 24 }, (_, i) => <path key={i} d={`M ${(i * 193) % W - 40} ${y + 40 + ((i * 89) % (H - y - 60))} q 30 -10 60 0`} stroke={night ? "#4a4566" : "#c9a66c"} strokeWidth={5} fill="none" strokeLinecap="round" />)}
  </g>
);

// ─────────────────────────────────────────────────────────────────────────────
// 0–5.5 hook: the Colonel in white and sunglasses before the green flag with his name on it; "how did he fall?" — the lens cracks
const S1: React.FC = () => {
  const t = useT(0);
  const crack = t > 4.3;
  return (
    <Stage>
      <Cam z={lerp(t, 0, 5.5, 1.0, 1.12)} cy={900}>
        <rect width={W} height={H} fill="#0f2a18" />
        {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M 540 900 L ${540 + Math.cos(i * 0.45) * 1400} ${900 + Math.sin(i * 0.45) * 1400}`} stroke="#1f9a3a" strokeWidth={120} opacity={0.12} />)}
        <g opacity={1 - lerp(t, 4.3, 5.2, 0, 0.7)}>
          <FlagAt x={170} y={330} w={740} t={t} kind="green" pole={false} />
          <g transform={`translate(540 ${545 + Math.sin(t * 3 + 6) * 5}) scale(${pop(t, 0.08, 0.4)})`}>
            <text x={0} y={0} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={124} fill="#fff" stroke="#0b3a18" strokeWidth={14} paintOrder="stroke" style={{ letterSpacing: 1 }}>معمر قذافی</text>
          </g>
        </g>
        <G x={540} y={2050} h={1450} variant="uniform" mood="proud" glasses look={lerp(t, 0, 3, -0.4, 0.3)} />
        {crack && (
          <g stroke="#fff" strokeWidth={4} opacity={0.9} fill="none">
            <path d="M 355 1035 l 30 25 l -10 30 l 28 22 M 385 1060 l 34 -12 M 375 1090 l -26 20" />
            <path d="M 690 1030 l -24 30 l 16 26 l -26 24 M 666 1060 l -36 -6" />
          </g>
        )}
      </Cam>
      <Badge x={215} y={1215} k={pop(t, 1.5) * (1 - lerp(t, 3.4, 3.7, 0, 1))} text="۴۲ سال" bg="#ffcc33" fg={INK} s={64} rot={-6} />
      <Flash t={t} at={4.3} d={0.2} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// 5.5–7.7 "1969" over a sepia Tripoli seafront
const S2: React.FC = () => {
  const t = useT(5.5);
  return (
    <Stage>
      <rect width={W} height={H} fill="#e9d7b0" />
      <rect x={0} y={1250} width={W} height={700} fill="#b9a27a" />
      {/* old town: domes and a minaret */}
      {[[120, 1250, 220], [360, 1250, 300], [640, 1250, 260], [900, 1250, 200]].map(([x, y, h], i) => (
        <g key={i} fill="#d6c29a" stroke="#8a7350" strokeWidth={5}>
          <rect x={x - 90} y={y - h} width={180} height={h} />
          {i % 2 === 0 && <path d={`M ${x - 60} ${y - h} A 60 60 0 0 1 ${x + 60} ${y - h} Z`} />}
          {[0, 1].map((k) => <rect key={k} x={x - 50 + k * 60} y={y - h + 60} width={36} height={50} fill="#8a7350" />)}
        </g>
      ))}
      <rect x={740} y={760} width={50} height={490} fill="#d6c29a" stroke="#8a7350" strokeWidth={5} />
      <path d="M 740 760 L 765 700 L 790 760 Z" fill="#d6c29a" stroke="#8a7350" strokeWidth={5} />
      {Array.from({ length: 20 }, (_, i) => <path key={i} d={`M ${(i * 131) % W} ${1300 + (i * 47) % 600} q 20 -8 40 0`} stroke="#8a7350" strokeWidth={4} fill="none" />)}
      <Card x={540} y={560} text="۱۹۶۹" k={pop(t, 5.6, 0.4)} size={220} bg="#ffcc33" />
      <rect width={W} height={H} fill="#8a6a3a" opacity={0.18} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// 7.7–11.95 King Idris, king of Libya — then on the map he flies off to Turkey for treatment
const S3: React.FC = () => {
  const t = useT(7.7);
  const map = t > 9.5;
  if (!map) {
    return (
      <Stage>
        <Backdrop mood="day" horizon={1500} id="s3a" />
        <rect width={W} height={H} fill="#e9dcc0" opacity={0.55} />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M 540 760 L ${540 + Math.cos(i * 0.52) * 1400} ${760 + Math.sin(i * 0.52) * 1400}`} stroke="#c9a640" strokeWidth={90} opacity={0.12} />)}
        <g transform={`translate(540 800) scale(${0.85 + pop(t, 7.72, 0.4) * 0.15})`}>
          <circle r={360} fill="#c9a640" opacity={0.35} />
          <circle r={330} fill="#efe4cc" stroke={INK} strokeWidth={9} />
          <defs><clipPath id="idc"><circle r={325} /></clipPath></defs>
          <g clipPath="url(#idc)"><At x={0} y={1060} h={1500}><Idris blink={blinkAt(t, 2)} talk={0} look={0.2} /></At></g>
          <circle r={330} fill="none" stroke="#c9a640" strokeWidth={10} />
        </g>
        <Badge x={540} y={1210} k={pop(t, 7.8)} text="ملک ادریس" bg="#fff" fg={INK} s={70} />
        <Badge x={540} y={1340} k={pop(t, 8.6)} text="پادشاه لیبی" bg="#1f8a3a" s={52} />
        <g transform={`translate(830 380) scale(${pop(t, 9.15) * 0.9})`}><FlagAt x={-120} y={-60} w={240} t={t} kind="kingdom" pole={false} /></g>
        <Vignette o={0.35} />
      </Stage>
    );
  }
  const p = lerp(t, 9.8, 11.4, 0, 1);
  const C: [number, number] = [35.6, 22.35];
  const [cx, cy] = geo(...C);
  const z = 1.1;
  const [ax, ay] = geo(...CITIES.tripoli), [bx, by] = geo(...CITIES.turkey);
  const qx = (ax + bx) / 2, qy = (ay + by) / 2 - 220;
  const bez = (k: number) => [(1 - k) ** 2 * ax + 2 * (1 - k) * k * qx + k * k * bx, (1 - k) ** 2 * ay + 2 * (1 - k) * k * qy + k * k * by];
  const [px, py] = bez(p), [px2, py2] = bez(Math.min(1, p + 0.01));
  const ang = (Math.atan2(py2 - py, px2 - px) * 180) / Math.PI;
  return (
    <Stage>
      <rect width={W} height={H} fill="#e9dcc0" />
      <g transform={`translate(540 860) scale(${z * lerp(t, 9.5, 11.95, 1, 1.06)}) translate(${-cx} ${-cy})`}>
        <LibyaMap labels hiLibya={0.6} />
        <path d={`M ${ax} ${ay} Q ${qx} ${qy} ${bx} ${by}`} stroke="#e2372b" strokeWidth={7} strokeDasharray="18 12" fill="none" opacity={0.25} />
        <path d={`M ${ax} ${ay} Q ${qx} ${qy} ${bx} ${by}`} stroke="#e2372b" strokeWidth={7} strokeDasharray="18 12" fill="none" pathLength={1} style={{ strokeDasharray: `${p} 1` }} />
        <Pin at={CITIES.tripoli} k={pop(t, 9.55)} label="لیبی" s={0.8} side="down" />
        <Pin at={CITIES.turkey} k={pop(t, 11.15)} label="ترکیه" s={0.8} />
        <Plane x={px} y={py} s={0.3} rot={ang} flip />
      </g>
      {/* the king travels with the plane: small portrait following it */}
      {(() => {
        const sx = 540 + (px - cx) * z * lerp(t, 9.5, 11.95, 1, 1.06), sy = 860 + (py - cy) * z * lerp(t, 9.5, 11.95, 1, 1.06);
        return (
          <g transform={`translate(${sx} ${sy + 150}) scale(${pop(t, 9.6)})`}>
            <circle r={84} fill="#efe4cc" stroke={INK} strokeWidth={6} />
            <defs><clipPath id="idc2"><circle r={80} /></clipPath></defs>
            <g clipPath="url(#idc2)"><At x={0} y={270} h={380}><Idris blink={blinkAt(t, 2)} talk={0} look={0.4} /></At></g>
            <path d="M 0 -84 L -14 -104 L 14 -104 Z" fill="#efe4cc" stroke={INK} strokeWidth={4} />
          </g>
        );
      })()}
      <Badge x={540} y={460} k={pop(t, 9.96)} text="برای درمان" bg="#fff" fg={INK} s={58} />
      <Vignette o={0.3} />
    </Stage>
  );
};

// 11.95–16.4 a 27-year-old captain and a few young officers
const S4: React.FC = () => {
  const t = useT(11.95);
  return (
    <Stage>
      <Backdrop mood="night" horizon={1350} id="s4" />
      <Moon x={860} y={360} />
      <Sand y={1350} night />
      <Cam z={lerp(t, 11.95, 16.4, 1.05, 1.15)} cy={1300}>
        {[[220, 1640, 620, 1], [860, 1650, 620, 2], [330, 1560, 520, 3], [760, 1570, 520, 4]].map(([x, y, h, s], i) => (
          <g key={i} opacity={t > 15.3 ? 1 : 0.0 + (t > 15.3 ? 1 : 0)}><At x={x} y={y} h={h} flip={i % 2 === 1}><Loyalist blink={blinkAt(t, s)} /></At></g>
        ))}
        <G x={540} y={1760} h={900} variant="young" mood="proud" blink={blinkAt(t, 1)} wave={lerp(t, 15.4, 15.8, 0, 0.6)} />
      </Cam>
      <Badge x={780} y={560} k={pop(t, 12.7)} text="سروان ۲۷ ساله" bg="#ffcc33" fg={INK} s={56} rot={-5} />
      <Vignette o={0.5} />
    </Stage>
  );
};

// 16.4–19.85 without a single shot: a tank with flowers before the palace, soldiers waving flags; the king's flag comes down, the green goes up
const S5: React.FC = () => {
  const t = useT(16.4);
  const swap = lerp(t, 18.3, 19.4, 0, 1);
  return (
    <Stage>
      <Backdrop mood="dusk" horizon={1300} id="s5" />
      <Sand y={1300} />
      {/* palace front */}
      <g>
        <rect x={180} y={820} width={720} height={480} fill="#efe6d2" stroke={INK} strokeWidth={7} />
        <path d="M 160 820 L 540 640 L 920 820 Z" fill="#d9c7a2" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        {Array.from({ length: 6 }, (_, i) => <rect key={i} x={230 + i * 112} y={880} width={40} height={420} fill="#e2d6bc" stroke={INK} strokeWidth={4} />)}
        <rect x={480} y={1150} width={120} height={150} rx={8} fill="#8a6a44" stroke={INK} strokeWidth={5} />
        <path d="M 540 640 V 420" stroke="#5a4a3a" strokeWidth={10} />
        <g transform={`translate(546 ${430 + swap * 160})`} opacity={1 - swap}><LibyaFlag w={200} t={t} kind="kingdom" pole={false} /></g>
        <g transform={`translate(546 ${590 - swap * 160})`} opacity={swap}><LibyaFlag w={200} t={t} kind="green" pole={false} /></g>
      </g>
      {/* soldiers with flags, marching in from the left and cheering */}
      {[0, 1, 2, 3].map((i) => {
        const x = lerp(t, 16.5 + i * 0.12, 17.6 + i * 0.12, -200 - i * 170, 110 + i * 150) ;
        const bob = Math.abs(Math.sin(t * 8 + i)) * (t < 17.8 ? 14 : 4);
        const h = i % 2 ? 470 : 520, y = 1640 + (i % 2) * 40;
        return (
          <g key={i}>
            {i !== 1 && <g><path d={`M ${x - h * 0.2} ${y - h - 150 - bob} V ${y - h * 0.3 - bob}`} stroke="#5a4a3a" strokeWidth={9} strokeLinecap="round" /><FlagAt x={x - h * 0.2 - 18} y={y - h - 140 - bob} w={150} t={t + i} kind="green" pole={false} /></g>}
            <At x={x} y={y - bob} h={h}><Loyalist blink={blinkAt(t, i)} talk={t > 18.0 ? talkAt(t + i) * 0.6 : 0} wave={i === 1 ? 0.5 + 0.25 * Math.sin(t * 6) : 0} /></At>
          </g>
        );
      })}
      <Tank x={lerp(t, 16.4, 17.8, 1300, 810)} y={1600} s={0.95} flowers />
      {t > 17.5 && (
        <g transform={`translate(300 520) scale(${pop(t, 17.6)})`}>
          <circle r={110} fill="#fff" stroke={INK} strokeWidth={8} />
          <path d="M -60 20 L 30 20 L 60 0 L 30 -20 L -60 -20 Z" fill="#c9a640" stroke={INK} strokeWidth={5} />
          <path d="M -80 -80 L 80 80" stroke="#e2372b" strokeWidth={22} strokeLinecap="round" />
          <Txt x={0} y={160} s={44} fill="#fff">بدون شلیک</Txt>
        </g>
      )}
      <Vignette o={0.4} />
    </Stage>
  );
};

// 19.85–23.85 "Brother Leader" and the Green Book
const S6: React.FC = () => {
  const t = useT(19.85);
  const book = t > 22.3;
  return (
    <Stage>
      <rect width={W} height={H} fill="#e8f0e0" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M 540 1000 L ${540 + Math.cos(i * 0.52) * 1500} ${1000 + Math.sin(i * 0.52) * 1500}`} stroke="#1f9a3a" strokeWidth={90} opacity={0.08} />)}
      <Cam z={book ? 1 : lerp(t, 19.85, 22.3, 1.0, 1.1)} cy={1100}>
        <G x={book ? 330 : 540} y={1950} h={book ? 1150 : 1350} variant="robe" mood="proud" blink={blinkAt(t, 3)} wave={!book ? lerp(t, 20.3, 20.7, 0, 0.8) : 0} />
      </Cam>
      {!book && <Badge x={540} y={480} k={pop(t, 20.6)} text="«برادر راهنما»" bg="#1f8a3a" s={78} />}
      {book && <GreenBook x={720} y={760} s={1.25} open={lerp(t, 22.6, 23.4, 0, 1)} rot={6} />}
      <Vignette o={0.3} />
    </Stage>
  );
};

// 23.85–28.0 female bodyguards and his Bedouin tent on every trip
const S7: React.FC = () => {
  const t = useT(23.85);
  return (
    <Stage>
      <Backdrop mood="day" horizon={1250} id="s7" />
      <Sand y={1250} />
      <g opacity={lerp(t, 25.7, 26.2, 0, 1)}><BedouinTent x={540} y={1300} s={1.3} /></g>
      <Palm x={90} y={1280} s={0.9} />
      <Palm x={1010} y={1270} s={0.8} />
      <Cam z={lerp(t, 23.85, 28, 1.0, 1.06)} cy={1500}>
        <G x={540} y={1840} h={900} variant="uniform" mood="proud" glasses blink={blinkAt(t, 1)} />
        <g opacity={lerp(t, 24.7, 25.1, 0, 1)}>
          <At x={220} y={1860} h={820}><Amazon blink={blinkAt(t, 4)} /></At>
          <At x={860} y={1860} h={820} flip><Amazon blink={blinkAt(t, 6)} /></At>
        </g>
      </Cam>
      <Badge x={540} y={520} k={pop(t, 24.8)} text="محافظ‌های زن" bg="#b3261e" s={56} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// 28.0–33.05 2003: Saddam caught in his hole — Gaddafi got scared
const S8: React.FC = () => {
  const t = useT(28.0);
  const scared = t > 31.6;
  return (
    <Stage>
      <rect width={W} height={H} fill="#2a1d18" />
      <Backdrop mood="dusk" horizon={1500} id="s8" />
      {!scared ? (
        <g>
          <Card x={540} y={430} text="۲۰۰۳" k={pop(t, 28.3, 0.4)} size={170} bg="#ffcc33" />
          <Polaroid x={lerp(t, 29.1, 29.7, -400, 540)} y={1080} k={t > 29.05 ? 1 : 0} rot={lerp(t, 29.1, 30, -18, -5)} />
        </g>
      ) : (
        <g>
          <Cam z={lerp(t, 31.6, 33.05, 1.05, 1.25)} cy={900}>
            <G x={540} y={2200} h={1700} variant="uniform" mood="scared" cap blink={blinkAt(t, 2)} look={lerp(t, 31.7, 32.6, -0.8, 0.8)} />
          </Cam>
          {[0, 1].map((i) => { const k = ((t - 31.7) * 0.9 + i * 0.5) % 1; return <path key={i} d={`M ${340 + i * 380} ${820 + k * 160} q 12 18 0 30 q -12 -12 0 -30 Z`} fill="#8ecbff" stroke={INK} strokeWidth={3} opacity={1 - k} />; })}
        </g>
      )}
      <Vignette o={0.45} />
    </Stage>
  );
};

// 33.05–37.35 days later he handed over his weapons programme: Gaddafi and his men hand the crates to US officials by a cargo plane
const S9: React.FC = () => {
  const t = useT(33.05);
  return (
    <Stage>
      <Backdrop mood="day" horizon={1180} id="s9" />
      <rect x={0} y={1180} width={W} height={740} fill="#a3a39a" />
      <path d="M 0 1230 H 1080" stroke="#8a8a82" strokeWidth={6} />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${i * 200 - 40} 1820 L ${i * 200 + 60} 1820`} stroke="#e8e4da" strokeWidth={10} />)}
      <Cam z={lerp(t, 33.05, 37.35, 1.0, 1.06)} cy={1300}>
        <CargoPlane x={560} y={1230} s={1.08} ramp={lerp(t, 33.1, 34.0, 0, 1)} t={t} />
        {/* the US side, right: flag + two officials */}
        <USFlag x={905} y={1010} w={150} t={t} />
        <At x={870} y={1660} h={540} flip><USOfficial blink={blinkAt(t, 1)} hair="grey" glasses tie="#1c2f6b" /></At>
        <At x={720} y={1690} h={560} flip><USOfficial blink={blinkAt(t, 3)} talk={t > 36.5 ? talkAt(t) * 0.5 : 0} wave={t > 36.4 ? lerp(t, 36.4, 36.8, 0, 0.55) : 0} /></At>
        {/* Gaddafi's side, left */}
        <At x={330} y={1690} h={520}><Loyalist blink={blinkAt(t, 5)} /></At>
        <G x={160} y={1700} h={600} variant="uniform" mood="neutral" glasses={false} blink={blinkAt(t, 2)} look={0.6} />
        {/* crates travel from Gaddafi's men to the Americans, then up the ramp */}
        {[0, 1, 2, 3, 4].map((i) => {
          const k = lerp(t, 34.2 + i * 0.32, 35.0 + i * 0.32, 0, 1);
          const x = 330 + k * 300 + (i % 2) * 20, y = 1640 - (i % 2) * 10 - Math.sin(k * Math.PI) * 50;
          return <Crate key={i} x={x} y={y} s={0.6} />;
        })}
        {[0, 1].map((i) => <Crate key={`p${i}`} x={250 + i * 60} y={1720} s={0.55} />)}
      </Cam>
      {t > 36.4 && (
        <g transform={`translate(540 560) rotate(-10) scale(${pop(t, 36.4, 0.3)})`}>
          <rect x={-250} y={-80} width={500} height={160} rx={18} fill="rgba(255,255,255,0.6)" stroke="#2fa84f" strokeWidth={14} />
          <Txt x={0} y={30} s={86} fill="#2fa84f">تحویل شد</Txt>
        </g>
      )}
      <Badge x={540} y={760} k={pop(t, 34.85)} text="سلاح‌های کشتار جمعی" bg="#e2372b" s={54} />
      <Vignette o={0.3} />
    </Stage>
  );
};

// 37.35–41.55 2011: the Arab Spring rolls from Tunisia and Egypt into Libya
const S10: React.FC = () => {
  const t = useT(37.35);
  return (
    <Stage>
      <MapView c={[31.5, 20.5]} z={lerp(t, 37.35, 41.55, 0.85, 1.0)} red={{ tunisia: lerp(t, 39.4, 39.9, 0, 1), egypt: lerp(t, 39.9, 40.4, 0, 1), libya: lerp(t, 40.5, 41.0, 0, 1) }} />
      <Card x={540} y={420} text="۲۰۱۱" k={pop(t, 37.9, 0.4) * (1 - lerp(t, 39.2, 39.5, 0, 1))} size={170} bg="#ffcc33" />
      {t > 39.3 && <Badge x={540} y={420} k={pop(t, 39.4)} text="بهار عربی" bg="#e2372b" s={70} />}
      <Vignette o={0.3} />
    </Stage>
  );
};

// 41.55–45.4 Benghazi rises: pin, then the crowd with the old tricolour
const S11: React.FC = () => {
  const t = useT(41.55);
  const crowd = t > 42.9;
  return (
    <Stage>
      {!crowd ? (
        <MapView c={CITIES.benghazi} z={lerp(t, 41.55, 42.9, 1.2, 2.0)}>
          <Pin at={CITIES.benghazi} k={pop(t, 41.9)} label="بنغازی" s={0.6} />
        </MapView>
      ) : (
        <g>
          <Backdrop mood="day" horizon={1200} id="s11" />
          <rect x={0} y={1200} width={W} height={800} fill="#cdbb98" />
          <Cam z={lerp(t, 42.9, 45.4, 1.0, 1.08)} cy={1500}>
            {[[160, 1080], [520, 1000], [880, 1060]].map(([x, y], i) => <FlagAt key={i} x={x - 100} y={y} w={220} t={t + i} kind="kingdom" />)}
            {Array.from({ length: 7 }, (_, i) => (
              <At key={i} x={60 + i * 160} y={1720 + (i % 2) * 60} h={560}><Rebel tone={(i % 3) / 2} blink={blinkAt(t, i)} wave={(Math.sin(t * 5 + i) + 1) / 2 * 0.9} rifle={i % 3 === 0} beard={i % 2 === 0} /></At>
            ))}
          </Cam>
        </g>
      )}
      <Vignette o={0.35} />
    </Stage>
  );
};

// 45.4–51.15 on TV (head and chest, finger raised): "alley by alley, house by house"; he calls them rats
const S12: React.FC = () => {
  const t = useT(45.4);
  const rats = t > 48.9;
  const pt = lerp(t, 45.55, 45.95, 0, 1) * (1 - lerp(t, 50.9, 51.1, 0, 1));
  return (
    <Stage>
      <rect width={W} height={H} fill="#2a2320" />
      {/* wallpaper and a sideboard */}
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${i * 150} 0 V 1500`} stroke="#332a26" strokeWidth={40} />)}
      <rect x={0} y={1500} width={W} height={420} fill="#4a3a2e" />
      <rect x={60} y={1370} width={960} height={80} rx={10} fill="#6a4a30" stroke={INK} strokeWidth={6} />
      {/* rabbit-ears antenna */}
      <g stroke={INK} strokeLinecap="round">
        <path d="M 540 520 L 380 290" strokeWidth={9} /><path d="M 540 520 L 720 300" strokeWidth={9} />
        <circle cx={380} cy={290} r={12} fill="#c9a640" strokeWidth={4} /><circle cx={720} cy={300} r={12} fill="#c9a640" strokeWidth={4} />
        <ellipse cx={540} cy={526} rx={70} ry={24} fill="#3a3530" strokeWidth={5} />
      </g>
      <TV x={150} y={600} w={780} h={640} id="tv12">
        <rect width={780} height={640} fill="#1a5a2c" />
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M 390 640 L ${390 + Math.cos(-Math.PI + i * 0.35) * 900} ${640 + Math.sin(-Math.PI + i * 0.35) * 900}`} stroke="#237a3a" strokeWidth={50} opacity={0.5} />)}
        <g transform="translate(390 0)"><Place x={0} y={790} h={880}><Gaddafi variant="robe" mood="stern" height={880} talk={!rats || t < 50.85 ? talkAt(t) : 0} blink={blinkAt(t, 2)} point={pt} look={0.1} /></Place></g>
        <rect x={0} y={560} width={780} height={80} fill="#c8202f" />
        <text x={390} y={614} textAnchor="middle" direction="rtl" fontFamily={FONT_NUM} fontSize={42} fill="#fff">«کوچه به کوچه، خونه به خونه»</text>
        <g transform="translate(700 50)"><circle r={12} fill="#e2372b" opacity={Math.floor(t * 2) % 2 ? 1 : 0.3} /><text x={-22} y={12} textAnchor="end" fontFamily={FONT_NUM} fontSize={30} fill="#fff">زنده</text></g>
        <rect width={780} height={640} fill="url(#tvGlare)" />
      </TV>
      <defs><linearGradient id="tvGlare" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={0.12} /><stop offset="0.4" stopColor="#fff" stopOpacity={0} /></linearGradient></defs>
      {/* knobs and speaker on the bezel */}
      {[0, 1].map((i) => <circle key={i} cx={210 + i * 70} cy={1275} r={16} fill="#8a7a6a" stroke={INK} strokeWidth={4} />)}
      {Array.from({ length: 6 }, (_, i) => <path key={`g${i}`} d={`M ${600 + i * 30} 1262 V 1290`} stroke="#1a1714" strokeWidth={8} strokeLinecap="round" />)}
      {/* rats run in head first */}
      {rats && [0, 1, 2].map((i) => <Rat key={i} x={lerp(t, 49.0 + i * 0.2, 50.2 + i * 0.2, -150, 260 + i * 260)} y={1650 + (i % 2) * 60 + Math.abs(Math.sin(t * 14 + i)) * -8} s={0.85} flip />)}
      {t > 50.4 && <Badge x={540} y={1500} k={pop(t, 50.45)} text="«موش‌ها»" bg="#fff" fg={INK} s={70} />}
      <Vignette o={0.5} />
    </Stage>
  );
};

// 51.15–56.95 NATO jets join; that summer Tripoli falls
const S13: React.FC = () => {
  const t = useT(51.15);
  return (
    <Stage>
      <MapView c={[32.8, 16.5]} z={lerp(t, 51.15, 56.95, 1.6, 2.3)}>
        <Pin at={CITIES.tripoli} k={pop(t, 55.1)} label="طرابلس" s={0.55} color={t > 55.7 ? "#e2372b" : "#888"} />
        {t > 55.7 && (() => { const [x, y] = geo(...CITIES.tripoli); return <circle cx={x} cy={y - 30} r={lerp(t, 55.7, 56.6, 0, 120)} fill="none" stroke="#e2372b" strokeWidth={6} opacity={lerp(t, 55.7, 56.6, 1, 0)} />; })()}
      </MapView>
      {[0, 1, 2].map((i) => <Jet key={i} x={lerp(t, 51.3 + i * 0.25, 54.8 + i * 0.25, -400, 1500)} y={560 + i * 170} s={0.7 - i * 0.1} rot={-6} flip />)}
      <Badge x={540} y={470} k={pop(t, 52.0) * (1 - lerp(t, 54.8, 55.0, 0, 1))} text="ناتو" bg="#2c4a8a" s={80} />
      <Vignette o={0.3} />
    </Stage>
  );
};

// 56.95–62.95 Gaddafi vanished… he had gone to his home town, Sirte
const S14: React.FC = () => {
  const t = useT(56.95);
  const map = t > 58.6;
  const p = lerp(t, 60.4, 61.7, 0, 1);
  const [ax, ay] = geo(...CITIES.tripoli), [bx, by] = geo(...CITIES.sirte);
  return (
    <Stage>
      {!map ? (
        <g>
          <rect width={W} height={H} fill="#16131c" />
          <g opacity={1 - lerp(t, 57.4, 58.2, 0, 1)}><G x={540} y={1800} h={1050} variant="old" mood="stern" blink={blinkAt(t)} /></g>
          <Txt x={540} y={1150} s={260} fill="#fff" o={lerp(t, 57.6, 58.2, 0, 1)}>؟</Txt>
        </g>
      ) : (
        <MapView c={[31.9, 15.2]} z={2.4}>
          <path d={`M ${ax} ${ay} Q ${(ax + bx) / 2} ${(ay + by) / 2 - 60} ${bx} ${by}`} stroke="#e2372b" strokeWidth={4} strokeDasharray="10 7" fill="none" opacity={p > 0 ? 1 : 0} style={{ strokeDasharray: "10 7" }} />
          <Pin at={CITIES.tripoli} k={1} label="طرابلس" s={0.45} color="#888" side="left" />
          <Pin at={CITIES.sirte} k={pop(t, 61.6)} label="سرت" s={0.55} />
          {p > 0 && p < 1 && (() => { const x = ax + (bx - ax) * p, y = ay + (by - ay) * p - Math.sin(p * Math.PI) * 30; return <circle cx={x} cy={y} r={8} fill="#e2372b" />; })()}
        </MapView>
      )}
      <Vignette o={0.4} />
    </Stage>
  );
};

// 62.95–69.75 20 Oct 2011, dawn over Sirte; then a 75-vehicle convoy races through the desert straight at the camera
const HZ = 840; // horizon of the convoy road
const depthY = (d: number) => HZ + 1250 * d * d;
const depthS = (d: number) => 0.03 + 1.15 * d * d;
const roadHalf = (d: number) => 14 + 720 * d * d;
const S15: React.FC = () => {
  const t = useT(62.95);
  const road = t > 65.55;
  const n = Math.round(lerp(t, 66.38, 67.33, 0, 75));
  if (!road) {
    const sun = lerp(t, 62.95, 65.55, 0, 1);
    return (
      <Stage>
        <defs>
          <linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2b2d5c" /><stop offset="0.55" stopColor="#c8607a" /><stop offset="0.85" stopColor="#ffb36b" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#dawn)" />
        {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(i * 263) % W} cy={(i * 97) % 600} r={2 + (i % 3)} fill="#fff" opacity={0.6 * (1 - sun)} />)}
        <circle cx={700} cy={1380 - sun * 160} r={110} fill="#ffe08a" />
        <circle cx={700} cy={1380 - sun * 160} r={180} fill="#ffe08a" opacity={0.25} />
        {/* Sirte skyline */}
        <path d="M 0 1400 L 0 1290 L 80 1290 L 80 1250 L 150 1250 L 150 1300 L 220 1300 Q 260 1210 300 1300 L 340 1300 L 340 1120 L 352 1100 L 364 1120 L 364 1300 L 430 1300 L 430 1260 L 520 1260 L 520 1310 L 600 1310 Q 650 1230 700 1310 L 780 1310 L 780 1240 L 880 1240 L 880 1300 L 960 1300 L 960 1270 L 1080 1270 L 1080 1400 Z" fill="#3a2a40" />
        {[[150, 1300], [910, 1300], [1010, 1270]].map(([x, y], i) => <Palm key={i} x={x} y={y + 10} s={0.55} />)}
        <path d="M 0 1400 Q 300 1360 540 1400 T 1080 1390 L 1080 1920 L 0 1920 Z" fill="#c98a5a" />
        <path d="M 0 1560 Q 400 1500 700 1560 T 1080 1540 L 1080 1920 L 0 1920 Z" fill="#b5764a" />
        {[[180, 1180], [430, 1220], [810, 1200]].map(([x, y], i) => <rect key={`w${i}`} x={x} y={y + 40} width={14} height={18} fill="#ffcc66" opacity={0.8} />)}
        <Badge x={540} y={1460} k={pop(t, 62.2)} text="سرت" bg="#fff" fg={INK} s={56} />
        <Card x={540} y={760} text="۲۰ اکتبر ۲۰۱۱" k={pop(t, 63.1, 0.4)} size={110} bg="#fff" />
        <Vignette o={0.4} />
      </Stage>
    );
  }
  const tt = t - 65.55;
  const cars = Array.from({ length: 11 }, (_, i) => {
    const ph = (i * 0.0909 + tt * 0.085) % 1;
    return { i, d: 0.04 + ph * 1.12, lane: i % 2 ? 0.42 : -0.38 };
  }).sort((a, b) => a.d - b.d);
  const shake = Math.sin(t * 41) * 3;
  return (
    <Stage>
      <defs>
        <linearGradient id="dsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5fa6dd" /><stop offset="1" stopColor="#f3dcb0" /></linearGradient>
        <linearGradient id="dsand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8c88e" /><stop offset="1" stopColor="#d6a463" /></linearGradient>
      </defs>
      <g transform={`translate(0 ${shake})`}>
        <rect width={W} height={HZ + 2} fill="url(#dsky)" />
        <circle cx={860} cy={300} r={70} fill="#fff7d0" /><circle cx={860} cy={300} r={130} fill="#fff7d0" opacity={0.25} />
        <path d={`M 0 ${HZ} L 0 ${HZ - 60} L 90 ${HZ - 90} L 170 ${HZ - 50} L 300 ${HZ - 70} L 360 ${HZ - 20} L 700 ${HZ - 30} L 780 ${HZ - 100} L 860 ${HZ - 110} L 940 ${HZ - 60} L 1080 ${HZ - 80} L 1080 ${HZ} Z`} fill="#c99a6a" opacity={0.7} />
        <rect y={HZ} width={W} height={H - HZ} fill="url(#dsand)" />
        {/* dunes */}
        <path d={`M 0 ${HZ + 60} Q 200 ${HZ + 10} 380 ${HZ + 70} L 0 ${HZ + 140} Z`} fill="#dcb67a" />
        <path d={`M 1080 ${HZ + 80} Q 880 ${HZ + 10} 680 ${HZ + 80} L 1080 ${HZ + 170} Z`} fill="#dcb67a" />
        <path d={`M 0 ${HZ + 330} Q 160 ${HZ + 200} 300 ${HZ + 320} L 0 ${HZ + 520} Z`} fill="#cf9f60" />
        <path d={`M 1080 ${HZ + 300} Q 930 ${HZ + 190} 780 ${HZ + 310} L 1080 ${HZ + 520} Z`} fill="#cf9f60" />
        {/* road in perspective */}
        <path d={`M ${540 - roadHalf(0)} ${depthY(0)} L ${540 + roadHalf(0)} ${depthY(0)} L ${540 + roadHalf(1.2)} ${depthY(1.2)} L ${540 - roadHalf(1.2)} ${depthY(1.2)} Z`} fill="#6e665c" />
        <path d={`M ${540 - roadHalf(0)} ${depthY(0)} L ${540 - roadHalf(1.2)} ${depthY(1.2)} M ${540 + roadHalf(0)} ${depthY(0)} L ${540 + roadHalf(1.2)} ${depthY(1.2)}`} stroke="#e8dcc0" strokeWidth={6} />
        {Array.from({ length: 10 }, (_, i) => {
          const u = (i / 10 + tt * 0.35) % 1, d0 = u * 1.2, d1 = Math.min(1.2, d0 + 0.05);
          return <path key={i} d={`M 540 ${depthY(d0)} L 540 ${depthY(d1)}`} stroke="#f2ead6" strokeWidth={2 + 16 * d0 * d0} />;
        })}
        {/* roadside stones and scrub, rushing past */}
        {Array.from({ length: 14 }, (_, i) => {
          const u = (i / 14 + tt * 0.3) % 1, d = u * 1.15, side = i % 2 ? 1 : -1;
          const x = 540 + side * roadHalf(d) * (1.35 + (i % 3) * 0.25), y = depthY(d), s = depthS(d);
          return i % 3 ? <ellipse key={`r${i}`} cx={x} cy={y} rx={60 * s} ry={22 * s} fill="#a98456" /> : <g key={`r${i}`} transform={`translate(${x} ${y}) scale(${s})`}><path d="M 0 0 Q -40 -60 -70 -40 M 0 0 Q -10 -80 10 -90 M 0 0 Q 40 -60 70 -50" stroke="#7a7a3a" strokeWidth={14} fill="none" strokeLinecap="round" /></g>;
        })}
        {/* the convoy: from the horizon straight at the camera */}
        {cars.map(({ i, d, lane }) => (
          <g key={i} opacity={Math.min(1, (d - 0.04) * 12)}>
            <circle cx={540 + lane * roadHalf(d)} cy={depthY(d) - 90 * depthS(d)} r={150 * depthS(d)} fill="#ead6aa" opacity={0.35} />
            <FrontCar x={540 + lane * roadHalf(d)} y={depthY(d)} s={depthS(d)} t={t + i} color={["#ece7dc", "#d9cfb8", "#f2f0ea", "#c9bfa6"][i % 4]} gun={i % 3 === 1} flag={i % 4 === 2} lights={i % 2 === 0} />
          </g>
        ))}
        {/* dust haze over the road */}
        {Array.from({ length: 6 }, (_, i) => <ellipse key={`h${i}`} cx={(i * 230 + tt * 60) % 1300 - 100} cy={HZ + 40} rx={220} ry={50} fill="#f0dcb0" opacity={0.4} />)}
      </g>
      <g transform={`translate(830 420) scale(${pop(t, 66.38)})`}>
        <rect x={-170} y={-120} width={340} height={210} rx={28} fill="#fff" stroke={INK} strokeWidth={8} />
        <Txt x={0} y={20} s={124}>{n.toLocaleString("fa-IR")}</Txt>
        <Txt x={0} y={74} s={42}>ماشین</Txt>
      </g>
      <Vignette o={0.35} />
    </Stage>
  );
};

// 69.75–73.75 a US drone, French Rafales, then the drone feed: the convoy is hit
const S16: React.FC = () => {
  const t = useT(69.75);
  const sky = (bg: string) => (
    <defs>
      <linearGradient id={bg} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f86c9" /><stop offset="1" stopColor="#bfe0f5" /></linearGradient>
    </defs>
  );
  if (t < 71.2) {
    // the drone, flying right (camera tracks it: clouds and ground slide left)
    const k = t - 69.75;
    return (
      <Stage>
        {sky("s16a")}
        <rect width={W} height={H} fill="url(#s16a)" />
        <path d={`M 0 1500 L 1080 1460 L 1080 1920 L 0 1920 Z`} fill="#dcb57a" />
        {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${((i * 260 - k * 160) % 1400 + 1400) % 1400 - 200} ${1530 + (i % 3) * 90} q 60 -30 120 0`} stroke="#c49a5e" strokeWidth={8} fill="none" strokeLinecap="round" />)}
        {[[200, 420, 1], [760, 700, 0.8], [420, 1100, 1.2], [980, 1250, 0.9]].map(([x, y, s], i) => (
          <g key={i} transform={`translate(${((x - k * 260 * s) % 1500 + 1500) % 1500 - 200} ${y}) scale(${s})`} opacity={0.9}>
            <ellipse cx={0} cy={0} rx={130} ry={46} fill="#fff" /><ellipse cx={-60} cy={-20} rx={70} ry={50} fill="#fff" /><ellipse cx={50} cy={-28} rx={80} ry={60} fill="#fff" />
          </g>
        ))}
        <PredatorSide x={lerp(t, 69.75, 71.2, 380, 640)} y={900 + Math.sin(t * 2.4) * 18} s={2.1} rot={-3} t={t} />
        <Badge x={540} y={560} k={pop(t, 70.08)} text="پهپاد آمریکایی" bg="#1d3f7a" s={58} />
        <Vignette o={0.3} />
      </Stage>
    );
  }
  if (t < 72.45) {
    // two French Rafales scream past, noses first, left to right
    const k = t - 71.2;
    return (
      <Stage>
        {sky("s16b")}
        <rect width={W} height={H} fill="url(#s16b)" />
        <g transform={`rotate(-6 540 960)`}>
          <path d="M -200 1560 L 1300 1560 L 1300 2200 L -200 2200 Z" fill="#d9b072" />
          {Array.from({ length: 10 }, (_, i) => <rect key={i} x={((i * 190 - k * 1600) % 1700 + 1700) % 1700 - 300} y={1600 + (i % 4) * 70} width={120} height={8} rx={4} fill="#c39556" />)}
        </g>
        {Array.from({ length: 9 }, (_, i) => <rect key={`c${i}`} x={((i * 300 - k * 2600) % 1800 + 1800) % 1800 - 400} y={250 + i * 140} width={260} height={10} rx={5} fill="#fff" opacity={0.6} />)}
        <path d={`M ${-400 + (t - 71.2) * 1500 - 420} ${1050} L ${-400 + (t - 71.2) * 1500 - 1700} 1080`} stroke="#fff" strokeWidth={12} opacity={0.7} strokeLinecap="round" />
        <Rafale x={-400 + (t - 71.2) * 1500} y={1080 - (t - 71.2) * 100} s={1.9} rot={-4} t={t} />
        <Rafale x={-750 + (t - 71.2) * 1500} y={740 - (t - 71.2) * 80} s={1.15} rot={-4} t={t + 0.3} />
        <g transform={`translate(540 520) scale(${pop(t, 71.3)})`}>
          <rect x={-190} y={-60} width={380} height={110} rx={24} fill="#fff" stroke={INK} strokeWidth={7} />
          <rect x={-160} y={-36} width={30} height={62} fill="#2a4fa0" /><rect x={-130} y={-36} width={30} height={62} fill="#fff" stroke="#ddd" strokeWidth={1} /><rect x={-100} y={-36} width={30} height={62} fill="#e2372b" />
          <Txt x={50} y={20} s={56}>فرانسه</Txt>
        </g>
        <Vignette o={0.3} />
      </Stage>
    );
  }
  // drone feed (greyscale thermal look), lock on, two strikes
  const k = t - 72.45;
  const hit1 = lerp(t, 72.95, 73.75, 0, 1), hit2 = lerp(t, 73.2, 73.9, 0, 1);
  return (
    <Stage>
      <rect width={W} height={H} fill="#7c8070" />
      {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(i * 211) % W} cy={(i * 157) % H} r={20 + (i % 5) * 16} fill={i % 2 ? "#6f7363" : "#888c7c"} />)}
      <path d="M -100 1500 L 1180 700" stroke="#4a4c44" strokeWidth={150} />
      <path d="M -100 1500 L 1180 700" stroke="#9a9c90" strokeWidth={4} strokeDasharray="40 40" />
      {Array.from({ length: 8 }, (_, i) => {
        const x = 120 + i * 130 + k * 70, y = 1500 - (x + 100) * (800 / 1280);
        return <TopCar key={i} x={x} y={y + (i % 2 ? 26 : -26)} s={0.9} rot={-32} color={i % 2 ? "#e4e4dc" : "#c8c8c0"} />;
      })}
      {/* missile streaks */}
      {t > 72.75 && t < 72.98 && <path d={`M 1080 0 L ${lerp(t, 72.75, 72.95, 1000, 560)} ${lerp(t, 72.75, 72.95, 80, 1090)}`} stroke="#fff" strokeWidth={8} opacity={0.8} />}
      {t > 73.02 && t < 73.22 && <path d={`M 1080 200 L ${lerp(t, 73.02, 73.2, 1000, 760)} ${lerp(t, 73.02, 73.2, 260, 960)}`} stroke="#fff" strokeWidth={8} opacity={0.8} />}
      <Boom x={560} y={1090} k={hit1} s={0.85} />
      <Boom x={760} y={960} k={hit2} s={0.65} />
      {/* HUD */}
      <g stroke="#fff" strokeWidth={4} fill="none" opacity={0.85}>
        <circle cx={540} cy={960} r={90} /><path d="M 540 820 V 900 M 540 1020 V 1100 M 400 960 H 480 M 600 960 H 680" />
        <path d="M 60 300 h 80 M 60 300 v 80 M 1020 300 h -80 M 1020 300 v 80 M 60 1500 h 80 M 60 1500 v -80 M 1020 1500 h -80 M 1020 1500 v -80" />
      </g>
      {t < 72.95 && <g transform="translate(560 1090)" stroke="#ff3b30" strokeWidth={8} fill="none" opacity={Math.floor(t * 8) % 2 ? 1 : 0.4}><rect x={-130} y={-90} width={260} height={180} /></g>}
      <text x={90} y={1570} fontFamily="monospace" fontSize={34} fill="#fff">31°12'N  16°35'E</text>
      <text x={990} y={1570} textAnchor="end" fontFamily="monospace" fontSize={34} fill={t < 72.95 ? "#ff3b30" : "#fff"}>{t < 72.95 ? "TGT LOCK" : "IMPACT"}</text>
      <circle cx={110} cy={420} r={14} fill="#ff3b30" opacity={Math.floor(t * 3) % 2 ? 1 : 0.2} /><text x={140} y={432} fontFamily="monospace" fontSize={34} fill="#fff">REC</text>
      {Array.from({ length: 20 }, (_, i) => <rect key={`n${i}`} x={0} y={(i * 97 + Math.floor(t * 30) * 53) % H} width={W} height={2} fill="#fff" opacity={0.08} />)}
      <Flash t={t} at={72.95} d={0.25} />
      <Vignette o={0.55} />
    </Stage>
  );
};

// 73.75–80.05 he and a few guards run on foot and hide in two drainage pipes under the road
const S17: React.FC = () => {
  const t = useT(73.75);
  const pipes = t > 76.9;
  const run = lerp(t, 73.8, 76.9, 0, 1);
  const crawl = lerp(t, 78.4, 79.6, 0, 1);
  const bob = Math.abs(Math.sin(t * 9)) * 16;
  return (
    <Stage>
      <Backdrop mood="day" horizon={1100} id="s17" />
      <Sand y={1100} />
      {!pipes ? (
        <Cam z={1.0}>
          {[0, 1, 2].map((i) => <At key={i} x={-80 + run * 900 - 170 * (i + 1)} y={1700 - bob} h={520}><Loyalist blink={0} /></At>)}
          <G x={-80 + run * 900} y={1720 - bob} h={600} variant="old" mood="scared" />
        </Cam>
      ) : (
        <g>
          {/* road embankment in cross-section with two concrete pipes */}
          <path d="M 0 900 L 1080 900 L 1080 1100 L 0 1100 Z" fill="#6a6258" stroke={INK} strokeWidth={6} />
          <path d="M 0 905 H 1080" stroke="#e8e4da" strokeWidth={8} strokeDasharray="70 50" />
          <path d="M -40 1100 L 1120 1100 L 1120 1600 L -40 1600 Z" fill="#c4a36c" stroke={INK} strokeWidth={6} />
          <Pipe x={340} y={1360} s={1.0} />
          <Pipe x={740} y={1360} s={1.0} />
          <g opacity={1 - crawl}><G x={340 + crawl * 0} y={1720} h={460} variant="old" mood="scared" /></g>
          <g opacity={1 - lerp(t, 78.0, 78.8, 0, 1)}><At x={740} y={1720} h={420}><Loyalist /></At></g>
          {crawl > 0.5 && <ellipse cx={340} cy={1400} rx={50} ry={34} fill="#3a3028" />}
          <Sand y={1600} />
        </g>
      )}
      <Vignette o={0.4} />
    </Stage>
  );
};

// 80.05–85.4 the fighters find him — the man who called them rats is now in a pipe
const S18: React.FC = () => {
  const t = useT(80.05);
  const split = t > 81.8;
  return (
    <Stage>
      {!split ? (
        <g>
          <Backdrop mood="day" horizon={1000} id="s18" />
          <path d="M 0 1100 L 1080 1100 L 1080 1920 L 0 1920 Z" fill="#c4a36c" />
          <Pipe x={540} y={1500} s={1.6} />
          {[0, 1, 2, 3, 4].map((i) => <At key={`b${i}`} x={90 + i * 225} y={1080} h={430} flip={i > 2}><Rebel tone={((i + 1) % 3) / 2} blink={blinkAt(t, i + 4)} wave={i === 3 ? lerp(t, 80.5, 80.9, 0, 0.8) : 0} /></At>)}
          {[0, 1, 2].map((i) => <At key={i} x={260 + i * 280} y={1140} h={560} flip={i === 2}><Rebel tone={i / 2} blink={blinkAt(t, i)} wave={i === 1 ? lerp(t, 80.8, 81.2, 0, 0.9) : 0} /></At>)}
          {[0, 1].map((i) => <At key={`f${i}`} x={i ? 1000 : 80} y={1880} h={720} flip={i === 1}><Rebel tone={i ? 0 : 1} blink={blinkAt(t, i + 7)} /></At>)}
        </g>
      ) : (
        <g>
          {/* left: the TV speech; right: the pipe */}
          <rect width={540} height={H} fill="#1a5a2c" />
          <Place x={270} y={1700} h={1000}><Gaddafi variant="robe" mood="stern" height={1000} talk={talkAt(t)} /></Place>
          <Badge x={270} y={500} k={pop(t, 81.9)} text="«موش‌ها»" bg="#fff" fg={INK} s={56} />
          <rect x={540} width={540} height={H} fill="#c4a36c" />
          <g transform="translate(810 1000)"><Pipe x={0} y={0} s={2.0} dark={0.9} /></g>
          <defs><clipPath id="pipeIn"><circle cx={810} cy={1000} r={196} /></clipPath></defs>
          <g clipPath="url(#pipeIn)"><G x={810} y={1500} h={760} variant="old" mood="scared" dirty blink={blinkAt(t, 3)} look={-0.6} /></g>
          <path d="M 540 0 V 1920" stroke="#fff" strokeWidth={10} />
          <Badge x={810} y={1400} k={pop(t, 84.3)} text="توی لوله" bg="#e2372b" s={56} />
        </g>
      )}
      <Vignette o={0.4} />
    </Stage>
  );
};

// 85.4–92.45 a golden pistol; they pull him out; he only asks: "what did I do to you?"
const S19: React.FC = () => {
  const t = useT(85.4);
  const face = t > 87.5;
  return (
    <Stage>
      {!face ? (
        <g>
          <rect width={W} height={H} fill="#1a1612" />
          <circle cx={540} cy={960} r={lerp(t, 85.5, 86.3, 0, 520)} fill="#3a2c18" />
          <GoldPistol x={540} y={960} s={2.2} rot={lerp(t, 85.5, 87.5, -14, -4)} shine={(Math.sin(t * 6) + 1) / 2} />
          <Badge x={540} y={460} k={pop(t, 86.0)} text="تفنگ طلایی" bg="#d4af37" fg={INK} s={64} />
        </g>
      ) : (
        <g>
          <Backdrop mood="day" horizon={1300} id="s19" />
          <Sand y={1300} />
          <Cam z={lerp(t, 87.5, 92.45, 1.0, 1.45)} cy={900}>
            {[[130, 1820], [950, 1820]].map(([x, y], i) => <At key={i} x={x} y={y} h={980} flip={i === 1}><Rebel tone={i / 2} blink={blinkAt(t, i + 4)} rifle={false} /></At>)}
            <G x={540} y={1900} h={1250} variant="old" mood="scared" dirty blink={blinkAt(t, 2)} talk={t > 90.4 && t < 91.9 ? talkAt(t) : 0} look={0.2} />
          </Cam>
          {t > 90.4 && (
            <g transform={`translate(540 360) scale(${pop(t, 90.45)})`}>
              <path d="M -330 -90 H 330 Q 350 -90 350 -70 V 60 Q 350 80 330 80 H 40 L 0 130 L -20 80 H -330 Q -350 80 -350 60 V -70 Q -350 -90 -330 -90 Z" fill="#fff" stroke={INK} strokeWidth={7} />
              <Txt x={0} y={20} s={58}>«من با شما چیکار کردم؟»</Txt>
            </g>
          )}
        </g>
      )}
      <Vignette o={0.5} />
    </Stage>
  );
};

// 92.45–97.65 a few hours later: news that he is dead (announced by Mahmoud Jibril); how exactly is still unclear
const S20: React.FC = () => {
  const t = useT(92.45);
  const press = t > 93.9;
  const flashAt = (i: number) => { const k = (t * 30 + i * 53) % (23 + (i % 5) * 7); return k < 3 ? 1 - k / 3 : 0; };
  return (
    <Stage>
      {!press ? (
        <g>
          <rect width={W} height={H} fill="#0d0f14" />
          <rect x={0} y={900} width={W} height={150} fill="#c8202f" />
          <rect x={0} y={900} width={260} height={150} fill="#fff" />
          <Txt x={130} y={995} s={52} fill="#c8202f">فوری</Txt>
          <Txt x={680} y={998} s={64} fill="#fff" o={lerp(t, 93.4, 93.7, 0, 1)}>قذافی کشته شد</Txt>
        </g>
      ) : (
        <g>
          <rect width={W} height={H} fill="#1d2a3a" />
          <FlagAt x={80} y={420} w={300} t={t} kind="kingdom" />
          <FlagAt x={700} y={420} w={300} t={t + 1} kind="kingdom" />
          <Cam z={lerp(t, 93.9, 97.65, 1.0, 1.1)} cy={1200}>
            <Place x={540} y={1600} h={1100}><Jibril height={1100} talk={t > 94.1 && t < 95.3 ? talkAt(t) : 0} blink={blinkAt(t, 4)} /></Place>
            {[-90, -50, -10, 30, 70, 100].map((dx, i) => (
              <g key={i}><path d={`M ${540 + dx} 1300 L ${540 + dx * 0.4} 1240`} stroke="#222" strokeWidth={7} /><rect x={540 + dx * 0.4 - 16} y={1200 - (i % 3) * 8} width={32} height={46} rx={14} fill={["#333", "#c0392b", "#1f5fa8", "#444", "#e0b030", "#2a2a2a"][i]} stroke={INK} strokeWidth={4} /></g>
            ))}
            <path d="M 300 1300 H 780 L 760 1700 H 320 Z" fill="#5a4630" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
            {Array.from({ length: 6 }, (_, i) => {
              const x = 90 + i * 180, y = 1800 + (i % 2) * 40, f = flashAt(i);
              return <g key={i}><circle cx={x} cy={y - 30} r={56} fill="#0d1226" /><path d={`M ${x - 110} 1920 Q ${x} ${y + 30} ${x + 110} 1920 Z`} fill="#0d1226" />{f > 0 && <circle cx={x + 30} cy={y - 170} r={40 + f * 90} fill="#fff" opacity={f} />}</g>;
            })}
          </Cam>
          <Badge x={540} y={300} k={pop(t, 94.0)} text="محمود جبریل" bg="#fff" fg={INK} s={50} />
          {t > 95.6 && <Txt x={900} y={760} s={200} fill="#ffcc33" o={lerp(t, 95.6, 96.0, 0, 1)}>؟</Txt>}
        </g>
      )}
      <Vignette o={0.4} />
    </Stage>
  );
};

// 97.65–103.85 his body kept for days in a meat market's cold store in Misrata, for people to see
const S21: React.FC = () => {
  const t = useT(97.65);
  const map = t > 100.8;
  return (
    <Stage>
      {!map ? (
        <g>
          <rect width={W} height={H} fill="#b8b2a6" />
          <rect x={0} y={1400} width={W} height={520} fill="#7a746a" />
          {/* the cold-store door */}
          <rect x={300} y={600} width={480} height={800} rx={10} fill="#c9ced4" stroke={INK} strokeWidth={8} />
          {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M 320 ${680 + i * 100} H 760`} stroke="#a9b0b8" strokeWidth={6} />)}
          <rect x={690} y={960} width={60} height={110} rx={10} fill="#8a9098" stroke={INK} strokeWidth={5} />
          <g transform="translate(540 540)"><rect x={-150} y={-46} width={300} height={80} rx={12} fill="#3a86ff" stroke={INK} strokeWidth={5} /><text x={0} y={12} textAnchor="middle" fontFamily={FONT_NUM} fontSize={40} fill="#fff">❄ سردخانه</text></g>
          {/* a queue of people */}
          {Array.from({ length: 6 }, (_, i) => <g key={i} transform={`translate(${-60 + i * 110 + lerp(t, 97.7, 100.8, 0, 60)} 1660)`}><circle cy={-200} r={44} fill="#2a2a30" /><path d="M -60 0 Q -50 -150 0 -150 Q 50 -150 60 0 Z" fill="#2a2a30" /></g>)}
        </g>
      ) : (
        <MapView c={CITIES.misrata} z={2.4}>
          <Pin at={CITIES.misrata} k={pop(t, 101.4)} label="مصراته" s={0.55} />
          <Pin at={CITIES.tripoli} k={1} label="طرابلس" s={0.4} color="#888" side="left" />
        </MapView>
      )}
      <Vignette o={0.4} />
    </Stage>
  );
};

// 103.85–109.95 buried at night in a secret place in the desert: the coffin is lowered into the grave, then sand over it
const S22: React.FC = () => {
  const t = useT(103.85);
  const q = lerp(t, 107.8, 108.4, 0, 1);
  const lower = lerp(t, 104.6, 106.9, 0, 1);
  const fill = lerp(t, 107.0, 107.9, 0, 1);
  const men = 1 - lerp(t, 107.5, 108.0, 0, 1);
  const GY = 1500; // ground line at the grave
  return (
    <Stage>
      <Backdrop mood="night" horizon={1150} id="s22" />
      <Moon x={820} y={380} />
      <Sand y={1150} night />
      <path d="M 0 1250 Q 300 1110 600 1230 Q 820 1150 1080 1240 V 1920 H 0 Z" fill="#45405e" />
      <Cam z={lerp(t, 103.85, 109.95, 1.0, 1.15)} cy={1450}>
        {/* the open grave */}
        <path d={`M 330 ${GY - 40} L 750 ${GY - 40} L 790 ${GY + 40} L 290 ${GY + 40} Z`} fill="#1a1726" stroke="#2a2640" strokeWidth={6} />
        <path d={`M 290 ${GY + 40} L 790 ${GY + 40}`} stroke="#5a5478" strokeWidth={10} />
        {/* dug-out sand heap */}
        <path d={`M 800 ${GY + 30} Q 900 ${GY - 120} 1000 ${GY + 30} Z`} fill="#5a5478" stroke="#2a2640" strokeWidth={5} opacity={1 - fill} />
        {/* the coffin, lowered on ropes; clipped to the grave mouth once inside */}
        <defs><clipPath id="graveClip"><rect x={0} y={0} width={W} height={GY + 10} /><path d={`M 330 ${GY - 40} L 750 ${GY - 40} L 790 ${GY + 40} L 290 ${GY + 40} Z`} /></clipPath></defs>
        <g clipPath="url(#graveClip)">
          <g transform={`translate(540 ${GY - 150 + lower * 210})`} opacity={1 - fill}>
            <path d="M -200 -40 L 180 -40 L 210 0 L 180 40 L -200 40 L -220 0 Z" fill="#7a5532" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            <path d="M -200 -40 L 180 -40 L 196 -20 L -212 -20 Z" fill="#94693e" />
            <path d="M -40 -26 V 26 M -60 -6 H -20" stroke="#d4c9a8" strokeWidth={6} />
          </g>
        </g>
        {/* four men holding the ropes */}
        <g opacity={men}>
          {[[200, -1], [330, -1], [750, 1], [880, 1]].map(([x, side], i) => {
            const hx = x + side * -40, hy = GY - 200 - (i % 2) * 10;
            const cx = 540 + (i < 2 ? -170 : 170), cy = GY - 150 + lower * 210 - 30;
            return (
              <g key={i}>
                <path d={`M ${hx} ${hy} L ${cx} ${Math.min(cy, GY - 30)}`} stroke="#c9b48a" strokeWidth={5} />
                <At x={x} y={GY + 40} h={420} flip={side > 0}><Rebel tone={(i % 3) / 2} rifle={false} blink={blinkAt(t, i)} look={side * -0.5} /></At>
              </g>
            );
          })}
        </g>
        {/* the grave filled: a low mound */}
        <g opacity={fill}>
          <path d={`M 290 ${GY + 40} Q 540 ${GY - 110} 790 ${GY + 40} Z`} fill="#5a5478" stroke="#2a2640" strokeWidth={6} />
          {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={320 + i * 50} cy={GY + 30 - Math.sin((i / 9) * Math.PI) * 120} r={6} fill="#6a6488" />)}
        </g>
        {/* night tint over the people, a lantern glow */}
        <rect x={0} y={900} width={W} height={1100} fill="#1a1630" opacity={0.28} />
        <circle cx={540} cy={GY - 60} r={260} fill="#ffd27a" opacity={0.08 * men} />
        {Array.from({ length: 14 }, (_, i) => { const k = ((t * 0.5 + i / 14) % 1); return <path key={`w${i}`} d={`M ${-100 + k * 1300} ${1350 + (i * 37) % 300} q 30 -6 60 0`} stroke="#8a84a8" strokeWidth={4} fill="none" opacity={0.6 * (1 - Math.abs(k - 0.5) * 2)} />; })}
      </Cam>
      <Txt x={540} y={1000} s={300} fill="#ffcc33" o={q}>؟</Txt>
      <Vignette o={0.55} />
    </Stage>
  );
};

// a round profile picture: the character's face fills the circle (vb = the face box in the 400x800 rig)
const Face: React.FC<{ x: number; y: number; r: number; k: number; bg: string; id: string; vb: string; children: React.ReactNode }> = ({ x, y, r, k, bg, id, vb, children }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <defs><clipPath id={id}><circle r={r} /></clipPath></defs>
    <circle r={r + 8} fill="#F4EAD5" />
    <circle r={r} fill={bg} />
    <g clipPath={`url(#${id})`}><svg x={-r} y={-r} width={r * 2} height={r * 2} viewBox={vb} preserveAspectRatio="xMidYMid slice" overflow="hidden">{children}</svg></g>
  </g>
) : null;

// 109.95–end follow — same small outro as the Baghdadi video
const SOut: React.FC = () => {
  const t = useT(109.95);
  const press = t > 113.35 && t < 113.65;
  const followed = t > 113.5;
  const tapX = lerp(t, 112.9, 113.35, 820, 600), tapY = lerp(t, 112.9, 113.35, 1420, 1290);
  return (
    <Stage>
      <defs>
        <linearGradient id="o3Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b1524" /><stop offset="1" stopColor="#0f0c14" /></linearGradient>
        <linearGradient id="o3Btn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f58529" /><stop offset="0.5" stopColor="#dd2a7b" /><stop offset="1" stopColor="#8134af" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#o3Bg)" />
      <circle cx={540} cy={900} r={420} fill="#2a2136" opacity={lerp(t, 109.95, 110.5, 0, 0.6)} />
      <g transform={`translate(540 640) scale(${pop(t, 110.05, 0.45)})`}><MajaraLogo s={0.42} /></g>
      <text x={540} y={830} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={60} letterSpacing={1} fill="#F4EAD5" opacity={lerp(t, 110.2, 110.6, 0, 1)}>MajaraStory</text>
      <Face x={300} y={1040} r={100} k={pop(t, 110.45)} bg="#5b4a3a" id="o3S" vb="112 132 176 176"><Saddam variant="uniform" mood="neutral" height={800} /></Face>
      <Face x={540} y={1040} r={100} k={pop(t, 110.65)} bg="#1f6a36" id="o3G" vb="96 104 208 208"><Gaddafi variant="old" mood="neutral" height={800} /></Face>
      <Face x={780} y={1040} r={100} k={pop(t, 110.85)} bg="#3a3445" id="o3B" vb="104 118 192 192"><Baghdadi variant="caliph" height={800} /></Face>
      <Txt x={540} y={1225} s={40} fill="#cbbfd8" o={lerp(t, 111.1, 111.5, 0, 1)}>داستان‌های واقعی تاریخ</Txt>
      <g transform={`translate(540 1320) scale(${pop(t, 111.4) * (press ? 0.92 : 1)})`}>
        <rect x={-170} y={-46} width={340} height={92} rx={46} fill={followed ? "#3a3445" : "url(#o3Btn)"} />
        <Txt x={0} y={15} s={42} fill="#fff">{followed ? "فالو شد" : "فالو کنید"}</Txt>
      </g>
      {t > 112.9 && t < 114.6 && (
        <g transform={`translate(${tapX} ${tapY})`}>
          {press && <circle r={38} fill="#fff" opacity={0.35} />}
          <path d="M 0 0 L 34 70 L 12 62 L 2 88 L -10 83 L 0 57 L -22 62 Z" fill="#fff" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        </g>
      )}
    </Stage>
  );
};

// GREN (new seconds): the fighters close in; a guard throws a grenade from the pipe mouth — it hits the pipe's rim,
// bounces back among them and two of his guards are killed
const Grenade: React.FC<{ x: number; y: number; s?: number; rot?: number; hot?: boolean }> = ({ x, y, s = 1, rot = 0, hot }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {hot && <circle r={30} fill="#ff3b30" opacity={0.35} />}
    <ellipse rx={13} ry={16} fill="#4f5a2c" stroke={INK} strokeWidth={3} />
    <path d="M -10 -4 H 10 M -11 4 H 11 M -4 -14 V 14 M 4 -14 V 14" stroke="#3a4220" strokeWidth={2} />
    <rect x={-5} y={-24} width={10} height={9} fill="#8a8a80" stroke={INK} strokeWidth={2} />
    <path d="M 5 -22 Q 16 -18 12 -4" stroke="#8a8a80" strokeWidth={3} fill="none" />
  </g>
);
const GREN_MID = false;
const SG: React.FC = () => {
  const t = useTN(GREN.a);
  const P = { x: 360, y: 1250 }; // the pipe they hide in
  const zoom = lerp(t, 74.5, 75.1, 0, 1);
  const boom = lerp(t, 80.75, 81.6, 0, 1);
  const after = t > 81.25;
  const shake = t > 80.75 && t < 81.4 ? Math.sin(t * 90) * 14 * (1 - (t - 80.75) / 0.65) : 0;
  const slow = t > 77.55 && t < 79.9 ? Math.min(1, (t - 77.55) * 4, (79.9 - t) * 4) : 0;
  // grenade path (world coords)
  const H0 = [P.x + 34, P.y - 60], R0 = [P.x + 30, P.y - 108], C0 = [P.x + 36, P.y - 117], B0 = [P.x + 20, P.y - 84], F0 = [P.x - 20, P.y + 108];
  let gx = H0[0], gy = H0[1], grot = 0;
  if (t < 77.55) { const k = lerp(t, 76.75, 77.55, 0, 1); gx = H0[0] + (R0[0] - H0[0]) * k; gy = H0[1] + (R0[1] - H0[1]) * k; grot = k * 400; }
  else if (t < 78.95) { const k = (t - 77.55) / 1.4; gx = R0[0] + (C0[0] - R0[0]) * k; gy = R0[1] + (C0[1] - R0[1]) * k; grot = 400 + k * 120; }
  else if (t < 79.9) { const k = (t - 78.95) / 0.95; gx = C0[0] + (B0[0] - C0[0]) * k; gy = C0[1] + (B0[1] - C0[1]) * k; grot = 520 - k * 140; }
  else { const k = Math.min(1, (t - 79.9) / 0.55); gx = B0[0] + (F0[0] - B0[0]) * k; gy = B0[1] + (F0[1] - B0[1]) * k * k - Math.sin(Math.min(1, Math.max(0, (t - 80.45) / 0.3)) * Math.PI) * 18; grot = 380 - k * 500; }
  const showG = t > 76.75 && t < 80.8;
  const throwArm = t < 76.75 ? lerp(t, 75.9, 76.5, 0, 0.95) : lerp(t, 76.75, 76.95, 0.95, 0.2);
  return (
    <Stage>
      <Backdrop mood="day" horizon={900} id="sg" />
      <g transform={`translate(${shake} ${shake * 0.4})`}>
        <Cam z={1 + zoom * 1.5} cx={P.x} cy={P.y} dx={zoom * 180} dy={zoom * -330}>
          {/* road on top of the embankment and the embankment face */}
          <path d="M -200 820 L 1280 820 L 1280 950 L -200 950 Z" fill="#6a6258" stroke={INK} strokeWidth={6} />
          <path d="M -200 826 H 1280" stroke="#e8e4da" strokeWidth={8} strokeDasharray="70 50" />
          <path d="M -200 950 L 1280 950 L 1280 1600 L -200 1600 Z" fill="#c4a36c" stroke={INK} strokeWidth={6} />
          {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={(i * 173) % 1300 - 100} cy={990 + (i * 71) % 560} r={8 + (i % 3) * 5} fill="#b08f5a" />)}
          {/* the other pipe */}
          <Pipe x={760} y={P.y} s={1.25} />
          {/* our pipe: interior with the people inside */}
          <g transform={`translate(${P.x} ${P.y})`}>
            <ellipse rx={162} ry={162} fill="#a39d92" stroke={INK} strokeWidth={9} />
            <ellipse rx={125} ry={125} fill="#14100e" stroke="#7d776c" strokeWidth={7} />
            <ellipse rx={78} ry={78} fill="#0b0908" />
            {/* concrete chips around the rim */}
            {Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return <circle key={i} cx={Math.cos(a) * 144} cy={Math.sin(a) * 144} r={4 + (i % 3) * 2} fill="#8a857a" />; })}
          </g>
          <defs><clipPath id="pipeG"><circle cx={P.x} cy={P.y} r={123} /></clipPath></defs>
          <g clipPath="url(#pipeG)">
            <g opacity={0.65}><G x={P.x - 30} y={P.y + 40} h={150} variant="old" mood="scared" dirty={after} blink={blinkAt(t, 4)} /></g>
            {!after ? (
              <g>
                <At x={P.x - 62} y={P.y + 124} h={210}><Loyalist blink={blinkAt(t, 1)} look={0.4} /></At>
                <At x={P.x + 40} y={P.y + 124} h={235}><Loyalist blink={blinkAt(t, 2)} wave={throwArm} look={0.6} /></At>
              </g>
            ) : (
              <g opacity={lerp(t, 81.25, 81.9, 0, 1)}>
                <g transform={`rotate(-82 ${P.x - 70} ${P.y + 118})`}><At x={P.x - 70} y={P.y + 118} h={200}><Loyalist blink={1} /></At></g>
                <g transform={`rotate(84 ${P.x + 50} ${P.y + 118})`}><At x={P.x + 50} y={P.y + 118} h={210}><Loyalist blink={1} /></At></g>
              </g>
            )}
          </g>
          {/* the grenade */}
          {showG && <Grenade x={gx} y={gy} s={0.95} rot={grot} hot={t > 80.3} />}
          {/* the clink on the rim */}
          {t > 78.9 && t < 79.35 && (
            <g transform={`translate(${C0[0] + 4} ${C0[1] - 8})`} opacity={1 - (t - 78.9) / 0.45}>
              {Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2; return <path key={i} d={`M ${Math.cos(a) * 8} ${Math.sin(a) * 8} L ${Math.cos(a) * 30} ${Math.sin(a) * 30}`} stroke="#fff6b0" strokeWidth={4} strokeLinecap="round" />; })}
              <circle r={7} fill="#fff" />
            </g>
          )}
          {/* the fighters closing in (foreground right) */}
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const x = lerp(t, 72.8, 74.7, 1250 + i * 120, 640 + i * 105) - (t > 74.7 ? (t - 74.7) * 20 : 0);
            const bob = Math.abs(Math.sin(t * 8 + i)) * 12;
            if (t > 75.0) return null;
            return <At key={i} x={x} y={1740 + (i % 2) * 50 - bob} h={i % 2 ? 420 : 460} flip><Rebel tone={(i % 3) / 2} blink={blinkAt(t, i)} wave={i === 2 ? 0.3 : 0} /></At>;
          })}
          <Sand y={1600} />
          {/* explosion at the pipe mouth, dust bursting out */}
          <Boom x={F0[0] + 10} y={F0[1] - 30} k={boom} s={0.55} />
          {t > 80.75 && Array.from({ length: 14 }, (_, i) => {
            const a = (i / 14) * Math.PI * 2, k = Math.min(1, (t - 80.75) / 1.2);
            return <circle key={`d${i}`} cx={P.x + Math.cos(a) * 60 * (1 + k * 2.2)} cy={P.y + 60 + Math.sin(a) * 40 * (1 + k * 1.6) - k * 50} r={50 + k * 70} fill="#cdb48a" opacity={0.85 * (1 - lerp(t, 81.6, 83.4, 0, 0.75))} />;
          })}
        </Cam>
      </g>
      {/* slow-motion look while the grenade hangs at the rim */}
      {slow > 0 && <rect width={W} height={H} fill="#d8d0c0" opacity={0.18 * slow} style={{ mixBlendMode: "saturation" } as React.CSSProperties} />}
      {slow > 0 && <AbsoluteFill style={{ boxShadow: `inset 0 0 ${220 * slow}px rgba(0,0,0,0.65)` }} />}
      <Flash t={t} at={80.75} d={0.3} />
      {after && <Badge x={540} y={470} k={pop(t, 81.4)} text="۲ محافظ کشته شدن" bg="#e2372b" s={56} />}
      <Vignette o={0.4} />
    </Stage>
  );
};

const SCENES: [number, number, React.FC][] = [
  [0, 5.5, S1], [5.5, 7.7, S2], [7.7, 11.95, S3], [11.95, 16.4, S4], [16.4, 19.85, S5], [19.85, 23.85, S6], [23.85, 28.0, S7],
  [28.0, 33.05, S8], [33.05, 37.35, S9], [37.35, 41.55, S10], [41.55, 45.4, S11], [45.4, 51.15, S12], [51.15, 56.95, S13],
  [56.95, 62.95, S14], [62.95, 69.75, S15], [69.75, 73.75, S16], [73.75, 79.995, S17], [80.0, 85.4, S18], [85.4, 92.45, S19],
  [92.45, 97.65, S20], [97.65, 103.85, S21], [103.85, 109.95, S22], [109.95, 999, SOut],
];

// ── captions (same look as the earlier videos)
type Chunk = { a: number; b: number; words: string[]; key: number };
const CHUNKS: Chunk[] = (() => {
  const out: Chunk[] = [];
  let cur: [number, number, string][] = [];
  const clean = (w: string) => w.replace(/[«»،.:؟!]/g, "");
  const flush = () => {
    if (!cur.length) return;
    const words = cur.map((w) => w[2]);
    const key = words.reduce((k, w, i) => (clean(w).length > clean(words[k]).length ? i : k), 0);
    out.push({ a: cur[0][0], b: cur[cur.length - 1][1], words, key });
    cur = [];
  };
  for (const w of WORDS) {
    cur.push(w);
    if (/[،.:»؟!]$/.test(w[2]) || cur.length >= 3 || w[1] - cur[0][0] > 1.1) flush();
  }
  flush();
  return out.map((c, i) => ({ ...c, b: i + 1 < out.length ? Math.min(out[i + 1].a, c.b + 1.2) : c.b + 0.6 }));
})();
// where the action sits at the bottom of the frame, the caption moves to the middle
const MID_CAPTIONS: [number, number][] = [[11.95, 16.4], [23.85, 28.0], [41.55, 45.4], [73.75, 80.05], [97.65, 100.8]];
const Captions: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const c = CHUNKS.find((k) => t >= k.a && t < k.b);
  if (!c) return null;
  const pop2 = interpolate(t - c.a, [0, 0.12], [0.86, 1], { extrapolateRight: "clamp" });
  const mid = MID_CAPTIONS.some(([a, b]) => c.a >= o2n(a) && c.a < o2n(b)) || (c.a >= GREN.a && c.a < GREN.b && GREN_MID);
  return (
    <AbsoluteFill style={mid ? { justifyContent: "center", alignItems: "center" } : { justifyContent: "flex-end", alignItems: "center", paddingBottom: 300 }}>
      <div style={{ direction: "rtl", fontFamily: FONT_NUM, fontSize: 58, lineHeight: 1.25, textAlign: "center", padding: "0 120px", whiteSpace: "nowrap", transform: `scale(${pop2})`,
        WebkitTextStroke: "9px #000", paintOrder: "stroke fill", textShadow: "0 5px 0 rgba(0,0,0,0.4)" }}>
        {c.words.map((w, i) => <span key={i} style={{ color: i === c.key ? "#ffcc33" : "#ffffff" }}>{w.replace(/[«»]/g, "")}{i < c.words.length - 1 ? " " : ""}</span>)}
      </div>
    </AbsoluteFill>
  );
};

// ── watermarks: MajaraStory 5s, HamdelGap 5s, nothing 5s; lower and further in (Instagram frame). SKIP: slots on a face.
const WM_SLOTS = [1, 16, 31, 46, 61, 76, 91, 106];
const SPONSOR_SLOTS = [6, 21, 36, 51, 66, 81, 96, 111];
const SKIP: number[] = [];
const slotOpacity = (t: number, slots: number[], len: number) =>
  Math.max(0, ...slots.filter((k) => !SKIP.includes(k)).map((k) => Math.min(1, Math.max(0, Math.min((t - k) * 2, (k + len - t) * 2)))));
const Watermark: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const end = V03_FRAMES / FPS;
  const o = slotOpacity(t, WM_SLOTS.filter((k) => k + 5 <= end), 5);
  const so = slotOpacity(t, SPONSOR_SLOTS.filter((k) => k + 5 <= end), 5);
  return (
    <>
      {o > 0 && <Img src={staticFile("watermark/MajaraStory-watermark.png")} style={{ position: "absolute", left: 70, top: 250, width: 268, height: 92, opacity: o }} />}
      {so > 0 && <div style={{ position: "absolute", left: 90, top: 260, opacity: so }}><HamdelWatermark v={HAMDEL_WM} /></div>}
    </>
  );
};

export const V03: React.FC<{ withAudio: boolean; clean?: boolean }> = ({ withAudio, clean }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(([a, b, C], i) => <Sequence key={i} from={fr(a)} durationInFrames={fr(b) - fr(a)}><C /></Sequence>)}
    <Sequence from={Math.round(GREN.a * FPS)} durationInFrames={Math.round(GREN.b * FPS) - Math.round(GREN.a * FPS)}><SG /></Sequence>
    <Captions />
    {!clean && <Watermark />}
    {withAudio && <Audio src={staticFile("vo3/narration3.mp3")} />}
  </AbsoluteFill>
);
