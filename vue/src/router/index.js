import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Tentang from '../views/Tentang.vue'
import Kontak from '../views/Kontak.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/tentang', component: Tentang },
  { path: '/kontak', component: Kontak },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
