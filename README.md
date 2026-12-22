# Portfolio — дизайн-портфолио

Статический сайт-портфолио, сборка на **Astro 7**, хостинг — **GitHub Pages** (`ivashart.ru`).

## Структура

```
src/
  content/projects/    # .md файлы — наполнение проектами (этим занимаются наполняющие чаты)
  content.config.ts    # схема данных проекта — контракт
  pages/index.astro    # главная: сетка проектов + контакты
  pages/projects/[id].astro  # детальная страница проекта
  layouts/Base.astro   # базовый каркас
  components/ProjectCard.astro  # карточка проекта
  styles/global.css    # глобальные стили
public/images/        # изображения проектов (cover и gallery)
astro.config.mjs
```

## Контракт: как добавить проект

Каждый проект — один файл `src/content/projects/<slug>.md` в формате Markdown с frontmatter.

```md
---
title: Название проекта
year: 2026
role: Дизайнер (опц., по умолч. "Дизайн")
category: Брендинг / Web / App / Печать (опц.)
tools: [Figma, After Effects]     # список строк
summary: Короткое описание (1–2 предложения).
cover: slug/cover.jpg              # путь к картинке в public/images/
gallery: [slug/1.jpg, slug/2.jpg]  # опц.
link: https://example.com/          # опц., внешняя ссылка
linkLabel: Смотреть кейс            # опц.
client: Клиент (опц.)
draft: false                        # true — скрыть с сайта
order: 0                            # сортировка (выше = раньше)
---

Текст кейса (опц.) — описание задачи, процесса, результата.
```

Правила:
- **Один проект = один файл.** Slug в файле используется как URL (`/projects/<slug>/`).
- Изображения класть в `public/images/<slug>/` — путь в frontmatter указывать относительно `public/`.
- Сборка проверяется командой `npm run build` (из папки `portfolio/`). Черновик (`draft: true`) не попадёт в сборку.
- Наполнение — ответственность наполняющих чатов: они создают/обновляют только свои `.md` и изображения.

## Команды

```bash
npm install       # установка зависимостей
npm run dev       # локальный просмотр
npm run build     # сборка в dist/
npm run preview   # просмотр сборки локально
```

## Деплой

GitHub Pages + GitHub Actions: push в `main` → сборка → публикация `dist/`.
Домен `ivashart.ru` настраивается в настройках репозитория (Custom domain).
