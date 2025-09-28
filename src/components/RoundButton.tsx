// src/components/RoundButton.tsx
import React from "react";
import { Pressable, Text, StyleSheet } from "react-native";

type RoundButtonProps = {
  active: boolean;
  onPress: () => void;
  labelOn: string;
  labelOff: string;
};

const RoundButton: React.FC<RoundButtonProps> = ({ active, onPress, labelOn, labelOff }) => {
  return (
    <Pressable
      style={[
        styles.button,
        { backgroundColor: active ? "green" : "red" },
      ]}
      onPress={onPress}
    >
      <Text style={styles.text}>{active ? labelOn : labelOff}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    width: 200,
    height: 200,
    borderRadius: 100,
    alignItems: "center",
    justifyContent: "center",
    elevation: 3, // Android shadow
  },
  text: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default RoundButton;
