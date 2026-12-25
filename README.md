# Aashaar Interior & Exterior website

Next.js 16, React 19, TypeScript, Tailwind CSS 4, Motion, Anime.js and Three.js.

```bash
npm install
npm run dev        # development, http://localhost:5100
npm run build      # production build
npm run start      # serve the production build, http://localhost:5100
npm run lint
npm run typecheck
```

Needs Node 20.9 or newer.

## Where things are

| To change                                             | Open                                                                                                                                 |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Phone, email, address, offer, social links, menu, map | `src/content/site.ts`                                                                                                                |
| Home, About, Works, Services and Contact wording      | `src/content/home.ts`, `about.ts`, `works.ts`, `services.ts`, `contact.ts` (headings and short intros sit in the section components) |
| Colours, type sizes, spacing                          | `@theme` in `src/app/globals.css`                                                                                                    |
| Detailed styling                                      | `src/styles/*.css` (built on the theme values above)                                                                                 |
| Photos                                                | add a `.webp` to `src/assets/img`, then list it in `src/lib/images.ts`                                                               |
| Pages                                                 | `src/app`                                                                                                                            |
| Sections and shared parts                             | `src/components`                                                                                                                     |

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
- Feedback form on the About page: WhatsApp or email (`src/components/about/FeedbackForm.tsx`)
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

## Keeping it fast

- Use `Photo` for every photo. It picks the right size and shows a blurred preview until the photo arrives.
- The photo widths and quality are written in both `next.config.ts` and `scripts/finish-pages.mjs`. Change them together.
- Anything heavy that is not visible at first (3D, other hero photos, menu photos) waits for `whenIdle()` in `src/lib/when-idle.ts`. Google's map waits until the footer is in view and scrolling has stopped.
- To make a block fade up into place, add `data-rise`. Do not put it on blocks that a component adds later, or on the first thing visible on a page.

## Screen sizes, refresh rates and the logo

- Sizes are in `rem`. One rule at the top of `src/styles/base.css` sets how large a `rem` is from the width and height of the window, so the whole design fits screens from 11 to 34 inches. Write new sizes in `rem`, and keep `px` for hairlines.
- Motion and Anime.js run by time, not by frame. Anything moved by hand in `requestAnimationFrame` must use `follow()` or `beats()` from `src/lib/motion.ts`, so it runs at the same speed at 60, 120 and 240 Hz.
- The logo is drawn as vector shapes in `src/components/brand/Logo.tsx`, traced over `public/brand/aashaar_new.png`. That original file is still used for link previews and search engines.
- Staying on a section for five seconds starts its effect. `PageMotion` gives every section a shared one, and a component can add its own with `onDwell()` from `src/lib/dwell.ts`.
