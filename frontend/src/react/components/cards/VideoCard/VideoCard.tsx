import { Link, useNavigate } from 'react-router-dom';
import { routerPaths } from '@/react/app/routerPaths';
import TimeAgoLabel from '@components/lib/Labels/TimeAgoLabel/TimeAgoLabel';
import ViewsLabel from '@components/lib/Labels/ViewsLabel/ViewsLabel';
import InlineList from '@components/lib/InlineList/InlineList';
import EllipsisBtn from '@components/buttons/EllipsisBtn/EllipsisBtn';
import type { MenuOption } from '@components/ui/Popups/Popover/popoverContent/MenuOptionsContent/MenuOptionsContent';

import { stopPropagation } from '@/react/helper/stopPropagation';

import WatchLaterIcon from '@assets/svg/sidebar/more_time.svg?react';
import PlaylistAddIcon from '@assets/svg/sidebar/animated_images.svg?react';
import BlockIcon from '@assets/svg/block.svg?react';

import Avatar from '@components/lib/Avatar/Avatar';
import styles from './VideoCard.module.scss';

import { type VideoCardTypes } from '@/types/VideoCard';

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

const VideoCard = ({
    id,
    thumbnailSrc,
    videoTitle,
    channelAvatarSrc,
    channelName,
    channelSlug,
    viewCount,
    uploadTime,
}: VideoCardTypes) => {
    const navigate = useNavigate();
    const channelRouteSlug = channelSlug ?? channelName;

    const handleClickCard = () => {
        navigate(routerPaths.viewVideo(id));
    };

    return (
        <div className={styles.VideoCard}>
            <Link to={routerPaths.viewVideo(id)} className={styles.link}>
                <img src={thumbnailSrc} alt={videoTitle} className={styles.thumbnail} />
            </Link>
            <div className={styles.bottom} onClick={handleClickCard} role="button" tabIndex={0}>
                <div className={styles.content}>
                    <Link to={routerPaths.channel(channelRouteSlug)} onClick={stopPropagation}>
                        <div className={styles.avatar}>
                            <Avatar image={channelAvatarSrc} size={'s48'} />
                        </div>
                    </Link>
                    <div className={styles.info}>
                        <Link
                            to={routerPaths.viewVideo(id)}
                            className={styles.link}
                            onClick={stopPropagation}
                        >
                            <div className={styles.title} title={videoTitle}>
                                {videoTitle}
                            </div>
                        </Link>
                        <Link to={routerPaths.channel(channelRouteSlug)} onClick={stopPropagation}>
                            <div className={styles.channel} title={channelName}>
                                {channelName}
                            </div>
                        </Link>
                        <InlineList>
                            <ViewsLabel views={viewCount} />
                            <TimeAgoLabel date={uploadTime} />
                        </InlineList>
                    </div>
                </div>

                <div onClick={stopPropagation}>
                    <EllipsisBtn options={videoActionOptions} />
                </div>
            </div>
        </div>
    );
};

export default VideoCard;
