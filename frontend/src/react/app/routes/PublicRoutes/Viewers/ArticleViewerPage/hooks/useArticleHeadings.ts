import { useMemo } from 'react';
import { parseHeadings, addIdsToHeadings, type Heading } from '../utils/parseHeadings';

interface UseArticleHeadingsResult {
    headings: Heading[];
    processedContent: string;
}

/**
 * Хук для обработки контента статьи: извлекает заголовки и добавляет к ним ID
 * @param htmlContent - HTML контент статьи
 * @returns Объект с массивом заголовков и обработанным HTML
 */
export function useArticleHeadings(htmlContent: string): UseArticleHeadingsResult {
    const headings = useMemo(() => parseHeadings(htmlContent), [htmlContent]);
    
    const processedContent = useMemo(() => addIdsToHeadings(htmlContent), [htmlContent]);
    
    return {
        headings,
        processedContent,
    };
}
