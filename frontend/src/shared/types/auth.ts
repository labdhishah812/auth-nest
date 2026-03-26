export type UserRole = 'user' | 'admin';

export interface AuthUser {
  id: number;
  firstName?: string;
  lastName?: string;
  email: string;
  role: UserRole;
}

export interface AuthResponse {
  message: string;
  accessToken: string;
  user: AuthUser;
}

export interface ProfileResponse {
  message: string;
  user: AuthUser;
}

export interface AdminResponse {
  message: string;
}

export interface RegisterPayload {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role?: UserRole;
}

export interface LoginPayload {
  email: string;
  password: string;
}
