import ContentSection from '@components/containers/ContentSection/ContentSection';
import InlineList from '@components/lib/InlineList/InlineList';
import ViewsLabel from '@components/lib/Labels/ViewsLabel/ViewsLabel';
import PublicationsLabel from '@components/lib/Labels/PublicationsLabel/PublicationsLabel';
import SubscribersLabel from '@components/lib/Labels/SubscribersLabel/SubscribersLabel';
import Avatar from '@components/lib/Avatar/Avatar';
import LargeActionButton from '@components/buttons/LargeActionButton/LargeActionButton';
import VideoCard from '@components/cards/VideoCard/VideoCard';
import ShortVideoCard from '@components/cards/ShortVideoCard/ShortVideoCard';
import ArticleHighlightGrid from '@components/ContentLayouts/ArticleHighlightGrid/ArticleHighlightGrid';
import ResponsiveGrid from '@components/ContentLayouts/ResponsiveGrid/ResponsiveGrid';

import { useTranslation } from 'react-i18next';
import styles from './ChannelDetailPage.module.scss';
import { usePageTitle } from '@hooks/usePageTitle';
import { useParams } from 'react-router-dom';
import { useChannel } from '@/react/hooks/api/channel/useChannel';
import { useChannelArticlesFeed, useChannelVideosFeed } from '@/react/hooks/api/channel/useChannelFeeds';
import {
    useChannelSubscribeMutations,
    useChannelSubscription,
} from '@/react/hooks/api/channel/useChannelSubscription';

import useWindowWidth from '@hooks/useWindowWidth';
import { useAuth } from '@/react/context/AuthContext';
import { useModal } from '@hooks/useModal';
import LoginContentModal from '@/react/components/ui/Popups/Modal/modalContent/LoginContentModal/LoginContentModal';

