import { configureStore } from '@reduxjs/toolkit';
import todoReducer from '../slices/TodoSlice';
import MockiReducer from '../slices/MockiSlice';
import { todoApi } from '../services/todoApi';
export default store = configureStore({
  reducer: {
    todo: todoReducer,
    mocki: MockiReducer,
    [todoApi.reducerPath]: todoApi.reducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(todoApi.middleware),
});
