import type { CartItem } from '~/stores/cart'

export interface Order {
  id: string
  items: CartItem[]
  total: number
  addressId: string
  createdAt: string
}
