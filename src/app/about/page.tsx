import Link from 'next/link'
import styles from './about.module.css'

export default function AboutPage() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.title}>关于本项目</h1>

        <div className={styles.content}>
          <section className={styles.section}>
            <h2>🚀 项目简介</h2>
            <p>
              这是一个专门用于测试和演示 Docker 部署优化的 Next.js 示例项目。
              通过多项优化技术，构建时间从 10+ 分钟缩短至 3-5 分钟。
            </p>
          </section>

          <section className={styles.section}>
            <h2>⚡ 优化技术</h2>
            <ul>
              <li><strong>多阶段构建:</strong> 分离依赖、构建、运行环境</li>
              <li><strong>pnpm 包管理器:</strong> 安装速度提升 2-3 倍</li>
              <li><strong>BuildKit 缓存:</strong> 跨构建复用依赖</li>
              <li><strong>Alpine 镜像:</strong> 体积减少 70-80%</li>
              <li><strong>Standalone 输出:</strong> 最小化生产包</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>📊 性能对比</h2>
            <div className={styles.stats}>
              <div className={styles.stat}>
                <div className={styles.statLabel}>首次构建</div>
                <div className={styles.statValue}>3-5 分钟</div>
                <div className={styles.statImprovement}>提升 50-70%</div>
              </div>
              <div className={styles.stat}>
                <div className={styles.statLabel}>二次构建</div>
                <div className={styles.statValue}>30-90 秒</div>
                <div className={styles.statImprovement}>提升 90%+</div>
              </div>
              <div className={styles.stat}>
                <div className={styles.statLabel}>镜像体积</div>
                <div className={styles.statValue}>150-300 MB</div>
                <div className={styles.statImprovement}>减少 80%+</div>
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <h2>🛠️ 技术栈</h2>
            <ul>
              <li>Next.js 14 (App Router)</li>
              <li>React 18</li>
              <li>TypeScript</li>
              <li>Docker + BuildKit</li>
              <li>pnpm</li>
            </ul>
          </section>
        </div>

        <Link href="/" className={styles.backLink}>
          ← 返回首页
        </Link>
      </div>
    </main>
  )
}
