import localFont from 'next/font/local'

/** Bricolage Grotesque: one file for every weight, and its letters get tighter by themselves at large sizes. */
export const bricolage = localFont({
  variable: '--font-bricolage',
  src: '../assets/fonts/bricolage-grotesque-latin.woff2',
  weight: '200 800',
})
