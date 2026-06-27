import { defineStore } from 'pinia'
import type { Product } from '~/types/product'

export interface CartItem {
  productId: number
  name: string
  image: string
  price: number
  color: string
  colorLabel: string
  size: string
  quantity: number
}

const itemKey = (productId: number, color: string, size: string) =>
  `${productId}-${color}-${size}`

const STORAGE_KEY = 'shop-co-cart'

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [] as CartItem[],
    isHydrated: false
  }),

  getters: {
    totalQuantity: state => state.items.reduce((sum, item) => sum + item.quantity, 0),

    totalPrice: state => state.items.reduce((sum, item) => sum + item.price * item.quantity, 0),


    quantityInCartForColor: (state) => (productId: number, color: string) =>
      state.items
        .filter(item => item.productId === productId && item.color === color)
        .reduce((sum, item) => sum + item.quantity, 0)
  },

  actions: {
    loadFromStorage() {
      if (typeof window === 'undefined') return
      try {
        const raw = localStorage.getItem(STORAGE_KEY)
        if (raw) this.items = JSON.parse(raw)
      } catch {
        this.items = []
      } finally {
        this.isHydrated = true
      }
    },

    saveToStorage() {
      if (typeof window === 'undefined') return
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items))
    },

    addItem(product: Product, color: string, colorLabel: string, size: string, quantity: number) {
      const key = itemKey(product.id, color, size)
      const existing = this.items.find(item => itemKey(item.productId, item.color, item.size) === key)

      if (existing) {
        existing.quantity += quantity
      } else {
        this.items.push({
          productId: product.id,
          name: product.name,
          image: product.image,
          price: product.price,
          color,
          colorLabel,
          size,
          quantity
        })
      }
      this.saveToStorage()
    },

    removeItem(productId: number, color: string, size: string) {
      const key = itemKey(productId, color, size)
      this.items = this.items.filter(item => itemKey(item.productId, item.color, item.size) !== key)
      this.saveToStorage()
    },

    updateQuantity(productId: number, color: string, size: string, quantity: number) {
      const key = itemKey(productId, color, size)
      const item = this.items.find(i => itemKey(i.productId, i.color, i.size) === key)
      if (item) item.quantity = quantity
      this.saveToStorage()
    },

    clearCart() {
      this.items = []
      this.saveToStorage()
    }
  }
})