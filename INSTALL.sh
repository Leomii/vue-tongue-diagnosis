#!/bin/bash

# Vue舌诊应用 - 本地安装脚本
# 使用方法：bash INSTALL.sh

echo "🚀 开始创建Vue舌诊应用项目..."

# 创建项目目录结构
mkdir -p src/{components,stores,router,types,assets}

# 复制所有文件（此脚本需要在项目目录中运行）
echo "📁 项目结构已创建"

# 安装依赖
echo "📦 安装依赖..."
pnpm install

echo "✅ 安装完成！"
echo ""
echo "🎯 下一步："
echo "  pnpm dev          # 启动开发服务器"
echo "  pnpm build        # 构建生产版本"
echo ""
echo "📚 查看文档："
echo "  START_HERE.md           # 开始文档"
echo "  DEVELOPMENT_GUIDE.md    # 开发指南"
echo ""
echo "🌐 访问地址："
echo "  http://localhost:5173"
