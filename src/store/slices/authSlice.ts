import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import type { UserProfile, LoginRequest, RegisterRequest } from '../../types/user.type';
import * as authService from '../../services/authService';

/**
 * AUTH SLICE
 * Quản lý state liên quan đến authentication:
 * - user: Thông tin user hiện tại
 * - isAuthenticated: Trạng thái đăng nhập
 * - loading: Trạng thái loading khi gọi API
 * - error: Lỗi nếu có
 */

// Interface cho Auth State
interface AuthState {
  user: UserProfile | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

// Initial state
const initialState: AuthState = {
  user: authService.getCurrentUser(), // Lấy user từ localStorage khi khởi động
  isAuthenticated: authService.isAuthenticated(),
  loading: false,
  error: null,
};

/**
 * ASYNC THUNKS
 * Các action bất đồng bộ (gọi API)
 * Redux Toolkit tự động tạo 3 action cho mỗi thunk:
 * - pending: Khi bắt đầu gọi API
 * - fulfilled: Khi API trả về thành công
 * - rejected: Khi API bị lỗi
 */

/**
 * LOGIN ASYNC THUNK
 * Gọi API đăng nhập
 */
export const loginAsync = createAsyncThunk(
  'auth/login',
  async (credentials: LoginRequest, { rejectWithValue }) => {
    try {
      const user = await authService.login(credentials);
      return user;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Đăng nhập thất bại');
    }
  }
);

/**
 * REGISTER ASYNC THUNK
 * Gọi API đăng ký
 */
export const registerAsync = createAsyncThunk(
  'auth/register',
  async (data: RegisterRequest, { rejectWithValue }) => {
    try {
      const user = await authService.register(data);
      return user;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Đăng ký thất bại');
    }
  }
);

/**
 * AUTH SLICE
 * Tạo slice với reducers và extraReducers
 */
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    /**
     * LOGOUT ACTION
     * Đăng xuất (synchronous action)
     */
    logout: (state) => {
      authService.logout();
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
    },

    /**
     * CLEAR ERROR ACTION
     * Xóa lỗi
     */
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    /**
     * LOGIN CASES
     */
    builder
      .addCase(loginAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginAsync.fulfilled, (state, action: PayloadAction<UserProfile>) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(loginAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

    /**
     * REGISTER CASES
     */
      .addCase(registerAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerAsync.fulfilled, (state, action: PayloadAction<UserProfile>) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(registerAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

// Export actions
export const { logout, clearError } = authSlice.actions;

// Export reducer
export default authSlice.reducer;
