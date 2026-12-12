import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "path";
const times = process.argv.slice(2).map(Number);
const browserExecutable = "/opt/cvk/chrome-headless-shell-linux64/chrome-headless-shell";
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), webpackOverride: (c) => c });
const comp = await selectComposition({ serveUrl, id: process.env.COMP || "V02-Baghdadi", inputProps: { withAudio: false }, browserExecutable });
for (const t of times) {
  const frame = Math.round(t * 30);
  await renderStill({ serveUrl, composition: comp, frame, output: `${process.env.OUT || "out/v02s"}/${String(t).padStart(6,"0")}.png`, scale: Number(process.env.SCALE || 0.3), inputProps: { withAudio: false }, browserExecutable });
}
console.log("done");
