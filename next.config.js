/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: true,
  transpilePackages: ['recharts'],
  webpack: (config) => {
    return config;
  },
}

module.exports = nextConfig;
