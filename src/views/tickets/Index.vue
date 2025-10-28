<script setup>
import { ref, onMounted, watch } from 'vue'
import { getTickets, saveTickets } from '../../utils/storage'
import TicketForm from './TicketForm.vue'

function statusColor(status){
  if(status==='open') return 'tag green'
  if(status==='in_progress') return 'tag amber'
  return 'tag gray'
}

const tickets = ref([])
const editing = ref(null)
const showForm = ref(false)
const toast = ref(null)

onMounted(()=>{
  tickets.value = getTickets()
})

watch(toast, (val) => {
  if(val){
    const timer = setTimeout(()=>{ toast.value = null }, 3000)
    return () => clearTimeout(timer)
  }
})

function createTicket(ticket){
  const newList = [...tickets.value, { ...ticket, id: Date.now() }]
  saveTickets(newList)
  tickets.value = newList
  toast.value = 'Ticket created.'
}

function updateTicket(updated){
  const newList = tickets.value.map(t => t.id === updated.id ? updated : t)
  saveTickets(newList)
  tickets.value = newList
  toast.value = 'Ticket updated.'
}

function removeTicket(id){
  if(!confirm('Delete this ticket?')) return
  const newList = tickets.value.filter(t => t.id !== id)
  saveTickets(newList)
  tickets.value = newList
  toast.value = 'Ticket deleted.'
}
</script>

<template>
  <div>
    <div class="dash-header">
      <h2>Tickets</h2>
      <div>
        <button class="btn" @click="()=>{ editing=null; showForm=true }">New Ticket</button>
      </div>
    </div>

    <TicketForm
      v-if="showForm"
      :initial="editing"
      @cancel="()=>showForm=false"
      @submit="data => { editing ? updateTicket(data) : createTicket(data); showForm=false }"
    />

    <div class="grid cols-3">
      <div v-if="tickets.length===0" class="card">No tickets yet.</div>
      <div v-for="t in tickets" :key="t.id" class="card ticket-card">
        <div class="ticket-top">
          <h3>{{ t.title }}</h3>
          <span :class="statusColor(t.status)">{{ t.status.replace('_',' ') }}</span>
        </div>
        <p class="muted">{{ t.description }}</p>
        <div class="card-actions">
          <button class="btn small" @click="()=>{ editing=t; showForm=true }">Edit</button>
          <button class="btn small ghost" @click="()=>removeTicket(t.id)">Delete</button>
        </div>
      </div>
    </div>

    <div v-if="toast" class="toast" role="status" aria-live="polite">{{ toast }}</div>
  </div>
</template>

<style scoped>
</style>


