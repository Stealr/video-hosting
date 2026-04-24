export interface Heading {
    id: string;
    text: string;
    level: number;
}

/**
 * Парсит HTML контент и извлекает все заголовки (h1-h6)
 * @param htmlContent - HTML строка с контентом статьи
 * @returns Массив объектов с информацией о заголовках
 */
export function parseHeadings(htmlContent: string): Heading[] {
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlContent, 'text/html');
    
    const headingElements = doc.querySelectorAll('h1, h2, h3, h4, h5, h6');
    
    return Array.from(headingElements).map((heading, index) => {
        const level = parseInt(heading.tagName.substring(1));
        const text = heading.textContent?.trim() || '';
        const id = `heading-${index}`;
        
        return {
            id,
            text,
            level,
        };
    });
}

/**
 * Добавляет ID атрибуты ко всем заголовкам в HTML контенте
 * @param htmlContent - HTML строка с контентом статьи
 * @returns HTML строка с добавленными ID
 */
export function addIdsToHeadings(htmlContent: string): string {
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlContent, 'text/html');
    
    const headingElements = doc.querySelectorAll('h1, h2, h3, h4, h5, h6');
    
    headingElements.forEach((heading, index) => {
        heading.setAttribute('id', `heading-${index}`);
    });
    
    return doc.body.innerHTML;
}

/**
 * Плавная прокрутка к элементу по ID
 * @param id - ID элемента для прокрутки
 */
export function scrollToHeading(id: string): void {
    const element = document.getElementById(id);
    const headerOffset = 80;
    const elementPosition = element ? element.getBoundingClientRect().top : 0;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

    if (element) {
        window.scrollTo({ 
            behavior: 'smooth', 
            top: offsetPosition,

        });
    }
}
