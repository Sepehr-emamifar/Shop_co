export default defineNuxtPlugin(() => {
  const addresses = useAddressesStore()
  addresses.loadFromStorage()
})
