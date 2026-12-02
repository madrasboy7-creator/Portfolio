"use server";

import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { checkIsAdmin, logAdminActivity } from "@/lib/supabase/admin";
import { deleteStorageAssetByUrlAction } from "@/lib/actions/storage";
import { revalidatePath } from "next/cache";
import { Achievement } from "@/lib/db/types";

export async function upsertAchievementAction(
  achData: Partial<Achievement>,
  previousCertificateUrl?: string | null
) {
  if (!isSupabaseConfigured()) {
    return { success: false, error: "Database backend is not configured." };
  }

  const { isAdmin, error: authError } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: authError || "Unauthorized access." };

  const title = achData.title?.trim();
  const description = achData.description?.trim();
  const date = achData.date?.trim();
  const organization = achData.organization?.trim();

  if (!title || !description || !date || !organization) {
    return {
      success: false,
      error: "Title, date, organization, and description are required.",
    };
  }

  try {
    const supabase = await createClient();
    const isNew = !achData.id;

    const payload = {
      title,
      category: achData.category?.trim() || "Martial Arts",
      description,
      date,
      organization,
      certificate_url: achData.certificate_url || null,
      photos: (achData.photos || []).filter(Boolean),
      is_featured: achData.is_featured ?? false,
      display_order: achData.display_order ?? 0,
      is_visible: achData.is_visible ?? true,
      updated_at: new Date().toISOString(),
    };

    const result = isNew
      ? await supabase.from("achievements").insert(payload).select().single()
      : await supabase
          .from("achievements")
          .update(payload)
          .eq("id", achData.id!)
          .select()
          .single();

    if (result.error) return { success: false, error: result.error.message };

    if (
      previousCertificateUrl &&
      previousCertificateUrl !== result.data?.certificate_url
    ) {
      await deleteStorageAssetByUrlAction(previousCertificateUrl);
    }

    await logAdminActivity(
      isNew ? "CREATE" : "UPDATE",
      "achievement",
      result.data?.id,
      { title }
    );

    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/achievements");
    revalidatePath("/admin/achievements");
    revalidatePath("/admin/dashboard");
    return { success: true, data: result.data as Achievement };
  } catch (error: any) {
    return { success: false, error: error?.message || "Failed to save achievement." };
  }
}

export async function deleteAchievementAction(id: string) {
  if (!isSupabaseConfigured()) {
    return { success: false, error: "Database backend is not configured." };
  }

  const { isAdmin, error: authError } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: authError || "Unauthorized access." };

  try {
    const supabase = await createClient();
    const { data: existing } = await supabase
      .from("achievements")
      .select("certificate_url")
      .eq("id", id)
      .maybeSingle();

    const { error } = await supabase.from("achievements").delete().eq("id", id);
    if (error) return { success: false, error: error.message };

    if (existing?.certificate_url) {
      await deleteStorageAssetByUrlAction(existing.certificate_url);
    }

    await logAdminActivity("DELETE", "achievement", id);

    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/achievements");
    revalidatePath("/admin/achievements");
    revalidatePath("/admin/dashboard");
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error?.message || "Failed to delete achievement." };
  }
}
