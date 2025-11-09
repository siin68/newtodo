import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { logout } from '../../store/slices/authSlice';
import { clearTodos } from '../../store/slices/todo.Slice';

/**
 * HEADER COMPONENT
 * Hiển thị:
 * - Logo/Title
 * - Thông tin user (name, avatar)
 * - Nút logout
 */

const Header = () => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);

  /**
   * Xử lý logout
   * - Clear auth state
   * - Clear todos state
   */
  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearTodos());
  };

  return (
    <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo/Title */}
          <div className="flex items-center gap-3">
            <div className="text-3xl">✅</div>
            <h1 className="text-2xl font-bold">Todo App</h1>
          </div>

          {/* User Info */}
          {user && (
            <div className="flex items-center gap-4">
              {/* Avatar */}
              <div className="flex items-center gap-3">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-10 h-10 rounded-full border-2 border-white shadow-md"
                />
                <div className="hidden md:block">
                  <p className="font-semibold">{user.name}</p>
                  <p className="text-sm text-blue-100">{user.email}</p>
                </div>
              </div>

              {/* Logout Button */}
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors shadow-md"
              >
                Đăng xuất
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
