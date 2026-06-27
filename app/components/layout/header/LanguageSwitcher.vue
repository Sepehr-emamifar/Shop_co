<template>
  <UDropdownMenu
    :items="languageItems"
    class="font-satoshiM"
  >
    <UButton
      :label="currentLanguageLabel"
      trailing-icon="i-lucide-languages"
      variant="ghost"
      color="neutral"
    />
  </UDropdownMenu>
</template>

<script setup lang="ts">
import type { DropdownMenuItem } from '#ui/types'

const { locale, setLocale } = useI18n()
const route = useRoute()

type SupportedLocale = 'fa' | 'en'

const changeLanguage = async (newLocale: SupportedLocale) => {
  if (locale.value === newLocale) {
    return
  }

  await setLocale(newLocale)

  const currentPath = route.path
  const pathWithoutLocale = currentPath.replace(/^\/(fa|en)/, '') || '/'
  const newPath = `/${newLocale}${pathWithoutLocale === '/' ? '' : pathWithoutLocale}`

  await navigateTo(newPath)
}

const languageItems = computed<DropdownMenuItem[][]>(() => [
  [
    {
      label: 'فارسی',
      icon: 'i-twemoji-flag-iran',
      onSelect: () => changeLanguage('fa'),
      disabled: locale.value === 'fa'
    }
  ],
  [
    {
      label: 'English',
      icon: 'i-twemoji-flag-united-states',
      onSelect: () => changeLanguage('en'),
      disabled: locale.value === 'en'
    }
  ]
])

const currentLanguageLabel = computed(() => {
  return locale.value === 'fa' ? 'فارسی' : 'English'
})
</script>
