import React from "react";
import {
    StyleSheet,
    Text,
    TouchableOpacity,
} from "react-native";

export type DestinationProps = {
  title: string;
  subtitle: string;
  onPress?: () => void;
};

export default function Destination({
  title,
  subtitle,
  onPress,
}: DestinationProps) {

  return (
    <TouchableOpacity
      style={styles.box}
      onPress={onPress}
    >
      <Text style={styles.title}>
        {title}
      </Text>

      <Text style={styles.subtitle}>
        {subtitle}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 10,
  },

  title: {
    fontSize: 20,
    fontWeight: "bold",
  },

  subtitle: {
    fontSize: 16,
    marginTop: 5,
  },
});