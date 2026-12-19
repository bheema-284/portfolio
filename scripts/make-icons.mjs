// Generates favicon/app icons from the logo and a JPEG copy of the profile photo.
// Usage: node make-icons.mjs <projectDir>
import { createRequire } from "module";
import fs from "fs";
import path from "path";

const root = process.argv[2];
const require = createRequire(path.join(root, "package.json"));
const sharp = require("sharp");

const logo = path.join(root, "public/images/logo.png");
const app = path.join(root, "app");

// Tight crop around the circle + "B" (logo is 1024x1024; circle spans ~250..775)
const crop = { left: 225, top: 200, width: 560, height: 560 };

function ring(size) {
  // Fresh, perfectly round gradient ring in the logo's colours
  const sw = Math.max(1.2, size * 0.04);
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22c3ee"/><stop offset="1" stop-color="#84d936"/></linearGradient></defs>
    <circle cx="${size / 2}" cy="${size / 2}" r="${size * 0.44}" fill="none" stroke="url(#g)" stroke-width="${sw}"/></svg>`);
}

async function badge(size) {
  // Crop the monogram, then lay it on a rounded dark tile so it reads at tiny sizes
  const inner = Math.round(size * 0.96);
  const circle = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${inner}" height="${inner}"><defs><clipPath id="c"><rect width="${inner}" height="${inner * 0.765}"/></clipPath></defs><circle clip-path="url(#c)" cx="${inner / 2}" cy="${inner / 2}" r="${inner * 0.4}" fill="#fff"/></svg>`);
  const mono = await sharp(
    await sharp(logo).extract(crop).resize(inner, inner).modulate({ saturation: 1.25, brightness: 1.05 }).sharpen().png().toBuffer()
  ).composite([{ input: circle, blend: "dest-in" }]).png().toBuffer();
  const r = Math.round(size * 0.22);
  const bg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${r}" fill="#0b1210"/></svg>`);
  const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${r}" fill="#fff"/></svg>`);
  const off = Math.round((size - inner) / 2);
  return sharp(bg)
    .composite([
      { input: mono, left: off, top: off, blend: "screen" },
      { input: ring(size), left: 0, top: 0 },
      { input: mask, blend: "dest-in" },
    ])
    .png()
    .toBuffer();
}

function ico(pngs) {
  // ICO container holding PNG-encoded images
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4);
  const dir = Buffer.alloc(16 * pngs.length);
  let offset = 6 + dir.length;
  pngs.forEach(({ size, buf }, i) => {
    const o = i * 16;
    dir.writeUInt8(size >= 256 ? 0 : size, o); dir.writeUInt8(size >= 256 ? 0 : size, o + 1);
    dir.writeUInt8(0, o + 2); dir.writeUInt8(0, o + 3);
    dir.writeUInt16LE(1, o + 4); dir.writeUInt16LE(32, o + 6);
    dir.writeUInt32LE(buf.length, o + 8); dir.writeUInt32LE(offset, o + 12);
    offset += buf.length;
  });
  return Buffer.concat([header, dir, ...pngs.map((p) => p.buf)]);
}

const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map(async (size) => ({ size, buf: await badge(size) })));
fs.writeFileSync(path.join(app, "favicon.ico"), ico(pngs));
fs.writeFileSync(path.join(app, "icon.png"), await badge(512));
// Apple touch icon: full crest, iOS rounds the corners itself
fs.writeFileSync(path.join(app, "apple-icon.png"), await badge(180));
// JPEG copy of the photo for the share image (next/og can't decode webp)
await sharp(path.join(root, "public/images/profile.webp")).resize(560, 560, { fit: "cover", position: "top" }).jpeg({ quality: 86 }).toFile(path.join(root, "public/images/profile-og.jpg"));
// Small crest for the share image
fs.writeFileSync(path.join(root, "public/images/logo-mark.png"), await badge(160));
console.log("done");
