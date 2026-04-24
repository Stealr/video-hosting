import ViewsLabel from '@components/lib/Labels/ViewsLabel/ViewsLabel';
import TimeAgoLabel from '@components/lib/Labels/TimeAgoLabel/TimeAgoLabel';
import InlineList from '@components/lib/InlineList/InlineList';
import clsx from 'clsx';
import EllipsisBtn from '@components/buttons/EllipsisBtn/EllipsisBtn';
import styles from '../HorizontalVideoCard.module.scss';

import { stopPropagation } from '@/react/helper/stopPropagation';
import { routerPaths } from '@/react/app/routerPaths';
import { Link } from 'react-router-dom';
import type { MenuOption } from '@components/ui/Popups/Popover/popoverContent/MenuOptionsContent/MenuOptionsContent';

type SmallContentProps = {
    id: string;
    videoTitle: string;
    videoActionOptions: MenuOption[];
    channelName: string;
    viewCount: number;
    uploadTime: string;
};

const SmallContent = ({
    id,
    videoActionOptions,
    videoTitle,
    channelName,
    viewCount,
    uploadTime,
}: SmallContentProps) => (
    <div className={clsx(styles.content, styles.sm)}>
        <div className={styles.smHeader}>
            <div>
                <Link to={routerPaths.viewVideo(id)} onClick={stopPropagation}>
                    <div className={styles.title} title={videoTitle}>
                        {videoTitle}
                    </div>
                </Link>
                <Link to={routerPaths.channel(channelName)} onClick={stopPropagation}>
                    <div className={clsx(styles.channelName, styles.sm)} title={channelName}>
                        {channelName}
                    </div>
                </Link>
            </div>
            <div onClick={stopPropagation}>
                <EllipsisBtn options={videoActionOptions} />
            </div>
        </div>

        <InlineList className={clsx(styles.meta, styles.sm)}>
            <ViewsLabel views={viewCount} />
            <TimeAgoLabel date={uploadTime} />
        </InlineList>
    </div>
);

export default SmallContent;
