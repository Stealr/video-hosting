import Avatar from '@components/lib/Avatar/Avatar';
import ViewsLabel from '@components/lib/Labels/ViewsLabel/ViewsLabel';
import TimeAgoLabel from '@components/lib/Labels/TimeAgoLabel/TimeAgoLabel';
import InlineList from '@components/lib/InlineList/InlineList';
import clsx from 'clsx';
import styles from '../HorizontalVideoCard.module.scss';

import { stopPropagation } from '@/react/helper/stopPropagation';
import { routerPaths } from '@/react/app/routerPaths';
import { Link } from 'react-router-dom';

type LargeContentProps = {
    id: string;
    videoTitle: string;
    channelAvatarSrc: string;
    channelName: string;
    viewCount: number;
    uploadTime: string;
    description: string;
    size: 'lg' | 'md';
};

const LargeContent = ({
    id,
    videoTitle,
    channelAvatarSrc,
    channelName,
    viewCount,
    uploadTime,
    description,
    size,
}: LargeContentProps) => (
    <div className={styles.content}>
        <div>
            <Link to={routerPaths.viewVideo(id)} onClick={stopPropagation}>
                <p className={styles.title} title={videoTitle}>
                    {videoTitle}
                </p>
            </Link>

            <InlineList className={styles.meta}>
                <ViewsLabel views={viewCount} />
                <TimeAgoLabel date={uploadTime} />
            </InlineList>
        </div>

        <Link to={routerPaths.channel(channelName)} onClick={stopPropagation}>
            <div className={styles.channel}>
                <Avatar image={channelAvatarSrc} size={'s24'} className={styles.avatar} />
                <div className={styles.channelName} title={channelName}>
                    {channelName}
                </div>
            </div>
        </Link>

        <div className={clsx(styles.description, styles[size])} title={description}>
            {description}
        </div>
    </div>
);

export default LargeContent;
