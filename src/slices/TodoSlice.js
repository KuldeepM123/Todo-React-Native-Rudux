import { createSlice, nanoid, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchTodos = createAsyncThunk('todos/fetchTodos', async () => {
  const response = await fetch(
    'https://mocki.io/v1/d4867d8b-b5d5-4a48-a4ab-79131b5809b8',
  );
  const data = await response.json();
  return data;
});
export const todoSlice = createSlice({
  name: 'todo',
  initialState: [],
  reducers: {
    addTodo: (state, action) => {
      state.push({
        id: nanoid(),
        text: action.payload,
        completed: false,
      });
    },
    removeTodo: (state, action) => {
      return state.filter(todo => todo.id !== action.payload);
    },
    updateTodo: (state, action) => {
      const { id, text } = action.payload;
      const todo = state.find(t => t.id === id);
      if (todo) {
        todo.text = text;
      }
    },
    extraReducer: builder => {
      builder.addCase(fetchTodos.pending, state => {
        state.status = 'Loading';
      });
      builder.addCase(fetchTodos.fulfilled, (state, action) => {
        state.status = 'Succeeded';
        state.item = action.payload;
      });
      builder.addCase(fetchTodos.rejected, (state, action) => {
        state.status = 'Failed';
        state.error = action.error.message;
      });
    },
  },
});

export const { addTodo, removeTodo, updateTodo } = todoSlice.actions;
export default todoSlice.reducer;
