import { redirect } from "next/navigation";
import { createClient, isSupabaseConfigured } from "./server";

export async function checkIsAdmin(): Promise<{
  isAdmin: boolean;
  user: any | null;
  error?: string;
}> {
  if (!isSupabaseConfigured()) {
    return {
      isAdmin: false,
      user: null,
      error:
        "Supabase database backend is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in .env.local.",
    };
  }

  try {
    const supabase = await createClient();
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return { isAdmin: false, user: null, error: "Authentication required." };
    }

    // Verify membership in admin_users table
    const { data: adminRecord, error: adminError } = await supabase
      .from("admin_users")
      .select("id, role")
      .eq("id", user.id)
      .maybeSingle();

    if (adminError) {
      console.error("Error querying admin_users:", adminError.message);
      return { isAdmin: false, user, error: adminError.message };
    }

    if (!adminRecord) {
      return {
        isAdmin: false,
        user,
        error: "Access denied: user is not registered as an administrator.",
      };
    }

    return { isAdmin: true, user };
  } catch (error: any) {
    console.error("Error verifying admin status:", error);
    return {
      isAdmin: false,
      user: null,
      error: error?.message || "Failed to verify administrator session.",
    };
  }
}

export async function requireAdminOrRedirect() {
  const { isAdmin, user } = await checkIsAdmin();
  if (!isAdmin) {
    redirect("/login");
  }
  return user;
}

export async function logAdminActivity(
  action: string,
  entityType: string,
  entityId?: string | null,
  details: Record<string, any> = {}
) {
  if (!isSupabaseConfigured()) return;

  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { error } = await supabase.from("admin_activity_logs").insert({
      admin_id: user.id,
      action,
      entity_type: entityType,
      entity_id: entityId || null,
      details,
    });

    if (error) {
      console.error("Failed to write admin activity log:", error.message);
    }
  } catch (error) {
    console.error("Failed to write admin activity log:", error);
  }
}
