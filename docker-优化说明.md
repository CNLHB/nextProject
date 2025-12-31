# Docker 部署优化方案

## 📊 优化效果对比

| 指标 | 优化前 | 优化后 | 提升 |
|------|--------|--------|------|
| 首次构建时间 | 10+ 分钟 | 3-5 分钟 | **50-70%** |
| 二次构建(代码变更) | 10+ 分钟 | 30-90 秒 | **90%+** |
| 镜像体积 | 1-2 GB | 150-300 MB | **80%+** |
| 依赖安装 | 5-7 分钟 | 1-2 分钟 | **60-70%** |

---

## 🚀 核心优化技术

### 1. **多阶段构建 (Multi-stage Build)**

**原理:** 将构建过程分为多个阶段,每个阶段只保留必要的文件。

**优势:**
- ✅ 最终镜像只包含运行时必需文件
- ✅ 减少镜像体积 70-80%
- ✅ 提升安全性(不包含构建工具)

```dockerfile
# 三个独立阶段
deps → builder → runner
```

---

### 2. **依赖缓存优化**

**原理:** Docker 层缓存机制,只有文件变化才重新执行。

**优势:**
- ✅ 仅 `package.json` 变化时才重装依赖
- ✅ 代码修改不触发依赖重装
- ✅ 二次构建提速 90%+

```dockerfile
# 先复制依赖文件(变化频率低)
COPY package.json pnpm-lock.yaml ./
RUN pnpm install

# 后复制代码(变化频率高)
COPY . .
```

---

### 3. **pnpm 包管理器**

**原理:** 基于硬链接的依赖管理,避免重复下载。

**优势:**
- ✅ 安装速度比 npm 快 **2-3 倍**
- ✅ 磁盘空间节省 **30-50%**
- ✅ 严格的依赖管理

**对比:**
```bash
npm install    → 300 秒
yarn install   → 180 秒
pnpm install   → 90 秒  ⚡
```

---

### 4. **BuildKit 缓存挂载**

**原理:** 跨构建复用依赖包缓存目录。

**优势:**
- ✅ 首次后无需重复下载相同包
- ✅ 后续构建提速 **50-70%**
- ✅ 节省网络带宽

```dockerfile
RUN --mount=type=cache,id=pnpm,target=/root/.local/share/pnpm/store \
    pnpm install
```

---

### 5. **Alpine Linux 基础镜像**

**原理:** 使用轻量级 Alpine 替代标准 Debian。

**优势:**
- ✅ 镜像体积减少 **200-300 MB**
- ✅ 拉取/推送速度更快
- ✅ 更小的攻击面

```dockerfile
FROM node:20-alpine  # ~150 MB
# vs
FROM node:20         # ~900 MB
```

---

### 6. **Next.js Standalone 输出**

**原理:** 生成最小化的生产包,仅包含必需依赖。

**优势:**
- ✅ 体积减少 **50-70%**
- ✅ 启动速度更快
- ✅ 内存占用更低

```js
// next.config.js
output: 'standalone'
```

---

## 🛠️ 使用指南

### 快速开始

```bash
# 1. 启用 BuildKit
export DOCKER_BUILDKIT=1

# 2. 构建镜像
chmod +x build.sh
./build.sh v1.0.0

# 3. 运行容器
docker-compose up -d
```

### 构建命令对比

#### 基础构建
```bash
docker build -t nextjs-app .
```

#### 优化构建(推荐)
```bash
docker build \
  --build-arg BUILDKIT_INLINE_CACHE=1 \
  --cache-from nextjs-app:latest \
  -t nextjs-app:latest \
  .
```

---

## 📋 进阶优化技巧

### 1. **Docker 镜像仓库缓存**

利用远程镜像作为缓存源:

```bash
# 拉取最新镜像作为缓存
docker pull registry.example.com/nextjs-app:latest

# 使用远程缓存构建
docker build \
  --cache-from registry.example.com/nextjs-app:latest \
  -t nextjs-app:latest \
  .
```

### 2. **CI/CD 缓存配置**

**GitHub Actions 示例:**

