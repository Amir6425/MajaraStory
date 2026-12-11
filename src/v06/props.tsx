import React from "react";
import { FONT_NUM } from "../fonts";

// Props for V06 (bin Laden). Every vehicle is drawn facing +x (right) unless flipped, and scenes only ever move
// a vehicle the way its nose points.
export const INK = "#1d1512";
export const W = 1080, H = 1920;

const T: React.FC<{ x: number; y: number; s: number; fill?: string; children: React.ReactNode; anchor?: "middle" | "start" | "end"; latin?: boolean; weight?: number; o?: number; ls?: number }> = ({ x, y, s, fill = INK, children, anchor = "middle", latin, weight = 800, o = 1, ls = 0 }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={latin ? "Arial, Helvetica, sans-serif" : FONT_NUM} fontWeight={latin ? weight : undefined} fontSize={s} fill={fill} opacity={o} letterSpacing={ls} direction={latin ? "ltr" : "rtl"}>{children}</text>
);
export { T as PText };

// ── camel (dromedary), side view facing right; t drives the walk cycle
export const Camel: React.FC<{ x: number; y: number; s?: number; t: number; flip?: boolean; color?: string; rider?: boolean; seed?: number }> = ({ x, y, s = 1, t, flip, color = "#c89a5c", rider, seed = 0 }) => {
  const p = t * 5.2 + seed;
  const leg = (ph: number, lx: number) => {
    const a = Math.sin(p + ph) * 16;
    const knee = Math.max(0, Math.sin(p + ph + 1.2)) * 14;
    return <path key={lx} d={`M ${lx} -150 L ${lx + a * 0.5} -78 L ${lx + a - knee * 0.4} 0`} stroke={color} strokeWidth={17} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
  };
  const bob = Math.abs(Math.sin(p)) * 4;
  const shade = "#a9793f";
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <g opacity={0.25}><ellipse cx={0} cy={4} rx={130} ry={10} fill="#000" /></g>
      {/* far legs (darker) */}
      <g opacity={0.75}>{[leg(Math.PI, -70), leg(0, 70)].map((e) => React.cloneElement(e, { stroke: shade }))}</g>
      <g transform={`translate(0 ${-bob})`}>
        {/* body with the hump */}
        <path d="M -120 -150 C -130 -200 -100 -214 -70 -212 C -50 -280 30 -290 60 -220 C 90 -214 112 -200 110 -160 C 108 -136 80 -128 40 -130 L -80 -130 C -104 -130 -118 -138 -120 -150 Z" fill={color} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        {/* tail */}
        <path d="M -118 -170 Q -136 -140 -128 -110" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
        {/* neck and head */}
        <path d="M 96 -190 C 126 -196 138 -230 140 -262 C 142 -292 158 -306 182 -302 C 200 -298 214 -290 214 -278 C 214 -268 198 -266 182 -268 C 170 -252 166 -228 156 -200 C 146 -170 120 -150 100 -150 Z" fill={color} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <circle cx={186} cy={-290} r={3.5} fill={INK} />
        <path d="M 168 -304 L 164 -318 L 176 -306" fill={color} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <path d="M 208 -276 q 4 3 0 6" stroke={INK} strokeWidth={3} fill="none" />
        {/* saddle blanket */}
        {rider !== false && <path d="M -40 -238 C -10 -262 30 -262 50 -232 L 40 -176 L -36 -176 Z" fill={["#b8322a", "#2a5aa8", "#d89a2a"][seed % 3]} stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
        {rider !== false && <path d="M -36 -190 H 40" stroke="#f2d27a" strokeWidth={5} strokeDasharray="8 6" />}
      </g>
      {/* near legs */}
      {leg(Math.PI * 0.5, -60)}{leg(Math.PI * 1.5, 80)}
    </g>
  );
};

// ── tower crane with the company name on the jib; hook swings with t
export const Crane: React.FC<{ x: number; y: number; s?: number; t: number; name?: string; load?: boolean }> = ({ x, y, s = 1, t, name = "BINLADIN", load = true }) => {
  const sw = Math.sin(t * 1.3) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* mast */}
      <rect x={-18} y={-620} width={36} height={620} fill="none" stroke="#d6a21e" strokeWidth={7} />
      {Array.from({ length: 15 }, (_, i) => <path key={i} d={`M -18 ${-i * 40} L 18 ${-i * 40 - 40}`} stroke="#d6a21e" strokeWidth={5} />)}
      {/* jib and counter-jib */}
      <path d="M -150 -640 H 420 V -610 H -150 Z" fill="#e8b42a" stroke={INK} strokeWidth={4} />
      <path d="M -150 -625 H 420" stroke={INK} strokeWidth={2} />
      <rect x={-150} y={-610} width={70} height={40} fill="#6a6a6a" stroke={INK} strokeWidth={4} />
      <path d="M 0 -700 L -150 -640 M 0 -700 L 420 -640" stroke={INK} strokeWidth={4} />
      <path d="M -10 -700 H 10 V -640 H -10 Z" fill="#e8b42a" stroke={INK} strokeWidth={4} />
      <rect x={14} y={-606} width={34} height={30} fill="#3a4a5a" stroke={INK} strokeWidth={3} />
      <text x={190} y={-618} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={900} fontSize={22} fill="#1d1512" letterSpacing={2}>{name}</text>
      {/* trolley, cable, hook */}
      <g transform={`rotate(${sw} 300 -610)`}>
        <path d="M 300 -610 V -330" stroke={INK} strokeWidth={3} />
        <path d="M 290 -330 h 20 l -4 20 q -6 10 -14 2" stroke={INK} strokeWidth={5} fill="none" />
        {load && <g><path d="M 300 -310 L 240 -270 M 300 -310 L 360 -270" stroke={INK} strokeWidth={3} /><rect x={220} y={-270} width={160} height={30} fill="#9a8a72" stroke={INK} strokeWidth={4} /></g>}
      </g>
    </g>
  );
};

