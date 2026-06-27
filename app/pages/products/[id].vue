<template>
  <BaseContainer class="py-6">
    <ClientOnly>
      <UiBreadCrumb class="mb-6" />
    </ClientOnly>

    <div
      v-if="product"
      class="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12"
    >
      <!-- Gallery -->
      <div class="flex flex-col gap-4">
        <div class="relative rounded-3xl overflow-hidden bg-card-bg dark:bg-gray-800/50 aspect-square">
          <NuxtImg
            :src="product.image"
            :alt="product.name"
            class="w-full h-full object-cover object-center"
            format="webp"
          />
          <div
            v-if="product.discount"
            class="absolute top-4 end-4 font-satoshiM text-sm px-3 py-1.5 rounded-full bg-red-500 text-white shadow-md"
          >
            -{{ product.discount }}%
          </div>
        </div>
      </div>

      <!-- Info -->
      <div class="flex flex-col">
        <h1 class="font-integralCf text-2xl lg:text-3xl text-black dark:text-white mb-2">
          {{ product.name }}
        </h1>

        <!-- Rating -->
        <div class="flex items-center gap-2 mb-4">
          <div class="flex items-center gap-0.5">
            <svg
              v-for="star in 5"
              :key="star"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              :class="[
                'size-4',
                star <= Math.floor(product.rating)
                  ? 'fill-yellow-400 stroke-yellow-400'
                  : 'fill-none stroke-gray-300 dark:stroke-gray-600'
              ]"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          </div>
          <span class="font-satoshiR text-sm text-gray-600 dark:text-gray-400">
            {{ product.rating }}/5 · {{ product.reviewCount }} {{ t('productDetail.reviews') }}
          </span>
        </div>

        <!-- Price -->
        <div class="flex items-center gap-3 mb-6">
          <span class="font-satoshiB text-3xl text-black dark:text-white">${{ product.price }}</span>
          <span
            v-if="product.originalPrice"
            class="font-satoshiR text-xl text-gray-400 dark:text-gray-500 line-through"
          >
            ${{ product.originalPrice }}
          </span>
        </div>

        <!-- Description -->
        <p class="font-satoshiR text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
          {{ product.description }}
        </p>

        <USeparator class="mb-6" />

        <!-- Colors -->
        <div class="mb-6">
          <h3 class="font-satoshiM text-sm text-black dark:text-white mb-3">
            {{ t('productDetail.selectColor') }}
            <span
              v-if="selectedColor"
              class="text-gray-500 dark:text-gray-400 font-satoshiR"
            >— {{ selectedColor.name }}</span>
          </h3>
          <div class="flex items-center gap-3">
            <button
              v-for="color in product.colors"
              :key="color.value"
              type="button"
              :disabled="color.stock === 0"
              :title="color.stock === 0 ? t('productDetail.outOfStock') : color.name"
              :class="[
                'relative size-9 rounded-full transition-transform duration-200 cursor-pointer',
                color.class,
                selectedColor?.value === color.value ? 'scale-110' : 'hover:scale-105',
                color.stock === 0 && 'opacity-30 cursor-not-allowed grayscale'
              ]"
              @click="!color.stock ? null : (selectedColor = color)"
            >
              <UIcon
                v-if="selectedColor?.value === color.value"
                name="i-lucide-check"
                :class="[
                  'absolute inset-0 m-auto size-4',
                  color.value === 'white' || color.value === 'yellow' ? 'text-black' : 'text-white'
                ]"
              />
              <span
                v-if="selectedColor?.value === color.value"
                :class="[
                  'absolute inset-0 rounded-full ring-2 ring-offset-2',
                  color.value === 'white' ? 'ring-gray-400' : 'ring-black dark:ring-white'
                ]"
              />
            </button>
          </div>
        </div>

        <!-- Sizes -->
        <div class="mb-6">
          <h3 class="font-satoshiM text-sm text-black dark:text-white mb-3">
            {{ t('productDetail.selectSize') }}
          </h3>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="size in product.sizes"
              :key="size"
              type="button"
              :class="[
                'px-4 py-2 rounded-full text-sm font-satoshiM border transition-all duration-200 cursor-pointer',
                selectedSize === size
                  ? 'bg-black text-white dark:bg-white dark:text-black border-transparent'
                  : 'bg-transparent text-black dark:text-white border-black/15 dark:border-white/15 hover:border-black/40 dark:hover:border-white/40'
              ]"
              @click="selectedSize = size"
            >
              {{ size.toUpperCase() }}
            </button>
          </div>
        </div>

        <!-- Validation message -->
        <p
          v-if="showValidation"
          class="text-sm text-red-500 mb-3"
        >
          {{ t('productDetail.selectColorAndSize') }}
        </p>

        <!-- Stock info -->
        <p
          v-if="selectedColor && remainingStock > 0"
          class="text-xs text-gray-500 dark:text-gray-400 mb-4"
        >
          {{ t('productDetail.inStockCount', { count: remainingStock }) }}
        </p>
        <p
          v-else-if="selectedColor && remainingStock === 0"
          class="text-xs text-red-500 mb-4"
        >
          {{ t('productDetail.outOfStock') }}
        </p>

        <!-- Quantity + Add to cart -->
        <div class="flex items-center gap-4">
          <div class="flex items-center border border-black/15 dark:border-white/15 rounded-full">
            <button
              type="button"
              class="size-10 flex items-center justify-center text-black dark:text-white cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
              :disabled="!selectedColor || quantity <= 1"
              @click="quantity--"
            >
              <UIcon
                name="i-lucide-minus"
                class="size-4"
              />
            </button>
            <span class="w-10 text-center font-satoshiM text-black dark:text-white">{{ quantity }}</span>
            <button
              type="button"
              class="size-10 flex items-center justify-center text-black dark:text-white cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
              :disabled="!selectedColor || quantity >= remainingStock"
              @click="quantity++"
            >
              <UIcon
                name="i-lucide-plus"
                class="size-4"
              />
            </button>
          </div>

          <UButton
            :label="justAdded ? t('productDetail.added') : t('productDetail.addToCart')"
            :icon="justAdded ? 'i-lucide-check' : 'i-lucide-shopping-cart'"
            size="xl"
            :color="justAdded ? 'success' : 'neutral'"
            class="flex-1 justify-center rounded-full font-satoshiM bg-black text-white dark:bg-white dark:text-black hover:opacity-90 transition-all duration-300 cursor-pointer"
            @click="handleAddToCart"
          />
        </div>
      </div>
    </div>

    <!-- Not found -->
    <div
      v-else
      class="py-24 text-center"
    >
      <p class="font-satoshiM text-lg text-black dark:text-white">
        {{ t('productDetail.notFound') }}
      </p>
      <UButton
        :label="t('common.viewAll')"
        :to="localePath('/products')"
        class="mt-4"
        color="neutral"
      />
    </div>

    <!-- Related products -->
    <div
      v-if="relatedProducts.length"
      class="mt-16"
    >
      <h2 class="font-integralCf text-2xl lg:text-3xl text-black dark:text-white mb-8">
        {{ t('productDetail.relatedProducts') }}
      </h2>
      <div class="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
        <UiCard
          v-for="related in relatedProducts"
          :key="related.id"
          :product="related"
        />
      </div>
    </div>
  </BaseContainer>
