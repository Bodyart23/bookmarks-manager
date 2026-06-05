import axios, { isAxiosError, type AxiosRequestConfig } from 'axios';
import { clearToken, getToken } from '@/lib/authToken';

const API_BASE = import.meta.env.VITE_API_URL ?? '/api';

type ApiErrorBody = {
  message?: string;
};

export const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (isAxiosError(error) && error.response?.status === 401) {
      clearToken();
    }
    return Promise.reject(error);
  },
);

export async function request<T>(path: string, config: AxiosRequestConfig = {}): Promise<T | null> {
  try {
    const response = await api.request<T>({ url: path, ...config });

    if (response.status === 204) {
      return null;
    }

    return response.data;
  } catch (error: unknown) {
    if (isAxiosError<ApiErrorBody>(error)) {
      const body = error.response?.data;
      const status = error.response?.status ?? 'unknown';
      throw new Error(body?.message ?? `Request failed (${status})`);
    }
    throw error;
  }
}
