/** The address of a file in `public`, which changes when the site is served from a folder, as on GitHub Pages. */
export const publicFile = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}`
