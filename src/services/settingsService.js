import { supabase } from "../supabaseClient";

async function getCurrentUser() {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    throw new Error("Please sign in first.");
  }

  return user;
}

export const changeUserPassword = async (currentPassword, newPassword) => {
  const { data, error } = await supabase.auth.updateUser({
    password: newPassword,
    current_password: currentPassword,
  });

  if (error) {
    console.error("Password update error:", error);
    throw error;
  }

  return true;
};