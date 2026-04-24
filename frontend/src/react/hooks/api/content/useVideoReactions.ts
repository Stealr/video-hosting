import axios from 'axios';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import { setVideoReaction, type VideoReaction } from '@/react/services/api/content';

export function useSetVideoReaction() {
    const queryClient = useQueryClient();
    const { t } = useTranslation();

    return useMutation({
        mutationFn: ({ videoId, reaction }: { videoId: number; reaction: VideoReaction | null }) =>
            setVideoReaction(videoId, reaction),
        onSuccess: (data, variables) => {
            toast.success(t('toast.reactionSaved'));
            const { videoId } = variables;

            queryClient.setQueryData(['video', videoId], (old: unknown) => {
                if (!old || typeof old !== 'object') return old;
                return { ...(old as Record<string, unknown>), ...data };
            });

            queryClient.setQueryData(['short', videoId], (old: unknown) => {
                if (!old || typeof old !== 'object') return old;
                return { ...(old as Record<string, unknown>), ...data };
            });

            // Also update any cached feeds (infinite queries) so counters change immediately.
            queryClient.setQueriesData({ queryKey: ['videos'] }, (old: unknown) => {
                if (!old || typeof old !== 'object') return old;
                const o = old as {
                    pages?: Array<{ data?: Array<Record<string, unknown>> }>;
                    pageParams?: unknown[];
                };
                if (!Array.isArray(o.pages)) return old;

                return {
                    ...o,
                    pages: o.pages.map((page) => {
                        if (!page || typeof page !== 'object' || !Array.isArray(page.data)) return page;
                        return {
                            ...page,
                            data: page.data.map((item) => {
                                const id = Number((item as { id?: unknown }).id);
                                if (!Number.isFinite(id) || id !== videoId) return item;
                                return { ...item, ...data };
                            }),
                        };
                    }),
                };
            });
        },
        onError: (error) => {
            if (axios.isAxiosError(error) && error.response?.status === 401) {
                return;
            }
            toast.error(t('toast.reactionError'));
        },
    });
}

