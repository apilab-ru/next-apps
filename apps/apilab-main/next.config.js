//@ts-check

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: process.env.APILAB_STATIC_EXPORT === 'true' ? 'export' : undefined,
  images: {
    unoptimized: process.env.APILAB_STATIC_EXPORT === 'true',
    qualities: [75, 92, 94],
  },
  turbopack: {
    rules: {
      '*.svg': {
        loaders: ['@svgr/webpack'],
        as: '*.js',
      },
    },
  },
};

module.exports = nextConfig;
