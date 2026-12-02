"use server";

import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { checkIsAdmin, logAdminActivity } from "@/lib/supabase/admin";
import { cookies } from "next/headers";

export async function loginAdminAction(formData: FormData) {
  const email = (formData.get("email") as string)?.trim();
  const password = formData.get("password") as string;

  if (!email || !password) {
    return { success: false, error: "Email and password are required." };
  }

  if (!isSupabaseConfigured()) {
    return {
      success: false,
      error:
        "Supabase backend is not configured. Replace placeholder values for NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in .env.local and run the SQL schema migrations.",
    };
  }

  try {
    const supabase = await createClient();
    const { data: authData, error: authError } =
      await supabase.auth.signInWithPassword({
        email,
        password,
      });

    if (authError || !authData.user) {
      return {
        success: false,
        error: authError?.message || "Invalid email or password.",
      };
    }

    // Verify admin role in admin_users table
    const { data: adminRecord, error: adminCheckError } = await supabase
      .from("admin_users")
      .select("id, role")
      .eq("id", authData.user.id)
      .maybeSingle();

    if (adminCheckError) {
      await supabase.auth.signOut();
      return {
        success: false,
        error: `Admin verification failed: ${adminCheckError.message}`,
      };
    }

    if (!adminRecord) {
      await supabase.auth.signOut();
      return {
        success: false,
        error:
          "Access Denied: This account is not registered in public.admin_users.",
      };
    }

    // Clear any legacy dev cookie if present
    const cookieStore = await cookies();
    cookieStore.delete("dev_admin_session");

    await logAdminActivity("LOGIN", "admin_users", authData.user.id, { email });

    return { success: true };
  } catch (error: any) {
    return {
      success: false,
      error: error?.message || "An unexpected error occurred during login.",
    };
  }
}

export async function logoutAdminAction() {
  try {
    const cookieStore = await cookies();
    cookieStore.delete("dev_admin_session");

    if (isSupabaseConfigured()) {
      const supabase = await createClient();
      const { isAdmin, user } = await checkIsAdmin();
      if (isAdmin && user) {
        await logAdminActivity("LOGOUT", "admin_users", user.id);
      }
      await supabase.auth.signOut();
    }
    return { success: true };
  } catch {
    return { success: true };
  }
}

export async function requestPasswordResetAction(formData: FormData) {
  const email = (formData.get("email") as string)?.trim();
  if (!email) {
    return { success: false, error: "Email is required." };
  }

  if (!isSupabaseConfigured()) {
    return {
      success: false,
      error: "Supabase backend is not configured.",
    };
  }

  try {
    const supabase = await createClient();
    const adminDomain =
      process.env.NEXT_PUBLIC_ADMIN_URL || "https://admin.yourdomain.com";
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${adminDomain}/login?mode=reset`,
    });

    if (error) {
      return { success: false, error: error.message };
    }

    return {
      success: true,
      message: "Password reset link has been dispatched to your email.",
    };
  } catch (error: any) {
    return {
      success: false,
      error: error?.message || "Failed to request password reset.",
    };
  }
}
