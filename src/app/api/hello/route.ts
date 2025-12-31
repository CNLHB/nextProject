import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({
    message: '你好! 这是一个 Next.js API 路由示例',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
    version: '1.0.0',
    features: [
      'TypeScript 支持',
      'API 路由',
      'Docker 优化部署',
      'pnpm 包管理',
      'BuildKit 缓存'
    ]
  })
}
