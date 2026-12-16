import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve("public/assets");

const photos = [
  { file: "photos/haul-road-dump.webp", widths: [640, 960, 1400, 2000] },
  { file: "photos/quarry-dump.webp", widths: [640, 960, 1400, 1600] },
  { file: "photos/hands-phone.webp", widths: [640, 960, 1200] },
  { file: "photos/articulated-dump.webp", widths: [640, 960, 1100] },
];

for (const photo of photos) {
  const input = path.join(root, photo.file);
  const meta = await sharp(input).metadata();
  const base = input.replace(/\.webp$/, "");
  for (const width of photo.widths) {
    if (width > meta.width) continue;
    const pipeline = sharp(input).resize({ width, withoutEnlargement: true });
    await pipeline.clone().webp({ quality: 72 }).toFile(`${base}-${width}.webp`);
    await pipeline.clone().avif({ quality: 45, effort: 4 }).toFile(`${base}-${width}.avif`);
    console.log("photo", path.basename(base), width);
  }
}

const screenDir = path.join(root, "screens");
for (const name of await readdir(screenDir)) {
  if (!name.endsWith(".webp")) continue;
  const input = path.join(screenDir, name);
  await sharp(input).avif({ quality: 48, effort: 4 }).toFile(input.replace(/\.webp$/, ".avif"));
  console.log("screen", name);
}

await mkdir(path.join(root, "og"), { recursive: true });

const cards = [
  { file: "default.jpg", lines: ["Dump truck hauling", "software for fleets"], photo: "photos/haul-road-dump.webp" },
  { file: "home.jpg", lines: ["Dump truck hauling", "software for fleets"], photo: "photos/haul-road-dump.webp" },
  { file: "features.jpg", lines: ["Tickets, time, and", "proof for every load"], photo: "photos/quarry-dump.webp" },
  { file: "pricing.jpg", lines: ["Core is $15", "per truck per month"], photo: "photos/articulated-dump.webp" },
  { file: "contact.jpg", lines: ["Book a demo"], photo: "photos/haul-road-dump.webp" },
  { file: "hauling.jpg", lines: ["Construction hauling", "software"], photo: "photos/quarry-dump.webp" },
];

const logoMark = await sharp(path.join(root, "brand/logo-horizontal.svg")).resize({ width: 320 }).png().toBuffer();
const logo = await sharp({
  create: { width: 360, height: 110, channels: 4, background: "#ffffff" },
})
  .composite([{ input: logoMark, gravity: "centre" }])
  .png()
  .toBuffer();

for (const card of cards) {
  const photo = await sharp(path.join(root, card.photo))
    .resize(520, 630, { fit: "cover", position: "centre" })
    .toBuffer();
  const title = Buffer.from(
    `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <text x="80" y="280" fill="#F58220" font-family="DejaVu Sans, Liberation Sans, sans-serif" font-size="20">ROUTEROCK</text>
      ${card.lines
        .map(
          (line, index) =>
            `<text x="80" y="${340 + index * 52}" fill="#ffffff" font-family="DejaVu Sans, Liberation Sans, sans-serif" font-size="42" font-weight="700">${escapeXml(line)}</text>`
        )
        .join("")}
    </svg>`
  );
  await sharp({
    create: { width: 1200, height: 630, channels: 3, background: "#1F2A44" },
  })
    .composite([
      { input: photo, left: 680, top: 0 },
      { input: logo, left: 72, top: 64 },
      { input: title, left: 0, top: 0 },
    ])
    .jpeg({ quality: 78, mozjpeg: true })
    .toFile(path.join(root, "og", card.file));
  console.log("og", card.file);
}

function escapeXml(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;");
}
