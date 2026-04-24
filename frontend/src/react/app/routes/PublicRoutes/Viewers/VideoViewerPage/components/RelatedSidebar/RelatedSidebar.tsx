import CardSlider from '@components/ContentLayouts/CardSlider/CardSlider';
import ShortVideoCard from '@components/cards/ShortVideoCard/ShortVideoCard';
import HorizontalVideoCard from '@components/cards/HorizontalVideoCard/HorizontalVideoCard';
import styles from './RelatedSidebar.module.scss';

import { useMemo } from 'react';
import { useVideosFeed } from '@/react/hooks/api/content/useContentFeeds';

function RelatedSidebar({ currentVideoId }: { currentVideoId?: string }) {
    const { data: videosQuery, isLoading: videosLoading } = useVideosFeed({ type: 'video', limit: 12 });
    const { data: shortsQuery, isLoading: shortsLoading } = useVideosFeed({ type: 'short', limit: 12 });

    const videos = useMemo(() => {
        const flat = videosQuery?.pages.flatMap((p) => p.data) ?? [];
        return currentVideoId ? flat.filter((v) => String(v.id) !== currentVideoId) : flat;
    }, [videosQuery, currentVideoId]);

    const shorts = useMemo(() => {
        const flat = shortsQuery?.pages.flatMap((p) => p.data) ?? [];
        return currentVideoId ? flat.filter((v) => String(v.id) !== currentVideoId) : flat;
    }, [shortsQuery, currentVideoId]);

    // Преобразуем данные для ShortVideoCard
    const shortVideosData = shorts.map((short) => ({
        id: String(short.id),
        imageUrl: short.thumbnailUrl ?? '',
        title: short.title,
        views: short.pageViews,
    }));

    if (videosLoading || shortsLoading) {
        return <div className={styles.relatedSidebar}>Loading...</div>;
    }

    return (
        <div className={styles.relatedSidebar}>
            <CardSlider
                data={shortVideosData}
                ComponentCard={ShortVideoCard}
                slidesPerView={2}
                dragFree={false}
            />

            <div className={styles.horVideoList}>
                {videos.map((video) => (
                    <HorizontalVideoCard 
                        key={video.id} 
                        id={String(video.id)}
                        thumbnailSrc={video.thumbnailUrl ?? ''}
                        videoTitle={video.title}
                        channelAvatarSrc=""
                        channelName={video.channelUsername}
                        viewCount={video.pageViews}
                        uploadTime={video.createdAt}
                        description=""
                        size="sm" 
                    />
                ))}
            </div>

            {/* <SmAdInlineCard
                id="asdd2ad"
                title="карточка рекламы"
                date="2025-11-21T10:15:00Z"
                imageUrl="https://picsum.photos/1080/800"
                adUrl="https://example.com"
            /> */}

            <CardSlider
                data={shortVideosData}
                ComponentCard={ShortVideoCard}
                slidesPerView={2}
                dragFree={false}
            />
        </div>
    );
}

export default RelatedSidebar;
