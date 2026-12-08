import sharp from 'sharp';
import fs from 'fs';

const src = fs.existsSync('public/logo-mark.png')
  ? 'public/logo-mark.png'
  : fs.existsSync('public/logo.png')
    ? 'public/logo.png'
    : 'public/icon-192.png';

const png = await sharp(src)
  .resize(32, 32, {
    fit: 'contain',
    background: { r: 155, g: 118, b: 85, alpha: 1 },
  })
  .png()
  .toBuffer();

await sharp(png).toFile('public/favicon.png');
await sharp(png).toFile('app/icon.png');

// PNG-in-ICO (valid for modern browsers + Next favicon route)
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(1, 4);

const entry = Buffer.alloc(16);
entry[0] = 32;
entry[1] = 32;
entry[2] = 0;
entry[3] = 0;
entry.writeUInt16LE(1, 4);
entry.writeUInt16LE(32, 6);
entry.writeUInt32LE(png.length, 8);
entry.writeUInt32LE(22, 12);

const ico = Buffer.concat([header, entry, png]);
fs.writeFileSync('app/favicon.ico', ico);
fs.writeFileSync('public/favicon.ico', ico);

console.log(`Fixed favicons from ${src} (${ico.length} bytes ico)`);
