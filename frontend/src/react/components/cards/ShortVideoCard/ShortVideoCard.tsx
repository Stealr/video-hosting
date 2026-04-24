import { Link, useNavigate } from 'react-router-dom';
import { routerPaths } from '@/react/app/routerPaths';
import EllipsisBtn from '@components/buttons/EllipsisBtn/EllipsisBtn';
import ViewsLabel from '@components/lib/Labels/ViewsLabel/ViewsLabel';
import styles from './ShortVideoCard.module.scss';

import { stopPropagation } from '@/react/helper/stopPropagation';
import type { MenuOption } from '@components/ui/Popups/Popover/popoverContent/MenuOptionsContent/MenuOptionsContent';

import WatchLaterIcon from '@assets/svg/sidebar/more_time.svg?react';
import PlaylistAddIcon from '@assets/svg/sidebar/animated_images.svg?react';
import BlockIcon from '@assets/svg/block.svg?react';

type ShortVideoCardProps = {
    id: string;
    imageUrl: string;
    title: string;
    views: number;
};

const shortVideoActionOptions: MenuOption[] = [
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

const ShortVideoCard = ({ id, imageUrl, title, views }: ShortVideoCardProps) => {
    const navigate = useNavigate();
    
    const handleClickCard = () => {
        navigate(routerPaths.viewShort(id));
    };

    return (
        <div className={styles.card}>
            <Link to={routerPaths.viewShort(id)}>
                <div className={styles.image}>
                    <img src={imageUrl} alt={title} />
                </div>
            </Link>
            <div className={styles.bottom} onClick={handleClickCard} role="button" tabIndex={0}>
                <div className={styles.info}>
                    <Link to={routerPaths.viewShort(id)}>
                        <p className={styles.title} title={title}>
                            {title}
                        </p>
                    </Link>
                    <ViewsLabel views={views} />
                </div>
                <div onClick={stopPropagation}>
                    <EllipsisBtn options={shortVideoActionOptions} />
                </div>
            </div>
        </div>
    );
};

export default ShortVideoCard;
