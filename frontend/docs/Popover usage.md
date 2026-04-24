## Использование

два основных способа работы с Popover:

1. **Через `MenuButton`**
2. **Напрямую через `Popover`** - для кастомных trigger элементов

Все компоненты "content" лежат в папке: `src/react/components/ui/Popups/Popover/popoverContent/`

---

## Вариант 1: Использование MenuButton

`MenuButton` - это обертка над `Popover`, которая упрощает создание кнопок с меню. Управление состоянием (`isOpen`, `setIsOpen`) происходит автоматически внутри компонента.

### 1.1. С опциями меню (menuOptions)

стандартное меню с списком опций

```tsx
import MenuButton from '@components/buttons/MenuButton/MenuButton';
import type { MenuOption } from '@components/buttons/MenuButton';
import PlusIcon from '@assets/svg/plus.svg?react';
import VideocamIcon from '@assets/svg/videocam.svg?react';
import ArticleIcon from '@assets/svg/article.svg?react';

const CREATE_OPTIONS: MenuOption[] = [
    {
        label: 'Добавить видео',
        value: 'add_video',
        icon: VideocamIcon,
    },
    {
        label: 'Добавить статью',
        value: 'add_article',
        icon: ArticleIcon,
    },
    {
        label: 'Удалить',
        value: 'delete',
    },
];

function MyComponent() {
    const handleOptionClick = (option: MenuOption) => {
        console.log('Selected:', option.value);
    };

    return (
        <MenuButton
            icon={PlusIcon}
            menuOptions={CREATE_OPTIONS}
            onOptionClick={handleOptionClick}
            placement="bottom-end"
            sizeOptionIcon="sm" // Размер иконок для всех опций
        >
            Создать
        </MenuButton>
    );
}
```

**Особенности MenuOption:**
- `label` - текст опции
- `value` - уникальный идентификатор
- `icon` - иконка (опционально)
- `onClick` - собственный обработчик (опционально)
- `disabled` - отключить опцию

### 1.2. С кастомным контентом (menuContent)

нестандартный контент

```tsx
import MenuButton from '@components/buttons/MenuButton/MenuButton';
import Bell from '@assets/svg/bell.svg?react';

const NotificationsContent = () => (
    <div>
        <h3>Уведомления</h3>
        <ul>
            <li>Новый комментарий</li>
            <li>Новый подписчик</li>
        </ul>
    </div>
);

function MyComponent() {
    return (
        <MenuButton
            icon={Bell}
            menuContent={<NotificationsContent />}
            placement="bottom-end"
            variant="icon"
        />
    );
}
```

### 1.3. Варианты отображения MenuButton

```tsx
// Вариант 1: Кнопка с текстом и иконкой (variant="default" - по умолчанию)
<MenuButton
    icon={PlusIcon}
    menuOptions={OPTIONS}
>
    Создать
</MenuButton>

// Вариант 2: Только иконка (variant="icon")
<MenuButton
    icon={Bell}
    menuContent={<NotificationsContent />}
    variant="icon"
/>

// Вариант 3: Только текст
<MenuButton menuOptions={OPTIONS}>
    Меню
</MenuButton>
```

---

## Вариант 2: Прямое использование Popover

- Нужен кастомный trigger элемент
- Требуется тонкая настройка поведения
- Нужен контроль над состоянием открытия извне

### 2.1. Базовый пример

```tsx
import { useState } from 'react';
import { Popover } from '@components/ui/Popups/Popover';

function MyComponent() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <Popover
            trigger={<button>Открыть меню</button>}
            content={<div>Содержимое popover</div>}
            isOpen={isOpen}
            onOpenChange={setIsOpen}
            placement="bottom-end"
        />
    );
}
```

### 2.2. С готовым контентом

```tsx
import { useState, lazy } from 'react';
import { Popover } from '@components/ui/Popups/Popover';

const AccountPopup = lazy(
    () => import('@components/ui/Popups/Popover/popoverContent/account/Account')
);

function MyComponent() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <Popover
            trigger={
                <button className="iconBtn">
                    <PersonIcon className="icon" />
                </button>
            }
            content={<AccountPopup />}
            isOpen={isOpen}
            onOpenChange={setIsOpen}
            placement="bottom-end"
        />
    );
}
```

### 2.3. С MenuContent для списка опций

```tsx
import { useState } from 'react';
import { Popover } from '@components/ui/Popups/Popover';
import MenuContent, { type MenuOption } from '@components/ui/Popups/Popover/popoverContent/MenuContent';

const options: MenuOption[] = [
    { label: 'Редактировать', value: 'edit' },
    { label: 'Удалить', value: 'delete', danger: true },
];

function MyComponent() {
    const [isOpen, setIsOpen] = useState(false);

    const handleOptionClick = (option: MenuOption) => {
        console.log(option.value);
        setIsOpen(false); // Закрыть после выбора
    };

    return (
        <Popover
            trigger={<CustomTrigger />}
            content={
                <MenuContent 
                    options={options} 
                    onOptionClick={handleOptionClick} 
                />
            }
            isOpen={isOpen}
            onOpenChange={setIsOpen}
            placement="bottom-start"
        />
    );
}
```

### 2.4. Кастомный trigger элемент

```tsx
import { useState } from 'react';
import { Popover } from '@components/ui/Popups/Popover';

function MyComponent() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <Popover
            trigger={
                <div className="custom-trigger">
                    <Avatar />
                    <span>Профиль</span>
                </div>
            }
            content={<ProfileMenu />}
            isOpen={isOpen}
            onOpenChange={setIsOpen}
            placement="bottom-end"
        />
    );
}
```

