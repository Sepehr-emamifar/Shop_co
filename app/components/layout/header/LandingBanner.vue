<template>
    <div v-show="!auth.isAuthenticated">
        <div :dir="locale === 'en' ? 'ltr': 'rtl' " v-if="!closeClicked" class="h-8 bg-black">
            <div class="container_shop relative flex items-center justify-center h-full px-4 mx-auto">
                <div class="text-white text-center flex-1 px-8">
                    <p class="font-extralight font-satoshiB text-xs sm:text-sm truncate">
                        <template v-if="auth.isAuthenticated">
                            {{ t('banner.welcome', { name: auth.currentUser?.name }) }}
                        </template>
                        <template v-else>
                            {{ t('banner.text') }}
                            <NuxtLink
                                :to="localePath('/auth/signUp')"
                                class="font-bold underline ml-1 hidden sm:inline"
                            >
                                {{ t('banner.signUp') }}
                            </NuxtLink>
                        </template>
                    </p>
                </div>

                <UButton
                    @click="closeBanner"
                    class="hidden md:block absolute right-2 text-white hover:text-black transition-colors hover:bg-white"
                    aria-label="Close banner"
                    size="xs"
                    icon="i-lucide-x"
                    variant="ghost"
                />
            </div>
        </div>
    </div>
</template>

<script setup>
const closeClicked = ref(false)
const closeBanner = () => { closeClicked.value = true }

const { t, locale } = useI18n()
const localePath = useLocalePath()
const auth = useAuthStore()
</script>