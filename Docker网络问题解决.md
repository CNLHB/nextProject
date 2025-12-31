# Docker 网络问题解决方案

## ❌ 问题原因

在国内访问 Docker Hub (`docker.io`) 经常会遇到网络超时或连接失败的问题。

---

## ✅ 解决方案(三选一)

### 方案 1: 配置 Docker 国内镜像源(推荐)

#### Windows Docker Desktop

1. **打开 Docker Desktop**
2. **点击右上角设置图标 ⚙️ → Settings**
3. **选择 Docker Engine**
4. **在 JSON 配置中添加镜像源:**

```json
{
  "registry-mirrors": [
    "https://docker.m.daocloud.io",
    "https://docker.mirrors.ustc.edu.cn",
    "https://registry.docker-cn.com"
  ],
  "dns": ["8.8.8.8", "114.114.114.114"]
}
```

5. **点击 "Apply & Restart" 重启 Docker**

#### 验证配置

```bash
# 查看配置是否生效
docker info | findstr "Registry Mirrors"
```

---

### 方案 2: 使用阿里云镜像加速(更快)

#### 1️⃣ 获取专属加速地址

访问 [阿里云容器镜像服务](https://cr.console.aliyun.com/cn-hangzhou/instances/mirrors)
- 登录阿里云账号(免费)
- 获取你的专属加速地址: `https://xxxxxx.mirror.aliyuncs.com`

#### 2️⃣ 配置到 Docker Desktop

在 Docker Engine 配置中添加:

```json
{
  "registry-mirrors": [
    "https://你的ID.mirror.aliyuncs.com",
    "https://docker.m.daocloud.io"
  ],
  "dns": ["8.8.8.8", "114.114.114.114"]
}
```

---

### 方案 3: 手动拉取基础镜像(临时方案)

如果上述方案配置后仍然失败,可以尝试:

```bash
# 使用国内镜像源手动拉取
docker pull docker.m.daocloud.io/library/node:20-alpine

# 重新打标签
docker tag docker.m.daocloud.io/library/node:20-alpine node:20-alpine

# 然后再构建
docker build -t nextjs-app .
```

---

## 🔧 推荐镜像源列表

### 国内可用镜像源(2024-2025)

| 镜像源 | 地址 | 速度 | 稳定性 |
|--------|------|------|--------|
| **DaoCloud** | `https://docker.m.daocloud.io` | ⚡⚡⚡ | ✅ 高 |
| **阿里云**(需登录) | `https://[ID].mirror.aliyuncs.com` | ⚡⚡⚡ | ✅ 高 |
| **中科大** | `https://docker.mirrors.ustc.edu.cn` | ⚡⚡ | ✅ 中 |
| **网易云** | `https://hub-mirror.c.163.com` | ⚡⚡ | ✅ 中 |

---

## 📝 完整配置示例

### Docker Desktop (Windows/Mac)

```json
{
  "builder": {
    "gc": {
      "defaultKeepStorage": "20GB",
      "enabled": true
    }
  },
  "experimental": false,
  "registry-mirrors": [
    "https://docker.m.daocloud.io",
    "https://docker.mirrors.ustc.edu.cn",
    "https://registry.docker-cn.com",
    "https://hub-mirror.c.163.com"
  ],
  "dns": ["8.8.8.8", "114.114.114.114"],
  "features": {
    "buildkit": true
  }
}
```

### Linux 系统

编辑 `/etc/docker/daemon.json`:

```bash
sudo nano /etc/docker/daemon.json
```

添加:

```json
{
  "registry-mirrors": [
    "https://docker.m.daocloud.io",
    "https://docker.mirrors.ustc.edu.cn"
  ],
  "dns": ["8.8.8.8", "114.114.114.114"]
}
```

重启 Docker:

```bash
sudo systemctl daemon-reload
sudo systemctl restart docker
```

---

## ✅ 配置后测试

### 1. 验证镜像源配置

```bash
# Windows
docker info | findstr "Registry Mirrors"

# Linux/Mac
docker info | grep "Registry Mirrors"
```

应该显示你配置的镜像源地址。

### 2. 测试拉取镜像

```bash
# 测试拉取小镜像
docker pull alpine

# 测试拉取 Node.js 镜像
docker pull node:20-alpine
```

### 3. 构建项目

```bash
# 清理之前的构建缓存(可选)
docker builder prune -a

# 重新构建
docker build -t nextjs-app .
```

---

## 🚨 常见问题

### Q1: 配置后仍然超时?

**解决方法:**
1. 尝试更换其他镜像源
2. 检查防火墙/代理设置
3. 使用手动拉取方案(方案 3)

### Q2: 镜像源不可用?

**解决方法:**
- 镜像源可能会失效,尝试其他源
- 关注镜像源官方公告

### Q3: Docker Desktop 无法启动?

**解决方法:**
- 检查 JSON 配置是否有语法错误
- 恢复默认配置后重启

---

## 💡 最佳实践

### 推荐配置顺序

1. ✅ **首选**: 阿里云镜像加速(需注册)
2. ✅ **备选**: DaoCloud 镜像源
3. ✅ **兜底**: 中科大 + 网易云组合

### 配置建议

```json
{
  "registry-mirrors": [
    "https://你的阿里云ID.mirror.aliyuncs.com",
    "https://docker.m.daocloud.io",
    "https://docker.mirrors.ustc.edu.cn"
  ],
  "dns": ["8.8.8.8", "114.114.114.114"],
  "features": {
    "buildkit": true
  }
}
```

---

## 🎯 快速操作指南

### Windows 用户(你的情况)

1. **打开 Docker Desktop**
2. **Settings → Docker Engine**
3. **复制以下配置:**

```json
{
  "registry-mirrors": [
    "https://docker.m.daocloud.io",
    "https://docker.mirrors.ustc.edu.cn"
  ],
  "dns": ["8.8.8.8", "114.114.114.114"],
  "features": {
    "buildkit": true
  }
}
```

4. **Apply & Restart**
5. **等待 Docker 重启完成(约 30 秒)**
6. **重新构建项目:**

```bash
docker build -t nextjs-app .
```

---

## 📊 预期效果

配置镜像源后:
- ✅ 镜像拉取速度提升 **5-10 倍**
- ✅ 网络超时问题基本解决
- ✅ 首次构建时间: 3-5 分钟(视网络情况)

---

## 🔗 相关资源

- [Docker 官方镜像源文档](https://docs.docker.com/registry/recipes/mirror/)
- [阿里云容器镜像服务](https://cr.console.aliyun.com/)
- [DaoCloud 镜像站](https://www.daocloud.io/mirror)

---

## ⚠️ 重要提醒

- 配置镜像源后必须重启 Docker
- 某些镜像源可能会不定期失效
- 建议配置多个镜像源作为备选
- 企业环境可能需要配置内网镜像源
