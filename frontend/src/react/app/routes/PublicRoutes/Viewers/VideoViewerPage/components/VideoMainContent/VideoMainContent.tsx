import VideoDetails from '../VideoDetails/VideoDetails';
import VideoPlayerAnTitle from '../VideoPlayerAnTitle/VideoPlayerAnTitle';
import CommentSection from '@components/features/CommentSection/CommentSection';

import LgAdInlineCard from '@components/cards/AdСards/LgAdInlineCard/LgAdInlineCard';

import styles from './VideoMainContent.module.scss';

type VideoMainContentProps = {
    videoData: any;
};

function VideoMainContent({ videoData }: VideoMainContentProps) {
    return (
        <div className={styles.videoView}>
            <VideoPlayerAnTitle videoData={videoData} />
            <VideoDetails videoData={videoData} />

            {/* <LgAdInlineCard
                id="ad1"
                imageUrl="https://picsum.photos/1080/800"
                title="Sample Ad"
                date="2024-06-01"
                adUrl="https://example.com"
            /> */}

            <CommentSection comments={videoData.comments} videoId={Number(videoData.id)} />
        </div>
    );
}

export default VideoMainContent;
