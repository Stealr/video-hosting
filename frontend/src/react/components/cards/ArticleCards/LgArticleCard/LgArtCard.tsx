import { Link, useNavigate } from 'react-router-dom';
import { routerPaths } from '@/react/app/routerPaths';
import EllipsisBtn from '@components/buttons/EllipsisBtn/EllipsisBtn';
import Avatar from '@components/lib/Avatar/Avatar';
import ViewsLabel from '@components/lib/Labels/ViewsLabel/ViewsLabel';
import TimeAgoLabel from '@components/lib/Labels/TimeAgoLabel/TimeAgoLabel';
import InlineList from '@components/lib/InlineList/InlineList';
import styles from './LgArtCard.module.scss';
import type { MenuOption } from '@components/ui/Popups/Popover/popoverContent/MenuOptionsContent/MenuOptionsContent';

import { stopPropagation } from '@/react/helper/stopPropagation';

import WatchLaterIcon from '@assets/svg/sidebar/more_time.svg?react';
import PlaylistAddIcon from '@assets/svg/sidebar/animated_images.svg?react';
import BlockIcon from '@assets/svg/block.svg?react';

type LgArtCardProps = {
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

function LgArtCard({ id, imageUrl, title, avatar, author, views, date, text }: LgArtCardProps) {
    const navigate = useNavigate();

    const handleClickCard = () => {
        navigate(routerPaths.viewArticle(id));
    };

    return (
        <div
            className={styles.card}
            style={{ backgroundImage: `url(${imageUrl})` }}
            onClick={handleClickCard}
            role="button"
            tabIndex={0}
        >
            <div className={styles.content}>
                <div className={styles.ellipsis} onClick={stopPropagation}>
                    <EllipsisBtn options={articleActionOptions} />
                </div>

                <p className={styles.title} title={title}>
                    <Link to={routerPaths.viewArticle(id)} onClick={stopPropagation}>{title}</Link>
                </p>

                <div className={styles.footer} onClick={stopPropagation}>
                    <div className={styles.meta}>
                        <Link to={routerPaths.channel(author)} onClick={stopPropagation}>
                            <div className={styles.channelBlock}>
                                <Avatar image={avatar} size={'s32'} />
                                <span className={styles.channel}>{author}</span>
                            </div>
                        </Link>
                        <InlineList>
                            <ViewsLabel views={views} />
                            <TimeAgoLabel date={date} />
                        </InlineList>
                    </div>

                    <p className={styles.text} title={text}>
                        {text}
                    </p>
                </div>
            </div>
        </div>
    );
}

export default LgArtCard;
