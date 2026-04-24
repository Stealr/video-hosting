## Доступность
Использовать семантический HTML для соответствующих элементов: main(для основного контента страницы), header, footer, nav, section, article, aside и тд

Cоздан хук для считывания нажатий клавиш - useKeyDown. Можно использовать для закрытия попапов через Escape. Пример использования:  
``` jsx 
const handleEsc = useCallback((e) => {
    if (e.key === 'Escape') {
        onClose();
    }
}, [onClose]);

useKeyDown(handleEsc);
```