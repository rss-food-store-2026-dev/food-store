# Командный проект и интервью — Food Store

## Участники команды
- **Кандидат (автор PR):** [Vitiok2021](https://github.com/Vitiok2021)
- **Напарник:** [Yauheni-Silkou](https://github.com/Yauheni-Silkou)

## Ссылки
- **Деплой приложения:** https://rss-food-store-2026-dev.github.io/food-store/
- **Репозиторий:** https://github.com/rss-food-store-2026-dev/food-store
- **Доска задач:** https://github.com/orgs/rss-food-store-2026-dev/projects/1
- **Запись интервью (часть 1):** https://drive.google.com/file/d/1J9ivIQejBridzk5uKz4U0JiDDOUzGhKR/view?usp=sharing
- **Запись интервью (часть 2):** https://drive.google.com/file/d/14u9risorvhgBXr1GpYRyoOz2jSv4Xz3-/view?usp=sharing

## О проекте и личный вклад
**Food Store** — небольшой интернет-магазин продуктов на TypeScript и Vite, построенный по архитектуре Feature-Sliced Design (FSD). Приложение включает стартовую страницу «О нас» с информацией о проекте и команде, каталог товаров с поиском и фильтрацией, а также корзину с расчётом стоимости, промокодами и сохранением состояния в `localStorage`.

**Что выполнил лично я (`Vitiok2021`):**
- Настроил конфигурацию Vite для корректной сборки и деплоя на GitHub Pages.
- Описал модель данных и список продуктов в слое `entities/product`.
- Реализовал бизнес-логику и стор корзины (`features/cart`) как единый источник правды (Single Source of Truth) с иммутабельным обновлением состояния, сохранением в `localStorage`, поддержкой промокодов (`SAVE10`, `FRESH20`) и подпиской на обновления (`subscribe` / `notify`).
- Создал DOM-виджет корзины (`widgets/cart`) с динамической перерисовкой списка товаров, управлением количеством и расчётом итоговой суммы со скидкой.
- Написал unit-тесты на Vitest для проверки логики применения промокодов (`applyPromoCode`).

## Самооценка по критериям (300 / 300)
- [x] **Знакомство** — 30 / 30
- [x] **Проект и командная работа** — 100 / 100
- [x] **Вопросы о работе над проектом** — 70 / 70
- [x] **Live coding (unit-тесты на Vitest)** — 100 / 100