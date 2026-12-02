"use server";

import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { checkIsAdmin, logAdminActivity } from "@/lib/supabase/admin";
import { revalidatePath } from "next/cache";
import { SocialLink } from "@/lib/db/types";

export async function upsertSocialLinkAction(linkData: Partial<SocialLink>) {
  if (!isSupabaseConfigured()) {
    return { success: false, error: "Database backend is not configured." };
  }

  const { isAdmin, error: authError } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: authError || "Unauthorized access." };

  const platform = linkData.platform?.trim();
  const url = linkData.url?.trim();
  if (!platform || !url) {
    return { success: false, error: "Platform name and URL are required." };
  }

  try {
    const supabase = await createClient();
    const isNew = !linkData.id;

    const payload = {
      platform,
      url,
      icon: linkData.icon?.trim() || "Link",
      display_order: linkData.display_order ?? 0,
      is_visible: linkData.is_visible ?? true,
    };

    const result = isNew
      ? await supabase.from("social_links").insert(payload).select().single()
      : await supabase
          .from("social_links")
          .update(payload)
          .eq("id", linkData.id!)
          .select()
          .single();

    if (result.error) return { success: false, error: result.error.message };

    await logAdminActivity(
      isNew ? "CREATE" : "UPDATE",
      "social_link",
      result.data?.id,
      { platform }
    );

    revalidatePath("/", "layout");
    revalidatePath("/");
    revalidatePath("/contact");
    revalidatePath("/admin/social-links");
    return { success: true, data: result.data as SocialLink };
  } catch (error: any) {
    return { success: false, error: error?.message || "Failed to save social link." };
  }
}

export async function deleteSocialLinkAction(id: string) {
  if (!isSupabaseConfigured()) {
    return { success: false, error: "Database backend is not configured." };
  }

  const { isAdmin, error: authError } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: authError || "Unauthorized access." };

  try {
    const supabase = await createClient();
    const { error } = await supabase.from("social_links").delete().eq("id", id);
    if (error) return { success: false, error: error.message };

    await logAdminActivity("DELETE", "social_link", id);

    revalidatePath("/", "layout");
    revalidatePath("/");
    revalidatePath("/contact");
    revalidatePath("/admin/social-links");
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error?.message || "Failed to delete social link." };
  }
}
