import { ReactNode } from "react";
import {
    StyleProp,
    StyleSheet,
    Text,
    TextInput,
    TextInputProps,
    View,
    ViewStyle,
} from "react-native";

import { Colors, Spacing } from "@/constants/theme";

type AuthInputProps = TextInputProps & {
  label: string;
  containerStyle?: StyleProp<ViewStyle>;
  rightElement?: ReactNode;
};

export function AuthInput({
  label,
  containerStyle,
  rightElement,
  style,
  ...props
}: AuthInputProps) {
  return (
    <View style={[styles.container, containerStyle]}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputWrap}>
        <TextInput
          placeholderTextColor="#94A3B8"
          style={[styles.input, style]}
          autoCapitalize="none"
          autoCorrect={false}
          {...props}
        />
        {rightElement}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.one,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.light.textSecondary,
    marginLeft: 2,
  },
  inputWrap: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: Spacing.three,
    minHeight: 52,
  },
  input: {
    flex: 1,
    color: Colors.light.text,
    fontSize: 16,
    paddingVertical: Spacing.two,
  },
});
