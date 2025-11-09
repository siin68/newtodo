import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import type { Todo, CreateTodoRequest, UpdateTodoRequest, TodoFilter } from '../../types/todo.type';
import * as todoService from '../../services/todoService';

/**
 * TODO SLICE
 * Quản lý state liên quan đến todos:
 * - todos: Danh sách todos
 * - filter: Bộ lọc (all, active, completed)
 * - loading: Trạng thái loading
 * - error: Lỗi nếu có
 */

// Interface cho Todo State
interface TodoState {
  todos: Todo[];
  filter: TodoFilter;
  loading: boolean;
  error: string | null;
}

// Initial state
const initialState: TodoState = {
  todos: [],
  filter: 'all',
  loading: false,
  error: null,
};

/**
 * ASYNC THUNKS - Các action bất đồng bộ
 */

/**
 * FETCH TODOS BY USER ID
 * Lấy danh sách todos của user
 */
export const fetchTodosByUserId = createAsyncThunk(
  'todo/fetchByUserId',
  async (userId: number, { rejectWithValue }) => {
    try {
      const todos = await todoService.getTodosByUserId(userId);
      return todos;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Lấy todos thất bại');
    }
  }
);

/**
 * CREATE TODO
 * Tạo todo mới
 */
export const createTodoAsync = createAsyncThunk(
  'todo/create',
  async (data: CreateTodoRequest, { rejectWithValue }) => {
    try {
      const newTodo = await todoService.createTodo(data);
      return newTodo;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Tạo todo thất bại');
    }
  }
);

/**
 * UPDATE TODO
 * Cập nhật todo
 */
export const updateTodoAsync = createAsyncThunk(
  'todo/update',
  async ({ id, data }: { id: number; data: UpdateTodoRequest }, { rejectWithValue }) => {
    try {
      const updatedTodo = await todoService.updateTodo(id, data);
      return updatedTodo;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Cập nhật todo thất bại');
    }
  }
);

/**
 * TOGGLE TODO COMPLETED
 * Toggle trạng thái completed
 */
export const toggleTodoAsync = createAsyncThunk(
  'todo/toggle',
  async ({ id, completed }: { id: number; completed: boolean }, { rejectWithValue }) => {
    try {
      const updatedTodo = await todoService.toggleTodoCompleted(id, completed);
      return updatedTodo;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Toggle todo thất bại');
    }
  }
);

/**
 * DELETE TODO
 * Xóa todo
 */
export const deleteTodoAsync = createAsyncThunk(
  'todo/delete',
  async (id: number, { rejectWithValue }) => {
    try {
      await todoService.deleteTodo(id);
      return id; // Trả về id để xóa khỏi state
    } catch (error: any) {
      return rejectWithValue(error.message || 'Xóa todo thất bại');
    }
  }
);

/**
 * DELETE COMPLETED TODOS
 * Xóa tất cả todos đã hoàn thành
 */
export const deleteCompletedTodosAsync = createAsyncThunk(
  'todo/deleteCompleted',
  async (userId: number, { rejectWithValue }) => {
    try {
      await todoService.deleteCompletedTodos(userId);
      return; // Không cần trả về gì, sẽ fetch lại todos
    } catch (error: any) {
      return rejectWithValue(error.message || 'Xóa completed todos thất bại');
    }
  }
);

/**
 * TODO SLICE
 */
const todoSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: {
    /**
     * SET FILTER
     * Thay đổi bộ lọc (all, active, completed)
     */
    setFilter: (state, action: PayloadAction<TodoFilter>) => {
      state.filter = action.payload;
    },

    /**
     * CLEAR ERROR
     * Xóa lỗi
     */
    clearError: (state) => {
      state.error = null;
    },

    /**
     * CLEAR TODOS
     * Xóa tất cả todos (khi logout)
     */
    clearTodos: (state) => {
      state.todos = [];
      state.filter = 'all';
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    /**
     * FETCH TODOS CASES
     */
    builder
      .addCase(fetchTodosByUserId.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTodosByUserId.fulfilled, (state, action: PayloadAction<Todo[]>) => {
        state.loading = false;
        state.todos = action.payload;
        state.error = null;
      })
      .addCase(fetchTodosByUserId.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

    /**
     * CREATE TODO CASES
     */
      .addCase(createTodoAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createTodoAsync.fulfilled, (state, action: PayloadAction<Todo>) => {
        state.loading = false;
        state.todos.push(action.payload); // Thêm todo mới vào cuối
        state.error = null;
      })
      .addCase(createTodoAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

    /**
     * UPDATE TODO CASES
     */
      .addCase(updateTodoAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateTodoAsync.fulfilled, (state, action: PayloadAction<Todo>) => {
        state.loading = false;
        // Tìm và thay thế todo đã update
        const index = state.todos.findIndex((todo) => todo.id === action.payload.id);
        if (index !== -1) {
          state.todos[index] = action.payload;
        }
        state.error = null;
      })
      .addCase(updateTodoAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

    /**
     * TOGGLE TODO CASES
     */
      .addCase(toggleTodoAsync.fulfilled, (state, action: PayloadAction<Todo>) => {
        // Tìm và cập nhật todo
        const index = state.todos.findIndex((todo) => todo.id === action.payload.id);
        if (index !== -1) {
          state.todos[index] = action.payload;
        }
      })

    /**
     * DELETE TODO CASES
     */
      .addCase(deleteTodoAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteTodoAsync.fulfilled, (state, action: PayloadAction<number>) => {
        state.loading = false;
        // Xóa todo khỏi state
        state.todos = state.todos.filter((todo) => todo.id !== action.payload);
        state.error = null;
      })
      .addCase(deleteTodoAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

    /**
     * DELETE COMPLETED TODOS CASES
     */
      .addCase(deleteCompletedTodosAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteCompletedTodosAsync.fulfilled, (state) => {
        state.loading = false;
        // Xóa tất cả completed todos khỏi state
        state.todos = state.todos.filter((todo) => !todo.completed);
        state.error = null;
      })
      .addCase(deleteCompletedTodosAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

// Export actions
export const { setFilter, clearError, clearTodos } = todoSlice.actions;

// Export reducer
export default todoSlice.reducer;
