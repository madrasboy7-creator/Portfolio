"use server";

import { createClient } from "@/lib/supabase/server";
import { checkIsAdmin, logAdminActivity } from "@/lib/supabase/admin";
import { revalidatePath } from "next/cache";
import { SocialLink } from "@/lib/db/types";

export async function upsertSocialLinkAction(linkData: Partial<SocialLink>) {
  const { isAdmin } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: "Unauthorized access." };

  try {
    const supabase = await createClient();
    const isNew = !linkData.id;

    const payload = {
      platform: linkData.platform?.trim(),
      url: linkData.url?.trim(),
      icon: linkData.icon?.trim() || "Link",
      display_order: linkData.display_order ?? 0,
      is_visible: linkData.is_visible ?? true,
    };

    let result;
    if (isNew) {
      result = await supabase.from("social_links").insert(payload).select().single();
      await logAdminActivity("CREATE", "social_link", result.data?.id, { platform: payload.platform });
    } else {
      result = await supabase.from("social_links").update(payload).eq("id", linkData.id!).select().single();
      await logAdminActivity("UPDATE", "social_link", linkData.id, { platform: payload.platform });
    }

    if (result.error) return { success: false, error: result.error.message };

    revalidatePath("/");
    revalidatePath("/contact");
    revalidatePath("/admin/social-links");
    return { success: true, data: result.data };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function deleteSocialLinkAction(id: string) {
  const { isAdmin } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: "Unauthorized access." };

  try {
    const supabase = await createClient();
    const { error } = await supabase.from("social_links").delete().eq("id", id);
    if (error) return { success: false, error: error.message };

    await logAdminActivity("DELETE", "social_link", id);

    revalidatePath("/");
    revalidatePath("/admin/social-links");
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

