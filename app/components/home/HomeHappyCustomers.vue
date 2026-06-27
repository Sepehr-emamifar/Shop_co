<template>
    <section class="py-12">
        <BaseContainer>
            <!-- Section Title -->
            <h2 class="font-integralCf text-center text-black dark:text-white mb-10 lg:mb-14 dark:drop-shadow-[0_0_25px_rgba(255,255,255,0.15)] text-3xl sm:text-4xl lg:text-5xl ">
                {{ t('happyCustomers.title') }}
            </h2>
                
            <!-- Carousel -->
            <div dir="ltr">
                <UCarousel
                dir
                :key="locale"
                v-slot="{ item }"
                :items="reviews"
                dots
                loop
                autoplay
                :ui="{
                    item: 'basis-full sm:basis-1/2 lg:basis-1/3 ps-4',
                    container: 'ms-0',
                    prev: '-start-2 sm:-start-6',
                    next: '-end-2 sm:-end-6'
                }"
                class="relative"
            >
                <!-- Review Card -->
                <div class="h-full p-6 lg:p-8 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-lg dark:hover:shadow-white/10 transition-all duration-300">
                    <!-- Rating Stars -->
                    <div class="flex items-center gap-1 mb-4">
                        <svg 
                            v-for="star in 5" 
                            :key="star"
                            xmlns="http://www.w3.org/2000/svg" 
                            viewBox="0 0 24 24" 
                            :class="[
                                'size-4 transition-colors',
                                star <= item.rating 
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

                    <!-- Customer Name with Verified Badge -->
                    <div class="flex items-center gap-2 mb-4">
                        <h3 class="font-satoshiB text-lg text-black dark:text-white">
                            {{ item.name }}
                        </h3>
                        <UIcon 
                            name="i-lucide-badge-check" 
                            class="size-5 text-green-500 dark:text-green-400"
                        />
                    </div>

                    <!-- Review Text -->
                    <p class="font-satoshiR text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed line-clamp-6" 
                    :dir="locale === 'fa' ? 'rtl' : 'ltr' "
                    >
                        "{{ (item.text) }}"
                    </p>
                </div>
                </UCarousel>
            </div>
        </BaseContainer>
    </section>
</template>

<script setup lang="ts">
interface Review {
    name: string
    rating: number
    text: string
}

const { t, locale } = useI18n()

const reviews = computed<Review[]>(() => [
    {
        name: t('happyCustomers.reviews.review1.name'),
        rating: 5,
        text: t('happyCustomers.reviews.review1.text')
    },
    {
        name: t('happyCustomers.reviews.review2.name'),
        rating: 5,
        text: t('happyCustomers.reviews.review2.text')
    },
    {
        name: t('happyCustomers.reviews.review3.name'),
        rating: 4,
        text: t('happyCustomers.reviews.review3.text')
    },
    {
        name: t('happyCustomers.reviews.review4.name'),
        rating: 5,
        text: t('happyCustomers.reviews.review4.text')
    }
])
</script>
