import { useQuery } from '@tanstack/react-query';
import { getArticleById, getAudioById, getShortById, getVideoById } from '@/react/services/api/content';

export function useVideoById(id: number) {
    return useQuery({
        queryKey: ['video', id],
        queryFn: () => getVideoById(id),
        enabled: Number.isFinite(id) && id > 0,
    });
}

export function useShortById(id: number) {
    return useQuery({
        queryKey: ['short', id],
        queryFn: () => getShortById(id),
        enabled: Number.isFinite(id) && id > 0,
    });
}

export function useAudioById(id: number) {
    return useQuery({
        queryKey: ['audio', id],
        queryFn: () => getAudioById(id),
        enabled: Number.isFinite(id) && id > 0,
    });
}

export function useArticleById(id: number) {
    return useQuery({
        queryKey: ['article', id],
        queryFn: () => getArticleById(id),
        enabled: Number.isFinite(id) && id > 0,
    });
}

