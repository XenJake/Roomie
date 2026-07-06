import { MaterialCommunityIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

import { PrimaryButton } from "@/components/primary-button";
import { ScreenContainer } from "@/components/screen-container";
import { Colors, Spacing } from "@/constants/theme";

export default function WelcomeScreen() {
  return (
    <ScreenContainer contentStyle={styles.content}>
      <View style={styles.heroCard}>
        <View style={styles.illustrationWrap}>
          <MaterialCommunityIcons name="home-city" size={72} color="#2563EB" />
        </View>
        <Text style={styles.title}>Welcome to Roomie</Text>
        <Text style={styles.subtitle}>
          Split expenses, organize chores, manage groceries, and keep your
          household running smoothly.
        </Text>
      </View>

      <View style={styles.actions}>
        <PrimaryButton
          label="Get Started"
          onPress={() => router.push("/auth/create-account" as never)}
        />
        <PrimaryButton
          label="I already have an account"
          variant="secondary"
          onPress={() => router.push("/auth/login" as never)}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    justifyContent: "space-between",
  },
  heroCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    paddingHorizontal: Spacing.five,
    paddingVertical: Spacing.five,
    alignItems: "center",
    shadowColor: "#0f172a",
    shadowOpacity: 0.08,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 12 },
    elevation: 4,
  },
  illustrationWrap: {
    width: 132,
    height: 132,
    borderRadius: 40,
    backgroundColor: "#EFF6FF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.four,
  },
  title: {
    fontSize: 30,
    fontWeight: "700",
    color: Colors.light.text,
    textAlign: "center",
    marginBottom: Spacing.two,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
    color: Colors.light.textSecondary,
    textAlign: "center",
  },
  actions: {
    gap: Spacing.two,
    marginTop: Spacing.five,
  },
});
