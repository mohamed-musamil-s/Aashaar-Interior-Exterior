import type { NextConfig } from 'next'
import { ALL_PAGES, MOVED, to } from './src/lib/routes'

// GitHub Pages only serves files, so its build writes the whole site to `out` (see .github/workflows/deploy.yml).
const forPages = process.env.GITHUB_PAGES === 'true'

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // The two designs have their own root layouts, so the 404 page needs one of its own too
  experimental: { globalNotFound: true },
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [75],
    // These and the quality must match scripts/finish-pages.mjs
    imageSizes: [128, 256, 384, 512],
    deviceSizes: [640, 800, 960, 1280, 1920],
    ...(forPages && {
      loader: 'custom',
      loaderFile: './src/lib/pages-image-loader.ts',
    }),
  },
  ...(forPages && { output: 'export', basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined }),
  turbopack: {
    rules: { '*.css': { loaders: ['@tailwindcss/turbopack'], as: '*.css' } },
  },
  // GitHub Pages cannot redirect, so scripts/finish-pages.mjs writes small forwarding pages there instead.
  redirects: forPages
    ? undefined
    : async () => [
        // Not permanent: browsers would remember it even after the parent address changes
        ...ALL_PAGES().map((path) => ({ source: path, destination: to(path), permanent: false })),
        ...Object.entries(MOVED).map(([source, path]) => ({ source, destination: to(path), permanent: false })),
        // The current design was at /v3 while it was being made
        { source: '/v3/:path*', destination: to('/:path*'), permanent: false },
      ],
}

export default nextConfig
