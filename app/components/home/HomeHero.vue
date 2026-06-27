<template>
    <section class="bg-hero-bg dark:bg-linear-to-br dark:from-gray-950 dark:via-gray-900 dark:to-black pt-8 transition-colors duration-300">
        <BaseContainer>
            <div class="flex flex-col lg:flex-row">
                <!-- Left Side - Content -->
                <div class="flex flex-col justify-center basis-full lg:basis-6/12 px-4 py-6 lg:py-0">
                    <!-- Main Heading -->
                    <h1 class="font-integralCf font-bold text-4xl sm:text-5xl md:text-6xl leading-tight text-black dark:text-white mb-5 lg:mb-8 dark:drop-shadow-[0_0_25px_rgba(255,255,255,0.15)]">
                      {{ t('hero.title') }}
                    </h1>

                    <!-- Description -->
                    <p class="font-satoshiR text-sm sm:text-base text-gray-600 dark:text-gray-300 mb-6 lg:mb-8 leading-relaxed px-1">
                      {{ t('hero.description') }}
                    </p>

                    <!-- CTA Button -->
                    <UButton
                        :label="t('hero.cta')"
                        size="xl"
                        variant="subtle"
                        color="neutral"
                        class="w-11/12 mx-auto md:mx-0 md:w-4/12 mb-10 lg:mb-12 rounded-full font-satoshiM justify-center bg-black text-white dark:bg-white dark:text-black hover:bg-white hover:text-black dark:hover:bg-black dark:hover:text-white py-3 transition-all duration-300 shadow-lg dark:shadow-white/20"
                        :to="localePath('/products')"
                    />

                    <!-- Stats Section -->
                    <div class="flex flex-wrap items-center gap-4 sm:gap-6 w-11/12 mx-auto md:mx-0 mb-10">
                        <!-- International Brands -->
                        <div class="flex flex-col flex-1">
                            <p class="font-satoshiB text-2xl sm:text-3xl lg:text-4xl text-black dark:text-white mb-1">
                              {{ t('hero.stats.brands.count') }}
                            </p>
                            <p class="font-satoshiR text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                              {{ t('hero.stats.brands.label') }}
                            </p>
                        </div>

                        <!-- Separator -->
                        <USeparator 
                            orientation="vertical" 
                            class="h-12 sm:h-14 dark:opacity-30" 
                            size="md"
                        />

                        <!-- High-Quality Products -->
                        <div class="flex flex-col flex-1">
                            <p class="font-satoshiB text-2xl sm:text-3xl lg:text-4xl text-black dark:text-white mb-1">
                              {{ t('hero.stats.products.count') }}
                            </p>
                            <p class="font-satoshiR text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                              {{ t('hero.stats.products.label') }}
                            </p>
                        </div>

                        <!-- Separator -->
                        <USeparator 
                            orientation="vertical" 
                            class="h-12 sm:h-14 dark:opacity-30" 
                            size="md"
                        />

                        <!-- Happy Customers -->
                        <div class="flex flex-col mx-auto">
                            <p class="font-satoshiB text-2xl sm:text-3xl lg:text-4xl text-black dark:text-white mb-1">
                                {{ t('hero.stats.customers.count') }}
                            </p>
                            <p class="font-satoshiR text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                                {{ t('hero.stats.customers.label') }}
                            </p>
                        </div>
                    </div>
                </div>

                <!-- Right Side - Image Container -->
                <div class="relative basis-full lg:basis-6/12 min-h-112 sm:min-h-150 lg:min-h-full overflow-hidden dark:brightness-90" dir="ltr">

                    <!-- Small Star SVG -->
                    <div class="absolute top-[30%] start-6 size-11 sm:size-16 z-10 animate-pulse transition-colors duration-300">
                        <svg viewBox="0 0 104 104" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path 
                                d="M52 0C53.7654 27.955 76.0448 50.2347 104 52C76.0448 53.7654 53.7654 76.0448 52 104C50.2347 76.0448 27.955 53.7654 0 52C27.955 50.2347 50.2347 27.955 52 0Z" 
                                class="fill-black dark:fill-white transition-colors duration-300"
                            />
                        </svg>
                    </div>
                
                    <!-- Large Star SVG -->
                    <div class="absolute top-10 end-4 size-20 sm:size-28 z-10 animate-pulse transition-colors duration-300">
                        <svg viewBox="0 0 104 104" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path 
                                d="M52 0C53.7654 27.955 76.0448 50.2347 104 52C76.0448 53.7654 53.7654 76.0448 52 104C50.2347 76.0448 27.955 53.7654 0 52C27.955 50.2347 50.2347 27.955 52 0Z" 
                                class="fill-black dark:fill-white transition-colors duration-300"
                            />
                        </svg>
                    </div>
                
                    <!-- Hero Image with Dark Mode Overlay -->
                    <div class="relative w-full h-full">
                        <NuxtImg
                          src="/image/hero/hero-Image.png"
                          alt="Fashion models"
                          class="w-full h-full object-cover object-bottom-right lg:object-center"
                          widths="375px, 768px, 1280px"
                          format="webp"
                          preload
                        />
                        <!-- Dark Mode Subtle Overlay -->
                        <div class="absolute inset-0 bg-linear-to-t from-gray-900/20 to-transparent opacity-0 dark:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                    </div>
                </div>
            </div>
        </BaseContainer>
    </section>
</template>

<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
</script>


