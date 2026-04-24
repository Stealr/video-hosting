import { lazy } from 'react';
import { createBrowserRouter } from 'react-router-dom';

import { routerPaths } from './routerPaths.ts';

import Provider from './Provider.tsx';
import MainLayout from './layouts/MainLayout/MainLayout.jsx';

const MediaLayout = lazy(() => import('./layouts/MediaLayout/MediaLayout.tsx'));
const UserLibLayout = lazy(() => import('./layouts/UserLibLayout/UserLibLayout.tsx'));
const StudioLayout = lazy(() => import('./layouts/StudioLayout/StudioLayout.tsx'));
const SettingsLayout = lazy(() => import('./layouts/SettingsLayout/SettingsLayout.tsx'));
const ProtectedLayout = lazy(() => import('./layouts/ProtectedLayout/ProtectedLayout.tsx'));

const MediaFeedPage = lazy(() => import('./routes/PublicRoutes/MediaFeedPage/MediaFeedPage.tsx'));

const Register = lazy(() => import('./routes/AuthForm/Register/Register.jsx'));
const PasswordRecovery = lazy(
    () => import('./routes/AuthForm/PasswordRecovery/PasswordRecovery.jsx')
);
const PasswordReset = lazy(() => import('./routes/AuthForm/PasswordReset/PasswordReset.jsx'));

const VideoViewerPage = lazy(
    () => import('./routes/PublicRoutes/Viewers/VideoViewerPage/VideoViewerPage.js')
);
const ShortVideoViewerPage = lazy(
    () => import('./routes/PublicRoutes/Viewers/ShortVideoViewerPage/ShortVideoViewerPage.js')
);
const ArticleViewerPage = lazy(
    () => import('./routes/PublicRoutes/Viewers/ArticleViewerPage/ArticleViewerPage.tsx')
);
const AudioViewerPage = lazy(
    () => import('./routes/PublicRoutes/Viewers/AudioViewerPage/AudioViewerPage.tsx')
);

const Home = lazy(() => import('./routes/PublicRoutes/Home/Home.js'));

const SearchResults = lazy(
    () => import('./routes/PublicRoutes/SearchResultsPage/SearchResultsPage.tsx')
);

const SubscriptionsPage = lazy(
    () => import('./routes/UserRoutes/SubscriptionsPage/SubscriptionsPage.tsx')
);
const HistoryPage = lazy(() => import('./routes/UserRoutes/HistoryPage/HistoryPage.tsx'));
const PlaylistsCollectionPage = lazy(
    () => import('./routes/UserRoutes/PlaylistsCollectionPage/PlaylistsCollectionPage.tsx')
);
const WatchLaterPage = lazy(() => import('./routes/UserRoutes/WatchLaterPage/WatchLaterPage.tsx'));
const LikesPage = lazy(() => import('./routes/UserRoutes/LikesPage/LikesPage.tsx'));
const PlaylistDetailPage = lazy(
    () => import('./routes/UserRoutes/PlaylistDetailPage/PlaylistDetailPage.tsx')
);
const ChannelDetailPage = lazy(
    () => import('./routes/UserRoutes/ChannelDetailPage/ChannelDetailPage.tsx')
);

const StudioHomePage = lazy(
    () => import('./routes/StudioRoutes/HomeStudioPage/HomeStudioPage.tsx')
);

const StudioStatisticPage = lazy(
    () => import('./routes/StudioRoutes/StatisticStudioPage/StatisticStudioPage.tsx')
);
const PublicationsStudioPage = lazy(
    () => import('./routes/StudioRoutes/PublicationsStudioPage/PublicationsStudioPage.tsx')
);
const SettingsAccountPage = lazy(
    () => import('./routes/SettingsRoutes/SettingsAccountPage/SettingsAccountPage.tsx')
);

const SettingsConfidentialityPage = lazy(
    () =>
        import(
            './routes/SettingsRoutes/SettingsConfidentialityPage/SettingsConfidentialityPage.tsx'
        )
);

const CreateArticlePage = lazy(
    () => import('./routes/StudioRoutes/CreateArticlePage/CreateArticlePage.tsx')
);

