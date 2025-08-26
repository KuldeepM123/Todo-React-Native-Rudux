import AsyncStorage from '@react-native-async-storage/async-storage';

const saveToStorage = async todos => {
  try {
    await AsyncStorage.setItem('todos', JSON.stringify(todos));
  } catch (error) {
    console.error('Error saving todos to storage:', error);
  }
};

const loadFromStorege = async todos => {
  try {
    const data = await AsyncStorage.getItem('todos');
  } catch (error) {
    console.error('Error loading todos from storage:', error);
  }
};

export { saveToStorage, loadFromStorege };
