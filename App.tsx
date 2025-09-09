import React from 'react';
import { Provider, useSelector, useDispatch } from 'react-redux';
import { store } from './src/store';
import { Text, View, Button, StyleSheet } from 'react-native';
import { decrement, increment } from './src/features/counterSlice';

const CounterApp: React.FC = () => {
  const count = useSelector((state: any) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Inspection360 (Expo SDK 53)</Text>
      <Text style={styles.counter}>Counter: {count}</Text>
      <View style={styles.row}>
        <Button title="-" onPress={() => dispatch(decrement())} />
        <Button title="+" onPress={() => dispatch(increment())} />
      </View>
    </View>
  );
};

const App: React.FC = () => (
  <Provider store={store}>
    <CounterApp />
  </Provider>
);

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 },
  title: { fontSize: 20, marginBottom: 12 },
  counter: { fontSize: 18, marginBottom: 12 },
  row: { flexDirection: 'row', width: 120, justifyContent: 'space-between' }
});

export default App;
