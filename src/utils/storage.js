export const SESSION_KEY = 'ticketapp_session'
export const USERS_KEY = 'ticketapp_users_v1'
export const TICKETS_KEY = 'ticketapp_tickets_v1'

export function getCurrentUser(){
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    if(!raw) return null
    const session = JSON.parse(raw)
    return session.user
  } catch {
    return null
  }
}

export function isAuthenticated(){
  return Boolean(localStorage.getItem(SESSION_KEY))
}

export function registerUser(email, password){
  let users = getAllUsers()
  const existingUser = users.find(u => u.email === email)
  if(existingUser){
    return { success: false, error: 'This email is already registered. Please login instead.' }
  }
  users = [...users, { email, password }]
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
  return { success: true }
}

export function validateUser(email, password){
  const users = getAllUsers()
  const user = users.find(u => u.email === email && u.password === password)
  return user
}

export function getAllUsers(){
  try {
    const raw = localStorage.getItem(USERS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function loginSession(user){
  localStorage.setItem(SESSION_KEY, JSON.stringify({ user, token: 'fake-jwt-token', ts: Date.now() }))
}

export function logoutSession(){
  localStorage.removeItem(SESSION_KEY)
}

export function getTickets(){
  const user = getCurrentUser()
  if(!user) return []
  try {
    const raw = localStorage.getItem(TICKETS_KEY)
    const allTickets = raw ? JSON.parse(raw) : []
    return allTickets.filter(t => t.userEmail === user.email)
  } catch {
    return []
  }
}

export function saveTickets(list){
  const user = getCurrentUser()
  if(!user) return
  try {
    const raw = localStorage.getItem(TICKETS_KEY)
    const allTickets = raw ? JSON.parse(raw) : []
    const otherTickets = allTickets.filter(t => t.userEmail !== user.email)
    const userTickets = list.map(t => ({ ...t, userEmail: user.email }))
    localStorage.setItem(TICKETS_KEY, JSON.stringify([...otherTickets, ...userTickets]))
  } catch {
    return
  }
}


