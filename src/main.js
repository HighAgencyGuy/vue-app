import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import './style.css'
import App from './App.vue'

import Landing from './views/Landing.vue'
import Login from './views/auth/Login.vue'
import Signup from './views/auth/Signup.vue'
import Dashboard from './views/Dashboard.vue'
import Tickets from './views/tickets/Index.vue'
import { isAuthenticated } from './utils/storage'

const routes = [
  { path: '/', component: Landing },
  { path: '/auth/login', component: Login },
  { path: '/auth/signup', component: Signup },
  { path: '/dashboard', component: Dashboard, meta: { requiresAuth: true } },
  { path: '/tickets', component: Tickets, meta: { requiresAuth: true } },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

const router = createRouter({ history: createWebHistory(), routes })

router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth && !isAuthenticated()) {
    next({ path: '/auth/login', query: { from: to.fullPath } })
  } else {
    next()
  }
})

createApp(App).use(router).mount('#app')
