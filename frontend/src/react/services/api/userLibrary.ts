import apiClient from '../apiClient';
import type { VideoListItem } from '@/react/services/api/content';
import { normalizeVideoListItem, resolvePublicUrl } from '@/react/utils/resolvePublicUrl';

export type SubscriptionChannelRow = {
    id: number;
    username: string;
    displayName: string;
    description: string | null;
    avatarUrl: string | null;
    subscribersCount: number;
};

export const getMySubscriptions = async (): Promise<SubscriptionChannelRow[]> => {
    const response = await apiClient.get<{ data: SubscriptionChannelRow[] }>('/user/subscriptions');
    return response.data.data.map((row) => ({
        ...row,
        avatarUrl: resolvePublicUrl(row.avatarUrl),
    }));
};

export type LikedVideosParams = {
    type?: 'all' | 'video' | 'short' | 'audio';
    limit?: number;
};

export type LikedVideosResponse = {
    data: VideoListItem[];
    meta: { hasNext: boolean; nextCursor: string | null };
};

export const getMyLikedVideos = async (params: LikedVideosParams): Promise<LikedVideosResponse> => {
    const response = await apiClient.get<LikedVideosResponse>('/user/liked-videos', { params });
    return {
        ...response.data,
        data: response.data.data.map(normalizeVideoListItem),
    };
};
