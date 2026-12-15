import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { profile, siteMeta } from '../data/profile'
import { prefersReducedMotion } from '../utils/scroll'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: {
      title: siteMeta.title,
      description: siteMeta.description,
    },
  },
  {
    path: '/resume',
    name: 'resume',
    component: () => import('../views/ResumeView.vue'),
    meta: {
      title: `简历 · ${profile.name}`,
      description: `${profile.name}的个人简历，${profile.role}，${profile.roleEn}。`,
    },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('../views/NotFoundView.vue'),
    meta: {
      title: `页面走丢了 · ${profile.name}`,
      description: '你访问的页面不存在。',
    },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) {
      return {
        el: to.hash,
        top: 96,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      }
    }
    return { top: 0 }
  },
})

router.afterEach((to) => {
  document.title = to.meta.title || siteMeta.title

  const description = document.querySelector('meta[name="description"]')
  if (description) {
    description.setAttribute('content', to.meta.description || siteMeta.description)
  }
})

export default router
