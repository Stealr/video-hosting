import VideoDescription from './components/VideoDescription/VideoDescription';
import ActionBar from './components/ActionBar/ActionBar';
import ChannelInfoBar from '../../../components/ChannelInfoBar/ChannelInfoBar';
import styles from './VideoDetails.module.scss';
import { useSetVideoReaction } from '@/react/hooks/api/content/useVideoReactions';

type VideoDetailsProps = {
    videoData: any;
};

function VideoDetails({ videoData }: VideoDetailsProps) {
    const setReaction = useSetVideoReaction();

    const videoId = Number(videoData?.id);
    const currentReaction = (videoData?.myReaction ?? null) as 'like' | 'dislike' | null;

    const handleLike = () => {
        const next = currentReaction === 'like' ? null : 'like';
        setReaction.mutate({ videoId, reaction: next });
    };

    const handleDislike = () => {
        const next = currentReaction === 'dislike' ? null : 'dislike';
        setReaction.mutate({ videoId, reaction: next });
    };

    return (
        <div className={styles.videoDetailsContainer}>
            <div className={styles.channelSection}>
                <ChannelInfoBar
                    variant="flexStart"
                    channelId={videoData.author.id}
                    channelSlug={videoData.author.slug ?? ''}
                    channelUserId={Number(videoData.author.userId ?? videoData.author.id ?? 0)}
                    channelName={videoData.author.name}
                    avatarSrc={videoData.author.avatarUrl}
                    subscribersCount={videoData.author.subscribersCount}
                />
                <ActionBar
                    likes={videoData.likes}
                    dislikes={videoData.dislikes}
                    myReaction={currentReaction}
                    onLike={handleLike}
                    onDislike={handleDislike}
                    disabled={setReaction.isPending || !Number.isFinite(videoId) || videoId <= 0}
                />
            </div>

            <VideoDescription videoData={videoData} />
        </div>
    );
}

export default VideoDetails;
