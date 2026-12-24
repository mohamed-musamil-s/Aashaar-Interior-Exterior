/** GitHub Pages cannot resize photos on request, so scripts/finish-pages.mjs makes every width beforehand. */
export default function pagesImageLoader({ src, width }: { src: string; width: number }) {
  return src.replace(/\.webp$/, `-${width}.webp`)
}
