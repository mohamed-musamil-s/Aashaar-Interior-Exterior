// Runs after the GitHub Pages build: makes the photo sizes and the old-address pages that a server would otherwise provide.
import { copyFile, mkdir, readdir, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import sharp from 'sharp'
import { ALL_PAGES, MOVED, page, PAGES, to } from '../src/lib/routes.ts'

const WIDTHS = [128, 256, 384, 512, 640, 800, 960, 1280, 1920] // must match next.config.ts
const media = 'out/_next/static/media/'
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

const photos = (await readdir(media)).filter((file) => file.endsWith('.webp'))
await Promise.all(
  photos.flatMap((file) =>
    WIDTHS.map((width) =>
      sharp(media + file)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 75, effort: 6 })
        .toFile(media + file.replace(/\.webp$/, `-${width}.webp`)),
    ),
  ),
)

// Each page without the parent address, and each address of the previous website, forwards to where the page is now
const forwards = {
  ...Object.fromEntries(ALL_PAGES().map((path) => [path === '/' ? '/index.html' : `${path}.html`, path])),
  ...MOVED,
}
await Promise.all(
  Object.entries(forwards).map(async ([file, path]) => {
    const now = base + to(path)
    // The script keeps the section or search in the address; without scripts the page itself still opens
    const html = `<!doctype html><html lang="en"><meta charset="utf-8"><title>Aashaar</title><link rel="canonical" href="${now}"><script>location.replace(${JSON.stringify(now.split('#')[0])}+location.search+(location.hash||${JSON.stringify(now.match(/#.*/)?.[0] ?? '')}))</script><noscript><meta http-equiv="refresh" content="0; url=${now}"></noscript><a href="${now}">This page has moved</a></html>`
    await mkdir(dirname(`out${file}`), { recursive: true })
    await writeFile(`out${file}`, html)
    // Also with a slash at the end: /about/
    if (path !== '/' && file === `${path}.html`) {
      await mkdir(`out${path}`, { recursive: true })
      await writeFile(`out${path}/index.html`, html)
    }
  }),
)

// The build writes both works.html and a works folder, so /v3/works/ needs the page too
await Promise.all(
  [...ALL_PAGES().map(to), ...PAGES.map(page)].map((path) => copyFile(`out${path}.html`, `out${path}/index.html`)),
)

console.log(`${photos.length} photos in ${WIDTHS.length} widths, ${Object.keys(forwards).length} forwarded addresses`)
