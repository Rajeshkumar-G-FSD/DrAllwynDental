/**
 * Image pipeline – run with `npm run images`.
 *
 * - Converts every photo in assets-src/photos into responsive AVIF + WebP + JPEG
 *   variants (640w / 1280w) in public/images/photos.
 * - Produces the logo assets (full logo, emblem crop, favicon, apple-touch icon)
 *   and the default Open Graph social sharing image.
 *
 * To replace placeholder photography with genuine clinic photos, drop new files
 * into assets-src/photos using the same file names and re-run the script.
 */
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const srcPhotos = path.join(root, 'assets-src/photos');
const outPhotos = path.join(root, 'public/images/photos');
const outBrand = path.join(root, 'public/images/brand');
const logoSrc = path.join(root, 'assets-src/logo-original.png');
const WIDTHS = [640, 1280];

await fs.mkdir(outPhotos, { recursive: true });
await fs.mkdir(outBrand, { recursive: true });

// ---- Photos ---------------------------------------------------------------
const files = (await fs.readdir(srcPhotos)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
for (const file of files) {
  const name = file.replace(/\.[^.]+$/, '');
  for (const w of WIDTHS) {
    const base = sharp(path.join(srcPhotos, file)).rotate().resize({ width: w, withoutEnlargement: true });
    await base.clone().avif({ quality: 50 }).toFile(path.join(outPhotos, `${name}-${w}.avif`));
    await base.clone().webp({ quality: 72 }).toFile(path.join(outPhotos, `${name}-${w}.webp`));
    await base.clone().jpeg({ quality: 76, mozjpeg: true }).toFile(path.join(outPhotos, `${name}-${w}.jpg`));
  }
  console.log('photo', name);
}

// ---- Logo -----------------------------------------------------------------
// Full logo (square, as supplied)
await sharp(logoSrc).resize(640).webp({ quality: 88 }).toFile(path.join(root, 'public/logo.webp'));
await sharp(logoSrc).resize(640).png().toFile(path.join(outBrand, 'logo-640.png'));

// Emblem crop (crown + tooth + orbit) taken directly from the supplied logo
// A soft elliptical alpha mask fades the logo background so the emblem floats on any light surface.
const EW = 590, EH = 660;
const fadeMask = Buffer.from(`<svg width="${EW}" height="${EH}" xmlns="http://www.w3.org/2000/svg">
  <defs><radialGradient id="r" cx="50%" cy="50%" r="50%">
    <stop offset="0.78" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
  </radialGradient></defs>
  <rect width="${EW}" height="${EH}" fill="url(#r)"/></svg>`);
const emblemBuf = await sharp(logoSrc)
  .extract({ left: 330, top: 75, width: EW, height: EH })
  .ensureAlpha()
  .composite([{ input: fadeMask, blend: 'dest-in' }])
  .png()
  .toBuffer();
const emblem = sharp(emblemBuf);
await emblem.clone().resize({ height: 160 }).webp({ quality: 90 }).toFile(path.join(outBrand, 'emblem-160.webp'));
await emblem.clone().resize({ height: 640 }).webp({ quality: 88 }).toFile(path.join(outBrand, 'emblem-640.webp'));
await emblem.clone().resize({ height: 640 }).avif({ quality: 60 }).toFile(path.join(outBrand, 'emblem-640.avif'));

// Square icon crop used for favicons
const iconSquare = sharp(logoSrc).extract({ left: 320, top: 80, width: 620, height: 620 });
const png32 = await iconSquare.clone().resize(32, 32).png().toBuffer();
const png48 = await iconSquare.clone().resize(48, 48).png().toBuffer();
await iconSquare.clone().resize(180, 180).png().toFile(path.join(root, 'public/apple-touch-icon.png'));
await iconSquare.clone().resize(512, 512).png().toFile(path.join(root, 'public/icon-512.png'));
await iconSquare.clone().resize(192, 192).png().toFile(path.join(root, 'public/icon-192.png'));

// favicon.ico (PNG-encoded ICO with 32px + 48px entries)
function buildIco(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  const dirs = [];
  let offset = 6 + 16 * images.length;
  for (const { size, buf } of images) {
    const d = Buffer.alloc(16);
    d.writeUInt8(size, 0);
    d.writeUInt8(size, 1);
    d.writeUInt8(0, 2);
    d.writeUInt8(0, 3);
    d.writeUInt16LE(1, 4);
    d.writeUInt16LE(32, 6);
    d.writeUInt32LE(buf.length, 8);
    d.writeUInt32LE(offset, 12);
    offset += buf.length;
    dirs.push(d);
  }
  return Buffer.concat([header, ...dirs, ...images.map((i) => i.buf)]);
}
await fs.writeFile(path.join(root, 'public/favicon.ico'), buildIco([{ size: 32, buf: png32 }, { size: 48, buf: png48 }]));

// ---- Default Open Graph image (1200x630) -----------------------------------
const logoForOg = await sharp(logoSrc).resize(560).png().toBuffer();
const ogBg = Buffer.from(`
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#EFF6FF"/><stop offset="1" stop-color="#FFFFFF"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <path d="M0 520 C 300 430, 600 640, 1200 470 L1200 630 L0 630Z" fill="#003B80"/>
  <path d="M0 560 C 320 480, 640 660, 1200 520" stroke="#00C6FF" stroke-width="6" fill="none"/>
  <text x="660" y="250" font-family="Arial, Helvetica, sans-serif" font-size="46" font-weight="700" fill="#00234D">DR ALLWYN DENTAL</text>
  <text x="660" y="305" font-family="Arial, Helvetica, sans-serif" font-size="28" fill="#003B80">Healthy Smile, Confident You</text>
  <text x="660" y="360" font-family="Arial, Helvetica, sans-serif" font-size="24" fill="#334155">Dental care in Erode, Tamil Nadu</text>
</svg>`);
await sharp(ogBg)
  .composite([{ input: await sharp(logoForOg).resize(520).toBuffer(), left: 90, top: 30 }])
  .jpeg({ quality: 85 })
  .toFile(path.join(root, 'public/images/og-default.jpg'));

console.log('Images optimised.');
