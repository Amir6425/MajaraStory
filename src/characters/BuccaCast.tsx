import React from "react";

// Camp Bucca cast (V09). Same 400x800 box, feet at y≈766, as the other rigs.
//   ExOfficer who="bakr"     — Haji Bakr (Samir al-Khlifawi): ex-colonel of Saddam's air-defence intelligence; heavy
//                               build, grey hair cut short, full white-grey beard (as in his later photos).
//   ExOfficer who="turkmani" — Abu Muslim al-Turkmani (Fadel al-Hiyali): ex-lieutenant-colonel; bald, round face,
//                               thick black moustache, no beard.
//   dress: "army" (Iraqi olive uniform, red collar tabs, black beret with the eagle) or "prison" (yellow jumpsuit).
// Kid — a boy at the Quran class: white thobe, short hair, sits cross-legged when `sit`.
const INK = "#1d1512";
const LINE = 6;

export const ExOfficer: React.FC<{ who: "bakr" | "turkmani" | "p1" | "p2" | "p3"; dress?: "army" | "prison"; blink?: number; talk?: number; look?: number; mood?: "neutral" | "stern"; height?: number }> = ({
  who, dress = "army", blink = 0, talk = 0, look = 0, mood = "stern", height = 800,
}) => {
  // p1/p2/p3: anonymous detainees (dark hair; p1 full black beard, p2 moustache, p3 short beard, heavier)
  const gen = who === "p1" || who === "p2" || who === "p3";
  const bakr = who === "bakr" || who === "p1" || who === "p3";
  const army = dress === "army";
  const skin = who === "p1" ? "#b98466" : who === "p2" ? "#d1a083" : bakr ? "#d1a083" : "#c99274";
  const shade = bakr ? "#b0826a" : "#a8775c";
  const body = army ? "#5b6138" : "#e9c23a";
  const open = 11 * (1 - Math.min(1, Math.max(0, blink)));
  const m = Math.min(1, Math.max(0, talk));
  const px = look * 4;
  const tilt = mood === "stern" ? 7 : 0;
  const wide = who === "p1" ? 0.98 : who === "p2" ? 1.0 : bakr ? 1.12 : 1.06;
  const beardC = gen ? "#1d1612" : "#dcd8d0", beardL = gen ? "#3a2e27" : "#a8a49c";
  const beardBot = who === "p3" ? 420 : 462; // both heavy-set
  const Eye: React.FC<{ x: number }> = ({ x }) => (
    <g>
      {open > 2 ? (
        <>
          <ellipse cx={x} cy={262} rx={16} ry={Math.max(2, open * 0.8)} fill="#f4ece0" stroke={INK} strokeWidth={3} />
          <circle cx={x + px} cy={262} r={Math.min(7, open * 0.6)} fill="#2a1a10" />
          <circle cx={x + px + 2} cy={259} r={1.8} fill="#fff" />
        </>
      ) : <path d={`M ${x - 15} 263 Q ${x} 268 ${x + 15} 263`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />}
      <path d={`M ${x - 13} 278 Q ${x} 284 ${x + 13} 278`} stroke={shade} strokeWidth={3} fill="none" strokeLinecap="round" />
    </g>
  );
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      {/* legs + boots */}
      <path d="M 168 650 L 162 756 M 232 650 L 238 756" stroke={army ? "#4c512e" : "#d4ad2c"} strokeWidth={26} strokeLinecap="round" />
      <g fill={INK}><ellipse cx={154} cy={764} rx={27} ry={11} /><ellipse cx={248} cy={764} rx={27} ry={11} /></g>
      {/* arms */}
      <path d="M 300 470 Q 330 540 318 616" stroke={body} strokeWidth={30} fill="none" strokeLinecap="round" />
      <path d="M 100 470 Q 70 540 82 616" stroke={body} strokeWidth={30} fill="none" strokeLinecap="round" />
      <circle cx={318} cy={622} r={14} fill={skin} stroke={INK} strokeWidth={4} />
      <circle cx={82} cy={622} r={14} fill={skin} stroke={INK} strokeWidth={4} />
      {/* torso: broad, a belly */}
      <g transform={`translate(200 0) scale(${wide} 1) translate(-200 0)`}>
        <path d="M 200 396 C 296 396 318 480 314 566 C 310 646 268 682 200 682 C 132 682 90 646 86 566 C 82 480 104 396 200 396 Z" fill={body} stroke={INK} strokeWidth={LINE} />
        {army ? (
          <g>
            <path d="M 160 400 L 200 452 L 240 400" fill="#4c512e" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <rect x={150} y={410} width={22} height={14} fill="#b8202a" stroke={INK} strokeWidth={2} transform="rotate(-28 161 417)" />
            <rect x={228} y={410} width={22} height={14} fill="#b8202a" stroke={INK} strokeWidth={2} transform="rotate(28 239 417)" />
            {[[124, 474], [232, 474]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width={44} height={46} rx={4} fill="#666b42" stroke={INK} strokeWidth={3} /><path d={`M ${x} ${y + 13} h 44`} stroke={INK} strokeWidth={3} /></g>)}
            <path d="M 200 452 V 672" stroke="#3f4426" strokeWidth={4} />
            {[490, 540, 590, 640].map((y) => <circle key={y} cx={200} cy={y} r={4.5} fill="#2c2f1a" />)}
            {/* shoulder boards with stars */}
            <rect x={104} y={410} width={46} height={16} rx={4} fill="#4c512e" stroke={INK} strokeWidth={3} transform="rotate(-20 127 418)" />
            <rect x={250} y={410} width={46} height={16} rx={4} fill="#4c512e" stroke={INK} strokeWidth={3} transform="rotate(20 273 418)" />
            {[116, 130].map((x) => <circle key={x} cx={x} cy={420 - (x - 116) * 0.3} r={3.5} fill="#e2c25a" />)}
            {[270, 284].map((x) => <circle key={x} cx={x} cy={416 + (x - 270) * 0.3} r={3.5} fill="#e2c25a" />)}
          </g>
        ) : (
          <g>
            <path d="M 164 400 L 200 460 L 236 400" fill="#d9b030" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M 200 460 L 200 670" stroke="#b8941f" strokeWidth={4} />
          </g>
        )}
      </g>
      {/* neck, ears, head (round, full cheeks) */}
      <path d="M 166 356 L 166 404 L 234 404 L 234 356 Z" fill={shade} stroke={INK} strokeWidth={4} />
      <ellipse cx={100} cy={270} rx={16} ry={26} fill={skin} stroke={INK} strokeWidth={LINE} />
      <ellipse cx={300} cy={270} rx={16} ry={26} fill={skin} stroke={INK} strokeWidth={LINE} />
      <path d="M 200 128 C 268 128 298 176 298 244 C 298 316 284 366 254 392 C 236 406 218 412 200 412 C 182 412 164 406 146 392 C 116 366 102 316 102 244 C 102 176 132 128 200 128 Z" fill={skin} stroke={INK} strokeWidth={LINE} />
      {/* hair */}
      {gen ? (
        <path d="M 104 236 C 96 168 138 122 200 120 C 262 122 304 168 296 236 C 288 200 270 178 250 170 C 220 182 180 182 150 170 C 130 178 112 200 104 236 Z" fill="#1d1612" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      ) : bakr ? (
        <path d="M 104 236 C 96 168 138 122 200 120 C 262 122 304 168 296 236 C 288 200 270 178 250 170 C 220 182 180 182 150 170 C 130 178 112 200 104 236 Z" fill="#b9b4ac" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      ) : (
        <g>
          <path d="M 104 262 C 100 220 106 196 118 182 C 124 206 126 232 122 262 Z M 296 262 C 300 220 294 196 282 182 C 276 206 274 232 278 262 Z" fill="#2a211c" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <ellipse cx={176} cy={158} rx={34} ry={13} fill="#fff" opacity={0.2} />
        </g>
      )}
      {/* beret (army) */}
      {army && (
        <g>
          <path d="M 96 200 C 90 150 150 108 220 112 C 290 118 330 150 312 182 C 300 196 250 196 200 192 C 160 190 120 196 96 200 Z" fill="#17171b" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M 100 196 C 150 186 250 186 306 186" stroke="#2a2a30" strokeWidth={10} fill="none" />
          <g transform="translate(140 170)"><path d="M -14 -14 L 14 -14 L 10 12 L 0 18 L -10 12 Z" fill="#d8b64a" stroke={INK} strokeWidth={2} /><path d="M -6 -6 L 0 4 L 6 -6" stroke="#8a6a1c" strokeWidth={2.5} fill="none" /></g>
        </g>
      )}
      {/* brows */}
      <g fill={bakr && !gen ? "#8a857c" : "#1d1612"}>
        <path d={`M 130 ${236 + tilt * 0.2} C 146 ${224} 168 ${224} 186 ${234 + tilt} L 184 ${244 + tilt} C 166 ${236} 146 ${238} 132 ${246} Z`} />
        <path d={`M 270 ${236 + tilt * 0.2} C 254 ${224} 232 ${224} 214 ${234 + tilt} L 216 ${244 + tilt} C 234 ${236} 254 ${238} 268 ${246} Z`} />
      </g>
      <Eye x={160} /><Eye x={240} />
      {/* nose: broad */}
      <path d="M 192 262 C 190 290 180 310 176 322 C 186 336 214 336 224 322 C 220 310 210 290 208 262" fill={skin} stroke={INK} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
      {bakr ? (
        <g>
          {/* full white-grey beard */}
          <path d={`M 104 250 C 104 300 112 350 140 390 C 160 ${beardBot - 22} 180 ${beardBot} 200 ${beardBot} C 220 ${beardBot} 240 ${beardBot - 22} 260 390 C 288 350 296 300 296 250 C 290 300 274 326 250 338 C 232 330 214 328 200 330 C 186 328 168 330 150 338 C 126 326 110 300 104 250 Z`} fill={beardC} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <g stroke={beardL} strokeWidth={2.5} fill="none" opacity={0.7}>{Array.from({ length: 16 }, (_, i) => <path key={i} d={`M ${140 + ((i * 37) % 120)} ${360 + ((i * 53) % 80)} q 2 8 -2 16`} />)}</g>
          <path d="M 164 342 C 180 332 194 334 200 340 C 206 334 220 332 236 342 C 228 352 212 352 200 350 C 188 352 172 352 164 342 Z" fill={gen ? "#140f0c" : "#cfcac0"} stroke={INK} strokeWidth={3} />
          {m > 0.05 ? <ellipse cx={200} cy={364 + m * 4} rx={14} ry={3 + m * 10} fill="#4a1914" stroke={INK} strokeWidth={3} /> : <path d="M 186 364 Q 200 362 214 364" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />}
        </g>
      ) : (
        <g>
          {/* clean-shaven, a shadow of stubble, thick black moustache */}
          <path d="M 130 330 C 150 390 180 404 200 404 C 220 404 250 390 270 330 C 250 360 150 360 130 330 Z" fill="#6d5a50" opacity={0.18} />
          <path d="M 156 342 C 172 326 194 330 200 338 C 206 330 228 326 244 342 C 246 356 230 356 214 352 C 206 350 194 350 186 352 C 170 356 154 356 156 342 Z" fill="#17110d" stroke={INK} strokeWidth={3} />
          {m > 0.05 ? <ellipse cx={200} cy={370 + m * 4} rx={15} ry={3 + m * 10} fill="#4a1914" stroke={INK} strokeWidth={3} /> : <path d={mood === "stern" ? "M 182 372 Q 200 368 218 372" : "M 182 370 Q 200 376 218 370"} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />}
          <path d="M 170 396 Q 200 410 230 396" stroke={shade} strokeWidth={3} fill="none" />
        </g>
      )}
    </svg>
  );
};

