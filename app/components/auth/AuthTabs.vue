<template>
  <div class="mb-8 flex rounded-2xl bg-gray-100 dark:bg-white/5 border border-black/5 dark:border-white/10 p-1">
    <NuxtLink
      :to="localePath('/auth/login')"
      class="flex-1 rounded-xl py-3 text-center text-sm font-satoshiM transition-all duration-200"
      :class="isLogin
        ? 'bg-white dark:bg-gray-800 shadow-sm text-black dark:text-white'
        : 'text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white'"
    >
      {{ t('auth.loginTab') }}
    </NuxtLink>

    <NuxtLink
      :to="localePath('/auth/signUp')"
      class="flex-1 rounded-xl py-3 text-center text-sm font-satoshiM transition-all duration-200"
      :class="!isLogin
        ? 'bg-white dark:bg-gray-800 shadow-sm text-black dark:text-white'
        : 'text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white'"
    >
      {{ t('auth.signUpTab') }}
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const localePath = useLocalePath()
const { t } = useI18n()
const isLogin = computed(() => route.path.includes('/login'))
</script>