// ── airliner, side view facing right. kind 767 (wide, two big engines) or 757 (narrow). livery aa / ua.
export const Airliner: React.FC<{ x: number; y: number; s?: number; rot?: number; livery: "aa" | "ua"; label?: string; gear?: boolean }> = ({ x, y, s = 1, rot = 0, livery, label, gear }) => {
  const body = livery === "aa" ? "#d9dde2" : "#e9ecf0";
  const tail = livery === "aa" ? "#d9dde2" : "#2b3f8c";
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {/* far wing */}
      <path d="M 10 -6 L -60 -40 L -40 -40 L 50 -8 Z" fill="#9aa2ac" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      {/* fuselage: nose at +x */}
      <path d="M -230 -14 C -230 -26 -220 -30 -200 -30 L 170 -30 C 210 -30 236 -18 244 0 C 236 16 214 22 180 22 L -200 22 C -220 22 -232 12 -230 -14 Z" fill={body} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {livery === "aa" ? (
        <g>
          <path d="M -224 2 H 232" stroke="#c8282e" strokeWidth={5} />
          <path d="M -224 8 H 228" stroke="#fff" strokeWidth={3} />
          <path d="M -222 13 H 222" stroke="#2a4fa0" strokeWidth={5} />
        </g>
      ) : (
        <g>
          <path d="M -226 4 C -60 6 120 8 236 6 L 230 16 C 120 20 -60 20 -210 20 Z" fill="#2b3f8c" />
          <path d="M -226 2 C -60 4 120 6 236 4" stroke="#7a8ab8" strokeWidth={2} fill="none" />
        </g>
      )}
      {/* windows and cockpit */}
      {Array.from({ length: 22 }, (_, i) => <rect key={i} x={-180 + i * 16} y={-18} width={7} height={9} rx={3} fill="#2c3a4a" />)}
      <path d="M 206 -20 L 228 -14 L 230 -8 L 204 -10 Z" fill="#2c3a4a" />
      <rect x={-120} y={-24} width={12} height={34} rx={2} fill="none" stroke="#9aa2ac" strokeWidth={2} />
      {/* tail fin */}
      <path d="M -150 -30 L -214 -120 L -186 -120 L -110 -30 Z" fill={tail} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {livery === "aa" && <text x={-182} y={-70} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={900} fontSize={30} fill="#c8282e">AA</text>}
      {livery === "ua" && <text x={-178} y={-70} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={900} fontSize={28} fill="#e9ecf0">UA</text>}
      <path d="M -190 -24 L -250 -36 L -246 -24 L -186 -14 Z" fill={body} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {label && <text x={30} y={-36} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={800} fontSize={20} fill={INK} opacity={0}>{label}</text>}
      {/* near wing and engine */}
      <path d="M 40 6 L -40 70 L -10 70 L 90 8 Z" fill="#b8c0c8" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 0 30 h 70 a 14 14 0 0 1 0 28 h -70 a 8 14 0 0 1 0 -28 Z" fill="#c8ccd2" stroke={INK} strokeWidth={4} />
      <ellipse cx={70} cy={44} rx={6} ry={13} fill="#2a2a2a" />
      {gear && <path d="M 120 22 v 26 M -20 22 v 26" stroke={INK} strokeWidth={6} />}
    </g>
  );
};

