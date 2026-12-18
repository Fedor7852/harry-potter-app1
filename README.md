# Harry Potter — Character Gallery

Вёрстка макета из Figma («Проекты React», кадр **Harry Potter**) на React + TypeScript
с использованием Vite и Oxlint.

![Превью страницы](docs/screenshot.png)

## Стек

- [Vite](https://vite.dev/) + [React 19](https://react.dev/) + TypeScript
- Линтер — [Oxlint](https://oxc.rs/docs/guide/usage/linter)
- Стили — обычный CSS: **Flexbox** и **CSS Grid** (без UI-библиотек)
- Шрифт — [Inter](https://rsms.me/inter/) через `@fontsource/inter` (локально, без CDN)
- Данные — открытый API [hp-api.onrender.com](https://hp-api.onrender.com/)

## Запуск

```bash
pnpm install        # или npm install
pnpm dev            # http://localhost:5173
pnpm build          # production-сборка в dist/
pnpm lint           # oxlint
pnpm preview        # предпросмотр production-сборки
```

## Деплой на GitHub Pages

В репозитории есть workflow `.github/workflows/deploy.yml`: при пуше в `main` он
устанавливает зависимости, запускает `oxlint`, собирает проект и публикует `dist`
на GitHub Pages. В настройках репозитория нужно включить
**Settings → Pages → Build and deployment → Source: GitHub Actions**.
Сборка использует относительные пути (`base: './'`), поэтому работает из подпапки
`https://<user>.github.io/<repo>/`.

## Что реализовано

- шапка: заголовок **Harry Potter** и подзаголовок;
- фильтры **Name** (поиск по имени, регистронезависимый) и **School** (выбор факультета);
- сетка карточек: две колонки на десктопе, одна — на узких экранах;
- карточка персонажа: фотография, имя, `Actor`, `Gender`, `House`, `Wand core`, `Alive`;
- если у персонажа нет фотографии или она не загрузилась, показывается заглушка с инициалами;
- состояния загрузки, ошибки запроса и пустого результата;
- адаптив: на ширине до 640px фильтры и карточки перестраиваются в одну колонку.

## Про Flex и Grid

| Селектор | Технология | Что делает |
|---|---|---|
| `.header` | Flex (`flex-direction: column`) | заголовок и подзаголовок друг под другом |
| `.filters` | Grid (`grid-template-columns: 2fr 1fr`) | поле Name шире поля School, как в макете |
| `.filter` | Flex (`column`) | подпись над контролом |
| `.cards` | Grid (`repeat(2, minmax(0, 1fr))`) | две колонки карточек с отступом 16px |
| `.card` | Flex (`column`) | фото, затем текстовый блок |
| `.card__field` | Flex (`row`) | подпись и значение в одной строке |

## Размеры из макета

Кадр 768px, контейнер 768px с полями 40px: заголовок 64px/700, подзаголовок 20px,
подписи 16px `#757575`, поля ввода высотой 40px, карточка 336px, фото 195px,
паддинги карточки 24px, зазор сетки 16px, фон `#f6f6f6`.

## Данные

Список персонажей и их поля приходят с `https://hp-api.onrender.com/api/characters`
(фильтрация и поиск выполняются на клиенте). Фотографии героев отдаются CDN API;
если у персонажа нет фотографии или она не загрузилась, карточка показывает
заглушку с инициалами.

## Структура

```
src/
├── api.ts                    # запрос к API, преобразование полей
├── types.ts                  # типы Character / RawCharacter
├── App.tsx                   # состояние, фильтрация, загрузка
├── App.css                   # стили (Flex + Grid)
├── index.css                 # глобальные стили и сброс
├── main.tsx                  # точка входа, подключение шрифтов
└── components/
    ├── Header.tsx
    ├── Filters.tsx
    ├── CharacterGrid.tsx
    └── CharacterCard.tsx
```
