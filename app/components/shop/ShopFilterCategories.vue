<template>
  <div class="space-y-3">
    <label
      v-for="cat in categories"
      :key="cat.value"
      class="flex items-center justify-between group cursor-pointer"
    >
      <span class="flex items-center gap-2 flex-1">
        <input
          type="checkbox"
          :checked="modelValue.includes(cat.value)"
          class="size-4 rounded border-gray-300 text-black focus:ring-black dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:focus:ring-white cursor-pointer"
          @change="toggleCategory(cat.value)"
        >
        <span class="text-sm text-gray-700 dark:text-gray-300 group-hover:text-black dark:group-hover:text-white transition-colors">
          {{ cat.label }}
        </span>
      </span>
      <span class="text-xs text-gray-500 dark:text-gray-400">
        {{ cat.count }}
      </span>
    </label>
  </div>
</template>

<script setup lang="ts">
interface Category {
  label: string
  value: string
  count: number
}

interface Props {
  modelValue: string[]
  categories: Category[]
}

const props = defineProps<Props>()
const emit = defineEmits<{
  'update:modelValue': [value: string[]]
}>()

const toggleCategory = (value: string) => {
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
