import { useParams } from 'react-router-dom';
import { usePageTitle } from '@hooks/usePageTitle';

import VideoMainContent from './components/VideoMainContent/VideoMainContent';
import RelatedSidebar from './components/RelatedSidebar/RelatedSidebar';

import { useVideoById } from '@/react/hooks/api/content/useContentById';
import { useVideoComments } from '@/react/hooks/api/content/useVideoComments';
import type { VideoDetails } from '@/react/services/api/content';

import styles from './VideoViewerPage.module.scss';

// Функция преобразования API данных в формат компонента
const transformVideoData = (apiData: VideoDetails | undefined, comments: unknown[]) => {
    if (!apiData) return null;

    return {
        id: String(apiData.id),
        title: apiData.title,
        description: apiData.description ? `<p>${apiData.description}</p>` : '',
        hlsUrl: apiData.hlsUrl,
        thumbnailUrl: apiData.thumbnailUrl,
        duration: apiData.duration, // Already in string format like "1:15"
        subs: [], // Placeholder - subtitles not provided by API
        publishedAt: apiData.createdAt,
        views: apiData.pageViews,
        likes: apiData.likes ?? 0,
        dislikes: apiData.dislikes ?? 0,
        commentsCount: apiData.commentsCount ?? comments.length,
        tags: [],
        author: {
            id: String(apiData.author?.id ?? ''),
            userId: apiData.author?.id ?? 0,
            slug: apiData.author?.username ?? '',
            name: apiData.author?.displayName ?? apiData.channelUsername ?? '',
            avatarUrl: apiData.author?.avatarUrl ?? '',
            subscribers: apiData.author?.subscribersCount ?? 0,
            subscribersCount: apiData.author?.subscribersCount ?? 0,
            isVerified: false,
        },
        comments,
        myReaction: apiData.myReaction ?? null,
        resolutions: apiData.resolutions,
        mainResolution: apiData.mainResolution,
    };
};

function VideoViewerPage() {
    const { id } = useParams();
    const numericId = Number(id);
    const { data: apiVideoData, isLoading: videoLoading } = useVideoById(numericId);
    const { data: commentsResponse } = useVideoComments(numericId, { limit: 50 });
    const pageTitle = apiVideoData?.title || 'Видео';
    
    const transformedVideoData = transformVideoData(apiVideoData, commentsResponse?.data ?? []);

    //TODO исправить стили для нормальной адаптивности плеера и sidebar
    const helmet = usePageTitle(pageTitle);

    if (videoLoading) {
        return (
            <>
                {helmet}
                <div className={styles.videoViewer}>
                    <div>Loading...</div>
                </div>
            </>
        );
    }

    if (!transformedVideoData) {
        return (
            <>
                {helmet}
                <div className={styles.videoViewer}>
                    <div>Video not found</div>
                </div>
            </>
        );
    }

    return (
        <>
            {helmet}
            <div className={styles.videoViewer}>
                <VideoMainContent videoData={transformedVideoData} />
                <RelatedSidebar currentVideoId={id} />
            </div>
        </>
    );
}

export default VideoViewerPage;
