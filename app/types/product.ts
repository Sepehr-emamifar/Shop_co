export interface ColorVariant {
  name: string
  value: string
  class: string
  stock: number
}

export interface Product {
  id: number
  name: string
  image: string
  images?: string[]
  category: 't-shirts' | 'shorts' | 'shirts' | 'hoodie' | 'jeans'
  price: number
  originalPrice?: number
  discount?: number
  colors: ColorVariant[]
  sizes: string[]
  style: 'casual' | 'formal' | 'party' | 'gym'
  rating: number
  reviewCount: number
  salesCount: number
  createdAt: string
  description: string
}

export interface ProductFilters {
  categories: string[]
  price: [number, number]
  colors: string[]
  sizes: string[]
  styles: string[]
}

export type SortOption = 'featured' | 'newest' | 'priceLowHigh' | 'priceHighLow' | 'topRated' | 'popular'
