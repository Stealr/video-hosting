import { useTranslation } from 'react-i18next';
import styles from '../Label.module.scss'

function TimeAgoLabel({ date }: { date: string }) {
    const { t } = useTranslation();
    
    const getTimeAgo = (dateString: string): string => {
        const now = new Date();
        const past = new Date(dateString);
        const diffMs = now.getTime() - past.getTime();
        
        const seconds = Math.floor(diffMs / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);
        const months = Math.floor(days / 30);
        const years = Math.floor(days / 365);

        if (years > 0) {
            return `${years} ${getYearWord(years)} ${t('labels.timeAgo.ago')}`;
        } else if (months > 0) {
            return `${months} ${getMonthWord(months)} ${t('labels.timeAgo.ago')}`;
        } else if (days > 0) {
            return `${days} ${getDayWord(days)} ${t('labels.timeAgo.ago')}`;
        } else if (hours > 0) {
            return `${hours} ${getHourWord(hours)} ${t('labels.timeAgo.ago')}`;
        } else if (minutes > 0) {
            return `${minutes} ${getMinuteWord(minutes)} ${t('labels.timeAgo.ago')}`;
        } else {
            return t('labels.timeAgo.justNow');
        }
    };

    const getYearWord = (num: number): string => {
        if (num % 10 === 1 && num % 100 !== 11) return t('labels.timeAgo.year');
        if ([2, 3, 4].includes(num % 10) && ![12, 13, 14].includes(num % 100)) return t('labels.timeAgo.year_few');
        return t('labels.timeAgo.year_many');
    };

    const getMonthWord = (num: number): string => {
        if (num % 10 === 1 && num % 100 !== 11) return t('labels.timeAgo.month');
        if ([2, 3, 4].includes(num % 10) && ![12, 13, 14].includes(num % 100)) return t('labels.timeAgo.month_few');
        return t('labels.timeAgo.month_many');
    };

    const getDayWord = (num: number): string => {
        if (num % 10 === 1 && num % 100 !== 11) return t('labels.timeAgo.day');
        if ([2, 3, 4].includes(num % 10) && ![12, 13, 14].includes(num % 100)) return t('labels.timeAgo.day_few');
        return t('labels.timeAgo.day_many');
    };

    const getHourWord = (num: number): string => {
        if (num % 10 === 1 && num % 100 !== 11) return t('labels.timeAgo.hour');
        if ([2, 3, 4].includes(num % 10) && ![12, 13, 14].includes(num % 100)) return t('labels.timeAgo.hour_few');
        return t('labels.timeAgo.hour_many');
    };

    const getMinuteWord = (num: number): string => {
        if (num % 10 === 1 && num % 100 !== 11) return t('labels.timeAgo.minute');
        if ([2, 3, 4].includes(num % 10) && ![12, 13, 14].includes(num % 100)) return t('labels.timeAgo.minute_few');
        return t('labels.timeAgo.minute_many');
    };

    return <p className={styles.label}>{getTimeAgo(date)}</p>;
}

export default TimeAgoLabel;
