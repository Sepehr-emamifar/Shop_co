<template>
  <div
    class="flex justify-center"
    dir="ltr"
  >
    <UPagination
      v-model:page="page"
      :total="total"
      :items-per-page="itemsPerPage"
      active-color="neutral"
    />
  </div>
</template>

<script setup lang="ts">
const page = defineModel<number>({ default: 1 })

defineProps<{
  total: number
  itemsPerPage?: number
}>()
</script>
