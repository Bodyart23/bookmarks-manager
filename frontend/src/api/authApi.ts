import { request } from '@/api/apiClient';
import type { AuthResponse, User } from '@/types/User';

export type LoginPayload = {
  email: string;
  password: string;
};

export type RegisterPayload = {
  fullName: string;
  email: string;
  password: string;
};

export function login(payload: LoginPayload): Promise<AuthResponse> {
  return request<AuthResponse>('/auth/login', {
    method: 'POST',
    data: payload,
  }).then((data) => {
    if (!data) {
      throw new Error('Login failed');
    }
    return data;
  });
}

export function register(payload: RegisterPayload): Promise<AuthResponse> {
  return request<AuthResponse>('/auth/register', {
    method: 'POST',
    data: payload,
  }).then((data) => {
    if (!data) {
      throw new Error('Registration failed');
    }
    return data;
  });
}

export function requestPasswordReset(email: string): Promise<{ message: string }> {
  return request<{ message: string }>('/auth/forgot-password', {
    method: 'POST',
    data: { email },
  }).then((data) => {
    if (!data) {
      throw new Error('Failed to verify email');
    }
    return data;
  });
}

export type ResetPasswordPayload = {
  email: string;
  password: string;
};

export function resetPassword(payload: ResetPasswordPayload): Promise<{ message: string }> {
  return request<{ message: string }>('/auth/reset-password', {
    method: 'POST',
    data: payload,
  }).then((data) => {
    if (!data) {
      throw new Error('Password reset failed');
    }
    return data;
  });
}

export function getMe(): Promise<User> {
  return request<User>('/auth/me').then((data) => {
    if (!data) {
      throw new Error('Failed to load user');
    }
    return data;
  });
}
