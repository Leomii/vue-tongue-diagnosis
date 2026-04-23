<template>
  <div class="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center px-4">
    <div class="max-w-md w-full">
      <!-- Logo/Header -->
      <div class="text-center mb-8">
        <div class="w-20 h-20 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-3xl">
          👅
        </div>
        <h1 class="text-3xl mb-2">中医舌诊助手</h1>
        <p class="text-gray-600">智能分析，科学调理</p>
      </div>

      <!-- Login Form -->
      <div class="bg-white rounded-2xl shadow-xl p-8">
        <h2 class="text-2xl mb-6">登录</h2>

        <form @submit.prevent="handleLogin" class="space-y-4">
          <div>
            <label class="block text-sm mb-2">邮箱</label>
            <input
              v-model="email"
              type="email"
              required
              placeholder="请输入邮箱"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
            />
          </div>

          <div>
            <label class="block text-sm mb-2">密码</label>
            <input
              v-model="password"
              type="password"
              required
              placeholder="请输入密码"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
            />
          </div>

          <div v-if="error" class="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">
            {{ error }}
          </div>

          <button
            type="submit"
            class="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-3 rounded-lg hover:from-emerald-600 hover:to-teal-600 transition-all"
          >
            登录
          </button>
        </form>

        <div class="mt-6 text-center">
          <span class="text-gray-600">还没有账号？</span>
          <router-link to="/register" class="text-emerald-600 hover:text-emerald-700 ml-1">
            立即注册
          </router-link>
        </div>

        <div class="mt-4 p-4 bg-emerald-50 rounded-lg text-sm text-gray-700">
          <p class="mb-1">📌 演示账号</p>
          <p>邮箱：demo@example.com</p>
          <p>密码：任意密码</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '../stores/appStore'

const router = useRouter()
const store = useAppStore()

const email = ref('')
const password = ref('')
const error = ref('')

const handleLogin = () => {
  error.value = ''

  const user = store.login(email.value, password.value)

  if (user) {
    router.push('/dashboard')
  } else {
    error.value = '邮箱或密码错误'
  }
}
</script>
