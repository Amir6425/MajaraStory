import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_NUM } from "../fonts";
import { Saddam } from "../characters/Saddam";
import { Bremer } from "../characters/Bremer";
import { HAMDEL_WM, HamdelWatermark } from "../sponsor/HamdelWatermark";
import {
  Backdrop, Beam, Cash, CivilianAt, Farmhouse, H, Hideout, INK, Moon, Palace, Palm, Pistol, Place, Portrait, SaddamAt, SoldierAt, Statue, W,
} from "./props";
import { AUDIO_LEN, WORDS } from "./words";

// Video 01 — the capture of Saddam Hussein (Persian narration). 1080x1920, 30 fps.
// Times below are seconds of the ORIGINAL voice-over take; the voice is played SPEED x faster.
export const SPEED = 1.12;
export const FPS = 30;
const fr = (t: number) => Math.round((t / SPEED) * FPS);
export const TAIL = 0.8;
export const V01_FRAMES = fr(AUDIO_LEN + TAIL);

// local time (original seconds) inside a scene that starts at t0
const useT = (t0: number) => t0 + (useCurrentFrame() / FPS) * SPEED;
const ease = Easing.bezier(0.45, 0, 0.25, 1);
const lerp = (t: number, a: number, b: number, v0: number, v1: number) =>
  interpolate(t, [a, b], [v0, v1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
const blinkAt = (t: number, seed = 0) => { const k = (t * 30 + seed * 37) % 110; return k < 5 ? 1 - Math.abs(k - 2.5) / 2.5 : 0; };
const talkAt = (t: number) => (Math.sin(t * 19) + 1) / 2 * (0.6 + 0.4 * Math.sin(t * 7.3));

// camera: zoom z around (cx, cy), then pan by (dx, dy)
const Cam: React.FC<{ z: number; cx?: number; cy?: number; dx?: number; dy?: number; children: React.ReactNode }> = ({ z, cx = W / 2, cy = H / 2, dx = 0, dy = 0, children }) => (
  <g transform={`translate(${cx + dx} ${cy + dy}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>
);
const Stage: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>
);
const Vignette: React.FC<{ o?: number }> = ({ o = 0.45 }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,${o}) 100%)` }} />
);

// ─────────────────────────────── scenes
// S1 0–8.94: night desert, a scrap of mat on the ground; the camera sinks below the surface into the hideout
const S1: React.FC = () => {
  const t = useT(0);
  const drop = lerp(t, 3.6, 7.4, 0, 1);
  return (
    <Stage>
      <Cam z={lerp(t, 0, 3.6, 1.12, 1.0)} dy={-drop * 1050}>
        <Backdrop mood="night" horizon={900} id="s1" />
        <Moon x={830} y={300} />
        {[[90, 900, 0.8], [260, 880, 0.6], [760, 890, 0.7], [960, 905, 0.9], [560, 870, 0.45]].map(([x, y, s], i) => <Palm key={i} x={x} y={y} s={s} mood="night" lean={(i % 2 ? 1 : -1) * 3} />)}
        <g transform="translate(0 1050)"><Farmhouse x={150} y={-140} s={0.55} mood="night" /></g>
        {/* mat over the hatch */}
        <path d="M 560 1335 q 60 -26 140 -6 q 50 14 110 -4 q 20 20 -20 34 q -100 26 -230 0 q -30 -10 0 -24 Z" fill="#a58a52" stroke={INK} strokeWidth={4} />
        <path d="M 470 1335 l 14 -26 l 14 26 Z" fill="#1d2040" />
        <Hideout y={1330} mood="night" id="s1" />
      </Cam>
      <Vignette />
    </Stage>
  );
};

// S2 8.94–13.10: Saddam in a suit waving from the palace steps
const S2: React.FC = () => {
  const t = useT(8.94);
  return (
    <Stage>
      <Cam z={lerp(t, 8.94, 13.1, 1.0, 1.12)} cy={1300}>
        <Backdrop mood="day" horizon={1200} id="s2" />
        <Palace x={540} y={1260} s={1.05} />
        <rect x={0} y={1260} width={W} height={80} fill="#efe1c2" stroke={INK} strokeWidth={6} />
        <rect x={0} y={1340} width={W} height={60} fill="#e2d1ac" stroke={INK} strokeWidth={6} />
        <path d="M 330 1260 H 750 V 1400 H 330 Z" fill="#a8302a" opacity={0.85} />
        <SaddamAt x={540} y={1330} h={560} variant="suit" mood="smug" wave={lerp(t, 9.4, 10.0, 0, 1) * (0.85 + 0.15 * Math.sin(t * 7))} blink={blinkAt(t)} />
        <Palm x={90} y={1400} s={1.2} /><Palm x={1000} y={1400} s={1.15} lean={4} />
      </Cam>
    </Stage>
  );
};

// S3a 13.10–14.06: palaces
const S3a: React.FC = () => {
  const t = useT(13.1);
  return (
    <Stage>
      <Cam z={lerp(t, 13.1, 14.06, 1.08, 1.0)} cy={1100}>
        <Backdrop mood="day" horizon={1250} id="s3a" />
        <Palace x={540} y={1250} s={1.2} />
        <rect x={-50} y={1250} width={W + 100} height={50} fill="#d9c49a" stroke={INK} strokeWidth={6} />
        {[60, 1020].map((x) => <Palm key={x} x={x} y={1320} s={1.25} />)}
      </Cam>
    </Stage>
  );
};

// S3b 14.06–15.26: the statue
const S3b: React.FC = () => {
  const t = useT(14.06);
  return (
    <Stage>
      <Cam z={lerp(t, 14.06, 15.26, 1.0, 1.1)} cy={900}>
        <Backdrop mood="day" horizon={1450} id="s3b" />
        <path d="M 600 1450 C 600 1180 1180 1180 1180 1450 Z" fill="#3aa5c8" stroke={INK} strokeWidth={6} opacity={0.9} />
        <Statue x={540} y={1560} h={980} id="s3b" />
      </Cam>
    </Stage>
  );
};

// S3c 15.26–17.56: a wall of portraits (suit and uniform)
const S3c: React.FC = () => {
  const t = useT(15.26);
  const pan = lerp(t, 15.26, 17.56, 0, -260);
  return (
    <Stage>
      <defs>
        <pattern id="brick3" width={120} height={60} patternUnits="userSpaceOnUse">
          <rect width={120} height={60} fill="#b07c52" />
          <rect x={4} y={4} width={112} height={24} rx={3} fill="#c08a5e" /><rect x={-56} y={34} width={112} height={24} rx={3} fill="#a87450" /><rect x={64} y={34} width={112} height={24} rx={3} fill="#a87450" />
        </pattern>
      </defs>
      <rect width={W} height={H} fill="url(#brick3)" />
      <g transform={`translate(${pan} 0)`}>
        {[0, 1, 2, 3, 4].map((i) => (
          <Portrait key={i} x={250 + i * 380} y={i % 2 ? 1050 : 820} w={280} variant={i % 2 ? "uniform" : "suit"} id={`p${i}`} tilt={i % 2 ? 1.5 : -1} />
        ))}
      </g>
      <rect y={1560} width={W} height={360} fill="#e3cf9f" stroke={INK} strokeWidth={6} />
      <Vignette o={0.35} />
    </Stage>
  );
};

// S4 17.56–20.84: the invasion; the statue stays, the man vanishes
const S4: React.FC = () => {
  const t = useT(17.56);
  const fade = lerp(t, 19.4, 20.2, 1, 0);
  return (
    <Stage>
      <Cam z={lerp(t, 17.56, 20.84, 1.06, 1.0)} cy={1200}>
        <Backdrop mood="dusk" horizon={1250} id="s4" />
        <Palace x={540} y={1250} s={0.8} />
        <Statue x={300} y={1520} h={720} id="s4" />
        <SaddamAt x={720} y={1560} h={420} variant="uniform" mood="stern" opacity={fade} blink={blinkAt(t, 2)} look={-0.6} />
        {fade < 1 && fade > 0 && Array.from({ length: 9 }, (_, i) => (
          <circle key={i} cx={720 + Math.cos(i) * (1 - fade) * 160} cy={1360 - Math.sin(i * 1.7) * (1 - fade) * 120} r={30 * fade + 6} fill="#d8cfc0" opacity={fade * 0.8} />
        ))}
      </Cam>
      <Vignette />
    </Stage>
  );
};

// S5a 20.84–24.86: soldiers go into farm after farm
const S5a: React.FC = () => {
  const t = useT(20.84);
  const march = lerp(t, 20.84, 24.86, 0, 1);
  return (
    <Stage>
      <Cam z={1.0} dx={-march * 220}>
        <Backdrop mood="day" horizon={1100} id="s5" />
        {[[120, 1100, 0.7], [1200, 1090, 0.8], [700, 1080, 0.55]].map(([x, y, s], i) => <Palm key={i} x={x} y={y} s={s} />)}
        <Farmhouse x={420} y={1420} s={1.1} doorOpen={lerp(t, 21.6, 22.2, 0, 1)} />
        <Farmhouse x={1250} y={1380} s={0.9} doorOpen={lerp(t, 23.2, 23.8, 0, 1)} />
        {[0, 1, 2].map((i) => {
          const x = 760 + i * 170 - lerp(t, 21.0 + i * 0.5, 22.6 + i * 0.5, 0, 230);
          const o = lerp(t, 22.4 + i * 0.5, 22.9 + i * 0.5, 1, 0);
          return <SoldierAt key={i} x={x} y={1500} h={460} flip kind="rifleman" skin={(["light", "brown", "tan"] as const)[i]} mood="stern" opacity={o} blink={blinkAt(t, i)} />;
        })}
        {[0, 1].map((i) => <SoldierAt key={`b${i}`} x={1500 + i * 150 - lerp(t, 23.0, 24.8, 0, 160)} y={1470} h={420} flip kind="rifleman" skin={i ? "dark" : "light"} mood="neutral" />)}
      </Cam>
    </Stage>
  );
};

// S5b 24.86–26.54: nothing — a soldier at an empty doorway, shrugging
const S5b: React.FC = () => {
  const t = useT(24.86);
  return (
    <Stage>
      <Cam z={lerp(t, 24.86, 26.54, 1.0, 1.08)} cy={1100}>
        <Backdrop mood="day" horizon={1000} id="s5b" />
        <rect x={140} y={300} width={800} height={1300} fill="#c89a63" stroke={INK} strokeWidth={8} />
        <rect x={330} y={560} width={420} height={1040} fill="#18141c" stroke={INK} strokeWidth={8} />
        <path d="M 330 560 L 260 520 L 260 1640 L 330 1600 Z" fill="#3d7fd6" stroke={INK} strokeWidth={8} />
        <SoldierAt x={560} y={1720} h={980} kind="rifleman" skin="tan" mood="neutral" look={lerp(t, 25.0, 25.8, -1, 1)} blink={blinkAt(t, 3)} />
      </Cam>
    </Stage>
  );
};

// S6a 26.54–29.40: asking the family at their door
const S6a: React.FC = () => {
  const t = useT(26.54);
  return (
    <Stage>
      <Cam z={lerp(t, 26.54, 29.4, 1.05, 1.0)} cy={1300}>
        <Backdrop mood="day" horizon={1050} id="s6" />
        <Farmhouse x={430} y={1400} s={1.25} doorOpen={1} />
        <CivilianAt x={330} y={1480} h={460} kind="woman" blink={blinkAt(t, 5)} />
        <CivilianAt x={520} y={1490} h={480} kind="man" talk={t > 27.6 && t < 29 ? talkAt(t) : 0} blink={blinkAt(t, 1)} />
        <SoldierAt x={800} y={1540} h={500} flip kind="rifleman" skin="light" mood="neutral" talk={t < 27.6 ? talkAt(t) : 0} />
        <SoldierAt x={960} y={1520} h={470} flip kind="rifleman" skin="dark" mood="stern" />
      </Cam>
    </Stage>
  );
};

// S6b 29.40–32.0: nearly forty relatives in a line
const S6b: React.FC = () => {
  const t = useT(29.4);
  const n = 40;
  return (
    <Stage>
      <Cam z={lerp(t, 29.4, 32.0, 1.15, 0.92)} cy={1200}>
        <Backdrop mood="day" horizon={900} id="s6b" />
        {[[110, 900, 0.6], [980, 880, 0.7], [760, 870, 0.5]].map(([x, y, s], i) => <Palm key={i} x={x} y={y} s={s} />)}
        <Farmhouse x={700} y={1100} s={0.8} doorOpen={1} />
        {Array.from({ length: n }, (_, i) => {
          // a winding queue toward the door
          const k = i / (n - 1);
          const x = 640 - Math.sin(k * 5.2) * 260 - k * 120;
          const y = 1130 + k * 640;
          const kinds = ["man", "woman", "elder", "boy", "man", "woman"] as const;
          const kind = kinds[i % kinds.length];
          const show = lerp(t, 29.5 + k * 1.6, 29.8 + k * 1.6, 0, 1);
          return show > 0 ? <CivilianAt key={i} x={x} y={y} h={(kind === "boy" ? 190 : 250) * (0.8 + k * 0.5)} kind={kind} tone={i} blink={blinkAt(t, i)} /> : null;
        })}
      </Cam>
    </Stage>
  );
};

// S7 32.0–35.40: one of his closest aides talks (close-up)
const S7: React.FC = () => {
  const t = useT(32.0);
  return (
    <Stage>
      <Backdrop mood="sunset" horizon={2400} stars={false} id="s7" />
      <rect x={-20} y={300} width={260} height={1700} fill="#3c3060" opacity={0.6} />
      <rect x={860} y={500} width={240} height={1500} fill="#3c3060" opacity={0.6} />
      <Cam z={lerp(t, 32.0, 35.4, 1.0, 1.08)} cy={900}>
        <CivilianAt x={540} y={2500} h={2300} kind="aide" talk={t > 34.3 ? talkAt(t) : 0} blink={blinkAt(t, 4)} />
      </Cam>
      <Vignette />
    </Stage>
  );
};

// a top-down map: the Tigris and two farm markers
const MapBoard: React.FC<{ hi1?: number; hi2?: number; pin?: number }> = ({ hi1 = 0, hi2 = 0, pin = 0 }) => (
  <g>
    <rect x={60} y={420} width={960} height={1080} rx={16} fill="#f3ecd9" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 11 }, (_, i) => <path key={`v${i}`} d={`M ${60 + i * 96} 420 V 1500`} stroke="#d9cfb6" strokeWidth={2} />)}
    {Array.from({ length: 12 }, (_, i) => <path key={`h${i}`} d={`M 60 ${420 + i * 96} H 1020`} stroke="#d9cfb6" strokeWidth={2} />)}
    <path d="M 60 760 C 300 700 420 860 620 820 C 800 790 900 640 1020 660" stroke="#3a8ad6" strokeWidth={46} fill="none" />
    <path d="M 60 760 C 300 700 420 860 620 820 C 800 790 900 640 1020 660" stroke="#8cc7f2" strokeWidth={12} fill="none" />
    {Array.from({ length: 26 }, (_, i) => (
      <circle key={i} cx={100 + ((i * 137) % 880)} cy={950 + ((i * 89) % 500)} r={11} fill="#5fb85a" />
    ))}
    {[[300, 1050, hi1], [720, 1120, hi2]].map(([x, y, hi], i) => (
      <g key={i}>
        <rect x={x - 70} y={y - 50} width={140} height={100} rx={8} fill="#c89a63" stroke={INK} strokeWidth={6} />
        <rect x={x - 46} y={y - 30} width={92} height={60} rx={4} fill="#a57b48" stroke={INK} strokeWidth={4} />
        {hi > 0 && <rect x={x - 90} y={y - 70} width={180} height={140} rx={14} fill="none" stroke="#ffcc33" strokeWidth={10} opacity={hi} />}
      </g>
    ))}
    {pin > 0 && (
      <g transform={`translate(510 1085) scale(${pin})`}>
        <circle r={26} fill="#e2372b" stroke={INK} strokeWidth={5} />
        <circle cx={-8} cy={-8} r={7} fill="#ff9a8f" />
      </g>
    )}
  </g>
);

