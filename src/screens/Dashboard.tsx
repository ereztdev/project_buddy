// src/screens/Dashboard.tsx
import React, { useState } from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import RoundButton from "../components/RoundButton";

const Dashboard: React.FC = () => {
  const [active, setActive] = useState(false);

  const toggle = () => {
    setActive((prev) => !prev);
  };

  return (
    <SafeAreaView style={styles.container}>
        <RoundButton
          active={active}
          onPress={toggle}
          labelOn="ON"
          labelOff="OFF"
        />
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
});

export default Dashboard;
