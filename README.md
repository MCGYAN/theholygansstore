# The HolyGans Store

> Step Out. Stand Apart. Modern men's footwear and lifestyle retail.

Built with Next.js 15 + Supabase, with an admin dashboard, Moolre payments (Mobile Money / card), Resend email and PWA support.

## Getting Started

```bash
npm install
cp .env.example .env.local
npm run assets:logo
npm run dev
```

Open <http://localhost:3000>. Leave the Supabase variables blank to browse with the sample footwear catalog in `lib/mock-catalog.ts`.

## Brand

Identity and site copy live in `lib/site-brand.ts`.

| Colour | Hex | Role |
|--------|-----|------|
| Warm Cream | `#F5F0E6` | Main background |
| Burnt Orange | `#D96B2B` | Accent / CTAs |
| Leather Tan | `#9B7655` | Primary text / supporting |
| Sand Beige | `#D8C9B5` | Secondary surface |

Visual style: minimal, flat surfaces — no glassmorphism.

Typography: **Sora** (headings) + **DM Sans** (body). Logo accent script retained via Great Vibes where needed.

Master logo: `public/logo-source.jpg`. Run `npm run assets:logo` to regenerate logo variants, icons, OG image, hero placeholders and catalog placeholders.

## Still to fill in

See [`CUSTOMIZE.md`](./CUSTOMIZE.md) — phone, WhatsApp, email, address, domain, real product photos and a lifestyle hero photo.

## Useful scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run assets:logo` | Regenerate brand assets from `logo-source.jpg` |
| `npm run create-admin` | Create an admin user in Supabase |
| `npm run supabase:migrate` | Link Supabase and push migrations |

## License

See LICENSE.
