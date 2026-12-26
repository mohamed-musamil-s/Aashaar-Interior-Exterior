# Aashaar website redesign

> Approved on 24 December 2026 and built in Next.js at the project root. See `docs/DEVELOPMENT.md`.

Preview: `design/preview/` (four working pages). Text lives in `content.mjs`, page structure in `build.mjs`.
After changing either, run `node design/preview/build.mjs`.

## Page and section inventory

| Page     | Sections in the preview                                                                                                                                                        | Found on aashaar.in                                       |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------- |
| Home     | Special offer, hero, about, vision and mission, why choose us (security, quality, efficiency), services offered, products offered, benefits, customers, call to action, footer | All sections; the offer text comes from the site's pop-up |
| Works    | Mini hero, three before and after sliders, gallery with project and media filters, call to action, footer                                                                      | 17 photos and 2 videos, all kept                          |
| About    | See "About page" below                                                                                                                                                         | Brochure, flyer, FAQs                                     |
| Services | Mini hero, types of paints, interior and exterior, wooden surface (10 finishes), waterproofing (6 methods), wallpaper, call to action, footer                                  | All five sections                                         |
| Contact  | Mini hero, contact information, enquiry form, 9 FAQs, footer                                                                                                                   | All; the form gains service, place and area               |

## What follows Sisu Painting

Offer ribbon, white pill menu bar, hero split with floating card and labelled photo, corner paint strokes, faint giant background shape, numbered section tags, Poppins at 76/60 px with tight spacing, one bold coloured phrase per heading, pill buttons with a round arrow, 140 px section spacing, 12 px corners, about grid, sticky heading beside service cards, dark three-row section, bordered review rail, split-row FAQs.

What is Aashaar's own: logo, colours, words, photos, paint artwork, before and after sliders, footer.

**Footer** (the user asked for a small, professional one on 2026-12-24, after trying a very large one): off-white and about 450 px tall on desktop. Logo and subscribe form, page links, contact details, social accounts and a live Google map in one row, then a navy strip with the copyright. The map loads only when the visitor scrolls near it.

## Design system

