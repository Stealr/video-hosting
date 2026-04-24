import CommentInput from '@components/inputs/CommentInput/CommentInput';
import CommentCard from '@components/cards/CommentCard/CommentCard';
import ArrowIcon from '@assets/svg/arrows/arrowWithoutTail.svg?react';
import styles from './CommentSection.module.scss';

import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { useCreateVideoComment } from '@/react/hooks/api/content/useVideoComments';
import { useQueryClient } from '@tanstack/react-query';

type CommentSectionProps = {
    comments: any;
    videoId: number;
};

function CommentSection({ comments, videoId }: CommentSectionProps) {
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

            const bumpCount = (old: unknown) => {
                if (!old || typeof old !== 'object') return old;
                const o = old as Record<string, unknown>;
                const prev = typeof o.commentsCount === 'number' ? o.commentsCount : undefined;
                return {
                    ...o,
                    commentsCount: prev !== undefined ? prev + 1 : o.commentsCount,
                };
            };
            queryClient.setQueryData(['video', videoId], bumpCount);
            queryClient.setQueryData(['short', videoId], bumpCount);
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
        <div>
            <div className={styles.commentSectionHeader}>
                <div className={styles.headerTitle}>
                    <h1>
                        {t('commentSection.title')} <span>{comments.length}</span>
                    </h1>
                    <ArrowIcon />
                </div>

                <CommentInput
                    variant="default"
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

            <div className={styles.commentsList}>
                {comments.map((comment: any) => (
                    <CommentCard key={comment.id} {...comment} />
                ))}
            </div>
        </div>
    );
}

export default CommentSection;
