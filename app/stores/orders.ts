import { defineStore } from 'pinia'
import type { Order } from '~/types/order'
import type { CartItem } from './cart'

const STORAGE_KEY = 'shop-co-orders'

export const useOrdersStore = defineStore('orders', {
  state: () => ({
    orders: [] as Order[],
    isHydrated: false
  }),

  getters: {
    quantityOrderedForColor: state => (productId: number, color: string) =>
      state.orders
        .flatMap(o => o.items)
        .filter(item => item.productId === productId && item.color === color)
        .reduce((sum, item) => sum + item.quantity, 0)
  },

  actions: {
    loadFromStorage() {
      if (typeof window === 'undefined') return
      try {
        const raw = localStorage.getItem(STORAGE_KEY)
        if (raw) this.orders = JSON.parse(raw)
      } catch {
        this.orders = []
      } finally {
        this.isHydrated = true
      }
    },

    saveToStorage() {
      if (typeof window === 'undefined') return
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.orders))
    },

    placeOrder(items: CartItem[], total: number, addressId: string) {
      const order: Order = {
        id: crypto.randomUUID(),
        items,
        total,
        addressId,
        createdAt: new Date().toISOString()
      }
      this.orders.unshift(order)
      this.saveToStorage()
    }
  }
})
