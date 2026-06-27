<template>
  <footer class="relative bg-hero-bg dark:bg-gray-950 pt-20 pb-12 mt-50 transition-colors duration-300">
    <div class="absolute left-0 right-0 top-0 -translate-y-1/2">
      <BaseContainer>
        <div class="bg-black dark:bg-linear-to-tr dark:from-gray-900 dark:via-gray-800 dark:to-black rounded-2xl px-6 sm:px-8 md:px-12 lg:px-16 py-9 md:py-11 flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8 dark:placeholder-black">
          <h3 class="text-white font-integralCf text-3xl sm:text-4xl md:text-5xl leading-snug md:basis-7/12 lg:basis-7/12 text-center md:text-start">
            {{ t('newsLetter.text') }}
          </h3>

          <div class="font-satoshiR flex flex-col gap-3.5 w-full sm:w-10/12 basis-6/12 lg:basis-4/12 mx-auto">
            <UInput
              v-model="email"
              :placeholder="t('newsLetter.emailInput')"
              icon="i-lucide-mail"
              size="lg"
              variant="none"
              class="bg-white rounded-3xl p-1.5 w-full focus-within:ring-2 focus-within:ring-white/50 transition-all"
              :ui="{
                base: 'text-black dark:text-black placeholder:text-gray-500 dark:placeholder:text-gray-600'
              }"
            />
            <UButton
              :label="t('newsLetter.emailSubmit')"
              variant="ghost"
              class="bg-white hover:bg-gray-200 text-black rounded-3xl py-3 w-full justify-center font-satoshiM transition-colors cursor-pointer"
            />
          </div>
        </div>
      </BaseContainer>
    </div>

    <div class="mt-25 md:mt-42 lg:mt-20 ">
      <BaseContainer class="px-10">
        <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 md:gap-6 lg:gap-8">
          <div class="col-span-2 md:col-span-1">
            <NuxtLink
              :to="localePath('/')"
              class="font-integralCf text-3xl lg:text-4xl hover:opacity-80 transition-opacity text-black dark:text-white inline-block mb-4"
            >
              SHOP.CO
            </NuxtLink>
            <p class="text-sm text-gray-600 dark:text-gray-400 font-satoshiR mt-4 leading-relaxed">
              {{ t('footer.description') }}
            </p>

            <div class="flex items-center gap-3 mt-6">
              <UButton
                v-for="social in socialLinks"
                :key="social.icon"
                :icon="social.icon"
                color="neutral"
                variant="subtle"
                size="sm"
                square
                class="rounded-full bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300"
                :aria-label="social.label"
              />
            </div>
          </div>

          <div
            v-for="col in navigationColumns"
            :key="col.titleKey"
            class="flex flex-col gap-4"
          >
            <h4 class="font-satoshiM text-base uppercase tracking-widest text-black dark:text-white mb-2">
              {{ t(col.titleKey) }}
            </h4>
            <ul class="flex flex-col gap-3 font-satoshiR text-sm text-gray-600 dark:text-gray-400">
              <li
                v-for="link in col.links"
                :key="link.key"
              >
                <NuxtLink
                  :to="localePath(link.to)"
                  class="hover:text-black dark:hover:text-white transition-colors"
                >
                  {{ t(link.key) }}
                </NuxtLink>
              </li>
            </ul>
          </div>
        </div>

        <USeparator
          class="my-8"
          size="sm"
        />

        <div class="flex flex-col sm:flex-row items-center justify-between gap-4 pb-4">
          <p class="text-sm text-gray-600 dark:text-gray-400 font-satoshiR text-center sm:text-start">
            {{ t('footer.copyright', { year: new Date().getFullYear() }) }}
          </p>

          <div class="flex items-center gap-2 flex-wrap px-6">
            <UBadge
              v-for="payment in ['visa', 'mastercard', 'paypal', 'applepay', 'googlepay']"
              :key="payment"
              color="neutral"
              variant="subtle"
              class="bg-white dark:bg-white/5 border border-black/5 dark:border-white/5 px-3 py-1.5"
            >
              <span class="text-[10px] font-bold uppercase tracking-tighter">{{ payment }}</span>
            </UBadge>
          </div>
        </div>
      </BaseContainer>
    </div>
  </footer>
</template>

<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const email = ref<string>('')

const socialLinks = [
  { icon: 'i-lucide-twitter', label: 'Twitter' },
  { icon: 'i-lucide-facebook', label: 'Facebook' },
  { icon: 'i-lucide-instagram', label: 'Instagram' },
  { icon: 'i-lucide-github', label: 'GitHub' }
]

const navigationColumns = [
  {
    titleKey: 'footer.company.title',
    links: [
      { key: 'footer.company.about', to: '/' },
      { key: 'footer.company.features', to: '/' },
      { key: 'footer.company.works', to: '/' },
      { key: 'footer.company.career', to: '/' }
    ]
  },
  {
    titleKey: 'footer.help.title',
    links: [
      { key: 'footer.help.support', to: '/' },
      { key: 'footer.help.delivery', to: '/' },
      { key: 'footer.help.terms', to: '/' },
      { key: 'footer.help.privacy', to: '/' }
    ]
  },
  {
    titleKey: 'footer.faq.title',
    links: [
      { key: 'footer.faq.account', to: '/' },
      { key: 'footer.faq.manage', to: '/' },
      { key: 'footer.faq.orders', to: '/' },
      { key: 'footer.faq.payment', to: '/' }
    ]
  },
  {
    titleKey: 'footer.resources.title',
    links: [
      { key: 'footer.resources.ebooks', to: '/' },
      { key: 'footer.resources.tutorials', to: '/' },
      { key: 'footer.resources.blog', to: '/' },
      { key: 'footer.resources.playlist', to: '/' }
    ]
  }
]
</script>
