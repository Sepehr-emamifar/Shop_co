<template>
  <section class="bg-black w-full py-8 sm:py-10 lg:py-12">
    <UMarquee 
      :repeat="5" 
      :reverse="false"
      :overlay="false"

      class="[&>div]:gap-12 sm:[&>div]:gap-16 lg:[&>div]:gap-20 flex"
    >
      <NuxtImg 
        v-for="brand in brands" 
        :key="brand.name"
        :src="brand.logo" 
        :alt="`${brand.name} logo`"
        class="h-8 sm:h-8 lg:h-9 w-auto object-contain brightness-0 invert opacity-90 hover:opacity-100 transition-opacity"
        sizes=""
      />
    </UMarquee>
  </section>
</template>

<script setup lang="ts">
const brands = [
  { name: 'Versace', logo: '/image/brands/versace.png' },
  { name: 'Zara', logo: '/image/brands/zara.png' },
  { name: 'Gucci', logo: '/image/brands/gucci.png' },
  { name: 'Prada', logo: '/image/brands/prada.png' },
  { name: 'Calvin Klein', logo: '/image/brands/calvinKlein.png' }
]
</script>