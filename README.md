# 中医舌诊应用 - Vue版本

这是一个基于Vue 3 + TypeScript + Tailwind CSS开发的中医舌诊智能分析应用。

## 功能模块

### 用户端功能
1. **身份管理**
   - 用户注册/登录
   - 个人档案管理（年龄、性别、既往体质）

2. **舌象采集**
   - 拍照指导（光线、伸舌姿势）
   - 调用相机拍摄
   - 图片预览与重拍

3. **智能分析**
   - 提交图片进行分析
   - 实时显示分析进度

4. **结果展示**
   - 显示体质类型（9种传统中医体质）
   - 置信度展示
   - 关键舌象特征（舌色、苔色、舌形）

5. **报告管理**
   - 历史记录查看
   - 趋势对比（体质变化可视化）

6. **反馈机制**
   - 结果反馈（有用/无用）
   - 在线医师咨询选项

### 医院端功能
7. **医院任务中心**
   - 任务统计仪表板
   - 任务状态管理（待处理/审核中/已完成）
   - 患者信息展示
   - 优先级管理

8. **体质调理建议**
   - 个性化调理方案
   - 饮食宜忌指导
   - 运动养生建议
   - 起居作息规划
   - 情志调理方法
   - 穴位保健指导
   - 中药调理推荐

## 技术栈

- **框架**: Vue 3 (Composition API)
- **语言**: TypeScript
- **路由**: Vue Router 4
- **状态管理**: Pinia
- **样式**: Tailwind CSS v4
- **图标**: Lucide Vue Next
- **图表**: Recharts
- **动画**: Motion
- **构建工具**: Vite

## 项目结构

```
vue-tongue-diagnosis/
├── src/
│   ├── components/          # Vue组件
│   │   ├── Login.vue       # 登录页
│   │   ├── Register.vue    # 注册页
│   │   ├── Dashboard.vue   # 仪表板
│   │   ├── Profile.vue     # 个人档案
│   │   ├── Capture.vue     # 舌象采集
│   │   ├── Analysis.vue    # 分析页面
│   │   ├── Results.vue     # 结果展示
│   │   ├── History.vue     # 历史记录
│   │   ├── HospitalTasks.vue        # 医院任务中心
│   │   ├── ConstitutionAdvice.vue   # 体质调理建议
│   │   └── NotFound.vue    # 404页面
│   ├── stores/             # Pinia状态管理
│   │   └── appStore.ts
│   ├── router/             # 路由配置
│   │   └── index.ts
│   ├── types/              # TypeScript类型定义
│   │   └── index.ts
│   ├── assets/             # 静态资源
│   ├── App.vue             # 根组件
│   └── main.ts             # 入口文件
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

## 安装运行

```bash
# 安装依赖
npm install

# 或使用 pnpm
pnpm install

# 开发模式运行
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

## 演示账号

- 邮箱: demo@example.com
- 密码: 任意密码（演示环境）

## 9种中医体质类型

1. **平和质** - 阴阳气血调和
2. **气虚质** - 元气不足，疲乏无力
3. **阳虚质** - 畏寒怕冷，手足不温
4. **阴虚质** - 口燥咽干，手足心热
5. **痰湿质** - 体形肥胖，腹部肥满
6. **湿热质** - 面部油光，口苦口干
7. **血瘀质** - 肤色晦暗，易现瘀斑
8. **气郁质** - 情绪低落，忧郁脆弱
9. **特禀质** - 易过敏，适应能力差

## 页面路由

- `/` - 登录页
- `/register` - 注册页
- `/dashboard` - 仪表板（需登录）
- `/profile` - 个人档案（需登录）
- `/capture` - 舌象采集（需登录）
- `/analysis/:id` - 分析页面（需登录）
- `/results/:id` - 结果展示（需登录）
- `/history` - 历史记录（需登录）
- `/hospital-tasks` - 医院任务中心（需登录）
- `/advice/:id` - 体质调理建议（需登录）

## 开发说明

本项目使用模拟数据进行演示，所有用户数据和分析结果存储在浏览器内存中。实际部署时需要：

1. 集成真实的后端API
2. 接入舌象AI分析服务
3. 实现用户认证系统
4. 配置数据库存储
5. 添加图片上传服务

## 注意事项

- 本应用仅供演示和开发参考
- 医疗相关功能需要专业医师审核
- 实际部署需要相关医疗资质
- AI分析结果仅供参考，不能替代专业诊断
