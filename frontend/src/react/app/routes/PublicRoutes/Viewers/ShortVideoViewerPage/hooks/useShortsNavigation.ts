import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { getShortById } from '@/react/services/api/content';
import { routerPaths } from '@/react/app/routerPaths';

interface ShortItem {
    id: string;
    [key: string]: unknown;
}

interface UseShortsNavigationOptions {
    /** Массив шортсов из списка */
    items: ShortItem[];
    /** Текущий id из URL */
    currentId: string | undefined;
}

/**
 * Хук для управления скролл-навигацией по шортсам.
 * - Отслеживает видимый элемент через IntersectionObserver
 * - Обновляет URL при скролле
 * - Префетчит данные для текущего + соседних шортсов (пул из 3)
 * - Предоставляет scrollToNext/scrollToPrev для кнопок
 */
export function useShortsNavigation({ items, currentId }: UseShortsNavigationOptions) {
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const feedRef = useRef<HTMLDivElement | null>(null);
    const itemRefs = useRef<Map<string, HTMLDivElement>>(new Map());

    const [activeId, setActiveId] = useState<string | undefined>(currentId);
    const isInitialScrollDone = useRef(false);
    const isUserScrolling = useRef(false);

    // Регистрация ref для элемента фида
    const registerItemRef = useCallback((id: string, el: HTMLDivElement | null) => {
        if (el) {
            itemRefs.current.set(id, el);
        } else {
            itemRefs.current.delete(id);
        }
    }, []);

    // Префетч данных для шортса по id (кэш react-query)
    const prefetchShort = useCallback(
        (id: number) => {
            queryClient.prefetchQuery({
                queryKey: ['short', id],
                queryFn: () => getShortById(id),
                staleTime: 5 * 60 * 1000, // 5 минут кэша
            });
        },
        [queryClient]
    );

    // Префетч пула из 3 шортсов: текущий + предыдущий + следующий
    const prefetchPool = useCallback(
        (currentIndex: number) => {
            const indicesToPrefetch = [currentIndex - 1, currentIndex, currentIndex + 1];
            indicesToPrefetch.forEach((idx) => {
                if (idx >= 0 && idx < items.length) {
                    const numericId = Number(items[idx].id);
                    if (numericId) {
                        prefetchShort(numericId);
                    }
                }
            });
        },
        [items, prefetchShort]
    );

    // IntersectionObserver для определения видимого шортса
    useEffect(() => {
        if (!feedRef.current || items.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        const id = entry.target.getAttribute('data-short-id');
                        if (id && id !== activeId) {
                            setActiveId(id);

                            // Обновляем URL без добавления в историю
                            navigate(routerPaths.viewShort(id), { replace: true });

                            // Префетчим пул
                            const index = items.findIndex((item) => item.id === id);
                            if (index !== -1) {
                                prefetchPool(index);
                            }
                        }
                    }
                }
            },
            {
                root: feedRef.current,
                rootMargin: '0px',
                threshold: 0.6, // Элемент считается видимым при 60% видимости
            }
        );

        // Наблюдаем за всеми элементами
        itemRefs.current.forEach((el) => {
            observer.observe(el);
        });

        return () => {
            observer.disconnect();
        };
    }, [items, activeId, navigate, prefetchPool]);

    // Начальная прокрутка к шортсу из URL
    useEffect(() => {
        if (isInitialScrollDone.current || !currentId || items.length === 0) return;

        const targetEl = itemRefs.current.get(currentId);
        if (targetEl) {
            // Небольшая задержка для корректного рендера
            requestAnimationFrame(() => {
                targetEl.scrollIntoView({ behavior: 'instant', block: 'center' });
                isInitialScrollDone.current = true;
            });
        }

        // Префетчим начальный пул
        const index = items.findIndex((item) => item.id === currentId);
        if (index !== -1) {
            prefetchPool(index);
        }
    }, [currentId, items, prefetchPool]);

    // Скролл к следующему шортсу
    const scrollToNext = useCallback(() => {
        if (!activeId) return;
        const currentIndex = items.findIndex((item) => item.id === activeId);
        if (currentIndex < items.length - 1) {
            const nextId = items[currentIndex + 1].id;
            const nextEl = itemRefs.current.get(nextId);
            if (nextEl) {
                isUserScrolling.current = true;
                nextEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    }, [activeId, items]);

    // Скролл к предыдущему шортсу
    const scrollToPrev = useCallback(() => {
        if (!activeId) return;
        const currentIndex = items.findIndex((item) => item.id === activeId);
        if (currentIndex > 0) {
            const prevId = items[currentIndex - 1].id;
            const prevEl = itemRefs.current.get(prevId);
            if (prevEl) {
                isUserScrolling.current = true;
                prevEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    }, [activeId, items]);

    return {
        feedRef,
        activeId,
        registerItemRef,
        scrollToNext,
        scrollToPrev,
    };
}
