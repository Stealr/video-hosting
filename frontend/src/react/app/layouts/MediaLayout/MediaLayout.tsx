import { Outlet } from 'react-router-dom';
import NavTags from './components/NavTags/NavTags';

import styles from './MediaLayout.module.scss'

// const tags = ['Все', 'Обучение', 'Рукоделие', 'Красота', 'Спорт', 'Канада', 'Рецепты', 'Поезда'];

const tags = [
    { label: 'Все', id: 1, variant: 'navTag' },
    { label: 'Обучение', id: 2, variant: 'navTag' },
    { label: 'Рукоделие', id: 3, variant: 'navTag' },
    { label: 'Красота', id: 4, variant: 'navTag' },
    { label: 'Спорт', id: 5, variant: 'navTag' },
    { label: 'Канада', id: 6, variant: 'navTag' },
    { label: 'Рецепты', id: 7, variant: 'navTag' },
    { label: 'Поезда', id: 8, variant: 'navTag' },
]

const MediaLayout = () => {
    return (
        <>
            <div className={styles.headerNavTags}>
                <NavTags tags={tags} />
            </div>
            <Outlet />
        </>
    );
};

export default MediaLayout;
