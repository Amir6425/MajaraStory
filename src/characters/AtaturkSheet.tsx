import React from "react";
import { AbsoluteFill } from "remotion";
import { Kemal, Sultan, Hoca, Askar, Tommy, Greek, Turk, TRFlag } from "./AtaturkCast";

const cells: [string, React.ReactElement][] = [
  ["boy", <Kemal variant="boy" mood="smile" />], ["cadet", <Kemal variant="cadet" />], ["officer", <Kemal variant="officer" binoculars />],
  ["kalpak", <Kemal variant="kalpak" />], ["suit", <Kemal variant="suit" />], ["panama", <Kemal variant="suit" hat="panama" mood="smile" wave={0.8} />],
  ["Sultan", <Sultan />], ["Hoca", <Hoca />], ["Askar", <Askar />], ["Tommy", <Tommy anzac />], ["Greek", <Greek />],
  ["man fez", <Turk />], ["man hat", <Turk hat="fedora" seed={1} />], ["woman", <Turk kind="woman" />], ["modern", <Turk kind="woman" modern seed={1} />], ["mother", <Turk kind="mother" />],
];
export const AtaturkSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "#e8e0d0" }}>
    {cells.map(([n, el], i) => (
      <div key={n} style={{ position: "absolute", left: (i % 6) * 360, top: Math.floor(i / 6) * 700 + 20 }}>
        {React.cloneElement(el, { height: 640 } as never)}
        <div style={{ font: "bold 28px Arial", textAlign: "center", width: 320 }}>{n}</div>
      </div>
    ))}
    <svg style={{ position: "absolute", left: 1800, top: 1600 }} width={300} height={260}><g transform="translate(20 20)"><TRFlag w={240} pole={false} /></g></svg>
  </AbsoluteFill>
);
