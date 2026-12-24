import type { NextConfig } from 'next'

// GitHub Pages only serves files, so its build writes the whole site to `out` (see .github/workflows/deploy.yml).
const forPages = process.env.GITHUB_PAGES === 'true'

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [80],
    imageSizes: [32, 64, 128, 256, 384, 512],
    // Must match the widths in scripts/finish-pages.mjs
    ...(forPages && {
      loader: 'custom',
      loaderFile: './src/lib/pages-image-loader.ts',
      imageSizes: [128, 256, 384],
      deviceSizes: [640, 960, 1280, 1920],
    }),
  },
  ...(forPages && { output: 'export', basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined }),
  turbopack: {
    rules: { '*.css': { loaders: ['@tailwindcss/turbopack'], as: '*.css' } },
  },
  // Addresses used by the previous website, so old links and search results keep working.
  // GitHub Pages cannot redirect, so scripts/finish-pages.mjs writes small forwarding pages there instead.
  redirects: forPages
    ? undefined
    : async () => [
        { source: '/index.html', destination: '/', permanent: true },
        { source: '/about.html', destination: '/#about', permanent: true },
        { source: '/products.html', destination: '/#products', permanent: true },
        { source: '/works.html', destination: '/works', permanent: true },
        { source: '/gallery.html', destination: '/works#gallery', permanent: true },
        { source: '/service.html', destination: '/services', permanent: true },
        { source: '/contact.html', destination: '/contact', permanent: true },
      ],
}

export default nextConfig