// S8 35.40–38.86: two farms near the Tigris (top-down)
const S8: React.FC = () => {
  const t = useT(35.4);
  return (
    <Stage>
      <rect width={W} height={H} fill="#6b5338" />
      <Cam z={lerp(t, 35.4, 38.86, 1.25, 1.05)} cy={960}>
        <MapBoard hi1={lerp(t, 35.6, 36.0, 0, 1)} hi2={lerp(t, 35.9, 36.3, 0, 1)} pin={lerp(t, 37.9, 38.3, 0, 1)} />
      </Cam>
      <Vignette />
    </Stage>
  );
};

// S9 38.86–46.18: soldiers over the map; the two farms get their code names
const S9: React.FC = () => {
  const t = useT(38.86);
  return (
    <Stage>
      <Cam z={lerp(t, 38.86, 46.18, 1.0, 1.1)} cy={1200}>
        <Backdrop mood="day" horizon={1000} id="s9" />
        {[[150, 1000, 0.7], [900, 990, 0.8]].map(([x, y, s], i) => <Palm key={i} x={x} y={y} s={s} />)}
        <Farmhouse x={820} y={1010} s={0.5} />
        <SoldierAt x={230} y={1500} h={560} kind="officer" skin="tan" mood="stern" talk={t < 40.3 ? talkAt(t) : 0} blink={blinkAt(t, 2)} look={0.6} />
        <SoldierAt x={850} y={1500} h={560} flip kind="rifleman" skin="light" mood={t > 42.6 ? "smile" : "neutral"} blink={blinkAt(t, 6)} />
        {/* table with the map */}
        <path d="M 230 1300 L 850 1300 L 960 1470 L 120 1470 Z" fill="#7a5a36" stroke={INK} strokeWidth={7} />
        <g transform="translate(160 1300) scale(0.72 0.16)"><MapBoard hi1={lerp(t, 40.4, 40.8, 0, 1)} hi2={lerp(t, 41.5, 41.9, 0, 1)} pin={1} /></g>
        <path d="M 160 1470 V 1640 M 920 1470 V 1640" stroke={INK} strokeWidth={14} />
      </Cam>
    </Stage>
  );
};

