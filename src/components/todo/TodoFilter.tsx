import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { setFilter, deleteCompletedTodosAsync } from '../../store/slices/todo.Slice';
import type { TodoFilter as FilterType } from '../../types/todo.type';

/**
 * TODO FILTER COMPONENT
 * Hiển thị:
 * - Các nút filter (All, Active, Completed)
 * - Thống kê todos
 * - Nút xóa completed todos
 */

const TodoFilter = () => {
  const dispatch = useAppDispatch();
  const { todos, filter } = useAppSelector((state) => state.todo);
  const { user } = useAppSelector((state) => state.auth);

  /**
   * Thống kê
   */
  const totalTodos = todos.length;
  const activeTodos = todos.filter((todo) => !todo.completed).length;
  const completedTodos = todos.filter((todo) => todo.completed).length;

  /**
   * Thay đổi filter
   */
  const handleFilterChange = (newFilter: FilterType) => {
    dispatch(setFilter(newFilter));
  };

  /**
   * Xóa tất cả completed todos
   */
  const handleDeleteCompleted = () => {
    if (!user) return;

    if (completedTodos === 0) {
      alert('Không có todo nào đã hoàn thành!');
      return;
    }

    if (window.confirm(`Xóa ${completedTodos} todo đã hoàn thành?`)) {
      dispatch(deleteCompletedTodosAsync(user.id));
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center p-4 bg-blue-50 rounded-lg">
          <div className="text-3xl font-bold text-blue-600">{totalTodos}</div>
          <div className="text-sm text-gray-600 mt-1">Tổng số</div>
        </div>
        <div className="text-center p-4 bg-yellow-50 rounded-lg">
          <div className="text-3xl font-bold text-yellow-600">{activeTodos}</div>
          <div className="text-sm text-gray-600 mt-1">Đang làm</div>
        </div>
        <div className="text-center p-4 bg-green-50 rounded-lg">
          <div className="text-3xl font-bold text-green-600">{completedTodos}</div>
          <div className="text-sm text-gray-600 mt-1">Hoàn thành</div>
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-2 mb-4">
        <button
          onClick={() => handleFilterChange('all')}
          className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
            filter === 'all'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          📋 Tất cả
        </button>
        <button
          onClick={() => handleFilterChange('active')}
          className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
            filter === 'active'
              ? 'bg-yellow-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          ⏳ Đang làm
        </button>
        <button
          onClick={() => handleFilterChange('completed')}
          className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
            filter === 'completed'
              ? 'bg-green-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          ✅ Hoàn thành
        </button>
      </div>

      {/* Delete Completed Button */}
      {completedTodos > 0 && (
        <button
          onClick={handleDeleteCompleted}
          className="w-full py-2 bg-red-50 text-red-600 rounded-lg font-semibold hover:bg-red-100 transition-colors border border-red-200"
        >
          🗑️ Xóa {completedTodos} todo đã hoàn thành
        </button>
      )}
    </div>
  );
};

export default TodoFilter;
