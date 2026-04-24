import { useState, type RefObject } from 'react';
import InteractionBtn from '@components/buttons/InteractionBtn/InteractionBtn';
import { Popover } from '@components/ui/Popups/Popover';
import MenuOptionsContent, {type MenuOption} from '@components/ui/Popups/Popover/popoverContent/MenuOptionsContent/MenuOptionsContent';
import type { ShortsPlayerRef } from '@components/features/MediaPlayers/ShortsPlayer';
import styles from './InteractionPanel.module.scss';

import VolumeOn from '@assets/svg/volumeOn.svg?react';
import VolumeOff from '@assets/svg/volumeOff.svg?react';
import LikeIcon from '@assets/svg/favorite.svg?react';
import DislikeIcon from '@assets/svg/dislike.svg?react';
import CommentIcon from '@assets/svg/comment.svg?react';
import ShareIcon from '@assets/svg/share.svg?react';
import EllipsisIcon from '@assets/svg/ellipsisHor.svg?react';

import ArrowTop from '@assets/svg/arrows/arrowTop.svg?react';
import ArrowBottom from '@assets/svg/arrows/arrowBottom.svg?react';

import BlockIcon from '@assets/svg/block.svg?react';
import FeedbackIcon from '@assets/svg/feedback.svg?react';
import AutoScroll from '@assets/svg/auto_scroll.svg?react';

import { useTranslation } from 'react-i18next';
import EllipsisBtn from '@components/buttons/EllipsisBtn/EllipsisBtn';

function InteractionPanel({
    playerRef,
    onCommentClick,
    onScrollUp,
    onScrollDown,
    likes = 0,
    dislikes = 0,
    commentsCount = 0,
    onLike,
    onDislike,
    disabled,
}: {
    playerRef: RefObject<ShortsPlayerRef | null>;
    onCommentClick: () => void;
    onScrollUp?: () => void;
    onScrollDown?: () => void;
    likes?: number;
    dislikes?: number;
    commentsCount?: number;
    onLike?: () => void;
    onDislike?: () => void;
    disabled?: boolean;
}) {
    const { t } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const [isMuted, setIsMuted] = useState(true);
    const [volume, setVolume] = useState(100);
    const [showVolumeSlider, setShowVolumeSlider] = useState(false);

    const ELLIPSIS_ACTIONS: MenuOption[] = [
        {
            label: t('interactionPanel.ellipsisActions.notShow'),
            value: 'notshow',
            icon: BlockIcon,
        },
        {
            label: t('interactionPanel.ellipsisActions.autoScroll'),
            value: 'autoscroll',
            icon: AutoScroll,
        },
        {
            label: t('interactionPanel.share'),
            value: 'share',
            icon: ShareIcon,
        },
        {
            label: t('interactionPanel.ellipsisActions.report'),
            value: 'report',
            icon: FeedbackIcon,
        },
    ];

    const handleSubscribeOption = (option: MenuOption) => {
        console.log('Selected subscription option:', option.value);
    };

    const handleVolumeToggle = () => {
        if (playerRef.current) {
            playerRef.current.toggleMute();
            setIsMuted(playerRef.current.getMuted());
        }
    };

    const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newVolume = Number(e.target.value);
        setVolume(newVolume);
        if (playerRef.current) {
            playerRef.current.setVolume(newVolume / 100);
            if (newVolume > 0) {
                setIsMuted(true);
            }
        }
    };

    const handleClickEllipsis = () => {
        console.log('ellipsis btn render');
    };

    return (
        <div className={styles.interactionPanel}>
            <div 
                className={styles.volumeControl}
                onMouseEnter={() => setShowVolumeSlider(true)}
                onMouseLeave={() => setShowVolumeSlider(false)}
            >
                <InteractionBtn 
                    icon={isMuted ? <VolumeOn /> : <VolumeOff />} 
                    title={isMuted ? t('interactionPanel.soundOn') : t('interactionPanel.soundOff')}
                    background 
                    onClick={handleVolumeToggle}
                />
                {showVolumeSlider && (
                    <div className={styles.volumeSliderWrapper}>
                        <input
                            type="range"
                            min="0"
                            max="100"
                            value={volume}
                            onChange={handleVolumeChange}
                            className={styles.volumeSlider}
                            // orient="vertical"
                        />
                    </div>
                )}
            </div>

            <div className={styles.centeredBtns}>
                <InteractionBtn
                    icon={<LikeIcon />}
                    title={t('interactionPanel.like')}
                    text={String(likes)}
                    textDir="ver"
                    background
                    onClick={onLike}
                    disabled={disabled}
                />
                <InteractionBtn
                    icon={<DislikeIcon />}
                    title={t('interactionPanel.dislike')}
                    text={String(dislikes)}
                    textDir="ver"
                    background
                    onClick={onDislike}
                    disabled={disabled}
                />
                <InteractionBtn
                    icon={<CommentIcon />}
                    title={t('interactionPanel.comments')}
                    text={String(commentsCount)}
                    textDir="ver"
                    background
                    onClick={onCommentClick}
                />
                {/* <InteractionBtn
                    icon={<ShareIcon />}
                    title={t('interactionPanel.share')}
                    textDir="ver"
                    background
                /> */}
                <Popover
                    trigger={<InteractionBtn icon={<EllipsisIcon />} textDir="ver" background />}
                    content={
                        <MenuOptionsContent
                            options={ELLIPSIS_ACTIONS}
                            onOptionClick={handleSubscribeOption}
                            sizeOptionIcon={'lg'}
                        />
                    }
                    placement="right-start"
                    isOpen={isOpen}
                    onOpenChange={setIsOpen}
                />
            </div>

            <div className={styles.sliderControls}>
                <InteractionBtn icon={<ArrowTop />} title={t('interactionPanel.scrollUp')} background onClick={onScrollUp} />
                <InteractionBtn icon={<ArrowBottom />} title={t('interactionPanel.scrollDown')} background onClick={onScrollDown} />
            </div>
        </div>
    );
}

export default InteractionPanel;
