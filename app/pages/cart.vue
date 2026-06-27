<template>
  <BaseContainer class="py-6">
    <ClientOnly>
      <UiBreadCrumb class="mb-6" />
    </ClientOnly>

    <h1 class="font-integralCf text-2xl lg:text-3xl text-black dark:text-white mb-8">
      {{ t('cart.title') }}
    </h1>

    <!-- Skeleton -->
    <div
      v-if="!cart.isHydrated"
      class="grid grid-cols-1 lg:grid-cols-12 gap-8"
    >
      <div class="lg:col-span-8 flex flex-col gap-4">
        <div
          v-for="n in 3"
          :key="n"
          class="flex gap-4 p-4 rounded-2xl bg-card-bg dark:bg-gray-800/50 animate-pulse"
        >
          <div class="size-24 sm:size-28 rounded-xl bg-gray-200 dark:bg-gray-700 shrink-0" />
          <div class="flex-1 flex flex-col justify-between min-w-0">
            <div class="flex flex-col gap-2 w-full">
              <div class="h-4 w-3/5 rounded bg-gray-200 dark:bg-gray-700" />
              <div class="h-3 w-2/5 rounded bg-gray-200 dark:bg-gray-700" />
            </div>
            <div class="flex items-center justify-between mt-2">
              <div class="h-8 w-24 rounded-full bg-gray-200 dark:bg-gray-700" />
              <div class="h-4 w-10 rounded bg-gray-200 dark:bg-gray-700" />
            </div>
          </div>
        </div>
      </div>
      <div class="lg:col-span-4">
        <div class="rounded-3xl border border-black/10 dark:border-white/10 p-5 animate-pulse">
          <div class="h-5 w-2/5 rounded bg-gray-200 dark:bg-gray-700 mb-5" />
          <div class="h-16 w-full rounded-2xl bg-gray-200 dark:bg-gray-700 mb-5" />
          <div class="h-12 w-full rounded-full bg-gray-200 dark:bg-gray-700" />
        </div>
      </div>
    </div>

    <!-- Empty -->
    <div
      v-else-if="cart.items.length === 0"
      class="py-24 flex flex-col items-center text-center"
    >
      <UIcon
        name="i-lucide-shopping-cart"
        class="size-12 text-gray-300 dark:text-gray-600 mb-4"
      />
      <p class="font-satoshiM text-lg text-black dark:text-white mb-1">
        {{ t('cart.empty') }}
      </p>
      <p class="text-sm text-gray-500 dark:text-gray-400 mb-6 font-satoshiR">
        {{ t('cart.emptySubtitle') }}
      </p>
      <UButton
        :label="t('cart.startShopping')"
        :to="localePath('/products')"
        class="cursor-pointer rounded-full font-satoshiM px-8 bg-black text-white dark:bg-white dark:text-black hover:scale-[1.03] hover:opacity-90 transition-all duration-200"
        color="neutral"
      />
    </div>

    <!-- Cart content -->
    <div
      v-else
      class="grid grid-cols-1 lg:grid-cols-12 gap-8"
    >
      <!-- Items -->
      <div class="lg:col-span-8 flex flex-col gap-4">
        <div
          v-for="item in cart.items"
          :key="`${item.productId}-${item.color}-${item.size}`"
          class="flex gap-4 p-4 rounded-2xl bg-card-bg dark:bg-gray-800/50 transition-shadow hover:shadow-md dark:hover:shadow-white/5"
        >
          <NuxtLink
            :to="localePath(`/products/${item.productId}`)"
            class="shrink-0"
          >
            <NuxtImg
              :src="item.image"
              :alt="item.name"
              class="size-24 sm:size-28 rounded-xl object-cover hover:opacity-80 transition-opacity duration-200"
              format="webp"
            />
          </NuxtLink>

          <div class="flex-1 flex flex-col justify-between min-w-0">
            <div class="flex items-start justify-between gap-2">
              <div>
                <NuxtLink :to="localePath(`/products/${item.productId}`)">
                  <h3 class="font-satoshiB text-base text-black dark:text-white line-clamp-1 hover:underline">
                    {{ item.name }}
                  </h3>
                </NuxtLink>
                <p class="text-sm text-gray-500 dark:text-gray-400 mt-1 font-satoshiR">
                  {{ item.colorLabel }} · {{ item.size.toUpperCase() }}
                </p>
                <p class="text-sm text-gray-500 dark:text-gray-400 font-satoshiR">
                  {{ t('cart.unitPrice', { price: item.price }) }}
                </p>
              </div>
              <UButton
                icon="i-lucide-trash-2"
                variant="ghost"
                color="error"
                size="sm"
                aria-label="Remove"
                class="cursor-pointer hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors duration-200"
                @click="cart.removeItem(item.productId, item.color, item.size)"
              />
            </div>

            <div class="flex items-center justify-between mt-2">
              <div
                class="flex items-center border border-black/15 dark:border-white/15 rounded-full"
                dir="ltr"
              >
                <button
                  type="button"
                  class="size-8 flex items-center justify-center text-black dark:text-white cursor-pointer hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-colors duration-200 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent"
                  :disabled="item.quantity <= 1"
                  @click="cart.updateQuantity(item.productId, item.color, item.size, item.quantity - 1)"
                >
                  <UIcon
                    name="i-lucide-minus"
                    class="size-3.5"
                  />
                </button>
                <span class="w-8 text-center text-sm font-satoshiM text-black dark:text-white">{{ item.quantity }}</span>
                <button
                  type="button"
                  class="size-8 flex items-center justify-center text-black dark:text-white cursor-pointer hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-colors duration-200 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent"
                  :disabled="item.quantity >= maxStockFor(item)"
                  @click="cart.updateQuantity(item.productId, item.color, item.size, item.quantity + 1)"
                >
                  <UIcon
                    name="i-lucide-plus"
                    class="size-3.5"
                  />
                </button>
              </div>
              <span class="font-satoshiB text-base text-black dark:text-white">${{ item.price * item.quantity }}</span>
            </div>
          </div>
        </div>

        <UButton
          :label="t('cart.clearCart')"
          variant="ghost"
          color="error"
          size="sm"
          class="self-start mt-2 cursor-pointer font-satoshiM hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors duration-200"
          @click="cart.clearCart"
        />
      </div>

      <!-- Summary -->
      <div class="lg:col-span-4">
        <div class="rounded-3xl border border-black/10 dark:border-white/10 p-5 sticky top-4">
          <h2 class="font-satoshiB text-lg text-black dark:text-white mb-4">
            {{ t('cart.orderSummary') }}
          </h2>

          <!-- Address selection -->
          <div class="mb-5">
            <p class="font-satoshiM text-sm text-black dark:text-white mb-2">
              {{ t('cart.selectAddress') }}
            </p>

            <div
              v-if="addresses.addresses.length === 0"
              class="text-sm text-gray-500 dark:text-gray-400 font-satoshiR rounded-xl bg-gray-50 dark:bg-white/5 p-3"
            >
              {{ t('cart.noAddressYet') }}
              <NuxtLink
                :to="localePath('/dashboard?tab=addresses')"
                class="underline font-satoshiM text-black dark:text-white hover:opacity-70 transition-opacity"
              >
                {{ t('dashboard.addAddress') }}
              </NuxtLink>
            </div>

            <div
              v-else
              class="flex flex-col gap-2"
            >
              <button
                v-for="addr in addresses.addresses"
                :key="addr.id"
                type="button"
                class="flex items-start gap-3 p-3 rounded-xl border text-start cursor-pointer transition-all duration-200"
                :class="selectedAddressId === addr.id
                  ? 'border-black dark:border-white bg-black/5 dark:bg-white/5'
                  : 'border-black/10 dark:border-white/10 hover:border-black/30 dark:hover:border-white/30'"
                @click="selectAddress(addr.id)"
              >
                <span
                  class="mt-0.5 size-4 rounded-full border shrink-0 flex items-center justify-center transition-colors duration-200"
                  :class="selectedAddressId === addr.id ? 'border-black dark:border-white bg-black dark:bg-white' : 'border-gray-400 dark:border-gray-600'"
                >
                  <UIcon
                    v-if="selectedAddressId === addr.id"
                    name="i-lucide-check"
                    class="size-2.5 text-white dark:text-black"
                  />
                </span>
                <span class="min-w-0">
                  <span class="block font-satoshiM text-sm text-black dark:text-white">{{ addr.title }}</span>
                  <span class="block text-xs text-gray-500 dark:text-gray-400 font-satoshiR line-clamp-1">
                    {{ addr.city }} — {{ addr.details }}
                  </span>
                </span>
              </button>
            </div>
          </div>

          <USeparator class="mb-4" />

          <div class="flex items-center justify-between text-sm mb-2">
            <span class="text-gray-600 dark:text-gray-400 font-satoshiR">{{ t('cart.subtotal') }}</span>
            <span class="text-black dark:text-white font-satoshiM">${{ cart.totalPrice }}</span>
          </div>
          <div class="flex items-center justify-between text-sm mb-4">
            <span class="text-gray-600 dark:text-gray-400 font-satoshiR">{{ t('cart.shipping') }}</span>
            <span class="text-black dark:text-white font-satoshiM">{{ t('cart.free') }}</span>
          </div>

          <USeparator class="mb-4" />

          <div class="flex items-center justify-between mb-6">
            <span class="font-satoshiB text-base text-black dark:text-white">{{ t('cart.total') }}</span>
            <span class="font-satoshiB text-xl text-black dark:text-white">${{ cart.totalPrice }}</span>
          </div>

          <UButton
            :label="t('cart.checkout')"
            block
            size="xl"
            class="cursor-pointer rounded-full font-satoshiM justify-center bg-black text-white dark:bg-white dark:text-black hover:scale-[1.02] hover:opacity-90 transition-all duration-200"
            color="neutral"
            @click="handleCheckout"
          />
        </div>
      </div>
    </div>
  </BaseContainer>
</template>

<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const cart = useCartStore()
const orders = useOrdersStore()
const addresses = useAddressesStore()
const auth = useAuthStore()
const toast = useToast()
const { getById } = useProducts()

const selectedAddressId = ref<string | null>(null)

const selectAddress = (id: string) => {
  selectedAddressId.value = id
}

const maxStockFor = (item: { productId: number, color: string }) => {
  const product = getById(item.productId)
  const colorVariant = product?.colors.find(c => c.value === item.color)
  const rawStock = colorVariant?.stock ?? 0
  const alreadyOrdered = orders.quantityOrderedForColor(item.productId, item.color)
  return Math.max(0, rawStock - alreadyOrdered)
}

const handleCheckout = () => {
  if (!auth.isAuthenticated) {
    navigateTo(localePath('/auth/login'))
    return
  }

  if (!selectedAddressId.value) {
    toast.add({
      title: t('cart.addressRequired'),
      icon: 'i-lucide-map-pin',
      color: 'error'
    })
    return
  }

  orders.placeOrder(cart.items, cart.totalPrice, selectedAddressId.value)
  cart.clearCart()
  navigateTo(localePath('/dashboard?tab=orders'))
}

useHead({ title: `Shop.co - ${t('cart.title')}` })
</script>