// ── a World Trade Center tower (front view). x is its centre, y its foot. damage 0..1: impact hole, fire and smoke.
export const Tower: React.FC<{ x: number; y: number; w: number; h: number; antenna?: boolean; hit?: number; hitY?: number; t?: number; side?: "left" | "right"; sun?: boolean }> = ({ x, y, w, h, antenna, hit = 0, hitY = 0.12, t = 0, side = "left" }) => {
  const top = y - h;
  const hy = top + h * hitY;
  const lines = Math.round(w / 6);
  return (
    <g>
      <rect x={x - w / 2} y={top} width={w} height={h} fill="#b9c3cf" stroke={INK} strokeWidth={4} />
      <rect x={side === "left" ? x : x - w / 2} y={top} width={w / 2} height={h} fill="#8f9bab" opacity={0.6} />
      {Array.from({ length: lines }, (_, i) => <path key={i} d={`M ${x - w / 2 + (i + 0.5) * (w / lines)} ${top + 6} V ${y - 4}`} stroke="#6f7c8d" strokeWidth={1.4} opacity={0.75} />)}
      {[0.25, 0.5, 0.75].map((k) => <path key={k} d={`M ${x - w / 2} ${top + h * k} H ${x + w / 2}`} stroke="#5e6b7c" strokeWidth={3} opacity={0.6} />)}
      {/* the gothic-arch base */}
      <path d={`M ${x - w / 2} ${y - 40} H ${x + w / 2}`} stroke="#5e6b7c" strokeWidth={3} />
      {antenna && <g><rect x={x - 4} y={top - h * 0.22} width={8} height={h * 0.22} fill="#8f9bab" stroke={INK} strokeWidth={3} /><rect x={x - 12} y={top - 14} width={24} height={14} fill="#8f9bab" stroke={INK} strokeWidth={3} /></g>}
      {hit > 0 && (
        <g>
          {/* smoke column drifting to the south-east (right of frame) */}
          {Array.from({ length: 12 }, (_, i) => {
            const k = Math.min(1, hit * 1.2 - i * 0.04);
            if (k <= 0) return null;
            const yy = hy - i * 34 * k - ((t * 40) % 34) * k * 0.3;
            const xx = x + (side === "left" ? 1 : 1) * i * 26 * k;
            return <circle key={i} cx={xx} cy={yy} r={(30 + i * 9) * k} fill={i % 2 ? "#4a4a50" : "#5c5c62"} opacity={0.85 - i * 0.04} />;
          })}
          <path d={`M ${x - w * 0.36} ${hy - 10} L ${x - w * 0.1} ${hy - 22} L ${x + w * 0.2} ${hy - 12} L ${x + w * 0.34} ${hy + 6} L ${x + w * 0.1} ${hy + 18} L ${x - w * 0.3} ${hy + 14} Z`} fill="#1a1414" />
          {Array.from({ length: 5 }, (_, i) => (
            <path key={i} d={`M ${x - w * 0.3 + i * w * 0.15} ${hy + 8} q ${6 + Math.sin(t * 9 + i) * 6} ${-26 - Math.sin(t * 7 + i * 2) * 10} ${12} ${-44}`} stroke={i % 2 ? "#ff8a1e" : "#ffcc33"} strokeWidth={10} fill="none" strokeLinecap="round" opacity={Math.min(1, hit * 2)} />
          ))}
        </g>
      )}
    </g>
  );
};

// ── fireball for the impact (bright core, orange ball, dark rim) — abstract, no people
export const Fireball: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => {
  if (k <= 0 || k >= 1) return null;
  const r = (40 + k * 150) * s;
  const o = k < 0.7 ? 1 : 1 - (k - 0.7) / 0.3;
  return (
    <g opacity={o}>
      <circle cx={x} cy={y} r={r * 1.25} fill="#3a3030" opacity={0.6} />
      {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={x + Math.cos(i * 0.7) * r * 0.6} cy={y + Math.sin(i * 0.7) * r * 0.45} r={r * 0.5} fill={i % 2 ? "#ff6a1a" : "#ff9a2a"} />)}
      <circle cx={x} cy={y} r={r * 0.55} fill="#ffd25a" />
      <circle cx={x} cy={y} r={r * 0.28} fill="#fff4c8" />
    </g>
  );
};

// ── Manhattan skyline silhouette (behind the towers) and the river in front
export const Skyline: React.FC<{ y: number; color?: string }> = ({ y, color = "#7d8a9c" }) => {
  const b = [[40, 120], [90, 180], [140, 140], [180, 230], [230, 160], [270, 260], [330, 190], [700, 210], [740, 280], [790, 170], [840, 240], [890, 150], [940, 200], [990, 130], [1040, 170]];
  return (
    <g fill={color} stroke="#5a6676" strokeWidth={3}>
      {b.map(([bx, bh], i) => <rect key={i} x={bx - 26} y={y - bh} width={52} height={bh} />)}
    </g>
  );
};

// ── departure board (split-flap look)
export const FlightBoard: React.FC<{ x: number; y: number; rows: { f: string; from: string; to: string; time: string; status: string; red?: number }[]; t: number }> = ({ x, y, rows, t }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-470} y={-90} width={940} height={110 + rows.length * 120} rx={18} fill="#14161c" stroke="#3a3e48" strokeWidth={8} />
    <text x={-430} y={-22} fontFamily="Arial, Helvetica, sans-serif" fontWeight={900} fontSize={44} fill="#ffcc33" letterSpacing={3}>DEPARTURES</text>
    <text x={430} y={-22} textAnchor="end" fontFamily="Arial, Helvetica, sans-serif" fontWeight={800} fontSize={34} fill="#9aa2ac">SEP 11 2001</text>
    {rows.map((r, i) => {
      const yy = 50 + i * 120;
      const red = r.red ?? 0;
      return (
        <g key={i}>
          <rect x={-450} y={yy - 50} width={900} height={100} rx={8} fill="#1e2129" />
          {[["F", -430, r.f, 210], ["P", -200, r.from, 110], ["D", -70, r.to, 110], ["T", 60, r.time, 120]].map(([k, xx, v]) => (
            <text key={k as string} x={xx as number} y={yy + 16} fontFamily="'Courier New', monospace" fontWeight={900} fontSize={48} fill="#f4f1ea">{v as string}</text>
          ))}
          <rect x={200} y={yy - 36} width={236} height={72} rx={6} fill={red > 0.5 ? "#c4161c" : "#1f3a24"} opacity={red > 0.5 ? 0.85 + 0.15 * Math.sin(t * 14) : 1} />
          <text x={318} y={yy + 14} textAnchor="middle" fontFamily="'Courier New', monospace" fontWeight={900} fontSize={red > 0.5 ? 38 : 42} fill={red > 0.5 ? "#fff" : "#5dff7a"}>{red > 0.5 ? "HIJACKED" : r.status}</text>
          {/* a flap turning over at the moment it changes */}
          {red > 0 && red < 1 && <rect x={200} y={yy - 36} width={236} height={72 * (1 - Math.abs(red - 0.5) * 2)} rx={6} fill="#2a2d36" />}
        </g>
      );
    })}
  </g>
);

