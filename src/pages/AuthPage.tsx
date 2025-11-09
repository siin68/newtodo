import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';
import LoginForm from '../components/auth/LoginForm';
import RegisterForm from '../components/auth/RegisterForm';
import Layout from '../components/layout/Layout';

/**
 * AUTH PAGE
 * Trang đăng nhập/đăng ký
 * - Toggle giữa LoginForm và RegisterForm
 * - Redirect về /todos nếu đã login
 */

const AuthPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const [isLogin, setIsLogin] = useState(true);

  /**
   * Redirect nếu đã login
   */
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/todos');
    }
  }, [isAuthenticated, navigate]);

  return (
    <Layout showHeader={false}>
      <div className="min-h-[80vh] flex items-center justify-center">
        <div className="w-full">
          {/* Logo/Title */}
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">✅</div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Todo App</h1>
            <p className="text-gray-600">Quản lý công việc hiệu quả với Redux Toolkit</p>
          </div>

          {/* Toggle between Login and Register */}
          {isLogin ? (
            <LoginForm onSwitchToRegister={() => setIsLogin(false)} />
          ) : (
            <RegisterForm onSwitchToLogin={() => setIsLogin(true)} />
          )}
        </div>
      </div>
    </Layout>
  );
};

export default AuthPage;
