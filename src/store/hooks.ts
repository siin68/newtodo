import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from './index';

/**
 * TYPED REDUX HOOKS
 * 
 * Thay vì dùng useDispatch và useSelector thông thường,
 * ta sẽ dùng các hooks này để có type-safe và autocomplete tốt hơn
 */

/**
 * useAppDispatch
 * Dùng thay cho useDispatch()
 * 
 * Ví dụ:
 * const dispatch = useAppDispatch();
 * dispatch(loginAsync(credentials));
 */
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();

/**
 * useAppSelector
 * Dùng thay cho useSelector()
 * 
 * Ví dụ:
 * const user = useAppSelector((state) => state.auth.user);
 * const todos = useAppSelector((state) => state.todo.todos);
 */
export const useAppSelector = useSelector.withTypes<RootState>();
