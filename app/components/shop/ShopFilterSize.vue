<template>
  <div class="grid grid-cols-3 gap-2">
    <button
      v-for="size in sizes"
      :key="size.value"
      type="button"
      :class="[
        'px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 cursor-pointer',
        modelValue.includes(size.value)
          ? 'bg-black text-white dark:bg-white dark:text-black'
          : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
      ]"
      @click="toggleSize(size.value)"
    >
      {{ size.label }}
    </button>
  </div>
</template>

<script setup lang="ts">
interface Size {
  label: string
  value: string
}

interface Props {
  modelValue: string[]
  sizes: Size[]
}

const props = defineProps<Props>()
const emit = defineEmits<{
  'update:modelValue': [value: string[]]
}>()

const toggleSize = (value: string) => {
  const newValue = [...props.modelValue]
  const index = newValue.indexOf(value)
  
  if (index > -1) {
    newValue.splice(index, 1)
  } else {
    newValue.push(value)
  }
  
  emit('update:modelValue', newValue)
}
</script>
