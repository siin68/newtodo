import type { LoginRequest, RegisterRequest, User, UserProfile } from '../types/user.type';
import api from './api';

/**
 * AUTH SERVICE
 * File này chứa tất cả logic liên quan đến authentication
 * - Login: Đăng nhập
 * - Register: Đăng ký
 * - Logout: Đăng xuất
 * - Get current user: Lấy thông tin user hiện tại
 */

/**
 * LOGIN - Đăng nhập
 * 
 * Flow:
 * 1. Gọi API lấy tất cả users từ MockAPI
 * 2. Tìm user có email và password khớp
 * 3. Nếu tìm thấy -> lưu vào localStorage -> trả về user
 * 4. Nếu không tìm thấy -> throw error
 * 
 * Lưu ý: Đây là mock authentication, không bảo mật!
 * Production thật sẽ gửi email/password lên server để verify
 */
export const login = async (credentials: LoginRequest): Promise<UserProfile> => {
  try {
    // Gọi API lấy tất cả users
    const response = await api.get<User[]>('/user');
    const users = response.data;

    // Tìm user có email và password khớp
    const user = users.find(
      (u) => u.email === credentials.email && u.password === credentials.password
    );

    // Nếu không tìm thấy -> throw error
    if (!user) {
      throw new Error('Email hoặc mật khẩu không đúng!');
    }

    // Loại bỏ password trước khi trả về (bảo mật)
    const { password, ...userProfile } = user;

    // Lưu user vào localStorage để giữ trạng thái login
    localStorage.setItem('currentUser', JSON.stringify(userProfile));

    console.log('✅ Login thành công:', userProfile.email);
    return userProfile;
  } catch (error: any) {
    console.error('❌ Login failed:', error);
    throw error;
  }
};

/**
 * REGISTER - Đăng ký tài khoản mới
 * 
 * Flow:
 * 1. Kiểm tra email đã tồn tại chưa
 * 2. Nếu chưa -> tạo user mới qua POST /users
 * 3. Lưu user vào localStorage
 * 4. Trả về user profile
 */
export const register = async (data: RegisterRequest): Promise<UserProfile> => {
  try {
    // Bước 1: Kiểm tra email đã tồn tại chưa
    const response = await api.get<User[]>('/user');
    const users = response.data;

    const existingUser = users.find((u) => u.email === data.email);
    if (existingUser) {
      throw new Error('Email này đã được đăng ký!');
    }

    // Bước 2: Tạo user mới
    // MockAPI sẽ tự động generate: id, createdAt, avatar
    const newUserResponse = await api.post<User>('/user', {
      email: data.email,
      password: data.password,
      name: data.name,
    });

    const newUser = newUserResponse.data;

    // Loại bỏ password
    const { password, ...userProfile } = newUser;

    // Bước 3: Lưu vào localStorage (tự động login sau khi đăng ký)
    localStorage.setItem('currentUser', JSON.stringify(userProfile));

    console.log('✅ Đăng ký thành công:', userProfile.email);
    return userProfile;
  } catch (error: any) {
    console.error('❌ Register failed:', error);
    throw error;
  }
};

/**
 * LOGOUT - Đăng xuất
 * 
 * Đơn giản chỉ cần xóa user khỏi localStorage
 */
export const logout = (): void => {
  localStorage.removeItem('currentUser');
  console.log('✅ Đã đăng xuất');
};

/**
 * GET CURRENT USER - Lấy thông tin user hiện tại từ localStorage
 * 
 * Return:
 * - UserProfile nếu đã login
 * - null nếu chưa login
 */
export const getCurrentUser = (): UserProfile | null => {
  const userStr = localStorage.getItem('currentUser');
  
  if (!userStr) {
    return null;
  }

  try {
    return JSON.parse(userStr) as UserProfile;
  } catch (error) {
    console.error('❌ Error parsing user data:', error);
    return null;
  }
};

/**
 * CHECK IF USER IS AUTHENTICATED
 * Kiểm tra user đã login chưa
 */
export const isAuthenticated = (): boolean => {
  return getCurrentUser() !== null;
};
