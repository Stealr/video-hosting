import { usePageTitle } from '@hooks/usePageTitle';
import ContentSection from '@components/containers/ContentSection/ContentSection';
import ResponsiveGrid from '@components/ContentLayouts/ResponsiveGrid/ResponsiveGrid';
import VideoCard from '@components/cards/VideoCard/VideoCard';
import { useVideosFeed } from '@hooks/api/content/useContentFeeds';
import { Loader } from '@components/ui/Loader/Loader';
import { useMemo, useRef } from 'react';
import { useInfiniteScroll } from '@hooks/useInfiniteScroll';

function VideoFeed() {
    const helmet = usePageTitle('Видео');
    const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useVideosFeed({
        type: 'video',
        sort: 'popular',
        limit: 12,
    });

    const videos = data?.pages.flatMap((p) => p.data) ?? [];
    const sentinelRef = useRef<HTMLDivElement | null>(null);

    const enabled = useMemo(() => Boolean(hasNextPage) && !isFetchingNextPage, [hasNextPage, isFetchingNextPage]);
    useInfiniteScroll({
        target: sentinelRef.current,
        enabled,
        onIntersect: () => {
            fetchNextPage();
        },
    });

    return (
        <>
            {helmet}
            <ContentSection title="Популярные видео" href="test">
                <ResponsiveGrid cardType="videoCard" maxColumns={3}>
                    {isLoading ? (
                        <div>Loading...</div>
                    ) : (
                        videos?.map((video) => (
                            <VideoCard
                                key={String(video.id)}
                                id={String(video.id)}
                                thumbnailSrc={video.thumbnailUrl || ''}
                                videoTitle={video.title}
                                channelAvatarSrc=""
                                channelName={video.channelUsername || ''}
                                viewCount={video.pageViews}
                                uploadTime={video.createdAt || ''}
                                description={''}
                            />
                        ))
                    )}
                </ResponsiveGrid>
                <div ref={sentinelRef} style={{ height: 1 }} />
                {isFetchingNextPage && (
                    <div style={{ paddingTop: 16, display: 'flex', justifyContent: 'center' }}>
                        <Loader />
                    </div>
                )}
            </ContentSection>
        </>
    );
}

export default VideoFeed;
