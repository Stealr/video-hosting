import HorizontalVideoCard from '@components/cards/HorizontalVideoCard/HorizontalVideoCard';
import ShortVideoCard from '@components/cards/ShortVideoCard/ShortVideoCard';
import AudioCard from '@components/cards/AudioCard/AudioCard';
import MdArticleCard from '@components/cards/ArticleCards/MdArticleCard/MdArticleCard';

import ResponsiveGrid from '@components/ContentLayouts/ResponsiveGrid/ResponsiveGrid';
import CardVerticalList from '@components/ContentLayouts/CardVerticalList/CardVerticalList';

import {
    type ContentGroup as ContentGroupType,
    type VideoHistoryItem,
    type ClipHistoryItem,
    type ArticleHistoryItem,
    type MusicHistoryItem,
} from '@/types/HistoryItem';

type ContentGroupProps = {
    group: ContentGroupType;
};

function ContentGroup({ group }: ContentGroupProps) {
    const { type, items } = group;

    if (type === 'video') {
        return (
            <CardVerticalList>
                {items.map((item) => {
                    const videoItem = item as VideoHistoryItem;
                    return (
                        <HorizontalVideoCard
                            key={videoItem.id}
                            id={videoItem.id}
                            thumbnailSrc={videoItem.thumbnailSrc}
                            videoTitle={videoItem.videoTitle}
                            channelAvatarSrc={videoItem.channelAvatarSrc}
                            channelName={videoItem.channelName}
                            viewCount={videoItem.viewCount}
                            uploadTime={videoItem.uploadTime}
                            description={videoItem.description}
                            size='lg'
                        />
                    );
                })}
            </CardVerticalList>
        );
    }

    if (type === 'clips') {
        return (
            <ResponsiveGrid cardType="shortVideoCard" maxColumns={5}>
                {items.map((item) => {
                    const clipItem = item as ClipHistoryItem;
                    return (
                        <ShortVideoCard
                            key={clipItem.id}
                            id={clipItem.id}
                            imageUrl={clipItem.imageUrl}
                            title={clipItem.title}
                            views={clipItem.views}
                        />
                    );
                })}
            </ResponsiveGrid>
        );
    }

    if (type === 'articles') {
        return (
            <ResponsiveGrid cardType="mdArticleCard" maxColumns={3}>
                {items.map((item) => {
                    const articleItem = item as ArticleHistoryItem;
                    return (
                        <MdArticleCard
                            key={articleItem.id}
                            imageUrl={articleItem.imageUrl}
                            title={articleItem.title}
                            avatar={articleItem.avatar}
                            author={articleItem.author}
                            views={articleItem.views}
                            date={articleItem.date}
                            text={articleItem.text}
                        />
                    );
                })}
            </ResponsiveGrid>
        );
    }

    if (type === 'music') {
        return (
            <ResponsiveGrid cardType="audioCard" maxColumns={4}>
                {items.map((item) => {
                    const musicItem = item as MusicHistoryItem;
                    return (
                        <AudioCard
                            key={musicItem.id}
                            id={musicItem.id}
                            imageUrl={musicItem.imageUrl}
                            title={musicItem.title}
                            author={musicItem.author}
                        />
                    );
                })}
            </ResponsiveGrid>
        );
    }

    return null;
}

export default ContentGroup;
