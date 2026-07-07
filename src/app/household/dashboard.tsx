import { router } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { PrimaryButton } from "@/components/primary-button";
import { ScreenContainer } from "@/components/screen-container";
import { Colors, Spacing } from "@/constants/theme";
import { getHouseholdForCurrentUser } from "@/services/households";
import { Household } from "@/types/household";

export default function HouseholdDashboardScreen() {
  const [household, setHousehold] = useState<Household | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadHousehold() {
      const currentHousehold = await getHouseholdForCurrentUser();
      if (!currentHousehold) {
        router.replace("/household" as never);
        return;
      }

      setHousehold(currentHousehold);
      setLoading(false);
    }

    loadHousehold();
  }, []);

  return (
    <ScreenContainer centered>
      <View style={styles.card}>
        <Text style={styles.title}>Household dashboard</Text>
        {loading ? (
          <Text style={styles.subtitle}>Loading your household...</Text>
        ) : household ? (
          <>
            <Text style={styles.subtitle}>
              {household.emoji ? `${household.emoji} ` : ""}
              {household.name}
            </Text>
            <Text style={styles.code}>
              Invite code: {household.invite_code}
            </Text>
          </>
        ) : null}
        <PrimaryButton
          label="Back to setup"
          onPress={() => router.back()}
          variant="secondary"
        />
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
    width: "100%",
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
  code: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2563EB",
  },
});
