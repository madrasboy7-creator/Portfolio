"use server";

import { createClient } from "@/lib/supabase/server";
import { checkIsAdmin, logAdminActivity } from "@/lib/supabase/admin";
import { revalidatePath } from "next/cache";
import { Achievement } from "@/lib/db/types";

export async function upsertAchievementAction(achData: Partial<Achievement>) {
  const { isAdmin } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: "Unauthorized access." };

  try {
    const supabase = await createClient();
    const isNew = !achData.id;

    const payload = {
      title: achData.title?.trim(),
      category: achData.category || "Martial Arts",
      description: achData.description?.trim(),
      date: achData.date?.trim(),
      organization: achData.organization?.trim(),
      certificate_url: achData.certificate_url || null,
      photos: achData.photos || [],
      is_featured: achData.is_featured ?? false,
      display_order: achData.display_order ?? 0,
      is_visible: achData.is_visible ?? true,
      updated_at: new Date().toISOString(),
    };

    let result;
    if (isNew) {
      result = await supabase.from("achievements").insert(payload).select().single();
      await logAdminActivity("CREATE", "achievement", result.data?.id, { title: payload.title });
    } else {
      result = await supabase.from("achievements").update(payload).eq("id", achData.id!).select().single();
      await logAdminActivity("UPDATE", "achievement", achData.id, { title: payload.title });
    }

    if (result.error) return { success: false, error: result.error.message };

    revalidatePath("/");
    revalidatePath("/achievements");
    revalidatePath("/admin/achievements");
    return { success: true, data: result.data };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function deleteAchievementAction(id: string) {
  const { isAdmin } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: "Unauthorized access." };

  try {
    const supabase = await createClient();
    const { error } = await supabase.from("achievements").delete().eq("id", id);
    if (error) return { success: false, error: error.message };

    await logAdminActivity("DELETE", "achievement", id);

    revalidatePath("/");
    revalidatePath("/achievements");
    revalidatePath("/admin/achievements");
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

