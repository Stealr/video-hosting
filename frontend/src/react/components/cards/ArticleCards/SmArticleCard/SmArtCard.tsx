import { Link, useNavigate } from 'react-router-dom';
import { routerPaths } from '@/react/app/routerPaths';
import EllipsisBtn from '@components/buttons/EllipsisBtn/EllipsisBtn';
import TimeAgoLabel from '@components/lib/Labels/TimeAgoLabel/TimeAgoLabel';
import styles from './SmArtCard.module.scss';

import { stopPropagation } from '@/react/helper/stopPropagation';
import type { MenuOption } from '@components/ui/Popups/Popover/popoverContent/MenuOptionsContent/MenuOptionsContent';

import WatchLaterIcon from '@assets/svg/sidebar/more_time.svg?react';
import PlaylistAddIcon from '@assets/svg/sidebar/animated_images.svg?react';
import BlockIcon from '@assets/svg/block.svg?react';

type SmArtCardProps = {
    id: string;
    imageUrl: string;
    title: string;
    author: string;
    date: string;
};

const articleActionOptions: MenuOption[] = [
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
        label: 'Скрыть статью',
        value: 'block_article',
        icon: BlockIcon,
    },
];

function SmArtCard({ id, imageUrl, title, author, date }: SmArtCardProps) {
    const navigate = useNavigate();

    const handleClickCard = () => {
        navigate(routerPaths.viewArticle(id));
    };

    return (
        <div className={styles.card} onClick={handleClickCard} role="button" tabIndex={0}   >
            <Link to={routerPaths.viewArticle(id)} onClick={stopPropagation}>
                <div className={styles.thumbContainer}>
                    <img src={imageUrl} alt={title} className={styles.thumb} />
                </div>
            </Link>

            <div className={styles.body}>
                <Link to={routerPaths.viewArticle(id)} onClick={stopPropagation}>
                    <p className={styles.title} title={title}>
                        {title}
                    </p>
                </Link>
                <Link to={routerPaths.channel(author)} onClick={stopPropagation}>
                    <p className={styles.author} title={author}>
                        {author}
                    </p>
                </Link>

                <div className={styles.date}>
                    <TimeAgoLabel date={date} />
                </div>
            </div>

            <div className={styles.menu} onClick={stopPropagation}>
                <EllipsisBtn options={articleActionOptions} />
            </div>
        </div>
    );
}

export default SmArtCard;
