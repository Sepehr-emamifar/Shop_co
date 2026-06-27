<template>
    <header class="py-6 container_shop mx-auto">
        <BaseContainer>
            <div class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                    <UButton
                        @click="mobileMenuOpen = !mobileMenuOpen"
                        class="lg:hidden cursor-pointer"
                        aria-label="Menu"
                        icon="i-lucide-menu"
                        color="neutral"
                        variant="ghost"
                    />
                    <NuxtLink
                        :to="localePath('/')"
                        class="font-integralCf text-2xl lg:text-3xl hover:text-gray-700 dark:hover:text-gray-300 transition-colors duration-200 text-black dark:text-white"
                    >
                        {{ t('common.home') }}
                    </NuxtLink>

                    <nav class="hidden lg:flex items-center gap-6 text-sm font-satoshiR ml-4">
                        <NuxtLink :to="localePath('/products')" class="text-black dark:text-white hover:text-gray-500 dark:hover:text-gray-400 transition-colors duration-200">
                            {{ t('header.shop') }}
                        </NuxtLink>
                        <NuxtLink :to="{ path: localePath('/products'), query: { sort: 'popular' } }" class="text-black dark:text-white hover:text-gray-500 dark:hover:text-gray-400 transition-colors duration-200">
                            {{ t('header.onSale') }}
                        </NuxtLink>
                        <NuxtLink :to="{ path: localePath('/products'), query: { sort: 'newest' } }" class="text-black dark:text-white hover:text-gray-500 dark:hover:text-gray-400 transition-colors duration-200">
                            {{ t('header.new') }}
                        </NuxtLink>
                        <NuxtLink to="#" class="text-black dark:text-white hover:text-gray-500 dark:hover:text-gray-400 transition-colors duration-200">
                            {{ t('header.brands') }}
                        </NuxtLink>
                    </nav>
                </div>

                <div class="flex items-center gap-1.5 lg:gap-3">
                    <div class="hidden xl:block w-120 bg-card-bg font-satoshiR rounded-4xl">
                        <UInput
                            :placeholder="t('header.search')"
                            icon="i-lucide-search"
                            size="lg"
                            variant="none"
                            class="w-full p-1"
                            color="neutral"
                            :ui="{ base: 'text-black dark:text-black placeholder:text-gray-500 dark:placeholder:text-gray-600 font-bold' }"
                            @click="searchModalOpen = true"
                        />
                    </div>

                    <UModal v-model:open="searchModalOpen" :title="t('search.title')">
                        <UButton
                            class="xl:hidden cursor-pointer hover:bg-black/5 dark:hover:bg-white/10 transition-colors duration-200"
                            variant="ghost"
                            icon="i-lucide-search"
                            aria-label="Search"
                            color="neutral"
                        />

                        <template #body>
                            <div class="space-y-4">
                                <div class="bg-card-bg dark:bg-gray-800/50 rounded-4xl">
                                    <UInput
                                        v-model="search"
                                        :placeholder="t('search.placeholder')"
                                        icon="i-lucide-search"
                                        size="xl"
                                        variant="none"
                                        autofocus
                                        class="w-full p-2"
                                        color="neutral"
                                    />
                                </div>

                                <div v-if="search.trim()" class="mt-4 space-y-3">
                                    <p class="text-sm text-gray-600 dark:text-gray-400 font-satoshiR">
                                        {{ t('search.searchingFor') }}
                                        <span class="font-semibold text-gray-900 dark:text-white">"{{ search }}"</span>
                                    </p>

                                    <div v-if="searchResults.length === 0" class="border-t border-gray-200 dark:border-gray-700 pt-3">
                                        <p class="text-sm text-gray-600 dark:text-gray-400 font-satoshiR">
                                            {{ t('search.noResults') }}
                                        </p>
                                    </div>

                                    <div v-else class="flex flex-col gap-2 border-t border-gray-200 dark:border-gray-700 pt-3">
                                        <NuxtLink
                                            v-for="product in searchResults"
                                            :key="product.id"
                                            :to="localePath(`/products/${product.id}`)"
                                            class="flex items-center gap-3 p-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 transition-colors duration-200"
                                            @click="closeSearch"
                                        >
                                            <NuxtImg
                                                :src="product.image"
                                                :alt="product.name"
                                                class="size-12 rounded-lg object-cover shrink-0"
                                                format="webp"
                                            />
                                            <div class="flex-1 min-w-0">
                                                <p class="font-satoshiM text-sm text-black dark:text-white line-clamp-1">{{ product.name }}</p>
                                                <p class="text-xs text-gray-500 dark:text-gray-400">${{ product.price }}</p>
                                            </div>
                                        </NuxtLink>
                                    </div>
                                </div>

                                <div v-else-if="popularSearches.length > 0" class="space-y-3">
                                    <p class="text-sm font-semibold text-gray-600 dark:text-gray-400">
                                        {{ t('search.popularSearches') }}
                                    </p>
                                    <div class="flex flex-wrap gap-2">
                                        <UButton
                                            v-for="term in popularSearches"
                                            :key="term"
                                            size="sm"
                                            variant="outline"
                                            color="neutral"
                                            class="cursor-pointer hover:bg-black/5 dark:hover:bg-white/10 transition-colors duration-200"
                                            @click="search = term"
                                        >
                                            {{ term }}
                                        </UButton>
                                    </div>
                                </div>
                            </div>
                        </template>
                    </UModal>

                    <LayoutHeaderLanguageSwitcher class="hidden lg:flex cursor-pointer text-black dark:text-white" />

                    <UColorModeButton class="hidden lg:flex cursor-pointer text-black dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors duration-200" />

                    <div
                        class="relative"
                        @mouseenter="cartPreviewOpen = true"
                        @mouseleave="cartPreviewOpen = false"
                    >
                        <UButton
                            :to="localePath('/cart')"
                            variant="ghost"
                            icon="i-lucide-shopping-cart"
                            aria-label="Cart"
                            color="neutral"
                            class="text-black dark:text-white cursor-pointer hover:bg-black/5 dark:hover:bg-white/10 transition-colors duration-200"
                        />
                        <span
                            v-if="cart.totalQuantity > 0"
                            class="absolute -top-0.5 -end-0.5 min-w-4 h-4 px-1 rounded-full bg-red-500 text-white text-[10px] font-satoshiB flex items-center justify-center pointer-events-none"
                        >
                            {{ cart.totalQuantity > 9 ? '9+' : cart.totalQuantity }}
                        </span>

                        <Transition name="fade-slide">
                            <div
                                v-if="cartPreviewOpen && cart.items.length > 0"
                                class="absolute end-0 top-full mt-2 w-80 rounded-2xl bg-white dark:bg-gray-900 border border-black/10 dark:border-white/10 shadow-xl dark:shadow-white/5 p-4 z-50"
                            >
                                <div class="flex flex-col gap-3 max-h-72 overflow-y-auto">
                                    <div
                                        v-for="item in cart.items.slice(0, 4)"
                                        :key="`${item.productId}-${item.color}-${item.size}`"
                                        class="flex items-center gap-3"
                                    >
                                        <NuxtImg
                                            :src="item.image"
                                            :alt="item.name"
                                            class="size-14 rounded-xl object-cover bg-card-bg dark:bg-gray-800/50 shrink-0"
                                            format="webp"
                                        />
                                        <div class="flex-1 min-w-0">
                                            <p class="font-satoshiM text-sm text-black dark:text-white line-clamp-1">{{ item.name }}</p>
                                            <p class="text-xs text-gray-500 dark:text-gray-400">
                                                {{ item.colorLabel }} · {{ item.size.toUpperCase() }} · x{{ item.quantity }}
                                            </p>
                                        </div>
                                        <span class="font-satoshiB text-sm text-black dark:text-white">
                                            ${{ item.price * item.quantity }}
                                        </span>
                                    </div>
                                    <p v-if="cart.items.length > 4" class="text-xs text-gray-500 dark:text-gray-400 text-center">
                                        +{{ cart.items.length - 4 }} {{ t('cart.moreItems') }}
                                    </p>
                                </div>

                                <USeparator class="my-3" />

                                <div class="flex items-center justify-between mb-3">
                                    <span class="font-satoshiM text-sm text-gray-600 dark:text-gray-400">{{ t('cart.total') }}</span>
                                    <span class="font-satoshiB text-base text-black dark:text-white">${{ cart.totalPrice }}</span>
                                </div>

                                <UButton
                                    :to="localePath('/cart')"
                                    :label="t('cart.viewCart')"
                                    block
                                    class="cursor-pointer rounded-full font-satoshiM justify-center bg-black text-white dark:bg-white dark:text-black hover:scale-[1.02] hover:opacity-90 transition-all duration-200"
                                    color="neutral"
                                />
                            </div>
                        </Transition>
                    </div>

                    <UButton
                        :to="dashboardLink"
                        variant="ghost"
                        icon="i-lucide-circle-user-round"
                        aria-label="Dashboard"
                        color="neutral"
                        class="text-black dark:text-white cursor-pointer hover:bg-black/5 dark:hover:bg-white/10 transition-colors duration-200"
                    />
                </div>
            </div>
        </BaseContainer>

        <div
            v-if="mobileMenuOpen"
            class="lg:hidden mt-4 pb-4 border-t border-gray-200 dark:border-gray-800 pt-4 px-6"
            :dir="locale === 'en' ? 'ltr' : 'rtl'"
        >
            <nav class="flex flex-col gap-4 font-satoshiR">
                <NuxtLink to="#" class="text-black dark:text-white hover:text-gray-500 dark:hover:text-gray-400 transition-colors duration-200 py-2" @click="mobileMenuOpen = false">
                    {{ t('header.shop') }}
                </NuxtLink>
                <NuxtLink to="#" class="text-black dark:text-white hover:text-gray-500 dark:hover:text-gray-400 transition-colors duration-200 py-2" @click="mobileMenuOpen = false">
                    {{ t('header.onSale') }}
                </NuxtLink>
                <NuxtLink to="#" class="text-black dark:text-white hover:text-gray-500 dark:hover:text-gray-400 transition-colors duration-200 py-2" @click="mobileMenuOpen = false">
                    {{ t('header.new') }}
                </NuxtLink>
                <NuxtLink to="#" class="text-black dark:text-white hover:text-gray-500 dark:hover:text-gray-400 transition-colors duration-200 py-2" @click="mobileMenuOpen = false">
                    {{ t('header.brands') }}
                </NuxtLink>

                <div class="flex items-center gap-3 mt-2 pt-4 border-t border-gray-200 dark:border-gray-800">
                    <LayoutHeaderLanguageSwitcher class="cursor-pointer" />
                    <UColorModeSwitch class="cursor-pointer" color="neutral" size="lg" />
                </div>
            </nav>
        </div>
    </header>
    <USeparator />
