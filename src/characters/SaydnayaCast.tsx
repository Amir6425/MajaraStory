import React from "react";
import { Brow, Eyes, Mouth, torsoPath } from "./SyriaCast";
import { Box, Ears, Neck, Nose } from "./BagramCast";
import { Arms, Legs, Pose } from "./AlcatrazCast";

// Cast for «صیدنایا» (V32), drawn from the survivors' accounts and the photos of Dec 2024. 400x800 box, feet at y≈766;
// all take blink/talk/look/wave/height and the walk/arm pose (step, aL, aR, hold, sit).
//   Prisoner — a Saydnaya detainee: shaved head, stubble, hollow cheeks, a thin neck; a worn grey-beige prison shirt and
//              trousers, barefoot; a number written on a cloth tag on the chest (num). blindfold = a dirty cloth over
//              the eyes; back = seen from behind (facing the wall), hands on the head; gaunt 0..1 thins him out.
//   Guard    — a military policeman: olive uniform, the red beret of the Syrian military police, a thick black
//              moustache, a black rubber hose / baton (baton); officer = peaked cap and shoulder boards, no baton
//              (the field-court officer).
//   Mother   — a Syrian mother searching for her son: black hijab and long dark coat, tired eyes; holds up a framed
//              photo (photo = what goes in the frame).
//   Rescuer  — a White Helmets (Syrian Civil Defence) volunteer: white helmet with the logo, khaki uniform with
//              reflective bands, a crowbar (bar).
//   Child    — a small child found in the women's wing: short hair, a too-big striped shirt; scared.

const INK = "#1d1512";
const LINE = 6;
type Base = { blink?: number; talk?: number; look?: number; wave?: number; height?: number } & Pose;
type Mood = "neutral" | "smile" | "stern" | "scared";
const cl = (v: number) => Math.min(1, Math.max(0, v));

