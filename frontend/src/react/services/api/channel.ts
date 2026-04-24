import apiClient from '../apiClient';
import type { InfiniteMeta, VideoListItem, ArticleListItem, ContentSort, VideoType } from '@/react/services/api/content';
import { normalizeVideoListItem, normalizeArticleListItem, resolvePublicUrl } from '@/react/utils/resolvePublicUrl';

export type ChannelDetails = {
    id: number;
    username: string; // slug
    displayName: string;
    description: string | null;
    avatarUrl: string | null;
    totalViews: number;
    publicationsCount: number;
    subscribersCount: number;
    createdAt: string | null;
};

export type ChannelInfiniteResponse<T> = {
    data: T[];
    meta: InfiniteMeta;
};

export type GetChannelVideosParams = {
    type?: VideoType;
    sort?: ContentSort;
    cursor?: string | null;
    limit?: number;
};

export type GetChannelArticlesParams = {
    sort?: ContentSort;
    cursor?: string | null;
    limit?: number;
};

export const getChannelBySlug = async (slug: string): Promise<ChannelDetails> => {
    const response = await apiClient.get(`/channels/${encodeURIComponent(slug)}`);
    return {
        ...response.data,
        avatarUrl: resolvePublicUrl(response.data.avatarUrl),
    };
};

export const getChannelVideos = async (
    slug: string,
    params: GetChannelVideosParams,
): Promise<ChannelInfiniteResponse<VideoListItem>> => {
    const response = await apiClient.get(`/channels/${encodeURIComponent(slug)}/videos`, { params });
    return {
        ...response.data,
        data: response.data.data.map(normalizeVideoListItem),
    };
};

export const getChannelArticles = async (
    slug: string,
    params: GetChannelArticlesParams,
): Promise<ChannelInfiniteResponse<ArticleListItem>> => {
    const response = await apiClient.get(`/channels/${encodeURIComponent(slug)}/articles`, { params });
    return {
        ...response.data,
        data: response.data.data.map(normalizeArticleListItem),
    };
};

export type ChannelSubscriptionStatus = {
    isSubscribed: boolean;
};

export const getChannelSubscription = async (slug: string): Promise<ChannelSubscriptionStatus> => {
    const response = await apiClient.get(`/channels/${encodeURIComponent(slug)}/subscription`);
    return response.data;
};

export const subscribeToChannel = async (
    slug: string,
): Promise<{ subscribersCount: number }> => {
    const response = await apiClient.post(`/channels/${encodeURIComponent(slug)}/subscribe`);
    return response.data;
};

export const unsubscribeFromChannel = async (
    slug: string,
): Promise<{ subscribersCount: number }> => {
    const response = await apiClient.delete(`/channels/${encodeURIComponent(slug)}/subscribe`);
    return response.data;
};

