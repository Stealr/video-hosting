import { Outlet } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { routerPaths } from '../../routerPaths';
import styles from './StudioLayout.module.scss';
import { useTranslation } from 'react-i18next';

function StudioLayout() {
    const { pathname } = useLocation();
    const { t } = useTranslation();

    const STUDIO_PAGES = {
        [routerPaths.studio.studioHome]: t('studio.pages.home'),
        [routerPaths.studio.publications]: t('studio.pages.publications'),
        [routerPaths.studio.createArticle]: t('studio.pages.createArticle'),
        [routerPaths.studio.statistics]: t('studio.pages.statistics'),
    }

    return (
        <div>
            <h1 className={styles.title}>{STUDIO_PAGES[pathname]}</h1>
            <Outlet />
        </div>
    );
}

export default StudioLayout;