</template>

<script setup lang="ts">
const { t, locale } = useI18n()
const localePath = useLocalePath()
const auth = useAuthStore()
const { search: searchProducts } = useProducts()

const search = ref('')
const mobileMenuOpen = ref(false)
const searchModalOpen = ref(false)

const popularSearches = computed(() =>
    locale.value === 'fa'
        ? ['تی شرت', 'کفش', 'کیف', 'ساعت']
        : ['T-shirt', 'Shoes', 'Bag', 'Watch']
)

const dashboardLink = computed(() =>
    auth.isAuthenticated ? localePath('/dashboard') : localePath('/auth/login')
)

// --- Debounced search ---
const debouncedQuery = ref('')
let debounceTimer: ReturnType<typeof setTimeout> | null = null

watch(search, (value) => {
    if (debounceTimer) clearTimeout(debounceTimer)
    debounceTimer = setTimeout(() => {
        debouncedQuery.value = value
    }, 300)
})

const searchResults = computed(() => searchProducts(debouncedQuery.value, 6))

const closeSearch = () => {
    searchModalOpen.value = false
    search.value = ''
}

const cart = useCartStore()
const cartPreviewOpen = ref(false)
</script>

<style scoped>
.fade-slide-enter-active,
.fade-slide-leave-active {
    transition: opacity 0.15s ease, transform 0.15s ease;
}
.fade-slide-enter-from,
.fade-slide-leave-to {
    opacity: 0;
    transform: translateY(-4px);
}
</style>