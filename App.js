import { StyleSheet, View, TextInput } from 'react-native';
import Counter from './Counter';
import Profile from './Profile';
import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  const [showProfile, setShowProfile] = useState(false);

  const handleIncrement = () => {
    setCount(count + 1);
  };

  const handleDecrement = () => {
    setCount(count - 1);
  };

  const resetCounter = () => {
    setCount(0);
    setName('');
    setShowProfile(false);
  }

  const handlePassValue = () => {
    setShowProfile(true);
  };

  return (
    <View style={styles.container}>
      {showProfile && <Profile name={name} age={count} />}
      <Counter
        value={count} 
        handleDecrement={handleDecrement} 
        handleIncrement={handleIncrement} 
        resetCounter={resetCounter}
        handlePressValue={handlePassValue}
      />
      <TextInput placeholder="Enter Your Name" value={name} onChangeText={setName} style={{ borderWidth: 1, padding: 10, width: 200, marginTop: 20 }}></TextInput>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});