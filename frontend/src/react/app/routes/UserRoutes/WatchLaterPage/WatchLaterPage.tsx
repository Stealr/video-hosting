import UserLibSearch from '@components/inputs/UserLibSearch/UserLibSearch';
import SelectTypeContent from '@components/features/SelectTypeContent/SelectTypeContent';
import LargeActionButton from '@components/buttons/LargeActionButton/LargeActionButton';
// import ContentGroup from '../components/ContentGroup/ContentGroup';
import styles from './WatchLaterPage.module.scss';
import type { ContentType } from '@/types/HistoryItem';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import PlayIcon from '@assets/svg/play.svg?react';
import { usePageTitle } from '@hooks/usePageTitle';

function WatchLaterPage() {
    const [activeType, setActiveType] = useState<ContentType>('all');

    const { t } = useTranslation();
    const helmet = usePageTitle('Смотреть позже');

    return (
        <div>
            {helmet}
            <h1 className={styles.title}>{t('watchLaterPage.title')}</h1>

            <div className={styles.controls}>
                <UserLibSearch placeholder={t('watchLaterPage.searchPlaceholder')} />
                <div className={styles.spaceBetween}>
                    <SelectTypeContent activeType={activeType} onTypeChange={setActiveType} />
                    <LargeActionButton color="greyDark" size="compact" icon={<PlayIcon />}>
                        {t('watchLaterPage.playAll')}
                    </LargeActionButton>
                </div>
            </div>

            <div>
                {/* {section.groups.map((group, index) => (
                    <ContentGroup key={`${section.date}-${group.type}-${index}`} group={group} />
                ))} */}
            </div>
        </div>
    );
}

export default WatchLaterPage;