// a boy at the Quran class; `sit` folds his legs under the thobe
export const Kid: React.FC<{ sit?: boolean; blink?: number; talk?: number; tone?: number; cap?: boolean; height?: number; hair?: string; glasses?: boolean }> = ({ sit = true, blink = 0, talk = 0, tone = 0, cap = false, height = 800, hair = "#241a14", glasses = false }) => {
  const skin = ["#d9a888", "#c99274", "#b98466"][Math.round(tone * 2)];
  const open = 10 * (1 - Math.min(1, Math.max(0, blink)));
  const m = Math.min(1, Math.max(0, talk));
  const top = sit ? 200 : 120; // head drops when sitting
  return (
    <svg viewBox="0 0 400 800" width={height / 2} height={height} style={{ overflow: "visible" }}>
      <g transform={`translate(0 ${top})`}>
        {sit ? (
          <path d="M 70 566 C 70 520 110 500 200 500 C 290 500 330 520 330 566 C 330 590 300 600 200 600 C 100 600 70 590 70 566 Z" fill="#f1ece1" stroke={INK} strokeWidth={LINE} />
        ) : (
          <g><path d="M 176 520 L 172 640 M 224 520 L 228 640" stroke="#f1ece1" strokeWidth={22} /><g fill={INK}><ellipse cx={164} cy={644} rx={20} ry={9} /><ellipse cx={236} cy={644} rx={20} ry={9} /></g></g>
        )}
        <path d="M 200 300 C 270 300 286 360 284 430 C 282 500 260 540 200 540 C 140 540 118 500 116 430 C 114 360 130 300 200 300 Z" fill="#f1ece1" stroke={INK} strokeWidth={LINE} />
        <path d="M 200 306 V 380" stroke="#cfc8b8" strokeWidth={3} />
        <path d="M 176 270 L 176 306 L 224 306 L 224 270 Z" fill={skin} stroke={INK} strokeWidth={4} />
        <ellipse cx={122} cy={190} rx={14} ry={22} fill={skin} stroke={INK} strokeWidth={5} />
        <ellipse cx={278} cy={190} rx={14} ry={22} fill={skin} stroke={INK} strokeWidth={5} />
        <circle cx={200} cy={190} r={86} fill={skin} stroke={INK} strokeWidth={LINE} />
        {cap ? (
          <path d="M 120 168 C 124 108 164 96 200 96 C 236 96 276 108 280 168 C 250 154 150 154 120 168 Z" fill="#f7f4ec" stroke={INK} strokeWidth={5} />
        ) : (
          <path d="M 116 186 C 108 128 150 100 200 100 C 252 100 292 128 284 186 C 270 156 244 144 200 146 C 158 144 130 156 116 186 Z" fill={hair} stroke={INK} strokeWidth={5} />
        )}
        {open > 2 ? (
          <g fill="#2a1a10"><ellipse cx={170} cy={196} rx={8} ry={Math.min(10, open)} /><ellipse cx={230} cy={196} rx={8} ry={Math.min(10, open)} /><circle cx={173} cy={192} r={2.5} fill="#fff" /><circle cx={233} cy={192} r={2.5} fill="#fff" /></g>
        ) : <path d="M 160 198 q 10 5 20 0 M 220 198 q 10 5 20 0" stroke={INK} strokeWidth={4} fill="none" />}
        <path d="M 156 172 q 14 -8 28 -2 M 216 170 q 14 -6 28 2" stroke={hair} strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d="M 198 206 q -6 18 4 22" stroke={INK} strokeWidth={3.5} fill="none" strokeLinecap="round" />
        {m > 0.05 ? <ellipse cx={200} cy={246} rx={11} ry={3 + m * 8} fill="#5a1f18" stroke={INK} strokeWidth={3} /> : <path d="M 184 244 Q 200 254 216 244" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />}
        {glasses && <g fill="none" stroke="#2a2420" strokeWidth={8}><circle cx={170} cy={196} r={30} fill="#dfeef6" fillOpacity={0.25} /><circle cx={230} cy={196} r={30} fill="#dfeef6" fillOpacity={0.25} /><path d="M 200 192 h 0.1 M 140 190 L 122 184 M 260 190 L 278 184" /></g>}
        <ellipse cx={150} cy={226} rx={14} ry={8} fill="#e8846a" opacity={0.3} /><ellipse cx={250} cy={226} rx={14} ry={8} fill="#e8846a" opacity={0.3} />
      </g>
    </svg>
  );
};
