import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { User, TongueAnalysis } from '../types'

export const useAppStore = defineStore('app', () => {
  // State
  const currentUser = ref<User | null>(null)
  const users = ref<Map<string, User>>(new Map())
  const analyses = ref<Map<string, TongueAnalysis>>(new Map())

  // Initialize demo data
  const initDemoData = () => {
    const demoUser: User = {
      id: 'user-1',
      name: '张三',
      email: 'demo@example.com',
      age: 28,
      gender: '男',
      constitutionHistory: ['气虚质', '平和质'],
    }
    users.value.set(demoUser.id, demoUser)

    const demoAnalyses: TongueAnalysis[] = [
      {
        id: 'analysis-1',
        userId: 'user-1',
        imageUrl: '',
        date: '2026-03-15',
        constitutionType: '气虚质',
        confidence: 0.85,
        tongueColor: '淡红',
        coatingColor: '薄白',
        tongueShape: '齿痕舌',
        status: 'completed',
        feedback: 'useful',
      },
      {
        id: 'analysis-2',
        userId: 'user-1',
        imageUrl: '',
        date: '2026-04-01',
        constitutionType: '平和质',
        confidence: 0.92,
        tongueColor: '淡红',
        coatingColor: '薄白',
        tongueShape: '正常',
        status: 'completed',
      },
    ]

    demoAnalyses.forEach(analysis => analyses.value.set(analysis.id, analysis))
  }

  // Initialize on store creation
  initDemoData()

  // Actions
  const login = (email: string, password: string): User | null => {
    const user = Array.from(users.value.values()).find(u => u.email === email)
    if (user) {
      currentUser.value = user
      return user
    }
    return null
  }

  const register = (userData: Omit<User, 'id' | 'constitutionHistory'>): User => {
    const newUser: User = {
      ...userData,
      id: `user-${Date.now()}`,
      constitutionHistory: [],
    }
    users.value.set(newUser.id, newUser)
    currentUser.value = newUser
    return newUser
  }

  const updateUser = (userId: string, updates: Partial<User>): User | null => {
    const user = users.value.get(userId)
    if (user) {
      const updatedUser = { ...user, ...updates }
      users.value.set(userId, updatedUser)
      if (currentUser.value?.id === userId) {
        currentUser.value = updatedUser
      }
      return updatedUser
    }
    return null
  }

  const createAnalysis = (userId: string, imageUrl: string): TongueAnalysis => {
    const analysis: TongueAnalysis = {
      id: `analysis-${Date.now()}`,
      userId,
      imageUrl,
      date: new Date().toISOString().split('T')[0],
      constitutionType: '',
      confidence: 0,
      tongueColor: '',
      coatingColor: '',
      tongueShape: '',
      status: 'pending',
    }
    analyses.value.set(analysis.id, analysis)
    return analysis
  }

  const getAnalysis = (id: string): TongueAnalysis | null => {
    return analyses.value.get(id) || null
  }

  const updateAnalysis = (id: string, updates: Partial<TongueAnalysis>): TongueAnalysis | null => {
    const analysis = analyses.value.get(id)
    if (analysis) {
      const updated = { ...analysis, ...updates }
      analyses.value.set(id, updated)
      return updated
    }
    return null
  }

  const getUserAnalyses = (userId: string): TongueAnalysis[] => {
    return Array.from(analyses.value.values())
      .filter(a => a.userId === userId)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  }

  const getAllAnalyses = (): TongueAnalysis[] => {
    return Array.from(analyses.value.values())
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  }

  const logout = (): void => {
    currentUser.value = null
  }

  return {
    currentUser,
    users,
    analyses,
    login,
    register,
    updateUser,
    createAnalysis,
    getAnalysis,
    updateAnalysis,
    getUserAnalyses,
    getAllAnalyses,
    logout
  }
})
