import { useParams } from 'react-router-dom';
import { usePageTitle } from '@hooks/usePageTitle';

import ContentNavigation from './components/ContentNavigation/ContentNavigation';
import ArticleContent from './components/ArticleContent/ArticleContent';
import CommentSection from '@components/features/CommentSection/CommentSection';
import CardSlider from '@components/ContentLayouts/CardSlider/CardSlider';
import SmArtCard from '@components/cards/ArticleCards/SmArticleCard/SmArtCard';

import styles from './ArticleViewerPage.module.scss';

import { useArticleHeadings } from './hooks/useArticleHeadings';
import { useArticleById } from '@/react/hooks/api/content/useContentById';
import { useArticlesFeed } from '@/react/hooks/api/content/useContentFeeds';
import type { ArticleDetails } from '@/react/services/api/content';

// Функция преобразования API данных в формат компонента
const transformArticleData = (apiData: ArticleDetails | undefined) => {
    if (!apiData) return null;

    return {
        id: String(apiData.id),
        title: apiData.title,
        content: apiData.content,
        thumbnailUrl: apiData.thumbnailUrl,
        publishedAt: apiData.createdAt,
        views: apiData.pageViews,
        author: {
            id: '1',
            name: apiData.authorUsername ?? 'Автор',
            avatarUrl: '',
            subscribers: '15400',
        },
    };
};

function ArticleViewerPage() {
    const { id } = useParams();
    const numericId = Number(id);
    const { data: apiArticleData, isLoading, isError } = useArticleById(numericId);
    const { data: articlesQuery } = useArticlesFeed({ limit: 12 });
    const recommended = articlesQuery?.pages.flatMap((p) => p.data).filter((a) => String(a.id) !== String(id)) ?? [];
    
    const transformedArticleData = transformArticleData(apiArticleData);
    const { headings, processedContent } = useArticleHeadings(transformedArticleData?.content || '');
    const pageTitle = transformedArticleData?.title || 'Статья';

    const helmet = usePageTitle(pageTitle);

    if (isLoading) {
        return (
            <>
                {helmet}
                <div className={styles.articleViewerPage}>
                    <div className={styles.mainContent}>
                        <p>Загрузка...</p>
                    </div>
                </div>
            </>
        );
    }

    if (isError || !transformedArticleData) {
        return (
            <>
                {helmet}
                <div className={styles.articleViewerPage}>
                    <div className={styles.mainContent}>
                        <p>Ошибка загрузки статьи</p>
                    </div>
                </div>
            </>
        );
    }

    return (
        <>
            {helmet}
            <div className={styles.articleViewerPage}>
                <div className={styles.mainContent}>
                    <ArticleContent
                        articleData={transformedArticleData}
                        processedContent={processedContent}
                    />
                    <CommentSection comments={[]} />

                    {recommended.length > 0 && (
                        <CardSlider
                            data={recommended.map((a) => ({
                                id: String(a.id),
                                imageUrl: a.thumbnailUrl ?? '',
                                title: a.title,
                                author: a.authorUsername ?? '',
                                date: a.createdAt ?? '',
                            }))}
                            ComponentCard={SmArtCard}
                            slidesPerView={3}
                            dragFree={false}
                        />
                    )}
                </div>

                <div className={styles.navigation}>
                    <ContentNavigation headings={headings} />
                </div>
            </div>
        </>
    );
}

export default ArticleViewerPage;
