import { useMutation, useQuery } from '@tanstack/react-query';
import { createVideoComment, getVideoComments } from '@/react/services/api/content';

export function useVideoComments(videoId: number, options?: { limit?: number }) {
    const limit = options?.limit ?? 50;

    return useQuery({
        queryKey: ['videoComments', videoId, { limit }],
        queryFn: () => getVideoComments(videoId, { limit }),
        enabled: Number.isFinite(videoId) && videoId > 0,
    });
}

export function useCreateVideoComment() {
    return useMutation({
        mutationFn: ({ videoId, text }: { videoId: number; text: string }) => createVideoComment(videoId, text),
    });
}

