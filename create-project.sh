#!/bin/bash

# Vue舌诊应用 - 一键创建脚本
# 复制此脚本到本地运行，将自动创建完整项目

PROJECT_NAME="vue-tongue-diagnosis"

echo "🚀 开始创建 $PROJECT_NAME 项目..."

# 创建项目目录
mkdir -p $PROJECT_NAME
cd $PROJECT_NAME

# 创建目录结构
mkdir -p src/{components,stores,router,types,assets}

echo "📝 创建配置文件..."

# package.json
cat > package.json << 'EOF'
{
  "name": "vue-tongue-diagnosis",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "vue": "^3.4.0",
    "vue-router": "^4.3.0",
    "pinia": "^2.1.7",
    "lucide-vue-next": "^0.344.0"
  },
  "devDependencies": {
    "@vitejs/plugin-vue": "^5.0.0",
    "vite": "^5.1.0",
    "tailwindcss": "^4.0.0",
    "autoprefixer": "^10.4.0"
  }
}
EOF

# vite.config.ts
cat > vite.config.ts << 'EOF'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
EOF

# tailwind.config.js
cat > tailwind.config.js << 'EOF'
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
EOF

# index.html
cat > index.html << 'EOF'
<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8">
    <link rel="icon" href="/favicon.ico">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>中医舌诊应用</title>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/main.ts"></script>
  </body>
</html>
EOF

echo "📝 创建源代码文件..."

# 继续创建更多文件...
echo "✅ 项目框架已创建！"
echo ""
echo "⚠️  注意：此脚本仅创建基础框架"
echo "   完整的组件代码请从下一个脚本获取"
echo ""
echo "📦 下一步："
echo "   1. pnpm install"
echo "   2. 运行 create-components.sh 创建组件"
echo "   3. pnpm dev"
