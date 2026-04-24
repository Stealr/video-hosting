import CommentCard from '@components/cards/CommentCard/CommentCard';
import CommentInput from '@components/inputs/CommentInput/CommentInput';
import styles from './CommentBlock.module.scss';

import FilterIcon from '@assets/svg/filter.svg?react';

import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { useCreateVideoComment } from '@/react/hooks/api/content/useVideoComments';
import { useQueryClient } from '@tanstack/react-query';

function CommentBlock({ comments, videoId }: { comments: any[]; videoId: number }) {
    const { t } = useTranslation();
    const queryClient = useQueryClient();
    const createComment = useCreateVideoComment();
    const [text, setText] = useState('');

    const submit = async () => {
        const trimmed = text.trim();
        if (!trimmed) return;
        if (!Number.isFinite(videoId) || videoId <= 0) return;

        try {
            const created = await createComment.mutateAsync({ videoId, text: trimmed });
            setText('');

            // Update comments query cache(s) directly to avoid request cascades.
            queryClient.setQueriesData({ queryKey: ['videoComments', videoId] }, (old: unknown) => {
                if (!old || typeof old !== 'object') return old;
                const o = old as { data?: unknown[]; total?: number };
                if (!Array.isArray(o.data)) return old;
                return {
                    ...o,
                    data: [created, ...o.data],
                    total: typeof o.total === 'number' ? o.total + 1 : o.total,
                };
            });

            // Keep counters in details/feed in sync (no refetch).
            const bumpCount = (old: unknown) => {
                if (!old || typeof old !== 'object') return old;
                const o = old as Record<string, unknown>;
                const prev = typeof o.commentsCount === 'number' ? o.commentsCount : undefined;
                return {
                    ...o,
                    commentsCount: prev !== undefined ? prev + 1 : o.commentsCount,
                };
            };
            queryClient.setQueryData(['short', videoId], bumpCount);
            queryClient.setQueryData(['video', videoId], bumpCount);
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
                                return bumpCount(item) as Record<string, unknown>;
                            }),
                        };
                    }),
                };
            });
        } catch {
            // handled by apiClient interceptors/toasts
        }
    };

    return (
        <div className={styles.commentBlock}>
            <div className={styles.commentBlockHeader}>
                <h3>
                    {t('commentSection.title')} <span className={styles.commentCount}>{comments.length}</span>
                </h3>
                <FilterIcon />
            </div>

            <div className={styles.commentList}>
                {comments.map((comment) => (
                    <CommentCard key={comment.id} {...comment} variant="compact" />
                ))}
            </div>

            <div className={styles.commentInput}>
                <CommentInput
                    value={text}
                    onChange={(e) => setText(e.currentTarget.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            e.preventDefault();
                            submit();
                        }
                    }}
                    disabled={createComment.isPending}
                />
            </div>
        </div>
    );
}

export default CommentBlock;
