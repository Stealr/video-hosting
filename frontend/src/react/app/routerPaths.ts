export const routerPaths = {
    // --- feeds of content ---
    home: '',
    videos: 'videos',
    audios: 'audios',
    articles: 'articles',

    // --- view content ---
    viewVideoRouter: `/video/:id`,
    viewVideo: (videoId: string) => `/video/${videoId}`,

    viewAudioRouter: `/audio/:id`,
    viewAudio: (audioId: string) => `/audio/${audioId}`,

    viewArticleRouter: `/article/:id`,
    viewArticle: (articleId: string) => `/article/${articleId}`,

    viewShortRouter: `/shorts/:id`,
    viewShort: (shortsId: string) => `/shorts/${shortsId}`,

    // --- auth ---
    register: '/register',

    verifyRouter: `/verify/:id`,
    verify: (verifyId: string) => `/verify/${verifyId}`,

    passwordRecovery: `/password_recovery`,

    passwordResetRouter: `/password_reset/:id`,
    passwordReset: (resetId: string) => `/password_reset/${resetId}`,

    // --- user library ---
    subscriptions: '/subscriptions',
    history: '/history',
    playlists: '/playlists',
    watchLater: '/watch-later',
    likes: '/likes',

    playlistRouter: `/playlist/:id`,
    playlist: (playlistId: string) => `/playlist/${playlistId}`,

    // --- other ---
    searchResults: '/results',

    channelRouter: `/channel/:slug`,
    channel: (slug: string) => `/channel/${slug}`,

    // --- studio
    studio: {
        studioHome: '/studio',
        statistics: '/studio/statistics',
        publications: '/studio/publications',
        monetization: '/studio/monetization',
        createAudio: '/studio/create-audio',
        createArticle: '/studio/create-article',
    },

    settings: {
        account: '/settings/account',
        confidentiality: '/settings/confidentiality',
    },
};
