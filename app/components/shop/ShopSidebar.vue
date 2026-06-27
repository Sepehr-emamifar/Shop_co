<template>
  <div class="h-full flex flex-col dark:bg-linear-to-br dark:from-gray-950 dark:via-gray-900 dark:to-black transition-colors duration-300 rounded-xl overflow-hidden shadow-sm dark:shadow-white/5">
    <div class="shrink-0 flex items-center justify-between p-4 border-b border-black/10 dark:border-white/10">
      <h3 class="font-satoshiBold text-base text-black dark:text-white flex items-center gap-2">
        <UIcon
          name="i-lucide-sliders-horizontal"
          class="size-5"
        />
        {{ t('filterSideBar.filter') }}
      </h3>

      <div class="flex items-center gap-1">
        <UButton
          v-if="hasActiveFilters"
          variant="subtle"
          color="neutral"
          size="xs"
          :label="t('filterSideBar.clearAll')"
          class="text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors duration-200 font-satoshiM cursor-pointer"
          @click="clearAllFilters"
        />

        <UButton
          v-if="closable"
          icon="i-lucide-x"
          variant="ghost"
          color="neutral"
          size="sm"
          aria-label="Close filters"
          class="cursor-pointer text-black dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors duration-200 rounded-full"
          @click="$emit('close')"
        />
      </div>
    </div>

    <div
      v-if="hasActiveFilters"
      class="flex flex-wrap gap-2 px-4 py-3 border-b border-black/10 dark:border-white/10"
    >
      <span
        v-for="chip in activeChips"
        :key="chip.key"
        class="group flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/5 dark:bg-white/10 text-xs font-satoshiM text-black dark:text-white cursor-pointer hover:shadow-md hover:bg-black/10 dark:hover:bg-white/15 transition-all duration-200"
        @click="removeChip(chip)"
      >
        {{ chip.label }}
        <UIcon
          name="i-lucide-x"
          class="size-3.5 transition-transform duration-200 group-hover:rotate-90"
        />
      </span>
    </div>

    <div class="flex-1 overflow-y-auto">
      <UAccordion
        v-model="openAccordions"
        type="multiple"
        :items="accordionItems"
        :ui="{
          item: 'border-b border-black/10 dark:border-white/10',
          trigger: 'px-4 py-3 text-black dark:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-all duration-300 cursor-pointer',
          content: 'px-4 pb-4 pt-2',
          label: 'text-black dark:text-white font-satoshiM text-sm',
          leadingIcon: 'text-gray-600 dark:text-gray-400'
        }"
      >
        <template #categories>
          <ShopFilterCategories
            :model-value="filters.categories"
            :categories="categories"
            @update:model-value="updateGroup('categories', $event)"
          />
        </template>

        <template #price>
          <ShopFilterPrice
            :model-value="filters.price"
            :min="0"
            :max="500"
            :step="10"
            @update:model-value="updatePrice($event)"
          />
        </template>

        <template #colors>
          <ShopFilterColors
            :model-value="filters.colors"
            :colors="colors"
            @update:model-value="updateGroup('colors', $event)"
          />
        </template>

        <template #size>
          <ShopFilterSize
            :model-value="filters.sizes"
            :sizes="sizes"
            @update:model-value="updateGroup('sizes', $event)"
          />
        </template>

        <template #style>
          <ShopFilterStyle
            :model-value="filters.styles"
            :styles="styles"
            @update:model-value="updateGroup('styles', $event)"
          />
        </template>
      </UAccordion>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { AccordionItem } from '@nuxt/ui'

defineProps<{ closable?: boolean }>()
defineEmits<{ close: [] }>()

const { allProducts } = useProducts()
const { filters, setFilters, clearFilters } = useProductFilters()
const { t } = useI18n()

const categoryLabels: Record<string, string> = {
  't-shirts': 'T-shirts',
  'shorts': 'Shorts',
  'shirts': 'Shirts',
  'hoodie': 'Hoodie',
  'jeans': 'Jeans'
}

const openAccordions = ref<string[]>(['categories', 'price', 'colors', 'size', 'style'])

const categories = computed(() => [
  { label: 'T-shirts', value: 't-shirts', count: allProducts.filter(p => p.category === 't-shirts').length },
  { label: 'Shorts', value: 'shorts', count: allProducts.filter(p => p.category === 'shorts').length },
  { label: 'Shirts', value: 'shirts', count: allProducts.filter(p => p.category === 'shirts').length },
  { label: 'Hoodie', value: 'hoodie', count: allProducts.filter(p => p.category === 'hoodie').length },
  { label: 'Jeans', value: 'jeans', count: allProducts.filter(p => p.category === 'jeans').length }
])

