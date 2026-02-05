/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: 'build_output',
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

module.exports = nextConfig;
