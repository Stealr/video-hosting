import { useTranslation } from 'react-i18next';
import styles from '../Label.module.scss';

type SubscribersLabelProps = {
    subs: number;
    className?: string;
};

function SubscribersLabel({ subs }: SubscribersLabelProps) {
    const { t } = useTranslation();
    
    const getSubscriberWord = (num: number): string => {
        const lastDigit = num % 10;
        const lastTwoDigits = num % 100;
        
        if (lastDigit === 1 && lastTwoDigits !== 11) {
            return t('labels.subscribers_one');
        }
        if ([2, 3, 4].includes(lastDigit) && ![12, 13, 14].includes(lastTwoDigits)) {
            return t('labels.subscribers_few');
        }
        return t('labels.subscribers');
    };
    
    return <p className={styles.label}>{subs} {getSubscriberWord(subs)}</p>;
}

export default SubscribersLabel;
