import { nextTick } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import ExperienceDetailView from '@/views/ExperienceDetailView.vue'
import ProjectDetailView from '@/views/ProjectDetailView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },
  {
    path: '/projects/:slug',
    name: 'project-detail',
    component: ProjectDetailView,
  },
  {
    path: '/experiences/:slug',
    name: 'experience-detail',
    component: ExperienceDetailView,
  },
]

const waitForTarget = async (target, timeoutMs = 400) => {
  await nextTick()
  const started = Date.now()

  while (Date.now() - started < timeoutMs) {
    if (document.querySelector(target)) {
      return true
    }
    await new Promise((resolve) => requestAnimationFrame(resolve))
  }

  return false
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  async scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) {
      await nextTick()
      return savedPosition
    }

    if (to.hash) {
      const found = await waitForTarget(to.hash)
      if (found) {
        return {
          el: to.hash,
          top: 72,
          behavior: 'auto',
        }
      }
    }

    return { top: 0 }
  },
})

export default router
