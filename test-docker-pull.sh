#!/bin/bash

# Linux/macOS Docker 镜像拉取测试脚本

set -e

echo "========================================"
echo "Docker 镜像拉取测试脚本"
echo "========================================"
echo ""

echo "[1/3] 检查 Docker 是否运行..."
if ! docker version &>/dev/null; then
    echo "[错误] Docker 未运行，请先启动 Docker"
    exit 1
fi
echo "[成功] Docker 正在运行"
echo ""

echo "[2/3] 测试拉取小镜像(alpine)..."
echo "正在拉取 alpine:latest ..."
if docker pull alpine:latest; then
    echo "[成功] alpine 镜像拉取成功"
else
    echo "[失败] 拉取 alpine 失败，请检查网络配置"
    echo ""
    echo "解决方案:"
    echo "1. 配置 Docker 镜像源（参考 Docker网络问题解决.md）"
    echo "2. 检查网络连接"
    exit 1
fi
echo ""

echo "[3/3] 测试拉取 Node.js 镜像..."
echo "正在拉取 node:20-alpine ..."
if docker pull node:20-alpine; then
    echo "[成功] node:20-alpine 镜像拉取成功"
else
    echo "[失败] 拉取 node:20-alpine 失败"
    echo ""
    echo "正在尝试从备用镜像源拉取..."
    if docker pull docker.m.daocloud.io/library/node:20-alpine; then
        echo "[成功] 从备用源拉取成功，正在重新打标签..."
        docker tag docker.m.daocloud.io/library/node:20-alpine node:20-alpine
    else
        echo "[失败] 所有镜像源均失败，请手动配置镜像源"
        exit 1
    fi
fi
echo ""

echo "========================================"
echo "所有镜像拉取成功！"
echo "========================================"
echo ""
echo "现在可以构建 Next.js 项目:"
echo "  docker build -t nextjs-app ."
echo ""
