<template>
    <section class="py-12 lg:py-20" dir="ltr">
        <BaseContainer class="bg-card-bg dark:bg-gray-800/30 transition-colors duration-300 rounded-3xl py-12 lg:py-18 px-6 lg:px-16">
            <!-- Section Title -->
            <h2 class="font-integralCf text-center text-black dark:text-white mb-12 lg:mb-16 dark:drop-shadow-[0_0_25px_rgba(255,255,255,0.15)] text-3xl sm:text-4xl lg:text-5xl px-4">
                {{ t('browseByStyle.title') }}
            </h2>

            <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-5">
                <!-- Casual -->
                <NuxtLink 
                    :to="localePath('/products?style=casual')"
                    class="group relative overflow-hidden rounded-3xl bg-white dark:bg-gray-800 hover:shadow-xl dark:hover:shadow-white/10 transition-all duration-300 lg:col-span-1"
                >
                    <div class="relative h-72 lg:h-full overflow-hidden">
                        <NuxtImg 
                            src="/image/browseByStyle/casual1.png"
                            :alt="t('browseByStyle.casual')"
                            class="w-full h-full object-fill object-center group-hover:scale-110 transition-transform duration-700"
                            format="webp"
                            loading="lazy"
                        /> 
                        <div class="absolute inset-0 bg-linear-to-t from-black/60 via-black/20 to-transparent dark:from-black/80 dark:via-black/40"></div>
                    </div>
                    <div class="absolute top-6 start-6">
                        <h3 class="font-satoshiB text-2xl lg:text-3xl drop-shadow-lg text-black dark:text-white">
                            {{ t('browseByStyle.casual') }}
                        </h3>
                    </div>
                    <div class="absolute bottom-6 end-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <UIcon name="i-lucide-arrow-right" class="size-8 text-white drop-shadow-lg" />
                    </div>
                </NuxtLink>

                <!-- Formal -->
                <NuxtLink 
                    :to="localePath('/products?style=formal')"
                    class="group relative overflow-hidden rounded-3xl bg-white dark:bg-gray-800 hover:shadow-xl dark:hover:shadow-white/10 transition-all duration-300 lg:col-span-2"
                >
                    <div class="relative h-72 overflow-hidden">
                        <NuxtImg 
                            src="/image/browseByStyle/formal1.png"
                            :alt="t('browseByStyle.formal')"
                            class="w-full h-full object-fill md:object-contain object-right group-hover:scale-110 transition-transform duration-700"
                            format="webp"
                            loading="lazy"
                        />
                        <div class="absolute inset-0 bg-linear-to-t from-black/60 via-black/20 to-transparent dark:from-black/80 dark:via-black/40"></div>
                    </div>
                    <div class="absolute top-6 start-6">
                        <h3 class="font-satoshiB text-2xl lg:text-3xl drop-shadow-lg text-black dark:text-white">
                            {{ t('browseByStyle.formal') }}
                        </h3>
                    </div>
                    <div class="absolute bottom-6 end-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <UIcon name="i-lucide-arrow-right" class="size-8 text-white drop-shadow-lg" />
                    </div>
                </NuxtLink>

                <!-- Party -->
                <NuxtLink 
                    :to="localePath('/products?style=party')"
                    class="group relative overflow-hidden rounded-3xl bg-white dark:bg-gray-800 hover:shadow-xl dark:hover:shadow-white/10 transition-all duration-300 lg:col-span-2 "
                >
                    <div class="relative h-80 overflow-hidden">
                        <NuxtImg 
                            src="/image/browseByStyle/party1.png"
                            :alt="t('browseByStyle.party')"
                            class="w-full h-full object-contain object-bottom-right group-hover:scale-110 transition-transform duration-700"
                            format="webp"
                            loading="lazy"
                        />
                        <div class="absolute inset-0 bg-linear-to-t from-black/60 via-black/20 to-transparent dark:from-black/80 dark:via-black/40"></div>
                    </div>
                    <div class="absolute top-6 start-6">
                        <h3 class="font-satoshiB text-2xl lg:text-3xl drop-shadow-lg text-black dark:text-white">
                            {{ t('browseByStyle.party') }}
                        </h3>
                    </div>
                    <div class="absolute bottom-6 end-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <UIcon name="i-lucide-arrow-right" class="size-8 text-white drop-shadow-lg" />
                    </div>
                </NuxtLink>

                <!-- Gym -->
                <NuxtLink 
                    :to="localePath('/products?style=gym')"
                    class="group relative overflow-hidden rounded-3xl bg-white dark:bg-gray-800 hover:shadow-xl dark:hover:shadow-white/10 transition-all duration-300 lg:col-span-1 "
                >
                    <div class="relative h-80 overflow-hidden">
                        <NuxtImg 
                            src="/image/browseByStyle/gym1.png"
                            :alt="t('browseByStyle.gym')"
                            class="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                            format="webp"
                            loading="lazy"
                        />
                        <div class="absolute inset-0 bg-linear-to-t from-black/60 via-black/20 to-transparent dark:from-black/80 dark:via-black/40"></div>
                    </div>
                    <div class="absolute top-6 start-6">
                        <h3 class="font-satoshiB text-2xl lg:text-3xl drop-shadow-lg text-black dark:text-white">
                            {{ t('browseByStyle.gym') }}
                        </h3>
                    </div>
                    <div class="absolute bottom-6 end-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <UIcon name="i-lucide-arrow-right" class="size-8 text-white drop-shadow-lg" />
                    </div>
                </NuxtLink>
            </div>
        </BaseContainer>
    </section>
</template>

<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
</script>
