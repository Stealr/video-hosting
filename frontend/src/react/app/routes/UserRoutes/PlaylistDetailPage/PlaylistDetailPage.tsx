import SelectTypeContent from '@components/features/SelectTypeContent/SelectTypeContent';
import LargeActionButton from '@components/buttons/LargeActionButton/LargeActionButton';
// import ContentGroup from '../components/ContentGroup/ContentGroup';
import styles from './PlaylistDetailPage.module.scss';
import type { ContentType } from '@/types/HistoryItem';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';

import PlayIcon from '@assets/svg/play.svg?react';
import { usePageTitle } from '@hooks/usePageTitle';

function PlaylistDetailPage() {
    const [activeType, setActiveType] = useState<ContentType>('all');
    const playlistName = 'Название плейлиста';
    const { t } = useTranslation();

    const helmet = usePageTitle(playlistName);

    return (
        <>
            {helmet}
            <div>
                <h1 className={styles.title}>{t('playlistDetail.title')}</h1>

                <div className={styles.controls}>
                    <div className={styles.spaceBetween}>
                        <SelectTypeContent activeType={activeType} onTypeChange={setActiveType} />
                        <LargeActionButton color="greyDark" size="compact" icon={<PlayIcon />}>
                            {t('playlistDetail.watchAll')}
                        </LargeActionButton>
                    </div>
                </div>

                <div>
                    {/* {section.groups.map((group, index) => (
                        <ContentGroup key={`${section.date}-${group.type}-${index}`} group={group} />
                    ))} */}
                </div>
            </div>
        </>
    );
}

export default PlaylistDetailPage;
