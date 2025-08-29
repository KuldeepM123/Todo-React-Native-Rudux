// import React, { useEffect } from 'react';
// import {
//   View,
//   Text,
//   FlatList,
//   ActivityIndicator,
//   TouchableOpacity,
// } from 'react-native';
// import { useDispatch, useSelector } from 'react-redux';
// import { MockiTodos } from '../slices/MockiSlice';

// const MockiTodo = () => {
//   const dispatch = useDispatch();
//   const { todos, status, error } = useSelector(state => state.mocki);
//   const data = useSelector(state => state.mocki);
//   console.log(JSON.stringify(data));

//   // useEffect(() => {
//   //   dispatch(MockiTodos());
//   // }, [dispatch]);

//   if (status === 'loading') return <ActivityIndicator />;
//   if (status === 'failed') return <Text>Error: {error}</Text>;

//   return (
//     <View>
//       <TouchableOpacity onPress={() => dispatch(MockiTodos())}>
//         <Text>Get All Todos</Text>
//       </TouchableOpacity>
//       <FlatList
//         data={todos}
//         keyExtractor={item => item.id.toString()}
//         renderItem={({ item }) => (
//           <View>
//             <Text>{item.title}</Text>
//           </View>
//         )}
//       />
//     </View>
//   );
// };

// export default MockiTodo;

import React from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { MockiTodos } from '../slices/MockiSlice';

const MockiTodo = () => {
  const dispatch = useDispatch();
  const { todos, status, error } = useSelector(state => state.mocki);

  // Loading state
  if (status === 'loading') {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="blue" />
        <Text>Loading todos...</Text>
      </View>
    );
  }

  // Error state
  if (status === 'failed') {
    return (
      <View style={styles.center}>
        <Text style={{ color: 'red' }}>Error: {error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Button to fetch todos */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => dispatch(MockiTodos())}
      >
        <Text style={styles.buttonText}>Get All Todos</Text>
      </TouchableOpacity>

      {/* Show list only if todos available */}
      {todos.length > 0 ? (
        <FlatList
          data={todos}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.todoItem}>
              <Text style={styles.todoTitle}>{item.title}</Text>
            </View>
          )}
        />
      ) : (
        <Text style={styles.centerText}>
          No todos yet. Click button above 👆
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 50,
  },
  button: {
    backgroundColor: 'blue',
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  todoItem: {
    padding: 12,
    marginBottom: 8,
    backgroundColor: '#f1f1f1',
    borderRadius: 6,
  },
  todoTitle: {
    fontSize: 15,
    color: '#333',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerText: {
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
    color: '#777',
  },
});

export default MockiTodo;