// S10 46.18–50.92: six hundred soldiers move in after dark
const S10: React.FC = () => {
  const t = useT(46.18);
  const adv = lerp(t, 46.18, 50.92, 0, 1);
  return (
    <Stage>
      <Cam z={lerp(t, 46.18, 50.92, 1.0, 1.12)} cy={1200}>
        <Backdrop mood="night" horizon={1000} id="s10" />
        <Moon x={860} y={260} />
        {[[80, 1000, 0.8], [300, 980, 0.6], [640, 990, 0.7], [980, 1000, 0.9], [480, 970, 0.5]].map(([x, y, s], i) => <Palm key={i} x={x} y={y} s={s} mood="night" />)}
        <Farmhouse x={820} y={1080} s={0.45} mood="night" />
        {Array.from({ length: 14 }, (_, i) => {
          const row = Math.floor(i / 5);
          const x = -120 + (i % 5) * 230 + row * 90 + adv * 220;
          const y = 1250 + row * 180;
          const h = 300 + row * 70;
          const bob = Math.sin(t * 8 + i) * 4;
          return (
            <g key={i}>
              <Beam x={x + h * 0.36} y={y - h * 0.28 + bob} angle={8 + (i % 3) * 6} len={260 + row * 60} id={`s10-${i}`} o={0.75} />
              <SoldierAt x={x} y={y + bob} h={h} kind={i % 7 === 3 ? "operator" : "rifleman"} skin={(["light", "dark", "tan", "brown"] as const)[i % 4]} mood="stern" nvgDown={i % 2 === 0} light />
            </g>
          );
        })}
      </Cam>
      <Vignette o={0.55} />
    </Stage>
  );
};

