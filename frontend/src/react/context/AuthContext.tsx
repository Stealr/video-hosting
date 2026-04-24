import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import type { ReactNode } from 'react';
import { getToken, removeToken, setToken as setStoredToken } from '@/react/services/tokenStore';
import { getMe, logout as apiLogout, signIn, signUp } from '@/react/services/api/auth';
import { setOnRefreshFailed } from '@/react/services/apiClient';
import type { AuthResponse, LoginRequest, RegisterRequest, User } from '@/react/services/api/auth';

interface AuthContextType {
    isAuthenticated: boolean;
    username: string | null;
    token: string | null;
    user: User | null;
    login: (email: string, password: string) => Promise<{ success: boolean; message: string }>;
    register: (data: RegisterRequest) => Promise<{ success: boolean; message: string }>;
    logout: () => Promise<void>;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [username, setUsername] = useState<string | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    const handleAuthResponse = useCallback((response: AuthResponse) => {
        setToken(response.accessToken);
        setStoredToken(response.accessToken);
        setUser(response.user);
        setUsername(response.user?.name ?? response.user?.email ?? null);
        setIsAuthenticated(true);
    }, []);

    const handleLocalLogout = useCallback(() => {
        removeToken();
        setToken(null);
        setUser(null);
        setUsername(null);
        setIsAuthenticated(false);
    }, []);

    const login = useCallback(async (email: string, password: string): Promise<{ success: boolean; message: string }> => {
        try {
            const response = await signIn({ email, password } satisfies LoginRequest);
            handleAuthResponse(response);
            return { success: true, message: 'OK' };
        } catch (error) {
            console.error('Login error:', error);
            const errorMessage = error && typeof error === 'object' && 'response' in error 
                ? (error as { response?: { data?: { message?: string } } }).response?.data?.message
                : undefined;
            return { 
                success: false, 
                message: errorMessage || 'Ошибка при авторизации' 
            };
        }
    }, [handleAuthResponse]);

    const register = useCallback(async (data: RegisterRequest): Promise<{ success: boolean; message: string }> => {
        try {
            const response = await signUp(data);
            handleAuthResponse(response);
            return { success: true, message: 'OK' };
        } catch (error) {
            console.error('Register error:', error);
            const errorMessage = error && typeof error === 'object' && 'response' in error
                ? (error as { response?: { data?: { message?: string } } }).response?.data?.message
                : undefined;
            return {
                success: false,
                message: errorMessage || 'Ошибка при регистрации',
            };
        }
    }, [handleAuthResponse]);

    const logout = useCallback(async () => {
        try {
            await apiLogout();
        } catch {
            // ignore
        } finally {
            handleLocalLogout();
        }
    }, [handleLocalLogout]);

    useEffect(() => {
        setOnRefreshFailed(() => {
            handleLocalLogout();
        });

        const init = async () => {
            const existingToken = getToken();
            if (!existingToken) {
                setIsLoading(false);
                return;
            }

            setToken(existingToken);
            setIsAuthenticated(true);

            try {
                const me = await getMe();
                setUser(me);
                setUsername(me?.name ?? me?.email ?? null);
            } catch {
                handleLocalLogout();
            } finally {
                setIsLoading(false);
            }
        };

        init();
    }, [handleLocalLogout]);

    const value = useMemo<AuthContextType>(() => ({
        isAuthenticated,
        username,
        token,
        user,
        login,
        register,
        logout,
        isLoading,
    }), [isAuthenticated, username, token, user, login, register, logout, isLoading]);

    return (
        <AuthContext.Provider
            value={value}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
