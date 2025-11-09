import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import todoReducer from './slices/todo.Slice';

/**
 * REDUX STORE CONFIGURATION
 * 
 * Kết hợp tất cả reducers từ các slices
 * Redux Toolkit tự động setup:
 * - Redux DevTools
 * - Redux Thunk middleware
 * - Immutability check
 * - Serializability check
 */

export const store = configureStore({
  reducer: {
    auth: authReducer,  // state.auth
    todo: todoReducer,  // state.todo
  },
  // Có thể thêm middleware tùy chỉnh nếu cần
  // middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(logger),
});

/**
 * TYPES
 * Export các types để dùng trong hooks và components
 */

// RootState: Type của toàn bộ state trong store
// Dùng trong useSelector
export type RootState = ReturnType<typeof store.getState>;

// AppDispatch: Type của dispatch function
// Dùng trong useDispatch, hỗ trợ async thunks
export type AppDispatch = typeof store.dispatch;

/**
 * CÁCH SỬ DỤNG:
 * 
 * 1. Wrap app với Provider trong main.tsx:
 *    <Provider store={store}>
 *      <App />
 *    </Provider>
 * 
 * 2. Sử dụng trong components:
 *    const dispatch = useAppDispatch();
 *    const user = useAppSelector((state) => state.auth.user);
 *    const todos = useAppSelector((state) => state.todo.todos);
 * 
 * 3. Dispatch actions:
 *    dispatch(loginAsync(credentials));
 *    dispatch(fetchTodosByUserId(userId));
 */
