import apiClient from '../apiClient';
import { resolvePublicUrl } from '@/react/utils/resolvePublicUrl';

export type MediaStatus = 'uploading' | 'uploaded' | 'processing' | 'ready' | 'failed';
export type MediaType = 'video' | 'short' | 'audio';

export interface InitMediaResponse {
    mediaId: number;
}

export interface UploadMediaResponse {
    mediaId: number;
    status: MediaStatus;
}

export interface MediaStatusResponse {
    status: MediaStatus;
    processingProgress: number;
    playbackUrl: string | null;
    thumbnailUrl: string | null;
    error: string | null;
}

export interface StudioPublication {
    id: number;
    title: string;
    type: MediaType;
    status: MediaStatus;
    createdAt: string | null;
    publishedAt: string | null;
    thumbnailUrl: string | null;
}

export const initMedia = async (): Promise<InitMediaResponse> => {
    const response = await apiClient.post('/studio/media/init');
    return response.data;
};

export const uploadMediaFile = async (
    mediaId: number,
    file: File,
    onUploadProgress?: (progress: number) => void,
): Promise<UploadMediaResponse> => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await apiClient.post(`/studio/media/${mediaId}/upload`, formData, {
        headers: { 'Content-Type': undefined },
        onUploadProgress: (event) => {
            if (!onUploadProgress) {
                return;
            }
            if (event.total) {
                onUploadProgress(Math.round((event.loaded * 100) / event.total));
            } else if (event.loaded > 0) {
                // Некоторые прокси не отдают Content-Length — показываем неопределённый прогресс как ~1%
                onUploadProgress(1);
            }
        },
    });
    return response.data;
};

export const updateMedia = async (
    mediaId: number,
    data: {
        title?: string;
        description?: string;
        type?: MediaType;
        publish_after_processing?: boolean;
    },
): Promise<UploadMediaResponse> => {
    const response = await apiClient.patch(`/studio/media/${mediaId}`, data);
    return response.data;
};

export const getMediaStatus = async (mediaId: number): Promise<MediaStatusResponse> => {
    const response = await apiClient.get(`/studio/media/${mediaId}/status`);
    const d = response.data;
    return {
        ...d,
        playbackUrl: resolvePublicUrl(d.playbackUrl),
        thumbnailUrl: resolvePublicUrl(d.thumbnailUrl),
    };
};

export const getStudioPublications = async (): Promise<{ data: StudioPublication[] }> => {
    const response = await apiClient.get('/studio/publications');
    return {
        data: (response.data?.data ?? []).map((item: StudioPublication) => ({
            ...item,
            thumbnailUrl: resolvePublicUrl(item.thumbnailUrl),
        })),
    };
};

export const deleteStudioPublication = async (id: number): Promise<{ ok: true }> => {
    const response = await apiClient.delete(`/studio/publications/${id}`);
    return response.data;
};
