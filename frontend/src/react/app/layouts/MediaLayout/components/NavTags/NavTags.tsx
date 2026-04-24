import CardSlider from '@components/ContentLayouts/CardSlider/CardSlider';
import Tag from '@components/lib/Tag/Tag';
import './navtags.scss';

function NavTags({ tags }: { tags: { label: string; id: number }[] }) {
    return (
        <nav className="nav-tags">
            <CardSlider data={tags} ComponentCard={Tag} slidesPerView={'auto'} dragFree gap={0.8}/>
        </nav>
    );
}

export default NavTags;
