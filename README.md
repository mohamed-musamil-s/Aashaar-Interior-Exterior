# Aashaar Interior & Exterior website

Next.js 16, React 19, TypeScript, Tailwind CSS 4, Motion, Anime.js and Three.js.

```bash
npm install
npm run dev        # development, http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm run lint
npm run typecheck
```

Needs Node 20.9 or newer.

## Where things are

| To change | Open |
| --- | --- |
| Phone, email, address, offer, social links, menu, map | `src/content/site.ts` |
| Home, Works, Services and Contact wording | `src/content/home.ts`, `works.ts`, `services.ts`, `contact.ts` (headings and short intros sit in the section components) |
| Colours, type sizes, spacing | `@theme` in `src/app/globals.css` |
| Detailed styling | `src/styles/*.css` (built on the theme values above) |
| Photos | add a `.webp` to `src/assets/img`, then list it in `src/lib/images.ts` |
| Pages | `src/app` |
| Sections and shared parts | `src/components` |

## Motion

- `src/styles/motion.css`: page entrances and the "coat of paint" page change. Pure CSS.
- `src/components/motion/PageMotion.tsx`: scroll reveals, parallax, counters, tilt (Motion). Sections opt in with `data-` attributes.
- `src/components/brand/play-logo.ts`: the logo being painted (Anime.js). It uses exact cut-outs of the original file; the untouched original replaces them when it ends.
- `src/components/home/roller-paint.ts`: the hero roller effect (Three.js), loaded after the page is usable.
- `src/components/home/room-scene.ts`: the 3D room in About Us (Three.js), loaded as the section comes near.
- `src/styles/scenes.css`: styles for About, Vision and Mission, Why Choose Us and Benefits.

Everything is switched off for visitors who ask their device for reduced motion, and pages stay readable without script.

CSS note: do not combine `translate:` with `transform:` in one rule. The build's CSS compressor drops `translate`.

## Forms

Decided on 24 December 2026: both forms check the details, then visitors send them from their own apps. Nothing is stored on the site.

- Quote form: WhatsApp or email (`src/components/contact/EnquiryForm.tsx`)
- Newsletter: email (`src/components/layout/NewsletterForm.tsx`)

## Still to decide

- **Map pin**: `map` and `mapEmbed` in `src/content/site.ts` point at Sukrawarpet, not the exact shop.
- **Social links**: only WhatsApp and Instagram have real addresses. Add others to `social` in the same file.
- Facts to confirm with the client are listed in `design/DESIGN.md`.

Old addresses such as `/contact.html` redirect to the new pages (`next.config.ts`).
`design/` holds the approved preview and is not part of the site.

## Deployment

`.github/workflows/deploy.yml` publishes the site to GitHub Pages on every push to `develop`, or when started by hand from the Actions tab. Pages must be switched on first: Settings, Pages, Source: GitHub Actions.

GitHub Pages only serves files, so `npm run build:pages` writes the site to `out`, and `scripts/finish-pages.mjs` adds the photo sizes and the pages that forward old addresses. The normal `npm run build` is unchanged.