// S11 50.92–54.70: Wolverine One — empty; Wolverine Two — empty
const S11: React.FC<{ t0: number; second?: boolean }> = ({ t0, second }) => {
  const t = useT(t0);
  return (
    <Stage>
      <Cam z={lerp(t, t0, t0 + 1.9, 1.0, 1.1)} cy={1100}>
        <rect width={W} height={H} fill={second ? "#232a4f" : "#2a2f55"} />
        <defs>
          <pattern id={`bk${second ? 2 : 1}`} width={120} height={60} patternUnits="userSpaceOnUse">
            <rect width={120} height={60} fill="#3b3f66" /><rect x={4} y={4} width={112} height={24} rx={3} fill="#454a74" /><rect x={-56} y={34} width={112} height={24} rx={3} fill="#40446c" /><rect x={64} y={34} width={112} height={24} rx={3} fill="#40446c" />
          </pattern>
        </defs>
        <rect x={60} y={200} width={960} height={1450} fill={`url(#bk${second ? 2 : 1})`} stroke={INK} strokeWidth={8} />
        <rect x={second ? 160 : 520} y={520} width={380} height={1130} fill="#0d0c14" stroke={INK} strokeWidth={8} />
        <path d={second ? "M 540 520 L 620 480 L 620 1690 L 540 1650 Z" : "M 520 520 L 440 480 L 440 1690 L 520 1650 Z"} fill="#2a4f8a" stroke={INK} strokeWidth={8} />
        <Beam x={second ? 520 : 560} y={1180} angle={second ? 170 : 10} len={360} spread={30} id={`s11${second ? 2 : 1}`} />
        <SoldierAt x={second ? 760 : 320} y={1760} h={980} flip={!second} kind="rifleman" skin={second ? "dark" : "light"} mood="neutral" light blink={blinkAt(t, second ? 7 : 1)} look={second ? -0.8 : 0.8} />
      </Cam>
      <Vignette o={0.55} />
    </Stage>
  );
};

// S12a 54.70–58.90: between the farms a soldier brushes away dirt
const S12a: React.FC = () => {
  const t = useT(54.7);
  const walk = lerp(t, 54.7, 57.0, 0, 1);
  const brush = t > 57.2 ? Math.sin(t * 16) * 18 : 0;
  const dirt = lerp(t, 57.4, 58.8, 1, 0);
  return (
    <Stage>
      <Cam z={lerp(t, 54.7, 58.9, 1.0, 1.25)} cx={560} cy={1450}>
        <Backdrop mood="night" horizon={950} id="s12" />
        {[[100, 950, 0.7], [380, 930, 0.55], [760, 940, 0.65], [1000, 950, 0.85]].map(([x, y, s], i) => <Palm key={i} x={x} y={y} s={s} mood="night" />)}
        <Farmhouse x={140} y={1080} s={0.5} mood="night" />
        <Farmhouse x={960} y={1060} s={0.45} mood="night" />
        <rect x={470} y={1440} width={200} height={34} rx={4} fill="#6b4a2a" stroke={INK} strokeWidth={4} />
        <path d="M 440 1460 q 70 -36 160 -10 q 60 16 110 -2 q 20 26 -30 40 q -130 26 -240 -2 q -30 -12 0 -26 Z" fill="#a58a52" stroke={INK} strokeWidth={4} opacity={dirt} />
        <Beam x={750 - walk * 120} y={1300} angle={150} len={340} spread={26} id="s12" />
        <SoldierAt x={900 - walk * 150 + brush} y={1520} h={560} flip kind="rifleman" skin="light" mood={t > 58.3 ? "surprised" : "neutral"} light look={-0.6} />
      </Cam>
      <Vignette o={0.55} />
    </Stage>
  );
};

// S12b 58.90–60.22: the hatch, lit red
const S12b: React.FC = () => {
  const t = useT(58.9);
  return (
    <Stage>
      <rect width={W} height={H} fill="#3a4062" />
      {Array.from({ length: 30 }, (_, i) => <ellipse key={i} cx={(i * 197) % W} cy={(i * 311) % H} rx={14} ry={8} fill="#2a2f4d" />)}
      <Cam z={lerp(t, 58.9, 60.22, 1.0, 1.12)}>
        <g transform="translate(540 1000) rotate(-12)">
          <rect x={-330} y={-230} width={660} height={460} rx={10} fill="#5a3a24" stroke={INK} strokeWidth={10} />
          {[-165, 0, 165].map((x) => <path key={x} d={`M ${x} -230 V 230`} stroke="#3d2716" strokeWidth={10} />)}
          <circle r={40} fill="none" stroke="#2a1a10" strokeWidth={12} />
          <rect x={-330} y={-230} width={660} height={460} rx={10} fill="#ff4f43" opacity={0.35} />
        </g>
        <Beam x={1100} y={300} angle={128} len={1100} spread={24} id="s12b1" o={0.8} />
        <Beam x={-60} y={500} angle={30} len={900} spread={20} id="s12b2" o={0.6} />
      </Cam>
      <Vignette o={0.5} />
    </Stage>
  );
};

// S13 60.22–66.69: inside — the bearded man, the pistol, the cash
const S13: React.FC = () => {
  const t = useT(60.22);
  const shot = t < 62.3 ? 0 : t < 63.5 ? 1 : 2;
  return (
    <Stage>
      <rect width={W} height={H} fill="#d6a865" />
      {Array.from({ length: 50 }, (_, i) => <circle key={i} cx={(i * 211) % W} cy={(i * 397) % H} r={6 + (i % 4) * 2} fill={i % 2 ? "#c4924f" : "#e5bd7f"} />)}
      <rect width={W} height={H} fill="#000" opacity={0.12} />
      {shot === 0 && (
        <Cam z={lerp(t, 60.22, 62.3, 1.0, 1.08)} cy={900}>
          <g transform="translate(540 1500)"><Saddam variant="captured" mood="neutral" height={2100} blink={blinkAt(t, 3)} look={0.3} style={{ transform: "translate(-525px,-1700px)" }} /></g>
        </Cam>
      )}
      {shot === 1 && (
        <Cam z={lerp(t, 62.3, 63.5, 1.0, 1.1)}>
          <Pistol x={330} y={1060} s={4.2} rot={-8} />
        </Cam>
      )}
      {shot === 2 && (
        <Cam z={lerp(t, 63.5, 66.69, 1.0, 1.12)}>
          <Cash x={330} y={1250} s={3.2} />
          <path d="M 260 1300 h 560" stroke="#a87a42" strokeWidth={8} />
        </Cam>
      )}
      <Vignette o={0.5} />
    </Stage>
  );
};

