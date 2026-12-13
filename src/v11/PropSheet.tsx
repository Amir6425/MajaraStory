import React from "react";
import { AbsoluteFill } from "remotion";
import { AfgFlag, AirportGate, Arg, C17, Calendar, Cash, Clock, ControlTower, Crate, Embassy, FastFood, Flood, Hangar, Mi17, MoneyBag, Prison, QatarFlag, Ranger, Runway, Store, Tents, TWalls, WaterPallet, WireFence } from "./props";
import { TalibanFlag } from "../characters/BagramCast";
export const V11PropSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "#e9e1cf" }}>
    <svg viewBox="0 0 2160 3840" width={2160} height={3840}>
      <C17 x={560} y={420} s={0.9} lights={1} ramp={0.6} />
      <C17 x={1600} y={420} s={0.9} night people={1} />
      <Mi17 x={500} y={760} s={0.9} door={1} money={1} />
      <Ranger x={1300} y={820} flag="taliban" riders={3} />
      <Ranger x={1800} y={820} flag="afg" s={0.8} />
      <Runway y={1000} lit={1} />
      <ControlTower x={200} y={1500} s={0.8} lit={1} />
      <Hangar x={600} y={1500} />
      <TWalls x0={850} x1={1300} y={1500} />
      <Tents x={1400} y={1500} n={3} />
      <Flood x={2050} y={1500} />
      <WireFence x0={100} x1={700} y={1700} />
      <FastFood x={1000} y={1900} />
      <Store x={1500} y={1900} />
      <Prison x={500} y={2300} open={0.5} />
      <Crate x={1100} y={2300} label="US ARMY" /><WaterPallet x={1300} y={2300} /><Cash x={1500} y={2300} /><MoneyBag x={1750} y={2300} />
      <Calendar x={300} y={2650} year="۲۰۰۱" />
      <Clock x={700} y={2650} h={2} m={10} />
      <AfgFlag x={950} y={2550} w={240} />
      <QatarFlag x={1300} y={2550} w={240} />
      <g transform="translate(1600 2550)"><TalibanFlag w={240} /></g>
      
      
      <Arg x={1500} y={3300} s={0.7} />
      <Embassy x={1500} y={3800} s={0.6} sign="سفارت روسیه" />
      <AirportGate x={900} y={3800} s={0.4} />
    </svg>
  </AbsoluteFill>
);
