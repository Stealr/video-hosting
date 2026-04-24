import { useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import Overlay from '../Overlay/Overlay';
import Avatar from '@components/lib/Avatar/Avatar';
import clsx from 'clsx';
import { Link } from 'react-router-dom';

import { routerPaths } from '@/react/app/routerPaths';

import styles from './SideBar.module.scss';

import MenuIcon from '@assets/svg/sidebar/menu.svg?react';
import HomeIcon from '@assets/svg/sidebar/home.svg?react';
import PlayIcon from '@assets/svg/sidebar/play.svg?react';
import ArticleIcon from '@assets/svg/sidebar/article.svg?react';
import MusicIcon from '@assets/svg/sidebar/music.svg?react';

import BookmarksIcon from '@assets/svg/sidebar/bookmarks.svg?react';
import HistoryIcon from '@assets/svg/sidebar/history.svg?react';
import PlayListIcon from '@assets/svg/sidebar/animated_images.svg?react';
import MoreTimeIcon from '@assets/svg/sidebar/more_time.svg?react';
import FavoriteIcon from '@assets/svg/favorite.svg?react';

import PublicationIcon from '@assets/svg/publications.svg?react';
import StatisticsIcon from '@assets/svg/statistics.svg?react';
import MonetizationIcon from '@assets/svg/monetization.svg?react';

import ProfileIcon from '@assets/svg/header/person.svg?react';

import { useTranslation } from 'react-i18next';

import useWindowWidth from '@hooks/useWindowWidth';
import { mobileResolutionWidth } from '@/react/const/vars';

type SidebarBtn = {
    component?: ReactNode;
    labelKey: string;
    path: string;
};

export const defaultSidebarBtns: SidebarBtn[] = [
    {
        component: <HomeIcon className="icon" />,
        labelKey: 'sidebar.defaultBtns.home',
        path: routerPaths.home,
    },
    {
        component: <PlayIcon className="icon" />,
        labelKey: 'sidebar.defaultBtns.video',
        path: routerPaths.videos,
    },
    {
        component: <ArticleIcon className="icon" />,
        labelKey: 'sidebar.defaultBtns.article',
        path: routerPaths.articles,
    },
    {
        component: <MusicIcon className="icon" />,
        labelKey: 'sidebar.defaultBtns.audio',
        path: routerPaths.audios,
    },
];

export const sidebarAuthBtns: SidebarBtn[] = [
    {
        component: <BookmarksIcon className="icon" />,
        labelKey: 'sidebar.authBtns.subscriptions',
        path: routerPaths.subscriptions,
    },
    // {
    //     component: <HistoryIcon className="icon" />,
    //     labelKey: 'sidebar.authBtns.history',
    //     path: routerPaths.history,
    // },
    // {
    //     component: <PlayListIcon className="icon" />,
    //     labelKey: 'sidebar.authBtns.playlists',
    //     path: routerPaths.playlists,
    // },
    // {
    //     component: <MoreTimeIcon className="icon" />,
    //     labelKey: 'sidebar.authBtns.watchLater',
    //     path: routerPaths.watchLater,
    // },
    {
        component: <FavoriteIcon className="icon" />,
        labelKey: 'sidebar.authBtns.likes',
        path: routerPaths.likes,
    },
];

const studioSidebarBtns: SidebarBtn[] = [
    {
        component: <HomeIcon className="icon" />,
        labelKey: 'sidebar.studioBtns.home',
        path: routerPaths.studio.studioHome,
    },
    {
        component: <PublicationIcon className="icon" />,
        labelKey: 'sidebar.studioBtns.publications',
        path: routerPaths.studio.publications,
    },
    {
        component: <StatisticsIcon className="icon" />,
        labelKey: 'sidebar.studioBtns.statistics',
        path: routerPaths.studio.statistics,
    },
    {
        component: <MonetizationIcon className="icon" />,
        labelKey: 'sidebar.studioBtns.monetization',
        path: routerPaths.studio.monetization,
    },
];

const settingsSidebarBtns: SidebarBtn[] = [
    {
        component: <ProfileIcon className="icon" />,
        labelKey: 'sidebar.settingsBtns.profile',
        path: routerPaths.settings.account,
    },
    {
        component: <>к</>,
        labelKey: 'sidebar.settingsBtns.confidentiality',
        path: routerPaths.settings.confidentiality,
    },
];

const SideBar = ({ isAuth }: { isAuth: boolean }) => {
    const [isBarOpen, setIsBarOpen] = useState(false);
    const { pathname } = useLocation();

    const isMobile = useWindowWidth() < mobileResolutionWidth;
    const shouldRenderMenu = !isMobile || isBarOpen;

    const { t } = useTranslation();

    const isRouterStudio = pathname.startsWith('/studio');
    const isPageViewerVideo = pathname.startsWith('/video/');
    const isRouterSettings = pathname.startsWith('/settings');

    const handleClickMenu = () => {
        setIsBarOpen((prev) => {
            document.body.classList.toggle('sidebar-expanded', !prev);
            return !prev;
        });
    };

    const getSidebarBtns = () => {
        if (isRouterSettings) {
            return settingsSidebarBtns;
        }

        if (isRouterStudio) {
            return studioSidebarBtns;
        }

        return defaultSidebarBtns;
    };

    const sidebarBtns = getSidebarBtns();

    return (
        <>
            <aside className={clsx(styles.sidebar, isMobile && !isBarOpen && styles.mobile)}>
                <button className={clsx(styles.menuIcon, 'iconBtn', isMobile && !isBarOpen && styles.mobile)} onClick={handleClickMenu}>
                    <MenuIcon className={`icon`} />
                </button>

                {shouldRenderMenu && (
                    <>
                        {isRouterStudio && isBarOpen && (
                            <div className={styles.user}>
                                <Avatar
                                    image="https://picsum.photos/200/300?random=10"
                                    size="s90"
                                />
                                <p className={styles.userName}>{t('sidebar.profileName')}</p>
                            </div>
                        )}

                        {isRouterSettings && isBarOpen && (
                            <p className={styles.settingsTitle}>{t('sidebar.settingsTitle')}</p>
                        )}

                        <ul className={styles.list}>
                            {sidebarBtns.map((btn) => {
                                const isActive = isRouterSettings ? pathname.startsWith(btn.path) : pathname === btn.path;
                                const shouldShowLabel = isBarOpen || !btn.component;

                                return (
                                    <li key={btn.labelKey}>
                                        <Link
                                            to={btn.path}
                                            className={clsx(styles.item, {
                                                [styles.active]: isActive,
                                            })}
                                            title={t(btn.labelKey)}
                                        >
                                            {btn.component && btn.component}
                                            {shouldShowLabel && (
                                                <p className={styles.itemTitle}>
                                                    {t(btn.labelKey)}
                                                </p>
                                            )}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>

                        {isAuth && !isRouterStudio && (
                            <>
                                <div className={styles.dividerLine}></div>

                                <ul className={styles.list}>
                                    {sidebarAuthBtns.map((btn) => (
                                        <li key={btn.labelKey}>
                                            <Link
                                                to={btn.path}
                                                className={styles.item}
                                                title={t(btn.labelKey)}
                                            >
                                                {btn.component && btn.component}
                                                {isBarOpen && (
                                                    <p className={styles.itemTitle}>
                                                        {t(btn.labelKey)}
                                                    </p>
                                                )}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </>
                        )}
                    </>
                )}
            </aside>

            {((isBarOpen && isPageViewerVideo) || (isBarOpen && isMobile)) && (
                <Overlay blackout={0.64} blur={0} onClick={handleClickMenu} zIndex={104} />
            )}
        </>
    );
};

export default SideBar;
