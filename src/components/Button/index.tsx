import { Text, TouchableOpacity, TouchableOpacityProps } from "react-native";
import { styles } from "./styles";

type Props = TouchableOpacityProps & {
  variant: "primary" | "secondary";
  title: string;
  isSelected: boolean;
};

export function Button({
  title,
  isSelected,
  variant = "primary",
  ...rest
}: Props) {
  return (
    <TouchableOpacity
      style={[
        styles.container,
        isSelected &&
          (variant === "primary"
            ? styles.buttonPrimary
            : styles.buttonSecondary),
      ]}
      {...rest}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}
