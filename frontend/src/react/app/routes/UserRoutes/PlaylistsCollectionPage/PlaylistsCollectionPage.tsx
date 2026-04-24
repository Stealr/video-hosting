import styles from './PlaylistsCollectionPage.module.scss';
import ResponsiveGrid from '@components/ContentLayouts/ResponsiveGrid/ResponsiveGrid';
import { useTranslation } from 'react-i18next';

import PlaylistCard from '@components/cards/PlaylistCard/PlaylistCard';
import { PlaylistCardData } from '@/react/mock/Data/PlaylistCardData';
import { usePageTitle } from '@hooks/usePageTitle';

function PlaylistsCollectionPage() {
    const { t } = useTranslation();
    const helmet = usePageTitle('Мои плейлисты');

    return (
        <div>
            {helmet}
            <h1 className={styles.titlePage}>{t('playlistsPage.title')}</h1>

            <ResponsiveGrid maxColumns={4} cardType="playlistCard">
                {PlaylistCardData.map((playlist) => (
                    <PlaylistCard key={playlist.id} {...playlist} />
                ))}
            </ResponsiveGrid>
        </div>
    );
}

export default PlaylistsCollectionPage;
