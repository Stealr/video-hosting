import UserLibSearch from '@components/inputs/UserLibSearch/UserLibSearch';
import styles from './HistoryPage.module.scss';
import SelectTypeContent from '@components/features/SelectTypeContent/SelectTypeContent';
import DaySection from './components/DaySection/DaySection';
import { useState, useMemo } from 'react';
import { type ContentType } from '@/types/ContentTypeOption';
import { HISTORY_MOCK_DATA } from '@/react/mock/Data/HistoryData';
import { groupHistoryByDay } from './utils/groupHistoryByDay';
import { useTranslation } from 'react-i18next';
import { usePageTitle } from '@hooks/usePageTitle';

function HistoryPage() {
    const [activeType, setActiveType] = useState<ContentType>('all');

    const { t } = useTranslation();
    const helmet = usePageTitle('История просмотров');
    // Группируем историю по дням с учётом активного фильтра
    const daySections = useMemo(() => {
        return groupHistoryByDay(HISTORY_MOCK_DATA, activeType);
    }, [activeType]);

    return (
        <div>
            {helmet}
            <h1 className={styles.title}>{t('historyPage.title')}</h1>

            <div className={styles.controls}>
                <UserLibSearch placeholder={t('historyPage.searchPlaceholder')} />
                <SelectTypeContent activeType={activeType} onTypeChange={setActiveType} />
            </div>

            <div className={styles.historyContent}>
                {daySections.length > 0 ? (
                    daySections.map((section) => (
                        <DaySection key={section.date} section={section} />
                    ))
                ) : (
                    <p className={styles.emptyMessage}>{t('historyPage.emptyMessage')}</p>
                )}
            </div>
        </div>
    );
}

export default HistoryPage;
