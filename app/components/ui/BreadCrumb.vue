<template>
    <div dir="ltr">
        <UBreadcrumb 
        :items="breadcrumbItems" 
        separator-icon="i-lucide-chevron-right"
        :ui="{
            root: 'py-4',
            list: 'flex-wrap',
            linkLabel: 'font-satoshiR text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors',
            link: 'hover:no-underline',
            separatorIcon: 'text-gray-400 dark:text-gray-600'
        }"
        />
    </div>
</template>

<script setup lang="ts">
import type { BreadcrumbItem } from '@nuxt/ui'

const route = useRoute()
const { t } = useI18n()
const localePath = useLocalePath()

const routeLabels: Record<string, string> = {
    'index': 'breadcrumb.home',
    'products': 'breadcrumb.products',
    'cart': 'breadcrumb.cart',
    'about': 'breadcrumb.about',
    'contact': 'breadcrumb.contact',
    'auth-login': 'breadcrumb.login',
    'auth-signUp': 'breadcrumb.signUp',
    'dashboard': 'breadcrumb.dashboard'
}

const breadcrumbItems = computed<BreadcrumbItem[]>(() => {
    const items: BreadcrumbItem[] = []
    
    items.push({
        label: t('breadcrumb.home'),
        icon: 'i-lucide-home',
        to: localePath('/')
    })

    if (route.name && route.name !== 'index') {
        const cleanRouteName = String(route.name).replace(/___[a-z]{2}$/, '')
        const pathSegments = cleanRouteName.split('-')
        let currentPath = ''

        pathSegments.forEach((segment, index) => {
            currentPath = currentPath ? `${currentPath}-${segment}` : segment
            
            const isLast = index === pathSegments.length - 1
            
            const labelKey = routeLabels[currentPath] || `breadcrumb.${segment}`
            
            items.push({
                label: t(labelKey, segment),
                to: isLast ? undefined : localePath(`/${currentPath.replace('-', '/')}`),
                class: isLast ? 'text-black dark:text-white font-satoshiM' : undefined
            })
        })
    }

    return items
})
</script>
