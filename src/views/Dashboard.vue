<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { getTickets, logoutSession, getCurrentUser } from '../utils/storage'

const router = useRouter()
const list = getTickets()
const user = getCurrentUser()
const total = list.length
const open = list.filter(t=>t.status==='open').length
const inProgress = list.filter(t=>t.status==='in_progress').length
const closed = list.filter(t=>t.status==='closed').length

function handleLogout(){
  logoutSession()
  router.push('/auth/login')
}
</script>

<template>
  <div>
    <div class="dash-header">
      <div>
        <h2>Dashboard</h2>
        <p v-if="user" class="muted" style="margin:0;margin-top:4px">Welcome, {{ user.email }}</p>
      </div>
      <div>
        <button class="btn" @click="()=>router.push('/tickets')">Manage Tickets</button>
        <button class="btn ghost" @click="handleLogout">Logout</button>
      </div>
    </div>

    <div class="card-row">
      <div class="card"> <h3>Total</h3> <div class="stat">{{ total }}</div></div>
      <div class="card"> <h3>Open</h3> <div class="stat green">{{ open }}</div></div>
      <div class="card"> <h3>In Progress</h3> <div class="stat" style="color:var(--amber)">{{ inProgress }}</div></div>
      <div class="card"> <h3>Closed</h3> <div class="stat gray">{{ closed }}</div></div>
    </div>
  </div>
</template>

<style scoped>
</style>


