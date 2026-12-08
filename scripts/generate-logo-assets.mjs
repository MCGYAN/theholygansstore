import sharp from 'sharp';
import fs from 'fs';

/**
 * Builds HolyGans logo variants from public/logo-source.png
 * (white wordmark + burnt-orange globe on transparent).
 * Also generates a leather-tan wordmark for cream backgrounds.
 */

const SRC = fs.existsSync('public/logo-source.png')
  ? 'public/logo-source.png'
  : 'public/logo-source.jpg';

const TAN = '#9B7655';
const TAN_RGB = [155, 118, 85];
const CREAM = '#F5F0E6';
const ORANGE = '#D96B2B';
const SAND = '#D8C9B5';

if (!fs.existsSync(SRC)) {
  console.error(`Missing ${SRC}`);
  process.exit(1);
}

fs.mkdirSync('public/placeholders', { recursive: true });

/** Knock out near-black leftover backdrop if any (edge flood-fill). */
async function ensureTransparent(input) {
  const { data, info } = await sharp(input)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;
  const px = Buffer.from(data);
  const isBg = (i) => {
    const r = px[i];
    const g = px[i + 1];
    const b = px[i + 2];
    const a = px[i + 3];
    if (a < 8) return true;
    return Math.max(r, g, b) < 28;
  };

  const seen = new Uint8Array(W * H);
  const stack = [];
  const push = (x, y) => {
    if (x < 0 || y < 0 || x >= W || y >= H) return;
    const idx = y * W + x;
    if (seen[idx]) return;
    const o = idx * 4;
    if (!isBg(o)) return;
    seen[idx] = 1;
    stack.push(idx);
  };

  for (let x = 0; x < W; x++) {
    push(x, 0);
    push(x, H - 1);
  }
  for (let y = 0; y < H; y++) {
    push(0, y);
    push(W - 1, y);
  }

  while (stack.length) {
    const idx = stack.pop();
    px[idx * 4 + 3] = 0;
    const x = idx % W;
    const y = (idx / W) | 0;
    push(x + 1, y);
    push(x - 1, y);
    push(x, y + 1);
    push(x, y - 1);
  }

  return sharp(px, { raw: { width: W, height: H, channels: 4 } }).png().toBuffer();
}

/** Recolor near-white ink to leather tan; keep orange accents. */
async function toTanWordmark(input) {
  const { data, info } = await sharp(input)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const out = Buffer.from(data);
  for (let i = 0; i < out.length; i += 4) {
    const r = out[i];
    const g = out[i + 1];
    const b = out[i + 2];
    const a = out[i + 3];
    if (a < 8) continue;
    // Keep burnt orange / warm accent pixels
    if (r > 160 && g < 140 && b < 100) continue;
    // Map light/white ink → leather tan, preserve alpha for soft edges
    const lum = (r + g + b) / 3;
    if (lum > 140 || Math.abs(r - g) < 25 && Math.abs(g - b) < 25 && lum > 90) {
      out[i] = TAN_RGB[0];
      out[i + 1] = TAN_RGB[1];
      out[i + 2] = TAN_RGB[2];
    }
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } })
    .png()
    .toBuffer();
}

async function trimmed(buf) {
  return sharp(buf)
    .trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 0 })
    .png()
    .toBuffer();
}

