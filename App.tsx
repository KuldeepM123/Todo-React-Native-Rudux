import * as React from 'react';
import { Provider } from 'react-redux';
import store from './src/app/store';
// import TodoList from './src/features/TodoList';
// import MockiTodo from './src/features/MockiTodo';
import TodoScreen from './src/features/todoQuery';

export default function App() {
  return (
    <Provider store={store}>
      {/* <TodoList /> */}
      {/* <MockiTodo /> */}
      <TodoScreen />
    </Provider>
  );
}
