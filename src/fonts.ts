import { continueRender, delayRender, staticFile } from "remotion";

// IRANSansX Pro (Farsi numerals): DemiBold for text/labels, Black for headlines and hero numbers.
// Your own fonts: drop the .ttf into public/fonts/ and change the family/file below — every style reads these two names.
export const FONT_TEXT = "IRANSansX";
export const FONT_NUM = "IRANSansX Black";
// English videos: Oswald Bold (captions, titles) and Special Elite (typewriter dossier labels), both Google Fonts (OFL/Apache).
export const FONT_EN = "Oswald";
export const FONT_TYPE = "Special Elite";
// Nastaliq calligraphy (Noto Nastaliq Urdu Bold, Google Fonts, OFL) for verses woven into tableau carpets.
export const FONT_NASTA = "Noto Nastaliq";

const fonts: [string, string][] = [
  [FONT_TEXT, "fonts/IRANSansXFaNum-DemiBold.ttf"],
  [FONT_NUM, "fonts/IRANSansXFaNum-Black.ttf"],
  [FONT_EN, "fonts/Oswald-Bold.ttf"],
  [FONT_TYPE, "fonts/SpecialElite-Regular.ttf"],
  [FONT_NASTA, "fonts/NotoNastaliqUrdu-Bold.ttf"],
];

const handle = delayRender("Loading fonts");
Promise.all(
  fonts.map(([family, file]) => {
    const face = new FontFace(family, `url('${staticFile(file)}') format('truetype')`);
    return face.load().then((f) => document.fonts.add(f));
  }),
)
  .then(() => continueRender(handle))
  .catch((err) => console.error("Font load failed", err));
