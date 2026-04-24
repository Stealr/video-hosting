## Конфигурация проекта

### TypeScript
Проект использует TypeScript с тремя конфигурационными файлами:

- `tsconfig.json` - основная конфигурация TypeScript
- `tsconfig.app.json` - конфигурация для приложения (extends базовую)
- `tsconfig.node.json` - конфигурация для Node.js скриптов (Vite config и т.д.)

### Path Aliases (алиасы путей)
Настроены алиасы для упрощения импортов. Они определены в `vite.config.ts` и синхронизированы с TypeScript через `tsconfig.json`:

```typescript
resolve: {
  alias: {
    // Компоненты
    '@components': resolve(__dirname, 'src/react/components'),
    
    // Хуки
    '@hooks': resolve(__dirname, 'src/react/hooks'),
    
    // Сервисы
    '@services': resolve(__dirname, 'src/react/services'),
    
    // Контексты
    '@stores': resolve(__dirname, 'src/react/stores'),
    
    // Хелперы
    '@helpers': resolve(__dirname, 'src/react/helpers'),
    
    // Стили
    '@styles': resolve(__dirname, 'src/styles'),
    
    // Ассеты
    '@assets': resolve(__dirname, 'src/assets'),
    
    // Общие алиасы
    '@': resolve(__dirname, 'src'),
    '@react': resolve(__dirname, 'src/react'),
    '@app': resolve(__dirname, 'src/react/app'),
    '@routes': resolve(__dirname, 'src/react/app/routes'),
  },
}
```

### Примеры использования:
```typescript
// Импорт компонента
import Header from '@components/ui/Header/Header';

// Импорт хука
import { useAuth } from '@hooks/api/useAuth';

// Импорт стилей
import '@styles/index.scss';

// Импорт изображения
import logo from '@assets/images/logo.svg?react';

// Импорт типов
import type { UserType } from '@services/api/types';
```

### Vite конфигурация
Основные настройки в `vite.config.ts`:
- **Плагины**: React, SVGR (для импорта SVG как компонентов)
- **Сервер**: запуск на `0.0.0.0:5173` с поддержкой polling для hot-reload
- **Тестирование**: интеграция со Storybook через Vitest


