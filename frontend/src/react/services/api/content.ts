import apiClient from '../apiClient';
import type { components, operations } from '@/types/api';
import {
    normalizeArticleDetails,
    normalizeArticleListItem,
    normalizeVideoDetails,
    normalizeVideoListItem,
    resolvePublicUrl,
} from '@/react/utils/resolvePublicUrl';

export type ContentSort = 'popular' | 'newest';
export type VideoType = 'video' | 'short' | 'audio';

export type VideoListItem = components['schemas']['VideoListItem'];
export type ArticleListItem = components['schemas']['ArticleListItem'];
export type VideoDetails = components['schemas']['VideoDetails'];
export type ArticleDetails = components['schemas']['ArticleDetails'];

export type InfiniteMeta = components['schemas']['InfiniteMeta'];
export type InfiniteVideoResponse = components['schemas']['InfiniteVideoResponse'];
export type InfiniteArticleResponse = components['schemas']['InfiniteArticleResponse'];

export type GetVideosParams = operations['videosIndex']['parameters']['query'] & {
    type?: VideoType;
    sort?: ContentSort;
    cursor?: string | null;
    limit?: number;
};

export type GetArticlesParams = operations['articlesIndex']['parameters']['query'] & {
    sort?: ContentSort;
    cursor?: string | null;
    limit?: number;
};

export const getVideos = async (params: GetVideosParams): Promise<InfiniteVideoResponse> => {
    const response = await apiClient.get('/videos', { params });
    return {
        ...response.data,
        data: response.data.data.map(normalizeVideoListItem),
    };
};

export const getArticles = async (params: GetArticlesParams): Promise<InfiniteArticleResponse> => {
    const response = await apiClient.get('/articles', { params });
    return {
        ...response.data,
        data: response.data.data.map(normalizeArticleListItem),
    };
};

export const getVideoById = async (
    id: number
): Promise<operations['videoShow']['responses'][200]['content']['application/json']> => {
    const response = await apiClient.get(`/videos/${id}`);
    return normalizeVideoDetails(response.data);
};

export const getShortById = async (
    id: number
): Promise<operations['shortShow']['responses'][200]['content']['application/json']> => {
    const response = await apiClient.get(`/shorts/${id}`);
    return normalizeVideoDetails(response.data);
};

export const getAudioById = async (
    id: number
): Promise<operations['audioShow']['responses'][200]['content']['application/json']> => {
    const response = await apiClient.get(`/audios/${id}`);
    return normalizeVideoDetails(response.data);
};

export const getArticleById = async (
    id: number
): Promise<operations['articleShow']['responses'][200]['content']['application/json']> => {
    const response = await apiClient.get(`/articles/${id}`);
    return normalizeArticleDetails(response.data);
};

export type VideoReaction = 'like' | 'dislike';

export type VideoReactionsResponse = {
    likes: number;
    dislikes: number;
    myReaction: VideoReaction | null;
};

export type SetVideoReactionRequest = {
    reaction: VideoReaction | null;
};

export const getVideoReactions = async (id: number): Promise<VideoReactionsResponse> => {
    const response = await apiClient.get(`/videos/${id}/reactions`);
    return response.data;
};

export const setVideoReaction = async (id: number, reaction: VideoReaction | null): Promise<VideoReactionsResponse> => {
    const response = await apiClient.post(`/videos/${id}/reactions`, { reaction } satisfies SetVideoReactionRequest);
    return response.data;
};

export type VideoComment = {
    id: number;
    text: string;
    publishedAt: string | null;
    author: {
        name: string | null;
        avatarUrl: string | null;
    };
};

export type VideoCommentsResponse = {
    data: VideoComment[];
    meta: {
        nextCursor: number | null;
        hasNext: boolean;
    };
    total: number;
};

export const getVideoComments = async (id: number, params?: { cursor?: number | null; limit?: number }): Promise<VideoCommentsResponse> => {
    const response = await apiClient.get(`/videos/${id}/comments`, { params });
    return {
        ...response.data,
        data: (response.data?.data ?? []).map((c: VideoComment) => ({
            ...c,
            author: {
                ...c.author,
                avatarUrl: resolvePublicUrl(c.author?.avatarUrl),
            },
        })),
    };
};

export const createVideoComment = async (id: number, text: string): Promise<VideoComment> => {
    const response = await apiClient.post(`/videos/${id}/comments`, { text });
    const c = response.data as VideoComment;
    return {
        ...c,
        author: {
            ...c.author,
            avatarUrl: resolvePublicUrl(c.author?.avatarUrl),
        },
    };
};

