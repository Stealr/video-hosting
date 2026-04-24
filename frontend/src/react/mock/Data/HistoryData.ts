import { type HistoryItem } from '@/types/HistoryItem';

// Mock данные для истории просмотров
// Симулируем сценарий: пользователь посмотрел 2 видео, 1 клип, 10 треков, 2 видео (сегодня)
// и различный контент вчера и позавчера

export const HISTORY_MOCK_DATA: HistoryItem[] = [
    // СЕГОДНЯ - 2025-12-07
    // 2 видео подряд
    {
        content: {
            type: 'video',
            id: '1',
            thumbnailSrc: 'https://picsum.photos/1000/600?random=1',
            videoTitle: 'Как создать современный React проект в 2025',
            channelAvatarSrc: 'https://i.pravatar.cc/150?img=1',
            channelName: 'DevChannel',
            viewCount: 125000,
            uploadTime: '2025-12-05T10:00:00Z',
            description: 'description',
        },
        viewedAt: '2025-12-07T18:30:00Z',
    },
    {
        content: {
            type: 'video',
            id: '41242',
            thumbnailSrc: 'https://picsum.photos/1000/600?random=2',
            videoTitle: 'TypeScript: продвинутые техники',
            channelAvatarSrc: 'https://i.pravatar.cc/150?img=2',
            channelName: 'CodeMasters',
            viewCount: 89000,
            uploadTime: '2025-12-04T14:00:00Z',
            description: 'description',
        },
        viewedAt: '2025-12-07T18:00:00Z',
    },
    {
        content: {
            type: 'video',
            id: '1241',
            thumbnailSrc: 'https://picsum.photos/1000/600?random=3',
            videoTitle: 'Как создать современный React проект в 2025',
            channelAvatarSrc: 'https://i.pravatar.cc/150?img=3',
            channelName: 'DevChannel',
            viewCount: 125000,
            uploadTime: '2025-12-05T10:00:00Z',
            description: 'description',
        },
        viewedAt: '2025-12-07T18:30:00Z',
    },
    {
        content: {
            type: 'video',
            id: '2',
            thumbnailSrc: 'https://picsum.photos/1000/600?random=4',
            videoTitle: 'TypeScript: продвинутые техники',
            channelAvatarSrc: 'https://i.pravatar.cc/150?img=4',
            channelName: 'CodeMasters',
            viewCount: 89000,
            uploadTime: '2025-12-04T14:00:00Z',
            description: 'description',
        },
        viewedAt: '2025-12-07T18:00:00Z',
    },
    {
        content: {
            type: 'video',
            id: '123',
            thumbnailSrc: 'https://picsum.photos/seed/video1/320/180?random=17',
            videoTitle: 'Как создать современный React проект в 2025',
            channelAvatarSrc: 'https://i.pravatar.cc/150?img=1',
            channelName: 'DevChannel',
            viewCount: 125000,
            uploadTime: '2025-12-05T10:00:00Z',
            description: 'description',
        },
        viewedAt: '2025-12-07T18:30:00Z',
    },
    {
        content: {
            type: 'video',
            id: '2123',
            thumbnailSrc: 'https://picsum.photos/seed/video2/320/180?random=18',
            videoTitle: 'TypeScript: продвинутые техники',
            channelAvatarSrc: 'https://i.pravatar.cc/150?img=2',
            channelName: 'CodeMasters',
            viewCount: 89000,
            uploadTime: '2025-12-04T14:00:00Z',
            description: 'description',
        },
        viewedAt: '2025-12-07T18:00:00Z',
    },
    // 1 клип
    {
        content: {
            type: 'clips',
            id: '1',
            imageUrl: 'https://picsum.photos/seed/clip1/270/480',
            title: 'Смешной момент из стрима',
            views: 45000,
        },
        viewedAt: '2025-12-07T17:45:00Z',
    },
    // 10 треков подряд
    {
        content: {
            type: 'music',
            id: '1',
            imageUrl: 'https://picsum.photos/seed/music1/200/200',
            title: 'Night Drive',
            author: 'Synthwave Dreams',
        },
        viewedAt: '2025-12-07T17:30:00Z',
    },
    {
        content: {
            type: 'music',
            id: '2',
            imageUrl: 'https://picsum.photos/seed/music2/200/200',
            title: 'Coding Flow',
            author: 'Lo-Fi Beats',
        },
        viewedAt: '2025-12-07T17:25:00Z',
    },
    {
        content: {
            type: 'music',
            id: '3',
            imageUrl: 'https://picsum.photos/seed/music3/200/200',
            title: 'Deep Focus',
            author: 'Ambient Collective',
        },
        viewedAt: '2025-12-07T17:20:00Z',
    },
    {
        content: {
            type: 'music',
            id: '4',
            imageUrl: 'https://picsum.photos/seed/music4/200/200',
            title: 'Midnight City',
            author: 'Electronic Vibes',
        },
        viewedAt: '2025-12-07T17:15:00Z',
    },
    {
        content: {
            type: 'music',
            id: '5',
            imageUrl: 'https://picsum.photos/seed/music5/200/200',
            title: 'Peaceful Morning',
            author: 'Nature Sounds',
        },
        viewedAt: '2025-12-07T17:10:00Z',
    },
    {
        content: {
            type: 'music',
            id: '6',
            imageUrl: 'https://picsum.photos/seed/music6/200/200',
            title: 'Energy Boost',
            author: 'Workout Mix',
        },
        viewedAt: '2025-12-07T17:05:00Z',
    },
    {
        content: {
            type: 'music',
            id: '7',
            imageUrl: 'https://picsum.photos/seed/music7/200/200',
            title: 'Retro Wave',
            author: 'Synthwave Dreams',
        },
        viewedAt: '2025-12-07T17:00:00Z',
    },
    {
        content: {
            type: 'music',
            id: '8',
            imageUrl: 'https://picsum.photos/seed/music8/200/200',
            title: 'Jazz Cafe',
            author: 'Smooth Jazz Ensemble',
        },
        viewedAt: '2025-12-07T16:55:00Z',
    },
    {
        content: {
            type: 'music',
            id: '9',
            imageUrl: 'https://picsum.photos/seed/music9/200/200',
            title: 'Chill Vibes',
            author: 'Lo-Fi Beats',
        },
        viewedAt: '2025-12-07T16:50:00Z',
    },
    {
        content: {
            type: 'music',
            id: '10',
            imageUrl: 'https://picsum.photos/seed/music10/200/200',
            title: 'Study Session',
            author: 'Concentration Music',
        },
        viewedAt: '2025-12-07T16:45:00Z',
    },
    // Снова 2 видео
    {
        content: {
            type: 'video',
            id: '3',
            thumbnailSrc: 'https://picsum.photos/seed/video3/320/180',
            videoTitle: 'Полное руководство по CSS Grid',
            channelAvatarSrc: 'https://i.pravatar.cc/150?img=3',
            channelName: 'WebDev Pro',
            viewCount: 201000,
            uploadTime: '2025-12-03T09:00:00Z',
            description: 'description',
        },
        viewedAt: '2025-12-07T16:30:00Z',
    },
    {
        content: {
            type: 'video',
            id: '4',
            thumbnailSrc: 'https://picsum.photos/seed/video4/320/180',
            videoTitle: 'Оптимизация производительности React приложений',
            channelAvatarSrc: 'https://i.pravatar.cc/150?img=4',
            channelName: 'React Experts',
            viewCount: 156000,
            uploadTime: '2025-12-02T11:00:00Z',
            description: 'description',
        },
        viewedAt: '2025-12-07T16:00:00Z',
    },
    // Статьи
    {
        content: {
            type: 'articles',
            id: '1',
            imageUrl: 'https://picsum.photos/seed/article1/400/250',
            title: 'Современные подходы к архитектуре фронтенда',
            avatar: 'https://i.pravatar.cc/150?img=5',
            author: 'TechBlog',
            views: 5400,
            date: '2025-12-06T12:00:00Z',
            text: 'Подробный разбор современных архитектурных паттернов...',
        },
        viewedAt: '2025-12-07T14:00:00Z',
    },
    {
        content: {
            type: 'articles',
            id: '2',
            imageUrl: 'https://picsum.photos/seed/article2/400/250',
            title: 'Что нового в ECMAScript 2025',
            avatar: 'https://i.pravatar.cc/150?img=6',
            author: 'JavaScript Weekly',
            views: 8900,
            date: '2025-12-05T15:00:00Z',
            text: 'Обзор новых возможностей JavaScript...',
        },
        viewedAt: '2025-12-07T13:30:00Z',
    },

    // ВЧЕРА - 2025-12-06
    {
        content: {
            type: 'video',
            id: '5',
            thumbnailSrc: 'https://picsum.photos/seed/video5/320/180',
            videoTitle: 'Docker для начинающих',
            channelAvatarSrc: 'https://i.pravatar.cc/150?img=7',
            channelName: 'DevOps Academy',
            viewCount: 342000,
            uploadTime: '2025-12-01T10:00:00Z',
            description: 'description',
        },
        viewedAt: '2025-12-06T20:00:00Z',
    },
    {
        content: {
            type: 'clips',
            id: '2',
            imageUrl: 'https://picsum.photos/seed/clip2/270/480',
            title: 'Топ момент дня',
            views: 78000,
        },
        viewedAt: '2025-12-06T19:30:00Z',
    },
    {
        content: {
            type: 'clips',
            id: '3',
            imageUrl: 'https://picsum.photos/seed/clip3/270/480',
            title: 'Невероятный скилл',
            views: 123000,
        },
        viewedAt: '2025-12-06T19:00:00Z',
    },
    {
        content: {
            type: 'articles',
            id: '3',
            imageUrl: 'https://picsum.photos/seed/article3/400/250',
            title: 'Лучшие практики тестирования в 2025',
            avatar: 'https://i.pravatar.cc/150?img=8',
            author: 'Testing Guru',
            views: 6700,
            date: '2025-12-04T10:00:00Z',
            text: 'Полное руководство по современному тестированию...',
        },
        viewedAt: '2025-12-06T15:00:00Z',
    },
    {
        content: {
            type: 'music',
            id: '11',
            imageUrl: 'https://picsum.photos/seed/music11/200/200',
            title: 'Evening Chill',
            author: 'Lo-Fi Beats',
        },
        viewedAt: '2025-12-06T12:00:00Z',
    },

    // 5 ДЕКАБРЯ 2025
    {
        content: {
            type: 'video',
            id: '6',
            thumbnailSrc: 'https://picsum.photos/seed/video6/320/180',
            videoTitle: 'Git и GitHub: полный курс',
            channelAvatarSrc: 'https://i.pravatar.cc/150?img=9',
            channelName: 'Git Master',
            viewCount: 456000,
            uploadTime: '2025-11-30T08:00:00Z',
            description: 'description',
        },
        viewedAt: '2025-12-05T18:00:00Z',
    },
    {
        content: {
            type: 'video',
            id: '7',
            thumbnailSrc: 'https://picsum.photos/seed/video7/320/180',
            videoTitle: 'Основы Computer Science за 10 минут',
            channelAvatarSrc: 'https://i.pravatar.cc/150?img=10',
            channelName: 'CS Fundamentals',
            viewCount: 789000,
            uploadTime: '2025-11-29T12:00:00Z',
            description: 'description',
        },
        viewedAt: '2025-12-05T17:30:00Z',
    },
    {
        content: {
            type: 'music',
            id: '12',
            imageUrl: 'https://picsum.photos/seed/music12/200/200',
            title: 'Workout Motivation',
            author: 'Gym Beats',
        },
        viewedAt: '2025-12-05T10:00:00Z',
    },
    {
        content: {
            type: 'music',
            id: '13',
            imageUrl: 'https://picsum.photos/seed/music13/200/200',
            title: 'Classical Piano',
            author: 'Piano Masterpieces',
        },
        viewedAt: '2025-12-05T09:45:00Z',
    },
];
