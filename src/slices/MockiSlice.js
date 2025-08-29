import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export const MockiTodos = createAsyncThunk('todos/fetchTodos', async () => {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts');
  const data = await response.json();
  return data;
});

const MockiSlice = createSlice({
  name: 'mocki',
  initialState: {
    todos: [],
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(MockiTodos.pending, state => {
        state.status = 'loading';
      })
      .addCase(MockiTodos.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.todos = action.payload; // API se aayi list
      })
      .addCase(MockiTodos.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export default MockiSlice.reducer;