</template>

<script setup lang="ts">
import type { ColorVariant } from '~/types/product'

const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const { getById, allProducts } = useProducts()
const cart = useCartStore()
const orders = useOrdersStore()

const productId = computed(() => Number(route.params.id))
const product = computed(() => getById(productId.value))

const selectedColor = ref<ColorVariant | null>(null)
const selectedSize = ref<string | null>(null)
const quantity = ref(1)
const showValidation = ref(false)
const justAdded = ref(false)

const remainingStock = computed(() => {
  if (!product.value || !selectedColor.value) return 0
  const inCart = cart.quantityInCartForColor(product.value.id, selectedColor.value.value)
  const ordered = orders.quantityOrderedForColor(product.value.id, selectedColor.value.value)
  return Math.max(selectedColor.value.stock - inCart - ordered, 0)
})

watch(selectedColor, () => {
  quantity.value = 1
})

watch(productId, () => {
  selectedColor.value = null
  selectedSize.value = null
  quantity.value = 1
  showValidation.value = false
  justAdded.value = false
})

const relatedProducts = computed(() => {
  if (!product.value) return []
  return allProducts
    .filter(p => p.id !== product.value!.id && p.category === product.value!.category)
    .slice(0, 4)
})

const handleAddToCart = () => {
  if (!selectedColor.value || !selectedSize.value) {
    showValidation.value = true
    return
  }

  if (quantity.value > remainingStock.value || remainingStock.value === 0) {
    showValidation.value = true
    return
  }

  showValidation.value = false
  cart.addItem(
    product.value!,
    selectedColor.value.value,
    selectedColor.value.name,
    selectedSize.value,
    quantity.value
  )

  justAdded.value = true
  quantity.value = 1
  setTimeout(() => (justAdded.value = false), 1500)
}

useHead({
  title: product.value?.name ?? t('productDetail.notFound'),
  meta: [{ name: 'description', content: product.value?.description ?? '' }]
})
</script>