| Token | Value     | Use                                                      |
| ----- | --------- | -------------------------------------------------------- |
| Ink   | `#11284b` | Headings, dark sections (logo blue, darkened)            |
| Blue  | `#2a62ab` | Main colour: buttons, key phrases (logo's first letters) |
| Amber | `#f5a930` | Accent: offer, highlights (logo's last letters)          |
| Paper | `#f5f4ef` | Soft section background                                  |
| White | `#ffffff` | Base, cards, menu bar                                    |

Type: Bricolage Grotesque (free, SIL Open Font License), chosen by comparing six fonts on the real pages. H1 42 to 80 px, H2 32 to 60 px, H3 22 to 30 px, body 17 px.
Grid: 1440 px maximum, 60 px side margins, 24 px gaps. Layouts change at 1000 px and 640 px.
The logo always sits on white or paper, because its black letters would disappear on dark.

## Motion

| Piece                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Tool planned for the build                                        |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| Logo: each A is painted, the arrow shoots up, letters rise. Plays on first visit, in the footer, and on hover the arrow shoots off and back while the letters ripple. Drawn as vector shapes traced over the original (asked for on 2026-12-25); the finished shapes show once it ends                                                                                                                                                                                     | Anime.js                                                          |
| Hero photos rolled on in four paint passes, slight pointer depth                                                                                                                                                                                                                                                                                                                                                                                                           | Three.js                                                          |
| Headings, photo wipes, parallax, counters, 3D card tilt, magnetic buttons                                                                                                                                                                                                                                                                                                                                                                                                  | Motion                                                            |
| Page change: the new page wipes up like a coat of paint                                                                                                                                                                                                                                                                                                                                                                                                                    | Browser view transitions                                          |
| Cursor: a small paintbrush that becomes the right tool for what is under it: a roller while painting, a ring on links and buttons, a colour picker on photos, and a hand, cloth, magnifier or arrow with a short label where something can be dragged, polished, opened or moved on. Clicking splashes paint. It leaves a thin line of paint when moved and a broad one when dragged, in six colours sampled from the logo. Mouse only; no paint when reduced motion is on | Small custom script and a canvas (`Cursor.tsx`, `paint-trail.ts`) |
| Small screens: the top bar runs edge to edge with a smaller logo and an icon-only menu button. The menu unrolls out of the bar, with photo shortcuts to each service. Phones also have a tab bar with WhatsApp in the middle. It hides while the page scrolls and returns half a second after it stops. Phone text is about 6% smaller                                                                                                                                     | CSS (`MobileMenu.tsx`, `TabBar.tsx`)                              |
| Icons: one set drawn for this site. A clean line with round ends, and one part of each picture painted amber (white on amber). Each picture has one meaning. The arrow bends like the logo's arrow. WhatsApp and Instagram keep their own marks                                                                                                                                                                                                                            | `Icons.tsx`, `ui.css`                                             |
| 3D scenes are drawn at the screen's own sharpness, at least two dots per pixel. A device that cannot keep up gets a little less detail while things move, then full detail again                                                                                                                                                                                                                                                                                           | `src/lib/sharp.ts`                                                |

With reduced motion switched on, everything is shown at once and the slides do not advance.

## To confirm with the client

1. **Offer.** "10% off on your next purchase" comes from the current site's pop-up script. Is it still running?
2. **Years of experience.** Decided on 25 December 2026: keep 15, counted from 2011 as on the current site.
3. **"Encrypted communication channels"** in Security: is this true of the business?
4. **Address.** The site says Sukrawarpet; an older flyer in the gallery says P.N. Pudur. Should that flyer stay?
5. **Photo rights.** Several room photos on the current site look like stock pictures. Are they licensed?
6. **Map pin.** The map shows the Sukrawarpet area, because the site gives no exact pin. What is the shop's Google Maps link?
7. **Social accounts.** Only WhatsApp and Instagram have real links. The site's Facebook and Twitter icons go nowhere. Are there accounts to add?
8. **Enquiries and newsletter.** Decided on 24 December 2026: visitors send from their own WhatsApp or email, and nothing is stored.

## Corrected or left out

- Service cards had leftover text about a "course" and "batch"; replaced with facts from the Services page.
- The WhatsApp link had no country code; now `+91`.
- "Offers a boarding-like user interface" and a repeated waterproofing line under Wallpaper: removed as copy errors.
- Five "Real Estate, your slogan here" client logos: left out as template placeholders.
- No star ratings are shown, because the site has none.

## Refinement round, 24 Dec 2026

- New small-screen menu and tab bar, and the paintbrush cursor, as described above.
- The rainbow trail is the one place the logo's full palette is used. The rest of the site keeps the limited palette.
- Dragging paints instead of selecting text. A double click still selects, and contact details can be dragged over to copy.
- The Vision card now uses the pink room from the client's slider, because every crop of the blue room was mostly a blank white panel.
- Better originals would help these photos, which are as sharp as their files allow: the covered sofa (275 px wide, enlarged), wardrobe (506 px), masking tape (463 px), wood polishing (755 px) and the door and roof before-and-after pairs.

## Experience upgrade, 24 Dec 2026

- **Titles:** the key phrase of every title sits on a real brush stroke, blue on light sections and amber on navy. The stroke is `src/assets/img/title-stroke.webp`, made from the stroke already used on the site. Section labels are small paint chips.
- **About Us:** a 3D room that is painted, floored, furnished and lit as the page scrolls, in step with the company's story. Visitors can turn it and choose the wall colour.
- **Vision and Mission:** a short film in two chapters. Each phrase of the statement has its own photo and its own frame shape.
- **Why Choose Us:** a painter's fan deck. Turning to a strip shows the work behind that strength.
- **Benefits:** four scenes with four layouts: polish a door, sweep a clock from the old terrace to the finished one, spin a ring of materials, and grow one room into a whole building.
- The wording is still the client's. New words are only labels for controls and short chapter names.
- Everything works by mouse, touch and keyboard. With reduced motion the story is shown complete. The 3D room draws only while it is on screen and changing, and lowers its sharpness on slow devices.

## Section redesign, 25 Dec 2026

Asked for by the user. These replace the About Us, Vision and Mission, and Why Choose Us entries above.

- **About Us:** the years of experience as a very large number painted in thick brush strokes of blue, amber and navy, then the client's full account of the company in three stops along a line of paint that a roller lays down as the page scrolls.
- **Vision and Mission:** now has the 3D room that was in About Us. Each phrase lights up as the room is painted, furnished and lit. The short film is gone.
- **Why Choose Us:** three painted boards that slide open. Security is masked off with tape, Quality is polished from raw wood, Efficiency is uncovered by five columns at once.
- **FAQs:** a wall of paint shade cards. Picking a question spreads its colour over the wall with the answer on it.
- **Five seconds:** staying on any section for five seconds starts its effect (`src/lib/dwell.ts`). It waits while someone scrolls, types, selects text or has a pop-up open, and never runs with reduced motion.

## About page, 25 Dec 2026

Asked for by the user, in addition to About Us on Home. The menu now opens this page. Its text comes from the company brochure and flyer in the gallery, the FAQs and the user.

- **Opening:** finished work seen through the peaks of the logo.
- **What We Stand For:** the user's quote, word for word, lit up by scrolling. Below it, four values as tins that fill with paint.
- **Our Story:** a shop sign on which "Quest Home Solutions" is rolled over and the Aashaar logo appears.
- **Vision and Mission:** one wall in two colours.
- **How We Work:** a damaged wall goes through the seven steps from the FAQs, by itself or one step at a time. The user asked for every action to look real, so this is a 3D room (`src/components/about/wall/`): tape and film come off a roll, dust sheets fall over the furniture, a scraper opens the cracks, a knife fills them, sanding makes dust, and a roller lays paint exactly where it has been. Then the tape is peeled off and the sheets are pulled away. It takes 33 seconds and can be paused. Without script or WebGL there is a picture of the finished wall, made from the same scene (`wall-done.webp`).
- **Our Promise:** eight promises along a tape measure that scrolling pulls out.
- **What We Do:** the full list from the brochure. Micro topping and sports flooring have drawings, because there are no photos of them.
- **Feedback:** each review in full with its key words marked, then a form that visitors send from their own WhatsApp or email.

The Services page gained **Our Standards** and **Our Process**, modelled on screenshots the user sent of other painters' sites. The wording is Aashaar's own facts, not theirs.

To confirm with the client: micro topping and sports flooring are still offered, and the four process steps match how a job runs.
