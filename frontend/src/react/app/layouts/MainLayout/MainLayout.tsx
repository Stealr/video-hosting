import { Outlet, useLocation } from 'react-router-dom';
import useWindowWidth from '@hooks/useWindowWidth';
import { mobileResolutionWidth } from '@/react/const/vars';
import { useAuth } from '@/react/context/AuthContext';

import clsx from 'clsx';

import Header from '@components/ui/Header/Header';
import SideBar from '@components/ui/SideBar/SideBar';
import { routerPaths } from '../../routerPaths';
import ScrollToTop from '../../ScrollToTop';

const MainLayout = () => {
    const { isAuthenticated } = useAuth();
    const location = useLocation();

    const isMobile = useWindowWidth() <= mobileResolutionWidth;

    // Страницы, которые не нуждаются в отступах content
    const noContentPaddingRoutes = [
        routerPaths.viewShortRouter.replace('/:id', ''),
    ];

    const needsContentPadding = !noContentPaddingRoutes.some(route => 
        location.pathname.startsWith(route)
    );

    return (
        <>
            <ScrollToTop />
            <Header isAuth={isAuthenticated}/>
            <SideBar isAuth={isAuthenticated}/>
            <main className={clsx('content', needsContentPadding && 'offsets-padding', isMobile && 'mobileView')}>
                <Outlet />
            </main>
        </>
    );
};

export default MainLayout;