const NotFound = lazy(() => import('./routes/NotFound/NotFound.jsx'));

export const router = createBrowserRouter([
    {
        element: <Provider />,
        children: [
            {
                path: routerPaths.home,
                element: <MainLayout />, // Layout это обертка с header и sidebar
                children: [
                    // ---------- Media Feed ------------
                    {
                        element: <MediaLayout />, // MediaLayout содержит navtags
                        children: [
                            {
                                index: true,
                                element: <Home />,
                            },
                            {
                                path: routerPaths.videos,
                                element: <MediaFeedPage contentType="video" />,
                            },
                            {
                                path: routerPaths.audios,
                                element: <MediaFeedPage contentType="audio" />,
                            },
                            {
                                path: routerPaths.articles,
                                element: <MediaFeedPage contentType="article" />,
                            },

                            {
                                path: routerPaths.searchResults,
                                element: <SearchResults />,
                            },
                        ],
                    },

                    // ---------- User Library (Protected) ------------
                    {
                        element: <ProtectedLayout />,
                        children: [
                            {
                                element: <UserLibLayout />,
                                children: [
                                    {
                                        path: routerPaths.subscriptions,
                                        element: <SubscriptionsPage />,
                                    },
                                    {
                                        path: routerPaths.history,
                                        element: <HistoryPage />,
                                    },
                                    {
                                        path: routerPaths.playlists,
                                        element: <PlaylistsCollectionPage />,
                                    },
                                    {
                                        path: routerPaths.watchLater,
                                        element: <WatchLaterPage />,
                                    },
                                    {
                                        path: routerPaths.likes,
                                        element: <LikesPage />,
                                    },
                                    {
                                        path: routerPaths.playlistRouter,
                                        element: <PlaylistDetailPage />,
                                    },
                                ],
                            },
                        ],
                    },

                    {
                        path: routerPaths.channelRouter,
                        element: <ChannelDetailPage />,
                    },

                    // ---------- Viewers ------------
                    {
                        path: routerPaths.viewVideoRouter,
                        element: <VideoViewerPage />,
                    },
                    {
                        path: routerPaths.viewShortRouter,
                        element: <ShortVideoViewerPage />,
                    },
                    {
                        path: routerPaths.viewArticleRouter,
                        element: <ArticleViewerPage />,
                    },
                    {
                        path: routerPaths.viewAudioRouter,
                        element: <AudioViewerPage />,
                    },

                    // ---------- Auth ------------
                    {
                        path: routerPaths.register,
                        element: <Register />,
                    },
                    {
                        path: routerPaths.passwordRecovery,
                        element: <PasswordRecovery />,
                    },
                    {
                        path: routerPaths.passwordResetRouter,
                        element: <PasswordReset />,
                    },

                    // ------------ Studio (Protected) ------------
                    {
                        element: <ProtectedLayout />,
                        children: [
                            {
                                element: <StudioLayout />,
                                children: [
                                    {
                                        path: routerPaths.studio.studioHome,
                                        element: <StudioHomePage />,
                                    },
                                    {
                                        path: routerPaths.studio.statistics,
                                        element: <StudioStatisticPage />,
                                    },
                                    {
                                        path: routerPaths.studio.createArticle,
                                        element: <CreateArticlePage />,
                                    },
                                    {
                                        path: routerPaths.studio.publications,
                                        element: <PublicationsStudioPage />,
                                    },
                                ],
                            },
                        ],
                    },

                    // ------------ Settings (Protected) ------------
                    {
                        element: <ProtectedLayout />,
                        children: [
                            {
                                element: <SettingsLayout />,
                                children: [
                                    {
                                        path: routerPaths.settings.account,
                                        element: <SettingsAccountPage />,
                                    },
                                    {
                                        path: routerPaths.settings.confidentiality,
                                        element: <SettingsConfidentialityPage />,
                                    },
                                ],
                            },
                        ],
                    },

                    // 404 route
                    {
                        path: '*', // 404 route
                        element: <NotFound />,
                    },
                ],
            },
        ],
    },
]);