// ── Soviet T-62, side view facing right, red star
export const T62: React.FC<{ x: number; y: number; s?: number; t?: number; flip?: boolean; dust?: boolean }> = ({ x, y, s = 1, t = 0, flip, dust = true }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {dust && Array.from({ length: 4 }, (_, i) => <circle key={i} cx={-210 - i * 40 - ((t * 120) % 40)} cy={-10 - i * 8} r={20 + i * 10} fill="#c8b48a" opacity={0.5 - i * 0.1} />)}
    <path d="M -190 -10 Q -200 -48 -170 -56 L 170 -56 Q 200 -48 196 -10 Q 186 22 150 26 L -150 26 Q -184 22 -190 -10 Z" fill="#3e4a2c" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {Array.from({ length: 5 }, (_, i) => (
      <g key={i} transform={`translate(${-120 + i * 62} -4) rotate(${t * 400})`}><circle r={24} fill="#2c3420" stroke={INK} strokeWidth={4} /><path d="M -14 0 H 14 M 0 -14 V 14" stroke="#5a6640" strokeWidth={4} /></g>
    ))}
    <path d="M -170 -56 H 180" stroke="#2c3420" strokeWidth={10} />
    <path d="M -90 -56 C -90 -120 70 -124 80 -56 Z" fill="#4c5a36" stroke={INK} strokeWidth={6} />
    <rect x={60} y={-98} width={300} height={18} rx={5} fill="#4c5a36" stroke={INK} strokeWidth={5} />
    <rect x={150} y={-102} width={40} height={26} rx={4} fill="#3e4a2c" stroke={INK} strokeWidth={4} />
    <path d="M -10 -122 h 30 v -10 h -30 Z" fill="#3e4a2c" stroke={INK} strokeWidth={4} />
    <path d="M -30 -84 l 7 -20 l 7 20 l -18 -12 h 22 Z" fill="#c4161c" stroke="#c4161c" strokeWidth={2} strokeLinejoin="round" transform="translate(0 4)" />
  </g>
);

// ── Mi-24 «Hind» gunship, side view facing right
export const Hind: React.FC<{ x: number; y: number; s?: number; t: number; flip?: boolean }> = ({ x, y, s = 1, t, flip }) => {
  const blur = (Math.sin(t * 60) + 1) / 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M 170 0 C 170 -30 150 -50 110 -54 L -60 -60 L -300 -40 L -306 -22 L -60 4 L 100 30 C 150 30 170 20 170 0 Z" fill="#6a6a48" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 120 -48 C 150 -40 166 -22 168 -6 L 120 -6 Z M 60 -56 C 90 -54 104 -44 108 -26 L 60 -26 Z" fill="#7aa3c4" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M -40 -10 L 40 -10 L 50 20 L -50 20 Z" fill="#55553a" stroke={INK} strokeWidth={4} />
      <path d="M -60 4 L -120 24 M 20 22 L -20 40" stroke={INK} strokeWidth={5} />
      <path d="M -300 -40 L -320 -96 L -296 -96 L -280 -40" fill="#6a6a48" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M -60 -60 L -40 -84 L 40 -84 L 50 -58" fill="#55553a" stroke={INK} strokeWidth={4} />
      <ellipse cx={0} cy={-90} rx={280} ry={8 + blur * 5} fill="#3a3a30" opacity={0.45} />
      <ellipse cx={-310} cy={-60} rx={8} ry={40} fill="#3a3a30" opacity={0.45} />
      <path d="M -20 -40 l 6 -18 l 6 18 l -16 -11 h 20 Z" fill="#c4161c" />
    </g>
  );
};

