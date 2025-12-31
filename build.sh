#!/bin/bash

# ========== Docker 构建脚本 ==========
# 使用方法: ./build.sh [tag]

set -e

# 颜色输出
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# 配置
IMAGE_NAME="nextjs-app"
TAG=${1:-latest}
FULL_IMAGE_NAME="${IMAGE_NAME}:${TAG}"

echo -e "${BLUE}========== 开始构建 Docker 镜像 ==========${NC}"
echo -e "${BLUE}镜像名称: ${FULL_IMAGE_NAME}${NC}"
echo ""

# 启用 BuildKit
export DOCKER_BUILDKIT=1
export COMPOSE_DOCKER_CLI_BUILD=1

# 记录开始时间
START_TIME=$(date +%s)

# 构建镜像
echo -e "${BLUE}步骤 1/3: 构建镜像...${NC}"
docker build \
  --build-arg BUILDKIT_INLINE_CACHE=1 \
  --cache-from ${IMAGE_NAME}:latest \
  -t ${FULL_IMAGE_NAME} \
  -f Dockerfile \
  .

# 如果不是 latest 标签,也打上 latest 标签
if [ "$TAG" != "latest" ]; then
  echo -e "${BLUE}步骤 2/3: 添加 latest 标签...${NC}"
  docker tag ${FULL_IMAGE_NAME} ${IMAGE_NAME}:latest
fi

# 清理悬空镜像
echo -e "${BLUE}步骤 3/3: 清理悬空镜像...${NC}"
docker image prune -f

# 计算耗时
END_TIME=$(date +%s)
ELAPSED=$((END_TIME - START_TIME))
MINUTES=$((ELAPSED / 60))
SECONDS=$((ELAPSED % 60))

echo ""
echo -e "${GREEN}========== 构建完成 ==========${NC}"
echo -e "${GREEN}镜像: ${FULL_IMAGE_NAME}${NC}"
echo -e "${GREEN}耗时: ${MINUTES}分${SECONDS}秒${NC}"
echo ""

# 显示镜像信息
echo -e "${BLUE}镜像详情:${NC}"
docker images ${IMAGE_NAME}

echo ""
echo -e "${BLUE}运行命令:${NC}"
echo "  docker run -p 3000:3000 ${FULL_IMAGE_NAME}"
echo "  或"
echo "  docker-compose up -d"