function ChannelDetailPage() {
    const { slug = '' } = useParams();
    const { user, isAuthenticated } = useAuth();
    const { openModal } = useModal();

    const { data: channel, isLoading, error } = useChannel(slug);
    const { data: subscription, isLoading: subscriptionLoading } = useChannelSubscription(slug);
    const { subscribe, unsubscribe } = useChannelSubscribeMutations(slug);

    const isOwnChannel = Boolean(user?.id && channel && user.id === channel.id);
    const isSubscribed = subscription?.isSubscribed ?? false;
    const {
        data: videosPages,
        isLoading: videosLoading,
        error: videosError,
    } = useChannelVideosFeed({ slug, type: 'video', limit: 12 });
    const {
        data: shortsPages,
        isLoading: shortsLoading,
        error: shortsError,
    } = useChannelVideosFeed({ slug, type: 'short', limit: 15 });
    const {
        data: articlesPages,
        isLoading: articlesLoading,
        error: articlesError,
    } = useChannelArticlesFeed({ slug, limit: 7 });

    const videos = videosPages?.pages.flatMap((p) => p.data) ?? [];
    const shorts = shortsPages?.pages.flatMap((p) => p.data) ?? [];
    const articles = articlesPages?.pages.flatMap((p) => p.data) ?? [];

    const sizeAvatar = useWindowWidth() < 768 ? 's124' : 's200';

    const helmet = usePageTitle(channel?.displayName || 'Channel');

    const { t } = useTranslation();

    const openLogin = () => {
        openModal(<LoginContentModal />, 'small');
    };

    const handleSubscribeClick = () => {
        if (!isAuthenticated) {
            openLogin();
            return;
        }
        if (isSubscribed) {
            unsubscribe.mutate();
        } else {
            subscribe.mutate();
        }
    };

    const subscribePending = subscribe.isPending || unsubscribe.isPending;
    const showSubscribeButton = !isOwnChannel;
    const subscribeLabel = isSubscribed ? t('channelDetail.unsubscribe') : t('channelDetail.subscribe');

    if (isLoading) {
        return <div>Loading...</div>;
    }

    if (error || !channel) {
        return <div>Error loading channel data</div>;
    }

    return (
        <>
            {helmet}
            <div className={styles.channelDetailPage}>
                {/* <div className={styles.banner}>
                    <img src="https://picsum.photos/2000/900" alt="" />
                </div> */}

                <div className={styles.channelInfo}>
                    <div className={styles.avatar}>
                        <Avatar size={sizeAvatar} image={channel.avatarUrl ?? ''} />
                    </div>
                    <div className={styles.details}>
                        <div>
                            <h1 className={styles.channelName}>{channel.displayName}</h1>

                            <InlineList className={styles.metaInfo}>
                                <ViewsLabel views={channel.totalViews} />
                                <SubscribersLabel subs={channel.subscribersCount ?? 0} />
                                <PublicationsLabel publications={channel.publicationsCount} />
                            </InlineList>
                        </div>

                        <div className={styles.description}>
                            {channel.description}
                        </div>

                        {showSubscribeButton && (
                            <div className={styles.subscribeActions}>
                                <LargeActionButton
                                    type="button"
                                    size="compact"
                                    color={isSubscribed ? 'greyLight' : 'red'}
                                    disabled={
                                        subscribePending ||
                                        (isAuthenticated && subscriptionLoading && subscription === undefined)
                                    }
                                    onClick={handleSubscribeClick}
                                >
                                    {subscribeLabel}
                                </LargeActionButton>
                            </div>
                        )}
                    </div>
                </div>

                {/* <SelectTypeContent activeType={activeType} onTypeChange={setActiveType} /> */}

                <ContentSection title={t('channelDetail.popular')}>
                    <ResponsiveGrid cardType="videoCard" maxColumns={3}>
                        {videosLoading ? (
                            <div>Loading...</div>
                        ) : videosError ? (
                            <div>Error loading videos</div>
                        ) : (
                            videos.map((video) => (
                                <VideoCard
                                    key={String(video.id)}
                                    id={String(video.id)}
                                    thumbnailSrc={video.thumbnailUrl ?? ''}
                                    videoTitle={video.title}
                                    channelAvatarSrc={channel.avatarUrl ?? ''}
                                    channelName={channel.displayName}
                                    channelSlug={channel.username}
                                    viewCount={video.pageViews}
                                    uploadTime={video.createdAt ?? ''}
                                    description={''}
                                />
                            ))
                        )}
                    </ResponsiveGrid>
                </ContentSection>

                <ContentSection title={t('channelDetail.shorts')}>
                    <ResponsiveGrid cardType="shortVideoCard" maxColumns={5} inlineGrid>
                        {shortsLoading ? (
                            <div>Loading...</div>
                        ) : shortsError ? (
                            <div>Error loading shorts</div>
                        ) : (
                            shorts.map((short) => (
                                <ShortVideoCard
                                    key={String(short.id)}
                                    id={String(short.id)}
                                    imageUrl={short.thumbnailUrl ?? ''}
                                    title={short.title}
                                    views={short.pageViews}
                                />
                            ))
                        )}
                    </ResponsiveGrid>
                </ContentSection>

                <ContentSection title={t('channelDetail.articles')}>
                    {articlesLoading ? (
                        <div>Loading...</div>
                    ) : articlesError ? (
                        <div>Error loading articles</div>
                    ) : articles.length === 0 ? (
                        <div>No articles</div>
                    ) : (
                        <ArticleHighlightGrid
                            articles={articles.map((article) => ({
                                id: String(article.id),
                                imageUrl: article.thumbnailUrl ?? '',
                                title: article.title,
                                avatar: channel.avatarUrl ?? '',
                                author: channel.displayName,
                                views: String(article.pageViews),
                                date: article.createdAt ?? '',
                                text: article.summary ?? '',
                            }))}
                        />
                    )}
                </ContentSection>
            </div>
        </>
    );
}

export default ChannelDetailPage;
