import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { AxiosError } from 'axios';
import { authApi } from '../../features/auth/authApi';
import { ACCESS_TOKEN_KEY } from '../../shared/constants/storage';
import type {
  AdminResponse,
  AuthUser,
  LoginPayload,
  RegisterPayload,
} from '../../shared/types/auth';

interface AuthState {
  user: AuthUser | null;
  adminMessage: string | null;
  isLoading: boolean;
  error: string | null;
  token: string | null;
}

const initialState: AuthState = {
  user: null,
  adminMessage: null,
  isLoading: false,
  error: null,
  token: localStorage.getItem(ACCESS_TOKEN_KEY),
};

const toErrorMessage = (error: unknown): string => {
  if (error instanceof AxiosError) {
    return error.response?.data?.message || 'Request failed';
  }
  return 'Something went wrong';
};

export const registerUser = createAsyncThunk(
  'auth/register',
  async (payload: RegisterPayload, { rejectWithValue }) => {
    try {
      return await authApi.register(payload);
    } catch (error) {
      return rejectWithValue(toErrorMessage(error));
    }
  },
);

export const loginUser = createAsyncThunk(
  'auth/login',
  async (payload: LoginPayload, { rejectWithValue }) => {
    try {
      return await authApi.login(payload);
    } catch (error) {
      return rejectWithValue(toErrorMessage(error));
    }
  },
);

export const fetchProfile = createAsyncThunk(
  'auth/profile',
  async (_, { rejectWithValue }) => {
    try {
      return await authApi.profile();
    } catch (error) {
      return rejectWithValue(toErrorMessage(error));
    }
  },
);

export const fetchAdminData = createAsyncThunk(
  'auth/admin',
  async (_, { rejectWithValue }) => {
    try {
      return await authApi.admin();
    } catch (error) {
      return rejectWithValue(toErrorMessage(error));
    }
  },
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.error = null;
      state.adminMessage = null;
      localStorage.removeItem(ACCESS_TOKEN_KEY);
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.accessToken;
        localStorage.setItem(ACCESS_TOKEN_KEY, action.payload.accessToken);
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = (action.payload as string) || 'Registration failed';
      })
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.accessToken;
        localStorage.setItem(ACCESS_TOKEN_KEY, action.payload.accessToken);
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = (action.payload as string) || 'Login failed';
      })
      .addCase(fetchProfile.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchProfile.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
      })
      .addCase(fetchProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.error = (action.payload as string) || 'Failed to fetch profile';
      })
      .addCase(fetchAdminData.fulfilled, (state, action: { payload: AdminResponse }) => {
        state.adminMessage = action.payload.message;
      })
      .addCase(fetchAdminData.rejected, (state, action) => {
        state.error = (action.payload as string) || 'Failed to fetch admin data';
      });
  },
});

export const { logout, clearError } = authSlice.actions;
export const authReducer = authSlice.reducer;
