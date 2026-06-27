<template>
    <UCard
        class="group p-0 rounded-3xl overflow-hidden bg-card-bg dark:bg-gray-800/50 border-0 shadow-sm hover:shadow-lg dark:shadow-white/5 dark:hover:shadow-white/10 transition-all duration-300 cursor-pointer"
        @click="handleClick"
    >
        <!-- Product Image -->
        <div class="relative overflow-hidden rounded-t-3xl bg-card-bg dark:bg-gray-700/30">
            <div
                v-if="!imageLoaded"
                class="absolute inset-0 bg-gray-200 dark:bg-gray-700 animate-pulse"
            />
            <NuxtImg
                :src="product.image"
                :alt="product.name"
                class="w-full h-72 sm:h-80 lg:h-72 object-cover object-center group-hover:scale-105 transition-all duration-500"
                :class="imageLoaded ? 'opacity-100' : 'opacity-0'"
                format="webp"
                loading="lazy"
                @load="imageLoaded = true"
            />

            <!-- Discount Badge -->
            <div v-if="product.discount" class="absolute top-3 end-3 font-satoshiM text-xs px-3 py-1.5 rounded-full bg-red-500 text-white shadow-md">
                -{{ product.discount }}%
            </div>
        </div>

        <!-- Product Info -->
        <div class="p-4 lg:p-5">
            <h3 class="font-satoshiB text-base lg:text-lg text-black dark:text-white mb-2 line-clamp-1">
                {{ product.name }}
            </h3>

            <div class="flex items-center gap-2 mb-3">
                <div class="flex items-center gap-0.5">
                    <svg
                        v-for="star in 5"
                        :key="star"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        :class="[
                            'size-4 transition-colors',
                            star <= Math.floor(product.rating || 0)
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
                    {{ product.rating || 4.5 }}/5
                </span>
            </div>

            <div class="flex items-center gap-2 flex-wrap">
                <span class="font-satoshiB text-xl lg:text-2xl text-black dark:text-white">
                    ${{ product.price }}
                </span>
                <span v-if="product.originalPrice" class="font-satoshiR text-lg text-gray-400 dark:text-gray-500 line-through">
                    ${{ product.originalPrice }}
                </span>
            </div>
        </div>
    </UCard>
</template>

<script setup lang="ts">
import type { Product } from '~/types/product'

const props = defineProps<{ product: Product }>()
const localePath = useLocalePath()

const imageLoaded = ref(false)

const handleClick = () => {
  navigateTo(localePath(`/products/${props.product.id}`))
}
</script>