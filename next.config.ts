import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { formats: ['image/avif', 'image/webp'], qualities: [80], imageSizes: [32, 64, 128, 256, 384, 512] },
  turbopack: {
    rules: { '*.css': { loaders: ['@tailwindcss/turbopack'], as: '*.css' } },
  },
  // Addresses used by the previous website, so old links and search results keep working.
  redirects: async () => [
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
