import { Link } from 'react-router-dom';
import { routerPaths } from '@/react/app/routerPaths';
import EllipsisBtn from '@components/buttons/EllipsisBtn/EllipsisBtn';
import Avatar from '@components/lib/Avatar/Avatar';
import ViewsLabel from '@components/lib/Labels/ViewsLabel/ViewsLabel';
import TimeAgoLabel from '@components/lib/Labels/TimeAgoLabel/TimeAgoLabel';
import InlineList from '@components/lib/InlineList/InlineList';
import styles from './MdArticleCard.module.scss';

import { stopPropagation } from '@/react/helper/stopPropagation';
import type { MenuOption } from '@components/ui/Popups/Popover/popoverContent/MenuOptionsContent/MenuOptionsContent';

import WatchLaterIcon from '@assets/svg/sidebar/more_time.svg?react';
import PlaylistAddIcon from '@assets/svg/sidebar/animated_images.svg?react';
import BlockIcon from '@assets/svg/block.svg?react';

type MdArticleCardProps = {
    id: string;
    imageUrl: string;
    title: string;
    avatar: string;
    author: string;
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

function MdArticleCard({
    id,
    imageUrl,
    title,
    avatar,
    author,
    views,
    date,
    text,
}: MdArticleCardProps) {
    return (
        <div className={styles.card}>
            <Link to={routerPaths.viewArticle(id)}>
                <img src={imageUrl} alt={title} className={styles.thumbnail} />
            </Link>
            <div className={styles.header}>
                <Link to={routerPaths.channel(author)}>
                    <Avatar image={avatar} size={'s48'} />
                </Link>
                <div className={styles.articleInfo}>
                    <Link to={routerPaths.channel(author)}>
                        <p className={styles.channel}>{author}</p>
                    </Link>
                    <InlineList>
                        <div className={styles.views}>
                            <ViewsLabel views={views} />
                        </div>
                        <TimeAgoLabel date={date} />
                    </InlineList>
                </div>
                <div className={styles.ellipsis} onClick={stopPropagation}>
                    <EllipsisBtn options={articleActionOptions} />
                </div>
            </div>

            <div>
                <Link to={routerPaths.viewArticle(id)}>
                    <p className={styles.title} title={title}>
                        {title}
                    </p>
                </Link>
                <p className={styles.text} title={text}>
                    {text}
                </p>
            </div>
        </div>
    );
}

export default MdArticleCard;
