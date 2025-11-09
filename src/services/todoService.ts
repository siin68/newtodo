import type { CreateTodoRequest, Todo, UpdateTodoRequest } from '../types/todo.type';
import api from './api';

/**
 * TODO SERVICE
 * File này chứa tất cả logic CRUD cho todos
 * - GET: Lấy danh sách todos
 * - POST: Tạo todo mới
 * - PUT: Cập nhật todo
 * - DELETE: Xóa todo
 */

/**
 * GET ALL TODOS
 * Lấy tất cả todos từ API
 * 
 * Có thể filter theo userId nếu cần
 */
export const getAllTodos = async (): Promise<Todo[]> => {
  try {
    const response = await api.get<Todo[]>('/todos');
    console.log('✅ Lấy todos thành công:', response.data.length, 'items');
    return response.data;
  } catch (error) {
    console.error('❌ Error getting todos:', error);
    throw error;
  }
};

/**
 * GET TODOS BY USER ID
 * Lấy todos của một user cụ thể
 * 
 * MockAPI hỗ trợ filter bằng query params:
 * GET /todos?userId=1
 */
export const getTodosByUserId = async (userId: number): Promise<Todo[]> => {
  try {
    // Sử dụng query params để filter
    const response = await api.get<Todo[]>('/todos', {
      params: { userId },
    });
    console.log('✅ Lấy todos của user', userId, ':', response.data.length, 'items');
    return response.data;
  } catch (error) {
    console.error('❌ Error getting todos by userId:', error);
    throw error;
  }
};

/**
 * GET TODO BY ID
 * Lấy chi tiết 1 todo theo ID
 */
export const getTodoById = async (id: number): Promise<Todo> => {
  try {
    const response = await api.get<Todo>(`/todos/${id}`);
    console.log('✅ Lấy todo thành công:', response.data.title);
    return response.data;
  } catch (error) {
    console.error('❌ Error getting todo by id:', error);
    throw error;
  }
};

/**
 * CREATE TODO
 * Tạo todo mới
 * 
 * MockAPI sẽ tự động generate:
 * - id
 * - createdAt
 * - updatedAt (nếu có trong schema)
 */
export const createTodo = async (data: CreateTodoRequest): Promise<Todo> => {
  try {
    // Thêm timestamp
    const todoData = {
      ...data,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      completed: data.completed ?? false, // Default là false nếu không truyền
    };

    const response = await api.post<Todo>('/todos', todoData);
    console.log('✅ Tạo todo thành công:', response.data.title);
    return response.data;
  } catch (error) {
    console.error('❌ Error creating todo:', error);
    throw error;
  }
};

/**
 * UPDATE TODO
 * Cập nhật todo theo ID
 * 
 * MockAPI hỗ trợ partial update (chỉ update field được truyền vào)
 */
export const updateTodo = async (
  id: number,
  data: UpdateTodoRequest
): Promise<Todo> => {
  try {
    // Thêm updatedAt timestamp
    const updateData = {
      ...data,
      updatedAt: new Date().toISOString(),
    };

    const response = await api.put<Todo>(`/todos/${id}`, updateData);
    console.log('✅ Cập nhật todo thành công:', response.data.title);
    return response.data;
  } catch (error) {
    console.error('❌ Error updating todo:', error);
    throw error;
  }
};

/**
 * TOGGLE TODO COMPLETED
 * Toggle trạng thái completed của todo
 * Đây là shortcut cho việc update completed field
 */
export const toggleTodoCompleted = async (id: number, completed: boolean): Promise<Todo> => {
  try {
    const response = await api.put<Todo>(`/todos/${id}`, {
      completed,
      updatedAt: new Date().toISOString(),
    });
    console.log('✅ Toggle todo:', response.data.title, '-> completed:', completed);
    return response.data;
  } catch (error) {
    console.error('❌ Error toggling todo:', error);
    throw error;
  }
};

/**
 * DELETE TODO
 * Xóa todo theo ID
 */
export const deleteTodo = async (id: number): Promise<void> => {
  try {
    await api.delete(`/todos/${id}`);
    console.log('✅ Xóa todo thành công, id:', id);
  } catch (error) {
    console.error('❌ Error deleting todo:', error);
    throw error;
  }
};

/**
 * DELETE ALL COMPLETED TODOS
 * Xóa tất cả todos đã hoàn thành của một user
 */
export const deleteCompletedTodos = async (userId: number): Promise<void> => {
  try {
    // Lấy tất cả todos của user
    const todos = await getTodosByUserId(userId);
    
    // Filter ra những todo đã completed
    const completedTodos = todos.filter((todo) => todo.completed);

    // Xóa từng todo (MockAPI không hỗ trợ bulk delete)
    const deletePromises = completedTodos.map((todo) => deleteTodo(todo.id));
    await Promise.all(deletePromises);

    console.log('✅ Xóa', completedTodos.length, 'completed todos');
  } catch (error) {
    console.error('❌ Error deleting completed todos:', error);
    throw error;
  }
};
