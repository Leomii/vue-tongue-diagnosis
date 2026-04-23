# Vue组件清单

## 已创建的核心组件

### ✅ 身份认证
- `Login.vue` - 登录页面
- `Register.vue` - 注册页面

### ✅ 主界面
- `Dashboard.vue` - 仪表板/首页

### 📝 需要创建的组件

以下组件需要根据React版本转换，核心结构已提供，主要包括：

1. **Profile.vue** - 个人档案管理
2. **Capture.vue** - 舌象拍摄采集
3. **Analysis.vue** - 分析进度页面
4. **Results.vue** - 分析结果展示
5. **History.vue** - 历史记录列表
6. **HospitalTasks.vue** - 医院任务中心
7. **ConstitutionAdvice.vue** - 体质调理建议
8. **NotFound.vue** - 404页面

## Vue组件转换要点

### 从React到Vue的关键差异

#### 1. 组件结构
```vue
<!-- Vue单文件组件 -->
<template>
  <!-- HTML模板 -->
</template>

<script setup lang="ts">
// Composition API
import { ref, computed, onMounted } from 'vue'
</script>

<style scoped>
/* 组件样式 */
</style>
```

#### 2. 状态管理
```typescript
// React
const [state, setState] = useState(initialValue)

// Vue
const state = ref(initialValue)
// 使用: state.value
```

#### 3. 计算属性
```typescript
// React
const computed = useMemo(() => calculation, [deps])

// Vue
const computed = computed(() => calculation)
```

#### 4. 生命周期
```typescript
// React
useEffect(() => {
  // 代码
}, [])

// Vue
onMounted(() => {
  // 代码
})
```

#### 5. 路由
```vue
<!-- React -->
<Link to="/path">文本</Link>
const navigate = useNavigate()
navigate('/path')

<!-- Vue -->
<router-link to="/path">文本</router-link>
const router = useRouter()
router.push('/path')
```

#### 6. Store使用
```typescript
// React (本地store)
import { store } from '../store'
store.getCurrentUser()

// Vue (Pinia)
import { useAppStore } from '../stores/appStore'
const store = useAppStore()
store.currentUser
```

## 组件模板示例

### Profile.vue 模板
```vue
<template>
  <div class="min-h-screen bg-gray-50">
    <!-- 内容 -->
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '../stores/appStore'

const store = useAppStore()
const router = useRouter()

// 响应式数据
const user = ref(store.currentUser)

// 方法
const handleSubmit = () => {
  // 逻辑
}

// 生命周期
onMounted(() => {
  if (!store.currentUser) {
    router.push('/')
  }
})
</script>
```

## 需要安装的额外包

```bash
# 如果需要Toast通知
pnpm add vue-sonner

# 如果需要表单验证
pnpm add vee-validate @vee-validate/yup yup
```

## 开发建议

1. **先运行基础项目**
   - 确保Login、Register、Dashboard正常工作
   - 测试路由跳转和状态管理

2. **逐个转换组件**
   - 参考React版本的逻辑
   - 使用Vue的响应式系统替换useState
   - 用Composition API组织代码

3. **样式保持一致**
   - 直接复用Tailwind类名
   - 保持相同的视觉设计

4. **调整图标导入**
   ```typescript
   // React
   import { Camera } from 'lucide-react'
   
   // Vue
   import { Camera } from 'lucide-vue-next'
   ```

5. **处理图表库**
   - Recharts主要用于React
   - 考虑使用 Chart.js + vue-chartjs
   - 或者使用 Apache ECharts
