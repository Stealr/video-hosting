import UserLibSearch from '@components/inputs/UserLibSearch/UserLibSearch';
import SelectTypeContent from '@components/features/SelectTypeContent/SelectTypeContent';
import LargeActionButton from '@components/buttons/LargeActionButton/LargeActionButton';
import ResponsiveGrid from '@components/ContentLayouts/ResponsiveGrid/ResponsiveGrid';
import VideoCard from '@components/cards/VideoCard/VideoCard';
import styles from './LikesPage.module.scss';
import type { ContentType } from '@/types/ContentTypeOption';
import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import PlayIcon from '@assets/svg/play.svg?react';
import { usePageTitle } from '@hooks/usePageTitle';
import { useMyLikedVideos } from '@/react/hooks/api/user/useMyLikedVideos';

function mapLikedVideosApiType(activeType: ContentType): 'all' | 'video' | 'short' | 'audio' | null {
    if (activeType === 'articles') {
        return null;
    }
    if (activeType === 'clips') {
        return 'short';
    }
    if (activeType === 'music') {
        return 'audio';
    }
    if (activeType === 'all') {
        return 'all';
    }
    return 'video';
}

function LikesPage() {
    const [activeType, setActiveType] = useState<ContentType>('all');
    const { t } = useTranslation();
    const helmet = usePageTitle(t('likesPage.title'));

    const apiType = useMemo(() => mapLikedVideosApiType(activeType), [activeType]);

    const { data, isLoading, error } = useMyLikedVideos({
        type: apiType ?? 'all',
        enabled: apiType !== null,
        limit: 100,
    });

    const videos = apiType === null ? [] : (data?.data ?? []);

    return (
        <div>
            {helmet}
            <h1 className={styles.title}>{t('likesPage.title')}</h1>

            <div className={styles.controls}>
                <UserLibSearch placeholder={t('likesPage.searchPlaceholder')} />
                <div className={styles.spaceBetween}>
                    <SelectTypeContent activeType={activeType} onTypeChange={setActiveType} />
                    <LargeActionButton color="greyDark" size="compact" icon={<PlayIcon />}>
                        {t('likesPage.playAll')}
                    </LargeActionButton>
                </div>
            </div>

            {apiType === null ? (
                <p>{t('likesPage.articlesNotSupported')}</p>
            ) : isLoading ? (
                <p>{t('likesPage.loading')}</p>
            ) : error ? (
                <p>{t('likesPage.error')}</p>
            ) : videos.length === 0 ? (
                <p>{t('likesPage.empty')}</p>
            ) : (
                <ResponsiveGrid cardType="videoCard" maxColumns={3}>
                    {videos.map((video) => (
                        <VideoCard
                            key={String(video.id)}
                            id={String(video.id)}
                            thumbnailSrc={video.thumbnailUrl ?? ''}
                            videoTitle={video.title}
                            channelAvatarSrc=""
                            channelName={video.channelUsername ?? ''}
                            viewCount={video.pageViews}
                            uploadTime={video.createdAt ?? ''}
                            description=""
                        />
                    ))}
                </ResponsiveGrid>
            )}
        </div>
    );
}

export default LikesPage;
