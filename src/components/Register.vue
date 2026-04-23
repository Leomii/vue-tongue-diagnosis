<template>
  <div class="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center px-4 py-8">
    <div class="max-w-md w-full">
      <div class="bg-white rounded-2xl shadow-xl p-8">
        <div class="flex items-center gap-3 mb-6">
          <router-link to="/" class="text-gray-600 hover:text-gray-900">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
            </svg>
          </router-link>
          <h2 class="text-2xl">注册账号</h2>
        </div>

        <form @submit.prevent="handleRegister" class="space-y-4">
          <div>
            <label class="block text-sm mb-2">姓名</label>
            <input
              v-model="form.name"
              type="text"
              required
              placeholder="请输入姓名"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
            />
          </div>

          <div>
            <label class="block text-sm mb-2">邮箱</label>
            <input
              v-model="form.email"
              type="email"
              required
              placeholder="请输入邮箱"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
            />
          </div>

          <div>
            <label class="block text-sm mb-2">密码</label>
            <input
              v-model="form.password"
              type="password"
              required
              placeholder="请输入密码"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
            />
          </div>

          <div>
            <label class="block text-sm mb-2">年龄</label>
            <input
              v-model.number="form.age"
              type="number"
              required
              min="1"
              max="120"
              placeholder="请输入年龄"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
            />
          </div>

          <div>
            <label class="block text-sm mb-2">性别</label>
            <div class="grid grid-cols-3 gap-3">
              <button
                v-for="gender in ['男', '女', '其他']"
                :key="gender"
                type="button"
                @click="form.gender = gender as '男' | '女' | '其他'"
                :class="[
                  'py-3 rounded-lg border transition-colors',
                  form.gender === gender
                    ? 'bg-emerald-500 text-white border-emerald-500'
                    : 'border-gray-300 hover:border-emerald-500'
                ]"
              >
                {{ gender }}
              </button>
            </div>
          </div>

          <button
            type="submit"
            class="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-3 rounded-lg hover:from-emerald-600 hover:to-teal-600 transition-all"
          >
            注册
          </button>
        </form>

        <div class="mt-6 text-center">
          <span class="text-gray-600">已有账号？</span>
          <router-link to="/" class="text-emerald-600 hover:text-emerald-700 ml-1">
            立即登录
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '../stores/appStore'

const router = useRouter()
const store = useAppStore()

const form = reactive({
  name: '',
  email: '',
  password: '',
  age: 25,
  gender: '男' as '男' | '女' | '其他'
})

const handleRegister = () => {
  store.register({
    name: form.name,
    email: form.email,
    age: form.age,
    gender: form.gender
  })

  router.push('/dashboard')
}
</script>
