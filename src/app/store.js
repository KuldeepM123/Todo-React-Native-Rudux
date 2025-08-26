import { configureStore } from '@reduxjs/toolkit';
import todSlice from './TodoSlice';

export default store = configureStore({
  reducer: {
    todo: todSlice,
  },
});
