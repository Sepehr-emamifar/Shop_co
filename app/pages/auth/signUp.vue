<template>

    <form class="flex flex-col gap-5" @submit.prevent="handleRegister">
      <div>
        <label class="mb-2 block text-sm font-satoshiM text-black dark:text-white">{{ t('common.name') }}</label>
        <UInput
          v-model="name"
          dir="ltr"
          required
          size="xl"
          class="w-full"
          color="neutral"
          :ui="{ base: 'h-12 rounded-2xl bg-gray-100 dark:bg-gray-800/60 border border-black/10 dark:border-white/10 text-black dark:text-white transition-all duration-200 focus:border-black dark:focus:border-white' }"
        />
      </div>

      <div>
        <label class="mb-2 block text-sm font-satoshiM text-black dark:text-white">{{ t('auth.email') }}</label>
        <UInput
          v-model="email"
          type="email"
          dir="ltr"
          required
          size="xl"
          class="w-full"
          color="neutral"
          :ui="{ base: 'h-12 rounded-2xl bg-gray-100 dark:bg-gray-800/60 border border-black/10 dark:border-white/10 text-black dark:text-white transition-all duration-200 focus:border-black dark:focus:border-white' }"
        />
      </div>

      <div>
        <label class="mb-2 block text-sm font-satoshiM text-black dark:text-white">{{ t('auth.password') }}</label>
        <UInput
          v-model="password"
          type="password"
          dir="ltr"
          required
          size="xl"
          class="w-full"
          color="neutral"
          :ui="{ base: 'h-12 rounded-2xl bg-gray-100 dark:bg-gray-800/60 border border-black/10 dark:border-white/10 text-black dark:text-white transition-all duration-200 focus:border-black dark:focus:border-white' }"
        />
      </div>

      <p v-if="error" class="text-sm text-red-500">{{ error }}</p>

      <UButton
        type="submit"
        :loading="isLoading"
        block
        size="xl"
        color="neutral"
        class="mt-2 h-12 rounded-full font-satoshiM justify-center bg-black text-white dark:bg-white dark:text-black hover:opacity-90 transition-all"
      >
        {{ t('auth.registerTitle') }}
      </UButton>
    </form>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'auth',
})

const auth = useAuthStore()
const localePath = useLocalePath()
const { t } = useI18n()

const name = ref('')
const email = ref('')
const password = ref('')
const error = ref('')
const isLoading = ref(false)

const handleRegister = async () => {
  error.value = ''
  isLoading.value = true
  await new Promise(r => setTimeout(r, 500))

  const result = auth.register(name.value, email.value, password.value)
  isLoading.value = false

  if (!result.success) {
    error.value = t(`auth.errors.${result.error}`)
    return
  }
  navigateTo(localePath('/dashboard'))
}

useHead({ title: t('auth.registerTitle') })
</script>