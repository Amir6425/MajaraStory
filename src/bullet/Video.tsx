// "What happens if a bullet hits your stomach?" — raw English explainer (no watermark, no ending).
// Built with the what-if-explainer kit. Clinical, stylized visuals only (no gore).
//
// beat → scene → device
//  0 hook        bullet frozen mid-air toward the belly        SlowMo, cam zoom, target ring
//  8 speed       bullet side view with speed lines             Counter m/s + km/h, ScaleBar
// 21 skin        cross-section, skin dents then tears          Timer ms, TissueStack(bulge<0)
// 34 channel     tunnel through fat and muscle                 channel, speed Counter dropping, Tags
// 49 cavity      tissue balloons outward                       cavity, Badge
// 63 snap        cavity collapses in milliseconds              Timer, Burst
// 72 gut         intestine loop stretches and recovers         Lens, Mark ✓
// 82 liver       liver can't stretch, it splits                Lens, crack lines, Burst, Mark ✗
// 92 over        full path, 0.001 s                            x-ray path, Timer
//100 danger      the real danger is bleeding                   Danger vignette, Badge
//110 vessels     aorta, vena cava, liver ≈10 % of blood        Tags
//128 shock       blood level falls past one third              Meter, BP Counter, Badge
//142 symptoms    heart races, pale, brain fades                ECG monitor, badges
//155 infection   bacteria multiply over hours                  MicroFrame, Timer hours
//169 myth        movies fly backwards ✗ / reality ✓            VsCard, momentum bars
//187 good news   most people survive                           Counter 88 %, Mark ✓
//196 action      press on the wound, call for help             hands, phone
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Crew } from "../characters/SpaceCast";
import { TissueStack } from "../explainer/anatomy";
import { Badge, Burst, C, Captions, cam, Counter, Danger, env, fade, FPS, INK, k, Lens, makeChunks, Mark, Meter, MicroFrame, rnd, sceneAt, ScaleBar, SlowMo, Tag, timing, Title, VsCard } from "../explainer/kit";
import { FONT_EN } from "../fonts";
import { AUDIO_LEN, WORDS } from "./words";

const { wn, we } = timing(WORDS);
export const BULLET_FRAMES = Math.round((AUDIO_LEN + 0.5) * FPS);
const CHUNKS = makeChunks(WORDS);
const lin = Easing.linear;

const S = {
  hook: 0, speed: wn(8), skin: wn(21), channel: wn(34), cavity: wn(49), snap: wn(63), gut: wn(72), liver: wn(82), over: wn(92),
  danger: wn(100), vessels: wn(110), shock: wn(128), symptoms: wn(142), infection: wn(155), myth: wn(169), good: wn(187), action: wn(196),
};
const SCENES = Object.entries(S) as [keyof typeof S, number][];

