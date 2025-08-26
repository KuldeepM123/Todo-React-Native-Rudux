import * as React from 'react';
import { Provider } from 'react-redux';
import store from './src/app/store';
import TodoList from './src/features/TodoList';

export default function App() {
  return (
    <Provider store={store}>
      <TodoList />
    </Provider>
  );
}
