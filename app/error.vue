<template>
  <div class="min-h-screen relative overflow-hidden bg-white dark:bg-black flex items-center justify-center px-4">
    <div class="absolute inset-0 pointer-events-none">
      <div class="absolute -top-32 -start-32 size-96 rounded-full bg-black/5 dark:bg-white/10 blur-3xl" />
      <div class="absolute -bottom-32 -end-32 size-112 rounded-full bg-black/5 dark:bg-white/5 blur-3xl" />
    </div>

    <div class="relative z-10 text-center max-w-md">
      <p class="font-satoshiB text-7xl sm:text-8xl text-black dark:text-white mb-4">
        {{ error?.statusCode ?? 404 }}
      </p>

      <h1 class="font-satoshiB text-xl text-black dark:text-white mb-2">
        {{ isNotFound ? t('error.notFoundTitle') : t('error.genericTitle') }}
      </h1>

      <p class="font-satoshiR text-sm text-gray-500 dark:text-gray-400 mb-8">
        {{ isNotFound ? t('error.notFoundSubtitle') : t('error.genericSubtitle') }}
      </p>

      <div class="flex items-center justify-center gap-3">
        <UButton
          :label="t('error.backHome')"
          icon="i-lucide-home"
          class="cursor-pointer rounded-full font-satoshiM px-6 bg-black text-white dark:bg-white dark:text-black hover:scale-[1.03] hover:opacity-90 transition-all duration-200"
          color="neutral"
          @click="handleGoHome"
        />
        <UButton
          :label="t('error.tryAgain')"
          icon="i-lucide-refresh-cw"
          variant="outline"
          class="cursor-pointer rounded-full font-satoshiM px-6 border-black/15 dark:border-white/15 text-black dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors duration-200"
          @click="handleClear"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const { t } = useI18n()
const localePath = useLocalePath()

const isNotFound = computed(() => props.error.statusCode === 404)

const handleGoHome = () => {
  clearError({ redirect: localePath('/') })
}

const handleClear = () => {
  clearError()
}
</script>
