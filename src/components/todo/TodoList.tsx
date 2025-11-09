import { useAppSelector } from '../../store/hooks';
import TodoItem from './TodoItem';
import type { Todo } from '../../types/todo.type';

/**
 * TODO LIST COMPONENT
 * Hiển thị danh sách todos
 * - Filter theo trạng thái (all, active, completed)
 * - Hiển thị empty state nếu không có todos
 */

const TodoList = () => {
  const { todos, filter, loading } = useAppSelector((state) => state.todo);

  /**
   * Filter todos theo filter hiện tại
   */
  const getFilteredTodos = (): Todo[] => {
    switch (filter) {
      case 'active':
        return todos.filter((todo) => !todo.completed);
      case 'completed':
        return todos.filter((todo) => todo.completed);
      case 'all':
      default:
        return todos;
    }
  };

  const filteredTodos = getFilteredTodos();

  /**
   * Loading state
   */
  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  /**
   * Empty state
   */
  if (filteredTodos.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">📋</div>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">
          {filter === 'completed'
            ? 'Chưa có todo nào hoàn thành'
            : filter === 'active'
            ? 'Không có todo nào đang hoạt động'
            : 'Chưa có todo nào'}
        </h3>
        <p className="text-gray-500">
          {filter === 'all' && 'Hãy tạo todo đầu tiên của bạn!'}
        </p>
      </div>
    );
  }

  /**
   * Todos list
   */
  return (
    <div className="space-y-4">
      {/* Stats */}
      <div className="text-sm text-gray-600 mb-4">
        Hiển thị <span className="font-semibold">{filteredTodos.length}</span> todo
        {filter !== 'all' && (
          <span>
            {' '}(
            {filter === 'active' ? 'đang hoạt động' : 'đã hoàn thành'})
          </span>
        )}
      </div>

      {/* Todo Items */}
      {filteredTodos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
};

export default TodoList;
