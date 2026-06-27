import { defineStore } from 'pinia'

export interface User {
  name: string
  email: string
  password: string 
}

const USERS_KEY = 'shop-co-users'
const SESSION_KEY = 'shop-co-session'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    currentUser: null as Omit<User, 'password'> | null,
    isHydrated: false
  }),

  getters: {
    isAuthenticated: state => state.currentUser !== null
  },

  actions: {
    loadFromStorage() {
      if (typeof window === 'undefined') return
      try {
        const raw = localStorage.getItem(SESSION_KEY)
        if (raw) this.currentUser = JSON.parse(raw)
      } catch {
        this.currentUser = null
      } finally {
        this.isHydrated = true
      }
    },

    getUsers(): User[] {
      try {
        const raw = localStorage.getItem(USERS_KEY)
        return raw ? JSON.parse(raw) : []
      } catch {
        return []
      }
    },

    register(name: string, email: string, password: string) {
      const users = this.getUsers()
      if (users.some(u => u.email === email)) {
        return { success: false, error: 'emailTaken' as const }
      }
      const newUser: User = { name, email, password }
      users.push(newUser)
      localStorage.setItem(USERS_KEY, JSON.stringify(users))
      this.setSession({ name, email })
      return { success: true }
    },

    login(email: string, password: string) {
      const users = this.getUsers()
      const found = users.find(u => u.email === email && u.password === password)
      if (!found) {
        return { success: false, error: 'invalidCredentials' as const }
      }
      this.setSession({ name: found.name, email: found.email })
      return { success: true }
    },

    setSession(user: Omit<User, 'password'>) {
      this.currentUser = user
      localStorage.setItem(SESSION_KEY, JSON.stringify(user))
    },

    logout() {
      this.currentUser = null
      localStorage.removeItem(SESSION_KEY)
    },
    updateName(name: string) {
      if (!this.currentUser) return
      this.currentUser.name = name
      localStorage.setItem(SESSION_KEY, JSON.stringify(this.currentUser))
    
      const users = this.getUsers()
      const user = users.find(u => u.email === this.currentUser!.email)
      if (user) {
        user.name = name
        localStorage.setItem(USERS_KEY, JSON.stringify(users))
      }
    }
  }
})