## Стилизация

### Технологии
Проект использует **SCSS** в сочетании с **CSS Modules** для изоляции стилей компонентов.

### CSS Modules

CSS Modules обеспечивают локальную область видимости стилей и предотвращают конфликты имен классов.

**Структура файла стилей:**
```scss
// ComponentName.module.scss
@use '@styles/variables' as *;
@use '@styles/mixins' as m;

.container {
    padding: 1.6rem;
    background-color: $background-primary;
}

.title {
    @include m.wrap-text(2);
    font-size: 1.8rem;
    color: $text-primary;
}

.isActive {
    border: 2px solid $accent-color;
}
```

**Использование в TypeScript компоненте:**
```typescript
import styles from './ComponentName.module.scss';
import clsx from 'clsx';

interface ComponentProps {
    title: string;
    isActive?: boolean;
}

function ComponentName({ title, isActive }: ComponentProps) {
    return (
        <div className={clsx(styles.container, isActive && styles.isActive)}>
            <h2 className={styles.title}>{title}</h2>
        </div>
    );
}
```

### Вариации компонентов с clsx

Для создания вариаций компонентов используйте библиотеку `clsx`:

```typescript
import clsx from 'clsx';
import styles from './Button.module.scss';

interface ButtonProps {
    variant?: 'primary' | 'secondary';
    size?: 'small' | 'medium' | 'large';
    children: React.ReactNode;
}

function Button({ variant = 'primary', size = 'medium', children }: ButtonProps) {
    const buttonClasses = clsx(
        styles.button,
        styles[`variant-${variant}`],
        styles[`size-${size}`]
    );

    return <button className={buttonClasses}>{children}</button>;
}
```

```scss
// Button.module.scss
.button {
    border: none;
    border-radius: 0.8rem;
    cursor: pointer;
    transition: all 0.3s ease;
}

.variant-primary {
    background-color: $primary-color;
    color: $white;
    
    &:hover {
        background-color: $primary-color-hover;
    }
}

.variant-secondary {
    background-color: $secondary-color;
    color: $text-primary;
}

.size-small {
    padding: 0.8rem 1.6rem;
    font-size: 1.4rem;
}

.size-medium {
    padding: 1.2rem 2.4rem;
    font-size: 1.6rem;
}
```

### Единицы измерения

В глобальных стилях установлено `font-size: 62.5%`, что делает **1rem = 10px**.

> [!IMPORTANT]
> Используйте **rem** везде, кроме:
> - Границ медиа-запросов (`@media`)
> - Очень тонких элементов (например, `border: 1px`)

**Примеры:**
```scss
.card {
    padding: 1.6rem;        // 16px
    font-size: 1.4rem;      // 14px
    border: 1px solid;      // Исключение - используем px
    border-radius: 0.8rem;  // 8px
}
```

### Цвета

Цвета определены в `src/styles/variables.scss` как SCSS переменные:

```scss
// variables.scss
$primary-color: #4007bf;
$background-primary: #1a1a1a;
$text-primary: #ffffff;
$border-color: #333333;
```

**Использование:**
```scss
@use '@styles/variables' as *;

.card {
    background-color: $background-primary;
    color: $text-primary;
}
```

> [!NOTE]
> В будущем планируется переход на CSS переменные (`var(--color-name)`) для поддержки динамической смены тем.

### Типографика

Типография реализуется через mixins. Они определены в `src/styles/_typography.scss`:

пример использования
``` scss
@use '@styles/typography' as f;

.description {
    @include f.body-small;
    color: $transparency-main-text-dark;
}
```

### Миксины (Mixins)

Переиспользуемые миксины находятся в `src/styles/mixins.scss`.

**Доступные миксины:**

#### 1. Обрезка текста
```scss
@use '@styles/mixins' as m;

.description {
    @include m.wrap-text(2); // Обрезать после 2 строк
}
```

#### 2. Медиа-запросы
```scss
@use '@styles/mixins' as m;

.container {
    padding: 3.2rem;
    
    @include m.max-media('tablet') {
        padding: 1.6rem;
    }
    
    @include m.max-media('mobile') {
        padding: 0.8rem;
    }
}
```

### Медиа-запросы

Границы брейкпоинтов определены в `src/styles/variables.scss`:

```scss
$media-sizes: (
    'mobile': 768px,
    'tablet': 1024px,
    'desktop': 1440px,
);
```

**Использование:**
```scss
@use '@styles/variables' as *;
@use '@styles/mixins' as m;

.grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 2.4rem;
    
    @include m.max-media('desktop') {
        grid-template-columns: repeat(3, 1fr);
    }
    
    @include m.max-media('tablet') {
        grid-template-columns: repeat(2, 1fr);
        gap: 1.6rem;
    }
    
    @include m.max-media('mobile') {
        grid-template-columns: 1fr;
    }
}
```

### z-index

Глобальные z-index значения определены в `src/styles/variables.scss`:

```scss
$z-index-header: 100;
$z-index-overlay: 200;
$z-index-modal: 300;
$z-index-tooltip: 400;
```

**Использование:**
```scss
@use '@styles/variables' as *;

.header {
    z-index: $z-index-header;
}

.modal {
    z-index: $z-index-modal;
}
```

### Кроссбраузерность

Для автоматического добавления вендорных префиксов настроен **autoprefixer** (конфигурация в `.postcssrc.json`).

Не нужно вручную добавлять префиксы типа `-webkit-`, `-moz-` и т.д.

```scss
// Вы пишете:
.container {
    display: flex;
    user-select: none;
}

// Autoprefixer автоматически добавит:
.container {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    user-select: none;
}
```

### Глобальные стили

Структура глобальных стилей:

- `_reset.scss` - сброс стандартных стилей браузера
- `_fonts.scss` - подключение шрифтов
- `_global.scss` - глобальные стили и утилиты
- `_typography.scss` - классы типографики
- `_css-variables.scss` - CSS переменные
- `_media.scss` - глобальные медиа-запросы
- `mixins.scss` - переиспользуемые миксины
- `variables.scss` - SCSS переменные
- `index.scss` - главный файл, импортирующий все остальные

### Лучшие практики

1. **Используйте CSS Modules** для всех новых компонентов
2. **Именуйте классы в camelCase** при использовании CSS Modules
3. **Используйте rem** вместо px для размеров
4. **Импортируйте переменные и миксины** в каждом файле стилей через `@use`
5. **Не используйте глобальные классы** внутри CSS Modules (кроме типографики)
6. **Группируйте связанные стили** вместе
7. **Используйте SCSS переменные** для цветов и повторяющихся значений
