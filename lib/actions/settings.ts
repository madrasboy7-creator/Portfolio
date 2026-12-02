"use server";

import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { checkIsAdmin, logAdminActivity } from "@/lib/supabase/admin";
import { revalidatePath } from "next/cache";

export async function updateSiteSettingsAction(
  key: string,
  value: Record<string, any>
) {
  if (!isSupabaseConfigured()) {
    return { success: false, error: "Database backend is not configured." };
  }

  const { isAdmin, error: authError } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: authError || "Unauthorized access." };

  if (!key?.trim()) {
    return { success: false, error: "Settings key is required." };
  }

  try {
    const supabase = await createClient();

    const { error } = await supabase.from("site_settings").upsert(
      {
        key,
        value,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "key" }
    );

    if (error) return { success: false, error: error.message };

    await logAdminActivity("UPDATE", "site_settings", key, { key });

    revalidatePath("/", "layout");
    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/projects");
    revalidatePath("/skills");
    revalidatePath("/experience");
    revalidatePath("/achievements");
    revalidatePath("/resume");
    revalidatePath("/contact");
    revalidatePath("/admin/website-settings");
    revalidatePath("/admin/dashboard");

    return { success: true };
  } catch (error: any) {
    return { success: false, error: error?.message || "Failed to update settings." };
  }
}
