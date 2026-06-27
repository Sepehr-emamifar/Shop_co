<script setup lang="ts">
defineProps<{
  as?: string
}>()
</script>

<template>
  <component
    :is="as || 'div'"
    class="mx-auto w-full max-w-7xl px-4"
  >
    <slot />
  </component>
</template>
