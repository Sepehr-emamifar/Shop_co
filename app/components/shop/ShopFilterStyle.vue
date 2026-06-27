<template>
  <div class="space-y-2">
    <button
      v-for="style in styles"
      :key="style.value"
      type="button"
      :class="[
        'w-full px-4 py-3 text-left rounded-lg transition-all duration-200 flex items-center justify-between group cursor-pointer',
        modelValue.includes(style.value)
          ? 'bg-black text-white dark:bg-white dark:text-black'
          : 'bg-gray-50 text-gray-700 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
      ]"
      @click="toggleStyle(style.value)"
    >
      <span class="text-sm font-medium">{{ style.label }}</span>
      <UIcon
        v-if="modelValue.includes(style.value)"
        name="i-lucide-check"
        class="size-4"
      />
    </button>
  </div>
</template>

<script setup lang="ts">
interface Style {
  label: string
  value: string
}

interface Props {
  modelValue: string[]
  styles: Style[]
}

const props = defineProps<Props>()
const emit = defineEmits<{
  'update:modelValue': [value: string[]]
}>()

const toggleStyle = (value: string) => {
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