// S14 66.69–70.20: hands up out of the hole, a soldier above; "willing to negotiate"
const S14: React.FC = () => {
  const t = useT(66.69);
  const rise = lerp(t, 66.7, 67.7, 0, 1);
  return (
    <Stage>
      <Cam z={lerp(t, 66.69, 70.2, 1.0, 1.15)} cy={1200}>
        <Backdrop mood="night" horizon={950} id="s14" />
        {[[120, 950, 0.7], [860, 940, 0.75]].map(([x, y, s], i) => <Palm key={i} x={x} y={y} s={s} mood="night" />)}
        <SoldierAt x={300} y={1180} h={520} kind="rifleman" skin="light" mood="stern" light blink={blinkAt(t, 2)} look={0.7} />
        <Beam x={480} y={1000} angle={52} len={520} spread={22} id="s14" />
        {/* hole */}
        <path d="M 330 1580 L 790 1580 L 860 1700 L 260 1700 Z" fill="#1a1410" stroke={INK} strokeWidth={6} />
        <g clipPath="url(#hole14)">
          <SaddamAt x={560} y={2140 - rise * 380} h={900} variant="captured" mood="neutral" surrender={rise} blink={blinkAt(t, 5)} talk={t > 68.0 && t < 70 ? talkAt(t) : 0} />
        </g>
        <defs><clipPath id="hole14"><rect x={0} y={0} width={W} height={1640} /></clipPath></defs>
        {/* front lip of the hole */}
        <path d="M 330 1640 L 790 1640 L 860 1700 L 260 1700 Z" fill="#c9a26a" stroke={INK} strokeWidth={6} />
      </Cam>
      <Vignette o={0.55} />
    </Stage>
  );
};

// S15 70.20–77.48: the air vent (lucky) … and only one way out (unlucky)
const S15: React.FC = () => {
  const t = useT(70.2);
  const vent = t < 73.9 ? lerp(t, 71.6, 72.2, 0, 1) : lerp(t, 73.9, 74.3, 1, 0);
  const hatch = lerp(t, 75.6, 76.2, 0, 1);
  return (
    <Stage>
      <Cam z={t < 73.9 ? lerp(t, 70.2, 73.9, 1.25, 1.35) : lerp(t, 73.9, 77.48, 1.0, 1.05)} cx={t < 73.9 ? 330 : 540} cy={t < 73.9 ? 1000 : 1150}>
        <Backdrop mood="night" horizon={800} id="s15" />
        {[[120, 800, 0.6], [900, 790, 0.7]].map(([x, y, s], i) => <Palm key={i} x={x} y={y} s={s} mood="night" />)}
        {t > 73.9 && [0, 1, 2].map((i) => <SoldierAt key={i} x={560 + i * 150} y={810} h={300} kind="rifleman" skin={(["light", "dark", "tan"] as const)[i]} mood="stern" light />)}
        <Hideout y={810} mood="night" ventGlow={vent} hatchGlow={hatch} id="s15" />
      </Cam>
      <Vignette o={0.45} />
    </Stage>
  );
};

// S16a 77.48–82.22: the best hiding place is the one already searched (day, a soldier standing right on top)
const S16a: React.FC = () => {
  const t = useT(77.48);
  return (
    <Stage>
      <Cam z={lerp(t, 77.48, 82.22, 1.0, 1.1)} cy={1100}>
        <Backdrop mood="day" horizon={800} id="s16" />
        {[[100, 800, 0.7], [380, 790, 0.55], [960, 800, 0.8]].map(([x, y, s], i) => <Palm key={i} x={x} y={y} s={s} />)}
        <SoldierAt x={715} y={810} h={360} kind="rifleman" skin="brown" mood="neutral" blink={blinkAt(t, 8)} look={lerp(t, 78, 81, -1, 1)} />
        <Hideout y={810} mood="day" id="s16" />
      </Cam>
    </Stage>
  );
};

// S16b 82.22–86.29: soldiers had searched that exact area before (day, walking past the vent pipe)
const S16b: React.FC = () => {
  const t = useT(82.22);
  const walk = lerp(t, 82.22, 86.29, 0, 1);
  return (
    <Stage>
      <Cam z={lerp(t, 82.22, 86.29, 1.08, 1.0)} cy={1200}>
        <Backdrop mood="day" horizon={1000} id="s16b" />
        {[[100, 1000, 0.7], [520, 980, 0.5], [880, 990, 0.75]].map(([x, y, s], i) => <Palm key={i} x={x} y={y} s={s} />)}
        <Farmhouse x={250} y={1100} s={0.55} />
        <rect x={600} y={1360} width={22} height={90} fill="#4a5f86" stroke={INK} strokeWidth={4} />
        <path d="M 520 1460 q 70 -30 160 -8 q 50 14 100 -2 q 20 22 -26 36 q -120 24 -226 -2 q -26 -10 -8 -24 Z" fill="#b8955a" stroke={INK} strokeWidth={4} />
        {[0, 1, 2].map((i) => (
          <SoldierAt key={i} x={980 - walk * 760 + i * 170} y={1560 + (i % 2) * 70} h={460} flip kind="rifleman" skin={(["light", "tan", "dark"] as const)[i]} mood="neutral" blink={blinkAt(t, i + 3)} />
        ))}
      </Cam>
    </Stage>
  );
};

