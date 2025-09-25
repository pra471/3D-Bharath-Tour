/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: { 
    unoptimized: true,
    domains: [
      'upload.wikimedia.org',
      'images.pexels.com'
    ]
  },
  reactStrictMode: true
};

module.exports = nextConfig;