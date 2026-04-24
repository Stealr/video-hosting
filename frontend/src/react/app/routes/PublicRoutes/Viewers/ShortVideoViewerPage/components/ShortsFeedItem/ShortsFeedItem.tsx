import { useRef, useEffect } from 'react';
import InteractionPanel from '../InteractionPanel/InteractionPanel';
import ShortsPlayer, { type ShortsPlayerRef } from '@components/features/MediaPlayers/ShortsPlayer';
import InfoPanel from '../InfoPanel/InfoPanel';
import { useSetVideoReaction } from '@/react/hooks/api/content/useVideoReactions';

import styles from './ShortsFeedItem.module.scss';

import clsx from 'clsx';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function ShortsFeedItem({
    shortData,
    isActive = false,
    isCommentOpen,
    setIsCommentOpen,
    onScrollUp,
    onScrollDown,
}: {
    shortData: any;
    isActive?: boolean;
    isCommentOpen: boolean;
    setIsCommentOpen: React.Dispatch<React.SetStateAction<boolean>>;
    onScrollUp?: () => void;
    onScrollDown?: () => void;
}) {
    const playerRef = useRef<ShortsPlayerRef | null>(null);
    const setReaction = useSetVideoReaction();

    const videoId = Number(shortData?.id);
    const currentReaction = (shortData?.myReaction ?? null) as 'like' | 'dislike' | null;

    const handleLike = () => {
        const next = currentReaction === 'like' ? null : 'like';
        setReaction.mutate({ videoId, reaction: next });
    };

    const handleDislike = () => {
        const next = currentReaction === 'dislike' ? null : 'dislike';
        setReaction.mutate({ videoId, reaction: next });
    };

    // Запускаем/останавливаем видео в зависимости от того, активен ли элемент
    useEffect(() => {
        if (!playerRef.current) return;
        if (isActive) {
            playerRef.current.play();
        } else {
            playerRef.current.pause();
        }
    }, [isActive]);

    return (
        <div className={clsx(styles.shortViewer, { [styles.commentsOpen]: isCommentOpen })}>
            <div className={clsx(styles.infoPanel, { [styles.uiHidden]: !isActive })}>
                <div className={styles.infoPanelInner}>
                    <InfoPanel shortData={shortData} />
                </div>
            </div>

            <div className={styles.videoColumn}>
                <div className={styles.playerWrapper}>
                    <div className={clsx(styles.infoPanelMobile, { [styles.uiHidden]: !isActive })}>
                        <div className={styles.infoPanelInnerMob}>
                            <InfoPanel shortData={shortData} mobile />
                        </div>
                    </div>
                    <ShortsPlayer
                        ref={playerRef}
                        src={shortData.hlsUrl || ''}
                        title={shortData.title}
                        autoPlay={isActive}
                        muted={false}
                        loop={true}
                    />
                </div>
                <div className={clsx(styles.actionPanel, { [styles.uiHidden]: !isActive })}>
                    <InteractionPanel
                        playerRef={playerRef}
                        onCommentClick={() => setIsCommentOpen(!isCommentOpen)}
                        onScrollUp={onScrollUp}
                        onScrollDown={onScrollDown}
                        likes={shortData.likes}
                        dislikes={shortData.dislikes}
                        commentsCount={shortData.commentsCount}
                        onLike={handleLike}
                        onDislike={handleDislike}
                        disabled={setReaction.isPending || !Number.isFinite(videoId) || videoId <= 0}
                    />
                </div>
            </div>
        </div>
    );
}

export default ShortsFeedItem;
