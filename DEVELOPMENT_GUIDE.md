# Vue舌诊应用开发指南

## 项目状态

### ✅ 已完成
- 项目基础结构
- Package.json配置
- TypeScript类型定义
- Pinia状态管理（appStore）
- Vue Router路由配置
- 核心组件：
  - Login.vue（登录页）
  - Register.vue（注册页）
  - Dashboard.vue（仪表板）
  - NotFound.vue（404页面）
- App.vue根组件
- main.ts入口文件
- Tailwind CSS配置

### 📝 待开发组件

需要从React版本转换的组件：

1. **Profile.vue** - 个人档案页面
2. **Capture.vue** - 舌象拍摄页面
3. **Analysis.vue** - 分析进度页面
4. **Results.vue** - 结果展示页面
5. **History.vue** - 历史记录页面
6. **HospitalTasks.vue** - 医院任务中心
7. **ConstitutionAdvice.vue** - 体质调理建议页面

## 快速开始

### 1. 安装依赖

```bash
cd vue-tongue-diagnosis
pnpm install
```

### 2. 运行开发服务器

```bash
pnpm dev
```

### 3. 访问应用

打开浏览器访问 `http://localhost:5173`

## 组件开发示例

### Profile.vue 完整示例

```vue
<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <div class="bg-white shadow-sm">
      <div class="max-w-2xl mx-auto px-4 py-4 flex items-center gap-4">
        <router-link to="/dashboard" class="text-gray-600 hover:text-gray-900">
          <ArrowLeft :size="24" />
        </router-link>
        <h1 class="text-xl">个人档案</h1>
      </div>
    </div>

    <div class="max-w-2xl mx-auto px-4 py-6">
      <!-- User Avatar -->
      <div class="bg-white rounded-2xl shadow-sm p-6 mb-6">
        <div class="flex items-center gap-4 mb-6">
          <div class="w-20 h-20 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center text-white text-2xl">
            <User :size="32" />
          </div>
          <div>
            <h2 class="text-2xl">{{ user?.name }}</h2>
            <p class="text-gray-600">{{ user?.email }}</p>
          </div>
        </div>

        <!-- User Info Form -->
        <form @submit.prevent="handleSubmit" class="space-y-4">
          <div>
            <label class="block text-sm mb-2">姓名</label>
            <input
              v-model="form.name"
              type="text"
              required
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>

          <div>
            <label class="block text-sm mb-2">年龄</label>
            <input
              v-model.number="form.age"
              type="number"
              required
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>

          <div>
            <label class="block text-sm mb-2">性别</label>
            <select
              v-model="form.gender"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
            >
              <option value="男">男</option>
              <option value="女">女</option>
              <option value="其他">其他</option>
            </select>
          </div>

          <button
            type="submit"
            class="w-full bg-emerald-500 text-white py-3 rounded-lg hover:bg-emerald-600 transition-colors"
          >
            保存修改
          </button>
        </form>
      </div>

      <!-- Constitution History -->
      <div v-if="user?.constitutionHistory && user.constitutionHistory.length > 0" class="bg-white rounded-2xl shadow-sm p-6">
        <h3 class="text-lg mb-4">体质历史</h3>
        <div class="space-y-2">
          <div
            v-for="(constitution, index) in user.constitutionHistory"
            :key="index"
            class="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
          >
            <div
              class="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm"
              :style="{ backgroundColor: getConstitutionColor(constitution) }"
            >
              {{ constitution.slice(0, 2) }}
            </div>
            <span>{{ constitution }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft, User } from 'lucide-vue-next'
import { useAppStore } from '../stores/appStore'
import { CONSTITUTION_TYPES } from '../types'

const store = useAppStore()
const router = useRouter()

const user = ref(store.currentUser)

const form = reactive({
  name: user.value?.name || '',
  age: user.value?.age || 25,
  gender: user.value?.gender || '男'
})

const getConstitutionColor = (type: string) => {
  return CONSTITUTION_TYPES[type as keyof typeof CONSTITUTION_TYPES]?.color || '#10b981'
}

const handleSubmit = () => {
  if (user.value) {
    const updated = store.updateUser(user.value.id, {
      name: form.name,
      age: form.age,
      gender: form.gender as '男' | '女' | '其他'
    })
    
    if (updated) {
      user.value = updated
      alert('保存成功！')
    }
  }
}

onMounted(() => {
  if (!store.currentUser) {
    router.push('/')
  }
})
</script>
```

