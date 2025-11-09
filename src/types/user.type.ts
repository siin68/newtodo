// User Types & Interfaces

export interface User {
  id: number;
  email: string;
  password: string;
  name: string;
  avatar: string;
  createdAt: string;
}

// Loại bỏ password khi hiển thị user info
export interface UserProfile {
  id: number;
  email: string;
  name: string;
  avatar: string;
  createdAt: string;
}

// Request payload cho login
export interface LoginRequest {
  email: string;
  password: string;
}

// Request payload cho register
export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
}

// Response từ API sau khi login/register thành công
export interface AuthResponse {
  user: UserProfile;
  token?: string; // MockAPI không có token thật, nhưng để đây cho mở rộng sau
}
