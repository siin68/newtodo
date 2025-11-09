import { useAppDispatch } from '../../store/hooks';
import { toggleTodoAsync, deleteTodoAsync } from '../../store/slices/todo.Slice';
import type { Todo } from '../../types/todo.type';

/**
 * TODO ITEM COMPONENT
 * Hiển thị một todo item với:
 * - Checkbox để toggle completed
 * - Title và description
 * - Priority badge
 * - Delete button
 */

interface TodoItemProps {
  todo: Todo;
}

const TodoItem = ({ todo }: TodoItemProps) => {
  const dispatch = useAppDispatch();

  /**
   * Toggle completed status
   */
  const handleToggle = () => {
    dispatch(toggleTodoAsync({ id: todo.id, completed: !todo.completed }));
  };

  /**
   * Xóa todo
   */
  const handleDelete = () => {
    if (window.confirm('Bạn có chắc muốn xóa todo này?')) {
      dispatch(deleteTodoAsync(todo.id));
    }
  };

  /**
   * Lấy màu cho priority badge
   */
  const getPriorityColor = () => {
    switch (todo.priority) {
      case 'high':
        return 'bg-red-100 text-red-700 border-red-300';
      case 'medium':
        return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'low':
        return 'bg-green-100 text-green-700 border-green-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  /**
   * Format date
   */
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN');
  };

  return (
    <div
      className={`bg-white rounded-lg shadow-md p-4 border-l-4 transition-all hover:shadow-lg ${
        todo.completed ? 'border-green-500 opacity-75' : 'border-blue-500'
      }`}
    >
      <div className="flex items-start gap-4">
        {/* Checkbox */}
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={handleToggle}
          className="w-5 h-5 mt-1 cursor-pointer accent-blue-600"
        />

        {/* Content */}
        <div className="flex-1">
          {/* Title */}
          <h3
            className={`text-lg font-semibold ${
              todo.completed ? 'line-through text-gray-500' : 'text-gray-800'
            }`}
          >
            {todo.title}
          </h3>

          {/* Description */}
          {todo.description && (
            <p className="text-gray-600 text-sm mt-1">{todo.description}</p>
          )}

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-2 mt-3">
            {/* Priority Badge */}
            <span
              className={`px-2 py-1 text-xs font-semibold rounded-full border ${getPriorityColor()}`}
            >
              {todo.priority.toUpperCase()}
            </span>

            {/* Category */}
            {todo.category && (
              <span className="px-2 py-1 text-xs bg-purple-100 text-purple-700 rounded-full">
                {todo.category}
              </span>
            )}

            {/* Due Date */}
            {todo.dueDate && (
              <span className="text-xs text-gray-500">
                📅 {formatDate(todo.dueDate)}
              </span>
            )}
          </div>

          {/* Tags */}
          {todo.tags && (
            <div className="flex flex-wrap gap-1 mt-2">
              {todo.tags.split(',').map((tag, index) => (
                <span
                  key={index}
                  className="px-2 py-0.5 text-xs bg-gray-100 text-gray-600 rounded"
                >
                  #{tag.trim()}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Delete Button */}
        <button
          onClick={handleDelete}
          className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition-colors"
          title="Xóa todo"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
