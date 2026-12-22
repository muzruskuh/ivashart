# Портфолио ivashart — наполняющие чаты

Этот проект — статическое портфолио, сборка Astro. Наполняющие чаты
**не правят** `.astro`-файлы и стили. Они создают и обновляют **один и только один файл**:

    src/content/projects/<slug>.md
    public/images/<slug>/<cover-and-gallery>.jpg

и заполнение frontmatter по контракту в README.md.

## Что делает наполняющий чат

1. Создаёт `src/content/projects/<slug>.md` (slug — короткий латиницей, без пробелов).
2. Кладёт cover-изображение в `public/images/<slug>/cover.jpg` (и gallery), путь указывает в frontmatter.
3. Запускает `npm run build` из папки `portfolio/` и сообщает результат.
4. Не трогает: `src/pages/`, `src/components/`, `src/layouts/`, `src/styles/`, `astro.config.mjs`, `src/content.config.ts`.

## Контракт frontmatter (кратко)

- обязательные: `title`, `year`, `summary`, `cover`
- опциональные: `role`, `category`, `tools`, `gallery`, `link`, `linkLabel`, `client`, `draft`, `order`
- `draft: true` — проект скрыт
- путь `cover` — относительно `public/`, например `brand/cover.jpg`

## Где собирается и что выполняют другие чаты

Корневой чат (или человек) — сборка, проверка, git, деплой на GitHub Pages.
Наполняющие чаты — только содержание.
