import axios from 'axios';

/**
 * BASE API CONFIGURATION
 * File này tạo một axios instance để dùng chung cho toàn bộ app
 * Thay vì gọi axios trực tiếp, ta sẽ dùng instance này
 */

// TODO: Thay URL này bằng URL MockAPI của bạn
// Ví dụ: https://673f5e96a9bc276ec4b95e3e.mockapi.io/api/v1
const API_BASE_URL = 'https://690f64bd45e65ab24ac3ae9d.mockapi.io/todolist/v1/';

/**
 * Tạo axios instance với config mặc định
 * - baseURL: URL gốc của API
 * - timeout: Thời gian chờ tối đa (10 giây)
 * - headers: Headers mặc định cho mọi request
 */
export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000, // 10 giây
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * REQUEST INTERCEPTOR
 * Chạy trước mỗi request được gửi đi
 * Dùng để:
 * - Thêm token vào header (nếu có)
 * - Log request để debug
 * - Modify request trước khi gửi
 */
api.interceptors.request.use(
  (config) => {
    // Lấy user từ localStorage (nếu đã login)
    const userStr = localStorage.getItem('currentUser');
    
    if (userStr) {
      const user = JSON.parse(userStr);
      // Thêm userId vào header (có thể dùng để filter)
      config.headers['X-User-Id'] = user.id;
    }

    // Log request để debug (có thể tắt ở production)
    console.log('🚀 API Request:', config.method?.toUpperCase(), config.url);
    
    return config;
  },
  (error) => {
    // Xử lý lỗi trước khi request được gửi
    console.error('❌ Request Error:', error);
    return Promise.reject(error);
  }
);

/**
 * RESPONSE INTERCEPTOR
 * Chạy sau khi nhận response từ server
 * Dùng để:
 * - Xử lý response chung
 * - Xử lý lỗi chung (401, 500...)
 * - Transform data trước khi trả về component
 */
api.interceptors.response.use(
  (response) => {
    // Log response để debug
    console.log('✅ API Response:', response.status, response.config.url);
    
    // Trả về data thôi, không cần cả response object
    return response;
  },
  (error) => {
    // Xử lý các loại lỗi khác nhau
    if (error.response) {
      // Server trả về lỗi (status code 4xx, 5xx)
      console.error('❌ API Error:', error.response.status, error.response.data);
      
      // Có thể xử lý các case cụ thể
      switch (error.response.status) {
        case 401:
          // Unauthorized - có thể redirect về login
          console.error('Unauthorized! Please login again.');
          localStorage.removeItem('currentUser');
          // window.location.href = '/login'; // Uncomment nếu muốn auto redirect
          break;
        case 404:
          console.error('Resource not found!');
          break;
        case 500:
          console.error('Server error!');
          break;
      }
    } else if (error.request) {
      // Request được gửi nhưng không nhận được response
      console.error('❌ No response from server:', error.request);
    } else {
      // Lỗi khác (setup request, network...)
      console.error('❌ Error:', error.message);
    }
    
    return Promise.reject(error);
  }
);

/**
 * Export api instance để dùng trong các service khác
 * Ví dụ: api.get('/users'), api.post('/todos', data)
 */
export default api;
