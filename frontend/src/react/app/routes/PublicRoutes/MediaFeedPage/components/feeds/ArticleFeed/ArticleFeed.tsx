import ContentSection from '@components/containers/ContentSection/ContentSection';
import ArticleHighlightGrid from '@components/ContentLayouts/ArticleHighlightGrid/ArticleHighlightGrid';
import MdArticleCard from '@components/cards/ArticleCards/MdArticleCard/MdArticleCard';
import CardSlider from '@components/ContentLayouts/CardSlider/CardSlider';
import RawListArticleCard from '@components/cards/ArticleCards/RawListArticleCard/RawListArticleCard';
import ResponsiveGrid from '@components/ContentLayouts/ResponsiveGrid/ResponsiveGrid';
import { useTranslation } from 'react-i18next';

import { usePageTitle } from '@hooks/usePageTitle';
import { useArticlesFeed } from '@hooks/api/content/useContentFeeds';
import { useMemo, useRef } from 'react';
import { useInfiniteScroll } from '@hooks/useInfiniteScroll';
import { Loader } from '@components/ui/Loader/Loader';

function ArticleFeed() {
    const { t } = useTranslation();
    const helmet = usePageTitle('Статьи');
    const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useArticlesFeed({
        sort: 'popular',
        limit: 10,
    });

    const articles = data?.pages.flatMap((p) => p.data) ?? [];
    const sentinelRef = useRef<HTMLDivElement | null>(null);

    const enabled = useMemo(() => Boolean(hasNextPage) && !isFetchingNextPage, [hasNextPage, isFetchingNextPage]);
    useInfiniteScroll({
        target: sentinelRef.current,
        enabled,
        onIntersect: () => {
            fetchNextPage();
        },
    });

    const transformedArticles = articles?.map((article) => ({
        id: String(article.id),
        imageUrl: article.thumbnailUrl,
        title: article.title,
        avatar: '',
        author: article.authorUsername || '',
        views: article.pageViews,
        date: article.createdAt || '',
        text: article.summary || '',
    })) || [];

    return (
        <div>
            {helmet}
            <ContentSection title={t('articleFeed.hot')} href="test">
                <ArticleHighlightGrid articles={isLoading ? [] : transformedArticles} />
            </ContentSection>

            <ContentSection title={t('articleFeed.popular')} href="test">
                <ResponsiveGrid cardType="mdArticleCard" maxColumns={4}>
                    {isLoading ? (
                        <div>Loading...</div>
                    ) : (
                        transformedArticles.map((article) => (
                            <MdArticleCard key={article.id} {...article} />
                        ))
                    )}
                </ResponsiveGrid>
            </ContentSection>

            <ContentSection title={t('articleFeed.currentlyReading')} href="test">
                <CardSlider
                    data={transformedArticles}
                    ComponentCard={RawListArticleCard}
                    slidesPerView={'auto'}
                    dragFree
                />
                <div ref={sentinelRef} style={{ height: 1 }} />
                {isFetchingNextPage && (
                    <div style={{ paddingTop: 16, display: 'flex', justifyContent: 'center' }}>
                        <Loader />
                    </div>
                )}
            </ContentSection>
        </div>
    );
}

export default ArticleFeed;
