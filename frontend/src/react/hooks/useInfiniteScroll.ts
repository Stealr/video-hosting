import { useEffect } from 'react';

type UseInfiniteScrollParams = {
    /** Sentinel element (usually an empty div at bottom). */
    target: Element | null;
    /** Scroll container; null means viewport. */
    root?: Element | null;
    /** Trigger loading. Should be stable (useCallback) or acceptable to rebind. */
    onIntersect: () => void;
    /** Disable observer when loading or no more data. */
    enabled: boolean;
    /** Defaults tuned for prefetching a bit before bottom. */
    rootMargin?: string;
    threshold?: number;
};

export function useInfiniteScroll({
    target,
    root = null,
    onIntersect,
    enabled,
    rootMargin = '400px 0px',
    threshold = 0,
}: UseInfiniteScrollParams) {
    useEffect(() => {
        if (!enabled || !target) return;

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries.some((e) => e.isIntersecting)) {
                    onIntersect();
                }
            },
            { root, rootMargin, threshold }
        );

        observer.observe(target);
        return () => observer.disconnect();
    }, [enabled, target, root, rootMargin, threshold, onIntersect]);
}