// ── props
/** bullet, nose pointing +x, length ~ 3.2 × r */
const Bullet: React.FC<{ r?: number; trail?: number }> = ({ r = 30, trail = 0 }) => (
  <g>
    {trail > 0 && Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-r * 1.6 - 40 - i * 10} ${(i - 2.5) * r * 0.3} h ${-trail * (120 + rnd(i) * 160)}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.7 - i * 0.06} />)}
    <path d={`M ${-r * 1.6} ${-r} H ${r * 0.4} C ${r * 1.4} ${-r} ${r * 1.9} ${-r * 0.4} ${r * 1.9} 0 C ${r * 1.9} ${r * 0.4} ${r * 1.4} ${r} ${r * 0.4} ${r} H ${-r * 1.6} Z`} fill="#c87a3a" stroke={INK} strokeWidth={Math.max(3, r * 0.12)} />
    <path d={`M ${-r * 1.4} ${-r * 0.62} H ${r * 0.6} C ${r * 1.2} ${-r * 0.62} ${r * 1.5} ${-r * 0.35} ${r * 1.6} ${-r * 0.15}`} stroke="#f2b878" strokeWidth={r * 0.22} fill="none" strokeLinecap="round" opacity={0.8} />
    <path d={`M ${-r * 1.6} ${-r} V ${r}`} stroke="#8a4a1a" strokeWidth={r * 0.18} />
  </g>
);
const Ecg: React.FC<{ t: number; bpm: number; x: number; y: number; a: number }> = ({ t, bpm, x, y, a }) => {
  if (a <= 0) return null;
  const per = 60 / bpm, W = 620;
  const pts = Array.from({ length: 125 }, (_, i) => {
    const tt = t - (124 - i) * 0.02, ph = ((tt % per) + per) % per / per;
    const v = ph < 0.04 ? -ph * 400 : ph < 0.07 ? -16 + (ph - 0.04) * 3600 : ph < 0.1 ? 92 - (ph - 0.07) * 3400 : ph > 0.3 && ph < 0.4 ? -Math.sin(((ph - 0.3) / 0.1) * Math.PI) * 14 : 0;
    return `${i ? "L" : "M"} ${(i / 124) * W} ${-v}`;
  }).join(" ");
  return (
    <g opacity={a} transform={`translate(${x} ${y})`}>
      <rect x={-20} y={-130} width={W + 300} height={240} rx={20} fill="#061410" stroke="#2f9a4a" strokeWidth={5} />
      <path d={pts} stroke="#4aff8a" strokeWidth={5} fill="none" />
      <text x={W + 30} y={-60} fontFamily={FONT_EN} fontSize={34} fill="#4aff8a">HEART</text>
      <text x={W + 30} y={30} fontFamily={FONT_EN} fontSize={100} fill="#4aff8a">{Math.round(bpm)}</text>
      <text x={W + 30} y={80} fontFamily={FONT_EN} fontSize={30} fill="#4aff8a">BPM</text>
    </g>
  );
};
const Bacteria: React.FC<{ t: number; n: number }> = ({ t, n }) => (
  <g>{Array.from({ length: Math.round(n) }, (_, i) => {
    const x = 540 + (rnd(i) - 0.5) * 820 + Math.sin(t * 2 + i) * 10, y = 900 + (rnd(i + 50) - 0.5) * 820 + Math.cos(t * 2 + i) * 10;
    return <g key={i} transform={`translate(${x} ${y}) rotate(${rnd(i + 9) * 180})`}><rect x={-26} y={-11} width={52} height={22} rx={11} fill={i % 3 ? "#6ac86a" : "#a8d84a"} stroke="#2a6a2a" strokeWidth={3} />
      <path d="M 26 0 q 12 -8 22 0" stroke="#2a6a2a" strokeWidth={3} fill="none" /></g>;
  })}</g>
);
const Liver: React.FC<{ crack: number }> = ({ crack }) => (
  <g>
    <path d="M -230 -40 C -220 -150 60 -170 220 -110 C 260 -60 180 40 40 90 C -60 120 -230 80 -230 -40 Z" fill={C.liver} stroke={INK} strokeWidth={8} />
    <path d="M -150 -90 C -60 -120 60 -120 150 -90" stroke="#b84a4a" strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.6} />
    {crack > 0 && [[-10, -130, 1], [-40, -40, -1], [60, -60, 1]].map(([x, y, s], i) => (
      <path key={i} d={`M ${x} ${y} l ${s * 30} 40 l ${-s * 20} 30 l ${s * 30} 40 l ${-s * 16} 30`} stroke="#1a0606" strokeWidth={10} fill="none" strokeLinecap="round" strokeDasharray={`${crack * 200} 200`} />
    ))}
  </g>
);
const Gut: React.FC<{ stretch: number }> = ({ stretch }) => (
  <g>{[-1, 0, 1].map((j) => <path key={j} d={`M -300 ${j * 110} C -150 ${j * 110 - 60 - stretch * (j === 0 ? 70 : 20)} 150 ${j * 110 + 60 + stretch * (j === 0 ? 70 : 20)} 300 ${j * 110}`} stroke={j === 0 ? "#e89a8a" : "#d88a7a"} strokeWidth={78 - (j === 0 ? stretch * 26 : 0)} fill="none" strokeLinecap="round" />)}
    <path d={`M -300 0 C -150 ${-60 - stretch * 70} 150 ${60 + stretch * 70} 300 0`} stroke="#f6c0b0" strokeWidth={10} fill="none" opacity={0.6} /></g>
);
const Hands: React.FC<{ press: number }> = ({ press }) => (
  <g transform={`translate(540 ${1000 + press * 30})`}>
    {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 40} 0) scale(${s} 1)`}>
      <path d="M -10 -40 C 60 -70 160 -60 200 -20 L 210 40 C 150 70 40 70 -10 40 Z" fill="#c98a62" stroke={INK} strokeWidth={6} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${150 + i * 6} ${-40 + i * 22} h 60`} stroke={INK} strokeWidth={4} />)}
    </g>)}
  </g>
);

