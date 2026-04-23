# 本地环境搭建指南

## 方式一：下载压缩包（最简单）

### 1. 下载文件
在文件管理器中找到：
```
/workspaces/default/code/vue-tongue-diagnosis.tar.gz
```
右键下载到本地。

### 2. 解压文件
```bash
# Linux/Mac
tar -xzf vue-tongue-diagnosis.tar.gz

# Windows
# 使用7-Zip或WinRAR解压
```

### 3. 安装依赖
```bash
cd vue-tongue-diagnosis
pnpm install
# 或 npm install
```

### 4. 运行项目
```bash
pnpm dev
# 或 npm run dev
```

## 方式二：手动创建项目（推荐学习）

### 步骤1：创建Vue项目

```bash
# 使用Vite创建Vue项目
pnpm create vite vue-tongue-diagnosis --template vue-ts
cd vue-tongue-diagnosis
```

### 步骤2：安装依赖

```bash
pnpm add vue-router pinia lucide-vue-next
pnpm add -D tailwindcss autoprefixer
```

### 步骤3：复制项目文件

从压缩包或文件管理器中复制以下文件到对应位置：

#### 配置文件（根目录）
- `package.json`
- `vite.config.js`
- `tailwind.config.js`
- `index.html`

#### 源代码文件（src/）
- `main.ts`
- `App.vue`
- `assets/main.css`

#### 类型定义
- `src/types/index.ts`

#### 状态管理
- `src/stores/appStore.ts`

#### 路由配置
- `src/router/index.ts`

#### Vue组件
- `src/components/Login.vue`
- `src/components/Register.vue`
- `src/components/Dashboard.vue`
- `src/components/NotFound.vue`

#### 文档文件
- `README.md`
- `START_HERE.md`
- `DEVELOPMENT_GUIDE.md`
- `QUICK_START.md`
- `PROJECT_SUMMARY.md`
- `COMPONENTS_LIST.md`

### 步骤4：安装并运行

```bash
pnpm install
pnpm dev
```

## 方式三：直接复制整个目录

如果您可以访问文件系统：

```bash
# 复制整个项目目录到本地
cp -r /workspaces/default/code/vue-tongue-diagnosis ~/my-projects/

# 进入目录
cd ~/my-projects/vue-tongue-diagnosis

# 安装依赖
pnpm install

# 运行
pnpm dev
```

## 本地环境要求

### 必需软件
- Node.js 18+ 
- pnpm (推荐) 或 npm

### 安装pnpm（如果没有）
```bash
npm install -g pnpm
```

## 验证安装

运行成功后，您应该看到：

```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

打开浏览器访问 http://localhost:5173

## 项目文件清单

### 核心文件（必需）
```
vue-tongue-diagnosis/
├── package.json              # 依赖配置
├── vite.config.js           # Vite配置  
├── tailwind.config.js       # Tailwind配置
├── index.html               # HTML入口
├── src/
│   ├── main.ts              # 应用入口
│   ├── App.vue              # 根组件
│   ├── assets/
│   │   └── main.css         # 样式文件
│   ├── types/
│   │   └── index.ts         # 类型定义
│   ├── stores/
│   │   └── appStore.ts      # Pinia状态管理
│   ├── router/
│   │   └── index.ts         # 路由配置
│   └── components/
│       ├── Login.vue        # 登录组件
│       ├── Register.vue     # 注册组件
│       ├── Dashboard.vue    # 仪表板
│       └── NotFound.vue     # 404页面
```

### 文档文件（可选但推荐）
```
├── README.md                 # 项目说明
├── START_HERE.md            # 开始文档
├── DEVELOPMENT_GUIDE.md     # 开发指南（含完整示例）
├── QUICK_START.md           # 快速开始
├── PROJECT_SUMMARY.md       # 项目总结
├── COMPONENTS_LIST.md       # 组件清单
└── LOCAL_SETUP.md           # 本文件
```

## 常见问题

### Q: pnpm: command not found
A: 运行 `npm install -g pnpm` 安装pnpm

### Q: 端口5173被占用
A: 修改package.json中的dev脚本：
```json
"dev": "vite --port 3000"
```

### Q: Tailwind样式不生效
A: 确保已复制 `tailwind.config.js` 和 `src/assets/main.css`

### Q: 路由跳转404
A: 确保已正确复制 `src/router/index.ts` 文件

## 下一步

项目运行成功后：

1. 查看 **START_HERE.md** 了解项目概况
2. 阅读 **DEVELOPMENT_GUIDE.md** 开始开发
3. 参考 **Profile.vue完整示例**（在DEVELOPMENT_GUIDE.md中）
4. 开发剩余的7个组件

## 获取帮助

- 查看项目文档（所有.md文件）
- 参考React原型：原环境的 `/workspaces/default/code/src/app/components/`
- Vue官方文档：https://vuejs.org/

祝您开发顺利！🚀
