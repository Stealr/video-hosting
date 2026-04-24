import EllipsisBtn from '@components/buttons/EllipsisBtn/EllipsisBtn';
import clsx from 'clsx';
import { Link, useNavigate } from 'react-router-dom';
import { routerPaths } from '@/react/app/routerPaths';
import SmallContent from './components/SmallContent';
import LargeContent from './components/LargeContent';
import styles from './HorizontalVideoCard.module.scss';

import { stopPropagation } from '@/react/helper/stopPropagation';

type HorizontalVideoCardTypes = {
    id: string;
    thumbnailSrc: string;
    videoTitle: string;
    channelAvatarSrc: string;
    channelName: string;
    viewCount: number;
    uploadTime: string;
    description: string;
    size: 'lg' | 'md' | 'sm';
};

import WatchLaterIcon from '@assets/svg/sidebar/more_time.svg?react';
import PlaylistAddIcon from '@assets/svg/sidebar/animated_images.svg?react';
import BlockIcon from '@assets/svg/block.svg?react';
import type { MenuOption } from '@components/ui/Popups/Popover/popoverContent/MenuOptionsContent/MenuOptionsContent';

const videoActionOptions: MenuOption[] = [
    {
        label: 'Смотреть позже',
        value: 'watch_later',
        icon: WatchLaterIcon,
    },
    {
        label: 'Добавить в плейлист',
        value: 'add_playlist',
        icon: PlaylistAddIcon,
    },
    {
        label: 'Скрыть видео',
        value: 'block_video',
        icon: BlockIcon,
    },
];

function HorizontalVideoCard({
    id,
    thumbnailSrc,
    videoTitle,
    channelAvatarSrc,
    channelName,
    viewCount,
    uploadTime,
    description,
    size,
}: HorizontalVideoCardTypes) {
    const isSmall = size === 'sm';

    const navigate = useNavigate();

    const handleClickCard = () => {
        navigate(routerPaths.viewVideo(id));
    };

    return (
        <div className={clsx(styles.cardVideo, styles[size])}>
            <Link
                to={routerPaths.viewVideo(id)}
                className={clsx(styles.thumbContainer, styles[size])}
            >
                <div className={styles.thumbnailWrapper}>
                    <img src={thumbnailSrc} alt={videoTitle} className={styles.thumbnail} />
                </div>
            </Link>
            <div className={styles.rightPart} onClick={handleClickCard} role="button" tabIndex={0}>
                {isSmall ? (
                    <SmallContent
                        id={id}
                        videoTitle={videoTitle}
                        channelName={channelName}
                        viewCount={viewCount}
                        uploadTime={uploadTime}
                        videoActionOptions={videoActionOptions}
                    />
                ) : (
                    <>
                        <LargeContent
                            id={id}
                            videoTitle={videoTitle}
                            channelAvatarSrc={channelAvatarSrc}
                            channelName={channelName}
                            viewCount={viewCount}
                            uploadTime={uploadTime}
                            description={description}
                            size={size}
                        />
                        <div onClick={stopPropagation}>
                            <EllipsisBtn options={videoActionOptions} />
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

export default HorizontalVideoCard;
