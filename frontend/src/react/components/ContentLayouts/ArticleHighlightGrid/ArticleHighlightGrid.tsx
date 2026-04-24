import { useMemo } from 'react';
import LgArtCard from '@components/cards/ArticleCards/LgArticleCard/LgArtCard';
import SmArtCard from '@components/cards/ArticleCards/SmArticleCard/SmArtCard';
import MdArticleCard from '@components/cards/ArticleCards/MdArticleCard/MdArticleCard';
import useWindowWidth from '@hooks/useWindowWidth';
import styles from './ArticleHighlightGrid.module.scss';

interface Article {
    id: string | number;
    imageUrl: string;
    title: string;
    avatar: string;
    author: string;
    views: string;
    date: string;
    text: string;
}

interface ArticleHighlightGridProps {
    articles: Article[];
}

export default function ArticleHighlightGrid({ articles }: ArticleHighlightGridProps) {
    const width = useWindowWidth();

    const isMobile = width <= 570;

    const { featured, compactCards } = useMemo(() => {
        const [featuredArticle, ...restArticles] = articles;
        const maxCards = width <= 1440 ? 3 : 6;
        const slicedCompactCards = restArticles.slice(0, maxCards);

        return {
            featured: featuredArticle,
            compactCards: slicedCompactCards,
        };
    }, [articles, width]);

    return (
        <div className={styles.articleGrid}>
            <div className={styles.popularCard}>
                {isMobile ? <MdArticleCard {...featured} /> : <LgArtCard {...featured} />}
            </div>
            {compactCards.map((article) => (
                <div className={styles.smallCard} key={article.id}>
                    <SmArtCard {...article} />
                </div>
            ))}
        </div>
    );
}
