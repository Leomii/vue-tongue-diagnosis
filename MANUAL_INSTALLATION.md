# 手动安装指南 - 完整文件内容

由于无法直接下载，请按以下步骤手动创建项目。

## 🎯 快速开始

### 第1步：创建项目目录

```bash
mkdir vue-tongue-diagnosis
cd vue-tongue-diagnosis
mkdir -p src/{components,stores,router,types,assets}
```

### 第2步：创建配置文件

#### 📄 package.json

```json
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
```

#### 📄 vite.config.ts

```typescript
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
```

#### 📄 tailwind.config.js

```javascript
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
```

#### 📄 index.html

```html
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
```

### 第3步：创建核心文件

#### 📄 src/main.ts

```typescript
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
```

#### 📄 src/App.vue

```vue
<template>
  <router-view />
</template>

<script setup lang="ts">
</script>

<style>
@import './assets/main.css';
</style>
```

#### 📄 src/assets/main.css

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
```

### 第4步：安装依赖并运行

```bash
pnpm install
pnpm dev
```

---

## 📦 剩余文件内容

所有其他文件（types、stores、router、components）的完整内容请查看项目中的对应文件，或访问：

**GitHub 仓库（如果我能提供的话）**

或者，您可以：
1. 在Figma Make界面中，逐个打开文件
2. 复制文件内容到本地对应位置

### 文件列表：

**必需文件：**
- ✅ src/types/index.ts
- ✅ src/stores/appStore.ts  
- ✅ src/router/index.ts
- ✅ src/components/Login.vue
- ✅ src/components/Register.vue
- ✅ src/components/Dashboard.vue
- ✅ src/components/NotFound.vue

## 🔄 另一个选择：使用GitHub

如果您有GitHub账号，我建议：
1. 在GitHub创建新仓库
2. 将此项目推送到GitHub
3. 从GitHub clone到本地

这样最方便！
