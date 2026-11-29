# Food Store

A curated online grocery store for fresh fruits, vegetables, dairy, artisan bakery, meat, and beverages with smart filtering and an interactive shopping cart.

**Live Demo:** [https://rss-food-store-2026-dev.github.io/food-store/](https://rss-food-store-2026-dev.github.io/food-store/)

## Key Features

- **Product Catalog:** Browse groceries with real-time search, category filtering, and price range filtering.
- **Interactive Shopping Cart:** Add products, adjust item quantities, remove items, or clear the cart with instant header badge updates.
- **Promo Codes:** Apply discount codes (`SAVE10`, `FRESH20`) with dynamic subtotal, discount, and total recalculation.
- **Persistent State:** Cart items and applied promo codes are automatically saved in `localStorage`.
- **About Page:** Overview of the project concept and team contributions.

## Architecture & Tech Stack

The project follows **Feature-Sliced Design (FSD)** principles (`app`, `pages`, `widgets`, `features`, `entities`, `shared`) to separate business logic from UI components.

- **Language:** TypeScript
- **Bundler & Dev Server:** Vite
- **Testing:** Vitest
- **Code Quality:** ESLint, Prettier, Husky (pre-commit hooks)
- **Deployment:** GitHub Pages via GitHub Actions

## Getting Started

1. Clone the repository:

```bash
git clone [https://github.com/rss-food-store-2026-dev/food-store.git](https://github.com/rss-food-store-2026-dev/food-store.git)
cd food-store
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Available scripts:
   - `npm run dev` — start local Vite development server
   - `npm run build` — type-check with TypeScript and build for production
   - `npm test` — run unit tests with Vitest

## Project Team

- **Viktor Petsko** ([@vitiok2021](https://github.com/Vitiok2021)) — Vite configuration, product entity model and dataset, shopping cart state management (Observer pattern, promo codes, `localStorage` persistence), and interactive cart widget UI.
- **Yauheni Silkou** ([@yauheni-silkou](https://github.com/Yauheni-Silkou)) — Project tooling setup (TypeScript, ESLint, Prettier, Husky), FSD base layout, header navigation, About page, product catalog UI with search and category/price filtering, cart store integration, and visual design system.
