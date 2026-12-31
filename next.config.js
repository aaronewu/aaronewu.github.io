/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  reactStrictMode: true,
  optimizeFonts: false,
  images: {
    unoptimized: true
  }
}

module.exports = nextConfig
