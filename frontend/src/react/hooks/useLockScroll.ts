import { useLayoutEffect } from 'react';

export function useLockScroll(enabled: boolean) {
    useLayoutEffect(() => {
        if (!enabled) return;

        const originalOverflow = document.body.style.overflow;
        const originalPaddingRight = document.body.style.paddingRight;
        
        // document.documentElement.classList.add('lock-scroll');
        document.body.style.overflow = 'hidden';
        document.body.style.paddingRight = '8px';

        return () => {
            // document.documentElement.classList.remove('lock-scroll');
            document.body.style.overflow = originalOverflow;
            document.body.style.paddingRight = originalPaddingRight;
        };
    }, [enabled]);
}
