import { defineStore } from 'pinia'
import type { Address } from '~/types/address'

const STORAGE_KEY = 'shop-co-addresses'

export const useAddressesStore = defineStore('addresses', {
  state: () => ({
    addresses: [] as Address[],
    isHydrated: false
  }),

  actions: {
    loadFromStorage() {
      if (typeof window === 'undefined') return
      try {
        const raw = localStorage.getItem(STORAGE_KEY)
        if (raw) this.addresses = JSON.parse(raw)
      } catch {
        this.addresses = []
      } finally {
        this.isHydrated = true
      }
    },

    saveToStorage() {
      if (typeof window === 'undefined') return
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.addresses))
    },

    addAddress(title: string, fullName: string, city: string, details: string) {
      this.addresses.push({ id: crypto.randomUUID(), title, fullName, city, details })
      this.saveToStorage()
    },

    removeAddress(id: string) {
      this.addresses = this.addresses.filter(a => a.id !== id)
      this.saveToStorage()
    }
  }
})
