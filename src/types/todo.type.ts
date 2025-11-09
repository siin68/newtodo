// Todo Types & Interfaces

// Enum cho Priority
// Thay vì enum
export type TodoPriority = 'low' | 'medium' | 'high';
export type TodoFilter = 'all' | 'active' | 'completed';

// Interface chính cho Todo
export interface Todo {
  id: number;
  userId: number;
  title: string;
  description: string;
  completed: boolean;
  priority: TodoPriority;
  category: string;
  tags: string; // Cách nhau bởi dấu phẩy: "urgent,important"
  dueDate: string; // ISO date string
  createdAt: string;
  updatedAt: string;
}

// Request payload khi tạo todo mới
export interface CreateTodoRequest {
  userId: number;
  title: string;
  description?: string;
  completed?: boolean;
  priority?: TodoPriority;
  category?: string;
  tags?: string;
  dueDate?: string;
}

// Request payload khi update todo
export interface UpdateTodoRequest {
  title?: string;
  description?: string;
  completed?: boolean;
  priority?: TodoPriority;
  category?: string;
  tags?: string;
  dueDate?: string;
  updatedAt?: string;
}

// State cho Todo trong Redux
export interface TodoState {
  todos: Todo[];
  loading: boolean;
  error: string | null;
  filter: TodoFilter;
}
