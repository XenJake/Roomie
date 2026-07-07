import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import { Household } from "@/types/household";

const generateInviteCode = () => {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i += 1) {
    code += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return code;
};

const getCurrentUserId = async () => {
  if (!isSupabaseConfigured || !supabase) {
    return null;
  }

  const { data } = await supabase.auth.getUser();
  return data.user?.id ?? null;
};

type HouseholdResult<T> =
  | { success: true; data: T }
  | { success: false; message: string };

export async function createHousehold(
  name: string,
  emoji: string | null,
): Promise<HouseholdResult<Household>> {
  if (!isSupabaseConfigured || !supabase) {
    return { success: false, message: "Supabase is not configured yet." };
  }

  const userId = await getCurrentUserId();
  if (!userId) {
    return {
      success: false,
      message: "You need to be signed in to create a household.",
    };
  }

  const inviteCode = generateInviteCode();

  const { data: household, error: householdError } = await supabase
    .from("households")
    .insert({
      name,
      emoji,
      invite_code: inviteCode,
      created_by: userId,
    })
    .select()
    .single();

  if (householdError || !household) {
    return {
      success: false,
      message: householdError?.message ?? "Unable to create household.",
    };
  }

  const { error: memberError } = await supabase
    .from("household_members")
    .insert({
      household_id: household.id,
      user_id: userId,
      role: "owner",
    });

  if (memberError) {
    return { success: false, message: memberError.message };
  }

  return { success: true, data: household as Household };
}

export async function joinHousehold(
  inviteCode: string,
): Promise<HouseholdResult<Household>> {
  if (!isSupabaseConfigured || !supabase) {
    return { success: false, message: "Supabase is not configured yet." };
  }

  const userId = await getCurrentUserId();
  if (!userId) {
    return {
      success: false,
      message: "You need to be signed in to join a household.",
    };
  }

  const { data: household, error: householdError } = await supabase
    .from("households")
    .select("*")
    .eq("invite_code", inviteCode)
    .maybeSingle();

  if (householdError) {
    return { success: false, message: householdError.message };
  }

  if (!household) {
    return { success: false, message: "That invite code was not found." };
  }

  const { data: existingMember, error: existingMemberError } = await supabase
    .from("household_members")
    .select("id")
    .eq("household_id", household.id)
    .eq("user_id", userId)
    .maybeSingle();

  if (existingMemberError) {
    return { success: false, message: existingMemberError.message };
  }

  if (existingMember) {
    return {
      success: false,
      message: "You are already part of this household.",
    };
  }

  const { error: memberError } = await supabase
    .from("household_members")
    .insert({
      household_id: household.id,
      user_id: userId,
      role: "member",
    });

  if (memberError) {
    return { success: false, message: memberError.message };
  }

  return { success: true, data: household as Household };
}

export async function getHouseholdForCurrentUser(): Promise<Household | null> {
  if (!isSupabaseConfigured || !supabase) {
    return null;
  }

  const userId = await getCurrentUserId();
  if (!userId) {
    return null;
  }

  const { data, error } = await supabase
    .from("household_members")
    .select(
      "household_id, households(id, name, emoji, invite_code, created_by, created_at)",
    )
    .eq("user_id", userId)
    .maybeSingle();

  if (error || !data?.households) {
    return null;
  }

  const household = Array.isArray(data.households)
    ? data.households[0]
    : data.households;

  return household as Household;
}
