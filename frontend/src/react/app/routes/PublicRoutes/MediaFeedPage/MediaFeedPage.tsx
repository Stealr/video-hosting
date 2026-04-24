import { lazy } from 'react';

const ArticleFeed = lazy(() => import('./components/feeds/ArticleFeed/ArticleFeed.tsx'));
const VideoFeed = lazy(() => import('./components/feeds/VideoFeed/VideoFeed.tsx'));
const AudioFeed = lazy(() => import('./components/feeds/AudioFeed/AudioFeed.tsx'));

type MediaFeedPageProps = {
    /** тип контента */
    contentType: 'video' | 'audio' | 'article';
};

/**
 * Description - общий компонент представление для показа различных типов лент
 */
function MediaFeedPage({ contentType }: MediaFeedPageProps) {
    if (contentType === 'video') {
        return <VideoFeed />;
    } else if (contentType === 'audio') {
        return <AudioFeed />;
    } else if (contentType === 'article') {
        return <ArticleFeed />;
    } else {
        return null;
    }
}

export default MediaFeedPage;
