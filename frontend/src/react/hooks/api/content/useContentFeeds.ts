import { useInfiniteQuery } from '@tanstack/react-query';
import { getArticles, getVideos } from '@/react/services/api/content';
import type { ContentSort, GetArticlesParams, GetVideosParams, VideoType } from '@/react/services/api/content';

const DEFAULT_LIMIT = 10;

export function useVideosFeed(options: {
    type: VideoType;
    sort?: ContentSort;
    limit?: number;
}) {
    const { type, sort = 'popular', limit = DEFAULT_LIMIT } = options;

    return useInfiniteQuery({
        queryKey: ['videos', { type, sort, limit }],
        initialPageParam: null as string | null,
        queryFn: ({ pageParam }) =>
            getVideos({
                type,
                sort,
                cursor: pageParam as string | null,
                limit,
            } satisfies GetVideosParams),
        getNextPageParam: (lastPage) => (lastPage.meta.hasNext ? lastPage.meta.nextCursor : undefined),
    });
}

export function useArticlesFeed(options: {
    sort?: ContentSort;
    limit?: number;
}) {
    const { sort = 'popular', limit = DEFAULT_LIMIT } = options;

    return useInfiniteQuery({
        queryKey: ['articles', { sort, limit }],
        initialPageParam: null as string | null,
        queryFn: ({ pageParam }) =>
            getArticles({
                sort,
                cursor: pageParam as string | null,
                limit,
            } satisfies GetArticlesParams),
        getNextPageParam: (lastPage) => (lastPage.meta.hasNext ? lastPage.meta.nextCursor : undefined),
    });
}

