import { MaterialCommunityIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";

import { AuthInput } from "@/components/auth-input";
import { PrimaryButton } from "@/components/primary-button";
import { ScreenContainer } from "@/components/screen-container";
import { Colors, Spacing } from "@/constants/theme";
import {
    createHousehold,
    getHouseholdForCurrentUser,
    joinHousehold,
} from "@/services/households";

export default function HouseholdIndexScreen() {
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [joining, setJoining] = useState(false);
  const [householdName, setHouseholdName] = useState("");
  const [emoji, setEmoji] = useState("");
  const [inviteCode, setInviteCode] = useState("");

  useEffect(() => {
    async function loadHousehold() {
      const household = await getHouseholdForCurrentUser();
      if (household) {
        router.replace("/household/dashboard" as never);
        return;
      }

      setLoading(false);
    }

    loadHousehold();
  }, []);

  async function handleCreateHousehold() {
    if (!householdName.trim()) {
      Alert.alert(
        "Household name needed",
        "Please enter a name for your household.",
      );
      return;
    }

    setCreating(true);
    const result = await createHousehold(
      householdName.trim(),
      emoji.trim() || null,
    );
    setCreating(false);

    if (!result.success) {
      Alert.alert("Couldn't create household", result.message);
      return;
    }

    router.replace("/household/dashboard" as never);
  }

  async function handleJoinHousehold() {
    if (!inviteCode.trim()) {
      Alert.alert(
        "Invite code needed",
        "Please enter the 6-character invite code.",
      );
      return;
    }

    setJoining(true);
    const result = await joinHousehold(inviteCode.trim().toUpperCase());
    setJoining(false);

    if (!result.success) {
      Alert.alert("Couldn't join household", result.message);
      return;
    }

    router.replace("/household/dashboard" as never);
  }

  if (loading) {
    return (
      <ScreenContainer centered>
        <View style={styles.card}>
          <Text style={styles.title}>Checking your household</Text>
          <Text style={styles.subtitle}>
            We’re looking for an existing household for your account.
          </Text>
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer contentStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Create or join a household</Text>
        <Text style={styles.subtitle}>
          Set up your shared space and invite the people you live with.
        </Text>
      </View>

      <View style={styles.grid}>
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <MaterialCommunityIcons
              name="home-plus"
              size={22}
              color="#2563EB"
            />
            <Text style={styles.cardTitle}>Create household</Text>
          </View>
          <AuthInput
            label="Household name"
            value={householdName}
            onChangeText={setHouseholdName}
            placeholder="The Bungalow"
          />
          <AuthInput
            label="House emoji (optional)"
            value={emoji}
            onChangeText={setEmoji}
            placeholder="🏠"
          />
          <PrimaryButton
            label={creating ? "Creating..." : "Create household"}
            onPress={handleCreateHousehold}
            disabled={creating}
          />
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <MaterialCommunityIcons
              name="account-group"
              size={22}
              color="#2563EB"
            />
            <Text style={styles.cardTitle}>Join household</Text>
          </View>
          <AuthInput
            label="Invite code"
            value={inviteCode}
            onChangeText={setInviteCode}
            placeholder="ABC123"
            autoCapitalize="characters"
          />
          <PrimaryButton
            label={joining ? "Joining..." : "Join household"}
            onPress={handleJoinHousehold}
            variant="secondary"
            disabled={joining}
          />
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    justifyContent: "center",
    gap: Spacing.four,
  },
  header: {
    gap: Spacing.one,
    marginBottom: Spacing.one,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: Colors.light.text,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.light.textSecondary,
    lineHeight: 22,
  },
  grid: {
    gap: Spacing.three,
  },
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
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.one,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.light.text,
  },
});
