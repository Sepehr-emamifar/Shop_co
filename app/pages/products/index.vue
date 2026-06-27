<template>
  <BaseContainer class="py-6">
    <ClientOnly>
      <UiBreadCrumb class="mb-6" />
    </ClientOnly>

    <div class="grid grid-cols-12 gap-6">
      <!-- Sidebar - Desktop -->
      <aside class="hidden lg:block lg:col-span-3 h-fit top-4">
        <div class="border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden">
          <ShopSidebar />
        </div>
      </aside>

      <!-- Main Content -->
      <main class="col-span-12 lg:col-span-9">
        <!-- Title + count + sort -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div class="flex flex-col sm:flex-row sm:items-end gap-2">
            <h1 class="font-integralCf text-2xl lg:text-3xl text-black dark:text-white">
              {{ t('common.products') }}
            </h1>
            <p class="text-sm text-gray-500 dark:text-gray-400 mt-1 font-satoshiR">
              {{ t('filterSideBar.showing', { count: filteredCount, total: totalCount }) }}
            </p>
          </div>

          <div class="flex items-center gap-2">
            <!-- Mobile Filter Button -->
            <USlideover
              v-model:open="mobileFilterOpen"
              :side="locale === 'fa' ? 'right' : 'left'"
            >
              <UButton
                icon="i-lucide-sliders-vertical"
                color="neutral"
                variant="outline"
                class="lg:hidden cursor-pointer rounded-full border-black/15 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/10 transition-colors duration-200"
              />
              <template #content>
                <ShopSidebar
                  closable
                  @close="mobileFilterOpen = false"
                />
              </template>
            </USlideover>

            <!-- Sort -->
            <USelect
              :model-value="sort"
              :items="sortItems"
              size="lg"
              class="min-w-44"
              color="neutral"
              :ui="{ base: 'rounded-full bg-card-bg dark:bg-gray-800/60 border border-black/10 dark:border-white/10 text-black dark:text-white font-satoshiM cursor-pointer transition-all duration-200' }"
              @update:model-value="setSort($event as SortOption)"
            />
          </div>
        </div>

        <!-- Skeleton -->
        <UiProductsSkeleton v-if="isPending" />

        <!-- Empty -->
        <UiProductsEmptyState
          v-else-if="filteredProducts.length == 0"
          @clear="clearFilters"
        />

        <!-- Products -->
        <template v-else>
          <div class="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            <UiCard
              v-for="product in filteredProducts"
              :key="product.id"
              :product="product"
            />
          </div>

          <div class="sm:hidden flex flex-col gap-3 mb-8">
            <div
              v-for="product in filteredProducts"
              :key="product.id"
              class="flex gap-3 bg-card-bg dark:bg-gray-800/50 rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-md dark:hover:shadow-white/5 transition-shadow duration-200"
              @click="navigateTo(localePath(`/products/${product.id}`))"
            >
              <NuxtImg
                :src="product.image"
                :alt="product.name"
                class="w-28 h-28 object-cover shrink-0"
                format="webp"
                loading="lazy"
              />
              <div class="flex flex-col justify-center py-2 pr-2 gap-1">
                <h3 class="font-satoshiB text-sm text-black dark:text-white line-clamp-2">
                  {{ product.name }}
                </h3>
                <span class="text-xs text-gray-400 dark:text-gray-500 font-satoshiR">{{ product.rating }} ⭐</span>
                <div class="flex items-center gap-2">
                  <span class="font-satoshiB text-base text-black dark:text-white">${{ product.price }}</span>
                  <span
                    v-if="product.originalPrice"
                    class="text-sm text-gray-400 line-through font-satoshiR"
                  >${{ product.originalPrice }}</span>
                </div>
              </div>
            </div>
          </div>
        </template>

        <!-- Pagination -->
        <div
          v-if="!isPending && filteredProducts.length > 0"
          class="mt-8"
        >
          <ShopPagination
            :model-value="page"
            :total="filteredCount"
            :items-per-page="12"
            @update:model-value="setPage"
          />
        </div>
      </main>
    </div>
  </BaseContainer>
</template>

<script setup lang="ts">
import type { SortOption } from '~/types/product'

const { t, locale } = useI18n()
const { filterAndSort, paginate, allProducts } = useProducts()
const { filters, sort, page, isPending, setSort, setPage, clearFilters } = useProductFilters()
const localePath = useLocalePath()

const mobileFilterOpen = ref(false)
const filtered = computed(() => filterAndSort(filters.value, sort.value))
const filteredProducts = computed(() => paginate(filtered.value, page.value))
const filteredCount = computed(() => filtered.value.length)
const totalCount = computed(() => allProducts.length)

const sortItems = [
  { label: t('filterSideBar.sortOptions.featured'), value: 'featured' },
  { label: t('filterSideBar.sortOptions.newest'), value: 'newest' },
  { label: t('filterSideBar.sortOptions.popular'), value: 'popular' },
  { label: t('filterSideBar.sortOptions.priceLowHigh'), value: 'priceLowHigh' },
  { label: t('filterSideBar.sortOptions.priceHighLow'), value: 'priceHighLow' },
  { label: t('filterSideBar.sortOptions.topRated'), value: 'topRated' }
]

useHead({
  title: t('common.products'),
  meta: [{ name: 'description', content: 'Browse our collection of products' }]
})
</script>