async function writeSized(buf, file, width, height) {
  await sharp(buf)
    .resize(width, height, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(file);
  console.log('wrote', file);
}

const transparent = await ensureTransparent(await sharp(SRC).ensureAlpha().png().toBuffer());
await sharp(transparent).toFile('public/logo-source.png');
const whiteLogo = await trimmed(transparent);
const tanLogo = await trimmed(await toTanWordmark(whiteLogo));

// Cream-safe (tan) logos for header / light surfaces
await writeSized(tanLogo, 'public/logo.png', 720, 480);
await writeSized(tanLogo, 'public/logo-header.png', 560, 160);
await writeSized(tanLogo, 'public/logo-mark.png', 256, 256);

// White logos for dark / tan surfaces
await writeSized(whiteLogo, 'public/logo-header-light.png', 560, 160);
await writeSized(whiteLogo, 'public/logo-footer.png', 640, 420);
await writeSized(whiteLogo, 'public/logo-white.png', 720, 480);

async function icon(size, file) {
  const mark = await sharp(whiteLogo)
    .resize(Math.round(size * 0.72), Math.round(size * 0.72), {
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();
  await sharp({
    create: { width: size, height: size, channels: 4, background: TAN },
  })
    .composite([{ input: mark, gravity: 'center' }])
    .png()
    .toFile(file);
  console.log('wrote', file);
}

await icon(512, 'public/icon-512.png');
await icon(192, 'public/icon-192.png');
await icon(180, 'public/apple-touch-icon.png');
await icon(32, 'public/favicon.png');
await icon(32, 'app/icon.png');
{
  const png = fs.readFileSync('public/favicon.png');
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);
  const entry = Buffer.alloc(16);
  entry[0] = 32;
  entry[1] = 32;
  entry.writeUInt16LE(1, 4);
  entry.writeUInt16LE(32, 6);
  entry.writeUInt32LE(png.length, 8);
  entry.writeUInt32LE(22, 12);
  const ico = Buffer.concat([header, entry, png]);
  fs.writeFileSync('public/favicon.ico', ico);
  fs.writeFileSync('app/favicon.ico', ico);
}

const ogLogo = await sharp(tanLogo)
  .resize(640, 360, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toBuffer();

const ogFrame = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="${CREAM}"/>
  <rect x="40" y="40" width="1120" height="550" fill="none" stroke="${SAND}" stroke-width="2"/>
  <text x="600" y="540" text-anchor="middle" font-family="Sora, Arial, sans-serif" font-size="28" letter-spacing="6" fill="${TAN}">STEP OUT. STAND APART.</text>
</svg>`);

await sharp(ogFrame)
  .composite([{ input: ogLogo, left: 280, top: 90 }])
  .png()
  .toFile('public/og-image.png');
console.log('wrote public/og-image.png');

function heroSvg(width, height, lines) {
  const text = lines
    .map(
      (l) =>
        `<text x="50%" y="${l.y}" text-anchor="middle" font-family="Sora, Arial, sans-serif" font-size="${l.size}" font-weight="${l.weight || 700}" letter-spacing="${l.tracking || 2}" fill="${l.color || CREAM}">${l.text}</text>`
    )
    .join('\n');
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${SAND}"/>
      <stop offset="55%" stop-color="${TAN}"/>
      <stop offset="100%" stop-color="#8A684A"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <rect x="${width * 0.08}" y="${height * 0.72}" width="${width * 0.84}" height="2" fill="${ORANGE}" fill-opacity="0.7"/>
  ${text}
</svg>`);
}

await sharp(
  heroSvg(1920, 1080, [
    { text: 'THE HOLYGANS STORE', y: 430, size: 36, tracking: 10, color: ORANGE, weight: 600 },
    { text: 'STEP OUT. STAND APART.', y: 530, size: 64, tracking: 4 },
    { text: 'Replace this with a lifestyle footwear photo', y: 610, size: 26, tracking: 1, color: SAND, weight: 500 },
  ])
)
  .jpeg({ quality: 85 })
  .toFile('public/hero.jpg');

await sharp(
  heroSvg(1080, 1440, [
    { text: 'THE HOLYGANS STORE', y: 620, size: 28, tracking: 8, color: ORANGE, weight: 600 },
    { text: 'STEP OUT.', y: 720, size: 52, tracking: 3 },
    { text: 'STAND APART.', y: 790, size: 52, tracking: 3 },
    { text: 'Replace with a lifestyle photo', y: 880, size: 22, tracking: 1, color: SAND, weight: 500 },
  ])
)
  .jpeg({ quality: 85 })
  .toFile('public/hero-mobile.jpg');

console.log('wrote public/hero.jpg, public/hero-mobile.jpg');

function placeholderSvg(width, height, bg, title, subtitle) {
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
  <rect width="100%" height="100%" fill="${bg}"/>
  <text x="50%" y="48%" text-anchor="middle" font-family="Sora, Arial, sans-serif" font-size="42" font-weight="700" letter-spacing="3" fill="${CREAM}">${title}</text>
  <text x="50%" y="54%" text-anchor="middle" font-family="DM Sans, Arial, sans-serif" font-size="22" fill="${ORANGE}">${subtitle}</text>
</svg>`);
}

const tones = ['#9B7655', '#8A684A', '#A88460', '#B08E6A', '#9B7655', '#8A684A', '#A07C58', '#947050'];
const products = [
  ['product-01', 'EVERYDAY RUNNER'],
  ['product-02', 'CITY LOW'],
  ['product-03', 'COASTAL SLIDE'],
  ['product-04', 'RIDGE SANDAL'],
  ['product-05', 'SOFT CLOG'],
  ['product-06', 'STUDIO CLOG'],
  ['product-07', 'AVENUE CASUAL'],
  ['product-08', 'WEEKEND SLIP-ON'],
];

for (let i = 0; i < products.length; i++) {
  const [slug, title] = products[i];
  await sharp(placeholderSvg(900, 1100, tones[i], title, 'Product photo coming soon'))
    .jpeg({ quality: 82 })
    .toFile(`public/placeholders/${slug}.jpg`);
}

const categories = [
  ['sneakers', 'SNEAKERS', 'Make Every Step Count'],
  ['sandals', 'SANDALS', 'Comfort Looks Good on You'],
  ['clogs', 'CLOGS', 'Easy Style. Everyday Comfort.'],
  ['casual', 'CASUAL', 'Your Everyday, Upgraded'],
];

for (let i = 0; i < categories.length; i++) {
  const [slug, title, sub] = categories[i];
  await sharp(placeholderSvg(900, 1100, tones[i + 1], title, sub))
    .jpeg({ quality: 82 })
    .toFile(`public/placeholders/${slug}.jpg`);
}

console.log('wrote public/placeholders/*');
console.log('HolyGans logos generated (white + tan) from', SRC);
