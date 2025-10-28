<script setup>
import { useRouter } from 'vue-router'
import { isAuthenticated, logoutSession } from '../utils/storage'

const router = useRouter()
const auth = isAuthenticated()

function handleLogout(){
  logoutSession()
  router.push('/auth/login')
}
</script>

<template>
  <header class="site-header">
    <div class="container-inner">
      <div class="brand"><router-link to="/">TheHaegency</router-link></div>
      <nav class="nav">
        <router-link to="/">Home</router-link>
        <template v-if="auth">
          <router-link to="/dashboard">Dashboard</router-link>
          <router-link to="/tickets">Tickets</router-link>
          <button class="btn ghost small" @click="handleLogout">Logout</button>
        </template>
        <template v-else>
          <router-link to="/auth/login">Login</router-link>
        </template>
      </nav>
    </div>
  </header>
</template>

<style scoped>
</style>


