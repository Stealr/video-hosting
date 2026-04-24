import HorizontalVideoCard from '@components/cards/HorizontalVideoCard/HorizontalVideoCard';
import CardVerticalList from '@components/ContentLayouts/CardVerticalList/CardVerticalList';

import { CardHorVideoData } from '@/react/mock/Data/VideoCardData';
import { usePageTitle } from '@hooks/usePageTitle';

function SearchResultsPage() {
    const helmet = usePageTitle('Результаты поиска');
    return (
        <>
            {helmet}
            <CardVerticalList>
                {CardHorVideoData.map((video) => (
                    <HorizontalVideoCard key={video.id} {...video} size="lg" />
                ))}
            </CardVerticalList>
        </>
    );
}

export default SearchResultsPage;
