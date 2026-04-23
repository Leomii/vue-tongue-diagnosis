import { createRouter, createWebHistory } from 'vue-router'
import { useAppStore } from '../stores/appStore'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'login',
      component: () => import('../components/Login.vue')
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('../components/Register.vue')
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: () => import('../components/Dashboard.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/profile',
      name: 'profile',
      component: () => import('../components/Profile.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/capture',
      name: 'capture',
      component: () => import('../components/Capture.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/analysis/:id',
      name: 'analysis',
      component: () => import('../components/Analysis.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/results/:id',
      name: 'results',
      component: () => import('../components/Results.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/history',
      name: 'history',
      component: () => import('../components/History.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/hospital-tasks',
      name: 'hospital-tasks',
      component: () => import('../components/HospitalTasks.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/advice/:id',
      name: 'advice',
      component: () => import('../components/ConstitutionAdvice.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../components/NotFound.vue')
    }
  ]
})

// Navigation guard
router.beforeEach((to, from, next) => {
  const store = useAppStore()

  if (to.meta.requiresAuth && !store.currentUser) {
    next({ name: 'login' })
  } else if ((to.name === 'login' || to.name === 'register') && store.currentUser) {
    next({ name: 'dashboard' })
  } else {
    next()
  }
})

export default router
