import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Place } from "../v01/props";
import { Rig, STRIDE, STRIDE_RUN } from "../characters/ShahCast";
import { INK, T } from "../v34/props";

// Stage, camera, badges and walking helpers of the house style (same as the 1327 video).
export const Start = React.createContext(0);
export const FPS = 30, W = 1080, H = 1920;
export const useT = () => React.useContext(Start) + useCurrentFrame() / FPS;
export const ox = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
export const lerp = (t: number, a: number, b: number, v0: number, v1: number) => interpolate(t, [a, b], [v0, v1], { ...ox, easing: Easing.bezier(0.45, 0, 0.25, 1) });
export const lin = (t: number, a: number, b: number, v0: number, v1: number) => interpolate(t, [a, b], [v0, v1], ox);
export const pop = (t: number, a: number, d = 0.3) => interpolate(t, [a - 0.04, a - 0.04 + d], [0, 1], { ...ox, easing: Easing.out(Easing.back(1.7)) });
export const blinkAt = (t: number, s = 0) => { const k = (t * 30 + s * 37) % 100; return k < 5 ? 1 - Math.abs(k - 2.5) / 2.5 : 0; };
export const talkAt = (t: number) => (Math.sin(t * 19) + 1) / 2 * (0.6 + 0.4 * Math.sin(t * 7.3));
export const flashAt = (t: number, ...at: number[]) => Math.max(0, ...at.map((a) => t >= a && t < a + 0.16 ? 1 - (t - a) / 0.16 : 0)); // a muzzle or a bulb
export const kick = (t: number, ...at: number[]) => Math.max(0, ...at.map((a) => t >= a && t < a + 0.22 ? 1 - (t - a) / 0.22 : 0));