// ── white SUV (the courier's Suzuki), side view facing right
export const Jeep: React.FC<{ x: number; y: number; s?: number; t?: number; lights?: boolean; color?: string }> = ({ x, y, s = 1, t = 0, lights, color = "#f2f0ea" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {lights && <path d="M 170 -50 L 520 -110 L 520 40 Z" fill="#fff6c0" opacity={0.25} />}
    <path d="M -170 -16 L -170 -110 Q -170 -124 -150 -124 L 60 -124 L 110 -70 L 160 -64 Q 176 -60 176 -40 L 176 -16 Z" fill={color} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -150 -112 H -60 V -74 H -150 Z M -48 -112 H 40 L 80 -74 H -48 Z" fill="#5a7a96" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -54 -120 V -20" stroke={INK} strokeWidth={3} />
    <path d="M -178 -100 h 12 v 50 h -12 Z" fill="#555" stroke={INK} strokeWidth={3} />
    <rect x={160} y={-58} width={16} height={12} fill="#ffe08a" stroke={INK} strokeWidth={2} />
    {[-110, 110].map((wx) => (
      <g key={wx} transform={`translate(${wx} -12) rotate(${t * 720})`}><circle r={32} fill="#1b1b1f" stroke={INK} strokeWidth={5} /><circle r={13} fill="#999" /><path d="M -12 0 H 12 M 0 -12 V 12" stroke="#555" strokeWidth={4} /></g>
    ))}
  </g>
);

// ── modified MH-60 «stealth Black Hawk», side view facing right: faceted nose, shrouded tail rotor, dark grey
export const StealthHawk: React.FC<{ x: number; y: number; s?: number; t: number; rot?: number; nvg?: boolean; broken?: number }> = ({ x, y, s = 1, t, rot = 0, nvg, broken = 0 }) => {
  const blur = (Math.sin(t * 60) + 1) / 2;
  const c = nvg ? "#1e3a22" : "#2a2e36";
  const e = nvg ? "#0c1a0e" : "#0e1014";
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {/* tail boom and the shrouded tail rotor */}
      <path d="M -60 -50 L -330 -60 L -336 -34 L -60 -10 Z" fill={c} stroke={e} strokeWidth={5} strokeLinejoin="round" />
      <g transform={broken ? `rotate(${-broken * 18} -300 -40)` : undefined}>
        <path d="M -310 -62 L -350 -130 L -322 -132 L -290 -60 Z" fill={c} stroke={e} strokeWidth={4} strokeLinejoin="round" />
        <path d="M -360 -60 h 50 v 28 h -50 Z" fill={c} stroke={e} strokeWidth={4} />
      </g>
      {/* body: flat facets */}
      <path d="M 170 -4 L 140 -54 L 60 -78 L -80 -76 L -110 -40 L -96 18 L 110 26 Z" fill={c} stroke={e} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 166 -8 L 138 -52 L 90 -64 L 96 -18 Z" fill={nvg ? "#3a6a42" : "#3a4a62"} stroke={e} strokeWidth={4} strokeLinejoin="round" />
      <path d="M -20 -60 L 50 -60 L 50 6 L -20 6 Z" fill={nvg ? "#18301c" : "#20242c"} stroke={e} strokeWidth={4} />
      <path d="M -80 -76 L -60 -98 L 50 -98 L 70 -78" fill={c} stroke={e} strokeWidth={4} strokeLinejoin="round" />
      {/* hub cover and blades */}
      <path d="M -10 -110 h 40 v 14 h -40 Z" fill={c} stroke={e} strokeWidth={4} />
      <ellipse cx={10} cy={-112} rx={broken ? 160 : 290} ry={7 + blur * 5} fill={nvg ? "#6aff8a" : "#3a4258"} opacity={nvg ? 0.25 : 0.55} />
      {/* gear */}
      <path d="M -60 18 v 22 M 90 24 v 18" stroke={e} strokeWidth={8} strokeLinecap="round" />
      {/* IR strobe (only visible on night vision) */}
      {nvg && <circle cx={-80} cy={-80} r={6 + 4 * ((Math.sin(t * 12) + 1) / 2)} fill="#c8ffd0" opacity={0.9} />}
    </g>
  );
};

