// Builds one single-photo cover per project (4:3, AVIF). Crops leave out the logo stamps on some originals.
// Run after images-to-avif.mjs: node scripts/project-covers.mjs
import path from "node:path";
import sharp from "sharp";

const SOURCE = "/home/paullaster/Documents/projects/bigbro/project images";
const WA = (n) =>
  path.join(SOURCE, `WhatsApp Image 2026-10-30 at 14.07.42(${n}).jpeg`);

// [original, project, crop region in original pixels]
const covers = [
  [WA(20), "kikuyu/cover", { left: 0, top: 480, width: 2560, height: 1920 }],
  [WA(14), "ruaka/cover", { left: 85, top: 768, width: 2389, height: 1792 }],
  [
    WA(13),
    "kitengela/cover",
    { left: 102, top: 793, width: 2356, height: 1767 },
  ],
  [
    path.join(SOURCE, "wefi 11kw panel installations cropped.png"),
    "western-fresh/cover-solar",
    { left: 250, top: 0, width: 452, height: 339 },
  ],
  [
    path.join(SOURCE, "Wefi 11kW offgrid solar power 2.png"),
    "western-fresh/cover-electrical",
    { left: 0, top: 71, width: 1402, height: 1051 },
  ],
  [
    "assets-src/site/zawadi apartment building.png",
    "zawadi/cover",
    { left: 0, top: 0, width: 1448, height: 1086 },
  ],
];

for (const [from, name, region] of covers) {
  const out = `public/images/projects/${name}.avif`;
  const info = await sharp(from)
    .rotate()
    .extract(region)
    .resize({ width: 1600, withoutEnlargement: true })
    .avif({ quality: 55, effort: 4 })
    .toFile(out);
  console.log(
    `${out}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`,
  );
}
