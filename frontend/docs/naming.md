## Наименование

### Файлы и папки
**Компоненты (TypeScript/React):** PascalCase  
- `NameOfComponent.tsx` - React компонент на TypeScript
- `NameOfComponent.jsx` - React компонент на JavaScript (legacy)

**Скрипты и утилиты:** camelCase  
- `nameOfScript.ts` - TypeScript скрипты
- `nameOfScript.js` - JavaScript скрипты

**Стили (CSS Modules):** PascalCase с суффиксом `.module`  
- `NameOfComponent.module.scss` - модульные стили компонента

**Папки:** PascalCase для компонентов, camelCase для остального  
- `NameOfComponent/` - папка компонента
- `api/`, `hooks/`, `utils/` - сервисные папки

**Типы TypeScript:** PascalCase  
- `UserType.ts`, `VideoCard.ts`

### Переменные и функции
**Переменные:** camelCase  
```typescript
const userName = 'John';
const isLoading = false;
```

**Константы:** UPPER_SNAKE_CASE или camelCase  
```typescript
const API_BASE_URL = 'https://api.example.com';
const DEFAULT_PAGE_SIZE = 20;
```

**Функции и хуки:** camelCase  
```typescript
function handleClick() {}
const useAuth = () => {}
const useKeyDown = (callback) => {}
```

**React компоненты:** PascalCase  
```typescript
function UserCard() {}
const VideoPlayer = () => {}
```

### CSS классы (CSS Modules)
При использовании CSS Modules классы именуются в camelCase:
```scss
.cardContainer { }
.videoPlayer { }
.isActive { }
```

Использование в компоненте:
```typescript
import styles from './Component.module.scss';

<div className={styles.cardContainer}>
  <div className={styles.videoPlayer}>
```