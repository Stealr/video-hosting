import { type HistoryItem, type DaySection, type ContentGroup, type ContentType } from '@/types/HistoryItem';

/**
 * Форматирует дату в формат "Сегодня", "Вчера" или дату
 */
function formatDayLabel(dateString: string): string {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    // Сбрасываем время для корректного сравнения дат
    const dateOnly = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const todayOnly = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const yesterdayOnly = new Date(yesterday.getFullYear(), yesterday.getMonth(), yesterday.getDate());

    if (dateOnly.getTime() === todayOnly.getTime()) {
        return 'Сегодня';
    } else if (dateOnly.getTime() === yesterdayOnly.getTime()) {
        return 'Вчера';
    } else {
        // Форматируем как "5 декабря"
        const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long' };
        return date.toLocaleDateString('ru-RU', options);
    }
}

/**
 * Извлекает дату (без времени) из ISO строки
 */
function getDateOnly(isoString: string): string {
    return isoString.split('T')[0];
}

/**
 * Группирует историю по дням и последовательным блокам контента одного типа
 * @param history - массив элементов истории
 * @param filterType - фильтр по типу контента ('all' показывает все типы)
 * @returns массив секций по дням
 */
export function groupHistoryByDay(history: HistoryItem[], filterType: ContentType = 'all'): DaySection[] {
    // Фильтруем историю по типу (если не 'all')
    const filteredHistory = filterType === 'all'
        ? history
        : history.filter(item => item.content.type === filterType);

    // Группируем по дням
    const dayGroups = new Map<string, HistoryItem[]>();

    filteredHistory.forEach(item => {
        const dateKey = getDateOnly(item.viewedAt);
        if (!dayGroups.has(dateKey)) {
            dayGroups.set(dateKey, []);
        }
        dayGroups.get(dateKey)!.push(item);
    });

    // Преобразуем в массив DaySection
    const daySections: DaySection[] = [];

    // Сортируем дни по убыванию (новые сверху)
    const sortedDates = Array.from(dayGroups.keys()).sort((a, b) => b.localeCompare(a));

    sortedDates.forEach(dateKey => {
        const dayItems = dayGroups.get(dateKey)!;

        // Группируем элементы дня в последовательные блоки одного типа
        const contentGroups: ContentGroup[] = [];
        let currentGroup: ContentGroup | null = null;

        dayItems.forEach(item => {
            const contentType = item.content.type;

            // Если это первый элемент или тип изменился
            if (!currentGroup || currentGroup.type !== contentType) {
                // Сохраняем предыдущую группу
                if (currentGroup) {
                    contentGroups.push(currentGroup);
                }
                // Создаём новую группу
                currentGroup = {
                    type: contentType,
                    items: [item.content],
                };
            } else {
                // Добавляем в текущую группу
                currentGroup.items.push(item.content);
            }
        });

        // Добавляем последнюю группу
        if (currentGroup) {
            contentGroups.push(currentGroup);
        }

        daySections.push({
            date: dateKey,
            label: formatDayLabel(dateKey),
            groups: contentGroups,
        });
    });

    return daySections;
}