**Важно:** Trigger элемент должен уметь принимать `ref` и `onClick`. Если используете кастомный компонент, убедитесь что он форвардит эти пропсы.

---

### Поведение

При открытии popover скролл страницы блокируется путем установки `overflow: hidden` на элементе `body`. При закрытии скролл восстанавливается.

---

## Props

### MenuButton Props

| Prop | Тип | По умолчанию | Описание |
|------|-----|--------------|----------|
| `children` | `ReactNode` | - | Текст кнопки |
| `icon` | `React.ComponentType` | - | Иконка кнопки |
| `menuContent` | `ReactNode` | - | Кастомный контент меню |
| `menuOptions` | `MenuOption[]` | - | Опции для стандартного меню |
| `onOptionClick` | `(option: MenuOption) => void` | - | Обработчик клика по опции |
| `placement` | `Placement` | `'bottom-end'` | Позиционирование меню |
| `variant` | `'default' \| 'icon'` | `'default'` | Вариант отображения кнопки |
| `sizeOptionIcon` | `'sm' \| 'lg'` | `'lg'` | Размер иконок для всех опций: 'sm' (1.6rem) или 'lg' (2.4rem) |

**Примечание:** Если указаны и `menuOptions`, и `menuContent`, приоритет у `menuOptions`.

### Popover Props

| Prop | Тип | По умолчанию | Описание |
|------|-----|--------------|----------|
| `trigger` | `ReactElement` | **обязательный** | Элемент, который открывает popover (должен принимать ref и onClick) |
| `content` | `ReactNode` | **обязательный** | Содержимое popover |
| `isOpen` | `boolean` | **обязательный** | Состояние открытия (controlled) |
| `onOpenChange` | `(open: boolean) => void` | **обязательный** | Callback при изменении состояния |
| `placement` | `Placement` | `'bottom-end'` | Позиционирование popover относительно trigger |
| `disableClick` | `boolean` | `false` | Отключить открытие/закрытие popover по клику |
| `matchReferenceWidth` | `boolean` | `false` | Сделать ширину popover равной ширине trigger элемента |

### MenuOption Interface

```typescript
interface MenuOption {
    label: string;           // Текст опции
    value: string;           // Уникальное значение
    icon?: React.ComponentType; // Иконка опции
    onClick?: () => void;    // Обработчик клика (опционально)
    disabled?: boolean;      // Отключить опцию
}
```

**Примечание:** Размер иконок контролируется через пропс `sizeOptionIcon` в `MenuButton`, а не для каждой опции отдельно.

## Placement Options

Доступные варианты позиционирования:

- `'top'`, `'top-start'`, `'top-end'`
- `'right'`, `'right-start'`, `'right-end'`
- `'bottom'`, `'bottom-start'`, `'bottom-end'`
- `'left'`, `'left-start'`, `'left-end'`

### Примеры:

```tsx
// Справа от кнопки, выровнено по верху
<Popover placement="right-start" ... />

// Снизу от кнопки, выровнено по правому краю
<Popover placement="bottom-end" ... />

// Слева от кнопки, центрировано
<Popover placement="left" ... />
```

---

## Готовые компоненты контента

В папке `src/react/components/ui/Popups/Popover/popoverContent/` доступны:

- **`MenuContent`** - универсальный список опций
- **`NotificationsContent`** - содержимое уведомлений
- **`Account`** - меню аккаунта
- **`Create`** - меню создания контента (legacy, рекомендуется использовать MenuButton с menuOptions)

### Пример использования готового контента

```tsx
import { lazy } from 'react';
import MenuButton from '@components/buttons/MenuButton/MenuButton';

const NotificationsContent = lazy(
    () => import('@components/ui/Popups/Popover/popoverContent/notifications/NotificationsContent')
);

<MenuButton
    icon={BellIcon}
    menuContent={<NotificationsContent />}
    variant="icon"
/>
```

---

## Примеры из реальных компонентов

### Header.tsx - Кнопка "Создать"

```tsx
import MenuButton from '@components/buttons/MenuButton/MenuButton';
import type { MenuOption } from '@components/buttons/MenuButton';
import PlusIcon from '@assets/svg/plus.svg?react';
import VideocamIcon from '@assets/svg/videocam.svg?react';

const CREATE_OPTIONS: MenuOption[] = [
    { label: 'Добавить видео', value: 'add_video', icon: VideocamIcon },
    { label: 'Добавить статью', value: 'add_article', icon: ArticleIcon },
    { label: 'Загрузить аудио', value: 'add_audio', icon: MusicNoteIcon },
];

<MenuButton
    icon={PlusIcon}
    menuOptions={CREATE_OPTIONS}
    onOptionClick={(option) => console.log(option.value)}
>
    Создать
</MenuButton>
```

### Header.tsx - Иконка уведомлений

```tsx
<MenuButton
    icon={Bell}
    menuContent={<NotificationsContent />}
    variant="icon"
    placement="bottom-end"
/>
```

### SubscriptionCard.tsx - Меню подписки

```tsx
const SUBSCRIBE_OPTIONS: MenuOption[] = [
    { 
        label: 'Включить уведомления', 
        value: 'enable_notifications',
        icon: BellIcon,
    },
    { 
        label: 'Отписаться', 
        value: 'unsubscribe',
        icon: UnsubscribeIcon,
    },
];

<MenuButton 
    menuOptions={SUBSCRIBE_OPTIONS}
    onOptionClick={handleSubscribeOption}
    sizeOptionIcon="sm" // Маленькие иконки для всех опций
>
    Управление подпиской
</MenuButton>
```