// ── aircraft carrier, side view facing right
export const Carrier: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -520 -40 L 480 -40 L 560 -60 L 520 40 L -480 40 Z" fill="#5e6670" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -540 -60 L 580 -60 L 560 -40 L -520 -40 Z" fill="#6e7680" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 100 -60 L 110 -150 L 230 -150 L 240 -60 Z" fill="#6e7680" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 130 -150 L 140 -210 L 180 -210 L 190 -150 M 160 -210 V -250" stroke={INK} strokeWidth={5} fill="#6e7680" />
    <rect x={120} y={-130} width={110} height={18} fill="#2c3a4a" />
    <text x={380} y={0} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={900} fontSize={54} fill="#eef0f2">70</text>
    {/* wake */}
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-520 - i * 60 - ((t * 80) % 60)} ${30 + i * 4} q 30 -10 60 0`} stroke="#f4f6f8" strokeWidth={6} fill="none" opacity={0.8 - i * 0.12} />)}
    <path d="M 560 -10 q 30 20 70 34" stroke="#f4f6f8" strokeWidth={8} fill="none" opacity={0.8} />
  </g>
);

// ── region map: Afghanistan + Pakistan (rough outlines, lon/lat → screen)
export const geo6 = (lon: number, lat: number): [number, number] => [(lon - 58) * 54, (40 - lat) * 62 + 300];
const AFG: [number, number][] = [[61.0, 35.6], [62.2, 35.3], [63.1, 35.9], [64.5, 36.3], [65.6, 37.3], [67.8, 37.2], [68.9, 37.3], [70.0, 37.6], [71.5, 37.9], [71.6, 36.7], [73.0, 36.9], [74.9, 37.4], [74.6, 37.0], [72.6, 36.4], [71.2, 36.0], [71.6, 35.2], [71.0, 34.4], [69.9, 34.0], [70.3, 33.4], [69.3, 32.0], [69.0, 31.6], [67.8, 31.6], [66.9, 31.3], [66.4, 30.0], [64.4, 29.6], [62.5, 29.3], [60.9, 29.8], [61.8, 31.4], [60.9, 31.5], [60.5, 32.9], [60.9, 33.5], [60.5, 34.3]];
const PAK: [number, number][] = [[61.6, 25.2], [64.5, 25.2], [66.7, 25.4], [67.4, 24.0], [68.8, 23.7], [70.0, 24.2], [70.9, 24.4], [70.4, 25.5], [70.2, 27.9], [71.8, 27.9], [73.4, 29.9], [74.4, 31.0], [74.5, 32.2], [75.4, 32.3], [74.6, 33.0], [74.0, 34.0], [74.0, 34.8], [75.6, 35.2], [77.0, 35.7], [75.5, 36.5], [74.6, 37.0], [72.6, 36.4], [71.2, 36.0], [71.6, 35.2], [71.0, 34.4], [69.9, 34.0], [70.3, 33.4], [69.3, 32.0], [69.0, 31.6], [67.8, 31.6], [66.9, 31.3], [66.4, 30.0], [64.4, 29.6], [62.5, 29.3], [60.9, 29.8], [62.8, 28.2], [61.8, 26.9]];
const poly = (pts: [number, number][]) => "M " + pts.map(([lo, la]) => geo6(lo, la).map((v) => v.toFixed(1)).join(" ")).join(" L ") + " Z";
export const RegionMap: React.FC<{ hiAfg?: number; hiPak?: number; ussr?: number; labels?: boolean }> = ({ hiAfg = 0, hiPak = 0, ussr = 0, labels = true }) => (
  <g>
    <rect x={-2000} y={-2000} width={W + 4000} height={H + 4000} fill="#e6dcc4" />
    {/* the Arabian Sea in the south-west; land everywhere else (Iran, Central Asia, India, China) */}
    <path d={`M -2000 1360 C 0 1360 260 1340 300 1350 C 420 1380 480 1440 520 1500 L 900 1700 L 900 ${H + 2000} H -2000 Z`} fill="#9ec4d8" />
    {ussr > 0 && <path d={`M 0 0 H ${W} V ${geo6(0, 37.4)[1]} L ${geo6(74.9, 37.4)[0]} ${geo6(0, 37.2)[1]} L ${geo6(71.5, 37.9)[0]} ${geo6(0, 37.9)[1]} L ${geo6(70, 37.6)[0]} ${geo6(0, 37.6)[1]} L ${geo6(67.8, 37.2)[0]} ${geo6(0, 37.2)[1]} L ${geo6(65.6, 37.3)[0]} ${geo6(0, 37.3)[1]} L ${geo6(64.5, 36.3)[0]} ${geo6(0, 36.3)[1]} L ${geo6(63.1, 35.9)[0]} ${geo6(0, 35.9)[1]} L ${geo6(62.2, 35.3)[0]} ${geo6(0, 35.3)[1]} L ${geo6(61, 35.6)[0]} ${geo6(0, 35.6)[1]} L 0 ${geo6(0, 36.8)[1]} Z`} fill="#c4161c" opacity={0.55 * ussr} />}
    <path d={poly(PAK)} fill={hiPak > 0 ? `rgba(46,125,72,${0.25 + 0.5 * hiPak})` : "#efe6d0"} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d={poly(AFG)} fill={hiAfg > 0 ? `rgba(196,140,60,${0.25 + 0.55 * hiAfg})` : "#efe6d0"} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {labels && (
      <g>
        <T x={geo6(65.5, 33.6)[0]} y={geo6(65.5, 33.6)[1]} s={58}>افغانستان</T>
        <T x={geo6(68.6, 27.4)[0]} y={geo6(68.6, 27.4)[1]} s={58}>پاکستان</T>
        {ussr > 0 && <T x={540} y={geo6(0, 39.0)[1]} s={64} fill="#fff" o={ussr}>شوروی</T>}
      </g>
    )}
  </g>
);

// ── map pin
export const Pin6: React.FC<{ x: number; y: number; k: number; label?: string; color?: string; s?: number; dy?: number }> = ({ x, y, k, label, color = "#e2372b", s = 1, dy = -110 }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k * s})`}>
    <ellipse cx={0} cy={4} rx={20} ry={7} fill="#000" opacity={0.25} />
    <path d="M 0 0 C -10 -24 -34 -40 -34 -64 A 34 34 0 1 1 34 -64 C 34 -40 10 -24 0 0 Z" fill={color} stroke={INK} strokeWidth={5} />
    <circle cx={0} cy={-64} r={13} fill="#fff" stroke={INK} strokeWidth={4} />
    {label && <g><rect x={-label.length * 17 - 24} y={dy - 52} width={label.length * 34 + 48} height={74} rx={14} fill="#fff" stroke={INK} strokeWidth={5} /><T x={0} y={dy} s={50}>{label}</T></g>}
  </g>
) : null;

