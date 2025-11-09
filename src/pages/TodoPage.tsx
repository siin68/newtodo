import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchTodosByUserId } from '../store/slices/todo.Slice';
import Layout from '../components/layout/Layout';
import TodoForm from '../components/todo/TodoForm';
import TodoFilter from '../components/todo/TodoFilter';
import TodoList from '../components/todo/TodoList';

/**
 * TODO PAGE
 * Trang chính hiển thị todos
 * - Kiểm tra authentication
 * - Fetch todos khi mount
 * - Hiển thị TodoForm, TodoFilter, TodoList
 */

const TodoPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);
  const { todos } = useAppSelector((state) => state.todo);

  /**
   * Redirect về login nếu chưa authenticate
   */
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  /**
   * Fetch todos khi component mount
   */
  useEffect(() => {
    if (user) {
      dispatch(fetchTodosByUserId(user.id));
    }
  }, [user, dispatch]);

  // Nếu chưa login, không render gì (sẽ redirect)
  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <Layout showHeader={true}>
      <div className="max-w-4xl mx-auto">
        {/* Welcome Message */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Xin chào, {user.name}! 👋
          </h1>
          <p className="text-gray-600">
            Bạn có <span className="font-semibold text-blue-600">{todos.length}</span> todo
          </p>
        </div>

        {/* Todo Form */}
        <TodoForm />

        {/* Todo Filter */}
        <TodoFilter />

        {/* Todo List */}
        <TodoList />
      </div>
    </Layout>
  );
};

export default TodoPage;
