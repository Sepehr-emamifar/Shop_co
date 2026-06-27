<template>
  <div>
    <ClientOnly>
      <LayoutHeaderLandingBanner />
      <LayoutHeaderDefaultHeader />
    </ClientOnly>

    <UMain>
      <slot />
    </UMain>

    <LayoutFooterDefaultFooter />
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()

const title = 'Shop.co'
const description = 'Choose your Style'

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogImage: 'https://ui.nuxt.com/assets/templates/nuxt/starter-light.png',
  twitterImage: 'https://ui.nuxt.com/assets/templates/nuxt/starter-light.png',
  twitterCard: 'summary_large_image'
})
</script>