// ── the Abbottabad compound, side view: a three-storey house, walls with barbed wire, the third-floor privacy wall
export const Hideout: React.FC<{ x: number; y: number; s?: number; night?: boolean; lit?: number; cut?: number; floor?: number }> = ({ x, y, s = 1, night, lit = 0, cut = 0, floor = 0 }) => {
  const wall = night ? "#5e6458" : "#d8c9a6";
  const wallD = night ? "#4c5246" : "#bfae88";
  const house = night ? "#6a6e62" : "#e6d9ba";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* main house */}
      <g>
        <rect x={-200} y={-560} width={400} height={560} fill={house} stroke={INK} strokeWidth={7} />
        {[-380, -190].map((fy) => <path key={fy} d={`M -210 ${fy} H 210`} stroke={INK} strokeWidth={6} />)}
        {/* third-floor terrace with the 2-metre privacy wall */}
        <path d="M -220 -560 H 220 V -540 H -220 Z" fill={wallD} stroke={INK} strokeWidth={5} />
        <rect x={60} y={-620} width={160} height={60} fill={wall} stroke={INK} strokeWidth={5} />
        {/* windows: few and small */}
        {[[-140, -500], [80, -480], [-140, -320], [40, -320], [-140, -140], [60, -150]].map(([wx, wy], i) => (
          <g key={i}>
            <rect x={wx} y={wy} width={60} height={56} fill={i === 0 && lit ? `rgba(255,214,120,${lit})` : night ? "#1d2018" : "#4a4a48"} stroke={INK} strokeWidth={5} />
            <path d={`M ${wx + 30} ${wy} V ${wy + 56}`} stroke={INK} strokeWidth={3} />
          </g>
        ))}
        {cut > 0 && (
          // cutaway: the front wall opens to show three floors and the stairs
          <g opacity={cut}>
            <rect x={-196} y={-556} width={392} height={552} fill={night ? "#2c3028" : "#c8b48e"} />
            {[-380, -190].map((fy) => <rect key={fy} x={-196} y={fy - 8} width={392} height={16} fill={INK} />)}
            {[0, 1, 2].map((f) => <path key={f} d={`M ${f % 2 ? 140 : -150} ${-f * 186 - 6} L ${f % 2 ? -10 : 0} ${-f * 186 - 180}`} stroke="#8a7a5a" strokeWidth={22} strokeDasharray="14 8" />)}
            {[0, 1, 2].map((f) => (
              <g key={f}>
                <rect x={-196} y={-f * 186 - 184} width={392} height={176} fill="#ffcc33" opacity={floor === f + 1 ? 0.22 : 0} />
                <T x={160} y={-f * 186 - 120} s={64} fill={floor === f + 1 ? "#ffcc33" : "#e8e0d0"}>{["۱", "۲", "۳"][f]}</T>
              </g>
            ))}
          </g>
        )}
      </g>
      {/* outer walls (about five metres) with barbed wire on top */}
      <path d="M -500 0 V -230 H -230 V 0 Z M 230 0 V -230 H 500 V 0 Z" fill={wall} stroke={INK} strokeWidth={7} />
      {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${-500 + i * 45} -230 V 0 M ${230 + i * 45} -230 V 0`} stroke={wallD} strokeWidth={3} />)}
      {[-365, 365].map((cx) => (
        <g key={cx}>
          {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={cx - 120 + i * 27} cy={-244} r={12} fill="none" stroke={night ? "#9aa094" : "#6a6a62"} strokeWidth={3} />)}
        </g>
      ))}
      {/* steel gate */}
      <rect x={-230} y={-200} width={70} height={200} fill={night ? "#3a3e38" : "#6a5a44"} stroke={INK} strokeWidth={5} />
    </g>
  );
};

// ── satellite (top-down) view of the compound: triangle-ish plot, walls, the main house, the courtyard
export const HideoutTop: React.FC<{ x: number; y: number; s?: number; night?: boolean }> = ({ x, y, s = 1, night }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -300 -260 L 280 -300 L 330 200 L -260 260 Z" fill={night ? "#3a4234" : "#c9b98e"} stroke={night ? "#9aa094" : "#f2ead6"} strokeWidth={14} strokeLinejoin="round" />
    <path d="M -100 -40 L 60 -60 L 330 -40" stroke={night ? "#9aa094" : "#f2ead6"} strokeWidth={10} />
    {/* main house roof */}
    <rect x={-210} y={-230} width={220} height={150} fill={night ? "#5a5e52" : "#8f8a7c"} stroke={INK} strokeWidth={5} />
    <rect x={-120} y={-200} width={100} height={60} fill={night ? "#4a4e42" : "#7a7566"} stroke={INK} strokeWidth={3} />
    {/* guest house */}
    <rect x={120} y={-260} width={140} height={90} fill={night ? "#5a5e52" : "#9a9484"} stroke={INK} strokeWidth={5} />
    {/* garden rows */}
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-200 + i * 40} 40 L ${-190 + i * 40} 220`} stroke={night ? "#2e4a2c" : "#6a8a46"} strokeWidth={14} strokeLinecap="round" />)}
    {/* trees */}
    {[[120, 120], [230, 60], [200, 180]].map(([tx, ty], i) => <circle key={i} cx={tx} cy={ty} r={32} fill={night ? "#2a3a26" : "#5a7a3a"} stroke={INK} strokeWidth={3} />)}
  </g>
);

