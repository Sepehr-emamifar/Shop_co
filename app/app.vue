<script setup lang="ts">
import * as locales from '@nuxt/ui/locale'

const { locale } = useI18n()

const uiLocale = computed(() => locales[locale.value as keyof typeof locales])

const lang = computed(() => locale.value)
const dir = computed(() => {
  const currentLocale = locales[locale.value as keyof typeof locales]
  return currentLocale?.dir || 'rtl'
})

useHead({
  htmlAttrs: {
    lang,
    dir
  }
})
</script>

<template>
  <UApp :locale="uiLocale">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
