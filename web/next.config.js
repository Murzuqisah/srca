/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: '/home/jamos/Documents/srca'
  },
  experimental: {
    optimizePackageImports: ['@radix-ui/react-icons']
  },
  webpack: (config) => {
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
    }
    return config
  }
}

module.exports = nextConfig