// ── WANTED poster. photo: a framed portrait passed in as children (already cropped to head and shoulders)
export const Poster: React.FC<{ x: number; y: number; s?: number; rot?: number; reward?: number; stamp?: number; stampText?: string; children: React.ReactNode }> = ({ x, y, s = 1, rot = 0, reward = 1, stamp = 0, stampText = "DECEASED", children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-330} y={-500} width={660} height={1000} fill="#000" opacity={0.25} transform="translate(14 18)" />
    <rect x={-330} y={-500} width={660} height={1000} fill="#f3ead2" stroke={INK} strokeWidth={6} />
    <rect x={-306} y={-476} width={612} height={952} fill="none" stroke="#7a1a14" strokeWidth={4} />
    <text x={0} y={-410} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={900} fontSize={44} fill="#1d1512" letterSpacing={6}>MOST WANTED</text>
    <text x={0} y={-310} textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" fontWeight={900} fontSize={128} fill="#7a1a14" letterSpacing={4}>WANTED</text>
    <rect x={-210} y={-270} width={420} height={460} fill="#d8cfb8" stroke={INK} strokeWidth={6} />
    <g>{children}</g>
    <text x={0} y={262} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={900} fontSize={50} fill="#1d1512" letterSpacing={3}>USAMA BIN LADEN</text>
    <text x={0} y={330} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={800} fontSize={36} fill="#3a2a20" letterSpacing={2}>REWARD UP TO</text>
    <g transform={`translate(0 410) scale(${reward})`}>
      <text x={0} y={0} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={900} fontSize={84} fill="#7a1a14">$25,000,000</text>
    </g>
    {stamp > 0 && (
      <g transform={`translate(0 -40) rotate(-16) scale(${1 + (1 - stamp) * 1.6})`} opacity={stamp}>
        <rect x={-300} y={-80} width={600} height={150} rx={14} fill="none" stroke="#c4161c" strokeWidth={14} />
        <text x={0} y={36} textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight={900} fontSize={104} fill="#c4161c" letterSpacing={6}>{stampText}</text>
      </g>
    )}
  </g>
);

// ── icons
export const PhoneIcon: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -70 -40 C -70 -70 -30 -80 0 -80 C 30 -80 70 -70 70 -40 L 40 -30 L 30 -50 C 10 -54 -10 -54 -30 -50 L -40 -30 Z" fill="#2a2a2a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -50 -20 L 50 -20 L 70 70 L -70 70 Z" fill="#3a3a3a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {[-30, 0, 30].map((dx) => [0, 25, 50].map((dy) => <circle key={`${dx}${dy}`} cx={dx} cy={dy} r={7} fill="#c8c8c8" />))}
  </g>
);
export const WifiIcon: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke="#2a6ad8" strokeWidth={16} strokeLinecap="round">
    <path d="M -80 -20 A 113 113 0 0 1 80 -20" /><path d="M -50 10 A 70 70 0 0 1 50 10" /><path d="M -22 40 A 30 30 0 0 1 22 40" />
    <circle cx={0} cy={68} r={10} fill="#2a6ad8" stroke="none" />
  </g>
);
export const Ban: React.FC<{ x: number; y: number; r: number; k: number }> = ({ x, y, r, k }) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <circle r={r} fill="none" stroke="#c4161c" strokeWidth={r * 0.16} />
    <path d={`M ${-r * 0.7} ${-r * 0.7} L ${r * 0.7} ${r * 0.7}`} stroke="#c4161c" strokeWidth={r * 0.16} strokeLinecap="round" />
  </g>
) : null;

// ── money: banded stacks of bills
export const Money: React.FC<{ x: number; y: number; s?: number; n?: number }> = ({ x, y, s = 1, n = 5 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: n }, (_, i) => (
      <g key={i} transform={`translate(${(i % 3) * 8 - 8} ${-i * 22})`}>
        <rect x={-90} y={-20} width={180} height={22} rx={3} fill="#6aa86a" stroke={INK} strokeWidth={3} />
        <rect x={-20} y={-20} width={40} height={22} fill="#e8e0c8" stroke={INK} strokeWidth={2} />
      </g>
    ))}
  </g>
);

// ── big flat US flag (no pole) for the target board
export const Flag50: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => {
  const h = w * 0.53;
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: 13 }, (_, i) => <rect key={i} x={0} y={(i * h) / 13} width={w} height={h / 13 + 0.5} fill={i % 2 ? "#fff" : "#b22234"} />)}
      <rect x={0} y={0} width={w * 0.4} height={(h * 7) / 13} fill="#3c3b6e" />
      {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={w * 0.03 + (i % 6) * w * 0.066} cy={h * 0.04 + Math.floor(i / 6) * h * 0.1} r={w * 0.008} fill="#fff" />)}
      <rect x={0} y={0} width={w} height={h} fill="none" stroke={INK} strokeWidth={5} />
    </g>
  );
};
