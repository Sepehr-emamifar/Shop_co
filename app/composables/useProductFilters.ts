import type { ProductFilters, SortOption } from '~/types/product'

const arrayParam = (value: unknown): string[] => {
  if (!value) return []
  return Array.isArray(value) ? value.map(String) : String(value).split(',')
}

export const useProductFilters = () => {
  const route = useRoute()
  const router = useRouter()

  const isPending = ref(false)

  const filters = computed<ProductFilters>(() => ({
    categories: arrayParam(route.query.categories),
    colors: arrayParam(route.query.colors),
    sizes: arrayParam(route.query.sizes),
    styles: arrayParam(route.query.style),
    price: [
      route.query.priceMin ? Number(route.query.priceMin) : 0,
      route.query.priceMax ? Number(route.query.priceMax) : 500
    ]
  }))

  const sort = computed<SortOption>(() => (route.query.sort as SortOption) || 'featured')
  const page = computed<number>(() => Number(route.query.page) || 1)

  const updateQuery = (updates: Partial<{
    categories: string[]
    colors: string[]
    sizes: string[]
    styles: string[]
    price: [number, number]
    sort: SortOption
    page: number
  }>) => {
    const query: Record<string, string> = {}
    const next = {
      categories: updates.categories ?? filters.value.categories,
      colors: updates.colors ?? filters.value.colors,
      sizes: updates.sizes ?? filters.value.sizes,
      styles: updates.styles ?? filters.value.styles,
      price: updates.price ?? filters.value.price,
      sort: updates.sort ?? sort.value,
      page: updates.page ?? 1
    }

    if (next.categories.length) query.categories = next.categories.join(',')
    if (next.colors.length) query.colors = next.colors.join(',')
    if (next.sizes.length) query.sizes = next.sizes.join(',')
    if (next.styles.length) query.style = next.styles.join(',')
    if (next.price[0] > 0) query.priceMin = String(next.price[0])
    if (next.price[1] < 500) query.priceMax = String(next.price[1])
    if (next.sort !== 'featured') query.sort = next.sort
    if (next.page > 1) query.page = String(next.page)

    router.push({ path: '/products', query }).then(() => {
      isPending.value = false
    })
  }

  const setFilters = (newFilters: ProductFilters) => {
    isPending.value = true
    updateQuery({ ...newFilters, page: 1 })
  }

  let priceDebounceTimer: ReturnType<typeof setTimeout> | null = null
  const setPriceRange = (range: [number, number]) => {
    isPending.value = true
    if (priceDebounceTimer) clearTimeout(priceDebounceTimer)
    priceDebounceTimer = setTimeout(() => {
      updateQuery({ price: range, page: 1 })
    }, 400)
  }

  const setSort = (newSort: SortOption) => {
    isPending.value = true
    updateQuery({ sort: newSort, page: page.value })
  }

  const setPage = (newPage: number) => {
    isPending.value = true
    updateQuery({ page: newPage })
  }

  const clearFilters = () => {
    isPending.value = true
    updateQuery({
      categories: [],
      colors: [],
      sizes: [],
      styles: [],
      price: [0, 500],
      page: 1
    })
  }

  return {
    filters,
    sort,
    page,
    isPending,
    setFilters,
    setPriceRange,
    setSort,
    setPage,
    clearFilters
  }
}