export const Stage: React.FC<{ children: React.ReactNode }> = ({ children }) => <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
export const Cam: React.FC<{ z?: number; cx?: number; cy?: number; dx?: number; dy?: number; children: React.ReactNode }> = ({ z = 1, cx = 540, cy = 1000, dx = 0, dy = 0, children }) => <g transform={`translate(${cx + dx} ${cy + dy}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>;
export const Vig: React.FC<{ o?: number }> = ({ o = 0.35 }) => <g><defs><radialGradient id="vg35" cx="50%" cy="45%" r="75%"><stop offset="58%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000" stopOpacity={1} /></radialGradient></defs><rect width={W} height={H} fill="url(#vg35)" opacity={o} /></g>;
export const Badge: React.FC<{ x: number; y: number; k: number; text: string; bg?: string; fg?: string; s?: number; rot?: number }> = ({ x, y, k, text, bg = "#e2372b", fg = "#fff", s = 64, rot = -3 }) => k > 0 ? <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}><rect x={-(text.length * s * 0.27 + 44)} y={-s * 0.86} width={text.length * s * 0.54 + 88} height={s * 1.55} rx={s * 0.36} fill={bg} stroke={INK} strokeWidth={7} /><T x={0} y={s * 0.3} s={s} fill={fg}>{text}</T></g> : null;
export const YEL = { bg: "#ffcc33", fg: INK };
export const Info: React.FC<{ x?: number; y: number; t: number; at: number; head?: string; body: string; s?: number }> = ({ x = 540, y, t, at, head, body, s = 46 }) => { const k = lerp(t, at, at + 0.35, 0, 1); if (k <= 0) return null; const w = Math.max(body.length * s * 0.5, (head ?? "").length * s * 0.5) + 84, h = head ? s * 2.9 : s * 1.75, id = `i35${Math.round(at * 100)}`; return <g transform={`translate(${x} ${y})`}><clipPath id={id}><rect x={w / 2 - w * k} y={-h / 2 - 6} width={w * k + 8} height={h + 12} /></clipPath><g clipPath={`url(#${id})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} fill="#1c1716" opacity={0.92} stroke={INK} strokeWidth={5} /><rect x={w / 2 - 16} y={-h / 2} width={16} height={h} rx={6} fill="#ffcc33" />{head && <T x={-6} y={-s * 0.28} s={s} fill="#ffcc33">{head}</T>}<T x={-6} y={head ? s * 0.98 : s * 0.33} s={s} fill="#fff">{body}</T></g></g>; };
export const Shadow: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => <ellipse cx={x} cy={y} rx={w} ry={w * 0.13} fill="#000" opacity={0.22} />;
export type RigV = React.ContextType<typeof Rig>;
export const At: React.FC<{ x: number; y: number; h: number; flip?: boolean; rot?: number; o?: number; rig?: RigV; sh?: boolean; children: React.ReactElement<{ height?: number }> }> = ({ x, y, h, flip, rot, o, rig, sh = true, children }) => <g>{sh && <Shadow x={x} y={y} w={h * 0.17} />}<Place x={x} y={y} h={h} flip={flip} rot={rot} opacity={o}><Rig.Provider value={rig ?? {}}>{React.cloneElement(children, { height: h })}</Rig.Provider></Place></g>;
// a side walk: x moves from x0 to x1 and the steps follow the distance, so the standing foot never slides
export const walkX = (t: number, t0: number, t1: number, x0: number, x1: number, h: number, run = false) => { const e = (q: number) => q < 0.12 ? q * q / 0.24 : q > 0.88 ? 0.88 - (1 - q) * (1 - q) / 0.24 : q - 0.06, k = e(lin(t, t0, t1, 0, 1)) / 0.88, x = x0 + (x1 - x0) * k, d = Math.abs(x - x0) / (h / 800), S = 2 * (run ? STRIDE_RUN : STRIDE); const total = Math.abs(x1 - x0) / (h / 800) / S, ph = 0.5 + d / S * (Math.max(1, Math.round(total)) / total), on = k > 0 && k < 1; return { x, on, bob: on ? -Math.abs(Math.cos(ph * Math.PI)) * h * 0.012 : 0, rig: on ? { walk: ph, side: true, run } as RigV : {} as RigV }; };
// toward or away from the camera
export const march = (t: number, t0: number, t1: number, rate = 2.4) => t > t0 && t < t1 ? { walk: (t - t0) * rate } as RigV : {} as RigV;
export const Bubble: React.FC<{ x: number; y: number; w: number; h: number; k: number; tx?: number; children: React.ReactNode }> = ({ x, y, w, h, k, tx = 0, children }) => k > 0 ? <g transform={`translate(${x} ${y}) scale(${k})`}><path d={`M ${tx - 30} ${h / 2 - 8} L ${tx + (tx > 0 ? 30 : -30)} ${h / 2 + 62} L ${tx + 30} ${h / 2 - 8} Z`} fill="#fff" stroke={INK} strokeWidth={7} strokeLinejoin="round" /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={40} fill="#fff" stroke={INK} strokeWidth={7} /><rect x={tx - 24} y={h / 2 - 16} width={48} height={13} fill="#fff" />{children}</g> : null;
export const Stamp: React.FC<{ x: number; y: number; t: number; at: number; text: string; s?: number; rot?: number }> = ({ x, y, t, at, text, s = 100, rot = -12 }) => { const k = lin(t, at - 0.06, at + 0.1, 0, 1); if (k <= 0) return null; const w = text.length * s * 0.56 + 80; return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${2.1 - 1.1 * k})`} opacity={k}><rect x={-w / 2} y={-s * 0.86} width={w} height={s * 1.6} rx={18} fill="#fff6e8" fillOpacity={0.94} stroke="#c8201c" strokeWidth={13} /><rect x={-w / 2 + 15} y={-s * 0.86 + 15} width={w - 30} height={s * 1.6 - 30} rx={10} fill="none" stroke="#c8201c" strokeWidth={4} /><T x={0} y={s * 0.32} s={s} fill="#c8201c">{text}</T></g>; };
