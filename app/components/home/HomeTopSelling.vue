<template>
    <section class="py-12 lg:py-16">
        <BaseContainer>
            <h2 class="font-integralCf text-center text-black dark:text-white mb-8 lg:mb-10 dark:drop-shadow-[0_0_25px_rgba(255,255,255,0.15)] text-3xl sm:text-4xl lg:text-5xl">
                {{ t('common.topSelling') }}
            </h2>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 mb-8 lg:mb-10">
                <UiCard
                    v-for="product in topProducts"
                    :key="product.id"
                    :product="product"
                />
            </div>

            <div class="flex justify-center">
                <UButton
                    :label="t('common.viewAll')"
                    size="xl"
                    variant="ghost"
                    color="neutral"
                    class="rounded-full font-satoshiM px-12 py-3 border-2 w-54 justify-center bg-black text-white dark:bg-white dark:text-black hover:bg-white hover:text-black dark:hover:bg-black dark:hover:text-white transition-all duration-500
                    shadow-md dark:shadow-white/50"
                    :to="localePath('/products')"
                />
            </div>
        </BaseContainer>
    </section>
</template>

<script setup lang="ts">
import { useProducts } from '~/composables/useProducts';

const { t } = useI18n()
const localePath = useLocalePath()

const { getTopSelling } = useProducts()
const topProducts = getTopSelling(4)
</script>
