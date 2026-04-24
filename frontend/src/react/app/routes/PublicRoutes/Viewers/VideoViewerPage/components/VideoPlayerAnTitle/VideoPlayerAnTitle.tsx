// import VideoPlayerV2 from '@components/features/MediaPlayers/VideoPlayerV2';
import VideoPlayer from '@components/features/MediaPlayers/VideoPlayer/VideoPlayer';
import InlineList from '@components/lib/InlineList/InlineList';
import ViewsLabel from '@components/lib/Labels/ViewsLabel/ViewsLabel';
import TimeAgoLabel from '@components/lib/Labels/TimeAgoLabel/TimeAgoLabel';
import styles from './VideoPlayerAnTitle.module.scss';

interface VideoPlayerAnTitleProps {
    videoData: any;
}

function VideoPlayerAnTitle({ videoData }: VideoPlayerAnTitleProps) {
    return (
        <div className={styles.videoPlayerAnTitle}>
            <div className={styles.videoSection}>
                <VideoPlayer
                    src={videoData.hlsUrl}
                    tracks={videoData.subs}
                    poster={videoData.thumbnailUrl}
                    title={videoData.title}
                />
            </div>

            <div className={styles.videoDetails}>
                <p className={styles.title}>{videoData.title}</p>
                <InlineList>
                    <ViewsLabel views={videoData.views} />
                    <TimeAgoLabel date={videoData.publishedAt} />
                </InlineList>
            </div>
        </div>
    );
}

export default VideoPlayerAnTitle;
