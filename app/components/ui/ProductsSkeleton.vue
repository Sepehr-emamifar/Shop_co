<template>
  <div>
    <div class="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
      <div
        v-for="n in 6"
        :key="n"
        class="rounded-2xl overflow-hidden bg-card-bg dark:bg-gray-800/50 animate-pulse"
      >
        <div class="aspect-square bg-gray-200 dark:bg-gray-700" />
        <div class="p-4 flex flex-col gap-2">
          <div class="h-4 w-4/5 rounded bg-gray-200 dark:bg-gray-700" />
          <div class="h-3 w-2/5 rounded bg-gray-200 dark:bg-gray-700" />
          <div class="h-5 w-1/3 rounded bg-gray-200 dark:bg-gray-700 mt-1" />
        </div>
      </div>
    </div>

    <div class="sm:hidden flex flex-col gap-3 mb-8">
      <div
        v-for="n in 4"
        :key="n"
        class="flex gap-3 bg-card-bg dark:bg-gray-800/50 rounded-2xl overflow-hidden animate-pulse"
      >
        <div class="w-28 h-28 bg-gray-200 dark:bg-gray-700 shrink-0" />
        <div class="flex flex-col justify-center py-2 pr-2 gap-2 flex-1">
          <div class="h-4 w-4/5 rounded bg-gray-200 dark:bg-gray-700" />
          <div class="h-3 w-1/4 rounded bg-gray-200 dark:bg-gray-700" />
          <div class="h-4 w-1/3 rounded bg-gray-200 dark:bg-gray-700" />
        </div>
      </div>
    </div>
  </div>
</template>