## 开发步骤

### 第一步：准备环境

1. 确保已安装 Node.js 18+ 和 pnpm
2. 克隆或下载项目到本地
3. 安装依赖：`pnpm install`

### 第二步：了解项目结构

```
src/
├── components/       # Vue组件（需要继续开发）
├── stores/          # Pinia状态管理（已完成）
├── router/          # 路由配置（已完成）
├── types/           # TypeScript类型（已完成）
├── assets/          # 静态资源
├── App.vue          # 根组件（已完成）
└── main.ts          # 入口文件（已完成）
```

### 第三步：转换React组件到Vue

#### 转换清单

对于每个组件，按以下步骤转换：

1. **复制HTML结构**
   - React的JSX → Vue的template
   - className → class
   - {variable} → {{ variable }}
   - {condition && <div>} → v-if="condition"
   - {array.map()} → v-for

2. **转换状态管理**
   - useState → ref/reactive
   - useEffect → onMounted/watch
   - useMemo → computed

3. **转换事件处理**
   - onClick → @click
   - onChange → @change
   - onSubmit → @submit.prevent

4. **导入调整**
   - lucide-react → lucide-vue-next
   - react-router → vue-router
   - store导入改用Pinia

### 第四步：测试组件

在开发每个组件后：
1. 在浏览器中测试功能
2. 检查路由跳转是否正常
3. 验证状态管理是否正确
4. 测试表单提交和数据更新

## React到Vue语法对照表

| 功能 | React | Vue |
|------|-------|-----|
| 状态 | `const [x, setX] = useState(0)` | `const x = ref(0)` |
| 双向绑定 | `value={x} onChange={e => setX(e.target.value)}` | `v-model="x"` |
| 条件渲染 | `{show && <div>}` | `<div v-if="show">` |
| 列表渲染 | `{list.map(item => <div key={item.id}>)}` | `<div v-for="item in list" :key="item.id">` |
| 计算值 | `useMemo(() => x * 2, [x])` | `computed(() => x.value * 2)` |
| 副作用 | `useEffect(() => {}, [])` | `onMounted(() => {})` |
| 路由跳转 | `navigate('/path')` | `router.push('/path')` |
| 链接 | `<Link to="/path">` | `<router-link to="/path">` |
| Store | `store.method()` | `store.method()` |

## 常见问题

### Q: 为什么ref需要.value？
A: Vue 3的响应式系统通过ref包装基本类型，在script中需要用.value访问，但在template中自动解包。

### Q: 如何处理图片上传？
A: 使用`<input type="file" @change="handleFileChange">`，在handleFileChange中通过`event.target.files[0]`获取文件。

### Q: Recharts在Vue中怎么用？
A: Recharts是React专用。推荐使用：
- Chart.js + vue-chartjs
- Apache ECharts
- 或者用简单的SVG自己绘制

### Q: 如何显示Toast通知？
A: 安装vue-sonner：
```bash
pnpm add vue-sonner
```

## 下一步

1. 先测试现有的Login、Register、Dashboard是否正常
2. 参考React版本，逐个转换剩余组件
3. 重点关注：
   - HospitalTasks.vue（医院任务中心）
   - ConstitutionAdvice.vue（调理建议）
   - Results.vue（结果展示）

## 参考资源

- [Vue 3 官方文档](https://vuejs.org/)
- [Pinia 文档](https://pinia.vuejs.org/)
- [Vue Router 文档](https://router.vuejs.org/)
- [Tailwind CSS 文档](https://tailwindcss.com/)
- [Lucide Vue Icons](https://lucide.dev/guide/packages/lucide-vue-next)

## 获取帮助

如遇到问题，可以：
1. 查看React版本的实现逻辑
2. 参考本文档的示例代码
3. 查阅Vue官方文档
4. 使用Vue DevTools调试

祝开发顺利！🎉
