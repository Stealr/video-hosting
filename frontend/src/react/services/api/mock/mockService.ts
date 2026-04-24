import apiClient from "../../apiClient";

// --- Videos ---

export const getMockVideos = async () => {
    const response = await apiClient.get('/api/mock/videos');
    return response.data;
};

export const getMockVideoById = async (id: number) => {
    const response = await apiClient.get(`/api/mock/videos/${id}`);
    return response.data;
};

export const resolveMockHls = async (id: number) => {
    const response = await apiClient.get(`/api/mock/videos/${id}/resolve-hls`);
    return response.data;
};

// --- Articles ---

export const getMockArticles = async () => {
    const response = await apiClient.get('/api/mock/articles');
    return response.data;
};

export const getMockArticleById = async (id: number) => {
    const response = await apiClient.get(`/api/mock/articles/${id}`);
    return response.data;
};

// --- Audios ---

export const getMockAudios = async () => {
    const response = await apiClient.get('/api/mock/audios');
    return response.data;
};

export const getMockAudioById = async (id: number) => {
    const response = await apiClient.get(`/api/mock/audios/${id}`);
    return response.data;
};

// --- Shorts ---

export const getMockShorts = async () => {
    const response = await apiClient.get('/api/mock/shorts');
    return response.data;
};

export const getMockShortById = async (id: number) => {
    const response = await apiClient.get(`/api/mock/shorts/${id}`);
    return response.data;
};

// --- Channel ---

export const getMockChannel = async () => {
    const response = await apiClient.get('/api/mock/channel');
    return response.data;
};

// --- Auth ---

interface LoginCredentials {
    Username: string;
    Password: string;
}

export const loginMockUser = async (credentials: LoginCredentials) => {
    const response = await apiClient.post('/api/mock/auth/login', credentials);
    return response.data;
};