// Prisoner ---------------------------------------------------------------------------------------------------------
export const Prisoner: React.FC<Base & { num?: string; blindfold?: boolean; back?: boolean; gaunt?: number; seed?: number; mood?: Mood }> = ({ num = "۱۲۴۷", blindfold, back, gaunt = 0.6, seed = 0, mood = "scared", blink = 0, talk = 0, look = 0, wave = 0, height = 800, step, aL, aR, hold, sit }) => {
  const SKIN = ["#d4ac86", "#c49a72", "#dcb896"][seed % 3], SHADE = "#a8805e";
  const CLOTH = ["#9a9484", "#8a8676", "#a49c88"][seed % 3];
  const g = cl(gaunt);
  const fx = 1 - g * 0.12; // narrower face
  const id = `pr${seed}${back ? "b" : ""}`;
  const shirt = (
    <g>
      <Legs color="#7a7666" shoe={SKIN} slim step={step} sit={sit} />
      <defs><clipPath id={id}><path d={torsoPath(true)} /></clipPath></defs>
      <path d={torsoPath(true)} fill={CLOTH} stroke={INK} strokeWidth={LINE} />
      <g clipPath={`url(#${id})`}>
        {/* stains and a tear */}
        {[0, 1, 2].map((i) => <ellipse key={i} cx={150 + ((i * 47 + seed * 29) % 110)} cy={470 + ((i * 71 + seed * 13) % 170)} rx={20} ry={12} fill="#5a5444" opacity={0.25} />)}
        <path d="M 120 640 L 140 610 L 150 650 L 168 620 L 176 676" fill="none" stroke={INK} strokeWidth={3} opacity={0.6} />
      </g>
      {!back && <path d="M 174 400 L 200 440 L 226 400" fill="none" stroke={INK} strokeWidth={4} />}
    </g>
  );
  if (back) {
    // from behind, facing the wall, hands clasped on the head
    return (
      <Box height={height}>
        {shirt}
        {[[112, 1], [288, -1]].map(([x, d]) => (
          <g key={x}>
            <path d={`M ${x} 440 L ${200 - d * 150} 300 L ${200 - d * 34} 186`} stroke={CLOTH} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d={`M ${x} 440 L ${200 - d * 150} 300 L ${200 - d * 34} 186`} stroke={INK} strokeWidth={4} fill="none" opacity={0.45} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
        <path d="M 176 356 L 176 404 L 224 404 L 224 356 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
        {[110, 290].map((x) => <ellipse key={x} cx={x} cy={268} rx={14} ry={24} fill={SKIN} stroke={INK} strokeWidth={LINE} />)}
        <ellipse cx={200} cy={250} rx={96 * fx} ry={124} fill={SKIN} stroke={INK} strokeWidth={LINE} />
        {/* shaved head stubble */}
        <ellipse cx={200} cy={226} rx={90 * fx} ry={104} fill="#3a3028" opacity={0.28} />
        <path d="M 150 340 Q 200 356 250 340" stroke={SHADE} strokeWidth={4} fill="none" />
        {blindfold && <path d={`M ${104 + 12 * g} 248 Q 200 232 ${296 - 12 * g} 248 L ${296 - 12 * g} 280 Q 200 264 ${104 + 12 * g} 280 Z M 200 256 l -16 40 l 10 2 Z M 200 256 l 18 38 l -10 4 Z`} fill="#8a7e6a" stroke={INK} strokeWidth={3} />}
        {/* hands on the head */}
        <path d="M 150 190 C 150 160 176 148 200 148 C 224 148 250 160 250 190 C 236 196 164 196 150 190 Z" fill={SKIN} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        {[172, 186, 200, 214, 228].map((fx) => <path key={fx} d={`M ${fx} 154 V 188`} stroke={INK} strokeWidth={2.5} opacity={0.55} />)}
      </Box>
    );
  }
  return (
    <Box height={height}>
      {shirt}
      {/* number tag */}
      <rect x={214} y={480} width={64} height={34} rx={3} fill="#e8e2d0" stroke={INK} strokeWidth={3} transform="rotate(-4 246 497)" />
      <text x={246} y={506} textAnchor="middle" fontFamily="'IRANSansX', sans-serif" fontWeight={900} fontSize={22} fill="#1a1a1a" transform="rotate(-4 246 497)">{num}</text>
      <Arms color={CLOTH} skin={SKIN} wave={wave} slim step={step} aL={aL} aR={aR} hold={hold} />
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={88 * fx} y={270} />
      <path d={`M 200 126 C ${200 + 76 * fx} 126 ${200 + 92 * fx} 176 ${200 + 92 * fx} 238 C ${200 + 92 * fx} 306 ${200 + 80 * fx} 352 ${200 + 58 * fx} 384 C ${200 + 40 * fx} 408 222 418 200 418 C 178 418 ${200 - 40 * fx} 408 ${200 - 58 * fx} 384 C ${200 - 80 * fx} 352 ${200 - 92 * fx} 306 ${200 - 92 * fx} 238 C ${200 - 92 * fx} 176 ${200 - 76 * fx} 126 200 126 Z`} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* shaved scalp, stubble */}
      <path d={`M ${200 - 90 * fx} 214 C ${200 - 88 * fx} 156 ${200 - 50 * fx} 128 200 128 C ${200 + 50 * fx} 128 ${200 + 88 * fx} 156 ${200 + 90 * fx} 214 C ${200 + 70 * fx} 192 ${200 + 40 * fx} 184 200 184 C ${200 - 40 * fx} 184 ${200 - 70 * fx} 192 ${200 - 90 * fx} 214 Z`} fill="#3a3028" opacity={0.32} />
      <path d={`M ${200 - 82 * fx} 300 C ${200 - 78 * fx} 370 ${200 - 40 * fx} 414 200 416 C ${200 + 40 * fx} 414 ${200 + 78 * fx} 370 ${200 + 82 * fx} 300 C ${200 + 70 * fx} 350 ${200 + 40 * fx} 358 200 360 C ${200 - 40 * fx} 358 ${200 - 70 * fx} 350 ${200 - 82 * fx} 300 Z`} fill="#3a3028" opacity={0.3} />
      {/* hollow cheeks */}
      <path d={`M ${200 - 62 * fx} 300 Q ${200 - 50 * fx} 330 ${200 - 52 * fx} 352 M ${200 + 62 * fx} 300 Q ${200 + 50 * fx} 330 ${200 + 52 * fx} 352`} stroke={SHADE} strokeWidth={4} fill="none" opacity={0.4 + g * 0.5} />
      {blindfold ? (
        <path d={`M ${108 + 10 * g} 240 Q 200 224 ${292 - 10 * g} 240 L ${292 - 10 * g} 284 Q 200 268 ${108 + 10 * g} 284 Z`} fill="#8a7e6a" stroke={INK} strokeWidth={4} />
      ) : (
        <g>
          <Brow color="#2a2018" y={232} dx={38} w={7} tilt={mood === "scared" ? -6 : 3} len={22} arch={mood === "scared" ? 10 : 4} />
          <Eyes open={10 * (1 - cl(blink))} px={look * 4} iris="#3a2a1e" y={262} dx={38} rx={13} mood={mood} bags />
          <path d="M 150 282 Q 162 290 176 284 M 224 284 Q 238 290 250 282" stroke={SHADE} strokeWidth={3} fill="none" opacity={0.7} />
        </g>
      )}
      <Nose skin={SKIN} y={266} long={2} w={0.8} />
      <Mouth m={cl(talk)} y={362} w={15} mood={mood} />
    </Box>
  );
};

// Guard ------------------------------------------------------------------------------------------------------------
export const Guard: React.FC<Base & { officer?: boolean; baton?: boolean; seed?: number; mood?: Mood }> = ({ officer, baton = true, seed = 0, mood = "stern", blink = 0, talk = 0, look = 0, wave = 0, height = 800, step, aL, aR, hold, sit }) => {
  const SKIN = ["#c89a72", "#d2a67e"][seed % 2], SHADE = "#a07850";
  const OL = officer ? "#5e6248" : "#6a6a4c";
  return (
    <Box height={height}>
      <Legs color="#4e503a" shoe="#141414" step={step} sit={sit} />
      <path d={torsoPath(false, true)} fill={OL} stroke={INK} strokeWidth={LINE} />
      {/* shirt pockets, belt */}
      {[150, 250].map((x) => <g key={x}><rect x={x - 26} y={460} width={52} height={48} rx={4} fill="none" stroke={INK} strokeWidth={3} opacity={0.7} /><path d={`M ${x - 28} 460 h 56 l -4 12 h -48 Z`} fill={OL} stroke={INK} strokeWidth={2.5} /></g>)}
      <path d="M 200 402 V 640" stroke={INK} strokeWidth={3} opacity={0.5} />
      <rect x={92} y={622} width={216} height={22} fill="#2a241c" stroke={INK} strokeWidth={3} /><rect x={188} y={620} width={26} height={26} fill="#a89060" stroke={INK} strokeWidth={2} />
      {officer && [[118, 410], [282, 410]].map(([x, y]) => <g key={x}><rect x={x - 30} y={y} width={60} height={18} rx={4} fill="#3a3c2a" stroke={INK} strokeWidth={2} />{[0, 1].map((k) => <path key={k} d={`M ${x - 14 + k * 20} ${y + 9} l 5 -5 l 5 5 l -5 5 Z`} fill="#e8c460" />)}</g>)}
      {!officer && <g><circle cx={110} cy={480} r={18} fill="#c22a2a" stroke={INK} strokeWidth={3} /><text x={110} y={487} textAnchor="middle" fontSize={16} fontWeight={900} fill="#fff" fontFamily="sans-serif">MP</text></g>}
      <Arms color={OL} skin={SKIN} wave={wave} step={step} aL={aL} aR={aR} hold={hold} />
      {baton && !officer && <g transform="translate(314 618) rotate(16)"><rect x={-9} y={-10} width={18} height={150} rx={8} fill="#141414" stroke={INK} strokeWidth={3} /></g>}
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={98} y={270} />
      <path d="M 200 120 C 272 120 300 174 298 240 C 296 314 270 370 200 380 C 130 370 104 314 102 240 C 100 174 128 120 200 120 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {officer ? (
        <g>
          <path d="M 98 196 C 96 132 146 98 204 98 C 262 98 306 132 302 196 Z" fill={OL} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 92 196 H 308 L 300 214 H 100 Z" fill="#3a3c2a" stroke={INK} strokeWidth={4} />
          <path d="M 120 214 Q 200 250 280 214 L 270 226 Q 200 256 130 226 Z" fill="#141414" stroke={INK} strokeWidth={3} />
          <path d="M 108 192 H 292" stroke="#c22a2a" strokeWidth={6} />
          <circle cx={200} cy={160} r={18} fill="#e8c460" stroke={INK} strokeWidth={3} />
        </g>
      ) : (
        <g>
          {/* red beret pulled to the right */}
          <path d="M 100 208 C 88 150 140 106 214 108 C 284 110 324 150 316 200 C 300 196 270 192 236 192 C 180 192 130 198 100 208 Z" fill="#b8222a" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
          <path d="M 100 206 Q 200 186 300 200" stroke="#7a1418" strokeWidth={10} fill="none" />
          <circle cx={140} cy={180} r={14} fill="#e8c460" stroke={INK} strokeWidth={3} />
          <path d="M 104 214 C 104 196 110 190 118 188 L 118 214 Z M 296 214 C 296 196 290 190 282 188 L 282 214 Z" fill="#1a1410" />
        </g>
      )}
      <Brow color="#1a1410" y={238} dx={40} w={10} tilt={mood === "stern" ? 9 : 3} len={26} arch={2} />
      <Eyes open={10 * (1 - cl(blink))} px={look * 4} iris="#2a1a10" y={266} dx={40} rx={13} mood={mood} lid={0.4} />
      <Nose skin={SKIN} y={266} long={2} w={1.2} />
      <path d="M 156 336 C 170 322 192 324 200 330 C 208 324 230 322 244 336 C 236 348 218 344 200 342 C 182 344 164 348 156 336 Z" fill="#161210" stroke={INK} strokeWidth={3} />
      <path d="M 118 300 C 124 350 160 376 200 378 C 240 376 276 350 282 300" stroke="#2a2018" strokeWidth={3} fill="none" opacity={0.3} />
      <Mouth m={cl(talk)} y={358} w={18} mood={mood} />
    </Box>
  );
};

