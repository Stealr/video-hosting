export const GATEWAY_ENDPOINTS = {
    auth: {
        login: '/api/v1/auth/login',
        mfa: '/api/v1/auth/verify/mfa',
        refresh: '/api/v1/auth/Refresh',
        logout: '/api/v1/auth/logout',
        issueDevToken: '/api/v1/auth/IssueDevToken',
        // register: `/api/auth/register`,
    },

    /**
     * Управление ролями, правами и эндпоинтами
     */
    authorization: {
        // Endpoints
        endpoints: '/api/v1/auth/endpoints',
        endpointsFramework: '/api/v1/auth/endpoints/framework',
        endpointById: (endpointId) => `/api/v1/auth/endpoints/${endpointId}`,
        // Permissions for Endpoints
        endpointPermissions: (endpointId) => `/api/v1/auth/endpoints/${endpointId}/permissions`,
        specificEndpointPermission: (endpointId, permissionId) =>
            `/api/v1/auth/endpoints/${endpointId}/permissions/${permissionId}`,
        // Roles
        roles: '/api/v1/auth/roles',
        roleById: (roleId) => `/api/v1/auth/roles/${roleId}`,

        rolePermissions: (roleId) => `/api/v1/auth/roles/${roleId}/permissions`,
        specificRolePermission: (roleId, permissionId) =>
            `/api/v1/auth/roles/${roleId}/permissions/${permissionId}`,

        // Users
        userRoles: (userId) => `/api/v1/auth/users/${userId}/roles`,
        specificUserRole: (userId, roleId) => `/api/v1/auth/users/${userId}/roles/${roleId}`,
        // Permissions
        permissions: '/api/v1/auth/permissions',
        permissionById: (permissionId) => `/api/v1/auth/permissions/${permissionId}`,
    },

    /**
     * Аналитика
     */
    analytics: {
        dashboardCustom: '/api/analytics/dashboard/custom',
        dashboardDefault: '/api/analytics/dashboard/default',
        videoById: (videoId) => `/api/analytics/video/${videoId}`,
        topVideos: '/api/analytics/videos/top',
        channelById: (channelId) => `/api/analytics/channel/${channelId}`,
        topChannels: '/api/analytics/channels/top',
        videoWeekly: (videoId) => `/api/analytics/video/${videoId}/week`,
        videoMonthly: (videoId) => `/api/analytics/video/${videoId}/month`,
        videoCompare: (videoId) => `/api/analytics/video/${videoId}/compare`,
        userInterests: (userId) => `/api/analytics/user/${userId}/interests`,
        exportTopVideos: '/api/analytics/videos/top/export',
        exportTopChannels: '/api/analytics/channels/top/export',
        exportVideo: (videoId) => `/api/analytics/video/${videoId}/export`,
        exportChannel: (channelId) => `/api/analytics/channel/${channelId}/export`,
        exportUserStats: (userId) => `/api/analytics/user/${userId}/stats/export`,
        dashboardSettings: {
            all: '/api/analytics/dashboard/settings',
            create: '/api/analytics/dashboard/settings',
            byId: (id) => `/api/analytics/dashboard/settings/${id}`,
        },
    },

    /**
     * История
     */
    history: {
        create: '/api/v1/history',
        byUser: (userId) => `/api/v1/history/user/${userId}`,
    },

    /**
     * Модерация
     */
    moderation: {
        reports: '/api/v1/moderation/reports',
        reportById: (reportId) => `/api/v1/moderation/reports/${reportId}`,
        reportStatus: (reportId) => `/api/v1/moderation/reports/${reportId}/status`,
        // Feedback (вложенный объект)
        feedback: {
            create: '/api/v1/moderation/feedback',
            byId: (feedbackId) => `/api/v1/moderation/feedback/${feedbackId}`,
            unreviewed: '/api/v1/moderation/feedback/unreviewed',
            response: (feedbackId) => `/api/v1/moderation/feedback/${feedbackId}/response`,
        },
    },

    /**
     * Подписки
     */
    subscriptions: {
        createFeed: '/api/subscriptions/feed',
        invalidate: '/api/subscriptions/invalidate',
    },

    /**
     * Возрастные ограничения
     */
    ageRestrictions: {
        create: '/api/v1/age-restrictions',
        byId: (restrictionId) => `/api/v1/age-restrictions/${restrictionId}`,
    },

    /**
     * Диагностика и здоровье системы
     */
    diagnostics: {
        health: '/api/diagnostics/health',
        healthStatus: '/Health',
        databaseInfo: '/api/diagnostics/database-info',
        tablesInfo: '/api/diagnostics/tables',
        redisTest: '/api/diagnostics/redis-test',
        sessionTest: '/api/diagnostics/session-test',
        dataProtectionTest: '/api/diagnostics/data-protection-test',
    },

    /**
     * Отчеты
     */
    reports: {
        runDaily: '/api/reports/run/daily',
        runWeekly: '/api/reports/run/weekly',
        runMonthly: '/api/reports/run/monthly',
    },

    /**
     * Оптимизация моделей
     */
    modelOptimization: {
        start: '/api/ModelOptimization/start',
        startCustom: '/api/ModelOptimization/start-custom',
        status: (taskId) => `/api/ModelOptimization/status/${taskId}`,
        cancel: (taskId) => `/api/ModelOptimization/cancel/${taskId}`,
        result: (taskId) => `/api/ModelOptimization/result/${taskId}`,
        hyperparameters: '/api/ModelOptimization/hyperparameters',
        compareModels: '/api/ModelOptimization/compare-models',
        supportedStrategies: '/api/ModelOptimization/supported-strategies',
        optimizableParameters: '/api/ModelOptimization/optimizable-parameters',
        evaluate: '/api/ModelOptimization/evaluate',
        performanceReport: '/api/ModelOptimization/performance-report',
    },

    /**
     * Аномалии: Детекция, обратная связь, конфигурация
     */
    anomalies: {
        // Detection
        detectInActivities: '/api/anomalies/activities',
        userLearningStatus: (userId) => `/api/anomalies/users/${userId}/learning-status`,
        resetUserLearning: (userId) => `/api/anomalies/users/${userId}/reset-learning`,
        analyzeHistory: '/api/anomalies/analyze-history',
        byUser: (userId) => `/api/anomalies/users/${userId}/anomalies`,
        // Feedback
        feedback: {
            send: (anomalyId) => `/api/anomalies/feedback/${anomalyId}`,
            statistics: (userId) => `/api/anomalies/feedback/statistics/${userId}`,
            thresholds: (userId) => `/api/anomalies/feedback/thresholds/${userId}`,
            history: (userId) => `/api/anomalies/feedback/history/${userId}`,
        },
        // Configuration
        config: {
            userConfig: (userId) => `/api/config/user/${userId}`,
            updateThresholds: (userId) => `/api/config/user/${userId}/thresholds`,
            updateDetectors: (userId) => `/api/config/user/${userId}/detectors`,
            updateStatus: (userId) => `/api/config/user/${userId}/status`,
            optimizeModel: (userId) => `/api/config/user/${userId}/optimize-model`,
            allDetectors: '/api/config/detectors',
            globalSettings: '/api/config/global-settings',
        },
    },

    /**
     * Тестовые эндпоинты
     */
    test: {
        profiles: (userId) => `/api/test/profiles/${userId}`,
        resetUser: (userId) => `/api/test/users/${userId}/reset`,
        // Anomalies
        anomalies: {
            detect: '/api/test/anomalies/detect',
            demo: '/api/test/anomalies/demo',
            testIsolationForest: '/api/test/anomalies/test-isolation-forest',
            generateTestData: '/api/test/anomalies/generate-test-data',
            statistics: '/api/test/anomalies/statistics',
            testAutoencoder: '/api/test/anomalies/test-autoencoder',
            byUser: (userId) => `/api/test/anomalies/user/${userId}`,
        },
    },
};

