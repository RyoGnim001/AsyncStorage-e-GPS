// components/ui/MyButton.tsx

import {
    StyleSheet,
    Text,
    TouchableOpacity,
    TouchableOpacityProps,
    ViewStyle,
} from "react-native";

type Props = TouchableOpacityProps & {
  title: string;
  style?: ViewStyle;
};

export default function MyButton({
  title,
  style,
  ...rest
}: Props) {
  return (
    <TouchableOpacity
      style={[styles.buttonContainer, style]}
      {...rest}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  buttonContainer: {
    backgroundColor: "#1D3D47",
    width: 45,
    height: 45,
    borderRadius: 25,

    justifyContent: "center",
    alignItems: "center",
  },

  buttonText: {
    fontSize: 30,
    fontWeight: "bold",
    color: "white",
    marginTop: -2,
  },
});