// Mother -----------------------------------------------------------------------------------------------------------
export const Mother: React.FC<Base & { photo?: React.ReactNode; mood?: Mood; seed?: number }> = ({ photo, mood = "neutral", seed = 0, blink = 0, talk = 0, look = 0, wave = 0, height = 800, step, sit }) => {
  const SKIN = ["#dcb08a", "#cfa27c"][seed % 2], SHADE = "#b08660";
  const COAT = ["#24222a", "#2e2a26"][seed % 2];
  return (
    <Box height={height}>
      <Legs color={COAT} shoe="#141414" step={step} sit={sit} />
      {/* long coat to the shins */}
      <path d="M 200 396 C 292 396 314 480 316 570 C 318 650 330 720 336 744 L 64 744 C 70 720 82 650 84 570 C 86 480 108 396 200 396 Z" fill={COAT} stroke={INK} strokeWidth={LINE} />
      <path d="M 200 470 V 744" stroke="#000" strokeWidth={3} opacity={0.5} />
      {/* arms holding the photo up in front of the chest */}
      {photo ? (
        <g>
          {[[104, 1], [296, -1]].map(([x, d]) => <path key={x} d={`M ${x} 470 Q ${x - d * 10} 560 ${200 - d * 74} 548`} stroke={COAT} strokeWidth={26} fill="none" strokeLinecap="round" />)}
          <g transform="translate(200 520) rotate(-3)">
            <rect x={-88} y={-104} width={176} height={208} rx={6} fill="#c8a868" stroke={INK} strokeWidth={5} />
            <rect x={-72} y={-88} width={144} height={176} fill="#e8e2d4" stroke={INK} strokeWidth={3} />
            <svg x={-72} y={-88} width={144} height={176} viewBox="0 0 144 176" style={{ overflow: "hidden" }}>{photo}</svg>
            <path d="M -72 -88 L 0 -88 L -72 0 Z" fill="#fff" opacity={0.12} />
          </g>
          {[[126], [274]].map(([x]) => <circle key={x} cx={x} cy={548} r={14} fill={SKIN} stroke={INK} strokeWidth={4} />)}
        </g>
      ) : (
        <Arms color={COAT} skin={SKIN} wave={wave} step={step} />
      )}
      {/* hijab: wraps the head and falls over the shoulders */}
      <path d="M 200 100 C 286 100 322 170 318 252 C 316 320 310 370 300 410 C 280 440 240 452 200 452 C 160 452 120 440 100 410 C 90 370 84 320 82 252 C 78 170 114 100 200 100 Z" fill="#141216" stroke={INK} strokeWidth={LINE} />
      <path d="M 200 150 C 254 150 276 190 276 246 C 276 304 266 346 248 372 C 234 392 218 400 200 400 C 182 400 166 392 152 372 C 134 346 124 304 124 246 C 124 190 146 150 200 150 Z" fill={SKIN} stroke={INK} strokeWidth={5} />
      <path d="M 124 220 C 130 176 160 152 200 150 C 240 152 270 176 276 220 C 260 196 236 186 200 186 C 164 186 140 196 124 220 Z" fill="#141216" />
      <Brow color="#3a2a20" y={240} dx={36} w={6} tilt={-4} len={20} arch={8} />
      <Eyes open={9 * (1 - cl(blink))} px={look * 4} iris="#3a2414" y={266} dx={36} rx={12} mood={mood} bags />
      <path d="M 196 270 C 196 290 190 304 186 312 C 192 320 208 320 214 312 C 210 304 204 290 204 270" fill={SKIN} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 154 300 Q 160 320 166 330 M 246 300 Q 240 320 234 330" stroke={SHADE} strokeWidth={3} fill="none" opacity={0.6} />
      <Mouth m={cl(talk)} y={348} w={15} mood={mood} lip="#a8605a" />
    </Box>
  );
};

