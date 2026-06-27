export default defineNuxtRouteMiddleware(() => {
  if (import.meta.server) return 

  const auth = useAuthStore()
  const localePath = useLocalePath()

  if (!auth.isAuthenticated) {
    return navigateTo(localePath('/auth/login'))
  }
})