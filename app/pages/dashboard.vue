<template>
  <BaseContainer class="py-10">
    <h1 class="font-integralCf text-2xl lg:text-3xl text-black dark:text-white mb-8 text-center">
      {{ t('dashboard.title') }}
    </h1>

    <div class="flex justify-center mb-10">
      <div class="flex rounded-full bg-gray-100 dark:bg-white/5 p-1">
        <button
          v-for="tab in tabItems"
          :key="tab.value"
          type="button"
          class="flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-sm font-satoshiM cursor-pointer transition-all duration-200"
          :class="activeTab === tab.value
            ? 'bg-black text-white dark:bg-white dark:text-black shadow-sm'
            : 'text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white'"
          @click="activeTab = tab.value"
        >
          <UIcon
            :name="tab.icon"
            class="size-4"
          />
          {{ tab.label }}
        </button>
      </div>
    </div>

    <!-- Profile -->
    <div
      v-if="activeTab === 'profile'"
      class="max-w-md mx-auto"
    >
      <div class="rounded-3xl bg-card-bg dark:bg-gray-800/50 p-6">
        <div class="flex items-center gap-4 mb-6">
          <div class="size-16 rounded-full bg-black dark:bg-white flex items-center justify-center shrink-0">
            <span class="font-satoshiB text-2xl text-white dark:text-black">
              {{ auth.currentUser?.name?.charAt(0).toUpperCase() }}
            </span>
          </div>
          <div class="min-w-0 flex-1">
            <p class="text-sm text-gray-500 dark:text-gray-400 font-satoshiR truncate">
              {{ auth.currentUser?.email }}
            </p>
          </div>
        </div>

        <div class="mb-2">
          <label class="text-sm font-satoshiM text-black dark:text-white mb-2 block">{{ t('common.name') }}</label>
          <div class="flex items-center gap-2">
            <UInput
              v-model="editableName"
              dir="ltr"
              :disabled="!isEditingName"
              class="flex-1"
              size="lg"
              color="neutral"
              :ui="{ base: 'h-11 rounded-xl bg-white dark:bg-gray-900 border border-black/10 dark:border-white/10 text-black dark:text-white font-satoshiR disabled:opacity-60 transition-all duration-200 focus:border-black dark:focus:border-white' }"
            />
            <UButton
              v-if="!isEditingName"
              icon="i-lucide-pencil"
              variant="ghost"
              color="neutral"
              class="cursor-pointer hover:bg-black/5 dark:hover:bg-white/10 transition-colors duration-200"
              aria-label="Edit name"
              @click="isEditingName = true"
            />
            <UButton
              v-else
              icon="i-lucide-check"
              color="neutral"
              class="cursor-pointer bg-black text-white dark:bg-white dark:text-black hover:opacity-90 transition-all duration-200"
              aria-label="Save name"
              @click="saveName"
            />
          </div>
        </div>
      </div>

      <UButton
        :label="t('common.logout')"
        variant="ghost"
        color="error"
        class="rounded-full mt-6 cursor-pointer font-satoshiM hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors duration-200"
        icon="i-lucide-log-out"
        @click="handleLogout"
      />
    </div>

    <!-- Orders -->
    <div
      v-else-if="activeTab === 'orders'"
      class="max-w-2xl mx-auto"
    >
      <div
        v-if="orders.orders.length === 0"
        class="py-16 flex flex-col items-center text-center"
      >
        <UIcon
          name="i-lucide-package"
          class="size-12 text-gray-300 dark:text-gray-600 mb-4"
        />
        <p class="font-satoshiM text-lg text-black dark:text-white mb-1">
          {{ t('dashboard.noOrders') }}
        </p>
        <UButton
          :label="t('cart.startShopping')"
          :to="localePath('/products')"
          class="cursor-pointer rounded-full font-satoshiM px-8 mt-4 bg-black text-white dark:bg-white dark:text-black hover:scale-[1.03] hover:opacity-90 transition-all duration-200"
          color="neutral"
        />
      </div>

      <div
        v-else
        class="flex flex-col gap-4"
      >
        <div
          v-for="order in orders.orders"
          :key="order.id"
          class="rounded-2xl bg-card-bg dark:bg-gray-800/50 p-5 transition-shadow hover:shadow-md dark:hover:shadow-white/5"
        >
          <div class="flex items-center justify-between mb-4 flex-wrap gap-2">
            <div>
              <p class="font-satoshiB text-sm text-black dark:text-white">
                {{ t('dashboard.orderId') }} #{{ order.id.slice(0, 8) }}
              </p>
              <p class="text-xs text-gray-500 dark:text-gray-400 mt-0.5 font-satoshiR">
                {{ formatDate(order.createdAt) }}
              </p>
            </div>
            <span class="font-satoshiB text-base text-black dark:text-white">${{ order.total }}</span>
          </div>

          <USeparator class="mb-4" />

          <div class="flex flex-col gap-3">
            <div
              v-for="item in order.items"
              :key="`${item.productId}-${item.color}-${item.size}`"
              class="flex items-center gap-3"
            >
              <NuxtImg
                :src="item.image"
                :alt="item.name"
                class="size-12 rounded-lg object-cover shrink-0"
                format="webp"
              />
              <div class="flex-1 min-w-0">
                <p class="font-satoshiM text-sm text-black dark:text-white line-clamp-1">
                  {{ item.name }}
                </p>
                <p class="text-xs text-gray-500 dark:text-gray-400 font-satoshiR">
                  {{ item.colorLabel }} · {{ item.size.toUpperCase() }} · ×{{ item.quantity }}
                </p>
              </div>
              <span class="text-sm font-satoshiM text-black dark:text-white shrink-0">${{ item.price * item.quantity }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Addresses -->
    <div
      v-else
      class="max-w-2xl mx-auto"
    >
      <div class="flex items-center justify-between mb-6">
        <p class="font-satoshiM text-sm text-gray-500 dark:text-gray-400">
          {{ t('dashboard.addressesCount', { count: addresses.addresses.length }) }}
        </p>
        <UButton
          :label="t('dashboard.addAddress')"
          icon="i-lucide-plus"
          class="cursor-pointer rounded-full bg-black text-white dark:bg-white dark:text-black hover:scale-[1.03] hover:opacity-90 transition-all duration-200 font-satoshiM"
          color="neutral"
          @click="modalOpen = true"
        />
      </div>

      <div
        v-if="addresses.addresses.length === 0"
        class="py-16 flex flex-col items-center text-center"
      >
        <UIcon
          name="i-lucide-map-pin"
          class="size-12 text-gray-300 dark:text-gray-600 mb-4"
        />
        <p class="font-satoshiM text-lg text-black dark:text-white">
          {{ t('dashboard.noAddresses') }}
        </p>
      </div>

      <div
        v-else
        class="grid grid-cols-1 gap-4"
        :dir="locale === 'fa' ? 'rtl' : 'ltr' "
      >
        <div
          v-for="addr in addresses.addresses"
          :key="addr.id"
          class="rounded-2xl bg-card-bg dark:bg-gray-800/50 p-5 relative transition-shadow hover:shadow-md dark:hover:shadow-white/5"
        >
          <p class="font-satoshiB text-sm text-black dark:text-white mb-1">
            {{ addr.title }}
          </p>
          <p class="text-sm text-gray-600 dark:text-gray-400 font-satoshiR">
            {{ addr.fullName }}
          </p>
          <p class="text-sm text-gray-600 dark:text-gray-400 font-satoshiR">
            {{ addr.city }} — {{ addr.details }}
          </p>

          <UButton
            icon="i-lucide-trash-2"
            variant="ghost"
            color="error"
            size="sm"
            class="absolute top-3 end-3 cursor-pointer hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors duration-200"
            aria-label="Remove"
            @click="addresses.removeAddress(addr.id)"
          />
        </div>
      </div>

      <DashboardAddressModal v-model:open="modalOpen" />
    </div>
  </BaseContainer>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth', layout: 'dashboard' })

const { t, locale } = useI18n()
const route = useRoute()
const localePath = useLocalePath()
const auth = useAuthStore()
const orders = useOrdersStore()
const addresses = useAddressesStore()

type DashboardTab = 'profile' | 'orders' | 'addresses'

const tabItems: { label: string, icon: string, value: DashboardTab }[] = [
  { label: t('dashboard.profileTab'), icon: 'i-lucide-user', value: 'profile' },
  { label: t('dashboard.ordersTab'), icon: 'i-lucide-package', value: 'orders' },
  { label: t('dashboard.addressesTab'), icon: 'i-lucide-map-pin', value: 'addresses' }
]

const activeTab = ref<DashboardTab>(
  (route.query.tab as DashboardTab) ?? 'profile'
)

const modalOpen = ref(false)
const isEditingName = ref(false)
const editableName = ref(auth.currentUser?.name ?? '')

const saveName = () => {
  auth.updateName(editableName.value)
  isEditingName.value = false
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })

const handleLogout = () => {
  auth.logout()
  navigateTo(localePath('/'))
}

useHead({ title: t('dashboard.title') })
</script>
