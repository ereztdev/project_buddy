// src/screens/Dashboard.tsx
import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, Pressable } from 'react-native';

const Dashboard: React.FC = () => {
  const [pressed, setPressed] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <Pressable
        onPressIn={() => setPressed(true)}
        onPressOut={() => setPressed(false)}
        style={({ pressed: isPressed }) => [
          styles.button,
          isPressed && styles.buttonActive,
        ]}
      >
        <Text style={styles.label}>
          {pressed ? 'RELEASE' : 'TAP'}
        </Text>
      </Pressable>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fafafa',
  },
  button: {
    width: 150,
    height: 150,
    borderRadius: 75, // makes it round
    backgroundColor: '#1976D2', // blue
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6, // Android shadow
    shadowColor: '#000', // iOS shadow
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  buttonActive: {
    backgroundColor: '#0D47A1', // darker when pressed
    transform: [{ scale: 0.95 }],
  },
  label: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
});

export default Dashboard;
