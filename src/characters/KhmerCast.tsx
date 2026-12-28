import React from "react";
import { Human, HumanProps } from "./Human";

// Cast for «کشوری که عینکی‌ها رو می‌کشت» (V33, Cambodia 1975–1998), on the jointed Human body. Real-life references:
//   PolPot — round, soft face, black hair swept back, a mild smile; leader = plain dark Mao-collar suit; student = Paris /
//            teacher in Phnom Penh, white shirt and tie; old = 1997, white hair, pale shirt, krama round the neck.
//   KR     — a Khmer Rouge soldier: black cotton "pyjama", green Mao cap, red-white krama, car-tyre sandals, AK-47 (gun);
//            woman = the cropped bob. Many were teenagers.
//   Teacher, Doctor, Engineer — Phnom Penh professionals of 1975 (glasses).   Townsman / Townswoman / Kid — evacuees.
//   Worker — the same people in dyed-black clothes with krama and palm hat.   Prisoner — S-21 detainee with number tag.
//   Clerk  — the S-21 interrogator.   Viet — a Vietnamese soldier, 1979, pith helmet with the star.   Reporter — 1997.
const INK = "#1d1512";
type P = HumanProps;
export const SKINS = ["#b88458", "#c4946a", "#a8744c", "#cda078"];
// AK-47 held at the hand; barrel to +x
export const AK: React.FC<{ rot?: number; s?: number }> = ({ rot = 0, s = 1 }) => (
  <g transform={`rotate(${rot}) scale(${s})`} strokeLinejoin="round" stroke={INK} strokeWidth={3.5}>
    <path d="M -110 -4 L -46 -16 L -44 4 L -104 24 Z" fill="#7a4a24" /><path d="M -48 -20 H 44 V 2 H -48 Z" fill="#3a3a3e" />
    <path d="M 44 -18 H 96 V 0 H 44 Z" fill="#7a4a24" /><path d="M 96 -14 H 170 V -6 H 96 Z" fill="#2a2a2e" /><path d="M 158 -26 V -6" /><path d="M 2 2 L 28 2 Q 40 34 64 54 L 42 66 Q 12 40 2 2 Z" fill="#2e2e32" /><path d="M -30 2 L -14 2 L -20 32 L -36 28 Z" fill="#7a4a24" />
  </g>
);
export const PolPot: React.FC<P & { variant?: "leader" | "student" | "old" }> = ({ variant = "leader", ...p }) => (
  <Human skin="#c89a70" face="round" mood="smile" hair={variant === "old" ? "grey" : "swept"} hairColor={variant === "old" ? "#dad6ce" : "#15110e"} old={variant === "old"} shirt={variant === "leader" ? "#3a3d42" : variant === "old" ? "#c8c4b4" : "#ece8dc"} pants={variant === "old" ? "#4a4640" : variant === "leader" ? "#34373c" : "#3a3a46"} collar={variant === "leader" ? "mao" : "shirt"} tie={variant === "student" ? "#3a2430" : undefined} shoes={variant === "student" ? "shoe" : "sandal"} krama={variant === "old"} {...p} />
);
export const KR: React.FC<P & { seed?: number; woman?: boolean; gun?: boolean; gunRot?: number }> = ({ seed = 0, woman, gun = true, gunRot, ...p }) => {
  const side = p.view === "side";
  return <Human skin={SKINS[seed % 4]} hair={woman ? "bob" : "short"} hat={seed % 5 === 3 ? "krama" : "mao"} mood="stern" shirt="#201e20" pants="#1b191b" collar="mao" krama={seed % 5 !== 3} belt pouch={!side && seed % 2 === 0} hs={1.24} slim={0.94}
    {...(gun ? side ? { hr: [52, -442], hl: [128, -458], handL: "grip" as const } : { hr: [34, -416], hl: [-50, -452], handL: "grip" as const } : {})}
    propR={gun ? <AK rot={gunRot ?? (side ? -8 : -155)} s={0.95} /> : undefined} {...p} />;
};
export const Teacher: React.FC<P> = (p) => <Human skin="#c4946a" glasses hair="short" shirt="#eee9dc" pants="#4a4238" collar="shirt" shoes="shoe" tie="#5a2a2a" {...p} />;
export const Doctor: React.FC<P> = (p) => (
  <Human skin="#cda078" glasses hair="bun" shirt="#8ab0b8" pants="#3a3a42" coat="#f2f1ec" collar="shirt" shoes="shoe" {...p} />
);
export const Engineer: React.FC<P> = (p) => <Human skin="#b88458" glasses hair="short" hat="hard" shirt="#7a98b8" pants="#5a5240" collar="shirt" shoes="shoe" belt {...p} />;
const CLOTH = ["#d8c8a0", "#7a98b0", "#b86a5a", "#8aa07a", "#e0d8c8", "#a88ab0"], SKRT = ["#7a2a3a", "#2a5a5a", "#5a3a6a", "#8a5a2a"];
export const Townsman: React.FC<P & { seed?: number }> = ({ seed = 0, ...p }) => <Human skin={SKINS[(seed + 1) % 4]} hair={seed % 4 === 2 ? "grey" : "short"} old={seed % 4 === 2} glasses={seed % 3 === 1} shirt={CLOTH[seed % 6]} pants={["#4a4238", "#3a4048", "#5a5044"][seed % 3]} collar="shirt" sleeves="short" mood="scared" {...p} />;
export const Townswoman: React.FC<P & { seed?: number }> = ({ seed = 0, ...p }) => <Human skin={SKINS[(seed + 3) % 4]} hair={["bun", "long", "bob"][seed % 3] as P["hair"]} shirt={CLOTH[(seed + 4) % 6]} skirt={SKRT[seed % 4]} pants={SKRT[seed % 4]} sleeves="short" mood="scared" slim={0.88} {...p} />;
export const Kid: React.FC<P & { seed?: number }> = ({ seed = 0, ...p }) => <Human skin={SKINS[(seed + 2) % 4]} hair={seed % 2 ? "bob" : "short"} shirt={CLOTH[(seed + 2) % 6]} pants="#4a5a6a" sleeves="short" mood="scared" hs={1.62} slim={0.9} {...p} />;
export const Worker: React.FC<P & { seed?: number }> = ({ seed = 0, ...p }) => <Human skin={SKINS[seed % 4]} face="gaunt" hair={seed % 2 ? "bob" : "short"} hat={(["palm", "krama", "palm", "none"] as const)[seed % 4]} shirt={["#26242a", "#2e2a28", "#222628"][seed % 3]} pants="#201e20" shoes="bare" krama={seed % 4 !== 1} mood="sad" slim={0.9} {...p} />;
export const Prisoner33: React.FC<P & { seed?: number }> = ({ seed = 0, ...p }) => <Human skin={SKINS[seed % 4]} face="gaunt" hair={(["short", "bob", "shaved", "short", "long"] as const)[seed % 5]} shirt={["#26242a", "#4a4640", "#2a2c34", "#5a5048"][seed % 4]} pants="#201e20" shoes="bare" collar="shirt" mood={seed % 3 === 1 ? "sad" : "scared"} slim={0.88} tag={String([17, 3, 246, 55, 412, 87, 128, 9][seed % 8])} {...p} />;
export const Clerk: React.FC<P> = (p) => <Human skin="#b88458" face="gaunt" hair="swept" shirt="#201e20" pants="#1b191b" collar="mao" mood="stern" {...p} />;
export const Viet: React.FC<P & { seed?: number; gun?: boolean }> = ({ seed = 0, gun = true, ...p }) => {
  const side = p.view === "side";
  return <Human skin={SKINS[(seed + 1) % 4]} hat="pith" shirt="#6a7a4a" pants="#5e6e42" collar="mao" belt shoes="shoe" mood="stern" {...(gun ? side ? { hr: [52, -442], hl: [128, -458], handL: "grip" as const } : { hr: [34, -416], hl: [-50, -452], handL: "grip" as const } : {})} propR={gun ? <AK rot={side ? -8 : -155} s={0.95} /> : undefined} {...p} />;
};
export const Reporter: React.FC<P> = (p) => <Human skin="#e0b490" hair="short" hairColor="#5a3e24" shirt="#a8b0a0" pants="#6a6450" collar="shirt" sleeves="short" shoes="shoe" {...p} />;
