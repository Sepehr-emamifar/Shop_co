<template>
  <div class="py-24 flex flex-col items-center text-center">
    <UIcon
      name="i-lucide-search-x"
      class="size-12 text-gray-300 dark:text-gray-600 mb-4"
    />
    <p class="font-satoshiM text-lg text-black dark:text-white mb-1">
      {{ t('filterSideBar.noResults') }}
    </p>
    <p class="text-sm text-gray-500 dark:text-gray-400 mb-6 font-satoshiR">
      {{ t('filterSideBar.noResultsSubtitle') }}
    </p>
    <UButton
      :label="t('filterSideBar.clearAll')"
      class="cursor-pointer rounded-full font-satoshiM px-8 bg-black text-white dark:bg-white dark:text-black hover:scale-[1.03] hover:opacity-90 transition-all duration-200"
      color="neutral"
      @click="$emit('clear')"
    />
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()
defineEmits<{ clear: [] }>()
</script>