export const ML_ENDPOINTS = {
    contentAnalysis: {
        image: '/ml-content-analysis/image',
        video: '/ml-content-analysis/video',
        task: (taskId) => `/ml-content-analysis/tasks/${taskId}`,
    },

    monitoringService: {
        metricsLog: '/ml-monitoring-service/metrics/log',
        metrics: '/ml-monitoring-service/metrics',
    },

    naomiAiService: {
        audio: '/naomi-ai-service/audio',
        text: '/naomi-ai-service/text',
    },

    recommendations: {
        interactions: '/recommendation-service/interactions',
        popular: '/recommendation-service/recommendations/popular',
        similar: (contentId) => `/recommendation-service/content/${contentId}/similar`,
        personal: '/recommendation-service/recommendations/personal',
        hybrid: '/recommendation-service/recommendations/hybrid',
    },

    nonPersonalizedService: {
        popular: '/non-personalized-service/recommendations/popular',
    },

    trendingService: {
        all: '/trending-service/trends',
        byType: (contentType) => `/trending-service/trends/${contentType}`,
    },

    //! нет документации
    popularityPrediction: {
        predictions: '/ml-popularity-prediction/predictions',
        feedback: '/ml-popularity-prediction/feedback',
        updateStrategy: '/ml-popularity-prediction/update_strategy',
        predictById: (contentId) => `/ml-popularity-prediction/predict/${contentId}`,
        predictBatch: '/ml-popularity-prediction/predict/batch',
        currentTrends: '/ml-popularity-prediction/trends/current',
        emergingTrends: '/ml-popularity-prediction/trends/emerging',
        historyAccuracy: '/ml-popularity-prediction/history/accuracy',
        alerts: '/ml-popularity-prediction/alerts',
        viralFeatures: '/ml-popularity-prediction/viral/features',
    },

    // youTubeApi: {
    //     root: '/YouTubeRecommendationAPI/',
    //     recommend: '/YouTubeRecommendationAPI/recommend',
    //     popular: '/YouTubeRecommendationAPI/popular',
    // },
};
