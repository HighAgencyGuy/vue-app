<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { loginSession, validateUser } from '../../utils/storage'

const email = ref('')
const pass = ref('')
const error = ref(null)
const route = useRoute()
const router = useRouter()
const from = route.query.from || '/dashboard'

function handleSubmit(e){
  e.preventDefault()
  error.value = null
  if(!email.value || !pass.value){
    error.value = 'Email and password required.'
    return
  }

  const user = validateUser(email.value, pass.value)
  if(user){
    loginSession({ email: email.value })
    router.replace(from)
  } else {
    error.value = 'Invalid email or password. Please check your credentials.'
  }
}
</script>

<template>
  <div class="auth-card">
    <h2>Login</h2>
    <form @submit="handleSubmit">
      <label for="login-email">Email<input id="login-email" v-model="email" type="email" required /></label>
      <label for="login-password">Password<input id="login-password" v-model="pass" type="password" required /></label>
      <div v-if="error" class="inline-error" role="alert">{{ error }}</div>
      <button type="submit" class="btn">Login</button>
    </form>
    <p>Don&apos;t have an account? <router-link to="/auth/signup">Sign up</router-link></p>
  </div>
</template>

<style scoped>
</style>


