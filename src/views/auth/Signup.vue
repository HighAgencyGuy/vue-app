<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { registerUser, loginSession } from '../../utils/storage'

const email = ref('')
const pass = ref('')
const error = ref(null)
const router = useRouter()

function handleSubmit(e){
  e.preventDefault()
  error.value = null
  if(!email.value || !pass.value || pass.value.length < 8){
    error.value = 'Provide a valid email and password (min 8 chars).'
    return
  }

  const result = registerUser(email.value, pass.value)
  if(!result.success){
    error.value = result.error
    return
  }

  loginSession({ email: email.value })
  router.push('/dashboard')
}
</script>

<template>
  <div class="auth-card">
    <h2>Create account</h2>
    <form @submit="handleSubmit">
      <label for="signup-email">Email<input id="signup-email" v-model="email" type="email" required /></label>
      <label for="signup-password">Password<input id="signup-password" v-model="pass" type="password" required minlength="8" /></label>
      <div v-if="error" class="inline-error" role="alert">{{ error }}</div>
      <button type="submit" class="btn">Sign up</button>
    </form>
    <p>Already have an account? <router-link to="/auth/login">Login</router-link></p>
  </div>
</template>

<style scoped>
</style>