// Rescuer (White Helmets) --------------------------------------------------------------------------------------------
export const Rescuer: React.FC<Base & { bar?: boolean; seed?: number; mood?: Mood }> = ({ bar = true, seed = 0, mood = "neutral", blink = 0, talk = 0, look = 0, wave = 0, height = 800, step, aL, aR, hold, sit }) => {
  const SKIN = ["#cc9e76", "#d8b088"][seed % 2], SHADE = "#a87e58";
  const KH = "#8a7a56";
  return (
    <Box height={height}>
      <Legs color="#6e6244" shoe="#2a241c" step={step} sit={sit} />
      <path d={torsoPath()} fill={KH} stroke={INK} strokeWidth={LINE} />
      {[520, 600].map((y) => <path key={y} d={`M 94 ${y} H 306`} stroke="#d8dcd8" strokeWidth={12} opacity={0.9} />)}
      <circle cx={250} cy={462} r={20} fill="#fff" stroke={INK} strokeWidth={3} /><path d="M 250 448 l 12 22 h -24 Z" fill="#1f6fb8" />
      <Arms color={KH} skin={SKIN} wave={wave} step={step} aL={aL} aR={aR} hold={hold} cuff="#d8dcd8" />
      {bar && <g transform="translate(92 620) rotate(-22)"><rect x={-7} y={-150} width={14} height={260} rx={4} fill="#c23a2a" stroke={INK} strokeWidth={3} /><path d="M -7 -150 Q -30 -160 -30 -180" stroke="#c23a2a" strokeWidth={14} fill="none" strokeLinecap="round" /></g>}
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={96} y={274} />
      <path d="M 200 128 C 268 128 296 176 296 240 C 296 306 286 348 266 376 C 246 402 224 412 200 412 C 176 412 154 402 134 376 C 114 348 104 306 104 240 C 104 176 132 128 200 128 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {/* white helmet */}
      <path d="M 92 222 C 88 140 142 92 204 92 C 266 92 316 140 308 222 Z" fill="#f4f4f0" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M 84 222 H 316 L 306 238 H 94 Z" fill="#dcdcd6" stroke={INK} strokeWidth={4} />
      <path d="M 200 96 V 220" stroke="#d0d0ca" strokeWidth={10} />
      <circle cx={150} cy={170} r={20} fill="#fff" stroke={INK} strokeWidth={3} /><path d="M 150 156 l 12 22 h -24 Z" fill="#1f6fb8" />
      <Brow color="#2a2018" y={246} dx={40} w={8} tilt={3} len={24} arch={4} />
      <Eyes open={10 * (1 - cl(blink))} px={look * 4} iris="#2a1a10" y={272} dx={40} rx={14} mood={mood} />
      <Nose skin={SKIN} y={272} long={0} w={1} />
      <path d="M 116 296 C 118 362 152 410 200 412 C 248 410 282 362 284 296 C 272 340 248 352 228 354 C 220 348 180 348 172 354 C 152 352 128 340 116 296 Z" fill="#2a1e16" opacity={0.9} stroke={INK} strokeWidth={3} />
      <Mouth m={cl(talk)} y={362} w={16} mood={mood} />
    </Box>
  );
};

