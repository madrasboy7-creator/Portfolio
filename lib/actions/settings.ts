"use server";

import { createClient } from "@/lib/supabase/server";
import { checkIsAdmin, logAdminActivity } from "@/lib/supabase/admin";
import { revalidatePath } from "next/cache";

export async function updateSiteSettingsAction(key: string, value: Record<string, any>) {
  const { isAdmin } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: "Unauthorized access." };

  try {
    const supabase = await createClient();

    const { error } = await supabase
      .from("site_settings")
      .upsert({
        key,
        value,
        updated_at: new Date().toISOString(),
      }, { onConflict: "key" });

    if (error) return { success: false, error: error.message };

    await logAdminActivity("UPDATE", "site_settings", key, { key });

    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/projects");
    revalidatePath("/skills");
    revalidatePath("/experience");
    revalidatePath("/achievements");
    revalidatePath("/resume");
    revalidatePath("/contact");
    revalidatePath("/admin/website-settings");

    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

