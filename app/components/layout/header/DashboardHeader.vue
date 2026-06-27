<template>
    <header class="py-6 container_shop mx-auto">
        <BaseContainer>
            <div class="flex items-center justify-between">
                <NuxtLink
                    :to="localePath('/')"
                    class="font-integralCf text-2xl lg:text-3xl text-black dark:text-white hover:text-gray-700 transition-colors"
                >
                    {{ t('common.home') }}
                </NuxtLink>

                <div class="flex items-center gap-1.5 lg:gap-3">
                    <LayoutHeaderLanguageSwitcher class="hidden sm:flex text-black dark:text-white" />
                    <UColorModeButton class="hidden sm:flex text-black dark:text-white" />
                    <UButton
                        :to="localePath('/products')"
                        :label="t('dashboard.backToShop')"
                        variant="ghost"
                        color="neutral"
                        icon="i-lucide-shopping-bag"
                        class="text-black dark:text-white font-satoshiM"
                    />
                </div>
            </div>
        </BaseContainer>
    </header>
    <USeparator />
</template>

<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
</script>

<style scoped>
@reference "tailwindcss";
.container_shop {
    @apply xl:max-w-7xl lg:max-w-6xl mx-auto px-4
}
</style>