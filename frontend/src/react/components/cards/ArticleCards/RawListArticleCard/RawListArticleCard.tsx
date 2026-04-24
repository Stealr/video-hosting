import { Link, useNavigate } from 'react-router-dom';
import { routerPaths } from '@/react/app/routerPaths';
import EllipsisBtn from '@components/buttons/EllipsisBtn/EllipsisBtn';
import ViewsLabel from '@components/lib/Labels/ViewsLabel/ViewsLabel';
import TimeAgoLabel from '@components/lib/Labels/TimeAgoLabel/TimeAgoLabel';
import InlineList from '@components/lib/InlineList/InlineList';
import styles from './RawListArticleCard.module.scss';

import { stopPropagation } from '@/react/helper/stopPropagation';
import type { MenuOption } from '@components/ui/Popups/Popover/popoverContent/MenuOptionsContent/MenuOptionsContent';
import WatchLaterIcon from '@assets/svg/sidebar/more_time.svg?react';
import PlaylistAddIcon from '@assets/svg/sidebar/animated_images.svg?react';
import BlockIcon from '@assets/svg/block.svg?react';

type RawListArticleCardProps = {
    id: string;
    imageUrl: string;
    title: string;
    views: number;
    date: string;
    text: string;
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

function RawListArticleCard({ id, imageUrl, title, views, date, text }: RawListArticleCardProps) {
    const navigate = useNavigate();

    const handleClickCard = () => {
        navigate(routerPaths.viewArticle(id));
    };

    return (
        <div className={styles.listCard} onClick={handleClickCard}>
            <Link to={routerPaths.viewArticle(id)} onClick={stopPropagation} className={styles.thumbLink}>
                <img src={imageUrl} alt={title} className={styles.thumb} />
            </Link>

            <div className={styles.body}>
                <Link to={routerPaths.viewArticle(id)} onClick={stopPropagation}>
                    <p className={styles.title} title={title}>
                        {title}
                    </p>
                </Link>
                <p className={styles.description} title={text}>
                    {text}
                </p>

                <InlineList>
                    <div className={styles.views}>
                        <ViewsLabel views={views} />
                    </div>
                    <TimeAgoLabel date={date} />
                </InlineList>
            </div>

            <div className={styles.menu} onClick={stopPropagation}>
                <EllipsisBtn options={articleActionOptions} />
            </div>
        </div>
    );
}

export default RawListArticleCard;
