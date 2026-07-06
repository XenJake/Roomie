import { MaterialCommunityIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";

import { ScreenContainer } from "@/components/screen-container";
import { Colors, Spacing } from "@/constants/theme";

export default function SplashScreen() {
  useEffect(() => {
  console.log("Splash mounted");

  const timer = setTimeout(() => {
    console.log("Navigating...");
    router.replace("/welcome");
  }, 1800);

  return () => clearTimeout(timer);
}, []);

  return (
    <ScreenContainer centered>
      <View style={styles.card}>
        <View style={styles.logoWrap}>
          <MaterialCommunityIcons name="home-group" size={44} color="#2563EB" />
        </View>
        <Text style={styles.title}>Roomie</Text>
        <Text style={styles.tagline}>Everything roommates need. One app.</Text>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: Spacing.five,
    paddingVertical: Spacing.five,
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    shadowColor: "#0f172a",
    shadowOpacity: 0.08,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 12 },
    elevation: 4,
  },
  logoWrap: {
    width: 92,
    height: 92,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#EFF6FF",
    marginBottom: Spacing.three,
  },
  title: {
    fontSize: 34,
    fontWeight: "700",
    color: Colors.light.text,
    marginBottom: Spacing.one,
  },
  tagline: {
    fontSize: 16,
    color: Colors.light.textSecondary,
    textAlign: "center",
  },
});
