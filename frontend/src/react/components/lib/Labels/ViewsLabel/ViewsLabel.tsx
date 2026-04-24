import { useTranslation } from 'react-i18next';
import styles from '../Label.module.scss'
import { formatNumber } from '../../../../helper/formatNumber';

function ViewsLabel({ views }: { views: number }) {
    const { t, i18n } = useTranslation();
    
    const getViewWord = (num: number): string => {
        const lastDigit = num % 10;
        const lastTwoDigits = num % 100;
        
        if (lastDigit === 1 && lastTwoDigits !== 11) {
            return t('labels.views_one');
        }
        if ([2, 3, 4].includes(lastDigit) && ![12, 13, 14].includes(lastTwoDigits)) {
            return t('labels.views_few');
        }
        return t('labels.views');
    };
    
    return <p className={styles.label}>{formatNumber(views, i18n.language)} {getViewWord(views)}</p>;
}

export default ViewsLabel;
