// Runs after the GitHub Pages build: makes the photo sizes and the old-address pages that a server would otherwise provide.
import { copyFile, readdir, writeFile } from 'node:fs/promises'
import sharp from 'sharp'

const WIDTHS = [128, 256, 384, 512, 640, 800, 960, 1280, 1920] // must match next.config.ts
const MOVED = {
  about: '/#about',
  products: '/#products',
  gallery: '/works#gallery',
  service: '/services',
}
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

await Promise.all(
  Object.entries(MOVED).map(([name, path]) => {
    const to = base + path
    const page = `<!doctype html><html lang="en"><meta charset="utf-8"><title>Aashaar</title><meta http-equiv="refresh" content="0; url=${to}"><a href="${to}">This page has moved</a></html>`
    return writeFile(`out/${name}.html`, page)
  }),
)

// The build writes both works.html and a works folder, so /works/ needs the page too
await Promise.all(['works', 'services', 'contact'].map((name) => copyFile(`out/${name}.html`, `out/${name}/index.html`)))

console.log(`${photos.length} photos in ${WIDTHS.length} widths, ${Object.keys(MOVED).length} old addresses`)
