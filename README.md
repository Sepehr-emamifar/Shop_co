# Shop.co

A modern e-commerce clothing store frontend, built as a portfolio project to demonstrate clean architecture, real-world UX patterns, and bilingual (English/Farsi) support with full RTL handling.

> **Note:** This is a frontend portfolio project. There is no real backend — all data (products, users, orders) is mocked and persisted to `localStorage`. It is not intended for production use or real transactions.

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Nuxt 4 (Vue 3, Composition API, `<script setup>`) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| UI Components | Nuxt UI |
| State | Pinia |
| i18n | `@nuxtjs/i18n` (English + Farsi, RTL support) |
| Images | `@nuxt/image` (NuxtImg) |
| Data | Local TypeScript mock data — no backend |

---

## Features

### 🛍️ Shopping experience
- Home page with hero, brands, new arrivals, top selling, browse-by-style, and testimonials sections
- Product listing with sidebar filters (category, price range, color, size, style), sort (featured, newest, most popular, price, top rated), and pagination
- Filters are synced to the URL via query params — the page is shareable and refresh-safe
- Responsive layouts: grid view on desktop, horizontal list on mobile
- Functional product search with debounced input, capped result count for performance
- Product detail page with per-color/size selection, quantity stepper, and **real stock validation** that accounts for items already in other users' carts and past orders

### 🛒 Cart & Orders
- Cart state in Pinia, keyed by product + color + size (so a user can hold multiple variants of the same product at once)
- Hover preview dropdown on the navbar cart icon
- Skeleton loading state while the cart hydrates from `localStorage`, to avoid an empty-cart flash on refresh
- Address selection required before checkout, with a toast prompt if skipped
- Orders are recorded and viewable from the dashboard; stock is derived (never mutated) by subtracting cart + order quantities from the original count — keeping data normalized and avoiding stale state on refresh

### 👤 Authentication & Dashboard
- Mock authentication (register/login) persisted to `localStorage` — no real backend, but a fully working session flow
- Auth-protected dashboard via route middleware
- Dashboard with profile (editable name), order history, and address book (add/remove, modal form)
- Logout, and session restored automatically on page refresh

### 🌍 Internationalization
- Full English/Farsi support with automatic RTL layout switching
- Locale-aware fonts (Latin + Persian typefaces swapped via CSS custom properties on `dir="rtl"`)
- All user-facing strings localized, including pluralization-sensitive phrases (e.g. unit pricing) built with i18n interpolation rather than hardcoded word order

### 🎨 UI/UX details
- Dark-mode-first design with full light mode support
- Custom typography: Integral CF for display headings, Satoshi (Persian: Parastoo) for UI/body text
- Consistent skeleton loading states for async/hydrated data (cart, product grid, filters)
- Empty states for cart and filtered product results
- Debounced URL updates for continuous inputs (price range slider) to avoid re-render thrashing
- Custom 404/error page matching the site's visual language

---

## Architecture Notes

A few of the more deliberate decisions, for anyone reading the code:

- **Single source of truth for products** — `data/products.ts`, typed via `types/product.ts`. All product logic (filtering, sorting, pagination, lookups) lives in the `useProducts` composable; pages and components never touch raw data directly.
- **Derived state over duplicated state** — remaining stock is always *calculated* (`raw stock − in cart − in past orders`) rather than mutated on the product object. Mutating a static import wouldn't survive a page refresh anyway, and derivation keeps there from being two sources of truth to keep in sync.
- **URL as state** — product filters, sort, and pagination all live in the URL query string via `useProductFilters`, making any filtered view shareable and refresh-safe.
- **Hydration-safe localStorage state** — cart, auth, and orders all expose an `isHydrated` flag so the UI can distinguish "haven't checked storage yet" from "checked, and it's genuinely empty," avoiding a flash of incorrect empty state on every page load.
- **Debounce at the boundary, not the source** — continuous inputs (price slider, search box) update local UI state immediately for responsiveness, but only push to the URL/computation layer after a short delay, keeping the UI snappy without spamming navigation or recomputing filtered lists on every pixel of movement.

---

## What's Not Implemented (by design)

This project intentionally stops short of:
- A real payment/checkout flow
- A real backend (Supabase or otherwise) — all data is mocked client-side
- An admin dashboard

These were out of scope for the goal of this project: demonstrating frontend architecture and UX craft, not building a production storefront.

---

## Getting Started

```bash
# install dependencies
npm install

# start the dev server (http://localhost:3000)
npm run dev

# build for production
npm run build
```

This project uses **npm**. If you see a `pnpm-lock.yaml` or similar in your clone, delete it and reinstall with npm — the project is pinned to npm via the `packageManager` field in `package.json`.

---

## Project Structure

```
app/
├── components/      # UI components, organized by feature/domain
├── composables/      # useProducts, useProductFilters, etc.
├── data/            # Mock product data
├── layouts/         # default, auth, dashboard
├── middleware/       # auth route guard
├── pages/           # file-based routing
├── plugins/         # client-only store hydration (cart, auth, orders, addresses)
├── stores/          # Pinia stores
└── types/           # Shared TypeScript types
i18n/locales/        # en.json, fa.json
```

---

## Author

Sepehr — https://github.com/Sepehr-emamifar