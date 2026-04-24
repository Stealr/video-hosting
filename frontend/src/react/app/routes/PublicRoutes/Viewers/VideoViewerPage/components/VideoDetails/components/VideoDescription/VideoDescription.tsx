import Description from '@components/lib/Description/Description';
import Tag from '@components/lib/Tag/Tag';
import styles from './VideoDescription.module.scss';

function VideoDescription({ videoData }: { videoData: any }) {
    return (
        <div className={styles.videoDescription}>
            <Description desc={videoData.description} />

            <div className={styles.tags}>
                {videoData.tags.map((tag, index) => (
                    <Tag variant="navTag" key={`tag-${index}-${tag}`}>
                        #{tag}
                    </Tag>
                ))}
            </div>
        </div>
    );
}

export default VideoDescription;
