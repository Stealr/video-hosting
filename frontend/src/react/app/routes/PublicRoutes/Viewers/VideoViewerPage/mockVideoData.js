export const mockVideoData = {
    id: 'abc123',
    title: 'Как научиться программировать с нуля',
    // description:
    //     '<p><strong>Подробный разбор</strong> шагов для старта в программировании. Советы, ресурсы, лайфхаки. Очень длинное описание прям очень длинное что поделать. Очень длинное описание прям очень длинное что поделать. Очень длинное описание прям очень длинное что поделать. Очень длинное описание прям очень длинное что поделать. Очень длинное описание прям очень длинное что поделать. Очень длинное описание прям очень длинное что поделать. Очень длинное описание прям очень длинное что поделать. Очень длинное описание прям очень длинное что поделать.</p>',
    description: '<p><strong>Подробный разбор</strong> шагов для старта в программировании</p>',

    hlsUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    thumbnailUrl: 'https://picsum.photos/1920/1080',
    duration: 5423, // в секундах
    subs: [
        {
            kind: 'subtitles',
            label: 'Английский',
            src: '/subs/sample-en.vtt',
            lang: 'en',
            default: false,
        },
        {
            kind: 'subtitles',
            label: 'Русский',
            src: '/subs/sample-ru.vtt',
            lang: 'ru',
            default: false,
        },
    ],
    publishedAt: '2025-11-20T14:00:00Z',
    views: 128934,
    likes: 4521,
    dislikes: 123,
    commentsCount: 312,
    tags: ['программирование', 'обучение', 'новичкам', 'it'],
    author: {
        id: 'user789',
        name: 'Иван Программист',
        avatarUrl: 'https://picsum.photos/200',
        subscribers: 20300,
        isVerified: true,
    },
    relatedVideos: [
        {
            id: 'def456',
            title: 'ТОП-5 языков программирования 2025',
            thumbnailUrl: 'https://picsum.photos/1080/800',
            duration: 900,
            author: {
                id: 'user321',
                name: 'CodeGuru',
                avatarUrl: 'https://picsum.photos/200',
            },
            views: 54000,
        },
        // ...ещё похожие видео
    ],
    comments: [
        {
            id: 'cmt1',
            author: {
                id: 'user111',
                name: 'Алексей',
                avatarUrl: 'https://picsum.photos/200',
                isVerified: false,
            },
            text: 'Спасибо за подробное объяснение! Очень полезно.',
            publishedAt: '2025-11-21T10:15:00Z',
            likes: 34,
            dislikes: 2,
            replies: [
                {
                    id: 'cmt1-1',
                    author: {
                        id: 'user222',
                        name: 'Мария',
                        avatarUrl: 'https://picsum.photos/200',
                        isVerified: false,
                    },
                    text: 'Согласна, отличный разбор!',
                    publishedAt: '2025-11-21T11:00:00Z',
                    likes: 5,
                },
            ],
        },
        {
            id: 'cmt2',
            author: {
                id: 'user333',
                name: 'Дмитрий',
                avatarUrl: 'https://picsum.photos/200',
                isVerified: true,
            },
            text: 'А какие ресурсы вы бы порекомендовали для практики?',
            publishedAt: '2025-11-22T09:30:00Z',
            likes: 12,
            dislikes: 2,
            replies: [],
        },
        // ...ещё комментарии
    ],
};
