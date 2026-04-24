import { usePageTitle } from '@hooks/usePageTitle';
import { useState, useEffect, useMemo, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { useModal } from '@hooks/useModal';
import { useQueryClient } from '@tanstack/react-query';
import ShortsFeedItem from './components/ShortsFeedItem/ShortsFeedItem';
import CommentBlock from './components/CommentBlock/CommentBlock';
import CommentContentModal from '@components/ui/Popups/Modal/modalContent/CommentContentModal/CommentContentModal';
import styles from './ShortVideoViewerPage.module.scss';
import useWindowWidth from '@hooks/useWindowWidth';
import { useVideosFeed } from '@/react/hooks/api/content/useContentFeeds';
import { useShortById } from '@/react/hooks/api/content/useContentById';
import { useVideoComments } from '@/react/hooks/api/content/useVideoComments';
import { useShortsNavigation } from './hooks/useShortsNavigation';
import type { VideoListItem } from '@/react/services/api/content';

import clsx from 'clsx';

type TransformedShort = {
    id: string;
    title: string;
    description: string | null;
    thumbnailUrl: string | null;
    likes: number;
    dislikes: number;
    commentsCount: number;
    myReaction: 'like' | 'dislike' | null;
    author: {
        id: string;
        name: string | null;
        avatarUrl: string;
        subscribers: number;
    };
    comments: unknown[];
};

function ShortVideoViewerPage() {
    const { id } = useParams<{ id: string }>();
    const { data: shortsQuery, isLoading } = useVideosFeed({ type: 'short', limit: 20 });
    const shorts: VideoListItem[] = shortsQuery?.pages.flatMap((p) => p.data) ?? [];

    // Преобразуем данные из бекенда в базовый формат (без hlsUrl — он подгружается отдельно)
    const transformedVideos: TransformedShort[] = useMemo(() => {
        return shorts.map((short) => ({
            id: String(short.id),
            title: short.title,
            description: short.description,
            thumbnailUrl: short.thumbnailUrl,
            likes: short.likes ?? 0,
            dislikes: short.dislikes ?? 0,
            commentsCount: short.commentsCount ?? 0,
            myReaction: null,
            author: {
                id: 'user1',
                name: short.channelUsername,
                avatarUrl: '',
                subscribers: 0,
            },
            comments: [],
        }));
    }, [shorts]);

    // Хук навигации: отслеживает скролл, обновляет URL, префетчит пул из 3
    const { feedRef, activeId, registerItemRef, scrollToNext, scrollToPrev } =
        useShortsNavigation({ items: transformedVideos, currentId: id });

    // Запрашиваем детали для активного шортса (hlsUrl)
    const { data: activeShortDetails } = useShortById(activeId ? Number(activeId) : 0);
    const { data: activeShortComments } = useVideoComments(activeId ? Number(activeId) : 0, { limit: 50 });

    const activeShortData = transformedVideos.find((item) => item.id === activeId) || transformedVideos[0];
    const mergedActiveShortData = activeShortData
        ? {
              ...activeShortData,
              likes: activeShortDetails?.likes ?? activeShortData.likes,
              dislikes: activeShortDetails?.dislikes ?? activeShortData.dislikes,
              commentsCount: activeShortDetails?.commentsCount ?? activeShortData.commentsCount,
              myReaction: (activeShortDetails?.myReaction ?? activeShortData.myReaction) as 'like' | 'dislike' | null,
              comments: activeShortComments?.data ?? [],
          }
        : null;
    const pageTitle = activeShortData?.title || 'Короткое видео';

    const helmet = usePageTitle(pageTitle);
    const { openModal } = useModal();
    const windowWidth = useWindowWidth();
    const queryClient = useQueryClient();

    const [isCommentOpen, setIsCommentOpen] = useState(false);
    const isMobileView = windowWidth <= 880;

    useEffect(() => {
        if (isCommentOpen && isMobileView && mergedActiveShortData) {
            openModal(<CommentContentModal comments={mergedActiveShortData.comments} />, 'small');
            setIsCommentOpen(false);
        }
    }, [isCommentOpen, isMobileView, openModal, mergedActiveShortData]);

    // Получаем hlsUrl для конкретного шортса из кэша react-query
    const getHlsUrl = useCallback(
        (shortId: string): string => {
            // Для активного шортса используем данные из хука
            if (shortId === activeId && activeShortDetails?.hlsUrl) {
                return activeShortDetails.hlsUrl;
            }
            // Для соседних шортсов проверяем кэш react-query (они были префетчены)
            const cachedData = queryClient.getQueryData<unknown>(['short', Number(shortId)]);
            if (cachedData && typeof cachedData === 'object' && 'hlsUrl' in cachedData) {
                const hlsUrl = (cachedData as { hlsUrl?: string }).hlsUrl;
                if (hlsUrl) return hlsUrl;
            }
            return '';
        },
        [activeId, activeShortDetails, queryClient]
    );

    if (isLoading) {
        return <div>Loading...</div>;
    }

    return (
        <>
            {helmet}

            <div className={styles.shortVideoViewerPage}>
                <div ref={feedRef} className={styles.shortsFeed}>
                    {transformedVideos.map((shortData) => {
                        const isActiveItem = shortData.id === activeId;
                        const data = isActiveItem && mergedActiveShortData ? mergedActiveShortData : shortData;

                        return (
                            <div
                                key={data.id}
                                className={styles.wrapperShortItem}
                                data-short-id={data.id}
                                ref={(el) => registerItemRef(data.id, el)}
                            >
                                <ShortsFeedItem
                                    shortData={{
                                        ...data,
                                        hlsUrl: getHlsUrl(data.id),
                                    }}
                                    isActive={data.id === activeId}
                                    isCommentOpen={isCommentOpen}
                                    setIsCommentOpen={setIsCommentOpen}
                                    onScrollUp={scrollToPrev}
                                    onScrollDown={scrollToNext}
                                />
                            </div>
                        );
                    })}
                </div>

                {!isMobileView && (
                    <div className={clsx(styles.commentColumn, { [styles.openedComments]: isCommentOpen })}>
                        {isCommentOpen && mergedActiveShortData && <CommentBlock comments={mergedActiveShortData.comments} videoId={Number(mergedActiveShortData.id)} />}
                    </div>
                )}
            </div>
        </>
    );
}

export default ShortVideoViewerPage;
