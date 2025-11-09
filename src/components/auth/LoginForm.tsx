import { useState, type FormEvent, } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { loginAsync, clearError } from '../../store/slices/authSlice';

/**
 * LOGIN FORM COMPONENT
 * Form đăng nhập với:
 * - Email input
 * - Password input
 * - Submit button
 * - Error display
 * - Loading state
 */

interface LoginFormProps {
  onSwitchToRegister?: () => void; // Callback để chuyển sang form đăng ký
}

const LoginForm = ({ onSwitchToRegister }: LoginFormProps) => {
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector((state) => state.auth);

  // Local state cho form
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  /**
   * Xử lý submit form
   */
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    // Clear error trước khi submit
    dispatch(clearError());

    // Validate
    if (!email || !password) {
      alert('Vui lòng nhập đầy đủ thông tin!');
      return;
    }

    // Dispatch login action
    await dispatch(loginAsync({ email, password }));
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-white rounded-lg shadow-xl p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">Đăng nhập</h2>
          <p className="text-gray-600 mt-2">Chào mừng bạn trở lại!</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-600 text-sm">❌ {error}</p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email Input */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="example@email.com"
              required
            />
          </div>

          {/* Password Input */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
              Mật khẩu
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="••••••••"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
          </button>
        </form>

        {/* Switch to Register */}
        {onSwitchToRegister && (
          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Chưa có tài khoản?{' '}
              <button
                onClick={onSwitchToRegister}
                className="text-blue-600 font-semibold hover:underline"
              >
                Đăng ký ngay
              </button>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoginForm;
