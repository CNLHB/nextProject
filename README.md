# Next.js Docker Demo

这是一个用于测试 Docker 部署优化的 Next.js 演示项目。

## 🚀 快速开始

### 本地开发

```bash
# 1. 安装依赖
pnpm install

# 2. 启动开发服务器
pnpm dev
```

打开浏览器访问 [http://localhost:3000](http://localhost:3000)

### Docker 部署

```bash
# 1. 启用 BuildKit
export DOCKER_BUILDKIT=1  # Linux/macOS
set DOCKER_BUILDKIT=1     # Windows CMD
$env:DOCKER_BUILDKIT=1    # Windows PowerShell

# 2. 构建镜像
docker build -t nextjs-app .

# 3. 运行容器
docker run -p 3000:3000 nextjs-app

# 或使用 docker-compose
docker-compose up -d
```

## 📁 项目结构

```
nextProject/
├── src/
│   └── app/
│       ├── about/              # 关于页面
│       ├── api/
│       │   ├── hello/          # API 示例
│       │   └── health/         # 健康检查端点
│       ├── layout.tsx          # 根布局
│       ├── page.tsx            # 首页
│       └── globals.css         # 全局样式
├── Dockerfile                  # Docker 配置
├── docker-compose.yml          # Docker Compose 配置
├── next.config.js              # Next.js 配置
└── package.json                # 项目依赖
```

## ✨ 功能特性

- ✅ Next.js 14 (App Router)
- ✅ TypeScript 支持
- ✅ API 路由
- ✅ Docker 多阶段构建
- ✅ pnpm 包管理器
- ✅ 健康检查端点
- ✅ 响应式设计

## 📊 API 端点

- `GET /` - 首页
- `GET /about` - 关于页面
- `GET /api/hello` - API 示例
- `GET /api/health` - 健康检查(Docker 使用)

## 🔧 可用脚本

- `pnpm dev` - 启动开发服务器
- `pnpm build` - 构建生产版本
- `pnpm start` - 启动生产服务器
- `pnpm lint` - 运行 ESLint

## 📖 Docker 优化说明

详细的优化方案和原理请查看 [docker-优化说明.md](./docker-优化说明.md)

### 优化效果

| 指标 | 优化前 | 优化后 | 提升 |
|------|--------|--------|------|
| 首次构建 | 10+ 分钟 | 3-5 分钟 | 50-70% |
| 二次构建 | 10+ 分钟 | 30-90 秒 | 90%+ |
| 镜像体积 | 1-2 GB | 150-300 MB | 80%+ |

## 🌟 核心优化技术

1. **多阶段构建** - 分离依赖、构建、运行环境
2. **pnpm** - 安装速度提升 2-3 倍
3. **BuildKit 缓存** - 跨构建复用依赖
4. **Alpine 镜像** - 体积减少 70-80%
5. **Standalone 输出** - 最小化生产包

## 📝 环境要求

- Node.js 20+
- pnpm 8+
- Docker 20.10+
- Docker Compose 2.0+ (可选)

## 🐛 问题排查

### 构建缓存未生效?

确保启用了 BuildKit:
```bash
export DOCKER_BUILDKIT=1
```

### 首次构建仍然很慢?

可能是网络原因,考虑使用国内镜像源。

## 📄 许可证

MIT
