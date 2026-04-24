import { useInfiniteQuery } from '@tanstack/react-query';
import { getChannelArticles, getChannelVideos } from '@/react/services/api/channel';
import type { ContentSort, VideoType } from '@/react/services/api/content';
import type { GetChannelArticlesParams, GetChannelVideosParams } from '@/react/services/api/channel';

const DEFAULT_LIMIT = 10;

export function useChannelVideosFeed(options: {
    slug: string;
    type: VideoType;
    sort?: ContentSort;
    limit?: number;
}) {
    const { slug, type, sort = 'popular', limit = DEFAULT_LIMIT } = options;

    return useInfiniteQuery({
        queryKey: ['channelVideos', { slug, type, sort, limit }],
        initialPageParam: null as string | null,
        queryFn: ({ pageParam }) =>
            getChannelVideos(slug, {
                type,
                sort,
                cursor: pageParam as string | null,
                limit,
            } satisfies GetChannelVideosParams),
        getNextPageParam: (lastPage) => (lastPage.meta.hasNext ? lastPage.meta.nextCursor : undefined),
        enabled: Boolean(slug),
    });
}

export function useChannelArticlesFeed(options: {
    slug: string;
    sort?: ContentSort;
    limit?: number;
}) {
    const { slug, sort = 'popular', limit = DEFAULT_LIMIT } = options;

    return useInfiniteQuery({
        queryKey: ['channelArticles', { slug, sort, limit }],
        initialPageParam: null as string | null,
        queryFn: ({ pageParam }) =>
            getChannelArticles(slug, {
                sort,
                cursor: pageParam as string | null,
                limit,
            } satisfies GetChannelArticlesParams),
        getNextPageParam: (lastPage) => (lastPage.meta.hasNext ? lastPage.meta.nextCursor : undefined),
        enabled: Boolean(slug),
    });
}

