import apiClient from '../apiClient';
import type { components } from '@/types/api';

const AUTH_BASE = '/auth';

export type RegisterRequest = components['schemas']['RegisterRequest'];
export type LoginRequest = components['schemas']['LoginRequest'];
export type AuthResponse = components['schemas']['AuthResponse'];
export type User = components['schemas']['User'];

export const signUp = async (data: RegisterRequest): Promise<AuthResponse> => {
    const response = await apiClient.post(`${AUTH_BASE}/register`, data);
    return response.data;
};

export const signIn = async (data: LoginRequest): Promise<AuthResponse> => {
    const response = await apiClient.post(`${AUTH_BASE}/login`, data, {
        skipAuthAlert: true,
    });
    return response.data;
};

export const refreshToken = async (): Promise<AuthResponse> => {
    const response = await apiClient.post(`${AUTH_BASE}/refresh`);
    return response.data;
};

export const logout = async (): Promise<{ success: boolean }> => {
    const response = await apiClient.post(`${AUTH_BASE}/logout`);
    return response.data;
};

export const getMe = async (): Promise<User> => {
    const response = await apiClient.get(`${AUTH_BASE}/me`, {
        skipAuthAlert: true,
    });
    return response.data;
};