import VideoCard from '@components/cards/VideoCard/VideoCard.js';
import ShortVideoCard from '@components/cards/ShortVideoCard/ShortVideoCard';
import AudioCard from '@components/cards/AudioCard/AudioCard';

import ArticleHighlightGrid from '@components/ContentLayouts/ArticleHighlightGrid/ArticleHighlightGrid';
import ContentSection from '@components/containers/ContentSection/ContentSection';
import ResponsiveGrid from '@components/ContentLayouts/ResponsiveGrid/ResponsiveGrid';
import './home.scss';

import { useTranslation } from 'react-i18next';
import { usePageTitle } from '@hooks/usePageTitle';

import { useInfiniteQuery } from '@tanstack/react-query';
import { getArticles, getVideos } from '@/react/services/api/content';
import type { ArticleListItem, VideoListItem } from '@/react/services/api/content';
import { useInfiniteScroll } from '@hooks/useInfiniteScroll';
import { Loader } from '@components/ui/Loader/Loader';
import { useMemo, useRef } from 'react';

function Home() {
    const { t } = useTranslation();
    const helmet = usePageTitle('Главная');

    const templateQuery = useInfiniteQuery({
        queryKey: ['homeTemplate'],
        initialPageParam: null as string | null,
        queryFn: async ({ pageParam }) => {
            const cursor = pageParam as string | null;
            const [popularVideos, shorts, newestVideos, articles, audios] = await Promise.all([
                getVideos({ type: 'video', sort: 'popular', limit: 9, cursor }),
                getVideos({ type: 'short', sort: 'popular', limit: 5, cursor }),
                getVideos({ type: 'video', sort: 'newest', limit: 9, cursor }),
                getArticles({ sort: 'popular', limit: 7, cursor }),
                getVideos({ type: 'audio', sort: 'popular', limit: 5, cursor }),
            ]);

            return {
                popularVideos: popularVideos.data,
                shorts: shorts.data,
                newestVideos: newestVideos.data,
                articles: articles.data,
                audios: audios.data,
                nextCursor: popularVideos.meta.nextCursor,
            };
        },
        getNextPageParam: (lastPage) => lastPage.nextCursor,
    });

    const batches =
        (templateQuery.data?.pages as
            | {
                  popularVideos: VideoListItem[];
                  shorts: VideoListItem[];
                  newestVideos: VideoListItem[];
                  articles: ArticleListItem[];
                  audios: VideoListItem[];
                  nextCursor: string;
              }[]
            | undefined) ?? [];
    const sentinelRef = useRef<HTMLDivElement | null>(null);
    const enabled = useMemo(
        () => Boolean(templateQuery.hasNextPage) && !templateQuery.isFetchingNextPage,
        [templateQuery.hasNextPage, templateQuery.isFetchingNextPage]
    );
    useInfiniteScroll({
        target: sentinelRef.current,
        enabled,
        onIntersect: () => {
            templateQuery.fetchNextPage();
        },
    });

    return (
        <>
            {helmet}
            <div className="homepage">
                {templateQuery.isLoading ? (
                    <div>Loading...</div>
                ) : (
                    batches.map((batch, idx) => (
                        <div key={batch.nextCursor ?? String(idx)}>
                            <ContentSection title={t('homePage.popular')} href={'test'}>
                                <ResponsiveGrid cardType="videoCard" maxColumns={3}>
                                    {batch.popularVideos.map((video: VideoListItem) => (
                                        <VideoCard
                                            key={`popular-${batch.nextCursor}-${String(video.id)}`}
                                            id={String(video.id)}
                                            thumbnailSrc={video.thumbnailUrl || ''}
                                            videoTitle={video.title}
                                            channelAvatarSrc=""
                                            channelName={video.channelUsername || ''}
                                            viewCount={video.pageViews}
                                            uploadTime={video.createdAt || ''}
                                            description={''}
                                        />
                                    ))}
                                </ResponsiveGrid>
                            </ContentSection>

                            <ContentSection title={t('homePage.shortVideos')} href={'test'}>
                                <ResponsiveGrid cardType="shortVideoCard" maxColumns={5} inlineGrid>
                                    {batch.shorts.map((short: VideoListItem) => (
                                        <ShortVideoCard
                                            key={`short-${batch.nextCursor}-${String(short.id)}`}
                                            id={String(short.id)}
                                            imageUrl={short.thumbnailUrl || ''}
                                            title={short.title}
                                            views={short.pageViews}
                                        />
                                    ))}
                                </ResponsiveGrid>
                            </ContentSection>

                            <ContentSection>
                                <ResponsiveGrid cardType="videoCard" maxColumns={3}>
                                    {batch.newestVideos.map((video: VideoListItem) => (
                                        <VideoCard
                                            key={`newest-${batch.nextCursor}-${String(video.id)}`}
                                            id={String(video.id)}
                                            thumbnailSrc={video.thumbnailUrl || ''}
                                            videoTitle={video.title}
                                            channelAvatarSrc=""
                                            channelName={video.channelUsername || ''}
                                            viewCount={video.pageViews}
                                            uploadTime={video.createdAt || ''}
                                            description={''}
                                        />
                                    ))}
                                </ResponsiveGrid>
                            </ContentSection>

                            <ContentSection>
                                <ArticleHighlightGrid
                                    articles={
                                        batch.articles.map((article: ArticleListItem) => ({
                                            id: String(article.id),
                                            imageUrl: article.thumbnailUrl || '',
                                            title: article.title,
                                            avatar: '',
                                            author: article.authorUsername || '',
                                            views: String(article.pageViews),
                                            date: article.createdAt || '',
                                            text: article.summary || '',
                                        })) || []
                                    }
                                />
                            </ContentSection>

                            <ContentSection title={t('homePage.audio')} href={'test'}>
                                <ResponsiveGrid cardType="audioCard" maxColumns={5}>
                                    {batch.audios.map((audio: VideoListItem) => (
                                        <AudioCard
                                            key={`audio-${batch.nextCursor}-${String(audio.id)}`}
                                            id={String(audio.id)}
                                            imageUrl={audio.thumbnailUrl || ''}
                                            title={audio.title}
                                            author=""
                                        />
                                    ))}
                                </ResponsiveGrid>
                            </ContentSection>
                        </div>
                    ))
                )}

                <div ref={sentinelRef} style={{ height: 1 }} />
                {templateQuery.isFetchingNextPage && (
                    <div style={{ paddingTop: 16, display: 'flex', justifyContent: 'center' }}>
                        <Loader />
                    </div>
                )}
            </div>
        </>
    );
}

export default Home;
