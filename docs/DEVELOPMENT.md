# Developer guide

How the site is put together and where to change things. For an overview, see the [README](../README.md).

## Commands

```bash
npm install
npm run dev          # development, http://localhost:5100
npm run build        # production build
npm run start        # serve the production build, http://localhost:5100
npm run build:pages  # static files for GitHub Pages, written to out/
npm run lint
npm run typecheck
```

Needs Node 20.9 or newer (22.18 for `npm run build:pages`). `dev` and `start` use the same port, so run one at a time.

The site has two designs that share the same wording, photos and form rules:

- **`/v4`** is the current one: Home, `/v4/about`, `/v4/works`, `/v4/services`, a page for each of the six services, and `/v4/contact`. Addresses without a version, and those of the previous website, forward here. Write links as `to('/contact#quote')`.
- **`/v2`** is the previous one, kept for comparison and hidden from search engines. Write links as `page('/contact#quote')`.

Each has its own root layout and stylesheet, so a change to one never affects the other.

## The current design (/v4)

| To change                                     | Open                                                                              |
| --------------------------------------------- | --------------------------------------------------------------------------------- |
| Pages                                         | `src/app/v4` (the six service pages share `src/v4/pages/ServicePage.tsx`)         |
| What each service page shows                  | `src/v4/service-pages.ts`                                                         |
| Sections, forms, header and footer            | `src/v4/sections`, `src/v4/form`, `src/v4/layout`                                 |
| Colours, type sizes, spacing, animations      | `src/v4/v4.css`                                                                   |
| The hero room and its five services           | `src/v4/motion/hero` (cut-outs and wallpapers are made by `scripts/cut-room.mjs`) |
| The 3D house that is finished by scrolling    | `src/v4/motion/house/scene.ts`                                                    |
| The can of paint beside the contact form      | `src/v4/motion/can/scene.ts`                                                      |
| Why choose us: security, quality, efficiency  | `src/v4/motion/CutWords.tsx`                                                      |
| The newsletter envelope                       | `src/v4/layout/Subscribe.tsx`                                                     |
| The product boxes                             | `src/v4/motion/ProductBox.tsx`                                                    |
| The splash screen                             | `src/components/brand/Intro.tsx`, switched on by `src/lib/splash.ts`              |
| The deck of shade cards (About, our promises) | `src/v4/motion/FanDeck.tsx`                                                       |
| The taped questions                           | `src/v4/ui/TapedQuestions.tsx`                                                    |
| The town that a roller paints                 | `src/v4/motion/GrowingPlots.tsx`                                                  |
| The parent address                            | `PARENT` in `src/lib/routes.ts`, and rename the folder `src/app/v4` to match      |
| The "page not found" page                     | `src/v4/pages/NotFound.tsx`                                                       |

To keep scrolling smooth:

- Draw with `createLoop()` from `src/v4/motion/loop.ts`. It sleeps while nothing moves or the section is off the screen. Build 3D scenes with `prepare()` from the same file, which waits for a quiet moment.
- Photos that drift with the scroll (`src/v4/motion/Parallax.tsx`) are moved by the browser, without scripts. Boxes around them need `overflow-clip`, not `overflow-hidden`.
- Sections far off the screen are not drawn (`src/v4/motion/RestOffscreen.tsx`).

Use `useStill()` from `src/v4/motion/use-still.ts`, not Motion's `useReducedMotion`, to check for reduced motion.

## Where things are

Wording, contact details and photos serve both designs. The rest of this table is about `/v2`.

| To change                                             | Open                                                                                                                                 |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Phone, email, address, offer, social links, menu, map | `src/content/site.ts`                                                                                                                |
| Home, About, Works, Services and Contact wording      | `src/content/home.ts`, `about.ts`, `works.ts`, `services.ts`, `contact.ts` (headings and short intros sit in the section components) |
| Colours, type sizes, spacing                          | `@theme` in `src/app/v2/globals.css`                                                                                                 |
| Detailed styling                                      | `src/styles/*.css` (built on the theme values above)                                                                                 |
| Photos                                                | add a `.webp` to `src/assets/img`, then list it in `src/lib/images.ts`                                                               |
| Pages                                                 | `src/app/v2`                                                                                                                         |
| Sections and shared parts                             | `src/components`                                                                                                                     |

## Motion in /v2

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

- Quote form: WhatsApp or email (`src/v4/form/LetterForm.tsx` and `QuoteForm.tsx`; `/v2`: `src/components/contact/EnquiryForm.tsx`)
- Feedback form on the About page: WhatsApp or email (`src/v4/form/FeedbackForm.tsx`; `/v2`: `src/components/about/FeedbackForm.tsx`)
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

- Sizes are in `rem`. One rule at the top of `src/styles/base.css` (/v2 only) sets how large a `rem` is from the width and height of the window, so the whole design fits screens from 11 to 34 inches. Write new sizes in `rem`, and keep `px` for hairlines.
- Motion and Anime.js run by time, not by frame. Anything moved by hand in `requestAnimationFrame` must use `follow()` or `beats()` from `src/lib/motion.ts`, so it runs at the same speed at 60, 120 and 240 Hz.
- The logo is drawn as vector shapes in `src/components/brand/Logo.tsx`, traced over `public/brand/aashaar_new.png`. That original file is still used for link previews and search engines.
- Staying on a section for five seconds starts its effect. `PageMotion` gives every section a shared one, and a component can add its own with `onDwell()` from `src/lib/dwell.ts`.
