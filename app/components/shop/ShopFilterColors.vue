<template>
  <div class="grid grid-cols-5 gap-3">
    <button
      v-for="color in colors"
      :key="color.value"
      type="button"
      :class="[
        'relative size-9 rounded-full transition-transform duration-200 cursor-pointer',
        color.class,
        modelValue.includes(color.value) ? 'scale-110' : 'hover:scale-105'
      ]"
      :title="color.name"
      @click="toggleColor(color.value)"
    >
      <!-- Checkmark -->
      <UIcon
        v-if="modelValue.includes(color.value)"
        name="i-lucide-check"
        :class="[
          'absolute inset-0 m-auto size-4',
          color.value === 'white' || color.value === 'yellow' ? 'text-black' : 'text-white'
        ]"
      />
      
      <!-- Selected Ring -->
      <span
        v-if="modelValue.includes(color.value)"
        :class="[
          'absolute inset-0 rounded-full ring-2 ring-offset-2',
          color.value === 'white' ? 'ring-gray-400' : 'ring-black dark:ring-white'
        ]"
      />
    </button>
  </div>
</template>

<script setup lang="ts">
interface Color {
  name: string
  value: string
  class: string
}

interface Props {
  modelValue: string[]
  colors: Color[]
}

const props = defineProps<Props>()
const emit = defineEmits<{
  'update:modelValue': [value: string[]]
}>()

const toggleColor = (value: string) => {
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