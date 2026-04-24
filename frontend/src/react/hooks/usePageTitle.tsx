import { useLayoutEffect } from 'react';
import { Helmet } from 'react-helmet-async';

export function usePageTitle(title: string) {
    useLayoutEffect(() => {
        document.title = title;
    }, [title]);

    return (
        <Helmet>
            <title>{title}</title>
        </Helmet>
    );
}