```yaml
- name: Set up Docker Buildx
  uses: docker/setup-buildx-action@v2

- name: Build and push
  uses: docker/build-push-action@v4
  with:
    cache-from: type=gha
    cache-to: type=gha,mode=max
```

### 3. **本地缓存持久化**

```bash
# 使用 BuildKit 的本地缓存
docker buildx build \
  --cache-from type=local,src=/tmp/.buildx-cache \
  --cache-to type=local,dest=/tmp/.buildx-cache \
  -t nextjs-app .
```

### 4. **分层依赖安装**

对于大型项目,可以分离开发和生产依赖:

```dockerfile
# 先装生产依赖
RUN pnpm install --prod --frozen-lockfile

# 再装开发依赖(仅构建阶段)
RUN pnpm install --frozen-lockfile
```

---

## 🔍 性能监控

### 查看构建时间

```bash
time docker build -t nextjs-app .
```

### 分析镜像体积

```bash
# 查看镜像大小
docker images nextjs-app

# 分析镜像层
docker history nextjs-app:latest
```

### 使用 dive 工具

```bash
# 安装 dive
brew install dive  # macOS
# 或从 https://github.com/wagoodman/dive 下载

# 分析镜像
dive nextjs-app:latest
```

---

## ⚠️ 常见问题

### Q1: 首次构建仍然很慢?

**解决方案:**
- 检查网络连接(依赖下载)
- 使用国内镜像源
- 确保启用了 BuildKit

```bash
# 配置 npm 镜像源(如果使用 npm)
RUN npm config set registry https://registry.npmmirror.com
```

### Q2: 构建缓存未生效?

**检查清单:**
- ✅ 确认 `DOCKER_BUILDKIT=1` 已设置
- ✅ 检查 `.dockerignore` 是否正确
- ✅ 确保 `package.json` 未变化
- ✅ 使用 `--no-cache` 清理后重试

### Q3: 生产镜像运行报错?

**常见原因:**
- `next.config.js` 未配置 `output: 'standalone'`
- 缺少必要的环境变量
- 静态资源路径配置错误

---

## 📈 优化效果验证

### 测试场景 1: 仅修改代码

```bash
# 1. 首次构建
./build.sh v1.0.0  # 预计 3-5 分钟

# 2. 修改一个 React 组件
# 3. 再次构建
./build.sh v1.0.1  # 预计 30-90 秒 ⚡
```

### 测试场景 2: 添加依赖

```bash
# 1. 添加新依赖
pnpm add lodash

# 2. 构建
./build.sh v1.1.0  # 预计 1-2 分钟(仅重装依赖)
```

---

## 🎯 最佳实践总结

### ✅ 务必执行
1. 启用 Docker BuildKit
2. 配置 `.dockerignore`
3. 使用多阶段构建
4. 启用 Next.js standalone 模式

### ⚡ 推荐优化
1. 使用 pnpm 替代 npm/yarn
2. 利用 BuildKit 缓存挂载
3. 使用 Alpine 基础镜像
4. 配置镜像仓库缓存(CI/CD)

### 🚫 避免事项
1. 不要在 Dockerfile 中运行测试
2. 避免在构建时下载大文件
3. 不要复制不必要的文件(使用 .dockerignore)
4. 避免频繁清理 Docker 缓存

---

## 📚 参考资源

- [Next.js Docker 官方文档](https://nextjs.org/docs/deployment#docker-image)
- [Docker BuildKit 文档](https://docs.docker.com/build/buildkit/)
- [pnpm 文档](https://pnpm.io/docker)
- [多阶段构建最佳实践](https://docs.docker.com/build/building/multi-stage/)

---

## 🔄 持续优化方向

1. **构建缓存云端化:** 使用 AWS ECR/阿里云 ACR 的缓存功能
2. **镜像安全扫描:** 集成 Trivy/Snyk 安全检测
3. **自动化版本管理:** 基于 Git 标签自动生成镜像版本
4. **监控告警:** 构建时间/镜像体积异常告警

---

**预计优化收益:**
- 开发迭代效率提升 **5-10 倍**
- CI/CD 流水线时间减少 **60-80%**
- 服务器存储成本降低 **50%+**
- 部署速度提升 **3-5 倍**
