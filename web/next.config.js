/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Remove invalid turbo key
  },
  turbopack: {
    root: '/home/anonymous_vi/Documents/smart-rural-connectivity-assist/web'
  }
}

module.exports = nextConfig