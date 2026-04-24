# Modal - Документация по использованию

## Описание

Modal - это компонент для отображения модальных окон поверх основного контента. Модальное окно блокирует взаимодействие с остальной частью страницы и может быть закрыто по клику вне окна или нажатием клавиши `Escape`.

Управление состоянием модальных окон происходит через **Context API** (`ModalProvider` и `useModal`), что позволяет открывать модальные окна из любого места приложения без необходимости пробрасывать пропсы.

---

## Архитектура

### Основные компоненты:

1. **`ModalProvider`** - провайдер контекста, оборачивает приложение
2. **`useModal`** - хук для управления модальными окнами (открытие/закрытие)
3. **`Modal`** - базовый компонент модального окна
4. **Контент модальных окон** - компоненты в папке `modalContent/`

### Расположение файлов:

```
src/react/
├── stores/
│   └── ModalContext.tsx          # Провайдер и контекст
├── hooks/
│   └── useModal.ts                # Хук для работы с модальными окнами
└── components/ui/Popups/Modal/
    ├── Modal.tsx                  # Базовый компонент модального окна
    ├── modal.scss                 # Стили
    └── modalContent/              # Содержимое модальных окон
        └── LoginContentModal/
            ├── LoginContentModal.tsx
            └── login_content.module.scss
```

---

## Быстрый старт

### 1. Настройка провайдера (уже настроено)

`ModalProvider` должен оборачивать ваше приложение. Обычно это делается в `Provider.tsx` или `App.tsx`:

```tsx
import { ModalProvider } from '@stores/ModalContext';

function App() {
    return (
        <ModalProvider>
            {/* Остальное приложение */}
        </ModalProvider>
    );
}
```

### 2. Использование в компонентах

```tsx
import { useModal } from '@hooks/useModal';
import LoginContentModal from '@components/ui/Popups/Modal/modalContent/LoginContentModal/LoginContentModal';

function MyComponent() {
    const { openModal } = useModal();

    const handleOpenLogin = () => {
        openModal(<LoginContentModal />);
    };

    return (
        <button onClick={handleOpenLogin}>
            Войти
        </button>
    );
}
```

---

## Примеры использования

### Пример 1: Открытие модального окна входа

```tsx
import { useModal } from '@hooks/useModal';
import LoginContentModal from '@components/ui/Popups/Modal/modalContent/LoginContentModal/LoginContentModal';

function Header() {
    const { openModal } = useModal();

    const openLoginModal = () => {
        openModal(<LoginContentModal />);
    };

    return (
        <button onClick={openLoginModal}>
            Войти
        </button>
    );
}
```

### Пример 2: Закрытие модального окна изнутри

Внутри компонента контента модального окна можно использовать `closeModal`:

```tsx
import { useModal } from '@hooks/useModal';
import CloseIcon from '@assets/svg/close.svg?react';

function MyModalContent() {
    const { closeModal } = useModal();

    return (
        <div>
            <button onClick={closeModal}>
                <CloseIcon />
            </button>
            <h2>Заголовок</h2>
            <p>Содержимое модального окна</p>
        </div>
    );
}
```

### Пример 3: Кастомное модальное окно с формой

```tsx
import { useModal } from '@hooks/useModal';
import { useForm } from 'react-hook-form';

interface FormData {
    name: string;
    email: string;
}

function CustomFormModal() {
    const { closeModal } = useModal();
    const { register, handleSubmit } = useForm<FormData>();

    const onSubmit = (data: FormData) => {
        console.log(data);
        closeModal(); // Закрыть после отправки
    };

    return (
        <div style={{ padding: '2rem', background: 'white', borderRadius: '8px' }}>
            <h2>Форма обратной связи</h2>
            <form onSubmit={handleSubmit(onSubmit)}>
                <input {...register('name')} placeholder="Имя" />
                <input {...register('email')} placeholder="Email" />
                <button type="submit">Отправить</button>
                <button type="button" onClick={closeModal}>
                    Отмена
                </button>
            </form>
        </div>
    );
}
```

