import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Link, router } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";

import { AuthInput } from "@/components/auth-input";
import { PrimaryButton } from "@/components/primary-button";
import { ScreenContainer } from "@/components/screen-container";
import { Colors, Spacing } from "@/constants/theme";
import { signInWithEmail } from "@/services/auth";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [rateLimited, setRateLimited] = useState(false);
  const [cooldownSeconds, setCooldownSeconds] = useState(0);

  useEffect(() => {
    if (!rateLimited) {
      setCooldownSeconds(0);
      return;
    }

    const start = Date.now();
    const interval = setInterval(() => {
      const remainingSeconds = Math.max(
        0,
        Math.ceil((start + 5 * 60 * 1000 - Date.now()) / 1000),
      );
      setCooldownSeconds(remainingSeconds);
      if (remainingSeconds === 0) {
        setRateLimited(false);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [rateLimited]);

  async function handleLogin() {
    if (rateLimited) {
      Alert.alert(
        "Please wait",
        "Too many sign-in attempts were made. Please wait a few minutes before trying again.",
      );
      return;
    }
    if (!email.trim() || !password.trim()) {
      Alert.alert("Missing details", "Please enter your email and password.");
      return;
    }

    setLoading(true);
    const result = await signInWithEmail(email.trim(), password);
    setLoading(false);

    if (!result.success) {
      if (result.message.includes("Too many sign-in attempts")) {
        setRateLimited(true);
      }
      Alert.alert("Login failed", result.message);
      return;
    }

    router.replace("/household" as never);
  }

  return (
    <ScreenContainer centered>
      <View style={styles.card}>
        <View style={styles.header}>
          <Text style={styles.title}>Welcome back</Text>
          <Text style={styles.subtitle}>
            Sign in to keep your household on track.
          </Text>
        </View>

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
          rightElement={
            <MaterialCommunityIcons
              name="eye-off-outline"
              size={18}
              color="#94A3B8"
            />
          }
        />

        <Link href="/auth/forgot-password" asChild>
          <Text style={styles.link}>Forgot password?</Text>
        </Link>

        <PrimaryButton
          label={
            loading
              ? "Signing in..."
              : rateLimited
                ? `Try again in ${cooldownSeconds}s`
                : "Log in"
          }
          onPress={handleLogin}
          style={loading || rateLimited ? styles.disabledButton : undefined}
          disabled={loading || rateLimited}
        />

        <View style={styles.footerRow}>
          <Text style={styles.footerText}>New here?</Text>
          <Link href="/auth/create-account" asChild>
            <Text style={styles.link}>Create account</Text>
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
