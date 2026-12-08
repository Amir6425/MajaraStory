// Renders the HamdelGap watermark as transparent PNGs (full-frame overlay at 1x, and the same at 2x).
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "path";
const browserExecutable = "/opt/cvk/chrome-headless-shell-linux64/chrome-headless-shell";
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), webpackOverride: (c) => c });
const comp = await selectComposition({ serveUrl, id: "Hamdel-WM-Overlay", inputProps: {}, browserExecutable });
for (const scale of [1, 2]) {
  await renderStill({ serveUrl, composition: comp, frame: 0, output: `out/wm/overlay@${scale}x.png`, imageFormat: "png", scale, browserExecutable });
}
console.log("done");