const colors = ref([
  { name: 'Green', value: 'green', class: 'bg-green-500' },
  { name: 'Red', value: 'red', class: 'bg-red-500' },
  { name: 'Yellow', value: 'yellow', class: 'bg-yellow-400' },
  { name: 'Orange', value: 'orange', class: 'bg-orange-500' },
  { name: 'Blue', value: 'blue', class: 'bg-blue-500' },
  { name: 'Purple', value: 'purple', class: 'bg-purple-500' },
  { name: 'Pink', value: 'pink', class: 'bg-pink-500' },
  { name: 'White', value: 'white', class: 'bg-white border border-black/10 dark:border-white/10' },
  { name: 'Black', value: 'black', class: 'bg-black' }
])

const sizes = ref([
  { label: 'XXS', value: 'xxs' },
  { label: 'XS', value: 'xs' },
  { label: 'S', value: 's' },
  { label: 'M', value: 'm' },
  { label: 'L', value: 'l' },
  { label: 'XL', value: 'xl' },
  { label: 'XXL', value: 'xxl' },
  { label: '3XL', value: 'xxxl' },
  { label: '4XL', value: 'xxxxl' }
])

const styles = computed(() => [
  { label: t('filterSideBar.styles.casual'), value: 'casual' },
  { label: t('filterSideBar.styles.formal'), value: 'formal' },
  { label: t('filterSideBar.styles.party'), value: 'party' },
  { label: t('filterSideBar.styles.gym'), value: 'gym' }
])

const accordionItems = computed<AccordionItem[]>(() => [
  { label: t('filterSideBar.categories'), value: 'categories', icon: 'i-lucide-folder', slot: 'categories' },
  { label: t('filterSideBar.price'), value: 'price', icon: 'i-lucide-dollar-sign', slot: 'price' },
  { label: t('filterSideBar.colors'), value: 'colors', icon: 'i-lucide-palette', slot: 'colors' },
  { label: t('filterSideBar.size'), value: 'size', icon: 'i-lucide-ruler', slot: 'size' },
  { label: t('filterSideBar.style'), value: 'style', icon: 'i-lucide-sparkles', slot: 'style' }
])

const hasActiveFilters = computed(() => {
  const f = filters.value
  return f.categories.length > 0
    || f.price[0] > 0
    || f.price[1] < 500
    || f.colors.length > 0
    || f.sizes.length > 0
    || f.styles.length > 0
})

interface Chip {
  key: string
  label: string
  group: 'categories' | 'colors' | 'sizes' | 'styles' | 'price'
  value?: string
}

const activeChips = computed<Chip[]>(() => {
  const chips: Chip[] = []
  const f = filters.value

  f.categories.forEach((val) => {
    chips.push({ key: `cat-${val}`, label: categoryLabels[val] || val, group: 'categories', value: val })
  })
  f.colors.forEach((val) => {
    chips.push({ key: `color-${val}`, label: val, group: 'colors', value: val })
  })
  f.sizes.forEach((val) => {
    chips.push({ key: `size-${val}`, label: val.toUpperCase(), group: 'sizes', value: val })
  })
  f.styles.forEach((val) => {
    const style = styles.value.find(s => s.value === val)
    chips.push({ key: `style-${val}`, label: style?.label || val, group: 'styles', value: val })
  })
  if (f.price[0] > 0 || f.price[1] < 500) {
    chips.push({ key: 'price', label: `$${f.price[0]} - $${f.price[1]}`, group: 'price' })
  }

  return chips
})

const updateGroup = (group: 'categories' | 'colors' | 'sizes' | 'styles', value: string[]) => {
  setFilters({ ...filters.value, [group]: value })
}

const updatePrice = (value: number[]) => {
  setFilters({ ...filters.value, price: [value[0] ?? 0, value[1] ?? 500] })
}

const removeChip = (chip: Chip) => {
  if (chip.group === 'price') {
    updatePrice([0, 500])
    return
  }
  const current = filters.value[chip.group] as string[]
  setFilters({ ...filters.value, [chip.group]: current.filter(v => v !== chip.value) })
}

const clearAllFilters = () => {
  clearFilters()
}
</script>
