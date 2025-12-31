import Link from 'next/link'
import styles from './page.module.css'

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.title}>
          欢迎使用 <span className={styles.highlight}>Next.jsv1</span>
        </h1>

        <p className={styles.description}>
          这是一个用于测试 Docker 部署的简单演示项目
        </p>

        <div className={styles.grid}>
          <Link href="/about" className={styles.card}>
            <h2>关于页面 →</h2>
            <p>了解更多关于这个项目的信息</p>
          </Link>

          <Link href="/api/hello" className={styles.card}>
            <h2>API 测试 →</h2>
            <p>测试 Next.js API 路由功能</p>
          </Link>

          <a
            href="https://nextjs.org/docs"
            className={styles.card}
            target="_blank"
            rel="noopener noreferrer"
          >
            <h2>文档 →</h2>
            <p>查看 Next.js 官方文档</p>
          </a>

          <div className={styles.card}>
            <h2>Docker 优化 ✓</h2>
            <p>多阶段构建 + pnpm + BuildKit 缓存</p>
          </div>
        </div>

        <div className={styles.features}>
          <h3>已集成功能:</h3>
          <ul>
            <li>✅ TypeScript 支持</li>
            <li>✅ App Router (Next.js 14)</li>
            <li>✅ API 路由</li>
            <li>✅ Docker 多阶段构建</li>
            <li>✅ 健康检查端点</li>
          </ul>
        </div>
      </div>
    </main>
  )
}