### Пример 4: Модальное окно подтверждения

```tsx
import { useModal } from '@hooks/useModal';
import LargeActionButton from '@components/buttons/LargeActionButton/LargeActionButton';

function ConfirmationModal({ onConfirm }: { onConfirm: () => void }) {
    const { closeModal } = useModal();

    const handleConfirm = () => {
        onConfirm();
        closeModal();
    };

    return (
        <div style={{ padding: '2rem', background: 'white', borderRadius: '8px' }}>
            <h2>Подтвердите действие</h2>
            <p>Вы уверены, что хотите продолжить?</p>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                <LargeActionButton color="red" onClick={handleConfirm}>
                    Подтвердить
                </LargeActionButton>
                <LargeActionButton color="greyLight" onClick={closeModal}>
                    Отмена
                </LargeActionButton>
            </div>
        </div>
    );
}

// Использование:
function MyComponent() {
    const { openModal } = useModal();

    const handleDelete = () => {
        openModal(
            <ConfirmationModal 
                onConfirm={() => console.log('Удалено!')} 
            />
        );
    };

    return <button onClick={handleDelete}>Удалить</button>;
}
```

## Особенности поведения

### 1. Автоматическая блокировка скролла

При открытии модального окна скролл страницы автоматически блокируется с помощью хука `useLockScroll`:

```tsx
// Внутри Modal.tsx
useLockScroll(true);
```

Это предотвращает прокрутку фонового контента, когда модальное окно открыто.

### 2. Закрытие по Escape

Модальное окно закрывается при нажатии клавиши `Escape`:

```tsx
// Внутри Modal.tsx
useKeyDown((e: KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
});
```

### 3. Закрытие по клику на оверлей

Клик по затемненному фону (overlay) закрывает модальное окно:

```tsx
<Overlay blur={13} blackout={0.64} zIndex={115} onClick={onClose} />
```

### 4. Автоматическое закрытие при смене роута

При изменении URL (навигации) открытое модальное окно автоматически закрывается:

```tsx
// Внутри ModalContext.tsx
const location = useLocation();
useEffect(() => {
    if (modalState.isOpen) {
        closeModal();
    }
}, [location]);
```

### 5. Portal рендеринг

Модальное окно рендерится через React Portal напрямую в `document.body`, что гарантирует:
- Корректное наложение поверх всего контента
- Правильную работу z-index
- Изоляцию от родительских стилей

---

## Стилизация

### Базовые стили модального окна

Модальное окно использует файл `modal.scss`:

```scss
.portal-modal {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 120; // Выше оверлея (z-index: 115)
}
```

### Стилизация контента

Каждый компонент контента имеет свои модульные стили:

```scss
// login_content.module.scss
.loginContent {
    background: var(--bg-primary);
    padding: 3rem;
    border-radius: 1.2rem;
    max-width: 50rem;
    width: 100%;
}

.closeBtn {
    position: absolute;
    top: 1.6rem;
    right: 1.6rem;
}

.title {
    font-size: 2.4rem;
    margin-bottom: 2rem;
}
```

---

## Готовые компоненты

### LoginContentModal

Модальное окно для входа в систему:

```tsx
import { useModal } from '@hooks/useModal';
import LoginContentModal from '@components/ui/Popups/Modal/modalContent/LoginContentModal/LoginContentModal';

function MyComponent() {
    const { openModal } = useModal();

    return (
        <button onClick={() => openModal(<LoginContentModal />)}>
            Войти
        </button>
    );
}
```

**Особенности:**
- Форма с email и паролем
- Валидация полей через `react-hook-form`
- Чекбокс "Запомнить"
- Ссылки на регистрацию и восстановление пароля
- Кнопка закрытия в правом верхнем углу