// Child --------------------------------------------------------------------------------------------------------------
export const Child: React.FC<Base & { mood?: Mood; girl?: boolean }> = ({ mood = "scared", girl, blink = 0, talk = 0, look = 0, wave = 0, height = 800, step, aL, aR, hold, sit }) => {
  const SKIN = "#e2bc98", SHADE = "#c09a76";
  return (
    <Box height={height}>
      <Legs color="#4a4a5a" shoe="#3a3a3a" slim step={step} sit={sit} />
      <defs><clipPath id={`ch${girl ? 1 : 0}`}><path d="M 200 380 C 300 380 320 470 322 560 C 324 640 310 690 300 700 L 100 700 C 90 690 76 640 78 560 C 80 470 100 380 200 380 Z" /></clipPath></defs>
      <path d="M 200 380 C 300 380 320 470 322 560 C 324 640 310 690 300 700 L 100 700 C 90 690 76 640 78 560 C 80 470 100 380 200 380 Z" fill="#d8d0c0" stroke={INK} strokeWidth={LINE} />
      <g clipPath={`url(#ch${girl ? 1 : 0})`}>{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M 60 ${410 + i * 30} H 340`} stroke="#6a8aa8" strokeWidth={10} opacity={0.6} />)}</g>
      <Arms color="#d8d0c0" skin={SKIN} wave={wave} slim step={step} aL={aL} aR={aR} hold={hold} />
      <path d="M 180 340 L 180 384 L 220 384 L 220 340 Z" fill={SHADE} stroke={INK} strokeWidth={4} />
      <Ears skin={SKIN} dx={104} y={250} />
      <ellipse cx={200} cy={240} rx={104} ry={118} fill={SKIN} stroke={INK} strokeWidth={LINE} />
      {girl
        ? <path d="M 96 250 C 84 160 140 116 200 116 C 260 116 316 160 304 250 C 300 210 280 176 240 170 C 210 186 170 186 150 172 C 120 180 100 210 96 250 Z" fill="#2a1e16" stroke={INK} strokeWidth={4} />
        : <path d="M 98 220 C 96 160 140 120 200 120 C 260 120 304 160 302 220 C 286 190 250 172 200 172 C 150 172 114 190 98 220 Z" fill="#2a1e16" stroke={INK} strokeWidth={4} />}
      <Brow color="#3a2a20" y={226} dx={40} w={6} tilt={mood === "scared" ? -6 : 2} len={18} arch={8} />
      <Eyes open={13 * (1 - cl(blink))} px={look * 5} iris="#3a2414" y={256} dx={40} rx={16} mood={mood} />
      <path d="M 196 268 C 194 284 190 292 188 298 C 194 304 206 304 212 298 C 210 292 206 284 204 268" fill={SKIN} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <Mouth m={cl(talk)} y={322} w={12} mood={mood} />
    </Box>
  );
};

// The Assad family leaving on 8 Dec 2024 (no exact likeness, just a recognisable family group):
//   Lady — a woman in a long dark coat, uncovered shoulder-length hair (hair = colour), a handbag; Asma / the daughter.
//   Son  — a young man in a dark jacket, short dark hair, optional glasses; a travel bag over the shoulder.
export const Lady: React.FC<Base & { hair?: string; coat?: string; mood?: Mood }> = ({ hair = "#a8784a", coat = "#22222a", mood = "neutral", blink = 0, look = 0, height = 800, step }) => {
  const SKIN = "#ecc8a6", SHADE = "#c8a080";
  return (
    <Box height={height}>
      <Legs color="#1a1a20" shoe="#101010" slim step={step} />
      <path d="M 200 398 C 282 398 300 480 302 570 C 304 640 312 700 316 728 L 84 728 C 88 700 96 640 98 570 C 100 480 118 398 200 398 Z" fill={coat} stroke={INK} strokeWidth={LINE} />
      <path d="M 200 410 L 178 520 M 200 410 L 222 520" stroke="#000" strokeWidth={3} opacity={0.4} />
      <Arms color={coat} skin={SKIN} slim step={step} />
      <rect x={292} y={590} width={52} height={44} rx={8} fill="#6a3a2a" stroke={INK} strokeWidth={3} /><path d="M 304 590 Q 318 566 332 590" stroke={INK} strokeWidth={4} fill="none" />
      <path d="M 116 250 C 104 330 110 400 128 430 L 272 430 C 290 400 296 330 284 250 Z" fill={hair} stroke={INK} strokeWidth={4} />
      <Neck shade={SHADE} />
      <path d="M 200 138 C 252 138 278 176 278 236 C 278 296 270 338 254 366 C 240 390 222 402 200 402 C 178 402 160 390 146 366 C 130 338 122 296 122 236 C 122 176 148 138 200 138 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 116 260 C 100 170 140 104 204 102 C 268 104 302 170 284 260 C 278 214 262 186 236 172 C 196 196 150 196 132 210 C 124 226 118 242 116 260 Z" fill={hair} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <Brow color="#6a4a2a" y={240} dx={38} w={6} tilt={-2} len={20} arch={8} />
      <Eyes open={10 * (1 - cl(blink))} px={look * 4} iris="#4a3a24" y={266} dx={38} rx={12} mood={mood} />
      <Nose skin={SKIN} y={268} w={0.7} />
      <Mouth m={0} y={360} w={16} mood={mood} lip="#b45a5a" />
    </Box>
  );
};
export const Son: React.FC<Base & { glasses?: boolean; jacket?: string; mood?: Mood }> = ({ glasses, jacket = "#1e2430", mood = "neutral", blink = 0, look = 0, height = 800, step }) => {
  const SKIN = "#e4bc98", SHADE = "#c09474";
  return (
    <Box height={height}>
      <Legs color="#22242a" shoe="#101010" slim step={step} />
      <path d={torsoPath(true)} fill={jacket} stroke={INK} strokeWidth={LINE} />
      <path d="M 200 402 L 200 670" stroke="#000" strokeWidth={3} opacity={0.4} />
      <path d="M 120 420 L 280 610" stroke="#3a2a1a" strokeWidth={10} /><rect x={256} y={590} width={70} height={56} rx={8} fill="#4a3a2a" stroke={INK} strokeWidth={3} />
      <Arms color={jacket} skin={SKIN} slim step={step} />
      <Neck shade={SHADE} />
      <Ears skin={SKIN} dx={90} y={270} />
      <path d="M 200 130 C 254 130 282 170 282 234 C 282 298 274 340 256 370 C 240 396 222 408 200 408 C 178 408 160 396 144 370 C 126 340 118 298 118 234 C 118 170 146 130 200 130 Z" fill={SKIN} stroke={INK} strokeWidth={LINE} />
      <path d="M 114 236 C 102 160 140 102 202 100 C 264 102 300 160 286 236 C 280 206 270 188 256 178 C 224 170 176 170 146 178 C 130 188 120 206 114 236 Z" fill="#1e1814" stroke={INK} strokeWidth={5} />
      <Brow color="#1e1814" y={238} dx={40} w={8} len={22} />
      <Eyes open={10 * (1 - cl(blink))} px={look * 4} iris="#3a2a1a" y={264} dx={40} rx={13} mood={mood} />
      {glasses && <g fill="none" stroke="#1a1a1a" strokeWidth={5}><rect x={134} y={244} width={56} height={42} rx={10} /><rect x={210} y={244} width={56} height={42} rx={10} /><path d="M 190 262 H 210" /></g>}
      <Nose skin={SKIN} y={268} w={0.9} />
      <Mouth m={0} y={362} w={18} mood={mood} />
    </Box>
  );
};
