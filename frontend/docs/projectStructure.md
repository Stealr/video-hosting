## Структура проекта

```
src/
├── react/        # содержит всё, что относится непосредственно к React-приложению
│   ├── app/
│   │   ├── App.tsx        # главный компонент приложения
│   │   ├── Provider.tsx   # провайдеры контекстов
│   │   ├── router.jsx     # конфигурация маршрутизации
│   │   ├── routerPaths.ts # константы путей
│   │   ├── layouts/       # компоненты-шаблоны для страниц
│   │   │   ├── MainLayout/     # содержит Header и Sidebar
│   │   │   └── MediaLayout/    # содержит список навигационных тегов
│   │   └── routes/        # страницы приложения
│   │       ├── AuthForm/       # формы авторизации и регистрации
│   │       ├── Home/           # главная страница
│   │       ├── MediaFeedPage/  # страницы медиа-контента
│   │       ├── SearchResults/  # результаты поиска
│   │       ├── Viewers/        # просмотр медиа
│   │       └── NotFound/       # страница 404
│   ├── components/        # глобальные переиспользуемые компоненты
│   │   ├── cards/              # карточки контента
│   │   ├── containers/         # контейнеры для компоновки
│   │   ├── ContentLayouts/     # макеты для отображения контента
│   │   ├── features/           # комплексные функциональные компоненты
│   │   │   ├── CommentSection/ # секция комментариев
│   │   │   └── VideoPlayer/    # видеоплеер
│   │   ├── inputs/             # элементы ввода и кнопки
│   │   ├── lib/                # атомарные переиспользуемые компоненты
│   │   │   ├── Avatar/
│   │   │   └── Tag/
│   │   └── ui/                 # UI компоненты высокого уровня
│   │       ├── Header/
│   │       ├── Sidebar/
│   │       ├── Overlay/
│   │       └── Popups/
│   │           ├── Modal/
│   │           └── Popover/
│   ├── hooks/             # глобальные переиспользуемые React-хуки
│   │   ├── api/               # хуки для работы с API
│   │   │   └── ml/            # хуки для ML API
│   │   ├── useKeyDown.ts
│   │   ├── useLockScroll.ts
│   │   ├── useModal.ts
│   │   ├── usePopover.ts
│   │   └── useWindowWidth.js
│   ├── services/          # сервисный слой для работы с API
│   │   ├── apiClient.ts       # конфигурация Axios клиента
│   │   ├── apiConfig.js       # endpoints и URL конфигурация
│   │   ├── queryKeys.js       # ключи для кэширования TanStack Query
│   │   └── api/               # API функции
│   │       ├── gateway/       # API endpoints gateway
│   │       └── ml/            # ML API endpoints
│   ├── stores/            # React контексты для глобального состояния
│   │   ├── authContext.jsx
│   │   ├── ModalContext.tsx
│   │   └── PopoverContext.tsx
│   ├── mock/              # моковые данные для разработки
│   │   └── Data/
│   └── helpers/           # вспомогательные утилиты (если есть)
├── assets/                # статические ресурсы
│   ├── images/
│   │   └── mockImages/
│   └── svg/               # SVG иконки
│       ├── header/
│       ├── sidebar/
│       └── popapsContent/
├── styles/                # глобальные стили
│   ├── _reset.scss            # сброс стилей браузера
│   ├── _fonts.scss            # подключение шрифтов
│   ├── _global.scss           # глобальные стили и классы
│   ├── _typography.scss       # типографика
│   ├── _css-variables.scss    # CSS переменные
│   ├── _media.scss            # медиа-запросы
│   ├── index.scss             # главный файл стилей
│   ├── mixins.scss            # SCSS миксины
│   ├── variables.scss         # SCSS переменные
│   └── media/                 # медиа-запросы для страниц (устаревшее)
└── types/                 # TypeScript типы и интерфейсы
    ├── api.ts                 # типы для API
    ├── AdCards.ts
    └── VideoCard.ts
```

### Структура компонента страницы
```
routes/
└── NameOfPage/
    ├── NameOfPage.tsx             # основной файл страницы
    ├── NameOfPage.module.scss     # стили страницы
    ├── components/                # локальные компоненты страницы
    │   ├── ComponentName/
    │   │   ├── ComponentName.tsx
    │   │   └── ComponentName.module.scss
    │   └── ...
    ├── hooks/                     # локальные хуки (опционально)
    └── utils.ts                   # вспомогательные функции (опционально)
```

### Структура переиспользуемого компонента
```
components/
└── ComponentName/
    ├── ComponentName.tsx
    ├── ComponentName.module.scss
    ├── ComponentName.stories.tsx  # Storybook истории (опционально)
    └── components/                # вложенные компоненты (при необходимости)
```
