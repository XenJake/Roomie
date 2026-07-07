import { isSupabaseConfigured, supabase } from "@/lib/supabase";

const RATE_LIMIT_MESSAGE =
  "Too many sign-in attempts. Please wait a few minutes and try again.";

type AuthErrorResult = {
  success: false;
  message: string;
};

type AuthSuccessResult<T> = {
  success: true;
  data: T;
};

type AuthResult<T> = AuthSuccessResult<T> | AuthErrorResult;

const getErrorMessage = (error: { message?: string } | null | undefined) => {
  if (!error?.message) {
    return "Something went wrong. Please try again.";
  }

  const normalizedMessage = error.message.toLowerCase();
  if (
    normalizedMessage.includes("rate limit") ||
    normalizedMessage.includes("too many requests") ||
    normalizedMessage.includes("too many sign-in")
  ) {
    return RATE_LIMIT_MESSAGE;
  }

  return error.message;
};

export async function signInWithEmail(
  email: string,
  password: string,
): Promise<AuthResult<{ userId: string | null }>> {
  if (!isSupabaseConfigured || !supabase) {
    return { success: false, message: "Supabase is not configured yet." };
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return { success: false, message: getErrorMessage(error) };
  }

  return { success: true, data: { userId: data.user?.id ?? null } };
}

export async function signUpWithEmail(
  email: string,
  password: string,
  fullName: string,
): Promise<AuthResult<{ userId: string | null }>> {
  if (!isSupabaseConfigured || !supabase) {
    return { success: false, message: "Supabase is not configured yet." };
  }

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
      },
    },
  });

  if (error) {
    return { success: false, message: getErrorMessage(error) };
  }

  return { success: true, data: { userId: data.user?.id ?? null } };
}

export async function resetPassword(email: string): Promise<AuthResult<null>> {
  if (!isSupabaseConfigured || !supabase) {
    return { success: false, message: "Supabase is not configured yet." };
  }

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: "roomie://auth/reset",
  });

  if (error) {
    return { success: false, message: getErrorMessage(error) };
  }

  return { success: true, data: null };
}

export async function signOut(): Promise<AuthResult<null>> {
  if (!isSupabaseConfigured || !supabase) {
    return { success: false, message: "Supabase is not configured yet." };
  }

  const { error } = await supabase.auth.signOut();

  if (error) {
    return { success: false, message: getErrorMessage(error) };
  }

  return { success: true, data: null };
}

export async function getSessionUser() {
  if (!isSupabaseConfigured || !supabase) {
    return null;
  }

  const { data } = await supabase.auth.getUser();
  return data.user ?? null;
}
