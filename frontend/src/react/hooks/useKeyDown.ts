import { useEffect } from 'react';

/**
 * Description - добавляет прослушивание к нажатию на кнопки.
 * Принимает функцию, где прописана какая кнопка нажата
 * @example
    const handleEsc = useCallback((e) => {
        if (e.key === 'Escape') {
            onClose();
        }
    }, [onClose]);
 */
export function useKeyDown(handler: (event: KeyboardEvent) => void) {
    useEffect(() => {
        document.addEventListener('keydown', handler);

        return () => {
            document.removeEventListener('keydown', handler);
        };
    }, [handler]);
}
