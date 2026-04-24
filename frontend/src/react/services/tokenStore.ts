const TOKEN_KEY = 'access_token';

export const setToken = (token: string) => {
    try {
        localStorage.setItem(TOKEN_KEY, token);
    } catch (error) {
        console.error('Failed to save token:', error);
    }
};

export const getToken = (): string | null => {
    try {
        return localStorage.getItem(TOKEN_KEY);
    } catch (error) {
        console.error('Failed to get token:', error);
        return null;
    }
};

export const removeToken = () => {
    try {
        localStorage.removeItem(TOKEN_KEY);
    } catch (error) {
        console.error('Failed to remove token:', error);
    }
};
