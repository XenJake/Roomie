import { Link, router } from "expo-router";
import { useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";

import { AuthInput } from "@/components/auth-input";
import { PrimaryButton } from "@/components/primary-button";
import { ScreenContainer } from "@/components/screen-container";
import { Colors, Spacing } from "@/constants/theme";
import { signUpWithEmail } from "@/services/auth";

export default function CreateAccountScreen() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleCreateAccount() {
    if (!fullName.trim() || !email.trim() || !password || !confirmPassword) {
      Alert.alert("Missing details", "Please complete every field.");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert(
        "Passwords do not match",
        "Please make sure both password fields match.",
      );
      return;
    }

    setLoading(true);
    const result = await signUpWithEmail(
      email.trim(),
      password,
      fullName.trim(),
    );
    setLoading(false);

    if (!result.success) {
      Alert.alert("Account creation failed", result.message);
      return;
    }

    router.replace("/household" as never);
  }

  return (
    <ScreenContainer centered>
      <View style={styles.card}>
        <View style={styles.header}>
          <Text style={styles.title}>Create your account</Text>
          <Text style={styles.subtitle}>
            Set up your household in a few quick steps.
          </Text>
        </View>

        <AuthInput
          label="Full name"
          value={fullName}
          onChangeText={setFullName}
        />
        <AuthInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
        <AuthInput
          label="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        <AuthInput
          label="Confirm password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
        />

        <PrimaryButton
          label={loading ? "Creating account..." : "Create account"}
          onPress={handleCreateAccount}
          style={loading ? styles.disabledButton : undefined}
        />

        <View style={styles.footerRow}>
          <Text style={styles.footerText}>Already joined?</Text>
          <Link href="/auth/login" asChild>
            <Text style={styles.link}>Log in</Text>
          </Link>
        </View>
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
  },
  disabledButton: {
    opacity: 0.7,
  },
  footerRow: {
    flexDirection: "row",
    gap: Spacing.one,
    alignItems: "center",
    justifyContent: "center",
  },
  footerText: {
    color: Colors.light.textSecondary,
  },
});
