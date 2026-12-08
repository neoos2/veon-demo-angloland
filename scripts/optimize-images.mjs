// One-off: client photos from veon/research/media -> public/img (WebP, cropped, several widths).
import sharp from "sharp";
import fs from "node:fs";

const src = "../veon/research/media/";
const out = "public/img/";
const jobs = [
  // name, file, aspect (w/h) or null, widths, position
  ["english", "img_0649-1.jpg", 4 / 3, [560, 900], "centre"],
  ["teacher", "img_0990.jpg", 4 / 3, [560, 900], "centre"],
  ["viking", "img_0179-scaled-1.jpg", 4 / 3, [420, 720], "centre"],
  ["facade", "img_9800.jpg", 4 / 3, [560, 900], "centre"],
  ["kitchen", "vlasna-kuhnya.jpg", null, [420], "centre"],
  ["playground", "vlasni-progulyankovi-majdanchyky.jpg", null, [420], "centre"],
  ["camera", "bezpeka.jpg", null, [420], "centre"],
];
for (const [name, file, ratio, widths, position] of jobs) {
  const meta = await sharp(src + file).metadata();
  for (const w of widths) {
    let img = sharp(src + file).rotate();
    if (ratio) img = img.resize(w, Math.round(w / ratio), { fit: "cover", position });
    else img = img.resize(Math.min(w, meta.width));
    const info = await img.webp({ quality: 74 }).toFile(`${out}${name}-${w}.webp`);
    console.log(name, w, info.width + "x" + info.height, Math.round(info.size / 1024) + "KB");
  }
}
// Hero photo: img_1080 cropped 5:4 (left 130, 1690x1352) so both children and the teacher stay in frame.
for (const w of [560, 1000]) await sharp(src + "img_1080.jpg").extract({ left: 130, top: 0, width: 1690, height: 1352 }).resize(w).webp({ quality: 74 }).toFile(`${out}lesson-hero-${w}.webp`);
fs.copyFileSync(src + "logo.svg", "public/logo.svg");
