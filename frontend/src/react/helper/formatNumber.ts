import i18n from '../../i18n';

/**
 * Форматирует число в сокращенный формат с суффиксами (тыс., млн., млрд.)
 * @param num - число для форматирования
 * @param language - язык для локализации (опционально, по умолчанию берется из i18n)
 * @returns отформатированная строка
 */
export function formatNumber(num: number, language?: string): string {
    const lang = language || i18n.language;
    
    if (num < 1000) {
        return num.toString();
    }

    if (num < 1000000) {
        const thousands = num / 1000;
        const formatted = thousands % 1 === 0 
            ? thousands.toString()
            : thousands.toFixed(1).replace('.', ',');
        return `${formatted} ${i18n.t('labels.numberFormat.thousand', { lng: lang })}`;
    }

    if (num < 1000000000) {
        const millions = num / 1000000;
        const formatted = millions % 1 === 0 
            ? millions.toString()
            : millions.toFixed(1).replace('.', ',');
        return `${formatted} ${i18n.t('labels.numberFormat.million', { lng: lang })}`;
    }

    const billions = num / 1000000000;
    const formatted = billions % 1 === 0 
        ? billions.toString()
        : billions.toFixed(1).replace('.', ',');
    return `${formatted} ${i18n.t('labels.numberFormat.billion', { lng: lang })}`;
}
