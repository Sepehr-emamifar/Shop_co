<template>
  <div class="space-y-6">
    <!-- Slider -->
    <div class="px-1">
      <USlider
        :model-value="modelValue"
        :min="min"
        :max="max"
        :step="step"
        color="neutral"
        @update:model-value="handleSliderUpdate"
        class="cursor-pointer"
      />
    </div>

    <!-- Price Inputs -->
    <div class="flex items-center gap-3">
      <div class="flex-1">
        <UInput
          :model-value="modelValue[0]"
          type="number"
          size="sm"
          :min="min"
          :max="max"
          :placeholder="t('filterSideBar.priceMin')"
          @update:model-value="updateMin"
          color="neutral"
        >
          <template #leading>
            <span class="text-gray-500 text-xs">$</span>
          </template>
        </UInput>
      </div>
      
      <span class="text-gray-400 text-sm">-</span>
      
      <div class="flex-1">
        <UInput
          :model-value="modelValue[1]"
          type="number"
          size="sm"
          :min="min"
          :max="max"
          :placeholder="t('filterSideBar.priceMax')"
          @update:model-value="updateMax"
          color="neutral"
        >
          <template #leading>
            <span class="text-gray-500 text-xs">$</span>
          </template>
        </UInput>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  modelValue: number[]
  min?: number
  max?: number
  step?: number
}

const props = withDefaults(defineProps<Props>(), {
  min: 0,
  max: 500,
  step: 10
})

const emit = defineEmits<{
  'update:modelValue': [value: number[]]
}>()

const { t } = useI18n()

const handleSliderUpdate = (value: number[] | undefined) => {
  if (value && Array.isArray(value)) {
    emit('update:modelValue', value)
  }
}

const updateMin = (value: number | string) => {
  const numValue = Number(value)
  const maxValue = props.modelValue[1] ?? props.max
  
  if (numValue <= maxValue) {
    emit('update:modelValue', [numValue, maxValue])
  }
}

const updateMax = (value: number | string) => {
  const numValue = Number(value)
  const minValue = props.modelValue[0] ?? props.min
  
  if (numValue >= minValue) {
    emit('update:modelValue', [minValue, numValue])
  }
}
</script>
