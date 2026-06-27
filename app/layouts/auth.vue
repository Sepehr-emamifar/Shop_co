<template>
  <div class="min-h-screen relative overflow-hidden bg-white dark:bg-black">
    <div class="absolute inset-0 pointer-events-none">
      <div class="absolute -top-32 -start-32 size-96 rounded-full bg-black/5 dark:bg-white/10 blur-3xl" />
      <div class="absolute -bottom-32 -end-32 size-112 rounded-full bg-black/5 dark:bg-white/5 blur-3xl" />
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,0,0,0.04),transparent_60%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06),transparent_60%)]" />
    </div>

    <header class="relative z-10 flex items-center justify-between px-6 py-6 max-w-7xl mx-auto">
      <NuxtLink
        :to="localePath('/')"
        class="font-integralCf text-xl lg:text-2xl text-black dark:text-white"
      >
        {{ t('common.home') }}
      </NuxtLink>
      <div class="flex items-center gap-2">
        <LayoutHeaderLanguageSwitcher class="text-black dark:text-white" />
        <UColorModeButton class="text-black dark:text-white" />
      </div>
    </header>

    <div class="relative z-10 flex justify-center px-4 pb-16 pt-4">
      <div class="w-full max-w-md">
        <AuthCard>
          <AuthTabs />
          <Transition
            name="auth-fade"
            mode="out-in"
          >
            <div :key="route.path">
              <slot />
            </div>
          </Transition>
        </AuthCard>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
</script>

<style scoped>
.auth-fade-enter-active,
.auth-fade-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.auth-fade-enter-from {
  opacity: 0;
  transform: translateY(6px);
}
.auth-fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
