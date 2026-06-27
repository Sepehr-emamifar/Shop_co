<template>
  <UModal
    v-model:open="isOpen"
    :title="t('dashboard.addAddress')"
  >
    <template #body>
      <form
        class="flex flex-col gap-5"
        @submit.prevent="handleSubmit"
      >
        <div>
          <label class="mb-2 block text-sm font-satoshiM text-black dark:text-white">
            {{ t('dashboard.addressTitle') }}
          </label>
          <UInput
            v-model="title"
            required
            size="xl"
            class="w-full"
            color="neutral"
            :ui="{ base: 'h-12 rounded-2xl bg-gray-100 dark:bg-gray-800/60 border border-black/10 dark:border-white/10 text-black dark:text-white font-satoshiR transition-all duration-200 focus:border-black dark:focus:border-white' }"
          />
        </div>

        <div>
          <label class="mb-2 block text-sm font-satoshiM text-black dark:text-white">
            {{ t('common.name') }}
          </label>
          <UInput
            v-model="fullName"
            required
            size="xl"
            class="w-full"
            color="neutral"
            :ui="{ base: 'h-12 rounded-2xl bg-gray-100 dark:bg-gray-800/60 border border-black/10 dark:border-white/10 text-black dark:text-white font-satoshiR transition-all duration-200 focus:border-black dark:focus:border-white' }"
          />
        </div>

        <div>
          <label class="mb-2 block text-sm font-satoshiM text-black dark:text-white">
            {{ t('dashboard.city') }}
          </label>
          <USelect
            v-model="city"
            :items="cities"
            required
            size="xl"
            color="neutral"
            class="w-full"
            :ui="{ base: 'h-12 rounded-2xl bg-gray-100 dark:bg-gray-800/60 border border-black/10 dark:border-white/10 text-black dark:text-white font-satoshiR transition-all duration-200' }"
          />
        </div>

        <div>
          <label class="mb-2 block text-sm font-satoshiM text-black dark:text-white">
            {{ t('dashboard.addressDetails') }}
          </label>
          <UTextarea
            v-model="details"
            required
            :rows="3"
            class="w-full"
            color="neutral"
            :ui="{ base: 'rounded-2xl bg-gray-100 dark:bg-gray-800/60 border border-black/10 dark:border-white/10 text-black dark:text-white font-satoshiR transition-all duration-200 focus:border-black dark:focus:border-white' }"
          />
        </div>

        <UButton
          type="submit"
          block
          size="xl"
          class="cursor-pointer h-12 rounded-full font-satoshiM justify-center bg-black text-white dark:bg-white dark:text-black hover:scale-[1.02] hover:opacity-90 transition-all duration-200 mt-1"
          color="neutral"
        >
          {{ t('common.save') }}
        </UButton>
      </form>
    </template>
  </UModal>
</template>

<script setup lang="ts">
const isOpen = defineModel<boolean>('open', { default: false })
const { t, locale } = useI18n()
const addresses = useAddressesStore()

const title = ref('')
const fullName = ref('')
const city = ref('')
const details = ref('')

const cities = computed(() =>
  locale.value === 'fa'
    ? ['تهران', 'مشهد', 'اصفهان', 'شیراز', 'تبریز', 'کرج']
    : ['Tehran', 'Mashhad', 'Isfahan', 'Shiraz', 'Tabriz', 'Karaj']
)

const handleSubmit = () => {
  addresses.addAddress(title.value, fullName.value, city.value, details.value)
  title.value = ''
  fullName.value = ''
  city.value = ''
  details.value = ''
  isOpen.value = false
}
</script>
