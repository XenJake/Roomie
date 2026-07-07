import { Link, router } from "expo-router";
import { useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";

import { AuthInput } from "@/components/auth-input";
import { PrimaryButton } from "@/components/primary-button";
import { ScreenContainer } from "@/components/screen-container";
import { Colors, Spacing } from "@/constants/theme";
import { resetPassword } from "@/services/auth";

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleReset() {
    if (!email.trim()) {
      Alert.alert(
        "Missing email",
        "Please enter the email address you used to sign up.",
      );
      return;
    }

    setLoading(true);
    const result = await resetPassword(email.trim());
    setLoading(false);

    if (!result.success) {
      Alert.alert("Reset failed", result.message);
      return;
    }

    Alert.alert(
      "Check your inbox",
      "If that email exists in our system, a reset link has been sent.",
    );
    router.back();
  }

  return (
    <ScreenContainer centered>
      <View style={styles.card}>
        <View style={styles.header}>
          <Text style={styles.title}>Reset your password</Text>
          <Text style={styles.subtitle}>
            We’ll send a secure link to your inbox.
          </Text>
        </View>

        <AuthInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        <PrimaryButton
          label={loading ? "Sending..." : "Send reset email"}
          onPress={handleReset}
          style={loading ? styles.disabledButton : undefined}
        />

        <Link href="/auth/login" asChild>
          <Text style={styles.link}>Back to login</Text>
        </Link>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    paddingHorizontal: Spacing.five,
    paddingVertical: Spacing.five,
    shadowColor: "#0f172a",
    shadowOpacity: 0.08,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 12 },
    elevation: 4,
    gap: Spacing.three,
  },
  header: {
    gap: Spacing.one,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.light.text,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.light.textSecondary,
    lineHeight: 22,
  },
  link: {
    color: "#2563EB",
    fontWeight: "600",
    textAlign: "center",
  },
  disabledButton: {
    opacity: 0.7,
  },
});
