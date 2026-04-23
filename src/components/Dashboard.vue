<template>
  <div class="min-h-screen pb-20">
    <!-- Header -->
    <div class="bg-white shadow-sm">
      <div class="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
        <h1 class="text-xl">中医舌诊助手</h1>
        <button
          @click="handleLogout"
          class="flex items-center gap-2 text-gray-600 hover:text-gray-900"
        >
          <LogOut :size="20" />
          <span>退出</span>
        </button>
      </div>
    </div>

    <div class="max-w-4xl mx-auto px-4 py-6 space-y-6">
      <!-- Welcome Card -->
      <div class="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl p-6 text-white">
        <h2 class="text-2xl mb-2">你好，{{ user?.name }}！</h2>
        <p class="opacity-90">欢迎回来，开始今天的健康检测</p>
      </div>

      <!-- Recent Analysis -->
      <div v-if="recentAnalysis && recentAnalysis.status === 'completed'" class="bg-white rounded-2xl shadow-sm p-6">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg">最近检测结果</h3>
          <span class="text-sm text-gray-500">{{ recentAnalysis.date }}</span>
        </div>
        <div class="flex items-center gap-4">
          <div 
            class="w-16 h-16 rounded-full flex items-center justify-center text-white text-xl"
            :style="{ backgroundColor: getConstitutionColor(recentAnalysis.constitutionType) }"
          >
            {{ recentAnalysis.constitutionType.slice(0, 2) }}
          </div>
          <div class="flex-1">
            <p class="text-xl mb-1">{{ recentAnalysis.constitutionType }}</p>
            <p class="text-sm text-gray-600">
              置信度：{{ (recentAnalysis.confidence * 100).toFixed(0) }}%
            </p>
          </div>
          <router-link
            :to="`/results/${recentAnalysis.id}`"
            class="px-4 py-2 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100"
          >
            查看详情
          </router-link>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="grid grid-cols-2 gap-4">
        <router-link
          to="/capture"
          class="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow"
        >
          <div class="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
            <Camera :size="24" class="text-emerald-600" />
          </div>
          <h3 class="mb-2">开始检测</h3>
          <p class="text-sm text-gray-600">拍摄舌象，智能分析</p>
        </router-link>

        <router-link
          to="/history"
          class="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow"
        >
          <div class="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
            <History :size="24" class="text-blue-600" />
          </div>
          <h3 class="mb-2">历史记录</h3>
          <p class="text-sm text-gray-600">查看过往报告</p>
        </router-link>

        <router-link
          to="/profile"
          class="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow"
        >
          <div class="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
            <User :size="24" class="text-purple-600" />
          </div>
          <h3 class="mb-2">个人档案</h3>
          <p class="text-sm text-gray-600">管理个人信息</p>
        </router-link>

        <router-link
          to="/hospital-tasks"
          class="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow"
        >
          <div class="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center mb-4">
            <Briefcase :size="24" class="text-cyan-600" />
          </div>
          <h3 class="mb-2">医院任务</h3>
          <p class="text-sm text-gray-600">管理舌诊分析任务</p>
        </router-link>

        <div class="bg-white rounded-2xl shadow-sm p-6">
          <div class="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mb-4">
            <TrendingUp :size="24" class="text-orange-600" />
          </div>
          <h3 class="mb-2">体质趋势</h3>
          <p class="text-sm text-gray-600">
            {{ user?.constitutionHistory && user.constitutionHistory.length > 0
              ? `记录${user.constitutionHistory.length}次检测`
              : '暂无数据' }}
          </p>
        </div>
      </div>

      <!-- Tips -->
      <div class="bg-emerald-50 rounded-2xl p-6">
        <h3 class="mb-3">📌 检测小贴士</h3>
        <ul class="space-y-2 text-sm text-gray-700">
          <li>• 建议在早晨起床后、刷牙前进行检测</li>
          <li>• 选择光线充足的环境</li>
          <li>• 自然伸舌，保持放松</li>
          <li>• 定期检测，跟踪体质变化</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { Camera, User, History as HistoryIcon, LogOut, TrendingUp, Briefcase } from 'lucide-vue-next'
import { useAppStore } from '../stores/appStore'
import { CONSTITUTION_TYPES } from '../types'
import type { User as UserType, TongueAnalysis } from '../types'

const router = useRouter()
const store = useAppStore()

const user = ref<UserType | null>(null)
const recentAnalysis = ref<TongueAnalysis | null>(null)

const getConstitutionColor = (type: string) => {
  return CONSTITUTION_TYPES[type as keyof typeof CONSTITUTION_TYPES]?.color || '#10b981'
}

const handleLogout = () => {
  store.logout()
  router.push('/')
}

onMounted(() => {
  user.value = store.currentUser

  if (user.value) {
    const analyses = store.getUserAnalyses(user.value.id)
    if (analyses.length > 0) {
      recentAnalysis.value = analyses[0]
    }
  }
})
</script>
