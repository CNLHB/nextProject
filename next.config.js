/** @type {import('next').NextConfig} */
const nextConfig = {
  // ========== Docker 优化配置 ==========

  // 启用 standalone 模式 - 生成最小化的生产包
  output: 'standalone',

  // 压缩优化
  compress: true,

  // 生产环境优化
  poweredByHeader: false,
  reactStrictMode: true,

  // 图片优化配置
  images: {
    // 使用内置图片优化
    unoptimized: false,
    // 配置允许的图片域名
    remotePatterns: [
      // {
      //   protocol: 'https',
      //   hostname: 'example.com',
      // },
    ],
  },

  // SWC 压缩(比 Terser 快 7 倍)
  swcMinify: true,

  // 实验性功能
  experimental: {
    // 优化包导入
    optimizePackageImports: ['lucide-react', 'date-fns'],
  },
}

module.exports = nextConfig
