import { useQuery, useMutation } from '@tanstack/react-query';
import { 
    getMockVideos, 
    getMockVideoById, 
    resolveMockHls,
    getMockArticles,
    getMockArticleById,
    getMockAudios,
    getMockAudioById,
    getMockShorts,
    getMockShortById,
    getMockChannel,
    loginMockUser
} from '@/react/services/api/mock/mockService';

// --- Video Hooks ---
export const useMockVideos = () => {
    return useQuery({
        queryKey: ['mockVideos'],
        queryFn: getMockVideos,
    });
};

export const useMockVideoById = (id: number) => {
    return useQuery({
        queryKey: ['mockVideo', id],
        queryFn: () => getMockVideoById(id),
        enabled: !!id, // Запрос не пойдет, пока нет id
    });
};

export const useMockHls = (id: number) => {
    return useQuery({
        queryKey: ['mockHls', id],
        queryFn: () => resolveMockHls(id),
        enabled: !!id,
        retry: false, // Не повторять, если CDN не ответил (опционально)
    });
};

// --- Article Hooks ---

export const useMockArticles = () => {
    return useQuery({
        queryKey: ['mockArticles'],
        queryFn: getMockArticles,
    });
};

export const useMockArticleById = (id: number) => {
    return useQuery({
        queryKey: ['mockArticle', id],
        queryFn: () => getMockArticleById(id),
        enabled: !!id,
    });
};

// --- Audio Hooks ---

export const useMockAudios = () => {
    return useQuery({
        queryKey: ['mockAudios'],
        queryFn: getMockAudios,
    });
};

export const useMockAudioById = (id: number) => {
    return useQuery({
        queryKey: ['mockAudio', id],
        queryFn: () => getMockAudioById(id),
        enabled: !!id,
    });
};

// --- Shorts Hooks ---

export const useMockShorts = () => {
    return useQuery({
        queryKey: ['mockShorts'],
        queryFn: getMockShorts,
    });
};

export const useMockShortById = (id: number) => {
    return useQuery({
        queryKey: ['mockShort', id],
        queryFn: () => getMockShortById(id),
        enabled: !!id,
    });
};

// --- Channel Hook ---

export const useMockChannel = () => {
    return useQuery({
        queryKey: ['mockChannel'],
        queryFn: getMockChannel,
    });
};

// --- Auth Hook (Mutation) ---

export const useMockLogin = () => {
    return useMutation({
        mutationFn: loginMockUser,
        onSuccess: (data) => {
            // Здесь можно сохранить токен, если нужно
            console.log('Login successful:', data);
        },
        onError: (error) => {
            console.error('Login failed:', error);
        }
    });
};