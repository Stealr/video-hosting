import { useParams } from 'react-router-dom';
import CommentSection from '@components/features/CommentSection/CommentSection';
import { AudioPlayer } from '@components/features/MediaPlayers/AudioPlayer';
import styles from './AudioViewerPage.module.scss';

import CardSlider from '@components/ContentLayouts/CardSlider/CardSlider';
import AudioCard from '@components/cards/AudioCard/AudioCard';
import { useAudioById } from '@/react/hooks/api/content/useContentById';
import { useVideosFeed } from '@/react/hooks/api/content/useContentFeeds';
import { usePageTitle } from '@hooks/usePageTitle';

function AudioViewerPage() {
    const { id } = useParams();
    const numericId = Number(id);
    const { data: audioData, isLoading, isError } = useAudioById(numericId);
    const { data: audiosQuery } = useVideosFeed({ type: 'audio', limit: 12 });
    const audios = audiosQuery?.pages.flatMap((p) => p.data).filter((a) => String(a.id) !== String(id)) ?? [];
    
    const pageTitle = audioData?.title || 'Аудио';
    const helmet = usePageTitle(pageTitle);

    if (isLoading) {
        return (
            <div className={styles.articleViewerPage}>
                {helmet}
                <div className={styles.audioPlayerContainer}>
                    <p>Загрузка...</p>
                </div>
            </div>
        );
    }

    if (isError || !audioData) {
        return (
            <div className={styles.articleViewerPage}>
                {helmet}
                <div className={styles.audioPlayerContainer}>
                    <p>Ошибка загрузки аудио</p>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.articleViewerPage}>
            {helmet}
            <div className={styles.audioPlayerContainer}>
                <AudioPlayer
                    src={audioData.audioUrl}
                    title={audioData.title}
                    poster={audioData.thumbnailUrl}
                    autoPlay={false}
                    muted={false}
                />
            </div>

            <CommentSection comments={[]} />

            {audios.length > 0 && (
                <CardSlider
                    data={audios.map((a) => ({
                        id: String(a.id),
                        imageUrl: a.thumbnailUrl ?? '',
                        title: a.title,
                        author: a.channelUsername ?? '',
                    }))}
                    ComponentCard={AudioCard}
                    slidesPerView={3}
                    dragFree={false}
                />
            )}
        </div>
    );
}

export default AudioViewerPage;
