export default defineNuxtPlugin(() => {
  const orders = useOrdersStore()
  orders.loadFromStorage()
})
