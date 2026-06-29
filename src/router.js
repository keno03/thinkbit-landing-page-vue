import { createRouter, createWebHistory } from 'vue-router'
import HomePage from './pages/HomePage.vue'
import OurCompany from './pages/OurCompany.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomePage,
  },
  {
    path: '/company',
    name: 'company',
    component: OurCompany,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to) {
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    return { top: 0 }
  },
})

export default router
