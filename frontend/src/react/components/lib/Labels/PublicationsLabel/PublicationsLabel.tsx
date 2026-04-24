import { useTranslation } from 'react-i18next';
import styles from '../Label.module.scss';

type PublicationsLabelProps = {
    publications: number;
};

function PublicationsLabel({ publications }: PublicationsLabelProps) {
    const { t } = useTranslation();
    
    const getPublicationWord = (num: number): string => {
        const lastDigit = num % 10;
        const lastTwoDigits = num % 100;
        
        if (lastDigit === 1 && lastTwoDigits !== 11) {
            return t('labels.publications_one');
        }
        if ([2, 3, 4].includes(lastDigit) && ![12, 13, 14].includes(lastTwoDigits)) {
            return t('labels.publications_few');
        }
        return t('labels.publications');
    };
    
    return <p className={styles.label}>{publications} {getPublicationWord(publications)}</p>;
}

export default PublicationsLabel;