// S17 86.29–91.41: the news goes round the world — Baghdad press conference (14 Dec 2003);
// the US administrator Paul Bremer at the podium: "Ladies and gentlemen, we got him." Camera flashes everywhere.
const flashAt = (t: number, i: number) => { const k = (t * 30 + i * 53) % (23 + (i % 5) * 7); return k < 3 ? 1 - k / 3 : 0; };
const PressRoom: React.FC<{ t: number; talk: number; smile: number; blink: number; flashes: number }> = ({ t, talk, smile, blink, flashes }) => (
  <g>
    {/* curtain backdrop */}
    <rect width={W} height={H} fill="#1d2f5e" />
    {Array.from({ length: 14 }, (_, i) => <rect key={i} x={i * 80} y={0} width={40} height={H} fill="#24396f" />)}
    <rect x={0} y={0} width={W} height={H} fill="url(#pressGlow)" />
    <defs>
      <radialGradient id="pressGlow" cx={540} cy={700} r={700} gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#ffffff" stopOpacity={0.18} />
        <stop offset="1" stopColor="#000" stopOpacity={0.35} />
      </radialGradient>
    </defs>
    {/* flags on poles */}
    {[[150, "us"], [930, "iq"]].map(([x, k]) => (
      <g key={k as string} transform={`translate(${x} 0)`}>
        <path d="M 0 380 V 1400" stroke="#c9a640" strokeWidth={10} />
        <circle cx={0} cy={372} r={14} fill="#d4af37" stroke={INK} strokeWidth={3} />
        {k === "us" ? (
          <g transform="translate(6 400)">
            <path d="M 0 0 Q 70 30 150 0 V 300 Q 70 330 0 300 Z" fill="#fff" stroke={INK} strokeWidth={4} />
            {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M 0 ${i * 43} Q 70 ${30 + i * 43} 150 ${i * 43} V ${i * 43 + 21} Q 70 ${51 + i * 43} 0 ${i * 43 + 21} Z`} fill="#b3261e" />)}
            <path d="M 0 0 Q 35 16 70 13 V 150 Q 35 152 0 150 Z" fill="#2c4a8a" />
            {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={12 + (i % 3) * 22} cy={28 + Math.floor(i / 3) * 32} r={4} fill="#fff" />)}
          </g>
        ) : (
          <g transform="translate(-156 400)">
            <path d="M 0 0 Q 80 30 150 0 V 300 Q 80 330 0 300 Z" fill="#fff" stroke={INK} strokeWidth={4} />
            <path d="M 0 0 Q 80 30 150 0 V 100 Q 80 130 0 100 Z" fill="#c8202f" />
            <path d="M 0 200 Q 80 230 150 200 V 300 Q 80 330 0 300 Z" fill="#111" />
            {[40, 75, 110].map((x) => <path key={x} transform={`translate(${x} ${162}) scale(0.9)`} d="M 0 -14 L 4 -4 L 14 -4 L 6 3 L 9 13 L 0 7 L -9 13 L -6 3 L -14 -4 L -4 -4 Z" fill="#1f7a3a" />)}
          </g>
        )}
      </g>
    ))}
    {/* speaker */}
    <Place x={540} y={1560} h={1100}><Bremer height={1100} talk={talk} smile={smile} blink={blink} look={0.1} /></Place>
    {/* podium + microphones */}
    {[-90, -50, -10, 30, 70, 100].map((dx, i) => (
      <g key={i}>
        <path d={`M ${540 + dx} 1250 L ${540 + dx * 0.4} 1190`} stroke="#222" strokeWidth={7} />
        <rect x={540 + dx * 0.4 - 16} y={1150 - (i % 3) * 8} width={32} height={46} rx={14} fill={["#333", "#c0392b", "#1f5fa8", "#444", "#e0b030", "#2a2a2a"][i]} stroke={INK} strokeWidth={4} />
      </g>
    ))}
    <path d="M 330 1250 H 750 L 720 1700 H 360 Z" fill="#6b4426" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <rect x={310} y={1230} width={460} height={40} rx={8} fill="#7d522f" stroke={INK} strokeWidth={7} />
    <circle cx={540} cy={1420} r={70} fill="#c9a640" stroke={INK} strokeWidth={6} opacity={0.85} />
    <circle cx={540} cy={1420} r={50} fill="none" stroke={INK} strokeWidth={4} opacity={0.5} />
    {/* press: heads, shoulders and cameras, flashing */}
    {Array.from({ length: 7 }, (_, i) => {
      const x = 70 + i * 160 + (i % 2) * 30;
      const y = 1780 + (i % 3) * 40;
      const f = flashes * flashAt(t, i);
      return (
        <g key={i}>
          <path d={`M ${x - 110} 1920 Q ${x - 100} ${y + 40} ${x} ${y + 30} Q ${x + 100} ${y + 40} ${x + 110} 1920 Z`} fill="#0d1226" />
          <circle cx={x} cy={y - 30} r={56} fill="#0d1226" />
          <g transform={`translate(${x + (i % 2 ? 40 : -60)} ${y - 150}) rotate(${(i % 3 - 1) * 8})`}>
            <rect x={-46} y={-30} width={92} height={60} rx={10} fill="#141a30" stroke="#2a3150" strokeWidth={4} />
            <circle cx={0} cy={0} r={18} fill="#0a0d1a" stroke="#3a4266" strokeWidth={4} />
            <rect x={14} y={-46} width={26} height={16} rx={3} fill="#2a3150" />
            {f > 0 && <circle cx={27} cy={-38} r={40 + f * 90} fill="#fff" opacity={f} />}
          </g>
        </g>
      );
    })}
    {/* whole-frame flash wash */}
    <rect width={W} height={H} fill="#fff" opacity={flashes * 0.22 * Math.max(...[0, 1, 2, 3, 4, 5, 6].map((i) => flashAt(t, i)))} />
  </g>
);
const S17: React.FC = () => {
  const t = useT(86.29);
  const close = lerp(t, 89.7, 90.1, 0, 1);
  const speaking = t > 86.6 && t < 89.4 ? talkAt(t) * 0.6 : t > 90.05 && t < 91.1 ? talkAt(t) : 0;
  return (
    <Stage>
      <Cam z={lerp(t, 86.29, 89.7, 1.0, 1.12) + close * 0.75} cy={lerp(t, 86.29, 90.1, 1150, 780)}>
        <PressRoom t={t} talk={speaking} smile={t > 89.9 ? 1 : 0.2} blink={blinkAt(t, 3)} flashes={t > 89.95 ? 1 : 0.55} />
      </Cam>
      <Vignette o={0.4} />
    </Stage>
  );
};

// S18 91.41–99.89: 1959, young Saddam swims across the Tigris at sunset
const River: React.FC<{ mood: "sunset" | "night"; id: string }> = ({ mood, id }) => (
  <g>
    <Backdrop mood={mood} horizon={820} stars={mood === "night"} id={id} />
    {[[80, 820, 0.55], [230, 812, 0.45], [600, 816, 0.5], [760, 808, 0.42], [960, 820, 0.55]].map(([x, y, s], i) => <Palm key={i} x={x} y={y} s={s} mood={mood} />)}
    <rect x={640} y={720} width={300} height={100} fill={mood === "night" ? "#3a3556" : "#8a5a4a"} stroke={INK} strokeWidth={5} />
    <rect x={-50} y={820} width={W + 100} height={H} fill={mood === "night" ? "#1d2c5c" : "#3f6fb8"} />
    <path d={`M -50 820 H ${W + 50} V 880 C 700 900 300 860 -50 900 Z`} fill={mood === "night" ? "#2a3a70" : "#f0a36d"} opacity={0.55} />
    {Array.from({ length: 22 }, (_, i) => (
      <path key={i} d={`M ${(i * 173) % W} ${980 + ((i * 97) % 900)} q 20 -10 40 0`} stroke={mood === "night" ? "#5a74b8" : "#a9d0ff"} strokeWidth={5} fill="none" strokeLinecap="round" />
    ))}
  </g>
);
const S18: React.FC = () => {
  const t = useT(91.41);
  const swim = lerp(t, 91.41, 99.89, 0, 1);
  return (
    <Stage>
      <Cam z={lerp(t, 91.41, 99.89, 1.0, 1.15)} cy={1100}>
        <River mood="sunset" id="s18" />
        <g transform={`translate(${-150 + swim * 820} ${1150 - swim * 140})`}>
          <g clipPath="url(#water18)">
            <SaddamAt x={0} y={330 + Math.sin(t * 5) * 8} h={720} variant="young" mood="stern" blink={blinkAt(t, 4)} look={0.4} wave={(Math.sin(t * 5) + 1) / 2} />
          </g>
          <defs><clipPath id="water18"><rect x={-400} y={-600} width={800} height={600} /></clipPath></defs>
          <ellipse cx={0} cy={0} rx={200} ry={26} fill="#a9d0ff" opacity={0.85} />
          <path d={`M -150 0 q -60 ${8 + Math.sin(t * 6) * 6} -140 0`} stroke="#d6ecff" strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
      </Cam>
    </Stage>
  );
};

// S19 99.89–end: forty-four years later — on the map: the 1959 crossing point on the Tigris, and the capture spot
// only a few hundred metres away; then the photo of him coming out of the hole with both hands up.
const S19: React.FC = () => {
  const t = useT(99.89);
  const swimPath = lerp(t, 100.1, 100.9, 0, 1);
  const pin1 = lerp(t, 99.95, 100.35, 0, 1);
  const pin2 = lerp(t, 101.6, 102.0, 0, 1);
  const dist = lerp(t, 102.1, 103.0, 0, 1);
  const photo = lerp(t, 103.9, 104.5, 0, 1);
  const P1 = [380, 470], P2 = [620, 790];
  const Pin: React.FC<{ x: number; y: number; k: number; color: string; label: string }> = ({ x, y, k, color, label }) => k > 0 ? (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <path d="M 0 0 C -10 -24 -34 -40 -34 -64 A 34 34 0 1 1 34 -64 C 34 -40 10 -24 0 0 Z" fill={color} stroke={INK} strokeWidth={6} />
      <circle cx={0} cy={-64} r={13} fill="#fff" stroke={INK} strokeWidth={4} />
      <g transform="translate(0 -128)">
        <rect x={-74} y={-30} width={148} height={56} rx={14} fill="#fff" stroke={INK} strokeWidth={5} />
        <text x={0} y={12} textAnchor="middle" fontFamily={FONT_NUM} fontSize={38} fill={INK}>{label}</text>
      </g>
    </g>
  ) : null;
  return (
    <Stage>
      <rect width={W} height={H} fill="#6b5338" />
      <Cam z={lerp(t, 99.89, 103.6, 1.08, 1.0) - photo * 0.04} cy={900}>
        {/* the map */}
        <rect x={50} y={180} width={980} height={1560} rx={18} fill="#f3ecd9" stroke={INK} strokeWidth={8} />
        {Array.from({ length: 11 }, (_, i) => <path key={`v${i}`} d={`M ${50 + i * 98} 180 V 1740`} stroke="#d9cfb6" strokeWidth={2} />)}
        {Array.from({ length: 17 }, (_, i) => <path key={`h${i}`} d={`M 50 ${180 + i * 98} H 1030`} stroke="#d9cfb6" strokeWidth={2} />)}
        <path d="M 50 600 C 250 560 340 700 520 660 C 700 620 820 520 1030 560" stroke="#3a8ad6" strokeWidth={70} fill="none" />
        <path d="M 50 600 C 250 560 340 700 520 660 C 700 620 820 520 1030 560" stroke="#8cc7f2" strokeWidth={16} fill="none" />
        <text x={880} y={500} textAnchor="middle" fontFamily={FONT_NUM} fontSize={40} fill="#2f6fae">دجله</text>
        {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={90 + ((i * 137) % 900)} cy={820 + ((i * 89) % 300)} r={12} fill="#5fb85a" />)}
        <rect x={700} y={800} width={110} height={80} rx={8} fill="#c89a63" stroke={INK} strokeWidth={6} />
        {/* 1959: the swim across */}
        <path d={`M 380 470 L ${380 + swimPath * 30} ${470 + swimPath * 300}`} stroke="#1d4f8a" strokeWidth={8} strokeDasharray="4 18" strokeLinecap="round" fill="none" />
        <Pin x={P1[0]} y={P1[1]} k={pin1} color="#3a86ff" label="۱۹۵۹" />
        {/* a few hundred metres apart */}
        {dist > 0 && (
          <g opacity={dist}>
            <path d={`M ${P1[0]} ${P1[1]} L ${P1[0] + (P2[0] - P1[0]) * dist} ${P1[1] + (P2[1] - P1[1]) * dist}`} stroke="#e2372b" strokeWidth={8} strokeDasharray="22 14" strokeLinecap="round" />
            <g transform={`translate(${(P1[0] + P2[0]) / 2 - 150} ${(P1[1] + P2[1]) / 2 + 40})`}>
              <rect x={-110} y={-34} width={220} height={60} rx={14} fill="#e2372b" stroke={INK} strokeWidth={5} />
              <text x={0} y={10} textAnchor="middle" fontFamily={FONT_NUM} fontSize={34} fill="#fff">چند صد متر</text>
            </g>
          </g>
        )}
        <Pin x={P2[0]} y={P2[1]} k={pin2} color="#e2372b" label="۲۰۰۳" />
      </Cam>
      {/* the photo: hands up out of the hole */}
      {photo > 0 && (
        <g transform={`translate(540 1430) rotate(${(1 - photo) * -14 + 3}) scale(${0.6 + photo * 0.4})`} opacity={Math.min(1, photo * 1.6)}>
          <rect x={-330} y={-330} width={660} height={640} rx={10} fill="#fffdf6" stroke={INK} strokeWidth={6} />
          <svg x={-300} y={-300} width={600} height={520} viewBox="230 1000 620 540">
            <Backdrop mood="night" horizon={1300} id="s19p" />
            <SoldierAt x={330} y={1330} h={300} kind="rifleman" skin="light" mood="stern" light />
            <path d="M 380 1460 L 720 1460 L 770 1540 L 330 1540 Z" fill="#1a1410" stroke={INK} strokeWidth={6} />
            <g clipPath="url(#hole19)"><SaddamAt x={550} y={1690} h={620} variant="captured" mood="neutral" surrender={1} /></g>
            <defs><clipPath id="hole19"><rect x={0} y={0} width={W} height={1500} /></clipPath></defs>
            <path d="M 380 1500 L 720 1500 L 770 1540 L 330 1540 Z" fill="#c9a26a" stroke={INK} strokeWidth={6} />
          </svg>
          <rect x={-300} y={-300} width={600} height={520} fill="none" stroke={INK} strokeWidth={4} />
          <text x={0} y={280} textAnchor="middle" fontFamily={FONT_NUM} fontSize={40} fill={INK}>۲۰۰۳</text>
        </g>
      )}
      <Vignette o={0.4} />
    </Stage>
  );
};

const SCENES: [number, number, React.FC][] = [
  [0, 8.94, S1], [8.94, 13.1, S2], [13.1, 14.06, S3a], [14.06, 15.26, S3b], [15.26, 17.56, S3c], [17.56, 20.84, S4],
  [20.84, 24.86, S5a], [24.86, 26.54, S5b], [26.54, 29.4, S6a], [29.4, 32.0, S6b], [32.0, 35.4, S7], [35.4, 38.86, S8],
  [38.86, 46.18, S9], [46.18, 50.92, S10], [50.92, 52.88, () => <S11 t0={50.92} />], [52.88, 54.7, () => <S11 t0={52.88} second />],
  [54.7, 58.9, S12a], [58.9, 60.22, S12b], [60.22, 66.69, S13], [66.69, 70.2, S14], [70.2, 77.48, S15], [77.48, 82.22, S16a],
  [82.22, 86.29, S16b], [86.29, 91.41, S17], [91.41, 99.89, S18], [99.89, AUDIO_LEN + TAIL, S19],
];

// ─────────────────────────────── captions: 1–3 words, white with a black outline, the key word in yellow
type Chunk = { a: number; b: number; words: string[]; key: number };
const CHUNKS: Chunk[] = (() => {
  const out: Chunk[] = [];
  let cur: [number, number, string][] = [];
  const flush = () => {
    if (!cur.length) return;
    const words = cur.map((w) => w[2]);
    const key = words.reduce((k, w, i) => (w.replace(/[«»،.:]/g, "").length > words[k].replace(/[«»،.:]/g, "").length ? i : k), 0);
    out.push({ a: cur[0][0], b: cur[cur.length - 1][1], words, key });
    cur = [];
  };
  for (const w of WORDS) {
    cur.push(w);
    const punct = /[،.:»]$/.test(w[2]);
    if (punct || cur.length >= 3 || w[1] - cur[0][0] > 1.1) flush();
  }
  flush();
  // each chunk stays until the next one starts
  return out.map((c, i) => ({ ...c, b: i + 1 < out.length ? out[i + 1].a : c.b + 0.6 }));
})();

// scenes whose important action sits at the bottom of the frame: captions move to the middle there
const TOP_CAPTIONS: [number, number][] = [
  [0, 8.94], // the hideout with Saddam lying inside
  [29.4, 32.0], // the queue of relatives reaching the bottom
  [38.86, 46.18], // the map table
  [50.92, 54.7], // Wolverine One / Two doorways
  [54.7, 58.9], // the soldier finding the mat over the hatch
  [66.69, 70.2], // hands up out of the hole
  [82.22, 86.29], // soldiers walking over the hideout area
  [99.89, 200], // the map up top, the hands-up photo at the bottom
];

const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const t = (frame / FPS) * SPEED;
  const c = CHUNKS.find((k) => t >= k.a && t < k.b);
  if (!c) return null;
  const pop = interpolate(t - c.a, [0, 0.12], [0.86, 1], { extrapolateRight: "clamp" });
  const mid = TOP_CAPTIONS.some(([a, b]) => c.a >= a && c.a < b);
  return (
    <AbsoluteFill style={mid
      ? { justifyContent: "center", alignItems: "center" }
      : { justifyContent: "flex-end", alignItems: "center", paddingBottom: 300 }}>
      <div style={{ direction: "rtl", fontFamily: FONT_NUM, fontSize: 58, lineHeight: 1.25, textAlign: "center", padding: "0 120px", whiteSpace: "nowrap", transform: `scale(${pop})`,
        WebkitTextStroke: "9px #000", paintOrder: "stroke fill", textShadow: "0 5px 0 rgba(0,0,0,0.4)" }}>
        {c.words.map((w, i) => (
          <span key={i} style={{ color: i === c.key ? "#ffcc33" : "#ffffff" }}>{w.replace(/[«»]/g, "")}{i < c.words.length - 1 ? " " : ""}</span>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// Watermarks, top-left, taking turns: MajaraStory 5s (1–6, 16–21, …) and the HamdelGap sponsor in the 10s gaps
// between them (6–16, 21–31, …). 0.5s fades inside each slot; opacity & shadow are part of each design.
// The MajaraStory 91s slot is skipped: the video ends at ~93.8s, before it could finish.
const WM_SLOTS = [1, 16, 31, 46, 61, 76];
const SPONSOR_SLOTS = [6, 21, 36, 51, 66, 81];
const slotOpacity = (t: number, slots: number[], len: number) =>
  Math.max(0, ...slots.map((k) => Math.min(1, Math.max(0, Math.min((t - k) * 2, (k + len - t) * 2)))));
const Watermark: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const o = slotOpacity(t, WM_SLOTS, 5);
  // sponsor steps aside while the bearded man fills the frame up to the top-left corner (inside the hideout)
  const so = slotOpacity(t, SPONSOR_SLOTS, 10) * (1 - Math.max(0, Math.min(1, Math.min((t - 53.55) * 3, (56.35 - t) * 3))));
  return (
    <>
      {o > 0 && <Img src={staticFile("watermark/MajaraStory-watermark.png")} style={{ position: "absolute", left: 30, top: 180, width: 268, height: 92, opacity: o }} />}
      {so > 0 && <div style={{ position: "absolute", left: 50, top: 190, opacity: so }}><HamdelWatermark v={HAMDEL_WM} /></div>}
    </>
  );
};

export const V01: React.FC<{ withAudio: boolean }> = ({ withAudio }) => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {SCENES.map(([a, b, C], i) => (
        <Sequence key={i} from={fr(a)} durationInFrames={fr(b) - fr(a)}><C /></Sequence>
      ))}
      <Captions />
      <Watermark />
      {withAudio && <Audio src={staticFile("vo/narration-fast.mp3")} />}
      {fps !== FPS && null}
    </AbsoluteFill>
  );
};
