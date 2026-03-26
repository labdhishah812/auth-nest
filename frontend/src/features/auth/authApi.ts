import { apiClient } from '../../shared/api/client';
import type {
  AdminResponse,
  AuthResponse,
  LoginPayload,
  ProfileResponse,
  RegisterPayload,
} from '../../shared/types/auth';

export const authApi = {
  register: async (payload: RegisterPayload) => {
    const { data } = await apiClient.post<AuthResponse>('/auth/register', payload);
    return data;
  },
  login: async (payload: LoginPayload) => {
    const { data } = await apiClient.post<AuthResponse>('/auth/login', payload);
    return data;
  },
  profile: async () => {
    const { data } = await apiClient.get<ProfileResponse>('/auth/profile');
    return data;
  },
  admin: async () => {
    const { data } = await apiClient.get<AdminResponse>('/auth/admin');
    return data;
  },
};
