/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'www.gsmbn.ro' },
      { protocol: 'https', hostname: 'gsmbn.ro' },
      { protocol: 'https', hostname: 'i0.wp.com' }, // Jetpack CDN, optional
    ],
  },
  experimental: {
    serverActions: { allowedOrigins: ['*'] }
  }
};
module.exports = nextConfig;
