import { products } from '~/data/product'
import type { ProductFilters, SortOption } from '~/types/product'

export const useProducts = () => {
  const ITEMS_PER_PAGE = 12

  const filterAndSort = (filters: ProductFilters, sort: SortOption) => {
    let result = [...products]

    if (filters.categories.length > 0)
      result = result.filter(p => filters.categories.includes(p.category))

    result = result.filter(p => p.price >= filters.price[0] && p.price <= filters.price[1])

    if (filters.colors.length > 0)
      result = result.filter(p => p.colors.some(c => filters.colors.includes(c.value)))

    if (filters.sizes.length > 0)
      result = result.filter(p => p.sizes.some(s => filters.sizes.includes(s)))

    if (filters.styles.length > 0)
      result = result.filter(p => filters.styles.includes(p.style))

    switch (sort) {
      case 'newest':
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        break
      case 'priceLowHigh':
        result.sort((a, b) => a.price - b.price)
        break
      case 'priceHighLow':
        result.sort((a, b) => b.price - a.price)
        break
      case 'topRated':
        result.sort((a, b) => b.rating - a.rating)
        break
      case 'popular':
        result.sort((a, b) => b.salesCount - a.salesCount)
        break
    }

    return result
  }

  const paginate = (items: ReturnType<typeof filterAndSort>, page: number) => {
    const start = (page - 1) * ITEMS_PER_PAGE
    return items.slice(start, start + ITEMS_PER_PAGE)
  }

  const getById = (id: number) => {
    return products.find(p => p.id === id) ?? null
  }

  const getNewArrivals = (limit = 4) => {
    return [...products]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, limit)
  }

  const getTopSelling = (limit = 4) => {
    return [...products]
      .sort((a, b) => b.salesCount - a.salesCount)
      .slice(0, limit)
  }

  const getTotalPages = (filteredCount: number) => {
    return Math.ceil(filteredCount / ITEMS_PER_PAGE)
  }
  const search = (query: string, limit = 6) => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return products
      .filter(p => p.name.toLowerCase().includes(q))
      .slice(0, limit)
  }

  return {
    allProducts: products,
    filterAndSort,
    paginate,
    getById,
    getNewArrivals,
    getTopSelling,
    getTotalPages,
    search,
    ITEMS_PER_PAGE
  }
}
