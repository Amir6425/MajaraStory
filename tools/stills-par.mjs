// stills of one composition, 4 at a time, laid out in sheets: COMP=ID OUT=dir SCALE=0.25 COLS=6 node tools/stills-par.mjs <seconds…>
import { bundle } from "@remotion/bundler";
import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
import { execFileSync } from "child_process";
import fs from "fs";
import path from "path";
const times = process.argv.slice(2).map(Number), out = process.env.OUT, cols = Number(process.env.COLS || 6);
fs.rmSync(`${out}/stills`, { recursive: true, force: true }); fs.mkdirSync(`${out}/stills`, { recursive: true });
const ex = "/opt/cvk/chrome-headless-shell-linux64/chrome-headless-shell", browserExecutable = fs.existsSync(ex) ? ex : undefined;
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") }), inputProps = { withAudio: false };
const puppeteerInstance = await openBrowser("chrome", { browserExecutable });
const composition = await selectComposition({ serveUrl, id: process.env.COMP, inputProps, puppeteerInstance });
let i = 0;
await Promise.all([0, 1, 2, 3].map(async () => { while (i < times.length) { const k = i++; await renderStill({ serveUrl, composition, frame: Math.min(composition.durationInFrames - 1, Math.round(times[k] * 30)), output: `${out}/stills/${String(k).padStart(3, "0")}.png`, scale: Number(process.env.SCALE || 0.25), inputProps, puppeteerInstance }); } }));
await puppeteerInstance.close({ silent: true });
const rows = 3, n = Math.ceil(times.length / (cols * rows));
execFileSync("ffmpeg", ["-v", "error", "-y", "-framerate", "1", "-i", `${out}/stills/%03d.png`, "-vf", `tile=${cols}x${rows}:padding=6`, `${out}/sheet%d.png`]);
console.log(n, "sheets");
