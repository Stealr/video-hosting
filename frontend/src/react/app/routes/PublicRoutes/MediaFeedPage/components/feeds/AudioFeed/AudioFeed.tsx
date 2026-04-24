import { usePageTitle } from '@hooks/usePageTitle';

import ContentSection from '@components/containers/ContentSection/ContentSection';
import CardInlineList from '@components/ContentLayouts/CardInlineList/CardInlineList';
import AudioCard from '@components/cards/AudioCard/AudioCard';
import ResponsiveGrid from '@components/ContentLayouts/ResponsiveGrid/ResponsiveGrid';

import { useVideosFeed } from '@hooks/api/content/useContentFeeds';
import { useMemo, useRef } from 'react';
import { useInfiniteScroll } from '@hooks/useInfiniteScroll';
import { Loader } from '@components/ui/Loader/Loader';

function AudioFeed() {
    const helmet = usePageTitle('Аудио');
    const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useVideosFeed({
        type: 'audio',
        sort: 'popular',
        limit: 10,
    });

    const audios = data?.pages.flatMap((p) => p.data) ?? [];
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
        <div>
            {helmet}
            <ContentSection title="Популярные треки" href="test">
                <ResponsiveGrid cardType="audioCard" maxColumns={5}>
                    {isLoading ? (
                        <div>Loading...</div>
                    ) : (
                        audios?.map((audio) => (
                            <AudioCard
                                key={String(audio.id)}
                                id={String(audio.id)}
                                imageUrl={audio.thumbnailUrl || ''}
                                title={audio.title}
                                author=""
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
        </div>
    );
}

export default AudioFeed;
