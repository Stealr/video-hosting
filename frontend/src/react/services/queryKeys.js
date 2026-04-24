export const queryKeys = {
    contentAnalysis: {
        all: ['contentAnalysis'],
        status: (taskId) => [...queryKeys.contentAnalysis.all, 'status', taskId],
    },
    monitoringService: {
        all: ['monitoring'],
        metrics: [...queryKeys.monitoringService.all, 'metrics'],
    },
    nonPersonalizedService: {
        all: ['nonPersonalizedService'],
        popular: (params) => [...queryKeys.nonPersonalizedService.all, 'popularList', params],
    },
    recommendations: {
        all: ['recommendations'],

        similar: (contentId, limit) => [
            ...queryKeys.recommendations.all,
            'similar',
            contentId,
            limit,
        ],

        popular: (params) => [...queryKeys.recommendations.all, 'popular', params],
    },
    trends: {
        all: ['trends'],
        lists: () => [...queryKeys.trends.all, 'list'],
        byType: (contentType) => [...queryKeys.trends.lists(), contentType],
    },
};
