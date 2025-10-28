<script setup>
import { ref, watchEffect } from 'vue'
import { validateTicket, allowedStatus } from '../../utils/validators'

const props = defineProps({
  initial: { type: Object, default: null }
})
const emit = defineEmits(['submit','cancel'])

const title = ref(props.initial?.title || '')
const description = ref(props.initial?.description || '')
const status = ref(props.initial?.status || 'open')
const errors = ref({})

function submit(e){
  e.preventDefault()
  const err = validateTicket({ title: title.value, status: status.value, description: description.value })
  errors.value = err
  if(Object.keys(err).length === 0){
    const payload = { id: props.initial?.id || Date.now(), title: title.value.trim(), description: description.value.trim(), status: status.value, priority: 'normal' }
    emit('submit', payload)
  }
}
</script>

<template>
  <div class="card form-card">
    <h3>{{ props.initial ? 'Edit Ticket' : 'New Ticket' }}</h3>
    <form @submit="submit">
      <label for="ticket-title">Title
        <input id="ticket-title" v-model="title" :aria-invalid="errors.title ? 'true' : 'false'" />
        <div v-if="errors.title" class="inline-error" role="alert">{{ errors.title }}</div>
      </label>

      <label for="ticket-status">Status
        <select id="ticket-status" v-model="status" :aria-invalid="errors.status ? 'true' : 'false'">
          <option v-for="s in allowedStatus" :key="s" :value="s">{{ s }}</option>
        </select>
        <div v-if="errors.status" class="inline-error" role="alert">{{ errors.status }}</div>
      </label>

      <label for="ticket-description">Description
        <textarea id="ticket-description" v-model="description" :aria-invalid="errors.description ? 'true' : 'false'" />
        <div v-if="errors.description" class="inline-error" role="alert">{{ errors.description }}</div>
      </label>

      <div class="form-actions">
        <button type="submit" class="btn">{{ props.initial ? 'Save' : 'Create' }}</button>
        <button type="button" class="btn ghost" @click="$emit('cancel')">Cancel</button>
      </div>
    </form>
  </div>
</template>

<style scoped>
</style>