// body placement for the Crew rig (box 400×800 → screen)
const BX = 252, BY = 300, BSC = 1.44;
const b2s = (x: number, y: number) => [BX + x * BSC, BY + y * BSC] as const;
const [BELX, BELY] = b2s(210, 560);

export const BulletVideo: React.FC<{ withAudio: boolean }> = ({ withAudio }) => {
  const t = useCurrentFrame() / FPS;
  const scene = sceneAt(t, SCENES);
  const Y0 = 760; // skin line in cross-section scenes
  const speedAt = (d: number) => interpolate(d, [0, 60, 230, 420], [360, 330, 260, 160], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: "#0d1420" }}>
      {withAudio && <Audio src={staticFile("vo-bullet/narration.mp3")} />}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="room" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a3448" /><stop offset="1" stopColor="#141a26" /></linearGradient>
          <linearGradient id="lab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dfeef4" /><stop offset="1" stopColor="#b8d4e0" /></linearGradient>
        </defs>

        {/* 0. hook: the bullet frozen in mid-air, heading for the belly */}
        {scene === "hook" && (() => {
          const bx = k(t, 0, S.speed, 1180, BELX + 230, lin);
          return <g transform={cam(k(t, 0, S.speed, 1, 1.35), 560, 1060)}>
            <rect width={1080} height={1920} fill="url(#room)" />
            <rect y={1380} width={1080} height={540} fill="#1a2030" />
            <g transform={`translate(${BX} ${BY})`}><Crew height={800 * BSC} t={t} scared look={0.6} /></g>
            <g opacity={fade(t, wn(4), wn(4) + 0.3)}>{[60, 40, 20].map((r, i) => <circle key={r} cx={BELX} cy={BELY} r={r * (1 + 0.1 * Math.sin(t * 6))} fill="none" stroke={C.red} strokeWidth={6 - i} />)}</g>
            <g transform={`translate(${bx} ${BELY}) scale(-1 1)`}><Bullet r={14} trail={1} /></g>
          </g>;
        })()}

        {scene === "hook" && <SlowMo a={fade(t, 0, 0.3)} factor="×100,000" />}

        {/* 1. speed */}
        {scene === "speed" && <g>
          <rect width={1080} height={1920} fill="url(#room)" />
          {Array.from({ length: 14 }, (_, i) => { const y = 600 + rnd(i) * 700, x = 1080 - ((t * 2400 + rnd(i + 3) * 1080) % 1500); return <path key={i} d={`M ${x} ${y} h 220`} stroke="#fff" strokeWidth={4} opacity={0.25} />; })}
          <g transform={`translate(560 950) scale(-1 1)`}><Bullet r={110} trail={1} /></g>
          <Counter x={540} y={560} value={k(t, wn(11), wn(13), 0, 360)} unit="M/S" a={fade(t, wn(11), wn(11) + 0.2)} size={110} />
          <Counter x={540} y={1300} value={k(t, wn(16), wn(18), 0, 1200)} unit="KM/H" label="ABOUT THE SPEED OF SOUND" a={fade(t, wn(16), wn(16) + 0.2)} size={96} />
          <ScaleBar x={440} y={1120} px={220} text="9 MM WIDE" a={fade(t, wn(9), wn(9) + 0.3)} />
          <Title text="HANDGUN BULLET" a={fade(t, S.speed, S.speed + 0.3)} />
        </g>}

        {/* 2–5. cross-section: skin → channel → cavity → snap back */}
        {(scene === "skin" || scene === "channel" || scene === "cavity" || scene === "snap") && (() => {
          const dent = scene === "skin" ? k(t, wn(23), wn(32), 0, 1) * (1 - fade(t, wn(33), wn(33) + 0.15)) : 0;
          const depth = scene === "skin" ? k(t, wn(33), we(33), 0, 50) : k(t, S.channel, we(43), 50, 560, Easing.out(Easing.quad));
          const cav = scene === "cavity" ? k(t, wn(50), wn(58), 0, 1) : scene === "snap" ? 1 - k(t, wn(69), we(71), 0, 1, Easing.in(Easing.quad)) : 0;
          const tipY = Y0 + (scene === "skin" ? dent * 90 + depth : depth);
          const showBullet = scene === "skin" || scene === "channel";
          const ms = scene === "skin" ? k(t, S.skin, S.channel, 0, 0.12, lin) : scene === "channel" ? k(t, S.channel, S.cavity, 0.12, 0.8, lin) : scene === "cavity" ? k(t, S.cavity, S.snap, 0.8, 2.5, lin) : k(t, S.snap, S.gut, 2.5, 6, lin);
          return <g>
            <rect width={1080} height={1920} fill="url(#lab)" />
            <TissueStack y0={Y0} t={t} channel={scene === "skin" ? depth : depth} cw={36} cavity={cav} cavR={230} bulge={-dent * 0.7} labels={fade(t, wn(23), wn(23) + 0.4)} vessel={Y0 + 330} />
            {showBullet && <g transform={`translate(540 ${tipY - 60}) rotate(90)`}><Bullet r={20} trail={scene === "channel" ? 0.6 : 0.3} /></g>}
            <g transform="translate(540 150)">
              <rect x={-190} y={-56} width={380} height={108} rx={18} fill={C.ui} stroke={C.yellow} strokeWidth={5} />
              <text x={0} y={22} textAnchor="middle" fontFamily={FONT_EN} fontSize={64} fill="#fff">{ms.toFixed(2)} MS</text>
            </g>
            <SlowMo a={1} factor="×100,000" />
            {scene === "skin" && <Tag sx={540} sy={Y0 + dent * 90} lx={820} ly={600} text="SKIN STRETCHES" a={fade(t, wn(28), wn(28) + 0.3)} />}
            {scene === "skin" && <Burst x={700} y={Y0 + 60} t={t} t0={wn(33)} text="TEAR!" color={C.red} />}
            {scene === "channel" && <Counter x={850} y={640} value={speedAt(depth)} unit="M/S" label="SLOWING DOWN" a={1} size={70} />}
            {scene === "channel" && <Tag sx={560} sy={Y0 + 140} lx={250} ly={600} text="FAT" a={fade(t, wn(38), wn(38) + 0.3)} />}
            {scene === "channel" && <Tag sx={560} sy={Y0 + 320} lx={820} ly={1430} text="MUSCLE" a={fade(t, wn(40), wn(40) + 0.3)} accent="#ff6a6a" />}
            {scene === "channel" && <Tag sx={530} sy={Y0 + 250} lx={300} ly={1430} text="PERMANENT CHANNEL" a={fade(t, wn(46), wn(46) + 0.3)} />}
            {scene === "cavity" && <Badge x={540} y={560} text="TEMPORARY CAVITY" a={fade(t, wn(61), wn(61) + 0.3)} size={56} rot={0} />}
            {scene === "cavity" && [-1, 1].map((s) => <g key={s}>{[0, 1].map((j) => <path key={j} d={`M ${540 + s * (80 + cav * 120)} ${Y0 + 200 + j * 160} l ${s * 90 * cav} 0`} stroke={C.yellow} strokeWidth={14} strokeLinecap="round" opacity={cav} />)}</g>)}
            {scene === "snap" && <Burst x={540} y={1000} t={t} t0={wn(70)} text="SNAP!" />}
            {scene === "snap" && <Badge x={540} y={560} text="A FEW MILLISECONDS" a={fade(t, wn(67), wn(67) + 0.3)} bg={C.ui} size={50} rot={0} />}
          </g>;
        })()}

        {/* 6. stretchy intestines */}
        {scene === "gut" && (() => {
          const st = Math.max(0, Math.sin(Math.max(0, t - wn(77)) * 6)) * (1 - fade(t, wn(80), wn(81) + 0.4));
          return <g>
            <rect width={1080} height={1920} fill="url(#lab)" />
            <TissueStack y0={Y0} t={t} channel={560} cw={36} vessel={Y0 + 330} />
            <Lens id="gut" x={540} y={900} r={340} a={fade(t, S.gut, S.gut + 0.4)} px={560} py={Y0 + 700} label="INTESTINES" bg="#f6d8d0"><Gut stretch={st} /></Lens>
            <Mark x={820} y={620} ok a={fade(t, wn(80), wn(80) + 0.3)} r={60} />
            <Badge x={540} y={1400} text="STRETCHY = SURVIVES" a={fade(t, wn(72), wn(72) + 0.3)} bg={C.green} size={50} rot={0} />
          </g>;
        })()}

        {/* 7. the liver splits */}
        {scene === "liver" && <g>
          <rect width={1080} height={1920} fill="url(#lab)" />
          <Lens id="liver" x={540} y={900} r={340} a={fade(t, S.liver, S.liver + 0.4)} label="LIVER" bg="#f6d8d0">
            <g transform={`scale(${1 + 0.04 * Math.sin(t * 30) * env(t, wn(87), wn(90))})`}><Liver crack={k(t, wn(89), we(91), 0, 1)} /></g>
          </Lens>
          <Burst x={700} y={760} t={t} t0={wn(90)} text="CRACK!" color={C.red} />
          <Mark x={820} y={620} ok={false} a={fade(t, wn(87), wn(87) + 0.3)} r={60} />
          <Badge x={540} y={1400} text="SOLID = SPLITS" a={fade(t, wn(82), wn(82) + 0.3)} bg={C.red} size={50} rot={0} />
        </g>}

        {/* 8. over in a thousandth of a second: x-ray path */}
        {scene === "over" && <g>
          <rect width={1080} height={1920} fill="url(#room)" />
          <g transform={`translate(${BX} ${BY})`}><Crew height={800 * BSC} t={t} xray={1} closed={0} /></g>
          <path d={`M 1100 ${BELY} L ${BELX - k(t, S.over, wn(94), 0, 140)} ${BELY}`} stroke={C.yellow} strokeWidth={10} strokeDasharray="22 14" />
          <circle cx={BELX} cy={BELY} r={14} fill={C.red} stroke="#fff" strokeWidth={4} />
          <g transform="translate(540 230)">
            <rect x={-230} y={-60} width={460} height={116} rx={18} fill={C.ui} stroke={C.yellow} strokeWidth={5} />
            <text x={0} y={22} textAnchor="middle" fontFamily={FONT_EN} fontSize={70} fill="#fff">{k(t, S.over, wn(97), 0, 0.001, lin).toFixed(3)} S</text>
          </g>
          <Badge x={540} y={1440} text="IT'S OVER" a={fade(t, wn(98), wn(98) + 0.3)} bg={C.ui} rot={0} />
        </g>}

        {/* 9–10. bleeding: the real danger; the belly's vessels */}
        {(scene === "danger" || scene === "vessels") && (() => {
          const bl = scene === "danger" ? k(t, wn(107), we(109), 0, 0.7) : 0.7 + 0.3 * fade(t, S.vessels, S.shock);
          return <g>
            <rect width={1080} height={1920} fill="url(#lab)" />
            <TissueStack y0={Y0} t={t} channel={560} cw={36} vessel={Y0 + 330} bleed={bl} />
            {scene === "danger" && <g opacity={env(t, S.danger, wn(107) + 0.2)}><circle cx={540} cy={Y0 + 260} r={90} fill="none" stroke="#fff" strokeWidth={8} strokeDasharray="20 14" /><Mark x={640} y={Y0 + 180} ok={false} a={fade(t, wn(104), wn(104) + 0.3)} r={40} /></g>}
            {scene === "danger" && <Badge x={540} y={520} text="BLEEDING" a={fade(t, wn(109), wn(109) + 0.3)} size={90} />}
            {scene === "vessels" && <Lens id="ves" x={540} y={560} r={250} a={fade(t, S.vessels, S.vessels + 0.4)} label="INSIDE YOUR BELLY" bg="#f2d0c4">
              <path d="M -30 -260 V 260" stroke={C.blood} strokeWidth={54} /><path d="M 40 -260 V 260" stroke="#4a5ab8" strokeWidth={58} />
              {[-120, -20, 80, 170].map((y, i) => <path key={i} d={`M -30 ${y} q ${i % 2 ? 120 : -140} 20 ${i % 2 ? 200 : -220} 70`} stroke={C.blood} strokeWidth={18} fill="none" />)}
              <g transform="translate(-110 -150) scale(0.55)"><Liver crack={0} /></g>
            </Lens>}
            {scene === "vessels" && <Tag sx={510} sy={600} lx={250} ly={1000} text="AORTA" a={fade(t, wn(115), wn(115) + 0.3)} accent="#ff6a6a" />}
            {scene === "vessels" && <Tag sx={580} sy={640} lx={830} ly={1000} text="VENA CAVA" a={fade(t, wn(116), wn(116) + 0.3)} accent="#7a8aff" />}
            {scene === "vessels" && <Badge x={540} y={1430} text="LIVER ≈ 10% OF YOUR BLOOD" a={fade(t, wn(120), wn(120) + 0.3)} bg={C.liver} size={46} rot={0} />}
            <Danger a={scene === "danger" ? fade(t, wn(107), wn(109)) : 0.8} t={t} />
          </g>;
        })()}

        {/* 11. shock: blood volume meter */}
        {scene === "shock" && (() => {
          const v = k(t, wn(128), we(134), 1, 0.66);
          const bp = k(t, wn(137), we(139), 120, 70);
          return <g>
            <rect width={1080} height={1920} fill="#1a0e10" />
            <Meter x={300} y={850} v={v} label="YOUR BLOOD" a={1} color={C.blood} h={760} />
            <path d={`M 230 ${850 + 380 - 12 - 736 * 0.66} H 380`} stroke={C.yellow} strokeWidth={6} strokeDasharray="14 10" />
            <text x={400} y={850 + 380 - 736 * 0.66} fontFamily={FONT_EN} fontSize={40} fill={C.yellow}>−⅓ ≈ 1.5 LITERS</text>
            <Counter x={760} y={540} value={bp} unit="MMHG" label="BLOOD PRESSURE" a={fade(t, wn(136), wn(136) + 0.3)} size={110} color={bp < 90 ? "#ff6a6a" : C.yellow} />
            <Badge x={740} y={1150} text="SHOCK" a={fade(t, wn(141), wn(141) + 0.3)} size={100} />
            <Danger a={fade(t, wn(139), wn(141))} t={t} />
          </g>;
        })()}

        {/* 12. symptoms */}
        {scene === "symptoms" && <g>
          <rect width={1080} height={1920} fill="url(#room)" />
          <g transform={cam(1.9, 540, 700)}>
            <g transform={`translate(${BX} ${BY})`}><Crew height={800 * BSC} t={t} closed={k(t, wn(151), we(154), 0, 1)} scared={t < wn(151)} /></g>
            <rect width={1080} height={1920} fill="#e8f0f4" opacity={0.28 * fade(t, wn(146), wn(148))} />
          </g>
          <Ecg t={t} bpm={k(t, wn(143), we(144), 80, 140)} x={110} y={360} a={fade(t, S.symptoms, S.symptoms + 0.3)} />
          <Badge x={250} y={1400} text="PALE" a={fade(t, wn(146), wn(146) + 0.3)} bg="#7a8a9a" rot={0} />
          <Badge x={780} y={1400} text="BRAIN FADES" a={fade(t, wn(151), wn(151) + 0.3)} bg={C.purple} size={54} rot={0} />
        </g>}

        {/* 13. infection over hours */}
        {scene === "infection" && <g>
          <circle cx={540} cy={900} r={520} fill="#f2e0d0" />
          <Bacteria t={t} n={k(t, wn(158), we(168), 3, 60)} />
          <MicroFrame a={1} label="INSIDE YOUR BELLY ×1000" />
          <g transform="translate(540 160)">
            <rect x={-170} y={-56} width={340} height={108} rx={18} fill={C.ui} stroke="#6ac86a" strokeWidth={5} />
            <text x={0} y={22} textAnchor="middle" fontFamily={FONT_EN} fontSize={64} fill="#fff">+{Math.floor(k(t, wn(160), we(168), 0, 6.99, lin))} HOURS</text>
          </g>
          <Badge x={540} y={1530 - 100} text="BACTERIA" a={fade(t, wn(159), wn(159) + 0.3)} bg="#2a6a2a" rot={0} />
          <Badge x={540} y={560} text="INFECTION" a={fade(t, wn(166), wn(166) + 0.3)} bg={C.red} rot={0} />
        </g>}

        {/* 14. myth vs reality, then momentum bars */}
        {scene === "myth" && (() => {
          const bars = fade(t, wn(178), wn(178) + 0.4);
          const fly = k(t, wn(173), wn(176), 0, 1);
          return <g>
            <rect width={1080} height={1920} fill="#141a26" />
            <g opacity={1 - bars}>
              <VsCard x={70} y={340} w={940} h={480} title="MOVIES" sub="BLOWN ACROSS THE ROOM" ok={false} a={fade(t, wn(170), wn(170) + 0.3)}>
                <g transform={`translate(${520 - fly * 260} ${170 + fly * 60}) rotate(${-fly * 60})`}><Crew height={260} t={t} scared /></g>
              </VsCard>
              <VsCard x={70} y={860} w={940} h={480} title="REALITY" sub="NO VISIBLE PUSH" ok a={fade(t, wn(175), wn(175) + 0.3)}>
                <g transform="translate(400 160)"><Crew height={260} t={t} /></g>
              </VsCard>
            </g>
            <g opacity={bars} transform="translate(0 0)">
              <Title text="HOW HARD IT PUSHES YOU" a={bars} y={420} />
              {[["BULLET", 2.6, "#c87a3a", 600], ["FAST BASEBALL", 5.8, "#f2ead8", 900]].map(([n, v, col, y]) => (
                <g key={n as string}>
                  <text x={90} y={(y as number) - 30} fontFamily={FONT_EN} fontSize={52} fill="#fff">{n as string}</text>
                  <rect x={90} y={y as number} width={(v as number) * 150 * k(t, wn(180), wn(186), 0, 1)} height={110} rx={16} fill={col as string} stroke={INK} strokeWidth={5} />
                  <text x={110 + (v as number) * 150 * k(t, wn(180), wn(186), 0, 1)} y={(y as number) + 76} fontFamily={FONT_EN} fontSize={48} fill="#fff">{((v as number) * k(t, wn(180), wn(186), 0, 1)).toFixed(1)}</text>
                </g>
              ))}
              <text x={540} y={1230} textAnchor="middle" fontFamily={FONT_EN} fontSize={38} fill={C.yellow}>MOMENTUM (KG·M/S)</text>
              <Mark x={940} y={655} ok={false} a={fade(t, wn(186), wn(186) + 0.3)} r={40} />
            </g>
          </g>;
        })()}

        {/* 15. good news */}
        {scene === "good" && <g>
          <rect width={1080} height={1920} fill="#0f2418" />
          <circle cx={540} cy={820} r={300} fill="none" stroke="#1f4a2e" strokeWidth={50} />
          <circle cx={540} cy={820} r={300} fill="none" stroke={C.green} strokeWidth={50} strokeDasharray={`${2 * Math.PI * 300 * 0.88 * k(t, wn(193), we(195), 0, 1)} 3000`} transform="rotate(-90 540 820)" strokeLinecap="round" />
          <Counter x={540} y={860} value={k(t, wn(193), we(195), 0, 88)} unit="%" label="SURVIVE" a={fade(t, wn(190), wn(190) + 0.3)} size={150} color="#6aff9a" />
          <Badge x={540} y={1300} text="FAST SURGERY" a={fade(t, wn(190), wn(190) + 0.3)} bg={C.green} rot={0} />
          <text x={540} y={1430} textAnchor="middle" fontFamily={FONT_EN} fontSize={30} fill="#8ab89a" opacity={fade(t, wn(193), wn(193) + 0.3)}>ONE TRAUMA-CENTER STUDY, 300 PATIENTS</text>
        </g>}

        {/* 16. what to do */}
        {scene === "action" && <g>
          <rect width={1080} height={1920} fill="url(#lab)" />
          <ellipse cx={540} cy={1040} rx={520} ry={260} fill="#8ab4d8" />
          <ellipse cx={540} cy={1030} rx={520} ry={240} fill="#e8bc96" />
          <circle cx={540} cy={1030} r={26} fill={C.blood} opacity={1 - fade(t, wn(197), wn(198))} />
          <g opacity={fade(t, wn(197), wn(197) + 0.3)}><rect x={400} y={950} width={280} height={170} rx={16} fill="#fff" stroke="#b8c8d0" strokeWidth={5} /></g>
          <g opacity={fade(t, wn(197), wn(197) + 0.3)}><Hands press={Math.max(0, Math.sin(t * 5)) * 0.5} /></g>
          {[0, 1, 2].map((i) => <path key={i} d={`M 540 ${880 - i * 40} l 0 60`} stroke={C.yellow} strokeWidth={12} strokeLinecap="round" opacity={fade(t, wn(198), wn(198) + 0.3) * (0.4 + 0.3 * i)} />)}
          <Badge x={360} y={560} text="PRESS HARD" a={fade(t, wn(197), wn(197) + 0.3)} rot={0} size={80} />
          <g opacity={fade(t, wn(203), wn(203) + 0.3)} transform={`translate(860 700) rotate(${Math.sin(t * 30) * 4}) scale(0.8)`}>
            <rect x={-90} y={-150} width={180} height={300} rx={28} fill={C.ui} stroke="#fff" strokeWidth={6} />
            <rect x={-70} y={-120} width={140} height={210} rx={10} fill={C.green} />
            <path d="M -30 -30 q 0 60 60 60 l 10 -24 l -26 -14 l -12 12 q -20 -10 -24 -24 l 12 -12 l -12 -26 Z" fill="#fff" />
          </g>
          <Badge x={540} y={1400} text="CALL FOR HELP" a={fade(t, wn(203), wn(203) + 0.3)} bg={C.green} rot={0} size={54} />
        </g>}
      </svg>
      <Captions t={t} chunks={CHUNKS} />
    </AbsoluteFill>
  );
};
