import InlineList from '@components/lib/InlineList/InlineList';
import ViewsLabel from '@components/lib/Labels/ViewsLabel/ViewsLabel';
import TimeAgoLabel from '@components/lib/Labels/TimeAgoLabel/TimeAgoLabel';
import ChannelInfoBar from '../../../components/ChannelInfoBar/ChannelInfoBar';
import styles from './ArticleContent.module.scss';

interface ArticleData {
    id: string;
    title: string;
    content: string;
    thumbnailUrl: string;
    publishedAt: string;
    views: number;
    author: {
        id: string;
        name: string;
        avatarUrl: string;
        subscribers: string;
    };
}

interface ArticleContentProps {
    articleData: ArticleData;
    processedContent?: string;
}

function ArticleContent({ articleData, processedContent }: ArticleContentProps) {
    const contentToRender = processedContent || articleData.content;
    return (
        <div className={styles.articleContent}>
            <div className={styles.thumbnail}>
                <img src={articleData.thumbnailUrl} alt={articleData.title} />
            </div>

            <ChannelInfoBar
                avatarSrc={articleData.author.avatarUrl}
                channelId={articleData.author.id}
                channelSlug=""
                channelUserId={0}
                channelName={articleData.author.name}
                variant="flexBetween"
                subscriberCount={articleData.author.subscribers}
            />

            <div className={styles.titleSection}>
                <h1>{articleData.title}</h1>
                <InlineList>
                    <ViewsLabel views={articleData.views} />
                    <TimeAgoLabel date={articleData.publishedAt} />
                </InlineList>
            </div>

            <div
                className={styles.content}
                dangerouslySetInnerHTML={{ __html: contentToRender }}
            />
        </div>
    );
}

export default ArticleContent;
