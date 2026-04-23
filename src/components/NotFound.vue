<template>
  <div class="min-h-screen bg-gray-50 flex items-center justify-center px-4">
    <div class="text-center">
      <div class="text-6xl mb-4">404</div>
      <h1 class="text-2xl mb-4">页面未找到</h1>
      <p class="text-gray-600 mb-6">抱歉，您访问的页面不存在</p>
      <router-link
        to="/dashboard"
        class="inline-block px-6 py-3 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors"
      >
        返回首页
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
</script>
