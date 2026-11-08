import { createClient } from "./server";
import { cookies } from "next/headers";

export async function checkIsAdmin(): Promise<{ isAdmin: boolean; user: any | null }> {
  try {
    const isPlaceholder = !process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder");
    if (isPlaceholder && process.env.NODE_ENV !== "production") {
      const cookieStore = await cookies();
      if (cookieStore.get("dev_admin_session")?.value === "true") {
        return {
          isAdmin: true,
          user: { id: "dev-admin-id", email: "thirukailashdevil@gmail.com" },
        };
      }
    }

    const supabase = await createClient();
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return { isAdmin: false, user: null };
    }

    // Check admin_users table
    const { data: adminRecord, error: adminError } = await supabase
      .from("admin_users")
      .select("id, role")
      .eq("id", user.id)
      .single();

    if (adminError || !adminRecord) {
      return { isAdmin: false, user };
    }

    return { isAdmin: true, user };
  } catch (error) {
    console.error("Error verifying admin status:", error);
    return { isAdmin: false, user: null };
  }
}

export async function logAdminActivity(
  action: string,
  entityType: string,
  entityId?: string | null,
  details: Record<string, any> = {}
) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    await supabase.from("admin_activity_logs").insert({
      admin_id: user?.id || null,
      action,
      entity_type: entityType,
      entity_id: entityId || null,
      details,
    });
  } catch (error) {
    console.error("Failed to write admin activity log:", error);
  }
}

