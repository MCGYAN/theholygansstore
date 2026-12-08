# Asset Guide

`/public/logo-source.jpg` is the master HolyGans logo (script “The”, HOLYGANS with globe O, STORE lockup). `npm run assets:logo` turns it into every file below.

| File | Purpose |
|------|---------|
| `/public/logo.png` | Full logo on transparent |
| `/public/logo-header.png` | Header lockup |
| `/public/logo-header-light.png` | Header on dark / hero overlays |
| `/public/logo-footer.png` | Footer logo |
| `/public/logo-mark.png` | Compact mark |
| `/public/favicon.ico` + `/app/favicon.ico` + `/public/favicon.png` | Browser tab icon |
| `/public/apple-touch-icon.png` | iOS home screen (180×180) |
| `/public/icon-192.png` / `icon-512.png` | Android PWA icons |
| `/public/og-image.png` | Social share preview (1200×630) |
| `/public/hero.jpg` / `hero-mobile.jpg` | Homepage hero (replace with lifestyle photos) |
| `/public/placeholders/*.jpg` | Sample product / category images |

After replacing logos or the hero, bump `LOGO_VERSION` / `HERO_IMAGE_VERSION` in `lib/site-brand.ts`.

## Photography direction

- Product: clean backgrounds, accurate colours, multiple angles
- Lifestyle: men wearing footwear in real situations
- Detail: materials, stitching, soles
- Natural light, neutral backgrounds, consistent ratios

## Tools

- [RealFaviconGenerator](https://realfavicongenerator.net)
- [OG Playground](https://og-playground.vercel.app)
- [Squoosh](https://squoosh.app)
